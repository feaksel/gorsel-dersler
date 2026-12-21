# Araştırma Notu 02 — Yağmur Zayıflaması, Link Bütçesi ve Gürültü Doğrulaması

**Kapsam:** Bölüm 08 (Yayılım ve Link Bütçesi), Bölüm 09 (Gürültü, Alıcı-Veriçi), `friis` ve `noise` laboratuvarları, `scripts/verify-numbers.mjs`.

## 1. ITU-R P.838-3 yağmur modeli

Özgül zayıflama (dB/km):

```
γ_R = k · R^α
```

`R` yağış şiddeti (mm/sa); `k` ve `α` frekans `f` (GHz), polarizasyon (yatay/dairesel) ve yükseliş açısına bağlıdır. P.838-3 katsayıları log₁₀ f cinsinden Gauss toplamıyla tanımlanır:

```
log₁₀ k = Σ a_j · exp(−((log₁₀ f − b_j)/c_j)²) + m_k·log₁₀ f + c_k
α       = Σ a_j · exp(−((log₁₀ f − b_j)/c_j)²) + m_α·log₁₀ f + c_α
```

`src/data/rf-math.js` içindeki `rainCoeffs(fGHz, pol)` fonksiyonu P.838-3 Tablo 1–4 katsayılarını (j = 1..4, yatay/dairesel; dairesel için `k = (k_H + k_V + (k_H − k_V)cos²θ·cos2τ)/2`) birebir uygular. Yatay polarizasyon (τ=0, θ=0) için doğrulama:

| Frekans | k_H | α_H | 25 mm/sa | 100 mm/sa |
|---|---|---|---|---|
| 28 GHz | 0,2051 | 0,9679 | **4,62 dB/km** | **17,69 dB/km** |
| 12 GHz | 0,0239 | 1,1825 | 1,07 dB/km | 5,53 dB/km |

**Bulgu ve düzeltme:** Dersin ilk taslağında 28 GHz için “25 mm/sa → 3 dB/km, 100 mm/sa → 10 dB/km” yazıyordu; bu değerler P.838-3 ile uyuşmuyordu. `rainCoeffs(28)` ve `rainSpecificAttenuationDbKm(28, R)` ile yeniden hesaplanan 4,62 ve 17,69 dB/km değerleri sahne metnine (`ch08-s3`), derinleşme notlarına ve `verify-numbers.mjs` metin korumasına işlendi. Seslendirme (`ch08-s3.mp3`) ve altyazı manifesti yeni metinle yeniden üretildi (`scripts/generate_audio.py --only ... --force`).

P.530 etkin yol uzunluğu gerçek uzun hatlarda yağışın mekânsal dağılımını hesaba katar; `friis` laboratuvarı basitlik ve öğreticilik için `L_rain = γ_R · min(d, 20 km)` kullanır ve bunu arayüzde belirtir.

## 2. Serbest uzay yol kaybı, Fresnel ve link bütçesi

- `FSPL = 20 log₁₀(4πd/λ) = 32,44 + 20 log₁₀ d_km + 20 log₁₀ f_MHz`.
- 2,4 GHz 100 m: 80,04 dB → `P_rx = 20 + 2 + 2 − 80,04 = −56,04 dBm`.
- 3,5 GHz 1 km: 103,32 dB → 30 dBm + 12 dBi − 2 dB = −63,32 dBm. 100 MHz bant, NF 7 dB → `N = −174 + 80 + 7 = −87,0 dBm`; `SNR = 23,68 dB`; 10 dB hedefe göre marj 13,68 dB.
- Fresnel (5 km, 5,8 GHz, orta nokta): `r₁ = √(λ·2500·2500/5000) = 8,04 m`; %60 açıklık 4,82 m. Etkin dünya yarıçapı `k = 4/3` ile kabartı `h = 0,0589·d₁·d₂(km) = 0,37 m` (2,5+2,5 km); 20+20 km'de 23,6 m.
- 140/300 GHz 1 km: 135,36 / 141,98 dB; 1 THz'de 152,44 dB.

## 3. Gürültü, kaskad NF, doğrusalsızlık

- Termal gürültü yoğunluğu 290 K'de `kT₀ = 4,00×10⁻²¹ W/Hz = −173,98 dBm/Hz`.
- Kaskad: LNA (15 dB, NF 1,2) + karıştırıcı (8 dB, NF 7) + IF (NF 4): `F = 1,318 + (5,012−1)/31,62 + (2,512−1)/(31,62·6,31) = 1,4527` → **NF = 1,62 dB**. Önde 3 dB kablo: `F = 2 + (1,4527−1)/0,5 = 2,905` → **NF = 4,63 dB**.
- SFDR: `IIP3 = +10 dBm`, `N = −100 dBm` (temsilî) → `(2/3)(10 − (−100)) = 73,33 dB`; 200 kHz, NF 5, SNR_min 10 dB → duyarlılık −105,99 dBm.
- Friis lab'de negatif SNR için kapasite: `C = B·log₂(1 + SNR_lin)`. `Math.log2(1+x)` çok küçük `x` için 1'e yuvarlanıp 0 verdiğinden `Math.log1p(x)/Math.LN2` kullanılır; ayrıca `fmtCap` 0 < C < 1 bit/s için bilimsel gösterim (`1,4×10⁻⁴⁶ bit/s`) döndürür ve arayüz “(zayıf; SNR < 0)” etiketiyle birlikte gösterir. Böylece SNR negatifken bile Shannon kapasitesinin matematiksel olarak pozitif olduğu görünür kalır (5G senaryosunda SNR 27,7 dB, kapasite 920,5 Mbit/s).

## 4. Uydu bağlantıları

- GEO 35 786 km, 12 GHz: FSPL 205,10 dB, RTT 238,7 ms. 1,2 m çanak (η = 0,65) kazancı 41,7 dBi; EIRP 55 dBW = 85 dBm → `P_rx = 85 + 41,7 − 205,1 = −78,4 dBm`; 27 MHz, NF 1 dB → `N = −98,7 dBm`; SNR = 20,3 dB.
- LEO 550 km, 12 GHz: FSPL 168,83 dB, RTT 3,67 ms; 12 GHz'de 7,6 km/s → Doppler ≈ 304 kHz. LEO yükseliş örneği (14 GHz): FSPL 170,17 dB, SNR 27,8 dB, Doppler ≈ 355 kHz.

## 5. Dayanaklar
- ITU-R P.838-3 (2005); ITU-R P.530; ITU-R P.525; ITU-R P.676.
- H. T. Friis, *Proc. IRE* (1944, 1946); C. E. Shannon, *BSTJ* (1948).
- D. M. Pozar, *Microwave Engineering* — gürültü, IP3, link bütçesi.
- Doğrulama: `npm run verify` → 95/95 sayısal kontrol; `npm test` → 129/129.
