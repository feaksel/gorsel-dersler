# SIFIRDAN GIGABIT'E — Tam Anlatı Metni

> Seslendirme: `erkamk/yazgi-tts-1` (`male-01`, yerel nöral Türkçe erkek ses, yayın mastering'i -16 LUFS) · 13 bölüm · 60 sahne · toplam 48:14 dk
> Bu dosya uygulamadaki anlatı metinlerinin birebir dökümüdür; altyazılar bu metinlerden kelime zamanlamalı olarak üretilir.

---

## Bölüm 00 — Bir Tıkın Anatomisi

*AÇILIŞ · Parmağınız ekrana değdiğinde, iki asırlık bir bilim ve mühendislik zinciri harekete geçer.*

**3 sahne · 1:50**

### 00.1 Yolculuk Başlıyor (0:33)

Bir tık. Parmağınız telefon ekranına değdiğinde, çektiğiniz fotoğraf binlerce parçaya bölünür, radyo dalgalarına biner, bir baz istasyonundan fiber optik kabloya atlar, belki okyanusları aşar, bir veri merkezinde işlenir ve arkadaşınızın ekranında yeniden ışığa döner. Bütün bu yolculuk, göz açıp kapayıncaya kadar, çoğu zaman yüz milisaniyeden bile kısa sürede tamamlanır. Peki bu nasıl mümkün oluyor? Bu hikâye elektrikle başlar, ışıkla devam eder ve saniyede terabitlere uzanır.

### 00.2 Görünmeyen Katmanlar (0:37)

Aslında aynı anda pek çok katman birlikte çalışır. En altta bakır teller, cam lifler ve radyo dalgaları vardır. Onların üzerinde bitleri sembollere çeviren modülasyon, hataları düzelten kodlar, paketleri hedefe taşıyan protokoller ve en üstte uygulamamız yer alır. Her katman kendi işini yapar, altındakinin ayrıntısını bizden saklar. Bir mühendis için bu yığını görmek, kara kutuyu şeffaf bir laboratuvara çevirmektir. Şimdi zamanı geri sarıyoruz: önce elektriğin ve dalgaların dilini öğrenecek, sonra telgraftan bugünün veri merkezlerine ineceğiz.

### 00.3 İki Asırlık Zincir (0:40)

Bin sekiz yüz otuz yedide bir telgraf anahtarı ilk elektriksel mesajları taşıdı. Bin sekiz yüz yetmiş altıda telefon sesi kabloya bindirdi. Yirminci yüzyılın başında radyo dalgaları okyanusları aştı. Bin dokuz yüz kırk sekizde Shannon, bilginin evrensel sınırlarını yazdı. Ardından paket ağları, fiber optik, hücresel sistemler, internet, Wi-Fi, dört buçuk ve beşinci nesil mobil şebekeler geldi. Bugün tek bir fiber çifti saniyede onlarca terabit taşıyabiliyor. Her sıçrama, bir öncekinin üzerine tuğla koydu. Bu yolculukta tek bir soru bize eşlik edecek: bilgiyi bozmadan, en hızlı ve en verimli biçimde nasıl taşırız?

### Mini Test — Bölüm 00

**S1. Bir fotoğrafı paylaşırken verinin izlediği yol için hangisi tipik olarak doğrudur?**
- A) Veri yalnızca tek bir kabloda hiç değişmeden ilerler.
- B) Veri radyo, bakır, fiber ve veri merkezi gibi farklı ortamlardan geçer; her katman kendi başlığını ekler.
- C) Fotoğraf önce ses sinyaline çevrilir, sonra ışıkla gönderilir.
- D) Uçtan uca tek bir devre ayrılır ve başka kimse o yolu kullanamaz.

*Doğru: B — Modern internet paket anahtarlamalıdır: veri paketlere bölünür, farklı fiziksel ortamlardan geçebilir ve her katman kendi görevini yerine getirir.*

**S2. “Katmanlama” (layering) ağ mühendisliğinde neden bu kadar önemlidir?**
- A) Her katmanın diğer katmanların iç ayrıntılarını bilmesini zorunlu kılar.
- B) Bant genişliğini otomatik olarak iki katına çıkarır.
- C) Bir katmandaki tasarım değişikliğinin diğer katmanları bozmadan yapılmasına ve karmaşıklığın yönetilmesine olanak tanır.
- D) Gürültüyü fiziksel olarak yok eder.

*Doğru: C — Her katman üstteki katmana bir servis sunar, alttaki katmanın ayrıntılarını saklar. Bu soyutlama sayesinde örneğin Ethernet’ten Wi-Fi’a geçerken IP ve TCP değişmeden çalışabilir.*

## Bölüm 01 — Sinyalin Grameri

*SİNYALİN GRAMERİ · Bilgiyi taşıyan dalgayı tarif etmenin, parçalarına ayırmanın ve gürültüden ayırmanın dili.*

**4 sahne · 2:46**

### 01.1 Dalganın Anatomisi (0:41)

Her şey tek bir sinüsle başlar. Bir çember üzerinde sabit hızla dönen bir ok düşünün; bu okun gölgesi, zamanda ilerledikçe kusursuz bir dalga çizer. Okun uzunluğu genliği, yani sinyalin gücünü belirler. Saniyedeki dönüş sayısı frekanstır; bir tam turun süresi ise periyot. Başlangıçtaki açı fazdır ve iki dalganın aynı anda nerede olduğunu söyler. Elektrik mühendisleri bu dönen oka fazör der ve karmaşık devreleri onunla hesaplar. Bir sinüzoidin genliğini, frekansını ve fazını biliyorsanız, o sinyal hakkında bilinecek her şeyi biliyorsunuz demektir. Şimdi bu basit tuğlayla çok daha karmaşık sinyaller inşa edeceğiz.

### 01.2 Fourier'in Sihirli Prizması (0:39)

Bin sekiz yüz yirmi ikide Joseph Fourier, devrim niteliğinde bir fikir ortaya attı: Kare dalga gibi köşeli bir sinyal bile aslında basit sinüslerin toplamından inşa edilebilir. Temel frekansa üçüncü, beşinci, yedinci harmonikleri ekledikçe kenarlar dikleşir. Kenarlardaki inatçı yüzde dokuzluk taşma ise Gibbs olayı olarak bilinir. Bir prizma nasıl beyaz ışığı renklere ayırırsa, Fourier dönüşümü de karmaşık bir sinyali frekans bileşenlerine ayırır. Artık sinyale zaman ekseninde değil, frekans ekseninde de bakabiliriz. Bu ikili bakış, modülasyondan bant genişliğine, gürültüden kanal kapasitesine kadar bütün haberleşmenin ortak dili olacak.

### 01.3 Bant Genişliği: Hızın Faturası (0:42)

Zamanda kısa bir darbe, frekansta geniş bir iz bırakır. Darbeyi daralttıkça spektrumu yayılır; bu bir kusur değil, doğanın kuralıdır. İkisinin çarpımı yaklaşık sabit kalır. Saniyede daha çok bit göndermek istiyorsak sembolleri kısaltmak zorundayız; kısa semboller ise daha geniş bir bant genişliği ister. İşte bu yüzden bant genişliği, haberleşmenin en kıt ve en pahalı kaynaklarından biridir. Bir kanalın yalnızca belirli bir frekans aralığından geçmesine izin verirseniz, hızlı darbelerin köşeleri yuvarlanır ve komşu semboller birbirine karışmaya başlar. Bölümün sonunda bu fikri, kanalın taşıyabileceği azami hızı veren Shannon formülünde yeniden göreceğiz.

### 01.4 Desibel, Gürültü ve Filtreler (0:44)

Gerçek alıcılar sıcaklığın yarattığı bir gürültü denizinde yüzer. Oda sıcaklığında bu deniz, her hertz için yaklaşık eksi yüz yetmiş dört dBm'dir. Bant genişliğini on kat artırırsanız gürültü tabanı on desibel yükselir. Mühendisler bu yüzden güçleri desibel ölçeğinde konuşur: çarpımlar toplama, üstel oranlar yönetilebilir sayılara dönüşür. Sinyalin gürültü denizinin ne kadar üstünde kaldığına sinyal-gürültü oranı, kısaca SNR diyoruz. Peki sinyali gürültüden nasıl ayırırız? Doğrusal sistemler, dürtü yanıtıyla tanımlanır; çıkış girişin bu yanıtla konvolüsyonudur. Frekans uzayında ise konvolüsyon sihirli biçimde çarpıma dönüşür: filtre, sinyalin spektrumunu şekillendirir.

### Mini Test — Bölüm 01

**S1. Frekansı 100 Hz olan bir sinüsün periyodu ve açısal frekansı nedir?**
- A) 10 ms ve 100 rad/s
- B) 10 ms ve 200π ≈ 628 rad/s
- C) 100 ms ve 100π rad/s
- D) 1 ms ve 628 rad/s

*Doğru: B — T = 1/f = 1/100 = 0,01 s = 10 ms; ω = 2πf = 200π ≈ 628 rad/s.*

**S2. Bir alıcının bant genişliği 10 katına çıkarılır, diğer her şey sabit kalırsa termal gürültü tabanı ve SNR nasıl değişir?**
- A) Gürültü tabanı 10 dB artar, SNR yaklaşık 10 dB azalır.
- B) Gürültü tabanı değişmez, SNR 10 dB artar.
- C) Gürültü tabanı 3 dB artar, SNR değişmez.
- D) Gürültü tabanı 10 dB azalır, SNR 10 dB artar.

*Doğru: A — Termal gürültü P = kTB bant genişliğiyle doğru orantılıdır; 10 kat bant = +10 dB gürültü. Sinyal gücü aynıysa SNR 10 dB düşer.*

## Bölüm 02 — Görünmeyen Kuvvet

*GÖRÜNMEYEN KUVVET · Elektrik yüklerinden Maxwell denklemlerine, ışık hızında yayılan dalgalara ve antenlere.*

**5 sahne · 3:42**

### 02.1 Yükler ve Alanlar (0:41)

Bir yük, çevresindeki boşluğa görünmez bir etki alanı yaratır: elektrik alanı. İki yük arasındaki kuvvet, Coulomb yasasına göre yüklerin çarpımıyla doğru, aralarındaki mesafenin karesiyle ters orantılıdır. Ama alan fikri bundan çok daha güçlüdür: Yük, kuvveti doğrudan karşısındakine değil, içinde bulunduğu uzaya yazar; diğer yük de bu alanla etkileşir. Yükler hareket ettiğinde, yani bir akım aktığında, manyetik alan da belirir. Mıknatısların ve elektromıknatısların arkasındaki şey budur. Elektrik ve manyetik alanlar ayrı ayrı gibi görünse de aslında aynı madalyonun iki yüzüdür; hareket eden bir yük, yanında her ikisini birden taşır.

### 02.2 Maxwell'in Dört Denklemi (0:42)

On dokuzuncu yüzyılın ortasında James Clerk Maxwell, elektrik ve manyetizma yasalarını dört zarif denklemde topladı. Birincisi, elektrik alanın yüklerden doğup yüklerde bittiğini söyler. İkincisi, doğada manyetik yük, yani tek kutuplu mıknatıs bulunmadığını; manyetik alan çizgilerinin kapalı halkalar olduğunu söyler. Üçüncüsü, değişen manyetik alanın etrafında elektrik alan doğurduğunu anlatır; jeneratörlerin ve transformatörlerin temelidir. Dördüncüsü ise akımın ve değişen elektrik alanın manyetik alan oluşturduğunu söyler. Maxwell'in eklediği o son terim, yani yer değiştirme akımı, elektrik ve manyetik alanların birbirini boşlukta bile besleyerek ilerleyebileceğini gösterdi.

### 02.3 Işık Hızında Bir Dalga (0:45)

Bu karşılıklı besleme bir dalga doğurur: elektrik alan, manyetik alan ve yayılma yönü birbirine diktir. Denklemlerin içinden çıkan hız şaşırtıcıdır: ışık hızı, yani saniyede yaklaşık üç yüz bin kilometre. Maxwell, ışığın da bir elektromanyetik dalga olduğunu böylece anladı; Hertz ise bunu laboratuvarda kıvılcımlarla kanıtladı. Bir dalganın taşıdığı güç, Poynting vektörüyle, elektrik ve manyetik alanın çapraz çarpımıyla verilir. Alanın yönü ve zamanla nasıl döndüğü ise polarizasyondur: doğrusal, dairesel ya da eliptik. Radyo dalgaları, mikrodalga, kızılötesi, görünür ışık, morötesi ve X ışınları; hepsi aynı fiziğin, farklı frekanslardaki farklı yüzleridir.

### 02.4 Anten, Friis ve Yol Kaybı (0:47)

Hızlanan bir yük, etrafındaki alanı sallar ve bu sarsıntı uzaya kopup giden bir dalgaya dönüşür. Anten tam olarak bunu yapar. Yarım dalga boyunda bir dipol, üzerindeki akım duran bir dalga oluşturur ve en güçlü ışımayı dipol eksenine dik yönlerde, halka biçimli bir desenle yapar. Alıcıda ise tersi olur: gelen dalga antende küçük bir akım indükler. Friis denklemi, verici gücünü, anten kazançlarını, dalga boyunu ve mesafeyi birleştirerek alınan gücü hesaplar. Mesafe iki katına çıkarsa alınan güç dörtte bire, yani altı desibel düşer. Frekans iki katına çıktığında ise aynı mesafede kayıp yine altı desibel artar; çünkü daha küçük dalga boyu, aynı kazanç için daha küçük bir yakalama alanı demektir.

### 02.5 Kablonun Gizli Hayatı (0:47)

Peki dalgayı havaya göndermek yerine iki iletkenin arasına hapsedersek ne olur? Koaksiyel kabloda iç iletken, dielektrik ve dış iletken boyunca bir kılavuzlu dalga ilerler. Her kablo parçası küçük bir seri endüktans ve paralel kapasite gibi davranır; bunların oranı karakteristik empedansı belirler: elli, yetmiş beş ya da yüz ohm. Verici, yükü bu empedansla eşleşmezse enerjinin bir kısmı geri yansır. Yansıma katsayısı yükün empedansına bağlıdır; hat üzerinde ileri ve geri giden dalgalar üst üste binerek duran dalga oluşturur. Smith diyagramı, reaktif elemanlarla bu yansımayı sıfıra, yani merkeze taşımanın yol haritasıdır. Empedans uyumu, telsizden fibere kadar her yüksek hızlı sistemin görünmeyen temelidir.

### Mini Test — Bölüm 02

**S1. Boşlukta ilerleyen bir düzlem elektromanyetik dalga için hangisi doğrudur?**
- A) Elektrik alan, manyetik alan ve yayılma yönü birbirine paraleldir.
- B) E ve B birbirine ve yayılma yönüne diktir; E × B yönü enerji akışını (Poynting vektörü) verir.
- C) Dalga yalnızca elektrik alandan oluşur, manyetik alan iletken gerektirir.
- D) E ve B aynı fazda değil, aralarında 180° faz farkı vardır.

*Doğru: B — Elektromanyetik dalgada E ⊥ B ⊥ k’dır. Poynting vektörü S = (E × B)/μ₀ enerji akışının yönünü ve yoğunluğunu verir.*

**S2. 2,4 GHz’de 100 m uzaklıktaki bir alıcıya giden serbest uzay yol kaybı kabaca kaç dB’dir? (FSPL = 32,44 + 20log₁₀ d_km + 20log₁₀ f_MHz)**
- A) Yaklaşık 40 dB
- B) Yaklaşık 80 dB
- C) Yaklaşık 120 dB
- D) Yaklaşık 160 dB

*Doğru: B — d = 0,1 km → 20log₁₀(0,1) = −20; f = 2400 MHz → 20log₁₀(2400) ≈ 67,6. FSPL ≈ 32,44 − 20 + 67,6 ≈ 80 dB. Mesafe 10 katına çıkarsa +20 dB eklenir.*

## Bölüm 03 — Analog Çağ

*ANALOG ÇAĞ · Telgraf tellerinden telefondan taşıyıcı dalgalara: sesi ve mesajı elektriğe, sonra havaya bindirmek.*

**5 sahne · 3:43**

### 03.1 Telgraf: İlk Kıvılcım (0:42)

Modern haberleşmenin ilk büyük adımı 1837'de atıldı: Elektrik akımı, uzun bir telin ötesine anında bir işaret taşıyabildi. Samuel Morse, mesajları kısa ve uzun darbelere, yani nokta ve çizgilere çevirdi. 1844'te Washington ile Baltimore arasındaki hat üzerinden gönderilen ilk resmi mesaj, "Tanrı ne yarattıysa onu" diyordu. Bir operatör anahtarı basıyor, devre kapanıyor, telin ucundaki elektromıknatıs kağıt şeride noktalar ve çizgiler basıyordu. Saniyede yalnızca birkaç işaret taşınabilse de, bilgi ilk kez insan hızından çok daha hızlı, kıtalar arası yol alabiliyordu. Bu, bitlerin değil ama elektriksel işaretlerin doğuşuydu.

### 03.2 Telefon: Sesi Elektriğe Çevirmek (0:42)

Telgraf yalnızca aç-kapa işaretleri taşıyabiliyordu. Peki ya insan sesi? 1876'da Alexander Graham Bell, ses basıncını değişken bir elektrik akımına çeviren telefonu geliştirdi. Kısa süre sonra karbon mikrofon, içindeki tanecikler ses dalgasıyla sıkışıp gevşedikçe direnci değiştirerek bu ilkeyi olgunlaştırdı; telin öbür ucunda elektromıknatıs, demir diyaframı titretiyor ve sesi yeniden havaya veriyordu. İnsan sesini anlaşılır kılmak için üç yüz ile üç bin dört yüz hertz arasındaki bant yeterliydi; sonraki dijital sistemler bu bandı saniyede sekiz bin örnekle örnekleyecekti. Bu mütevazı bant, telefon şebekesinin yüz yıl boyunca temel taşı olacaktı.

### 03.3 Taşıyıcı ve AM: Sesi Havaya Bindirmek (0:48)

Ses dalgasını doğrudan antenle yaymak neredeyse imkânsızdır; çünkü ses frekansları çok düşüktür ve verimli bir anten için dalga boyu kilometrelerce olur. Çözüm, düşük frekanslı mesajı yüksek frekanslı bir taşıyıcı dalganın sırtına bindirmektir: modülasyon. Genlik modülasyonunda, kısaca AM'de, taşıyıcının genliği mesajla birlikte değişir. Modülasyon indeksi birden küçükse zarf bozulmadan kalır; birden büyükse aşırı modülasyon olur ve ses bozulur. AM'in spektrumunda taşıyıcı ve onun iki yanında iki yan bant bulunur; bant genişliği, mesajın en yüksek frekansının iki katıdır. Ne yazık ki gücün büyük kısmı bilgi taşımayan taşıyıcıya gider; bu yüzden AM, güç verimliliği düşük ama alıcısı son derece basit bir yöntemdir.

### 03.4 FM, Gürültü ve Süperheterodin (0:46)

Frekans modülasyonunda, kısaca FM'de, taşıyıcının genliği sabit kalır; mesaj taşıyıcının anlık frekansını değiştirir. Genlik sabit olduğu için alıcı, gürültünün genliğe eklediği bozulmayı bir sınırlayıcıyla kırpıp atabilir. Bu yüzden FM, AM'e göre gürültüye çok daha dayanıklıdır; karşılığında daha geniş bant kullanır. Carson kuralı, bant genişliğinin sapma ve mesaj frekansının toplamının iki katı civarında olduğunu söyler. Peki radyo alıcısı binlerce frekans arasından istediğimiz istasyonu nasıl seçer? Süperheterodin mimaride antene gelen sinyal, yerel bir osilatörle karıştırılarak sabit bir ara frekansa indirilir. Böylece filtreleme ve kuvvetlendirme tek bir frekansta, çok daha kolay ve seçici biçimde yapılır.

### 03.5 FDM: Kabloyu Paylaşmak (0:44)

Tek bir bakır çift, binlerce hertzlik bir frekans aralığını taşıyabilir. Öyleyse neden her konuşma için ayrı bir tel döşeyelim? Frekans bölmeli çoklama, kısaca FDM, tam bunu yapar: Her ses kanalını farklı bir taşıyıcıya bindirir, yan yana dizerek aynı kablodan aynı anda gönderir. Aralarında kanalların birbirine karışmasını önleyen küçük koruma boşlukları bırakılır. Analog telefon şebekesinde on iki konuşma kanalı bir grup oluşturur; gruplar üst gruplara, üst gruplar ana gruplara dönüşür. Radyo ve televizyon yayıncılığı da aynı ilkeyle çalışır. FDM'in zaman eksenindeki kardeşi ise TDM, yani zaman bölmeli çoklama olacak; dijital çağın kapısını birazdan o açacak.

### Mini Test — Bölüm 03

**S1. Tam sinüzoidal bir mesajla %100 genlik modülasyonunda (m=1) taşıyıcı gücünün toplam güce oranı ve yan bantların taşıdığı bilgi gücü payı nedir?**
- A) Taşıyıcı %33,3; yan bantlar %66,7
- B) Taşıyıcı %50; yan bantlar %50
- C) Taşıyıcı %66,7; yan bantlar %33,3
- D) Taşıyıcı %25; yan bantlar %75

*Doğru: C — DSB-LC AM’de toplam güç P_toplam = P_c(1 + m²/2). m=1 için P_yanbant = P_c/2, P_toplam = 1,5 P_c; taşıyıcı payı 1/1,5 = %66,7, yan bant payı %33,3’tür.*

**S2. Bir FM yayınında mesaj frekansı 15 kHz, tepe frekans sapması 75 kHz ise Carson kuralına göre yaklaşık bant genişliği nedir?**
- A) 15 kHz
- B) 30 kHz
- C) 180 kHz
- D) 75 kHz

*Doğru: C — Carson: B ≈ 2(Δf + f_m) = 2(75 + 15) = 180 kHz. Ticari FM yayınlarında 200 kHz kanal aralığı bu yüzden kullanılır.*

## Bölüm 04 — Dijitalleşme

*DİJİTALLEŞME · Kesintisiz bir dünyayı örnekleyip basamaklara bölmek, bitlere yazmak ve T1 omurgasına taşımak.*

**4 sahne · 2:58**

### 04.1 Örnekleme & Nyquist (0:44)

Analog bir dalga zamanda kesintisizdir; peki onu bitlere nasıl indirgeriz? İlk adım örnekleme: Sinyalin değerini eşit aralıklarla, belirli anlarda okumak. Nyquist-Shannon örnekleme teoremi der ki, en yüksek frekansı f_m olan bir sinyali kayıpsız temsil etmek için saniyede en az iki f_m kez örneklemelisiniz. Daha seyrek örnek alırsanız, yüksek frekanslı bileşenler düşük frekanslı sahte bir hayalete dönüşür: buna aliasing, yani katlanma denir. Sesin en yüksek frekansı üç bin dört yüz hertz olduğuna göre, saniyede sekiz bin örnek yeterlidir. Pratikte örneklemeden önce bir analog alçak geçiren filtre kullanılır; böylece bant dışındaki istenmeyen yüksek frekanslar bu hayalete dönüşemeden temizlenir.

### 04.2 Kuantizasyon: Basamakların Bedeli (0:44)

Örnekleme zamanı dijitalleştirdi; sıra genlikte. Her örneği sonlu sayıda basamağa yuvarlarız. B bitlik bir kuantizör iki üzeri B farklı seviye tanır. Gerçek değerle en yakın basamak arasındaki fark, kuantizasyon gürültüsü olarak karşımıza çıkar. Tam ölçekli bir sinüs için sinyal-kuantizasyon gürültü oranı yaklaşık altı nokta sıfır iki çarpı B artı bir nokta yetmiş altı desibeldir. Yani her ek bit, bize yaklaşık altı desibel daha fazla dinamik aralık kazandırır. Sekiz bitlik bir ses, elli desibele yakın bir oran sunar; on altı bitlik bir kayıt ise doksan sekiz desibele yaklaşır. Ne kadar çok bit, o kadar az gürültü, ama o kadar çok veri demektir.

### 04.3 PCM & Companding (0:44)

Örnekleme, kuantizasyon ve ikili kodlama bir araya geldiğinde artık gerçek bir dijital sinyalimiz var: darbe kod modülasyonu, kısaca PCM. Telefon şebekesinde her örnek sekiz bin hertzde alınır ve sekiz bitlik bir koda yazılır; bu da kanal başına saniyede altmış dört kilobit eder. Ama bir sorun vardır: İnsan kulağı sessiz seslere karşı çok hassas, yüksek seslere karşı ise duyarsızdır. Düz kuantizasyon, küçük sesleri kaba basamaklarla bozar. Çözüm sıkıştırma-genişletme, yani companding'dir. Avrupa'da A-law, Kuzey Amerika'da mü-law eğrisi, küçük genliklere daha çok basamak ayırır; böylece sekiz bitlik bir kod, on iki, on üç bitlik bir dinamik aralığı andırır.

### 04.4 T1, TDM & Dijital Omurga (0:45)

Altmış dört kilobitlik bu kanalları bir kabloda birleştirmenin yolu zaman bölmeli çoklamadır. Her kanal kısa bir zaman diliminde konuşur, sonra sıra bir sonrakine geçer. Kuzey Amerika'da T1 sistemi, yirmi dört ses kanalını saniyede sekiz bin çerçevede, yani yüz yirmi beş mikrosaniyede bir birleştirir. Her çerçevede yüz doksan iki veri biti ve bir çerçeveleme biti vardır; toplam hız saniyede bin beş yüz kırk dört megabittir. Avrupa ve Türkiye'de kullanılan E1 ise otuz iki zaman dilimiyle saniyede iki nokta sıfır kırk sekiz megabit taşır. Bu sistemler PDH'dan SDH ve SONET'e, ardından optik taşıyıcılara uzanarak telefon şebekesinin tamamen dijital omurgasını kurdu. Dijital çağ artık gerçekten başlamıştı.

### Mini Test — Bölüm 04

**S1. 8 kHz’de örneklenen, 300–3400 Hz bandıyla sınırlı bir ses sinyali için hangisi doğrudur?**
- A) Nyquist sınırı 8 kHz olduğundan örnekleme yetersizdir, aliasing kaçınılmazdır.
- B) Nyquist sınırı 4 kHz’tir; 8 kHz örnekleme 3,4 kHz’lik bant için 600 Hz’lik koruma payı bırakır.
- C) Örnekleme teoremi gereği en az 3,4 kHz ile örneklemek yeterlidir.
- D) Aliasing’i önlemek için örnekleme hızı sinyal frekansının altında olmalıdır.

*Doğru: B — f_s > 2f_max = 6,8 kHz gerekir; 8 kHz bunu sağlar ve 4 kHz’e kadar 600 Hz’lik geçiş/koruma bandı bırakır. Pratikte öncesinde analog anti-aliasing filtresi kullanılır.*

**S2. 8 bitlik kuantizörle tam ölçekli sinüzoidin SQNR’ı yaklaşık 49,9 dB’dir. Bit derinliği 12’ye çıkarılırsa SQNR yaklaşık ne olur?**
- A) 55,9 dB
- B) 61,9 dB
- C) 74,0 dB
- D) 99,8 dB

*Doğru: C — SQNR ≈ 6,02·B + 1,76 dB. Her ek bit +6,02 dB kazandırır: 49,9 + 4×6,02 ≈ 74,0 dB.*

## Bölüm 05 — Enformasyonun Fiziği

*ENFORMASYONUN FİZİĞİ · Belirsizliği bitlerle ölçmek, kaynağı sıkıştırmak, gürültülü kanalın mutlak sınırını bulmak ve ona yaklaşmak.*

**4 sahne · 3:00**

### 05.1 Entropi: Sürprizin Ölçüsü (0:40)

Bir mesajın ne kadar bilgi taşıdığını nasıl ölçeriz? Claude Shannon, 1948'de şaşırtıcı bir cevap verdi: Bilgi, belirsizliğin azalmasıdır. Çok beklenmedik bir olay gerçekleştiğinde çok bilgi öğreniriz; neredeyse kesin bir olay bize neredeyse hiçbir şey söylemez. Bu yüzden bir olayın sürprizi, olasılığının eksi iki tabanında logaritmasıyla ölçülür. Bir kaynağın bütün olası mesajları üzerinden ortalama sürpriz ise entropidir. Adil bir madeni paranın entropisi tam bir bit'tir; hileli bir para daha az belirsizlik taşır. Entropi, kaynağımızı kayıpsız sıkıştırırken sembol başına ortalama en az kaç bit kullanmamız gerektiğini söyler.

### 05.2 Kaynak Kodlama: Daha Az Bitle Anlatmak (0:43)

Entropi bir alt sınırdır; peki bu sınıra nasıl yaklaşırız? Sık kullanılan sembollere kısa kodlar, seyrek kullanılanlara uzun kodlar vererek. Yeter ki hiçbir kod diğerinin başlangıcı olmasın; böylece alıcı bit akışını soldan sağa okurken nerede duracağını kestirebilsin. Huffman algoritması, en düşük olasılıklı iki sembolü birleştirerek bir ağaç kurar ve ortalama kod uzunluğunu entropiye çok yaklaştırır. Mors kodunda sık harflerin kısa tutulması da aynı sezgiydi; ancak Huffman'da önek koşulu sayesinde ayırıcı boşluklara gerek kalmaz. Sıkıştırma yalnızca kayıpsız değildir: Ses ve videoda insan algısının fark edemediği ayrıntıları atarak çok daha yüksek oranlar elde ederiz.

### 05.3 Shannon-Hartley: Hızın Yasası (0:53)

Şimdi bu kitabın belki de en önemli denklemi. Gürültülü bir kanalda, hatasız olarak saniyede en fazla ne kadar bilgi gönderebiliriz? Shannon-Hartley teoremi der ki kapasite, bant genişliği ile bir artı sinyal-gürültü oranının iki tabanında logaritmasının çarpımıdır. Dikkat edin: Gürültü arttıkça kapasite logaritmik olarak, yani giderek artan maliyetle büyür. SNR'yi iki katına çıkarmak yüksek oranlarda yalnızca bir bit/s/Hz civarı kazandırır. Bant genişliği ise doğrudan çarpan gibi görünür; ancak sinyal gücü sabitken bandı sonsuza götürürseniz gürültü de büyür ve kapasite bir tavana yaklaşır. Bu tavanın bedeli, bit başına enerjinin gürültüye oranının doğal logaritmasının sıfır virgül altmış dokuz, yani eksi bir nokta elli dokuz desibelin üzerinde olmasıdır. Bunun altında hatasız iletişim fiziksel olarak imkânsızdır.

### 05.4 Hata Düzeltme: Gürültüye Karşı Zafer (0:44)

Shannon yalnızca bir sınır çizmedi; o sınıra ulaşmanın yolunu da gösterdi: uygun kodlama ve yeterince uzun bloklar. En basit fikir tekrardır: Her biti üç kez gönderin, çoğunluk oyu bir hatayı düzeltir; ama hız üçte bire düşer. Hamming, 1950'de dört veri bitine üç denetim biti ekleyerek tek hataları düzelten zarif bir kod kurdu. Sonra konvolüsyon kodları, Viterbi çözücü, 1993'te Turbo kodlar, LDPC ve Arıkan'ın Polar kodları geldi. Bugün 5G'nin kontrol kanallarında Polar, veri kanallarında LDPC kullanılıyor. Modern kodlar, uzun bloklarda Shannon sınırına bir desibelin altında yaklaşarak gürültünün içinden hatasız veri çıkarır.

### Mini Test — Bölüm 05

**S1. Adil bir madeni para (p=0,5) ve her zaman tura gelen hileli bir para için entropi sırasıyla nedir?**
- A) 1 bit ve 1 bit
- B) 1 bit ve 0 bit
- C) 0 bit ve 1 bit
- D) 2 bit ve 0 bit

*Doğru: B — H = −Σ p log₂ p. Adil para için −(0,5·log₂0,5 + 0,5·log₂0,5) = 1 bit. Sonucu kesin olan hileli para için belirsizlik ve entropi 0’dır.*

**S2. B = 20 MHz, SNR = 20 dB olan bir kanalın Shannon kapasitesi yaklaşık nedir? (log₂(101) ≈ 6,66)**
- A) Yaklaşık 66,6 Mbit/s
- B) Yaklaşık 133 Mbit/s
- C) Yaklaşık 400 Mbit/s
- D) Yaklaşık 2 Gbit/s

*Doğru: B — SNR_dB = 20 → doğrusal SNR = 100. C = 20×10⁶ × log₂(1+100) = 20×10⁶ × 6,66 ≈ 133 Mbit/s. Spektral verim ≈ 6,66 bit/s/Hz.*

## Bölüm 06 — Modülasyonun Sanatı

*MODÜLASYONUN SANATI · Bitleri I/Q düzlemine, takımyıldızlara, binlerce ortogonal alt taşıyıcıya ve mekânın kendisine yazmak.*

**6 sahne · 4:52**

### 06.1 I/Q ve Temel Modülasyonlar (0:44)

Bir taşıyıcı dalgaya yazabileceğiniz üç şey vardır: genliği, frekansı ve fazı. Bu üçlü, I/Q düzleminde tek bir bakışla birleşir. Aynı frekansta iki dik taşıyıcı, kosinüs ve sinüs, bir koordinat sistemi kurar. Herhangi bir sinyal bu iki eksenin katsayılarıyla, yani I ve Q bileşenleriyle temsil edilir; genlik vektörün uzunluğu, faz ise açısıdır. Genliği değiştirmek ASK, frekansı kaydırmak FSK, fazı seçmek PSK'dır. BPSK'da iki zıt nokta vardır ve her sembol bir bit taşır; QPSK'da dört nokta, sembol başına iki bit demektir. Sembol süresi kısaldıkça saniyede daha çok sembol, dolayısıyla daha yüksek bit hızı elde ederiz.

### 06.2 QAM: Genlik ve Fazın Dansı (0:52)

Peki neden her seferinde yalnızca bir parametreyi değiştirelim? Karesel genlik modülasyonu, yani QAM, genliği ve fazı birlikte kullanarak I/Q düzlemine bir ızgara yerleştirir. On altı noktalı 16-QAM sembol başına dört bit, 64-QAM altı bit, 256-QAM sekiz bit, 1024-QAM on bit, 4096-QAM ise on iki bit taşır. Ama bu yoğunluk bedavadır değildir: Noktalar birbirine yaklaştıkça aynı gürültü bulutu karar sınırlarını aşmaya başlar. Bu yüzden yüksek kademeli QAM, çok daha yüksek sinyal-gürültü oranı ister. Gray eşlemesiyle komşu noktalar arasında yalnızca bir bit farklılaştırılır; böylece sembol hatası çoğu zaman tek bit hatasına dönüşür. Ölçülen bozulma ise EVM, yani hata vektörü büyüklüğüyle ifade edilir.

### 06.3 Pulse Shaping, Göz Diyagramı ve BER (0:44)

Sembolleri art arda dizdiğimizde her darbe, komşularının üzerine taşar. Eğer darbeleri öyle şekillendirirsek ki her örnekleme anında diğer bütün darbeler tam sıfır olsun, komşu sembol karışması olmadan alıcı karar verebilir. Buna Nyquist darbesi denir; yükseltilmiş kosinüs filtresi ve kök-yükseltilmiş kosinüs eşleşen filtre çifti bunu pratikte gerçekleştirir. Osiloskopta sembolleri üst üste bindirdiğimizde açılan göz diyagramı, gürültü ve bozulmanın ne kadar yer kaldığını gösterir. Kanalda yansımalar birden çok kopya üretiyorsa alıcı bir eşitleyiciyle bu bozulmayı tersine çevirir. Bit hata oranı eğrileri ise farklı modülasyonların belirli bir SNR'de ne kadar hata yaptığını gösterir.

### 06.4 OFDM: Binlerce Küçük Taşıyıcı (0:46)

Geniş bantlı bir kablosuz kanal, frekansa göre farklı davranır: Bazı bölgelerde sinyal güçlü, bazı bölgelerde sönümlenmiş, bazı bölgelerde ise girişim altındadır. Tek bir geniş taşıyıcı kullanırsanız bütün bilgi bu zorlu araziden geçmek zorunda kalır. Dikgen frekans bölmeli çoklama, kısaca OFDM, bandı binlerce dar ve birbirine dik alt taşıyıcıya böler. Her alt taşıyıcı kendi küçük, düz kanalını görür ve taşıdığı bit sayısı kanal kalitesine göre ayarlanabilir. Verici, paralel sembolleri ters hızlı Fourier dönüşümüyle tek bir zaman işaretine çevirir; alıcı ileri FFT ile tekrar alt taşıyıcılara ayırır. Sembolün başına eklenen döngüsel önek, çok yollu gecikmelerin yarattığı kuyrukları emerek basit bir eşitleyiciye izin verir.

### 06.5 Spread Spectrum & CDMA (0:52)

Peki ya sinyalimizi gürültünün altına gizleyerek veya bir saldırganın bozamayacağı biçimde yayarak göndermek istersek? Doğrudan dizili yayılı spektrumda her veri biti, çok daha hızlı bir çip dizisiyle çarpılır. Sinyal geniş bir banda yayılır, güç yoğunluğu düşer; alıcı aynı çip dizisiyle korelasyona soktuğunda enerjiyi yeniden dar bir tepe halinde toplar. Kazanılan bu işleme kazancı, girişime ve dinlemeye karşı direnç sağlar. Atlamalı spektrumda ise taşıyıcı, önceden belirlenmiş bir desenle farklı frekanslara atlar. Kod bölmeli çoklama, kısaca CDMA, dik kodlarla birden çok kullanıcının aynı bandı aynı anda paylaşmasına izin verir; üçüncü nesil UMTS bu ilkeye dayanır. Bugün GPS, Bluetooth, LoRa ve UWB gibi sistemlerde de yayılı spektrum fikirlerini görürüz.

### 06.6 MIMO ve Hüzmeleme: Mekânı Da Kullanmak (0:55)

Şimdiye kadar kaynaklarımız zaman, frekans ve koddu. Bir kaynağımız daha var: mekân. Çok yollu zengin bir ortamda sinyal alıcıya farklı yollardan, farklı gecikmelerle ulaşır. Çoklu antenler, kısaca MIMO, bu dağınıklığı bir lanet olmaktan çıkarıp avantaja çevirir. Birden çok verici ve alıcı antenle aynı frekans ve zamanda paralel veri akışları gönderilebilir; kapasite, anten sayısıyla yaklaşık doğrusal büyür. Diğer bir kullanım ise çeşitlemedir: Aynı veri farklı yollardan gönderilerek sönümlenmeye karşı güvenilirlik artırılır. Hüzmelemede ise anten dizisindeki her elemanın sinyali bilinçli olarak faz kaydırılır; dalgalar hedef yönde yapıcı, diğer yönlerde yıkıcı girişim yapar. Devasa MIMO, onlarca hüzmele aynı anda birden çok kullanıcıya hizmet verir. Bedeli ise kanal kestirme, pilotlar ve donanım karmaşıklığıdır.

### Mini Test — Bölüm 06

**S1. 256-QAM’de bir sembol kaç bit taşır ve 20 MBd sembol hızında ham bit hızı nedir?**
- A) 6 bit; 120 Mbit/s
- B) 8 bit; 160 Mbit/s
- C) 10 bit; 200 Mbit/s
- D) 8 bit; 80 Mbit/s

*Doğru: B — M = 2^b → 256 = 2^8, yani 8 bit/sembol. 20 MBd = 20×10⁶ sembol/s → 160 Mbit/s (hat kodlaması ve pilotlar hariç).*

**S2. OFDM’de döngüsel önek (cyclic prefix) neden eklenir?**
- A) Alt taşıyıcıların gücünü eşitlemek için.
- B) Sembolün son kısmını başa kopyalayarak çok yollu gecikmenin semboller arası karışmasını önlemek ve dairesel konvolüsyonu korumak için.
- C) Taşıyıcı frekansını düşürmek için.
- D) FFT boyutunu küçültmek için.

*Doğru: B — Döngüsel önek, kanalın gecikme yayılımı CP süresinden kısaysa ISI’yi (semboller arası karışma) engeller ve alt taşıyıcılar arası dikliği korur; bedeli verimlilik kaybıdır (CP yeni bilgi taşımaz).*

## Bölüm 07 — Bakırın Sınırları

*BAKIRIN SINIRLARI · Çift burgudan Gigabit Ethernet’e, DSL’den DOCSIS’e, koaksiyelden PoE’ye: sıradan metallerin içindeki ileri mühendislik.*

**4 sahne · 3:23**

### 07.1 Çift Burgu: Gürültüyü Kandırmak (0:48)

Bakır, mükemmel bir iletken olsa da çevresindeki elektrik gürültüsünü de aynı hevesle toplar. Çözümün ilk parçası diferansiyel sinyaldir: Bilgiyi tek telin toprağa göre geriliminde değil, iki tel arasındaki farkta taşırız. Gürültü her iki tele de hemen hemen aynı biçimde bindiği için alıcı iki gerilimi birbirinden çıkardığında gürültü büyük ölçüde silinir. İkinci parça ise telleri düzenli aralıklarla birbirine burgulamaktır; böylece manyetik gürültü her iki tele eşit ve zıt yönlerde etki eder. Ethernet kablolarında dört adet yüz ohm'luk çift bulunur. Kategoriler, bu çiftlerin ne kadar yüksek frekansa kadar bozulmadan taşıyabildiğini tanımlar: Cat 5e yüz megahertz, Cat 6 iki yüz elli, Cat 6A beş yüz, Cat 8 ise iki bin megahertz.

### 07.2 Ethernet PHY Evrimi: 10M'den 10G'ye (0:57)

Ethernet'in büyüleyici tarafı, aynı sekiz telli kabloyu her nesilde daha zeki bir analog haberleşme problemi olarak yeniden keşfetmesidir. İlk 10 megabitlik Ethernet iki çift kullanırken, 100 megabitlik sürüm dört-beş kodlaması ve MLT-3 ile iki çiftte yüz yirmi beş megabod hızına ulaştı. Gigabit Ethernet ise dört çiftin tamamını iki yönlü kullanır: Her çiftte saniyede yüz yirmi beş milyon sembol ve beş seviyeli PAM-5 ile sembol başına iki bit taşınır; dört çarpı iki yüz elli megabit, tam bir gigabit eder. Bunun bedeli yankı ve çapraz karışma iptalidir. On Gigabit Ethernet'te ise her çift saniyede sekiz yüz milyon sembol ve on altı seviyeli PAM-16 taşır; güçlü LDPC kodlaması, eğitim dizileri ve DSL benzeri başlık ve eşitleyicilerle çift başına saniyede iki nokta beş milyar bit bilgi aktarılır. Artık Ethernet kablosu, bir radyo kanalı kadar karmaşık bir analog bağlantıdır.

### 07.3 DSL & DOCSIS: Mevcut Kabloyu Zorlamak (0:52)

Evlere kadar gelen bakır telefon hattı ve televizyon koaksiyeli, çoğu yerde fiberden önce vardı. Mühendisler bu kablolardan daha fazlasını çıkarmayı öğrendi. DSL, telefon hattının yüksek frekans bandını, birbirine dik binlerce küçük alt taşıyıcıya böler; her alt taşıyıcı bir QAM tonu taşır. Hat boyunca yüksek frekanslar daha çok zayıfladığı için her tonun SNR'ı farklıdır; verici her tona o tonun kaldırabileceği kadar bit yükler. Kısa hatlarda G.fast yüz megahertzin üzerine çıkıp gigabitlere yaklaşır. Kablo internet tarafında ise DOCSIS, koaksiyel ağı paylaşımlı bir geniş bant kanal olarak kullanır: Merkezden gelen OFDM kanalı, 4096-QAM'e kadar yoğun düzenler ve OFDMA ile yukarı yönde çoklu erişim. Bakır, doğru modülasyonla sandığınızdan çok daha uzun yaşar.

### 07.4 Koaksiyel, PoE ve Saha (0:46)

Koaksiyel kablonun gücü geometrisindedir: Merkezdeki iletkenin çevresini saran dielektrik ve onu kuşatan örgülü dış iletken, elektromanyetik alanı içeride hapseder. Hem yayılan gürültüyü hem de dışarıdan gelen girişimi büyük ölçüde engeller. Yirmi birinci yüzyılın pratik dehası ise PoE'dir: Ethernet kablosundaki dört çiftin üzerinden, veriyle aynı anda doğru akım gücü de gönderilir. Trafolar veri sinyalini geçirirken DC gücü ayırır; böylece tek bir kablo hem gigabit veri hem de onlarca watt güç taşır. Yine de bakır, güçlü elektromanyetik girişime açıktır; ekranlama, ortak mod bobinleri, ferritler ve doğru topraklama, veri merkezlerinden fabrikalara kadar her yerde gürültüyü dizginlemek için kullanılır.

### Mini Test — Bölüm 07

**S1. 1000BASE-T’te 1 Gbit/s hızı nasıl elde ederiz?**
- A) Tek çiftte 1.000 MBd PAM-2 kullanarak
- B) Dört çiftin her birinde 125 MBd PAM-5 ile sembol başına 2 bit (4 × 125 MBd × 2 bit)
- C) İki çiftte 500 MBd PAM-16 kullanarak
- D) Dört çiftte 800 MBd PAM-16 ve LDPC kullanarak

*Doğru: B — 1000BASE-T: 4 çift, her çiftte 125 MBd ve PAM-5 (5 seviye; 1 seviye trellis kodu için ayrılır) ile sembol başına 2 bit → 4 × 125 × 2 = 1.000 Mbit/s. PAM-16 + 800 MBd + LDPC ise 10GBASE-T’nin tarifidir.*

**S2. TDR (zaman alanı reflektometresi) ile bir kabloya darbe gönderiliyor; yansıma 1,0 µs sonra geliyor. Kablo içindeki yayılma hızı 2×10⁸ m/s ise arıza yaklaşık kaç metrededir?**
- A) 50 m
- B) 100 m
- C) 200 m
- D) 400 m

*Doğru: B — Darbe arıza noktasına gidip döner: d = v·t/2 = (2×10⁸ m/s × 1×10⁻⁶ s)/2 = 100 m. Yansımanın büyüklüğü ve işareti arızanın türü (açık/kısa devre/empedans bozukluğu) hakkında ipucu verir.*

## Bölüm 08 — Işığın Otoyolu

*IŞIĞIN OTOYOLU · Tam iç yansımadan erbiyum katkılı yükselteçlere, dalga boyu çoklamasından okyanus ötesi fiberlere.*

**5 sahne · 4:07**

### 08.1 Işığı Hapseden Cam: TIR & NA (0:45)

Fiber optik, aslında son derece basit bir fizik hilesine dayanır: Tam iç yansıma. Cam bir çekirdeği, ondan biraz daha düşük kırılma indisine sahip bir kılıf tabakasıyla sararsak, çekirdek içinde ilerleyen ışık kılıf sınırına geldiğinde kırılmadan tamamen geri yansır. Işık, kırılma indisi yüksek ortamdan düşük olana geçerken gelme açısı kritik açıyı aştığında bu gerçekleşir. Fiberin ışığı kabul edebileceği açı konisi ise sayısal açıklık, yani kısaca NA ile tanımlanır; kırılma indislerinin karelerinin farkının kareköküne eşittir. Işık camın içinde boşluktakinden yaklaşık üçte iki hızla, yani saniyede iki yüz bin kilometreyle ilerler. Bu, kilometre başına yalnızca beş mikrosaniyelik bir gecikme demektir.

### 08.2 Tek Mod, Çok Mod ve Dispersiyon (0:50)

Fiberin iki temel ailesi vardır. Çok modlu fiberin elli mikronluk geniş çekirdeğinde ışık farklı açılarda ilerleyen birçok mod halinde yayılır; bu modlar farklı yollar katettiği için varış zamanları kayar ve darbe genişler. Kademeli kırılma indisi bu modal dispersiyonu azaltır. Çok modlu fiber, kısa mesafelerde ve veri merkezlerinde sekiz yüz elli nanometreli ucuz lazerlerle kullanılır. Tek modlu fiberin çekirdeği ise yalnızca dokuz mikron kadardır ve tek bir yol sunar; on üç yüz on ve bin beş yüz elli nanometre pencerelerinde onlarca kilometre boyunca taşır. Yine de kromatik dispersiyon ve kutuplama modu dispersiyonu darbeyi genişletir. Camın zayıflaması bin beş yüz elli nanometrede kilometrede yalnızca sıfır virgül iki desibeldir; yani ışık yüz kilometre sonra gücünün yaklaşık yüzde birine iner.

### 08.3 Lazer, Dedektör ve Coherent Işık (0:48)

Basit bir fiber bağlantıda bitler lazeri açıp kapatarak ışık darbelerine dönüştürülür. Çıkışta bir fotodiyot, PIN ya da çığlı APD, fotonları elektrik akımına çevirir; bir transempedans kuvvetlendirici ve karar devresi yeniden bitleri üretir. Buna doğrudan algılama denir. Yüksek hızlarda ise ışığın yalnızca varlığını değil, genliğini, fazını ve polarizasyonunu da kullanırız. Eşevreli optik sistemde verici, iki polarizasyonda QAM sembolleri gönderir. Alıcı, yerel bir lazer osilatörüyle sinyali 90 derece karıştırıcıda girişime sokar, dengeli fotodiyotlarla I ve Q bileşenlerini ölçer ve yüksek hızlı sayısal sinyal işlemcisiyle taşıyıcının fazını, polarizasyon karışmasını ve dispersiyonu yazılımla geri çevirir. Işığın içinde bir yazılım radyosu çalışır.

### 08.4 EDFA & WDM: Tek Lifte Yüzlerce Nehir (0:51)

Bir fiberde ışık zayıflar; onu her seferinde elektriğe çevirip yeniden güçlendirmek pahalıdır. Erbiyum katkılı fiber yükselteç, yani EDFA, bu sorunu optik dünyada çözer. Erbiyum iyonlarıyla katkılanmış kısa bir fiber parçası, dokuz yüz seksen veya bin dört yüz seksen nanometreli pompa lazerleriyle uyarılır; içeri giren bin beş yüz otuz ile bin beş yüz altmış beş nanometre arasındaki bütün sinyalleri elektrik dönüşümü olmadan güçlendirir. Bu geniş bant, dalga boyu bölmeli çoklamaya kapı açar: Aynı fibere farklı dalga boylarında seksen, yüz, hatta daha fazla bağımsız kanal bindirilir. Her kanal dört yüz gigabit taşırsa tek bir fiber çifti saniyede otuz terabitin üzerine çıkar. Yeniden yapılandırılabilir optik ekle-çıkar çoğullayıcılar, her dalga boyunu yol üzerinde ayrı ayrı yönlendirmemize izin verir.

### 08.5 PON & Denizaltı: Dünyayı Saran Cam (0:53)

Fiber artık yalnızca omurgada değil, evlerimizin kapısında. Pasif optik ağlarda, merkezdeki optik hat terminali, güç gerektirmeyen pasif bölücülerle fiberi otuz iki ya da altmış dört aboneye paylaştırır. Aşağı yönde veriler tek bir dalga boyunda, tüm abonelere zaman bölmeli olarak yayınlanır; yukarı yönde aboneler kendi zaman dilimlerinde sırayla gönderir. GPON saniyede iki buçuk gigabit, XGS-PON ise on gigabit simetrik hız sunar. Kıtalar arasında ise denizaltı fiber kabloları yatar: Her yetmiş seksen kilometrede bir optik yükselteçlerle güçlendirilen kablolar, okyanus tabanında on binlerce kilometre uzanır ve uluslararası veri trafiğinin neredeyse tamamını taşır. Bir çapa darbesi ya da denizaltı heyelanı bir kabloyu kesebilir; bu yüzden ağlar yedekli rotalarla tasarlanır. Cam, bugün gezegenin sinir sistemidir.

### Mini Test — Bölüm 08

**S1. Kırılma indisleri n₁ = 1,48 ve n₂ = 1,46 olan bir fiberin sayısal açıklığı (NA) yaklaşık nedir?**
- A) 0,02
- B) 0,20
- C) 0,24
- D) 0,98

*Doğru: C — NA = √(n₁² − n₂²) = √(1,48² − 1,46²) = √(2,1904 − 2,1316) = √0,0588 ≈ 0,242. Bu, hava ortamında kabul açısı sinüsünün ≈0,24 (yaklaşık 14°) olduğunu söyler.*

**S2. 1550 nm’de 0,2 dB/km zayıflaması olan bir fiberde 100 km sonra sinyal gücü kaç dB azalır ve bu zayıflamayı optik alanda telafi eden eleman hangisidir?**
- A) 20 dB; EDFA (erbiyum katkılı fiber yükselteç)
- B) 2 dB; PIN fotodiyot
- C) 0,2 dB; WDM splitter
- D) 200 dB; Raman filtresi

*Doğru: A — Toplam kayıp = 0,2 dB/km × 100 km = 20 dB (güç 100’de 1’ine iner). EDFA, 1530–1565 nm bandındaki sinyalleri O-E-O dönüşümü olmadan optik olarak güçlendirir.*

## Bölüm 09 — Paketlerin Yükselişi

*PAKETLERİN YÜKSELİŞİ · Devre anahtarlamadan İnternet’in katmanlarına: Ethernet çerçevesi, IP, TCP, QUIC, TLS ve veri merkezlerinin omurgası.*

**6 sahne · 5:05**

### 09.1 Devre mi, Paket mi? (0:51)

Klasik telefon şebekesinde bir konuşma başladığında, iki taraf arasında uçtan uca özel bir elektriksel yol ayrılır. Devre anahtarlama budur: Yol boyunca bütün hatlar sizin için ayrılmıştır. Konuşma bittiğinde ise bu kaynak boşa gider. Oysa bilgisayar verileri çoğunlukla kesintili ve patlamalıdır: Bir anda yoğun bir istek, sonra uzun bir sessizlik. Paket anahtarlama, veriyi küçük parçalara böler; her parçaya hedef adresi yazılır ve paketler yolları paylaşarak ihtiyaç oldukça ilerler. Aynı hat, farklı kullanıcıların paketlerini sırayla taşıdığı için çok daha verimlidir. Ödenecek bedel ise kuyruklardaki gecikme ve değişken gecikme, yani jitter ile nadiren yaşanan paket kaybıdır. 1969'da ARPANET'e gönderilen ilk mesajda yalnızca iki harf iletilebildi; ama ağın kaderi değişti.

### 09.2 Katmanlar & Encapsulation (0:56)

Bir ağı yönetmenin sırrı, onu katmanlara ayırmaktır. OSI modeli yedi katman tanımlar: fiziksel, veri bağlantısı, ağ, taşıma, oturum, sunum ve uygulama. İnternet ise pratikte beş katmanlı TCP/IP yığınını kullanır. Her katman, üstteki katmandan gelen veriye kendi başlığını ekler. Uygulama verisi önce taşıma katmanında TCP parçasına, orada port numaralarıyla hedeflenir. Ağ katmanında IP paketine dönüşür; kaynak ve hedef IP adresleri eklenir. Veri bağlantısında Ethernet çerçevesine sarılır; MAC adresleri ve hata denetimi eklenir. En altta ise her şey bitlere, elektriksel ya da optik işaretlere dönüşür. Alıcıda bu işlem tersine, dıştaki zarflar sırayla açılarak ilerler. Her katman yalnızca karşı taraftaki aynı katmanla konuşur gibi davranır; bu soyutlama, internetin farklı teknolojiler üzerinde büyümesini sağladı.

### 09.3 Ethernet Frame, MAC & Switch (0:47)

Bir yerel ağda verinin taşındığı asıl zarf Ethernet çerçevesidir. Çerçeve, alıcı ve gönderici MAC adresleriyle başlar; her ağ arayüzünün kırk sekiz bitlik benzersiz bir adresi vardır. Ardından verinin türünü söyleyen iki baytlık EtherType, 46 ile 1500 bayt arasında değişen yük ve sonda hata denetimi için dört baytlık CRC-32 alanı gelir. CRC, bozulmayı yüksek olasılıkla yakalar ama düzeltmez; bozuk çerçeve sessizce atılır. Anahtar, yani switch, gelen çerçevenin kaynak MAC adresine bakarak hangi cihazın hangi portta olduğunu öğrenir ve çerçeveyi yalnızca hedefe giden porta iletir. Böylece her cihaz kendi özel bağlantısına sahip olur; çarpışmalar ortadan kalkar ve tam çift yönlü iletişim başlar.

### 09.4 IP, ARP, DNS ve Yönlendirme (0:52)

Ethernet çerçevesi yalnızca yerel ağda anlamlıdır; ağlar arası yolculuk IP ile başlar. IPv4 adresleri otuz iki, IPv6 adresleri yüz yirmi sekiz bit uzunluğundadır. Her yönlendirici paketi bir sonraki hop'a iletirken çerçeveyi yeniden yazar; kaynak ve hedef IP adresleri ise uçtan uca değişmeden kalır. Aynı yerel ağdaki bir cihazın MAC adresini öğrenmek için ARP, hedefe bir yayın sorusu sorar. İnsanların kullandığı alan adlarını IP adresine çevirmek için DNS devreye girer. Yönlendiriciler kendi içinde OSPF gibi protokollerle en kısa yolları hesaplar; farklı otonom sistemler arasında ise BGP, yalnızca mesafeye değil, ticari politikalara ve anlaşmalara da bakarak rota seçer. İnternet'in haritası, teknik olduğu kadar ekonomik bir anlaşmalar ağıdır.

### 09.5 TCP, QUIC, TLS: Güvenilirlik ve Güven (0:51)

IP paketleri elinden geleni yapar; sırayı, kaybı ya da gecikmeyi garanti etmez. Güvenilir akışı TCP kurar. Üç yönlü el sıkışma ile bağlantı açılır: SYN, SYN-ACK ve ACK. Her bayt numaralanır, alıcı ACK ile neyi aldığını bildirir; kaybolan bir segment zaman aşımıyla yeniden gönderilir. Kayan pencere alıcının ne kadar veri kaldırabileceğini, tıkanıklık penceresi ise ağın ne kadarını kaldırabileceğini yönetir. TLS 1.3 bu akışın üzerine şifreleme, bütünlük ve kimlik doğrulama ekler; sertifika zinciri sunucunun kimliğini kanıtlar. Yeni nesil QUIC ise UDP üzerinde çalışır, bağlantı kurulumunu ve şifrelemeyi birleştirir, birden çok akışı birbirinden bağımsız taşır. Bir paket kaybolduğunda diğer akışlar beklemez. HTTP/3 işte bu QUIC üzerinde çalışır.

### 09.6 İnternet'in Omurgası & Veri Merkezi (0:48)

Bu protokollerin üzerinde dev bir altyapı yükselir. Evimizden çıkan trafik erişim sağlayıcımızın ağına, oradan internet servis sağlayıcısına ve bölgesel omurgaya ulaşır. Farklı ağlar, internet değişim noktalarında birbirine bağlanır; birbirleriyle doğrudan eşleşerek (peering) veya transit anlaşmalarıyla trafik değiş tokuş ederler. İçerik dağıtım ağları, popüler verileri kullanıcıya daha yakın önbellek düğümlerine kopyalar. İçerik sağlayıcılarının veri merkezlerinde ise sunucular yaprak-omurga mimarisiyle (leaf-spine, Clos) birbirine bağlanır; doğu-batı trafiği 400 ve 800 gigabitlik optik bağlantılarla taşınır. Yazılım tanımlı ağlar, kontrol düzlemini merkezileştirerek trafiği programlanabilir hale getirir. Bulut, aslında dev ölçekli bir ağ mühendisliği başarısıdır.

### Mini Test — Bölüm 09

**S1. Ethernet II çerçevesinde alıcı MAC, kaynak MAC, EtherType, yük ve FCS alanlarının bayt cinsinden uzunlukları hangisidir?**
- A) 4, 4, 2, 64–1518, 2
- B) 6, 6, 2, 46–1500, 4
- C) 8, 8, 4, 64–1500, 8
- D) 6, 6, 4, 46–1500, 2

*Doğru: B — Ethernet II: hedef MAC 6 B, kaynak MAC 6 B, EtherType 2 B, yük 46–1500 B (MTU 1500), FCS/CRC-32 4 B. Başlık+sonda 18 B; çerçeve 64–1518 B (802.1Q etiketiyle 1522 B). Preamble/SFD ve IFG hat üzerindeki ek yüklerdir.*

**S2. TCP’de alıcı 64 KB (65.536 B) pencere ilan ediyor; RTT 40 ms ise alıcının akış kontrolüyle sınırlamadan kabul edebileceği azami ortalama verim yaklaşık nedir?**
- A) 16 Mbit/s
- B) 1,6 Mbit/s
- C) 13,1 Mbit/s
- D) 131 Mbit/s

*Doğru: C — BDP = pencere / RTT = 65.536 B × 8 / 0,04 s ≈ 13,1 Mbit/s. Daha yüksek hız için pencere ölçekleme (window scaling) ile daha büyük pencere gerekir.*

## Bölüm 10 — Kablosuzun Büyüsü

*KABLOSUZUN BÜYÜSÜ · Paylaşılan havada CSMA/CA’dan Wi-Fi 7’ye, 1G’den 5G NR’ye, kısa menzil IoT’den uydulara ve spektrumun ekonomi politiğine.*

**6 sahne · 5:36**

### 10.1 Paylaşılan Hava: CSMA/CA (0:50)

Kablosuzda herkes aynı havayı paylaşır ve bir cihaz kendi yayınını dinlerken diğerlerinin sinyalini duyamaz. Bu yüzden çarpışmayı fark edip durdurmak yerine, baştan önlemek gerekir: taşıyıcı dinleme ve çarpışmadan kaçınma, kısaca CSMA/CA. Bir cihaz göndermek istediğinde önce ortamın boş olmasını bekler, birkaç rastgele geri çekilme dilimi sayar ve sonra gönderir. Alıcı paketi doğru alırsa hemen bir ACK onayı yollar. İki cihaz aynı anda saymayı bitirirse çarpışma olur ve geri çekilme penceresi büyütülerek yeniden denenir. Gizli terminal problemi ise ayrı bir derttir: Birbirini duymayan iki istasyon, aradaki erişim noktasına aynı anda gönderebilir. RTS ve CTS çerçeveleri, gönderimden önce ortamı sanal olarak rezerve ederek bu sorunu hafifletir.

### 10.2 Wi-Fi: 802.11b'den Wi-Fi 7'ye (1:07)

Wi-Fi, lisanssız bantlarda çalışan ve herkesin kullanabildiği bir başarı hikâyesidir. 1999'daki 802.11b, 2,4 gigahertzte on bir megabit sunuyordu. Ardından 5 gigahertzte OFDM kullanan 802.11a ve 2,4 gigahertzte 802.11g geldi. Wi-Fi 4, yani 802.11n, MIMO ve kırk megahertz kanallarla hızı altı yüz megabite çıkardı. Wi-Fi 5, 256-QAM, seksen megahertz kanallar ve aşağı yönde çok kullanıcılı MIMO ile gigabitlere ulaştı. Wi-Fi 6, OFDMA ile kanalı küçük kaynak birimlerine bölerek çok sayıda cihaza aynı anda hizmet etti; 1024-QAM ve altı gigahertz bandıyla Wi-Fi 6E geldi. Wi-Fi 7 ise üç yüz yirmi megahertzlik kanallar, 4096-QAM, on altı akışa kadar MIMO ve en önemlisi 2,4, 5 ve 6 gigahertz bantlarını aynı anda kullanan çoklu bağlantı işlemiyle teorik olarak kırk altı gigabite uzanır.

### 10.3 Hücresel Evrim: 1G'den 4G'ye (0:52)

Hücresel sistemlerin temel fikri, geniş bir alanı, aynı frekansları yeniden kullanabildiğimiz küçük hücrelere bölmektir. Birinci nesil analog sistemler, her kullanıcıya ayrı bir frekans kanalı veren FDMA kullanıyordu. İkinci nesil GSM, dijital sesi zaman dilimlerine bölen TDMA ve frekans atlamalı FDMA ile geldi; SIM kart, SMS ve şifreleme hayatımıza girdi. GPRS ve EDGE ile paket veri eklendi. Üçüncü nesil UMTS, geniş bant CDMA kullanarak veri hızlarını megabitlere taşıdı; HSPA ile daha da hızlandı. Dördüncü nesil LTE ise aşağı yönde OFDMA, yukarı yönde SC-FDMA, MIMO ve tamamen IP tabanlı bir çekirdek ağ getirdi. Artık ses de VoLTE ile veri paketleri üzerinden taşınıyordu; hızlar yüz megabitlerden gigabitlere yaklaştı.

### 10.4 5G NR: mmWave, Massive MIMO, Dilimler (0:58)

Beşinci nesil, tek bir hız hedefi değil, üç farklı kullanım senaryosunu birlikte hedefler: artırılmış mobil geniş bant, düşük gecikmeli ve yüksek güvenilirli iletişim ve kilometrekarede milyonlarca cihazı bağlayan devasa makine tipi iletişim. 5G NR, altı gigahertzin altındaki orta bantta yüz megahertzlik kanallarla yüksek kapsama, yirmi dört gigahertzin üzerindeki milimetre dalga bandında ise yüzlerce megahertzlik geniş kanallarla devasa kapasite sunar. Ama mmWave kolay kolay engelleri aşamaz; çözüm, altmış dört verici-alıcı kanallı devasa MIMO anten dizileriyle hüzmelemektir. Şebeke, kullanıcıyı ve hareketini izleyerek dar bir ışık huzmesi gibi sinyal gönderir. Esnek nümeroloji, alt taşıyıcı aralığını on beş kilohertzten yüz yirmi kilohertze kadar değiştirerek gecikme ve hareket hızına uyum sağlar. Ağ dilimleme ise aynı fiziksel altyapı üzerinde farklı ihtiyaçlara özel sanal ağlar kurar.

### 10.5 Kısa Menzil, IoT ve Uydu (0:56)

Kablosuz dünyası yalnızca telefonlardan ibaret değildir. Kol saatinizden kulaklığınıza Bluetooth düşük enerjiyle on metreye kadar, akıllı ev sensörleri Zigbee ve Thread ile örgü ağı kurarak, kapı kartınız NFC ile santimetreler ötesine kadar bağlanır. LoRa ise chirp yayılı spektrum modülasyonuyla şehir ölçeğinde kilometrelerce uzağa, düşük hızda ama yıllarca pille çalışan düğümler bağlar. Gökyüzünde GPS uyduları konum belirlemek için zaman sinyalleri yayar. İletişim uydularında ise yörünge yüksekliği kaderi belirler: Otuz beş bin kilometre yükseklikteki sabit yörüngeli uydular geniş kapsama sunar ama tek yönlü yüz yirmi milisaniye gecikme yaratır. Alçak yörüngedeki binlerce uydudan oluşan takımyıldızlar, elli milisaniye civarı gecikmeyle geniş bant interneti gökyüzünden verebilir. Yeni standartlar, normal telefonların doğrudan uyduya bağlanmasını da mümkün kılmaya başlıyor.

### 10.6 Spektrum: Görünmez Anayasa (0:54)

Bütün bu sistemlerin paylaştığı görünmez bir kaynak var: elektromanyetik spektrum. Spektrum tükenmez değildir; frekanslar birbirine karışmadan kullanılmak zorundadır. Bu yüzden ülkelerde düzenleyici kurumlar, Türkiye'de BTK, Amerika'da FCC, uluslararası düzeyde ise ITU, hangi bandın hangi hizmete, lisanslı mı yoksa lisanssız mı tahsis edileceğini belirler. Lisanslı bantlar açık artırmalarla operatörlere verilirken, 2,4 ve 6 gigahertz gibi lisanssız bantlarda kurallara uyan herkes kablosuz cihaz üretebilir. Girişim yönetimi, koruma bantları ve spektrum maskeleri bu düzenin polisidir. Kablosuz kapasiteyi artırmanın üç yolu vardır: daha verimli modülasyon ve kodlama, daha çok anten ve hüzme, daha küçük ve yoğun hücreler. Spektrum kıt olduğu için asıl yarış, onu bit başına en verimli kullanmaktır.

### Mini Test — Bölüm 10

**S1. Wi-Fi’da CSMA/CA’da “gizli terminal” problemi nedir ve RTS/CTS bunu nasıl hafifletir?**
- A) Bir istasyon diğerinin yayınını duyamadan erişim noktasına gönderir; RTS/CTS, gönderim öncesi ortamı sanal olarak rezerve eder.
- B) İki cihaz aynı anda yalnızca Ethernet kablosunda çarpışır; RTS/CTS kabloyu kilitler.
- C) Erişim noktası çok fazla cihaz görünce yayını durdurur; RTS/CTS cihazları gruplar.
- D) Kanal genişliği küçülür; RTS/CTS kanalı genişletir.

*Doğru: A — A ve C birbirini duymuyorsa ikisi de B’ye aynı anda gönderebilir. A, B’den RTS ile izin ister; B’nin yanıtı olan CTS’yi C de duyarak NAV ile ortamı sanal olarak meşgul işaretler ve bekler.*

**S2. 5G NR’de 64T64R massive MIMO ve hüzmeleme neden özellikle mmWave (FR2) için kritiktir?**
- A) mmWave’de yol kaybı çok yüksektir; dar hüzmele dizi kazancı ve yönsel kazanç sağlayarak bu kaybı telafi eder.
- B) mmWave sinyalleri binalardan kolayca geçtiği için hüzmeleme gerekmez.
- C) mmWave yalnızca düşük hızlı IoT cihazlarında kullanılır.
- D) Hüzmeleme alt taşıyıcı sayısını artırarak bant genişliğini iki katına çıkarır.

*Doğru: A — 28 GHz’de 3,5 GHz’e göre serbest uzay kaybı belirgin daha yüksektir (~18 dB daha fazla) ve nüfuz zayıftır. Çok elemanlı faz dizileri hedefe enerji odaklayarak (dizi kazancı + dar hüzme) hem bütçeyi kapatır hem de çok kullanıcılı uzaysal çoğullama sağlar.*

## Bölüm 11 — Uçtan Uca

*UÇTAN UCA · Link bütçesinden telemetriye, TLS’ten kuantum sonrası kriptografiye, standartlardan EMC ve bit başına enerjiye: teoriyi sahaya indirmek.*

**4 sahne · 3:31**

### 11.1 Link Bütçesi: Bir Hattın Anatomisi (0:51)

Bir kablosuz bağlantının çalışıp çalışmayacağını ve ne kadar hızlı olacağını anlamanın yolu, gücü vericiden alıcıya bir muhasebe defteri gibi izlemektir. Vericinin otuz dBm çıkışına sekiz dBi anten kazancı ekleyin: EIRP otuz sekiz dBm. Sinyal üç buçuk gigahertzte beş yüz metre ilerlerken serbest uzay yol kaybı yaklaşık doksan yedi desibel olur; alınan güç eksi elli dokuz dBm'e düşer. Alıcıda yüz megahertzlik bant ve yedi desibel gürültü sayısıyla termal gürültü tabanı eksi seksen yedi dBm'dir. Aradaki fark, yani SNR, yirmi sekiz desibeldir. Shannon formülüne koyduğumuzda yaklaşık saniyede sıfır virgül dokuz gigabitlik bir kapasite sınırı görürüz. Gerçek sistemde bunun altında kalırız; çünkü kodlama, kontrol yükü, yağmur, bina ve gölgelenme payları vardır.

### 11.2 Telemetri: Ağın Sinir Sistemi (0:53)

Büyük bir ağı ayakta tutan şey yalnızca iyi tasarım değil, sürekli ölçümdür. Telemetri, ağdaki cihazların durumunu, sayaçlarını, gecikmelerini ve hatalarını merkeze akıtan sinir sistemidir. Eski yöntem SNMP, cihazları dakikalarda bir yoklar; modern akış telemetrisi ise model tabanlı gNMI aboneliğiyle saniyenin altında, hatta yüz milisaniye aralıklarla veri akıtır. Akış kayıtları IPFIX veya NetFlow ile hangi trafiğin nereye gittiğini özetler; loglar olayları, dağıtık izler ise bir isteğin mikroservisler arasındaki yolculuğunu gösterir. Bu veriler zaman serisi veritabanlarına akar, panolar ve alarmlar besler. Yapay zekâ destekli otomasyon, anomaliyi fark edip trafiği yedek yola yönlendirebilir. Ölçemediğiniz şeyi yönetemezsiniz; ama telemetrinin kendisi de bant ve işlemci maliyeti demektir.

### 11.3 Güven: TLS, PKI ve Kuantum Tehdidi (0:52)

İnternet'te veri göndermek, açık bir meydanda kartpostal okumak gibidir; her yönlendirici paketi görebilir. TLS 1.3, bu yolculuğu güvenli hale getirmek için istemci ve sunucunun bir el sıkışmayla geçici bir anahtar üretmesini sağlar. Sunucu, sertifika yetkililerinin imzaladığı bir sertifika zinciriyle kimliğini kanıtlar; el sıkışmadan sonra veri şifrelenir ve bütünlüğü kriptografik etiketle korunur. Bugünün güvenliği büyük ölçüde çarpanlara ayırma ve eliptik eğri ayrık logaritması gibi matematik problemlerinin zorluğuna dayanır. Ne var ki yeterince büyük bir kuantum bilgisayar, Shor algoritmasıyla bu problemleri çözebilir. "Şimdi kaydet, sonra çöz" saldırılarına karşı NIST, 2024'te kafes tabanlı ML-KEM ve ML-DSA ile özet tabanlı SLH-DSA standartlarını yayımladı. Geçiş, hibrit anahtar değişimiyle başladı bile.

### 11.4 Standartlar, EMC ve Enerji (0:55)

Bütün bu parçaların birlikte çalışması tesadüf değil. IEEE 802.3 Ethernet'ten 802.11'e, 3GPP hücresel sistemlere, IETF internet protokollerine, ITU-T ve ITU-R ise telekom ve spektruma yön verir. Standartlar ortak dili kurar; sertifikasyon ve test kuruluşları uyumu denetler. Elektromanyetik uyumluluk ise cihazların hem başkalarını bozmamasını hem de bozulmaya dayanmasını sağlar: ekranlama, filtreleme, doğru topraklama ve spektrum maskeleri. Son muhasebe ise enerjidir. Bir biti taşımanın termodinamik bir bedeli vardır; optik bağlantılarda bit başına onlarca pikojoule, makro hücrelerde ise yüz binlerce kat fazlası harcanır. Veri merkezlerinde güç kullanım etkinliği, baz istasyonlarında uyku modları ve yenilenebilir enerji, mühendisliğin yeni performans ölçütleridir.

### Mini Test — Bölüm 11

**S1. 3,5 GHz’de 500 m için FSPL ≈ 97,3 dB, EIRP = 38 dBm, alıcı anten kazancı 0 dBi ise alınan güç ve 100 MHz / NF 7 dB için termal gürültü tabanı nedir?**
- A) −59,3 dBm ve −87 dBm
- B) −69,3 dBm ve −77 dBm
- C) −49,3 dBm ve −97 dBm
- D) −59,3 dBm ve −97 dBm

*Doğru: A — P_rx = EIRP − FSPL + G_r = 38 − 97,3 + 0 = −59,3 dBm. N = −174 + 10log₁₀(100×10⁶) + 7 = −174 + 80 + 7 = −87 dBm. SNR = 27,7 dB.*

**S2. NIST’in Ağustos 2024’te yayımladığı FIPS 203 (ML-KEM) ve FIPS 204 (ML-DSA) standartları neyi çözer?**
- A) Kuantum bilgisayarların Shor algoritmasıyla RSA/ECC’yi kırmasına karşı, klasik bilgisayarlarda çalışan kuantum sonrası kriptografiyi (PQC)
- B) Yalnızca kuantum donanımı gerektiren QKD anahtar dağıtımını
- C) Fiberdeki kromatik dispersiyonu
- D) 5G’de mmWave yol kaybını

*Doğru: A — ML-KEM (CRYSTALS-Kyber kökenli), ML-DSA (Dilithium) ve SLH-DSA (SPHINCS+) kuantum sonrası kriptografi standartlarıdır; kafes/özet tabanlı matematikle klasik cihazlarda yazılım güncellemesiyle çalışır. QKD ayrı bir fiziksel teknolojidir.*

## Bölüm 12 — Yarının Ağı

*YARININ AĞI · 800G ve 1,6T Ethernet’ten 6G’ye, kuantum iletişiminden bütün yolculuğun on ilkesine ve öğrenme haritasına.*

**4 sahne · 3:40**

### 12.1 Bugünün Ölçeği: 800G ve Coherent Işığın Çağı (1:02)

Bugün geldiğimiz noktayı tek bir sayıyla anlatmak gerekirse: sekiz yüz gigabit. IEEE 802.3df, 2024'te 800 gigabitlik Ethernet'i standartlaştırdı; 2026'nın sonunda onaylanan 802.3dj ise şerit başına iki yüz gigabit ile 800 gigabit ve 1,6 terabit Ethernet'in kapısını açtı. Bu hızların arkasında dört seviyeli PAM-4 modülasyonu, iki yüz gigabiti aşan SerDes devreleri, güçlü Reed-Solomon ileri hata düzeltmesi ve giderek yaygınlaşan eş-paketli optikler var. Uzun mesafede ise 400ZR ve ZR+ gibi takılabilir eşevreli modüller, çift polarizasyonlu QAM ve DSP ile tek dalga boyunda yüzlerce gigabiti taşıyor. C ve L bantlarında seksenin üzerinde dalga boyuyla tek bir fiber çifti onlarca terabit kapasiteye ulaşıyor. Veri merkezleri artık dev bir optik ağ olarak tasarlanıyor; çünkü yapay zekâ çağında hesaplama kadar, hesaplamanın çevresindeki veri hareketi de belirleyici.

### 12.2 5G-Advanced & 6G: Hava Arayüzü Yeniden Düşünülürken (0:56)

Beşinci nesil henüz olgunlaşırken, 3GPP Release 18 ile 5G-Advanced dönemi başladı: Yapay zekâ destekli radyo yönetimi, düşük karmaşıklıklı RedCap cihazları, uydu bağlantısı ve enerji tasarrufu. Bir sonraki sıçrama ise 6G. ITU-R'in 2030 ve sonrası için çerçevesini çizdiği 6G'de aday teknolojiler arasında yüz ile üç yüz gigahertz arasındaki terahertz ve alt-terahertz bantlar, yansıtıcı akıllı yüzeyler, haberleşme ve algılamanın aynı dalgayla yapıldığı ortak algılama-iletişim, yapay zekâ ile uçtan uca tasarlanmış hava arayüzü ve yerel olmayan uydu-yüksek platform ağları var. Ama fizik acımasızdır: Terahertz dalgalar bir yaprak kadar kolay engellenir, enerji verimliliği ve maliyet ciddi sınavdır. 6G bir hız yarışından çok, fiziksel dünya ile dijital dünyayı, algılama, hesaplama ve iletişimi tek bir sistemde birleştirme arayışıdır.

### 12.3 Kuantum: Bitin En Derin Sırrı (0:54)

Klasik bir bit ya sıfırdır ya bir. Kuantum biti, yani kübit ise sıfır ve birin karmaşık katsayılı üst üste binmesi olabilir; ölçtüğünüzde tek bir sonuca çöker. İki kübit dolanık hale getirildiğinde, tek tek ölçüm sonuçları rastgele görünse bile aralarında kusursuz korelasyonlar vardır. Kuantum anahtar dağıtımı, bu fikri güvenli anahtar üretmek için kullanır. BB84 protokolünde Alice, tek fotonları farklı kutuplama tabanlarında gönderir; Bob ölçer ve bazı tabanları açık kanaldan karşılaştırırlar. Bir dinleyici Eve fotonları ölçerse kuantum durumlarını bozar; bu da hata oranını yükseltir ve yakalanır. Ancak fotonlar kaybolur, yükseltilemez; uzun mesafe için güvenilir düğümler veya henüz olgunlaşmamış kuantum tekrarlayıcılar gerekir. Bu yüzden QKD bugün niş bir teknolojidir; kuantum sonrası kriptografi ise çoktan standartlaştı.

### 12.4 Büyük Sentez: On İlke ve Yolun Devamı (0:48)

Şimdi başladığımız yere dönelim: ekrana değen bir parmağa. Gördük ki bilgi fiziksel bir temsil ister: yük, akım, elektromanyetik alan, foton. Gürültü ve bant genişliği her kanalın iki temel kısıtıdır. Fourier ve doğrusal sistemler, sinyalleri anlamanın ortak dilidir. Modülasyon ve kodlama, güç, bant ve karmaşıklık arasında bilinçli bir ödünleşimdir. Shannon sınırı pazarlık kabul etmez; iyi kodlar ona yaklaşır. Her dijital sistemin altında analog bir fizik yatar. Katmanlar karmaşıklığı yönetir, kaynak paylaşımı ölçek yaratır. Standartlar ve ölçüm olmadan güvenilir ağ olmaz. Ve her yeni nesil, fizik, matematik ve sistem mühendisliğinin yeni bir sentezidir. Öğrenmeye devam edin; bağlanmak, doğayı anlamanın başka bir adıdır.

### Mini Test — Bölüm 12

**S1. 5G NR’de alt taşıyıcı aralığı 120 kHz seçildiğinde bir slot süresi ve bu seçimin temel gerekçesi nedir?**
- A) 0,125 ms; yüksek Doppler ve düşük gecikmeli mmWave (FR2) senaryolarına uyum
- B) 1 ms; yalnızca kırsal kapsama için
- C) 0,5 ms; yalnızca NB-IoT için
- D) 120 ms; uydu gecikmesini telafi etmek için

*Doğru: A — T_slot = 1 ms / 2^μ; Δf = 120 kHz = 2³·15 kHz → μ=3 → 0,125 ms. Geniş alt taşıyıcı aralığı sembol süresini kısaltır, yüksek Doppler’e ve hızlı hüzme/geri besleme gerektiren FR2’ye uygundur; bedeli daha kısa CP süresi ve daha düşük spektral verimdir.*

**S2. BB84 QKD’de Eve’in fotonları ölçmesi neden yakalanır ve QKD ile PQC arasındaki temel fark nedir?**
- A) Eve’in ölçümü kuantum durumlarını bozarak QBER’i yükseltir; QKD fiziksel fotonlarla anahtar dağıtır, PQC ise klasik bilgisayarlarda çalışan kuantum sonrası matematiksel algoritmalardır.
- B) Eve’in ölçümü fotonları güçlendirir; QKD yazılımla çalışır, PQC ise kuantum donanımı ister.
- C) BB84’te dinleme hiç fark edilmez; ikisi de aynı algoritmadır.
- D) QKD RSA’nın yerine geçer; PQC yalnızca kuantum bilgisayarlarda çalışır.

*Doğru: A — Kuantum mekaniğinde bilinmeyen bir kuantum durumunu ölçmek onu bozar (no-cloning’in sonucu). Eve’in yanlış taban ölçümleri Bob’un bitlerinde ~%25’e varan hata üretir; taraflar örnekledikleri QBER ~%11’i aşarsa anahtarı iptal eder. QKD fiziksel bir anahtar dağıtım teknolojisidir; PQC ise klasik makinelerde çalışan kafes/özet tabanlı kriptografidir.*

---

*Toplam seslendirme süresi: 48:14 (2894.0 sn). Bu metin `src/data/chapters/ch00.js`–`ch12.js` dosyalarından üretilmiştir.*
