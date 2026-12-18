# 06 · Sıfırdan Sinyale — Örnekten Spektruma (DSP)

> **Klasör / id:** `courses/dsp` · **Sıra:** 6 · **İz:** `temel` · **İkon:** `activity`
> **Renkler:** accent `#3fe0c5`, accent2 `#7cc4ff`, grad `["#9df5e4", "#2bc9ae"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 53 sahne · ~44 dk anlatım · 6 lab · 26 soru · ~150 terim · 16 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `SİNYALE` · `name`: `Sıfırdan Sinyale` · `short`: `Sinyale`
- `fullTitle`: `Sıfırdan Sinyale — Örnekten Spektruma` · `category`: `Dijital Sinyal İşleme`
- `kicker`: `ÖRNEKTEN SPEKTRUMA · DİJİTAL SİNYAL İŞLEME`
- `desc`: "Sürekli dünyadan ayrık zamanın büyüsüne: örnekleme, Fourier, z-dönüşümü, FIR/IIR filtreler, FFT, adaptif filtreler ve yazılım tanımlı radyoya açılan kapı. Her adımı dalga formları ve spektrumlarla görerek öğren."
- `blurb`: "Örnekten spektruma: örnekleme, FFT, FIR/IIR, adaptif filtreler ve IQ — sinyali görerek işle."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "dsp sinyal dijital isleme ornekleme nyquist fft dft filtre fir iir z-donusumu konvolusyon lms adaptif spektrum iq sdr"

## Bölüm Haritası (13 bölüm · 53 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Sinyal Nedir? Sürekli ve Ayrık Dünya | 3 | — | Sinyal sınıfları, ayrıklaştırma, neden DSP |
| 01 | Örnekleme ve Nyquist | 5 | Sinyal Karıştırıcı & Örnekleme | Örnekleme, alias, anti-alias filtre, yeniden kurma, oversampling |
| 02 | Ayrık Zaman Sistemleri ve Konvolüsyon | 4 | — | LTI, dürtü yanıtı, konvolüsyon, nedensellik/kararlılık |
| 03 | Z-Dönüşümü ve Transfer Fonksiyonu | 4 | IIR Biquad & Kararlılık | z-düzlemi, kutuplar/sıfırlar, ROC, kararlılık |
| 04 | DFT ve FFT: Spektrumun Mikroskobu | 5 | DFT/FFT Spektrum Laboratuvarı | DFT, FFT kelebeği, sızıntı, pencereleme, çözünürlük |
| 05 | FIR Filtre Tasarımı | 4 | FIR Filtre Tasarımcısı | Doğrusal faz, pencere yöntemi, sinc, kazanç |
| 06 | IIR Filtreler ve Analog Prototipler | 4 | IIR Biquad & Kararlılık | Bilinear dönüşüm, Butterworth/Chebyshev, biquad, kararlılık |
| 07 | Frekans Yanıtı, Bode ve Grup Gecikmesi | 4 | FIR Filtre Tasarımcısı | Frekans yanıtı, dB, kutup-sıfır, grup gecikmesi, faz |
| 08 | Çoklu Hız İşleme | 4 | — | Desimasyon, interpolasyon, polifaz, filtre bankaları |
| 09 | Adaptif Filtreler ve LMS | 4 | LMS Gürültü Temizleyici | Wiener, LMS, NLMS, gürültü giderme, eko iptali |
| 10 | Spektral Kestirim | 4 | DFT/FFT Spektrum Laboratuvarı | Periodogram, Welch, pencere etkisi, AR, çözünürlük |
| 11 | Haberleşme DSP'sine Köprü | 4 | IQ & Dijital Aşağı Çevirme | IQ, karma sinyal, DDC, eşleşen filtre, sembol zamanlama |
| 12 | Donanımda DSP ve Gerçek Zaman | 4 | — | Sabit/kayan nokta, Q15, DSP48, gecikme, uygulama |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 53 sahne.

## 6 Laboratuvar
1. **Sinyal Karıştırıcı & Örnekleme Osiloskobu** — iki sinüs + gürültü karıştır; örnekleme frekansını değiştir; alias'ın spektrumda katlanmasını canlı gör.
2. **DFT/FFT Spektrum Laboratuvarı** — pencere türü (dikdörtgen, Hann, Hamming, Blackman), N ve pencere uzunluğu; sızıntı, çözünürlük, ana lob/genişlik.
3. **FIR Filtre Tasarımcısı** — kesim frekansı, geçiş bandı, pencere ve katsayı sayısı; katsayılar, frekans yanıtı, grup gecikmesi, giriş/çıkış dalgası.
4. **IIR Biquad & Kararlılık** — kutup-sıfır konumlarını z-düzleminde sürükle; kararlılık bölgesi, frekans yanıtı, impuls cevabı.
5. **LMS Gürültü Temizleyici** — gürültülü sinyale LMS uyarlar; adım boyu μ, yakınsama eğrisi, SNR kazancı, öğrenme eğrisi.
6. **IQ & Dijital Aşağı Çevirme** — karma sinüs üret, I/Q düzleminde göster, DDC + desimasyon zinciri, negatif frekans kavramı.

## Gerçek Fotoğraflar ve Tarihçe (≥ 16)
Wikimedia Commons adayları: Jean-Baptiste Fourier portresi, Harry Nyquist, Claude Shannon, Cooley & Tukey (veya FFT tarihi belge), ilk DSP çipi (TMS32010 / Texas Instruments), sayısal osiloskop, sonar/radar ekranı, Shannon'ın bilgi teorisi makalesi, Kalman portresi, DSP kartı, sinyal jeneratörü, spektrum analizörü, sebek? Uygun olanları lisansıyla doğrula.
- Tarihçe 16 durak: Fourier (1807/1822) → Nyquist (1928) → Shannon (1948) → Cooley-Tukey FFT (1965) → ilk DSP çipi (1979-82) → sayısal ses/GSM → günümüz SDR.
- Sahnelerde fotoğraf: 00, 01, 04, 08, 09, 12 bölümlerinde (≥ 7 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 65 bin karakter; her bölümde çözümlü örnek (örnekleme, DFT, FIR katsayısı, biquad, LMS yakınsama).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 16 durak.
- **Ek sekme önerisi:** "DSP Formül Föyü" (DFT, z-dönüşümü, pencere, filtre denklemleri).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Örnekleme teoremi, alias ve anti-alias filtrelemeyi dalga formlarıyla kavramak"
  2. "Ayrık zaman sistemleri, konvolüsyon ve z-dönüşümüyle kararlılığı okumak"
  3. "DFT/FFT, pencereleme ve spektral kestirimle spektrumu doğru yorumlamak"
  4. "FIR/IIR filtreleri tasarlamak; frekans yanıtı ve grup gecikmesini hesaplamak"
  5. "LMS adaptif filtreleri, çoklu hız işlemeyi ve IQ tabanlı SDR zincirini kurmak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (16 duraklı, görselli) · Anlatım (~44 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 16 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 53, "audioSec": 2640, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Grafikler gerçek hesapla çizilmeli (FFT, filtre katsayıları, frekans yanıtı); sahte eğri yok.
- Spektrumlarda dB/lineer geçişi ve eksen etiketleri (Hz, dB) her sahnede okunur olmalı.
- Renk kodlaması: gerçek/ölçülen = accent, sanal/referans = amber, gürültü = soluk gri.
