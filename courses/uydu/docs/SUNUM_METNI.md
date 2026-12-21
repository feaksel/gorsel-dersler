# Sunum Metni — Sıfırdan Uyduya

> Bu dosya `src/data/chapters/*.js` içindeki anlatı metinlerinden ve quiz sorularından otomatik üretilir. Seslendirme metniyle birebir aynıdır; karaoke altyazı zamanlamaları `public/audio/manifest.json` içindedir.

## Bölüm 00 — Uydu Neden Düşmez?

*AÇILIŞ · 3 sahne · 306 kelime*

> Bir uydu düşmez; çünkü yatay hızı o kadar büyüktür ki Dünya’nın kavisli yüzeyi ondan aynı hızda kaçar.

### 00.1 — Düşmeyen Taş

`ch00-s1`

Başınızın üzerinde 400 kilometre yüksekte bir uydu, saniyede yaklaşık sekiz kilometre hızla ilerliyor. Onu yukarıda tutan bir direk ya da destek yoktur; aslında uydu sürekli düşmektedir. Newton’un ünlü top gediğini hatırlayın: çok yüksek bir dağdan yatay olarak fırlatılan bir gülle, hızı arttıkça daha uzağa gider. Yeterince hızlı fırlatılırsa, düşerken Dünya’nın kavisli yüzeyi ondan aynı hızda kaçar ve gülle hiç yere ulaşamaz. Uydu tam olarak bunu yapar: düşer, ama sürekli ıskalar. Bu ders boyunca o düşüşü hesaplayacak, dinleyecek ve yöneteceğiz. Bu yüzden yörünge bir denge değil, kusursuz zamanlanmış bir düşüştür; hızı biraz düşse yere yaklaşır, biraz artsa yükselir.

### 00.2 — Kütleçekim ve Merkezcil İvme

`ch00-s2`

Bir uydunun neden düştüğünü anlamak için iki kuvveti değil, tek bir kuvveti düşünmek yeterlidir: kütleçekim. Dünya uyduyu kendi merkezine doğru çeker; bu çekim, dairesel yörüngede gereken merkezcil ivmeyi sağlar. Gerekli ivme v kare bölü r’dir ve yerçekimi ivmesi G çarpı M bölü r kareye eşitlenirse hız, karekök içinde μ bölü r çıkar. Burada μ, Dünya’nın kütleçekim parametresidir ve yaklaşık üç yüz doksan sekiz bin altı yüz kilometre küp bölü saniye karedir. 400 kilometre irtifada hız yedi virgül altmış yedi kilometre bölü saniye, periyot ise doksan iki virgül dört dakikadır. Bu iki büyüklük, tüm yörünge hesaplarının başlangıç noktasıdır ve mühendisler önce hızı, sonra periyodu bu tek bağıntıdan türetir.

### 00.3 — Bir Radyo Bipinden Yörüngeye

`ch00-s3`

Bu düşünce bir anda doğmadı. 1609’da Kepler, gezegenlerin elips çizdiğini ve eşit zamanlarda eşit alan taradığını gösterdi; 1687’de Newton, bu düzenin kütleçekim yasasından çıktığını ortaya koydu. 1957’de Sputnik 1, Dünya yörüngesine yerleşen ilk yapay uydu oldu; yirmi bir megahertz civarında yaydığı bip sinyalleri dünyanın dört bir yanındaki amatör radyo operatörleri tarafından dinlendi. 1958’de Explorer 1, Van Allen radyasyon kuşaklarını keşfetti. 1962’de Telstar 1, Atlantik ötesine canlı televizyon ve telefon taşıdı. Her adımda aynı soru vardı: bir cismi yörüngede tutup onunla nasıl konuşuruz? Bugün binlerce aktif uydu aynı mirasın üzerinde çalışıyor; haberleşmeden konumlamaya, gözlemden bilimsel araştırmaya kadar her şey bu yörünge fikriyle başladı.

### Mini Test — Bölüm 00 (2 soru)

**S1. Bir uydunun yere düşmemesini en iyi açıklayan ifade hangisidir?**

- A) Uydunun kütlesi çok küçük olduğu için kütleçekim onu etkilemez.
- B) Uydu yeterli yatay hızla hareket ettiği için düşerken Dünya’nın kavisli yüzeyi de altından kaçar; yüzeye hiç ulaşamaz.
- C) Uzayda hava olmadığı için sürtünme kuvveti uyduyu yukarıda tutar.
- D) Uydunun üzerindeki güneş panelleri kütleçekimi dengeler.

*Doğru cevap: B* — Kütleçekim her yükseklikte etkindir; uydu serbest düşüştedir. Yeterli yatay hızda düşüş miktarı ile Dünya yüzeyinin kavisi aynı hızda aşağı kaydığı için uydu yüzeye değmeden sürekli yörüngesinde kalır.

**S2. Dünya yarıçapı 6371 km alındığında 400 km irtifadaki dairesel bir yörüngenin yaklaşık hızı ve periyodu nedir?**

- A) 7,67 km/s ve 92,4 dakika
- B) 11,2 km/s ve 24 saat
- C) 3,07 km/s ve 92,4 dakika
- D) 7,9 km/s ve 48 dakika

*Doğru cevap: A* — r = 6371 + 400 = 6771 km alınır. v = √(μ/r) = √(398600/6771) ≈ 7,67 km/s; T = 2π√(r³/μ) ≈ 5545 s ≈ 92,4 dk. 3,07 km/s GEO hızıdır; 11,2 km/s Dünya yüzeyindeki kaçış hızıdır.

---

## Bölüm 01 — Yörünge Mekaniği

*YÖRÜNGE MEKANİĞİ · 5 sahne · 524 kelime*

> Kepler’in gözlemlerinden Newton’un kütleçekimine: her yörünge altı sayı ve tek bir denklemle anlatılır.

### 01.1 — Kepler’in Üç Yasası

`ch01-s1`

Bir gezegen ya da uydu, merkezdeki kütlenin çevresinde bir elips çizer; merkezdeki kütle elipsin iki odağından birinde oturur. Kepler’in ikinci yasası, uydunun merkezden çizilen yarıçap vektörünün eşit zamanlarda eşit alan süpürdüğünü söyler: uydu yakın noktada hızlı, uzak noktada yavaştır. Üçüncü yasa ise periyodun karesinin yarı büyük eksenin küpüyle orantılı olduğunu verir; Newton bunu T kare eşittir dört pi kare bölü μ çarpı a küp olarak kesinleştirir. Burada a yarı büyük eksen, μ ise yaklaşık üç yüz doksan sekiz bin altı yüz kilometre küp bölü saniye karedir. Bu üç kural, tüm yörünge hesaplarının temelidir. Bir yörüngenin şeklini ve zamanlamasını anlamak için bu üç yasaya bakmak yeterlidir.

### 01.2 — Yörüngeyi Tanımlayan Altı Sayı

`ch01-s2`

Bir yörüngeyi uzayda tam olarak tanımlamak için altı sayıya ihtiyaç vardır. Yarı büyük eksen a, yörüngenin boyutunu ve periyodunu belirler. Eksantriklik e, yörüngenin ne kadar basık olduğunu gösterir; sıfırda daire, bire yaklaştıkça uzun elips olur. Eğim i, yörünge düzleminin ekvatorla yaptığı açıdır. Çıkış düğümü açıklığı Omega, yörüngenin ekvatoru hangi boylamda kestiğini; perijee argümanı omega, en yakın noktanın düğümden yönünü; gerçek anomali nu ise uydunun yörünge üzerindeki anlık konumunu söyler. Bu altı parametre, uzay ajanslarının yayımladığı iki satırlık TLE mesajlarının da temelidir. Örneğin eğimi sıfır olan bir yörünge ekvator üzerinde kalırken, 90 dereceye yakın bir yörünge kutupların üzerinden geçer ve Dünya’nın tamamını tarar.

### 01.3 — Vis-Viva: Hız ve Enerji

`ch01-s3`

Bir yörüngedeki hız, yalnızca bulunduğunuz yüksekliğe ve yörüngenin yarı büyük eksenine bağlıdır. Vis-viva denklemi, hızın karesini μ çarpı iki bölü r eksi bir bölü a olarak verir. Dairesel yörüngede r eşittir a olur ve ifade μ bölü r’ye sadeleşir. Dünya yüzeyine yakın dairesel hız yedi virgül dokuz kilometre bölü saniyedir; 400 kilometrede bu hız yedi virgül altmış yediye düşer. 35.786 kilometredeki jeostasyoner yörüngede ise hız artık üç virgül sıfır yedi kilometre bölü saniyeye iner. Uydunun toplam özgül enerjisi eksi μ bölü iki a’dır; enerji ne kadar az negatifse yörünge o kadar büyüktür. Enerji ile hız arasındaki bu ilişki, yörünge değiştirme manevralarının da temelini oluşturur.

### 01.4 — LEO, MEO, GEO: Gerçek Ölçekli Yörünge Aileleri

`ch01-s4`

Yörüngeleri irtifalarına göre üç ana aileye ayırırız. Alçak Dünya yörüngesi LEO, yaklaşık 160 ile 2.000 kilometre arasındadır; Uluslararası Uzay İstasyonu 400 kilometrede, yörünge periyodu yaklaşık doksan iki dakikadır. Orta Dünya yörüngesi MEO, 2.000 ile 35.786 kilometre arasında uzanır; GPS uyduları 20.200 kilometrede, periyodu yaklaşık on bir saat elli sekiz dakikadır. Jeostasyoner yörünge GEO ise 35.786 kilometre irtifada, ekvator düzleminde ve Dünya’nın dönüşüyle aynı yönde hareket eder; periyodu bir yıldız günüdür ve yeryüzünden bakınca sabit durur. İrtifa arttıkça kapsama alanı büyür, ancak gecikme ve fırlatma maliyeti de artar. Alçak yörünge düşük gecikme ve küçük antenler vaat ederken, yüksek yörünge geniş kapsama ve uzun ömür sağlar; seçim görevin ihtiyacına göre yapılır.

### 01.5 — Hohmann Transferi: Yörünge Değiştirmek

`ch01-s5`

Bir uyduyu alçak yörüngeden jeostasyoner yörüngeye taşımak için en ekonomik yol, Hohmann transferidir. Önce uyduyu perijede ateşlenen bir motor darbesiyle eliptik bir transfer yörüngesine sokarsınız; bu elipsin perijei 200 kilometre, apojesi 35.786 kilometredir. Apoje ulaşınca ikinci bir ateşleme yörüngeyi daireselleştirir. İlk darbe yaklaşık iki virgül kırk altı, ikinci darbe yaklaşık bir virgül kırk sekiz kilometre bölü saniyedir; toplam hız kazancı üç virgül dokuz dört kilometre bölü saniyeyi bulur. Gerçek görevlerde eğim değişimi ve itki verimliliği bu hesaba eklenir. Transferin süresi, yarı büyük ekseni yaklaşık yirmi dört bin üç yüz altmış dört kilometre olan bu elipsin periyodunun yarısı kadardır; yaklaşık beş saat on beş dakika.

### Mini Test — Bölüm 01 (2 soru)

**S1. Kepler’in ikinci yasasına göre eksantrikliği sıfır olmayan bir yörüngede uydu hakkında hangisi doğrudur?**

- A) Yörünge boyunca hızı her noktada aynıdır.
- B) Merkeze en yakın noktada (perijede) en hızlı, en uzak noktada (apojede) en yavaştır.
- C) Merkeze en yakın noktada en yavaş, en uzak noktada en hızlıdır.
- D) Hızı yalnızca uydunun kütlesine bağlıdır.

*Doğru cevap: B* — Eşit zamanlarda eşit alan süpürülmesi için perijede yarıçap vektörü kısa olduğundan uydu daha hızlı, apojede ise daha yavaş hareket eder. Bunu vis-viva denklemi de doğrular: hız, r küçüldükçe artar.

**S2. Dünya yüzeyine yakın (r ≈ 6371 km) dairesel yörünge hızı yaklaşık 7,9 km/s iken 35.786 km irtifadaki GEO hızının yaklaşık 3,07 km/s olmasının nedeni nedir?**

- A) GEO’da yerçekimi tamamen ortadan kalkar.
- B) Dairesel hız √(μ/r) ile r’nin kareköküyle ters orantılıdır; irtifa arttıkça hız azalır.
- C) GEO uyduları Dünya ile aynı yönde dönmediği için yavaştır.
- D) Vis-viva denklemi yalnızca eliptik yörüngelerde geçerlidir.

*Doğru cevap: B* — Dairesel yörüngede v = √(μ/r). r büyüdükçe hız düşer; GEO’da hız 3,07 km/s’dir ve Dünya’nın açısal dönüş hızıyla eşleştiği için uydu yerden sabit görünür.

---

## Bölüm 02 — Fırlatma ve Yerleştirme

*FIRLATMA · 4 sahne · 414 kelime*

> Bir uyduyu yörüngeye koymak; roket denklemi, doğru pencere ve kusursuz bir ayrılma zinciridir.

### 02.1 — Roket Denklemi: Tsiolkovski

`ch02-s1`

Bir roketi hızlandıran şey, arkasına fırlattığı gazın momentumudur. Tsiolkovski’nin roket denklemi, hız değişiminin egzoz hızı çarpı başlangıç kütlesinin son kütleye oranının logaritmasına eşit olduğunu söyler: delta v eşittir Isp çarpı g sıfır çarpı ln m sıfır bölü m son. Burada Isp, motorun özgül itkisidir; saniye cinsinden bir süredir ve g sıfır yerçekimi ivmesiyle çarpılınca egzoz hızını verir. Örneğin 350 saniye özgül itkili bir motor, kütlesinin yüzde doksanını yakıt olarak taşıyan bir roketi saniyede yedi virgül dokuz kilometre hızlandırabilir. Gerçekte hava direnci ve yerçekimi kaybı yüzünden yörüngeye ulaşmak daha fazlasını ister. Bu yüzden roketler genellikle kademelidir: boşalan tankları ve motorları geride bırakmak kütle oranını büyütür.

### 02.2 — Fırlatma Penceresi ve Dünya’nın Dönüşü

`ch02-s2`

Fırlatma bir anda değil, doğru pencerede yapılır. Dünya ekvatorda doğuya doğru saniyede yaklaşık dört yüz altmış beş metre hızla döner; doğuya doğru fırlatmak bu hızı bedavaya ekler. Eğik yörüngeye çıkmak için fırlatma azimutu ve fırlatma zamanı, hedef yörünge düzlemiyle çakışacak biçimde seçilir. Yörünge düzlemini sonradan değiştirmek çok pahalıdır; çünkü uydu artık saniyede yaklaşık sekiz kilometre hızla hareket etmektedir. Bu yüzden ekipler hedefin yükselen düğüm geçişini bekler ve fırlatmayı dakikalar içinde bir pencereye sıkıştırır. Hava, rüzgâr ve menzil güvenliği de pencereyi daha da daraltır. Ekvatordan yapılan doğu yönlü bir fırlatma, deniz seviyesindeki dönüş hızını tamamen kullanırken, yüksek enlemlerde bu avantaj azalır ve eğim cezası büyür.

### 02.3 — Fairing, Max-Q ve Titreşim

`ch02-s3`

Roket kalktıktan hemen sonra gezegenimizin atmosferiyle boğuşur. Hız arttıkça dinamik basınç, yani hava yoğunluğu ile hızın karesinin çarpımının yarısı hızla yükselir ve maksimum Q noktasında roket en büyük aerodinamik yükü görür. Bu noktada motorlar geçici olarak kısılabilir; yapısal titreşim ve akustik enerji uydunun bileşenlerini yorar. Atmosferin büyük kısmı geride kaldığında, yaklaşık yüz kilometre civarında, roketin burnundaki iki parçalı kaplama, yani fairing, patlayıcı cıvatalarla ayrılır. Fairing hem uyduyu hava akımından ve ısınmadan korur hem de roketin aerodinamik hattını düzgünleştirir. Fırlatmanın ilk dakikaları, en sert ve en kritik dakikalardır. Uydunun yapısal testleri, bu akustik ve titreşim ortamı yerdeki akustik odalarda ve sarsıcılarda taklit edilerek yapılır.

### 02.4 — Ayrılma, Açılma ve İlk Bip

`ch02-s4`

Yörüngeye yaklaşırken roket son hız düzeltmesini yapar ve üst kademe motorunu kapatır. Ardından uydu, fırlatıcıdan sıcak gaz püskürtülerek ya da yayla itilerek ayrılır; bu ayrılma hızı genellikle saniyede birkaç metre kadardır. Uydu birkaç dakika boyunca kendi etrafında yavaşça dönerken güneş panellerini açar, bataryasını devreye alır ve güvenli moda geçer. İlk hedef, yer istasyonuna bir taşıyıcı sinyal ve temel telemetri göndermektir. Bu ilk bip, mühendislerin aylarca beklediği andır: uydu yaşıyordur. Yer istasyonu aldığı sinyalden ilk yörünge kestirimini çıkarır ve uyduyu izleme ağına kaydeder. İlk telemetri paketleri genellikle güneş paneli akımı, batarya gerilimi ve sıcaklık gibi temel değerleri taşır; bu değerler uydunun sağlıklı olduğunu gösterir.

### Mini Test — Bölüm 02 (2 soru)

**S1. Tsiolkovski roket denklemi Δv = Isp·g₀·ln(m₀/m_son) için hangisi doğrudur?**

- A) Kütle oranı sabitken Isp’yi iki katına çıkarmak Δv’yi tam dört katına çıkarır.
- B) Aynı Isp için başlangıç kütlesinin son kütleye oranı büyüdükçe Δv logaritmik olarak artar; yakıtın kütle içindeki payı arttıkça kazanç yavaşlar.
- C) Roketin son kütlesi sıfıra yaklaştıkça Δv sonsuza gider ve bu yüzden tek kademeli roket her yörüngeye ulaşır.
- D) Denklem yalnızca yerçekimi olmayan ortamda geçerlidir; fırlatmada kullanılmaz.

*Doğru cevap: B* — Δv, ln(m₀/m_son) ile doğrusal artar; oranın büyümesi kazancı logaritmik kılar. Son kütle sıfır olamaz (motor, yakıt tankı, yapı ve yük kalır). Gerçek fırlatmada yerçekimi ve hava direnci kayıpları da eklenir; bu yüzden çok kademeli roketler kullanılır.

**S2. Bir fırlatmanın ekvatora yakın ve doğuya doğru yapılmasının başlıca nedeni nedir?**

- A) Ekvatorda hava yoğunluğu daha azdır.
- B) Dünya’nın doğuya doğru dönüş hızı ekvatorda en büyüktür (≈465 m/s) ve hedef yörünge düzlemiyle eşleşen bir fırlatma yakıt tasarrufu sağlar.
- C) Uydular yalnızca ekvator üzerinden geçen yörüngelere yerleşebilir.
- D) Doğuya fırlatmak yörünge eğimini sıfıra indirir.

*Doğru cevap: B* — Dünya’nın dönüşü ekvatorda ≈465 m/s’lik doğuya yönelik bir başlangıç hızı verir. Fırlatma azimutu ve zamanı hedef düzlemle çakıştırılarak düzlem değiştirme maliyeti azaltılır; ancak eğim tamamen sıfır olmaz, hedef eğime göre seçilir.

---

## Bölüm 03 — Uzay Ortamı

*UZAY ORTAMI · 4 sahne · 413 kelime*

> Vakum, gölgede eksi yüz elli, güneşte artı yüz yirmi derece, radyasyon kuşakları ve yörünge çöpü: uydu burada hayatta kalır.

### 03.1 — Vakum ve Işımayla Isı Dengesi

`ch03-s1`

Uzayda hava yoktur; bu yüzden ısı iletim ve taşıma ile atılamaz, yalnızca ışıma ile yayılır. Güneşe bakan bir yüzey metrekare başına bin üç yüz altmış bir vatlık akıya maruz kalırken, gölgede kalan yüzey eksi yüz elli santigrat dereceye kadar soğuyabilir. Stefan-Boltzmann yasasına göre bir yüzeyin yaydığı güç, sıcaklığının dördüncü kuvvetiyle artar: P eşittir epsilon çarpı sigma çarpı A çarpı T dördüncü kuvvet. Bu nedenle uydu tasarımcıları yüzey kaplamalarının emisivite ve soğurganlık oranlarını seçer, radyatörler ve ısıtıcılarla sıcaklığı dar bir bantta tutar. Uzayda sıcaklık yönetimi, güç yönetimi kadar hayatidir. Güneşte ve gölgede geçen bu döngü, malzemelerin genleşip büzülmesine ve eklemlerin yorulmasına da yol açar.

### 03.2 — Radyasyon Kuşakları ve Tek Olaylar

`ch03-s2`

Dünya’nın manyetik alanı, güneş rüzgârından ve kozmik ışınlardan gelen yüklü parçacıkların bir kısmını yakalayarak Van Allen kuşaklarını oluşturur. Alçak yörüngedeki uydular bu kuşakların alt kenarını, özellikle Güney Atlantik Anomalisi üzerinden geçerken yüksek doz alır. Radyasyon, güneş hücrelerini karartır, elektronikte toplam iyonlaştırıcı doz birikir ve tek bir parçacık bir bellekte bit çevirerek tek olay bozulmasına yol açabilir. Daha ağır iyonlar ise kalıcı latch-up veya yanma yaratabilir. Mühendisler radyasyona dayanıklı bileşenler, koruyucu zırh, hata düzelten bellek kodları ve denetim devreleriyle bu etkileri sınırlar. Radyasyon dozu, görev ömrünü belirleyen sessiz bir saat gibidir. Bu yüzden bazı görevlerde ikinci bir yedek işlemci ve periyodik bellek tazeleme rutini standart hâle gelir.

### 03.3 — Atomik Oksijen ve Yörünge Çöpü

`ch03-s3`

Yüz elli ile sekiz yüz kilometre arasındaki alçak yörüngede atmosfer tamamen bitmez; kalan oksijen molekülleri morötesi ışıkla parçalanıp yüksek hızlı atomik oksijene dönüşür. Uydu saniyede sekiz kilometreyle bu seyrek gazın içinden geçerken atomik oksijen, özellikle polimer yüzeyleri aşındırır ve kapton gibi malzemeleri pırıltılı bir toza çevirir. Aynı yörünge bölgesinde insan yapımı çöp de dolaşır: kullanılmış roket kademeleri, kopan parçalar ve küçük enkaz. Saatte yirmi sekiz bin kilometreyi aşan çarpışma hızlarında bir gramlık bir parça bile bir uyduyu yok edebilir. Bu yüzden görev sonunda uydular yörüngeden çıkarılmalı veya pasif olarak yanacakları irtifalara indirilmelidir. Sürükleme etkisi ise alçak yörüngedeki uyduların zamanla yavaşça alçalmasına neden olur.

### 03.4 — Tutulma: Güneşsiz Kalan Yörünge

`ch03-s4`

Her uydu sürekli güneş görmez. Alçak yörüngede uydu her turda Dünya’nın gölgesine girer; tipik olarak yörüngenin yüzde otuz beşi karanlıkta geçer ve güneş panelleri enerji üretemez. Bu sırada tüm yükler bataryadan beslenir ve sıcaklık hızla düşer. Güneş ışınlarının yörünge düzlemiyle yaptığı beta açısı büyüdükçe tutulma süresi kısalır; belirli bir açının üzerinde uydu hiç gölgeye girmez ve sürekli gün ışığı görür. Tasarımcılar batarya kapasitesini ve güneş panellerini en kötü tutulma senaryosuna göre boyutlandırır. Tutulma takvimi, uydunun enerji ve termal dengesinin kalbidir. Güneş panelleri sadece ışıkta çalıştığı için batarya, uydunun gölgeden çıktığı anda yeniden şarj edilmeye başlanır; bu ritim tüm güç tasarımının belkemiğidir.

### Mini Test — Bölüm 03 (2 soru)

**S1. Uzayda bir uydunun ısısını atmasının temel yolu neden yalnızca ışımadır?**

- A) Uzayda sıcaklık çok düşük olduğu için ısı hiç yayılmaz.
- B) Vakumda iletim ve taşıma için ortam olmadığından enerji yalnızca elektromanyetik ışıma ile uzaklaştırılabilir.
- C) Güneş panelleri ısıyı elektriğe çevirir.
- D) Uydu yüzeyi tamamen yansıtıcı olduğu için hiç ısınmaz.

*Doğru cevap: B* — Isı iletimi ve taşıma (konveksiyon) bir ortam gerektirir; uzay vakumunda yalnızca ışıma vardır. Radyatör yüzeyler Stefan-Boltzmann yasasına göre P = εσAT⁴ gücünde ışıma yapar.

**S2. Bir uydunun yörüngesinde güneş görmediği süre (tutulma) hangi koşulda kısalır veya sıfırlanır?**

- A) Yörünge irtifası azaldıkça tutulma tamamen kaybolur.
- B) Güneş ışınları ile yörünge düzlemi arasındaki beta açısı büyüdükçe; belirli bir açının üzerinde uydu hiç gölgeye girmez.
- C) Uydunun güneş panelleri büyüdükçe gölge kısalır.
- D) Dünya’nın dönüşü yavaşladıkça tutulma artar.

*Doğru cevap: B* — Yörünge düzleminin güneş ışınlarına göre açısı (beta) büyüdükçe uydu Dünya’nın silindirik gölgesinden kaçar. LEO’da tam tutulma yörüngenin yaklaşık %35–38’i kadardır; yeterli beta açısında tutulma hiç olmaz.

---

## Bölüm 04 — Uydu Mimarisi

*UYDU MİMARİSİ · 4 sahne · 417 kelime*

> Platform yükü taşır: güç üretir, yönünü bulur, ısıyı atar, komut dinler ve verisini işler.

### 04.1 — Platform ve Yük: Uydunun İki Yarısı

`ch04-s1`

Her uydu iki büyük parçadan oluşur: platform ve yük. Yük, görevi yapan cihazdır; bir haberleşme uydusunda alıcı-verici zinciri ve antenler, bir gözlem uydusunda kamera veya radar, bir bilim uydusunda deney paketidir. Platform ise yükü taşıyan ve ona yaşam ortamı sağlayan altyapıdır: güç, tutum belirleme ve kontrol, termal kontrol, komut ve veri işleme, telemetri ve telekomut, itki ve yapı. Platform, yükün elektriğini üretir, yönünü korur, ısısını atar ve yer istasyonuyla haberleşmesini sağlar. İyi bir tasarımda yük ile platform arasındaki arayüzler, güç bütçesi ve veri yolu sözleşmeleri en baştan net tanımlanır. Yük ne kadar güç tüketirse platformun panelleri, radyatörleri ve bataryası o ölçüde büyümek zorunda kalır.

### 04.2 — Güç Sistemi: Güneş, Batarya, MPPT

`ch04-s2`

Uydunun elektrik santrali güneş panelleri ve bataryalardır. Güneş panelleri, güneş ışığını yarı iletken eklemlerde doğru akıma çevirir; silisyum hücreler yüzde yirmi civarı, üçlü bileşik galyum arsenit hücreler yüzde otuzun üzerinde verim sağlayabilir. Bir maksimum güç noktası izleyici, yani MPPT, panelin akım-gerilim eğrisindeki en verimli noktayı sürekli takip eder. Güneş görülmediğinde lityum iyon batarya devreye girer; şarj denetleyicisi hücreleri sıcaklık ve gerilim sınırları içinde tutar. Güç bütçesi, güneşli sürede üretilen enerjinin yükleri beslemeye ve bataryayı bir sonraki tutulmaya hazırlamaya yetip yetmediğini hesaplar. Güneş panelinin akım-gerilim eğrisi doğrusal değildir; sıcaklık ve ışık açısı değiştikçe en verimli çalışma noktası kayar ve MPPT bu kaymayı sürekli izler.

### 04.3 — AOCS: Yıldızlardan Yön Bulmak

`ch04-s3`

Bir uydunun hangi yöne baktığını bilmesi ve o yönü koruması gerekir; bu görevi tutum belirleme ve kontrol sistemi üstlenir. Yıldız izleyicileri gökyüzündeki yıldız desenlerini tanıyıp saniyenin çok küçük kesirlerinde yönelimi ölçer; güneş sensörleri ve manyetometreler kaba kestirim sağlar. Düzeltme için tepki çarkları iç rotorlarını hızlandırarak momentum aktarır ve uyduyu ters yönde döndürür. Uzun süreli bozulmaları bırakmak için manyetotorquerler Dünya’nın manyetik alanıyla etkileşerek tepki çarklarını boşaltır. Yıldız izleyicinin ölçtüğü açı hatası, bir kontrol yasasıyla sıfıra sürülür. Hassas haberleşme antenleri ve kameralar için bu kararlılık şarttır. Hassas bir yıldız izleyici, birkaç yay saniyesi düzeyinde doğrulukla çalışarak uydunun hedefini milimetrik bir hüzme içinde tutmasına yardım eder.

### 04.4 — C&DH, Termal ve Yapı: Sinir Sistemi ve İskelet

`ch04-s4`

Uydunun beyni komut ve veri işleme birimidir: uçuş yazılımı sensörleri okur, yükü yönetir, telemetri paketlerini hazırlar ve komutları uygular. Veri yolları genellikle UART, CAN, RS-485 veya SpaceWire gibi standartlar üzerinden kurulur; her cihazın kendi adresi ve zamanlaması vardır. Termal kontrol, ısıyı güneşten ve elektronikten gölgeye taşıyan ısı boruları, radyatör yüzeyler, çok katmanlı izolasyon örtüleri ve dirençli ısıtıcılarla yapılır. Yapı ise alüminyum petek panellerle hafif ve rijit bir iskelet kurar; fırlatma yüklerini taşırken bileşenleri hizada tutar. Bu dört disiplin birlikte, küçük bir kutunun uzayda yıllarca çalışmasını sağlar. Tasarımda her alt sistem diğerinin ısısına, gücüne ve veri trafiğine etki eder; bu yüzden uydu mühendisliği sıkı bir sistem entegrasyonu disiplinidir.

### Mini Test — Bölüm 04 (2 soru)

**S1. Bir haberleşme uydusunda “platform” hangi bileşenleri kapsar?**

- A) Yalnızca haberleşme alıcı-vericisi ve antenler.
- B) Güç, AOCS, termal kontrol, C&DH, TT&C, itki ve yapı gibi yükü taşıyan altyapı alt sistemleri.
- C) Yalnızca güneş panelleri ve batarya.
- D) Yer istasyonundaki modem ve LNB zinciri.

*Doğru cevap: B* — Platform (bus), görevi yapan yükü taşıyan ve ona güç, yönelim, ısı, komut/veri ve yapısal destek sağlayan alt sistemler bütünüdür. Haberleşme alıcı-vericisi ve antenler yüktür.

**S2. Bir uydunun tutumunu (yönelimini) değiştirmek için tepki çarkları nasıl çalışır?**

- A) Güneş panellerini güneşe çevirerek ısı üretir.
- B) İç rotorlarını hızlandırarak açısal momentum aktarır; uydu ters yönde döner ve manyetotorquerler zamanla biriken momentumu boşaltır.
- C) Radyo sinyali yayarak uyduyu ittirir.
- D) Yalnızca yıldız izleyiciyle ölçüm yapar, hareket üretmez.

*Doğru cevap: B* — Tepki çarkı iç rotorunu hızlandırdığında korunumu gereği uydu gövdesi ters yönde döner. Tekerleklerin doyuma ulaşmasını önlemek için manyetotorquer gibi dış tork kaynaklarıyla momentum boşaltılır.

---

## Bölüm 05 — Uydu Haberleşmesi ve Link Bütçesi

*LİNK BÜTÇESİ · 5 sahne · 531 kelime*

> Mikrovat mertebesindeki bir sinyal milyonlarca kat kayba rağmen duyulur; çünkü her desibel hesaplanır.

### 05.1 — Link Bütçesi: Güç Nereye Gidiyor?

`ch05-s1`

Uydu haberleşmesi bir güç muhasebesidir. Verici uydu, gücünü bir antenle tek bir yöne yükseltir; buna etkin izotropik yayılan güç, yani EIRP denir. Sinyal uzayda ilerlerken serbest uzay yol kaybıyla zayıflar; bu kayıp frekansın karesi ve mesafenin karesiyle artar. Yer istasyonunda sinyal, kazançlı bir çanak antenle toplanır ve alıcı sistemin gürültüsüyle karşılaştırılır; bu oran G bölü T, yani anten kazancının sistem gürültü sıcaklığına oranıdır. Taşıyıcı-gürültü yoğunluğu C bölü N sıfır, EIRP eksi yol kaybı artı G bölü T artı 228 virgül 6 desibel ile hesaplanır. Bu tek satır, tüm link bütçesinin omurgasıdır. Her aşamada kayıpları ve kazançları aynı birimde toplamak, tasarımın en sağlam alışkanlığıdır.

### 05.2 — Parabol Anten: Kazanç, EIRP ve G/T

`ch05-s2`

Parabol anten, gelen düzlem dalgayı odaktaki besleme noktasında toplar; verici olarak da odaktaki beslemeyi paralel bir demete dönüştürür. Kazancı, çanak çapının dalga boyuna oranıyla büyür: G yaklaşık verim çarpı pi çarpı D bölü lambda’nın karesidir. Örneğin 12 gigahertzte 2,4 metre çapında bir çanak, yüzde 65 verimle yaklaşık kırk sekiz desibel kazanç verir; hüzme genişliği ise yaklaşık bir derecenin altındadır. EIRP, verici gücü artı anten kazancı eksi besleme kaybıdır. G bölü T ise alıcı çanak kazancının sistem gürültü sıcaklığına bölümüdür. Büyük çanak hem daha çok kazanç hem daha dar hüzme demektir. Aynı çanak daha yüksek frekansta çalıştığında dalga boyu küçüldüğü için kazancı ve hüzme keskinliği belirgin biçimde artar.

### 05.3 — Serbest Uzay Kaybı ve Gürültü Tabanı

`ch05-s3`

Serbest uzay yol kaybı kulağa enerji kaybı gibi gelse de aslında ışımanın küresel yayılmasından doğan geometrik bir seyrelmedir. Güç, uzaklığın karesiyle ters orantılı olarak dört pi r karelik küre yüzeyine yayılır; dalga boyu küçüldükçe aynı kazanç için daha büyük elektriksel açıklık gerekir. Formül pratikte 92 virgül 45 artı 20 log d kilometre artı 20 log f gigahertz olarak yazılır. Alıcı tarafında ise her direnç termal gürültü üretir: N sıfır eşittir k çarpı T, burada k Boltzmann sabitidir ve 290 kelvinde eksi 174 desibel milivat bölü hertz’e karşılık gelir. Yol kaybı ile gürültü tabanı arasındaki fark, sinyalin duyulabilirliğini belirler. Bu yüzden alıcı kazancı ile gürültü sıcaklığı hep birlikte düşünülür.

### 05.4 — Yağmur, Bulut ve Atmosfer

`ch05-s4`

On gigahertz üzerindeki frekanslarda atmosferin en büyük düşmanı sudur. Yağmur damlaları, dalga boyuna yaklaşan boyutlarıyla sinyali hem soğurur hem saçar; özgül zayıflama, yağış şiddetinin üssüyle artar: gama eşittir k çarpı R üssü alfa. 12 gigahertzte şiddetli bir yağış metrede birkaç desibel kayba yol açabilirken, 20 gigahertzte bu değer kat kat büyür. Sinyalin atmosferde kat ettiği yol elevasyon açısı düştükçe uzar; bu yüzden yer istasyonları yüksek elevasyon açılarını tercih eder. Link tasarımında yağmur marjı, yılın belirli bir yüzdesinde bağlantının kesilmemesi için ayrılan ek desibeldir. Düşük frekanslı yedek kanallar veya adaptif kodlama bu marjı yönetir. Yağışın yanında bulut, sis ve su buharı da özellikle yüksek frekanslarda ek zayıflama yaratır.

### 05.5 — LEO mu GEO mu? Gecikme ve Kapsama

`ch05-s5`

Haberleşme uyduları çoğunlukla iki uçta toplanır. Jeostasyoner bir uydu 35.786 kilometre uzaktadır; Dünya’dan bakınca sabit durur, üç uydu neredeyse kutuplar hariç tüm yerküreyi kapsar, ancak sinyalin gidiş-dönüşü en az iki yüz otuz dokuz milisaniye sürer. Alçak yörüngeli bir uydu ise 550 kilometrede, gecikmeyi birkaç milisaniyeye indirir ve daha güçlü sinyal görür; fakat dakikalar içinde geçip gider, bu yüzden dünya çapında yüzlerce uydudan oluşan bir takımyıldız ve yer istasyonları arasında hızlı geçiş gerekir. Günümüzde fibere rakip olan alçak yörünge takımyıldızları bu ödünleşimi hız ve kapsama lehine çevirmiştir. Orta yörüngedeki GPS uyduları ise gecikme ile kapsama arasında bir denge kurar; 20.200 kilometreden gelen sinyal yaklaşık yetmiş milisaniyede ulaşır.

### Mini Test — Bölüm 05 (2 soru)

**S1. Bir uydu linkinde taşıyıcı-gürültü yoğunluğu C/N₀ için doğru ifade hangisidir? (EIRP dBW, FSPL dB, G/T dB/K)**

- A) C/N₀ = EIRP + FSPL + G/T + 228,6
- B) C/N₀ = EIRP − FSPL + G/T + 228,6
- C) C/N₀ = EIRP − FSPL − G/T − 228,6
- D) C/N₀ = P_t + G_t − G_r + FSPL

*Doğru cevap: B* — C/N₀ = P_rx − N₀ = (EIRP − FSPL + G_r) − (10log k + 10log T) = EIRP − FSPL + (G_r − 10log T) − 10log k = EIRP − FSPL + G/T + 228,6. Burada −10log₁₀(k) = +228,6 dBW/K/Hz’dir.

**S2. Yağış şiddeti arttıkça uydunun bağlantıyı korumak için adaptif kodlama kullanmasının temel mantığı nedir?**

- A) Yağmurda taşıyıcı frekansını otomatik olarak artırır.
- B) Yağmur zayıflaması arttığında daha dayanıklı (düşük verimli) bir modülasyon-kod kademesine geçerek gereken C/N eşiğini düşürür; hava düzelince daha yüksek kademeye çıkar.
- C) Yağmurda uydu gücünü sürekli iki katına çıkarır.
- D) Alıcı antenin çapını fiziksel olarak büyütür.

*Doğru cevap: B* — Yağmur, C/N₀ değerini düşürür. ACM, C/N₀ ölçümüne göre MODCOD kademesini düşürerek bağlantının kesilmesini önler; sonuçta kullanıcı kesinti yerine düşük veri hızı yaşar. Yağmur geçince yüksek kademe geri döner.

---

## Bölüm 06 — Modülasyon ve Kodlama Uyduda

*MODÜLASYON & KODLAMA · 4 sahne · 415 kelime*

> Uyduda hız değil güvenilirlik kazanır: DVB-S2, LDPC, yayılı spektrum ve yağmura uyum sağlayan adaptif kodlama.

### 06.1 — DVB-S2: Uydunun Ortak Dili

`ch06-s1`

Uydu yayıncılığının ortak dili DVB-S2 standardıdır. Bu standart, veriyi önce ileri hata düzeltme kodlarıyla korur, sonra QPSK, 8PSK, 16APSK veya 32APSK gibi kademeli modülasyonlardan birine eşler. Her modülasyon-kod çifti, yani MODCOD, farklı bir veri hızı ile dayanıklılık arasında seçim sunar. Düşük kademe kapalı havada bile çalışır; yüksek kademe daha çok bit taşır ama daha iyi bir taşıyıcı-gürültü oranı ister. Çerçeve yapısı, pilot semboller ve dar yuvarlanma faktörü sayesinde alıcı taşıyıcıyı ve zamanlamayı güvenle kilitler. DVB-S2X ise daha ince kademeler, daha büyük takımyıldızlar ve geniş bantlı yüksek verim modlarıyla bu aileyi genişletir. Alıcılar sinyal kalitesini izleyip hangi kademenin güvenle çözülebileceğini sürekli yeniden değerlendirir.

### 06.2 — LDPC: Shannon Sınırına Yarım Desibel

`ch06-s2`

Hata düzeltme kodlarının büyük hedefi, Shannon sınırına mümkün olduğunca yaklaşmaktır. Düşük yoğunluklu denetim kodları, yani LDPC, seyrek bağlantılı bir çizge üzerinde çalışır. Kodun her denetim düğümü, ona bağlı bitlerin toplamının çift parite tutmasını ister; her bit düğümü ise denetimlerden gelen güven mesajlarını birleştirir. Alıcı, gürültülü kanaldan gelen yumuşak kararlarla başlayıp bu mesajları onlarca tur boyunca iki yönlü geçirir. Her turda hatalı bitlerin güveni artar ve çoğu zaman bir desibel içinde kalan bir açıklıkla hatasız çözüme ulaşılır. Uyduda bu yüzden LDPC ve BCH kodları birlikte kullanılır. Bu yüzden aynı anda iki farklı kod ailesi kullanılır: iç kod hataları düzeltir, dış kod ise kalan seyrek hataları yakalar.

### 06.3 — Yayılı Spektrum ve CDMA: Gürültünün Altında

`ch06-s3`

Bazen sinyal gürültü tabanının altında kalır ve yine de kurtarılabilir. Yayılı spektrum tekniğinde veri, çok daha hızlı bir çip dizisiyle çarpılarak geniş bir banda yayılır; böylece güç yoğunluğu gürültünün altına iner. Alıcı aynı çip dizisini bilerek sinyali yeniden topladığında, istenen sinyal dar bir tepeye yoğunlaşırken gürültü geniş bantta dağılmış kalır. İşleme kazancı, çip hızının veri hızına oranıdır; örneğin iki yüz elli altı kat yayma, yirmi dört desibel ek kazanç demektir. GPS’in C/A kodu ve birçok kurtarma uydusunun telekomutu bu ilkeyle çalışır. CDMA sistemlerinde birden çok kullanıcı farklı kodlarla aynı bandı aynı anda paylaşır. Bu kazanç, düşük güçlü bir sinyalin dar bantta yeniden gürültüden ayrılmasını mümkün kılar.

### 06.4 — Adaptif Kodlama: Yağmura Uyum Sağlamak

`ch06-s4`

Uydu kanalı bulutsuz havada güçlüyken yağmur bulutuyla bir anda zayıflayabilir. Adaptif kodlama ve modülasyon, alıcının ölçtüğü taşıyıcı-gürültü oranına bakarak vericiyi atmosferik koşullara göre ayarlar. Hava bozulduğunda sistem 32APSK gibi yüksek verimli bir kademeden QPSK’nın dayanıklı kademesine düşer; böylece bağlantı tamamen kopmaz. Yağmur geçtiğinde ise kademeyi yükselterek kapasiteyi geri kazanır. Bu geri besleme döngüsü, uydu modemlerinin standart bir özelliğidir. Yeni nesil uydularda bu karar saniyeler hatta milisaniyeler içinde verilir; böylece kullanıcı yağmurda kesinti yerine yalnızca daha yavaş bir bağlantı hisseder. Hava ölçümü yer istasyonunda yapılır ve geri dönüş kanalıyla uyduya bildirilir; böylece kapalı çevrim bir kontrol sağlanır ve yağmurda bile veri akışı sürer.

### Mini Test — Bölüm 06 (2 soru)

**S1. DVB-S2’de yüksek kademeli bir MODCOD (örneğin 32APSK, yüksek kod oranı) seçmenin sonucu nedir?**

- A) Daha düşük veri hızı, daha düşük C/N gereksinimi.
- B) Daha yüksek veri hızı, ancak daha yüksek taşıyıcı-gürültü oranı gereksinimi ve yağmura karşı daha düşük dayanıklılık.
- C) Hata düzeltme tamamen gereksiz hale gelir.
- D) Bant genişliği iki katına çıkar ve gürültü azalır.

*Doğru cevap: B* — Daha büyük takımyıldız ve yüksek kod oranı sembol başına daha çok bilgi taşır (daha yüksek verim), fakat sembol noktaları birbirine yaklaştığından aynı hata oranı için daha yüksek Es/N₀ gerekir. Bu yüzden yüksek kademe güçlü sinyalde, düşük kademe yağmurda kullanılır.

**S2. Çip hızı 1,023 Mchip/s olan bir yayılı spektrum sisteminde veri hızı 50 bit/s ise işleme kazancı yaklaşık kaç dB’dir?**

- A) Yaklaşık 13 dB
- B) Yaklaşık 23 dB
- C) Yaklaşık 43 dB
- D) Yaklaşık 100 dB

*Doğru cevap: C* — İşleme kazancı Gp = 10·log₁₀(çip hızı / veri hızı) = 10·log₁₀(1,023×10⁶ / 50) = 10·log₁₀(20460) ≈ 43,1 dB. Yayma oranı büyüdükçe sinyal gürültünün daha altına gömülebilir.

---

## Bölüm 07 — Yer İstasyonu ve Antenler

*YER İSTASYONU · 5 sahne · 514 kelime*

> Uzaydaki zayıf sinyali toplayıp desibellerini geri kazandıran çanak, LNB, BUC ve SDR zinciri.

### 07.1 — Parabol Aynanın Fiziği

`ch07-s1`

Yer istasyonunun kalbi parabolik çanak antenidir. Bir paraboloitin her noktası, odaktan gelen ışınları yansıtarak eksene paralel bir demete dönüştürür; tersine, uzaktan gelen düzlem dalgaları da tek bir odak noktasında toplar. Bu geometrik özellik sayesinde çanak, sinyali temiz bir hüzme olarak yönlendirir ve çok yüksek kazanç sağlar. Çanağın odak uzaklığının çapına oranı, besleme düzenini ve yan lobları belirler. Yüzey hassasiyeti dalga boyunun küçük bir kesri kadar olmalıdır; bu yüzden yüksek frekanslı Ka bant antenleri çok daha pürüzsüz ve dikkatle hizalanmış yüzeyler ister. Rüzgâr ve ısıl esneme de hüzmenin kaymasına yol açabilir. Ayrıca çanak yüzeyinin yan lobları, komşu uydulardan gelen girişimi bastıracak kadar düşük tutulmalıdır.

### 07.2 — LNB, BUC ve G/T: Alıcıyı Sessizleştirmek

`ch07-s2`

Antenin odağında iki önemli cihaz oturur. Alçak gürültülü blok dönüştürücü, yani LNB, gelen çok yüksek frekanslı zayıf sinyali birkaç desibel gürültüyle yükseltip koaksiyel kablonun taşıyabileceği L bandına, yaklaşık 950 ile 2150 megahertz arasına indirir. Verici yönde ise blok yükselteç dönüştürücü, yani BUC, modemden gelen L bandı sinyalini yukarı frekansa çevirip yükseltir ve çanağa gönderir. Alıcının başarısı G bölü T ile ölçülür: anten kazancının, sistemin toplam gürültü sıcaklığına oranı. LNB’nin gürültü sıcaklığı, kablo ve alıcı kayıpları bu toplama girer. Bu yüzden büyük anten kadar sessiz bir alıcı zinciri de link bütçesini doğrudan kurtarır. Böylece gökyüzünden gelen birkaç pikovatlık sinyal, dinlenebilir bir seviyeye taşınır.

### 07.3 — RF Zinciri: Modemden Çanağa

`ch07-s3`

Bir yer istasyonunun sinyal zinciri iki yönlü çalışır. Aşağı yönde çanak, alınan mikrodalga sinyali odağa odaklar; LNB onu yükseltip L bandına çevirir ve koaksiyel kablo üzerinden modem odasına taşır. Modem sinyali sayısallaştırır, taşıyıcı ve zamanlamayı kilitler, ileri hata düzeltmesini çözer ve veri paketlerini çıkarır. Yukarı yönde modem veriyi modüle eder, BUC onu yukarı frekansa çevirip güçlendirir ve dalga kılavuzu üzerinden çanağın beslemesine gönderir. Her bağlantı noktasında kayıp ve yansıma vardır; bu yüzden yüksek frekanslarda dalga kılavuzları kısa ve düzgün tutulur, konnektörler sıkıca yalıtılır. Doğru polarizasyon hizalaması da sinyal kalitesini belirler. Sistemdeki her desibel kayıp, yağmur marjından doğrudan çalar; bu yüzden ölçüm ve bakım düzenli yapılır.

### 07.4 — Takip: Azimut, Elevasyon ve Kutup Koordinatları

`ch07-s4`

Alçak yörüngeli bir uydu gökyüzünde sabit durmaz; bir geçiş boyunca ufuktan doğar, yükselir ve birkaç dakika içinde batar. Yer istasyonu bu hareketi iki açıyla izler: kuzeyden saat yönünde ölçülen azimut ve ufuk düzleminden yukarı ölçülen elevasyon. TLE verisinden hesaplanan bu açı değerleri, anten sürücüsüne sürekli komut olarak gider. Çanak, öngörülen konuma yönelirken küçük bir koni taraması veya tek darbelik takip yan loblardaki sapmayı düzeltir. En yüksek elevasyon anındaki geçiş en kısa yolu ve en güçlü sinyali verir. Bir geçişin başlangıcına AOS, en yüksek noktasına TCA, bitişine LOS denir. Modern istasyonlar aynı anda birden fazla uyduyu izleyebilmek için birden çok anten ve hızlı sürücülerle donatılır.

### 07.5 — SDR Alıcı: Sinyali Yazılıma İndirmek

`ch07-s5`

Yazılım tanımlı radyo, geleneksel alıcının analog zincirini olabildiğince kısaltıp işlemenin çoğunu yazılıma taşır. Antenden gelen sinyal LNB ile güçlendirilip L bandına indirilir; ardından hızlı bir analog-sayısal dönüştürücü sinyali örnekler. Sayısal akış bilgisayara ulaşır ve orada filtrelenir, karıştırılır, Doppler kayması düzeltilir, demodüle edilir ve çözülür. Bir spektrum yazılımı, sinyalin su altı şelalesi gibi kayan izini gösterir; uydu geçerken bu iz bir S eğrisi çizer. Açık kaynaklı araçlar sayesinde öğrenciler küçük bir çanak ve SDR kartıyla gerçek uydu telemetrisini dinleyebilir ve çözebilir. Örnekleme hızı ve kazanç ayarları doğru seçildiğinde, küçük bir antenle bile telemetri paketleri net biçimde okunabilir ve uydunun sağlığı izlenebilir.

### Mini Test — Bölüm 07 (2 soru)

**S1. 12 GHz’de 2,4 m çapında, verimi %65 olan bir parabol çanağın kazancı yaklaşık kaç dBi’dır? (λ = c/f ≈ 0,025 m)**

- A) Yaklaşık 24 dBi
- B) Yaklaşık 36 dBi
- C) Yaklaşık 48 dBi
- D) Yaklaşık 65 dBi

*Doğru cevap: C* — G = η(πD/λ)² = 0,65 × (π×2,4/0,025)² ≈ 0,65 × 90 950 ≈ 59 100 → 10log₁₀(59 100) ≈ 47,7 dBi ≈ 48 dBi. Hüzme genişliği de yaklaşık 70λ/D ≈ 0,73° olur.

**S2. Uydu alıcı sisteminde LNB’nin (alçak gürültülü blok dönüştürücü) görevi nedir?**

- A) Gelen zayıf mikrodalga sinyali düşük gürültüyle yükseltip daha kolay taşınan L bandına (≈950–2150 MHz) indirmek.
- B) Modemden gelen sinyali yükseltip çanağa göndermek.
- C) Uydunun güneş panellerini güneşe yönlendirmek.
- D) Sinyali doğrudan sayısal veri paketlerine çözmek.

*Doğru cevap: A* — LNB çanaktaki beslemeden gelen yüksek frekanslı çok zayıf sinyali düşük gürültü sıcaklığıyla yükseltir ve koaksiyel kablonun düşük kayıpla taşıyabileceği L bandına çevirir. Verici yöndeki karşılığı BUC’tur; paket çözme işlemi modemdedir.

---

## Bölüm 08 — TT&C ve Uçuş Yazılımı

*TT&C & YAZILIM · 4 sahne · 410 kelime*

> Uydu bir cihaz değil, uzaktan komut alan bir bilgisayardır: telemetri, komut, FDIR ve uçuş yazılımı.

### 08.1 — Telemetri: Uydunun Nabzı

`ch08-s1`

Telemetri, uydunun yer istasyonuna düzenli aralıklarla gönderdiği sağlık raporudur. Sıcaklıklar, batarya gerilimi ve akımı, güneş paneli üretimi, tutum açıları, mod bilgisi, bellek kullanımı ve arıza sayaçları gibi yüzlerce ölçüm kısa paketlere paketlenir. Uydular yaygın olarak CCSDS uzay paketi standardını kullanır: her paketin başında cihaz kimliği, sıra numarası ve uzunluk alanı bulunan sabit bir başlık yer alır. Paketler yer istasyonunda ayrıştırılır, zaman damgalarıyla birlikte arşive yazılır ve mühendislerin ekranlarındaki canlı grafiklere akar. Bir telemetri eğrisindeki beklenmedik sıçrama, henüz arıza büyümeden önce haber veren ilk işarettir. Arşivdeki uzun dönemli eğilimler, güneş panelinin yaşlanması veya batarya kapasitesinin azalması gibi yavaş değişimleri de erkenden görünür kılar.

### 08.2 — Telekomut: Doğru İşaret, Doğru Yetki

`ch08-s2`

Telekomut, yerden uyduya gönderilen ve uydunun bir eylemini başlatan komuttur: bir ısıtıcıyı açmak, bir yükü devreye almak, bir yazılım parametresini değiştirmek veya güvenli moda geçmek. Bu komutlar yanlışlıkla veya kötü niyetle uygulanırsa görev kaybedilebilir; bu yüzden her komut paketi sıkı denetimlerden geçer. Alıcı uydu önce çerçeve yapısını ve hata denetim kodunu doğrular, ardından komutun yetkili kaynaktan gelip gelmediğini kontrol eder. Bazı sistemler kimlik doğrulama ve şifreleme kullanır, bazıları ise kritik komutları iki adımlı onayla veya ikili komutla gönderir. Geçersiz komutlar reddedilir ve olay günlüğüne yazılır. Uydu, sadece beklediği ve izin verdiği komutları çalıştırır. Bazı görevlerde komut dizileri önceden yüklenir ve uydu bunları zamanı gelince sırayla uygular.

### 08.3 — FDIR: Arızayı Fark Et, Güvenli Moda Geç

`ch08-s3`

Uzayda bir sensör bozulabilir, bir bellek biti ters dönebilir ya da bir güç hattı kısa devre yapabilir. FDIR, yani arıza algılama, yalıtma ve kurtarma, uydunun kendi kendini tedavi etme mekanizmasıdır. Uçuş yazılımı telemetriyi sürekli izler; bir değer eşiği aştığında veya bir görev zamanında gelmediğinde arızayı algılar. Ardından şüpheli cihazı kapatıp yedek hattı devreye alır ya da tüm yükleri kapatıp güvenli moda geçer. Güvenli modda güneş panelleri güneşe döner, batarya korunur ve yer istasyonuyla temas beklenir. Deneyimli ekipler her olası arıza için önceden yazılmış kurtarma senaryolarını test eder. Güvenli moddan çıkış genellikle yer ekibinin komutuyla ve dikkatli bir adım adım doğrulamayla yapılır.

### 08.4 — Uçuş Yazılımı: Zamanlayıcı, Watchdog, Yedeklilik

`ch08-s4`

Uçuş yazılımı, uydunun gerçek zamanlı işletim sistemi üzerinde çalışan ve zamanı milisaniyelerle yöneten katmandır. Sensör okuma, kontrol hesabı, telemetri paketleme ve komut işleme görevleri belirli periyotlarla çalışan görevler olarak zamanlanır. Bir watchdog zamanlayıcısı, ana döngü zamanında beslenmezse sistemi otomatik olarak yeniden başlatır. Kritik işlevler için yedekli bellek, hata düzelten kodlar ve iki bağımsız işlemci kullanılabilir. Yazılım yörüngede güncellenebilir; ancak güncelleme paketi imzalıdır ve iki yedek kopyadan birine yazılır. Uçuş yazılımı hatası, donanım arızasından daha sinsi olabilir; bu yüzden testleri yer benzeri donanımlarda yapılır. Yer benzeri test düzenekleri, sensörleri ve arızaları gerçek zamanlı taklit ederek yazılımın her dalını yörüngeye çıkmadan önce sınar.

### Mini Test — Bölüm 08 (2 soru)

**S1. CCSDS uzay paketi gibi telemetri paketlerinde başlıkta hangi alanların bulunması beklenir?**

- A) Yalnızca ses ve görüntü sıkıştırma parametreleri.
- B) Cihaz/uygulama kimliği (APID), sıra numarası ve paket uzunluğu gibi alanlar.
- C) Uydunun fırlatma ruhsat numarası ve sigorta bilgisi.
- D) Yalnızca tarih ve saat; başka alan gerekmez.

*Doğru cevap: B* — CCSDS uzay paketi başlığı paketi tanımlayan kimlik (APID), sıra sayacı ve veri alanı uzunluğu gibi alanlar içerir. Böylece yer istasyonu farklı alt sistemlerden gelen paketleri ayırıp sıraya koyabilir ve kayıp paketleri fark edebilir.

**S2. Bir uydunun FDIR sistemi ani bir arıza algıladığında tipik olarak ilk yaptığı güvenli davranış hangisidir?**

- A) Tüm gücü kesip uyduyu kalıcı olarak kapatmak.
- B) Şüpheli cihazı yalıtıp yedek hattı denemek veya yükleri kapatarak güneşe yönelip bataryayı koruyacağı güvenli moda geçmek.
- C) Yer istasyonuna haber vermeden tüm yazılımı silmek.
- D) Antenleri kapatıp uydunun dönüşünü tamamen durdurmak.

*Doğru cevap: B* — FDIR önce arızayı algılar ve yalıtır; mümkünse yedek bileşene geçer, değilse uyduyu güvenli moda alır. Güvenli modda güneş panelleri güneşe yönelir, yükler kapatılır ve yer istasyonuyla iletişim kurulana kadar temel sistemler korunur.

---

## Bölüm 09 — Yörünge ve Geçiş Tahmini

*GEÇİŞ TAHMİNİ · 4 sahne · 418 kelime*

> TLE’den SGP4’e, AOS’tan LOS’a ve Doppler eğrisine: uydu ne zaman üstünden geçecek?

### 09.1 — TLE ve SGP4: Yörüngeyi İndirmek

`ch09-s1`

Bir uydunun gelecekteki konumunu kestirmek için önce onun yörünge elemanlarını bilmek gerekir. İki Satırlı Eleman kümesi, yani TLE, uydunun ortalama hareketini, eğimini, çıkış düğümü açıklığını, eksantrikliğini, perijee argümanını ve ortalama anomalisini iki yoğun metin satırında saklar. Bu elemanlar bir referans zamana aittir ve Dünya’nın basıklığı ile atmosfer sürüklemesi gibi bozucuları içeren SGP4 modeliyle ileriye taşınır. Yer istasyonu, kendi konumunu da hesaba katarak uydunun azimut ve elevasyonunu zamanın fonksiyonu olarak hesaplar. TLE güncelliğini yitirdikçe hata büyür; bu yüzden operatörler düzenli olarak yeni eleman kümeleri yayımlar. TLE’ler kamuya açık katalog servislerinden indirilebilir; ancak askeri ya da hassas uyduların elemanları genellikle paylaşılmaz veya kısıtlanır.

### 09.2 — Geçiş Geometrisi: AOS, TCA, LOS

`ch09-s2`

Bir uydu geçişi, uydunun yer istasyonunun ufuk düzleminden yükselip tekrar batmasıdır. Geometri iki yarıçap ve bir üçgenle anlatılır: Dünya’nın yarıçapı, uydunun yörünge yarıçapı ve istasyonun ufuk çizgisi. Ufuk çizgisi, uydunun görülebildiği en büyük merkez açıyı belirler; irtifa arttıkça bu açı ve dolayısıyla tek geçişte görülen süre büyür. Geçiş üç kritik anla özetlenir: AOS, yani sinyalin ilk duyulduğu an; TCA, yani en yüksek elevasyon ve en kısa menzil anı; LOS, yani sinyalin kaybolduğu an. Elevasyon maskesi düşük tutulursa geçiş uzar ama atmosfer ve binalar sinyali daha çok bozar. Yer istasyonları genellikle on derece civarında bir elevasyon maskesi kullanır; daha düşük açılarda binalar, ağaçlar ve atmosferik soğurma sinyali keser.

### 09.3 — Doppler Eğrisi: Yaklaşan ve Uzaklaşan Uydu

`ch09-s3`

Uydu yaklaşırken yaydığı radyo dalgaları sıkışır, uzaklaşırken gerilir; bu frekans kaymasına Doppler etkisi denir. Kayma miktarı, uydunun yer istasyonuna göre radyal hızıyla doğru orantılıdır: f D eşittir eksi radyal hız bölü ışık hızı çarpı taşıyıcı frekans. Alçak yörüngede radyal hız saniyede yedi kilometreye yaklaşabilir; bu, 437 megahertzte yaklaşık on bir kilohertzlik, 12 gigahertzte ise üç yüz kilohertzlik bir kayma demektir. Geçiş boyunca kayma pozitiften sıfıra, sonra negatife doğru S harfi çizer. Alıcı bu eğriyi önceden kestirip taşıyıcıyı kaydırarak pahalı bir frekans arama döngüsünden kurtulur. Alıcı yazılımı, bu eğriyi TLE’den önceden hesaplayarak yerel osilatörü zamanla uyumlu biçimde kaydırır ve kilidi korur. Bu işleme Doppler ön-düzeltmesi denir.

### 09.4 — Erişim Penceresi ve İndirme Planı

`ch09-s4`

Bir yer istasyonu ile uydu arasındaki her geçiş sınırlı bir erişim penceresidir; bu pencerede ne kadar veri indirebileceğiniz bağlantı hızıyla sürenin çarpımına bağlıdır. Örneğin saniyede elli megabit hızında sekiz dakikalık bir geçişte yaklaşık iki virgül dört gigabayt veri aktarılabilir. Birden çok yer istasyonu ve uydu içeren bir takımyıldızda görev planlayıcı, geçişleri çakışmayacak ve uydunun batarya ile termal sınırlarını aşmayacak biçimde çizelgeler. Geçiş sırasında veri öncelik sırasına konur: önce telemetri ve acil olaylar, sonra bilimsel veya görüntü verisi. İyi bir çizelge, kıt geçiş dakikalarını en değerli veriye ayırır. Yerkürenin büyük bölümü denizlerle kaplı olduğundan, yörüngedeki uydular verilerini genellikle bekletip yer istasyonu görüşüne girdiklerinde toplu olarak indirir.

### Mini Test — Bölüm 09 (2 soru)

**S1. Bir TLE (Two-Line Element) kümesi ile SGP4 modeli arasındaki ilişki için hangisi doğrudur?**

- A) TLE uydunun fotoğrafıdır; SGP4 bu fotoğrafı sıkıştırır.
- B) TLE belirli bir referans zamanındaki ortalama yörünge elemanlarını taşır; SGP4 bu elemanlardan Dünya’nın basıklığı ve sürükleme gibi bozucu etkileri hesaba katarak konumu ileriye taşır.
- C) SGP4 yalnızca yer istasyonunun hava durumunu tahmin eder; yörüngeyle ilgisi yoktur.
- D) TLE doğrudan uydunun anlık GPS koordinatlarını verir.

*Doğru cevap: B* — TLE, yörünge elemanlarını ve ortalama hareketi iki satırda taşır. SGP4, bu elemanları referans zamandan ileriye taşıyarak ECI konum ve hız üretir; Dünya’nın basıklığı ve atmosferik sürükleme gibi etkiler modele gömülüdür. TLE eskiyince kestirim hatası büyür.

**S2. Alçak yörüngede 7 km/s radyal hıza yaklaşan bir uydu 437 MHz’de yaklaşık ne kadar Doppler kayması üretir? (c ≈ 3×10⁸ m/s)**

- A) Yaklaşık 1 kHz
- B) Yaklaşık 10 kHz
- C) Yaklaşık 100 kHz
- D) Yaklaşık 1 MHz

*Doğru cevap: B* — |Δf| = f_c · v_r / c = 437×10⁶ × 7000 / (3×10⁸) ≈ 10 200 Hz ≈ 10,2 kHz. Aynı hız 12 GHz’de ≈ 280 kHz kayma yaratır; kayma taşıyıcı frekansıyla doğru orantılıdır.

---

## Bölüm 10 — GNSS ve Konumlama

*GNSS · 4 sahne · 428 kelime*

> Dört uydu, dört mesafe, tek çözüm: 20.200 kilometre öteden santimetre hassasiyetine.

### 10.1 — Trilaterasyon: Dört Küre, Tek Nokta

`ch10-s1`

Bir GPS alıcısı aslında çok basit bir geometri sorusu çözer: bilinen konumlardaki uydulara olan uzaklıklarım neyse, bunların kesiştiği nokta benim konumumdur. Her uydu, sinyalini tam olarak bilinen bir zamanda ve kodla yayar; alıcı sinyalin varış zamanını ölçer ve ışık hızıyla çarparak sözde menzili bulur. Ancak alıcının saati ucuz bir kuvars osilatördür ve uyduların atomik saatleriyle senkron değildir. Bu ortak saat hatası, yani saat sapması, dördüncü bir bilinmeyen olarak denklemlere girer. Üç uydu iki boyutlu konumu ve zamanı belirlemeye çalışırken, dördüncü uydu dört bilinmeyenli dört denklemi çözülebilir kılar. Dört kürenin yüzeyi uzayda tek bir noktada kesişir; alıcı bu kesişimi sayısal yineleme yöntemleriyle saniyenin kesirleri içinde çözer.

### 10.2 — Kod ve Taşıyıcı: Zamanı Ölçmek

`ch10-s2`

GPS sinyali iki katmanlı bir ölçüm sunar. Kod katmanında uydu, saniyede bir milyon yirmi üç bin çipten oluşan ve her uyduya özgü bir C/A kodu yayar; bir çipin havadaki uzunluğu yaklaşık iki yüz doksan üç metredir. Alıcı yerel kodunun kopyasını kaydırarak en yüksek korelasyon tepesini bulur ve sinyalin gecikmesini ölçer. Taşıyıcı katmanında ise 1575,42 megahertzlik L1 dalgasının fazı izlenir; dalga boyu yalnızca on dokuz santimetredir ve faz ölçümü milimetre mertebesinde gürültü sağlar. Taşıyıcı fazının başlangıç belirsizliğini çözmek için RTK gibi teknikler kullanılır. Böylece kod sağlam bir mutlak konum, taşıyıcı ise yüksek hassasiyet verir. İki ölçüm birlikte kullanılarak hem ilk konum kilidi hem de yüksek hassasiyetli izleme elde edilir.

### 10.3 — Yörünge Geometrisi ve DOP

`ch10-s3`

Uyduların gökyüzündeki dağılımı, konum hatasının yönüne ve büyüklüğüne doğrudan etki eder. Hepsi aynı yönde kümelenmiş dört uydudan oluşan bir geometri, ölçüm gürültüsünü büyütür; gökyüzüne geniş yayılmış uydular ise hatayı küçültür. Bu etkiyi ölçmenin yolu DOP, yani seyreltme faktörüdür. Geometri matrisinin tersinden hesaplanan HDOP yatay, VDOP dikey, PDOP üç boyutlu konum ve TDOP zaman belirsizliğini büyütme katsayısıdır. DOP değeri bire yakınsa geometri mükemmeldir; beşin üzeri zayıf, onun üzeri kötü kabul edilir. Alıcılar düşük DOP’lu uyduları seçer ve yüksek DOP uyarısı verir. Bugünkü GPS, 55 derece eğimli altı yörünge düzleminde yirmi dörtten fazla uyduyla sürekli iyi bir geometri sağlar. Alıcı, yükselti açısı düşük uyduların gürültülü ölçümlerini ayıklar.

### 10.4 — Hata Kaynakları: İyonosferden Çoklu Yola

`ch10-s4`

Sözde menzil ölçümleri birkaç hata kaynağıyla kirlenir. İyonosferdeki serbest elektronlar radyo sinyalini geciktirir; bu gecikme gündüz ve güneş lekesi etkinliğine göre değişir ve çift frekansla büyük ölçüde giderilebilir. Troposferdeki su buharı da birkaç metre ek gecikme yaratır ve modellerle düzeltilir. Binalar, zemin ve sudan yansıyan sinyaller çoklu yol hatasına yol açar; alıcı anteni bu yansımaları bastıracak biçimde tasarlanır. Uydu saati ve yörünge kestirim hataları ise yayımlanan düzeltmelerle azaltılır. SBAS gibi bölgesel düzeltme sistemleri metre altı, RTK ve PPP gibi teknikler ise santimetreden birkaç desimetreye kadar doğruluk sağlar. Düzeltme teknikleri farklı altyapı gerektirir: SBAS uydu tabanlıdır, RTK yerel bir referans istasyonu ister, PPP ise küresel modeller ve hassas yörünge ürünleriyle çalışır.

### Mini Test — Bölüm 10 (2 soru)

**S1. GNSS konum çözümü için neden en az dört uyduya ihtiyaç vardır?**

- A) Üç uydu yalnızca yüksekliği verir, yatay konumu veremez.
- B) Alıcının ucuz saatinin uydu saatlerine göre bilinmeyen sapması üç konum koordinatına ek dördüncü bilinmeyen olarak girer; dört ölçüm dört denklemi çözer.
- C) Dördüncü uydu yalnızca yedeklik içindir; üç uyduyla da her zaman kesin konum bulunur.
- D) Her uydu yalnızca bir koordinatı ölçer: x, y, z ve zaman ayrı ayrı uydulardan gelir.

*Doğru cevap: B* — Bilinmeyenler x, y, z ve alıcı saat sapması b’dir (4 bilinmeyen). Her uydu bir sözde menzil denklemi verir: ρ_i = ||r_i − r|| + c·b. En az dört uydu dört denklemi çözerek konumu ve saat sapmasını bulmayı sağlar; fazla uydular en küçük kareler ile doğruluğu artırır.

**S2. PDOP (Position Dilution of Precision) değeri 12 ise ne söylenebilir?**

- A) Uyduların gökyüzündeki geometrisi çok iyi; hata küçülür.
- B) Geometri kötüdür; aynı ölçüm gürültüsü konum hatasını yaklaşık 12 kat büyütür.
- C) Uyduların pil ömrü 12 saattir.
- D) Konum hatası her zaman tam 12 metredir.

*Doğru cevap: B* — DOP, ölçüm gürültüsünün konum hatasına büyütme katsayısıdır: σ_konum ≈ PDOP × σ_ölçüm. PDOP 1 civarı ideal, 5 üzeri zayıf, 10 üzeri kötü kabul edilir; 12 kötü geometriye işaret eder, ancak tek başına metre cinsinden hatayı vermez.

---

## Bölüm 11 — CubeSat ve Yeni Uzay

*CUBESAT · 5 sahne · 533 kelime*

> 10 santimetrelik küplerden 12U platformlara: standartlaşma uzayı üniversitelere ve girişimcilere açtı.

### 11.1 — CubeSat Standardı: 1U, 3U, 6U, 12U

`ch11-s1`

CubeSat fikri, küçük uyduları ortak bir mekanik ve elektriksel standarda oturtarak fırlatmayı ucuzlatmaktan doğdu. 1999’da Cal Poly ve Stanford’un başlattığı tanımla bir ünite, yani 1U, 10 santimetre kenar uzunluğunda bir küp ve en fazla 1,33 kilogram kütledir. Üç ünite, yani 3U, 10 çarpı 10 çarpı 34 santimetre ölçülerindedir ve kütlesi en fazla 4 kilogram olabilir. Daha büyük 6U ve 12U platformlar da aynı standart ailesinde tanımlanmıştır. Standart; rayların kesitini, kütle merkezini, çıkış anahtarını ve fırlatıcıya uyumu belirler. Böylece farklı ülkelerde yapılan uydular aynı tüpe, aynı fırlatma aracına sığabilir. Standart ayrıca metal rayların yüzey pürüzlülüğünü, elektriksel kapatma anahtarını ve antenlerin fırlatma sırasında katlı kalmasını da düzenler.

### 11.2 — CubeSat’in İçi: Yığın, Kart, Anten

`ch11-s2`

Bir CubeSat, birbirine cıvatalanmış ince baskılı devre kartları yığınıdır. En altta güç düzenleme sistemi, güneş hücrelerinden gelen gerilimi aküleri ve yükleri besleyecek raylara çevirir. Hemen üstünde uçuş bilgisayarı, sensör kartı ve haberleşme alıcı-vericisi bulunur. Tutum için küçük manyetometreler, güneş sensörleri, tepki çarkları veya manyetotorquerler kullanılır. Yük için kamera, radyo alıcısı veya bilimsel bir sensör eklenir. Dış yüzeylere yapıştırılan güneş hücreleri gövdeyi kaplar; katlanan antenler fırlatmadan sonra açılır. Tüm bu sistemler 10 santimetrelik bir kesite sığarken ısı, güç ve veri yolları dikkatle paylaşılır. Isı, küçük kutuda hızla birikir; bu yüzden güç düzenleyiciler ve radyo yükselteçleri uygun termal yollarla gövdeye bağlanır ve aşırı sıcaklığa karşı korunur.

### 11.3 — Fırlatmaya Nasıl Biner? P-POD ve Ride-Share

`ch11-s3`

CubeSat’ler genellikle tek başına fırlatılmaz; büyük bir roketin üzerinde ikincil yük olarak, yani ride-share anlaşmasıyla uzaya çıkar. Uydular, P-POD veya benzeri tüp biçimli fırlatıcıların içine yan yana dizilir. Fırlatıcı tüpün kapağı açıldığında bir yay, uyduyu raylar üzerinden saniyede birkaç metre hızla iter; uydu güvenli bir uzaklaşma hızıyla ana araçtan ayrılır. Uluslararası Uzay İstasyonu’ndan yapılan fırlatmalarda robot kol veya küçük bir hava kilidi kullanılır. Ayrıldıktan sonra uydu bir süre serbestçe takla atar; antenler açılır, güneş panelleri güneşe yönelir ve ilk telemetri gönderilir. Fırlatma şirketleri birden çok müşterinin uydusunu aynı tüpe yerleştirir ve her birini farklı zamanlarda ya da sırayla serbest bırakır; bu da yörünge yüksekliği ve eğimini ana göreve bağımlı kılar.

### 11.4 — Üniversite Takımları ve Yeni Uzay Ekosistemi

`ch11-s4`

CubeSat standardı uzayı yalnızca devletlerin ve büyük şirketlerin tekelinden çıkardı. 2003’te fırlatılan DTUsat ve Tokyo Teknoloji Enstitüsü’nün CUTE-1’i ilk öğrenci CubeSat’leri oldu; ardından Danimarka’nın AAUSAT serisi, Almanya’nın COMPASS-1’i ve Türkiye’nin ITUpSAT1’i gibi yüzlerce üniversite uydusu geldi. Öğrenciler gerçek bir uzay görevinin tüm aşamalarını yaşadı: tasarım, test, fırlatma, yer istasyonu ve veri analizi. Aynı standart, Planet Labs’ın görüntüleme takımyıldızlarından iletişim göstericilerine kadar ticari yeni uzay şirketlerinin de temelini attı. Küçük ekipler artık birkaç yılda yörüngeye ulaşabiliyor. Üstelik açık kaynaklı tasarım dosyaları, düşük maliyetli sensörler ve üniversite yer istasyonları sayesinde bilgi paylaşımı hızlanır; bir takımın öğrendiği ders yeni nesil görevlerin tasarımına doğrudan aktarılır. Bu topluluk kültürü, yeni uzay ekosisteminin en güçlü yakıtıdır.

### 11.5 — Maliyet, Erişim ve Yörünge Sorumluluğu

`ch11-s5`

Küçük uyduların maliyeti geleneksel büyük platformlara göre birkaç mertebe daha düşüktür; çünkü hazır ticari bileşenler, ortak fırlatma ve standart arayüzler kullanılır. Bir üniversite 3U uydusu birkaç yüz bin dolar mertebesinde bütçeyle geliştirilebilirken, büyük bir jeostasyoner uydu yüz milyonlarca dolara ulaşabilir. Ancak bu erişimin bir bedeli vardır: binlerce küçük uydu, alçak yörüngede çarpışma ve enkaz riskini büyütür. Uluslararası kurallar, görev ömrünün sonunda uyduların pasif olarak atmosferde yanmasını veya güvenli bir mezarlık yörüngesine taşınmasını ister. Yeni düzenlemeler alçak yörüngede beş yıl içinde yörüngeden çıkmayı zorunlu kılmaktadır. Örneğin üniversite uyduları çoğunlukla birkaç yıl içinde tasarlanıp fırlatılır; ticari takımyıldızlar ise tek seferde onlarca uyduyu aynı üretim hattından çıkarır.

### Mini Test — Bölüm 11 (2 soru)

**S1. CubeSat standardına göre 1U ve 3U birimlerinin yaklaşık dış ölçüleri ve azami kütleleri hangi seçenekte doğru verilmiştir?**

- A) 1U: 10×10×10 cm, ≤1,33 kg · 3U: 10×10×34 cm, ≤4 kg
- B) 1U: 20×20×20 cm, ≤2 kg · 3U: 20×20×60 cm, ≤8 kg
- C) 1U: 10×10×10 cm, ≤0,5 kg · 3U: 10×10×30 cm, ≤1,5 kg
- D) 1U: 5×5×5 cm, ≤0,25 kg · 3U: 5×5×15 cm, ≤1 kg

*Doğru cevap: A* — Cal Poly / CubeSat Design Specification (CDS) standardına göre 1U 10×10×10 cm kesitinde ve en fazla 1,33 kg; 3U 10×10×34 cm (340,5 mm) uzunluğunda ve en fazla 4,00 kg’dır. 5×5×5 cm olanlar PocketQube (1P) sınıfıdır.

**S2. Bir CubeSat’in ride-share fırlatmasında P-POD/CSD benzeri fırlatıcının görevi nedir?**

- A) Uydunun güneş panellerini açmak.
- B) Birden çok CubeSat’i güvenli biçimde taşıyıp yay mekanizmasıyla ana araçtan kontrollü bir ayrılma hızıyla serbest bırakmak.
- C) Uyduyu doğrudan hedef yörüngeye iten roket motorunu sağlamak.
- D) Yer istasyonuyla iletişim kurmak.

*Doğru cevap: B* — P-POD (Poly-Picosatellite Orbital Deployer) veya CSD benzeri fırlatıcılar CubeSat’leri standart raylarından kavrayarak taşır ve kapak açılınca yayla saniyede birkaç metre hızla güvenli biçimde bırakır. Fırlatma sonrası görev fırlatıcıya ait değildir.

---

## Bölüm 12 — Derin Uzay ve Gelecek

*DERİN UZAY · 4 sahne · 423 kelime*

> Işık hızı bile bekler: Mars’a mektup, lazerle veri, yerçekimi desteği ve mega takımyıldızlar.

### 12.1 — Işık Hızı ve Mars: Derin Uzay Gecikmesi

`ch12-s1`

Derin uzay haberleşmesinin en acımasız sınırı ışık hızıdır. Dünya ile Mars arasındaki uzaklık, iki gezegenin eliptik yörüngelerindeki konumlarına göre yaklaşık 55 milyon ile 400 milyon kilometre arasında değişir. Bu yüzden bir sinyalin Mars’a tek yönlü yolculuğu üç ile yirmi iki dakika, gidiş-dönüş ise altı ile kırk dört dakika sürer. Mars’a iniş yapan bir aracı gerçek zamanlı joystick ile yönlendirmek imkânsızdır; komutlar önceden gönderilir, araç kendi kararlarını yerinde verir. NASA’nın Derin Uzay Ağı, üç kıtaya dağılmış büyük çanaklarla bu çok zayıf sinyalleri toplar ve görevlere kesintisiz bağlantı sağlar. Bu gecikme yüzünden derin uzay araçları otonom çalışacak biçimde tasarlanır; Dünya’daki ekipler ise telemetriyi dakikalar sonra görüp sonraki komutları buna göre planlar.

### 12.2 — Lazer Haberleşme: Işıkla Veri Taşımak

`ch12-s2`

Radyo dalgaları derin uzaya ulaşabilir ama veri hızları sınırlıdır. Lazer haberleşme, çok daha kısa dalga boylu ışıkla çalışır; aynı çanak çapında hüzme binlerce kat daha dardır ve bu sayede enerji çok daha verimli toplanır. NASA’nın DSOC deneyi, 2023’te 31 milyon kilometre uzaklıktan saniyede 267 megabite ulaşan bir optik bağlantı gösterdi. Bunun bedeli hassasiyettir: lazer hüzmesini yönlendirmek için son derece kararlı optik sistemler, foton dedektörleri ve bulutları aşabilen yer istasyonları gerekir. Gelecekte radyo ve optik bağlantıların birlikte kullanılması, Mars görevlerine yüksek çözünürlüklü video ve veri taşıyabilir. Optik terminal küçük bir teleskop, lazer verici ve hassas yönlendirme aynalarından oluşur; alıcı tarafta ise tek fotonları sayabilen dedektör dizileri kullanılır.

### 12.3 — Gezegenler Arası Yörünge ve Yerçekimi Desteği

`ch12-s3`

Gezegenler arası bir aracı Mars’a yalnızca doğrudan roketle fırlatmak çok pahalıdır. Bunun yerine Dünya’nın kendi yörüngesel hızından yararlanılır; Hohmann benzeri bir transfer yörüngesiyle Dünya’dan Mars’a yolculuk yaklaşık iki yüz altmış günde tamamlanır ve doğru fırlatma pencereleri yaklaşık her yirmi altı ayda bir açılır. Daha uzak hedeflere giden araçlar, gezegenlerin çekim alanını kullanarak yörünge değiştirir: buna yerçekimi desteği denir. Araç, gezegenin arkasından geçerken gezegenin yörünge enerjisinden bir miktar ödünç alır ve Güneş etrafındaki hızı artar. Voyager ve Cassini gibi misyonlar bu manevralarla onlarca yıllık yolculuklara çıkabildi. Bu pencereler kaçırılırsa bir sonraki fırsat için iki yıldan fazla beklemek gerekir; bu yüzden fırlatma takvimi gök mekaniğinin ritmine göre kurgulanır.

### 12.4 — Mega Takımyıldızlar ve Geleceğin Uyduları

`ch12-s4`

Son yıllarda alçak yörünge, tek tek büyük uyduların değil binlerce küçük uydudan oluşan takımyıldızların yörüngesi haline geldi. Starlink ve OneWeb gibi sistemler, birbirine lazer bağlantılarla örülmüş uydularla dünyanın her noktasına internet götürmeyi hedefliyor. 5G’nin uydu entegrasyonu, doğrudan telefona uydu servisi ve optik bağlantılar bu ağların bir sonraki adımı. Öte yandan yörünge enkazı, astronomi için ışık kirliliği ve frekans koordinasyonu yeni yönetişim soruları doğuruyor. Bir sonraki on yılda uzay haberleşmesi, yörüngedeki ağların yer altyapısını tamamladığı melez bir mimariye doğru ilerliyor. Uydular arası lazer bağlantılar, yer istasyonu olmadan veriyi yörüngede yönlendirmeyi mümkün kılar; böylece okyanusların ve kutupların üzerinde de kesintisiz bir ağ omurgası kurulabilir.

### Mini Test — Bölüm 12 (2 soru)

**S1. Dünya ile Mars arasındaki uzaklık 100 milyon km iken tek yönlü ışık yolculuğu süresi yaklaşık ne kadardır? (c ≈ 3×10⁵ km/s)**

- A) Yaklaşık 33 saniye
- B) Yaklaşık 5,6 dakika
- C) Yaklaşık 56 dakika
- D) Yaklaşık 3 saat

*Doğru cevap: B* — t = d/c = 100×10⁶ km / (3×10⁵ km/s) = 333 s ≈ 5,6 dakika. Uzaklık 55–400 milyon km arasında değiştiğinden tek yönlü gecikme yaklaşık 3–22 dakika aralığına yayılır.

**S2. Bir uzay aracının yerçekimi desteği manevrasıyla hız kazanmasının kaynağı nedir?**

- A) Gezegenin manyetik alanı araca enerji verir.
- B) Araç, hareket eden gezegenin çekim alanında yön değiştirirken gezegenin yörünge enerjisinden bir miktarını ödünç alır; Güneş merkezli hızı artar.
- C) Aracın yakıtı yerçekimiyle çoğalır.
- D) Gezegenin atmosferi aracı hızlandırır.

*Doğru cevap: B* — Gezegen çekim alanına göre enerji korunur; ancak Güneş merkezli çerçevede gezegen hareket halindedir. Araç gezegenin arkasından geçerken gezegenin yörüngesel momentumundan pay alır (gezegen biraz yavaşlar); bu, yakıt harcamadan hız ve yön değişimi sağlar.

---

## Toplam

- Bölüm: 13
- Sahne: 55
- Kelime: 5746
- Quiz sorusu: 26
