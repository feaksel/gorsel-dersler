# Sıfırdan Elektronik Harbe — Karıştırmadan ECCM'e

**Sıfırdan Elektronik Harbe**, elektromanyetik spektrumda bilgi edinme, engelleme ve koruma arasındaki mücadeleyi açık literatürün diliyle anlatan, tamamen Türkçe, sesli ve etkileşimli bir derstir. Spektrumun görünmez altyapısından ESM/ELINT'e, karıştırma denkleminden DRFM'e, chaff bulutlarından frekans atlamaya, TDOA/FDOA konum bulmadan hukuk ve etiğe uzanan 13 bölüm; 53 özel canvas sahnesi, 6 gerçek hesaplama yapan laboratuvar, 26 açıklamalı soru, 150 terimlik sözlük, 15 duraklı görselli tarihçe ve 19 Wikimedia Commons arşiv fotoğrafıyla tek bir statik uygulamada toplanır.

> **Kapsam uyarısı:** Bu ders yalnızca açık literatür, eğitim ve farkındalık amaçlıdır. **Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi içermez.** Laboratuvarlardaki yayıcılar, kütüphaneler ve senaryolar tamamen kurgusal öğretim modelleridir; gerçek bir sistemin frekans, darbe, konum veya güç bilgisi olarak kullanılamaz. Bu sınır kapak notunda, README'de ve tüm derinleşme notlarında açıkça belirtilmiştir.

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)

## Öne çıkanlar

- **13 bölüm · 53 sahne · 44:27 Türkçe nöral anlatım** (`yazgi-tts-1`, `male-01`, yerel nöral Türkçe ses; `ffmpeg` −16 LUFS yayın mastering, 96 kbps mono MP3).
- **Kelime bazlı karaoke altyazı** (`faster-whisper` kelime zamanlamalarıyla `public/audio/manifest.json`; sahnelerin tamamı için kelime bazlı `words` dizisi).
- **6 interaktif laboratuvar (gerçek hesaplama/simülasyon):**
  1. **Karıştırma Denklemi & J/S** — kendi radar / karıştırıcı gücü, mesafeler, anten kazançları, bant genişliği; J/S eğrisi ve yakma (burn-through) menzili; kendini koruma / uzak destek.
  2. **DRFM Aldatma Sinyali** — A-scope'ta gerçek yankı + gecikmeli kopyalar, menzil kapısı takibi, RGPO çekilmesi, niceleme biti → SQNR.
  3. **Frekans Atlama vs Takip Edici** — dar bantlı takipçi, baraj ve kısmi bant karıştırıcı; dwell, yakalama süresi, bant kaybı ve BPSK BER hesabı.
  4. **TDOA/FDOA Konum Bulma** — 4 sensör (sürüklenebilir), hiperboller, FDOA konturları, Gauss–Newton kestirimi, hata elipsi ve GDOP.
  5. **Chaff Bulutu & Radar İzi** — dipol rezonansı, şerit sayısı, rüzgâr/süre, çözünürlük hücresi, bulut RCS'i ve MTI süzgeci.
  6. **RWR Tehdit Triyajı** — tamamen kurgusal eğitim kütüphanesinden PDW'ler; eşik, öncelik politikası, yön, öncelik puanı ve kavramsal ilk aksiyon.
- **Ansiklopedi çekmecesi:** 13 bölüm KaTeX'li derinleşme notu (toplam 70.478 karakter; her bölümde 3 çözümlü örnek, sık yapılan hata, sahadan not ve kapsam uyarısı), 26 açıklamalı mini test sorusu, 150 terimlik kategori + bölüm filtreli ve Türkçe karaktersiz aranabilen sözlük, 15 duraklı fotoğraflı tarihçe.
- **Gerçek arşiv fotoğrafları:** Wikimedia Commons'tan 19 fotoğraf (PD / CC0 / CC BY / CC BY-SA), WebP'ye küçültülmüş (≤180 KB) ve lisans/atıf tablosuyla [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) içinde belgelenmiş; 00, 01, 03, 05, 07, 11. bölümlerde sahnelerin içinde kullanılır.
- **Sesli sunum konsolu:** sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu kartı, final kartı, ilerleme kaydı (`localStorage`: `gorsel-dersler-eh-v1`), klavye kısayolları (`Boşluk`, `←/→`, `Shift+←/→`, `N`, `S`, `C`, `M`, `B`, `D`, `L`, `F`, `Esc`), `prefers-reduced-motion` desteği.

## Hızlı başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), Chrome veya Edge (QA/test için), ses üretimi için Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` (isteğe bağlı; yedek `edge-tts`).

```bash
npm install
npm run dev        # http://127.0.0.1:4173 (Vite uygun portu seçer)

npm run build      # dist/ (uygulama + ses + görseller, göreli yollar)
npm run preview    # dist/ önizleme

npm run verify     # 87 sayısal kontrol + 6 metin koruması
npm test           # 115 Playwright kontrolü; derler, boş portta preview başlatır, kapatır
npm run qa:shots -- --all --ui --labs --devices   # docs/qa/ görsel QA seti
```

> Test ve QA betikleri sabit port kullanmaz: Node `net` ile boş port bulunur, `vite preview --host 127.0.0.1 --port <boş port> --strictPort` başlatılır ve iş bitince süreç kapatılır.

### Ses üretimi

```bash
npm run audio:extract
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
```

Telaffuz sözlüğü (`EH_PRONUNCIATIONS`) `scripts/generate_audio.py` içindedir; çıktı `public/audio/chXX-sY.mp3` ve `public/audio/manifest.json` olur.

## İçerik haritası

| # | Bölüm | Sahne | Ses | Laboratuvar | Derinleşme odağı |
|---|-------|------:|-----|-------------|------------------|
| 00 | Elektronik Harp Nedir? | 3 | 02:31 | — | ES/EA/EP, spektrum, kapsam sınırı |
| 01 | Spektrum ve Sinyal İstihbaratı | 4 | 03:23 | — | Bantlar, ESM/ELINT, RWR, PDW, tek yönlü avantaj |
| 02 | Radarın Gözünden | 4 | 03:18 | Karıştırma Denklemi & J/S | Radar denklemi, RCS, J/S, yakma menzili |
| 03 | Karıştırma Teknikleri | 5 | 04:12 | Karıştırma Denklemi & J/S | Nokta/baraj/süpürmeli/darbe, geometri, güç-ısı |
| 04 | Aldatma ve DRFM | 4 | 03:16 | DRFM Aldatma Sinyali | RGPO/VGPO/AGPO, DRFM, niceleme, ECCM yanıtı |
| 05 | Pasif Karşı Tedbirler | 4 | 03:12 | Chaff Bulutu & Radar İzi | Dipol rezonansı, chaff RCS, flare/decoy, RAM, stealth |
| 06 | ECCM: Frekans ve Zaman | 5 | 04:08 | Frekans Atlama vs Takip Edici | Atlama, darbe sıkıştırma, PRF, LPI, EMCON |
| 07 | ECCM: Uzay ve Polarizasyon | 4 | 03:18 | — | SLB/SLC, adaptif null, monopulse, polarizasyon |
| 08 | Konum Bulma ve Hedefleme | 4 | 03:19 | TDOA/FDOA Konum Bulma | İnterferometri, TDOA, FDOA, GDOP, ESM zinciri |
| 09 | Sinyal Tanıma ve Öğrenme | 4 | 03:28 | RWR Tehdit Triyajı | Deinterleaving, kural vs ML, veri kalitesi, insan denetimi |
| 10 | EH Simülasyonu | 4 | 03:26 | Frekans Atlama vs Takip Edici | Katmanlı model, Monte Carlo, kampanya, V&V |
| 11 | Platformlar ve Sistemler | 4 | 03:16 | — | Hava, deniz, kara, uzay; açık kaynak kategoriler |
| 12 | Hukuk, Etik ve Gelecek | 4 | 03:34 | — | LOAC, ITU, uzay, etik, bilişsel EH, dayanıklı PNT |
| **Toplam** | **13 bölüm** | **53** | **44:27** | **6 lab** | **70.478 karakter** |

Her bölümün kendi renk paleti, özgün canvas sahneleri, anlatım metni, 2 soruluk mini testi ve KaTeX'li derinleşme notu vardır. Tam anlatım metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

## Ekran görüntüleri

| Laboratuvar — Karıştırma & J/S | Laboratuvar — DRFM |
|---|---|
| ![J/S lab](docs/qa/lab-jamming.png) | ![DRFM lab](docs/qa/lab-drfm.png) |
| **Frekans Atlama** | **TDOA/FDOA** |
| ![Frekans lab](docs/qa/lab-freqhop.png) | ![TDOA lab](docs/qa/lab-tdoa.png) |
| **Chaff Bulutu** | **RWR Triyajı** |
| ![Chaff lab](docs/qa/lab-chaff.png) | ![RWR lab](docs/qa/lab-rwr.png) |

Ek görüntüler: [`docs/qa/`](docs/qa/) (kapak, tüm 53 sahnenin %62 kareleri, UI çekmeceleri, 6 lab, mobil/tablet). Görsel QA bulgu → düzeltme → doğrulama tablosu: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md).

## Kullanım ve klavye kısayolları

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını açar; anlatım sesi, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama/sürükleme, hız (0.75×–1.75×), CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme / Mini Test / Sözlük / Tarihçe). Çekmece açılırken ses duraklar. Sözlükte bölüm ve kategori filtreleri ile Türkçe karaktersiz arama yapılabilir.
- **Laboratuvarlar:** Üst çubuktaki `Laboratuvar` (`L`); laboratuvar içi sol gezinme çubuğuyla 6 lab arasında geçilir; “İlgili bölümü aç” düğmesi labı kapatıp bağlı bölüme döner. Laboratuvar mobilde tek sütuna iner, yatay taşma yoktur.

| Tuş | İşlev |
|-----|-------|
| `Boşluk` | Oynat / duraklat (kapakta: başlat) |
| `←` / `→` | 5 saniye geri / ileri |
| `Shift + ←` / `→` | Önceki / sonraki sahne |
| `N` | Sonraki sahne |
| `S` | Oynatma hızını döndür |
| `C` | Altyazıları aç / kapat |
| `M` | Sesi aç / kapat |
| `B` | Bölümler çekmecesi |
| `D` | Derinleşme / Ansiklopedi çekmecesi |
| `L` | Laboratuvarı aç |
| `F` | Tam ekran |
| `Esc` | Açık çekmece / laboratuvarı kapat |

## Proje yapısı

```
courses/eh/
├─ index.html                 Kapak (kapsam notu dahil), sinema, konsol, çekmeceler, lab katmanı
├─ package.json               sifirdan-elektronik-harbe; dev/build/preview/audio:extract/qa:shots/test/verify
├─ vite.config.js             base: './' (tüm yollar göreli)
├─ course.json                Hub kaydı (order 19, track algilama, icon crosshair, renkler #ff5d73 / #ffb347)
├─ hub/cover.webp             1200×675 WebP kapak küçük resmi (≤120 KB)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, sözlük, lab denetleyicisi
│  ├─ styles.css              Gece laboratuvarı arayüzü, derse özgü palet, responsive
│  ├─ engine/                 draw.js, stage.js, cover.js (radar PPI + spektrum kapağı), captions.js
│  ├─ chapters/ch00.js–ch12.js  53 sahnenin özgün canvas çizimleri (+ eh-helpers.js ortak primitifler)
│  ├─ labs/                   6 lab modülü + index.js/common.js
│  ├─ data/chapters/ch00.js–ch12.js  Bölüm başlıkları, sahne anlatımları, quizler
│  ├─ data/deep/ch00.js–ch12.js      KaTeX'li derinleşme notları (≥3 çözümlü örnek, hata, saha notu, kapsam)
│  ├─ data/chapters.js, labs.js, glossary.js (150 terim), timeline.js (15 durak)
│  └─ ui/icons.js
├─ public/
│  ├─ audio/                  chXX-sY.mp3 (53) + manifest.json (kelime zamanlamaları)
│  ├─ img/history/            19 Wikimedia Commons fotoğrafı (WebP) + _downloads.json
│  └─ favicon.svg
├─ scripts/
│  ├─ extract-narration.mjs   src/data → script/narration.json
│  ├─ generate_audio.py       yazgi-tts-1 male-01 + ffmpeg mastering + faster-whisper hizalama
│  ├─ fetch_images.py         Wikimedia Commons API indirme/küçültme/atıf metası
│  ├─ verify-numbers.mjs      87 sayısal kontrol + 6 metin koruması
│  └─ qa-screenshots.mjs      Playwright görsel QA (boş port, preview başlat/kapat; --all --ui --labs --devices)
├─ tests/smoke.mjs            115 Playwright uçtan uca kontrolü (derleme + boş port + süreç kapatma)
└─ docs/
   ├─ PLAN.md, QA-RAPORU.md, SUNUM_METNI.md, KAYNAKCA.md, README.md
   ├─ arastirma/01-…md, 02-…md
   └─ qa/                     kapak, 53 sahne karesi, UI, 6 lab, mobil/tablet görüntüleri (çekirdek set repoda)
```

## Kalite ve QA özeti

| Kapı | Sonuç |
|------|-------|
| `npm run verify` | ✅ 87/87 sayısal kontrol + 6/6 metin koruması |
| `npm test` | ✅ 115/115 Playwright kontrolü, 0 konsol hatası |
| `npm run build` | ✅ başarılı (vite, göreli `./` tabanı) |
| Hub alt yol derlemesi | ✅ `node scripts/build-site.mjs --only=eh --skip-install` |
| Görsel QA | ✅ 53/53 sahne %62 karesi, kapak, UI, 6 lab, mobil 390×844 & tablet 768×1024 taşmasız |
| Ses | ✅ 53 sahne, 44:27, `yazgi:male-01`, manifest 53 kayıt / 5542 kelime zamanlaması |
| Fotoğraf | ✅ 19 gerçek Wikimedia Commons görseli, lisans/atıf tablosu; 15 tarihçe durağı |
| Kapsam sınırı | ✅ README + kapak notu + 13 derinleşme notu; lablarda kurgusal eğitim etiketi |

Ayrıntılı bulgular, iki rötüş turu ve cihaz kontrolleri için [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md); araştırma notları için [`docs/arastirma/`](docs/arastirma/) ve kaynakça için [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md).

## Lisans ve kullanım

Kod ve özgün içerik eğitim amacıyla paylaşılır. Wikimedia Commons'tan alınan fotoğraflar kendi lisanslarına tabidir; lisans ve atıf bilgileri [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) ve `public/img/history/_downloads.json` içinde listelenmiştir. Bu ders hukuki tavsiye veya operasyonel kılavuz değildir.
