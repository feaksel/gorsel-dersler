# SUNUM METNİ — Sıfırdan FPGA'e: Kapıdan RISC-V'e

> Bu dosya `src/data/chapters/ch00.js` … `ch12.js` içindeki anlatım metinleri ve mini test sorularından üretilmiştir. Seslendirme (`public/audio/chXX-sY.mp3`) bu metinlerden `scripts/generate_audio.py` ile üretilir; süreler `public/audio/manifest.json` kayıtlarıdır.

- **Bölüm:** 13 · **Sahne:** 56 · **Toplam ses:** 44:08 (2647.6 sn = 44.13 dk) · **Kelime:** 5696
- **Ses motoru:** `yazgi-tts-1` · **Ses:** `yazgi:male-01` · **Biçim:** 96 kbps mono MP3

## İçindekiler

- [Bölüm 00 · Dijital Dünyaya Giriş](#bölüm-00--dijital-dünyaya-giriş)
- [Bölüm 01 · Boolean Cebri ve Kapılar](#bölüm-01--boolean-cebri-ve-kapılar)
- [Bölüm 02 · Birleşimsel Devreler](#bölüm-02--birleşimsel-devreler)
- [Bölüm 03 · Ardışıl Devreler ve FSM](#bölüm-03--ardışıl-devreler-ve-fsm)
- [Bölüm 04 · Zamanlama, Metastabilite ve CDC](#bölüm-04--zamanlama-metastabilite-ve-cdc)
- [Bölüm 05 · FPGA Mimarisi](#bölüm-05--fpga-mimarisi)
- [Bölüm 06 · HDL: Sentezlenebilir Verilog](#bölüm-06--hdl-sentezlenebilir-verilog)
- [Bölüm 07 · Simülasyon ve Doğrulama](#bölüm-07--simülasyon-ve-doğrulama)
- [Bölüm 08 · Pipeline ve Performans](#bölüm-08--pipeline-ve-performans)
- [Bölüm 09 · Bellek ve Arayüzler](#bölüm-09--bellek-ve-arayüzler)
- [Bölüm 10 · İşlemci Tasarımı: RV32I](#bölüm-10--i-şlemci-tasarımı-rv32i)
- [Bölüm 11 · Riskler, Önbellek ve SoC](#bölüm-11--riskler-önbellek-ve-soc)
- [Bölüm 12 · Sentez, STA ve Kart Üzerinde](#bölüm-12--sentez-sta-ve-kart-üzerinde)

---

## Bölüm 00 · Dijital Dünyaya Giriş

> **Etiket:** AÇILIŞ · **Süre:** 2:20 · **Sahne:** 3

_Sürekli bir dünyadan iki kararlı seviyeye: ölçüm, gürültü payı ve neden FPGA?_

### 00 · Sahne 1 — Analog Dünyadan Bitlere  `ch00-s1` · 0:44 · 96 kelime

Bir mikrofonun önünde konuştuğunuzu düşünün. Hava basıncı sürekli değişiyor; mikrofon bu değişimi sürekli bir gerilime çeviriyor. Bu gerilimin her an sonsuz sayıda olası değeri vardır. Dijital sistem ise yalnızca iki kararlı durumu tanır: sıfır ve bir. Aradaki köprü analog-dijital çeviricidir. Önce belirli aralıklarla örnek alır, sonra her örneği sonlu sayıda seviyeye yuvarlar. Saniyede kırk dört bin yüz örnek ve on altı bitlik çözünürlük, ses için altmış beş bin beş yüz otuz altı ayrı seviye demektir. Bitlere dönüştüğümüzde bilgi artık kopyalanabilir, saklanabilir ve gürültüye karşı daha dayanıklı olur. Bu çevrimin ilk adımı örnekleme, ikincisi kuantizasyon ve kodlamadır.

### 00 · Sahne 2 — Lojik Seviyeler ve Gürültü Payı  `ch00-s2` · 0:46 · 93 kelime

Dijital dünyada sıfır ve bir soyut kavramlardır; gerçekte voltajlarla temsil edilirler. Üç virgül üç voltluk bir ailede girişin mantıksal sıfır sayılması için sıfır virgül sekiz voltun altında, mantıksal bir sayılması için iki voltun üstünde olması gerekir. Çıkışlar ise sıfır için sıfır virgül dört voltun altına, bir için iki virgül dört voltun üstüne iner. Aradaki boşluklar gürültü payıdır: kötü niyetli parazit, seviyeyi karar eşiğinden uzak tutar. Yüksek gürültü payı, güvenilir dijital sistemin ilk şartıdır. Bu seviyeleri üreten aygıt, 1947'de Bell Laboratuvarları'nda icat edilen transistördür. Böylece dijital tasarım, voltajın kesin değeriyle değil, güvenli bantlarla ilgilenir.

### 00 · Sahne 3 — Neden FPGA?  `ch00-s3` · 0:51 · 97 kelime

Aynı mantığı üç farklı yolla kurabilirsiniz. İşlemci, hazır donanımı üzerinde yazılımı sırayla çalıştırır: esnektir ama her komut için birkaç çevrim harcar. ASIC, tam istediğiniz devreyi silikondan döker: en hızlı ve en verimli çözümdür, ancak tasarım aylar sürer ve milyonlarca dolarlık başlangıç maliyeti ister. FPGA ise içindeki yapılandırılabilir mantık bloklarını ve yönlendirme ağını bir bit akışıyla yeniden bağlar. Üzerine istediğiniz paralel devreyi kurar, dakikalar içinde yeniden programlar, hatayı düzeltebilirsiniz. Bu yüzden prototipler, haberleşme sistemleri ve küçük seriler için vazgeçilmezdir. Şimdi kapıdan başlayıp kendi RISC-V işlemcimize kadar ilerleyeceğiz. Bu ders boyunca her adımı canlı devreler ve dalga formlarıyla izleyeceğiz.

### 00 · Mini Test

**S1. Analog bir ses sinyalini dijitale çevirirken ilk yapılan işlem hangisidir?**

- A) Sinyali belirli zaman aralıklarında örneklemek  ✅
- B) Sinyalin frekansını yarıya indirmek
- C) Her örneği iki bitlik sayıya çevirmek
- D) Gürültüyü tamamen yok etmek

> **Açıklama:** Analog-dijital çeviricide önce örnekleme (zamanda ayrıklaştırma), ardından kuantizasyon (genlikte sonlu seviyeye yuvarlama) ve kodlama gelir.

**S2. ASIC ile FPGA’yı başlangıç maliyeti ve esneklik açısından karşılaştıran ifade hangisidir?**

- A) FPGA’nın başlangıç maliyeti ASIC’ten çok daha yüksektir.
- B) ASIC yeniden programlanabilir, FPGA ise üretim sonrası değiştirilemez.
- C) ASIC yüksek başlangıç maliyeti ve uzun tasarım süresi karşılığında en yüksek verimi verir; FPGA ise sonradan yeniden programlanabilir.  ✅
- D) FPGA yalnızca yazılım geliştirmek için kullanılır, donanım ezmez.

> **Açıklama:** ASIC’te silikon maskeleri pahalıdır ve tek seferliktir; FPGA’da mantık blokları ve yönlendirme SRAM tabanlı yapılandırma bitleriyle değiştirilebilir.

---

## Bölüm 01 · Boolean Cebri ve Kapılar

> **Etiket:** BOOLEAN & KAPILAR · **Süre:** 2:54 · **Sahne:** 4 · **Lab:** `gates`

_Sıfır ve birin cebri; AND, OR, NOT’tan NAND’ın evrenselliğine ve CMOS transistörlerine._

### 01 · Sahne 1 — Boolean Cebri ve Üç Temel Kapı  `ch01-s1` · 0:44 · 98 kelime

Dijital tasarımın alfabesi yalnızca iki harften oluşur: sıfır ve bir. George Boole'un on dokuzuncu yüzyılda kurduğu mantık cebri, bu iki değer üzerinde üç temel işlem tanımlar. AND, yani VE işlemi, ancak bütün girişler bir ise bir verir; çarpma gibi yazılır. OR, yani VEYA işlemi, girişlerden en az biri bir ise bir verir; toplama gibi yazılır. NOT ise girişi ters çevirir. Üç değişkenli bir fonksiyonun doğruluk tablosu sekiz satırdır; her satır bir minterimi, yani o girdi birleşimini temsil eder. Devre tasarımı, işte bu tabloyu en az kapıyla gerçekleştirme sanatıdır. Bir kapının giriş sayısı arttıkça doğruluk tablosunun satırları ikiye katlanır.

### 01 · Sahne 2 — De Morgan ve NAND’ın Evrenselliği  `ch01-s2` · 0:43 · 84 kelime

De Morgan yasaları, bir AND kapısını çevirileriyle birlikte OR'a dönüştürmenin yolunu gösterir: çarpımın tersi, terslerin toplamına eşittir. Aynı şekilde toplamın tersi de terslerin çarpımıdır. Bu kural, devre şemalarındaki kabarcıkları istediğiniz gibi taşımanızı sağlar. Daha şaşırtıcı olan NAND'ın evrenselliğidir: yalnızca NAND kapıları kullanarak NOT, AND ve OR üretebilirsiniz; dolayısıyla her dijital devreyi kurabilirsiniz. 7400 serisi bir tümleşik devrede dört adet iki girişli NAND kapısı bulunur. Bu yüzden NAND, mantık devrelerinin en çok kullanılan yapı taşıdır. Bir tümleşik devre içindeki bütün kapılar aynı NAND ailesinden üretilebilir.

### 01 · Sahne 3 — CMOS Kapılarının İçi  `ch01-s3` · 0:43 · 96 kelime

Bir CMOS evirici iki tür transistörle kurulur. Üstteki PMOS, giriş sıfır olduğunda iletir ve çıkışı pozitif besleme gerilimine bağlar. Alttaki NMOS, giriş bir olduğunda iletir ve çıkışı toprağa çeker. Kararlı durumda bu iki yol aynı anda açık olmadığı için neredeyse hiç sürekli akım akmaz; CMOS'un düşük güç tüketiminin sırrı budur. NAND kapısında PMOS'lar paralel, NMOS'lar seri bağlanır; böylece girişlerden biri sıfır olduğunda çıkış yukarı çekilir. Kapının gecikmesi, yük kapasitesini doldurabilme hızına bağlıdır; güçlü sürücü daha hızlıdır. Giriş gerilimi eşiği geçerken kısa süre her iki transistör de iletime girer; bu kısa devre akımı dinamik gücün bir parçasıdır.

### 01 · Sahne 4 — Karnaugh Haritası ve Sadeleştirme  `ch01-s4` · 0:44 · 98 kelime

Doğruluk tablosundan devreye giden en kısa yol Karnaugh haritasıdır. Değişkenler satır ve sütunlara Gray koduyla dizer: komşu hücreler yalnızca bir bitte farklıdır. Tablodaki birleri ikili, dörtlü ya da sekizli gruplar hâlinde çerçeveleriz; her grup, değişen değişkeni eleyip tek bir çarpım terimi bırakır. Örneğin A'nın tersi çarpı B ile A çarpı B terimleri, B tek başına kalacak şekilde sadeleşir. Daha az terim ve daha az değişken, daha az kapı, daha az gecikme ve FPGA'da daha az LUT demektir. Bulguların en sade hâlini doğrulamak için cebirsel dönüşümlerle de karşılaştırmak gerekir. Büyük fonksiyonlarda sezgisel gruplama yerine algoritmalar en sade kapsamayı arar.

### 01 · Mini Test

**S1. Yalnızca NAND kapıları kullanarak hangi devreler kurulabilir?**

- A) Yalnızca AND ve OR kapıları
- B) Yalnızca toplama devreleri
- C) Herhangi bir Boolean fonksiyonu ve herhangi bir dijital devre  ✅
- D) Yalnızca NOT kapısı; diğer kapılar transistör ister

> **Açıklama:** NAND evrensel bir kapıdır: NOT, AND, OR ve tümleşik olarak her Boolean fonksiyonu NAND kapılarıyla gerçekleştirilebilir. Bu yüzden teknoloji kütüphanelerinin temelidir.

**S2. Karnaugh haritasında dört hücreli bir grup neden bir değişkeni eler?**

- A) Grup içindeki birlerin hepsi aynı çıktı değerine sahip olduğu için
- B) Grup boyunca ilgili değişken hem sıfır hem bir değerini alıp terimden düştüğü için  ✅
- C) Dört hücre her zaman dört değişkene karşılık geldiği için
- D) Gray kodunda bütün değişkenler aynı anda değiştiği için

> **Açıklama:** 2 elemanlı grupta 1, 4 elemanlı grupta 2, 8 elemanlı grupta 3 değişken elenir; çünkü grup içinde o değişkenin her iki değeri de görülür ve cebirsel olarak X + X′ = 1 olur.

---

## Bölüm 02 · Birleşimsel Devreler

> **Etiket:** BİRLEŞİMSEL DEVRELER · **Süre:** 3:02 · **Sahne:** 4 · **Lab:** `gates`

_MUX, decoder, toplayıcı, ALU ve PLA: çıktının yalnızca bugünün girdisine bağlı olduğu devreler._

### 02 · Sahne 1 — MUX ve Decoder  `ch02-s1` · 0:44 · 102 kelime

Bir çoklayıcı, yani MUX, birden çok veri girişinden yalnızca birini seçip çıkışa aktarır. Dört girişli bir MUX'un seçim uçları iki bittir; seçim kodu hangi girişin geçeceğini belirler. İçeride her giriş bir AND kapısıyla kapılanır, dört yol bir OR kapısında birleşir. Seçim bitleri n ise MUX'un 2 üzeri n girişi olur. Decoder ise bunun tersini yapar: n bitlik kodu alıp 2 üzeri n çıkıştan yalnızca birini etkinleştirir. İki girişli bir decoder, dört ayrı kayıtçının ya da bellek bankasının adresini seçmek için kullanılır. MUX ve decoder, veri yollarının trafik polisleridir. MUX’lar işlemcinin veri yolunda ALU girişlerini ve kayıt yollarını seçmek için her yerde kullanılır.

### 02 · Sahne 2 — Yarım ve Tam Toplayıcı  `ch02-s2` · 0:45 · 105 kelime

İki biti toplamak için yarım toplayıcı yeterlidir: toplam biti XOR ile, elde biti AND ile bulunur. Ancak gerçek toplamada alt basamaktan gelen bir elde daha vardır. Tam toplayıcı üç giriş alır: A, B ve elde girişi. Toplam, üç girişin XOR'udur; elde çıkışı ise A ve B'nin birlikte bir olduğu ya da elde girişinin ikisinden biriyle birlikte bir olduğu durumda bir olur. Sekiz satırlık doğruluk tablosunu Ezberlemek yerine, iki yarım toplayıcıyı art arda bağlayarak da kurabilirsiniz. Dört bitlik bir toplayıcı için dört tam toplayıcıyı basamak basamak zincirlersiniz; buna dalgalı elde, yani ripple-carry denir. Elde girişi ve elde çıkışı sayesinde aynı blok, istediğiniz genişlikte zincirleme toplama yapar.

### 02 · Sahne 3 — Ripple-Carry’den Carry-Lookahead’a  `ch02-s3` · 0:43 · 98 kelime

Dalgalı elde toplayıcının zayıf noktası, eldenin her basamakta bir öncekini beklemesidir. Dört bit için en kötü durumda dört kapı gecikmesi, otuz iki bit için otuz iki basamak boyunca yayılan bir zincir oluşur. Elde ileriye bakma, yani carry-lookahead devresi bu zinciri kırar. Her basamak kendi üretme ve yayma sinyalini hesaplar: üretme A çarpı B, yayma A XOR B'dir. Böylece her elde, önceki eldeleri beklemeden paralel olarak hesaplanır. Karşılığında daha fazla kapı ve daha karmaşık yönlendirme gerekir. Tasarımda hız, alan ve gecikme arasındaki bu ödünleşim her yerde karşımıza çıkacak. Pratikte dört, sekiz ve otuz iki bitlik toplayıcılar kademeli olarak birleştirilir.

### 02 · Sahne 4 — ALU ve PLA  `ch02-s4` · 0:50 · 100 kelime

Aritmetik mantık birimi, yani ALU, bir işlem seçme koduna göre toplama, çıkarma, AND, OR, XOR ve karşılaştırma yapar. Girişlerindeki iki kelime bütün işlem birimlerine paralel gider; bir MUX sonucu seçer. Ayrıca sıfır, negatif, elde ve taşma bayrakları üretilir; dallanma kararları bu bayraklara bakar. Programlanabilir mantık dizisi PLA ise iki katmanlıdır: önce bir AND düzlemi çarpım terimlerini üretir, ardından OR düzlemi bunları toplar. Düzlemlerdeki kesişim noktaları programlanarak herhangi bir iki seviyeli AND-OR fonksiyonu elde edilir. CPLD'lerin ataları olan bu yapı, düzenli gecikme ve geniş fonksiyon kapasitesi sunar. Kontrol birimi de hangi işlemin seçileceğini belirleyen kodları üretir ve bayrakları dallanma mantığına taşır.

### 02 · Mini Test

**S1. 8 girişli bir çoklayıcının kaç seçim bitine ihtiyacı vardır?**

- A) 2
- B) 3  ✅
- C) 4
- D) 8

> **Açıklama:** n seçim biti 2^n girişi adresleyebilir. 2^3 = 8 olduğundan 8:1 MUX için 3 seçim biti gerekir.

**S2. Tam toplayıcıda elde çıkışı (Cout) için doğru ifade hangisidir?**

- A) Cout = A ⊕ B ⊕ Cin
- B) Cout = A·B + Cin·(A ⊕ B)  ✅
- C) Cout = A + B + Cin
- D) Cout = (A ⊕ B)·Cin

> **Açıklama:** Toplam S = A ⊕ B ⊕ Cin’dir. Elde çıkışı, A ve B’nin ikisi de 1 ise ya da alt basamaktan elde (Cin) gelip A ile B’den biri 1 ise oluşur: Cout = AB + Cin(A ⊕ B).

---

## Bölüm 03 · Ardışıl Devreler ve FSM

> **Etiket:** ARDİŞIL DEVRELER · **Süre:** 3:36 · **Sahne:** 5 · **Lab:** `fsm`

_Hafızanın doğuşu: latch, flip-flop, sonlu durum makineleri, vardiya yazmacı ve sayaç._

### 03 · Sahne 1 — Latch’ten Flip-Flop’a  `ch03-s1` · 0:42 · 94 kelime

Şimdiye kadarki devrelerin hafızası yoktu; çıktı yalnızca o anki girdiye bağlıydı. Çapraz bağlanmış iki NAND kapısıyla kurulan SR mandalı bu kuralı ilk kez bozar: girişler çekildikten sonra bile çıkış son durumunu korur. Ancak mandal, kapı açıkken girişteki her değişikliği çıkışa geçirir. Bunu önlemek için iki mandal art arda bağlanır ve kenar tetiklemeli D flip-flopu elde edilir. Flip-flop, veriyi yalnızca saat kenarının geldiği anda örnekler; diğer zamanlarda çıkış değişmez. Böylece eşzamanlı dijital sistemin temel hücresi doğar. Saat kenarı geldiğinde girişteki değer Q çıkışına taşınır. Bir flip-flop aynı zamanda bir bitlik hafıza ve saatli bir kapıdır.

### 03 · Sahne 2 — Kurulum ve Tutma Sözleşmesi  `ch03-s2` · 0:42 · 92 kelime

Bir flip-flopun girişine veri, saat kenarı gelmeden belirli bir süre önce kararlı olmalıdır. Bu süreye kurulum zamanı, yani setup time denir. Veri, kenardan sonra da bir süre daha değişmemelidir; buna da tutma zamanı, yani hold time denir. Bu pencere bir sözleşmedir: veri pencerenin içinde değişirse flip-flop kararsız kalabilir, çıkışı sıfır ile bir arasında asılı kalır. Verinin kenardan sonra çıkışa ulaşması ise saatten çıkışa gecikme, yani clock-to-Q olarak ölçülür. Aşağıdaki dalga formunda saat kenarları, veri geçişleri ve gölgeli kurulum-tutma pencereleri gerçek zaman ekseninde görülüyor. Kararlı bir devrede bütün yollar bu sözleşmeye uymak zorundadır.

### 03 · Sahne 3 — Sonlu Durum Makinesi  `ch03-s3` · 0:42 · 93 kelime

Sonlu durum makinesi, sistemin geçmişini sonlu sayıda durumda özetler. Üç parçadan oluşur: durumu saklayan yazmaç, bir sonraki durumu hesaplayan birleşimsel mantık ve çıkışı üreten mantık. Saatin her kenarında makine, girişlere ve o anki durumuna bakarak yeni bir duruma geçer. Otomat örneğinde beş lira, on lira ve on beş lira atımlarını durumlar olarak tutarız; toplam on beş liraya ulaşınca kahve çıkar ve makine başa döner. Dört durum iki bit ile kodlanır. Durum diyagramı, durum tablosu ve dalga formu aynı hikâyenin üç farklı anlatımıdır. Kodlama seçimi, kullanılan flip-flop sayısını ve çıkış mantığının sadeliğini doğrudan etkiler.

### 03 · Sahne 4 — Moore mu, Mealy mi?  `ch03-s4` · 0:42 · 94 kelime

Sonlu durum makineleri çıkışı nasıl ürettiğine göre ikiye ayrılır. Moore makinesinde çıkış yalnızca mevcut duruma bağlıdır; bu yüzden çıkış yazmaçla saklanabilir ve girişteki anlık değişikliklerden etkilenmez, ancak girişe bir saat gecikmeyle tepki verir. Mealy makinesinde çıkış hem duruma hem de girişe bağlıdır; aynı çevrimde tepki verir ve daha az durumla çözülebilir, fakat girişteki bir sıçrama çıkışta parazit üretebilir. Bir bire bir sıfır bir dizisini tanıyan dedektörde Moore beş, Mealy dört durum kullanır. Doğru seçim, gecikme, durum sayısı ve çıkışın temizliği arasındaki dengeye bağlıdır. Çıkışı yazmaçtan geçirmek ise Mealy hız avantajını azaltıp glitch sorununu çözer.

### 03 · Sahne 5 — Vardiya Yazmacı ve Sayaç  `ch03-s5` · 0:49 · 108 kelime

Art arda bağlanmış flip-floplardan oluşan vardiya yazmacı, içindeki bitleri her saat kenarında bir sağa kaydırır. Seri giren bit, n kenar sonra seri çıkışta görünür; böylece yazmaç aynı zamanda n saatlik bir gecikme hattıdır. Çıkışlardan geri besleme alıp XOR ile birleştirirseniz doğrusal geri beslemeli vardiya yazmacı, yani LFSR elde edilir; n bit ile iki üzeri n eksi bir uzunlukta yalancı rastgele dizi üretir. Sayıcı ise her kenarda bir artar; n bitlik ikili sayıcı iki üzeri n durumu dolaşır. Yüz megahertzlik bir saatten yavaş bir kalp atışı üretmek için yirmi altı bitlik sayacın uygun bitini çıkışa bağlamak yeterlidir. Sayaçlar adres üreteçleri, zamanlayıcılar, frekans bölücüler ve durum makinelerinin kalbi için vazgeçilmezdir.

### 03 · Mini Test

**S1. Kenar tetiklemeli bir D flip-flopunda veri hangi anda örneklenir?**

- A) Saat seviyesi yüksek kaldığı sürece sürekli
- B) Yalnızca saat kenarı geldiği anda (örneğin yükselen kenarda)  ✅
- C) Saat düştüğü anda her zaman
- D) Yalnızca sıfırlama girişi aktifken

> **Açıklama:** Kenar tetiklemeli flip-flop, girişini yalnızca saat kenarında örnekler; kenarlar arasındaki değişiklikler çıkışı etkilemez. Mandal (latch) ise seviye duyarlıdır.

**S2. Moore ve Mealy makinelerinin çıkışı arasındaki temel fark nedir?**

- A) Moore çıkışı yalnızca duruma bağlıdır; Mealy çıkışı duruma ve girişe bağlıdır.  ✅
- B) Moore makinesi saat kullanmaz, Mealy kullanır.
- C) Mealy makinesinin daha çok duruma ihtiyacı vardır.
- D) Moore çıkışı her zaman girişe anında tepki verir.

> **Açıklama:** Moore’da çıkış = f(durum), Mealy’de çıkış = f(durum, giriş). Bu nedenle Mealy girişe aynı çevrimde tepki verebilirken glitch’e daha açıktır.

---

## Bölüm 04 · Zamanlama, Metastabilite ve CDC

> **Etiket:** ZAMANLAMA & CDC · **Süre:** 3:48 · **Sahne:** 5 · **Lab:** `timing`

_Kurulum-tutma bütçesi, saat kayması, metastabilitenin fiziği ve saat alanları arası güvenli geçiş._

### 04 · Sahne 1 — Kurulum-Tutma Bütçesi  `ch04-s1` · 0:51 · 118 kelime

Bir yazmaçtan diğerine giden veri yolunu düşünün. Başlatan flip-flop saat kenarından sonra veriyi çıkışa ancak saatten çıkışa gecikme kadar sürede verir. Ardından aradaki birleşimsel mantık ve yönlendirme gecikmesi gelir. Hedef flip-flop, verinin kenardan önce kurulum zamanı kadar erken kararlı olmasını ister. Saat iki yazmaca tam aynı anda ulaşmıyorsa aradaki fark, yani saat kayması da bütçeye eklenir. Dolayısıyla saat periyodu bu dört terimin toplamından küçük olamaz. Örneğin yüz megahertzde on nanosaniyelik periyotta bir virgül iki artı altı virgül beş artı sıfır virgül sekiz artı sıfır virgül dört, toplam sekiz virgül dokuz nanosaniye eder; geriye bir virgül bir nanosaniye artı zaman kalır. Kurulum denetimi bu tek eşitsizlikle bütün yolları aynı anda tarar; en küçük artı zaman en yavaş yolu gösterir.

### 04 · Sahne 2 — Kritik Yol ve Saat Kayması  `ch04-s2` · 0:42 · 93 kelime

Bir devredeki en yavaş yazmaçtan yazmaca yol kritik yoldur ve ulaşılabilir en yüksek saati belirler. En yüksek frekans, kritik yol gecikmesinin tersine eşittir. Saat kayması yalnızca kurulumu bozmaz; tam tersi yönde olursa tutma ihlaline de yol açabilir. Çok hızlı bir yoldan gelen veri, hedef yazmacın tutma penceresini ihlal edebilir. Bu yüzden hızlı yollara yapay gecikme eklemek gerekebilir. Pozitif kayma kurulumu zorlaştırırken tutmayı kolaylaştırır; negatif kayma ise tersini yapar. Dengeli bir saat ağacı, her iki denetimi de güvenli tutmanın temelidir. Bu yüzden sentez sonrası raporlarda hem kurulum hem de tutma özeti ayrı ayrı incelenir.

### 04 · Sahne 3 — Metastabilite: İki Dünya Arasında  `ch04-s3` · 0:43 · 98 kelime

Kurulum ya da tutma penceresi ihlal edildiğinde flip-flopun ne olacağını düşünelim. Giriş gerilimi tam karar eşiğindeyken yazmaç, sıfır ile bir arasındaki kararsız bir denge noktasında asılı kalabilir. Bu duruma metastabilite denir. Çıkış belirsiz bir gerilimde durur ve rastgele bir süre sonra bir tarafa düşer. Bu yavaş süreç üstel bir dağılım izler; belirli bir süre içinde çözülmeme olasılığı, çözülmeye ayrılan süre arttıkça üstel olarak azalır. Çözüm için yeterli süre vermek gerekir. İki olası ihlal arasındaki ortalama süreye MTBF denir ve çözüm süresi arttıkça hızla büyür. Bu yüzden iki ayrı saat alanından gelen sinyal asla doğrudan bir karşılaştırma kapısına girmemelidir.

### 04 · Sahne 4 — İki FF Senkronizasyonu  `ch04-s4` · 0:45 · 98 kelime

Dış dünyadan gelen, saatimizle ilgisiz bir sinyali doğrudan mantığa sokmak yasaktır. Önce birinci flip-flop örnekler; çıkışı metastabil kalabilir. Hemen ardından ikinci bir flip-flop gelir: birinci flopun bir tam saat periyodu boyunca kararlı hâle gelmesini bekler. Bu iki floplu senkronizatör, pratikte en yaygın CDC devresidir. Yeterli süre verilemezse zincire üçüncü bir flop eklenir. Çok bitli bir sayaç veya adres verisini her biti ayrı ayrı senkronize etmek yanlıştır; bitler arasındaki gecikme farkı yanlış kodlar üretir. Bunun yerine Gray kodlu sayaç, el sıkışma veya asenkron FIFO kullanılır. Pratikte iki flop genellikle yeterlidir; ancak çok yüksek saat hızlarında üçüncü flop hesaba katılmalıdır.

### 04 · Sahne 5 — CDC Desenleri: Handshake ve Async FIFO  `ch04-s5` · 0:46 · 103 kelime

İki ayrı saat alanı arasında veri geçirirken sorun yalnızca tek bir bit değildir; verinin bütün olarak doğru yakalanması gerekir. Hızlı saatten yavaş saate veri gönderirken dört fazlı el sıkışma kullanılır: gönderici istek sinyalini seviye olarak kaldırır, alıcı kendi saatinde senkronize edip veriyi alır ve onay üretir. Yavaştan hızlıya tek bir darbe gönderilecekse, darbe seviye değişimiyle yakalanıp alıcı tarafta kenar algılanır. Yüksek hızlı sürekli akış için asenkron FIFO kurulur; yazma ve okuma işaretçileri Gray koduyla karşı alana geçirilir. Bu yapılarda senkronizatör flopları arasına mantık koyulmaz ve tasarım kısıtlarıyla saat alanları ayrılır. Kısıt dosyasındaki sahte yol ve asenkron kayıtçı tanımları bu geçişlerin doğru denetlenmesini sağlar.

### 04 · Mini Test

**S1. 100 MHz saatte (T = 10 ns) t_cq = 1,2 ns, t_comb = 6,5 ns, t_setup = 0,8 ns ve saat kayması 0,4 ns ise kurulum zaman payı (slack) kaç nanosaniyedir?**

- A) 0,9 ns
- B) 1,1 ns  ✅
- C) 1,5 ns
- D) 2,0 ns

> **Açıklama:** Gereken süre = 1,2 + 6,5 + 0,8 + 0,4 = 8,9 ns; slack = 10 − 8,9 = +1,1 ns.

**S2. Neden çok bitli bir veri yolunu her bit için ayrı 2-FF senkronizatörle başka saat alanına aktarmak güvenli değildir?**

- A) Senkronizatörler yalnızca tek yönlü çalışır.
- B) Bitlerin farklı zamanlarda yakalanması, aynı anda geçerli olmayan yanlış bir kod üretebilir.  ✅
- C) İki flop veri yolunu otomatik olarak Gray koduna çevirir.
- D) Saat alanları arasında yalnızca bir bit taşınabilir; bu bir fizik yasasıdır.

> **Açıklama:** Bitler arasındaki skew ve metastabil çözülme süreleri farklı olunca alıcı, göndericinin hiç üretmediği bir değeri yakalayabilir. Çözüm Gray kod, handshake veya async FIFO’dur.

---

## Bölüm 05 · FPGA Mimarisi

> **Etiket:** FPGA MİMARİSİ · **Süre:** 3:02 · **Sahne:** 4

_LUT, flip-flop, blok RAM, DSP48 ve yönlendirme ağı: boş bir çip nasıl her devreye dönüşür?_

### 05 · Sahne 1 — Ada Denizi: LUT ve FF  `ch05-s1` · 0:44 · 94 kelime

Bir FPGA, boş bir çip değil, üzerinde yüz binlerce küçük ve özdeş adanın dizildiği programlanabilir bir kumaştır. Her yapılandırılabilir mantık bloğunun içinde bir ya da birkaç arama tablosu ve flip-flop bulunur. Blokların arasındaki yatay ve dikey kanallar, anahtarlama kutularıyla istenen yönde bağlanır. Hangi bağlantının kurulacağı ve LUT'ların hangi doğruluk tablosunu tutacağı, SRAM hücrelerine yüklenen yapılandırma bitleriyle belirlenir. Güç açıldığında bit akışı bu hücrelere yüklenir ve çip, sizin çizdiğiniz devreye dönüşür. Aynı silikon, yeni bir bit akışıyla tamamen başka bir sistem olabilir. Bu nedenle tasarımın her satırı, sonunda bir ada ve birkaç anahtar kutusuna dönüşür.

### 05 · Sahne 2 — LUT: Altmış Dört Bitlik Doğruluk Tablosu  `ch05-s2` · 0:44 · 98 kelime

Arama tablosu, yani LUT, aslında küçük bir bellek parçasıdır. Altı girişli bir LUT'un içinde altmış dört SRAM hücresi ve bir seçici ağacı vardır. Altı giriş, sıfırdan altmış üçe kadar bir adres oluşturur; bu adresteki bit çıkışa iletilir. Girişlere bir mantıksal fonksiyonun doğruluk tablosunu yazdığınızda, LUT o fonksiyonu hesaplar. Altı değişkenli kaç farklı fonksiyon tanımlanabileceğini düşünün: iki üzeri altmış dört, yani on dokuz basamaklı bir sayı. Sentez aracı, yazdığınız Verilog mantığını bu LUT'ları en verimli dolduracak biçimde eşler. Aynı anda iki işlev isteniyorsa dilim içindeki iki beş girişli LUT paylaştırılabilir; böylece kaynak ile gecikme arasında ince bir denge kurulur.

### 05 · Sahne 3 — Blok RAM ve DSP48  `ch05-s3` · 0:45 · 96 kelime

Büyük bellek dizilerini ve çarpma işlemlerini LUT'larla kurmak alanı boşa harcar. Bu yüzden modern FPGA'lar silikona hazır bloklar gömer. Blok RAM, tipik olarak otuz altı kilobitlik çift kapılı bir bellektir; genişliği ve derinliği yapılandırılabilir, iki farklı port eşzamanlı okuyup yazabilir. DSP dilimi ise yirmi beş çarpı on sekiz bitlik bir çarpıcı, ön toplayıcı ve kırk sekiz bitlik bir akümülatör içerir. Böylece her saat çevriminde bir çarp-topla işlemi yapar. Filtreler, Fourier dönüşümleri ve yapay zekâ katmanları bu bloklar üzerinde çok daha hızlı ve düşük güçle çalışır. Kaynak kullanımı raporunda bu blokların kaç tanesinin dolduğu ayrı satırlarda görünür.

### 05 · Sahne 4 — Yönlendirme, Saat Ağacı ve Aileler  `ch05-s4` · 0:49 · 110 kelime

FPGA'da gecikmenin büyük bölümü kapılardan değil, yönlendirmeden gelir. Bu yüzden her mantık bloğunun yanında hızlı elde zincirleri ve özel giriş çıkış hücreleri vardır. Saat sinyali ise sıradan yönlendirme yerine dengeli, düşük kaymalı özel bir ağaç ve faz kilitli döngülerle dağıtılır. Üreticiler maliyet ve performansa göre aileler sunar: Spartan ve Artix düşük maliyetli, Kintex orta segment, Virtex üst performans, Zynq ise kol üzerinde kendi ARM işlemcisini taşır. Basys 3 kartındaki Artix-7 otuz beş, beş bin iki yüz dilimde yirmi bin sekiz yüz LUT, kırk bir bin altı yüz flip-flop, doksan DSP ve elli blok RAM barındırır. Örneğin bir toplayıcının kritik yolu çoğunlukla LUT gecikmesinden değil, iki blok arasındaki yönlendirme yolundan gelir.

### 05 · Mini Test

**S1. 6 girişli bir LUT kaç yapılandırma biti (SRAM hücresi) içerir?**

- A) 6
- B) 16
- C) 64  ✅
- D) 128

> **Açıklama:** n girişli bir LUT, 2^n bitlik doğruluk tablosunu saklar. 2^6 = 64 bit.

**S2. Artix-7 XC7A35T’nin kaynakları için hangi eşleştirme doğrudur?**

- A) 20.800 LUT, 41.600 flip-flop, 90 DSP dilimi, 50 adet 36 Kb blok RAM  ✅
- B) 33.280 LUT, 5.200 flip-flop, 90 DSP dilimi, 100 adet 36 Kb blok RAM
- C) 20.800 LUT, 41.600 flip-flop, 240 DSP dilimi, 50 adet 18 Kb blok RAM
- D) 33.280 LUT, 41.600 flip-flop, 90 DSP dilimi, 1.800 blok RAM

> **Açıklama:** XC7A35T: 33.280 mantık hücresi = 5.200 dilim; her dilimde 4 LUT6 + 8 FF → 20.800 LUT, 41.600 FF; 90 DSP48E1; 100 adet 18 Kb = 50 adet 36 Kb BRAM (1.800 Kb).

---

## Bölüm 06 · HDL: Sentezlenebilir Verilog

> **Etiket:** VERILOG · **Süre:** 4:02 · **Sahne:** 5

_Modül, always_ff, always_comb, parametre ve testbench: donanımı tarif eden dilin kuralları._

### 06 · Sahne 1 — Modül: Donanımın Tanımı  `ch06-s1` · 0:51 · 107 kelime

Donanım tanımlama dili yazılım değildir; satırlar sırayla çalışan komutlar değil, aynı anda var olan yapılar tarif eder. En küçük birim modüldür: giriş ve çıkış portları, içindeki teller, yazmaçlar ve mantık blokları. Örneğin bir sayaç modülü saat, sıfırlama ve etkinleştirme girişleri alır; parametreyle genişliği değiştirilebilen bir çıkış üretir. Modülün içindeki her atama, sentez aracı için bir donanım parçasına karşılık gelir. Bir modül başka modüllerin içine örneklenerek hiyerarşik sistemler kurulur. İyi kod, hem insanın okuyabileceği hem de sentezcinin doğrudan kapıya çevirebileceği koddur. Port yönleri input, output ve isteğe bağlı inout olarak açıkça belirtilir; her port bir fiziksel bağlantıdır. Modül adı ve port listesi, sistemin en üst seviyeden okunabilen sözleşmesidir.

### 06 · Sahne 2 — always_ff ve always_comb  `ch06-s2` · 0:50 · 102 kelime

Sentezlenebilir Verilog'un iki temel kalıbı vardır. always_ff bloğu saat kenarında tetiklenir; içindeki eşitlik işareti flip-flop oluşturur ve blok içinde bağlantısal olmayan atama, yani non-blocking atama kullanılır. always_comb bloğu ise girişlerden herhangi biri değiştiğinde çalışır; içindeki bloklayan atamalar bir LUT bulutu üretir. Birleşimsel blokta bir değişkene bütün yollarda değer atamazsanız sentezci "saklamalı" bir devre, yani istenmeyen bir mandal çıkarır. Sıfırlama senkron ya da asenkron seçilebilir; ancak her zaman aynı kalıbı kullanmak ve kodun niyetini açık yazmak gerekir. Kurallar basittir, fakat bu disiplin bütün projenin okunabilirliğini belirler. İyi kodda bir yazmaç yalnızca tek bir always_ff bloğunda sürülür; iki bloktan sürmek birden çok sürücü hatasıdır.

### 06 · Sahne 3 — Sentezlenebilir Alt Küme  `ch06-s3` · 0:47 · 98 kelime

Verilog'un tamamı silikona dönüşmez. Modüller, tel ve mantık vektörleri, parametreler, statik sınırlı for döngüleri, if ve case yapıları, assign ve iki always kalıbı sentezlenebilir. Buna karşılık bekleme geciktirmeleri, ekrana yazdırma, başlangıç blokları, gerçek sayılar, dinamik diziler ve rastgele sayı üreticileri genellikle donanıma dönüşmez; bunlar simülasyon ve testbench içindir. Sentezci bir yapıyı kabul etmiyorsa ya da beklenmedik mandal ve kombinasyon döngüsü üretiyorsa, sorun çoğu zaman bu ayrımı karıştırmaktan kaynaklanır. Kodu yazarken kendinize hep şunu sorun: bu satır hangi kabloya ya da hangi flip-flopa karşılık geliyor? Sentez aracı bu nedenle her zaman kullanılan hedefin kılavuzundaki desteklenen yapı listesini esas alır.

### 06 · Sahne 4 — Parametre ve Generate  `ch06-s4` · 0:48 · 99 kelime

Sabitleri kodun içine gömmek yerine parametre kullanmak, aynı modülü farklı genişlik ve derinliklerde yeniden kullanmayı sağlar. Örneğin sekiz bit yerine on altı bit bir toplayıcı istediğinizde yalnızca parametre değerini değiştirirsiniz. Generate döngüsü ise kodu yazarken tekrar etmek zorunda kalmadan donanımı çoğaltır: genvar ile döndürülen her adım, elaborasyon sırasında ayrı bir kapı ya da kayıtçı örneği üretir. Böylece bit dilimli toplayıcılar, kaydırmalı yazmaç dizileri ve bellek örnekleri kısa ve hatasız tanımlanır. Parametreler sentez aşamasında sabitlenir; bu yüzden koşullar derleme zamanında bilinir ve donanımda ekstra seçici maliyet oluşturmaz. Aynı parametrelerle farklı örnekler oluşturmak da generate blokları sayesinde kısa ve okunur kalır.

### 06 · Sahne 5 — Testbench ve İlk Benzetim  `ch06-s5` · 0:46 · 93 kelime

Yazdığınız modülün doğru çalıştığını görmek için onu bir testbench içine yerleştirirsiniz. Testbench'in portları yoktur; bir modül gibi sentezlenmez. İçinde saat üreten bir always bloğu, sıfırlama dizisini uygulayan bir görev, giriş sinyallerini süren atamalar ve çıkışları izleyen kontroller bulunur. Örneğimize yüz megahertzlik bir saat verir, sıfırlamayı bırakır ve etkinleştirmeyi açtığımızda sayaç her kenarda bir artmalıdır. Benzetim çalıştırıcısı dalga formunu kaydeder; artık sinyallerin zaman içindeki davranışını gerçek bir osiloskoptaki gibi okuyabiliriz. İlk benzetimde sayaç sıfırdan on beşe kadar sayıp başa döner. Testbench kendi başına bir modül gibi yazılır ama sentezlenmek üzere tasarlanmaz; yalnızca simülatörde çalışır.

### 06 · Mini Test

**S1. Birleşimsel always bloğunda bazı girdi birleşimlerinde bir değişkene değer atanmazsa sentez aracı ne yapar?**

- A) Derleme hatası verip durur
- B) Değişkeni otomatik olarak sıfıra bağlar
- C) İstenmeyen bir mandal (latch) çıkarır  ✅
- D) Kodu otomatik olarak saatli flip-flopa çevirir

> **Açıklama:** Eksik atama, değişkenin önceki değerini korumasını gerektirir; bu da hafıza, yani mandal (latch) demektir. Birleşimsel blokta varsayılan atama vererek bu önlenir.

**S2. Generate for döngüsü sentez sırasında ne üretir?**

- A) Çalışma zamanında sırayla yürütülen yazılım döngüsü
- B) Elaborasyonda açılan, her adım için ayrı donanım örneği  ✅
- C) Yalnızca testbench’te kullanılan rastgele uyaranlar
- D) Otomatik olarak yerleştirme ve yönlendirme sonucu

> **Açıklama:** Generate, derleme/elaborasyon sırasında statik olarak açılır ve her genvar adımı için ayrı bir donanım örneği oluşturur; çalışma zamanında döngü yoktur.

---

## Bölüm 07 · Simülasyon ve Doğrulama

> **Etiket:** DOĞRULAMA · **Süre:** 3:09 · **Sahne:** 4

_Testbench, dalga formu okuma, kendini denetleyen testler, kapsam ve formal yöntemler._

### 07 · Sahne 1 — Testbench: Doğruluğun Aynası  `ch07-s1` · 0:47 · 92 kelime

Doğrulama, tasarımın yalnızca "derleniyor" olmasıyla değil, her koşulda doğru sonucu üretmesiyle ilgilidir. Testbench, tasarımı kullanıcı gibi çevreleyen bir simülasyon ortamıdır. Bir uyarıcı katmanı saat, sıfırlama ve veri işlemlerini üretir; bir izleyici çıkışları örnekler; bir karşılaştırıcı beklenen sonuçla gerçek sonucu tutar. Tasarımın kendisine dokunmaz, onu yalnızca dışarıdan sürer ve gözler. İyi bir testbench ölçeklenebilir olmalıdır: rastgele testler, köşe durumları ve hata enjeksiyonu eklenebilmelidir. Simülasyonda yakalanan bir hata, kart üzerinde saatler kaybettiren bir hatadan binlerce kat ucuzdur. Ayrıca testbench, tasarımın doğru olduğunu değil, test edilen koşullarda yanlış yapmadığını gösterir; bu ayrımı akılda tutmak gerekir.

### 07 · Sahne 2 — Dalga Formu Okuma  `ch07-s2` · 0:49 · 108 kelime

Dalga formu, dijital devrenin zaman içindeki hikâyesidir. Saat dalgasının her yükselen kenarı bir kalp atışıdır; sinyallerin bu kenarlara göre nerede değiştiğini okumak gerekir. Bir istek sinyali saat kenarından önce kararlı olmalı, cevap ise belirli bir gecikmeden sonra gelmelidir. Veri yolu birden fazla bit taşıyorsa tek bir çizgi yerine zaman aralıklarıyla bölünen bir otobüs olarak çizilir. İmleçle ölçüm yaparken kurulum ihlaline, fazladan geçen çevrimlere ve yanlış anda örneklenen sinyallere dikkat edilir. Aşağıdaki sahnede bir istek ile onay arasındaki gecikme sayılıyor; uyuşmayan bir kenar kırmızıyla görünüyor. Ölçüm imleci iki kenar arasındaki süreyi doğrudan nanosaniye cinsinden gösterir. Bir sinyalin kırmızıya dönmesi ya da belirsiz değer alması çoğu zaman ihlalin ilk işaretidir.

### 07 · Sahne 3 — Self-Checking ve Golden Model  `ch07-s3` · 0:44 · 93 kelime

Dalga formuna tek tek bakmak küçük devrelerde işe yarar; büyük tasarımlarda testlerin kendini denetlemesi gerekir. Bunun için altın model denilen, davranışı yüksek seviyeli bir dilde yazılmış bir referans kullanılır. Aynı rastgele uyaranlar hem altın modele hem de sentezlenebilir tasarıma uygulanır; bir skor tahtası çıkışları karşılaştırır. Uyuşmazlık olduğunda test durur ve zamansal iz, girişler ve beklenen değer raporlanır. Testin geçmesi için hata sayacının sıfır kalması ve beklenen işlem sayısına ulaşılması gerekir. Tohum değeri sabit tutularak aynı rastgele test her zaman tekrar üretilebilir. Hata mesajına tohum değerini eklemek, bulunan sorunun aynı koşullarla tekrar üretilmesini sağlar.

### 07 · Sahne 4 — Kapsam ve Formal  `ch07-s4` · 0:48 · 90 kelime

Bir testin geçmesi, test edilen durumların hepsinin doğru olduğunu göstermez. Kapsam, hangi durumların gerçekten ziyaret edildiğini ölçer: komut tipleri, durum makinesinin her durumu, taşma ve sıfır gibi sınır değerleri ve bunların çapraz birleşimleri. Kapsam delikleri yeni kısıtlı rastgele testlerle kapatılır. Formal doğrulama ise simülasyonun aksine örnekleme yapmaz; matematiksel olarak bütün olası davranışları arar ve bir iddianın her zaman doğru olduğunu kanıtlamaya çalışır. Simülasyon hatanın varlığını gösterebilir; formal ise belirli bir derinliğe kadar hatanın yokluğunu gösterebilir. Kapsam yüzde yüze yaklaşsa bile kapsamın kendisi doğruluk kanıtı değildir; yalnızca hangi durumların sınandığını gösterir.

### 07 · Mini Test

**S1. Kendini denetleyen (self-checking) testbench’in en önemli bileşeni nedir?**

- A) Yalnızca dalga formunu ekrana çizen görüntüleyici
- B) Beklenen çıktıyı üreten altın model ile DUT çıktısını karşılaştıran skor tahtası  ✅
- C) Sentez aracının alan raporu
- D) Kart üzerindeki LED’lerin fiziksel parlaklığı

> **Açıklama:** Self-checking testbench, uyaranı hem referans modele hem DUT’a uygular ve çıktıları otomatik karşılaştırır; testin geçip geçtiğini insan gözüne bırakmaz.

**S2. Formal doğrulamanın simülasyona göre temel farkı nedir?**

- A) Formal yalnızca kapı seviyesinde çalışır, RTL’yi anlamaz
- B) Formal, rastgele örnekler yerine bütün olası davranışları matematiksel olarak araştırır  ✅
- C) Formal doğrulama saat sinyali olmadan daima daha hızlıdır
- D) Formal yalnızca kapsam yüzdesini hesaplar

> **Açıklama:** Simülasyon sonlu sayıda uyaran dener; formal yöntemler tasarımın durum uzayını sembolik olarak keşfeder ve bir özelliğin (sınırlı derinlikte de olsa) her zaman sağlandığını kanıtlayabilir.

---

## Bölüm 08 · Pipeline ve Performans

> **Etiket:** PIPELINE & PERFORMANS · **Süre:** 3:15 · **Sahne:** 4 · **Lab:** `cpu`

_Kritik yol, iş bölme, gecikme-verim dengesi ve alan-frekans ödünleşimi._

### 08 · Sahne 1 — Kritik Yol: Saatin Hızını Belirleyen  `ch08-s1` · 0:47 · 103 kelime

Bir senkron devrenin hızı, kristalin frekansıyla değil, en yavaş yazmaçtan yazmaca giden yolun gecikmesiyle belirlenir. Bu yola kritik yol denir. Gecikme üç parçadan oluşur: başlatan flip-flopun saatten çıkışa süresi, aradaki LUT'lar ve yönlendirme telleri, hedef flip-flopun kurulum zamanı. Saat kayması da eklenince en küçük saat periyodu bulunur. Örneğin bir virgül iki, üç virgül dört, sıfır virgül sekiz ve sıfır virgül dört nanosaniyelik parçalar toplam beş virgül sekiz nanosaniye eder; bu da en fazla yüz yetmiş iki virgül dört megahertz demektir. Daha hızlı saat istiyorsanız ya mantığı sadeleştirmeli ya da yolu bölmelisiniz. Bu nedenle bir tasarımın çalıştığı frekans, sentez sonrası statik zamanlama raporundan okunur.

### 08 · Sahne 2 — Pipeline: İşi Bölmek  `ch08-s2` · 0:51 · 114 kelime

Kritik yolu kısaltmanın en güçlü yolu, uzun birleşimsel zincirin ortasına yazmaçlar yerleştirmektir. Böylece iş, ardışık aşamalara bölünür; her aşama bir saat çevriminde tamamlanır ve aynı anda farklı işler farklı aşamalarda ilerler. Buna pipeline, yani boru hattı denir. Tek bir işin ilk aşamadan son aşamaya ulaşması aşama sayısı kadar çevrim sürer; gecikme değişmez. Ancak kararlı durumda her çevrimde bir iş tamamlanır ve verim aşama sayısıyla adeta çarpılır. n iş ve k aşama için hızlanma, n çarpı k bölü n artı k eksi bir ifadesiyle hesaplanır ve n büyüdükçe k'ya yaklaşır. Bedeli ise fazladan yazmaç alanı, güç ve tehlike yönetimidir. Boru hattı doldurulurken ilk çıktı aşama sayısı kadar beklemenin ardından gelir; bu ısınma sürecine dolum denir.

### 08 · Sahne 3 — Gecikme mi, Verim mi?  `ch08-s3` · 0:51 · 110 kelime

Pipeline'ın kazancı sınırsız değildir. Her yeni aşama, yolun gecikmesini kabaca aşama sayısına böler; fakat araya eklenen her yazmaç kendi saatten çıkışa ve kurulum gecikmesini ekler. Sekiz nanosaniyelik bir mantık yığınını iki aşamaya böldüğünüzde dört artı sıfır virgül dört, yani dört virgül dört nanosaniye kalır; dört aşamada iki virgül dört nanosaniye, sekiz aşamada bir virgül dört nanosaniye olur. Kazanç giderek azalır; on altı aşamada sıfır virgül dokuz nanosaniyeye inmek için çok daha fazla yazmaç ve karmaşıklık gerekir. Ayrıca tek bir talimatın gecikmesi aşama sayısı çarpı periyot kadar artar. Doğru derinlik, verim ile gecikme arasındaki dengeyi gözetir. Tasarımcı çoğu zaman dengeli aşamalar kurmaya çalışır; çünkü en yavaş aşama bütün hattın hızını sınırlar.

### 08 · Sahne 4 — Alan–Frekans Ödünleşimi  `ch08-s4` · 0:46 · 103 kelime

FPGA'da her kaynak sınırlıdır: Bin sekiz yüz bin bit blok RAM, doksan DSP dilimi, yirmi bin sekiz yüz LUT ve kırk bir bin altı yüz flip-flop. Bir devreyi hızlandırmanın iki yolu vardır: ya işlemleri paralelleştirip aynı anda çalıştırırsınız, ya da pipeline ile saati hızlandırırsınız. İkisi de daha fazla kaynak ve daha fazla güç tüketir. Buna karşılık kaynak paylaşımı alanı küçültür, ama seçici ekler ve gecikmeyi artırır. Sentez araçlarının alan mı hız mı önceliği seçmesi sonucu değiştirir. Deneyimli tasarımcı, hedef frekansı yüzde yirmi emniyet payıyla belirler ve kaynak kullanımını raporlayarak ödünleşimi bilinçli seçer. Bu yüzden kaynak raporu ile zamanlama raporu her derlemede birlikte yorumlanmalıdır.

### 08 · Mini Test

**S1. Kritik yol gecikmesi t_cq = 1,2 ns, t_comb = 3,4 ns, t_setup = 0,8 ns ve skew = 0,4 ns ise ulaşılabilir en yüksek saat frekansı yaklaşık nedir?**

- A) 142,9 MHz
- B) 172,4 MHz  ✅
- C) 200,0 MHz
- D) 250,0 MHz

> **Açıklama:** T_min = 1,2 + 3,4 + 0,8 + 0,4 = 5,8 ns → F_max = 1 / 5,8 ns ≈ 172,4 MHz.

**S2. Pipeline derinliği artırıldıkça hızlanmanın doyuma ulaşmasının nedeni nedir?**

- A) Transistörlerin ısınması
- B) Her ek aşamanın getirdiği yazmaç gecikmesi (t_cq + t_setup) ve aşamalar arası dengesizliğin sabit bir taban oluşturması  ✅
- C) Bellek kapasitesinin azalması
- D) Saat frekansının kristal tarafından sınırlanması

> **Açıklama:** Her aşamaya eklenen yazmaç gecikmesi ve en yavaş aşamanın belirlediği taban periyot nedeniyle kazancı artırmak giderek zorlaşır; ayrıca gecikme ve karmaşıklık artar.

---

## Bölüm 09 · Bellek ve Arayüzler

> **Etiket:** BELLEK & ARAYÜZLER · **Süre:** 3:21 · **Sahne:** 4 · **Lab:** `fifo`

_BRAM, FIFO, UART, SPI ve AXI-Lite: çekirdeğin dış dünyayla güvenli konuşması._

### 09 · Sahne 1 — Bellek Hiyerarşisi ve BRAM  `ch09-s1` · 0:51 · 113 kelime

Dijital bir sistemde bellek tek parça değil, hız ve kapasiteye göre katmanlıdır. Yazmaçlar en hızlıdır ama yalnızca birkaç on bit tutar. LUT'ların içindeki küçük dağınık RAM'ler birkaç yüz bitlik küçük tamponlar sunar. Blok RAM ise otuz altı kilobitlik gerçek çift kapılı bellek bloklarıdır; bir tarafta veri yazılırken diğer taraftan bağımsız okuma yapılabilir. Dışarıdaki DDR bellek veya flash ise gigabaytlarca kapasite sunar, ancak erişim gecikmesi yüzlerce çevrimdir. İyi tasarım, sık kullanılan veriyi hızlı katmana koyar, geri kalanı yavaş ama geniş katmanda tutar. Artix-7 otuz beşte elli adet otuz altı kilobitlik blok RAM, toplam bin sekiz yüz kilobit eder. Blok RAM okuması bir saat çevrimi gecikmelidir; çıkış kayıtçılıdır ve ardışık adreslerde güvenle boru hattına sokulabilir.

### 09 · Sahne 2 — FIFO: Yuvarlak Tampon  `ch09-s2` · 0:49 · 102 kelime

FIFO, ilk giren ilk çıkar anlamına gelen bir tampon kuyruğudur. Fiziksel olarak bir bellek dizisi ve iki işaretçiyle kurulur: yazma işaretçisi bir sonraki boş gözü, okuma işaretçisi bir sonraki dolu gözü gösterir. İşaretçiler dizinin sonuna gelince başa sarar; bu yüzden tampon yuvarlak halka gibi çalışır. İşaretçilerin bir fazla biti, yani sarma biti doluluk ve boşluk ayrımını yapar. Neredeyse dolu bayrağı, göndericiye önceden geri basınç uygulamak için kullanılır. Aynı saat çevriminde hem okuma hem yazma yapılabilir. Farklı saat alanları arasında kullanılacaksa işaretçiler Gray koduna çevrilip iki floplu senkronizatörle karşı tarafa geçirilir. Doluluk sayacı yerine yalnızca işaretçi karşılaştırması kullanmak donanımı küçültür ve karşılaştırmayı hızlandırır.

### 09 · Sahne 3 — UART ve SPI  `ch09-s3` · 0:49 · 116 kelime

UART, iki cihazın ayrı saatlerle ve yalnızca iki tel üzerinden konuştuğu asenkron seri protokoldür. Hat boştayken yüksektir; bir başlangıç biti düşüşüyle çerçeve başlar, ardından genellikle sekiz veri biti en az anlamlı bitten başlayarak gelir ve bir durdurma bitiyle biter. Sekiz-N-bir çerçevesi on bittir; yüz on beş bin iki yüz baudda her bit sekiz virgül altmış sekiz mikrosaniye sürer. Alıcı on altı kat hızlı bir saatle bitin ortasını örnekler. SPI ise saat, iki veri ve seçim teliyle tam çift yönlü, çok daha hızlı bir protokoldür. Saatin boş seviyesi ve örnekleme kenarı dört ayrı mod tanımlar; sıfırıncı modda veri yükselen kenarda örneklenir. Her iki protokolde de veri hattı ile saat hattının doğru anda örneklenmesi güvenilir haberleşmenin temelini oluşturur.

### 09 · Sahne 4 — AXI-Lite ve El Sıkışma  `ch09-s4` · 0:52 · 115 kelime

Çekirdek içindeki birimler birbirleriyle ve işlemciyle ortak bir veri yolu protokolüyle konuşur. AXI-Lite, bellek eşlemeli kayıtlara basit okuma yazma için beş bağımsız kanal kullanır: yazma adresi, yazma verisi, yazma cevabı, okuma adresi ve okuma verisi. Her kanal iki sinyalle el sıkışır: gönderici geçerli sinyalini kaldırır ve alıcı hazır sinyalini verene kadar adres ile veriyi sabit tutar. Transfer yalnızca iki sinyal aynı anda bir olduğunda gerçekleşir. Alıcı meşgulse hazır sinyalini düşük tutarak göndericiye geri basınç uygular. Bu kural sayesinde farklı hızlarda çalışan birimler veri kaybetmeden konuşur; geçerli sinyalinin kabul edilmeden geri çekilmesi ise protokol ihlalidir. Okuma ve yazma kanalları ayrı olduğu için işlemci aynı anda hem yeni bir okuma başlatabilir hem de önceki yazmanın cevabını alabilir.

### 09 · Mini Test

**S1. 115200 baud ve 8N1 ayarlarında tek bir UART çerçevesi kaç bit sürer ve bit süresi yaklaşık nedir?**

- A) 8 bit; 8,68 µs
- B) 10 bit; 8,68 µs  ✅
- C) 10 bit; 86,8 µs
- D) 11 bit; 9,6 µs

> **Açıklama:** 8N1 = 1 başlangıç + 8 veri + 1 durdurma = 10 bit. Bit süresi 1 / 115200 ≈ 8,68 µs, çerçeve süresi ≈ 86,8 µs.

**S2. AXI-Lite’ta bir yazma işlemi hangi koşulda gerçekleşir?**

- A) Gönderici VALID sinyalini bir saat çevrimi yükselttiğinde
- B) Saat kenarı geldiğinde her zaman
- C) Alıcı yalnızca READY sinyalini yükselttiğinde
- D) Hem VALID hem READY aynı saat kenarında 1 olduğunda  ✅

> **Açıklama:** El sıkışma kuralı gereği transfer, VALID ve READY’nin aynı anda 1 olduğu saat kenarında tamamlanır; gönderici kabul gelene kadar sinyalleri sabit tutar.

---

## Bölüm 10 · İşlemci Tasarımı: RV32I

> **Etiket:** RV32I TASARIMI · **Süre:** 4:17 · **Sahne:** 5 · **Lab:** `cpu`

_Açık komut seti, tek döngü veri yolu, komut kod çözme, çok döngü ve pipeline._

### 10 · Sahne 1 — RISC-V: Açık Bir Sözleşme  `ch10-s1` · 0:60 · 120 kelime

RISC-V, California Üniversitesi Berkeley'de Krste Asanović, Andrew Waterman, Yunsup Lee ve David Patterson önderliğinde geliştirilen açık komut seti mimarisidir. Kimseye lisans ücreti ödemeden kendi işlemcinizi tasarlayabilir, üretebilir ve yazılım geliştirebilirsiniz. En temel 32 bitlik taban olan RV32I, otuz iki adet genel amaçlı yazmaç içerir; sıfır numaralı yazmaç her zaman sıfır okunur. Komutlar sabit otuz iki bit uzunluğundadır ve kırk temel komut, altı biçim olan R, I, S, B, U ve J formatlarına yayılır. Çarpma, bölme, kayan nokta ve sıkıştırılmış komutlar isteğe bağlı eklentilerdir. Bu sadelik, küçük bir FPGA'da bile gerçek bir işlemci kurmayı mümkün kılar. Yazmaç adları da gelenekseldir: yığın işaretçisi x2, dönüş adresi x1, sıfır yazmacı x0 gibi. Açık standart, üniversite projelerinden ticari yongalara kadar aynı komut setini paylaştırır.

### 10 · Sahne 2 — Tek Döngü Veri Yolu  `ch10-s2` · 0:53 · 115 kelime

Tek döngülü bir işlemci her komutu bir saat çevriminde tamamlar. Veri yolu program sayacıyla başlar: adres komut belleğine gider, okunan otuz iki bitlik komut yazmaç dosyasından iki kaynağı okur, hemen değer üretilir, ALU işlemi yapar, gerekirse veri belleğine erişilir ve sonuç yazmacıya geri yazılır. Kontrol birimi opcode, funct3 ve funct7 alanlarına bakarak her çoklayıcının seçimini ve bellek yazma iznini belirler. En uzun yol genellikle yükleme komutudur: komut belleği, yazmaç dosyası, ALU, veri belleği ve geri yazma art arda gelir. Bu yüzden saat periyodu bu uzun yola göre seçilmek zorundadır. Kontrol sinyalleri kayıtçı yazma, bellek okuma, bellek yazma, dal ve ALU işlemi seçimidir. Bu sinyallerin hepsi paralel çalışır; başarısız bir zamanlama tek bir komutu bile bozabilir.

### 10 · Sahne 3 — Komut Formatları ve Kod Çözme  `ch10-s3` · 0:48 · 106 kelime

Her RV32I komutunun en düşük yedi biti opcode, yani işlem kodudur. R formatında iki kaynak yazmaç, hedef yazmaç, işlem seçen funct3 ve funct7 alanları vardır. I formatında on iki bitlik işaretli bir hemen değer bulunur; yükleme, addi ve jalr bu biçimdedir. S formatı saklama komutları içindir ve hemen değeri iki parçaya bölünür. B ve J formatlarındaki dallanma ve atlama ofsetleri ise donanımı basitleştirmek için bilinçli olarak karıştırılmış bit sıralarıyla kodlanır. Bütün hemen değerler işaret genişletmeye tabidir. Kod çözücü, otuz iki telden opcode ve işlev alanlarını ayırıp kontrol sinyallerine çeviren bir LUT ağıdır. Böylece hedef adres ve atlama hedefi aynı toplama ağını kullanır; bu da donanımı küçültür.

### 10 · Sahne 4 — Çok Döngülü ve Pipeline’lı  `ch10-s4` · 0:46 · 105 kelime

Tek döngülü işlemci basit ve doğrulanması kolaydır, ancak her komut en yavaş komut kadar bekler. Çok döngülü tasarım ALU'yu ve belleği birden fazla çevrimde yeniden kullanır; saat daha kısa olur, fakat komut başına üç ile beş çevrim harcanır. Beş aşamalı pipeline ise komut getirme, kod çözme, yürütme, bellek ve geri yazma aşamalarını üst üste bindirir. Ideal koşullarda her çevrim bir komut tamamlanır ve saat kısa kalır. Böylece komut başına ortalama çevrim bir olsa bile başarım tek döngüyü kat kat aşar. Bedeli, veri ve dal tehlikelerini çözen ileri besleme, durdurma ve tahmin donanımıdır. Pipeline’ın avantajını görmek için komut sayısı büyüdükçe çevrim başına tamamlanan işe bakmak gerekir.

### 10 · Sahne 5 — Kendi İşlemcin: Hello RV32I  `ch10-s5` · 0:49 · 101 kelime

Şimdi bir programı bizim küçük işlemcimizde çalıştıralım. Amaç birden ona kadar sayıları toplamak: sonuç elli beş, yani on altılık tabanda otuz yedi olmalı. Program bir sayacı artırır, toplama ekler, bellekte bir karşılaştırma değeri tutar ve dal komutuyla döngüyü sürdürür. Her komut gerçek RV32I kodlamasıyla komut belleğine yazılır. İşlemci çalıştıkça yazmaçların ve belleğin nasıl değiştiğini adım adım izleyebiliriz. Sonuç, bellek eşlemeli genel amaçlı çıkış kaydına yazıldığında LED'ler yanar. Bu küçük sistem; işlemci, komut belleği, veri belleği ve giriş çıkış birimiyle gerçek bir çipin minyatür bir örneğidir. Aynı programı tek döngülü, çok döngülü ve beş aşamalı pipeline üzerinde çalıştırıp çevrim sayılarını karşılaştırmak öğreticidir.

### 10 · Mini Test

**S1. RV32I’da x0 yazmacının özel görevi nedir?**

- A) Her zaman sıfır okunur; yazma girişimleri yok sayılır  ✅
- B) Dönüş adresini saklar
- C) Yığın işaretçisidir
- D) Yalnızca çarpma sonucunu tutar

> **Açıklama:** x0 sabit sıfır yazmacıdır; okunduğunda daima 0 verir ve yapılan yazmalar etkisizdir. RISC-V’de sık kullanılan bir sadeleştirmedir (ör. nop = addi x0, x0, 0).

**S2. Beş aşamalı bir pipeline’da `lw x1, 0(x2)` komutunu hemen izleyen `add x3, x1, x4` komutu için genellikle ne gerekir?**

- A) Hiçbir şey; ileri besleme tek başına yeterlidir
- B) Tek çevrimlik bir durdurma (bubble), çünkü yükleme verisi MEM aşaması sonunda hazırdır  ✅
- C) İki çevrimlik durdurma ve pipeline’ın boşaltılması
- D) Dallanma tahmini devre dışı bırakılması

> **Açıklama:** ALU-ALU bağımlılıkları EX→EX ileri beslemesiyle çözülür; ancak yükleme sonucu MEM sonunda geldiği için bir sonraki komutun EX aşamasına yetişmez, hazard birimi bir çevrimlik kabarcık ekler.

---

## Bölüm 11 · Riskler, Önbellek ve SoC

> **Etiket:** RİSKLER & SOC · **Süre:** 3:58 · **Sahne:** 5

_Veri ve dal tehlikeleri, ileri besleme, önbellek hiyerarşisi ve donanım-yazılım birlikte tasarımı._

### 11 · Sahne 1 — Veri Tehlikeleri  `ch11-s1` · 0:48 · 100 kelime

Pipeline'da komutlar üst üste binerken bir sonraki komut, henüz geri yazılmamış bir yazmacı okumak isteyebilir. Buna okuma sonrası yazma tehlikesi, yani RAW denir. Örneğin bir toplama komutunun x1'e yazdığı sonucu hemen ardından gelen çıkarma komutu kullanacaksa, x1 hâlâ eski değerini taşıyor olabilir. İleri besleme yoksa pipeline, sonuç yazmaç dosyasına yazılana kadar beklemek zorunda kalır ve araya iki balon çevrim eklenir. Savaş sonrası yazma ve yazma sonrası yazma tehlikeleri sıralı işlemcilerde genellikle sorun olmaz. Asıl mücadele, veriyi üreten aşamadan tüketecek aşamaya en kısa yoldan ulaştırmaktır. Bazı mimarilerde bu görevleri derleyiciye bırakmak için gecikme yuvaları tanımlanır; RISC-V bunu donanımın çözmesini tercih eder.

### 11 · Sahne 2 — İleri Besleme ve Durdurma  `ch11-s2` · 0:47 · 99 kelime

İleri besleme birimi, yürütme aşamasındaki ALU girişlerine giden yolda bir çoklayıcı ekler. Üretilen sonuç yürütme bellek ya da bellek yazma yazmacında hazırsa, yazmaç dosyasını beklemeden doğrudan ALU'ya yönlendirilir. Böylece ardışık ALU komutları ek çevrim harcamadan çalışır. Ancak yükleme komutunun sonucu ancak bellek aşamasının sonunda çıkar; hemen sonraki komut bunu kullanamaz. Tehlike algılama birimi bu durumda program sayacını ve getirme-kod çözme yazmacını bir çevrim dondurur, yürütme aşamasına kabarcık ekler. Tek çevrimlik bu ceza, yükleme-kullanma bağımlılığının pratik maliyetidir; derleyici de komutları yeniden sıralayarak bu cezayı azaltabilir. İleri besleme yollarının doğru seçilmesi, hem hız hem de doğruluk için kritik bir tasarım kararıdır.

### 11 · Sahne 3 — Dal Tehlikesi ve Tahmin  `ch11-s3` · 0:45 · 102 kelime

Koşullu bir dal komutunun sonucu kesinleşene kadar pipeline, yanlış yoldan getirilmiş komutlarla doludur. Dal yönü yanlış tahmin edilmişse bu komutlar iptal edilir ve doğru hedeften yeniden getirme yapılır. İki bitlik doyuran sayaç, her dal için zayıf ve güçlü olarak tutulan bir tahmin durumu tutar; iki kez üst üste yanılırsa ancak o zaman yön değiştirir. Bu yüzden döngülerde çok yüksek isabet oranı sağlar. Dalları kod çözme aşamasında çözmek cezayı aza indirir; hedef önbelleği ise hedef adresi önceden sağlar. RISC-V'de ayrı koşul kodu kaydı yoktur; karşılaştırma ve dal tek komutta birleşir. Dal tahmininin başarısı, işlemcinin gerçek program üzerindeki başarımını tek başına büyük ölçüde değiştirebilir.

### 11 · Sahne 4 — Önbellek: Hızın Gizli Katmanı  `ch11-s4` · 0:47 · 104 kelime

İşlemci her veri erişiminde yavaş dış belleğe gitseydi saat hızı anlamsız kalırdı. Önbellek, yakın zamanda kullanılan veri ve komutları küçük ve hızlı bir bellekte tutar. Bellek otuz iki baytlık bloklar, yani satırlar hâlinde taşınır; adres etiket, küme indeksi ve satır içi ofset alanlarına bölünür. Doğrudan eşlemeli önbellekte her adres tek bir yere gidebilir; iki yollu küme ilişkisel önbellekte aynı indekse iki satır sığar ve çakışma azalır. İsabet birkaç çevrim, ıskalama ise elli ila yüz çevrim sürebilir. Ortalama bellek erişim süresi, isabet süresi artı ıskalama oranı çarpı ıskalama cezasıyla hesaplanır. Yazma politikası ve değiştirme algoritması da başarımı etkiler; yazılımın erişim deseni ise önbelleğin kaderini belirler.

### 11 · Sahne 5 — Soft-Core SoC: Donanım + Yazılım  `ch11-s5` · 0:52 · 104 kelime

Sonunda bütün parçaları bir araya getiriyoruz. FPGA üzerine yerleştirilen yumuşak çekirdek bir işlemci; PicoRV32, VexRiscv ya da MicroBlaze gibi hazır bir tasarımla kurulabilir. Çevresinde blok RAM'de kod ve veri belleği, bir zamanlayıcı, GPIO, UART ve SPI gibi çevre birimleri bulunur. Hepsi ortak bir veri yolu standardıyla, örneğin AXI-Lite ya da Wishbone ile bağlanır. Yazılım derlenip makine koduna çevrilir ve bellek başlangıç dosyasına yazılır. Bir çevre birimi eklemek için Verilog modülü yazıp adres haritasına ekler, sürücüsünü de C dilinde yazarsınız. Donanım ile yazılımı birlikte tasarlamak, FPGA'in en güçlü yanıdır. Böylece aynı FPGA kartı üzerinde hem özel hızlandırıcı hem de onu yöneten yazılım birlikte geliştirilip sınanabilir.

### 11 · Mini Test

**S1. Pipeline’da yükleme (lw) komutundan hemen sonra o yüklenen değeri kullanan bir ALU komutu gelirse ne olur?**

- A) İleri besleme tek başına yeterlidir, hiç bekleme olmaz
- B) Tehlike birimi bir çevrimlik durdurma (bubble) ekler  ✅
- C) Pipeline tamamen boşaltılır ve program baştan çalışır
- D) Yükleme komutu iptal edilir

> **Açıklama:** Yükleme verisi MEM aşaması sonunda hazır olur; bir sonraki komutun EX aşamasına yetişmediği için bir çevrimlik kabarcık eklenir (load-use hazard).

**S2. Ortalama bellek erişim süresi (AMAT) formülü hangisidir?**

- A) AMAT = isabet süresi + ıskalama oranı × ıskalama cezası  ✅
- B) AMAT = ıskalama oranı × isabet süresi
- C) AMAT = isabet süresi × ıskalama cezası
- D) AMAT = ıskalama cezası / isabet oranı

> **Açıklama:** Örneğin isabet 1 çevrim, ıskalama oranı %5 ve ıskalama cezası 50 çevrim ise AMAT = 1 + 0,05 × 50 = 3,5 çevrim olur.

---

## Bölüm 12 · Sentez, STA ve Kart Üzerinde

> **Etiket:** SENTEZ & KART · **Süre:** 3:22 · **Sahne:** 4 · **Lab:** `uart`

_RTL’den bit akışına: sentez, yerleştirme-yönlendirme, zamanlama raporu, ILA ve Basys3._

### 12 · Sahne 1 — Sentez ve Yerleştirme-Yönlendirme  `ch12-s1` · 0:49 · 99 kelime

Yazdığınız Verilog, çipe yüklenen bit akışına birkaç aşamada dönüşür. Önce elaborasyon modülleri açar, parametreleri çözer ve genel bir mantık ağı üretir. Sentez bu ağı hedef aileye özgü LUT, flip-flop, blok RAM ve DSP bloklarına eşler. Ardından yerleştirme, her hücreyi çipteki fiziksel bir konuma atar; yönlendirme ise aralarındaki telleri yönlendirme kanallarından geçirir. Son olarak yapılandırma bitleri bit akışı dosyasına yazılır. Saat kısıtı, pin konumları ve zamanlama öncelikli yerleştirme bu aşamaların sonucunu doğrudan etkiler. Raporlardaki kaynak kullanımı ve zamanlama özeti, tasarımın hedefe uygun olup olmadığını söyler. Her aşama bir rapor üretir; kaynak kullanımı ve zamanlama özeti bir sonraki denemenin başlangıç noktasıdır.

### 12 · Sahne 2 — Statik Zamanlama Analizi (STA)  `ch12-s2` · 0:50 · 109 kelime

Statik zamanlama analizi, bütün yazmaçtan yazmaca yolları tek tek benzetim yapmadan tarar. Her yol için başlama anına gecikmeler eklenir ve gerekli varış zamanıyla karşılaştırılır. Kurulum denetiminde fark, gereken süreden varış süresi çıkarılarak bulunur; negatif değer ihlal demektir. Örneğin on nanosaniyelik periyotta varış on virgül üç yüz on iki nanosaniye ise en kötü negatif zaman payı eksi sıfır virgül üç yüz on iki nanosaniyedir. Tutma denetimi ise aynı kenarda verinin çok erken gelmesini engeller. Rapor, kritik yolu ve ara gecikmeleri gösterir; çözüm için mantığı sadeleştirmek, aşama eklemek ya da yerleştirmeyi sıkılaştırmak gerekir. Zamanlama kısıtı olmadan sentez aracı hızı değil yalnızca alanı en aza indirmeye çalışır; bu yüzden kısıt dosyası zorunludur.

### 12 · Sahne 3 — ILA: Çipin İçine Osilaskop  `ch12-s3` · 0:47 · 94 kelime

Simülasyonda mükemmel çalışan bir tasarım, gerçek kartta beklenmedik davranabilir. Böyle anlarda çipin içine bir osilaskop koymak gerekir. Tümleşik mantık analizörü, yani ILA, seçtiğiniz iç sinyalleri gerçek saat hızında örnekleyip blok RAM'de saklayan bir çekirdektir. Bir tetikleme koşulu yazarsınız: örneğin geçerli sinyali bir iken durum üçe eşit olsun. Koşul sağlandığında ILA, öncesi ve sonrası ile birlikte belirli sayıda örneği yakalar ve JTAG üzerinden bilgisayara gönderir. Artık gerçek donanımın dalga formunu inceleyebilirsiniz. ILA blok RAM ve mantık kaynağı harcar; bu yüzden ölçülü kullanılmalıdır. Ölçüm penceresi ve tetik koşulu doğru seçilmezse değerli bir hata yakalanmadan kaçıp gidebilir.

### 12 · Sahne 4 — Basys3’te İlk Işık  `ch12-s4` · 0:56 · 124 kelime

Son durağımız gerçek bir geliştirme kartı: Basys 3. Üzerinde Artix-7 ailesinden otuz beş bin mantık hücreli bir FPGA, yüz megahertzlik bir osilatör, on altı anahtar, on altı LED, beş düğme ve dört haneli yedi parçalı gösterge bulunur. İlk deneyimiz kalp atışı: yirmi altı bitlik bir sayacı her yüz megahertzlik kenarda artırırız. Sayaç yirmi beşinci bitine ulaştığında LED'in durumunu değiştiririz. Otuz üç milyon beş yüz elli dört bin dört yüz otuz iki çevrimlik bu yarım periyot, saniyenin yaklaşık üç yüz otuz beş milisaniyesidir; yani LED yaklaşık bir virgül kırk dokuz hertzle yanıp söner. RTL, kısıt dosyası, sentez, bit akışı ve yükleme: artık siz de bir FPGA tasarımcısısınız. Bu noktadan sonra yapılacaklar bitmez: PWM ile LED parlaklığı, yedi parçalı gösterge sürücüsü, UART terminali ve kendi işlemciniz.

### 12 · Mini Test

**S1. 100 MHz’lik bir osilatörle 2^25 = 33.554.432 çevrimde bir çevrilen bir LED’in yanıp sönme frekansı yaklaşık nedir?**

- A) 0,75 Hz
- B) 1,49 Hz  ✅
- C) 3,13 Hz
- D) 14,9 Hz

> **Açıklama:** Tam bir yanıp sönme periyodu 2^26 = 67.108.864 çevrimdir: 100 MHz / 2^26 ≈ 1,49 Hz (her 0,335 s’de bir durum değişir).

**S2. Statik zamanlama analizinde kurulum zaman payı (setup slack) nasıl hesaplanır?**

- A) Varış zamanı − gerekli zaman
- B) Gerekli zaman − varış zamanı  ✅
- C) Saat periyodu × mantık derinliği
- D) Kaynak kullanımı / hedef kullanım

> **Açıklama:** Setup slack = gerekli varış zamanı − gerçek varış zamanı. Negatif slack, yolun saat periyoduna yetişmediğini (ihlal) gösterir.

---

_Toplam: 13 bölüm · 56 sahne · 44:08 ses · 5696 kelime · 26 test sorusu._
