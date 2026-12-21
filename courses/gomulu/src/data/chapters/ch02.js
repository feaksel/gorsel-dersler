export default {
  id: 2,
  number: '02',
  label: 'İLK PROGRAM',
  title: 'İlk Program: Startup, Linker, Kayıtlar',
  subtitle: "Vektör tablosundan linker script'e, RCC'den GPIO kayıtlarına ilk ışık.",
  accent: '#ff6b8a',
  accent2: '#ffb347',
  lab: 'gpio',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Çıplak Metalden İlk Işık: Araç Zinciri',
      narration: `Bir mikrodenetleyici için kod yazmak, kaynak dosyayı derleyip koştuğumuz andan çok daha fazlasıdır. Önce C dosyaları nesne dosyalarına derlenir, ardından linker script'in anlattığı bellek haritasına göre bağlanır ve ortaya ELF denilen hata ayıklama bilgisi taşıyan bir çıktı çıkar. Objcopy ile ELF, ham ikili dosyaya veya Intel HEX biçimine dönüştürülür. Son adımda SWD hattına bağlı ST-Link gibi bir hata ayıklayıcı, ikiliyi Flash belleğe yazar ve çekirdeği resetler. Bu zincirin her halkasında bir şey ters gidebilir: eksik include, taşan bellek bölümü, yanlış başlangıç adresi ya da bağlanmamış kristal. İlk dersimiz, bu zinciri görünür ve anlaşılır kılmaktır.`,
    },
    {
      id: 'ch02-s2',
      title: 'Startup ve Vektör Tablosu',
      narration: `Flash belleğin en başında vektör tablosu durur. İlk kelime, yüz yirmi sekiz kilobaytlık SRAM'in tam tepesini gösteren başlangıç yığın işaretçisidir; ikinci kelime ise reset işleyicisinin adresidir. Çekirdek resetten çıktığında bu iki değeri okur ve doğrudan startup koduna atlar. Startup kodu genellikle elle yazılmış kısa bir assembly dosyasıdır: başlangıç yığınını kurar, .data bölümünü Flash'tan SRAM'e kopyalar, .bss bölümünü sıfırlar, SystemInit fonksiyonunu çağırır ve main'e atlar. Bu adımlar tamamlanmadan global değişkenlerin değerleri güvenilir olmaz. Vektör tablosundaki her satır bir istisnaya ya da kesmeye karşılık gelir. Tablo nerede başlıyorsa, çekirdek oradaki adresleri kullanır.`,
    },
    {
      id: 'ch02-s3',
      title: 'Linker Script: Belleği Bir Haritaya Yazmak',
      narration: `Linker script, derleyiciye değil bağlayıcıya hangi kodun hangi adrese gideceğini söyleyen bir haritadır. MEMORY bloğunda FLASH bölgesi sıfır sekiz yüz milyon adresinden beş yüz on iki kilobayt, RAM bölgesi iki yüz milyon adresinden yüz yirmi sekiz kilobayt olarak tanımlanır. SECTIONS bloğunda vektör tablosu .isr_vector, makine komutları .text, sabitler .rodata, başlangıç değeri olan değişkenler .data ve sıfırlanan değişkenler .bss olarak yerleştirilir. .data bölümünün Flash'taki kopyası ile SRAM'deki çalışma adresi farklıdır; bu yüzden yükleme adresini Flash gösteren özel ifade kullanılır. Semboller, startup kodunun kopyalama sınırlarını bilmesini sağlar. Harita yanlışsa program ya yüklenmez ya da ilk değişken erişiminde çöker.`,
    },
    {
      id: 'ch02-s4',
      title: 'RCC ve GPIO Kayıtları: Kapıları Açmak',
      narration: `STM32'de her çevre biriminin saati varsayılan olarak kapalıdır; enerji tasarrufu için önce kapıyı açmalıyız. RCC çevre biriminin AHB1ENR kaydındaki GPIOAEN bitini bir yapmak, GPIOA kapısını açar. GPIOA'nın MODER kaydında PA5 pinine karşılık gelen on bir ve onuncu bitleri sıfır bir yaptığımızda pin genel amaçlı çıkış olur. Çıkış türü OTYPER, hız OSPEEDR ve pull-up pull-down seçimi PUPDR kayıtlarıyla belirlenir. Pini yakmak için ODR kaydının beşinci bitini yazmak yeterlidir; ancak diğer bitleri bozmamak için BSRR kaydı tercih edilir. BSRR'ın alt on altı biti pini set eder, üst on altı biti resetler. Tek bir yazma işlemi atomiktir ve kesme güvenlidir.`,
    },
    {
      id: 'ch02-s5',
      title: 'İlk Blink: Kayıt Seviyesi GPIO',
      narration: `Şimdi tüm parçaları birleştirelim. Reset sonrası çekirdek on altı megahertzlik iç osilatörle çalışır; yani her komut ve döngü bu saatle ilerler. Önce RCC_AHB1ENR kaydına bir yazıp GPIOA saatini açıyoruz. Sonra GPIOA_MODER içindeki PA5 alanını çıkış, OSPEEDR alanını uygun hız ve PUPDR alanını sıfır yapıyoruz. Ana döngüde BSRR kaydına PA5'in set bitini yazıp kısa bir gecikme bekliyoruz, ardından reset bitini yazıp tekrar bekliyoruz. Bu iki yazma arasındaki süre LED'in yanma süresini belirler. Osiloskopta PA5 pininde kare dalga görürüz. Gecikme döngüsü sıcaklığa ve derleyici iyileştirmesine duyarlıdır; bu yüzden bir sonraki bölümde zamanlamayı donanım zamanlayıcısına devredeceğiz.`,
    },
  ],
  quiz: [
    {
      q: 'STM32F446\'da Flash belleğin başlangıç adresi ve vektör tablosunun ilk kelimesi nedir?',
      options: [
        '0x00000000 ve ana saat frekansı',
        '0x08000000 ve başlangıç yığın işaretçisi (MSP)',
        '0x20000000 ve reset vektörü',
        '0x40000000 ve GPIOA adresi',
      ],
      answer: 1,
      explain: 'STM32F4 ailesinde kullanıcı Flash\'ı 0x08000000 adresinden başlar; vektör tablosunun ilk kelimesi başlangıç MSP değeridir.',
    },
    {
      q: 'GPIO pinini diğer pinleri etkilemeden atomik olarak set etmek için hangi kayıt kullanılır?',
      options: ['GPIOA_ODR', 'GPIOA_MODER', 'GPIOA_BSRR', 'GPIOA_IDR'],
      answer: 2,
      explain: 'GPIOA_BSRR kaydının alt 16 biti pinleri set eder, üst 16 biti resetler. ODR üzerinde okuma-değiştirme-yazma gerekir ve kesme sırasında yarış koşuluna açıktır.',
    },
  ],
};
