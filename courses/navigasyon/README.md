# Sıfırdan Navigasyona — Pusuladan Kalman'a

> **PUSULADAN KALMAN'A · ATALETSEL NAVİGASYON VE GNSS**
> Navigasyon & Sensör Füzyonu · 13 bölüm · 54 canvas sahne · 45:39 Türkçe nöral anlatım · 6 gerçek hesap laboratuvarı · 26 soru · 189 terim · 16 duraklı görselli tarihçe

Telefonunuzdaki mavi noktadan başlayıp manyetometre, jiroskop, GNSS, Kalman filtresi ve INS/GNSS füzyonuna uzanan zinciri tek bir hikâye olarak kurar. Her sahne bu derse özel çizilmiş canlı bir görselleştirmedir; her soyut formül aynı ekranda okunan sayısal bir değere veya oynayabileceğiniz bir laboratuvara bağlanır.

![Kapak](docs/qa/cover.png)

## Öne çıkanlar

- **Sesli sinema:** 54 sahne, `yazgi-tts-1` (`male-01`) Türkçe nöral anlatım, kelime bazlı karaoke altyazı, 45:39 dakika.
- **6 interaktif laboratuvar** — tarayıcıda gerçek matris/geometri hesabı:
  1. **Koordinat Dönüştürücü** (Bölüm 01) — WGS-84 → ECEF → NED, ters dönüşüm hatası, yerel hız ve rota açısı.
  2. **Gyro Entegrasyonu & Drift** (Bölüm 03–04) — bias + ARW ile açı entegrasyonu, durgun faz bias kestirimi.
  3. **Tamamlayıcı Filtre** (Bölüm 05) — alçak/yüksek geçiren birleşimi, `α ↔ τ ↔ f_c`, manyetik bozulma.
  4. **1B Kalman & Ayar Tezgâhı** (Bölüm 08–09) — `Q`/`R` sürgüleri, kazanç, yenilik, kovaryans yakınsaması, Gauss çarpımı, NIS.
  5. **EKF Konum & Yönelim** (Bölüm 10) — 4 durumlu EKF, GNSS kesintisi, canlı kovaryans elipsi ve yenilik vektörü.
  6. **GNSS DOP & Trilaterasyon** (Bölüm 06) — yinelemeli en küçük kareler, HDOP/VDOP/PDOP/GDOP, uydu geometrisi, maske ve kentsel engelleme.
- **Ansiklopedi (5 sekme):** KaTeX'li derinleşme notları (13 bölüm, **104.462 karakter**, 39 çözümlü örnek), Mini Test (26 açıklamalı soru), Sözlük (189 terim, Türkçe karaktersiz arama + bölüm filtresi), Tarihçe (16 duraklı görselli zaman çizelgesi), **Kalman Ayar Kartı** (Q/R seçimi, yenilik testi, sensör gürültü yoğunlukları).
- **Gerçek arşiv:** Wikimedia Commons'tan 20 WebP fotoğraf (en büyüğü 158 KB), 16 durağın tamamında ve 7 bölümün sahnelerinde; lisans/atıf tablosu `docs/KAYNAKCA.md`.
- **Kalite:** 128 doğrulama kontrolü, 119 Playwright uçtan uca testi, sıfır konsol hatası, iki turlu görsel/cihaz rötüşü.

## Hızlı başlangıç

Gereksinimler: Node.js 18+ (geliştirme Node 24 ile yapıldı), isteğe bağlı Playwright testleri için Chrome (`C:/Program Files/Google/Chrome/Application/chrome.exe` veya Edge).

```powershell
cd courses/navigasyon
npm install
npm run dev        # geliştirme sunucusu
npm run build      # üretim derlemesi (dist/)
npm run preview    # derlemeyi önizle
```

| Komut | Ne yapar |
|---|---|
| `npm run verify` | 116 sayısal/veri + 12 metin koruması (`scripts/verify-numbers.mjs`) |
| `npm test` | Derleme + boş portlu preview üzerinde 119 Playwright kontrolü (`tests/smoke.mjs`) |
| `npm run qa:shots -- --all --ui --labs --devices --motion` | Görsel QA kareleri, kontak sayfaları ve hareket çiftleri (`docs/qa/`) |
| `npm run audio:extract` | Anlatım metinlerini `script/narration.json` dosyasına çıkarır |
| `node ../../scripts/tts-lock.mjs "<python>" scripts/generate_audio.py --force` | yazgi-tts-1 (`male-01`) ile 54 sahnenin sesini ve `public/audio/manifest.json` kelime zamanlamalarını üretir (paylaşımlı GPU için global kilit) |

Hub kaydı `course.json` ve `hub/cover.webp` dosyalarından otomatik oluşur. Monorepo kökünden yerel hub derlemesi:

```powershell
node scripts/build-site.mjs --only=navigasyon --skip-install
```

## İçerik haritası

| # | Bölüm | Sahne | Süre | Lab | Konular |
|---|---|---:|---:|---|---|
| 00 | Neredeyim? | 3 | 02:01 | — | Navigasyon problemi, referans çerçeveleri, tarihçe |
| 01 | Koordinat Sistemleri ve Kinematik | 4 | 03:07 | Koordinat Dönüştürücü | WGS-84, ECEF, NED/ENU, Euler, kuaterniyon, rota açısı |
| 02 | Pusula ve Manyetik | 3 | 02:14 | — | Manyetometre, sapma, eğim, hard/soft iron, kalibrasyon |
| 03 | İvmeölçer ve Jiroskop | 5 | 03:53 | Gyro Entegrasyonu & Drift | MEMS, özgül kuvvet, açısal hız, bias, drift |
| 04 | IMU Hataları ve Kalibrasyon | 4 | 03:23 | Gyro Entegrasyonu & Drift | Bias, ölçek, sıcaklık, rastgele yürüyüş, Allan varyansı |
| 05 | Yönelim ve Dead Reckoning | 4 | 03:29 | Tamamlayıcı Filtre | Tutum entegrasyonu, gimbal lock, Madgwick/Mahony |
| 06 | GNSS Temelleri | 5 | 04:13 | GNSS DOP & Trilaterasyon | Trilaterasyon, kod/taşıyıcı, DOP, hata kaynakları |
| 07 | Farklı GNSS ve RTK | 4 | 03:37 | — | DGPS, RTK, LAMBDA, PPP, SBAS, çoklu takımyıldız |
| 08 | Olasılık ve Durum Kestirimi | 5 | 04:28 | 1B Kalman & Ayar | Gauss, Bayes, kovaryans elipsi, MAP/MMSE |
| 09 | Kalman Filtresi | 5 | 04:34 | 1B Kalman & Ayar | Tahmin + düzeltme, yenilik, kazanç, 1B örnek, Q/R |
| 10 | EKF, UKF ve Hata Durumlu Kalman | 4 | 03:38 | EKF Konum & Yönelim | Jacobian, UKF sigma noktaları, ESKF, tutum |
| 11 | Füzyon: INS/GNSS/Baro/Manyetik | 4 | 03:31 | — | Gevşek/sıkı bağlı füzyon, ZUPT, faktör grafiği |
| 12 | Navigasyon Uygulamaları | 4 | 03:31 | — | İHA, otonom araç, gemi, denizaltı, füze, uzay |

**Toplam:** 13 bölüm · 54 sahne · 45:39 · 6 benzersiz lab (8 bölüme bağlı) · 26 soru · 189 terim.

## Ekran görüntüleri

| Sinema görünümü | 1B Kalman & Ayar Tezgâhı |
|---|---|
| ![Sinema](docs/qa/ui-cinema.png) | ![1B Kalman labı](docs/qa/lab-kalman1d.png) |

| EKF Konum & Yönelim | GNSS DOP & Trilaterasyon |
|---|---|
| ![EKF labı](docs/qa/lab-ekf2d.png) | ![GNSS labı](docs/qa/lab-gnss.png) |

Diğer lab görüntüleri: `docs/qa/lab-coord.png`, `docs/qa/lab-gyro.png`, `docs/qa/lab-compfilter.png`. Tüm sahne kareleri, UI sekmeleri, cihaz görüntüleri ve kontak sayfaları `npm run qa:shots -- --all --ui --labs --devices --motion` ile `docs/qa/` altına üretilir.

## Proje yapısı

```
courses/navigasyon/
├─ course.json, hub/cover.webp     Hub kaydı ve 1200×675 kapak (48 KB)
├─ index.html, src/main.js         Kapak, sinema, konsol, çekmeceler, ansiklopedi, lab katmanı
├─ src/engine/                     draw.js, stage.js, cover.js, captions.js
├─ src/chapters/                   ch00–ch12 sahne renderer'ları + kit.js
├─ src/labs/                       mat.js, geo.js, kalman-core.js, gnss-core.js + 6 lab arayüzü
├─ src/data/                       chapters/ch00–12, deep/ch00–12 (KaTeX), glossary, labs, timeline, tuningCard
├─ public/audio/                   54 MP3 + manifest.json (kelime zamanlamaları)
├─ public/img/history/             20 WebP arşiv fotoğrafı + _downloads.json
├─ scripts/                        verify-numbers.mjs, qa-screenshots.mjs, generate_audio.py, fetch_images.py, extract-narration.mjs
├─ tests/smoke.mjs                 119 Playwright kontrolü
└─ docs/                           PLAN, QA-RAPORU, SUNUM_METNI, KAYNAKCA, arastirma/, qa/
```

## Dokümantasyon

- [`docs/PLAN.md`](docs/PLAN.md) — hedef kitle, bölüm haritası, lablar, riskler, kalite kapıları, durum.
- [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) — test sonuçları, iki turlu rötüş (bulgu → düzeltme → doğrulama), cihaz kontrolleri.
- [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md) — 54 sahnenin anlatım metni ve 26 quiz sorusu.
- [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) — teknik standartlar/kaynaklar + fotoğraf lisans ve atıf tablosu.
- [`docs/arastirma/`](docs/arastirma/) — doğrulanmış araştırma notları: koordinat/jeodezi, Kalman/EKF/füzyon, GNSS/DOP/RTK.

## QA özeti

| Kontrol | Sonuç |
|---|---|
| `npm run verify` | 116/116 sayısal/veri + 12/12 metin koruması |
| `npm test` | 119 geçti, 0 başarısız, 0 konsol hatası |
| `npm run build` | Temiz |
| Hub derlemesi (`--only=navigasyon --skip-install`) | `_site/courses/navigasyon/` 152 dosya, 54 MP3, 20 WebP, kapak 48 KB |
| Görsel QA (`--all --ui --labs --devices --motion`) | 54 sahne + kapak + 8 UI + 6 lab + 10 cihaz karesi; konsol hatası yok |
| Ses | 54/54 sahne, 45:39, kelime zamanlamaları tam |
| Cihazlar | 390×844, 844×390, 768×1024, 1024×768: yatay taşma yok, altyazı çakışması yok |

## Teknoloji

Vite · saf ES modülleri · Canvas 2D (1600×900 mantıksal dünya) · KaTeX (yerel paket, CDN yok) · Space Grotesk / Manrope / JetBrains Mono (yerel `@fontsource-variable`) · Playwright (test/QA) · Python + yazgi-tts-1 / faster-whisper / ffmpeg (ses üretimi, yalnızca geliştirme zamanı) · `localStorage` anahtarı `gorsel-dersler-navigasyon-v1`.

## Lisans ve atıf

Kod ve özgün içerik ders deposunun lisansına tabidir. Arşiv fotoğrafları ilgili Wikimedia Commons lisanslarıyla (PD, CC0, CC BY, CC BY-SA) kullanılmıştır; yazar, lisans ve kaynak bağlantıları için `docs/KAYNAKCA.md` §2 tablolarına bakın.
