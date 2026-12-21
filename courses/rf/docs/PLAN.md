# PLAN — Sıfırdan RF'e: Antenden Smith Chart'a

## 1. Hedef kitle ve öğrenme çıktıları

**Hedef kitle:** Elektrik-elektronik, haberleşme, aviyonik ve bilgisayar mühendisliği lisans öğrencileri; RF/mikrodalga alanına yeni giren mühendisler; haberleşme sistemleri üzerinde çalışan yazılım/gömülü geliştiriciler. Ön koşul: temel devre teorisi (Ohm, Kirchhoff, karmaşık sayılar, türev/integral) ve temel dalga bilgisi; ileri matematik ağırlığı çözümlü örneklerle azaltılmıştır.

**Öğrenme çıktıları** (ders sonunda öğrenci):
1. İletim hattı denklemlerini, yansıma katsayısını, VSWR'yi, dönüş/uyumsuzluk kaybını hesaplar; `Z_in(l)` dönüşümünü ve çeyrek dalga trafoyu kullanır.
2. Smith chart üzerinde normalize empedans/admitans okur; L-network, tek/çift stub ile 50 Ω uyumlama tasarlar; bant genişliği–Q ödünleşimini açıklar.
3. İki kapılı ağları S-parametreleriyle tanımlar; dB/lineer dönüşümleri yapar; VNA kalibrasyonu (SOLT) ve ölçüm hatalarını (fixture, de-embedding) yorumlar.
4. Rezonatör ve filtreleri (Butterworth, Chebyshev, eliptik; kaviteler ve Cohn kayıp bağıntısı) tasarlar.
5. Dipol, dizi faktörü, yönlülük/kazanç, polarizasyon ve anten ailelerini (Yagi, yama, horn, çanak, helisel, AESA) karşılaştırmalı seçer.
6. Friis denklemi, FSPL, Fresnel bölgeleri, ITU-R P.838-3 yağmur modeli ve link bütçesiyle menzil/SNR/marj hesaplar.
7. Gürültü tabanı, gürültü sayısı, kaskad NF, P1dB, IP3, SFDR ve duyarlılık bütçesini kurar; alıcı/verici mimarilerini karşılaştırır.
8. Mikroşerit hatları, WR-90 gibi dalga kılavuzlarını, metamalzeme/RIS ve mmWave/THz sınırlarını açıklar; spektrum analizörü, SDR ve EMC ön uyumluluk ölçülerini planlar.

## 2. Ders kimliği

| Alan | Değer |
|---|---|
| Sıra / slug | 07 · `rf` |
| Başlık | SIFIRDAN **RF'E** — Sıfırdan RF'e — Antenden Smith Chart'a |
| Kategori / iz | RF & Mikrodalga · `haberlesme` |
| İkon / vurgu | `antenna` · `#7cc4ff` / `#b48cff` · gradyan `#bfe0ff → #5aa9f5` |
| Kicker | İLETİM HATTINDAN ANTENE · RF MÜHENDİSLİĞİ |
| Ses | Türkçe nöral anlatım (yazgi-tts-1, male-01), 44:37 · 2677 sn · 56 sahne · 5770 kelime |
| Depolama | `localStorage` anahtarı `gorsel-dersler-rf-v1` |

## 3. Bölüm haritası (13 bölüm · 56 sahne · 44:37)

| Bölüm | Başlık | Sahne | Süre | Lab | Ana içerik |
|---|---|---|---|---|---|
| 00 | RF'e Giriş ve Elektromanyetik Spektrum | 3 | 2:43 | — | RF tanımı, spektrum bantları, dalga boyu, alıcı-verici zinciri |
| 01 | İletim Hatları | 5 | 3:36 | `line` | Dağılmış parametreler, telegrafçı denklemleri, Γ/VSWR, duran dalga, kayıp hatlar, Z_in dönüşümü |
| 02 | Smith Chart | 5 | 3:47 | `smith` | Smith'in 1939 hesap cetveli, sabit r/x çemberleri, empedans okuma, admitans ve birleşik chart, chart üzerinde hareket |
| 03 | Empedans Uyumlama | 5 | 3:48 | `smith` | Neden 50 Ω?, L-network, çeyrek dalga ve dağıtılmış trafolar, tek/çift stub, geniş bantlı uyumlama ve Bode–Fano |
| 04 | S-Parametreleri ve Ağ Analizi | 4 | 3:15 | `vna` | İki kapılı ağ, güç dalgaları, S₁₁/S₂₁, dB dönüşümleri, VNA mimarisi ve SOLT, ölçüm hataları / de-embedding |
| 05 | Rezonatörler ve Filtreler | 4 | 3:12 | — | LC rezonans ve Q, dağıtılmış rezonatörler (λ/4, SIW, kristal, kavite), filtre tipleri, kaskad filtreler, Cohn kaybı |
| 06 | Anten Teorisi | 5 | 3:47 | `array` | Işıma fiziği ve dipol, yönlülük/kazanç/EIRP, dizi faktörü ve hüzme şekillendirme, yakın/uzak alan ve ölçüm, polarizasyon ve besleme |
| 07 | Anten Aileleri | 5 | 3:46 | `array` | Monopol/dipol/Yagi, yama antenler, horn/reflektör/lens, helisel/spiral/log-periyodik/Vivaldi, fazlı diziler ve AESA |
| 08 | Yayılım ve Link Bütçesi | 4 | 3:21 | `friis` | Friis ve FSPL, Fresnel ve görüş hattı, atmosfer + ITU-R P.838-3 yağmur + çoklu yol, link bütçesi ve polarizasyon |
| 09 | Gürültü, Alıcı ve Verici | 4 | 3:16 | `noise` | Termal gürültü ve NF, kaskad Friis gürültüsü + LNA, P1dB/IP3/SFDR, alıcı-verici mimarileri, PA sınıfları |
| 10 | Mikrodalga ve Yeni Sınırlar | 4 | 3:19 | — | Mikroşerit/planar hatlar, dalga kılavuzları ve TE₁₀, metamalzeme/DGS/RIS, mmWave/THz/fotonik |
| 11 | RF Ölçümü: VNA, Spektrum, Saha | 4 | 3:26 | `vna` | VNA ölçüm okuma, spektrum analizörü, SDR/jeneratör/güç ölçümü, saha ölçümü ve EMC standartları |
| 12 | Modern RF: 5G, AESA, Uydu | 4 | 3:19 | — | Hüzme şekillendirme ve Massive MIMO, AESA, uydu yörüngeleri ve Doppler, 6G/RIS/ISAC ve sentez |

Her bölümde: 5–7 dakikalık sesli anlatım + animasyonlu canvas sahne, 2 açıklamalı mini test sorusu, KaTeX'li derinleşme notu (toplam 116.858 karakter; her bölümde ≥3 çözümlü örnek, "sık yapılan hata" ve "sahadan not"), 174 terimlik sözlük, 16 duraklı görselli tarihçe ve 21 kartlık formül föyü.

## 4. Laboratuvarlar (6)

| # | Kimlik | Başlık | Bölüm | Ne öğretir / etkileşim |
|---|---|---|---|---|
| 1 | `line` | İletim Hattı & VSWR Hesaplayıcı | 01 | Z₀, R_L, X_L, uzunluk ve zayıflamayı değiştirerek |Γ|, VSWR, dönüş kaybı, yansıyan güç ve `Z_in(l)` izleme; hazır senaryolar |
| 2 | `smith` | Smith Chart Eşleme Laboratuvarı | 02–03 | Smith chart'ta yük noktasını sürükleme / kaydırıcılarla; L-network, çeyrek dalga ve tek stub çözümleri |
| 3 | `vna` | VNA & S-Parametresi | 04, 11 | Rezonatör S₂₁/S₁₁ eğrileri, kalibrasyon durumu, test kablosu gecikmesi ve ölçüm hatası |
| 4 | `array` | Anten Hüzme & Dizi Faktörü | 06–07 | Kutupsal gerçek dizi deseni (dB), N, d/λ, tarama açısı, ağırlıklandırma (uniform/Hamming/Taylor), yan lob ve ızgara lobu |
| 5 | `friis` | Friis Link Bütçesi | 08 | Wi-Fi/5G/mmWave/GEO senaryoları; FSPL, ITU-R P.838-3 yağmur, SNR, marj ve Shannon kapasitesi; SNR < 0'da pozitif ama "zayıf" kapasite |
| 6 | `noise` | Gürültü & Dinamik Aralık | 09 | Kaskad NF, LNA öncesi kablo kaybı, gürültü tabanı, duyarlılık, OIP3 ve SFDR |

Tüm lab'ler `src/data/rf-math.js` içindeki gerçek formülleri kullanır; canvas çizimleri gerçek koordinat dönüşümü ve dB ölçeğiyle yapılır (Smith chart ızgarası ve kutupsal desenler dahil).

## 5. İçerik üretim hattı

- **Anlatım:** `script/narration.json` → `scripts/generate_audio.py` (Türkçe telaffuz sözlüğü `RF_PRONUNCIATIONS` ile) → 56 MP3 + `public/audio/manifest.json` (kelime bazlı zaman damgaları). Küresel GPU kilidi zorunlu: `node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force`.
- **Görseller:** `scripts/fetch_images.py` ile Wikimedia Commons'tan 20 lisanslı fotoğraf (WebP ≤ 1400 px, ≤ 180 KB); lisans tablosu `docs/KAYNAKCA.md`.
- **Sahneler:** 13 bölüm dosyası (`src/chapters/ch00.js`–`ch12.js`), ortak yardımcılar `rf-common.js` (Smith chart ızgarası, kutupsal dB deseni, fotoğraf kartı/künye, yanıt eğrisi).
- **Ansiklopedi:** 5 sekme — Derinleşme (KaTeX), Mini Test (26 soru), Sözlük (174 terim), Tarihçe (16 durak), Formül Föyü (21 kart).
- **Doğrulama:** `scripts/verify-numbers.mjs` (95 sayısal + 26 içerik + 8 metin koruması), `tests/smoke.mjs` (129 Playwright kontrolü), `scripts/qa-screenshots.mjs` (ücretsiz portlu preview ile kapak, 56 sahne, UI, 6 lab, mobil/tablet).

## 6. Riskler ve önlemler

| Risk | Önlem |
|---|---|
| Formül/standart hatası (ör. yağmur katsayıları, stub yönü) | Tek kaynak `rf-math.js`; bağımsız `verify-numbers.mjs` + metin korumaları; hatalı anlatım sesi yeniden üretildi |
| TTS GPU kilidi / uzun kuyruk | `scripts/tts-lock.mjs` ile kuyruklama; yalnız değişen 8 sahne `--only` ile yeniden üretildi; kalan süre 43,4 → 44,6 dk'ya çıkarıldı |
| Mobilde KaTeX / tablo taşması | 390 px'te `.inline-math` yatay kaydırma, tablolar blok kaydırma; 13 bölümde `scrollWidth == clientWidth` testi |
| Lab readout'larının canvas'ta kalması | Tüm okumalar `data-ro` DOM öğeleriyle erişilebilir; smoke testinde 6 lab etkileşimle doğrulanır |
| Sabit port / açık süreç | QA ve smoke testleri `net.createServer(0)` ile boş port bulur, `finally`/`server.kill()` ile kapatır |
| Görsel tıkanma / okunamayan etiket | En az iki görsel rötüş turu; 56 sahne %62 kare, kapak, UI, 6 lab, mobil/tablet ekran görüntüleri; bulgular `docs/QA-RAPORU.md`'de |

## 7. Kalite kapıları ve durum

| Kapı | Ölçüt | Durum |
|---|---|---|
| `npm run verify` | ≥40 sayısal kontrol; içerik bütünlüğü | ✅ 95/95 + 26/26 + 8/8 |
| `npm test` | ≥50 Playwright kontrolü; sıfır konsol hatası; taşma yok | ✅ 129/129 |
| `npm run build` | Temiz Vite derlemesi | ✅ |
| Alt yol derlemesi | `node scripts/build-site.mjs --only=rf --skip-install` | ✅ |
| Ses | 40–55 dk (brief 44–47 dk), 56 sahne manifesti | ✅ 44:37 (2677 sn) |
| Fotoğraf | ≥14 gerçek lisanslı fotoğraf + lisans tablosu | ✅ 20 fotoğraf, 18 etkin kullanım |
| İçerik | 13 bölüm / 56 sahne, 26 quiz, ≥130 terim, ≥60k KaTeX, 16 durak | ✅ 13/56 · 26 · 174 · 116.858 · 16 |
| Görsel rötüş | ≥2 tur, ekran görüntüleri, QA raporu | ✅ 2 tur + doğrulama çekimi |
| `course.json` + `hub/cover.webp` | Build doğrulaması; 1200×675 ≤120 KB | ✅ 42.322 bayt |
| Temiz kapsam | Yalnız `courses/rf/` değişir | ✅ |
