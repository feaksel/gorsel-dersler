# SUNUM METNI — Sıfırdan EMC'ye: Gürültüden Uyuma

> Toplam 13 bölüm, 55 sahne, 45:11 anlatım. Metinler `src/data/chapters/*.js` dosyalarından otomatik üretilmiştir; ses dosyaları ve kelime zamanlamaları `public/audio/manifest.json` içindedir.

## Bölüm 00 — Gürültünün Doğası

*Gürültü nereden doğar, neden uyum ararız? EMI, EMC ve EMS arasındaki fark, frekansın ölçeği ve gürültü bütçesinin dili.*

### 00·1 — Gürültü Nedir? (00:49)

Elektromanyetik uyumluluk, kısaca EMC, bir cihazın kendi elektromanyetik ortamında istendiği gibi çalışması ve çevresindeki hiçbir şeye dayanılmaz girişim yapmamasıdır. Burada iki ayrı disiplin birleşir: emisyon, yani cihazın dışarı verdiği istenmeyen enerji; bağışıklık ya da EMS, yani dışarıdan gelen girişime dayanma yeteneği. Bu ikisinin arasında kalan EMI ise bir bozulmanın kendisidir; kaynak, kuplaj yolu ve kurban cihazdan oluşan bir üçlüdür. Bu üçlüden herhangi birini keserseniz girişim biter. İyi bir tasarımın amacı, cihazı bu üçlünün içinde görünmez kılmaktır. İyi bir EMC tasarımı gürültüyü kaynağında azaltmayı, yayılma yolunu kesmeyi ve kurbanın bağışıklığını artırmayı birlikte düşünür; bu üçünden en ucuz olanı genellikle kaynağı susturmaktır.

### 00·2 — Frekans, Dalga Boyu, Ölçek (00:40)

Gürültüyü anlamanın anahtarı frekanstır. Dalga boyu, ışık hızının frekansa bölümüyle bulunur: elli hertzlik şebeke akımının dalga boyu altı bin kilometre, yüz megahertzlik bir saat sinyalininki üç metre, iki virgül dört gigahertzlik kablosuz ağın dalga boyu ise on iki buçuk santimetredir. Bu ölçek farkı her şeyi değiştirir: uzun kablolar yüksek frekansta verimli birer antene dönüşür, küçük boşluklar dalga boyuyla kıyaslanabilir hale gelir. Yakın alan sınırı yaklaşık olarak dalga boyunun iki pi'de biridir; otuz megahertzde bu sınır bir buçuk metredir. Yani devrenizin boyutu, gürültünün nasıl davranacağını belirler.

### 00·3 — Gürültü Bütçesi ve Desibel (00:46)

EMC bir eşik değil, bir bütçe işidir. Her kaynağın belirli bir genlikte gürültü ürettiğini, kuplaj yolunun bunu zayıflattığını ve kurbanın belirli bir bağışıklık payı istediğini düşünün. Desibel, bu oranları toplanabilir hale getirir: güçte on desibel on kat demektir; gerilimde yirmi desibel on kat demektir. Ölçümlerde sıkça kullanılan dB mikrovolt ise bir mikrovolta göre gerilim seviyesidir. Bir ürünü riske atmamak için limit çizgisinin hemen altında kalmak yetmez; tipik olarak altı desibel emniyet payı hedeflenir. Çünkü üretim toleransı, kablaj ve sıcaklık ölçümünüzü birkaç desibel kaydırabilir. Bütçeyi tablo halinde yazmak, hangi adımda ne kadar kazanç sağladığınızı görmeyi ve ekibin geri kalanıyla aynı dili konuşmayı kolaylaştırır.

### Mini Test — Bölüm 00

1. Elektromanyetik uyumluluğun (EMC) iki temel ayağı aşağıdakilerden hangisidir?
   A) Emisyon ve bağışıklık (immunity)
   B) Gerilim ve akım
   C) İletim ve yalıtım
   D) Frekans ve genlik
   **Doğru cevap:** A — EMC; cihazın dışarıya istenmeyen enerji vermemesi (emisyon) ve dışarıdan gelen girişime dayanması (bağışıklık) olarak iki yönlüdür. EMI ise bu dengenin bozulmasıyla ortaya çıkan girişimin adıdır.

2. 100 MHz frekansında bir sinyalin boşluktaki dalga boyu yaklaşık kaçtır?
   A) 30 cm
   B) 3 m
   C) 30 m
   D) 3 cm
   **Doğru cevap:** B — λ = c / f = 300 / f(MHz) = 300 / 100 = 3 m. Aynı formülle 50 Hz için 6.000 km, 2,4 GHz için 12,5 cm bulunur.

## Bölüm 01 — EMI Kaynakları ve Kuplaj Yolları

*Gürültü hangi kaynaktan doğar ve kurbana hangi yolla ulaşır? İletim, ışıma, kapasitif ve endüktif kuplaj, ortak ve diferansiyel mod.*

### 01·1 — İletim mi, Işıma mı? (00:47)

Gürültü kurban cihaza iki temel yoldan ulaşır. İletim, gürültünün iletkenler üzerinden, kablolar ve güç hatları boyunca taşınmasıdır; genellikle yüz elli kilohertz ile otuz megahertz arasında ölçülür. Işıma ise enerjinin elektromanyetik dalga olarak havada ilerlemesidir ve otuz megahertzden sonra baskın hale gelir. Bu otuz megahertz sınırı bir fizik yasası değil, ölçüm standardı kolaylığıdır; aslında her iletken biraz da anten gibi davranır. Bir metrelik kablo yüz megahertzde dalga boyunun üçte birine yaklaşır ve çok verimli ışıyabilir. Bu yüzden kablo, çoğu üründe en güçlü emisyon antenidir. Bir cihazın aynı gürültüsü, kabloya bindiğinde iletim, kablodan havaya sıçradığında ışıma olarak karşımıza çıkar; ayrım ölçüm düzeneğine göre değişir.

### 01·2 — Anahtarlama: Gürültünün Motoru (00:43)

Modern elektroniğin en yaygın gürültü kaynağı anahtarlamalı devrelerdir. Bir transistör gerilimi hızla değiştirdiğinde yüksek dv/dt, akımı hızla kestiğinde ise yüksek di/dt üretir. Dikdörtgen bir anahtarlama dalgasının spektrumu, temel frekanstan başlayıp yüzlerce megahertze uzanan harmoniklerden oluşur. Kenar süresi kısaldıkça spektrumun köşe frekansı yükselir ve daha yüksek frekanslara daha çok enerji taşınır. GaN ve SiC gibi geniş bant aralıklı yarı iletkenler anahtarlamayı hızlandırır; verimi artırırken yüz megahertz üzerindeki emisyon riskini de büyütür. Ayrıca her anahtarlama halkasındaki parazitik endüktans ve kapasite, çınlamaya ve ek ışımaya yol açar.

### 01·3 — Kapasitif Kuplaj: Elektrik Alanı (00:53)

Yan yana duran iki iletken arasında her zaman bir kapasite vardır. Kapasite, plakaların alanıyla doğru, aralarındaki mesafeyle ters orantılıdır: C eşittir epsilon çarpı A bölü d. Gürültülü bir düğüm gerilim değiştirdiğinde, bu kapasite üzerinden komşu devreye bir yer değiştirme akımı akıtır: i eşittir iki pi frekans çarpı C çarpı V. Yani frekans iki katına çıkarsa kuplaj akımı da iki katına çıkar. Kapasitif kuplaj yüksek empedanslı düğümlerde daha güçlüdür. Başlıca çareler mesafeyi artırmak, gerilim değişim hızını sınırlamak, yüzey alanını küçültmek ve gürültülü düğümle kurban arasına topraklanmış bir ekran koymaktır. Ekranı gürültülü düğüme değil, alıcı tarafa ya da toprağa bağlamak kapasitif kuplajı yansıma yoluyla büyük ölçüde keser; toprak dönüşü kısa tutulmazsa ekranın kendisi gürültü kaynağına dönüşür.

### 01·4 — Endüktif Kuplaj: Manyetik Alan (00:44)

Değişen bir akım, çevresinde değişen bir manyetik alan oluşturur ve bu alan yakındaki bir halkada gerilim endükler. Endüklenen gerilim, karşılıklı endüktans M ile akımın değişim hızının çarpımına eşittir: V eşittir eksi M çarpı di bölü dt. Bu yüzden endüktif kuplaj yüksek akım ve düşük empedanslı kaynaklarda öne çıkar; şebeke transformatörleri, motor kabloları ve anahtarlama döngüleri tipik kaynaklardır. Güçlü yönü kaynak akımının değişim hızı, kurban ise halkanın alanıdır. Çare, gürültü kaynağından uzaklaşmak, halkaları küçültmek, iletkenleri burgmak ve manyetik alana dik yönlendirmektir. Zırhlı kablo manyetik alana düşük frekansta sınırlı koruma sağlar; asıl çözüm geometridir.

### 01·5 — Ortak Mod ve Diferansiyel Mod (00:50)

Bir kablodaki gürültüyü iki bileşene ayırırız. Diferansiyel mod akım, gidiş iletkeninden çıkar ve dönüş iletkeninden geri döner; iki iletkenin manyetik alanları büyük ölçüde birbirini götürür. Ortak mod akım ise tüm iletkenlerden aynı yönde akar ve şasi ya da toprak üzerinden geri döner. Bu ayrım kritiktir: diferansiyel mod akım küçük bir halka oluştururken, ortak mod akım kablonun tamamını tek kollu bir anten gibi kullanır. Sahada birkaç mikroamperlik ortak mod akımı, sınıf B ışıma limitlerini aşmaya yetebilir. Bu yüzden teşhisin ilk adımı, gürültünün hangi modda olduğunu ölçmektir; filtre ve ferrit seçimi de bu moda göre yapılır. Bir kablodan geçen ortak mod akımını ölçmek için akım pensi kullanılır; akımın yönü ve büyüklüğü, filtre ve ferrit seçimini doğrudan belirler.

### Mini Test — Bölüm 01

1. Kapasitif kuplajla ilgili aşağıdaki ifadelerden hangisi doğrudur?
   A) Kuplaj akımı frekansla ters orantılıdır
   B) Kuplaj akımı frekans ve gerilim değişim hızıyla artar
   C) Yalnızca yüksek akımlı devrelerde görülür
   D) İletkenler arasındaki mesafe arttıkça kuplaj artar
   **Doğru cevap:** B — i = 2πfCV ilişkisi nedeniyle kapasitif kuplaj akımı frekansla doğru orantılıdır; gerilim değişim hızı arttıkça ve mesafe azaldıkça (C büyüdükçe) artar.

2. Bir kablodan geçen ortak mod (common-mode) akımı neden diferansiyel mod akımından daha tehlikelidir?
   A) Daha yüksek frekanslı olduğu için
   B) Tüm iletkenlerden aynı yönde akıp kablonun tamamını anten gibi kullandığı için
   C) Yalnızca doğru akımda görüldüğü için
   D) Toprak iletkenini hiç kullanmadığı için
   **Doğru cevap:** B — Diferansiyel mod akımın manyetik alanı gidiş-dönüş iletkenlerinde büyük ölçüde sönümlenir. Ortak mod akım ise bütün iletkenlerden aynı yönde akarak kabloyu etkin bir monopole antene dönüştürür; birkaç µA bile ışıma limitlerini aşabilir.

## Bölüm 02 — Emisyon Ölçümü ve Standartlar

*CISPR, EN 55032 ve FCC limitleri; iletim ve ışıma bantları, LISN, alıcı ve yarı yansımasız oda. Bu ders eğitim amaçlıdır; geçerli sürüm resmî standarttadır.*

### 02·1 — Kural Kitabı: CISPR, EN 55032, FCC (00:59)

Emisyon ölçümü belirli bir standardın tarif ettiği düzenekle yapılır. Çoklukla karşılaştığımız CISPR 32, Avrupa'da EN 55032 adıyla yürürlüktedir ve çoklu ortam cihazlarının emisyon limitlerini belirler. Sınıf B, ev ve ofis gibi yaşam alanları için daha sıkıdır; sınıf A ise endüstriyel ortamlar içindir ve tipik olarak on desibel daha gevşektir. ABD'de Federal Communications Commission, yani FCC, Part 15 kapsamında sınıf B cihazlar için hem iletim hem ışıma limitleri koyar. Limitler, uygun sürüm ve cihaz sınıfına göre değişir; bu dersteki değerler eğitim amaçlı özetlerdir. Sertifikasyon için daima geçerli standart sürümü ve akredite laboratuvar geçerlidir. Avrupa Birliği'nde EMC Direktifi 2014/30/EU, radyo ekipmanı için ise Kırmızı Direktif 2014/53/EU emisyon ve bağışıklık gereklerini düzenler; üretici uygunluk beyanı ve teknik dosya hazırlar.

### 02·2 — İletim Bandı: 150 kHz – 30 MHz (00:53)

İletilen emisyon, cihazın güç veya ağ portundan kabloya verdiği radyo frekansı gürültüsüdür ve yüz elli kilohertz ile otuz megahertz arasında ölçülür. Ölçüm için hat empedansı sabitleme ağı, yani LISN kullanılır: elli mikrohenri ve elli ohm ile cihaza standart bir yük görürken, alıcıya da gürültüyü besler. CISPR 32 sınıf B için ana şebeke portunda kuazi-tepe limiti orta bantta elli altı, beş megahertz üzerinde altmış dB mikrovolttur; ortalama dedektör limiti bunun on desibel altındadır. Yüz elli ile beş yüz kilohertz arasında limit frekansın logaritmasıyla doğrusal azalır. Ölçümde çözünürlük bant genişliği dokuz kilohertzdir. Ölçüm sırasında LISN'in toprağı ölçüm odasının referans düzlemine kısa ve geniş bir bağlantıyla oturtulur; alıcı bandı tararken tepe ve ortalama değerler ayrı ayrı kaydedilir.

### 02·3 — Işıma Bandı: 30 MHz – 1 GHz (00:43)

Işınan emisyon, cihazın çevreye elektromanyetik dalga olarak yaydığı enerjidir. Ölçüm otuz megahertzden başlar; üst sınır cihazın içindeki en yüksek frekansa göre bir, beş hatta altı gigahertze kadar çıkabilir. CISPR 32 sınıf B için üç metrede ölçülen sınır, otuz ile iki yüz otuz megahertz arasında kırk, iki yüz otuz megahertz ile bir gigahertz arasında kırk yedi dB mikrovolt bölü metredir. On metrede aynı limitler on desibel daha düşüktür. Ölçümde alıcı anteni yatay ve dikey kutuplanmada, bir ila dört metre yükseklikte taranır ve cihaz dönen bir masa üzerinde üç yüz altmış derece çevrilir. Bir gigahertz üzerinde çözünürlük bant genişliği bir megahertze çıkar.

### 02·4 — Ölçüm Odası: Sessiz Laboratuvar (00:45)

Doğru bir ışıma ölçümü, dış dünyadan gelen yayınların bastırıldığı bir ortam ister. Yarı yansımasız oda, duvarları ve tavanı ferrit karolar ve piramit sünger soğurucularla kaplı, zemini ise iletken bir düzlem olan bir odadır. Zemin yansıması bilinçli olarak korunur; böylece cihazdan doğrudan gelen dalga ile zeminden yansıyan dalga, açık saha ölçümüne benzer biçimde girişim yapar. Odanın geçerliliği, normalize saha zayıflaması ölçümüyle düzenli olarak doğrulanır. Alıcı, dar bantlı ve hassas bir spektrum analizörüdür; anten faktörü, kablo kaybı ve ön yükselteç kazancı hesaba katılarak saha şiddetine çevrilir. Ortam gürültüsü limitin altında olmalıdır. Bu ders kapsamındaki kurulumlar öğretici bir özet sunar.

### Mini Test — Bölüm 02

1. İletilen emisyon ölçümünde LISN (hat empedansı sabitleme ağı) kullanılmasının temel amacı nedir?
   A) Cihazın gerilimini yükseltmek
   B) Cihaza standart ve tanımlı bir yük empedansı sunarken gürültüyü ölçüm alıcısına aktarmak
   C) Şebeke gürültüsünü tamamen yok etmek
   D) Ölçüm odasının sıcaklığını sabit tutmak
   **Doğru cevap:** B — LISN (50 µH / 50 Ω V-ağı) EUT portunda standardın öngördüğü empedansı tanımlar, şebekeye giden RF gürültüsünü bloke eder ve EUT gürültüsünü 50 Ω alıcı portuna yönlendirir. Ölçümlerin tekrarlanabilir olmasını sağlar.

2. CISPR 32 sınıf B ışıma limiti 3 m’de 30–230 MHz için 40 dBµV/m ise, 10 m’deki eşdeğer limit yaklaşık kaç dBµV/m olur?
   A) 30 dBµV/m
   B) 40 dBµV/m
   C) 50 dBµV/m
   D) 20 dBµV/m
   **Doğru cevap:** A — Uzak alanda alan şiddeti mesafeyle 1/d azalır; 10 m’ye çıkınca 20·log₁₀(10/3) ≈ 10,5 dB düşüş olur. Standart bunu 10 dB’lik farkla yansıtır: 3 m’de 40, 10 m’de 30 dBµV/m.

## Bölüm 03 — Topraklama ve Bonding

*Toprak sonsuz bir çukur değildir; frekansa bağlı empedansı olan bir dönüş yoludur. Yıldız, çok nokta ve hibrit topraklama, ground loop ve düşük endüktanslı bonding.*

### 03·1 — Toprak Ne Demek? (00:51)

Toprak kelimesi en çok yanlış anlaşılan kavramlardan biridir. Aslında üç ayrı şeyden söz ederiz: elektrik güvenliği için koruma toprağı, devrelerin gerilim referansı olan sinyal toprağı ve mekanik yapıyı oluşturan şasi ya da gövde toprağı. Hiçbiri sihirli biçimde sıfır volt değildir. Bir iletkenin toprağa bağlanmış olması, üzerinde gerilim düşmeyeceği anlamına gelmez; çünkü her iletkenin endüktansı ve direnci vardır. Yüksek frekansta toprak bağlantısının empedansı çoğunlukla endüktif hale gelir ve akım en kısa, en geniş yüzeyden dönmek ister. Bu yüzden topraklamayı bir nokta değil, tasarlanmış bir dönüş yolu olarak düşünmeliyiz. Sahada toprak direnci ölçülürken doğru frekansı seçmek gerekir; elli hertzde düşük görünen bir bağlantı, megahertzde onlarca ohm empedans gösterebilir.

### 03·2 — Yıldız, Çok Nokta, Hibrit (00:42)

Düşük frekanslarda, yani kabaca otuz kilohertzin altında, tek noktalı yıldız topraklama avantajlıdır: her devrenin dönüş akımı ayrı bir iletkenle tek bir referans noktasına gelir ve iki devre aynı toprak iletkenini paylaşmadığı için ortak empedans kuplajı oluşmaz. Ses devrelerinde duyulan uğultunun çoğu bu paylaşılan dönüşten doğar. Yüksek frekansta ise yıldız bağlantının uzun ince telleri endüktans yüzünden yüksek empedans gösterir. Bu bölgede çok noktalı topraklama, yani her devrenin en yakın noktadan geniş bir şasi düzlemine bağlanması tercih edilir. Hibrit yaklaşım ikisini birleştirir: düşük frekans için yıldız referans, yüksek frekans için şasiye çok noktalı bağlantı.

### 03·3 — Toprak Döngüsü (Ground Loop) (00:54)

İki cihaz farklı noktalardan toprağa bağlandığında, aralarındaki toprak iletkeni ve sinyal kablosu bir halka oluşturur. Değişen bir manyetik alan bu halkanın içinden geçtiğinde Faraday yasasına göre bir gerilim endüklenir: V eşittir eksi d phi bölü dt. Elli hertzlik şebeke akımları bu halkada milivolt düzeyinde uğultu üretebilir; bu da mikrovolt düzeyindeki sensör sinyallerinin yanında devasa kalır. Çözümler halkayı küçültmek, yıldız topraklama veya izolasyon kullanmak, sinyali diferansiyel olarak taşımak, ortak mod şok bobini eklemek ve ekranı doğru sonlandırmaktır. Toprak döngüsünü kesmek güvenlik toprağını kesmek değildir; sinyal referansını ayırmaktır. Toprak döngüsünü teşhis etmenin basit bir yolu, şüpheli kabloyu bir akım transformatöründen geçirip elli hertz ve harmoniklerindeki akımı izlemektir; akım toprak iletkeninden akıyorsa döngü vardır.

### 03·4 — Bonding: Düşük Empedanslı Bağlantı (00:41)

Bonding, metal kütleler arasında düşük empedanslı, kalıcı bir elektriksel bağlantı kurmaktır. Amaç tüm şasinin aynı potansiyele gelmesini sağlamak ve dönüş akımlarına geniş, kısa bir yol sunmaktır. Burada belirleyici olan dirençten çok endüktanstır: ince ve uzun bir telin endüktansı yaklaşık milimetre başına bir nanohenriye yaklaşır. Yüz milimetrelik bir tel yüz megahertzde yaklaşık atmış üç ohm empedans gösterir; oysa geniş ve kısa bir örgülü şerit bunun çok altındadır. Bu yüzden kablo ekranı gövdeye damlama teliyle değil, üç yüz altmış derece sarılan bir kelepçeyle bağlanır. Boyalı yüzeyler kazınır, cıvatalar sıkılanır ve bağlantılar korozyona karşı korunur.

### 03·5 — Döngü Alanı: Sessiz Anteni Küçültmek (00:49)

Bir devrede gidiş ve dönüş akımı arasındaki mesafe, farkında olmadan bir halka anteni çizer. Bu halkadan geçen değişen manyetik alan gerilim endükler; halkadan akan akım da aynı halkadan manyetik alan yayar. Işıma verimi frekansın karesi ve halka alanıyla doğru orantılıdır. Bu yüzden döngü alanını yarıya indirmek, aynı akım ve frekansta ışımayı altı desibel azaltır. Pratikte bunun anlamı şudur: sinyal iletkenini dönüş iletkeninin hemen yanından götürün, çift burgu kullanın, düzlem üzerinden atlayan izlerden kaçının ve kablo demetlerini kapatın. Dönüş yolunu bilmek, sorunun yarısını çözmektir. Aynı mantıkla baskı devrede bir iz ile altındaki toprak düzlemi arasındaki mesafe de halkayı belirler; bu yüzden yüksek hızlı izler ince dielektrikle düzleme yakın yürütülür.

### Mini Test — Bölüm 03

1. Bir ses sisteminde 50 Hz uğultunun kaynağı olarak iki cihaz arasındaki toprak döngüsü gösteriliyor. Aşağıdakilerden hangisi bu döngüyü kesmeye yönelik doğru bir çözümdür?
   A) Güvenlik toprağını tamamen sökmek
   B) Sinyali diferansiyel olarak taşımak veya yıldız topraklama kullanmak
   C) Sinyal kablosunu daha uzun ve daha kalın seçmek
   D) Şasi bağlantılarını boyayarak yalıtmak
   **Doğru cevap:** B — Diferansiyel taşıma, ortak moddaki toprak gürültüsünü reddeder; yıldız topraklama ise ortak dönüş iletkenini ayırarak halkayı açar. Güvenlik toprağını kaldırmak hem tehlikelidir hem de yeni bir güvenlik sorunu yaratır.

2. Yüksek frekanslı (RF) bağlantılarda bonding için geniş, kısa ve örgülü bir şerit kullanılmasının nedeni nedir?
   A) Estetik görünmesi ve daha hafif olması
   B) Yüksek frekansta bağlantı empedansını direnç değil endüktans belirlediği için endüktansı küçültmesi
   C) Yalnızca doğru akım taşıyabilmesi
   D) Isı iletkenliğinin daha yüksek olması
   **Doğru cevap:** B — İnce uzun bir telin endüktansı yaklaşık 1 nH/mm’dir; 100 mm’de 100 nH, 100 MHz’de yaklaşık 63 Ω empedans demektir. Geniş ve kısa şerit/örgü, akımın geniş yüzeyden akmasını sağlayarak endüktansı ve dolayısıyla RF empedansını düşürür.

## Bölüm 04 — Ekranlama

*Faraday kafesinden gerçek kutulara: ekranlama etkinliği, deri derinliği, açıklık rezonansları, dikişler, ferritler ve ekran sonlandırma.*

### 04·1 — Faraday Kafesi: İçeride Sıfır Alan mı? (00:50)

Michael Faraday, on dokuzuncu yüzyılın otuzlu yıllarında yaptığı deneylerde iletken bir kafesin içine yerleştirdiği elektroskobun dışarıdaki yüklerden etkilenmediğini gösterdi. Bugün buna Faraday kafesi diyoruz. İletken yüzeydeki serbest elektronlar dış alana tepki vererek yeniden dağılır ve kafesin iç hacminde alanı büyük ölçüde sıfırlar. Ama gerçek bir kutu kusursuz değildir: havalandırma delikleri, kapı dikişleri, kablo girişleri ve ekranı delip geçen her iletken bu bütünlüğü bozar. Üstelik yalnızca elektrik alanı değil, düşük frekanslı manyetik alan da gövdeyi kolayca geçer. Yani ekranlama bir kutu almakla değil, bütünlüğü korumakla ilgilidir. Kafesin içindeki elektronik, kafesin kendi yükünü ve dışarıdaki statik alanı hissetmez; ancak kafesin içine giren güç ve haberleşme kabloları bu korumayı delip geçebilir.

### 04·2 — Ekranlama Etkinliği (SE) (00:54)

Bir ekranın başarımını ekranlama etkinliği ile ölçeriz: SE, ekran yokken ve varken ölçülen elektrik alanlarının oranının yirmi logaritma on katıdır. Yüksek frekansta bu etkinlik iki temel mekanizmadan gelir: yansıma ve soğurma. Soğurma, alanın iletkenin içine girerken deri derinliği denilen bir mesafede üstel olarak sönümlenmesidir. Bakırda deri derinliği yaklaşık altmış altı milimetre bölü frekansın kareköküdür; bir megahertzde sıfır virgül sıfır altı altı milimetre, yüz megahertzde onda birine düşer. Her deri derinliği yaklaşık sekiz virgül yedi desibel soğurma demektir. Yansıma ise düşük frekansta baskındır; manyetik alan için zayıftır. Yansıma kaybı, gelen dalganın empedansı ile metalin yüzey empedansı arasındaki orana bağlıdır; uzak alanda dalga empedansı frekansla arttıkça elektrik alan ekranlaması genellikle güçlenir.

### 04·3 — Açıklıklar, Dikişler ve Rezonans (00:45)

Bir ekranın en zayıf noktası genellikle en büyük açıklığıdır. Küçük bir delik ya da ince uzun bir yarık, gelen dalganın bir kısmını içeri sızdırır. Sızıntı, açıklığın en uzun boyutunun dalga boyuna oranıyla büyür; yaklaşık olarak λ bölü iki d'nin yirmi logaritması kadar bir zayıflama düşünülür. Açıklığın boyu yarım dalga boyuna ulaştığında yarık bir yuva antene dönüşür ve ekranlama etkinliği neredeyse sıfıra iner. Bir gigahertzde dalga boyu otuz santimetredir; beş santimetrelik bir yarık on beş santimetrelik yarım dalgaya hiç de uzak değildir. Aynı boyutta birden çok delik zayıflamayı delik sayısıyla daha da kötüleştirir. Çözüm, dikişleri iletken conta ile kapatmak, delikleri küçültmek ve havalandırmayı petek dalga kılavuzlarıyla yapmaktır.

### 04·4 — Ferrit ve Ekran Sonlandırma (00:44)

İyi bir ekran, doğru sonlandırılmadığında işe yaramaz. Kablo ekranı gövdeye yalnızca bir damlama teliyle bağlanırsa, bu telin endüktansı yüksek frekanslarda ekranı şasiye bağlamaz; içeriden akan ortak mod akım gövdeye geçemeden dışarı sızar. Doğru uygulama, ekranı konnektörün metal arka kabuğuna üç yüz altmış derece sarılan bir kelepçeyle bağlamaktır. Ekranlama etkinliği düşük frekansta iki uçtan topraklama, yüksek frekansta ise ekran boyunca her yerde kesintisiz şasi bağlantısı ister. Ferrit boncuk ve klipsler ise ekran değildir; kablo üzerindeki yüksek frekanslı ortak mod akıma dirençli empedans ekleyerek onu ısıya çevirir. Ferrit, ekranın tamamlayıcısıdır, yerine geçmez.

### Mini Test — Bölüm 04

1. Bakır bir ekranda 1 MHz’deki deri derinliği yaklaşık 0,066 mm olduğuna göre 100 MHz’de yaklaşık kaç mm olur?
   A) 0,0066 mm
   B) 0,066 mm
   C) 0,66 mm
   D) 6,6 mm
   **Doğru cevap:** A — δ = 66 / √f(Hz) mm (bakır) ilişkisiyle frekans 100 kat artınca deri derinliği √100 = 10 kat azalır: 0,066 / 10 = 0,0066 mm. Yüksek frekansta alan iletkenin çok daha ince bir yüzey tabakasında hapsolur.

2. Bir metal kutunun kapağında 1 GHz’de (λ = 30 cm) boyu 15 cm’ye yaklaşan bir yarık varsa ne olur?
   A) Ekranlama etkinliği artar, çünkü yarık alanı hapseder
   B) Yarık yarım dalga rezonansına yaklaşır ve yuva anten gibi davranarak ekranı büyük ölçüde etkisiz bırakır
   C) Yalnızca manyetik alan geçer, elektrik alan geçmez
   D) Yarık yalnızca 50 Hz’de sorun olur
   **Doğru cevap:** B — En uzun boyutu λ/2’ye ulaşan yarık bir yuva antene dönüşür; rezonansta ekranlama etkinliği neredeyse sıfıra düşer. Bu yüzden dikişler conta ile kapatılır ve havalandırma açıklıkları küçük tutulur.

## Bölüm 05 — Filtreler

*Ekleme kaybı, ortak ve diferansiyel mod filtreleri, ferrit boncuklar, LC ve Pi devreleri, feedthrough kapasiteler ve panel filtreleri.*

### 05·1 — Filtre Neyi Süzer? (00:56)

Filtre, istenmeyen frekansları geçirmeden istenen sinyali korumaya yarar. EMC'de filtrenin başarımı ekleme kaybı ile ifade edilir: filtre takılmadan önce ve takıldıktan sonra yükte ölçülen gerilimlerin oranının yirmi logaritması. Yirmi desibel ekleme kaybı, gürültünün gerilimini on kat azaltmak demektir. Etkili bir filtre, gürültü kaynağına değil, gürültünün cihazın dışına çıktığı ya da içeri girdiği sınıra, yani kutu girişine yerleştirilir. Aksi halde filtre ile konektör arasındaki kablolar gürültüyü yeniden anten gibi yayar. Ayrıca filtrenin giriş ve çıkış iletkenleri birbirine yaklaşırsa gürültü filtreyi atlayarak kuplaj yapar. Filtre tasarımı, kaynak ve yük empedanslarını da hesaba katmak zorundadır. Filtre seçerken yalnızca ekleme kaybı eğrisine değil, anma akımına, gerilime, sıcaklığa ve güvenlik sertifikasına da bakmak gerekir; yanlış seçilmiş bir filtre ısınır ya da doyuma gider.

### 05·2 — Common-Mode ve Diferansiyel Filtreler (00:43)

Ortak mod ve diferansiyel mod gürültü farklı filtreler ister. Ortak mod şok bobininde iki sargı aynı çekirdek üzerine sarılır: diferansiyel akımın manyetik akıları birbirini götürürken, ortak mod akımın akıları toplanır ve bobin yüksek bir empedans gösterir. Küçük kaçak endüktansı ise diferansiyel moda da bir miktar bastırma sağlar. Diferansiyel mod gürültü için hatlar arasına bağlanan X kapasiteleri, ortak mod için hatlardan toprağa bağlanan Y kapasiteleri kullanılır. Y kapasiteleri şebeke frekansında kaçak akım oluşturur ve güvenlik standardıyla sınırlıdır. Bu yüzden seçimleri yalnızca filtre karakteristiğine göre değil, kaçak akım, gerilim dayanımı ve güvenlik kurallarına göre yapmak gerekir.

### 05·3 — Ferrit Boncuk: Kayıplı İndüktör (00:53)

Ferrit boncuk, yüksek frekansta kayıplı hale gelen küçük bir indüktördür. Empedansı bir gerçek ve bir sanal bileşenden oluşur: Z eşittir R artı j X. Düşük frekansta bobin gibi davranır; belirli bir frekansın üzerinde ise dirençli bileşen baskın çıkar ve yüksek frekanslı akımı gerçekten soğurur, ısıya çevirir. Bu yüzden ferrit bir ekran değil, bir kayıp elemanıdır. Seçim yaparken hedef frekanstaki empedans değerine, çalışma akımına ve sıcaklığa bakmak gerekir. Doğru akım arttıkça çekirdek doyuma yaklaşır ve empedans düşer; bu yüzden büyük gövdeli boncuk her zaman daha iyi değildir. Ayrıca boncuğu kablo demetine klipslemek, yalnızca o kablodan geçen ortak mod akıma etki eder. İki farklı ferrit boncuğun aynı empedansı farklı frekanslarda verebileceğini unutmayın; seçimde mutlaka hedef gürültü frekansındaki eğriye bakılır.

### 05·4 — LC, Pi ve Merdiven Filtreler (00:46)

Pasif alçak geçiren filtrelerin kesim dikliği mertebesiyle belirlenir: birinci mertebe her on kat frekansta yirmi, ikinci mertebe kırk, üçüncü mertebe altmış desibel bastırma sağlar. İkinci mertebe bir LC filtresinin köşe frekansı iki pi kök içinde L çarpı C'dir. Ancak keskin bir kesim dikliği bedava gelmez: kaynak ve yük empedansıyla birleşen LC devresi rezonans yapabilir ve bastırmak yerine belirli bir frekansta gürültüyü yükseltebilir. Bu yüzden sönümleme direnci veya kayıplı ferrit gerekir. Gerçek kapasitörlerin eşdeğer seri endüktansı ve direnci, yüksek frekansta filtreyi kendi kendine kısa devre ettirebilir. Pi filtre, iki kapasite arasına bir seri eleman koyarak hem giriş hem çıkışta düşük empedans sağlar.

### 05·5 — Panel Filtresi ve Feedthrough (00:44)

Kutu içine giren her kablo bir giriş kapısıdır. Bu yüzden filtre tam olarak kablonun metal gövdeyi deldiği noktada, yani panel üzerinde olmalıdır. Feedthrough kapasite, iletkeni çevreleyen metal bir gövdeyle toprağa çok düşük endüktanslı bir yol sunar; sinyal hattı içeri girerken yüksek frekanslı gürültü doğrudan şasiye dren edilir. Filtreli konnektörler aynı ilkeyi çok sayıda pim için tekrarlar. Panel filtresinin metal gövdesi şasiye geniş bir yüzeyle ve kısa vidalarla bağlanmalıdır; uzun bir toprak teli tüm kazancı siler. Giriş kablosu ile çıkış kablosu birbirinden ayrılmalı, filtrenin toprağı ile şasi arasında gerilim farkı bırakılmamalıdır. Böylece filtre, kutunun ekranıyla birlikte tek bir bariyer gibi çalışır.

### Mini Test — Bölüm 05

1. İkinci mertebe bir alçak geçiren LC filtresi, köşe frekansının çok üzerinde her on kat frekans artışında yaklaşık kaç dB bastırma sağlar?
   A) 20 dB
   B) 40 dB
   C) 60 dB
   D) 10 dB
   **Doğru cevap:** B — n. mertebe bir filtrenin asimptotik eğimi 20·n dB/dekattır. İkinci mertebe (LC) için 40 dB/dekad, üçüncü mertebe (Pi/LC+RC) için 60 dB/dekad olur. Parazitikler ve rezonans bu ideal eğimi sınırlayabilir.

2. Ortak mod şok bobinin diferansiyel akıma karşı düşük empedans göstermesinin nedeni nedir?
   A) Sargıların farklı çekirdeklerde olması
   B) Diferansiyel akımın iki sargıdaki manyetik akılarının birbirini götürmesi
   C) Yalnızca doğru akımda çalışması
   D) İçinde bir kapasitör bulunması
   **Doğru cevap:** B — Ortak mod şokta iki sargı aynı çekirdeğe ters yönde sarılır. Diferansiyel (gidiş-dönüş) akımın akıları birbirini götürür ve çekirdek doyuma gitmez; ortak mod akımın akıları ise toplanarak yüksek endüktanslı bir empedans oluşturur.

## Bölüm 06 — Kablolar, Konektörler, Yerleşim

*Çift burgu, ekranlı kablo ve 360 derece sonlandırma, döngü alanı, kablo ayrımı, konektör pini yerleşimi ve demet yönlendirme.*

### 06·1 — Çift Burgu ve Dengeli Hat (00:56)

Bir sinyal iletkeni ile dönüş iletkeni ayrı ayrı döşendiğinde aralarında geniş bir halka kalır ve dış manyetik alan bu halkada gerilim endükler. Çift burgu, iki iletkeni düzenli aralıklarla birbirinin etrafına sararak bu halkaları çok küçük ve birbirine zıt yönlü hale getirir. Dışarıdan gelen düzgün bir manyetik alanın endüklediği gerilimler ardışık burgularda birbirini götürür. Ayrıca iki iletkenin toprağa göre empedansları eşitse, ortak mod gürültüsü diferansiyel bir hataya dönüşmeden reddedilir. Ethernet, CAN ve RS-485 gibi haberleşmeler bu yüzden çift burgu ve diferansiyel sinyal kullanır. Burgu adımı düzenli olmalı ve konnektörlere kadar bozulmadan devam etmelidir. Burgu adımı ne kadar sıkı olursa halkalar o kadar küçülür, ama iletkenler arası kapasite artar ve karakteristik empedans düşer; bu yüzden kablolar haberleşme standardının belirlediği empedansa göre üretilir.

### 06·2 — Ekranlı Kablo: 360° Sonlandırma (00:41)

Ekranlı kabloda folyo ya da örgü, içerideki iletkenleri elektrik alanından korur. Ama ekranın kendisi de üzerinde ortak mod akım taşıyan bir iletkendir. Ekranı konnektörden çıkarıp yüz milimetrelik ince bir damlama teliyle şasiye bağlarsanız, bu tel yaklaşık yüz nanohenri endüktans ekler; yüz megahertzde bu yüzden altmış üç ohm empedans demektir ve yüksek frekanslı akım artık şasiye geçemez. Doğru yöntem, ekranı konnektörün metal arka kabuğuna üç yüz altmış derece saran bir kelepçeyle bağlamaktır. Düşük frekansta ekranı tek uçtan topraklamak döngü akımını önler; yüksek frekansta ise iki uçtan ve mümkünse ara noktalardan kesintisiz şasiye bağlamak gerekir.

### 06·3 — Döngü Alanı ve Yerleşim (00:49)

Kablajda EMC'nin altın kuralı şudur: akımın döndüğü yolu bil ve halkayı küçült. Sinyal kablosu ile dönüş iletkeni yan yana gitmeli, güç kablolarıyla duyarlı sinyal kabloları arasında mesafe bırakılmalıdır. Manyetik kuplaj mesafeyle hızla azalır; kesişme zorunluysa kabloları doksan derece çaprazlamak ortak alanı en aza indirir. Uzun kablolar şasiden uzakta, havada asılı değil, iletken bir yüzeye yakın ve onun üzerindeki yarıklardan uzak yürütülmelidir. Motor ve anahtarlama kabloları için ayrı demet ve ekran tercih edilir. Kabloyu bir anten gibi düşünmek, hem ışımayı hem de bağışıklığı aynı anda iyileştirir. Kablo uzunluğu yarım dalga boyuna yaklaştıkça rezonans verimi artar; bu yüzden yüz megahertz civarında bir metre mertebesindeki kablolar en güçlü ışıma kaynaklarıdır.

### 06·4 — Konektörler ve Ayırma (00:53)

Konektör, kablonun gövdeye girdiği sınırdır ve çoğu zaman EMC'nin en zayıf halkasıdır. Metal gövdeli konektörün arka kabuğu şasiye geniş yüzeyle bağlanmalı; plastik konektörlerde ise ekran sürekliliği özel olarak tasarlanmalıdır. Pim yerleşiminde yüksek hızlı veya gürültülü sinyallerin yanına toprak pimleri konur, böylece dönüş yolu kısalır ve komşu pimlere kuplaj azalır. Duyarlı analog girişler ile anahtarlamalı güç pimleri aynı sırada karıştırılmaz. Konektörün hemen arkasına yerleştirilen ESD diyotları ve küçük kapasiteler, gelen darbeleri cihazın içine girmeden şasiye yönlendirir. Bu koruma elemanlarının toprak bağlantısı ne kadar kısaysa o kadar etkilidir. Konektörde kullanılmayan pimler toprağa bağlanabilir veya sinyal pimlerinin arasına toprak yerleştirilebilir; bu basit önlem yüksek frekansta kuplajı belirgin biçimde düşürür.

### Mini Test — Bölüm 06

1. Ekranlı bir kablonun ekranı şasiye 100 mm’lik ince bir “pigtail” (damlama teli) ile bağlanıyor. Bu bağlantının 100 MHz’deki yaklaşık endüktif empedansı nedir? (1 nH/mm)
   A) 0,63 Ω
   B) 6,3 Ω
   C) 63 Ω
   D) 630 Ω
   **Doğru cevap:** C — L ≈ 100 mm × 1 nH/mm = 100 nH. X_L = 2πfL = 2π·10⁸·100·10⁻⁹ ≈ 62,8 Ω. Bu yüksek empedans, yüksek frekanslı ortak mod akımın ekrandan şasiye geçmesini engeller; bu yüzden 360° kelepçe kullanılır.

2. Düzenli çift burgu (twisted pair) kablo manyetik kuplajı neden azaltır?
   A) İletkenlerin direncini sıfıra indirdiği için
   B) Ardışık burguların oluşturduğu küçük halkalarda endüklenen gerilimlerin birbirini götürmesi sayesinde
   C) Kabloyu elektriksel olarak yalıttığı için
   D) Yalnızca yüksek gerilimlerde çalıştığı için
   **Doğru cevap:** B — Burgu, gidiş-dönüş halkasını küçük ve zıt yönlü alt halkalara böler. Düzgün bir dış manyetik alanın bu halkalarda endüklediği gerilmeler toplamda birbirini götürür; bu nedenle manyetik girişime karşı etkilidir.

## Bölüm 07 — PCB'de EMC

*Dönüş yolu, katman yığını, referans düzlemleri, decoupling, saat sinyalleri, 3W kuralı, 20H kuralı ve kenar ışıması.*

### 07·1 — Dönüş Yolu: Akım Nereden Döner? (00:49)

Bir izden akan akım, kaynağına mutlaka bir yoldan geri dönmek zorundadır. Doğru akımda ve düşük frekansta en düşük dirençli yolu, yani en kısa yolu seçer. Yüksek frekansta ise en düşük endüktanslı yolu seçer ve bu yol genellikle sinyal izinin hemen altındaki referans düzleminden geçer. Eğer toprak düzlemini bir yarıkla keserseniz, dönüş akımı bu boşluğun etrafından dolaşmak zorunda kalır; halka alanı büyür, empedans artar, ışıma ve karışma çoğalır. Bu yüzden yüksek hızlı izlerin altındaki referans düzlemi kesintisiz olmalı, katman geçişlerinde ise dönüş akımına yakın bir toprak viası bırakılmalıdır. Katman değiştiren bir iz, dönüş akımını da yanında taşımak zorundadır; sinyal viasının hemen yanına konan bir toprak viası bu geçişi kısa ve düşük endüktanslı yapar.

### 07·2 — Katman Yığını ve Referans Düzlemleri (00:44)

İki katmanlı bir kartta tüm dönüş akımları sınırlı sayıda yoldan geçmek zorunda kalır; bu yüzden dört katmanlı yığın EMC için büyük bir sıçrama sağlar. Sık kullanılan yığın sinyal, toprak, güç ve sinyal sırasıdır: her sinyal katmanı bir düzleme komşudur ve dönüş akımı hemen yanındaki düzlemde akar. Yığının dış katmanlarında mikroşerit, iç katmanlarda şerit hat oluşur; şerit hatlar daha iyi ekranlanır. Güç düzlemini kart kenarından dielektrik kalınlığının yirmi katı kadar içeri çekmek, kenardan dışarı sızan alanı azaltır. Kart kenarı boyunca toprak dikiş viası dizilerek iki toprak düzlemi kenarda birbirine dikilir ve kenar ışıması sınırlanır. Konnektörler kenara yakın ve dönüş bağlantısı kısa yerleştirilir.

### 07·3 — Decoupling ve Güç Dağıtımı (00:46)

Bir entegrenin anahtarlama anında çektiği kısa süreli akım, besleme düzleminden hemen karşılanmazsa gerilim çöker ve gürültü bütün karta yayılır. Decoupling kapasitörü bu akımı yerinde depolar, ama yalnızca bağlantı halkası yeterince küçükse. Kapasitörün lehim pedleri, viası ve düzleme inişi ek endüktans katar; birkaç milimetrelik gereksiz iz, kapasitörün yüksek frekans performansını siler. Bu yüzden kapasitörü mümkün olduğunca pine yakın koymak, viası doğrudan pede indirmek ve toprak dönüşünü kısa tutmak gerekir. Farklı değerlerdeki kapasitörler farklı frekans bölgelerini hedefler; ferrit boncuk ise güç rayları arasında yüksek frekanslı gürültüyü ayırır. Analog, dijital ve RF bölümleri düzlem üzerinde ayrı bölgelerde tutulur.

### 07·4 — Saat Sinyalleri, 3W ve Kenar Işıması (00:54)

Saat sinyalleri EMC'nin en inatçı kaynaklarındandır; çünkü keskin kenarları yüzlerce harmonik üretir ve bu harmonikler kart üzerindeki her izi antene çevirebilir. Saat izlerini kısa tutmak, bir düzlem üzerinde yürütmek, kenarlardan ve konnektörlerden uzaklaştırmak ve kaynak ucuna seri sonlandırma direnci eklemek temel önlemlerdir. Komşu izler arasındaki karışmayı azaltmak için 3W kuralı kullanılır: iz merkezleri arasındaki mesafe iz genişliğinin en az üç katı olmalıdır. Yüksek hızlı çiftler diferansiyel olarak, eşit uzunlukta ve düzlem referansı korunarak döşenir. Kristal ve osilatör çevresi koruma toprağıyla çerçevelenir ve altına başka izlerin geçmesine izin verilmez. Yayılı spektrum saati harmoniklerin tepe enerjisini birkaç kanala yayarak tepe ölçümünü düşürebilir; ancak komşu bantlarda gürültü tabanını yükselttiği için her sistemde uygun olmayabilir.

### Mini Test — Bölüm 07

1. Yüksek hızlı bir sinyal izinin altındaki toprak düzlemi bir yarıkla kesilirse en önemli sonuç ne olur?
   A) Dönüş akımı yarığın etrafından dolaşır; halka alanı ve endüktans büyür, ışıma ve karışma artar
   B) Sinyal hızı iki katına çıkar
   C) Yarık elektrik alanını tamamen engeller
   D) Toprak düzlemi yarıktan sonra gereksiz hale gelir
   **Doğru cevap:** A — Yüksek frekanslı dönüş akımı izin hemen altından akmak ister. Yarık bu yolu kesince akım detour yapar; döngü alanı ve endüktans büyür, empedans süreksizliği oluşur ve gürültü hem ışır hem de komşu izlere karışır.

2. PCB yerleşiminde “3W kuralı” hangi amacı taşır?
   A) Güç tüketimini üç kat azaltmak
   B) Komşu izler arasındaki kapasitif ve endüktif karışmayı (crosstalk) azaltmak için iz aralığını iz genişliğinin en az üç katı yapmak
   C) Kartın üç kat daha kalın olmasını sağlamak
   D) Saat frekansını üçe bölmek
   **Doğru cevap:** B — İzler arasındaki mesafe arttıkça karşılıklı kapasite ve endüktans hızla düşer. 3W kuralı (merkezden merkeze mesafe ≥ 3× iz genişliği) karışmayı yaklaşık %70 azaltır; kritik hatlarda 10W’a kadar çıkılabilir.

## Bölüm 08 — Bağışıklık (Immunity)

*ESD, EFT, surge ve RF bağışıklığı: IEC 61000-4 serisi, darbe enerjisi, koruma zinciri, demodülasyon ve performans kriterleri.*

### 08·1 — Bağışıklık ve EMC Direktifi (00:41)

Bir cihaz yalnızca az gürültü yaymakla kalmaz, aynı zamanda gürültüye dayanıklı olmak zorundadır. Avrupa Birliği'nin EMC Direktifi, bu iki yönü birlikte şart koşar: emisyon ve bağışıklık. Bağışıklık testleri IEC 61000-4 serisinde tanımlanır: elektrostatik deşarj için dört iki, hızlı geçici darbeler için dört dört, yıldırım benzeri surge darbeleri için dört beş, radyo frekansı ışıma için dört üç ve iletim yoluyla RF için dört altı. Her test bir performans kriteriyle değerlendirilir: normal çalışma, geçici bozulma ve kendiliğinden düzelme ya da kalıcı hasar yok. Bağışıklık, yazılım ve mekanik tasarımla birlikte sistemin bütününü ilgilendirir.

### 08·2 — ESD: 15 kV, 150 pF, 30 A (00:56)

İnsan vücudu küçük bir kapasitördür: IEC 61000-4-2 modelinde yüz elli pikofarad ve üç yüz otuz ohm ile temsil edilir. Sekiz kilovoltluk bir deşarjın enerjisi yarım C V kare formülüyle dört virgül sekiz milijoule, tepe akımı ise otuz amper civarındadır. Bu darbe saniyenin yüzde birinden daha kısa sürede yükselir; yani içerdiği çok yüksek frekanslar her şeyi bir anten gibi kullanır. Standart seviyeler temas deşarjında iki, dört, altı ve sekiz kilovolt, hava deşarjında on beş kilovolta kadar çıkar. Koruma zinciri tipik olarak konektörde TVS diyodu, kısa bir seri direnç veya ferrit, veri hattı için küçük bir kapasite ve şasiye kısa toprak bağlantısı içerir. TVS diyodunun kırpma gerilimi normal çalışma geriliminin üzerinde seçilir; ters yönde normal sinyali bozmamalı, darbe geldiğinde ise hızlıca iletime geçip enerjiyi toprağa akıtmalıdır.

### 08·3 — EFT ve Surge: Hızlı ve Güçlü (00:44)

Bağışıklık darbeleri iki farklı karakterde gelir. Elektriksel hızlı geçici darbe, yani EFT, röle ve motor gibi endüktif yüklerin anahtarlanmasıyla oluşan çok hızlı, kısa süreli bir darbe trenidir; standart beş bölü elli nanosaniyelik darbeyi iki buçuk ile yüz kilohertz tekrar hızında paketler halinde uygular. Surge ise şebeke anahtarlama ve yıldırım kaynaklı daha yavaş ama çok daha enerjik bir darbedir; açık devre gerilimi bir virgül iki bölü elli mikrosaniye, kısa devre akımı sekiz bölü yirmi mikrosaniye dalga biçimiyle tanımlanır. Koruma zincirinde gaz deşarj tüpü kaba enerjiyi, varistör orta seviyeyi, TVS diyodu ise hızlı ve hassas kırpmayı üstlenir; aralarındaki seri empedans koordinasyonu sağlar.

### 08·4 — RF Bağışıklığı ve Demodülasyon (00:57)

Yüksek frekanslı elektromanyetik alanlar, yalıtılmış iletkenler ve yarı iletken eklemler tarafından doğrultulabilir. Buna demodülasyon ya da audio rectification denir: amplifikatörün, sensörün veya analog dijital dönüştürücünün girişinden içeri sızan yüz megahertzlik bir taşıyıcı, içeride düşük frekanslı bir gürültüye dönüşür. Bu yüzden dört üç testi seksen megahertz ile bir gigahertz, gerekirse altı gigahertz arasında on volt bölü metre gibi alanlarla yapılır; dört altı testi ise yüz elli kilohertz ile seksen megahertz arasında kablolara iletim yoluyla RF enjekte eder. Çare, girişte ortak mod filtresi, yeterli ekranlama, dengeli hatlar ve her tümleşik devrenin besleme girişinde yerel decoupling kapasitesidir. Dengeli alıcı girişler ortak mod gürültüyü reddeder; ancak iki girişin empedansı farklıysa bu gürültü diferansiyel bir hataya dönüşür, bu yüzden direnç toleransları da önemlidir.

### Mini Test — Bölüm 08

1. IEC 61000-4-2 modeline göre 150 pF kapasite 8 kV’a yüklüyse deşarj enerjisi yaklaşık kaçtır?
   A) 4,8 mJ
   B) 4,8 µJ
   C) 48 mJ
   D) 0,48 J
   **Doğru cevap:** A — E = ½CV² = 0,5 × 150×10⁻¹² F × (8000 V)² = 0,5 × 150×10⁻¹² × 64×10⁶ = 4,8×10⁻³ J = 4,8 mJ. Enerji küçük görünse de 1 ns’den kısa yükselme süresi çok yüksek tepe akımı (≈30 A) yaratır.

2. Aşağıdaki darbelerden hangisi IEC 61000-4-5 “surge” testini tanımlar?
   A) 5/50 ns darbe treni, 2,5–100 kHz tekrar hızı
   B) 1,2/50 µs açık devre gerilimi ve 8/20 µs kısa devre akımı
   C) 0,7–1 ns yükselme süreli 150 pF/330 Ω deşarj
   D) 1 MHz sönümlü sinüzoidal darbe
   **Doğru cevap:** B — IEC 61000-4-5 surge dalga biçimi açık devrede 1,2/50 µs gerilim, kısa devrede 8/20 µs akımdır. 5/50 ns EFT (61000-4-4), 150 pF/330 Ω ise ESD (61000-4-2) modelidir.

## Bölüm 09 — Havacılık ve Savunma: DO-160G, MIL-STD-461G

*Havacılıkta çevresel ve EMC test haritası: DO-160G bölümleri, emisyon ve bağışıklık kategorileri, yıldırım ve ESD; MIL-STD-461G testleri ve platform matrisi. Eğitim amaçlı özet.*

### 09·1 — Havacılıkta EMC: DO-160G Haritası (00:49)

Havacılık ekipmanı, yerde ve havada karşılaşacağı tüm çevresel etkenlere birlikte dayanmak zorundadır. RTCA'nın yayımladığı DO-160 standardı bu aileyi tek bir belgede toplar; elimizdeki sürüm G, 2010 yılına aittir. Belgenin otuz civarındaki bölümü arasında sıcaklık, titreşim, nem, tuz sisi gibi klasik çevresel başlıkların yanında elektromanyetik başlıklar da vardır. On beşinci bölüm manyetik etkiyi, on altıncı bölüm güç girişini, on yedinci bölüm gerilim darbelerini, on sekizinci ve on dokuzuncu bölümler ise ses frekansı ve endüklenen sinyal bağışıklığını ele alır. Yirminci bölüm radyo frekansı bağışıklığı, yirmi birinci bölüm radyo frekansı emisyonu, yirmi ikinci bölüm yıldırım endüklenen geçici reaksiyonlar ve yirmi beşinci bölüm elektrostatik deşarjdır.

### 09·2 — DO-160G Bölüm 21: Emisyon Kategorileri (00:56)

Yirmi birinci bölüm, ekipmanın yaydığı iletim ve ışıma emisyonlarını sınırlar. İletilen emisyonlar yüz elli kilohertzden başlar; ışınan emisyonlar yüz megahertzden altı gigahertze kadar ölçülür ve uçaklardaki haberleşme, seyrüsefer ve GPS alıcılarını korumak için o frekanslarda çentikler bırakılır. Kategori, ekipmanın uçak içindeki konumuna ve alıcı antenlere uzaklığına göre seçilir: L kategorisi antenlerden uzak elektronik bölmeler için, M kokpit ve kabin gibi antenlerin doğrudan görüşünde olmayan yerler için, H ise dışarıda veya alıcı antenin doğrudan görüşünde olan ekipman içindir. B, P ve Q gibi ek kategoriler de özel yerleşimlere ve antenlere yakınlığa göre uygulanır. Kategori seçimi yalnızca konuma değil, kabloların antenlere yakınlığına ve uçağın tipine de bağlıdır; yanlış kategori seçmek ya gereksiz maliyet ya da sahada girişim demektir.

### 09·3 — DO-160G Bölüm 20 ve 22: Bağışıklık ve Yıldırım (00:48)

Yirminci bölüm, ekipmanın dış radyo frekansı alanlarına ve kablolarına iletim yoluyla binen RF akımlarına ne kadar dayandığını ölçer. Kategoriler B, D, F, G, L, R, S, T, W ve Y gibi harflerle tanımlanır ve alan seviyeleri frekansa göre değişir; örneğin B kategorisi yüz ile yedi yüz megahertz arasında yirmi volt bölü metre civarındadır. Yirmi ikinci bölüm yıldırımın endüklediği geçici reaksiyonları ele alır: pin enjeksiyonu ve kablo demeti testleri, A'dan M'ye dalga biçimi setleri ve bir ile beş arasında seviyelerle tanımlanır. Tek darbe, çoklu darbe ve çoklu patlama testleri sistemi hem hasara hem de işlevsel bozulmaya karşı sınar. Yirmi beşinci bölüm ise on beş kilovoltluk hava deşarjıyla ESD dayanımını ölçer.

### 09·4 — MIL-STD-461G: On Dokuz Test (01:00)

ABD Savunma Bakanlığı'nın MIL-STD-461 standardı, askeri platformlardaki alt sistemlerin EMI kontrolünü düzenler. G sürümü 2015 yılında yayımlanmıştır ve on dokuz test içerir: üç iletim emisyonu, on iletim bağışıklığı, üç ışıma emisyonu ve üç ışıma bağışıklığı testi. Bunların arasında güç hatlarında alçak frekans iletim emisyonu CE101, on kilohertz ile on megahertz arası CE102, gövde akımı bağışıklığı CS109, kablo demetine toplu enjeksiyon CS114, darbe uyarmalı CS115, sönümlü sinüzoidal geçici CS116, yıldırım için CS117 ve personel kaynaklı ESD için CS118 sayılabilir. Işıma tarafında RE102 elektrik alan emisyonu, RS103 elektrik alan bağışıklığı ve RS105 geçici elektromanyetik alan testi öne çıkar. G sürümü CS106'yı kaldırmış, CS117 ve CS118'i eklemiştir.

### 09·5 — Test Kurulumu: LISN, Anten, Alan (00:57)

Bu standartlardaki testler, tanımlı düzenekler olmadan anlamsızdır. İletim emisyonu ölçümünde elli mikrohenrilik bir LISN güç hatlarını alıcıya bağlar ve gövde bağlantısı kısa tutulur. Işıma ölçümünde çubuk, bikonik, log-periyodik ve boynuz antenler frekans bandına göre seçilir; ekipman iletken zemin üzerinde belirli bir yüksekliğe yerleştirilir ve kablolaj standart bir desenle yönlendirilir. RS103 gibi alan bağışıklığı testlerinde ise kablosuz yansımasız odada ekipmanın bulunduğu hacimde düzgün bir elektrik alan kalibre edilir. Hangi testin uygulanacağı, platforma ve tedarik şartnamesine göre değişir. Bu dersteki özetler eğitim ve farkındalık içindir; resmi uygunluk daima geçerli standart ve yetkili laboratuvar tarafından belirlenir. Ölçüm belirsizliğini azaltmak için tüm kabloların uzunluğu, yüksekliği ve yönlendirmesi standart çizimlere göre sabitlenir; aynı düzenek her tekrarda aynen kurulmalıdır.

### Mini Test — Bölüm 09

1. RTCA DO-160G’de personel kaynaklı elektrostatik deşarjı (ESD) ele alan bölüm ve temel hava deşarjı seviyesi nedir?
   A) Bölüm 21 · 15 kV
   B) Bölüm 25 · 15 kV
   C) Bölüm 22 · 8 kV
   D) Bölüm 20 · 20 V/m
   **Doğru cevap:** B — DO-160G Bölüm 25, ekipmanın yüzeylerine uygulanan 15 kV’luk hava deşarjı ile ESD bağışıklığını test eder. Bölüm 21 emisyon, Bölüm 22 yıldırım endüklenen geçici reaksiyonlar, Bölüm 20 ise RF bağışıklığıdır.

2. MIL-STD-461G’de 10 kHz – 10 MHz aralığında güç hatlarında iletilen emisyonları sınırlayan test hangisidir?
   A) CE101
   B) CE102
   C) CS101
   D) RE102
   **Doğru cevap:** B — CE102, 10 kHz–10 MHz bandında güç hatlarındaki radyo frekansı potansiyeli emisyonlarını sınırlar. CE101 daha düşük (30 Hz–10 kHz), RE102 ise ışıma elektrik alanı testidir.

## Bölüm 10 — Sinyal Bütünlüğü ve EMC Kesişimi

*Yansıma, çınlama, zemin sıçraması, crosstalk ve ölçüm probunun devreye etkisi. İyi sinyal bütünlüğü, iyi EMC’nin ön koşuludur.*

### 10·1 — Yansıma ve Empedans Uyumsuzluğu (00:46)

Hızlı bir kenar, iletim hattı boyunca ilerleyen bir dalgadır. Hat sonundaki yükün empedansı hattın karakteristik empedansına eşit değilse enerjinin bir kısmı geri yansır. Yansıma katsayısı, yükten hat empedansı çıkarılıp toplamına bölünerek bulunur. Yansıyan dalga kaynağa dönüp yeniden yansıdığında osiloskopta çınlama ve aşma olarak görülür; aynı enerji çevreye de ışınır. Kenar süresi kısaldıkça hattın elektriksel uzunluğu önem kazanır; kritik uzunluk, kenar süresinin yayılma gecikmesinin iki katına bölümüyle kabaca karşılaştırılır. En basit çözüm, kaynak ucuna hat empedansından sürücü çıkış empedansını çıkaran bir seri sonlandırma direnci koymaktır. Bu, hem sinyali temizler hem de yüksek frekanslı emisyonu azaltır.

### 10·2 — Ringing, Overshoot ve Zemin Sıçraması (00:45)

Bir dijital çıkış aynı anda birden çok çıkışı anahtarladığında, paket içindeki bağlantı tellerinin endüktansı üzerinden çok hızlı akım değişimi geçer. Bu di bölü dt, çipin iç toprağına göre şasi toprağında kısa süreli bir gerilim sıçraması yaratır: buna zemin sıçraması denir. Aynı olgu besleme geriliminde de görülür ve çevre izlere gürültü olarak yayılır. Yüksek hızlı CMOS devrelerde onlarca çıkış aynı anda anahtarlanırsa sıçrama lojik eşiği bile aşabilir. Azaltmak için çıkış sayısını gruplayarak anahtarlamak, paket içi güç ve toprak pimlerini çoğaltmak, düşük endüktanslı decoupling kullanmak ve seri sonlandırma ile kenarları yavaşlatmak gerekir. Aşırı hız her zaman daha iyi değildir; çoğu zaman sadece daha gürültülüdür.

### 10·3 — Crosstalk: Komşu Hatlar Konuşur (00:54)

Yan yana uzanan iki iz arasında hem kapasitif hem de endüktif kuplaj vardır. Kapasitif kuplaj, gerilim değişimi hızlı olan saldırgan hattan komşuya akım enjekte eder; endüktif kuplaj ise akım değişimi hızlı olan hattan komşuda gerilim endükler. İkisinin birleşimi, hattın yakın ve uzak ucunda farklı polaritelerde gürültü oluşturur. Karışma, izlerin paralel koştuğu uzunluk ve kenar hızıyla artar; aralarındaki mesafeyle azalır. 3W kuralı, mümkünse 10W aralık, katmanlar arası toprak düzlemi, diferansiyel çiftlerde eş uzunluk ve yönlendirme disiplini başlıca araçlardır. Saldırgan saat izini duyarlı analog izlerden uzak tutmak, yazılımdan çok yerleşimle ilgili bir karardır. Diferansiyel çiftlerde iki iz simetrik ve eşit uzunlukta yürütülür; simetri bozulursa diferansiyel sinyalin bir kısmı ortak moda dönüşür ve ışıma olarak ortaya çıkar.

### 10·4 — Prob Etkisi ve Ölçüm Yalanları (00:41)

Ölçüm cihazı devreye bağlandığı anda devrenin bir parçası olur. Sıradan bir osiloskop probunun uzun toprak timsahı yaklaşık milimetre başına bir nanohenri endüktans ekler; on santimetrelik toprak teli yüz nanohenri eder ve tipik on pikofaradlık prob kapasitesiyle yaklaşık yüz altmış megahertzde rezonans yapar. Bu yüzden hızlı kenarlarda beklenmedik çınlamalar görebilirsiniz; bunların bir kısmı devrenin değil, probun eseridir. Yaylı toprak ucu, koaksiyel adaptör veya aktif diferansiyel prob kullanmak bu etkiyi azaltır. Akım pensi ve yakın alan probları ise devreye minimum yük bindirir. Ölçmek istediğiniz şeyi ölçtüğünüzden emin olmak için önce probun kendisini tanıyın.

### Mini Test — Bölüm 10

1. 10 cm’lik toprak teli (≈1 nH/mm) ve 10 pF giriş kapasitansı olan bir osiloskop probunun rezonans frekansı yaklaşık kaçtır?
   A) 1,6 MHz
   B) 16 MHz
   C) 160 MHz
   D) 1,6 GHz
   **Doğru cevap:** C — L = 100 nH, C = 10 pF → f = 1/(2π√(LC)) = 1/(2π√(100×10⁻⁹ × 10×10⁻¹²)) ≈ 159 MHz. Bu yüzden hızlı ölçümlerde yaylı toprak ucu veya koaksiyel adaptör kullanılır.

2. Aşağıdakilerden hangisi PCB’de crosstalk’u azaltmak için doğru bir yaklaşımdır?
   A) İzleri birbirine iyice yaklaştırıp paralel koşu uzunluğunu artırmak
   B) İzler arasındaki mesafeyi artırmak (3W kuralı) ve uygun katman yığınında toprak düzlemine yakın yürütmek
   C) Saat sinyalinin kenar süresini mümkün olduğunca kısaltmak
   D) Dönüş düzlemini kaldırıp tüm izleri tek katmanda toplamak
   **Doğru cevap:** B — Karışma mesafe arttıkça ve paralel koşu uzunluğu azaldıkça düşer; toprak düzlemine yakın şerit hatlar alanları hapseder. 3W kuralı yaklaşık %70 azalma sağlar. Kenarı kısaltmak ise kuplajı artırır.

## Bölüm 11 — Ön Uyumluluk Laboratuvarı

*Masa başında spektrum analizörü, LISN, yakın alan probu, akım pensi ve teşhis yöntemi. Ön uyumluluk sertifikasyon değildir; erken ve tekrarlanabilir geri bildirimdir.*

### 11·1 — Masa Başı Laboratuvar (00:43)

Akredite bir laboratuvara gitmeden önce kendi masanızda anlamlı ölçümler yapabilirsiniz. Bunun için bir spektrum analizörü ya da EMI alıcısı, bir LISN, yakın alan probları, bir akım pensi ve mümkünse bir ön yükselteç yeterlidir. Spektrum analizöründe başlangıç ve bitiş frekansını, çözünürlük bant genişliğini, referans seviyeyi, giriş zayıflatmasını ve ön yükselteci doğru ayarlamak gerekir. Yanlış ayarlanmış bir ön yükselteç, alıcıyı sıkıştırarak sahte tepe noktaları üretir. LISN iletim bandını, yakın alan probu ise kart ya da kablo üzerindeki sıcak noktaları bulmak içindir. Amaç mutlak uygunluk belgesi değil, bir sorunu erken görmek ve düzeltmeyi doğrulamaktır.

### 11·2 — Spektrum Okumak: Dar Bant mı, Geniş Bant mı? (00:56)

Spektrumdaki tepelerin şekli kaynağı hakkında ipucu verir. Keskin, ince ve düzenli aralıklı çizgiler genellikle dar bantlıdır: bir saat osilatörünün temel frekansı ve harmonikleri gibi. Geniş, yuvarlak ve tepe taraması zor olan şişkinlikler ise geniş bantlı gürültüye işaret eder; anahtarlama çınlaması, fırça kıvılcımı veya ESD gibi. Tepe dedektörü en yüksek anlık değeri yakalar; kuazi-tepe dedektörü insan kulağı gibi davranarak darbe tekrarını ağırlıklandırır; ortalama dedektörü ise ortalama gücü verir. Ölçümlerde çözünürlük bant genişliğini daraltmak gürültü tabanını düşürür ama tarama süresini uzatır. Ortam gürültüsünü ölçmeden yorum yapmak en sık yapılan hatadır. Kuazi-tepe ile tepe arasındaki fark, gürültünün ne kadar sık tekrarlandığını gösterir; dar bantlı sürekli bir sinyalde bu fark küçükken, seyrek darbelerde büyüktür.

### 11·3 — Teşhis: Kaynak, Yol, Kurban (00:42)

Bir emisyon sorununu çözmek için önce hangi frekansta, sonra hangi yolla ve hangi kaynaktan geldiğini bulmak gerekir. İlk ipucu frekanstır: yüz megahertzdeki bir tepe, yirmi beş megahertzlik bir saatin dördüncü harmoniği olabilir. Kabloyu yarı yoldan ayırmak, kabloya bir ferrit kelepçe takmak ya da akım pensiyle ortak mod akımı ölçmek gürültünün kablodan mı yoksa karttan mı çıktığını gösterir. Yakın alan probuyla kart üzerinde dolaşıp en güçlü tepeyi bulmak gürültülü döngüyü ya da hızlı düğümü işaret eder. Ardından kaynağı yavaşlatmak, halkayı küçültmek veya filtre eklemek gelir. Her düzeltmeden sonra aynı ayarlarla tekrar ölçmek, kazancı desibel cinsinden kanıtlar.

### 11·4 — Ölçüm Güvenilirliği ve 6 dB Kuralı (00:47)

Ön uyumluluk ölçümünün değeri, tekrarlanabilirliğine bağlıdır. Kablo düzeni, toprak bağlantısı, cihazın yönü ve ortam gürültüsü sonucu kolayca birkaç desibel değiştirir. Bu yüzden her ölçümde kablajı aynı sabit düzenekte tutmak, sonucu ekran görüntüsüyle ve ayarlarla birlikte kaydetmek gerekir. Limit çizgisine yakın bir sonuç geçmiş sayılmaz; üretim toleransları ve ölçüm belirsizliği için genellikle altı desibel emniyet payı hedeflenir. Anten faktörü, kablo kaybı ve mesafe düzeltmeleri unutulmamalıdır. Ön uyumluluk bir sertifikasyon değildir; akredite laboratuvar ve geçerli standart sürümü olmadan resmi uygunluk iddia edilemez. Yine de erken yapılan iyi bir masa başı ölçüm, pahalı sürprizlerin çoğunu önler.

### Mini Test — Bölüm 11

1. Spektrumda 100 MHz’de keskin bir tepe görülüyor. Aşağıdaki kaynaklardan hangisi en olası temel nedendir?
   A) 25 MHz’lik bir anahtarlama saatının 4. harmoniği
   B) 50 Hz şebeke akımı
   C) Rastgele termal gürültü
   D) 1 kHz’lik ses sinyali
   **Doğru cevap:** A — Dar bantlı, keskin tepeler genellikle periyodik bir sinyalin harmonikleridir. 25 MHz × 4 = 100 MHz bu desene uyar. 50 Hz ve 1 kHz çok düşük frekanslardır; termal gürültü ise geniş bantlı bir taban oluşturur.

2. Ön uyumluluk ölçümlerinde limitin hemen altında kalmak yerine neden 6 dB emniyet payı hedeflenir?
   A) Cihazın sesini 6 dB artırmak için
   B) Üretim toleransı, kablaj farkları ve ölçüm belirsizliği nedeniyle sonucun birkaç desibel kayabilmesi yüzünden
   C) Standartlar 6 dB’yi zorunlu sertifikasyon eşiği yaptığı için
   D) Anten kazancını ikiye katlamak için
   **Doğru cevap:** B — Farklı numuneler, kablo yönlendirmesi, sıcaklık ve ölçüm belirsizliği ölçümü birkaç dB oynatabilir. 6 dB marj, üretim ve test koşullarındaki sapmalara karşı güvenli bir tampon bırakır.

## Bölüm 12 — Saha Vakaları ve Tasarım Kuralları

*Öğretici vaka analizleri, yirmi altın tasarım kuralı, topraklama ve ekranlama kontrol listeleri; tasarım gözden geçirme kapıları.*

### 12·1 — Vaka 1: Anahtarlamalı Güç Kaynağı (00:44)

Temsili bir saha vakasıyla başlayalım: bir anahtarlamalı güç kaynağı, otuz ile iki yüz otuz megahertz arasında sınıf B ışıma limitlerini aşıyor. Ölçümde tepeler anahtarlama frekansının harmoniklerine denk geliyor ve akım pensi kabloda belirgin bir ortak mod akımı gösteriyor. Kaynak, transformatörün sargıları arasındaki parazitik kapasite üzerinden şasiye sıçrayan yüksek dv/dt gerilimidir. Önce anahtarlama kenarlarını yavaşlatan bir snubber eklenir, ardından transformatör sargıları ekranlanır ve şasiye bağlanır. Hattaki ortak mod şok bobini ile Y kapasiteleri tamamlar; kart yerleşiminde anahtarlama halkası küçültülür. Her adımda spektrum yeniden ölçülür ve kazanç desibel cinsinden kaydedilir.

### 12·2 — Vaka 2: Motor Sürücüsü ve Uzun Kablo (00:55)

İkinci vaka bir endüstriyel motor sürücüsü: uzun motor kablosu, çevredeki sensör kablolarına gürültü biniyor ve iletim emisyonu limitin üzerinde çıkıyor. İnverterin hızlı anahtarlaması, motor kablosunun ekranı ile şasi arasında yüksek frekanslı ortak mod akım sürüyor. Çözümde önce motor kablosu ekranlı seçiliyor ve ekran her iki uçta üç yüz altmış derece metal kelepçeyle topraklanıyor. Sürücü çıkışına ortak mod şok bobini ve gerekiyorsa dv/dt filtresi ekleniyor. Sensör kabloları güç kablosundan ayrılıyor ve zorunlu kesişmeler doksan derece yapılıyor. Bu örnek, kablajın tek başına bir filtre ve anten tasarımı olduğunu gösterir: doğru sonlandırılmış bir ekran, pahalı bir filtre değişiminden daha etkilidir. Motor kablosunun ekranlanması yetmezse sürücü çıkışına dv/dt filtresi eklemek gerilim değişim hızını düşürür, hem ışımayı hem de motor yalıtımındaki zorlanmayı azaltır.

### 12·3 — Vaka 3: ESD ve Yıldırım Saha Arızası (00:43)

Üçüncü vaka, kullanıcı erişimine açık bir portun elektrostatik deşarjla bozulmasıdır. Şema üzerinde TVS diyodu vardır; ama baskı devrede diyotun toprak bağlantısı konektörden uzakta ve ince bir izle şasiye gidiyordur. Bu uzun yol, darbe akımının yüksek frekanslı bileşenini yükseltir ve korunan entegreye geçit verir. Diyot konektöre taşınır, toprak dönüşü kısa ve geniş bir yüzeyle şasiye bağlanır, hatta bir seri direnç eklenir. Havacılık tarafında benzer senaryo yıldırımın endüklediği geçicilerle ortaya çıkar; DO-160G yirmi ikinci bölüm kablo demeti ve pin enjeksiyonu testleriyle bu dayanımı sınar. Koruma zinciri kaba, orta ve hassas elemanların koordinasyonuyla kurulur.

### 12·4 — Yirmi Kural ve Kontrol Listesi (01:00)

Şimdi yirmi kurala sıkıştıralım. EMC'yi mimari aşamasında planlayın; dönüş yolunu her zaman bilin; döngü alanını küçültün; referans düzlemini kesintisiz tutun; hızlı izleri kısa ve düzlem üzerinde yürütün; 3W kuralını uygulayın; decoupling halkasını küçük tutun; saatleri kenardan ve konektörden uzaklaştırın; sonlandırma ile kenarları yavaşlatın; konektörleri kenara koyun. Ekranı üç yüz altmış derece sonlandırın; kabloları ayırın ve dik kesiştirin; ekranı sinyal dönüşü olarak kullanmayın; çift burgu ve ortak mod şok kullanın; ferriti hedef frekansa göre seçin; filtreyi kutu girişine koyun; giriş ve çıkış kablolarını ayırın; şasiyi geniş ve kısa şeritlerle bağlayın; ESD korumasını konektöre yakın kurun; ve altı desibel marjla ön uyumluluk ölçün. Bu yirmi kuralı bir poster gibi duvara asmak yetmez; her tasarım gözden geçirmesinde kontrol listesiyle maddeleri tek tek işaretlemek ve ölçümle doğrulamak gerekir.

### Mini Test — Bölüm 12

1. Uzun bir motor kablosundan kaynaklanan ortak mod emisyonu azaltmak için en etkili ilk adım aşağıdakilerden hangisidir?
   A) Motor kablosunu daha uzun yapmak
   B) Ekranlı motor kablosunu her iki uçta 360° metal kelepçeyle şasiye bağlamak ve ortak mod/dv/dt filtrelemeyi doğru yere koymak
   C) Sensör kablolarını motor kablosuna sararak demetlemek
   D) Sürücünün topraklama bağlantısını sökmek
   **Doğru cevap:** B — Uzun motor kablosu hızlı anahtarlama kenarlarıyla ortak mod akım taşır. Ekranın her iki uçta 360° sonlandırılması dönüş yolunu kapatır; sürücü çıkışına eklenen ortak mod bobini veya dv/dt filtresi kalan akımı sınırlar. Kabloyu demetlemek kuplajı artırır.

2. EMC tasarımına ne zaman başlanmalıdır?
   A) Sertifikasyon testi başarısız olunca, kart yeniden tasarlanırken
   B) Mimari ve şema aşamasında; kural ve kontrol listeleri her tasarım gözden geçirmesinde uygulanarak
   C) Yalnızca seri üretim başladıktan sonra
   D) Yalnızca ürün etiketi hazırlanırken
   **Doğru cevap:** B — Katman yığını, dönüş yolları, kablaj ve filtre yerleşimi gibi kararların çoğu mimari aşamada alınır. Sonradan yapılan düzeltmeler hem pahalıdır hem de çoğu zaman kozmetiktir; EMC bir tasarım gözden geçirme disiplinidir.

