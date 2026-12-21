# Sunum Metni — Sıfırdan Ölçüme: Osiloskoptan VNA'ya

> Bu belge tüm sahne anlatı metinlerini ve mini test sorularını içerir. Seslendirme metniyle birebir aynıdır (Türkçe nöral anlatım: yazgi-tts-1, male-01).
>
> 13 bölüm · 54 sahne · toplam ses 45:19

---

## Bölüm 00 — Ölçmenin Felsefesi

*Bir ölçümün neden yanlış olabileceğini bilmek, doğru ölçmekten daha değerlidir.*

### 00.1 — Ölçmek Nedir?

Bir ölçüm, yalnızca ekranda görünen sayı değildir. Fiziksel bir büyüklük, önce bir sensör ya da dönüştürücüyle elektrik sinyaline çevrilir; bu sinyal yükseltilir, süzülür, örneklenir ve sonunda bir sayıya dönüşür. Zincirin her halkası ölçüme kendi hatasını ekler. Bu yüzden doğru bir ölçümün üç bileşeni vardır: sayı, birim ve belirsizlik. Bir voltun binde biri ile bir volt aynı şey değildir; birimi yazılmayan sayı ölçüm sayılmaz. Kalibrasyonlu bir referansa dayanmayan sonuç da yalnızca tahmindir. Şimdi bu zinciri ve onu güvenilir kılan felsefeyi adım adım kuracağız. Ölçek, çözünürlük ve bant genişliği bu zincirin sınırlarını belirler.

### 00.2 — Doğruluk mu, Kesinlik mi?

Laboratuvarda sık karıştırılan iki kavram vardır: doğruluk ve kesinlik. Doğruluk, ölçümün gerçek değere ne kadar yakın olduğunu; kesinlik ise aynı koşullarda yapılan ölçümlerin birbirine ne kadar yakın tekrarlandığını anlatır. On voltluk bir referansı ölçen cihaz her seferinde 10,050 volt gösteriyorsa çok kesindir ama doğruluğu düşüktür; çünkü sistematik bir sapma vardır. Başka bir cihaz 10,00 volt civarında rastgele saçılıyorsa doğru olabilir ama kesin değildir. Hata, ölçülen değer eksi gerçek değerdir. Sistematik hata düzeltilebilir; rastgele hata ise ancak istatistik ve tekrarla azaltılır. İyi laboratuvar pratiği ikisini de ayırt edip raporlamayı gerektirir.

### 00.3 — Hata, Kalibrasyon ve İzlenebilirlik

Ölçüm hatasını görünür kılan şey karşılaştırmadır. Kalibrasyon, bir cihazın gösterdiği değeri daha yüksek doğruluktaki bir referansla karşılaştırıp sapmayı belgelemektir; cihazın ayarını değiştirmek ise ayrı bir işlemdir. Bu referans zinciri, ulusal metroloji enstitüleri üzerinden kilogram, metre, saniye ve amper gibi temel birimlere kadar uzanır. Buna izlenebilirlik denir. Örneğin referans on volt iken 10,120 volt okuyan bir cihazın hatası artı 120 milivolttur; düzeltme eksi 120 milivolt uygulanınca sonuç on volta döner. Ama düzeltilmiş değer yine de mutlak gerçek değildir; yanında bir belirsizlik taşır. Belirsizlik bütçesi, bu güvenin sayısal ifadesidir ve sonraki bölümlerde ayrıntılanır.

### Mini Test — Bölüm 00

**S1. Aynı 10,000 V referansını ölçen bir multimetre her seferinde 10,050 V gösteriyor. Bu cihaz için hangisi söylenebilir?**

- A) Kesinliği yüksek, doğruluğu düşüktür; sistematik bir sapması vardır.
- B) Doğruluğu ve kesinliği yüksektir; rastgele hatası büyüktür.
- C) Doğruluğu yüksek, kesinliği düşüktür; her ölçümde farklı değer verir.
- D) Ölçüm hatası sıfırdır, çünkü sonuçlar birbirinin aynısıdır.

*Doğru cevap: A — Sonuçların tekrarlanabilir olması kesinliğin yüksek olduğunu gösterir. Ancak gerçek değerden 50 mV sapma sistematik bir hatadır; bu nedenle doğruluk düşüktür. Kesinlik tekrarlanabilirlik, doğruluk ise gerçeğe yakınlıktır.*

**S2. Kalibrasyon ile ilgili aşağıdakilerden hangisi doğrudur?**

- A) Kalibrasyon, cihazın gövde rengini ve ekran parlaklığını standart ayara getirmektir.
- B) Kalibrasyon, cihazın gösterdiği değerleri daha yüksek doğruluktaki referanslarla karşılaştırıp sapmayı ve belirsizliği belgelemektir.
- C) Kalibrasyon yapılan cihaz artık hiç hata yapmaz ve belirsizliği sıfır olur.
- D) İzlenebilirlik, cihazın seri numarasının veri tabanında bulunmasıdır.

*Doğru cevap: B — Kalibrasyon bir karşılaştırma ve belgeleme işlemidir; sonucunda düzeltme ve ölçüm belirsizliği raporlanır. Cihazın ayarlanması (adjustment) kalibrasyondan ayrı bir işlemdir ve kalibrasyon sonrası bile sonuç belirsizlik taşır.*

---

## Bölüm 01 — Sinyal Kaynakları ve Yük

*Dalga üreteci, 50 ohm dünyası, yükleme etkisi ve empedans uyumu.*

### 01.1 — Dalga Üreteci: VG ve AWG

Hemen hemen her ölçüm bir sinyalle başlar. Fonksiyon üreteci; sinüs, kare, üçgen ve darbe gibi standart dalga şekillerini seçtiğiniz frekans, genlik ve ofsetle üretir. Arbitrer dalga üreteci ise istenen dalga şeklini bellekteki örneklerden bir dijital analog çevirici ve yeniden yapılandırma süzgeciyle oluşturur. Örneğin saniyede bir milyar örnekle çalışan bir üreteç, on megahertzlik bir sinüsü her çevrimde yüz örnekle temsil eder. Çıkışta 50 ohm kaynak empedansı bulunur; bu yüzden yüke giden genlik yükle birlikte değişir. Üreteci ayarlarken ekrandaki değerin hangi yüke göre tanımlandığını bilmek şarttır. Yeniden yapılandırma süzgeci, örnekleme adımlarını yumuşak bir dalgaya dönüştürür.

### 01.2 — 50 Ohm Dünyası

Ölçüm laboratuvarlarının ortak dili elli ohmdur. Kaynağın seri direnci de yük de dir elli ohm olduğunda gerilim tam ikiye bölünür: açık devrede iki volt tepe-tepe olan bir kaynak, uyumlu yükte bir volt tepe-tepe verir. Yük değeri yetmiş beş ohm olursa yükte 1,2 volt görülür ve yansıma katsayısı 0,2 olur; bu da 1,5 duran dalga oranı ve yaklaşık 14 desibel geri dönüş kaybı demektir. Güç hesabında da elli ohm sihirli bir kolaylık sağlar: sıfır dBm, elli ohm üzerinde 0,2236 volt etkin gerilime karşılık gelir. Bir volt etkin gerilim ise 20 miliwatt, yani artı 13 dBm eder. Ölçüm kabloları ve cihaz girişleri de bu standardı paylaşır.

### 01.3 — Yükleme Etkisi ve Tampon

Ölçmeye çalıştığınız devre, ölçü aletinin kendisinden etkilenebilir. Açık devre gerilimi beş volt olan, çıkış direnci on kilohm olan bir kaynağa doğrudan on kilohmluk bir yük bağlarsanız, gerilim yarıya düşer ve iki buçuk volt olur. Bu yüzde ellilik hata, ölçümün değil yüklemenin sonucudur. Çözüm, giriş direnci çok yüksek ve çıkış direnci çok düşük bir tampon katı kullanmaktır. Örneğin giriş direnci bir megaohm, çıkış direnci on ohm olan bir tampon, kaynaktan yalnızca yüzde bir çeker; on kilohmluk yükte ise hata binde bire iner. İyi bir ölçüm, devreye mümkün olduğunca az dokunmaktır. Aynı mantık, ölçüm problarının devreye yükleme etkisinde de karşımıza çıkar.

### 01.4 — Yansıma ve Sonlandırma

Yüksek frekansta kablo artık yalnızca bir tel değil, sonlu hızla ilerleyen bir iletim hattıdır. Kaynaktan çıkan darbe yüke ulaştığında empedans uyuşmuyorsa enerjisinin bir kısmı geri yansır. Yansıma katsayısı, yük empedansı eksi elli ohm bölü yük empedansı artı elli ohm ile hesaplanır. Açık devrede artı bir, kısa devrede eksi bir, uyumlu yükte sıfırdır. Yetmiş beş ohm yükte 0,2 çıkar. Osiloskopta bu yansıma, ilk darbenin ardından gelen basamak ya da zil sesi olarak görünür. Ölçüm kablolarını elli ohm ile sonlandırmak ve kaynak çıkışını doğru ayarlamak, temiz bir ölçümün ilk şartıdır. Yansımanın gecikmesi, kablo uzunluğu ve yayılma hızıyla doğrudan ilişkilidir.

### Mini Test — Bölüm 01

**S1. Açık devre çıkışı 2,0 V tepe-tepe olan, kaynak direnci 50 Ω bir üreteç 50 Ω yüke bağlanırsa yükte ölçülen gerilim yaklaşık kaçtır?**

- A) 2,0 Vpp
- B) 1,0 Vpp
- C) 0,5 Vpp
- D) 4,0 Vpp

*Doğru cevap: B — Kaynak direnci ve yük eşit olduğunda gerilim gerilim bölücüyle yarıya iner: V_L = 2,0 × 50 / (50 + 50) = 1,0 Vpp. Bu yüzden üreteçlerin genlik ayarı sıklıkla 50 Ω yüke göre belirtilir.*

**S2. 50 Ω referans empedansında 0 dBm güce karşılık gelen etkin gerilim hangisidir?**

- A) 0,2236 V
- B) 0,707 V
- C) 1,000 V
- D) 2,236 V

*Doğru cevap: A — 0 dBm = 1 mW = 0,001 W. P = V_rms² / R olduğundan V_rms = √(P × R) = √(0,001 × 50) = 0,2236 V. Aynı şekilde 1 V_rms, 50 Ω üzerinde 20 mW yani +13 dBm yapar.*

---

## Bölüm 02 — Osiloskop

*Görünmeyen sinyali zaman ekseninde görünür kılan cihaz: bant genişliği, örnekleme, trigger ve hafıza.*

**Laboratuvar:** Osiloskop Tezgâhı

### 02.1 — Osiloskop Neye Bakar?

Osiloskop, bir gerilimin zamanla nasıl değiştiğini gösteren bir grafik çizer. Girişteki zayıflandırıcı ve yükselteç sinyali ekranın dikey bölmelerine sığdırır; yatay taban ise zamanı ölçer. Sekiz dikey ve on yatay bölmeli tipik bir ızgarada, 2 volt bölme ve 1 milisaniye bölme ayarıyla 4 volt tepe-tepe bir sinüs tam iki dikey bölme kaplar. Bir kilohertzlik sinüsün periyodu 1 milisaniye olduğundan her yatay bölmede bir çevrim görünür. Ölçüm yapmadan önce dikey ölçek, yatay ölçek, kutuplama, bant genişliği ve trigger ayarlarını okumak gerekir; ekrandaki şekil ancak bu ayarlarla anlam kazanır. Sinyal önce uygun dikey zayıflandırıcıdan geçirilmeden ölçülmez.

### 02.2 — Bant Genişliği ve Yükselme Süresi

Osiloskopun bant genişliği, sinüs genliğinin yüzde yetmiş bire, yani eksi üç desibele düştüğü frekanstır. Zaman alanındaki karşılığı ise yükselme süresidir: Gauss yanıtlı bir sistemde yükselme süresi yaklaşık 0,35 bölü bant genişliğidir. Yüz megahertzlik bir osiloskop bu yüzden en iyi durumda 3,5 nanosaniyelik bir kenar gösterebilir. Bir nanosaniyelik gerçek kenarı doğru okumak için en az 350 megahertz, biçimi bozmadan görmek için ise daha geniş bant gerekir. Sinyalin kendi yükselme süresi ile osiloskopunki karesel olarak toplanır; yavaş bir osiloskop hızlı kenarı yuvarlak gösterir ve yükselme süresini olduğundan uzun ölçer. Bu yüzden bant genişliği, osiloskop seçiminin ilk maddesidir.

### 02.3 — Örnekleme ve Aliasing

Dijital osiloskop sinyali belirli aralıklarla örnekler. Nyquist kuralına göre örnekleme hızı, sinyaldeki en yüksek frekansın en az iki katı olmalıdır. On megahertzlik bir sinüsü saniyede on iki milyon örnekle izlerseniz, yetersiz örnekleme yüzünden ekranda iki megahertzlik sahte bir dalga görürsünüz; aradaki fark, yani 12 eksi 10, iki megahertzlik alias frekansıdır. Güvenli örnekleme için yirmi megahertzin üzerine çıkmalı, pratikte beş ila on kat fazlasını hedeflemelisiniz. Hafıza derinliği de önemlidir: saniyede bir milyar örnekle bir milisaniye yakalamak bir milyon nokta ister. Kayıt uzunluğu, yakalama süresi ile örnekleme hızının çarpımıdır. Anti-alias süzgeci, örnekleyiciden önce yüksek frekansları bastırarak bu tuzağı önler.

### 02.4 — Trigger: Dalgayı Sabitlemek

Osiloskop ekranını doldurmak kolaydır; zor olan aynı dalgayı her seferinde aynı yerde tutmaktır. Trigger, sinyalin belirlediğiniz bir seviyeyi seçtiğiniz kenarda geçmesini bekler ve kaydı o anda başlatır. Örneğin sıfır üç virgül üç voltluk bir kare dalgayı 1,65 voltta yükselen kenarda tetiklerseniz, her yakalama yükselen kenarın aynı noktasından başlar ve ekrandaki görüntü sabit kalır. Tetikleme olmadan dalga ekranda rastgele kayar. Otomatik kip sinyal olmasa bile ekranı tazeler; normal kip yalnızca tetik geldiğinde günceller; tek kip ise tek bir olayı yakalar. Holdoff süresi, tekrarlayan karmaşık darbelerde yanlış tetiklemeyi önler. Trigger seviyesi sinyalin doğru bölgesinde seçilmelidir.

### 02.5 — Dikey Çözünürlük, Hafıza ve Ölçüm

Bir osiloskop ekranındaki dikey çözünürlük, analog dijital çeviricinin bit sayısıyla sınırlıdır. Sekiz bitlik bir çevirici 256 seviye verir. Sekiz bölme ve bölme başına iki volt ile on altı voltluk tam ölçekte her seviye 62,5 milivolta karşılık gelir; yani bir en küçük anlamlı bit. Gerçek bir cihazda gürültü ve bozulma nedeniyle etkin bit sayısı daha düşüktür. Örneğin sinyal gürültü ve bozulma oranı 44 desibel ise etkin bit sayısı, 44 eksi 1,76 bölü 6,02 ile yaklaşık 7 bit çıkar. Derin hafıza, yavaş sinyalleri uzun süre kaydedip yakınlaştırmaya izin verir. Vpp, etkin değer ve yükselme süresi gibi otomatik ölçümler bu örneklerden hesaplanır. Ölçüm belirsizliğini raporlarken bu sınırları da düşünmek gerekir.

### Mini Test — Bölüm 02

**S1. Yükselme süresi 1 ns olan bir kenarı, osiloskopun kendi yükselme süresi kenarın en fazla üçte biri olacak şekilde ölçmek için osiloskop bant genişliği en az yaklaşık kaç olmalıdır? (tr ≈ 0,35 / BW)**

- A) 350 MHz
- B) 1,05 GHz
- C) 3,5 GHz
- D) 10,5 GHz

*Doğru cevap: B — Sinyalin bant genişliği 0,35 / 1 ns = 350 MHz’dir. Osiloskopun yükselme süresi en fazla 1 ns / 3 ≈ 333 ps olmalıdır; bu da BW ≈ 0,35 / 333 ps ≈ 1,05 GHz gerektirir. Böylece toplam ölçülen yükselme süresi √(1² + 0,333²) ≈ 1,054 ns, yani %5,4 hata ile kalır.*

**S2. 10 MHz sinusoidal bir sinyal saniyede 12 milyon örnekle (12 MS/s) örneklenirse ekranda hangi alias frekansı görünür?**

- A) 1 MHz
- B) 2 MHz
- C) 6 MHz
- D) 22 MHz

*Doğru cevap: B — Örnekleme hızı 12 MS/s, Nyquist sınırı olan 20 MS/s’nin altındadır. Alias frekansı |f_s − f| = |12 − 10| = 2 MHz olur. Çözüm, örnekleme hızını artırmak ya da girişe anti-alias süzgeci koymaktır.*

---

## Bölüm 03 — Probe'lar ve Bağlantı

*Ölçümün zayıf halkası çoğu zaman probdur: yükleme, toprak yayı ve diferansiyel düşünmek.*

**Laboratuvar:** Osiloskop Tezgâhı

### 03.1 — 1x / 10x ve Probe Yüklemesi

Pasif bir osiloskop probu, ölçtüğünüz devreye paralel bir empedans ekler. On kat zayıflatan bir prob, uçta dokuz megaohm ile osiloskobun bir megaohm girişini böler ve gerilimi onda bire indirir. Bu yüzden on kat prob, devreyi on megaohm ve yaklaşık on iki pikofarad ile yükler. Bir kat probda ise yük bir megaohm ve yaklaşık yüz pikofarad olur; yüz megahertzte bu kapasitenin reaktansı yalnızca 16 ohm kalır ve devreyi ciddi biçimde bozar. On kat probda aynı frekansta reaktans 133 ohmdur. Probdaki ayarlı kondansatör, kare dalganın köşelerini düzeltmek için kullanılır; aşırı ya da eksik telafi köşelerde taşma veya yuvarlanma yaratır. Telafi vidası, probun kendi kapasitesini devrenin ve osiloskobun kapasitesine uydurur.

### 03.2 — Toprak Yayı ve Gizli İndüktans

Probun ucundan iyi haberler var; kötü haber ise toprak kablosunda saklıdır. On santimetrelik bir toprak yayı yaklaşık 100 nanohenry endüktans taşır. Bu endüktans, probun on iki pikofaradlık kapasitesiyle bir rezonans devresi kurar ve yaklaşık 145 megahertzte çınlamaya yol açar. Aynı yaydan saniyede bir amperlik çok hızlı bir akım geçtiğinde endüktans gerilimi L çarpı di bölü dt ile 100 volta kadar çıkabilir; bu yüzden ölçülen dalgada olmayan sivri tepeler görürsünüz. Toprak yayını bir yaylı toprak ucuyla değiştirip endüktansı on nanohenrye indirmek rezonansı 459 megahertze taşır ve dalga şekli anında temizlenir. Bu yüzden yüksek hızlı ölçümde toprak bağlantısı probun kendisi kadar önemlidir.

### 03.3 — Aktif, Diferansiyel ve Akım Probeları

Her ölçüm için farklı bir prob gerekir. Aktif prob, uçta bir yükselteç taşıdığı için giriş kapasitesi bir pikofarada kalır; yüz megahertzte reaktansı 1,6 kilohm olur ve devreye neredeyse dokunmaz. Diferansiyel prob, iki nokta arasındaki farkı ölçerken ortak moddaki gerilimi bastırır; 60 desibel ortak mod bastırma oranı, 10 voltluk ortak modun yalnızca 10 milivolt hataya dönüşmesi demektir. Akım probu ise telin çevresindeki manyetik alanı gerilime çevirir; transfer oranı genellikle litrede bir volt, yani amper başına bir volttur. İki amperlik bir akım iki volt okunur. Yüksek gerilimde izolasyon ve kategori sınıfı da en az doğruluk kadar önemlidir. Ortak mod gerilimi yüksek ortamlarda diferansiyel prob vazgeçilmezdir.

### 03.4 — Bağlantı Sanatı: Prob Etkisi

Doğru probu seçmek işin yarısıdır; diğer yarısı nasıl bağladığınızdır. On pikofaradlık bir yük, elli megahertzte 318 ohm reaktans demektir ve elli ohm bir hatta bağlandığında ölçümü ciddi biçimde yükler. Uzun toprak kablosu bir anten gibi davranır, yakındaki anahtarlama gürültüsünü toplar ve döngü alanı büyüdükçe hata artar. Bu yüzden prob ucunu yüke mümkün olduğunca kısa bir toprak yayı ya da yaylı uçla bağlayın; toprak kablosunu bükmeyin, sinyal ve toprağı birlikte sarın. Ölçmeden önce probun telafisini kalibrasyon çıkışında kontrol edin, bant genişliğini ve zayıflama oranını osiloskoba tanıtın. Unutmayın: en iyi osiloskop bile kötü bir probla yanlış gösterir. Kısa ve düzenli bağlantı, iyi bir probun sağladığı doğruluğu korur.

### Mini Test — Bölüm 03

**S1. Yüksek frekanslı devrelerde 1x yerine 10x prob tercih edilmesinin temel nedeni nedir?**

- A) 10x prob sinyalin genliğini büyütür ve daha yüksek ölçüm çözünürlüğü sağlar.
- B) 10x probun devreye eklediği kapasite (yaklaşık 12 pF) 1x proba (yaklaşık 100 pF) göre çok daha düşüktür; yükleme etkisi ve yüksek frekans hatası azalır.
- C) 10x prob yalnızca AC sinyalleri geçirir, DC bileşeni engeller.
- D) 10x prob toprak yayı endüktansını ortadan kaldırır.

*Doğru cevap: B — 10x prob 9 MΩ + 1 MΩ gerilim bölücü ile sinyali zayıflatır ama giriş kapasitesini yaklaşık 12 pF düzeyine indirir. 100 MHz’te 1x probun 100 pF’si ≈ 15,9 Ω, 10x probun 12 pF’si ≈ 133 Ω reaktans gösterir; bu nedenle yüksek frekansta 10x prob devreyi çok daha az bozar.*

**S2. Bir osiloskop ölçümünde dalga üzerinde 150 MHz civarında zil sesi (ringing) görülüyor; sinyal kaynağında böyle bir salınım yok. En olası neden ve çözüm hangisidir?**

- A) Probun 10x/1x anahtarı bozuktur; probu değiştirmek gerekir.
- B) Uzun toprak yayının endüktansı prob kapasitesiyle LC rezonansı oluşturuyordur; yaylı kısa toprak ucu kullanmak rezonansı yükseltir ve zili azaltır.
- C) Trigger seviyesi çok düşüktür; trigger kaynağını değiştirmek gerekir.
- D) Osiloskopun hafızası dolmuştur; kayıt uzunluğunu artırmak gerekir.

*Doğru cevap: B — 100 nH toprak yayı ve 12 pF prob kapasitesi ≈ 145 MHz’te rezonansa girer. Yaylı toprak ucu endüktansı 10 nH’ye indirip rezonansı ≈ 459 MHz’e taşır; böylece ölçülen bandın dışında kalan zil sesi kaybolur.*

---

## Bölüm 04 — Spektrum Analizörü

*Sinyalin frekans alanındaki haritası: RBW, DANL, ortalama ve faz gürültüsü.*

**Laboratuvar:** Spektrum Analizörü

### 04.1 — Frekans Alanına Bakmak

Osiloskop sinyali zamana karşı çizerken, spektrum analizörü genliği frekansa karşı çizer. Klasik bir süpürücü analizör, giriş sinyalini yerel osilatörle karıştırıp ara frekansta dar bir süzgeçten geçirir ve bu süzgeci merkez frekans etrafındaki bant genişliği boyunca tarar. Ekranda gördüğünüz her nokta, o frekanstaki gücün logaritmik ölçeğidir. Merkez frekans, bant genişliği, referans seviye ve çözünürlük bant genişliği okumanın anahtarıdır. Bir gigahertz merkezde on megahertzlik bir aralığa baktığınızda iki yakın tonu, gürültü tabanını ve harmonikleri aynı ekranda görebilirsiniz. Spektrum, osiloskobun göremediği frekans içeriğini ortaya serer. Osiloskop ile spektrum analizörü aynı sinyalin iki farklı yüzünü gösterir.

### 04.2 — RBW, VBW ve Tarama Süresi

İki yakın tonu ayırt edebilmek çözünürlük bant genişliğine, yani RBW’ye bağlıdır. RBW, ara frekans süzgecinin genişliğidir; birbirine 25 kilohertz uzaklıktaki iki ton, 10 kilohertzlik RBW ile ayrı iki tepe olarak görünürken 50 kilohertzlik RBW ile tek bir tepeye birleşir. RBW küçüldükçe gürültü tabanı düşer ama tarama süresi uzar. Tarama süresi yaklaşık olarak span bölü RBW karesi çarpı 2,5 gibi bir sabitle hesaplanır; bu sabitle on megahertzlik span ve 10 kilohertzlik RBW 0,25 saniyede taranırken 1 kilohertzlik RBW 25 saniye sürer. Video bant genişliği VBW ise ekrandaki gürültünün ne kadar dalgalanacağını belirler, frekans çözünürlüğünü değiştirmez. Ölçüm süresini kısaltmak için spanı daraltmak da etkili bir yoldur.

### 04.3 — DANL ve Gürültü Tabanı

Spektrum analizörünün en önemli sınırı kendi gürültüsüdür. Görüntülenen ortalama gürültü seviyesi, yani DANL, eksi 174 dBm bölü hertz termal gürültü yoğunluğuna gürültü figürü ve 10 log RBW eklenerek bulunur. Gürültü figürü 10 desibel olan bir analizörde 10 kilohertzlik RBW için taban eksi 124 dBm’dir; RBW 1 kilohertze inince taban 10 desibel daha aşağı, eksi 134 dBm’ye düşer. Giriş zayıflandırıcının her desibeli ekrandaki gürültüyü yukarı kaldırır. Ön yükselteç küçük sinyalleri gürültünün içinden çıkarır ama büyük sinyalde bozulmayı artırır. Bu nedenle zayıflandırıcı, ön yükselteç ve RBW dengesi doğru kurulmalıdır. Düşük gürültülü ön yükselteç, zayıf sinyallerin görünmesini sağlar.

### 04.4 — Ortalama ve Gürültüyü Evcilleştirmek

Gürültü rastgele olduğu için tek bir taramada tırtıklı bir iz görürsünüz. İz ortalaması, art arda gelen taramaların gücünü ortalayarak bu tırtıkları azaltır. Yüz taramalık ortalama, gürültü dalgalanmasının standart sapmasını karekök yüz, yani on kat düşürür; logaritmik görüntüde bu belirgin biçimde daha pürüzsüz bir çizgi demektir. Ancak dikkat: ortalama gürültü tabanının ortalama seviyesini aşağı çekmez; yalnızca görünen dalgalanmayı azaltır. Dedektör seçimi de sonucu değiştirir: örnekleme dedektörü anlık değeri alır, tepe dedektörü kısa süreli sivri tepeleri yakalar, RMS dedektörü gücü doğru ortalama için en uygun seçenektir. Ortalama süresini ölçümün ihtiyacına göre seçmek gerekir. Hızlı değişen sinyallerde ortalama süresini kısa tutmak gerekir.

### 04.5 — Harmonikler ve Faz Gürültüsü

Bir sinyal üretecinin veya yükseltecin kalitesi yalnızca taşıyıcı gücüyle ölçülmez. Taşıyıcı bir gigahertzte sıfır dBm ise ikinci harmonik iki gigahertzte eksi 40 dBm, yani eksi 40 dBc olabilir; üçüncü harmonik ise eksi 50 dBc’de kalır. Harmoniklerin taşıyıcıya göre toplam bozulması, yani THD, yaklaşık yüzde 1,05 eder. En büyük istenmeyen tepe ile taşıyıcı arasındaki fark spur-free dinamik aralığı verir; burada 40 desibel. Taşıyıcının iki yanında ise faz gürültüsü görülür: 10 kilohertz ofsette eksi 100 dBc bölü hertz gibi bir değer, osilatörün kısa vadeli kararlılığını ve komşu kanallara sızabilecek gürültüyü anlatır. Spektrumun etekleri, bir sistemin gerçek kalitesini ele verir. Faz gürültüsü eğrisi, osilatörün kalitesini frekans ofsetine göre anlatır.

### Mini Test — Bölüm 04

**S1. Gürültü figürü 10 dB olan bir spektrum analizöründe 1 kHz RBW ile görüntülenen ortalama gürültü tabanı (DANL) yaklaşık kaç dBm’dir?**

- A) −104 dBm
- B) −124 dBm
- C) −134 dBm
- D) −144 dBm

*Doğru cevap: C — DANL ≈ −174 dBm/Hz + NF + 10·log10(RBW). 1 kHz için 10·log10(1000) = 30 dB; −174 + 10 + 30 = −134 dBm. 10 kHz RBW’de ise 40 dB eklenir ve −124 dBm bulunur.*

**S2. 10 MHz spanı 1 kHz RBW ile taramak, 10 kHz RBW ile taramaya kıyasla tarama süresini kaç kat uzatır? (ST ≈ k·span/RBW²)**

- A) 10 kat
- B) 100 kat
- C) 2 kat
- D) 1000 kat

*Doğru cevap: B — Tarama süresi RBW’nin karesiyle ters orantılıdır. RBW 10 kHz’den 1 kHz’e, yani 1/10’una indiğinde süre 10² = 100 kat artar: 10 MHz span için 10 kHz RBW’de ≈ 0,25 s iken 1 kHz RBW’de ≈ 25 s olur.*

---

## Bölüm 05 — Ağ Analizörü (VNA)

*S-parametreleri, Smith diyagramı, SOLT kalibrasyonu, port uzatma ve de-embed.*

**Laboratuvar:** VNA Kalibrasyon & S11

### 05.1 — S-Parametreleri: İki Kapılı Dünya

Yüksek frekanslı bir devre parçasını gerilim ve akımla anlatmak zordur; bunun yerine gelen ve yansıyan dalgalarla anlatırız. Bir ağ analizörü, birinci kapıdan gelen a dalgasını gönderir ve her iki kapıdan çıkan yansıyan ve iletilen dalgaları ölçer. İkinci kapı uyumlu yüklüyken birinci kapıdan yansıyan dalganın gelen dalgaya oranı S on bir, ikinci kapıya iletilenin orana ise S yirmi bir denir. Örneğin büyüklüğü 0,2 olan S on bir, eksi 14 desibel yansıma ve 1,5 duran dalga oranı demektir; 0,95 büyüklüğündeki S yirmi bir ise yalnızca yarım desibel kayıp anlamına gelir. Pasif ve karşılıklı bir devrede S yirmi bir ile S on iki eşittir. Ölçümün temeli gelen, yansıyan ve iletilen dalgaların oranlarını bilmektir.

### 05.2 — Yansıma ve Smith Diyagramı

Yansıma katsayısı, yük empedansı eksi elli ohm bölü yük empedansı artı elli ohm ile hesaplanır ve karmaşık bir sayıdır. Yetmiş beş ohmluk bir yük için 0,2 çıkar; bu 1,5 duran dalga oranı ve yaklaşık 14 desibel geri dönüş kaybı demektir. Yüz artı elli jay ohm gibi karmaşık bir yükte ise katsayı 0,4 artı 0,2 jay olur; büyüklüğü 0,447, duran dalga oranı 2,62 ve geri dönüş kaybı 7 desibeldir. Smith diyagramı bütün bu karmaşık empedansları tek bir daire içinde gösterir: merkez elli ohmdur, dış çember ise tam yansımadır. Seri bobin, paralel kondansatör gibi elemanlar noktayı merkeze doğru taşır. Empedans eşleme, bu diyagram üzerinde bir yol bulma sanatıdır. Smith diyagramında her nokta bir empedansa, her çizgi ise bir elemana karşılık gelir.

### 05.3 — SOLT Kalibrasyonu

Bir ağ analizörünün ölçtüğü ham değerler doğrudan cihazın gerçek yansıması ve iletimi değildir; kablolar, konnektörler ve analizörün kendi yönlülük ve uyumsuzluk hataları sonuca karışır. SOLT kalibrasyonu bu hataları çözmek için dört standart kullanır: açık devre, kısa devre, elli ohm yük ve iletim hattı. Açık ve kısa devre mükemmel yansımayı, yük sıfır yansımayı, iletim ise birim iletimi temsil eder. Tek kapılı kalibrasyon üç hata terimini, iki kapılı kalibrasyon on iki terimli hata modelini belirler. Kalibrasyon öncesi yansıması 0,36 görünen yetmiş beş ohmluk bir yük, kalibrasyondan sonra gerçek değeri olan 0,20’ye ve 14 desibel geri dönüş kaybına oturur. Referans düzlemi artık konnektörün tam ucudur. Kalibrasyon standartlarının kalitesi, ölçümün tavan doğruluğunu belirler.

### 05.4 — Port Uzatma ve Referans Düzlemi

Kalibrasyonu konnektör ucunda yaptıysanız, ölçmek istediğiniz çip bir metre ötedeki kartın üzerinde olabilir. Aradaki kablo sinyale gecikme ve frekansla artan bir faz dönmesi ekler. Dielektrik hız faktörü 0,66 olan bir metrelik koaksiyel kabloda yayılma hızı saniyede 1,98 çarpı on üzeri sekiz metredir; bu da tek yönlü 5,05 nanosaniye, yansımada ise gidiş dönüş 10,1 nanosaniye demektir. Bir gigahertzte S on bir fazı 3600 dereceyi aşan bir dönmeyle eksi 36,4 dereceye kayar. Port uzatma özelliği, bu gecikmeyi hesaba katarak referans düzlemini yazılımla kablonun diğer ucuna taşır. Frekans arttıkça küçük bir kablo uzunluğu bile fazı tamamen değiştirebilir. Port uzatma, koaksiyel kablonun gecikmesini ve kaybını da düzeltebilir.

### 05.5 — Zaman Alanı ve De-embed

Frekans alanındaki S parametrelerini ters Fourier dönüşümüyle zaman alanına taşıdığınızda ağ analizörü bir yansıma ölçüm cihazına, yani TDR’ye dönüşür. Yansıma geliş zamanı, sinyalin kablodaki gidiş dönüş süresini verir. Hız faktörü 0,66 olan bir metrelik kabloda bu süre 10,1 nanosaniyedir; ekranda işaretçiyi bu noktaya koyduğunuzda 1,00 metre okunur. Konnektör ve kablo yansımaları, zaman kapısıyla ölçümden çıkarılabilir; böylece yalnızca test edilen parça görülür. De-embed ise fixture ve soket gibi ara yapıların S parametrelerini matematiksel olarak sonuçtan soyar. Böylece çipin gerçek performansı, test kartının etkisinden arındırılmış biçimde görünür. Zaman kapısı açıklığı, frekans çözünürlüğüne göre seçilir ve yansımaları ayırır.

### Mini Test — Bölüm 05

**S1. 50 Ω referans empedansta 100 + j50 Ω’luk bir yükün yansıma katsayısı ve geri dönüş kaybı hangisidir?**

- A) Γ = 0,20; RL ≈ 14,0 dB
- B) Γ = 0,447; RL ≈ 7,0 dB
- C) Γ = 0,50; RL ≈ 6,0 dB
- D) Γ = 0,333; RL ≈ 9,5 dB

*Doğru cevap: B — Γ = (ZL − Z0)/(ZL + Z0) = (50 + j50)/(150 + j50) = 0,4 + j0,2. Büyüklük |Γ| = √(0,16 + 0,04) = 0,4472. RL = −20·log10(0,4472) ≈ 6,99 dB; VSWR = (1 + 0,4472)/(1 − 0,4472) ≈ 2,62.*

**S2. Hız faktörü 0,66 olan 1 m uzunluğunda bir koaksiyel kablo, VNA kalibrasyon düzlemine bağlandığında yansıma (gidiş-dönüş) gecikmesi yaklaşık ne kadardır?**

- A) 5,05 ns
- B) 10,1 ns
- C) 3,33 ns
- D) 20,2 ns

*Doğru cevap: B — v = 0,66·c ≈ 1,98×10⁸ m/s. Tek yönlü gecikme τ = 1 m / v ≈ 5,05 ns; yansıma iki yönlü yolu kat ettiği için gidiş-dönüş 2τ ≈ 10,1 ns olur. TDR işaretçisi bu süreyi 1,00 m olarak gösterir.*

---

## Bölüm 06 — Güç ve Enerji Ölçümü

*Gerilim ve akımdan gerçek güce: sensörler, faz, izolasyon ve verim.*

### 06.1 — Güç Sensörleri: Termal ve Diyot

Yüksek frekansta gücü ölçmek, gerilim ve akımı ayrı ayrı ölçüp çarpmaktan çok daha zordur; çünkü dalga boyu kısaldıkça problar devreyi bozar. Bu yüzden RF güç sensörleri gücü doğrudan absorbe ederek ölçer. Termal sensörler, dirençteki sıcaklık değişimini veya termokupul gerilimini kullanır ve gerçek etkin güce çok geniş bir aralıkta duyarlıdır. Diyot dedektörler ise küçük sinyallerde daha hassastır ama doğrusal çalışma aralıkları sınırlıdır. Ölçümler genellikle dBm ile okunur: sıfır dBm bir miliwatt, artı 30 dBm bir watt, artı 23 dBm yaklaşık 200 miliwatt, eksi 10 dBm ise 100 mikrowatt demektir. Sensörün kalibrasyon faktörü ve video bant genişliği, doğru sonuç için mutlaka hesaba katılmalıdır. Ölçüm öncesi sensörün sıfırlaması ve kalibrasyon faktörü kontrol edilmelidir.

### 06.2 — Wattmetre, Faz ve Güç Faktörü

Alternatif akımda gerilim ile akım aynı fazda değilse görünen gücün bir kısmı iş yapmadan ileri geri salınır. Etkin gerilim 230 volt, etkin akım 5 amper olan bir yükün görünen gücü 1150 voltamperdir. Güç faktörü 0,8 ise faz açısı yaklaşık 36,9 derece, gerçek güç 920 watt, reaktif güç ise 690 var olur. Wattmetre gerçek gücü, yani gerilim ile akımın çarpımının zaman ortalamasını ölçer. Güç faktörü, gerçek gücün görünen güce oranıdır ve yükün ne kadar verimli akım çektiğini gösterir. Kırpılmış ya da harmonikli akımlarda ortalama basitçe çarpma ile bulunmaz; gerçek etkin değer ölçen bir cihaz ve doğru bant genişliği gerekir. Reaktif güç, endüktif ya da kapasitif yüklerde enerjinin salınan kısmıdır.

### 06.3 — Akım Probu, Şönt ve İzolasyon

Akımı ölçmenin en basit yolu, bilinen küçük bir direncin üzerine düşen gerilimi okumaktır. On miliohmluk bir şönt direncinden 10 amper geçtiğinde 100 milivolt düşer; dirençte harcanan güç ise 1 watt olur. Bu yüzden şönt direnci küçük olmalı ama bağlantı telleri de ölçümü bozmamalıdır; dört telli Kelvin bağlantısı bu hatayı önler. Pensli bir akım probu ise teli kesmeden manyetik alanı ölçer; 100 milivolt bölü amperlik bir prob 10 amperde 1 volt verir. Osiloskop ve güç analizörü şebeke gerilimine bağlandığında izolasyon ve CAT sınıfı hayat kurtarır. Toprak referanslı bir osiloskopla yüzen bir devreyi ölçmek kısa devreye yol açabilir. Şönt direncinin sıcaklık katsayısı da yüksek doğruluklu ölçümde hesaba katılır.

### 06.4 — Enerji, Verim ve Bekleme Gücü

Güç anlık bir büyüklüktür; enerji ise gücün zaman boyunca integralidir. Bir cihaz bir saat boyunca bir kilowatt çekerse bir kilovatsaat enerji harcar; bu da 3,6 megajoule demektir. Verim, çıkış gücünün giriş gücüne oranıdır. Girişten 120 watt alan bir güç kaynağı çıkışa 108 watt veriyorsa verimi yüzde 90, kaybı 12 watt olur. Bu kayıp ısıya dönüşür ve soğutma tasarımını belirler. Bekleme gücü küçük görünse de sürekli çalıştığı için yıllık tüketimi şaşırtıcıdır: yarım watt bekleme gücü, yılda 8760 saatle çarpıldığında 4,38 kilovatsaat eder. Enerji ölçümünde gerilim kanalı ile akım kanalının aynı anda ve doğru fazda örneklenmesi gerekir. Enerji verimliliği ölçümleri, bekleme ve yüksüz kayıpları da kapsamalıdır.

### Mini Test — Bölüm 06

**S1. 230 V etkin gerilim, 5 A etkin akım ve 0,8 güç faktörü ile çalışan bir yük için gerçek güç ve reaktif güç sırasıyla nedir?**

- A) P = 1150 W, Q = 690 var
- B) P = 920 W, Q = 690 var
- C) P = 920 W, Q = 1150 var
- D) P = 690 W, Q = 920 var

*Doğru cevap: B — Görünen güç S = V·I = 230 × 5 = 1150 VA. P = S·PF = 1150 × 0,8 = 920 W. Q = S·sin φ = √(S² − P²) = √(1150² − 920²) = 690 var. (sin φ = 0,6).*

**S2. 0,01 Ω’luk bir şönt direncinden 10 A akım geçtiğinde üzerinde düşen gerilim ve harcanan güç nedir?**

- A) 10 mV, 0,1 W
- B) 100 mV, 1 W
- C) 1 V, 10 W
- D) 100 mV, 10 W

*Doğru cevap: B — V = I·R = 10 × 0,01 = 0,1 V = 100 mV. P = I²·R = 100 × 0,01 = 1 W. Bu nedenle akım şöntleri düşük dirençli ve yeterli güç kapasiteli seçilir; Kelvin bağlantısı gerilim düşümünü doğru okumayı sağlar.*

---

## Bölüm 07 — Dijital Sinyaller ve Sinyal Bütünlüğü

*Göz diyagramı, jitter, kenar hızı, crosstalk ve prob etkisiyle yüksek hızlı dijital ölçüm.*

**Laboratuvar:** Göz Diyagramı & Jitter

### 07.1 — Dijital Sinyalin Anatomisi

Dijital sinyal aslında iki seviye arasında sonlu hızda geçen analog bir dalgadır. Saniyede bir gigabitlik bir veri akışında her bit 1 nanosaniyelik bir birim aralığı kaplar. Yükselme ve düşme süreleri, mantıksal eşik seviyeleri, aşma ve zil sesi bu aralığın içinde kaybolmamalıdır. Rastgele bit dizileriyle üretilen bir sinyal, osiloskop ekranında sonsuz sayıda farklı darbe gösterir; bu yüzden ölçüm için tekrarlayan bir desen ya da uzun bir kayıt kullanılır. Lojik analizör hangi bitlerin geldiğini söyler ama kenar şeklini, yükselme süresini ve gürültü payını göstermez. Sinyal bütünlüğü, tam da bu analog ayrıntıların dijital kararları nasıl etkilediğini inceler. Yükselme süresi ve aşma miktarı, sürücü gücü ile hat empedansından etkilenir.

### 07.2 — Göz Diyagramı ve Maske

Bir dijital veri akışını bit periyoduna göre üst üste bindirdiğinizde ortaya göz diyagramı çıkar. Her bit geçişi gözün köşelerini çizerken, gözün ortasındaki açıklık karar vermek için kalan payı gösterir. Bir gigabitlik bağlantıda birim aralığı 1 nanosaniyedir; ekranda 850 pikosaniyelik göz genişliği ve 600 milivoltluk göz yüksekliği görüyorsanız, karar devresi küçük gürültülere karşı hâlâ güvenlidir. Maske testi, gözün belirli bir yasak bölgeye girip girmediğini denetler. Gürültü artınca göz yukarıdan ve aşağıdan kapanır; zamanlama belirsizliği artınca yatayda daralır. Kalite faktörü, iki seviyenin ortalamaları farkını standart sapmaları toplamına böler; bu örnekte 10 çıkar ve hata olasılığının ne kadar küçük olduğunu anlatır. Maske testi, gözün yasak bölgeye girip girmediğini otomatik olarak denetler.

### 07.3 — Jitter: Zamanlama Gürültüsü

Jitter, bir dijital kenarın ideal zamanından ne kadar saptığıdır. Rastgele jitter termal gürültüden doğar ve Gauss dağılımı izler; belirlenimli jitter ise desen etkileşimi ya da güç kaynağı gürültüsü gibi tekrarlanabilir nedenlerden gelir. Bir gigabitlik bağlantıda birim aralığı 1000 pikosaniyedir; 20 pikosaniye etkin değerinde rastgele jitter, hata olasılığı saniyede bir trilyonda bir hedeflendiğinde yaklaşık artı eksi 140 pikosaniye, yani toplamda 280 pikosaniyelik bir zamanlama payı ister. Bu hesap, Gauss dağılımında 7 sigma değerine karşılık gelir. Ber eğrisi, yani bit hata oranı eğrisi ile göz diyagramının zaman ekseni boyunca kalan açıklığı, kullanılabilir zamanlama payını gösterir. Jitter ölçerken osiloskobun kendi zaman tabanının jitter’ı da bütçeye eklenir; bu katkı unutulmamalıdır. Belirlenimli jitter desen bağımlıdır ve tekrarlayan dalga biçimlerinde kendini gösterir.

### 07.4 — Kenar Hızı, Bant Genişliği ve Prob

Yüz pikosaniyelik bir kenarı ölçmek için osiloskopun kendi yükselme süresi yeterince kısa olmalıdır. 0,35 bölü yükselme süresi kuralıyla sinyalin bant genişliği 3,5 gigahertz çıkar. Osiloskop bu kadar geniş bantlı olmazsa ölçülen kenar yuvarlanır ve daha yavaş görünür; hata payını yüzde beşin altında tutmak için osiloskobun kenar süresi sinyalinkinin yaklaşık üçte biri, yani bant genişliği üç katı kadar olmalıdır. Probun kapasitesi ise ayrı bir tuzaktır: on pikofaradlık prob kapasitesi elli ohm kaynak direnciyle 500 pikosaniyelik bir zaman sabiti yapar ve 1,1 nanosaniyelik yükselme süresi ekler. Yüz pikosaniyelik kenar böylece tamamen kaybolur. Bu yüzden yüksek hızlı dijital ölçümde düşük kapasiteli aktif prob ya da uygun bir zayıflatıcı kullanılır. Bu nedenle yüksek hızlı ölçümde prob ve osiloskop birlikte değerlendirilir.

### 07.5 — Crosstalk, Yansıma ve Sonlandırma

Yan yana koşan iletkenler birbirlerine manyetik ve kapasitif kuplajla enerji aktarır. Saldırgan hattaki 3,3 voltluk bir basamak, yüzde 7,6 kuplajla kurban hatta 250 milivoltluk bir sivri tepe bindirebilir; bu da mantıksal eşik payını yer. Yansımalar ise hattın sonu uyumsuzsa sinyali bastırır ya da bozar. Kaynak ucu sonlandırması, sürücünün çıkış direnciyle seri bir direnç ekleyerek toplamı elli ohma tamamlar; on ohm çıkış direncine 40 ohm seri direnç, yansıma katsayısını sıfıra indirir. Seri sonlandırma yalnızca noktadan noktaya hatlarda iyi çalışır ve yüksek empedanslı alıcının girişine güvenmek zorundadır. Ölçüm yaparken probun eklediği kapasite ve toprak döngüsü, gördüğünüz zil sesinin bir kısmını kendisi üretebilir; bu yüzden sinyal bütünlüğü ölçümünde bağlantı düzeni en az cihaz kadar önemlidir. Toprak döngüsünü küçültmek, ölçülen zil sesinin bir kısmını da ortadan kaldırır.

### Mini Test — Bölüm 07

**S1. 1 Gbit/s NRZ bir bağlantıda birim aralığı (UI) ve 100 ps yükselme süreli bir kenar için sinyalin yaklaşık bant genişliği nedir? (tr ≈ 0,35 / BW)**

- A) UI = 100 ps; BW ≈ 350 MHz
- B) UI = 1 ns; BW ≈ 3,5 GHz
- C) UI = 1 ns; BW ≈ 350 MHz
- D) UI = 10 ns; BW ≈ 35 MHz

*Doğru cevap: B — 1 Gbit/s = 10⁹ bit/s olduğundan UI = 1/10⁹ = 1 ns. tr = 100 ps için BW ≈ 0,35 / 100 ps = 3,5×10⁹ Hz = 3,5 GHz. Osiloskop ve prob bu bant genişliğini desteklemezse kenar yuvarlak ölçülür.*

**S2. 50 Ω kaynak direnciyle kullanılan 10 pF’lik bir prob kapasitesi, RC zaman sabiti ve %10–90 yükselme süresi olarak yaklaşık ne ekler? (tr ≈ 2,2·RC)**

- A) τ = 50 ps, tr ≈ 110 ps
- B) τ = 500 ps, tr ≈ 1,1 ns
- C) τ = 5 ns, tr ≈ 11 ns
- D) τ = 500 ps, tr ≈ 100 ps

*Doğru cevap: B — τ = R·C = 50 Ω × 10 pF = 500 ps. %10–90 yükselme süresi ≈ 2,2·τ ≈ 1,1 ns olur. Bu, 100 ps’lik bir kenarı tamamen maskeler; bu yüzden yüksek hızlı ölçümde 1 pF altı aktif problar tercih edilir.*

---

## Bölüm 08 — Frekans, Zaman ve Sayaçlar

*Saniyede kaç dalga, nanosaniyede kaç ppm? Sayaçlar, saatler, Allan varyansı ve PLL.*

### 08.1 — Frekans Sayacı ve Kapı Süresi

Frekans sayacı, belirli bir kapı süresi boyunca giriş sinyalinin kaç kenar geçtiğini sayar ve bu sayıyı kapı süresine böler. Bu yöntemin doğal bir belirsizliği vardır: sayılan kenar sayısı tam olarak bir eksik ya da bir fazla olabilir. Dolayısıyla bağıl hata yaklaşık olarak bir bölü frekans çarpı kapı süresidir. On megahertzlik bir sinyali bir saniyelik kapıyla sayarsanız hata en fazla on milyonda bir, yani 0,1 ppm olur. Kapı süresini 10 milisaniyeye indirirseniz hata 10 ppm’e çıkar. Karşılıklı sayıcılar ise giriş sinyalinin periyodu boyunca çok daha hızlı bir referans saatini sayarak düşük frekanslarda da yüksek çözünürlük elde eder. Yüksek kararlılık için sıcaklık kontrollü osilatör ya da GPS disiplinli referans kullanılır. Kapı süresi uzadıkça ölçüm süresi artar ama çözünürlük iyileşir.

### 08.2 — Saat Kararlılığı ve Allan Varyansı

Bir saatin doğruluğu ile kararlılığı farklı şeylerdir. Doğruluk ortalama frekansın nominal değere yakınlığıdır; kararlılık ise frekansın zaman içinde ne kadar az dalgalandığıdır. Standart sapma, frekans kayması yavaşça değiştiğinde yanıltıcı olur; bu yüzden metrolojide Allan varyansı kullanılır. Allan sapması, belirli bir ortalama süresi tau için ardışık frekans ortalamaları arasındaki farkın istatistiğini ölçer. Beyaz frekans gürültüsünde eğri eksi yarım eğimle iner; osilatörün iyi bir noktası bir saniyede on üzeri eksi on bir olabilir. Yüz saniyede bu değer yaklaşık on kat iyileşir. Daha uzun sürelerde sıcaklık ve yaşlanma etkileri eğriyi düzleştirir ya da yükseltir. GPS disiplinli osilatörler uzun süreli kararlılığı uydu referansından alır. Allan sapması, osilatörün farklı ortalama sürelerinde nasıl davrandığını gösteren bir eğridir.

### 08.3 — PLL ve Frekans Sentezi

Faz kilitli döngü, bir osilatörün çıkış frekansını ve fazını bir referansa kilitleyen geri besleme sistemidir. Faz dedektörü referans ile bölünmüş çıkış arasındaki faz farkını ölçer, döngü süzgeci bu hatayı gerilime çevirir ve gerilim kontrollü osilatörün frekansını ayarlar. Geri besleme bölücüsü N ise kilitli durumda çıkış frekansı referans frekansının N katıdır. On megahertzlik bir referansı 2400’e bölerek sentezleyen bir döngü 24 gigahertz üretir. Bu çarpma, referansın faz gürültüsünü bant içinde 20 log N, yani yaklaşık 67,6 desibel kötüleştirir. Döngü bant genişliği 100 kilohertz ise referans gürültüsü bu bant içinde baskındır; bant dışında ise VCO’nun kendi gürültüsü görünür. Döngü kilitleme süresi ve kararlılığı, süzgecin bant genişliğiyle belirlenir.

### Mini Test — Bölüm 08

**S1. 10 MHz’lik bir sinyal, 10 ms kapı süresiyle basit bir frekans sayacıyla ölçülürse ±1 sayım belirsizliğinden kaynaklanan bağıl hata en fazla ne olur?**

- A) ±0,1 ppm
- B) ±1 ppm
- C) ±10 ppm
- D) ±100 ppm

*Doğru cevap: C — Bağıl hata ≈ 1 / (f × T) = 1 / (10×10⁶ × 0,01) = 1 / 10⁵ = 10⁻⁵ = 10 ppm. Kapı süresi 1 s olsaydı hata 10 kat azalarak 0,1 ppm olurdu.*

**S2. 10 MHz referanslı bir PLL’de geri besleme bölücüsü N = 2400 ise çıkış frekansı ve referans faz gürültüsündeki kötüleşme (20·log10 N) yaklaşık nedir?**

- A) 24 GHz; ≈ 67,6 dB
- B) 2,4 GHz; ≈ 67,6 dB
- C) 24 GHz; ≈ 33,8 dB
- D) 240 MHz; ≈ 47,6 dB

*Doğru cevap: A — f_out = N·f_ref = 2400 × 10 MHz = 24 GHz. 20·log10(2400) = 20 × 3,380 ≈ 67,6 dB. Bu nedenle yüksek frekanslı sentezleyicilerde düşük faz gürültülü referans ve dar döngü bant genişliği seçilir.*

---

## Bölüm 09 — EMC Ön Ölçüm ve Saha Testi

*İletilen ve yayılan emisyonlar, LISN, anten faktörü, saha ölçümü ve ön uygunluk.*

### 09.1 — EMC ve LISN

Elektromanyetik uyumluluk, bir cihazın hem kendi gürültüsünü sınırlı tutması hem de başkalarının gürültüsüne dayanması demektir. İletilen emisyonlar, tipik olarak 150 kilohertz ile 30 megahertz arasında şebeke kabloları üzerinden ölçülür. Bunun için hattan gelen gürültüyü 50 ohm’luk alıcıya aktaran ve cihazı şebekeden ayırıp empedansını standartlaştıran bir LISN kullanılır. CISPR 32 sınıf B sınırları, 0,15 ile 0,5 megahertz arasında 66 desibel mikrovlttan 56 desibel mikrovolta doğrusal olarak iner; 0,5 ile 5 megahertz arasında 56, 5 ile 30 megahertz arasında 60 desibel mikrovolttur. 56 desibel mikrovolt, 50 ohm üzerinde yaklaşık 0,63 milivolt ve eksi 51 dBm demektir. LISN’in 50 ohm ve 50 mikrohenrylik elemanları bu ölçümü tekrarlanabilir kılar.

### 09.2 — Antenler, Alan ve Yayılan Emisyon

Yayılan emisyonlar, 30 megahertz ile 1 gigahertz arasında antenlerle havadaki elektrik alanını ölçerek değerlendirilir. Geniş bantlı çift konili, log periyodik ve boynuz antenler bu aralığı parçalara böler. Bir vericinin uzak alandaki elektrik alanı, karekök içinde 30 çarpı güç çarpı kazanç bölü mesafe ile hesaplanır. Örneğin 10 miliwattlık bir kaynak üç metrede metre başına 0,183 volt, yani 105 desibel mikrovlt bölü metre alan üretir; on metrede bu değer 10,5 desibel daha düşük olur. CISPR 32 sınıf B yayılan sınırları on metrede 30 ile 230 megahertz arasında 30, 230 megahertz ile 1 gigahertz arasında 37 desibel mikrovlt bölü metredir. Üç metre ölçümünde bu sınırlara yaklaşık 10,5 desibel eklenir. Anten faktörü ve kablo kaybı, alıcı gerilimini alan şiddetine çevirir.

### 09.3 — Alan Probu ve Ön Uygunluk

Ürün geliştirirken pahalı akredite testi beklemeden önce ön uygunluk ölçümü yapmak zaman ve para kazandırır. Bir spektrum analizörüne bağlanan yakın alan probları, baskı devre üzerindeki yüksek frekanslı akım ve gerilimlerin nerede yoğunlaştığını haritalar. Uzak alan ölçümünde ise alıcının okuduğu gerilime anten faktörü ve kablo kaybı eklenerek alan şiddeti bulunur. Örneğin alıcı 20 desibel mikrovolt okurken anten faktörü 15 desibel bölü metre ve kablo kaybı 2 desibel ise elektrik alanı 37 desibel mikrovlt bölü metredir. Sınır 40,5 desibel ise ölçülen marj yalnızca 3,5 desibeldir; pratikte en az 6 desibel marj hedeflediğimizden bu sonuç yetersiz kalır. Ön uygunluk, sorunu akredite laboratuvara gitmeden önce yakalamanızı sağlar. Ön uygunluk ölçümleri akredite testin yerine geçmez ama riski büyük ölçüde azaltır.

### 09.4 — Saha Testi ve Ölçüm Belirsizliği

Saha testleri, ürünü gerçek ortamında ya da kurulum alanında değerlendirir. Alan şiddeti ölçerleri, geniş bantlı ve izotropik olacak şekilde farklı yönlerden gelen alanları toplar. Bir alanın teslim seviyesini belirlerken tek bir nokta yeterli değildir; çevrede birkaç noktada ölçüm alınıp ortalaması ve etkin değeri hesaplanır. Örneğin beş noktada 2,1, 2,4, 2,0, 2,6 ve 2,4 volt bölü metre okunursa ortalama 2,3, etkin değer ise 2,31 volt bölü metredir. Ölçüm sonucu tek başına bir sayı değildir; prob kalibrasyonu, alıcı belirsizliği ve konumlandırma hataları genişletilmiş belirsizlikle birleşir. Karar verirken belirsizlik kadar koruma bandı da hesaba katılmalıdır. Ölçüm belirsizliği, alan şiddeti limitleriyle karşılaştırılırken koruma bandı bırakır.

### Mini Test — Bölüm 09

**S1. CISPR 32 Sınıf B iletken emisyon sınırı 0,5–5 MHz arasında 56 dBµV’tur. Bu gerilim 50 Ω üzerinde yaklaşık kaç dBm güce karşılık gelir?**

- A) −71 dBm
- B) −51 dBm
- C) −31 dBm
- D) −11 dBm

*Doğru cevap: B — 56 dBµV = 10^(56/20) µV ≈ 631 µV = 0,631 mV. 50 Ω üzerinde P = V²/R = (0,631×10⁻³)²/50 ≈ 7,96×10⁻⁹ W. 10·log10(7,96×10⁻⁹) ≈ −51,0 dBm.*

**S2. Alıcı 20 dBµV okuyor; anten faktörü 15 dB/m, kablo kaybı 2 dB ise elektrik alan şiddeti ve 40,5 dBµV/m sınıra kalan marj nedir?**

- A) 37 dBµV/m; 3,5 dB marj
- B) 33 dBµV/m; 7,5 dB marj
- C) 37 dBµV/m; 6 dB marj
- D) 42 dBµV/m; sınır aşıldı

*Doğru cevap: A — E = V + AF + CL = 20 + 15 + 2 = 37 dBµV/m. Marj = 40,5 − 37 = 3,5 dB. 6 dB ön uygunluk marjı hedefleniyorsa emisyonun en az 2,5 dB daha düşürülmesi gerekir.*

---

## Bölüm 10 — Kalibrasyon, İzlenebilirlik, Belirsizlik

*ISO/IEC 17025, GUM belirsizlik bütçesi, hata bütçesi ve karar kuralı.*

**Laboratuvar:** Belirsizlik Bütçesi Kurucu

### 10.1 — İzlenebilirlik Zinciri

Bir kalibrasyon sertifikasındaki sonuç, tek başına bir sayı değil, kesintisiz bir karşılaştırma zincirinin halkasıdır. En altta çalışma standardı, onun üstünde akredite bir kalibrasyon laboratuvarının referansları, en üstte ise ulusal metroloji enstitüleri ve temel birimlerin tanımı bulunur. Bu zincire izlenebilirlik denir. ISO/IEC 17025:2017 standardı, kalibrasyon ve test laboratuvarlarının yeterliliğini, tarafsızlığını ve sonuçların belirsizlikle raporlanmasını düzenler. Kalibrasyon bir karşılaştırmadır; cihazın ayarlanması ise ayrı bir işlemdir ve her zaman yapılması gerekmez. Sertifikada ölçüm sonucu, düzeltme, genişletilmiş belirsizlik ve kapsam parametresi birlikte bulunur. İzlenebilirlik belgelenmezse ölçümünüzün gerçekliği kanıtlanamaz. Akreditasyon, laboratuvarın teknik yeterliliğini bağımsız bir kuruluşla belgelendirir.

### 10.2 — Belirsizlik Bütçesi: GUM

Ölçüm belirsizliği, ölçülen büyüklüğe makul olarak atfedilebilecek değerlerin dağılımını tanımlar. GUM yaklaşımında belirsizlik kaynakları iki türe ayrılır: tekrarlı ölçümlerin istatistiğinden çıkan A tipi ve sertifika, çözünürlük, doğrusallık gibi bilgilerden çıkan B tipi katkılar. Dikdörtgen dağılım varsayan bir yarım genişlik a, standart belirsizliğe kök üçe bölünerek; üçgen dağılım ise kök altıya bölünerek aktarılır. Her katkı, duyarlılık katsayısıyla ölçülen büyüklüğe taşınır ve karesel toplamla birleşik standart belirsizlik elde edilir. Genişletilmiş belirsizlik, kapsama katsayısı k ile çarpılarak bulunur; k eşittir iki, yaklaşık yüzde 95 güven düzeyi anlamına gelir. Bütçe, hangi hatanın baskın olduğunu görmenizi ve ölçümü iyileştirmenizi sağlar. Bütçedeki en büyük katkıyı bulmak, ölçümü iyileştirmenin en kısa yoludur.

### 10.3 — Hata Bütçesi: Çözümlü Örnek

Altı buçuk haneli bir dijital multimetreyle on voltluk bir gerilimi ölçtüğümüzü düşünelim. Bir yıllık doğruluk belirtimi, okumanın yüzde 0,0035’i artı aralığın yüzde 0,0005’idir. On voltta bu, 0,35 milivolt artı 0,05 milivolt, yani toplam 0,40 milivolt yarım genişlik demektir. Dikdörtgen dağılım varsayarsak standart belirsizlik 0,40 bölü kök üç, yani 0,231 milivolt olur. Kalibrasyon sertifikasındaki genişletilmiş belirsizlik 0,05 milivolt ve k eşittir iki ise standart katkı 0,025 milivolt olur. Karesel toplamla birleşik belirsizlik 0,232 milivolt, genişletilmiş belirsizlik ise 0,46 milivolt çıkar. Sonuç on volt artı eksi 0,46 milivolt olarak raporlanır. Sıcaklık katsayısı ve yaşlanma da eklenirse belirsizlik daha da büyür.

### 10.4 — Kalibrasyon Aralığı ve Karar Kuralı

Bir ölçümün uygun olup olmadığına karar verirken yalnızca hataya bakmak yetmez; belirsizliği de hesaba katmak gerekir. Tolerans artı eksi 1 milivolt olan bir testte ölçülen hata 0,6 milivolt ve genişletilmiş belirsizlik 0,46 milivolt ise basit kabul kuralıyla hata toleransın içinde görünür. Ancak koruma bantlı kabul kuralında hata artı belirsizlik, yani 1,06 milivolt toleransı aştığı için uygunluk iddia edilemez. ILAC G8 bu iki yaklaşımı ve karar kuralının raporda açıkça belirtilmesi gerektiğini anlatır. Kalibrasyon aralığı da rastgele seçilmez: ay başına 0,1 milivolt kayma gösteren bir cihaz 1 milivoltluk toleransı yaklaşık on ayda doldurur. Geçmiş veriler, drift ve kullanım yoğunluğu aralığı belirler. Uygunluk beyanı, ölçüm sonucu ve belirsizlik birlikte değerlendirilerek yapılır.

### Mini Test — Bölüm 10

**S1. Yarım genişliği 0,40 mV olan dikdörtgen dağılımlı bir katkının standart belirsizliği ve k=2 için genişletilmiş katkısı yaklaşık nedir?**

- A) 0,231 mV ve 0,462 mV
- B) 0,400 mV ve 0,800 mV
- C) 0,163 mV ve 0,326 mV
- D) 0,283 mV ve 0,566 mV

*Doğru cevap: A — Dikdörtgen dağılımda u = a/√3 = 0,40/1,732 ≈ 0,231 mV. Genişletilmiş belirsizlik U = k·u = 2 × 0,231 ≈ 0,462 mV. Bu katkı tek başına bütçenin tamamı değildir; diğer katkılarla karesel toplanır.*

**S2. Tolerans ±1,0 mV, ölçülen hata +0,6 mV ve U = 0,46 mV (k=2) iken ILAC G8 koruma bantlı (guard band) ikili kabul kuralına göre hangisi söylenir?**

- A) Hata toleransın içinde olduğundan kesin uygundur.
- B) |hata| + U = 1,06 mV > 1,0 mV olduğundan uygunluk iddia edilemez (belirsiz sonuç).
- C) Belirsizlik ihmal edilebilir; karar yalnızca hataya bakılarak verilir.
- D) Cihaz kesinlikle uygunsuzdur ve hurdaya ayrılmalıdır.

*Doğru cevap: B — Koruma bantlı kabulde kabul bölgesi T − U = 1,0 − 0,46 = 0,54 mV’tur. Ölçülen 0,6 mV bunu aştığı için uygunluk iddia edilemez; sonuç belirsiz bölgededir. Basit kabul kuralında (belirsizlik dikkate alınmadan) ise 0,6 < 1,0 olduğundan uygun görünürdü; bu yüzden karar kuralı raporda açıkça yazılmalıdır.*

---

## Bölüm 11 — Otomasyon: SCPI, PyVISA ve Test Dizileri

*Enstrümanın dilini öğrenmek: SCPI komutları, VISA bağlantıları ve otomatik test dizileri.*

**Laboratuvar:** SCPI Komut Konsolu

### 11.1 — SCPI: Enstrümanın Dili

Bir enstrümanı bilgisayardan sürmek için ortak bir dile ihtiyaç vardır. SCPI, yani Programlanabilir Enstrümanlar için Standart Komutlar, bu dili tanımlar. Komutlar bir ağaç yapısı izler: örneğin ölçüm düğümünün altında gerilim ve doğru akım düğümleri bulunur. Yıldızla başlayan ortak komutlar cihaz kimliğini sorar, cihazı sıfırlar ya da işlem bitimini bildirir. Soru işaretiyle biten bir komut yanıt bekler; örneğin kimlik sorusuna üretici, model, seri numarası ve yazılım sürümü döner. SCPI komutları büyük ölçüde büyük küçük harfe duyarsızdır; köşeli parantezler isteğe bağlı düğümleri gösterir. Kuyruk okunduğunda hata olup olmadığı da görülür. İyi bir test yazılımı önce kimliği sorar, sonra cihazı bilinen bir duruma getirir. Yıldızla başlayan komutlar cihazdan bağımsızdır ve her enstrümanda bulunur.

### 11.2 — VISA, PyVISA ve Bağlantılar

SCPI komutları enstrümanın dilini tanımlar; ama bu komutların bilgisayardan cihaza nasıl ulaşacağı da ayrı bir katmandır. VISA, GPIB, USB test ve ölçüm sınıfı, Ethernet ve seri gibi farklı fiziksel bağlantıları tek bir programlama arayüzünde birleştirir. Her cihaza bir kaynak adıyla ulaşılır: GPIB kartı ve cihaz adresi, USB üretici ve seri numarası ya da ağ üzerinde IP adresi ve soket portu. Python dünyasında PyVISA bu kaynakları açar, zaman aşımı koyar ve komut gönderip yanıt okumayı kolaylaştırır. Ağ üzerinden standart bir soket bağlantısı 5025 portunu kullanır. Bağlantı kurulurken zaman aşımı, okuma sonlandırma karakteri ve hata denetimi baştan ayarlanmalıdır; aksi hâlde bir test gece yarısı sessizce takılabilir. Kaynak adı yanlışsa ya da cihaz kapalıysa zaman aşımı hatası alınır.

### 11.3 — Test Dizisi ve Akış Kontrolü

Otomatik bir test, tek bir komut değil, sıralı bir durum makinesidir. Önce cihaz sıfırlanır ve gerekli ölçüm fonksiyonları yapılandırılır; ardından tetikleme kaynağı veri yolu olarak seçilir, cihaz tetiklemeye hazırlanır ve yazılımdan gelen tetik komutuyla ölçüm başlatılır. İşlem bitimini beklemek için işlem tamamlandı sorgusu kullanılır; yanıt bir geldiğinde sonuç okunur. Okunan değer tolerans sınırlarıyla karşılaştırılır, geçti ya da kaldı olarak kaydedilir ve sıradaki noktaya geçilir. Her adımda hata kuyruğu denetlenir; beklenmeyen bir yanıt akışı durdurur. Bin cihazlık bir parti, cihaz başına 350 milisaniye çevrim süresiyle yaklaşık altı dakikada tamamlanır. İyi kurgulanmış bir test dizisi, tekrarlanabilir ve kendini belgeleyen bir süreçtir. Test dizisi, her adımın sonucunu ve süresini kayıt altına almalıdır.

### 11.4 — Kayıt, Rapor ve Tekrarlanabilirlik

Ölçülen her değer, zaman damgası ve cihaz kimliğiyle birlikte kaydedilmelidir; kayıt tutulmayan ölçüm tekrarlanamaz. Otomatik test dizileri sonuçları genellikle virgülle ayrılmış metin dosyalarına ya da bir veri tabanına yazar ve parti sonunda özet bir rapor üretir. Süreç yeterliliğini anlamak için ölçüm dağılımına bakılır: alt ve üst tolerans sınırları ile ortalama ve standart sapma karşılaştırılır. Örneğin beş voltluk bir çıkışın toleransı artı eksi 50 milivolt, standart sapması 10 milivolt ise süreç yeterlilik indeksi yaklaşık 1,67 çıkar. Bu değer sürecin sınırlara göre dengeli ve güvenli olduğunu gösterir. Altın cihazla periyodik doğrulama, sistemin kendisinin de kalibre kaldığını kanıtlar. Veri dosyası, cihaz ayarlarını ve test yazılımı sürümünü de içermelidir.

### Mini Test — Bölüm 11

**S1. SCPI komutlarında “*IDN?” sorgusunun amacı nedir?**

- A) Cihazın ekran parlaklığını ayarlamak.
- B) Cihazın üretici, model, seri numarası ve yazılım sürümü bilgisini okumak.
- C) Cihazı fabrika ayarlarına sıfırlamak.
- D) Ölçülen gerilimin ortalamasını almak.

*Doğru cevap: B — “*IDN?” IEEE 488.2 zorunlu ortak komutudur ve bağlanan enstrümanın kimliğini (üretici, model, seri numara, sürüm) döndürür. Test yazılımı genellikle ilk adımda bunu çağırarak doğru cihaza bağlandığını doğrular.*

**S2. Üst tolerans 5,05 V, alt tolerans 4,95 V, ortalama 5,00 V ve standart sapma 0,01 V ise süreç yeterlilik indeksi Cpk = min(USL−μ, μ−LSL)/(3σ) kaçtır?**

- A) 1,00
- B) 1,33
- C) 1,67
- D) 2,00

*Doğru cevap: C — USL − μ = 0,05 V ve μ − LSL = 0,05 V; en küçüğü 0,05 V’tur. 3σ = 3 × 0,01 = 0,03 V. Cpk = 0,05 / 0,03 ≈ 1,67. Genellikle Cpk ≥ 1,33 yeterli, ≥ 1,67 mükemmel kabul edilir.*

---

## Bölüm 12 — Bir Test Sisteminin Doğuşu

*Gereksinimden fixture’a, otomatik test istasyonundan güvenilir rapora giden son adım.*

### 12.1 — Gereksinimden Test Planına

Her test sistemi bir gereksinimle başlar. Örneğin bir kartın 3,3 voltluk beslemesi yüzde iki toleransla 3,234 ile 3,366 volt arasında kalmalı; 25 megahertzlik saati elli ppm içinde, yani artı eksi 1,25 kilohertz sınırında olmalı; akım tüketimi 1,2 amperi geçmemelidir. Bu sayısal gereksinimler ölçülebilir test maddelerine dönüştürülür: hangi noktada, hangi cihazla, hangi yükleme koşulunda, hangi belirsizlikle ölçülecek? İzlenebilirlik matrisi, her gereksinimi bir test maddesine ve her test maddesini bir gereksinime bağlar. Böylece hiçbir gereksinim test edilmeden, hiçbir test de gereksiz yere yapılmaz. İyi bir test planı, kabul sınırlarını ve ölçüm belirsizliğini baştan tanımlar. Test edilebilirlik, tasarımın ilk gününden itibaren düşünülmesi gereken bir özelliktir.

### 12.2 — Fixture, Toprak ve Sinyal Bütünlüğü

Test fixture’ı, ölçü aletlerini test edilen karta güvenilir ve tekrarlanabilir biçimde bağlayan mekanik ve elektriksel köprüdür. İyi bir fixture, her ölçüm noktasına kısa ve kontrollü bir yol sunar; röleler ve çoklayıcılar sinyal yollarını paylaşırken kapasite ve sızıntı eklememelidir. Yüksek hızlı hatlarda elli ohm kontrollü empedans ve eşit uzunlukta yollar gerekir. FR4 üzerinde sinyal yaklaşık saniyede 1,4 çarpı on üzeri sekiz metre ilerler; bir nanosaniyelik kenar yaklaşık 140 milimetrede kat edilir, bu yüzden birkaç santimetrelik uzunluk farkı bile zamanlama kayması yaratır. Toprak bağlantıları kısa ve çok noktalı olmalı, prob döngüleri küçültülmelidir. Fixture, sistemin en çok hata üreten parçası olabilir; onu da bir cihaz gibi tasarlamak gerekir. Röle ve çoklayıcı seçimi, ölçülecek sinyalin bant genişliğine uygun olmalıdır.

### 12.3 — Otomatik Test İstasyonu (ATE)

Otomatik test istasyonu; test edilen birim, fixture, güç kaynağı, dijital multimetre, osiloskop, sinyal üreteci ve hepsini yöneten bir denetleyiciden oluşur. Denetleyici, SCPI komutlarını sahne arkasında çeviren bir Python programı çalıştırır: kaynak gerilimini uygular, röleleri kapatır, ölçümleri tetikler, sonuçları sınırlarla karşılaştırır ve kaydeder. Bir test noktası tipik olarak birkaç milisaniyelik anahtarlama, onlarca milisaniyelik ölçüm ve veri aktarımı içerir; yirmi noktalık bir test yarım saniye civarında tamamlanabilir. İyi bir istasyon, kendi kendini test eden bir altın birimle günlük doğrulama yapar ve her hata durumunda hangi adımda durduğunu kaydeder. Hız kadar güvenilirlik ve izlenebilirlik esastır. Denetleyici yazılım, cihaz hatalarını yakalayıp testi güvenli biçimde durdurmalıdır.

### 12.4 — Rapor, Karar ve Güven

Bir test raporu, yalnızca geçti ya da kaldı yazısı değildir. Raporda ölçülen değer, birimi, ölçüm belirsizliği, kullanılan cihazların kalibrasyon durumu, uygulanan karar kuralı ve izlenebilirlik bilgisi bulunur. Örneğin on voltluk bir ölçüm 9,99840 volt artı eksi 0,46 milivolt olarak raporlanır; tolerans artı eksi 5 milivolt ise ölçüm geniş bir güvenle uygundur. Bu ders boyunca kurduğumuz zincir tamamlanmıştır: birim ve ölçüm felsefesi, sinyal kaynakları, osiloskop ve problar, spektrum ve ağ analizörleri, güç ve sinyal bütünlüğü, zaman ve frekans, EMC, kalibrasyon ve otomasyon. Artık bir ölçümü yalnızca okumuyor, neden doğru ya da yanlış olabileceğini de biliyorsunuz. Sıradaki laboratuvar sizin. Belirsizliği ve kalibrasyon durumu yazılmayan bir rapor, teknik olarak eksiktir.

### Mini Test — Bölüm 12

**S1. 3,3 V’luk bir besleme yüzde 2 toleransla üretilecekse kabul aralığı ve 25 MHz saat için ±50 ppm sınırı nedir?**

- A) 3,234–3,366 V; ±1,25 kHz
- B) 3,234–3,366 V; ±1,25 Hz
- C) 3,300–3,366 V; ±50 kHz
- D) 3,168–3,432 V; ±1,25 kHz

*Doğru cevap: A — 3,3 V’un %2’si 0,066 V olduğundan aralık 3,3 ± 0,066 = 3,234–3,366 V olur. 25 MHz × 50×10⁻⁶ = 1,25×10³ Hz = 1,25 kHz. Bu sayısal sınırlar test planındaki kabul ölçütlerine doğrudan yazılır.*

**S2. FR4 üzerinde sinyal hızı yaklaşık 1,4×10⁸ m/s ise 1 ns’lik bir kenarın kat ettiği mesafe ve 10 cm’lik hattın tek yönlü gecikmesi yaklaşık nedir?**

- A) 14 mm; 0,71 ns
- B) 140 mm; 0,71 ns
- C) 140 mm; 7,1 ns
- D) 1,4 m; 0,71 ns

*Doğru cevap: B — Mesafe = v·t = 1,4×10⁸ × 1×10⁻⁹ = 0,14 m = 140 mm. 0,10 m’lik hattın gecikmesi t = d/v = 0,10 / 1,4×10⁸ ≈ 0,714 ns. Bu yüzden yüksek hızlı fixture’larda hat uzunlukları eşitlenir.*

---

