# KAYNAKÇA — Sıfırdan Elektroniğe

> **Dirençten Yükseltece** · Bu ansiklopedinin anlatıları, derinleşme notları, laboratuvarları ve tarihçesi ders kitaplarına, üretici veri sayfalarına, açık standartlara ve Wikimedia Commons arşivine dayanır. Sayısal iddialar `scripts/verify-numbers.mjs` içindeki 173 kontrolle, fotoğraf lisansları Commons API meta verisiyle (`public/img/history/_downloads.json`) doğrulanmıştır.

## 1. Araştırma Notları

| Dosya | Kapsam | Bölümler |
|-------|--------|----------|
| [`docs/arastirma/01-temel-devreler-ve-yari-iletkenler.md`](arastirma/01-temel-devreler-ve-yari-iletkenler.md) | Yük/gerilim/akım/güç, KCL/KVL, Thevenin, RC/RL, RLC, PN eklem, diyot, BJT, MOSFET | 00–05 |
| [`docs/arastirma/02-yukseltecler-geri-besleme-opamp-filtreler.md`](arastirma/02-yukseltecler-geri-besleme-opamp-filtreler.md) | Küçük sinyal, güç sınıfları, geri besleme, kararlılık, op-amp, filtreler | 06–09 |
| [`docs/arastirma/03-gurultu-guc-pcb-ve-gorsel-kaynaklar.md`](arastirma/03-gurultu-guc-pcb-ve-gorsel-kaynaklar.md) | Gürültü, bozulma, CMRR/PSRR, güç kaynakları, PCB, lehim, termal, fotoğraf lisansları | 10–12 |

## 2. Bölüm Bazlı Teknik Kaynaklar ve Standartlar

### Bölüm 00 — Elektriğin ABC'si
- SI Broşürü (BIPM, 2019) — temel birim tanımları; Sedra & Smith *Microelectronic Circuits* bölüm 1; Horowitz & Hill *The Art of Electronics* bölüm 1; IEC 60063 (E-serisi direnç/kondansatör değerleri); IEC 61010-1 (ölçü aleti güvenliği).

### Bölüm 01 — Devre Yasaları ve Ağ Teoremleri
- Sedra & Smith bölüm 1–2; Boylestad & Nashelsky *Electronic Devices and Circuit Theory*; IEEE Std 315 (devre sembolleri); SPICE (Berkeley) düğüm analizi referansı.

### Bölüm 02 — Kapasitör ve İndüktör
- Sedra & Smith bölüm 1 ve 7; Horowitz & Hill bölüm 1; IEC 60384-1 (sabit kondansatörler); EIA-198 (seramik dielektrik sınıfları); Faraday indüksiyonu (1831).

### Bölüm 03 — Yarı İletkenin Doğuşu: Diyot
- Sedra & Smith bölüm 3–4; Boylestad & Nashelsky; Shockley diyot denklemi; IEC 60747 (yarı iletken cihaz standartları); Vishay / ON Semiconductor 1N4007 veri sayfası.

### Bölüm 04 — BJT: Akımla Kontrol
- Sedra & Smith bölüm 5–6; Millman & Halkias *Integrated Electronics*; TI ve ON Semiconductor 2N3904 / TIP31 veri sayfaları; JEDEC JESD22-A114 (HBM ESD); IEEE Std 315.

### Bölüm 05 — MOSFET: Gerilimle Kontrol
- Sedra & Smith bölüm 5; Razavi *Fundamentals of Microelectronics*; TI ve Infineon güç MOSFET veri sayfaları; JEDEC JESD22-A114; CMOS inverter ve kare yasası.

### Bölüm 06 — Küçük Sinyal ve Yükselteçler
- Sedra & Smith bölüm 6–7; Boylestad & Nashelsky; Horowitz & Hill bölüm 2; TI SLAA068 ve Analog Devices MT-031 / MT-033 (op-amp ve yükselteç temelleri).

### Bölüm 07 — Geri Besleme ve Kararlılık
- Sedra & Smith bölüm 10–11; Gray & Meyer *Analysis and Design of Analog Integrated Circuits*; TI SLOA011 / Analog Devices MT-077; Barkhausen kriteri ve Wien köprüsü.

### Bölüm 08 — Op-Amp
- TI μA741 veri sayfası (SLOS094); Analog Devices MT-031, MT-033, MT-077; TI SLOA011 / SBOA092 uygulama notları; Sedra & Smith bölüm 2 ve 10.

### Bölüm 09 — Filtreler ve Frekans Dünyası
- Sedra & Smith bölüm 12; Franco *Design with Operational Amplifiers*; TI SLOA088; Analog Devices MT-048 / MT-049; IEC 60368 / IEC 60115 (filtre ve pasif bileşenler).

### Bölüm 10 — Gürültü, Bozulma ve Gerçek Dünya
- Ott *Electromagnetic Compatibility Engineering*; TI SLOA082; Analog Devices MT-048 / MT-049; IEEE Std 1057 / 1241 (ADC testleri); IEC 61000-6-3 (EMC emisyonu).

### Bölüm 11 — Güç Kaynağı ve Regülasyon
- TI SLVA477 ve SLVA057 (buck/boost); 7805 / LM317 veri sayfaları; Horowitz & Hill bölüm 9; IEC 60950-1 / IEC 62368-1 (güvenlik); IEC 61000-3-2 (harmonik akım); EN 55032 / 55035.

### Bölüm 12 — PCB'ye Doğru
- Horowitz & Hill bölüm 12 (yapı ve ölçüm); Tektronix *XYZs of Oscilloscopes*; IPC-2221 (PCB tasarımı); IPC-A-610 (lehim kabul kriterleri); ESD S20.20.

## 3. Temel Ders Kitapları

- A. S. Sedra, K. C. Smith, *Microelectronic Circuits*, 8. baskı, Oxford University Press.
- P. Horowitz, W. Hill, *The Art of Electronics*, 3. baskı, Cambridge University Press.
- R. L. Boylestad, L. Nashelsky, *Electronic Devices and Circuit Theory*, 11. baskı, Pearson.
- B. Razavi, *Fundamentals of Microelectronics*, 3. baskı, Wiley.
- P. R. Gray, P. J. Hurst, S. H. Lewis, R. G. Meyer, *Analysis and Design of Analog Integrated Circuits*, 5. baskı, Wiley.
- J. Millman, C. C. Halkias, *Integrated Electronics*, McGraw-Hill.
- S. Franco, *Design with Operational Amplifiers and Analog Integrated Circuits*, 4. baskı, McGraw-Hill.
- H. W. Ott, *Electromagnetic Compatibility Engineering*, Wiley.
- Tektronix, *XYZs of Oscilloscopes* (uygulama notu).

## 4. Fotoğraf Lisans Tablosu (Wikimedia Commons)

Tüm görseller Wikimedia Commons API üzerinden indirildi, WebP'ye dönüştürüldü (≤1400 px, kalite 82–86; dosyalar ≤180 KB) ve `public/img/history/` altında saklandı. Yalnızca **Public Domain, CC0, CC BY ve CC BY-SA** lisanslı dosyalar kullanıldı; NC/ND lisanslı dosya yoktur. Atıf zinciri sahne köşelerinde ve tarihçe kartlarında korunur.

| # | Dosya | Konu | Kullanım | Commons URL | Yazar | Lisans |
|---|-------|------|----------|-------------|--------|--------|
| 1 | `arduino.webp` | Arduino Uno geliştirme kartı | tarihçe | [Arduino Uno.jpg](https://commons.wikimedia.org/wiki/File%3AArduino_Uno.jpg) | kurainichi | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| 2 | `bardeen-brattain.webp` | Bardeen, Shockley ve Brattain (1948) | ch04-s1, tarihçe | [Bardeen Shockley Brattain 1948.JPG](https://commons.wikimedia.org/wiki/File%3ABardeen_Shockley_Brattain_1948.JPG) | AT&T; photographer: Jack St. (last part of name not stamped well enough to read), New York, New York. | Public domain |
| 3 | `bench-psu.webp` | Tezgâh güç kaynağı | ch00-s4, ch11-s1 | [Bench power supply.jpg](https://commons.wikimedia.org/wiki/File%3ABench_power_supply.jpg) | Derrick Parker | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| 4 | `breadboard.webp` | Breadboard (deney kartı) | ch12-s1 | [Breadboard.jpg](https://commons.wikimedia.org/wiki/File%3ABreadboard.jpg) | Toluaj | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| 5 | `components.webp` | Direnç, LED ve kondansatör | arşiv | [Resistor, LED, Capacitor.jpg](https://commons.wikimedia.org/wiki/File%3AResistor%2C_LED%2C_Capacitor.jpg) | Zxelt | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| 6 | `deforest-audion.webp` | Lee De Forest ve Audion lambaları | tarihçe | [Lee De Forest with Audion tubes.jpg](https://commons.wikimedia.org/wiki/File%3ALee_De_Forest_with_Audion_tubes.jpg) | Unknown author Unknown author | Public domain |
| 7 | `edison.webp` | Thomas Edison portresi | tarihçe | [Thomas Edison2.jpg](https://commons.wikimedia.org/wiki/File%3AThomas_Edison2.jpg) | Louis Bachrach, Bachrach Studios , restored by Michel Vuijlsteke | Public domain |
| 8 | `electrolytic-caps.webp` | Elektrolitik kondansatörler | ch02-s1 | [Electrolytic capacitors.jpg](https://commons.wikimedia.org/wiki/File%3AElectrolytic_capacitors.jpg) | Omegatron | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| 9 | `faraday.webp` | Michael Faraday portresi | tarihçe | [Michael Faraday, by Mathew Brady studio, between 1844 and 1860.jpg](https://commons.wikimedia.org/wiki/File%3AMichael_Faraday%2C_by_Mathew_Brady_studio%2C_between_1844_and_1860.jpg) | Unknown artist Unknown artist | Public domain |
| 10 | `fleming-valve.webp` | Fleming valfi (vakum diyodu) | ch03-s2, tarihçe | [Fleming valve.jpg](https://commons.wikimedia.org/wiki/File%3AFleming_valve.jpg) | Gerald F. J. Tyne | Public domain |
| 11 | `kilby.webp` | Kilby'in entegre devresi | tarihçe | [Kilby's Circuit.jpeg](https://commons.wikimedia.org/wiki/File%3AKilby%27s_Circuit.jpeg) | Summeyye oz | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 12 | `kirchhoff.webp` | Gustav Kirchhoff büstü | tarihçe | [Gustav Kirchhoff (mezzo busto).jpg](https://commons.wikimedia.org/wiki/File%3AGustav_Kirchhoff_%28mezzo_busto%29.jpg) | Library of Congress | Public domain |
| 13 | `noyce.webp` | Robert Noyce ve anakart (1959) | tarihçe | [Robert Noyce with Motherboard 1959.png](https://commons.wikimedia.org/wiki/File%3ARobert_Noyce_with_Motherboard_1959.png) | Intel Free Press | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| 14 | `ohm.webp` | Georg Simon Ohm portresi | tarihçe | [Georg Simon Ohm (1789-1854).jpg](https://commons.wikimedia.org/wiki/File%3AGeorg_Simon_Ohm_%281789-1854%29.jpg) | Original: unknown | Public domain |
| 15 | `pcb.webp` | Baskılı devre kartı (PCB) | ch12-s4 | [Printed circuit board.jpg](https://commons.wikimedia.org/wiki/File%3APrinted_circuit_board.jpg) | Cjp24 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| 16 | `shockley.webp` | William Shockley portresi | tarihçe | [William Shockley, Stanford University.jpg](https://commons.wikimedia.org/wiki/File%3AWilliam_Shockley%2C_Stanford_University.jpg) | Chuck Painter / Stanford News Service | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| 17 | `soldering.webp` | Havya ve lehim standı | ch12-s2 | [Soldering iron in holder.jpg](https://commons.wikimedia.org/wiki/File%3ASoldering_iron_in_holder.jpg) | Bgrimer | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| 18 | `tektronix-465.webp` | Tektronix 465 osiloskop | ch06-s2, tarihçe | [Tektronix 465 Oscilloscope.jpg](https://commons.wikimedia.org/wiki/File%3ATektronix_465_Oscilloscope.jpg) | Elborgo | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| 19 | `transistor-replica.webp` | İlk transistörün replikası | ch04-s1 | [Replica-of-first-transistor.jpg](https://commons.wikimedia.org/wiki/File%3AReplica-of-first-transistor.jpg) | Federal employee | Public domain |
| 20 | `ua741.webp` | μA741 op-amp entegresi | ch08-s1, tarihçe | [Ua741 opamp.jpg](https://commons.wikimedia.org/wiki/File%3AUa741_opamp.jpg) | Teravolt ( talk ) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| 21 | `voltaic-pile.webp` | Volta yığını (yaklaşık 1805) | ch00-s1, tarihçe | [Voltaic pile, circa 1805.jpg](https://commons.wikimedia.org/wiki/File%3AVoltaic_pile%2C_circa_1805.jpg) | Daderot | Public domain |

**Lisans özeti:** Public Domain 9 · CC0 2 · CC BY 2.0/3.0 4 · CC BY-SA 2.0/3.0/4.0 6 · toplam 21 fotoğraf. Sahnelerde 11 fotoğraf (8 bölümde: 00, 02, 03, 04, 06, 08, 11, 12), tarihçede 14 fotoğraf kullanılır; `components.webp` arşivde yedek olarak durur. `arduino.webp` tarihçenin modern dönem durağında kullanılır.

## 5. Ses ve Altyazı

- Seslendirme: `erkamk/yazgi-tts-1` yerel nöral Türkçe model (`yazgi:male-01`), 24 kHz ham çıktı; `ffmpeg` ile −16 LUFS yayın mastering'i, 44,1 kHz, 96 kbps MP3.
- Zamanlama: `faster-whisper` (small, CUDA/float16) kelime bazlı hizalama; `public/audio/manifest.json` içinde 54 sahne, toplam **2776,1 s (46:16)**.
- Altyazılar anlatı metninden kelime zamanlamalı olarak üretilir; `script/narration.json` metinlerin birebir dökümüdür ve `docs/SUNUM_METNI.md` içinde yayımlanır.
