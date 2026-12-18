# 20 · Sıfırdan Görüntüye — Pikselden SAR'a

> **Klasör / id:** `courses/goruntu` · **Sıra:** 20 · **İz:** `algilama` · **İkon:** `image`
> **Renkler:** accent `#f472b6`, accent2 `#7cc4ff`, grad `["#fbb6d9", "#ec4899"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 54 sahne · ~45 dk anlatım · 6 lab · 26 soru · ~150 terim · 15 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `GÖRÜNTÜYE` · `name`: `Sıfırdan Görüntüye` · `short`: `Görüntüye`
- `fullTitle`: `Sıfırdan Görüntüye — Pikselden SAR'a` · `category`: `Dijital Görüntü İşleme`
- `kicker`: `PİKSELDEN SAR'A · DİJİTAL GÖRÜNTÜ İŞLEME`
- `desc`: "Bir pikselin içinden radar görüntüsüne: histogram, konvolüsyon, 2B Fourier, restorasyon, morfoloji, kenar ve segmentasyon; homomorfik filtrelerden SAR odaklamaya ve derin öğrenmeye. Görüntüyü gerçek pikseller üzerinde canlı işleyerek öğren."
- `blurb`: "Pikselden SAR'a: histogram, konvolüsyon, 2B FFT, restorasyon, morfoloji, segmentasyon ve radar görüntüleri."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "goruntu isleme image processing histogram konvolusyon fft filtre morfoloji segmentasyon kenar dedektoru sar radar goruntusu homomorfik"

## Bölüm Haritası (13 bölüm · 54 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Görüntü Nedir? | 3 | — | Piksel, örnekleme, göz-algı, tarihçe |
| 01 | Piksel, Renk ve Uzay | 4 | Piksel & Histogram | RGB/HSV, bit derinliği, gama, uzamsal/frekans |
| 02 | Noktasal İşlemler ve Histogram | 4 | Piksel & Histogram | Seviye, gama, histogram eşitleme, CLAHE |
| 03 | Konvolüsyon ve Uzamsal Filtreler | 5 | Konvolüsyon Oyun Alanı | Kernel, ortalama, Gauss, keskinleştirme, medyan |
| 04 | Frekans Alanında Görüntü | 5 | 2B FFT & Homomorfik | 2B DFT, filtreleme, periyodik gürültü, homomorfik filtre |
| 05 | Görüntü Restorasyonu | 4 | — | Gürültü modelleri, Wiener, ters filtre, bulanıklık |
| 06 | Morfoloji ve Şekil | 4 | Morfoloji & Segmentasyon | Erozyon/genişleme, açma/kapama, iskelet |
| 07 | Kenar, Köşe ve Özellik | 4 | Kenar Dedektörleri | Sobel, Canny, Harris, Hough |
| 08 | Segmentasyon | 4 | Morfoloji & Segmentasyon | Eşikleme, Otsu, bölge büyütme, watershed |
| 09 | Renk ve Çok Bantlı Görüntüler | 4 | — | Renk uzayları, çok spektral, termal, NDVI |
| 10 | Radar Görüntüleri ve SAR | 5 | SAR Odaklama & Speckle | SAR geometrisi, menzil-azimut, odaklama, speckle, InSAR |
| 11 | Derin Öğrenme Çağı | 4 | — | CNN, sınıflandırma, tespit, segmentasyon |
| 12 | Uygulama: Tıptan Uyduya | 4 | — | Tıbbi, uydu, endüstriyel, kalite kontrol |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 54 sahne.

## 6 Laboratuvar
1. **Piksel & Histogram Stüdyosu** — gerçek bir fotoğrafı yükle (veya örnek görsel); parlaklık/kontrast/gama, histogram ve eşitleme.
2. **Konvolüsyon Oyun Alanı** — 3×3 / 5×5 kernel tasarla (keskinleştirme, bulanıklaştırma, kabartma); çıktıyı canlı uygula.
3. **2B FFT & Homomorfik Filtre** — görüntünün spektrumu; alçak/yüksek geçiren maske çiz; homomorfik filtre ile aydınlatma düzeltme.
4. **Kenar Dedektörleri** — Sobel, Canny eşikleri, Hough ile çizgi bulma; kenar haritası ve karşılaştırma.
5. **Morfoloji & Segmentasyon** — Otsu eşiği, erozyon/genişleme, açma/kapama, watershed ile nesne ayırma.
6. **SAR Odaklama & Speckle** — nokta hedeflerin ham faz tarihçesinden menzil-azimut odaklama (basitleştirilmiş); speckle filtresi.

## Gerçek Fotoğraflar ve Tarihçe (≥ 15)
Wikimedia Commons adayları: ilk dijital görüntü (Kirsch, 1957 — varsa), Landsat 1, Hubble Uzay Teleskobu görüntüsü, ilk MR görüntüsü, radar görüntüsü (SAR), Aziz? yok; Larry Roberts portresi, Wilhelm Wien? yok; Azriel Rosenfeld, David Marr? Uygun lisanslı portre ve görüntüler seçilmeli: Landsat, Seasat (ilk SAR uydusu), SIR-C/SRTM görüntüsü, Hubble, tıbbi ultrason/MRI, termal kamera, uydu fotoğrafı, dijital kamera sensörü.
- Tarihçe 15 durak: fotoğrafın doğuşu → dijital görüntü (1957-60'lar) → Landsat (1972) → Seasat SAR (1978) → tıbbi görüntüleme → wavelet/sıkıştırma → derin öğrenme (2012+) → güncel temel modeller.
- Sahnelerde fotoğraf: 00, 04, 10, 11, 12 bölümlerinde (≥ 6 sahne; gerçek görüntü piksel piksel işlenirken fotoğraf kullanılmalı).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 60 bin karakter; çözümlü örnekler (histogram eşitleme, Gauss kernel, 2B DFT, homomorfik filtre, SAR çözünürlüğü).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 15 durak.
- **Ek sekme önerisi:** "Filtre & Kernel Föyü" (kernel matrisleri, kesim frekansları, morfoloji operatörleri).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Piksel, renk uzayları ve histogram tabanlı noktasal işlemleri uygulamak"
  2. "Uzamsal konvolüsyon ve 2B Fourier filtrelemeyi (homomorfik dahil) kavramak"
  3. "Gürültü modelleri, restorasyon ve morfolojik operatörleri kullanmak"
  4. "Kenar/köşe/çizgi dedektörleri ve segmentasyon yöntemlerini karşılaştırmak"
  5. "SAR görüntüleme geometrisi, odaklama, speckle ve derin öğrenme temellerini anlamak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (15 duraklı, görselli) · Anlatım (~45 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 15 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 54, "audioSec": 2700, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Lablar **gerçek görüntü verisi** üzerinde çalışmalı: repoya küçük (ör. 256×256 veya 512×512) kamu malı/CC birkaç örnek WebP görsel ekle (lisanslarıyla) veya canvas'ta sentetik desenler + yüklenen fotoğraf kullan.
- "Homomorfik filtre" bölümü sahibinin kendi çalışmasına saygılı bir atıfla işlenebilir (ELE490 projesi) ama ders içeriği bağımsız ve doğru olmalı.
- Görüntü işleme çıktıları piksel düzeyinde doğru olmalı (yanlış kernel, yanlış ölçek yok).
