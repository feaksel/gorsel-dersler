# Sıfırdan Kontrole — Tam Anlatı Metni

> Seslendirme: `yazgi-tts-1` (`male-01`, yerel nöral Türkçe erkek ses; 0,95× tempo yeniden zamanlama) → 13 bölüm → 55 sahne → toplam 45:47 dk
> Bu dosya uygulamadaki anlatı metinlerinin birebir dökümüdür; altyazılar bu metinlerden kelime zamanlamalı olarak üretilir.

---

## Bölüm 00 — Kontrol Nedir? Açık ve Kapalı Çevrim

*AÇILIŞ · Bir termostatın aç-kapa kararından gimbalin sarsılmaz bakışına: geri beslemenin fikri ve bedeli.*

**3 sahne · 2:04**

### 00.1 Termostatın Gizli Mantığı (0:40)

Oda sıcaklığına bakın: yirmi iki derece. Bir termostat, sıcaklığı sürekli ölçer ve iki basit kurala göre kombiyi açar ya da kapatır. Sıcaklık alt sınırın altına düşünce ısıtıcı devreye girer; üst sınıra ulaşınca kesilir. Aradaki bir derecelik bant, histerezis, gereksiz aç-kapayı önler. Bu basit aç-kapa mantığı bile bir kontrol döngüsünün bütün parçalarını taşır: ölçülen çıktı, hedefle karşılaştırılır, hata hesaplanır ve düzeltici bir eylem başlatılır. Peki bu eylem neden iki eşik arasında salınır? Çünkü ortada ne bir model ne de sürekli bir ayar vardır; yalnızca evet-hayır kararı vardır.

### 00.2 İki Döngü: Açık ve Kapalı (0:45)

Kontrolün en temel ayrımı iki soruyla netleşir: çıktıyı ölçüyor musunuz, ölçtüğünüzü girişe geri veriyor musunuz? Açık çevrimde hayır. Tost makinesine süre ayarı verirsiniz; ekmek yanmış olsa da makine bildiğini okur. Kapalı çevrimde çıktı ölçülür, hedeften çıkarılır, hata bir denetleyiciye girer ve sistemin girişini düzeltir. Rüzgâr sıcaklığı düşürdüğünde termostat bunu fark eder ve ısıtıcıyı açar. Geri besleme, bozucuyu önceden bilmeden sonucunu düzeltmenin yoludur. Bedeli ise ölçüm gürültüsü, gecikme ve döngünün kendi kendini salındırabilme riskidir. Bu derste o bedeli yönetmeyi ve geri beslemeyi güce çevirmeyi öğreneceğiz.

### 00.3 Geri Beslemenin Bedeli ve Gücü (0:39)

Geri beslemenin gücü, kötü modellenmiş bir dünyada bile işe yaramasıdır: Watt'ın 1788'de buhar makinesine taktığı santrifüj governor, yük değişse de devri yakın tuttu. Buhar basıncı, sürtünme, kömür kalitesi değişiyordu; governor yalnızca hızı ölçüp buhar vanasını ayarlıyordu. Aynı fikir bugün pilotun otopilotunda, gimbalin titreşim süzgecinde, füzenin güdümünde yaşıyor. Karşılığında ise modele, sensöre ve dikkatli bir tasa ihtiyaç var: fazla kazanç salınımı, az kazanç tembelliği getirir. Şimdi bu dengeyi matematikle kurmaya başlıyoruz.

### Mini Test — Bölüm 00

**S1. Bir termostatın sıcaklık 21 °C’nin altına düşünce ısıtıcıyı açması, 23 °C’ye çıkınca kapatması hangi kavramı örnekler?**
- A) Açık çevrim kontrolü ve saf ileri besleme
- B) Geri besleme ile birlikte histerezis (iki eşikli anahtarlama)
- C) Sürekli oransal denetim ve sıfır aşma
- D) Durum geri beslemesi ve kutup atama

> **Doğru cevap: B.** Termostat çıktıyı (sıcaklığı) ölçüp girişe (ısıtıcıya) geri besler; iki eşik arasındaki bant ise gereksiz anahtarlamayı önleyen histerezistir.

**S2. Kapalı çevrim kontrolün açık çevrime göre en temel avantajı aşağıdakilerden hangisidir?**
- A) Ölçüm gürültüsünü tamamen ortadan kaldırır
- B) Sensör ve denetleyici maliyetini düşürür
- C) Bozucuyu ve model belirsizliğini önceden bilmeden çıktı hatasını düzeltir
- D) Sistemin açık çevrim kutuplarını değiştirmeden hızını artırır

> **Doğru cevap: C.** Geri besleme, çıktı ile referans arasındaki farkı kullanarak bozucuların ve model hatalarının etkisini azaltır; ancak gürültü ve kararsızlık riskini de beraberinde getirir.

---

## Bölüm 01 — Sistem Modelleme

*SİSTEM MODELLEME · Kütle-yay-damperden DC motora, RC devresinden ters sarkaca: gerçek dünyayı denklemle konuşturmak.*

**5 sahne · 3:55**

### 01.1 Kütle-Yay-Damper (0:47)

Kontrolün ilk adımı, denetlemek istediğiniz sistemi bir denklemle tarif etmektir. En öğretici model kütle-yay-damperdir: kütleyi ivmelendiren net kuvvet, uygulanan kuvvetten yayın konuma bağlı geri çağırmasını ve damperin hıza bağlı sürtünmesini çıkarır. Denklem, m x çift nokta artı b x nokta artı k x eşittir F biçimindedir. Kütle eylemsizliği, damper enerjiyi sönümlemeyi, yay ise eski konuma dönme isteğini temsil eder. Kuvveti basamak gibi aniden açtığınızda kütle önce salınır, sonra damper enerjiyi emdikçe yeni denge noktasına oturur. Bu üç terimi okuyabilen mühendis, kamyon süspansiyonundan bina sismik izolatörüne kadar pek çok sistemi aynı şablonla düşünebilir.

### 01.2 RC Devresi ve Zaman Sabiti (0:47)

Elektriksel dünyanın en sade modeli direnç ve kondansatörden oluşan RC devresidir. Girişe basamak gerilim uyguladığınızda kondansatör anında dolmaz; akım direnç üzerinden sınırlıdır, gerilim üstel bir eğriyle yükselir. Çıkışın son değerin yüzde altmış üç nokta ikisine ulaştığı süreye zaman sabiti denir ve direnç ile kapasitenin çarpımına eşittir. Üç zaman sabiti sonunda değişimin yüzde doksan beşi, beş zaman sabiti sonunda ise yüzde doksan dokuzu tamamlanır. Zaman sabiti büyükse sistem yavaştır, gecikmelidir; küçükse çeviktir ama gürültüye daha açıktır. Basit görünen bu tek kutuplu davranış, sensör filtrelerinden motor sargılarına ve ısıl süreçlere kadar kontrolün en sık karşılaşılan yapı taşıdır.

### 01.3 DC Motor: Elektrikten Dönmeye (0:45)

Doğru akım motoru, elektrik enerjisini mekanik harekete çeviren klasik bir kontrol plantıdır. Armatur gerilimi, direnç düşümü, endüktansın akım değişimine gösterdiği direnç ve motorun kendi dönüşünden doğan zıt elektromotor kuvvetin toplamına eşittir. Akım ise manyetik alanla etkileşip tork üretir; tork, atalet ve sürtünmenin yanında yük torkuyla dengelenir. Endüktans zaman sabiti genellikle mekanik zaman sabitinden çok küçüktür; bu yüzden hız kontrolünde motor çoğu kez birinci mertebe, konum kontrolünde ise bir integral eklenmiş ikinci mertebe gibi modellenir. Yük torku bir bozucu olarak girer; denetleyicinin işi, gerilimi ayarlayarak hızı ya da açıyı istenen değerde tutmaktır.

### 01.4 Lineerleştirme: Küçük Sinyal (0:47)

Gerçek sistemlerin çoğu doğrusal değildir: sarkacın torku açının sinüsüyle, akışkan debisi basınç farkının kareköküyle değişir. Buna karşın kontrol tasarımının koca araç kutusu, Laplace ve frekans yöntemleri, doğrusal sistemler için geliştirilmiştir. Köprüyü kuran şey lineerleştirmedir: bir çalışma noktası seçilir ve sistemin o nokta çevresindeki davranışı teğet doğrusuyla, yani birinci dereceden Taylor açılımıyla yaklaştırılır. Küçük sapmalar için sinüs teta yaklaşık tetaya, karekök ise yaklaşık doğrusal bir bağıntıya dönüşür. Model artık yalnızca o çalışma noktası ve küçük sapmalar için geçerlidir. Büyük sapmalarda doğrusal model yanıltabilir; bu yüzden kazanç zamanlama ve doğrusal olmayan yöntemleri ileride ayrıca göreceğiz.

### 01.5 Ters Sarkaç: Kararsızın Modeli (0:49)

Ters sarkaç, kontrol mühendisliğinin en sevilen sınavıdır: çubuğu yukarıda dengede tutmak gerekir, oysa yerçekimi her sapmayı büyütür. Küçük açı yaklaşımıyla hareket denklemi, açının ikinci türevinin açıyla aynı işaretli olduğunu gösterir; karakteristik köklerden biri sağ yarı düzlemde, artı kök g bölü l’dedir. Bu kararsız kutup, geri besleme olmadan her küçük sapmanın üstel olarak büyümesi demektir. Arabayı sağa sola hareket ettirerek çubuğun tepesini yakalamak, durum geri beslemesinin en saf örneğidir: hem açı hem açısal hız ölçülür ya da kestirilir ve itme kuvveti buna göre seçilir. Laboratuvarlarda ters sarkaç, PID ayarından LQR’a ve gözlemci tasarımına kadar bütün araçları denemek için bir tezgâh görevi görür.

### Mini Test — Bölüm 01

**S1. Kütle-yay-damper modelinde damper katsayısı b artırılırsa tipik olarak ne olur?**
- A) Salınımlar daha uzun süre devam eder
- B) Sistemin doğal frekansı sonsuza gider
- C) Salınımlar daha hızlı sönümlenir ve sistem daha yavaş oturur
- D) Yayın sertliği azalır ve denge konumu değişmez

> **Doğru cevap: C.** Damper hıza karşı kuvvet üretir ve enerjiyi sönümler. b büyüdükçe sönüm oranı artar, aşma azalır; aşırı sönümde ise yerleşme yavaşlar.

**S2. Birinci mertebe bir sistemin basamak cevabında son değerin %63,2’sine ulaşma süresi neyi verir?**
- A) Yükselme süresini
- B) Zaman sabiti τ’yu
- C) Sönüm oranı ζ’yi
- D) Doğal frekans ωn’i

> **Doğru cevap: B.** Birinci mertebe yanıt 1 − e^(−t/τ) olduğundan t = τ anında değer son değerin 1 − e^(−1) ≈ %63,2’sine eşittir.

---

## Bölüm 02 — Laplace ve Transfer Fonksiyonları

*LAPLACE & TRANSFER · Diferansiyel denklemlerin s-düzlemine taşınması: kutuplar, sıfırlar ve blok diyagramların cebiri.*

**4 sahne · 3:19**

### 02.1 Laplace Dönüşümü: Zaman → s (0:50)

Zaman alanındaki diferansiyel denklemleri çözmek çoğu zaman zahmetlidir; özellikle giriş işareti değiştiğinde her seferinde baştan integral almak gerekir. Laplace dönüşümü burada devreye girer: bir f fonksiyonunu sıfırdan sonsuza, e üzeri eksi s t çarpanıyla integralleyip s değişkeninin fonksiyonuna çevirir. Sihri türevden gelir: zaman alanında türev almak, s düzleminde s ile çarpmaya dönüşür. Böylece diferansiyel denklem cebirsel bir denkleme indirgenir; başlangıç koşulları da kaynağa kendiliğinden eklenir. Ayrıca iki fonksiyonun zamanda konvolüsyonu, s düzleminde basitçe çarpıma dönüşür. Öğrencilerin ezberlediği basamak, darbe ve üstel çiftleri bu sayede transfer fonksiyonu kurmanın alfabesi hâline gelir.

### 02.2 Transfer Fonksiyonu G(s) (0:48)

Sıfır başlangıç koşuluyla, çıkışın Laplace dönüşümünün girişinkine oranına transfer fonksiyonu denir. G(s) eşittir Y(s) bölü U(s). Bu oran, sistemi içeriden görmemize gerek kalmadan giriş-çıkış ilişkisini özetler; genellikle payı sıfırları, paydası kutupları taşıyan iki polinomun oranıdır. Giriş bir darbe olduğunda Laplace dönüşümü bir olduğundan çıkış doğrudan G(s)’in ters dönüşümü, yani dürtü yanıtıdır. Basamak girişi için çıkış G(s)’in s’ye bölümüdür. Transfer fonksiyonu yalnızca doğrusal, zamanla değişmeyen ve toplanırlık sağlayan sistemler için tanımlıdır; başlangıç koşulları sıfır değilse toplamsal terimler ayrıca eklenmelidir. Bu gösterim, karmaşık blok diyagramlarını basit cebirsel ifadelere çevirmenin anahtarıdır.

### 02.3 Kutuplar ve Sıfırlar (0:53)

Transfer fonksiyonunun paydasını sıfır yapan karmaşık sayılara kutuplar, payını sıfır yapanlara ise sıfırlar denir. Kutuplar sistemin kişiliğidir: kapalı çevrim dışarıdan zorlanmadığında çıkış, kutupların belirlediği e üzeri p t terimlerinin toplamı gibi davranır. Sol yarı düzlemdeki kutuplar söner, sanal eksendeki kutuplar kalıcı salınım üretir, sağ yarı düzlemdekiler ise büyüyerek kararsızlığa yol açar. Bu yüzden s-düzlemi bir kararlılık haritasıdır. Sıfırlar ise belirli frekanslarda sistemin çıkışını bastırır, bazı kutupların etkisini görünmez kılar; ancak tek başlarına kararlılığı belirlemezler. Kutup-sıfır haritasını okuyabilen bir mühendis, transfer fonksiyonunun davranışını daha denklemi çözmeden tahmin eder. Kök yer eğrisi ve frekans tasarımı hep bu harita üzerinde oynanır.

### 02.4 Blok Diyagramı İndirgeme (0:48)

Karmaşık bir sistem, kutuların oklarla birbirine bağlandığı bir blok diyagramıyla çizilir. Bu diyagramın güzelliği, cebir kurallarıyla sadeleştirilebilmesidir. Art arda bağlı bloklar çarpılır; paralel yolların çıkışları toplanır. En önemlisi geri besleme kuralıdır: ileri yol G ve geri besleme yolu H ise kapalı çevrim transfer fonksiyonu G bölü bir artı G H olur. Negatif geri beslemede bu payda, bir artı çarpım, kararlılığın ve duyarlılığın kalbidir. Toplama noktalarını taşımak veya ayrılma noktalarını blok içinden geçirmek için blokların uygun oranlarla çarpılması gerekir. Çok döngülü sistemlerde Mason’ın kazanç formülü, döngü kazançlarını ve dokunmayan döngüleri sayarak sonucu kestirme yoldan verir.

### Mini Test — Bölüm 02

**S1. Laplace dönüşümünde zaman alanındaki türev alma işlemi (sıfır başlangıç koşuluyla) s-düzleminde neye karşılık gelir?**
- A) s ile bölmeye
- B) s ile çarpmaya
- C) Zamanda kaydırmaya
- D) Frekansı ikiye katlamaya

> **Doğru cevap: B.** L{d f/dt} = s F(s) − f(0). Sıfır başlangıç koşulunda türev, s ile çarpma hâline gelir; diferansiyel denklem cebirsel denkleme dönüşür.

**S2. Sürekli zamanlı bir transfer fonksiyonunun s-düzlemindeki kutupları için hangisi doğrudur?**
- A) Sanal eksendeki kutuplar her zaman sönümlü kararlılık verir
- B) Sağ yarı düzlemdeki basit bir kutup sönümlü kararlılık verir
- C) Sol yarı düzlemdeki kutuplar sönümlü kararlılık verir; sağ yarı düzlemdekiler kararsızlık verir
- D) Kararlılık yalnızca sıfırların konumuna bağlıdır

> **Doğru cevap: C.** p = σ + jω kutbu için zaman terimi e^(σt)’dir. σ < 0 ise (sol yarı düzlem) terim söner; σ > 0 ise büyür. Sanal eksende σ = 0 olup sürekli eşit genlikli salınım olur.

---

## Bölüm 03 — Zaman Cevabı ve Kararlılık

*ZAMAN CEVABI · Bir tık, bir salınım, bir oturma: birinci ve ikinci mertebe sistemlerin karakteri ve Routh-Hurwitz testi.*

**4 sahne · 3:17**

### 03.1 Birinci Mertebe: Zaman Sabiti (0:48)

Birinci mertebe bir sistemin transfer fonksiyonu kazanç bölü zaman sabiti çarpı s artı bir biçimindedir. Girişe basamak uygulandığında çıkış, sıfırdan başlayıp son değere üstel bir eğriyle yaklaşır; eğrinin en dik olduğu yer başlangıçtır. Zaman sabiti bu yükselişin hızını belirler. Değişimin yüzde altmış üç nokta ikisi bir tau’da, yüzde doksan beşi üç tau’da, yüzde doksan dokuz nokta üçü beş tau’da tamamlanır. Aşma yoktur, salınım yoktur; sistem her zaman kararlıdır çünkü tek kutbu eksi bir bölü tau’da, yani sol yarı düzlemdedir. Frekans ekseninde ise aynı zaman sabiti sistemin köşe frekansını belirler; geniş bant demek hızlı zaman cevabı, dar bant demek yavaş ama gürültüye dayanıklı bir sistem demektir.

### 03.2 İkinci Mertebe: ζ ve ωn (0:55)

İkinci mertebe sistemlerin davranışını iki sayı belirler: doğal frekans omega n ve sönüm oranı zeta. Standart transfer fonksiyonu, omega n kare bölü s kare artı iki zeta omega n s artı omega n kare biçimindedir. Kutuplar eksi zeta omega n artı eksi kök içinde omega n kök bir eksi zeta kare olarak yerleşir. Sönüm oranı sıfırsa kutuplar sanal eksendedir ve sistem hiç sönümlenmeden salınır. Sıfır ile bir arasındaysa karmaşık eşlenik kutuplar vardır; çıkış salınarak söner. Tam olarak birde kutuplar çakışır, buna kritik sönüm denir ve sistem salınmadan mümkün olan en hızlı biçimde oturur. Birden büyükse sistem aşırı sönümlüdür, iki ayrı gerçek kutbu vardır ve yavaşlar. Kontrol tasarımında sıkça zeta için sıfır virgül altı ile sıfır virgül sekiz arası hedeflenir.

### 03.3 Aşma, Yerleşme, Oturma (0:47)

Bir basamak cevabını değerlendirmek için birkaç ölçü kullanırız. Yükselme süresi, çıkışın son değerin yüzde onundan yüzde doksanına ulaşma süresidir. Tepe zamanı, ilk en yüksek noktaya ulaşılan süredir ve yaklaşık pi bölü sönümlü doğal frekansa eşittir. Aşma yüzdesi, tepe değerinin son değeri aşan kısmının yüzde oranıdır; sönüm oranı yalnızca bu orana bağlıdır ve zeta yarım olduğunda yaklaşık yüzde on altı nokta üç çıkar. Yerleşme süresi, cevabın son değerin yüzde iki bandına girip bir daha çıkmadığı süredir ve kabaca dört bölü zeta omega n alınır. Kalıcı hata ise son değerle hedef arasındaki farktır. Bu dört ölçü, farklı denetleyicileri aynı dilde karşılaştırmamızı sağlar.

### 03.4 Routh-Hurwitz: Kararlılık Testi (0:47)

Bir sistemin kararlı olup olmadığını anlamak için bütün kutupları tek tek bulmak gerekmez. Routh-Hurwitz ölçütü, yalnızca karakteristik polinomun katsayılarına bakarak sağ yarı düzlemde kaç kutup bulunduğunu söyler. Katsayılar bir tabloya zigzag biçiminde yerleştirilir; ilk sütundaki işaret değişimlerinin sayısı kararsız kutup sayısına eşittir. Örneğin s küp artı altı s kare artı on bir s artı altı polinomunda bütün katsayılar pozitiftir ve tablonun ilk sütunu altı, on, altı olur; hiç işaret değişimi yoktur, üç kutup da sol yarı düzlemdedir. Katsayılardan biri sıfır veya negatifse ya da bir satır sıfır çıkarsa özel kurallar devreye girer. Ölçüt, kazanç değişirken kararlılık sınırını bulmanın da en hızlı yoludur.

### Mini Test — Bölüm 03

**S1. Sönüm oranı ζ = 0,5 olan ikinci mertebe bir sistemin basamak cevabındaki aşma yüzdesi yaklaşık kaçtır?**
- A) %4,3
- B) %16,3
- C) %35,0
- D) %50,0

> **Doğru cevap: B.** Mp = 100·e^(−πζ/√(1−ζ²)) = 100·e^(−π·0,5/√0,75) ≈ %16,3. ζ = 0,707 için aşma %4,3’e düşer.

**S2. Routh-Hurwitz tablosunda ilk sütunda iki kez işaret değişimi görülüyorsa bu ne anlama gelir?**
- A) Sistemde iki tane sağ yarı düzlem kutbu vardır ve kararsızdır
- B) Sistemde iki tane sıfır vardır
- C) Sistem kritik sönümlüdür
- D) Kazanç iki katına çıkarılmalıdır

> **Doğru cevap: A.** Routh ilk sütunundaki işaret değişimi sayısı, sağ yarı düzlemdeki kök sayısına eşittir. İki değişim, iki kararsız kutup demektir.

---

## Bölüm 04 — Kök Yer Eğrisi

*KÖK YER EĞRİSİ · Kazanç arttıkça kapalı çevrim kutuplarının s-düzlemindeki dansı: dallar, asimptotlar ve sanal eksen geçişi.*

**4 sahne · 3:30**

### 04.1 Kök Yer Eğrisinin Doğuşu (0:51)

Kapalı çevrim karakteristik denklemi bir artı K G H eşittir sıfırdır. Burada K bir kazanç parametresidir. Kök yer eğrisi, K sıfırdan sonsuza giderken bu denklemin köklerinin, yani kapalı çevrim kutuplarının s-düzleminde çizdiği yolların tamamıdır. K sıfırken kapalı çevrim kutupları açık çevrim kutuplarının üzerindedir; K sonsuza giderken dallar açık çevrim sıfırlarına doğru ilerler, sıfır sayısı yetmezse sonsuza uzanır. Örneğin s çarpı s artı iki paydası olan bir sistemde iki kutup sıfır ve eksi ikidedir; kazanç arttıkça bu iki kök birbirine yaklaşır, ortada buluşup sanal eksene dik bir doğrultuda ayrılır. Bu yüzden kök yer eğrisi, kazanç değişiminin kararlılığı ve hızı nasıl etkilediğini tek bir haritada gösteren eşsiz bir tasarım aracıdır.

### 04.2 Dallar, Asimptotlar, Ayrılma (0:54)

Kök yer eğrisini nokta nokta çözmek yerine kurallarla çizmek mümkündür. Dallar kutuplardan başlar, sıfırlarda biter; sayıları açık çevrim kutup sayısı kadardır. Sonlu sıfırlara ulaşamayan dallar sonsuza gider ve sonsuzdaki doğrultuları asimptotlarla belirlenir. Asimptotların gerçek ekseni kestiği ağırlık merkezi, kutupların toplamından sıfırların toplamı çıkarılıp kutup-sıfır farkına bölünerek bulunur. Asimptot açıları ise yüz seksen derece bölü farkın tek katlarıdır. Örneğin sıfır, eksi iki ve eksi dörtte üç kutbu bulunan sistemde üç asimptot vardır: altmış, yüz seksen ve üç yüz derece; merkezleri eksi ikidir. Ayrılma noktaları ise kazancın s’ye göre türevinin sıfır olduğu, yani kazanç eğrisinin tepe yaptığı yerlerdir. Bu kurallar, tasarımcıya kazanç sürgüsünü oynatmadan önce net bir kroki verir.

### 04.3 Sanal Ekseni Aşmak: K_kritik (0:50)

Kök yer eğrisinin en kritik anı, bir dalın sanal ekseni geçtiği andır; çünkü o anda kapalı çevrim kararlılıktan kararsızlığa döner. Bu kritik kazancı bulmanın iki yolu vardır: Routh tablosunu K’ya göre kurup ilk sütunun sıfır olduğu değeri aramak ya da s yerine j omega koyup gerçek ve sanal kısımları ayrı ayrı sıfırlamaktır. Klasik örnekte payda s çarpı s artı iki çarpı s artı dört, yani karakteristik polinom s küp artı altı s kare artı sekiz s artı K’dır. Routh tablosunda kararlılık için K’nın kırk sekizden küçük olması gerekir; tam sınırda kutuplar artı eksi j iki kök iki’dir, yani yaklaşık iki nokta seksen üç radyan bölü saniyede salınırlar. Kazanç kırk sekizi aştığı anda bu iki kutup sağ yarı düzleme geçer ve sistem salınarak büyür.

### 04.4 PID’in İzi: Kutup Ekleme (0:55)

Kök yer eğrisi yalnızca bir analiz aracı değildir; denetleyici tasarlamanın da görsel dilidir. Oransal bir denetleyici yalnızca kazancı değiştirdiğinden kutuplar mevcut dallar üzerinde kayar ve çoğu zaman istenen hız ile yeterli sönüm çatışır. Türevsel etki, yani PD denetleyici, transfer fonksiyonuna bir sıfır ekler; bu sıfır kök yer eğrisini kendine doğru çeker, dalları sol yarı düzleme büker ve sönümü artırır. İntegral etki ise orijine bir kutup ekleyerek kalıcı hatayı sıfırlar ama sisteme doksan derece faz gecikmesi getirir ve kararlılığı zorlar. Bu yüzden PI denetleyicide genellikle kutbun hemen yanına bir sıfır konur. PID ise hem kutup hem iki sıfır ekleyerek hız, sönüm ve kalıcı doğruluk arasında denge kurar. Kök yer eğrisi üzerinde kutup ve sıfırların yerini değiştirerek bu dengeyi doğrudan gözleyebilirsiniz.

### Mini Test — Bölüm 04

**S1. s(s+2)(s+4) açık çevrim paydası için kök yer eğrisinin asimptotlarının ağırlık merkezi (centroid) neresidir?**
- A) −1
- B) −2
- C) −3
- D) −4

> **Doğru cevap: B.** σa = (Σkutuplar − Σsıfırlar)/(n−m) = (0 − 2 − 4 − 0)/3 = −2. Üç asimptot ±60° ve 180° doğrultusundadır.

**S2. PD denetleyicinin eklediği sıfır, kök yer eğrisini tipik olarak nasıl etkiler?**
- A) Dalları sağa iter ve kararlılık payını azaltır
- B) Dalları kendisine doğru çekerek sönümü ve faz marjını artırır
- C) Kalıcı hatayı tek başına sıfırlar
- D) Sistemin tipini bir artırır

> **Doğru cevap: B.** Sıfırın pozitif faz katkısı (faz ilerletme) kök yer eğrisini sola çeker, sönümü ve kararlılık payını artırır. Kalıcı hatayı sıfırlamak integral etkinin işidir.

---

## Bölüm 05 — Frekans Yanıtı: Bode ve Nyquist

*FREKANS YANITI · Sinüs girer, sinüs çıkar: genlik ve fazın frekansla dansı, marjlar ve kararlılığın geometrisi.*

**5 sahne · 4:09**

### 05.1 Sinüs Girer, Sinüs Çıkar (0:47)

Doğrusal, zamanla değişmeyen bir sisteme sinüzoidal bir giriş uyguladığınızda, geçici rejim söndükten sonra çıkış da aynı frekansta bir sinüzoid olur. Değişen yalnızca iki şeydir: genlik ve faz. Çıkışın genliğinin girişe oranı kazanç, çıkışın girişe göre kayması ise faz kaymasıdır. Bu iki sayı frekansın fonksiyonudur ve birlikte sistemin frekans yanıtını oluşturur. Matematiksel olarak bu yanıt, transfer fonksiyonunda s yerine j omega koyarak elde edilir; kazanç G j omega’nın büyüklüğü, faz ise argümanıdır. Frekansı yavaşça taradığınızda sistemin hangi ritimlere nasıl cevap verdiğini görürsünüz. Bu bakış, zaman alanında göremediğimiz gecikmeleri, rezonansları ve kararlılık payını doğrudan açığa çıkarır.

### 05.2 Bode: İki Grafik, Bir Karakter (0:52)

Bode diyagramı frekans yanıtını iki ayrı grafik hâlinde sunar: üstte desibel cinsinden kazanç, altta derece cinsinden faz; yatay eksen ise logaritmik frekanstır. Bu seçim tesadüf değildir; çünkü kazançlar çarpılırken desibeller toplanır, güç yasaları ise log eksende düz doğrulara dönüşür. Bir integratör kazancı her on kat frekansta yirmi desibel düşürür ve fazı sabit eksi doksan derecedir. Birinci mertebe kutup ise köşe frekansına kadar düz kalır, orada üç desibel aşağı düşer; sonrasında on kat frekansta yirmi desibel zayıflar ve fazı toplam eksi doksan dereceye kadar kayar. Kutup frekansında faz kayması tam eksi kırk beş derecedir. Asimptotik çizimler tasarımcıya elde hesap yapma, gerçek eğri ise ince ayrıntıyı kontrol etme imkânı verir.

### 05.3 Kazanç ve Faz Marjı (0:47)

Kapalı çevrim bir sistemin kararlılıktan ne kadar uzakta olduğunu iki sayı özetler: kazanç marjı ve faz marjı. Kazanç marjı, açık çevrim kazancının büyüklüğü bir olan kazanç kesim frekansında ölçülür; bu frekansın ötesine, kazanç daha da artırılırsa sistem kararsızlığa yaklaşır. Faz marjı ise fazın eksi yüz seksen dereceye ulaştığı faz kesim frekansında kazanılan ek fazdır. Sağlam bir tasarımda faz marjı tipik olarak kırk beş ile altmış derece arasında, kazanç marjı ise en az altı ile on desibel civarında tutulur. Marjlar gecikmelere, modele eklenen küçük kutuplara ve kazanç belirsizliklerine karşı bir tampon görevi görür. Bode diyagramında bu marjları iki yatay çizgi ve iki işaretle doğrudan okuyabilirsiniz.

### 05.4 Nyquist Eğrisi ve −1 Noktası (0:48)

Nyquist ölçütü, frekans yanıtını karmaşık düzlemde bir eğri olarak çizer ve kararlılığı eksi bir noktasıyla ilişkilendirir. Açık çevrim G j omega, omega eksi sonsuzdan artı sonsuza taranırken çizilen eğri, sağ yarı düzlemi de kapsayan bir konturun görüntüsüdür. Kapalı çevrim kararlıdır eğer eğri eksi bir noktasını sarım sayısı, açık çevrim sağ yarı düzlem kutuplarının sayısını doğru yönde dengeliyorsa. Payda bir artı G H sıfır olduğunda kapalı çevrim kutbu sağ yarı düzleme geçer; geometrik olarak bu, eksi bir noktasının eğrinin içinde kalmasıdır. Nyquist’in güzelliği, açık çevrim kararsız olsa bile çalışması ve gecikmelerin fazı nasıl döndürdüğünü göstermesidir. Bode’daki marjların gizli geometrisi bu eğride açığa çıkar.

### 05.5 Tasarım Reçeteleri: PM ↔ ζ (0:54)

Faz marjı ile zaman alanı arasındaki bağ, frekans tasarımını sezgiyle birleştirir. İkinci mertebe sistemlerde faz marjı yaklaşık olarak yüz çarpı sönüm oranına eşittir; bu yüzden yüzde on altı aşma hedefleyen sıfır virgül beş sönüm için kırk beş ile elli derece faz marjı istenir. Aşma yüzdesi kabaca faz marjının sinüsünün tersine bağlıdır. Kapalı çevrim bant genişliği ise sistemin ne kadar hızlı tepki vereceğini belirler; doğal frekansla birlikte sönüm oranı büyüdükçe azalır. Daha yüksek bant genişliği daha hızlı cevap demektir ama gürültüyü daha çok geçirir ve gecikme marjını daraltır. Bu yüzden iyi tasarım en yüksek hız peşinde koşmak değil, belirsizliklere karşı yeterli payı koruyarak hedef hıza ulaşmaktır. Bode laboratuvarında kazancı oynatarak bu ödünleşimi canlı izleyeceksiniz.

### Mini Test — Bölüm 05

**S1. Birinci mertebe bir kutup (1/(τs+1)) Bode diyagramında köşe frekansı ω = 1/τ civarında nasıl davranır?**
- A) Kazanç 3 dB artar, faz +45° kayar
- B) Kazanç 3 dB düşer, faz −45° kayar; sonrasında −20 dB/dekad eğim ve −90°’ye yaklaşan faz
- C) Kazanç sabit kalır, faz değişmez
- D) Kazanç −40 dB/dekad eğimle düşer, faz −180° olur

> **Doğru cevap: B.** Köşe frekansında |G(jω)| = 1/√2 (−3 dB) ve faz = −45°’dir. Yüksek frekansta eğim −20 dB/dekad, faz −90°’ye gider.

**S2. Faz marjı 30°’ye düşürülmüş bir kapalı çevrim sistem için hangisi tipik olarak beklenir?**
- A) Aşma azalır, sistem daha sağlam olur
- B) Aşma artar, salınım eğilimi ve gecikmeye duyarlılık büyür
- C) Sistemin kalıcı hatası sıfır olur
- D) Bant genişliği her zaman artar

> **Doğru cevap: B.** PM ≈ 100ζ ilişkisi gereği 30° PM yaklaşık 0,3 sönüm oranına karşılık gelir; aşma %37 civarına çıkar, salınım ve gecikme duyarlılığı artar.

---

## Bölüm 06 — PID Denetleyici

*PID DENETLEYİCİ · Şimdiki hata, geçmişin birikimi ve geleceğin tahmini: oransal, integral ve türevsel etkinin ustalığı.*

**5 sahne · 4:12**

### 06.1 P: Şimdiki Hata (0:50)

Oransal denetleyici en sade olandır: hata ne kadar büyükse düzeltme o kadar büyüktür. Kontrol işareti, kazanç Kp ile hata e’nin çarpımıdır. Kp’yi artırmak sistemi hızlandırır, bozuculara karşı daha çevik yapar ve kalıcı hatayı küçültür; ama faz payını da aşındırır, aşmayı ve salınımı büyütür. Sıfır tipi bir sistemde basamak referansa karşı kalıcı hata, bir bölü bir artı açık çevrim kazancı kadardır; yani Kp’yi sonsuza götürmeden bu hatayı sıfırlayamazsınız. Oransal kontrol bu yüzden çoğu zaman tek başına yeterli değildir. Geçmişten gelen birikimi ve geleceğe dair bir öngörüyü eklemek gerekir. Tıpkı eski buhar makinesi governorunda olduğu gibi, dengeyi bulmak kazancı doğru ayarlamakla başlar.

### 06.2 I: Geçmişin Birikimi (0:49)

İntegral etki, hatanın zaman içindeki birikimini kontrol işaretine katar. Denetim işareti, integral kazancı Ki çarpı hatanın integralidir. Küçük ama sürekli kalan bir hata bile integrali büyütür ve sonunda sistemi harekete geçirir; bu yüzden integral, basamak referansa ve sabit bozuculara karşı kalıcı hatayı sıfırlar. Bedeli ise faz gecikmesidir: entegratör eksi doksan derece faz getirir, sistem yavaşlar ve salınım eğilimi artar. Ayrıca kontrol işareti fiziksel sınırına dayandığında integral birikmeye devam eder; buna integral windup denir ve sistem hedefi aştıktan sonra bile itmeyi sürdürür. Pratik PID tasarımında integral kazancını ölçülü tutmak ve doyuma karşı koruma eklemek neredeyse zorunludur.

### 06.3 D: Geleceğin Tahmini (0:50)

Türevsel etki, hatanın değişim hızına bakar; yani hatanın birazdan nereye gideceğini tahmin eder. Kontrol işaretine türev kazancı Kd çarpı hatanın türevini eklemek, sistemin hızlanmasını görünce frene basmaya benzer. Bu, sönümü artırır, aşmayı azaltır ve faz marjını yükseltir; dolayısıyla daha yüksek oransal kazanç kullanmaya izin verir. Ancak türev gürültüye son derece duyarlıdır: ölçümdeki küçük bir titreme türevde büyük sıçramalara dönüşür. Ayrıca referans aniden değiştiğinde hatanın türevi sonsuza yaklaşır ve kontrol işareti kısa bir darbe yer, buna türetim vuruşu denir. Bu yüzden gerçek uygulamada türev her zaman bir alçak geçiren filtreyle sınırlanır ve çoğu zaman referans yerine ölçülen çıktı üzerinden alınır.

### 06.4 Pratik PID: Filtre ve Anti-Windup (0:51)

Ders kitaplarındaki ideal PID ile gerçek denetleyici arasında önemli farklar vardır. Önce türev terimi birinci mertebe bir filtreyle sınırlanır: türev kazancı N ile bölünür, filtre zaman sabiti türev süresinin N’e bölümüdür; N tipik olarak sekiz ile yirmi arasında seçilir. İkinci olarak, çıkış doyduğunda integralin birikmesini engelleyen anti-windup mekanizması eklenir; geri hesaplama ya da koşullu entegrasyon en yaygın yöntemlerdir. Üçüncü olarak ayar formu önemlidir: paralel, standart ya da seri biçimler aynı fiziksel davranışı farklı katsayılarla yazar. Referans ağırlıkları ise oransal ve türevsel terimlerin yalnızca ölçülen değere uygulanmasını sağlayarak basamak geçişlerini yumuşatır. Bunlar sahada PID’in gerçekten işe yaramasını sağlayan detaylardır.

### 06.5 Ayar Kuralları: Ziegler-Nichols ve AMIGO (0:51)

PID katsayılarını bulmanın ilk sistematik yolu Ziegler ve Nichols’un yirminci yüzyılın ortasında önerdiği kurallardır. Basamak yanıtı yönteminde sistemin tepki eğrisinden gecikme ve zaman sabiti kestirilir; bu ikisinden oransal, integral ve türev katsayıları hesaplanır. Salınım yönteminde ise yalnızca oransal kazanç artırılarak sistemin sabit genlikle salınmaya başladığı kritik kazanç ve salınım periyodu bulunur. Bu değerlerden PID katsayıları türetilir; ancak bu kurallar agresif ayarlar üretir, aşmayı yüzde on ile yirmi arasına çıkarabilir. AMIGO ve Cohen-Coon gibi yöntemler ile röle tabanlı otomatik ayar daha ölçülü sonuçlar verir. Her durumda bu formüller başlangıç noktasıdır; son ayar model, gürültü ve güvenlik sınırları gözetilerek yapılır.

### Mini Test — Bölüm 06

**S1. Sıfır tipi bir sistemde yalnızca oransal denetleyici kullanılırsa basamak referansa karşı kalıcı hata nasıl olur?**
- A) Her zaman sıfırdır
- B) Kp artırıldıkça azalır ama sonlu kalır
- C) Kp artırıldıkça büyür
- D) Yalnızca sönüm oranına bağlıdır

> **Doğru cevap: B.** Tip 0 sistemde ess = 1/(1 + Kp·K) olur. Kp → ∞ limitinde sıfıra yaklaşır ama sonlu Kp için sıfırlanmaz; kalıcı hatayı sıfırlamak için integral gerekir.

**S2. Pratik PID’te türev terimine filtre eklenmesinin temel nedeni nedir?**
- A) İntegral windup’ı önlemek
- B) Kalıcı hatayı sıfırlamak
- C) Ölçüm gürültüsünün türevde büyük sıçramalara yol açmasını sınırlamak
- D) Sistem tipini artırmak

> **Doğru cevap: C.** Saf türev yüksek frekans kazancını sınırsız büyütür; gürültü kontrol işaretinde büyük titremeler yaratır. Tf = Td/N filtre zaman sabiti türevi sınırlar.

---

## Bölüm 07 — İleri PID ve Kazanç Zamanlama

*İLERİ PID · İleri besleme, kaskad döngüler, kazanç zamanlama ve sarsıntısız geçiş: PID’in gerçek endüstriyel hâli.*

**4 sahne · 3:14**

### 07.1 İleri Besleme: Bozucuyu Önceden Gör (0:47)

Geri besleme her zaman hatayı görüp düzeltir; yani geç kalır. Eğer bir bozucuyu hata büyümeden önce ölçebiliyorsanız, ileri besleme devreye girer. Bozucu ile çıktı arasındaki transfer fonksiyonunu, düzeltici yolu ise girişten çıktıya giden transfer fonksiyonunu ters çevirerek seçersiniz. Bu model ters çevrimi idealde bozucunun etkisini tamamen iptal eder. Ne var ki gerçek sistemlerde ters çevrim kararsız ya da gerçekleştirilemez olabilir, gecikmeler ve model hataları kusursuz iptale izin vermez. Bu yüzden ileri besleme geri beslemenin yerini almaz, onu destekler: ileri besleme yükün büyük kısmını taşır, PID ise kalan hatayı kapatır. Aynı fikir referans şekillendirme ön filtresinde de kullanılır.

### 07.2 Kaskad Kontrol: İç ve Dış Döngü (0:49)

Bir sistemde hem hızlı hem yavaş iki ölçülebilir büyüklük varsa, tek döngü yerine iç içe iki döngü kurmak çoğu zaman daha iyidir. Kaskad kontrolde dış döngü yavaş değişkeni, örneğin sıcaklığı ölçer ve iç döngüye bir hedef üretir; iç döngü ise vana konumu ya da akış gibi hızlı değişkeni denetler. İç döngünün bant genişliği dış döngünün en az üç ile on katı seçilir; böylece dışarıdan bakıldığında iç döngü neredeyse anlık çalışır. Soğutucu akışındaki ani dalgalanma, tedarik basıncındaki düşüş gibi dış bozucular iç döngüde daha sıcaklık etkilenmeden bastırılır. Ayrıca doğrusal olmayan vana karakteristiği de iç döngü sayesinde etkisizleşir. Kaskad, tek döngüyle çözülemeyen hız ile kararlılık çatışmasının en zarif cevabıdır.

### 07.3 Kazanç Zamanlama: Değişen Sistemler (0:46)

Bir sistemin davranışı çalışma noktasına göre değişiyorsa, tek bir sabit PID ayarı her yerde iyi olamaz. Uçağın dinamiği hıza, tankın seviyesi sıvı yüksekliğine, robot kolunun eylemsizliği ise uzantısına bağlıdır. Kazanç zamanlama, sistemin anlık çalışma noktasını ölçüp o noktada tasarlanmış katsayılar arasında geçiş yapmaktır. Doğrusallaştırma hâlâ işe yarar ama artık tek bir teğet doğrusu yerine çalışma noktasına göre bir aile kullanılır. Bu yaklaşımın riski, geçiş anlarında oluşabilecek sıçramalar ve zamanlama değişkeni yanlış ölçülürse ortaya çıkan kestirim hatasıdır. Bu yüzden kazançlar genelde interpolasyonla yumuşatılır ve geçişler sarsıntısız aktarım yöntemleriyle desteklenir.

### 07.4 Sarsıntısız Geçiş: Bumpless Transfer (0:52)

Operatör sistemi manuel moddan otomatik moda aldığında ya da iki farklı ayar seti arasında geçtiğinde, kontrol işaretinin aniden sıçramaması gerekir. Aksi hâlde motor zıplar, vana çarpar, ürün bozulur. Bunun için integral durumu, manuel moddayken çıkışla uyumlu tutulur: integral terimi sürekli olarak mevcut kontrol işaretine yetişecek biçimde güncellenir. Otomatik moda geçildiğinde denetleyici kaldığı yerden devam eder; buna sarsıntısız geçiş denir. Aynı zamanda referans, rampa şeklinde yumuşatılarak oransal ve türevsel vuruşlar da engellenir. Kaskad sistemlerde iç döngünün hedefi dış döngünün çıkışıyla sınırlandırılır. Bu ayrıntılar ilk bakışta küçük görünür ama gerçek tesislerde kontrolün güvenilirliğini belirleyen şey çoğu zaman bu geçiş mantığıdır.

### Mini Test — Bölüm 07

**S1. Kaskad kontrolde iç döngünün bant genişliği dış döngüye göre neden daha yüksek seçilir?**
- A) İç döngünün sensörü daha pahalı olduğu için
- B) İç döngü hızlı iç bozucuları dışarıdan bakıldığında neredeyse anlık bastırsın diye
- C) Dış döngünün integral terimini sıfırlamak için
- D) Kazanç marjını sıfırlamak için

> **Doğru cevap: B.** İç döngü yeterince hızlıysa dış döngü onu kısa bir gecikmeyle takip eder; iç bozucular dış değişkeni etkilemeden iç döngüde bastırılır.

**S2. Sarsıntısız geçiş (bumpless transfer) için manuel moddayken en kritik hazırlık hangisidir?**
- A) Türev kazancını sıfırlamak
- B) İntegral durumunu mevcut kontrol çıkışıyla uyumlu tutmak (izleme)
- C) Referansı sıfırda tutmak
- D) Ölçüm filtresini kapatmak

> **Doğru cevap: B.** İntegral terimi kontrol çıkışını izleyerek güncellenirse otomatik moda geçişte çıkış aynı değerden devam eder ve sıçrama olmaz.

---

## Bölüm 08 — Durum Uzayı ve Geri Besleme

*DURUM UZAYI · Sistemin içini görmek: durum denklemleri, kontrol edilebilirlik, kutup atama ve LQR ile en iyi uzlaşma.*

**5 sahne · 4:07**

### 08.1 Durum Uzayı: Sistemin İçini Görmek (0:50)

Transfer fonksiyonu sistemi yalnızca giriş ve çıkıştan görür; oysa içeride birbirine bağlı birden çok enerji deposu vardır. Durum uzayı bu iç değişkenleri açıkça yazar. Durum denklemi, durum vektörünün türevinin A matrisi çarpı durum artı B matrisi çarpı girişe eşit olduğunu söyler; çıktı denklemi ise çıktının C durum artı D giriş olduğunu. Durum vektörünün boyutu, sistemin hafızasıdır; kütle-yay-damperde konum ve hız, motorda akım ve açısal hız bu hafızayı oluşturur. Bu gösterim tek bir transfer fonksiyonuyla anlatılamayan çok girişli çok çıkışlı sistemleri de kapsar. Ayrıca faz portresinde durumun iki boyutlu düzlemde nasıl aktığını görürüz. Apollo’nun rehberlik bilgisayarından modern uçuş kontrolüne kadar geri besleme tasarımı bu dilde yazılır.

### 08.2 Kontrol Edilebilirlik ve Gözlenebilirlik (0:50)

Durum uzayında iki temel soru sorarız. Birincisi: girişi kullanarak sistemi herhangi bir başlangıç durumundan istediğim duruma sonlu zamanda götürebilir miyim? Bu, kontrol edilebilirliktir ve B, AB, A kare B diye devam eden kontrol edilebilirlik matrisinin tam mertebeli olmasıyla sınanır. İkincisi: çıktı geçmişine bakarak bütün durumu kestirebilir miyim? Bu da gözlenebilirliktir ve C, CA, CA kare diye giden gözlenebilirlik matrisinin tam mertebeli olmasıyla anlaşılır. Eğer bir mod hem kontrol edilemiyor hem de gözlenemiyorsa sistemin o parçası kararlıysa ona dokunmaya gerek yoktur; değilse hiçbir denetleyici onu kurtaramaz. Bu iki kavram, tasarıma başlamadan önce sistemin ne kadarının gerçekten bizim kontrolümüzde olduğunu söyler.

### 08.3 Durum Geri Beslemesi: u = −Kx (0:48)

Bütün durumlar ölçülebiliyorsa kontrol en güzel hâline kavuşur: kontrol işaretini durumların doğrusal bir bileşkesi olarak geri besleriz. u eksi K çarpı x. Kapalı çevrim dinamiği artık A eksi B K matrisiyle belirlenir. Burada K bir kazanç satır vektörüdür ve n boyutlu bir sistemde n adet kapalı çevrim kutbunu istediğimiz yere taşıyabiliriz; yeter ki sistem kontrol edilebilir olsun. İkinci mertebe bir sistemde K’nın iki elemanı sönüm oranını ve doğal frekansı belirler. Üçüncü mertebe ve üstü için Ackermann formülü kullanılır ya da doğrudan istenen karakteristik polinomun katsayıları eşitlenir. Ancak gerçekte bütün durumlar ölçülemez; bu yüzden kutup atama tek başına yeterli değildir, gözlemciye ihtiyaç duyarız.

### 08.4 LQR: En İyi Uzlaşma (0:50)

Kutup atamada kutupları nereye koyacağımıza biz karar veririz; peki ya en iyi yer neresidir? Doğrusal karesel regülatör, bu soruya bir maliyet fonksiyonu tanımlayarak cevap verir: durum sapmalarının karelerinin ağırlıklı toplamı ile kontrol çabasının karelerinin ağırlıklı toplamının zaman içindeki integralini en küçüklemek. Q matrisi hangi durumları önemsediğimizi, R ise ne kadar enerji harcamaya razı olduğumuzu söyler. Çözüm, cebirsel Riccati denklemini sağlayan P matrisi ve K eşittir R tersi çarpı B devrik çarpı P kazancıdır. Bu tasarım kontrol edilebilir sistemler için kapalı çevremin kararlılığını kendiliğinden garanti eder. R büyükse denetleyici temkinli, Q büyükse agresif olur; mühendisin işi bu iki ağırlığı fiziksel hedeflere göre seçmektir.

### 08.5 Kutup Atama ve LQR Karşılaştırması (0:49)

Kutup atama ile LQR kardeştir ama farklı sorulara cevap verir. Kutup atama doğrudan zaman alanı hedeflerini konuşur: yerleşme süresi, aşma, salınım frekansı. LQR ise durum sapması ile kontrol enerjisi arasındaki ödünleşimi optimize eder ve doğal olarak iyi bir denge bulur. İki yöntemde de referansı takip etmek için ileri yol kazancı eklenir; hedef durum sabitse N bar, integral etkili referans için ise bir entegratör ya da ön filtre kullanılır. Gerçek uygulamada çoğu zaman çıkış ölçülür, durumlar gözlemciyle kestirilir ve denetleyici bu kestirimlerle çalışır. Ayrılma ilkesi sayesinde denetleyici ve gözlemci kutupları ayrı ayrı tasarlanabilir. Bir sonraki bölümde tam da bu gözlemci ve Kalman kestiricisi konusuna dalıyoruz.

### Mini Test — Bölüm 08

**S1. Kontrol edilebilirlik matrisi [B  AB  A²B] tam mertebeli değilse bu ne anlama gelir?**
- A) Sistem her durumdan her duruma götürülemez; bazı modlar girişle etkilenemez
- B) Sistemin bütün kutupları sağ yarı düzlemdedir
- C) Çıkış gürültüsüz ölçülüyordur
- D) LQR kazancı her zaman sonsuz olur

> **Doğru cevap: A.** Kontrol edilebilirlik matrisinin rankı durum boyutundan küçükse ulaşılamayan bir alt uzay vardır; o modlar girişle taşınamaz ya da bastırılamaz.

**S2. LQR tasarımında R ağırlığı büyütülürse tipik olarak ne olur?**
- A) Kontrol çabası artar, sistem daha agresif olur
- B) Kontrol çabası ucuzladığı için kapalı çevrim hızlanır
- C) Kontrol çabası pahalılaşır; kazançlar küçülür, cevap daha yavaş ve temkinli olur
- D) Sistemin kararlılığı garanti edilemez

> **Doğru cevap: C.** R kontrol girişinin maliyetini ağırlaştırır. LQR daha küçük K seçer; daha az eylem, daha yavaş ama daha az enerji harcayan bir cevap ortaya çıkar.

---

## Bölüm 09 — Gözlemciler ve Kestiriciler

*GÖZLEMCİLER · Her durum ölçülemez: Luenberger gözlemcisinden Kalman filtresine, belirsizliği ölçerek kestirmek.*

**4 sahne · 3:29**

### 09.1 Durumun Tamamı Ölçülemez (0:52)

Durum geri beslemesi bütün durumların bilinmesini ister, ama sahada bu lüks nadiren vardır. Bir motorda açı enkoderle kolayca ölçülür; hız ise genellikle ya pahalı bir takometreyle ya da sayısal türevle bulunur. Türev almak gürültüyü büyütür. Kimyasal reaktörde derişim, uçakta hücum açısı, gimbalde eksen hızı çoğu zaman doğrudan ölçülemez. İşte burada gözlemci devreye girer: sistemin modelini ve elimizdeki giriş-çıkış ölçümlerini kullanarak ölçemediğimiz durumları kestiren bir yazılım filtresi. Gözlemcinin iki büyük ailesi vardır: belirsizliği bilinmeyen ama sınırlı sayan deterministik Luenberger gözlemcisi ve gürültülerin istatistiğini modelleyen Kalman filtresi. Rudolf Kalman’ın 1960’taki bu katkısı, kontrol ile sinyal işlemeyi tek bir olasılıksal çatı altında birleştirdi.

### 09.2 Luenberger Gözlemcisi (0:52)

Luenberger gözlemcisi, sistemin bir kopyasını kendi içinde çalıştırır ve gerçek sistemle arasındaki çıktı farkıyla bu kopyayı düzeltir. Denklem, kestirilen durumun türevinin A çarpı kestirim artı B çarpı giriş artı L çarpı ölçülen çıktı eksi kestirilen çıktıya eşit olduğunu söyler. Buradaki L gözlemci kazancıdır. Kestirim hatasının dinamiği A eksi L C matrisiyle yönetilir; yani gözlemci tasarımı, A eksi L C’nin kutuplarını istediğimiz yere koymaktan ibarettir. Bu, durum geri beslemesiyle tam bir dualite içindedir: A’nın devriği ve C’nin devriği ile aynı kutup atama problemi. Gözlemci kutupları genellikle denetleyici kutuplarından iki ile beş kat daha hızlı seçilir; ancak çok hızlı gözlemci gürültüyü de büyütür. Bu yüzden hız ile gürültüye dayanıklılık arasında dikkatli bir denge kurulur.

### 09.3 Ayrık Gözlemci ve Öngörücü (0:52)

Sayısal denetleyiciler ayrık zamanda çalışır; gözlemci de ayrık zamanda yazılmalıdır. Ayrık sistem modeli, durumun bir sonraki örnekte A d çarpı durum artı B d çarpı giriş olduğunu söyler. Ayrık Luenberger gözlemcisi de aynı mantıkla, bir sonraki kestirimi ölçülen çıktı ile mevcut kestirim arasındaki farkla düzeltir. Burada iki seçenek vardır: mevcut ölçümü güncellemede kullanan güncelleyici gözlemci ve yalnızca bir önceki çıktıyı kullanan öngörücü gözlemci. Güncelleyici gözlemci bir örnek gecikme ekler ama süreç gürültüsüne daha iyi dayanır. Ayrık tasarımda kutuplar z-düzleminde birim çemberin içine yerleştirilir; akıllıca seçilen kutuplarla sonlu adımda sıfır hata veren ölü zaman gözlemcisi bile kurulabilir. Ayrık cebirsel Riccati denklemi, sonraki bölümde göreceğimiz Kalman filtresinin da kalbinde yer alır.

### 09.4 Kalman Filtresi: Belirsizliği Tartmak (0:52)

Gerçek ölçümler rastgele gürültüyle, gerçek süreçler ise modellenemeyen bozucularla doludur. Kalman filtresi bu iki belirsizliği varyanslarla tartar ve her adımda iki işlem yapar: öngörü ve düzeltme. Öngörü adımında model, durumu ve kovaryansı bir sonraki ana taşır; süreç gürültüsü kovaryansı büyütür. Düzeltme adımında ölçüm gelince yenilik, yani ölçülen ile öngörülen çıktı arasındaki fark hesaplanır. Kalman kazancı, kovaryans ile ölçüm gürültüsünün oranına göre bu yeniliğe ne kadar güvenileceğini belirler. Ölçüm gürültüsü büyükse kazanç küçülür, filtre modele güvenir; süreç gürültüsü büyükse kazanç büyür, filtre ölçüme koşar. Böylece kestirim belirsizliği kendiliğinden dengelenir ve kovaryans matrisi gözle görülür biçimde küçülür.

### Mini Test — Bölüm 09

**S1. Luenberger gözlemcisinde hata dinamiği A − LC matrisiyle verilir. Gözlemcinin kararlı ve hızlı çalışması için ne gerekir?**
- A) A − LC’nin bütün özdeğerleri sol yarı düzlemde (ayrıkta birim çember içinde) olmalı
- B) L kazancı sıfır olmalı
- C) C matrisi sıfır olmalı
- D) A’nın bütün özdeğerleri sağ yarı düzlemde olmalı

> **Doğru cevap: A.** Hata e(t) = x − x̂ için ė = (A − LC)e olur. L, A − LC’nin kutuplarını istenen yere taşıyacak biçimde seçilir; hata bu kutuplara göre söner.

**S2. Kalman filtresinde ölçüm gürültüsü kovaryansı R büyütülürse Kalman kazancı ve filtre davranışı nasıl değişir?**
- A) Kazanç büyür, filtre ölçüme daha çok güvenir
- B) Kazanç küçülür, filtre modelin öngörüsüne daha çok güvenir
- C) Kazanç değişmez, kovaryans sonsuza gider
- D) Filtre kararsız hâle gelir

> **Doğru cevap: B.** K = P⁻Cᵀ(CP⁻Cᵀ + R)⁻¹ ifadesinde R büyüdükçe payda büyür ve K küçülür; yenilik daha az düzeltme yapar, model tahmini öne çıkar.

---

## Bölüm 10 — Ayrık Zaman Kontrolü

*AYRIK ZAMAN · Sürekli dünyayı örnekleyip z-düzlemine taşımak: tutucular, dijital PID, Tustin dönüşümü ve örnekleme periyodu.*

**4 sahne · 3:23**

### 10.1 Örnekleme ve z-Dönüşümü (0:50)

Bugünün denetleyicileri bilgisayar içinde çalışır; yani sürekli sinyali belirli aralıklarla örnekler ve hesaplarını ayrık sayılarla yapar. Sürekli zamanın Laplace değişkeni s iken, ayrık zamanın değişkeni z’dir ve z eşittir e üzeri s T bağıntısıyla s’ye bağlanır. Burada T örnekleme periyodudur. Bu bağıntı s-düzlemindeki sol yarı düzlemi z-düzleminde birim çemberin içine katlar; sanal eksen ise birim çemberin kendisine dönüşür. Dolayısıyla ayrık zamanlı bir sistem kararlıdır, ancak ve ancak bütün kutupları birim çemberin içinde kalırsa. Sürekli kök yer eğrisinin ayrık karşılığı da bu çemberin içinde çizilir. Örnekleme periyodu büyüdükçe katlama bozulması artar; bu yüzden hem kararlılık hem de frekans yanıtı örnekleme hızından doğrudan etkilenir.

### 10.2 ZOH ve Ayrık Sistem Modeli (0:51)

Sayısal denetleyici bir kontrol değeri hesapladığında, bu değeri bir sonraki örneklemeye kadar sabit tutmak gerekir; buna sıfır mertebe tutucu denir. Sıfır mertebe tutucu, ayrık komutları sürekli bir basamak sinyaline çevirir ve bu yüzden ortalama yarım örnekleme periyodu kadar faz gecikmesi getirir. Sürekli sistem modeli x nokta eşittir A x artı B u verildiğinde, T örnekleme periyoduyla tam ayrıklaştırma A d eşittir e üzeri A T ve B d eşittir A’nın tersi çarpı A d eksi I çarpı B biçimindedir. Böylece sürekli fizik, ayrık bir fark denklemine kusursuzca aktarılır. Elbette bu, girişin örnekler arasında sabit kaldığı varsayımıyla doğrudur. Tasarımda örnekleme periyodunu sistemin en hızlı zaman sabitinin onda biri ile yirmide biri mertebesinde seçmek iyi bir başlangıçtır.

### 10.3 Dijital PID: Fark Denklemi (0:51)

Sürekli PID’i sayısal hâle çevirmenin birkaç yolu vardır. Konum algoritmasında oransal terim anlık hatayla, integral terim hataların toplamı çarpı örnekleme periyoduyla, türev terimi ise ardışık iki hata farkının örnekleme periyoduna bölümüyle hesaplanır. Ancak bu biçimde integral toplamı taşabilir ve mod değişimlerinde sıçrama yaratabilir. Hız algoritması yalnızca kontrol işaretindeki artışı hesaplar; böylece geçişler yumuşar ve elle ayar daha kolay olur. Sürekli tasarımı ayrığa taşımak için Tustin ya da bilinear dönüşüm kullanılır: s yerine iki bölü T çarpı z eksi bir bölü z artı bir yazılır. Bu dönüşüm frekans eksenini korur ama yüksek frekanslarda hafif çarpıtma yapar; yine de uygulamada çok yaygındır. Türev terimi dijitalde de mutlaka filtrelenmelidir.

### 10.4 Gecikme ve Örnekleme Seçimi (0:51)

Ayrık zaman kontrolünün görünmez maliyeti gecikmedir. Sıfır mertebe tutucu ortalama yarım örnekleme periyodu, hesaplama ve haberleşme ise bunun üzerine ek gecikme katar. Bir omega frekansında T kadar gecikme, yaklaşık omega çarpı T radyan faz kaybı demektir; bu kayıp doğrudan faz marjını aşındırır. Örnekleme periyodunu büyütmek hesap yükünü azaltır ama faz payını daraltır; çok küçültmek ise ölçüm gürültüsünü ve niceleme hatalarını kontrol işaretine taşır. Kural olarak örnekleme frekansı kapalı çevrim bant genişliğinin en az on katı, tercihen yirmi ile otuz katı seçilir. Gecikme ölçülebiliyorsa ileri besleme ya da Smith kestiricisi gibi yöntemlerle etkisi azaltılabilir. Sayısal kontrol tasarımında T seçimi, kazanç seçimi kadar belirleyicidir.

### Mini Test — Bölüm 10

**S1. z = e^(sT) eşlemesi altında s-düzleminin sol yarı düzlemi z-düzleminde nereye karşılık gelir?**
- A) Birim çemberin dışına
- B) Birim çemberin içine
- C) Sanal eksenin sağına
- D) Yalnızca negatif gerçek eksene

> **Doğru cevap: B.** s = σ + jω için |z| = e^(σT) olur. σ < 0 ise |z| < 1 olur; kararlı s-kutupları birim çemberin içine düşer, sanal eksen (σ = 0) birim çembere eşlenir.

**S2. Örnekleme periyodu T büyütüldüğünde sıfır mertebe tutucunun yarattığı ortalama gecikme ve faz marjı için hangisi doğrudur?**
- A) Gecikme T/2 artar, faz marjı azalır
- B) Gecikme T/2 azalır, faz marjı artar
- C) Gecikme değişmez, faz marjı değişmez
- D) Gecikme 2T artar, faz marjı artar

> **Doğru cevap: A.** ZOH ortalama T/2 gecikme getirir; ω frekansında yaklaşık ωT/2 faz kaybı oluşur. T büyüdükçe kayıp büyür ve faz marjı küçülür.

---

## Bölüm 11 — Doğrusal Olmayan Kontrol ve Pratik

*DOĞRUSAL OLMAYAN · Doyma, histerezis, kayan kipli kontrol ve sahada işe yarayan pratik kurallar.*

**4 sahne · 3:40**

### 11.1 Doyma: Aktüatörün Sınırı (0:52)

Doğrusal model, denetleyicinin istediği kadar büyük kontrol işareti üretebileceğini varsayar; gerçek aktüatörler ise bir yerde doyuma ulaşır. Motor en yüksek gerilimde döner, vana tam açılır, itici en fazla belli bir itki üretir. Doyma, küçük sinyallerde kazanç bir iken büyük sinyallerde kazancın azalması gibi davranır. Bu durum tanımlayıcı fonksiyonla analiz edilebilir: doyuma giren bir elemanın eşdeğer kazancı, giriş genliği büyüdükçe düşer; bu da sistemin etkin kazancını ve fazını değiştirir. En sık görülen sonuç, integralin doyum sırasında birikmeye devam etmesi ve aşmanın büyümesidir. Bu yüzden doğrusal PID tasarımı yapıldıktan sonra doyum senaryosu mutlaka simüle edilmeli, anti-windup ve hız sınırlayıcılar eklenmelidir. Aksi hâlde kâğıt üzerinde mükemmel görünen ayar, sahada salınıma girebilir.

### 11.2 Histerezis ve Limit Çevrimi (0:56)

Aç-kapa denetleyicilerde sık görülen ikinci doğrusal olmayan öğe histerezistir. Termostat, röle ve iki konumlu vana, giriş büyürken bir eşikte, küçülürken daha farklı bir eşikte anahtarlar. Bu iki eşik arasındaki bant, gürültünün sürekli anahtarlama yapmasını engeller; ama aynı zamanda sistemi bir limit çevrimine, yani sabit genlikli kalıcı bir salınıma sürükleyebilir. Histerezisli bir rölenin tanımlayıcı fonksiyonu, eşdeğer kazancın genlikle azalmasına ve bir miktar faz gecikmesi getirmesine yol açar; bu gecikme genliği büyüten bir geri beslemeyle birleşince salınımın genliği ve periyodu belirlenir. Mühendis için soru, salınımın kabul edilebilir olup olmadığıdır: bir fırında sıcaklığın bir iki derece dalgalanması sorun değilken bir gimbalde bu kabul edilemez. Gerektiğinde histerezis daraltılır, ölü bant eklenir ya da sürekli denetim devreye alınır.

### 11.3 Kayan Kipli Kontrol (0:56)

Doğrusal olmayan kontrolün güçlü bir aracı kayan kipli kontroldür. Önce hata ve hata türevinden oluşan bir anahtarlama yüzeyi tanımlanır; örneğin s eşittir hata türevi artı lambda çarpı hata. Sistem bu yüzeye ulaştığında yüzey üzerinde kalacak biçimde kontrol işareti, işareti hızlıca değiştirilen bir terimle üretilir. Bu sayede eşleşen belirsizliklere ve bozuculara karşı sağlamlık elde edilir; sistem yüzeyde adeta kayar. Ancak uygulamada kontrol işaretinin aniden ileri geri zıplaması çatırdama denen yüksek frekanslı titreşime yol açar; bu da mekanik aşınma ve gürültü demektir. Çözüm için sınır katmanı, doyuma giren düzgün geçişler ya da kızaklı kip gibi üst mertebe algoritmalar kullanılır. Kayan kipli kontrol, sağlamlıkla yumuşaklık arasındaki bu dengeyi kurduğunuzda robot kollarından güdümlü sistemlere kadar geniş bir alanda işe yarar.

### 11.4 Pratik Kontrol ve Sahaya Çıkış (0:55)

Gerçek bir tesise girdiğinizde karşınıza doğrusal olmayan tek şey doyum ve histerezis değil çıkar. Vana sürtünmesi, dişli boşluğu, ölü zaman, ölçüm gecikmesi ve iki değişken arasındaki etkileşimler işin içine girer. İyi mühendis önce basit çözümleri dener: kaskad yapı, oran kontrolü, seçici ve geçersiz kılma mantığı, ileri besleme ve kazanç zamanlama. Ardından denetleyiciyi devreye alırken adım adım ilerler: önce integral ve türev kapalı, yalnızca oransal kazanç yükseltilir; sistem salınımın eşiğine yaklaştırılıp geri çekilir, sonra integral eklenir, en son türev gelir. Her adımda modelle karşılaştırma yapılır, sapmalar kaydedilir. Güvenlik sınırları, doyum ve manuel kontrol her zaman hazırda tutulur. Kontrol tasarımı bir formülle bitmez; sahada ölçmek, gözlemek ve sabırla ayarlamakla tamamlanır.

### Mini Test — Bölüm 11

**S1. Bir aktüatörün doyuma girmesi denetleyici tasarımında neden ayrıca ele alınmalıdır?**
- A) Doyum sistemin tipini artırır ve kalıcı hatayı yok eder
- B) Doyum etkin kazancı düşürür ve integral birikerek aşmayı büyütebilir
- C) Doyum yalnızca gürültüyü azaltır, kararlılığı etkilemez
- D) Doyum yalnızca frekans ekseninde görülür, zaman cevabını değiştirmez

> **Doğru cevap: B.** Doyumda küçük sinyal kazancı korunurken büyük sinyal kazancı düşer. Integral, doyum süresince birikmeye devam ederse referansa varıldığında bile yüksek çıkış kalır ve aşma büyür.

**S2. Kayan kipli kontrolde “çatırdama” (chattering) nedir ve nasıl azaltılır?**
- A) Sensör gürültüsünün kapatılmasıyla; filtre kaldırılarak
- B) Kontrol işaretinin yüzey çevresinde aniden ileri geri zıplaması; sınır katmanı veya düzgün geçişle azaltılır
- C) Kontrol işaretinin sürekli sıfır olması; kazanç artırılarak
- D) İntegral teriminin kapatılmasıyla; türev eklenerek

> **Doğru cevap: B.** İşaret fonksiyonu gibi keskin anahtarlama, yüzey civarında yüksek frekanslı salınım (çatırdama) üretir. Sınır katmanı, doyma veya süper-burulma algoritmaları bunu yumuşatır.

---

## Bölüm 12 — Gerçek Sistemler: Gimbal, Quadrotor, Füze

*GERÇEK SİSTEMLER · Titreşen bir gövdede bakışı sabit tutmaktan dört motorla altı serbestlik derecesine ve güdüme.*

**4 sahne · 3:29**

### 12.1 İki Eksenli Gimbal (0:52)

Bir kamera gimbalini düşünün: taşıt sarsılırken görüntü sarsılmamalıdır. Gimbal, bilerek değil, gimbalin taşındığı gövdenin hareketiyle zorlanır; taşıyıcı gövde hangi yöne dönerse dönsün bakış ekseni sabit kalmalıdır. Her eksen, ataleti ve sürtünmesi olan bir motorla döndürülür; gövde ivmesi ise bir bozucu tork olarak bu dinamiğe girer. Çözüm iki katmanlıdır: jiroskoplar açısal hızı ölçer, PID denetleyici bu hızı referansa göre sıfırlar; ayrıca gövdeye bağlı bir jiroskop açısal hızını ileri besleme olarak motora iletir. Bu ileri besleme uygun kazançla uygulanırsa bozucu, hata büyümeden iptal edilir. Geriye kalan küçük hata PID ile düzeltilir. İki eksen arasındaki kuplaj ve mekanik titreşim ise pratikte gimbalin en büyük imtihanıdır.

### 12.2 Quadrotor: Dört Motor, Altı Serbestlik (0:52)

Bir quadrotor dört pervaneyle uçar; yatay hareket için önce yana yatması gerekir. Bu yüzden eksik eylemlendirilmiş bir sistemdir: altı serbestlik derecesine karşılık dört motor komutu vardır. Dört pervanenin toplam itkisi yukarı yönlü kuvveti, devir farkları ise yunuslama, yalpalama ve sapma torklarını üretir. Kontrol mimarisi kaskaddır: dış döngü konum ve hızı, iç döngü ise açı ve açısal hızı denetler. İç döngü küçük bir ataletle çok hızlı çalışır; açı ölçümü ve açısal hız kestirimi ivmeölçer ve jiroskop füzyonuyla sağlanır. Pervanelerin indüklediği akış ve gövde esnekliği gibi etkiler modele tam girmediğinden, PID her zaman bir miktar model hatasıyla baş etmek zorundadır. Gözlemci ve Kalman filtresi bu döngünün görünmez kahramanıdır.

### 12.3 Füze Güdümü: Oransal Seyrüsefer (0:52)

Hedefi takip eden bir füze için önemli olan yalnızca nereye yöneleceği değil, hedefe hangi geometriyle yaklaşacağıdır. Oransal seyrüsefer kuralında füzenin yanal ivmesi, görüş hattının dönme hızı ile yaklaşma hızının çarpımına ve bir seyrüsefer sabitine bağlanır. Sabit genellikle üç ile beş arasında seçilir. Görüş hattının dönme hızı sıfıra yaklaşırsa füze, çarpışma rotasına yerleşmiş demektir; yani hedefle aynı doğrultuda sabit bir açıyı korur. Bu dış güdüm döngüsü, füzenin içindeki otopilota bir ivme komutu verir. Otopilot da açı ve açısal hız döngülerini PID ve ileri besleme ile kapatarak bu komutu kanatçıklara ve motora aktarır. Güdüm yasası ne kadar zarif olursa olsun, ivme sınırları ve gecikmeler hesaba katılmazsa hedefi ıskalar.

### 12.4 Otopilot: Gökyüzünde PID (0:54)

Bir uçağın otopilotu, açısal konumu ve hızı tutmak için kanatçık, elevatör ve dümeni sürekli ayarlar; havadaki türbülans bir bozucudur. Burada öğrendiğimiz bütün fikirler bir arada çalışır: kaskad döngüler, açısal hız ölçümü için jiroskoplar, hava verisiyle kazanç zamanlama, trimi korumak için integral ve sarsıntısız geçiş. Sperry’nin ilk jiroskopik otopilotundan Apollo’nun rehberlik bilgisayarına ve bugünün insansız hava araçlarına kadar hikâye aynıdır: ölç, karşılaştır, modelle öngör ve düzelt. Bu yolculukta kontrol döngüsünün dilini, kutuplardan kök yer eğrisine, PID’den durum uzayına ve Kalman filtresine kadar öğrendiniz. Artık bir sistem gördüğünüzde önce sorun: çıktı ölçülüyor mu, hata nasıl geri besleniyor ve kararlılığı ne koruyor? Sıfırdan kontrole hoş geldiniz.

### Mini Test — Bölüm 12

**S1. Bir kamerayı taşıyan iki eksenli gimbalde gövde sarsıntısını en hızlı bastırmanın yolu nedir?**
- A) Yalnızca integral kazancını artırmak
- B) Gövde hızını ölçüp ileri besleme ile motora uygulamak, kalan hatayı PID ile düzeltmek
- C) Türev kazancını sıfırlamak
- D) Örnekleme periyodunu büyütmek

> **Doğru cevap: B.** Gövde hareketi ölçülebiliyorsa ileri besleme bozucuyu hata büyümeden iptal eder; PID yalnızca model hatasından ve gecikmeden kalan artığı temizler.

**S2. Oransal seyrüsefer güdümünde seyrüsefer sabiti N sabit hızda artırılırsa tipik olarak ne olur?**
- A) Füze hedeften uzaklaşır
- B) Görüş hattı dönme hızına verilen ivme cevabı sertleşir; yörünge düzleşir ama ivme talebi ve gecikmeye duyarlılık artar
- C) İvme talebi her zaman azalır
- D) Güdüm yasası doğrusal olmayan hâle gelir ve çalışmaz

> **Doğru cevap: B.** a = N·Vc·λ̇ olduğundan N büyüdükçe aynı görüş hattı dönüşüne daha çok ivme istenir. Yörünge çarpışma rotasına daha çabuk oturur; ancak son aşamada ivme ve gürültü duyarlılığı büyür.

---
