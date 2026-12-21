# Kaynakça ve Lisanslar

> **Sıfırdan Güce — Anahtardan Şebekeye** · Tüm teknik değerler, formüller ve standart göndermeleri aşağıdaki birincil/ikincil kaynaklara dayanır. Fotoğrafların lisans ve atıf bilgileri Wikimedia Commons API metadata'sından (`public/img/history/_downloads.json`) üretilmiştir.

## 1. Temel Ders Kitapları ve Başvuru Eserleri

| Kaynak | Kapsadığı konular |
|---|---|
| R. W. Erickson, D. Maksimović, *Fundamentals of Power Electronics*, 3. baskı, Springer, 2020 | Buck/boost/buck-boost CCM/DCM, volt-saniye dengesi, küçük işaret ortalaması, akım modu, kompanzasyon |
| N. Mohan, T. M. Undeland, W. P. Robbins, *Power Electronics: Converters, Applications, and Design*, 3. baskı, Wiley, 2003 | Topolojiler, izoleli dönüştürücüler, manyetik tasarım, termal yönetim, motor sürücüleri |
| J. G. Kassakian, M. F. Schlecht, G. C. Verghese, *Principles of Power Electronics*, Addison-Wesley, 1991 | Anahtarlama hücreleri, rezonans, kontrol temelleri |
| M. H. Rashid, *Power Electronics: Circuits, Devices & Applications*, 4. baskı, Pearson, 2014 | Yarı iletken anahtarlar, doğrultucular, inverterler, güç kalitesi |
| C. Basso, *Switch-Mode Power Supplies*, 2. baskı, McGraw-Hill | Tip II/III kompanzasyon, Bode tasarımı, akım modu eğim telafisi, pratik kontrol |
| S. Maniktala, *Switching Power Supplies A–Z*, 2. baskı, Newnes | Dalgalanma, ESR sıfırı, döngü kararlılığı, pratik ölçüm |
| P. S. R. Krishnan, *Permanent Magnet Synchronous and Brushless DC Motor Drives*, CRC Press | d−q modeli, vektör kontrolü, alan zayıflatma, sensörsüz FOC |
| D. G. Holmes, T. A. Lipo, *Pulse Width Modulation for Power Converters*, IEEE Press/Wiley, 2003 | SPWM, üç fazlı inverter harmonikleri, taşıyıcı tabanlı PWM, çok seviyeli modülasyon |

## 2. Özgün Makaleler, Patentler ve Uygulama Notları

- C. P. Steinmetz, “On the Law of Hysteresis,” *Transactions of the AIEE*, 1892 — çekirdek kaybı için ampirik Steinmetz bağıntısı $P_v = k f^\alpha B^\beta$; güncel ferrit katsayıları üretici veri kitaplarında (TDK, Ferroxcube) malzeme bazında verilir.
- P. L. Dowell, “Effects of Eddy Currents in Transformer Windings,” *Proceedings of the IEE*, 1966 — sargı deri ve yakınlık etkisi kayıplarının analizi.
- A. Nabae, I. Takahashi, H. Akagi, “A New Neutral-Point-Clamped PWM Inverter,” *IEEE Trans. Industry Applications*, 1981 — NPC üç seviyeli inverter.
- J. Rodriguez, J.-S. Lai, F. Z. Peng, “Multilevel Inverters: A Survey of Topologies, Controls, and Applications,” *IEEE Trans. Industrial Electronics*, 2002 — kaskad H-köprü (CHB) ve çok seviyeli aile sınıflandırması.
- A. Lesnicar, R. Marquardt, “An Innovative Modular Multilevel Converter Topology Suitable for a Wide Power Range,” *IEEE Bologna PowerTech*, 2003; R. Marquardt, DE10103031A1 (2001) — MMC topolojisi ve alt modül yapısı.
- Texas Instruments, “Understanding Buck Power Stages in Switchmode Power Supplies” (SLVA057) ve “Basic Calculation of a Boost Converter’s Power Stage” (SLVA372) — endüktör dalgası, CCM/DCM sınırı, çıkış kondansatörü seçimi.
- Texas Instruments, “Demystifying Type II and Type III Compensators Using Op-Amp and OTA for DC/DC Converters” (SLVA662) — Tip III sıfır/kutup yerleşimi, faz payı hesabı.
- WPC (Wireless Power Consortium), *Qi Specification* — 5–15 W tüketici kablosuz şarj standardı.
- SAE J2954 ve IEC 61980-1 — elektrikli araç kablosuz güç transferi (WPT) standartları.
- JEDEC JEP122 / JESD94 ve IEC 60068 serisi — yarı iletken bozulma mekanizmaları (Arrhenius, Coffin-Manson) ve çevresel test yöntemleri.

## 3. Standartlar ve Şebeke Kodları

| Standart | İçerik | Derste kullanıldığı yer |
|---|---|---|
| IEC 61000-3-2 | ≤16 A/faz ekipmanlar için harmonik akım emisyon sınırları | Bölüm 02 (PFC), Bölüm 09 (şebeke kodları) |
| IEC 61000-3-3 | Gerilim dalgalanmaları ve kırpışma (flicker) sınırları | Bölüm 02/09 kaynak notları |
| IEEE 519 | Elektrik güç sistemlerinde harmonik kontrolü | Bölüm 02, 09, 11 |
| IEC 61727 | Fotovoltaik sistemlerin şebeke bağlantı arayüzü | Bölüm 09 (ada modu, şebeke kodları) |
| IEEE 1547 | Dağıtık enerji kaynaklarının (DER) şebeke bağlantısı | Bölüm 09 (şebeke desteği, LVRT) |
| CISPR 11 / EN 55011 | Endüstriyel, bilimsel ve tıbbi ekipmanların RF bozulma sınırları | Bölüm 11 (EMI filtreleri) |
| CISPR 32 / EN 55032 | Multimedya ekipmanları için elektromanyetik uyumluluk | Bölüm 11 |
| IEC 62368-1 | Ses/video, bilgi ve iletişim teknolojisi ekipmanları güvenliği | Bölüm 04, 11 (yalıtım, SELV) |
| IEC 60664-1 | Alçak gerilim sistemlerinde yalıtım koordinasyonu (kirlilik derecesi, mesafeler) | Bölüm 04, 11 |
| IEC 61508 / ISO 26262 | Fonksiyonel güvenlik (SIL / ASIL) | Bölüm 11 (güvenilirlik) |
| ISO 15118 | Araç-şebeke (V2G) haberleşme arayüzü | Bölüm 12 (V2G) |
| IEC 61800-3 (ek) | Ayarlanabilir hız elektrikli tahrik sistemleri — EMC | Bölüm 08, 11 arka plan |
| IEEE 2800 (ek) | Inverter tabanlı kaynakların iletim şebekesi bağlantısı | Bölüm 12 (şebeke ölçeği) |

## 4. Doğrulama Notları

- Tüm sayısal örnekler `scripts/verify-numbers.mjs` içindeki 196 kontrol ile denetlenir: buck/boost/buck-boost $M(D)$ ve $K$ sınırı, ripple, kayıp/verim bütçesi, termal $T_j$, CHB seviye/THD sentezi, FOC tork ve gerilim sınırı, PLL kazançları, LCL rezonansı, şebeke güç bağıntıları ($P=1{,}5\,v_d i_d$, $Q=-1{,}5\,v_d i_q$).
- Laboratuvar formülleri ayrıca uygulamanın gerçek `compute()`, `computePwm()`, `synthChb()`, `computeLoss()`, `torqueOf()`, `maxIqForVoltage()`, `gridPowers()`, `gridThd()` fonksiyonları çağrılarak test edilir.
- Seslendirme metinleri `script/narration.json` üzerinden üretilmiş; `public/audio/manifest.json` 54 sahnenin tamamı için süre ve kelime zamanlamalarını içerir (toplam 2752,2 sn = 45:52).
- Derinleşme notlarındaki KaTeX formülleri ve sayısal örnekler `scripts/check-content.mjs` ile ayrıca taranmıştır (13 dosya, 124.824 karakter).

## 5. Gerçek Arşiv Fotoğrafları (Wikimedia Commons)

Tüm fotoğraflar Wikimedia Commons API'sinden indirilmiş, WebP'ye (≤1200 px en uzun kenar, kalite ~82, hepsi ≤180 KB) dönüştürülmüştür. Yalnızca **Public domain, CC0, CC BY veya CC BY-SA** lisanslı dosyalar kullanılmıştır; NC/ND lisanslı hiçbir dosya indirilmemiştir. Sayısal tablo `public/img/history/_downloads.json` içinde makine okunur biçimde de tutulur.

| Dosya | Konu | Commons dosyası | Yazar | Lisans | Boyut |
|---|---|---|---|---|---|
| `volta-pile.webp` | Volta'nın pili (1800) — Tempio Voltiano, Como | [Voltaic pile.jpg](https://commons.wikimedia.org/wiki/File:Voltaic_pile.jpg) | Johnnyb11 at English Wikipedia | CC BY-SA 3.0 | 55 KB · 1200×1600 |
| `faraday.webp` | Michael Faraday portresi (1831 indüksiyon deneyleri) | [Michael Faraday sitting crop.jpg](https://commons.wikimedia.org/wiki/File:Michael_Faraday_sitting_crop.jpg) | Unknown author | Public domain | 94 KB · 1095×1448 |
| `edison-dynamo.webp` | Edison dinamosu — Pearl Street DC santrali çağı | [Edison Dynamo.jpg](https://commons.wikimedia.org/wiki/File:Edison_Dynamo.jpg) | Momotarou2012 | CC BY-SA 3.0 | 134 KB · 1200×900 |
| `tesla.webp` | Nikola Tesla laboratuvarında (AC motor ve transformatörler) | [Nikola Tesla, with his equipment EDIT.jpg](https://commons.wikimedia.org/wiki/File:Nikola_Tesla,_with_his_equipment_EDIT.jpg) | Dickenson V. Alley; restorasyon Lošmi | Public domain | 169 KB · 936×707 |
| `westinghouse.webp` | George Westinghouse — AC/DC savaşı | [George Westinghouse.jpg](https://commons.wikimedia.org/wiki/File:George_Westinghouse.jpg) | Joseph G. Gessford | Public domain | 33 KB · 1013×1494 |
| `mercury-arc.webp` | Cıva ark doğrultucusu (1900'ler) | [Mercury arc rectifier.jpg](https://commons.wikimedia.org/wiki/File:Mercury_arc_rectifier.jpg) | ArticCynda | CC0 | 164 KB · 1200×1618 |
| `first-transistor.webp` | Bell Labs ilk transistörünün kopyası (1947) | [Replica-of-first-transistor.jpg](https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg) | Federal employee (Bell Labs) | Public domain | 23 KB · 500×448 |
| `thyristor.webp` | Tristörler (SCR) — saplamalı güç yarı iletkenleri | [Thyristoren.jpg](https://commons.wikimedia.org/wiki/File:Thyristoren.jpg) | Ulfbastel | Public domain | 71 KB · 1200×967 |
| `power-mosfet.webp` | Güç MOSFET'i (TO-220/TO-247 kılıf) | [Power MOSFET.jpg](https://commons.wikimedia.org/wiki/File:Power_MOSFET.jpg) | Suyash Dwivedi | CC BY-SA 4.0 | 16 KB · 1200×800 |
| `igbt-module.webp` | IGBT güç modülü | [IGBT 2441.JPG](https://commons.wikimedia.org/wiki/File:IGBT_2441.JPG) | Daniel*D | CC BY-SA 3.0 | 161 KB · 1200×900 |
| `power-lab.webp` | Güç elektroniği ve sürücüler laboratuvarı | [CETB Power Electronics and Drives Laboratory.jpg](https://commons.wikimedia.org/wiki/File:CETB_Power_Electronics_and_Drives_Laboratory.jpg) | Teupdeg | CC BY-SA 4.0 | 154 KB · 1200×752 |
| `thyr-valve.webp` | HVDC tristör vanası (ABB) | [ABB Thyristor Valve.jpg](https://commons.wikimedia.org/wiki/File:ABB_Thyristor_Valve.jpg) | Zen wave | CC BY-SA 4.0 | 174 KB · 1200×800 |
| `transformer.webp` | 750 kV yüksek gerilim güç transformatörü | [High-voltage transformer 750 kV](https://commons.wikimedia.org/wiki/File:High-voltage_transformer_750_kV_%D0%A2%D1%80%D0%B0%D0%BD%D1%81%D1%84%D0%BE%D1%80%D0%BC%D0%B0%D1%82%D0%BE%D1%80_750_%D0%BA%D0%92.jpg) | Novoklimov | CC0 | 166 KB · 936×702 |
| `turbine.webp` | Santral buhar türbini ve jeneratör | [Turbine power-plant hg.jpg](https://commons.wikimedia.org/wiki/File:Turbine_power-plant_hg.jpg) | Hannes Grobe | CC BY 3.0 | 177 KB · 1200×660 |
| `ev-charging.webp` | Elektrikli araç şarj istasyonları (Stuttgart) | [Electric vehicle charging stations in Stuttgart](https://commons.wikimedia.org/wiki/File:Electric_vehicle_charging_stations_in_Stuttgart_1X7A6287.jpg) | Alexander Migl | CC BY-SA 4.0 | 171 KB · 1200×801 |
| `solar-inverter.webp` | Güneş parkı inverteri ve DC-DC dönüştürücüler | [Solar park inverter and mounts.jpg](https://commons.wikimedia.org/wiki/File:Solar_park_inverter_and_mounts.jpg) | Lauri Veerde | CC BY-SA 4.0 | 163 KB · 1200×600 |
| `battery-pack.webp` | Batarya paketleri için güç elektroniği | [Power electronics associated with battery packs](https://commons.wikimedia.org/wiki/File:Power_electronics_associated_with_battery_packs_(49711886793).jpg) | Oak Ridge National Laboratory | CC BY 2.0 | 132 KB · 1200×1500 |
| `sic-wafer.webp` | 6 inç SiC (silisyum karbür) gofretleri | [SiC wafers 6inch.jpg](https://commons.wikimedia.org/wiki/File:SiC_wafers_6inch.jpg) | FDominec | CC BY-SA 4.0 | 30 KB · 886×638 |
| `gan-hemt.webp` | GaN yüksek elektron hareketli transistör (HEMT) | [FBH GaN High electron mobility transistor.jpg](https://commons.wikimedia.org/wiki/File:FBH_GaN_High_electron_mobility_transistor.jpg) | FBH/P.Immerz | CC BY-SA 4.0 | 63 KB · 1200×800 |
| `iss-solar.webp` | Uluslararası Uzay İstasyonu ve güneş panelleri | [International Space Station after undocking of STS-132](https://commons.wikimedia.org/wiki/File:International_Space_Station_after_undocking_of_STS-132.jpg) | NASA / STS-132 mürettebatı | Public domain | 160 KB · 1200×765 |
| `electric-motor.webp` | Endüstriyel elektrik motoru ve tahrik düzeneği | [Industrial Electric Motor and Drive Mechanism.jpg](https://commons.wikimedia.org/wiki/File:Industrial_Electric_Motor_and_Drive_Mechanism.jpg) | LJamesCPH | CC BY-SA 4.0 | 132 KB · 1200×1604 |

### Kullanım Yerleri

- **Tarihçe (16 durak):** volta-pile (1800), faraday (1831), edison-dynamo (1882), tesla (1888), westinghouse (1893), mercury-arc (1902), first-transistor (1947), thyristor (1957), power-mosfet (1970'ler), igbt-module (1980'ler), power-lab (1990'lar), thyr-valve (2000'ler), solar-inverter (2010'lar), sic-wafer (2010'lar), ev-charging (2020'ler), iss-solar (2026 →).
- **Sahnelerde (7 bölüm, 16 yerleşim):** Bölüm 00 (edison-dynamo, tesla), 01 (first-transistor, power-mosfet, igbt-module), 04 (transformer), 06 (transformer), 08 (electric-motor, power-lab), 09 (transformer, thyr-valve), 12 (sic-wafer, gan-hemt, ev-charging, battery-pack, iss-solar). Sahne içi fotoğraf çerçevelerinde ve tarihçe kartlarında kısa atıf ("Wikimedia Commons · lisans") görünür.
- **Arşivde kalan:** `turbine.webp` indirilmiş ve lisansı doğrulanmış olmakla birlikte sahnelerde/tarihçede kullanılmamıştır (gelecek içerik için arşiv); diğer 20 fotoğrafın tamamı en az bir sahnede ya da tarihçe durağında kullanılır. Sahnelerde 14 farklı fotoğraf, tarihçede 16 farklı fotoğraf yer alır.

### Lisans Uyumu

- CC BY / CC BY-SA lisanslı fotoğraflar için yazar adı, lisans adı ve Commons bağlantısı her kullanımda (tarihçe kartı altındaki `tl-credit` satırı ve sahne fotoğraf çerçevesi altı) korunur; türev WebP dosyaları aynı lisansla paylaşılır. CC BY-SA 3.0/4.0 dosyaları orijinalinden kırpılmış/yeniden ölçeklenmiştir (türev eser); atıf ve aynı lisans koşulu sağlanmıştır.
- Public domain / CC0 dosyalar için yine de kaynak ve yazar bilgisi gösterilir.
- Lisans bilgisi `_downloads.json` içinde dosya bazında saklanır; `scripts/verify-numbers.mjs` tüm kayıtların PD/CC0/CC BY/CC BY-SA aralığında olduğunu, dosyaların diskte bulunduğunu ve ≤180 KB kaldığını doğrular.
