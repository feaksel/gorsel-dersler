# Sunum Metni — Sıfırdan Elektronik Harbe

> Otomatik olarak `src/data/chapters/*.js` verisinden üretildi. Toplam 13 bölüm, 53 sahne.
> Kapsam uyarısı: Bu ders yalnızca açık literatür, eğitim ve farkındalık amaçlıdır. Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi içermez.

## Bölüm 00 — Elektronik Harp Nedir?

*Spektrumun görünmez altyapısında bilgi toplamak, engellemek ve korumak üzerine bir harita.* · **3 sahne · 02:31**

### 00 · Sahne 1 — Spektrumda Bir Mücadele (51.1 sn, 103 kelime)

Elektromanyetik spektrum görünmez bir altyapıdır: telefonlarımız, uçak seyrüseferi, uydu konumlandırma, hava radarı ve hastane cihazları aynı ortamı paylaşır. Elektronik harp, bu ortamda bilgi toplamak, karşı tarafın kullanımını engellemek veya kendi kullanımımızı korumak için elektromanyetik enerjiyi kullanma sanatı ve bilimidir. Yalnızca savaş alanına ait bir konu değildir; spektrumun nasıl paylaşıldığını anlamak, kesintisiz iletişim ve seyrüsefer güvenliği için de gereklidir. Bir hastanenin kablosuz izleme sistemi ile bir radar aynı fizik yasalarına tabidir. Bu derste yalnızca açık literatürü, temel denklemleri ve eğitim amaçlı modelleri ele alacağız; operasyonel ayrıntılara ve gerçek sistem parametrelerine girmeyeceğiz. Bu yaklaşım, dersi hem güncel hem de hukuki ve etik açıdan güvenli tutar.

### 00 · Sahne 2 — ES · EA · EP Üçlüsü (53.3 sn, 107 kelime)

Elektronik harp üç temel görev etrafında düzenlenir. Elektronik destek, ESM ya da ES, pasif dinlemeyle yayılan sinyalleri algılar, sınıflandırır ve yönünü belirler. Elektronik taarruz, EA ya da ECM, gürültü, aldatma veya hedefe yönelik enerjiyle düşman sensörlerini ve bağlantılarını bozmayı amaçlar. Elektronik koruma ise EP ya da ECCM, karıştırmaya ve aldatmaya karşı radar ile haberleşme sistemlerini güçlendirir. Bu üç dal birbirini besler: iyi dinleme olmadan etkili taarruz, iyi koruma olmadan da sürdürülebilir görev olmaz. Örneğin bir radar ikaz alıcısı tehdidi tanımlar, karıştırıcı onu baskılar, frekans atlama ise kendi radarımızı korur. Şimdi bu üçlüyü spektrum üzerinde canlı olarak izleyelim. Üçü birlikte düşünüldüğünde elektronik harp bir sistem disiplini haline gelir.

### 00 · Sahne 3 — Bir Asırlık Sinyal Savaşı (47.1 sn, 105 kelime)

Bu mücadelenin kısa bir tarihi vardır. Bin dokuz yüz otuz beşte Watson-Watt'ın ekibi, uçakları radyo dalgasıyla uzaktan görmeyi gösterdi ve Chain Home zinciri doğdu. İkinci Dünya Savaşı'nda operatörler ekran başında düşman uçaklarını izlerken, karşı taraf da bu ekranları kör etmenin yollarını aradı; chaff, yani Window, ve ilk karıştırıcılar böyle ortaya çıktı. Savaş sonrası dönemde radar ikaz alıcıları kokpitlere girdi, sayısal bellekler aldatmayı keskinleştirdi ve faz dizili antenler hüzme şekillendirmeyi mümkün kıldı. Bugün bilişsel elektronik harp ve yazılım tanımlı radyolar konuşuluyor. Bu ders boyunca bu yüz yıllık zinciri, denklemler ve kavramlar üzerinden adım adım çözeceğiz. Her dönüm noktasında yeni bir sensör, yeni bir karşı önlem doğurdu.

### Mini Test · Bölüm 00

**S1. Elektronik harbin üç temel görev dalı hangi seçenekte doğru verilmiştir?**

A) ES (elektronik destek), EA (elektronik taarruz), EP (elektronik koruma)
B) AM (genlik modülasyonu), FM (frekans modülasyonu), PM (faz modülasyonu)
C) TDOA, FDOA, AOA
D) Chaff, flare, decoy

*Doğru cevap: A* — Elektronik harp; dinleme/istihbarat (ES/ESM), engelleme/aldatma (EA/ECM) ve koruma (EP/ECCM) dallarından oluşur. Diğer seçenekler modülasyon türleri, konum bulma yöntemleri ve pasif önlemlerdir.

**S2. Aşağıdakilerden hangisi elektronik harbin sivil yaşamdaki önemini en iyi açıklar?**

A) Yalnızca savaş uçaklarında kullanılan bir teknoloji olması
B) GNSS, havacılık haberleşmesi ve acil servis telsizleri gibi ortak spektrum hizmetlerinin girişimden etkilenebilmesi
C) Elektronik harp cihazlarının yalnızca laboratuvarda çalışması
D) Spektrumun yalnızca askeri kullanıcılara ayrılmış olması

*Doğru cevap: B* — Spektrum paylaşılan bir kaynaktır. Konumlandırma, seyrüsefer ve acil iletişim aynı elektromanyetik ortamı kullanır; zararlı girişim sivil güvenliği doğrudan etkiler.

## Bölüm 01 — Spektrum ve Sinyal İstihbaratı

*Pasif dinlemenin grameri: bantlar, ESM/ELINT ayrımı, radar ikaz alıcısı ve darbe tanımlayıcı kelime.* · **4 sahne · 03:23**

### 01 · Sahne 1 — Elektromanyetik Spektrum Haritası (48.0 sn, 104 kelime)

Elektromanyetik spektrum, frekansı kilohertz'den yüzlerce gigahertze uzanan dev bir kaynaktır. Alçak frekanslı HF dalgaları iyonosferden yansıyarak kıtaları aşar; VHF ve UHF bandındaki yayınlar ufuk çizgisine yakın kalır. Radar ve elektronik harp çoğunlukla L, S, C, X bandı, Ku ve Ka gibi mikrodalga bantlarında yoğunlaşır, çünkü buralarda dar hüzme ve yüksek çözünürlük elde edilir. Ama frekans yükseldikçe yağmur, yaprak ve atmosfer soğurması artar; aynı zamanda daha geniş bantlar ve daha küçük antenler mümkün olur. Her bandın kendine özgü bir takas dengesi vardır. Bir sinyal istihbaratçısı için ilk adım, hangi bantta ne tür bir yayın olduğunu ve bu yayının yayılma koşullarını okumaktır. Şimdi spektrumu birlikte tarayalım.

### 01 · Sahne 2 — ELINT, ESM, COMINT ve SIGINT (46.5 sn, 101 kelime)

Sinyal istihbaratı, yayılan her türlü enerjiden bilgi çıkarma işidir. Radyo ve iletişim yayınlarını dinleyen dala COMINT, radar gibi elektronik yayıcıların teknik özelliklerini kaydeden dala ELINT denir. ESM ise taktik görevde elektronik destek sağlar: tehditleri sınıflandırır, yön verir ve karar vericinin önüne koyar. Pasif alıcının en büyük avantajı tek yönlü yoldur. Radar sinyali iki yönlü gidip geldiği için menzilin dördüncü kuvvetiyle zayıflar; ESM ise yalnızca bir yönlü kayıpla dinlediği için çok daha uzaktan duyabilir. Ama alıcının kendi gürültüsü, tarama kaybı ve anten kazancı bu avantajı sınırlar. Ayrıca pasif alıcı yayın yapmadığı için kendini ele vermez. Birazdan bu menzil avantajını bir örnekle hesaplayacağız.

### 01 · Sahne 3 — RWR: Kokpitteki Kulak (54.9 sn, 104 kelime)

Radar ikaz alıcısı, RWR, kokpitteki pasif kulaktır. Uçağın çevresine yerleştirilmiş birkaç küçük anten, gelen radar darbelerinin yönünü, frekansını, darbe genişliğini, tekrarlama aralığını ve genliğini dinler. Gösterge, tehdidin hangi yönden geldiğini bir halka üzerinde işaretler; arama, kilitlenme gibi modları ayırt etmeye çalışır ve bazen pilotu sesli uyarılarla bilgilendirir. RWR'nin yanıt süresi hayati önemdedir, çünkü darbe akışı saniyede binlerce satır olabilir. Ancak bu cihaz da bir sensördür: yanlış sınıflandırma, çok yollu yansıma veya gürültü mürettebatı yanıltabilir. Bu yüzden eğitimde gerçek kütüphaneler yerine açık, kurgusal tehdit imzaları kullanacağız. Anten yerleşimi de yön kestiriminin doğruluğunu ve kör noktaları belirler. Bu nedenle iyi bir RWR tasarımı anten düzeniyle başlar.

### 01 · Sahne 4 — Darbe Tanımlayıcı Kelime (PDW) ve Kütüphane (54.0 sn, 106 kelime)

Bir alıcı, her radar darbesini bir veri satırına yazar: darbe geliş zamanı, yönü, frekansı, darbe genişliği, genliği ve tekrarlama aralığı. Buna darbe tanımlayıcı kelime, yani PDW, denir. Saniyede binlerce darbe geldiğinde asıl zorluk bunları kaynağına göre ayırmaktır; buna deinterleaving denir. Alıcı, tekrarlama aralığı ve frekans tutarlılığına bakarak aynı radara ait darbeleri gruplar, sonra bu imzayı bir kütüphaneyle karşılaştırır. Örüntü tanıma, ölçüm toleransı ve tarama modu bu eşleştirmeyi güçlendirir veya zorlaştırır. Gerçek hava savunma kütüphaneleri sınıflandırılmıştır ve bu derste yer almaz. Biz kurgusal eğitim yayıcılarıyla PDW çıkarımını, gruplamayı ve önceliklendirmeyi açıkça göreceğiz. Kayıtlar daha sonra teknik istihbarat analizi için arşivlenir. Zaman damgası bu analizde kritik rol oynar.

### Mini Test · Bölüm 01

**S1. Pasif bir ESM alıcısının, aynı verici gücüyle çalışan bir radara göre çok daha uzaktan sinyal algılayabilmesinin temel nedeni nedir?**

A) ESM alıcısının her zaman daha büyük bir anten kazancına sahip olması
B) Radar sinyalinin gidiş-dönüş (iki yönlü, R⁻⁴) zayıflamasına karşılık ESM yolunun tek yönlü (R⁻²) olması
C) ESM alıcılarının yalnızca kısa menzilde çalışması
D) Radar dalgalarının atmosferde hiç zayıflamaması

*Doğru cevap: B* — Radar yankısı iki yönlü yayılır ve R⁴ ile zayıflar. ESM yalnızca yayılan sinyali tek yönlü dinler (R²); bu nedenle ideal koşullarda çok daha uzaktan algılayabilir. Alıcı hassasiyeti ve anten kazancı yine de bu avantajı sınırlar.

**S2. Bir radar darbesine ait darbe tanımlayıcı kelimede (PDW) aşağıdakilerden hangisi doğrudan yer almaz?**

A) Geliş zamanı (TOA)
B) Taşıyıcı frekansı ve darbe genişliği (PW)
C) Geliş açısı (AOA) ve genlik
D) Hedef uçağın radar kesit alanı (RCS)

*Doğru cevap: D* — PDW, alıcıya ulaşan darbenin ölçülebilir özelliklerini içerir: zaman, yön, frekans, darbe genişliği, genlik, PRI/PRF. Hedefin RCS değeri yayıcıya değil yansıtıcı hedefe ait bir büyüklüktür.

## Bölüm 02 — Radarın Gözünden

*Gidiş-dönüş yol kaybı, radar kesiti, karıştırma denklemi ve yakma menzili.* · **4 sahne · 03:18** · Lab: `jamming`

### 02 · Sahne 1 — Radar Denklemi: Gidiş-Dönüş (48.9 sn, 103 kelime)

Bir radarın hedefi görebilmesi için önce güçlü bir darbe göndermesi, sonra hedeften dönen çok küçük bir yankıyı dinlemesi gerekir. Alınan güç, verici gücü, anten kazancının karesi, dalga boyunun karesi ve hedefin radar kesit alanıyla artar; menzilin dördüncü kuvvetiyle azalır. Araya sistem kayıpları ve alıcı gürültüsü de girer. Örnek bir X bandı radarımız olsun: yüz kilovat tepe gücü, otuz desibel kazanç, iki metrekare hedef. Elli kilometreden dönen yankı, bir megahertz gürültü bandında negatif sinyal-gürültü oranı verir; darbe sıkıştırma ve uzun gözlem süresi bu oranı yükseltir. Demek ki radarın gücü, gürültü tabanı ve işleme kazancı birlikte düşünülmelidir. İşleme kazancı, zayıf yankıyı gürültü tabanının üzerine çıkarabilir.

### 02 · Sahne 2 — RCS: Hedefin Görünürlüğü (45.3 sn, 104 kelime)

Radar kesit alanı, hedefin radar dalgasına ne kadar büyük bir ayna gibi göründüğünü anlatır ve metrekare cinsinden ifade edilir. Bu sayı hedefin gerçek yüzey alanı değildir; şekil, malzeme, dalga boyu ve bakış açısına göre değişir. Küre geometrisi yarıçapının karesiyle sabit bir kesit verir. Düz bir levha, dik bakışta çok parlak olabilirken yandan neredeyse görünmez olur. Köşe reflektörleri ise gelen dalgayı geri yansıtmak için tasarlanmıştır. Uçağın burnu, kanadı ve gövdesi farklı açılarda farklı kesitler üretir; bu yüzden bir uçağın RCS değeri tek bir sayı değil, yöne bağlı bir desendir. Radar mühendisleri hedefi gizlemek için işte bu yön bağımlılığını kullanır. Bu yüzden ölçümler kontrollü açılarla yapılır.

### 02 · Sahne 3 — Karıştırma Denklemi (54.5 sn, 105 kelime)

Şimdi hedefin yanına bir karıştırıcı koyalım. Karıştırıcı, radarın dinleme bandında gürültü üretir. Karıştırma sinyali yalnızca tek yönlü yol aldığı için menzil karesiyle zayıflar; hedef yankısı ise dört kuvvetiyle. Bu yüzden karıştırıcı uzakta çok etkilidir, yakında etkisini kaybeder. Karıştırma oranı J/S, karıştırıcı ile radarın güç kazanç oranına, menzil karesine ve hedef kesitine bağlıdır. Karıştırıcı gücünü daha geniş bir banda yayarsa radarın alıcı bandına yalnızca küçük bir pay düşer; bant genişliği oranı bu kaybı açıkça gösterir. Anten hüzme kazancı, polarizasyon uyumu ve kayıplar da hesaba girer. Şimdi sayıları yerine koyalım ve denklemin nasıl davrandığını görelim. Güç birimlerini desibele çevirirken referansları karıştırmamak gerekir. Böylece oranlar toplanabilir hale gelir.

### 02 · Sahne 4 — Yakma Menzili ve Menzil Avantajı (49.4 sn, 104 kelime)

J/S eğrisi menzil arttıkça yükselir; yani karıştırıcı uzak hedefleri daha kolay örter. Hedef yaklaştıkça radar yankısı daha hızlı büyür ve J/S belirli bir eşiğin altına düşer. Bu kritik noktaya yakma menzili, yani burn-through menzili denir. Yakma menzili karıştırıcı gücünün kareköküyle ters orantılıdır: karıştırıcı gücünü dört kat artırmak menzili yalnızca yarıya indirir. Radar işleme kazancı arttıkça tolere edebileceği J/S eşiği de yükselir ve yakma menzili büyür. Bu yüzden modern radarlar yalnızca güce değil, darbe sıkıştırma, Doppler süzgeci, düşük yan hüzme ve uyarlanabilir hüzmeleme gibi koruma yöntemlerine de yatırım yapar. Unutmayın: yakma menzili sabit bir doğa yasası değil, radarın kabul ettiği eşiğe bağlı bir tasarım büyüklüğüdür.

### Mini Test · Bölüm 02

**S1. Monostatik radar denkleminde hedeften dönen yankı gücü, menzil R ile nasıl ölçeklenir?**

A) R⁻¹ ile azalır
B) R⁻² ile azalır
C) R⁻³ ile azalır
D) R⁻⁴ ile azalır

*Doğru cevap: D* — Radar sinyali hedefe giderken R⁻², yansıyıp geri dönerken bir R⁻² daha kaybeder; toplamda R⁻⁴ ile azalır. Bu yüzden menzili iki katına çıkarmak yankı gücünü 12 dB azaltır.

**S2. Kendini koruyan (self-protection) bir gürültü karıştırıcısı için J/S oranı ideal koşullarda menzil arttıkça nasıl değişir?**

A) R² ile artar; menzilin her iki katına çıkışı yaklaşık +6 dB kazandırır
B) R⁴ ile artar; her iki kat menzil +12 dB kazandırır
C) Menzilden bağımsızdır
D) R⁻² ile azalır; menzil arttıkça karıştırıcı zayıflar

*Doğru cevap: A* — Karıştırma tek yönlü (R⁻²), hedef yankısı iki yönlü (R⁻⁴) zayıflar. Oran J/S ∝ R² olduğundan uzakta karıştırıcı daha baskındır; menzil iki katına çıkınca J/S 20·log₁₀(2) ≈ 6,02 dB artar.

## Bölüm 03 — Karıştırma Teknikleri

*Baraj, nokta, süpürmeli ve aldatıcı karıştırmanın güç, bant genişliği ve geometriyle dansı.* · **5 sahne · 04:12** · Lab: `jamming`

### 03 · Sahne 1 — Gürültü Karıştırma: Baraj ve Nokta (52.5 sn, 104 kelime)

Gürültü karıştırma, radarın dinleme bandını benzer gürültüyle doldurmaya çalışır. Nokta karıştırma, gücünü radarın çalışma frekansındaki dar bir banda yoğunlaştırır; güç yoğunluğu yüksektir ama radar frekans değiştirirse etkisiz kalır. Baraj karıştırma ise tüm bandı kaplar; radar hangi frekansa geçerse geçsin gürültüyü görür, fakat gücü geniş alana dağıldığı için her kanala düşen pay azalır. Yüz megahertzlik baraj karıştırma, bir megahertzlik alıcı bandında yirmi desibel kayıp demektir. Süpürmeli karıştırma ise dar bantlı gürültüyü spektrumda gezinir ve her frekansa sırayla uğrar. Hangisinin seçileceği, radarın frekans bilgisi, ajilitesi ve karıştırıcının elindeki güç bütçesiyle doğrudan ilişkilidir. Baraj karıştırmanın bedeli bu bant genişliği cezasıdır. Nokta karıştırma ise doğru frekansı bilmeyi gerektirir.

### 03 · Sahne 2 — Swept ve Darbe Karıştırma (46.0 sn, 99 kelime)

Karıştırıcı her zaman sürekli gürültü yaymak zorunda değildir. Süpürmeli karıştırma, dar bir gürültü bandını tüm çalışma aralığında periyodik olarak dolaştırır; radarın frekansına ancak tarama anında denk gelirse etkili olur. Darbe karıştırma ise kısa ve güçlü darbelerle çalışır: düşük görev çevrimi sayesinde tepe gücü yüksek tutulabilir, ama ortalama güç sınırlıdır. Radar tarafında, hedefi yanlışlıkla gürültü sanmamak için darbe tekrarlama sıklığı ve genlik eşikleri kullanılır. Bu tekniklerin ortak noktası, sınırlı gücü zaman ve frekans ekseninde akıllıca paylaşmaktır. Bir karıştırıcı aynı anda hem çok geniş hem çok güçlü olamaz; enerjinin korunumu buna izin vermez. Bu yüzden her karıştırma planı bir ödünleşimler tablosudur.

### 03 · Sahne 3 — Aldatma (Deception) Karıştırma (51.5 sn, 104 kelime)

Gürültü karıştırma radarı kör ederken, aldatma karıştırma onu yanlış görmeye ikna etmeye çalışır. Radar bir yankının geliş zamanından menzil, Doppler kaymasından hız, anten açısından yön çıkarır. Aldatıcı bir verici, radarın darbesini yakalayıp gecikmeli, kaydırılmış veya güçlendirilmiş kopyalar göndererek yanlış bir hedef izlenimi yaratabilir. Sahte hedefler radar ekranında gerçek hedefin önünde ya da arkasında belirir; takip kapıları bu kopyalara kaydırılmaya çalışılır. Aldatmanın gücü, radarın darbesine uygun ve tutarlı bir sinyal üretebilmekten gelir; gürültü gibi geniş bantlı olmak zorunda değildir, aksine radarın dilini konuşur. Bu yüzden birazdan ayrıntılı bakacağımız sayısal radyo frekansı belleği, yani DRFM, aldatmanın bel kemiğidir. Sahte hedefin gücü ve gecikmesi radarın kapılarını yönlendirir.

### 03 · Sahne 4 — Karıştırıcı Geometrisi: Kendini Koruma, Refakat, Uzak Destek (51.0 sn, 106 kelime)

Karıştırıcının nerede durduğu en az gücü kadar önemlidir. Kendini koruma karıştırması, karıştırıcının koruduğu platformun üzerinde olduğu durumdur; radar yankısı da karıştırıcı da aynı menzildedir ve J/S menzilin karesiyle değişir. Refakat karıştırması, korunan pakete eşlik eden ayrı bir platformdan yapılır ve menzil geometrisi daha karmaşıktır. Uzak destek karıştırması ise radarın menzil dışında kalan güvenli bir noktadan, geniş bir bölgeyi aynı anda örtmeye çalışır. Uzak karıştırıcı radarın ana hüzmesi yerine yan hüzmelerine girebilir; bu da anten kazancı ve karıştırıcı gücünü doğrudan etkiler. Geometriyi doğru kurmak, hesapların ilk şartıdır; aynı güç, farklı geometride onlarca desibel farklı sonuç verebilir. Kendini koruma ile uzak destek arasındaki güç farkı çoğunlukla geometriden gelir.

### 03 · Sahne 5 — Karıştırmanın Sınırları: Güç, Enerji, Termal (51.1 sn, 103 kelime)

Karıştırıcı sihirli bir değnek değildir. Bir uçağa sığacak güç kaynağı, üretebileceği sürekli gücü ve atık ısıyı sınırlar. Bant genişliğini iki katına çıkarmak güç yoğunluğunu yarıya indirir; gücü iki katına çıkarmak ise menzil avantajını yalnızca dört kök kadar artırır. Ayrıca karıştırıcı kendi radarını da köreltebilir, bu yüzden anten yalıtımı, filtreleme ve frekans planlaması gerekir. Modern sistemlerde karıştırma yalnızca bir katmandır: pasif önlemler, manevra, düşük gözlenebilirlik ve görev planlaması birlikte kullanılır. Ve unutmayın: radyo spektrumu paylaşılan bir kaynaktır; izinsiz yayın birçok ülkede ciddi hukuki sorumluluk doğurur. Isı yönetimi, güç elektroniği ve anten boyutu birbirini doğrudan kısıtlar. Bu nedenle karıştırma görevi sıkı bir sistem mühendisliği disiplinidir.

### Mini Test · Bölüm 03

**S1. Baraj karıştırmanın nokta karıştırmaya göre avantajı ve bedeli aşağıdakilerden hangisidir?**

A) Avantaj: radarın frekansını bilmeden geniş bandı kaplar. Bedel: güç geniş alana dağıldığı için alıcı bandına düşen güç yoğunluğu azalır.
B) Avantaj: her kanala tam güç verir. Bedel: yalnızca tek frekansta çalışır.
C) Avantaj: hiç enerji harcamaz. Bedel: radar tarafından hiç fark edilmez.
D) Avantaj: yalnızca darbe tekrarlama sıklığını değiştirir. Bedel: modülasyon gerektirir.

*Doğru cevap: A* — Baraj karıştırma tüm çalışma bandını gürültüyle doldurur; frekans bilinmese de etkilidir. Ancak P_j gücü B_j bandına yayıldığından radarın B_r bantlı alıcısına yalnızca B_r/B_j oranında pay düşer (ör. 1 MHz / 100 MHz = −20 dB).

**S2. Karıştırıcının bant genişliğini iki katına çıkarmak, aynı toplam güçle neye yol açar?**

A) Güç yoğunluğu yarıya iner; radarın alıcı bandına düşen karıştırma gücü azalır
B) Karıştırma gücü iki katına çıkar
C) Yakma menzili iki katına çıkar
D) Radarın gürültü tabanı düşer

*Doğru cevap: A* — Aynı toplam güç daha geniş spektruma yayılırsa güç spektral yoğunluğu (W/Hz) azalır. Baraj karıştırmada Br/Bj kaybı tam olarak bu etkiyi ifade eder.

## Bölüm 04 — Aldatma ve DRFM

*Menzil, hız ve açı kapılarını yanıltmak; darbeyi hatırlayıp yeniden üreten sayısal bellek.* · **4 sahne · 03:16** · Lab: `drfm`

### 04 · Sahne 1 — Range Gate Pull-Off (RGPO) (47.2 sn, 102 kelime)

Bir radar hedefi izlerken menzil kapısı denen küçük bir zaman penceresi kullanır: yankının hangi gecikmede geldiğine bakarak hedefin uzaklığını ölçer. Range gate pull-off, yani menzil kapısı çekme, bu güveni istismar eder. Aldatıcı cihaz önce gelen darbeyi biraz geciktirerek kopyalar, böylece radarın kapısı içinde kalır. Sonra gecikmeyi yavaş yavaş artırır; radar daha güçlü kopyayı gerçek yankı sanarak kapısını onun peşinden sürükler. Sonunda gerçek hedef kapının dışında kalır ve radar yanlış menzili izlemeye başlar. Bu yöntemin başarısı, kopyanın genliğinin gerçek yankıya göre ayarlanmasına ve gecikme hızının radarın takip döngüsünü şaşırtmamasına bağlıdır. Kapı çekme tamamlandığında radar ya sahte hedefi izler ya da izi tamamen kaybeder.

### 04 · Sahne 2 — Velocity Gate ve Açı Aldatma (47.7 sn, 102 kelime)

Radar yalnızca menzili değil, Doppler kaymasından hızı ve anten açısından yönü de ölçer. Velocity gate pull-off, hız kapısını yavaşça gerçek hedefin Doppler frekansından uzaklaştırarak sahte bir hız izlenimi oluşturur. Açı aldatmada ise kopya sinyalin fazı veya genliği değiştirilerek radarın yön hatası sıfır noktası kaydırılmaya çalışılır. Monopulse radar birden fazla kanaldan gelen sinyali karşılaştırdığı için basit genlik aldatmasına daha dirençlidir; ancak koherent ve fazı kontrol edilmiş kopyalar hâlâ zorluk çıkarabilir. Bütün bu tekniklerde ortak fikir aynıdır: radarın güvendiği ölçüm eksenini yanlış bir gerçeklikle beslemek. Şimdi hız kapısı ve açı hatası eğrisini birlikte görelim. Radar bu sapmayı fark ederse kapıyı kapatıp yeni arama başlatabilir.

### 04 · Sahne 3 — DRFM: Sinyali Hatırlayan Cihaz (52.2 sn, 106 kelime)

DRFM, sayısal radyo frekansı belleği demektir. Gelen radar darbesini anten ve alıcı üzerinden alır, aşağı frekansa indirir, yüksek hızlı bir analog-sayısal dönüştürücüyle örnekler ve belleğe yazar. İstenen gecikme ve frekans kaydırması sayısal ortamda uygulanır; ardından darbe yeniden oluşturulup radara geri gönderilir. Bu zincirin kritik özellikleri anlık bant genişliği, bit derinliği, gecikme süresi ve sahte sinyalin gerçek darbeyle faz tutarlılığıdır. Sekiz bitlik bir niceleme yaklaşık elli desibel sinyal-gürültü oranı verir. Gecikme çok küçükse kopya gerçek yankının hemen yanında belirir; gecikme büyüdükçe sahte hedef ekranda uzaklaşır. Aşağıda bu sürecin bloklarını canlı olarak izleyeceğiz. Sayısal gecikme çözünürlüğü, sahte hedefin menzil adımını belirler. Örnekleme hızı ise anlık bant genişliğini sınırlar.

### 04 · Sahne 4 — Sahte Hedef Bulutları ve ECCM Yanıtı (49.4 sn, 102 kelime)

DRFM yalnızca tek bir kopya üretmekle kalmaz; farklı gecikme ve frekanslarda birçok sahte hedef oluşturabilir. Radar ekranında gerçek hedefin çevresinde bir hayalet bulut belirir, takip algoritmaları hangisinin gerçek olduğunu ayırt etmekte zorlanır. Radarlar buna karşılık olarak darbe sıkıştırmalı kodlu dalga biçimleri, hızlı frekans atlama, darbe tekrarlama sıklığı çeşitlemesi ve öncü kenar takibi gibi yöntemler kullanır. Öncü kenar takibi, yankının en erken gelen kısmına kilitlenerek gecikmeli kopyaları dışarıda bırakmaya çalışır. Kodlu darbelerde ise kopyanın doğru korelasyon tepeciği üretmesi için radarın kodunu bilmesi gerekir. Aldatma ile koruma arasındaki yarış, tam olarak bu ayrıntılarda yaşanır; her yeni aldatma yöntemi karşısında yeni bir doğrulama katmanı doğar.

### Mini Test · Bölüm 04

**S1. RGPO (Range Gate Pull-Off) saldırısında radarın menzil kapısı neden yanlış hedefe kayar?**

A) Radarın anteni bozulduğu için hedefi hiç göremez
B) Aldatıcı, radar darbesini geciktirilmiş ve genliği ayarlanmış kopyalarla tekrar tekrar üretir; kapı en güçlü yankıyı izleyerek kopyayla birlikte sürüklenir
C) Karıştırıcı radarın güç kaynağını keser
D) Radar hedefin RCS değerini yanlış hesaplar

*Doğru cevap: B* — RGPO, radarın menzil kapısı takip döngüsünü hedefler. Kopya önce gerçek yankının yanında belirir, sonra gecikmesi kademeli artırılır; radar kopyayı izlemeye başlayınca gerçek hedef kapı dışında kalır.

**S2. N bitlik ideal bir DRFM niceleyicisinin sinyal-gürültü oranı (SQNR) yaklaşık olarak nasıl hesaplanır?**

A) N dB
B) 3·N dB
C) 6,02·N + 1,76 dB
D) N² dB

*Doğru cevap: C* — Tam ölçekli sinüzoid için ideal niceleme SQNR değeri SQNR ≈ 6,02N + 1,76 dB olur. 8 bit için ≈ 49,9 dB, 10 bit için ≈ 62,0 dB. Her ek bit yaklaşık 6 dB dinamik aralık kazandırır.

## Bölüm 05 — Pasif Karşı Tedbirler

*Yarım dalga dipoller, süzülen chaff bulutları, flare ve decoy'lar, radar soğurucu yüzeyler.* · **4 sahne · 03:12** · Lab: `chaff`

### 05 · Sahne 1 — Chaff: Yarım Dalga Dipoller (46.5 sn, 105 kelime)

Chaff, radarı aldatmak için havaya bırakılan çok sayıda ince metal şeritten oluşur. Her şerit, radarın dalga boyunun yaklaşık yarısı uzunluğunda bir dipol gibi davranır ve gelen dalgayla rezonansa girerek onu her yöne yeniden yansıtır. Rastgele yönelimli tek bir yarım dalga dipolün ortalama radar kesiti, dalga boyunun karesi cinsinden yaklaşık sıfır virgül on yedi çarpı lambda kare alınır. Bir milyon şerit düşünün: etkin kesit yüz elli metrekareyi aşar. Ancak rezonans keskin olduğu için chaff belirli bir frekans bandında etkilidir; radar frekans değiştirirse etkisi azalır. İkinci Dünya Savaşı'ndaki Window fotoğrafı bu fikrin ne kadar eski olduğunu gösteriyor. Bu yüzden chaff paketleri genellikle birden çok uzunlukta şerit içerir.

### 05 · Sahne 2 — Chaff Bulutu: Doğuş, Süzülme, Dağılma (48.5 sn, 104 kelime)

Chaff havaya bırakıldığında hemen mükemmel bir bulut olmaz. Önce paket açılır, şeritler birkaç saniye içinde yayılarak bir bulut haline gelir; buna bloom denir. Bulut rüzgârla sürüklenir, yerçekimiyle yavaşça alçalır ve türbülansla genişler. Radarın çözünürlük hücresine giren şerit sayısı zamanla değişir: bulut hücreyi tamamen doldurduğunda kesit en yüksektir, sonra dağıldıkça düşer. Chaff bulutu radar ekranında gerçek uçaktan çok daha güçlü bir yankı üretebilir ve izi koparabilir. Fakat bulut neredeyse rüzgâr hızıyla hareket eder; uçak ise çok daha hızlıdır. Bu hız farkı, Doppler süzgeçlerinin chaff'a karşı neden bu kadar etkili olduğunu açıklar. Rüzgâr yönü ve şiddeti bulutun nereye sürükleneceğini belirler. Radarın çözünürlük hücresi bu hesabın anahtarıdır.

### 05 · Sahne 3 — Flare, Decoy ve Soğurucu Kaplamalar (46.0 sn, 99 kelime)

Pasif önlemler yalnızca radar chaff'ından ibaret değildir. Isı güdümlü füzelerin sensörünü yanıltmak için uçaklardan sıcak flare'ler atılır; bunlar motorun kızılötesi izine benzer parlak kaynaklar oluşturur. Radar için çekilen decoy'lar ise uçağın yerine sahte bir yankı üretir. Diğer yandan hedefin kendisini daha az görünür yapmak için radar soğurucu malzemeler, özel boya katmanları ve şekillendirme kullanılır. Soğurucu malzeme gelen enerjiyi ısıya çevirerek yansıtmayı azaltır; şekillendirme ise dik yansımaları başka yönlere saptırır. Bütün bu yöntemlerin ortak amacı, hedefin radar kesitini ya da sensörün gördüğü yanlış hedefi değiştirmektir. Ama hiçbiri tek başına sihirli değildir; her biri belirli bir tehdit ve bant için tasarlanır.

### 05 · Sahne 4 — RCS Yönetimi ve Gizlilik (Stealth) (51.9 sn, 108 kelime)

Gizlilik, yani stealth, bir uçağı tamamen görünmez yapmak değil, radarın onu yeterince uzaktan tespit etmesini zorlaştırmaktır. Radar menzili radar kesitinin dördüncü köküyle değişir: kesiti on altı kat küçültmek menzili yarıya indirir. Bu yüzden bir iki desibel kesit azaltmak bile operasyonel olarak anlamlıdır. Şekillendirme dik açılı yansımaları önler, radar soğurucu malzemeler enerjiyi sönümler, pasif iptal katmanları ise yüzeye yakın yansımaları girişimle bastırır. Ama düşük gözlenebilirlik pahalıdır, bakım gerektirir ve her açıdan aynı değildir. Üstelik düşük kesitli bir platform karıştırmayla birleştiğinde radarın yakma menzilini daha da içeri iter ve radarın güvenli mesafesini daraltır. Ayrıca bakım ve onarım maliyetleri de tasarım kararlarını etkiler. Gizlilik ile performans arasında sürekli bir denge kurulur.

### Mini Test · Bölüm 05

**S1. Chaff şeritlerinin radar dalgasını güçlü biçimde geri yansıtması hangi koşula bağlıdır?**

A) Şerit uzunluğunun radarın dalga boyunun yaklaşık yarısı (λ/2 rezonansı) olması
B) Şeritlerin radar frekansından bağımsız olarak her uzunlukta aynı etkiyi göstermesi
C) Şeritlerin yalnızca manyetik malzemeden yapılması
D) Radarın dalga boyunun şerit uzunluğunun bin katı olması

*Doğru cevap: A* — Yarım dalga dipol rezonansı, şerit uzunluğu λ/2 civarında olduğunda en güçlü geri saçılmayı verir. Rezonans bant genişliği sınırlı olduğu için farklı frekanslarda etki azalır; pratikte farklı uzunluklarda şerit karışımları kullanılır.

**S2. Modern bir Doppler radarının chaff bulutunu gerçek uçaktan ayırmasını sağlayan temel fark nedir?**

A) Chaff şeritleri radarı hiç yansıtmaz
B) Chaff bulutu rüzgârla yavaş sürüklenirken uçağın radyal hızının çok daha yüksek olması
C) Uçak her zaman daha büyük RCS değerine sahiptir
D) Chaff yalnızca kızılötesi bantta etkilidir

*Doğru cevap: B* — Chaff kütlesi hafif olduğu için rüzgâr ve yerçekimiyle yavaş hareket eder; uçağın hızı bunun çok üzerindedir. Doppler/MTI işleme, hız farkına göre chaff yankısını süzüp atabilir.

## Bölüm 06 — ECCM: Frekans ve Zaman

*Frekans atlama, darbe çeşitleme, PRF ajilitesi, düşük yakalanma olasılıklı radar ve koruma cephaneliği.* · **5 sahne · 04:08** · Lab: `freqhop`

### 06 · Sahne 1 — Frekans Ajilitesi ve Atlama (52.7 sn, 109 kelime)

Elektronik koruma, karıştırıcının işini zorlaştırmak için ona bilinmeyen ve hızlı değişen bir hedef sunar. Frekans ajilitesi, radarın darbeden darbeye çalışma frekansını değiştirmesidir. Frekans atlama ise daha geniş bir bant içinde önceden belirlenmiş bir desenle kanal değiştirmektir. Karıştırıcı geniş bantlı baraj yaparsa gücü binlerce kanala dağılmak zorunda kalır; dar bantlı takip edici yaparsa darbeyi algılayıp yeni frekansa yerleşmesi için zamana ihtiyaç duyar. Radar çok hızlı atlıyorsa karıştırıcı yetişemez. Bu yarışta atlama hızı, karıştırıcının yakalama süresi ve kullanılan bant genişliği birbirini dengeler; ayrıca atlama deseninin öngörülebilir olması karıştırıcıya ipucu verir. Şimdi bu yarışı laboratuvarda canlı olarak koşacağız. Atlamalı spektrum, dost sistemlerle de koordinasyon gerektirir. Aksi halde girişim kendi tarafını da vurur.

### 06 · Sahne 2 — Darbe Çeşitleme ve Kodlama (46.2 sn, 101 kelime)

Radar yalnızca frekansı değil, darbenin biçimini de değiştirebilir. Darbe genişliği ve tekrarlama aralığı çeşitlendirildiğinde karıştırıcının radar modunu takip etmesi zorlaşır. Daha önemlisi, uzun bir darbenin içine doğrusal frekans kiplemesi veya Barker gibi faz kodları bindirilirse radar aynı enerjiyi çok uzun bir darbede toplayıp sonra sıkıştırabilir. Buna darbe sıkıştırma denir. Sıkıştırma oranı, bant genişliği ile darbe süresinin çarpımına eşittir; kırk mikrosaniyelik bir darbe beş megahertz bantla iki yüz kat sıkıştırılabilir. Bu işlem hem menzil çözünürlüğünü artırır hem de işleme kazancı sağlar. Karıştırıcı bu kazancı yenmek için çok daha yüksek güç harcamak zorunda kalır; ayrıca doğru sıkıştırma için kodun kendisini de bilmesi gerekir.

### 06 · Sahne 3 — PRF Ajilitesi ve Kilitlenme Önleme (53.4 sn, 106 kelime)

Darbe tekrarlama sıklığı ya da aralığı, radarın hem menzil belirsizliğini hem de ortalama gücünü belirler. Sabit bir tekrarlama aralığı kullanan radar, aldatıcı bir tekrarlayıcının gelecek darbeyi tahmin etmesini kolaylaştırır. PRF kademeleme ve jitter, yani aralıkları düzensizleştirme, bu tahmini zorlaştırır. Radar ayrıca darbeleri farklı yönlere ve farklı frekanslara dağıtarak aldatıcı kopyanın doğru yere düşmesini engeller; kopya yanlış yöne veya yanlış frekansa düşerse radar onu ayıklar. Menzil kapısı çekmeye karşı öncü kenar takibi ve darbe tekrarlama oranı sınırlaması gibi yöntemler kullanılır. Buradaki temel fikir, aldatmanın ancak radarın düzenli ritmini öğrenebilirse çalışacağıdır; ritmi bozmak korumanın yarısıdır. Radar bu yöntemleri genellikle birlikte ve uyarlanabilir biçimde kullanır. Sabit bir reçete yoktur.

### 06 · Sahne 4 — LPI: Düşük Yakalanma Olasılıklı Radar (45.7 sn, 98 kelime)

Pasif alıcılar radarları çok uzaktan dinleyebildiği için modern radarlar daha sessiz olmayı öğrendi. Düşük yakalanma olasılıklı, yani LPI, radar yüksek tepe gücü yerine düşük güçlü ve çok geniş bantlı sürekli dalgalar kullanır. Enerji geniş bir spektruma yayıldığı için pasif alıcının gürültü tabanının altında kalabilir. Frekans modülasyonlu sürekli dalga ve kodlu dalga biçimleri, radarın kendi kendine işleme kazancı sağlamasına izin verirken yayını düşük olasılıklı hale getirir. Ancak LPI her derde deva değildir: uzun dinleme süresi, uyumlu alıcılar ve geniş bantlı sıkıştırma teknikleri bu avantajı azaltabilir. Yine de spektrumun dinleyicilerle dolu olduğu bir ortamda LPI, hayatta kalmanın önemli bir aracıdır.

### 06 · Sahne 5 — ECCM Cephaneliği: Taktik Düzeyde Karşılık (50.8 sn, 102 kelime)

ECCM yöntemleri tek tek değil, birlikte çalıştığında güçlüdür. Frekans atlama, PRF çeşitleme, darbe sıkıştırma, yan hüzme bastırma ve uyarlanabilir hüzmeleme bir radarın bağışıklığını artırır. Ayrıca home-on-jam, yani karıştırıcının yayınına doğru pasif olarak yönelmek, karıştırmayı riskli hale getirir; ancak bu yöntem de açık literatürde kavramsal düzeyde tartışılır. Taktik düzeyde ise yayın disiplini, yani gereksiz yere yayın yapmamak, savaş ihtiyat modları ve görev planlaması belirleyicidir. Bir radar ne kadar güçlü işleme yaparsa yapsın, yanlış zamanda ve yerde yayın yaparsa kendini ele verir. Elektronik koruma, mühendislikle taktik disiplinin birleşimidir; ikisi birbirinin yerini tutmaz. Eğitim ve tatbikatlar bu disiplinin sahada yerleşmesini sağlar. Ölçmeden yönetmek mümkün değildir.

### Mini Test · Bölüm 06

**S1. Frekans atlamalı bir radarı karıştırmaya çalışan takip edici (follower) dar bantlı karıştırıcının başarısı en çok neye bağlıdır?**

A) Karıştırıcının algılama ve yeni frekansa yerleşme süresinin, radarın kanalda kaldığı süreden (dwell) kısa olmasına
B) Karıştırıcının toplam gücünün radarınkinden düşük olmasına
C) Radarın hiç frekans değiştirmemesine
D) Karıştırıcının tüm spektrumu sürekli süpürmesine

*Doğru cevap: A* — Takip edici karıştırıcı önce sinyali algılayıp yeni frekansa kilitlenmelidir. Bu süre radarın hop süresinden (dwell time) kısaysa karıştırıcı kalan sürede etkili olabilir; hop hızı arttıkça kalan süre azalır ve karıştırma etkisi düşer.

**S2. Darbe sıkıştırmalı bir radarda sıkıştırma oranı (time-bandwidth product) nasıl tanımlanır?**

A) Bant genişliği × darbe süresi (B·τ)
B) Darbe süresi / PRI
C) Tepe gücü × ortalama güç
D) Anten kazancı / dalga boyu

*Doğru cevap: A* — Sıkıştırma oranı B·τ çarpımıdır. Örneğin τ = 40 µs ve B = 5 MHz için B·τ = 200 (≈ 23 dB işleme kazancı) elde edilir; darbe hem enerjiyi uzun sürede toplar hem de sıkıştırma sonrası ince menzil çözünürlüğü sağlar.

## Bölüm 07 — ECCM: Uzay ve Polarizasyon

*Yan hüzme bastırma, adaptif hüzmeleme, monopulse ve polarizasyon çeşitlemesiyle uzayda koruma.* · **4 sahne · 03:18**

### 07 · Sahne 1 — Yan Hüzme Bastırma (SLB) ve SLC (44.1 sn, 100 kelime)

Radar anteni asıl hüzme dışında yan hüzmeler de üretir. Uzaktan karıştıran bir verici ana hüzme yerine yan hüzmelere girerse, karıştırma gücü anten kazancı kadar zayıflamış olarak gelir; ama yine de hedefi bastırabilir. Yan hüzme bastırma, yardımcı bir anten ve karşılaştırma kanalı kullanır: yardımcı kanal ana kanaldan daha güçlü bir sinyal görürse bu sinyalin yan hüzmeden geldiği anlaşılır ve işleme alınmaz. Yan hüzme iptal edici ise yardımcı antenlerden gelen sinyali uygun ağırlıklarla çıkararak karıştırmayı söndürür. Bu yöntemler özellikle uzak destek karıştırmasına karşı değerlidir, çünkü karıştırıcı çoğu zaman yan hüzmeden içeri sızar. Ana hüzmeden gelen karıştırma için ise başka koruma katmanları gerekir.

### 07 · Sahne 2 — Adaptif Hüzme Şekillendirme ve Nokta Bastırma (50.1 sn, 102 kelime)

Faz dizili antenlerde her bir elemanın fazı ve genliği sayısal olarak kontrol edilebilir. Bu özgürlük, anten desenini elektrikle değiştirmeyi mümkün kılar. Adaptif hüzmeleme, karıştırıcının geldiği yönde desene bir çukur, yani null yerleştirir; böylece karıştırma gücü anten çıkışında sıfıra yaklaşır. Aynı anda hedef yönünde kazanç korunur. Dijital hüzme şekillendirme, alınan sinyali her elemanda ayrı örnekleyip işleyerek birden fazla yönde aynı anda çukur oluşturabilir. Bu teknoloji AESA radarların en güçlü ECCM araçlarından biridir. Ancak çok hızlı hareket eden karıştırıcılar, kestirim gecikmesi ve kalibrasyon hataları çukur kalitesini sınırlar; bu yüzden dizi kalibrasyonu düzenli olarak yenilenmelidir. Dizi elemanlarının sayısı arttıkça çukur derinliği ve açı çözünürlüğü artar.

### 07 · Sahne 3 — Monopulse ve Açı Aldatmayı Savuşturmak (49.0 sn, 105 kelime)

Monopulse radar, tek bir darbede hedefin açısını ölçmek için toplam ve fark hüzme desenlerini karşılaştırır. Fark kanalının işareti hedefin merkezden hangi yana saptığını, büyüklüğü ise ne kadar saptığını söyler. Bu yöntem, tarama sırasında birden çok darbe toplayan eski radarlara göre aldatmaya çok daha dirençlidir. Yine de iki kaynaktan gelen sinyaller aynı anda fark kanalını bozabilir; buna karşı çoklu darbe tutarlılığı, polarizasyon çeşitlemesi ve açı geçmişi kontrolü kullanılır. Yan hüzmeden gelen karıştırma ise fark deseninde farklı bir etki yaratır; yan hüzme bastırma devreye girer. Açı aldatmasını anlamak, radarın yön bulma zincirindeki her karşılaştırmayı tanımakla başlar. Faz karşılaştırması da bu tutarlılık zincirinin parçasıdır. Tek darbe ölçümü hızlıdır.

### 07 · Sahne 4 — Polarizasyon Çeşitlemesi (55.4 sn, 105 kelime)

Elektromanyetik dalganın elektrik alanı yayılma yönüne diktir; bu dik düzlemde doğrusal, dairesel veya eliptik polarizasyon olabilir. Radar anteni genellikle yatay veya düşey doğrusal polarizasyonla çalışır; hava durumu ve chaff karıştırması ise polarizasyonu karışık hale getirebilir. Polarizasyon çeşitlemesi, radarın bir darbede yatay, sonrakinde düşey polarizasyon göndermesidir. Chaff gibi rastgele yönelimli dipoller polarizasyona duyarlıdır ve bazı konfigürasyonlarda çapraz polarizasyonlu yankı zayıflar. Dairesel polarizasyon ise yağmur ve iyonosfer kaynaklı dönmeleri daha iyi tolere eder. Polarizasyon, spektrum ve zamanın yanında uzayın da korunması gereken üçüncü serbestlik derecesidir; doğru seçilmiş polarizasyon hem gürültüyü hem de aldatmayı azaltabilir. Anten tasarımında polarizasyon uyumu kayıpları doğrudan azaltır. Bu yüzden sistem tasarımı bütüncül yapılır.

### Mini Test · Bölüm 07

**S1. Yan hüzme bastırma (SLB) devresi ne işe yarar?**

A) Yardımcı antenin sinyali ana anteninkinden daha güçlüyse, gelen enerjinin yan hüzmeden (ör. karıştırıcıdan) geldiğini anlar ve o darbeyi işleme almaz
B) Radarın tepe gücünü iki katına çıkarır
C) Karıştırıcının frekansını ölçüp ona karıştırma yapar
D) Hedefin RCS değerini büyütür

*Doğru cevap: A* — SLB, ana hüzme ile düşük kazançlı yardımcı anten kanalını karşılaştırır. Ana kanalda sinyal varken yardımcı kanal daha güçlü görünüyorsa sinyalin yan hüzme yönünden geldiği sonucuna varılır ve bloke edilir.

**S2. AESA gibi faz dizili bir radarda adaptif hüzmeleme (null steering) nasıl uygulanır?**

A) Anten fiziksel olarak döndürülerek karıştırıcıdan uzaklaştırılır
B) Dizi elemanlarının faz ve/veya genlik ağırlıkları ayarlanarak karıştırıcı yönünde anten deseninde bir çukur (null) oluşturulur
C) Karıştırıcının frekansına geçilerek onunla aynı dalga gönderilir
D) Alıcı bant genişliği sıfıra indirilir

*Doğru cevap: B* — Faz dizilerinde her elemanın ağırlığı sayısal olarak kontrol edilir. Uygun ağırlıklarla karıştırıcı yönünde desen sıfırı (null) oluşturulur, hedef yönündeki kazanç korunur. Birden fazla karıştırıcı için birden çok null gerekebilir.

## Bölüm 08 — Konum Bulma ve Hedefleme

*Geliş açısı, interferometri, varış zamanı ve frekans farkıyla pasif konumlandırma.* · **4 sahne · 03:19** · Lab: `tdoa`

### 08 · Sahne 1 — AOA ve İnterferometri (51.2 sn, 105 kelime)

Pasif sistemler bir yayıcının yerini önce yönünden bulmaya çalışır. AOA, yani geliş açısı, anten dizisi veya yön bulucu antenlerle ölçülür. İnterferometri, aralarında belirli bir mesafe bulunan iki antene gelen dalganın faz farkını ölçer. Faz farkı, geliş açısının sinüsü ve antenler arası mesafenin dalga boyuna oranıyla ilişkilidir. Antenler birbirine yakınsa geniş açı belirsizliği olmadan ölçüm yapılabilir ama açı çözünürlüğü düşer; aralarındaki mesafe büyüdükçe çözünürlük artar, ancak faz belirsizliği yani birden fazla çözüm ortaya çıkar. Bu ikilem, çok kısa tabanlı ve uzun tabanlı interferometrelerin birlikte kullanılmasıyla aşılır. AOA tek başına yön verir; kesin konum için birden fazla ölçüm gerekir. Birden çok sensörün yön çizgileri kesiştirilerek konum kestirilir.

### 08 · Sahne 2 — TDOA: Varış Zamanı Farkı (48.9 sn, 102 kelime)

Varış zamanı farkı, yani TDOA, bir yayıcının sinyalinin farklı sensörlere ulaşma süreleri arasındaki farkı ölçer. İki sensör arasındaki zaman farkını ışık hızıyla çarpınca yol farkı elde edilir. Sabit bir yol farkına sahip noktaların geometrisi bir hiperboldür; bu yüzden iki sensör tek bir eğri verir, üçüncü sensör eklenince hiperboller kesişerek konumu belirler. Bu yöntemin ana zorluğu sensörlerin saatlerinin çok hassas senkronize olmasıdır; bir nanosaniyelik hata yaklaşık otuz santimetre yol farkına karşılık gelir. Sensörlerin birbirine göre kötü yerleştiği geometrilerde belirsizlik elipsi büyür. GDOP diye adlandırılan geometrik seyreltme, ölçüm hatasının konuma nasıl büyüdüğünü anlatır. İyi geometri, aynı ölçüm hatasıyla çok daha küçük bir elips üretir.

### 08 · Sahne 3 — FDOA ve Birleşik Konumlandırma (47.4 sn, 98 kelime)

FDOA, farklı sensörlerde ölçülen Doppler frekans kaymaları arasındaki farktır. Yayıcı hareket ediyorsa veya sensörler hareketliyse, her sensörün gördüğü radyal hız farklı olur; bu fark frekansa ve geometriye bağlıdır. On gigahertzlik bir sinyalde saniyede on metre radyal hız farkı yaklaşık üç yüz otuz hertz kayma demektir. TDOA ve FDOA ölçümleri birleştirildiğinde tek başına hiperbollerin bıraktığı belirsizlik azalır ve konum kestirimi keskinleşir. Hangi ölçümün ne kadar güvenilir olduğu, hata varyansları ve sensör geometrisiyle belirlenir. Sonuç, haritada bir nokta değil, bir güven elipsidir. Bu elipsi küçültmek için daha iyi sensör yerleşimi, daha uzun gözlem süresi ve daha düşük ölçüm gürültüsü gerekir.

### 08 · Sahne 4 — Konumdan Hedefe: ESM'in Rolü (52.3 sn, 103 kelime)

Konum bulma, pasif istihbaratın son adımı değildir; karar sürecine girdi sağlar. Bir ESM sistemi tespit ettiği yayıcının türünü, yönünü ve mümkünse konumunu çıkarır; sonra bu bilgiyi görev planlayıcılarının ortak resmine ekler. Birden çok platformun ölçümleri birleştirildiğinde kapsama alanı büyür, belirsizlik azalır. Ancak pasif konumlandırmanın sınırları vardır: yayıcı yayın yapmayı keserse iz kaybolur, çok yollu yansıma yanlış sonuç verir ve gecikmeli sinyaller hiperbolleri bozar. Bu yüzden modern sistemler aktif sensörlerle pasif ölçümleri karşılaştırarak güvenilirlik artırır. Açık literatürde bu zincir, sensörden karar vericiye uzanan bir veri kaynağı olarak anlatılır; burada da onunla sınırlı kalıyoruz. Bu ortak resim, karar vericinin zamanında ve doğru soru sormasını sağlar.

### Mini Test · Bölüm 08

**S1. İki boyutlu düzlemde TDOA ile tek bir yayıcının konumunu belirlemek için neden en az üç sensör gerekir?**

A) İki sensör yalnızca bir hiperbol (sabit yol farkı eğrisi) verir; üçüncü sensörün hiperbolü kesişerek konumu belirler
B) İki sensör hiçbir zaman zaman farkı ölçemez
C) Sensör sayısı arttıkça dalga boyu küçülür
D) Üç sensör olmadan sinyal yayılmaz

*Doğru cevap: A* — Her sensör çifti bir varış zamanı farkı ve dolayısıyla bir hiperbol verir. İki sensörle sonsuz noktadan oluşan bir eğri elde edilir; üçüncü sensör ikinci bir hiperbol ekleyerek kesişim noktasını belirler. Dördüncü ve sonraki sensörler fazlalık (overdetermined) çözüm ve hata azaltma sağlar.

**S2. TDOA ölçümünde sensör saatleri arasında 1 nanosaniyelik bir senkronizasyon hatası, yaklaşık ne kadar yol farkı hatasına karşılık gelir?**

A) Yaklaşık 3 milimetre
B) Yaklaşık 30 santimetre
C) Yaklaşık 30 metre
D) Yaklaşık 3 kilometre

*Doğru cevap: B* — Yol farkı = c·Δt = (3×10⁸ m/s)·(1×10⁻⁹ s) = 0,3 m = 30 cm. Bu yüzden TDOA sistemlerinde çok kararlı saat senkronizasyonu (ör. GNSS ortak zamanı) kritik önemdedir.

## Bölüm 09 — Sinyal Tanıma ve Öğrenme

*Özellik çıkarımı, deinterleaving, kural tabanlıdan makine öğrenmesine sınıflandırma ve insan denetimi.* · **4 sahne · 03:28** · Lab: `rwr`

### 09 · Sahne 1 — Özellik Çıkarımı ve Deinterleaving (52.7 sn, 105 kelime)

Ham darbe akışı tek başına anlamlı değildir. Alıcı önce her darbeden özellik çıkarır: frekans, darbe genişliği, genlik, geliş yönü ve zaman damgası. Ardından aynı kaynağa ait darbeleri ayırmak için deinterleaving yapılır. Tekrarlama aralığı tutarlılığı, frekans kararlılığı ve tarama desenleri bu gruplamada ipucu olur. Bazı yayıcılar frekans atlar ya da PRI değiştirir; bu durumda basit gruplama yanılabilir ve birden çok hipotez birlikte izlenir. İyi bir özellik seti, sınıflandırmanın temelidir; yanlış veya eksik özellik sonraki bütün kararları bozar. Bu katman, ham ölçümlerden anlamlı bir tehdit resmi çıkarmanın ilk basamağıdır. Bu bölümde önce darbeleri kaynaklarına ayırmayı, sonra onları tanımayı öğreneceğiz. Gürültülü ortamda bu gruplama çoğu zaman olasılıksal yapılır.

### 09 · Sahne 2 — Sınıflandırma: Kural Tabanlıdan Makine Öğrenmesine (50.0 sn, 106 kelime)

Tanıma, çıkarılan özellik vektörünü bir sınıf etiketine bağlar. Geleneksel sistemler kural tabanlıdır: frekans aralığı şu, darbe genişliği bu ise sınıf budur. Bu yöntem şeffaftır ama gürültüye ve kaymalara karşı kırılgandır. Makine öğrenmesi, örneklerden karar sınırı öğrenir; destek vektör makineleri, karar ağaçları ve sinir ağları bu amaçla kullanılabilir. Ancak iyi sonuç için kaliteli ve dengeli veri gerekir. Eğitim verisinde olmayan bir yayıcı türü test sırasında gelirse model yanlış sınıfa zorlayabilir; buna dağılım dışı örnek denir. Aşırı öğrenme de modelin eğitim setini ezberleyip yeni örneklerde zayıf kalmasına yol açar. Bu yüzden belirsizlik tahmini ve insan denetimi kritik önemdedir. Modelin güvenini ölçmek, sınıf etiketinden en az onun kadar önemlidir.

### 09 · Sahne 3 — Veri Kalitesi, Kaydırma ve Belirsizlik (54.0 sn, 108 kelime)

Öğrenen sistemler laboratuvarda değil, gürültülü ve değişken bir spektrumda çalışır. Sıcaklık, nem, anten açısı ve alıcı kalibrasyonu ölçülen özellikleri kaydırabilir. Çok yollu yansıma ve eksik darbeler özellik uzayını bulanıklaştırır. Ayrıca etiketler her zaman doğru olmayabilir; iki benzer yayıcı aynı sınıfa yazılabilir. İyi bir değerlendirme yalnızca doğruluk oranına değil, karışıklık matrisine, sınıf başına performansa ve güven aralığına bakar. Sınıf dengesizliği varsa yüksek doğruluk yanıltıcı olabilir; küçük sınıfın hatası büyük sorun yaratır. Modelin ne zaman emin olmadığını bilmesi, yanlış bir teşhisi kabul etmekten daha değerlidir. Bu bölümde sınıflandırma kararlarının nasıl denetleneceğini ve sınırlarının nasıl görüleceğini tartışacağız. Böylece hangi hatanın kabul edilebilir olduğu önceden tanımlanabilir. Veri temizliği de bu sürecin parçasıdır.

### 09 · Sahne 4 — Otonom EH ve İnsan Denetimi (51.5 sn, 106 kelime)

Elektronik harp saniyeler hatta milisaniyeler içinde karar gerektirir. Bu yüzden sensörden karar vericiye giden döngünün hızlandırılması için otonomi ve bilişsel yöntemler araştırılır. Sistem dinler, öğrenir, deneyimler ve stratejisini günceller; fakat her otonom karar bir risk taşır. Yanlış sınıflandırma dost bir yayını karıştırmaya, yanlış bir aldatma ise kaynak kaybına yol açabilir. Bu nedenle açık literatürde insan denetimi, açıklanabilirlik, test ve doğrulama ile yetki sınırları öne çıkar. Otonom bir sistemin ne yapabileceğini ve ne yapamayacağını tasarım aşamasında tanımlamak, sonradan hata ayıklamaktan çok daha güvenlidir. Güvenli geri çekilme ve manuel devralma mekanizmaları da bu tasarımın parçası olmalıdır. Böylece hız kazanılırken sorumluluk zinciri korunmuş olur. Bu denge, sistemin güvenilirliğini belirler.

### Mini Test · Bölüm 09

**S1. Deinterleaving işlemi radar ikaz alıcısında ne yapar?**

A) Karışık gelen darbe akışını, PRI/frekans/yön tutarlılığına göre farklı kaynak yayıcılara ait gruplara ayırır
B) Antenin yönünü fiziksel olarak döndürür
C) Radarın tepe gücünü ölçer
D) Karıştırma sinyalini güçlendirir

*Doğru cevap: A* — Deinterleaving, iç içe geçmiş darbe trenlerini kaynaklarına göre ayırma problemidir. Tekrarlama aralığı (PRI), taşıyıcı frekans ve geliş yönü gibi özelliklerin zaman içindeki tutarlılığı kullanılarak darbeler yayıcı gruplarına ayrılır.

**S2. Bir sınıflandırma modelinin eğitim verisinde hiç görmediği yeni bir yayıcı türüyle karşılaşmasına ne denir?**

A) Aşırı öğrenme (overfitting)
B) Dağılım dışı (out-of-distribution) örnek
C) Niceleme gürültüsü
D) Çok yollu yansıma

*Doğru cevap: B* — Eğitim dağılımının dışında kalan örneklerde model genellikle fazla güvenle yanlış sınıflandırma yapabilir. Belirsizlik tahmini, ret mekanizması ve insan denetimi bu riski azaltır.

## Bölüm 10 — EH Simülasyonu

*Senaryodan modele, Monte Carlo belirsizliğinden kampanya analizine ve model doğrulamaya.* · **4 sahne · 03:26** · Lab: `freqhop`

### 10 · Sahne 1 — Senaryodan Modele: EH Simülasyonu (48.9 sn, 103 kelime)

Elektronik harp bir satranç oyunu gibidir: tek bir güç oranı değil, zamanlama, geometri ve belirsizlik de sonucu belirler. Simülasyon, gerçek donanımı riske atmadan senaryoyu parçalara ayırıp her parçayı matematiksel modele bağlamaktır. Önce senaryo tanımlanır: kim nerede, hangi sistem hangi frekansta, ne kadar güçle çalışıyor? Sonra her varlığın davranışı, yayılma kaybı, anten deseni ve karar kuralları modellenir. Çıktı olarak J/S, tespit olasılığı, iz kalitesi gibi ölçütler elde edilir. Model ne kadar ayrıntılıysa hesaplama o kadar pahalıdır; amaç gerçeğin kopyası değil, doğru soruları sorabilen kullanışlı bir soyutlamadır. İyi bir model, hangi ayrıntıyı dışarıda bıraktığını da açıkça söyler. Her katmanın hatası ayrı ayrı test edilebilir olmalıdır.

### 10 · Sahne 2 — Monte Carlo ve Belirsizlik (51.3 sn, 100 kelime)

Simülasyonda bazı şeyler rastgeledir: gürültü örnekleri, hedef manevraları, karıştırıcının tepki süresi, sensör hataları. Tek bir deterministik çalıştırma yanıltıcı olabilir. Monte Carlo yöntemi aynı senaryoyu farklı rastgele tohumlarla binlerce kez koşturur ve sonuçların dağılımına bakar. Ortalama kadar standart sapma, yüzdelik dilimler ve güven aralıkları da raporlanır. Örneğin ortalama tespit menzili kırk kilometre olsa bile, onuncu yüzdelik dilim otuz kilometre olabilir; bu farkı görmek planlamada hayatidir. Yeterli deneme sayısı, istenen güven aralığı genişliğine ve sonucun değişkenliğine bağlıdır. Monte Carlo, belirsizliği gizlemek yerine görünür kılar. Ayrıca duyarlılık analiziyle hangi rastgele girdinin sonucu en çok oynattığı bulunur. Böylece hesaplama bütçesi en kritik belirsizliğe ayrılır.

### 10 · Sahne 3 — Kampanya Düzeyi Analiz (52.7 sn, 104 kelime)

Tek bir karşılaşmanın ötesinde, görev ve kampanya düzeyinde de sorular sorulur: Bir görev gücü kaç sortide hedefine ulaşır? Spektrum kaynakları nasıl paylaşılır? Hangi yatırım en çok etki yaratır? Kampanya simülasyonları, tek tek angajmanları bir zaman çizelgesi üzerinde birleştirir; tedarik, bakım, kayıp ve yeniden konuşlanma gibi etkenleri hesaba katar. Göstergeler sayısaldır ama tek bir sayıya indirgenmemelidir: hayatta kalma, görev başarısı, yan etki ve maliyet birlikte değerlendirilir. Modelin sonucu, varsayımların ve senaryo kurgusunun gölgesini taşır. Bu yüzden kampanya analizinde duyarlılık ve senaryo karşılaştırması zorunludur; tek bir koşunun sonucu asla tek başına kanıt sayılmaz. Ayrıca lojistik ve iletişim darboğazları kampanya sonucunu değiştirebilir. Bu yüzden model dikkatle yorumlanmalıdır.

### 10 · Sahne 4 — Doğrulama, Geçerlik ve Sınırlar (53.9 sn, 107 kelime)

Bir simülasyon ne kadar güzel görünürse görünsün, doğrulanmadan karar vermek için kullanılamaz. Doğrulama, modelin yazılım ve matematiğinin doğru uygulandığını; geçerlik ise modelin gerçek dünyadaki soruyu makul doğrulukla temsil ettiğini kontrol eder. Bunun için birim testleri, korunum kontrolleri, sınır durumları ve mümkün olan yerlerde açık kaynak ölçümlerle karşılaştırma yapılır. Duyarlılık analizi, hangi parametrenin sonucu en çok oynattığını gösterir; Tornado grafiği bu etkiyi büyüklüğe göre sıralar. Modelin hangi durumlarda geçersiz olduğunu yazmak, en az sonuçları yazmak kadar önemlidir. Şimdi bu disiplinleri laboratuvar defterimize bağlayalım. Birim testleri her formülün ve birim dönüşümünün doğruluğunu sürekli denetler. Kod ile dokümantasyon arasındaki tutarsızlık da hata kaynağıdır. Açık kaynak verilerle karşılaştırma, modelin güvenilirliğini artırır.

### Mini Test · Bölüm 10

**S1. Monte Carlo simülasyonunun elektronik harp analizindeki temel amacı nedir?**

A) Tek bir deterministik sonucu daha hızlı hesaplamak
B) Rastgele belirsizliklerin (gürültü, gecikme, manevra) sonuç dağılımına etkisini görmek; ortalama, varyans ve güven aralıklarını değerlendirmek
C) Modeldeki bütün rastgeleliği kaldırmak
D) Gerçek donanım parametrelerini gizli tutmak

*Doğru cevap: B* — Monte Carlo, aynı senaryoyu farklı rastgele çekilişlerle çok kez koşarak sonucun olasılık dağılımını elde eder. Böylece ortalama kadar kötü senaryolar ve belirsizlik aralıkları da görünür olur.

**S2. Duyarlılık analizi (ör. Tornado grafiği) neyi ortaya koyar?**

A) Hangi girdi parametresinin çıktı üzerinde en büyük etkiye sahip olduğunu
B) Hangi sensörün en pahalı olduğunu
C) Radarın çalışma frekansını
D) Karıştırıcının fiziksel ağırlığını

*Doğru cevap: A* — Tornado grafiği her parametreyi belirsizlik aralığında değiştirip sonuçtaki değişimi karşılaştırır. En uzun çubuk en etkili parametreyi gösterir; bu da modelleme ve ölçüm çabasının nereye yoğunlaştırılacağına işaret eder.

## Bölüm 11 — Platformlar ve Sistemler

*Havada, denizde, karada ve uzayda elektronik harp mimarileri; açık kaynak sistem örnekleri.* · **4 sahne · 03:15**

### 11 · Sahne 1 — Havadan EH: Savaş Uçakları ve Destek Uçakları (53.1 sn, 105 kelime)

Elektronik harp havada farklı katmanlarda yaşar. Savaş uçakları kendilerini korumak için radar ikaz alıcısı, karıştırıcı ve chaff ile flare taşır. Özel donanımlı elektronik taarruz uçakları ise daha güçlü karıştırıcılar ve geniş bantlı alıcılarla paketlerin önünü açar. Havadan erken uyarı ve kontrol uçakları geniş bir bölgeyi tarayan radarıyla hava resmini kurar ve komuta kontrol sağlar. Bu platformların hiçbiri tek başına çalışmaz; veri bağlantıları ve ortak spektrum yönetimiyle birbirine bağlanır. Fotoğraflarda gördüğümüz uçaklar, bu görev mimarisinin yalnızca görünen yüzleridir. Görev planlamasında her platformun anten kapsaması ve frekans kullanımı birbirine göre düzenlenir. Veri bağlantıları karıştırılabilir veya kesilebilir; bu yüzden yedeklilik önemlidir. Görev komutanı spektrum resmini bütün olarak görür.

### 11 · Sahne 2 — Denizde EH: Gemiler ve Kıyı (44.2 sn, 98 kelime)

Bir savaş gemisi yüzen bir sensör ve elektronik harp düğümüdür. Direklerdeki ESM antenleri çevredeki yayınları dinlerken, faz dizili radarlar hava ve deniz yüzeyini tarar; chaff ve decoy lançerleri gelen füzeleri şaşırtmak için hazır bekler. Geminin büyük metal yapısı radar kesitini artırır; bu yüzden gemilerde soğurucu malzeme, şekillendirme ve yayın yönetimi birlikte kullanılır. Kıyı istasyonları ise denizden gelen düşük uçan hedefleri erken görmek için ufuk ötesi ve kıyı radar ağlarından yararlanır. Deniz ortamında çok yollu yansıma ve yüzey yankıları, kara ortamına göre daha karmaşık bir elektromanyetik manzara oluşturur. Bu nedenle denizde yanlış alarm oranını düşürmek ayrı bir mühendislik başlığıdır.

### 11 · Sahne 3 — Karada EH: Seyyar ve Sabit Sistemler (47.2 sn, 101 kelime)

Karada elektronik harp, sabit radarlar, seyyar karıştırıcılar ve pasif dinleme istasyonları arasında bir ağ olarak kurulur. Yüksek bir tepenin üzerindeki radar ufuk çizgisini genişletir; seyyar bir ESM aracı ise sessizce dinleyerek yayınların haritasını çıkarır. Karıştırma için yüksek güç ve büyük antenler gerekebilir; bu da araç boyutunu ve ısı yönetimini sınırlar. Dağınık, ağ bağlantılı sensörler tek bir güçlü sisteme göre daha dayanıklıdır, çünkü bir düğüm kaybedilse bile resmin bir kısmı ayakta kalır. Ancak koordinasyon ve zaman senkronizasyonu giderek daha kritik hale gelir. Ağın gecikmesi ve veri bağının güvenilirliği, karar kalitesini doğrudan etkiler. Seyyar sistemler hızla konuşlanabilir ama güç ve anten boyutu sınırlıdır.

### 11 · Sahne 4 — Uzaydan EH: Uydular ve GNSS (51.5 sn, 106 kelime)

Uzay, elektronik harp için geniş bir görüş alanı sunar. Uydular geniş bölgeleri kapsayan haberleşme, seyrüsefer ve istihbarat hizmetleri sağlar; öte yandan uzaydan yapılan dinleme ve yayın da spektrum mücadelesinin parçasıdır. Sivil hayatta en çok hissedilen konu uydu seyrüsefer sistemleridir. GNSS sinyalleri dünya yüzeyine çok zayıf ulaşır ve bu yüzden karıştırmaya veya sahte sinyalle aldatmaya karşı hassastır. Havacılık, denizcilik, elektrik şebekeleri ve bankalar zamanı bu sinyallerden alır. Bu yüzden modern tartışma yalnızca askeri değil, sivil dayanıklılık ve yedek konumlandırma sistemleri etrafında da döner. Alıcı tarafında anten tasarımı, çoklu frekans ve bütünlük denetimi korumanın parçalarıdır. Uzay hava sahası da uluslararası koordinasyon gerektirir. Spektrum paylaşımı burada da temel sorudur.

### Mini Test · Bölüm 11

**S1. Havadan erken uyarı ve kontrol (AEW&C) uçaklarının elektronik harp ekosistemindeki temel rolü nedir?**

A) Geniş alanı tarayan güçlü radarı ve veri bağlantılarıyla hava resmini kurup komuta kontrol sağlamak
B) Yalnızca kendi kendini koruyacak kadar küçük bir karıştırıcı taşımak
C) Uydular arasında lazer haberleşmesi kurmak
D) Sivil hava trafiğini yönetmek için GNSS sinyali yaymak

*Doğru cevap: A* — AEW&C uçakları yüksekten geniş bir alanı tarayan radar, geniş bantlı pasif sensörler ve güçlü veri bağlarıyla hava resmini oluşturur; paketlere erken uyarı ve komuta kontrol sağlar.

**S2. Sivil GNSS sinyalleri neden karıştırmaya ve aldatmaya karşı özellikle hassastır?**

A) Uydular çok yüksek güçle yayın yaptığı için alıcılar doyuma girer
B) Sinyaller yeryüzüne çok zayıf ulaşır (alıcı gürültü tabanına yakın), bu yüzden düşük güçlü yerel girişim bile alıcıyı etkileyebilir
C) GNSS sinyalleri yalnızca gece yayınlanır
D) Alıcılar hiçbir zaman birden fazla uydu göremez

*Doğru cevap: B* — Uydudan gelen güç, uzun mesafe ve sınırlı uydu gücü nedeniyle yeryüzünde çok düşük seviyededir. Bu nedenle görece düşük güçlü bir yerel karıştırıcı bile alıcının kilitlenmesini engelleyebilir; sahte sinyal (spoofing) da benzer zayıflık nedeniyle mümkündür.

## Bölüm 12 — Hukuk, Etik ve Gelecek

*Uluslararası hukuk çerçevesi, sorumlu mühendislik, otonomi ve spektrumu korumaya dair kapanış.* · **4 sahne · 03:34**

### 12 · Sahne 1 — Hukuki Çerçeve: Hava, Deniz, Uzay ve Spektrum (53.3 sn, 104 kelime)

Elektromanyetik spektrum fiziksel bir kaynak olduğu kadar hukuki bir alandır. Uluslararası hukukta kuvvet kullanma yasağı, çatışma hukukunun ayırt etme, orantılılık ve önlem ilkeleri elektronik harp eylemlerini de kapsar. Radyo spektrumunun kullanımı ise Uluslararası Telekomünikasyon Birliği'nin radyo düzenlemeleriyle çerçevelenir; zararlı girişim yasaklanmıştır. Sivil havacılık, denizcilik ve acil iletişim gibi hizmetlerin korunması özel önem taşır. Barış zamanında GPS karıştırıcısı kullanmak birçok ülkede açıkça suçtur. Uzayda ise dış uzay antlaşması gibi metinler askeri kullanımı sınırlayan ilkeler içerir. Bu ders hukuki tavsiye değildir; yalnızca kavramsal bir çerçeve sunar. Ulusal mevzuat da spektrum kullanımını ve girişim yaptırımlarını ayrıca düzenler. Bu düzenlemeler barış zamanı ile çatışma hukuku arasında köprü kurar.

### 12 · Sahne 2 — Etik, Sorumluluk ve Farkındalık (51.6 sn, 105 kelime)

Elektronik harp çift kullanımlı bir teknolojidir: aynı anten ve alıcı hem eğitim hem de saldırı için kullanılabilir. Bu yüzden sorumluluk yalnızca mühendislikte değil, kullanım bağlamındadır. Yanlış hedeflenmiş bir karıştırma hastane çağrılarını, uçak seyrüseferini veya acil yardım iletişimini kesebilir. Açık kaynaklı öğrenme, simülasyon ve savunma araştırması değerlidir; ancak gerçek sistem parametreleri, operasyonel tarifler ve tehdit kütüphaneleri bu dersin kapsamı dışındadır. Bu sınır, hem etik hem de hukuki bir tercihtir. Spektrumu korumak, onu kimin ne zaman kullanacağını düşünmekle başlar. Mühendislik öğrencisi için doğru soru, bu bilgiyi nasıl sorumlu ve savunmacı bir bağlamda kullanacağıdır. Açık kaynak toplulukları güvenlik araştırmasını ve eğitimi destekleyebilir. Ancak paylaşılan bilginin sınırı sorumlulukla çizilir.

### 12 · Sahne 3 — Otonomi ve Bilişsel EH (53.8 sn, 103 kelime)

Geleceğin elektronik harbi daha hızlı ve daha bağlantılı görünüyor. Yazılım tanımlı radyolar ve hızlı dijital işlemciler, aynı donanım üzerinde farklı dalga biçimlerini çalıştırabilir. Bilişsel sistemler, ortamı gözleyip karıştırma stratejisini gerçek zamanlı güncellemeyi hedefler. Ancak otonomi beraberinde doğrulama, şeffaflık ve hesap verebilirlik sorularını getirir. Bir algoritmanın neden o kararı verdiğini açıklayamıyorsak, sonuçlarından kim sorumludur? Bu yüzden insan gözetimi, test edilebilirlik ve güvenli geri çekilme mekanizmaları tasarımın parçası olmalıdır. Ayrıca otonom sistemlerin test ortamları gerçekçi ama güvenli olmalı; dağılım dışı durumlarda sisteme güvenmek yerine belirsizliği bildirmesi beklenmelidir. Teknoloji hızlanırken mühendislik etiği de onunla birlikte evrilmek zorundadır. İnsan denetimi, sistemin sınırlarını bilen bir operatörle anlam kazanır.

### 12 · Sahne 4 — Gelecek ve Kapanış: Spektrumu Korumak (55.4 sn, 107 kelime)

Bu yolculukta spektrumun nasıl kullanıldığını ve korunduğunu gördük. Chain Home'un direklerinden bugünün sayısal radyolarına, karıştırma denkleminden TDOA konumlandırmaya, chaff bulutlarından adaptif hüzmelemeye kadar gelen fikirlerin çoğu hâlâ aynı temel sorulara yanıt arıyor: Enerjiyi nasıl verimli kullanırım? Bilgiyi gürültüden nasıl ayırırım? Karşı tarafın ne bildiğini nasıl kısıtlarım? Spektrum paylaşılan bir kaynaktır; onu korumak için teknik bilgi, hukuki çerçeve ve etik sorumluluk birlikte gerekir. Laboratuvarlarda denklemleri kurcalayın, ama sınırları unutmayın: burada öğrendikleriniz yalnızca eğitim ve farkındalık içindir. Bir sonraki adım, gözlem yeteneğinizi merak ve sorumlulukla birleştirmektir. Belki bir gün bu denklemleri savunma, seyrüsefer bütünlüğü veya spektrum paylaşımı için kullanacaksınız. Hangi yönde ilerlerseniz ilerleyin, merakınızı ve etik sınırlarınızı birlikte taşıyın.

### Mini Test · Bölüm 12

**S1. Barış zamanında sivil GNSS sinyallerini karıştırmak neden hem hukuki hem de toplumsal açıdan ciddi bir sorundur?**

A) GNSS sinyalleri kimse tarafından kullanılmadığı için
B) Zararlı girişim genellikle yasaklanmıştır; havacılık, denizcilik, elektrik şebekeleri ve acil hizmetler konum ve zaman bilgisini kaybedebilir
C) Karıştırma yalnızca uzayda etkili olduğu için
D) Uydu sinyalleri şifreli olduğu için hiç etkilenmez

*Doğru cevap: B* — Uluslararası telekomünikasyon düzenlemeleri ve ulusal mevzuat zararlı girişimi yasaklar. GNSS; seyrüsefer, zamanlama ve acil hizmetlerin omurgası olduğundan sivil karıştırma ciddi güvenlik ve yasal sonuçlar doğurur.

**S2. Bilişsel/otonom elektronik harp sistemlerinde insan denetiminin sürdürülmesi neden önemlidir?**

A) İnsanlar sistemlerden daha hızlı işlem yaptığı için
B) Hesap verebilirlik, açıklanabilirlik ve yanlış sınıflandırma/karar risklerinin sınırlanması için
C) Otonom sistemler hiçbir zaman sensör verisi okuyamadığı için
D) Yalnızca maliyeti artırmak için

*Doğru cevap: B* — Otonom sistemler hızlı karar verebilir ama dağılım dışı durumlarda hata yapabilir. İnsan denetimi; yetki sınırları, açıklanabilirlik, test/doğrulama ve hesap verebilirlik sağlar.

---

**Toplam ses süresi:** 44:26 (2666.6 sn)
