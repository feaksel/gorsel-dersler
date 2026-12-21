# Araştırma Notu 03 — Donanımda DSP, gerçek zaman ve SDR

## Kayan nokta vs sabit nokta
- IEEE 754 float32: 1 işaret, 8 üs, 23 kesir biti; ~7 anlamlı ondalık basamak, geniş dinamik aralık, ancak daha karmaşık ve güç yoğun aritmetik. Uzun toplamlarda birikimli yuvarlama sonuçları işlem sırasına duyarlı kılar.
- Q1.15: 1 işaret + 15 kesir biti, aralık $[-1, 1-2^{-15}]$, LSB $2^{-15}\approx3{,}052\times10^{-5}$. Çarpım Q2.30’a genişler; 15 bit sağa kaydırma gerekir. Akümülatörde 32–48 bit koruma biti taşma riskini azaltır. Taşmada sarmalama (wrap-around) işaretin ani ters dönmesine, doyum (saturation) en büyük değere kırpmaya yol açar.
- Örnek: 0,5 (16384) × 0,2 (6554) = 107.380.736; >>15 → 3277/32768 = 0,100006 (gerçek 0,1000061).

## DSP çekirdekleri
- MAC (multiply–accumulate) tek çevrimde $a\leftarrow a+b\cdot c$. Değiştirilmiş Harvard mimarisi komut ve veriyi aynı çevrimde getirir; donanım döngüsü (zero-overhead loop) dallanma yükünü kaldırır; dairesel adresleme kayan pencereyi kopyalamadan sunar.
- Texas Instruments, 8 Nisan 1983’te TMS32010’u tanıttı (16 bit sabit nokta, değiştirilmiş Harvard, çevrim başına MAC). Ardından TMS320C25/C54x/C6000 ve C7000 aileleri geldi; C54x, 1990’larda GSM telefonlarında kullanılan DSP’ler arasındaydı. (Wikipedia “TMS320”, erişim 2026; TI ürün belgeleri.)
- Modern FPGA’lerde DSP48E1 dilimi 25×18 bit çarpıcı, ön toplayıcı ve 48 bit akümülatör sunar (Xilinx UG479). Çok çekirdekli/vektörel DSP’ler ve CMSIS-DSP gibi kütüphaneler FIR/IIR/FFT rutinlerini SIMD ile hızlandırır.

## Gerçek zamanlılık ve gecikme bütçesi
- Örnek başına işleme 1/fs içinde bitmelidir (48 kHz’de 20,83 µs). Blok işleme $N/fs$ tampon gecikmesi ekler (64 örnek → 1,333 ms; 256 → 5,333 ms) ama DMA/çift tamponlama ile verimlidir.
- Toplam gecikme = ADC + tampon + hesaplama + DAC. 48 kHz, blok 64 örneğiyle örnek bütçe: 0,10 + 1,333 + 0,40 + 0,15 ≈ 1,98 ms. Gerçek zamanlılık garantisi ortalama değil en kötü durum çalışma süresi (WCET) ile verilir.
- ITU-T G.168 eko iptalci testleri, 3GPP TS 26.131/132 terminal akustik testleri gecikme ve ses kalitesi hedeflerini düzenler.

## IQ, DDC ve SDR
- Gerçek bant geçiren sinyal $x(t)=\Re\{z(t)e^{j\omega_ct}\}$, $z=I+jQ$. Karma çarpma $x[n]e^{-j\omega_c n}$ tek kopyayı taban banda indirir; gerçek kosinüsle çarpma $\pm\omega_c$ kopyaları üretir ve ayna sinyali sinyalle çakışır.
- DDC zinciri: NCO → karma karıştırıcı → LPF → desimasyon. RTL-SDR (2012’de RTL2832U DVB-T dongle’larının ham I/Q vermesiyle yaygınlaştı) 8 bit I/Q örnekleri 2,4 MS/s civarında sunar; FUNcube Dongle (2011), Perseus (2009), Rad1o (2015) tarihçedeki gerçek örneklerdir.
- Eşleşen filtre AWGN’de SNR’ı örnekleme anında en büyükler: $h[n]=s[N-1-n]$, çıkış otokorelasyon, tepe enerji $E_s$, SNR $=2E_s/N_0$. Verici RRC + alıcı eşleşen RRC = ISI’sız yükseltilmiş kosinüs; yuvarlanma $\alpha$ bant genişliği ile kuyruk uzunluğunu dengeler. Taşıyıcı/zamanlama döngüleri (Costas, Gardner) SDR alıcısının olmazsa olmazıdır.

## Standartlar ve doğrulama
- IEEE 754-2019 (kayan nokta); IEEE Std 1057 ve 1241 (ölçüm/ADC); ITU-T G.711 ve G.168; 3GPP TS 26.131/132 ve TS 36.104; ETSI EN 300 328; Xilinx UG479; ARM CMSIS-DSP.
- Dersin sayısal doğrulaması `scripts/verify-numbers.mjs` içinde 140+ kontrolle yapılır: Q1.15 örnekleri, gecikme bütçesi, biquad katsayıları, FFT maliyeti, Welch/AR, eşleşen filtre enerjisi vb.
