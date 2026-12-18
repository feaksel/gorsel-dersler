# SUNUM METN? ? S?f?rdan Radara

> 12 b?l?m, 52 sahne, 5590 kelime. Bu dosya uygulamadaki anlat? metinlerinin ve mini testlerin d?k?m?d?r.

## B?l?m 00 ? Yankıyla Başlayan Hikâye

_Bir darbe gönder, dönen yankının gecikmesinden mesafeyi, frekansından hızı oku. Radarın bütün macerası bu iki soruda saklıdır._

### 00-S1 ? Bir Yankı Nasıl Doğar?

Bir gemi, karanlık denizin ortasında gözlerini kapatmış gibidir. Ta ki radarını çalıştırıncaya kadar. Radar, elektromanyetik bir darbe gönderir; bu darbe havada ışık hızıyla ilerler, bir uçağa, bir gemiye ya da bir füzeye çarpar ve küçük bir kısmı geri yansır. Aradan geçen süre bize mesafeyi verir: yankı yüz elli kilometre uzaktaki bir hedeften yaklaşık bir milisaniyede döner. Dönen sinyalin frekansındaki kayma ise hedefin bize doğru mu, bizden uzağa mı gittiğini söyler. İşte radarın bütün büyüsü, bu iki sorunun cevabında saklıdır: ne kadar uzakta ve ne kadar hızlı?

### 00-S2 ? Radar Bir Zincirdir

Ama radar yalnızca bir antenden ibaret değildir. Bir dalga biçimi üreticisi darbeyi tasarlar; verici onu güçlendirir; anten onu uzaya hüzme olarak yollar. Yankı önce antende toplanır, alıcıda gürültüyle birlikte yükseltilir, sayısal sinyal işleme biriminde sıkıştırılır, filtrelenir ve Doppler'e göre ayrıştırılır. Ardından tespit eşiği, hedefin gerçek mi yoksa gürültü mü olduğuna karar verir; izleyici ise zamana yayılmış ölçümlerden hedefin yörüngesini çıkarır. En üstte savaş yönetim sistemi, bu izleri silah sistemlerine ve operatöre taşır. Bu zincirin her halkası, bir sonrakinin ne görebileceğini belirler. Zayıf bir halka, en güçlü anteni bile işe yaramaz hale getirir.

### 00-S3 ? Bir Asırlık Yankı

Bu hikâye bir asırdan uzun süredir yazılıyor. Maxwell'in denklemleri ve Hertz'in deneyleri elektromanyetik dalgaları ortaya çıkardı. Bin dokuz yüz dörtte Christian Hülsmeyer, Telemobiloscope adını verdiği aletle yaklaşan bir gemiyi yankısından ayırt etmeyi denedi. Bin dokuz yüz otuz beşte Robert Watson-Watt'ın ekibi, kısa dalga yayınlarıyla bir bombardıman uçağını uzaktan gördü; İngiltere'nin Chain Home ağı İkinci Dünya Savaşı'nın eşiğinde doğdu. Bin dokuz yüz kırkta Birmingham'da icat edilen boşluklu magnetron, santimetre dalga boyunda güçlü radarların kapısını açtı. Ardından darbe sıkıştırma, Doppler işleme, sentetik açıklıklı radar ve faz dizili antenler geldi. Doksanlarda sayısal devrim AESA'yı getirdi. Ve Türkiye, bin dokuz yüz doksan birde başlayan kararlı bir yatırımla bugün CENK'ten ÇAFRAD'a, AKREP'ten MURAD'a uzanan kendi radar ailesini kurdu.

### Mini Test

**S1.** Bir radar, hedefine darbe gönderip yankının dönüş süresini ölçüyor. Hedefin mesafesi nasıl bulunur?

- A) R = c · Δt (yalnızca gidiş süresi)
- B) R = c · Δt / 2 (gidiş ve dönüş aynı mesafeyi iki kez kat eder)
- C) R = Δt / c
- D) R = c · Δt² / 2

**Cevap:** B ? Darbe hedefe gidip geri döner; kat edilen toplam yol 2R = c·Δt olduğundan R = c·Δt/2 bulunur. 150 km’deki hedeften yankı yaklaşık 1 ms’de döner.

**S2.** Bir radarın gördüğü en zayıf yankıyı iyileştirmek için aşağıdakilerden hangisi doğrudan kazanç sağlar?

- A) Alıcının gürültü figürünü yükseltmek
- B) Darbe enerjisini ve anten etkin açıklığını artırmak
- C) Hedefin radar kesit alanını küçültmek
- D) Sistem kayıplarını artırmak

**Cevap:** B ? Radar denkleminde alınan güç verici gücü, anten kazancı (açıklık) ve dalga boyuyla artar; gürültü figürü ve kayıplarla azalır. Hedefin RKA’sı radarın değil, hedefin özelliğidir.

## B?l?m 01 ? Görünmeyen Dalganın Grameri

_Frekans, desibel, anten kazancı ve hüzme: radarın dili burada kurulur._

### 01-S1 ? Radyo Dalgasından Yankıya

Radarın taşıyıcısı, görünmeyen bir elektromanyetik dalgadır. Frekansı f, dalga boyu lambda olan bu dalga boşlukta saniyede üç yüz bin kilometre hızla ilerler; yani lambda çarpı f eşittir ışık hızı. Radar mühendisleri frekansı genellikle bant adlarıyla anar: L, S, C, X, Ku ve Ka. S-bandı uzun menzilli arama için geniş antenlerle uyumludur; X-bandı ise aynı anten boyutuyla daha dar hüzme, daha yüksek çözünürlük ve daha hassas açı ölçümü verir. Bedeli ise yağmurda artan sönümleme ve daha kısa menzildir. Bu yüzden büyük bir savaş gemisi çoğu zaman iki dünyayı birden taşır: uzakta S-bandı, yakında ve alçakta X-bandı.

### 01-S2 ? Desibel: Mühendisin Logaritmik Asası

Radar zincirinde kazançlarınız ve kayıplarınız on katlarla birbirine karışır. Bu yüzden mühendisler çarpma yerine toplama yapmayı seçer: desibel. Güç oranları için on çarpı logaritma on tabanında oran kullanılır. Üç desibel yaklaşık iki kat, on desibel tam on kat, yirmi desibel yüz kat demektir. Bir vata göre ifade edilen güce dBW, bir miliwata göre ifade edilene dBm denir. Otuz dBm bir vat, sıfır dBW de aynı güçtür. Termal gürültü tabanı oda sıcaklığında her hertz için eksi yüz yetmiş dört dBm'dir; bir megahertz bantta eksi yüz on dört dBm'e çıkar. Radar bütçesinin tamamı, bu logaritmik merdivende toplanan sayılardan ibarettir.

### 01-S3 ? Anten: Enerjiyi Hüzmeleştirmek

İzotropik bir anten enerjiyi her yöne eşit yayar; gerçek radarlar ise enerjiyi ince bir hüzmede toplamak ister. Anten kazancı, ışıma yoğunluğunun izotropik antene göre kaç kat olduğunu söyler ve etkin açıklık alanıyla doğru orantılıdır: kazanç dört pi çarpı etkin alan bölü dalga boyunun karesidir. Bir çanak antenin çapı iki metre, frekansı üç gigahertz yani dalga boyu on santimetre olsun. Yüzde altmış verimle etkin alan yaklaşık bir virgül dokuz metrekare, kazanç da otuz dört dBi civarındadır. Hüzme genişliği ise dalga boyu bölü açıklıkla ölçeklenir: yaklaşık üç buçuk derece. Daha dar hüzme, daha yüksek açı çözünürlüğü ve daha az gürültü demektir; ama anteni büyütmek ağırlık ve maliyet getirir.

### 01-S4 ? Yakın Alan, Uzak Alan ve Polarizasyon

Antenin hemen önündeki bölge, ışımanın henüz düzlemsel bir dalgaya dönüşmediği yakın alandır. Uzak alan yaklaşık iki D kare bölü lambda mesafesinden sonra başlar. İki metrelik bir X-bandı anten için bu mesafe iki yüz elli metreye yaklaşır; yani anteni kalibre etmek ve test etmek için özel ölçüm teknikleri gerekir. Polarizasyon ise elektrik alanın yönünü anlatır: yatay, düşey ya da dairesel. Deniz radarları çoğunlukla yatay polarizasyon kullanır; yağmur ve deniz yansımaları polarizasyonu karıştırabilir. Dairesel polarizasyon yağmuru bastırırken hedef yankısında kayıp yaratır. Her seçim, bir başka yerde bedel ödetir.

### Mini Test

**S1.** Aynı fiziksel açıklığa sahip bir anten için frekans artırıldığında aşağıdakilerden hangisi gerçekleşir?

- A) Hüzme genişler, kazanç düşer, yağmur kaybı azalır
- B) Hüzme daralır, kazanç artar, yağmur ve atmosfer kaybı artar
- C) Hüzme ve kazanç değişmez, yalnızca bant genişliği artar
- D) Kazanç artar, hüzme genişler, yağmur kaybı değişmez

**Cevap:** B ? Kazanç 4π·A_etkin/λ² olduğundan frekans arttıkça (λ küçüldükçe) kazanç artar, hüzme λ/D oranıyla daralır; buna karşılık yağmur ve atmosferik sönümleme belirginleşir.

**S2.** Bir zincirde 10 dB kazanç ve 3 dB kayıp art arda geliyorsa net kazanç yaklaşık kaç kattır?

- A) 7 kat
- B) 13 kat
- C) 5 kat
- D) 0,7 kat

**Cevap:** C ? Desibelde toplama yapılır: 10 − 3 = 7 dB. 10 dB 10 kat, −3 dB yaklaşık yarısı (0,5) olduğundan net kazanç 10 × 0,5 = 5 kattır. 10^(7/10) ≈ 5,01.

## B?l?m 02 ? Bir Yankının Güç Bütçesi

_4π’ler, R⁴ laneti ve hedefin imzası: menzili belirleyen dört sayı._

### 02-S1 ? Yankı Neden Bu Kadar Zayıf?

Verici anteniniz bir küre gibi ışıma yapar; güç mesafenin karesiyle ters orantılı olarak yayılır. Hedefe ulaşan gücün yoğunluğu, hedefin radar kesit alanıyla çarpılır ve hedef bu gücü yeniden her yöne saçar. Geri dönen kısmın yoğunluğu bir kez daha mesafenin karesiyle azalır. Son olarak alıcı anten, kendi etkin açıklığı kadarını toplar. Sonuç, radar denklemidir: alınan güç eşittir verici gücü çarpı iki anten kazancı çarpı dalga boyunun karesi çarpı hedefin radar kesit alanı, bölü dört pi'nin küpü çarpı menzilin dördüncü kuvveti. Gidiş ve dönüş aynı menzili iki kez kullandığı için paydada dördüncü kuvvet vardır. Bu, radarın en acımasız ve en öğretici denklemidir.

### 02-S2 ? R⁴ Laneti ve Menzil Ölçeği

Menzil dördüncü kuvvetle büyüdüğü için küçük istekler büyük bedeller ister. Aynı hedefi iki kat uzaktan görmek istiyorsanız verici gücünü on altı kat artırmalısınız; çünkü iki üzeri dört on altı eder. Diğer yol, anten açıklığını iki katına çıkarmaktır: kazanç alanla, yani çapın karesiyle büyüdüğü için, iki kat çap kazancı dört kat, iki yönlü kazanç çarpımını on altı kat yapar ve menzili ikiye katlar. Ya da daha düşük frekansa geçebilirsiniz; ama aynı fiziksel anten açıklığıyla dalga boyu büyüyünce kazanç düşer ve hüzme genişler. Düşük bantların uzun menzil avantajı, yağmur ve atmosfer sönümünün azalmasından ve çok daha büyük anten açıklığı kullanılabilmesinden gelir. İşte S-bandı uzun menzilli arama radarlarının, X-bandının ise hassas takip ve atış kontrol radarlarının tercih edilmesinin sebebi bu ödünleşmedir.

### 02-S3 ? RKA: Hedefin İmzası

Radar kesit alanı, hedefin ne kadar büyük olduğundan çok, radarı ne kadar iyi geri yansıttığının ölçüsüdür. Tanımı gereği gelen güç yoğunluğunu, hedefin geri yansıttığı güce bölüp dört pi ile çarparız; birimi metrekaredir. Bu bir gerçek geometrik alan değildir. Bir avcı uçağı, ışın yönüne göre milyonlarca kez farklı yankı verebilir; burun, kanat kenarı, gövde yanı ve kuyruk farklı büyüklükte parlar. Modern gizlenme tasarımları biçimi düzleştirir, enerjiyi yansıtıcı yönlerin dışına saçar ve radar soğurucu malzemeler kullanır. Bir insansız hava aracının kesiti on santimetrekare mertebesindeyken bir fırkateyn binlerce metrekareye ulaşabilir. Köşe reflektör ise bu fizikten faydalanıp yankıyı bilinçli olarak büyütür.

### 02-S4 ? Gürültü, Kayıp ve SNR

Alıcıya yalnızca yankı gelmez; termal gürültü de gelir. Oda sıcaklığında gürültü gücü k çarpı T çarpı B'dir. Alıcının gürültü figürü ve sistem kayıpları üstüne eklenir; bant genişliği ise ne kadar gürültü alacağımızı belirler. Sinyal gürültü oranı, gelen yankı gücünün toplam gürültü gücüne oranıdır. Tipik bir X-bandı deniz radarını düşünelim: yüz kilovat tepe güç, kırk dBi kazanç, beş metrekarelik hedef, on megahertz bant, üç desibel gürültü figürü ve sekiz desibel kayıp. Elli kilometrede tek darbe sinyali gürültüden yaklaşık dokuz desibel yukarıdadır. Eşik on üç desibel olsaydı bu hedef bu mesafeden tek darbede yakalanamazdı; darbeleri birleştirmek ya da gücü artırmak gerekirdi. Radar tasarımı tam olarak bu hesapların sanatıdır.

### Mini Test

**S1.** Diğer bütün parametreler sabitken bir radarın menzilini 2 katına çıkarmak için tepe verici gücü kaç kat artırılmalıdır?

- A) 2 kat
- B) 4 kat
- C) 8 kat
- D) 16 kat

**Cevap:** D ? Menzil, gücün dördüncü köküyle ölçeklenir: R_max ∝ P^(1/4). Menzili 2 katına çıkarmak için güç 2⁴ = 16 kat artmalıdır.

**S2.** Radar kesit alanı (RKA) ile ilgili hangisi doğrudur?

- A) Hedefin gerçek geometrik izdüşüm alanıdır ve yön değiştikçe sabit kalır
- B) Hedefin radarı geri yansıtma yeteneğinin ölçüsüdür; bakış açısına, şekle ve malzemeye bağlıdır
- C) Yalnızca hedefin ağırlığına bağlıdır
- D) Anten kazancı arttıkça RKA da aynı oranda artar

**Cevap:** B ? RKA, 4π ile ölçeklenmiş eşdeğer yansıtıcı alandır; gerçek alandan farklıdır ve hedefin yönüne, geometrisine ve malzemesine göre büyük değişim gösterir. Anten kazancı radar denkleminde ayrı bir çarpandır.

## B?l?m 03 ? Zamanın İçinden Gelen Yankı

_Darbe genişliği çözünürlüğü, PRF belirsizliği, sıkıştırma ise özgürlüğü belirler._

### 03-S1 ? Giden Darbe, Dönen Yankı

Radarın en eski ve en sezgisel türü, darbeli radardır. Verici çok kısa bir süre, örneğin bir mikrosaniye boyunca yüksek güçlü bir sinyal yayar ve susar. Bu süre içinde sinyal üç yüz metre ilerler; gidip dönüşü iki mikrosaniye sürer. Alıcı, her an gelen sinyali dinler ve yankının döndüğü anı kaydeder. Bir mikrosaniyelik gecikme yüz elli metre menzile, on mikrosaniye bir buçuk kilometreye, yüz mikrosaniye on beş kilometreye karşılık gelir. Ekranda yatay ekseni mesafeye çevirdiğimizde, her yankı bir tepe olarak belirir. A ölçeği dediğimiz bu grafik, bir radarın en temel görüntüsüdür.

### 03-S2 ? Çözünürlük: İki Hedefi Ayırmak

İki hedef ne zaman tek bir leke gibi görünür? Darbenin uzunluğu belirleyicidir. Verici bir mikrosaniye yayın yaparsa, darbe uzayda üç yüz metre uzunluğundadır ve iki yankı ancak menzil farkı yüz elli metreden fazlaysa ayrılır. Genel kural menzil çözünürlüğünün ışık hızı çarpı darbe genişliği bölü iki olmasıdır; bant genişliğiyle yazarsak ışık hızı bölü iki B olur. On megahertzlik bir bantla yaklaşık on beş metre çözünürlük elde ederiz. Daha kısa darbe daha iyi çözünürlük verir ama aynı tepe gücünde daha az enerji taşır; bu yüzden kısa darbe menzili kısaltır. Mühendislik cevabı, birazdan göreceğimiz darbe sıkıştırmadır.

### 03-S3 ? PRF ve Menzil Belirsizliği

Radar darbelerini saniyede belirli bir sayıda yineler; buna darbe yineleme frekansı, PRF denir. İki darbe arasındaki süre, yani PRI, bir darbe yineleme aralığıdır. Bir sonraki darbeyi göndermeden önce önceki darbenin yankısının dönebileceği en uzak mesafe, belirsiz olmayan menzildir: ışık hızı bölü iki PRF. PRF on kilohertz ise en fazla on beş kilometre menzil belirsizsizdir. Ama bir kısıt daha var: radar yayın yaparken kendi alıcısını kör eder. Giden darbe sırasında gelen zayıf yankılar duyulamaz; buna tutulma, yani eclipsing denir. Yüksek PRF daha çok enerji ve daha iyi Doppler demektir ama menzil belirsizliğini artırır. Düşük PRF ise menzili açar, hızı belirsizleştirir.

### 03-S4 ? Darbe Sıkıştırma: Uzun Darbenin Sihri

Uzun darbe çok enerji taşır ama menzil çözünürlüğü kötüdür; kısa darbe iyi çözünürlük verir ama enerjisi azdır. Darbe sıkıştırma bu ikilemi yıkar. Verici, bir mikrosaniye değil yüz mikrosaniye süren uzun bir darbe yollar; fakat bu darbenin frekansını zaman içinde doğrusal olarak değiştirir. Buna doğrusal frekans modülasyonu, yani chirp denir. Alıcı, gelen yankıyı bu chirp'in aynadaki kopyası olan eşleşmiş filtreyle işler. Frekans bileşenleri tek bir anda üst üste biner ve uzun darbe, genişliği bant genişliğinin tersi kadar olan keskin bir darbeye sıkışır. Yüz mikrosaniyelik darbe, on megahertzlik bantla bin kat sıkışır ve on beş metre çözünürlük verir. Artık hem enerjiyi hem çözünürlüğü aynı anda taşıyoruz.

### Mini Test

**S1.** 10 MHz bant genişliğine sahip ideal bir dalga biçiminin menzil çözünürlüğü yaklaşık nedir?

- A) 1,5 m
- B) 15 m
- C) 150 m
- D) 1,5 km

**Cevap:** B ? ΔR = c / (2B) = 3×10⁸ / (2 × 10⁷) = 15 m. Çözünürlük darbe süresinden değil, kullanılan bant genişliğinden gelir.

**S2.** PRF’si 4 kHz olan bir darbeli radarın belirsiz olmayan (unambiguous) menzili nedir?

- A) 7,5 km
- B) 18,75 km
- C) 37,5 km
- D) 75 km

**Cevap:** C ? R_belirsiz = c / (2·PRF) = 3×10⁸ / (2 × 4000) = 37 500 m = 37,5 km. PRI = 250 µs’dir.

## B?l?m 04 ? Hareketin Frekans İmzası

_Deniz, kara ve yağmur yerinde dururken uçak, füze ve insansız hava aracı Doppler’iyle konuşur._

### 04-S1 ? Hareketin Frekans İmzası

Hareketli bir hedef yankının frekansını değiştirir. Hedef radara yaklaşıyorsa dönüş frekansı yükselir, uzaklaşıyorsa düşer. Gidiş dönüş olduğu için kayma, iki çarpı radyal hız bölü dalga boyudur. X-bandında on gigahertz civarında dalga boyu üç santimetredir; saniyede otuz metre hızla yaklaşan bir uçak yaklaşık iki kilohertzlik kayma yaratır. Bu, darbe başına faz değişimi olarak okunur: her darbe geldiğinde sinyal biraz daha hızlı dönmüş ve fazı biraz daha ilerlemiştir. Yavaş hareketli bir hedefi saniyeler boyunca dinleyip fazı takip edersek, çok küçük hızları bile santimetre bölü saniye mertebesinde ölçebiliriz. Doppler, yalnızca hızı değil, hedefi denizden ve karadan ayırmayı da sağlar.

### 04-S2 ? Clutter: Denizin Gürültüsü

Radarın gördüğü her yankı hedef değildir. Deniz yüzeyi, kara, yağmur, kuşlar ve hatta böcekler de yankı üretir; bunlara clutter, yani yansıma gürültüsü diyoruz. Deniz clutter'ı rüzgara, dalga yüksekliğine, bakış açısına ve polarizasyona göre değişir. Dalga tepeleri radarı kısa süreli parlak kıvılcımlarla doldurur; buna deniz kıvılcımı denir. Clutter'ın hızı genellikle düşüktür; yani Doppler spektrumunda sıfır hız civarında geniş bir tepe oluşturur. Bir savaş uçağı ise yüzlerce metre bölü saniye hızıyla bu tepenin çok dışına düşer. Radar işlemenin ilk büyük görevi, bu sıfır yakınındaki kalabalığı bastırıp hareketli iğneyi samanlıkta bulmaktır.

### 04-S3 ? MTI: Durağanı Silmek

En eski çözüm, hareketli hedef göstergesi, yani MTI'dır. Radar bir darbe gönderir, bir sonraki darbeyi gönderir ve iki yankıyı birbirinden çıkarır. Sabit bir dağdan veya sabit bir binadan gelen yankı her darbede aynıdır; çıkarma işlemi onu sıfırlar. Hareketli bir hedefin fazı darbeler arasında değiştiği için çıkarma işleminden sağ çıkar. Tek gecikmeli bu süzgecin bir kusuru vardır: hedefin faz kayması iki pi'nin tam katlarına denk geldiğinde, yani belirli kör hızlarda, hedef de tıpkı sabit bir cisim gibi silinir. Çok gecikmeli süzgeçler aynı noktalardaki çentikleri derinleştirir; kör hızları kaydıran yöntem ise birden çok farklı PRF ile ölçüm yapmaktır. Daha güçlü yöntem ise gelen darbeleri hızlı Fourier dönüşümüyle Doppler filtresi bankasından geçirmektir.

### 04-S4 ? MTD, CFAR ve Tespit

Darbe Doppler işleme, yani MTD, her menzil hücresindeki yankı dizisini bir dizi darbe üzerinden Fourier dönüşümüne sokar. Böylece menzil ve Doppler eksenlerinden oluşan iki boyutlu bir harita elde ederiz: sabit clutter sıfırıncı Doppler kanalında toplanır, uçak ve füze ise kendi hızlarına karşılık gelen kanallarda parlar. Şimdi karar verme sırası gelir: bir hücredeki enerji gerçek bir hedef mi, yoksa gürültünün tesadüfi bir tepe noktası mı? Sabit bir eşik kullanırsanız, deniz kabardığında yüzlerce yanlış alarm alırsınız. CFAR, yani sabit yanlış alarm oranı, her hücrenin çevresindeki komşu hücrelerden gürültü seviyesini kestirir ve eşiği ona göre yükseltir veya düşürür. Eşik hep gürültünün üzerinde yüzer; böylece yanlış alarm oranı ortalama sabit kalır.

### Mini Test

**S1.** X-bandında (λ ≈ 3 cm) 60 m/s hızla uzaklaşan bir İHA’nın Doppler kayması yaklaşık kaçtır?

- A) 400 Hz
- B) 2 kHz
- C) 4 kHz
- D) 20 kHz

**Cevap:** C ? f_D = 2·v/λ = 2 × 60 / 0,03 = 4000 Hz = 4 kHz. Yaklaşan hedefte işaret pozitif, uzaklaşan hedefte negatif alınır.

**S2.** CA-CFAR’ın sabit eşiğe göre temel avantajı nedir?

- A) Hedefin RKA’sını büyütür
- B) Gürültü ve clutter seviyesi değişse bile ortalama yanlış alarm oranını yaklaşık sabit tutar
- C) Doppler kaymasını sıfırlar
- D) Anten kazancını iki katına çıkarır

**Cevap:** B ? CFAR, komşu referans hücrelerinden yerel gürültü gücünü kestirip eşiği onunla ölçekler; böylece yanlış alarm olasılığı ortam ne kadar gürültülü olursa olsun hedefe yakın kalır.

## B?l?m 05 ? Hüzmenin Elektronik Dansı

_Tek bir antenle başlayıp yüzlerce elemanın fazını mikrosaniyeler içinde oynatan bir orkestraya dönüşmek._

### 05-S1 ? Elemanlardan Diziye

Tek bir anten elemanının hüzmesi genellikle geniştir. Yan yana dizdiğimiz N elemana aynı sinyali verirsek, hepsi aynı yöne ışıma yapar ve hüzme daralır; dizi kazancı N ile büyür. Şimdi her elemana bir faz kaydırıcı koyup komşu elemanlara artan bir faz gecikmesi verirsek, dalga cepheleri eğilir ve hüzme elektronik olarak döner. Yönlendirme açısı, faz farkının dalga sayısı ve eleman aralığıyla ilişkisiyle belirlenir. Eleman aralığı yarım dalga boyunu aşarsa, istenmeyen ikinci bir hüzme, yani grating lob ortaya çıkar. Bu yüzden çoğu faz dizili radar elemanlarını yarım dalga boyu aralıkla dizer. Dizi büyüdükçe hüzme daralır, ama eleman sayısı ve maliyet de artar.

### 05-S2 ? Yan Loblar ve Ağırlıklar

Bir dizinin hüzmesi yalnızca ana hüzmeden ibaret değildir; yanlarda da daha küçük yan loblar vardır. Eşit ağırlıklı bir dizide ilk yan lob, ana hüzmeden yalnızca on üç desibel aşağıdadır. Bu, güçlü bir gürültü kaynağının yan lobdan içeri sızmasına ve zayıf bir hedefi maskelemesine yol açar. Ağırlıklandırma, yani kenarlardaki elemanların katkısını azaltma, yan lobları otuz desibelin altına indirebilir. Bedeli, ana hüzmenin biraz genişlemesi ve kazancın bir miktar düşmesidir. Hangi ağırlık seçilirse seçilsin, bir ödünleşme vardır: dar hüzme mi, temiz yan loblar mı? Adaptif dizilerde ise ağırlıklar anlık değiştirilerek karıştırıcı yönünde sıfır, yani boşluk oluşturulur.

### 05-S3 ? Monopulse: Tek Darbede Açı

Hedefin açısını tek bir darbeyle, miliradyan hassasiyetinde nasıl buluruz? Cevap monopulse, yani tek darbe yön bulmadır. Anten iki hafif farklı yöne bakan huzme ile beslenir; bunların toplamı ve farkı alınır. Toplam hüzme hedefi görür; fark hüzmesinin işareti hedefin merkezin hangi tarafında olduğunu, büyüklüğü ise sapma açısını verir. Fark bölü toplam oranı, hedef genliğinden bağımsız bir açı hatası sinyali üretir. Bu yüzden atış kontrol radarları ve güdüm sistemleri monopulse kullanır. Tek darbede ölçüm, hedefin gürültüsünden ve genlik dalgalanmasından daha az etkilenir; ama anten besleme ağı ve faz kalibrasyonu çok daha hassas olmak zorundadır.

### 05-S4 ? Mekanik, PESA ve AESA

Tarama üç büyük aileye ayrılır. Mekanik radarlarda büyük bir anten motorla döner; basit ve olgundur ama hüzme saniyede ancak birkaç kez aynı yöne uğrar. Pasif faz dizili, yani PESA radarlarda tek güçlü verici vardır; hüzme her elemandaki faz kaydırıcıyla elektronik olarak yönlendirilir. Ama tüm güç ortak bir kaynaktan gelir; verici arızalanırsa radar kör olur ve aynı anda birden çok bağımsız hüzme üretmek zordur. Aktif faz dizili, yani AESA radarlarda ise her elemanın kendi gönderme-alma modülü vardır. Her eleman kendi sinyalini üretir ve yükseltir; birkaç modül bozulsa bile dizi çalışmaya devam eder. Bu, hüzme çevikliği, çoklu görev ve elektronik harbe dayanıklılık demektir.

### Mini Test

**S1.** Faz dizili bir antende elemanlar arası mesafe yarım dalga boyunu belirgin biçimde aşarsa ne olur?

- A) Ana hüzme genişler, yan loblar kaybolur
- B) Grating lob adı verilen istenmeyen ikinci bir ana hüzme oluşur
- C) Dizi kazancı eleman sayısından bağımsız hale gelir
- D) Polarizasyon dairesel olur

**Cevap:** B ? d > λ/2 olduğunda uzayda birden fazla yönde yapıcı girişim oluşur; grating loblar gerçek hedefle karışacak sahte yönler yaratır. Bu yüzden tarama açıklığına göre genellikle d ≤ λ/2 seçilir.

**S2.** Monopulse yön bulmada fark hüzmesi (Δ) ne sağlar?

- A) Hedefin hızını doğrudan ölçer
- B) Hedefin anten merkezine göre hangi tarafta ve ne kadar saptığını gösteren işaretli açı hatası üretir
- C) Gürültü tabanını yok eder
- D) Yalnızca menzil ölçümünü iyileştirir

**Cevap:** B ? Δ/T oranı hedef genliğinden bağımsız bir açı hatası verir: işareti sapma yönünü, büyüklüğü sapma açısını gösterir. Bu yüzden tek darbede yüksek doğrulukla açı ölçülebilir.

## B?l?m 06 ? Radarın Dijital Devrimi

_Binlerce küçük radar, tek bir büyük zekâ: aktif elektronik taramalı dizilerin içine bakıyoruz._

### 06-S1 ? T/R Modülünün İçi

Bir AESA'nın kalbi, her anten elemanının arkasındaki gönderme-alma modülüdür; kısaca T/R modülü. Gönderme zincirinde faz kaydırıcı sinyalin fazını, zayıflatıcı genliğini ayarlar; güç yükselteci sinyali antene sürer. Alma zincirinde antene gelen zayıf yankı önce limitleyici ve sirkülatörden geçer, düşük gürültülü yükselteçte gürültü eklemeden yükseltilir; sonra tekrar faz ve genlik kontrolünden geçerek alıcıya verilir. Sirkülatör aynı anteni gönderim ve alım için paylaştırır. Tüm bu bloklar birkaç milimetrekarelik tek bir monolitik mikrodalga tümleşik devresine sığabilir. Modülün gücü, verimi ve ısısı doğrudan radarın menzilini ve güvenilirliğini belirler.

### 06-S2 ? Binlerce Küçük Radar

AESA'nın gücü ölçeklenebilirlikten gelir. Bir gemi radarında birkaç bin, bir savaş uçağında ise bin civarı T/R modülü bulunabilir. Her modül aynı sinyali paylaşır ama fazı ve genliği ayrı ayrı kontrol edilir; böylece hüzme mikrosaniyeler içinde istenen yöne atılabilir. Bu hız, aynı radarın bir milisaniyede hacim araması yapmasına, sonraki milisaniyede birkaç hedefi hassas izlemesine ve ardından bir füze için aydınlatma yapmasına imkân tanır. Modüllerden biri bozulursa dizinin kazancı yalnızca küçük bir oranda düşer; buna zarif bozulma, yani graceful degradation denir. Yüzde beş modül kaybı, birkaç ondalık desibel kayıptan ibarettir; radar görevine devam eder.

### 06-S3 ? GaN, Isı ve Soğutma

AESA'nın en büyük düşmanı görünmeyen bir şeydir: ısı. Her modülün güç yükselteci verimli olsa bile enerjinin önemli bir kısmını ısıya çevirir; binlerce modül yan yana gelince yoğun bir ısı yükü doğar. İlk AESA'larda galyum arsenik transistörler kullanılıyordu. Galyum nitrür, yani GaN, daha geniş bant aralığına, daha yüksek kırılma alanına ve daha yüksek güç yoğunluğuna sahiptir; aynı boyutta çok daha fazla güç ve verim verir. Bu yüzden CENK, ÇAFRAD ve MURAD gibi yeni nesil radarlar GaN tabanlıdır. Bedeli, daha yüksek sıcaklık ve daha karmaşık soğutma sistemidir. Gemi radarlarında sıvı soğutma kanalları, uçaklarda ise yakıt veya hava ile soğutma kullanılır. Tasarım, güç ile ısıyı aynı anda dengelemek zorundadır.

### 06-S4 ? Dijital Hüzmeleme ve Bilişsel Radar

Modern AESA'larda analog faz kaydırıcıların yerini giderek daha çok sayısal alıcı kanalları alıyor. Her elemanın veya alt dizinin çıkışı doğrudan sayısallaştırıldığında, hüzme oluşturma bir yazılım işlemine dönüşür. Artık aynı anda birden çok alım hüzmesi üretilebilir, yan loblar adaptif olarak bastırılabilir ve karıştırıcı yönünde sıfır oluşturulabilir. MIMO radarlar ise farklı elemanlardan farklı dalga biçimleri yayarak uzayda daha fazla serbestlik kazanır. Bütün bunların üstüne bilişsel radar katmanı eklenir: radar çevresini dinler, frekans ve dalga biçimini değiştirir, kaynaklarını yeniden planlar. Radar artık sabit bir cihaz değil, çevresine uyum sağlayan bir sensör sistemidir.

### 06-S5 ? Elektronik Kalkan: ECCM

Elektronik harp çağında radar yalnızca görmekle kalmaz, görülmemek ve aldatılmamak zorundadır. Karıştırıcı bir uçak, radarın frekansına gürültü yayarak yankıyı bastırabilir ya da yanlış hedef üretmek için yankıyı taklit eden sinyaller gönderebilir. Radarın cevabı karşı-karşı tedbirlerdir: hızlı frekans atlama, düşük yakalanma olasılıklı dalga biçimleri, düşük yan loblar, yan lob bastırma, karıştırıcıyı yön bulup hüzmede boşluk açma ve karıştırıcıya doğru gitme. AESA'nın hüzme çevikliği ve çoklu görev yeteneği bu oyunu değiştirdi; çünkü radar bir yandan normal taramaya devam ederken diğer yandan karıştırıcıyı izleyebilir. Yine de her karıştırma tekniğine karşı sihirli bir çözüm yoktur; bu, ölçüm ile karşı ölçüm arasında süren bir mühendislik yarışıdır.

### Mini Test

**S1.** AESA’yı PESA’dan ayıran en temel özellik hangisidir?

- A) AESA’da tek bir yüksek güçlü verici ve merkezî faz kaydırıcılar bulunur
- B) AESA’da her anten elemanının (veya alt dizinin) kendi gönderme-alma modülü vardır
- C) AESA yalnızca mekanik olarak dönen antenlerle çalışır
- D) AESA yalnızca kısa menzilli navigasyon radarlarında kullanılır

**Cevap:** B ? PESA’da tek verici gücü faz kaydırıcılarla dağıtılır. AESA’da ise güç dağıtık olarak her elemanın T/R modülünde üretilir; bu da zarif bozulma, hızlı hüzme atma ve çoklu görev sağlar.

**S2.** GaN teknolojisinin AESA’ya sağladığı başlıca avantaj ve bunun bedeli nedir?

- A) Daha düşük güç yoğunluğu; bedeli daha büyük anten
- B) Daha yüksek güç yoğunluğu ve verim; bedeli daha yoğun ısı yönetimi ihtiyacı
- C) Daha düşük maliyet; bedeli menzilin azalması
- D) Daha yavaş hüzme taraması; bedeli daha az güvenilirlik

**Cevap:** B ? GaN daha geniş bant aralığı ve yüksek kırılma alanı sayesinde aynı boyutta daha çok RF güç üretir; bu güç ısıya dönüştüğü için sıvı soğutma veya güçlü termal tasarım gerekir.

## B?l?m 07 ? Denizlerin Dijital Gözleri

_Ufuk bir duvardır; gemi radarı bu duvarın önünde, üstünde ve ötesinde görev paylaşımı yapan bir sensör ekosistemidir._

### 07-S1 ? Ufuk Bir Duvardır

Bir gemi radarı çok güçlü olsa bile denizin eğriliği karşısında çaresizdir. Dünya'nın yüzeyi kavisli olduğu için radar ışını ufkun altına inemez; hedef ancak iki ufkun birbirini gördüğü yüksekliğe çıktığında görünür. Standart atmosfer kırılmasıyla yaklaşık menzil, dört virgül on iki çarpı radar yüksekliğinin karekökü artı hedef yüksekliğinin karekökü kilometredir. Otuz metre yükseklikteki bir direğin ufku yaklaşık yirmi iki kilometredir; on metrede uçan bir seyir füzesi, yükseklik farkından dolayı ancak otuz beş kilometre civarına kadar görülebilir. Aynı direk on bin metredeki bir uçağı dört yüz kilometreden fazla uzakta görebilir. Bu yüzden ufuk, deniz hava savunmasının en temel kısıtıdır.

### 07-S2 ? Gemi Radar Süiti: Kim Neye Bakar?

Bir savaş gemisinin radarı tek bir cihaz değildir; görevlerine göre uzmanlaşmış bir sensör ailesidir. Uzun menzilli hacim araması için S veya L bandında dönen ya da dört yüzeyli büyük bir arama radarı vardır. Ufka ve deniz yüzeyine bakan X-bandı bir başka radar, alçak ve küçük hedefleri yakalar. Çok fonksiyonlu AESA, aynı anda hem arama yapar hem de yüzlerce hedefi hassas izler. Atış kontrol radarı, seçilen hedefe kilitlenip top veya füze için miliradyan mertebesinde açı ve hız verisi üretir. Aydınlatma radarı, yarı aktif füzelerin hedefe kilitlenmesi için sürekli dalga gönderir. Bütün bunlara dostu düşmandan ayıran IFF, elektronik destek sistemleri ve elektro-optik sensörler eklenir. Bu izleri tek bir hava resminde birleştiren savaş yönetim sistemi ise geminin beynidir.

### 07-S3 ? Deniz Clutter’ı ve Alçak İrtifa

Deniz radarının en zor sınavı, ufkun hemen üzerinde alçaktan gelen bir füzedir. Deniz yüzeyi radara çok yakın olduğu için gelen yansıma ile denizden sıçrayan yansıma anten üzerinde girişim yapar; buna çok yollu lob oluşması denir. Bazı açılarda hedef görünür, hemen yanındaki açılarda kaybolur. Ayrıca dalga tepelerinden gelen clutter, küçük hedefin yankısını gölgede bırakır. Bu yüzden alçak irtifa hedeflerine karşı yüksek çözünürlüklü darbeler, dar hüzme, Doppler işleme ve CFAR birlikte kullanılır. Yüksek PRF ve uzun bakış süresi hedefin Doppler'ini görünür kılar; frekans çeşitlemesi ise çok yollu sönümlenmeye karşı direnç sağlar. Denizde radar yapmak, fizikle güreşmektir.

### 07-S4 ? Dönen Yüz mü, Dört Sabit Yüz mü?

Gemi radarlarında iki temel mimari yarışır. Dönen anten tek bir yüzü üç yüz altmış derece çevirir; avantajı daha az modül, daha düşük maliyet ve daha küçük güç ihtiyacıdır. Ancak aynı yöne saniyede ancak birkaç kez bakabilir. Dört sabit yüzeyli AESA ise gemi çevresini üç yüz altmış derece kesintisiz kapatır; her yüz yaklaşık doksan dereceye bakar ve hüzmesini elektronik olarak tarar. Aynı hedefe çok daha sık dönebilir, aynı anda arama yaparken takip edebilir ve ateş kontrolüne veri verebilir. Bedeli dört kat daha fazla modül, daha yüksek güç, soğutma ve ağırlıktır. Üstelik dört büyük yüzey gemiye aerodinamik direnç ve radar kesit alanı ekler. Bu yüzden uzun menzilli arama için dönen büyük antenler hâlâ caziptir; kısa reaksiyon süresi ve çoklu görev gerektiren yerlerde ise sabit yüzeyler kazanır.

### 07-S5 ? Dünya Deniz Radarlarına Bakış

Deniz radarları dünyasında iki büyük ekol görürüz. Amerika'nın Aegis sisteminde uzun yıllar S-bandı dört sabit yüzeyli pasif faz dizili SPY-1 ailesi kullanıldı; yeni nesil SPY-6 ise aynı mimariyi aktif modüler bloklarla ve çok daha yüksek hassasiyetle yeniden inşa ediyor. İngiltere'nin Type 45 muhriplerinde S-bandı çift yüzeyli dönen Sampson, Fransa ve İtalya'nın Horizon gemilerinde C-bandı dönen EMPAR, yeni nesil Sea Fire'da ise tam sayısal S-bandı sabit yüzeyler bulunur. İsrail'in MF-STAR'ı, Hollanda ve Almanya hattının APAR'ı, Thales'in NS serisi ve Leonardo'nun Kronos ailesi, Çin'in Type 346 radarları ve ülkemizin CENK, ÇAFRAD, AKREP ailesi aynı soruya farklı cevaplar verir: hangi bant, kaç yüz, ne kadar güç, ne kadar zekâ?

### Mini Test

**S1.** 30 m yükseklikteki bir gemi direği ile 10 m irtifada uçan bir hedef arasındaki radar ufku yaklaşık ne kadardır?

- A) 22 km
- B) 36 km
- C) 43 km
- D) 130 km

**Cevap:** B ? d ≈ 4,12(√h_radar + √h_hedef) km = 4,12(√30 + √10) ≈ 4,12(5,48 + 3,16) ≈ 35,6 km. Yalnızca geminin kendi ufku 22,6 km’dir; hedef yüksekliği menzili uzatır.

**S2.** Dört sabit yüzeyli AESA’nın dönen tek yüzeyli radara göre başlıca avantajı ve bedeli hangisidir?

- A) Daha düşük maliyet; bedeli daha yavaş güncelleme
- B) Daha sık hedef güncellemesi ve eşzamanlı çoklu görev; bedeli daha fazla modül, güç, soğutma ve ağırlık
- C) Daha uzun dalga boyu; bedeli daha büyük anten
- D) Daha az elektronik harp direnci; bedeli daha yüksek çözünürlük

**Cevap:** B ? Dört yüzey 360°’yi kesintisiz kapatır ve her yüz elektronik tarandığı için arama, takip ve güdüm iç içe yapılabilir. Bunun karşılığında dört kat modül, yüksek güç/ısı yönetimi ve gemi üst yapısında daha fazla hacim gerekir.

## B?l?m 08 ? Millî Gözün Doğuşu: CENK ve ÇAFRAD

_ASELSAN’ın dönen 4D arama radarlarından, dört yüzeyli GaN AESA süitine uzanan millî deniz radarı hikâyesi._

### 08-S1 ? Millî Radarın Yolculuğu

Türkiye'nin radar hikâyesi, bir bağımlılıktan bir ekosisteme uzanan yolculuktur. ASELSAN, bin dokuz yüz doksan bir yılında Savunma Sanayi İcra Komitesi kararıyla radar teknolojilerini ulusal öncelik ilan etti ve kurumsal bir radar merkezi kurdu. İlk yıllarda deniz kuvvetlerinin arama radarları büyük ölçüde yabancı tasarımlardı; Thales tasarımı SMART-S Mk2'nin üretimi Türkiye'de yapılıyordu. Zamanla ALPER gibi düşük yakalanma olasılıklı radarlar, basında MAR-D adıyla anılan X-bandı arama radarları ve ardından CENK ailesi geldi. Bugün ASELSAN; denizde CENK, ÇAFRAD ve AKREP, karada ALP ve KALKAN, havada MURAD, kıyıda SERDAR, insansız hava araçlarında FULMAR aileleriyle katmanlı bir radar ekosistemi sunuyor. Bu, tek bir ürün değil, ortak bir teknoloji tabanıdır.

### 08-S2 ? CENK: Dönen 4D Göz

CENK, ASELSAN'ın dönen aktif faz dizili deniz arama radarlarının ailesidir. Küçük gemiler için X-bandı CENK 200-N, yüz kilometre etkin menzil, yetmiş derece irtifa kapsaması, on beş, otuz veya altmış devir dakika dönüş hızı ve dört yüz elli kilonun altında üst yapı ağırlığı sunar. S-bandındaki CENK 300-N ise dokuz yüz kilonun altındaki ağırlığıyla bin iz kapasitesi ve sıvı soğutma getirir. Amiral gemisi CENK 400-N, galyum nitrür tabanlı gönderme-alma modülleriyle çalışan iki eksenli AESA bir arama radarıdır; otuz devirde dönerken hüzmesini elektronik olarak yüz dereceye kadar saptırabilir, yetmiş derece irtifayı tarar ve bin hedefe kadar iz takibi yapar. Broşürdeki dört yüz kilometrelik enstrümantasyon menzili ve yüz altmış kilometrenin üzerindeki avcı uçağı tespiti üretici beyanıdır. TCG İstanbul'un ana arama radarı CENK 400-N'dür.

### 08-S3 ? ÇAFRAD: Dört Parçalı Dijital Kalkan

ÇAFRAD, Çok Amaçlı Faz Dizinli Radar, tek bir radardan çok bir radar süitidir. Dört alt sistemden oluşur: S-bandında uzun menzilli hacim araması yapan UMR, dört yüz elli kilometre enstrümantasyon menzili ve iki binden fazla iz kapasitesiyle hava resminin bel kemiğidir. X-bandındaki ÇFR, hacim ve ufuk hattı araması yapar, alçaktan hızlı gelen küçük hedefleri izler; yüz elli kilometre menzil ve bin iz kapasitesi sunar. X-bandı AYR aydınlatma radarı, yarı aktif füzeleri hedefe yönlendirmek için sürekli aydınlatma sağlar. Dönmeyen IFF anteni ise Mode 1, 2, 3, C, S ve 5 sorgulamalarıyla dostu düşmandan ayırır. Hepsi GaN temelli aktif faz dizili antenlerdir; tek direkte toplanabilir ya da gövdeye dağıtılabilir. İki bin on sekizde tek yüzeyli ÇFR-1 ve AYR-1 prototipleri TCG Göksu'da ESSM ile canlı atışla sınandı. ÇAFRAD, TF-2000 hava savunma muhriplerinin ana sensörü olarak geliştiriliyor.

### 08-S4 ? ÇAFRAD Görev Zamanlaması

ÇAFRAD'ın gücü, farklı bantların ve antenlerin bir orkestra gibi çalışmasından gelir. UMR, S-bandında geniş hacmi uzun menzilden tarar ve bir temas gördüğünde ÇFR'ye ipucu verir. ÇFR, X-bandındaki dar ve çevik hüzmesini o yöne çevirir; daha yüksek çözünürlükle hedefi sınıflandırır, hızını ve yörüngesini çıkarır. Tehdit öncelik kazandığında ateş kontrol çözümü hesaplanır; yarı aktif füze kullanılacaksa AYR o hedefe kilitlenip aydınlatmayı üstlenir. Bütün bunlar olurken IFF sorgusu dostu düşmandan ayırır ve gelişmiş elektronik korunma teknikleri devreye girer. AESA'nın hüzme çevikliği sayesinde aynı anda yüzlerce iz güncellenebilir. Bu, tek bir antenin gücünden çok, farklı görevleri aynı anda zamanlayabilen bir kaynak yönetimi başarısıdır.

### 08-S5 ? CENK mi ÇAFRAD mı? Birlikte Nasıl Çalışırlar?

CENK ile ÇAFRAD rakip değil, birbirini tamamlayan iki yaklaşımdır. CENK 400-N gibi dönen iki eksenli AESA radarlar, tek yüzeyle geniş bir hacmi sürekli tarar; maliyet, güç ve ağırlık bakımından verimlidir. İstif sınıfı fırkateynlerde CENK 400-N arama radarı, AKREP 300-N atış kontrol radarı, ALPER 200-N düşük yakalanma olasılıklı yüzey radarı ve AKREP-NI aydınlatma radarı birlikte görev yapar. ÇAFRAD ise dört sabit yüzeyli, çok bantlı, çok görevli bir süittir; TF-2000 gibi bölge hava savunması yapacak büyük platformlarda uzun menzilli erken ihbar, hassas takip ve füze güdümünü aynı mimaride birleştirir. Ayrıca 2025'te tanıtılan ÇAFRAD METE gibi dört panelli X-bandı türevler, sabit yüzeyli AESA'yı daha hafif platformlara taşımayı amaçlar. Doğru soru hangisinin daha iyi olduğu değil, hangi platformun hangi görevi kaç saniyede yapması gerektiğidir.

### Mini Test

**S1.** CENK 400-N’nin temel mimari özelliği hangisidir?

- A) X-bandı, dönen tek yüzeyli mekanik radar
- B) S-bandı, GaN T/R modüllü, iki eksenli AESA dönen arama radarı
- C) C-bandı, dört sabit yüzeyli pasif faz dizili radar
- D) Ku-bandı, yalnızca atış kontrolü için kullanılan monopulse radar

**Cevap:** B ? CENK 400-N, S-bandında GaN tabanlı T/R modülleriyle çalışan 2 eksenli AESA bir arama radarıdır; mekanik olarak döner ve hüzmesini elektronik olarak de yönlendirebilir.

**S2.** ÇAFRAD süitinde yarı aktif füze güdümü için hedefi sürekli aydınlatan alt sistem hangisidir?

- A) UMR (S-bandı uzun menzilli arama)
- B) ÇFR (X-bandı çok fonksiyonlu radar)
- C) AYR (X-bandı aydınlatma radarı)
- D) IFF anteni

**Cevap:** C ? AYR, X-bandında yarı aktif füzelerin hedefe kilitlenmesi için gereken aydınlatma sinyalini üretir; UMR hacim arar, ÇFR hassas takip yapar, IFF ise kimlik sorgular.

## B?l?m 09 ? Atış Kontrolünden Göklere: AKREP ve Millî Radar Ailesi

_AKREP’in iğnesi hedefe kilitlenirken ALPER sessizce tarar, MURAD gökte, ALP ve KALKAN karada ağı örer._

### 09-S1 ? AKREP: Atış Kontrolünün İğnesi

Arama radarı hedefi bulur; atış kontrol radarı ise onu yakalar ve silahın ihtiyaç duyduğu hassasiyetle takip eder. ASELSAN'ın AKREP ailesi tam bu iş için tasarlanmıştır. Deniz platformlarında kullanılan AKREP 100-N, Ku-bandında otuz kilometre etkinlik menziline sahiptir; katı hal güç yükselteçleri, zarif bozulma ve gelişmiş elektronik korunma sunar. Üzerindeki kızılötesi kamera, gündüz kamerası ve lazer mesafe bulucudan oluşan elektro-optik paket sayesinde yalnızca RF yayınla değil, tamamen pasif olarak da takip yapabilir; RF ve EO izlerini birleştirebilir. AKREP 300-N ise X ve Ka bantlarında yüz yirmi kilometre etkinlik menziline çıkar; çift monopulse reflektör anteni ve sürekli dalga aydınlatma altyapısıyla ESSM gibi yarı aktif füzeleri yönlendirebilir. AKREP-NI ise X-bandı sürekli dalga aydınlatma radarıdır ve ESSM'nin tüm modlarını destekler. TCG İstanbul'da iki AKREP 300-N ve AKREP-NI birlikte görev yapar; karada ise AKREP 100-G KORKUT hava savunma topunun atış kontrolünü üstlenir.

### 09-S2 ? ALPER: Sessiz Göz ve LPI

Her radar parlamak istemez; bazen görülmeden görmek gerekir. Düşük yakalanma olasılıklı, yani LPI radarlar, düşman elektronik destek sistemlerinin fark edemeyeceği kadar düşük güç yoğunluğunda ve geniş bantlı yayın yapar. ASELSAN'ın ALPER ailesi bu felsefenin ürünüdür. ALPER 100-N, X-bandında sürekli dalga frekans modülasyonlu, yani FMCW ve frekans atlamalı bir yüzey radarıdır; çıkış gücü bir miliwattan bir vata kadar seçilebilir ve otuz altı deniz mili enstrümantasyon menzili sunar. ALPER 200-N ise darbeli LPI dalga biçimiyle su üstü gemilerinde görev yapar. Denizaltı direklerine uygun ALPER 210-N ise kırk sekiz deniz mili menzil, on beş metre menzil çözünürlüğü ve altmış bara dayanan anten seçeneğiyle gelir. Klâsik darbeli radarın kısa ama gürültülü parlaması yerine, uzun süre boyunca geniş bir banda yayılan düşük güçlü sinyal kullanılır. Sinyal işleme kazancı hedefi ortaya çıkarırken düşmanın kestiricisi sinyali fark etmekte zorlanır.

### 09-S3 ? MURAD, ALP ve KALKAN: Gökyüzü ve Kara

Millî radar ailesi yalnızca denizle sınırlı değil. Havada MURAD 100-A, ASELSAN'ın AESA burun radarıdır; GaN güç yükselteçleri, alt dizi seviyesinde sayısal hüzmeleme ve çevik hüzme yönlendirme ile hava-hava ve hava-yer görevlerini zaman paylaşımlı yürütür. Hava-hava taraması, çoklu hedef takibi, görüş ötesi füze güdümü ve sentetik açıklıklı radar görüntüleme bu görevler arasındadır. İki bin yirmi beş faaliyet raporuna göre MURAD, F-16 Özgür uçaklarında GÖKDOĞAN füzesiyle test edilmiş, ayrıca Bayraktar Kızılelma üzerinde füze güdümüyle hedefi vurmuştur. Karada ALP 100-G, alçak ve orta irtifa hava gözetlemesi için çok fonksiyonlu bir AESA radarıdır; ALP 300-G ise uzun menzilli erken ihbar için S-bandında AESA ve sayısal hüzmeleme kullanır, hava soluyan ve düşük RKA'lı hedefleri uzaktan görür. İkisi de mobil konuşlanır ve NATO Mod 5 IFF ile dostu tanır. X-bandı KALKAN 100-G ise mobil hava savunma arama radarıdır; yetmiş kilometrenin üzerinde etkin menzil, üç boyutlu iz takibi ve AKREP 100-G atış kontrol radarıyla entegrasyon sunar. ALP 500-G gibi sabit uzun menzilli radarlar ve AKREP 1000-G gibi AESA atış kontrol radarları da bu katmanlı ağı tamamlar.

### 09-S4 ? Katman Katman Millî Hava Savunma Ağı

Modern hava savunması tek bir radarla değil, katmanlı bir ağla yürür. En dışta ALP 300-G ve ALP 500-G gibi uzun menzilli erken ihbar radarları, yüzlerce kilometre öteden hava soluyan ve balistik tehditleri görür. İçeride ALP 100-G ve KALKAN ailesi, daha küçük ve alçak hedeflere odaklanır. HİSAR ve SİPER gibi sistemlerin atış kontrol radarları AKREP 100-G ve AKREP 1000-G, gelen hedefi hassas biçimde izleyip silahı yönlendirir. Denizde CENK 400-N ve ÇFR geniş alanı tarar, AKREP 300-N ve AYR yakın savunmanın iğnesi olur. Havada MURAD, avcı uçağının gözü olarak aynı resmi tamamlar. Bütün bu radarlar, standart veri bağlantıları ve komuta kontrol sistemleri üzerinden izleri paylaşır. Bir radarın görmediğini diğeri görür; birinin gürültüsünü diğeri bastırır. Asıl güç, tek tek sistemlerde değil, bu füzyon ağındadır.

### 09-S5 ? Rakamları Okumayı Öğrenmek

Radar broşürleri okumak, bir dedektif gibi dikkat ister. İlk ayrım menzil türleridir: enstrümantasyon menzili, radarın ölçüm yapabildiği en büyük mesafedir; etkin menzil belirli bir hedef için beklenen tespit mesafesidir; tespit menzili ise hedefin RKA'sına, yüksekliğine, hava durumuna ve yanlış alarm oranına bağlıdır. Bir avcı uçağı için verilen yüz altmış kilometre ile bir insansız hava aracı için aynı sayıyı beklemek yanlıştır. İkincisi, iz kapasitesi bir anda kaç hedef gördüğünüzü değil, yazılımın kaç izi yönetebildiğini söyler. Üçüncüsü, üretici verileri toleranslıdır ve sürümden sürüme değişebilir. Türkiye'de ASELSAN'ın yanında HAVELSAN, STM, ROKETSAN ve TÜBİTAK gibi kurumlar da sensör, savaş yönetimi ve silah entegrasyonunda rol alır. Açık kaynaklarda yayımlanmayan güç, kazanç veya modül sayısı gibi değerler için tahmin yürütmek yerine resmî broşür ve yıllık raporlardaki ifadeleri esas almak gerekir. Mühendislik, abartılı başlıkları değil, tanımlanmış koşulları okumaktır.

### Mini Test

**S1.** AKREP 300-N’yi AKREP 100-N’den ayıran ve yarı aktif füze güdümüne imkân veren özellik hangisidir?

- A) Ku-bandında 30 km menzil ve yalnızca elektro-optik takip
- B) X + Ka bantlarında 120 km etkinlik menzili ve X-bandı sürekli dalga aydınlatma altyapısı
- C) Yalnızca karada KORKUT topuyla çalışan monopulse anten
- D) S-bandında dört sabit yüzeyli GaN AESA dizi

**Cevap:** B ? AKREP 100-N Ku-bandında 30 km’lik bir atış kontrol radarıdır. AKREP 300-N ise X+Ka bantlarında 120 km’ye çıkar, çift monopulse reflektör antene ve ESSM gibi yarı aktif füzeler için CW aydınlatma altyapısına sahiptir.

**S2.** ALPER ailesini “LPI” (düşük yakalanma olasılıklı) yapan temel özellik nedir?

- A) Çok yüksek tepe gücüyle kısa ve parlak darbeler yayması
- B) Düşük güç yoğunluklu, geniş bantlı, frekans atlamalı FMCW veya özel darbeli dalga biçimleri kullanarak ESM sistemlerince zor fark edilmesi
- C) Yalnızca dairesel polarizasyonla çalışıp hiç ışıma yapmaması
- D) S-bandında mekanik dönen bir çanak anten kullanması

**Cevap:** B ? LPI radarlar enerjiyi zamanda ve frekansta yayarak güç yoğunluğunu düşürür; ALPER 100-N FMCW ve frekans atlama, 200-N/210-N ise özel darbeli dalga biçimleriyle düşman ESM’sinin tespitini zorlaştırır.

## B?l?m 10 ? Radar Tasarımı: Sıfırdan Sahaya

_Gereksinimden anten boyutuna, güç bütçesinden ısıya, laboratuvar testinden gemi güvertesine giden mühendislik yolu._

### 10-S1 ? Gereksinimden Tasarıma

Bir radar tasarlamak, bir hedef listesiyle başlar. Hangi hedefleri, hangi yükseklikte, hangi mesafeden ve ne kadar sürede görmelisiniz? Bir deniz platformunda alçaktan gelen bir seyir füzesi için ufuk ve clutter, uzun menzilli bir uçak için güç ve anten açıklığı, balistik bir hedef için ise çok yüksek hız ve geniş bant öne çıkar. Gereksinimler belirlendikten sonra bant seçilir; bant, anten boyutunu ve yağmur kaybını belirler. Ardından dalga biçimi, PRF, darbe genişliği ve bant genişliği seçilir. Radar denklemiyle istenen menzilde gereken sinyal gürültü oranı hesaplanır; güç, kazanç, gürültü figürü ve kayıplar bütçeye dizilir. Son aşamada bu sayılar donanıma dönüşür: anten, T/R modülleri, soğutma, işlemci ve yazılım. Tasarım, bu sayıların birbirini kilitlediği bir denge oyunudur.

### 10-S2 ? Sayısal Bütçe: Bir Radarı Kağıt Üzerinde Doğurmak

Bir örneği birlikte hesaplayalım. Dokuz buçuk gigahertzlik X-bandı bir radar, yüz kilovat tepe güçle çalışsın; dalga boyu yaklaşık üç santimetredir. Verici ve alıcı anten kazancı kırk dBi, hedefin radar kesit alanı beş metrekare, menzil elli kilometre, alıcı bant genişliği on megahertz, gürültü figürü üç desibel ve toplam kayıp sekiz desibel olsun. Önce ışıma yoğunluğunu buluruz: verici gücü ve iki yönlü kazanç, kayıp ve ışıma geometrisiyle birleşir. Alınan yankı gücü yaklaşık eksi seksen dört dBm çıkar. On megahertz bantta termal gürültü eksi yüz yetmiş dört artı yetmiş, yani eksi yüz dört dBm'dir; gürültü figürüyle birlikte eksi yüz bir dBm olur. Kayıplı yankı gücü eksi doksan iki dBm kaldığından sinyal gürültü oranı yaklaşık dokuz desibeldir. Eşik on üç desibel olsaydı menzili elli kilometre yerine kırk kilometre civarında bulurduk.

### 10-S3 ? Dalga Biçimi Seçmek: Darbe mi, Chirp mi?

Dalga biçimi, radarın karakterini belirler. Basit darbeli radar düşük PRF ile çalışır; menzili belirsizsiz ölçer ama Doppler çözünürlüğü zayıftır. Yüksek PRF, hızlı ve alçak hedefleri Doppler'le ayırmak için idealdir; ancak menzil belirsizliği doğar ve radarın kendi darbesi bazı menzilleri kör eder. Orta PRF ikisini dengeler. Uzun darbe enerji taşır, LFM chirp ise onu sıkıştırarak çözünürlük kazandırır. FMCW radarlar ise çok düşük tepe gücüyle sürekli yayın yapıp frekans farkından hem menzil hem hız çıkarır; bu yüzden LPI ve kısa menzilli deniz radarlarında parlaktır. Seçim tek başına yapılmaz: hedef tipi, clutter, elektronik harp tehdidi ve işlemci gücü birlikte düşünülür. İyi dalga biçimi, en karmaşık olan değil, göreve en uygun olandır.

### 10-S4 ? AESA Boyutlandırma: Hüzme, Güç, Isı

AESA boyutlandırırken üç sayı birbirini kilitler: eleman sayısı, eleman başına güç ve ısı. Dizin açıklığı hüzme genişliğini belirler; örneğin S-bandında üç gigahertzde bir metre karelik bir yüzey, on santimetre dalga boyuyla yaklaşık beş derecelik hüzme verir. Eleman aralığı yarım dalga boyu olduğunda bu yüzeye yaklaşık yirmi çarpı yirmi, yani dört yüz eleman yerleşir. Her modül on vat gönderirse toplam tepe gücü dört kilovat olur. Yüzde on görev döngüsüyle ortalama güç dört yüz vat, verim yüzde otuz beşse ısı yükü yüzlerce vat mertebesindedir. Modül sayısının yüzde beşi kaybolduğunda kazanç kaybı yalnızca yaklaşık çeyrek desibeldir. Hüzme tarama açısı büyüdükçe antenin etkin izdüşümü küçülür ve kazanç düşer; buna tarama kaybı denir. Soğutma ve güç bütçesi bu tabloyu tamamlar.

### 10-S5 ? Test, Kalibrasyon ve Sahaya İniş

Bir radar laboratuvarda doğar, sahada olgunlaşır. İlk testler yankısız odada veya yakın alan ölçüm düzeneğinde anten desenini ve faz kalibrasyonunu doğrular. Her T/R modülünün genlik ve fazı ölçülüp tabloya işlenir; sıcaklıkla değişen bu değerler radarın kendi kendini test etme ve kalibre etme yazılımıyla canlı tutulur. Ardından çevresel testler gelir: titreşim, tuzlu sis, sıcaklık, nem, elektromanyetik uyumluluk. Gerçek hedeflere karşı menzil, açı doğruluğu, yan lob seviyesi, yanlış alarm oranı ve iz sürekliliği ölçülür. Deniz kabul testlerinde gemi hareket ederken stabilize hüzme, seyir füzesi taklidi hedefler, elektronik karıştırma senaryoları ve silah entegrasyonu sınanır. MTBF ve MTTR gibi güvenilirlik sayıları, sahada kaç saat kesintisiz çalışacağını ve arıza sonrası ne kadar hızlı onarılacağını söyler. Mükemmel broşür değil, tekrarlanabilir saha performansı kazanır.

### Mini Test

**S1.** X-bandında (9,5 GHz) 2 m çapında bir antenin uzak alan (Fraunhofer) mesafesi 2D²/λ yaklaşık ne kadardır?

- A) 16 m
- B) 63 m
- C) 253 m
- D) 630 m

**Cevap:** C ? λ = c/f ≈ 0,0316 m; 2D²/λ = 2·4 / 0,0316 ≈ 253 m. Bu yüzden büyük X-bandı antenlerin testleri genellikle yakın alan düzeneğinde yapılır.

**S2.** 50 km’de SNR’si 9 dB olan bir radar, aynı hedefi 40 km’de yaklaşık kaç dB SNR ile alır?

- A) Yaklaşık 5 dB
- B) Yaklaşık 9 dB (değişmez)
- C) Yaklaşık 13 dB
- D) Yaklaşık 25 dB

**Cevap:** C ? SNR, R⁻⁴ ile ölçeklenir: 40·log₁₀(50/40) = 40·log₁₀(1,25) ≈ 3,9 dB kazanç. 9 + 3,9 ≈ 12,9 dB; böylece 13 dB’lik eşiğe ulaşılır.

## B?l?m 11 ? Yarının Radarı ve Büyük Sentez

_Bilişsel radarlar, elektronik harp, SAR görüntüleme ve on ilkede bütün bir yankı bilimi._

### 11-S1 ? Radarın Sonraki On Yılı

Radarın geleceği, daha büyük antenlerden çok daha akıllı sistemlerden geçiyor. GaN olgunlaşırken galyum oksit ve elmas gibi daha geniş bant aralıklı malzemeler araştırılıyor. Sayısal hüzmeleme her elemana kadar iniyor; yazılım tanımlı radarlar aynı donanımla farklı görevleri birkaç milisaniyede değiştirebiliyor. Elektronik harp, haberleşme ve radar tek bir çok fonksiyonlu RF sistemi içinde birleşiyor. Yapay zekâ; tespit, sınıflandırma ve kaynak yönetiminde giderek daha çok rol alıyor; ancak kararın hesap verebilirliği ve karşı tedbirlerin adaptasyonu yeni bir güvenlik sorusu. Dağıtık koherent diziler, birden çok platformun antenlerini tek bir büyük radar gibi kullanmayı deniyor. Uzay tabanlı radarlar ise okyanusların ve kıtaların kesintisiz gözlemini hedefliyor. Bir şey değişmiyor: radarın dili hâlâ elektromanyetizma, zaman ve bilgi.

### 11-S2 ? Elektronik Harp: Görünmez Düello

Radar ile karıştırıcı arasındaki düello, görünmeyen bir satranç gibidir. Karıştırıcı gürültü yayarak alıcının gürültü tabanını yükseltir; ya da dijital RF hafızasıyla radarın darbesini yakalayıp gecikmeli ve sahte yankılar üreterek ekranda hayalet hedefler oluşturur. Radar buna frekans atlama, darbe çeşitleme, düşük yan lob, yan lob bastırma, adaptif hüzme boşluğu ve karıştırıcıyı takip edip ona doğru gitme gibi yöntemlerle cevap verir. Pasif çalışmak da bir seçenektir: radar sessiz kalır, hedefi elektro-optik sensörler veya başka bir platformun radarından gelen izlerle takip eder. Tersine, anti-radyasyon füzeleri radarın yayınına kilitlenir; bu yüzden modern radarlar yayınlarını kısar, hüzme şeklini değiştirir ve sahte yayıcılarla tuzağa çeker. Bu yarışta kazanan taraf, spektrumu daha iyi yöneten ve daha hızlı uyum sağlayandır.

### 11-S3 ? SAR ve ISAR: Işıkla Fotoğraf Çekmek

Bir uçağın burnundaki küçük anten, yüzlerce kilometre uzaktaki bir şehrin yüksek çözünürlüklü görüntüsünü nasıl çeker? Cevap sentetik açıklıklı radar, yani SAR'dır. Uçak ilerlerken aynı noktaya farklı açılardan yankı gönderir; hedefin farklı açılardan gelen yankılarını, uçağın konumunu biliyormuş gibi tek bir büyük antenle toplanmış gibi birleştirir. Menzil çözünürlüğü bant genişliğinden, yan açı çözünürlüğü ise sentetik açıklık uzunluğundan gelir; ideal şerit haritalama SAR'ında yan açı çözünürlüğü fiziksel anten boyutunun yarısı mertebesindedir. Gemilerde kullanılan ters SAR, yani ISAR ise hedefin kendi hareketini kullanarak dönen bir geminin iki boyutlu görüntüsünü oluşturur. Böylece radar, yalnızca nokta izlemekle kalmaz; hedefin şeklini görüp sınıflandırabilir. SAR görüntüleme yeteneği MURAD ve FULMAR gibi hava radarlarının görev profillerinde de yer alır.

### 11-S4 ? Büyük Sentez: Bir Yankının On İlkesi

Şimdi bütün yolculuğu on ilkeye indirelim. Bir: radar denklemi her şeyi yönetir; güç ve açıklık menzili dördüncü kökle belirler. İki: çözünürlük bant genişliğinden gelir, darbe sıkıştırma enerji ile çözünürlüğü barıştırır. Üç: PRF, menzil ve hız arasında bir ödünleşmedir; belirsizlik her zaman bir yerde saklanır. Dört: Doppler hareketi görünür kılar ve clutter'ı ezmenin anahtarıdır. Beş: hüzme, açıklık ve dalga boyuyla belirlenir; yan loblar ve grating loblar disiplin ister. Altı: AESA, gücü elemanlara dağıtarak hız, güvenilirlik ve çoklu görev kazandırır; bedeli ısı ve maliyettir. Yedi: tespit bir eşik değil, istatistiksel bir karardır; CFAR ve entegrasyon hayat kurtarır. Sekiz: denizde ufuk, clutter ve çok yollu girişim fiziği belirler. Dokuz: gemi radarı bir sensör süitidir; arama, takip, atış kontrolü ve aydınlatma birlikte çalışır. On: Türkiye artık CENK, ÇAFRAD, AKREP, ALPER, MURAD, ALP ve KALKAN ile bu bilimin her katmanında kendi sesiyle konuşuyor. Bir yankı daha gönderin; yolculuk devam ediyor.

### Mini Test

**S1.** SAR’da yan açı (cross-range) çözünürlüğünü belirleyen temel unsur nedir?

- A) Alıcının gürültü figürü
- B) Platformun hareketiyle sentezlenen uzun açıklık ve hedefin Doppler geçmişi
- C) Yalnızca darbe yineleme frekansı
- D) Antenin dairesel polarizasyonu

**Cevap:** B ? SAR, platform ilerlerken aynı bölgeye farklı açılardan bakıp yankıların faz/Doppler geçmişini işleyerek çok uzun bir sentetik anten açıklığı oluşturur; yan açı çözünürlüğü bu açıklığa bağlıdır.

**S2.** DRFM tabanlı aldatma (deception) karıştırması ne yapar?

- A) Yalnızca gürültü gücünü artırarak alıcıyı sağırlaştırır
- B) Radarın sinyalini yakalayıp işleyerek gecikmeli/sahte kopyalar üretir; hayalet hedef veya yanlış menzil-hız gösterir
- C) Hedefin radar kesit alanını fiziksel olarak küçültür
- D) Radarın antenini mekanik olarak döndürür

**Cevap:** B ? DRFM, gelen radar darbesini sayısal olarak kaydedip değiştirilmiş kopyalarını geri gönderir. Bu, radarın gerçek hedefle aynı yönde sahte izler görmesine ya da menzil/hız ölçümünün bozulmasına yol açar.

## Laboratuvarlar

### 01 ? Radar Denklemi (B?l?m 02)

Frekans, tepe güç, anten kazancı, RKA, bant genişliği ve kayıpları değiştirerek alınan yankıyı, SNR’yi ve azami menzili hesaplayın. 4π’lerin ve R⁴’ün bütçede nasıl yer kapladığını izleyin.

**Nas?l deneyeyim?** X-bandı ön ayarıyla başlayın: 50 km’de SNR’nin yaklaşık 9 dB olduğunu görün. Sonra menzili 25 km’ye indirip SNR’nin +12 dB arttığını (R⁴ kuralı), ardından gücü 2 katına çıkarıp menzilin yalnızca ~%19 uzadığını doğrulayın. RKA’yı 100 kat artırmanın menzile etkisini de karşılaştırın.

### 02 ? Darbe & Sıkıştırma (B?l?m 03)

Darbe süresi, bant genişliği ve PRF’yi değiştirerek menzil çözünürlüğünü, tutulmayı ve belirsiz olmayan menzili görün. LFM chirp sıkıştırmayla uzun darbenin enerjisini koruyup çözünürlüğü nasıl kazandığını izleyin.

**Nas?l deneyeyim?** Önce darbe süresini 10 µs’ye çıkarın: iki hedef tek bir tepede birleşir. Ardından 10 MHz bant genişliğiyle sıkıştırmayı açın; iki tepe ayrılır ve 15 m çözünürlük belirir. PRF’yi yükseltince belirsiz olmayan menzilin nasıl kısaldığını ve hedeflerin “katlanmış” gölgelerini izleyin.

### 03 ? Doppler & MTI (B?l?m 04)

Hedefin radyal hızını, PRF’yi ve bandı değiştirerek Doppler kaymasını, hız belirsizliğini ve MTI’ın clutter’ı nasıl bastırdığını görün. Kör hız noktalarında hedefin bile silindiğine tanık olun.

**Nas?l deneyeyim?** X-bandı ve 8 kHz PRF ile 60 m/s hedefi izleyin: MTI açıkken clutter silinir. Hızı belirsizsiz hız sınırının ötesine çıkarıp Doppler’in katlandığını görün. Sonra hedefi ilk kör hıza (λ·PRF/2) yaklaştırın; MTI çıkışının sıfırlandığını fark edin. PRF’yi değiştirip kör hızın nasıl kaydığını karşılaştırın.

### 04 ? Faz Dizisi & Hüzme (B?l?m 05)

Eleman sayısını, aralığı (d/λ), yönlendirme açısını ve ağırlıklandırmayı değiştirerek dizi hüzmesini şekillendirin. Hüzme genişliği, yan lob seviyesi, tarama kaybı ve grating lob koşullarını canlı izleyin.

**Nas?l deneyeyim?** 16 elemanlı düzgün dizide ilk yan lobun −13 dB olduğunu görün; Hamming ağırlığına geçip yan lobun −40 dB’nin altına indiğini, buna karşılık hüzmenin genişlediğini gözleyin. Aralığı 0,5λ’dan 0,9λ’ya çıkarın; tarama açısı büyükken beliren grating lobu ve uyarıyı inceleyin.

### 05 ? CFAR & Tespit (B?l?m 04)

Gürültü ve deniz clutter’ıyla dolu bir menzil profilinde sabit eşik ile CA-CFAR’ı karşılaştırın. Hedef SNR’sini, yanlış alarm olasılığını ve pencere uzunluğunu değiştirerek eşiğin nasıl uyum sağladığını görün.

**Nas?l deneyeyim?** Clutter bankını açıp sabit eşiğe geçin: clutter bölgesinde onlarca yanlış alarm oluşur. CFAR’a dönüp yanlış alarmların kaybolduğunu, eşiğin clutter bölgesinde yükseldiğini görün. P_fa’yı 10⁻⁴’ten 10⁻⁸’e düşürünce eşik çarpanının nasıl büyüdüğünü izleyin; hedef SNR’sini düşürüp tespitin kaybolduğu eşiği bulun.

### 06 ? Deniz Ufku & Radar Süiti (B?l?m 07)

Gemi direk yüksekliğini, hedef irtifasını ve mesafeyi değiştirerek radar ufkunu hesaplayın. Aynı hedefin hangi millî radarın menzilinde ve ufkunun içinde kaldığını karşılaştırın.

**Nas?l deneyeyim?** 30 m direk ve 10 m irtifada uçan seyir füzesiyle başlayın: radar ufku yalnızca ~36 km’dir; 400 km enstrümantasyon menzili olan CENK 400-N bile onu bu mesafeden göremez. Hedefi 10 km irtifaya çıkarın: ufuk ~435 km’ye çıkar; CENK 400-N’de menzil sınırı (400 km), ÇAFRAD UMR’de ise ufuk (~435 km < 450 km) belirleyici olur. Kırılmasız (geometrik) ufuk seçeneğiyle farkı karşılaştırın.
