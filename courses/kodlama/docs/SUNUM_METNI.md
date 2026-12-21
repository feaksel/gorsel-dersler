# Sunum Metni — Sıfırdan Kodlamaya: Hamming'den LDPC'ye

> Bu dosya `src/data/chapters/chXX.js` içindeki anlatım metinlerinden otomatik üretilmiştir: 13 bölüm, 56 sahne, 26 quiz sorusu.
> Seslendirme metni `script/narration.json` dosyasındadır (`npm run audio:extract`); süreler `public/audio/manifest.json` içinde sahne bazında tutulur.

## Bölüm haritası

| # | Bölüm | Sahneler | Lab |
|---|---|---|---|
| 00 | Neden Kodluyoruz? | 3 (243 kelime) | — |
| 01 | Bilgi, Entropi ve Kapasite | 4 (359 kelime) | BER & AWGN Kanalı |
| 02 | Doğrusal Blok Kodlar | 5 (520 kelime) | Hamming Kodlayıcı & Sendrom Düzeltici |
| 03 | Hamming ve Sendrom Çözme | 4 (387 kelime) | Hamming Kodlayıcı & Sendrom Düzeltici |
| 04 | Galois Cisimleri ve Reed-Solomon | 5 (529 kelime) | Reed-Solomon & GF(2⁸) |
| 05 | Evrişimli Kodlar ve Viterbi | 5 (508 kelime) | Evrişimli Kod & Viterbi Çözücü |
| 06 | Turbo Kodlar | 4 (403 kelime) | — |
| 07 | LDPC Kodları | 5 (540 kelime) | LDPC İnanç Yayılımı |
| 08 | Polar Kodlar | 5 (511 kelime) | Polar Kod & SC/SCL |
| 09 | HARQ, Interleaving ve Rate Matching | 4 (390 kelime) | — |
| 10 | Modülasyon ve Kodlama Birlikte | 4 (434 kelime) | BER & AWGN Kanalı |
| 11 | Kod Kazancı ve BER Analizi | 4 (432 kelime) | BER & AWGN Kanalı |
| 12 | Donanımda Kodlayıcılar | 4 (389 kelime) | — |

## Laboratuvarlar

- **01 · Hamming Kodlayıcı & Sendrom Düzeltici** (Bölüm 03): Gerçek veri bitlerini Hamming(7,4) ve genişletilmiş SECDED (8,4) kodlarıyla kodlayın; bit hatalarını sendromla bulun, düzeltin ve çift hataların nasıl yakalandığını izleyin.
- **02 · BER & AWGN Kanalı** (Bölüm 01): Gerçek bit dizilerini AWGN gürültüsüne sokup kodlayıp çözerek BER eğrilerini canlı üretin: kodlanmamış BPSK, Hamming(7,4), evrişimli (7,5) sert ve yumuşak Viterbi ile Shannon sınırını karşılaştırın.
- **03 · Evrişimli Kod & Viterbi Çözücü** (Bölüm 05): Kısıt uzunluğu K ve üretici polinomları seçin; gerçek girdi bitleriyle kafes diyagramını açın. Hatalı alınan çerçeveyi Viterbi algoritmasının katman katman nasıl çözdüğünü ve yumuşak kararın kazancını izleyin.
- **04 · Reed-Solomon & GF(2⁸)** (Bölüm 04): GF(256) üzerinde toplama, çarpma, üs alma ve ters almayı canlı çalıştırın; RS(255,223) kodunu gerçek baytlarla kodlayıp rastgele hataları Berlekamp-Massey, Chien ve Forney adımlarıyla düzeltin.
- **05 · LDPC İnanç Yayılımı** (Bölüm 07): 20 değişken ve 12 denetim düğümlü, çevresi 6 olan (20,8) LDPC kodunu gerçek bitlerle kodlayın. Tanner çizgesi üzerinde inanç yayılımının her yinelemesini izleyin; mesajlar kenarlarda dolaşırken hataların nasıl eridiğini görün.
- **06 · Polar Kod & SC/SCL** (Bölüm 08): Kanal kutuplaşmasını izleyin: N kopya BEC/BSC kanalı iyi ve kötü kanallara ayrışır. Güvenilir konumlara bilgi bitlerini koyup gerçek çerçeveleri ardışık iptal (SC), liste (SCL) ve CRC yardımlı liste (CA-SCL) çözücülerle deneyin.

## Tarihçe durakları

- **1948 — Shannon: Enformasyon Teorisi**: Claude Shannon, “A Mathematical Theory of Communication” makalesiyle bit, entropi ve kanal kapasitesini tanımladı. Kapasiteye ulaşan kodların var olduğunu kanıtladı ama nasıl kurulacağını açık bıraktı.
- **1950 — Hamming: İlk Hata Düzelten Kod**: Richard Hamming, Bell System Technical Journal’daki “Error Detecting and Error Correcting Codes” makalesiyle Hamming(7,4)’ü ve Hamming uzaklığını verdi. Aynı dönemde erken elektronik bilgisayarlar (ENIAC vb.) güvenilir bellek ve veri yolları için kodlara ihtiyaç duyuyordu.
- **1960 — Reed–Solomon: Cebirsel Kodlar**: Irving Reed ve Gustave Solomon, “Polynomial Codes over Certain Finite Fields” ile sonlu cisimler üzerinde çalışan, patlama hatalarına dayanıklı MDS kodlarını tanıttı. Yıllar sonra CD, DVD, uydu ve derin uzayın standardı olacaklardı.
- **1962 — Gallager: LDPC Kodları**: Robert G. Gallager, MIT doktora çalışmasını “Low-Density Parity-Check Codes” adıyla yayımladı: seyrek H matrisi, düzenli (dv, dc) tasarımı ve mesaj geçişli çözücü. Hesap gücü yetmediği için fikir 1990’lara dek uykuda kaldı.
- **1967 — Viterbi Algoritması**: Andrew J. Viterbi, kafes üzerinde en olası yolu durum sayısıyla doğrusal karmaşıklıkla bulan dinamik programlama algoritmasını yayımladı. Yumuşak kararla birleşince uydu modemlerinin ve derin uzayın vazgeçilmezi oldu.
- **1968–69 — Berlekamp–Massey, Chien, Forney**: Elwyn Berlekamp ve James Massey hata bulucu polinomu en kısa LFSR olarak çözerken; Robert Chien kök aramasıyla hata konumlarını, David Forney hata büyüklüklerini hesapladı. Reed–Solomon böylece pratikte çözülebilir oldu.
- **1977 — Voyager: RS + Evrişimli Kod**: Voyager 1 ve 2, 1977’de fırlatıldı. K=7, oran 1/2 (171,133)₈ evrişimli iç kod ve Viterbi çözücü tüm görevde çalıştı; 1986 Uranüs ve 1989 Neptün karşılaşmalarında dışta serpiştirilmiş RS(255,223) devreye girdi.
- **1982 — CD ve CIRC: RS Günlük Hayatta**: Philips ve Sony’nin Compact Disc standardı, çapraz geçmeli iki Reed–Solomon katmanı (CIRC: RS(32,28) ve RS(28,24)) ile parmak izi ve çizik hatalarını bastırdı. DVD daha sonra (208,192)×(182,172) RS çarpım kodunu kullandı.
- **1993 — Turbo Kodlar: Sınıra 0,5 dB**: Claude Berrou, Alain Glavieux ve Punya Thitimajshima, ICC 1993 Cenevre’de paralel birleştirilmiş iki RSC kodlayıcı ve yinelemeli yumuşak çözümlemeyle 10⁻⁵ BER’e 0,7 dB’de ulaştı. Kodlama dünyası bir gecede değişti.
- **1996 — LDPC Yeniden Keşfediliyor**: David MacKay–Radford Neal ve Michael Sipser–Daniel Spielman, Gallager’ın unutulmuş kodlarının turbo kodlara denk, hatta bazı rejimlerde daha iyi performans verdiğini gösterdi. 2001’de düzensiz LDPC ve yoğunluk evrimiyle eşikler kapasiteye indi.
- **2003 — DVB-S2: BCH + LDPC Standardı**: ETSI DVB-S2 standardı, dışta BCH ve içte 64 800 / 16 200 bitlik LDPC bloklarıyla uydu yayıncılığında Shannon sınırına ~1 dB yaklaştı; on bir kod oranı ve QPSK’dan 32APSK’ya modülasyonlar getirdi.
- **2009 — Arıkan: Polar Kodlar**: Erdal Arıkan, “Channel Polarization” makalesiyle (IEEE Trans. Inf. Theory 55(7): 3051–3073) kanal kutuplaşmasına dayanan, açık yapıda ve düşük karmaşıklıkla kapasiteye ulaşan ilk kod ailesini tanıttı. 2010 IEEE IT Society Paper Award, 2018 Hamming Madalyası ve 2019 Shannon Ödülü’yle onurlandırıldı.
- **2016 — 3GPP 5G NR Kararı: LDPC + Polar**: 3GPP RAN1 çalışmalarında eMBB veri kanalları için LDPC, kontrol kanalları için Polar kodlar seçildi. Böylece 2009’un teorik buluşu, on yıl içinde küresel bir hava arayüzü standardının parçası oldu.
- **2018 — 5G NR İlk Tam Sürüm**: 3GPP Release 15 ile 5G NR standardı tamamlandı. Veri (PDSCH/PUSCH) LDPC BG1/BG2 + HARQ IR; kontrol (PBCH, PDCCH, UCI ≥12 bit) Polar + CA-SCL; küçük UCI Reed–Muller/simpleks kodlarıyla taşınıyor.
- **2020’ler — Wi-Fi 7, SSD ve 6G Araştırması**: Wi-Fi 7 (802.11be) 4096-QAM ve LDPC’yi; SSD denetleyicileri yüzlerce yinelemeli yumuşak LDPC’yi; 5G-Advanced ve 6G çalışmaları PAC kodları ve düşük gecikmeli polar türevlerini gündeme taşıdı. Yarış sürüyor.

---

## Bölüm 00 — Neden Kodluyoruz?

*Her kanal kusurludur; güvenilir iletişim, gürültünün içinden doğru biti yeniden inşa etme sanatıdır.*  
Lab: —

### Sahne 1 — Sinyalin İçindeki Hata `ch00-s1` (87 kelime)

Telefonunuzla çektiğiniz bir fotoğrafı düşünün: milyonlarca bit, bir radyo dalgasına, bir bakır kabloya ya da cam fibere biner. Yol boyunca gürültü, girişim, sönümleme ve donanım kusurları her biti tehdit eder. Bir bitin sıfırdan bire dönmesi, küçücük bir kıvılcım, arkadaki bütün mesajı anlamsız bir gürültüye çevirebilir. Yine de banka havaleleri, uzay sondası fotoğrafları ve yapay zekâ modelleri güvenle hedefe ulaşır. Bunun sırrı şans değil, matematiktir: veriye bilinçli olarak eklenen artıklık ve onu geri kazanmanın kesin kuralları. Bu derse kanal kodlama denir. Şimdi gürültünün içinden doğru biti çıkarmayı öğreneceğiz.

### Sahne 2 — Artıklık ve Kod Kazancı `ch00-s2` (81 kelime)

Kodlamanın tek cümlesi şudur: değerli veriyi korunmasız göndermek yerine, ona akıllıca eklenmiş artıklıkla birlikte gönder. Bir kargo paketini korumak için nasıl koruma köpüğü kullanıyorsak, kanal kodlayıcı da veriye denetim bitleri ekler. Bedeli açıktır: gönderilen bit sayısı artar, yani kod oranı birden küçülür. Ödülü ise kod kazancıdır: aynı hata oranına çok daha düşük güçle ulaşmak ya da aynı güçle neredeyse hatasız iletişim kurmak. Claude Shannon 1948'de bu değiş tokuşun evrensel sınırını çizdi. Hamming'den LDPC'ye bütün kodlar, bu sınıra yaklaşma yarışının farklı stratejileridir.

### Sahne 3 — Hamming'den LDPC'ye Harita `ch00-s3` (75 kelime)

Önümüzdeki yolculuk beş büyük fikirden geçiyor. Önce bilginin ve gürültünün ölçüsünü, entropiyi ve kanal kapasitesini kuracağız. Sonra doğrusal blok kodlarla tanışacak, Hamming kodunun sendromla tek hatayı nasıl bulduğunu göreceğiz. Ardından Galois cisimleri üzerinde çalışan Reed-Solomon kodlarıyla patlama hatalarına, evrişimli kodlar ve Viterbi çözücüyle zaman içinde akan belleğe ineceğiz. Turbo, LDPC ve Polar kodlarla kapasiteye yaklaşan yinelemeli ve kutuplaştırıcı yöntemleri, sonunda da 5G NR, Wi-Fi ve derin uzay gibi gerçek sistemlerde bu kodların nasıl birleştiğini göreceğiz.

### Mini test (Bölüm 00)

**S1. Kanal kodlamada veriye eklenen “artıklık” (redundancy) ne sağlar?**

- A) Gönderilen bit sayısını azaltarak hızı artırır.
- B) Alıcının gürültünün bozduğu bitleri sezmesi ve düzeltmesi için ek bilgi sağlar. ✓
- C) Kanalın gürültüsünü fiziksel olarak yok eder.
- D) Şifreleme anahtarı üreterek veriyi gizler.

*Doğru cevap: B. Açıklama: Artıklık, denetim bitleri biçiminde eklenen kontrollü fazlalıktır. Hızı düşürür ama alıcıya tutarlılık denetimi ve hata düzeltme imkânı verir; gürültüyü fiziksel olarak ortadan kaldırmaz.*

**S2. Kod oranı R = k/n küçüldükçe (daha düşük oranlı kod seçildikçe) tipik olarak ne olur?**

- A) Düzeltme yeteneği artar, ancak aynı bilgi için daha çok kanal biti harcanır. ✓
- B) Düzeltme yeteneği azalır, kanal biti tüketimi de azalır.
- C) Kod oranı hata düzeltme gücünü hiç etkilemez.
- D) Gönderilen toplam bit sayısı k değerinden bağımsız kalır.

*Doğru cevap: A. Açıklama: R = k/n; n kanal biti içinde k bilgi biti taşınır. Oran düştükçe her bilgi biti için daha fazla denetim biti harcanır, bu da genellikle daha güçlü düzeltme demektir.*


---

## Bölüm 01 — Bilgi, Entropi ve Kapasite

*Belirsizliği bitlerle ölçmek, gürültünün izin verdiği en yüksek hızın sınırını çizmek.*  
Lab: BER & AWGN Kanalı

### Sahne 1 — Sürpriz Ölçüsü: Entropi `ch01-s1` (80 kelime)

Bir mesajın ne kadar bilgi taşıdığını nasıl ölçeriz? Shannon'ın 1948'deki cesur cevabı: bilgi, belirsizliğin azalmasıdır. Az olası bir olayın gerçekleşmesi çok sürpriz yaratır; sürprizin ölçüsü eksi logaritma iki tabanında olasılıktır. Yazı tura atışı bir bit, dört eşit olasılıklı sembolden biri iki bit taşır. Olasılıklarla ağırlıklandırılmış ortalama sürprize entropi denir: H eşittir eksi toplam p çarpı logaritma iki tabanında p. Entropi, kaynağın sıkıştırılamaz çekirdeğidir; ortalama olarak bundan daha az bitle onu kayıpsız temsil edemezsiniz. Verimli kodlamanın ilk dersi, önce kaynağı tanımaktır.

### Sahne 2 — Gürültü ve Çapraz Olasılık `ch01-s2` (87 kelime)

Şimdi işin içine gürültü giriyor. En temel kanal modeli ikili simetrik kanaldır: gönderilen her bit, p olasılıkla ters döner, diğerlerine dokunulmaz. Bu kanalın kapasitesi, bir kullanımda taşınabilecek en yüksek güvenilir bilgi miktarıdır: C eşittir bir eksi H(p). Hata olasılığı yüzde bir ise H(p) yaklaşık 0,08 bit çıkar ve kapasite 0,92 bitten biraz düşüktür. Hata oranı yüzde on bire tırmandığında kapasite yarıya iner; yüzde ellide ise sıfırdır, çünkü çıktı girişten tamamen bağımsızdır. Gürültü arttıkça kanalın bilgi taşıma yeteneği azalır, ama sıfır olmadan önce hâlâ kullanılabilir bir alan kalır.

### Sahne 3 — Shannon Sınırı: AWGN ve Kapasite `ch01-s3` (99 kelime)

İkinci büyük sınır, bant sınırlı gauss gürültülü kanal içindir. Shannon-Hartley teoremi der ki: kapasite, bant genişliği B çarpı logaritma iki tabanında bir artı SNR'dır. Burada SNR doğrusal orandır. Yirmi desibelde SNR yüz olur; logaritma iki tabanında yüz bir yaklaşık altı virgül yedi verir, yani her hertz saniyede altı virgül yedi bit taşır. Peki enerji sınırı nerede? Bit başına harcanan enerjiyi gürültü yoğunluğuna bölüp Eb bölü N sıfır dersek, bant genişliği sonsuza giderken bile hatasız iletişim için bu oranın ln 2, yani yaklaşık eksi bir virgül elli dokuz desibelin altına inemeyeceği ortaya çıkar. Bu sayı, bütün kodların yarıştığı mutlak tabandır.

### Sahne 4 — Kod Oranı ve Sınırın Anlamı `ch01-s4` (93 kelime)

Kapasite bir varış noktası değil, bir vaattir: bit oranı kapasiteden küçükse, blok uzunluğunu büyüterek hata olasılığını istenildiği kadar küçülten bir kod vardır. Ama teorem kodun nasıl kurulacağını söylemez. Kod oranı R eşittir k bölü n, yani n kanal bitinde kaç bilgi biti taşındığını verir. Yarım oranlı bir kod, her bilgi biti için iki kanal biti harcar. Bunun karşılığında aynı hata oranına daha düşük Eb bölü N sıfır ile ulaşır; bu farka kod kazancı denir. Shannon'dan sonra araştırmacılar kırk yılı aşkın süre bu sınıra yaklaşan pratik kodlar aradı. Şimdi bu arayışın duraklarına inmeye başlıyoruz.

### Mini test (Bölüm 01)

**S1. İkili simetrik kanalda bit hata olasılığı p = 0,11 ise kanal kapasitesi C = 1 − H(p) yaklaşık kaçtır? (H(0,11) ≈ 0,5)**

- A) 0,11 bit/kanal kullanımı
- B) 0,50 bit/kanal kullanımı ✓
- C) 0,89 bit/kanal kullanımı
- D) 1,00 bit/kanal kullanımı

*Doğru cevap: B. Açıklama: H(0,11) ≈ 0,50 bit olduğundan C = 1 − 0,50 = 0,50 bit/kanal kullanımıdır. Hata oranı yükseldikçe kapasite düşer; p = 0,5’te sıfır olur.*

**S2. Bant genişliği 20 MHz ve SNR = 20 dB olan bir kanalın Shannon-Hartley kapasitesi yaklaşık nedir? (log₂(101) ≈ 6,66)**

- A) Yaklaşık 66,6 Mbit/s
- B) Yaklaşık 133 Mbit/s ✓
- C) Yaklaşık 266 Mbit/s
- D) Yaklaşık 2 Gbit/s

*Doğru cevap: B. Açıklama: SNR_dB = 20 → doğrusal SNR = 100. C = 20×10⁶ × log₂(1+100) = 20×10⁶ × 6,66 ≈ 133 Mbit/s. Spektral verim η ≈ 6,66 bit/s/Hz olur.*


---

## Bölüm 02 — Doğrusal Blok Kodlar

*Bitleri bir vektör uzayının elemanları gibi görmek: üretici matris, parite denetimi ve minimum mesafe.*  
Lab: Hamming Kodlayıcı & Sendrom Düzeltici

### Sahne 1 — GF(2): İki Elemanlı Dünya `ch02-s1` (91 kelime)

Kodlama teorisinin en güzel sadeleştirmesi, bitleri iki elemanlı bir cisimde, yani GF(2)'de sayılara benzetmektir. Bu dünyada toplama özel veya, yani XOR'dur; bir artı bir sıfır eder. Çarpma ise mantıksal ve işlemidir; sıfır çarpan her şeyi sıfırlar. Uzunluk n olan bütün bit dizileri bu cisim üzerinde n boyutlu bir vektör uzayı kurar. Bir kod kelimesinin Hamming ağırlığı, içindeki birlerin sayısıdır; iki kelime arasındaki Hamming uzaklığı ise birbirinden farklı bit konumlarının sayısıdır. Örneğin 10110 kelimesinin ağırlığı üçtür ve 01100 kelimesine uzaklığı da üçtür. Bütün doğrusal kodlar, bu basit vektör uzayı geometrisinin üzerine kurulur.

### Sahne 2 — Alt Uzay Olarak Kod `ch02-s2` (116 kelime)

Bir doğrusal blok kod, GF(2) üzerindeki n boyutlu uzayın k boyutlu bir alt uzayıdır. Bu yüzden kodda tam iki üzeri k tane kod kelimesi bulunur ve iki kod kelimesinin özel veya işlemiyle birleşimi de yine bir kod kelimesidir. Kodlayıcı, k bitlik mesajı bir k çarpı n boyutlu üretici matrisle çarparak n bitlik kod kelimesini üretir. Matrisin ilk k sütununu birim matris seçersek sistemli biçim elde ederiz: kod kelimesinin başında mesajın kendisi durur, sonuna parite sütunlarının ürettiği denetim bitleri eklenir. Örneğin iki bilgi bitinden üç parite biti üreten bir kodda, dört kod kelimesi vardır: 00000, 10110, 01011 ve 11101. Her biri en az üç bir içerir; bu yüzden tek bir hata bile bir kod kelimesini diğerine ulaştıramaz.

### Sahne 3 — Sendrom: Hatanın Parmak İzi `ch02-s3` (94 kelime)

Alıcıya gelen r vektörü, gönderilen c kod kelimesi ile hata vektörü e'nin XOR'udur. Alıcı c'yi bilmez ama bir parite denetim matrisi H vardır ve geçerli her kod kelimesi için c çarpı H'nin devriği sıfırdır. Dolayısıyla r çarpı H'nin devriği, yani sendrom s, yalnızca hataya bağlıdır: s eşittir e çarpı H'nin devriği. Sendrom sıfırsa ya hata yoktur ya da hata kendisi bir kod kelimesidir ve sezilemez. Sıfır değilse, sendrom H matrisinin sütunlarının bir doğrusal birleşimidir. H'nin sütunlarını hata konumlarının ikili adresi gibi tasarlarsak, sendrom doğrudan hangi bitin bozulduğunu söyler. Bu, Hamming'in parlak fikrinin cebirsel ifadesidir.

### Sahne 4 — Minimum Mesafe ve Küre Paketleme `ch02-s4` (111 kelime)

Bir doğrusal kodun düzeltme gücünü belirleyen tek sayı, sıfırdan farklı kod kelimelerinin en küçük ağırlığıdır: minimum mesafe d. Kod doğrusal olduğu için iki kod kelimesi arasındaki en küçük uzaklık da bu değere eşittir. d minimum mesafeli bir kod, en fazla d eksi bir bölü iki tabanı kadar bit hatasını kesin olarak düzeltir; d eksi bire kadar hatayı ise yalnızca sezer. Yarıçapı t olan Hamming kürelerini düşünürsek, kod kelimelerinin etrafındaki bu küreler üst üste binemez. Bu da küre paketleme sınırını verir: iki üzeri k çarpı toplam i sıfırdan t'ye kadar n seç i, iki üzeri n'den küçük veya eşit olmalıdır. Eşitlik sağlanıyorsa koda kusursuz denir; Hamming yedi dört tam böyle bir koddur.

### Sahne 5 — Denk Matris Cebiri `ch02-s5` (108 kelime)

Doğrusal kodların mühendislik güzelliği, karmaşık görünen işlemleri küçük matris çarpımlarına indirgemesidir. Sistemli üretici matris G eşittir birim matris ve parite matrisi P'nin yan yana yazılmasıdır. Bu durumda parite denetim matrisi H, P'nin devriği ile birim matrisin yan yana yazılmasıyla bedavaya elde edilir ve G çarpı H'nin devriği sıfırdır. Kodlayıcı yalnızca k çarpı n eksi k tane XOR kapısıyla gerçeklenebilir; alıcı ise sendromu n eksi k tane denklemle hesaplar. Minimum mesafeyi bulmanın bir yolu da H'nin sütunlarına bakmaktır: bir kod kelimesinin ağırlığı, sütunların hangi küçük alt kümesinin toplamının sıfır verdiğini söyler. En küçük doğrusal bağımlı sütun kümesinin boyutu, kodun minimum mesafesidir. Bu bakış, büyük kodları da kontrol etmeyi kolaylaştırır.

### Mini test (Bölüm 02)

**S1. İkili doğrusal bir (n, k) blok kodda kaç farklı kod kelimesi bulunur?**

- A) n × k
- B) 2ⁿ
- C) 2ᵏ ✓
- D) n + k

*Doğru cevap: C. Açıklama: Kod, GF(2) üzerinde k boyutlu bir alt uzay olduğundan tam 2ᵏ kod kelimesi içerir. Kod oranı R = k/n’dir.*

**S2. Minimum Hamming mesafesi d = 3 olan bir kod için hangisi doğrudur?**

- A) Hiçbir hatayı düzeltemez, yalnızca 3 hata sezer.
- B) En fazla 1 bit hatasını kesin düzeltir, en fazla 2 bit hatasını sezer. ✓
- C) En fazla 2 bit hatasını kesin düzeltir, 3 bit hatasını sezer.
- D) En fazla 3 bit hatasını kesin düzeltir.

*Doğru cevap: B. Açıklama: t = ⌊(d−1)/2⌋ = ⌊2/2⌋ = 1 bit düzeltilir; d−1 = 2 bite kadar hata ise kesin sezilir. d = 2t+1 kuralı buradan gelir.*


---

## Bölüm 03 — Hamming ve Sendrom Çözme

*1950’de tek bir bitin yerini ikili olarak söyleyen kusursuz kod: Hamming(7,4), genişletilmiş (8,4) ve SECDED.*  
Lab: Hamming Kodlayıcı & Sendrom Düzeltici

### Sahne 1 — Richard Hamming ve Durup Kalan Makine `ch03-s1` (91 kelime)

Bu hikâye bir öfkeyle başlar. Richard Hamming, Bell Laboratuvarları'ndaki röleli hesap makinesinin hata bulduğunda bütün işi durdurup kartları yeniden okumasından bıkmıştı. Kendine şu soruyu sordu: makine hatayı sezebiliyorsa, neden yerini de bulup düzeltemiyor? 1950'da yayımladığı makaleyle yalnızca bir kod değil, bütün kodlama teorisinin temel bir yapı taşını verdi. Hamming kodu, veri bitlerinin arasına yerleştirilen birkaç denetim bitiyle tek bir bitin bozulduğu her yerde o bitin tam adresini çıkarır. Üstelik bunu öyle verimli yapar ki, yedi bitlik dünyada oluşabilecek sekiz olasılığı, sekiz farklı sendromla eksiksiz eşler. Bu yüzden kusursuz kod diye anılır.

### Sahne 2 — Hamming(7,4) Kodlayıcı `ch03-s2` (99 kelime)

Hamming yedi dört kodunda dört bilgi biti, yedi bitlik kod kelimesine üç denetim bitiyle yayılır. Denetim bitleri numarası ikinin kuvveti olan konumlara, yani bir, iki ve dört numaralı yerlere yerleşir; bilgi bitleri ise üç, beş, altı ve yedi numaralı konumlara. Her denetim biti, konum numarasının ikili gösteriminde kendi biti bir olan bütün konumları çift yapar. Örneğin birinci denetim biti bir, üç, beş ve yedinci konumların XOR'unu sıfırlar. Mesaj 1011 ise birinci bilgi biti üçüncü konuma, ikincisi beşinci konuma, üçüncüsü altıncı konuma, dördüncüsü yedinci konuma gider. Hesaplar sonunda kod kelimesi 0110011 olur. Dikkat ederseniz her üç çiftlik denetimi de sağlanır.

### Sahne 3 — Sendromla Tek Bit Düzeltme `ch03-s3` (98 kelime)

Alıcı yedi bitlik bir kelime aldığında üç çiftlik denetimini yeniden hesaplar. Bunların sonucu üç bitlik sendromdur: sırasıyla bir, iki ve dört katsayılı denetimlerin çıktıları. Sendrom sıfırsa kelime geçerlidir. Sıfır değilse, üç bitin ikili değeri doğrudan bozulan konumun numarasını verir. Örneğin gönderilen 0110011 kelimesinin beşinci biti bozulup 0110111 alınırsa, sendromun bir ve dört bitleri bir, ikili biti sıfır çıkar; yani değer beştir. Alıcı beşinci biti ters çevirir ve kod kelimesini kusursuz geri kazanır. Sonra ilk, ikinci ve dördüncü konumlardaki denetim bitlerini atıp üçüncü, beşinci, altıncı ve yedinci konumlardan 1011 mesajını okur. Bütün bu işlem birkaç XOR kapısı kadar hızlıdır.

### Sahne 4 — Genişletilmiş Kod ve SECDED `ch03-s4` (99 kelime)

Tek hata düzeltmek çoğu uygulamada yeterli değildir; iki bitin birlikte bozulduğu fark edilmeden geçerse Hamming kodu yanlış bir kodu doğru sanabilir. Bunun için mevcut üç denetim bitine bir genel çiftlik biti eklenir: koddaki bütün bitlerin XOR'u sıfır olacak biçimde sekizinci bir bit daha konur. Böylece sekiz dört genişletilmiş Hamming kodu doğar ve en küçük mesafesi üçten dörde yükselir. Artık tek hata düzeltilir, çift hata ise kesinlikle yakalanır: sendrom sıfırdan farklı çıkıp genel çiftlik bozuk göründüğünde hata tek, genel çiftlik sağlam göründüğünde hata çifttir. Sunucu belleklerindeki ECC modülleri bu tek hata düzelt, çift hata sez mantığını, kısaca SECDED'i hâlâ kullanır.

### Mini test (Bölüm 03)

**S1. Hamming(7,4) sistemli düzende mesaj bitleri d₁d₂d₃d₄ = 1011 ise kod kelimesi (p₁,p₂,d₁,p₄,d₂,d₃,d₄) nedir?**

- A) 0110011 ✓
- B) 1011000
- C) 0111011
- D) 1100110

*Doğru cevap: A. Açıklama: p₁ = d₁⊕d₂⊕d₄ = 1⊕0⊕1 = 0; p₂ = d₁⊕d₃⊕d₄ = 1⊕1⊕1 = 1; p₄ = d₂⊕d₃⊕d₄ = 0⊕1⊕1 = 0. Yerleşim (p₁,p₂,d₁,p₄,d₂,d₃,d₄) → 0110011.*

**S2. Gönderilen 0110011 kod kelimesinin 5. biti bozulup 0110111 alınırsa sendrom (s₁,s₂,s₄) ve hatalı konum ne olur?**

- A) (0,0,0) — hata yok
- B) (1,1,0) — konum 3
- C) (1,0,1) — konum 5 ✓
- D) (0,1,1) — konum 6

*Doğru cevap: C. Açıklama: s₁ = r₁⊕r₃⊕r₅⊕r₇ = 0⊕1⊕1⊕1 = 1; s₂ = r₂⊕r₃⊕r₆⊕r₇ = 1⊕1⊕1⊕1 = 0; s₄ = r₄⊕r₅⊕r₆⊕r₇ = 0⊕1⊕1⊕1 = 1. Sendrom değeri 1 + 2·0 + 4·1 = 5 → 5. bit düzeltilir.*


---

## Bölüm 04 — Galois Cisimleri ve Reed-Solomon

*Bitler yerine baytlar, XOR’un ötesinde cisim aritmetiği: patlama hatalarına karşı cebirsel kalkan.*  
Lab: Reed-Solomon & GF(2⁸)

### Sahne 1 — Baytlar ve Patlama Hataları `ch04-s1` (109 kelime)

Hamming kodu tek bit hatalarında harikadır ama gerçek dünya tokat atmaz, patlama yapar. Bir CD çiziği, bir flaş bellekte bozulan hücre, bir kablosuz sönümleme aralığı art arda onlarca bitin birlikte bozulmasına yol açar. Tek bitlik kodu bu felaketten korumak zor ve verimsizdir. Reed ve Solomon'un 1960'taki dehası, bitleri gruplayıp birer sembole dönüştürmekti: sekiz bitlik baytlar alalım ve onları ikili cismin sekiz katlı genişlemesi olan iki yüz elli altı elemanlı bir cisimde sayalım. Artık bir sembolün bozulması, aynı yerde sekiz bitin birlikte bozulması demektir. Kod yalnızca bozulan sembollerin sayısını önemser; böylece en kötü durumdaki bir baytlık hata bile tek bir hata sayılır ve patlama hatalarına karşı doğal bir kalkan doğar.

### Sahne 2 — GF(256) Aritmetiği `ch04-s2` (112 kelime)

İki yüz elli altı elemanlı cisim, katsayıları sıfır ve bir olan yedi dereceye kadar polinomlardan oluşur ve sekiz bitlik baytlar bu polinomları temsil eder. Toplama yine özel veya işlemidir, yani bit düzeyinde XOR. Çarpma ise polinomların çarpılıp belirlenen ilkel, yani asal bir polinoma göre bölünmesidir. Reed-Solomon ve QR kodlarında kullanılan polinom, on altılık tabanda bir yüz on dokuz, yani x üzeri sekiz artı x üzeri dört artı x üzeri üç artı x kare artı bir polinomudur. Bu polinom sayesinde iki, çarpma altında cismin bütün sıfırdan farklı elemanlarını gezer: iki üzeri iki yüz elli beş bir eder. Böylece çarpma bölme yerine tabloda üs toplamaya indirgenir. Dikkat: AES şifrelemesindeki polinom farklıdır ve ilkel değildir.

### Sahne 3 — Reed-Solomon Kodları (1960) `ch04-s3` (106 kelime)

Reed-Solomon kodunun fikri tek cümleyle özetlenir: mesajı bir polinomun katsayıları say ve bu polinomu birden çok noktada değerlendir. Gönderilecek bilgi katsayılı bir polinomdur; verici bu polinomu noktalarda hesaplar ve n tane sembol gönderir. Alıcı elindeki bu değerlerden, bozulmuş olabilecek birkaç nokta varken asıl polinomu benzersiz biçimde geri kurar. Sistemli biçimde ise mesajın katsayıları doğrudan kod kelimesinin başında durur, sonuna bir üretici polinomuyla bölümden kalan denetim sembolleri eklenir. İki yüz elli beş, iki yüz yirmi üç kodunda iki yüz yirmi üç bilgi baytına otuz iki parite baytı eklenir; bu otuz iki bayt on altı baytlık rastgele hatayı düzeltmeye yeter. Kodun asıl gücü, patlama hatalarını sembol hatasına çevirmesindedir.

### Sahne 4 — Berlekamp-Massey, Chien, Forney `ch04-s4` (96 kelime)

RS kodunu kurtaran hesap, dedektiflik hikâyesidir. Alıcı önce alınan polinomu üretici polinomun köklerinde değerlendirip sendromları hesaplar. Amaç, hata konumlarını kökleri olarak taşıyan hata bulucu polinomu bulmaktır. Berlekamp ve Massey'in 1968 ve 1969'daki algoritması, sendrom dizisini en kısa doğrusal geri beslemeli kaydıracı üreten bu polinomu adım adım keşfeder. Ardından Chien araması hata bulucu polinomun köklerini bütün cisim elemanları arasında tarayıp hata konumlarını, yani üsleri bulur. Son adımda Forney formülü her konumdaki hatanın büyüklüğünü hesaplar ve semboller ters çevrilerek düzeltilir. Konumu bilinen silinmeler bu cebire ayrıca eklenir. Reed-Solomon, 2t denetim sembolü karşılığında t hata veya 2t silinme onarır.

### Sahne 5 — RS(255,223): Derin Uzayın Kalkanı `ch04-s5` (106 kelime)

Reed-Solomon'un en ünlü mensubu, iki yüz elli beş baytlık blokta iki yüz yirmi üç bilgi baytı taşıyan iki yüz yirmi üç, iki yüz elli beş kodudur. Otuz iki parite baytı en küçük mesafeyi otuz üçe çıkarır ve her blokta on altı baytlık rastgele hatayı düzeltir; oran yaklaşık yüzde seksen yedi buçuktur. Üstelik otuz iki sembole kadar silinme de onarılabilir. Bu yüzden kod, 1980'lerden itibaren derin uzay sondalarının telemetrisinde, sayısal uydu yayıncılığında, CD ve DVD'lerin çapraz geçmeli katmanlarında ve depolama sistemlerinde standart hâle geldi. Voyager'dan günümüze uzanan çizgide RS, evrişimli kodların ve LDPC'nin yanında dış kod olarak hep görevde kaldı. Cebir, mühendisliğin en sağlam aletlerinden biri oldu.

### Mini test (Bölüm 04)

**S1. GF(2⁸) içinde Reed-Solomon ve QR kodlarında kullanılan asal polinom hangisidir?**

- A) x⁸ + x⁴ + x³ + x² + 1 (0x11D) ✓
- B) x⁸ + x⁴ + x³ + x + 1 (0x11B, AES polinomu)
- C) x⁸ + x⁷ + x² + x + 1 (0x187)
- D) x⁸ + x⁵ + x³ + x + 1 (0x12B)

*Doğru cevap: A. Açıklama: Reed-Solomon ve QR kodları 0x11D = x⁸+x⁴+x³+x²+1 polinomunu kullanır; bu polinom asaldır ve 2 elemanını ilkel yapar. 0x11B AES’in indirgenemez polinomudur ama asal (ilkel) değildir; karıştırılmamalıdır.*

**S2. RS(255,223) kodu tek bir blokta en fazla kaç rastgele bayt hatasını kesin olarak düzeltir?**

- A) 8 bayt
- B) 16 bayt ✓
- C) 32 bayt
- D) 64 bayt

*Doğru cevap: B. Açıklama: n − k = 255 − 223 = 32 denetim sembolü vardır. t = (n−k)/2 = 16 bayt rastgele hata düzeltilir; ayrıca en fazla 32 bilinen silinme (erasure) onarılabilir.*


---

## Bölüm 05 — Evrişimli Kodlar ve Viterbi

*Blok blok değil, sürekli akan bir hafıza: kafes diyagramı, Viterbi algoritması ve yumuşak kararın iki desibellik hediyesi.*  
Lab: Evrişimli Kod & Viterbi Çözücü

### Sahne 1 — Hafızalı Kodlayıcı `ch05-s1` (97 kelime)

1955'te Peter Elias, kodlamayı bloklar hâlinde değil zaman içinde akan bir süzgeç gibi düşünmeyi önerdi. Evrişimli kodlayıcı, içine gelen bitleri k kaydırmalı bir yazmaçta, yani son birkaç bitin hafızasında tutar. Her gelen bit, yazmaçtaki önceki bitlerle birlikte birkaç modulo iki toplayıcıdan geçirilir ve her giriş bitine karşılık n çıkış biti üretilir. Örneğin iki bellek elemanı olan, yani kısıt uzunluğu üç olan yarım oranlı bir kodlayıcıda sekizlik yedi ve beş üretici polinomları kullanılır. Girdi bir, sıfır, bir, bir dizisi için çıkış, hafızanın durumuna göre birkaç adımda hesaplanır. Artık kod kelimesi yalnızca bugünkü bite değil, geçmişin izine de bağlıdır.

### Sahne 2 — Kafes (Trellis) Diyagramı `ch05-s2` (112 kelime)

Hafızalı bir kodlayıcıyı zaman içinde açtığımızda karşımıza kafes diyagramı çıkar. Dikey eksende kodlayıcının olası bellek durumları, yatay eksende zaman adımları vardır. Kısıt uzunluğu k olan bir kodlayıcıda iki üzeri k eksi bir durum bulunur; iki bellek biti için dört, altı bellek biti için altmış dört durum. Her durumdan her gelen bit için iki dal çıkar ve dalın üzerinde o geçişin ürettiği çıkış bitleri yazar. Kafesin güzelliği, farklı girdi dizilerinin yollarının zamanla birleşip ayrılmasıdır. İki yolun ilk kez ayrılıp yeniden birleştiği döngüde oluşan kod kelimelerinin en küçük ağırlığına serbest mesafe denir. Üç, yedi ve beş kodunda bu değer beştir. Altı bellekli, sekizlik yüz yetmiş bir ve yüz otuz üç kodunda ise on olur.

### Sahne 3 — Viterbi Algoritması (1967) `ch05-s3` (97 kelime)

Kafes üzerinde en iyi yolu bulmak görünüşte üstel bir arama problemidir: uzunluk L için iki üzeri L olası girdi dizisi vardır. Andrew Viterbi'nin 1967'de önerdiği algoritma, bu aramayı durum sayısıyla doğrusal hale getirir. Fikir basittir: her katmanda her duruma ulaşan yollar arasından yalnızca birikimli ölçütü en iyi olanı sakla, diğerlerini sonsuza dek at. Çünkü gelecekteki ölçüt geçmişe yalnızca o anki durum üzerinden bağlıdır. Her düğümde topla, karşılaştır, seç adımları çalışır; sonunda en iyi son durumdan geriye izlenerek en olası girdi dizisi bulunur. Viterbi çözücü bugün hâlâ uydu modemlerinde, manyetik kayıtlarda ve bazı kontrol kanallarında yaşamaya devam ediyor.

### Sahne 4 — Sert Karar, Yumuşak Karar `ch05-s4` (92 kelime)

Viterbi algoritmasının ölçütü, hangi karar türünü kullandığınıza göre değişir. Sert kararda demodülatör her bit için yalnızca sıfır ya da bir der; dal ölçütü alınan kelimeyle beklenen çıkış arasındaki Hamming uzaklığıdır. Yumuşak kararda ise demodülatör her bit için bir güven değeri verir; örneğin alınan işaretin artı bire yakınlığı. Bu durumda dal ölçütü beklenen çıkışla alınan yumuşak değerlerin iç çarpımıdır. Yumuşak karar, güvensiz bitlerin kararını son ana bırakarak tipik olarak yaklaşık iki desibel kazanç sağlar. Yani aynı hata oranı için verici gücünü neredeyse yarıya indirebilirsiniz. Bu kazanç, uydu alıcılarının ve hücresel terminallerin sessiz kahramanıdır.

### Sahne 5 — Voyager Mirası: K=7, (171,133) `ch05-s5` (110 kelime)

Evrişimli kodların yıldızı, kısıt uzunluğu yedi olan yarım oranlı koddur. Sekizlik yüz yetmiş bir ve yüz otuz üç üretici polinomlarıyla altmış dört durumlu bu kodun serbest mesafesi ondur. NASA, 1970'lerin sonunda Voyager sondaları için içte bu evrişimli kod ile Viterbi çözücüyü, dışta ise Reed-Solomon kodunu birleştirdi. Dış kod az sayıdaki kalan hatayı temizliyor, iç kod ise gürültünün çoğunu yumuşak kararla süzüyordu. Derin uzay araçları bu sayede Jüpiter'in ve Satürn'ün fotoğraflarını dünyaya sıkıştırmadan gönderebildi. Aynı yedi, yüz yetmiş bir, yüz otuz üç kod; oranı yükseltmek için delme kalıplarıyla iki bölü üç, üç bölü dört ve yedi bölü sekize kadar kullanıldı. Kuyruk bitli evrişimli kodlar ise LTE'nin küçük kontrol bloklarında görev aldı.

### Mini test (Bölüm 05)

**S1. Kısıt uzunluğu K = 3 ve üretici polinomları (7, 5)₈ olan yarım oranlı evrişimli kodun serbest mesafesi kaçtır?**

- A) 3
- B) 4
- C) 5 ✓
- D) 10

*Doğru cevap: C. Açıklama: (7,5)₈ kodu dört durumlu kafeste en küçük sıfırdan farklı döngü ağırlığı 5 verir. K = 7 olan (171,133)₈ kodunda serbest mesafe 10’dur.*

**S2. Viterbi çözücüde sert karar yerine yumuşak karar kullanmanın tipik kazancı nedir?**

- A) Yaklaşık 0,2 dB kazanç; karmaşıklık aynı kalır.
- B) Yaklaşık 2 dB kazanç; demodülatör güven bilgisi sağlar. ✓
- C) Yaklaşık 10 dB kazanç; kod oranı iki katına çıkar.
- D) Kazanç yoktur; yalnızca gecikme azalır.

*Doğru cevap: B. Açıklama: Yumuşak karar, güvenilirlik bilgisini koruyarak dal ölçütlerini daha bilgilendirici yapar ve tipik olarak ~2 dB kodlama kazancı sağlar (K=7, R=1/2 için yaygın değer).*


---

## Bölüm 06 — Turbo Kodlar

*İki basit kodlayıcının arasında gezinen yumuşak bilgi: 1993’te Shannon sınırına yaklaşan ilk pratik kod.*  
Lab: —

### Sahne 1 — 1993: Sınırın Kapısı Aralanıyor `ch06-s1` (97 kelime)

Seksenli yılların sonunda uzmanlar, iyi kodların pratikte Shannon sınırından hâlâ birkaç desibel uzakta kalacağına inanıyordu. Sonra 1993'te Claude Berrou, Alain Glavieux ve Punya Thitimajshima, Cenevre'de düzenlenen IEEE Uluslararası Haberleşme Konferansı'nda turbo kodları tanıttı. Bildirinin başlığı iddialıydı: Shannon sınırına yakın hata düzeltmeli kodlar. Yöntem iki basit kodlayıcının bir araya getirilmesinden oluşuyordu; ama sonuç, o güne kadar görülmemiş bir performanstı. Altmış dört bin bitlik bloklarla yarım oranlı turbo kod, on üzeri eksi beşlik bit hata oranına sıfır virgül yedi desibelde ulaşıyordu. Bu, yarım oranlı ikili modülasyonun sınırına yalnızca yarım desibelin biraz üzerinde bir mesafeydi. Kodlama dünyası bir gecede değişti.

### Sahne 2 — Paralel Birleştirme ve İki RSC `ch06-s2` (105 kelime)

Turbo kodlayıcı, aynı mesajı iki farklı düzenden geçiren iki özdeş ve basit kodlayıcıdan oluşur. Her biri, sekiz durumlu, geri beslemeli ve sistemli bir evrişimli kodlayıcıdır; geri besleme, birinci ileri beslemeli çıkışı girişe geri ekleyerek kodu sonsuz dürtü yanıtlı yapar. Birinci kodlayıcı bitleri geldiği sırayla işler; ikincisinden önce araya bir serpiştirici girer ve bitlerin sırasını uzun bir blok boyunca karıştırır. İkinci kodlayıcı da karışık sırayı işler. Çıkışta bir sistemli veri, bir birinci parite, bir de ikinci parite dizisi olur: doğal oran üçte birdir. Bunun yarısını delerek yarım oran elde edilir. Serpiştirici sayesinde iki kodlayıcının zayıf noktaları çakışmaz; kod, uzun ve rastgele görünümlü bir blok koduna dönüşür.

### Sahne 3 — BCJR ve Yumuşak Bilgi Alışverişi `ch06-s3` (100 kelime)

Turbo kodun kalbi çözücü tarafındadır. İki kafes çözücü sırayla çalışır. Her biri BCJR adı verilen, yani ileri ve geri olasılık hesabını yapan bir yumuşak giriş yumuşak çıkış algoritmasını kullanır: ileri yönlü alfa, geri yönlü beta ve dal ölçüsü gama hesaplarıyla her bitin bir olma olasılığı çıkarılır. Çözücü, kendi girişinden gelen bilgilerle parite bitlerinin taşıdığı yeni bilgiyi ayırmaya özen gösterir; ayırdığı bu dışsal bilgiyi serpiştirici üzerinden öteki çözücüye yollar. İkinci çözücü de kendi dışsal bilgisini birinciye geri gönderir. Papatya falı gibi başlayan bu yineleme birkaç turda kendiliğinden bir çığ gibi hataları siler; kodun adı da bu geri beslemeli turbo döngüsünden gelir.

### Sahne 4 — Turbo Kazancı, Bedeli ve Mirası `ch06-s4` (101 kelime)

Turbo kodların kazancı çarpıcıdır ama bedelsiz değildir. Yinelemeli çözümleme, her geçişte bütün bloğu yeniden işlediği için gecikme ve işlem yükü getirir; tipik olarak altı sekiz yineleme yeterlidir. Blok çok uzun olursa yineleme sayısı ve bellek büyür, çok kısa olursa da serbest mesafesi düşer. Ayrıca yüksek sinyal gürültü oranlarında düşük ağırlıklı kelimelerden kaynaklanan bir hata tabanı görülebilir. Bütün bu sınırlara rağmen turbo kodlar üçüncü nesil cep telefonlarında, LTE'nin bütün veri kanallarında, sayısal uydu yayıncılığında ve derin uzay standartlarında yıllarca kullanıldı. 5G NR'de veri için LDPC, kontrol için Polar seçildi; ama turbo kodların yumuşak bilgi alışverişi fikri modern alıcıların hepsinde yaşamaya devam ediyor.

### Mini test (Bölüm 06)

**S1. Turbo kodlayıcıda serpiştiricinin (interleaver) temel görevi nedir?**

- A) Kod oranını yarıya indirerek parite bitlerini azaltmak.
- B) İki bileşen kodlayıcının zayıf noktalarını birbirinden ayırıp hataları seyrelterek uzun ve rastgele görünümlü bir kod oluşturmak. ✓
- C) Kanal gürültüsünü fiziksel olarak azaltmak.
- D) Serbest mesafeyi her zaman sınırsız yapmak.

*Doğru cevap: B. Açıklama: Serpiştirici, bitlerin sırasını blok boyunca karıştırır; iki RSC bileşeninin düşük ağırlıklı girdileri aynı anda tetiklemesini engeller ve birlikte düşük ağırlıklı kod kelimeleri üretmeyi zorlaştırır.*

**S2. Turbo kodların çözümünde bileşen çözücüler arasında el değiştiren bilgiye ne ad verilir?**

- A) Dışsal (extrinsic) bilgi ✓
- B) Kanal kapasitesi
- C) Parite katsayısı
- D) Sembol enerjisi

*Doğru cevap: A. Açıklama: Her SISO çözücü kendi önsel (a priori) girdisi ile parite bitlerinden elde ettiği yeni bilgiyi ayırır: bu dışsal bilgidir. Öteki çözücüye önsel bilgi olarak iletilir; böylece bilgi yinelemeli olarak zenginleşir.*


---

## Bölüm 07 — LDPC Kodları

*Seyrek bir H matrisi ve iki parçalı bir çizge: inançlar kenarlarda dolaşıp hataları eritirken.*  
Lab: LDPC İnanç Yayılımı

### Sahne 1 — Gallager'ın Otuz Yıl Bekleyen Fikri `ch07-s1` (101 kelime)

1960 yılında MIT'de doktora öğrencisi olan Robert Gallager, düşük yoğunluklu parite denetim kodlarını önerdi. Fikir, parite denetim matrisinin neredeyse tamamen sıfırlardan oluşmasıydı: her sütunda yalnızca üç, her satırda yalnızca altı tane bir bulunan düzenli bir tasarımda kod oranı yarım civarında olur. Gallager yalnızca kodu değil, bu seyrek çizge üzerinde mesajları tekrar tekrar güncelleyen olasılıksal bir çözücüyü de tanımladı. Fakat 1960'ların bilgisayarları bu yinelemeli hesabı taşıyamayacak kadar zayıftı; fikir otuz yıl boyunca karanlıkta kaldı. 1996'da David MacKay ve Radford Neal, turbo kodların başarısının bu eski fikri aydınlattığını fark etti. LDPC, yinelemeli çözümlemeyle Shannon sınırına en çok yaklaşan kod ailesi olarak yeniden doğdu.

### Sahne 2 — H Matrisi ve Tanner Çizgesi `ch07-s2` (121 kelime)

LDPC kodunu okumak için iki arkadaşımız var: seyrek parite denetim matrisi ve onun çizgesi. Matrisin n sütunu değişken düğümlerine, yani kod bitlerine; m satırı ise denetim düğümlerine, yani parite denklemlerine karşılık gelir. Matristeki her bir, çizgede bir değişken ile bir denetim düğümünü birleştiren bir kenar açar. Bir değişken düğümünün derecesi kaç denkleme katıldığını, bir denetim düğümünün derecesi kaç biti denetlediğini söyler. Düzenli bir kodda bütün değişkenler aynı dereceye, bütün denetimler aynı dereceye sahiptir ve tasarım oranı bir eksi değişken derecesi bölü denetim derecesidir. Örneğin her değişkenin üç denetime, her denetimin altı değişkene bağlandığı düzenli bir tasarımda oran, bir eksi üç bölü altı, yani ikide birdir. Çizgedeki kısa döngüler, özellikle dörtgenler, inanç yayılımını yanıltabilir; iyi kodlar en küçük döngüyü olabildiğince uzun tutar.

### Sahne 3 — İnanç Yayılımı (Sum-Product) `ch07-s3` (90 kelime)

LDPC çözücü, çizgenin kenarlarında logaritmik olabilirlik oranları taşır. Başlangıçta her değişken düğümü kanaldan gelen kendi LLR'sini bilir. Değişken düğüm, bir denetime gönderirken kendi kanal bilgisiyle diğer bütün denetimlerden aldığı mesajları toplar. Denetim düğümü ise gelen mesajların yarısının hiperbolik tanjantını alıp çarpar, sonra sonucun iki katının ters tanjantını hesaplayarak her komşuya geri yollar; bu kural, denetim düğümünün çiftlik kısıtını sağlaması gerektiği fikrinden doğar. Birkaç tur sonunda her değişkenin toplam LLR'sinin işareti kararı verir ve sendrom sıfırlanırsa durulur. Hesaplama dostu türevi, tanjant çarpımı yerine en küçük mutlak değeri alan küçültmeli toplam algoritmasıdır.

### Sahne 4 — Derece Dağılımı ve Kapasiteye Yolculuk `ch07-s4` (112 kelime)

Gallager'ın düzenli kodları iyiydi, ama düzensiz kodlar daha da iyi çıktı. 2001'de Richardson, Shokrollahi ve Urbanke, değişken ve denetim düğümlerinin farklı derecelerde karıştığı düzensiz tasarımların eşiklerini yoğunluk evrimiyle hesapladı. Biraz yüksek dereceli değişken düğümleri tüm çizgeyi hızla toparlarken, bol sayıda düşük dereceli düğümler de zayıf bitleri tek tek kurtarır; ikisinin karışımı, en iyi düzenli koddan çok daha düşük bir gürültü eşiği verir. EXIT çizgileri bu iyileşmeyi görsel olarak okumayı sağlar: iki çözücünün bilgi eğrileri arasındaki boşluk, yinelemeler ilerledikçe kapanır. Uzun bloklu, iyi tasarlanmış düzensiz LDPC kodları yarım oranda Shannon sınırına onda bir desibelin altında yaklaşan eşikler verir. Ama çok düşük hata oranlarında kısa döngülerden ve tuzak kümelerinden doğan hata tabanlarıyla uğraşmak gerekir.

### Sahne 5 — LDPC Nerede Çalışıyor? `ch07-s5` (116 kelime)

Bugün LDPC, iletişim altyapısının görünmez işçisidir. DVB-S2 uydu standardı 2003'ten beri on altı bin iki yüz ya da altmış dört bin sekiz yüz bitlik bloklarla LDPC'yi dışta BCH koduyla birlikte kullanır. Wi-Fi 6 ve Wi-Fi 7, altı yüz kırk sekiz ile bin dokuz yüz kırk dört bit arasında değişen kısa bloklarla aynı aileyi taşır. 5G NR veri kanalları iki temel çizge olan BG1 ve BG2 üzerine kurulu yarı döngüsel LDPC kullanır; esnek yükseltme boyutu sayesinde birkaç yüz bitten on binlerce bite kadar tek mimariyle çalışılır. Katı hal sürücülerinde LDPC, hücrelerin analog seviyelerini yumuşak bilgiye çevirip yüzlerce kez yineleyerek veri ömrünü uzatır. Seyrek bir matris ve inatçı bir inanç yayılımı, modern dünyayı ayakta tutan sessiz bir kalkandır.

### Mini test (Bölüm 07)

**S1. LDPC kodunun inanç yayılımı çözücüsünde bir denetim düğümü, komşularına göndereceği mesajı nasıl hesaplar?**

- A) Gelen bütün mesajları toplar ve ikiye böler.
- B) Gelen mesajların yarısının tanjantlarının çarpımını alır, sonucun iki katının ters tanjantını hesaplar (küçültmeli toplamda en küçük mutlak değer yaklaşımı kullanılır). ✓
- C) Yalnızca en büyük mesajı seçip diğerlerini atar.
- D) Kanal LLR’sini doğrudan kopyalar.

*Doğru cevap: B. Açıklama: Çiftlik (XOR) kısıtı altında sum-product güncellemesi tanh çarpımı ve 2·atanh içerir: L_c→v = 2 atanh Π tanh(L_v′→c/2). Donanımda daha ucuz olan küçültmeli toplam, bu ifadeyi en küçük mutlak değere indirger.*

**S2. 5G NR’de LDPC ve Polar kodların kullanım yerleri için hangisi doğrudur?**

- A) LDPC kontrol kanallarında (PDCCH/PBCH), Polar veri kanallarında (PDSCH/PUSCH) kullanılır.
- B) LDPC veri kanallarında (PDSCH/PUSCH), Polar ise kontrol kanallarında (PBCH, PDCCH, uzun UCI) kullanılır. ✓
- C) Her ikisi de yalnızca rastgele erişim kanalında kullanılır.
- D) 5G NR yalnızca Turbo kod kullanır.

*Doğru cevap: B. Açıklama: 3GPP TS 38.212’ye göre 5G NR veri taşıma kanalları LDPC (BG1/BG2), kontrol kanalları ise Polar kodlarla korunur (küçük UCI blokları için Reed-Muller/simpleks ayrıdır).*


---

## Bölüm 08 — Polar Kodlar

*Erdal Arıkan’ın 2009’daki buluşu: kanalı kendi lehine kutuplaştırarak kapasiteye ulaşan ilk açık yapıdaki kod.*  
Lab: Polar Kod & SC/SCL

### Sahne 1 — Kanal Birleştirmenin Büyüsü `ch08-s1` (98 kelime)

Polar kodların arkasındaki fikir, kanalın kendisini bir kaynak gibi kullanmaktır. Aynı gürültülü kanalın iki bağımsız kopyasını tek bir birleşik kanala dönüştürüp sonra iki farklı koordinata ayırırsak ilginç bir şey olur: bir koordinat kanaldan daha kötü, diğeri ise daha iyi hâle gelir. Örneğin yarı yarıya silinen bir kanalda iki kopyayı birleştirmek, bir kanalın silinme olasılığını yüzde yetmiş beşe çıkarırken diğerini yüzde yirmi beşe indirir. Bu kutuplaşma işlemini art arda tekrarladığımızda kanal, bir uçta neredeyse kusursuz, öbür uçta tamamen kullanışsız kanallara ayrılır. Erdal Arıkan 2009'da bu gözlemi kodlamaya çevirdi: bilgiyi iyi kanallara koy, kötü kanalları ise bilinen sabit bitlerle dondur.

### Sahne 2 — Arıkan'ın Polar Dönüşümü `ch08-s2` (97 kelime)

Arıkan'ın kodunu kurmak şaşırtıcı derecede basittir. İki çarpı iki çekirdek matris, üst üste bindirilmiş bir üçgen matristir; bunun N'inci kuvveti olan Kronecker çarpımı, N çarpı N boyutunda bir dönüşüm verir. Girdi vektöründe iyi kanallara karşılık gelen konumlara bilgi bitlerini, geri kalan konumlara ise sıfır dondurulmuş bitleri koyarız. Ardından bu vektörü çekirdek matrisin özyineli kopyalarından geçiririz; işlem kelebek yapısında yalnızca N log N XOR işlemi ister. Kanal güvenilirliğini ölçmek için Bhattacharyya parametresi kullanılır: silinmeli kanalda bu parametre tam olarak iki çarpı Z eksi Z kare ve Z kare diye ilerler. En güvenilir K konum bilgiye ayrılır, gerisi dondurulur.

### Sahne 3 — SC ve SCL: Ardışık İptal ve Liste `ch08-s3` (112 kelime)

İyi kanallara bilgi koymak yetmez; alıcının da bu bilgiyi çözmesi gerekir. Arıkan'ın ilk çözücüsü ardışık iptal, yani SC algoritmasıdır: bitleri sırayla tahmin eder, bir bit için karar verince onu bilinen kabul edip sonrakine geçer. Hızlıdır ama erken bir yanlış karar bütün kuyruğu sürükleyebilir; özellikle kısa bloklarda kayıp büyüktür. Ido Tal ve Alexander Vardy'nin 2011'de önerdiği liste çözümleme, her adımda tek bir karar yerine L farklı yolu birlikte yaşatır ve blok sonunda en iyi yolu seçer. Listeye bir de döngüsel artıklık denetimi eklenirse, yani CRC yardımlı liste çözümleme kullanılırsa, kısa bloklarda performans en iyi olası çözüme çok yaklaşır. 5G NR kontrol kanalları bu yüzden CRC yardımlı listeyi, tipik olarak sekiz yol ile kullanır.

### Sahne 4 — Kısa Blokların Kralı: 5G NR Polar `ch08-s4` (103 kelime)

5G NR'nin ilk sürümü belirlenirken kodlama yarışı kızıştı. Veri kanallarında yüksek hız ve esneklik arayan operatörler LDPC'de karar kıldı; kontrol kanallarında ise kısa bloklardaki üstünlüğü sayesinde liste çözümlemeli Polar kod kabul edildi. Bugün 5G NR'de yayın kanalı PBCH, indirme kontrol kanalı PDCCH ve on iki bitten uzun kontrol bilgileri Polar ile korunur; üç ile on bir bit arasındaki küçük kontrol mesajları ise Reed-Muller ve simpleks kodlarıyla taşınır. Dondurulmuş bit kümeleri, standartta sabit bir güvenilirlik sırasıyla belirlenir. Bu karar, Erdal Arıkan'ın 2009'daki çalışmasının yalnızca teoride kalmayıp dünya çapında milyarlarca cihazın hava arayüzüne girdiği anlamına gelir: Türkiye'de doğmuş bir fikir, küresel bir standardın kalbine oturdu.

### Sahne 5 — Polar'ın Bedeli ve Geleceği `ch08-s5` (101 kelime)

Polar kodlar kısa ve orta bloklarda mükemmel olsa da her kod gibi onların da ödünleri vardır. Liste çözümlemede her ek yol, hesap yükünü ve gecikmeyi artırır; ayrıca CRC bitleri gerçek bilgi taşımadığı için küçük bloklarda oran kaybı yaratır. Uzun bloklarda ise aynı eşiğe ulaşmak için LDPC genellikle daha düşük karmaşıklık sunar; bu yüzden 5G NR'de iş bölümü veri kanalları LDPC'ye, kontrol kanalları Polar'a verilmiştir. Araştırmacılar bugün polar kodların kısa blok performansını daha da iyileştirmek için özyineli kuyruk bitleri, CRC dağıtımı ve polar ayarlamalı evrişimli kodlar üzerinde çalışıyor. 6G tartışmalarında da polar kodların ve yeni evrişimli akrabalarının önemli bir yer tutacağı açık.

### Mini test (Bölüm 08)

**S1. Silinmeli kanalda ε = 0,5 ile iki kanal kopyası birleştirilip ayrıldığında Z parametreleri ne olur?**

- A) Z⁻ = 0,75 (kötü kanal), Z⁺ = 0,25 (iyi kanal) ✓
- B) Z⁻ = 0,25 (kötü kanal), Z⁺ = 0,75 (iyi kanal)
- C) Z⁻ = 0,50, Z⁺ = 0,50 (değişmez)
- D) Z⁻ = 1,00, Z⁺ = 0,00

*Doğru cevap: A. Açıklama: BEC için Z⁻ = 2Z − Z² = 2(0,5) − 0,25 = 0,75 (daha yüksek Z = daha kötü kanal, kapasite 0,25); Z⁺ = Z² = 0,25 (daha iyi kanal, kapasite 0,75). Kapasitelerin toplamı 1 korunur.*

**S2. 5G NR’de Polar kodlar hangi kanallarda kullanılır?**

- A) Yalnızca PDSCH ve PUSCH veri kanallarında
- B) PBCH, PDCCH ve 12 bitten uzun kontrol bilgisi (UCI) taşıyan kontrol kanallarında ✓
- C) Yalnızca sesli çağrı trafiğinde
- D) Yalnızca rastgele erişim önsözünde (preamble)

*Doğru cevap: B. Açıklama: 5G NR’de kontrol kanalları Polar ile korunur: PBCH, PDCCH (DCI) ve 12 bit ve üzeri UCI. 3–11 bitlik küçük UCI blokları Reed-Muller/simpleks kodlarıyla taşınır. Veri kanalları (PDSCH/PUSCH) LDPC kullanır.*


---

## Bölüm 09 — HARQ, Interleaving ve Rate Matching

*Kod tek başına yetmez: hataları yaymak, oranı kanala uydurmak ve yanlış giden paketi akıllıca yeniden istemek.*  
Lab: —

### Sahne 1 — ARQ'dan HARQ'a `ch09-s1` (105 kelime)

Kodlar güçlüdür ama hiçbir kod her gürültüyü tek başına yenemez. Klasik çözüm otomatik tekrar isteğidir: alıcı döngüsel artıklık denetimiyle paketi doğrular, hatalıysa bozuk paketi atar ve vericiden yeniden göndermesini ister. HARQ bu fikri bir adım ileri taşır: hatalı paketi çöpe atmaz, saklar. Kovalama birleştirmede verici aynı bitleri tekrar gönderir, alıcı iki kopyayı en yüksek oranlı birleştirir; iki eşit güçlü kopya yaklaşık üç desibel kazanç demektir. Artımlı artıklık yöntemindeyse her tekrarda yeni denetim bitleri gönderilir ve etkin kod oranı düşer. 5G NR veri kanalı LDPC bloklarını bu esnek HARQ döngüsüyle korur; ilk gönderimde yüzde on civarı blok hata oranı hedeflenir, tekrarlarla bu oran milyonda birlere iner.

### Sahne 2 — Serpiştirme: Patlamayı Dağıtmak `ch09-s2` (102 kelime)

Gürültü çoğu zaman bitleri arka arkaya vurur; ama iyi bir kod, hatalarının blok içinde dağılmasından hoşlanır. Serpiştirici tam olarak bunu yapar: verici bitleri matrise satır satır yazar, sütun sütun okur; alıcı aynı işlemin tersini uygulayarak sırayı geri kurar. Kanalda art arda on iki bit yansa bile, alıcıdaki matriste bu bitler farklı satırlara, yani farklı kod kelimelerine dağılmış olur. Böylece düzeltilebilir birkaç ayrık hata kalır. Bu işlem artıklık eklemez; yalnızca hataların yerini değiştirir. Bedeli gecikmedir, çünkü blok dolmadan gönderim başlayamaz. Turbo kodlarda serpiştirici rastgele ya da cebirsel bir karıştırıcıdır; 5G NR'de ise modülasyon mertebesine göre bit serpiştirme ve kanal serpiştirme katmanları yer alır.

### Sahne 3 — Rate Matching: Delme, Kısaltma, Tekrar `ch09-s3` (93 kelime)

Kanal kodu sabit bir oranla doğar ama kanal her an farklı hız isteyebilir. İşte bu yüzden oran uydurma katmanı vardır. Ana kod bloğunda istenenden fazla bit varsa bazı bitler delinir, yani hiç gönderilmez; istenenden azsa bitler tekrarlanır. Bilinen sıfırlarla dondurulmuş bitlerin gönderilmediği kısaltma da ayrı bir araçtır. 5G NR'de LDPC kodlayıcıdan çıkan bitler dairesel bir tampona yazılır ve dört farklı artıklık sürümü farklı başlangıç noktalarından okunur; böylece HARQ tekrarları hep yeni denetim bitleri getirir. Bu mekanizma sayesinde tek bir ana kod, en düşük oranlardan en yüksek oranlara kadar aynı donanım üzerinde esnekçe kullanılabilir.

### Sahne 4 — Gerçek Zincir: Kod + HARQ + 5G `ch09-s4` (90 kelime)

Şimdi bütün parçaları bir 5G verici zincirinde birleştirelim. Gelen taşıma bloğu gerekirse parçalara bölünür; her parça LDPC ile kodlanır, oran uydurma ve serpiştirme katmanından geçer, QAM takımyıldızına eşlenir ve gönderilir. Alıcı paketi çözemezse yalnızca bütün bloğu değil, istenirse kod bloğu grupları bazında da yeniden isteyebilir. Verici artıklık sürümünü değiştirerek yeni bitler gönderir; alıcı eski yumuşak bilgilerle yenileri birleştirir. Bu zincirde kod oranı, modülasyon mertebesi ve HARQ denemesi sayısı birlikte ayarlanır. Kanal iyiyse yüksek oran ve yüksek QAM seçilir; kötüleşince güvenlik ağı devreye girer. Modern kablosuz bağlantının dayanıklılığı bu uyumdan gelir.

### Mini test (Bölüm 09)

**S1. Kovalama birleştirmede (Chase combining) aynı paket iki kez gönderilip alıcıda birleştirilirse SNR kazancı yaklaşık ne olur?**

- A) 0,5 dB
- B) 1 dB
- C) 3 dB ✓
- D) 10 dB

*Doğru cevap: C. Açıklama: Eşit güçlü iki bağımsız kopyanın maksimum oranlı birleştirilmesi SNR’yi iki katına çıkarır: 10·log₁₀(2) ≈ 3 dB. Artımlı artıklıkta ise kazanç yeni parite bitlerinin getirdiği efektif oran düşüşünden gelir.*

**S2. Rate matching’te bilinen sıfır bitlerin hiç gönderilmediği işleme ne ad verilir?**

- A) Puncturing (delme)
- B) Shortening (kısaltma) ✓
- C) Repetition (tekrar)
- D) Scrambling (karıştırma)

*Doğru cevap: B. Açıklama: Kısaltmada (shortening) kodlayıcıya bilinen sıfır bitler girilir ama bunlar kanala gönderilmez; alıcı bu bitleri bilinen kabul eder. Delmede (puncturing) ise gerçek kod bitleri seçilerek atlanır.*


---

## Bölüm 10 — Modülasyon ve Kodlama Birlikte

*Bitlerden sembollere giden yolda yumuşak bilgi: BICM, log-olabilirlik oranı (LLR) ve takımyıldız geometrisi.*  
Lab: BER & AWGN Kanalı

### Sahne 1 — BICM: Ayrık Ama Yumuşak `ch10-s1` (95 kelime)

Kodlama ile modülasyonu ayrı ayrı öğrendik; gerçek sistemlerde ise onlar el ele yürür. En yaygın mimari bit serpiştirmeli kodlanmış modülasyondur: kanal kodlayıcıdan çıkan bitler serpiştirilir, sonra QPSK ya da QAM takımyıldızında sembollere eşlenir. Alıcı tarafta demodülatör yalnızca sıfır ya da bir kararı vermez; her bit için o bitin sıfır veya bir olma olasılığının logaritma oranını, yani yumuşak bilgiyi LLR cinsinden üretir ve bu bilgi kod çözücüye beslenir. Bu ayrıştırma tasarımı basitleştirir: aynı kod çözücü farklı takımyıldızlarla çalışır. Bedeli küçük bir kapasite kaybıdır; yine de Wi-Fi'den 5G'ye, uydu yayınından optik bağlantılara kadar bugünün standart mimarisi budur.

### Sahne 2 — LLR: Yumuşak Bilginin Dili `ch10-s2` (108 kelime)

Yumuşak kararın dili logaritma olabilirlik oranıdır: bir bitin sıfır olması ile bir olması olasılıklarının oranının doğal logaritması. İşareti kararı verir, büyüklüğü güveni söyler. Örneğin ikili faz kaydırmalı anahtarlamada alınan işaret artı eksi bir civarındaysa ve gürültü varyansı sigma kare ise LLR yaklaşık olarak iki çarpı alınan işaret bölü sigma karedir. Sıfır virgül sekizlik bir işaret yarım varyanslı gürültüde üç virgül ikilik LLR üretir; bu da bitin sıfır olma olasılığının yüzde doksan altı olduğunu söyler. Daha yüksek mertebeli QAM'de her bitin LLR'si genellikle en yakın aday işaretlere olan uzaklıkların farkıyla yaklaşık hesaplanır. Kod çözücüler bu yumuşak sayıları sever; çünkü bir bitin ne kadar güvenilir olduğunu bilmek bütün kelimeyi kurtarır.

### Sahne 3 — Takımyıldızlar: QPSK’dan 256-QAM’e `ch10-s3` (127 kelime)

Takımyıldız, sıfır ve birlerin karmaşık düzlemde hangi noktalara oturacağını belirler. QPSK'da dört nokta sembol başına iki bit taşır; on altı QAM'de on altı nokta dört bit, iki yüz elli altı QAM'de ise iki yüz elli altı nokta sekiz bit taşır. Ama aynı ortalama güçle daha çok nokta koymak aralarındaki mesafeyi küçültmek demektir: on altı QAM'den iki yüz elli altı QAM'e geçmek için yaklaşık on iki desibel daha fazla sinyal gürültü oranı gerekir. Bu yüzden QAM kademeleri kanal kalitesine göre uyarlanır. Gray eşlemesi komşu noktalar arasındaki farkı tek bite indirger; böylece gürültünün yaptığı çoğu sembol hatası tek bit hatası olarak kod çözücüye gider. Wi-Fi 7 dört bin doksan altı QAM'e uzanırken 5G NR veri kanallarında bugün ağırlıklı olarak QPSK'den iki yüz elli altı QAM'e kadar olan aile kullanılır.

### Sahne 4 — Kodlama, Modülasyon ve Kazanç `ch10-s4` (104 kelime)

Kodlama ve modülasyon birlikte tasarlandığında aynı bant genişliğinde çok daha yüksek güvenilir hız elde edilir. Örneğin yarım oranlı bir kod ile on altı QAM'i birleştirmek, sembol başına dört bitin yalnızca ikisini bilgiye ayırır ama bu iki biti çok daha güçlü korur. Sistem, alıcıdaki sinyal gürültü oranına göre bir modülasyon ve kodlama şeması seçer: kanal iyiyse yüksek mertebeli QAM ve yüksek kod oranına, kötüyse düşük QAM ve düşük orana geçer. Bu uyarlamalı seçim, modern bağlantıların hem uzun menzilde çalışmasını hem de yakında gigabit hızlara çıkmasını sağlar. Değişmeyen tek gerçek şudur: daha yüksek spektral verim, ya daha güçlü kodlama ya da daha yüksek sinyal kalitesi ister.

### Mini test (Bölüm 10)

**S1. BPSK’da alınan işaret y = 0,8 ve gürültü varyansı σ² = 0,5 ise LLR = 2y/σ² yaklaşık kaçtır?**

- A) 0,8
- B) 1,6
- C) 3,2 ✓
- D) 6,4

*Doğru cevap: C. Açıklama: L = 2y/σ² = 2×0,8 / 0,5 = 3,2. Pozitif işaret bitin 0 olduğunu, 3,2’lik büyüklük de güçlü bir güveni (P≈%96) gösterir.*

**S2. QAM takımyıldızında Gray eşlemesinin temel avantajı nedir?**

- A) Sembol başına bit sayısını iki katına çıkarır.
- B) Komşu takımyıldız noktaları arasındaki Hamming uzaklığını 1 yapar; böylece çoğu sembol hatası tek bit hatasına dönüşür. ✓
- C) Gürültü varyansını yarıya indirir.
- D) Kanal kodlama ihtiyacını tamamen ortadan kaldırır.

*Doğru cevap: B. Açıklama: Gray eşlemesinde yatay ya da dikey komşu noktaların bit etiketleri yalnızca bir bitte farklıdır. Gürültü küçük bir kayma yarattığında demodülatör çoğunlukla tek biti yanlış tahmin eder; bu da FEC için uygun bir hata deseni oluşturur.*


---

## Bölüm 11 — Kod Kazancı ve BER Analizi

*Şelale eğrileri, hata tabanı ve aşılmaz sınır: bir kodu yargılamanın sayısal dili.*  
Lab: BER & AWGN Kanalı

### Sahne 1 — BER Eğrisini Okumak `ch11-s1` (117 kelime)

Hangi kodun daha iyi olduğunu tartışmak yerine ölçeriz. Yan yana konan iki eksen: yatayda bit başına enerjinin gürültü yoğunluğuna oranı, yani Eb bölü N sıfır desibel cinsinden; dikeyde ise bit hata oranı, yani BER logaritmik ölçekte. Eğriler sağdan sola indikçe gürültü azalır ve hata oranı dik bir uçurum gibi düşer; bu bölgeye şelale bölgesi denir. Kodlanmamış ikili faz kaydırmalı anahtarlamada bit hata olasılığı, karekök iki Eb bölü N sıfırın Q fonksiyonudur. Yüz binde bir hata oranı için yaklaşık dokuz virgül altı desibel gerekir; milyonda bir için on virgül elli üç desibel. Aynı hata oranına bir kodla daha düşük Eb bölü N sıfırda ulaşıyorsak aradaki yatay mesafe bize kod kazancını verir. Bütün karşılaştırmalar aynı bilgi hızı üzerinden yapılmalıdır.

### Sahne 2 — Kod Kazancı Nasıl Hesaplanır? `ch11-s2` (107 kelime)

Kod kazancını sağlıklı okumak için üç kuralı akılda tutmak gerekir. Birincisi, karşılaştırma aynı bilgi biti hızında yapılmalıdır; kodlu sistemin her kod biti başına enerjisi, bilgi biti başına enerjinin kod oranıyla çarpımıdır. İkincisi, aynı hata oranı noktasında bakılmalıdır; şelale bölgesinin dik kısmında yarım desibel bile büyük fark yaratır. Üçüncüsü, sert ve yumuşak karar aynı grafikte karıştırılmamalıdır. Analitik tarafta birleşim sınırı, kodun ağırlık sayacıyla hata olasılığının üst sınırını verir: her olası hatalı kod kelimesinin ağırlığı kadar bitin yanlış gideceğini varsayıp Q fonksiyonuyla toplarız. Bu sınır yüksek hata oranlarında gevşek, düşük hata oranlarında ise öğreticidir. Benzetim ise gerçek bitleri gürültüye sokup sayar; ikisi birlikte kullanıldığında güvenilir bir tablo ortaya çıkar.

### Sahne 3 — Şelale ve Hata Tabanı `ch11-s3` (104 kelime)

Gerçek kodların eğrileri iki farklı bölgeye ayrılır. Soldaki şelale bölgesinde kod oranı ve minimum mesafe performansı belirler; eğri neredeyse dikey düşer. Çok düşük hata oranlarında ise hata tabanı denen bir düzlük görülebilir; burada Turbo ve LDPC kodların düşük ağırlıklı kod kelimeleri ya da tuzak kümeleri baş roldedir. Hata tabanı, blok hata oranının bit hata oranından daha görünür olduğu uzun bloklu iletişimde özellikle önemlidir; bir blokta yalnızca birkaç bit bozulsa bile blok hatalı sayılır. Benzetimle milyonda bir hata oranını görmek için on milyonlarca bit işlemek gerekir. Bu yüzden mühendisler analitik sınırları ve birleşim sınırını benzetimle birlikte kullanır, imkânsız bölgeleri de dışa vurumla değil ölçüyle tartışır.

### Sahne 4 — Karşılaştırma: Hamming, Viterbi, LDPC, Polar `ch11-s4` (104 kelime)

Şimdi bütün parçaları aynı grafikte buluşturabiliriz. Yarım oranlı uzun bloklu bir LDPC kodu, milyonda bir bit hata oranına bir desibel civarında ulaşırken kodlanmamış ikili faz kaydırmalı anahtarlama on virgül elli üç desibel ister; bu neredeyse dokuz buçuk desibellik bir kazançtır. Yedi durumlu, yani kısıt uzunluğu yedi olan evrişimli kod yumuşak Viterbi ile dört desibel civarında, sert kararla ise yaklaşık iki desibel daha kötü sonuç verir. Hamming yedi dört kodu kısa ve basit olduğu için oranı yüksektir ama kazancı mütevazıdır. Polar kodlar kısa bloklarda liste çözümlemeyle LDPC'ye yaklaşır. Unutmayın: bu karşılaştırmalar eşit oran ve eşit hata oranı üzerinden yapılmalıdır; aksi hâlde elmalarla armutları toplamış olursunuz.

### Mini test (Bölüm 11)

**S1. İki kod aynı BER değerinde karşılaştırılıyor: kodlanmamış sistem 9,6 dB, kodlu sistem 4,2 dB Eb/N₀ gerektiriyor. Kod kazancı nedir?**

- A) Yaklaşık 4,2 dB
- B) Yaklaşık 5,4 dB ✓
- C) Yaklaşık 13,8 dB
- D) Yaklaşık 2,3 dB

*Doğru cevap: B. Açıklama: Kod kazancı, aynı BER ve aynı bilgi hızında kodlanmamış ile kodlu sistemin gerektirdiği Eb/N₀ farkıdır: 9,6 − 4,2 = 5,4 dB.*

**S2. Kodlanmamış BPSK’da BER = 10⁻⁵ için gereken Eb/N₀ yaklaşık kaç dB’dir?**

- A) 4,2 dB
- B) 7,0 dB
- C) 9,6 dB ✓
- D) 12,6 dB

*Doğru cevap: C. Açıklama: BPSK için Pb = Q(√(2Eb/N0)). Q(x)=10⁻⁵ için x≈4,265 → 2Eb/N0 ≈ 18,19 → Eb/N0 ≈ 9,10 (9,59 dB). (10⁻⁶ için 10,53 dB, 10⁻⁹ için 12,55 dB.)*


---

## Bölüm 12 — Donanımda Kodlayıcılar

*Kâğıttaki matrislerden saniyede milyarlarca bit işleyen devrelere: LFSR, paralel Viterbi, QC-LDPC ve gerçek sistemler.*  
Lab: —

### Sahne 1 — LFSR: Kayan Yazmaç Kalbi `ch12-s1` (95 kelime)

Bütün bu kodların donanımdaki ortak kalbi doğrusal geri beslemeli kaydırmalı yazmaçtır. Bir dizi flip-flop ve araya serpiştirilmiş özel veya kapılarından oluşur; her saat vuruşunda bitler bir sağa kayar, boşalan yere seçili çıkışların özel veya işlemi yazılır. Evrişimli kodlayıcı bunun en saf hâlidir. Döngüsel artıklık denetimi, karıştırıcılar ve sözde rastgele dizi üreteçleri de aynı yapıyı kullanır. Örneğin 5G NR'de senkronizasyon ve karıştırma dizileri, otuz bir dereceli iki kaydırmalı yazmacın birleşiminden doğan altın dizilerle üretilir; 5G'nin CRC-24A, CRC-24B ve CRC-24C polinomları da bir LFSR'ye yüklenen sabitlerden başka bir şey değildir. Bu minik devre, gigahertz hızında bitler üretir.

### Sahne 2 — Paralel Viterbi ve ACS Dizileri `ch12-s2` (100 kelime)

Viterbi algoritması kâğıt üzerinde sıralı görünür ama donanımda hız ister. Kısıt uzunluğu yedi olan kodda altmış dört durum vardır; paralel bir mimari her durum için bir topla-karşılaştır-seç birimi kullanır. Bu birimler her saat vuruşunda yeni dal ölçütlerini birikimli ölçütlere ekler, iki adayı karşılaştırır ve kazananı geçerli yol olarak saklar. İleri yönlü geçişler için işlem hattı basamakları, geri izleme için ise ya kayıt değiştirme hücreleri ya da bir izleme belleği kullanılır. Bu sayede uydu modemlerinde yüzlerce megabit, hatta gigabit hızlarda bile tek bir kodlayıcı çipi yeterli olur. Paralellik arttıkça alan ve güç tüketimi de artar; tasarım noktası bu iki hedefin dengesidir.

### Sahne 3 — QC-LDPC Donanımı `ch12-s3` (91 kelime)

LDPC, doğası gereği paraleldir; hem kodlayıcısı hem çözücüsü donanım tasarımcısının rüyasıdır. 5G NR'de kullanılan yarı döngüsel LDPC, küçük bir taban matrisinin her birinin yerine birim matrisin döngüsel kaydırmaları konarak büyütülmesiyle elde edilir. Yükseltme boyutu Z, taban matrisindeki her bir için Z çarpı Z boyutunda bir dairesel ötelemeli matris açar. Bu yapı sayesinde kodlayıcı yalnızca kaydırıcılar ve XOR ağacıyla gerçeklenir; çözücü ise katmanlı zamanlamayla kontrol düğümü birimlerini çalıştırır. Taban matrisin küçüklüğü, değişken düğüm belleklerinin paralel bankalara bölünmesini kolaylaştırır. Aynı donanım, Z'yi değiştirerek farklı blok boyutlarını ve oranları destekleyebilir; 5G'nin esnekliği buradan gelir.

### Sahne 4 — Gerçek Sistemler ve Gelecek `ch12-s4` (103 kelime)

Bu yolculuk tek bir soruyla başladı: gürültünün içinden doğru biti nasıl çıkarırız? Artık cevabın bütün katmanlarını gördük. Uzay sondaları Reed-Solomon ile evrişimli kodu birleştirdi; uydu yayınları BCH ve LDPC'yi, Wi-Fi LDPC'yi, 5G NR ise veride LDPC'yi kontrolde Polar kodu seçti. Katı hal sürücüleri yüzlerce bitlik yumuşak kararları LDPC ile temizledi; QR kodlardan çiziklere dayanıklı optik disklere kadar her yerde Galois cebiri var. Donanımda kaydırmalı yazmaçlar, kafes izleyicileri ve paralel kontrol düğümü dizileri saniyede onlarca gigabit işler. Sıradaki büyük adım, bu kodları daha kısa bloklarda ve daha düşük güçle yeni nesil ağlarda birleştirmek. Şimdi sıra sizde: bir laboratuvar açın ve bitleri kendi ellerinizle kurtarın.

### Mini test (Bölüm 12)

**S1. 5G NR’de kullanılan yarı döngüsel (quasi-cyclic) LDPC için hangisi doğrudur?**

- A) Taban matristeki her birin yerine Z×Z boyutlu bir döngüsel ötelemeli birim matris konur (lifting). ✓
- B) Parite denetim matrisi tamamen rastgele üretilir ve donanımda saklanamaz.
- C) Yalnızca tek bir blok uzunluğunu destekler.
- D) Kodlayıcı yalnızca analog çarpıcılarla gerçeklenir.

*Doğru cevap: A. Açıklama: QC-LDPC’de küçük taban matrisi Z yükseltme boyutuyla büyütülür: her giriş, Z×Z dairesel kaydırmalı birim matrise (ya da sıfır matrise) karşılık gelir. Bu düzenli yapı, kaydırıcılar ve paralel bellek bankalarıyla verimli donanım gerçeklemesi sağlar.*

**S2. Aşağıdaki eşleştirmelerden hangisi doğrudur?**

- A) Voyager: Turbo kodlar — Wi-Fi 7: Reed-Solomon — 5G NR veri: Polar
- B) Voyager: Reed-Solomon + evrişimli kod — 5G NR veri: LDPC — 5G NR kontrol: Polar ✓
- C) CD/DVD: LDPC — LTE veri: Polar — 5G NR kontrol: Turbo
- D) Derin uzay: Polar — SSD: Hamming — QR: Turbo

*Doğru cevap: B. Açıklama: Voyager içte K=7 evrişimli kodu Viterbi ile, dışta RS(255,223) ile birleştirdi. 5G NR’de veri kanalları LDPC, kontrol kanalları Polar kullanır. CD/DVD Reed-Solomon (CIRC / RS-PC), SSD’ler LDPC, QR kodları ise GF(256) üzerinde Reed-Solomon kullanır.*


---

**Toplam:** 5645 kelime anlatım (yaklaşık 44.8 dakika).
