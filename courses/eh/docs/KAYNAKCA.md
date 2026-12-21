# KAYNAKÇA — Sıfırdan Elektronik Harbe

> Bu dersteki anlatımlar, derinleşme notları, laboratuvarlar ve tarihçe açık literatüre, ders kitaplarına ve kamuya açık standart/mevzuat metinlerine dayanır. Tüm sayısal örnekler öğretici amaçlı kurgusal varsayımlardır ve `scripts/verify-numbers.mjs` ile doğrulanmıştır.
>
> **Kapsam uyarısı:** Bu ders yalnızca açık literatür, eğitim ve farkındalık amacı taşır. Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi içermez. RWR laboratuvarındaki yayıcılar (TRN-01…TRN-05 / Eğitim A–E) tamamen kurgusaldır.

## 1. Araştırma Notları

| Dosya | Kapsam | İlgili bölümler |
|-------|--------|-----------------|
| [`arastirma/01-elektronik-harp-temelleri-karistirma.md`](arastirma/01-elektronik-harp-temelleri-karistirma.md) | EH/ES/EA/EP, spektrum, radar denklemi, RCS, J/S, yakma menzili, karıştırma türleri, DRFM, chaff/flare/RAM | 00–05 |
| [`arastirma/02-eccm-konumlandirma-hukuk-fotograflar.md`](arastirma/02-eccm-konumlandirma-hukuk-fotograflar.md) | ECCM (frekans/zaman/uzay/polarizasyon), TDOA/FDOA, tanıma/ML, simülasyon, hukuk/etik, fotoğraf ve lisans notları | 06–12 |

## 2. Bölüm Bazlı Teknik Kaynaklar

### Bölüm 00–03 — Temel, spektrum, radar denklemi, karıştırma
- D. C. Schleher, *Electronic Warfare in the Information Age*, Artech House, 1999 — EH taksonomisi, ES/EA/EP.
- D. L. Adamy, *EW 101: A First Course in Electronic Warfare* ve *EW 102/103*, Artech House — J/S, yakma menzili, karıştırma teknikleri.
- M. I. Skolnik, *Introduction to Radar Systems* / *Radar Handbook*, McGraw-Hill — radar denklemi, gürültü tabanı, RCS.
- G. W. Stimson, *Introduction to Airborne Radar*, SciTech — hava radarı, RWR, güç bütçesi.
- R. E. Poisel, *Introduction to Communication Electronic Warfare Systems*, Artech House — haberleşme karıştırma, bant genişliği.
- USAFA ECE-495 Electronic Warfare ders notları (açık ders sayfaları): [Electromagnetic Attack](https://usafa-ece.github.io/ece-495-ew/block02/L17_ElectromagneticAttack_Reading.html), [SEAD/Standoff Jamming](https://usafa-ece.github.io/ece-495-ew/block04/L36_SEADAndStandoffJamming_Reading.html) — J/S türetimi, SPJ/SOJ, yakma menzili sabitleri (son erişim: Aralık 2026).
- ITU-R P.525 — serbest uzay yol kaybı hesabı: <https://www.itu.int/rec/R-REC-P.525>.
- IEEE Std 521 — radar bandı harf tanımları (HF–W); bant sınırları derste yaygın IEEE radar bantları olarak özetlenmiştir.

### Bölüm 04–05 — DRFM, aldatma, chaff, pasif önlemler
- S. W. Hershkowitz / P. Z. Peebles ve ilgili açık DRFM literatürü — sayısal RF bellek mimarisi, niceleme, gecikme.
- P. Z. Peebles, “Bistatic Radar Cross Sections of Chaff”, *IEEE Transactions on Aerospace and Electronic Systems*, 1984, DOI: [10.1109/taes.1984.310435](https://doi.org/10.1109/taes.1984.310435) — rastgele yönelimli rezonans dipollerin ortalama RCS’i.
- N. Kruger, “Modelling the EM properties of dipole reflections with application to uniform chaff clouds”, Stellenbosch University, 2009 — half-wave dipol ortalama RCS 0.15–0.17 λ² (doğrusal), ~0.11 λ² (dairesel); pratik 0.15λ² değeri; maksimum 0.86λ².
- A. Balleri vd., “Measurements and analysis of the radar cross section of chaff dipoles”, *IET Radar, Sonar & Navigation*, 2024, DOI: [10.1049/rsn2.12654](https://doi.org/10.1049/rsn2.12654) — rezonans tepe RCS ≈ 0.86λ².
- M. A. Richards, *Fundamentals of Radar Signal Processing* — Doppler/menzil kapıları ve aldatma etkileri.
- RAF/Imperial War Museums arşiv açıklamaları — Window (chaff) ve Lancaster fotoğrafları (aşağıdaki tablo).

### Bölüm 06–07 — ECCM frekans/zaman/uzay/polarizasyon
- D. L. Adamy, *EW 103: Communication Electronic Warfare* ve *EW 104: EW Against a New Generation of Threats* — atlama, LPI, ECCM.
- R. E. Poisel, *Electronic Warfare Receivers and Receiving Systems* — darbe sıkıştırma, alıcı mimarileri.
- H. L. Van Trees, *Optimum Array Processing* — dizi faktörü, adaptif hüzmeleme, LCMV/SMI null oluşturma.
- M. I. Skolnik — monopulse, yan hüzme bastırma (SLB), SLC, frekans ajilitesi bölümleri.
- E. J. C. Kelley / C. A. Balanis, *Antenna Theory* — polarizasyon, çapraz polarizasyon ayrımı, dizi kazancı.

### Bölüm 08–10 — Konumlandırma, tanıma, simülasyon
- R. E. Poisel, *Electronic Warfare Target Location Methods*, 2. baskı, Artech House — AOA, TDOA, FDOA, hiperbol kestirimi, GDOP.
- D. Torrieri, “Statistical Theory of Passive Location Systems”, *IEEE Transactions on Aerospace and Electronic Systems*, 1984 — TDOA/FDOA Fisher bilgi matrisi ve hata elipsi.
- C. E. Shannon, “A Mathematical Theory of Communication”, 1948; J. G. Proakis & M. Salehi, *Digital Communications* — BPSK BER, `erfc` yaklaşımı.
- T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning* — sınıflandırma, çapraz doğrulama, kalibrasyon.
- D. H. Wolpert / genel V&V literatürü; AIAA/ASME model doğrulama ve geçerlik ilkeleri — verification/validation ayrımı, duyarlılık (Tornado) analizi.
- R. J. Adler / temel Monte Carlo literatürü — standart hata, güven aralığı, yüzdelik dilim.

### Bölüm 11–12 — Platformlar, hukuk, etik, gelecek
- I. Moir & A. Seabridge, *Military Avionics Systems* — hava platformları, AEW&C, sensör entegrasyonu.
- N. Friedman, *Naval Institute Guide to World Naval Weapon Systems* (açık genel kategoriler) — gemi üstü ESM, faz dizili radar, chaff/decoy lançerleri.
- ITU, *Radio Regulations* — <https://www.itu.int/pub/R-REG-RR> (zararlı girişim yasağı, hizmetlerin korunması).
- Birleşmiş Milletler, *Charter of the United Nations* — <https://www.un.org/en/about-us/un-charter>; uluslararası insancıl hukuk (LOAC) ayırt etme/orantılılık/önlem ilkeleri.
- *Treaty on Principles Governing the Activities of States in the Exploration and Use of Outer Space, including the Moon and Other Celestial Bodies* (1967) — UNOOSA: <https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outer-space-treaty.html>.
- ICAO, *Convention on International Civil Aviation* (Chicago Convention, 1944) — <https://www.icao.int/>.
- Tallinn Manual (NATO CCDCOE, uzmanların hazırladığı bağlayıcı olmayan rehber) — siber/elektronik bağlamda uluslararası hukuk tartışmaları.
- NATO/ABD/AB açık kaynakları ve NIST zaman/PNT bütünlüğü yayınları — GNSS hassasiyeti, dayanıklı PNT (fail-aware/fail-safe tasarım).
- Resmî tarihsel arşivler: RAF Museum, Imperial War Museums (IWM) CH serisi fotoğraf açıklamaları.

## 3. Tarihsel ve Teknik Görseller — Lisans / Atıf Tablosu

Tüm fotoğraflar Wikimedia Commons API’si üzerinden indirildi, WebP’ye dönüştürüldü (genişlik ≤1400 px, dosya ≤180 KB) ve `public/img/history/` altına kaydedildi. Tam metadata `public/img/history/_downloads.json` içindedir. Yalnızca Public Domain, CC0, CC BY ve CC BY-SA lisanslı dosyalar kullanılmıştır.

| Dosya | Konu / Commons dosyası | Yazar | Lisans | Boyut |
|-------|------------------------|--------|--------|-------|
| `chain-home-rye.webp` | Chain Home radar station, Rye (1983) | Peter Facey (geograph) | CC BY-SA 2.0 | 640×422 |
| `chain-home-mast.webp` | Chain Home Radar Mast | J. Hannan-Briggs (geograph) | CC BY-SA 2.0 | 1200×1802 |
| `watson-watt.webp` | Robert Watson-Watt portresi | Bilinmiyor (Joubert de la Ferté, 1955) | Public domain | 661×881 |
| `waaf-plotter.webp` | WAAF operatörü Denise Miley, Bawdsey Chain Home, Mayıs 1945 (CH15332) | Goodchild (Flt Lt), RAF resmi fotoğrafçısı | Public domain | 1400×1059 |
| `waaf-operations-room.webp` | WAAF plotter’ları, No. 11 Group HQ Uxbridge, 1942 (CH7698) | Watkins J R (F/O), RAF resmi fotoğrafçısı | Public domain | 1400×1027 |
| `lancaster-window.webp` | Avro Lancaster Window (chaff) bırakıyor (1943) | RAF resmi fotoğrafçısı | Public domain | 1004×564 |
| `raf-window.webp` | RAF “Window” radar karşı önlemleri (tel ve folyo kâğıt) | Colonel spomsz | CC0 | 1200×900 |
| `spo15-rwr.webp` | Tu-22M kokpitinde SPO-15 ikaz göstergesi | 040sm | CC0 | 828×621 |
| `apg63-radar.webp` | AN/APG-63 X-band pulse-Doppler radar (1973), National Electronics Museum | Daderot | CC0 | 1400×806 |
| `signal-generator.webp` | General Radio 805-C sinyal jeneratörü | Apdency | Public domain | 1200×736 |
| `spectrum-analyzer.webp` | Modern gerçek zamanlı spektrum analizörü | Soulera | CC BY-SA 4.0 | 1400×860 |
| `spy1-antenna.webp` | USS Antietam AN/SPY-1 faz dizili anteni | RoyKabanlit | CC BY-SA 4.0 | 1400×787 |
| `arleigh-burke.webp` | USS Arleigh Burke (DDG 51), Akdeniz 2003 | U.S. Navy, Journalist 2nd Class Patrick Reilly | Public domain | 1400×933 |
| `e3-sentry.webp` | Boeing E-3 Sentry havada yakıt ikmali yaklaşması (2000) | U.S. Air Force, Gary Ell | Public domain | 1400×924 |
| `ea6b-prowlers.webp` | Grumman EA-6B Prowler’lar, VAQ-139 (2004) | PH2 Michael Watkins, U.S. Navy | Public domain | 1400×1120 |
| `ea18g-sunrise.webp` | EA-18G Growler, USS Gerald R. Ford (2023) | Petty Officer 2nd Class Jackson Adkins, U.S. Navy | Public domain | 1400×1074 |
| `uttam-aesa.webp` | AESA radar dizisi, Aero India 2019 | Delhi Defence Review | CC BY-SA 2.0 | 1400×1843 |
| `f16-flares.webp` | F-16 dört flare bırakıyor, Exercise Team Spirit ’86 | Bilinmiyor (U.S. DoD) | Public domain | 1400×958 |
| `dmsp-satellite.webp` | DMSP uydusu, Space and Missile Systems Center (2017) | U.S. Space Force, Van Ha | Public domain | 1400×784 |

> Atıf metinleri uygulamada sahne fotoğraf çerçevelerinin köşesinde ve tarihçe kartlarının altında ayrıca gösterilir. “Public domain” / CC0 görsellerde dahi kaynak ve yazar bilgisi korunmuştur.

## 4. Yazılım, Font ve Ses Kaynakları

- **Motor:** Vite 8, vanilla ES modülleri, Canvas 2D; dış CDN veya ağ isteği yoktur.
- **Fontlar:** `@fontsource-variable/space-grotesk`, `@fontsource-variable/manrope`, `@fontsource-variable/jetbrains-mono` (npm, yerel paket).
- **Matematik:** KaTeX 0.19 (`katex/contrib/auto-render`) — derinleşme notlarındaki formüller.
- **Ses:** `erkamk/yazgi-tts-1`, `male-01` yerel nöral Türkçe ses; `ffmpeg` yayın mastering zinciri (−16 LUFS, 96 kbps mono MP3); `faster-whisper` (`small`) kelime zamanlama hizalama. Toplam 53 sahne, 2666,6 sn (44:27), 5542 kelime zamanlaması.
- **Test/QA:** Playwright-core 1.66, headless Chrome/Edge; test ve QA betikleri boş port bulur ve kendi preview sürecini yönetir.
- **Görsel işleme:** Pillow (WebP dönüştürme, kapak küçültme).

## 5. Doğrulama ve Kapsam Notu

`scripts/verify-numbers.mjs` 87 sayısal kontrol (J/S, yakma menzili, radar denklemi, RCS, chaff, DRFM/SQNR, frekans atlama, BER, ESM/TDOA/FDOA, Monte Carlo, içerik/veri bütünlüğü) ve 6 metin koruması çalıştırır. Tüm örnek yayıcı, lab senaryosu ve sayısal değerler eğitim amaçlıdır; gerçek sistemlere ait operasyonel veri değildir ve bu ders hukuki tavsiye veya operasyonel kılavuz olarak kullanılamaz.
