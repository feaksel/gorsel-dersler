# SIFIRDAN ELEKTRONİĞE — Tam Anlatı Metni

> **Dirençten Yükseltece** · Seslendirme: `erkamk/yazgi-tts-1` (`yazgi:male-01`, yerel nöral Türkçe ses, `ffmpeg` -16 LUFS yayın mastering'i, 96 kbps MP3) · 13 bölüm · 54 sahne · toplam **46:16**
> Bu dosya uygulamadaki anlatı metinlerinin birebir dökümüdür; altyazılar bu metinlerden kelime zamanlamalı olarak üretilir. Ses dosyaları `public/audio/` altında, zamanlamalar `public/audio/manifest.json` içindedir.

---

## Bölüm 00 — Elektriğin ABC'si

*TEMELLER · Yük, gerilim, akım, direnç ve güç: her devre bu dört büyüklüğün dilini konuşur.*

**4 sahne · 3:05**

### 00.1 Pilden Devreye (0:37)

Bin sekiz yüzde Alessandro Volta, bakır ve çinko levhaları tuzlu suya batırılmış kartonlarla üst üste dizdi ve ilk sürekli elektrik kaynağını yaptı. O günden beri aynı soruyu sorarız: yükü harekete geçiren nedir? Bir coulomb, yaklaşık altı virgül iki çarpı on üzeri on sekiz elektronun yüküdür. Gerilim, birim yükü iki nokta arasında taşımak için harcanan enerjidir; volt olarak ölçülür. Akım ise saniyede geçen yük miktarıdır: bir amper, saniyede bir coulomb demektir. Kapalı bir çevrimde pil bu yükü iter, yük de dirençten geçerken enerjisini ısıya çevirir.

### 00.2 Ohm Yasası: Üçlü Denge (1:09)

Georg Simon Ohm, bin sekiz yüz yirmi yedideki çalışmalarında basit ama evrensel bir oran buldu: bir iletkenin uçları arasındaki gerilim, üzerinden geçen akımla doğru orantılıdır. Orantı sabitine direnç diyoruz; birimi ohm'dur. Sağdaki grafikte dört ohm'luk bir direnç var: üzerine on iki volt uyguladığımızda üç amper akar. Direnç iki katına çıkarsa akım yarıya iner; gerilimi iki katına çıkarırsak akım da iki katına çıkar. Akım-gerilim grafiğinin eğimi iletkenliği verir. Direncin tersi olan bu büyüklük, devrenin yükü ne kadar kolay geçirdiğini gösterir. Dikkat edin, Ohm yasası her malzeme için doğrusal değildir; diyot ve ampul gibi elemanlarda direnç gerilimle değişebilir. Ayrıca gerçek bir iletkenin direnci sıcaklıkla artar, çünkü ısınan atomlar elektronların yolunu daha çok keser. Bu yüzden güç hesaplarında direncin sabit kaldığını varsaydığımızı açıkça belirtmek gerekir. İlk devre çözümlerinde birimleri volt, amper ve ohm cinsinden tutmak hata payını en aza indirir. Laboratuvarda ölçtüğünüz değerlerle hesapladığınız değeri karşılaştırmak, modelin sınırlarını görmenin en hızlı yoludur.

### 00.3 Güç ve Isı (0:41)

Elektrik enerjisinin ne kadar hızlı harcandığını güç söyler ve birimi vatttır. Bir direncin üzerindeki güç, gerilim ile akımın çarpımına eşittir: on iki volt, dört ohm üzerinden üç amper geçirirse otuz altı vat ısı açığa çıkar. Aynı ifadeyi akım veya gerilimle de yazabiliriz: akımın karesi çarpı direnç ya da gerilimin karesi bölü direnç. Enerji ise gücün zamanla çarpımıdır; watt-saat veya joule cinsinden ölçülür. Dokuz voltluk, beş yüz miliamper-saatlik bir pil yaklaşık dört buçuk vat-saat, yani on altı kilojoule enerji saklar. Güç hesabı, hiçbir parçanın ısınıp yanmaması için ilk güvenlik kontrolüdür.

### 00.4 Ölçmek: Multimetre (0:38)

Bir devreyi anlamanın ilk adımı onu doğru ölçmektir. Multimetre, seçtiğiniz kademeye göre voltmetre, ampermetre veya ohmmetre olur. Voltmetre ölçülecek iki noktanın paraleline bağlanır ve yüksek giriş direnci sayesinde devreyi neredeyse hiç yüklemez; iyi bir masaüstü multimetre on megaohm civarındadır. Ampermetre ise akımın geçtiği hattın serisine girer; iç direnci çok düşüktür, çünkü üzerinde gerilim düşürmemesi gerekir. Direnç ölçümü yalnızca enerjisiz devrede yapılır. Kırmızı probun voltaj girişine, siyahın ortak uca takıldığından ve akım ölçerken seri prize geçildiğinden emin olun.

---

## Bölüm 01 — Devre Yasaları ve Ağ Teoremleri

*DEVRE YASALARI · Kirchhoff, seri-paralel, gerilim bölücü, Thevenin ve süperpozisyon: her ağı sistematik çözmenin yolu.*

**4 sahne · 3:06** · Laboratuvar: circuit

### 01.1 Kirchhoff: Yükün Korunumu (0:37)

Gustav Kirchhoff, yükün ve enerjinin korunumunu devre diline çevirdi. Bir düğüm noktasına giren akımların toplamı, çıkan akımların toplamına eşittir; buna akım yasası diyoruz. Soldaki düğüme beş amper giriyorsa, iki ve üç amperlik iki koldan ayrılır: toplam yine beş amperdir. İkinci yasa ise kapalı bir çevrimdeki gerilim düşüşlerinin toplamının sıfır olmasıdır. On iki voltluk kaynak, seri bağlı dört ve altı ohm üzerinde sırasıyla dört virgül sekiz ve yedi virgül iki volt düşürür; toplamı yine on iki volttur. Bu iki yasa, bütün doğrusal devre analizinin temelidir.

### 01.2 Seri, Paralel ve Gerilim Bölücü (1:10)

Dirençler seri bağlandığında aynı akım hepsinden geçer ve dirençler toplanır: dört ohm artı altı ohm, on ohm eder. On iki voltta bu, bir virgül iki amper akım demektir. Paralel bağlandığında ise gerilim ortaktır ve dirençlerin tersleri toplanır; altı ohm ile üç ohm paralel bağlanırsa eş değer direnç iki ohm olur. İki dirençli basit bir gerilim bölücü, çıkış gerilimini oranlar: on kiloohm ve beş kiloohm, on iki voltu dörde böler. Ancak çıkışa on beş kiloohm yük bağlarsanız paralel etki devreye girer ve çıkış üç virgül yirmi yedi volta düşer. Yükleme, gerilim bölücülerinin en sık unutulan gerçeğidir. Dikkat edilmesi gereken nokta, gerilim bölücünün yalnızca yüksüzken oranı korumasıdır. Yük direnci bölücü dirençlerine göre çok büyükse hata küçük kalır; en az on kat büyüklük iyi bir başlangıç kuralıdır. Tersine, düşük dirençli bir yük bağlamak çıkışı çökertebilir. Bu yüzden sinyal seviyesi ayarlayacak bölücüleri yüksek dirençli seçmek, ama gürültüye karşı da aşırı yükseltmemek gerekir. Eş değer direnç hesabında paralel kolları önce tek tek hesaplayıp sonra seri toplamak karışıklığı önler.

### 01.3 Thevenin ve Norton: İki Elemana İndirgemek (0:40)

Thevenin teoremi der ki: doğrusal iki uçlu bir ağ, bir gerilim kaynağı ile seri bir dirençle tamamen temsil edilebilir. Soldaki on iki voltluk kaynak, altı ohm seri ve üç ohm paralel dirençten oluşan devreye bakalım. Yüksüz çıkış gerilimi, üç ohm üzerindeki dört volttur; kaynak kısa devre edilince görülen eş değer direnç ise altı paralel üç, yani iki ohm'dur. Altı ohm luk yük bağlayınca yük akımı sıfır virgül beş amper, yük gerilimi üç volt olur. Yüke en fazla güç, yük direnci iki ohm'a eşit olduğunda aktarılır: iki vat. Norton eşdeğeri ise aynı devreyi iki amperlik akım kaynağı ve paralel iki ohm ile anlatır.

### 01.4 Süperpozisyon ve Düğüm Analizi (0:39)

Birden çok bağımsız kaynak varsa süperpozisyon işimizi kolaylaştırır: her kaynağı tek başına bırakıp katkıları toplarız. Gerilim kaynağını sıfırlamak onu kısa devre, akım kaynağını sıfırlamak ise açık devre yapmak demektir. Ortadaki düğümde üç kol var: on iki voltluk kaynaktan altı ohm, altı voltluk kaynaktan üç ohm ve toprağa dört ohm. On iki volt tek başına iki virgül altmış yedi volt, altı volt tek başına yine iki virgül altmış yedi volt katkı verir; toplam beş virgül otuz üç volttur. Aynı sonuca düğüm analiziyle de ulaşırız: düğüm denklemlerini matrise yazıp çözmek, büyük devrelerde en güvenilir yöntemdir.

---

## Bölüm 02 — Kapasitör ve İndüktör: Enerjinin Geçici Hâli

*GEÇİCİ HAL · Yük depoları ve manyetik alanlar: RC/RL zaman sabitleri, enerji ve frekansa bağlı empedans.*

**4 sahne · 3:17** · Laboratuvar: rc

### 02.1 Kondansatör: Yük Deposu (1:16)

Kondansatör, iki iletken plaka ve aralarındaki yalıtkan dielektrikten oluşur. Gerilim uyguladığınızda bir plakada pozitif, diğerinde eşit miktarda negatif yük birikir. Depolanan yük, kapasite ile gerilimin çarpımıdır: yüz mikrofaradlık bir kondansatör on altı volta şarj edilirse bir virgül altı milicoulomb yük toplar. Depolanan enerji ise bir bölü iki çarpı kapasite çarpı gerilimin karesidir; aynı örnekte on iki virgül sekiz milijoule. Dielektrik malzeme, plakalar arasındaki alanı zayıflatıp kapasiteyi artırır. Elektrolitik kondansatörlerin kutuplu olması boşuna değildir: ters gerilim dielektrik katmanı bozar. Kapasite plaka alanıyla doğru, plakalar arası uzaklıkla ters orantılıdır; dielektrik sabiti de kapasiteyi çarpar. Bu yüzden aynı hacimde daha ince dielektrik ve daha büyük yüzey alanı daha çok yük depolar. Kondansatörler gerilim sınırına ulaşınca dielektrik delinir ve kısa devre olur; elektrolitiklerde kutupları ters bağlamak da aynı sonu bozar. Seramik kondansatörler yüksek frekansta iyidir ama sıcaklık ve gerilimle kapasitelerini kaybedebilir. Doğru parçayı seçmek için yalnız kapasite değerine değil, dielektrik sınıfına ve gerilim payına da bakılır.

### 02.2 RC Devresi: Zaman Sabiti (0:38)

Bir kondansatörü direnç üzerinden şarj edelim: gerilim aniden yükselmez, üstel bir eğriyle hedefe yaklaşır. R çarpı C çarpımına zaman sabiti denir ve eğrinin karakterini belirler. On kiloohm ile yüz mikrofarad bir saniyelik zaman sabiti verir. Bir zaman sabiti sonunda kondansatör kaynak geriliminin yüzde altmış üç virgül ikisine ulaşır; beş zaman sabiti sonra yüzde doksan dokuz virgül üçü aşılmıştır. Şarj akımı ise başlangıçta en büyüktür ve aynı hızla söner. Deşarj da aynı üstel yasayla olur; bu yüzden RC devreleri gecikme, filtre ve zamanlayıcı olarak her yerde karşımıza çıkar.

### 02.3 İndüktör ve RL: Akımın Ataleti (0:40)

İndüktör, telin sarıldığı bobin ve çevresinde oluşan manyetik alandır. Üzerindeki gerilim, akımın değişim hızıyla doğru orantılıdır: on milihenrilik bir bobinin akımı saniyede bir amper artarsa on milivolt gerilim doğurur. Akım iki amperken bobinde depolanan enerji bir bölü iki çarpı L çarpı akımın karesi, yani yirmi milijoule olur. RL devresinde akım aniden yükselemez; yüz milihenri ve on ohm, on milisaniyelik zaman sabiti verir ve akım bir zaman sabiti sonra yüzde altmış üç virgül ikiye ulaşır. Bobinin akımını aniden kesmek yüksek gerilim üretir; bu yüzden röle ve motorlara paralel koruma diyodu koyarız.

### 02.4 Empedans ve RC Filtresi (0:43)

Alternatif akımda kondansatör ve indüktör, frekansa bağlı direnç gösterir. Kondansatörün empedansı bir bölü iki pi frekans çarpı kapasitedir; yüz mikrofarad elli hertzde yaklaşık otuz iki ohm'dur. İndüktörünki ise iki pi frekans çarpı endüktanstır; on milihenri bir kilohertzde altmış üç ohm eder. Yani kondansatör yüksek frekansları kısa devreye yakın geçirir, indüktör ise yüksek frekanslara kapıyı kapatır. Bir kiloohm ve yüz nanofarad ile kurulan RC alçak geçiren filtrenin kesim frekansı bir bölü iki pi R C ile bin beş yüz doksan iki hertz çıkar. Kesim frekansında çıkış, girişin yüzde yetmişine, yani eksi üç desibele düşer.

---

## Bölüm 03 — Yarı İletkenin Doğuşu: Diyot

*YARI İLETKEN · PN ekleminden doğrultucuya, zenerden LED’e: akımın tek yönlü kapısı.*

**4 sahne · 3:20** · Laboratuvar: diode

### 03.1 PN Eklemi ve Band Diyagramı (0:40)

Saf silikon kristalinin iletkenliği oda sıcaklığında sınırlıdır; çünkü elektronlar valans bandından iletim bandına geçmek için yaklaşık bir virgül on iki elektronvolt enerjiye ihtiyaç duyar. Az miktarda beş değerlikli fosfor katarsak fazla elektronlar donör olur ve N tipi bölge oluşur; üç değerlikli bor katarsak eksik bağlar yani boşluklar P tipi bölgeyi doğurur. Bu iki bölgeyi birleştirdiğimizde eklemde elektronlar ve boşluklar karşılıklı yayılır, geride hareketli yük kalmayan bir tükenim bölgesi ve yaklaşık sıfır virgül yedi voltluk iç potansiyel bariyer oluşur. İleri beslemede bariyer alçalır, ters beslemede yükselir.

### 03.2 Diyodun I-V Eğrisi: Tek Yönlü Kapı (0:45)

Diyot, PN ekleminin iki uçlu hâlidir ve akımı temelde tek yönde geçirir. İleri gerilim sıfırdan yükselirken başlangıçta neredeyse hiç akım akmaz; yaklaşık sıfır virgül altı ile sıfır virgül yedi volt arasında dirsek noktası geçilir ve akım üstel olarak artar. Bu davranışı Shockley denklemi anlatır: doyum akımı çarpı e üzeri V bölü n çarpı termal gerilim eksi bir. Oda sıcaklığında termal gerilim yaklaşık yirmi altı milivolttur. Ters yönde ise yalnızca nanoamper mertebesinde kaçak akım geçer; ters gerilim çok artarsa zener veya çığ kırılması başlar. Tarihte Fleming'in 1904 valfi ve De Forest'in 1906 triyodu, bu tek yönlü kapının ilk elektronik örnekleriydi.

### 03.3 Doğrultma: AC’den DC’ye (1:17)

Şebekeden gelen alternatif gerilimi tek yönlü akıma çevirmenin yolu doğrultucudan geçer. On iki volt efektif değerindeki bir kaynağın tepe gerilimi on altı virgül doksan yedi volttur. Yarım dalga doğrultucu yalnızca pozitif yarım dalgayı geçirir; ideal diyotla ortalama çıkış beş virgül kırk volt, sıfır virgül yedi voltluk diyot düşüşüyle beş virgül on sekiz volttur. Köprü doğrultucuda dört diyot ikişerli gruplar hâlinde iletime girer ve her iki yarım dalga yüke aynı yönde akar; tepe çıkış on beş virgül elli yedi volta, dalgalanma frekansı yüz hertz'e çıkar. Çıkışa büyük bir kondansatör bağlayınca tepe aralarında yük beslenir ve dalgalanma küçülür. Kapasitörlü filtrenin dalgalanmasını azaltmak için kapasiteyi büyütmek, yük akımını düşürmek veya doğrultucuyu tam dalgaya çevirmek gerekir. Dalgalanma tepe arası gerilim yaklaşık yük akımı bölü dalgalanma frekansı çarpı kapasitedir. Bu yüzden köprü doğrultucu aynı kapasite ve yükte dalgalanmayı yarıya indirir; çünkü dalgalanma frekansı elli hertzden yüz hertz'e çıkar. Diyotların tepe ters gerilimi ve ilk şarj anındaki akım darbesi de gözden kaçmamalıdır. Pratik güç kaynağı tasarımında diyot akımı, kapasitörün dalga akımı ve trafo direnci birlikte hesaplanır.

### 03.4 Zener, LED ve Gerçek Diyotlar (0:38)

Ters kırılma bölgesi de işe yarar: zener diyodu, kırılma geriliminde hemen hemen sabit bir gerilim tutar. On iki volttan iki yüz yirmi ohm üzerinden beslenen beş virgül bir voltluk zener, bir kiloohm yüke yirmi altı miliamper akıtır ve yükün geri kalanını regüle eder. Işık yayan diyot ise doğru yönlü akımda elektron-boşluk birleşmesinden foton üretir; kırmızı bir LED'in ileri gerilimi yaklaşık iki volt, mavi LED'in üç volt civarındadır. Beş volttan on beş miliamperle sürmek için seri direnç iki yüz ohm olur. Schottky diyotları düşük düşüş, TVS diyotları ise aşırı gerilim koruması için kullanılır.

---

## Bölüm 04 — BJT: Akımla Kontrol

*BJT · Küçük bir baz akımı büyük bir kollektör akımını yönetir: beta, çalışma bölgeleri ve Q noktası.*

**4 sahne · 3:12** · Laboratuvar: transistor

### 04.1 Üç Bölgeli Silikon: NPN ve PNP (0:38)

Bin dokuz yüz kırk yedide Bell Laboratuvarlarında John Bardeen ve Walter Brattain nokta temaslı ilk transistörü yaptı; kısa süre sonra William Shockley bağlantı tipi transistörü geliştirdi. Bugün kullandığımız bipolar transistör, ince bir baz bölgesiyle ayrılmış iki PN ekleminden oluşur: NPN veya PNP. Emetörden giren elektronların büyük kısmı ince bazdan geçip kollektöre ulaşır; bazdan çıkan küçük kontrol akımı bu büyük akımı yönetir. Emetör akımı, kollektör ve baz akımlarının toplamıdır. Akım kazancı beta yüz elli ise yirmi mikroamperlik baz akımı üç miliamper kollektör akımı açar.

### 04.2 Çalışma Bölgeleri ve Karakteristikler (0:40)

Transistörün davranışını çıkış karakteristik eğrileriyle okuruz: yatay eksen kollektör-emetör gerilimi, düşey eksen kollektör akımı. Baz akımı sıfırken transistör kesimdedir; kollektör ile emetör arası açık bir anahtar gibidir. Baz akımı verildiğinde aktif bölgede eğriler yataylaşır: kollektör akımı büyük ölçüde baz akımına bağlıdır ve transistör akım kontrollü bir kaynak gibi davranır. Kollektör-emetör gerilimi sıfır virgül iki volt civarının altına düşerse doyum bölgesine geçilir; transistör burada kapalı bir anahtar gibi çalışır. Yük doğrusu, besleme ve dirençlerin çizdiği sınırı gösterir; çalışma noktası bu doğru ile seçilen baz akımının kesişimidir.

### 04.3 Q Noktası ve Gerilim Bölücülü Önyargı (1:14)

Yükselteç tasarımının kalbi, transistörü aktif bölgenin ortasında kararlı tutmaktır. On iki volt besleme, kırk yedi ve on kiloohm'luk gerilim bölücü, iki virgül iki kiloohm kollektör ve bir kiloohm emetör direnciyle klasik bir önyargı devresi kuralım. Baz tarafının Thevenin eşdeğeri iki virgül on bir volt ve sekiz virgül iki kiloohm'dur. Baz-emetör düşüşü sıfır virgül yedi volt alınınca baz akımı yaklaşık sekiz virgül sekiz mikroamper, kollektör akımı bir virgül otuz iki miliamper bulunur. Kollektör-emetör gerilimi yedi virgül yetmiş altı volt olur; yani Q noktası yük doğrusunun sağlıklı bir yerindedir. Emetör direnci negatif geri besleme sağlar. Q noktasını yerleştirirken iki uçtan yeterince uzaklaşmak gerekir: doyum sınırına çok yaklaşan bir kollektör gerilimi negatif yarım dalgada kırpılır, kesime yaklaşan bir akım ise pozitif yarım dalgayı kırpar. Bu yüzden sinyal salınımını yük doğrusu üzerinde simetrik tutacak şekilde önyargı seçilir. Emetör direnci sıcaklık ve beta değişimini geri beslemeyle dengelemekle kalmaz, aynı zamanda giriş empedansını artırır ve kazancı öngörülebilir kılar. Ancak üzerindeki DC gerilim düşüşü besleme payını yer; çok büyük seçilirse çıkış salınımı daralır.

### 04.4 Ortak Emetör ve Sıcaklık (0:40)

Ortak emetör yükselteci, bazdan verilen küçük sinyali kollektörden büyütülmüş ama ters fazlı olarak verir. Toplam transfer iletkenliği gm, kollektör akımının termal gerilime bölümüyle bulunur; bir virgül otuz iki miliamperde yaklaşık elli bir milisiemens'tir. Emetör direnci kondansatörle kısa devre edilirse gerilim kazancı eksi gm çarpı kollektör direnci olur ve yüzü aşar. Emetör direnci baypas edilmezse kazanç eksi iki civarına iner, ama devre doğrusallaşır ve kararlılık artar. Sıcaklık arttıkça baz-emetör düşüşü her santigrat derecede yaklaşık iki milivolt azalır, beta ise yükselir; emetör direnci bu kaymayı dizginler.

---

## Bölüm 05 — MOSFET: Gerilimle Kontrol

*MOSFET · Yalıtılmış kapı, eşik gerilimi ve kare yasası: modern elektroniğin sessiz iş gücü.*

**4 sahne · 3:33** · Laboratuvar: transistor

### 05.1 Alan Etkili Kapı: NMOS ve PMOS (0:42)

MOSFET, metal-oksit-yarı iletken yapısının kısaltmasıdır; adı da yapısını anlatır. Kapı elektrodu, silikon dioksit yalıtkanıyla kanaldan ayrılmıştır; bu yüzden kapıdan neredeyse hiç doğru akım akmaz. NMOS'ta kaynak ve savak bölgeleri N tipidir; kapıya kaynağa göre eşik geriliminin üzerinde pozitif gerilim uygulandığında yalıtkanın altında elektron kanalı oluşur ve akım geçer. PMOS bunun tersidir: negatif kapı gerilimi boşluk kanalı açar. Eşik gerilimi tipik olarak bir ila iki volt civarındadır. Kapıyı gerilimle kontrol ettiğimiz için giriş direnci gigaohm mertebesine çıkar; MOSFET bu yüzden hem dijital hem güç elektroniğinin temelidir.

### 05.2 Eşik, Doyum ve Kare Yasası (1:22)

NMOS'un transfer eğrisi eşik gerilimine kadar sıfırdır; eşik aşıldıktan sonra savak akımı, aşırı sürme geriliminin karesiyle artar. Doyum bölgesinde akım, bir bölü iki çarpı iletkenlik parametresi çarpı kapı-savak gerilimi eksi eşik geriliminin karesiyle verilir. İletkenlik parametresi iki miliamper bölü volt kare ve eşik bir virgül beş volt ise, kapıya iki virgül beş volt uygulamak bir voltluk aşırı sürme, yani bir miliamper savak akımı demektir. Savak direnci iki virgül iki kiloohm ve besleme on iki volt olduğunda savak gerilimi dokuz virgül sekiz volt kalır. Küçük sinyal iletkenliği gm, iletkenlik parametresi çarpı aşırı sürme gerilimine eşittir ve burada iki milisiemens'tir. Doyum ile triyot arasındaki sınırı gösteren eğri, Vds eşittir Vov denklemidir. Bu sınırın solunda MOSFET gerilim kontrollü bir direnç gibi davranır ve küçük Vds için kanal direnci yaklaşık bir bölü k çarpı Vov olur. Sağında ise akım artık Vds'ten neredeyse bağımsızdır; yalnız kanal boyu kısalması nedeniyle hafifçe artar. Analog yükselteçlerde transistörü doyumda tutmak, çıkıştan yüksek dirençli bir akım kaynağı görmek demektir. Anahtar olarak kullanırken ise Vgs'i eşiğin çok altına veya çok üstüne sürmek kayıpları küçük tutar. Kapı kapasitesini şarj etmek için gereken akım, anahtarlama hızını belirler.

### 05.3 MOSFET Anahtar ve CMOS İnverter (0:47)

Dijital dünyada MOSFET bir anahtar olarak çalışır. NMOS'u alçak tarafta kullanırsak kapı gerilimi yükseldiğinde kanal açar; açık direnci elli miliohm olan bir MOSFET bir amper taşıdığında yalnızca elli milivolt düşer ve elli miliwat kaybeder. Bu yüzden güç dönüştürücülerde ve motor sürücülerinde MOSFET vazgeçilmezdir. CMOS invertörde ise üstte PMOS, altta NMOS bulunur; giriş düşükken PMOS iletir, yüksekken NMOS iletir ve statik durumda neredeyse hiç akım akmaz. Dinamik güç tüketimi, anahtarlama etkinliği çarpı yük kapasitesi çarpı besleme geriliminin karesi çarpı frekansla hesaplanır; on pikofarad, üç virgül üç volt, yüz megaherz ve yüzde yirmi etkinlikte bu iki virgül iki miliwatttır.

### 05.4 BJT mi MOSFET mi? (0:42)

İki transistör ailesi de kazanç ve anahtarlama yapar; seçimi uygulama belirler. BJT akımla kontrol edilir, giriş direnci düşüktür, eşik ve iletkenlik eşleşmesi iyidir, düşük gürültülü analog ve akım aynaları için idealdir. MOSFET ise gerilimle kontrol edilir, giriş direnci çok yüksektir, hızlı anahtarlanır ve paralel bağlanması kolaydır; dijital devrelerin, PWM güç katlarının ve anahtarlamalı kaynakların bel kemiğidir. MOSFET'in kapı kapasitesi sürme devresi ister, eşik gerilimi sıcaklıkla düşer ve statik elektriğe duyarlıdır. Yüksek gerilimli güçte IGBT, çok yüksek frekansta ise galyum nitrür ve silisyum karbür MOSFET'ler öne çıkar.

---

## Bölüm 06 — Küçük Sinyal ve Yükselteçler

*YÜKSELTEÇLER · Çalışma noktası etrafında doğrusallaştırma, kazanç, bant genişliği ve güç sınıfları.*

**4 sahne · 3:34**

### 06.1 Küçük Sinyal Modeli: gm ve rπ (0:42)

Bir yükselteç, DC önyargının üzerine binen küçük bir salınımı büyütür. Bu yüzden transistörü çalışma noktası etrafında doğrusallaştırırız. Küçük sinyal modelinde baz-emetör arasında r pi direnci, kollektör-emetör arasında ise gm çarpı v pi akım kaynağı bulunur. Kollektör akımı bir miliamper ve termal gerilim yirmi beş virgül sekiz milivolt ise gm yaklaşık otuz sekiz virgül yedi milisiemens'tir. Akım kazancı yüz olan bir transistörde r pi, beta bölü gm ile iki virgül elli dokuz kiloohm çıkar. Erken gerilimi yüz volt alırsak çıkış direnci ro yüz kiloohm olur. Bu üç parametre, herhangi bir küçük sinyal kazancını hesaplamaya yeter.

### 06.2 Kazanç, Desibel ve Bant Genişliği (1:22)

Gerilim kazancı, çıkış salınımının giriş salınımına oranıdır; negatif işaret fazın ters döndüğünü gösterir. Yüz kat kazanç, desibel ölçeğinde yirmi logaritma yüz, yani kırk desibeldir. Gerçek yükselteçler her frekansta aynı kazancı vermez: kuplaj kondansatörü alçak frekansları, transistörün iç kapasiteleri ise yüksek frekansları keser. Kazancın tepe değerinin yüzde yetmişine düştüğü nokta eksi üç desibel kesim frekansıdır. Bir mikrofaradlık kuplaj kondansatörü on kiloohm giriş direnciyle on beş virgül dokuz hertzlik alt kesim yapar. Kazanç-bant genişliği çarpımı sabittir: yüz megaherzlik bir yükselteçte kazancı yüze indirirseniz bant genişliği bir megaherz olur. Desibel ölçeği, çarpımsal oranları toplamsal hale getirdiği için kazancı kat kat hesaplamayı kolaylaştırır: iki kat kazanç üst üste eklenen altı desibel demektir. Bant genişliği daralırken sinyalin fazı da frekansa göre kayar; her kutup doksan dereceye kadar faz kayması ekler. Yükselteci zincirlerken bant genişliklerini çarpmak yerine her katın zaman sabitini ayrı ayrı hesaplamak gerekir; baskın olan en yavaş kutup toplam bant genişliğini belirler. Bu yüzden yüksek hızlı tasarımlarda ilk katı küçük kazançlı ve geniş bantlı seçmek, sonraki katlarda kazancı artırmak yaygın bir stratejidir.

### 06.3 Kaskat Yükselteçler ve Tampon (0:44)

Tek bir transistör kazancı sınırlıdır; daha fazlası için katları zincirleriz. İki ortak emetör katı seri bağlanırsa kazançlar çarpılır: yüz çarpı yüz, on bin kat, yani seksen desibel. Ama katlar birbirini yükler; ikinci katın giriş direnci birinci katın kollektör direnciyle paralel görünür ve kazancı düşürür. Bu yüzden aralara tampon koyarız: ortak kollektör, yani emetör izleyici, kazancı bir civarında tutarken yüksek giriş ve düşük çıkış direnci sunar. MOSFET'te karşılığı ortak savak, ardından ortak kaynak katıdır; kaskat yapıda bir transistörü ortak baz olarak dizmek Miller etkisini azaltır ve bant genişliğini açar. İyi bir yükselteç, kazanç kadar empedans uyumunu da düşünür.

### 06.4 Güç Sınıfları: A, AB, B ve D (0:45)

Çıkış katı, yükseltilen sinyali hoparlöre veya motora güç olarak teslim eder. Sınıf A yükselteçte transistör sinyalin tamamı boyunca iletimde kalır; doğrusallık mükemmeldir ama verim dirençli yükte en fazla yüzde yirmi beş, bobinli yükte yüzde ellidir. Sınıf B itme-çekme düzeninde iki transistör yarım dalgaları sırayla işler; teorik verim yüzde yetmiş sekiz virgül beşe çıkar, ancak sıfır geçişinde çaprazlama bozulması doğar. Sınıf AB, küçük bir öngerilim akımıyla bu bozulmayı azaltır ve ses yükselteçlerinin standardıdır. Sınıf D ise transistörleri anahtar olarak yüksek hızda açıp kapatır; verim yüzde doksanları aşar, çıkıştaki darbe genişliği modülasyonlu sinyal alçak geçiren filtreyle geri kazanılır.

---

## Bölüm 07 — Geri Besleme ve Kararlılık

*GERİ BESLEME · Çıktının bir kısmını girişe geri vermek: kazancı dizginleyip bant genişliğini, doğrusallığı ve empedansları kazanmak.*

**4 sahne · 3:28** · Laboratuvar: opamp

### 07.1 Negatif Geri Besleme: İlaç Gibi (0:42)

Negatif geri besleme, çıkıştan ölçülen bir kısmı girişten çıkarır; böylece devre kendi hatasını düzeltir. Açık çevrim kazancı A ve geri besleme oranı beta ise kapalı çevrim kazancı A bölü bir artı A beta olur. Payda birden çok büyükse kazanç neredeyse yalnızca beta'ya, yani dış dirençlerin oranına bağlı kalır. Açık çevrim kazancı yüz bin ve beta yüzde bir ise kapalı çevrim kazancı yaklaşık yüz olur; kazanç hatası binde bir civarındadır. Döngü kazancı A beta büyüdükçe transistörün sıcaklıkla değişen parametreleri, üretim toleransları ve bozulma bastırılır. Bedeli ise kazançtan feragat etmektir; mühendislik bu takası bilinçli yapar.

### 07.2 Bant Genişliği ve Empedanslar (1:19)

Geri besleme kazancı düşürürken bant genişliğini hemen hemen aynı oranda açar. Açık çevrim kazancı yüz desibel ve ilk kutup on hertz olan bir yükselteci düşünelim; kazanç-bant çarpımı yaklaşık bir megahertz'tir. Kazancı yüze indirirsek kapalı çevrim bant genişliği on kilohertze çıkar. Aynı döngü kazancı bozulmayı, gürültüyü ve besleme dalgalanmasının etkisini de bastırır. Empedanslarda ise seri geri besleme giriş direncini bir artı A beta kat büyütür, paralel geri besleme küçültür; çıkıştan gerilim örnekleyen düzen çıkış direncini aynı oranda düşürür. İdeal op-amp devrelerinin yüksek giriş, sıfıra yakın çıkış direnci bu geri besleme mimarisinden doğar. Geri besleme, doğrusal olmayan transistör eğrisini düzleştirirken harmonik bozulmayı da döngü kazancı kadar azaltır. Ancak bunun bedeli, açık çevrimdeki çok yüksek kazancı kullanmayı bırakmaktır; kapalı çevrim kazancı artık yalnız geri besleme ağıyla belirlenir. Eğer geri besleme ağı frekansa bağlıysa, yüksek frekanslarda beta değeri değişir ve kazanç yeniden yükselmeye başlar; bu da kararlılığı tehdit eder. Bu nedenle bant genişliğini genişletmek isterken döngü kazancının yeterli olduğu frekans aralığında kaldığımızdan emin oluruz. Doğru tasarım, kazanç ile kararlılık arasındaki dengeyi bilinçle kurar.

### 07.3 Dört Geri Besleme Topolojisi (0:43)

Geri beslemeyi girişte seri veya paralel, çıkışta gerilim veya akım örnekleyerek birleştiririz; dört temel topoloji ortaya çıkar. Seri-paralel, yani gerilim-serisi geri besleme giriş direncini büyütür, çıkış direncini küçültür; evirmeyen op-amp yükselteci buna örnektir. Paralel-paralel, yani gerilim-şönt geri besleme hem giriş hem çıkış direncini düşürür; eviren yükselteç ve transempedans yükselteçleri bu sınıftadır. Seri-seri düzen çıkış direncini artırıp akım kaynağı gibi davranır; transiletkenlik yükselteçlerinde kullanılır. Paralel-seri topoloji ise akım kazancı sunar. Doğru topolojiyi seçmek, sinyal kaynağının ve yükün empedansına bakmakla başlar.

### 07.4 Kararlılık, Barkhausen ve Osilatörler (0:44)

Geri besleme her zaman dost değildir: frekansa bağlı faz kayması yüz seksen dereceyi aştığında negatif geri besleme pozitife dönüşür ve devre osilasyona girebilir. Kararlılık için kazanç marjı ve faz marjı ölçülür; iyi bir tasarımda faz marjı en az kırk beş ila altmış derece olmalıdır. Tersine, osilatör yapmak istiyorsak bunu bilinçli olarak tasarlarız: Barkhausen kriteri, döngü kazancının frekansta bire eşit ve toplam faz kaymasının sıfır veya üç yüz altmış derece olmasını ister. Wien köprüsü osilatöründe on kiloohm ve on nanofaradlık RC ağı bin beş yüz doksan iki hertzde sıfır faz verir; yükselteç kazancı tam olarak üç ayarlanır ve sinüs dalgası kendiliğinden doğar.

---

## Bölüm 08 — Op-Amp: Analogun İsviçre Çakısı

*OP-AMP · İdeal op-amp, sanal toprak, eviren-evirmeyen, toplayıcı, integral ve karşılaştırıcı: tek yapı taşıyla onlarca devre.*

**5 sahne · 4:10** · Laboratuvar: opamp

### 08.1 İdeal Op-Amp ve Altın Kurallar (0:42)

Operasyonel yükselteç, adını analog hesaplama çağındaki toplama, çarpma ve integral işlemlerinden alır. İdeal modelde açık çevrim kazancı sonsuz, giriş direnci sonsuz, çıkış direnci sıfır ve bant genişliği sonsuzdur. Negatif geri besleme kurulduğunda bu soyutlama iki altın kurala indirgenir: girişler arasındaki gerilim farkı sıfır olur, yani sanal kısa devre oluşur; ve op-amp girişlerine akım akmaz. Gerçek bir 741'de açık çevrim kazancı yüz desibelin üzerinde, kazanç-bant çarpımı yaklaşık bir megahertz, slew hızı ise yarım volt bölü mikrosaniye civarındadır. Yine de besleme rayları sınırlıdır; çıkış hiçbir zaman besleme gerilimini aşamaz.

### 08.2 Eviren ve Evirmeyen Yükselteçler (1:23)

Eviren yükselteçte giriş gerilimi giriş direnci üzerinden eksi girişe gelir; artı giriş topraklanmıştır, dolayısıyla eksi giriş sanal toprakta tutulur. Kazanç, eksi geri besleme direncinin giriş direncine bölümüdür. Yirmi iki kiloohm ve iki virgül iki kiloohm kazancı eksi on yapar; yarım voltluk bir giriş, beş voltluk ters fazlı bir çıkışa dönüşür. Evirmeyen düzenin girişi artı uca verilir; kazanç bir artı geri besleme direncinin toprak direncine oranıdır. On sekiz kiloohm ve iki kiloohm yine on kat kazanç verir ama çıkış girişle aynı fazdadır ve giriş direnci çok yüksektir. Her iki devrede de çıkış, besleme raylarına sıfır virgül bir ila iki volt kala doyuma girer. Eviren yükseltecin giriş direnci büyük ölçüde giriş direnci R_in ile sınırlıdır; bu yüzden yüksek empedanslı sensörleri doğrudan bağlamak sinyali zayıflatır. Evirmeyen düzen ise girişi doğrudan op-amp'ın yüksek dirençli artı girişine verir, dolayısıyla çok daha az yük getirir. Kazancı ayarlamak için geri besleme direncini değiştirmek kolaydır, ancak çok yüksek kazançlarda bant genişliği kazanç-bant çarpımı nedeniyle daralır. Ayrıca giriş gerilimi besleme raylarının dışına yaklaşırsa giriş katı doğrusal çalışmaz; ortak mod aralığı veri sayfasından kontrol edilmelidir. Çıkış akımı da yüke yetmelidir; aksi hâlde gerilim düşer ve kırpılma başlar.

### 08.3 Toplayıcı, Fark Alıcı ve Enstrümantasyon (0:40)

Sanal toprak harika bir toplama noktasıdır: birden çok giriş kendi dirençleriyle eksi girişe akar, toplam akım geri besleme direncinden geçer ve gerilimler ağırlıklı olarak toplanır. On kiloohm geri besleme, on kiloohm ve yirmi kiloohm giriş dirençleriyle iki volt ve bir voltluk girişler eksi iki virgül beş voltluk çıkış verir. Fark alıcı ise iki girişin farkını yükseltir; dört direncin oranı tam eşleşmezse ortak mod sinyali sızar, bu yüzden CMRR direnç toleransına çok duyarlıdır. Enstrümantasyon yükselteci üç op-amp ve tek bir kazanç direnciyle bu sorunu çözer; sensör köprülerinde, tıbbi cihazlarda ve endüstriyel ölçümde standarttır.

### 08.4 İntegral, Türev ve Dalga Şekillendirme (0:42)

Geri besleme koluna kondansatör koyunca matematik değişir. Eviren integral alıcıda giriş direnci R üzerinden gelen akım kondansatörü şarj eder; çıkış, girişin eksi bir bölü R C katı süreklilik integralidir. On kiloohm ve on nanofarad yüz mikrosaniyelik zaman sabiti verir; girişe artı bir volt uygularsak çıkış saniyede on bin volt hızla, yani milisaniyede on volt eğimle düşer. Girişe kare dalga verirsek çıkış üçgen dalgaya dönüşür. R ve C nin yerini değiştirmek türev alıcı yapar; çıkış girişin değişim hızıyla orantılıdır ve gürültüyü yükseltir. Bu iki blok fonksiyon üretecinin, PID denetleyicinin ve rampa tipi analog-dijital çeviricinin temelidir.

### 08.5 Karşılaştırıcı ve Schmitt Trigger (0:42)

Geri besleme yoksa op-amp bir yükselteç değil, karşılaştırıcıdır. Artı giriş eksi girişten yüksekse çıkış pozitif raya, düşükse negatif raya yapışır; böylece sinüs veya üçgen girişi kare dalgaya çevrilir. Ama giriş eşik civarında gürültüyle titriyorsa çıkış defalarca zıplar. Pozitif geri besleme ekleyerek Schmitt trigger yaparız: artı ucun gerilimi çıkıştan iki dirençle bölünür ve iki ayrı eşik oluşur. On voltluk raylarda bir kiloohm ve dokuz kiloohm ile üst ve alt eşikler artı eksi bir volt olur; giriş bu genişlikteki histerezis bandını aşmadan çıkış değişmez. Böylece gürültülü bir sensör sinyali temiz bir dijital kenara dönüşür.

---

## Bölüm 09 — Filtreler ve Frekans Dünyası

*FİLTRELER · RC ve LC devrelerinden Butterworth ve Chebyshev’e: hangi frekansı geçireceğinize siz karar verin.*

**4 sahne · 3:43** · Laboratuvar: filter

### 09.1 Frekans Alanı ve RC Alçak Geçiren (0:43)

Bir sinyalin içindeki frekansları ayırmak istediğimizde filtreler devreye girer. En basit alçak geçiren filtre, seri bir direnç ve çıkışa paralel bir kondansatördür: alçak frekansta kondansatör yüksek empedans gösterir ve sinyal yüke ulaşır; yüksek frekansta kondansatör toprağa kısa devreye yaklaşır ve çıkış söner. Kesim frekansı bir bölü iki pi R C dir; bir kiloohm ve yüz nanofarad bin beş yüz doksan iki hertz verir. Bu frekansta kazanç eksi üç desibel, faz kayması eksi kırk beş derecedir. Ötesinde kazanç her on kat frekansta yirmi desibel düşer. R ile C nin yerini değiştirirsek yüksek geçiren filtre elde ederiz; DC ve düşük frekanslar engellenir.

### 09.2 LC Rezonans ve Q (1:25)

Bir kondansatör ile bobin yan yana gelince enerji aralarında ileri geri salınır ve devre bir rezonans frekansı kazanır. Seri LC devrede rezonans, bir bölü iki pi karekök L C ile bulunur; on mikrohenri ve yüz nanofarad yüz elli dokuz kilohertz verir. Bu frekansta bobinin ve kondansatörün reaktansları eşit büyüklükte ve zıt işaretlidir; saf direnç kalır. Kalite faktörü Q, rezonans frekansının bant genişliğine oranıdır. Seri devrede Q, bir bölü R çarpı karekök L bölü C dir. On ohm ile Q bir olur ve bant genişliği yüz elli dokuz kilohertz iken, direnci bir ohm'a indirirsek Q on olur ve bant yalnızca on beş virgül dokuz kilohertze daralır. Yüksek Q, seçiciliği artırır. Rezonans devresinin seçiciliği Q ile ölçülür: bant genişliği yaklaşık merkez frekans bölü Q kadardır. Bu yüzden Q'yu on kat artırmak bandı on kat daraltır ve komşu istasyonları ayırmayı kolaylaştırır. Ancak yüksek Q yalnız dirençle değil, bobindeki kayıplarla ve dış yükün devreye bağlanma biçimiyle de belirlenir. Gerçek bobinlerin özdirenci sıcaklıkla artar, kondansatörlerin kayıpları da frekansla değişir. Orta bantta bobinin ve kondansatörün reaktansları eşit büyüklükte ve zıt işaretli olduğundan toplamları sıfırlanır; devreye yalnız direnç kalır ve akım en yüksek değerine ulaşır. Bu nedenle rezonans eğrisi tepe noktasını tam o frekansta verir.

### 09.3 Aktif Filtreler: Sallen-Key ve Butterworth (0:49)

Op-amp kullanarak direnç ve kondansatörlerle kurulan filtreye aktif filtre diyoruz; bobinin hacminden kurtulur, çıkışı düşük empedanslı olur ve kazancı da ayarlayabiliriz. En yaygın iki kutuplu yapı Sallen-Key alçak geçirendir: eşit iki direnç ve eşit iki kondansatör, kesim frekansını belirler; geri besleme bölücüsünün kazancı ise Q kalite faktörünü belirler. Butterworth tepkisi en düz geçirme bandını ister: Q yaklaşık sıfır virgül yedi yüz yedi ve buna karşılık gelen kazanç üç eksi bir bölü Q, yani bir virgül elli dokuz olur. Chebyshev biraz daha dik bir kesim uğruna geçirme bandında sıfır virgül beş desibellik dalgalanmaya izin verir; Q yaklaşık sıfır virgül seksen altı, kazanç bir virgül seksen dört olur. Bessel ise darbe şeklini korumak için daha düşük Q seçer.

### 09.4 Filtre Seçimi: Bode, Roll-off ve Uygulama (0:46)

Filtre tasarımında ilk karar hangi frekansların geçeceği, ikincisi kesimin ne kadar dik olacağıdır. Birinci derece bir filtre on kat frekansta yirmi desibel, ikinci derece kırk, dördüncü derece seksen desibel zayıflatır. Sallen-Key katlarını zincirleyerek dördüncü ve daha yüksek dereceli filtreler kurarız; her katın Q değeri Butterworth veya Chebyshev polinomuna göre seçilir. Bode grafiği hem genliği hem fazı gösterir; faz kayması zaman gecikmesine yol açar, bu yüzden kontrol döngülerinde ve ses sistemlerinde grup gecikmesi de önemlidir. Ses hoparlörlerinde aktif geçiş filtreleri, veri toplamada aliasing önleyici alçak geçirenler, gürültü bastırmada bant geçirenler kullanılır. Filtre, analog tasarımın en yaratıcı alanıdır.

---

## Bölüm 10 — Gürültü, Bozulma ve Gerçek Dünya

*GÜRÜLTÜ · Termal gürültü, SNR, THD, CMRR ve toprak döngüsü: ideal denklemlerle gerçek ölçümler arasındaki fark.*

**4 sahne · 3:42**

### 10.1 Termal Gürültü: Elektronların Fısıltısı (1:22)

Sıcaklık mutlak sıfırın üzerinde olduğu sürece elektronlar rastgele hareket eder ve her direnç kendi içinde bir gürültü gerilimi üretir. Bu termal gürültünün etkin değeri, dört çarpı Boltzmann sabiti çarpı mutlak sıcaklık çarpı direnç çarpı bant genişliğinin kareköküdür. Bir kiloohm için spektral yoğunluk oda sıcaklığında yaklaşık dört nanovolt bölü karekök hertzdir. Yirmi kilohertzlik ses bandında toplam gürültü sıfır virgül elli sekiz mikrovolt etkin değer olur. Bu gürültü beyazdır, yani spektrumda her frekansta aynı yoğunluktadır. Direnci düşürmek veya bant genişliğini daraltmak gürültüyü azaltır; sıcaklığı düşürmek ise ancak karekök oranında işe yarar. Termal gürültü, tek tek elektronların rastgele ısıl hareketinden doğar ve devreye özgü bir kaynak değildir; her dirençte sıcaklıkla birlikte vardır. Bu yüzden gürültü tabanını sıfırlamak mümkün değildir, ancak doğru direnç seçimiyle küçültülebilir. Örneğin yüksek empedanslı bir sensörü doğrudan okuyan devre, sensörün kendi gürültüsünü ve giriş katının gürültüsünü birlikte yükseltir. Gürültü analizinde dirençlerin yanında op-amp'ın gerilim ve akım gürültüsü de hesaba katılır; hangisinin baskın olduğu kaynak empedansına bağlıdır. Düşük gürültü tasarımı, bant genişliğini ihtiyaçtan fazla açmamakla ve ilk katı doğru seçmekle başlar.

### 10.2 SNR, Gürültü Bütçesi ve Ortalama (0:45)

Bir ölçümün kalitesini sinyalin gürültüye oranı belirler. Gerilim oranlarında desibel, yirmi logaritma sinyal bölü gürültü ile hesaplanır. Bir voltluk etkin sinyal, sıfır virgül elli sekiz mikrovoltluk gürültünün yüz binlerce katıdır; bu da yaklaşık yüz yirmi beş desibellik bir dinamik aralık demektir. Gürültüyü azaltmanın pratik bir yolu ortalamadır: birbirinden bağımsız N ölçümün ortalaması gürültüyü karekök N kat azaltır. On altı ölçüm ortalaması sinyal-gürültü oranını on iki desibel iyileştirir; yüz ölçüm ise yirmi desibel kazandırır. Ancak bu yalnızca gürültü rastgele ve girişim periyodik değilse işe yarar. Kazanç katmanlarını sıralarken ilk katın gürültüsü baskın olduğu için düşük gürültülü ön yükselteç şarttır.

### 10.3 Bozulma: THD, Harmonikler ve ENOB (0:49)

Doğrusal olmayan bir yükselteç sinüse kendi harmoniklerini ekler: ikinci, üçüncü ve daha yüksek katlar temel frekansın tam katlarında belirir. Toplam harmonik bozulma, harmoniklerin etkin değerlerinin kareleri toplamının karekökünün temel bileşene oranıdır. Temel yüzde üç ikinci, yüzde bir üçüncü harmonik içeriyorsa toplam bozulma yüzde üç virgül on altıdır. Bozulma ve gürültüyü birlikte ölçen büyüklük THD artı N dir; binde bir, yani eksi altmış desibel olduğunda sinyal-gürültü ve bozulma oranı altmış desibeldir. Bir analog-dijital çeviricinin etkin bit sayısı bu değerden bir virgül yetmiş altı çıkarılıp altı virgül sıfır ikiye bölünerek bulunur; altmış desibel yaklaşık dokuz virgül yedi bit eder. Kırpılan bir sinüsün tepe noktaları bu harmonikleri en belirgin şekilde üretir.

### 10.4 CMRR, PSRR ve Toprak Döngüsü (0:45)

Gerçek op-amp iki girişe aynı anda gelen ortak mod gerilimini tamamen yok edemez. CMRR, diferansiyel kazancın ortak mod kazancına oranıdır; doksan desibel, ortak modun yalnızca otuz iki binde birinin çıkışa ulaştığı anlamına gelir. Benzer şekilde PSRR, besleme dalgalanmasının çıkışa ne kadar sızdığını ölçer; seksen desibel iyi bir değerdir. Gerçek dünyanın en sinsi düşmanı ise toprak döngüsüdür: bir amperlik dönüş akımı, on miliohm'luk ortak toprak yolunda yüz milivoltluk elli hertz gürültüsü doğurur ve bu doğrudan hassas sensör sinyaline biner. Yıldız topraklama, diferansiyel ölçüm, izolasyon ve tek noktadan referans bu döngüyü kırar; gürültüyü yok etmek değil, yolunu kesmek gerekir.

---

## Bölüm 11 — Güç Kaynağı ve Regülasyon

*GÜÇ KAYNAĞI · Trafo, doğrultucu, kapasitör, lineer regülatör, LDO ve buck dönüştürücü: şebekeden temiz DC’ye.*

**4 sahne · 3:40**

### 11.1 Trafo ve Doğrultucu: Şebekeden DC’ye (0:41)

Bir güç kaynağı önce şebeke gerilimini güvenli ve uygun bir seviyeye indirir. İki yüz otuz voltu on iki volta düşüren bir trafoda sarım oranı yaklaşık on dokuz virgül iki birdir; ideal güç korunumu gereği sekonderden iki amper çekilirse primerden yalnızca yüz dört miliamper çekilir. On iki volt efektif, on altı virgül doksan yedi volt tepe yapar. Köprü doğrultucuda iki diyotluk düşüşü çıkarınca tepe çıkış on beş virgül elli yedi volt kalır. Çıkışa iki bin iki yüz mikrofaradlık bir kondansatör ve yüz ohm luk yük koyarsak dalgalanma yüz hertzde küçülür; ortalama çıkış on beş virgül iki volt, tepe arası dalgalanma ise yaklaşık sıfır virgül altmış dokuz volt olur.

### 11.2 Lineer Regülatör: 7805 ve Isı (0:45)

Doğrultulmuş gerilim hâlâ dalgalıdır ve yükle değişir; regülatör bu farkı soğurur. Klasik 7805 lineer regülatörü girişinden en az iki volt fazla ister ve çıkışı beş voltta tutar. Dokuz volt girişten yarım amper çekiyorsak regülatörün üzerinde dört volt kalır; iki vat ısı üretir. Verim yalnızca beş bölü dokuz, yani yüzde elli beş virgül altıdır. Bu ısıyı atmak için termal direnç hesabı yaparız: ortam sıcaklığı yirmi beş derece ve birleşim-ortam termal direnci elli derece bölü vat ise iki vat yüz derece sıcaklık artışı demektir ve birleşim yüz yirmi beş dereceye çıkar. Soğutucu veya daha verimli bir topoloji gerekir; regülatörün girişine ve çıkışına kondansatör koymak da kararlılık için zorunludur.

### 11.3 LDO ve Verimlilik (1:28)

Düşük düşüşlü regülatör yani LDO, giriş ile çıkış arasındaki farkı yüz milivoltler seviyesine indirir. Böylece aradaki gerilim farkı küçülür, ısı azalır ve verim yükselir. Beş volt çıkış için 7805 en az yedi voltla beslenmek zorundayken verim yüzde yetmiş bir civarındadır; bir amperde düşüşü sıfır virgül iki volt olan LDO beş virgül iki voltla beslenirse verim yüzde doksan altıya çıkar. LDO'nun bedeli, yüksek akımda geçiş elemanının direnci ve kararlılık için gereken uygun çıkış kondansatörüdür. Ayrıca pil gerilimi düştükçe LDO çalışmaya devam eder ama ısısı artar. Düşük gürültülü analog ve RF beslemelerde LDO hâlâ ilk tercihtir. LDO'nun verimlilik avantajı yalnız giriş-çıkış farkı küçükken geçerlidir. Aradaki fark büyüdükçe lineer regülatör de diğerleri gibi ısı üretir; beş volttan on iki volta çıkan farkta verim yüzde kırk bir virgül yediye düşer. Bu yüzden giriş gerilimi çıkışa ne kadar yakın seçilebiliyorsa verim o kadar yüksek olur; ancak düşük düşüş, dalgalanmaya karşı payı da azalttığı için giriş kondansatörü ve regülasyon marjı dikkatle hesaplanır. Ayrıca LDO'nun kendi çalışma akımı, hafif yüklerde verimi belirleyen başka bir etkendir; mikroamper seviyesindeki bu akım, pille çalışan cihazların bekleme süresini uzatır. Doğru topoloji seçimi, giriş gerilimi aralığı, yük akımı ve ısı bütçesinin birlikte değerlendirilmesiyle yapılır.

### 11.4 Buck, Boost ve Anahtarlamalı Güç (0:46)

Verim yüzde doksanın üzerine çıkmak istiyorsak transistörü anahtar gibi kullanmalıyız. Buck yani düşürücü dönüştürücüde anahtar yüksek frekansta açılıp kapanır, bobin akımı darbeleri yumuşatır ve kondansatör çıkışı düzler. İdeal sürekli iletimde görev döngüsü çıkış bölü giriştir; on iki volttan beş volta bu oran sıfır virgül kırk iki olur. Yirmi iki mikrohenri bobin ve beş yüz kilohertz anahtarlama frekansıyla bobin akımı dalgalanması sıfır virgül iki yüz altmış beş amper, kırk yedi mikrofaradlık çıkış kondansatörüyle gerilim dalgalanması yalnızca bir virgül dört milivolt olur. Boost yükselticide çıkış, giriş bölü bir eksi görev döngüsüdür. Anahtarlamalı kaynaklar verimlidir ama anahtarlama gürültüsü ve düzen hassasiyeti ister.

---

## Bölüm 12 — PCB'ye Doğru: Breadboard'dan Ürüne

*PCB & ÜRETİM · Breadboard, lehim, decoupling, toprak, ölçüm ve hata avı: devreyi güvenle çalışan bir ürüne dönüştürmek.*

**5 sahne · 4:26**

### 12.1 Breadboard: Lehimden Önce (1:23)

Devre denemenin en hızlı yolu breadboard'dur. İçindeki yaylı metal klipler, orta oluk etrafında beşerli sıralar hâlinde dikey olarak bağlıdır: aynı sütundaki beş delik birbirine bağlıdır, orta oluk ise iki yanı ayırır. Entegreler bu oluğun üzerine oturtulur; böylece iki sıradaki bacaklar kısa devre olmaz. Delikler arası mesafe iki virgül elli dört milimetredir, yani bir onda bir inçtir. Kenarlardaki uzun raylar besleme ve toprak için kullanılır. Breadboard hızlıdır ama her klipte onlarca miliohm temas direnci, kablolarda ise küçük parazit kapasitesi vardır; yüksek frekanslı ve hassas devrelerde son sözü PCB söyler. Breadboard üzerinde yüksek akım taşıyan güç hatlarını kısa tutmak ve aynı rayı hem beslemeye hem sinyale ortak kullanmamak önemlidir. Entegre bacaklarını yerleştirirken orta oluğun doğru yanda kalmasına dikkat edilir; aksi hâlde bacaklar aynı klip sırasına düşer ve kısa devre olur. Uzun atlama kabloları anten gibi davranıp gürültü toplayabilir, bu yüzden sinyal kablolarını kısa ve toprak dönüşüne yakın tutmak gerekir. Ayrıca breadboard'daki temas direnci sıcaklıkla ve oksitlenmeyle artar; ölçüm sonuçları kararsız görünüyorsa bağlantıları yeniden bastırmak veya lehimli bir kartla doğrulamak gerekir. Prototip çalıştığında bir sonraki adım, şemayı ve yerleşimi PCB'ye taşımaktır.

### 12.2 Lehim: Metalurji ve Isı (0:49)

Lehim, yalnızca yapıştırıcı değil, alaşım oluşturan bir metalürji işlemidir. Kalay-kurşun ötektik lehimi yüz seksen üç derecede erir; kurşunsuz SAC305 alaşımı ise iki yüz on yedi ila iki yüz yirmi derecede yumuşar. Bu yüzden kalaylı lehimde havya ucu üç yüz yirmi-üç yüz elli derece, kurşunsuzda üç yüz elli-üç yüz seksen derece civarında tutulur. İyi bir lehim parlak, koni biçimli ve ıslaktır; soğuk lehim matt ve grenlidir, köprü ise iki pad'i birleştirir. Önce pad ve bacak birlikte ısıtılır, sonra lehim beslenir ve hemen çekilir; uzun ısıtma pad'i kaldırır. Flux oksidi temizler, havalandırma ve koruyucu gözlük şarttır. ESD bileklik ve topraklanmış mat, statik yükten duyarlı parçaları korur.

### 12.3 Decoupling ve Toprak: Sessiz Güç (0:47)

Bir entegre her anahtarlandığında besleme akımını nanoboyutlu darbeler hâlinde çeker; bu darbeleri yoldaki endüktans karşılamaya çalışırsa besleme gerilimi titrer. Çözüm decoupling kondansatörüdür: her entegrenin besleme bacağının hemen yanına yüz nanofaradlık seramik bir kondansatör ve biraz uzağa on mikrofaradlık bir tampon koyarız. Yüz nanofarad on megahertzde yaklaşık sıfır virgül on altı ohm empedans gösterir; yüksek frekansta kısa devre gibidir. Kritik olan kondansatörün varlığı değil, akım döngüsünün alanıdır: gidiş ve dönüş izleri ne kadar yakınsa endüktans o kadar küçüktür. Toprak, tek bir noktada birleşen yıldız düzeninde veya kesintisiz bir düzlem olarak tasarlanır; dijital ve analog dönüş yolları ayrılır.

### 12.4 PCB Tasarımı ve Termal Yönetim (0:43)

Breadboard'dan PCB'ye geçerken amaç yalnızca lehimi kalıcı kılmak değil, parazitleri ve ısıyı yönetmektir. Bakır izlerin her milimetresi yaklaşık bir nanohenri endüktans taşır; bir via da yaklaşık aynı mertebede endüktans ekler. Bu yüzden yüksek akımlı yollar kısa ve geniş, geri dönüş yolu ise hemen altındaki toprak düzlemidir. Akım ölçümlerinde gerilim düşüşünü ölçen Kelvin bağlantısı kullanılır: güç yolu ile ölçüm yolu ayrılır. Isı için bakır alanı ve termal via dizileri bir ısı yayıcı gibi çalışır; güçlü transistörlerin altına çok sayıda via koymak birleşim sıcaklığını düşürür. Tasarım kuralları, bileşen yerleşimi ve okunabilir silkscreen, ilk kartın çalışma şansını artırır.

### 12.5 Ölçmek ve Hata Avlamak (0:46)

Çalışmayan bir kartın önünde ilk kural panik yapmamaktır: önce besleme raylarını ölçün, sonra önyargı noktalarını, ardından sinyal yolunu izleyin. Multimetre on megaohm giriş direnciyle yavaş işaretleri iyi okur; osiloskop ise dalga şeklini ve zamanlamayı gösterir. On katlı probun giriş direnci yine on megaohm, kapasitesi on iki pikofarad civarındadır; yüz megaherzlik bir osiloskobun yükselebileceği en kısa kenar süresi yaklaşık üç virgül beş nanosaniyedir. Sıcak bir parça kısa devreye, soğuk bir bölge ise kopuk bağlantıya işaret eder. Sinyal enjeksiyonu, böl-ve-yönet yöntemi ve karşılaştırmalı ölçüm, hata avının en güvenilir araçlarıdır. Artık kendi devrenizi kurmaya hazırsınız.

---

## Mini Test — 26 Açıklamalı Soru

Her bölümde 2 soru; doğru cevap ve kısa açıklama sorunun hemen altındadır. Uygulamada her seçim anında değerlendirilir, doğru cevap ve açıklama gösterilir; puan `localStorage` içinde saklanır.

### Bölüm 00 — Elektriğin ABC'si

**00.1.** On iki voltluk bir kaynağa dört ohm luk bir direnç bağlanırsa devreden geçen akım ve direncin harcadığı güç nedir?

A) 3 A ve 36 W
B) 0,33 A ve 4 W
C) 48 A ve 576 W
D) 3 A ve 12 W

**Cevap:** A — Ohm yasasıyla I = V / R = 12 / 4 = 3 A. Güç P = V · I = 12 · 3 = 36 W; aynı sonuç I²R = 9 · 4 = 36 W ve V²/R = 144 / 4 = 36 W ile de bulunur.

**00.2.** Bir devredeki direncin üzerindeki gerilimi ölçmek için voltmetre nasıl bağlanmalıdır?

A) Direncin serisine, akımın geçtiği yolun ortasına
B) Direncin iki ucuna paralel; giriş direnci yüksek olduğu için devreyi çok az yükler
C) Devrenin enerjisi kesilip ohm kademesine alınarak
D) Kaynağın negatif ucuna tek probla

**Cevap:** B — Voltmetre ölçülecek iki nokta arasındaki gerilim farkını okur, bu nedenle paralel bağlanır. Yüksek giriş direnci (masaüstünde tipik olarak 10 MΩ) sayesinde devreden çektiği akım ihmal edilebilir. Enerjisiz ölçüm yalnızca direnç ölçümü için gereklidir.

### Bölüm 01 — Devre Yasaları ve Ağ Teoremleri

**01.1.** On iki voltluk kaynağa seri bağlı on kiloohm ve beş kiloohm luk bir gerilim bölücünün çıkışına on beş kiloohm luk bir yük bağlanırsa çıkış gerilimi yaklaşık kaç volt olur?

A) 4,00 V
B) 3,27 V
C) 6,00 V
D) 2,00 V

**Cevap:** B — Yüksüz çıkış 12 · 5/(10+5) = 4 V olurdu. Yükle birlikte 5 kΩ ile 15 kΩ paralel: 5·15/(5+15) = 3,75 kΩ. Yeni bölücü: 12 · 3,75/(10+3,75) = 3,273 V. Yükün paralel etkisi çıkışı düşürür.

**01.2.** Thevenin eşdeğer gerilimi 4 V ve eşdeğer direnci 2 Ω olan bir kaynağa 6 Ω luk yük bağlanırsa yük akımı ve yüke aktarılan güç ne olur?

A) 0,5 A ve 1,5 W
B) 0,67 A ve 2,67 W
C) 1 A ve 6 W
D) 0,5 A ve 2 W

**Cevap:** A — I = Vth / (Rth + RL) = 4 / (2 + 6) = 0,5 A. Yük gerilimi 0,5 · 6 = 3 V; güç P = V · I = 3 · 0,5 = 1,5 W (ya da I²·RL = 0,25 · 6 = 1,5 W). En fazla güç aktarımı RL = Rth = 2 Ω olduğunda 2 W olurdu.

### Bölüm 02 — Kapasitör ve İndüktör: Enerjinin Geçici Hâli

**02.1.** On kiloohm ve yüz mikrofaradlık bir RC devresinde zaman sabiti ve kondansatör geriliminin kaynağın %63,2 sine ulaştığı süre nedir?

A) 0,1 s ve 0,1 s
B) 1 s ve 1 s
C) 10 s ve 6,3 s
D) 1 s ve 5 s

**Cevap:** B — τ = R·C = 10.000 Ω · 100×10⁻⁶ F = 1 s. Şarj eğrisi V(t) = Vs(1 − e^(−t/τ)); t = τ = 1 s konduğunda 1 − e⁻¹ ≈ 0,632 olur. %99,3 e ulaşmak için yaklaşık 5τ = 5 s gerekir.

**02.2.** Bir kiloohm ve yüz nanofaradlık RC alçak geçiren filtrenin kesim frekansı yaklaşık kaçtır?

A) 159 Hz
B) 1,59 kHz
C) 15,9 kHz
D) 159 kHz

**Cevap:** B — fc = 1 / (2πRC) = 1 / (2π · 1000 · 100×10⁻⁹) ≈ 1591,5 Hz, yani yaklaşık 1,59 kHz. Bu frekansta |H| = 1/√2 ≈ 0,707 (−3 dB) ve faz kayması −45° olur.

### Bölüm 03 — Yarı İletkenin Doğuşu: Diyot

**03.1.** On iki volt efektif değerindeki (12 V rms, 50 Hz) bir kaynak köprü doğrultucuyla doğrultuluyor; her diyotta 0,7 V düşüş var. Kondansatörsüz tepe çıkış gerilimi yaklaşık kaç volttur?

A) 12,0 V
B) 16,97 V
C) 15,57 V
D) 10,8 V

**Cevap:** C — Tepe gerilimi 12·√2 ≈ 16,97 V. Köprüde akım her yarım dalgada iki diyottan geçer: 2 × 0,7 = 1,4 V düşer. Tepe çıkış ≈ 16,97 − 1,4 = 15,57 V. (Tek diyotlu yarım dalgada 0,7 V düşerdi.)

**03.2.** Beş voltluk bir kaynaktan ileri gerilimi 2,0 V olan kırmızı LED i 15 mA ile yakmak için seri direnç kaç ohm seçilmelidir?

A) 100 Ω
B) 200 Ω
C) 333 Ω
D) 47 Ω

**Cevap:** B — Direnç üzerinde kalan gerilim 5 − 2 = 3 V. Ohm yasasıyla R = V / I = 3 / 0,015 = 200 Ω. Direncin harcadığı güç 3 · 0,015 = 45 mW olur; standart 220 Ω değeri ile akım ≈ 13,6 mA olur.

### Bölüm 04 — BJT: Akımla Kontrol

**04.1.** Akım kazancı β = 150 olan bir NPN transistörde baz akımı 20 µA ise kollektör ve emetör akımları nedir?

A) Ic = 3,0 mA, Ie = 3,02 mA
B) Ic = 3,0 mA, Ie = 2,98 mA
C) Ic = 0,13 mA, Ie = 0,13 mA
D) Ic = 30 mA, Ie = 30,02 mA

**Cevap:** A — Ic = β·Ib = 150 · 20 µA = 3000 µA = 3,0 mA. Ie = Ic + Ib = 3,0 mA + 0,02 mA = 3,02 mA. α = β/(β+1) = 150/151 ≈ 0,9934; Ie = Ic/α ≈ 3,02 mA.

**04.2.** Vcc = 12 V, Rc = 2,2 kΩ, Re = 1 kΩ olan bir devrede kollektör-emetör gerilimi 0,1 V a düşerse transistör hangi bölgededir?

A) Kesim bölgesi
B) Aktif bölge
C) Doyum bölgesi
D) Ters aktif bölge

**Cevap:** C — Vce ≈ 0,1–0,2 V seviyesine inmek doyum bölgesinin işaretidir: hem baz-emetör hem de baz-kollektör eklemi ileri beslenir, kollektör akımı artık β·Ib ile değil dış devre dirençleriyle sınırlıdır. Kesimde Ib ≈ 0 ve Ic ≈ 0; aktif bölgede ise Vce yaklaşık 0,3 V üzerindedir.

### Bölüm 05 — MOSFET: Gerilimle Kontrol

**05.1.** İletkenlik parametresi k = 2 mA/V² ve eşik gerilimi Vth = 1,5 V olan NMOSun kapı gerilimi 2,5 V iken doyumdaki savak akımı kaçtır?

A) 0,5 mA
B) 1,0 mA
C) 2,0 mA
D) 4,0 mA

**Cevap:** B — Aşırı sürme Vov = Vgs − Vth = 2,5 − 1,5 = 1,0 V. Doyumda Id = ½·k·Vov² = ½ · 2 mA/V² · (1 V)² = 1,0 mA. Aynı Vgs ile doyumda Vds ≥ Vov = 1 V olmalıdır.

**05.2.** CMOS invertörün statik güç tüketimi neden neredeyse sıfırdır?

A) Çünkü her iki transistör de sürekli doyumdadır.
B) Çünkü giriş düşükken PMOS kesimde, giriş yüksekken NMOS kesimde kalır; beslemeden toprağa doğru akım yolu oluşmaz.
C) Çünkü MOSFETlerin kapı kapasitesi yoktur.
D) Çünkü çıkış her zaman toprağa bağlıdır.

**Cevap:** B — CMOS = tamamlayıcı MOS: mantıksal 0 veya 1 durumunda transistörlerden biri kesimdedir, dolayısıyla sürekli (statik) akım akmaz. Enerji yalnızca çıkış durum değiştirirken kapasitelerin şarj/deşarjı sırasında harcanır: P ≈ αCV²f.

### Bölüm 06 — Küçük Sinyal ve Yükselteçler

**06.1.** Kollektör akımı 1 mA, termal gerilim 25,85 mV ve β = 100 olan bir transistörde gm ve rπ nedir?

A) gm ≈ 38,7 mS ve rπ ≈ 2,59 kΩ
B) gm ≈ 25,85 mS ve rπ ≈ 3,87 kΩ
C) gm ≈ 100 mS ve rπ ≈ 1 kΩ
D) gm ≈ 38,7 µS ve rπ ≈ 2,59 MΩ

**Cevap:** A — gm = Ic / VT = 1 mA / 25,85 mV ≈ 38,68 mS. rπ = β / gm = 100 / 38,68 mS ≈ 2,585 kΩ. Ayrıca gm = Ic/VT olduğundan sıcaklık arttıkça VT artar ve gm hafifçe azalır.

**06.2.** Sınıf B itme-çekme çıkış katının sınıf A ya göre en önemli iki özelliği hangisidir?

A) Daha yüksek verim (teorik %78,5) ama sıfır geçişinde çaprazlama bozulması
B) Daha düşük verim (%25) ve daha yüksek doğrusallık
C) Hiç bozulma olmaması ve %100 verim
D) Yalnızca DC yükleri sürebilmesi

**Cevap:** A — Sınıf B de iki transistör yarım dalgayı sırayla iletir; yüke verilen güç / beslemeden çekilen güç oranı en fazla π/4 ≈ %78,5 olur. Ancak iletim eşiği geçişinde her iki transistörün de kapalı kaldığı ölü bölge çaprazlama bozulmasına yol açar; sınıf AB bunu küçük bir öngerilimle giderir.

### Bölüm 07 — Geri Besleme ve Kararlılık

**07.1.** Açık çevrim kazancı A = 100.000 ve geri besleme oranı β = 0,01 olan bir yükseltecin kapalı çevrim kazancı yaklaşık kaçtır?

A) 100.000
B) 99,9
C) 1.000
D) 0,01

**Cevap:** B — Af = A/(1 + Aβ) = 100.000 / (1 + 100.000·0,01) = 100.000 / 1001 ≈ 99,90. Yaklaşık 1/β = 100 beklenirdi; aradaki fark 1/(Aβ) ≈ %0,1 oranında kazanç hatasıdır.

**07.2.** Wien köprüsü osilatöründe R = 10 kΩ ve C = 10 nF için salınım frekansı ve gereken yükselteç kazancı nedir?

A) 1,59 kHz ve kazanç 3
B) 15,9 kHz ve kazanç 1
C) 159 Hz ve kazanç 3
D) 1,59 kHz ve kazanç 1,59

**Cevap:** A — f = 1/(2πRC) = 1/(2π · 10⁴ · 10⁻⁸) ≈ 1591,5 Hz. Wien ağı bu frekansta 1/3 oranında zayıflatır ve faz kayması sıfırdır; Barkhausen koşulu için Aβ = 1 → A = 3 gerekir.

### Bölüm 08 — Op-Amp: Analogun İsviçre Çakısı

**08.1.** Eviren bir op-amp yükselteçte Rf = 22 kΩ, Rin = 2,2 kΩ ve giriş gerilimi 0,5 V ise çıkış gerilimi nedir?

A) +5,0 V
B) −5,0 V
C) −0,55 V
D) −10 V

**Cevap:** B — Eviren yükselteçte Av = −Rf/Rin = −22k/2,2k = −10. Vout = Av · Vin = −10 · 0,5 V = −5,0 V. Çıkış girişle ters fazdadır; ±12 V beslemede −5 V doyum sınırının içindedir.

**08.2.** Toplam geri besleme direnci Rf = 10 kΩ olan eviren bir toplayıcıda V1 = 2 V (R1 = 10 kΩ) ve V2 = 1 V (R2 = 20 kΩ) girilirse çıkış gerilimi nedir?

A) −2,5 V
B) +2,5 V
C) −3,0 V
D) −1,5 V

**Cevap:** A — Sanal toprak nedeniyle her giriş kendi akımını üretir: I1 = 2/10k = 0,2 mA, I2 = 1/20k = 0,05 mA. Toplam 0,25 mA, Rf üzerinden akar: Vout = −Rf·(V1/R1 + V2/R2) = −10k · 0,25 mA = −2,5 V.

### Bölüm 09 — Filtreler ve Frekans Dünyası

**09.1.** R = 10 kΩ ve C = 10 nF ile kurulan birinci derece RC alçak geçiren filtrenin kesim frekansı yaklaşık kaçtır?

A) 159 Hz
B) 1,59 kHz
C) 15,9 kHz
D) 159 kHz

**Cevap:** B — fc = 1/(2πRC) = 1/(2π · 10⁴ · 10⁻⁸) ≈ 1591,5 Hz ≈ 1,59 kHz. Bu frekansta |H| = 1/√2 (−3 dB); fc nin on katı üstünde kazanç −20 dB (0,1 kat) olur.

**09.2.** Eşit bileşenli Sallen-Key alçak geçiren filtresinin Butterworth (Q = 0,707) tepkisi için gereken kazanç K = 3 − 1/Q yaklaşık kaçtır?

A) 1,00
B) 1,59
C) 2,00
D) 3,00

**Cevap:** B — Q = 1/√2 ≈ 0,7071 için K = 3 − 1/Q = 3 − √2 ≈ 1,586. Bu kazanç, 1 + Rf/Rg = 1,586 olacak şekilde Rf/Rg ≈ 0,586 seçilerek evirmeyen yükselteçle kurulur. Q = 0,864 (Chebyshev 0,5 dB) için K ≈ 1,842 olurdu.

### Bölüm 10 — Gürültü, Bozulma ve Gerçek Dünya

**10.1.** 1 kΩ luk bir direncin 300 K de 20 kHz bant genişliğindeki termal gürültü gerilimi yaklaşık kaçtır? (k = 1,380649×10⁻²³ J/K)

A) 0,58 µV rms
B) 4,07 nV rms
C) 58 µV rms
D) 0,58 mV rms

**Cevap:** A — vn = √(4kTRB) = √(4 · 1,380649×10⁻²³ · 300 · 1000 · 20000) ≈ √(3,3136×10⁻¹³) ≈ 5,756×10⁻⁷ V ≈ 0,576 µV rms. 4,07 nV/√Hz değeri ise spektral yoğunluktur; bant genişliğinin kareköküyle çarpılınca 0,576 µV elde edilir.

**10.2.** THD+N değeri %0,1 (yani −60 dB) olan bir ADC nin SINAD değeri 60 dB ise etkin bit sayısı (ENOB) yaklaşık kaçtır?

A) 6,0 bit
B) 9,7 bit
C) 12,0 bit
D) 16,0 bit

**Cevap:** B — ENOB = (SINAD − 1,76) / 6,02 = (60 − 1,76) / 6,02 ≈ 9,67 bit. İdeal bir N bit ADC nin SINAD değeri 6,02N + 1,76 dB olduğundan bu formül kullanılır. 16 bit için SINAD ≈ 98 dB gerekir.

### Bölüm 11 — Güç Kaynağı ve Regülasyon

**11.1.** 7805 lineer regülatörü 9 V girişten 5 V çıkışa 0,5 A akım veriyorsa üzerinde harcanan güç ve verim nedir?

A) 2 W ve %55,6
B) 4 W ve %44,4
C) 2,5 W ve %100
D) 0,5 W ve %90

**Cevap:** A — Regülatör üzerindeki gerilim 9 − 5 = 4 V, akım 0,5 A → P = 4 · 0,5 = 2 W. Çıkış gücü 5 · 0,5 = 2,5 W, giriş gücü 9 · 0,5 = 4,5 W; verim = 2,5/4,5 = %55,6 (ideal kaynak varsayımıyla).

**11.2.** 12 V girişten 5 V çıkış üreten ideal bir buck dönüştürücünün görev döngüsü D ve L = 22 µH, fsw = 500 kHz için bobin akımı dalgalanması ΔIL nedir?

A) D = 0,42 ve ΔIL ≈ 0,27 A
B) D = 0,58 ve ΔIL ≈ 0,27 A
C) D = 0,42 ve ΔIL ≈ 2,65 A
D) D = 0,42 ve ΔIL ≈ 0,027 A

**Cevap:** A — D = Vout/Vin = 5/12 ≈ 0,417. ΔIL = (Vin − Vout)·D / (L·fsw) = 7 · 0,4167 / (22×10⁻⁶ · 5×10⁵) = 2,917 / 11 ≈ 0,265 A. Çıkış dalgalanması ΔVout = ΔIL/(8·fsw·C) olur.

### Bölüm 12 — PCB'ye Doğru: Breadboard'dan Ürüne

**12.1.** Breadboard üzerinde orta oluğun iki yanındaki beş delikli sıralar hakkında hangisi doğrudur?

A) Aynı sütundaki beş delik birbirine bağlıdır; orta oluk iki yanı ayırır.
B) Aynı satırdaki tüm delikler yatay olarak birbirine bağlıdır.
C) Her delik birbirinden tamamen bağımsızdır.
D) Orta oluk besleme gerilimi taşır.

**Cevap:** A — Standart breadboard da orta oluğun üstündeki A–E ve altındaki F–J sıralarında her sütun kendi içinde beş delikli bir klip şerididir. Entegre orta oluğa oturtulur, böylece iki yandaki bacaklar kısa devre olmaz. Kenardaki uzun raylar besleme/toprağa ayrılmıştır.

**12.2.** Bir entegrenin besleme bacağının hemen yanına 100 nF seramik decoupling kondansatörü koymanın temel amacı nedir?

A) Çıkış gerilimini yükseltmek
B) Anahtarlama darbelerini kısa düşük endüktanslı bir döngüyle yerel olarak beslemek ve besleme gürültüsünü azaltmak
C) Entegrenin saat frekansını artırmak
D) Kartın ağırlığını azaltmak

**Cevap:** B — Dijital kapılar anahtarlanırken yüksek di/dt darbeleri çeker. Yakındaki 100 nF seramik kondansatör bu yüksek frekanslı akımı kısa bir yoldan sağlar; besleme izinin endüktansından kaynaklanan gerilim çökmelerini ve EMI yayılımını azaltır. Uzakta duran bir kondansatör endüktans yüzünden yüksek frekansta etkisiz kalır.

---

*Toplam 54 sahne · 2776,1 saniye (46:16) · 13 bölüm · 6 laboratuvar · 26 soru · 174 sözlük terimi · 16 duraklı tarihçe · 21 Wikimedia Commons fotoğrafı.*
