# Üretim Planı — Sıfırdan Görüntüye: Pikselden SAR'a

## 1. Ürün kimliği

| Alan | Değer |
|---|---|
| Klasör / id | `courses/goruntu` |
| Hub sırası | 20 |
| Başlık | Sıfırdan Görüntüye — Pikselden SAR'a |
| İz / ikon | `algilama` · `image` |
| Renkler | accent `#f472b6` · accent2 `#7cc4ff` · grad `["#fbb6d9", "#ec4899"]` |
| Kapsam | 13 bölüm · 54 sahne · 6 laboratuvar · 26 soru · 179 terim · 16 duraklı tarihçe · 20 arşiv fotoğrafı |
| Ses | `yazgi-tts-1` `male-01`, 96 kbps mono MP3, faster-whisper kelime zamanlamaları |
| Hedef kitle | Mühendislik öğrencileri ve görüntü işlemeye meraklı teknik okurlar (temel matematik bilgisi yeterli) |

## 2. Bölüm haritası

| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Görüntü Nedir? | 3 | — | Piksel, örnekleme, göz-sensör, tarihçe |
| 01 | Piksel, Renk ve Uzay | 4 | Piksel & Histogram | Bit derinliği, RGB/HSV, gama, uzamsal/frekans |
| 02 | Noktasal İşlemler ve Histogram | 4 | Piksel & Histogram | Seviye, gama, histogram eşitleme, CLAHE |
| 03 | Konvolüsyon ve Uzamsal Filtreler | 5 | Konvolüsyon Oyun Alanı | Kernel, kutu/Gauss, keskinleştirme, medyan, dolgu |
| 04 | Frekans Alanında Görüntü | 5 | 2B FFT & Homomorfik | 2B DFT, filtreleme, çentik, homomorfik |
| 05 | Görüntü Restorasyonu | 4 | — | PSF/OTF, gürültü, ters filtre, Wiener |
| 06 | Morfoloji ve Şekil | 4 | Morfoloji & Segmentasyon | Erozyon/genişleme, açma/kapama, iskelet |
| 07 | Kenar, Köşe ve Özellik | 4 | Kenar Dedektörleri | Gradyan, Canny, Harris, Hough |
| 08 | Segmentasyon | 4 | Morfoloji & Segmentasyon | Otsu, bölge büyütme, watershed, k-means/SLIC |
| 09 | Renk ve Çok Bantlı Görüntüler | 4 | — | YCbCr/Lab, çok spektral, termal, NDVI |
| 10 | Radar Görüntüleri ve SAR | 5 | SAR Odaklama & Speckle | Geometri, chirp, eşleşen filtre, PSLR, speckle, InSAR |
| 11 | Derin Öğrenme Çağı | 4 | — | CNN, AlexNet→ResNet, tespit/bölütleme, veri/önyargı |
| 12 | Uygulama: Tıptan Uyduya | 4 | — | Tıbbi görüntüleme, uydu, endüstriyel görü, gelecek |

## 3. Laboratuvarlar

1. **Piksel & Histogram Stüdyosu** (`piksel`, Bölüm 02): gerçek örnek/yüklenen fotoğraf üzerinde parlaklık, kontrast, gama, gri mod, histogram eşitleme; canlı histogram, LUT eğrisi, ortalama/std/kırpma ölçümleri.
2. **Konvolüsyon Oyun Alanı** (`konvolusyon`, Bölüm 03): 3×3 / 5×5 düzenlenebilir kernel, 8 hazır çekirdek, dolgu modları, normalize, gain/offset; gerçek RGB konvolüsyon.
3. **2B FFT & Homomorfik Filtre** (`fft`, Bölüm 04): 128×128 gerçek FFT, log spektrum, LP/HP/BP/çentik/homomorfik modlar; periyodik gürültü ve sentetik gölge; radyal H(D) eğrisi.
4. **Kenar Dedektörleri** (`kenar`, Bölüm 07): Sobel, Canny (σ, Tlow, Thigh), Laplastiyen, Hough birikim uzayı ve çizgi listesi; gerçek sentetik/örnek görseller.
5. **Morfoloji & Segmentasyon** (`morfo`, Bölüm 08): erozyon/genişleme/açma/kapama/iskelet/gradyan; Otsu + manuel eşik; işaretçili/işaretçisiz watershed; 128×128 gerçek işlemler.
6. **SAR Odaklama & Speckle** (`sar`, Bölüm 10): 128×128 ham faz verisi üretimi, FFT tabanlı eşleşen filtre ile odaklama, kesitlerden PSLR/FWHM ölçümü; çoklu bakış, Lee/Frost/kutu/medyan benek filtreleri, ENL ölçümü.

## 4. Riskler ve önlemler

| Risk | Önlem |
|---|---|
| Görüntü işleme çıktılarının yanlış olması | Tüm çekirdekler `src/labs/imgproc.js` içinde saf fonksiyonlar; `verify-numbers.mjs` 115 kontrol (FFT, Otsu, eşitleme, Sobel, Canny, Hough, SAR, speckle, formüller). |
| Metin/başlık taşması | Merkezi `box()` başlık/alt başlık otomatik sığdırma; tüm 54 sahne %62 kare + kapak + 6 lab + mobil/tablet görsel incelemesi (iki rötüş turu). |
| Fotoğraf lisansı | Yalnızca Wikimedia Commons PD/CC0/CC BY/CC BY-SA; `_downloads.json` + `docs/KAYNAKCA.md`; boyut ≤180 KB. |
| Ses üretimi çakışması | `scripts/tts-lock.mjs` global kilidi; 54 sahne manifesti ve kelime zamanlamaları. |
| Sabit port çakışması | QA/test betikleri `listen(0)` ile serbest port bulur, `vite preview` başlatır ve iş bitince kapatır. |
| Fizik/standart hatası | Her sayı `docs/arastirma/*.md` kaynaklarına ve resmî parametrelere dayanır; düzeltmeler `QA-RAPORU.md`’de izlenir. |

## 5. Kalite kapıları ve durum

- [x] 13 bölüm, 54 özgün canvas sahne (canlı parametre + hareket), 6 lab, 26 quiz, 179 terim, 16 duraklı tarihçe, 20 fotoğraf, 13 KaTeX derinleşme (≈116 bin karakter)
- [x] `npm run verify` — 115/115 kontrol
- [x] `npm test` — Playwright smoke (121/121 kontrol, sıfır konsol hatası, mobil/tablet taşma yok)
- [x] `npm run build` + `node scripts/build-site.mjs --only=goruntu --skip-install` (hub kartı ve kapakla `_site/` üretildi)
- [x] Ses üretimi 54 sahne + manifest (yazgi-tts-1, male-01, global kilit; 42:24)
- [x] İki görsel rötüş turu; `docs/qa/` kareleri, `hub/cover.webp` (1200×675 ≤120 KB), `course.json`, `docs/QA-RAPORU.md`
- [ ] PR, yeşil CI, squash merge
