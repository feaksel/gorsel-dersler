<img src="public/favicon.svg" width="56" height="56" alt="">

# Sıfırdan Kontrole — Kök Yer Eğrisinden PID'e

Kontrol sistemleri mühendisliği öğrencileri ve teknik meraklılar için **sesli, animasyonlu, etkileşimli Türkçe kontrol ansiklopedisi**. Bir termostatın aç-kapa kararından gimbalin sarsılmaz bakışına, kök yer eğrisinden PID ayarına ve Kalman filtresine uzanan zinciri **55 özel canvas sahnesinde** anlatır.

- **13 bölüm → 55 sahne → 45:47 Türkçe nöral erkek anlatım** (`yazgi-tts-1`, `yazgi:male-01`; 0,95× tempo yeniden zamanlama; 96 kbps mono MP3)
- **Kelime bazlı karaoke altyazı**, CC aç/kapat, hız (0,75×–1,75×), sessize alma, klavye kısayolları
- **6 interaktif laboratuvar**: PID Tezgâhı, Kök Yer Eğrisi Sürükleme, Bode & Kararlılık Marjı Okuyucu, Durum Uzayı Kutup Atama, Gözlemci & Kalman, Gimbal Stabilizasyon
- **Ansiklopedi çekmecesi**: 13 bölüm KaTeX'li derinleşme notu (~102 bin karakter), 26 açıklamalı mini test sorusu, 167 terimlik sözlük, 15 duraklı görselli tarihçe (12 fotoğraf) ve **PID Ayar Kartı** saha föyü
- **17 gerçek Wikimedia Commons fotoğrafı** (PD/CC0/CC BY/CC BY-SA); 6 bölümde 9 sahnede fotoğraf kartı
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu kartı, final kartı, ilerleme kaydı (`localStorage`), mobil/tablet uyumlu tasarım

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), Chrome veya Edge (QA/test için). Ses üretimi isteğe bağlıdır (Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg`); depodaki MP3'ler ve manifest hazırdır.

```bash
npm install
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi ve önizleme:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme
```

Doğrulama, test ve görsel QA:

```bash
npm run verify                                   # 184 sayısal/veri + metin koruması kontrolü
npm test                                         # 144 Playwright smoke testi (build + boş portta preview)
npm run qa:shots -- --all --ui --labs --devices  # 55 sahne + kapak + UI + 6 lab + cihazlar → docs/qa/
```

> `npm test` önce `vite build` çalıştırır, boş bir port bulup `vite preview` başlatır ve test sonunda sunucuyu kapatır. `APP_URL` ile var olan bir sunucuya yönlendirilebilir; `SMOKE_SKIP_BUILD=1` derlemeyi atlar. QA ve smoke betiklerinde sabit port yoktur.

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Laboratuvar |
|---|-------|------:|-----|-------------|
| 00 | Kontrol Nedir? Açık ve Kapalı Çevrim | 3 | 02:04 | — |
| 01 | Sistem Modelleme | 5 | 03:55 | — |
| 02 | Laplace ve Transfer Fonksiyonları | 4 | 03:19 | — |
| 03 | Zaman Cevabı ve Kararlılık | 4 | 03:17 | PID Tezgâhı |
| 04 | Kök Yer Eğrisi | 4 | 03:30 | Kök Yer Eğrisi Sürükleme |
| 05 | Frekans Yanıtı: Bode ve Nyquist | 5 | 04:09 | Bode & Kararlılık Marjı Okuyucu |
| 06 | PID Denetleyici | 5 | 04:12 | PID Tezgâhı |
| 07 | İleri PID ve Kazanç Zamanlama | 4 | 03:14 | PID Tezgâhı |
| 08 | Durum Uzayı ve Geri Besleme | 5 | 04:07 | Durum Uzayı Kutup Atama |
| 09 | Gözlemciler ve Kestiriciler | 4 | 03:29 | Gözlemci & Kalman |
| 10 | Ayrık Zaman Kontrolü | 4 | 03:23 | — |
| 11 | Doğrusal Olmayan Kontrol ve Pratik | 4 | 03:40 | — |
| 12 | Gerçek Sistemler: Gimbal, Quadrotor, Füze | 4 | 03:29 | Gimbal Stabilizasyon |
| **Toplam** | **13 bölüm** | **55** | **45:47** | **6 lab** |

Her bölümün kendi renk paleti, özel çizilmiş canvas sahneleri, anlatı metni, mini testi (2 soru) ve KaTeX'li derinleşme notları vardır. Tam anlatı metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

## Kullanım

- **Başlat:** Kapakta "Yolculuğu Başlat". İlk tıklama tarayıcı otomatik oynatma kısıtını açar; ardından anlatı sesi, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama veya sürükleme, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Tarihçe · Ayar Kartı). Çekmece açılırken ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki "Laboratuvar" (`L`), açılışta aktif bölümün laboratuvarını açar; lab içi sol gezinme çubuğuyla 6 lab arasında geçilir. "İlgili bölümü aç" laboratuvarı kapatıp bağlı bölüme döner.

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
| `D` | Derinleşme / Ansiklopedi çekmecesi |
| `L` | Laboratuvarı aç |
| `F` | Tam ekran |
| `Esc` | Açık çekmece / laboratuvarı kapat |

İlerleme, tamamlanan sahneler, quiz cevapları ve tercihler tarayıcıda `gorsel-dersler-kontrol-v1` anahtarıyla saklanır; Bölümler çekmecesinden sıfırlanabilir.

## Ekran Görüntüleri

| PID Tezgâhı | Kök Yer Eğrisi Sürükleme |
|---|---|
| ![PID Tezgâhı](docs/qa/lab-pid.png) | ![Kök Yer Eğrisi](docs/qa/lab-rootlocus.png) |
| **Bode & Kararlılık Marjı** | **Gimbal Stabilizasyon** |
| ![Bode](docs/qa/lab-bode.png) | ![Gimbal](docs/qa/lab-gimbal.png) |

Diğer lab görüntüleri: [`docs/qa/lab-poleplace.png`](docs/qa/lab-poleplace.png), [`docs/qa/lab-observer.png`](docs/qa/lab-observer.png). Tüm sahne kareleri `docs/qa/chXX-sY.png`, kontak sayfaları `docs/qa/sheets/` altındadır (QA tarafından üretilir, depoda kapak + UI + 6 lab görüntüsü tutulur).

## Proje Yapısı

```
courses/kontrol/
├─ index.html                 Kapak, sinema, konsol, çekmeceler, lab katmanı
├─ package.json               dev / build / preview / audio:extract / qa:shots / test / verify
├─ vite.config.js             base: './' (tüm yollar göreli)
├─ course.json                Hub kaydı (order 9, track temel, icon sliders)
├─ hub/cover.webp             1200×675 WebP kapak (36,3 KB)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, lab denetleyicisi
│  ├─ styles.css              "Gece laboratuvarı" arayüzü, bölüm paletleri, responsive
│  ├─ engine/                 draw.js, stage.js, cover.js (s-düzlemi kök yer eğrisi + basamak şeridi), captions.js
│  ├─ chapters/ch00.js…ch12.js  55 sahnenin özel canvas çizimleri + kit.js yardımcıları
│  ├─ labs/                   6 interaktif laboratuvar (pid, rootlocus, bode, poleplace, observer, gimbal) + calc.js, plotkit.js
│  └─ data/
│     ├─ chapters/ch00…ch12   Anlatılar, sahne başlıkları, quiz soruları
│     ├─ deep/ch00…ch12       KaTeX'li derinleşme HTML'leri (~102 bin karakter)
│     └─ chapters.js, labs.js, glossary.js (167 terim), timeline.js (15 durak), cheatsheet.js (PID Ayar Kartı)
├─ public/
│  ├─ audio/                  55 MP3 + manifest.json (süre + kelime zamanlamaları)
│  ├─ img/history/            17 Wikimedia Commons WebP fotoğrafı + _downloads.json
│  └─ favicon.svg
├─ scripts/
│  ├─ verify-numbers.mjs      Sayısal/veri + metin koruması doğrulamaları (184 kontrol)
│  ├─ qa-screenshots.mjs      Playwright görsel QA (--all, --ui, --labs, --devices, --ch/--sc)
│  ├─ extract-narration.mjs   src/data → script/narration.json
│  ├─ generate_audio.py       yazgi-tts-1 + ffmpeg + faster-whisper → mp3 + manifest.json
│  ├─ retime_audio.py         0,95× atempo + manifest süre ölçekleme
│  ├─ fetch_images.py         Wikimedia Commons indirme/WebP/atıf listesi
│  └─ build_course_json.mjs   course.json üretici
├─ tests/smoke.mjs            144 Playwright uçtan uca test (build + boş portta preview + sunucuyu kapat)
└─ docs/
   ├─ PLAN.md                 Vizyon, içerik haritası, lablar, riskler, kalite kapıları, durum
   ├─ QA-RAPORU.md            İki görsel rötuş turu, doğruluk bulguları, test ve cihaz sonuçları
   ├─ SUNUM_METNI.md          55 sahnenin tam anlatı metni + 26 quiz sorusu
   ├─ KAYNAKCA.md             Teknik kaynaklar + 17 fotoğrafın lisans/atıf tablosu
   ├─ arastirma/*.md          3 doğrulanmış araştırma notu
   └─ qa/                     Kapak, UI, 6 lab görüntüsü + (üretilen) sahne kareleri/kontak sayfaları
```

## Kalite ve QA Özeti

| Kapı | Sonuç |
|------|-------|
| `npm run verify` | **184/184** (175 sayısal/veri + 9 metin koruması) |
| `npm test` | **144/144** Playwright kontrolü, 0 konsol hatası |
| Görsel QA (`--all --ui --labs --devices`) | 55/55 sahne, kapak + 7 UI ekranı, 6 lab, 4 cihaz görünümü — **0 konsol hatası** |
| Cihazlar | 390×844, 844×390, 768×1024: yatay taşma yok, altyazı çakışması **0 px** |
| `npm run build` | Başarılı (JS 850,44 kB / gzip 271,31 kB; CSS 82,60 kB / gzip 22,98 kB) |
| `hub/cover.webp` | 1200×675, 36,3 KB (≤ 120 KB) |
| Hub kaydı | `node ../../scripts/build-site.mjs --only=kontrol --skip-install` başarılı |

Görsel rötuş tur 1 ve tur 2'de düzeltilen tüm taşma/çakışma bulguları, `tfStep` PD payı hatası, Nyquist ölçeklemesi, kök yer eğrisi kırpma ve fotoğraf değişikliği gibi doğruluk bulguları [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) içinde bulgu → düzeltme → doğrulama tablolarıyla kayıtlıdır.

## Notlar

- Ses üretimi: `npm run audio:extract` → `node ../../scripts/tts-lock.mjs "<yazgi-cuda-python>" scripts/generate_audio.py --force` → `python scripts/retime_audio.py 0.95` → `node scripts/build_course_json.mjs`. Ayrıntılı telaffuz sözlüğü `scripts/generate_audio.py` içindedir (`CONTROL_PRONUNCIATIONS`).
- Fotoğraf lisansları ve atıflar [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) §3'tedir; tümü Wikimedia Commons'tan PD/CC0/CC BY/CC BY-SA lisanslıdır.
- Gelecek bakım: içerik değişikliğinden sonra ilgili sahnenin sesi yeniden üretilmeli, manifest yeniden zamanlanmalı ve `npm run verify` ile `npm test` tekrar koşulmalıdır.
