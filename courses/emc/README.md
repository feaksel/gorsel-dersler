<img src="assets/icon.svg" width="64" height="64" alt="">

# Sıfırdan EMC'ye — Gürültüden Uyuma

Elektrik-elektronik, mekatronik, havacılık ve bilgisayar mühendisliği öğrencileri ile donanım geliştiricileri için **sesli, animasyonlu, etkileşimli Türkçe elektromanyetik uyumluluk ansiklopedisi**. Gürültünün doğasından başlayıp kuplaj yollarına, topraklamaya, ekranlamaya, filtrelere, PCB ve kablaj tasarımına, DO-160G / MIL-STD-461G testlerine, ön uyumluluk teşhisine ve saha vakalarına uzanan zinciri **55 özgün canvas sahnesinde** anlatır.

- **13 bölüm · 55 sahne · 45:11 Türkçe nöral erkek anlatım** (`yazgi-tts-1`, `male-01` — yerel nöral Türkçe ses, `ffmpeg` −16 LUFS yayın mastering'i, 96 kbps mono MP3)
- **Kelime bazlı karaoke altyazı** (`faster-whisper` kelime zamanlamalarından), `CC` aç/kapat, hız (0.75×–1.75×), sessize alma; altyazılar tüm ekranlarda sahnenin altında ayrı bantta
- **6 interaktif laboratuvar**: Mod Ayırt Edici, Ferrit & Filtre Seçici, Ekranlama Etkinliği & Açıklık Rezonansı, Döngü Alanı & Kablo Yerleşimi, DO-160G / MIL-STD-461G Profil Seçici, ESD/Surge Koruma Zinciri
- **Ansiklopedi çekmecesi**: 13 bölüm KaTeX'li derinleşme notu (toplam ~93 bin karakter; 3+ çözümlü örnek, sık yapılan hata ve saha notu), 26 açıklamalı mini test sorusu, 164 terimlik sözlük (kategori + bölüm), 16 duraklı görselli tarihçe, **EMC Tasarım Kuralları** sekmesi (20 kural + 2 kontrol listesi)
- **Arşiv**: Wikimedia Commons'tan lisans/atıf tablolu **22 gerçek fotoğraf** (16'sı tarihçede; bölüm sahnelerinde Faraday kafesi, LISN, ölçüm odası, bonding/aviyonik, ferrit, ekranlı kablo, ESD testi, uydu EMC testi, yıldırım, osiloskop, spektrum analizörü, TEM hücresi)
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu kartı, final kartı, ilerleme kaydı (`gorsel-dersler-emc-v1`), klavye kısayolları

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), Chrome veya Edge (QA/test için), ses üretimi için Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` (isteğe bağlı; yedek `edge-tts`).

```bash
npm install
npm run dev        # 127.0.0.1 üzerinde Vite geliştirme sunucusu (varsayılan port)
```

Üretim derlemesi:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme
```

Test, doğrulama ve görsel QA (betikler boş port bulur, preview başlatır ve iş bitince kapatır):

```bash
npm run verify                         # 138 kontrol (93 sayısal + 45 veri/metin koruması)
npm test                               # 120 Playwright smoke testi (0 konsol hatası)
npm run qa:shots -- --all --ui --labs  # 55 sahne %62 + kapak + UI + 6 lab + cihaz görüntüleri → docs/qa/
```

Hub derlemesi (worktree kökünden):

```bash
node scripts/build-site.mjs --only=emc --skip-install
```

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Laboratuvar |
|---|-------|------:|-----|-------------|
| 00 | Gürültünün Doğası | 3 | 02:16 | — |
| 01 | EMI Kaynakları ve Kuplaj Yolları | 5 | 03:59 | Mod Ayırt Edici |
| 02 | Emisyon Ölçümü ve Standartlar | 4 | 03:21 | — |
| 03 | Topraklama ve Bonding | 5 | 03:58 | Döngü Alanı & Kablo Yerleşimi |
| 04 | Ekranlama | 4 | 03:15 | Ekranlama Etkinliği & Açıklık Rezonansı |
| 05 | Filtreler | 5 | 04:04 | Ferrit & Filtre Seçici |
| 06 | Kablolar, Konektörler, Yerleşim | 4 | 03:21 | Döngü Alanı & Kablo Yerleşimi |
| 07 | PCB'de EMC | 4 | 03:14 | — |
| 08 | Bağışıklık (Immunity) | 4 | 03:20 | ESD/Surge Koruma Zinciri |
| 09 | Havacılık ve Savunma: DO-160G, MIL-STD-461G | 5 | 04:33 | DO-160G / MIL-STD-461G Profil Seçici |
| 10 | Sinyal Bütünlüğü ve EMC Kesişimi | 4 | 03:08 | — |
| 11 | Ön Uyumluluk Laboratuvarı | 4 | 03:10 | — |
| 12 | Saha Vakaları ve Tasarım Kuralları | 4 | 03:24 | — |
| **Toplam** | **13 bölüm** | **55** | **45:11** | **6 lab** |

Her bölümün kendi renk paleti, özel çizilmiş canvas sahneleri, anlatı metni, mini testi (2 soru) ve KaTeX'li derinleşme notları vardır. Tam anlatı metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

### Laboratuvar görselleri

![Filtre labı](docs/qa/lab-filter.png)
![Ekranlama labı](docs/qa/lab-shielding.png)

## Kullanım

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını aşar; anlatı sesi, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama veya sürükleme, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Tarihçe · Kurallar). Çekmece açılırken ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki “Laboratuvar” (`L`), açılışta aktif bölümün laboratuvarı; lab içi sol gezinme çubuğuyla 6 lab arasında geçilir. “İlgili bölümü aç” düğmesi bağlı bölüme döner.

### Klavye kısayolları

| Tuş | İşlev |
|-----|-------|
| `Boşluk` | Oynat / duraklat (kapakta: başlat) |
| `←` / `→` | 5 saniye geri / ileri |
| `Shift + ←` / `→` | Önceki / sonraki sahne |
| `N` | Sonraki sahne (bölüm sonundaysa sonraki bölüm) |
| `S` | Oynatma hızını döndür |
| `C` | Altyazıları aç / kapat |
| `M` | Sesi aç / kapat |
| `B` | Bölümler çekmecesi |
| `D` | Derinleşme paneli |
| `L` | Laboratuvar |
| `F` | Tam ekran |
| `Esc` | Çekmece / laboratuvar kapat |

## QA Özeti

| Kontrol | Sonuç |
|---|---|
| `npm run verify` | ✅ 138/138 (93 sayısal, 45 veri/metin koruması) |
| `npm test` | ✅ 120/120 Playwright, 0 konsol hatası, mobil/tablet taşma yok |
| `npm run build` | ✅ JS 857,6 kB (gzip 279 kB), CSS 83,0 kB (gzip 23 kB) |
| `build-site.mjs --only=emc --skip-install` | ✅ hub + ders `_site/` |
| Görsel QA | ✅ 55/55 sahne %62 karesi, kapak, UI (9), 6 lab, 8 cihaz görüntüsü; 2 rötüş turu |
| `hub/cover.webp` | ✅ 1200×675, 45,9 KB |
| Ses | ✅ 55 sahne, 45:11, kelime zamanlamalı manifest |

Ayrıntılı bulgu → düzeltme → doğrulama tabloları ve cihaz matrisi: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md). Kaynaklar, standart sürümleri ve fotoğraf lisans/atıf tablosu: [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md). Plan ve riskler: [`docs/PLAN.md`](docs/PLAN.md).

> **Eğitim amaçlıdır.** CISPR 32 / EN 55032, FCC Part 15, DO-160G ve MIL-STD-461G özetleri eğitim ve farkındalık içindir; resmî uygunluk için geçerli standart sürümü, test planı ve akredite laboratuvar esastır. Uygulama “geçer” iddiası içermez.

## Klasör Yapısı

```
courses/emc/
├─ index.html, src/main.js, src/styles.css     kapak, sinema, konsol, çekmeceler, lab katmanı
├─ src/engine/       draw, stage, cover, captions
├─ src/chapters/     ch00…ch12 (55 özgün canvas sahnesi) + helpers
├─ src/labs/         modes, filter, shielding, looparea, standards, esd
├─ src/data/         chapters, deep (13 KaTeX notu), glossary, timeline, labs, rules
├─ scripts/          extract-narration, generate_audio, fetch_images, verify-numbers, qa-screenshots
├─ tests/smoke.mjs   Playwright uçtan uca testler
├─ public/audio/     55 MP3 + manifest.json (kelime zamanlamaları)
├─ public/img/history/ 22 WebP fotoğraf + _downloads.json (lisans/atıf meta)
├─ course.json       hub kaydı (order 15, track donanim, icon shield)
├─ hub/cover.webp    hub kapak küçük resmi
└─ docs/             PLAN, QA-RAPORU, SUNUM_METNI, KAYNAKCA, arastirma/, qa/
```
