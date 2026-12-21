export default String.raw`
<h3>Doğrultmanın matematiği: ortalama, etkin ve tepe</h3>
<p>Şebeke gerilimi <span class="inline-math">$v_s(t)=V_m\sin\omega t$</span> olsun. Burada <span class="inline-math">$V_m=\sqrt{2}\,V_{\text{rms}}$</span>’tir; 230 V şebeke için <span class="inline-math">$V_m\approx325\ \mathrm{V}$</span>. Yarım dalga ve tam dalga doğrultucunun çıkışını karşılaştırmak için ortalama (DC) ve etkin (RMS) değerleri bilmek gerekir.</p>

<div class="fcard">
  <span class="flabel">İDEAL DİYOTLU DOĞRULTUCULAR</span>
  <div class="fmath">$$V_{\text{dc,half}}=\frac{V_m}{\pi}\approx0{,}318V_m,\qquad V_{\text{dc,full}}=\frac{2V_m}{\pi}\approx0{,}637V_m$$</div>
  <div class="fmath">$$V_{\text{rms,half}}=\frac{V_m}{2},\qquad V_{\text{rms,full}}=\frac{V_m}{\sqrt{2}},\qquad f_{\text{ripple}}=f \ \text{(yarım dalga)},\quad 2f\ \text{(tam dalga)}$$</div>
  <p>Tam dalga köprüsünde her yarı periyotta iki diyot seri iletimdedir; diyot başına ileri düşüm <span class="inline-math">$V_F$</span> ise ortalama çıkış yaklaşık <span class="inline-math">$2V_m/\pi - 2V_F$</span> olur. Kapasitör bağlandığında ortalama değil, tepe değer <span class="inline-math">$V_m-2V_F$</span> civarına yaklaşılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 230 V köprü doğrultucusu</h4>
  <ol>
    <li><span class="inline-math">$V_m=230\sqrt{2}=325{,}27\ \mathrm{V}$</span>.</li>
    <li>İdeal ortalama: <span class="inline-math">$V_{\text{dc}}=2V_m/\pi=0{,}6366\times325{,}27=207{,}0\ \mathrm{V}$</span>.</li>
    <li>Diyot başına <span class="inline-math">$V_F=0{,}8\ \mathrm{V}$</span> ile: <span class="inline-math">$207{,}0-1{,}6=205{,}4\ \mathrm{V}$</span>; tepe çıkış <span class="inline-math">$325{,}3-1{,}6=323{,}7\ \mathrm{V}$</span>.</li>
    <li>Köprüde diyotların ters gerilimi (PIV): her diyot en fazla <span class="inline-math">$V_m\approx325\ \mathrm{V}$</span>’a dayanır; 400–600 V sınıfı diyot seçilir (marj ve şebeke gerilim toleransı ile).</li>
    <li>Etkin çıkış gerilimi: <span class="inline-math">$V_{\text{rms}}=V_m/\sqrt{2}=230\ \mathrm{V}$</span> (ideal); yüke verilen ortalama güç <span class="inline-math">$P=V_{\text{rms}}^2/R$</span> ile hesaplanır.</li>
  </ol>
</div>

<h3>Kapasitör filtresi: dar darbeler, büyük tepe akımları</h3>
<p>Paralel bara kondansatörü tepe gerilime yakın bir DC tutar. Şebeke gerilimi kondansatör geriliminin üzerine çıktığı kısa aralıkta diyotlar iletime girer ve kondansatörü şarj eder. Yük akımı sabit <span class="inline-math">$I_{\text{dc}}$</span> varsayılırsa tepe-tepe dalgalanma:</p>
<div class="fcard">
  <span class="flabel">KAPASİTÖR FİLTRESİ (YAKLAŞIK)</span>
  <div class="fmath">$$\Delta V_{\text{pp}} \approx \frac{I_{\text{dc}}}{f_r C}=\frac{I_{\text{dc}}}{2fC},\qquad \Delta V_{\%}=\frac{\Delta V_{\text{pp}}}{V_{\text{dc}}}\times100$$</div>
  <p><span class="inline-math">$f_r=2f$</span> tam dalga dalgalanma frekansıdır. Bu yaklaşım <span class="inline-math">$\Delta V \ll V_{\text{dc}}$</span> varsayar; büyük dalgalanmada kondansatörün boşalma eğrisi ve iletim açısı hesaba katılmalıdır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 500 W yükte dalgalanma ve tepe akım</h4>
  <ol>
    <li>400 V DC bara hedefi, 500 W yük: <span class="inline-math">$I_{\text{dc}}=500/400=1{,}25\ \mathrm{A}$</span>.</li>
    <li><span class="inline-math">$C=470\ \mu\mathrm{F}$</span>, <span class="inline-math">$f_r=100\ \mathrm{Hz}$</span>: <span class="inline-math">$\Delta V_{\text{pp}}=1{,}25/(100\times470\times10^{-6})=26{,}6\ \mathrm{V}$</span>; bu <span class="inline-math">$\%6{,}65$</span> dalgalanmadır.</li>
    <li>Aynı dalgalanmayı <span class="inline-math">$\%2$</span>’ye (8 V) indirmek için <span class="inline-math">$C \ge I/(f_r\Delta V)=1{,}25/(100\times8)=1562\ \mu\mathrm{F}$</span> gerekir; pratikte 2×820 µF veya 2×1000 µF seçilir.</li>
    <li>Açılışta boş kondansatör: kaynak empedansı <span class="inline-math">$R_s=0{,}5\ \Omega$</span> ise tepe akım <span class="inline-math">$I_{\text{inrush}}\approx325/0{,}5=650\ \mathrm{A}$</span> mertebesine çıkabilir. NTC termistör, röleli ön direnç veya aktif inrush limitleyici gerekir.</li>
  </ol>
</div>

<h3>Güç faktörü ve harmoniklerin dili</h3>
<p>Sinüzoidal gerilimde akım harmonik içeriyorsa güç faktörü yalnızca faz açısıyla açıklanamaz:</p>
<div class="fcard">
  <span class="flabel">GÜÇ FAKTÖRÜ AYRIŞIMI</span>
  <div class="fmath">$$PF=\frac{P}{S}=\frac{V_{\text{rms}}I_{1,\text{rms}}\cos\varphi_1}{V_{\text{rms}}I_{\text{rms}}}=\underbrace{\cos\varphi_1}_{\text{yer değiştirme}}\cdot\underbrace{\frac{I_{1,\text{rms}}}{I_{\text{rms}}}}_{\text{distorsiyon faktörü }K_d}$$</div>
  <div class="fmath">$$K_d=\frac{1}{\sqrt{1+THD_i^2}},\qquad THD_i=\sqrt{\left(\frac{1}{K_d}\right)^2-1}$$</div>
  <p>Aktif güç yalnızca temel bileşenle taşınır; harmonikler görünür gücü ve akımı şişirir, kabloyu ve transformatörü ısıtır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — PF 0,60’tan PFC ile 0,99’a</h4>
  <ol>
    <li>230 V’ta 500 W aktif güç, <span class="inline-math">$PF=0{,}60$</span>: <span class="inline-math">$S=P/PF=833{,}3\ \mathrm{VA}$</span>, <span class="inline-math">$I_{\text{rms}}=S/V=833{,}3/230=3{,}62\ \mathrm{A}$</span>.</li>
    <li>Aktif PFC ile <span class="inline-math">$PF=0{,}99$</span>: <span class="inline-math">$S=505{,}1\ \mathrm{VA}$</span>, <span class="inline-math">$I_{\text{rms}}=2{,}20\ \mathrm{A}$</span>. Akım <span class="inline-math">$\%39$</span> azalır; hattaki <span class="inline-math">$I^2R$</span> kaybı <span class="inline-math">$(3{,}62/2{,}20)^2\approx2{,}7$</span> kat düşer.</li>
    <li>Diyelim ki <span class="inline-math">$\cos\varphi_1=0{,}95$</span> ve toplam <span class="inline-math">$PF=0{,}60$</span>: <span class="inline-math">$K_d=0{,}60/0{,}95=0{,}632$</span>, <span class="inline-math">$THD_i=\sqrt{(1/0{,}632)^2-1}=\sqrt{2{,}50-1}=1{,}22$</span>, yani <span class="inline-math">$\%122$</span>. Tipik kapasitörlü doğrultucunun akım THD’si bu mertebede ya da daha yüksektir.</li>
  </ol>
</div>

<h3>Aktif PFC nasıl çalışır?</h3>
<p>Boost PFC, köprüden çıkan doğrultulmuş sinüsü <span class="inline-math">$v_g(t)=V_m|\sin\omega t|$</span> girişine bağlar. Denetleyici iki hedefi birleştirir: (1) DC bara gerilimini <span class="inline-math">$V_{\text{bus}}$</span> referansında tutmak, (2) giriş akımını <span class="inline-math">$i_g(t)$</span> doğrultulmuş sinüsün şekliyle aynı yapmak. Bu nedenle akım referansı, gerilim hata yükseltecinin çıkışı ile <span class="inline-math">$|v_g(t)|$</span>’nin çarpımıdır:</p>
<div class="fcard">
  <span class="flabel">BOOST PFC AKIM REFERANSI</span>
  <div class="fmath">$$i_{\text{ref}}(t)=k\cdot |\sin\omega t|\cdot \bigl(V_{\text{bus}}^{\text{ref}}-V_{\text{bus}}\bigr)\Big|_{\text{kompanzatör}}\quad\Rightarrow\quad I_{\text{rms}}\approx\frac{P}{V_{\text{rms}}\cdot PF}$$</div>
  <p><span class="inline-math">$k$</span> çarpanı, bara gerilim döngüsünün bant genişliğinin şebeke frekansının iki katından (100/120 Hz) çok düşük tutulmasıyla belirlenir; aksi halde bara gerilimi dalgalanmasını akıma kopyalar ve <span class="inline-math">$\%3$</span>’ün üzerinde üçüncü harmonik oluşur.</p>
</div>
<p>Kritik iletim modu (CrM/TM) hafif güçlerde ucuz ve düşük kayıplıdır; sürekli iletim modu (CCM) yüksek güçlerde akım dalgalanmasını ve EMI’yi azaltır. Interleaved (faz kaydırmalı iki kollu) PFC, giriş akım dalgalanmasını daha da düşürür. Totem direği köprüsüz PFC, köprü diyotlarının iki diyotluk iletim kaybını ortadan kaldırır; yüksek frekans kolu SiC veya GaN ile sürülür.</p>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Sinüzoidal olmayan akımda güç faktörünü <span class="inline-math">$\cos\varphi$</span> ile eşitlemek. Kapasitörlü doğrultucuda akımın temel bileşeni gerilimle neredeyse aynı fazda olabilir; buna rağmen darbe şekli yüzünden PF 0,6 civarındadır. Ayrıca <span class="inline-math">$P=V_{\text{rms}}I_{\text{rms}}$</span> yazmak da yaygın bir karışıklıktır: bu çarpım görünür güçtür (VA), aktif güç değil.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bara kondansatörünü ellediğinizde “fiş çekildi, gerilim yok” demeyin: 400 V’luk 470 µF kondansatör 1 kΩ boşaltma direnciyle bile yüzlerce milisaniye yüksek gerilimde kalır ve yük bağlı değilse daha uzun süre yüklüdür. Ölçüm öncesi kondansatörü uygun dirençle boşaltın ve gerilimi multimetreyle doğrulayın. PFC testlerinde giriş izolasyon transformatörü ve diferansiyel prob kullanın; şebeke toprağına doğrudan osiloskop bağlamak cihazı ve sizi riske atar.
</div>
`;
