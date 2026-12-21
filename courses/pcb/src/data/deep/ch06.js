export default String.raw`
<h3>Diferansiyel sinyalin fiziği: iki mod, iki empedans</h3>
<p>Diferansiyel çift, aynı genlikte ve zıt yönde sürülen iki iletim hattından oluşur. Bu çiftin davranışını anlamak için gerilimleri iki dik bileşene ayırırız: iki hattın farkı <strong>diferansiyel mod</strong>, ortalaması ise <strong>ortak mod</strong>’dur.</p>

<div class="fcard">
  <span class="flabel">MOD AYRIŞTIRMA</span>
  <div class="fmath">$$V_{\text{diff}} = V_+ - V_-,\qquad V_{\text{cm}} = \frac{V_+ + V_-}{2}$$</div>
  <p>Alıcı yalnızca <span class="inline-math">$V_{\text{diff}}$</span>’i ölçer; her iki hatta aynı yönde binen gürültüyü (ortak mod) çıkarma işlemiyle yok eder. Çiftin uçları arasından görülen empedans <span class="inline-math">$Z_{\text{diff}} = 2Z_{\text{odd}}$</span>, her izin toprağa karşı empedansı ise tek uçlu empedans <span class="inline-math">$Z_0$</span>’dır. Simetrik bir çiftte ortak mod ve diferansiyel mod birbirine karışmaz; uzunluk farkı, farklı via sayısı veya asimetrik referans düzlemi bu dikliği bozar ve diferansiyel enerjinin bir kısmını ortak moda, yani ışıyan gürültüye dönüştürür.</p>
</div>

<p>Karmaşık mod analizinde <span class="inline-math">$Z_{\text{odd}}$</span> (her hattın diğerinin zıt işaretli uyarmasıyla gördüğü empedans) ve <span class="inline-math">$Z_{\text{even}}$</span> (aynı işaretli uyarma) kullanılır. Kenardan kuplajlı bir çiftte öz empedans <span class="inline-math">$Z_{\text{self}}$</span> ve karşılıklı empedans <span class="inline-math">$Z_m$</span> için <span class="inline-math">$Z_{\text{odd}} = Z_{\text{self}} - Z_m$</span>, <span class="inline-math">$Z_{\text{even}} = Z_{\text{self}} + Z_m$</span> yazılır; dolayısıyla <span class="inline-math">$Z_{\text{diff}} = 2(Z_{\text{self}} - Z_m)$</span>. İzler yakınlaştıkça karşılıklı kuplaj <span class="inline-math">$Z_m$</span> arttığı için <span class="inline-math">$Z_{\text{odd}}$</span> ve <span class="inline-math">$Z_{\text{diff}}$</span> düşer. Bu, sahnedeki yaklaşık bağıntının fiziksel nedenidir.</p>

<h3>Yayılma gecikmesi ve uzunluk eşleme</h3>
<p>Bir iletim hattında sinyalin birim uzunluk başına gecikmesi dielektrik sabitiyle belirlenir: <span class="inline-math">$t_{pd} = \sqrt{\varepsilon_{\text{eff}}}/c$</span>. FR-4 üzerinde mikroşeritte <span class="inline-math">$\varepsilon_{\text{eff}} \approx 3{,}22$</span> için 5,99 ps/mm, striplinede <span class="inline-math">$\varepsilon_r = 4{,}3$</span> için 6,92 ps/mm alınır. Yaklaşık 6–7 ps/mm değerini akılda tutmak saha hesaplarının çoğunu karşılar. İki iz arasındaki uzunluk farkı <span class="inline-math">$\Delta L$</span> doğrudan zaman kaymasına (skew) dönüşür:</p>

<div class="fcard">
  <span class="flabel">UZUNLUK FARKI → SKEW</span>
  <div class="fmath">$$\Delta t = \Delta L\cdot t_{pd},\qquad \Delta L_{\text{izin}} = \frac{\Delta t_{\text{izin}}}{t_{pd}}$$</div>
  <p>Örneğin <span class="inline-math">$t_{pd} = 6\;\text{ps/mm}$</span> ve kabul edilebilir skew 30 ps ise izin verilen uzunluk farkı 5 mm’dir. 100 ps’lik bir bütçe için bu değer 16,7 mm’ye çıkar. Yüksek hızlı standartlarda bu fark çoğu zaman 0,1–0,5 mm mertebesine sıkışır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 5 mm uzunluk farkı kaç ps skew yapar?</h4>
  <ol>
    <li>Mikroşerit çiftte <span class="inline-math">$\varepsilon_{\text{eff}} = 3{,}22$</span>: <span class="inline-math">$t_{pd} = 3{,}3356\times\sqrt{3{,}22} = 5{,}99\;\text{ps/mm}$</span>.</li>
    <li><span class="inline-math">$\Delta L = 5\;\text{mm}$</span> için <span class="inline-math">$\Delta t = 5\times5{,}99 = 29{,}9\;\text{ps}$</span>.</li>
    <li>USB 2.0 HS’te birim aralık (UI) <span class="inline-math">$1/480\;\text{Mbit/s} = 2{,}083\;\text{ns} = 2083\;\text{ps}$</span>’dir. 30 ps, UI’nin yaklaşık %1,4’ü kadar görünse de göz açıklığını ve ortak mod dönüşümünü doğrudan etkiler; pratikte çift içi eşleme onlarca pikosaneye sınırlanır.</li>
    <li>Aynı fark striplinede <span class="inline-math">$6{,}92\;\text{ps/mm}$</span> ile 34,6 ps olur; yani katman seçimi skew bütçesini de değiştirir.</li>
  </ol>
</div>

<h3>Meander (serpentine) deseni: kısa izi uzatmak</h3>
<p>Kısa kalan izi uzatmanın standart yolu, izi periyodik kıvrımlarla (meander/trombone) dolambaçlı yürütmektir. Ancak burada ince bir tuzak vardır: kıvrımın komşu kolları birbirine çok yakınsa iz kendi kendisiyle kuplaja girer; bu hem empedansı düşürür hem de eklenen uzunluğun gecikmeye katkısını beklenenden farklı kılar. İyi pratikte kıvrım kolları arasındaki boşluk iz genişliğinin en az 3–4 katı seçilir, kıvrım boyu kısa tutulur ve kıvrım bölgesinin altındaki referans düzlemi kesintisiz bırakılır. Diferansiyel çiftlerde iki izin kıvrımları simetrik (birlikte) yürütülür; tek izi ayrı kıvırmak çiftin kuplaj dengesini bozar.</p>

<h3>Via stub ve çeyrek dalga rezonansı</h3>
<p>Standart bir geçiş viası, sinyalin kullanmadığı katmanlardan geçmeye devam eder. Bu artık gövde <strong>via stub</strong> olarak adlandırılır ve açık uçlu bir iletim hattı gibi davranır. Stub’ın çeyrek dalga boyuna eşit olduğu frekansta açık uç, kaynak tarafında kısa devre gibi görünür ve aktarım eğrisinde (S21) derin bir çentik oluşur:</p>

<div class="fcard">
  <span class="flabel">STUB ÇEYREK DALGA REZONANSI</span>
  <div class="fmath">$$f_{\text{çentik}} \approx \frac{v}{4 L_{\text{stub}}} = \frac{c}{4\,L_{\text{stub}}\sqrt{\varepsilon_r}}$$</div>
  <p>2 mm uzunluğunda, FR-4 içinde (<span class="inline-math">$\varepsilon_r = 4{,}3$</span>) bir stub için <span class="inline-math">$f_{\text{çentik}} = 2{,}998\times10^8/(4\times0{,}002\times2{,}074) \approx 18{,}1\;\text{GHz}$</span>’tir. Stub 4 mm’ye çıkarsa çentik 9 GHz’e iner; 4 mm’lik bir stub 10G+ seri bağlantıyı doğrudan bozar.</p>
</div>

<p>Çözümler sırayla: stub’ı kontrollü derinlikte matkapla geri kesmek (<strong>back-drilling</strong>), yalnızca gerekli katmanlar arasında açılan <strong>mikro-via</strong>’lar veya gömülü via’larla HDI yapısı kullanmak, ya da sinyali ince prepreg çiftleri arasında tutarak stub uzunluğunu baştan kısa seçmektir. Back-drilling’de matkap ucu stub’ı tamamen kesmeye çalışırken sinyalin geçtiği katmana zarar vermemelidir; üreticinin derinlik toleransı (±0,1–0,2 mm) ve kalan artık stub bu hesaba katılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Stub çentik frekansı ve yansıma</h4>
  <ol>
    <li>8 katmanlı bir kartta via L1’den L3’e iniyor; kart kalınlığı 1,6 mm, sinyalin kullandığı kısım 0,4 mm, kalan stub 1,2 mm. Back-drill uygulanmazsa stub <span class="inline-math">$L = 1{,}2\;\text{mm}$</span>’dir.</li>
    <li>FR-4 içinde (stripline, <span class="inline-math">$\varepsilon_r = 4{,}3$</span>) çentik frekansı: <span class="inline-math">$f = c/(4L\sqrt{\varepsilon_r}) = 2{,}998\times10^8/(4\times1{,}2\times10^{-3}\times2{,}074) \approx 30{,}1\;\text{GHz}$</span>. Stub bu frekansta çeyrek dalga boyuna ulaşır ve açık ucu kaynak tarafında kısa devre gibi görünerek aktarımı çökertir. Daha kısa stub daha yüksek çentik frekansı demektir.</li>
    <li>Stub 2 mm olsaydı çentik 18,1 GHz’e, 4 mm olsaydı 9,05 GHz’e inerdi. 10.3 Gbps gibi bir hızda (Nyquist ≈ 5,15 GHz) 4 mm stub bant kenarına tehlikeli biçimde yaklaşır.</li>
    <li>Back-drilling ile stub 0,15 mm’ye indirilirse çentik <span class="inline-math">$\approx 241\;\text{GHz}$</span>’e taşınır; pratikte kullanılan bantta etkisi kalmaz.</li>
  </ol>
</div>

<h3>Sonlandırma: yansımayı söndürmek</h3>
<p>İletim hattının ucundaki yükün empedansı hattınkinden farklıysa gelen dalganın bir kısmı geri yansır. Yansıma katsayısı <span class="inline-math">$\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$</span>’dır; uç açıksa <span class="inline-math">$\Gamma = +1$</span>, kısa devreyse <span class="inline-math">$-1$</span>, uyumlu yükte sıfırdır. Yansıyan dalga kaynağa dönüp orada yeniden yansıyarak sıçramalar, halkalar ve gürültü trenleri yaratır. Üç temel sonlandırma ailesi vardır:</p>

<div class="fcard">
  <span class="flabel">SERİ VE PARALEL SONLANDIRMA</span>
  <div class="fmath">$$R_{\text{seri}} = Z_0 - R_{\text{out}},\qquad R_{\text{paralel}} = Z_0,\qquad R_1\parallel R_2 = Z_0$$</div>
  <p><strong>Seri sonlandırmada</strong> direnç sürücünün çıkışına konur; ilk yansıma kaynakta emilir, alıcı yansıtıcı (yüksek empedanslı) kalır ve dalga alıcıdan yansıyıp kaynağa dönünce söner. Düşük güç tüketir, tek yönlü ve noktadan noktaya hatlarda yaygındır. <strong>Paralel sonlandırmada</strong> direnç hattın alıcı ucunda toprağa (veya VTT’ye) bağlanır; her iki uç uyumlu olduğundan yansıma hiç oluşmaz ama sürekli güç tüketilir. <strong>Thevenin/AC sonlandırmada</strong> iki dirençle empedans ayarlanır, seri kondansatör DC akımını keser.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Seri sonlandırma direnci seçimi</h4>
  <ol>
    <li>Bir CMOS sürücünün etkin çıkış empedansı <span class="inline-math">$R_{\text{out}} \approx 22\;\Omega$</span>, hat empedansı <span class="inline-math">$Z_0 = 50\;\Omega$</span> olsun.</li>
    <li>İdeal seri direnç: <span class="inline-math">$R_s = 50 - 22 = 28\;\Omega$</span>. Standart E24 değerlerinden 27 Ω (toplam 49 Ω) veya 33 Ω (toplam 55 Ω, ±%10) seçilir; 27 Ω daha iyi uyum verir.</li>
    <li>Seri direnç + sürücü çıkış empedansı toplamı hat empedansına eşitken (27 + 22 ≈ 49 Ω ≈ 50 Ω) 3,3 V’luk bir darbe hatta girerken gerilim bölücü oranıyla yaklaşık yarıya düşer: hatta ~1,65 V’luk ilk dalga ilerler. Yüksek empedanslı alıcıda bu dalga hemen hemen tamamen yansıyıp iki katına çıkarak 3,3 V’a ulaşır. Bu yüzden seri sonlandırılmış hatlarda alıcıda ilk kenar yarı yükseklikte görünür (yarım adım), bir gidiş-dönüş sonra tam genliğe oturur.</li>
    <li>Yükte sonlandırma yapılıyorsa <span class="inline-math">$Z_L = 75\;\Omega$</span> için <span class="inline-math">$\Gamma = (75-50)/125 = 0{,}2$</span>, yansıyan genlik gelenin %20’sidir; 55 Ω için <span class="inline-math">$\Gamma = 0{,}048$</span>’dir.</li>
  </ol>
</div>

<h3>Göz diyagramı, jitter ve bütçe</h3>
<p>Yüksek hızlı bir seri bağlantının sağlığı, osiloskopta ardışık sembolleri birim aralık (UI) boyunca üst üste bindirerek oluşturulan <strong>göz diyagramı</strong> ile değerlendirilir. Gözün dikey açıklığı (yükseklik) gürültü ve girişim payını, yatay açıklığı (genişlik) ise zamanlama belirsizliğini yani <strong>jitter</strong>’ı gösterir. Standartların tanımladığı <em>göz maskesi</em> sinyalin içine girmemesi gereken yasak bölgedir. Jitter rastgele (RJ — ısıl gürültü, Gauss kuyruklu) ve deterministik (DJ — ISI, görev çevrimi bozulması DCD, periyodik gürültü PJ) bileşenlerden oluşur; toplam jitter bütçesinde bunlar karesel toplama ve doğrudan toplama kurallarıyla birleştirilir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: Diferansiyel çifti “iki ayrı 50 Ω iz” gibi düşünmek.</strong> Çiftin empedansı iki izin tek uçlu empedansının basit toplamı değildir; aralarındaki kuplaj <span class="inline-math">$s/h$</span> oranına bağlıdır. 50 Ω tek uçlu izlerle kurulan 100 Ω diferansiyel çift ancak uygun boşlukla (örneğin w 0,25 mm iken s ≈ 0,24 mm) sağlanır; boşluk değiştiğinde hedef empedans kayar. Ayrıca çifti birbirinden ayırıp farklı yollardan yürütmek (split pair) kuplajı koparır ve ortak mod dönüşümünü patlatır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Tasarımı bitirdikten sonra çift içi uzunluk farkını yalnızca rapora güvenmeden kontrol edin: EDA aracının “eşit uzunluk” sayacı bazen yalnızca bir katmandaki izi ölçer, via ekini veya farklı katman gecikmesini hesaba katmaz. Başlangıç ve bitiş noktalarını (pin/pad merkezleri) doğru tanımlayın, katman değişimi varsa her katmanın <span class="inline-math">$t_{pd}$</span> değerini ayrı ayrı çarpıp toplayın. Prototipte ölçüm için çiftin yakınına toprak test noktası koymak, TDR/diferansiyel prob ölçümünü çok kolaylaştırır.
</div>
`;
