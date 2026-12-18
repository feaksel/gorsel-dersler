// Tarihçe — 16 durak; görseller Wikimedia Commons'tan (lisans/atıf bilgileriyle)
export const timeline = [
  {
    year: '1969', title: 'Apollo Guidance Computer', ch: 0, img: 'img/history/agc.webp',
    text: 'Apollo Görev Bilgisayarı, aya inişte yönlendirme ve navigasyonu yöneten ilk gömülü bilgisayarlardan biriydi. Yaklaşık 2 048 kelimelik manyetik çekirdek belleği ve 36 864 kelimelik sabit program belleğiyle çalışıyor, gerçek zamanlı kesmelerle görev döngüsünü yürütüyordu. AGC, "yazılım mühendisliği" kavramının doğuşuna da tanıklık etti.',
    credit: 'Apollo Guidance Computer (InfoAge Müzesi) — Autopilot, CC BY-SA 3.0, Wikimedia Commons',
  },
  {
    year: '1971', title: 'Intel 4004: tek çipte işlemci', ch: 0, img: 'img/history/intel4004.webp',
    text: 'Intel 4004, 10 µm kısmi CMOS süreciyle üretilen ve 2 300 transistör içeren 4 bitlik ilk ticari tek çipli mikroişlemci oldu. 740 kHz saatle çalışan çip, hesap makinelerinden trafik ışıklarına kadar birçok sisteme girdi; "gömülü" sözcüğü artık tek bir yongayla eş anlamlıydı.',
    credit: 'Intel C4004 işlemci — Thomas Nguyen, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '1976', title: 'Zilog Z80', ch: 1, img: 'img/history/z80.webp',
    text: 'Zilog Z80, Federico Faggin önderliğinde geliştirilen 8 bitlik bir işlemciydi. Intel 8080 uyumlu komut kümesi, zengin kayıt dosyası ve düşük maliyetiyle ev bilgisayarlarından endüstriyel denetleyicilere kadar geniş bir alanda kullanıldı. Z80 hâlâ eğitimde ve eski sistemlerde yaşayan bir mimaridir.',
    credit: 'Erken üretim Zilog Z80 — Gennadiy Shvets, CC BY 2.5, Wikimedia Commons',
  },
  {
    year: '1980', title: 'Intel 8051: MCS-51 ailesi', ch: 1, img: 'img/history/intel8051.webp',
    text: 'Intel 8051, tek çipte 8 bit işlemci çekirdeği, 4 KB ROM, 128 bayt RAM, zamanlayıcılar, seri port ve 32 G/Ç hattı birleştirdi. MCS-51 mimarisi o kadar yaygınlaştı ki lisanslı üreticiler tarafından onlarca yıl üretildi ve hâlâ birçok eğitim kartında kullanılıyor.',
    credit: '8051 mikrodenetleyici — 2240338AashishRavi, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '1985', title: 'ARM1: düşük güçlü RISC', ch: 1, img: 'img/history/arm1.webp',
    text: 'Acorn Computers\'un Steve Furber ve Sophie Wilson önderliğindeki ekibi, ilk ARM işlemcisi ARM1\'i geliştirdi. Basit ama etkili RISC tasarımı, 1987\'de Acorn Archimedes ile ticari ürüne dönüştü. ARM çekirdekleri 2000\'lerde gömülü dünyanın en yaygın işlemci ailesi hâline geldi; fotoğrafta ARM1 çipini taşıyan ARM Değerlendirme Sistemi görülüyor.',
    credit: 'Acorn ARM Evaluation System (ARM1) — Flibble, CC BY-SA 3.0, Wikimedia Commons',
  },
  {
    year: '1993', title: 'PIC16C84 ve EEPROM\'lu MCU', ch: 2, img: 'img/history/pic.webp',
    text: 'Microchip, 1993\'te program belleği silinebilir EEPROM olan PIC16C84\'ü sundu. Elektrikle silinebilen bu bellek, UV ışığı gerektiren eski EPROM\'lu çiplere göre geliştirmeyi hızlandırdı. PIC ailesi, düşük pin sayılı denetleyicilerde uzun yıllar endüstri standardı oldu; fotoğrafta PIC tabanlı Bico64 kartı PICkit 2 programlayıcıyla birlikte görülüyor.',
    credit: 'Bico64 kartı ve PICkit 2 — Marc0NICOLE, CC BY-SA 3.0, Wikimedia Commons',
  },
  {
    year: '1997', title: 'Atmel AVR', ch: 2, img: 'img/history/avr.webp',
    text: 'Atmel\'in 1990\'ların ortasında geliştirdiği AVR mimarisi, Flash program belleğine sahip 8 bitlik RISC çekirdeği ve tek saatte yürüyen komutlarıyla dikkat çekti. 1997\'de satışa sunulan AT90S8515 gibi çipler, AVR\'yi hızlı prototipleme ve Arduino ekosisteminin temeli yaptı. Fotoğrafta ilk AVR üretim deneme kartı yer alıyor.',
    credit: 'İlk AVR üretim demo kartı — Paul Rako, CC BY-SA 3.0, Wikimedia Commons',
  },
  {
    year: '2004', title: 'ARM Cortex-M3 duyuruldu', ch: 1, img: 'img/history/nucleo.webp',
    text: 'ARM, 2004\'te Cortex-M ailesinin ilk üyesi Cortex-M3\'ü duyurdu. Thumb-2 komut kümesi, donanım yığınlamalı NVIC ve tek hattan hata ayıklama (SWD) gibi özellikler, mikrodenetleyici programlamayı sadeleştirdi. Cortex-M serisi kısa sürede STM32, LPC, SAM ve TM4C gibi ailelerle binlerce ürüne girdi; fotoğraftaki Nucleo-F401RE kartı bu ekosistemin Cortex-M4 tabanlı örneklerinden biridir.',
    credit: 'STM32 Nucleo-F401RE kartı (Embedded World 2016) — Ordercrazy, CC0, Wikimedia Commons',
  },
  {
    year: '2005', title: 'Arduino çağı', ch: 2, img: 'img/history/arduino.webp',
    text: 'Massimo Banzi ve ekibi İvrea\'da Arduino Uno\'nun öncüsü açık kaynaklı geliştirme kartlarını tasarladı. Basit kütüphaneler, USB üzerinden programlama ve açık donanım tasarımı, öğrencilerin ve sanatçıların mikrodenetleyicilere erişimini demokratikleştirdi. Arduino, prototipleme kültürünü ve bugünkü maker hareketini şekillendirdi.',
    credit: 'Arduino Uno kartı — JrawX, CC0, Wikimedia Commons',
  },
  {
    year: '2007', title: 'STM32F1 ve ucuz ARM dalgası', ch: 2, img: 'img/history/stm32f1.webp',
    text: 'STMicroelectronics\'in 2007\'de tanıttığı STM32F1 ailesi, Cortex-M3 çekirdeğini zengin çevre birimleri ve düşük fiyatla birleştirdi. Uyumlu kayıt yapısı ve araç zinciri desteği, 32 bit mikrodenetleyicileri 8 bit pazarına rakip hâle getirdi. Fotoğraftaki mavi "Blue Pill" kart, STM32F103C8T6 ile bu dalganın en tanınan prototip platformlarından biridir.',
    credit: 'STM32F103C8T6 "Blue Pill" kartı — Popolon, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2011', title: 'STM32F4: Cortex-M4F ve DSP', ch: 5, img: 'img/history/stm32f4.webp',
    text: 'STM32F4 ailesi, kayan nokta birimi ve DSP komutları eklenmiş Cortex-M4F çekirdeğini 180 MHz\'e kadar saatlerle sunarak mikrodenetleyicilerde dijital sinyal işlemeyi yaygınlaştırdı. STM32F4 Discovery kartları, PID kontrol, ses işleme ve IMU füzyonu gibi gerçek zamanlı uygulamaların eğitiminde standart bir platform oldu.',
    credit: 'STM32F4 Discovery kartı — Teardown Central, CC BY-SA 2.0, Wikimedia Commons',
  },
  {
    year: '2016', title: 'Endüstri 4.0 ve bağlantılı gömülü', ch: 9, img: 'img/history/esp32c3.webp',
    text: 'Wi-Fi ve Bluetooth\'u tek çipe sığdıran ucuz SoC\'lar, fabrikalardan tarıma kadar her alanda bağlantılı düğümleri yaygınlaştırdı. Endüstri 4.0 ile üretim hattındaki sensörler, gerçek zamanlı denetleyiciler ve bulut analitiği aynı ağda buluştu. Fotoğraftaki ESP32-C3, 2020\'de tanıtılan RISC-V çekirdekli Wi-Fi/BLE mikrodenetleyicilerinden biridir.',
    credit: 'ESP32-C3 RISC-V NodeMCU kartı — Popolon, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2017', title: 'RISC-V ekosistemi büyüyor', ch: 1, img: 'img/history/riscv.webp',
    text: '2010\'da Berkeley\'de doğan açık kaynak RISC-V komut kümesi mimarisi, kurumsal ve akademik ekosistemde hızla yayıldı. 2015\'te kurulan SiFive\'in 2016\'da duyurduğu HiFive1 geliştirme kartı, RISC-V\'nin mikrodenetleyici dünyasına açılan ilk somut adımlarından biri oldu. Açıklık, özelleştirilebilirlik ve lisans ücretsizliği RISC-V\'yi gömülü tasarımın önemli bir seçeneği yaptı.',
    credit: 'SiFive HiFive1 RISC-V geliştirme kartı — Gareth Halfacree, CC BY-SA 2.0, Wikimedia Commons',
  },
  {
    year: '2020', title: 'RISC-V\'li kablosuz MCU\'lar', ch: 11, img: 'img/history/breadboard.webp',
    text: 'RISC-V çekirdeği yalnızca geliştirme kartlarında değil, Wi-Fi ve Bluetooth birleşik kablosuz mikrodenetleyicilerde de görünmeye başladı. Aynı dönemde güvenlik sertifikasyonları (PSA Certified, SESIP) ve güvenli önyükleme, bağlantılı ürünlerin tasarımında standart beklenti hâline geldi. Fotoğrafta ekmek tahtası üzerinde temel bir devre kurulumu görülüyor.',
    credit: 'Ekmek tahtası devresi — Toluaj, CC BY-SA 3.0, Wikimedia Commons',
  },
  {
    year: '2024', title: 'AB Siber Dayanıklılık Yasası (CRA)', ch: 11, img: null,
    text: 'Regulation (EU) 2024/2847 — Siber Dayanıklılık Yasası — 10 Aralık 2024\'te yürürlüğe girdi. Dijital unsurlu ürünlerde güvenlik açığı bildirimi, güvenli güncelleme desteği ve yaşam döngüsü boyunca siber güvenlik yükümlülükleri getiriyor; ana yükümlülükler 11 Aralık 2027\'de uygulanmaya başlayacak. Gömülü ekipler için güvenli önyükleme, imzalı OTA ve SBOM artık pazara giriş şartı.',
    credit: 'Düzenleyici dönüm noktası — Regulation (EU) 2024/2847',
  },
  {
    year: '2026', title: 'Güvenli, bağlantılı, otonom', ch: 12, img: 'img/history/robot-arm.webp',
    text: 'Bugünün gömülü sistemleri; gerçek zamanlı kontrol, kablosuz bağlantı, yerinde yapay zekâ ve güvenli güncellemeyi aynı kartta birleştiriyor. Cortex-M ve RISC-V çekirdekleri; TinyML çıkarımı, FOC motor kontrolü ve sensör füzyonu gibi işleri düşük güçle yürütüyor. Fotoğrafta gerçek zamanlı kontrolün uygulandığı endüstriyel bir robot kolu görülüyor. Sıradaki adım, tasarımın her katmanını güvenle birleştirmek.',
    credit: 'Endüstriyel robot kolu — S211897polito, CC BY-SA 3.0, Wikimedia Commons',
  },
];
