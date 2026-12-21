<!-- Toplam 5706 kelime, ~46 dk anlatım -->
# SUNUM METNI — Sıfırdan Gömülüye: Kayıttan RTOS'a

> **13 bölüm · 55 sahne · 6 laboratuvar · 26 açıklamalı soru.** Bu belge, `src/data/chapters/chXX.js` içindeki anlatım metinleri ve mini testlerin okunabilir dökümüdür. Ses dosyaları `yazgi-tts-1` (`male-01`) Türkçe nöral sesle üretilir; zamanlama ve kelime vurguları `public/audio/manifest.json` içindedir.

## Bölüm 00 — Gömülü Sistem Nedir?

*GİRİŞ · Enerji verildiği an başlayan hikâye: görünmeyen bilgisayarların dünyasına ilk adım.*  
**Sahneler:** 3 · **Kelime:** 293

### 00-S1 · Enerji Verildiği An `ch00-s1`

Kartın güç pinine üç virgül üç volt geldiği an, dünyanın en küçük bilgisayarlarından biri uyanır. Önce besleme gerilimi yükselir, reset hattı bırakılır ve Cortex-M çekirdeği vektör tablosunun ilk iki kelimesini okur: başlangıç yığın işaretçisi ve reset vektörü. Program sayacı, Flash bellekteki reset işleyicisine atlar; startup kodu veri bölümünü kopyalar, sıfırlanmış belleği temizler ve main fonksiyonunu çağırır. Ekranda, klavyede ve işletim sisteminde hiçbir iz yoktur; buna rağmen saniyede yüz seksen milyon çevrimlik bir zamanlama, bir LED'i yakmak için sabırsızca beklemektedir. Bu ilk an, tüm gömülü yazılımın kaderini belirleyen sessiz ve kusursuz bir devir teslimdir; tek bir yanlış adres bile kartı sessiz bırakır.

### 00-S2 · Mikrodenetleyici mi, Bilgisayar mı? `ch00-s2`

Masaüstü bilgisayarımızda ayrı bir işlemci, harici bellek ve genişletme yuvaları vardır. Mikrodenetleyicide ise işlemci çekirdeği, Flash program belleği, SRAM, saat üniteleri ve çevre birimleri tek bir yongada birleşir. Bu bütünleşme yalnızca maliyeti ve kart alanını küçültmez; gecikmeyi de öngörülebilir kılar. Bir motor kontrol döngüsünün tam zamanında koşması, kesmenin her seferinde aynı çevrim sayısında yanıt vermesi gerekir. Bilgisayar hızla doğru sonuç ararken, gömülü sistem doğru sonucu tam zamanında üretmek zorundadır. Bu yüzden gömülü mühendisliği, donanım ile yazılımın aynı masada tasarlandığı bir disiplin olarak düşünmeliyiz. Ayrıca bir gömülü mühendis, kod yazmaya başlamadan önce kartın saatini, bellek haritasını ve pinlerini tanımak zorundadır.

### 00-S3 · Gömülü Dünyanın Haritası `ch00-s3`

Gömülü sistemler etrafımızdaki her şeyin içinde saklıdır: çamaşır makinesinin motorunda, akıllı kartın güvenlik çipinde, endüstriyel robot kolunda, insansız hava aracının uçuş kontrolcüsünde ve otomobilin fren sisteminde. Ortak noktaları, sınırlı bellek ve enerjiyle gerçek zamanlı bir görevi güvenle yerine getirmektir. Bir görevin gerçek zamanlı sayılması, hızlı olmasına değil, son teslim süresine her koşulda uymasına bağlıdır. Bu derste Apollo'nun yönlendirme bilgisayarından bugünün Cortex-M mikrodenetleyicilerine, kayıt seviyesinden FreeRTOS'a uzanan zinciri adım adım kuracağız. Her bölüm, bir sonraki tuğlanın temeli olacak. Her uygulamada güvenilirlik, hız kadar önemlidir; çünkü bu cihazlar çoğu zaman insan müdahalesi olmadan yıllarca çalışır.

### Mini Test

**S1. Cortex-M çekirdeği enerji verildikten sonra ilk olarak hangi iki değeri vektör tablosundan okur?**

- A) Saat frekansı ve ADC kalibrasyonu
- B) Başlangıç yığın işaretçisi (MSP) ve reset vektörü
- C) UART baud hızı ve GPIO yön ayarı
- D) Flash sayfa boyutu ve DMA kanalı

**Doğru cevap: B.** Vektör tablosunun ilk kelimesi başlangıç ana yığın işaretçisini (MSP), ikinci kelimesi Reset_Handler adresini taşır. Çekirdek bu adresten yürütmeye başlar.

**S2. Bir sistemin "gerçek zamanlı" olması neyi ifade eder?**

- A) İşlemcisinin saniyede en az bir milyar çevrim yapmasını
- B) Üzerinde mutlaka bir işletim sistemi çalışmasını
- C) Sonuçların her koşulda belirlenen son teslim süresi (deadline) içinde üretilmesini
- D) Yalnızca pil ile çalışmasını

**Doğru cevap: C.** Gerçek zamanlılık hız değil, zamanlama garantisidir: doğru sonuç, son teslim süresinden önce üretilmelidir. Geç kalan doğru sonuç, kontrol sistemlerinde yanlış sonuç kadar zararlıdır.

## Bölüm 01 — Cortex-M Mimarisi

*MİMARİ · ARMv7-M çekirdeği, register'lar, bellek haritası, Thumb-2 ve exception modeli.*  
**Sahneler:** 4 · **Kelime:** 404

### 01-S1 · ARMv7-M ve Cortex-M Çekirdeği `ch01-s1`

Cortex-M4, ARMv7-M mimarisini uygulayan otuz iki bitlik bir çekirdektir. Değiştirilmiş Harvard yapısı sayesinde komut ve veri yolları ayrıdır; bu yüzden bir sonraki komut getirilirken veri okunabilir. Boru hattı üç aşamalıdır: getir, çöz ve yürüt. Thumb-2 komut kümesi on altı ve otuz iki bitlik komutları kaynaştırarak hem kod yoğunluğu hem de performans sağlar. Çekirdeğin çevresinde iç içe kesme denetleyicisi NVIC, bellek koruma birimi MPU, hata ayıklama birimi ve SWD arayüzü bulunur. STM32F446RE gibi bir mikrodenetleyicide bu çekirdek, Flash ve zengin çevre birimleriyle aynı silikon üzerinde yaşar. Çekirdeğin bu sade düzeni, aynı komut kümesini farklı üreticilerin yongalarında tutarlı biçimde kullanmayı mümkün kılar. Şimdi bu çekirdeğin içindeki kayıtları tanıyalım.

### 01-S2 · Register'lar: R0–R15 ve Özel Kayıtlar `ch01-s2`

Cortex-M çekirdeğinde on üç genel amaçlı otuz iki bitlik kayıt bulunur: R0'dan R12'ye. R0 ile R3 arası genellikle parametre ve geçici sonuçlar, R4 ile R11 arası kalıcı değişkenler için kullanılır. R13 yığın işaretçisidir; işlem moduna göre ana yığın MSP veya süreç yığını PSP olarak seçilir. R14 bağlantı kaydı, alt rutin çağrıldığında dönüş adresini saklar. R15 program sayacıdır ve Thumb kipinde daima tek sayıdır; en düşük bit bir olduğunda komutlar Thumb olarak yorumlanır. Program durum kaydı xPSR ise sıfır, negatif, elde ve taşma bayraklarını, kesme numarasını ve Thumb bitini taşır. Bu on altı kayıt, C kodunun makine diline nasıl çevrildiğini anlamanın anahtarıdır.

### 01-S3 · Bellek Haritası ve Bus Matrisi `ch01-s3`

Cortex-M adres uzayı dört gigabayttır ve baştan sona tanımlıdır. Sıfır adresinden başlayan bölge kod içindir; STM32'de Flash yüz seksen milyon adresinden, yani sekiz sıfır sekiz sıfır sıfır sıfır sıfır sıfır adresinden başlar. İki yüz milyon adresinden itibaren SRAM uzanır; STM32F446'da yüz yirmi sekiz kilobaytlık SRAM buradadır. Dört yüz milyon adresinden başlayan bölge çevre birimlerine ayrılmıştır; her yazmaç burada bir adres gibi okunur ve yazılır. Sistem bölgesi ise NVIC, SysTick, hata ayıklama ve MPU gibi çekirdek birimlerini barındırır. Ayrıca tüm bölgeler little-endian düzenindedir. Adres haritasını ezberlemek yerine, bir işaretçiyi o adrese yazdığınızda donanımın nasıl tepki verdiğini düşünmek gerekir.

### 01-S4 · Exception Model, NVIC ve Thumb-2 `ch01-s4`

Cortex-M'de kesmeler ve hatalar tek bir istisna modeli altında birleşir. Bir istisna tetiklendiğinde çekirdek sekiz kaydı otomatik olarak yığına iter: R0, R1, R2, R3, R12, bağlantı kaydı, dönüş adresi ve xPSR. Bu donanım yığınlaması, işleyicinin sade bir C fonksiyonu olarak yazılmasını sağlar. Reset sıfırıncı istisna değil birinci istisnadır; onu NMI ve HardFault izler, harici kesmeler on altıncı vektörden başlar. NVIC her kesme için öncelik, etkinleştirme ve bekleyen bitlerini tutar; daha yüksek öncelikli kesme mevcut işleyiciyi kesebilir. Kuyruk bağlama ve geç varış gibi donanım iyileştirmeleri bağlam değiştirme gecikmesini kısaltır. Thumb-2 komutları ise bu istisna girişini ve C kodunu birkaç çevrimde işler.

### Mini Test

**S1. Cortex-M mimarisinde R14 (LR) kaydı neyi saklar?**

- A) Yığın işaretçisini
- B) Alt rutin çağrısındaki dönüş adresini
- C) Yalnızca ADC örnek değerini
- D) Saat çarpanını

**Doğru cevap: B.** R14 bağlantı kaydı, BL gibi çağrı komutlarında dönüş adresini tutar; kesme girişinde de EXC_RETURN özel değeri saklanır.

**S2. Bir istisna girişinde Cortex-M çekirdeği hangi kayıtları otomatik olarak yığına iter?**

- A) Yalnızca R0 ve R1
- B) Tüm 32 bitlik kayıtların tamamını
- C) R0, R1, R2, R3, R12, LR, PC ve xPSR
- D) Sadece program sayacını

**Doğru cevap: C.** Donanım, kesme işleyicisinin C fonksiyonu olarak yazılabilmesi için 8 kaydı 8 kelimelik çerçeve hâlinde aktif yığına iter.

## Bölüm 02 — İlk Program: Startup, Linker, Kayıtlar

*İLK PROGRAM · Vektör tablosundan linker script'e, RCC'den GPIO kayıtlarına ilk ışık.*  
**Sahneler:** 5 · **Kelime:** 470 · **Laboratuvar:** gpio

### 02-S1 · Çıplak Metalden İlk Işık: Araç Zinciri `ch02-s1`

Bir mikrodenetleyici için kod yazmak, kaynak dosyayı derleyip koştuğumuz andan çok daha fazlasıdır. Önce C dosyaları nesne dosyalarına derlenir, ardından linker script'in anlattığı bellek haritasına göre bağlanır ve ortaya ELF denilen hata ayıklama bilgisi taşıyan bir çıktı çıkar. Objcopy ile ELF, ham ikili dosyaya veya Intel HEX biçimine dönüştürülür. Son adımda SWD hattına bağlı ST-Link gibi bir hata ayıklayıcı, ikiliyi Flash belleğe yazar ve çekirdeği resetler. Bu zincirin her halkasında bir şey ters gidebilir: eksik include, taşan bellek bölümü, yanlış başlangıç adresi ya da bağlanmamış kristal. İlk dersimiz, bu zinciri görünür ve anlaşılır kılmaktır.

### 02-S2 · Startup ve Vektör Tablosu `ch02-s2`

Flash belleğin en başında vektör tablosu durur. İlk kelime, yüz yirmi sekiz kilobaytlık SRAM'in tam tepesini gösteren başlangıç yığın işaretçisidir; ikinci kelime ise reset işleyicisinin adresidir. Çekirdek resetten çıktığında bu iki değeri okur ve doğrudan startup koduna atlar. Startup kodu genellikle elle yazılmış kısa bir assembly dosyasıdır: başlangıç yığınını kurar, .data bölümünü Flash'tan SRAM'e kopyalar, .bss bölümünü sıfırlar, SystemInit fonksiyonunu çağırır ve main'e atlar. Bu adımlar tamamlanmadan global değişkenlerin değerleri güvenilir olmaz. Vektör tablosundaki her satır bir istisnaya ya da kesmeye karşılık gelir. Tablo nerede başlıyorsa, çekirdek oradaki adresleri kullanır.

### 02-S3 · Linker Script: Belleği Bir Haritaya Yazmak `ch02-s3`

Linker script, derleyiciye değil bağlayıcıya hangi kodun hangi adrese gideceğini söyleyen bir haritadır. MEMORY bloğunda FLASH bölgesi sıfır sekiz yüz milyon adresinden beş yüz on iki kilobayt, RAM bölgesi iki yüz milyon adresinden yüz yirmi sekiz kilobayt olarak tanımlanır. SECTIONS bloğunda vektör tablosu .isr_vector, makine komutları .text, sabitler .rodata, başlangıç değeri olan değişkenler .data ve sıfırlanan değişkenler .bss olarak yerleştirilir. .data bölümünün Flash'taki kopyası ile SRAM'deki çalışma adresi farklıdır; bu yüzden yükleme adresini Flash gösteren özel ifade kullanılır. Semboller, startup kodunun kopyalama sınırlarını bilmesini sağlar. Harita yanlışsa program ya yüklenmez ya da ilk değişken erişiminde çöker.

### 02-S4 · RCC ve GPIO Kayıtları: Kapıları Açmak `ch02-s4`

STM32'de her çevre biriminin saati varsayılan olarak kapalıdır; enerji tasarrufu için önce kapıyı açmalıyız. RCC çevre biriminin AHB1ENR kaydındaki GPIOAEN bitini bir yapmak, GPIOA kapısını açar. GPIOA'nın MODER kaydında PA5 pinine karşılık gelen on bir ve onuncu bitleri sıfır bir yaptığımızda pin genel amaçlı çıkış olur. Çıkış türü OTYPER, hız OSPEEDR ve pull-up pull-down seçimi PUPDR kayıtlarıyla belirlenir. Pini yakmak için ODR kaydının beşinci bitini yazmak yeterlidir; ancak diğer bitleri bozmamak için BSRR kaydı tercih edilir. BSRR'ın alt on altı biti pini set eder, üst on altı biti resetler. Tek bir yazma işlemi atomiktir ve kesme güvenlidir.

### 02-S5 · İlk Blink: Kayıt Seviyesi GPIO `ch02-s5`

Şimdi tüm parçaları birleştirelim. Reset sonrası çekirdek on altı megahertzlik iç osilatörle çalışır; yani her komut ve döngü bu saatle ilerler. Önce RCC_AHB1ENR kaydına bir yazıp GPIOA saatini açıyoruz. Sonra GPIOA_MODER içindeki PA5 alanını çıkış, OSPEEDR alanını uygun hız ve PUPDR alanını sıfır yapıyoruz. Ana döngüde BSRR kaydına PA5'in set bitini yazıp kısa bir gecikme bekliyoruz, ardından reset bitini yazıp tekrar bekliyoruz. Bu iki yazma arasındaki süre LED'in yanma süresini belirler. Osiloskopta PA5 pininde kare dalga görürüz. Gecikme döngüsü sıcaklığa ve derleyici iyileştirmesine duyarlıdır; bu yüzden bir sonraki bölümde zamanlamayı donanım zamanlayıcısına devredeceğiz.

### Mini Test

**S1. STM32F446'da Flash belleğin başlangıç adresi ve vektör tablosunun ilk kelimesi nedir?**

- A) 0x00000000 ve ana saat frekansı
- B) 0x08000000 ve başlangıç yığın işaretçisi (MSP)
- C) 0x20000000 ve reset vektörü
- D) 0x40000000 ve GPIOA adresi

**Doğru cevap: B.** STM32F4 ailesinde kullanıcı Flash'ı 0x08000000 adresinden başlar; vektör tablosunun ilk kelimesi başlangıç MSP değeridir.

**S2. GPIO pinini diğer pinleri etkilemeden atomik olarak set etmek için hangi kayıt kullanılır?**

- A) GPIOA_ODR
- B) GPIOA_MODER
- C) GPIOA_BSRR
- D) GPIOA_IDR

**Doğru cevap: C.** GPIOA_BSRR kaydının alt 16 biti pinleri set eder, üst 16 biti resetler. ODR üzerinde okuma-değiştirme-yazma gerekir ve kesme sırasında yarış koşuluna açıktır.

## Bölüm 03 — Saat Ağacı ve Güç

*SAAT & GÜÇ · HSE, HSI, PLL, prescaler'lar, uyku modları ve yedek alanda yaşayan RTC.*  
**Sahneler:** 4 · **Kelime:** 414

### 03-S1 · Kalp Atışı: HSE, HSI ve PLL `ch03-s1`

Mikrodenetleyicinin kalbi saattir. STM32F446'da on altı megahertzlik iç osilatör HSI her zaman hazırdır; ancak sıcaklıkla birkaç yüzde kayabilir. Daha kararlı zamanlama için sekiz megahertzlik harici kristal HSE kullanılır. Saat ağacında bir faz kilitli döngü, yani PLL, giriş saatini önce böler, sonra çarpar ve yeniden böler. Örneğin sekiz megahertz HSE'yi dörde böldüğümüzde iki megahertz elde ederiz; yüz seksen ile çarpıp ikiye böldüğümüzde yüz seksen megahertz sistem saati çıkar. PLL yapılandırması RCC_PLLCFGR kaydındaki M, N, P ve kaynak bitleriyle yapılır. Osilatör hazır olduğunda RCC_CFGR kaydındaki SWS bitleri yeni saati onaylar. Bu adım, tüm çevre birimlerinin hızını belirler.

### 03-S2 · Prescaler'lar ve Zaman Tabanı `ch03-s2`

Sistem saatinden her çevre birimine doğrudan yüz seksen megahertz vermek ne gerekli ne de mümkündür. Bu yüzden saat ağacında bölücüler, yani prescaler'lar bulunur. AHB veri yolu bölücüsü bir olduğunda HCLK yüz seksen megahertz kalır. APB1 bölücüsü dört olduğunda çevre saati kırk beş megahertz olur ve bu hattaki zamanlayıcılar iki katıyla, doksan megahertz ile çalışır. APB2 bölücüsü iki olduğunda çevre saati doksan megahertz, zamanlayıcılar ise yüz seksen megahertz olur. Çekirdeğin içindeki SysTick zamanlayıcısı da bu HCLK ile beslenir; yükleme değeri bir milisaniyelik periyot için saat bölü bin eksi bir olarak hesaplanır. Bölücü kuralını bilmek, zamanlayıcı ve haberleşme hesaplarının temelidir.

### 03-S3 · Güç Modları: Sleep, Stop, Standby `ch03-s3`

Pille çalışan bir düğümde işlemci çoğu zaman veri beklemiştir. Cortex-M'de WFI veya WFE komutuyla uyku moduna girilir; ardından PWR_CR kaydındaki LPMS bitleri uyku derinliğini seçer. Sleep modunda yalnızca çekirdek saati durur, çevre birimleri çalışmaya devam eder ve herhangi bir kesme bizi saniyeler değil mikrosaniyeler içinde uyandırır. Stop modunda PLL ve yüksek hızlı osilatörler kapanır, SRAM'in içeriği korunur; uyanmak için harici kesme veya RTC alarmı gerekir. Standby modunda ise bir virgül iki voltluk çekirdek alanı tamamen kapanır; yalnızca yedek alan ve birkaç uyanma pini yaşamaya devam eder. Uyanma sonrası program baştan başlar. Uyku derinliği arttıkça tüketim düşer, uyanma gecikmesi ve bağlam kaybı artar.

### 03-S4 · RTC ve Yedek Alan: Uyuyan Saat `ch03-s4`

Stop veya Standby modunda bile zamanı takip etmek gerekir. Bunun için düşük hızlı harici bir otuz iki bin yedi yüz altmış sekiz hertzlik kristal LSE ve gerçek zaman saati RTC kullanılır. Otuz iki bin yedi yüz altmış sekiz iki üssü on beş olduğu için on beş bitlik bir bölücü tam bir saniyelik darbeyi üretir. RTC_TR ve RTC_DR kayıtları saati ve tarihi ikili kodlu ondalık düzeninde tutar; RTC_PRER ön bölücüleri, RTC_CR ise alarm ve uyanma kesmelerini yönetir. Yedek alan ayrı bir VBAT pininden beslenir; ana güç kesilse bile pille saat çalışmayı sürdürür. Alarm kesmesi çekirdeği uykudan uyandırabilir. Böylece cihaz günlerce suskun kalıp tam zamanında uyanabilir. Örneğin güneş enerjisiyle çalışan bir sensör düğümü bile yıllarca doğru tarih ve saat bilgisini koruyabilir.

### Mini Test

**S1. STM32F446'da 8 MHz HSE için PLLM=4, PLLN=180, PLLP=2 seçildiğinde SYSCLK kaç MHz olur?**

- A) 90 MHz
- B) 180 MHz
- C) 360 MHz
- D) 45 MHz

**Doğru cevap: B.** VCO girişi 8/4 = 2 MHz, VCO çıkışı 2×180 = 360 MHz, sistem saati 360/2 = 180 MHz olur.

**S2. Standby modunu Stop modundan ayıran temel özellik hangisidir?**

- A) Yalnızca çekirdek saatinin durması
- B) SRAM içeriğinin korunması
- C) 1,2 V çekirdek alanının kapanması ve uyanmada programın baştan başlaması
- D) RTC'nin tamamen kapanması

**Doğru cevap: C.** Standby modunda 1,2 V alanı kapanır; yalnızca yedek alan (RTC, yedek SRAM) ve uyanma pinleri kalır. Uyanma bir reset gibi davranır.

## Bölüm 04 — Kesmeler ve Olaylar

*KESMELER · NVIC öncelikleri, EXTI kenarları, ISR kuralları ve gecikme bütçesi.*  
**Sahneler:** 4 · **Kelime:** 380 · **Laboratuvar:** nvic

### 04-S1 · Kesme Nedir? Anlık Müdahale `ch04-s1`

Ana döngü bir işi bitirmeden dış dünyadan gelen acil bir olayı fark etmek için sürekli yoklama yapmak pahalıdır. Kesme mimarisi bu sorunu tersine çevirir: donanım olayı fark eder, çekirdeğe haber verir ve çekirdek mevcut işini güvenle saklayıp kısa bir işleyiciye atlar. İşleyici bitince kaldığı yerden ana döngüye döner. Bir kesmenin tepki süresi, olayın kenarından işleyicinin ilk komutuna kadar geçen süredir; buna kesme gecikmesi denir. Bekleme durumları, daha yüksek öncelikli bir işleyicinin çalışması ve kuyruk bağlama bu gecikmeyi etkiler. Kesmeler sayesinde işlemci boşuna beklemez, enerji tasarrufu yapar ve olaylara mikrosaniyeler içinde yanıt verir. Ancak paylaşılan veriler artık yarış koşuluna açıktır.

### 04-S2 · NVIC: Öncelik, Preemption ve Alt Öncelik `ch04-s2`

Cortex-M4 içindeki NVIC, harici kesmeleri önceliklerine göre yönetir. STM32F4 ailesinde öncelik alanı dört bitliktir; yani on altı farklı öncelik düzeyi kullanılabilir ve sıfır en yüksek önceliktir. SCB_AIRCR kaydındaki PRIGROUP alanı, öncelik bitlerini öncelik ve alt öncelik olarak ikiye böler. Yüksek öncelikli grup, düşük öncelikli grubun işleyicisini kesebilir; aynı gruptaki kesmeler birbirini kesemez, yalnızca sıraya girer. NVIC_IPR kayıtları her kesmenin önceliğini, NVIC_ISER etkinleştirmeyi, NVIC_ISPR ise bekleyen kesmeleri tutar. İki kesme aynı anda gelirse önce yüksek öncelikli olan, eşit öncelikte ise vektör numarası küçük olan çalışır. Öncelik tasarımı, gerçek zamanlı bir sistemin en kritik kararıdır.

### 04-S3 · EXTI ve GPIO Kenarı: Dış Dünyadan Olay `ch04-s3`

Harici kesme hattı EXTI, GPIO pinlerindeki gerilim değişimlerini olaya çevirir. Önce SYSCFG_EXTICR kayıtlarıyla bir hattın hangi porta bağlanacağı seçilir; örneğin PC13 için EXTI13 alanına iki yazılır. Ardından EXTI_IMR kesme maskesini açar, RTSR yükselen kenarı veya FTSR düşen kenarı seçer. Olay gerçekleştiğinde EXTI_PR kaydındaki ilgili bit yükselir ve NVIC'e bekleyen kesme işareti gider. İşleyicide bu biti bir yazarak temizlemek zorunludur; aksi hâlde kesme sürekli yeniden tetiklenir. Mekanik bir düğme basıldığında milisaniyeler süren sıçramalar oluşur; bu yüzden yazılım veya donanım süzgeciyle zıplama giderme yapılır. Nucleo kartındaki B1 düğmesi PC13 pinine bağlıdır ve basıldığında düşük seviyeye çeker.

### 04-S4 · ISR Kuralları ve Gecikme Bütçesi `ch04-s4`

Kesme işleyicileri kısa, öngörülebilir ve bloklamayan kodlardan oluşmalıdır. İçinde printf, dinamik bellek ayırma veya sonsuz bekleme olmamalı; işleyici yalnızca zaman kritik işi yapıp gerisini ana döngüye ya da bir göreve bayrakla devretmelidir. Ana döngüyle paylaşılan değişkenler volatile olarak işaretlenir, çok kelimeli verilerde kesme geçici olarak maskelenir veya atomik tampon kullanılır. Cortex-M'de istisna girişi on iki çevrim sürer; Flash bekleme durumları ve yığın erişimiyle bu süre artar. DWT_CYCCNT sayacı ya da bir GPIO pinini işleyicinin başında ve sonunda faaliyete geçirmek, gecikmeyi osiloskopta ölçmenin en temiz yoludur. Bütçe aşılırsa öncelikleri ve işleyici uzunluğunu yeniden düşünmek gerekir.

### Mini Test

**S1. STM32F4'te 4 bit öncelik alanıyla kaç farklı öncelik düzeyi tanımlanabilir ve hangisi en yüksektir?**

- A) 8 düzey; 7 en yüksek
- B) 16 düzey; 0 en yüksek
- C) 32 düzey; 31 en yüksek
- D) 4 düzey; 1 en yüksek

**Doğru cevap: B.** Dört bit 2⁴ = 16 düzey verir; Cortex-M mimarisinde küçük sayı daha yüksek önceliktir, 0 en yüksektir.

**S2. Bir EXTI kesme işleyicisinde EXTI_PR kaydındaki bekleyen bit temizlenmezse ne olur?**

- A) Kesme bir daha hiç tetiklenmez
- B) İşleyici bitince NVIC otomatik temizler
- C) Kesme sürekli yeniden tetiklenir ve işlemci ana döngüye dönemez
- D) Yalnızca saat frekansı düşer

**Doğru cevap: C.** EXTI_PR biti yazılarak temizlenmelidir (write-1-to-clear). Temizlenmezse bekleyen kesme hemen tekrar oluşur ve işleyiciye yeniden girilir.

## Bölüm 05 — Zamanlayıcılar: PWM, Capture, Encoder

*ZAMANLAYICILAR · Sayacın anatomisinden motor kontrolüne: donanım zamanlayıcıları.*  
**Sahneler:** 5 · **Kelime:** 533 · **Laboratuvar:** timer

### 05-S1 · Donanım Zamanlayıcı: Sayacın Anatomisi `ch05-s1`

Donanım zamanlayıcı, giriş saatini bölen bir ön ölçekleyici PSC, sayan bir CNT ve sayacın üst sınırını belirleyen otomatik yeniden yükleme kaydı ARR'den oluşur. PSC ve ARR sıfır tabanlıdır; yani bölme değeri PSC artı bir, periyot sayısı ARR artı bir olur. Sayaç ARR'ye ulaştığında sıfırlanır ve güncelleme olayı UEV ile SR kaydındaki UIF bayrağı yükselir. STM32F446'da APB2 hattındaki zamanlayıcılar yüz seksen megahertz, APB1 hattındakiler doksan megahertz saat alır. PWM frekansı, zamanlayıcı saatinin PSC artı bir ile ARR artı bir çarpımına bölümüdür. Örneğin yüz seksen megahertz saatle PSC sekiz ve ARR dokuz yüz doksan dokuz seçilirse yirmi kilohertzlik bir PWM elde edilir. Bu sayı, motor sürücülerinin ses ve verim dengesi için yaygın bir seçimdir.

### 05-S2 · PWM: Ortalama Gerilimle Güç Kontrolü `ch05-s2`

Darbe genişlikli modülasyonda çıkış belirli bir frekansta sürekli açılıp kapanır; görev döngüsü yani duty, yüksek sürenin periyoda oranıdır. Karşılaştırma kaydı CCR, sayacın hangi değerinde çıkışın düşeceğini belirler; görev döngüsü CCR bölü ARR artı bir olarak hesaplanır. CCMR kaydı kanalı PWM kipine alır, CCER çıkışı etkinleştirir. Bir LED'in parlaklığı ya da motorun hızı, anahtarlama frekansının üzerindeki atalet sayesinde ortalama gerilimle değişir. Örneğin üç virgül üç voltluk sistemde yüzde otuz görev döngüsü yaklaşık sıfır virgül dokuz dokuz volt ortalama verir. Yarım köprü sürücülerde üst ve alt anahtarların aynı anda iletime girmesini engellemek için ölü zaman, yani dead-time, BDTR kaydındaki DTG alanıyla donanımda eklenir.

### 05-S3 · Input Capture: Darbe Genişliği ve Frekans Ölçümü `ch05-s3`

Zamanlayıcı yalnızca çıkış üretmez; giriş darbelerini de damgalayabilir. Input capture kipinde bir kanal girişindeki seçilen kenar geldiğinde sayacın o anki değeri CCR kaydına kopyalanır. Yükselen kenarı artan kenar olarak ayarlayıp sayacı bu olayda sıfırlarsak ardışık iki okuma arasındaki fark doğrudan periyodu verir. Aynı anda düşen kenarı da yakalayarak darbe genişliğini ölçebiliriz. Yüz seksen megahertzlik sayaçla çözünürlük yaklaşık beş virgül elli altı nanosaniyedir. Hobi servo sinyalleri genellikle elli hertzlik bir periyot içinde bir ile iki milisaniye arasında darbe genişliği kullanır; bu sinyalin ölçümü tipik bir input capture uygulamasıdır. Girdi süzgeci ICF bitleri kısa parazitleri eler. Böylece darbe ölçümü CPU yükü olmadan donanımda tamamlanır.

### 05-S4 · Encoder Modu: Çeyrek Faz Çözümleme `ch05-s4`

Artımlı enkoderler iki kanal, A ve B üretir; bu iki kare dalga arasında çeyrek faz farkı vardır. Hangi kanalın önce geldiği dönüş yönünü belirler. Zamanlayıcının encoder arayüzünü kullanmak için SMCR kaydındaki SMS bitleri üçe ayarlanır; donanım A ve B kenarlarını çözerek CNT sayacını ileri veya geri sayar. Her iki kanalın yükselen ve düşen kenarlarını saydığımızda çeyrek faz çözümlemesiyle çözünürlük dört katına çıkar. Örneğin tur başına beş yüz darbe üreten bir enkoder, dört kat sayımla tur başına iki bin sayı verir. Hız, belirli bir zaman aralığındaki sayı değişiminin dört çarpı darbe sayısı ve süreye bölünmesiyle bulunur. Yön ve konum bilgisi CPU'nun hiçbir kesme yükü olmadan donanımda birikir. Bu, kapalı çevrim motor kontrolünün temelidir.

### 05-S5 · Watchdog: Sistemin Bekçisi `ch05-s5`

Gömülü bir cihaz yıllarca kimsenin müdahalesi olmadan çalışmalıdır; peki bir yazılım hatası sistemi kilitlerse ne olur? Bağımsız watchdog IWDG, kendi düşük hızlı osilatörüyle sayan bir zamanlayıcıdır ve yazılım onu düzenli aralıklarla beslemezse çekirdeği resetler. IWDG_KR kaydına sırasıyla 0xCCCC yazarak başlatır, 0xAAAA yazarak sayacı yeniden yükleriz. Ön bölücü IWDG_PR, yeniden yükleme değeri on iki bitlik IWDG_RLR kaydındadır. Örneğin otuz iki kilohertzlik LSI ile altmış dört ön bölücü ve iki bin dört yüz doksan dokuz yükleme değeri yaklaşık beş saniyelik bir zaman aşımı verir. Pencere watchdog WWDG ise beslemeyi çok erken veya çok geç yapmayı da hata sayar; böylece başıboş döngüleri yakalar. Watchdog, ürün yazılımının son güvenlik ağıdır.

### Mini Test

**S1. 180 MHz zamanlayıcı saatiyle PSC=8 ve ARR=999 için PWM frekansı kaç kHz olur?**

- A) 18 kHz
- B) 20 kHz
- C) 25 kHz
- D) 200 kHz

**Doğru cevap: B.** f = 180 MHz / ((8+1)(999+1)) = 180 000 000 / 9000 = 20 000 Hz = 20 kHz.

**S2. 500 darbe/tur üreten bir artımlı enkoderi dört kat çeyrek faz çözümlemesiyle sayarsak tur başına kaç sayı elde ederiz?**

- A) 500
- B) 1000
- C) 2000
- D) 4000

**Doğru cevap: C.** Her kanalın iki kenarı toplamda 4 kenar/tur yapar: 500 × 4 = 2000 sayı/tur.

## Bölüm 06 — ADC/DAC ve Analog Arayüz

*ANALOG · SAR ADC'den DAC'a, örnekleme zamanından filtreye analog dünyanın kapısı.*  
**Sahneler:** 4 · **Kelime:** 413

### 06-S1 · ADC: Analogu Sayıya Çevirmek `ch06-s1`

Gerçek dünya gerilimleri süreklidir; sayısal dünya ise sonlu sayıda basamak tanır. STM32F446'nın ardışık yaklaşımlı ADC'si on iki bitliktir ve üç virgül üç volt referansla çalıştığında dört bin doksan altı basamak sunar. Bir basamağın karşılığı yaklaşık sekiz yüz beş virgül yedi mikrovolttur. Dönüşüm sırasında giriş önce bir kondansatöre örneklenir, ardından ikili arama mantığıyla en yüksek bitten başlanarak her bit denenir. Kod, giriş geriliminin referansa oranının dört bin doksan beşle çarpımına yaklaşık eşittir; örneğin bir virgül altmış beş volt yaklaşık iki bin kırk sekiz kodu verir. Dönüşüm süresi örnekleme çevrimleriyle on iki çevrimin toplamının ADC saatine bölümüdür. ADC_CR2, SQR1, SMPR1 ve DR kayıtları bu süreci yönetir.

### 06-S2 · Örnekleme, Tarama ve DMA ile ADC `ch06-s2`

Birden çok sensörü tek ADC ile okumak için tarama kipi kullanılır. SQR1, SQR2 ve SQR3 kayıtları sırayla hangi kanalın dönüştürüleceğini belirler; her kanalın örnekleme süresi SMPR kayıtlarıyla ayrı ayrı seçilir. Kaynak empedansı yüksekse örnekleme kondansatörünün dolması daha uzun sürer; bu yüzden örnekleme süresini kısa tutmak ölçüm hatasına yol açar. Dönüşümler tamamlandıkça veri kaydı DR yeni değerle güncellenir; ancak sürekli okuma CPU'yu meşgul eder. Burada DMA devreye girer: her dönüşüm sonunda veri, CPU'ya hiç uğramadan SRAM'deki dairesel bir tampona yazılır. Örnekleme anlarını zamanlayıcının TRGO tetiklemesiyle üretmek, sabit frekanslı ve düşük titremli bir örnekleme sağlar. Örneğin on kilohertz örnekleme, yüz milisaniyede bin nokta demektir.

### 06-S3 · DAC ve Analog Çıkış `ch06-s3`

Sayısal değerleri tekrar analoğa çevirmek için iki kanallı on iki bitlik DAC kullanılır. Çıkış gerilimi, yazılan kodun dört bin doksan beşe bölümünün referans gerilimiyle çarpımıdır. DAC_DHR12R1 kaydına yazılan değer tampon üzerinden DOR çıkış kaydına aktarılır ve tamponlu kip düşük empedanslı bir çıkış sunar. Tek başına DAC çıkışı basamaklı bir merdiven dalgadır; yumuşak bir sinüs elde etmek için zamanlayıcı tetiklemesiyle DMA, önceden hesaplanmış bir sinüs tablosunu DAC'ya akıtır ve ardından alçak geçiren bir RC süzgeç yüksek harmonikleri temizler. Dört yüz kırk hertzlik bir la notası için saniyede kırk dört bin yüz örnek yeterlidir. Böylece bir mikrodenetleyici basit bir sinyal üreteci gibi davranır.

### 06-S4 · Sinyal Zinciri: Filtre, Offset ve Gerçek Sensör `ch06-s4`

ADC'ye bağlanan gerçek bir sensör nadiren doğrudan ideal bir gerilim verir. Önce seviye uyarlama ve tamponlama, ardından aliasing'i önleyen bir RC alçak geçiren süzgeç gelir. Kesim frekansı iki pi çarpı direnç çarpı kondansatör ile bulunur; örneğin bir kiloohm ve yüz nanofarad yaklaşık bin beş yüz doksan hertz kesim frekansı verir. Yazılım tarafında hareketli ortalama veya tek kutuplu IIR süzgeci yüksek frekanslı gürültüyü bastırır. Aşırı örnekleme ve ardından seyreltme, çözünürlüğü birkaç bit daha artırabilir. Sıfır noktası kayması ve kazanç hatası kalibrasyonla düzeltilir. Sıcaklık, nem ve besleme değişimleri de ölçüme yavaşça sızar; bu yüzden iyi bir sürücü katmanı ham kodu fiziksel birime çevirirken filtreyi ve kalibrasyonu birlikte uygular.

### Mini Test

**S1. 12 bitlik ADC, 3,3 V referansla çalışırken 1,65 V giriş için yaklaşık hangi kodu üretir?**

- A) 1024
- B) 2048
- C) 3072
- D) 4095

**Doğru cevap: B.** Kod ≈ Vin/Vref × 4095 = (1,65/3,3) × 4095 ≈ 2047,5; tam orta ölçek 2048 olarak okunur.

**S2. R = 1 kΩ ve C = 100 nF ile kurulan birinci derece RC alçak geçiren süzgecin kesim frekansı yaklaşık kaçtır?**

- A) 159 Hz
- B) 1,59 kHz
- C) 15,9 kHz
- D) 159 kHz

**Doğru cevap: B.** f_c = 1/(2πRC) = 1/(2π × 1000 × 100×10⁻⁹) ≈ 1591,5 Hz ≈ 1,59 kHz.

## Bölüm 07 — Haberleşme: UART, SPI, I²C, CAN

*HABERLEŞME · Çerçeve, saat, adresleme ve hakemlik: dört protokolün mühendislik karşılaştırması.*  
**Sahneler:** 5 · **Kelime:** 595 · **Laboratuvar:** proto

### 07-S1 · UART: Seri Hattın ABC'si `ch07-s1`

UART iki cihaz arasında saat hattı olmadan veri taşıyan basit ve yaygın bir protokoldür. Hat boşta yüksektir; çerçeve bir başlangıç bitiyle başlar, ardından en önemsiz bitten başlayarak veri bitleri, isteğe bağlı eşlik biti ve bir durdurma biti gelir. Alıcı, vericiyle aynı baud hızını ayarlar. STM32'de baud oranı USART_BRR kaydındaki tamsayı ve kesirli alanlarla ayarlanır; örneğin doksan megahertz çevre saatiyle yüz on beş bin iki yüz baud için bölen yaklaşık kırk sekiz virgül seksen üç çıkar ve hata binde birin altında kalır. Sekiz veri biti bir başlangıç ve bir durdurma bitiyle her bayt on bit sürer; yani yüz on beş bin iki yüz baud saniyede on bir bin beş yüz yirmi bayt taşır. Veri kaydı DR, durum kaydı SR'dir.

### 07-S2 · SPI: Saatle Uçan Bitler `ch07-s2`

SPI, dört tel ve ortak bir saat çizgisiyle çok daha yüksek hızlara ulaşır. Ana cihaz SCK saatini üretir, MOSI hattından veri gönderir ve aynı anda MISO hattından veri alır; yani tam çift yönlüdür. Her cihazın ayrı bir seçme hattı NSS vardır; bu yüzden adresleme yerine pin seçimi kullanılır. Saat kutbu CPOL ve saat fazı CPHA dört kip tanımlar; veri çoğunlukla yükselen kenarda örneklenir. Saat hızı çevre saatinin iki üzeri BR artı bir bölümüyle ayarlanır; örneğin doksan megahertz ve bölme on altı yaklaşık beş virgül altı megahertz saat verir. SPI_CR1 kaydı kipi, hızı ve yönü; SPI_SR kaydı bayrakları tutar; SPI_DR ise sekiz veya on altı bitlik kaydırmalı yazmacın tamponudur. Yüksek hızın bedeli daha fazla tel ve her cihaz için ayrı seçme hattıdır.

### 07-S3 · I²C: İki Telle Onlarca Cihaz `ch07-s3`

I²C yalnızca iki tel kullanır: seri veri SDA ve seri saat SCL. Her iki hat da açık toplayıcıdır ve dirençle pozitif beslemeye çekilir; bu sayede bir cihaz hattı yalnızca aşağı çekebilir ve farklı cihazlar aynı hatta zarar vermeden yazışabilir. İletişim ana cihazın SCL yüksekken SDA'yı düşürmesiyle başlar; ardından yedi bitlik adres ve okuma yazma biti gelir, dokuzuncu saatte alıcı onay için SDA'yı çeker. Her bayttan sonra bir onay biti vardır. Tipik bir sensörden kayıt okuma işlemi şöyle ilerler: Adres yaz, kayıt adresi, tekrar başlangıç, adres oku, veri, hayır onayı ve durdurma. Örneğin 0x68 adresli bir ivmeölçerin kimlik kaydı okunduğunda beklenen değer 0x68'dir. Standart kipte yüz kilohertz saatle bit süresi on mikrosaniyedir. Yavaş cihazlar saat hattını tutarak akışı yavaşlatabilir.

### 07-S4 · CAN: Dayanıklı Sayaç Ağı `ch07-s4`

CAN, otomotivden fabrika otomasyonuna kadar elektriksel gürültünün yoğun olduğu ortamlarda kullanılan bir alan yoludur. Fiziksel katmanda iki tel, CAN yüksek ve CAN düşük, aynı sinyali zıt yönde sürer; alıcı farkı ölçtüğü için ortak mod gürültüsü kolayca elenir. Birden çok düğüm aynı hatta eşit hakla erişir; hepsi bir mesaj yollamak istediğinde tanımlayıcının bitlerini tek tek yayınlar ve sıfır baskın biti gönderen düğüm hattı kazanır. Böylece düşük tanımlayıcılı mesaj daha yüksek önceliğe sahip olur ve çakışma veri kaybına yol açmaz. Standart çerçeve başlangıç biti, on bir bitlik tanımlayıcı, veri uzunluğu kodu, veri alanı, on beş bitlik CRC, onay yuvası ve bitiş alanından oluşur. Verici ve alıcı arasında aynı bit düzeyi yakalanmazsa hata çerçevesi yayınlanır ve mesaj tekrarlanır. Bu dayanıklılık onu gerçek zamanlı kontrol ağlarının omurgası yapar.

### 07-S5 · Protokol Seçimi: Hangi Tel, Ne Zaman? `ch07-s5`

Dört protokolün her biri farklı bir mühendislik dengesini temsil eder. UART iki cihaz arasında hata ayıklama, GPS ve modem bağlantıları için idealdir; basittir ama adresleme ve ortak saat sunmaz. SPI en yüksek hızı verir; ekran, SD kart ve yüksek hızlı ADC'lerde tercih edilir, karşılığında daha çok pin ve her cihaz için ayrı seçme hattı ister. I²C az pinle onlarca sensörü aynı hatta bağlar; yavaş ama düzenlidir ve saat hattı sayesinde farklı hızlardaki cihazlarla uyumludur. CAN ise çok düğümlü, gürültülü ve güvenlik kritik ağlarda hakemlik ve hata tespiti sağlar. Seçim yaparken hız, mesafe, pin sayısı, güvenilirlik ve yazılım karmaşıklığını birlikte tartmak gerekir. Doğru protokol, en hızlı olan değil, sistemin gereksinimlerine en temiz karşılık veren protokoldür.

### Mini Test

**S1. 90 MHz USART saatiyle 115200 baud için BRR değeri yaklaşık kaçtır ve hata yüzdesi nedir?**

- A) USARTDIV ≈ 48,83; hata ≈ %0,03
- B) USARTDIV ≈ 78,13; hata ≈ %2
- C) USARTDIV ≈ 24,41; hata ≈ %5
- D) USARTDIV ≈ 115,2; hata ≈ %0

**Doğru cevap: A.** USARTDIV = 90 000 000 / (16 × 115200) ≈ 48,828. Tamsayı 48, kesir 13/16 alınır; gerçekleşen hız 115 235 baud, hata ≈ %0,03.

**S2. I²C üzerinden 0x68 adresli bir cihazın kayıt okuma işleminde adres baytından sonra gelen ilk onay bitini kim verir?**

- A) Ana cihaz
- B) Adreslenen köle cihaz
- C) Her iki cihaz birlikte
- D) Kimse; onay biti yoktur

**Doğru cevap: B.** Adres ve yazma/okuma bitini gönderen ana cihaz hattı bırakır; dokuzuncu saatte adreslenen köle cihaz SDA’yı aşağı çekerek ACK verir.

## Bölüm 08 — DMA, Bellek ve Hata Ayıklama

*DMA & BELLEK · CPU'dan bağımsız veri taşıma, ring buffer, CRC ve SWD/RTT ile gerçek hata ayıklama.*  
**Sahneler:** 4 · **Kelime:** 446 · **Laboratuvar:** ringcrc

### 08-S1 · DMA: CPU'ya El Sıkışmadan Veri Taşımak `ch08-s1`

ADC saniyede yüz binlerce örnek üretirken her örneği kesmeyle CPU'ya kopyalamak işlemcinin neredeyse tamamını tüketir. Doğrudan bellek erişimi, yani DMA, veriyi çevre birimi ile SRAM arasında CPU'nun omzundan taşır. STM32F446'da DMA1 ve DMA2 denetleyicileri, her biri sekiz kanaldan oluşan akışlarla çalışır. Akış yapılandırmasında kaynak adres PAR, hedef adres M0AR, aktarım sayısı NDTR ve kontrol kaydı CR bulunur. CR içindeki MINC hedef adresi artırır, PINC kaynak adresi artırır, CIRC ise tamponu dairesel yapar. Aktarım tamamlandığında veya yarısında kesme üretilebilir. Böylece CPU, ham veri taşımak yerine gelen örnekler üzerinde filtre ve kontrol hesabı yapmaya zaman bulur. DMA tamamlandığında ya da yarım tamponda kesme üretmek, veri kaybı olmadan düşük CPU yüküyle çalışmanın anahtarıdır.

### 08-S2 · Ring Buffer: Kesme ile Ana Döngü Arasında `ch08-s2`

Kesme işleyicisi ile ana döngü arasında veri aktarmanın en sağlam yolu dairesel tampon, yani ring buffer'dır. Sabit boyutlu bir dizide üretici bir yazma konumuna, tüketici bir okuma konumuna sahiptir; ikisi de modülo kapasiteyle ilerler. Kesme üretici, ana döngü tüketicidir. Tek üretici tek tüketici düzeninde, kapasiteye eşit bir sayaç veya bir boş yuva bırakma kuralıyla kilit gerekmeden güvenli çalışma sağlanır. Örneğin yüz on beş bin iki yüz baud hızda her bayt yaklaşık seksen altı virgül sekiz mikrosaniyede gelir; altmış dört baytlık tampon tam yükte ancak beş virgül elli altı milisaniyelik bir pay sunar. Tüketici bu süreden uzun sürerse tampon taşar. Taşma sayacını izlemek ve gerekirse akış kontrolü ya da daha büyük tampon kullanmak gerekir. Dairesel tampon, gerçek zamanlı yazılımın en temel veri yapısıdır.

### 08-S3 · CRC ve Bütünlük: Hataları Yakalamak `ch08-s3`

Haberleşme hattındaki bir bit gürültüyle bozulduğunda alıcı bunu nasıl anlar? Basit toplam kontrolü birbirini götüren iki hatayı kaçırabilir; döngüsel artıklık denetimi yani CRC ise polinom bölmesinin kalanını kullanır ve çok daha güçlü bir sezgi sunar. Veri bitleri bir polinomun katsayıları gibi işlenir; ikili alanda toplama ve çıkarma aynı özel veya işlemidir. CRC-8, CRC-16 ve CRC-32 farklı polinomlar ve başlangıç değerleri kullanır. Standart test dizgisi olan dokuz rakam için doğrulanmış sonuçlar: 0x07 polinomuyla CRC-8 0xF4, başlangıç değeri 0xFFFF olan CRC-16-CCITT 0x29B1, CRC-32 ise 0xCBF43926 değerini verir. Donanım CRC birimi ya da tablo tabanlı yazılım uygulaması aynı sonucu üretmelidir. Alıcı kendi hesapladığı değeri çerçevedekiyle karşılaştırır; uyuşmazsa paketi reddeder.

### 08-S4 · Hata Ayıklama: SWD, RTT ve İzleyici `ch08-s4`

Gömülü yazılımda hatayı geç fark etmek pahalıdır; bu yüzden printf çağrılarıyla seri porta yazmak yerine gerçek hata ayıklama araçları kullanmak gerekir. Cortex-M'de SWD yalnızca iki pin kullanır: SWDIO ve SWCLK. Hata ayıklayıcı bu hat üzerinden belleği okuyabilir, yazabilir, çekirdeği durdurabilir, kırılma noktaları koyabilir ve izleme noktalarıyla bir değişken değiştiğinde durabilir. DWT sayaçları çevrim sayısı ve olay sayımı yapar; ITM ve SWO hattı ya da RTT kanalları kesme uğramadan gerçek zamanlı günlük akışı sağlar. HardFault oluştuğunda yığındaki program sayacı, bağlantı kaydı ve durum kaydı okunarak hatanın hangi komuttan geldiği bulunur. Mantık analizörü ve osiloskop ise pin düzeyindeki zamanlamayı gözle görülür kılar. İyi mühendis, hatayı tahmin etmez; ölçer ve izler.

### Mini Test

**S1. 64 baytlık bir ring buffer 115200 baud (8N1, saniyede 11520 bayt) hızında tam doluyken kaç milisaniyelik tampon payı sağlar?**

- A) 0,56 ms
- B) 5,56 ms
- C) 55,6 ms
- D) 86,8 ms

**Doğru cevap: B.** Baytlar arası süre 1/11520 ≈ 86,8 µs. 64 × 86,8 µs ≈ 5,56 ms eder.

**S2. CRC hesaplarında ikili alanda toplama ve çıkarma işlemi hangi mantık işlemine karşılık gelir?**

- A) AND
- B) OR
- C) XOR (özel veya)
- D) Aritmetik binlik kaydırma

**Doğru cevap: C.** GF(2) üzerinde toplama ve çıkarma aynı işlemdir: XOR. Bu yüzden CRC donanımda basit kaydırmalı yazmaçlarla hesaplanır.

## Bölüm 09 — Gerçek Zamanlılık ve RTOS

*RTOS · Görevler, öncelikler, kuyruklar, mutex'ler ve FreeRTOS ile determinist zamanlama.*  
**Sahneler:** 5 · **Kelime:** 494 · **Laboratuvar:** rtos

### 09-S1 · Gerçek Zaman Nedir? Deadline ve Determinizm `ch09-s1`

Gömülü bir sistemde başarı, ortalama hız değil en kötü durumda zamanında yetişmektir. Sert gerçek zamanlı bir görevde son teslim süresi kaçırıldığında sistem kabul edilemez bir hata vermiş sayılır; yumuşak gerçek zamanlı sistemde ise gecikme kaliteyi düşürür. Bir görev periyodik olarak T sürede bir çalışıyor ve C kadar işlemci kullanıyorsa, işlemci kullanımı C bölü T'dir. Tüm görevlerin kullanım oranları toplamı birden küçük olduğunda bile zamanlama garantisi için öncelik sıralaması ve engellenme süreleri önemlidir. Oran monotonik atamada kısa periyotlu görev daha yüksek öncelik alır. Titreme, yani jitter, periyodun kendisi kadar kritik olabilir. Determinizm, ne zaman çalışacağını önceden bilmektir.

### 09-S2 · Görevler, Durumlar ve Zamanlayıcı `ch09-s2`

FreeRTOS'ta her görev kendi yığınına ve görev kontrol bloğuna sahip bağımsız bir akıştır. Görevler çalışıyor, hazır, engellenmiş veya askıya alınmış durumlarından birinde bulunur. Çekirdek zamanlayıcı, her sistem tikinde SysTick kesmesiyle çalışır ve hazır görevler arasında en yüksek öncelikli olanı seçer. Görev değişimi, Cortex-M portunda PendSV istisnası üzerinden gerçekleşir; böylece bağlam kaydetme yarıda kalmaz. Görevler vTaskDelay veya vTaskDelayUntil ile gönüllü olarak bekleme durumuna geçer; kesme beklemediği sürece düşük öncelikli görev çalışamaz. Tick hızı tipik olarak saniyede bin, yani bir milisaniyedir. xTaskCreate çağrısı görev fonksiyonunu, yığın boyutunu, parametreyi ve önceliği alır. Öncelikler ve yığınlar, RTOS tasarımının iki temel bütçesidir.

### 09-S3 · Kuyruk, Semafor ve Mutex `ch09-s3`

Görevler birbirleriyle paylaşılan değişkenler üzerinden değil, çekirdeğin sunduğu güvenli iletişim nesneleriyle konuşmalıdır. Kuyruk, sabit boyutlu elemanları önce gelen önce çıkar düzeninde taşır; bir görev dolu kuyruğa yazarken diğeri boş kuyruktan okur. Kesme işleyicileri kuyruğa yalnızca FromISR ekli API'lerle yazabilir; bu işlevler gerekirse yüksek öncelikli bir görevi hemen hazır hâle getirir. İkili semafor bir olayın gerçekleştiğini bildirmek, sayma semaforu ise birden çok kaynağın sayısını izlemek için kullanılır. Mutex ise bir kaynağa aynı anda yalnızca bir görevin erişmesini sağlar ve sahibini hatırlar. Kuyruklar ve mutex'ler kopyalama maliyetiyle birlikte değerlendirilmelidir; büyük tamponlar için işaretçi kuyrukları tercih edilir. Doğru senkronizasyon, yarış koşullarının ilacıdır.

### 09-S4 · Priority Inversion ve Gerçek Zamanlı Tasarım `ch09-s4`

Öncelik tersine dönmesi, gerçek zamanlı sistemlerin en sinsi hatalarından biridir. Düşük öncelikli bir görev ortak bir kaynağın kilidini tutarken yüksek öncelikli görev o kaynağı bekler; bu sırada orta öncelikli bağımsız bir görev çalışmaya başlarsa düşük öncelikli görev ilerleyemez ve yüksek öncelikli görev beklemeye devam eder. 1997'de Mars Pathfinder yüzey aracında bu senaryo tekrarlayan watchdog resetlerine yol açmış, çözüm mutex'e öncelik devri eklemek olmuştu. Öncelik devri, kaynağı tutan görevin geçici olarak bekleyen yüksek öncelikli görevin önceliğine yükseltilmesidir. FreeRTOS mutex'leri öncelik devrini destekler; ancak tasarımda kilit sürelerini kısa tutmak, kesmeleri kısa yazmak ve görevleri oran monotonik ilkeyle önceliklendirmek yine de mühendisin sorumluluğudur.

### 09-S5 · FreeRTOS ile Mikrodenetleyici: Gerçek Proje `ch09-s5`

Gerçek bir üründe FreeRTOS'u yapılandırmak, görevleri ve bellek bütçesini birlikte düşünmeyi gerektirir. STM32F446'nın yüz yirmi sekiz kilobaytlık SRAM'i, görev yığınları, kuyruklar, çekirdek denetim yapıları ve boşta kalma görevi arasında paylaşılır. Motor kontrol görevi bir kilohertzde, ekran görevi on hertzde, haberleşme görevi yirmi hertzde çalışabilir; her biri kendi yığın yüksek su işaretini izlemelidir. Kuyruklar ISR ile görevler arasında köprü kurar, mutex paylaşılan I²C veri yolunu korur. SystemView benzeri izleme araçları görev çalışma sürelerini ve bağlam değişimlerini görselleştirir. Heap_4 gibi bir ayırıcı, parçalanmayı sınırlar. İyi bir RTOS tasarımı, her görevin son teslim süresini ölçülebilir kılar ve watch dog'un neden tetiklendiğini tahmin değil kayıtla açıklar.

### Mini Test

**S1. C = 0,4 ms / T = 2 ms ve C = 0,6 ms / T = 4 ms olan iki periyodik görevin toplam işlemci kullanımı nedir?**

- A) %15
- B) %35
- C) %50
- D) %75

**Doğru cevap: B.** U = 0,4/2 + 0,6/4 = 0,2 + 0,15 = 0,35; yani %35. Tek çekirdekte zamanlama için U ≤ 1 koşulu sağlanır.

**S2. Priority inversion (öncelik tersine dönmesi) durumunda FreeRTOS mutex'lerinin sağladığı çözüm nedir?**

- A) Bekleyen yüksek öncelikli görevin önceliğini düşürmek
- B) Kaynağı tutan düşük öncelikli görevi geçici olarak bekleyen yüksek öncelikli görevin önceliğine yükseltmek (öncelik devri)
- C) Kesmeleri tamamen kapatmak
- D) Tüm görevleri aynı önceliğe getirmek

**Doğru cevap: B.** Öncelik devri (priority inheritance), kaynağı tutan görevin geçici olarak yükseltilmesiyle orta öncelikli görevlerin araya girmesini engeller.

## Bölüm 10 — Protokol Tasarımı ve Bootloader

*PROTOKOL & BOOT · Kendi çerçeveni tasarla, durum makinesiyle ayrıştır, güvenle güncelle.*  
**Sahneler:** 4 · **Kelime:** 436

### 10-S1 · Kendi Protokolünü Tasarla: Çerçeveleme `ch10-s1`

Bir UART ya da TCP akışı yalnızca bayt dizisidir; nerede bir mesajın başlayıp bittiğini protokol tasarımı belirler. Basit bir çerçeve, iki baytlık bir eşleme sözcüğüyle başlar: 0xAA ve 0x55. Ardından sürüm, mesaj tipi, yük uzunluğu ve sıra numarası gelir; yükün ardından iki baytlık CRC yer alır. Uzunluk alanı alıcının kaç bayt okuyacağını bilmesini sağlar; eşleme sözcüğü ise gürültüden sonra yeniden hizalama imkânı verir. Yük içinde eşleme dizisi geçebileceğinden ya bayt doldurma ya da uzunluk tabanlı ayrıştırma kullanılır. Çok baytlı alanların hangi bayt sırasıyla gönderildiği açıkça belirtilmelidir. Sürüm alanı, ileride protokolü bozmadan genişletmeyi mümkün kılar. İyi çerçeve tasarımı, hem makine hem de mantık analizörüyle okunabilir olmalıdır.

### 10-S2 · Durum Makinesi: Alıcı Ayrıştırıcı `ch10-s2`

Gelen baytları tek tek işleyen bir alıcı, en temiz şekilde sonlu durum makinesiyle yazılır. Başlangıç durumunda ilk eşleme baytı beklenir; yanlış bayt gelirse durum değişmez. İkinci bayt doğruysa başlık okunmaya başlar. Başlık tamamlandığında uzunluk doğrulanır; makul değilse ya da belirlenen zaman aşımı geçerse makine yeniden eşleme aramaya döner. Yük baytları geldikçe tampona yazılır ve CRC hesaplanır. Son iki bayttan sonra hesaplanan değer çerçevedekiyle karşılaştırılır; doğruysa mesaj hazır kuyruğuna teslim edilir, yanlışsa hata sayacı artırılır. Her durum yalnızca bir sonraki bayta bakar; böylece kod doğrusal, test edilebilir ve bloklamaz olur. Durum geçiş tablosu, aynı protokolün hem C hem Python tarafında birebir uygulanmasını kolaylaştırır. Zaman aşımı, yarım kalan çerçevenin akışı kilitlemesini önler.

### 10-S3 · Bootloader: Kendini Güncelleyen Cihaz `ch10-s3`

Kart sahaya çıktıktan sonra yazılımını güncellemek için bootloader denen küçük bir önyükleme programı kullanılır. Flash belleğin başında duran bootloader, açılışta uygulama geçerliyse ona atlar; güncelleme bayrağı set edilmişse yeni yazılımı kabul eder. STM32F446'nın beş yüz on iki kilobaytlık Flash'ı sektörlere ayrılmıştır; ilk iki sektör yani otuz iki kilobayt bootloader'a ayrılabilir. Uygulama sekiz sıfır seksen bin adresinden başlar ve vektör tablosunu oraya taşımak için SCB_VTOR kaydına bu adres yazılır. Gelen parçalar Flash'a yazılmadan önce FLASH_KEYR kaydına iki anahtar değeri yazılarak kilit açılır, sektör silinir ve CR kaydındaki programlama bitiyle yazma yapılır. Her yazma sonrası BSY biti beklenir. İşlem sonunda tüm görüntünün CRC'si veya kriptografik özeti doğrulanır ve bayrak onaylanır.

### 10-S4 · Güvenilir Yükseltme: A/B, İmza ve Geri Alma `ch10-s4`

Güncelleme sırasında elektrik kesilirse cihaz tuğlaya dönüşmemelidir. Bunun endüstri standardı çözümü A ve B adlı iki uygulama yuvasıdır. Cihaz bir yuvada çalışırken yeni görüntü diğer yuvaya yazılır ve başlığındaki imza ile özet doğrulanır. İmza, üreticinin özel anahtarıyla atılır ve cihazdaki genel anahtarla kontrol edilir; böylece yalnızca yetkili yazılım kabul edilir. Doğrulama başarılıysa önyükleyici yeni yuvayı seçer ve yeniden başlatır. Yeni görüntü açılışta kendini onaylayana kadar geri alma sayacı korunur; sistem açılmazsa önyükleyici eski yuvaya geri döner. Sürüm numarası tek yönlü bir sayaçla izlenerek eski ve güvenlik açığı içeren yazılıma dönüş engellenir. Aynı anda güvenli önyükleme zinciri, değiştirilemez kök güvenden başlayarak bootloader ve uygulamayı doğrular. Böylece OTA, hem güvenli hem de kesintiye dayanıklı olur.

### Mini Test

**S1. STM32F446'da uygulama 0x08008000 adresinden başlayacaksa vektör tablosunun doğru okunması için hangi kayıt ayarlanmalıdır?**

- A) SCB->VTOR
- B) RCC->CFGR
- C) GPIOA->MODER
- D) NVIC->ISER

**Doğru cevap: A.** SCB_VTOR vektör tablosu ofset kaydıdır. Uygulama Flash'ta farklı bir adresten başladığında buraya uygulamanın vektör tablosu adresi yazılır.

**S2. A/B yükseltme şemasında yeni görüntünün açılışta kendini onaylamaması durumunda ne olur?**

- A) Cihaz kalıcı olarak kilitlenir
- B) Önyükleyici önceki çalışan yuvaya geri döner
- C) Yeni görüntü zorla çalıştırılmaya devam eder
- D) Flash tümüyle silinir

**Doğru cevap: B.** A/B şemasının amacı budur: yeni yazılım test edilene kadar eski yuva dokunulmadan kalır; başarısız açılışta önyükleyici geri alma yapar.

## Bölüm 11 — Düşük Güç, Güvenlik ve Ürünleşme

*ÜRÜNLEŞME · Pil ömründen güvenli önyüklemeye, üretim testinden OTA'ya sahaya çıkış.*  
**Sahneler:** 4 · **Kelime:** 417

### 11-S1 · Pil Ömrü Mühendisliği: Enerji Bütçesi `ch11-s1`

Bir düğümün pil ömrü, ortalama akım tüketimiyle doğrudan ters orantılıdır. Ortalama akımı bulmak için her modun akımı, o modda geçirdiği süreyle çarpılır ve toplam periyoda bölünür. Örneğin düğüm on saniyelik periyodun yüzde doksan dokuzunda on mikroamper uyurken yalnızca yüz milisaniye boyunca otuz miliamper çekiyorsa ortalama akım yaklaşık üç yüz on mikroamper olur. İki yüz yirmi miliamper-saatlik bir madeni para pili bu yükle yaklaşık yedi yüz on saat, yani otuz güne yakın dayanır. Bu yüzden tasarımda uyanma süresini kısaltmak, sensörleri güç kapılarıyla kapatmak ve regülatörün kendi tüketimini düşürmek kritik önem taşır. Enerji bütçesi, pil seçimiyle değil mimariyle kazanılır veya kaybedilir.

### 11-S2 · Güvenli Önyükleme ve Güven Kökü `ch11-s2`

Bir ürünün güvenliği, ilk komutun çalıştığı andan itibaren başlar. Güvenli önyükleme zincirinde değiştirilemez bir kök güven, önce bootloader'ın ardından uygulamanın özetini ve imzasını doğrular. Bu zincirdeki bir halka doğrulanamazsa sistem uygulamaya geçmez. STM32F4'te okuma koruması seviyeleri, hata ayıklama portunun üretim kartlarında kilitlenmesini sağlar; ikinci seviye geri döndürülemez ve yalnızca güvenilir geliştirme akışında kullanılmalıdır. Anahtarların yongada güvenli biçimde saklanması, yani güvenli öğe veya korumalı birim, sahada kurtarma saldırılarına karşı koruma sunar. Cortex-M23 ve M33 çekirdekleri TrustZone-M ile güvenli ve güvenli olmayan dünyaları donanımda ayırır. Akıllı kartlar bu güven zincirinin en olgun örneklerindendir. Güvenlik sonradan eklenen bir özellik değil, ürün mimarisinin parçasıdır.

### 11-S3 · Ürünleşme: Test, Kalibrasyon ve Üretim `ch11-s3`

Prototipte çalışan bir kart, ürüne dönüşmek için üretim testinden geçmelidir. Tasarım aşamasında test noktaları, SWD başlığı ve seri numarası yazma yolu düşünülür. Fabrikada kartlar bir test fikstürüne yerleştirilir; pogo pinlerle güç verilir, SWD üzerinden ürün yazılımı yüklenir ve kalibrasyon sabitleri yazılır. Ardından kendi kendini test eden rutinler GPIO, ADC, saat ve haberleşme hatlarını kontrol eder; sonuçlar seri numarasıyla kayıt altına alınır. Kalibrasyon verileri kazanç ve ofset düzeltmelerini içerir; CRC ile korunur ve okunamazsa güvenli varsayılan değerler kullanılır. Isıl yaşlandırma, ESD ve EMC testleri ürünün saha güvenilirliğini ölçer. Seri üretimde her kartın geçtiği istasyonlar ve test sonuçları izlenebilir olmalıdır. İyi mühendislik, hatayı sahada değil hatta yakalar.

### 11-S4 · OTA, Güvenlik ve Saha Güncellemeleri `ch11-s4`

Sahadaki binlerce cihaza yazılım göndermek, tek bir kartı programlamaktan farklı bir disiplindir. Sunucu yeni yazılımı imzalar, sürüm ve cihaz uyumluluğunu ekler; cihaz paketi indirir, imzayı doğrular, yedek yuvaya yazar ve yeniden başlayarak kendini onaylar. Güncellemeler dalga dalga yayılır: önce küçük bir pilot grup, ardından tüm filo. Her cihazdan alınan açılış ve hata telemetrisi, sorun çıktığında otomatik geri almayı tetikler. Avrupa Birliği'nin 2024 yılında yürürlüğe giren Siber Dayanıklılık Yasası, bağlantılı ürünlerde güvenlik açıklarının yönetilmesini ve güncelleme desteğini zorunlu kılar. Bu yüzden güncelleme kanalı, güvenli önyükleme ve telemetri birlikte tasarlanmalıdır. Güvenlik yalnızca kodu değil, ürünün tüm yaşam döngüsünü kapsar. Sahadaki her cihazın hangi sürümü çalıştırdığını bilmek, güvenlik açığı çıktığında dakikalar içinde doğru karar vermenizi sağlar.

### Mini Test

**S1. 220 mAh pille ortalama 310 µA çeken bir düğüm yaklaşık kaç saat çalışır?**

- A) 71 saat
- B) 710 saat
- C) 7 100 saat
- D) 71 gün

**Doğru cevap: B.** t = 220 mAh / 0,31 mA ≈ 709,7 saat ≈ 29,6 gün. Cevap 710 saattir.

**S2. Güvenli önyükleme zincirinde "güven kökü" (Root of Trust) neyi ifade eder?**

- A) Kullanıcı şifresinin bulunduğu metin dosyası
- B) Değiştirilemeyen ve doğrulama zincirinin başladığı güvenilir donanım/yazılım temeli
- C) UART hattının baud hızı
- D) Pil geriliminin alt sınırı

**Doğru cevap: B.** Güven kökü, değiştirilemeyen bir donanım veya ROM bileşenidir; önyükleme zincirindeki her imza doğrulaması ondan türetilen güvene dayanır.

## Bölüm 12 — Saha: Motor, Sensör, Kontrol

*SAHA · Kapalı çevrim PID'den insansız hava aracı uçuş kontrolcüsüne gerçek proje.*  
**Sahneler:** 4 · **Kelime:** 411

### 12-S1 · Kapalı Çevrim: Sensörden PWM'e `ch12-s1`

Bir motorun hızını sabit tutmak için hedef hız ile ölçülen hız arasındaki farkı sürekli azaltan kapalı çevrim bir denetleyici kurarız. Referans hız ile enkoderden okunan gerçek hız çıkarılır ve hata hesaplanır. Denetleyici bu hataya göre bir PWM görev döngüsü üretir; H köprüsü motoru besler. Motor döndükçe enkoder darbeleri geri besleme olarak döner ve çevrim kapanır. Döngü ne kadar hızlı koşarsa gecikme o kadar azalır; ancak ölçüm gürültüsü türeve yansıyabilir. Akım sensörü aşırı yükü, sıcaklık sensörü ise motor ısınmasını izler. Endüstride bu yapı fırçasız doğru akım motorlarında alan yönlendirmeli kontrolle daha da inceltilir. Kapalı çevrim, belirsiz yük ve sürtünme koşullarında bile hedefe sadık kalmayı sağlar.

### 12-S2 · PID Ayrık Zamanlı: P, I, D ve Anti-Windup `ch12-s2`

PID denetleyicinin çıkışı üç terimin toplamıdır: hata ile orantılı oransal terim, hatanın zaman içindeki birikimiyle ilgili integral terimi ve hatanın değişim hızına bakan türev terimi. Sayısal sistemde bu ifade ayrık zamanda yazılır; integral toplamla, türev ardışık iki hata farkının örnekleme süresine bölümüyle yaklaşık hesaplanır. Oransal terim yanıtı hızlandırır ama tek başına kalıcı hata bırakır; integral bu hatayı sıfırlar; türev ise aşmayı azaltır ve sönümleme ekler. Çıkış sınırına ulaşıldığında integral teriminin körü körüne büyümesini engellemek için anti-windup uygulanır. Örnekleme süresi bir milisaniye olan bir hız döngüsünde katsayılar deneme ve Ziegler-Nichols gibi yöntemlerle ayarlanabilir. Kazançlar yükseldikçe salınım riski artar; iyi ayar, hızlı ama kararlı bir yanıt bulmaktır.

### 12-S3 · Sensör Füzyonu ve Kalibrasyon `ch12-s3`

İvmeölçer yerçekimi yönünü uzun vadede doğru ölçer ama titreşimden çok etkilenir; jiroskop ise açısal hızı temiz ölçer fakat zamanla sürüklenir. Tamamlayıcı süzgeç, jiroskobun kısa vadeli hassasiyetiyle ivmeölçerin uzun vadeli kararlılığını tek bir açı tahmininde birleştirir. Her örneklemede önce jiroskop hızıyla açı ilerletilir, ardından ivmeölçerden hesaplanan açıyla küçük bir düzeltme yapılır; tipik olarak ağırlık yüzde doksan sekiz jiroskoba, yüzde iki ivmeölçere verilir. Sensörlerin sıfır kayması ve ölçek hataları üretimde veya açılışta kalibre edilir. Barometre basıncından yükseklik hesaplanmak istendiğinde deniz seviyesi basıncına göre standart atmosfer formülü kullanılır. Kalibrasyon ve füzyon olmadan ham sensör verisi gürültülü ve yanıltıcıdır; doğru tahmin, iyi modelle başlar.

### 12-S4 · Gerçek Proje: İnsansız Hava Aracı Uçuş Kontrolcüsü `ch12-s4`

Şimdi öğrendiğimiz parçaları bir uçuş kontrolcüsünde birleştirelim. STM32F4 sınıfı bir mikrodenetleyici, SPI üzerinden yüksek hızda okuyan bir atalet ölçüm birimi, dört motor sürücüsüne PWM veya DShot sinyali üreten zamanlayıcılar, telemetri için UART ve kayıt için Flash bellek barındırır. Açı kontrol döngüsü tipik olarak birkaç yüz hertzden birkaç kilohertz'e kadar koşar; her turda jiroskop okunur, füzyon güncellenir, PID hesaplanır ve motor çıkışları güncellenir. Döngü bütçesi aşılırsa araç titreşir ya da kararlılığını yitirir. Watchdog, düşük pil alarmı ve motor kesme güvenlik katmanları hayati önemdedir. Bu proje; saat ağacı, kesme, zamanlayıcı, ADC, DMA, protokol ve gerçek zamanlı yazılımı tek bir kartta birleştirir. Artık sıra sizde.

### Mini Test

**S1. Ayrık zamanlı PID'de türev terimi hangi ifadeyle yaklaşık hesaplanır?**

- A) Kd × e[k]
- B) Kd × (e[k] − e[k−1]) / Δt
- C) Ki × Σ e[k] × Δt
- D) Kp × Δt

**Doğru cevap: B.** Türev, hatanın bir örnekteki değişiminin örnekleme süresine bölümüyle yaklaşık alınır: (e[k] − e[k−1])/Δt.

**S2. Tamamlayıcı süzgeçte jiroskop ve ivmeölçer neden birlikte kullanılır?**

- A) Jiroskop uzun vadede kararlıdır, ivmeölçer kısa vadede gürültüsüzdür
- B) Jiroskop kısa vadede hassastır ama sürüklenir; ivmeölçer uzun vadede kararlıdır ama titreşimden etkilenir
- C) İkisi de aynı fiziksel büyüklüğü ölçer ve birbirinin yedeğidir
- D) Sadece maliyeti düşürmek için kullanılır

**Doğru cevap: B.** Tamamlayıcı süzgeç, jiroskobun yüksek frekanslı hassasiyeti ile ivmeölçerin yerçekimi referanslı düşük frekanslı kararlılığını birleştirir.
