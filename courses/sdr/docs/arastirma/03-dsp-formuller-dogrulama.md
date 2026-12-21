# Araştırma Notu 03 — DSP Formülleri ve Sayısal Doğrulama

Bu not, sahnelerde, laboratuvarlarda ve derinleşme notlarında kullanılan formüllerin kaynağını ve `scripts/verify-numbers.mjs` kontrol eşleşmesini özetler.

## 1. IQ, karma karıştırma, örnekleme

- Karma üstel: e^{jθ} = cos θ + j sin θ. Karma sinyal z = I + jQ; |z| = √(I²+Q²), arg z = atan2(Q, I).
- Karma karıştırma: z[n]e^{−j2π(f₀/f_s)n} spektrumu aynasız kaydırır. Örnek: f_s = 240 kS/s, f₀ = 30 kHz, tonlar −60/+30/+100 kHz → −90/0/+70 kHz.
- Nyquist (gerçek): f_s > 2f_m. Karma: f_s > B. Bant geçiren: 2f_H/n < f_s < 2f_L/(n−1); 70 ± 0,1 MHz için n=6 → 23,37–27,96 MHz; f_s = 25 MHz → 5 MHz'e katlanır.
- Aliasing: f_alias = |f_m − round(f_m/f_s)·f_s|. Örnek: 7 kHz @ 10 kS/s → 3 kHz.
- Veri hızı: 2 bayt/örnek (8 bit IQ) × 2,4 MS/s = 38,4 Mbit/s = 4,8 MB/s.

## 2. DDC ve filtreler

- Desimasyon: önce alçak geçiren filtre, sonra her M örnekten biri. Yeni Nyquist = f_s/(2M).
- 2,4 MS/s → 240 kS/s: ÷2 → ÷5 (toplam 10). 2,4 MS/s → 48 kS/s: ÷10 → ÷5 (toplam 50).
- CIC: |H(f)| = |sin(π f R M) / (R sin(π f M))|^N. R=4, N=3, f=100/2400: tek kademe 0,9576 → küp 0,878 → −1,13 dB.
- FIR (pencere yöntemiyle sinc): kesim f_c, katsayı h[n] = 2f_c sinc(2f_c(n−M))·w[n], DC kazancı 1'e normalize.
- FFT: X[k] = Σ x[n]e^{−j2πkn/N}; radix-2 kelebek sayısı (N/2)log₂N. N=1024 → 5120 kelebek; DFT N² = 1.048.576 (204,8×).
- Sürekli spektrum bütçesi: 2,4 MS/s, hop 256, N=1024 → 9375 FFT/sn × 5120 kelebek = 48 M kelebek/sn ≈ 0,48 GFLOP/s (10 FLOP/kelebek).
- RBW: f_s/N (2,4 MS/s: N=128 → 18,75 kHz; N=256 → 9,375 kHz; N=1024 → 2,344 kHz). Pencere ENBW: dikdörtgen 1,00; Hann 1,50; Hamming 1,3628; Blackman-Harris 2,0044.
- Çit etkisi kaybı (0,5 kutu ofset): dikdörtgen −3,92 dB, Hann −1,42 dB (FFT ile doğrulandı).
- Isıl gürültü tabanı: N = −174 + 10log₁₀(B/Hz) + NF dBm. 18,75 kHz + 7 dB → −124,27 dBm; 10 kHz → −127,0; 200 kHz → −114,0.
- Enerji tespiti: üstel gürültü gücünde Pfa = exp(−T/μ). T/μ = 9,5 dB → Pfa ≈ 1,343×10⁻⁴ (%0,0134).

## 3. Analog demodülasyon

- AM: s(t) = A_c[1 + m x(t)]cos(2πf_c t); B = 2f_m; η = m²/(2+m²) (m=1 → %33,3; m=0,8 → %24,2).
- Zarf dedektörü: |z| − DC. m > 1 → zarf kırpılır.
- FM: φ(t) = 2πf_c t + 2πΔf ∫m dτ; Carson B ≈ 2(Δf + f_m) (75+15 → 180 kHz; 40+2 → 84 kHz); β = Δf/f_m (75/15 = 5).
- Kuadratür diskriminatör: Δφ[n] = arg(z[n]z*[n−1]) ≈ Im{z[n]z*[n−1]}/|z|². 30 kHz @ 240 kS/s → 0,7854 rad/örnek.
- SSB: bant f_m; üretim: fazlama yöntemi (m(t)cos − Hilbert{m(t)}sin → USB). Alıcıda BFO/çarpım dedektörü.
- De-emphasis: 50 µs (Avrupa), 75 µs (ABD).

## 4. Sayısal modülasyon ve senkronizasyon

- k = log₂M; R_b = k·R_s. 64-QAM 5 MBaud → 30 Mbit/s; α=0,2 → B = R_s(1+α) = 6 MHz; verim 5 bit/s/Hz.
- Kare M-QAM: d_min = √(6/(M−1)) (E_s=1): 16-QAM 0,632; 64-QAM 0,309; 256-QAM 0,153.
- BPSK BER = Q(√(2E_b/N₀)); QPSK aynı bit BER'i. Q(1)=0,1587; Q(3)=1,35×10⁻³; 9,59 dB → 1,0×10⁻⁵.
- Q(x) = 0,5·erfc(x/√2); kare M-QAM SER = 1 − (1 − P_√M)², P_√M = 2(1−1/√M)Q(√(3E_s/((M−1)N₀))).
- OFDM: Δf = 1/T_u; LTE 15 kHz → T_u = 66,67 µs; CP 4,69 µs → toplam 71,36 µs.
- Costas (QPSK): e = sgn(I)Q − sgn(Q)I; PI döngü: f ← f + K_i e, φ ← φ + f + K_p e; Kp=0,16, Ki=0,010 (lab), ζ≈1/√2.
- Göz diyagramı: RC darbe (α=0,35) τ=0,25T kaymada ana örnek 0,894, komşu katkılar 0,281 ve 0,150 → en kötü açıklık ≈ 0,463.
- 10 ppm @ 1 GHz = 10 kHz; 25 ppm @ 100 MHz = 2,5 kHz.
- TDOA: 1 ns ≈ 0,30 m; 8 km taban, 30° ve 315° yönleri → kesişim (5,07; 2,93) km.
- İnterferometri: Δφ = 2π(d/λ)sinθ; d=λ/2, θ=30° → 90°.

## 5. Kodlama ve çerçeve

- Hamming(7,4): p1=d1⊕d2⊕d4, p2=d1⊕d3⊕d4, p4=d2⊕d3⊕d4; veri 1011 → kod 0110011; 5. bit bozulursa sendrom 5 → düzeltilir.
- Mode S CRC-24: 0x1FFF409; örnek çerçevede ilk 88 bit kalanı 0x576098 = son 24 bit; 112 bit üzerinden kalan 0.
- Kod oranı R=k/n; R=1/2 → 100 Mbit/s bilgi için 200 Mbit/s toplam akış.

Tüm bu değerler `node scripts/verify-numbers.mjs` tarafından (185 kontrol) otomatik sınanır. Altyazı kelime hizalaması runtime `captions.js` motoruyla ölçülür: tüm sahnelerde eşleşme min. %65, ortalama %89,7; en büyük interpole boşluk 2,74 sn.
