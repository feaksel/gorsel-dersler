# QA RAPORU — Sıfırdan Gömülüye

**Tarih:** 18 Aralık 2026 · **Ortam:** Windows 11 (win32), Node.js v24.14.1, npm 11.13.0, Python 3.12.10, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4, NVIDIA RTX 2060 (CUDA TTS)
**Kapsam:** 13 bölüm / 55 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Tarihçe / Föy), 6 laboratuvar, bölüm sonu ve final kartları, üretim derlemesi ve kök site derlemesi.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|------|-------|-------|
| Görsel QA — 55 sahne (`%62` anı) | ✅ 55/55 render, **0 konsol hatası** | `docs/qa/ch00-s1.png` … `ch12-s4.png`, kontak sayfaları `docs/qa/_sheet-ch00.jpg` … `_sheet-ch12.jpg` |
| Kapak + UI ekran görüntüleri | ✅ 9/9 | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png`, `ui-ency-foy.png` (`_sheet-ui.jpg`) |
| Laboratuvar görüntüleri | ✅ 6/6 | `lab-gpio.png`, `lab-nvic.png`, `lab-timer.png`, `lab-proto.png`, `lab-rtos.png`, `lab-ringcrc.png` (`_sheet-labs.jpg`) |
| Mobil / tablet | ✅ 6/6 görüntü + smoke yerleşim ölçümleri | `mobile-cover.png`, `mobile-cinema.png`, `mobile-sidebar.png`, `mobile-lab.png`, `tablet-cover.png`, `tablet-cinema.png` (`_sheet-mobile.jpg`) |
| Smoke testleri (`npm test`) | ✅ **119/119** — `dist/` önizlemesi (boş port, dinamik) | `tests/smoke.mjs` |
| Sayısal doğrulama (`npm run verify`) | ✅ **96/96** sayısal/veri kontrolü + **10/10** metin koruması | `scripts/verify-numbers.mjs` |
| Hareket & `ctx.save/restore` denetimi | ✅ 55/55 sahnede hareket, 0 denge sızıntısı, 6/6 lab hareketli, 0 konsol hatası | `scripts/motion-check.mjs` |
| Üretim derlemesi (`npm run build`) | ✅ başarılı; JS 847,04 kB (gzip 279,93 kB), CSS 84,40 kB (gzip 23,02 kB), `dist/` 36,28 MB / 153 dosya | `dist/` |
| Kök site derlemesi (`build-site.mjs --only=gomulu --skip-install`) | ✅ `/courses/gomulu/` alt yolu, 55 MP3 + manifest kopyalandı, `courses.generated.js` içinde `gomulu` kaydı (id `gomulu`, `url: "courses/gomulu/"`, kapak `assets/covers/gomulu.webp`); `_site/` 37,1 MB | `_site/courses/gomulu/`, `_site/courses.generated.js` |
| Ses üretimi | ✅ 55/55 sahne, 55 MP3, **2 800,8 sn = 46:41**, `yazgi-tts-1` (`male-01`), kelime zamanlamalı manifest | `public/audio/manifest.json` |
| Konsol hataları | ✅ sıfır (QA, smoke ve hareket denetimi boyunca) | `docs/qa/console-errors.log` oluşmadı |

> Vite'ın ">500 kB chunk" uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri, KaTeX ve 197 terimlik sözlük birlikte yükleniyor; ilk yükleme yerel olduğundan gecikme yaratmıyor. Font/SFX yolları göreli (`assetUrl`) çalışıyor.

### Ortam / komutlar

```bash
npm run build                               # dist/
npm run verify                              # 96 sayısal/veri + 10 metin koruması
npm test                                    # 119 Playwright smoke testi (dinamik boş port, dist önizlemesi)
npm run qa:shots -- --all --ui --labs --mobile   # 55 sahne + kapak + UI + 6 lab + mobil/tablet → docs/qa/
node scripts/motion-check.mjs               # 55 sahne hareket + ctx dengesi + 6 lab
node ../../scripts/build-site.mjs --only=gomulu --skip-install
```

QA, smoke ve hareket betikleri **sabit port kullanmaz**: `net.createServer().listen(0)` ile boş port bulunur, `vite preview --host 127.0.0.1 --port <port> --strictPort` başlatılır, iş bitiminde `finally`/kapanışta süreç öldürülür. Aynı makinede paralel çalışan diğer ders thread'leriyle çakışma yaşanmadı.

## 2. Smoke Testi Kapsamı (119 kontrol)

1. **Veri bütünlüğü & kapak (11):** 13 bölüm, 55 sahne, 55 manifest kaydı, toplam anlatım 2 800,8 sn (`46:41`, 40–55 dk aralığında), her bölümde 2 quiz (toplam 26), her bölümde >4 500 karakter KaTeX derinleşmesi, 6 laboratuvar bölümü, Föy bölümleri, açılışta kapak, kapak başlığı “SIFIRDAN GÖMÜLÜYE”.
2. **Başlat / oynat / duraklat (6):** kapaktan başlatma, otomatik oynatma, `#btn-play`, `Space`, sinema görünürlüğü.
3. **Sahne gezinme (4):** ileri/geri düğmeleri, `Shift+→` / `Shift+←`.
4. **Zaman çizelgesi (2):** segmente tıklayınca ilgili sahneye atlama ve tıklanan orana yakın zaman.
5. **Konsol & kısayollar (14):** hız döngüsü, CC, `C`, `M`, `S`; altyazı kelimelerinin dolu ve görünür olması; `B`, `D`, `L`, `Esc`; odaklı düğmede `Space`'in global oynatmayı değil düğmenin kendi işini tetiklemesi.
6. **Ansiklopedi (19):** KaTeX'li derinleşme, 2 soruluk mini test, doğru cevaplarla **2/2** skor, açıklamalar, doğru seçenek işaretleri, `localStorage` (`gorsel-dersler-gomulu-v1`) kaydı, 197 terimlik sözlük + arama ("Cortex", "ivmeölçer"), 16 duraklı tarihçe + 15 fotoğraf + görselin metin sütununa taşmadığı yerleşim kontrolü, **Föy** sekmesi (gerçek register adları: `RCC_AHB1ENR`, `GPIOA_MODER`, `GPIOA_BSRR`, `NVIC_IPR`, `SCB_AIRCR`, `TIMx_ARR`, `USART1_BRR`, `DMA1_SxCR`, `IWDG_RLR`, `SCB_VTOR`, `FLASH_KEYR`, `PWR_CR`), `Esc` ile kapatma.
7. **Bölümler çekmecesi (3):** 13 kart, karta tıklayınca bölümü açma + çekmeceyi kapatma, aktif bölüm güncellemesi.
8. **6 laboratuvar (42):** her lab için açılış + canvas + kontrol sayısı, gezinmede aktiflik, slider/segment etkileşimi, kapanış; lab gezinme çubuğuyla lab değiştirme, başlık güncellemesi, "İlgili bölümü aç" ile Bölüm 08'e geçiş ve Kapat düğmesi; ayrıca:
   - **GPIO:** `GPIOAEN` + `MODER=01` + `BSRR SET` → PA5 3,3 V / LED yanıyor, `BSRR RESET` → sönük (2 kontrol).
   - **NVIC:** B→A→C dizisinde preemption, gecikme ölçümü (µs), `PRIGROUP=5` × `EXTI0` önceliği `1/0` (2 kontrol).
   - **Timer:** PSC=8, ARR=999, CCR=300 → `20,00 kHz`, `%30,00`, `7,20 V`; PSC değişince frekans güncellenir (2 kontrol).
   - **Protokol:** SPI TX `0xA5` → RX `0x3C`; SPI köle kipi uyuşmazlığı hata; I²C `WHO_AM_I (0x75)` → `0x68`; yanlış adres `0x69` → `NACK` (4 kontrol).
   - **RTOS:** işlemci kullanımı `%68`; öncelik devri kapatılınca H bekleme maksimumu artar (inversion) (2 kontrol).
   - **Ring & CRC:** "123456789" → `0xF4` / `0x29B1` / `0xCBF43926` ve `GEÇERLİ`; bozulmuş çerçeve `GEÇERSİZ` (2 kontrol).
9. **Bölüm sonu kartı (4):** bitişte kart, "Sıradaki durak" metni, "Sonraki Bölüm" ile ilerleme, kartın gizlenmesi.
10. **Final kartı & devam (5):** Bölüm 12 sonunda "YOLCULUK TAMAMLANDI", yeniden başlat, kapağa dönüş, yenileme sonrası "Kaldığınız yerden devam et" ve kaldığı bölüm/sahneye dönüş.
11. **Mobil ve tablet yerleşimi (8):** 390×844 dikey, 844×390 yatay, 768×1024 tablet: sinema yatay taşma yok, altyazı videonun üstüne binmez (6); mobil kapak taşmaz ve başlık görünür; Bölümler çekmecesi ve laboratuvar ekrana sığar (2).
12. **Konsol / sayfa hataları (1):** test boyunca 0 hata.

## 3. Doğruluk Rötüşu (verify — 96/96 + 10/10)

`npm run verify` her biri kaynak dosyadan hesaplanan 96 sayısal/veri kontrolü yapar: STM32F446 saat ağacı (HSE 8 MHz → PLLM /4 → 2 MHz → ×180 → 360 MHz → /2 → 180 MHz; HCLK 180; PCLK1 45; PCLK2 90; TIM2–7 90; TIM1/8 180), SysTick reload 179 999, MSP 0x20020000, GPIO MODER/BSRR bit maskeleri, Flash/SRAM linker sembolleri (`_sidata 0x080031C0`, `_edata 0x08000520`, uygulama başlangıcı `0x08008000`), RTC PREDIV (128×256 = 32 768), PWM (20 kHz, %30, 0,99 V), input capture (5,5556 ns), servo (20 ms / 1,5 ms), enkoder (2 000 sayı/tur, 60 RPM), IWDG (5 s), ADC (LSB 805,66 µV, 22,5 MHz, 1,2 µs, 833,33 ksps), RC süzgeci (1591,55 Hz; −16,07 dB @10 kHz), DAC (1,6504 V; 256× → +4 bit), USARTDIV (48,828125 → BRR 781 = 0x30D → 115 236,88 baud, %0,032 hata), 8N1 (86,806 µs / 11 520 bayt/s), SPI SCK (5,625 MHz / 1,4222 µs), I²C yükselme (398,2 ns), CAN tq (111,11 ns, 18 tq @ 500 kbit/s), CRC-32 (0xCBF43926), ring tampon boyutları, pil ömrü (710 saat), tamamlayıcı süzgeç α = 0,98, tarihçedeki 16 durak / 15 fotoğraf ve 20 arşiv fotoğrafının ≤180 KB + lisans koşulu, 104 200 karakter KaTeX derinleşmesi, 5 706 kelime anlatım ve sahne başına 70–140 kelime, Föy'de gerçek register adları.

### İçerik / kod bulguları → düzeltme → doğrulama

| # | Bulgu | Düzeltme | Doğrulama |
|---|-------|----------|-----------|
| 1 | **`_sidata` yanlıştı:** linker anlatımında `.data` kopya başlangıcı `0x08003300` yazıyordu; oysa vektör tablosu 256 B (`0x100`) + `.data` 12 480 B (`0x30C0`) → `_sidata = 0x080031C0`, `_edata` (Flash `.data` sonu) `0x08003300` | `src/data/chapters/ch02.js` ve ilgili sahne etiketi `0x080031C0` olarak düzeltildi; `_sidata` ve `.data` sonu ayrı ayrı kontrol edildi | `verify`: `_sidata` 134 230 464 (`0x080031C0`), Flash toplam sonu 134 230 784 (`0x08003300`) |
| 2 | **"AT büyüktür Flash"** ifadesi linker anlatımında yanlış yönlü ve kafa karıştırıcıydı (VMA ≥ LMA; kopyalama Flash → SRAM) | ch02 anlatımı yeniden yazıldı; `script/narration.json` yeniden çıkarıldı | `verify` metin koruması: "AT büyüktür Flash" kalmadı |
| 3 | Timer/register sabitleri: ch05 sahnesinde `127320 / 127321 / 556.0 / 0.157` gibi hatalı ara değerler kalmıştı | PSC=8, ARR=999 → 20 kHz; CCR=300 → %30; PCLK2 90 MHz → TIM1 180 MHz; 0,99 V ortalama türetmeleriyle değiştirildi | `verify` yanlış sabit koruması + timer labı `20,00 kHz / %30,00 / 7,20 V` smoke testi |
| 4 | **Föy'de gerçek register adları eksikti** (IWDG satırı yalnız `KR/PR/RLR/SR` kısaltmalarıyla veriliyordu; `IWDG_KR/PR/RLR/SR` aranınca bulunamıyordu) | `src/data/foy.js` IWDG bölümü dört ayrı gerçek register satırına açıldı (`IWDG_KR 0x4000 3000`, `IWDG_PR 04`, `IWDG_RLR 08`, `IWDG_SR 0C`); `RCC_AHB1ENR`, `GPIOA_MODER`, `GPIOA_BSRR`, `NVIC_IPR`, `SCB_AIRCR`, `TIMx_ARR`, `USART1_BRR`, `DMA1_SxCR`, `SCB_VTOR`, `FLASH_KEYR`, `PWR_CR` satırları doğrulandı | `verify`: "Föy'de gerçek register adları var" ✅ (önce ✗) |
| 5 | **`verify-numbers.mjs` metin koruması polaritesi hatalıydı:** "korunmalı / doldurulmuş olmalı" pozitif kontrolleri de `!re.test(txt)` ile değerlendirildiği için doğru içerikte bile ✗ veriyordu (3/10) | Guard kayıtlarına `present` bayrağı eklendi; pozitifler `re.test`, negatifler `!re.test`; QA raporu için uzunluk (>500) kontrolü korundu | `verify`: **10/10** metin koruması |
| 6 | ch02-s3 anlatımında düzeltilen "AT büyüktür" cümlesi `script/narration.json` ile senkron değildi | `node scripts/extract-narration.mjs` yeniden çalıştırıldı (55 sahne, 5 706 kelime) | `verify`: anlatım 5 706 kelime, 70–140 kelime/sahne ✅ |
| 7 | ch12-s1 PID karşılaştırma grafiğinde "hedef (setpoint = 1,0)" etiketi sabitti ve eğrilerin tepe noktalarıyla çakışıyordu | Hedef çizgisi `sp = 1 + 0,14·sin(0,5t)` canlı değişkenine bağlandı, etiket sol üste alındı, eğri uçlarında ışıyan nokta + halka nabzı eklendi | `ch12-s1.png`; hareket denetimi |

### Tarihçe / arşiv kaynak doğrulaması

- 16 durak (1969 AGC → 2026 robot kol), 15 fotoğraflı; 20 fotoğraf Wikimedia Commons'tan indirilip WebP'ye sıkıştırıldı (en büyük 168 KB ≤ 180 KB). Lisans ve atıf tablosu `docs/KAYNAKCA.md`'de; tüm görseller PD/CC0/CC BY/CC BY-SA. Ayrıntılı kaynak notları `docs/arastirma/01-cortex-m-ve-cevre-birimleri-dogrulama.md` ve `docs/arastirma/02-fotograf-arsivi-ve-tarihce-notlari.md`.
- Tarihçedeki kronoloji (1969 → 1971 → 1976 → 1980 → 1985 → 1993 → 1997 → 2004 → 2005 → 2007 → 2011 → 2016 → 2017 → 2020 → 2024 → 2026) `verify` tarafından doğrulanıyor.

## 4. Görsel Rötüş Turları

### Tur 1 — Tüm sahnelerin %62 kareleri (kontak sayfaları) + UI + lablar

Her sahne için `scripts/qa-screenshots.mjs --all` ile `%62` anı yakalandı, 13 bölüm kontak sayfası (`_sheet-ch00.jpg` … `_sheet-ch12.jpg`) tek tek incelendi; UI çekmeceleri, 6 lab, kapak ve mobil/tablet görüntüleri kontrol edildi.

| Dosya / sahne | Bulgu | Düzeltme | Doğrulama |
|---------------|-------|----------|-----------|
| `ch00.js` s2 | Bar formülü etiketi ile değerler üst üste biniyordu | Formül ve değer satırları ayrıldı, bar alanı yükseltildi | `ch00-s2.png` |
| `ch01.js` s2 | ABI derinleşme/not metni şema üzerine taşıyordu | Metin blokları kısaltılıp sağ sütuna hizalandı | `ch01-s2.png` |
| `ch04.js` s4 | ISR etiketi ile bar grafiği çakışıyordu | ISR başlığı ve bar başlangıcı ayrıldı | `ch04-s4.png` |
| `ch05.js` s3 | **`ctx.restore()` eksikliği:** kayıt diyagramının alt sıra registerları kadraj dışına kayıyordu (save/restore dengesi bozuk) | `ctx.save()`/`ctx.restore()` çifti tamamlandı, register satırları panel içine alındı | `ch05-s3.png`; `motion-check`: 0 sızıntı |
| `ch07.js` s1 | UART çerçevesinde 10 bit hücresinin hangisinin aktif olduğu okunmuyordu | Aktif hücre vurgusu + `16× oversampling` örnekleme imleci, bit sayacı ve ilerleme şeridi eklendi | `ch07-s1.png` |
| `ch07.js` s2 | CR1 notu ile akış diyagramı çakışıyordu | Not aşağı alındı, satır yüksekliği artırıldı | `ch07-s2.png` |
| `ch07.js` s4 | CAN çerçeve tablosu ve bit zamanlama kutusu panel kenarından taşıyordu | Sütun genişlikleri ve satır aralıkları yeniden hesaplandı | `ch07-s4.png` |
| `ch09.js` s1 | Gantt etiketleri sol kenarda kırpılıyordu | Etiket sütunu 12 px sola alındı, satır bandı genişletildi | `ch09-s1.png` |
| `ch09.js` s3 | Başlıkta "SEMAfor" yazım hatası | "Semafor" olarak düzeltildi | `ch09-s3.png` |
| `ch10.js` s2 | FSM düğümleri arasındaki boşluk ve akış notu üst üste biniyordu | Düğüm koordinatları ve not satırı ayrıldı | `ch10-s2.png` |
| `ch10.js` s3 | Akış adımları ile alt açıklama çakışıyordu | Akış dikey aralığı 42 px'e çıkarıldı, açıklamalar alta alındı | `ch10-s3.png` |
| `ch10.js` s4 | **Bootloader sahnelerinde aktif slot etiketi panel dışına taşıyordu** | Slot etiketi panel içine alındı, ilerleme çubuğu ve ticker yeniden konumlandı | `ch10-s4.png` |
| `ch11.js` s1 | Aktif aşama etiketi grafik üstüne biniyordu | Etiket dikey konumu düzeltildi | `ch11-s1.png` |
| `ch11.js` s2 | Güvenlik zinciri ve saldırgan etiketi panel dışına taşıyordu | Zincir düğümleri ve saldırgan simgesi panel sınırına alındı | `ch11-s2.png` |
| `ch11.js` s4 | Enerji profili kutuları ile bar grafiği çakışıyordu | Kutular 2 satıra, barlar alt bölgeye alındı | `ch11-s4.png` |
| `ch12.js` s1 | Kayan yanıt eğrisi etiketi eksen yazılarıyla çakışıyordu; setpoint sabit görünüyordu | Etiket sağdan sol üste alındı; canlı setpoint ve hareketli eğri noktaları eklendi | `ch12-s1.png` |
| `ch12.js` s3 | IMU çipi etiketi ve eksen okları birbirine giriyordu | Çip 12 px yukarı alındı, etiket alt kenara sabitlendi | `ch12-s3.png` |
| `ch12.js` s4 | Açıklama kutuları panel dışına taşıyordu | Kutu genişlikleri ve satır sonları panel genişliğine göre kısaltıldı | `ch12-s4.png` |
| `ch08.js` s4 | Alt açıklama metinleri panel alt çizgisine değiyordu | Metinler kısaltılıp dikey boşluk eklendi | `ch08-s4.png` |
| Kapak (`cover.js`) | Düğüm kartları başlık metnine çok yakındı; dalga footer yazısının üstünden geçiyordu | Düğümler sağ yarıya taşındı, dalga eni footer'ın altına indirildi ve genliği azaltıldı | `cover.png`, `hub/cover.webp` |
| Mobil/tablet kapak | Küçük ekranda açık renkli kapak zemini üzerinde yazı okunurluğu düşüktü | Mobil/tablet için koyu degrade scrim eklendi (`.cover-scrim`) | `mobile-cover.png`, `tablet-cover.png` |

### Tur 2 — Yeniden çekim, lab etkileşimleri, kapak, mobil/tablet, hareket denetimi

Tüm düzeltmelerden sonra `npm run build` + `qa-screenshots --all --ui --labs --mobile` yeniden çalıştırıldı; lablar etkileşimli senaryolarla (GPIO bit açma, NVIC burst, RTOS inversion vb.) yeniden yakalandı, ardından `motion-check.mjs` ile 55 sahnenin iki farklı zamanındaki piksel farkı, `ctx.save/restore` dengesi ve lab hareketi ölçüldü.

| Bulgu | Düzeltme | Doğrulama |
|-------|----------|-----------|
| `lab-nvic` öncelik satırı etiketleri (IRQ adları) birbirine biniyordu | Satır etiket sütunu genişletildi, yazı 10,2 px'e çekildi | `lab-nvic.png` (`_sheet-labs.jpg`) |
| **RTOS lab zamanlayıcı hatası:** çalışan görev her adımda `running → ready` dönüyor, L görevi yarı hızda ilerliyordu; bu yüzden öncelik devri açık/kapalı bekleme süreleri neredeyse aynı çıkıyordu (5,37 / 5,42 ms) ve inversion doğru gösterilmiyordu | `src/labs/rtos.js` hazır kümesi artık `state === 'ready' \|\| state === 'running'` görevleri içeriyor (çalışan görev kesilip yeniden seçiliyor) | `lab-rtos.png`: H bekleme maksimumu devir açıkken ~2,7 ms, kapalıyken ~4,2 ms; smoke testi "inversion" ✅ |
| Timer lab frekans readout'ı `20.00 kHz` (nokta) gösteriyordu; Türkçe ondalık virgülle tutarsızdı | `toFixed(2).replace('.', ',')` → `20,00 kHz` | smoke testi `20,00 kHz / %30,00 / 7,20 V` ✅ |
| Kapak dalgası footer metninin üzerinden geçiyordu (`cover.png` incelemesi) | Dalga tabanı `y=856`, genlik 36/22; footer temiz okunuyor | `cover.png`, `hub/cover.webp` (1200×675, 50 KB) |
| `ch06.js` s1–s4, `ch07.js` s1–s3, `ch12.js` s2 dalga taramaları düşük hareketliydi (motion-check) | `embed.js` `scope()` ve `miniPlot()` fonksiyonlarına `t` parametresi eklendi; ch06/ch07/ch12 çağrıları canlı tarama/örnekleme çizgileriyle güncellendi; `ch10-s3` flash yazma taraması, `ch07-s3` I²C imleci güçlendirildi | `motion-check`: 55 sahnenin tamamı ≥ %0,5 piksel değişimi, 0 `ctx` sızıntısı, 6/6 lab hareketli |
| Sözlük aramasında "ivmeölçer" (Türkçe küçük `ö`), "Cortex" gibi sorgular Türkçe büyük/küçük harf katlamasında ("İ/ı") kaçabiliyordu | `main.js` `foldTr()` eklendi: `toLocaleLowerCase('tr-TR')` + `ı/İ → i`, `ş→s, ğ→g, ü→u, ö→o, ç→c` | smoke: sözlük "Cortex" ve "ivmeölçer" aramaları ✅ |

### Rötüş sonrası durum

- **55/55 sahne** `%62` karesinde başlık, lead, ana diyagram, açıklama ve footer panel sınırları içinde; konsol hatası yok.
- **Kapak:** `docs/qa/cover.png` (1600×900) + `hub/cover.webp` (1200×675, 50 KB ≤ 120 KB), başlık `SIFIRDAN GÖMÜLÜYE`, `≈ 47 dk SESLİ ANLATIM`, 13/55/6 sayaçları.
- **UI:** `ui-cinema.png` (oynatıcı + karaoke altyazı + zaman çizelgesi), `ui-sidebar.png` (13 bölüm içindekiler), `ui-ency-deep.png` (KaTeX derinleşme), `ui-ency-quiz.png` (mini test), `ui-ency-glossary.png` (197 terim + arama), `ui-ency-timeline.png` (16 durak, 15 fotoğraf), `ui-ency-foy.png` (register & komut föyü).
- **6 lab:** `lab-gpio.png`, `lab-nvic.png`, `lab-timer.png`, `lab-proto.png`, `lab-rtos.png`, `lab-ringcrc.png`; hepsi gerçek STM32F446 register adları ve gerçek simülasyon değerleriyle çalışıyor.

## 5. Cihaz / Yerleşim Kontrolleri

| Cihaz / boyut | Kontrol | Sonuç |
|---------------|---------|-------|
| Masaüstü 1600×900 | 55 sahne + kapak + UI + 6 lab ekran görüntüsü | ✅ taşma/çakışma yok |
| Masaüstü 1440×900 | Smoke: oynatıcı, çekmeceler, quiz, lablar, gezinme | ✅ 119/119 |
| Mobil dikey 390×844 | Kapak taşmıyor, başlık görünür; sinema yatay taşma yok; altyazı video altına binmez; Bölümler çekmecesi ve lab sığar | ✅ (`mobile-*.png`, smoke `overflowX ≤ 1`, `overlap ≤ 0,5`) |
| Mobil yatay 844×390 | Altyazı üst sınırı ≥ sahne altı, alt sınırı ≤ ekran; yatay taşma yok | ✅ smoke |
| Tablet dikey 768×1024 | Kapak + sinema + altyazı; yatay taşma yok; altyazı videonun üstüne binmez | ✅ (`tablet-*.png`, smoke) |
| Klavye / odak | `Space`, `B`, `D`, `L`, `C`, `M`, `S`, `Esc`, `Shift+←/→`; odaklı düğmede `Space` yerel çalışır | ✅ smoke |
| Yenileme / `localStorage` | Quiz skoru, sözlük durumu, bölüm/sahne konumu `gorsel-dersler-gomulu-v1` anahtarında korunur; "Kaldığınız yerden devam et" doğru bölüm/sahneye döner | ✅ smoke |

## 6. Ses Üretimi

- **Model / ses:** `erkamk/yazgi-tts-1` (`yazgi:male-01`) Türkçe nöral erkek ses; `GOMULU_PRONUNCIATIONS` ile register/kısaltma okunuşları (STM32, GPIOA, RCC_AHB1ENR, USART_BRR, NVIC, FreeRTOS, I²C, CAN vb.).
- **Çıktı:** `public/audio/chXX-sY.mp3` **55 dosya**, `public/audio/manifest.json` (55 sahne, her sahnede `duration` + kelime bazlı `words` zamanlamaları). Toplam **2 800,8 sn = 46:41** (hedef 45–47 dk; kabul 40–55 dk). Tamamlanma 13:32 (lokal); global TTS kilidi altında sırayla üretildi.
- **Kalite:** 96 kbps mono MP3, yayın loudness zinciri (ffmpeg), `faster-whisper small` kelime hizalaması; sahnelerde yerel yeniden deneme (düşük kapsam/yeniden deneme) başarısı — 55/55 `[ok]`.
- **Karaoke altyazı:** manifest kelime zamanlamaları oynatıcıda dolu/boş kelime sınıflarıyla senkron çalışıyor (smoke: altyazı kelimeleri dolu ve görünür).

## 7. Bilinen Sınırlar / Notlar

- Vite chunk boyutu uyarısı (JS ~867 kB) yukarıdaki gerekçeyle kabul edildi.
- `dist/` boyutu 36 MB'ın çoğu 55 MP3 + 20 WebP fotoğraf + KaTeX fontlarıdır; her fotoğraf ≤ 180 KB, her ses dosyası ~0,55–0,66 MB.
- Laboratuvar simülasyonları gerçek donanım yerine deterministik adım simülasyonudur (0,025 ms alt adım); amaç register/zamanlama davranışını görselleştirmektir.
- `scripts/motion-check.mjs` dahili QA aracıdır; eşik düşük hareketli sahneler için %0,5 olarak ayarlanmıştır (55 sahnenin tamamı bu eşiğin üzerindedir; en düşük ch07-s4 %0,69, ort. 0,75).

## 8. Sonuç

Tüm zorunlu kapılar geçildi: **verify 96/96 + 10/10**, **smoke 119/119**, **build ✅**, **kök site derlemesi `/courses/gomulu/` ✅**, **ses 55/55 / 46:41**, **görsel QA 55 sahne + kapak + UI + 6 lab + 6 mobil/tablet karesi, 0 konsol hatası**. İki görsel rötüş turu ve bir sayısal doğruluk turu tamamlandı; bulgular yukarıdaki tablolarda düzeltme ve doğrulama kanıtlarıyla kayıtlıdır.
