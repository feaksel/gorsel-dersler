# Telden Göreve — Tam Anlatı Metni ve Mini Testler

> Aviyonik, savunma ve uzay için kablaj, konnektör ve harness mühendisliği · **13 bölüm · 51 sahne · 26 test sorusu · 43:20 anlatım**
>
> Bu dosya `src/data/chapters/*.js` ve `public/audio/manifest.json` kaynaklarından `node scripts/export-sunum.mjs` ile üretilir. Seslendirme metniyle birebir aynıdır; anahtar sözcüklerin okunuş düzeltmeleri `scripts/generate_audio.py` içindedir.

## İçindekiler

- [Bölüm 00 — Telden Göreve](#bölüm-00--telden-göreve) · 3 sahne · 2:00
- [Bölüm 01 — Elektriğin Fiziği ve Sinyal Bütünlüğü](#bölüm-01--elektriğin-fiziği-ve-sinyal-bütünlüğü) · 4 sahne · 2:48
- [Bölüm 02 — İletkenler ve Yalıtım](#bölüm-02--i-letkenler-ve-yalıtım) · 4 sahne · 3:01
- [Bölüm 03 — Konnektörün Anatomisi](#bölüm-03--konnektörün-anatomisi) · 4 sahne · 3:08
- [Bölüm 04 — Krimp: Görünmeyen Kusursuz Bağ](#bölüm-04--krimp-görünmeyen-kusursuz-bağ) · 4 sahne · 3:05
- [Bölüm 05 — Kablo Hazırlığı ve Ekran Sonlandırma](#bölüm-05--kablo-hazırlığı-ve-ekran-sonlandırma) · 4 sahne · 3:13
- [Bölüm 06 — Harness: Demetten Sisteme](#bölüm-06--harness-demetten-sisteme) · 4 sahne · 3:08
- [Bölüm 07 — Kötü Ortam: Titreşim, Isı, Basınç, Sızma](#bölüm-07--kötü-ortam-titreşim-isı-basınç-sızma) · 4 sahne · 3:21
- [Bölüm 08 — Haberleşme Omurgası: Veri Yolları ve Kablolar](#bölüm-08--haberleşme-omurgası-veri-yolları-ve-kablolar) · 4 sahne · 3:42
- [Bölüm 09 — Havacılıkta EWIS ve Emniyet](#bölüm-09--havacılıkta-ewis-ve-emniyet) · 4 sahne · 4:03
- [Bölüm 10 — Füze ve Uzay: Yüksek Riskli Kablaj](#bölüm-10--füze-ve-uzay-yüksek-riskli-kablaj) · 4 sahne · 4:10
- [Bölüm 11 — Üretim, Test ve Uçuşa Hazırlık](#bölüm-11--üretim-test-ve-uçuşa-hazırlık) · 4 sahne · 3:34
- [Bölüm 12 — Sahadan Dersler, Kontrol Listeleri, Ustalık](#bölüm-12--sahadan-dersler-kontrol-listeleri-ustalık) · 4 sahne · 4:08

---

## Bölüm 00 — Telden Göreve

### Sahne 1 · Görevin Sinir Sistemi  `0:37`

Gözlerinizi kapatın ve bir uçağın gövdesinin içinden geçtiğinizi hayal edin. Kanat köklerinden aviyonik raflara, kokpitten motor kontrol ünitesine, iniş takımından yakıt tankı sensörlerine kadar yüzlerce kilometre kablo uzanır. Bir füzede bu süre daha kısadır; ama bahis daha yüksektir: bir konnektördeki tek gevşek kontak, bir uçuş kontrol bilgisayarını sessiz bırakabilir. Kablaj, elektronik sistemin sinir sistemidir. Bu ders boyunca her telin neden seçildiğini, her kontağın nasıl krimplendiğini, her demetin nasıl yönlendirildiğini ve göreve nasıl hazırlandığını adım adım öğreneceğiz.

### Sahne 2 · Bir Telin Anatomisi  `0:39`

Her şey tek bir iletkenle başlar. İçeride bakır ya da yüksek mukavemetli bakır alaşımı teller, onun çevresinde elektriksel yalıtım, gerektiğinde örgü veya folyo ekran, en dışta ise aşınmaya, aleve ve kimyasallara dayanıklı bir kılıf bulunur. Uçta ise iletkeni kabloya değil, kontağa mekanik ve elektriksel olarak kilitleyen krimp bağlantısı, kontağı yuvasında tutan tırnak, conta ve arka kapak yer alır. Bu katmanlardan biri yanlış seçildiğinde ya da yanlış işlendiğinde, sistem bir anda değil; titreşim, ısı ve nemin etkisiyle zamanla arızalanır. Bu yüzden güvenilirlik, en görünmeyen ayrıntıda saklıdır.

### Sahne 3 · Yolculuk Haritası  `0:44`

Önümüzde on iki durak var. Önce elektriğin ve iletim hattının dilini, sonra iletken ve yalıtım malzemelerini öğreneceğiz. Konnektörün anatomisinden krimp laboratuvarına, ekran sonlandırmasından harness güzergâhına ineceğiz. Titreşim, yükseklik, yıldırım ve elektromanyetik alanların kabloya ne yaptığını göreceğiz. Aviyonik veri yollarını, havacılıkta EWIS kurallarını, füze ve uzay sistemlerindeki yüksek riskli uygulamaları ve sonunda test, kalite ve uçuşa hazırlık kapısını inceleyeceğiz. Altı interaktif laboratuvar, yüz elli terimlik sözlük ve uygulamalı kontrol listeleriyle öğrendiklerinizi sahada kullanılabilir hale getireceksiniz. Hazırsanız ilk telin ucundan başlayalım.

### Mini Test — Bölüm 00

**S1. Kablaj neden "sistemin sinir sistemi" olarak adlandırılır?**

- A) Yalnızca elektrik ürettiği için
- **[Doğru] B) Elektriksel gücü, sinyalleri ve komutları sistemler arasında iletip arıza güvenliğini belirlediği için**
- C) Sadece estetik bir düzen sağladığı için
- D) Kablolar olmadan elektronik üniteler daha hafif olduğu için

> **Açıklama:** Kablaj; güç, veri, sensör ve komut sinyallerini taşır. Tek bir bağlantı arızası bile kritik bir işlevi devre dışı bırakabildiği için güvenilirliğin merkezindedir.

**S2. Bir kabloda güvenilirliği belirleyen temel yaklaşım hangisidir?**

- A) En ucuz malzemeyi seçip montajı hızlı yapmak
- B) Yalnızca süreklilik testi yapmak
- **[Doğru] C) Malzeme seçimi, doğru işleme ve doğrulanmış bağlantının birlikte doğru olması**
- D) Kablo kesitini her zaman en kalın seçmek

> **Açıklama:** Doğru malzeme, doğru proses (krimp, ekran, yönlendirme) ve doğrulanmış test/kayıt birlikte çalışmadıkça güvenilirlik sağlanamaz. Aşırı kalın kablo ise ağırlık ve esneklik sorunları yaratır.

---

## Bölüm 01 — Elektriğin Fiziği ve Sinyal Bütünlüğü

### Sahne 1 · Akım, Gerilim, Direnç  `0:42`

Bir iletkenin iki ucu arasında gerilim varsa yükler harekete geçer ve akım oluşur. Ohm yasası bize basit bir ilişki verir: gerilim, akım ile direncin çarpımıdır. Ancak sahada bu denklem bir soruya dönüşür: yükün ihtiyaç duyduğu akım, uzaktaki kaynaktan bu kabloyla taşındığında yükün ucunda yeterli gerilim kalıyor mu? Uzun bir hatta direnç, akımla çarpılıp gerilim düşümü yaratır; kalan gerilim yüke ulaşmazsa aviyonik ünite ya çalışmaz ya da kararsız çalışır. Ayrıca her akım, direnç üzerinde ısı üretir: güç kaybı akımın karesiyle direncin çarpımıdır. Kablo seçimi, işte bu iki sınırı, yani gerilim düşümü ve sıcaklık artışını birlikte yönetmektir.

### Sahne 2 · Kablo Bir İletim Hattıdır  `0:41`

Kablo yalnızca direnç değildir; çevresindeki manyetik ve elektrik alanlar sayesinde birim uzunlukta endüktans ve kapasitans da taşır. Bu ikisi, hattın karakteristik empedansını belirler. Sinyalin yükselme süresi, hattaki gecikmeye göre kısaldıkça kablo artık sıradan bir bağlantı değil, bir iletim hattı gibi davranır. Uçtaki yük empedansı hat empedansıyla uyuşmazsa enerjinin bir kısmı geri yansır; yansıyan dalga gelen dalgayla üst üste binince gerilim aşması, basamak bozulması veya hatalı bit okumaları ortaya çıkar. Bu yüzden yüksek hızlı hatlarda sonlandırma dirençleri, doğru konnektör empedansı ve dengeli dönüş yolu tasarımın ayrılmaz parçasıdır.

### Sahne 3 · Diferansiyel İkili  `0:44`

Gürültüyle savaşmanın en zarif yollarından biri, sinyali iki tel üzerinde eşit ve zıt işaretlerle taşımaktır. Alıcı bu iki tel arasındaki farka bakar; her iki tele de aynı anda binen ortak mod gürültüsü ise farkta büyük ölçüde yok olur. Bu yüzden çift burgulu kablolar, sinyal ve dönüşünü aynı manyetik alanda tutar ve dış alanların etkisini azaltır. Ancak bu koruma kendiliğinden gelmez: çiftin simetrisi bozulur, teller ayrılırsa veya ekranlama zayıfsa ortak mod gürültüsü diferansiyel sinyale dönüşür. ARINC 429, MIL-STD-1553 ve Ethernet gibi aviyonik veri yolları bu nedenle özenli çift yapısı, karakteristik empedansı ve ekran sonlandırmasıyla tanımlanır.

### Sahne 4 · Toprak, Ekran ve Dönüş Yolu  `0:41`

Akım her zaman kaynağına dönecek bir yol arar. Bu yolun empedansı yüksekse, akım başka iletkenlerden, yapıdan hatta ekranlardan dolaşır; ortaya çıkan gerilim farkları hem gürültü hem de yıldırım ve arıza akımları için tehlikeli bir zemin hazırlar. İyi bir tasarımda her güç ve sinyal devresinin dönüş yolu, giden iletkenin hemen yanında ve mümkün olduğunca geniş kesitli tanımlanır. Ekranlar ise sinyal referansı değil, elektromanyetik kalkan görevi görür; bu yüzden bir konnektör pimine değil, arka kapakta üç yüz altmış derece sarılarak gövdeye bağlanır. Hangi ekranın iki ucunun, hangisinin tek ucunun topraklandığı ise devre tasarımının kararıdır.

### Mini Test — Bölüm 01

**S1. 28 V DC ile beslenen bir yük 4 A çekiyor ve gidiş-dönüş toplam kablo direnci 0,5 Ω ise yükte kalan gerilim kaç volttur?**

- A) 28 V
- **[Doğru] B) 26 V**
- C) 24 V
- D) 14 V

> **Açıklama:** Gerilim düşümü V = I·R = 4 × 0,5 = 2 V olur. Yüke ulaşan gerilim 28 − 2 = 26 V’tur. Toplam direnç gidiş ve dönüş iletkenini birlikte içerir.

**S2. Yüksek hızlı bir hatta yansımayı azaltmanın en temel yolu hangisidir?**

- **[Doğru] A) Kablo boyunu mümkün olduğunca kısaltmak ve hattı karakteristik empedansına uygun sonlandırmak**
- B) Ekranı mutlaka tek uçtan bir pime lehimlemek
- C) Kablo kesitini rastgele büyütmek
- D) Sonlandırma direncini tamamen kaldırmak

> **Açıklama:** Yansıma, yük empedansı hat empedansından farklı olduğunda oluşur. Doğru empedanslı kablo, uygun sonlandırma ve kısa, düzgün güzergâh yansımaları en aza indirir.

---

## Bölüm 02 — İletkenler ve Yalıtım

### Sahne 1 · Bakır ve Kaplamaları  `0:46`

Bakır, mükemmel iletkenliği ve şekillendirilebilirliğiyle kablajın temel taşıdır. Ancak saf bakırın yüzeyi oksitlenir, yüksek sıcaklıkta yumuşar ve ince kesitlerde yorulmaya açıktır. Bu yüzden iletkenler genellikle kalay, gümüş veya nikel ile kaplanır. Kalay kaplama yüz elli derece sınıfı için ekonomiktir; gümüş, iki yüz dereceye kadar düşük temas direnci ve iyi lehimlenebilirlik sağlar; nikel ise iki yüz altmış dereceye varan sıcaklıklarda oksidasyona ve aşınmaya karşı dayanıklıdır. İnce sinyal kablolarında ve titreşimli yerlerde yüksek mukavemetli bakır alaşımı tercih edilir. Kaplama seçimi yalnızca sıcaklıkla değil, kullanılan konnektör kontağı ve krimp prosesiyle de uyumlu olmak zorundadır.

### Sahne 2 · AWG, Kesit ve Akım  `0:43`

Amerikan kablo standardı AWG'de numara küçüldükçe iletken kalınlaşır. Her üç numara yaklaşık iki kat kesit, her on numara ise yaklaşık on kat kesit demektir. Yirmi sekiz AWG ince bir sensör teli iken, sekiz AWG bir güç dağıtım kablosudur. Doğru kesiti bulmak iki hesabın buluşmasıdır: birincisi izin verilen sıcaklık artışını aşmamak, ikincisi yükün ucunda yeterli gerilimi korumaktır. Uçakta yükseklik arttıkça hava yoğunluğu düştüğü için soğutma azalır; demette teller birbirini ısıttığı için akım taşıma kapasitesi düşer. Bu nedenle serbest havadaki akım değeri, demet, irtifa ve ortam sıcaklığına göre ayrıca derate edilmelidir.

### Sahne 3 · Yalıtım Aileleri  `0:44`

Yalıtım, iletkeni yalnızca elektriksel olarak yalıtmaz; aynı zamanda aşınma, alev, sıcaklık, nem ve kimyasallara karşı korur. Havacılıkta floropolimer ailesi öne çıkar: PTFE yüksek sıcaklığa ve kimyasala dayanıklıdır; ETFE daha esnek ve aşınmaya dirençlidir; ışınla çapraz bağlanmış ETFE ise yüz elli ila iki yüz derece sınıfında ince cidarlı, hafif kablolar sağlar. Poliimid film, yani Kapton, hafifliği ve ince et kalınlığıyla bir dönem yaygın kullanıldı; ancak nemli ortamda ark izi denilen sinsi bir bozulmaya duyarlı olduğu anlaşıldı. Bugün AS22759 ve benzeri ailelerde sıcaklık, gerilim, ağırlık ve aşınma dengesine göre seçim yapılır.

### Sahne 4 · Alev, Duman, Toksisite, Gaz  `0:48`

Havada uçan bir sistemde malzeme seçimi yalnızca elektriksel değildir. Kablo yalıtımı, kılıflar, ısı ile büzüşen borular, bağlar ve etiketler alev yayılımı, duman yoğunluğu ve toksik gaz salınımı açısından test edilmelidir. Ticari uçaklarda FAR 25.853 ve ilgili testler; askeri ve uzay sistemlerinde ek gereklilikler devreye girer. Uzayda ise vakum altında malzemeden gaz çıkışı kritik bir sorundur: ASTM E595 testi toplam kütle kaybını ve yoğuşabilen uçucu maddeleri ölçer. Genel kabul eşiği yüzde bir TML ve yüzde onda bir CVCM'dir. Bir kablo, görev süresi boyunca optik bir merceği veya güneş panelini kirletme riski taşıyorsa, en iyi elektriksel performans bile yeterli değildir.

### Mini Test — Bölüm 02

**S1. Aynı iletken kesiti için AWG numarası küçüldükçe ne olur?**

- A) İletken incelir
- **[Doğru] B) İletken kalınlaşır ve akım taşıma kapasitesi artar**
- C) Yalıtım sıcaklık sınıfı düşer
- D) Empedans her zaman sıfırlanır

> **Açıklama:** AWG numarası küçüldükçe kesit büyür. Örneğin 8 AWG, 22 AWG’den çok daha kalındır ve daha yüksek akım taşıyabilir.

**S2. Uzay uygulamalarında malzeme seçiminde ASTM E595 testi neden önemlidir?**

- A) Mekanik çekme dayanımını ölçtüğü için
- **[Doğru] B) Vakumda kütle kaybı ve yoğuşabilen uçucu maddeleri ölçerek optik/sensör kirlenmesini değerlendirdiği için**
- C) İletkenin iletkenliğini ölçtüğü için
- D) Yalnızca renk ve etiket dayanıklılığını belirlediği için

> **Açıklama:** ASTM E595, 125 °C ve vakum altında TML ve CVCM’yi ölçer. Yaygın tarama eşikleri TML ≤ %1,0 ve CVCM ≤ %0,10’dur; kritik yüzeylerde daha sıkı sınırlar istenebilir.

---

## Bölüm 03 — Konnektörün Anatomisi

### Sahne 1 · Neden Konnektör?  `0:42`

Kablolar kalıcı olarak lehimlenebilir ya da krimp edilebilir; ama bir uçağı monte etmek, bir aviyonik üniteyi değiştirmek veya bir test cihazını bağlamak için ayrılabilir bağlantı gerekir. Konnektör, iki kablo demetini ya da bir kablo ile bir ekipmanı mekanik olarak kilitleyen, elektriksel teması düşük dirençle sürdüren ve gerektiğinde ayrılabilen bir arayüzdür. Bu yüzden basit bir parça değil; kilitlenme, sızdırmazlık, ekran sürekliliği, kutuplama, titreşim ve hata güvenliği gibi pek çok işlevi birlikte taşıyan bir sistem bileşenidir. Havacılıkta dairesel konnektörler, dikdörtgen D-sub ve Micro-D aileleri, koaksiyel ve fiber optik konnektörler en sık karşılaşacağımız gruplardır.

### Sahne 2 · MIL-DTL-38999: Dört Seri  `0:51`

MIL-DTL-38999, havacılık ve savunmada en yaygın kullanılan yüksek güvenilirlikli dairesel konnektör ailesidir. Dört serisi vardır: Seri bir ve iki süngü kilitlidir; Seri üç, üç başlangıçlı dişli, kendinden kilitlemeli kavrama halkasıyla titreşime karşı çok daha güvenlidir ve en yaygın tercihtir; Seri dört ise çeyrek tur sürmeli kilit kullanır. Seri üçün önemli bir özelliği scoop-proof olmasıdır: dişi ve erkek konnektör yanlış açıyla yaklaşsa bile kontak pimleri birbirine çarpmadan önce gövde yönlendirir. Kabuk boyutu, insert düzeni ve anahtar konumu birlikte konnektörün kimliğini belirler. Örneğin on yedi ebadı bir kabukta yirmi altı adet yirmi numara kontak taşıyan bir düzen, on yedi yirmi altı koduyla anılır.

### Sahne 3 · Anatomiden İçeri  `0:47`

Bir üç sekiz dokuz doksan dokuz konnektörü dışarıdan bakınca tek bir metal silindir gibi görünür; oysa içinde katmanlar vardır. En dışta kabuk ve kavrama halkası, içinde yalıtkan insert, insert içinde pin veya soket kontaklar, kontakları yerinde tutan metal tırnaklar, arka tarafta tellerin geçtiği kauçuk conta ve iki konnektör yüz yüze geldiğinde sızdırmazlığı sağlayan arayüz contası bulunur. Arka kapak ise yalnızca kapatmaz; ekranı gövdeye bağlar, kabloyu mekanik olarak destekler ve ortama karşı korur. Kontaklar renk kodlu yerleştirme ve çıkarma aletleriyle takılır; yanlış alet tırnağı ezer ve kontak geri çekilerek kesintiye yol açar. Bu yüzden konnektör montajı, doğru alet ve doğrulanmış işlem olmadan yapılamaz.

### Sahne 4 · Kodlama, Kutuplama ve Seçim  `0:47`

Bir konnektör ailesini seçmek, yalnızca kontak sayısını eşleştirmek değildir. Önce ortam belirleyicidir: sızdırmazlık, titreşim, sıcaklık ve sıvı teması hangi sınıfı gerektiriyor? Sonra sinyal türü gelir: güç, düşük seviyeli analog, yüksek hızlı diferansiyel, koaksiyel veya fiber. Kontak yoğunluğu, akım taşıma kapasitesi, kabuk boyutu ve arka kapak seçenekleri buna göre daralır. Yanlış eşleşmeyi önlemek için anahtar konumu, farklı kutuplama ve renk kodları kullanılır. Örneğin iki benzer konnektörü aynı panele takarken farklı anahtar konumları seçmek, bakım sırasında yanlış takmayı neredeyse imkânsız hale getirir. İyi seçim, en küçük ya da en çok kontaklı olan değil; göreve en uygun dengeli olandır.

### Mini Test — Bölüm 03

**S1. MIL-DTL-38999 Seri III’ü öne çıkaran kilit ve kontak koruma özelliği hangisidir?**

- A) Süngü kilit ve düz kontak yüzeyi
- **[Doğru] B) Üç başlangıçlı dişli kendinden kilitlemeli kavrama ve scoop-proof gövde**
- C) Çeyrek tur sürmeli kilit ve plastik kabuk
- D) Kilit olmadan yalnızca sürtünmeli geçme

> **Açıklama:** Seri III, üç başlangıçlı dişli kendinden kilitlemeli kavrama ve scoop-proof yapı sayesinde yüksek titreşimli ortamlarda tercih edilir. Seri I/II süngü, Seri IV ise sürmeli kilit kullanır.

**S2. Aynı kabuk boyutunda iki farklı konnektörün yanlışlıkla birbirine takılmasını en etkili biçimde ne engeller?**

- A) Kablo rengini değiştirmek
- **[Doğru] B) Farklı anahtar konumu / kutuplama seçmek**
- C) Konnektörü daha parlak bir metalle kaplamak
- D) Kontak sayısını aynı tutmak

> **Açıklama:** Anahtar/anahtar yuvası konumları (normal N ve alternatif A, B, C… konumları) mekanik bir kodlama sağlar. Renk etiketi yardımcıdır ama tek başına yanlış eşleşmeyi fiziksel olarak engellemez.

---

## Bölüm 04 — Krimp: Görünmeyen Kusursuz Bağ

### Sahne 1 · Krimp mi, Lehim mi?  `0:44`

Bir iletkeni kontağa bağlamanın iki klasik yolu lehim ve krimptir. Lehim, özellikle eski konnektörlerde, hermetik geçişlerde ve ekran sonlandırmada hâlâ kullanılır; ancak elle yapılan lehimde ısı, yalıtımı geriye doğru büzebilir, iletkeni sertleştirip titreşim altında kırılgan hale getirebilir ve uzmanlığa çok duyarlıdır. Krimp ise kontak gövdesini kontrollü bir kalıpla iletkenin üzerine sıkıştırarak soğuk kaynak benzeri gaz geçirmez bir bağ oluşturur. Doğru takım, doğru pozisyoner ve doğru seçici ayarıyla tekrarlanabilir; sahada lehimden çok daha hızlı ve denetlenebilirdir. Bu nedenle modern aviyonik harness üretiminin standardı krimptir; lehim ise özel durumların ve onaylı işlemlerin konusudur.

### Sahne 2 · Aletin Anatomisi  `0:45`

Krimp aleti sıradan bir pense değildir. İyi bir alet, kalibre edilmiş bir çerçeve, kontak tipine özgü bir pozisyoner veya turret, kabloya uygun seçici ayarı ve tam çevrimi tamamlamadan açılmayan bir mandal mekanizması içerir. Dört veya sekiz oyuklu uçlar kontak gövdesini çevresel olarak ezer; koaksiyel ekranlar ve büyük kesitli kontaklar için ise altıgen kalıplar kullanılır. Pozisyoner, kontağın doğru derinlikte durmasını ve iletkenin krimp bölgesinin tam ortasına oturmasını sağlar. Seçici ayar, tel kesitiyle kontaktaki krimp yuvası eşleşmesine göre aletin sıkma derinliğini belirler. Aletin üzerindeki her ayar, bir kalibrasyon ve doğrulama rejimine tabidir; go ve no-go mastarlarıyla düzenli olarak kontrol edilir.

### Sahne 3 · Dört Oluk ve Bir Kesit  `0:44`

İyi bir krimpin sırrı kesitte gizlidir. İletken telleri, krimp yuvasının içinde boşluksuz ve düzgün bir demet oluşturacak şekilde yerleşmelidir; hiçbir tel yuvanın dışında kalmamalı, kıvrılmamalı veya kesilmemelidir. Krimp yuvasının girişinde hafif bir çan ağzı, yani bellmouth görülmesi tellerin yuvaya zedelenmeden girdiğini gösterir. Yalıtım, yuvanın girişine çok yakın olmalı ama içine girmemelidir; aralarında kontrol edilebilir küçük bir boşluk bırakılır. Aşırı krimplenmiş bir kontakta bakır tel kesiti incelir ve kopma riski artar; yetersiz krimpte ise yüksek direnç, ısınma ve zamanla gevşeme görülür. Kontak ayrıca yuvasına doğru yerleştirilmeli ve tırnak sesli biçimde kilitlenmelidir.

### Sahne 4 · Çekme Testi ve Denetim  `0:51`

Krimpin elektriksel sürekliliği göstermesi yeterli değildir; mekanik dayanımı da kanıtlanmalıdır. Bunun için üretim örnekleri çekme testine tabi tutulur. NASA-STD-8739.4 tablosuna göre yirmi iki AWG bakır iletken için en az elli yedi Newton, yirmi AWG için doksan iki Newton, on sekiz AWG için yüz kırk iki Newton, on altı AWG için yüz seksen üç Newton, on dört AWG için iki yüz doksan Newton ve on iki AWG için dört yüz elli dokuz Newton çekme dayanımı aranır. Testte kopma, iletkenin kendisinden veya krimp dışından olmalıdır; kontak içinden tel sıyrılıp çıkıyorsa bağ zayıftır. Denetçi ayrıca tel tellerinin dışarıda kalıp kalmadığını, yalıtımın hasar görüp görmediğini ve kontağın yuvada geri çekilip çekilmediğini büyütme altında inceler.

### Mini Test — Bölüm 04

**S1. NASA-STD-8739.4’e göre 20 AWG bakır iletkenli bir krimp bağlantısının karşılaması gereken minimum çekme dayanımı nedir?**

- A) 36 N
- B) 57 N
- **[Doğru] C) 92 N**
- D) 183 N

> **Açıklama:** Tablo 12-1’de 20 AWG için minimum 92 N (21 lbf) verilir. 57 N 22 AWG, 183 N ise 16 AWG içindir.

**S2. Aşağıdakilerden hangisi krimp bağlantısında kabul edilemez bir kusurdur?**

- A) Yuvanın girişinde hafif bir çan ağzı (bellmouth) bulunması
- **[Doğru] B) İletken tellerinin bir kısmının krimp yuvasının dışında kalması**
- C) Yalıtımın krimp yuvasının hemen gerisinde, kontrol edilebilir küçük bir boşlukla durması
- D) Kontak tırnağının yuvaya oturması

> **Açıklama:** Dışarıda kalan tel telleri hem kesiti azaltır hem de kısa devre ve kopma riski yaratır. Bellmouth ve doğru yalıtım boşluğu ise kabul edilebilir iyi işçilik göstergeleridir.

---

## Bölüm 05 — Kablo Hazırlığı ve Ekran Sonlandırma

### Sahne 1 · Kablo Katmanlarını Açmak  `0:51`

Koaksiyel, twinax ve quadrax gibi korumalı kablolar bir soğan gibidir: katman katman açılır. En içte iletken veya iletken çifti, çevresinde dielektrik, onun üzerinde folyo ya da örgü ekran, gerekiyorsa ikinci bir ekran ve en dışta kılıf bulunur. Uç hazırlarken en kritik kural, hiçbir katmanı gereğinden fazla kesmemek ve özellikle ince koaksiyel kablolarda iç iletkene çentik atmamaktır. Çentik, ilk bakışta görünmez; titreşim altında bir çatlağa ve kopmaya dönüşür. PTFE ve benzeri yalıtımlar soğuk akma yapabildiği için kılıf sıyırma aletlerinin bıçak derinliği ve sıcaklık ayarı doğru olmalıdır. Lazer sıyırma, özellikle yüksek hızlı veri kablolarında temiz ve tekrarlanabilir bir yüzey sağlar. Soyulan her katmanın boyu, kullanılacak kontak ve arka kapak ailesine göre ölçülendirilir.

### Sahne 2 · 360 Derece Ekran Bağlantısı  `0:49`

Ekranın işe yaraması için elektromanyetik alanın ekran üzerinde oluşturduğu akımın, konnektör gövdesine düşük empedansla akması gerekir. Ekranın örgüsünü bir tel haline getirip tek bir pime lehimlemek, yani pigtail yapmak, doğru akımda süreklilik ölçerken sorunsuz görünür; ancak yüksek frekansta bu ince tel bir endüktans gibi davranır ve ekranı neredeyse işe yaramaz hale getirir. Ölçümler, pigtail sonlandırmanın üç yüz altmış derece gövde bağlantısına göre onlarca desibel daha kötü olabildiğini gösterir. Doğru yöntem, örgüyü bir kelepçe, halka veya konik yüzeyle arka kapağın çevresine üç yüz altmış derece oturtmaktır. Ekranın iki ucunun mu, yoksa yalnızca bir ucunun mu bağlanacağı ise devre tasarımında belirlenir; yüksek hızlı ve tehdit altındaki hatlarda genellikle iki uç da bağlanır.

### Sahne 3 · Arka Kapak, Keçe, Zorlanma Giderme  `0:44`

Konnektörün arkası, çoğu zaman arızanın başladığı yerdir. Kablo, konnektörün arkasından çıktığı anda eğilme, titreşim ve çekme kuvvetiyle karşılaşır; bu yüzden arka kapak, kablo demetini mekanik olarak kavramalı ve yükü kontaklardan uzak tutmalıdır. Sızdırmazlık gerekliyse arka kapak conta, keçe ve ısı ile büzüşen bir botla tamamlanır. Kullanılmayan kontak yuvalarına kör tıkaç, boş kablo girişlerine sızdırmazlık tapaları takılır; aksi halde nem ve toz içeri sızar. Arka kapak vidaları belirtilen torkta sıkılır ve gerekiyorsa emniyet teliyle kilitlenir. Kablo çıkışında yeterli servis payı ve yumuşak bir kavis bırakılır; bu kavis, konnektörün montaj sırasında zorlanmasını önler.

### Sahne 4 · Isı ile Büzüşme ve Koruma  `0:49`

Isıyla büzüşen borular, kablajın görünmeyen ama en çok işe yarayan yardımcılarıdır. İkiye bir veya üçe bir büzülme oranına sahip borular, ek yeri, lehim kovanı, ekran geçişi ve kablo gövdesi üzerinde sızdırmaz bir koruma oluşturur. Yapışkanlı tipler su girişini engeller; yapışkansız tipler ise dar alanlarda ve yüksek sıcaklıkta tercih edilir. Uygulamada borunun malzemesi kablonun yalıtımıyla uyumlu olmalı ve ısı tabancası doğru sıcaklıkta kullanılmalıdır; aşırı ısı, komşu kabloların yalıtımını sessizce bozabilir. Koruma amaçlı örgü, spiral sargı ve dış kılıflar ise aşınmaya açık noktalarda, özellikle metal kenarlardan ve kelepçelerden geçen bölgelerde kullanılır. İyi bir koruma, kabloyu olduğundan daha sert ve kalın yapmadan, doğru yerde esneklik bırakır.

### Mini Test — Bölüm 05

**S1. Ekranı bir tel haline getirip tek bir konnektör pimine lehimlemek (pigtail) neden tercih edilmez?**

- A) DC süreklilik testinden hiç geçmediği için
- **[Doğru] B) Pigtail endüktansı yüksek frekansta ekranın etkinliğini ciddi biçimde düşürdüğü için**
- C) Kablo kesitini fiziksel olarak büyüttüğü için
- D) Ekranın yalnızca optik sinyalleri taşıması gerektiği için

> **Açıklama:** Pigtail DC’de iletken görünür; ancak yüksek frekansta endüktansı yükselir. Ölçümlerde 360° arka kapak bağlantısına göre 30–40 dB’ye varan kayıplar bildirilir.

**S2. Sızdırmaz bir konnektörde kullanılmayan kontak yuvaları için ne yapılmalıdır?**

- A) Boş bırakılır, hava akışı sağlanır
- **[Doğru] B) Kör tıkaç / sızdırmazlık tapası ile kapatılır**
- C) Su geçirmeyen bantla dışarıdan sarılır
- D) Pim yuvasına lehim doldurulur

> **Açıklama:** Kullanılmayan yuvalar, uygun kör tıkaç ve conta tapalarıyla kapatılmazsa nem, toz ve sıvı içeri girer; bu da yalıtım direncini ve korozyon dayanımını düşürür.

---

## Bölüm 06 — Harness: Demetten Sisteme

### Sahne 1 · Şemadan Formboard’a  `0:47`

Bir harness, birbirine bağlanmış kabloların rastgele bir demeti değildir; bir şema, bir kablo listesi ve bir yerleşim planıyla üretilen mühendislik ürünüdür. Şema hangi sinyalin nereye gittiğini anlatır. Kablo listesi ise her tel için başlangıç ve bitiş konnektörünü, pim numarasını, parça numarasını, kesitini, rengini, boyunu ve ekran bilgisini verir. Formboard ya da çivi tahtası, harnessın düz zeminde gerçek boyutlarıyla kurulduğu üretim şablonudur; kablolar doğal güzergâhlarında, doğru boyda ve doğru dallanma noktalarında yerleştirilir. İyi bir formboard, tellerin gerginlik yapmadan uzanmasını, dalların doğru açıyla ayrılmasını ve konnektörlerin doğru yönde durmasını sağlar. Etiketleme ve kontrol noktaları daha bu aşamada belirlenir.

### Sahne 2 · Demet Çapı ve Doluluk  `0:47`

Kablolar bir araya geldiğinde tek tek davrandıkları gibi davranmazlar. Demetin çapı, tellerin toplam kesit alanı ve doluluk oranıyla tahmin edilir; kablolar arasında hava boşlukları kalır, bağlama ve kılıflama çapı daha da büyütür. Doluluk oranı çok yüksek tutulursa demet sertleşir, bükülmesi zorlaşır ve teller birbirini aşındırır. Bükülme yarıçapı da malzeme ve içeriğe göre değişir: NASA-STD-8739.4 tablosuna göre yalnızca on numara ve daha ince tellerden oluşan koaksiyelsiz bir harness için en az bükülme yarıçapı çapın üç katı, koaksiyel ya da sekiz numara ve daha kalın tel içeren demetlerde altı katı, poliimid yalıtımlı teller varsa on katıdır. Optimum değerler ise sırasıyla on ve on beş kat olarak önerilir.

### Sahne 3 · Ayırma, Kenetleme, Aşınma  `0:48`

Bir harness uçakta boşlukta asılı durmaz; yapıya, cihazlara, yakıt hatlarına ve sıcak yüzeylere yakın geçer. Bu nedenle güzergâh tasarımı, elektriksel olduğu kadar fiziksel bir problemdir. Güç kabloları, düşük seviyeli sinyaller, RF koaksiyelleri ve piroteknik hatlar birbirinden ayrılır; zorunlu yakınlık varsa mesafe, yönlendirme ve ekranlama artırılır. Demet, kenetlerle belirli aralıklarla desteklenir; kenetlerin altında yumuşak bir tampon ve doğru çap seçimi olmalıdır ki ne kabloyu ezsin ne de titreşimde serbest kalsın. Keskin kenarlar, vida dişleri, kapı menteşeleri ve sıcak yüzeyler ayrıca korunur. Yakıt, hidrolik sıvı ve yoğuşma birikebilecek bölgelerde damlama halkası ve sızdırmaz geçişler kullanılır.

### Sahne 4 · Etiket, İzlenebilirlik, Değişiklik  `0:45`

Bir harness, uçakta yıllarca kalır; onu üreten, test eden ve monte eden ekipler değişir. Bu yüzden her telin ve her konnektörün kimliği okunabilir olmalıdır. Havacılıkta teller renk, çizgi veya baskı koduyla; konnektörler ise kalıcı etiketlerle işaretlenir. Etiketler ısıya, sıvılara ve aşınmaya dayanıklı malzemeden seçilir; yönleri, okunabilir olmaları ve kablo boyunu değiştirmemeleri gerekir. Bir harness üretildiğinde hangi telin hangi lot numaralı malzemeden geldiği, hangi aletle krimplendiği ve hangi testlerden geçtiği kayıt altına alınır. Tasarım değişikliği gerektiğinde mühendislik değişiklik emriyle yeni konfigürasyon yayımlanır; sahadaki kayıt dışı onarım, izlenebilirliği ve hava elverişliliğini yok eder.

### Mini Test — Bölüm 06

**S1. Koaksiyel kablo ve 8 AWG güç teli içeren bir harness için NASA-STD-8739.4’e göre minimum bükülme yarıçapı kaç çap (OD) olmalıdır?**

- A) 2× OD
- B) 3× OD
- **[Doğru] C) 6× OD**
- D) 15× OD

> **Açıklama:** Tablo 7-1’e göre koaksiyel veya 8 AWG ve daha kalın tel içeren harnesslarda minimum 6×OD, optimum 10×OD’dur. 3×OD yalnızca koaksiyelsiz ve 10 AWG ve daha ince tellerden oluşan demetler içindir.

**S2. Formboard (çivi tahtası) üretimde ne işe yarar?**

- A) Kabloların elektriksel testini otomatik yapar
- **[Doğru] B) Harnessı gerçek boyut ve güzergâhıyla düz zeminde kurmaya yarayan şablonu sağlar**
- C) Konnektör kontaklarının krimp ayarını belirler
- D) Yalnızca etiket yazdırmak için kullanılır

> **Açıklama:** Formboard, tellerin doğru boyda, doğru dallanma noktalarında ve doğru konnektör yönlerinde monte edilmesini sağlayan fiziksel üretim şablonudur.

---

## Bölüm 07 — Kötü Ortam: Titreşim, Isı, Basınç, Sızma

### Sahne 1 · Titreşim ve Yorulma  `0:49`

Bir uçak motoru çalışırken, iniş takımı yere değerken ve gövde türbülansa girerken kablaj sürekli hareket eder. Titreşim, kabloları özellikle sabitleme noktalarının hemen çıkışında yorar; kablo ile kenet, kablo ile yapı ya da iki kablo birbirine sürtünürse yalıtım ince ince aşınır. Kontaklarda ise mikro hareketler, temas yüzeylerinde oksit ve aşınma artıkları oluşturabilir; buna fretting korozyonu denir. DO-160'ın sekizinci bölümü, kurulum bölgesine ve uçak tipine göre sinüs ve rastgele titreşim profilleri tanımlar. Tasarımda çözüm üçlüdür: demeti yapıya mümkün olduğunca yakın ve yeterli sıklıkta kenetlemek, kabloya doğal bir güzergâh ve yumuşak geçişler vermek, konnektör arkasında yükü gövdeye aktaran bir zorlanma giderme sağlamak.

### Sahne 2 · Yükseklik ve Korona  `0:48`

Yükseklik arttıkça atmosfer basıncı düşer ve havanın elektriksel yalıtım yeteneği azalır. Bu yüzden yüksek gerilimli hatlarda, konnektörlerde ve kablo uçlarında düşük basınçta korona ya da kısmi boşalma başlayabilir: hava içindeki küçük boşluklarda oluşan bu sessiz kıvılcımlar zamanla yalıtımı ve metalleri aşındırır. Otuz bin feet'in üzerindeki basınçlar için tasarlanan ekipmanlarda bu nedenle daha büyük hava aralığı, yüzey kaçak yolu ve sızdırmaz konnektörler gerekir. Basınç düşüşü termal yönetimi de etkiler: hava yoğunluğu azaldığı için konveksiyonla ısı atma zayıflar ve aynı akım daha yüksek sıcaklık artışı yaratır. Ayrıca ani basınç kaybı, kapalı bölmelerdeki havayı ve nemi hızla dışarı çekerek sızdırmazlık ve yoğuşma açısından ek zorluklar doğurur.

### Sahne 3 · Isıl Döngü, Nem, Tuz, Akışkan  `0:49`

Bir uçak sabah soğuk bir meydandan kalkar, saatler içinde sıcak bir iklimde yere iner; kablo ve konnektör her döngüde farklı hızlarda genleşip büzülür. Malzemelerin genleşme katsayıları uyuşmazsa lehimler, krimp bölgeleri ve sızdırmazlık yüzeyleri zamanla yorulur. Nem, özellikle yoğuşma noktalarında ince bir su filmi oluşturur; tozla birleştiğinde iletken hale gelebilir ve korozyonu hızlandırır. Tuzlu hava, deniz üzerinde uçan ve deniz kenarında bekleyen sistemlerde metal yüzeyleri kemirir. Yakıt, hidrolik sıvı, çözücüler ve buz çözücü sıvılar kablo kılıflarını şişirebilir veya çatlatabilir. DO-160'ın dördüncü ila on dördüncü bölümleri bu etkenleri ayrı ayrı test eder; sahada ise damlama halkaları, sızdırmaz geçişler, uyumlu malzeme ve düzenli muayene koruma sağlar.

### Sahne 4 · Yıldırım, HIRF ve EMP  `0:56`

Yıldırım uçağa doğrudan çarpmasa bile gövde üzerinden geçen büyük akım, kablajda kısa süreli ama çok yüksek gerilim ve akım darbeleri endükler. Yüksek yoğunluklu radyo frekans alanları, yani HIRF, özellikle uçuş kritik sistemlerin kablolarına enerji kupleyebilir. Elektromanyetik darbe ise çok daha geniş bantlı ve yıkıcı bir tehdit olarak görülür. Bu tehditlere karşı savunma tek bir önlem değildir: ekranlı kablolar, üç yüz altmış derece ekran sonlandırması, düşük empedanslı yapı bağlantıları, doğru güzergâh ve filtreler birlikte çalışır. MIL-STD-464, ekipman ile yapı arasındaki bağlantıda iki buçuk miliohm, kablo ekranından ekipman gövdesine olan yolda on beş miliohm mertebesinde düşük direnç ister. Yıldırım ve HIRF testleri DO-160'ın yirmi ikinci ve yirminci bölümlerinde, sistem düzeyinde ise MIL-STD-461 ve MIL-STD-464 çerçevesinde ele alınır.

### Mini Test — Bölüm 07

**S1. Aviyonik bir kabloda "fretting korozyonu" hangi koşulda gelişir?**

- A) Sabit sıcaklıkta ve hareketsiz bir bağlantıda
- **[Doğru] B) Titreşim altında temas yüzeylerinin küçük genlikli bağıl hareketiyle**
- C) Yalnızca yüksek gerilim altında korona başladığında
- D) Kablo boyu çok kısa olduğunda

> **Açıklama:** Fretting, titreşim veya termal döngüyle temas yüzeylerinin mikro hareketi sonucu oksit/aşınma ürünlerinin birikmesi ve temas direncinin artmasıdır. Sabit, doğru krimpli ve uygun kontak basıncı korunmalıdır.

**S2. MIL-STD-464’te EMI amaçlı bağlantı için tipik olarak istenen direnç değeri hangisidir?**

- A) 2,5 Ω
- B) 25 mΩ
- **[Doğru] C) 2,5 mΩ (yapı bağlantıları)**
- D) 15 Ω

> **Açıklama:** EMI/EMC amaçlı bağlantılarda 2,5 mΩ mertebesi hedeflenir; MIL-STD-464C ayrıca kablo ekranından ekipman gövdesine 15 mΩ veya daha az direnç ister.

---

## Bölüm 08 — Haberleşme Omurgası: Veri Yolları ve Kablolar

### Sahne 1 · ARINC 429  `0:50`

ARINC 429, ticari havacılıkta en köklü veri yollarından biridir. Tek yönlü, yayın esaslı ve şaşırtıcı derecede basittir: bir verici, bir ya da en fazla yirmi alıcıya aynı anda konuşur. Fiziksel katman, yetmiş sekiz ohm karakteristik empedanslı ekranlı burgulu bir çifttir. Sinyal, iki tel arasında artı on, sıfır ve eksi on voltluk üç seviyeli bipolar sıfıra dönüşlü kodlamayla taşınır; her bit sıfıra döndüğü için saat sinyali ayrıca gönderilmez. On iki buçuk ya da yüz kilobit hızında çalışan otuz iki bitlik kelimeler; etiket, veri, kaynak hedef tanımlayıcısı, işaret ve eşlik bitinden oluşur. Ekran, tasarım gereği her iki uçtan ve varsa ara bağlantı noktalarından topraklanır. Hız düşük görünse de basitlik ve belirlenimcilik, onu on yıllardır güvenilir kılan şeydir.

### Sahne 2 · MIL-STD-1553B  `0:56`

MIL-STD-1553B, askeri aviyonikte komut ve kontrolün omurgasıdır. Tek bir veri yolu denetleyicisi, en fazla otuz bir uzak terminale komut gönderir; terminal yanıt verir, bir veri yolu izleyicisi ise trafiği pasif olarak dinler. Veri hızı saniyede bir megabittir ve Manchester iki kodlaması kullanılır. Fiziksel ortam, yetmiş sekiz ohm civarında empedanslı, ekranlı bir twinax kablodur. Terminaller ana hatta doğrudan değil, çoğunlukla transformatörlü kuplaj kutuları üzerinden bağlanır; bu kutulardaki arıza izolasyon dirençleri, bir terminalde kısa devre olsa bile ana hattın çalışmaya devam etmesini sağlar. Her iki uç yetmiş sekiz ohm ile sonlandırılır. Transformatörlü stub uzunluğu tipik olarak yirmi feet'i aşmamalıdır ve sistem neredeyse her zaman A ve B adlı iki yedekli hat olarak kurulur. Bu mimari, tek bir kablo arızasında görevin devam etmesini mümkün kılar.

### Sahne 3 · Ethernet, AFDX ve Fiber  `0:59`

Modern uçaklar artık noktadan noktaya veri yollarıyla yetinmiyor; yolcu eğlencesinden uçuş kontrollerine kadar artan bant genişliği ihtiyacı, Ethernet tabanlı ağları aviyonik omurgaya taşıdı. AFDX, yani ARINC altı yüz altmış dört Bölüm yedi, ticari Ethernet'in fiziksel ve protokol yapısını alır; ancak sanal bağlantılar, bant genişliği tahsisi ve zamanlama garantileriyle belirlenimci hale getirir. Fiziksel katmanda genellikle yüz ohm quadrax kablo ya da fiber optik kullanılır; bağlantılar A ve B olmak üzere çift yedeklidir. Gigabit Ethernet ve daha yüksek hızlar için dört çiftli kablolar veya fiber tercih edilir. Havacılık fiber konnektörleri arasında ARINC sekiz yüz bir termini öne çıkar: on altı numara yuvaya yerleşen, cinsiyetsiz, seramik ferrule'lü ve MIL-DTL-38999 tarzı gövdelere uyumlu bir yapıdır. Fiber, elektromanyetik girişime bağışıklığı ve hafifliğiyle yüksek hızlı hatlarda giderek daha fazla yer kaplar.

### Sahne 4 · Koaksiyel, Güç ve Diskret  `0:57`

Her sinyal yüksek hızlı bir veri yolu değildir. Antenler, radar ve RF alıcıları elli ya da yetmiş beş ohm koaksiyel kablolarla bağlanır; burada empedans sürekliliği, geri dönüş kaybı ve ekran kalitesi doğrudan sinyal kalitesini belirler. MIL-DTL-17 ailesindeki RG-316 gibi ince esnek koaksiyeller, RG-400 gibi çift örgülü kablolar ve yarı sert koaksiyeller farklı frekans, güç ve bükülme ihtiyaçlarına cevap verir. Güç dağıtımında ise yirmi sekiz volt DC, yüz on beş volt dört yüz hertz AC ve iki yüz yetmiş volt DC gibi hatlar; kesit, gerilim düşümü ve koruma açısından ayrıca tasarlanır. Diskret sinyaller, açma kapama komutları ve durum bilgileri tek tellerle taşınır; bu hatlarda gerilim düşümü, ortak dönüş ve kısa devre koruması ön plandadır. İyi bir harness, bu farklı sinyal ailelerini aynı demette bir arada yaşatırken birbirini bozmamasını sağlar.

### Mini Test — Bölüm 08

**S1. MIL-STD-1553B veri yolu hakkında hangisi doğrudur?**

- A) 100 Mbps hızlı, tek yönlü ve 20 alıcılı bir yayın yoludur
- **[Doğru] B) 1 Mbps hızlı, çift yedekli, 78 Ω twinax ve tipik olarak 20 ft’yi aşmayan transformatörlü stub’lara sahiptir**
- C) Fiber optik üzerinden 1 Gbps hızda çalışır
- D) Sonlandırma gerektirmeyen, doğrudan bağlanan bir halkadır

> **Açıklama:** 1553B, 1 Mbps Manchester II kodlaması, 78 Ω civarı twinax, her iki uçta 78 Ω sonlandırma, transformatörlü kuplaj ve tipik 20 ft stub sınırı ile çift yedekli (A/B) çalışır.

**S2. ARINC 429’un fiziksel katmanı için hangisi doğrudur?**

- A) 50 Ω koaksiyel, tek uçlu 5 V sinyal
- **[Doğru] B) 78 Ω ekranlı burgulu çift, ±10 V bipolar sıfıra dönüşlü kodlama, 12,5 veya 100 kbps**
- C) 100 Ω quadrax, 100 Mbps Ethernet
- D) 75 Ω twinax, 1 Mbps Manchester kodlama

> **Açıklama:** ARINC 429, 78 Ω ekranlı STP üzerinde ±10 V (diff.) bipolar RZ sinyali kullanır. Hız 12,5 kbps (12–14,5) veya 100 kbps’dir; ekran her iki uçta topraklanır.

---

## Bölüm 09 — Havacılıkta EWIS ve Emniyet

### Sahne 1 · EWIS Nedir?  `1:01`

EWIS, yani Elektriksel Kablaj Ara Bağlantı Sistemi, bir uçakta elektrik enerjisi ve sinyal taşıyan her şeyi kapsayan yasal bir tanımdır. Yalnızca kablolar değil; konnektörler, sonlandırma elemanları, klemensler, yapıştırma ve topraklama bağlantıları, ek parçalar, kılıflar, ekranlar, kelepçeler, kablo bağları, etiketler ve sızdırmazlık elemanları da bu tanımın içindedir. On dört CFR yirmi beş nokta bin yedi yüz bir ve Avrupa'nın karşılık gelen CS-25 düzenlemeleri, EWIS'in uçuşa elverişlilik açısından ayrı bir sistem olarak ele alınmasını zorunlu kılar. Düzenleme, her bileşenin amacına uygun seçilmesini, mekanik zorlanmayı en aza indirecek biçimde kurulmasını, ark izi riskinin dikkate alınmasını, yakıt, hidrolik ve oksijen hatlarından güvenli biçimde ayrılmasını ve bakımda güvenilir biçimde muayene edilebilmesini şart koşar. Kısaca EWIS, kablajın artık görünmez bir yardımcı değil, güvenliğin doğrudan parçası olduğunu söyler.

### Sahne 2 · Kapton Dersi ve Ark İzi  `1:00`

Yirminci yüzyılın son çeyreğinde hafif, ince ve yüksek sıcaklığa dayanıklı poliimid yalıtım, havacılıkta devrim gibi karşılandı. Ancak nem ve mekanik hasarla birleştiğinde poliimid yalıtımda ark izi oluşabiliyordu: küçük bir kıvılcım yalıtımı karbonlaştırıyor, karbon yolu iletken hale geliyor ve ark ilerleyerek çevredeki kablolara ve malzemelere sıçrayabiliyordu. Devre kesiciler bu düşük seviyeli, kesintili arkları her zaman algılamıyordu. Bin dokuz yüz doksan altıda TWA sekiz yüz uçağının yakıt tankı patlamasında ve bin dokuz yüz doksan sekizde Swissair yüz on bir uçağının Atlantik üzerindeki yangınında elektriksel arkların rolü, tüm sektörü sarstı. Bu vakalar yalıtım malzemesi seçiminin, kablo güzergâhının, bölme ayırımının, yangın algılama ve ark hata korumasının ne kadar hayati olduğunu gösterdi. Bugün poliimid hâlâ bazı uygulamalarda kullanılır; ama yalnızca uygun kaplama, test ve kurulum kurallarıyla ve çok daha güçlü bir güvenlik kültürüyle.

### Sahne 3 · Standartlar Zinciri  `1:09`

Havacılık kablajı tek bir standartla yönetilmez; birbirine kenetlenmiş bir standartlar zinciri vardır. En üstte ulusal ve uluslararası havacılık düzenlemeleri, onun altında uçak ve sistem seviyesindeki gereksinimler bulunur. SAE AS50881, hava aracı kablajının seçim, yönlendirme, koruma ve kurulum kurallarını tanımlar. RTCA DO-160, ekipmanın sıcaklık, titreşim, yükseklik, nem, yıldırım ve elektromanyetik çevreye dayanıklılığını test eder. MIL-STD-461 ve MIL-STD-464 elektromanyetik uyumluluk ve tehdit gereksinimlerini belirler. İşçilik tarafında IPC/WHMA-A-620, kablaj ve harness montajı için kabul kriterlerini sınıflara ayırır; havacılık ve savunma çoğunlukla Sınıf üçü ister. NASA-STD-8739.4 ve ESA'nın ECSS standartları uzay ve yüksek güvenilirlikli işçilik için ek kurallar getirir. En altta ise AS9100 kalite yönetimi, AS9102 ilk makale muayenesi ve malzeme parça sertifikaları zinciri tamamlar.

### Sahne 4 · Muayene, Onarım ve Konfigürasyon  `0:53`

Bir uçakta kablajın durumu, yalnızca arıza çıktığında değil, planlı muayenelerle izlenir. Zonal muayene, kablo demetlerinin bulunduğu bölgeleri belirli aralıklarla inceler; kelepçe gevşekliği, aşınma, sıvı sızıntısı, aşırı bükülme, ısı hasarı ve yabancı cisim aranır. Onarım kararı rastgele verilmez: hasarlı bir telin ne kadar uzunlukta değiştirileceği, ek yapılıp yapılamayacağı, hangi ek parçanın kullanılacağı ve yeni telin aynı boyda olması gerektiği onaylı bakım verileriyle belirlenir. Bir tel tamir edildiğinde boyu değişir; bu yüzden ekin yeri, kullanılan malzeme ve yapılan test kayıt altına alınır. Konfigürasyon yönetimi, uçan her kablo demetinin hangi tasarım revizyonuna ve hangi değişikliklere sahip olduğunu izler. Kayıt dışı bir onarım ya da yanlış parça, hem güvenliği hem de sertifikasyonu geçersiz kılar.

### Mini Test — Bölüm 09

**S1. EWIS tanımına aşağıdakilerden hangisi dahil değildir?**

- A) Konnektörler ve arka kapaklar
- B) Kelepçeler, kablo bağları ve etiketler
- C) Ekranlar, kılıflar ve topraklama bağlantıları
- **[Doğru] D) Uçak tip tasarımına dahil olmayan taşınabilir dizüstü bilgisayarlar**

> **Açıklama:** 14 CFR 25.1701, tip tasarımına dahil olmayan taşınabilir cihazları ve uygun sertifikasyona sahip ekipman içi kablajı kapsam dışında bırakır. Kablolar, konnektörler, kelepçeler, etiketler ve ekranlar EWIS’in parçasıdır.

**S2. Kapton / poliimid yalıtımla ilgili temel ders nedir?**

- A) Hafif olduğu için her koşulda en güvenli yalıtımdır
- **[Doğru] B) Nem ve hasarla birleşince ark izi başlatabilir; malzeme, kaplama, güzergâh ve muayene birlikte yönetilmelidir**
- C) Yalnızca yüksek gerilimde kullanılamaz
- D) Yalnızca uzayda kullanılır, uçakta yasaktır

> **Açıklama:** Poliimid yalıtım hafif ve sıcaklığa dayanıklıdır; ancak uygun olmayan koşullarda wet arc tracking gösterebilir. Bu yüzden kaplamalı tipler, doğru güzergâh, ayrım, ark algılama ve muayene kritik önemdedir.

---

## Bölüm 10 — Füze ve Uzay: Yüksek Riskli Kablaj

### Sahne 1 · Fırlatma Zinciri  `0:58`

Bir füzeyi ya da fırlatma aracını, uçaktan farklı kılan şey uçuş süresi değil, çevrenin sertliği ve hata toleransının düşüklüğüdür. Yerdeyken kablo demeti umbilical bağlantılarla yer istasyonuna bağlıdır; fırlatmadan hemen önce ayrılır. Kalkışta motor titreşimi, akustik yük ve ani ısı artışı en yüksektir. Atmosferden çıkarken basınç hızla düşer, yapı gerilmeleri ve aerodinamik ısınma artar. Kademe ayrılmasında bir konnektör ya da kablo demeti, ayrılan kademeyle birlikte kopmadan ayrılmak zorundadır. Üst kademede ise vakum, radyasyon ve aşırı sıcaklık farkları devreye girer. Bu nedenle kablaj; aviyonik bölme, itki kontrol aktüatörleri, telemetri, uçuş sonlandırma sistemi ve faydalı yük gibi her bölge için ayrı ayrı titreşim, ısı ve gerilme analizleriyle tasarlanır. Tek bir konnektörün gevşemesi ya da yalıtımın çatlaması, görevin tamamını kaybettirebilir.

### Sahne 2 · MIL-STD-1760 ve Ayrılma Konnektörleri  `1:09`

Bir uçağın kanadına ya da gövdesine takılan harp malzemeleri ve pods gibi yükler, uçakla standart bir elektriksel arayüz üzerinden konuşur. MIL-STD-1760 bu arayüzü tanımlar: iki yedekli MIL-STD-1553 veri yolu, yüksek bant genişlikli koaksiyel hatlar, düşük bant genişlikli twinax, diskret komutlar, yirmi sekiz volt DC, yüz on beş volt dört yüz hertz AC, iki yüz yetmiş volt DC güç hatları ve yapı toprağı. Arayüz sınıfları, kullanılan yükün ihtiyacına göre bu sinyallerin bir alt kümesini içerir. Elle takılan tip birincil konnektör, MIL-DTL-38999 Seri üç, kabuk boyu yirmi beş, N kutuplamalı ve yirmi beş yirmi insert düzenine sahip özel bir konfigürasyondur. Uçaktan ayrılan tipte ise bir lanyard, yük ayrılırken konnektörü tek hareketle ayırır. Raylı fırlatıcılarda kullanılan kör eşleşmeli tip ise MIL-DTL-83538 adaptörlü bir tampon konnektör kullanır. Bu arayüzlerin ortak özelliği, ayrılma kuvvetinin ve kontak sırasının son derece titiz biçimde tanımlanmış olmasıdır.

### Sahne 3 · Piroteknik Hatlar ve Emniyet  `1:05`

Füze ve fırlatma araçlarında kademe ayırma, motor ateşleme, paraşüt açma ve uçuş sonlandırma gibi işler, elektrikle ateşlenen piroteknik cihazlarla yapılabilir. Bu cihazlar çok küçük bir enerjiyle tetiklenebildiği için, onlara giden her tesisat bir güvenlik sistemidir. Tasarımın altın kuralı, normal çalışma koşullarında cihaza asla ateşleme enerjisine yaklaşacak kadar akım veya gerilim gitmemesidir. Bu nedenle emniyet ve kurma anahtarları, iki bağımsız kesme, kısa devre tapaları, elektromanyetik kalkanlı kapaklar, ESD kontrollü çalışma ve topraklama bütünlüğü zorunludur. Test ekipmanının bile cihazın no-fire akımının çok altında sınırlı bir akımla çalışması gerekir; birçok standart bu sınırı no-fire değerinin onda biri ya da elli miliamper gibi değerlerle sınırlar. Radyo frekans alanlarına karşı ise belirli bir güvenlik marjı, örneğin on altı buçuk desibel, korunur. Bu ders yalnızca farkındalık içindir; piroteknik sistemlerde fiili çalışma yalnızca sertifikalı personel ve onaylı prosedürlerle yapılır.

### Sahne 4 · Uzayda: Vakum, Oksijen, Radyasyon  `0:58`

Uzay, kablaj için başka bir gezegen gibidir. Atmosfer yoktur; bu yüzden plastiklerden, yapıştırıcılardan ve etiketlerden çıkan gazlar çevreye yayılır ve soğuk yüzeylerde yoğuşarak mercekleri, sensörleri ve güneş panellerini kirletebilir. ASTM E595 testi bu nedenle toplam kütle kaybını ve yoğuşabilen uçucu maddeleri ölçer; NASA-STD-6016 ise uzay aracı malzemeleri için kabul kriterlerini tanımlar. Vakumda ısı iletimi azalır, bu yüzden aynı akım telde daha fazla sıcaklık artışı yaratabilir. Atomik oksijen ve morötesi ışınlar yüzeyleri aşındırır; iyonlaştırıcı radyasyon yalıtımların ve bazı malzemelerin özelliklerini değiştirebilir. Bu yüzden uzay kablajında düşük gaz çıkışlı floropolimerler, poliimid filmler, özel etiketler ve test edilmiş lehim ile krimp işlemleri kullanılır. Temizlik, ESD ve izlenebilirlik de en az elektriksel tasarım kadar önemlidir.

### Mini Test — Bölüm 10

**S1. MIL-STD-1760 elle takılan Tip 1 birincil konnektörü hangi konfigürasyonu kullanır?**

- A) MIL-DTL-5015, 24 numara kabuk, süngü kilit
- **[Doğru] B) MIL-DTL-38999 Seri III, kabuk boyu 25, N kutuplama ve 25-20 insert düzeni**
- C) D-sub 25 pin, plastik gövde
- D) MIL-DTL-83513 Micro-D, 100 kontak

> **Açıklama:** MIL-STD-1760’da elle takılan tip, MIL-DTL-38999/31 tarzı, Seri III, kabuk 25, N kutuplamalı ve 25-20 hibrit insert düzenine sahip lanyard bırakmalı bir konnektördür. Kör eşleşmeli Tip 2 ise MIL-DTL-83538’dir.

**S2. Piroteknik (EED) hatlarında güvenlik açısından aşağıdakilerden hangisi doğrudur?**

- A) Normal testlerde cihazın no-fire akımına yakın akımlar uygulanarak sağlamlık kontrol edilir
- B) Kalkanlı kapak ve kısa devre koruması kaldırılarak direnç ölçümü yapılır
- **[Doğru] C) Normal çalışma ve testte cihaza no-fire değerinin çok altında akım uygulanır; iki bağımsız kesme, kalkanlama ve yetkili prosedürler zorunludur**
- D) RF alanları piroteknik cihazları etkilemediği için ekranlama gerekmez

> **Açıklama:** Piroteknik cihazlar düşük enerjiyle tetiklenebilir. Tipik olarak test akımı no-fire akımının %10’u veya 50 mA gibi sıkı sınırlarla kısıtlanır; ESD/RF kalkanlama, kısa devre ve iki bağımsız kesme gerekir. Fiili işlemler yalnızca yetkili personel tarafından onaylı prosedürlerle yapılır.

---

## Bölüm 11 — Üretim, Test ve Uçuşa Hazırlık

### Sahne 1 · Atölye: ESD, FOD, Takım Kontrolü  `0:52`

İyi bir harness, iyi bir atölyede doğar. Kablo yalıtımı ve elektronik bileşenler statik elektrikten zarar görebileceği için ESD korumalı çalışma alanları, bilek askıları ve topraklanmış masa yüzeyleri kullanılır. Yabancı cisim artıkları, yani FOD, en sinsi tehlikelerden biridir: kesilmiş bir tel ucu, yalıtım kırıntısı veya etiket parçası bir konnektöre ya da aviyoniğe kaçabilir. Bu yüzden kesme ve soyma işlemleri kontrollü yapılır, artıklar sayılır ve atılır, aletler iş sonunda sayılarak takım kontrolü sağlanır. Krimp aletleri, mastarlar, tork anahtarları ve ölçü aletleri kalibrasyon kayıtlarıyla izlenir. Operatörlerin ve denetçilerin eğitimi ve yetkinliği belgelenir. Ayrıca her malzeme lotu, her krimp işlemi ve her test sonucu kayıt altına alınır; çünkü izlenebilirlik olmadan güvenilirlik kanıtlanamaz.

### Sahne 2 · Test Piramidi  `0:56`

Bir harness üretildikten sonra bir dizi testten geçer; her test farklı bir hata sınıfını yakalar. İlk aşamada görsel muayene ve işlem içi kontroller gelir: krimp kesiti, tel telleri, etiketler, torklar. Ardından süreklilik testi, her telin doğru pimden doğru pime gittiğini ve istenmeyen kısa devre olmadığını doğrular. İzolasyon direnci testi, iletkenler arasındaki ve gövdeye karşı yalıtımın yeterince yüksek direnç gösterdiğini ölçer. Dielektrik dayanım testi, yani hi-pot, yalıtımın belirlenen yüksek gerilime kısa süre dayandığını kanıtlar; ancak bu test hassas elektroniğe zarar verebileceği için devreye bağlı ekipmanlarda dikkatle uygulanır. Ekranın gövdeye bağlantısı, iki nokta arası direnç ölçümüyle; yüksek hızlı hatlar ise TDR, ekleme kaybı ve geri dönüş kaybı ölçümleriyle değerlendirilir. Her testin sınırı, ilgili ürün spesifikasyonunda ve test planında tanımlanır.

### Sahne 3 · Ölçüm ve Arıza Avı  `0:52`

Arıza teşhisi, belirtiden kök nedene inen bir dedektiflik işidir. Tamamen açık bir devre genellikle kolay bulunur; zor olan, titreşimle ortaya çıkan kesintili temaslardır. Yüksek temas direnci, gevşek bir krimp, oksitlenmiş bir kontak veya hasarlı bir ek noktasına işaret eder. Toprağa kaçak ya da kısa devre, yalıtımın delindiği bir bölgeyi düşündürür. Ekran sürekliliği ölçülürken iki uç arasındaki çok düşük direnç değerleri, dört telli Kelvin ölçümüyle doğrulanır; sıradan iki telli bir multimetrenin test uçları bu düzeyde yanıltıcı olabilir. Zaman alanı reflektometresi, yani TDR, hatta gönderdiği darbenin yansımasını ölçerek empedans değişiminin kablo üzerindeki yerini yaklaşık olarak bulur. Arızalı hattı bulduktan sonra onarım, mutlaka onaylı veri, doğru malzeme ve tekrar test ile yapılır.

### Sahne 4 · Uçuşa Hazırlık Kapısı  `0:54`

Bir harness sahaya çıkmadan önce son bir kapıdan geçer. Bu kapıda tasarım dokümanıyla üretilen ürünün aynı konfigürasyonda olduğu doğrulanır: parça numaraları, uzunluklar, etiketler, konnektör yönleri ve pim haritaları kontrol edilir. İlk üretimde veya önemli bir değişiklikten sonra ilk makale muayenesi, yani AS9102 kapsamında FAI, tüm tasarım özelliklerinin ölçülüp kaydedildiğini gösterir. Üretim kabul testi, süreklilik, izolasyon, dielektrik dayanım ve gerekli sinyal testlerini kapsar. Uçuş donanımı için özel olarak hazırlanan parçalar kırmızı etiket, ayrı paketleme ve koruma altında taşınır; uçuşa uygun olmayan parçalar açıkça ayrılır. Son olarak sertifika, malzeme izlenebilirlik kayıtları, test raporları ve sapma kayıtları tamamlanır. Uçuşa hazırlık, tek bir imza değil, tüm bu kanıtların eksiksiz olmasıdır.

### Mini Test — Bölüm 11

**S1. Süreklilik testi ile izolasyon direnci testi arasındaki temel fark nedir?**

- A) İkisi de aynı şeyi ölçer, sadece adları farklıdır
- **[Doğru] B) Süreklilik istenen iletken yollarının düşük dirençli olduğunu; izolasyon direnci ise ayrı iletkenler ve gövde arasındaki kaçağın yeterince yüksek dirençli olduğunu doğrular**
- C) İzolasyon direnci yalnızca ekran bağlantısını ölçer
- D) Süreklilik testi yalnızca yüksek gerilim altında yapılır

> **Açıklama:** Süreklilik “istenen yol var mı, yeterince düşük dirençli mi?” sorusuna bakar. İzolasyon direnci ise “olması gereken yerde yalıtım yeterince iyi mi, istenmeyen kaçak var mı?” sorusunu yanıtlar.

**S2. AS9102 kapsamındaki İlk Makale Muayenesi (FAI) neyi doğrular?**

- A) Sadece ilk parçanın görünüşünü
- **[Doğru] B) Üretim süreçlerinin tasarımda tanımlanan tüm özellikleri uygun biçimde üretebildiğini, ölçüm ve kayıtlarla**
- C) Yalnızca malzeme maliyetini
- D) Test cihazının kalibrasyon tarihini

> **Açıklama:** FAI, ilk üretimden alınan temsili parça üzerinde tüm tasarım özelliklerinin ölçülüp belgelenmesini sağlar; sürecin tekrarlanabilir biçimde uygun ürün üretebildiğini gösterir.

---

## Bölüm 12 — Sahadan Dersler, Kontrol Listeleri, Ustalık

### Sahne 1 · On Altın Kural  `0:56`

Uzun yolculuğun sonunda, tüm bildiklerimizi on altın kurala indirebiliriz. Bir: konnektörü ve arka kapağı ortama göre seç; en küçük olan değil, doğrulanmış olan kazanır. İki: krimpi yalnızca kalibre edilmiş alet ve doğru pozisyonerle yap. Üç: çekme testi ve görsel denetimi atlama; krimpin görünmeyen kısmı kanıt ister. Dört: ekranı pime değil, üç yüz altmış derece arka kapağa bağla. Beş: bükülme yarıçapını, demet çapını ve kenet aralığını hesaba kat. Altı: güç, sinyal, RF ve piroteknik hatları ayır. Yedi: gerilim düşümünü, yükseklik ve demet deratingini unutma. Sekiz: her tel ve konnektör okunabilir, kalıcı ve doğru etiketlensin. Dokuz: testi ve kaydı üretimin parçası say. On: değişikliği belgele; kayıt dışı onarım güvenilirliğin sonudur. Bu on kural, bir telin ucundan görevin başarısına uzanan yolun özetidir.

### Sahne 2 · Kazadan Öğrenmek  `1:13`

Havacılık, hatalarını çoğu zaman ağır bedellerle öğrenmiş bir sektördür. Bin dokuz yüz altmış yedide Apollo bir kapsülünde çıkan yangın, saf oksijen ortamında elektriksel bir kıvılcımın kablaj ve yanıcı malzemelerle nasıl hızla büyüdüğünü gösterdi; sonrasında kablo güzergâhları, malzeme seçimi ve kapsül tasarımı kökten değişti. Bin dokuz yüz doksan altıda TWA sekiz yüz uçağının yakıt tankındaki patlamada, NTSB soruşturması patlamanın kaynağı olarak tank içindeki buharı işaret etti ve elektriksel bir kıvılcımın yakıt göstergesi kablajından kaynaklanabileceğini değerlendirdi; kablo ayrımı, yakıt tankı güvenliği ve arızaların yayılmasını önleme kuralları yenilendi. Bin dokuz yüz doksan sekizde Swissair yüz on birin Atlantik'e düşmesine yol açan yangında, kokpit üstü alandaki eğlence sistemi kablolarında ark izleri bulundu; tesisatın onaysız değişiklikleri, yanıcı yalıtım malzemeleri ve sertifikasyon boşlukları gündeme geldi. Bu üç vaka, kablajın görünmeyen bir ayrıntı değil, güvenliğin merkezi olduğunu gösterir. Ders aynıdır: malzeme, güzergâh, montaj, test ve konfigürasyon bir bütündür.

### Sahne 3 · Saha Kontrol Listeleri  `0:58`

Teoriyi sahada işe yarar hale getiren şey, tekrarlanabilir kontrol listeleridir. Tasarım kapısında sinyal türlerini, akım ve gerilim düşümünü, ortam sıcaklığını, titreşim bölgesini, konnektör ve arka kapak seçimini, ayırma ve bükülme yarıçapını gözden geçiririz. Gelen malzeme kapısında lot numarası, sertifika, yalıtım malzemesi, sıcaklık sınıfı ve depolama koşullarını kontrol ederiz. Montaj kapısında soyulma boyu, krimp ayarı, tel telleri, ekran bağlantısı, tork, etiket ve takım sayımına bakarız. Test kapısında süreklilik, izolasyon, dielektrik dayanım, ekran direnci, TDR ve varsa sinyal kalitesi ölçümlerini doğrularız. Uçuş öncesi kapıda ise konfigürasyon, FOD, ağırlık, emniyet kilidi, belge ve fiziksel hasar kontrolü yapılır. Ansiklopedi içindeki Saha Rehberi sekmesinde bu listeleri işaretleyerek ilerleyebilir ve kişisel kontrol listenizi tarayıcınızda saklayabilirsiniz.

### Sahne 4 · Ustalık Yolu  `1:01`

Kablaj ve konnektör mühendisliği, tek bir meslek değil, birbirine bağlı uzmanlıklardan oluşan bir kariyer alanıdır. Harness tasarım mühendisi şemayı ve güzergâhı tasarlar; üretim mühendisi formboard, takım ve prosesi kurar; kalite mühendisi krimp, lehim ve denetim süreçlerini yönetir; sertifikasyon ve hava elverişliliği uzmanı düzenlemelere uyumu kanıtlar; uzay projelerinde ürün güvencesi ve malzeme mühendisliği devreye girer. IPC/WHMA-A-620 eğitimleri, NASA işçilik standartları, AS9100 ve AS9102 bilgisi, ESD ve lehim krimp sertifikaları bu yolda değerli adımlardır. Ama en önemli nitelik, ayrıntıya duyulan saygıdır: kimsenin görmediği bir krimp, bir etiket ya da bir kayıt, görevin kaderini belirleyebilir. Unutmayın: güvenilirlik telde değil, o teli doğru yapan ellerde ve doğru kılan kayıtlarda başlar. Şimdi laboratuvarlara geçin, ölçün, deneyin ve kendi kontrol listenizi oluşturun.

### Mini Test — Bölüm 12

**S1. Aşağıdakilerden hangisi "on altın kural" arasında yer almaz?**

- A) Ekranı 360° arka kapağa bağlamak
- B) Krimpi kalibre edilmiş alet ve doğru pozisyonerle yapmak
- C) Gerilim düşümünü ve demet/irtifa deratingini hesaplamak
- **[Doğru] D) Titreşimli bir bölgede demeti mümkün olduğunca gevşek ve seyrek kenetlemek**

> **Açıklama:** Titreşimli bölgelerde demet yeterli sıklıkta ve doğru kenetlerle desteklenmelidir; seyrek/gevşek kenetleme chafing ve yorulmayı artırır.

**S2. TWA 800 ve Swissair 111 vakalarından çıkarılacak ortak kablaj dersi hangisidir?**

- **[Doğru] A) Kablaj yalnızca bakımın değil, tasarım, güzergâh, malzeme, sertifikasyon ve konfigürasyonun bütünsel bir parçasıdır**
- B) Yalıtım malzemesi seçimi önemsizdir
- C) Yangın riski yalnızca motor bölgesindedir
- D) Eğlence sistemleri her zaman uçuş kritiktir

> **Açıklama:** Her iki soruşturma da elektriksel arkların, tesisat güzergâhı ve malzeme seçiminin, onay/sertifikasyon süreçlerinin ve bakım kayıtlarının güvenlik açısından ne kadar kritik olduğunu gösterdi.

---

_Toplam: 13 bölüm, 51 sahne, 26 soru, 43:20 anlatım._
