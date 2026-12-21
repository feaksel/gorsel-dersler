export default String.raw`
<h3>MOSFET’in yapısı ve iletim kanalı</h3>
<p>Metal-oksit-yarı iletken alan etkili transistör, kapı elektrodunun iletken kanaldan ince bir silisyum dioksit tabakasıyla yalıtıldığı bir yapıdır. Bu yalıtım, kapıdan sürekli akım akmasını engeller ve giriş direncini gigaohm mertebesine çıkarır. NMOS’ta kaynak ve savak bölgeleri N tipidir; kapı-kaynak gerilimi eşik gerilimini aştığında oksitin altında elektron birikimi oluşur ve kaynak ile savak arasında iletken bir kanal açılır. PMOS’ta kutuplar ve gerilim işaretleri ters döner. Eşik gerilimi tipik olarak 1–2 V olup gövde-kaynak gerilimiyle ve sıcaklıkla değişebilir.</p>

<div class="fcard">
  <span class="flabel">MOSFET DOYUM (KARE) YASASI</span>
  <div class="fmath">$$I_D=\frac12\mu_n C_{ox}\frac{W}{L}(V_{GS}-V_{TH})^2\,(1+\lambda V_{DS}),\qquad V_{ov}=V_{GS}-V_{TH},\qquad g_m=\mu_nC_{ox}\frac{W}{L}V_{ov}$$</div>
  <p>Doyum koşulu <span class="inline-math">$V_{DS}\ge V_{ov}$</span>’dur. Triyot bölgesinde <span class="inline-math">$V_{DS}<V_{ov}$</span> için akım <span class="inline-math">$I_D=k\left(V_{ov}V_{DS}-\frac12V_{DS}^2\right)$</span> ile verilir; küçük <span class="inline-math">$V_{DS}$</span>’de kanal yaklaşık <span class="inline-math">$1/(kV_{ov})$</span> değerinde bir direnç gibi davranır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Doyum akımı ve çıkış gerilimi</h4>
  <ol>
    <li><span class="inline-math">$k=\mu_nC_{ox}W/L=2\ \text{mA/V}^2$</span>, <span class="inline-math">$V_{TH}=1{,}5\ \text{V}$</span>, <span class="inline-math">$V_{GS}=2{,}5\ \text{V}$</span> için <span class="inline-math">$V_{ov}=1{,}00\ \text{V}$</span>.</li>
    <li>Doyumda <span class="inline-math">$I_D=\frac12\cdot2\ \text{mA/V}^2\cdot(1\ \text{V})^2=1{,}00\ \text{mA}$</span>.</li>
    <li><span class="inline-math">$R_D=2{,}2\ \text{k}\Omega$</span> ve <span class="inline-math">$V_{DD}=12\ \text{V}$</span> ile <span class="inline-math">$V_{DS}=12-1\text{mA}\cdot2{,}2\text{k}\Omega=9{,}80\ \text{V}$</span>; <span class="inline-math">$9{,}80>1{,}00$</span> olduğundan doyum varsayımı tutarlıdır.</li>
    <li>Diklik: <span class="inline-math">$g_m=kV_{ov}=2\ \text{mA/V}^2\cdot1\ \text{V}=2{,}00\ \text{mS}$</span>; ortak kaynak kazancı <span class="inline-math">$A_v\approx-g_mR_D=-4{,}4$</span>.</li>
  </ol>
</div>

<h3>Anahtar olarak MOSFET ve CMOS</h3>
<p>Dijital ve güç elektroniğinde MOSFET iki uç durum arasında anahtar olarak kullanılır: kesimde açık devre, iletimde küçük bir <span class="inline-math">$R_{DS(on)}$</span> direnci. Akım düşüşü <span class="inline-math">$I^2R_{DS(on)}$</span> olduğundan 50 mΩ luk bir anahtar 1 A’de yalnızca 50 mW harcar. CMOS invertörde üstte PMOS, altta NMOS seri bağlanır; mantıksal 0’da PMOS, 1’de NMOS iletir ve statik durumda beslemeden toprağa sürekli akım yolu yoktur. Harcanan güç ağırlıklı olarak kapı kapasitelerinin şarj/deşarjından gelir: <span class="inline-math">$P_{dyn}=\alpha C V_{DD}^2 f$</span>.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — CMOS dinamik güç</h4>
  <ol>
    <li>Yük kapasitesi <span class="inline-math">$C=10\ \text{pF}$</span>, besleme <span class="inline-math">$V_{DD}=3{,}3\ \text{V}$</span>, anahtarlama frekansı <span class="inline-math">$f=100\ \text{MHz}$</span>, etkinlik <span class="inline-math">$\alpha=0{,}2$</span>.</li>
    <li><span class="inline-math">$P=0{,}2\cdot10\times10^{-12}\cdot3{,}3^2\cdot10^8=2{,}18\ \text{mW}$</span>.</li>
    <li>Aynı devre 1 GHz’de çalışsa güç 10 katına, yani 21,8 mW’a çıkar; bu yüzden saat ağacı güç tüketiminin önemli bir kalemidir.</li>
    <li>Kapı gerilimini 3,3 V’tan 1,8 V’a düşürmek dinamik gücü <span class="inline-math">$(1{,}8/3{,}3)^2\approx0{,}30$</span> katına indirir.</li>
  </ol>
</div>

<h3>MOSFET mi BJT mi?</h3>
<p>İki cihaz ailesi de kazanç ve anahtarlama yapabilse de fizikleri farklıdır. BJT akımla kontrol edilir, giriş direnci kiloohm mertebesindedir, düşük gürültü ve iyi eşleşme gerektiren analog devrelerde, akım aynalarında ve bandgap referanslarında tercih edilir. MOSFET gerilimle kontrol edilir, giriş direnci gigaohm mertebesindedir, hızlı anahtarlanır ve paralel bağlanabilir; dijital CMOS, PWM güç katları ve anahtarlamalı güç kaynakları MOSFET üzerine kuruludur. MOSFET’in kapı kapasitesi sürücü devresi ister ve eşik gerilimi sıcaklıkla düşer; BJT’de ise akım kazancı sıcaklıkla artar ve termal kaçış riski vardır.</p>

<div class="fcard">
  <span class="flabel">KARŞILAŞTIRMA</span>
  <div class="fmath">$$Z_{in,BJT}\sim\text{k}\Omega,\qquad Z_{in,MOS}\sim\text{G}\Omega,\qquad Q_g=I_g\,t_{sw}\ \text{(kapı yükü)}$$</div>
  <p>Anahtarlama hızı, kapı yükü <span class="inline-math">$Q_g$</span> ve sürücü akımıyla sınırlıdır: <span class="inline-math">$t_{sw}\approx Q_g/I_g$</span>. Güç MOSFET’lerinde bu yüzden kapı sürücüsü akımı ve dead-time hesabı belirleyicidir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kaynak dirençli NMOS</h4>
  <ol>
    <li><span class="inline-math">$V_{GS}=3{,}5\ \text{V}$</span>, <span class="inline-math">$V_{TH}=1{,}5\ \text{V}$</span>, <span class="inline-math">$R_S=1\ \text{k}\Omega$</span>, <span class="inline-math">$k=2\ \text{mA/V}^2$</span>; kaynak direnci akım geri beslemesi yapar.</li>
    <li>Kaynak gerilimi <span class="inline-math">$V_S=I_D R_S=I_D\cdot1\ \text{k}\Omega$</span> olduğundan etkin aşırı sürme <span class="inline-math">$V_{ov}=2-I_D\cdot1$</span> (mA ve kΩ birimleriyle) olur.</li>
    <li>Doyumda <span class="inline-math">$I_D=\frac12\cdot2\,(2-I_D)^2=(2-I_D)^2$</span> ⇒ <span class="inline-math">$I_D^2-5I_D+4=0$</span> ⇒ kökler 1 ve 4 mA.</li>
    <li><span class="inline-math">$2-I_D>0$</span> olması gerektiğinden fiziksel kök <span class="inline-math">$I_D=1{,}00\ \text{mA}$</span>’dır: <span class="inline-math">$V_S=1\ \text{V}$</span>, <span class="inline-math">$V_{ov}=1\ \text{V}$</span>, <span class="inline-math">$g_m=kV_{ov}=2\ \text{mS}$</span>.</li>
  </ol></div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> MOSFET’i doyumda varsayıp <span class="inline-math">$V_{DS}$</span>’in <span class="inline-math">$V_{ov}$</span>’den küçük çıktığını fark etmemek: bu durumda transistör triyot bölgesindedir ve kare yasası geçersizdir. Kapıyı boşta bırakmak da klasik hatadır; yalıtılmış kapı statik yük biriktirip rastgele açılıp kapanır, bu yüzden kapıya mutlaka bir pull-down veya pull-up direnci bağlanır. ESD korumasız MOSFET’e çıplak elle dokunmak oksiti delerek cihazı bozar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir güç MOSFET’inin ısınıp ısınmadığını anlamak için yalnızca gövdeye bakmak yetmez; <span class="inline-math">$R_{DS(on)}$</span> sıcaklıkla belirgin artar ve paralel bağlanan cihazlar akımı kendiliğinden paylaşır (pozitif sıcaklık katsayısı sayesinde). Ancak kapı sürücüsü yavaşsa anahtar lineer bölgede uzun kalır ve kayıp katlanır. Osiloskopla <span class="inline-math">$V_{GS}$</span> ve <span class="inline-math">$V_{DS}$</span>’yi aynı anda izlemek, anahtarlama kayıplarının ve Miller platolarının görülmesini sağlar. Statik elektrikten korunmak için bileklik, topraklanmış mat ve nemli ortam standarttır.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Sedra &amp; Smith, <em>Microelectronic Circuits</em> (8. baskı) Bölüm 5; Razavi, <em>Design of Analog CMOS Integrated Circuits</em> (2. baskı); Infineon / ON Semiconductor güç MOSFET uygulama notları; JEDEC JESD22-A114 HBM ESD testi; IEEE Std 315 semboller.</p>
`;
