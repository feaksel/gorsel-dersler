# Araştırma Notu 01 — Cortex-M4 / STM32F446RE Kayıtları ve Zamanlama Doğrulaması

Bu not, dersteki tüm register adreslerinin, bit alanlarının ve sayısal örneklerin bağımsız kaynaklara dayanan doğrulamasını özetler. Bağlayıcı kaynaklar: ARM DDI 0403 (ARMv7-M Architecture Reference Manual), ARM DDI 0439 (Cortex-M4 TRM), ST RM0390 (STM32F446xC/E Reference Manual), ST DS10693 (STM32F446 datasheet), UM1724 (Nucleo-64), PM0081 (Flash programming manual).

## 1. Bellek haritası ve başlangıç

- ARMv7-M mimari bellek haritası: Code 0x00000000–0x1FFFFFFF, SRAM 0x20000000–0x3FFFFFFF, Peripheral 0x40000000–0x5FFFFFFF, External RAM 0x60000000–0x9FFFFFFF, PPB/System 0xE0000000–0xE00FFFFF.
- STM32F446RE: 512 KB Flash 0x08000000–0x0807FFFF; 128 KB SRAM 0x20000000–0x2001FFFF (4 KB yedek SRAM 0x40024000 ayrıca).
- Vektör tablosu Flash başında: kelime 0 = başlangıç MSP = 0x20020000; kelime 1 = Reset_Handler adresi (örnek 0x080001A5 → Thumb bit 0 = 1).
- Örnek bağlama yerleşimi: vektör 256 B (0x08000000), .text+.rodata 12 480 B (0x08000100'den itibaren 0x080031C0'a kadar), .data LMA 320 B → `_sidata = 0x080031C0`, kopya sonu 0x08003300 (13 056 B). SRAM: `_sdata=0x20000000`, `_edata=0x20000140`, `_sbss=0x20000140`, `_ebss=0x20000880`, `_estack=0x20020000`. **Not:** İlk kontrolde sahnede `_sidata` yanlışlıkla 0x08003300 yazılmıştı; verify testi yakaladı, 0x080031C0 olarak düzeltildi.

## 2. RCC ve saat ağacı (RM0390 §6)

- RCC tabanı 0x40023800. `RCC_CR` 0x00 (HSION 0, HSIRDY 1, HSEON 16, HSERDY 17, PLLON 24, PLLRDY 25), `RCC_PLLCFGR` 0x04 (PLLM[5:0], PLLN[14:6], PLLP[17:16], PLLSRC 22, PLLQ[27:24]), `RCC_CFGR` 0x08 (SW[1:0], SWS[3:2], HPRE[7:4], PPRE1[12:10], PPRE2[15:13]), `RCC_AHB1ENR` 0x30, `RCC_APB1ENR` 0x40, `RCC_APB2ENR` 0x44.
- Reset: HSI 16 MHz → SYSCLK 16 MHz. HSE 8 MHz (Nucleo: 8 MHz kristal / MCO), LSE 32,768 kHz, LSI ~32 kHz.
- PLL: VCO girişi 1–2 MHz (önerilen 2 MHz), VCO çıkışı 100–432 MHz, PLLP ∈ {2,4,6,8}. Örnek: HSE 8 / M 4 = 2 MHz; × N 180 = 360 MHz; / P 2 = 180 MHz SYSCLK. 48 MHz USB gerekirse F446'daki ikinci PLL (PLLSAI) veya farklı M/N/P/Q konfigürasyonu kullanılır (360 MHz'in Q tamsayısıyla 48 MHz'e bölünememesi nedeniyle).
- HPRE=/1 → HCLK 180 MHz; PPRE1=/4 → PCLK1 45 MHz; PPRE2=/2 → PCLK2 90 MHz. Kural: APB prescaler > 1 iken o hattaki timer saati 2×PCLK → TIM2–7,12–14 = 90 MHz; TIM1,8–11 = 180 MHz.
- Flash wait-state: 2,7–3,6 V ve 150–180 MHz için 5 WS (RM0390 Tablo 5).
- SysTick: 180 MHz / 1000 − 1 = 179 999; `SysTick_LOAD` 0xE000E014, `VAL` 0xE000E018, `CTRL` 0xE000E010.

## 3. GPIO, EXTI, NVIC

- GPIOA 0x40020000: MODER 0x00, OTYPER 0x04, OSPEEDR 0x08, PUPDR 0x0C, IDR 0x10, ODR 0x14, BSRR 0x18, AFRL 0x20, AFRH 0x24. PA5: MODER bit [11:10], BS bit 5 = 0x20, BR bit 21 = 0x200000. Nucleo-F446RE LD2 = PA5, B1 = PC13 (aktif düşük).
- `GPIOA_MODER` örneği: PA5 alanı temizleme maskesi `~(0b11<<10)` → `&= 0xFFFFF3FF`; çıkış `|= 0x00000400`.
- SYSCFG 0x40013800; `SYSCFG_EXTICR1..4` 0x08, 0x0C, 0x10, 0x14. EXTI 0x40013C00: IMR 0x00, RTSR 0x08, FTSR 0x0C, PR 0x14 (yaz-1-temizle). PC13 → EXTICR4 alanı [23:20] = 0b0010; EXTI13; NVIC `EXTI15_10_IRQn = 40` → ISER1 bit 8.
- SCB 0xE000ED00: ICSR 0x04, VTOR 0x08, AIRCR 0x0C (VECTKEY 0x05FA üst 16 bit, PRIGROUP [10:8], SYSRESETREQ bit 2), SCR 0x10, CCR 0x14, SHPR 0x18, CFSR 0x28, HFSR 0x2C, MMFAR 0x34, BFAR 0x38.
- `__NVIC_PRIO_BITS = 4` (STM32F4); PRIGROUP 3→4+0, 4→3+1, 5→2+2, 6→1+3, 7→0+4 bit. Küçük değer yüksek öncelik. Aynı grup içindekiler birbirini kesmez.
- İstisna numaraları: 1 Reset, 2 NMI, 3 HardFault, 4 MemManage, 5 BusFault, 6 UsageFault, 11 SVCall, 12 DebugMon, 14 PendSV, 15 SysTick; IRQ0=16. Otomatik yığın çerçevesi 8 kelime (R0,R1,R2,R3,R12,LR,PC,xPSR); istisna girişi 12 çevrim (Flash bekleme durumları eklenir). 180 MHz'de 12 çevrim = 66,7 ns.

## 4. Zamanlayıcılar (RM0390 §18–20)

- TIM1 (APB2, 0x40010000) ve TIM2 (APB1, 0x40000000) ortak ofsetler: CR1 0x00, CR2 0x04, SMCR 0x08, DIER 0x0C, SR 0x10, CCMR1 0x18, CCMR2 0x1C, CCER 0x20, CNT 0x24, PSC 0x28, ARR 0x2C, CCR1 0x34, BDTR 0x44 (yalnız gelişmiş TIM1/8), EGR 0x14.
- PWM: f = f_TIM / ((PSC+1)(ARR+1)). 180 MHz, PSC=8, ARR=999 → 20 000 Hz; CCR=300 → duty 0,30; 3,3 V'ta ortalama 0,99 V; 24 V sürücüde 7,20 V. CCR>ARR → %100. OC1M=110 (PWM1), OC1PE=1, CC1E=1, ARPE=1. BDTR.DTG ölü zaman; MOE=1 olmadan ileri çıkışlar görünmez.
- Input capture: 1/180 MHz = 5,556 ns. Servo 50 Hz (20 ms), 1,5 ms darbe → %7,5 duty; PSC=179 (1 MHz) ile 20 000 / 1500 sayım. CC1S=01, IC1F süzgeç; PWM input kipte CCR1 periyot, CCR2 darbe.
- Encoder: SMCR ECE(0)=1, SMS[2:0]=011 (A+B her iki kenar, 4×). 500 CPR → 2000 sayı/tur; Δcount 20 / 10 ms = 2000 sayı/s = 1 tur/s = 60 RPM. 16 bit sayaç sarımı için `(int16_t)(yeni-eski)`.
- IWDG (0x40003000): KR 0x00 (0xCCCC başlat, 0xAAAA besle, 0x5555 yazma izni), PR 0x04 (bölücü: 000 /4 … 100 /64 … 110 /256), RLR 0x08 (12 bit), SR 0x0C. t = (RLR+1)×prescaler / f_LSI. 2499, /64, 32 kHz → 5,00 s.
- WWDG: pencere watchdog, erken/geç besleme hata.

## 5. ADC / DAC (RM0390 §13–14)

- ADC1 0x40012000: SR 0x00, CR1 0x04, CR2 0x08, SMPR1 0x0C, SMPR2 0x10, SQR1 0x2C, SQR2 0x30, SQR3 0x34, DR 0x4C. 12 bit, Vref 3,3 V → 4096 basamak, LSB = 3,3/4096 = 805,66 µV. Kod = Vin/Vref × 4095 → 1,65 V için 2047,5 ≈ 2048 (0x800).
- ADC saati PCLK2/4 = 22,5 MHz (maks 36 MHz). Dönüşüm = (örnekleme + 12) / f_ADC; 15 çevrim → 27/22,5 MHz = 1,20 µs → 833,3 ksps. 3 kanal tarama, TRGO tetikleme, DMA dairesel tampon; 256 örnek 10 kHz'de 25,6 ms; yarım tampon 4,267 ms (30 000 örnek/s ile); 200 µs işleme → %4,69 CPU.
- DAC 0x40007400: CR 0x00, DHR12R1 0x08, DOR1 0x2C (kanal 2: DHR12R2 0x14, DOR2 0x30). Vout = D/4095 × Vref; 2048 → 1,6504 V. RC: fc = 1/(2πRC) = 1 591,5 Hz (1 kΩ, 100 nF); 10 kHz bastırma ≈ −16,0 dB.

## 6. Haberleşme (RM0390 §27–30)

- USART1 0x40011000: SR 0x00, DR 0x04, BRR 0x08, CR1 0x0C. USARTDIV = f_PCLK/(16×baud) = 90 MHz/(16×115 200) = 48,828125 → mantissa 48, kesir 13 → BRR = 0x030D (781) → 115 236,88 baud, hata +%0,032. 8N1 = 10 bit/bayt → 11 520 B/s, 86,81 µs/bayt.
- SPI1 0x40013000: CR1 0x00, CR2 0x04, SR 0x08, DR 0x0C. BR[2:0]=011 → /16 → 5,625 MHz; 8 bit = 1,422 µs. CPOL/CPHA dört kip: 00 ilk yükselen, 01 ikinci düşen, 10 ilk düşen, 11 ikinci yükselen kenar.
- I²C1 0x40005400: CR1 0x00, CR2 0x04, OAR1 0x08, DR 0x10, SR1 0x14, SR2 0x18, CCR 0x1C, TRISE 0x20. 100 kHz standart kip, bit 10 µs, bayt+ACK 9 saat = 90 µs. Açık toplayıcı; t_r ≈ 0,8473·R·C = 0,8473×4,7 kΩ×100 pF = 398 ns. MPU-6050 7-bit adres 0x68: yaz 0xD0, oku 0xD1, WHO_AM_I 0x75 → 0x68.
- CAN1 0x40006400 (bxCAN): MCR 0x00, MSR 0x04, TSR 0x08, BTR 0x1C. Klasik çerçeve: SOF, 11-bit ID, RTR, IDE, r0, DLC, veri, CRC-15 (0x4599), ACK yuvası, EOF. 500 kbit/s → 2 µs/bit. APB1 45 MHz, BRP alanı 4 (÷5) → tq = 111,11 ns; 18 tq (SYNC 1 + BS1 15 + BS2 2) → 2 µs; TS1=14, TS2=1; örnekleme noktası 16/18 = %88,9. 0x122 < 0x123 → düşük ID hakemliği kazanır.

## 7. DMA, CRC, RTOS, enerji, kontrol

- DMA2 0x40026400: LISR 0x00, HISR 0x04, LIFCR 0x08, HIFCR 0x0C; S0CR 0x10, S0NDTR 0x14, S0PAR 0x18, S0M0AR 0x1C, S0M1AR 0x20, S0FCR 0x24 (her akış 0x18 bayt arayla). CR: EN bit 0, CIRC bit 8, PINC 9, MINC 10, PSIZE [14:13], MSIZE [12:11], DIR [7:6].
- CRC: GF(2)'de toplama XOR'dur. Kontrol değerleri: CRC-8 poly 0x07 init 0x00 → 0xF4; CRC-16/CCITT-FALSE poly 0x1021 init 0xFFFF → 0x29B1; CRC-32/ISO-HDLC poly 0x04C11DB7 init 0xFFFFFFFF refin/refout true xorout 0xFFFFFFFF → 0xCBF43926 (RevEng kataloğu).
- Flash: KEYR 0x40023C04 (0x45670123, 0xCDEF89AB), CR 0x40023C10 (PG 0, SER 1, PSIZE [9:8], STRT 16), SR 0x40023C0C (BSY 16). 8 sektör: 0–3 16 KB, 4 64 KB, 5–7 128 KB. Bootloader 32 KB (S0–S1) → uygulama 0x08008000; `SCB_VTOR` 0xE000ED08. Uygulama atlama: MSP = *(uint32_t*)0x08008000, PC = *(uint32_t*)0x08008004, tüm kesmeler kapalı.
- FreeRTOS: tick 1000 Hz; bağlam değişimi PendSV (14, en düşük öncelik); zamanlayıcı SysTick; PRIO bits 4. Oran monotonik sınır n=3 → 0,7798; örnek U = 0,4/2 + 0,6/4 + 1,5/10 = 0,50; lab U = 0,08+0,30+0,30 = 0,68. Priority inheritance: mutex sahibi L, bekleyen H'nin önceliğine yükselir. Mars Pathfinder 1997 (VxWorks) klasik örneği.
- Enerji: I_ort = Σ I_i t_i / T. 10 µA×9,9 s + 30 mA×0,1 s / 10 s = 309,9 µA → 220 mAh / 0,3099 mA = 709,9 h = 29,6 gün. 0,05 s aktif → 159,95 µA (57,3 gün); 0,02 s aktif → 69,98 µA (131,0 gün).
- Kontrol: ayrık PID u[k] = Kp e + Ki Σe Δt + Kd (e−e_prev)/Δt. k=0: 4,00%; k=1: 1,76+3,76−2,40 = 3,12%; k=2: 5,28%. Tamamlayıcı süzgeç: θ = 0,98(10,02)+0,02(10,6) = 10,0316°; τ ≈ Δt/(1−α) = 50 ms @ 1 kHz. Barometrik: h = 44330(1−(p/p0)^(1/5,255)); 900 hPa → 988,6 m. İki noktalı kalibrasyon: k = 100/(3686−402) = 0,03045 °C/kod, b = −12,24 °C.
- CRA: Regulation (EU) 2024/2847, 10 Aralık 2024'te yürürlüğe girdi; ana yükümlülükler 11 Aralık 2027'de uygulanır (madde 71 — yürürlük ve uygulama takvimi).
