# Araştırma Notu 1 — Görüntü İşleme Temelleri, Histogram, Konvolüsyon ve 2B Fourier

Bu not, dersin 00–05. bölümlerindeki sayısal iddiaların ve `scripts/verify-numbers.mjs` içindeki kontrollerin kaynak özetidir. Tüm hesaplar kodla bağımsız olarak tekrar doğrulanmıştır.

## 1. Örnekleme, kuantizasyon ve bellek

- Görüntü modeli: `I[m,n] = Q(f(mΔx, nΔy))`, `M×N` piksel, kanal başına `B` bit.
- Ham bayt: `M·N·C·B/8`. 4000×3000 RGB 8 bit = 36.000.000 bayt (36 MB onluk); 12 bit Bayer (tek değer/piksel) = 18 MB.
- Bit derinliği: 8 bit 256 seviye, 12 bit 4096 seviye; tam ölçek adımı `1/(2^B−1)`.
- Sensör örneği: 36 mm genişlik / 6000 piksel → `p = 6 µm`, Nyquist `1/(2p) = 83,33 lp/mm`.
- sRGB aktarım: `C = 1,055·L^(1/2,4) − 0,055` (L > 0,0031308), aksi halde `12,92·L`. L=0,2 → C≈0,4846; tersi 0,200. Kodlanmış uzayda ortalama ile doğrusal uzayda ortalama farkı (0,2 ve 0,6 örneği) derinleşme ch01'de sayısal olarak gösterilir.
- RGB→YCbCr (BT.601): `Y=0,299R+0,587G+0,114B`; `Cb=128−0,168736R−0,331264G+0,5B`; `Cr=128+0,5R−0,418688G−0,081312B`. Kırmızı (255,0,0) → Y=76,245, Cb≈84,97, Cr=255,5 (8 bitte kırpılır).
- RGB→HSV örneği (230,80,120): V=0,902, S=0,652, H≈344°.
- CIE Lab: D65 beyaz noktası; orta gri 128 → doğrusal Y≈0,2159 → L*≈53,6.

Kaynaklar: IEC 61966-2-1 (sRGB), ITU-R BT.601, CIE 15:2004, Gonzalez & Woods *Digital Image Processing* 4. baskı.

## 2. Noktasal işlemler ve histogram

- Doğrusal seviye: `s = clip(a·r + b, 0, L−1)`. Örnek görsel üzerinde `a=1,9, b=−96` germe; kırpılan piksel yüzdesi canlı hesaplanır.
- Gama: `s = (L−1)(r/(L−1))^γ`. γ=0,45 koyuları açar; γ=2,2 koyulaştırır.
- Histogram eşitleme: `c(k)=Σ_{j≤k} h(j)/(MN)`, `s_k=round((L−1)c(k))`. 8 piksellik örnek `[50,50,80,120,120,120,200,250]` → `[64,64,96,191,191,191,223,255]`. `c_min` düzeltmeli varyant `[0,43,170,213,255]` verir; ders standart formülü kullanır ve farkı açıklar.
- CLAHE (Zuiderveld 1994): görüntüyü karolara böler, histogram tepe noktalarını kırpma sınırında kesip kütleyi tüm seviyelere dağıtır, karo dönüşümlerini bilineer interpolasyonla birleştirir. Uygulamada 96×96 görselde 4×4 karo (24×24 piksel) ve `clipLimit = max(4, round((S/H)·8·α))` kullanılır; bu, dersin gösterim amaçlı ölçeklemesidir ve `α` arttıkça yerel kontrast ve gürültü birlikte artar.

## 3. Konvolüsyon, Gauss ve medyan

- Ayrık korelasyon/konvolüsyon: `g[m,n]=Σ_i Σ_j w[i,j] f[m−i,n−j]`. Simetrik çekirdeklerde ikisi aynıdır.
- Gauss: `Gσ(x,y) ∝ exp(−(x²+y²)/(2σ²))`. 3×3 σ≈1 için `[1 2 1;2 4 2;1 2 1]/16` (toplam 1); 5×5 σ=1,4 normalize edilmiş ağırlıklar kullanılır.
- Ayrıştırılabilirlik: `K×K` doğrudan 2B çekirdek `K²` çarpma, iki 1B geçiş `2K`. K=15 için 225 → 30 (7,5×).
- Örnek Sobel hesabı: `[10 20 30; 40 50 60; 70 80 90]` yamasında `Gx=80`, `Gy=180`; |∇f|=197,0.
- Medyan: 3×3 ortanca; `[10,10,10;10,255,10;10,10,10]` → 10. Tuz–biber gürültüsünü siler, kenarı korur; ince çizgi ve köşeleri aşındırabilir.
- Unsharp masking: `g=f+α(f−Gσ*f)`, α=1,25; Laplastiyen 4-komşuluk `[0 1 0;1 −4 1;0 1 0]` toplamı 0, düz bölgede yanıt sıfır.
- Dolgu türleri: sıfır, kopyalama (replicate), yansıtma (reflect), sarmalama (wrap). Sıfır dolgu kenar filtresinde koyu çerçeve üretir.

## 4. 2B DFT, filtreleme ve homomorfik filtre

- 2B DFT: `F[k,l]=Σ_m Σ_n f[m,n] e^(−j2π(km/M+ln/N))`; tersinde `1/(MN)`. 2×2 örnek `[[1,2],[3,4]]` → `F=[[10,−2],[−4,0]]`.
- `fftshift` DC'yi merkeze taşır; log genlik `log(1+|F|)` görüntüleme içindir.
- Konvolüsyon teoremi: `g=f*h ↔ G=F·H`. Gerçek çıktı için maske eşlenik simetrik olmalıdır: `H(−k,−l)=H*(k,l)`.
- Butterworth LP: `H=1/(1+(D/D0)^(2n))`; D=D0'da H=1/2. Gauss LP: `exp(−D²/(2D0²))`. HP = 1−LP. Bant: `exp(−(D−D0)²/(2bw²))`.
- Çentik filtre: periyodik gürültü `A·sin(2π(fx·x+fy·y)/N)` spektrumda `±(fx,fy)` çevresinde eşlenik iki tepe üretir; her iki tepe çevresindeki disk sıfırlanır. Derste N=64, fx=10, fy=6, r₀=4 px.
- Homomorfik: `f=i·r` → `ln f = ln i + ln r` → FFT → `H(D)=(γH−γL)(1−e^(−cD²/D0²))+γL` → IFFT → exp. γL=0,5, γH=2,0, D0=9, c=1. `H(0)=γL=0,5`; `H(D0)=1,448` (c=1); `H(∞)=γH=2,0`.
- Not: γL<1 log-domeninde ortalama log parlaklığı düşürdüğü için gösterimde çıktı RGB ortalaması giriş ortalamasına ölçeklenir (sahne ve labda aynı yaklaşım). Bu, homomorfik filtrenin aydınlatma düzeltmesi etkisini bozmaz.

Kaynaklar: Cooley & Tukey 1965; Oppenheim, Schafer & Stockham 1968; Gonzalez & Woods; Bracewell.

## 5. Doğrulama

`npm run verify` içinde FFT/IFFT yuvarlama hatası (<1e-9), 2×2 DFT, Otsu örneği (T=2, σB²=5,29), eşitleme LUT'u, Gauss toplamı, Sobel rampası, medyan, Canny karesi, Hough tepeleri (ρ=12/51, θ=0/90°), morfolojik dualite, uzaklık dönüşümü, SAR çözünürlükleri ve PSNR kontrolleri otomatik koşar.
