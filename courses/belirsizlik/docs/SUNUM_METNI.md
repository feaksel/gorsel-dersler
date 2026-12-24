# Sunum Metni ve Mini Testler — Sıfırdan Belirsizliğe

## Bölüm 00: Belirsizlik Neden Kaçınılmazdır?

### ch00-s1 — Kusursuz Ölçüm Efsanesi

Bir mesafeyi aynı lazer telemetreyle on kez peş peşe ölçtüğünüzü hayal edin. Hedef kıpırdamıyor, cihaz sabit, ama ekranda on farklı sayı beliriyor: on bin yirmi metre, dokuz bin dokuz yüz seksen yedi metre, on bin altı metre. Bu bir arıza değildir; fiziğin temel gerçeğidir. Alıcı devrelerdeki elektronların ısıl titreşimi, atmosferin değişken kırılma indisi, saat kristallerinin mikro saniyelik kayması ve sayısallaştırma basamakları her ölçümü hafifçe sarsar. Bütün bu mikroskobik etkiler üst üste binerek her okumaya benzersiz bir gürültü imzası bırakır. Mühendislikte kusursuz ölçüm diye bir şey yoktur; yalnızca sınırları bilinen, modellenebilen ve yönetilebilen belirsizlik vardır. Belirsizliği yok sayan sistem sahada çöker, onu ölçen sistem ise güvenilir çalışır.

### ch00-s2 — Tek Sayıdan Dağılıma Geçiş

Klasik ders kitaplarında bir hedefin konumu tek bir sayı gibi yazılır: menzil on kilometre. Oysa gerçek bir sensör bize hiçbir zaman tek bir nokta vermez; bir olasılık bulutu verir. Deterministik düşüncede "hedef tam buradadır" deriz, olasılıksal mühendislikte ise "hedef bu merkez çevresinde, şu standart sapmayla yayılan bir olasılık yoğunluğu içindedir" deriz. Tek bir sayı yerine bir dağılım düşündüğünüz an bakış açınız kökten değişir. Artık yalnızca en olası konumu değil, bu konumun etrafındaki belirsizlik genişliğini, yani bir sigma, iki sigma ve üç sigma zarflarını da tasarlamak zorundasınız. Her arama kapısı, her uçuş koridoru ve her güvenlik sınırı işte bu olasılık yoğunluğuna göre biçimlenir. Modern algılama ve güdüm bu dönüşümle başlar.

### ch00-s3 — Ceres Yörüngesinden Hata Bütçesine

Bin sekiz yüz bir yılında cüce gezegen Ceres, gökyüzünde sadece kırk gün göründükten sonra Güneş arkasında kayboldu. Astronomlar gürültülü gözlemlerle onun yeniden nerede belireceğini hesaplayamıyordu. Yirmi dört yaşındaki Carl Friedrich Gauss, ölçümlerdeki rastgele hataların çan biçimli bir dağılım izlediğini varsayarak en küçük kareler yöntemini geliştirdi ve Ceres'in yerini yarım dereceden küçük bir yanılmayla öngördü. Bu tarihi başarı, ölçüm hatasının rastgele bir kusur değil, matematiğe dökülebilen bir yapı olduğunu tüm bilim dünyasına kanıtladı. Aynı matematik önce topçu dağılımına ve jeodeziye, yirminci yüzyılda radar izlemeye, ataletsel seyrüsefere ve uzay yörünge kestirimine taşındı. Bugün bir sistemin arayüz isterini yazarken hâlâ Gauss'un iki asırlık temel diliyle konuşuyoruz.

### ch00-s4 — Tek Sigmadan Sistem İsterine Yol Haritası

Bu ders boyunca tek bir standart sapma sayısından kapsamlı bir sistem hata bütçesine uzanan altı temel basamağı çıkacağız. İlk adımda ortalama, sapma ve bir-iki-üç sigma kurallarını, ardından bir boyutlu menzil kapılarını ve iki-üç boyutlu kovaryans elipslerini kuracağız. Sonra hataların karekök toplamı ve korelasyonla nasıl birleştiğini, hatta ortak hatanın nasıl iptal edildiğini göreceğiz. Orta bölümde radar çapraz menzil hatasını, elektronik tarama kaybını, zamanla büyüyen ataletsel sürüklenmeyi ve kararlı hâl filtrelemeyi inceleyeceğiz. Son durakta ise devir-teslim konisi, Monte Carlo doğrulaması ve kara kutu arayüz isterleriyle bütün tabloyu birleştireceğiz. Her basamağı canlı görseller ve altı etkileşimli laboratuvarla kendi ellerinizle sınayarak gerçek mühendislik sezgisine dönüştüreceksiniz.

#### Mini Test (Bölüm 00)

1. **Sabit bir hedefi aynı sensörle 10 kez ölçtüğümüzde farklı değerler elde etmemizin temel nedeni nedir?**
   - A) Sensörün arızalı olması ve hemen değiştirilmesi gerekmesi
   - B) Termal gürültü, ortam dalgalanmaları, zamanlama ve sayısallaştırma gibi kaçınılmaz rastgele hata kaynakları *(Doğru)*
   - C) Hedefin fiziksel boyutunun her saniye değişmesi
   - D) Matematiksel yuvarlama kurallarının yalnızca tek ölçüme izin vermesi
   - *Açıklama:* Her fiziksel ölçüm zincirinde termal gürültü, atmosferik/ortam etkileri, saat kayması ve kuantizasyon bulunur; bu nedenle gerçek ölçümler tek bir sayı değil bir olasılık dağılımı üretir.

2. **1801 yılında Ceres cüce gezegeninin yörüngesini gürültülü gözlemlerden kestirerek modern hata teorisinin temellerini atan yöntem hangisidir?**
   - A) Hızlı Fourier Dönüşümü
   - B) En küçük kareler yöntemi ve Gauss hata dağılımı *(Doğru)*
   - C) Shannon kanal kapasitesi teoremi
   - D) Nyquist örnekleme teoremi
   - *Açıklama:* Carl Friedrich Gauss, gözlem hatalarının karelerinin toplamını en küçükleyen yöntemle Ceres’in konumunu yüksek doğrulukla öngörmüş ve normal (Gauss) dağılımın temellerini atmıştır.

## Bölüm 01: Ortalama, Varyans ve 1σ–2σ–3σ Kuralı

### ch01-s1 — Bias ve Sigma: Hedef Tahtası Ayrımı

Bir okçu tahtaya yirmi atış yapıyor ve okların hepsi merkezin on santimetre sağ üstünde, küçücük bir daire içinde toplanıyor. Bu atıcı son derece hassas ama doğru değil. İşte mühendislikteki en kritik ayrım budur: sistematik sapma, yani bias, ölçümlerin ortalamasının gerçek değerden ne kadar kaydığını gösterir; rastgele gürültü, yani sigma ise ölçümlerin kendi ortalaması etrafında ne kadar saçıldığını anlatır. Toplam karesel ortalama hata, yani RMS, biasın karesi ile sigmanın karesinin toplamının kareköküdür. Sabit bir bias, saha kalibrasyonu ve hizalama ile büyük ölçüde ölçülüp çıkarılabilir. Buna karşılık termal gürültüden doğan rastgele sigma, tek bir kalibrasyon katsayısıyla silinemez; ancak daha iyi donanım, yüksek sinyal-gürültü oranı veya zaman içinde filtreleme ile küçültülebilir.

### ch01-s2 — Gauss Çan Eğrisi: Ortalama ve Varyans

Çok sayıda küçük ve bağımsız bozucu etkinin toplamı, Merkezi Limit Teoremi gereği neredeyse her zaman Gauss çan eğrisine yakınsar. Bu zarif eğriyi yalnızca iki parametre tamamen tanımlar: çanın tepe noktasını belirleyen ortalama mü ve eğrinin ne kadar yayvan olduğunu ölçen standart sapma sigma. Varyans ise standart sapmanın karesidir, yani sigma karedir. Fiziksel olarak sigma küçükse çan sivri ve dardır; sensör kararlı okur. Sigma büyüdükçe çan basıklaşır ve etekleri genişler. Eğrinin kıvrım yönünün değiştiği büküm noktaları tam olarak artı eksi bir sigma konumundadır. Varyans doğrudan uzunluk birimi değil metrekare gibi karesel bir büyüklük taşır, fakat bağımsız hata kaynakları birleştirilirken toplanan gerçek nicelik her zaman varyanstır.

### ch01-s3 — 68–95–99,7 Kuralı ve 3σ Sınırı

Gauss eğrisinin altındaki alan olasılığı verir ve bu alan mühendislere ezberlenecek üç sihirli sayı sunar. Bir boyutlu normal dağılımda ölçümlerin yüzde altmış sekiz virgül yirmi yedisi artı eksi bir sigma içinde kalır. Aralığı iki sigmaya genişletirseniz kapsam yüzde doksan beş virgül kırk beşe çıkar. Üç sigmaya ulaştığınızda ise ölçümlerin yüzde doksan dokuz virgül yetmiş üçü içeridedir; yani yaklaşık üç yüz yetmiş ölçümden yalnızca biri dışarı taşar. Eğer kalibre edilmemiş bir bias çanı kenara iterse, bu güvenli üç sigma kuyruğu bir anda çökerek kaçırma oranını onlarca kat büyütebilir. İşte bu yüzden havacılık, radar ve güdüm tasarımında çalışma zarfı bir sigmaya değil üç sigmaya göre kurulur: bir sigmaya tasarlanan pencere neredeyse her üç denemenin birinde hedefi kaçırır.

### ch01-s4 — 1σ Şartnamesinin Arkasındaki 3σ Gerçeği

Mühendislik toplantılarında en sık düşülen tuzaklardan biri şudur: teknik şartnamede konum hatası bir sigma otuz metre yazar, dinleyici ise hatanın hiçbir zaman otuz metreyi aşmayacağını sanır. Oysa sıfır ortalamalı bir Gauss hatasında ortalama hata sıfırdır, mutlak hatanın ortalaması yaklaşık sıfır virgül sekiz sigma yani yirmi dört metredir, medyan hata yirmi metredir, ama asıl tasarım sınırı olan üç sigma tam doksan metredir! Üstelik ölçümlerin yaklaşık yüzde otuz ikisi zaten otuz metrenin dışına çıkar. Bin bağımsız görevde ortalama iki ila üç kez doksan metrenin bile aşılması istatistiksel olarak beklenir. Bu nedenle bir alt sistemle arayüz konuşurken yalnızca sayıyı değil, o sayının ortalama mı, RMS mi, bir sigma mı, yoksa üç sigma sınırı mı olduğunu mutlaka netleştirmelisiniz.

#### Mini Test (Bölüm 01)

1. **Sıfır biaslı bir sensörün 1B konum hatası 1σ = 30 m olarak verilmiştir. Ölçümlerin yaklaşık %99,73’ünün içinde kalacağı sınır nedir?**
   - A) ±30 m
   - B) ±60 m
   - C) ±90 m *(Doğru)*
   - D) ±45 m
   - *Açıklama:* 1 boyutlu Gauss dağılımında %99,73 olasılık ±3σ aralığına karşılık gelir. 1σ = 30 m ise 3σ = 3 × 30 = 90 m olur.

2. **Bir sensörde tüm ölçümler gerçek değerin sürekli 12 m üstünde, ancak kendi aralarında yalnızca ±1 m saçılım gösteriyor. Bu durum nasıl tanımlanır?**
   - A) Düşük bias, yüksek rastgele gürültü
   - B) Yüksek sistematik sapma (bias), düşük rastgele gürültü (yüksek hassasiyet) *(Doğru)*
   - C) Hem doğruluk hem hassasiyet yüksek
   - D) Sıfır varyans ve sıfır ortalama
   - *Açıklama:* Sürekli +12 m kayma yüksek sistematik sapma (bias / düşük doğruluk), ±1 m küçük saçılım ise düşük standart sapma (yüksek hassasiyet) anlamına gelir; bias kalibrasyonla giderilebilir.

## Bölüm 02: 1 Boyutlu Hatalar ve Menzil Kapısı

### ch02-s1 — Radyal Menzil Hatası ve Görüş Hattı

Bir radarın en temel ölçümü, elektromanyetik darbenin hedefe gidip dönme süresidir. Bu süreyi ışık hızıyla çarpıp ikiye böldüğünüzde radyal menzili bulursunuz. Gidiş-dönüş süresi ölçümündeki her nano saniyelik zamanlama gürültüsü, görüş hattı boyunca on beş santimetrelik bir ileri-geri kaymaya dönüşür. Dikkat edin: bu kayma şimdilik yalnızca tek bir eksen üzerindedir, yani bir boyutludur. Hedef sağa sola değil, sadece radara doğru yaklaşmış veya uzaklaşmış gibi görünür. Çift yönlü saat kayması, kablo gecikmesi veya atmosferik yavaşlama ise bu eksende sabit bir menzil biası yaratır. Bir boyutlu hata modeli, menzil kapılarının, altimetrelerin ve lazer mesafe ölçerlerin belirsizlik analizinde en temiz başlangıç noktasıdır.

### ch02-s2 — Bant Genişliği, Çözünürlük ve SNR Etkisi

Bir radarın menzil çözünürlüğü ışık hızı bölü iki bant genişliği formülüyle belirlenir. Örneğin on megahertz bant genişliği on beş metrelik bir menzil hücresi üretir. Peki bu, menzil hatasının on beş metre olduğu anlamına mı gelir? Hayır! Çözünürlük iki yakın hedefi ayırma yeteneğidir; tek bir hedefin menzil doğruluğu, yani sigma r ise sinyal-gürültü oranıyla çok daha ince hale gelir. Yüksek SNR altında menzil standart sapması, menzil çözünürlüğünün karekök iki SNR'a bölünmesiyle küçülür. Yirmi desibel SNR'da, yani yüz doğrusal oranda, on beş metrelik hücre içinde yaklaşık bir metre mertebesinde menzil doğruluğu yakalanabilir. Ancak sinyal zayıflayıp SNR düştüğünde menzil sigması hızla büyür; buna bir de donanımın sabit kalibrasyon tabanı eklenir.

### ch02-s3 — Menzil Kapısı Tasarımı: ±1σ, ±2σ, ±3σ

Bir arayıcı veya iz takip radarı hedefi beklerken bütün menzil eksenini değil, tahmin edilen konumun etrafında bir menzil kapısı açar. Bu pencerenin yarı genişliği doğrudan hedefi yakalama olasılığını belirler. Kapıyı yalnızca artı eksi bir sigma genişliğinde tutarsanız, gerçek hedef yüzde otuz bir virgül yedi olasılıkla kapının dışında kalır ve takip kopar. Artı eksi iki sigmada kaçırma olasılığı yüzde dört buçuğa iner. Artı eksi üç sigma kapısı ise hedefi yüzde doksan dokuz virgül yetmiş üç olasılıkla içeride yakalar. Kapı içinde kaç menzil çözünürlük hücresi tarandığı, doğrudan pencere genişliğinin hücre boyutuna bölünmesiyle bulunur. Kapının genişliği belirsizlik tahmininiz kadar doğru olmak zorundadır; olduğundan küçük sigma tahmini kapıyı fazla dar açar.

### ch02-s4 — Kaçırma ile Yanlış Alarm Ödünleşimi

Öyleyse menzil kapısını neden dev gibi, örneğin artı eksi on sigma açmıyoruz? Çünkü kapıyı her genişlettiğinizde içeri yalnızca hedefi değil, daha fazla gürültü, deniz kargaşası, kara yansıması ve yakındaki başka nesneleri de davet edersiniz. Dar bir kapı hedefi kaçırma riskini büyütür; aşırı geniş bir kapı ise yanlış hedefe veya gürültü tepesine kilitlenme olasılığını artırır. Üstelik tarama süresi de pencere genişliğiyle uzar ve yoğun trafikte iki yakın hedefin izleri birbirine karışabilir. İşte mühendislik tam bu noktada başlar: kabul edilebilir kaçırma olasılığı ile yanlış alarm bütçesi arasında denge kurmak. Uyarlamalı takip sistemlerinde üç sigma kapısı çoğu senaryoda bu ödünleşimin tatlı noktasıdır.

#### Mini Test (Bölüm 02)

1. **Bant genişliği B = 15 MHz olan bir radarın temel menzil çözünürlüğü ΔR = c / (2B) kaç metredir?**
   - A) 5 m
   - B) 10 m *(Doğru)*
   - C) 15 m
   - D) 30 m
   - *Açıklama:* ΔR = c / (2B) = (3 × 10⁸ m/s) / (2 × 15 × 10⁶ Hz) = 10 m olur.

2. **1 boyutlu bir menzil kapısı yalnızca ±1σ genişliğinde açılırsa, sıfır biaslı Gauss menzil hatası altında hedefin kapı dışında kalma olasılığı yaklaşık kaçtır?**
   - A) %0,27
   - B) %4,55
   - C) %31,73 *(Doğru)*
   - D) %50,0
   - *Açıklama:* ±1σ içinde kalma olasılığı %68,27 olduğundan, kapı dışında kalma (miss) olasılığı 100 − 68,27 = %31,73 olur.

## Bölüm 03: 2B ve 3B Saçılma — Kovaryans Elipsi, CEP ve DRMS

### ch03-s1 — 1B’den 2B’ye Geçiş Tuzağı

Belirsizlik mühendisliğindeki en şaşırtıcı gerçeklerden biri boyut arttıkça olasılıkların hızla düşmesidir. Bir boyutta üç sigma yüzde doksan dokuz virgül yetmiş üç kapsama verir. Peki yatay ve dikey eksenlerde eşit standart sapmalı iki boyutlu dairesel bir dağılımda bir sigma yarıçaplı dairenin içine noktaların yüzde kaçı düşer? Altmış sekiz değil, yalnızca yüzde otuz dokuz virgül otuz beş! İki sigma dairesi yüzde seksen altı virgül kırk yedi, üç sigma dairesi ise yüzde doksan sekiz virgül seksen dokuz kapsar. Çünkü iki eksenin kareleri toplamı iki serbestlik dereceli ki-kare dağılımına uyar ve dairesel sınır kare kutunun köşelerini keser. İki boyutta yüzde doksan dokuz virgül yetmiş üç kapsama elde etmek için yarıçap üç değil yaklaşık üç virgül kırk dört sigma gerekir.

### ch03-s2 — Kovaryans Matrisi ve Elipsin Dönmesi

Gerçek dünyada hatalar nadiren kusursuz bir daire oluşturur. Örneğin bir radarın menzil hatası on metre iken çapraz menzil hatası yüz metre olabilir. Bu anizotropik belirsizliği ikiye iki kovaryans matrisi P ile temsil ederiz. Köşegen elemanlar x ve y eksenlerindeki varyanslardır: sigma x kare ve sigma y kare. Köşegen dışı elemanlar ise iki eksen arasındaki korelasyonu, yani ro çarpı sigma x çarpı sigma y terimini taşır. Korelasyon sıfırsa elips koordinat eksenlerine paralel oturur. Korelasyon sıfırdan farklıysa elips döner; yani bir eksende pozitif hata gördüğünüzde diğer eksende de belirli bir yöne kayma beklersiniz. Köşegen dışı terimleri ihmal edip elipsi daire sanmak, hem gerçek en uzun belirsizlik eksenini hem de güvenli koridor açısını yanlış hesaplamanıza yol açar.

### ch03-s3 — Özdeğerler, Özvektörler ve 3B Elipsoid

Eğik bir kovaryans elipsini anlamanın en temiz yolu, onun doğal eksenlerine bakmaktır. Kovaryans matrisi simetrik ve pozitif yarı tanımlı olduğu için her zaman birbirine dik özvektörlere sahiptir. Bu özvektörler elipsin büyük ve küçük eksenlerinin doğrultusunu gösterir. Karşılık gelen özdeğerlerin karekökleri ise bu doğal eksenler boyunca bir sigma yarı uzunluklarını verir. Üç boyuta çıktığımızda üçe üç kovaryans matrisi uzayda yönlenmiş bir hata elipsoidi tanımlar. Dikkat: üç boyutlu bir kürede bir sigma yarıçapı yalnızca yüzde on dokuz virgül dokuz, iki sigma yüzde yetmiş üç virgül dokuz, üç sigma ise yüzde doksan yedi virgül bir olasılık kapsar. Üç boyutta yüzde doksan dokuz kapsama için yaklaşık üç virgül otuz yedi sigma ölçeği gerekir.

### ch03-s4 — CEP, R95, DRMS ve 2DRMS Sözlüğü

Farklı mühendislik disiplinleri iki boyutlu saçılmayı farklı metriklerle raporlar ve bunları birbirine karıştırmak büyük tasarım hatalarına yol açar. CEP, yani Dairesel Olası Hata, noktaların tam yüzde ellisini içine alan dairenin yarıçapıdır; dairesel Gauss dağılımında bir nokta on yedi yetmiş dört sigmaya eşittir. DRMS, kök ortalama kare uzaklıktır ve dairesel durumda kök iki sigma, yani yaklaşık yüzde altmış üç virgül iki olasılık verir. 2DRMS yaklaşık yüzde doksan sekiz virgül iki, R95 ise yüzde doksan beş kapsama yarıçapıdır ve iki virgül kırk dört yedi sigmaya denk gelir. R95 değeri aynı sensörde CEP değerinin iki katından büyüktür. Bir şartnamede elli metre yazıyorsa ilk sorunuz şu olmalıdır: bu CEP mi, DRMS mi, yoksa R95 mi?

#### Mini Test (Bölüm 03)

1. **İki boyutlu izotropik (σ_x = σ_y = σ, ρ = 0) Gauss dağılımında 1σ yarıçaplı dairenin içine düşen olasılık yaklaşık kaçtır?**
   - A) %68,27
   - B) %50,00
   - C) %39,35 *(Doğru)*
   - D) %19,90
   - *Açıklama:* 2B dairesel Gauss dağılımında P(r ≤ kσ) = 1 − exp(−k²/2) formülü geçerlidir. k = 1 için 1 − e^(−0,5) ≈ 0,3935 (%39,35) bulunur.

2. **σ_x = σ_y = 20 m (ρ = 0) olan bir 2B konum hatasının CEP (%50) değeri yaklaşık kaç metredir?**
   - A) 10,0 m
   - B) 20,0 m
   - C) 23,5 m *(Doğru)*
   - D) 49,0 m
   - *Açıklama:* İzotropik 2B Gauss için CEP = √(2 ln 2)·σ ≈ 1,1774·σ olur. 1,1774 × 20 ≈ 23,55 m.

## Bölüm 04: Hataların Birleşimi — RSS ve Ortak Hata İptali

### ch04-s1 — Neden Düz Toplanmaz? Pisagor ve RSS

Bir sistemde iki bağımsız hata kaynağı düşünün: radarın bir sigma hatası otuz metre, platform konumlama hatası yirmi beş metre. İlk refleks bunları düz toplayıp elli beş metre demektir. Oysa iki bağımsız rastgele hatanın her ikisinin de aynı anda aynı yönde uç değer alması çok nadirdir; çoğu zaman biri artı yöne giderken diğeri eksi yöne gider ve kısmen birbirini söndürür. İstatistikte toplanan şey standart sapmalar değil varyanslardır. Dolayısıyla toplam standart sapma, karelerinin toplamının kareköküdür; buna RSS deriz. Otuzun karesi dokuz yüz, yirmi beşin karesi altı yüz yirmi beş; toplam bin beş yüz yirmi beşin karekökü yaklaşık otuz dokuz metredir. Tıpkı iki dik vektörün hipotenüsü gibi: bağımsız hatalar birbirine dik yönlerde birleşir ve gerçekçi bütçe düz toplamdan belirgin biçimde küçüktür.

### ch04-s2 — Baskın Hata Kuralı: Bütçeyi Nereye Harcamalı?

RSS kuralının mühendislikte çarpıcı bir sonucu vardır: baskın hata hakimiyeti. Yüz metrelik bir hata kaynağının yanına on beş metrelik ikinci bir bağımsız hata eklerseniz toplam yüz on beş metre olmaz; yüzün karesi artı on beşin karesinin karekökü yalnızca yüz bir virgül bir metre çıkar! Şimdi tersinden düşünün: on beş metrelik o küçük hatayı milyonlarca lira harcayıp tamamen sıfıra indirseniz bile toplam belirsizlik yalnızca bir virgül bir metre iyileşir. Çünkü küçük bileşenin toplam varyanstaki payı yalnızca yüzde iki virgül ikidir. Buna karşılık yüz metrelik baskın hatayı yüzde otuz azaltmak toplamı doğrudan yetmiş iki metreye çeker. Hata bütçesi mühendisliğinde altın kural budur: her zaman varyans payı en büyük olan baskın terimi avla.

### ch04-s3 — Korelasyon Farkı ve Ortak Hata İptali

Peki iki hata kaynağı bağımsız değilse ne olur? İşte burada korelasyon katsayısı ro devreye girer. İki hata aynı yönde birlikte sürükleniyorsa, yani ro artı bire yakınsa, toplama işleminde şansınız kalmaz: hatalar düz toplanır ve en kötü duruma ulaşır. Ama bu madalyonun olağanüstü bir öteki yüzü vardır: fark alma! Hedefin konumunu ve kendi platformunuzun konumunu aynı radar veya aynı referans sensörle ölçerseniz, ikisinde de aynı ortak sapma bulunur. Göreli konumu bulmak için ikisini çıkardığınızda ortak hata eksi iki ro sigma bir sigma iki terimiyle birbirini iptal eder. Diferansiyel uydu seyrüseferi de tam bu ilkeyle çalışır. Kendi platformunu aynı sensörle izlemenin gücü işte bu ortak hata iptalinden gelir.

### ch04-s4 — Genel Varyans Formülü ve Sistem Uygulaması

İki hata kaynağının toplamı veya farkı için evrensel yasa tek satırdadır: toplam varyans eşittir sigma bir kare artı sigma iki kare, toplamada artı, çıkarmada eksi iki ro sigma bir sigma iki. Ro sıfırken bu yasa tanıdık RSS formülüne döner. Ro artı birken toplamada düz toplama, çıkarmada ise mutlak farka, yani tam ortak mod iptaline indirgenir. Gerçek bir sistem bütçesinde ilk iş hangi hata terimlerinin bağımsız, hangilerinin aynı saate, aynı atmosfere veya aynı montaj eksenine bağlı olduğunu ayırmaktır. Ayrıca bilinen sabit biasların rastgele gürültüyle körü körüne karekök toplamına sokulmaması gerekir. Korelasyonu yanlış sıfır varsaymak bütçeyi tehlikeli biçimde iyimser yapar; fark ölçümündeki ortak mod iptalini gözden kaçırmak ise gereksiz yere pahalı sensör seçtirir.

#### Mini Test (Bölüm 04)

1. **Bağımsız iki hata kaynağı σ₁ = 100 m ve σ₂ = 15 m olarak verilmiştir. Toplam RSS standart sapması yaklaşık kaç metredir?**
   - A) 115,0 m
   - B) 107,5 m
   - C) 101,1 m *(Doğru)*
   - D) 85,0 m
   - *Açıklama:* σ_top = √(100² + 15²) = √(10000 + 225) = √10225 ≈ 101,12 m. Baskın hata (100 m) toplam varyansın %97,8’ini oluşturur.

2. **Hedef ve öz-platform konumları aynı sensörle ölçüldüğünde her ikisinde de ortak σ = 40 m hata ve ρ = +0,85 korelasyon oluşuyor. Göreli konum hatası (fark) σ_göreli yaklaşık kaç metredir?**
   - A) 56,6 m
   - B) 80,0 m
   - C) 21,9 m *(Doğru)*
   - D) 40,0 m
   - *Açıklama:* Farkta ortak hata iptali: σ_göreli = √(σ₁² + σ₂² − 2ρσ₁σ₂) = √(1600 + 1600 − 2·0,85·1600) = √480 ≈ 21,91 m.

## Bölüm 05: Açısal Belirsizlik ve Çapraz Menzil

### ch05-s1 — Derece, Miliderece ve Altın Miliradyan Kuralı

Açısal hataları konuşurken radyan ile derece arasındaki geçişi saniyeler içinde yapabilmek mühendise büyük hız kazandırır. Bir radyan yaklaşık elli yedi virgül üç derecedir. Bunu bine böldüğünüzde bir miliradyan elde edersiniz ve miliradyanın olağanüstü bir pratik anlamı vardır: bir miliradyanlık açı hatası, bir kilometre mesafede tam bir metre çapraz kayma yaratır! Bir derece yaklaşık on yedi virgül kırk beş miliradyandır; yani sıfır virgül bir derecelik, diğer deyişle yüz miliderecelik bir açı hatası bir virgül yetmiş beş miliradyana denktir. Sahada miliderece ile miliradyanı karıştırmak elli yedi katlık bir felakete yol açar; bu yüzden tüm hesaplarda birimleri açıkça yazarız. Bu oran sayesinde herhangi bir radar şartnamesini okur okumaz metre karşılığını zihninizde canlandırabilirsiniz.

### ch05-s2 — Çapraz Menzil Büyümesi: R Çarpı Sigma Teta

Menzil hatası mesafeden büyük ölçüde bağımsız kalabilir; on kilometrede de altmış kilometrede de örneğin on beş metre olabilir. Oysa açısal hatanın metreye dönüşümü menzil ile doğrusal olarak büyür: sigma çapraz eşittir menzil R çarpı açısal standart sapma sigma teta. İki miliradyanlık açısal doğruluğa sahip bir sensör düşünün. On kilometrede çapraz menzil hatası yalnızca yirmi metredir. Aynı sensör altmış kilometrede tam yüz yirmi metre, yüz kilometrede ise iki yüz metre çapraz belirsizlik üretir! Üç sigma zarfı yüz kilometrede altı yüz metreye, yani altı futbol sahası genişliğine ulaşır. Bu yüzden uzun menzilli algılamada hata bütçesinin tartışmasız kralı neredeyse her zaman menzil değil, açısal belirsizliktir.

### ch05-s3 — Polardan Kartezyene: Krep ve Puro Elipsoidleri

Radarlar dünyayı kutupsal koordinatlarda, yani menzil, yanca ve yükseliş açısıyla ölçer; ama takip filtreleri ve platformlar çoğunlukla Kartezyen x, y, z eksenlerinde çalışır. Kutupsal kovaryansı Kartezyen uzaya taşırken Jakobiyen matrisi devreye girer ve ortaya çarpıcı bir geometri çıkar. Kısa menzilde menzil ve çapraz hatalar birbirine yakın olduğundan elipsoid küreye benzer. Mesafe uzadıkça menzil ekseni ince kalırken yanca ve yükseliş eksenleri menzille orantılı olarak şişer; belirsizlik bulutu görüş hattına dik dev bir krep veya yassı disk şeklini alır. Kırk beş derecelik bir bakış açısında Kartezyen x ve y hataları arasında eksi doksan sekiz yüzdelik güçlü korelasyon doğar. Hata elipsini yanlışlıkla izotropik daire sanmak, çapraz yöndeki gerçek riski ağır biçimde gizler.

### ch05-s4 — Hüzme Genişliği, Monopulse ve SNR

Peki bir radarın açısal sigmasını fiziksel olarak ne belirler? İki temel nicelik: antenin üç desibel hüzme genişliği ve hedeften dönen sinyal-gürültü oranı. Monopulse radarlarda hedef aynı anda toplam ve fark kanallarıyla karşılaştırılır; böylece hüzme genişliğinin çok küçük bir kesrine kadar açı kestirimi yapılabilir. Teorik termal gürültü sınırı, açısal standart sapmanın hüzme genişliği bölü monopulse eğimi çarpı karekök iki SNR olduğunu söyler. Örneğin iki derecelik hüzmeye ve on altı desibel SNR'a sahip bir radar, kabaca hüzmenin onda birinin altına inebilir. Daha büyük anten açıklığı hüzmeyi daraltarak açısal doğruluğu doğrudan iyileştirir. Ancak unutmayın: SNR ne kadar yükselirse yükselsin, anten kalibrasyon artığı ve radom kırılması alt sınırı, yani açısal tabanı belirler.

#### Mini Test (Bölüm 05)

1. **Açısal hatası 1σ = 2 mrad olan bir radar, R = 60 km mesafedeki hedefte kaç metre çapraz menzil belirsizliği (1σ) üretir?**
   - A) 12 m
   - B) 60 m
   - C) 120 m *(Doğru)*
   - D) 360 m
   - *Açıklama:* σ_çapraz = R · σ_θ = 60.000 m × 0,002 rad = 120 m. (Altın kural: 1 mrad = 1 m/km → 2 mrad × 60 km = 120 m.)

2. **Menzil hatası sabit 15 m, açısal hatası 2,5 mrad olan bir radarın 80 km mesafedeki 3B belirsizlik elipsoidi nasıl bir şekil alır?**
   - A) Kusursuz bir küre
   - B) Görüş hattı boyunca uzun bir iğne
   - C) Görüş hattı boyunca ince (15 m), çapraz düzlemde geniş (200 m) yassı bir disk/krep *(Doğru)*
   - D) Yalnızca dikey eksende sıfır kalınlıklı bir çizgi
   - *Açıklama:* 80 km’de çapraz menzil 1σ = 80 × 2,5 = 200 m iken menzil 1σ = 15 m kalır; elipsoid görüş hattına dik yönde çok genişleyen yassı bir disk şeklindedir.

## Bölüm 06: Sensör Hataları — Radar, AESA Tarama Kaybı ve Ortam

### ch06-s1 — Radar Hata Kaynakları: Gürültü, Glint ve Çoklu Yol

Bir radarın açısal ve menzil hatası yalnızca alıcıdaki termal gürültüden ibaret değildir. Hedef tek bir nokta değil, kanat, gövde ve motor gibi çok sayıda yansıtıcıdan oluşan karmaşık bir cisimdir. Bu yansımaların faz girişimi hedefin görünür yansıma merkezini rastgele kaydırır; buna hedef parıltısı yani glint denir ve kısa menzilde bazen hedefin fiziksel sınırlarının bile dışına taşabilir. Uzak menzilde termal gürültü baskınken, yakın mesafede glint açısal hatayı ele geçirir. Buna ek olarak atmosferik kırılma radar ışınını hafifçe büker, deniz veya düz zemin üzerindeki yansımalar ise doğrudan gelen sinyalle karışarak çoklu yol hatası üretir. Gerçekçi bir sensör bütçesi bu dört kaynağın her birini ayrı terim olarak hesaba katar.

### ch06-s2 — AESA Tarama Kaybı ve Kosinüs Yasası

Aktif elektronik taramalı diziler, yani AESA radarlar, mekanik dönme olmadan hüzmeyi mikro saniyeler içinde yönlendirir. Fakat fiziğin bedeli vardır: hüzmeyi anten normalinden teta tarama açısıyla yana çevirdiğinizde antenin hedefe bakan etkin açıklığı kosinüs teta çarpanıyla daralır. Daralan açıklık iki şeyi aynı anda kötüleştirir: hüzme genişliği bir bölü kosinüs teta kadar açılır ve iki yönlü anten kazancı düştüğü için SNR azalır. Altmış derece tarama açısında kosinüs sıfır virgül beştir; hüzme tam iki kat genişler ve iki yönlü kazanç kaybı da eklendiğinde termal açısal sigma dört katına kadar tırmanabilir. Bu yüzden pratikte elektronik tarama çoğunlukla altmış dereceyle sınırlanır ve AESA şartnamesi her zaman tarama açısının fonksiyonu olarak verilmelidir.

### ch06-s3 — Kargaşa ve Alçak İrtifada Yükseliş Hatası

Deniz yüzeyine veya engebeli araziye çok yakın uçan bir hedefi izlemek, radar mühendisliğinin en çetin problemlerinden biridir. İlk olarak deniz dalgaları ve yer yüzeyi, hedef yankısına kıyasla çok güçlü kargaşa sinyali döndürür; Doppler filtresi kargaşayı bastırsa da sinyal-kargaşa oranı düşer. İkinci olarak hedef ile onun deniz yüzeyindeki ayna görüntüsü aynı radar hüzmesi içine girdiğinde monopulse yükseliş kanalı iki kaynağı ayıramaz ve görünür yükseliş açısı şiddetle salınır. Dalga boyu ve yüzey pürüzlülüğüne bağlı bu ayna girişimi, hedefin bazen gerçekte olduğundan çok daha alçakta ya da yüksekte görünmesine yol açar. Sonuçta yükseliş eksenindeki belirsizlik, yanca eksenindekinin birkaç katına çıkabilir ve elips dikeyde ciddi biçimde uzar.

### ch06-s4 — Radyo Ufku ve Ölçüm Kesintisinde Belirsizlik

Dünya küresel olduğu için radar dalgaları ufkun ötesindeki alçak hedefleri doğrudan göremez. Atmosferin yoğunluk gradyanı dalgaları hafifçe aşağı büktüğünden etkin Dünya yarıçapı gerçek yarıçapın dört bölü üç katı alınır; buna dört bölü üç radyo ufku modeli denir. Örneğin yirmi beş metre yükseklikteki bir radar anteninin deniz seviyesindeki ufku yaklaşık yirmi virgül altı kilometredir; hedef daha yüksekteyse iki ufuk mesafesi toplanır. Hedef ufkun altına indiğinde veya kısa süreli gölgeleme yaşadığında yeni ölçüm kesilir. Ölçüm gelmediği her saniyede sistem yalnızca son hız tahminiyle serbest öngörü yapar; hız belirsizliği zamanla çarpılır, olası manevra ise zamanın karesiyle eklenir ve kovaryans elipsi durdurulamaz biçimde şişmeye başlar.

#### Mini Test (Bölüm 06)

1. **Bir AESA anteninde hüzme normalden θ = 60° yana tarandığında, geometrik açıklık daralmasına bağlı hüzme genişliği yaklaşık kaç katına çıkar?**
   - A) 1,15 kat
   - B) 1,41 kat
   - C) 2,00 kat *(Doğru)*
   - D) 4,00 kat
   - *Açıklama:* Etkin açıklık cos(θ) ile azaldığı için hüzme genişliği 1 / cos(θ) oranında büyür. cos(60°) = 0,5 olduğundan hüzme 1 / 0,5 = 2 kat genişler (ayrıca SNR düşüşü açısal σ’yı daha da artırır).

2. **Standart 4/3 Dünya yarıçapı modelinde h₁ = 25 m yükseklikteki bir radarın deniz yüzeyindeki (h₂ = 0 m) radyo ufku d ≈ 4,12·√h₁ km kaç kilometredir?**
   - A) 10,3 km
   - B) 20,6 km *(Doğru)*
   - C) 41,2 km
   - D) 82,4 km
   - *Açıklama:* d_ufuk ≈ 4,12 · √(25) = 4,12 × 5 = 20,6 km.

## Bölüm 07: Zamanla Büyüyen Hata — INS Sürüklenmesi ve Veri Yaşı

### ch07-s1 — Ataletsel Seyrüsefer Neden Sürüklenir?

Bir ataletsel seyrüsefer birimi, yani INS, dışarıdan hiçbir radyo sinyali almadan yalnızca ivmeölçer ve jiroskoplarla kendi konumunu hesaplar. Ancak ivmeden hıza bir kez, hızdan konuma ikinci kez integral alırsınız. İşte tehlike bu çift integraldedir: ivmeölçerdeki küçücük bir sabit sapma b a, zamanın karesiyle büyüyerek yarım b a t kare konum hatası üretir. Örneğin yalnızca bir mili g ivmeölçer sapması yüz saniye sonunda kırk dokuz metre konum hatası doğurur. Jiroskop sapması ise platformun tutum açısını zamanla kaydırır; dikey eksen yanlış hesaplanınca yerçekimi ivmesinin yatay bileşeni yanlışlıkla ileri ivme sanılır ve zamanın küpüyle büyüyen bir sürüklenme başlar. Başlangıç hizalama hatası da bu büyümenin tohumudur.

### ch07-s2 — Rastgele Yürüyüş ve Şişen Hata Zarfı

Sabit sapmalar kalibrasyonla kısmen azaltılsa bile ataletsel sensörlerdeki beyaz gürültünün integrali durdurulamaz. Hız rastgele yürüyüşü ve açı rastgele yürüyüşü, dışarıdan GNSS veya radar düzeltmesi gelmediği sürece belirsizliği sürekli büyütür. Örneğin saniyede bir metre mertebesinde tipik bir sürüklenme profiliyle otuz saniye sonunda otuz metre, altmış saniyede altmış ila seksen metre, yüz yirmi saniyede ise yüz elli metreyi aşan bir standart sapma zarfı oluşabilir. Çok uzun uçuşlarda ise Dünya'nın küreselliği hatayı sonsuza götürmek yerine seksen dört dakikalık Schuler salınımına çevirir. Başka deyişle INS kısa sürede son derece pürüzsüz ve kesintisiz veri verir; ancak uzun süre yardımsız bırakıldığında belirsizlik küresi sessizce büyür.

### ch07-s3 — Veri Yaşı ve Hedef Manevrasının Maliyeti

Bir radar ölçümü yaptığı an ile o bilginin bir veri bağı üzerinden uçan bir platforma ulaştığı an arasında her zaman bir gecikme, yani veri yaşı tau vardır. Platform bu eski konumu şimdiki zamana ileri taşımak zorundadır. Eğer hedefin hız tahmininde sigma v kadar hata varsa, bu hata veri yaşı tau ile çarpılarak doğrudan konum hatasına dönüşür. Dahası hedef o gecikme süresince bilinmeyen bir a manevrası yaparsa, buna ek olarak yarım a tau kare kadar bir sapma doğar. İki saniyelik gecikmede yalnızca iki g'lik bir manevra neredeyse kırk metre, üç saniyede seksen sekiz metre, dört saniyede ise yüz elli yedi metre ek belirsizlik yaratır. Bu yüzden zaman damgası olmayan bir konum paketi, hareketli hedefte gürültülü ölçümden bile daha tehlikelidir.

### ch07-s4 — Güncelleme Hızı ile Gecikme Ödünleşimi

Sistem tasarımında sıkça sorulan soru şudur: saniyede iki kez gelen ama yarım saniye gecikmeli ve biraz gürültülü bir iz verisi mi daha iyidir, yoksa beş saniyede bir gelen ama tek başına çok hassas bir ölçüm mü? Yanıt hedef dinamiğinde saklıdır. Sabit hızla düz giden bir hedefte yavaş ama hassas güncelleme iyi çalışır. Fakat manevra yapabilen bir hedefte uzun güncelleme periyodu boyunca yarım a t kare terimi patlar ve elips hızla şişer. Unutmayın ki en kötü anlık veri yaşı, iletim gecikmesi ile güncelleme periyodunun toplamına eşittir. Bu yüzden hata bütçesinde yalnızca konum standart sapması değil, maksimum veri yaşı ve en düşük güncelleme hızı da her zaman birlikte şart koşulur.

#### Mini Test (Bölüm 07)

1. **İvmeölçerde sabit b_a = 1 mg ≈ 0,00981 m/s² sapma varsa, çift integral sonucu t = 100 s sonunda oluşan konum sürüklenmesi ½·b_a·t² yaklaşık kaç metredir?**
   - A) 0,98 m
   - B) 9,81 m
   - C) 49,1 m *(Doğru)*
   - D) 98,1 m
   - *Açıklama:* Δx = 0,5 × 0,00981 × 100² = 0,5 × 98,1 = 49,05 m. İki kez integral alındığı için hata t² ile büyür.

2. **Veri yaşı τ = 3 s iken hedef a = 2g ≈ 19,62 m/s² ivmeyle beklenmedik bir manevra yaparsa, ileri taşıma (extrapolation) kaynaklı ek sapma ½·a·τ² yaklaşık kaç metredir?**
   - A) 29,4 m
   - B) 58,9 m
   - C) 88,3 m *(Doğru)*
   - D) 176,6 m
   - *Açıklama:* Δx_manevra = 0,5 × 19,62 × 3² = 0,5 × 19,62 × 9 = 88,29 m.

## Bölüm 08: Kararlı Hâl Takibi ve İz Filtreleme

### ch08-s1 — Gürültülü Konumdan Hız Hesaplamanın Felaketi

Bir hedefin hızını bulmak için iki ardışık konum ölçümünü çıkarıp zaman aralığına bölmek kulağa son derece masum gelir. Şimdi matematiğe bakalım: konum standart sapması otuz metre ve ölçümler arasında yarım saniye olsun. İki bağımsız ölçümün farkının standart sapması kök iki çarpı otuz, yani kırk iki virgül dört metredir. Bunu yarım saniyeye böldüğünüzde hız hatası saniyede tam seksen beş metre çıkar! Yani saatte üç yüz kilometrenin üzerinde bir hız saçılması! Üstelik örnekleme aralığını kısaltıp daha sık ölçüm aldıkça bu ham türev gürültüsü ters orantılı olarak daha da büyür. İşte bu yüzden gerçek hiçbir takip sistemi ham konum farkını doğrudan hız diye kullanmaz; zaman içinde çok sayıda ölçümü birleştiren bir iz filtresine ihtiyaç duyar.

### ch08-s2 — Geçici Evre ve Kararlı Hâl (Steady-State)

Bir iz takip filtresi hedefi ilk kez yakaladığında elinde yalnızca bir iki tarama vardır; bu ilk saniyelerde konum ve özellikle hız belirsizliği çok büyüktür. Buna geçici evre, yani yakınsama süreci denir. Yeni ölçümler geldikçe filtre hedefin doğrultusunu ve hızını öğrenir; kovaryans elipsi hızla küçülerek belirli bir alt tabana oturur. Bu oturduğu denge durumuna kararlı hâl, yani steady-state diyoruz. Genellikle beş ila on tarama sonra filtrenin hatası bu kararlı tabana yerleşir ve artık her yeni taramada tahmin ile güncelleme birbirini dengeler. Mühendislik şartnamelerinde konum ve hız doğruluğu neredeyse her zaman "kararlı hâlde" koşuluyla yazılır; çünkü iz başlatmanın ilk iki taramasında hiçbir filtre kararlı hâl performansını veremez.

### ch08-s3 — Kovaryans Döngüsü: Tahmin Şişer, Güncelleme Daralır

Birbirinden bağımsız N adet ölçümün ortalamasını aldığınızda rastgele hata bir bölü karekök N oranında bastırılır; örneğin dokuz ölçüm standart sapmayı üçe böler. Alfa-beta ve Kalman filtreleri bu prensibi hareketli hedeflere uyarlar. Her tarama döngüsü iki ritmik adımdan oluşur: önce tahmin adımında hareket modeli hedefi ileri taşır ve süreç gürültüsü eklendiği için belirsizlik elipsi şişer. Hemen ardından yeni sensör ölçümü geldiğinde güncelleme adımı eski tahmin ile yeni ölçümü belirsizliklerinin tersiyle ağırlıklandırarak birleştirir ve elips daralır. Böylece ortaya çıkan sonuç hem eski tahminden hem tek ölçümden daha keskindir. Kararlı hâlde bu şişme ve daralma tam bir testere dişi dengesine oturur.

### ch08-s4 — Manevra İkilemi: Proses Gürültüsü Q ve Ölçüm R

Filtreyi ne kadar ağır yapmalıyız? İşte iz takibinin kalbindeki Q ile R ödünleşimi budur. Ölçüm gürültüsü R'ye göre proses gürültüsü Q'yu çok küçük seçerseniz, filtre hedefin neredeyse hiç manevra yapmayacağına inanır. Düz giden bir hedefte harika bir gürültü bastırma sağlar ve elipsi küçücük yapar. Ama hedef aniden sert bir dönüş yaptığında ağır filtre yeni ölçümlere yavaş güvenir ve hedefin gerisinde kalır; buna iz gecikmesi, yani lag denir ve ivmeyle orantılı büyür. Q'yu büyütürseniz manevrayı çabuk yakalarsınız ama düz uçuşta gürültü bastırmanız zayıflar. Modern takip sistemleri bu ikilemi düz uçuş ve manevra modellerini paralel çalıştıran çoklu model filtrelerle yönetir.

#### Mini Test (Bölüm 08)

1. **Bağımsız iki konum ölçümünün her birinde σ_p = 20 m gürültü varsa ve Δt = 0,5 s arayla alınıp v = (x₂ − x₁) / Δt hesaplanırsa, ham hız hatası σ_v yaklaşık kaç m/s olur?**
   - A) 20,0 m/s
   - B) 28,3 m/s
   - C) 40,0 m/s
   - D) 56,6 m/s *(Doğru)*
   - *Açıklama:* σ_v = √(2)·σ_p / Δt = 1,4142 × 20 / 0,5 = 56,57 m/s. Kısa Δt’de ham türev ölçüm gürültüsünü şiddetle büyütür.

2. **Bir Kalman iz filtresinde proses gürültüsü Q çok küçük, ölçüm gürültüsü R ise görece büyük seçilirse aşağıdakilerden hangisi gerçekleşir?**
   - A) Düz giden hedefte gürültü iyi bastırılır ama hedef manevra yaptığında iz geride kalır (lag artar) *(Doğru)*
   - B) Manevra anında gecikme sıfıra iner ama düz uçuşta gürültü sonsuz olur
   - C) Filtre her ölçümü doğrudan çıktı olarak kopyalar
   - D) Kararlı hâl kovaryansı sonsuza ıraksar
   - *Açıklama:* Küçük Q/R oranı düşük Kalman kazancı demektir: düz hareketi pürüzsüzleştirir ama ani ivmelenmelere yavaş tepki vererek dinamik gecikme (lag) üretir.

## Bölüm 09: Arayıcı Devir-Teslimi ve 3σ Koni Kriteri

### ch09-s1 — Orta Safhadan Terminal Arayıcıya Geçiş

Uzun menzilli bir platform önce dış sensör desteği ve kendi ataletsel seyrüseferiyle orta safhada yol alır; hedefe yeterince yaklaştığında ise kendi üzerindeki terminal arayıcı başlığını açar. Bu kritik geçiş anına devir-teslim, yani handover diyoruz. Devir-teslim anında belirleyici olan mutlak koordinat hatası değil, platformun "hedef tam şurada" dediği nokta ile gerçek hedef arasındaki göreli hata elipsoididir. Bu elipsoid; dış radar iz hatası, veri bağı gecikmesi, hedef manevrası ve platformun kendi INS sürüklenmesinin bileşkesidir. Buna bir de platformun kendi tutum ve montaj hizalama belirsizliği eklenir. Eğer platform da aynı dış radarla izleniyorsa ortak hatalar fark alırken kısmen iptal olur.

### ch09-s2 — Metreden Dereceye: Odak Düzlemine İzdüşüm

Arayıcı başlık hedefi metre cinsinden değil, kendi bakış eksenine göre açısal uzayda, yani yanca ve yükseliş dereceleri cinsinden görür. Bu nedenle üç boyutlu metre cinsinden göreli belirsizlik elipsoidi, devir-teslim anındaki kalan mesafeye bölünerek odak düzlemine iz düşürülür: açısal standart sapma yaklaşık çapraz konum sigması bölü kalan menzildir. Örneğin kalan mesafe on kilometre ve çapraz bir sigma yüz metre ise açısal bir sigma on miliradyan, yani yaklaşık sıfır virgül elli yedi derecedir. Üç sigma konisi ise bir virgül yetmiş iki derece yarı açılı bir belirsizlik çemberi çizer. Buna ek olarak platformun kendi yalpa ve yunuslama tutum hatası da odak düzlemine doğrudan derece olarak eklenir.

### ch09-s3 — Görüş Alanı (FOV) ve Kilitlenme Marjı

Arayıcının tek bakışta veya hızlı tarama penceresinde kapsadığı açısal alan görüş alanı, yani FOV ile tanımlanır. Güvenilir bir kilitlenme için odak düzlemine yansıyan üç sigma hata elipsinin arayıcı penceresinin içine rahatça sığması gerekir. Pencerenin yarı açısı ile üç sigma elipsinin büyük yarı ekseni arasındaki farka kilitlenme marjı denir. İki boyutlu dairesel Gauss dağılımında yarı görüş açısı tam üç sigmaya eşitse ilk bakışta kilitlenme olasılığı yüzde doksan sekiz virgül seksen dokuzdur. Marj pozitifse hedef çok yüksek olasılıkla ilk bakışta yakalanır. Marj sıfırın altına inerse üç sigma zarfı görüş alanından taşar; hedef pencere dışında kalabilir ve arama süresi ya da kaçırma riski hızla yükselir.

### ch09-s4 — Erken Açma mı, Geç Açma mı?

Devir-teslim mesafesini seçmek mühendislikteki en güzel ödünleşimlerden biridir. Arayıcıyı çok uzakta, yani erken açarsanız kalan menzil büyük olduğu için metre cinsinden aynı hata küçük bir açıya denk gelir ve üç sigma elipsi görüş alanına kolayca sığar; ancak mesafe büyük olduğu için radar denklemindeki dördüncü kuvvet yasası yüzünden sinyal-gürültü oranı hızla düşer ve tespit zorlaşır. Arayıcıyı çok yakında, yani geç açarsanız sinyal güçlüdür ama aynı metre hatası küçük mesafeye bölündüğünden açısal elips patlar ve görüş alanını aşabilir. Kalan mesafe yarıya indiğinde odak düzlemindeki üç sigma yarıçapı tam iki katına çıkar. İdeal açma penceresi, SNR sınırı ile açısal üç sigma sınırının kesiştiği bölgedir.

#### Mini Test (Bölüm 09)

1. **Devir-teslim anında kalan mesafe R_kalan = 8 km ve çapraz göreli hata 1σ = 120 m ise, odak düzlemindeki 3σ açısal yarıçap yaklaşık kaç derecedir?**
   - A) 0,86°
   - B) 1,50°
   - C) 2,58° *(Doğru)*
   - D) 4,50°
   - *Açıklama:* 1σ açısal = 120 / 8000 = 0,015 rad = 15 mrad ≈ 0,859°. 3σ açısal = 3 × 0,859° ≈ 2,58°.

2. **Devir-teslim mesafesini (R_kalan) yarıya indirmek, metre cinsinden çapraz belirsizlik aynı kalırken odak düzlemindeki açısal 3σ yarıçapını nasıl etkiler?**
   - A) Yarıya düşürür
   - B) Değiştirmez
   - C) İki katına çıkarır *(Doğru)*
   - D) Dört katına çıkarır
   - *Açıklama:* σ_θ ≈ σ_çapraz / R_kalan olduğundan kalan mesafe yarıya indiğinde açısal belirsizlik iki kat büyür; bu yüzden çok geç açma FOV taşmasına yol açabilir.

## Bölüm 10: Monte Carlo Benzetimi ve Kilitlenme Olasılığı

### ch10-s1 — Analitik 3σ Ne Zaman Yetmez?

Şimdiye dek kurduğumuz RSS ve kovaryans elipsi denklemleri, hataların Gauss dağılımlı ve sistemin doğrusal olduğu varsayımına dayanır. Çoğu ön tasarım için bu analitik araçlar hızı ve sezgisel gücüyle eşsizdir. Fakat gerçek sistemler çoğu zaman doğrusal değildir: bir hedef aniden keskin manevra yapabilir, radar görüş ufku ölçümleri rastgele anlarda kesebilir, arayıcı penceresi dairesel değil dikdörtgen olabilir veya rüzgârla karışık tutum hataları dağılımı çarpıtabilir. Üstelik nadir veri kesintileri dağılımın kuyruklarını ağırlaştırarak analitik üç sigmanın ötesinde sürpriz taşmalar doğurabilir. Dağılım Gauss dışına çıktığında analitik üç sigma formülü ya fazla iyimser ya fazla kötümser kalır; işte o noktada sayısal benzetim devreye girer.

### ch10-s2 — Monte Carlo Yöntemi: Binlerce Sanal Koşum

Bin dokuz yüz kırk altı yılında Stanislaw Ulam ve John von Neumann'ın öncülüğünde doğan Monte Carlo yöntemi, karmaşık olasılık problemlerini şaşırtıcı bir sadelikle çözer. Sistem modelinizi kurarsınız ve her koşumda tüm belirsiz girişler için — radar gürültüsü, INS sapması, rüzgâr, veri gecikmesi, hedef manevrası — kendi olasılık dağılımlarından rastgele sayılar çekersiniz. Sonra bu sanal senaryoyu bin veya on bin kez tekrarlayıp her defasında hedefin görüş alanı içinde kalıp kalmadığını sayarsınız. Başarılı koşumların toplam koşuma oranı size doğrudan deneysel kilitlenme olasılığını verir. Böylece doğrusal olmayan fizik, paket kaybı ve tarama mantığı tek bir gerçekçi benzetimde eksiksiz sınanır.

### ch10-s3 — Örneklem Sayısı N ve Kuyruk Riski

Bir mühendis gelip "yirmi koşum yaptım, yirmisi de tuttu, başarımız yüzde yüz!" derse hemen durup binom güven aralığına bakmalısınız. Yirmi denemede sıfır hata görmek, gerçek olasılığın yüzde doksan dokuz olduğunu asla kanıtlamaz; yüzde doksan beş Wilson güven düzeyinde gerçek başarı oranı hâlâ yüzde seksen dört kadar düşük olabilir! Ünlü üç kuralına göre sıfır hatada başarısızlık üst sınırı yaklaşık üç bölü N kadardır. Özellikle yüzde doksan dokuz gibi yüksek olasılıklı kuyruk olaylarını doğrulamak için yüzlerce değil binlerce bağımsız koşum gerekir. Örneklem hatası bir bölü karekök N ile küçülür; yani hatayı yarıya indirmek için koşum sayısını dört katına çıkarmanız şarttır.

### ch10-s4 — Analitik Elips ve Nokta Bulutunun Çakıştırılması

Doğrulama ve geçerleme mühendisliğinde en güçlü disiplin, analitik hesap ile Monte Carlo benzetimini her zaman aynı grafikte üst üste koymaktır. İki yöntem doğrusal bölgede örtüşüyorsa hem formülleriniz hem simülasyon kodunuz birbirini doğrulamış demektir. İkisi ayrışmaya başladığı an ise paha biçilmez bir ipucu yakalarsınız: ya benzetimde bir birim veya işaret hatası vardır, ya da doğrusal olmayan bir fiziksel etki, örneğin tarama sınırı veya manevra çarpıklığı, dağılımın kuyruğunu uzatmıştır. Ayrıca iki tasarımı kıyaslarken aynı rastgele tohum dizisini kullanmak Monte Carlo gürültüsünü temizler. İyi bir hata bütçesi, tek bir yönteme değil bu disiplinli çapraz doğrulamaya yaslanır.

#### Mini Test (Bölüm 10)

1. **N = 20 bağımsız Monte Carlo koşumunun tamamı başarılı olduğunda (20/20 = %100), bu sonuç gerçek kilitlenme olasılığının %99’un üzerinde olduğunu kanıtlar mı?**
   - A) Evet, 20’de 20 sıfır hata demektir ve %99,73’ü garanti eder
   - B) Hayır; küçük N’de binom güven aralığı çok geniştir (%95 Wilson alt sınırı ~%83,9’dur) *(Doğru)*
   - C) Evet, çünkü Gauss dağılımı 20 örnekte tamamen yakınsar
   - D) Yalnızca sensör biası sıfırsa kanıtlar
   - *Açıklama:* N = 20, k = 20 için %95 Wilson güven aralığının alt sınırı yaklaşık %83,9’dur (Clopper-Pearson alt sınırı ~%83,2). Yüksek olasılıklı kuyrukları doğrulamak için binlerce koşum gerekir.

2. **Monte Carlo benzetiminde örneklem kaynaklı tahmin belirsizliğini (standart hatayı) yarıya indirmek için koşum sayısı N kaç katına çıkarılmalıdır?**
   - A) 2 katına
   - B) 3 katına
   - C) 4 katına *(Doğru)*
   - D) 10 katına
   - *Açıklama:* Monte Carlo standart hatası √(p(1−p)/N) ∝ 1/√N oranında küçülür; hatayı yarıya indirmek için N dört katına çıkarılmalıdır.

## Bölüm 11: Sistem Hata Bütçesi ve Kara Kutu Arayüz İsterleri

### ch11-s1 — Üstten Alta RSS Bütçe Ağacı

Bir sistem mimarı olarak elinizde en tepede tek bir hedef vardır: örneğin devir-teslim anında toplam üç sigma hatası en fazla üç yüz metre olmalı. Bu, toplam bir sigma bütçenizin yüz metre olduğu anlamına gelir; yani toplam varyans bütçeniz on bin metrekaredir. Şimdi bu on bin metrekareyi alt sistemlere paylaştırırsınız: diyelim yüzde ellisi dış radar izine, yüzde yirmi beşi ataletsel sürüklenmeye, yüzde on beşi veri yaşı ve gecikmeye, yüzde onu da sistem marjına. Karekökleri aldığınızda radar yaklaşık yetmiş bir metre, INS elli metre, gecikme otuz dokuz metre, marj ise otuz iki metre bir sigma payı alır. Böylece her ekip kendi sınırını net bilir ve marj tek merkezde şeffafça yönetilir. Buna üstten alta hata bütçesi dağıtımı denir.

### ch11-s2 — Duyarlılık Analizi ve Pareto Kaldıracı

Bütçe tutmadığında veya maliyet baskısı doğduğunda bütün alt sistemleri eşit oranda sıkıştırmak en verimsiz yoldur. Bunun yerine duyarlılık analizi yapılır: her bir hata kaleminin toplam varyanstaki yüzde payı hesaplanır. Matematik bize çok zarif bir gerçek gösterir: bir bileşeni yüzde on iyileştirdiğinizde toplam sigmada elde ettiğiniz oransal kazanç doğrudan o bileşenin varyans payına eşittir. Eğer bir kalem toplam varyansın yüzde yetmişini oluşturuyorsa onu yüzde yirmi iyileştirmek sistemde büyük bir nefes açar. Oysa varyansın yalnızca yüzde üçünü oluşturan başka bir bileşeni yarıya indirseniz bile toplam üç sigma neredeyse kıpırdamaz. Pareto prensibi hata bütçelerinde birebir işler: genellikle iki ya da üç baskın kalem toplam belirsizliğin yüzde sekseninden fazlasını belirler.

### ch11-s3 — Kara Kutu Arayüz İsterleri (TİD) Nasıl Yazılır?

İki farklı ekip veya alt sistem arasındaki sınırda, örneğin iz sağlayan sensör ile izi tüketen platform arasında, Teknik İster Dokümanı yani TİD yazılır. İyi bir arayüz isteri "kara kutu" prensibiyle yazılır: alıcı alt sistemin kendi iç mimarisini, görüş açısını veya gizli tasarım ayrıntılarını ifşa etmeden, yalnızca arayüz sınırında ölçülebilir girdi koşullarını tanımlar. Örneğin "kararlı hâlde, otuz derece tarama açısı içinde, hedef konum doğruluğu bir sigma elli metre, hız doğruluğu bir sigma iki metre bölü saniye, veri yaşı en çok sıfır virgül beş saniye ve güncelleme hızı en az iki hertz olacaktır" gibi net, sınanabilir maddeler kurulur. Böylece iki ekip birbirinin iç tasarımına bağımlı kalmadan özgürce ve güvenle geliştirme yapabilir.

### ch11-s4 — Şartnamede Düşülen Dört Ölümcül Tuzak

Sahada en çok tartışma çıkaran şartname kusurları dört başlıkta toplanır. Birincisi: "hata en fazla elli metre olacaktır" gibi mutlak sınır yazmak; oysa Gauss kuyruğu teorik olarak sonsuza uzanır, doğru ifade "bir sigma elli metre" veya "yüzde doksan dokuz virgül yedi olasılıkla yüz elli metre" olmalıdır. İkincisi: ölçüm koşulunu unutmak; kararlı hâl mi, tarama açısı kaç derece, hedef manevra yapıyor mu? Üçüncüsü: koordinat eksen takımını belirtmemek; radyal mı, çapraz mı, yatay mı, üç boyutlu küresel mi? Dördüncüsü ise test edilebilirliktir: hangi referans sensörle ve kaç bağımsız denemeyle kanıtlanacağı belirsiz bir ister, kağıt üstünde güzel görünse de gerçek mühendislikte geçersizdir.

#### Mini Test (Bölüm 11)

1. **Toplam 1σ bütçesi 100 m (toplam varyans 10.000 m²) olan bir sistemde 3 bağımsız alt sistemin varyans payları %50, %34 ve %16 olarak dağıtılırsa, %50 pay alan alt sistemin 1σ bütçesi yaklaşık kaç metredir?**
   - A) 50,0 m
   - B) 70,7 m *(Doğru)*
   - C) 86,6 m
   - D) 100,0 m
   - *Açıklama:* Varyans payı %50 = 5.000 m² olduğundan standart sapma payı √5000 ≈ 70,71 m olur (diğerleri √3400 ≈ 58,3 m ve √1600 = 40,0 m; √(70,71²+58,31²+40²) = 100 m).

2. **Aşağıdakilerden hangisi iyi yazılmış, sınanabilir bir kara kutu arayüz isterine (TİD) en uygun örnektir?**
   - A) Radar hatası her koşulda asla 40 metreyi geçmeyecektir.
   - B) Sensör, alıcının 6° görüş açısına sığacak kadar iyi veri verecektir.
   - C) Kararlı hâlde, ±45° tarama açısı içinde ve 50 km menzilde yatay konum hatası ≤ 40 m (1σ), veri yaşı ≤ 0,4 s ve güncelleme hızı ≥ 2 Hz olacaktır. *(Doğru)*
   - D) Konum doğruluğu sahada mümkün olduğunca yüksek tutulacaktır.
   - *Açıklama:* İyi bir kara kutu arayüz isteri; istatistiksel tanımı (1σ), eksen/boyutu (yatay), çalışma zarfını (kararlı hâl, tarama açısı, menzil) ve zamanlama sınırlarını (veri yaşı, hız) alıcının iç tasarımını ifşa etmeden ölçülebilir biçimde tanımlar.

## Bölüm 12: Gerçek Mühendislik Uygulamaları ve Sentez

### ch12-s1 — Uçtan Uca Bir Hata Bütçesi Zinciri

Şimdi öğrendiğimiz her halkayı tek bir uçtan uca mühendislik zincirinde birleştirelim. Bir gözetleme radarı kırk kilometrede bir hedefi yakalıyor; birkaç tarama sonra iz filtresi kararlı hâle oturuyor ve açısal çapraz menzil hatası altmış metre bir sigmaya iniyor. Bu iz verisi sıfır virgül dört saniye gecikmeyle hareketli bir platforma aktarılıyor; hız hatası ve olası hedef manevrası otuz beş metre ekliyor. Platformun kendi INS sürüklenmesi altmış saniye sonunda kırk beş metre katıyor. Karekök toplamı yaklaşık seksen üç metre bir sigma, yani iki yüz kırk sekiz metre üç sigma veriyor. On kilometre kalan mesafede bu, bir virgül kırk iki derecelik bir kilit konisi demektir; iki buçuk derecelik görüş alanına rahatça sığar — tüm zincir tek bir ortak dilde birleşti!

### ch12-s2 — Havacılık, Uzay ve Otonomide Aynı 3σ Dili

Bu derste kurduğumuz üç sigma belirsizlik dili yalnızca radar ve güdüme özgü değildir; güvenlik kritik bütün modern mühendisliğin ortak grameridir. Sivil havacılıkta RNP, yani Gerekli Seyrüsefer Performansı koridorları, uçağın toplam sistem hatasının zamanın en az yüzde doksan beşinde belirli deniz mili içinde kalmasını zorunlu kılar. Uydu yörünge tayininde yer istasyonu ölçümleri üç boyutlu kovaryans elipsoidleriyle çarpışma olasılığı hesabına girer ve eşik aşılınca kaçınma manevrası planlanır. Otonom araçlarda ise LIDAR, kamera ve radar füzyonu, şerit koruma ve frenleme kararlarını anlık üç sigma güven zarfları üzerinden verir. Alan değişir, ama matematik ve hata bütçesi disiplini birebir aynıdır.

### ch12-s3 — Saha Testi, Kabul ve Bias–Sigma Ayrımı

Kağıt üstünde kusursuz görünen hata bütçesinin son sınavı saha testidir. Test menzilinde yüksek hassasiyetli bir referans sistemle, örneğin diferansiyel GNSS veya optik izleyiciyle, sensörünüzün çıktısını zaman eşlemeli olarak karşılaştırırsınız. Referans sistem test edilen sensörden en az dört beş kat daha hassas olmalıdır ki kendi gürültüsü sonucu bozmasın. Elde edilen artık hataların ortalaması size sistematik sapmayı, yani biası verir; ortalama çıkarıldıktan sonraki karekök ortalama ise rastgele standart sapmayı, yani sigmayı ortaya koyar. Kısıtlı test sayısında örneklem sigmasının da bir güven aralığı olduğunu unutmadan ki-kare testiyle şartnameye uygunluk kanıtlanır. Eğer bias baskınsa kalibrasyona, sigma baskınsa sensör veya filtre ayarına dönülür.

### ch12-s4 — Belirsizliği Yöneten Mühendisin 7 Altın Kuralı

Yolculuğumuzu mühendislik masanızın başucuna asabileceğiniz yedi altın kuralla kapatalım. Bir: sayıyı asla çıplak söyleme, her zaman bir sigma mı üç sigma mı belirt. İki: biası kalibre et, rastgele sigmayı filtrele ve bütçele. Üç: iki ve üç boyutta olasılığın düştüğünü asla unutma. Dört: bağımsız hatalarda RSS ile baskın varyansı avla, fark ölçümünde ortak hata iptalini kullan. Beş: uzun menzilde açısal hata, elektronik tarama kaybı ve veri yaşını birlikte takip et. Altı: analitik üç sigmayı mutlaka Monte Carlo ile çapraz doğrula. Yedi: arayüz isterini kara kutu ve test edilebilir biçimde yaz. Artık belirsizlikten korkmuyor, onu güvenilir sistemler kurmanın en keskin mühendislik aracı olarak yönetiyorsunuz.

#### Mini Test (Bölüm 12)

1. **Bir uçtan uca zincirde bağımsız 1σ bileşenleri: radar izi 60 m, veri yaşı + manevra 35 m ve INS sürüklenmesi 45 m ise, toplam 1σ ve 3σ konum belirsizliği yaklaşık kaç metredir?**
   - A) 1σ ≈ 140 m, 3σ ≈ 420 m
   - B) 1σ ≈ 82,8 m, 3σ ≈ 248,3 m *(Doğru)*
   - C) 1σ ≈ 46,7 m, 3σ ≈ 140,0 m
   - D) 1σ ≈ 75,0 m, 3σ ≈ 225,0 m
   - *Açıklama:* σ_top = √(60² + 35² + 45²) = √(3600 + 1225 + 2025) = √6850 ≈ 82,76 m; 3σ = 3 × 82,76 ≈ 248,3 m.

2. **Saha kabul testinde referans sisteme göre ölçülen 100 hatanın ortalaması +18 m, ortalama çıkarıldıktan sonraki standart sapması 4 m çıkmıştır. Toplam RMS hata ve en etkili düzeltme nedir?**
   - A) RMS ≈ 18,4 m; öncelikle +18 m sistematik bias kalibrasyonla giderilmelidir *(Doğru)*
   - B) RMS ≈ 4,0 m; sistem zaten mükemmeldir
   - C) RMS ≈ 22,0 m; yalnızca filtre ağırlaştırılmalıdır
   - D) RMS ≈ 14,0 m; örneklem sayısı azaltılmalıdır
   - *Açıklama:* RMS = √(bias² + σ²) = √(18² + 4²) = √340 ≈ 18,44 m. Hatanın %95’ten fazlası sistematik sapmadan geldiği için en yüksek kazanç kalibrasyonla +18 m biası kaldırmaktır.

