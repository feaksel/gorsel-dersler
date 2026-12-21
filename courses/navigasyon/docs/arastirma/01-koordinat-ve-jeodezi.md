# Araştırma Notu 1 — Jeodezik Koordinatlar, ECEF ve Yerel NED Çerçevesi

**Ders bağlantısı:** Bölüm 00–01 · `coord` laboratuvarı · `src/data/deep/ch01.js`
**Doğrulama:** `scripts/verify-numbers.mjs` (WGS-84 sabitleri, Ankara/İstanbul dönüşümleri, ters dönüşüm artığı)

## 1. Neden tek bir koordinat sistemi yetmez?

Navigasyon problemi "neredeyim?" sorusuyla başlar; ama bu sorunun cevabı seçilen çerçeveye bağlıdır:

- **Jeodezik (enlem φ, boylam λ, elipsoit yüksekliği h):** harita ve GNSS alıcısının doğal dili; WGS-84 elipsoidi üzerinde tanımlıdır.
- **ECEF (X, Y, Z):** Dünya merkezli, Dünya'ya sabit kartezyen çerçeve; uydu yörüngeleri ve alıcı konumu doğrusal vektör aritmetiğiyle burada ifade edilir.
- **Yerel NED (Kuzey, Doğu, Aşağı):** aracın bulunduğu noktada elipsoide teğet düzlem; ivmeölçer, hız ve rota açısı hesapları için doğal çerçevedir.

Dersin ilk iki bölümü bu üç dil arasındaki dönüşümleri kurar; `coord` laboratuvarı aynı dönüşümleri tarayıcıda gerçek formüllerle hesaplar.

## 2. WGS-84 sabitleri ve elipsoit geometrisi

WGS-84 (NGA.STND.0036_1.0.0_WGS84) tanımları:

| Parametre | Değer |
|---|---|
| Yarı büyük eksen `a` | 6 378 137 m (tam) |
| Basıklık `f = 1/(1/f)` | `1/298,257223563` ≈ 0,00335281066474748 |
| Birinci dış merkezlik karesi `e² = 2f − f²` | 0,0066943799901413 |
| Yarı küçük eksen `b = a(1 − f)` | 6 356 752,314245 m |

Bir noktanın enlem φ ve yüksekliği h için **baş dikey eğrilik yarıçapı**:

```
N(φ) = a / √(1 − e² sin²φ)
X = (N + h) cosφ cosλ
Y = (N + h) cosφ sinλ
Z = (N(1 − e²) + h) sinφ
```

Ters dönüşüm (ECEF → φ, λ, h) kapalı formda değil, yinelemeli veya Bowring/Vermeille gibi kapalı yaklaşımlarla yapılır; `src/labs/geo.js` bunu yinelemeli olarak çözer ve `coord` laboratuvarı "ters dönüşüm hatası 0,000 mm" göstergesiyle sayısal doğruluğu kanıtlar.

### Doğrulanmış örnek: Ankara

Girdi: φ = 39,9334° K, λ = 32,8597° D, h = 890 m.

- `N = 6 386 951,6 m` (≈ 6 386,952 km)
- `X = 4 114,446 km`, `Y = 2 657,651 km`, `Z = 4 072,889 km`
- `‖(X,Y,Z)‖ = 6 370,3 km` (yer yarıçapından ~9 km büyük; yükseklik + elipsoit şişkinliği)

### Doğrulanmış örnek: Ankara → İstanbul

İstanbul: φ = 41,0082° K, λ = 28,9784° D, h = 40 m. Ankara'daki yerel NED çerçevesine göre fark:

- ΔN = +126,44 km
- ΔE = −326,27 km
- ΔD = +10,45 km (yüzeyin eğriliği nedeniyle İstanbul teğet düzlemin altında kalır)
- Yatay uzaklık = 349,91 km; eğik (kiriş) uzaklık = 350,07 km

Bu, "haritada 350 km" ile "ECEF'te kiriş" arasındaki farkın neden 160 m olduğunu gösterir: yerel düzlem D bileşeni eğriliği yutar.

## 3. ECEF → NED dönüşüm matrisi

Ankara için (φ = 39,9334°, λ = 32,8597°):

```
R_NED = [ −sinφ cosλ   −sinφ sinλ   cosφ ]     [ −0,5392  −0,3483   0,7668 ]
        [ −sinλ         cosλ        0    ]  =  [ −0,5426   0,8400   0,0000 ]
        [ −cosφ cosλ   −cosφ sinλ  −sinφ ]     [ −0,6441  −0,4160  −0,6419 ]
```

`R_NED` ortogonaldir: `R⁻¹ = Rᵀ`. Doğu ekseni yerel paralelden, kuzey ekseni meridyen teğetinden, aşağı ekseni elipsoit normalinin tersinden gelir. ENU tercih eden topluluklar (ROS, bazı robotik çatıları) için eksen permütasyonu ve işaret değişimi yapılır: `[E, N, U] = [v_E, v_N, −v_D]`.

## 4. Tutum gösterimleri: Euler, DCM, kuaterniyon

- **Euler (Z-Y-X / yaw-pitch-roll):** `R = R_z(ψ)·R_y(θ)·R_x(φ)`. Üç parametre sezgiseldir; ancak θ = ±90°'de **gimbal lock** (iki serbestlik kaybı) ve büyük açılarda sarmalama sorunları vardır.
- **DCM (3×3):** doğrudan vektör döndürür; 9 bileşenin 6'sı bağımsız olduğundan sayısal yuvarlamada ortogonallik kayar, yeniden dikleştirme gerekir.
- **Kuaterniyon (4 parametre, birim norm):** kinematik denklemi doğrusaldır:
  `q̇ = ½ · q ⊗ [0, ω_x, ω_y, ω_z]`. Gimbal lock yoktur; işaret belirsizliği (`q ≡ −q`) ve normalizasyon sürüklenmesi yönetilmelidir.

Ders, lablarda kuaterniyonu `q ← q ⊗ [cos(‖ω‖Δt/2), sin(‖ω‖Δt/2)·ω̂]` biçiminde entegre eder ve her adımda normalize eder.

## 5. Hız, ivme, Coriolis ve rota açısı

Yerel NED'de hız vektörü `v = [v_N, v_E, v_D]`:

- Yer hızı: `‖v_horiz‖ = √(v_N² + v_E²)`
- Rota açısı (course, kuzeyden saat yönünde): `χ = atan2(v_E, v_N)`
- Heading (baş açısı) gövde x ekseninin kuzeyle yaptığı açıdır; `χ − ψ` **sürüklenme açısıdır** (rüzgâr/akıntı).
- Dönen Dünya'da ivme ölçümüne Coriolis `−2 Ω × v` ve taşıma hızı `Ω × (Ω × r)` terimleri girer; nav çerçevesi yerel NED ise ayrıca çerçevenin dönme hızı `ω_en` hesaba katılır.

## 6. Sık karıştırılan noktalar

1. **Jeodezik enlem ≠ jeosentrik enlem.** WGS-84 GPS enlemi jeodeziktir; elipsoit normali ile ekvator düzlemi arasındaki açıdır. 39,93°'de jeosentrik enlemden yaklaşık 0,18° farklıdır (~20 km).
2. **ECEF'te yükseklik doğrudan `h` değildir.** `√(X²+Y²+Z²) − R_ort` yaklaşık −21 km'ye kadar hata verebilir; `h` elipsoit yüzeyinden ölçülür.
3. **İki ECEF noktasının farkını doğrudan NED'e koymak.** Fark vektörü `Δr = r₂ − r₁` önce ECEF'te alınmalı, sonra `R_NED` ile döndürülmelidir. Her iki noktanın NED'ini ayrı ayrı çıkarıp çıkarmak yanlış sonuç verir.

## 7. Kaynaklar

- NGA, *NGA.STND.0036_1.0.0_WGS84 — World Geodetic System 1984*, 2014.
- NIMA, *TR8350.2 — DoD World Geodetic System 1984*, 3. baskı ve ekleri.
- P. D. Groves, *Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems*, 2. baskı, Artech House, 2013, böl. 2–3.
- D. H. Titterton & J. L. Weston, *Strapdown Inertial Navigation Technology*, 2. baskı, IET, 2004, böl. 3.
- ISO 8855 / SAE J670 ve DIN 70000 eksen gelenekleri.
