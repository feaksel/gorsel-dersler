<img src="assets/icon.svg" width="64" height="64" alt="">

# Sıfırdan Gömülüye — Kayıttan RTOS'a

Elektrik-elektronik, bilgisayar ve mekatronik mühendisliği öğrencileri için **sesli, animasyonlu, etkileşimli Türkçe gömülü sistemler ansiklopedisi**. Karta enerji verildiği andan başlayıp Cortex-M mimarisi, startup/linker, kayıt seviyesi GPIO, saat ağacı, kesmeler, zamanlayıcılar, ADC/DAC, UART/SPI/I²C/CAN, DMA, ring buffer, CRC, SWD/RTT, FreeRTOS, bootloader, güvenli OTA, enerji bütçesi ve gerçek zamanlı motor/İHA kontrolüne uzanan zinciri 55 özel canvas sahnesinde anlatır.

- **13 bölüm · 55 sahne · 46:41 Türkçe nöral erkek anlatım** (`yazgi-tts-1`, `male-01`; 55 MP3 + kelime zamanlamalı manifest; ffmpeg yayın mastering'i, 96 kbps mono MP3)
- **Kelime bazlı karaoke altyazı** (`faster-whisper` zamanlamalarıyla `public/audio/manifest.json`), CC aç/kapat, hız (0.75×–1.75×), sessiz
- **6 interaktif laboratuvar**: Kayıt Seviyesi GPIO & Blink, Kesme Önceliği & NVIC, Zamanlayıcı & PWM Motor, UART/SPI/I²C Protokol Çözücü, RTOS Görev Zamanlayıcı, Ring Buffer & CRC
- **Ansiklopedi çekmecesi**: 13 bölüm KaTeX'li derinleşme notu (~104 bin karakter, her bölümde ≥3 çözümlü örnek), 26 açıklamalı mini test sorusu, 197 terimlik sözlük, 16 duraklı görselli tarihçe ve **Register & Komut Föyü** (gerçek STM32F446RE adresleri + Thumb-2 özeti)
- **20 gerçek Wikimedia Commons fotoğrafı** (PD/CC0/CC BY/CC BY-SA; lisans ve atıf tablosu `docs/KAYNAKCA.md`)
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu ve final kartı, ilerleme kaydı (`gorsel-dersler-gomulu-v1`), klavye kısayolları

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)

| Lab 01 — GPIO & Blink | Lab 03 — Zamanlayıcı & PWM |
|---|---|
| ![GPIO labı](docs/qa/lab-gpio.png) | ![Timer labı](docs/qa/lab-timer.png) |
| **Lab 04 — Protokol Çözücü** | **Lab 05 — RTOS Zamanlayıcı** |
| ![Protokol labı](docs/qa/lab-proto.png) | ![RTOS labı](docs/qa/lab-rtos.png) |

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24.14.1 ile yapıldı), Chrome veya Edge (QA/test), ses yeniden üretimi için Python 3.12 + `yazgi_tts` + `faster_whisper` + `ffmpeg` (isteğe bağlı).

```bash
npm install
npm run dev        # http://127.0.0.1:4173
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist önizleme
```

Test ve doğrulama:

```bash
npm run verify                     # 90+ sayısal/veri + metin koruması
npm test                           # 90+ Playwright uçtan uca kontrolü (boş port, dist preview)
npm run qa:shots -- --all --ui --labs --mobile   # docs/qa/ görselleri (boş port)
py -3.12 scripts/contact-sheets.py # kontak sayfaları
```

> `npm test` ve `qa:shots` sabit port kullanmaz; `net.createServer().listen(0)` ile boş port bulur, `vite preview`ı kendisi başlatır ve iş bitince süreci kapatır.

Ses üretimi (global GPU kilidi altında):

```bash
npm run audio:extract
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
```

## İçerik Haritası

| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|---|---|---|
| 00 | Gömülü Sistem Nedir? | 3 | — | Enerji verildiği an, MCU vs PC, gömülü dünyanın haritası, gerçek zaman |
| 01 | Cortex-M Mimarisi | 4 | — | ARMv7-M, R0–R15/özel kayıtlar, 4 GB bellek haritası, exception modeli, Thumb-2 |
| 02 | İlk Program: Startup, Linker, Kayıtlar | 5 | Kayıt Seviyesi GPIO & Blink | Araç zinciri, vektör tablosu, linker script, RCC/GPIO, BSRR blink |
| 03 | Saat Ağacı ve Güç | 4 | — | HSE/HSI/PLL, prescaler'lar, Sleep/Stop/Standby, RTC & VBAT |
| 04 | Kesmeler ve Olaylar | 4 | Kesme Önceliği & NVIC | Polling vs kesme, NVIC öncelik, EXTI/PC13, ISR kuralları |
| 05 | Zamanlayıcılar: PWM, Capture, Encoder | 5 | Zamanlayıcı & PWM Motor | PSC/ARR/CCR, PWM/ölü zaman, input capture, encoder 4×, IWDG |
| 06 | ADC/DAC ve Analog Arayüz | 4 | — | SAR ADC, tarama+DMA, sample time, DAC + RC, sinyal zinciri |
| 07 | Haberleşme: UART, SPI, I²C, CAN | 5 | UART/SPI/I²C Protokol Çözücü | Çerçeve, BRR, CPOL/CPHA, ACK/NACK, CAN hakemliği, seçim |
| 08 | DMA, Bellek ve Hata Ayıklama | 4 | Ring Buffer & CRC | DMA, SPSC ring buffer, CRC-8/16/32, SWD/RTT/DWT, HardFault |
| 09 | Gerçek Zamanlılık ve RTOS | 5 | RTOS Görev Zamanlayıcı | Deadline, FreeRTOS görevleri/PendSV, kuyruk/mutex, priority inversion |
| 10 | Protokol Tasarımı ve Bootloader | 4 | — | Çerçeveleme, FSM, Flash bootloader, A/B imzalı yükseltme |
| 11 | Düşük Güç, Güvenlik ve Ürünleşme | 4 | — | Enerji bütçesi, güvenli önyükleme/RDP, üretim testi, OTA/CRA |
| 12 | Saha: Motor, Sensör, Kontrol | 4 | — | Kapalı çevrim, ayrık PID, tamamlayıcı süzgeç, İHA uçuş kontrolcüsü |
| **Toplam** | **13 bölüm** | **55** | **6 lab** | 26 soru · 197 terim · 16 durak · 20 fotoğraf |

Tam anlatım metni ve quizler: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md). Teknik kaynaklar ve fotoğraf lisans tablosu: [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md). Araştırma notları: [`docs/arastirma/`](docs/arastirma/).

## Kullanım

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını aşar; ardından anlatı sesi, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama veya sürükleme, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Tarihçe · Föy). Çekmece açılırken ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki “Laboratuvar” (`L`); laboratuvar içi sol gezinme çubuğuyla 6 lab arasında geçilir. Her lab “İlgili bölümü aç” düğmesiyle bağlı bölüme döner.

### Klavye kısayolları

| Tuş | İşlev |
|---|---|
| `Boşluk` | Oynat / duraklat (kapakta: başlat) |
| `←` / `→` | 5 saniye geri / ileri |
| `Shift + ←` / `→` | Önceki / sonraki sahne |
| `N` | Sonraki sahne (bölüm sonundaysa sonraki bölüm) |
| `S` | Oynatma hızını döndür (0.75×–1.75×) |
| `C` | Altyazıları aç / kapat |
| `M` | Sesi aç / kapat |
| `B` | Bölümler çekmecesi |
| `D` | Derinleşme / Ansiklopedi çekmecesi |
| `L` | Laboratuvarı aç |
| `F` | Tam ekran |
| `Esc` | Açık çekmece / laboratuvarı kapat |

İlerleme, tamamlanan sahneler, quiz cevapları ve tercihler tarayıcıda `gorsel-dersler-gomulu-v1` anahtarıyla saklanır; Bölümler çekmecesinden sıfırlanabilir.

## Proje Yapısı

```
gomulu/
├─ index.html                 Uygulama iskeleti (kapak, sinema, konsol, çekmeceler, lab katmanı)
├─ course.json                Hub kaydı (sıra 11, iz dijital, ikon cpu, pembe/amber palet)
├─ hub/cover.webp             1200×675 kapak küçük resmi (≤ 120 KB)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, Föy, lab denetleyicisi
│  ├─ styles.css              “Gece laboratuvarı” arayüzü + register/föy/lab stilleri + responsive
│  ├─ engine/                 draw.js, embed.js (register/çip/scope/motor/FSM), stage.js, cover.js, captions.js
│  ├─ chapters/ch00–ch12.js   55 sahnenin özgün canvas çizimleri
│  ├─ labs/                   6 interaktif simülasyon + common.js + index.js
│  ├─ data/                   chapters/chXX, deep/chXX, glossary (197), timeline (16), labs, foy, chapters.js
│  └─ ui/icons.js             SVG ikon kütüphanesi
├─ public/
│  ├─ audio/                  chXX-sY.mp3 (55) + manifest.json (süre + kelime zamanlamaları)
│  ├─ img/history/            20 Wikimedia Commons fotoğrafı (WebP) + _downloads.json
│  └─ favicon.svg
├─ scripts/
│  ├─ extract-narration.mjs, generate_audio.py, fetch_images.py
│  ├─ verify-numbers.mjs, qa-screenshots.mjs, contact-sheets.py, make_cover.py
├─ tests/smoke.mjs            Playwright uçtan uca testler (boş port)
└─ docs/                      PLAN.md, QA-RAPORU.md, SUNUM_METNI.md, KAYNAKCA.md, arastirma/, qa/
```

## Kalite ve QA Özeti

- `npm run verify`: **96/96** sayısal/veri kontrolü + **10/10** metin koruması (`scripts/verify-numbers.mjs`).
- `npm test`: **119/119** Playwright smoke testi; kapak → başlat, oynat/duraklat, sahne gezinme, zaman çizelgesi, hız/CC/ses/kısayollar, karaoke altyazı, KaTeX, quiz + `localStorage`, sözlük (Türkçe karakter duyarsız arama), tarihçe, Föy, 13 bölüm çekmecesi, 6 lab + özel simülasyon doğrulamaları, bölüm sonu/final kartı, yenilemede devam, mobil (390×844), mobil yatay (844×390) ve tablet (768×1024) taşma/altyazı yerleşimi, sıfır konsol hatası.
- Görsel rötüş: iki tur; tüm sahnelerin %62 kareleri, kapak, UI, 6 lab ve mobil/tablet kareleri incelendi; bulgular `docs/QA-RAPORU.md` içinde (bulgu → düzeltme → doğrulama). Ek olarak `node scripts/motion-check.mjs`: 55/55 sahne hareketli, 0 `ctx.save/restore` sızıntısı.
- `node scripts/build-site.mjs --only=gomulu --skip-install`: hub + ders alt yol derlemesi `/courses/gomulu/` altında doğrulanır (`_site/courses/gomulu/`, `courses.generated.js` içinde `gomulu` kaydı).
