# Kaynakça — Sıfırdan Navigasyona: Pusuladan Kalman'a

Bu belge iki bölümden oluşur: **(1)** dersteki formüllerin, sabitlerin ve standart göndermelerinin dayandığı teknik kaynaklar; **(2)** sahnelerde ve tarihçede kullanılan Wikimedia Commons fotoğraflarının lisans ve atıf tablosu.

Doğrulanan sayısal iddiaların tamamı `scripts/verify-numbers.mjs` içinde otomatik kontrole bağlıdır (`npm run verify`: 116 sayısal/veri kontrolü + 12 metin koruması). Fotoğraf meta verisi `public/img/history/_downloads.json` dosyasında makine okunur biçimde saklanır ve `scripts/fetch_images.py` ile Wikimedia Commons API'sinden üretilmiştir.

---

## 1. Teknik Kaynaklar ve Standartlar

### 1.1 Jeodezi, koordinat sistemleri ve kinematik (Bölüm 00–01)

| Kaynak | Kullanıldığı yer |
|---|---|
| NGA, *NGA.STND.0036_1.0.0_WGS84 — World Geodetic System 1984*, 2014 | WGS-84 yarı büyük eksen `a = 6 378 137 m`, basıklık `1/f = 298,257223563`, `e² = 0,00669437999`, ECEF ↔ jeodezik dönüşümü |
| NIMA, *TR8350.2 — Department of Defense World Geodetic System 1984*, 3. baskı + değişiklikler | Elipsoit sabitleri, yerçekimi modeli sabitleri |
| P. D. Groves, *Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems*, 2. baskı, Artech House, 2013 (böl. 2–3) | ECEF, NED/ENU, ECEF ↔ NED dönüşüm matrisi, Coriolis ve taşıma hızı terimleri, rota açısı |
| D. H. Titterton & J. L. Weston, *Strapdown Inertial Navigation Technology*, 2. baskı, IET, 2004 | Tutum kinematiği, gövde/gezinim çerçeveleri, kuaterniyon türevi |
| J. A. Farrell, *Aided Navigation: GPS with High Rate Sensors*, McGraw-Hill, 2008 | Dönüşüm zincirleri, yönelim gösterimleri |
| ISO 8855 / SAE J670 (araç koordinat çerçeveleri) ve DIN 70000 (NED geleneği) | NED (Kuzey–Doğu–Aşağı) eksen geleneğinin endüstriyel karşılığı |

### 1.2 Manyetometre ve manyetik yön bulma (Bölüm 02)

| Kaynak | Kullanıldığı yer |
|---|---|
| NOAA/NCEI & BGS, *World Magnetic Model 2025 (WMM2025) Technical Report*, 2024 | Manyetik sapma `D` ve eğim `I` tanımları, Ankara için örnek sapma mertebesi (+5°–6° doğu) |
| IAGA, *International Geomagnetic Reference Field: IGRF-14*, Earth, Planets and Space, 2025 | Küresel harmonik alan modeli |
| P. D. Groves, 2013 (böl. 5) | Tilt dengelemeli baş açısı `ψ = atan2(−h_y, h_x)`, sert/yumuşak demir hataları |
| V. Renaudin, M. H. Afzal & G. Lachapelle, “Complete triaxis magnetometer calibration in the magnetic domain”, *Journal of Sensors*, 2010 | Elipsoit oturtma ile sert/yumuşak demir kalibrasyonu (`B_true = A⁻¹(B_meas − b)`) |

### 1.3 Atalet sensörleri, IMU hataları ve Allan varyansı (Bölüm 03–04)

| Kaynak | Kullanıldığı yer |
|---|---|
| IEEE Std 952-1997, *Standard Specification Format Guide and Test Procedure for Single-Axis Interferometric Fiber Optic Gyros* | Jiroskop bias, bias kararsızlığı, ARW, ölçek faktörü tanımları |
| IEEE Std 1293-1998, *Standard Specification Format Guide and Test Procedure for Linear, Single-Axis, Nongyroscopic Accelerometers* | İvmeölçer bias, VRW, ölçek ve eksen kaçıklığı tanımları |
| D. W. Allan, “Statistics of Atomic Frequency Standards”, *Proceedings of the IEEE*, 54(2):221–230, 1966 | Allan varyansı `σ²(τ)` tanımı ve eğim bölgeleri (−½, 0, +½) |
| Analog Devices, *AN-1291: Inertial Sensor Calibration and Allan Variance* | Gürültü yoğunluğu birimleri (°/√h ↔ °/s/√Hz), altı konum kalibrasyonu |
| IEEE Std 1554-2005 (inertial sensor terminology) | Terim birliği |
| Dünya dönüşü: `ω_E = 7,292115×10⁻⁵ rad/s` (WGS-84) | `15,041 °/h` dönüşümü; jiroskop bias ölçeği |

### 1.4 Yönelim, ölü hesap ve tamamlayıcı filtreler (Bölüm 05)

| Kaynak | Kullanıldığı yer |
|---|---|
| S. Madgwick, *An efficient orientation filter for inertial and inertial/magnetic sensor arrays*, x-io raporu, 2010 | Gradyan inişli tutum filtresi, `β` kazancı |
| R. Mahony, T. Hamel & J.-M. Pflimlin, “Nonlinear Complementary Filters on the Special Orthogonal Group”, *IEEE Trans. Automatic Control*, 53(5), 2008 | SO(3) üzerinde doğrusal olmayan tamamlayıcı filtre |
| D. H. Titterton & J. L. Weston, 2004 | Gimbal lock, Euler açıları ve kuaterniyon entegrasyonu |
| P. D. Groves, 2013 (böl. 5–6) | Ölü hesap hata yayılımı, ivmeölçer tabanlı tilt kestirimi |

### 1.5 GNSS: sinyal, ölçüm, DOP ve düzeltmeler (Bölüm 06–07)

| Kaynak | Kullanıldığı yer |
|---|---|
| IS-GPS-200, *NAVSTAR GPS Space Segment / Navigation User Segment Interfaces* | L1 = 1575,42 MHz, C/A kod hızı 1,023 Mcps, 1023 çipli kod (1 ms), taşıyıcı faz ve seyrüsefer mesajı |
| GPS SPS Performance Standard (5. baskı, 2020) ve Galileo OS-SIS-ICD | Sinyal tanımları, UERE ve doğruluk bütçesi |
| P. Misra & P. Enge, *Global Positioning System: Signals, Measurements, and Performance*, 2. baskı, Ganga-Jamuna Press, 2011 | Trilaterasyon, sözde mesafe, saat sapması, taşıyıcı faz, iyonosfer/kabuk etkisi |
| E. D. Kaplan & C. J. Hegarty, *Understanding GPS/GNSS: Principles and Applications*, 3. baskı, Artech House, 2017 | DOP hesabı `Q = (HᵀH)⁻¹`, hata kaynakları, çoklu yol |
| RTCM Special Committee 104, *RTCM Standard 10403.x — Differential GNSS Services* | DGPS/RTK düzeltme mesajları |
| P. J. G. Teunissen, “The least-squares ambiguity decorrelation adjustment: a method for fast GPS integer ambiguity estimation”, *Journal of Geodesy*, 70:65–82, 1995 | LAMBDA tamsayı belirsizlik çözümü |
| IGS, *International GNSS Service Products: Orbits and Clocks* | PPP hassas yörünge/saat ürünleri |
| ICAO Doc 9613, *Performance-Based Navigation (PBN) Manual* | PBN doğruluk bütünlüğü bağlamı |
| RTCA DO-229 / DO-384 ve EUROCAE ED-259 | SBAS ve GNSS alıcı bütünlük standartları |

### 1.6 Olasılık, kestirim ve Kalman filtresi (Bölüm 08–10)

| Kaynak | Kullanıldığı yer |
|---|---|
| R. E. Kalman, “A New Approach to Linear Filtering and Prediction Problems”, *Trans. ASME J. Basic Engineering*, 82(1):35–45, 1960 | Özyinelemeli doğrusal kestirim |
| R. G. Brown & P. Y. C. Hwang, *Introduction to Random Signals and Applied Kalman Filtering*, 4. baskı, Wiley, 2012 | Tahmin + düzeltme denklemleri, yenilik, kazanç, kararlı hâl çözümü |
| Y. Bar-Shalom, X. R. Li & T. Kirubarajan, *Estimation with Applications to Tracking and Navigation*, Wiley, 2001 | Kovaryans, MAP/MMSE, doğrusal olmayan kestirim |
| S. M. Kay, *Fundamentals of Statistical Signal Processing: Estimation Theory*, Prentice Hall, 1993 | En küçük kareler, MLE, MAP, MMSE, Cramér–Rao |
| S. Thrun, W. Burgard & D. Fox, *Probabilistic Robotics*, MIT Press, 2005 (böl. 2–3) | Gauss çarpımı, Bayes kuralı, 1B Kalman örneği |
| S. J. Julier & J. K. Uhlmann, “Unscented Filtering and Nonlinear Estimation”, *Proceedings of the IEEE*, 92(3):401–422, 2004 | UKF ve sigma noktaları |
| E. A. Wan & R. van der Merwe, “The Unscented Kalman Filter for Nonlinear Estimation”, IEEE AS-SPCC, 2000 | UKF ağırlıkları `W_m`, `W_c` |
| J. Solà, “Quaternion kinematics for the error-state Kalman filter”, arXiv:1711.02508, 2017 | Hata durumlu Kalman (ESKF), `δθ ∈ so(3)` ve çarpımsal güncelleme |

### 1.7 Füzyon, ZUPT ve faktör grafikleri (Bölüm 11–12)

| Kaynak | Kullanıldığı yer |
|---|---|
| P. D. Groves, 2013 (böl. 9–13) | Gevşek/sıkı bağlı INS/GNSS füzyonu, baro ve manyetometre yardımcıları |
| C. Forster, L. Carlone, F. Dellaert & D. Scaramuzza, “On-Manifold Preintegration for Real-Time Visual-Inertial Odometry”, *IEEE Trans. Robotics*, 33(1):1–21, 2017 | IMU ön entegrasyonu ve manifold üzerinde faktörler |
| M. Kaess ve ark., “iSAM2: Incremental Smoothing and Mapping Using the Bayes Tree”, *IJRR*, 31(2):216–235, 2012 | Artımlı faktör grafiği çözümü |
| NASA, *Apollo Guidance, Navigation, and Control* teknik raporları; MIT Instrumentation Laboratory raporları | Apollo AGC/IMU bağlamı, tarihsel INS uygulaması |
| FAA, *Performance-Based Navigation (PBN) Manual* (Doc 9613), ICAO, 2013 | RNP/RNAV doğruluk gereksinimleri |

### 1.8 Doğrulanan temel sabitler ve türetimler (`npm run verify`)

| Büyüklük | Değer | Kontrol |
|---|---|---|
| Işık hızı `c` | 299 792 458 m/s (tam) | 1 ms → 299,792 km ≈ 299,8 km; 1 µs → 299,8 m; 1 ns → 29,98 cm |
| WGS-84 `a`, `1/f`, `e²`, `b` | 6 378 137 m; 298,257223563; 0,00669437999; 6 356 752,314245 m | Ankara (39,9334° K, 32,8590° D, 920 m) ECEF X/Y/Z |
| Dünya dönüşü `ω_E` | 7,292115×10⁻⁵ rad/s = 15,041 °/h | Birim dönüşümü |
| GPS L1 taşıyıcı | 1575,42 MHz → λ = 0,1903 m | 1 cm ≈ λ/19 faz ölçümü |
| C/A kod çipi | 1,023 Mcps → 293,05 m/çip; 1023 çip = 1 ms | Kod vs taşıyıcı duyarlılığı |
| 1 mg ivme biası | ½·b·t²: 60 s’de 17,7 m; 1 saatte ≈ 63,6 km | Bölüm 03–04 anlatımı |
| RTK doğruluğu | `σ ≈ 1 cm + 1 ppm·d`: 10 km → 2 cm, 30 km → 4 cm | Sensörsüz/RTK bölümleri |
| 1B Kalman örneği | `Q=0,01 m²`, `R=4 m²`, `P₀=100 m²`, `z₁=10 m` → `K₁≈0,9615`, `P₁≈3,846 m²`, `x̂₁=9,615 m`; kararlı hâl `P∞≈0,1951 m²`, `K∞≈0,0488` | Bölüm 08–09 anlatımı, `kalman1d` labı |
| EKF 2B, UKF, ESKF | Jacobian, sigma noktası ağırlıkları, 15 durumlu hata vektörü | Bölüm 10 anlatımı, `ekf2d` labı |

---

## 2. Fotoğraf Lisans ve Atıf Tablosu (Wikimedia Commons)

Tüm fotoğraflar Wikimedia Commons API'sinden alınmıştır; yalnızca **Public Domain, CC0, CC BY ve CC BY-SA** lisanslı dosyalar kullanılmıştır. İndirme scripti her dosyayı WebP'ye (≤ 1400 px, kalite 82–86) dönüştürür ve `public/img/history/_downloads.json` içine kaynak meta verisini yazar. Diskteki 20 fotoğrafın en büyüğü 158 KB'dır (sınır 180 KB).

### 2.1 Zaman çizelgesindeki 16 durak ve fotoğrafları

| Yıl | Durak | Fotoğraf dosyası | Commons sayfası | Yazar | Lisans |
|---|---|---|---|---|---|
| MÖ 2. yy | Manyetik yön bulmanın doğuşu | `compass.webp` | [File:Chinese compass.jpg](https://commons.wikimedia.org/wiki/File:Chinese_compass.jpg) | Etnografiska museet | CC BY 4.0 |
| 1761–1765 | Harrison H4: boylamın anahtarı | `harrison-h4.webp` | [File:Harrison H4 chronometer.jpg](https://commons.wikimedia.org/wiki/File:Harrison_H4_chronometer.jpg) | Colonel Warden (en.wikipedia) | CC BY-SA 3.0 |
| 1908 | Sperry jiroskop pusulası | `gyrocompass.webp` | [File:Algonquin gyro compass2.jpg](https://commons.wikimedia.org/wiki/File:Algonquin_gyro_compass2.jpg) | KenWalker | CC BY-SA 3.0 |
| 1942–1944 | V-2 ve atalet güdümü | `v2.webp` | [File:V-2 Rocket On Meillerwagen.jpg](https://commons.wikimedia.org/wiki/File:V-2_Rocket_On_Meillerwagen.jpg) | Ian Dunster (en.wikipedia) | Public domain |
| 1957 | Sputnik 1 ve uydu çağı | `sputnik.webp` | [File:Sputnik 1.jpg](https://commons.wikimedia.org/wiki/File:Sputnik_1.jpg) | U.S. Air Force | Public domain |
| 1960 | Kalman filtresi | `kalman.webp` | [File:Rudolf Kalman.jpg](https://commons.wikimedia.org/wiki/File:Rudolf_Kalman.jpg) | Greuel, Gert-Martin | CC BY-SA 2.0 de |
| 1966 | Apollo Guidance Computer | `apollo-agc.webp` | [File:Apollo Guidance Computer (AGC).jpg](https://commons.wikimedia.org/wiki/File:Apollo_Guidance_Computer_(AGC).jpg) | Steve Jurvetson | CC BY 2.0 |
| 1978 | GPS uyduları (Navstar) | `navstar.webp` | [File:Navstar-2F.jpg](https://commons.wikimedia.org/wiki/File:Navstar-2F.jpg) | USAF | Public domain |
| 1989 | El tipi GPS alıcıları | `gps-receiver.webp` | [File:Magellan Triton 2000 handheld GPS receiver 02.jpg](https://commons.wikimedia.org/wiki/File:Magellan_Triton_2000_handheld_GPS_receiver_02.jpg) | Siarhei Besarab | CC BY-SA 4.0 |
| 1990’lar | MEMS IMU: 9 eksen tek çipte | `imu-9dof.webp` | [File:SparkFun 9DoF-IMU-Breakout LSM9DS1 13284-03.jpg](https://commons.wikimedia.org/wiki/File:SparkFun_9DoF-IMU-Breakout_LSM9DS1_13284-03.jpg) | SparkFun | CC BY 2.0 |
| 2000’ler | RTK ve ağ düzeltmeleri | `rtk-receiver.webp` | [File:Trimble GNSS Messausrüstung R980 Empfänger.jpg](https://commons.wikimedia.org/wiki/File:Trimble_GNSS_Messausr%C3%BCstung_R980_Empf%C3%A4nger.jpg) | Best Tech Nick 25 | CC0 |
| 2007–2008 | Akıllı telefonda MEMS ivmeölçer | `accel-mems.webp` | [File:FreescaleSemiconductor 3-Axis-MEMS-Accelerometer MMA8452Q 10953-01b.jpg](https://commons.wikimedia.org/wiki/File:FreescaleSemiconductor_3-Axis-MEMS-Accelerometer_MMA8452Q_10953-01b.jpg) | SparkFun | CC BY 2.0 |
| 2010 | DARPA TIMU: tek çipte 6 eksen | `timu.webp` | [File:DARPA TIMU Michigan Penny.jpg](https://commons.wikimedia.org/wiki/File:DARPA_TIMU_Michigan_Penny.jpg) | University of Michigan | Public domain |
| 2015 | Otonom araçta sensör füzyonu | `waymo.webp` | [File:Waymo self-driving car front view.gk.jpg](https://commons.wikimedia.org/wiki/File:Waymo_self-driving_car_front_view.gk.jpg) | Grendelkhan | CC BY-SA 4.0 |
| 2018 | İHA: GNSS + atalet + görsel | `drone.webp` | [File:Quadcopter camera drone in flight.jpg](https://commons.wikimedia.org/wiki/File:Quadcopter_camera_drone_in_flight.jpg) | Josh Sorenson | CC0 |
| 2026 | Çoklu takımyıldız ve bütünlük | `gnss-antenna.webp` | [File:GNSS antenna.jpg](https://commons.wikimedia.org/wiki/File:GNSS_antenna.jpg) | Karlbrix | CC BY-SA 4.0 |

### 2.2 Sahne içinde kullanılan diğer arşiv fotoğrafları

| Fotoğraf dosyası | Konu | Commons sayfası | Yazar | Lisans | Kullanıldığı sahneler |
|---|---|---|---|---|---|
| `apollo-imu.webp` | Apollo IMU (MIT Museum) | [File:Inertial Measurement Unit, Apollo Guidance and Navigation System…](https://commons.wikimedia.org/wiki/File:Inertial_Measurement_Unit,_Apollo_Guidance_and_Navigation_System,_fabricated_for_vibration_testing,_1961-1966,_view_1_-_MIT_Museum_-_Cambridge,_MA_-_DSC09135.jpg) | Daderot | CC0 | ch03 (IMU hataları), ch12 |
| `magnetometer.webp` | Apollo fluxgate manyetometresi | [File:Fluxgate magnetometer… Apollo Project…](https://commons.wikimedia.org/wiki/File:Fluxgate_magnetometer,_of_the_type_installed_in_a_lunar_surface_probe_for_the_Apollo_Project_-_National_Museum_of_Nature_and_Science,_Tokyo_-_DSC07833.JPG) | Daderot | CC0 | ch02 (manyetik alan) |
| `ship-bridge.webp` | Gemi köprüüstü: kerteriz halkası + jiroskop repeater | [File:US Navy 070716-N-2510R-002…](https://commons.wikimedia.org/wiki/File:US_Navy_070716-N-2510R-002_Lt._Cmdr._George_Brickhouse_looks_through_a_bearing_circle_to_check_his_true_bearing_with_a_gyrocompass_repeater_at_the_Marine_Safety_International_ship-handling_complex.jpg) | U.S. Navy / Narina Reynoso | Public domain | ch12 (gemi navigasyonu) |
| `south-chariot.webp` | Güneyi gösteren savaş arabası modeli | [File:South-pointing Chariot Model (9883195115).jpg](https://commons.wikimedia.org/wiki/File:South-pointing_Chariot_Model_(9883195115).jpg) | Gary Todd | CC0 | Arşiv adayı (indirildi, zaman çizelgesinde kullanılmadı) |

> **Atıf notu:** CC BY / CC BY-SA lisanslı fotoğraflar için yazar adı, lisans ve Wikimedia Commons bağlantısı yukarıdaki tablolarda ve uygulamadaki tarihçe kartlarında (`credit` alanı) verilmiştir. CC BY-SA 3.0/4.0 kapsamındaki dosyalar yalnızca yeniden boyutlandırma/WebP dönüştürme (türev) ile kullanılmış, aynı lisansla paylaşılmıştır. Public domain ve CC0 dosyalar için atıf nezaket amacıyla korunmuştur.

### 2.3 Lisans doğrulama akışı

1. `scripts/fetch_images.py` her dosya için Commons API'sinden `extmetadata` çeker; `LicenseShortName` alanı PD/CC0/CC BY/CC BY-SA değilse indirmez.
2. Görsel `public/img/history/<slug>.webp` olarak kaydedilir; orijinal genişlik/yükseklik ve lisans URL'si `_downloads.json`'a yazılır.
3. Tarihçe kartlarında ve sahne fotoğraf çerçevelerinde kısa atıf ("Wikimedia Commons · CC BY-SA" vb.) gösterilir.
4. `tests/smoke.mjs` tarihçedeki 16 durağın tamamının görselinin yüklendiğini doğrular.
