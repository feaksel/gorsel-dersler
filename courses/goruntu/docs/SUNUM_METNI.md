# Sıfırdan Görüntüye — Pikselden SAR'a · Sunum Metni

> Bu dosya `src/data/chapters/ch00.js–ch12.js` içeriğinden otomatik üretildi. Toplam **13 bölüm**, **54 sahne**, **26 quiz sorusu**. Seslendirme metniyle birebir aynıdır.

## Bölüm 00 — Görüntü Nedir?

*AÇILIŞ · 3 sahne · Lab: —*

> Bir ekrana güvenle bakmadan önce, ekrandaki sayıların ve o sayıları algılayan gözün hikâyesi.

### 00-1 · Pikselin Doğuşu (`ch00-s1`, 93 kelime)

Bir fotoğrafa baktığınızda renkler ve biçimler görürsünüz; bilgisayar ise yalnızca sayılar görür. Görüntü, iki boyutlu bir ışık şiddeti fonksiyonudur: yatay ve düşey koordinatların her birine düşen parlaklık. Bu fonksiyonu satırlara ve sütunlara bölmek örnekleme, her örneğin şiddetini sonlu sayıda basamağa yuvarlamak ise kuantizasyondur. Ortaya çıkan en küçük kareye piksel diyoruz. Sekiz bitlik gri bir görüntüde her piksel sıfır ile iki yüz elli beş arasında bir tamsayıdır; sıfır siyah, iki yüz elli beş beyazdır. Peki bu sayılar neden bu kadar önemli? Çünkü görüntü işlemenin bütün araçları, sonunda bu sayı dizisi üzerinde yapılan hesaplardan ibarettir.

### 00-2 · Göz, Işık ve Sensör (`ch00-s2`, 91 kelime)

İnsan gözü bir kamera değil, son derece uyum sağlayan bir algı sistemidir. Retinadaki çubuk hücreler düşük ışıkta parlaklığı, koni hücreler ise üç farklı dalga boyunda rengi algılar. Bu yüzden parlaklığa göre çok daha geniş bir aralıkta, logaritmik bir duyarlılıkla görürüz. Dijital kameralar ise sensör üzerindeki milyonlarca fotoselden ışığı elektronik yüke çevirir. Tek bir sensör hücresi renk görmez; üzerine yerleştirilen kırmızı, yeşil ve mavi filtrelerden oluşan Bayer mozaiği renk bilgisini yakalar ve interpolasyonla tam renkli görüntüye dönüştürülür. Gözün dinamik aralığı ile sensörün bit derinliği arasındaki fark, görüntü işlemenin en temel gerilimlerinden biridir.

### 00-3 · Kısa Bir Görüntü Tarihi (`ch00-s3`, 85 kelime)

Görüntüyü yakalama fikri neredeyse iki yüzyıllık bir serüvendir. Bin sekiz yüz yirmi altıda Niépce, penceresinden bakan görüntüyü saatler süren bir pozlamayla karanlık kutuda sabitledi. Yüz yıl sonra telefon icat edildi, ardından televizyon görüntüyü elektronik olarak taşımayı öğrendi. Bin dokuz yüz elli yedide Russell Kirsch, oğlunun fotoğrafını tarayıp yüz yetmiş altı çarpı yüz yetmiş altı piksellik ilk dijital görüntüyü elde etti. Peşinden uydular, tıbbi görüntüleme, radar ve derin öğrenme geldi. Bugün aynı sayı dizileri hem bir telefon fotoğrafını hem de bir okyanusun yer kabuğu hareketini gözlemliyor.

### Mini Test — Bölüm 00

**S1. Dijital bir görüntüde "örnekleme" ve "kuantizasyon" sırasıyla neyi ifade eder?**

- A) Renk uzayını dönüştürmeyi ve görüntüyü sıkıştırmayı
- B) Görüntüyü satır–sütun ızgarasına bölmeyi ve her örneğin şiddetini sonlu basamaklara yuvarlamayı
- C) Kontrastı artırmayı ve gürültüyü azaltmayı
- D) Sensörü temizlemeyi ve lensi odaklamayı

*Doğru: B* — Örnekleme uzayı ayrıklaştırır (M×N piksel), kuantizasyon ise her örneğin genliğini 2^B basamağa yuvarlar. İkisi birlikte analog ışığı sayısal piksele dönüştürür.

**S2. 8 bitlik gri bir görüntüde bir pikselin alabileceği değer aralığı ve toplam gri seviye sayısı nedir?**

- A) 1–8 arası, 8 seviye
- B) 0–255 arası, 256 seviye
- C) 0–100 arası, 101 seviye
- D) −128 ile +127 arası, 256 seviye

*Doğru: B* — 8 bit ile 2⁸ = 256 farklı değer kodlanır; işaretsiz gösterimde bunlar 0 (siyah) ile 255 (beyaz) arasındadır.


## Bölüm 01 — Piksel, Renk ve Uzay

*TEMELLER · 4 sahne · Lab: piksel*

> Sayıların tuvali: bit derinliği, renk uzayları, gama ve uzamsal frekans kavramı.

### 01-1 · Sayıların Tuvali (`ch01-s1`, 101 kelime)

Bir görüntünün bellekte kapladığı yer, iki sayının çarpımıyla belirlenir: piksel sayısı ve piksel başına bit derinliği. On iki megapiksellik bir fotoğraf, kırmızı, yeşil ve mavi kanalın her biri sekiz bitse toplam otuz altı megabayt ham veri demektir. Bit derinliği düştükçe basamaklar kabalaşır ve yumuşak geçişlerde bantlaşma ortaya çıkar. Tek bitlik bir görüntüde yalnızca siyah ve beyaz vardır; dört bit on altı gri tonu verir; on altı bit ise tıbbi görüntülerde gölgelerin içini görmemizi sağlar. Çözünürlük ise ayrıntı sınırını belirler: aynı sahneyi daha az pikselle kaydettiğinizde ince dokular kaybolur. Görüntü işlemeye başlamadan önce verinizin kaç bit ve kaç piksel olduğunu bilmek zorundasınız.

### 01-2 · RGB Küpünden HSV’ye (`ch01-s2`, 93 kelime)

İnsan gözü üç tür koni hücresiyle rengi kırmızı, yeşil ve mavi bileşenlerin karışımı olarak algılar. Bu yüzden ekranlar ve kameralar RGB uzayında çalışır. Üç kanal birer eksen olursa renkler bir küpün içinde yer alır; küpün köşegeni gri tonlarıdır. Ancak bir görüntüdeki nesneyi renkli olarak seçmek istediğinizde RGB elverişsizdir, çünkü ışık değişince üç kanal birden değişir. HSV uzayı rengi ton, doygunluk ve parlaklık olarak ayırır: ton rengin cinsini, doygunluk canlılığını, değer ise aydınlığını söyler. Böylece bir meyvenin ton aralığına göre seçilmesi kolaylaşır. Dönüşüm formülleri tersinirdir; ancak HSV, algısal olarak tam düzgün bir uzay değildir.

### 01-3 · Gama ve İnsan Gözü (`ch01-s3`, 102 kelime)

İnsan gözü parlaklıktaki değişimleri doğrusal değil, yaklaşık logaritmik algılar. Karanlık bir odadaki küçük bir ışık çok belirgin gelirken, parlak bir gündüz sahnesinde aynı miktar ışık fark edilmez. Bu yüzden kameralar ve ekranlar ışığı gama adı verilen bir kuvvet yasasıyla kodlar. Standart sRGB gama değeri yaklaşık iki virgül ikidir; yani kodlanmış bir değerin düşük seviyeleri, doğrusal ışığa göre çok daha geniş bir aralığı temsil eder. Görüntü işleme yaparken bulanıklaştırma, filtreleme ve parlaklık ekleme gibi işlemleri doğrusal ışıkta yapmak fiziksel olarak doğrudur. Gama kodlu bir görüntüyü doğrudan ortalamak koyu tonlarda yanlış sonuç verir. Bu ayrımı gözden kaçırmak, yeni başlayanların en sık yaptığı hatalardan biridir.

### 01-4 · Uzamsal ve Frekans Dünyası (`ch01-s4`, 97 kelime)

Bir görüntüye iki farklı gözlükle bakabiliriz. Uzamsal alanda pikseller komşularıyla yan yana durur; kenarlar, lekeler ve dokular burada görünür. Frekans alanında ise görüntü, farklı hızlarda salınan iki boyutlu dalgaların toplamı olarak temsil edilir. Alçak frekanslar yavaş değişen genel biçimleri ve aydınlatmayı, yüksek frekanslar ise ince ayrıntıları, kenarları ve gürültüyü taşır. Bu ikili bakış çok güçlüdür: uzamsal alanda karmaşık görünen bir filtreleme işlemi, frekans alanında spektrumu bir maske ile çarpmaya dönüşür. Görüntüyü sıkıştıran JPEG gibi yöntemler de tam olarak bu ilkeyi kullanır; gözün daha az duyarlı olduğu yüksek frekansları atar. Şimdi her iki dünyayı da adım adım kuracağız.

### Mini Test — Bölüm 01

**S1. 4000 × 3000 piksellik, 24 bit (RGB, 8 bit/kanal) sıkıştırılmamış bir görüntü kaç MB yer kaplar?**

- A) 12 MB
- B) 24 MB
- C) 36 MB
- D) 72 MB

*Doğru: C* — 12.000.000 piksel × 3 bayt = 36.000.000 bayt ≈ 36 MB (onluk MB). Bit cinsinden 12 MP × 24 bit = 288 Mbit.

**S2. Görüntüdeki aydınlatma değişiminden bağımsız olarak yalnızca rengin cinsine göre seçim yapmak için hangi renk uzayı en uygundur?**

- A) RGB
- B) HSV (Ton–Doygunluk–Değer)
- C) Gri seviye
- D) Bit düzlemi

*Doğru: B* — HSV’de ton (H) rengin cinsini ayrı bir eksende tutar; parlaklık (V) değişse bile ton aralığı görece sabit kalır. RGB’de ise ışık değişince üç kanal birlikte kayar.


## Bölüm 02 — Noktasal İşlemler ve Histogram

*NOKTA İŞLEMLERİ · 4 sahne · Lab: piksel*

> Her pikseli yalnızca kendi değeriyle dönüştürmek: seviye, kontrast, gama ve histogram.

### 02-1 · Seviye ve Kontrast (`ch02-s1`, 91 kelime)

Noktasal işlemlerin en yalın hali, her pikselin yeni değerini yalnızca kendi eski değerinden hesaplar. Doğrusal bir dönüşümde çıkış, girişin bir katsayıyla çarpımı artı bir kaydırmadır. Çarpım kontrastı, kaydırma ise parlaklığı değiştirir. Bu çok basit formül, bir arama tablosuyla yani her giriş değeri için sonucun önceden yazıldığı bir tabloyla da uygulanabilir; böylece görüntü işleme donanımda tek geçişte yapılır. Ancak dikkat: katsayı büyükse parlak pikseller doyuma ulaşıp beyaza kırpılır, koyu pikseller ise siyaha yapışır. Kırpılan bilgi geri getirilemez. Bu yüzden seviye ayarlarını yaparken histogramın iki ucunu da izlemek, sadece görüntünün ortasına bakmamak gerekir.

### 02-2 · Gama Düzeltme (`ch02-s2`, 100 kelime)

Gama, basitçe çıkışın girişin bir kuvvetiyle hesaplanmasıdır: değer bölü iki yüz elli beş, gama üssü alınır ve yeniden ölçeklenir. Gama birden küçükse koyu tonlar aydınlanır, gölgelerdeki ayrıntı ortaya çıkar. Gama birden büyükse görüntü koyulaşır ve parlak bölgeler sıkışır. Ekranlarda gama düzeltmesi, hem kodlama hem algılama eğrisini birbirini dengeleyecek biçimde uygulanır. Ancak yanlış gama ile gösterilen bir görüntüde kenarlar yumuşar ya da gölgeler kaba görünür. Bilgisayarlı görüde gama bilinçli bir veri artırma aracıdır: düşük ışıklı güvenlik kameralarında veya tıbbi röntgende koyu bölgeleri görünür kılmak için hafif bir gama düzeltmesi uygulanır. Bu dönüşüm tekildir, yani her piksel bağımsız işlenir ve çok hızlıdır.

### 02-3 · Histogram Eşitleme (`ch02-s3`, 95 kelime)

Histogram, bir görüntüde her gri seviyeden kaç piksel bulunduğunu gösteren sayımdır. Bir görüntü düşük kontrastlıysa pikseller histogramın dar bir bölgesine sıkışmıştır. Histogram eşitleme, kümülatif dağılım fonksiyonunu kullanarak her seviyeyi daha geniş bir aralığa yayar. Böylece kullanılan yoğunluk seviyeleri neredeyse tüm aralığa dağılır ve kontrast belirgin biçimde artar. Bu işlem doğrusal değildir; piksellerin sırasını değiştirmez ama aralarındaki farkları yeniden düzenler. Düzgün dağılımlı bir histogram elde etmek her zaman görsel olarak en iyi sonucu vermez: gürültü de güçlenebilir, ten rengi gibi doğal tonlar bozulabilir. Yine de eşitleme, bilimsel görüntülerde ve ön işlemede en sık başvurulan yöntemlerden biridir.

### 02-4 · CLAHE: Yerel Kontrast (`ch02-s4`, 88 kelime)

Klasik histogram eşitleme görüntünün tamamını tek bir istatistikle ele alır; oysa bir kumsal fotoğrafında gökyüzü çok parlakken gölgedeki kayalar çok koyu olabilir. Kontrastı sınırlı adaptif histogram eşitleme, kısaca CLAHE, görüntüyü küçük karolara böler ve her karonun histogramını ayrı ayrı eşitler. Gürültünün aşırı güçlenmesini önlemek için histogram tepe noktaları belirlenen bir sınırda kırpılır ve kırpılan kütle tüm seviyelere dağıtılır. Komşu karolar arasındaki geçişlerin görünmemesi için sonuçlar bilineer interpolasyonla birleştirilir. Bu yöntem günümüzde tıbbi görüntülerden termal kameralara, gece görüşünden cilt analizine kadar çok geniş bir uygulama alanında standart haline gelmiştir.

### Mini Test — Bölüm 02

**S1. 8 bitlik bir görüntüye s = 1,5·r + 20 dönüşümü uygulanıyor. Giriş değeri 200 olan bir pikselin çıkışı ne olur?**

- A) 300
- B) 255 (doyuma kırpılır)
- C) 200
- D) 320

*Doğru: B* — 1,5 × 200 + 20 = 320; 8 bit işaretsiz aralığın üst sınırı 255 olduğundan değer 255’e kırpılır. Bu kırpma, parlak bölgelerde ayrıntının kalıcı kaybı demektir.

**S2. Histogram eşitlemenin temel amacı ve hesabında kullanılan araç nedir?**

- A) Görüntüyü bulanıklaştırmak için Gauss çekirdeği
- B) Kontrastı yaymak için kümülatif dağılım fonksiyonunu dönüşüm eğrisi olarak kullanmak
- C) Gürültüyü silmek için medyan filtresi
- D) Renkleri HSV’ye çevirmek için ton formülü

*Doğru: B* — Eşitleme, normalize kümülatif histogramı (CDF) gri seviye dönüşüm fonksiyonu olarak kullanır; yoğunluklar düzgün dağılıma yaklaşır ve kullanılan seviyeler geniş bir aralığa yayılır.


## Bölüm 03 — Konvolüsyon ve Uzamsal Filtreler

*UZAMSAL FİLTRELER · 5 sahne · Lab: konvolusyon*

> Piksellerin komşularıyla konuşması: çekirdekler, bulanıklaştırma, keskinleştirme ve medyan.

### 03-1 · Komşuluk ve Kernel (`ch03-s1`, 89 kelime)

Bir pikselin değerini yalnızca kendisiyle değil, komşularıyla birlikte hesaplamak görüntü işlemenin büyük sıçramasıdır. Bunun aracı küçük bir ağırlık matrisi, yani çekirdektir. Çekirdek görüntünün üzerinde kaydırılır; her konumda altındaki pikseller ağırlıklarla çarpılır, toplanır ve merkeze yazılır. Bu işleme konvolüsyon ya da pratikte korelasyon denir. Çekirdeğin boyutu, örneğin üç çarpı üç veya beş çarpı beş, filtrenin kaç komşuyu gördüğünü belirler. Ağırlıkların toplamı genellikle birdir; böylece düz bir bölgenin parlaklığı değişmez. Ağırlıkların dağılımı filtrenin karakterini belirler: merkez yüksekse keskinleştirir, komşular eşitse bulanıklaştırır. Şimdi bu küçük matrisin nasıl güçlü bir araç olduğunu göreceğiz.

### 03-2 · Ortalama ve Gauss Bulanıklık (`ch03-s2`, 96 kelime)

En basit bulanıklaştırma, çekirdekteki tüm ağırlıkları eşit alan ortalama filtresidir. Komşuların ortalaması gürültüyü azaltır ama kenarları da yumuşatır ve dikdörtgen biçimli izler bırakır. Gauss çekirdeği ise ağırlıkları merkezden uzaklaştıkça yumuşak biçimde azaltır. İki boyutlu Gauss, standard sapması sigma olan bir çan eğrisinin örneklenmesidir; küçük sigma ince ayrıntıları korur, büyük sigma geniş bölgeleri düzleştirir. Gauss filtresi ayrıştırılabilir: iki boyutlu işlem önce yatay sonra düşey bir boyutlu iki geçişle aynı sonucu verir. Ölçek uzayı fikri de buradan doğar; bir görüntüyü farklı sigma değerleriyle bulanıklaştırıp çıkararak farklı büyüklükteki yapıları bulabilirsiniz. Kenar dedektörlerinin neredeyse tamamı işe bir Gauss bulanıklaştırmayla başlar.

### 03-3 · Keskinleştirme ve Laplastiyen (`ch03-s3`, 99 kelime)

Bulanıklaştırmanın tersi keskinleştirmektir. Görüntünün bulanık bir kopyasını çıkarırsanız geriye yalnızca yüksek frekanslı ayrıntılar, yani kenarlar kalır. Bu farkı orijinal görüntüye belli bir katsayıyla geri eklersek kenarlar güçlenir; bu yönteme bulanıklığı giderme maskesi, yani unsharp masking denir. Laplastiyen operatörü ise ikinci türeve dayanır ve tek bir çekirdekle dört ya da sekiz komşu yönündeki eğriliği ölçer. Çekirdeğin toplamı sıfırdır; düz bölgelerde yanıt vermez, kenarlarda ve noktalarda güçlü tepki üretir. Görüntüden Laplastiyenin bir katını çıkarmak da keskinleştirme yapar. Ancak aşırı dozda keskinleştirme gürültüyü de büyütür ve kenarların çevresinde parlak koyu halkalar oluşturur. Bu yüzden keskinleştirme her zaman ölçülü ve gürültüyle birlikte değerlendirilmelidir.

### 03-4 · Medyan ve Kenar Koruma (`ch03-s4`, 103 kelime)

Ortalama ve Gauss filtreleri, görüntüdeki tuz biber gürültüsü gibi ani uç değerleri çevreye yayarak lekeler bırakır. Medyan filtresi ise çekirdekteki pikselleri büyüklük sırasına dizer ve ortadaki değeri seçer. Tek bir aşırı parlak ya da karanlık piksel sıralamada uca düşer ve ortancayı etkilemez; bu yüzden tuz biber gürültüsünü neredeyse tamamen siler. Dahası medyan bir kenarı bulanıklaştırmaz, keskinliğini korur. Çünkü kenarın iki yanındaki değerler ayrı kümelerde kalır. Bununla birlikte medyan doğrusal bir işlem değildir; ince çizgileri ve köşeleri aşındırabilir. Kenar koruyan yumuşatmanın modern örnekleri çift taraflı filtre, Gauss olmayan yönlendirilmiş filtreler ve günümüzde öğrenilmiş ağlardır. Ama medyan, sadeliği ve dayanıklılığıyla hâlâ vazgeçilmez bir temel taşıdır.

### 03-5 · Sınırlar, Dolgu ve Ayrılabilirlik (`ch03-s5`, 110 kelime)

Çekirdek görüntünün kenarına geldiğinde komşularının bir kısmı dışarıda kalır. Bu durumda sıfır dolgu, kenar pikselinin kopyalanması veya içeri doğru yansıtma gibi dolgu yöntemlerinden biri seçilmelidir. Yanlış dolgu, kenarlarda koyu ya da parlak çerçeveler oluşturur. Ayrıca ağırlıkların toplamını kontrol etmek gerekir; toplam birden farklıysa görüntü genel olarak kararır veya parlar. Büyük çekirdeklerde maliyet hızla artar: K çarpı K bir çekirdek piksel başına K kare çarpma gerektirir. Ancak Gauss gibi ayrıştırılabilir çekirdekler iki adet K elemanlı geçişe indirgenebilir ve maliyet K kareden iki K'ya düşer. Örneğin on beş çarpı on beş bir Gauss çekirdeği yüz seksen işlem yerine otuz işlemle uygulanabilir. Bu küçük ayrıntı, gerçek zamanlı görüntü işlemede devasa bir hız kazancıdır.

### Mini Test — Bölüm 03

**S1. Tüm ağırlıkları 1/16 olan 4×4 ortalama filtresi yerine 3×3 Gauss çekirdeği [1 2 1; 2 4 2; 1 2 1]/16 kullanmanın temel farkı nedir?**

- A) Gauss çekirdeği merkeze daha yakın piksellere daha yüksek ağırlık verir; sonuç daha yumuşak ve yön bağımsız bulanıklaşır.
- B) Gauss çekirdeği görüntüyü keskinleştirir.
- C) Ortalama filtresi gürültüyü hiç azaltmaz.
- D) Gauss çekirdeği yalnızca ikili görüntülerde çalışır.

*Doğru: A* — Gauss ağırlıkları merkezden uzaklaştıkça azalır (1-2-1 / 2-4-2 örüntüsü), bu da kutu filtresindeki sert kesilmeyi ve yönlü izleri önler.

**S2. Görüntüde rastgele tek piksellik beyaz ve siyah noktalar (tuz–biber gürültüsü) varsa hangi filtre en uygundur?**

- A) 3×3 ortalama filtresi
- B) 3×3 Gauss filtresi
- C) 3×3 medyan filtresi
- D) Laplastiyen filtresi

*Doğru: C* — Medyan, komşuluk içindeki uç değerleri sıralamada görmezden gelir; tuz–biber noktalarını silerken kenarları da büyük ölçüde korur. Doğrusal filtreler bu noktaları çevreye yayar.


## Bölüm 04 — Frekans Alanında Görüntü

*FREKANS ALANI · 5 sahne · Lab: fft*

> İki boyutlu Fourier dönüşümü, spektrum, maske filtreleri, çentik filtreler ve homomorfik aydınlatma düzeltme.

### 04-1 · İki Boyutlu Fourier (`ch04-s1`, 101 kelime)

Fourier dönüşümü, bir sinyali farklı frekanslardaki sinüzoidlerin toplamı olarak yazmamızı sağlar. Bir görüntüde bu fikir iki boyuta genişler: her frekans çifti, yatay ve düşey yönde belirli bir hızda salınan iki boyutlu bir dama desenidir. İki boyutlu ayrık Fourier dönüşümü, görüntüdeki her pikseli bu temel desenlerle çarpıp toplayarak her frekansın ne kadar güçlü olduğunu bulur. Sonuç karmaşık bir sayıdır: genliği o frekansın ne kadar enerji taşıdığını, fazı ise o desenin uzayda nereye kaydığını söyler. Faz bilgisini atarsanız görüntünün yapısını kaybedersiniz; genliği değiştirmek ise görüntüyü bozmadan doku ve aydınlatmayı değiştirmenize olanak tanır. Doğrudan hesap çok pahalıdır, bu yüzden pratikte hızlı Fourier dönüşümü kullanılır.

### 04-2 · Merkezlenmiş Spektrum (`ch04-s2`, 96 kelime)

Ham Fourier spektrumunda sıfır frekans, yani görüntünün ortalama parlaklığı sol üst köşede durur ve yüksek frekanslar dört kenara yayılır. Görsel olarak anlamlı bir spektrum için köşeleri merkeze taşıyan bir kaydırma yapılır; buna fftshift denir. Spektrumun genliği çok geniş bir aralığa yayıldığından ekranda göstermek için logaritması alınır. Merkezdeki parlak nokta ortalama aydınlatmadır; merkezden dışarı doğru gidildikçe daha ince ayrıntılar ve yönlü kenarlar belirir. Yatay kenarlar düşey eksende, düşey kenarlar yatay eksende parlak çizgiler oluşturur. Gerçek bir fotoğrafın spektrumu genellikle merkezden uzaklaştıkça yavaşça sönen bir bulut gibidir. Bu deseni okumayı öğrenmek, görüntüdeki bozulmaları teşhis etmenin en hızlı yoludur.

### 04-3 · Frekans Alanında Filtreleme (`ch04-s3`, 105 kelime)

Frekans alanında doğrusal bir filtre uygulamak, spektrumu bir maske fonksiyonuyla çarpmaktan ibarettir. Alçak geçiren maske merkezi açık bırakır ve yüksek frekansları söndürür; sonuç bulanıklaşmış bir görüntüdür. Yüksek geçiren maske merkezi kapatır ve kenarları, dokuları, gürültüyü öne çıkarır. Maske eğrisi seçimi sonucu belirler: ideal filtre keskin bir kesme yapar ama uzamsal alanda halka biçimli salınımlar, yani Gibbs olayı üretir. Gauss filtresi pürüzsüz bir geçiş sunar ve halka üretmez. Butterworth filtresi ise derece parametresiyle ideal ile Gauss arasında ayarlanabilir bir keskinlik sağlar. Bant geçiren ve bant söndüren maskeler belirli bir doku ölçeğini vurgulamak veya atmak için kullanılır. Filtre tasarımı, görüntünün hangi ölçeklerini tutmak istediğinize dair bir karardır.

### 04-4 · Periyodik Gürültü ve Çentik Filtre (`ch04-s4`, 104 kelime)

Bazı görüntü bozulmaları uzamsal alanda garip görünür ama frekans alanında son derece düzenlidir. Örneğin bir tarayıcı motorundan veya elektrik hattından gelen periyodik parazit, görüntüde dalga benzeri bir desen oluşturur. Bu desenin Fourier spektrumunda merkeze göre simetrik, birbirinden ayrık iki parlak nokta olarak göründüğünü görmek çok kolaydır. O noktaları küçük dairesel maskelerle söndürmek, yani çentik filtre uygulamak, görüntüyü neredeyse hiç bozmadan deseni yok eder. Aynı mantıkla düzenli dokuları, yarı tonlu baskı ızgaralarını veya sensör satır gürültüsünü de hedefleyebilirsiniz. Ancak çentik genişliğini fazla büyütmek, o frekansın çevresindeki gerçek görüntü enerjisini de siler ve bulanıklık yaratır. Filtrelemede her zaman hedef ile yan etki arasında bir denge vardır.

### 04-5 · Homomorfik Filtre (`ch04-s5`, 90 kelime)

Birçok gerçek görüntüde ışık kaynağı düzgün dağılmaz: bir taraf parlak, öteki taraf gölgeli olur. Bu tür bozulmayı iki bileşenin çarpımı olarak modelleyebiliriz: yavaş değişen aydınlatma ve nesnelerin yansıtma özelliği. Logaritma almak çarpımı toplama çevirir; böylece bileşenler frekans alanında ayrılabilir. Aydınlatma alçak frekanslarda, ayrıntılar ve yansıtma yüksek frekanslarda toplanır. Homomorfik filtre, alçak frekansları bastırıp yüksek frekansları güçlendiren bir maske uygular ve sonunda üstel alarak görüntüyü geri döndürür. Sonuç, dengesiz ışığın düzeldiği ve koyu bölgelerdeki ayrıntıların belirdiği bir görüntüdür. Bu fikir, ışığın çarpımsal gölgelemesini tersine çevirme amacıyla Oppenheim ve arkadaşları tarafından geliştirilmiştir.

### Mini Test — Bölüm 04

**S1. Spektrumda merkeze göre simetrik iki parlak nokta görüyorsunuz. Bu büyük olasılıkla neyin işaretidir ve nasıl giderilir?**

- A) Genel bulanıklığın; Gauss alçak geçiren filtreyle
- B) Periyodik bir gürültünün; o noktalara uygulanan çentik (notch) filtreyle
- C) Yüksek kontrastın; histogram eşitlemeyle
- D) Renk kaymasının; RGB’den HSV’ye geçişle

*Doğru: B* — Uzamsal alanda periyodik bir desen, spektrumda DC dışında eşlenik simetrik iki keskin tepe oluşturur. Küçük dairesel çentik maskeleri o frekansı söndürür.

**S2. Homomorfik filtrede logaritma neden kullanılır?**

- A) Görüntünün çözünürlüğünü artırmak için
- B) Aydınlatma ile yansıtmanın çarpımını toplama dönüştürüp frekansta ayrıştırılabilir hale getirmek için
- C) Renkleri gri seviyeye çevirmek için
- D) FFT’yi daha hızlı çalıştırmak için

*Doğru: B* — f = i·r çarpımı log alınınca ln f = ln i + ln r olur. Alçak frekanslı aydınlatma ile yüksek frekanslı yansıtma toplamsal olarak ayrılır, maske uygulanır ve exp ile geri dönülür.


## Bölüm 05 — Görüntü Restorasyonu

*RESTORASYON · 4 sahne · Lab: —*

> Bozulmayı modellemek ve geri çevirmek: bulanıklık, gürültü, ters filtre ve Wiener filtresi.

### 05-1 · Bulanıklık Modelleri (`ch05-s1`, 92 kelime)

Görüntü restorasyonu, bozulmuş bir görüntüyü temizlemekten çok, bozulma sürecini modelleyip onu matematiksel olarak geri çevirmeye çalışır. En yaygın bozulma bulanıklıktır ve doğrusal bir sistemle modellenir: keskin görüntü, sistemin dürtü yanıtıyla konvolüsyona girer. Kamera sarsıntısı hareket bulanıklığı, odak hatası Gauss bulanıklığı, hareketli bir nesne ya da uzun pozlama ise yönlü bulanıklık üretir. Frekans alanında bu konvolüsyon basitçe çarpmaya dönüşür: bulanık spektrum, keskin spektrum ile optik transfer fonksiyonunun çarpımıdır. Dolayısıyla restorasyon, bilinen ya da tahmin edilen bu fonksiyonu tersine çevirme problemidir. Zorluk, fonksiyonun yüksek frekanslarda sıfıra yaklaşması ve oradaki bilginin neredeyse tamamen silinmiş olmasıdır.

### 05-2 · Gürültü Modelleri (`ch05-s2`, 101 kelime)

Gerçek görüntülerde bulanıklığa eşlik eden bir de gürültü vardır. Gauss gürültüsü, sensörün elektronik ısıl dalgalanmalarından doğar ve parlaklıktan bağımsızdır. Tuz biber gürültüsü, bozuk piksellerin rastgele en yüksek ya da en düşük değere sıçramasıdır. Poisson gürültüsü ise foton sayımının istatistiğinden gelir; parlak bölgelerde mutlak dalgalanma büyür, bu yüzden düşük ışıkta belirgindir. Radar görüntülerinde ise gürültü toplamsal değil çarpımsaldır: her piksel, dokunun kendi rastgele yansımasıyla çarpılır ve buna benek gürültüsü denir. Doğru restorasyon yöntemini seçmek için gürültünün türünü bilmek şarttır; çünkü bir modele göre en iyi olan filtre başka bir modelde kötü sonuç verebilir. Gürültüyü azaltmak ile ayrıntıyı korumak arasındaki ödünleşim restorasyonun kalbidir.

### 05-3 · Ters Filtre ve Sınırı (`ch05-s3`, 102 kelime)

Bulanıklığı geri çevirmenin en doğrudan yolu, frekans alanında optik transfer fonksiyonuna bölmektir: ters filtre. Kuramsal olarak bu, orijinal görüntüyü tam olarak geri getirmelidir. Ancak pratikte işler ters gider. Bozulma fonksiyonu yüksek frekanslarda küçüldükçe ona bölmek o frekanslardaki gürültüyü devasa bir katsayıyla büyütür. Sonuçta görüntü bulanıklıktan kurtulmaz, aksine çizgili ve lekeli bir gürültü denizine dönüşür. Ayrıca sıfıra çok yakın değerlere bölmek sayısal kararsızlığa yol açar. Bu yüzden pratik ters filtrede ya küçük bir sıfır eklenir ya da bölme yalnızca güvenilir frekans bandında yapılır. Ters filtrenin başarısızlığı, restorasyonu bir optimizasyon problemi olarak yeniden düşünmemizi gerektirmiştir: bozulmayı açıklayan ama gürültüyü patlatmayan en iyi kestirim nedir?

### 05-4 · Wiener Filtresi (`ch05-s4`, 95 kelime)

Wiener filtresi bu soruyu istatistiksel bir ölçütle yanıtlar: orijinal görüntü ile restorasyon arasındaki ortalama karesel hatayı en aza indirmeye çalışır. Frekans alanındaki formülü zarif bir uzlaşmadır: bulanıklığın eşleniğini, bozulma gücü ile gürültü-görüntü güç oranının toplamına böler. Gürültü yoksa veya gürültü-görüntü oranı sıfırsa filtre ters filtreye dönüşür. Gürültü baskınsa filtre yüksek frekansları otomatik olarak söndürür ve gürültüyü patlatmak yerine görüntüyü yumuşatır. Pratikte güç oranı bilinmediği için tek bir sabit kullanılır; bu düzenlemeli ters filtre, özellikle hareket bulanıklığı ve Gauss bulanıklığında etkileyicidir. Ardından Richardson-Lucy gibi yinelemeli yöntemler ve öğrenilmiş günümüz ağları da aynı dengeyi farklı biçimlerde kurar.

### Mini Test — Bölüm 05

**S1. Ters filtre neden yüksek frekanslarda başarısız olur?**

- A) Yüksek frekanslarda görüntüde hiç ayrıntı yoktur.
- B) Optik transfer fonksiyonu yüksek frekanslarda küçüldüğü için bölme işlemi gürültüyü aşırı büyütür.
- C) FFT yalnızca alçak frekansları hesaplayabilir.
- D) Ters filtre yalnızca renkli görüntülerde çalışır.

*Doğru: B* — Bulanıklık yüksek frekansları zayıflatır; H(u,v) küçüldükçe G/H oranındaki gürültü bileşeni 1/H ile patlar. Wiener filtresi bu büyümeyi gürültü-görüntü oranıyla dizginler.

**S2. Wiener filtresinde gürültü-görüntü güç oranı K → 0 olduğunda filtre hangi sınıra yaklaşır?**

- A) Alçak geçiren Gauss filtresine
- B) Ters filtreye
- C) Medyan filtresine
- D) Histogram eşitlemeye

*Doğru: B* — W = H* / (|H|² + K) ifadesinde K = 0 olursa W = H*/|H|² = 1/H olur; yani gürültüsüz durumda ideal ters filtreye indirgenir.


## Bölüm 06 — Morfoloji ve Şekil

*MATEMATİKSEL MORFOLOJİ · 4 sahne · Lab: morfo*

> Kümeler üzerinden şekil analizi: erozyon, genişleme, açma, kapama, iskelet ve uzaklık dönüşümü.

### 06-1 · Yapı Elemanı ve Erozyon (`ch06-s1`, 98 kelime)

Matematiksel morfoloji, görüntüyü bir kümeler dünyası olarak ele alır ve şekilleri küçük bir şablonla yoklar. Bu şablona yapı elemanı denir; genellikle bir disk, kare veya çarpı biçimindedir. Erozyon işleminde yapı elemanı görüntünün üzerinde dolaştırılır ve yalnızca tamamen nesnenin içine düştüğü konumlar korunur. Sonuç, nesnenin bir miktar aşınması, ince çıkıntıların ve küçük lekelerin yok olmasıdır. Erozyon aynı zamanda nesnenin sınırını içeri doğru kaydırır ve birbirine ince köprülerle bağlı parçaları ayırır. İkili görüntülerde bu işlem mantıksal bir VE olarak düşünülebilir: yapı elemanının kapsadığı bütün pikseller ön planda olmalıdır. Gri seviyeli görüntülerde ise komşuluk içindeki en küçük değeri seçmeye karşılık gelir.

### 06-2 · Genişleme ve Dualite (`ch06-s2`, 99 kelime)

Genişleme erozyonun aynadaki görüntüsüdür: yapı elemanı nesnenin herhangi bir pikseline değdiğinde merkez konumu işaretlenir. Sonuçta nesne genişler, küçük delikler ve çatlaklar kapanır, yakın parçalar birbirine yapışır. İkili morfolojide erozyon ve genişleme birbirinin tümleyeni üzerinden dualite ilişkisiyle bağlıdır: birinin tümleyende uygulanması diğerinin tümleyenine karşılık gelir. Gri seviyeli görüntülerde genişleme komşuluk içindeki en büyük değeri alır; bu yüzden parlak bölgeler büyür ve koyu çukurlar dolar. Yapı elemanının biçimi çok önemlidir: kare eleman yatay ve düşey yönleri, disk eleman ise yön bağımsız büyümeyi tercih eder. Genişleme tek başına kullanıldığında gürültüyü de büyüttüğü için genellikle erozyonla birleştirilerek açma ya da kapama operatörleri oluşturulur.

### 06-3 · Açma ve Kapama (`ch06-s3`, 100 kelime)

Erozyon ile genişlemeyi art arda kullanmak iki temel operatörü doğurur. Önce erozyon sonra genişleme yapılırsa buna açma denir; nesnenin genel boyutu korunurken ince çıkıntılar, küçük adacıklar ve dar köprüler silinir. Ters sırayla yani önce genişleme sonra erozyon yapılırsa buna kapama denir; nesne sınırlarındaki küçük çukurlar, delikler ve dar yarıklar doldurulur. Her iki operatör de yapı elemanına göre idempotenttir: bir kez uygulamakla iki kez uygulamak aynı sonucu verir. Açma ve kapama gürültü temizlemede, hücre çekirdeklerinin sayılmasında, damar ağlarının ayrıştırılmasında ve endüstriyel yüzey kusurlarının tespitinde yaygın olarak kullanılır. Ayrıca üst üste farklı boyutlarda uygulanan morfolojik filtreler, görüntüyü ölçek bileşenlerine ayırmaya da yarar.

### 06-4 · İskelet ve Uzaklık Dönüşümü (`ch06-s4`, 99 kelime)

Bir şeklin ince bir çizgiye indirgenmiş haline iskelet ya da medyal eksen denir. İskelet, nesnenin topolojisini ve uzantılarını korurken fazlalık kalınlığı atar; böylece damar ağları, karakterler ve karmaşık siluetler daha kolay analiz edilir. İskelet çıkarımının zarif bir yolu erozyonları üst üste uygulayıp her adımda kaybolan sınır noktalarını toplamaktır. Bununla yakından ilişkili araç uzaklık dönüşümüdür: her ön plan pikseline en yakın arka plan pikseline olan mesafeyi yazar. Uzaklık dönüşümünün yerel maksimumları nesnelerin merkezlerine, sırt çizgileri ise iskelete karşılık gelir. Bu harita aynı zamanda temas halindeki hücreleri ayırmak için watershed algoritmasına başlangıç tohumları sağlar. Böylece şekil analizi doğrudan bölütleme problemine bağlanır.

### Mini Test — Bölüm 06

**S1. İkili görüntüde küçük beyaz adacıkları ve ince çıkıntıları silmek, ama kalan nesnelerin boyutunu büyük ölçüde korumak istiyorsunuz. Hangi işlem uygundur?**

- A) Yalnızca erozyon
- B) Yalnızca genişleme
- C) Açma (önce erozyon, sonra genişleme)
- D) Kapama (önce genişleme, sonra erozyon)

*Doğru: C* — Açma, erozyonla silinen küçük detayları genişleme ile geri getirirken büyük nesneleri yaklaşık aynı boyutta bırakır. Kapama ise delik ve çukurları doldurur.

**S2. Uzaklık dönüşümü bir ön plan pikseline neyi yazar?**

- A) Pikselin parlaklık değerini
- B) En yakın arka plan pikseline olan Öklid ya da şehir bloğu mesafesini
- C) Komşu piksellerin ortalama rengini
- D) Görüntünün Fourier katsayısını

*Doğru: B* — Uzaklık dönüşümü her nesne pikseli için en yakın sınır/arka plan pikseline olan mesafeyi hesaplar; sırt çizgileri iskeleti, yerel maksimumlar ise nesne merkezlerini verir.


## Bölüm 07 — Kenar, Köşe ve Özellik

*ÖZELLİK ÇIKARIMI · 4 sahne · Lab: kenar*

> Görüntünün iskeletini bulmak: gradyan, Canny, Harris köşeleri ve Hough dönüşümü.

### 07-1 · Türev ve Gradyan (`ch07-s1`, 103 kelime)

Bir görüntüde kenar, parlaklığın aniden değiştiği yerdir. Bu yüzden kenar bulmak, aslında değişimin hızını ölçmek demektir; yani türev almak. Ayrık görüntüde türev, komşu pikseller arasındaki farkla yaklaşık olarak hesaplanır. İki boyutta bu, yatay ve düşey türevlerden oluşan bir gradyan vektörü verir. Gradyanın büyüklüğü kenarın ne kadar güçlü olduğunu, yönü ise kenarın hangi yöne dik olduğunu söyler. Sobel operatörü, türev alırken aynı zamanda hafif bir yumuşatma yapmak için üç çarpı üçlük iki çekirdek kullanır: bir yatay, bir düşey. Prewitt operatörü benzerdir ama yumuşatma ağırlıkları daha zayıftır. Gradyan haritası ham haliyle gürültülüdür ve kalın kenarlar üretir; bu yüzden Canny gibi daha olgun dedektörlere ihtiyaç duyarız.

### 07-2 · Canny: Temiz Kenarlar (`ch07-s2`, 97 kelime)

John Canny'nin bin dokuz yüz seksen altıdaki dedektörü, kenar bulmayı dört adımlı bir ardışık düzen olarak tanımlar. Önce görüntü Gauss filtresiyle yumuşatılır ve gürültünün ürettiği sahte kenarlar bastırılır. Sonra Sobel benzeri bir gradyan hesaplanır. Üçüncü adım en önemlisidir: maksimum olmayan bastırma. Her pikselin gradyanı, kendi yönü boyunca iki komşusuyla karşılaştırılır ve yalnızca yerel tepe olanlar tutulur; böylece kalın kenarlar tek piksel inceliğinde çizgilere indirgenir. Son adım iki eşikli histerezistir: güçlü eşiği aşan pikseller kesin kenardır, zayıf eşik ile güçlü eşik arasındakiler ise ancak bir kesin kenara komşuysa kabul edilir. Bu sayede kesintisiz ve temiz kenarlar elde edilir.

### 07-3 · Köşeler ve Harris (`ch07-s3`, 101 kelime)

Kenar bir yönde keskinlik gösterirken köşe iki farklı yönde de değişim gösteren noktadır; bu yüzden eşleme ve takip için çok değerlidir. Harris ve Stephens, bir pencereyi küçük miktarlarda kaydırdığında parlaklığın ne kadar değiştiğini inceleyen bir ölçüt önerdi. Bu değişim, görüntü türevlerinden oluşturulan iki çarpı iki bir yapı tensörüyle özetlenir. Tensörün iki özdeğeri pencerenin iki yöndeki değişim gücünü verir: ikisi de küçükse düz bölge, biri büyük biri küçükse kenar, ikisi de büyükse köşedir. Harris yanıtı, determinant eksi izin karesinin bir katı olarak hesaplanır ve bu sayede dönmelere karşı değişmezdir. Günümüzde SIFT, ORB ve öğrenilmiş anahtar nokta dedektörleri bu fikrin daha gelişmiş torunlarıdır.

### 07-4 · Hough ile Çizgi Bulma (`ch07-s4`, 110 kelime)

Kenar haritası bize pikselleri verir ama çoğu zaman bizden çizgi, daire ya da sütun gibi geometrik yapılar istenir. Hough dönüşümü burada devreye girer. Uzamsal alandaki her kenar pikseli, kendisinden geçebilecek bütün doğruları parametre uzayında bir eğri olarak oylar. Bir doğru üzerinde bulunan çok sayıda kenar pikseli, parametre uzayında aynı noktada birikerek parlak bir tepe oluşturur. Böylece gürültülü ve kopuk kenarlar arasından bile doğruları güvenle çıkarabiliriz. Eğim sonsuz olmasın diye normal biçim kullanılır: x kosinüs teta artı y sinüs teta eşittir rho. Teta sıfır ile yüz seksen derece arasında taranır, rho çözünürlüğü ise oy birikimini belirler. Aynı yöntem daireler ve elipsler için de genişletilebilir ve şerit tespitinden belge taramaya kadar kullanılır.

### Mini Test — Bölüm 07

**S1. Canny kenar dedektöründe "maksimum olmayan bastırma" adımının amacı nedir?**

- A) Görüntüdeki gürültüyü tamamen yok etmek
- B) Kalın kenar bantlarını, gradyan yönü boyunca yalnızca yerel en güçlü pikseli bırakarak tek piksel inceliğine indirmek
- C) Renkli görüntüyü gri seviyeye çevirmek
- D) Çizgileri Hough uzayına oylamak

*Doğru: B* — Maksimum olmayan bastırma her pikseli gradyan doğrultusundaki iki komşusuyla karşılaştırır; yerel tepe değilse siler. Böylece kenarlar inceltilir.

**S2. Harris köşe dedektöründe yapı tensörünün iki özdeğeri de büyükse o nokta nedir?**

- A) Düz bölge
- B) Yalnızca bir yönde değişen kenar
- C) İki yönde de değişen köşe
- D) Gürültülü arka plan

*Doğru: C* — Özdeğerler pencerenin iki dik yöndeki değişim enerjisini ölçer. İkisi de küçükse düz, biri büyükse kenar, ikisi de büyükse köşe (ya da köşeye benzer karmaşık doku) söz konusudur.


## Bölüm 08 — Segmentasyon

*BÖLÜTLEME · 4 sahne · Lab: morfo*

> Görüntüyü anlamlı parçalara ayırmak: Otsu, bölge büyütme, watershed ve süperpikseller.

### 08-1 · Eşikleme ve Otsu (`ch08-s1`, 102 kelime)

Segmentasyonun en basit hali, bir eşik değeri seçip onun altındaki pikselleri arka plan, üstündekileri ön plan saymaktır. Uygun eşiği elle seçmek her görüntüde mümkün olmaz; ışık ve kontrast değişince eşik de kayar. Otsu yöntemi bu sorunu istatistiksel bir ölçütle çözer. Bütün olası eşik değerleri denenir ve her biri için görüntü iki sınıfa ayrılır. Sınıfların ortalamaları arasındaki farkın karesi, sınıf ağırlıklarıyla çarpılarak sınıflar arası varyans hesaplanır. Bu varyansı en büyük yapan eşik otomatik olarak seçilir. Yöntem hızlıdır ve histogram iki belirgin tepe içerdiğinde çok iyi çalışır. Ancak aydınlatma düzensizse ya da nesneler ve arka plan benzer parlaklıktaysa tek bir küresel eşik yetersiz kalır.

### 08-2 · Bölge Büyütme ve Bağlı Bileşenler (`ch08-s2`, 105 kelime)

Eşikleme pikselleri tek tek sınıflandırırken bölge büyütme, komşuluğun benzerliğinden yararlanır. Görüntüye birkaç başlangıç noktası, yani tohum yerleştirilir ve her tohum, kendisine komşu olan ve benzerlik ölçütünü sağlayan pikselleri bölgesine katar. Benzerlik ölçütü parlaklık farkı olabilir; renkli görüntülerde ise renk mesafesi ya da doku özellikleri kullanılır. Bu yaklaşım gürültüye karşı daha dayanıklıdır ve nesne sınırlarını daha doğal takip eder. Eşiklenmiş ikili görüntülerde aynı mantık bağlı bileşen etiketleme adını alır: dört ya da sekiz komşulukla birbirine bağlı ön plan pikselleri tek bir nesne olarak etiketlenir. Böylece her nesnenin alanı, çevresi ve merkezi sayılabilir. Tohum seçimi sonucu doğrudan etkiler; fazla tohum bölgeyi parçalarken az tohum birleşmelere yol açar.

### 08-3 · Watershed ve Mesafe Dönüşümü (`ch08-s3`, 93 kelime)

Birbirine değen hücreler gibi nesneleri ayırmak, eşiklemenin çözemediği klasik bir problemdir. Watershed yöntemi görüntüyü bir arazi gibi düşünür: parlaklık yüksekliği temsil eder, su alçak bölgelerden başlayarak yükselir ve havzalar birleşmeye başladığında setler inşa edilir. Bu setler nesne sınırlarıdır. Doğrudan gradyan görüntüsü üzerinde uygulandığında aşırı bölütleme eğilimi vardır; bu yüzden pratikte işaretçi tabanlı watershed kullanılır. Önce uzaklık dönüşümü hesaplanır ve her nesnenin merkezi bir işaretçi olarak seçilir; yalnızca bu işaretçilerden başlatılan su yükselir. Böylece değen hücreler veya tanecikler tek tek ayrılabilir. Bu yaklaşım biyomedikal görüntülemede hücre sayımından endüstriyel tanecik analizine kadar yaygın biçimde kullanılır.

### 08-4 · K-Means ve Süperpikseller (`ch08-s4`, 104 kelime)

Bazı görüntülerde sınıf sayısını önceden bilmeyiz ya da renk dağılımı birden fazla tepe içerir. K-ortalamalar yani k-means algoritması, pikselleri özellik uzayında k kümeye ayırır. Her küme bir merkezle temsil edilir; her piksel en yakın merkeze atanır, sonra merkezler kümedeki piksellerin ortalaması olarak güncellenir ve yakınsayana kadar bu iki adım yinelenir. Renkli görüntülerde özellik vektörü kırmızı, yeşil ve mavi değerlerdir; Lab uzayı algısal olarak daha uygun olabilir. Süperpikseller ise pikselleri benzer renk ve yakın konumdaki küçük yamalara gruplar. SLIC algoritması k-means'i renk ve konum özellikleri üzerinde çalıştırarak kompakt yamalar üretir. Bu yamalar daha sonra nesne tespiti ve modern segmentasyon modelleri için temel birim olarak kullanılır.

### Mini Test — Bölüm 08

**S1. Otsu eşikleme yöntemi hangi eşiği seçer?**

- A) Histogramın ortalama değerini
- B) Sınıflar arası varyansı en büyük yapan eşiği
- C) Görüntünün en parlak pikselini
- D) Sınıf içi varyansı en büyük yapan eşiği

*Doğru: B* — Otsu, tüm eşikleri tarar ve ω₀ω₁(μ₀−μ₁)² olarak ifade edilen sınıflar arası varyansı maksimize eden eşiği seçer; bu, toplam varyansın sınıf içi bileşenini en aza indirmeye eşdeğerdir.

**S2. Birbirine değen iki hücreyi ayırmak için işaretçi tabanlı watershed kullanılırken işaretçiler genellikle nereden elde edilir?**

- A) Görüntünün Fourier spektrumundan
- B) Uzaklık dönüşümünün yerel maksimumlarından
- C) Histogramın en düşük değerinden
- D) Renk kanallarının ortalamasından

*Doğru: B* — İkili maskenin uzaklık dönüşümü her hücrenin merkezinde tepe verir. Bu tepeler işaretçi seçilince watershed taşması yalnızca gerçek nesnelerden başlar ve değen hücreler ayrılır.


## Bölüm 09 — Renk ve Çok Bantlı Görüntüler

*ÇOK BANTLI GÖRÜNTÜLEME · 4 sahne · Lab: —*

> Renk uzayları, çok spektral ve hiperspektral küpler, termal kameralar ve NDVI.

### 09-1 · Renk Uzayları: RGB, YCbCr, Lab (`ch09-s1`, 108 kelime)

Renk, ışığın dalga boyu dağılımının gözde bıraktığı algıdır; sayısal olarak temsil etmenin ise tek bir doğru yolu yoktur. RGB, ekranların ve sensörlerin doğal uzayıdır ama kanallar arasında güçlü korelasyon vardır ve algısal olarak düzgün değildir. YCbCr, parlaklığı renk farkı kanallarından ayırır; JPEG ve video sıkıştırmada renk bilgisini alt örnekleyerek gözün daha az seçtiği ayrıntıları atmamızı sağlar. CIE Lab ise insan algısına yaklaşmak üzere tasarlanmıştır: L açıklığı, a kırmızı-yeşil eksenini, b sarı-mavi eksenini temsil eder. Lab’de iki renk arasındaki Öklid uzaklığı yaklaşık algısal bir fark ölçüsü verir. Bu yüzden renk karşılaştırma, kumaş ve baskı kalite kontrolü gibi işlerde Lab uzayı tercih edilir. Renk uzayı seçimi, hangi soruyu sorduğunuza bağlıdır.

### 09-2 · Çok Spektral ve Hiperspektral (`ch09-s2`, 116 kelime)

Renkli fotoğraf bize kırmızı, yeşil ve mavi olmak üzere üç geniş bant verir. Çok spektral uydular ise görünür ışığın ötesine geçerek yakın kızılötesi, kısa dalga kızılötesi ve termal bantları da kaydeder. Örneğin Landsat sekiz optik ve iki termal bant kullanırken, Sentinel iki on üç bantla on, yirmi ve altmış metre çözünürlük sunar. Hiperspektral sensörler ise yüzlerce dar banda ayırır; ortaya çıkan veri, iki uzay boyutu ve bir dalga boyu boyutundan oluşan bir küptür. Bu küpün her pikselinde bir yansıma spektrumu vardır ve bu parmak izi sayesinde mineraller, bitki türleri, su kalitesi ve kimyasal maddeler ayırt edilebilir. Ancak bant sayısı arttıkça veri hacmi ve boyut laneti problemi de büyür; temel bileşenler analizi gibi indirgeme yöntemleri devreye girer.

### 09-3 · Termal Kamera (`ch09-s3`, 103 kelime)

Her cisim sıcaklığına bağlı olarak elektromanyetik ışıma yapar. Wien yasasına göre cismin sıcaklığı arttıkça ışımanın tepe yaptığı dalga boyu kısalır; oda sıcaklığındaki bir cisim için bu tepe yaklaşık on mikrometredir, yani kızılötesi bölgede. Stefan-Boltzmann yasası ise toplam ışıma gücünün sıcaklığın dördüncü kuvvetiyle arttığını söyler. Termal kameralar genellikle sekiz ile on dört mikrometre arasındaki uzun dalga kızılötesi ışımayı ölçer ve bunu yanlış renklerle görünür bir görüntüye çevirir. Ölçülen parlaklık yalnızca sıcaklığa değil, yüzeyin yayma katsayısına ve yansıttığı çevre ışığına da bağlıdır; bu yüzden termal ölçüm kalibrasyon ister. Buna rağmen termal görüntüleme bina yalıtımından elektronik arıza tespitine ve tıbbi taramaya kadar geniş bir alanda kullanılır.

### 09-4 · NDVI ve Uydu İndeksleri (`ch09-s4`, 112 kelime)

Uydu görüntülerinin en güçlü yanı, bant kombinasyonlarından anlamlı indeksler üretmektir. Bunların en ünlüsü Normalleştirilmiş Fark Bitki Örtüsü İndeksi, kısaca NDVI'dır. Sağlıklı bitkiler kırmızı ışığı fotosentez için soğurur, yakın kızılötesi ışığı ise yaprak hücreleri nedeniyle güçlü biçimde yansıtır. NDVI, yakın kızılötesi eksi kırmızı bölü yakın kızılötesi artı kırmızı olarak tanımlanır. Değer eksi bir ile artı bir arasında değişir; su ve bulut negatif, çıplak toprak sıfıra yakın, sağlıklı bitki örtüsü ise sıfır virgül üç ile sıfır virgül sekiz arasında değerler alır. İndeksin normalize edilmiş olması ışık ve gölge farklarının etkisini kısmen azaltır. Benzer mantıkla su indeksleri, yanmış alan indeksleri ve kentsel alan indeksleri de üretilir; NDVI tarımdan kuraklık takibine kadar geniş bir alanda kullanılır.

### Mini Test — Bölüm 09

**S1. NDVI = (NIR − Kırmızı) / (NIR + Kırmızı) indeksinde sağlıklı bitki örtüsü neden yüksek değer verir?**

- A) Kırmızı ışığı güçlü yansıtıp yakın kızılötesini soğurduğu için
- B) Kırmızı ışığı soğurup yakın kızılötesini güçlü yansıttığı için
- C) Her iki bandı eşit oranda yansıttığı için
- D) Yalnızca termal bantta ışıma yaptığı için

*Doğru: B* — Klorofil kırmızıyı soğurur; yaprak iç yapısı yakın kızılötesini yansıtır. Bu nedenle NIR − Kırmızı pozitif, payda pozitif olur ve NDVI 0,3–0,8 aralığına çıkar.

**S2. Oda sıcaklığındaki (≈300 K) bir cismin termal ışıma tepe dalga boyu Wien yasasıyla yaklaşık kaçtır?**

- A) 0,5 µm (görünür)
- B) 2 µm (kısa dalga kızılötesi)
- C) 10 µm (uzun dalga kızılötesi)
- D) 100 µm

*Doğru: C* — λ_maks = b/T = 2,898×10⁻³ / 300 ≈ 9,66×10⁻⁶ m ≈ 9,7 µm. Bu yüzden termal kameralar 8–14 µm bandında çalışır.


## Bölüm 10 — Radar Görüntüleri ve SAR

*SAR GÖRÜNTÜLEME · 5 sahne · Lab: sar*

> Bulutun ve gecenin ötesini görmek: sentetik açıklıklı radar geometrisi, odaklama, benek ve InSAR.

### 10-1 · RAR’dan SAR’a (`ch10-s1`, 103 kelime)

Optik kameralar güneş ışığına muhtaçtır; gece, bulut ve yağmur görüntüyü bozar. Radar ise kendi sinyalini gönderip yansımasını dinlediği için hava koşullarından ve gündüz-gece döngüsünden bağımsızdır. Klasik gerçek açıklıklı radarın çözünürlüğü antenin fiziksel boyutuyla sınırlıdır: daha ince ayrıntı için çok büyük bir anten gerekir, bu da uyduda neredeyse imkânsızdır. Sentetik açıklıklı radar bu sınırı zekice aşar. Anten uydu hareket ederken aynı hedeften gelen yankıları uzun bir yol boyunca toplar ve sinyal işleme ile yapay olarak çok uzun bir anten oluşturur. Bin dokuz yüz yetmiş sekizde fırlatılan Seasat, sivil kullanım için bu fikrin ilk büyük kanıtı oldu ve okyanus yüzeyini yirmi beş metre çözünürlükle görüntüledi.

### 10-2 · SAR Geometrisi: Menzil ve Azimut (`ch10-s2`, 102 kelime)

SAR görüntüsünde iki eksen vardır: uydunun uçuş yönü boyunca uzanan azimut ve bakış doğrultusu boyunca uzanan menzil. Radar yandan bakar; çünkü dikine bakışta sağ ile sol ayırt edilemez ve menzil çözünürlüğü kaybolur. Bir darbenin menzil çözünürlüğü, yayılma hızı çarpı darbe süresinin ikiye bölünmesiyle verilir. Eğik menzil yer menziline bölündüğünde ise yer üzerindeki çözünürlük bakış açısının sinüsüyle kötüleşir. Çözünürlüğü artırmak için çok kısa darbeler gerekir; ama kısa darbe az enerji taşır. Çözüm, zamanla frekansı değişen uzun bir darbe olan doğrusal frekans modülasyonlu sinyal, yani chirp kullanmak ve alıcıda onu sıkıştırmaktır. Bu sayede hem uzun darbe enerjisi hem de kısa darbe çözünürlüğü elde edilir.

### 10-3 · Ham Veriden Eşleşen Filtreye (`ch10-s3`, 102 kelime)

SAR ham verisi doğrudan bir görüntüye benzemez; her satır ve sütunda karmaşık fazlı salınımlar içeren bir veri matrisidir. Menzil yönünde gönderilen chirp yankıları, azimut yönünde ise uydunun hedefe yaklaşıp uzaklaşmasından doğan Doppler faz tarihçesi vardır. Ham veriyi odaklamak için menzil yönünde eşleşen filtre uygulanır: alınan sinyal bilinen chirp şablonuyla korelasyona sokulur ve darbe sıkıştırılır. Azimut yönünde de hedefin faz tarihçesi bir referans fonksiyonla eşleştirilir; bu işleme azimut sıkıştırma denir. İki boyutlu bu işlem, ham veride geniş bir alana yayılmış enerjiyi nokta hedefler üzerinde toplar. Uydu hareketi nedeniyle hedeflerin menzil hücreleri zamanla kayar; buna menzil hücresi göçü denir ve odaklama öncesi düzeltilmesi gerekir.

### 10-4 · Odaklama ve Çözünürlük (`ch10-s4`, 100 kelime)

Doğru odaklanmış bir nokta hedef, görüntüde kusursuz bir nokta değil, dikdörtgen spektrumun ters Fourier dönüşümü olan bir sinc desenidir. Bu desenin ana lobu çözünürlüğü, ilk yan lobu ise tepe yan lob oranını belirler; ideal sinc için bu oran eksi on üç virgül iki desibeldir. Menzil çözünürlüğü bant genişliğiyle ters orantılıdır. Azimut çözünürlüğü ise şaşırtıcı biçimde anten boyutunun yarısıdır ve menzilden bağımsızdır; yani daha küçük anten daha ince azimut çözünürlüğü verir. Gerçek sistemlerde sinyal işleme kazancı, kalibrasyon hataları ve hareket ölçümündeki belirsizlikler bu ideal sınırı etkiler. Yine de SAR, tek bir küçük antenle metrenin altında çözünürlüğe ulaşabilen nadir görüntüleme tekniklerinden biridir.

### 10-5 · Speckle, Çoklu Bakış ve InSAR (`ch10-s5`, 97 kelime)

SAR görüntülerinin grenli dokusunun adı benek gürültüsüdür. Bir çözünürlük hücresinin içinde çok sayıda küçük saçıcı bulunur; bunların yansımaları rastgele fazlarla toplandığından parlaklık her hücrede rastgele değişir. Benek çarpımsaldır, yani ortalama parlaklıkla birlikte büyür; bu yüzden onu azaltmak için ortalama, Lee, Gamma veya NL-means gibi kenar koruyan filtreler kullanılır. Birden çok bakış açısının ortalaması yani çoklu bakış da varyansı yaklaşık bakış sayısı kadar azaltır. Faz bilgisi ise başka bir hazine saklar: iki farklı zamanda alınan görüntülerin faz farkı, yüzeyin radar doğrultusundaki milimetrik yer değiştirmesini ölçmeye yarar. Bu yönteme girişimsel SAR denir ve deprem, heyelan ve çökme izlemede kullanılır.

### Mini Test — Bölüm 10

**S1. Odaklanmış bir SAR nokta hedefinin ideal yanıtı sinc biçimindedir. İdeal sinc deseninin tepe yan lob oranı yaklaşık kaçtır?**

- A) −3 dB
- B) −6 dB
- C) −13,2 dB
- D) −40 dB

*Doğru: C* — Dikdörtgen spektrumun ters Fourier dönüşümü sinc’tir; ilk yan lobun tepeye oranı 20·log₁₀(0,2172) ≈ −13,26 dB’dir. PSLR bu yüzden SAR kalite ölçütüdür.

**S2. Odaklanmış SAR’da azimut çözünürlüğü anten uzunluğu D için yaklaşık D/2’dir. Anten boyutu küçültülürse azimut çözünürlüğü nasıl değişir?**

- A) Kötüleşir, çünkü anten daha az ışık toplar
- B) Değişmez, çünkü yalnızca bant genişliğine bağlıdır
- C) İyileşir (sayısal olarak küçülür), çünkü sentetik açıklık D²/λ kadar büyür
- D) Yalnızca menzile bağlı olarak artar

*Doğru: C* — Sentetik açıklık L ≈ λR/D olduğundan açısal çözünürlük λ/L = D/R olur; R menzildeki çözünürlük D/2’ye indirgenir. Bu yüzden küçük anten paradoksal biçimde daha ince azimut çözünürlüğü verir.


## Bölüm 11 — Derin Öğrenme Çağı

*DERİN ÖĞRENME · 4 sahne · Lab: —*

> Piksellerden öğrenilen temsiller: CNN, sınıflandırma, tespit, bölütleme ve temel modeller.

### 11-1 · Evrişimli Sinir Ağları (`ch11-s1`, 102 kelime)

Klasik görüntü işlemede filtreleri biz tasarlarız; derin öğrenmede ise filtreler veriden öğrenilir. Evrişimli sinir ağı, görüntünün üzerinden küçük öğrenilebilir çekirdekler kaydırarak özellik haritaları üretir. İlk katmanlar kenarları ve renk geçişlerini, orta katmanlar dokuları ve parçaları, derin katmanlar ise nesne bütünlerini temsil eder. Havuzlama katmanları çözünürlüğü düşürerek hesabı hafifletir ve kaymalara karşı bir miktar değişmezlik kazandırır. Her nöronun gördüğü bölge alıcı alan olarak büyür; derin ağlarda bu alan tüm görüntüyü kapsayabilir. Evrişimin ağırlık paylaşımı sayesinde parametre sayısı makul kalır. Geriye yayılım algoritması, çıkıştaki hatayı katman katman geriye taşıyarak tüm çekirdekleri en iyi yönde günceller; böylece özellik çıkarımı ve sınıflandırma uçtan uca birlikte öğrenilir.

### 11-2 · Sınıflandırma: AlexNet’ten ResNet’e (`ch11-s2`, 107 kelime)

Bin dokuz yüz doksanlarda el yazısı rakamları tanıyan LeNet gibi küçük ağlar vardı; ama gerçek fotoğraflarda başarı sınırlıydı. Dönüm noktası, grafik işlemci birimlerinin gücüyle eğitilen büyük veri kümeleri ve derin ağların birleşmesi oldu. Bin dokuz yüz doksan sekizde başlatılan ImageNet yarışmasında, iki bin on ikide AlexNet sekiz katmanı ve büyük veri artırmasıyla en iyi beş hata oranını yüzde on beşe indirdi. Ardından VGG, GoogLeNet ve toplu normalleştirme geldi. İki bin on beşte ResNet, artık bağlantılar sayesinde yüz elli iki katmana kadar derinleşerek hatayı yüzde üç virgül altıya düşürdü. Bu, insan düzeyi performansın aşıldığı kabul edilen eşiğin ötesidir. Artık sınıflandırma omurgaları tıptan uydu analizine tüm alanlara transfer ediliyor.

### 11-3 · Tespit ve Bölütleme (`ch11-s3`, 101 kelime)

Bir görüntüde yalnızca ne olduğunu değil, nerede olduğunu da bilmek isteriz. Nesne tespiti, her nesne için bir sınırlayıcı kutu ve sınıf etiketi üretir. İki kutunun örtüşmesini ölçmek için kesişim bölü toplam birim kullanılır; aynı nesne için üretilen fazla kutular maksimum olmayan bastırma ile elenir. İki aşamalı yöntemler önce bölge önerileri üretip sonra sınıflandırırken, YOLO gibi tek aşamalı modeller tespiti tek geçişte yapar ve gerçek zamanlı hıza ulaşır. Bölütleme ise sınırları piksel düzeyine indirir. U-Net, daraltan ve genişleten yolları atlama bağlantılarıyla birleştirerek tıbbi görüntülerde bile az veriyle son derece isabetli maskeler üretir. Mask R-CNN ise tespit ve örnek bölütlemeyi aynı çatıda birleştirir.

### 11-4 · Veri, Önyargı ve Temel Modeller (`ch11-s4`, 102 kelime)

Derin öğrenmenin yakıtı etiketli veridir; ancak veri kümeleri masum değildir. Hangi görüntülerin seçildiği, kimlerin etiketlediği ve etiketlerin hangi dağılımı temsil ettiği modelin davranışını doğrudan şekillendirir. Yetersiz çeşitlilik, kısa yollar öğrenmeye ve bazı gruplarda düşük performansa yol açar; bu yüzden veri artırma, dış değerlendirme ve hata analizi hayati önemdedir. İki bin yirmide Vision Transformer, görüntüyü küçük parçalara bölerek dikkat mekanizmasıyla işledi ve ölçekle çok iyi performans verdi. CLIP gibi görüntü-metin modelleri sıfır atışla sınıflandırmayı mümkün kıldı; Segment Anything ise çok çeşitli nesneler için etkileşimli, genel amaçlı maske üretimini getirdi. Bugün temel modeller, klasik görüntü işleme bilgisini tamamen değil, tamamlayıcı bir araç olarak kullanıyor.

### Mini Test — Bölüm 11

**S1. İki sınırlayıcı kutu arasındaki örtüşmeyi ölçmek için kullanılan IoU (kesişim bölü toplam birim) değeri neyi ifade eder?**

- A) Kutuların alanları toplamının görüntü alanına oranını
- B) Kesişim alanının birleşim alanına oranını
- C) Doğru sınıflandırılan piksellerin toplam piksele oranını
- D) Modelin çalışma süresinin hedefe oranını

*Doğru: B* — IoU = alan(A∩B) / alan(A∪B). 1’e yaklaştıkça kutular örtüşür; tespit değerlendirmesinde pozitif/negatif eşiği olarak kullanılır ve NMS’te düşük IoU’lu kutular elenir.

**S2. ResNet mimarisini önceki derin ağlardan ayıran ve yüz elli katmanı eğitilebilir kılan temel fikir nedir?**

- A) Havuzlama katmanlarını tamamen kaldırması
- B) Artık (residual) bağlantılar sayesinde ağın kimlik eşlemesini kolayca öğrenmesi ve gradyanların geriye akmasının sağlanması
- C) Yalnızca tek bir evrişim katmanı kullanması
- D) Etiketli veriye hiç ihtiyaç duymaması

*Doğru: B* — ResNet blokları F(x)+x biçimindedir; katmanlar kalan F(x)’i öğrenir. Bu kısayol bağlantıları kaybolan gradyanı azaltır ve çok derin ağların optimizasyonunu kolaylaştırır.


## Bölüm 12 — Uygulama: Tıptan Uyduya

*UYGULAMALAR · 4 sahne · Lab: —*

> Sahada görüntü işleme: tıbbi görüntüleme, yer gözlemi, endüstriyel kalite kontrol ve yarının araçları.

### 12-1 · Tıbbi Görüntüleme (`ch12-s1`, 96 kelime)

Tıp, görüntü işlemenin en hayati uygulama alanlarından biridir. Röntgen X ışınlarının dokular tarafından farklı oranlarda soğurulmasını iki boyutlu bir görüntüye çevirir. Bilgisayarlı tomografi, farklı açılardan alınan projeksiyonları ters Radon dönüşümüyle geri kurarak kesitsel görüntüler üretir; burada değerler Hounsfield birimiyle ifade edilir ve su sıfır, hava eksi bin, kemik ise yüzlerce ile binin üzerinde değer alır. Manyetik rezonans görüntüleme ise iyonlaştırıcı radyasyon kullanmadan dokuların manyetik özelliklerinden farklı yumuşak doku kontrastları elde eder. Ultrason ise ses dalgalarının yansımasını gerçek zamanlı görüntüler. Bu modalitelerin hepsi gürültü azaltma, süper çözünürlük, birleştirme ve otomatik bölütleme gibi yoğun görüntü işleme adımlarından geçer.

### 12-2 · Uydu ve Yer Gözlemi (`ch12-s2`, 90 kelime)

Yer gözlem uyduları, Dünya'yı düzenli aralıklarla farklı bantlarda görüntüleyerek bize gezegenin zaman içindeki halini verir. Landsat yaklaşık elli yıldır yörüngede ve otuz metre çözünürlüklü kayıtlarıyla tarım, ormansızlaşma ve kentleşme çalışmalarının temelini oluşturur. Avrupa'nın Sentinel uyduları ise optik ve radar görüntülerini ücretsiz ve açık olarak sunar. İki tarihli görüntüyü üst üste koyup farklarını almak, yeni yapılaşmayı, sel sınırlarını veya orman kaybını ortaya çıkarır. Optik görüntüler bulutla kapanabilirken Sentinel-1 radar uydusu her havada görüntü alır ve yüzey hareketlerini milimetre duyarlılığıyla izleyebilir. Görüntü işleme artık iklim ve afet yönetiminin ortak dili haline gelmiştir.

### 12-3 · Endüstriyel Görü ve Kalite Kontrol (`ch12-s3`, 95 kelime)

Fabrikalarda görüntü işleme, üretim hattının gözü ve kulağıdır. Satır tarayıcı kameralar hareket halindeki kâğıt, çelik veya kumaş şeridini sürekli tarayarak çizik, leke, delik ve renk sapmalarını gerçek zamanlı yakalar. Klasik yöntemlerde eşikleme, morfolojik temizleme ve şablon eşleme yeterli olurken, karmaşık kusurlarda derin öğrenme modelleri kullanılır. Alt piksel kenar tespiti ve kalibrasyon sayesinde ölçümler mikrometre düzeyine iner. Termal kameralar aşırı ısınan motorları veya lehim hatalarını daha arıza oluşmadan tespit eder. Üç boyutlu tarama ve yapılandırılmış ışık sistemleri ise parça geometrisini doğrular. Burada gecikme ve yanlış alarm oranı çok kritiktir; çünkü sistem dakikada binlerce parçayı değerlendirmek zorundadır.

### 12-4 · Gelecek: Temel Modeller ve Sorumlu Yapay Zekâ (`ch12-s4`, 93 kelime)

Bu yolculuğun sonuna geldiğinizde artık biliyorsunuz ki görüntü işleme tek bir algoritma değil, bir düşünme biçimidir. Bir pikselin sayı olduğunu, komşularıyla ilişkisinin anlam taşıdığını, frekansın gizli yapıyı açığa çıkardığını ve öğrenilen temsillerin bu araçları nasıl katladığını gördünüz. Gelecekte temel görüntü modelleri, çok bantlı uydu verisinden tıbbi taramaya kadar farklı problemleri tek çatı altında çözmeye çalışacak. Ancak her tahmin bir belirsizlik taşır; güvenilir sistemler yalnızca doğru sonuç vermekle kalmaz, ne zaman emin olmadığını da bilir. Sorumlu mühendislik, veriyi, önyargıyı ve sonucu sorgulamayı gerektirir. Şimdi laboratuvarlara geçin ve bu fikirleri kendi ellerinizle piksellerin üzerinde deneyin.

### Mini Test — Bölüm 12

**S1. Bilgisayarlı tomografide suyun Hounsfield birimi değeri 0 HU, havanın −1000 HU olduğuna göre bu ölçek neden kullanışlıdır?**

- A) Her dokunun X ışını soğurma katsayısını suya göre standart bir ölçeğe oturttuğu için farklı cihazlar arasında karşılaştırmayı kolaylaştırır
- B) Görüntünün renkli olmasını sağlar
- C) Yalnızca kemik dokusunu gösterebilir
- D) Manyetik rezonans sinyalini ölçer

*Doğru: A* — Hounsfield birimi, doku soğurma katsayısının sudan farkının su katsayısına bölünüp 1000 ile çarpılmasıyla tanımlanır. Böylece su 0, hava −1000 olur; kemik ve metal yüksek pozitif değerler alır.

**S2. Sentinel-1 radar uydusunun bulutlu havada ve gece görüntü alabilmesinin nedeni nedir?**

- A) Görünür ışıkla çok yüksek çözünürlüklü optik sensör kullanması
- B) Kendi mikrodalga sinyalini gönderip yankısını ölçen aktif bir radar olması
- C) Yalnızca termal kızılötesi ışımayı algılaması
- D) Bulutları sonradan yazılımla silmesi

*Doğru: B* — SAR aktif bir sensördür: kendi mikrodalga darbesini yollar ve yansımasını dinler. Mikrodalgalar bulutları büyük ölçüde geçer ve güneş ışığına ihtiyaç duyulmaz.

