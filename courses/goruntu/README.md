<img src="assets/icon.svg" width="64" height="64" alt="">

# Sıfırdan Görüntüye — Pikselden SAR'a

Mühendislik öğrencileri ve teknik meraklılar için **sesli, animasyonlu, etkileşimli Türkçe dijital görüntü işleme ansiklopedisi**. Tek bir pikselin sayısal doğasından histogram, konvolüsyon, 2B Fourier, restorasyon, morfoloji, kenar ve segmentasyona; homomorfik filtrelerden SAR odaklamasına ve derin öğrenmeye uzanan zinciri 54 özel canvas sahnesinde anlatır. Laboratuvarlarda gerçek pikseller üzerinde canlı hesaplama yapar.

- **13 bölüm · 54 sahne · 42:24 Türkçe nöral erkek anlatım** (`yazgi-tts-1`, `male-01` — yerel nöral ses, `ffmpeg` -16 LUFS mastering, 96 kbps MP3; 2.544 sn)
- **Kelime bazlı karaoke altyazı** (`faster-whisper` kelime zamanlamaları), CC aç/kapat, hız (0.75×–1.75×), ses kısma
- **6 gerçek hesaplama yapan laboratuvar**: Piksel & Histogram Stüdyosu, Konvolüsyon Oyun Alanı, 2B FFT & Homomorfik Filtre, Kenar Dedektörleri, Morfoloji & Segmentasyon, SAR Odaklama & Speckle
- **Ansiklopedi çekmecesi**: 13 bölüm KaTeX'li derinleşme notu (~116 bin karakter), 26 açıklamalı mini test sorusu, 179 terimlik sözlük (bölüm + kategori filtreleri, Türkçe karaktersiz arama), 16 duraklı görselli tarihçe, **Filtre & Kernel Föyü** sekmesi
- **20 gerçek Wikimedia Commons fotoğrafı** (PD/CC0/CC BY/CC BY-SA; lisans ve atıf tablosu `docs/KAYNAKCA.md`) + 3 gerçek lab örnek görseli
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu kartı, final kartı, ilerleme kaydı (`gorsel-dersler-goruntu-v1`), klavye kısayolları

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)
![Konvolüsyon Oyun Alanı](docs/qa/lab-konvolusyon.png)
![2B FFT Laboratuvarı](docs/qa/lab-fft.png)

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), Chrome veya Edge (QA/test için), ses üretimi için Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` + Pillow (isteğe bağlı; yedek `edge-tts`).

```bash
npm install
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme, http://127.0.0.1:4173
```

Test ve görsel QA:

```bash
npm run verify                      # 115 sayısal/metin kontrolü
npm test                            # Playwright smoke (serbest portta dist preview başlatır)
npm run qa:shots -- --all --ui --labs --cover --mobile   # docs/qa/ görsel QA çıktıları
```

> `npm test` ve `npm run qa:shots` sabit port kullanmaz; `net.createServer().listen(0)` ile boş port bulur, `vite preview`'ı başlatır ve iş bitince kapatır.

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Laboratuvar |
|---|---|--:|---|---|
| 00 | Görüntü Nedir? | 3 | 01:58 | — |
| 01 | Piksel, Renk ve Uzay | 4 | 02:59 | Piksel & Histogram Stüdyosu |
| 02 | Noktasal İşlemler ve Histogram | 4 | 02:55 | Piksel & Histogram Stüdyosu |
| 03 | Konvolüsyon ve Uzamsal Filtreler | 5 | 04:08 | Konvolüsyon Oyun Alanı |
| 04 | Frekans Alanında Görüntü | 5 | 03:57 | 2B FFT & Homomorfik Filtre |
| 05 | Görüntü Restorasyonu | 4 | 03:17 | — |
| 06 | Morfoloji ve Şekil | 4 | 03:14 | Morfoloji & Segmentasyon |
| 07 | Kenar, Köşe ve Özellik | 4 | 03:08 | Kenar Dedektörleri |
| 08 | Segmentasyon | 4 | 03:12 | Morfoloji & Segmentasyon |
| 09 | Renk ve Çok Bantlı Görüntüler | 4 | 03:25 | — |
| 10 | Radar Görüntüleri ve SAR | 5 | 03:53 | SAR Odaklama & Speckle |
| 11 | Derin Öğrenme Çağı | 4 | 03:15 | — |
| 12 | Uygulama: Tıptan Uyduya | 4 | 03:04 | — |
| **Toplam** | **13 bölüm** | **54** | **42:24** | **6 lab** |

Tam anlatı metni ve quizler: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md). Kaynaklar, formül doğrulamaları ve fotoğraf lisansları: [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md), [`docs/arastirma/`](docs/arastirma/).

## Kullanım

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını aşar; ardından anlatı sesi, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama veya sürükleme, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Tarihçe · Föy). Çekmece açılırken ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki “Laboratuvar” (`L`), açılışta aktif bölümün laboratuvarı; laboratuvar içi sol gezinme çubuğuyla 6 lab arasında geçilir. “İlgili bölümü aç” ilgili bölüme döner.
- **Lablar gerçek veriyle:** Örnek görseller (`earth`, `hubble`, `delta`) 512×512 WebP olarak repodadır; Piksel labında kendi fotoğrafınızı da yükleyebilirsiniz. Konvolüsyon, FFT, kenar, morfoloji ve SAR lablarındaki tüm çıktılar tarayıcıda piksel düzeyinde hesaplanır.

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

İlerleme, tamamlanan sahneler, quiz cevapları ve tercihler tarayıcıda `gorsel-dersler-goruntu-v1` anahtarıyla saklanır; Bölümler çekmecesinden sıfırlanabilir.

## Proje Yapısı

```
courses/goruntu/
├─ index.html                 Kapak, sinema, konsol, çekmeceler, lab katmanı
├─ package.json · vite.config.js · course.json
├─ hub/cover.webp             1200×675 hub kapak görseli (≤120 KB)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı, çekmeceler, quiz, sözlük, föy, lab denetleyicisi
│  ├─ styles.css              “Gece laboratuvarı” arayüzü; pembe/mavi palet; responsive
│  ├─ engine/                 draw.js, stage.js, cover.js (piksel laboratuvarı kapak animasyonu), captions.js
│  ├─ chapters/ch00.js–ch12.js  54 sahnenin özgün canvas çizimleri + helpers.js
│  ├─ labs/                   imgproc.js (saf çekirdek), samples.js, common.js, index.js + 6 lab modülü
│  ├─ data/                   chapters/ch00–ch12, deep/ch00–ch12, chapters.js, labs.js, glossary.js (179), timeline.js (16), cheatsheet.js
│  └─ ui/icons.js
├─ public/
│  ├─ audio/                  chXX-sY.mp3 + manifest.json (kelime zamanlamaları)
│  ├─ img/history/            20 gerçek Wikimedia fotoğrafı + _downloads.json (lisans/atıf)
│  ├─ img/samples/            3 lab örneği (512×512) + _samples.json
│  └─ favicon.svg
├─ scripts/                   generate_audio.py, extract-narration.mjs, fetch_images.py, verify-numbers.mjs, qa-screenshots.mjs
├─ tests/smoke.mjs            Playwright uçtan uca testler
└─ docs/                      PLAN, QA-RAPORU, SUNUM_METNI, KAYNAKCA, arastirma/, qa/
```

## QA Özeti

Ayrıntılar [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) içindedir. Özetle:

- `npm run verify`: **115/115** kontrol (FFT/DFT, Otsu, eşitleme, Gauss, Sobel, Canny, Hough, morfoloji dualitesi, SAR çözünürlük/PSLR, speckle ENL, Wiener, renk dönüşümleri, Hounsfield, CNN parametreleri, içerik bütünlüğü ve regresyon korumaları).
- `npm test`: **Playwright smoke** — veri bütünlüğü, kapak/oynatma, gezinme, zaman çizelgesi, kısayollar, ansiklopedi (KaTeX, quiz, sözlük, tarihçe, föy), 13 bölüm çekmecesi, 6 lab etkileşimi, bölüm sonu/final kartı, yenilemede devam, mobil/tablet taşma ve altyazı yerleşimi, sıfır konsol hatası.
- Görsel QA: kapak, 54 sahnenin %62 karesi, UI çekmeceleri, 6 lab, mobil görünüm; iki rötüş turu ve bulgu→düzeltme→doğrulama tablosu `docs/QA-RAPORU.md`.
