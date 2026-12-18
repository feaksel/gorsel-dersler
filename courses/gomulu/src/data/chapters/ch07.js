export default {
  id: 7,
  number: '07',
  label: 'HABERLEŞME',
  title: 'Haberleşme: UART, SPI, I²C, CAN',
  subtitle: 'Çerçeve, saat, adresleme ve hakemlik: dört protokolün mühendislik karşılaştırması.',
  accent: '#fb7185',
  accent2: '#67e8f9',
  lab: 'proto',
  scenes: [
    {
      id: 'ch07-s1',
      title: "UART: Seri Hattın ABC'si",
      narration: `UART iki cihaz arasında saat hattı olmadan veri taşıyan basit ve yaygın bir protokoldür. Hat boşta yüksektir; çerçeve bir başlangıç bitiyle başlar, ardından en önemsiz bitten başlayarak veri bitleri, isteğe bağlı eşlik biti ve bir durdurma biti gelir. Alıcı, vericiyle aynı baud hızını ayarlar. STM32'de baud oranı USART_BRR kaydındaki tamsayı ve kesirli alanlarla ayarlanır; örneğin doksan megahertz çevre saatiyle yüz on beş bin iki yüz baud için bölen yaklaşık kırk sekiz virgül seksen üç çıkar ve hata binde birin altında kalır. Sekiz veri biti bir başlangıç ve bir durdurma bitiyle her bayt on bit sürer; yani yüz on beş bin iki yüz baud saniyede on bir bin beş yüz yirmi bayt taşır. Veri kaydı DR, durum kaydı SR'dir.`,
    },
    {
      id: 'ch07-s2',
      title: 'SPI: Saatle Uçan Bitler',
      narration: `SPI, dört tel ve ortak bir saat çizgisiyle çok daha yüksek hızlara ulaşır. Ana cihaz SCK saatini üretir, MOSI hattından veri gönderir ve aynı anda MISO hattından veri alır; yani tam çift yönlüdür. Her cihazın ayrı bir seçme hattı NSS vardır; bu yüzden adresleme yerine pin seçimi kullanılır. Saat kutbu CPOL ve saat fazı CPHA dört kip tanımlar; veri çoğunlukla yükselen kenarda örneklenir. Saat hızı çevre saatinin iki üzeri BR artı bir bölümüyle ayarlanır; örneğin doksan megahertz ve bölme on altı yaklaşık beş virgül altı megahertz saat verir. SPI_CR1 kaydı kipi, hızı ve yönü; SPI_SR kaydı bayrakları tutar; SPI_DR ise sekiz veya on altı bitlik kaydırmalı yazmacın tamponudur. Yüksek hızın bedeli daha fazla tel ve her cihaz için ayrı seçme hattıdır.`,
    },
    {
      id: 'ch07-s3',
      title: 'I²C: İki Telle Onlarca Cihaz',
      narration: `I²C yalnızca iki tel kullanır: seri veri SDA ve seri saat SCL. Her iki hat da açık toplayıcıdır ve dirençle pozitif beslemeye çekilir; bu sayede bir cihaz hattı yalnızca aşağı çekebilir ve farklı cihazlar aynı hatta zarar vermeden yazışabilir. İletişim ana cihazın SCL yüksekken SDA'yı düşürmesiyle başlar; ardından yedi bitlik adres ve okuma yazma biti gelir, dokuzuncu saatte alıcı onay için SDA'yı çeker. Her bayttan sonra bir onay biti vardır. Tipik bir sensörden kayıt okuma işlemi şöyle ilerler: Adres yaz, kayıt adresi, tekrar başlangıç, adres oku, veri, hayır onayı ve durdurma. Örneğin 0x68 adresli bir ivmeölçerin kimlik kaydı okunduğunda beklenen değer 0x68'dir. Standart kipte yüz kilohertz saatle bit süresi on mikrosaniyedir. Yavaş cihazlar saat hattını tutarak akışı yavaşlatabilir.`,
    },
    {
      id: 'ch07-s4',
      title: 'CAN: Dayanıklı Sayaç Ağı',
      narration: `CAN, otomotivden fabrika otomasyonuna kadar elektriksel gürültünün yoğun olduğu ortamlarda kullanılan bir alan yoludur. Fiziksel katmanda iki tel, CAN yüksek ve CAN düşük, aynı sinyali zıt yönde sürer; alıcı farkı ölçtüğü için ortak mod gürültüsü kolayca elenir. Birden çok düğüm aynı hatta eşit hakla erişir; hepsi bir mesaj yollamak istediğinde tanımlayıcının bitlerini tek tek yayınlar ve sıfır baskın biti gönderen düğüm hattı kazanır. Böylece düşük tanımlayıcılı mesaj daha yüksek önceliğe sahip olur ve çakışma veri kaybına yol açmaz. Standart çerçeve başlangıç biti, on bir bitlik tanımlayıcı, veri uzunluğu kodu, veri alanı, on beş bitlik CRC, onay yuvası ve bitiş alanından oluşur. Verici ve alıcı arasında aynı bit düzeyi yakalanmazsa hata çerçevesi yayınlanır ve mesaj tekrarlanır. Bu dayanıklılık onu gerçek zamanlı kontrol ağlarının omurgası yapar.`,
    },
    {
      id: 'ch07-s5',
      title: 'Protokol Seçimi: Hangi Tel, Ne Zaman?',
      narration: `Dört protokolün her biri farklı bir mühendislik dengesini temsil eder. UART iki cihaz arasında hata ayıklama, GPS ve modem bağlantıları için idealdir; basittir ama adresleme ve ortak saat sunmaz. SPI en yüksek hızı verir; ekran, SD kart ve yüksek hızlı ADC'lerde tercih edilir, karşılığında daha çok pin ve her cihaz için ayrı seçme hattı ister. I²C az pinle onlarca sensörü aynı hatta bağlar; yavaş ama düzenlidir ve saat hattı sayesinde farklı hızlardaki cihazlarla uyumludur. CAN ise çok düğümlü, gürültülü ve güvenlik kritik ağlarda hakemlik ve hata tespiti sağlar. Seçim yaparken hız, mesafe, pin sayısı, güvenilirlik ve yazılım karmaşıklığını birlikte tartmak gerekir. Doğru protokol, en hızlı olan değil, sistemin gereksinimlerine en temiz karşılık veren protokoldür.`,
    },
  ],
  quiz: [
    {
      q: '90 MHz USART saatiyle 115200 baud için BRR değeri yaklaşık kaçtır ve hata yüzdesi nedir?',
      options: [
        'USARTDIV ≈ 48,83; hata ≈ %0,03',
        'USARTDIV ≈ 78,13; hata ≈ %2',
        'USARTDIV ≈ 24,41; hata ≈ %5',
        'USARTDIV ≈ 115,2; hata ≈ %0',
      ],
      answer: 0,
      explain: 'USARTDIV = 90 000 000 / (16 × 115200) ≈ 48,828. Tamsayı 48, kesir 13/16 alınır; gerçekleşen hız 115 235 baud, hata ≈ %0,03.',
    },
    {
      q: 'I²C üzerinden 0x68 adresli bir cihazın kayıt okuma işleminde adres baytından sonra gelen ilk onay bitini kim verir?',
      options: [
        'Ana cihaz',
        'Adreslenen köle cihaz',
        'Her iki cihaz birlikte',
        'Kimse; onay biti yoktur',
      ],
      answer: 1,
      explain: 'Adres ve yazma/okuma bitini gönderen ana cihaz hattı bırakır; dokuzuncu saatte adreslenen köle cihaz SDA’yı aşağı çekerek ACK verir.',
    },
  ],
};
