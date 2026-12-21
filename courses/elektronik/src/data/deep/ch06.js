export default String.raw`
<h3>Küçük sinyal: eğrinin teğeti</h3>
<p>Bir yükselteç, çalışma noktası etrafında küçük bir salınımı büyütür. Transistörün akım-gerilim ilişkisi doğrusal olmadığı için sinyalin tamamını doğrudan analiz etmek zordur; bunun yerine Q noktasındaki teğet eğimle doğrusallaştırma yapılır. BJT’de bu eğim <span class="inline-math">$g_m=I_C/V_T$</span> iletkenliğini, MOSFET’te <span class="inline-math">$g_m=kV_{ov}$</span>’i verir. Küçük sinyal modeli, doğrusal olmayan cihazın yerine direnç ve bağımlı kaynaklardan oluşan bir eşdeğer koyar. Bu modelin geçerliliği sinyal genliğinin termal gerilim mertebesine göre küçük kalmasına bağlıdır.</p>

<div class="fcard">
  <span class="flabel">HİBRİT-π MODELİ</span>
  <div class="fmath">$$g_m=\frac{I_C}{V_T},\qquad r_\pi=\frac{\beta}{g_m},\qquad r_o=\frac{V_A}{I_C},\qquad A_v=-g_m(R_C\parallel r_o)$$</div>
  <p>Erken gerilimi <span class="inline-math">$V_A$</span> çıkış direnci <span class="inline-math">$r_o$</span>’yu belirler. Giriş sinyali baz-emetör arasında <span class="inline-math">$v_\pi$</span> olarak düşer; kollektör akımındaki küçük değişim <span class="inline-math">$g_mv_\pi$</span>’dir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Model parametreleri</h4>
  <ol>
    <li><span class="inline-math">$I_C=1{,}00\ \text{mA}$</span> ve <span class="inline-math">$V_T=25{,}85\ \text{mV}$</span>: <span class="inline-math">$g_m=38{,}68\ \text{mS}$</span>.</li>
    <li><span class="inline-math">$\beta=100$</span> için <span class="inline-math">$r_\pi=100/38{,}68\ \text{mS}=2{,}585\ \text{k}\Omega$</span>.</li>
    <li><span class="inline-math">$V_A=100\ \text{V}$</span> için <span class="inline-math">$r_o=100\ \text{V}/1\ \text{mA}=100\ \text{k}\Omega$</span>.</li>
    <li><span class="inline-math">$R_C=2{,}58\ \text{k}\Omega$</span> iken <span class="inline-math">$R_C\parallel r_o\approx2{,}515\ \text{k}\Omega$</span> ve <span class="inline-math">$A_v\approx-38{,}68\ \text{mS}\cdot2{,}515\ \text{k}\Omega\approx-97{,}3$</span>; <span class="inline-math">$r_o$</span> ihmal edilirse <span class="inline-math">$-99{,}8$</span> bulunur.</li>
  </ol>
</div>

<h3>Kazanç, desibel ve bant genişliği</h3>
<p>Gerilim kazancı çıkış salınımının giriş salınımına oranıdır; desibel cinsinden <span class="inline-math">$20\log_{10}|A_v|$</span> ile ifade edilir. Gerçek yükselteçlerin kazancı frekansla değişir. Kuplaj ve baypas kondansatörleri alçak frekanslarda kısa devre olmaktan çıkar ve kazancı düşürür; transistörün iç kapasiteleri ise yüksek frekanslarda kazancı kırar. Kazancın orta bant değerinin <span class="inline-math">$1/\sqrt2$</span>’sine düştüğü frekanslar eksi üç desibel kesim frekanslarıdır. Tek kutuplu bir yükselteçte kazanç-bant çarpımı sabittir: kazancı on kat artırmak bant genişliğini ona böler.</p>

<div class="fcard">
  <span class="flabel">BANT GENİŞLİĞİ</span>
  <div class="fmath">$$A_{dB}=20\log_{10}|A_v|,\qquad f_L=\frac{1}{2\pi R_{in}C_{c}},\qquad GBW=|A_v|\cdot f_H$$</div>
  <p>Örneğin <span class="inline-math">$1\ \mu\text{F}$</span> kuplaj kondansatörü <span class="inline-math">$10\ \text{k}\Omega$</span> giriş direnciyle <span class="inline-math">$f_L=15{,}9\ \text{Hz}$</span> alt kesim yapar. Üst kesim frekansı ise kollektör-baz kapasitesinin Miller etkisiyle büyütülmesiyle belirlenir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Desibel ve GBW</h4>
  <ol>
    <li>Yüz kat gerilim kazancı: <span class="inline-math">$20\log_{10}100=40\ \text{dB}$</span>.</li>
    <li>Kazanç-bant çarpımı <span class="inline-math">$GBW=100\ \text{MHz}$</span> olan bir yükselteçte kapalı çevrim kazanç 100 ise bant genişliği <span class="inline-math">$100\ \text{MHz}/100=1\ \text{MHz}$</span> olur.</li>
    <li>Aynı yükselteçte kazanç 1000’e çıkarılırsa bant genişliği <span class="inline-math">$100\ \text{kHz}$</span>’e düşer.</li>
    <li>Eksi üç desibel noktası gerilim oranı <span class="inline-math">$1/\sqrt2=0{,}707$</span>’dir; güç oranı ise yarıya iner.</li>
  </ol>
</div>

<h3>Kaskat yapılar ve tampon</h3>
<p>Tek katın kazancı yeterli olmadığında katlar zincirlenir ve kazançlar çarpılır. Ancak her kat bir sonrakini yükler: ikinci katın giriş empedansı birinci katın kolektör yüküne paralel eklenir ve kazancı düşürür. Bu yüklemeyi azaltmak için araya ortak kollektör (emetör izleyici) tampon konur; kazancı yaklaşık birdir ama yüksek giriş ve düşük çıkış direnci sunar. MOSFET’te karşılıkları ortak kaynak kuvvetlendirici ve ortak savak tampondur. Kaskat (ortak emetör + ortak baz) yapısı ise Miller kapasitesini azaltarak bant genişliğini genişletir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — İki katlı yükselteç</h4>
  <ol>
    <li>Birinci kat <span class="inline-math">$A_{v1}=-100$</span>, ikinci kat <span class="inline-math">$A_{v2}=-100$</span> ise toplam kazanç <span class="inline-math">$A_v=(-100)(-100)=+10{,}000$</span>, yani <span class="inline-math">$80\ \text{dB}$</span>’dir.</li>
    <li>Girişe <span class="inline-math">$1\ \text{mV}$</span> tepe uygulanırsa ikinci kat girişinde <span class="inline-math">$100\ \text{mV}$</span>, çıkışta <span class="inline-math">$10\ \text{V}$</span> tepe elde edilir; 12 V beslemede bu sınıra yakındır.</li>
    <li>İkinci katın giriş direnci <span class="inline-math">$10\ \text{k}\Omega$</span> iken birinci katın kolektör direnci <span class="inline-math">$2{,}2\ \text{k}\Omega$</span> ise yüklenen yük <span class="inline-math">$2{,}2\parallel10=1{,}80\ \text{k}\Omega$</span>’a düşer ve birinci kat kazancı yaklaşık yüzde on sekiz azalır.</li>
    <li>Araya tampon konursa bu kayıp ortadan kalkar; toplam kazanç yeniden on bin seviyesine çıkar.</li>
  </ol>
</div>

<h3>Güç sınıfları</h3>
<p>Çıkış katları doğrusallık ile verim arasında bir denge kurar. Sınıf A’da transistör sürekli iletimdedir; en düşük bozulmayı verir ama dirençli yükte teorik verim en fazla yüzde 25, bobinli yükte yüzde 50’dir. Sınıf B’de iki transistör yarım dalgaları sırayla iletir; teorik verim <span class="inline-math">$\pi/4\approx\%78{,}5$</span>’tur ancak sıfır geçişinde çaprazlama bozulması oluşur. Sınıf AB, küçük bir öngerilimle bu bozulmayı azaltır ve ses yükselteçlerinde yaygındır. Sınıf D ise transistörleri anahtar olarak kullanır; verim yüzde 90’ların üzerine çıkar ve çıkış filtresiyle sinüs geri kazanılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 4 — Sınıf B verimi</h4>
  <ol>
    <li>Besleme rayları <span class="inline-math">$\pm V_S$</span> ve yük direnci <span class="inline-math">$R_L$</span> olsun; en büyük çıkış tepe gerilimi <span class="inline-math">$V_S$</span>’tir.</li>
    <li>Yükteki güç: <span class="inline-math">$P_L=V_S^2/(2R_L)$</span>.</li>
    <li>Beslemeden çekilen ortalama güç: <span class="inline-math">$P_{DC}=2V_S^2/(\pi R_L)$</span>.</li>
    <li>Verim: <span class="inline-math">$\eta=P_L/P_{DC}=\pi/4=0{,}785$</span>. Pratikte iletim kayıplarıyla yüzde 60–70’e düşer.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Küçük sinyal kazancını hesaplarken yükün ve <span class="inline-math">$r_o$</span>’nun etkisini ihmal etmek, özellikle yüksek kazançlı kaskatlarda sonucu büyük ölçüde yanlış çıkarır. Desibeli güçte <span class="inline-math">$10\log$</span>, gerilimde ise <span class="inline-math">$20\log$</span> ile hesaplamamak da yaygın hatadır. Ayrıca sınıf B çıkışını “hiç bozulma yok” sanmak yanlıştır; çaprazlama bozulması dinleyen tarafından duyulur ve harmonik spektrumda tek dereceli bileşenler olarak görünür.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir yükseltecin bant genişliğini ölçerken sinyal kaynağı çıkış empedansı ve osiloskop probu kapasitesi zincire eklenir. Giriş sinyalini kademeli düşürüp çıkışın doyuma girmediğinden emin olmak gerekir; ayrıca kazanç ölçümünde referans seviyeyi 0 dB almak için giriş ve çıkış ölçekleri aynı birime getirilmelidir. Isınan bir güç katındaki kazanç düşüşü, genellikle önyargı noktasının sıcaklıkla kaymasından kaynaklanır; emetör/source dirençleri ve uygun soğutma ilk çarelerdir.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Sedra &amp; Smith, <em>Microelectronic Circuits</em> (8. baskı) Bölüm 6–8; Boylestad &amp; Nashelsky, <em>Electronic Devices and Circuit Theory</em> (11. baskı); TI SLAA068 ve Analog Devices MT-033 yükselteç uygulama notları; IEEE Std 315 semboller.</p>
`;
