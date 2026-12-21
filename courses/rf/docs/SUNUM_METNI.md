# SUNUM METNİ — Sıfırdan RF'e: Antenden Smith Chart'a

> Bu dosya `scripts/generate_audio.py` tarafından seslendirilen anlatım metinleri ve mini test sorularının birebir dökümüdür. Ses dosyaları `public/audio/`, kelime zamanlamaları `public/audio/manifest.json` içindedir.

- **Bölüm:** 13 · **Sahne:** 56 · **Anlatım:** 5770 kelime · **Toplam ses süresi:** 44:37 (2677 sn)
- **Ses:** Türkçe nöral anlatım (yazgi-tts-1, male-01) · **Altyazı:** kelime bazlı zaman damgalı

---

## Bölüm 00 — RF'e Giriş ve Elektromanyetik Spektrum

_AÇILIŞ_

### 00.1 — RF Nedir, Neden Ayrı Bir Dil? _(0:53)_

Radyo frekansı, yaklaşık üç kilohertz ile üç yüz gigahertz arasındaki elektromanyetik dalgalarla çalışır. Bu bantta dalga boyu, devre boyutlarıyla karşılaştırılabilir hâle gelir: yüz megahertzde üç metre, bir gigahertzde otuz santimetre, yirmi dört gigahertzde ise yalnızca on iki buçuk milimetredir. Bu yüzden RF mühendisliği devre elemanlarını toplu değil, dağılmış parametrelerle ve yürüyen dalgalarla düşünür. Kablo artık yalnızca bir tel değil; gecikmesi, empedansı ve kaybı olan bir iletim hattıdır. Anten ise elektrik enerjisini uzaya ışıyan bir dönüştürücüdür. Dalga boyu aynı zamanda anten boyutunu belirler: yarım dalga dipol, yüz megahertzde bir buçuk metre, iki virgül dört gigahertzde altı santimetre uzunluğundadır. Bu yüzden RF tasarımı frekans seçimiyle başlar.

### 00.2 — Elektromanyetik Spektrum ve Bantlar _(0:57)_

Elektromanyetik spektrumu logaritmik bir eksende düşünün: her on kat frekans, dalga boyunu on kat kısaltır. Üç kilohertzde dalga boyu yüz kilometreyi bulur; otuz gigahertzde bir santimetreye, üç yüz gigahertzde ise bir milimetreye iner. Spektrum; düşük, orta, yüksek, çok yüksek, ultra yüksek, süper yüksek ve ekstrem yüksek frekans bantlarına ayrılır. Orta dalga radyo, kısa dalga, FM yayını, GSM, Wi-Fi, GPS, beşinci nesil hücresel ağ ve radar sistemleri bu skalada farklı pencerelere yerleşir. Bant seçimi; menzil, bant genişliği, anten boyutu ve yayılım arasındaki dengeyle yapılır. Uluslararası tahsisler bu bantları servisler arasında paylaştırır: amatör telsiz, yayıncılık, havacılık, denizcilik, mobil ve uydu ayrı pencerelerde çalışır. Her ülkenin düzenleyici kurumu bu tahsisleri ulusal mevzuata aktarır.

### 00.3 — RF Sisteminin Anatomisi _(0:53)_

Bir RF sisteminin kalbinde dört işlev yatar: üretmek, yükseltmek, filtrelemek ve ışımak. Vericide osilatör sinyali modüle edilir, güç yükselteci seviyeyi çıkarır, filtre istenmeyen harmonikleri süzer ve anten dalgayı uzaya bırakır. Alıcıda anten zayıf sinyali toplar; düşük gürültülü yükselteç, karıştırıcı, ara frekans filtresi ve analog-dijital çevirici onu işlenebilir hâle getirir. Sistem tasarımının ortak dili desibeldir: güçler toplanır, kayıplar çıkarılır, kazançlar eklenir. Bu derste iletim hattından Smith chart'a, empedans uyumlamadan anten dizilerine ve link bütçesine kadar bu zinciri adım adım kuracağız. Bir RF mühendisinin ilk sorusu hangi frekansta, ne kadar güçle ve ne kadar gürültüyle çalışacağıdır; bu üç soru bütün tasarımı yönlendirir. Sistem bütçesi bu soruların cevabıyla kurulur.

### Mini Test — Bölüm 00

**S1. 2,4 GHz'te boş uzaydaki dalga boyu yaklaşık nedir?**

- A) 1,25 m
- B) 12,5 cm
- C) 3,0 cm
- D) 1,25 cm

**Doğru cevap:** B — 12,5 cm

**Açıklama:** λ = c / f = 3×10⁸ / 2,4×10⁹ = 0,125 m = 12,5 cm. Gigahertz mertebesindeki frekanslarda dalga boyu santimetre ölçeğine iner; bu yüzden devre boyutları dalga boyuyla karşılaştırılabilir olur.

**S2. Bir RF devresini “dağılmış parametrelerle” modellemek neden gerekir?**

- A) Yalnızca doğru akım analizi yapmak için
- B) Devre boyutu dalga boyuyla karşılaştırılabilir olduğunda gerilim ve akım hat boyunca konuma bağlı hâle gelir
- C) Anten kazancını doğrudan iki katına çıkarmak için
- D) Frekans düşükken kabloyu daha hafif yapmak için

**Doğru cevap:** B — Devre boyutu dalga boyuyla karşılaştırılabilir olduğunda gerilim ve akım hat boyunca konuma bağlı hâle gelir

**Açıklama:** Hat uzunluğu dalga boyunun yaklaşık onda birini aştığında toplu devre modeli geçersizleşir. Her noktanın kendi gerilimi, akımı ve fazı olur; bu yüzden R, L, G, C metre başına dağılmış parametreler olarak tanımlanır.

---

## Bölüm 01 — İletim Hatları

_İLETİM HATLARI_

### 01.1 — Dağılmış Parametreler ve Telegrafçı Denklemleri _(0:41)_

Alçak frekansta bir telin direncini ve endüktansını tek bir toplu eleman gibi düşünebiliriz. Fakat hat uzunluğu dalga boyunun onda birini aştığında bu yaklaşım çöker. Artık her metre, kendi seri direnci er, seri endüktansı el, paralel iletkenliği ge ve paralel kapasitesi ce ile dağılmış bir devredir. Bu dört büyüklükten karakteristik empedans, ze sıfır eşittir karekök er artı j omega el bölü ge artı j omega ce olur; kayıpsız durumda yalnızca karekök el bölü ce kalır. Faz hızı da bir bölü karekök el ce'dir. Tipik koaksiyelin metre başına iki yüz elli nanohenri ve yüz pikofaradı, elli ohm ve ışık hızının üçte ikisi demektir.

### 01.2 — Yansıma Katsayısı ve Empedans _(0:38)_

Dalga hatta ilerlerken yükün empedansı karakteristik empedansla uyuşmazsa enerjinin bir kısmı geri yansır. Yansıma katsayısı gama, yük empedansı eksi Z sıfır bölü yük empedansı artı Z sıfır şeklinde tanımlanır. Elli ohm hat üzerinde yüz ohm'luk bir yük için gama artı üçte birdir; yirmi beş ohm için eksi üçte bir, kısa devre için eksi bir, açık devre için artı bir olur. Uyumlu yükte yansıma tamamen kaybolur. Hattın herhangi bir noktasındaki giriş empedansı, gamanın eksi iki j beta l ile döndürülmesiyle bulunur. Bu dönme, ilerleyen bölümlerde Smith chart üzerindeki hareketin de temelidir.

### 01.3 — Duran Dalga ve VSWR _(0:42)_

İleri giden ve yansıyan dalga, hat üzerinde üst üste binerek duran dalga deseni oluşturur. Gerilim zarfının en büyük ve en küçük değerleri arasındaki orana gerilim duran dalga oranı, kısaca VSWR denir ve bir artı gama mutlak değeri bölü bir eksi gama mutlak değerine eşittir. VSWR iki ise yansıma katsayısı üçte bir, yansıyan güç oranı yüzde on bir, dönüş kaybı dokuz buçuk desibel demektir. VSWR bir buçuk olduğunda yansıyan güç yüzde dörde, dönüş kaybı on dört desibele düşer. Bir VSWR ölçer aslında hattın iki noktası arasındaki gerilim oranını ölçer; bu yüzden kalibrasyonlu yönlü kuplör isabetli okuma için şarttır.

### 01.4 — Kayıplı Hatlar, Deri Etkisi ve Dispersiyon _(0:48)_

Gerçek hatlarda iletken ve dielektrik kayıpları nedeniyle dalga zayıflar. Yüksek frekansta akım iletkenin yüzeyine doğru sıkışır; buna deri etkisi denir. Bakırda deri derinliği yüz megahertzde yaklaşık altı buçuk mikrometre, bir gigahertzde ise iki mikrometredir. Bu yüzden iç iletkeni kalınlaştırmak yerine yüzeyi gümüş kaplamak daha etkilidir. Tipik bir RG-58 sınıfı koaksiyel yüz megahertzde metre başına yaklaşık sıfır iki, bir gigahertzde sıfır altı desibel kaybeder; otuz metrelik bir hatta bu on sekiz desibele, yani gücün altmış üç kat azalmasına yol açar. Dielektrikte faz hızı ışıktan yavaştır; hız faktörü genelde sıfır altmış altıdır. Dispersiyon ise farklı frekansların farklı hızlarla ilerlemesidir.

### 01.5 — Empedans Dönüşümü ve Çeyrek Dalga Hattı _(0:47)_

Bir iletim hattının giriş empedansı, yükün empedansına ve hattın elektriksel uzunluğuna bağlıdır. Çeyrek dalga boyunda hat empedansı ters çevirir: giriş empedansı Z sıfır kare bölü yük empedansı olur. Yüz ohm yükü elli ohm hatta bağlarsak girişte yirmi beş ohm görürüz; çeyrek dalga açık bir stub ise girişte kısa devre gibi davranır. Bu özellik empedans trafosu, bias tee ve balun yapımında kullanılır. Yüz ohm yükü elli ohm'a uyumlamak için gereken çeyrek dalga hattın karakteristik empedansı, elli çarpı yüzün karekökü, yani yetmiş virgül yedi ohm'dur. Bir gigahertzde hız faktörü sıfır altmış altı olan koaksiyelde çeyrek dalga yalnızca dört virgül dokuz beş santimetredir. Yarım dalga hat ise empedansı olduğu gibi tekrarlar.

### Mini Test — Bölüm 01

**S1. 50 Ω karakteristik empedanslı bir hatta 100 Ω yük bağlandığında |Γ| ve VSWR nedir?**

- A) |Γ| = 1/3 ve VSWR = 2
- B) |Γ| = 1/2 ve VSWR = 3
- C) |Γ| = 1/3 ve VSWR = 1,5
- D) |Γ| = 2 ve VSWR = 3

**Doğru cevap:** A — |Γ| = 1/3 ve VSWR = 2

**Açıklama:** Γ = (ZL − Z0)/(ZL + Z0) = (100 − 50)/(100 + 50) = 1/3. VSWR = (1 + |Γ|)/(1 − |Γ|) = (1 + 1/3)/(1 − 1/3) = 2. Yansıyan güç oranı |Γ|² = 1/9 ≈ %11,1 olur.

**S2. VSWR = 1,5 olan bir hatta yansıyan güç, ileri giden gücün yaklaşık yüzde kaçıdır?**

- A) %1
- B) %4
- C) %11
- D) %25

**Doğru cevap:** B — %4

**Açıklama:** |Γ| = (VSWR − 1)/(VSWR + 1) = 0,5/2,5 = 0,2. Yansıyan güç oranı |Γ|² = 0,04, yani %4’tür. Dönüş kaybı −20 log₁₀(0,2) ≈ 14 dB’dir.

---

## Bölüm 02 — Smith Chart

_SMITH CHART_

### 02.1 — 1939: Smith Chart'ın Doğuşu _(0:43)_

Smith chart, 1939'da Bell Laboratuvarlarında Phillip Smith tarafından geliştirilen grafik bir hesap aracıdır. Temel fikir basittir: normalize empedans z eşittir Z bölü Z sıfır, gama eşittir z eksi bir bölü z artı bir dönüşümüyle karmaşık yansıma düzlemine taşınır. Pasif yüklerin gerçek kısmı sıfır veya pozitif olduğu için bütün empedans evreni birim çemberin içine sığar. Düzlemin sağ yarısındaki doğrular ve çemberler, yansıma düzleminde de çemberlere dönüşür. Kısa devre eksi bir noktasında, açık devre artı bir noktasında, elli ohm ise tam merkezde oturur. Dijital çağa rağmen chart, uyumlama ağlarını gözle tasarlamak ve sezgi kazanmak için hâlâ eşsizdir.

### 02.2 — Sabit R ve Sabit X Çemberleri _(0:46)_

Smith chart'ı okumanın anahtarı iki çember ailesidir. Sabit normalize direnç çemberleri, merkezi r bölü bir artı r apsisinde ve yarıçapı bir bölü bir artı r olan çemberlerdir; hepsi artı bir noktasından geçer. Örneğin r eşittir bir çemberi merkezden geçer ve bütün elli ohm dirençli yükleri temsil eder. Sabit reaktans yayları ise merkezi bir ve bir bölü x noktasında, yarıçapı bir bölü x mutlak değeri olan çemberlerin parçalarıdır. Üst yarı indüktif artı x, alt yarı kapasitif eksi x değerlerini taşır. En dıştaki birim çember r eşittir sıfır eksenidir; yani saf reaktans eğrisidir. Bu çemberler süsleme değil, doğrudan gama eşittir z eksi bir bölü z artı bir koordinat dönüşümünün çizimidir.

### 02.3 — Normalize Empedans ve Chart Okuma _(0:43)_

Bir empedansı chart'a koymadan önce elli ohm'a bölerek normalize ederiz. Mesela yüz artı elli j ohm, normalize düzlemde iki artı bir j olur. Bunu gama dönüşümüne koyarsak eksi bir artı j bölü üç artı j elde ederiz; bu da sıfır virgül dört artı sıfır virgül iki j'ye eşittir. Yansıma büyüklüğü yaklaşık sıfır virgül dört dört yedi, açısı yirmi altı virgül altı derecedir. Bu noktada VSWR yaklaşık iki virgül altmış iki, dönüş kaybı ise yaklaşık yedi desibeldir. Chart üzerinde r eşittir iki çemberi ile x eşittir bir yayının kesişimini bulmak yeterlidir. Aynı noktayı kutupsal biçimde okuyunca yansıma katsayısının genliğini ve fazını da doğrudan görürsünüz.

### 02.4 — Admitans ve Birleşik Chart _(0:51)_

Paralel elemanlarla çalışırken empedans yerine admitans kullanmak kolaylaştırır. Normalize admitans y eşittir G artı j B çarpı Z sıfır, empedansın tersidir. Smith chart'ı merkez etrafında yüz seksen derece çevirdiğinizde sabit iletkenlik çemberleri ve sabit süseptans yayları ortaya çıkar; buna admitans chart denir. Paralel bir kondansatör pozitif süseptans ekler; sabit iletkenlik çemberi üzerinde saat yönünde kaydırır. Paralel bobin ise negatif süseptans ekler. Seri elemanlar sabit direnç çemberi üzerinde, paralel elemanlar sabit iletkenlik çemberi üzerinde hareket ettirir. Örneğin bir gigahertzde elli ohm yüke paralel iki pikofarad bağlamak, normalize süseptansı sıfır virgül altmış üç artırır. Birleşik chart, seri ve paralel elemanları aynı diyagramda birleştirmeyi sağlar.

### 02.5 — Chart Üzerinde Hareket: Hat, Stub ve Elemanlar _(0:43)_

Bir iletim hattı boyunca yüke doğru değil, jeneratöre doğru ilerlemek chart üzerinde saat yönünde dönmeye karşılık gelir. Dönme açısı iki beta l, yani elektriksel uzunluğun iki katıdır; yarım dalga boyu tam bir tur demektir. Chart'ın dışındaki dalga boyu ölçeği tam bu yüzden vardır. Seri bir eleman eklemek sabit direnç çemberi boyunca, paralel bir eleman eklemek sabit iletkenlik çemberi boyunca hareket ettirir. Uyumlama, yük noktasını seri ve paralel reaktif adımlarla merkeze taşıma sanatıdır. Örneğin elli artı elli j ohm yükü önce bir seri elemanla uygun bir noktaya, ardından paralel bir stub ile merkeze taşınabilir. Bu geometrik yol, her adımda eklenen elemanın değerini doğrudan verir.

### Mini Test — Bölüm 02

**S1. 50 Ω sistemde 100 + j50 Ω yükün normalize empedansı ve Smith chart’taki yeri nedir?**

- A) 2 + j1; r = 2 çemberi ile x = +1 yayının kesişimi
- B) 1 + j2; r = 1 çemberi ile x = +2 yayının kesişimi
- C) 50 + j50; chart’ın merkezi
- D) 2 − j1; alt (kapasitif) yarı

**Doğru cevap:** A — 2 + j1; r = 2 çemberi ile x = +1 yayının kesişimi

**Açıklama:** z = Z/Z0 = (100 + j50)/50 = 2 + j1. Gerçek kısım 2 olduğu için r = 2 çemberi, sanal kısım +1 olduğu için üst yarıdaki x = +1 yayı kesişir. Γ = (z − 1)/(z + 1) = (1 + j)/(3 + j) = 0,4 + j0,2.

**S2. Smith chart üzerinde jeneratöre doğru hareket etmek ne yapar?**

- A) Noktayı merkez etrafında saat yönünün tersine döndürür
- B) Noktayı saat yönünde 2βl kadar döndürür; yarım dalga tam bir tura karşılık gelir
- C) Yalnızca reaktansı değiştirir, direnci sabit tutar
- D) Empedansı her zaman gerçek yapar

**Doğru cevap:** B — Noktayı saat yönünde 2βl kadar döndürür; yarım dalga tam bir tura karşılık gelir

**Açıklama:** Hat boyunca yüke doğru giderken Γ, e^(−2jβl) ile, jeneratöre doğru giderken e^(+2jβl) ile döner. Chart’ta jeneratöre doğru hareket saat yönündedir ve l = λ/2 için 2βl = 2π, yani tam bir tur atılır.

---

## Bölüm 03 — Empedans Uyumlama

_EMPEDANS UYUMLAMA_

### 03.1 — Neden Uyumlama? Yansıma, Güç ve 50 Ω _(0:46)_

Uyumlama neden bu kadar önemli? Çünkü yansıyan her watt, yüke ulaşmayan ve çoğu zaman geri dönüp güç yükseltecinin çıkışını zorlayan enerjidir. Yansıma katsayısı büyüklüğü sıfır virgül üç üç olduğunda yansıyan güç oranı yüzde on bir, uyumsuzluk kaybı yaklaşık sıfır elli bir desibeldir. VSWR üç olduğunda yansıyan güç yüzde yirmi beşe, kayıp bir virgül yirmi beş desibele çıkar. Yüksek güçlü vericilerde bu yansıma yükselteci yakabilir; bu yüzden koruma devreleri ve izolatörler kullanılır. Maksimum güç aktarımı için yük empedansı kaynağın eşleniği olmalıdır. Elli ohm standardı ise koaksiyelin gerilim dayanımı, kaybı ve güç taşıma kapasitesi arasındaki tarihsel bir uzlaşmadır; yayıncılıkta yetmiş beş ohm yaygındır.

### 03.2 — L-Network: İki Elemanla Dönüştürmek _(0:43)_

En basit uyumlama ağı iki reaktif elemandan oluşan L network'tür. Yüksek dirençli tarafa paralel, düşük dirençli tarafa seri bir reaktans koyarak direnç dönüşümü yapılır. Kalite faktörü Q eşittir karekök yüksek direnç bölü düşük direnç eksi bir'dir. Elli ohm ile iki yüz ohm arasında Q karekök üç, yani bir virgül yetmiş üç olur. Seri reaktans Q çarpı düşük dirençten seksen altı virgül altı ohm, paralel reaktans yüksek direnç bölü Q'dan yüz on beş virgül beş ohm çıkar. Yüz megahertzde bu değerler yüz otuz yedi virgül sekiz nanohenri ve on üç virgül sekiz pikofarada karşılık gelir. Fraksiyonel bant genişliği yaklaşık bir bölü Q, yani yüzde elli sekizdir; Q arttıkça bant daralır.

### 03.3 — Çeyrek Dalga ve Dağıtılmış Trafolar _(0:46)_

Çeyrek dalga trafo, direnç dönüşümünü tek bir dağıtılmış hatla yapar. Elli ohm ile yüz ohm arasında çeyrek dalga bölümün karakteristik empedansı elli çarpı yüzün karekökü, yetmiş virgül yedi ohm olmalıdır. Bu yöntem yalnızca tasarım frekansı çevresinde dar bir bantta iyi çalışır; çünkü elektriksel uzunluk frekansla değişir. Bant genişletmek için birden fazla çeyrek dalga bölümü binomial veya Chebyshev dağılımıyla kaskadlanır. Ayrıca iki eşit hatta güç bölmek için çeyrek dalga hat, Wilkinson bölücünün temel yapı taşıdır. Mikroşerit devrelerde çeyrek dalga trafo kolayca desenlenebildiği için yükselteç giriş ve çıkışlarında sıkça kullanılır. Yarım dalga hat ise empedansı tekrar ettiğinden bağlantı noktalarını fiziksel olarak uzaklaştırmaya yarar.

### 03.4 — Tek ve Çift Stub Eşleme _(0:45)_

Dağıtılmış uyumlama, seri veya paralel stub adı verilen kısa devre ya da açık devre hat parçalarıyla yapılır. Tek stub yönteminde yük noktasından jeneratöre doğru, normalize iletkenliğin bir olduğu çembere gelene kadar hareket edilir; ardından stub'ın ekleyeceği süseptans hesaplanır. Genellikle iki farklı çözüm çıkar ve pratik olan seçilir. Stub uzunluğu açık veya kısa devre oluşuna göre çeyrek dalganın altında ya da üzerinde olabilir. Çift stub yönteminde iki stub sabit bir aralıkla, örneğin sekizde üç dalga boyuyla yerleştirilir; böylece yükün hattaki konumundan bağımsız olarak eşleme sağlanabilir. Mikroşeritte radyal stub'lar ve açık uçlu kısa çizgiler yaygındır. Stub'lar aynı zamanda harmonik bastırma ve filtreleme için de kullanılır.

### 03.5 — Geniş Bant Uyumlama, Tolerans ve Bode–Fano _(0:48)_

Her uyumlama ağı bir ödünleşmedir: bant genişliği arttıkça yansımanın küçük tutulması zorlaşır. Bode-Fano sınırı, belirli bir kayıplı yük için ulaşılabilecek en iyi yansıma-bant genişliği çarpımını matematiksel olarak koyar. Geniş bant isteyen tasarımcı çok kademeli trafolar, üstel veya Klopfenstein taper hatlar ya da çok elemanlı filtre yapılarına başvurur. Anten tuner'ları ise değişken kondansatör ve bobin banklarıyla farklı bantlarda çalışan amatör telsizcilerin klasik aracıdır. Gerçek elemanların sınırlı Q değeri, toleransları ve parazitik kapasiteleri ideal hesabı bozar; bu yüzden tasarım mutlaka ölçümle ve Monte Carlo analiziyle doğrulanır. İyi bir uyumlama yalnızca merkezde değil, sıcaklık ve frekans değişimlerinde de kararlı kalmalıdır.

### Mini Test — Bölüm 03

**S1. 50 Ω kaynağı 200 Ω yüke L-network ile uyumlarken devrenin Q değeri nedir?**

- A) 1
- B) 1,73
- C) 2
- D) 4

**Doğru cevap:** B — 1,73

**Açıklama:** Q = √(R_yüksek / R_düşük − 1) = √(200/50 − 1) = √3 ≈ 1,73. Bu Q için seri reaktans X_s = Q·R_düşük = 86,6 Ω, paralel reaktans X_p = R_yüksek/Q = 115,5 Ω olur.

**S2. 50 Ω ile 100 Ω arasında empedans dönüştüren çeyrek dalga trafonun karakteristik empedansı ne olmalıdır?**

- A) 50 Ω
- B) 70,7 Ω
- C) 100 Ω
- D) 141,4 Ω

**Doğru cevap:** B — 70,7 Ω

**Açıklama:** Çeyrek dalga trafo Z0′ = √(Z0·ZL) = √(50 × 100) = √5000 ≈ 70,71 Ω kullanır. Bu bölüm yalnızca tasarım frekansı çevresinde dar bantta iyi uyumlama verir.

---

## Bölüm 04 — S-Parametreleri ve Ağ Analizi

_S-PARAMETRELERİ_

### 04.1 — İki Kapılı Ağ ve S-Parametreleri _(0:43)_

Alçak frekansta bir devreyi gerilim ve akım ölçerek karakterize ederiz. Yüksek frekansta ise açık veya kısa devre koşulları parazitik etkiler yüzünden güvenilmezdir; ayrıca gerilimi doğrudan ölçmek zordur. S-parametreleri bu sorunu çözer: her kapı elli ohm ile sonlandırılır ve kapılara gelen ile yansıyan güç dalgaları tanımlanır. S on bir, ikinci kapı uyumlu iken birinci kapıdan yansıyan dalganın gelen dalgaya oranıdır. S yirmi bir ise birinci kapıdan gelen dalganın ikinci kapıya ne kadarının geçtiğini verir. Bir iki kapılı ağın bütün davranışı iki çarpı iki bir S matrisiyle temsil edilir. Karşılıklı pasif ağlarda S on iki eşittir S yirmi bir; kayıpsız ağda ise S matrisi üniterdir.

### 04.2 — dB, Kayıp, Kazanç ve 50 Ω Referansı _(0:46)_

Desibel, iki güç oranının on tabanlı logaritmasının on katıdır. On desibel on kat güç, üç desibel yaklaşık iki kat güç, eksi yirmi desibel yüzde bir güç demektir. Gerilim veya akım oranları için yirmi logaritma kullanılır; elli ohm gibi sabit empedansta bu, güç oranıyla aynı sonucu verir. Bir filtrenin ekleme kaybı S yirmi birin desibel cinsinden negatif değeridir; örneğin eksi iki buçuk desibel, gücün yaklaşık yüzde elli altısının geçtiği anlamına gelir. Dönüş kaybı ise eksi yirmi log S on bir büyüklüğüdür; on sekiz desibel dönüş kaybı, yansıma katsayısı sıfır virgül yüz yirmi altı ve VSWR yaklaşık bir virgül iki dokuz demektir. S yirmi birin fazı da grup gecikmesi hesaplamak için kullanılır.

### 04.3 — VNA Mimarisi ve SOLT Kalibrasyonu _(0:52)_

Vektör ağ analizörü, bir sinyal kaynağı, yönlü kuplörler ve alıcı kanallarıyla gelen ve yansıyan dalgaların karmaşık oranını ölçer. Ölçümün doğru olması için kablo, konektör ve cihaz içi hataların düzeltilmesi gerekir. Bu hatalar yönlülük, kaynak uyumsuzluğu, yansıma izleme, izolasyon, yük uyumsuzluğu ve iletim izleme terimleriyle modellenir. Tek kapılı kalibrasyonda açık, kısa devre ve yük standardı kullanılır; iki kapılı ölçümde buna thru eklenir ve bu yönteme kısaca SOLT denir. Kalibrasyon sonrası ölçüm düzlemi konektör yüzüne taşınır. Elektronik kalibrasyon modülleri bu adımları saniyeler içinde tekrarlanabilir biçimde yapar. Ölçüm öncesi kablo ve adaptörlerin sağlamlığı, süpürme süresi ve kaynak gücü kontrol edilir; kalibrasyon standartlarının yıpranmamış olması sonucun tekrarlanabilirliğini belirler.

### 04.4 — Ölçüm Hataları, Fixture ve De-embedding _(0:54)_

Ölçüm hatalarının büyük kısmı kalibrasyon düzleminden sonra devreye giren test kabloları, adaptörler ve fikstürlerden kaynaklanır. Bir metre koaksiyel kablo, sinyale yaklaşık beş nanosaniye gecikme ve frekansla artan faz kayması ekler; bu da Smith chart üzerinde noktayı döndürür. TRL kalibrasyonu thru, reflect ve line standartlarıyla fikstür düzlemine kadar kalibre etmeyi sağlar. Zaman alanı geçitleme, kablodaki yansımaları istenen bölgeden ayırmak için kullanılır. De-embedding yöntemleri ise fikstürün etkisini matematiksel olarak çıkarır. Anten ölçerken kablo dış yüzeyindeki akımı bastırmak için ferrit boğumlar veya balun kullanılır. Her ölçümün belirsizlik bütçesi ve referans düzlemi açıkça raporlanmalıdır. Fikstürü de-embed etmek için bazen aynı yapıda boş bir test yapısı üretilip ölçülür; böylece parazitik kapasite ve endüktans çıkarılır.

### Mini Test — Bölüm 04

**S1. S11 = −16 dB ölçülen bir yükün yansıma katsayısı büyüklüğü ve VSWR’si yaklaşık nedir?**

- A) 0,025 ve 1,05
- B) 0,158 ve 1,38
- C) 0,40 ve 2,33
- D) 0,84 ve 11,4

**Doğru cevap:** B — 0,158 ve 1,38

**Açıklama:** |S11| = 10^(−16/20) = 0,1585. VSWR = (1 + 0,1585)/(1 − 0,1585) ≈ 1,377. Dönüş kaybı 16 dB olduğundan yansıyan güç gelen gücün %2,5’i kadardır.

**S2. SOLT kalibrasyonunda “L” hangi standardı temsil eder?**

- A) Line (hat)
- B) Load (yük)
- C) Loss (kayıp)
- D) Loop (döngü)

**Doğru cevap:** B — Load (yük)

**Açıklama:** SOLT: Open (açık devre), Short (kısa devre), Load (50 Ω uyumlu yük) ve Thru (doğrudan geçiş). İlk üçü tek kapılı yansıma kalibrasyonunu, Thru ise iki kapılı iletim kalibrasyonunu tamamlar.

---

## Bölüm 05 — Rezonatörler ve Filtreler

_REZONATÖRLER & FİLTRELER_

### 05.1 — Rezonans ve Q Faktörü _(0:48)_

Bir kondansatör ve bir bobin birbirinin reaktansını iptal ettiğinde rezonans oluşur. Seri rezonans frekansı iki pi çarpı karekök L C'nin tersidir. Örneğin yüz nanohenri ve on pikofarad, yüz elli dokuz virgül on beş megahertzde rezonansa gelir. Kalite faktörü Q, rezonansta depolanan enerjinin bir çevrimde harcanan enerjiye oranını ölçer ve seri devrede omega sıfır L bölü R'ye eşittir. Yüklü Q, dış devrenin eklediği kayıplarla düşer; bant genişliği merkez frekans bölü yüklü Q'dur. Örneğin Q elli olduğunda yüz elli dokuz megahertzde bant genişliği yaklaşık üç virgül iki megahertze iner. Rezonatördeki enerji, Q arttıkça daha uzun süre salınıp sönümlenir; bu yüzden yüksek Q seçicilik ve düşük faz gürültüsü sağlar.

### 05.2 — Dağıtılmış Rezonatörler, Kristal ve Kavite _(0:54)_

Yüksek frekansta rezonatörler artık toplu eleman değil, dağıtılmış yapılar olur. Kısa devreli çeyrek dalga hat bir paralel rezonatör gibi davranır; yarım dalga hat ise seri rezonatör oluşturur. Metal bir kavite içinde hapsolan elektromanyetik mod, binlerce mertebesinde Q değerine ulaşabilir. Dielektrik rezonatörler küçük boyutları ve yüksek Q'larıyla osilatörlerde kullanılır. Kuvars kristal ise piezoelektrik etkiyle mekanik rezonansı elektriksel sinyale çevirir; Q değeri on binlerden milyonlara çıkar ve frekans referansı olarak vazgeçilmezdir. Radar vericilerinde kullanılan magnetron kaviteleri de çok yüksek güçlü mikrodalga rezonatörlerine klasik bir örnektir. Kavite boyutları büyüdükçe rezonans frekansı düşer; mod aralığı daralır ve tek modlu çalışma için kavite ölçüleri dikkatle seçilir. Aşırı kuplaj bant genişletir, eksik kuplaj seçiciliği artırır.

### 05.3 — Filtre Tipleri: Butterworth, Chebyshev, Eliptik _(0:45)_

Filtreler, istenen frekans bandını geçirip diğerlerini bastırmak için kullanılır. Alçak geçiren prototipten yüksek geçiren, bant geçiren veya bant söndüren yanıtlara geçilebilir. Butterworth yanıtı geçirme bandında maksimum düzdür; Chebyshev biraz dalgalılık karşılığında daha dik kenar verir; eliptik filtre ise söndürme bandına sonlu sıfırlar koyarak en keskin geçişi sağlar. Bessel filtresi daha yavaş keser ama grup gecikmesini düz tutar, bu yüzden darbe sinyalleri için uygundur. Filtre mertebesi her dekadda yirmi n desibel eğim kazandırır. Tasarımda dalgalılık, ekleme kaybı, durdurma seviyesi ve grup gecikmesi arasında denge kurulur. Mikrodalga filtreler çoğunlukla kavite, interdigital veya mikroşerit rezonatörlerle kurulur.

### 05.4 — Mikrodalga Filtreler, Ekleme Kaybı ve Seçicilik _(0:45)_

Filtre seçerken yalnızca frekans yanıtına değil, ekleme kaybına, dönüş kaybına, durdurma seviyesine ve grup gecikmesi dalgalanmasına da bakmak gerekir. Yüksek Q'lu rezonatörler daha düşük ekleme kaybı verir; Cohn yaklaşımına göre bant geçiren bir filtrenin kaybı, prototip katsayıları toplamı bölü Q çarpı fraksiyonel bant genişliğiyle yaklaşık hesaplanır. Örneğin Q'su bin, fraksiyonel bant genişliği yüzde iki ve katsayı toplamı üç virgül iki olan bir filtre yaklaşık sıfır virgül yedi desibel kaybeder. Duplexer'lar verici ve alıcı yollarını aynı antende ayıran iki bant filtre birleşimidir. Baz istasyonlarında kavite filtreler; telefonlarda yüzey akustik dalga, kısaca SAW, ve hacimsel BAW filtreler kullanılır.

### Mini Test — Bölüm 05

**S1. 100 nH endüktans ve 10 pF kondansatörden oluşan ideal LC devresinin rezonans frekansı nedir?**

- A) 15,9 MHz
- B) 159 MHz
- C) 1,59 GHz
- D) 15,9 kHz

**Doğru cevap:** B — 159 MHz

**Açıklama:** f0 = 1/(2π√(LC)) = 1/(2π√(100×10⁻⁹ × 10×10⁻¹²)) = 1/(2π × 10⁻⁹) ≈ 159,15 MHz. Rezonansta endüktif ve kapasitif reaktanslar eşit büyüklükte ve zıt işaretlidir.

**S2. Butterworth, Chebyshev ve eliptik filtrelerden hangisi geçirme bandında en düz yanıtı verir?**

- A) Chebyshev
- B) Eliptik (Cauer)
- C) Butterworth
- D) Bessel

**Doğru cevap:** C — Butterworth

**Açıklama:** Butterworth filtresi “maksimum düz” yanıtıyla geçirme bandında dalgalılık göstermez. Chebyshev eşit dalgalılık, eliptik filtre hem geçirme hem söndürme bandında dalgalılık kullanır; Bessel ise doğrusal faza odaklanır.

---

## Bölüm 06 — Anten Teorisi

_ANTEN TEORİSİ_

### 06.1 — Işıma ve Yarım Dalga Dipol _(0:47)_

Elektromanyetik ışımanın kaynağı hızlanan yüklerdir. Bir iletken üzerinde sinüzoidal akım salınırken yükler sürekli hızlanıp yavaşlar ve uzaya dalga yayılır. En temel anten yarım dalga dipoldür: uzunluğu serbest uzayda yarım dalga boyuna yakındır, pratikte rezonans için sıfır virgül kırk sekiz dalga boyuna kısaltılır. Akım dipol boyunca kosinüs dağılımı gösterir. Işıma direnci yaklaşık yetmiş üç ohm'dur; rezonansta giriş empedansı yetmiş üç artı kırk iki j ohm civarındadır. Dipolün yönlendirmesi bir virgül altmış dört, yani iki virgül on beş dBi'dir. Düzlemsel ışıma deseni sekiz şeklini andırır; eksende sıfır, yatay düzlemde maksimumdur. Gerçek beslemede dengeli dipolü koaksiyel hatta bağlamak için balun gerekir.

### 06.2 — Işıma Deseni, Yönlendirme ve Kazanç _(0:44)_

Bir antenin yönlülüğü, en güçlü yöndeki ışıma yoğunluğunun ortalama ışıma yoğunluğuna oranıdır; kazanç ise yönlülük çarpı verimdir. İzotropik anten her yöne eşit ışır ve yönlülüğü birdir. Hüzme genişliği, gücün yarıya düştüğü açı aralığıdır. Örneğin yirmi derece çarpı yirmi derece hüzme genişliği olan ideal bir antenin kazancı yaklaşık kırk bir bin iki yüz elli üç bölü dört yüz, yani yüz üç, yirmi otuz desibel civarıdır; pratikte yüzde altmış verimle bu on altı desibele yaklaşır. Polar desenler desibel ölçeğinde çizilir: dış halka sıfır desibel, iç halkalar onar desibel düşüşü gösterir. Anten kazancı desibel olarak EIRP hesabına doğrudan girer.

### 06.3 — Dizi Faktörü ve Hüzme Şekillendirme _(0:41)_

N elemanlı doğrusal bir dizinin uzak alan deseni, tek elemanın deseniyle dizi faktörünün çarpımıdır. Dizi faktörü, elemanlar arasındaki faz farkının ve uzaysal gecikmenin sinüs bölü sinüs ifadesidir. Bütün elemanlar aynı fazdaysa hüzme geniş kenara, yani diziye dik yöne bakar. Her elemana doğrusal artan bir faz kayması uygulandığında ana hüzme elektronik olarak döner. Eleman sayısı arttıkça hüzme daralır; yarım dalga aralıklı N elemanlı dizi için yarı güç genişliği yaklaşık sıfır virgül sekiz seksen altı lambda bölü N d'dir. Düzgün uyarımlı dizinin en büyük yan lobu eksi on üç virgül iki desibeldir; daha düşük yan lob için Taylor veya Dolph-Chebyshev ağırlıkları kullanılır.

### 06.4 — Yakın Alan, Uzak Alan ve Ölçüm _(0:45)_

Bir antenin yakın alanı reaktif yakın alan ve Fresnel bölgesinden oluşur; uzak alan ise Fraunhofer bölgesidir. Işıma deseni ancak uzak alanda, yani anten boyutunun karesinin iki katı bölü dalga boyundan daha uzak mesafelerde ölçülebilir. Örneğin bir metrelik bir anten on gigahertzde, dalga boyu üç santimetreyken altmış altı virgül yedi metreden sonra uzak alana girer. Bu mesafe laboratuvarda çoğu zaman yoktur; bu yüzden yankısız odalarda yakın alan taraması yapılır veya kompakt anten test aralıkları kullanılır. Yansımasız odanın duvarları soğurucu piramitlerle kaplıdır ve yansımaları eksi kırk desibelin altına indirir. Ölçüm belirsizliği için oda doğrulaması ve referans anten kalibrasyonu şarttır.

### 06.5 — Polarizasyon, Empedans ve Besleme _(0:49)_

Polarizasyon, elektrik alan vektörünün yayılma yönüne dik düzlemde çizdiği eğridir. Doğrusal polarizasyon dikey veya yatay olabilir; dairesel polarizasyon ise iki dik bileşenin doksan derece faz farkıyla birleşmesinden doğar ve sağ el ya da sol el yönünde döner. Dairesel polarizasyonda eksen oranı bir ideal olsa da gerçekte eliptik bir yörünge görülür. Verici ve alıcı polarizasyonları uyuşmazsa kayıp oluşur: doğrusal iki anten arasında kırk beş derece dönme üç desibel, doksan derece ise pratikte tam kayıp demektir. Dairesel bir anten doğrusal bir antenle yaklaşık üç desibel kayıpla çalışır ama uydu izlerinde Faraday dönmesinden etkilenmez. Besleme noktasındaki empedans, balun ve karşılıklı kuplaj anten verimini belirleyen temel tasarım değişkenleridir.

### Mini Test — Bölüm 06

**S1. İdeal yarım dalga dipolün yönlülüğü ve dBi cinsinden kazancı nedir?**

- A) 1,00 (0 dBi)
- B) 1,64 (2,15 dBi)
- C) 2,15 (3,32 dBi)
- D) 4,00 (6,02 dBi)

**Doğru cevap:** B — 1,64 (2,15 dBi)

**Açıklama:** Yarım dalga dipolün yönlülüğü D = 1,64’tür; 10 log₁₀(1,64) ≈ 2,15 dBi. Kayıpsız kabul edilen dipolün kazancı yönlülüğüne eşittir; ışıma direnci yaklaşık 73 Ω’dur.

**S2. Çapı 1 m olan bir anten 10 GHz’de (λ = 3 cm) uzak alan (Fraunhofer) sınırına yaklaşık kaç metrede ulaşır?**

- A) 3,3 cm
- B) 6,7 m
- C) 66,7 m
- D) 667 m

**Doğru cevap:** C — 66,7 m

**Açıklama:** Fraunhofer sınırı r = 2D²/λ = 2 × 1² / 0,03 ≈ 66,7 m’dir. Bu mesafeden önce ışıma deseni antene olan uzaklıkla değişir; bu yüzden uzak alan ölçümleri genellikle yankısız odada veya kompakt test aralığında yapılır.

---

## Bölüm 07 — Anten Aileleri

_ANTEN AİLELERİ_

### 07.1 — Monopol, Dipol ve Yagi-Uda _(0:41)_

Monopol anten, sonsuz iletken bir düzlem üzerine dikilmiş çeyrek dalga tel olarak düşünülebilir; görüntü yöntemiyle bu, yarım dalga dipolün yarısına eşdeğerdir. Işıma direnci yaklaşık otuz altı buçuk ohm'dur ve üst yarı kürede dipolün desenini verir. Katlanmış dipol ise üç yüz ohm civarında empedans sağlayarak besleme hattıyla daha kolay eşleşir. Yagi-Uda anteni bir tahrikli eleman, bir yansıtıcı ve birkaç yönlendiriciden oluşur; yönlendiriciler dalgayı ileri doğru odaklar ve tipik kazanç altı ile yirmi dBi arasındadır. Bant genişliği genellikle yüzde on-yirmidir ve yapısı basit olduğu için televizyon alıcılarında ve amatör telsizcilikte yaygın kullanılır.

### 07.2 — Yama (Patch) ve Mikroşerit Antenler _(0:47)_

Yama antenler, dielektrik tabakanın üzerine baskı devre yöntemiyle çizilmiş iletken yamalardır. Uzunlukları yaklaşık yarım dalga boyunun dielektrik içindeki değerinin sıfır virgül kırk dokuz katıdır; kenar alanları etkin boyutu biraz uzatır. Düşük profilli, hafif ve üretimi ucuz oldukları için GPS alıcılarından cep telefonlarına ve uçaklara kadar her yerde bulunurlar. Tipik kazançları beş ile sekiz dBi, hüzme genişlikleri altmış ile yüz derece arasındadır; bant genişlikleri ise yüzde iki ile beş arasında dar kalır. Kazancı artırmak için yamalar dizilere dönüştürülür. Köşeleri kesmek veya iki noktadan beslemek gibi yöntemlerle dairesel polarizasyon elde edilebilir; bu, uydu ve GNSS alıcılarında gerekli olur.

### 07.3 — Horn, Reflektör ve Lens Antenler _(0:45)_

Geniş bantlı yüksek kazanç gerektiğinde horn ve reflektör antenler devreye girer. Horn, dalga kılavuzunun ağız kısmını açarak elektromanyetik alanı serbest uzaya yumuşakça uyumlar. Parabolik reflektör ise besleme hornundan gelen küresel dalgayı düzlemsel bir dalga cephesine dönüştürür. Kazanç yaklaşık verim çarpı pi D bölü lambda'nın karesidir. Örneğin on iki gigahertzde, dalga boyu iki buçuk santimetreyken bir virgül iki metrelik çanak, yüzde altmış beş verimle yaklaşık kırk bir virgül yedi dBi kazanç verir. Odak uzaklığının çap oranı, besleme tarafından aydınlatılma düzenini belirler; taşma ve kenar zayıflaması arasında denge kurulur. Cassegrain ve ofset çanaklar beslemeyi gölgelemeden daha temiz desen elde eder.

### 07.4 — Helisel, Spiral ve Geniş Bant Antenler _(0:45)_

Helisel anten, silindir etrafına sarılmış iletken bir sarmaldan oluşur. Eksenel modda çevre uzunluğu yaklaşık bir dalga boyu, sarım adımı çeyrek dalga boyu seçilir; bu modda anten dairesel polarizasyonlu, geniş bantlı ve on ile on beş dBi kazançlı olur. Uydu ve telemetri bağlantılarında yönelim ve dairesel polarizasyon avantajı nedeniyle sıkça tercih edilir. Log-periyodik antenler ise farklı uzunluklardaki dipol elemanlarını bir omurga üzerinde birleştirerek çok oktavlık bant genişliği sağlar. Spiral ve Vivaldi antenler geniş bantlı, düzlemsel yapılarıyla radar ve elektronik harp uygulamalarında görülür. Bu antenlerin ortak özelliği, geometrik ölçekleme sayesinde frekans değişimine dayanıklı olmalarıdır.

### 07.5 — Fazlı Diziler ve AESA _(0:48)_

Fazlı dizi antenler, çok sayıda küçük ışıma elemanını tek bir anten gibi birleştirir. Pasif dizilerde tek bir verici güç yükselteci ortak bir dağıtım ağıyla elemanlara dağıtılır ve her elemanda yalnızca faz kaydırıcı bulunur. Aktif elektronik taramalı dizi, kısaca AESA, bunun ötesine geçer: her elemanın kendi verici-alıcı modülü vardır. Böylece hüzme mekanik hareket olmadan mikrosaniyeler içinde taranır, aynı anda birden çok hüzme oluşturulabilir ve istenmeyen yönlere sıfırlar yerleştirilebilir. Galyum nitrür gibi geniş bant aralıklı yarı iletkenler yüksek güç ve verim sağlar. Bedeli ise eleman başına maliyet, ısı yönetimi ve karmaşık kalibrasyondur. AESA'lar modern radarların, uydu terminallerinin ve beşinci nesil baz istasyonlarının omurgasıdır.

### Mini Test — Bölüm 07

**S1. Yagi-Uda anteninde yönlendirici (director) elemanların işlevi nedir?**

- A) Besleme empedansını düşürmek
- B) Işımayı ileri yönde odaklayarak kazancı artırmak
- C) Dairesel polarizasyon üretmek
- D) Alıcı gürültüsünü azaltmak

**Doğru cevap:** B — Işımayı ileri yönde odaklayarak kazancı artırmak

**Açıklama:** Yagi-Uda’da tahrikli elemanın arkasındaki yansıtıcı (reflector) geri ışımayı bastırır, önündeki yönlendiriciler ise dalgayı ileri doğru odaklar. Eleman sayısı ve aralıkları arttıkça kazanç yükselir, bant genişliği daralır.

**S2. Parabolik çanağın çapı iki katına çıkarılırsa, aynı frekansta kazancı yaklaşık kaç dB artar?**

- A) 3 dB
- B) 6 dB
- C) 10 dB
- D) 12 dB

**Doğru cevap:** B — 6 dB

**Açıklama:** Kazanç G = η(πD/λ)² olduğundan D iki katına çıkınca G dört katına çıkar; 10 log₁₀(4) ≈ 6,02 dB artış olur. Hüzme genişliği de yaklaşık yarıya iner.

---

## Bölüm 08 — Yayılım ve Link Bütçesi

_YAYILIM & LİNK BÜTÇESİ_

### 08.1 — Friis Denklemi ve Serbest Uzay Yol Kaybı _(0:49)_

Friis denklemi, serbest uzayda iki anten arasındaki alınan gücü verir: alınan güç eşittir verici gücü çarpı iki anten kazancı çarpı lambda bölü dört pi d'nin karesi. Bu orandaki dört pi d bölü lambda karesi yol kaybıdır; desibel cinsinden otuz iki virgül kırk dört artı yirmi logaritma d kilometre artı yirmi logaritma f megahertz olarak yazılır. Örneğin iki virgül dört gigahertzde yüz metrede yol kaybı seksen desibeldir. Yirmi dBm verici gücü ve her biri iki dBi kazançlı antenlerle alınan güç eksi elli altı dBm'e düşer. Mesafe iki katına çıkınca kayıp altı desibel artar; frekans da iki katına çıkarsa yine altı desibel eklenir. Friis uzak alanda geçerlidir; gerçek ortamlarda ek kayıplar hesaba katılır.

### 08.2 — Fresnel Bölgeleri ve Görüş Hattı _(0:50)_

İki anten arasındaki görüş hattı boş olsa bile yeryüzeyi ve engeller dalgayı etkiler. Fresnel bölgeleri, bir noktadan diğerine giden dalganın etrafındaki elipsoidal hacimlerdir. İlk Fresnel yarıçapı, lambda çarpı d bir çarpı d iki bölü d bir artı d iki'nin kareköküne eşittir. Sağlıklı bağlantı için ilk bölgenin en az yüzde altmışı açık kalmalıdır. Örneğin beş kilometrelik bir hatta, orta noktada beş virgül sekiz gigahertzde ilk yarıçap sekiz metredir; yüzde altmışı dört virgül sekiz metredir. Dünyanın eğriliği de hesaba katılmalıdır: etkin yarıçap dört bölü üç alındığında orta noktadaki kabartı, kilometre cinsinden d bir çarpı d iki'nin yaklaşık sıfır virgül sıfır elli dokuz katıdır. Yetersiz açıklık kırınım kaybı yaratır; bu yüzden kuleler yükseltilir.

### 08.3 — Atmosfer, Yağmur ve Çoklu Yol _(0:52)_

Gerçek atmosfer, ideal serbest uzayın çok ötesinde kayıplar ekler. Su buharı yirmi iki gigahertz civarında, oksijen ise altmış gigahertz civarında güçlü soğurma çizgileri oluşturur; bu yüzden altmış gigahertz kısa menzilli yüksek hızlı bağlantılar için ilginçtir. Yağmur zayıflaması frekansla birlikte hızla artar; yirmi sekiz gigahertzde yirmi beş milimetre saatlik yağışta kilometre başına yaklaşık dört virgül altı desibel, yüz milimetre saatlik sağanakta on yedi virgül yedi desibel kayıp beklenir. Milimetre dalga bağlantıları bu yüzden kısa menzilli ve yüksek marjlı tasarlanır. Çoklu yol yansımaları ise sinyal genliğinde ve fazında hızlı dalgalanmalara, yani sönümlenmeye yol açar. Rayleigh ve Rician dağılımları bu sönümlenmeyi modeller; çeşitleme ve yönlü antenler etkiyi azaltır.

### 08.4 — Link Bütçesi ve Polarizasyon _(0:50)_

Link bütçesi, vericideki güçten alıcıdaki sinyal-gürültü oranına kadar bütün kazanç ve kayıpların tek bir tabloda toplanmasıdır. Verici gücüne anten kazancı eklenir, besleme ve filtre kayıpları çıkarılır; serbest uzay kaybı, atmosfer ve yağmur zayıflaması düşülür; alıcı anten kazancı ve kayıpları eklenir. Örneğin üç buçuk gigahertzde bir kilometre için yol kaybı yüz üç virgül üç desibeldir; otuz dBm verici, on iki dBi verici anteni, iki desibel kayıp ve sıfır dBi alıcı anteniyle alınan güç eksi altmış üç virgül üç dBm olur. Yüz megahertz bantta yedi desibel gürültü sayısıyla gürültü tabanı eksi seksen yedi dBm, SNR ise yirmi üç virgül yedi desibeldir. Polarizasyon uyumsuzluğu ek kayıp getirir; hedef marj genellikle on beş-yirmi desibeldir.

### Mini Test — Bölüm 08

**S1. 2,4 GHz’de 100 m serbest uzay yol kaybı yaklaşık kaç dB’dir?**

- A) 68 dB
- B) 80 dB
- C) 92 dB
- D) 104 dB

**Doğru cevap:** B — 80 dB

**Açıklama:** FSPL = 32,44 + 20 log₁₀(0,1 km) + 20 log₁₀(2400 MHz) = 32,44 − 20 + 67,60 ≈ 80,04 dB. Aynı anten kazançlarıyla 20 dBm verici gücü −56,0 dBm alınan güce karşılık gelir.

**S2. Görüş hattı bağlantısında sağlıklı bir Fresnel açıklığı için ne önerilir?**

- A) İlk Fresnel bölgesinin en az %60’ı engelsiz kalmalıdır
- B) İlk Fresnel bölgesinin tamamı engellerle dolu olmalıdır
- C) Yalnızca görüş çizgisinin kendisi açık olması yeterlidir
- D) Üçüncü Fresnel bölgesinin %20’si açık olmalıdır

**Doğru cevap:** A — İlk Fresnel bölgesinin en az %60’ı engelsiz kalmalıdır

**Açıklama:** Tipik kural, birinci Fresnel bölgesinin en az %60’ının (Fresnel yarıçapının %60’ı) engelsiz kalmasıdır. Bu açıklık sağlanmazsa kırınım kaybı hızla büyür; ayrıca dünyanın eğriliği ve bitki örtüsü için ek pay bırakılır.

---

## Bölüm 09 — Gürültü, Alıcı ve Verici

_GÜRÜLTÜ & ALICI-VERİCİ_

### 09.1 — Termal Gürültü ve Gürültü Sayısı _(0:49)_

Her iletken, sıcaklığı sıfırın üzerinde olduğu sürece elektronların rastgele ısıl hareketi nedeniyle gürültü üretir. Oda sıcaklığında bu gürültünün güç spektral yoğunluğu boltzmann sabiti çarpı sıcaklıktır ve desibel cinsinden hertz başına eksi yüz yetmiş dört dBm'e, yani k T B'ye eşittir. Bir yükseltecin eklediği gürültü, gürültü sayısı F ile ifade edilir: girişteki sinyal-gürültü oranının çıkıştakine bölümü. Desibel cinsinden gürültü sayısı, NF eşittir on log F'dir. Eşdeğer gürültü sıcaklığı T e eşittir F eksi bir çarpı T sıfırdır; üç desibel NF yaklaşık iki çarpı gürültü gücü ve iki yüz seksen dokuz kelvin eşdeğer sıcaklık demektir. Yirmi megahertz bant genişliğinde üç desibel NF ile gürültü tabanı eksi doksan sekiz dBm olur.

### 09.2 — Kaskad Gürültü (Friis) ve LNA _(0:47)_

Bir alıcı zincirinin toplam gürültüsü Friis formülüyle hesaplanır: toplam F eşittir F bir artı F iki eksi bir bölü G bir artı F üç eksi bir bölü G bir G iki, diye devam eder. Buradaki G'ler doğrusaldır, yani desibel kazançların on üzeri bölü on alınmış hâlidir. Formülün mesajı nettir: ilk katın gürültüsü ve kazancı toplamı belirler. Örneğin on beş desibel kazançlı, bir virgül iki desibel NF'li bir LNA'nın ardından yedi desibel NF'li karıştırıcı ve dört desibel NF'li ara frekans yükselteci gelirse toplam NF yaklaşık bir virgül altı desibel kalır. Oysa LNA'dan önce üç desibel kayıplı kablo toplam NF'yi dört buçuk desibele çıkarır. Bu yüzden LNA mümkün olduğunca antene yakın yerleştirilir.

### 09.3 — Doğrusalsızlık: P1dB, IP3 ve Dinamik Aralık _(0:50)_

Yükselteç küçük sinyallerde doğrusal çalışır, çıkış gücü arttıkça sıkışır. Kazancın bir desibel düştüğü noktaya bir desibel sıkışma noktası denir. İki tonlu testte f bir ve f iki sinyalleri, üçüncü mertebeden iki f bir eksi f iki ve iki f iki eksi f bir bozulma ürünleri üretir. Bu ürünlerin gücü girişin küpüyle büyür; yani girişteki her desibel artışa üç desibel yükselir. Giriş üçüncü kesişim noktası IIP3, bu doğrunun temel tonla kesiştiği giriş gücüdür; OIP3 eşittir IIP3 artı kazanç. Spurious-free dinamik aralık, üçüncü mertebeden bozulma gürültü tabanına ulaşana kadarki aralıktır: IIP3 eksi gürültü tabanının üçte ikisi. Örneğin on dBm IIP3 ve eksi yüz dBm tabanla yetmiş üç virgül üç desibel bulunur.

### 09.4 — Alıcı-Verici Mimarisi ve Verimlilik _(0:50)_

Alıcı mimarileri, anten sinyalini işlenebilir bir ara frekansa taşımak için farklı yollar izler. Süperheterodin alıcıda sinyal önce ara frekansa indirilir; filtreleme ve yükseltme tek frekansta yapılır, ancak ayna frekansı ve hayalet sinyaller bastırılmalıdır. Doğrudan çevrim alıcıda sinyal tabana indirilir; daha az bileşen kullanır ama yerel osilatör sızıntısı ve I/Q dengesizliği doğurur. Duyarlılık, gürültü tabanı artı gürültü sayısı artı istenen minimum SNR'ye eşittir. Örneğin iki yüz kilohertz bantta beş desibel NF ve on desibel SNR ile duyarlılık yaklaşık eksi yüz altı dBm'dir. Vericide A, AB, B, C ve anahtarlamalı D, E, F sınıfı güç yükselteçleri verim ile doğrusallık arasında farklı dengeler kurar; modern sistemler dijital ön bozulmayla verimi artırır.

### Mini Test — Bölüm 09

**S1. Oda sıcaklığında (290 K) termal gürültünün güç spektral yoğunluğu yaklaşık nedir?**

- A) −114 dBm/Hz
- B) −174 dBm/Hz
- C) −98 dBm/Hz
- D) −204 dBm/Hz

**Doğru cevap:** B — −174 dBm/Hz

**Açıklama:** kTB = 10 log₁₀(1,38×10⁻²³ × 290 × 1) ≈ −203,97 dBW/Hz = −173,97 dBm/Hz ≈ −174 dBm/Hz. 20 MHz bant genişliğinde bu taban 73 dB yükselir; üzerine NF eklenir.

**S2. Friis kaskad gürültü formülüne göre bir alıcı zincirinin toplam gürültü sayısını en çok hangisi belirler?**

- A) Son katın kazancı
- B) İlk katın gürültüsü ve kazancı
- C) Toplam güç tüketimi
- D) Antenin fiziksel boyu

**Doğru cevap:** B — İlk katın gürültüsü ve kazancı

**Açıklama:** F = F1 + (F2−1)/G1 + (F3−1)/(G1G2) + … ifadesinde ikinci ve sonraki katların gürültü katkısı önceki kazançlarla bölünür. Bu yüzden düşük NF’li ve yeterli kazançlı bir LNA ilk kata konur; ondan önceki kablo kaybı NF’yi doğrudan bozar.

---

## Bölüm 10 — Mikrodalga ve Yeni Sınırlar

_MİKRODALGA & YENİ SINIRLAR_

### 10.1 — Mikroşerit ve Planar Hatlar _(0:49)_

Mikroşerit, dielektrik tabakanın bir yüzünde iletken şerit, diğer yüzünde toprak düzlemi olan planardır. Alanın bir kısmı dielektrikte, bir kısmı havada ilerlediği için etkin dielektrik sabiti iki ortam arasında bir değer alır ve yaklaşık olarak epsilon artı bir bölü iki artı farkın yarısı çarpı on iki h bölü w'nin kareköküyle hesaplanır. Şerit genişliğinin tabaka kalınlığına oranı karakteristik empedansı belirler: FR-4 üzerinde elli ohm için genişlik kalınlığın yaklaşık bir virgül dokuz katıdır. Mikroşerit kayıpları iletken kaybı, dielektrik kaybı ve ışıma kaybından oluşur. Köşe dönüşleri, geçiş delikleri ve toprak düzlemindeki süreksizlikler empedans bozulmalarına yol açar. Koplanar dalga kılavuzu ve şerit hat gibi diğer planar yapılar yüksek frekansta farklı avantajlar sunar.

### 10.2 — Dalga Kılavuzları ve Modlar _(0:49)_

Dalga kılavuzu, metal boru içinde dalganın yansıyarak ilerlediği dağıtılmış bir iletim hattıdır. Dikdörtgen kılavuzda en düşük mod olan TE on'un kesim frekansı ışık hızı bölü iki çarpı genişliktir. WR-90 kılavuzunun yirmi iki virgül seksen altı milimetrelik genişliği için kesim frekansı altı virgül elli altı gigahertzdir; tek modlu aralık on üç virgül bir gigahertze uzanır, önerilen bant sekiz virgül iki ile on iki virgül dört gigahertz arasıdır. Kesim frekansının üzerinde kılavuz dalga boyu, serbest uzay dalga boyu bölü karekök bir eksi kesim bölü frekans karesidir. Örneğin on gigahertzde otuz milimetrelik dalga boyu yaklaşık otuz dokuz virgül sekiz milimetreye uzar. Kılavuzlar yüksek güç ve düşük kayıp isteyen radar ve uydu sistemlerinde kullanılır.

### 10.3 — Metamalzeme, DGS ve Yapısal Yüzeyler _(0:50)_

Metamalzemeler, doğada bulunmayan elektromanyetik özellikleri yapay birim hücrelerle elde eden yapılardır. Veselago'nun bin dokuz yüz altmış sekizdeki öngörüsüne göre dielektrik sabiti ve manyetik geçirgenliği aynı anda negatif olan bir ortamda kırılma negatif olur ve faz hızı ters yöne bakar. Pendry'nin halka rezonatörleri ve ince tellerden oluşan yapılar bu fikri mikrodalgada deneysel olarak gösterdi. Günümüzde metamalzemeler; fazlı yüzeyler, yeniden yapılandırılabilir akıllı yüzeyler, elektromanyetik bant aralığı yapıları ve anten miniaturizasyonunda kullanılıyor. Ancak dar bant genişliği, kayıplar, üretim toleransları ve maliyet hâlâ önemli kısıtlar. Yapısal yüzeyler, özellikle altı gigahertz ve üzeri bantlarda baz istasyonu kapsamasını iyileştirmek için aktif olarak araştırılıyor.

### 10.4 — Milimetre Dalga, Terahertz ve Fotonik _(0:51)_

Otuz gigahertz ile üç yüz gigahertz arasındaki milimetre dalgalar, on kat daha küçük antenler ve çok geniş bant genişliği vaat eder. Yüz gigahertz ile on terahertz arasındaki bölge ise terahertz boşluğu olarak bilinir; klasik elektronik bu frekanslarda güç üretmekte, optik yöntemler ise verimli tespitte zorlanır. Yüksek frekansın bedeli yol kaybıdır: yüz kırk gigahertzde bir kilometrelik serbest uzay kaybı yüz otuz beş virgül dört desibeldir. Atmosferde yüz kırk ve iki yüz yirmi gigahertz civarında göreli geçirgen pencereler bulunur. Fotonik destekli terahertz kaynaklar, UTC fotodiyotlar ve yonga üstü antenler bu boşluğu doldurmaya çalışıyor. Terahertz; yüksek çözünürlüklü görüntüleme, madde analizi, algılama-iletişim birleşimi ve altıncı nesil araştırmalarında öne çıkıyor.

### Mini Test — Bölüm 10

**S1. Genişliği 22,86 mm olan WR-90 dikdörtgen dalga kılavuzunda TE10 modunun kesim frekansı yaklaşık nedir?**

- A) 3,28 GHz
- B) 6,56 GHz
- C) 13,1 GHz
- D) 22,9 GHz

**Doğru cevap:** B — 6,56 GHz

**Açıklama:** TE10 için fc = c/(2a) = 3×10⁸ / (2 × 0,02286) ≈ 6,56 GHz. Tek modlu bant fc ile 2·fc (13,1 GHz) arasındadır; WR-90 için önerilen çalışma bandı 8,2–12,4 GHz’dir.

**S2. Mikroşerit hatta tabaka kalınlığı sabitken iletken şerit genişliği artırılırsa karakteristik empedans nasıl değişir?**

- A) Artar
- B) Azalır
- C) Değişmez
- D) Önce artar, sonra sabit kalır

**Doğru cevap:** B — Azalır

**Açıklama:** Şerit genişledikçe birim uzunluk başına kapasite artar; kayıpsız yaklaşımda Z0 ≈ √(L/C) olduğundan karakteristik empedans düşer. Bu yüzden 50 Ω’luk hat, 75 Ω’luk hatta göre daha geniştir.

---

## Bölüm 11 — RF Ölçümü: VNA, Spektrum, Saha

_RF ÖLÇÜMÜ_

### 11.1 — VNA ile Ölçüm: S11, S21 ve Smith İzi _(0:49)_

Vektör ağ analizörü, iki kapılı bir devrenin S parametrelerini frekansa göre ölçen en temel RF cihazıdır. Ekranında logaritmik büyüklük, faz, Smith chart ve VSWR gibi farklı gösterimler arasında geçiş yapılabilir. Örneğin eksi on altı desibel S on bir, yansıma katsayısı sıfır virgül yüz elli sekiz, VSWR bir virgül otuz sekiz ve dönüş kaybı on altı desibel demektir. S yirmi bir eğrisi ise eksi bir virgül iki desibel ekleme kaybını gösterir. Doğru ölçüm için ölçüm düzlemine kadar kalibrasyon yapılmalı, kablolar sabit tutulmalı, ara bant genişliği ve ortalama doğru seçilmelidir. Zaman alanı geçitleme, bir konektördeki yansımayı devreninkinden ayırmak için kullanılabilir. Ölçüm sonrası verinin referans empedansı ve koşulları kaydedilmelidir.

### 11.2 — Spektrum Analizörü ve Sinyal İzleme _(0:49)_

Spektrum analizörü, sinyalin genliğini frekansın fonksiyonu olarak gösteren süpürücü bir alıcıdır. Yerel osilatör bir bant filtresini frekans boyunca kaydırır ve her noktada gücü algılar. Çözünürlük bant genişliği RBW ne kadar küçükse gürültü tabanı o kadar düşer: gürültü tabanı yaklaşık eksi yüz yetmiş dört artı on log RBW artı gürültü sayısıdır. On kilohertz RBW ve yirmi desibel gürültü sayısıyla bu değer eksi yüz on dört dBm olur. Giriş zayıflatıcısı büyük sinyalleri bastırır ama gürültü tabanını yükseltir. Spektrum analizörüyle taşıyıcı gücü, harmonikler, istenmeyen yayınlar, bant dışı emisyon, komşu kanal gücü ve faz gürültüsü ölçülür. Su düşümü kaydı ise zamanla değişen sinyalleri izlemek için kullanılır.

### 11.3 — SDR, Sinyal Jeneratörü ve Dijital Ölçüm _(0:51)_

Yazılım tanımlı radyo, anten sinyalini bir tuner ve yükselteçten geçirip analog-dijital çeviriciyle örnekledikten sonra bütün demodülasyon ve filtrelemeyi sayısal işaretçide yapan esnek bir alıcı mimarisidir. Dinamik aralık, IIP3, görüntü bastırma ve saat jitteri başarımı belirleyen temel parametrelerdir. Laboratuvarda sinyal jeneratörü bilinen bir test sinyali üretmek için kullanılır: sürekli dalga, süpürme, iki tonlu sinyal veya gürültü ekleyebilir. Güç ölçer ve frekans sayacı ise seviye ve frekansı bağımsız olarak doğrular. Örneğin jeneratörle eksi yirmi dBm giriş verip çıkışta sıfır dBm ölçmek yirmi desibel kazanç demektir. Ölçüm belirsizliği kablolar, adaptörler ve cihaz kalibrasyonu ile birlikte raporlanmalı; ölçüm sistemi doğrulanmadan yeni tasarım değerlendirilmemelidir.

### 11.4 — Saha Ölçümü, EMC Ön Uyum ve Standartlar _(0:57)_

Sahada RF ölçümü, laboratuvar koşullarının dışında anten, kablo, güç kaynağı ve çevresel girişimle birlikte çalışmayı gerektirir. Yakın alan probları bir kartın hangi bölgesinden ışıma yaptığını bulmak için taranır; LISN ise güç hattındaki iletken emisyonları ölçer. Yasal uyumluluk testleri CISPR 32 sınır çizgilerine göre yarı yankısız odada veya açık saha test sahasında yapılır. Ön uyumluluk için spektrum analizörü, anten faktörü ve yakın alan problarıyla erken ölçüm geliştirme maliyetini düşürür. Bağışıklık testlerinde IEC 61000-4-2 elektrostatik deşarj, IEC 61000-4-3 ışıyan alan ve IEC 61000-4-4 hızlı geçici darbe standartları devreye girer. Ekranlama, ferrit boncuklar, toprak düzeni ve filtreleme tipik düzeltme araçlarıdır. Ölçümü tekrarlanabilir yapan belirsizlik bütçesi ve standart prosedürdür.

### Mini Test — Bölüm 11

**S1. Spektrum analizöründe RBW (çözünürlük bant genişliği) 10 kat azaltılırsa görüntülenen ortalama gürültü tabanı yaklaşık nasıl değişir?**

- A) 10 dB yükselir
- B) 10 dB düşer
- C) 3 dB düşer
- D) Değişmez

**Doğru cevap:** B — 10 dB düşer

**Açıklama:** Gürültü tabanı ≈ −174 + 10 log₁₀(RBW) + NF dBm ifadesiyle değişir. RBW on kat azalınca 10 log₁₀(0,1) = −10 dB olur; ancak bu, süpürme süresini uzatır çünkü her noktada daha dar bir filtre taranır.

**S2. IEC 61000-4-2 standardı hangi bağışıklık testini tanımlar?**

- A) Işıyan RF alan bağışıklığı
- B) Elektrostatik deşarj (ESD) bağışıklığı
- C) Hızlı geçici darbe (EFT) bağışıklığı
- D) Gerilim düşmesi ve kesintisi

**Doğru cevap:** B — Elektrostatik deşarj (ESD) bağışıklığı

**Açıklama:** IEC 61000-4-2 elektrostatik deşarj bağışıklık testini tanımlar; tipik seviyeler temas deşarjı 4–8 kV ve hava deşarjı 8–15 kV’tur. Işıyan RF alan 61000-4-3, EFT ise 61000-4-4 standardındadır.

---

## Bölüm 12 — Modern RF: 5G, AESA, Uydu

_MODERN RF_

### 12.1 — Hüzme Şekillendirme ve Massive MIMO _(0:49)_

Hüzme şekillendirme, anten dizisindeki her elemanın genlik ve fazını ayarlayarak ışıma desenini istenen kullanıcılara yöneltmektir. Analog hüzme şekillendirme tek bir RF zinciriyle faz kaydırıcılar kullanır; dijital hüzme şekillendirme her elemana kendi verici-alıcı zincirini verir ve çok daha esnek çok kullanıcılı MIMO sağlar. Hibrit mimari, maliyet ve karmaşıklığı dengelemek için alt diziler oluşturur. Massive MIMO adı verilen sistemlerde baz istasyonunda altmış dört verici-alıcı kanalı ve yüzlerce anten elemanı bulunur. Yarım dalga aralıklı iki yüz elli altı elemanlı ideal bir dizi, tek elemana göre yirmi dört desibel dizi kazancı ekler; tipik bir yama elemanıyla toplam kazanç otuz dBi civarına çıkar. Bu kazanç, milimetre dalganın yüksek yol kaybını dengelemek için hayati önemdedir.

### 12.2 — AESA ve Elektronik Tarama _(0:52)_

Aktif elektronik taramalı dizi, kısaca AESA, her anten elemanının arkasına yerleştirilmiş küçük bir verici-alıcı modülü kullanır. Her modül kendi faz kaydırıcısı, zayıflatıcısı, güç yükselteci, düşük gürültülü yükselteci ve koruma devresine sahiptir. Böylece hüzme mekanik kısım olmadan, mikrosaniyeler içinde istenen yöne döndürülür; hatta birden fazla hüzme eşzamanlı oluşturulabilir. Galyum nitrür transistörler yüksek güç yoğunluğu ve düşük gürültü sağlayarak modül sayısını artırır. Dizi ayrıca girişim yönlerine adaptif sıfırlar koyabilir ve düşük olasılıklı kesişme sağlayan dalga biçimleri üretebilir. Bunun bedeli yüksek maliyet, karmaşık güç dağıtımı ve ciddi ısı yönetimidir. AESA; uçak radarlarından deniz platformlarına, hava savunmadan uydu terminallerine kadar geniş bir alanda oyun değiştirici olmuştur.

### 12.3 — Uydu Haberleşmesi _(0:45)_

Uydu yer istasyonları yer ile uzay arasındaki bağlantıyı anten, yükselteç, çevirici ve modem zinciriyle kurar. Yörünge seçimi bütçeyi doğrudan etkiler: yer sabit yörüngede uydu otuz beş bin yedi yüz seksen altı kilometre uzaktadır; gidiş-dönüş gecikmesi yalnızca yayılma için iki yüz otuz dokuz milisaniyeyi bulur. Alçak yörünge uyduları beş yüz elli kilometrede gecikmeyi birkaç milisaniyeye indirir ama çok sayıda uydu ve hızlı el değiştirme gerektirir. On iki gigahertzde serbest uzay kaybı yer sabit yörüngede iki yüz beş, alçak yörüngede yüz altmış dokuz desibeldir. Örneğin elli beş dBW EIRP'li uydu ve kırk bir dBi kazançlı çanakla alınan güç eksi yetmiş sekiz dBm olur; yirmi yedi megahertz bantta yirmi desibel SNR elde edilir.

### 12.4 — RF'in Geleceği: 6G, RIS ve Sentez _(0:53)_

RF mühendisliğinin geleceği daha yüksek frekanslar, daha akıllı yüzeyler ve yazılımla tanımlanmış radyolardan geçiyor. Altıncı nesil araştırmaları yüz gigahertz üzeri, fotonik destekli vericiler, yeniden yapılandırılabilir akıllı yüzeyler ve yapay zekâ destekli hava arayüzleri; aynı zamanda algılama ve iletişimin birleşimini hedefliyor. Ancak hangi frekans veya algoritma olursa olsun temel sorular değişmiyor: yansıma katsayısı nedir, hat uyumlu mu, S parametreleri ne diyor, anten deseni nereye bakıyor, link bütçesi yeterli mi, gürültü tabanı nerede ve ölçümümüz güvenilir mi? Bu derste başladığımız yolculuk iletim hattındaki yansımadan Smith chart'taki noktaya, oradan dizi faktörüne ve link bütçesine uzanıyordu. Şimdi laboratuvarlarla sezginizi pekiştirme vakti: iyi bir RF mühendisi önce ölçer, sonra hesaplar ve her zaman marj bırakır.

### Mini Test — Bölüm 12

**S1. Yarım dalga aralıklı 256 elemanlı ideal bir doğrusal dizide dizi faktörü kazancı tek elemana göre yaklaşık kaç dB’dir?**

- A) 6 dB
- B) 12 dB
- C) 24 dB
- D) 48 dB

**Doğru cevap:** C — 24 dB

**Açıklama:** Düzgün uyarımlı N elemanlı dizide dizi faktörü kazancı 10 log₁₀(N) dB’dir: 10 log₁₀(256) = 24,08 dB. Buna tek elemanın kendi kazancı (örneğin yama için ~5–7 dBi) eklenir.

**S2. Yer sabit yörüngedeki (35.786 km) bir uydunun yalnızca yayılma gecikmesiyle oluşan gidiş-dönüş süresi yaklaşık nedir?**

- A) 12 ms
- B) 47 ms
- C) 239 ms
- D) 1,2 s

**Doğru cevap:** C — 239 ms

**Açıklama:** RTT = 2d/c = 2 × 35 786 000 / 299 792 458 ≈ 0,2387 s ≈ 239 ms. Alçak yörüngede 550 km için bu süre yaklaşık 3,7 ms’dir; gerçek uçtan uca gecikmeye işleme ve kuyruk süreleri de eklenir.

---

