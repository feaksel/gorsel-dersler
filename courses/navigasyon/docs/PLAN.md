# Plan — Sıfırdan Navigasyona: Pusuladan Kalman'a

## 1. Hedef kitle ve amaç

**Kitle:** Navigasyon, atalet sensörleri, GNSS ve durum kestirimine sıfırdan başlayan mühendislik öğrencileri ve teknik profesyoneller (robotik, İHA, savunma, otomotiv, haritacılık). Önkoşul: lise düzeyinde vektör/matris ve türev bilgisi; ileri matematik ders içinde sezgisel olarak kurulur.

**Amaç:** "Telefonum nerede olduğumu nasıl biliyor?" sorusundan başlayıp manyetometre → jiroskop/ivmeölçer → yönelim → GNSS → olasılık → Kalman → EKF/UKF → INS/GNSS füzyonu zincirini **tek bir tutarlı hikâye** olarak kurmak. Her soyut kavram, aynı sahnede canlı okunan sayısal bir değere veya etkileşimli bir laboratuvara bağlanır.

**Öğrenme çıktıları (hub `learn` ile aynı):**
1. Koordinat sistemleri ve kinematik dönüşümleri eksiksiz uygulamak (WGS-84, ECEF, NED/ENU, Euler, kuaterniyon, rota açısı).
2. İvmeölçer, jiroskop ve manyetometrenin hata kaynaklarını modellemek (bias, ölçek, sıcaklık, rastgele yürüyüş, Allan varyansı, hard/soft iron).
3. GNSS ölçüm prensipleri, DOP ve RTK düzeltmelerini anlamak (kod/taşıyıcı faz, trilaterasyon, HDOP/VDOP/PDOP, DGPS/RTK/PPP/SBAS).
4. Bayes kestirimi, Kalman filtresi ve EKF/UKF'yi gerçek problemlere uygulamak (Gauss çarpımı, tahmin + düzeltme, yenilik, kazanç, Q/R ayarı, Jacobian, sigma noktaları, ESKF).
5. INS/GNSS/baro füzyonuyla İHA ve otonom araç navigasyonu kurmak (gevşek/sıkı bağlı füzyon, ZUPT, faktör grafiği, saha uygulamaları).

## 2. Kimlik ve kapsam

| Alan | Değer |
|---|---|
| Klasör / id | `courses/navigasyon` |
| Hub sırası / iz / ikon | 18 · `algilama` · `compass` |
| Renkler | accent `#c084fc`, accent2 `#5ad7e8`, grad `["#e0c8ff", "#a05bf0"]` |
| Başlık | Sıfırdan Navigasyona — Pusuladan Kalman'a |
| Kategori / rozet | Navigasyon & Sensör Füzyonu · SESLİ SUNUM |
| Hedef | 13 bölüm · 54 sahne · ~45 dk anlatım · 6 lab · 26 soru · ~150+ terim · 16 duraklı tarihçe · ≥15 gerçek fotoğraf |

## 3. Bölüm haritası (gerçekleşen)

| # | Bölüm | Sahne | Süre | Lab | Ana odak |
|---|---|---:|---:|---|---|
| 00 | Neredeyim? | 3 | 02:01 | — | Navigasyon problemi, referans çerçeveleri, tarihçe |
| 01 | Koordinat Sistemleri ve Kinematik | 4 | 03:07 | Koordinat Dönüştürücü | WGS-84, ECEF, NED/ENU, dönüşümler, Euler/kuaternion |
| 02 | Pusula ve Manyetik | 3 | 02:14 | — | Manyetometre, sapma, eğim, hard/soft iron, kalibrasyon |
| 03 | İvmeölçer ve Jiroskop | 5 | 03:53 | Gyro Entegrasyonu & Drift | MEMS, ölçüm, bias, drift, entegrasyon |
| 04 | IMU Hataları ve Kalibrasyon | 4 | 03:23 | Gyro Entegrasyonu & Drift | Bias, ölçek, gürültü, sıcaklık, Allan varyansı |
| 05 | Yönelim ve Dead Reckoning | 4 | 03:29 | Tamamlayıcı Filtre | Entegrasyon, tutum, gimbal lock, Madgwick/Mahony |
| 06 | GNSS Temelleri | 5 | 04:13 | GNSS DOP & Trilaterasyon | Trilaterasyon, kod/faz, DOP, hata, çoklu yol |
| 07 | Farklı GNSS ve RTK | 4 | 03:37 | — | DGPS, RTK, PPP, çoklu takımyıldız, düzeltme |
| 08 | Olasılık ve Durum Kestirimi | 5 | 04:28 | 1B Kalman & Ayar | Olasılık, Bayes, Gauss, kovaryans, MAP/MMSE |
| 09 | Kalman Filtresi | 5 | 04:34 | 1B Kalman & Ayar | Tahmin, güncelleme, kazanç, 1B örnek, Q/R ayarı |
| 10 | EKF, UKF ve Hata Durumlu Kalman | 4 | 03:38 | EKF Konum & Yönelim | EKF, Jacobian, UKF, hata durumu, tutum |
| 11 | Füzyon: INS/GNSS/Baro/Manyetik | 4 | 03:31 | — | Gevşek/sıkı bağlı, baro, ZUPT, faktör grafiği |
| 12 | Navigasyon Uygulamaları | 4 | 03:31 | — | İHA, füze, gemi, otonom araç, uzay |
| **Toplam** | **13 bölüm** | **54** | **45:39** | **6 benzersiz lab (8 bölüme bağlı)** | |

## 4. Laboratuvarlar

| # | Lab | Bağlı bölüm | Gerçek hesap / etkileşim |
|---|---|---|---|
| 01 | Koordinat Dönüştürücü | 01 | Jeodezik → ECEF → NED (`geo.js`); ters dönüşüm hatası; yerel hız → rota açısı |
| 02 | Gyro Entegrasyonu & Drift | 03, 04 | Bias + ARW ile açı entegrasyonu; durgun faz bias kestirimi; süre 10–60 dk |
| 03 | Tamamlayıcı Filtre | 05 | Alçak/yüksek geçiren birleşimi, `α ↔ τ ↔ f_c`, FREQS üzerinde genlik cevabı; manyetik bozulma |
| 04 | 1B Kalman & Ayar Tezgâhı | 08, 09 | `Q`, `R` sürgüleri; kazanç, yenilik, kovaryans yakınsaması, Gauss çarpımı, NIS |
| 05 | EKF Konum & Yönelim | 10 | 4 durumlu EKF (`F`, `H`, `P⁻ = FPFᵀ+Q`, `K`, Joseph güncellemesi); GNSS kesintisi; 1σ kovaryans elipsi |
| 06 | GNSS DOP & Trilaterasyon | 06 | Yinelemeli en küçük kareler, `Q = (HᵀH)⁻¹`, HDOP/VDOP/PDOP/GDOP, kümelenmiş geometri, maske, kentsel engelleme |

Tüm lablar "İlgili bölümü aç" düğmesiyle bağlı bölüme döner; mobilde tek sütuna iner. Saf hesap çekirdekleri (`mat.js`, `geo.js`, `kalman-core.js`, `gnss-core.js`) UI'dan ayrıdır ve `verify-numbers.mjs` tarafından doğrulanır.

## 5. İçerik üretim hattı

1. **Veri:** 13 bölüm, 54 sahne anlatımı (5.689 kelime), 26 quiz (2/2, 4 seçenek + açıklama), 189 sözlük terimi, 16 duraklı tarihçe, 5 sekimeli ansiklopedi (Derinleşme, Mini Test, Sözlük, Tarihçe, **Kalman Ayar Kartı**).
2. **Sahneler:** 13 renderer dosyası (`src/chapters/ch00–ch12.js` + `kit.js`), 1600×900 mantıksal dünya, sahneye özel canlı grafikler; fotoğraf kartları 7 bölümde (00, 02, 03, 06, 07, 09, 12).
3. **Derinleşme notları:** 13 dosya, toplam **104.462 karakter** KaTeX HTML; bölüm başına 3 çözümlü örnek (39), 1 "sık yapılan hata" ve 1 "sahadan not" kutusu; IEEE/RTCA/ICAO/NGA/IS-GPS-200 göndermeleri.
4. **Ses:** `yazgi-tts-1`, `male-01`, 54 MP3 (96 kbps mono 44.1 kHz, toplam 31,4 MB) + `manifest.json` kelime zamanlamaları; global kilit (`scripts/tts-lock.mjs`) ile üretim; hedef 44–47 dk → gerçekleşen **45,64 dk**.
5. **Fotoğraflar:** `scripts/fetch_images.py` Wikimedia Commons API → 20 WebP (en büyüğü 158 KB) + `_downloads.json`; 16 duraklı zaman çizelgesinde 16 fotoğraf, sahnelerde 16 farklı fotoğraf (toplam 19 benzersiz dosya, 1 arşiv adayı).
6. **Doğrulama:** `scripts/verify-numbers.mjs` (116 sayısal/veri + 12 metin koruması), `tests/smoke.mjs` (119 Playwright kontrolü), `scripts/qa-screenshots.mjs` (boş portlu Playwright görsel QA).

## 6. Riskler ve önlemler

| Risk | Etki | Önlem |
|---|---|---|
| TTS GPU kuyruğu / kesinti | Ses gecikir, manifest eksik kalır | Global kilit ile sıraya girildi; üretim tamamlandı (54/54); `--only` ile parçalı devam desteği mevcut |
| Yanlış sabit / birim (ör. 1 mg bias, L1 dalga boyu) | İçerik güvenilirliği | `verify-numbers.mjs` bağımsız hesaplarla 116 kontrol; `docs/QA-RAPORU.md` doğruluk rötüşü tablosu |
| Canvas taşması/örtüşme | Görsel kalite | 2 tur görsel rötüş: 54 sahnenin %62 karesi, kontak sayfaları, tam çözünürlük inceleme; bulgu → düzeltme → yeniden çekim |
| Mobil/tablet taşma veya altyazı çakışması | Kullanılabilirlik | 390×844, 844×390, 768×1024, 1024×768 testleri; tablet yatay için CSS düzeltmesi |
| Şablon artığı metin | Tutarsızlık | Konsol/tarihçe/başlık taraması; "TELEKOMÜNİKASYON" başlığı navigasyon başlığıyla değiştirildi |
| Sabit port çakışması | Test/QA başarısızlığı | Tüm test ve QA betikleri boş port bulur, iş bitince süreci öldürür |
| Fotoğraf lisansı | Hukuki | Yalnızca PD/CC0/CC BY/CC BY-SA; atıf tablosu `docs/KAYNAKCA.md` |

## 7. Kalite kapıları

- [x] `npm run verify` ≥ 40 kontrol → 116 sayısal/veri + 12 metin = 128 ✓
- [x] `npm test` ≥ 50 Playwright → 119 geçti, 0 başarısız, 0 konsol hatası
- [x] `npm run build` temiz
- [x] `node scripts/build-site.mjs --only=navigasyon --skip-install` hub kaydı ve alt yol derlemesi
- [x] 13 bölüm / 54 sahne / 45:39 ses / 54 kelime zamanlamalı manifest
- [x] 6 lab, gerçek matris hesabı ve etkileşim testleri
- [x] 20 gerçek fotoğraf, 16 duraklı tarihçe, lisans tablosu
- [x] Derinleşme 104.462 karakter (≥ 62.000), 189 terim (≥ 150), 26 soru
- [x] Görsel rötüş tur 1 (içerik/doğruluk + ilk görsel düzeltmeler) ve tur 2 (görsel/cihaz) `docs/QA-RAPORU.md`'de
- [x] `docs/qa/`: kapak, `ui-cinema`, 6 lab görüntüsü repoda; tüm kareler yerel QA çıktısı

## 8. Durum

**Tamamlandı (2026-12-21):** Tüm içerik, ses, görseller, lablar, testler, QA rötüşleri ve dokümantasyon hazır; PR ve CI bekleniyor. Teslim sonrası canlı adres: `https://feaksel.github.io/gorsel-dersler/courses/navigasyon/`.
