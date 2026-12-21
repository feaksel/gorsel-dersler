# Sıfırdan PCB'ye — Sunum Metni

> 13 bölüm · 54 sahne · 26 açıklamalı mini test sorusu · toplam ses 44:03
>
> Ses: Türkçe nöral anlatım (yazgi-tts-1, ses yazgi:male-01). Her sahnenin metni `src/data/chapters/chXX.js` içindeki `narration` alanından, süreler `public/audio/manifest.json` üzerinden üretilmiştir. Altyazılar kelime bazlı zaman damgalıdır.

## İçindekiler

- **00 · Kartın Anatomisi** — 3 sahne · 02:28
- **01 · Şemadan Netlist'e** — 4 sahne · 03:12
- **02 · Katman Yığını ve Malzemeler** — 5 sahne · 03:56
- **03 · Empedans Kontrollü Yollar** — 5 sahne · 04:26
- **04 · Dönüş Yolları ve Toprak** — 4 sahne · 03:03
- **05 · Güç Bütünlüğü** — 4 sahne · 03:19
- **06 · Diferansiyel Çiftler ve Yüksek Hız** — 5 sahne · 03:55
- **07 · Yerleşim ve Yönlendirme** — 4 sahne · 03:24
- **08 · Isı ve Güç Elektroniği Yerleşimi** — 4 sahne · 03:17
- **09 · DFM, DFA ve Üretim Çıktıları** — 4 sahne · 03:18
- **10 · EMC ve Sinyal Temizliği** — 4 sahne · 03:16
- **11 · Bring-up ve Test** — 4 sahne · 03:12
- **12 · Vaka: Bir Kartın Doğuşu** — 4 sahne · 03:16

---

## Bölüm 00 — Kartın Anatomisi

*AÇILIŞ · 3 sahne · 02:28*

Her elektronik cihazın altında bakır, cam elyafı ve reçineden örülmüş sessiz bir şehir planı yatar.

### Sahne 1 · Katmanlı Bir Şehir Planı (ch00-s1 · 00:49)

Elinizdeki çıplak bir baskılı devre kartı, aslında üst üste yapıştırılmış katmanlı bir şehir planıdır. En altta mekanik omurgayı taşıyan cam elyafı ve epoksi reçineden oluşan yalıtkan substrat bulunur. Onun üzerine ince bakır folyo yapıştırılır; devre izleri ve pedler bu bakırdan oyulur. Bakırın üstü yeşil lehim maskesiyle kaplanır: yalnızca lehimlenecek pedler açıkta kalır, izler oksitlenmeye ve lehim köprülerine karşı korunur. En üstte ise beyaz silkscreen veya ipek baskı vardır; bileşen yerlerini, kutupları ve referansları insan gözüyle okunur kılar. Dört katman birlikte çalışır: substrat taşır, bakır iletir, maske korur, ipek anlatır. Katmanların sırası ve kalınlığı, kartın hem mekanik hem elektriksel karakterini belirler.

### Sahne 2 · İz, Via ve Pad: Elektronun Yolu (ch00-s2 · 00:49)

Kartın üzerinde akan elektrik, üç temel yapı taşıyla yol alır. İz, bakır folyodan oyulmuş dar bir şerittir ve sinyali bir noktadan diğerine taşır; genişliği hem akımı hem karakteristik empedansı belirler. Pad, bileşenin ayağının veya lehim topunun oturduğu bakır adadır; yüzey montajda SMD ped, delikli bileşenlerde ise halka biçimindedir. Via ise katmanlar arasında açılan ve içi bakırla kaplanan küçük bir tüneldir. Sinyal üst katmandan iç katmana bu tünelle iner. Bir via'nın çevresindeki bakır halkaya yüzük, deliğe ise matkap çapı denir; ikisinin farkı annular ring, yani halka genişliği üretim güvenilirliğinin ilk şartıdır. Bu üç yapı taşını okumak, kart üzerindeki herhangi bir noktayı zihinde canlandırmayı mümkün kılar.

### Sahne 3 · Milimetre, Mikron ve Mil (ch00-s3 · 00:50)

PCB tasarımı milimetreyle başlar ama mikron ve mil ile bitirilir. Standart bir kart kalınlığı bir virgül altı milimetredir; tipik bir FR-4 levha bu kalınlıkta üretilir. Bakır kalınlığı ounce cinsinden söylenir: bir ons bakır, bir fit kare alana yayıldığında yaklaşık otuz beş mikron kalınlık verir; iki ons ise yetmiş mikron eder. Bir mil, inçin binde biridir ve yirmi beş virgül dört mikrona eşittir. Tipik bir sinyal izi sıfır virgül iki milimetre, yani iki yüz mikron genişliğindedir. İnsan saçı yaklaşık yetmiş mikrondur; yani iziniz saç telinden üç kat kalındır. Bu ölçekleri kafanızda canlandırmak, üretim toleranslarını okumayı kolaylaştırır. Toleransları doğru okumak, tasarımın üretimde sürprizle karşılaşmasını önler.

### Mini Test — Bölüm 00

**S1. Bir PCB katman yığınında silkscreen (ipek baskı) katmanının temel görevi nedir?**

- A) Bakır izleri kimyasal aşındırmaya karşı korumak
- B) Katmanlar arasındaki elektriksel bağlantıyı sağlamak
- C) Bileşen yerlerini, kutupları ve referansları insan gözüyle okunur biçimde göstermek
- D) Kartın mekanik sertliğini artırmak

*Doğru cevap: C — Silkscreen, lehim maskesinin üzerine basılan işaretleme katmanıdır; iz korumaz, iletmez ve mekanik dayanım sağlamaz. Bileşen konumu, polarite ve referans kodları gibi montaj bilgilerini taşır.*

**S2. 1 oz bakır folyonun yaklaşık kalınlığı ve 1 milin karşılığı hangi seçenekte doğru verilmiştir?**

- A) 1 oz ≈ 18 µm; 1 mil = 25,4 µm
- B) 1 oz ≈ 35 µm; 1 mil = 25,4 µm
- C) 1 oz ≈ 70 µm; 1 mil = 12,7 µm
- D) 1 oz ≈ 35 µm; 1 mil = 254 µm

*Doğru cevap: B — 1 oz/ft² bakır yaklaşık 34,8 µm (≈35 µm), 2 oz ise ≈70 µm kalınlıktadır. 1 mil = 0,001 inç = 25,4 µm’dir.*

---

## Bölüm 01 — Şemadan Netlist'e

*TASARIMIN DİLİ · 4 sahne · 03:12*

Fikri önce sembollerle kâğıda, sonra netlerle bağlantı listesine çevirmek: elektroniğin ortak dili.

### Sahne 1 · Sembol, Pin ve Referans (ch01-s1 · 00:51)

Her PCB bir fikirle başlar, ama fikri üretime götüren ilk adım şemadır. Şema, gerçek bileşenlerin soyut sembollerle temsil edildiği bir bağlantı haritasıdır. Bir direnç iki uçlu bir dikdörtgen, bir kapasitör iki paralel çizgi, bir entegre ise işlevsel bloklar hâlinde çizilir. Her sembolün bacaklarına pin denir ve her pinin bir numarası, bir adı, bazen de elektriksel tipi vardır. Bileşenin kimliği ise referans koduyla izlenir: R1, C4, U2, Q3 gibi. Referanslar benzersiz olmalıdır; çünkü BOM, netlist ve yerleşim dosyası aynı bileşeni bu kodla tanır. Sembolün yanındaki değer, örneğin on kiloohm, tasarımın parametresini taşır. Sembollerin standart olması, farklı mühendislerin aynı şemayı aynı şekilde okumasını sağlar.

### Sahne 2 · Net: Aynı Elektriksel Nokta (ch01-s2 · 00:46)

Şemadaki teller birer fiziksel kablo değildir; yalnızca aynı elektriksel düğüme ait pinleri anlatır. Bu düğüme net denir. İki pin arasında çizgi varsa ya da ikisi de aynı net etiketini taşıyorsa, PCB'de bakırla birbirine bağlanacaklar demektir. Bu yüzden şemada her netin anlamlı bir adı olur: üç volt üçlü güç, I2C veri hattı, USB çiftinin artı ucu gibi. Tasarım yazılımı, pinleri ve netleri birleştirerek netlist adı verilen bağlantı listesini üretir. Netlist, şema ile PCB yerleşimi arasındaki sözleşmedir; bir pini yanlış ada bağlarsanız hata şemada değil, dakikalar sonra kartın üzerinde ortaya çıkar. Bu yüzden net adlandırma, tasarımın okunabilirliği kadar hata ayıklamasını da kolaylaştırır.

### Sahne 3 · Hiyerarşi ve Sayfa Mimarisi (ch01-s3 · 00:47)

Büyük bir tasarımı tek bir kâğıda sığdırmak ne okunur ne de bakımı kolaydır. Bu yüzden şema, işlevsel bloklara bölünür: güç, mikrodenetleyici, sensör arayüzü, haberleşme ve konnektörler. Her blok ayrı bir sayfada çizilir ve üst seviye bir kök şemada birbirine bağlanır. Bloklar arasındaki bağlantılar hiyerarşik pinler ve bağlantı noktalarıyla taşınır; böylece aynı güç filtresi birden çok projede yeniden kullanılabilir. Hiyerarşi yalnızca düzen değildir: ortak netlerin adlarını tek yerde tanımlar, ekip içinde paralel çalışmayı mümkün kılar ve bir bloktaki hatayı tüm kartı karıştırmadan izole etmenizi sağlar. İyi bir sayfa mimarisi, kartın mimarisini okunur kılar. Bir blok değiştiğinde yalnızca o sayfayı gözden geçirmek yeterlidir.

### Sahne 4 · ERC, Netlist ve BOM (ch01-s4 · 00:47)

Şemayı PCB'ye devretmeden önce iki denetimden geçirmek gerekir. Elektriksel kural denetimi, kısaca ERC, bağlanmamış pinleri, çakışan çıkışları, sürücüsü olmayan güç pinlerini ve yanlış yöndeki diyotları yakalar. Bu uyarıların çoğu kart üretildikten sonra pahalıya mal olur; oysa şemada her biri bir tıklamayla görülür. Ardından netlist üretilir: her netin hangi bileşenlerin hangi pinlerine bağlandığını gösteren liste. Son olarak malzeme listesi, yani BOM hazırlanır: referans, değer, kılıf, üretici parça numarası ve adet. Şema artık yalnız bir çizim değil; yerleşime, satın almaya ve üretime akacak eksiksiz bir sözleşmedir. Böylece şema, PCB yerleşimine ve satın alma listesine güvenle devredilir.

### Mini Test — Bölüm 01

**S1. Şemadaki bir “net” kavramı için aşağıdakilerden hangisi doğrudur?**

- A) Net, yalnızca iki bileşen arasındaki fiziksel kablodur.
- B) Net, aynı elektriksel düğüme bağlı tüm pinleri temsil eder ve PCB’de ortak bakırla birleştirilir.
- C) Net, bir bileşenin üretici parça numarasıdır.
- D) Net, yalnızca güç hatları için kullanılan özel bir semboldür.

*Doğru cevap: B — Net, aynı elektriksel düğümü paylaşan pinlerin kümesidir. Aynı net etiketini taşıyan pinler şemada çizgiyle bağlanmasa bile PCB’de bakırla birleştirilir.*

**S2. ERC (Electrical Rule Check) aşağıdaki hatalardan hangisini şema aşamasında yakalayabilir?**

- A) Kart üzerindeki bir izin empedansının 50 Ω yerine 62 Ω çıkmasını
- B) Sürücüsü olmayan güç girişi pinini veya çakışan çıkışları
- C) SMD bileşenin lehim pastasındaki boşluğu
- D) Konnektörün kart kenarından 3 mm içeride olmasını

*Doğru cevap: B — ERC, şema düzeyindeki elektriksel tutarsızlıkları — bağlanmamış pinler, sürücüsüz güç pinleri, çıkış-çıkış çakışmaları gibi — yakalar. Empedans, pasta ve mekanik yerleşim kontrolleri sonraki aşamaların işidir.*

---

## Bölüm 02 — Katman Yığını ve Malzemeler

*KATMAN YIĞINI · 5 sahne · 03:56 · Laboratuvar: stackup*

FR-4’ün cam elyafından prepreg ve core sandviçine: kartın iskeletini ve karakterini kuran beş katman kararı.

### Sahne 1 · FR-4: Cam, Reçine ve Dielektrik (ch02-s1 · 00:50)

FR-4, bir karton parçası değil; cam elyafı dokumasının epoksi reçineyle doyurulup sertleştirildiği kompozit bir yalıtkandır. Cam dokuma mekanik dayanımı ve boyutsal kararlılığı sağlar, reçine ise lifleri bir arada tutar ve elektriksel olarak yalıtır. FR-4 adındaki FR, alev geciktirici anlamına gelir; dört rakamı ise yalnızca bir malzeme sınıfıdır, tek bir reçete değildir. Tipik bir FR-4'ün bağıl dielektrik sabiti dört virgül üç civarında, kayıp tanjantı ise yüzde iki dolaylarındadır. Cam geçiş sıcaklığı, yani Tg, yüz otuz ile yüz seksen derece arasında değişir; yüksek Tg, kurşunsuz lehimleme ve çok katmanlı lamine sırasında kartın çarpılmamasını sağlar. Ayrıca nem emme oranı ve cam dokuma yönü de boyutsal kararlılığı etkiler.

### Sahne 2 · Prepreg ve Core: Sandviçin İnşası (ch02-s2 · 00:45)

Çok katmanlı bir kart, tek parça bir bloktan oyulmaz; katman katman preslenir. Core, yani çekirdek, iki yüzü bakır folyoyla kaplı, tam kürlenmiş bir levhadır. Prepreg ise yarı kürlenmiş reçine emdirilmiş cam dokumadır; oda sıcaklığında yapışkandır ve pres altında ısıyla akarak katmanları birbirine bağlar. Dört katmanlı bir yığında dış folyolar ve iç çekirdek, iki prepreg tabakasıyla beraber sıcak preslenir; reçine akar, boşlukları doldurur ve bakır yüzeylere mekanik tutunma sağlar. Prepreg kalınlığı yalnızca mekanik değil elektriksel bir parametredir: dış iz ile altındaki referans düzlemi arasındaki mesafeyi o belirler. Bu yüzden empedans hesabı, stackup tablosundaki her prepreg satırıyla başlar.

### Sahne 3 · İki, Dört, Altı Katman: Ne Kazanırız? (ch02-s3 · 00:47)

İki katmanlı bir kart en ucuz ve en hızlı üretilen seçenektir; ancak referans düzlemi için tüm güç ve toprak bağlantılarını dar yollarla taşımak zorundadır. Dört katmana çıktığınızda tipik yığın sinyal, toprak, güç, sinyal olur. İçerideki kesintisiz toprak düzlemi her üst izin altından dönüş akımını alır, empedansı öngörülebilir kılar ve yayılan gürültüyü ciddi biçimde azaltır. Altı katmanda iki iç sinyal katmanı daha kazanır, yüksek hızlı çiftleri kendi referans düzlemleri arasına gömer ve yönlendirme yoğunluğunu artırırsınız. Her ek katman maliyeti, üretim adımını ve laminasyon riskini artırır. Doğru soru “en çok katman hangisi?” değil, “sinyallerimin dönüş yolu ve empedansı için hangi referans düzlemlerine ihtiyacı var?” sorusudur.

### Sahne 4 · Dk ve Df: Hız ve Kayıp (ch02-s4 · 00:46)

Bir dielektriğin iki sayısı yüksek hızlı tasarımın kaderini belirler. Bağıl dielektrik sabiti Dk, sinyalin o ortamda ne kadar yavaşlayacağını ve aynı geometride empedansın nasıl düşeceğini söyler: Dk büyüdükçe empedans düşer, yayılma gecikmesi artar. Dk ayrıca frekansla ve reçine içeriğiyle hafifçe değişir; cam dokumanın ağırlığı ve reçine oranı partiden partiye tolerans yaratır. Kayıp tanjantı Df ise sinyal enerjisinin dielektrikte ısıya dönüşme oranını belirler; yüksek frekansta on gigahertz üzerinde FR-4'ün standart Df değeri ciddi zayıflama yaratır. Bu yüzden yüksek hızlı ve RF kartlarda düşük Dk ve düşük Df'li özel laminatlar, örneğin hidrokarbon veya PTFE esaslı malzemeler tercih edilir.

### Sahne 5 · Kalınlık Bütçesi ve Tolerans (ch02-s5 · 00:48)

Stackup tablosu bir malzeme listesi değil, sıkı bir muhasebe defteridir. Standart kart kalınlığı bir virgül altı milimetre, toleransı çoğu üreticide yüzde on kadardır. Toplam kalınlığa bakır katmanları, core, prepreg tabakaları ve iki yüzdeki lehim maskesi katkı koyar; örneğin dört katmanlı bir tasarımda dört ons bakır, iki prepreg, bir core ve maske toplandığında hedefe oturmalıdır. Üreticiye verilen stackup dosyasında her katmanın malzemesi, kalınlığı, Dk değeri ve bakır ağırlığı açıkça yazılır. Kontrollü empedans isteniyorsa tolerans yüzde on, bazen yüzde beşe kadar sıkılaşır. Pres sırasında reçine akışı bakır kalınlığını ve dielektrik mesafeyi değiştirebilir; bu yüzden üreticinin geri bildirimi stackup onayı alınmadan üretim başlamaz.

### Mini Test — Bölüm 02

**S1. Dört katmanlı bir PCB’de tipik Sinyal–Toprak–Güç–Sinyal yığınının en önemli avantajı nedir?**

- A) Dış katmanlardaki izlerin altında kesintisiz bir toprak referans düzlemi bulunması ve dönüş akımlarının öngörülebilir olması
- B) Kartın üretim maliyetinin iki katmanlı karta göre düşmesi
- C) Bakır kalınlığının otomatik olarak iki katına çıkması
- D) Lehim maskesine hiç ihtiyaç kalmaması

*Doğru cevap: A — İç toprak düzlemi, üst sinyal izleri için kesintisiz bir dönüş yolu ve kontrollü empedans sağlar; bu da sinyal bütünlüğünü ve EMC performansını belirgin şekilde iyileştirir.*

**S2. Dielektriğin Dk (bağıl dielektrik sabiti) değeri artarsa aşağıdakilerden hangisi gerçekleşir?**

- A) Aynı geometride empedans artar, yayılma gecikmesi azalır.
- B) Aynı geometride empedans düşer, yayılma gecikmesi artar.
- C) Empedans değişmez, yalnızca iletkenlik artar.
- D) Df sıfıra düşer.

*Doğru cevap: B — Z₀ ≈ (iletim hattı geometrisi)/√εr olduğundan Dk artınca empedans düşer; yayılma hızı c/√εr azalır, yani gecikme √εr ile artar.*

---

## Bölüm 03 — Empedans Kontrollü Yollar

*EMPEDANS · 5 sahne · 04:26 · Laboratuvar: impedance*

Mikroşeritten stripline’a, 50 Ω’dan 90 ve 100 Ω diferansiyel çiftlere: bakır izin karakteristik empedansını gerçek formüllerle hesaplamak.

### Sahne 1 · Empedans: Z₀ = √(L/C) (ch03-s1 · 00:47)

Yüksek hızlı bir sinyal için PCB izi artık eş merkezli bir direnç değil, dağıtılmış bir iletim hattıdır. İzin her milimetresi küçük bir seri endüktans ve toprağa karşı küçük bir paralel kapasitans taşır. Bir elektromanyetik dalga bu merdiven boyunca ilerlerken gördüğü gerilim-akım oranına karakteristik empedans denir ve kayıpsız hatta Z₀ eşittir karekök L bölü C. Burada L ve C birim uzunluk başına endüktans ve kapasitanstır. İz genişliği artarsa kapasitans büyür, empedans düşer; iz alttaki düzlemden uzaklaşırsa kapasitans küçülür, empedans yükselir. Sinyal kenarı hattın uzunluğuna göre kısaldıkça bu dağıtılmış model zorunlu hâle gelir. Kayıplı hatlarda bu ifadeye direnç ve iletkenlik terimleri de katılır, ama sezgi aynı kalır.

### Sahne 2 · Mikroşerit: Hava ve FR-4 Arasında (ch03-s2 · 00:54)

Mikroşerit, dış katmandaki bir izin altındaki tek referans düzlemiyle oluşturduğu en yaygın iletim hattıdır. Elektrik alanının bir kısmı havada, bir kısmı FR-4 içinde ilerler; bu yüzden sinyal havada uçan kısımla dielektrikteki kısmın ağırlıklı ortalaması olan efektif dielektrik sabitini görür. Geometriyi üç sayı belirler: iz genişliği, dielektrik kalınlığı ve bakır kalınlığı. Endüstri standardı yaklaşımda elli ohm için iz genişliği, kalınlık ve dielektrik sabitiyle logaritmik bir ilişkiyle hesaplanır: seksen yedi bölü karekök epsilon r artı bir virgül kırk bir, çarpı beş virgül doksan sekiz çarpı dielektrik kalınlığı bölü sıfır virgül sekiz çarpı iz genişliği artı bakır kalınlığının doğal logaritması. Dört katmanlı bir kartta sıfır virgül iki milimetre dielektrik üzerinde elli ohm için iz yaklaşık sıfır virgül otuz üç milimetredir.

### Sahne 3 · Stripline: İki Düzlem Arasında (ch03-s3 · 00:56)

Stripline, bir iç sinyal katmanının iki referans düzleminin arasına gömülmesiyle oluşur. Elektrik alanı tamamen homojen dielektrik içinde kalır; bu yüzden efektif dielektrik sabiti doğrudan malzemenin kendisidir ve dış ortamdan bağımsızdır. İyi tarafı: mükemmel ekranlama, düşük yayılan emisyon ve öngörülebilir empedans. Bedeli: sinyalin daha yavaş ilerlemesi ve aynı empedans için daha dar iz genişliği. Endüstri yaklaşımında elli ohm stripline için genişlik, iki düzlem arasındaki toplam mesafeye göre altmış bölü karekök epsilon r çarpı dört çarpı toplam mesafe bölü sıfır virgül altmış yedi pi çarpı sıfır virgül sekiz çarpı iz genişliği artı bakır kalınlığının logaritmasıyla bulunur. Sıfır virgül otuz altı milimetre düzlem aralığında elli ohm için genişlik yalnızca sıfır virgül on bir milimetre civarındadır. Mikroşerit dış dünyaya açıktır, stripline ise zırhlı bir tünel gibidir.

### Sahne 4 · Diferansiyel Çift: 90 ve 100 Ω (ch03-s4 · 00:58)

Diferansiyel sinyal, aynı genlikte ve zıt yönde iki izden oluşur. Alıcı yalnızca iki iz arasındaki farka baktığı için ortak mod gürültü büyük ölçüde reddedilir. Bu çiftin empedansı tek izin empedansından farklıdır: izler birbirine yaklaştıkça aralarındaki kuplaj artar ve diferansiyel empedans düşer. Kenardan kenara kuplajlı mikroşerit çiftler için yaygın yaklaşım, Z diferansiyel eşittir iki çarpı Z sıfır çarpı bir eksi sıfır virgül kırk sekiz çarpı e üzeri eksi sıfır virgül doksan altı çarpı boşluk bölü dielektrik kalınlığı. Burada boşluk, iki iz arasındaki mesafedir. Sıfır virgül iki milimetre dielektrik üzerinde sıfır virgül yirmi beş milimetre genişlikte ve sıfır virgül on beş milimetre aralıkta diferansiyel empedans yaklaşık doksan ohm olur. USB için doksan ohm, Ethernet ve LVDS için yüz ohm, PCIe Express için seksen beş ohm hedeflenir.

### Sahne 5 · Empedans Ölçümü ve Tolerans (ch03-s5 · 00:52)

Hesapladığınız empedans, üreticinin preslediği bakırın gerçek geometrisine bağlıdır. Bu yüzden kontrollü empedans istenen kartlarda panelin kenarına test kuplonu, yani coupon yerleştirilir. Kuplon, üretimle aynı stackup ve yönlendirme kurallarıyla çizilmiş kısa iletim hatlarından oluşur. Üretici, kartlarla birlikte kuplonu da üretir ve TDR cihazıyla hattın empedansını ölçer. TDR, hatta gönderdiği hızlı bir basamak darbesinin yansımasını izleyerek empedans profilini çizer; yansıma varsa empedansın değiştiği noktayı gösterir. Tipik kabul yüzde on toleranstır; yüksek hızlı arayüzlerde bu yüzde beşe iner. Ölçüm sonucu geçmezse üretici prepreg kalınlığını, iz genişliğini veya Dk değerini düzeltip yeni bir lot üretir. Böylece tasarım ile üretim arasındaki sözleşme ölçülebilir bir belgeye dönüşür.

### Mini Test — Bölüm 03

**S1. Sıfır virgül 2 mm dielektrik kalınlığı, 35 µm bakır ve εr = 4,3 için IPC yaklaşımıyla 50 Ω mikroşerit iz genişliği yaklaşık kaçtır?**

- A) 0,15 mm
- B) 0,33 mm
- C) 0,64 mm
- D) 2,8 mm

*Doğru cevap: B — Z₀ = 87/√(εr+1,41)·ln(5,98h/(0,8w+t)) formülünde w ≈ 0,335 mm için 50 Ω elde edilir. 0,64 mm 0,36 mm dielektrikte, 2,8 mm ise 1,5 mm dielektrikte 50 Ω verir.*

**S2. Diferansiyel çiftte iki iz birbirine yaklaştırıldığında (s azaldığında) diferansiyel empedans nasıl değişir?**

- A) Artar, çünkü izler arasındaki endüktans büyür.
- B) Azalır, çünkü izler arasındaki elektromanyetik kuplaj artar.
- C) Değişmez; diferansiyel empedans yalnızca dielektrik sabitine bağlıdır.
- D) Sıfıra düşer ve çift kısa devre olur.

*Doğru cevap: B — Yakınlaşan izler arasındaki kuplaj öz ve karşılıklı kapasitansı/endüktansı değiştirir; Zdiff = 2Z₀(1 − 0,48e^(−0,96s/h)) ilişkisinde s azalınca üstel terim büyür ve Zdiff düşer.*

---

## Bölüm 04 — Dönüş Yolları ve Toprak

*DÖNÜŞ YOLU · 4 sahne · 03:03 · Laboratuvar: returnpath*

Akım daima bir çevrim kapatır: sinyal nereden giderse, dönüşü de oradan gelmek zorundadır. Ve yüksek frekansta dönüş, en kısa yolu değil en küçük endüktansı seçer.

### Sahne 1 · Akım Nereden Döner? (ch04-s1 · 00:45)

Bir izi incelerken çoğu kişi yalnızca sinyalin gittiği yolu görür; oysa akım her zaman bir çevrim kapatır. Sürücüden çıkan akım yüke ulaşır ve kaynağa geri dönmek zorundadır. Alçak frekansta dönüş akımı en düşük dirençli yolu seçer; bu yüzden toprak düzleminde dağılarak ilerler. Yüksek frekansta ise en düşük endüktanslı yol kazanır ve dönüş akımı doğrudan sinyal izinin altındaki referans düzleminde, izin hemen altından akar. Çünkü bu yol en küçük çevrim alanını oluşturur; alan küçüldükçe endüktans ve yayılan gürültü azalır. Tasarımcının işi, sinyal izinin altında kesintisiz bir referans düzlemi tutmaktır. Bu ilkeyi anlamak, dönüş yolu tasarımının neden empedans kadar önemli olduğunu açıklar.

### Sahne 2 · Split Plane: Yarığı Geçmek (ch04-s2 · 00:42)

Toprak düzlemini ikiye bölen bir yarık, dijital ve analog bölgeleri ayırmak için masum görünür; ama o yarığın üzerinden geçen her hızlı sinyal için tuzaktır. Dönüş akımı izin altından devam edemez, yarığın ucuna kadar gidip etrafını dolaşmak zorunda kalır. Çevrim alanı bir anda büyür; endüktans artar, sinyal kenarları bozulur ve yarık kenarları bir anten gibi ışıma yapmaya başlar. Ayrıca iki düzlem arasındaki potansiyel farkı da gürültüyü bir bölgeden diğerine taşır. Çözüm, hızlı sinyali yarığın üzerinden geçirmemek ya da dönüş yolunu hemen yakınında bir köprü kondansatörü veya dikiş via'larıyla kapatmaktır. Toprak düzlemi bölünebilir; ama altından geçen dönüş yolu asla bölünmemelidir.

### Sahne 3 · Via Geçişi ve Dönüş Via’sı (ch04-s3 · 00:50)

Sinyal bir viasıyla üst katmandan alt katmana indiğinde, dönüş akımı da referans düzleminden diğerine geçmek zorundadır. Eğer iki düzlem aynı nete aitse, sinyal viasının hemen yanına yerleştirilen bir dönüş viası bu geçişi kolaylaştırır. Aksi hâlde akım en yakın bağlantı noktasına, örneğin bir decoupling kondansatörüne veya kartın ucundaki bir bağlantıya kadar dolaşır; aradaki mesafe çevrim alanını ve endüktansı büyütür. yüksek hızlı diferansiyel çiftlerde her sinyal viasının yanına toprak viası koymak standart bir alışkanlıktır. Katman geçişi aynı zamanda empedans süreksizliği yaratır: via'nın padleri ve anti-pad boşluğu kapasitans ve endüktans ekler. Bu yüzden yüksek hızda via sayısı minimumda tutulur ve dönüş yolu asla yalnız bırakılmaz.

### Sahne 4 · Ground Loop ve Yıldız Toprak Efsanesi (ch04-s4 · 00:46)

İki cihaz veya iki bölüm arasında birden fazla toprak yolu varsa, aralarında bir çevrim oluşur. Bu çevrimden geçen değişken manyetik akı, Faraday yasasıyla bir gürültü gerilimi endükler; buna ground loop denir. Ses sistemlerindeki uğultu, sensör ölçümlerindeki kayma çoğu zaman bu çevrimden gelir. Eski alışkanlık her alt sistemi yıldız noktasında birleştirmekti; ancak yüksek frekansta ince bir yıldız teli yüksek endüktans demektir. Modern PCB'de doğru cevap çoğu zaman kesintisiz, düşük endüktanslı bir toprak düzlemidir. Düzlem üzerinde akım kendi en küçük çevrim yolunu bulur; hassas analog ve gürültülü dijital bölümleri ise tek noktada bağlamak yerine yerleşimle ve dönüş yollarını ayırarak yönetmek gerekir.

### Mini Test — Bölüm 04

**S1. Yüksek frekanslı bir sinyal izinin dönüş akımı neden doğrudan izin altındaki referans düzleminden akar?**

- A) Toprak düzleminin direnci her yerde sıfır olduğu için
- B) Bu yolun en küçük çevrim alanını, dolayısıyla en düşük endüktansı oluşturması nedeniyle
- C) Dönüş akımı yalnızca sinyal izinin içinden geçebildiği için
- D) Yüksek frekansta akım toprak düzlemine hiç girmez

*Doğru cevap: B — Yüksek frekansta endüktif empedans direncin önüne geçer. Akım, izin hemen altından dönerek en küçük akı çevrimini seçer; bu da en düşük endüktansı verir.*

**S2. Toprak düzlemindeki bir yarığın (split) üzerinden hızlı bir sinyal geçirilirse ne olur?**

- A) Dönüş akımı yarığın etrafını dolaşmak zorunda kalır; çevrim alanı, endüktans ve yayılan emisyon artar.
- B) Sinyal yarıkta otomatik olarak yansır ve hiçbir gürültü oluşmaz.
- C) Yarık yalnızca DC akımı etkiler, yüksek hızlı sinyali etkilemez.
- D) İz empedansı tam olarak 50 Ω’da sabit kalır.

*Doğru cevap: A — Kesintisiz dönüş yolu kalmadığında akım yarığın ucuna gidip dolaşır. Büyüyen çevrim alanı endüktansı ve EMI’yi artırır, kenarları bozar.*

---

## Bölüm 05 — Güç Bütünlüğü

*GÜÇ BÜTÜNLÜĞÜ · 4 sahne · 03:19 · Laboratuvar: pdn*

Voltaj regülatöründen yonganın çekirdeğine kadar gücün temiz kalması: PDN, decoupling ve hedef empedans.

### Sahne 1 · PDN: Güç Bir İletim Hattıdır (ch05-s1 · 00:49)

Güç dağıtım ağı, kısaca PDN, voltaj regülatöründen başlayıp düzlemler, viaslar, decoupling kondansatörleri ve yonga pedlerinden geçerek yükün çekirdeğine ulaşan tüm güç yoludur. Çoğu kişi bu yolu ideal bir tel sanır; oysa hızlı yük değişimleri karşısında her parçanın direnci, endüktansı ve kapasitansı vardır. Yonga bir anda akım çektiğinde, regülatörün cevabı gecikir; bu boşluğu yakındaki kondansatörler ve düzlem kapasitansı doldurur. PDN tasarımının amacı, yongayı gören empedansı tüm ilgili frekans aralığında hedef empedansın altında tutmaktır. Bunun için güç düzlemini kesintisiz tutmak, viasları kısa ve çok sayıda yapmak, kondansatörleri yonganın hemen yanına yerleştirmek gerekir. Kısacası PDN, yongaya enerji taşıyan pasif bir devre olarak tasarlanmalıdır.

### Sahne 2 · Decoupling: Kapasitörün Frekans Dansı (ch05-s2 · 00:53)

Bir decoupling kondansatörü gerçekte üç elemanın seri devresidir: kapasitans C, eşdeğer seri direnç ESR ve eşdeğer seri endüktans ESL. Empedansı, frekans düştükçe kapasitif davranışla azalır, sonra rezonans frekansında yalnızca ESR'ye iner ve üzerinde endüktif olarak yükselir. Rezonans frekansı, yani SRF, iki pi karekök L C'nin tersidir. Sıfır virgül beş nanohenry ESL'li yüz nanofaradlık bir kondansatör yaklaşık yirmi iki megahertzde rezonansa gelir; on mikrofaradlık bir kondansatör ise bir buçuk megahertz civarında. Bu yüzden farklı değerlerde kondansatörler paralel kullanılır. Ancak yüksek frekansta kondansatörü devreye bağlayan via'lar ve bakır pedler de endüktans ekler; doğru yerleşim, değer seçiminden çoğu zaman daha önemlidir.

### Sahne 3 · Ferrit, LDO ve Güç Ağacı (ch05-s3 · 00:46)

Güç ağacı, ana giriş geriliminden yongaların ihtiyaç duyduğu düşük gerilimlere inen hiyerarşik bir dağıtım şemasıdır. Örneğin on iki voltluk giriş önce beş volta, sonra üç virgül üç volta, ardından bir volt civarındaki çekirdek gerilimine düşer. Ana düşüşler anahtarlamalı regülatörlerle verimli biçimde yapılır; hassas analog ve saat devreleri içinse gürültüyü susturan düşük damlalı doğrusal regülatörler, yani LDO'lar tercih edilir. Anahtarlama gürültüsünü bir hattan diğerine geçirmemek için ferrit boncuklar ve RC ya da LC filtreler kullanılır. Ferrit boncuk, yüksek frekansta endüktif empedansı yükselen kayıplı bir malzemedir; DC direnci düşük olduğu için güç kaybı azdır, ancak yüksek frekans gürültüsünü ısıya çevirir.

### Sahne 4 · Hedef Empedans ve Gerilim Dalgalanması (ch05-s4 · 00:52)

PDN tasarımının sayısal hedefi tek bir formülden çıkar: hedef empedans, izin verilen gerilim dalgalanması bölü anlık akım değişimidir. Örneğin bir voltluk çekirdek geriliminde yüzde beş dalgalanmaya, yani elli milivolta izin veriliyorsa ve yonga on amperlik bir basamak çekiyorsa hedef empedans beş miliohm eder. Bu, bir kondansatörün tek başına başaramayacağı kadar düşük bir değerdir; çünkü yüz nanofaradlık bir kondansatör on amperde elli milivoltluk payı yalnızca yarım nanosaniyede tüketir. Bu yüzden PDN katmanlı bir iş bölümüdür: nanosaniyelerde yonga üstü kapasitans ve yakın seramik kondansatörler, mikrosaniyelerde toplu kondansatörler, daha uzun sürelerde ise regülatör devreye girer. Her frekans bandında farklı bir bileşen sahne alır; tasarım bu bayrak yarışını planlamaktır.

### Mini Test — Bölüm 05

**S1. 1,0 V çekirdek gerilimi, %5 dalgalanma izni (50 mV) ve 10 A anlık akım basamağı için hedef PDN empedansı kaçtır?**

- A) 0,5 mΩ
- B) 5 mΩ
- C) 50 mΩ
- D) 500 mΩ

*Doğru cevap: B — Z_hedef = ΔV/ΔI = 50 mV / 10 A = 5 mΩ. Kondansatör, düzlem ve via endüktansları bu eşiğin altında kalacak şekilde tasarlanmalıdır.*

**S2. Bir decoupling kondansatörünün kendi kendine rezonans frekansı (SRF) altında ve üstünde nasıl davrandığı hangi seçenekte doğrudur?**

- A) SRF altında endüktif, üstünde kapasitif davranır.
- B) SRF altında kapasitif, üstünde endüktif davranır; SRF’de empedansı ESR’ye yaklaşır.
- C) Her frekansta yalnızca direnç gibi davranır.
- D) SRF yalnızca ESR değerine bağlıdır.

*Doğru cevap: B — Z = ESR + j(ωL − 1/ωC) ifadesinde düşük frekansta −1/ωC baskındır (kapasitif), yüksek frekansta ωL baskın (endüktif); ω = 1/√(LC) anında reaktif kısımlar birbirini götürür.*

---

## Bölüm 06 — Diferansiyel Çiftler ve Yüksek Hız

*YÜKSEK HIZ · 5 sahne · 03:55*

Uzunluk eşlemeden via stub’a, sonlandırmadan göz diyagramına: gigabitlerin fiziksel sınırlarını yönetmek.

### Sahne 1 · Diferansiyel Mod ve Ortak Mod (ch06-s1 · 00:50)

Bir diferansiyel çiftte iki izden eşit genlikte ve zıt yönde gerilimler gider: bir iz artarken diğeri azalır. Alıcı, iki hattın farkına bakar; böylece her iki hatta da aynı yönde binen gürültü, yani ortak mod bileşeni, çıkarma işlemiyle büyük ölçüde yok olur. Diferansiyel sinyalin karakteristik empedansı Z diferansiyel, hat çiftinin uçları arasından görülen empedanstır; her izin toprağa karşı empedansı ise tek uçlu değerdir. İki iz arasındaki kuplaj, diferansiyel ve ortak modun farklı empedanslarla ilerlemesine neden olur. Mükemmel simetride bu modlar birbirine karışmaz. Ancak uzunluk farkı, farklı via sayısı veya asimetrik referans düzlemi bu dengeyi bozar ve diferansiyel enerjinin bir kısmı ortak moda dönüşerek yayılan emisyonu artırır.

### Sahne 2 · Uzunluk Eşleme ve Skew (ch06-s2 · 00:46)

Diferansiyel çiftin iki izi aynı anda varıp aynı anda dönmelidir. FR-4 üzerinde bir mikroşerit izde sinyal yaklaşık altı pik saniye bölü milimetre, striplinede ise yaklaşık yedi pik saniye bölü milimetre hızla ilerler. Dolayısıyla beş milimetrelik bir uzunluk farkı otuz ile otuz beş pik saniyelik bir zaman kayması, yani skew yaratır. Bu kayma çiftin dengesini bozar, ortak moda dönüşür ve göz diyagramını daraltır. Tasarımcı kısa izi, uzun izle aynı yola gelene kadar kıvrımlar, yani meander veya trombone desenleriyle uzatır. Ancak kıvrımlar arasındaki boşluk yeterince geniş olmalıdır; aksi hâlde iz kendi kendisiyle kuplaja girip gecikmeyi değiştirir. Eşleme yalnızca çift içinde değil, çok hatlı arayüzlerde hatlar arasında da yapılır.

### Sahne 3 · Via Stub ve Geri Yansıma (ch06-s3 · 00:44)

Yüksek hızlı bir sinyal, standart bir geçiş viasıyla iç katmandan dış katmana çıktığında via'nın kullanılmayan alt kısmı açık uçlu bir iletim hattı gibi davranır. Bu artık parçaya via stub denir. Stub, sinyalin bir kısmını geri yansıtır; belli frekanslarda çeyrek dalga rezonatörü gibi davranarak aktarım eğrisinde derin çentikler oluşturur ve yüksek hızlı bağlantıyı bozar. Çözümlerden biri kontrollü derinlikte matkapla stub'ı geri delmek, yani back-drilling yapmaktır. Diğer yol ise yalnızca gerekli katmanlar arasında açılan mikro via'lar ya da gömülü via'larla HDI yapısı kullanmaktır. Sinyal hızı arttıkça via sayısı ve via tipi, iz yönlendirmesi kadar kritik bir tasarım kararı hâline gelir.

### Sahne 4 · Sonlandırma: Yansımayı Söndürmek (ch06-s4 · 00:48)

Bir iletim hattının ucundaki yük, hattın karakteristik empedansına eşit değilse, gelen dalganın bir kısmı geri yansır. Yansıma katsayısı, yük eksi hat empedansı bölü yük artı hat empedansıdır; uç açıksa artı bir, kısa devreyse eksi bir olur. Yansıyan dalga kaynağa dönüp tekrar yansıyarak bir sıçrama, halka ve gürültü treni başlatır. Bunu önlemenin üç yaygın yolu vardır: kaynakta seri sonlandırma direnci, hattın ucunda paralel veya Thevenin sonlandırma ve AC kuplaj kondansatörüyle birlikte kullanılan uç sonlandırma. Seri direnç, sürücünün çıkış empedansı ile toplamı hat empedansına eşit olacak şekilde seçilir ve ilk yansımayı kaynakta emer. Uç sonlandırma ise hattın her iki ucunda yansıma olmamasını sağlar, ancak sürekli güç tüketir.

### Sahne 5 · Göz Diyagramı ve Jitter (ch06-s5 · 00:47)

Yüksek hızlı bir seri bağlantının sağlığını tek bir dalga formundan okumak zordur; bunun için osiloskopta ardı ardına gelen sembolleri birim aralık boyunca üst üste bindiririz. Ortaya çıkan şekle göz diyagramı denir: ortadaki açıklık göz yüksekliği ve göz genişliği olarak ölçülür. Göz ne kadar açıksa alıcının biti doğru örnekleme payı o kadar büyüktür. Gürültü gözü dikeyde kapatır, zamanlama belirsizliği ise yani jitter yatayda daraltır. Jitter rastgele ve deterministik bileşenlerden oluşur; kablolama ve kodlama kaynaklı deterministik kısım veri desenine bağlıdır. Göz maskesi, standartların belirlediği yasak bölgedir; temiz bir sinyal bu maskeye değmeden geçmelidir. Maske testi, göz açıklığının yanında zamanlama payının da yeterli olduğunu gösterir.

### Mini Test — Bölüm 06

**S1. FR-4 üzerindeki bir mikroşerit izde (εeff ≈ 3,22) yayılma gecikmesi yaklaşık kaç ps/mm’dir?**

- A) 2,1 ps/mm
- B) 6,0 ps/mm
- C) 12,5 ps/mm
- D) 25 ps/mm

*Doğru cevap: B — t_pd = √εeff / c = 3,3356·√εeff ps/mm ≈ 3,3356 × 1,795 ≈ 5,99 ps/mm. Striplinede εr = 4,3 için bu değer ≈ 6,9 ps/mm olur.*

**S2. Yüksek hızlı bir via’da “stub” sorununun etkisi ve çözümü hangi seçenekte doğru verilmiştir?**

- A) Stub, sinyali güçlendirir; çözüm via’yı büyütmektir.
- B) Via’nın kullanılmayan kısmı açık uçlu hat gibi davranıp yansıma ve rezonans yaratır; back-drilling veya mikro via ile kısaltılır.
- C) Stub yalnızca DC direnci artırır; yüksek frekansta etkisi yoktur.
- D) Stub sorunu yalnızca tek katmanlı kartlarda görülür.

*Doğru cevap: B — Kullanılmayan via gövdesi açık uçlu bir iletim hattı oluşturur; çeyrek dalga rezonanslarında aktarımda çentikler yaratır. Back-drilling veya yalnızca gerekli katmanı bağlayan mikro via’lar çözümdür.*

---

## Bölüm 07 — Yerleşim ve Yönlendirme

*YERLEŞİM · 4 sahne · 03:24*

İyi bir kart, yönlendirmeyle kurtarılmaz: iyi yerleşimle kazanılır. Bileşenleri doğru yere koymak, yolların yarısını kendiliğinden çözer.

### Sahne 1 · Yerleşim: Önce Yer, Sonra Yol (ch07-s1 · 00:55)

PCB tasarımında en çok zaman kaybettiren hata, bileşenleri rastgele koyup yolları sonra düzeltmeye çalışmaktır. İyi yerleşim, kartın mekanik sınırlarından ve konnektörlerden başlar: konnektörler kenarda olmalı, montaj delikleri ve anten bölgeleri boş bırakılmalıdır. Ardından güç girişi ve regülatörler, besledikleri yüklerin yakınına yerleştirilir. Mikrodenetleyici veya FPGA gibi merkezî yongaların decoupling kondansatörleri, ilgili güç pinlerinin hemen yanına konur; kristal osilatör ise saat pinlerine mümkün olduğunca yakın durur. Analog ve dijital bölgeler ayrılır, yüksek hızlı arayüzler kendi konnektöründen yongaya en kısa yoldan bağlanacak şekilde hizalanır. Yerleşim bittiğinde bağlantı çizgileri, yani ratsnest, ne kadar kısaldıysa tasarım o kadar rahatlar. İyi bir yerleşimde yönlendirme, çoğu zaman kısa ve doğal bir tamamlama gibi görünür.

### Sahne 2 · Katman Ataması ve Yönlendirme (ch07-s2 · 00:48)

Katman ataması, hangi sinyalin hangi katmanda ve hangi yönde koşacağına karar vermektir. Yaygın alışkanlık üst katmanda yatay, alt katmanda dikey ağırlıklı yönlendirme yapmaktır; böylece geçişler azalır ve kanallar tıkanmaz. Yönlendirme sırası önemlidir: önce güç hatları ve saat sinyalleri, sonra diferansiyel çiftler ve yüksek hızlı veri yolları, en son ise yavaş kontrol hatları çizilir. Diferansiyel çiftler birlikte ve simetrik yürütülür, referans düzlemleri değiştirilmez. İzler kırk beş derece köşelerle döner; doksan derece dönüşler keskin köşelerde gereksiz kapasitans ve üretim sorunları yaratır. Yönlendirme tamamlandığında kalan bakır alanlar toprak düzlemine bağlanır ve dikiş via'larıyla birleştirilir; böylece dönüş yolları her yerde hazır olur.

### Sahne 3 · Net Sınıfları ve Tasarım Kuralları (ch07-s3 · 00:50)

Her iz aynı genişlikte ve aynı boşlukta olmak zorunda değildir; ama her izin kurallara uyması gerekir. Tasarım yazılımında netler sınıflara ayrılır: güç hatları geniş bakır ve büyük via'larla, yüksek hızlı tek uçlu hatlar elli ohm kuralıyla, diferansiyel çiftler ise hedef empedans, eşleme ve aralık kurallarıyla yönetilir. Kural motoru, iz genişliği, bakırdan bakıra boşluk, bakırdan deliğe boşluk, via çapı ve pad boyutu gibi sınırları her net için ayrı uygular. Bu kurallar üreticinin yetenek dosyasından, yani tasarımın minimum çizgi ve boşluk değerlerinden türetilir. Kural seti baştan doğru tanımlanırsa, yönlendirme sırasında yapılan her hamle anında denetlenir; sonradan gelen sürpriz DRC hatalarının önü kapanır. Kısacası iyi kurallar, tasarımı baştan disipline eder.

### Sahne 4 · Uzunluk Ayarı ve Eşleme (ch07-s4 · 00:50)

Bazı arayüzlerde bitler aynı saatle örneklenir; bu yüzden veri hatlarının ve saat hattının birbirine kıyasla belirli bir gecikme penceresinde kalması gerekir. DDR bellek veri yolları, paralel veri yolları ve bazı kamera arayüzleri bunun tipik örnekleridir. Tasarımcı, hedef uzunluğu hesaplar ve kısa kalan izleri meander, yani yılan desenleriyle uzatır. Uzunluk farkı doğrudan zaman farkına çevrilir: bakır üzerinde her milimetre yaklaşık altı ile yedi pik saniye demektir. Bu yüzden on milimetrelik fark altmış pik saniyelik bir setup veya hold marjı kaybı yaratabilir. Ayarda dikkat edilmesi gereken nokta, meander kıvrımlarının birbirinden yeterince ayrık olması ve dönüş yolu için altlarında kesintisiz bir referans düzlemi bulunmasıdır. Uzunluk sayacı ve skew raporu, bu işin son kontrolüdür.

### Mini Test — Bölüm 07

**S1. Yerleşimde bir mikrodenetleyicinin decoupling kondansatörleri için en doğru konum nerededir?**

- A) Kartın başka bir köşesinde, güç girişinin yanında
- B) İlgili güç ve toprak pinlerinin mümkün olduğunca yakınında, kısa ve geniş bağlantılarla
- C) Yalnızca alt katmanda, herhangi bir yerde
- D) Konnektörün hemen üzerinde

*Doğru cevap: B — Decoupling kondansatörü, akım döngüsü endüktansını küçültmek için yonganın güç/toprak pinlerine mümkün olduğunca yakın yerleştirilir; aksi hâlde ESL ve iz endüktansı etkinliği azaltır.*

**S2. Yönlendirmede neden 45° köşeler tercih edilir?**

- A) 90° köşelerden daha kısa yol sağladıkları için
- B) 90° keskin köşelerin gereksiz kapasitans, empedans süreksizliği ve üretim sorunları yaratmasını önlemek için
- C) Bakır tüketimini yarıya indirdiği için
- D) Yalnızca estetik görünüm için

*Doğru cevap: B — 45° dönüşler 90° köşelere göre daha düzgün akım dağılımı ve daha az parazitik etki sağlar; ayrıca üreticinin asit tuzağı (acid trap) riskini azaltır.*

---

## Bölüm 08 — Isı ve Güç Elektroniği Yerleşimi

*ISI & GÜÇ · 4 sahne · 03:17*

Kayıp her watt ısıya döner. Termal dirençten creepage’e, snubber’dan termal via’ya: güç elektroniğinin fiziksel disiplini.

### Sahne 1 · Isı Nereye Gider? Termal Direnç (ch08-s1 · 00:47)

Her elektronik bileşen, üzerinden geçen akımın ve gerilim düşümünün çarpımı kadar ısı üretir. Bu ısı, yonganın birleşim noktasından başlayıp kılıf, lehim, PCB ve çevre havasına doğru bir sıcaklık farkı yaratarak akar. Isı akışına gösterilen dirence termal direnç denir ve elektrikteki Ohm yasasına benzer: sıcaklık farkı, güç çarpı termal dirençtir. Bir paket veri sayfasında birleşimden ortama termal direnç, yani teta j a, Kelvin bölü watt cinsinden verilir. Ortam sıcaklığı elli derece ve kayıp güç iki watt ise teta j a yirmi beş Kelvin bölü watt olan bir yonganın birleşim sıcaklığı yüz dereceye çıkar. Tasarımcı bu zinciri kısaltmak için bakır alan, termal via ve soğutucu kullanır.

### Sahne 2 · Bakır Alan ve Termal Via’lar (ch08-s2 · 00:49)

PCB'nin kendisi bir soğutucudur; yeter ki bakırı doğru kullanın. Bir yonganın altındaki geniş bakır alan, ısıyı çevreye yayan bir kanatçık gibi çalışır. Ancak üst katmandaki ısıyı alt katmanlara ve toprak düzlemine taşımak için termal via dizileri gerekir. Bir via'nın ısı direnci, bakır cidarının kesit alanına ve via uzunluğuna bağlıdır; uzunluk bölü iletkenlik çarpı alan formülüyle hesaplanır. Örneğin 0,3 milimetre delik çapı, 25 mikron bakır kaplama ve 1,6 milimetre kalınlıkta tek bir via yaklaşık yüz yetmiş altı Kelvin bölü watt direnç gösterir; dokuz via paralel bağlandığında bu değer yirmi Kelvin bölü watt civarına iner. Termal via'lar elektriksel via'lardan farklı olarak genellikle lehim emmeyi önlemek için tentelenir veya dolgulanır.

### Sahne 3 · Creepage, Clearance ve İzolasyon (ch08-s3 · 00:50)

Yüksek gerilim taşıyan bir kartta iki iletken arasındaki mesafe, yalnızca kıvılcım atlamaması için değil, yüzeyde zamanla oluşan iz iletkenliği için de önemlidir. Hava üzerinden en kısa mesafeye clearance, yani açıklık denir; yalıtkan yüzeyi boyunca ölçülen en kısa yola ise creepage, yani sıvama yolu denir. Creepage genellikle clearance'tan büyüktür; çünkü toz, nem ve parmak izi yüzeyde iletken bir yol oluşturabilir. Gerekli mesafeler çalışma gerilimine, kirlilik derecesine, malzeme grubuna ve temel ya da takviyeli izolasyon ayrımına göre standart tablolardan okunur. Örneğin şebeke gerilimli bir bölgede iki taraf arasına yalıtım için kart üzerinde hava yarığı açmak, creepage yolunu uzatmanın etkili bir yoludur. İzolasyon bariyeri tasarımı, güvenlik sertifikasyonunun ilk kapısıdır.

### Sahne 4 · Snubber ve Anahtarlama Ringingi (ch08-s4 · 00:51)

Bir MOSFET veya IGBT her açılıp kapandığında, devredeki parazitik endüktans ile anahtarın çıkış kapasitansı arasında yüksek frekanslı bir salınım başlar. Anahtarlama düğümündeki gerilim sıçraması, endüktans çarpı akım değişim hızı kadar bir aşırı gerilim yaratır; buna ringing denir. Ringing hem EMI üretir hem de anahtarı ve sürücüyü yorar. En yaygın çözüm, anahtarın iki ucu arasına yerleştirilen RC snubber'dır: direnç salınımın enerjisini söndürür, kondansatör ise gerilim yükselme hızını sınırlar. Değerler devre parazitikleri ölçülerek belirlenir; yanlış seçilen snubber kayıp gücü artırır. Ayrıca geçiş kapısı direnci anahtarlama hızını yavaşlatır, kelvin kaynak bağlantısı ise sürücü döngüsünü güç döngüsünden ayırır. İyi bir güç layout'u, ısıyı ve gürültüyü aynı anda yönetir.

### Mini Test — Bölüm 08

**S1. Ortam sıcaklığı 50 °C, kayıp güç 2 W ve birleşimden ortama termal direnç 25 K/W ise birleşim sıcaklığı kaç °C olur?**

- A) 75 °C
- B) 100 °C
- C) 125 °C
- D) 150 °C

*Doğru cevap: B — T_j = T_a + P·θ_ja = 50 + 2 × 25 = 100 °C. Tasarımda birleşim sıcaklığı, veri sayfasındaki üst sınırın (sıklıkla 125–150 °C) güvenli altında kalmalıdır.*

**S2. Creepage (sıvama yolu) ile clearance (açıklık) arasındaki fark hangi seçenekte doğru açıklanmıştır?**

- A) İkisi de aynı mesafedir; yalnızca farklı dillerde adlandırılır.
- B) Clearance havadaki en kısa mesafedir; creepage yalıtkan yüzeyi boyunca ölçülen en kısa yoldur ve genellikle daha büyüktür.
- C) Clearance yüzey boyuncadır; creepage havadaki mesafedir.
- D) Creepage yalnızca bakır kalınlığını ifade eder.

*Doğru cevap: B — Clearance iki iletken arasındaki hava mesafesidir; creepage yalıtkan yüzey boyunca alınan yoldur. Yüzeydeki nem ve kirlilik nedeniyle creepage çoğu zaman daha büyük seçilir.*

---

## Bölüm 09 — DFM, DFA ve Üretim Çıktıları

*ÜRETİM · 4 sahne · 03:18 · Laboratuvar: drc*

Tasarımın fabrikada hayatta kalması: üretilebilirlik kurallarından Gerber dosyalarına, BOM’dan dizgi koordinatlarına.

### Sahne 1 · DFM: Üretilebilir Tasarım (ch09-s1 · 00:50)

Bir kart bilgisayarda kusursuz görünebilir; önemli olan fabrikanın onu sorunsuz üretebilmesidir. Üretilebilir tasarım, kısaca DFM, iz genişliği ve boşlukları, via çapı ve halka genişliğini, delikler arası mesafeyi ve lehim maskesi açıklıklarını üreticinin yeteneklerine uydurmak demektir. Örneğin çok ince bir halka genişliği matkap kaymasıyla kopabilir; iki pad arasında kalan çok ince maske şeridi ise pullanıp lehim köprüsüne yol açar. Silkscreen baskısı asla açık pedlerin üzerine binmemelidir; aksi hâlde lehimsiz veya kirli birleşim oluşur. Bakır izlerin dal kısımları, yani dead copper, antenden farksızdır ve temizlenmelidir. DFM kontrolü, DRC hatalarının ötesine geçip üreticinin fiziksel kimyasını ve toleranslarını düşünmeyi gerektirir.

### Sahne 2 · DFA: Monte Edilebilirlik ve Panel (ch09-s2 · 00:51)

Bir kartın üretilmesi yeterli değildir; üzerine bileşenlerin de hızlı ve hatasız dizilmesi gerekir. Monte edilebilirlik için tasarım, kısaca DFA, dizgi makinesinin ihtiyaç duyduğu referans noktaları sağlar. Kartın en az iki köşesine global fiducial, yani optik hizalama işareti konur; ince aralıklı BGA ve QFN kılıfların yakınına ise yerel fiducial'lar eklenir. Bileşenler arasındaki boşluk, lehim pastası şablonunun uygulanabilmesi ve sıcak hava ile yeniden işlenebilmesi için yeterli olmalıdır. Kartlar tek tek üretilmez; V-score veya kırılabilir bağlantı köprüleriyle panele dizilir. Panel tasarımında kenar boşluğu, taşıma bölgeleri ve her kartta tekrar eden fiducial'lar düşünülür. Kutupsuz görünen bazı bileşenler bile polarite işaretiyle işaretlenir; dizgi hatası çoğu zaman ilk testte yakalanır.

### Sahne 3 · Gerber, ODB++ ve Üretim Dosyaları (ch09-s3 · 00:48)

Fabrika sizin çiziminizi değil, üretim dosyalarınızı görür. En yaygın format Gerber'dir; her katman ayrı bir dosya olarak gönderilir: üst bakır, alt bakır, iç katmanlar, lehim maskesi, silkscreen, lehim pastası ve kart kenarı. Delikler ise Excellon formatındaki matkap dosyasıyla tanımlanır: her delik çapı için ayrı alet ve koordinat listesi. Modern iş akışında Gerber X2 veya ODB++ gibi paket formatları, katmanın işlevini, stackup bilgisini ve net isimlerini de taşıyarak yorum hatalarını azaltır. Gönderimden önce dosyalar bağımsız bir görüntüleyicide açılıp katman hizaları, ayna görüntüsü, eksik maske açıklıkları ve delik çapları kontrol edilir. Bir fabrika CAM mühendisi sizin yerinize tasarım yapmaz; yalnızca dosyalarınızı yorumlar.

### Sahne 4 · BOM, CPL ve Sipariş Paketi (ch09-s4 · 00:49)

Profesyonel bir üretim siparişi birkaç dosyadan oluşur ve her biri ayrı bir sorumluluk taşır. Malzeme listesi BOM, her referans için değer, kılıf, üretici parça numarası ve adedi listeler; alternatif parçalar ve montaj edilmeyecek bileşenler açıkça işaretlenir. Dizgi koordinat dosyası CPL, her bileşenin yatay ve düşey konumunu, dönüş açısını ve üst ya da alt yüzeyde olduğunu söyler. Bunlara stackup dosyası, delik toleransları, yüzey kaplama tercihi, empedans raporu ve kalite sınıfı eşlik eder. Kalite sınıfı IPC sınıf iki veya üç gibi bir seviyeyle belirtilir; sınıf üç, yüksek güvenilirlikli havacılık ve tıbbi ürünler için kabul kriterlerini sıkılaştırır. Sipariş paketinin eksiksizliği, ilk üretimde ortaya çıkacak sürprizleri en aza indirir.

### Mini Test — Bölüm 09

**S1. Silkscreen (ipek baskı) katmanındaki bir yazının açık SMD pedin üzerine binmesi neden istenmez?**

- A) Yazı rengi bakırın empedansını değiştirir
- B) Mürekkep lehimlenebilir yüzeyi kirleterek zayıf veya kopuk lehim birleşimine yol açabilir
- C) Silkscreen bakırı aşındırır
- D) Yalnızca estetik bir sorundur, işlevsel etkisi yoktur

*Doğru cevap: B — İpek baskı mürekkebi lehim pastası ve lehimlenebilirlik üzerinde kalıntı bırakır; bu da ıslanmayı engelleyerek soğuk veya kopuk lehime neden olabilir.*

**S2. Dizgi (pick-and-place) makinesinin kart üzerindeki bileşenleri doğru hizalaması için kullanılan optik referans işaretine ne denir?**

- A) Test noktası (TP)
- B) Fiducial
- C) Via
- D) Keepout

*Doğru cevap: B — Fiducial, dizgi makinesinin kamerasının kartın konumunu ve dönüşünü hesaplamasını sağlayan küçük bakır + maske açıklığı hedefleridir; genellikle en az iki global ve gerekiyorsa yerel fiducial kullanılır.*

---

## Bölüm 10 — EMC ve Sinyal Temizliği

*EMC · 4 sahne · 03:16*

Kartınız hem dinlemeli hem de sessiz kalmalı. Kenar yayılımından filtreye, ekranlamaya ve ESD korumasına kadar elektromanyetik uyumluluk.

### Sahne 1 · Yayılan Emisyon: İz Anten Olur (ch10-s1 · 00:48)

Her akım taşıyan iletken biraz da anten gibi davranır. Yayılan emisyonun büyüklüğü, akımın taşındığı çevrimin alanı, akım şiddeti ve frekansın karesiyle büyür. Bu yüzden küçük çevrim alanı, yani izin hemen altından dönen dönüş akımı, EMC'nin en güçlü tek kuralıdır. Yüksek hızlı sinyallerin referans düzlemleri kesintisiz olmalı, katman değişimlerinde dönüş viası bulunmalıdır. Kart kenarına çok yaklaşan bakır ise kenar yayılımına neden olur; bu yüzden güç ve toprak düzlemleri kart kenarından bir miktar içeri çekilir. Düzlemler arasındaki boşluğu dikiş via'larıyla, yani toprak via'larıyla dikmek, düzlemlerin aynı potansiyelde kalmasını sağlar ve istenmeyen kavite modlarını bastırır. Düzlemlerin bütünlüğü ve dikiş via'ları, bu sessiz antenleri etkisiz kılar.

### Sahne 2 · Filtre ve Ferrit: Gürültüyü Kapatmak (ch10-s2 · 00:49)

Gürültüyü kaynağında kesmek her zaman en ucuzudur; ama bazen kartın girişine filtre koymak gerekir. Filtreler frekansa göre seçici davranır: seri bir ferrit boncuk yüksek frekansı geçirmezken DC akımı neredeyse kayıpsız geçirir; paralel bir kondansatör yüksek frekansı toprağa yönlendirir. İkisini birleştiren pi filtre, hem giriş hem çıkış kapasitörüyle daha dik bir zayıflama eğrisi verir. Diferansiyel sinyal taşıyan hatlarda ise ortak mod gürültüsünü hedefleyen ortak mod şok bobini kullanılır; istenen diferansiyel akım bir yönde, istenmeyen ortak mod ise çekirdekte manyetik akı oluşturup zayıflatılır. Filtre yerleşimi de en az devre kadar önemlidir: kondansatör toprağı kısa ve düşük endüktanslı olmalı, aksi hâlde filtre kendi rezonansında gürültüyü yükseltir.

### Sahne 3 · Ekranlama ve Topraklama (ch10-s3 · 00:49)

Ekranlama, elektromanyetik alanı iletken bir kafesin içinde hapsetmek veya dışarıdan gelen alanı yansıtmaktır. Metal bir kutu, delikler ve yarıklarla doludur; oysa her açıklık, özellikle dalga boyunun yirmide birine yaklaşan yarıklar, ekranın etkinliğini ciddi biçimde düşürür. Uzun ve ince yarıklar anten gibi davranır; bu yüzden havalandırma delikleri küçük ve çok sayıda yuvarlak delik olarak tasarlanır. Ekranın karta doğru topraklanması gerekir: toprak dikişleri, ekranın kenarında sık aralıklarla temas ederek akımı düzgün bir dönüş yolu bulmaya zorlar. Kart üzerinde ise hassas devrelerin çevresini saran toprak koruma halkası, yani guard ring, yüzey kaçaklarını ve yakın alan kuplajını azaltır. Ekranlama son çare değil, iyi dönüş yollarının tamamlayıcısıdır.

### Sahne 4 · ESD ve Koruma (ch10-s4 · 00:51)

Bir kullanıcının parmağında biriken statik yük, bir konnektöre dokunduğunda nanosaatler içinde boşalır: temasla sekiz kilovolta kadar çıkabilen bir darbe, otuz amper mertebesinde tepe akımı ve bir nanosaniden kısa yükselme süresi üretir. Bu enerjiyi yonganın içine ulaşmadan durdurmak gerekir. En yaygın koruma, konnektörün hemen girişine yerleştirilen TVS diyotudur; normal gerilimde yüksek empedanslıdır, darbe anında hızla iletime geçerek akımı toprağa boşaltır ve hattı güvenli bir gerilimde kıstırır. TVS'nin toprağa bağlantısı kısa ve geniş olmalıdır; aksi hâlde parazitik endüktans kıstırma gerilimini yükseltir. Seri direnç veya ferrit boncuk akımı sınırlar, yonga içindeki koruma diyotları ikinci savunma hattı olur. Koruma elemanları her zaman konnektöre en yakın yere konur.

### Mini Test — Bölüm 10

**S1. Yayılan emisyonu azaltmak için en etkili temel PCB tasarım kuralı hangisidir?**

- A) Tüm izleri daha yavaş sürüklemek
- B) Sinyal izinin hemen altında kesintisiz bir dönüş yolu tutarak çevrim alanını küçültmek
- C) Kartın tüm bakırını kaldırmak
- D) Konnektörleri kartın ortasına taşımak

*Doğru cevap: B — Işıma çevrim alanıyla doğru orantılıdır. Kesintisiz referans düzlemi ve yanında dönüş viası, akım çevrimini en aza indirir.*

**S2. Bir ESD koruma TVS diyotunun konnektöre mümkün olduğunca yakın yerleştirilmesinin nedeni nedir?**

- A) Estetik görünüm ve kart alanı tasarrufu
- B) Darbe akımının korunacak devreye ulaşmadan önce toprağa boşaltılması ve bağlantı endüktansının düşük tutulması
- C) TVS’nin yalnızca konnektör yanında çalışabilmesi
- D) Darbenin frekansını düşürmek

*Doğru cevap: B — ESD darbesi çok hızlıdır. TVS konnektörden uzakta olursa darbe önce yongaya ulaşır; ayrıca uzun toprak bağlantısı endüktans ekleyerek kıstırma gerilimini yükseltir.*

---

## Bölüm 11 — Bring-up ve Test

*BRING-UP · 4 sahne · 03:12 · Laboratuvar: bringup*

Kart fabrikadan geldi: şimdi sıra onu güvenle uyandırmakta. Akım sınırlı ilk enerjiden osiloskopa, arıza avından doğrulamaya.

### Sahne 1 · İlk Enerji: Akım Sınırlı Başlat (ch11-s1 · 00:44)

Yeni gelen bir kartı ilk kez enerjilendirmek, bir binanın elektrik şalterini ilk kez kaldırmak gibidir: önce kısa devre var mı diye bakılır. Kart güç kaynağına bağlanmadan önce gözle muayene yapılır; lehim köprüsü, eksik bileşen, ters takılmış polarite aranır. Ardından her güç rayının toprağa karşı direnci ölçülür; kısa devre yoksa beklenen direnç onlarca ohm veya daha yüksek olur. İlk enerji mutlaka akım sınırlı tezgâh kaynağıyla verilir: gerilim doğru ayarlanır, akım sınırı beklenen boşta akımın biraz üzerine konur. Sınır devreye girer ve gerilim çökerse kaynak durdurulur; böylece bir kısa devre kartı yakmadan fark edilir. Raylar sırayla, en düşük gerilimden başlanarak yükseltilir.

### Sahne 2 · Test Noktaları ve Ölçüm (ch11-s2 · 00:51)

İyi tasarlanmış bir kart, kendini ölçmeye hazır teslim eder. Kritik güç raylarına, saat çıkışlarına ve veri yollarına test noktaları, yani TP pedleri yerleştirilir; bunlar probun güvenle temas edebileceği, silkscreen ile işaretlenmiş bakır noktalardır. Ölçüm sırasında osiloskop probunun uzun toprak timsahı yerine yaylı toprak ucu kullanmak, yüksek frekanslı ringingi ve yanlış okumaları önler. Ray dalgalanması ölçülürken prob doğrudan kondansatör pedlerine, bant genişliği yeterli ve AC kuplajlı konumda bağlanır. Diferansiyel sinyaller ise tek uçlu probla değil diferansiyel probla ölçülür; aksi hâlde ortak mod gürültüsü ölçümü bozar. Ölçüm sonuçları beklenen tolerans bantlarıyla karşılaştırılarak kayda geçirilir. Kaydedilen her ölçüm, bir sonraki revizyon için referans verisi olur.

### Sahne 3 · Arıza Avı: Şema, Direnç, Termal (ch11-s3 · 00:49)

Bring-up her zaman planlandığı gibi gitmez; asıl mühendislik arıza çıktığında başlar. İlk adım göz ve koku duyusudur: yanık bileşen, şişmiş kondansatör, kararmış iz. Ardından kart enerjisizken diyot kademesinde direnç ölçümü yapılır; toprağa çok düşük direnç gösteren ray, kısa devrenin hangi hatta olduğunu söyler. Kısa devreyi bulmanın pratik yolu, besleme rayına sınırlı akım verip gerilim düşümünü takip etmek veya termal kamera ile ısınan bileşeni görmektir. Bazen arızalı bölgeyi ayırmak için ikiye bölme yöntemi kullanılır: kondansatörlerden biri sökülür, kısa devre kaybolursa suçlu bulunmuştur. Şema, netlist ve kart üzerindeki test noktaları bu avın haritasıdır. Sabırlı ve sistematik ilerlemek, rastgele parça değiştirmekten çok daha hızlı sonuç verir.

### Sahne 4 · Hata Kaydı ve Doğrulama (ch11-s4 · 00:48)

Bir kartı uyandırmak kadar, o gün olanları kaydetmek de önemlidir. Hangi kart seri numarasıyla, hangi yazılım sürümüyle, hangi ölçüm değerleriyle test edildi; hangi rayların gerilimi, hangi saatlerin frekansı ve jitter'ı ölçüldü? Bunlar bir bring-up kaydına yazılır. Karşılaşılan her arıza, kök nedeni ve uygulanan düzeltme belgelenir; bir sonraki revizyonda aynı tasarım hatasının tekrarlanmaması için geri bildirim dosyasına eklenir. Gerekli durumlarda sıcak hava istasyonuyla bileşen değişimi, tel yaması veya pad onarımı yapılır. Tüm testler geçtiğinde kart artık bir prototip değil, doğrulanmış bir tasarımdır. İyi bir bring-up, yalnızca kartı değil, tasarım sürecini de olgunlaştırır. Böylece sıradaki kart daha ilk enerjide daha az sürprizle karşılaşır.

### Mini Test — Bölüm 11

**S1. Yeni gelen bir kartı ilk enerjilendirmede tezgâh güç kaynağında akım sınırı neden ayarlanır?**

- A) Kartın daha hızlı açılmasını sağlamak için
- B) Olası bir kısa devrede akımı güvenli bir değerde tutup kartın ve bileşenlerin yanmasını önlemek için
- C) Ölçüm probunun doğru okuma yapması için
- D) Gerilim dalgalanmasını tamamen sıfırlamak için

*Doğru cevap: B — Akım sınırı, kısa devre veya ters polarite durumunda güç kaynağının yalnızca küçük bir akım vermesini sağlar; gerilim çökerse ya da sınır devreye girerse enerji kesilerek kart korunur.*

**S2. Yüksek frekanslı ray dalgalanmasını (ripple) osiloskopla ölçerken doğru yaklaşım hangisidir?**

- A) Uzun toprak timsahı kablosuyla, DC kuplajda ve dar bantta ölçmek
- B) Yaylı toprak ucu veya kısa toprak bağlantısıyla, kondansatör pedlerine doğrudan, uygun bant genişliğinde ve AC kuplajda ölçmek
- C) Kartı kapatıp toprak düzleminden rastgele bir noktaya probu dokundurmak
- D) Yalnızca multimetreyle ölçmek

*Doğru cevap: B — Uzun toprak teli endüktans ekleyip sahte ringing üretir. Yaylı toprak ucu, doğrudan ped teması, AC kuplaj ve yeterli bant genişliği gerçek dalgalanmayı görmeyi sağlar.*

---

## Bölüm 12 — Vaka: Bir Kartın Doğuşu

*VAKA · 4 sahne · 03:16*

Şemadan üretime uçtan uca bir örnek: USB-C bağlantılı, dört katmanlı bir sensör kartının doğuşunu adım adım izlemek.

### Sahne 1 · Gereksinim: Ne Yapmalı? (ch12-s1 · 00:45)

Şimdiye kadar öğrendiklerimizi tek bir kartta birleştirelim. Örnek tasarımımız, USB-C üzerinden beslenen ve bilgisayarla yüksek hızlı veri alışverişi yapan dört katmanlı bir sensör kartı olsun. Gereksinim listesi şöyle: beş volt girişten üç virgül üç volt ve bir virgül iki volt rayları üretmek, bir mikrodenetleyiciyi çalıştırmak, USB 2.0 yüksek hızlı veri hattını doksan ohm diferansiyel empedansla taşımak, bir I2C sensörünü okumak ve programlama için SWD konnektörü sunmak. Kart boyutu kırk çarpı otuz milimetre, kalınlığı bir virgül altı milimetre olacak. Maliyet hedefi düşük, üretim adedi ise ilk parti için yüz. Bu net gereksinimler, stackup ve yerleşim kararlarının çerçevesini çizer.

### Sahne 2 · Şemadan Stackup’a ve Yerleşime (ch12-s2 · 00:50)

Şemada beş blok görürüz: USB-C giriş ve ESD koruması, güç regülatörleri, mikrodenetleyici, sensör ve programlama konnektörü. USB veri hattı doğrudan mikrodenetleyiciye gider; güç ise regülatörlere ve oradan tüm yüklere dağılır. Doksan ohm diferansiyel ve düşük maliyet dengesi bize dört katmanlı bir yığın seçtirir: üst sinyal, iç toprak, iç güç ve alt sinyal. Sıfır virgül iki milimetre prepreg, üst izler ile toprak düzlemi arasında öngörülebilir bir dielektrik kalınlığı verir. Yerleşimde USB-C konnektörü kenara, ESD diyotları hemen arkasına, mikrodenetleyici merkeze, decoupling kondansatörleri güç pinlerinin yanına, kristal ise saat pinlerine en yakın noktaya yerleşir. Bu kararların hepsi daha önce öğrendiğimiz stackup ve yerleşim ilkelerine dayanır.

### Sahne 3 · Yönlendirme: 90 Ω USB, Dönüş ve PDN (ch12-s3 · 00:50)

Yönlendirmeye güç hatlarıyla başlanır: beş volt giriş ve regülatör çıkışları geniş bakırla taşınır, her rayın kondansatörleri kendi via'larıyla düzlemlere bağlanır. Ardından USB-C veri çifti, hesaplanan genişlik ve boşlukla, iki iz yan yana ve simetrik olarak yongaya yürütülür. Çift katman değiştirdiğinde her sinyal viasının hemen yanına bir toprak viası konur; böylece dönüş akımı kesintisiz kalır. Kristal izleri kısa ve korumalı tutulur, altlarında toprak düzlemi bulunur. Kartın kalan alanları toprak düzlemiyle doldurulur ve dikiş via'larıyla birleştirilir. Son adımda DRC ve DFM denetimi çalıştırılır: tüm boşluklar, halka genişlikleri ve silkscreen kuralları temiz geçer. Tasarım kuralı denetimi, yönlendirmenin son ve tarafsız hakemidir.

### Sahne 4 · Üretim, Bring-up ve Dersler (ch12-s4 · 00:51)

Tasarım tamamlanınca Gerber, matkap, BOM ve dizgi dosyaları üretim paketine dönüştürülür. Panelde yer alan empedans kuplonuyla birlikte kartlar üretilir, dizgi ve reflow sonrası ilk parti elimize ulaşır. Bring-up akım sınırlı güç kaynağıyla başlar: üç virgül üç volt rayı beklenen akımı çeker, bir virgül iki volt çekirdek rayı temiz yükselir. Osiloskopta saat sinyali ve ray dalgalanması ölçülür; USB-C takıldığında bilgisayar cihazı tanır ve sensör verisi akmaya başlar. İlk kartta öğrenilen küçük bir ders kayda geçer: ESD diyotlarını biraz daha konnektöre yaklaştırmak ikinci revizyonda kıstırma gerilimini düşürecektir. Kart doğrulanmış ve üretime hazırdır. İşte bir kartın doğuşu, fikirden doğrulanmış ürüne giden bu disiplinli zincirdir.

### Mini Test — Bölüm 12

**S1. USB 2.0 yüksek hızlı veri hattı için tipik diferansiyel empedans hedefi ve dört katmanlı kartta tercih edilen yığın hangisidir?**

- A) 100 Ω diferansiyel; Sinyal–Sinyal–Sinyal–Sinyal
- B) 90 Ω diferansiyel; Sinyal–Toprak–Güç–Sinyal
- C) 50 Ω diferansiyel; Güç–Sinyal–Sinyal–Güç
- D) 120 Ω diferansiyel; Toprak–Toprak–Sinyal–Sinyal

*Doğru cevap: B — USB 2.0 yüksek hızlı (480 Mbit/s) diferansiyel hat hedefi 90 Ω’dur. Dört katmanlı Sinyal–Toprak–Güç–Sinyal yığını, üst izler için kesintisiz referans ve öngörülebilir empedans sağlar.*

**S2. Bring-up sırasında USB-C veri hattının bilgisayar tarafından tanınmaması durumunda ilk bakılacak yerlerden biri hangisidir?**

- A) Kartın silkscreen yazı tipi
- B) Diferansiyel çiftin sürekliliği, ESD/koruma bileşenlerinin montajı ve D+/D− hatlarının yonga pinlerine doğru bağlantısı
- C) Yalnızca yazılım sürümü
- D) Kartın paneldeki fiducial konumu

*Doğru cevap: B — Tanınmama sorununda önce fiziksel katman gelir: D+/D− sürekliliği, ters/kayık ESD diyotu, eksik montaj ve konnektör lehimleri kontrol edilir; ardından sinyal bütünlüğü ve yazılıma bakılır.*

---

