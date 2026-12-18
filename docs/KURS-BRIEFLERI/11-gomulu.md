# 11 · Sıfırdan Gömülüye — Kayıttan RTOS'a

> **Klasör / id:** `courses/gomulu` · **Sıra:** 11 · **İz:** `dijital` · **İkon:** `cpu`
> **Renkler:** accent `#ff7d9c`, accent2 `#ffb347`, grad `["#ffb3c6", "#f26085"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 55 sahne · ~46 dk anlatım · 6 lab · 26 soru · ~150 terim · 16 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `GÖMÜLÜYE` · `name`: `Sıfırdan Gömülüye` · `short`: `Gömülüye`
- `fullTitle`: `Sıfırdan Gömülüye — Kayıttan RTOS'a` · `category`: `Gömülü Sistemler`
- `kicker`: `KAYITTAN RTOS'A · ARM CORTEX-M VE GÖMÜLÜ YAZILIM`
- `desc`: "Kartı enerji verdiğin an başlayan hikâye: startup, linker, kayıt seviyesi GPIO, kesmeler, zamanlayıcılar, DMA, UART/SPI/I²C/CAN, FreeRTOS ve saha. Küçük bir mikrodenetleyiciyi gerçekten anlayarak programla."
- `blurb`: "Kayıttan RTOS'a: Cortex-M, startup/linker, GPIO, kesmeler, DMA, protokoller ve gerçek zamanlı görevler."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "gomulu embedded stm32 cortex-m mikrodenetleyici register gpio kesme nvic zamanlayici pwm adc uart spi i2c can dma rtos freertos"

## Bölüm Haritası (13 bölüm · 55 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Gömülü Sistem Nedir? | 3 | — | Mikrodenetleyici vs CPU, gerçek zaman, gömülü dünyanın haritası |
| 01 | Cortex-M Mimarisi | 4 | — | Register'lar, bellek haritası, Thumb-2, exception model, NVIC |
| 02 | İlk Program: Startup, Linker, Kayıtlar | 5 | Kayıt Seviyesi GPIO & Blink | Vektör tablosu, linker script, RCC, GPIO register'ları |
| 03 | Saat Ağacı ve Güç | 4 | — | HSE/HSI/PLL, prescaler, sleep/stop, RTC |
| 04 | Kesmeler ve Olaylar | 4 | Kesme Önceliği & NVIC | NVIC öncelik, EXTI, ISR kuralları, gecikme |
| 05 | Zamanlayıcılar: PWM, Capture, Encoder | 5 | Zamanlayıcı & PWM Motor | Timer, PWM, input capture, encoder modu, watchdog |
| 06 | ADC/DAC ve Analog Arayüz | 4 | — | ADC, örnekleme, DMA ile okuma, DAC, filtre |
| 07 | Haberleşme: UART, SPI, I²C, CAN | 5 | UART/SPI/I²C Protokol Çözücü | Çerçeve, saat, adresleme, hata, protokol seçimi |
| 08 | DMA, Bellek ve Hata Ayıklama | 4 | Ring Buffer & CRC | DMA, ring buffer, stack/heap, SWD, logic analyzer |
| 09 | Gerçek Zamanlılık ve RTOS | 5 | RTOS Görev Zamanlayıcı | Görev, öncelik, zamanlama, kuyruk/mutex, priority inversion |
| 10 | Protokol Tasarımı ve Bootloader | 4 | — | Çerçeveleme, CRC, durum makinesi, bootloader |
| 11 | Düşük Güç, Güvenlik ve Ürünleşme | 4 | — | Uyku modları, OTA, güvenli önyükleme, üretim testi |
| 12 | Saha: Motor, Sensör, Kontrol | 4 | — | PWM motor, PID, encoder, gerçek proje |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 55 sahne.

## 6 Laboratuvar
1. **Kayıt Seviyesi GPIO & Blink** — RCC/GPIO register bitlerini tıkla; MODER/ODR/BSRR etkisi, LED ve pin sinyali.
2. **Kesme Önceliği & NVIC** — birden fazla kesme üret; öncelik/alt öncelik, preemption, gecikme ve kuyruğu gör.
3. **Zamanlayıcı & PWM Motor** — PSC/ARR/CCR değerleriyle frekans ve duty; motor hızı, geri besleme.
4. **UART/SPI/I²C Protokol Çözücü** — mantık analizörü tarzı iz; çerçeve, saat kutupları, ACK/NACK, hata enjeksiyonu.
5. **RTOS Görev Zamanlayıcı** — görevler, öncelikler, süreler; zaman çizelgesi (Gantt), kuyruk ve mutex ile öncelik devri.
6. **Ring Buffer & CRC** — kesme + ana döngü arasında bayt akışı; taşma, CRC-8/16/32 hesabı ve paket doğrulama.

## Gerçek Fotoğraflar ve Tarihçe (≥ 16)
Wikimedia Commons adayları: Intel 4004, Zilog Z80, ARM1 çipi, STM32F4 Discovery / Nucleo kartı, Apollo Guidance Computer, mikrodenetleyici die fotoğrafı, mantık analizörü, SWD/JTAG hata ayıklayıcı, breadboard + MCU, osiloskop, seri terminal ekranı, ilk tek çipli mikroişlemci (4004), PIC/AVR kartları, akıllı kart, endüstriyel robot kolu, insansız hava aracı kartı.
- Tarihçe 16 durak: 4004 (1971) → 8051 (1980) → PIC/AVR → ARM (1985) → Cortex-M (2004) → Arduino çağı → STM32/Endüstri 4.0 → RISC-V.
- Sahnelerde fotoğraf: 00, 01, 02, 07, 09, 12 bölümlerinde (≥ 7 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 62 bin karakter; çözümlü örnekler (saat ağacı hesabı, timer frekansı, ADC örnekleme, RTOS zamanlama, CRC).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 16 durak.
- **Ek sekme önerisi:** "Register & Komut Föyü" (GPIO, RCC, NVIC, UART register özetleri; SVC/SCPI değil).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Cortex-M mimarisini, bellek haritasını ve startup/linker akışını kavramak"
  2. "Kayıt seviyesinde GPIO, saat ağacı, kesme ve zamanlayıcı programlamak"
  3. "ADC/DAC, DMA ve UART/SPI/I²C/CAN protokollerini gerçek çerçevelerle kullanmak"
  4. "Ring buffer, CRC, bootloader ve güvenli önyükleme gibi ürün tekniklerini uygulamak"
  5. "FreeRTOS görevleri, kuyruklar, mutex'ler ve gerçek zamanlı zamanlamayı yönetmek"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (16 duraklı, görselli) · Anlatım (~46 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 16 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 55, "audioSec": 2760, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Register diyagramları gerçek Cortex-M/STM32 register adlarıyla çizilmeli; bit alanları tıklanabilir/animasyonlu olmalı.
- Lablar tarayıcıda simülasyon; gerçek donanım gerekmez, ama gerçek register adları ve protokol zamanlamaları kullanılmalı.
- "printf ile debug" alışkanlığı yerine SWD/RTT/izleyici vurgusu yapılmalı.
