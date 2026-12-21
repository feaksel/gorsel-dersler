<img src="assets/icon.svg" width="64" height="64" alt="">

# Sıfırdan RF'e — Antenden Smith Chart'a

Elektrik-elektronik, haberleşme ve aviyonik mühendisliği öğrencileri ile RF alanına yeni giren mühendisler için **sesli, animasyonlu, laboratuvarlı ve etkileşimli Türkçe RF ansiklopedisi**. İletim hattındaki yansımadan Smith chart'taki noktaya, empedans uyumlamadan anten dizilerine, S-parametrelerinden link bütçesine ve RF ölçümüne uzanan zinciri 56 özel canvas sahnesinde anlatır.

- **13 bölüm · 56 sahne · 44:37 Türkçe nöral erkek anlatım** (`yazgi-tts-1`, `male-01`; 56 MP3, `public/audio/manifest.json` içinde kelime bazlı zaman damgaları)
- **Kelime kelime karaoke altyazı**, CC aç/kapat, oynatma hızı (0.75×–1.75×), sessize alma, sahne dilimli zaman çizelgesi
- **6 gerçek interaktif laboratuvar**: İletim Hattı & VSWR, Smith Chart Eşleme, VNA & S-Parametresi, Anten Hüzme & Dizi Faktörü, Friis Link Bütçesi, Gürültü & Dinamik Aralık
- **5 sekmeli ansiklopedi çekmecesi**: 13 bölüm KaTeX'li derinleşme (116.858 karakter; her bölümde ≥3 çözümlü örnek, uyarı ve saha notu), 26 açıklamalı mini test sorusu, 174 terimlik Türkçe–İngilizce sözlük, 16 duraklı görselli tarihçe (1865 → 2026), 21 kartlık RF Formül Föyü
- **20 lisanslı Wikimedia Commons fotoğrafı** (PD / CC0 / CC BY / CC BY-SA; lisans ve atıf tablosu `docs/KAYNAKCA.md`)
- **Kalıcı ilerleme** (`localStorage`: `gorsel-dersler-rf-v1`), bölüm sonu ve final kartları, klavye kısayolları, mobil/tablet uyumlu düzen

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)

![Smith Chart laboratuvarı](docs/qa/lab-smith.png)
![Friis Link Bütçesi laboratuvarı](docs/qa/lab-friis.png)

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (Node 24 ile geliştirildi), Chrome veya Edge (QA/test için). Ses üretimi için isteğe bağlı: Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` (yazgi-cuda ortamı).

```bash
npm install
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi ve önizleme (göreli `base: './'`, hub alt yolunda çalışır):

```bash
npm run build      # dist/ (uygulama + ses + görseller + manifest)
npm run preview    # http://127.0.0.1:4173
```

Doğrulama ve testler (sabit port kullanmaz; boş port bulur, çıkışta sunucuyu kapatır):

```bash
npm run verify     # 95 sayısal + 26 içerik + 8 metin koruması
npm test           # 129 Playwright uçtan uca kontrol (desktop + mobil + tablet)
npm run qa:shots -- --all --ui --labs --device --cover   # docs/qa/ ekran görüntüleri
```

Ses üretimi (küresel GPU kilidiyle, yalnız değişen sahneler için):

```bash
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
# yalnız seçili sahneler:
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --only ch08-s3 --force
```

Hub alt yol derlemesi (worktree kökünden):

```bash
node scripts/build-site.mjs --only=rf --skip-install
```

## İçerik Haritası

| Bölüm | Başlık | Sahne | Süre | Lab | Odak |
|---|---|---|---|---|---|
| 00 | RF'e Giriş ve Elektromanyetik Spektrum | 3 | 2:43 | — | Spektrum, dalga boyu, RF sistem zinciri |
| 01 | İletim Hatları | 5 | 3:36 | `line` | Dağılmış parametreler, Γ/VSWR, duran dalga, Z_in, kayıp hatlar |
| 02 | Smith Chart | 5 | 3:47 | `smith` | Smith'in 1939 cetveli, sabit r/x çemberleri, admitans, chart'ta hareket |
| 03 | Empedans Uyumlama | 5 | 3:48 | `smith` | Neden 50 Ω, L-network, çeyrek dalga trafo, tek/çift stub, Bode–Fano |
| 04 | S-Parametreleri ve Ağ Analizi | 4 | 3:15 | `vna` | Saçılma matrisi, dB dönüşümleri, VNA + SOLT, fixture/de-embedding |
| 05 | Rezonatörler ve Filtreler | 4 | 3:12 | — | LC/dağıtılmış rezonatörler, filtre tipleri, Cohn kaybı |
| 06 | Anten Teorisi | 5 | 3:47 | `array` | Dipol, yönlülük/kazanç, dizi faktörü, yakın/uzak alan, polarizasyon |
| 07 | Anten Aileleri | 5 | 3:46 | `array` | Yagi, yama, horn/çanak/lens, helisel/log-periyodik/Vivaldi, AESA |
| 08 | Yayılım ve Link Bütçesi | 4 | 3:21 | `friis` | Friis/FSPL, Fresnel, ITU-R P.838-3 yağmuru, link bütçesi |
| 09 | Gürültü, Alıcı ve Verici | 4 | 3:16 | `noise` | Termal gürültü, kaskad NF, IP3/SFDR, alıcı-verici mimarileri |
| 10 | Mikrodalga ve Yeni Sınırlar | 4 | 3:19 | — | Mikroşerit, WR-90, metamalzeme/DGS/RIS, mmWave/THz |
| 11 | RF Ölçümü: VNA, Spektrum, Saha | 4 | 3:26 | `vna` | VNA okuma, spektrum analizörü, SDR, EMC standartları |
| 12 | Modern RF: 5G, AESA, Uydu | 4 | 3:19 | — | Massive MIMO, AESA, GEO/LEO linkleri, 6G/RIS/ISAC |

**Toplam:** 13 bölüm · 56 sahne · 44:37 ses · 26 soru · 174 terim · 16 tarihçe durağı · 6 lab · 116.858 karakter derinleşme.

## Laboratuvarlar

| Lab | Ne yapar? |
|---|---|
| `line` — İletim Hattı & VSWR | Z₀, R_L, X_L, uzunluk ve zayıflamayı değiştir; Γ, VSWR, dönüş kaybı, yansıyan güç ve `Z_in(l)` anında güncellenir |
| `smith` — Smith Chart Eşleme | Yük noktasını Smith chart'ta taşı; L-network, çeyrek dalga ve tek stub çözümlerini karşılaştır |
| `vna` — VNA & S-Parametresi | Rezonatör S₂₁/S₁₁ eğrisi, SOLT kalibrasyon durumu, kablo gecikmesi ve ölçüm hatası |
| `array` — Anten Hüzme & Dizi Faktörü | Gerçek kutupsal dB deseni: N, d/λ, tarama açısı, ağırlıklandırma, yan lob ve ızgara lobu |
| `friis` — Friis Link Bütçesi | Wi-Fi/5G/mmWave/GEO senaryoları; FSPL, P.838-3 yağmur, SNR, marj ve Shannon kapasitesi (SNR < 0'da pozitif ama zayıf) |
| `noise` — Gürültü & Dinamik Aralık | Kaskad NF, LNA öncesi kablo kaybı, gürültü tabanı, duyarlılık, OIP3 ve SFDR |

## Klavye Kısayolları

| Tuş | İşlev |
|---|---|
| `Boşluk` | Oynat / duraklat |
| `←` / `→` | 5 saniye geri / ileri |
| `Shift + ←` / `Shift + →` | Önceki / sonraki sahne |
| `N` | Sonraki sahne |
| `C` | Altyazıları aç / kapat |
| `M` | Sesi aç / kapat |
| `S` | Oynatma hızı döngüsü |
| `B` | Bölümler çekmecesi |
| `D` | Derinleşme paneli |
| `L` | Laboratuvar |
| `F` | Tam ekran |
| `Esc` | Çekmece / laboratuvar kapat |

## Dokümantasyon

- [`docs/PLAN.md`](docs/PLAN.md) — hedef kitle, bölüm haritası, lablar, riskler, kalite kapıları, durum
- [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md) — 56 sahnenin anlatım metni + 26 quiz sorusu ve açıklamaları
- [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) — teknik kaynaklar/standartlar + 20 fotoğrafın lisans/atıf tablosu
- [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) — test sonuçları, iki görsel rötüş turu (bulgu → düzeltme → doğrulama), cihaz kontrolleri
- [`docs/arastirma/`](docs/arastirma/) — Smith chart & uyumlama, yağmur link bütçesi, fotoğraf arşivi araştırma notları + kontak sayfası

## QA Özeti

| Kontrol | Sonuç |
|---|---|
| `npm run verify` | ✅ 95/95 sayısal · 26/26 içerik · 8/8 metin koruması |
| `npm test` | ✅ 129/129 Playwright (desktop 1600×900, mobil 390×844, tablet 768×1024; sıfır konsol hatası) |
| `npm run build` | ✅ temiz Vite derlemesi |
| `build-site --only=rf` | ✅ hub `course.json` doğrulaması + `_site/courses/rf/` |
| Ses | ✅ 56 sahne, 2676,88 sn = **44:37** (44,61 dk, brief 44–47 dk) |
| Görsel QA | ✅ 2 rötüş turu + doğrulama; 56 sahne %62 karesi, kapak, UI, 6 lab, mobil/tablet |
| Kapak | `hub/cover.webp` 1200×675, 41,3 KB (≤120 KB) |
| Cihaz taşması | Mobil/tablet: tüm ekranlarda 0 px yatay taşma; altyazı–konsol çakışması yok |

## Teknoloji ve Yapı

Vite 8 + saf ES modülleri; canvas 2D sahne motoru (`src/engine/`), 13 bölüm sahne dosyası (`src/chapters/ch00.js`–`ch12.js`), ortak RF matematiği (`src/data/rf-math.js`), KaTeX 0.19 (derinleşme + formül föyü), Manrope / Space Grotesk / JetBrains Mono değişken fontları, `playwright-core` (test/QA), ses için `public/audio/*.mp3` + `manifest.json`.

```
courses/rf/
├─ index.html · course.json · hub/cover.webp · vite.config.js
├─ src/ (main.js, styles.css, engine/, chapters/, labs/, data/, ui/)
├─ public/ (audio/*.mp3 + manifest.json, img/history/*.webp, favicon.svg)
├─ scripts/ (generate_audio.py, fetch_images.py, verify-numbers.mjs, qa-screenshots.mjs, extract-narration.mjs)
├─ tests/smoke.mjs
└─ docs/ (PLAN, SUNUM_METNI, KAYNAKCA, QA-RAPORU, README, arastirma/, qa/)
```

## Fotoğraf ve İçerik Lisansları

- Fotoğraflar Wikimedia Commons'tan alınmıştır; yalnızca Public domain, CC0, CC BY ve CC BY-SA lisanslı dosyalar kullanılmıştır. Yazar/lisans bilgileri her görselin altında ve `docs/KAYNAKCA.md` tablosunda yer alır (CC BY / CC BY-SA atıfları korunmalıdır).
- Ders metni, görselleri, animasyonları ve laboratuvar kodu bu ders için özgün üretilmiştir; formüller ve standart değerleri `docs/KAYNAKCA.md` içindeki kaynaklara dayanır.
