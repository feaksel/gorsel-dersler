# Sıfırdan Sinyale — Örnekten Spektruma (DSP)

Sürekli dünyadan ayrık zamanın büyüsüne: **örnekleme, Fourier, z-dönüşümü, FIR/IIR filtreler, FFT, adaptif filtreler ve yazılım tanımlı radyo**. Her adım dalga formları, gerçek FFT hesapları ve etkileşimli laboratuvarlarla anlatılır.

- **13 bölüm · 53 canvas sahne · 6 interaktif lab · 26 açıklamalı soru · 164 terimlik sözlük · 16 duraklı tarihçe · 19 Wikimedia Commons fotoğrafı · 13 KaTeX derinleşme notu (~71 bin karakter) + DSP Formül Föyü**
- **42:02** Türkçe nöral anlatım (yazgi-tts-1 / male-01, 53 sahne), kelime kelime karaoke altyazı (`public/audio/manifest.json`).
- Tüm grafikler gerçek hesapla çizilir: radix-2 FFT, pencere spektrumları, FIR tasarımı, `freqz`, bilinear Butterworth biquad, LMS/NLMS simülasyonları, Welch PSD, Q1.15. Sahte eğri yoktur.

## Hızlı başlangıç

```powershell
npm install
npm run dev            # geliştirme (boş port otomatik)
npm run build          # üretim derlemesi -> dist/
npm test               # Playwright smoke (boş port, dist preview)
npm run verify         # 140+ sayısal/metin doğrulaması
npm run qa:shots -- --all --ui --labs --mobile
```

Monorepo kökünden yayın derlemesi:

```powershell
node scripts/build-site.mjs --only=dsp --skip-install
```

Site yayını: `https://feaksel.github.io/gorsel-dersler/courses/dsp/`

## İçerik haritası

| # | Bölüm | Sahne | Lab |
|---|---|---:|---|
| 00 | Sinyal Nedir? Sürekli ve Ayrık Dünya | 3 | — |
| 01 | Örnekleme ve Nyquist | 5 | Sinyal Karıştırıcı & Örnekleme Osiloskobu |
| 02 | Ayrık Zaman Sistemleri ve Konvolüsyon | 4 | — |
| 03 | Z-Dönüşümü ve Transfer Fonksiyonu | 4 | IIR Biquad & Kararlılık |
| 04 | DFT ve FFT: Spektrumun Mikroskobu | 5 | DFT/FFT Spektrum Laboratuvarı |
| 05 | FIR Filtre Tasarımı | 4 | FIR Filtre Tasarımcısı |
| 06 | IIR Filtreler ve Analog Prototipler | 4 | IIR Biquad & Kararlılık |
| 07 | Frekans Yanıtı, Bode ve Grup Gecikmesi | 4 | FIR Filtre Tasarımcısı |
| 08 | Çoklu Hız İşleme | 4 | — |
| 09 | Adaptif Filtreler ve LMS | 4 | LMS Gürültü Temizleyici |
| 10 | Spektral Kestirim | 4 | DFT/FFT Spektrum Laboratuvarı |
| 11 | Haberleşme DSP'sine Köprü | 4 | IQ & Dijital Aşağı Çevirme |
| 12 | Donanımda DSP ve Gerçek Zaman | 4 | — |

## Altı laboratuvar

1. **Sinyal Karıştırıcı & Örnekleme Osiloskobu** — iki ton + gürültü, `fs`, anti-alias; alias frekansı `|f − k·fs|` canlı hesaplanır.
2. **DFT/FFT Spektrum Laboratuvarı** — dikdörtgen/Hann/Hamming/Blackman, `N` ve pencere uzunluğu; 16× aşırı örneklenmiş pencere DTFT'sinden ana lob genişliği ve yan lob seviyesi gerçek ölçülür.
3. **FIR Filtre Tasarımcısı** — `fc`, `N`, pencere; gerçek katsayılar, frekans yanıtı, grup gecikmesi, filtre uygulaması.
4. **IIR Biquad & Kararlılık** — `r`, `θ`, sıfır yarıçapı; z-düzlemi, kararlılık üçgeni, frekans ve impuls yanıtı.
5. **LMS Gürültü Temizleyici** — `μ`, LMS/NLMS, gürültü; 8 denemeli gerçek simülasyon ile öğrenme eğrisi ve ağırlık yakınsaması.
6. **IQ & Dijital Aşağı Çevirme** — `f₀`, `f_lo`, karma/gerçek karıştırma, desimasyon; iki yanlı karma spektrum ve I/Q düzlemi.

Her lab “İlgili bölümü aç” düğmesiyle bağlı bölüme döner; mobilde tek sütuna iner.

## Ekran görüntüleri

- Kapak: [`docs/qa/cover.png`](docs/qa/cover.png) · Hub kapağı: [`hub/cover.webp`](hub/cover.webp) (1200×675, ≤120 KB)
- Sinema arayüzü: [`docs/qa/ui-cinema.png`](docs/qa/ui-cinema.png)
- Ansiklopedi sekmeleri: [`docs/qa/ui-ency-deep.png`](docs/qa/ui-ency-deep.png), [`ui-ency-formulas.png`](docs/qa/ui-ency-formulas.png), [`ui-ency-quiz.png`](docs/qa/ui-ency-quiz.png), [`ui-ency-glossary.png`](docs/qa/ui-ency-glossary.png), [`ui-ency-timeline.png`](docs/qa/ui-ency-timeline.png)
- Tüm 53 sahnenin %62 kareleri: `docs/qa/chXX-sY.png`
- Laboratuvarlar: [`docs/qa/lab-sampling.png`](docs/qa/lab-sampling.png), [`lab-spectrum.png`](docs/qa/lab-spectrum.png), [`lab-fir.png`](docs/qa/lab-fir.png), [`lab-biquad.png`](docs/qa/lab-biquad.png), [`lab-lms.png`](docs/qa/lab-lms.png), [`lab-iq.png`](docs/qa/lab-iq.png)
- Mobil/tablet: `docs/qa/mobile-*.png`

## Dokümantasyon

- [`docs/PLAN.md`](docs/PLAN.md) — hedef kitle, bölüm haritası, lablar, riskler, kalite kapıları
- [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md) — tüm anlatım metinleri ve quizler
- [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) — teknik kaynaklar, standartlar ve fotoğraf lisans tablosu
- [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) — test sonuçları, görsel rötüş bulguları, cihaz kontrolleri
- [`docs/arastirma/`](docs/arastirma/) — doğrulanmış araştırma notları
- [`docs/qa/`](docs/qa/) — QA kareleri

## Teknik yapı

- Vite + saf ES modülleri; `base: './'` ile tüm varlıklar göreli (`assetUrl`).
- `src/engine/dsp.js`: FFT/DFT, pencereler, FIR, `freqz`, Butterworth biquad, Welch, Q1.15.
- `src/engine/scene.js`: DSP sahneleri için ortak canvas yardımcıları.
- `src/chapters/ch00.js…ch12.js`: 53 özgün sahne (gerçek hesaplarla canlı animasyon).
- `src/labs/*.js`: 6 interaktif lab.
- `src/data/**`: bölüm metinleri, quizler, KaTeX derinleşme notları, sözlük, tarihçe, formül föyü.
- Klavye: `Boşluk` oynat/duraklat, `←/→` 5 sn, `Shift+←/→` sahne, `N` sonraki sahne, `S` hız, `C` altyazı, `M` ses, `B` bölümler, `D` derinleşme, `L` laboratuvar, `F` tam ekran, `Esc` kapat.
- `localStorage`: `gorsel-dersler-dsp-v1`.

## Test ve QA özeti

Son çalıştırma sonuçları [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) dosyasındadır. Özet:

- `npm run verify`: **151/151** sayısal/metin/veri kontrolü
- `npm test`: **126/126** Playwright kontrolü, sıfır konsol hatası, mobil/tablet taşma ve altyazı kontrolü
- `npm run build` ve monorepo `build-site.mjs --only=dsp --skip-install`: **başarılı**
- Dinamizm: **53/53** sahnede iki zaman karesi farklı (`scripts/check-motion.mjs`)
- Görsel rötüş: **2 tur** (R1: 11, R2: 10 bulgu → düzeltme → doğrulama; ayrıntılar `docs/QA-RAPORU.md`)

## Fotoğraf ve lisanslar

Tüm tarihsel fotoğraflar Wikimedia Commons’tan PD / CC0 / CC BY / CC BY-SA lisanslarıyla alınmıştır; ayrıntılı tablo [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) ve `public/img/history/_downloads.json` içindedir. İçerik eğitim amaçlıdır; kaynaklara atıf yapılmıştır.
