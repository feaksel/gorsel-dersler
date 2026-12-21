# Sunum Metni — Sıfırdan Navigasyona: Pusuladan Kalman'a

Bu belge, uygulamadaki 13 bölüm ve 54 sahnenin Türkçe anlatım metnini (seslendirilen metinle birebir aynı) ve 26 mini test sorusunu içerir. Toplam anlatım 5.689 kelime, 54 sahne, 45:39 dakikadır (yazgi-tts-1, `male-01`).

- Kaynak veri: `src/data/chapters/ch00.js` … `ch12.js`
- Ses zamanlamaları: `public/audio/manifest.json`
- Yeniden üretmek için: `npm run audio:extract`

## İçindekiler

- [Bölüm 00 · Neredeyim?](#bölüm-00-neredeyim) — 3 sahne · 02:01
- [Bölüm 01 · Koordinat Sistemleri ve Kinematik](#bölüm-01-koordinat-sistemleri-ve-kinematik) — 4 sahne · 03:07
- [Bölüm 02 · Pusula ve Manyetik](#bölüm-02-pusula-ve-manyetik) — 3 sahne · 02:14
- [Bölüm 03 · İvmeölçer ve Jiroskop](#bölüm-03-i-vmeolcer-ve-jiroskop) — 5 sahne · 03:53
- [Bölüm 04 · IMU Hataları ve Kalibrasyon](#bölüm-04-imu-hatalari-ve-kalibrasyon) — 4 sahne · 03:23
- [Bölüm 05 · Yönelim ve Dead Reckoning](#bölüm-05-yonelim-ve-dead-reckoning) — 4 sahne · 03:29
- [Bölüm 06 · GNSS Temelleri](#bölüm-06-gnss-temelleri) — 5 sahne · 04:13
- [Bölüm 07 · Farklı GNSS ve RTK](#bölüm-07-farkli-gnss-ve-rtk) — 4 sahne · 03:37
- [Bölüm 08 · Olasılık ve Durum Kestirimi](#bölüm-08-olasilik-ve-durum-kestirimi) — 5 sahne · 04:28
- [Bölüm 09 · Kalman Filtresi](#bölüm-09-kalman-filtresi) — 5 sahne · 04:34
- [Bölüm 10 · EKF, UKF ve Hata Durumlu Kalman](#bölüm-10-ekf-ukf-ve-hata-durumlu-kalman) — 4 sahne · 03:38
- [Bölüm 11 · Füzyon: INS/GNSS/Baro/Manyetik](#bölüm-11-fuzyon-ins-gnss-baro-manyetik) — 4 sahne · 03:31
- [Bölüm 12 · Navigasyon Uygulamaları](#bölüm-12-navigasyon-uygulamalari) — 4 sahne · 03:31
- [Mini Test Soruları (26)](#mini-test-soruları-26)

---

## Bölüm 00 · Neredeyim?

> **AÇILIŞ** — Navigasyonun tek sorusu: nerede, hangi yönde ve ne kadar hızla? Pusuladan Kalman filtresine uzanan zincire ilk bakış.

**Süre:** 02:01 · **Sahne:** 3

### Sahne 00-1 · Navigasyon Problemi (00:35)

`ch00-s1` · 79 kelime · audio/ch00-s1.mp3

Telefonunuzdaki harita sizi mavi bir noktayla gösterir, bir İHA hedefini kendi kendine bulur, bir gemi bulutların arkasında bile rotasında kalır. Bütün bu sistemlerin yanıtladığı tek bir soru vardır: Neredeyim, nereye gidiyorum ve hangi yöne bakıyorum? Bu soruya sayısal yanıt vermek için üç konum, üç hız ve üç tutum açısı, yani dokuz büyüklük kestirmek gerekir. Pusula, ivmeölçer, jiroskop ve uydu alıcısı aynı gerçeğe farklı gürültülerle bakar. Navigasyon mühendisliği, bu eksik ve gürültülü ölçümleri tek bir tutarlı durum kestiriminde birleştirme sanatıdır.

### Sahne 00-2 · Referans Çerçeveleri (00:37)

`ch00-s2` · 76 kelime · audio/ch00-s2.mp3

Bir yeri tarif etmek için önce nereye göre ölçtüğünüzü söylemelisiniz. Dünyanın merkezine göre ECEF, yıldızlara göre ECI, bulunduğunuz noktadaki teğet düzleme göre kuzey-doğu-aşağı yani NED, aracın kendi gövdesine göre ise body eksenleri kullanılır. Aynı hız vektörü bir çerçevede kuzeye bakar, başka bir çerçevede sıfır görünür. Hesapların çoğu eksenler karıştırıldığı için değil, dönüşüm matrisinin yönü ters çevrildiği için yanlış olur. Bu derste her büyüklüğü hangi çerçevede tanımlandığını yazarak takip edeceğiz; dönüşümlerin yönünü ve birim vektörleri asla atlamayacağız.

### Sahne 00-3 · Pusuladan Kalman'a (00:50)

`ch00-s3` · 89 kelime · audio/ch00-s3.mp3

Navigasyonun tarihi, tek bir soruya verilen yanıtların tarihidir. İki bin yıl önce Çin'de manyetik yön bulma araçları belirdi; ancak boylamı bulmak için güvenilir bir saat gerekiyordu ve Harrison'ın kronometresi bunu denizlerde mümkün kıldı. Yirminci yüzyılda jiroskop pusulası, V-2 güdüm sistemi ve Apollo'nun atalet navigasyonu hareketli araçlarda konum kestirdi. Sputnik'in radyo sinyalleri uydu navigasyonunu başlattı; GPS, 1978'de ilk uydularıyla yörüngeye girdi. Aynı yıllarda Rudolf Kalman'ın 1960'taki özyinelemeli filtre makalesi, gürültülü ölçümlerle belirsiz dinamik sistemleri birleştirmenin evrensel dilini yazdı. Bugün cebimizdeki tek bir çip, bu zincirin tamamını saniyede yüzlerce kez çalıştırır.

### Bölüm Sonu Mini Testi

**S1. Bir navigasyon filtresinin kestirdiği tipik durum vektörü aşağıdakilerden hangisini içerir?**

- A) Yalnızca enlem ve boylam
- B) Konum, hız ve tutum (yönelim) ile sensör sapma kestirimleri
- C) Yalnızca görülebilir uydu sayısı
- D) Yalnızca haritanın ölçeği ve yönü

- **Doğru cevap:** B) Konum, hız ve tutum (yönelim) ile sensör sapma kestirimleri
- **Açıklama:** Navigasyon durumu tipik olarak konum (3), hız (3) ve tutum (3) olmak üzere dokuz büyüklük; gerçek filtrelerde bunlara ivmeölçer ve jiroskop biasları da eklenir.

**S2. NED çerçevesinin eksenleri hangi sırayla tanımlanır?**

- A) Kuzey – Batı – Aşağı
- B) Kuzey – Doğu – Aşağı
- C) Yerel – Doğu – Yukarı
- D) Kuzey – Doğu – Yukarı

- **Doğru cevap:** B) Kuzey – Doğu – Aşağı
- **Açıklama:** NED, North–East–Down kısaltmasıdır: x kuzey, y doğu, z aşağıdır. Doğu-kuzey-yukarı düzeni ENU çerçevesidir; ikisi karıştırılmamalıdır.

---

## Bölüm 01 · Koordinat Sistemleri ve Kinematik

> **KOORDİNAT ve KİNEMATİK** — WGS-84 elipsoidinden ECEF ve NED düzlemine, Euler açılarından kuaterniyonlara, hızdan rota açısına: navigasyonun geometrik dili.

**Süre:** 03:07 · **Sahne:** 4 · **Lab:** coord

### Sahne 01-1 · ECEF ve Jeodezik Koordinatlar (00:53)

`ch01-s1` · 110 kelime · audio/ch01-s1.mp3

Dünya mükemmel bir küre değil, kutuplardan basık bir elipsoiddir. WGS-84 elipsoidinin yarı büyük ekseni altı milyon üç yüz yetmiş sekiz bin yüz otuz yedi metre, basıklığı iki yüz doksan sekiz virgül iki yüz elli yedide birdir. Bir noktayı enlem, boylam ve yükseklikle tarif ettiğimizde jeodezik koordinatları kullanırız: enlem, ekvator düzlemiyle yerel normal arasındaki açıdır. Aynı noktayı ECEF çerçevesinde X, Y, Z ile göstermek için elipsoidin normal yarıçapı N hesaplanır ve üç denklem yazılır. Ankara için kuzey 39,93 derece, doğu 32,86 derece ve 890 metre yükseklik, Dünya merkezine göre yaklaşık dört bin kilometre komşuluğunda bir X, Y, Z üçlüsüne dönüşür. Bu dönüşüm, uydu yörüngeleriyle yer ölçümlerini aynı dilde konuşturmanın ilk adımıdır.

### Sahne 01-2 · Yerel Düzlem: NED ve ENU (00:46)

`ch01-s2` · 93 kelime · audio/ch01-s2.mp3

Uydu mesafeleri Dünya'nın merkezinden yapılan hesapları sever; ama bir aracın gördüğü dünya kendi çevresindeki yatay düzlemdir. Bir referans noktasına çizilen teğet düzlemde kuzey, doğu ve aşağı eksenlerinden oluşan NED ya da doğu, kuzey ve yukarı eksenlerinden oluşan ENU çerçevesini kurarız. ECEF fark vektörünü bu çerçeveye taşıyan matris, referans enlemi ve boylamının sinüs ve kosinüslerinden oluşan bir döndürmedir. Ankara'dan İstanbul'a giden 350 kilometrelik bir yer değiştirme, NED'de kuzeybatı yönünde iki bileşene ayrılır. GPS alıcıları çoğunlukla ECEF çözümünü bu dönüşümle NED veya ENU'ya çevirir; harita, rota açısı ve irtifa karşılaştırmaları bu yerel eksenlerde anlam kazanır.

### Sahne 01-3 · Euler, DCM ve Kuaterniyon (00:44)

`ch01-s3` · 92 kelime · audio/ch01-s3.mp3

Bir aracın yönelimini tarif etmek için gövde eksenlerini navigasyon eksenlerine bağlayan bir döndürme gerekir. Euler açıları yaw, pitch ve roll olarak sezgiseldir; standart Z-Y-X sırasıyla üç dönüş matrisinin çarpımı bir yön kosinüs matrisi verir. Ancak pitch tam doksan dereceye ulaştığında yaw ile roll birbirine karışır: bu tekillik gimbal lock adıyla bilinir. Kuaterniyonlar dört birim bileşenle dönüşü temsil eder, tekillik taşımaz ve iki yönelim arasında yumuşak geçiş sağlar. Bir kuaterniyonun türevi, açısal hız vektörüyle cebirsel olarak çarpılarak güncellenir. Jiroskop verisini tutuma çeviren her modern sistem, içeride ya dönüş matrisi ya da kuaterniyon taşır.

### Sahne 01-4 · Hız, İvme ve Rota Açısı (00:44)

`ch01-s4` · 90 kelime · audio/ch01-s4.mp3

Navigasyonda hız, yalnızca göstergedeki bir sayı değildir; kuzey ve doğu bileşenlerine ayrılır. Yer hızı bu iki bileşenin karekök toplamıdır; rota açısı ise doğu bileşeninin kuzey bileşenine oranının ark tanjantıdır ve kuzeyden saat yönünde ölçülür. Aracın burnunun baktığı yön olan heading ile gerçekte izlediği rota açısı rüzgâr ya da akıntı nedeniyle farklı olabilir: buna sürüklenme açısı denir. İvmeölçer ise hızın zamana göre değişimini değil, özgül kuvveti ölçer; yerçekiminden arındırılmış ivme entegre edilerek hız güncellenir. Dünya'nın dönüşü ve eğrilik terimleri yüksek hızlı uzun uçuşlarda ihmal edilemez. Kinematik, sensör ölçümleriyle konum arasındaki köprüdür.

### Bölüm Sonu Mini Testi

**S1. WGS-84 elipsoidinde yarı büyük eksen ve basıklık değerleri hangi seçenekte doğru verilmiştir?**

- A) a = 6 378 137 m, f = 1/298,257223563
- B) a = 6 356 752 m, f = 1/298,257223563
- C) a = 6 378 137 m, f = 1/298,257
- D) a = 6 371 000 m, f = 1/305,00

- **Doğru cevap:** A) a = 6 378 137 m, f = 1/298,257223563
- **Açıklama:** WGS-84: yarı büyük eksen a = 6 378 137 m, basıklık f = 1/298,257223563; yarı küçük eksen b ≈ 6 356 752,314 m ve e² ≈ 0,00669438 olur. 6 371 km ortalama küre yarıçapıdır, elipsoit parametresi değildir.

**S2. NED hız bileşenleri v_N = 30 m/s ve v_E = 30 m/s ise rota açısı yaklaşık kaç derecedir?**

- A) 30°
- B) 45°
- C) 60°
- D) 135°

- **Doğru cevap:** B) 45°
- **Açıklama:** χ = atan2(v_E, v_N) = atan2(30, 30) = 45°. Rota açısı kuzeyden saat yönünde ölçülür; kuzey ve doğu bileşenleri eşit olduğunda kuzeydoğu yönünü verir.

---

## Bölüm 02 · Pusula ve Manyetik

> **MANYETİK YÖN** — Dünya manyetik alanından manyetometreye, sapma ve eğimden hard/soft iron kalibrasyonuna: yön bulmanın fiziksel zemini.

**Süre:** 02:14 · **Sahne:** 3

### Sahne 02-1 · Dünya Manyetik Alanı ve Manyetometre (00:43)

`ch02-s1` · 92 kelime · audio/ch02-s1.mp3

Dünyanın sıvı dış çekirdeğindeki hareketler, gezegeni dev bir mıknatısa çevirir. Manyetik alan çizgileri güney yarımküreden çıkıp kuzeyde içeri girer; ekvatorda yatay, kutuplara yakın dikey uzanır. Yüzeydeki alan şiddeti yaklaşık 25 ile 65 mikrotesla arasındadır. Üç eksenli bir manyetometre, bu alanın gövde eksenlerine düşen bileşenlerini ölçer. Tek bir vektör ölçümü kâğıt üzerinde üç sayıdır; ama işin içine sensörün kendi sapmaları, aracın demir aksamı ve yerel manyetik bozulmalar girince yön bulmak bir kalibrasyon problemine dönüşür. Bu bölümde önce alanın geometrisini, ardından sapma ve eğim açılarını, son olarak da hard ve soft iron bozulmalarını modelleyeceğiz.

### Sahne 02-2 · Sapma, Eğim ve Hakiki Kuzey (00:44)

`ch02-s2` · 97 kelime · audio/ch02-s2.mp3

Pusula iğnesi manyetik kuzeye bakar; oysa harita ve rota hesapları hakiki kuzeye göre yapılır. Bu iki kuzey arasındaki yatay açıya manyetik sapma denir ve coğrafi konuma göre birkaç derece doğu ya da batı olabilir. Manyetik alan vektörünün yatay düzlemle yaptığı açı ise eğimdir; Ankara çevresinde eğim yaklaşık 56 derece, sapma yaklaşık 5,5 derece doğudur. Yatay bileşen H eşittir B çarpı kosinüs eğim olduğundan eğim büyüdükçe yön bilgisi zayıflar. Tilt dengelenmiş bir manyetometre çözümünde önce gövde ölçümü yatay düzleme döndürülür, sonra ark tanjant ile manyetik baş açısı bulunur ve sapma çıkarılır. Sapma modeli jeomanyetik referans modelleriyle yıllık güncellenmelidir.

### Sahne 02-3 · Hard Iron, Soft Iron ve Kalibrasyon (00:47)

`ch02-s3` · 102 kelime · audio/ch02-s3.mp3

Bir telefonu ya da İHA'yı masaya koyduğunuzda manyetometrenin okuduğu vektör, Dünya'nın alanına sabit bir ofset ve bozulmuş bir ölçek eklenmiş hâlidir. Sabit ofsete hard iron denir ve hoparlör mıknatısı, pil ya da çelik vida gibi kaynaklardan gelir. Soft iron ise çevredeki ferromanyetik malzemenin alanı yönlere göre farklı oranda bükmesidir ve simetrik bir üçe üç matrisle modellenir. Ölçüm denklemi, gerçek alanın matrisle çarpımı artı ofset artı gürültüdür. Kalibrasyon için sensör sekiz çizer gibi birden çok yönde döndürülür; toplanan noktalar elipsoide oturtulur, merkez ofseti, eksen uzunlukları soft iron düzeltmesini verir. Düzeltmeden sonra nokta bulutu düzgün bir küreye oturur ve yön hatası birkaç dereceye iner.

### Bölüm Sonu Mini Testi

**S1. Yatay bileşeni H = B·cos I olduğuna göre manyetik eğim I arttıkça yön ölçümü nasıl etkilenir?**

- A) H artar, yön ölçümü kolaylaşır
- B) H azalır, yön bilgisi zayıflar ve gürültüye duyarlılık artar
- C) H değişmez, yalnızca sapma değişir
- D) H azalır ama yön ölçümü etkilenmez

- **Doğru cevap:** B) H azalır, yön bilgisi zayıflar ve gürültüye duyarlılık artar
- **Açıklama:** H = B cos I; eğim kutuplara yaklaştıkça 90°’ye yaklaşır ve yatay bileşen sıfıra gider. Yön bilgisi taşıyan bileşen küçüldüğü için gürültü ve kalibrasyon hatalarına duyarlılık artar.

**S2. Hard iron bozulması manyetometre ölçümünü nasıl etkiler?**

- A) Ölçüme yöne bağlı olmayan sabit bir vektör ofseti ekler
- B) Alanı yönlere göre farklı oranda ölçekler, elipsoit bozulması yaratır
- C) Yalnızca sıcaklıkla değişen bir ölçek faktörü oluşturur
- D) Uydu sinyalinin gecikmesine neden olur

- **Doğru cevap:** A) Ölçüme yöne bağlı olmayan sabit bir vektör ofseti ekler
- **Açıklama:** Hard iron etkisi sabit bir manyetik ofsettir; ölçüm küresini merkezinden kaydırır. Soft iron ise 3×3 simetrik bir matrisle alanı yönlere göre büker ve elipsoide çevirir.

---

## Bölüm 03 · İvmeölçer ve Jiroskop

> **ATALET SENSÖRLERİ** — MEMS yapılarından özgül kuvvete, açısal hız entegrasyonundan bias ve gürültüye: atalet navigasyonunun duyu organları.

**Süre:** 03:53 · **Sahne:** 5 · **Lab:** gyro

### Sahne 03-1 · MEMS: Silikondan Duyu Organlarına (00:47)

`ch03-s1` · 93 kelime · audio/ch03-s1.mp3

Modern atalet sensörleri, bir kredi kartından küçük silikon çiplerde mekanik hareketi elektriğe çevirir. İvmeölçerde sismik kütle, yaylar üzerinde asılıdır ve ivme onu yerinden oynattığında tarak biçimli kapasitörlerin arasındaki mesafe değişir; değişim kapasite, sonra gerilim olur. Jiroskopta ise titreyen bir kütle, döndüğünde Coriolis kuvvetiyle dik yönde sapar ve bu sapma açısal hızı verir. Üç eksenli bir IMU, üç ivmeölçer ve üç jiroskobu tek pakette birleştirir; manyetometre eklendiğinde dokuz eksenli sensör olur. Mikroelektromekanik sistemlerin küçük boyutu, düşük maliyeti ve düşük gücü, navigasyonu laboratuvarlardan cebe taşıdı. Ama bu küçük kütleler, gürültü ve sıcaklığa karşı da hassastır.

### Sahne 03-2 · İvmeölçer: Yerçekimini Ölçmek (00:45)

`ch03-s2` · 99 kelime · audio/ch03-s2.mp3

İvmeölçer hızı ya da konumu değil, özgül kuvveti ölçer. Durgun bir masa üstündeki sensör, yerçekimine karşı destek kuvvetini hissettiği için yaklaşık bir g yerçekimi ivmesi okur; serbest düşen bir asansörde ise sıfır görür. Bu ayrım navigasyonun en sık karıştırılan noktasıdır. z ekseni aşağı olan bir gövdede durgun okuma eksi g'dir; buradan roll ve pitch açıları yerçekimi vektörünün yönünden hesaplanabilir. Ancak araç hızlandığında ya da döndüğünde ölçüme merkezcil ivme ve titreşim karışır; ivmeölçer tek başına hem yerçekimini hem hareket ivmesini ayırt edemez. Bu yüzden tilt kestirimi için jiroskopla birleştirilir, uzun süreli yönelim için de manyetometre ve uydu çözümlerinden destek alınır.

### Sahne 03-3 · Jiroskop: Açısal Hızı Entegre Etmek (00:45)

`ch03-s3` · 99 kelime · audio/ch03-s3.mp3

Jiroskop bir açıyı doğrudan ölçmez; gövdenin üç ekseni etrafındaki açısal hızını, saniyede radyan ya da derece cinsinden ölçer. Açıyı bulmak için ölçüm zamanla entegre edilir: küçük açı değişimi açısal hız çarpı zaman adımıdır. Saniyede yüz örnek alan bir sensör, bir saniyelik dönüşü yüz küçük yamukla toplayarak izler. Bu yöntem kısa vadede son derece hassastır; ama her örnekteki küçük sabit sapma, yani bias, toplanarak büyür. Bir derece bölü saatlik bir sapma, bir saatlik entegrasyondan sonra bir derecelik yön hatası demektir. Dahası, sıcaklık değişimi ve gürültü bu sapmayı zamanla değiştirir. Bu nedenle jiroskop entegrasyonu her zaman bir referans ölçümle desteklenmek zorundadır.

### Sahne 03-4 · Bias, Ölçek Faktörü ve Gürültü (00:48)

`ch03-s4` · 95 kelime · audio/ch03-s4.mp3

Gerçek bir jiroskobun ölçüm modeli tek bir katsayıdan ibaret değildir: ölçülen değer, gerçek açısal hızın ölçek faktörüyle çarpımına, sabit bir sapma, eksen kaçıklığı ve rastgele gürültü eklenmiş hâlidir. Bias sıcaklıkla değişir, açılışta oturana kadar kayar; ölçek faktörü hatası ise yalnızca dönüş varken ortaya çıkar. Gürültünün iki temel ölçüsü vardır: açısal rastgele yürüyüş, kısaca ARW, gürültünün karekök zamanla büyümesini belirtir ve derece bölü karekök saat birimiyle verilir; bias kararsızlığı ise Allan varyansı eğrisinin düz bölgesinden okunur. Bir derece bölü saat, saniyede yaklaşık 4,85 mikroradyan demektir. Bu birimleri doğru çevirmek, veri sayfası okumaktan tasarıma geçişin ilk şartıdır.

### Sahne 03-5 · Entegrasyon ve Sürüklenme (00:48)

`ch03-s5` · 111 kelime · audio/ch03-s5.mp3

Jiroskop verisini toplamak kolay görünür: her adımda açısal hızı zaman adımıyla çarpıp önceki açıya ekleyin. Eğer ölçüm mükemmel olsaydı, sonuç gerçek dönüşü birebir verirdi. Ama ölçümde bir derece bölü saatlik bir sapma varsa, açı hatası her saat bir derece büyür; on derece bölü saatlik sapmada bir derecelik hata yalnızca altı dakikada oluşur. Gürültü ise sıfır ortalamalı olsa bile karekök zamanla büyüyen bir belirsizlik yaratır: yarım derece bölü karekök saatlik ARW, dört saatte bir derecelik standart sapmaya ulaşır. Bu yüzden gyro entegrasyonu tek başına konum için kullanılmaz. Çözüm ya durgun anlarda biası kestirmek, ya manyetometre ve ivmeölçerle kısa vadeli sapmayı düzeltmek, ya da GNSS ve yıldız izleyici gibi mutlak referanslarla hatayı sınırlamaktır.

### Bölüm Sonu Mini Testi

**S1. Durgun hâldeki bir ivmeölçer neden sıfır yerine yaklaşık 1 g okur?**

- A) İçindeki kütle yerçekimiyle birlikte serbest düşer
- B) Sensör yerçekimine karşı destek kuvvetini, yani özgül kuvveti hisseder
- C) Sensör yalnızca hareket ivmesini ölçer, yerçekimini algılamaz
- D) Sıcaklık biası her zaman 1 g kadardır

- **Doğru cevap:** B) Sensör yerçekimine karşı destek kuvvetini, yani özgül kuvveti hisseder
- **Açıklama:** İvmeölçer özgül kuvveti yani a − g’yi ölçer. Durgun bir masada a = 0 olduğundan okuma −g’ye karşılık gelen yukarı yönlü 1 g’lik destek kuvvetidir; serbest düşüşte okuma sıfırdır.

**S2. 10 °/h sabit jiroskop biası ile entegrasyonda açı hatası ne kadar sürede 1°’ye ulaşır?**

- A) 6 dakika
- B) 1 saat
- C) 6 saat
- D) 36 saniye

- **Doğru cevap:** A) 6 dakika
- **Açıklama:** Δθ = b·t; 10 °/h = 10/60 °/dk = 1/6 °/dk. 1° için t = 1 / (1/6) = 6 dakika gerekir. 1 °/h biası olsaydı süre 1 saat olurdu.

---

## Bölüm 04 · IMU Hataları ve Kalibrasyon

> **HATA ve KALİBRASYON** — Bias, ölçek faktörü, eksen kaçıklığı, sıcaklık, rastgele yürüyüş ve Allan varyansı: güvenilir bir IMU için hata bütçesi.

**Süre:** 03:23 · **Sahne:** 4 · **Lab:** gyro

### Sahne 04-1 · Hata Bütçesi: Sistematik mi, Rastgele mi? (00:54)

`ch04-s1` · 105 kelime · audio/ch04-s1.mp3

Bir IMU'nun hatasını anlamak için onu kaynaklarına ayırmak gerekir. Sistematik hatalar tekrarlanabilir: sabit bias, ölçek faktörü hatası, eksenler arası kaçıklık ve sıcaklıkla değişen kayma. Bunlar kalibrasyonla büyük ölçüde azaltılabilir. Rastgele hatalar ise her açılışta ve her örnekte farklıdır: beyaz gürültü, bias rastgele yürüyüşü ve bias kararsızlığı. Hata bütçesi kurulurken hangi hatanın konum üzerinde ne kadar büyüdüğüne bakılır: ivmeölçer biası entegrasyonda zamanın karesiyle, jiroskop biası ise yerçekimi yönünü bozarak yine zamanın karesiyle büyüyen bir konum hatasına dönüşür. Küçük bir açı hatası yerçekiminin yatay bileşenini doğurur; bir miligalin civarındaki ivme hatası bir saatte onlarca kilometreye varan bir sapma yaratabilir. Bu yüzden hata bütçesi, sensör seçiminin ilk adımıdır.

### Sahne 04-2 · Gürültü ve Rastgele Yürüyüş: Allan Varyansı (00:48)

`ch04-s2` · 99 kelime · audio/ch04-s2.mp3

Rastgele gürültüyü tek bir sayıyla tarif etmek yetmez; ölçümün farklı zaman ölçeklerinde nasıl davrandığına bakmak gerekir. Allan varyansı bunun standart aracıdır: veri, uzunluğu tau olan bloklara bölünür, ardışık blok ortalamalarının fark karelerinin yarısı hesaplanır. Logaritmik grafikte beyaz gürültü eksi yarım eğimle iner; yatay bölge bias kararsızlığını, artı yarım eğimle tırmanan bölge ise oran rastgele yürüyüşünü gösterir. Açısal rastgele yürüyüş, entegre açının standart sapmasının karekök zamanla büyüme katsayısıdır. Yarım derece bölü karekök saatlik bir sensör, bir saat sonra yarım derece, dört saat sonra bir derece belirsizlik verir. Allan eğrisi aynı zamanda sensörün hangi süre boyunca güvenle entegre edilebileceğini de söyler.

### Sahne 04-3 · Sıcaklık, Ölçek Faktörü ve Açılış Kararlılığı (00:50)

`ch04-s3` · 101 kelime · audio/ch04-s3.mp3

Bir IMU'yu masaya koyduğunuz anda verdiği değer, dakikalar sonra verdiğinden farklıdır. Farkın iki kaynağı vardır: açılışta çipin ısınmasıyla ortaya çıkan geçici bias kayması ve ölçüm eksenlerinin ideal ölçekten sapması. Ölçek faktörü hatası yüzde onda bir olan bir jiroskop, saniyede iki yüz derecelik bir dönüşte saniyede virgül iki derecelik hata üretir. Sıcaklık katsayısı, biasın derece başına kaç derece bölü saat kaydığını belirtir; bu yüzden birçok sistem açılışta birkaç saniye bekler ve sıcaklık ölçümüyle birlikte polinom düzeltmesi uygular. Laboratuvar koşullarında farklı sıcaklıklarda ölçüm alıp bias ve ölçek eğrilerini çıkarmak, arazide yapılacak en ucuz iyileştirmedir. Yüksek doğruluk isteyen sistemlerde sıcaklık kontrollü mahfazalar da kullanılır.

### Sahne 04-4 · Altı Konum Kalibrasyonu ve Allan Analizi (00:51)

`ch04-s4` · 110 kelime · audio/ch04-s4.mp3

İvmeölçer biasını ve ölçek faktörünü yalnızca masada dik tutarak bulmak mümkün değildir; çünkü yerçekiminin yalnızca bir bileşeni görülür. Altı konum kalibrasyonunda sensör kutu gibi sırayla altı yüzü üzerine konur; her yönde okunan değerler artı bir g ve eksi bir g referanslarıyla karşılaştırılarak eksen başına bias ve ölçek çözülür. Jiroskop için ise dönmeyen bir sistemde uzun süre veri toplanır; Allan varyansı ve ortalama çıkarılarak bias kararsızlığı ile rastgele yürüyüş katsayısı kestirilir. Kalibrasyon sabitleri katsayılara yazılır ve çalışma sırasında sıcaklıkla birlikte uygulanır. Bu adımlar, sonraki bölümlerdeki tutum ve Kalman filtrelerinin sağlıklı çalışması için sağlam bir zemin hazırlar; çünkü filtrenin varsaydığı gürültü modeli gerçek sensörle uyuşmazsa kestirim yanlı ya da aşırı özgüvenli olur.

### Bölüm Sonu Mini Testi

**S1. Yüzde 0,1 ölçek faktörü hatası olan bir jiroskop 200 °/s dönüşte ne kadar hız hatası üretir?**

- A) 0,02 °/s
- B) 0,2 °/s
- C) 2 °/s
- D) 20 °/s

- **Doğru cevap:** B) 0,2 °/s
- **Açıklama:** Ölçek hatası = 0,001 × 200 °/s = 0,2 °/s. Bu hata dönüş hızıyla orantılıdır; durgun hâlde görünmez, hareket sırasında entegre açıya eklenir.

**S2. ARW = 0,5 °/√h olan bir jiroskopta entegre açının 1σ belirsizliği 4 saat sonra kaç derecedir?**

- A) 0,5°
- B) 1,0°
- C) 2,0°
- D) 4,0°

- **Doğru cevap:** B) 1,0°
- **Açıklama:** σ_θ(t) = ARW · √t = 0,5 °/√h × √4 h = 0,5 × 2 = 1,0°. Rastgele yürüyüş zamanın kareköküyle büyür; bias gibi doğrusal değil.

---

## Bölüm 05 · Yönelim ve Dead Reckoning

> **YÖNELİM ve ÖLÜ HESAP** — Jiroskoptan tutuma, ölü hesaptan gimbal lock’a, Madgwick ve Mahony’ye: sensörleri yönelime ve harekete çevirmek.

**Süre:** 03:29 · **Sahne:** 4 · **Lab:** compfilter

### Sahne 05-1 · Tutum Entegrasyonu: Jiroskoptan Yönelime (00:53)

`ch05-s1` · 107 kelime · audio/ch05-s1.mp3

Bir aracın yönelimini adım adım güncellemek için jiroskopun ölçtüğü açısal hızı kullanırız. Dönüş matrisinin türevi, matrisin açısal hızın çarpım işlemcisiyle çarpımına eşittir; kuaterniyon dilinde ise türev, kuaterniyonun saf kuaterniyon biçimindeki açısal hızla çarpımının yarısıdır. Sayısal tarafta her örnekte açısal hız, zaman adımının küçük yamuklarıyla birleştirilir; yüksek hızlı dönüşlerde birden fazla alt adım kullanmak doğruluğu artırır. Güncelleme sonunda kuaterniyon birim uzunluğa normalize edilir, çünkü yuvarlama hataları zamanla normu kaydırır. Bu işlem, ivme ve uydu verisi olmadan kısa süre için çok kemerli bir yönelim sağlar; ama başlangıçtaki açı hatası ve sensör biası hemen ilk saniyelerden itibaren birikmeye başlar. Bu nedenle gerçek sistemlerde entegrasyon daima bir düzeltme katmanıyla birlikte çalışır.

### Sahne 05-2 · Dead Reckoning: Ölü Hesap (00:49)

`ch05-s2` · 108 kelime · audio/ch05-s2.mp3

Ölü hesap, bilinen bir başlangıç noktasından yön ve hız ölçümlerini toplayarak yeni konumu bulmaktır: denizciler yüzyıllarca pusula kerterizi ve hızı zamana çarparak rota çizdi. Ataletsel navigasyonda ise ivmeölçer ölçümünden yerçekimi çıkarılır, kalan ivme bir kez entegre edilerek hız, bir kez daha entegre edilerek konum bulunur. Jiroskop yönelimi sağlar, konumda tutar; ama hatalar büyümeye başlar. Sabit bir ivme biası konum hatasını zamanın karesiyle, yerçekimi yönündeki bir açı hatası ise daha da hızlı büyütür. On miligal, yani saniyede karede yüzde bir metrelik bir bias, altmış saniyede on sekiz metre, bir saatte altmış dört kilometre hata yapar. Bu yüzden ölü hesap kısa süreli bir köprüdür; mutlak bir referans gelinceye kadar güvenilirdir.

### Sahne 05-3 · Gimbal Lock, Euler ve Kuaterniyon (00:52)

`ch05-s3` · 108 kelime · audio/ch05-s3.mp3

Euler açıları insan için rahattır ama matematiğin bazı köşelerinde tökezler. Yaw, pitch ve roll sırasıyla çarpılan üç dönüşte pitch tam doksan dereceye geldiğinde birinci ve üçüncü eksenler çakışır; yaw ile roll artık aynı düzlemde döndürür ve iki açının değeri tek başına belirlenemez. Buna gimbal lock, yani çerçeve kilitlenmesi denir. Fiziksel bir gimbal sisteminde bu bir serbestlik kaybıdır; yazılımda ise açı hızları sonsuza yaklaşır. Kuaterniyon dört sayıyla dönüşü temsil eder, birim küre üzerinde yaşar ve tekillik taşımaz; her dönüşü iki farklı işaretli kuaterniyon temsil eder. İki yönelim arasında geçiş için küresel doğrusal interpolasyon kullanılır. Bu yüzden uçuş kontrolü, İHA ve uzay araçları içeride kuaterniyon, kullanıcıya ise Euler açıları gösterir.

### Sahne 05-4 · Tamamlayıcı Filtre: Madgwick ve Mahony (00:55)

`ch05-s4` · 114 kelime · audio/ch05-s4.mp3

Jiroskop kısa vadede hızlı ve gürültüsüz, uzun vadede sürüklenir; ivmeölçer ve manyetometre ise yerçekimi ve kuzey yönüne göre mutlak ama gürültülü ölçüm verir. Tamamlayıcı filtre, bu iki karakteri tek satırda birleştirir: önceki açı jiroskopla ilerletilir, ardından ivmeölçerden hesaplanan açıyla küçük bir ağırlıkla harmanlanır. Ağırlık katsayısı alfa bire yakınsa ve zaman adımı sabitse, filtrenin etkin zaman sabiti alfa çarpı dt bölü bir eksi alfa olur; kesim frekansı bu zaman sabitinin tersinin iki pi katıdır. Alfa 0,98 ve adım 10 milisaniye için zaman sabiti yarım saniye, kesim frekansı yaklaşık 0,32 hertzdir. Mahony ve Madgwick filtreleri bu fikri üç boyuta taşır; hata vektörünü geri besleme terimi olarak jiroskopa uygular. Hesaplama maliyeti çok düşük olduğu için mikrodenetleyicilerde yaygındır.

### Bölüm Sonu Mini Testi

**S1. Tamamlayıcı filtrede α = 0,98 ve Δt = 0,01 s ise zaman sabiti τ yaklaşık kaç saniyedir?**

- A) 0,01 s
- B) 0,49 s
- C) 1,96 s
- D) 9,8 s

- **Doğru cevap:** B) 0,49 s
- **Açıklama:** τ = α·Δt / (1 − α) = 0,98 × 0,01 / 0,02 = 0,49 s. Kesim frekansı f_c = 1/(2πτ) ≈ 0,325 Hz olur; alfa büyüdükçe filtre jiroskopa daha çok güvenir ve zaman sabiti uzar.

**S2. Gimbal lock (çerçeve kilitlenmesi) hangi durumda ortaya çıkar?**

- A) Euler açılarında pitch ±90° olduğunda yaw ve roll eksenlerinin çakışmasıyla
- B) Kuaterniyonun normu sıfır olduğunda
- C) İvmeölçer doyuma ulaştığında
- D) GNSS uyduları azaldığında

- **Doğru cevap:** A) Euler açılarında pitch ±90° olduğunda yaw ve roll eksenlerinin çakışmasıyla
- **Açıklama:** Z-Y-X Euler sırasında pitch ±90°’ye ulaşınca birinci ve üçüncü dönüş eksenleri aynı doğrultuya gelir; yaw ile roll ayrı ayrı belirlenemez. Kuaterniyonlar bu tekilliği taşımaz.

---

## Bölüm 06 · GNSS Temelleri

> **UYDU NAVİGASYONU** — Uydu takımyıldızlarından trilaterasyona, kod ve taşıyıcı ölçümlerden DOP ve hata kaynaklarına: GPS nasıl konum bulur?

**Süre:** 04:13 · **Sahne:** 5 · **Lab:** gnss

### Sahne 06-1 · Uydu Takımyıldızları ve Yörüngeler (00:52)

`ch06-s1` · 114 kelime · audio/ch06-s1.mp3

Uydu navigasyonu, Dünya'nın etrafında saat gibi işleyen bir yapay takımyıldızla başlar. GPS uyduları yerden yaklaşık yirmi bin iki yüz kilometre yüksekte, yarı zamanlı bir yörüngede döner; bir tur yaklaşık on bir saat elli sekiz dakika sürer. Böylece her gün aynı geometri tekrar eder ve ufkun üzerinde çoğu zaman altı ila on uydu görünür. Uydular 1575,42 megahertz gibi L bandı frekanslarında kod ve taşıyıcı yayınlar; sinyalin yolu üzerindeki gecikmeleri ölçmek için kendi atom saatleriyle zaman damgası basarlar. Bugün GPS'in yanında Galileo, GLONASS ve BeiDou takımyıldızları da çalışır; farklı sistemlerin birleşimi görülebilir uydu sayısını ve geometrinin sağlamlığını artırır. Uydu yörüngesi ve saati bir kez bilinirse, alıcı için geriye tek bir iş kalır: mesafelerden kendi yerini çözmek.

### Sahne 06-2 · Trilaterasyon: Kürelerin Kesişimi (00:46)

`ch06-s2` · 105 kelime · audio/ch06-s2.mp3

Bir uyduya olan mesafeyi ölçmek için sinyalin uçtan uca uçuş süresi ışık hızıyla çarpılır. Tek bir mesafe sizi bir küre yüzeyine koyar; iki uydu iki kürenin kesiştiği bir çembere, üç uydu ise genellikle iki noktaya indirir. Bu noktalardan biri Dünya'nın dışında kalır, diğeri sizin konumunuzdur. Ama alıcının saati pahalı bir atom saati değildir; ortak bir saat sapması bütün mesafeleri aynı miktarda yanlış yapar. Bu bilinmeyen saat sapmasıyla birlikte toplam dört bilinmeyen, yani üç konum koordinatı ve bir saat farkı vardır. Dördüncü uydu denklemi tamamlar ve hem konumu hem de saat sapmasını çözer. Ölçümler doğrusal olmadığından çözüm yinelemeli en küçük kareler ya da Kalman filtresiyle bulunur.

### Sahne 06-3 · Kod, Taşıyıcı ve Konum Çözümü (00:56)

`ch06-s3` · 126 kelime · audio/ch06-s3.mp3

Uydudan gelen sinyalin iki farklı katmanı vardır: üzerine veri binilen yavaş bir kod ve çok daha hassas bir taşıyıcı dalga. GPS'in açık C/A kodu saniyede bir milyon yirmi üç bin çip yayar; her çip ışık hızında yaklaşık iki yüz doksan üç metre yol alır. Alıcı, kendi kopya kodunu kaydırarak en yüksek korelasyonu yakalar ve kod gecikmesini ölçer; bu yöntem sağlam ve belirsizliksizdir ama metre düzeyinde gürültülü olabilir. Taşıyıcı faz ise 1575,42 megahertzlik dalganın yaklaşık 19 santimetrelik dalga boyunu ölçer; milimetre hassasiyeti verir ama tam dalga sayısı, yani tamsayı belirsizliği bilinmez. Konum çözümünde dört uydunun doğrusallaştırılmış denklemleri geometri matrisi H altında toplanır ve düzeltme vektörü H transpoze H'in tersi çarpı H transpoze çarpı artık ile bulunur. Geometri iyi olduğunda dört ölçüm dört bilinmeyeni saniyede onlarca kez çözer.

### Sahne 06-4 · DOP ve Uydu Geometrisi (00:50)

`ch06-s4` · 109 kelime · audio/ch06-s4.mp3

Aynı gürültüdeki mesafe ölçümleri, uyduların gökyüzündeki dizilimine göre çok farklı konum belirsizliği üretir. Geometri matrisinden elde edilen kovaryans matrisi, konum ve saat belirsizliğini ölçekler; bu matrisin köşegeninden konum seyreltme çarpanı DOP değerleri hesaplanır. HDOP yatay, VDOP düşey, PDOP üç boyutlu konum, TDOP ise zaman belirsizliğini gösterir. Uydular gökyüzüne geniş bir açıyla yayıldığında DOP birden iki aralığında kalır ve kovaryans elipsi küçüktür. Hepsi aynı yönden, sıkışık bir küme hâlinde gelirse DOP yükselir, elips uzar; konum çözümü aynı gürültüyle çok daha belirsiz hâle gelir. Ölçülen UERE değeri beş metre ise HDOP bir buçuk iken yatay standart sapma yedi buçuk metre olur. Bu yüzden alıcılar yalnızca uydu sayısına değil, geometriye de bakar.

### Sahne 06-5 · Hata Kaynakları ve Çoklu Yol (00:49)

`ch06-s5` · 106 kelime · audio/ch06-s5.mp3

Uydu mesafesi ölçümünü bozan pek çok etki vardır. İyonosferin serbest elektronları sinyali yavaşlatır ve bu gecikme gündüz, düşük açılı uydularda onlarca metreye çıkabilir; çift frekanslı alıcılar iki ölçümü birleştirerek bu terimi büyük ölçüde yok eder. Troposferdeki su buharı da deniz seviyesinde birkaç metre, ufka yakın uydularda yirmi metreye varan gecikme ekler. Uydu saati ve yörünge kestirim hataları, alıcı gürültüsü ve en önemlisi çoklu yol yansımaları diğer kaynaklardır: binaların yanında sinyal duvardan yansıyarak daha uzun yoldan gelir ve mesafeyi şişirir. Bütün bu hataların toplamı, açık gökyüzünde birkaç metre konum belirsizliğine karşılık gelir. Orman, tünel ve kentsel kanyonlar ise hem sinyali keser hem de yansımaları artırarak GNSS'i zorlar.

### Bölüm Sonu Mini Testi

**S1. GPS uydularının Dünya yüzeyinden yaklaşık yüksekliği ve yörünge periyodu hangi seçenekte doğrudur?**

- A) 550 km, yaklaşık 90 dakika
- B) 20 200 km, yaklaşık 11 saat 58 dakika
- C) 35 786 km, yaklaşık 24 saat
- D) 10 000 km, yaklaşık 6 saat

- **Doğru cevap:** B) 20 200 km, yaklaşık 11 saat 58 dakika
- **Açıklama:** GPS uyduları yaklaşık 20 200 km yükseklikte MEO yörüngesindedir; periyot yaklaşık 11 saat 58 dakika, yani yarım yıldız günüdür. 35 786 km ve 24 saat GEO yörüngesidir; yaklaşık 550 km ise LEO uyduları içindir.

**S2. Dört bilinmeyenli GNSS konum çözümünde neden en az dört uydu gerekir?**

- A) Üç uydu konumu, dördüncü uydu yalnızca hızı belirler
- B) Üç konum koordinatına ek olarak alıcı saatinin ortak sapması da bilinmediği için
- C) Dördüncü uydu iyonosfer gecikmesini ölçmek için zorunludur
- D) Üç uyduyla hiçbir zaman kesişim elde edilemez

- **Doğru cevap:** B) Üç konum koordinatına ek olarak alıcı saatinin ortak sapması da bilinmediği için
- **Açıklama:** Alıcı saatinin uydu saatlerine göre ortak sapması δt, mesafeye c·δt ekler. Bilinmeyenler x, y, z ve δt olmak üzere dört tanedir; bu yüzden doğrusal olmayan sistemde en az dört bağımsız sözde mesafe denklemi gerekir.

---

## Bölüm 07 · Farklı GNSS ve RTK

> **HASSAS GNSS** — DGPS’ten RTK’ya, PPP ve SBAS’tan çoklu takımyıldıza: metrelerden santimetreye, doğruluktan bütünlüğe.

**Süre:** 03:37 · **Sahne:** 4

### Sahne 07-1 · Diferansiyel GNSS: Ortak Hataları Çıkarmak (00:50)

`ch07-s1` · 97 kelime · audio/ch07-s1.mp3

Standart GNSS'in hatası çoğunlukla uydudan gelmeyen, atmosferden ve yörünge bilgisinden gelen ortak bir hatadır. Birkaç on kilometre ötedeki sabit bir referans istasyonu kendi konumunu tam olarak bildiği için uydulardan gelen mesafelerin fazlalığını hesaplayabilir. Bu düzeltmeler RTCM formatında radyo ya da internet üzerinden yakındaki alıcıya iletilir. Alıcının ölçtüğü koddan aynı düzeltme çıkarıldığında iyonosfer, troposfer ve saat hatalarının büyük kısmı sadeleşir. Kod tabanlı diferansiyel GNSS, yani DGPS, doğruluğu birkaç metreden yaklaşık yarım ile bir metreye indirir. Aynı fikir açık denizlerde yüzer şamandıralar ve havaalanlarında yerel düzeltme ağlarıyla da kullanılır. Ancak DGPS kod ölçümüyle sınırlı kaldığı için santimetre hassasiyetine ulaşamaz.

### Sahne 07-2 · RTK: Taşıyıcı Fazla Santimetreye İnmek (00:56)

`ch07-s2` · 119 kelime · audio/ch07-s2.mp3

Gerçek zamanlı kinematik, yani RTK, düzeltmeyi kodun değil taşıyıcı fazın üzerine kurar. Referans istasyonu ve gezici alıcı aynı uyduların taşıyıcı fazını ölçer; iki ölçüm arasındaki fark alındığında uydu saati ve çoğu atmosferik hata neredeyse tamamen silinir. Geriye dalga boyu 19 santimetre olan bir faz ve tam dalga sayısını gösteren tamsayı belirsizliği kalır. Bu belirsizlikler tamsayı en küçük kareler yöntemleriyle, örneğin LAMBDA algoritmasıyla aranır; tamsayılar doğru bulunduğunda çözüm sabit, yani fixed olur. Fixed RTK doğruluğu yaklaşık bir santimetre artı baz uzunluğunun milyonda biri kadardır; on kilometrelik bazda bu iki santimetreye karşılık gelir. Belirsizlikler henüz tamsayıya bağlanmadığında çözüm float kalır ve genellikle desimetre düzeyindedir. Baz uzadıkça iyonosfer farkı büyür, sabit çözüm için gereken süre uzar ve uydu sayısı kritik hâle gelir.

### Sahne 07-3 · PPP, SBAS ve Hassas Nokta Konumlama (00:58)

`ch07-s3` · 104 kelime · audio/ch07-s3.mp3

RTK yerel bir referans istasyonu gerektirirken PPP, yani hassas nokta konumlama, dünya çapında yayımlanan hassas uydu yörüngeleri ve saat düzeltmeleriyle tek alıcıdan konum çözer. Uluslararası GNSS Servisi'nin ürünleri uydu saatlerini nanosaniye altı doğrulukla verir; alıcı çift frekanslı ölçümlerle iyonosferi de yok ettiğinde birkaç santimetreye inebilir. Bedeli başlangıç yakınsama süresidir: klasik PPP'de tamsayı belirsizliklerinin oturması on ile otuz dakika sürebilir. PPP-RTK, bölgesel düzeltmelerle bu süreyi saniyelere indirmeyi amaçlar. SBAS ise daha mütevazı bir hedef taşır: jeostasyoner uydular üzerinden yayımlanan bütünlük ve iyonosfer düzeltmeleriyle GPS doğruluğunu bir ile üç metreye çıkarır. Avrupa'da EGNOS, Kuzey Amerika'da WAAS ve Hindistan'da GAGAN bu hizmeti verir; havacılıkta yaklaşma prosedürlerini destekler.

### Sahne 07-4 · Çoklu Takımyıldız, L5 ve Bütünlük (00:53)

`ch07-s4` · 113 kelime · audio/ch07-s4.mp3

Modern alıcılar artık tek bir takımyıldıza bağlı değildir. GPS, Galileo, GLONASS ve BeiDou'nun birlikte kullanılması gökyüzünde görülebilir uydu sayısını otuz kırkın üzerine çıkarır, iyi geometri olasılığını artırır ve kentsel kanyonlarda bile çözümü ayakta tutar. L5 gibi ikinci ve üçüncü sivil frekanslar iyonosferi doğrudan yok etmenin yanında daha yüksek güç ve daha geniş bant sağlar. Ancak askeri ve sivil altyapılar için asıl mesele yalnızca doğruluk değil, güvenilirliktir. Alıcı, sinyal bütünlüğünü izleyerek bozuk uyduları dışlar; gelişmiş alıcı otonom bütünlük izleme algoritmaları hata sınırlarını garanti eder. Karıştırma ve aldatma saldırılarına karşı çoklu frekans, çoklu takımyıldız, atalet navigasyonu ve açı anten dizileri birlikte kullanılır. Bu yüzden yeni nesil GNSS bir doğruluk yarışı olduğu kadar bir dayanıklılık mühendisliğidir.

### Bölüm Sonu Mini Testi

**S1. 10 km baz uzunluğunda fixed RTK’nın tipik doğruluğu yaklaşık nedir?**

- A) 2 cm
- B) 20 cm
- C) 2 m
- D) 20 m

- **Doğru cevap:** A) 2 cm
- **Açıklama:** Fixed RTK doğruluğu ≈ 1 cm + 1 ppm × baz uzunluğu. 10 km = 10 000 m için 1 ppm = 1 cm; toplam ≈ 2 cm olur.

**S2. DGPS ile RTK arasındaki temel fark nedir?**

- A) DGPS yalnızca taşıyıcı faz kullanır, RTK kod kullanır
- B) DGPS kod ölçümü ve ortak hata düzeltmeleriyle metre altına iner; RTK taşıyıcı faz ve tamsayı belirsizlik çözümüyle santimetreye ulaşır
- C) RTK uydu saati düzeltmesine ihtiyaç duymaz, DGPS duyar
- D) DGPS yalnızca denizde, RTK yalnızca havada kullanılır

- **Doğru cevap:** B) DGPS kod ölçümü ve ortak hata düzeltmeleriyle metre altına iner; RTK taşıyıcı faz ve tamsayı belirsizlik çözümüyle santimetreye ulaşır
- **Açıklama:** DGPS kod ölçümlerine referans istasyondan gelen düzeltmeleri uygular (yaklaşık 0,5–1 m). RTK ise taşıyıcı faz farklarını ve tamsayı belirsizlik çözümünü kullanarak santimetre düzeyine iner.

---

## Bölüm 08 · Olasılık ve Durum Kestirimi

> **OLASILIK ve KESTİRİM** — Gauss dağılımından Bayes kuralına, kovaryans elipslerinden MAP ve MMSE’ye: Kalman filtresinin olasılıksal ön hazırlığı.

**Süre:** 04:28 · **Sahne:** 5 · **Lab:** kalman1d

### Sahne 08-1 · Belirsizliği Sayıyla Konuşmak (00:53)

`ch08-s1` · 110 kelime · audio/ch08-s1.mp3

Navigasyon yalnızca tek bir doğru sayı üretmez; her kestirimin yanında ne kadar emin olduğunu da söyler. Rastgele bir büyüklük, olası değerlerin üzerinde bir olasılık dağılımıyla tanımlanır; en yaygın model ortalaması mu ve varyansı sigma kare olan Gauss çan eğrisidir. Bu eğrinin altındaki alanın yüzde 68'i ortalamanın bir standart sapma çevresinde, yüzde 95'i iki standart sapma çevresinde toplanır. İki boyutlu bir konumda belirsizlik bir elipsle gösterilir; elipsin yönü ve uzunluğu kovaryans matrisinin öz değerlerinden gelir. Dikkat edilmesi gereken ince nokta şudur: iki boyutlu bir sigma elipsi, olasılığın yalnızca yüzde 39'unu içerir; yüzde 95 güven elipsi için ölçek yaklaşık 2,45 olur. Kalman filtresi dediğimiz şey de aslında bu Gauss dağılımlarının dilbilgisiyle konuşur.

### Sahne 08-2 · Bayes: Kanıtla İnancı Güncellemek (00:52)

`ch08-s2` · 106 kelime · audio/ch08-s2.mp3

Bayes teoremi, bir ölçüm geldiğinde inancımızı nasıl güncelleyeceğimizi söyler. Ölçümden önceki bilgimize önsel, ölçümün bize ne kadar olası göründüğüne olabilirlik, ölçümden sonraki güncellenmiş inancımıza ise sonsal dağılım denir. Sonsal, önsel ile olabilirliğin çarpımıyla orantılıdır. Gauss dünyasında bu çarpımın sihirli bir yanı vardır: iki Gauss dağılımının çarpımı yine bir Gauss dağılımdır. Yeni ortalama, önsel ortalama ile ölçümün, belirsizliklerinin tersine göre ağırlıklandırılmış ortalamasıdır; daha kesin olan kaynağa daha çok güvenilir. Yeni varyans ise iki bilgi kaynağının birleşmesiyle her ikisinden de küçük olur. Kalman filtresinin düzeltme adımı, tam olarak bu Gauss çarpımının dinamik sistemler için yazılmış hâlidir. Bu yüzden Kalman'ı anlamak için önce iki çan eğrisinin çarpımını anlamak gerekir.

### Sahne 08-3 · Kovaryans, Korelasyon ve Elipsler (00:56)

`ch08-s3` · 116 kelime · audio/ch08-s3.mp3

İki boyutlu bir kestirimde belirsizlik yalnızca x ve y'nin ayrı ayrı varyanslarıyla tarif edilemez; aralarındaki korelasyon da önemlidir. Kovaryans matrisinin köşegeni varyansları, köşegen dışı elemanı ise iki eksenin birlikte nasıl değiştiğini taşır. Korelasyon katsayısı eksi bir ile artı bir arasındadır; sıfırdan farklı olduğunda güven elipsi eksenlere göre yatık durur. Matrisin öz vektörleri elipsin uzun ve kısa eksenlerinin yönünü, öz değerleri ise bu eksenlerdeki varyansları verir. Örneğin x ve y standart sapması on metre iken korelasyon 0,8 ise elips yaklaşık 45 derece eğik ve uzundur; korelasyon sıfırlanınca elips eksenlere paralel bir daireye döner. Ölçüm güncellemeleri genellikle elipsi küçültür, hareket tahmini ise onu büyütür ve döndürür. Bu geometriyi gözle görmek, Kalman filtresinin ne yaptığını anlamanın en kısa yoludur.

### Sahne 08-4 · MAP, MMSE ve En Küçük Kareler (00:56)

`ch08-s4` · 112 kelime · audio/ch08-s4.mp3

Bir kestirici seçmek, hangi hatayı nasıl cezalandıracağımıza karar vermektir. En küçük kareler, ölçüm uydurma hatasının kareler toplamını en aza indirir ve ölçümler Gauss gürültülü olduğunda en çok olabilirlik kestiricisiyle çakışır. En çok olabilirlik, verilen ölçüm altında en olası parametreyi arar; maksimum sonrasal olasılık, yani MAP ise önsel bilgiyi de hesaba katar. Minimum ortalama kare hata kestiricisi, sonsal dağılımın ortalamasını alır ve Gauss dağılımında MAP ile aynı sonucu verir. Doğrusal Gauss sistemlerinde bu dört yaklaşım tek bir ortak cevaba yakınsar: önsel ve ölçümün belirsizlikleriyle ağırlıklandırılmış ortalama. Kalman filtresi bu ortak cevabı her adımda yeniden hesaplar. Farklı yaklaşımlar, doğrusal olmayan veya Gauss olmayan problemlerde ayrışmaya başlar; o zaman hangi kaybı önemsediğinizi bilmek kritik olur.

### Sahne 08-5 · Dinamik Sistemler ve Durum Uzayı (00:51)

`ch08-s5` · 115 kelime · audio/ch08-s5.mp3

Gerçek navigasyon problemlerinde bilinmeyen büyüklük zamanla değişir; bu yüzden durum vektörünü bir geçiş modeliyle ilerletiriz. Durum denklemi, bir sonraki durumun mevcut durumun doğrusal bir dönüşümü artı kontrol girişi artı süreç gürültüsü olduğunu söyler. Ölçüm denklemi ise sensörün gördüğünün durumun bir izdüşümü artı ölçüm gürültüsü olduğunu tanımlar. Konum ve hızı içeren sabit hızlı bir modelde geçiş matrisi, konuma hız çarpı zaman adımını ekler; süreç gürültüsü Q ise modelin ihmal ettiği ivmelerin belirsizliğini taşır. Kovaryans da bu geçişle birlikte taşınır: P eksi eşittir F çarpı P çarpı F transpoze artı Q. Ölçüm gürültüsü R ise sensörün güvenilirliğini söyler. Kalman filtresinin bütün ayarı, bu iki gürültü matrisi Q ve R'nin gerçek dünyayı ne kadar iyi temsil ettiğine bağlıdır.

### Bölüm Sonu Mini Testi

**S1. İki boyutlu bir Gauss kovaryans elipsinde “1σ” (Mahalanobis yarıçapı 1) konturu konum olasılığının yaklaşık yüzde kaçını içerir?**

- A) %39,3
- B) %68,3
- C) %86,5
- D) %95,4

- **Doğru cevap:** A) %39,3
- **Açıklama:** 1B’de ±1σ %68,3 içerir; ama 2B’de exp(−r²/2) yoğunluğunun r≤1 bölgesindeki integrali 1 − e^(−1/2) ≈ %39,3’tür. %95 güven elipsi için ölçek √5,991 ≈ 2,447 olmalıdır.

**S2. Önsel N(0, 100 m²) ile ölçüm N(10 m, 4 m²) Gauss çarpımında sonsal ortalama ve varyans nedir?**

- A) Ortalama 5,00 m, varyans 50 m²
- B) Ortalama 9,62 m, varyans 3,85 m²
- C) Ortalama 10,00 m, varyans 4,00 m²
- D) Ortalama 0,00 m, varyans 100 m²

- **Doğru cevap:** B) Ortalama 9,62 m, varyans 3,85 m²
- **Açıklama:** K = 100/(100+4) = 0,9615; sonsal ortalama = 0 + 0,9615 × (10 − 0) = 9,615 m; sonsal varyans = (1 − K)·100 = 3,846 m². Bu, Kalman düzeltme adımının tek boyutlu hâlidir.

---

## Bölüm 09 · Kalman Filtresi

> **KALMAN FİLTRESİ** — Tahmin et, düzelt: iki Gauss’un çarpımından yenilik ve kazanca, Q/R ayarına kadar Kalman filtresinin bütün sezgisi.

**Süre:** 04:34 · **Sahne:** 5 · **Lab:** kalman1d

### Sahne 09-1 · Tahmin + Düzeltme Sezgisi (00:52)

`ch09-s1` · 115 kelime · audio/ch09-s1.mp3

Kalman filtresi sihirli bir formül değil, iki basit adımın döngüsüdür: tahmin et ve düzelt. Elinizde bir konum tahmini ve onun belirsizliğini gösteren bir Gauss çan eğrisi olduğunu düşünün. Önce hareket modeliyle bu tahmini ileri taşırsınız; belirsizlik biraz büyür. Sonra sensörden gelen ölçümü, kendi belirsizliğiyle birlikte ikinci bir çan eğrisi olarak çizersiniz. Kalman'ın yaptığı tek şey bu iki Gauss'u çarpmaktır: kesişen bölge, yani sonsal tahmin, her ikisinden de daha kesin ve ortalamaları arasında, daha güvenilir olana daha yakın bir yerde durur. Kazanç denilen sayı, tam olarak ölçüme ne kadar kayacağınızı söyler. Bir saat sallandığında veya bir uydu gürültülü geldiğinde bu ağırlık otomatik değişir. Rudolf Kalman'ın 1960'taki bu fikri, bugün navigasyondan finanstan robotiğe kadar her yerde çalışır.

### Sahne 09-2 · Tahmin Adımı: Belirsizliği Taşımak (00:54)

`ch09-s2` · 122 kelime · audio/ch09-s2.mp3

Tahmin adımı, elimizdeki bilgiyi geleceğe taşır. Durum vektörü geçiş modeliyle ilerletilir: konum, hız çarpı zaman adımı kadar artar; hız sabit kalır. Aynı geçiş kovaryans matrisine de uygulanır: P eksi eşittir F çarpı P çarpı F transpoze. Bu dönüşüm belirsizliği yalnızca taşımaz, aynı zamanda eğer ve gerer; örneğin hızdaki belirsizlik, zaman geçtikçe konumdaki belirsizliğe karışır ve elipsi hareket yönünde uzatır. Ardından modelin kusurlarını temsil eden süreç gürültüsü Q eklenir; bu yüzden tahmin belirsizliği her adımda biraz büyür. Bu büyüme bir hata değil, dürüstlüktür: sensör gelmeden önce zamanın belirsizliği artırdığını kabul ederiz. Eğer hareket modeli bir araç için sabit hız değil de ivme içeriyorsa F matrisi ve Q bu modele göre yazılır. Kalman filtresinin gücü, herhangi bir doğrusal modelle aynı iki denklemle çalışabilmesinden gelir.

### Sahne 09-3 · Düzeltme Adımı: Yenilik ve Kazanç (00:57)

`ch09-s3` · 127 kelime · audio/ch09-s3.mp3

Düzeltme adımı, tahminin ölçümle buluştuğu yerdir. Önce ölçüm tahmini hesaplanır: H çarpı x eksi. Sensörden gelen z ölçümünden bu tahmin çıkarılır; aradaki farka yenilik, yani innovation denir. Yenilik, ölçümün bize getirdiği yeni bilgidir. Yeniliğin beklenen belirsizliği S eşittir H çarpı P eksi çarpı H transpoze artı R; burada P eksi tahmin kovaryansı, R ise ölçüm gürültüsüdür. Kalman kazancı K eşittir P eksi çarpı H transpoze çarpı S'nin tersi, tahmin ile ölçüm arasındaki dengeyi kurar. Eğer ölçüm çok gürültülüyse S büyür, K küçülür ve tahmine sadık kalınır; tahmin belirsizliği büyükse veya ölçüm temizse K bire yaklaşır ve ölçüm daha çok dinlenir. Son adımda durum, K çarpı yenilik kadar düzeltilir ve kovaryans P eşittir I eksi K H çarpı P eksi ile güncellenir. Bu beş denklem, Kalman filtresinin tamamıdır.

### Sahne 09-4 · 1B Örnek: Sabit Konum Kestirimi (00:55)

`ch09-s4` · 116 kelime · audio/ch09-s4.mp3

Somut bir sayıyla görelim. Bir hedefin sabit olduğunu, önsel konum kestirimimizin sıfır metre ve standart sapmasının on metre olduğunu varsayalım; yani P yüz metrekaredir. Sensör on metre ölçüyor ve ölçümünün standart sapması iki metre, yani R dört metrekaredir. Yenilik on metre, yenilik varyansı S yüz dört olur. Kazanç yüz bölü yüz dört, yani yaklaşık 0,962 çıkar: ölçüm çok daha kesin olduğu için neredeyse tamamen ona güveniriz. Yeni konum 9,615 metre, yeni varyans 3,846 metrekare, yani yaklaşık 1,96 metrelik bir standart sapma olur. Dikkat edin, bu tek adımda belirsizlik beş kat azaldı. Bir sonraki ölçümde kazanç daha da küçülür ve kestirim ölçüm gürültüsünün izin verdiği sınıra oturur. Bu küçük örnek, Kalman filtresinin bütün sezgisini tek satırda gösterir.

### Sahne 09-5 · Q ve R Ayarı: Filtreye Güven (00:55)

`ch09-s5` · 116 kelime · audio/ch09-s5.mp3

Kalman filtresini iyi çalıştırmak, Q ve R matrislerini doğru seçmekle başlar. R, sensörün gerçek gürültüsüdür; veri sayfasından veya durgun ölçümlerden kestirilir. Q ise modelin ne kadar kusurlu olduğunu anlatır: gerçek sistem ivmeleniyorsa ama model sabit hız varsayıyorsa Q büyük tutulmalıdır. Q büyürse filtre ölçüme daha çok güvenir ve modele olan bağlılığı azalır; kazanç yükselir, takip hızlanır ama gürültü de içeri sızar. R'yi olduğundan küçük seçmek de kazancı yükseltir ve aynı sonucu doğurur; R'yi büyütmek filtrenin ölçümü daha az dinlemesine, yavaşlamasına ve gerçeği geride bırakmasına yol açar. İyi bir ayar, yenilik dizisinin istatistiklerini izlemekle bulunur: yenilikler ortalaması sıfır ve beklenen kovaryansı S kadar olmalıdır. Tutarlılık testleri, filtrenin ne kadar özgüvenli olduğunu değil, özgüveninin haklı olup olmadığını ölçer.

### Bölüm Sonu Mini Testi

**S1. 1B Kalman örneğinde önsel P = 100 m², ölçüm R = 4 m² ve z − x̂⁻ = 10 m ise Kalman kazancı K kaçtır?**

- A) 0,038
- B) 0,500
- C) 0,962
- D) 0,999

- **Doğru cevap:** C) 0,962
- **Açıklama:** S = P + R = 104 m²; K = P/S = 100/104 = 0,96154. Kazanç, ölçüme verilen ağırlıktır; ölçüm çok daha kesin olduğundan kazanca yakın bir değer çıkar.

**S2. Sabit hızlı bir modelde araç aniden manevra yapmaya başladığında filtre gerçeği geriden takip ediyorsa hangi ayar en uygundur?**

- A) Q süreç gürültüsünü artırmak (ölçüme daha çok güvenmek)
- B) R ölçüm gürültüsünü artırmak (ölçümü daha az dinlemek)
- C) Kazancı sıfıra zorlamak
- D) Ölçüm güncellemesini tamamen kapatmak

- **Doğru cevap:** A) Q süreç gürültüsünü artırmak (ölçüme daha çok güvenmek)
- **Açıklama:** Geride kalma (lag), modele aşırı güvenildiğini gösterir. Q büyütülünce tahmin kovaryansı ve kazanç artar, filtre ölçümleri daha hızlı takip eder. Bedeli daha gürültülü bir kestirimdir.

---

## Bölüm 10 · EKF, UKF ve Hata Durumlu Kalman

> **DOĞRUSAL OLMAYAN FİLTRELER** — Jacobian ile doğrusallaştırmadan sigma noktalarına, 2B EKF’den hata durumlu tutum kestirimine: doğrusal olmayan dünyada Kalman.

**Süre:** 03:38 · **Sahne:** 4 · **Lab:** ekf2d

### Sahne 10-1 · Doğrusal Olmayan Dünyada Kalman: EKF (00:58)

`ch10-s1` · 104 kelime · audio/ch10-s1.mp3

Gerçek sensörler çoğunlukla doğrusal değildir: uydudan gelen mesafe, karekök içinde konum farkları; manyetometre açısı ise yay tanjantı içerir. Kalman filtresi doğrusal Gauss sistemleri için türetilmiştir; doğrusal olmayan modeli doğrudan çalıştırmak dağılımı bozar. Genişletilmiş Kalman filtresi, yani EKF, basit ama etkili bir çözüm kullanır: elde edilen kestirim noktasında doğrusal olmayan fonksiyonu birinci dereceden Taylor açılımıyla yakınlar. Durum geçiş fonksiyonunun Jacobian matrisi F, ölçüm fonksiyonunun Jacobian matrisi H, doğrusallaştırılmış sistemin matrisleri olur. Böylece aynı tahmin ve düzeltme denklemleri kullanılabilir; tek fark, her adımda matrislerin çalışma noktasında yeniden hesaplanmasıdır. EKF günlük hayatta en yaygın kullanılan filtre olmuştur; ancak doğrusallaştırma hataları büyük belirsizliklerde veya güçlü eğriliklerde kestirimi yanıltabilir.

### Sahne 10-2 · EKF Örneği: 2B Hareket ve GNSS (00:52)

`ch10-s2` · 108 kelime · audio/ch10-s2.mp3

İki boyutlu bir hareketi dört durumla modelleyelim: kuzey ve doğu konumu, kuzey ve doğu hızı. Sabit hızlı modelde geçiş matrisi, konuma hız çarpı zaman adımını ekler; süreç gürültüsü küçük bir ivme gürültüsüdür. GNSS yalnızca konumu ölçer, yani ölçüm matrisi H, konum satırlarını seçer. Her saniye tahmin adımında kovaryans elipsi hız yönünde sürüklenir ve biraz büyür; GNSS ölçümü geldiğinde yenilik vektörü elipsin merkezini ölçüme doğru çeker ve elipsi küçültür. Kazanç matrisi dört çarpı iki boyutludur çünkü hız, konum ölçümünden dolaylı olarak etkilenir. GNSS kesildiğinde tahmin adımı tek başına çalışır; elips hızla büyür ve konum belirsizliği artar. Bu sahne ve laboratuvar, matris işlemlerinin adım adım canlı olarak nasıl değiştiğini gösterecek.

### Sahne 10-3 · UKF: Sigma Noktalarıyla Doğrusallaştırma (00:52)

`ch10-s3` · 103 kelime · audio/ch10-s3.mp3

EKF'nin Jacobian türetme zorluğu ve büyük belirsizliklerde yanlış doğrusallaştırma sorunu, bazı problemlerde can sıkıcı olur. Unscented Kalman filtresi, yani UKF, dağılımı noktalarla temsil etme fikrine dayanır: n boyutlu bir Gauss için ortalamadan simetrik olarak yerleştirilmiş iki n artı bir adet sigma noktası seçilir ve ağırlıkları dağılımın ortalama ve kovaryansını birebir koruyacak biçimde belirlenir. Bu noktalar doğrusal olmayan fonksiyondan geçirilir, ardından dönüşmüş noktaların ağırlıklı ortalaması ve kovaryansı hesaplanır. Böylece türev almadan dağılımın şekli ve eğriliği yakalanır; doğrusal olmayan geçişlerde EKF'ten daha doğru sonuç verir. Bedeli daha fazla fonksiyon değerlendirmesidir, ama boyutlar mütevazıysa maliyet rahatlıkla göze alınır. UKF ayrıca kare kök formuyla sayısal kararlılığı artırılabilir.

### Sahne 10-4 · Hata Durumlu Kalman ve Tutum (00:56)

`ch10-s4` · 120 kelime · audio/ch10-s4.mp3

Yönelim gibi doğrusal olmayan uzaylarda doğrudan Kalman uygulamak zordur; çünkü üç açıyla temsil edilen bir yönelimde tekillik ve kısıtlar vardır. Hata durumlu Kalman filtresi, problemi ikiye ayırır: nominal bir durum vektörü, örneğin konum, hız, kuaterniyon tutum ve biaslar doğrusal olmayan denklemlerle ilerletilir; küçük hata terimleri ise doğrusal bir Kalman filtresiyle kestirilir. Tutum hatası üç boyutlu bir dönme vektörüyle temsil edilir ve kuaterniyona çarpımsal olarak uygulanır. Ölçüm güncellemesinden sonra hata kestirimi nominal duruma eklenir, yani enjekte edilir ve hata durumu sıfırlanır. Tipik bir ataletsel sistemde on beş boyutlu hata durumu bulunur: üç konum, üç hız, üç tutum, üç ivmeölçer biası ve üç jiroskop biası. Bu yapı, doğrusal Kalman denklemlerinin gücünü doğrusal olmayan yönelim geometrisiyle buluşturur ve modern INS yazılımlarının temelini oluşturur.

### Bölüm Sonu Mini Testi

**S1. EKF’de F ve H matrisleri neyi temsil eder?**

- A) Sabit gürültü matrislerini
- B) Doğrusal olmayan durum geçişi ve ölçüm fonksiyonlarının çalışma noktasındaki Jacobian (türev) matrislerini
- C) Yalnızca ölçüm gürültüsü R’yi
- D) Başlangıç kovaryansını

- **Doğru cevap:** B) Doğrusal olmayan durum geçişi ve ölçüm fonksiyonlarının çalışma noktasındaki Jacobian (türev) matrislerini
- **Açıklama:** EKF, f ve h fonksiyonlarını mevcut kestirim çevresinde birinci dereceden Taylor ile açar; F = ∂f/∂x ve H = ∂h/∂x Jacobian’ları tahmin ve düzeltme denklemlerinde doğrusal sistem matrisleri gibi kullanılır.

**S2. UKF’nin EKF’ye göre temel avantajı nedir?**

- A) Hiç ölçüm güncellemesi yapmaz
- B) Doğrusal olmayan fonksiyonu sigma noktalarıyla değerlendirip dağılımın ortalama ve kovaryansını yayılım yoluyla kestirir; Jacobian türetmek gerekmez ve yüksek mertebeli doğruluğu daha iyidir
- C) Yalnızca doğrusal sistemlerde çalışır
- D) Kovaryans matrisini hiç taşımaz

- **Doğru cevap:** B) Doğrusal olmayan fonksiyonu sigma noktalarıyla değerlendirip dağılımın ortalama ve kovaryansını yayılım yoluyla kestirir; Jacobian türetmek gerekmez ve yüksek mertebeli doğruluğu daha iyidir
- **Açıklama:** UKF 2n+1 sigma noktasını doğrusal olmayan fonksiyondan geçirir ve ağırlıklı istatistiklerini alır. Türev gerektirmez ve EKF’nin birinci derece doğrusallaştırmasına kıyasla eğrilikleri daha iyi yakalar.

---

## Bölüm 11 · Füzyon: INS/GNSS/Baro/Manyetik

> **SENSÖR FÜZYONU** — Gevşek ve sıkı bağlı füzyondan ZUPT ve barometreye, faktör grafiği ve görsel atalet odometrisine: çoklu sensör sentezi.

**Süre:** 03:31 · **Sahne:** 4

### Sahne 11-1 · Gevşek Bağlı Füzyon: En Sağlam İkili (00:50)

`ch11-s1` · 100 kelime · audio/ch11-s1.mp3

Ataletsel navigasyon ve GNSS birbirini mükemmel tamamlar. Ataletsel sistem saniyede yüzlerce kez, yüksek frekanslı ve gürültüsüz kısa vadeli hareket bilgisi verir; ama zamanla sürüklenir. GNSS ise saniyede bir ile on kez güncellenir, mutlaktır ve hata biriktirmez; ama gürültülü, yavaş ve sinyal kesintilerine açıktır. Gevşek bağlı füzyonda GNSS alıcısı kendi konum ve hız çözümünü üretir, bu çözüm Kalman filtresine ölçüm olarak verilir. Filtre her atalet adımında tahmini ilerletir, GNSS geldiğinde düzeltir. Kovaryans eğrisi testere dişi gibi görünür: ölçümler arasında büyür, düzeltmede küçülür. Gevşek bağlama kurulumu kolaydır ve modülerdir; ancak alıcı en az dört uyduyla kendi çözümünü üretemezse füzyona hiçbir ölçüm veremez.

### Sahne 11-2 · Sıkı Bağlı ve Derin Füzyon (00:54)

`ch11-s2` · 106 kelime · audio/ch11-s2.mp3

Sıkı bağlı füzyonda GNSS alıcısının son konum çözümü beklenmez; uydulardan gelen ham sözde mesafeler ve Doppler ölçümleri doğrudan Kalman filtresinin ölçüm modeline girer. Böylece yalnızca üç uydu göründüğünde bile, ataletsel kestirimin yardımıyla saat sapması ve konum birlikte çözülebilir; kentsel kanyonlarda, ağaç altında veya takip sırasında filtre çalışmaya devam eder. Ayrıca uydu bazında ölçüm kalitesi, yükseklik açısı ve sinyal-gürültü oranı kullanılarak gürültülü veya yansımalı ölçümler aşağı ağırlıklandırılabilir. Sıkı bağlamanın durumu daha karmaşıktır ve alıcı ile filtre arasındaki zaman senkronizasyonu titizlik ister. Derin bağlama ise GNSS sinyalinin kendi takip döngülerine atalet bilgisi enjekte eder; zayıf sinyallerde ve karıştırma altında bile taşıyıcı takibini koruyarak daha da yüksek dayanıklılık sağlar.

### Sahne 11-3 · Barometre, Manyetometre ve ZUPT (00:52)

`ch11-s3` · 107 kelime · audio/ch11-s3.mp3

Her yardımcı sensör GNSS'in yerini doldurmaz ama belirli bir eksiğini kapatır. Barometre basınçla yükseklik arasındaki ilişkiyi kullanarak düşey konumda metre altı kısa vadeli bilgi verir; hava değişince saatler içinde onlarca metre kaydığı için mutlak referans olarak GNSS'e ihtiyaç duyar. Manyetometre baş açısını sıfır hızda bile sınırlar; ama demir aksam ve manyetik bozulmalar dikkatle kalibre edilmelidir. Yaya navigasyonunda kullanılan sıfır hız güncellemesi ise çok etkilidir: ayak yere bastığı anda hızın sıfır olduğu bilinir ve bu sanal ölçüm hız hatalarını ve biasları sıfıra çeker. Adım algılama ve yön entegrasyonuyla birlikte ZUPT, GNSS'siz kapalı alanlarda bile onlarca metre düzeyinde yaya konumu sağlar. Bu yardımcılar, filtrenin gözlemlenebilirliğini artırır ve sürüklenmeyi dengeler.

### Sahne 11-4 · Faktör Grafikleri ve Modern Haritalama (00:55)

`ch11-s4` · 114 kelime · audio/ch11-s4.mp3

Klasik Kalman filtresi problemi ileri doğru, tek bir geçmişle çözer; geçmiş bir hata sonradan fark edildiğinde onu geriye dönük düzeltmek kolay değildir. Faktör grafiği yaklaşımı ise bütün zaman adımlarını düğüm, sensör ölçümlerini ve hareket kısıtlarını kenar olarak gören bir grafik kurar. IMU ön entegrasyonu, iki düğüm arasındaki yüzlerce ölçümü tek bir göreli hareket kısıtına indirger. GNSS, harita, döngü kapama ve görsel eşleştirme gibi ölçümler grafiğe faktör olarak eklenir; amaç bütün düğümlerin tutarlılığını bozan hata karelerinin toplamını en aza indirmektir. Bu en iyileme Gauss-Newton veya Levenberg-Marquardt ile çözülür. Görsel atalet ve LiDAR atalet odometrisi, döngü kapamayla biriken sürüklenmeyi geriye dönük sıfırlar. Modern İHA, otonom araç ve haritalama sistemleri bu yüzden filtrelerden grafik tabanlı düzleştiricilere geçmektedir.

### Bölüm Sonu Mini Testi

**S1. Gevşek bağlı INS/GNSS füzyonunun sıkı bağlıya göre en önemli sınırı nedir?**

- A) INS’yi hiç kullanamaz
- B) GNSS alıcısı kendi başına geçerli bir konum çözümü üretemezse (örneğin 4’ten az uydu) filtreye GNSS ölçümü veremez
- C) Yalnızca tek frekanslı GPS ile çalışır
- D) Kovaryans matrisi taşıyamaz

- **Doğru cevap:** B) GNSS alıcısı kendi başına geçerli bir konum çözümü üretemezse (örneğin 4’ten az uydu) filtreye GNSS ölçümü veremez
- **Açıklama:** Gevşek bağlamada GNSS alıcısının ürettiği konum/hız çözümü ölçüm olarak kullanılır. Sıkı bağlamada ise ham sözde mesafe ve Doppler ölçümleri doğrudan filtreye girer; 3 uyduyla bile INS desteğiyle çözüm sürdürülebilir.

**S2. ZUPT (sıfır hız güncellemesi) hangi durumda uygulanır ve ne sağlar?**

- A) Araç en yüksek hızdayken hızı sabitler
- B) Yaya ayağı yere bastığında hızın sıfır olduğu sanal ölçüm olarak verilir; hız ve bias hatalarını sınırlar
- C) Uydu sinyali kaybolduğunda konumu doğrudan uydudan alır
- D) Barometre basıncını kalibre eder

- **Doğru cevap:** B) Yaya ayağı yere bastığında hızın sıfır olduğu sanal ölçüm olarak verilir; hız ve bias hatalarını sınırlar
- **Açıklama:** ZUPT, duruş fazında gerçek hızın sıfır olduğunu bir ölçüm gibi kullanır (z = 0, v = 0). Bu, hız hatasını ve dolaylı olarak ivmeölçer biasını düzeltir; yaya atalet navigasyonunda sürüklenmeyi büyük ölçüde kontrol altına alır.

---

## Bölüm 12 · Navigasyon Uygulamaları

> **UYGULAMALAR ve SENTEZ** — İHA’lardan otonom araçlara, gemi ve denizaltılardan füzeler ve uzay araçlarına: pusuladan Kalman’a zincirin sahada karşılığı.

**Süre:** 03:31 · **Sahne:** 4

### Sahne 12-1 · İHA, Sürü ve Otonom Araç (00:55)

`ch12-s1` · 111 kelime · audio/ch12-s1.mp3

Bir dört rotorlu İHA havada asılı kalabilmek için saniyede yüzlerce kez tutum ve konum kestirmek zorundadır. Gövdedeki IMU titreşim ve pervane gürültüsü altında çalışır; GNSS açık havada konum verir, barometre yüksekliği dengeler, manyetometre baş açısını destekler, optik akış düşük irtifada hızı ölçer. Kamera tabanlı görsel atalet odometrisi GNSS olmadan da kapalı alanda konum verebilir. Sürü hâlinde uçan İHA'lar konumlarını birbirleriyle paylaşarak göreli geometriyi güçlendirir; her biri mutlak uydudan yoksun kalsa bile sürü içinde konumunu koruyabilir. Otonom araçlarda ise katman daha da kalındır: çift frekanslı RTK GNSS, yüksek kaliteli IMU, LiDAR, kamera ve yüksek çözünürlüklü harita birlikte çalışır. Amaç yalnızca konumu bilmek değil, bunu her hava koşulunda ve arıza durumunda güvenle bilmektir.

### Sahne 12-2 · Gemi, Denizaltı ve Kutup Navigasyonu (00:54)

`ch12-s2` · 108 kelime · audio/ch12-s2.mp3

Denizde navigasyon yüzyıllar boyunca kerteriz, rota ve seyir defteriyle yapıldı; bugün köprüüstünde jiroskop pusulası, ataletsel sistem ve GNSS birlikte çalışır. Gemi yavaş döner, ama uzun süreler boyunca sabit bir rotada kalır; bu yüzden jiroskop pusulasının sürüklenmesi ve zamanla kuzey hatası özenle izlenir. Denizaltılar su altındayken GNSS sinyali alamaz; yüzeye yakın hâlde uyduyla konumlarını düzeltir, sonra saatlerce süren dalışlarda yalnızca ataletsel sistem, seyir hesabı ve gerekirse yıldız ya da deniz tabanı haritasıyla hareket eder. Kutuplara yaklaşıldığında boylam çizgileri kutuplarda birleşir, pusula hatları anlamını yitirir ve hakiki kuzey tanımsızlaşır; bu nedenle kutup bölgelerinde grid yönü veya ataletsel çerçeve kullanılır. Her deniz ortamı, sensörlerin hangi hata kaynağına karşı duyarlı olduğunu öğretir.

### Sahne 12-3 · Füzeler, Uçaklar ve Uzay Araçları (00:54)

`ch12-s3` · 99 kelime · audio/ch12-s3.mp3

Ataletsel navigasyonun en zorlu sınavı, dışarıdan hiçbir düzeltme sinyali almayan araçlardır. Balistik füzelerde güdüm, fırlatmadan itki kesilene kadar atalet ölçümleriyle hız ve konum kestirir; GNSS'e ihtiyaç duymaz ve karıştırılabilir bir sinyale güvenmez. Uçaklarda ataletsel referans sistemi, GNSS, barometrik irtifa ve yer istasyonları birlikte kullanılır; performansa dayalı navigasyon, belirli bir hava sahasında konum belirsizliğinin sınırlarını garanti eder. Uzay araçlarında ise ataletsel ünite, yıldız izleyiciler ve Dünya istasyonlarından gelen radyo ölçümleri birleşir. Apollo'nun yönlendirme bilgisayarı, sınırlı bellekle bu görevleri yerine getirmek için özel bir mimariyle tasarlandı. Ortak ders şudur: güvenilir navigasyon, tek bir sensöre değil, birbirini denetleyen farklı fiziksel ölçümlere dayanır.

### Sahne 12-4 · Pusuladan Kalman'a: Sentez ve Gelecek (00:48)

`ch12-s4` · 92 kelime · audio/ch12-s4.mp3

Başladığımız soruya dönelim: nerede olduğumuzu nasıl biliyoruz? Cevap, tek bir sensörde değil, belirsizliği dürüstçe taşıyan bir zincirde saklı. Koordinat çerçeveleri ölçümleri ortak bir dile çevirir; manyetometre yönü, ivmeölçer özgül kuvveti, jiroskop açısal hızı verir; kalibrasyon sistematik hataları temizler; GNSS mutlak konumu sınırlar; Kalman filtresi ve türevleri bu gürültülü parçaları olasılıksal bir sentezde birleştirir. Gelecekte soğuk atom interferometreli kuantum sensörleri, çip ölçeğinde atom saatleri, LEO takımyıldızlarıyla güçlenen PNT ve öğrenmeye dayalı modeller bu zinciri daha hassas ve daha dayanıklı kılacak. Ama temel sezgi aynı kalacak: ölç, güvenme, belirsizliği hesapla ve kanıtla inancını güncelle.

### Bölüm Sonu Mini Testi

**S1. Denizaltılar su altında uzun süre dalışta kaldığında hangi navigasyon yaklaşımı tipiktir?**

- A) Sürekli GNSS ile konum ölçmek
- B) Ataletsel navigasyonu seyir hesabı ve gerektiğinde yıldız, akustik veya deniz tabanı haritası gibi yardımcılarla desteklemek
- C) Yalnızca manyetik pusula kullanmak
- D) Barometreyle yatay konum bulmak

- **Doğru cevap:** B) Ataletsel navigasyonu seyir hesabı ve gerektiğinde yıldız, akustik veya deniz tabanı haritası gibi yardımcılarla desteklemek
- **Açıklama:** Su altında GNSS sinyali alınamaz. Denizaltılar yüzeyde GNSS ile hizalanır; dalışta INS/ölü hesap kullanır, yıldız gözlemi, akustik yer belirleme veya deniz tabanı haritasıyla zaman zaman sürüklenmeyi sınırlar.

**S2. Otonom araçlarda GNSS kesildiğinde konum kestirimini sürdürmek için en yaygın yaklaşım hangisidir?**

- A) Direksiyonu kilitleyip durmak
- B) IMU ile LiDAR/kamera tabanlı odometriyi ve önceden yüklenmiş yüksek çözünürlüklü haritayı birleştirmek
- C) Yalnızca manyetometre açısını entegre etmek
- D) Tek frekanslı kod GPS ölçümüne geçmek

- **Doğru cevap:** B) IMU ile LiDAR/kamera tabanlı odometriyi ve önceden yüklenmiş yüksek çözünürlüklü haritayı birleştirmek
- **Açıklama:** Otonom araçlar GNSS olmadığında IMU, LiDAR ve kamera tabanlı odometri ile harita eşleştirmeyi birleştirir; döngü kapama ve çevresel özellikler sürüklenmeyi sınırlar. Yalnızca manyetometre entegrasyonu saniyeler içinde güvenilmez hâle gelir.

---

## Mini Test Soruları (26)

Her bölümün sonunda 2 soru, 4 seçenek ve açıklamalı çözüm vardır. Bölüm sonu testleri yukarıdaki bölümlerin altında tam hâliyle verilmiştir; skorlama ve ilerleme tarayıcıda `localStorage` (`gorsel-dersler-navigasyon-v1`) ile saklanır.

| Bölüm | Soru | Doğru |
|---|---|---|
| 00 | S1: Bir navigasyon filtresinin kestirdiği tipik durum vektörü aşağıdakilerden hangisini içerir? | B |
| 00 | S2: NED çerçevesinin eksenleri hangi sırayla tanımlanır? | B |
| 01 | S1: WGS-84 elipsoidinde yarı büyük eksen ve basıklık değerleri hangi seçenekte doğru verilmiştir? | A |
| 01 | S2: NED hız bileşenleri v_N = 30 m/s ve v_E = 30 m/s ise rota açısı yaklaşık kaç derecedir? | B |
| 02 | S1: Yatay bileşeni H = B·cos I olduğuna göre manyetik eğim I arttıkça yön ölçümü nasıl etkilenir? | B |
| 02 | S2: Hard iron bozulması manyetometre ölçümünü nasıl etkiler? | A |
| 03 | S1: Durgun hâldeki bir ivmeölçer neden sıfır yerine yaklaşık 1 g okur? | B |
| 03 | S2: 10 °/h sabit jiroskop biası ile entegrasyonda açı hatası ne kadar sürede 1°’ye ulaşır? | A |
| 04 | S1: Yüzde 0,1 ölçek faktörü hatası olan bir jiroskop 200 °/s dönüşte ne kadar hız hatası üretir? | B |
| 04 | S2: ARW = 0,5 °/√h olan bir jiroskopta entegre açının 1σ belirsizliği 4 saat sonra kaç derecedir? | B |
| 05 | S1: Tamamlayıcı filtrede α = 0,98 ve Δt = 0,01 s ise zaman sabiti τ yaklaşık kaç saniyedir? | B |
| 05 | S2: Gimbal lock (çerçeve kilitlenmesi) hangi durumda ortaya çıkar? | A |
| 06 | S1: GPS uydularının Dünya yüzeyinden yaklaşık yüksekliği ve yörünge periyodu hangi seçenekte doğrudur? | B |
| 06 | S2: Dört bilinmeyenli GNSS konum çözümünde neden en az dört uydu gerekir? | B |
| 07 | S1: 10 km baz uzunluğunda fixed RTK’nın tipik doğruluğu yaklaşık nedir? | A |
| 07 | S2: DGPS ile RTK arasındaki temel fark nedir? | B |
| 08 | S1: İki boyutlu bir Gauss kovaryans elipsinde “1σ” (Mahalanobis yarıçapı 1) konturu konum olasılığının yaklaşık yüzde kaçını içerir? | A |
| 08 | S2: Önsel N(0, 100 m²) ile ölçüm N(10 m, 4 m²) Gauss çarpımında sonsal ortalama ve varyans nedir? | B |
| 09 | S1: 1B Kalman örneğinde önsel P = 100 m², ölçüm R = 4 m² ve z − x̂⁻ = 10 m ise Kalman kazancı K kaçtır? | C |
| 09 | S2: Sabit hızlı bir modelde araç aniden manevra yapmaya başladığında filtre gerçeği geriden takip ediyorsa hangi ayar en uygundur? | A |
| 10 | S1: EKF’de F ve H matrisleri neyi temsil eder? | B |
| 10 | S2: UKF’nin EKF’ye göre temel avantajı nedir? | B |
| 11 | S1: Gevşek bağlı INS/GNSS füzyonunun sıkı bağlıya göre en önemli sınırı nedir? | B |
| 11 | S2: ZUPT (sıfır hız güncellemesi) hangi durumda uygulanır ve ne sağlar? | B |
| 12 | S1: Denizaltılar su altında uzun süre dalışta kaldığında hangi navigasyon yaklaşımı tipiktir? | B |
| 12 | S2: Otonom araçlarda GNSS kesildiğinde konum kestirimini sürdürmek için en yaygın yaklaşım hangisidir? | B |

---

_Toplam anlatım: 5689 kelime · 54 sahne · 45:39._
