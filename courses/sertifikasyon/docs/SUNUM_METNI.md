# Sunum Metni — Sıfırdan Sertifikasyona

> Bu dosya `src/data/chapters/chXX.js` içindeki anlatım metinlerinden otomatik üretilmiştir. Ses: `yazgi-tts-1` · `yazgi:male-01` · toplam 47:17.

## Bölüm 00 — Neden Sertifikasyon?

*AÇILIŞ · 3 sahne · 02:37*

### 00-S1 · Uçuşa Elverişlilik Nedir? *(00:51)*

Bir uçağa bindiğinizde, kapılar kapanmadan önce görünmez bir cümle doğrulanır: Bu uçak, tasarlandığı görev için güvenli ve uçuşa elverişlidir. Uçuşa elverişlilik yalnızca bir kâğıt değil; tasarım gereksinimlerinin, analizlerin, testlerin ve üretim kayıtlarının oluşturduğu bir kanıt zinciridir. Sertifikasyon ise bu zincirin yetkili otorite tarafından incelenmesi ve kabul edilmesidir. Bu derste havacılık sertifikasyonunun mühendislik dilini öğreneceğiz: sistem mühendisliğinden güvenlik değerlendirmesine, yazılım ve donanım güvencesinden çevre testlerine, kablajdan cihaz onayına kadar. Her bölümde bir kavramı görsel bir süreçle, gerçek bir standartla ve uygulamalı bir laboratuvarla ilişkilendireceğiz. İçerik eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez.

### 00-S2 · Neden Kanıt Zinciri? *(00:49)*

Havacılık, güvenliği önce güvene değil, kanıta dayandırma kararıyla olgunlaştı. Bir sistemin iyi niyetle tasarlandığını söylemek yetmez; gereksinimlerin doğru tanımlandığını, tasarımın bu gereksinimleri karşıladığını, kodun ve silikonun doğru üretildiğini, cihazın zorlu çevre koşullarında çalıştığını ve kurulumun güvenli olduğunu göstermeniz gerekir. Bu yüzden sertifikasyon bir sınav değil, yaşam döngüsü boyunca biriken bir dosyadır. Beş sütun üzerinde yükselir: gereksinim ve güvenlik, tasarım güvencesi, çevresel kalifikasyon, kurulum ve kablaj, konfigürasyon ve veri yönetimi. Bu sütunlardan biri zayıflarsa en güzel görünen test raporu bile uçağı uçurmaya yetmez. Şimdi bu sütunların haritasını çıkaracağız; her adımda görsel kinayeleri ve canlı akışları takip edin.

### 00-S3 · Sertifikasyonun Haritası *(00:57)*

Karşınızda bir uçağın onay yolculuğu var. Önce uçak seviyesinde gereksinimler ve güvenlik hedefleri belirlenir; ARP4754A geliştirme sürecini, ARP4761 güvenlik değerlendirmesini yönlendirir. Tehlikeli arıza etkileri seviyelere, yani DAL değerlerine dönüşür. Yazılım tarafında DO-178C, donanım tarafında DO-254 bu seviyeye uygun kanıtları ister. Cihazın uçağın neresinde çalışacağı DO-160G çevre testlerini belirler; kablaj ise EWIS kurallarına tabidir. Hazır cihazlar TSO veya ETSO ile onaylanır. Tüm bu parçalar konfigürasyon yönetimi ve izlenebilirlik matrisiyle birbirine bağlanır. Sonunda tip sertifikası, ek onay veya cihaz onayı ve nihayet uçağın uçuşa elverişlilik belgesi ortaya çıkar. Bu haritayı zihninizde tutarsanız, ilerleyen bölümlerde her belgenin hangi boşluğu doldurduğunu kolayca göreceksiniz.

### Mini Test — Bölüm 00

**S1. Havacılıkta “uçuşa elverişlilik” (airworthiness) kavramını en iyi açıklayan ifade hangisidir?**

A) Uçağın yalnızca ilk uçuş gününde sorunsuz kalkmasıdır.
B) Uçağın, tasarımına ve ilgili gereksinimlere uygun olarak güvenli biçimde uçabilecek durumda olması ve bunun süreklilik taşıyıcı belge ve denetimlerle sürdürülmesidir. ✅
C) Uçağın üreticisinin kendi kendine düzenlediği bir kalite sertifikasıdır.
D) Sadece motorların test edilmesiyle kanıtlanan teknik bir ölçümdür.

*Çözüm:* Uçuşa elverişlilik; tasarım uygunluğu, üretim ve bakım sürekliliğinin birlikte sağlandığı durumdur. Tip sertifikası, uçuşa elverişlilik belgesi ve sürekli uçuşa elverişlilik yönetimi bu zincirin parçalarıdır.

**S2. Bir sertifikasyon programında “kanıt zinciri” neden bu kadar önemlidir?**

A) Otoritenin belge sayısını azaltmak istemesi nedeniyle.
B) Gereksinimden teste kadar her iddianın izlenebilir, doğrulanabilir ve denetlenebilir olması gerektiği için. ✅
C) Yalnızca yazılım geliştiricilerin işini kolaylaştırmak için.
D) Uçak üreticisinin pazarlama faaliyetlerini desteklemek için.

*Çözüm:* Sertifikasyon “güven bana” demez; her güvenlik iddiasının hangi gereksinimden geldiğini, nasıl doğrulandığını ve hangi kanıtla desteklendiğini gösteren izlenebilir bir zincir ister.

## Bölüm 01 — Havacılık Düzenleyici Çerçeve

*DÜZENLEYİCİ ÇERÇEVE · 4 sahne · 03:42*

### 01-S1 · ICAO ve Chicago Sözleşmesi *(01:01)*

Modern havacılık hukukunun temeli, bin dokuz yüz kırk dörtte imzalanan Chicago Sözleşmesi ile atıldı. Bu sözleşmeyle Uluslararası Sivil Havacılık Örgütü, yani ICAO doğdu. ICAO doğrudan uçak sertifikası vermez; üye ülkelerin uygulayacağı asgari standartları ve önerilen uygulamaları Ekler halinde yayımlar. Uçuşa elverişlilikle ilgili temel metin Sekizinci Ek’tir. Her ülke kendi sivil havacılık otoritesini kurar ve bu standartları ulusal mevzuatına aktarır. Böylece bir yolcu uçağının tasarımı, üretimi ve bakımı ortak bir güvenlik diline bağlanır. Ekler doğrudan bağlayıcı kanun değildir; ancak ülkeler arasındaki karşılıklı tanıma ve ticaretin ortak zemini oldukları için ulusal kuralların neredeyse tamamı buradan beslenir. ABD’de FAA, Avrupa’da EASA, Türkiye’de SHGM bu çerçevenin başlıca uygulayıcılarıdır. Şimdi bu otoritelerin araçlarını ve onay türlerini tek tek tanıyalım.

### 01-S2 · FAA ve 14 CFR *(00:56)*

Amerika Birleşik Devletleri’nde Federal Havacılık İdaresi, yani FAA, elli sekizde kabul edilen Federal Havacılık Kanunu’yla kuruldu. FAA’nın kuralları Federal Düzenlemeler Kanunu’nun on dördüncü başlığında, kısaca on dört CFR’de yer alır. Yirmi birinci kısım sertifikasyon süreçlerini, yirmi üç ve yirmi beşinci kısımlar uçak tasarım standartlarını, otuz üç ve otuz beşinci kısımlar motor ve pervane standartlarını düzenler. Tip sertifikası, ek tip sertifikası, teknik standart emri ve üretim onayları bu çerçevede verilir. FAA, uyumluluğun gösterilmesi için danışma genelgeleri yayımlar ve yetkilendirilmiş mühendisler ile onaylı kuruluşlar üzerinden denetim yapar. Danışma genelgesi bir kural değil, kuralı karşılamanın kabul edilmiş bir yolunu anlatır; farklı bir yöntem de gerekçelendirilerek önerilebilir. Kuralı bilmek, hangi onayın hangi kapıdan geçtiğini anlamanın ilk adımıdır.

### 01-S3 · EASA, CS ve Part-21 *(00:50)*

Avrupa’da Avrupa Birliği Havacılık Güvenliği Ajansı, yani EASA, Köln merkezli olarak bin iki yüz ikide kuruldu ve eski ortak havacılık otoritelerinin görevlerini devraldı. EASA’nın tasarım süreçleri, yedi yüz kırk sekiz bölü iki bin on iki sayılı tüzüğün eki olan Part-21 içinde tanımlanır. Tasarım onay kuruluşları, üretim kuruluşları, ek tip sertifikaları ve Avrupa teknik standart emri yetkilendirmeleri bu bölümde düzenlenir. Uçaklar için sertifikasyon şartnameleri, yani CS-23 ve CS-25 gibi belgeler kabul edilebilir uyumluluk yöntemleriyle desteklenir. EASA ile FAA arasındaki ikili havacılık güvenliği anlaşmaları, bir tarafın onaylarının diğerinde tanınmasını kolaylaştırır. Bu uyum, küresel tedarik zincirinde tek bir tasarımın iki pazarda da onaylanmasını mümkün kılar.

### 01-S4 · SHGM ve Onay Türleri *(00:55)*

Türkiye’de Sivil Havacılık Genel Müdürlüğü, yani SHGM, Ulaştırma ve Altyapı Bakanlığı’na bağlı olarak sivil havacılığı düzenler ve denetler. SHGM, ICAO standartlarıyla uyumlu ve Avrupa mevzuatıyla büyük ölçüde harmonize edilmiş kendi yönetmeliklerini uygular; tasarım ve sertifikasyon işlemleri SHY-21 gibi düzenlemelerle yürütülür. Şimdi onay ailelerini ayıralım: tip sertifikası bir uçak modelinin tasarımını onaylar; ek tip sertifikası mevcut tasarımda yapılan büyük değişikliği onaylar; teknik standart emri belirli bir cihazın asgari performansını onaylar; uçuşa elverişlilik belgesi ise tek bir uçağın uçabileceğini gösterir. Bu belgeler birbirinin yerine geçmez. Örneğin onaylı bir cihazı uçağa takmak, kurulumun uygunluğunu kendiliğinden kanıtlamaz. Doğru onay yolunu seçmek, projenin ilk planlama kararıdır ve sonraki tüm kanıt setini belirler.

### Mini Test — Bölüm 01

**S1. ICAO’nun havacılık sertifikasyonundaki rolü için hangisi doğrudur?**

A) Her üye ülke adına doğrudan tip sertifikası ve uçuşa elverişlilik belgesi düzenler.
B) Üye ülkeler için asgari standartları ve önerilen uygulamaları Ekler halinde yayımlar; onaylama yetkisi ulusal otoritelerdedir. ✅
C) Yalnızca havaalanı işletmeciliği kurallarını belirler, uçuşa elverişlilikle ilgilenmez.
D) Ulusal otoritelerin yerine geçerek bakım denetimlerini yürütür.

*Çözüm:* ICAO, Chicago Sözleşmesi’ne dayanan standart ve önerilen uygulamaları (SARPs) hazırlar; sertifika ve denetim yetkisi FAA, EASA, SHGM gibi ulusal/uluslararası otoritelerdedir.

**S2. Bir uçak modelinde koltuk düzenini ve kokpit aviyoniklerini kapsamlı biçimde değiştirmek isteyen bir tasarım kuruluşu öncelikle hangi onaya başvurmalıdır?**

A) Tek bir uçağın uçuşa elverişlilik belgesine
B) Ek tip sertifikası (STC) veya mevcut tip sertifikasında büyük değişiklik onayına ✅
C) Yalnızca bir TSO etiketine
D) Üretim sertifikasına

*Çözüm:* Tip tasarımında yapılan ve havacılık güvenliğini etkileyebilecek büyük değişiklikler ek tip sertifikası (STC) veya tip sertifikası tadilatı gerektirir. TSO bir cihazın asgari performansıdır, kurulumu tek başına onaylamaz.

## Bölüm 02 — Sistem Mühendisliği ve ARP4754A

*SİSTEM MÜHENDİSLİĞİ · 4 sahne · 03:44*

### 02-S1 · V Modeli ve Yaşam Döngüsü *(00:58)*

Havacılıkta bir sistemi geliştirmek, önce doğru soruyu tanımlayıp sonra bu sorunun cevabını katman katman inşa etmektir. SAE’nin ARP4754A rehberi, sivil uçak ve sistem geliştirmeyi bu disiplinle çerçeveler; yirmi üçte yayımlanan ARP4754B aynı yaklaşımı günceller. V modelinin sol kanadında uçak seviyesinden sistem seviyesine inen gereksinimler, mimari tahsisler ve kalem gereksinimleri yer alır. Sağ kanadında ise kalem doğrulaması, entegrasyon ve uçak seviyesi testleri yükselir. Alt noktada tasarım ve üretim vardır. Modelin her basamağında doğrulama ve doğrulama kriterleri tanımlanır; böylece bir üst seviyedeki iddia ile alt seviyedeki kanıt birbirine bağlanır. Geliştirme süreci tek yönlü bir şelale değil, geri bildirimlerle beslenen bir döngüdür. Bir gereksinim hatası en üstte yakalanırsa maliyeti küçük kalır; uçuş testinde ortaya çıkarsa tüm tasarımı sarsabilir.

### 02-S2 · Gereksinimler: Doğru Şeyi mi? *(00:57)*

Gereksinim mühendisliğinin iki temel sorusu vardır: Doğru şeyi mi yapıyoruz ve şeyi doğru mu yapıyoruz? Birincisi doğrulamadır, yani gereksinimlerin gerçekten güvenli ve istenen davranışı tanımladığını göstermek; ikincisi doğrulamadır, yani tasarımın ve kodun bu gereksinimleri karşıladığını kanıtlamaktır. İyi bir gereksinim belirsizlikten uzak, ölçülebilir, tutarlı, izlenebilir ve doğrulanabilir olmalıdır. Geliştirme sırasında ortaya çıkan türetilmiş gereksinimler, yalnızca tasarımcının tercihi olarak kalamaz; sistem seviyesine geri bildirilir ve orada doğrulanır. Görselde bir gereksinimin uçak hedefinden alt kalemlere nasıl bölündüğünü ve geri izlenebilirlik oklarını canlı olarak izliyorsunuz. Bu iki yönlü bağ, denetim sırasında ilk sorulan sorudur: Hangi gereksinim nereden geldi ve hangi kanıtla doğrulandı? Bu soruya net cevap veremeyen bir proje, teknik olarak doğru olsa bile uyumluluğu gösteremez.

### 02-S3 · Geliştirme Güvencesi ve DAL *(01:00)*

Bir arızanın uçak üzerindeki etkisi, o fonksiyonun ne kadar sıkı geliştirilmesi gerektiğini belirler. ARP4754A burada iki kavram getirir: fonksiyonel geliştirme güvencesi seviyesi ve kalem geliştirme güvencesi seviyesi. Uçak seviyesindeki fonksiyonlara atanan seviyeye FDAL, bunlardan sistem ve donanım-yazılım kalemlerine düşen seviyeye IDAL denir. Seviyeler A’dan E’ye gider; A felaket, E ise güvenlik etkisi olmayan arıza etkisini temsil eder. Mimari, yedeklilik ve bağımsızlık, seviyenin kalemler arasında nasıl paylaştırılacağını etkiler. Bir fonksiyonun tüm kalemleri aynı seviyeyi almak zorunda değildir; ancak seviyeyi düşüren her mimari iddia, ortak neden analiziyle kanıtlanmalıdır. DAL bir kod kalite notu değil, geliştirme güvencesinin ciddiyet düzeyidir. Aynı kavram yazılımda DO-178C’nin, donanımda DO-254’ün omurgasıdır.

### 02-S4 · İzlenebilirlik ve Arayüzler *(00:49)*

Sistem mühendisliğinin görünmez tutkalı izlenebilirlik ve arayüz yönetimidir. Her uçak seviyesi gereksinim, hangi sistem gereksinimlerine; her sistem gereksinimi hangi donanım ve yazılım kalemlerine dönüştüğü kayıt altına alınır. Arayüz kontrol dokümanları; güç, veri yolu, zamanlama ve fiziksel bağlantıları tanımlar. Bir gereksinim değiştiğinde etki analizi yapılır: hangi tasarım, kod, test ve onay belgesi etkilenecek? Doğrulama sırasında rüzgâr tüneli, donanım döngüsü veya uçuş testi gibi farklı kanıt ortamları kullanılır; her ortamın sınırları ayrıca değerlendirilir ve simülasyon sonuçlarının gerçek donanımda geçerliliği gösterilir. İzlenebilirlik matrisi, bir denetçinin tek bakışta kopuk halkayı görmesini sağlar. Laboratuvarda bu matrisi kendiniz kuracak ve kopuk bağlantıları bulacaksınız.

### Mini Test — Bölüm 02

**S1. ARP4754A’da “gereksinim doğrulaması” (validation) ile “doğrulama” (verification) arasındaki fark nedir?**

A) Validation, kodun derlenmesini; verification, testlerin çalıştırılmasını ifade eder.
B) Validation “doğru gereksinimleri mi tanımladık?” sorusunu; verification “gereksinimleri doğru uyguladık mı?” sorusunu yanıtlar. ✅
C) İkisi aynıdır; yalnızca farklı standartlarda farklı adlandırılır.
D) Validation yalnızca donanım, verification yalnızca yazılım için kullanılır.

*Çözüm:* Validation, gereksinimlerin ve hedeflerin doğruluğunu ve tamlığını; verification ise tasarım, kod ve entegre ürünün bu gereksinimleri karşıladığını gösterir.

**S2. Bir uçuş kontrol fonksiyonunun arızası “felaket” (catastrophic) etkisine yol açıyorsa, fonksiyon seviyesindeki geliştirme güvencesi seviyesi (FDAL) ve bunun yazılım kalemine yansıması için hangisi tipiktir?**

A) FDAL E; yazılım DAL E
B) FDAL D; yazılım DAL A
C) FDAL A; yazılım kalemi için tipik olarak DAL A (mimari ve bağımsızlık gerekçeleriyle farklılaştırılmadıkça) ✅
D) FDAL B; yazılım için seviye atanmaz

*Çözüm:* Felaket arıza etkisi FDAL A’ya karşılık gelir. Kalem seviyesinde IDAL, mimari ve bağımsızlık analizine göre atanır; tek kanallı kritik yazılım kalemi tipik olarak DAL A güvencesi gerektirir.

## Bölüm 03 — Güvenlik Değerlendirmesi ve ARP4761

*GÜVENLİK DEĞERLENDİRMESİ · 4 sahne · 03:41*

### 03-S1 · Güvenlik Değerlendirme Süreci *(01:03)*

Güvenlik, sonradan eklenen bir test değil, tasarımın başından itibaren yürütülen bir değerlendirme sürecidir. ARP4761 ve yirmi üçte yayımlanan güncellemesi ARP4761A, bu sürecin yöntemlerini tanımlar. İlk adım fonksiyonel tehlike değerlendirmesidir: her fonksiyonun hangi arıza durumlarında nasıl bir etki yaratacağı sistematik olarak incelenir. Etkiler felaket, tehlikeli, büyük, küçük ve güvenlik etkisi yok şeklinde sınıflandırılır. Bu sınıflar, uçuş saati başına hedef olasılıklarla ilişkilendirilir: örneğin felaket etkiler için ekstrem derecede uzak, yani yaklaşık on üzeri eksi dokuz mertebesi hedeflenir. Bu sayılar bir garanti değil, güvenlik hedefidir; mimari ve kanıt bu hedefe ulaşmayı göstermelidir. Değerlendirme uçak seviyesinden başlar, sistem ve ekipman seviyesine iner ve tasarım olgunlaştıkça tekrar tekrar güncellenir. Yani güvenlik değerlendirmesi tek seferlik bir belge değil, tasarımla birlikte yaşayan bir süreçtir.

### 03-S2 · FHA ve FTA: Tehlikeden Ağaca *(00:49)*

Fonksiyonel tehlike değerlendirmesi, neyin yanlış gidebileceğini ve bunun etkisini tanımlar. Ardından hata ağacı analizi devreye girer ve istenmeyen tepe olayını mantık kapılarıyla daha küçük olaylara ayırır. Bir VE kapısında tüm alt olayların birlikte gerçekleşmesi gerekir; bağımsız olasılıklar çarpılır. Örneğin her biri yüz binde bir arızalanan iki bağımsız kanalın birlikte arızalanma olasılığı on üzeri eksi on olur ve felaket hedefinin altında kalır. Bir VEYA kapısında ise olasılıklar toplanır. Ancak denklem yalnızca bağımsızlık varsayımı doğruysa anlamlıdır. Ortak bir sebep, iki kanalı aynı anda devre dışı bırakırsa güzel görünen çarpım çöker. Bu yüzden hata ağacı tek başına bir inanç belgesi değil, her kapının altında yatan varsayımları görünür kılan bir sorgulama aracıdır.

### 03-S3 · FMEA, FMES ve CCA *(00:55)*

Hata ağacı tepe olaydan aşağı inerken, hata modu ve etki analizi parçadan yukarı doğru ilerler. Her bileşenin olası arıza modları, bunların yerel ve sistem seviyesindeki etkileri ve tespit yöntemleri tablo halinde toplanır; özeti hata modu etki özeti olarak kullanılır. Ortak neden analizi ise yedekliliğin gerçekten bağımsız olup olmadığını sorgular. Bölgesel güvenlik analizi aynı bölgedeki tehlikeleri, özel risk analizi yıldırım, kuş çarpması, lastik patlaması gibi dış etkenleri, ortak mod analizi ise aynı hatayı paylaşan tasarım veya üretim özelliklerini inceler. DO-160G kalifikasyonu da bu bağımsızlık iddiasının çevresel kanıtlarından biridir; iki yedek kanal aynı sıcaklık veya titreşim sınırının ötesine geçerse ikisi birden arızalanabilir. Bu nedenle ortak neden analizi, tablolardan çok mimariyi ve sahayı düşünmeyi gerektirir.

### 03-S4 · Güvenlik Hedefinden DAL’a *(00:54)*

Güvenlik değerlendirmesinin çıktısı bir rapor olmaktan öte geliştirme ekibinin çalışma sözleşmesidir. Hata ağacındaki kesim kümeleri, hangi tek arızaların ve hangi birleşimlerin kabul edilemez olduğunu gösterir. Buradan sistem güvenlik gereksinimleri, tasarım kısıtları ve bağımsızlık gereksinimleri doğar. ARP4754A süreci bu hedefleri FDAL ve IDAL seviyelerine dönüştürür; DO-178C yazılım, DO-254 donanım için gerekli kanıtın derinliğini belirler. İyi bir güvenlik mühendisi yalnızca olasılık hesaplamaz; bir arızanın gerçekten bağımsız mı yoksa ortak bir kaynağa mı bağlı olduğunu sürekli sorgular. Güvenlik hedefleri tamamlandığında bunların tasarım gereksinimlerine, testlere ve bakım talimatlarına kadar izlenmesi gerekir. Laboratuvarda arıza etkisi ve olasılık sınıfını seçerek DAL ve kanıt düzeyini kendiniz belirleyeceksiniz.

### Mini Test — Bölüm 03

**S1. Bir hata ağacında VE kapısıyla birleştirilen, birbirinden bağımsız iki kanalın arıza olasılığı her biri 10⁻⁵ / uçuş saati ise tepe olay olasılığı nedir?**

A) 2 × 10⁻⁵
B) 10⁻¹⁰ ✅
C) 10⁻⁵
D) 10⁻²⁵

*Çözüm:* VE kapısında bağımsız olayların olasılıkları çarpılır: 10⁻⁵ × 10⁻⁵ = 10⁻¹⁰ / uçuş saati. Bu, felaket etki için 10⁻⁹ hedefinin altındadır; ancak bağımsızlık varsayımı ortak neden analiziyle doğrulanmalıdır.

**S2. Ortak neden analizinde (CCA) “bölgesel güvenlik analizi” (ZSA) neyi inceler?**

A) Yalnızca yazılım kaynak kodundaki kalıtım hatalarını
B) Aynı uçak bölgesinde bulunan sistem ve bileşenler arasındaki fiziksel etkileşimleri, çevre koşullarını ve olası ortak tehlikeleri ✅
C) Tedarikçi şirketlerin mali durumunu
D) Pilotların eğitim kayıtlarını

*Çözüm:* ZSA, aynı bölgede yer alan ekipmanların sıcaklık, titreşim, yangın, sıvı sızıntısı, kablaj hasarı gibi ortak tehditlerini değerlendirir. Böylece yedekli kanalların aynı olaydan birlikte etkilenmesi önlenir.

## Bölüm 04 — DO-178C Yazılım

*YAZILIM GÜVENCESİ · 5 sahne · 04:23*

### 04-S1 · DO-178C’nin Yeri ve Tarihi *(00:54)*

Havacılık yazılımının anayasası sayılan DO-178C, RTCA ve EUROCAE iş birliğiyle bin on bir yılının sonunda tamamlandı; Avrupa’da ED-12C adıyla yayımlanır. İlk DO-178 seksen iki, A sürümü seksen beş, B sürümü doksan iki yılında gelmişti. C sürümü hedef tabanlı yaklaşımı korurken modern yazılım tekniklerine kapı açtı ve araç nitelendirme ile teknoloji eklerini ayrı belgelere taşıdı. FAA bunu iki bin on yedide yayımlanan AC 20-115D, EASA ise AMC 20-115D ile kabul edilebilir uyumluluk yöntemi olarak tanır. Belge belirli bir yaşam döngüsü modeli dayatmaz; bunun yerine her seviye için karşılanması gereken hedefleri ve üretilmesi gereken yaşam döngüsü verilerini tanımlar. Bu esneklik, ekiplerin kendi süreçlerini kurmasına izin verirken her hedefin kanıtlanmasını zorunlu kılar.

### 04-S2 · Beş Seviye ve Hedefler *(00:52)*

DO-178C’de seviye, yazılımın arıza durumunun uçak üzerindeki etkisinden türetilir. Seviye A felaket, B tehlikeli, C büyük, D küçük etkiye karşılık gelir; E ise güvenlik etkisi olmayan yazılımdır. Ek A’daki tablolar her seviyede kaç hedefin karşılanacağını ve bunlardan kaçının bağımsız doğrulama gerektirdiğini gösterir: A için yetmiş bir hedefin otuzu, B için altmış dokuz hedefin on sekizi, C için altmış iki hedefin beşi, D için yirmi altı hedefin ikisi bağımsızdır. E seviyesinde hedef yoktur; yine de yazılımın uçuştan çıkarılmasını engelleyen bir arıza yaratmaması beklenir. Bağımsızlık, doğrulayan kişinin geliştiren kişi olmaması demektir. Seviye yükseldikçe yalnızca hedef sayısı değil, doğrulamanın bağımsızlığı, kapsama derinliği ve yaşam döngüsü verisinin ayrıntısı da artar.

### 04-S3 · Planlama: PSAC ve Plan Ailesi *(00:51)*

DO-178C’de her şey plandan doğar. Yazılım yönleri sertifikasyon planı, yani PSAC, otoriteyle kurulacak anlaşmanın omurgasıdır: yazılım seviyesi, yaşam döngüsü, araçlar, tedarikçi denetimi ve kritik konular burada açıklanır. Onu geliştirme planı, doğrulama planı, konfigürasyon yönetimi planı ve kalite güvence planı izler. Gereksinim yönetimi veya problem raporu yönetimi gibi ek süreçler varsa bunlar da planlanır. Plan ailesi yalnızca bir doküman yığını değildir; her faaliyetin giriş ve çıkış kriterleri, sorumluları ve üretilecek verileri tanımlanır. Otorite inceleme noktaları, planların gerçekten uygulandığını ve değişikliklerin kontrollü yürüdüğünü denetler. Planlar erken yazılır, ancak proje boyunca değişen gerçekliğe göre güncellenir ve her değişiklik izlenir.

### 04-S4 · Geliştirme ve Doğrulama *(00:51)*

Geliştirme sürecinde yüksek seviye gereksinimlerden düşük seviye gereksinimlere, oradan mimariye, kaynak koda ve yüklenebilir nesne koda inilir. Doğrulama süreci ise inceleme, analiz ve testlerle bu çıktıların doğru olduğunu gösterir. Testler yalnızca normal değerleri değil, geçersiz girdiler ve arıza durumları gibi sağlamlık koşullarını da kapsar. Yapısal kapsama, gereksinim tabanlı testlerin kodu ne ölçüde çalıştırdığını ölçer: C seviyesinde deyim kapsaması, B seviyesinde karar kapsaması, A seviyesinde değiştirilmiş koşul ve karar kapsaması aranır. D seviyesinde yapısal kapsama hedefi yoktur. Kapsama bir doğruluk kanıtı değil, testlerin eksik kalan bölgelerini görünür kılan bir dedektördür. Kapsamayan kod parçaları ya ek test gerektirir ya da gereksiz kodun kaldırılmasını gündeme getirir.

### 04-S5 · CM, QA ve Sertifikasyon İrtibatı *(00:55)*

Yazılımın doğru olması yeterli değildir; hangi sürümün doğru olduğunun da bilinmesi gerekir. Konfigürasyon yönetimi yaşam döngüsü verilerini kimliklendirir, sürümler arasındaki farkları izler ve değişiklikleri kontrol altına alır. Kalite güvence süreci ise planların uygulandığını, süreçlerin ve ürünlerin uygunluğunu bağımsız olarak denetler. Sertifikasyon irtibatı, otoriteyle teknik diyaloğu yürütür; uygunluk özeti yani SAS, tüm hedeflerin nasıl karşılandığını ve kalan konuları özetler. Otorite genellikle dört aşamalı inceleme yapar: planlama, geliştirme, doğrulama ve nihai uygunluk. Her aşamada sorulan soru aynıdır: Planlanan faaliyet gerçekten yapıldı mı ve kanıtı izlenebilir mi? Kalite güvence bulguları kapatılmadan ve konfigürasyon kayıtları güncellenmeden bir sonraki kapıya geçilmez. Laboratuvarda bu kapıları seviyeye göre kendiniz açıp kapatacaksınız.

### Mini Test — Bölüm 04

**S1. DO-178C Ek A’ya göre hangi yazılım seviyesinde yapısal kapsama olarak deyim, karar ve değiştirilmiş koşul/karar kapsaması (MC/DC) birlikte istenir?**

A) Seviye E
B) Seviye D
C) Seviye C
D) Seviye A ✅

*Çözüm:* Seviye A’da deyim, karar ve MC/DC birlikte gerekir. Seviye B’de deyim ve karar, Seviye C’de yalnızca deyim kapsaması aranır; Seviye D’de yapısal kapsama hedefi yoktur.

**S2. DO-178C’de “bağımsız doğrulama” ne anlama gelir?**

A) Testlerin farklı bir şehirdeki laboratuvarda yapılması
B) Doğrulamayı yapan kişinin, doğrulanan çıktıyı geliştiren kişiden ayrı olması ✅
C) Yazılımın farklı bir programlama diliyle yeniden yazılması
D) Yalnızca otoritenin testleri kendi başına çalıştırması

*Çözüm:* Bağımsızlık, doğrulama faaliyetini yürüten kişinin geliştirme sorumluluğundan ayrılmasıdır; organizasyonel ve teknik tarafsızlığı sağlar. Hangi hedeflerde aranacağı seviyeye göre değişir.

## Bölüm 05 — DO-178C Ekleri

*EKLER VE TEKNOLOJİLER · 4 sahne · 03:24*

### 05-S1 · DO-330: Araç Nitelendirme *(00:58)*

Bir araç, sertifikasyon sürecinin bir adımını otomatikleştirdiğinde veya ortadan kaldırdığında ve çıktısı başka bir yolla doğrulanmadığında güvenilirliğini kanıtlamak zorundadır; buna araç nitelendirme denir. DO-178C yalnızca nitelendirme gerekip gerekmediğini söyler, ayrıntıyı DO-330 belirler. Üç kriter vardır: Çıktısı uçuş yazılımının parçası olan araç birinci, başka doğrulama faaliyetlerini azaltmak için kullanılan doğrulama aracı ikinci, yalnızca hatayı kaçırabilen doğrulama aracı üçüncü kriterdedir. Seviye ve kritere göre TQL bir ile beş arasında araç nitelendirme seviyesi belirlenir. Derleyici genellikle nitelendirilmez, çünkü nesne kodu gereksinim tabanlı testlerle doğrulanır; ancak kapsama analiz aracı doğrulama kanıtı üretiyorsa genellikle üçüncü kriterde, TQL beş olur. Nitelendirme bir ürün etiketi değil, belirli bir kullanım, seviye ve proje ortamı için yapılan bir kanıtlamadır.

### 05-S2 · DO-331 ve DO-332: Model ve Nesne *(00:50)*

DO-331 model tabanlı geliştirme ve doğrulama eki, modelleri gereksinim veya tasarım ifadesi olarak ciddiye alır. Modelden koda izlenebilirlik, modelin doğrulanması ve simülasyon sonuçlarının kanıt olarak nasıl kullanılabileceği açıklanır; model yalnızca çizim değil, yaşam döngüsü verisidir. DO-332 ise nesne yönelimli teknoloji ekiyle kalıtım, çok biçimlilik, sanal çağrılar ve dinamik bellek yönetimi gibi yapıların doğrulama üzerindeki etkisini ele alır. Bu yapılar yasak değildir; ancak davranışlarının izlenebilir, analiz edilebilir ve test edilebilir olması için ek kanıt istenir. Ezberlenmiş bir kodlama kuralı listesi yerine, hangi dil özelliğinin hangi doğrulama zorluğunu doğurduğunu anlamak gerekir. Her iki ek de DO-178C’nin hedeflerini değiştirmez, onları bu teknolojilere uyarlar.

### 05-S3 · DO-333: Biçimsel Yöntemler *(00:51)*

DO-333 biçimsel yöntemler eki, matematiksel özellik belirtimi, model denetleme, teorem ispatlama ve soyut yorumlama gibi tekniklerle DO-178C’nin bazı hedeflerinin nasıl karşılanabileceğini veya değiştirilebileceğini tanımlar. Amaç testleri tamamen kaldırmak değil; özellikle karmaşık mantık ve eşzamanlılık hatalarında insan gözünün kaçıracağı durumları sistematik olarak ele almaktır. Biçimsel kanıtın güvenilirliği, kullanılan aracın sesliği ve varsayımların doğruluğu kadar iyidir. Bu nedenle DO-333 çoğu zaman DO-330 ile birlikte düşünülür. Görselde bir özellik belirtiminin model denetleyicisi tarafından nasıl taranıp karşı örnek ürettiğini izleyeceksiniz. Biçimsel yöntem, kanıt zincirinin bir halkasını güçlendirir; tek başına sertifikasyonun tamamı değildir.

### 05-S4 · Ekleri Birlikte Kullanmak *(00:45)*

Gerçek bir projede ekler genellikle tek başına değil, birlikte devreye girer. Bir ekip uçuş kontrol yasasını model tabanlı geliştirirken DO-331’i, kod üretim aracı için DO-330’u, kritik bellek güvenliği özelliklerini kanıtlamak için DO-333’ü ve nesne yönelimli kütüphaneler için DO-332’yi aynı anda kullanabilir. Bu durumda her ekin getirdiği ek hedefler ile DO-178C’nin temel hedefleri birleştirilir; araç nitelendirme planı tüm araçları kapsar. Ekler birer kısayol değil, yeni teknolojilerin güvence diline çevirisidir. Hangi ekin hangi hedefi değiştirdiğini bilmek, planlama aşamasında kritik önem taşır. Görselde dört ekin bir yaşam döngüsü üzerindeki etkileşimini izleyeceksiniz.

### Mini Test — Bölüm 05

**S1. Seviye A yazılım için üretilen kodu doğrudan uçuş yazılımına yazan ve çıktısı başka yolla doğrulanmayan bir kod üretici hangi kritere ve hangi araç nitelendirme seviyesine girer?**

A) Kriter 3, TQL-5
B) Kriter 2, TQL-4
C) Kriter 1, TQL-1 ✅
D) Nitelendirme gerekmez, çünkü derleyici sayılır

*Çözüm:* Çıktısı uçuş yazılımının parçası olan ve hata ekleyebilecek araç birinci kriterdir. Seviye A yazılımda bu araç TQL-1 seviyesinde nitelendirme gerektirir; kodun tamamı ayrıca incelenip test edilirse nitelendirme gerekmez.

**S2. DO-332 nesne yönelimli teknoloji eki aşağıdakilerden hangisini amaçlar?**

A) Nesne yönelimli programlamayı tüm havacılık yazılımlarında zorunlu kılmak
B) Kalıtım, çok biçimlilik ve dinamik bellek gibi özelliklerin DO-178C hedefleriyle nasıl ele alınacağını ve ek doğrulama ihtiyaçlarını açıklamak ✅
C) Yalnızca C++ dilinin sözdizimini tanımlamak
D) Yazılım testlerini tamamen ortadan kaldırmak

*Çözüm:* DO-332, nesne yönelimli yapıların yarattığı doğrulama zorluklarını (ör. dinamik bağlama, sanal çağrılar, dinamik bellek) ele alır ve bu özelliklerin kullanılması hâlinde gereken ek analiz ve kanıtları açıklar.

## Bölüm 06 — DO-254 Donanım

*DONANIM GÜVENCESİ · 4 sahne · 03:43*

### 06-S1 · DO-254 Kimin İçin? *(00:55)*

Havacılıkta yazılımın kardeşi olan DO-254, hava aracı elektronik donanımı için tasarım güvencesi rehberidir ve Avrupa’da ED-80 adıyla yayımlanır. Nisan iki bin tarihli bu belge; hat değiştirilebilir birimler, devre kartı montajları, FPGA, PLD ve ASIC gibi özel mikro kodlanmış bileşenler ile hibrit devreleri kapsar. Donanım basit veya karmaşık olarak sınıflandırılabilir: kapsamlı belirlenimci test ve analizlerle davranışı tüm öngörülebilir koşullarda kanıtlanabiliyorsa basit, aksi halde karmaşıktır. Karmaşık donanımda tasarım sürecinin kendisi kanıtın parçası olur. FAA bunu AC 20-152A, EASA ise AMC 20-152A ile tanır. Yeni bir DO-254A sürümü üzerindeki çalışmalar sürse de yayımlanmış güncel sürüm hâlâ iki bin tarihli DO-254’tür.

### 06-S2 · Seviyeler ve Yaşam Döngüsü *(01:00)*

DO-254 de A’dan E’ye beş tasarım güvencesi seviyesi kullanır; seviye yine arızanın uçak üzerindeki etkisiyle belirlenir. Yaşam döngüsü planlama ile başlar: donanım yönleri sertifikasyon planı, yani PHAC, otoriteyle uzlaşılan yaklaşımı tanımlar. Ardından gereksinim yakalama, kavramsal tasarım, ayrıntılı tasarım, gerçekleştirme ve üretime geçiş gelir. Her aşamanın çıktıları konfigürasyon yönetimi altında tutulur ve süreç güvencesi tarafından denetlenir. Doğrulama planı, gereksinimlerin inceleme, analiz, simülasyon ve test ile nasıl doğrulanacağını belirler. Üst düzey çizim, donanım konfigürasyon indeksi ve donanım uygunluk özeti, sertifikasyon dosyasının temel taşlarıdır. Seviye düştükçe hedefler azalır, ancak gereksinimlerin izlenebilirliği her seviyede önemini korur. Basit donanımda bile kapsamlı belirlenimci test ve analizle doğrulama gerekçesi ayrıca belgelenir; sadece “küçük bir devre” demek yeterli değildir.

### 06-S3 · Doğrulama: Simülasyon, Analiz, Test *(00:50)*

Donanım doğrulaması yalnızca laboratuvarda kartı çalıştırmak değildir. Gereksinimlerin her biri için uygun yöntem seçilir: gözden geçirme, matematiksel analiz, fonksiyonel simülasyon, zamanlama analizi, statik analiz ve hedef donanım üzerinde test. Seviye A ve B’de doğrulamanın geliştirmeden bağımsız yapılması ve daha derin kapsam kanıtı aranır. Tasarımın sentez sonrası ağ listesi ile simülasyon modeli arasındaki eşdeğerlik, kapı seviyesi simülasyonu ve kapsama analizi bu kanıtın parçalarıdır. Yapılandırılmış doğrulama, tasarımın beklenmeyen davranışlarını ve yedekli kanallardaki ortak hataları yakalamayı hedefler. Üretim testi ise sahaya çıkan her birimin aynı fonksiyonu yerine getirdiğini gösterir. Simülasyon tek başına yeterli değildir; analiz ve test birbirini tamamlar.

### 06-S4 · IP, COTS ve Araçlar *(00:57)*

Modern bir FPGA veya ASIC genellikle hazır IP çekirdekleri, ticari hazır bileşenler ve önceki projelerden kalan donanım blokları içerir. DO-254 bunların sıfırdan geliştirilmesini şart koşmaz; ancak kullanılan her bloğun bu seviyeye ve kullanım amacına uygunluğu gerekçelendirilmelidir. Sahadan gelen servis deneyimi, tedarikçi kanıtları ve bağımsız doğrulama bu gerekçenin parçaları olabilir. Araçlar konusunda DO-254 daha farklı düşünür: sentez veya yerleştirme aracının çıktısı bağımsız olarak değerlendirilmiyorsa araç nitelendirmesi gerekir; doğrulama araçları ise seviye A ve B’de değerlendirmeye tabidir. Bu değerlendirmelerde DO-330’un araç nitelendirme seviyeleri yol gösterebilir. Kullanılan IP’nin hangi sürüm ve konfigürasyonla üretildiği de konfigürasyon yönetimi altında tutulmalıdır. Laboratuvarda donanım akışını ve araç nitelendirme kararını birlikte modelleyeceksiniz.

### Mini Test — Bölüm 06

**S1. DO-254 kapsamında bir donanım kalemi hangi durumda “karmaşık” (complex) kabul edilir?**

A) Her zaman, çünkü tüm elektronik donanım karmaşıktır.
B) Davranışının tüm öngörülebilir koşullarda kapsamlı belirlenimci test ve analizlerle kanıtlanamaması durumunda; örneğin FPGA ve ASIC gibi özel mikro kodlanmış bileşenlerde olduğu gibi. ✅
C) Yalnızca birden fazla baskılı devre kartı içerdiğinde.
D) Yalnızca ticari hazır (COTS) parça kullanıldığında.

*Çözüm:* Basit donanım, kapsamlı belirlenimci test ve analizlerle tüm öngörülebilir koşullarda doğrulanabilen donanımdır. FPGA, PLD ve ASIC gibi özel mikro kodlanmış bileşenler tipik olarak karmaşık kabul edilir ve tam tasarım güvencesi sürecine tabidir.

**S2. DO-254’te sentez aracının ürettiği kapı seviyesi ağ listesi bağımsız olarak doğrulanmıyorsa araç için ne söylenebilir?**

A) Hiçbir işlem gerekmez, çünkü sentez araçları hiç hata yapmaz.
B) Araç nitelendirmesi gerekir; seviye A, B ve C’de çıktının bağımsız değerlendirilmemesi durumunda bu gereklidir. ✅
C) Yalnızca ticari bir lisans satın almak yeterlidir.
D) Araç yerine mutlaka elle kapı tasarımı yapılmalıdır.

*Çözüm:* DO-254, aracın çıktısı bağımsız olarak değerlendirilmiyorsa (ör. simülasyon ve testle doğrulanmıyorsa) seviye A, B ve C için araç nitelendirmesi ister. Değerlendirme bağımsız yapılıyorsa nitelendirme gerekmez.

## Bölüm 07 — DO-160G Çevre Koşulları

*ÇEVRE KOŞULLARI · 5 sahne · 04:06*

### 07-S1 · DO-160G Nedir, Ne Değil? *(00:53)*

Bir aviyonik kutu laboratuvara girip eksi elli beş dereceden artı yetmiş dereceye, güçlü titreşimlere ve yıldırım darbelerine dayanmadan uçağa binemez. RTCA DO-160G, hava aracı ekipmanı için çevresel koşulları ve test yöntemlerini tanımlayan bu sınavın kitabıdır; Aralık iki bin onda yayımlandı ve Avrupa’da ED-14G olarak geçer. DO-160 bir güvenlik analizi veya arıza oranı tahmini değildir; belirli bir kategori altında testi geçip geçmediğinizi gösterir. Hangi kategorilerin uygulanacağını standart değil, uçağın tipi ve ekipmanın kurulacağı bölge belirler. Test sonuçları çevresel kalifikasyon formunda toplanır. Bir kategoride X işareti testin yapılmadığını gösterir; düşük seviyede geçildiği anlamına gelmez. Bu ayrımı unutmak, kurulum bölgesiyle uyumsuz bir ekipmanı farkında olmadan sertifikasyon dosyasına sokabilir.

### 07-S2 · Sıcaklık, Yükseklik, Nem *(00:46)*

Dördüncü bölüm sıcaklık ve yükseklik testlerini düzenler. Kategori harfi kurulumun basınçlandırılıp basınçlandırılmadığını ve azami irtifayı, rakam ise sıcaklık kontrolünü anlatır. A grubu basınçlandırılmış ve kabin basıncı on beş bin fit eşdeğerinin altına düşmeyen uçakları, B grubu yirmi beş bin fite kadar basınçsız uçakları, C otuz beş bin, D elli bin, F elli beş bin, E yetmiş bin fite kadar olan uçakları kapsar. Testler yalnızca sabit sıcaklıkta bekletme değildir: çalışma ve depolama sıcaklıkları, ani sıcaklık değişimi, sızdırmazlık, basınç düşmesi ve yer üstü basınç testleri yapılır. Beşinci bölüm sıcaklık değişim hızını, altıncı bölüm nemi ele alır. Soğutma kaybı testleri de bu bölümde yer alır.

### 07-S3 · Titreşim, Şok ve Mekanik *(00:47)*

Uçuş sırasında motor, fan, türbülans ve iniş darbeleri ekipmanı sürekli zorlar. Yedinci bölüm çalışma şoklarını ve çarpışma güvenliğini, sekizinci bölüm ise titreşimi düzenler. Titreşim kategorisi tek bir harfle ifade edilmez; uçak tipi, kategori ve bölge birlikte seçilir. Standart titreşim testi sabit kanatlı uçakların normal çalışma ortamını temsil eder. Sağlam titreşim testi daha yüksek seviyelerde yapı ve işlev dayanıklılığını, yüksek seviyeli kısa süreli test ise fan kanadı kaybı gibi olağan dışı olayları temsil eder. Testlerde rezonans taraması, rastgele titreşim ve dayanıklılık süreleri uygulanır. Dokuzuncu bölüm patlayıcı atmosferi, onuncu bölüm su sızdırmazlığını, on bir ve on dördüncü bölümler sıvı ve tuzlu sis etkilerini inceler.

### 07-S4 · EMC, Güç ve Yıldırım *(00:48)*

Ekipman uçakta yalnız değildir; elektriksel olarak gürültülü bir ortamda yaşar. On altıncı bölüm güç girişini, on yedinci bölüm gerilim darbelerini, on sekiz ve on dokuzuncu bölümler sinyal duyarlılığını ele alır. Yirminci ve yirmi birinci bölümler radyo frekansı bağışıklığı ve yayımıdır; yayım kategorileri ekipmanın antene yakınlığına göre L, M ve H gibi sınıflarla tanımlanır. Yirmi ikinci bölüm yıldırımın endüktif geçici etkilerini inceler: pin enjeksiyonu seviyeleri birden beşe gider ve üçüncü seviyede 3 numaralı dalga biçimi için altı yüz volt yirmi dört amper, 4 numaralı biçim için üç yüz volt altmış amper uygulanır. Yirmi üçüncü bölüm doğrudan yıldırım etkilerini, yirmi dört buzlanmayı, yirmi beş elektrostatik boşalmayı, yirmi altı yangın dayanımını kapsar.

### 07-S5 · Kategori Seçimi ve Kanıt *(00:53)*

DO-160G’de doğru soru “hangi testi geçti?” değil, “bu ekipman uçağın neresinde ve hangi görevi görüyor?” sorusudur. Kokpitteki basınçlandırılmış bir ekran birimi ile motor bölgesindeki bir kontrol kutusu aynı sıcaklık, titreşim ve yıldırım ortamını paylaşmaz. Seçilen profil; uçak tipi, kurulum bölgesi, basınçlandırma durumu, motor yakınlığı ve güvenlik rolüne göre belirlenir. Test raporu; kategoriyi ve gerekçesini, uygulanan testleri, kullanılan odaları ve fonksiyonel performans sonuçlarını içermelidir. Kalifikasyon benzerliği yoluyla mevcut testlerden yararlanılacaksa, değişikliğin her çevresel etkiye tesir etmediği ayrıca gösterilmelidir. Bu kanıt aynı zamanda ortak neden analizini ve yedekli kanalların gerçekten bağımsız kalıp kalmadığını destekler. Laboratuvarda farklı uçak ve bölge seçimleriyle profil çıkaracaksınız.

### Mini Test — Bölüm 07

**S1. DO-160G’de bir ekipman için uygulanacak test kategorilerini ne belirler?**

A) Ekipman üreticisinin pazarlama ekibi seçer.
B) Uçağın tipi, uçuş zarfı ve ekipmanın kurulacağı bölge ile basınçlandırma ve sıcaklık kontrolü gibi kurulum koşulları; bu seçim ekipman şartnamesi ve uçak üreticisiyle koordine edilir. ✅
C) Yalnızca ekipmanın ağırlığı.
D) Standart her ekipman için tek bir sabit kategori tanımlar.

*Çözüm:* DO-160 testlerinin şiddeti ekipmanın uçak içindeki gerçek çevresine bağlıdır. Kategoriler uçak tipi, azami irtifa, basınçlandırma, sıcaklık kontrolü, motor yakınlığı ve kurulum bölgesine göre seçilir.

**S2. DO-160G Bölüm 22 pin enjeksiyonu 3. seviyede 4 numaralı dalga biçimi (6,4/69 mikrosaniye gerilim çift üstel) için açık devre gerilimi ve kısa devre akımı yaklaşık olarak hangi çifttir?**

A) 300 V / 60 A ✅
B) 600 V / 24 A
C) 1500 V / 60 A
D) 750 V / 150 A

*Çözüm:* Seviye 3’te dalga biçimi 4 için 300 V / 60 A uygulanır. 600 V / 24 A dalga biçimi 3’e, 1500 V / 60 A ve 750 V / 150 A ise seviye 4’e aittir.

## Bölüm 08 — EWIS ve 14 CFR 25.1701

*KABLAJ VE EWIS · 4 sahne · 03:13*

### 08-S1 · EWIS Nedir? *(00:48)*

Uçağın sinir sistemi tek tek kablolardan değil, birbirine bağlı bir ağdan oluşur. İngilizcede elektrik kablaj ara bağlantı sistemi anlamına gelen EWIS kısaltması kullanılır; on dört CFR yirmi beş nokta bin yedi yüz bir bunu geniş bir tanımla tarif eder. Kablo, iletken, konnektör, bağlantı elemanı, kelepçe, koruma kılıfı, ek noktası, topraklama ve bunların arasındaki tüm bağlantılar bu sistemin parçasıdır. İki bin yedide yürürlüğe giren düzenleme, kablajı ayrı bir sistem olarak ele alınmasını zorunlu kıldı. Çünkü geçmişte kablo demetleri çoğu zaman diğer sistemlerin arkasında unutulan bir ayrıntı gibi görülmüş, yaşlanma ve sürtünme kaynaklı arızalar ciddi sonuçlar doğurmuştu. Artık EWIS tasarımın, üretimin ve bakımın ortak sorumluluğudur.

### 08-S2 · Tasarım Kuralları: Ayrım ve Emniyet *(00:47)*

On dört CFR yirmi beşinci kısım H alt bölümü EWIS kurallarını yirmi beş nokta bin yedi yüz bir ile bin yedi yüz otuz üç arasında düzenler. Yirmi beş nokta bin yedi yüz üç, her EWIS bileşeninin işlevine uygun, emniyetli ve doğru kurulmuş olmasını ister. Yirmi beş nokta bin yedi yüz yedi sistem ayrımını, yirmi beş nokta bin yedi yüz dokuz ise sistem emniyetini düzenler: bir kablo demetinin arızası kritik bir sistemi etkilememelidir. Yakıt, hidrolik ve sıcak yüzeylerden fiziksel ayrım, yedekli kanalların farklı güzergâhlarda yürütülmesi, uygun bağlama ve topraklama bu kuralların özüdür. Diğer maddeler yangın koruması, devre koruma cihazları ve yanıcı sıvı güvenliğini düzenler. Ayrım, kâğıt üzerindeki bir çizgiden çok fiziksel bir güvenlik önlemidir.

### 08-S3 · Tanımlama, Bağlantı ve Bakım *(00:49)*

İyi bir kablaj, arıza anında bulunabilen ve sökülebilen kablajdır. Yirmi beş nokta bin yedi yüz on bir her EWIS bileşeninin tanımlanmasını ister; böylece teknisyen doğru kabloyu, doğru konnektörü ve doğru yedek parçayı güvenle eşleştirebilir. Yirmi beş nokta bin yedi yüz on dokuz erişilebilirlik ve denetim kolaylığını düzenler. Yirmi beş nokta bin yedi yüz yirmi dokuz ise sürekli uçuşa elverişlilik talimatlarında EWIS denetim ve bakım programlarını zorunlu kılar. Uygulamada bükülme yarıçapı, kelepçe aralığı, koruma manşonu, gerilim giderme ve sürtünme koruması gibi ayrıntılar yaşlanmayı yavaşlatır. Görselde bir kablo demetinin hasar noktaları taranırken bu kuralların her birinin hangi riski azalttığını izleyeceksiniz. Tanımlama ve erişim olmadan bakım, tahmine dayanır.

### 08-S4 · EWIS Denetimi ve Saha *(00:49)*

EWIS kuralları yalnızca yeni tasarımlar için değil, uçuştaki uçakların sürekli uçuşa elverişliliği için de önemlidir. Denetimlerde kablajın genel durumu, izolasyon aşınması, bağlantı sıkılığı, sıvı birikimi, yanıcı sıvı hatlarına yakınlık ve onarımların doğruluğu kontrol edilir. Bölgesel analiz, aynı bölgedeki birden çok sistemin ortak tehditlerini görünür kılar. Bir kablo demeti hasar gördüğünde, yalnızca o kabloyu değil, güzergâhın paylaştığı diğer sistemleri ve acil durum prosedürlerini de düşünmek gerekir. Kırk maddelik bir denetim listesi bu disiplini günlük işe çevirir. Laboratuvarda bu listenin kritik maddelerini işaretleyecek, açık kalan riskleri ve puanınızı göreceksiniz. Unutmayın: kablaj uçağın en çok ihmal edilen ama en yaygın yangın ve arıza kaynaklarından biridir.

### Mini Test — Bölüm 08

**S1. 14 CFR 25.1701’e göre EWIS tanımına aşağıdakilerden hangisi dahildir?**

A) Yalnızca akım taşıyan tek damarlı bakır kablolar
B) Kablolar, konnektörler, kelepçeler, koruma kılıfları, ek noktaları, topraklama ve bunlar arasındaki bağlantılar dâhil tüm elektrik kablaj sistemleri ✅
C) Yalnızca kokpit göstergeleri
D) Sadece motor ve yakıt sistemi kabloları

*Çözüm:* EWIS tanımı geniştir: tel, kablaj cihazı, konnektör, bağlantı elemanı, kelepçe, koruma, ek, topraklama ve bunların kurulumunu kapsar. Amaç kablajı parçalar toplamı değil, bütünleşik bir sistem olarak ele almaktır.

**S2. Bir EWIS tasarımında yedekli iki veri yolu (kanal A ve kanal B) neden farklı güzergâhlarda yürütülmelidir?**

A) Kablolama maliyetini artırmak için
B) Ortak bir fiziksel hasar, sıcaklık, sıvı sızıntısı veya yangının iki kanalı aynı anda devre dışı bırakmasını önlemek için ✅
C) Bakım süresini kısaltmak için
D) Radyo yayımını artırmak için

*Çözüm:* Sistem ayrımı (25.1707) ve sistem emniyeti (25.1709) gerekleri, yedekli kanalların ortak tehlikelere karşı bağımsızlığını korumayı amaçlar. Aynı demetten geçen iki kanal tek bir kesme veya yangınla birlikte kaybedilebilir.

## Bölüm 09 — TSO, ETSO ve Cihaz Onayı

*CİHAZ ONAYI · 4 sahne · 03:28*

### 09-S1 · TSO Nedir? *(00:51)*

Her aviyonik cihaz sıfırdan bir uçak tip sertifikasıyla birlikte geliştirilmez. Radyo altimetre, transponder veya seyir göstergesi gibi pek çok cihaz, FAA’nın yayımladığı teknik standart emirlerine, yani TSO’lara göre tasarlanır. Bir TSO, belirli bir cihaz sınıfı için asgari performans standarttır; on dört CFR yirmi birinci kısım O alt bölümü yetkilendirme sürecini düzenler. Üretici, TSO yetkilendirmesi almak için tasarım uygunluğunu, üretim uygunluğunu ve sürekli uçuşa elverişlilik bilgilerini gösterir. Yabancı üreticiler için tasarım onay mektubu düzenlenebilir; bu bir üretim onayı değildir. TSO’lu cihazın üzerinde uygun işaretler bulunur. Ancak unutmayın: TSO onayı cihazın asgari performansını gösterir, uçağa takıldığında kurulumun güvenli olduğunu göstermez.

### 09-S2 · ETSO ve Avrupa Yolu *(00:55)*

Avrupa’da FAA’nın TSO’suna karşılık gelen yapı Avrupa teknik standart emri, yani ETSO’dur. EASA, Part-21’in O alt bölümü kapsamında ETSO yetkilendirmesi düzenler; cihazların uyması gereken asgari performans şartnameleri CS-ETSO içinde numaralandırılmış ekler halinde yayımlanır. Başvuru sahibi tasarım, üretim ve kalifikasyon kanıtlarını sunar; üretici cihazın tasarım değişikliklerini sınıflandırır ve büyük değişiklikler için yeniden onay alır. Ürün üzerindeki ETSO işareti, cihazın adını veya tanımını ve ilgili ETSO numarasını taşır. FAA ile EASA arasındaki ikili anlaşmalar, bir tarafın TSO veya ETSO yetkilendirmesinin diğer tarafta kabulünü kolaylaştırır. Yine de her iki düzenleyici otoritenin kendi ek şartları ve kabul süreçleri olabilir; pazar hedefleri baştan planlanmalıdır.

### 09-S3 · Cihaz Kalifikasyonu ve Kullanım *(00:55)*

Bir TSO, cihazın çevresel dayanımını ve yazılım-donanım güvencesini çoğu zaman ilgili standartlara atıfla belirler. Örneğin bir TSO; cihazın DO-160G çevre testlerinden geçmesini, yazılımı varsa DO-178C veya dengi bir güvence seviyesini, karmaşık donanımı varsa DO-254’ü karşılamasını isteyebilir. Bu atıflar TSO’nun ekinde ve ilgili performans şartnamesinde açıkça yazılır. Cihazın hava aracına kurulumu ise ayrı bir uyumluluk meselesidir: güç bütçesi, soğutma, arayüzler, elektromanyetik etkileşim, kablaj ve kokpit yerleşimi değerlendirilmelidir. Bu nedenle TSO’lu bir cihaz takmak tek başına uçağı onaylı yapmaz; kurulum genellikle tip sertifikası tadilatı veya ek tip sertifikası gerektirir. Görselde cihaz etiketleri ile kurulum onayı arasındaki farkı canlı olarak karşılaştırıyoruz.

### 09-S4 · Onay Ailesi: TC, STC, TSOA, PMA *(00:48)*

Havacılık onaylarını bir aile gibi düşünün. Tip sertifikası bir uçak modelinin bütün tasarımını onaylar; ek tip sertifikası bu tasarımda yapılan büyük bir değişikliği kapsar. TSO yetkilendirmesi veya ETSO yetkilendirmesi tek bir cihazın asgari performansını onaylar; üretim sertifikası ise seri üretimin onaylı tasarıma uygun yapıldığını gösterir. Parça üretim onayı, onaylı bir tasarımın yerine kullanılabilecek yedek parça üretimini düzenler. Nihayet tek bir uçağa verilen uçuşa elverişlilik belgesi, o uçağın onaylı tasarıma ve bakım durumuna uygun olduğunu gösterir. Bir projede hangi onayların gerektiği, değişikliğin kapsamına ve ürünün yeni mi yoksa değiştirilmiş mi olduğuna bağlıdır. Bu ayrımı bilmek, doğru başvuru yolunu ve doğru kanıt setini seçmenizi sağlar.

### Mini Test — Bölüm 09

**S1. Bir TSO veya ETSO yetkilendirmesinin kapsadığı şey için hangisi doğrudur?**

A) Cihazın belirli bir uçak tipine kurulmasının güvenli olduğunu onaylar.
B) Cihazın ilgili asgari performans standardını karşıladığını gösterir; hava aracına kurulum uyumluluğu ayrıca değerlendirilmelidir. ✅
C) Uçağın tip sertifikasının yerine geçer.
D) Yalnızca cihazın fiyatını ve teslim süresini belirler.

*Çözüm:* TSO/ETSO bir cihazın asgari performans standardına uygunluğunu belgeler. Kurulumun uçağa uygunluğu (güç, soğutma, arayüzler, EWIS, kokpit entegrasyonu) tip sertifikası değişikliği veya STC kapsamında ayrıca gösterilir.

**S2. Aşağıdaki onaylardan hangisi tek bir uçağın onaylı tasarıma ve bakım durumuna uygun olduğunu gösterir?**

A) Tip sertifikası (TC)
B) Teknik standart emri yetkilendirmesi (TSOA)
C) Parça üretim onayı (PMA)
D) Standart uçuşa elverişlilik belgesi (Certificate of Airworthiness) ✅

*Çözüm:* Uçuşa elverişlilik belgesi tek bir uçağın uçabilecek durumda olduğunu gösterir. Tip sertifikası tasarımı, TSOA cihazı, PMA yedek parçayı, üretim sertifikası ise üretim sistemini onaylar.

## Bölüm 10 — Konfigürasyon ve Veri Yönetimi

*KONFİGÜRASYON · 4 sahne · 03:25*

### 10-S1 · Baseline ve Konfigürasyon Kimliği *(00:56)*

Sertifikasyonun en sık hafife alınan sorusu şudur: Hangi sürümden bahsediyoruz? Bir gereksinim, bir tasarım çizimi, bir kaynak dosyası, bir test prosedürü ve onların sonuçları birbirine karışmadan yönetilmelidir. Konfigürasyon yönetimi bu verileri kimliklendirir, sürümler ve değişiklikler arasındaki farkı kaydeder. Fonksiyonel, tahsis edilmiş ve ürün baseline’ları bir projenin olgunlaşma basamaklarıdır. Bir değişiklik geldiğinde etkisi analiz edilir, onaylanır ve ilgili tüm veriler güncellenir. DO-178C’de yazılım konfigürasyon yönetimi planı, DO-254’te donanım konfigürasyon indeksi bu disiplinin çerçevesini çizer. Konfigürasyon yönetimi yalnızca kaynak kodu değil; gereksinimler, planlar, test prosedürleri, araç ayarları ve üretim verilerini de kapsar. Denetimde “bu kanıt hangi sürüme ait?” sorusuna net cevap veremezseniz, kanıt zinciri daha ilk halkada kopar.

### 10-S2 · İzlenebilirlik Matrisi *(00:47)*

İzlenebilirlik matrisi, gereksinimden koda ve testten sonuca uzanan bağlantıların görünür haritasıdır. İleriye doğru izleme her gereksinimin tasarımda, kodda ve testte karşılığını bulduğunu; geriye doğru izleme ise her kod satırının ve her testin bir gereksinime dayandığını gösterir. Ortada bir boşluk varsa üç tür sorun ortaya çıkar: kaynağı olmayan yetim kod, test edilmeyen gereksinim veya başarısız bir testin kapatılmamış sonucu. DO-178C A, B ve C seviyelerinde iki yönlü izlenebilirlik ister; D seviyesinde kapsam daha sınırlıdır. Matris yalnızca denetim için değil, bir gereksinim değiştiğinde hangi testlerin yeniden çalışacağını bulmak için de kullanılır. Laboratuvarda bir matrisin bağlantılarını koparacak ve kopuk halkaları kendiniz onaracaksınız.

### 10-S3 · Problem Raporları ve Değişiklik *(00:49)*

Her ciddi projede hata bulunur; önemli olan hatanın nasıl kayıt altına alındığı ve kapatıldığıdır. Bir problem raporu açıldığında etkisi, kök nedeni, düzeltme planı ve doğrulama yöntemi tanımlanır. Düzeltme yapıldıktan sonra yalnızca o hata değil, değişikliğin etkilediği diğer gereksinim ve testler de regresyon testinden geçirilir. Değişiklik etki analizi; yazılım, donanım, veri, arayüz ve sertifikasyon belgeleri üzerindeki sonuçları görünür kılar. Sürüm kayması sinsi bir tehlikedir: derleyici, kütüphane veya IP çekirdeği güncellendiğinde eski test sonuçları artık aynı ürünü temsil etmeyebilir. Bu yüzden araç sürümleri ve ayarları da konfigürasyon kaydına girer. Değişiklik kontrolü, hızı engellemek için değil, hangi kanıtın geçerli kaldığını bilmek içindir.

### 10-S4 · Yeniden Üretilebilirlik ve Kanıt *(00:53)*

İyi bir sertifikasyon dosyası, yıllar sonra başka bir mühendislik ekibi tarafından açıldığında anlaşılabilir olmalıdır. Bunun için ürün baseline’ından yeni bir yapı oluşturulabilmeli, kullanılan tüm araçlar ve sürümleri kayıtlı olmalı, testler aynı koşullarla tekrarlanabilmelidir. Yaşam döngüsü verileri; planlar, gereksinimler, tasarım, kod, test sonuçları, problem raporları, uygunluk özetleri ve konfigürasyon indekslerini içerir. Uçuş sonrası bir arıza incelenirken de aynı kayıtlar kullanılır: hangi donanım ve yazılım sürümü uçuyordu, hangi testler yapılmıştı? Dijital iplik olarak adlandırılan uçtan uca izleme, bu soruların cevabını saniyeler içinde bulmayı hedefler. Kanıt, bir klasörde duran kâğıt değil, yaşayan ve izlenebilir bir kayıttır. Görselde bir baseline’ın üretim hattından sahaya kadar izini süreceksiniz.

### Mini Test — Bölüm 10

**S1. İzlenebilirlik matrisinde “yetim kod” (orphan code) ne anlama gelir?**

A) Test edilmiş ancak henüz belgelenmemiş kod
B) Hiçbir gereksinime kadar izlenemeyen, yani neden var olduğu gösterilemeyen kod ✅
C) Başka bir projeden kopyalanmış kod
D) Yalnızca derleyicinin ürettiği nesne kodu

*Çözüm:* Geriye doğru izleme, her kod parçasının en az bir gereksinime bağlanmasını ister. Bir gereksinime kadar izlenemeyen kod “yetim kod”dur; istenmeyen işlevsellik veya doğrulanmamış davranış riski taşır.

**S2. Bir yazılım düzeltmesinden sonra yalnızca değişen satırın test edilmesi neden genellikle yeterli değildir?**

A) Çünkü testler her zaman rastgele seçilir.
B) Çünkü değişiklik, ilgili gereksinimleri, arayüzleri ve başka davranışları etkileyebilir; etki analizine dayalı regresyon testleri gerekir. ✅
C) Çünkü sertifikasyon otoritesi tüm testleri her seferinde baştan yazmayı zorunlu kılar.
D) Çünkü derleyici eski testleri silebilir.

*Çözüm:* Değişiklik etki analizi, düzeltmenin dokunduğu gereksinim ve arayüzlerle birlikte dolaylı etkileri de belirler. Regresyon testleri bu etkilenen kapsamı doğrular; aksi hâlde düzeltme yeni bir gerileme yaratabilir.

## Bölüm 11 — Araçlar, Otomasyon ve Gelecek

*ARAÇLAR VE GELECEK · 4 sahne · 03:29*

### 11-S1 · Otomasyon ve CI/CD *(00:48)*

Modern ekipler derleme, statik analiz, test ve kapsama raporlarını sürekli entegrasyon hatlarında otomatik çalıştırır. Bu otomasyon hız kazandırır ama sorumluluğu ortadan kaldırmaz. DO-178C açısından kritik soru şudur: Bu araç süreçlerden birini ortadan kaldırıyor veya azaltıyor mu ve çıktısı başka bir yolla doğrulanıyor mu? Eğer bir betik izlenebilirlik matrisini üretiyor ve sonuçlar kimse tarafından kontrol edilmeden kanıt olarak kabul ediliyorsa, o betik de bir doğrulama aracıdır ve nitelendirme kapsamına girebilir. CI hattı ayrıca tekrarlanabilir olmalıdır: aynı commit, aynı araç sürümleri ve aynı ayarlarla aynı çıktıyı üretmelidir. Otomasyon, disiplinli bir sürecin hızlandırıcısıdır; disiplinsizliğin kılıfı değildir.

### 11-S2 · Model Tabanlı Geliştirme *(00:52)*

Model tabanlı geliştirme, gereksinimleri ve tasarımı çalıştırılabilir modellerle ifade eder. Bir uçuş kontrol yasası modeli, simülasyon ortamında test edilebilir; otomatik kod üretimiyle yazılıma dönüşebilir. DO-331 eki bu yaklaşımın hangi koşullarda DO-178C hedeflerini karşılayabileceğini ve modellerin nasıl doğrulanacağını açıklar. Model ile kod arasındaki izlenebilirlik, model kapsama analizi ve simülasyon sonuçlarının kanıt değeri kritik konulardır. Kod üretici aracın çıktısı incelenip test edilmiyorsa araç nitelendirmesi gündeme gelir; genellikle bu, TQL bir gibi yüksek bir seviye demektir. Model tabanlı geliştirme güçlüdür, ancak modelin kendisi de konfigürasyon yönetimine tabi bir yaşam döngüsü verisidir. Görselde modelden koda ve testlere uzanan canlı izlenebilirlik zincirini izleyeceksiniz.

### 11-S3 · Yapay Zekâ ve Otonomi *(00:54)*

Yapay zekâ ve makine öğrenmesi, havacılık sertifikasyonunun en zorlu tartışma alanıdır. DO-178C ve DO-254, davranışı önceden tanımlanmış ve belirlenimci sistemler varsayar. Oysa öğrenilmiş bir modelin davranışı eğitim verisine bağlıdır; her girdi için gerekçesini satır satır göstermek kolay değildir. Bu yüzden otoriteler ve standart kuruluşları, yapay zekâ için yeni güvence çerçeveleri üzerinde çalışır: veri kalitesi, öğrenme sürecinin doğrulanması, belirsizlik yönetimi, dağılım dışı girdiler ve çalışma zamanı izleme gibi konular öne çıkar. Bugün kritik seviyeli bir uçuş fonksiyonu için “yapay zekâ sertifikalıdır” demek yerine, sınırlı kullanım alanları ve ek koruma katmanları konuşulur. Bu alan hızla gelişiyor; eğitim içeriğimiz güncel resmî rehberlik yerine geçmez. Görselde bir sinir ağı modelinin güvence katmanlarıyla çevrelenmesini inceliyoruz.

### 11-S4 · Açık Kaynak ve Güvenilir Yazılım *(00:55)*

Açık kaynak yazılımlar artık havacılık projelerinde de yaygınlaşıyor; işletim sistemleri, protokol yığınları ve test araçları bunlara örnek. Açık kaynak kullanmak güvenlik gerekçesiyle otomatik olarak yasak değildir, ancak kanıt yükümlülüğünü ortadan kaldırmaz. Kullanılan bileşenin sürümü, kaynağı, lisansı ve değişiklikleri kayıt altına alınmalı; yazılım güvencesi açısından diğer tüm kod gibi ele alınmalıdır. Önceden geliştirilmiş yazılım ve açık kaynak bileşenler için saha deneyimi ve doğrulama kanıtları değerlendirilir. Ayrıca siber güvenlik, uçuşa elverişlilikten ayrı bir eksen olarak DO-326A ve DO-356A gibi belgelerle yönetilir. Gelecekte DO-254A ve DO-160H gibi güncellemeler ve otonom sistemler için yeni rehberler gündeme gelecek. Değişmeyen şey şudur: her yeni teknoloji, izlenebilir kanıt üretmek zorundadır.

### Mini Test — Bölüm 11

**S1. Bir ekip, izlenenebilirlik matrisini üreten kendi betiğinin çıktısını hiç kimse kontrol etmeden doğrulama kanıtı olarak kabul ediyor. Bu durumda betik için hangisi söylenebilir?**

A) Hiçbir değerlendirme gerekmez, çünkü betik şirket içinde yazılmıştır.
B) Betik bir doğrulama sürecini otomatikleştirmektedir ve çıktısı başka yolla doğrulanmadığından araç nitelendirmesi kapsamına girebilir (tipik olarak 3. kriter). ✅
C) Betik mutlaka TQL-1 seviyesinde nitelendirilmelidir.
D) Betik yalnızca bir yardımcı programdır, DO-178C kapsamında hiçbir zaman araç sayılmaz.

*Çözüm:* Kendi yazdığınız betikler de dâhil olmak üzere, bir doğrulama faaliyetini otomatikleştiren ve çıktısı başka yolla doğrulanmayan araçlar nitelendirme gerektirebilir. Matris üreten betik tipik olarak hatayı yalnızca kaçırabileceği için 3. kriter ve TQL-5 kapsamındadır; ancak kullanımına göre değerlendirilmelidir.

**S2. DO-331 model tabanlı geliştirme ekiyle ilgili hangisi doğrudur?**

A) Modeller yalnızca dokümantasyon amaçlıdır; doğrulama kapsamına girmez.
B) Modeller gereksinim veya tasarım ifadesi olabilir; model-kod izlenebilirliği, modelin doğrulanması ve simülasyon kanıtları yaşam döngüsü boyunca yönetilmelidir. ✅
C) Model tabanlı geliştirme kullanıldığında DO-178C’nin tüm hedefleri geçersiz olur.
D) DO-331 yalnızca donanım tasarımı için geçerlidir.

*Çözüm:* DO-331, modelleri DO-178C’nin gereksinim ve tasarım verileri olarak ele alır; model doğrulaması, model-kod izlenebilirliği, kapsama ve araç nitelendirmesi gibi ek hususları düzenler. DO-254 donanım içindir; DO-331 yazılım ekidir.

## Bölüm 12 — Vaka: Bir Kartın Sertifikasyonu

*VAKA ÇALIŞMASI · 5 sahne · 04:22*

### 12-S1 · Görev Tanımı ve DAL *(00:50)*

Şimdi öğrendiklerimizi temsilî bir vakada birleştirelim. Hayalî bir uçak programında yunuslama ekseninde tutum koruma ve komut takibi yapan bir uçuş kontrol kartı geliştiriyoruz. Kart, sensör verilerini işleyip aktüatör komutları üretiyor; içinde bir işlemci yazılımı ve bir FPGA giriş-çıkış denetleyicisi var. Fonksiyonel tehlike değerlendirmesinde, bu fonksiyonun kontrolsüz kaybının “tehlikeli” arıza etkisi yarattığı belirleniyor. Uçak seviyesinde FDAL B atanıyor; mimari ve bağımsızlık analizi sonucunda kartın yazılım ve donanım kalemleri için IDAL B seviyesi seçiliyor. Bu seviye; DO-178C’de altmış dokuz hedefin on sekizinin bağımsız doğrulanmasını, DO-254’te ise Level B tasarım güvencesi hedeflerini gündeme getiriyor. Artık plan ailesini bu hedefe göre kuracağız.

### 12-S2 · Gereksinimlerden Mimariye *(00:55)*

Sistem mühendisliği ekibi, uçak seviyesindeki gereksinimleri kart seviyesine indiriyor. Yüksek seviye gereksinimler; yunuslama açısı komutunu, sensör geçerlilik denetimini, aktüatör limitlerini ve arıza durumunda güvenli çıkış davranışını tanımlıyor. Aşağı seviye gereksinimler ise filtre katsayıları, zamanlama pencereleri, FPGA içindeki seri veri yolu protokolü ve bellek haritası gibi ayrıntıları içeriyor. Kartın arayüz kontrol dokümanı; güç, ARINC 429 hatları, ayrık giriş-çıkışlar ve aktüatör komut arayüzünü sabitliyor. Donanım ve yazılım arasındaki sınır bilinçli olarak çiziliyor: FPGA yalnızca deterministik giriş-çıkış ve zamanlama yapar, kontrol yasası yazılımda çalışır. Türetilmiş gereksinimler sistem seviyesine geri bildirilir. Böylece mimari, hem güvenlik hedeflerini hem de doğrulama stratejisini taşıyabilir hâle gelir.

### 12-S3 · Kanıt Üretimi: Yazılım ve Donanım *(00:57)*

Geliştirme ekibi planlara göre ilerliyor: yazılımda PSAC ve beş temel plan, donanımda PHAC ve doğrulama planı yürürlükte. Gereksinim incelemeleri, tasarım analizleri, birim ve entegrasyon testleri, yapısal kapsama analizi ve bağımsız doğrulama adım adım tamamlanıyor. FPGA için sentez sonrası simülasyon, eşdeğerlik kontrolü ve hedef kart üzerinde testler yapılıyor; kullanılan IP bloklarının uygunluğu belgeleniyor. Kart, DO-160G kapsamında sıcaklık, titreşim, güç kalitesi, EMI ve yıldırım endüktif geçici testlerine giriyor. Kablaj, EWIS ayrım ve tanımlama kurallarına göre tasarlanıyor; kullanılan hazır bileşenler için TSO veya ETSO kanıtları toplanıyor. İzlenebilirlik matrisi her gereksinimi koda ve teste bağlarken, problem raporları düzeltmeleri ve regresyon testlerini kaydediyor. Kanıt dosyası böylece tek tek belgelerden değil, birbirini destekleyen bir sistemden oluşuyor.

### 12-S4 · Denetim ve Onay *(00:50)*

Sıra otorite incelemesinde. Otorite ekip, planlama aşamasında planları ve araç stratejisini, geliştirme aşamasında gereksinim ve tasarım süreçlerini, doğrulama aşamasında testleri ve kapsama analizini, son aşamada ise uygunluk özetini ve konfigürasyon kayıtlarını inceliyor. Bulgular problem raporlarına dönüşüyor; her biri düzeltilip kapatılıyor. Yazılım uygunluk özeti ve donanım uygunluk özeti, hedeflerin nasıl karşılandığını ve varsa kalan konuları açıklıyor. Kartın uçağa kurulumu için arayüz, soğutma, güç ve kablaj uyumluluğu gösterilerek tip tasarımı değişikliği onaylanıyor. Uçağın bireysel uçuşa elverişlilik belgesi ise bu onaylı tasarım ve bakım durumu üzerine düzenleniyor. Görselde bir onay mührü gibi görünen bu belge, aslında yıllar süren mühendislik kararlarının ve kanıtlarının özetidir.

### 12-S5 · Sizden Sonra: Yaşayan Güvence *(00:51)*

Sertifikasyon uçak hizmete girdiğinde bitmez. Kartın sahada gösterdiği davranışlar izlenir, bakım programı EWIS denetimlerini ve kart sağlık kontrollerini içerir, değişiklikler yeniden etki analizine tabi tutulur. Bir yazılım güncellemesi veya FPGA yapılandırma değişikliği, aynı kanıt zincirinin yeniden kurulmasını gerektirir. Bu ders boyunca gördüğünüz araçlar birbirinden bağımsız konular değildi: güvenlik hedefleri seviyeleri, seviyeler kanıt derinliğini, kanıt ise nihai onayı belirledi. Öğrendiklerinizi laboratuvarlarda uygulayarak pekiştirin: DAL belirleyin, yaşam döngüsü kapılarını açın, çevre profili seçin, izlenebilirlik matrisini onarın ve EWIS denetimi yapın. Unutmayın: bu içerik eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Yolculuk sizinle devam ediyor.

### Mini Test — Bölüm 12

**S1. Temsilî vakada “tehlikeli” arıza etkisine sahip bir fonksiyon için FDAL ve tipik kalem seviyesi hangisidir?**

A) FDAL A / IDAL C
B) FDAL B / IDAL B (mimari ve bağımsızlık gerekçesiyle) ✅
C) FDAL D / IDAL A
D) FDAL E / IDAL E

*Çözüm:* ARP4754A’da tehlikeli arıza etkisi FDAL B’ye karşılık gelir; mimari ve bağımsızlık analizi sonucunda kalem seviyesi IDAL B olarak atanır. Bu durumda DO-178C Seviye B (69 hedefin 18’i bağımsız) uygulanır.

**S2. Kartın uçağa kurulumu onaylandıktan sonra yapılan bir yazılım güncellemesi için hangisi beklenir?**

A) Eski test sonuçları hiç değişmeden geçerli kalır; yeni sürüm aynı işlevi görmektedir.
B) Değişiklik etki analizi, güncellenmiş gereksinim-kod-test izlenebilirliği, regresyon testleri ve güncellenmiş konfigürasyon/uygunluk kayıtlarıyla yeniden onay veya onay tadilatı gerekir. ✅
C) Yalnızca kullanım kılavuzunun kapak sayfası güncellenir.
D) Sertifikasyon dosyası arşivlendiği için hiçbir kayıt güncellenmez.

*Çözüm:* Sertifikasyon yaşam döngüsü boyunca sürer. Her değişiklik; etki analizi, doğrulama/regresyon kanıtları, konfigürasyon yönetimi ve gerekli durumlarda otorite onayı gerektirir. Aksi hâlde onaylı konfigürasyonla uçan ürün arasındaki bağ kopar.

