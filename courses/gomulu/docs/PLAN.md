# PLAN — Sıfırdan Gömülüye: Kayıttan RTOS'a

**Slug:** `gomulu` · **Hub sırası:** 11 · **İz:** `dijital` · **İkon:** `cpu`
**Renkler:** accent `#ff7d9c` (pembe), accent2 `#ffb347` (amber), grad `["#ffb3c6", "#f26085"]`
**Ses:** `yazgi-tts-1` (`male-01`, Türkçe nöral erkek ses, 96 kbps mono MP3, -16 LUFS yayın mastering'i)

## 1. Amaç ve hedef kitle

Elektrik-elektronik, bilgisayar ve mekatronik mühendisliği öğrencileri ile gömülü sisteme geçmek isteyen yazılım/geliştiriciler için **sıfırdan ileri seviyeye Türkçe, sesli, animasyonlu ve etkileşimli** bir gömülü sistemler ansiklopedisi. Ders, bir STM32F446RE (ARM Cortex-M4F, 180 MHz, 512 KB Flash, 128 KB SRAM) üzerinden "karta enerji verildiği an"dan başlayıp kayıt seviyesi GPIO, kesmeler, zamanlayıcılar, haberleşme, DMA, FreeRTOS, bootloader, güvenli OTA, enerji bütçesi ve gerçek zamanlı motor/İHA kontrolüne kadar uçtan uca bağlar.

**Öğrenme çıktıları**
1. Cortex-M mimarisini, bellek haritasını, vektör tablosunu, startup ve linker akışını okumak ve açıklamak.
2. Gerçek STM32F446RE register adresleriyle GPIO, saat ağacı, NVIC/EXTI, zamanlayıcı-PWM-capture-encoder, ADC/DAC programlarken hesabı yapmak.
3. UART, SPI, I²C, CAN çerçevelerini çizip çözümlemek ve çerçeve süresi/hata davranışını hesaplamak.
4. DMA, dairesel tampon, CRC-8/16/32 ve SWD/RTT/DWT hata ayıklama tekniklerini uygulamak.
5. FreeRTOS görevlerini, kuyrukları, mutex'leri, öncelik devrini ve gerçek zamanlı zamanlama bütçesini kurmak.
6. Kendi protokolünü tasarlamak, bootloader, A/B yükseltme, güvenli önyükleme, enerji bütçesi ve üretim testini planlamak.
7. Kapalı çevrim PID, tamamlayıcı süzgeç, kalibrasyon ve uçuş kontrolcüsü döngü bütçesini hesaplamak.

## 2. Bölüm Haritası (13 bölüm · 55 sahne)

| # | Bölüm | Sahneler | Lab | Ana odak |
|---|---|---|---|---|
| 00 | Gömülü Sistem Nedir? | 3 | — | Enerji verildiği an, MCU vs PC/MPU, gömülü dünyanın haritası, gerçek zaman kavramı |
| 01 | Cortex-M Mimarisi | 4 | — | ARMv7-M, R0–R15/özel kayıtlar, 4 GB bellek haritası, bus matrisi, exception modeli, Thumb-2 |
| 02 | İlk Program: Startup, Linker, Kayıtlar | 5 | **Kayıt Seviyesi GPIO & Blink** | Araç zinciri, vektör tablosu, linker script, RCC/GPIO kayıtları, BSRR ile blink |
| 03 | Saat Ağacı ve Güç | 4 | — | HSE/HSI/PLL, prescaler'lar ve zamanlayıcı ×2 kuralı, Sleep/Stop/Standby, RTC ve VBAT yedek alanı |
| 04 | Kesmeler ve Olaylar | 4 | **Kesme Önceliği & NVIC** | Polling vs kesme, öncelik gruplama/preemption, EXTI ve PC13, ISR kuralları ve gecikme |
| 05 | Zamanlayıcılar: PWM, Capture, Encoder | 5 | **Zamanlayıcı & PWM Motor** | PSC/CNT/ARR/CCR, PWM ve ölü zaman, input capture, encoder 4×, IWDG/WWDG |
| 06 | ADC/DAC ve Analog Arayüz | 4 | — | SAR ADC, tarama+DMA, sample time, DAC + RC sinüs, sinyal zinciri ve filtre |
| 07 | Haberleşme: UART, SPI, I²C, CAN | 5 | **UART/SPI/I²C Protokol Çözücü** | Çerçeve, baud/BRR, CPOL/CPHA, adres/ACK, bit hakemliği ve bit zamanlama, protokol seçimi |
| 08 | DMA, Bellek ve Hata Ayıklama | 4 | **Ring Buffer & CRC** | DMA akışı, SPSC ring buffer, CRC-8/16/32, SWD/RTT/DWT ve HardFault analizi |
| 09 | Gerçek Zamanlılık ve RTOS | 5 | **RTOS Görev Zamanlayıcı** | Deadline/U = ΣC/T, görev durumları ve PendSV, kuyruk/semafor/mutex, priority inversion, proje mimarisi |
| 10 | Protokol Tasarımı ve Bootloader | 4 | — | Çerçeveleme, FSM ayrıştırıcı, Flash bootloader, A/B imzalı yükseltme ve geri alma |
| 11 | Düşük Güç, Güvenlik ve Ürünleşme | 4 | — | Enerji bütçesi, güvenli önyükleme/RDP, üretim testi ve kalibrasyon, OTA ve CRA uyumu |
| 12 | Saha: Motor, Sensör, Kontrol | 4 | — | Kapalı çevrim, ayrık PID/anti-windup, tamamlayıcı süzgeç ve kalibrasyon, İHA uçuş kontrolcüsü |

## 3. Laboratuvarlar (6 interaktif simülasyon)

| # | Lab | Bölüm | Gerçek hesaplama / simülasyon |
|---|---|---|---|
| 01 | Kayıt Seviyesi GPIO & Blink | 02 | RCC_AHB1ENR kapısı kapalıyken yazma yok sayılır; MODER=01 çıkış; BSRR atomik SET/RESET; ODR RMW riski; HSI 16 MHz gecikme → frekans |
| 02 | Kesme Önceliği & NVIC | 04 | 4 bit öncelik + PRIGROUP (3–7) ile preemption/alt öncelik; ISPR pending kuyruğu; ISR 3/5/4 µs; preemption sayacı ve gecikme ölçümü |
| 03 | Zamanlayıcı & PWM Motor | 05 | f = 180 MHz / ((PSC+1)(ARR+1)); duty = CCR/(ARR+1); V_ort = D×24 V; motor birinci mertebe hız modeli; enkoder 2000 sayı/tur; akım modeli |
| 04 | UART/SPI/I²C Protokol Çözücü | 07 | UART 8N1 bit hücreleri + BRR/USARTDIV hesabı; SPI 4 kip CPOL/CPHA örnekleme + 5,625 MHz; I²C START/ACK/NACK, 0x68 WHO_AM_I (0x75→0x68), hata enjeksiyonu |
| 05 | RTOS Görev Zamanlayıcı | 09 | H/M/L periyodik görevler, mutex sahipliği, öncelik devri açık/kapalı Gantt simülasyonu; maksimum bekleme ve işlemci kullanımı |
| 06 | Ring Buffer & CRC | 08 | Gerçek üretici/tüketici bayt akışı, kapasite 16–128, taşma sayacı; CRC-8/0x07, CRC-16-CCITT-FALSE, CRC-32-ISO-HDLC hesaplama ve bozulan paketi reddetme |

## 4. Görsel ve Fotoğraf Planı

- **60 değil, 55 sahnenin tamamı** özgün canvas kompozisyonlarıdır: register diyagramları (`registerBox` + `bitsRow`), çip/kart, osiloskop, Gantt, FSM, hata ayıklama, motor/enkoder, enerji profili vb. Her sahnede sürekli hareket (akan paket, tarama, sayaç, dalga, dönen motor) vardır.
- **Gerçek fotoğraflar:** Wikimedia Commons'tan **20 fotoğraf** (PD/CC0/CC BY/CC BY-SA; ≤ 180 KB WebP). 15 fotoğraf tarihçede, 11 fotoğraf sahnelerde kullanılır:
  - ch00: breadboard, agc, robot-arm · ch01: arm1 · ch02: stm32f1, nucleo · ch07: logic-analyzer · ch08: jtag · ch09: robot-arm · ch10: — · ch11: smartcard, nucleo, esp32c3 · ch12: drone (2 sahne)
  - Tarihçe (16 durak): agc, intel4004, z80, intel8051, arm1, pic, avr, nucleo, arduino, stm32f1, stm32f4, esp32c3, riscv, breadboard, robot-arm (+ 2 metin durağı 2024 CRA ve 2026).
- **Ansiklopedi:** 13 bölüm KaTeX'li derinleşme (~104 bin karakter, her bölümde ≥3 çözümlü örnek, sık hata ve saha notu kutuları), 26 açıklamalı soru, 197 terimlik sözlük, 16 duraklı görselli tarihçe ve ek **Register & Komut Föyü** sekmesi (gerçek STM32F446RE adresleri + Thumb-2 komut özeti).

## 5. Ses Üretim Planı

1. `npm run audio:extract` → `script/narration.json` (55 sahne, 5 706 kelime).
2. `generate_audio.py`: `yazgi-tts-1` (`male-01`), `GOMULU_PRONUNCIATIONS` ile register ve kısaltma okunuşları; ffmpeg yayın mastering zinciri; `faster-whisper` (`small`) kelime zamanlamaları.
3. Üretim **global kilit** altında: `node ../../scripts/tts-lock.mjs "<python>" scripts/generate_audio.py --force`. Kilit doluysa sırayla beklenir; `--force-unlock` yalnızca gerçek bayat kilitte kullanılır.
4. Çıktı: `public/audio/chXX-sY.mp3` + `public/audio/manifest.json`. Toplam süre hedefi ~45–47 dk; 40–55 dk kabul aralığı.

## 6. Kalite Kapıları

| Kapı | Koşul |
|---|---|
| `npm run verify` | 40+ sayısal/veri kontrolü + metin korumaları (bu derste 90+ sayısal/veri + 10 koruma) |
| `npm test` | ≥ 50 Playwright kontrolü (bu derste 90+), sıfır konsol hatası, mobil/tablet taşma yok, altyazı sahne üstüne binmez |
| `npm run build` | Temiz üretim derlemesi, tüm varlıklar göreli |
| `npm run qa:shots -- --all --mobile` | Kapak, 55 sahne %62, UI çekmeceleri, 6 lab, mobil/tablet kareleri → `docs/qa/` |
| Görsel rötüş | En az 2 tur: kontak sayfaları gözle incelenir, bulgular `docs/QA-RAPORU.md`'ye (bulgu → düzeltme → doğrulama) işlenir |
| Kök derleme | `node scripts/build-site.mjs --only=gomulu --skip-install` (alt yol `/courses/gomulu/`) |
| CI & PR | `gh pr create`, CI yeşilini bekle, `gh pr merge --squash --delete-branch` |

## 7. Riskler ve Önlemler

- **Register/sayı doğruluğu:** Tüm sabitler RM0390/DS10693/DDI0403 referanslarına dayanır; `verify-numbers.mjs` her çalıştırmada hesapları ve yasaklı hatalı ifadeleri denetler. `_sidata` adresi ilk kontrolde yakalandı (0x08003300 → 0x080031C0) ve düzeltildi.
- **TTS kuyruğu / süre:** Aynı makinede çok sayıda thread GPU kilidini paylaşır; kilit doluysa beklenir. Toplam süre manifestten doğrulanır; hedef aralığın dışına çıkılırsa `course.json` gerçek değerlerle güncellenir.
- **Görsel taşma:** Canvas 1600×900 dünyasında güvenli alan (y ≤ 760) kullanılır; kontak sayfaları ve hedefli kare büyütmeleriyle taşma/çakışmalar ayıklanır. `ctx.save/restore` dengesizliği ch05-s3'te yakalanıp düzeltildi (alt kayıtlar ekran dışına kayıyordu).
- **Mobil okunabilirlik:** Dikey ekranlarda kapak animasyonu başlığı bastırmasın diye `.cover::before` koyu degradeli perde eklendi; altyazılar `@media` ile videonun altına alınır.
- **Sabit port / açık süreç:** QA ve smoke betikleri `net.createServer().listen(0)` ile boş port bulur, preview'ı kendisi başlatır ve `finally`/kapanışta süreci öldürür.

## 8. Durum

- [x] İçerik: 13 bölüm, 55 sahne anlatımı, 26 soru, 197 terim, 104 KB KaTeX derinleşmesi, 16 duraklı tarihçe, Föy
- [x] 55 sahne + kapak canvas çizimi, 6 laboratuvar, responsive "gece laboratuvarı" arayüzü
- [x] 20 Wikimedia Commons fotoğrafı + lisans/atıf tablosu
- [x] Rötüş turu 1 (kontak sayfaları + hedefli düzeltmeler), rötüş turu 2 (yeniden çekim + mobil/tablet + RTOS lab düzeltmesi)
- [x] Ses üretimi (global kilit altında): 55/55 MP3 + manifest, **2 800,8 sn = 46:41**, `yazgi:male-01`; `course.json` (audioSec 2801, 13 bölüm / 55 sahne / 6 lab / 26 soru / 197 terim); `hub/cover.webp` 1200×675, 50 KB
- [x] `npm run verify`: 96/96 sayısal/veri + 10/10 metin koruması · `npm test`: 119/119 smoke · `npm run build` ✅ · kök `build-site --only=gomulu`: `_site/courses/gomulu/` (55 MP3 + manifest) ✅
- [x] Görsel QA: 55 sahne + kapak + UI + 6 lab + 6 mobil/tablet karesi, 0 konsol hatası; `docs/QA-RAPORU.md` dolduruldu
- [ ] Commit, push, PR, yeşil CI, squash merge
