# Sıfırdan SDR'a — Sunum Metni

> Bu dosya `src/data/chapters/*.js` içeriğinden otomatik üretilir (`node scripts/export-sunum.mjs`). Seslendirme metinleri ve mini test sorularının tamamını içerir.

## Bölüm 00 — Radyoyu Yazılımla Yapmak

*Antenden gelen dalgayı sayıya çevirip geri kalan her şeyi kodla kurmak: yazılım tanımlı radyonun vaadi budur.*

### 00 · Sahne 1 — Antenden Bit'e: Yeni Bir Radyo (00:43)

**Anlatım (85 kelime):** Bir radyo alıcısını düşünün: anten, filtre, yükselteç, karıştırıcı, demodülatör ve hoparlör. Geleneksel radyoda bu zincirin her halkası ayrı bir donanımdır ve yalnızca kendi işini yapar. Yazılım tanımlı radyoda ise sinyal, antene olabildiğince yakın bir yerde sayısallaştırılır; bundan sonraki filtreleme, aşağı çevirme ve demodülasyon işlemlerinin tamamı bilgisayarda akan kodla yapılır. Aynı donanım, farklı bir yazılımla bir anda uçak takip alıcısına, bir anda da meteoroloji uydusu yer istasyonuna dönüşebilir. Bu bölümde bu zinciri baştan sona kuracağız. Radyoyu donanımdan yazılıma taşımak, onu yeniden programlanabilir bir ölçüm aletine dönüştürür.

### 00 · Sahne 2 — Kara Kutudan Açık Kaynağa (00:42)

**Anlatım (91 kelime):** Geleneksel bir süperheterodin alıcıda kanal seçimi bir kristal filtrenin dar geçiş bandına, demodülasyon ise sabit bir devreye bağlıdır. Başka bir modülasyonu dinlemek için lehim makinesine ihtiyaç duyarsınız. Yazılım tanımlı radyoda bant genişliği, merkez frekans ve demodülasyon türü birer değişkendir. Yine de her şey yazılım değildir: ön uçtaki düşük gürültülü yükselteç, bant geçiren filtre ve analog sayısal dönüştürücü hâlâ fizikseldir ve performansın tavanını belirler. İyi bir SDR tasarımı, doğru örnekleme hızı ile temiz bir analog ön ucu birleştirir. Yazılım güncellemesiyle yeni bir demodülatör eklemek, yeni bir kart satın almaktan çok daha hızlıdır.

### 00 · Sahne 3 — Lamarr'dan USRP'ye: Fikrin Tarihi (00:44)

**Anlatım (95 kelime):** Fikrin kökleri bir hayli eskiye uzanır. Tesla ve Marconi'nin deneyleri radyonun doğuşunu müjdeledi. Bin dokuz yüz kırk ikide Hedy Lamarr ile George Antheil, frekans atlamalı bir haberleşme sistemi için patent aldı. Doksanlı yıllarda askeri SPEAKeasy programı sayısal sinyal işlemcilerle çok bantlı radyoyu denedi. İki binli yıllarda GNU Radio ve Ettus USRP açık kaynak yazılım radyo ekosistemini kurdu. İki bin on ikide ucuz DVB-T alıcı çiplerinin ham IQ çıkışı keşfedildi; RTL-SDR doğdu. Ardından HackRF ve düşük maliyetli geniş bant kartlar geldi. Bugün topluluklar kendi uydu yer istasyonlarını kuruyor. Yalnızca açık ve yasal yayınları dinlemeyi ilke edineceğiz.

### Mini Test — Bölüm 00

**S1. Yazılım tanımlı radyoyu geleneksel alıcıdan ayıran temel özellik nedir?**

- A) Antenin yerini tamamen yazılımın alması
- B) Sinyalin analog sayısal dönüştürücüyle sayısallaştırıldıktan sonra filtreleme ve demodülasyonunun yazılımla yapılması **(doğru)**
- C) Yalnızca sayısal modülasyonları dinleyebilmesi
- D) Hiç analog bileşen içermemesi

*Çözüm:* SDR, analog ön uçtan sonra sinyali örnekler; kanal seçimi, aşağı çevirme ve demodülasyon gibi işlemler işlemcide çalışan yazılımla yapılır. Anten, LNA ve ADC hâlâ fiziksel bileşenlerdir.

**S2. Hedy Lamarr ve George Antheil’in 1942 tarihli patenti hangi fikri içeriyordu?**

- A) Süperheterodin alıcı
- B) Sayısal darbe kod modülasyonu
- C) Frekans atlamalı (frequency hopping) haberleşme **(doğru)**
- D) Faz kilitli döngü

*Çözüm:* US 2.292.387 numaralı patent, verici ve alıcının senkron biçimde frekans değiştirdiği bir gizli haberleşme sistemini tarif eder; bu fikir günümüz yayma spektrum ve frekans atlama sistemlerinin öncüsüdür.

## Bölüm 01 — Sinyal Zinciri ve SDR Donanımı

*Antenden örnek akışına: filtre, yükselteç, karıştırıcı ve analog sayısal dönüştürücü.*

### 01 · Sahne 1 — RF Ön Uç: Antenden Örneklemeye (00:46)

**Anlatım (96 kelime):** Anten, havadaki elektromanyetik dalgayı çok küçük bir gerilime çevirir. Bu gerilim genellikle mikrovolt düzeyindedir; bu yüzden önce bant geçiren filtre istenmeyen güçlü yayınları ve görüntü frekanslarını bastırır, ardından düşük gürültülü yükselteç sinyali güçlendirir. Her katmanın bir kazancı, bir kaybı ve bir gürültü figürü vardır. Zincirin toplam gürültü figürünü büyük ölçüde ilk yükselteç belirler; sonraki kazançlar sinyali yükseltirken gürültüyü de birlikte büyütür. Amaç, analog sayısal dönüştürücüyü ne doyurmak ne de sinyali gürültü tabanının altında bırakmaktır. Kırk elli ohm empedans uyumu da yansımaları önler. Bu ön ucun kazancını ve gürültüsünü ayrı ayrı bilmek, sorunun nerede doğduğunu görmeyi kolaylaştırır.

### 01 · Sahne 2 — Karıştırıcı ve Yerel Osilatör (00:47)

**Anlatım (96 kelime):** Karıştırıcı, sinyali bir yerel osilatörle çarparak frekansını kaydırır. İki sinüs çarpıldığında toplam ve fark frekansları doğar: yüz megahertzlik bir yayın, doksan dokuz megahertzlik bir osilatörle çarpılırsa hem iki yüz on dokuz hem de bir megahertzlik bileşenler oluşur. Filtre birini seçer. Klasik alıcı bunu ara frekansa çevirerek yapar; sıfır ara frekanslı alıcı ise sinyali doğrudan tabana indirir. Tabana indirmede sinyalin hem kosinüs hem de sinüs kopyasıyla çarpılması gerekir; böylece pozitif ve negatif frekanslar birbirine karışmaz. Osilatör sızıntısı ve dengesizlikler ise spektrumda istenmeyen lekeler bırakır. Bu yüzden osilatörün saflığı ve I/Q eşleşmesi, en çok özen gösterilen tasarım kalemlerindendir.

### 01 · Sahne 3 — ADC: Analogu Sayıya Çevirmek (00:47)

**Anlatım (99 kelime):** Analog sayısal dönüştürücü, sürekli sinyali saniyede milyonlarca kez örnekler ve her örneği sınırlı sayıda basamağa yuvarlar. Bit sayısı dinamik aralığı belirler: ideal bir dönüştürücüde her bit yaklaşık altı desibel kazandırır; sekiz bitlik bir kartın teorik sinyal gürültü oranı elli desibel civarındadır. RTL-SDR sekiz bit ve yaklaşık iki buçuk milyon örnekle çalışırken, USRP B210 on iki bit ve elli altı megaörnekle saniyede daha geniş bir pencere açar. Örnekleme hızı genişliği, bit derinliği ise küçük sinyalleri görebilme yeteneğinizi belirler. Gerçek performansı ise kazanç, filtre ve gürültü belirler. Zayıf bir uydu sinyali, bit derinliği yetmeyen bir kartta gürültü basamakları arasında kolayca kaybolur.

### 01 · Sahne 4 — Örnek Akışı ve Veri Yolu (00:45)

**Anlatım (94 kelime):** Örneklenen IQ çiftini bilgisayara yetiştirmek ciddi bir veri yolu gerektirir. Sekiz bitlik karma bir örnek iki bayttır; iki buçuk milyon örnek saniyede yaklaşık kırk sekiz megabit demektir ve USB iki veri yoluna rahatça sığar. On altı bitlik karma örnek ise dört bayttır; yirmi megaörnekte saniyede üç yüz yirmi megabitlik bir akış doğar ve USB iki'nin pratik sınırlarını zorlar. Bu yüzden geniş bant kartları USB üç veya Gigabit Ethernet kullanır. Kayıt dosyaları ham IQ örneklerini içerir; aynı dosyayı tekrar oynatmak deneyleri birebir yinelenebilir kılar. librtlsdr, UHD ve SoapySDR gibi kütüphaneler donanımı ortak bir dille konuşturur.

### Mini Test — Bölüm 01

**S1. Bir alıcı zincirinde toplam gürültü figürünü en çok hangi kademe belirler?**

- A) En sondaki demodülatör
- B) Antene en yakın ilk yükselteç (LNA) ve ondan önceki kayıplar **(doğru)**
- C) Hoparlör yükselteci
- D) USB kablosu

*Çözüm:* Friis gürültü formülüne göre sonraki kademelerin gürültü katkısı önceki kademelerin kazancıyla azalır. Bu yüzden antene yakın LNA ve öncesindeki filtre/kablo kayıpları toplam gürültü figürünü belirler.

**S2. 8 bitlik karma (I/Q) örnekle 2,4 MS/s hızında üretilen ham veri hızı yaklaşık ne kadardır?**

- A) 4,8 Mbit/s
- B) 19,2 Mbit/s
- C) 38,4 Mbit/s **(doğru)**
- D) 480 Mbit/s

*Çözüm:* Her karma örnek I ve Q için 2 × 8 = 16 bit = 2 bayttır. 2,4×10⁶ örnek/s × 16 bit = 38,4 Mbit/s (4,8 MB/s) eder; USB 2.0’a rahatça sığar.

## Bölüm 02 — IQ Örnekleme ve Karma Sinyaller

*Pozitif ve negatif frekansı ayırt etmenin anahtarı: iki dik kanal ve dönen bir fazör.*

### 02 · Sahne 1 — Neden İki Kanal? I ve Q (00:44)

**Anlatım (106 kelime):** Bir sinüsün üç bilinmeyeni vardır: genlik, frekans ve faz. Gerçek bir sensör yalnızca anlık gerilimi ölçtüğü için pozitif ve negatif frekansı ayırt edemez. Bunu çözmek için sinyali iki dik bileşene ayırırız: kosinüsle çarpılan gerçek kısım I, eksi sinüsle çarpılan sanal kısım Q. Artık elimizde karma bir sayı, yani bir fazör vardır. Uzunluğu genliği, açısı fazı, zamana göre dönüş hızı ise frekansı verir. Tek bir karma örnek, bir sinüsün hem genliğini hem fazını taşır. Bu iki kanal, yazılım tanımlı radyonun en temel yapı taşıdır ve bütün demodülasyonlar bir biçimde bu düzlemde olur. Bu yüzden bir SDR kartının en temel çıkışı I ve Q’dan oluşan ikili bir akıştır.

### 02 · Sahne 2 — Karma Üstel: Dönen Fazör (00:45)

**Anlatım (106 kelime):** Euler özdeşliği ile dönen bir fazörü karma üstel olarak yazarız: e üzeri j omega t eşittir kosinüs omega t artı j sinüs omega t. Bu ifade birim çember üzerinde saat yönünün tersine sabit hızla döner. Karmaşık eşleniği ise eksi omega ile saat yönünde döner; yani negatif frekansı temsil eder. Gerçek bir kosinüs aslında iki zıt yönde dönen fazörün toplamıdır, bu yüzden spektrumunda iki simetrik çizgi görünür. Karma sinyalde ise bu simetri kırılır: artık tek bir yön vardır. Bu ayrımı kavradığınızda, negatif frekansların neden yapay bir kurgu değil de tasarımın kalbi olduğunu göreceksiniz. Karma üstel, frekansı tek bir sayıyla ifade etmeyi mümkün kılan en yalın matematiksel nesnedir.

### 02 · Sahne 3 — Negatif Frekans ve Spektrum Simetrisi (00:49)

**Anlatım (106 kelime):** Gerçek bir sinyal örneklediğimizde spektrumu sıfırın etrafında simetrik iki yarım kopyadan oluşur; negatif frekanslar aslında pozitiflerin aynasıdır. Karma bir sinyali örneklediğimizde ise örnekleme bandı eksi f_s bölü iki ile artı f_s bölü iki arasında tek bir penceredir. Bu pencerede frekansı eksi bir megahertz olan bir sinyal, artı tarafa göre ters yönde dönen gerçek bir sinyaldir; fiziksel olarak da anlamlıdır. Karma karıştırma, spektrumu sağa ya da sola, aynasını üretmeden kaydırır. Spektrumu bu eksende doğru okumak, bir sinyalin hangi tarafa düştüğünü ve karmaşık örneklemenin neden bant genişliğini iki katına çıkardığını anlamanın anahtarıdır. Bu sayede karma örnekleme, aynı donanımla iki kat daha geniş bir spektrumu tek seferde görmenizi sağlar.

### 02 · Sahne 4 — DC Offset, IQ Dengesizliği ve Hayalet (00:47)

**Anlatım (97 kelime):** Gerçek IQ zincirlerinde iki kanal hiçbir zaman kusursuz eşleşmez. Yerel osilatör sızıntısı, karma sinyalin sıfır frekansına bir DC lekesi bırakır. I ve Q yollarının kazancı ya da fazı birbirini tutmazsa, istenen tonun aynası olan bir görüntü hayaleti eksi frekansta belirir. Görüntü bastırma oranı, istenen bileşenin görüntüye oranıdır ve desibel cinsinden ölçülür. RTL-SDR gibi düşük maliyetli alıcılarda merkezdeki DC çentiği meşhurdur; kanalı birkaç yüz kilohertz kaydırıp yazılımda geri taşımak bu lekeyi görüş alanının dışına çıkarır. Basit bir IQ dengesizliği düzeltmesi de hayaleti elli desibelin üzerinde bastırabilir. Kalibrasyon rutinleri bu kusurları veriden sildiğinde spektrum olması gerektiği gibi temiz görünür.

### 02 · Sahne 5 — IQ Düzleminde Modülasyonun Doğuşu (00:48)

**Anlatım (93 kelime):** Karma düzlem bir bakıma umumi bir sahne gibidir. Bir sinyalin o andaki genliği başlangıç noktasına olan uzaklık, fazı ise yatay eksenle yaptığı açıdır. Genliği birkaç basamak arasında değiştirirsek genlik kaydırmalı anahtarlama, fazı ayrık noktalara yerleştirirsek faz kaydırmalı anahtarlama elde ederiz. Frekansı değiştirmek ise noktanın çember üzerindeki dönüş hızını değiştirmektir. Analog demodülasyon da aynı düzlemde bir izleme probleminin başka adıdır: AM'de yarıçapı, FM'de açıyı, SSB'de ise vektörün kendisini izleriz. Böylece birbirinden bağımsız görünen bütün modülasyonlar tek bir geometriye indirgenir. Takımyıldız bir modülasyonun kimlik kartı gibidir; noktaların dağılımına bakarak hangi kipte çalıştığını çoğu zaman anlayabilirsiniz.

### Mini Test — Bölüm 02

**S1. Karma (complex) bir sinyalin gerçek bir sinyale göre en önemli avantajı nedir?**

- A) Daha az bellek kullanması
- B) Pozitif ve negatif frekansları ayırt edebilmesi ve örnekleme başına tek taraflı tam bant genişliği sağlaması **(doğru)**
- C) Gürültüyü fiziksel olarak yok etmesi
- D) ADC bit sayısını artırması

*Çözüm:* Gerçek sinyalin spektrumu simetriktir ve negatif frekanslar pozitiflerin aynasıdır. Karma I/Q temsili iki dik bileşen taşıdığı için f_s örnekleme hızıyla [−f_s/2, +f_s/2] boyunca tek taraflı bir bant verir.

**S2. Bir alıcıda I ve Q yolları arasında kazanç/faz dengesizliği varsa spektrumda ne görülür?**

- A) Yalnızca gürültü tabanı yükselir
- B) İstenen sinyalin aynası olan bir görüntü (image) bileşeni ve merkezde DC ofseti **(doğru)**
- C) Örnekleme hızı iki katına çıkar
- D) Sinyalin frekansı sıfıra iner

*Çözüm:* Kazanç veya faz uyuşmazlığı, karma karıştırmada istenen frekansın eksi taraftaki aynasını bastırmayı başaramaz; LO sızıntısı da sıfır frekansta DC lekesi oluşturur.

## Bölüm 03 — Örnekleme ve Dijital Aşağı Çevirme

*Nyquist’ten NCO’ya, CIC’ten desimasyona: geniş bandı dar bir kanala indirmenin matematiği.*

### 03 · Sahne 1 — Nyquist ve Örnekleme Teorisi (00:51)

**Anlatım (105 kelime):** Bir sinyali örneklerken en yüksek frekansının en az iki katı hızda örneklememiz gerekir; buna Nyquist koşulu denir. Örnekleme, spektrumu her örnekleme frekansında bir öncekinin kopyasını oluşturacak biçimde tekrarlar. Kopyalar birbirine değmiyorsa özgün bant filtrelenerek kusursuz geri kazanılır. Eğer bant, örnekleme frekansının yarısını aşarsa komşu kopyalar üst üste biner ve yüksek frekanslar düşük frekanslı sahte bir hayalete katlanır. Buna örtüşme, yani aliasing denir. Analog ön filtrenin görevi tam da bunu engellemektir. Karma örneklemede ise tek taraflı bir bant genişliği söz konusudur: saniyede f_s karma örnek, sıfır merkezli f_s genişliğinde bir pencere verir. Örnekleme hızı ile bant genişliği arasındaki bu basit oran, bütün alıcı tasarımının ilk hesabıdır.

### 03 · Sahne 2 — Bant Geçiren Örnekleme (00:44)

**Anlatım (92 kelime):** Örnekleme frekansını, sinyalin en yüksek frekansının iki katından küçük seçmek her zaman hata değildir. Eğer sinyal dar bir banda sıkışmışsa, yeterince yüksek bir ara frekanstaki bu bandı bilinçli olarak katlayabiliriz. Örneğin yüz megahertzlik bir yayını, kırk megahertz gibi bir örnekleme hızıyla örneklediğimizde kopyalardan biri tabana yakın bir yere düşer. Yeter ki bandın genişliği kopyalar arasındaki boşluğa sığsın ve bandın hiçbir parçası başka bir kopyanın üstüne binmesin. Buna bant geçiren örnekleme denir. RTL-SDR gibi kartlar da yüksek frekanslı sinyalleri önce iç karıştırıcıyla ara frekansa indirip örnekler; bazı kartlar ise doğrudan örnekleme kipiyle çalışır.

### 03 · Sahne 3 — Dijital Aşağı Çevirme: NCO ve Karıştırıcı (00:47)

**Anlatım (103 kelime):** Dijital aşağı çevirme zinciri, istenen kanalı geniş bantlı örnek akışının içinden seçip tabana taşır. İlk adım sayısal kontrollü osilatör, yani NCO'dur. Her örnekte açısını sabit bir adımla artıran bir faz akümülatörü, eksi frekansa dönen karma bir üstel üretir. Bu üstel, gelen karma örneklerle çarpıldığında seçilen kanal sıfır frekansa kayar; komşu kanallar ise yana savrulur. Bu işlem sıradan bir karma çarpımdır ve dört gerçek çarpma ile iki toplamadan oluşur. İstenen kanal artık tabanda olduğuna göre, onu diğerlerinden ayıracak bir alçak geçiren filtre uygulanır. Kalan örnekler ise artık gereksiz hızda olduğu için seyreltilir. Sayısal olarak yapılan bu kaydırma, analog bir karıştırıcının bütün sınırlamalarını geride bırakır.

### 03 · Sahne 4 — CIC, FIR ve Desimasyon (00:47)

**Anlatım (103 kelime):** Aşağı çevirmeden sonra örnek hızı hâlâ gereğinden yüksektir; seyreltme, yani desimasyon, her M örnekten birini tutarak hızı düşürür. Ama önce alçak geçiren bir filtreyle yeni örnekleme frekansının yarısını aşan her şeyi bastırmak zorundayız; yoksa savrulan komşu kanallar tabana katlanır. Yüksek hızda çalışan bu filtrenin ilk kademesi sıklıkla CIC filtresidir: yalnızca toplayıcı ve gecikme hatlarından oluşur, çarpma gerektirmez. CIC'in sinc biçimli geçişi yüksek frekanslarda hafif bir düşüş yaratır; bunu sonraki FIR filtresi düzeltir. Sonunda yüz iki yüz kilosample saniyelik dar bantlı bir akış kalır ve demodülasyon çok daha az işlemle yapılır. Böylece filtreleme ve seyreltme, aynı hız bütçesi içinde birbirini tamamlayan iki adım olur.

### 03 · Sahne 5 — Desimasyon Oranı ve Örnek Hızı Bütçesi (00:42)

**Anlatım (97 kelime):** Desimasyon oranını seçmek bir bütçe problemidir. Geniş bantlı FM yayını için en az iki yüz kilohertzlik bir bant gerekir; bu da en az iki yüz kırk kilosample saniyelik bir karma örnek hızı demektir. Dar bantlı amatör bir SSB kanalı için altmış kilosample, hatta kırk sekiz kilosample yeterlidir. Girişte iki buçuk megaörnek varsa, önce dörde, sonra beşe, ardından ikiye bölerek adım adım inebiliriz. Her kademedeki oranın tamsayı olması filtrenin daha kolay tasarlanmasını sağlar. Örnek hızını gereğinden fazla düşürmek kanalın kenarlarını keser; gereğinden yüksek tutmak ise işlemciyi boşa yorar. Doğru oran, bant genişliğinin biraz üzerinde bir güvenlik payı bırakır.

### Mini Test — Bölüm 03

**S1. 2,4 MS/s karma örnekle 200 kHz genişliğinde bir FM kanalını 240 kS/s’ye indirmek için toplam desimasyon oranı kaç olmalıdır?**

- A) 4
- B) 5
- C) 10 **(doğru)**
- D) 24

*Çözüm:* 2,4×10⁶ / 240×10³ = 10. Örneğin 2,4 MS/s → ÷2 = 1,2 MS/s → ÷5 = 240 kS/s; toplam desimasyon oranı 2×5 = 10’dur.

**S2. Bant geçiren (IF) örneklemede 70 MHz merkezli 200 kHz genişliğinde bir bandı 2. Nyquist bölgesinden tabana katlamak için uygun bir örnekleme hızı aşağıdakilerden hangisidir?**

- A) 1 MS/s
- B) 4 MS/s
- C) 25 MS/s **(doğru)**
- D) 140 MS/s

*Çözüm:* 70 MHz bandı için 2f_H/k < f_s < 2f_L/(k−1) koşulları sağlanmalıdır. k = 6 civarında f_s ≈ 23,5–24 MS/s seçilebilir; 25 MS/s bandı tabana yakın bir kopyaya taşır. 140 MS/s doğrudan Nyquist örneklemedir, 4 ve 1 MS/s ise bandı çok yüksek k bölgelerinde katlayamaz.

## Bölüm 04 — Spektrum ve Waterfall

*FFT’nin gerçek hesabıyla sinyali görmek, pencereyi seçmek, ortalamayla gürültüyü yumuşatmak.*

### 04 · Sahne 1 — FFT: Zamanı Frekansa Katlamak (00:44)

**Anlatım (100 kelime):** Spektrum, bir sinyalin içinde hangi frekanslardan ne kadar bulunduğunu gösterir. Ayrık Fourier dönüşümü bunu N örneği N frekans kutusuna ayırarak hesaplar. Doğrudan hesap N kare işlem isterken, hızlı Fourier dönüşümü olan FFT, böl ve yönet yöntemiyle bunu N çarpı logaritma N'e indirir; bin yirmi dört noktada fark yüz kattan fazladır. Her kutunun frekans aralığı örnekleme hızının N'e bölümüdür. Örneğin iki buçuk megaörnek ve iki bin elli altı noktalık FFT, yaklaşık bin iki yüz yirmi hertzlik bir çözünürlük verir. Spektrum ekranında gördüğümüz parlak çizgiler, aslında bu kutu enerjileridir. FFT uzunluğu arttıkça çözünürlük iyileşir, ama pencere süresi uzadığı için zaman çözünürlüğü kötüleşir.

### 04 · Sahne 2 — Pencere Fonksiyonları ve Sızıntı (00:47)

**Anlatım (101 kelime):** FFT'yi her zaman sonlu bir zaman penceresi içinde alırız ve pencerenin kenarlarındaki ani kesilmeler spektrumda yan loblar, yani sızıntı yaratır. Dikdörtgen pencere en dar ana lobu verir ama yan lobları yüksektir; güçlü bir taşıyıcının yanındaki zayıf sinyalleri gizleyebilir. Hann penceresi yan lobları hızla düşürür, ana lobu biraz genişletir. Blackman-Harris ise çok daha derin bastırma sağlar ama çözünürlüğü daha da azaltır. Ayrıca bir sinyal iki kutu arasına düştüğünde okunan tepe değeri düşer; buna çit etkisi kaybı denir. Pencere seçimi, çözünürlük ile dinamik aralık arasında bir denge kurmaktır. Spektrum izlerken pencerenin yalnızca bir yazılım parametresi değil, ölçümün doğruluğunu belirleyen bir seçim olduğunu unutmayın.

### 04 · Sahne 3 — Güç, Desibel ve Ortalama (00:48)

**Anlatım (101 kelime):** Spektrum analizörleri gücü logaritmik ölçekte, desibel cinsinden gösterir; böylece çok zayıf ve çok güçlü sinyaller aynı ekranda görünür. Bir kutunun gürültüsü, çözünürlük bandı genişliğiyle doğru orantılıdır; bant on kat genişlerse gürültü tabanı on desibel yükselir. Oda sıcaklığında her hertz için ısıl gürültü eksi yüz yetmiş dört dBm'dir; ön uç gürültü figürü ve bant genişliği eklenince gerçek taban ortaya çıkar. Tek bir FFT karesi tırtıklıdır. Üstel ortalama, yeni kareyi ağırlıklı olarak önceki ortalamaya karıştırarak gürültüyü yumuşatır ve tabanı düşürür; ama ortalama süresi uzadıkça kısa süreli sinyalleri kaçırma riski artar. Ölçüm yaparken RBW’yi ve ortalama sayısını ekranda okumak, gürültü tabanı karşılaştırmalarını anlamlı kılar.

### 04 · Sahne 4 — Waterfall ve Sinyal Tespiti (00:48)

**Anlatım (104 kelime):** Spektrum anlık bir fotoğraftır; waterfall ise zamanın filmi. Her FFT karesinin gücü bir renk satırına çevrilir ve yeni satır yukarıdan aşağıya doğru kaydırılır. Yatay eksen frekans, dikey eksen zamandır; renk ise gücü temsil eder. Böylece saniyede yalnızca birkaç milisaniye süren paketler, yavaşça değişen taşıyıcılar ve atlamalı yayınlar tek bakışta görülür. Bir sinyali otomatik bulmak için gürültü tabanının üzerine bir eşik koyarız; eşiği aşan her kutu bir tespit adayıdır. Eşik çok alçak olursa gürültü sahte alarmlar üretir, çok yüksek olursa zayıf sinyaller gözden kaçar. Bu ödünleşim, spektrum izlemenin temel sorusudur. Waterfall’da dikey eksende okunan süre, sinyalin ne kadar sürdüğünü ve ne sıklıkla tekrarlandığını da söyler.

### Mini Test — Bölüm 04

**S1. 2,4 MS/s örnekleme hızıyla 4096 noktalık bir FFT’nin kutu (bin) aralığı kaç Hz’dir?**

- A) ≈ 293 Hz
- B) ≈ 586 Hz **(doğru)**
- C) ≈ 1172 Hz
- D) ≈ 2400 Hz

*Çözüm:* Δf = f_s / N = 2,4×10⁶ / 4096 ≈ 585,9 Hz. 2048 noktada bu değer ≈1172 Hz olurdu.

**S2. FFT’de Hann penceresi kullanmanın dikdörtgen pencereye göre başlıca etkisi nedir?**

- A) Frekans çözünürlüğünü keskinleştirir ve ana lobu daraltır
- B) Spektral sızıntıyı (yan lobları) azaltır, karşılığında ana lobu genişletir **(doğru)**
- C) Gürültü tabanını tamamen yok eder
- D) Örnekleme hızını iki katına çıkarır

*Çözüm:* Kenarları yumuşatan pencereler ani kesilmeyi azaltır; yan loblar bastırılırken ana lob genişler, yani yakın frekansları ayırma gücü bir miktar azalır.

## Bölüm 05 — Analog Demodülasyon

*AM’de zarfı, FM’de fazın türevini, SSB’de tek yan bandı karma düzlemden geri kazanmak.*

### 05 · Sahne 1 — AM: Zarftan Sese (00:49)

**Anlatım (99 kelime):** Genlik modülasyonunda taşıyıcının genliği mesajla birlikte değişir. Zaman ifadesi, taşıyıcı genliği çarpı bir artı m çarpı mesaj çarpı kosinüs taşıyıcıdır. Burada m modülasyon indeksidir; birden küçük olduğunda zarf bozulmadan kalır, birden büyük olduğunda zarf kendini keser ve spektrumda istenmeyen yan bantlar doğar. Karma örneklerden demodülasyon çok kolaydır: I karesi artı Q karesinin karekökü zarfı verir. Zarfın üzerindeki sabit taşıyıcı bileşenini bir yüksek geçiren filtreyle kaldırdığınızda mesaj sesi ortaya çıkar. AM'in bant genişliği mesajın en yüksek frekansının iki katıdır; taşıyıcı gücün büyük bölümü bilgi taşımadığı için verim düşüktür. Ayrıca taşıyıcıdan gelen DC bileşeni kaldırılmadan ses çıkışında istenmeyen bir uğultu kalır.

### 05 · Sahne 2 — FM ve PM: Frekansı Bilgiye Çevirmek (00:47)

**Anlatım (99 kelime):** Frekans modülasyonunda taşıyıcının genliği sabit kalır, anlık frekansı mesajla değişir. Mesajın integrali anlık faza eklenir; bu yüzden FM demodülatörü aslında fazın zamana göre türevini alır. Karma düzlemde bunun zarif bir yolu vardır: ardışık iki örneğin çarpma sonucunun sanal kısmı, yani çapraz çarpım, faz farkının sinüsünü verir. Bu farkı örnekleme periyoduna bölmek anlık frekansı, dolayısıyla mesajı geri kazandırır. Faz modülasyonu ise doğrudan fazı değiştirir ve FM'in türevi gibi davranır. Carson kuralına göre bant genişliği yaklaşık olarak iki çarpı sapma artı mesaj frekansıdır. Yayın FM'inde yetmiş beş kilohertz sapma ve on beş kilohertzlik sesle yaklaşık yüz seksen kilohertzlik bir bant doğar.

### 05 · Sahne 3 — SSB: Tek Yan Bant Yeter (00:45)

**Anlatım (104 kelime):** Genlik modülasyonlu bir sinyalin spektrumu taşıyıcı ve onun iki yanında birbirinin aynası olan iki yan banttan oluşur. Hem taşıyıcı hem de yan bantlardan biri bilgiyi tek başına taşıyabildiğine göre, bunları göndermek israftır. Tek yan bant modülasyonu tam olarak bunu yapar: taşıyıcıyı ve bir yan bandı bastırır, yalnızca üst ya da alt yan bandı bırakır. Bant genişliği yarıya iner ve verici gücünün neredeyse tamamı bilgiye gider. Alıcıda ise artık zarf dedektörü işe yaramaz; çünkü zarf mesajı doğrusal olarak taşımaz. Bunun yerine taşıyıcıya senkron bir kopyayla çarpma yapan çarpım dedektörü, yani bir BFO gerekir. Amatör telsizde altı kilohertzlik klasik AM'e karşı üç kilohertzlik SSB tercih edilir.

### 05 · Sahne 4 — Zarf mı Faz mı? Doğru Dedektörü Seçmek (00:47)

**Anlatım (95 kelime):** Bir sinyali demodüle etmek, karma düzlemdeki izi anlamlı bir ses ya da veriye çevirmektir. Zarf dedektörü ucuzdur ve AM yayını için yeterlidir, ancak gürültüye karşı duyarlıdır ve SSB'yi çözemez. Çarpım dedektörü taşıyıcıyı yazılımda yeniden üretir; SSB, CW ve dar bantlı dijital modülasyonlar için idealdir, fakat faz hatasına karşı hassastır. FM diskriminatörü genlik değişimlerini görmezden geldiği için gürültüye karşı daha dayanıklıdır; üstelik capture etkisi sayesinde daha güçlü istasyon zayıfı bastırır. Faz kilitli döngü ise hem FM'i hem de taşıyıcı kurtarmayı tek yapıda birleştirir. Doğru demodülatörü seçmek, sinyalin bilgiyi genlikte, fazda mı yoksa frekansta mı taşıdığına bakmaktır.

### Mini Test — Bölüm 05

**S1. Taşıyıcı frekansı 100 MHz, sapması 75 kHz ve en yüksek ses frekansı 15 kHz olan bir FM yayınının Carson kuralına göre bant genişliği nedir?**

- A) 30 kHz
- B) 90 kHz
- C) 150 kHz
- D) 180 kHz **(doğru)**

*Çözüm:* Carson kuralı: B ≈ 2(Δf + f_m) = 2(75 + 15) = 180 kHz. Yayın FM kanalı 200 kHz’lik aralığa bu yüzden rahatça sığar.

**S2. Bir AM sinyalinde modülasyon indeksi m > 1 olursa ne olur?**

- A) Zarf bozulmadan kalır, bant genişliği yarıya iner
- B) Zarf kendini keser (aşırı modülasyon) ve fazladan yan bantlar oluşur **(doğru)**
- C) Taşıyıcı tamamen kaybolur ve sinyal FM’e dönüşür
- D) Demodülasyon için BFO gerekli hale gelir

*Çözüm:* m > 1 olduğunda 1 + m·m(t) ifadesi negatif olabilir; zarf sıfırı geçerken kırpılır, bu da bozulmaya ve komşu kanala taşan ek spektral bileşenlere yol açar.

## Bölüm 06 — Dijital Modülasyon

*Bitleri karma düzlemde noktalara, çemberlere ve alt taşıyıcılara yerleştirmek.*

### 06 · Sahne 1 — Semboller, Bitler ve Takımyıldız (00:45)

**Anlatım (107 kelime):** Sayısal modülasyonda bitler tek tek kabloya binmez; belirli sayıda bit bir sembolde toplanır. M noktalı bir takımyıldızda her sembol logaritma iki tabanında M bit taşır. Dört noktalı QPSK'da her sembol iki bit, on altı noktalı QAM'da dört bit, iki yüz elli altı noktalı QAM'da sekiz bit bulunur. Sembol hızı saniyede kaç sembol gönderildiğini, bit hızı ise bunun bit sayısıyla çarpımını verir. Her sembol karma düzlemde bir noktadır; I ve Q bileşenleri iki ayrı genlik değişkeni gibi davranır. Gray kodlamasıyla komşu noktalara tek bit farkı yerleştirilir; böylece gürültü bir sembolü komşusuna kaydırdığında yalnızca bir bit hata yapar. Takımyıldızın ne kadar sıkışık olduğu, gürültüye ne kadar dayanıklı olacağını belirler.

### 06 · Sahne 2 — ASK, FSK ve GFSK (00:48)

**Anlatım (98 kelime):** En basit sayısal modülasyonlar bilgiyi tek bir fiziksel nicelikte taşır. Genlik kaydırmalı anahtarlamada taşıyıcı ya vardır ya yoktur; alıcı bir zarf dedektörüyle bunu ayırt edebilir, ancak zayıf sinyallerde gürültü genlikle karışır. Frekans kaydırmalı anahtarlamada bitlere göre iki ayrı ton gönderilir. Tonlar arasındaki fark sembol süresinin tersinden yeterince büyükse iki ton dik kalır ve alıcı hangi tonda enerji olduğuna bakar. Bluetooth gibi sistemlerde Gauss şekillendirmeli FSK kullanılır: veri darbeleri yumuşatılarak yan bantlar bastırılır ve komşu kanallara taşma azaltılır. Bu yüzden GFSK, basitliği ve dar spektrumuyla kısa mesafe kablosuzların favorisidir. FSK'da genlik sabit kaldığı için güç yükselteçleri de verimli çalışır.

### 06 · Sahne 3 — BPSK ve QPSK (00:51)

**Anlatım (102 kelime):** Faz kaydırmalı anahtarlamada bilgi taşıyıcının fazına yazılır. BPSK'da iki nokta vardır: sıfır ve yüz seksen derece. Yani sembol artı bir ya da eksi birdir; bu iki nokta arasındaki uzaklık en büyük olduğu için BPSK gürültüye karşı en dayanıklı ikili modülasyondur. QPSK'da I ve Q eksenlerine ikişer nokta yerleştirilir; sembol başına iki bit taşınır ve aynı bant genişliğinde hız iki katına çıkar, karşılığında noktalar biraz yaklaşır. QPSK'da doksan derecelik belirsizlik vardır: alıcı takımyıldızı döndürmüş olabilir, bunu çerçeve başlığındaki bilinen semboller çözer. Bu modülasyonlar uydu bağlantılarında, GPS'te ve kablosuz ağlarda yaygın olarak kullanılır. Semboller arası geçişte faz sıçraması yaratmamak için darbe şekillendirme filtreleri kullanılır.

### 06 · Sahne 4 — QAM: Daha Çok Nokta, Daha Az Mesafe (00:44)

**Anlatım (99 kelime):** QAM, genlik ve fazı birlikte kullanarak aynı bantta daha çok bit taşır. Kare bir takımyıldızda noktalar bir ızgaraya dizilir; on altı, altmış dört ve iki yüz elli altı nokta sırasıyla dört, altı ve sekiz bitlik semboller üretir. Ama her ek bit noktaları birbirine yaklaştırır. Ortalama sembol enerjisi sabit tutulduğunda en yakın iki nokta arasındaki uzaklık M arttıkça küçülür; aynı gürültü seviyesinde karar sınırları daha kolay aşılır. Bu yüzden yüksek kademeli QAM yalnızca yüksek sinyal gürültü oranı olan kanallarda kullanılır. Kablosuz sistemler kanal iyiyken kademeyi yükseltir, kötüleşince düşürür. Buna uyarlamalı modülasyon ve kodlama denir; hız değil, önce bağlantının korunması esastır.

### 06 · Sahne 5 — OFDM: Çok Taşıyıcıyla Geniş Bant (00:49)

**Anlatım (107 kelime):** Geniş bantlı bir kanalda tek bir taşıyıcıyla çok yüksek hızda sembol göndermek, çok kısa sembol süreleri ve dolayısıyla çok pahalı bir ekolayzır demektir. OFDM bunun yerine bandı yüzlerce hatta binlerce dar alt taşıyıcıya böler. Her alt taşıyıcı yavaş semboller taşır ve alt taşıyıcıların aralığı sembol süresinin tersi seçildiğinde birbirine dik kalır; yani yan lobları diğer taşıyıcıların tam sıfır noktalarına düşer. Verici bu alt taşıyıcıları bir ters FFT ile tek seferde üretir, alıcı ise FFT ile ayırır. Kanalın gecikmeli kopyalarının semboller arasını karıştırmaması için her sembolün başına döngüsel önek eklenir. Wi-Fi, LTE, beşinci nesil ve sayısal yayıncılık bu fikrin üzerine kuruludur; bedeli ise yüksek tepe ortalama güç oranıdır.

### Mini Test — Bölüm 06

**S1. 64-QAM’da sembol hızı 1 MBaud ise ham bit hızı kaç Mbit/s’dir?**

- A) 4 Mbit/s
- B) 6 Mbit/s **(doğru)**
- C) 8 Mbit/s
- D) 64 Mbit/s

*Çözüm:* 64-QAM’da her sembol log₂64 = 6 bit taşır. 1 MBaud × 6 bit/sembol = 6 Mbit/s.

**S2. OFDM’de döngüsel önek (cyclic prefix) ne işe yarar?**

- A) Sinyalin tepe gücünü düşürür
- B) Çok yollu gecikmeli kopyaların sembol sonuna taşmasını sembol başına zarar vermeden soğurur, semboller arası girişimi azaltır **(doğru)**
- C) Alt taşıyıcıları birbirine dik hale getirir
- D) FFT boyutunu yarıya indirir

*Çözüm:* Döngüsel önek, sembolün sonundan bir parçanın başa kopyalanmasıdır. Kanalın gecikme yayılımı önek süresinden kısaysa semboller arası girişim (ISI) önek içinde kalır ve FFT penceresi temiz bir dairesel evrişim görür. Tepe gücünü ise artırır.

## Bölüm 07 — Senkronizasyon

*Kazanç, frekans, zamanlama ve faz: alıcının vericiyle aynı nabızda buluşması.*

### 07 · Sahne 1 — AGC ve Sinyal Seviyesi (00:48)

**Anlatım (106 kelime):** Alıcıya gelen sinyalin gücü, antenin konumundan hava durumuna kadar pek çok etkene bağlı olarak onlarca desibel değişebilir. Çok zayıf sinyal sayısal gürültünün içinde kaybolur; çok güçlü sinyal ise ön ucu doyurur ve bozulma üretir. Otomatik kazanç kontrolü, çıkış seviyesini ölçüp kazancı geri beslemeyle ayarlayan bir döngüdür. Hızlı atak, ani güçlü bir sinyalde kazancı hemen düşürür; yavaş bırakma ise sinyal kaybolduktan sonra kazancı yavaşça yükseltir. Kazanç dağılımı da önemlidir: gürültü figürünü ilk kademe belirlediği için ön uç kazancı yeterli olmalı, ama ADC'yi doyurmamalıdır. RTL-SDR gibi kartlarda kazanç adımlarını elle seçmek, otomatik kipten çoğu zaman daha iyi sonuç verir. İyi bir AGC, sinyali ne bağırmadan ne fısıldamadan taşır.

### 07 · Sahne 2 — Taşıyıcı Frekans Ofseti (CFO) (00:47)

**Anlatım (99 kelime):** Verici ve alıcının osilatörleri hiçbir zaman tam aynı frekansta değildir. Kristal toleransı milyonda birkaç parça olduğunda bile, bir gigahertzde bu birkaç kilohertzlik bir kayma demektir. Buna taşıyıcı frekans ofseti denir ve takımyıldızın zamanla dönmesine yol açar. Kabaca düzeltme iki aşamada yapılır: önce spektrumda güçlü bir taşıyıcı ya da pilot aranarak kaba ofset bulunur ve çıkarılır; ardından faz ve frekansı birlikte izleyen bir döngü ince kalıntıyı sıfıra çeker. Ucuz kartlarda saat toleransı elli ppm'e kadar çıkabilir; bu yüzden yazılım kalibrasyonu ve iyi bir referans osilatör çok değerlidir. CFO düzeltilmeden PSK'ta karar sınırları sürekli döner ve hiçbir sembol güvenilir biçimde okunamaz.

### 07 · Sahne 3 — Zamanlama ve Sembol Senkronu (00:50)

**Anlatım (101 kelime):** Alıcı, sembolleri tam doğru anlarda örneklemek zorundadır; bir çanın ucunu kaçırırsanız göz diyagramı kapanır. Vericide darbeler yükseltilmiş kosinüs filtresiyle şekillendirilir; böylece komşu semboller arasındaki girişim sıfırlanır ve bant genişliği sınırlanır. Alıcıda eşleşen filtre sinyal gürültü oranını en iyiler. Göz diyagramı birçok sembolün üst üste çizilmiş halidir; gözün en açık olduğu yerde örneklemek gerekir. Fakat saat kayması bu en iyi anı sürekli kaydırır. Zamanlama hatası dedektörü, erken ve geç örneklerin farkından bir hata işareti üretir; bu işaretle sürülen bir döngü, kesirli gecikmeli bir interpolatörü yönlendirerek örnekleme anını sembol merkezine kilitler. Göz diyagramının açıklığı, hem gürültü seviyesinin hem de zamanlama hatasının doğrudan göstergesidir.

### 07 · Sahne 4 — Costas Döngüsü ve Faz Kilidi (00:45)

**Anlatım (96 kelime):** Taşıyıcı fazını ve frekansını veri sembollerinden bağımsız olarak kurtarmak için Costas döngüsü kullanılır. Gelen karma örnek bir NCO'nun karma üstel kopyasıyla çarpılarak tabana döndürülür; faz hatası bir dedektörle ölçülür, oransal integral bir döngü filtresinden geçirilip NCO'nun frekansı ve fazı düzeltilir. BPSK için hata işareti I çarpı Q'nun işaretli halidir; QPSK'ta I ve Q eksenlerinden benzer bir karar yönlü hata çıkarılır. Döngü kazancı ve bant genişliği, gürültüyü bastırmak ile hızlı kilitlenmek arasında bir dengedir; sönüm oranı genellikle kök iki bölü iki seçilir. Döngü kilitlendiğinde takımyıldız sabitlenir; kalan doksan ya da yüz seksen derecelik belirsizliği eşsiz sözcük çözer.

### Mini Test — Bölüm 07

**S1. 10 ppm frekans toleransına sahip bir osilatör 1 GHz’de kaç Hz ofset üretir?**

- A) 1 Hz
- B) 100 Hz
- C) 10 kHz **(doğru)**
- D) 1 MHz

*Çözüm:* 10 ppm = 10×10⁻⁶; 1×10⁹ Hz × 10⁻⁵ = 10 kHz. Bu, dar bantlı PSK’ta takımyıldızın saniyede binlerce tur dönmesine yol açar.

**S2. Costas döngüsü neyi kurtarır?**

- A) Yalnızca sembol zamanlamasını
- B) Taşıyıcı fazını ve frekansını (ve modülasyon kipine göre belirsizlik çözülünce veriyi) **(doğru)**
- C) Yalnızca sinyal genliğini
- D) CRC hatalarını

*Çözüm:* Costas döngüsü, modülasyona bağlı karar yönlü bir faz dedektörüyle taşıyıcı faz/frekans hatasını kestirip NCO’yu süren bir faz kilitli döngüdür; zamanlama ayrı bir döngüyle, 90°/180° belirsizlik ise çerçeve sözcüğüyle çözülür.

## Bölüm 08 — Kanal Kodlama ve Çerçeveleme

*Gürültünün açtığı yaraları sarmak: FEC, serpilme, CRC ve eksiksiz bir çerçevenin anatomisi.*

### 08 · Sahne 1 — FEC ve Kodlama Kazancı (00:44)

**Anlatım (100 kelime):** Gürültülü bir kanalda tek bir bit bile yanlış okunabilir; yeter ki hata oranı düzeltme kapasitesinin altında kalsın. İleri hata düzeltme, veriye hesaplanmış yedeklilik ekler. Kod oranı, bilgi bitlerinin toplam iletilen bitlere oranıdır; yarı oranlı bir kod her bilgi bitine bir denetim biti ekler. Hamming kodu tek bit hatalarını düzeltir; evrişimli kodlar ve Viterbi çözücüsü ardışık hatayı düzeltir; LDPC, Turbo ve Polar kodları ise Shannon sınırına birkaç onda bir desibel yaklaşır ve bugünün beşinci nesil, Wi-Fi ve uydu sistemlerini mümkün kılar. Kodlama kazancı, aynı hata oranını daha düşük sinyal gürültü oranıyla elde etmeyi sağlar. Bedeli ise daha yüksek hız ve gecikmedir.

### 08 · Sahne 2 — Serpilme (Interleaving) ve Sönümleme (00:43)

**Anlatım (98 kelime):** Kablosuz kanallarda hatalar çoğu zaman tek tek değil, sönümleme ya da darbe biçiminde topak topak gelir. Bir sönümleme aralığı art arda gelen yüz biti silebilir; oysa hata düzeltme kodları genellikle az sayıda ardışık hatayı düzeltmekte ustadır. Serpilme, yani interleaving, bu topakları kırmak için bitlerin sırasını bir matrise yazıp farklı bir sırayla okumaktır. Vericide art arda gelen bitler, alıcıda çözüldüğünde birbirinden uzak konumlara dağılır; böylece bir sönümleme patlaması koda tek tük hatalar bırakır. Matris ne kadar derin olursa koruma o kadar iyi olur, ama gecikme de o kadar artar. İnterleaving hata düzeltmez; yalnızca hataların dağılımını kodun sevdiği biçime çevirir.

### 08 · Sahne 3 — CRC: Döngüsel Artıklık Denetimi (00:48)

**Anlatım (102 kelime):** Bir çerçevenin bozulup bozulmadığını anlamanın en hızlı yolu döngüsel artıklık denetimidir. CRC'de gönderilecek bit dizisi bir üretici polinomla ikili alan üzerinde bölünür; kalan, yani artık, çerçevenin sonuna eklenir. Alıcı aynı bölmeyi tüm çerçeve üzerinde yapıp kalanın sıfır olup olmadığına bakar. Toplama ve çıkarma aynı olduğu için bu işlem kaydırma ve XOR kapılarıyla, hatta tek bir yazmaçla yapılabilir. CRC, yapılandırılmış hataları ve çoğu rastgele hatayı güvenilir biçimde yakalar; ancak düzeltme yapmaz, yalnızca haberdar eder. Havacılıkta Mode S mesajlarının yirmi dört bitlik CRC'si, çerçevenin adresini ve bütünlüğünü birlikte koruyan zarif bir tasarımdır. Bir CRC’nin gücü, seçilen polinomun uzunluğuna ve algılamak istediği hata desenlerine bağlıdır.

### 08 · Sahne 4 — Bir Çerçevenin Anatomisi (00:50)

**Anlatım (108 kelime):** Bir sayısal yayın, pek çok katmanın üst üste bindiği bir yapıdır. En başta alıcının saati ve kazancının oturmasını sağlayan bir başlangıç deseni, ardından çerçevenin başladığını bildiren eşsiz bir sözcük gelir. Sonra başlık, uzunluk, adres ya da kimlik, yük verisi, hata düzeltme bitleri ve en sonda sağlama bulunur. Alıcı önce eşsiz sözcüğü arayarak çerçeveyi bulur, sonra uzunluğu okuyup tam olarak o kadar sembol toplar, hataları düzeltir ve CRC'yi sınar. Havacılıkta ADS-B'nin yüz on iki bitlik genişletilmiş mesajı bu yapının güzel bir örneğidir: sekiz mikrosaniyelik bir başlangıç, takım kimliği, konum ya da hız alanları ve yirmi dört bitlik CRC. Meteoroloji uydularının analog görüntü yayınında ise çerçeve, satır senkron darbeleriyle çizilir.

### Mini Test — Bölüm 08

**S1. Kod oranı 1/2 olan bir FEC kodu 1000 bilgi biti için toplam kaç bit iletir?**

- A) 500 bit
- B) 1000 bit
- C) 1500 bit
- D) 2000 bit **(doğru)**

*Çözüm:* Kod oranı R = k/n = 1/2 ise her bilgi bitine bir denetim biti eklenir; toplam n = k/R = 1000 × 2 = 2000 bit iletilir.

**S2. Interleaving (serpilme) neden kullanılır?**

- A) Hataları düzeltmek için
- B) Art arda gelen hata topaklarını (burst) zamanda dağıtarak hata düzeltme kodunun işini kolaylaştırmak için **(doğru)**
- C) CRC’yi gereksiz kılmak için
- D) Sinyal gücünü artırmak için

*Çözüm:* Interleaving hata düzeltmez; vericiden çıkan bitlerin sırasını karıştırır, alıcıda geri çevirir. Böylece kanaldaki bir sönümleme patlaması tek bir blokta yoğunlaşmak yerine birçok koda dağılır.

## Bölüm 09 — Yazılım Tanımlı Alıcı

*GNU Radio akış grafiğinden Python’a, IQ kaydından gerçek zamanlı performansa.*

### 09 · Sahne 1 — GNU Radio ve Akış Grafiği (00:45)

**Anlatım (96 kelime):** Yazılım tanımlı radyoda akış grafiği, sinyal işleme zincirini görsel bir dille kurmayı sağlar. Kaynak blok donanımdan gelen karma örnekleri üretir; her blok arayüzündeki örnek tipiyle konuşur: karma, gerçek float ya da bayt. Örnekler bağlantı telleri boyunca akar ve her blok bunları dönüştürür. Örneğin bir RTL-SDR kaynağından gelen iki buçuk megaörnek, önce rasyonel yeniden örnekleme ile daha uygun bir hıza iner, alçak geçiren filtreden geçer, kuadratür demodülatörle ses bandına çevrilir ve ses kartına gider. GNU Radio'da bu grafiği hem grafik arayüzle çizebilir hem de Python koduna dönüştürebilirsiniz. Akış grafiği, bloklar arasındaki örnek hızı ilişkisini açıkça görmeyi öğretir.

### 09 · Sahne 2 — Bloklar: Kaynak, Filtre, Dönüştürücü (00:47)

**Anlatım (94 kelime):** Bir SDR akış grafiği az sayıda blok ailesiyle kurulur. Kaynaklar sinyali donanımdan, bir dosyadan ya da bir sinyal üretecinden alır. Filtreler spektrumu şekillendirir: alçak geçiren, bant geçiren, frekans kaydıran FIR filtreler. Çarpıcılar sinyali NCO ile karıştırır. Dönüştürücüler örnek tipini ve hızını değiştirir; rasyonel yeniden örnekleyici pay ve payda oranıyla çalışır. Demodülatörler karma sinyali gerçek ses ya da bit akışına çevirir: zarf, kuadratür, WBFM ve takımyıldız çözücü gibi. Kayıt blokları ise akışı diske yazar. Her bloğun bir örnek hızı, bir gecikmesi ve bir hesaplama maliyeti vardır. Grafiği tasarlamak, bu hızları tutarlı biçimde birbirine bağlamakla başlar.

### 09 · Sahne 3 — Kayıt, Oynatma ve IQ Dosyaları (00:46)

**Anlatım (103 kelime):** Ham IQ kaydı, bir radyo bandının zaman içindeki en eksiksiz fotoğrafıdır. Kaydedilen dosya, örnekleme hızı ve merkez frekansıyla birlikte anlam kazanır; bu bilgiler olmadan dosya yalnızca bir sayı yığınıdır. Karma float otuz iki bit formatında her örnek sekiz bayt yer kaplar; iki buçuk megaörnek saniyede on dokuz megabayt gibi ciddi bir veri üretir. Sekiz bitlik ham dosya bunun dörtte birini kullanırken on altı bitlik dosya yarısını kullanır. Sıkıştırılabilir mi? Gürültüye benzeyen IQ örnekleri sıkıştırmaya pek yüz vermez. Bu yüzden uzun kayıtlar için disk hızı, format seçimi ve bazen yalnızca ilgili bandın kaydedilmesi gerekir. Aynı dosyayı tekrar oynatmak, algoritmaları birebir yinelenebilir koşullarda sınamayı sağlar.

### 09 · Sahne 4 — GRC’den Python’a: Bir FM Alıcısı (00:44)

**Anlatım (94 kelime):** Bir akış grafiği öğrendikten sonra aynı zinciri birkaç satır Python koduyla kurmak, özü görmenin en iyi yoludur. NumPy dizisi olarak okunan karma örnekler önce seyreltilir, sonra karma bir üstel ile çarpılarak istenen kanal tabana taşınır. Tasarımı doğrulanmış bir FIR filtre ile kanal seçilir ve örnekler kısaltılır. Kuadratür demodülatör ardışık örneklerin açı farkını hesaplar; çıkan gerçek ses bir alçak geçiren filtre ve de-emphasis ile temizlenir. Aynı işlemleri GNU Radio bloklarıyla yapmak daha hızlı prototip üretmeyi, Python ile yazmak ise her adımı anlamayı sağlar. Öğrenme yolculuğunda ikisi birbirini besler: önce grafiği kurun, sonra kodla yeniden yazın.

### 09 · Sahne 5 — Gerçek Zamanlılık ve Performans (00:44)

**Anlatım (96 kelime):** Gerçek zamanlı bir SDR, saniyede milyonlarca örneği örnek başına birkaç on işlem bütçesiyle işlemek zorundadır. Örnek hızı iki katına çıktığında işlem yükü de iki katına çıkar; bu yüzden seyreltmeyi zincirin mümkün olan en başında yapmak hayat kurtarır. Bloklar arası tamponlar kısa tutulursa gecikme azalır, uzun tutulursa ani işlemci dalgalanmalarına karşı dayanıklılık artar. CPU'da vektörel komutlar ve önbellek dostu işlemler büyük fark yaratır; yüksek hızlarda ise iş yükü FPGA ya da GPU'ya devredilir. Ekranda görülen O harfleri, çıktı tamponunun boşaldığını ve örnek kaybedildiğini gösterir. Kararlı bir akış için örnek hızı, tampon boyu ve işlemci gücü birlikte tasarlanmalıdır.

### Mini Test — Bölüm 09

**S1. 2,4 MS/s hızında karma float32 (8 bayt/örnek) IQ kaydı 10 saniyede yaklaşık ne kadar yer kaplar?**

- A) 19,2 MB
- B) 48 MB
- C) 192 MB **(doğru)**
- D) 1,92 GB

*Çözüm:* 2,4×10⁶ örnek/s × 8 bayt = 19,2 MB/s; 10 saniyede 192 MB eder. Aynı kayıt int16 (4 bayt) ile 96 MB, uint8 (2 bayt) ile 48 MB olur.

**S2. GNU Radio akış grafiğinde bir bloğun çıkış örnek hızı, giriş hızından farklıysa bu farkı hangi blok türü düzenler?**

- A) Yalnızca kaynak blokları
- B) Rasyonel yeniden örnekleyici (interpolasyon/desimasyon oranlarıyla) veya desimasyon/interpolasyon blokları **(doğru)**
- C) Yalnızca ses kartı
- D) Takımyıldız çözücü

*Çözüm:* Rational Resampler gibi bloklar interpolation ve decimation çarpanlarıyla örnek hızını oranlı olarak değiştirir; FIR filtre ve desimasyon blokları da hız dönüşümü yapar.

## Bölüm 10 — Gerçek Sinyaller

*Yayın FM’inden ADS-B’ye, NOAA APT’sinden AIS ve amatör bantlara: açık ve yasal yayınları çözmek.*

### 10 · Sahne 1 — Yayın FM’i: 88–108 MHz (00:49)

**Anlatım (110 kelime):** Seksen sekiz ile yüz sekiz megahertz arasındaki yayın FM bandı, SDR'ye adım atmak için en cömert laboratuvardır. Tek bir istasyon iki yüz kilohertzlik bir kanalın içinde yer alır. Mono ses yaklaşık on beş kilohertzlik bir bant kaplar; yetmiş beş kilohertzlik frekans sapması taşıyıcının çevresinde geniş bir alan kullanır. Stereo yayın on dokuz kilohertzlik bir pilot tonu ve otuz sekiz kilohertzlik taşıyıcıda genlik modüle edilmiş fark sinyalini ekler; RDS verisi ise elli yedi kilohertzte oturur. Alıcıda kuadratür demodülatör, de-emphasis filtresi ve stereo çözücü çalışır. Yayın FM'i herkese açık ve dinlenmesi serbesttir; yalnızca izinsiz verici kurmamak gerekir. Bir SDR ile bu bandı taramak, gerçek spektrumun ders kitabından ne kadar zengin olduğunu gösterir.

### 10 · Sahne 2 — ADS-B: 1090 MHz’de Uçakları Anlamak (00:50)

**Anlatım (103 kelime):** Bin doksan megahertzte uçakların yaydığı ADS-B sinyalleri, havacılıkta en yaygın açık veri kaynaklarından biridir. Her genişletilmiş mesaj yüz on iki bitten oluşur; yirmi dört bit uçağın ICAO adresini, kalan alanlar ise konum, irtifa, hız ya da çağrı işaretini taşır. Modülasyon darbe konum modülasyonudur: her bitin birinci ya da ikinci yarısına bir darbe yerleşir ve mesaj saniyede bir milyon bit hızıyla akar. Sekiz mikrosaniyelik bir başlangıç deseni alıcının çerçeveyi bulmasını sağlar. Karma IQ kaydını önce demodüle edip yirmi dört bitlik CRC ile doğrularız; ardından alanları çözerek uçağın kimliğini, irtifasını ve hızını okuyabiliriz. Bu sinyaller havacılık güvenliği için açıkça yayınlanır; amacımız yalnızca dinlemek ve anlamaktır.

### 10 · Sahne 3 — NOAA APT: Satır Satır Görüntü (00:47)

**Anlatım (111 kelime):** Kutup yörüngesindeki NOAA meteoroloji uyduları, yüz otuz yedi megahertz bandında APT denilen analog bir görüntü yayını yapardı. Sinyal, iki bin dört yüz hertzlik bir alt taşıyıcı üzerine genlik modüle edilip FM ile gönderilir. Saniyede iki satır, yani dört bin yüz altmış piksel akar; her satır iki bin seksen pikseldir ve iki görüntü kanalına ayrılır. Her kanalın başında yedi çevrimlik bir senkron darbesi bulunur: A kanalında bin kırk hertzlik kare dalga, B kanalında sekiz yüz otuz iki darbe. Alıcı yazılım önce zarfı çıkarır, sonra senkronu korelasyonla arayıp satırları hizalar. NOAA on beş Ağustos iki bin yirmi beşte emekliye ayrıldı; bugün APT kayıtları arşiv ve eğitim sinyalleriyle inceleniyor. Yayın şifresiz ve herkese açıktı.

### 10 · Sahne 4 — AIS, Amatör Telsiz ve Açık Protokoller (00:50)

**Anlatım (110 kelime):** Deniz taşımacılığında gemiler, yüz altmış bir nokta dokuz yedi beş ve yüz altmış iki nokta sıfır iki beş megahertz frekanslarında AIS mesajları yayar. Bu mesajlar saniyede dokuz bin altı yüz bitlik Gauss minimum kaydırmalı anahtarlamayla gider ve geminin kimliğini, konumunu, hızını ve rotasını taşır. Amatör telsizciler ise iki metre ve yetmiş santimetre bantlarında SSB, FM ve sayısal kipler kullanır; APRS paketleri ve FT8 gibi zayıf sinyal kipleri bunların başında gelir. FT8, elli hertzlik dar bir bantta on beş saniyelik dilimlerde çalışır ve düşük sinyal gürültü oranlarında bile haberleşmeye imkân tanır. Amatör bantlarda dinlemek ile yayın yapmak farklıdır: yayın yapmak için lisans gerekir. Yazılım radyo, bu açık protokol dünyasını masanıza taşır.

### 10 · Sahne 5 — Yasal Sınırlar ve Etik Dinleme (00:49)

**Anlatım (101 kelime):** Teknik beceri kadar önemli olan şey, bu beceriyi nerede kullanacağımızı bilmektir. Yazılım tanımlı radyoyla yayın FM'i, açık havacılık ve denizcilik yayınları, şifresiz meteoroloji uyduları ve amatör bantlar gibi herkese açık yayınları dinlemek meşrudur. Buna karşılık şifreli ya da özel haberleşmeyi çözmeye çalışmak, izinsiz verici çalıştırmak, başka bir yayını bastırmak veya lisanssız güçlü sinyal yaymak yasaktır ve ciddi yaptırımlar doğurur. Türkiye'de frekans kullanımı ve haberleşme cihazları ilgili mevzuata tabidir; amatör telsizcilik sınavları ve çağrı işaretleri yetkili kurumlarca düzenlenir. Laboratuvarlarda kablolu döngü ya da zayıflatıcı kullanarak yayın yapmadan test etmeyi alışkanlık haline getirin. İyi bir radyo amatörü önce dinler, ölçer ve saygı gösterir.

### Mini Test — Bölüm 10

**S1. Yayın FM’inde stereo fark sinyalini taşıyan alt taşıyıcının frekansı kaç kHz’dir?**

- A) 15 kHz
- B) 19 kHz
- C) 38 kHz **(doğru)**
- D) 57 kHz

*Çözüm:* MPX taban bandında L+R 0–15 kHz’i kaplar; 19 kHz pilot tonu vardır; L−R fark sinyali 38 kHz taşıyıcısında DSB-SC ile modüle edilir (alıcı pilotu ikiye katlayarak 38 kHz’i üretir); RDS 57 kHz’tedir.

**S2. Mode S genişletilmiş squitter (ADS-B) mesajı kaç bit ve CRC kaç bittir?**

- A) 56 bit mesaj, 12 bit CRC
- B) 112 bit mesaj, 24 bit CRC **(doğru)**
- C) 128 bit mesaj, 16 bit CRC
- D) 112 bit mesaj, 8 bit CRC

*Çözüm:* DF17 genişletilmiş squitter 112 bittir (8 bit DF + 24 bit ICAO + 56 bit yük + 24 bit CRC/parity); kısa Mode S mesajları ise 56 bittir.

## Bölüm 11 — Spektrum İzleme, Yön Bulma, Test

*Eşikten TDOA’ya, anten deseninden loopback ölçümüne: radyoyu bir ölçüm aletine dönüştürmek.*

### 11 · Sahne 1 — Enerji Tespiti ve Eşik (00:49)

**Anlatım (109 kelime):** Bir spektrum izleyicinin en temel sorusu şudur: bu frekansta bir sinyal var mı? Enerji dedektörü belirli bir süre boyunca örneklerin karelerini toplar ve çıkan değeri bir eşikle karşılaştırır. Gürültü rastgele olduğu için test istatistiği de rastgeledir; eşik, gürültü tabanının üzerine istatistiksel bir pay eklenerek seçilir. Eşik alçalırsa daha zayıf sinyaller yakalanır ama yanlış alarm olasılığı artar; eşik yükselirse sahte alarmlar azalır ama kaçırma olasılığı büyür. Hücre ortalamalı CFAR gibi yöntemler, komşu kutuların gürültüsünü kestirip eşiği ortama göre uyarlar. Gerçek bir sinyal, bilinen bir modülasyon şablonu ya da döngüsel özellik de taşıyorsa enerji tespitinin ötesine geçen yöntemler gerekir. Yine de enerji dedektörü hızlı ve donanımdan bağımsız olduğu için ilk tercihtir.

### 11 · Sahne 2 — Spektrum İzleme ve Tarama (00:48)

**Anlatım (105 kelime):** Geniş bir bandı izlemek için analizör tüm bandı aynı anda göremez; her an yalnızca örnekleme hızı kadar bir pencereye bakar. Tarama, bu pencereyi bant boyunca adım adım kaydırarak parçaları birleştirir. Her adımda bir miktar bekleme, yani dwell süresi vardır; kısa bekleme hızlı ama düşük duyarlılıklı, uzun bekleme yavaş ama zayıf sinyallere duyarlı sonuç verir. Çözünürlük bandı küçüldükçe tarama süresi uzar; bu yüzden RBW ile tarama hızı arasında bir bütçe vardır. Waterfall geçmişi ve doluluk istatistikleri, hangi kanalların ne sıklıkla kullanıldığını gösterir. Konuşma, paket ve radar darbeleri gibi kısa süreli olaylar için tetiklemeli kayıt son derece değerlidir. İzleme yalnızca ölçmektir; bulunan yayına müdahale etmek kesinlikle yasaktır.

### 11 · Sahne 3 — Yön Bulma: RSSI ve Anten Deseni (00:52)

**Anlatım (112 kelime):** Bir sinyalin hangi yönden geldiğini bulmak için yönlü bir anteni döndürüp alınan gücü açıya göre kaydedebiliriz. Anten kazancı kendi ışıma desenine göre değişir; ana hüzme sinyal kaynağına baktığında güç en yüksektir, sıfır noktaları ise kaynağı susturur. Bu ölçüme genellikle alınan sinyal gücü göstergesi, yani RSSI denir. Basit bir el yön bulucu, kuvvetli sinyal ile zayıf sinyal arasındaki farkı kullanarak yönü kestirir; iki farklı konumdan alınan yön çizgileri bir noktada kesişir. Ancak yansımalar sinyalin birden çok yoldan gelmesine ve yönün şaşmasına neden olabilir. Daha gelişmiş sistemler anten dizileriyle faz farklarını ölçer. Yön bulma, kaçak verici arayan haberleşme kurumları, arama kurtarma ve radyo amatörleri için vazgeçilmez bir araçtır; yasal olarak yalnızca yetkili çalışmalarda kullanılır.

### 11 · Sahne 4 — TDOA ve İnterferometri (00:45)

**Anlatım (102 kelime):** Bir sinyalin iki ayrı alıcıya varış zamanı arasındaki fark, iki alıcının konumunu ve dalganın hızını kullanarak mesafe farkına çevrilebilir. Işık hızında bir nanosaniye yaklaşık otuz santimetreye karşılık gelir; bu yüzden TDOA sistemleri ortak referanslı çok hassas saatler kullanır. İki alıcı için olası konumlar bir hiperbol oluşturur; üç ya da daha fazla alıcıdan gelen hiperbollerin kesişimi vericinin yerini verir. İnterferometri ise çok daha yakın aralıklı antenlerin aldığı örnekler arasındaki faz farkını kullanır. Antenler arasındaki mesafe dalga boyunun yarısından küçükse faz farkı tek anlamlıdır; daha büyük aralıklarda iki pi belirsizliği doğar ve birden çok antenle çözülür. Bu yöntemler pasif oldukları için hedefi rahatsız etmez.

### 11 · Sahne 5 — Loopback ve Verici Testi (00:52)

**Anlatım (103 kelime):** Bir SDR sisteminin doğruluğunu test etmenin en temiz yolu, verici ile alıcıyı havadan değil, bir koaksiyel kablo ve yeterli bir zayıflatıcı üzerinden birbirine bağlamaktır. Böylece dış yayınların karışmadığı, yinelenebilir bir ölçüm ortamı doğar. Gönderilen karma sinyalin alıcıda nasıl göründüğüne bakarak IQ dengesizliğini, görüntü bastırma oranını, frekans hassasiyetini, sembol hata oranını ve spektral maske uyumunu ölçebiliriz. Zayıflatıcı yok edilirse yüksek çıkış gücü alıcının düşük gürültülü yükseltecisini kalıcı olarak bozabilir. Antene bağlayarak yayın yapmak ise yalnızca gerekli lisansa ve doğru frekansa sahipseniz söz konusudur. Loopback testi, her SDR geliştiricisinin masasında bulunması gereken ilk araçtır. Ölçüm sonuçlarını kaydetmek, bir sonraki yazılım sürümüyle karşılaştırma yapmayı da kolaylaştırır.

### Mini Test — Bölüm 11

**S1. TDOA’da iki alıcı arasındaki varış zamanı farkı 1 µs ise yol farkı yaklaşık kaç metredir?**

- A) 3 m
- B) 30 m
- C) 300 m **(doğru)**
- D) 3 km

*Çözüm:* Δd = c·Δt = 3×10⁸ m/s × 1×10⁻⁶ s = 300 m. Bir nanosaniye ise ≈30 cm’ye karşılık gelir.

**S2. Enerji dedektöründe eşiği düşürmek neyi değiştirir?**

- A) Yanlış alarm olasılığı azalır, kaçırma olasılığı artar
- B) Yanlış alarm olasılığı artar, daha zayıf sinyaller yakalanabilir (kaçırma olasılığı azalır) **(doğru)**
- C) Gürültü tabanı yükselir
- D) Örnekleme hızı zorunlu olarak iki katına çıkar

*Çözüm:* Eşik gürültü tabanına yaklaştıkça hem gerçek zayıf sinyalleri yakalama şansı hem de gürültünün eşiği aşma olasılığı (yanlış alarm) artar. Bu, ROC ödünleşmesidir.

## Bölüm 12 — Sınırlar ve Gelecek

*FFT işlem yükünden GPU ve FPGA’ye, yapay zekâdan geniş bant RFSoC’lara: radyonun yarını.*

### 12 · Sahne 1 — FFT İşlem Yükü ve Hesaplama (00:46)

**Anlatım (98 kelime):** FFT'nin hızlı olması onu bedava yapmaz. N noktalık bir dönüşüm, her biri bir karma çarpma ve toplama içeren yaklaşık N bölü iki çarpı logaritma N kelebek işlemi demektir. Küçük pencerelerde bu sayı önemsiz görünür, ama saniyede milyonlarca örnekten kesintisiz spektrum üretmek gerektiğinde milyarlarca işlem ortaya çıkar. Örneğin her örnekte yeni bir bin yirmi dört noktalık FFT almak, saniyede milyar mertebesinde işlem ister. Bu yüzden gerçek sistemlerde FFT'ler örtüşmeli pencerelerle daha seyrek alınır, FFT boyu ihtiyaçtan büyük seçilmez ve ağır işler paralel donanıma dağıtılır. İşlem yükü ile frekans çözünürlüğü ve güncelleme hızı arasındaki denge, SDR mühendisliğinin kaçınılmaz bir takasıdır.

### 12 · Sahne 2 — GPU, FPGA ve Gömülü SDR (00:50)

**Anlatım (95 kelime):** Yazılım tanımlı radyonun sınırlarını genellikle analog ön uç değil, hesaplama gücü çizer. Merkezi işlemci genel amaçlıdır ve yüksek hızlı örnek akışında çabuk zorlanır. Grafik işlemciler binlerce basit çekirdeğiyle FFT, filtreleme ve matris işlemlerini paralel yapar; ancak veri aktarımı ve gecikme yeni darboğazlar doğurur. FPGA'ler ise işlemleri örnekler üzerinden boru hattı biçiminde akıtır: her saat çevriminde yeni bir örnek girer, birkaç çevrim sonra işlenmiş hali çıkar. Gecikme mikro saniyeler düzeyindedir ve güç verimliliği yüksektir. Modern RFSoC çipleri analog sayısal dönüştürücüleri, FPGA dokusunu ve işlemciyi tek pakette birleştirir. Doğru mimari, işin niteliğine göre bu üç dünyayı birleştirir.

### 12 · Sahne 3 — Yapay Zekâ ile Sinyal Anlama (00:49)

**Anlatım (96 kelime):** Makine öğrenmesi, radyo sinyallerini anlamada giderek daha fazla rol oynuyor. Bir sinir ağı, spektrogram parçalarına bakarak modülasyon türünü sınıflandırabilir, gürültüyü azaltabilir, darbe çakışmalarını ayırabilir ya da bir vericinin kimliğini parmak izinden tanıyabilir. Bu modeller özellikle klasik eşik tabanlı dedektörlerin zorlandığı düşük sinyal gürültü oranlarında ve karmaşık ortamlarda umut vadediyor. Ancak yapay zekâ sihir değildir: temiz ve dengeli veri, doğru etiketleme, farklı kanal koşullarına dayanıklılık ve yanlış alarm maliyetinin hesaba katılması gerekir. Ayrıca bir modelin neden öyle karar verdiğini anlamak, kritik haberleşme ve güvenlik uygulamalarında şarttır. En iyi sonuç, klasik sinyal işleme bilgisiyle beslenen melez sistemlerden çıkıyor.

### 12 · Sahne 4 — Geniş Bant, Yörünge ve Yarının Radyosu (00:51)

**Anlatım (111 kelime):** Yarının radyosu daha geniş, daha hızlı ve daha birleşik olacak. Doğrudan radyo frekansı örnekleyen yüksek hızlı dönüştürücüler, analog ön ucu giderek sadeleştiriyor. Küçük uyduların yörüngeye yerleşmesiyle açık kaynak yer istasyonları dünya çapında bir ağa dönüşüyor. Dağıtık alıcı dizileri, tek bir antenin duyamadığı zayıf sinyalleri birleştirerek yeni algılama kipleri açıyor. Haberleşme ile algılama aynı dalgayı paylaşmaya başlıyor; radyo yalnızca konuşmuyor, aynı zamanda görüyor. Bütün bu gelişmelerin altında değişmeyen şey, sinyal zincirini ve matematiği anlamak. Antenden demodülasyona kurduğunuz bu temel, hangi yeni çip ya da algoritma gelirse gelsin size yol gösterecek. Şimdi sıra laboratuvarlarda denemekte. Belki bir gün kendi açık kaynak yer istasyonunuzu kurar, uzak bir uydudan gelen zayıf sinyali ilk siz yakalarsınız.

### Mini Test — Bölüm 12

**S1. 1024 noktalık bir FFT’de kelebek işlem sayısı yaklaşık kaçtır?**

- A) 1024
- B) 5120 **(doğru)**
- C) 10240
- D) 1.048.576

*Çözüm:* (N/2)·log₂N = (1024/2)·10 = 5120 kelebek. Doğrudan DFT ise N² = 1.048.576 karmaşık işlem gerektirir.

**S2. FPGA’lerin yüksek hızlı SDR akışlarında tercih edilmesinin başlıca nedeni nedir?**

- A) Yazılım yazmayı tamamen gereksiz kılmaları
- B) İşlemleri boru hattı halinde örnek akışı üzerinde çok düşük gecikmeyle ve verimli güç tüketimiyle paralel yapabilmeleri **(doğru)**
- C) ADC bit sayısını otomatik artırmaları
- D) Radyo frekansını yükseltmeleri

*Çözüm:* FPGA’de filtreler, DDC ve FFT gibi işlemler saat başına örnek akıtan boru hatları olarak gerçeklenir; bu, mikro saniye altı gecikme ve yüksek enerji verimliliği sağlar.

---

Toplam seslendirme süresi: 44:39 (2679 sn) · 57 sahne · 26 soru.
