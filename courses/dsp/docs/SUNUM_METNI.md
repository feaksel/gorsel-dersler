# SUNUM METNİ — Sıfırdan Sinyale: Örnekten Spektruma (DSP)

> Bu dosya `src/data/chapters/chXX.js` içindeki sahne anlatımları ve quizlerden otomatik üretilmiştir.
> Toplam 13 bölüm, 53 sahne. Seslendirme metni `script/narration.json` ile aynıdır.

## Bölüm 00 — Sinyal Nedir? Sürekli ve Ayrık Dünya

*Ses, voltaj ve veri; hepsi bir sinyal. Sürekli dünyayı sayıların diline çeviren köprüyü kuruyoruz.*  
Etiket: **SİNYAL DÜNYASI** · Lab: **—** · Sahne: 3

### 00 · Sahne 1: Sinyalin Dili (ch00-s1, 101 kelime)

Bir sinyal, bir büyüklüğün zaman içinde nasıl değiştiğini taşıyan matematiksel bir betimdir. Ses basıncı, kalp ritmi, borsa fiyatı ya da bir antenin gördüğü voltaj; hepsi birer sinyaldir. Sinyaller sürekli veya ayrık, belirgin bir kurala uyan deterministik ya da rastgele olabilir. En temel yapı taşı sinüzoiddir: genlik, frekans ve faz onu tamamen belirler. Şebeke gerilimi elli hertzde salınır; bir ses kaydı ise binlerce farklı frekansın toplamıdır. Fourier'nin iki yüz yıl önce gösterdiği gibi, karmaşık görünen her sinyal aslında daha basit sinüzoidlerin üst üste binmesidir. Sinyal işlemenin ilk sorusu her zaman şudur: hangi bilgiyi taşıyoruz ve bu bilgiyi hangi temsilde daha kolay okuyabiliriz?

### 00 · Sahne 2: Analogdan Dijitale Köprü (ch00-s2, 104 kelime)

Gerçek dünya süreklidir; bilgisayarlar ise sayılarla çalışır. Bu yüzden her dijital sinyal işleme zinciri bir çeviriyle başlar. Bir sensörden gelen voltaj önce analog koşullandırmadan, ardından anti-alias alçak geçiren filtreden geçer. Örnekle-tut devresi sinyali belirli anlarda dondurur; analog-dijital çevirici bu değerleri sonlu basamaklara yuvarlayıp ikili sayılara yazar. İşlemci bu sayı dizisini filtreler, sıkıştırır veya analiz eder. Çıkışta dijital-analog çevirici ve yeniden kurma filtresi, ayrık örneklerden akıcı bir sürekli dalga üretir. Bu zincirin her halkası kendi bozulmasını ekler; iyi bir tasarım bu bozulmaları bütçe içinde tutar. Örnekleme hızı ve bit derinliği arttıkça kopya sadakati artar; ancak veri hızı, depolama ve güç maliyeti de doğru orantılı büyür.

### 00 · Sahne 3: Neden DSP? (ch00-s3, 99 kelime)

Aynı işi analog devrelerle de yapabiliriz; neden yazılım ve sayısal işlemci tercih ederiz? Çünkü sayısal filtre bir kez doğru çalıştığında sıcaklıkla sürmez, yaşlanmaz ve her cihazda birebir aynı sonucu verir. Katsayılarını değiştirerek aynı donanımda farklı bir filtre, farklı bir ekolayzer ya da yeni bir haberleşme standardı çalıştırabilirsiniz. Adaptif filtreler gürültü ortamına gerçek zamanlı uyum sağlar; kaydedilmiş veri üzerinde tekrar tekrar deney yapılabilir. Bedeli ise örnekleme hızı, güç tüketimi, gecikme ve bit genişliği sınırlarıdır. DSP mühendisliği, bu iki dünyanın ödünlerini bilinçli yönetme sanatıdır. Bu yüzden gerçek ürünlerde analog ve sayısal bölümler genellikle birlikte tasarlanır; sınır noktaları doğru seçmek başarının yarısıdır.

### Mini Test — Bölüm 00

**S1. Bir sinüzoidi tamamen belirleyen üç parametre aşağıdakilerden hangisidir?**

- A) Genlik, frekans ve faz
- B) Genlik, örnekleme hızı ve bit derinliği
- C) Frekans, bant genişliği ve gürültü
- D) Periyot, faz ve kuantizasyon adımı

*Doğru cevap: A* — x(t) = A·cos(2πf t + φ) ifadesinde A genliği, f frekansı, φ ise başlangıç fazını verir. Örnekleme hızı ve bit derinliği sayısallaştırma parametreleridir, sinüzoidin kendisine ait değildir.

**S2. Sayısal sinyal işlemenin analog devrelere göre en belirgin avantajı hangisidir?**

- A) Hiç gecikme getirmez ve ADC gerektirmez
- B) Aynı donanımda katsayıları değiştirerek farklı işlevleri tekrarlanabilir biçimde çalıştırabilir
- C) Sıcaklık ve yaşlanmadan etkilenmez ama gürültüye karşı hiçbir bağışıklığı yoktur
- D) Bant genişliğini sınırsız artırır

*Doğru cevap: B* — Katsayılar yazılımla değiştirilebilir; aynı kod her cihazda aynı sonucu verir. Bedeli ADC/DAC, saat, güç, gecikme ve bit genişliği sınırlarıdır; gecikme yine vardır.

## Bölüm 01 — Örnekleme ve Nyquist

*Sürekli bir dalgayı belirli anlarda okumak neyi kaybettirir, neyi korur? Katlanma hayaletinden anti-alias filtresine.*  
Etiket: **ÖRNEKLEME** · Lab: **sampling** · Sahne: 5

### 01 · Sahne 1: Örnekleme Teoremi (ch01-s1, 95 kelime)

Analog bir dalga zamanda kesintisizdir. Onu sayısal dünyaya taşımanın ilk adımı örneklemedir: sinyalin değerini eşit aralıklarla, Ts saniyede bir okumak. Örnekleme hızı fs, Ts'nin tersidir. Nyquist-Shannon teoremi der ki, en yüksek frekansı fm olan bant sınırlı bir sinyali kayıpsız temsil etmek için fs, 2fm'den büyük olmalıdır. Eşitlik sınırı ideal filtre gerektirdiği için pratikte her zaman koruma payı bırakılır. Örneğin 440 hertzlik bir la notası 8 kilohertzde örneklendiğinde her periyoda yaklaşık on sekiz örnek düşer; geri kazanılan dalga orijinaliyle birebir örtüşür. Örnekleme anları arasındaki değerleri bilmesek de bant sınırlılığı sayesinde bu boşluklar tek anlamlı biçimde doldurulabilir.

### 01 · Sahne 2: Aliasing: Katlanan Hayalet (ch01-s2, 99 kelime)

Örnekleme hızı yeterince yüksek değilse ne olur? Yüksek frekanslı bileşenler kendilerini fs'nin katları etrafında katlayarak düşük frekanslı sahte bir hayalete dönüşür; buna aliasing, yani katlanma denir. Katlanmış frekans, sinyal frekansının en yakın fs katından farkının mutlak değeridir. Bin iki yüz hertzlik bir tonu saniyede bin kez örneklediğinizde sonuç iki yüz hertzlik bir ton gibi görünür; bu iki sinyal örneklerden ayırt edilemez. Spektrumda kopyalar üst üste biner. Katlanan bileşenler sonradan yazılımla geri kurtarılamaz; bu yüzden örneklemeden önce analog alçak geçiren filtre zorunludur. Bu yüzden örnekleme hızını seçmek yalnızca bir hesap değil, sinyalin içeriğini ve gürültüsünü tanımayı gerektiren bir tasarım kararıdır.

### 01 · Sahne 3: Anti-Alias Filtresi (ch01-s3, 105 kelime)

Aliasing'i önlemenin tek güvenilir yolu, örneklemeden hemen önce sinyalin bant genişliğini sınırlamaktır. Anti-alias filtresi bir analog alçak geçiren filtredir; geçiş bandını korur, Nyquist sınırının üzerindeki her şeyi bastırır. Klasik telefon sesi üç yüz ile üç bin dört yüz hertz arasındadır. Sekiz kilohertz örneklemede Nyquist sınırı dört kilohertzdir; geriye üç bin dört yüz ile dört bin hertz arasında geçiş bandı için pay kalır. Filtrenin ideal dik duvar olması gerekmez; gerçek eğimi ve durdurma bandı zayıflaması örnekleme hızıyla birlikte tasarlanır. Daha yüksek örnekleme, analog filtrenin işini belirgin biçimde kolaylaştırır. Gerçek filtrelerde geçiş bandı dik değildir; bu nedenle örnekleme hızı, filtre eğimi ve bant genişliği birlikte optimize edilir.

### 01 · Sahne 4: Yeniden Kurma: Örnekten Sürekliye (ch01-s4, 100 kelime)

Örneklerden sürekli dalgayı geri kurmak da bir filtreleme işidir. Örneklenmiş sinyalin spektrumu, asıl spektrumun fs aralıklarla kopyalarından oluşur. Sıfır mertebeden tutma çıkışı basamaklı bir merdivendir; içinde yüksek frekanslı kopyalar ve zarf bozulması taşır. Bir yeniden kurma alçak geçiren filtresi, fs eksi fm ile fs artı fm arasındaki bu kopyaları siler ve sinüs biçimli enterpolasyonu yaklaşık gerçekleştirir. Teorik kusursuz kurulum sinc fonksiyonuyla yapılır; pratikte filtrenin keskinliği için aşırı örnekleme kullanılır. Aşırı örnekleme kopyaları uzaklaştırır, analog filtreyi ucuzlatır ve çıkışı pürüzsüzleştirir. Örneğin kırk sekiz kilohertzlik bir ses kaydında yüzlerce katlık dijital ondalık indirme, çıkışı yirmi dört bitlik bir çeviriciye uygun hale getirir.

### 01 · Sahne 5: Oversampling ve Sigma-Delta (ch01-s5, 102 kelime)

Örnekleme hızını bant genişliğinin çok üzerine çıkarmak, yani aşırı örnekleme, kuantizasyon gürültüsünü geniş bir frekans bandına yayar. Sigma-delta çevirici bunu daha ileri taşır: geri beslemeli bir döngüyle gürültüyü düşük frekanslardan yüksek frekanslara iter. Böylece ses bandı neredeyse temiz kalır; yüksek frekanstaki gürültü ise dijital ondalık indirme filtresiyle atılır. Kırk dört nokta bir kilohertzlik bir ses sinyali için iki nokta sekiz megahertz civarında örnekleme yapan tek bitlik bir modülatör, on altı bitlik bir çeviricinin dinamik aralığına ulaşabilir. Modern ses ve ölçüm çeviricilerinin çoğu bu ilkeyle çalışır. Böylece hem analog ön filtre basitleşir hem de bit derinliği düşük olsa bile yüksek çözünürlük elde edilir.

### Mini Test — Bölüm 01

**S1. Sekiz kilohertzde örneklenen, en yüksek frekansı 3,4 kHz olan bir ses sinyali için hangisi doğrudur?**

- A) Nyquist sınırı 8 kHz olduğundan örnekleme yetersizdir.
- B) Nyquist sınırı 4 kHz’tir; 8 kHz örnekleme 600 Hz geçiş bandı payı bırakır.
- C) Teoreme göre en az 3,4 kHz ile örneklemek yeterlidir.
- D) Aliasing’i önlemek için örnekleme hızı sinyal frekansından küçük olmalıdır.

*Doğru cevap: B* — fs > 2fm = 6,8 kHz gerekir. 8 kHz bunu sağlar ve 3,4 kHz ile 4 kHz arasında analog anti-alias filtrenin geçiş bandı için 600 Hz pay bırakır.

**S2. 1,2 kHz’lik bir sinüzoid saniyede 1000 örnekle örnekleniyor. Örneklerden görünen alias frekansı kaçtır?**

- A) 200 Hz
- B) 400 Hz
- C) 800 Hz
- D) 1200 Hz

*Doğru cevap: A* — Alias frekansı en yakın fs katından farktır: |1200 − 1×1000| = 200 Hz. Örnekler 200 Hz’lik bir sinüzoidle birebir aynıdır; ayrım mümkün değildir.

## Bölüm 02 — Ayrık Zaman Sistemleri ve Konvolüsyon

*Dürtü yanıtı bir sistemin parmak izidir. Konvolüsyon, bu parmak izinden çıkışı hesaplamanın yoludur.*  
Etiket: **AYRIK ZAMAN** · Lab: **—** · Sahne: 4

### 02 · Sahne 1: Ayrık Zaman Sinyalleri (ch02-s1, 94 kelime)

Ayrık zamanlı bir sinyal, yalnızca tam sayı indeksli anlarda tanımlı bir sayı dizisidir: x[n]. Birim dürtü yalnızca sıfır anında birdir; birim basamak sıfırdan sonra hep birdir. Ayrık sinüzoidlerde açısal frekans radyan bölü örnek cinsindendir ve ikiπ periyodiktir. Bu yüzden ayrık dünyada benzersiz frekanslar yalnızca sıfır ile π arasındadır; ω ile ω artı ikiπ aynı diziyi verir. Sıfıra yakın frekanslar yavaş salınım, π'ye yakın frekanslar ise en hızlı salınımdır. Enerji ve ortalama güç kavramları da aynı mantıkla dizinin karelerinden hesaplanır. Bazı frekansların örnekleme hızının tam yarısında birbirine karışması da bu nedenle ayrık dünyanın doğal sınırıdır.

### 02 · Sahne 2: LTI Sistemler ve Dürtü Yanıtı (ch02-s2, 92 kelime)

Doğrusal ve zamanla değişmeyen bir sistem, iki basit kurala uyar: girişlerin toplamına toplamı yanıt verir ve girişi geciktirmek çıkışı aynı miktarda geciktirir. Bu iki özellik sayesinde herhangi bir girişi kaydırılmış birim dürtülerin ağırlıklı toplamı olarak yazabiliriz. Sistemin birim dürtüye verdiği yanıt h[n], tüm davranışını eksiksiz tanımlar. Öyleyse çıkış, her dürtünün ağırlığıyla çarpılmış kaydırılmış yanıtlarının toplamıdır. Bu tek fikir, filtre tasarımından kanal modellemeye kadar ayrık zaman sistemlerinin temelini oluşturur; bir sistemi anlamak için dürtü yanıtını bilmek yeterlidir. Sistemin frekans yanıtı da bu dürtü yanıtının birim çember üzerindeki Fourier dönüşümünden başka bir şey değildir.

### 02 · Sahne 3: Konvolüsyon (ch02-s3, 95 kelime)

Dürtü yanıtından çıkışı hesaplayan işlemin adı konvolüsyondur. y[n] eşittir x[k] çarpı h[n eksi k]'nın tüm k üzerinden toplamı. Sezgisel tarifi şudur: dürtü yanıtını ters çevir, n kadar kaydır, girişle nokta nokta çarp ve topla. Örneğin x eşittir bir, iki, üç ve h eşittir bir, sıfır virgül beş için çıkış bir, iki nokta beş, dört, bir nokta beş olur. Konvolüsyon değişme özelliğine sahiptir; uzunluklar toplamının bir eksiği kadar çıkış üretir. Frekans alanında konvolüsyon basitçe çarpmaya dönüşür; bu eşdeğerlik hızlı filtrelemenin anahtarıdır. Hesapları hızlandırmak için kısa dizilerde doğrudan toplama, uzun dizilerde ise FFT tabanlı çarpma tercih edilir.

### 02 · Sahne 4: Nedensellik, Kararlılık ve Yapılar (ch02-s4, 102 kelime)

Gerçek zamanlı bir sistem geçmişte kalmayan çıkış üretemez; h[n]'nin sıfırdan küçük indekslerde sıfır olmasına nedensellik denir. Sınırlı her giriş için sınırlı çıkış üretmesi ise BIBO kararlılığıdır ve dürtü yanıtının mutlak değerlerinin toplamının sonlu olmasını gerektirir. Sonlu dürtü yanıtına sahip FIR filtreler her zaman kararlıdır ve kolayca doğrusal fazlı yapılabilir. Sonsuz dürtü yanıtlı IIR filtreler ise daha az katsayıyla keskin geçiş sağlar ama geri besleme içerdikleri için kararlılıkları kutupların yerine bağlıdır. Örneğin h[n] eşittir sıfır virgül beş üzeri n çarpı u[n] dizisinin mutlak toplamı iki olduğundan kararlıdır. Fark denklemleri bu iki filtre ailesini aynı çatı altında yazar; katsayıların sıfır olup olmaması yapıyı belirler.

### Mini Test — Bölüm 02

**S1. Bir LTI sistemin birim dürtü yanıtı h[n] biliniyorsa aşağıdakilerden hangisi söylenebilir?**

- A) Sistemin yalnızca frekans yanıtı bilinir, zaman yanıtı bilinmez.
- B) Herhangi bir giriş için çıkış konvolüsyonla hesaplanabilir.
- C) Sistemin kararlı olduğu kesinleşir.
- D) Sistemin doğrusal olduğu ancak zamanla değiştiği anlaşılır.

*Doğru cevap: B* — LTI sistemlerde giriş, kaydırılmış dürtülerin ağırlıklı toplamıdır; süperpozisyon ve zamanla değişmezlik sayesinde çıkış giriş ile h[n]’nin konvolüsyonudur. Kararlılık için ayrıca Σ|h[n]| < ∞ koşulu gerekir.

**S2. x[n] = {1, 2, 3} ve h[n] = {1, 0.5} dizilerinin konvolüsyonu hangisidir?**

- A) {1, 2.5, 4, 1.5}
- B) {1, 2, 3, 0.5}
- C) {1, 4, 6, 1.5}
- D) {1, 2.5, 4}

*Doğru cevap: A* — Her n için y[n] = Σ x[k]h[n−k] hesaplanır: y[0]=1, y[1]=1·0,5+2=2,5, y[2]=2·0,5+3=4, y[3]=3·0,5=1,5. Çıkış uzunluğu 3+2−1=4’tür.

## Bölüm 03 — Z-Dönüşümü ve Transfer Fonksiyonu

*Fark denklemlerini cebirsel denklemlere çeviren z-düzlemi; kutupların yeri sistemin kaderini belirler.*  
Etiket: **Z-DÖNÜŞÜMÜ** · Lab: **biquad** · Sahne: 4

### 03 · Sahne 1: z-Düzlemine Geçiş (ch03-s1, 102 kelime)

Sürekli zamanda Laplace dönüşümü nasıl türevleri cebire çeviriyorsa, ayrık zamanda z-dönüşümü de gecikmeleri z üzeri eksi bir ile çarpmaya çevirir. X(z) eşittir x[n] çarpı z üzeri eksi n'nin tüm n üzerinden toplamı. z karmaşık düzlemde bir noktadır; birim çember üzerindeki z eşittir e üzeri jω noktaları frekans eksenine karşılık gelir. z düzlemi, Laplace düzleminin z eşittir e üzeri sT eşlemesiyle katlanmış hâlidir. Örneğin a üzeri n çarpı birim basamak dizisinin z-dönüşümü bir bölü bir eksi a z üzeri eksi bir olur; yakınsama bölgesi ise yarıçapı a olan çemberin dışıdır. Yakınsama bölgesi, aynı cebirsel ifadenin farklı zaman dizilerine karşılık gelebilmesini engelleyen kritik bilgidir.

### 03 · Sahne 2: Kutuplar, Sıfırlar, ROC (ch03-s2, 107 kelime)

Bir sistemin transfer fonksiyonu H(z), çıkışın girişe oranıdır ve genellikle iki polinomun oranı biçiminde yazılır. Payın kökleri sıfırları, paydanın kökleri kutuplarıdır. Yakınsama bölgesi, H(z)'nin sonlu kaldığı z bölgesidir ve nedensel bir sistem için en dıştaki kutbun dışıdır. Birim çember üzerinde herhangi bir frekanstaki kazancın büyüklüğü, o noktanın sıfırlara uzaklıklarının çarpımının kutuplara uzaklıklarının çarpımına oranıdır. Örneğin H(z) eşittir bir eksi sıfır virgül beş z üzeri eksi bir bölü bir eksi sıfır virgül sekiz z üzeri eksi bir olsun. Sıfır frekansta kazanç iki nokta beş, Nyquist frekansında ise yaklaşık sıfır virgül seksen üçtür. Kutup ve sıfırların konumu değiştikçe kazanç eğrisinin tepe ve çukurları da doğrudan bu geometriyle birlikte kayar.

### 03 · Sahne 3: Kararlılık ve Ters z-Dönüşümü (ch03-s3, 100 kelime)

Nedensel bir ayrık zaman sistemi kararlıdır, ancak ve ancak tüm kutupları birim çemberin içindeyse. Bir kutup çemberin tam üzerindeyse sistem sınırlı kararlılıkta kalır; örneğin birim çember üzerindeki eşlenik kutup çifti sönmeyen bir sinüzoid üretir. Kutup çemberin dışına çıkarsa dürtü yanıtı üstel olarak büyür ve sistem taşar. Ters z-dönüşümü kısmi kesirlere ayırma veya bilinen çiftler tablosuyla yapılır. Örneğin bir bölü bir eksi sıfır virgül sekiz z üzeri eksi bir ifadesi, sıfır virgül sekiz üzeri n çarpı birim basamağa karşılık gelir. Bu dizinin toplamı beş olduğundan sistem kararlıdır. Kararlılık analizi yalnızca katsayılara bakarak yapılabilir; kutupları hesaplamak için kök bulmaya bile gerek yoktur.

### 03 · Sahne 4: Transfer Fonksiyonundan Filtreye (ch03-s4, 98 kelime)

H(z) ifadesinde z yerine e üzeri jω koyduğumuzda frekans yanıtını elde ederiz. Diferansiyel denklemin aksine, ayrık zamanlı bir filtrenin tamamı sonlu sayıda katsayıyla tanımlanır. Birinci dereceden basit bir alçak geçiren filtre, çıkışın bir önceki çıkışla girişin ağırlıklı toplamıdır; geri besleme katsayısı sıfır virgül dokuz olduğunda kutup sıfır virgül dokuzda oturur. Sekiz kilohertz örneklemede bu filtrenin kesim frekansı yaklaşık yüz otuz dört hertzdir. İkinci dereceden bölümler, yani biquad yapıları, yüksek dereceli filtreleri kararlı parçalara ayırmanın standart yoludur. Şimdi laboratuvarda kutupları kendimiz sürükleyeceğiz. Aynı yapı farklı katsayılarla alçak, yüksek veya bant geçiren karakter kazanabilir; belirleyici olan kutupların ve sıfırların yeridir.

### Mini Test — Bölüm 03

**S1. Nedensel bir ayrık zaman sisteminin kararlı olması için kutupları nerede bulunmalıdır?**

- A) Birim çemberin dışında
- B) Birim çemberin tam üzerinde
- C) Birim çemberin kesinlikle içinde
- D) Sıfır noktasında

*Doğru cevap: C* — Nedensel sistemde yakınsama bölgesi en dıştaki kutbun dışıdır; birim çemberin bu bölgeye dâhil olması için tüm kutuplar |z| < 1 olmalıdır.

**S2. H(z) = (1 − 0,5z⁻¹)/(1 − 0,8z⁻¹) sisteminin ω = 0’daki kazancı kaçtır?**

- A) 0,625
- B) 1,5
- C) 2,5
- D) 0,3

*Doğru cevap: C* — z = e^{j0} = 1 koyulur: H(1) = (1 − 0,5)/(1 − 0,8) = 0,5/0,2 = 2,5. Aynı sistemin π’deki kazancı (1+0,5)/(1+0,8) ≈ 0,833’tür.

## Bölüm 04 — DFT ve FFT: Spektrumun Mikroskobu

*Sonlu bir kayıttan frekansları çıkarmak; sızıntı, pencereleme ve kelebeklerle hız kazanmak.*  
Etiket: **DFT & FFT** · Lab: **spectrum** · Sahne: 5

### 04 · Sahne 1: DFT: Sonlu Kayıttan Spektruma (ch04-s1, 93 kelime)

Bilgisayarda hiçbir sinyal sonsuz değildir; elimizde N tane örnek vardır. Ayrık Fourier dönüşümü, bu sonlu kaydı N tane karmaşık frekans bileşenine ayırır. Formül, her örneği bir karmaşık üstel ile çarpıp toplar; çıkan X[k] değeri k'ıncı frekans için genlik ve fazı taşır. Frekans çözünürlüğü, örnekleme hızının N'e bölümüdür. Örneğin sekiz kilohertzde altmış dört örnek alırsak her kutu yüz yirmi beş hertz genişliğinde olur. Gerçek bir sinyalin DFT'si eşlenik simetriktir; biz genellikle sıfırdan Nyquist'e kadar olan yarıyı çizeriz. Kutuların merkez frekansları tam olarak k çarpı fs bölü N değerindedir; başka frekanslar bu kutuların arasına düşer.

### 04 · Sahne 2: FFT: Kelebek Hızı (ch04-s2, 108 kelime)

DFT'nin doğrudan hesabı N kare karmaşık çarpım ister; bin örnek için bir milyon işlem demektir. 1965'te Cooley ve Tukey'in popülerleştirdiği hızlı Fourier dönüşümü, bu hesabı logaritmik sayıda aşamaya böler. Radix iki kelebek yapısı, N uzunluğundaki dönüşümü her aşamada ikiye böler; log iki tabanında N aşama, her aşamada N bölü iki kelebek vardır. Böylece işlem sayısı N çarpı logN mertebesine iner. Bin yirmi dört örnek için doğrudan hesap yaklaşık bir milyon karmaşık çarpım kullanırken FFT beş bin civarında çarpımla işi bitirir. Bu hız sıçraması, gerçek zamanlı spektrum analizini ve OFDM'i mümkün kıldı. Kelebekler aynı veri üzerinde yerinde çalıştığı için ek bellek gerektirmez; bu da gömülü işlemcilerde büyük avantaj sağlar.

### 04 · Sahne 3: Sızıntı ve Pencereleme (ch04-s3, 103 kelime)

DFT'nin ince bir varsayımı vardır: elinizdeki N örneklik kayıt, sonsuz periyodik bir sinyalin bir periyodu gibi düşünülür. Kaydı kesmek, sinyali bir dikdörtgen pencereyle çarpmak demektir. Sinyal periyottan tam sayı katı içermiyorsa kenarlar birbirine dikilmez ve frekans enerjisi komşu kutulara sızar; buna spektral sızıntı denir. Dikdörtgen pencerenin yan lobları yalnızca eksi on üç desibel civarındadır. Hann, Hamming ve Blackman pencereleri kenarları yumuşatır; yan lobları sırasıyla yaklaşık otuz bir, kırk üç ve elli sekiz desibele indirir. Karşılığında ana lob genişler, yani iki yakın tonu ayırma gücü bir miktar azalır. Pratikte sinyal periyodunu örnek sayısına tam bölecek biçimde ölçüm yapmak mümkünse sızıntı zaten çok küçük kalır.

### 04 · Sahne 4: Çözünürlük ve Pencere Seçimi (ch04-s4, 112 kelime)

Frekans çözünürlüğü, iki ayrı tonu spektrumda ayırt edebilme yeteneğidir ve temelde kayıt süresine bağlıdır: delta f eşittir fs bölü N, aynı zamanda bir bölü kayıt süresi T. Kırk sekiz kilohertzde bin yirmi dört örnek, kırk altı nokta sekiz yüz yetmiş beş hertzlik kutu aralığı verir. Bu, kırk altı hertzden yakın iki tonun bu kayıtla ayrılamayacağı anlamına gelir. Başa sıfır eklemek, yani zero padding, spektrumu daha sık örnekler ve tepe noktalarını daha pürüzsüz gösterir; ama gerçek çözünürlüğü artırmaz. Pencere seçimi sızıntı ile çözünürlük arasında bir denge kurar: dar ana lob için dikdörtgen, temiz taban için Hann veya Blackman tercih edilir. Ölçüm süresini uzatmak, aynı donanımla daha ince frekans ayrıntısı görmenin en güvenilir yoludur.

### 04 · Sahne 5: Spektrumları Okumak (ch04-s5, 95 kelime)

Bir spektrumu okurken önce ölçeğe bakarız: tepe değerleri mi, yoksa desibel mi? Desibel, yirmi çarpı logaritma on tabanında genlik oranıdır; böylece çok geniş dinamik aralık tek ekrana sığar. Gürültü tabanı, pencerenin ve kayıt uzunluğunun etkisiyle görünür hale gelir. FFT işleme kazancı, uzun kaydın gürültüyü daha fazla bastırmasını sağlar. Bir tonun gücünü gürültü tabanından okumak isterken pencerenin eşdeğer gürültü bandını hesaba katmak gerekir. Parseval teoremi zaman ve frekans alanındaki enerjinin korunduğunu söyler. Spektrum analizörü, bu matematiksel dönüşümü ekranda canlı olarak gösteren bir laboratuvar aletidir. Böylece ölçülen spektrumdan hem sinyal bileşenlerini hem de gürültünün dağılımını güvenle okuyabiliriz.

### Mini Test — Bölüm 04

**S1. 48 kHz örnekleme hızıyla 1024 örnek alınıyor. DFT kutu aralığı (frekans çözünürlüğü) kaçtır?**

- A) 4,69 Hz
- B) 21,5 Hz
- C) 46,875 Hz
- D) 1024 Hz

*Doğru cevap: C* — Δf = fs/N = 48000/1024 = 46,875 Hz. Kayıt süresi T = N/fs ≈ 21,3 ms olduğundan Δf = 1/T de aynı sonucu verir.

**S2. Spektruma sıfır eklemek (zero padding) ne sağlar?**

- A) Gerçek frekans çözünürlüğünü iyileştirir ve yakın iki tonu ayırır.
- B) Spektrumun daha sık aralıklarla hesaplanmasını sağlar; tepe enterpolasyonunu iyileştirir ama gerçek çözünürlüğü artırmaz.
- C) Sızıntıyı tamamen yok eder.
- D) Gürültü tabanını yükseltir.

*Doğru cevap: B* — Çözünürlük gerçek gözlem süresi T = N/fs ile belirlenir. Sıfır eklemek aynı kaydın DTFT’sini daha sık noktalarda örnekler; yakın iki tonu ayırmak için daha uzun gerçek kayıt gerekir.

## Bölüm 05 — FIR Filtre Tasarımı

*Sinc darbesini pencerelemek: sonlu katsayılarla doğrusal fazlı, her zaman kararlı filtreler kurmak.*  
Etiket: **FIR TASARIMI** · Lab: **fir** · Sahne: 4

### 05 · Sahne 1: FIR Yapısı ve Kazanç (ch05-s1, 94 kelime)

Sonlu dürtü yanıtlı filtre, çıkışını yalnızca girişin bugünkü ve geçmiş değerlerinin ağırlıklı toplamı olarak hesaplar. Katsayılar bir kademeli gecikme hattı boyunca dizilir; her örnek kendi katsayısıyla çarpılıp toplanır. Geri besleme olmadığı için FIR filtre her zaman kararlıdır ve tüm kutupları z-düzleminin merkezinde yer alır. En güzel özelliği ise katsayılar simetrikse doğrusal faz vermesidir. Bu durumda grup gecikmesi tüm frekanslarda sabittir ve N katsayılı filtrenin gecikmesi N eksi bir bölü iki örnektir. Örneğin beş katsayılı bir filtre tam iki örnek geciktirir. Katsayılar antisimetrik seçildiğinde ise Hilbert dönüştürücü gibi doksan derece faz kaydıran filtreler elde edilir.

### 05 · Sahne 2: İdeal Alçak Geçiren ve Sinc (ch05-s2, 108 kelime)

İdeal bir alçak geçiren filtrenin frekans yanıtı bir dikdörtgendir: kesim frekansına kadar bire eşit, sonrasında sıfır. Bunun ters ayrık zamanlı Fourier dönüşümü sinc fonksiyonudur: sinüs omega c çarpı n bölü pi n. Ne yazık ki sinc darbesi sonsuza uzanır ve sıfırdan önce de değer alır; yani ideal filtre ne sonludur ne de nedenseldir. Pratik çözüm darbeyi ortadan sağa kaydırıp sonlu sayıda katsayıyla kesmek ve bir pencereyle çarpmaktır. Ani kesme, kesim kenarında yüzde dokuz civarında Gibbs salınımına yol açar. Pencere seçimi ana lob genişliği ile yan lob bastırması arasındaki ödünü belirler. Kaiser penceresi ise tek bir parametreyle yan lob bastırması ile ana lob genişliği arasında sürekli bir ayar sunar.

### 05 · Sahne 3: Tasarım Denklemi ve Örnek (ch05-s3, 100 kelime)

Pratikte tasarım birkaç adıma iner: hedef kesim frekansı, geçiş bandı genişliği ve durdurma bandı zayıflamasını belirle, katsayı sayısını tahmin et, pencereyi seç ve katsayıları hesapla. Pencere yönteminde geçiş bandı yaklaşık olarak ana lob genişliği çarpı fs bölü N kadardır. Örneğin sekiz kilohertz örnekleme, bir kilohertz kesim frekansı ve otuz üç katsayılı Hamming penceresi seçelim. Hamming'in ana lobu dört kutu genişliğinde olduğundan geçiş bandı yaklaşık dokuz yüz yetmiş hertz olur; durdurma bandı zayıflaması kırk iki desibelin üzerindedir. Katsayılar ideal sinc ile pencerenin çarpımıdır ve toplamı bire normalize edilir. Daha titiz tasarımlarda Parks-McClellan gibi eş dalgalı yöntemler katsayı sayısını daha da düşürebilir.

### 05 · Sahne 4: Uygulama: Giriş ve Çıkış (ch05-s4, 101 kelime)

Tasarlanan filtreyi gerçek bir girişe uyguladığımızda ne görürüz? Sekiz yüz hertzlik yararlı ton geçiş bandında olduğu için neredeyse değişmeden geçer; dört buçuk kilohertzlik girişim ise durdurma bandında olduğundan güçlü biçimde bastırılır. Katsayılar simetrik olduğu için çıkış dalgası biçim değiştirmez, yalnızca sabit bir gecikmeyle gecikir. Bu özellik dijital haberleşmede ve ses işlemede dalga biçiminin korunması gereken yerlerde paha biçilmezdir. Filtrenin kazanç hesapları geçiş bandı dalgalanması, durdurma bandı zayıflaması ve geçiş genişliğiyle değerlendirilir. Yarı bant filtreler ise iki kat ondalık indirme için özel verimli bir ailedir. Katsayı sayısı arttıkça geçiş bandı daralır ve durdurma bandı derinleşir; ancak gecikme ve çarpım maliyeti de büyür.

### Mini Test — Bölüm 05

**S1. 33 katsayılı simetrik doğrusal fazlı bir FIR filtrenin örnek cinsinden grup gecikmesi kaçtır?**

- A) 33 örnek
- B) 32 örnek
- C) 16 örnek
- D) 8 örnek

*Doğru cevap: C* — Simetrik FIR filtrede grup gecikmesi (N−1)/2 örnektir: (33−1)/2 = 16 örnek. 8 kHz örneklemede bu 2 ms’ye karşılık gelir.

**S2. İdeal alçak geçiren filtrenin dürtü yanıtı neden doğrudan kullanılamaz?**

- A) Katsayıları negatif olduğu için
- B) Sonsuz uzunlukta ve nedensel olmadığı için
- C) Frekans yanıtı doğrusal fazlı olmadığı için
- D) Yalnızca yüksek frekanslarda çalıştığı için

*Doğru cevap: B* — İdeal dikdörtgen frekans yanıtının ters dönüşümü sinc’tir; sonsuz desteklidir ve n<0 için de sıfırdan farklıdır. Bu yüzden kırpılır, kaydırılır ve pencerelenir.

## Bölüm 06 — IIR Filtreler ve Analog Prototipler

*Geri beslemenin gücü: az katsayıyla keskin kesim, karşılığında kutuplara ve faz eğrisine dikkat.*  
Etiket: **IIR FİLTRELER** · Lab: **biquad** · Sahne: 4

### 06 · Sahne 1: IIR ve Geri Besleme (ch06-s1, 105 kelime)

IIR filtre, çıkışını hesaplarken yalnızca girişin geçmişine değil, kendi geçmiş çıkışlarına da bakar. Bu geri besleme sayesinde dürtü yanıtı sonsuza uzanır fakat aynı keskinlikteki bir FIR filtreye göre çok daha az katsayı ve çarpım gerektirir. Fark denkleminde pay katsayıları sıfırları, payda katsayıları kutupları belirler. Geri beslemenin bedeli kararlılık ve fazdır: kutuplar birim çemberin içinde kalmalıdır ve faz neredeyse her zaman doğrusal değildir. Ayrıca dar bir rezonansa sahip yüksek dereceli filtrelerde katsayı kuantizasyonu kutupları istenmedik yere kaydırabilir. Bu yüzden yüksek dereceli IIR filtreler ikinci dereceden biquad bölümlerine ayrılır. Bu yüzden aynı şartnamede çok düşük güç ya da çok küçük gecikme gerekiyorsa IIR hâlâ vazgeçilmez bir araçtır.

### 06 · Sahne 2: Analog Prototipler (ch06-s2, 102 kelime)

IIR filtre tasarımının klasik yolu önce analog bir prototip seçmek, sonra onu ayrık zamana dönüştürmektir. Butterworth filtresi kesim frekansına kadar mümkün olan en düz geçiş bandını verir; kesimde üç desibel zayıflar ve her kutup on desibel bölü dekatlık ek eğim katar. Chebyshev filtresi geçiş bandında dalgalanmaya izin vererek daha dik bir geçiş elde eder. Eliptik filtre hem geçiş hem durdurma bandında dalgalanır ama en keskin geçişi sunar. Bessel filtresi ise doğrusal fazı andıran düz grup gecikmesi için tercih edilir. Prototip seçimi, keskinlik ile faz ve dalgalanma arasındaki mühendislik ödünüdür. Aynı derecede karşılaştırıldığında Butterworth en yumuşak, eliptik ise en agresif frekans yanıtını verir.

### 06 · Sahne 3: Bilinear Dönüşüm ve Ön-Bükülme (ch06-s3, 125 kelime)

Analog prototipi ayrık zamana taşımanın en yaygın yolu bilinear dönüşümdür. s değişkeni yerine iki bölü T çarpı bir eksi z üzeri eksi bir bölü bir artı z üzeri eksi bir yazılır. Bu dönüşüm sol yarı Laplace düzlemini birim çemberin içine eşler; kararlı analog filtre kararlı ayrık filtreye dönüşür. Ancak frekans ekseni doğrusal değil, tanjant eğrisiyle bükülür. Kesim frekansı tam istediğimiz yere gelsin diye önce ön-bükülme yaparız: analog kesim, iki fs çarpı tan(π fc bölü fs) olur. Örneğin sekiz kilohertzde bir kilohertz kesim için ikinci derece Butterworth katsayıları sıfır virgül sıfır dokuz yedi altı, sıfır virgül bir doksan beş ve sıfır virgül sıfır dokuz yedi altı olur. Ön-bükülme yapılmazsa yüksek kesim frekanslarında hedef frekans ciddi biçimde kayar; bu hata ses ve kontrol filtrelerinde kolayca fark edilir.

### 06 · Sahne 4: Biquad ve Kararlılık (ch06-s4, 115 kelime)

Biquad, iki kutup ve iki sıfırdan oluşan ikinci dereceden bir filtredir. Paydası bir artı a bir z üzeri eksi bir artı a iki z üzeri eksi iki biçimindedir. Kutupların birim çemberin içinde kalması için kararlılık üçgeni koşulları sağlanmalıdır: a ikinin mutlak değeri birden küçük, a bir ise birden eksi a iki ile bir artı a iki arasında olmalıdır. Kutup yarıçapı ve açısıyla katsayılar arasındaki ilişki basittir: a bir eşittir eksi iki r kosinüs teta, a iki eşittir r kare. Yarıçap bire yaklaştıkça rezonans keskinleşir ve katsayı hassasiyeti kritikleşir; bu yüzden yüksek dereceli filtreler güvenli biquad kaskadlarına bölünür. Katsayılar sabit noktalı işlemcide yuvarlanırken özellikle yüksek Q değerli biquad bölümlerinde frekans kayması ve kararsızlık belirtileri ortaya çıkabilir.

### Mini Test — Bölüm 06

**S1. Bilinear dönüşümün frekans ekseninde yarattığı bükülmeyi (warping) düzeltmek için ne yapılır?**

- A) Örnekleme hızı iki katına çıkarılır.
- B) Analog prototipin kesim frekansı 2·fs·tan(π·fc/fs) ile ön-bükülür (pre-warping).
- C) Kutuplar birim çemberin dışına taşınır.
- D) Katsayılar Q1.15’e yuvarlanır.

*Doğru cevap: B* — Bilinear dönüşüm Ω = (2/T)·tan(ω/2) eşlemesi yapar. Dijital fc hedefi için analog prototip kesimi 2fs·tan(π fc/fs) seçilerek bükülme telafi edilir.

**S2. Paydası 1 + a₁z⁻¹ + a₂z⁻² olan bir biquad’ın kararlı olması için hangi koşul çifti gereklidir?**

- A) |a₂| < 1 ve |a₁| < 1 + a₂
- B) a₁ > 0 ve a₂ > 0
- C) |a₂| > 1 ve a₁ = 0
- D) a₁ + a₂ = 1

*Doğru cevap: A* — İki kutbun da birim çember içinde kalması için Jury/kararlılık üçgeni koşulları: 1 + a₁ + a₂ > 0, 1 − a₁ + a₂ > 0 ve |a₂| < 1; bu da |a₁| < 1 + a₂ koşuluna indirgenir.

## Bölüm 07 — Frekans Yanıtı, Bode ve Grup Gecikmesi

*Bir filtrenin kazancı ve fazı her frekansta ne söyler? Desibel eğrisinden grup gecikmesine.*  
Etiket: **FREKANS YANITI** · Lab: **fir** · Sahne: 4

### 07 · Sahne 1: Frekans Yanıtı H(e^{jω}) (ch07-s1, 92 kelime)

Bir filtrenin katsayılarını bilmek yeterli değildir; hangi frekansı ne kadar geçirdiğini görmek isteriz. Frekans yanıtı, dürtü yanıtının birim çember üzerindeki z-dönüşümüdür: h[n] çarpı e üzeri eksi j omega n toplamı. Sonuç karmaşık bir sayıdır; büyüklüğü kazanç, açısı fazdır. Normalize frekans omega, saniyedeki frekansın örnekleme hızına oranının ikiπ katıdır. Alçak geçiren bir filtrede geçiş bandı, kesim kenarı ve durdurma bandı bu eğrinin üç bölgesidir. Kesim frekansı genellikle kazancın tepe değerinden üç desibel düştüğü nokta olarak tanımlanır. Gerçek sinyallerde bir filtrenin zaman alanındaki etkisini görmek için birim dürtü veya basamak yanıtına da bakmak faydalıdır.

### 07 · Sahne 2: Bode ve Kutup-Sıfır Grafiği (ch07-s2, 96 kelime)

Bode grafiği, kazancı desibel ve fazı derece cinsinden logaritmik frekans eksenine karşı çizer. Her kutup yüksek frekanslarda yirmi desibel bölü dekatlık aşağı eğim, her sıfır ise yukarı eğim ekler. Kutup-sıfır düzleminde kazanç yine uzaklık oranıdır: birim çember üzerinde yürüdükçe bir kutba yaklaşmak kazancı yükseltir, bir sıfıra yaklaşmak düşürür. Keskin bir rezonans, birim çembere yakın bir kutup çiftinden doğar; çentik ise birim çembere yakın sıfırlarla yapılır. Bu geometrik bakış, karmaşık transfer fonksiyonlarını tek bakışta okumayı sağlar. Sayısal filtrelerde frekans ekseni örnekleme hızına göre normalize edilir; bu yüzden aynı katsayılar farklı örnekleme hızlarında farklı fiziksel kesim frekansları verir.

### 07 · Sahne 3: Faz ve Grup Gecikmesi (ch07-s3, 103 kelime)

Filtrenin fazı, her frekans bileşeninin ne kadar kaydırıldığını söyler. Grup gecikmesi, fazın frekansa göre türevinin eksi işaretlisidir ve dalga zarfının filtrede geçirdiği gecikmeyi verir. Doğrusal fazda grup gecikmesi tüm frekanslarda sabittir; böylece sinyalin biçimi bozulmadan yalnızca gecikmiş olur. Simetrik N katsayılı FIR filtrenin grup gecikmesi N eksi bir bölü iki örnek, yani N eksi bir bölü iki fs saniyedir. Örneğin otuz üç katsayılı filtre sekiz kilohertzde iki milisaniye geciktirir. IIR filtrelerde faz doğrusal olmadığı için dikdörtgen darbelerin kenarları yayılır; bu bozulma faz ekolayzırla azaltılabilir. Ses sistemlerinde faz bozulması genellikle fark edilmezken radar ve sayısal haberleşmede darbe biçimi doğrudan bilgi taşıdığı için kritik olur.

### 07 · Sahne 4: Filtre Seçimi ve Şartname (ch07-s4, 100 kelime)

Bir filtre tasarlamadan önce şartnameyi yazmak gerekir: geçiş bandı kenarı ve dalgalanması, durdurma bandı kenarı ve zayıflaması, örnekleme hızı, faz gereksinimi ve hesaplama bütçesi. Geçiş bandı darsa ya da zayıflama yüksekse FIR filtrenin katsayı sayısı hızla büyür; IIR aynı şartnameyi çok daha düşük dereceyle karşılar. Buna karşılık doğrusal faz ve kararlılık garanti isteniyorsa FIR öne çıkar. Ses sistemlerinde elli hertz şebeke cızırtısını silmek için çentik filtre, hoparlör ayrımı için çapraz geçiren filtreler, ölçümde ise hareketli ortalama gibi basit yapılar kullanılır. Doğru seçim, uygulamanın ihtiyacına göre bu ödünlerin bilinçli dengesidir. Laboratuvarda katsayı sayısını ve pencereyi değiştirerek bu ödünleri kendi gözünüzle karşılaştırabilirsiniz.

### Mini Test — Bölüm 07

**S1. Grup gecikmesi tanımı aşağıdakilerden hangisidir?**

- A) Fazın frekansa göre türevinin eksi işaretlisi: τg(ω) = −dφ/dω
- B) Kazancın desibel cinsinden değeri
- C) Filtrenin katsayı sayısı
- D) Örnekleme periyodunun iki katı

*Doğru cevap: A* — Grup gecikmesi zarf gecikmesini verir: τg = −dφ/dω. Doğrusal fazda sabittir; simetrik FIR’da (N−1)/2 örnektir.

**S2. 8 kHz örneklemede 33 katsayılı simetrik FIR filtrenin grup gecikmesi kaç milisaniyedir?**

- A) 0,5 ms
- B) 1 ms
- C) 2 ms
- D) 4 ms

*Doğru cevap: C* — Gecikme (N−1)/2 = 16 örnektir. 16 / 8000 Hz = 0,002 s = 2 ms.

## Bölüm 08 — Çoklu Hız İşleme

*Örnekleme hızını değiştirmek: ondalık indirme, ara değerleme, polifaz verimliliği ve filtre bankaları.*  
Etiket: **ÇOKLU HIZ** · Lab: **—** · Sahne: 4

### 08 · Sahne 1: Desimasyon: Hız Düşürme (ch08-s1, 97 kelime)

Bazen sinyalin tamamına değil, daha yavaş bir örnekleme hızına ihtiyaç duyarız. Desimasyon, her M örnekten yalnızca birini tutmaktır. Fakat örnek atmak spektrumu genişletir ve yeni bir katlanma riski doğurur; bu yüzden örneklerden önce kesim frekansı yeni Nyquist sınırı olan fs bölü iki M'ye ayarlanmış bir alçak geçiren filtre kullanılır. Örneğin kırk sekiz kilohertzden on altı kilohertz'e inmek için M eşittir üç seçilir ve sekiz kilohertzin üzerindeki her şey önce temizlenir. Bu filtreyi yüksek hızda çalıştırmak pahalıdır; polifaz yapılar bu maliyeti önemli ölçüde düşürür. Desimasyon filtresi kazancı bir olacak şekilde tasarlanır; aksi hâlde çıkış işaretinin genliği hatalı ölçeklenir.

### 08 · Sahne 2: İnterpolasyon: Hız Yükseltme (ch08-s2, 97 kelime)

Örnekleme hızını yükseltmek için interpolasyon yapılır: ardışık örneklerin arasına L eksi bir tane sıfır yerleştirilir, ardından bir alçak geçiren filtre uygulanır. Sıfır yerleştirmek spektrumu sıkıştırır ve orijinal spektrumun görüntülerini oluşturur; filtre bu görüntüleri siler ve aradaki değerleri yumuşak biçimde doldurur. Çıkışın genliği L kat küçülmemesi için filtre kazancı L olacak şekilde ölçeklenir. Örneğin sekiz kilohertzlik sesi kırk sekiz kilohertze çıkarmak için L eşittir altı kullanılır ve dört kilohertzin üzerindeki görüntüler filtrelenir. Dijital ses çeviricilerinin çoğunda bu işlem birkaç aşamada yapılır. Bu işlem, analog çıkış filtresinin yükünü azaltmak için ses çeviricilerde ve yazılım tanımlı radyolarda yaygın biçimde kullanılır.

### 08 · Sahne 3: Polifaz ve Rasyonel Oranlar (ch08-s3, 107 kelime)

Gerçek sistemlerde hız oranı çoğu zaman kesirli olur: kırk dört nokta bir kilohertzlik bir kaydı kırk sekiz kilohertze çevirmek gibi. Bu durumda önce L kat yukarı, sonra M kat aşağı örnekleme yapılır; L yüz altmış, M yüz kırk yedi gibi büyük sayılar olabilir. Tek bir filtre hem görüntüleri hem de aliasları bastıracak biçimde seçilir. Polifaz ayrıştırmasında filtre, alt filtrelerin gecikmeli toplamlarına bölünür ve yalnızca gerekli fazlar hesaplanır. Böylece yüksek hızda çalışan çarpım sayısı L veya M katına varan oranlarda azalır. Yarım bant filtreler ve CIC yapıları bu aile içinde en yaygın verimli araçlardır. Rasyonel oranlı çeviricilerde toplam gecikme ve bellek kullanımı da filtre uzunluğuyla birlikte dikkatle hesaplanmalıdır.

### 08 · Sahne 4: Filtre Bankaları ve Uygulamalar (ch08-s4, 104 kelime)

Çoklu hız işlemenin en güçlü fikri, sinyali birden fazla alt banda ayırmaktır. Analiz filtresi bankası girişi birbirini tamamlayan bantlara böler ve her bandı ondalık indirir; sentez bankası tersini yaparak sinyali yeniden birleştirir. Ayna görüntülü karesel filtrelere sahip QMF bankaları, alt bantlardaki aliasları birbirini götürecek biçimde tasarlanır. Dalgacık dönüşümü ve modern kanal ayırıcılar bu fikrin uzantısıdır. OFDM gibi çok taşıyıcılı haberleşmede ise hızlı Fourier dönüşümü, aynı anda çok sayıda alt kanalı ayıran bir filtre bankası gibi çalışır. Ses biçim dönüştürme ve hız değiştirme bu ailenin günlük kullanımdaki en yaygın örnekleridir. Bu mimariler sayesinde tek bir geniş bantlı çeviriciden gelen veri, yazılımla birçok bağımsız kanala ayrılabilir.

### Mini Test — Bölüm 08

**S1. 48 kHz’den 16 kHz’e desimasyon (M = 3) yapılacak. Alçak geçiren filtrenin kesim frekansı en fazla kaç olmalıdır?**

- A) 24 kHz
- B) 16 kHz
- C) 8 kHz
- D) 4 kHz

*Doğru cevap: C* — Yeni örnekleme hızı 16 kHz olduğundan yeni Nyquist sınırı 8 kHz’tir. Örnek atmadan önce 8 kHz üzeri bastırılmalıdır.

**S2. L = 4 kat interpolasyonda örnekler arasına sıfır yerleştirdikten sonra alçak geçiren filtrenin kazancı neden L olacak şekilde ölçeklenir?**

- A) Görüntüleri büyütmek için
- B) Sıfır eklenmesi ortalama genliği 1/L’ye düşürdüğü için
- C) Filtreyi kararsız hâle getirmek için
- D) Örnekleme hızını düşürmek için

*Doğru cevap: B* — Sıfır yerleştirme, zaman ekseninde enerjiyi seyreltir ve sıfır frekansındaki kazancı L’de bire indirir. Filtrenin DC kazancı L olmazsa çıkış genliği düşük kalır.

## Bölüm 09 — Adaptif Filtreler ve LMS

*Katsayıları veriden öğrenen filtreler: Wiener çözümünden LMS ve NLMS’e, gürültü gidermeden eko iptaline.*  
Etiket: **ADAPTİF FİLTRELER** · Lab: **lms** · Sahne: 4

### 09 · Sahne 1: Bilinmeyen Sistemi Öğrenmek (ch09-s1, 98 kelime)

Şimdiye kadar filtre katsayılarını biz tasarladık. Peki ya ortam bilinmiyorsa veya zamanla değişiyorsa? Adaptif filtre, katsayılarını gelen veriye bakarak adım adım günceller. Amaç, istenen yanıt ile filtrenin çıktısı arasındaki ortalama kare hatayı en aza indirmektir. Bu maliyet fonksiyonu katsayı uzayında bir kase biçimindedir; en iyi çözüm Wiener-Hopf denklemiyle verilir ve otokorelasyon matrisi ile çapraz korelasyon vektörüne bağlıdır. Pratikte matris tersi almak yerine eğimin tersi yönünde küçük adımlarla inilir. Eko iptali, gürültü giderme, kanal eşitleme ve sistem tanıma bu fikrin başlıca uygulamalarıdır. Wiener çözümü durağan ortamlar için en iyi teorik sınırdır; pratikteki tüm adaptif algoritmalar bu sınıra yaklaşmaya çalışır.

### 09 · Sahne 2: LMS Algoritması (ch09-s2, 108 kelime)

En yaygın adaptif algoritma, en küçük ortalama kareler yani LMS algoritmasıdır. Her örnekte filtre çıkışı hesaplanır, istenen sinyalden çıkarılıp hata bulunur ve katsayılar hatanın giriş vektörüyle çarpımı yönünde güncellenir: w artı bir eşittir w artı iki mü e x. Buradaki mü adım boyu parametresidir. Küçük adım yavaş ama düşük artık hatayla yakınsar; büyük adım hızlıdır ama kararlılık sınırına yaklaşır ve gürültüyü daha çok büyütür. Yakınsama için adım boyu otokorelasyon matrisinin en büyük öz değerinin tersinden küçük seçilmelidir. Algoritma yalnızca toplama ve çarpma kullandığı için donanımda son derece ucuzdır. Katsayı vektörü her örnekte güncellendiği için algoritma ortam değişimlerini izleyebilir; bu da onu gerçek zamanlı gürültü gideriminin bel kemiği yapar.

### 09 · Sahne 3: NLMS ve Yakınsama (ch09-s3, 107 kelime)

Standart LMS'nin zayıf noktası, giriş sinyalinin gücüne aşırı duyarlı olmasıdır. Giriş sessizken adım küçük kalır, güçlüyken aynı mü değeri kararsızlığa yol açabilir. Normalize LMS bu sorunu, adımı giriş vektörünün enerjisiyle bölerek çözer: güncelleme mü çarpı hata çarpı x bölü epsilon artı x'in karesel normu kadardır. Böylece yakınsama hızı giriş seviyesinden büyük ölçüde bağımsız hale gelir ve mü birden küçük seçilerek kararlılık korunur. Öğrenme eğrisi, birçok bağımsız denemenin ortalama kare hatasının iterasyon sayısına göre çizimidir; tipik olarak başlangıçta hızla düşer, sonra artık hata tabanına oturur. Hız ile artık hata arasındaki bu denge her adaptif tasarımın merkezindedir. Karmaşık filtrelerde aynı mantık karmaşık eşlenikle genişletilir ve buna karmaşık NLMS denir.

### 09 · Sahne 4: Gürültü Giderme ve Eko İptali (ch09-s4, 94 kelime)

Adaptif gürültü gidericinin en güzel uygulaması iki sensörlü kurulumdur. Birincil sensör yararlı sinyal ile gürültünün karışımını alır; referans sensör ise yalnızca gürültüyle ilişkili bir kopyayı görür. Adaptif filtre referansı birincil gürültüye benzeyecek biçimde ayarlanır ve çıkarıldığında geriye temiz sinyal kalır. Aynı ilkeyle hoparlörden mikrofona sızan akustik yankı ya da telefondaki hat yankısı modellenip iptal edilir. Sistem tanıma kipinde ise bilinmeyen bir odanın veya kanalın dürtü yanıtı öğrenilir. Çift konuşma algılandığında uyarlamayı yavaşlatmak, yankı iptalinde kararlılık için kritik bir ayrıntıdır. Referans sensörün yalnızca gürültüyü görmesi, yani yararlı sinyalle ilişkisiz olması bu yöntemin en önemli varsayımıdır.

### Mini Test — Bölüm 09

**S1. LMS güncelleme kuralı aşağıdakilerden hangisidir?**

- A) w[n+1] = w[n] − 2μ·e[n]·x[n]
- B) w[n+1] = w[n] + 2μ·e[n]·x[n]
- C) w[n+1] = w[n] + μ·y[n]·d[n]
- D) w[n+1] = w[n] · e[n]

*Doğru cevap: B* — LMS, maliyet fonksiyonunun anlık eğim tahmini −2e[n]x[n]’in tersi yönünde günceller: w[n+1] = w[n] + 2μ e[n] x[n], burada e[n] = d[n] − wᵀx[n].

**S2. NLMS’in standart LMS’ye göre temel üstünlüğü nedir?**

- A) Karmaşık sayılarla çalışabilmesi
- B) Adım boyunu giriş vektörünün enerjisine bölerek giriş seviyesine duyarlılığı azaltması
- C) Her zaman sıfır artık hata vermesi
- D) Filtre derecesini otomatik düşürmesi

*Doğru cevap: B* — NLMS güncellemesi μ/(ε + ‖x‖²) çarpanıyla normalize edilir; böylece giriş gücü değişse de etkin adım boyu denetim altında kalır ve kararlılık sınırı 0 < μ < 2 olur.

## Bölüm 10 — Spektral Kestirim

*Gürültü içinden güç spektrumunu çıkarmak: periodogram, Welch ortalaması ve AR modelleri.*  
Etiket: **SPEKTRAL KESTİRİM** · Lab: **spectrum** · Sahne: 4

### 10 · Sahne 1: Periodogram ve Beklenen Değer (ch10-s1, 88 kelime)

Rastgele bir sürecin güç spektral yoğunluğunu tek bir sonlu kayıttan kestirmek istiyoruz. En doğrudan yöntem periodogramdır: kaydın DFT'sinin karesel büyüklüğünü alıp N'e bölmek. Periodogramın beklenen değeri gerçek spektruma yaklaşır, fakat varyansı kayıt uzunluğundan bağımsız olarak büyük kalır. Yani N'i ne kadar büyütürseniz büyütün, tek bir periodogram gürültülü bir testere dişi görünümünde kalır. Çözünürlük ise N arttıkça iyileşir; bu ikilik spektral kestirimin temel gerilimidir. Çözüm, birbiriyle ilişkisiz birçok tahminin gücünü ortalamaktır. Ortalama alınan segment sayısı arttıkça kestirim gerçek eğriye yaklaşır ama her segmentin kısalması çözünürlüğü feda etmek anlamına gelir.

### 10 · Sahne 2: Welch Yöntemi (ch10-s2, 102 kelime)

Welch yöntemi tam bu ortalama fikrini kullanır. Uzun kaydı üst üste binen K parçaya böler; her parçaya bir pencere uygular, FFT'sini alır ve karesel büyüklükleri ortalar. Böylece varyans yaklaşık K kat azalır ve spektrum pürüzsüzleşir. Karşılığında her parça kısaldığı için frekans çözünürlüğü kötüleşir. Tipik olarak yüzde elli örtüşme ve Hann penceresi kullanılır; örtüşme, kenarlardaki bilgi kaybını telafi eder. Örneğin kırk sekiz kilohertzde bin yirmi dört örnekli parçalar kırk altı nokta dokuz hertzlik çözünürlük verir. Parça uzunluğu ile ortalama sayısı arasındaki seçim, çözünürlük-varyans ödünüdür. Uygulamada örtüşme oranı, pencere türü ve FFT uzunluğu ölçümün amacına göre seçilir; dar bantlı sinyaller için uzun segment gerekir.

### 10 · Sahne 3: Parametrik AR ve Modelleme (ch10-s3, 103 kelime)

Parametrik yöntemler spektrumu doğrudan ölçmek yerine sinyali bir modele uydurur. En yaygın model, günümüz örneğinin geçmiş örneklerin doğrusal birleşimi ile beyaz girişimden oluştuğu otoregresif yani AR modelidir. Oto-korelasyon denklemleri Yule-Walker sistemiyle çözülür; Levinson-Durbin özyinelemesi bu çözümü verimli hesaplar. Elde edilen tümü kutuplu transfer fonksiyonunun kazancı, modelin spektral kestirimi olur. AR modeli özellikle kısa kayıtlarda ve tepe içeren spektrumlarda düşük varyanslı, pürüzsüz sonuç verir. Model derecesi çok küçükse tepeler birleşir, çok büyükse sahte çatallanmalar oluşur; AIC ve BIC ölçütleri dengeyi bulmaya yardım eder. AR modeli gürültülü kısa kayıtlarda tepe frekanslarını daha keskin gösterse de gerçek gürültü tabanını olduğundan düşük gösterebilir; bu yanlılığı unutmamak gerekir.

### 10 · Sahne 4: Çözünürlük ve Uygulamada Spektrum (ch10-s4, 96 kelime)

Spektral kestirimde başarı, zayıf bir tonu gürültü tabanından ayırabilmekle ölçülür. İki yakın tonu ayırmak için kayıt süresinin frekans aralığının tersinden uzun olması gerekir; örneğin yüz hertz arayla iki ton için en az on milisaniyelik kayıt gerekir. Ortalama alırken güçleri ortalamak gerekir; desibel değerlerinin ortalaması yanlı sonuç verir. Pencereleme sızıntıyı bastırır, ortalama varyansı düşürür, AR ise model önyargısı getirir. Gerçek bir spektrum analizörü bu üç aracı birlikte sunar: kullanıcı çözünürlük bandını, ortalama sayısını ve pencere türünü seçerek ölçümünü şekillendirir. Bu nedenle iki spektrum aynı görünse bile farklı pencere ve ortalama ayarlarıyla üretilmiş olabilir; ölçüm notlarını kaydetmek şarttır.

### Mini Test — Bölüm 10

**S1. Tek bir periodogramın kayıt uzunluğu N artırıldığında güç spektral yoğunluk kestirimi için hangisi söylenebilir?**

- A) Varyansı 1/N ile azalır.
- B) Varyansı N’den bağımsız olarak büyük kalır; tahmin tutarsızdır.
- C) Yanlı hale gelir.
- D) Çözünürlüğü kötüleşir.

*Doğru cevap: B* — Periodogramın varyansı spektrumun karesiyle orantılıdır ve N büyüdükçe sıfıra gitmez. Bu yüzden tutarlı kestirim için Welch gibi ortalama yöntemleri kullanılır.

**S2. Welch yönteminde parça uzunluğunu yarıya indirmek neyi değiştirir?**

- A) Çözünürlük iki kat iyileşir, daha az ortalama alınır.
- B) Çözünürlük iki kat kötüleşir, daha fazla parça ortalanarak varyans azalır.
- C) Varyans değişmez, çözünürlük değişmez.
- D) Spektrumda sızıntı tamamen yok olur.

*Doğru cevap: B* — Δf = fs/L olduğundan L yarıya inince kutu genişliği iki kat büyür (çözünürlük kötüleşir); buna karşılık aynı kayıttan daha fazla parça elde edilir ve ortalama varyansı azaltır.

## Bölüm 11 — Haberleşme DSP'sine Köprü

*Karma sinyaller, IQ, dijital aşağı çevirme, eşleşen filtre ve yazılım tanımlı radyonun kapısı.*  
Etiket: **HABERLEŞME KÖPRÜSÜ** · Lab: **iq** · Sahne: 4

### 11 · Sahne 1: Karma Sinyal ve IQ (ch11-s1, 106 kelime)

Gerçek bir sinüzoidi A kosinüs omega t artı fi diye yazarız. Euler özdeşliğiyle bu ifade, karmaşık bir düzlemin gerçek kısmı olarak da görülebilir: reel kısım eşittir I, sanal kısım eşittir Q. Karmaşık gösterimde pozitif ve negatif frekanslar birbirinden ayırt edilebilir; oysa gerçek bir sinyalde spektrum her zaman sıfır etrafında simetriktir. Bu yüzden band geçiren bir sinyalin tüm bilgisini tek bir karmaşık zarf, yani I ve Q çifti taşır. I/Q düzleminde genlik ve faz bir vektörün uzunluğu ve açısı olur; dijital modülasyonların takımyıldızları tam olarak bu düzlemde çizilir. Karmaşık sinyalleri örneklemek için iki gerçek çevirici kanalı kullanılır; kablolu ve kablosuz alıcılarda I ve Q ayrı ayrı sayısallaştırılır.

### 11 · Sahne 2: Dijital Aşağı Çevirme (DDC) (ch11-s2, 97 kelime)

Bir radyo sinyalini taşıyıcı frekansından taban banda indirmenin yolu, onu karmaşık bir üstel ile çarpmaktır. Sayısal kontrollü osilatör kosinüs ve eksi sinüs üretir; girişle çarpım sonucu karmaşık taban bant sinyali elde edilir. Gerçek bir kosinüsle çarpmak iki kopya oluşturur ve bunlardan biri filtreyle zorlukla ayrılır; karmaşık karıştırma ise negatif frekansları doğrudan taşıyarak bu sorunu ortadan kaldırır. Daha sonra alçak geçiren filtre yan bantları temizler ve ondalık indirici örnekleme hızını düşürür. Kaskad yapı, geniş bantlı bir veri akışını işlemeye uygun dar bir banda indirger. Sayısal osilatörün frekansı her an değiştirilebildiği için aynı DDC zinciri farklı kanallara yazılımla yönlendirilebilir.

### 11 · Sahne 3: Eşleşen Filtre ve Darbe Şekillendirme (ch11-s3, 98 kelime)

Beyaz Gauss gürültüsü içinde bilinen bir darbeyi algılamanın en iyi yolu eşleşen filtredir. Dürtü yanıtı, beklenen darbenin ters zamanlı kopyasıdır; çıkış ise darbenin otokorelasyonudur ve tam örnekleme anında en yüksek tepe değerini verir. Böylece işaret-gürültü oranı teorik olarak en büyüklenir. Vericide ise semboller arası girişimi sınırlamak için karekök yükseltilmiş kosinüs gibi darbe şekillendirme filtreleri kullanılır. Alıcıdaki eşleşen filtre ile birlikte toplam yükseltilmiş kosinüs yanıtı oluşur ve göz diyagramı temiz bir açıklık gösterir. Yuvarlanma faktörü bant genişliği ile zaman alanı kuyruğu arasında denge kurar. Göz diyagramı, birçok sembol periyodunun üst üste bindirilmesiyle çizilir; açıklığın genişliği gürültü payının bir göstergesidir.

### 11 · Sahne 4: Sembol Zamanlama ve SDR Zinciri (ch11-s4, 99 kelime)

Alıcı, göndericinin sembol anlarını bilmez; zamanlama kayması göz diyagramını kapatır. Gardner veya erken-geç zamanlama dedektörleri örnekleri doğru anlara kaydırmak için geri beslemeli bir döngü kullanır. Taşıyıcı frekans ve faz kayması da Costas döngüsü gibi yapılarla düzeltilir. Bütün bu zincir yazılım tanımlı radyoda esnek biçimde birleşir: anten, düşük gürültülü yükselteç ve çevirici sonrası ADC, ardından DDC, filtreleme, demodülasyon ve bit kararı. Aynı donanım farklı yazılımlarla FM dinleyebilir, uydu görüntüsü çözebilir ya da bir sayısal standardı demodüle edebilir. RTL-SDR gibi ucuz alıcılar bu devrimin günlük örneğidir. Bu esneklik sayesinde aynı SDR donanımı yeni bir modülasyon standardına yalnızca yazılım güncellemesiyle uyum sağlayabilir.

### Mini Test — Bölüm 11

**S1. Karmaşık taban bant gösteriminin gerçek sinyale göre temel avantajı nedir?**

- A) Daha az bellek kullanır.
- B) Pozitif ve negatif frekansları ayırt edebilir ve bir gerçek band geçiren sinyalin tüm bilgisini tek karmaşık zarfta taşır.
- C) Örnekleme gerektirmez.
- D) Gürültüyü kendiliğinden yok eder.

*Doğru cevap: B* — Gerçek sinyalin spektrumu simetriktir; karmaşık sinyalde ise pozitif ve negatif frekanslar bağımsızdır. Böylece I/Q çifti genlik ve fazı birlikte taşır ve DDC tek kopya üretir.

**S2. AWGN kanalında bilinen bir darbe için eşleşen filtrenin dürtü yanıtı nasıl seçilir?**

- A) Darbenin aynısı: h[n] = s[n]
- B) Darbenin ters zamanlı kopyası: h[n] = s[N−1−n]
- C) Birim dürtü: h[n] = δ[n]
- D) Sabit katsayılı pencere: h[n] = 1/N

*Doğru cevap: B* — Eşleşen filtre çıkışı s[n]’in otokorelasyonunu verir; h[n] = s[N−1−n] seçimi örnekleme anında çıkış SNR’ını en büyükler.

## Bölüm 12 — Donanımda DSP ve Gerçek Zaman

*Sayıların bit genişliği, MAC birimleri, gecikme bütçesi ve sinyal zincirinden yazılım tanımlı radyoya.*  
Etiket: **DONANIM & GERÇEK ZAMAN** · Lab: **—** · Sahne: 4

### 12 · Sahne 1: Kayan Nokta ve Sabit Nokta (ch12-s1, 105 kelime)

DSP kodu yazarken sayıları nasıl sakladığımız sonucu doğrudan etkiler. Kayan noktalı gösterim geniş dinamik aralık ve büyük kolaylık sunar; otuz iki bitlik float yaklaşık yedi anlamlı ondalık basamak taşır. Sabit noktalı gösterim ise daha az güç ve daha ucuz donanım karşılığında aralığı kullanıcının seçmesini ister. Q1.15 formatında sayılar eksi bir ile bir eksi iki üzeri eksi on beş arasındadır; en küçük adım yaklaşık otuz mikrobirdir. Çarpma sonucu Q2.30 genişler, toplama ise taşmayı önlemek için koruma bitleri ister. Taşma durumunda sarmalama yerine doyuma alma ve uygun ölçekleme, sağlam sabit noktalı tasarımın anahtarıdır. Katsayı ve çarpım ölçeklemesini baştan doğru planlamak, sonradan ortaya çıkan sessiz taşmaların önüne geçer.

### 12 · Sahne 2: DSP Çekirdekleri ve Ölçekleme (ch12-s2, 100 kelime)

DSP işlemcilerinin kalbi, tek çevrimde çarpıp akümülatöre ekleyen MAC birimidir. Filtre denklemleri ve FFT kelebekleri bu birimi arka arkaya çalıştırır; bu yüzden DSP mimarileri geniş akümülatör, koruma bitleri ve sıfır ek yükümlü döngüler sunar. Değiştirilmiş Harvard mimarisi, komut ve veriyi aynı çevrimde okuyarak MAC'i besler. Dairesel adresleme, kayan pencere erişimini ek maliyet olmadan sağlar. 1983'te tanıtılan TMS32010, 16 bit sabit noktalı DSP ailesinin öncüsüydü; bugün FPGA'lerdeki DSP dilimleri de aynı MAC fikrini 25 çarpı 18 bit çarpıcı ve 48 bit akümülatörle sürdürür. Çok çekirdekli ve vektörel DSP’ler birden fazla MAC birimini aynı anda çalıştırarak saniyede milyarlarca çarpma toplama işlemi gerçekleştirir.

### 12 · Sahne 3: Gerçek Zaman, Gecikme ve Bütçe (ch12-s3, 106 kelime)

Gerçek zamanlı işleme, her örneğin veya bloğun bir sonraki veri gelmeden işlenmesi demektir. Örnek başına çalışmak en düşük gecikmeyi verir ama kesinti yükü getirir; blok işleme ise verimlidir ve blok boyu bölü örnekleme hızı kadar gecikme ekler. Örneğin kırk sekiz kilohertzde altmış dört örnekli blok bir nokta otuz üç milisaniye beklemek anlamına gelir. Buna ADC, hesaplama, DMA ve DAC gecikmeleri eklenir. Gerçek zamanlılık garantisi için en kötü durum çalışma süresi ölçülmeli ve çift tamponlama gibi tekniklerle veri kaybı önlenmelidir. Bütçe aşılırsa ses kesilir veya kontrol döngüsü kararsızlaşır. Bu yüzden gerçek zamanlı bir tasarımda yalnızca ortalama işlem yüküne değil, en kötü durumdaki örnekleme süresine de bakmak gerekir.

### 12 · Sahne 4: Sinyal Zincirinden SDR’ye (ch12-s4, 97 kelime)

Artık baştan sona tüm zinciri kurabiliriz: sensör veya anten, analog koşullandırma ve anti-alias filtre, örnekleme ve çevirme, sayısal filtreleme, olası hız değiştirme, modülasyon ya da demodülasyon ve sonunda DAC veya bit kararı. Bu zincirin her halkasında bu derste öğrendiğimiz kavramlar devreye girer: alias, konvolüsyon, kutuplar, spektrum, süzgeçler ve uyarlanabilirlik. Yazılım tanımlı radyo, bu işlemlerin mümkün olduğunca çoğunu yazılıma taşıyarak radyoyu güncellenebilir bir platforma dönüştürür. İşitme cihazlarından tıbbi ultrasona, radardan 5G modemlere kadar aynı dil konuşulur. Sıradaki adım, bir laboratuvarı kendi probleminizle denemeye başlamaktır. Bu dersi bitirdiğinizde bir sinyali örnekleyip spektrumuna bakabilir, filtresini tasarlayabilir ve kararlılığını test edebilirsiniz.

### Mini Test — Bölüm 12

**S1. Q1.15 sabit noktalı formatta en küçük temsil edilebilir adım (LSB) kaçtır?**

- A) 2⁻⁸ ≈ 0,0039
- B) 2⁻¹² ≈ 0,00024
- C) 2⁻¹⁵ ≈ 0,0000305
- D) 2⁻³² ≈ 1,2×10⁻¹⁰

*Doğru cevap: C* — Q1.15’te işaret için 1, kesir için 15 bit ayrılır; adım 2⁻¹⁵ ≈ 3,05×10⁻⁵, aralık [−1, 1 − 2⁻¹⁵]’tir.

**S2. 48 kHz örneklemede 64 örnekli bloklarla çalışan bir sistemde yalnızca blok toplama gecikmesi ne kadardır?**

- A) 0,33 ms
- B) 1,33 ms
- C) 3,2 ms
- D) 13,3 ms

*Doğru cevap: B* — Blok süresi = 64 / 48000 = 1,333 ms. Bu, hesaplama ve çevirici gecikmelerine eklenecek alt sınırdır.

---

**Toplam:** 13 bölüm, 53 sahne, 5356 kelime anlatım.
