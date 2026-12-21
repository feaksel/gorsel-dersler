# KAYNAKÇA — Sıfırdan Gömülüye: Kayıttan RTOS'a

## 1. Teknik Kaynaklar (bağlayıcı referanslar)

- **ARMv7-M Architecture Reference Manual** — ARM DDI 0403 (ARMv7-M, Cortex-M4, Thumb-2, exception modeli, NVIC, MPU, FPU). <https://developer.arm.com/documentation/ddi0403/latest/>
- **Cortex-M4 Technical Reference Manual** — ARM DDI 0439 — Cortex-M4/M4F işlemci özellikleri, yazmaçlar, boru hattı, hata ayıklama. <https://developer.arm.com/documentation/ddi0439/latest/>
- **STM32F446xC/E Reference Manual** — STM32 RM0390 — bellek haritası, RCC, GPIO, EXTI, TIM, ADC, DAC, USART, SPI, I²C, CAN, DMA, IWDG, PWR, RTC, FLASH, SYSCFG, SCB/NVIC adresleri ve bit alanları. <https://www.st.com/resource/en/reference_manual/rm0390-stm32f446xx-advanced-armbased-32bit-mcus-stmicroelectronics.pdf>
- **STM32F446xC/E Datasheet** — DS10693 — 180 MHz maksimum çekirdek, 512 KB Flash, 128 KB SRAM, ADC 12-bit, maksimum ADC saati 36 MHz, LSI/LSE aralıkları. <https://www.st.com/resource/en/datasheet/stm32f446re.pdf>
- **STM32 Nucleo-64 boards User Manual** — UM1724 — NUCLEO-F446RE: LD2 = PA5, B1 = PC13, ST-LINK/V2-1 SWD, 8 MHz HSE / 32.768 kHz LSE. <https://www.st.com/resource/en/user_manual/um1724-stm32-nucleo64-boards-mb1136-stmicroelectronics.pdf>
- **STM32F4 Flash programming manual** — PM0081 — Flash sektör düzeni (16 KB ×4, 64 KB, 128 KB ×3), KEYR 0x45670123 / 0xCDEF89AB, CR/SR bitleri. <https://www.st.com/resource/en/programming_manual/pm0081-stm32f40xxx41xxx42xxx43xxx44xxx45xxx46xxx-advanced-armbased-32bit-mcus-stmicroelectronics.pdf>
- **FreeRTOS Kernel documentation** — Görev durumları, öncelikli zamanlama, Tick/PendSV, kuyruk, semafor, mutex ve priority inheritance. <https://www.freertos.org/Documentation/00-Overview>
- **FreeRTOS — Priority Inheritance** — Mutex sahibinin öncelik devri ve sınırsız öncelik tersine dönmesi. <https://www.freertos.org/Documentation/02-Kernel/02-Kernel-features/03-Mutexes>
- **NXP UM10204 — I²C-bus specification and user manual** — START/STOP, ACK/NACK, 100 kHz standart kip, yükselme süresi ve açık toplayıcı. <https://www.nxp.com/docs/en/user-guide/UM10204.pdf>
- **ISO 11898-1:2015 — Road vehicles — CAN** — CAN veri bağlantı katmanı ve fiziksel kodlama: bit hakemliği, çerçeve, CRC-15, stuff bit. <https://www.iso.org/standard/63648.html>
- **Microchip MCP2515 / Bosch CAN 2.0A/B specification** — Klasik CAN çerçeve alanları ve bit zamanlama bölümleri. <https://www.bosch-semiconductors.com/media/ip_modules/pdf_2/can_literature_2019/bosch_can_specification_v2_0.pdf>
- **RevEng CRC kataloğu** — CRC-8 (poly 0x07), CRC-16/CCITT-FALSE (0x1021, init 0xFFFF), CRC-32/ISO-HDLC parametreleri ve “123456789” kontrol değerleri (0xF4, 0x29B1, 0xCBF43926). <https://reveng.sourceforge.io/crc-catalogue/>
- **Regulation (EU) 2024/2847 — Cyber Resilience Act** — AB Siber Dayanıklılık Yasası: 10 Aralık 2024’te yürürlüğe giriş, 11 Aralık 2027 ana yükümlülük tarihi. <https://eur-lex.europa.eu/eli/reg/2024/2847/oj>
- **NASA — Apollo Guidance Computer (AGC) referansları** — AGC komut sistemi, 36 864 kelime sabit bellek, 2 048 kelime rasgele erişim belleği ve gerçek zamanlı yürütme. <https://www.nasa.gov/history/alsj/a11/a11.agc.html>
- **G. J. Myers (ed.), Advances in Computer Architecture / ARM1 dönemi** — ARM1 (1985) RISC tasarımı ve Acorn ARM Değerlendirme Sistemi. <https://www.computerhistory.org/collections/catalog/102630168>

## 2. Doğrulanan Sayısal Örnekler

Tüm formüller ve sabitler `scripts/verify-numbers.mjs` ile her derlemede denetlenir (93+ sayısal/veri kontrolü): saat ağacı (8 MHz / 4 × 180 / 2 = 180 MHz), PSC/ARR/CCR PWM (20 kHz, %30, 0,99 V), input capture (5,56 ns), encoder (500 CPR × 4 = 2000, 60 RPM), IWDG (5,00 s), ADC (805,66 µV/LSB, 1,20 µs, 833 ksps), RC süzgeç (1 591,5 Hz), DAC (1,6504 V), UART (USARTDIV 48,828 → BRR 0x30D → 115 236,9 baud, %0,032 hata), SPI (5,625 MHz), I²C (398 ns yükselme), CAN (18 tq × 111,11 ns = 2 µs → 500 kbit/s, %88,9 örnekleme), DMA (%4,7 CPU yükü), CRC-8/16/32 kontrol değerleri, RTOS kullanımı (%35; lab %68), enerji bütçesi (309,9 µA → 29,6 gün; 70,0 µA → 131,0 gün), PID adım hesabı, tamamlayıcı süzgeç (10,0316°), barometrik yükseklik (988,6 m), iki noktalı kalibrasyon (0,03045 °C/kod, −12,24 °C).

## 3. Gerçek Fotoğraflar — Wikimedia Commons Lisans ve Atıf Tablosu

Tüm fotoğraflar Wikimedia Commons API üzerinden indirildi, WebP’ye dönüştürüldü (≤ 180 KB) ve yalnızca Public Domain, CC0, CC BY veya CC BY-SA lisanslı dosyalardan seçildi. NC/ND lisanslı dosya kullanılmadı. Meta veriler `public/img/history/_downloads.json` dosyasındadır.

| # | Dosya | Konu (Commons başlığı) | Yazar | Lisans | Commons sayfası |
|---|---|---|---|---|---|
| 1 | `img/history/agc.webp` | Apollo Guidance Computer.jpg (The Apollo Guidance Computer solid state modules and backplane at the InfoAge museum.) | Autopilot | CC BY-SA 3.0 | [Apollo Guidance Computer.jpg](https://commons.wikimedia.org/wiki/File:Apollo_Guidance_Computer.jpg) |
| 2 | `img/history/arduino.webp` | Arduino Uno board.jpg (An Arduino Uno board) | JrawX | CC0 | [Arduino Uno board.jpg](https://commons.wikimedia.org/wiki/File:Arduino_Uno_board.jpg) |
| 3 | `img/history/arm1.webp` | Acorn-ARM-Evaluation-System.jpg (The ARM 1 CPU in an Acorn ARM Evaluation System) | Flibble When reusing photograph under CC licence please credit photograph to "Peter Howkins" | CC BY-SA 3.0 | [Acorn-ARM-Evaluation-System.jpg](https://commons.wikimedia.org/wiki/File:Acorn-ARM-Evaluation-System.jpg) |
| 4 | `img/history/avr.webp` | AVR-production-demo.jpg (This is the first Atmel AVR production demo board, with a production chip. LEDs demonstrat…) | Paul Rako | CC BY-SA 3.0 | [AVR-production-demo.jpg](https://commons.wikimedia.org/wiki/File:AVR-production-demo.jpg) |
| 5 | `img/history/breadboard.webp` | Breadboard.jpg (set up of the diagram with actual breadboard and resistors) | Toluaj | CC BY-SA 3.0 | [Breadboard.jpg](https://commons.wikimedia.org/wiki/File:Breadboard.jpg) |
| 6 | `img/history/drone.webp` | Quadcopter Bottom Removed.jpg (The bottom has been removed from the Quadcopter) | Ryan Decker | CC BY-SA 3.0 | [Quadcopter Bottom Removed.jpg](https://commons.wikimedia.org/wiki/File:Quadcopter_Bottom_Removed.jpg) |
| 7 | `img/history/esp32c3.webp` | ESP32-C3 RISC-V NodeMCU board.jpg (A RISC-V RV32 microcontroller based ESP32-C3-32S SoC on a board with a CH340, USB to Seria…) | Popolon | CC BY-SA 4.0 | [ESP32-C3 RISC-V NodeMCU board.jpg](https://commons.wikimedia.org/wiki/File:ESP32-C3_RISC-V_NodeMCU_board.jpg) |
| 8 | `img/history/intel4004.webp` | Intel C4004.jpg (A processor Intel C4004 with grey traces (no gray trace version).) | Thomas Nguyen | CC BY-SA 4.0 | [Intel C4004.jpg](https://commons.wikimedia.org/wiki/File:Intel_C4004.jpg) |
| 9 | `img/history/intel8051.webp` | 8051 microcontroller.jpg (a 40 pin IC chip produced by Intel Corporations.) | 2240338AashishRavi | CC BY-SA 4.0 | [8051 microcontroller.jpg](https://commons.wikimedia.org/wiki/File:8051_microcontroller.jpg) |
| 10 | `img/history/jtag.webp` | JTAG LOGIC ANALYZER.png (PC (JTAG) Logic analyzer) | Mhinner | Public domain | [JTAG LOGIC ANALYZER.png](https://commons.wikimedia.org/wiki/File:JTAG_LOGIC_ANALYZER.png) |
| 11 | `img/history/logic-analyzer.webp` | Tektronix LogicAnalyzer TLA5204.jpg (Tektronix Logic Analyzer TLA5204) | Vonvon | CC BY-SA 3.0 | [Tektronix LogicAnalyzer TLA5204.jpg](https://commons.wikimedia.org/wiki/File:Tektronix_LogicAnalyzer_TLA5204.jpg) |
| 12 | `img/history/nucleo.webp` | Embedded World 2016, STM Nucleo 401.jpg (Embedded World fair 2016 in Nuremberg - STM32 Nucleo F401 RET6 with ARM Cortex-M4) | Ordercrazy | CC0 | [Embedded World 2016, STM Nucleo 401.jpg](https://commons.wikimedia.org/wiki/File:Embedded_World_2016,_STM_Nucleo_401.jpg) |
| 13 | `img/history/oscilloscope.webp` | Modern Digital Oscilloscope.jpg (Picture of a modern digital oscilloscope displaying a FFT of a frequency shifting signal.) | Wilson Monse | CC BY-SA 4.0 | [Modern Digital Oscilloscope.jpg](https://commons.wikimedia.org/wiki/File:Modern_Digital_Oscilloscope.jpg) |
| 14 | `img/history/pic.webp` | Bico64 avec PICkit 2.jpg (Bico64 connecté avec un PICkit2) | Marc0NICOLE | CC BY-SA 3.0 | [Bico64 avec PICkit 2.jpg](https://commons.wikimedia.org/wiki/File:Bico64_avec_PICkit_2.jpg) |
| 15 | `img/history/riscv.webp` | SiFive HiFive1 (31575892674).png (SiFive HiFive1 RISC-V development board, supplied on loan by AB Open Limited.) | Gareth Halfacree from Bradford, UK | CC BY-SA 2.0 | [SiFive HiFive1 (31575892674).png](https://commons.wikimedia.org/wiki/File:SiFive_HiFive1_(31575892674).png) |
| 16 | `img/history/robot-arm.webp` | Comau robotics.jpg (comau robotics al fablab di Torino) | S211897polito | CC BY-SA 3.0 | [Comau robotics.jpg](https://commons.wikimedia.org/wiki/File:Comau_robotics.jpg) |
| 17 | `img/history/smartcard.webp` | SmartCardChip-2014.jpg (Chip (or chip carrier?) of a Credt Card, year of manufacturing 2014. Blanked out and inser…) | Rolf Süssbrich | CC BY-SA 4.0 | [SmartCardChip-2014.jpg](https://commons.wikimedia.org/wiki/File:SmartCardChip-2014.jpg) |
| 18 | `img/history/stm32f1.webp` | Core Learning Board module Arduino STM32 F103 C8T6.jpg (Arduino compatible development board nicknamed Blue Pill[1], based on a STMicroelectronics…) | Popolon | CC BY-SA 4.0 | [Core Learning Board module Arduino STM32 F103 C8T6.jpg](https://commons.wikimedia.org/wiki/File:Core_Learning_Board_module_Arduino_STM32_F103_C8T6.jpg) |
| 19 | `img/history/stm32f4.webp` | STM32F4 Discovery (9067299045).jpg (STM32F4 Discovery) | Teardown Central | CC BY-SA 2.0 | [STM32F4 Discovery (9067299045).jpg](https://commons.wikimedia.org/wiki/File:STM32F4_Discovery_(9067299045).jpg) |
| 20 | `img/history/z80.webp` | Zilog Z80.jpg (A very early production version of the Zilog Z80 microprocessor. The date code indicates i…) | Gennadiy Shvets | CC BY 2.5 | [Zilog Z80.jpg](https://commons.wikimedia.org/wiki/File:Zilog_Z80.jpg) |

> Not: Zaman çizelgesi ve sahne köşelerindeki kısa atıflar (ör. “Foto: Wikimedia Commons · CC BY-SA 4.0”) yukarıdaki tabloyla birebir eşleşir. Fotoğraflar tarihsel bağlamı göstermek için kullanılmıştır; sahnelerdeki teknik diyagramlar özgün canvas çizimleridir.
