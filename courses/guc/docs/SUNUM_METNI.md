# Sıfırdan Güce — Sunum Metni

> **Anahtardan Şebekeye · Güç Elektroniği** — 13 bölüm, 54 sahne, 26 açıklamalı mini test sorusu.
> Bu dosya `src/data/chapters/*.js` içindeki anlatım metinleri ve `public/audio/manifest.json` sürelerinden otomatik üretilmiştir. Seslendirme: `yazgi-tts-1`, `male-01` (Türkçe nöral ses); altyazılar kelime bazlı zaman damgalıdır.

**Toplam:** 13 bölüm · 54 sahne · 45:52 seslendirme (2752.2 sn) · ~5.639 kelime anlatım · 26 soru.

## Bölüm 00 — Güç Elektroniğine Giriş

*Bir MOSFET’in anahtarlamasından şebekeye bağlı invertere: elektriği biçimlendiren yarı iletken sanatı.*

**Süre:** 3 sahne · 02:35 · **Laboratuvar:** —

### CH00-S1 · Neden Anahtarlamalı? (00:49)

Bir güç kaynağının işi basittir: yüksek gerilimi düşürmek ya da yükseltmek. Peki bunu neden bir dirençle değil de anahtarla yaparız? Lineer bir regülatörde transistör, ayarlı bir direnç gibi davranır. Örneğin on iki voltu beş volta düşürürken üç amper çekelim: transistörün üzerinde yedi volt kalır ve yirmi bir watt ısıya dönüşür; verim yalnızca yüzde kırk iki civarındadır. Oysa anahtarlamalı dönüştürücü, MOSFET’i ya tamamen kapatır ya da tamamen açar. Açıkken gerilim düşer, kapalıyken akım kesilir; kayıp her iki durumda da küçüktür. Enerjiyi kısa sürelerle endüktörde ve kondansatörde depolayıp yüke aktarırız. Böylece verim yüzde doksanlara çıkar; boyut ve ısı ciddi biçimde azalır. Isı yönetimi de bu yüzden anahtarlamalı tasarımın doğal parçasıdır.

### CH00-S2 · Güç Dönüşümünün Haritası (00:51)

Güç elektroniği dört temel dönüşümü yönetir. DC’den DC’ye: telefon şarjındaki buck dönüştürücü ya da elektrikli araçtaki yüksek gerilim dönüştürücüsü. DC’den AC’ye: güneş panellerini şebekeye bağlayan inverter, bataryalı bir evin şebeke beslemesi ya da asenkron motoru süren değişken frekanslı sürücü. AC’den DC’ye: prizden gelen şebeke gerilimini düzelten doğrultucu ve güç faktörü düzeltici. AC’den AC’ye: gerilimi ve frekansı yeniden kuran matris dönüştürücü ya da AC kıyıcı. Bu dönüşümlerin ölçeği mikrowattlardan gigawattlara uzanır. Arka planda hep aynı fikir vardır: enerjiyi yarı iletken anahtarlarla dilimleyip manyetik ve kapasitif elemanlarda depolayarak istenen biçime sokmak. Ölçek ne olursa olsun anahtar, enerji deposu, kontrol ve koruma dörtlüsü değişmez.

### CH00-S3 · Dört Yapı Taşı (00:54)

Her güç elektroniği devri dört yapı taşının dansıdır. Birincisi anahtar: MOSFET, IGBT ya da SiC ve GaN gibi yarı iletkenler; görevleri ya çok düşük dirençle iletmek ya da yüksek gerilimi bloke etmektir. İkincisi enerji deposu: endüktör, transformatör ve kondansatör; akımı ve gerilimi istenen biçimde şekillendirir. Üçüncüsü kontrol: PWM üreten bir denetleyici, sensörlerden gelen ölçümlerle geri besleme yapar ve döngüyü kararlı tutar. Dördüncüsü koruma ve termal tasarım: aşırı akım, aşırı gerilim ve ısı yönetimi olmadan hiçbir devre güvenilir değildir. Bu dörtlü, bir cep telefonu şarjından ülke şebekesine kadar her ölçekte tekrarlanır. Şimdi anahtardan başlayıp şebekeye doğru ilerliyoruz. Bu dersin her bölümü bu dörtlünün bir yüzünü derinleştirir.

### Mini Test — Bölüm 00

**S1.** 12 V girişten 5 V çıkışa 3 A sağlayan lineer bir regülatörün yaklaşık verimi nedir?

- A) Yaklaşık %42; transistör üzerinde 7 V × 3 A = 21 W ısı oluşur.
- B) Yaklaşık %90; lineer regülatörler anahtarlamalı devrelerden daha verimlidir.
- C) Yaklaşık %100; yalnızca çıkış gücü önemlidir.
- D) Yaklaşık %25; giriş gücünün dörtte biri yüke gider.

> **Doğru yanıt:** A — Çıkış gücü 5 V × 3 A = 15 W, giriş gücü 12 V × 3 A = 36 W’dır. Kayıp 7 V × 3 A = 21 W, verim 15 / 36 ≈ %41,7 olur. Anahtarlamalı bir buck dönüştürücü aynı işi tipik olarak %90 civarında verimle yapar.

**S2.** Bir güneş panelinin DC çıkışını 50 Hz şebekeye uyumlu AC’ye çeviren devre hangi güç dönüşümünü yapar?

- A) AC → DC doğrultma
- B) DC → DC dönüştürme
- C) DC → AC evirici (inverter)
- D) AC → AC frekans dönüştürme

> **Doğru yanıt:** C — DC → AC dönüşümüne evirici, yaygın adıyla inverter denir. Şebekeye bağlı bir PV inverter, panelin DC gerilimini sinüsoidal AC akıma çevirir ve şebekeyle senkronize eder.

## Bölüm 01 — Yarı İletken Anahtarlar

*Diyottan SiC MOSFET’e: ideal anahtarın, iletim ve anahtarlama kayıplarının fiziği.*

**Süre:** 5 sahne · 03:58 · **Laboratuvar:** var

### CH01-S1 · İdeal Anahtar ve Diyot (00:50)

Bir anahtarın iki durumu vardır: ya açıktır ve üzerinden akım geçmez, ya kapalıdır ve uçları arasında gerilim kalmaz. İdeal anahtarda kayıp sıfırdır; gerçek yarı iletken anahtarda ise iletimde direnç ya da doyma gerilimi, geçişte ise sınırlı akım ve gerilim aynı andadır. Diyot bu ailenin en basit üyesidir: akımı tek yöne geçirir, ters yönde bloke eder. İleri yönde yaklaşık sıfır virgül yedi voltluk bir gerilim düşürür; ters dönüşte azınlık taşıyıcıları boşalırken kısa süre ters akım akıtır. Buna ters toparlanma yükü denir. Serbest dolaşım diyodu, endüktör akımına anahtar kapalıyken bir yol açar; köprü doğrultucularda dört diyot birlikte çalışır. Bu yüzden diyot seçimi yalnızca akıma değil, anahtarlama hızına da bağlıdır.

### CH01-S2 · MOSFET: Kanaldan Akıma (00:47)

MOSFET, gerilimle sürülen tek kutuplu bir anahtardır. Kapı ile kaynak arasına eşik geriliminin üzerinde bir gerilim uyguladığınızda kanal açılır ve akım, iletim direnci kadar az gerilim düşümüyle akar. Bu direnç sıcaklıkla artar; tipik olarak her on santigrat derecede yüzde altı ile yedi yükselir. Örneğin beş miliohm dirençli bir MOSFET’ten yirmi amper geçerse iletim kaybı iki watt olur. Kapı gerilimi yükselirken geri besleme kapasitesi nedeniyle Miller platosu görülür. Giriş kapasitesi, çıkış kapasitesi ve toplam kapı yükü, sürme akımını ve anahtarlama hızını belirler. Yüz voltun altındaki uygulamalarda MOSFET rakipsizdir. Kanal direnci ile kapasite arasındaki denge, çip tasarımının temel ödünleşimidir.

### CH01-S3 · IGBT ve Tristör (00:45)

Gerilim ve akım büyüdükçe MOSFET’in dirençli kanalı pahalılaşır. IGBT, girişte bir MOSFET yapısıyla çıkışta bipolar bir transistörü birleştirir: kapı gerilimiyle kolayca sürülür, iletimde ise bipolar taşıyıcı yoğunluğu sayesinde yüzlerce amper yüksek gerilimde taşınır. Bedeli, doyma gerilimi ve kapanırken sönen kuyruk akımıdır; bu yüzden IGBT’ler birkaç kilohertzden yirmi kilohertze kadar verimlidir. Tristör ise dört katmanlı bir kilittir: kapı darbesiyle iletmeye başlar, akım sıfıra inene kadar açık kalır. Şebeke komütasyonlu HVDC vanaları ve büyük endüksiyon fırınları hâlâ tristörle çalışır. Tristörün avantajı, çok yüksek gerilim ve akımda düşük iletim kaybıdır.

### CH01-S4 · SiC ve GaN: Geniş Bant Aralığı (00:50)

Silisyumun bant aralığı yaklaşık bir virgül on iki elektronvolttur. Silisyum karbürde bu değer üç virgül iki altı, galyum nitrürde üç virgül dört elektronvolttur. Geniş bant aralığı, malzemenin on kat daha yüksek elektrik alanına dayanmasını sağlar; aynı gerilim için sürüklenme bölgesi on kat incelir, direnç ve kapasite düşer. SiC MOSFET’ler bin iki yüz ila bin yedi yüz volt sınıfında elektrikli araç çekiş inverterlerinde ve şarj istasyonlarında kullanılır. GaN HEMT’ler ise altı yüz elli voltun altında, megahertz mertebesinde anahtarlama frekansıyla veri merkezi güç kaynaklarında ve adaptörlerde öne çıkar. Zorluklar: kapı sürme hassasiyeti, hızlı kenarların doğurduğu EMI ve maliyettir. Malzeme kazancı, doğru sürücü ve yerleşimle birleşmeden sisteme yansımaz.

### CH01-S5 · Sürme, Ölü Zaman ve Koruma (00:46)

Bir güç anahtarı ancak doğru sürülürse vaat ettiğini verir. Kapı sürücüsü, MOSFET’in kapı yükünü kısa sürede şarj edecek akımı sağlar; örneğin altmış nanokülomluk bir kapı yükünü elli nanosaniyede yüklemek için bir amperin üzerinde tepe akım gerekir. Şebekeden yalıtılmış devrelerde sürücü galvanik yalıtım da sağlar. Yarım köprü kolunda iki anahtarın aynı anda iletime geçmesi kısa devre demektir; buna shoot-through denir ve ölü zaman eklenerek önlenir. Aşırı akımda ise desatrasyon algılaması anahtarı mikrosaniyeler içinde kapatır. Yavaş kapı direnci kayıpları, hızlı kapı direnci ise gerilim salınımlarını artırır. Sürücü tasarımı bir denge sanatıdır. Koruma ve sürme birlikte tasarlandığında anahtarın ömrü uzar.

### Mini Test — Bölüm 01

**S1.** İletim direnci 4 mΩ olan bir MOSFET’ten sürekli 25 A akıyor. Yaklaşık iletim kaybı ne kadardır?

- A) 0,1 W
- B) 2,5 W
- C) 25 W
- D) 100 W

> **Doğru yanıt:** B — İletimde anahtar yaklaşık bir direnç gibi davranır: P = I² · R_DS(on) = 25² × 0,004 = 625 × 0,004 = 2,5 W. Bu kayıp anahtarın sıcaklığını yükseltir; R_DS(on) sıcaklıkla arttığı için gerçek kayıp daha da büyüyebilir.

**S2.** 1200 V, 400 A’lık bir traksiyon inverterinde SiC MOSFET yerine IGBT kullanmanın tipik sonucu nedir?

- A) Aynı akımda daha yüksek doyma gerilimi ve kuyruk akımı nedeniyle daha yüksek iletim ve anahtarlama kaybı
- B) Daha düşük gerilim düşümü ve sınırsız anahtarlama frekansı
- C) Kapı sürücüsüne hiç ihtiyaç kalmaması
- D) Anahtarın çift kutuplu olması nedeniyle akımın kendiliğinden kesilmesi

> **Doğru yanıt:** A — IGBT, yüksek gerilimde bipolar iletim sayesinde makul bir doyma gerilimine sahiptir; ancak V_CE(sat) sıfır değildir, kapanırken kuyruk akımı akıtır ve anahtarlama hızı SiC MOSFET’e göre sınırlıdır. Bu yüzden IGBT tipik olarak birkaç ila yirmi kilohertz bandında tercih edilir.

## Bölüm 02 — Doğrultucular ve Güç Faktörü

*Diyottan PFC’ye: şebeke gerilimini DC bara çevirirken güç faktörünü ve harmonikleri evcilleştirmek.*

**Süre:** 4 sahne · 03:23 · **Laboratuvar:** —

### CH02-S1 · Yarım Dalga ve Tam Dalga (00:51)

Şebeke gerilimi sinüzoidaldir; yük ise çoğu zaman DC ister. İlk adım doğrultmadır. Tek diyotlu yarım dalga doğrultucu, sinyalin yalnızca pozitif yarısını geçirir; ortalama çıkış, tepe geriliminin yaklaşık yüzde otuz ikisine, yani pi bölü ikiye eşittir. İki diyotlu orta uçlu ve dört diyotlu köprü devreleri ise her iki yarıyı da yüke aktarır; ortalama çıkış tepe geriliminin iki bölü pi katı, yaklaşık yüzde altmış üç virgül yedisidir. 230 voltluk şebekenin tepe değeri 325 volttur; tam dalga ortalaması yaklaşık 207 volt eder. Dalgalanma frekansı yarım dalgada 50, tam dalgada 100 hertze çıkar. Köprüde daima iki diyot iletimdedir; doğrultulan gerilim doğru yönlüdür. Bu yüzden doğrultucu seçimi yalnızca gerilime değil, dalgalanma frekansına da bakar.

### CH02-S2 · Köprü Doğrultucu ve Kapasitör Filtresi (00:51)

Doğrultucunun ardından büyük bir bara kondansatörü gelir. Kondansatör, tepe gerilime yakın bir DC tutar; yalnızca şebeke anlık gerilimi kondansatörü aştığında diyotlar kısa bir süre iletime girer. Bu yüzden şebekeden çekilen akım dar, yüksek tepeli darbelerden oluşur; tepe akım faktörü yükselir. Dalgalanma gerilimi, yük akımının frekans ile kapasite çarpımına bölümüyle yaklaşık olarak bulunur. Örneğin 100 hertz dalgalanma frekansında 1,7 amper yük akımı ve 470 mikrofarad kondansatörle tepe-tepe dalgalanma yaklaşık 36 volt, yani 300 voltun yüzde on ikisi kadar olur. Açılışta boş kondansatör neredeyse kısa devre gibidir; ani akımı sınırlamak için NTC termistör veya röleli ön direnç kullanılır. Kondansatör seçimi, dalgalanma, tepe akım ve ömür arasında bir dengedir.

### CH02-S3 · Güç Faktörü ve Harmonik Bozulma (00:50)

Şebekeden çekilen akım sinüzoidal ve gerilimle aynı fazdaysa güç faktörü birdir. Kapasitörlü doğrultucuda ise akım kısa darbeler halinde aktığı için hem gerilimle faz kayması hem de ciddi harmonik bozulma vardır. Güç faktörü, aktif gücün görünen güce oranıdır; dalga şekli bozulduğunda akımın toplam harmonik bozulması yükselir ve aynı aktif güç için daha büyük akım çekilir. Örneğin 500 watlık bir yük, sıfır virgül altmış güç faktörüyle 833 voltamper görünür güç ister; 230 voltta akım 3,6 ampere çıkar. Güç faktörü bir olan aynı yükte akım 2,2 amperdir. Fazladan akım kablolarda ve transformatörde ek kayıp, gerilim düşümü ve harmonik kirlilik demektir. Harmonik akımlar ayrıca nötr iletkeni ve transformatörü gereksiz yere ısıtır.

### CH02-S4 · Aktif PFC: Akımı Şebekeye Benzetmek (00:51)

Pasif çözümler büyük endüktörlerle harmonikleri bir miktar yumuşatır, ama modern standartlar daha fazlasını ister. Aktif güç faktörü düzeltici, köprüden çıkan doğrultulmuş sinüsü bir boost dönüştürücüyle yükseltirken akımı gerilimle aynı şekle zorlar. Denetleyici, 400 voltluk DC bara gerilimini referansla karşılaştırır; hata yükseltecinin çıkışı, doğrultulmuş şebeke geriliminin dalga şekliyle çarpılarak akım referansı üretilir. Böylece şebeke akımı sinüsü taklit eder; güç faktörü yüzde 99’un üzerine, akım bozulması yüzde 5’in altına iner. Sürekli iletim, kritik iletim ve interleaved topolojiler vardır; SiC tabanlı köprüsüz totem direği PFC yüksek verim için tercih edilir. PFC, şebeke kalitesini yükseltirken dönüştürücüye bir kontrol döngüsü daha ekler.

### Mini Test — Bölüm 02

**S1.** 230 V efektif (RMS) sinüzoidal şebekeyi besleyen ideal bir tam dalga köprü doğrultucunun ortalama çıkış gerilimi yaklaşık kaç volttur?

- A) ≈ 103 V (V_m / π)
- B) ≈ 207 V (2·V_m / π)
- C) ≈ 230 V (V_rms)
- D) ≈ 325 V (V_m)

> **Doğru yanıt:** B — Tepe gerilim V_m = 230 × √2 ≈ 325 V’tur. Tam dalga doğrultmanın ortalaması 2·V_m/π = 2 × 325 / 3,1416 ≈ 207 V olur. 103 V yarım dalga ortalamasıdır; 325 V ise kapasitörlü durumda ulaşılan tepe değerdir.

**S2.** 500 W aktif güç çeken bir yükün güç faktörü 0,6 ise şebekeden çekilen görünür güç ve 230 V’taki akım ne kadardır?

- A) S = 300 VA, I ≈ 1,3 A
- B) S = 500 VA, I ≈ 2,2 A
- C) S ≈ 833 VA, I ≈ 3,6 A
- D) S ≈ 1500 VA, I ≈ 6,5 A

> **Doğru yanıt:** C — Görünür güç S = P / PF = 500 / 0,6 ≈ 833 VA’dır. Akım I = S / V = 833 / 230 ≈ 3,6 A olur. Güç faktörü 1 olsaydı akım 500 / 230 ≈ 2,2 A kalırdı; aradaki fark kayıp ve harmonik kirlilik olarak sisteme yüklenir.

## Bölüm 03 — Buck, Boost, Buck-Boost

*Endüktörün volt-saniye dengesi üzerine kurulu üç temel dönüştürücü.*

**Süre:** 5 sahne · 04:03 · **Laboratuvar:** var

### CH03-S1 · Buck: Volt-Saniye Dengesi (00:48)

Buck dönüştürücü, giriş gerilimini endüktör ve kondansatörle daha düşük bir DC seviyeye indirir. Anahtar iletimdeyken endüktörün sol ucu girişe, sağ ucu çıkışa bağlanır; endüktör üzerinde giriş eksi çıkış kadar gerilim kalır ve akım doğrusal yükselir. Anahtar kesildiğinde serbest dönen diyot sağ ucu toprağa çeker; endüktör eksi çıkış gerilimiyle boşalır ve akım doğrusal düşer. Kararlı durumda endüktörün bir periyottaki net volt-saniyesi sıfır olmalıdır. Bu denge, çıkış geriliminin girişin görev oranı katı olduğunu verir: görev oranı yüzde yirmi beşse çıkış, girişin dörtte biridir. Akım dalgalanması, giriş eksi çıkış gerilimi çarpı iletim süresinin endüktansa bölümüyle bulunur. Bu oran yalnızca sürekli iletimde ve ideal elemanlarla tam olarak geçerlidir.

### CH03-S2 · Boost: Gerilimi Yukarı Çekmek (00:51)

Boost dönüştürücü aynı elemanları kullanır ama farklı bir sırayla: endüktör girişe seri, anahtar endüktörün çıkışını toprağa, diyot ise çıkışa bağlanır. Anahtar iletimdeyken endüktör giriş gerilimiyle şarj olur; diyot kapalıdır ve yükü yalnızca çıkış kondansatörü besler. Anahtar kesildiğinde endüktör akımı diyot üzerinden çıkışa akar ve giriş gerilimi ile kendi gerilimini üst üste bindirerek çıkışı yükseltir. Volt-saniye dengesi, çıkış geriliminin giriş bölü bir eksi görev oranı olduğunu gösterir. Örneğin 12 voltu 48 volta çıkarmak için görev oranı yüzde 75’tir. Giriş akımı süreklidir; çıkış diyot akımı kesintilidir. Ayrıca sağ yarı düzlemde bir sıfır, geri besleme kontrolünü zorlaştırır. Bu yüzden yüksek çıkış gerilimi isteyen boost tasarımlarında görev oranı 0,9’un altında tutulur.

### CH03-S3 · Buck-Boost ve Dört Dönüşüm Oranı (00:48)

Buck-boost dönüştürücüde endüktör, anahtar iletimdeyken enerji biriktirir; anahtar kesildiğinde bu enerji diyot üzerinden yüke boşalır. Çıkış geriliminin işareti girişin tersidir; büyüklüğü giriş çarpı görev oranı bölü bir eksi görev oranıdır. Görev oranı yarım olduğunda çıkış büyüklüğü girişe eşit olur; yarımdan küçükse gerilim düşer, büyükse yükselir. Bu yüzden buck-boost hem düşürüp hem yükseltebilir; bedeli ters polarite ve kesintili çıkış akımıdır. Aynı ailede Cuk dönüştürücü kondansatörle enerji aktarır ve giriş-çıkış akımını sürekli tutar; SEPIC ve Zeta ise pozitif çıkışla çalışır. Dönüşüm oranı eğrilerini karşılaştırmak topoloji seçiminin ilk adımıdır. Ters polarite gerektirmeyen uygulamalarda SEPIC ya da iki aşamalı çözümler tercih edilir.

### CH03-S4 · CCM, DCM ve Sınır (00:47)

Endüktör akımı hiç sıfıra düşmüyorsa dönüştürücü sürekli iletim modunda, kısaca CCM’de çalışır. Yük hafifledikçe ortalama akım düşer ve akım dalgalanması sıfır çizgisine değdiğinde sınıra ulaşılır; altında kesintili iletim modu, yani DCM başlar. Buck için sınır endüktansı, bir eksi görev oranı çarp yük direnci bölü iki çarp frekanstır. Örneğin 24 volttan 12 volta, 6 ohm yükle, 100 kilohertzde çalışan bir buck için sınır endüktans 15 mikrohenridir. Bunun altında çıkış gerilimi görev oranından bağımsız olarak yükselir; kazanç değişir ve kontrol daha zorlaşır. Tasarımda genellikle nominal yükün biraz altında CCM’de kalmayı hedefleriz. Hafif yük verimi ve dinamik yanıt, iletim moduyla yakından ilişkilidir.

### CH03-S5 · Senkron Doğrultma ve Pratik Kayıplar (00:48)

Klasik buck devresinde anahtar kesilirken akımı diyot taşır; diyodun ileri gerilim düşümü, düşük çıkış gerilimlerinde verimin en büyük düşmanıdır. Örneğin 5 voltluk çıkışta 0,4 voltluk bir diyot düşümü tek başına yüzde sekiz kayıp demektir. Senkron buck, diyodun yerine kanalı düşük dirençli başka bir MOSFET koyar; akım, direnci birkaç miliohm olan kanaldan akar. Böylece 5 volt 3 amperlik bir çıkışta diyot kaybı yerine yalnızca onlarca miliwatt harcanır. İki anahtarın kısa süreliğine birlikte iletime geçmesini engellemek için ölü zaman bırakılır; bu aralıkta gövde diyodu iletime girer. Hafif yükte darbe atlama ve diyot benzetimi kayıpları azaltır. Doğru ölü zaman seçimi, senkron buck’ın verimini doğrudan etkiler.

### Mini Test — Bölüm 03

**S1.** 48 V girişten 12 V çıkış üreten, 200 kHz’de çalışan ve 10 µH endüktör kullanan CCM buck dönüştürücüde tepe-tepe endüktör akım dalgalanması ne kadardır?

- A) 1,5 A
- B) 3,0 A
- C) 4,5 A
- D) 9,0 A

> **Doğru yanıt:** C — Görev oranı D = V_out / V_in = 12 / 48 = 0,25’tir. ΔI_L = (V_in − V_out)·D / (L·f) = (48 − 12) × 0,25 / (10×10⁻⁶ × 200×10³) = 9 / 2 = 4,5 A olur.

**S2.** 12 V girişten 36 V çıkışa 2 A sağlayan ideal CCM boost dönüştürücünün görev oranı ve ortalama giriş (endüktör) akımı nedir?

- A) D = 0,333; I_L = 2 A
- B) D = 0,667; I_L = 6 A
- C) D = 0,667; I_L = 2 A
- D) D = 0,750; I_L = 8 A

> **Doğru yanıt:** B — Boost’ta V_out = V_in / (1 − D) → D = 1 − 12/36 = 0,667. Güç dengesinden V_in·I_L = V_out·I_out → I_L = (36 × 2) / 12 = 6 A. Çıkış akımı kesintili olsa da giriş endüktör akımı süreklidir.

## Bölüm 04 — İzoleli Topolojiler

*Galvanik ayrım ve güvenlik: flyback’tan LLC rezonansa, transformatörün gücü.*

**Süre:** 4 sahne · 03:29 · **Laboratuvar:** —

### CH04-S1 · Neden İzolasyon? Flyback Dönüştürücü (00:52)

Güç kaynaklarının çoğunda çıkışın şebekeden galvanik olarak yalıtılması gerekir: hem kullanıcı güvenliği hem de toprak döngülerini kırmak için. Flyback dönüştürücü bunu tek bir transformatörle başarır. Transformatör burada aslında bir kuplaj endüktörü gibi çalışır: anahtar iletimdeyken enerji manyetik çekirdekte birikir, ikincil diyot kapalıdır. Anahtar kesildiğinde gerilim ters döner, diyot iletime girer ve enerji yüke ve çıkış kondansatörüne boşalır. Çıkış gerilimi, giriş çarpı sarım oranı çarpı görev oranı bölü bir eksi görev oranıdır. Kaçak endüktansın doğurduğu sıçramayı RCD kenetleme veya aktif kenetleme söndürür. Flyback, yüz elli watın altındaki adaptörlerin ve yardımcı güç kaynaklarının favorisidir. Flyback’in sadeliği, düşük maliyetli izole güç kaynaklarında onu hâlâ vazgeçilmez kılar.

### CH04-S2 · Forward, Push-Pull ve Köprü Topolojileri (00:51)

Flyback enerjiyi çekirdekte depolarken, forward dönüştürücü gücü doğrudan iletim süresince ikincile aktarır. Transformatörün birincil sargısını her periyotta sıfırlamak gerekir; yoksa çekirdek doygunluğa sürüklenir. Sıfırlama sargısı, aktif kenetleme veya rezonans sıfırlama bunun için kullanılır; çıkışta ise LC filtre bulunur. Push-pull topolojide ortası uçlu birincil sargıyı iki anahtar sırayla sürer; iki koldaki volt-saniyelerin dengeli olması şarttır, aksi halde akı kayması olur. Yarım köprüde iki anahtar ve iki bölücü kondansatör vardır; birincil yalnızca yarım giriş gerilimini görür. Tam köprü dört anahtarla birincile artı eksi giriş gerilimini uygular; yüksek güçlü uygulamalarda en verimli seçenektir. Akı dengesi bozulduğunda çekirdek doyar ve anahtarlar kısa sürede arızalanır.

### CH04-S3 · LLC Rezonans Dönüştürücü (00:55)

LLC rezonans dönüştürücü, yarım köprü anahtarlarını bir rezonans tankına bağlar: seri rezonans endüktansı, rezonans kondansatörü ve transformatörün mıknatıslanma endüktansı. Tank, anahtarlama frekansıyla empedansını değiştirir; çıkış gerilimi frekans modülasyonuyla ayarlanır. Rezonans frekansının altında veya çevresinde çalışırken birincil anahtarlar sıfır gerilimde açılır; ikincil diyotlar ise sıfır akımda kapanır. Bu yumuşak anahtarlama, yüksek frekansta bile verimi yüzde doksan sekizlere çıkarır. Örneğin 60 mikrohenri ve 33 nanofaradlık bir tankın rezonans frekansı yaklaşık 113 kilohertzdir. LLC, sunucu güç kaynaklarında, televizyonlarda ve elektrikli araç yerleşik şarj cihazlarında yaygındır. Tank kazancı frekansla değişirken kontrolcü yumuşak başlatma ve frekans sınırlarına ihtiyaç duyar.

### CH04-S4 · Yalıtım, Güvenlik ve Yalıtımlı Sürücü (00:52)

Yalıtım yalnızca bir transformatör sarmak değildir; mekanik ve elektriksel bir disiplindir. Yalıtıcı bariyerin iki tarafı arasındaki mesafe, çalışma gerilimine ve kirlilik derecesine göre sızıntı yolu ve hava aralığı kurallarına uymalıdır. Temel yalıtım ve takviye yalıtım gibi sınıflar, IEC 60664 ve ürün güvenliği standardı IEC 62368-1 gibi belgelerde tanımlanır. Transformatörün birincil-ikincil arası kapasitesi ve kaçak endüktansı yüksek frekanslı akım yolları oluşturur; bunlar ortak mod gürültüsünün ve EMI’nin ana kaynağıdır. Geri besleme optokuplör veya sayısal yalıtıcıyla, kapı sürme ise yalıtımlı sürücülerle yapılır. Güvenlik marjı, verimden ve maliyetten daha önce gelir. Bu nedenle izolasyon, sürücü ve EMI tasarımı birlikte ele alınmalıdır.

### Mini Test — Bölüm 04

**S1.** 48 V girişten beslenen, sarım oranı N_s/N_p = 0,25 ve görev oranı D = 0,5 olan ideal CCM flyback dönüştürücünün çıkış gerilimi kaç volttur?

- A) 6 V
- B) 12 V
- C) 24 V
- D) 48 V

> **Doğru yanıt:** B — Flyback çıkışı V_out = V_in · (N_s/N_p) · D/(1 − D) = 48 × 0,25 × (0,5/0,5) = 12 V olur. Flyback volt-saniye dengesi buck-boost’a benzer; tek fark sarım oranının çarpan olarak eklenmesidir.

**S2.** LLC rezonans dönüştürücünün yüksek verimle çalışmasının temel nedeni nedir?

- A) Anahtarların sert anahtarlama ile çok yüksek frekansta sürülmesi
- B) Rezonans tankı sayesinde birincil anahtarların sıfır gerilimde (ZVS), ikincil diyotların sıfır akımda (ZCS) geçiş yapması
- C) Transformatörün doygunlukta çalıştırılıp akının sıfırlanmaması
- D) Çıkış geriliminin yalnızca görev oranıyla ayarlanması

> **Doğru yanıt:** B — LLC’de gerilim kazancı anahtarlama frekansıyla ayarlanır. Uygun çalışma bölgesinde anahtar kapasiteleri rezonans akımıyla boşaldığı için anahtarlar sıfır gerilimde açılır; ikincil diyotlar ise akım sıfıra indiğinde kapanır. Kuyruk ve çakışma kayıpları büyük ölçüde ortadan kalkar.

## Bölüm 05 — PWM, Kontrol ve Döngü

*Anahtarı ne zaman açıp kapatacağız? PWM, geri besleme ve kararlılığın dili.*

**Süre:** 4 sahne · 03:23 · **Laboratuvar:** var

### CH05-S1 · PWM’in Grameri (00:50)

Bir anahtarın iletim süresinin periyoda oranına görev oranı denir. Görev oranı yüzde elli olan 20 kilohertzlik bir darbe dizisi, anahtar düğümünde ortalama giriş geriliminin yarısını üretir. Darbe genişliği modülasyonu, bir taşıyıcı üçgen dalgayı referans sinyalle karşılaştırarak kenar konumlarını kaydırır. Referans genliğinin taşıyıcı genliğine oranı modülasyon indeksidir; birden küçük kaldığında darbe sayısı ve genliği doğrusal kalır. Harmonikler taşıyıcı frekansının katları ve yan bantlarında toplanır; modülasyon indeksi arttıkça temel bileşen büyür, düşük dereceli harmonikler yükselir. Darbe frekansı ne kadar yüksekse filtre o kadar küçük olur; ancak anahtarlama kaybı artar. PWM, güç elektroniğinin alfabesidir. Görev oranı çözünürlüğü de düşük çıkış gerilimlerinde hatayı belirler.

### CH05-S2 · Gerilim Modu ve Akım Modu Kontrol (00:50)

Gerilim modu kontrolde hata yükselteci, çıkış gerilimiyle referans arasındaki farkı güçlendirir ve bu gerilimi taşıyıcıyla karşılaştırarak görev oranını belirler. Düzenin iki kutbu vardır ve faz gecikmesi yüzünden kompanzasyon gerekir. Akım modu kontrolde ise anahtar akımı ikinci bir iç döngüyle, tepe değeri bir referansla karşılaştırılarak periyot periyot sınırlanır. Böylece çıkış LC’sinin ikinci kutbu kaybolur ve kontrol tek kutuplu bir sistem gibi davranır. Ancak görev oranı yarımı aştığında eğim telafisi olmadan alt harmonik salınım başlar; bu yüzden osilasyon eğiminin yarısından büyük bir eğim eklenir. Ortalama akım modu ve tepe akım modu, akım referansının nasıl oluşturulduğuyla ayrılır. Akım modu kontrol, aşırı akım korumasını da doğal olarak kolaylaştırır.

### CH05-S3 · Geri Besleme ve Kompanzasyon (00:52)

Bir buck dönüştürücünün çıkış filtresi endüktans ve kondansatörden oluşan ikinci dereceden bir alçak geçiren filtre gibi davranır: iki kutbu vardır ve rezonans çevresinde faz yüz elli dereceye kadar düşer. Kondansatörün eşdeğer seri direnci bir sıfır ekler; akım modu kontrolü ya da tip üç kompanzatör ise ağa faz yükseltme sağlar. Hedef, kazanç kesişim frekansında yeterli faz payı bırakmaktır; tipik olarak kırk beş ile altmış derece arası istenir ve kesişim, anahtarlama frekansının onda birinin altında seçilir. Örneğin 10 mikrohenri ve 470 mikrofaradlık bir filtre için LC rezonansı yaklaşık 2,3 kilohertzdir. Yük sıçramalarında çıkış geriliminin ne kadar ve ne sürede toparlandığı, geri besleme döngüsünün gerçek sınavıdır. Kompanzatör seçimi, güç katı parametreleri kadar yük ve sıcaklık aralığına da bağlıdır.

### CH05-S4 · Ölü Zaman, Shoot-Through ve Dijital Kontrol (00:51)

Yarım köprüde üst ve alt anahtarın aynı anda iletime girmesi DC barayı kısa devre eder. Bu yüzden birinin kapanmasıyla diğerinin açılması arasına ölü zaman konur; örneğin birkaç yüz nanosaniye. Ölü zaman kısa olursa shoot-through riski doğar, uzun olursa gövde diyodunda geçiş kaybı artar. Sayısal kontrol çağında PWM, bir DSP veya FPGA içindeki zamanlayıcıyla üretilir; analog to akım örneklemesi PWM darbesine senkronize edilir, böylece anahtarlama gürültüsü ölçümü kirletmez. Bununla birlikte örnekleme, hesap ve güncelleme gecikmeleri döngüye faz gecikmesi ekler; yüksek frekansta bu gecikme kararlılığı sınırlar. Dijital kontrolün avantajı esneklik, tanı ve haberleşmedir. Bu yüzden yüksek frekanslı dijital kontrol, dikkatli zamanlama ve ölçüm gerektirir.

### Mini Test — Bölüm 05

**S1.** 400 V DC baradan beslenen bir yarım köprüde üst anahtarın görev oranı 0,35 ise anahtar düğümünün ortalama gerilimi kaç volttur?

- A) 35 V
- B) 140 V
- C) 200 V
- D) 260 V

> **Doğru yanıt:** B — Endüktör akımı sürekliyken anahtar düğümünün ortalama gerilimi V_sw = D · V_bus = 0,35 × 400 = 140 V olur. Çıkışa bağlı bir LC filtre bu ortalama değeri DC çıkışa taşır.

**S2.** Tepe akım modu kontrollü bir buck dönüştürücüde görev oranı 0,5’in üzerine çıktığında eğim telafisi neden eklenir?

- A) Çıkış gerilimini iki katına çıkarmak için
- B) Anahtarlama frekansını düşürmek için
- C) Alt harmonik (yarım frekans) salınımını ve kararsızlığı önlemek için
- D) Kapı sürücüsünün akımını artırmak için

> **Doğru yanıt:** C — Tepe akım modunda D > 0,5 olduğunda küçük bir bozulma her periyotta büyüyerek yarım anahtarlama frekansında salınıma yol açar (subharmonic oscillation). Osilasyon eğiminin yarısından büyük bir yapay eğim eklemek döngüyü kararlı kılar.

## Bölüm 06 — Manyetikler ve Termal

*Endüktörün ve transformatörün görünmeyen hayatı; kayıpların ısıya dönüştüğü yer.*

**Süre:** 4 sahne · 03:28 · **Laboratuvar:** var

### CH06-S1 · Endüktör Tasarımı ve Doygunluk (00:53)

Bir endüktörün işi, manyetik alanda enerji depolamaktır; depolanan enerji yarım çarp endüktans çarp akımın karesidir. Ferrit çekirdeğin hava aralığı, manyetik direnci artırıp doygunluğu geciktirir ve endüktans değerini kararlı kılar. Endüktans, sarım sayısının karesi, geçirgenlik ve kesit alanıyla doğru, manyetik yol uzunluğuyla ters orantılıdır. Ancak akım arttıkça çekirdek doyuma yaklaşır; akı yoğunluğu sınırı aştığında endüktans hızla düşer ve akım kontrolsüz yükselir. Tasarımda tepe akı yoğunluğunu ferrit için tipik olarak sıfır virgül üç teslanın altında tutarız. Örneğin 10 mikrohenri ve 20 amper tepe akımı 2 milijul enerji depolar. Akım yoğunluğu, pencere alanı ve deri etkisi sarım kayıplarını belirler. Sarım kaybı, çekirdek kaybı ve sıcaklık artışı birlikte ölçülmeden endüktör doğrulanmaz.

### CH06-S2 · Transformatör ve Çekirdek Kayıpları (00:50)

Transformatör, Faraday yasasıyla çalışır: sarımdaki gerilim, manyetik akının zamana göre değişiminin sarım sayısı katıdır. Akı, gerilim bölü frekans ve sarım sayısı çarpımına bağlıdır; bu yüzden frekans yükseldikçe aynı çekirdek daha küçük kesitle aynı gücü taşır. Çekirdek kayıpları histerezis ve girdap akımından doğar; Steinmetz bağıntısı bu kaybı frekansın yaklaşık bir virgül üç ile bir virgül altı, akı yoğunluğunun ise iki ile üçüncü kuvvetiyle ölçekler. Ferrit yüksek frekansta düşük kayıp verir, ancak doygunluk akısı düşüktür; nanocrystalline ve amorf çekirdekler orta frekansta yüksek geçirgenlik sunar. Bakır kaybı sarım direnciyle artar; pencere alanı, akım yoğunluğu ve ısı transferi birlikte tasarlanır. Çekirdek malzemesi seçimi, frekans ve sıcaklık hedeflerine göre yapılır.

### CH06-S3 · Deri ve Yakınlık Etkisi (00:53)

Doğru akımda bir iletkenin kesiti tümüyle akım taşır; frekans yükseldikçe akım iletkenin yüzeyine doğru sıkışır. Buna deri etkisi denir ve deri kalınlığı, özdirencin frekans ve geçirgenlik çarpımına bölümünün kareköküyle belirlenir. Bakırda deri kalınlığı 50 hertzde yaklaşık 9,3 milimetre iken 100 kilohertzde yalnızca 0,21 milimetredir. Sarımlar üst üste katmanlandığında komşu iletkenlerin manyetik alanı akımı bir kenara iter; buna yakınlık etkisi denir ve kaybı deri etkisinden daha da büyütebilir. Çözüm: daha ince folyo, yassı iletken veya izole bireysel tellerden örülmüş Litz teli kullanmak, sarımı az katmanla düzenlemektir. Yüksek frekanslı endüktörlerde AC direnç katsayısı dikkatle hesaplanır. Yüksek frekansta sargı düzeni, malzeme seçiminden daha belirleyici olabilir.

### CH06-S4 · Termal Yönetim ve Soğutma (00:52)

Yarı iletkenin ömrünü ve güvenilirliğini belirleyen asıl büyüklük bağlantı sıcaklığıdır. Kayıplar ısıya dönüşür ve bağlantıdan ortama doğru bir termal direnç ağı üzerinden akar. Kararlı durumda bağlantı sıcaklığı, ortam sıcaklığı artı kayıp çarp toplam termal dirençtir. Örneğin 20 watt kayıp, 1,5 santigrat derece bölü watt toplam direnç ve 45 derece ortam sıcaklığında bağlantı sıcaklığı 75 derece olur. 175 derecelik bir silisyum sınırına göre makul bir marj vardır; ama geçici yüklerde sıcaklık termal empedansla gecikmeli yükselir. Doğal konveksiyon, zorlanmış hava, sıvı soğutma ve buhar odası seçenekleri güce göre seçilir. Termal macun, kalın bakır alanlar, termal vias ve izole metal taban levhaları direnci düşürür. Termal tasarım, güç yoğunluğunun gerçek sınırını çizen disiplindir.

### Mini Test — Bölüm 06

**S1.** 10 µH, 10 sarımlı bir endüktörün etkin çekirdek kesiti 100 mm²’dir. 20 A tepe akımında yaklaşık tepe akı yoğunluğu ne kadardır?

- A) 0,02 T
- B) 0,2 T
- C) 2 T
- D) 20 T

> **Doğru yanıt:** B — B_peak ≈ L·I_peak / (N·A_e) = (10×10⁻⁶ × 20) / (10 × 100×10⁻⁶) = 200×10⁻⁶ / 1×10⁻³ = 0,2 T. Ferrit için 0,3 T sınırının altında kaldığı için doygunluk riski düşüktür; hava aralığı veya daha büyük kesit marjı artırır.

**S2.** Kaybı 12 W olan bir MOSFET’in bağlantıdan ortama toplam termal direnci 2,5 °C/W ve ortam sıcaklığı 50 °C ise kararlı durum bağlantı sıcaklığı kaç °C olur?

- A) 62 °C
- B) 74 °C
- C) 80 °C
- D) 92 °C

> **Doğru yanıt:** C — T_j = T_a + P · R_θJA = 50 + 12 × 2,5 = 50 + 30 = 80 °C olur. Tasarımda yarı iletkenin azami bağlantı sıcaklığına (örneğin 150 veya 175 °C) göre marj bırakılır; ısı kaynağı darbe yüklerinde termal empedans nedeniyle geçici olarak daha da ısınabilir.

## Bölüm 07 — Harmonikler ve Çok Seviyeli İnverterler

*Kare dalgadan sinüzoidin basamaklarına: harmonikleri bastırmak ve CHB sentezi.*

**Süre:** 5 sahne · 04:21 · **Laboratuvar:** var

### CH07-S1 · Tam Köprü ve SPWM (00:53)

Tek fazlı bir tam köprü inverter, dört anahtarı iki kolda düzenler ve yüke artı bara, eksi bara ya da sıfır gerilim uygulayabilir. Bipolar anahtarlamada çıkış iki seviyeli bir kare dalgadır; kare dalganın harmoniklerinin genliği harmonik mertebesiyle ters orantılıdır ve toplam harmonik bozulması yüzde kırk sekiz virgül üçtür. Unipolar darbe genişliği modülasyonu ise kolları faz kaydırarak çıkışta üç seviye oluşturur ve harmonikleri taşıyıcı frekansı çevresine taşır. Modülasyon indeksi arttıkça temel bileşen doğrusal olarak büyür; birden sonra aşırı modülasyona geçilir ve harmonikler hızla yükselir. Sinüzoidal PWM, filtre boyutunu küçültür; ama anahtarlama kaybı ve ölü zaman bozulması gibi bedelleri vardır. Filtre boyutu ve anahtarlama kaybı arasındaki denge, modülasyon seçimini belirler.

### CH07-S2 · Üç Fazlı İnverter ve Harmonikler (00:51)

Üç fazlı bir köprü inverter, yüksek güçlü motor ve şebeke uygulamalarının belkemiğidir. Altı anahtar üç kolda düzenlenir; her kolda üst ve alt anahtar birbirinin tersine sürülür. Yüz seksen derece iletimde her anahtar bir periyodun yarısı boyunca iletir ve faz gerilimleri basamaklı bir dalga oluşturur; hat geriliminin toplam harmonik bozulması yaklaşık yüzde otuz birdir. Üç telli bir yükte üçün katı harmonikler toplamda sıfıra gider; çünkü üç fazda aynı fazda olan bu bileşenler yıldız noktasında birbirini dengeler. Uzay vektörü PWM, referansı altı aktif vektör ve sıfır vektörlerin birleşiminden kurar; DC barayı sinüzoidal PWM’den daha iyi kullanır. Ölü zaman ise düşük hızlarda gerilim bozulmasına yol açar. Ölü zaman telafisi, düşük hızda tork dalgalanmasını azaltmak için önemlidir.

### CH07-S3 · NPC: Üç Seviyeli Nötr Kenetlemeli İnverter (00:50)

Çok seviyeli inverterlerin ilk yaygın örneği olan nötr kenetlemeli NPC topolojide her faz kolu dört anahtar ve iki kenetleme diyodundan oluşur. Kenetleme diyotları, çıkışı nötr noktasına bağlayarak anahtarların yalnızca DC baranın yarısı kadar gerilim görmesini sağlar; böylece daha yüksek gerilimli sistemlerde düşük gerilimli anahtarlar kullanılabilir. Çıkış gerilimi artı yarım bara, sıfır ve eksi yarım bara olmak üzere üç seviyelidir; dalga forma merdiven basamakları eklenir ve harmonikler azalır. Bedeli: on iki anahtar, ek diyotlar ve nötr noktası gerilimini dengelemek için aktif kontrol gereksinimidir. Orta gerilimli motor sürücüleri, rüzgâr türbinleri ve şebekeye bağlı büyük güneş santralleri bu topolojiyi yaygın kullanır. Nötr noktası dengesi, NPC’nin pratikteki en önemli kontrol problemidir.

### CH07-S4 · CHB: Hücreleri Basamağa Dizmek (00:54)

Kaskad H-köprü, kısaca CHB, çok seviyeli inverterin en modüler mimarisidir. Her fazda birbirine seri bağlı birden fazla H-köprü hücresi bulunur; her hücrenin kendi izole DC kaynağı vardır: güneş paneli, batarya ya da izole doğrultucu. Tek hücre üç seviye üretir: artı, sıfır, eksi. N hücre seri bağlandığında iki N artı bir seviye elde edilir. Örneğin iki hücreli bir faz beş seviyeli dalga üretir: iki, bir, sıfır, eksi bir, eksi iki. Hücrelerin taşıyıcıları faz kaydırılarak sürüldüğünde basamaklar sinüzoidi giderek daha iyi izler; düşük mertebeli harmonikler birbirini söndürür ve toplam harmonik bozulma, aynı anahtarlama frekansındaki iki seviyeli köprüye göre belirgin biçimde düşer. Hücre eklemek hem daha yüksek gerilim hem daha temiz dalga demektir. Hücre sayısı arttıkça çıkış sinüzoidi daha da pürüzsüzleşir.

### CH07-S5 · MMC ve Çok Seviyeli Aile (00:53)

Modüler çok seviyeli dönüştürücü, kısaca MMC, onlarca hatta yüzlerce yarım köprü alt modülünü faz kollarında seri biriktirir. Alt modüllerin kondansatörleri sırayla devreye alınıp çıkarılır; böylece çok yüksek gerilimlerde bile küçük adımlı, düşük harmonikli bir dalga elde edilir. Kol endüktörleri dolaşan akımı sınırlar; referans gerilimi izlenerek kondansatör gerilimleri dengede tutulur. MMC, HVDC bağlantılarında, büyük trafolarda ve yüksek gerilimli reaktif güç kompanzasyonunda tercih edilir. Karşılaştırma yaparsak: NPC daha az elemanla üç seviye verir, CHB izole DC kaynakla en modüler yapıdır, MMC ise en yüksek gerilim ve seviye sayısına ölçeklenir. Seçim; gerilim, güç, yedeklilik ve maliyet dengesidir. Her topolojinin seçimi, güvenilirlik ve maliyet hedefleriyle birlikte yapılır.

### Mini Test — Bölüm 07

**S1.** Faz başına 3 H-köprü hücresi seri bağlanan bir CHB inverterde faz gerilimi kaç seviyeli olur?

- A) 5 seviye
- B) 6 seviye
- C) 7 seviye
- D) 9 seviye

> **Doğru yanıt:** C — Her H-köprü hücresi +V_dc, 0 ve −V_dc olmak üzere 3 seviye üretir. N hücre seri bağlandığında toplam seviye sayısı 2N + 1 olur: 2×3 + 1 = 7 seviye. Faz başına anahtar sayısı ise 4N = 12’dir.

**S2.** Tek fazlı bipolar tam köprü kare dalganın toplam harmonik bozulması (THD) yaklaşık yüzde kaçtır?

- A) Yaklaşık %5
- B) Yaklaşık %31
- C) Yaklaşık %48,3
- D) Yaklaşık %100

> **Doğru yanıt:** C — Yarım dalga simetrili kare dalgada yalnızca tek harmonikler vardır ve genlikleri temel bileşenin 1/n katıdır. THD = √(Σ_{n=3,5,7…} 1/n²) = √(π²/8 − 1) ≈ 0,483, yani yaklaşık %48,3’tür. Çok seviyeli sentez ve filtreleme bu değeri düşürür.

## Bölüm 08 — AC Motor Sürücüleri ve FOC

*Değişken hızdan vektör kontrolüne: manyetik alanı milisaniyeler içinde yönlendirmek.*

**Süre:** 4 sahne · 03:15 · **Laboratuvar:** var

### CH08-S1 · DC Motordan AC Motora (00:46)

Klasik DC motoru sürmek kolaydır: hızı armatür gerilimiyle, torku armatür akımıyla ayarlarsınız; tork ile akı doğal olarak diktir. AC asenkron motorda ise manyetik alan, stator sargılarının üç fazlı akımlarıyla döner bir alan oluşturur. Senkron devir, frekans çarp yüz yirmi bölü kutup sayısıdır; rotor bu alanı bir kayma kadar geriden izler. Örneğin dört kutuplu bir motor 50 hertzde dakikada 1500 devirle döner; yükte hız biraz düşer. AC motoru değişken frekanslı bir inverterle sürmek hem hızı hem torku serbest bırakır; ama doğru tork için yalnızca frekansı değil, stator akımının yönünü de yönetmek gerekir. Senkron hız ve kayma hesabı, her motor sürücüsü tasarımının ilk adımıdır.

### CH08-S2 · V/f Kontrolü ve Alan Zayıflatma (00:48)

Skaler kontrol, yani volt bölü frekans sabit tutma yöntemi, asenkron motorun hava aralığı akısını sabit tutmanın en basit yoludur. Anma gerilimi ve anma frekansı oranı, örneğin 400 volt bölü 50 hertz eşittir 8 volt bölü hertz, referans alınır. Frekans düştükçe gerilim de orantılı düşürülür; böylece akı sabit kalır ve motor doymaz. Ancak düşük frekansta stator direnci üzerindeki gerilim düşümü oransal olarak büyür; tork azalır, bunun için düşük hızlarda gerilim telafisi eklenir. Anma frekansının üzerine çıkıldığında gerilim bara sınırına takılır ve akı zayıflar; buna alan zayıflatma denir. Sabit güç bölgesinde tork, hızla ters orantılı azalır. V/f kontrolü basit olmasına rağmen, yüksek performanslı uygulamalarda yetersiz kalır.

### CH08-S3 · Vektör Kontrol: Clarke ve Park (00:48)

Vektör kontrolün fikri şudur: üç fazlı stator akımını rotorun manyetik akısına hizalı iki eksene ayırabilirsek, asenkron motor bir DC motor kadar kolay yönetilir. Önce Clarke dönüşümü üç faz akımını iki dik eksene indirger; ardından Park dönüşümü bu eksenleri rotor akısıyla birlikte dönen bir çerçeveye taşır. D ekseni akıyı, Q ekseni torku temsil eder. Akı sabit tutulurken Q ekseni akımı artırılırsa tork doğrudan ve hızlıca yükselir. Doğru açıyı bulmak için rotor konumu kodlayıcıdan okunur ya da gerilim modeli ve gözlemciyle kestirilir. Dönüşümlerin hızı ve akım halkasının bant genişliği tork yanıtını belirler. D ve Q eksenlerinin ayrılması, tork ve akı denetimini birbirinden bağımsız hale getirir.

### CH08-S4 · FOC Döngüsü ve Sensörsüz Kontrol (00:52)

Alan yönlendirmeli kontrol, akım halkasını en içte tutar: rotor akı açısıyla dönen çerçevede D ve Q akımları ölçülür, PI denetleyicileri bunları referanslarla karşılaştırır ve bulunan gerilim vektörü ters Park dönüşümüyle üç faza dağıtılır. Yüzey mıknatıslı motorlarda D akımı sıfır tutulur; iç mıknatıslı motorlarda ise negatif D akımıyla relüktans torku kullanılır. Hız veya tork dış döngüsü, Q akım referansını üretir; alan zayıflatma bölgesinde negatif D akımı akıyı düşürür. Sensörsüz uygulamalarda gözlemci, motorun gerilim ve akımından rotor konumunu kestirir; sıfır hızda bu zorlaşır. FOC; elektrikli araçlarda, robot kollarda, dronlarda ve yüksek verimli pompa ve kompresörlerde standarttır. Sensörsüz kestirim, maliyet ve güvenilirlik avantajı sağlarken düşük hızda zorlaşır.

### Mini Test — Bölüm 08

**S1.** 4 kutuplu bir asenkron motor 50 Hz şebekeden beslendiğinde senkron devri 1500 d/d’dır. Kayma %2 ise rotor devri yaklaşık kaç d/d olur?

- A) 1440 d/d
- B) 1470 d/d
- C) 1500 d/d
- D) 1530 d/d

> **Doğru yanıt:** B — Rotor devri n_r = n_s · (1 − s) = 1500 × (1 − 0,02) = 1470 d/d olur. Kayma, rotorun döner alandan geri kalma oranıdır; yük arttıkça kayma artar ve rotor devri düşer.

**S2.** FOC’ta rotor akısına hizalı d−q çerçevesinde D ve Q ekseni akımları neyi temsil eder?

- A) D akımı torku, Q akımı akıyı temsil eder; ikisi de zıt yönlüdür.
- B) D akımı akıyı (mıknatıslanma), Q akımı ise torku temsil eder.
- C) Her ikisi de yalnızca anahtarlama kaybını belirler.
- D) D akımı şebeke frekansını, Q akımı ise gerilim genliğini belirler.

> **Doğru yanıt:** B — Park dönüşümüyle rotor akısı D eksenine hizalandığında akı bileşeni D akımıyla, tork ise Q akımıyla denetlenir. Yüzey mıknatıslı motorlarda i_d = 0 tutulur ve tork yaklaşık i_q ile doğru orantılıdır; böylece motor DC motor gibi kontrol edilir.

## Bölüm 09 — Şebeke Bağlantılı İnverterler

*Şebekeye güvenle bağlanmak: PLL ile kilitlenmek, aktif-reaktif gücü yönetmek, ada moduna hazır olmak.*

**Süre:** 4 sahne · 03:26 · **Laboratuvar:** var

### CH09-S1 · Şebeke Senkronizasyonu ve PLL (00:48)

Şebekeye bağlı bir inverter, akımını şebeke gerilimiyle doğru açıda enjekte etmek zorundadır; bunun için önce şebekenin faz açısını kusursuz izlemelidir. En yaygın yöntem, senkron referans çerçeveli faz kilitlemeli döngüdür. Üç faz gerilim önce Clarke ve Park dönüşümüyle şebeke frekansında dönen bir çerçeveye taşınır; kilitliyken Q ekseni gerilimi sıfır, D ekseni gerilimi ise tepe gerilimine eşit olur. Q gerilimi bir PI denetleyicide sıfıra sürülür; denetleyicinin çıkışı açısal hızı, onun integrali ise şebeke açısını verir. Döngü filtresi harmonikleri ve gerilim düşmelerindeki sıçramaları yumuşatır. Doğru kilit, güvenli ve düşük harmonikli enjeksiyonun ilk şartıdır. Şebeke harmonikleri ve dengesizlikleri PLL’in tasarımını doğrudan etkiler.

### CH09-S2 · Aktif ve Reaktif Güç Kontrolü (00:51)

Şebeke açısı kilitlendiğinde güç denetimi şaşırtıcı biçimde basitleşir. D ekseni gerilimi tepe değere, Q ekseni gerilimi sıfıra eşitken aktif güç D ekseni akımıyla, reaktif güç ise Q ekseni akımıyla orantılı olur: aktif güç bir buçuk çarp D gerilimi çarp D akımı, reaktif güç ise eksi bir buçuk çarp D gerilimi çarp Q akımıdır. Akım referansları dışarıdan gelen aktif ve reaktif güç komutlarından hesaplanır; içeride hızlı akım halkası bu referansları takip eder. Ancak akım vektörünün büyüklüğü anahtarların ve endüktörün izin verdiği daire içinde kalmalıdır; bu yüzden referanslar önceliklendirilir ve sınırlandırılır. Dominant aktif güç kontrolünde Q akımı sıfır, reaktif destek modunda ise belirli bir Q akımı verilir. Akım sınırı, şebeke arızasında inverteri ve yarı iletkenleri korur.

### CH09-S3 · LCL Filtre, THD ve Şebeke Kodları (00:59)

PWM gerilimi yüksek frekanslı anahtarlama harmonikleri taşır; şebekeye doğrudan verilirse hem kayıp hem de elektromanyetik kirlilik doğar. LCL filtresi, inverter tarafındaki L1 endüktansı, şebeke tarafındaki L2 endüktansı ve aralarındaki paralel C kondansatöründen oluşur; iki endüktör ve kondansatör üçüncü dereceden bir alçak geçiren filtre yapar. Rezonans frekansı, L1 artı L2 bölü L1 çarp L2 çarp C oranının kareköküyle bulunur ve anahtarlama frekansının altında, şebeke frekansının çok üzerinde seçilir. Pasif veya aktif sönümleme rezonansı bastırır. IEEE 519 ve IEC 61727 gibi standartlar akım harmoniklerini ve güç faktörünü sınırlar; tipik şebeke akımı toplam harmonik bozulması yüzde beşin altında tutulur. Şebeke kodu ayrıca arıza sırasında devrede kalma davranışını tanımlar. Şebeke kodu, yalnızca harmonikleri değil, arıza anındaki davranışı da belirler.

### CH09-S4 · Ada Modu, Şebeke Desteği ve Depolama (00:48)

Şebeke bağlantılı inverter yalnızca akım kaynağı gibi davranırsa, şebeke koptuğunda gerilimi ve frekansı kimse sağlamaz; bu yüzden ada modu algılama zorunludur. Pasif yöntemler aşırı veya düşük gerilim ile frekansı izler; aktif yöntemler ise küçük bozuntular enjekte ederek adayı ayırt eder. Bataryalı bir depolama inverteri şebeke varken gerilim kaynağı olarak da çalışabilir; buna grid-forming denir ve şebekeye atalet, frekans-watt ve volt-var desteği sunar. Büyük güneş santralleri ve veri merkezleri gibi ölçeklerde HVDC bağlantıları tristör veya IGBT vanalarıyla gigawattlara ulaşır. AC toplama sistemlerinde harmonik ve kararlılık yönetimi öne çıkar. Böylece inverter, şebekenin pasif izleyicisi olmaktan çıkıp aktif destekçisine dönüşür.

### Mini Test — Bölüm 09

**S1.** Senkron referans çerçeveli bir PLL kilitliyken d−q eksen gerilimleri için hangisi doğrudur?

- A) v_d = 0 ve v_q = tepe gerilim; PI denetleyici v_d’yi sıfıra sürer.
- B) v_q = 0 ve v_d = tepe gerilim; PI denetleyici v_q’yı sıfıra sürer.
- C) v_d ve v_q her zaman sıfırdır.
- D) v_d = v_q = tepe gerilim / √2 olur.

> **Doğru yanıt:** B — Park dönüşümü gerilim vektörünü şebeke açısıyla dönen çerçeveye taşır. Açı doğruysa vektör tamamen D eksenine düşer: v_q = 0, v_d = V_tepe. PI denetleyici v_q hatasını sıfıra sürerek açısal hızı ve açıyı ayarlar; böylece faz kilitlenir.

**S2.** Şebeke geriliminin d ekseni tepe değeri 325 V ve enjekte edilen d ekseni akımı 20,5 A ise aktif güç yaklaşık kaç watt olur?

- A) ≈ 3,3 kW
- B) ≈ 6,7 kW
- C) ≈ 10 kW
- D) ≈ 13,3 kW

> **Doğru yanıt:** C — P = (3/2)·(v_d·i_d + v_q·i_q) ve kilitliyken v_q = 0 olduğundan P = 1,5 × 325 × 20,5 ≈ 9.994 W, yani yaklaşık 10 kW olur. 10 kW / 230 V şebekede hat akımı ≈ 25 A tepe (≈ 17,7 A RMS) mertebesindedir. Reaktif güç ise Q = −(3/2)·v_d·i_q ile q ekseni akımından gelir.

## Bölüm 10 — DC-DC Dönüştürücü Tasarımı

*Spesifikasyondan şemaya ve ısıya: 48 V’tan 12 V / 10 A senkron buck tasarımı.*

**Süre:** 4 sahne · 03:36 · **Laboratuvar:** var

### CH10-S1 · Spesifikasyon ve Topoloji Seçimi (00:52)

Tasarıma somut bir spesifikasyonla başlayalım: giriş 36 ila 60 volt, nominal 48 volt; çıkış 12 volt ve 10 amper; anahtarlama frekansı 300 kilohertz; endüktör akım dalgalanması çıkış akımının yüzde otuzu; çıkış dalgalanması yüzde birin altında; verim yüzde doksan dördün üzerinde. Giriş gerilimi çıkışın her zaman üzerinde olduğu için buck topolojisi uygundur. Görev oranı 60 voltta yüzde 20, 36 voltta yüzde otuz üç arasında değişir. Anahtarlar en az 60 volt görmeli, marjla 80 ila 100 voltluk MOSFET seçilmelidir. Düşük çıkış gerilimi ve yüksek akım nedeniyle diyot yerine senkron alt anahtar kullanmak verim için şarttır. Giriş ve çıkış kondansatörleri ile akım algılama da tasarıma dahildir. Spesifikasyon net olduğunda topoloji ve eleman seçimi kendiliğinden daralır.

### CH10-S2 · Endüktör Seçimi ve Dalga Formu (00:53)

Endüktör seçimi dalgalanma hedefiyle başlar. En yüksek giriş gerilimi olan 60 voltta görev oranı beşte birdir; giriş eksi çıkış 48 volt eder. Yüzde otuz dalgalanma 3 amperdir. Endüktans, 48 volt çarp 0,2 bölü 3 amper çarp 300 kilohertz eşittir yaklaşık 10,7 mikrohenri bulunur. Standart bir 12 mikrohenri değer seçilir; böylece dalgalanma 60 voltta 2,7 amper, 48 voltta 2,5 amper olur. Tepe akım 11,3 amperi, doygunluk akımı ise en az 14 amper olan bir çekirdek gerekir. Sarım direnci 8 miliohm seçilirse 10 amperde bakır kaybı 0,8 watt olur. Çekirdek kaybı, hava aralığı ve sıcaklık artışı birlikte değerlendirilir. Endüktör seçimi, doygunluk akımı ve sıcaklık artışıyla birlikte doğrulanır.

### CH10-S3 · Anahtar, Sürücü ve Snubber (00:55)

Anahtar seçimi gerilim marjı, iletim direnci ve kapı yükü arasında denge kurar. 48 voltluk barada 80 voltluk bir MOSFET rahat bir marj sağlar. Sıcak durumda iletim direnci 6 miliohm olan iki anahtarla toplam iletim kaybı yaklaşık 0,6 watt kalır. Anahtarlama kaybı; giriş gerilimi, akım, geçiş süreleri ve frekansla artar; 10 nanosaniyelik toplam geçişte bu yaklaşık 0,7 watt ekler. Kapı yükü 30 nanokülom, kapı gerilimi 10 volt ve frekans 300 kilohertz ise sürücü kaybı 0,09 watt olur. Yüksek hızlı anahtarlama, anahtar düğümündeki parazitik endüktans ve kapasiteyle halkalanma yapar; RC snubber veya yavaşlatılmış kapı direnci bu salınımı söndürür. Ölü zaman tipik olarak elli nanosaniyedir. Snubber ve kapı direnci, kayıp ile gürültü arasındaki dengeyi ayarlar.

### CH10-S4 · Çıkış Filtresi, Geri Besleme ve Bode (00:56)

Çıkış dalgalanması iki bileşenden gelir: endüktör akımının kondansatörü şarj etmesi ve eşdeğer seri direnç üzerindeki ani gerilim. İki yüz mikrofaradlık çıkış kapasitesi ve yaklaşık 5 miliohm eşdeğer dirençle dalgalanma 5,6 milivolt kapasitif ve 13,5 milivolt dirençli bileşenle toplam 19 milivolt, yani yüzde 0,16 olur. Giriş filtresi 12 mikrohenri ve 200 mikrofaradın rezonansı 3,2 kilohertz çevresindedir; ESR sıfırı 159 kilohertzdedir. Kesişim frekansı 30 kilohertz, yani anahtarlama frekansının onda biri seçilir; tip üç kompanzatör faz payını elli derecenin üzerine çıkarır. Beş amperlik yük sıçramasında gerilim sapması ve toparlanma süresi benzetimle doğrulanır. İyi bir dönüştürücü, iyi bir spesifikasyon ve ölçümle başlar. Ölçüm ve benzetim örtüşmeden tasarım tamamlanmış sayılmaz.

### Mini Test — Bölüm 10

**S1.** 60 V girişten 12 V çıkışa, 300 kHz’de ve %30 dalgalanma hedefiyle (ΔI = 3 A) çalışacak CCM buck için gereken endüktans yaklaşık kaç µH’dir?

- A) 3,3 µH
- B) 5,3 µH
- C) 10,7 µH
- D) 21,3 µH

> **Doğru yanıt:** C — En yüksek giriş geriliminde D = V_out/V_in = 12/60 = 0,2 olur. L = (V_in − V_out)·D / (ΔI·f) = (60 − 12) × 0,2 / (3 × 300.000) = 9,6 / 900.000 ≈ 10,7 µH bulunur. Standart 12 µH seçilirse dalgalanma biraz daha da düşer.

**S2.** 12 V / 10 A çıkışlı bir buck’ta ΔI = 3 A, C_out = 200 µF ve ESR = 5 mΩ ise kapasitif ve ESR kaynaklı tepe-tepe çıkış dalgalanması yaklaşık ne kadardır?

- A) ≈ 2,5 mV
- B) ≈ 19 mV (5,6 mV kapasitif + 13,5 mV ESR)
- C) ≈ 150 mV
- D) ≈ 1,2 V

> **Doğru yanıt:** B — Kapasitif bileşen ΔI/(8·f·C) = 2,7 / (8 × 300.000 × 200×10⁻⁶) ≈ 5,6 mV’tur (60 V girişte ΔI ≈ 2,7 A). ESR bileşeni ΔI·ESR ≈ 2,7 × 0,005 ≈ 13,5 mV’tur. Toplam ≈ 19 mV, yani 12 V’un yalnızca %0,16’sıdır.

## Bölüm 11 — EMC, Koruma ve Güvenilirlik

*Hızlı anahtarların gölgesinde: dv/dt gürültüsü, topraklama, koruma ve arıza modları.*

**Süre:** 4 sahne · 03:24 · **Laboratuvar:** —

### CH11-S1 · dv/dt ve di/dt: Gürültünün Doğuşu (00:46)

Güç elektroniğinin en gürültülü anı, bir anahtarın açılıp kapandığı nanosaniyelerdir. 400 voltluk bir anahtar düğümü 20 nanosaniyede yükselirse gerilim değişim hızı saniyede yirmi milyon volt olur. Komütasyon çevrimindeki parazitik endüktans, hızlı akım değişimiyle birlikte gerilim sıçramaları doğurur; anahtarın çıkış kapasitesiyle halkalanarak onlarca megahertzde salınım yapar. Bu hızlı kenarlar, Miller kapasitesi üzerinden kapıya ve toprak kapasiteleri üzerinden şasiye akım enjekte eder; yayılan ve iletilen gürültünün kaynağı budur. Çözüm tek bir şeydir: anahtarlama çevriminin alanını küçültmek, dönüş yollarını kısa tutmak, uygun kapı direnci ve snubber seçmek. Bu yüzden hızlı anahtarlarda yerleşim, devre şeması kadar önemlidir.

### CH11-S2 · EMI, Filtreler ve Topraklama (00:56)

Elektromanyetik uyumluluk iki cepheden sınanır: iletim ve ışıma. Anahtarlama gürültüsü genellikle 150 kilohertz ile 30 megahertz arasında kablolar üzerinden iletilir; bunun için önce diferansiyel mod ve ortak mod ayrımı yapılır. Diferansiyel mod akımı hat ile nötr arasında zıt yönlerde akar, X kondansatörü ve diferansiyel şokla bastırılır. Ortak mod akımı ise her iki hatta aynı yönde akıp topraktan döner; Y kondansatörleri ve ortak mod şoklarıyla süzülür. Topraklama, ekranlama ve yıldız noktası düzeni bu akımın nereye döneceğini belirler. PCB’de yüksek akım değişim hızına sahip döngüleri kısa ve geniş bakırla kurmak, gerilim referansını güç dönüşünden ayrı tutmak ve kapı yollarını ekranlamak temel kurallardır. CISPR 11 ve CISPR 32 sınırları testte doğrulanır. İyi bir PCB yerleşimi, filtreden önce gürültünün kaynağını küçültür.

### CH11-S3 · Koruma: Aşırı Akım, Gerilim ve Sıcaklık (00:53)

Güç devreleri mikrosaniyeler içinde kendini yok edebilecek enerjiler taşır; koruma bu yüzden isteğe bağlı değil, tasarımın çekirdeğidir. Kapı sürücüsü, anahtarın aşırı akımını doygunluk algılamasıyla izler; kısa devrede akım hızla yükselirken doyma gerilimi de artar ve sürücü birkaç mikrosaniye içinde kapıyı yumuşakça kapatır. Daha yavaş korumalarda akım sensörü veya şönt direnç üzerinden ölçülen akım, periyot periyot sınırlanır; aşırı yükte darbe genişliği kısaltılır. Aşırı gerilimde TVS diyotları ve varistörler enerjiyi emer; girişteki ani akım NTC veya röleyle sınırlanır. Sigortaların erime enerjisi, yarı iletkenin kısa devre dayanımıyla uyumlu seçilmelidir. Elektrikli araçlarda aktif kısa devre, motoru güvenli torkla durdurmak için kullanılır. Koruma gecikmesi, yarı iletkenin kısa devre dayanımından kısa olmalıdır.

### CH11-S4 · Güvenilirlik ve Arıza Modları (00:49)

Bir güç dönüştürücüsünün ömrü, tek bir iyi günle değil, on yıl boyunca süren termal yorulmayla ölçülür. Güvenilirlikte banyo eğrisi olarak bilinen arıza hızı eğrisi; erken arızaları, kararlı kullanım ömrünü ve aşınma bölgesini anlatır. Kararlı bölgede arıza hızı, milyar cihaz saati başına arıza sayısıyla ifade edilir. Sıcaklık her on santigrat derece arttığında birçok kimyasal bozulma mekanizmasının hızı yaklaşık iki katına çıkar; bu yüzden bağlantı sıcaklığını düşürmek ömrü uzatır. Güç çevrimleri lehim ve bağ teli yorulmasına yol açar; sıcaklık salınımının büyüklüğü ve sayısı ömrü belirler. FMEA, derating ve hızlandırılmış testlerle zayıf noktalar tasarım aşamasında bulunur. Güvenilirlik, tasarımın son adımı değil, baştan sona süren bir disiplindir.

### Mini Test — Bölüm 11

**S1.** Anahtar düğümü 400 V’tan 0 V’a 20 ns’de düşüyorsa ortalama dv/dt ne kadardır?

- A) 2 V/ns (2×10⁶ V/s)
- B) 20 V/ns (2×10⁷ V/s)
- C) 200 V/ns (2×10⁸ V/s)
- D) 0,05 V/ns

> **Doğru yanıt:** B — dv/dt = ΔV/Δt = 400 V / 20 ns = 20 V/ns = 20 × 10⁹ V/s = 2 × 10⁷ V/s. Bu hız, parazitik kapasiteler üzerinden akım enjekte eder: i = C·dv/dt; örneğin 20 pF kapasite için 0,4 A’lık bir tepe akımı doğar.

**S2.** Arrhenius kuralına göre sıcaklık her 10 °C arttığında bozulma hızı iki katına çıkıyorsa, çalışma sıcaklığı 55 °C’den 85 °C’ye çıkan bir kondansatörün ömrü yaklaşık nasıl değişir?

- A) Yaklaşık 2 kat uzar
- B) Yaklaşık 3 kat kısalır
- C) Yaklaşık 8 kat kısalır
- D) Değişmez; sıcaklık ömrü etkilemez

> **Doğru yanıt:** C — Sıcaklık farkı 85 − 55 = 30 °C, yani üç adet 10 °C artışı vardır. Her adımda hız yaklaşık iki katına çıktığından bozulma hızı 2³ = 8 katına çıkar; yaklaşık ömür 1/8’e, yani 8 kat kısalır. Bu yüzden termal tasarım ve derating güç elektroniğinde hayati önemdedir.

## Bölüm 12 — Gücün Geleceği

*SiC ve GaN çağı, kablosuz güç, araçtan şebekeye ve veri merkezi ölçeğinde şebeke.*

**Süre:** 4 sahne · 03:31 · **Laboratuvar:** —

### CH12-S1 · SiC ve GaN Çağı (00:51)

İlk otuz yılın kahramanları silisyum MOSFET ve IGBT’ydi; önümüzdeki on yılın malzemeleri ise geniş bant aralıklı yarı iletkenler. Silisyum karbür MOSFET’ler 1200 ila 1700 volt sınıfında, 800 voltluk elektrikli araç baralarında ve hızlı şarj istasyonlarında çekiş inverterini daha küçük, daha hafif ve daha verimli kılıyor. Galyum nitrür HEMT’ler ise 650 volt altında megahertz frekanslarında çalışarak veri merkezi güç kaynaklarının hacmini küçültüyor. Paketleme de değişiyor: gümüş sinterleme, çift taraflı soğutma ve gömülü çipler termal direnci düşürüyor. Zorluklar sürüyor: hassas kapı sürme, hızlı kenarların doğurduğu EMI, güvenilirlik verisi ve maliyet. Ama eğri açıkça yukarı bakıyor. Geniş bant aralıklı cihazlar, şebeke ve ulaşımda verim sınırını yeniden çiziyor.

### CH12-S2 · Kablosuz Güç Transferi (00:52)

Kablosuz güç transferi, havadan geçen manyetik alanla enerji taşır. Verici bobin yüksek frekanslı bir akımla sürülür; oluşturduğu değişken manyetik akı alıcı bobinde gerilim indükler. İki bobinin ortak endüktansı ve kuplaj katsayısı, aktarılan gücü ve verimi belirler. Hava aralığı büyüdükçe kuplaj düşer; bunu telafi etmek için her iki taraf da rezonans kondansatörleriyle ayarlanır. Telefon şarjı beş ila on beş watt düzeyinde çalışırken, elektrikli araçlar için on bir ila yirmi iki kilovatlık statik kablosuz şarj ve hareket halinde dinamik şarj deneniyor. Verim, hizalama ve mesafeye çok duyarlıdır; yabancı cisim algılama, ısınmayı ve güvenlik riskini önlemek için zorunludur. İnsan maruziyeti ICNIRP sınırlarıyla denetlenir. Gelecekte kablosuz şarj, durağan otoparklardan hareket halindeki araçlara uzanacak.

### CH12-S3 · Elektrikli Araçlar, V2G ve Batarya (00:53)

Ulaşımın elektrikleşmesi, güç elektroniğini araçların içine taşıdı. 400 voltluk mimariden 800 voltluk mimariye geçiş, aynı güç için akımı yarıya indirir; bakır kaybını dörde böler ve şarj süresini kısaltır. Araç içindeki çekiş inverteri 300 ila 500 kilovatı, yerleşik şarj cihazı ise 11 ila 22 kilovat AC şarjı yönetir. Çift yönlü şarj cihazları ve inverterler, aracın bataryasını şebekeye bağlayarak araçtan şebekeye, yani V2G hizmeti sunmasını sağlar. Batarya yönetim sistemi hücre gerilimlerini ve sıcaklıkları izler; sabit akım ve sabit gerilim eğrisiyle şarjı yönetir. İkinci ömür uygulamaları ve şebeke depolaması, bataryanın değerini ömrü boyunca korur. Batarya, şarj cihazı ve şebeke arasındaki diyalog güç elektroniğiyle kurulur.

### CH12-S4 · Şebekede Ölçek: Veri Merkezleri, HVDC ve Uzay (00:56)

Ölçek büyüdükçe sorun da değişir. Yapay zekâ veri merkezleri, raf başına onlarca kilovat ve tesis başına yüzlerce megavat tüketiyor; 48 voltluk raf dağıtımından 800 voltluk DC mimarilere ve katı hal transformatörlerine geçiş tartışılıyor. Şebeke tarafında tristör vanalı HVDC hâlâ en yüksek güçte en olgun seçenek; IGBT veya SiC tabanlı gerilim kaynaklı dönüştürücüler ise daha esnek şebeke desteği sunuyor. Güneş, rüzgâr ve batarya gibi inverter tabanlı kaynaklar arttıkça, grid-forming kontrol ve depolama atalet sağlamak için öne çıkıyor. Uzayda istasyonların güneş panelleri yüz kilovatlar mertebesinde güç üretiyor; iyon iticiler ve gelişmiş güç işleme birimleri aynı ilkelerle çalışıyor. Gücün geleceği, bugün öğrendiğiniz anahtarların üzerine kurulacak. Bu yolculukta öğrendiğiniz her denklem, yarının şebekesini kurmanıza yardım edecek.

### Mini Test — Bölüm 12

**S1.** Aynı gücü taşıyan bir elektrikli araç çekiş sisteminde 400 V mimari yerine 800 V mimariye geçilirse akım ve iletim kayıpları nasıl değişir?

- A) Akım iki katına çıkar, kayıplar dört katına çıkar.
- B) Akım yarıya iner, aynı dirençte iletim kayıpları dörtte bire iner.
- C) Akım aynı kalır, kayıplar yarıya iner.
- D) Akım yarıya iner, kayıplar iki katına çıkar.

> **Doğru yanıt:** B — Sabit güçte P = V·I olduğundan gerilim iki katına çıkınca akım yarıya iner. Bakır kaybı I²·R olduğu için akımın yarıya inmesi kaybı (1/2)² = 1/4’e düşürür; yine de 800 V izolasyon, kısmi deşarj ve anahtar gerilim sınıfı gibi yeni zorluklar getirir.

**S2.** Kablosuz güç transferinde hava aralığı büyüdüğünde verimin düşmesinin temel nedeni ve telafisi nedir?

- A) Kuplaj katsayısı düşer; alıcı ve verici rezonans tanklarıyla manyetik bağ zayıflığı telafi edilir.
- B) Frekans otomatik olarak sıfıra düşer; bu yüzden daha büyük batarya gerekir.
- C) Hava aralığı arttıkça kuplaj katsayısı bire yaklaşır; verim artar.
- D) Manyetik alan yerine iletim akımı kullanılır; rezonans gerekmez.

> **Doğru yanıt:** A — Ortak endüktans M = k·√(L1·L2) olduğundan aralık büyüdükçe kuplaj katsayısı k hızla düşer ve bağ zayıflar. Verici ve alıcı taraftaki seri veya paralel rezonans kondansatörleri, kaçak endüktansları kompanze ederek güç aktarımını ve verimi yükseltir. Yabancı cisim algılama ve ICNIRP maruziyet sınırları güvenlik için zorunludur.

