# Araştırma Paketi 1 — Radar Temelleri, Dalga Biçimleri ve AESA

## 1. Radar zinciri ve temel denklem
- Monostatik radar denklemi: `P_r = P_t G² λ² σ / ((4π)³ R⁴ L)`; SNR için paydaya `k T₀ B F` eklenir.
- Tepe güç `P_t`, eşleşmiş filtreli darbeli radarda bant genişliği `B ≈ 1/τ`. Örnek: X-bandı 9,5 GHz, 100 kW, 40 dBi, 5 m², 50 km, 10 MHz, NF 3 dB, L 8 dB → `P_r = −84.0 dBm`, `N = −101.0 dBm`, `SNR = +9.0 dB`, 13 dB eşiğinde `R_max ≈ 39.8 km`. (Projede `scripts/verify-numbers.mjs` ile doğrulanır.)
- `R_max ∝ (P_t G² λ² σ / (B F L))^(1/4)`: 2× menzil = 16× güç; aynı bantta 2× çap (G ∝ D²) → G² ×16 → 2× menzil. Frekans etkisi sabit tutulan büyüklüğe bağlıdır: kazanç sabitken λ ↑ → açıklık `A_e ∝ λ²` büyür ve `R_max ∝ √λ`; fiziksel açıklık sabitken `G = 4πA_e/λ²` nedeniyle düşük frekans kazancı düşürür ve serbest uzayda `R_max ∝ λ^(−1/2)` olur. L/S bantlarının uzun menzil avantajı büyük açıklık, yüksek güç, düşük yağmur/atmosfer kaybı ve genellikle daha büyük hedef RKA’sından gelir.

## 2. Anten ve bantlar
- IEEE bantları: L 1–2, S 2–4, C 4–8, X 8–12, Ku 12–18, K 18–27, Ka 27–40 GHz. NATO harf adlandırması farklıdır.
- `G = 4π A_e / λ² = η (π D / λ)²` (dairesel açıklık). D=2 m, 3 GHz, η=0,60 → Ae=1,885 m², G≈33,7 dBi, θ₃dB≈70λ/D≈3,5°.
- Uzak alan `R_ff ≥ 2D²/λ`: D=2 m X-bandı (9,5 GHz) → ≈253 m; S-bandı (3 GHz) → 80 m.
- Polarizasyon: yatay/düşey/dairel. Dairesel polarizasyon yağmur clutter’ını bastırırken hedef yankısında ~3 dB kayıp yaratabilir.

## 3. Darbe, çözünürlük, PRF, sıkıştırma
- `ΔR = cτ/2` (sıkıştırmasız), `ΔR = c/(2B)` (bant genişliği B); 10 MHz → 14,99 m; 1 µs → 149,9 m.
- `R_unamb = c/(2 PRF)`: 10 kHz → 14,99 km; 4 kHz → 37,47 km; 1 kHz → 149,9 km.
- Tutulma (eclipsing): gönderim sırasında alıcı kör; yüksek PRF ve uzun darbede artar.
- LFM chirp: `TBP = B T`; 100 µs × 10 MHz = 1000 (30 dB); eşleşmiş filtre çıkışı sinc, ilk yan lob −13,2 dB, Hamming ile ≈−43 dB (hüzme ~1,3–1,4× genişler).
- Faz kodlu dalga biçimleri: Barker-13 yan lob −22,3 dB; FMCW düşük tepe gücüyle LPI ve yüksek çözünürlük sağlar (ALPER 100-N).

## 4. Doppler, clutter, MTI/MTD, CFAR
- `f_D = 2 v_r / λ`; X-bandı 9,5 GHz λ=3,156 cm: 30 m/s → 1901 Hz; 60 m/s → 3803 Hz; 300 m/s → 19,0 kHz. S-bandı 3 GHz: 30 m/s → 600 Hz.
- `v_unamb = ±λ PRF/4`; X-bandı 10 kHz → ±78,9 m/s. Hız çözünürlüğü `λ/(2 T_CPI)`; 10 ms → 1,58 m/s.
- Tek gecikmeli MTI: `|H(f)|² = 4 sin²(π f_D/PRF)`; kör hızlar `v = n λ PRF/2` (X-bandı 8 kHz → 126,3 m/s, 252,6 m/s…).
- Clutter: `σ_c = σ⁰ A_c`, `A_c ≈ R θ_B (cτ/2) secψ`; dar hüzme + geniş bant hücreyi küçültür. Deniz clutter’ı rüzgâr/dalga/polarizasyon/geliş açısına bağlı; X-bandı ve yatay polarizasyon genellikle daha güçlü; sea spike’lar kısa süreli parlak yankılar.
- CA-CFAR: `α = N (P_fa^(−1/N) − 1)`, eşik `T = α μ̂`. N=16, Pfa=1e−6 → α=21,94 (13,41 dB).
- Koherent entegrasyon N darbe → +10logN dB (4 darbe +6,02 dB); Swerling 1–4 hedef RKA dalgalanmasını modeller.

## 5. Faz dizileri ve AESA
- Dizi faktörü: `AF(θ) = Σ w_n e^{jn(kd sinθ − β)}`, `β = kd sinθ₀`. Geniş kenar `θ₃dB ≈ 0,886 λ/(Nd)`; tarama açısıyla `1/cosθ₀` genişler; kazanç ~cosθ₀ düşer.
- Grating lobsuz koşul: `d ≤ λ/(1+|sinθ₀|)`; geniş tarama için d = λ/2.
- Ağırlıklandırma: düzgün −13,2 dB; Hamming ≈−43 dB; Taylor/Chebyshev −30…−50 dB; bedeli hüzme genişlemesi ve kazanç kaybı.
- Monopulse: Σ ve Δ aynı darbede; `δθ ≈ (1/k) Re(Δ/Σ)`; hedef genliğinden bağımsız, miliradyan doğruluk.
- PESA: tek verici + faz kaydırıcılar; AESA: her elemanın kendi T/R modülü (PA, LNA, faz kaydırıcı, zayıflatıcı, limiter, sirkülatör).
- Zarif bozulma: `ΔG = 10 log₁₀(1 − N_f/N)`; %5 → −0,22 dB; %10 → −0,46 dB; %30 → −1,55 dB.
- GaN vs GaAs: bant aralığı ~3,4 eV vs ~1,42 eV; daha yüksek kırılma alanı ve güç yoğunluğu; bedeli yüksek ısı akısı ve sıvı soğutma ihtiyacı.
- Örnek AESA boyutlandırma (S-bandı 1 m², f=3 GHz, d=λ/2): N=400, θ₃dB≈5,08°, 10 W/modül → 4 kW tepe, %10 görev döngüsü → 400 W ortalama RF, %35 verim → 1,143 kW DC, ≈743 W atık ısı; 60° tarama kaybı −3,01 dB.
- Dijital hüzmeleme (alt dizi/eleman seviyesi), MIMO, bilişsel radar (LJF seçimi), ECCM (frekans atlama, düşük yan lob, SLB, adaptif boşluk, home-on-jam, LPI/EMCON).

## 6. Kaynak kontrolü
- Sayısal doğrulama: `npm run verify` (64 sayısal kontrol + 9 metin koruması).
- Temel referanslar: Skolnik, Richards, Stimson, Mahafza; ayrıntılı liste `docs/KAYNAKCA.md`.
