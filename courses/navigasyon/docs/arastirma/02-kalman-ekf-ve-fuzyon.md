# Araştırma Notu 2 — Gauss Çarpımından EKF'ye: Kalman Filtresinin Sezgisi ve Sayısal Doğrulaması

**Ders bağlantısı:** Bölüm 08–10 · `kalman1d` ve `ekf2d` laboratuvarları · `src/data/deep/ch09.js`
**Doğrulama:** `scripts/verify-numbers.mjs` (1B Kalman adımı, kararlı hâl, Gauss çarpımı, EKF Jacobian, UKF ağırlıkları)

## 1. Kalman filtresi "sihirli formül" değil: iki Gauss'un çarpımı

Tek boyutlu sabit konum kestirimi için ön dağılım `N(μ₀, σ₀²)` ve ölçüm `N(z, σ_z²)` olsun. Bayes kuralı iki Gauss'un çarpımını verir:

```
μ_sonsal = (μ₀/σ₀² + z/σ_z²) / (1/σ₀² + 1/σ_z²) = μ₀ + K (z − μ₀)
1/σ_sonsal² = 1/σ₀² + 1/σ_z²          (bilgi toplanır)
K = σ₀² / (σ₀² + σ_z²)                (kazanç)
```

Bu, Kalman güncelleme adımının birebir aynısıdır: `x̂ = x̂⁻ + K(z − Hx̂⁻)`, `P = (I − KH)P⁻`. Ölçüm terimi `y = z − Hx̂⁻` **yeniliktir** (innovation): ölçümün ön kestirimden ne kadar saptığı.

### Doğrulanmış örnek

`Q = 0,01 m²`, `R = 4 m²`, `P₀ = 100 m²`, `z₁ = 10 m`:

- `P₁⁻ = 100 + 0,01 = 100,01 m²`
- `K₁ = 100,01 / 104,01 = 0,9615`
- `x̂₁ = 0 + 0,9615 · 10 = 9,615 m`
- `P₁ = (1 − 0,9615) · 100,01 = 3,846 m²` (`σ ≈ 1,96 m`)

Filtre ilk ölçüme neredeyse tamamen güvenir; çünkü başlangıç belirsizliği (`σ₀ = 10 m`) ölçüm gürültüsünden (`σ_z = 2 m`) çok daha büyüktür. Bu sayılar `ch09-s4`, `ch09-s5` sahneleri ve `kalman1d` laboratuvarının başlangıç durumudur.

## 2. Tahmin + düzeltme döngüsü

```
TAHMİN:   x̂⁻ = F x̂ + B u
          P⁻ = F P Fᵀ + Q
DÜZELTME: y  = z − H x̂⁻
          S  = H P⁻ Hᵀ + R          (yenilik kovaryansı)
          K  = P⁻ Hᵀ S⁻¹
          x̂  = x̂⁻ + K y
          P  = (I − K H) P⁻
```

- `F` durum geçişi, `H` ölçüm modeli, `Q` süreç gürültüsü, `R` ölçüm gürültüsüdür.
- `P` yalnızca modele ve gürültü istatistiklerine bağlıdır (ölçüm değerlerine değil); bu yüzden kovaryans yakınsaması önceden hesaplanabilir.
- `NIS = y²/S` (Normalized Innovation Squared) tutarlılık testidir; 1B'de beklenen değer 1'dir. Laboratuvar `NIS = 3,42` gibi anlık değerleri canlı gösterir; ardışık ortalama ~1'e oturmalıdır.

## 3. Kararlı hâl (algebraic Riccati çözümü)

Sabit konumda `P⁻ = P + Q` yerine konunca `P∞` ikinci derece denklemi verir:

```
P∞² + Q P∞ − Q R = 0   →   P∞ = ( −Q + √(Q² + 4QR) ) / 2
K∞ = (P∞ + Q) / (P∞ + Q + R)
```

`Q = 0,01`, `R = 4` için:

- `P∞ = (−0,01 + √0,1601)/2 = 0,1951 m²`
- `K∞ = 0,2051 / 4,2051 = 0,0488`

Yorum: kararlı hâlde filtre her ölçüme yalnızca ~%5 ağırlık verir; 40 ölçüm sonrası model gürültüsü (`Q = 0,01 m²`) baskın hâle gelir ve filtre neredeyse ölçümü "ortalar". `Q`'yu küçültmek `K∞`'yi küçültür (modele güven), `R`'yi büyütmek de aynı yönde etki eder.

## 4. Q ve R nasıl seçilir?

| Sembol | Anlamı | Yanlış seçim belirtisi |
|---|---|---|
| `Q` | Modelin bir adımda ne kadar yanılabileceği (manevra, ivme, sürtünme) | Çok küçük: filtre ölçümü yok sayar, yenilikler kümelenir, gecikmeli yanıt. Çok büyük: ölçüm gürültüsü doğrudan kestirime sızar |
| `R` | Sensörün varyansı (ölçüm gürültüsü) | Çok küçük: filtre ölçüme aşırı güvenir, yenilik ani sıçrar. Çok büyük: kestirim uyuşuklaşır |

Pratikte `Q`, süreç gürültüsü yoğunluğu `q` ile `Q ≈ q·Δt` (veya sürekli modelde `F Q_c Fᵀ + Q_d`) olarak türetilir; `R` datasheet gürültü yoğunluğundan veya durağan veriden kestirilir. Yenilik tutarlılığı (NIS, NEES) ve Allan varyansı bu seçimi denetleyen araçlardır.

## 5. Doğrusal olmayan dünyada Kalman: EKF, UKF, ESKF

### 5.1 EKF — birinci derece doğrusallaştırma

`x_k = f(x_{k−1}, u_k) + w`, `z_k = h(x_k) + v` için:

```
F_k = ∂f/∂x |_{x̂},   H_k = ∂h/∂x |_{x̂⁻}
```

2B sabit hızlı hareket modeli (`x = [p_x, p_y, v_x, v_y]ᵀ`, `Δt`):

```
F = [ 1  0  Δt  0 ]        H = [ 1  0  0  0 ]
    [ 0  1  0  Δt ]            [ 0  1  0  0 ]
    [ 0  0  1   0 ]
    [ 0  0  0   1 ]
```

`ekf2d` laboratuvarı bu matrisleri gerçekten çarpar: `P⁻ = F P Fᵀ + Q`, `S = H P⁻ Hᵀ + R`, `K = P⁻ Hᵀ S⁻¹`. GNSS kesintisi açıldığında yalnızca tahmin adımı çalışır; `P` hız yönünde `Δt²` terimleriyle büyür ve 1σ kovaryans elipsi uzar. Kesinti kapanınca güncelleme elipsi toparlar.

### 5.2 UKF — sigma noktaları

`λ = α²(n + κ) − n`, `χ₀ = x̂`, `χ_i = x̂ ± (√((n+λ)P))_i`:

- `W_m⁰ = λ/(n+λ)`, `W_c⁰ = λ/(n+λ) + (1 − α² + β)`, `W_i = 1/(2(n+λ))`
- Ortalama ve kovaryans doğrusal olmayan fonksiyondan geçirilmiş sigma noktalarından yeniden kurulur; Jacobian gerekmez, ikinci mertebe doğruluk elde edilir.
- Tipik seçim: `α = 1e−3`, `β = 2` (Gauss için), `κ = 0` veya `3 − n`.

### 5.3 ESKF — hata durumlu Kalman ve tutum

Nominal durum doğrusal olmayan kinematikle ilerler; küçük hata `δx = [δp(3), δv(3), δθ(3), δb_a(3), δb_g(3)]ᵀ ∈ ℝ¹⁵` doğrusal Kalman ile kestirilir. Güncellemeden sonra hata nominele enjekte edilir ve sıfırlanır:

```
q_true = q_nominal ⊗ δq,   δq ≈ [1, δθ/2]
```

Böylece tutum manifold üzerinde (SO(3)) kalır; kuaterniyon normu ve diklik kendiliğinden korunur.

## 6. Atalet navigasyonunda hata büyümesi (neden füzyon zorunlu?)

İvme biası `b` sabitken konum hatası `½ b t²` ile büyür. `1 mg = 9,80665×10⁻³ m/s²` için:

- 60 s: `½ · 9,80665×10⁻³ · 3600 = 17,65 m`
- 1 saat: `½ · 9,80665×10⁻³ · 3600² = 63 547 m ≈ 63,5 km`

Bir jiroskop biası `b_g` ise tutumu `b_g·t` kadar döndürür; yerçekimi yatay bileşen üretir ve konum hatası `≈ (g/6)·b_g·t³` ile (bazı kaynaklarda `1/6 g b t³`) daha da hızlı büyür. Bu yüzden INS tek başına dakikalar mertebesinde kullanılabilir; GNSS, barometre, manyetometre ve ZUPT gibi dış referanslar hata durumlu Kalman filtresiyle birleştirilir (gevşek bağlı: konum/hız ölçümü; sıkı bağlı: ham sözde mesafe/Doppler ölçümü).

## 7. Kaynaklar

- R. E. Kalman, “A New Approach to Linear Filtering and Prediction Problems”, *Trans. ASME J. Basic Engineering*, 82(1):35–45, 1960.
- R. G. Brown & P. Y. C. Hwang, *Introduction to Random Signals and Applied Kalman Filtering*, 4. baskı, Wiley, 2012.
- Y. Bar-Shalom, X. R. Li & T. Kirubarajan, *Estimation with Applications to Tracking and Navigation*, Wiley, 2001.
- S. Thrun, W. Burgard & D. Fox, *Probabilistic Robotics*, MIT Press, 2005, böl. 2–3.
- S. J. Julier & J. K. Uhlmann, “Unscented Filtering and Nonlinear Estimation”, *Proc. IEEE*, 92(3):401–422, 2004.
- J. Solà, “Quaternion kinematics for the error-state Kalman filter”, arXiv:1711.02508, 2017.
- P. D. Groves, *Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems*, 2. baskı, Artech House, 2013.
