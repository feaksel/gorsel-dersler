# 18 · Sıfırdan Navigasyona — Pusuladan Kalman'a

> **Klasör / id:** `courses/navigasyon` · **Sıra:** 18 · **İz:** `algilama` · **İkon:** `compass`
> **Renkler:** accent `#c084fc`, accent2 `#5ad7e8`, grad `["#e0c8ff", "#a05bf0"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 54 sahne · ~45 dk anlatım · 6 lab · 26 soru · ~150 terim · 15 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `NAVİGASYONA` · `name`: `Sıfırdan Navigasyona` · `short`: `Navigasyona`
- `fullTitle`: `Sıfırdan Navigasyona — Pusuladan Kalman'a` · `category`: `Navigasyon & Sensör Füzyonu`
- `kicker`: `PUSULADAN KALMAN'A · ATALETSEL NAVİGASYON VE GNSS`
- `desc`: "Nerede olduğunu nasıl biliyorsun? Manyetometreden jiroskopa, GNSS'ten Kalman filtresine ve INS/GNSS füzyonuna uzanan zinciri kur: sensör hatalarını, koordinat sistemlerini ve durum kestirimini canlı simülasyonlarla öğren."
- `blurb`: "Pusuladan Kalman'a: IMU, GNSS, koordinat sistemleri, durum kestirimi ve INS/GNSS füzyonu."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "navigasyon imu gnss gps kalman ekf ukf ins sensör fuzyonu jiroskop ivmeolcer manyetometre pusula dead reckoning rtk dop"

## Bölüm Haritası (13 bölüm · 54 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Neredeyim? | 3 | — | Navigasyon problemi, referans çerçeveleri, tarihçe |
| 01 | Koordinat Sistemleri ve Kinematik | 4 | Koordinat Dönüştürücü | ECEF, NED/ENU, dönüşümler, Euler/quaternion |
| 02 | Pusula ve Manyetik | 3 | — | Manyetometre, sapma, hard/soft iron, kalibrasyon |
| 03 | İvmeölçer ve Jiroskop | 5 | Gyro Entegrasyonu & Drift | MEMS, ölçüm, bias, drift, entegrasyon |
| 04 | IMU Hataları ve Kalibrasyon | 4 | Gyro Entegrasyonu & Drift | Bias, ölçek, gürültü, sıcaklık, Allan varyansı |
| 05 | Yönelim ve Dead Reckoning | 4 | Tamamlayıcı Filtre | Entegrasyon, tutum, gimbal lock, Madgwick/Mahony |
| 06 | GNSS Temelleri | 5 | GNSS DOP & Trilaterasyon | Trilaterasyon, kod/faz, DOP, hata, çoklu yol |
| 07 | Farklı GNSS ve RTK | 4 | — | DGPS, RTK, PPP, çoklu takımyıldız, düzeltme |
| 08 | Olasılık ve Durum Kestirimi | 5 | 1B Kalman & Ayar | Olasılık, Bayes, Gauss, kovaryans, MAP/MMSE |
| 09 | Kalman Filtresi | 5 | 1B Kalman & Ayar | Tahmin, güncelleme, kazanç, 1B örnek, Q/R ayarı |
| 10 | EKF, UKF ve Hata Durumlu Kalman | 4 | EKF Konum & Yönelim | EKF, Jacobian, UKF, hata durumu, tutum |
| 11 | Füzyon: INS/GNSS/Baro/Manyetik | 4 | — | Gevşek/sıkı bağlı, baro, ZUPT, faktör grafiği |
| 12 | Navigasyon Uygulamaları | 4 | — | İHA, füze, gemi, otonom araç, savunma |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 54 sahne.

## 6 Laboratuvar
1. **Koordinat Dönüştürücü** — enlem/boylam/yükseklik ↔ ECEF ↔ NED; yerel hız ve rota açısı.
2. **Gyro Entegrasyonu & Drift** — sabit bias ve gürültüyle açı entegrasyonu; zamanla sürüklenme, bias tahmini.
3. **Tamamlayıcı Filtre** — ivmeölçer + jiroskop + manyetometre; alçak/yüksek geçiren birleşimi, filtrelenmiş tutum.
4. **1B Kalman & Ayar Tezgâhı** — sabit konum + gürültülü ölçüm; Q ve R sürgüleri, kazanç, yenilik (innovation), kovaryans yakınsaması.
5. **EKF Konum & Yönelim** — 2B hareket + GNSS; tahmin/güncelleme adımları, kovaryans elipsi.
6. **GNSS DOP & Trilaterasyon** — uydu geometrisi; trilaterasyon çözümü, HDOP/VDOP, gölgeleme etkisi.

## Gerçek Fotoğraflar ve Tarihçe (≥ 15)
Wikimedia Commons adayları: pusula (Çin hançeri/su pusulası), Sperry jiroskopu, Apollo Guidance Computer, Rudolf Kalman portresi, GPS uydusu (Navstar), ilk GPS alıcısı, İHA (lisanslı), gemi dümeni/seyir köprüsü, manyetometre, ivmeölçer çipi, gyroscope MEMS, yer istasyonu, harita/pusula, otonom araç sensörü, roket/füze? (uygun lisans), uçuş simülatörü.
- Tarihçe 15 durak: pusulanın icadı → Harrison'ın deniz saati (boylam) → gyro pusula (Sperry) → V-2/Apollo INS → Sputnik/GPS (1970'ler) → Kalman filtresi (1960) → MEMS IMU → RTK ve otonom sistemler.
- Sahnelerde fotoğraf: 00, 02, 03, 06, 09, 12 bölümlerinde (≥ 7 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 62 bin karakter; çözümlü örnekler (ECEF dönüşümü, gyro drift, 1B Kalman adımı, DOP, EKF doğrusallaştırma).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 15 durak.
- **Ek sekme önerisi:** "Kalman Ayar Kartı" (Q/R seçimi, yenilik testi, sensör gürültü yoğunlukları).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Koordinat sistemleri ve kinematik dönüşümleri eksiksiz uygulamak"
  2. "İvmeölçer, jiroskop ve manyetometrenin hata kaynaklarını modellemek"
  3. "GNSS ölçüm prensipleri, DOP ve RTK düzeltmelerini anlamak"
  4. "Bayes kestirimi, Kalman filtresi ve EKF/UKF'yi gerçek problemlere uygulamak"
  5. "INS/GNSS/baro füzyonuyla İHA ve otonom araç navigasyonu kurmak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (15 duraklı, görselli) · Anlatım (~45 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 15 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 54, "audioSec": 2700, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Kovaryans elipsleri, yenilik (innovation) ve kazanç değişimleri lablarda canlı görselleştirilmeli.
- Kalman bölümü "sihirli formül" gibi değil, tahmin + düzeltme sezgisi ve Gauss dağılımı üzerinden anlatılmalı.
- Lablar gerçek matris işlemleriyle çalışmalı; `verify-numbers.mjs` sayısal örnekleri doğrulamalı.
