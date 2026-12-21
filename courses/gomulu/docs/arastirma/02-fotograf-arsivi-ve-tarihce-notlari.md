# Araştırma Notu 02 — Fotoğraf Arşivi, Lisanslar ve Tarihçe Durakları

Bu not, `courses/gomulu/public/img/history/` içindeki Wikimedia Commons fotoğraflarının seçim ölçütlerini, lisans doğrulamasını ve tarihçe duraklarının kaynaklarını belgeler.

## 1. Fotoğraf Seçim Yöntemi

1. Aday dosyalar Wikimedia Commons API (`action=query&prop=imageinfo&iiprop=url|extmetadata|size`) üzerinden `User-Agent` başlığıyla sorgulandı; 429 (rate limit) durumunda beklendi.
2. Yalnızca **Public domain, CC0, CC BY (2.0/2.5/3.0/4.0) ve CC BY-SA (2.0/2.5/3.0/4.0)** lisanslı dosyalar kabul edildi. NC/ND veya lisansı belirsiz dosyalar elendi. Her fotoğrafın yazarı ve lisansı `public/img/history/_downloads.json` içine kaydedildi.
3. Dosyalar `scripts/fetch_images.py` ile indirildi; genişlik en fazla 1000–1200 px'e küçültüldü, WebP kalite 70–84 (method 6) ile sıkıştırıldı. Tüm fotoğraflar **≤ 180 KB** (en büyüğü 168 KB). Küçük orijinaller (Zilog Z80 588×324, STM32F4 Discovery 501×720) büyütülmeden korundu.
4. Bir fotoğrafın gerçekten neyi gösterdiği `ImageDescription` alanından doğrulandı (ör. `Acorn-ARM-Evaluation-System.jpg` açıklaması: "The ARM 1 CPU in an Acorn ARM Evaluation System"). Tarihçe duraklarındaki yıl, buluş/yayın tarihi ile fotoğrafın gösterdiği nesnenin tarihi ayrı tutuldu; yıl farkı olan yerlerde (ör. 1993 PIC durağındaki Bico64 + PICkit 2 kartı, 2004 Cortex-M durağındaki 2016 Nucleo kartı) bu fark atıf/açıklamada açıkça belirtildi.
5. Fotoğraflar yalnızca tarihçe kartlarında değil, en az 6 bölümde (00, 01, 02, 07, 08, 09, 11, 12) sahne kompozisyonlarının içinde `photoCard` ile kullanıldı; her birinde kısa "Foto: Wikimedia Commons · lisans" atfı vardır.

## 2. İndirilen 20 Fotoğraf ve Lisans Özeti

| Slug | Commons dosyası | Lisans | Kullanım |
|---|---|---|---|
| intel4004 | Intel C4004.jpg (Thomas Nguyen) | CC BY-SA 4.0 | Tarihçe 1971 |
| z80 | Zilog Z80.jpg (Gennadiy Shvets) | CC BY 2.5 | Tarihçe 1976 |
| intel8051 | 8051 microcontroller.jpg (2240338AashishRavi) | CC BY-SA 4.0 | Tarihçe 1980 |
| arm1 | Acorn-ARM-Evaluation-System.jpg (Flibble) | CC BY-SA 3.0 | ch01-s1, Tarihçe 1985 |
| pic | Bico64 avec PICkit 2.jpg (Marc0NICOLE) | CC BY-SA 3.0 | Tarihçe 1993 |
| avr | AVR-production-demo.jpg (Paul Rako) | CC BY-SA 3.0 | Tarihçe 1997 |
| agc | Apollo Guidance Computer.jpg (Autopilot) | CC BY-SA 3.0 | ch00-s3, Tarihçe 1969 |
| arduino | Arduino Uno board.jpg (JrawX) | CC0 | Tarihçe 2005 |
| stm32f1 | Core Learning Board module Arduino STM32 F103 C8T6.jpg (Popolon) | CC BY-SA 4.0 | ch02-s1, ch02-s5, Tarihçe 2007 |
| stm32f4 | STM32F4 Discovery (9067299045).jpg (Teardown Central) | CC BY-SA 2.0 | Tarihçe 2011 |
| nucleo | Embedded World 2016, STM Nucleo 401.jpg (Ordercrazy) | CC0 | ch02-s5, ch11-s3, Tarihçe 2004 |
| logic-analyzer | Tektronix LogicAnalyzer TLA5204.jpg (Vonvon) | CC BY-SA 3.0 | ch07-s1 |
| oscilloscope | Modern Digital Oscilloscope.jpg (Wilson Monse) | CC BY-SA 4.0 | (yedek arşiv) |
| jtag | JTAG LOGIC ANALYZER.png (Mhinner) | Public domain | ch08-s4 |
| esp32c3 | ESP32-C3 RISC-V NodeMCU board.jpg (Popolon) | CC BY-SA 4.0 | ch11-s4, Tarihçe 2016/2020 |
| riscv | SiFive HiFive1 (31575892674).png (Gareth Halfacree) | CC BY-SA 2.0 | Tarihçe 2017 |
| robot-arm | Comau robotics.jpg (S211897polito) | CC BY-SA 3.0 | ch00-s3, ch09-s4, Tarihçe 2026 |
| drone | Quadcopter Bottom Removed.jpg (Ryan Decker) | CC BY-SA 3.0 | ch12-s1, ch12-s4 |
| breadboard | Breadboard.jpg (Toluaj) | CC BY-SA 3.0 | ch00-s1, Tarihçe 2020 |
| smartcard | SmartCardChip-2014.jpg (Rolf Süssbrich) | CC BY-SA 4.0 | ch11-s2 |

Tam atıf ve Commons sayfa bağlantıları `docs/KAYNAKCA.md` §3 ve `public/img/history/_downloads.json` içindedir.

## 3. Tarihçe Duraklarının Doğrulanmış Notları (16 durak)

1. **1969 — Apollo Guidance Computer (AGC):** MIT Instrumentation Laboratory; yaklaşık 36 864 kelime sabit (çekirdek halat) bellek, 2 048 kelime rasgele erişim belleği; gerçek zamanlı kesmelerle çalışan gömülü uçuş yazılımı.
2. **1971 — Intel 4004:** Federico Faggin, Ted Hoff, Masatoshi Shima, Busicom iş birliği; 10 µm silikon kapı, 2 300 transistör, 4 bit, 740 kHz'e kadar saat, 16 pin. İlk ticari tek çipli mikroişlemci.
3. **1976 — Zilog Z80:** Federico Faggin liderliğinde; 8 bit, 8080 uyumlu komut kümesi, ek kayıt dosyası, 1976'da tanıtım.
4. **1980 — Intel 8051 (MCS-51):** tek çipte 8 bit CPU, 4 KB ROM, 128 B RAM, 32 G/Ç hattı, 2 timer, seri port; 1980 duyurusu. Günümüzde hâlâ üretilen türevleri vardır.
5. **1985 — ARM1:** Acorn Computers'ta Sophie Wilson komut kümesini, Steve Furber ekibi silikonu geliştirdi; ilk çalışan ARM1 1985'te üretildi; 1987'de Acorn Archimedes ile ticari ürün.
6. **1993 — PIC16C84:** Microchip'in 1993'te sunduğu, EEPROM program bellekli 8 bit PIC. (Fotoğraftaki Bico64 kartı ve PICkit 2 sonraki dönem PIC ekosistemini temsil eder.)
7. **1997 — Atmel AVR:** AVR mimarisi 1990'ların ortasında geliştirildi; AT90S8515 gibi ilk çipler 1997'de yaygınlaştı. Flash bellek + tek saatte komut.
8. **2004 — ARM Cortex-M3 duyurusu:** ARM, Cortex-M ailesini ve ilk üyesi Cortex-M3'ü 2004'te duyurdu; Thumb-2, NVIC, SWD ve determinist kesme modeliyle mikrodenetleyicilerde standartlaştı. (Fotoğraf 2016 tarihli Nucleo-F401RE, Cortex-M4 tabanlı bir örnektir.)
9. **2005 — Arduino:** Ivrea Interaction Design Institute'da Massimo Banzi, David Cuartielles, Tom Igoe, Gianluca Martino, David Mellis; açık donanım kartlar ve basit kütüphanelerle prototiplemeyi yaygınlaştırdı.
10. **2007 — STM32F1:** STMicroelectronics'in Cortex-M3 tabanlı STM32F1 ailesi; uyumlu kayıt düzeni ve araç zinciriyle 32 bit MCU'yu maliyet etkin hâle getirdi. STM32F103C8T6 "Blue Pill" yaygın prototip kartı.
11. **2011 — STM32F4:** Cortex-M4F (FPU + DSP) ailesi; 180 MHz'e kadar saat, eğitimde PID, ses işleme ve IMU füzyonunda yaygın.
12. **2016 — Endüstri 4.0 & bağlantılı düğümler:** Wi-Fi/BLE birleşik ucuz SoC'lar (ör. ESP32 ailesi; ESP32-C3 2020'de RISC-V çekirdeğiyle tanıtıldı).
13. **2017 — RISC-V ekosistemi:** 2010'da Berkeley'de başlayan açık komut kümesi; 2015'te kurulan SiFive'ın 2016 sonunda duyurduğu HiFive1 (FE310) kartı 2017'de teslim edildi.
14. **2020 — RISC-V'li kablosuz MCU'lar ve güvenlik çağı:** RISC-V çekirdekleri Wi-Fi/BLE yongalarına girdi (ESP32-C3); PSA Certified ve SESIP güvenlik değerlendirmeleri bağlantılı ürünlerde beklenti hâline geldi.
15. **2024 — AB Siber Dayanıklılık Yasası (CRA):** Regulation (EU) 2024/2847; 10 Aralık 2024'te yürürlüğe girdi, ana yükümlülükler 11 Aralık 2027'de uygulanmaya başlıyor. Güvenlik açığı yönetimi, güvenli güncelleme ve SBOM yükümlülükleri getiriyor.
16. **2026 — Güvenli, bağlantılı, otonom:** Gerçek zamanlı kontrol, kablosuz bağlantı, TinyML ve güvenli OTA'nın aynı kartta birleşmesi; Cortex-M ve RISC-V çekirdekleri yan yana.
