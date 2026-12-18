# KAYNAKÇA — Sıfırdan EMC'ye: Gürültüden Uyuma

> Bu dersteki anlatımlar, derinleşme notları, laboratuvarlar, sözlük ve tarihçe; birincil standart özetleri, açık kaynak mühendislik kitapları ve Wikimedia Commons arşivlerine dayanır. Sayısal tüm örnekler `scripts/verify-numbers.mjs` ile her çalıştırmada denetlenir.

## 1. Araştırma Notları

| Dosya | Kapsam | İlgili bölümler |
|-------|--------|-----------------|
| [`docs/arastirma/01-temeller-kuplaj-standartlar.md`](arastirma/01-temeller-kuplaj-standartlar.md) | EMI/EMC/EMS, kuplaj yolları, CISPR 32 / EN 55032 / FCC Part 15 limitleri, LISN, ölçüm odaları | 00, 01, 02 |
| [`docs/arastirma/02-topraklama-ekranlama-filtreler.md`](arastirma/02-topraklama-ekranlama-filtreler.md) | Topraklama, bonding, döngü alanı, ekranlama, deri derinliği, açıklık rezonansı, filtreler, kablaj, PCB | 03–07, 10 |
| [`docs/arastirma/03-bagisiklik-havacilik-saha.md`](arastirma/03-bagisiklik-havacilik-saha.md) | IEC 61000-4 testleri, DO-160G, MIL-STD-461G, ön uyumluluk ve saha vakaları | 08, 09, 11, 12 |

## 2. Bölüm Bazlı Temel Kaynaklar

### Bölüm 00–02 · Gürültünün Doğası, Kuplaj, Emisyon Ölçümü ve Standartlar
- CISPR 32:2015+AMD1:2019 / EN 55032:2015+A11:2020 — *Electromagnetic compatibility of multimedia equipment — Emission requirements* (Sınıf A/B iletim ve ışıma limitleri; 150 kHz–30 MHz, 30 MHz–6 GHz).
- CISPR 16-1-1, 16-1-2, 16-1-4, 16-2-1, 16-2-3 — EMI alıcıları, LISN/V-ağı, ölçüm odaları ve ölçüm yöntemleri (RBW 9 kHz / 120 kHz / 1 MHz, QP/AV dedektörler).
- FCC 47 CFR Part 15 Subpart B — dijital cihazların istenmeyen radyo frekansı emisyonları (ABD).
- AB EMC Direktifi 2014/30/EU ve Radyo Ekipmanı Direktifi 2014/53/EU.
- Henry W. Ott, *Electromagnetic Compatibility Engineering*, Wiley, 2009 — temel kavramlar, dB, kablo anteni, ortak mod.
- Clayton R. Paul, *Introduction to Electromagnetic Compatibility*, 2. baskı, Wiley, 2006 — kapasitif/endüktif kuplaj, iletim hattı.
- IEC 60050-161 — *Electromagnetic compatibility* terim sözlüğü.

### Bölüm 03–07 · Topraklama, Ekranlama, Filtreler, Kablaj, PCB
- Henry W. Ott, *Electromagnetic Compatibility Engineering* — topraklama, bonding, döngü alanı, ekranlama, açıklık rezonansı, ferritler, EMI filtreleri, PCB yerleşimi.
- Michel Mardiguian, *EMI Troubleshooting Techniques*, McGraw-Hill — teşhis pratiği.
- Howard Johnson & Martin Graham, *High-Speed Digital Design: A Handbook of Black Magic*, Prentice Hall — dönüş yolu, mikroşerit/şerit hat.
- CISPR 17 — pasif EMI filtrelerin ekleme kaybı ölçüm yöntemleri.
- IEC 60938 / IEC 60384 ilgili bölümleri — X ve Y kapasiteleri güvenlik sınıfları.
- IEC 61000-5-2 — bağışıklık için topraklama ve kablolama kılavuzu.

### Bölüm 08 · Bağışıklık
- IEC 61000-4-2 (ESD, 150 pF / 330 Ω HBM modeli; temas 2/4/6/8 kV, hava 2/4/8/15 kV).
- IEC 61000-4-3 (ışınan RF alan; 80 MHz–1 GHz, 6 GHz’e kadar), IEC 61000-4-4 (EFT 5/50 ns, 2,5–100 kHz), IEC 61000-4-5 (surge 1,2/50 µs – 8/20 µs), IEC 61000-4-6 (iletim RF 150 kHz–80 MHz).
- ISO 11452 serisi ve CISPR 25 — otomotiv bağışıklık/emisyon standartları.

### Bölüm 09 · Havacılık ve Savunma
- RTCA DO-160G, *Environmental Conditions and Test Procedures for Airborne Equipment*, Aralık 2010 (Change 1: 2014); EUROCAE ED-14G eşdeğeri. Bölüm 20 (RF bağışıklığı), 21 (RF emisyonu; kategoriler B, L, M, H, P, Q), 22 (yıldırım endüklenen geçiciler; dalga setleri A–M, seviyeler 1–5), 25 (ESD 15 kV hava deşarjı). İlk sürüm 28 Şubat 1975.
- MIL-STD-461G, *Requirements for the Control of Electromagnetic Interference Characteristics of Subsystems and Equipment*, 11 Aralık 2015. Tablo IV: 19 test (CE101/102/106; CS101/103/104/105/109/114/115/116/117/118; RE101/102/103; RS101/103/105). Tablo V: platform matrisi (A/L/S). G sürümü CS106’yı kaldırdı; CS117 ve CS118’i ekledi. Not: 17 Nisan 2026’da H sürümü yayımlanmıştır; sözleşmede belirtilen sürüm esastır.
- Mühendislik notu: Bu dersteki DO-160G / MIL-STD-461G bilgileri eğitim ve farkındalık amaçlı özetlerdir; resmî test planı ve “geçer” değerlendirmesi yetkili kuruluşlarca geçerli standart sürümüne göre yapılır.

### Bölüm 10–12 · Sinyal Bütünlüğü, Ön Uyumluluk, Saha
- Henry W. Ott, *Electromagnetic Compatibility Engineering* — ön uyumluluk, teşhis, tasarım kuralları.
- CISPR 32 / EN 55032, CISPR 16 serisi — ölçüm ayarları, RBW, dedektörler, 6 dB emniyet payı pratiği.
- ANSI C63.4 — ABD emisyon ölçüm yöntemi.

## 3. Tarihsel Görseller ve Lisanslar

Tüm fotoğraflar Wikimedia Commons API’si üzerinden lisans meta verisiyle indirilmiş, WebP’ye küçültülmüştür (`public/img/history/`). Tarihçede 16 durakta 16 fotoğraf kullanılır; kalan fotoğraflar bölüm sahnelerinde (00, 02, 03, 04, 05, 06, 09, 10, 11, 12) yer alır.

| Dosya | Konu | Commons Dosyası | Yazar / Kaynak | Lisans |
|-------|------|-----------------|----------------|--------|
| `faraday.webp` | Michael Faraday portresi (Thomas Phillips, 1842) | `M Faraday Th Phillips oil 1842.jpg` | Thomas Phillips / National Portrait Gallery | Public domain |
| `faraday-cage.webp` | Faraday kafesi gösterimi (yüksek gerilim arkına karşı) | `Cage de Faraday.jpg` | Antoine Taveneaux | CC BY-SA 3.0 |
| `maxwell.webp` | James Clerk Maxwell gravürü (G. J. Stodart, 1890) | `James Clerk Maxwell, G.J. Stodart, 1890.jpg` | G. J. Stodart | Public domain |
| `hertz.webp` | Heinrich Hertz portresi | `Heinrich Hertz.jpg` | Robert Krewaldt | Public domain |
| `marconi.webp` | Guglielmo Marconi portresi (1908) | `Guglielmo Marconi.jpg` | Pach Brothers | Public domain |
| `radio-1920s.webp` | Atwater Kent breadboard radyo (1920’ler) | `Vintage Atwater Kent Breadboard Radio, Circa 1920s (9178625618).jpg` | Joe Haupt | CC BY-SA 2.0 |
| `radio-station-1936.webp` | Lahti uzun dalga vericisi ve radyo istasyonu (1936) | `Lahti longwave transmitter and radio station, 1936.jpg` | Yle Archives | Public domain |
| `fcc-hq.webp` | FCC genel merkez binası, Washington D.C. | `FCC HQ.jpg` | Ser Amantio di Nicolao | CC BY 3.0 |
| `radio-interference-test.webp` | Saturn I, LC-37A radyo frekansı girişim testi (13 Ağustos 1964) | `Radio Frequency Interference Test - Launch Complex (LC)-37A - Cape (S64-30617).jpg` | NASA Johnson Space Center | Public domain |
| `avionics.webp` | TRT Philips aviyonik ekipman bakımı (temsili, 1970’ler–80’ler) | `TRT Philips avionics equipment maintenance 1980.jpg` | Fil22plm | CC BY-SA 4.0 |
| `do160-1975.webp` | RTCA DO-160 ilk sürüm kapağı (1975) | `DO-160 cover of 1975 original issue.jpg` | Pchene | CC BY-SA 3.0 |
| `lisn.webp` | Schwarzbeck NSLK 8127 LISN (CISPR 16 V-ağı, 9 kHz–30 MHz) | `Schwarzbeck NSLK 8127.jpg` | Schwarzbeck Mess-Elektronik | CC BY-SA 3.0 |
| `emc-chamber.webp` | EMC testleri için yarı yansımasız oda (Nemko, Norveç) | `Anechoic chamber for EMC testing (Electromagnetic Compatibility) Nemko Norway.jpg` | Grethe Spongsveen | CC BY-SA 4.0 |
| `esd-simulator.webp` | ESD testi: ESD tabancası ve test edilen cihaz | `Baytems ESDzap and EUT.jpg` | Eeroalk | CC BY-SA 3.0 |
| `goes-emi.webp` | GOES-U uydusu EMI/EMC testinde (2023) | `GOES-U EMI-EMC Testing (53186499457).jpg` | NOAA Satellites | Public domain |
| `tem-cell.webp` | Schwarzbeck TEMZ 5233 TEM hücresi | `Schwarzbeck TEMZ 5233.jpg` | Antennamax | Public domain |
| `spectrum-analyzer.webp` | Spektrum analizörü ile 868,8 MHz sinyal ölçümü | `Spectrum analyzer at 868.8 MHz.jpg` | Giacomo Alessandroni | CC BY-SA 4.0 |
| `ferrite-clamp.webp` | Kabloya takılan ferrit klips (bölünmüş çekirdek) | `Ferrite clamp-on.jpg` | Karl-Martin Skontorp | CC BY 2.0 |
| `shielded-cable.webp` | Ekranlı Cat6 yama kablosu kesiti | `Cross section of a shielded Cat6 patch cable.jpg` | TubeTimeUS | CC BY-SA 4.0 |
| `oscilloscope.webp` | Tektronix 475A osiloskop | `Tektronix Oscilloscope 475A.jpg` | Pittigrilli | CC BY-SA 4.0 |
| `lightning.webp` | Tuna nehri üzerinde yıldırım (Budapeşte, 2018) | `Lightning strike over the Danube (Budapest, Hungary).jpg` | Jules Verne Times Two | CC BY-SA 4.0 |
| `coax-usb.webp` | Örgü + folyo ekranlı USB kablosu (soyulmuş uç) | `Braid and foil shielded usb cable.jpg` | Anordal | CC BY-SA 4.0 |

> Tam metadata (Commons URL’leri, yazar, lisans, boyut) `public/img/history/_downloads.json` içinde saklanır. Fotoğraflar `scripts/fetch_images.py` ile indirilmiş, en geniş kenar 1200 px ve dosya boyutu ≤ 180 KB olacak şekilde WebP kalite 68–84 aralığında kodlanmıştır.

## 4. Yazılım, Font ve Ses Kaynakları

| Bileşen | Lisans / Not |
|---------|--------------|
| Vite | MIT — geliştirme sunucusu ve üretim derleyicisi |
| KaTeX | MIT — derinleşme paneli formül dizgisi |
| Playwright-core | Apache-2.0 — QA ekran görüntüleri ve smoke testleri |
| Space Grotesk Variable, Manrope Variable, JetBrains Mono Variable (`@fontsource-variable/*`) | SIL Open Font License 1.1 — self-hosted |
| `erkamk/yazgi-tts-1` (`male-01`) + `faster-whisper` + `ffmpeg` | Yerel nöral Türkçe erkek seslendirme, yayın mastering’i (-16 LUFS, 96 kbps mono MP3) ve kelime hizalama (`public/audio/`) |
| Wikimedia Commons API | Fotoğraf indirme ve lisans/atıf meta verisi (`scripts/fetch_images.py`) |

## 5. Doğrulama Notu

`npm run verify` 93 sayısal kontrol ve 45 veri/metin koruması çalıştırır: dalga boyu, dB dönüşümleri, kapasitif/endüktif kuplaj, CISPR 32 sınıf B limitleri, 3 m/10 m dönüşümü, tel ve şerit empedansı, döngü gerilimi, deri derinliği, soğurma/yansıma kaybı, açıklık rezonansı, petek dalga kılavuzu, LC/Pi/ferrit ekleme kaybı, kapasitör öz-rezonansı, yansıma katsayısı, prob rezonansı, ESD/EFT/surge enerjileri, ESD lab modeli, ekranlama/döngü lab modelleri, DO-160G/MIL-STD-461G özetleri dâhil. Metin korumaları; ders üretimi sırasında yakalanan hatalı ifadelerin (MIL test sayısı, deri derinliği oranı, kapasitif örnek, eski ders kimliği vb.) kaynağa geri dönmediğini denetler.
