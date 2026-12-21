# Kaynakça — Sıfırdan Sertifikasyona

> **Kapsam uyarısı:** Bu ders eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Standartların telifli tam metinleri kullanılmamış; kamuya açık özetler, resmî tanıtım sayfaları, otorite duyuruları ve mühendislik pratiği esas alınmıştır. Bağlayıcı sürüm, bölüm/seviye numarası ve kabul yöntemi her projede güncel otorite yayınlarından doğrulanmalıdır.

## 1. Teknik kaynaklar ve doğrulanan sürümler (Aralık 2026)

| Belge / konu | Kaynak / kurum | Sürüm ve tarih (doğrulanan) | Bu derste kullanımı |
|---|---|---|---|
| DO-178C / ED-12C | RTCA / EUROCAE | Aralık 2011 (kullanıma Ocak 2012) | Bölüm 04–05: seviyeler, hedefler, planlar, kapsama, ekler |
| DO-178C tanıması | FAA AC 20-115D; EASA AMC 20-115D | Temmuz 2017 | Bölüm 04 |
| DO-178C Ek A hedefleri | Literatür özetleri (Wikipedia DO-178C; mühendislik kaynakları) | A: 71/30, B: 69/18, C: 62/5, D: 26/2, E: 0 | Bölüm 04, lab 03, doğrulama |
| DO-330 / ED-215 | RTCA / EUROCAE | 2011 | Bölüm 05, lab 05: TQL-1…5, kriter 1/2/3 |
| DO-331 / ED-218, DO-332 / ED-217, DO-333 / ED-216 | RTCA / EUROCAE | 2011 | Bölüm 05 |
| DO-254 / ED-80 | RTCA / EUROCAE | 19 Nisan 2000 | Bölüm 06, lab 05 |
| DO-254 tanıması | FAA AC 20-152A (7 Ekim 2022); EASA AMC 20-152A (Temmuz 2020) | 2020 / 2022 | Bölüm 06 |
| DO-254A / ED-80A durumu | RTCA SC-243 / EUROCAE WG-128 kamuya açık çalışma notları | Geliştiriliyor; 2026 sonu itibarıyla yayımlanmış güncel sürüm DO-254 (2000) | Bölüm 06, standartlar haritası |
| ARP4754A | SAE International | Aralık 2010 | Bölüm 02, lab 01 |
| ARP4754B | SAE International | Aralık 2023 | Bölüm 02, standartlar haritası |
| FAA AC 20-174 | FAA | ARP4754A’yı tanır (2011); ARP4754B tanıması program bazında teyit edilir | Bölüm 02 |
| ARP4761 / ARP4761A (ED-135) | SAE International / EUROCAE | 1996 / Aralık 2023 | Bölüm 03 |
| DO-160G / ED-14G | RTCA / EUROCAE | 8 Aralık 2010; Change 1 (2014/2015) | Bölüm 07, lab 04 |
| DO-160G tanıması | FAA AC 21-16G | Yürürlükte | Bölüm 07 |
| DO-160H durumu | RTCA SC-135 kamuya açık çalışma dokümanları | Hazırlık sürüyor; yayımlanmadı | Bölüm 07, standartlar haritası |
| DO-357 | RTCA | DO-160G kullanıcı rehberi eki (2014 sonrası) | Bölüm 07 |
| 14 CFR Part 25 Subpart H (EWIS) | FAA / eCFR | 25.1701–25.1733; 2007 EAPAS düzenlemesiyle yürürlükte | Bölüm 08, lab 06 |
| 14 CFR Part 21 Subpart O (TSO) | FAA / eCFR | 21.601: TSO asgari performans standardı; TSOA tasarım + üretim onayı; LODA tasarım onayı | Bölüm 09 |
| EASA Part-21 Subpart O / CS-ETSO | EASA | ETSO yetkilendirmesi; ETSO-C112e/f (Mode S), ETSO-C153a (IMA platform ve modülleri) | Bölüm 09 |
| DO-326A / ED-202A, DO-356A / ED-203A | RTCA / EUROCAE | 2014 / 2018 | Bölüm 11 |
| DO-278A / ED-109A | RTCA / EUROCAE | 2011 | Standartlar haritası |
| DO-248C / ED-94C | RTCA / EUROCAE | 2011 | Bölüm 05, standartlar haritası |

### Doğrulama notları
- DO-160G Bölüm 4 kategori harfleri (A: basınçlandırılmış / 15.000 ft eşdeğeri; B: 25.000 ft; C: 35.000 ft; D: 50.000 ft; F: 55.000 ft; E: 70.000 ft) ve standart atmosfer basınç değerleri (15k: 57,2 kPa; 25k: 37,6; 35k: 23,8; 50k: 11,6; 55k: 9,1; 70k: 4,4 kPa) ISA formülüyle hesaplanıp doğrulandı.
- DO-160G Tablo 22-2 pin enjeksiyonu seviyeleri (1–5; Dalga 3/4/5A/5B) kamuya açık teknik kaynaklardan ve test laboratuvarı özetlerinden çapraz kontrol edildi; 3. ve 4. seviye değerleri ders görsellerinde ve labda kullanıldı.
- TSO-C153a / ETSO-C153a adı ve kapsamı EASA CS-ETSO güncelleme listeleriyle; Mode S transponder için TSO-C112e / ETSO-C112e–f revizyonları FAA/EASA listeleriyle doğrulandı.
- Kapsam ve sürüm notları uygulama içinde kapak, bölüm 00/12 anlatımı, derinleşme notları ve “Standartlar” sekmesinde yinelenir.

## 2. Wikimedia Commons fotoğrafları (17 gerçek arşiv fotoğrafı)

Tüm görseller Wikimedia Commons API’sinden indirilip 1400 px sınırına getirilmiş, WebP’ye dönüştürülmüş ve 180 KB altında tutulmuştur. Yalnızca Public Domain, CC0, CC BY-SA ve CC BY lisanslı dosyalar kullanılmıştır. Lisans/atıf meta verileri `public/img/history/_downloads.json` dosyasındadır; sahnelerde köşe atfı ve tarihçede kaynak satırı bulunur.

| # | Dosya | Konu | Wikimedia Commons dosyası | Yazar | Lisans |
|---:|---|---|---|---|---|
| 1 | `img/history/wright-flyer.webp` | First flight2.jpg | [Commons](https://commons.wikimedia.org/wiki/File:First_flight2.jpg) | John T. Daniels | Public domain |
| 2 | `img/history/dc3.webp` | 2017-08-27 02 Icelandair Douglas DC-3 (TF-NPK) at Reykjavik, Iceland.jpg | [Commons](https://commons.wikimedia.org/wiki/File:2017-08-27_02_Icelandair_Douglas_DC-3_(TF-NPK)_at_Reykjavik,_Iceland.jpg) | Gordon Leggett | CC BY-SA 4.0 |
| 3 | `img/history/faa-hq.webp` | Federal Aviation Administration headquarters and sign.jpg | [Commons](https://commons.wikimedia.org/wiki/File:Federal_Aviation_Administration_headquarters_and_sign.jpg) | Runner1928 | CC BY-SA 4.0 |
| 4 | `img/history/easa-hq.webp` | Building of the European Aviation Safety Agency in Cologne 2013 PD.JPG | [Commons](https://commons.wikimedia.org/wiki/File:Building_of_the_European_Aviation_Safety_Agency_in_Cologne_2013_PD.JPG) | Bin im Garten | CC BY-SA 3.0 |
| 5 | `img/history/glass-cockpit.webp` | 787-flight-deck.jpg | [Commons](https://commons.wikimedia.org/wiki/File:787-flight-deck.jpg) | Brandrodungswanderfeldhackbau | Public domain |
| 6 | `img/history/avionics-repair.webp` | Military avionics repair.jpg | [Commons](https://commons.wikimedia.org/wiki/File:Military_avionics_repair.jpg) | Comnav | CC0 |
| 7 | `img/history/transponder.webp` | CessnaARC-RT-359ATransponder04.jpg | [Commons](https://commons.wikimedia.org/wiki/File:CessnaARC-RT-359ATransponder04.jpg) | Ahunt at English Wikipedia | Public domain |
| 8 | `img/history/flight-test.webp` | NASA F-15B LIFT flight test with NASA F-18B chase aircraft (EC05-0030-10) | [Commons](https://commons.wikimedia.org/wiki/File:NASA%27s_F-15B_carrying_thermal_insulation_foam_on_its_flight_test_fixture_is_shadowed_by_a_NASA_F-18B_chase_aircraft_during_a_LIFT_experiment_research_flight_(EC05-0030-10).jpg) | NASA Armstrong Flight Research Center / NASA/Jim Ross | Public domain |
| 9 | `img/history/wind-tunnel.webp` | NASA/JAXA X-59 scale model in supersonic wind tunnel, Chofu | [Commons](https://commons.wikimedia.org/wiki/File:Researchers_from_NASA_and_JAXA_tested_a_scale_model_of_the_X-59_experimental_aircraft_in_a_supersonic_wind_tunnel_located_in_Chofu,_Japan.jpg) | Japan Aerospace Exploration Agency (JAXA) | Public domain |
| 10 | `img/history/vibration-shaker.webp` | Shaker test of 8-tonne cooling system ESA393962.jpg | [Commons](https://commons.wikimedia.org/wiki/File:Shaker_test_of_8-tonne_cooling_system_ESA393962.jpg) | European Space Agency | CC BY-SA 3.0 IGO |
| 11 | `img/history/climatic-chamber.webp` | F-35B icing cloud testing, McKinley Climatic Lab (150125-D-MJ303-037) | [Commons](https://commons.wikimedia.org/wiki/File:F-35B_Lightning_II_STOVL_aircraft_completes_icing_cloud_testing_at_the_McKinley_Climatic_Lab_150125-D-MJ303-037.jpg) | STOVL | Public domain |
| 12 | `img/history/wiring-harness.webp` | Convair Negative Image — Wiring harness (54268435939) | [Commons](https://commons.wikimedia.org/wiki/File:23_0073221_Convair_Negative_Image_-_Wiring_harness_(54268435939).jpg) | San Diego Air & Space Museum Archives | Public domain |
| 13 | `img/history/cable-lacing.webp` | Cable-lacing-harness-mockup.jpg | [Commons](https://commons.wikimedia.org/wiki/File:Cable-lacing-harness-mockup.jpg) | David J. Fred (Dfred) | CC BY-SA 2.5 |
| 14 | `img/history/airworthiness-certificate.webp` | Convair 880 cockpit — certificate of airworthiness, 12-11-1961 | [Commons](https://commons.wikimedia.org/wiki/File:23_0066847_Convair_Negative_Image_-_Convair_880_cockpit_-_certificate_of_airworthiness_12-11-1961_(54157985194).jpg) | San Diego Air & Space Museum Archives | Public domain |
| 15 | `img/history/assembly-line.webp` | Airbus A350-941 on the assembly line in Toulouse.jpg | [Commons](https://commons.wikimedia.org/wiki/File:Airbus_A350-941_on_the_assembly_line_in_Toulouse.jpg) | Bernd K | CC BY-SA 4.0 |
| 16 | `img/history/maintenance-hangar.webp` | Aircraft Maintenance, AMN, Teuge Airport.jpg | [Commons](https://commons.wikimedia.org/wiki/File:Aircraft_Maintenance,_AMN,_Teuge_Airport.jpg) | Peter F.A. van de Noort | CC BY-SA 4.0 |
| 17 | `img/history/altitude-encoder.webp` | ACK A-30 Altitude Encoder.jpg | [Commons](https://commons.wikimedia.org/wiki/File:ACK_A-30_Altitude_Encoder.jpg) | BaronVonQuattro at English Wikipedia | CC BY-SA 3.0 |

### Fotoğrafların kullanıldığı bölümler / sahneler
- Bölüm 00: `wright-flyer` (s1), `assembly-line` (s3)
- Bölüm 01: `faa-hq` (s2), `easa-hq` (s3), `maintenance-hangar` (s4)
- Bölüm 02: `wind-tunnel` (s4)
- Bölüm 04: `glass-cockpit` (s1)
- Bölüm 06: `avionics-repair` (s4)
- Bölüm 07: `climatic-chamber` (s1), `vibration-shaker` (s3)
- Bölüm 08: `wiring-harness` (s1), `cable-lacing` (s3)
- Bölüm 09: `transponder` (s1), `altitude-encoder` (s2)
- Bölüm 12: `flight-test` (s1), `airworthiness-certificate` (s4)
- Tarihçe: 10 durakta gerçek fotoğraf (1903, 1935, 1958, 1961, 2000, 2007, 2010, 2011, 2022, 2023).

## 3. Ses üretimi
- Motor: `yazgi` (`yazgi-tts-1`, `male-01`), 54 sahne, `--force` ile global kilit (`node ../../scripts/tts-lock.mjs`) altında üretildi.
- Mastering: ffmpeg, 96 kbps mono MP3; kelime zamanlamaları `faster-whisper small` ile `public/audio/manifest.json` içine yazıldı.
- Toplam: **54 sahne · 2.837,1 sn = 47:17**.
