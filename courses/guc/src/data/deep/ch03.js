export default String.raw`
<h3>Volt-saniye dengesi: bütün DC-DC dönüşümlerinin tek anahtarı</h3>
<p>Kararlı durumda bir endüktörün bir periyot boyunca net akı değişimi sıfırdır; çünkü <span class="inline-math">$L\,di/dt = v_L$</span> ve periyot başında ve sonunda akım aynı değere dönmelidir. Bu nedenle endüktör geriliminin zaman integrali sıfır olur:</p>
<div class="fcard">
  <span class="flabel">VOLT-SANİYE DENGESİ</span>
  <div class="fmath">$$\int_0^{T_s} v_L(t)\,dt = 0 \quad\Longleftrightarrow\quad V_{L,\text{on}}\cdot D T_s + V_{L,\text{off}}\cdot (1-D)T_s = 0$$</div>
  <p>Bu tek denklemden buck, boost ve buck-boost dönüşüm oranları doğrudan çıkar. Anahtarların ve diyotların ideal olduğu, iletim modunun CCM olduğu varsayılır.</p>
</div>

<h3>Buck dönüştürücü</h3>
<p>İletimde <span class="inline-math">$V_{L,\text{on}}=V_{\text{in}}-V_{\text{out}}$</span>, kesimde <span class="inline-math">$V_{L,\text{off}}=-V_{\text{out}}$</span> (diyot ideal). O halde <span class="inline-math">$(V_{\text{in}}-V_{\text{out}})D = V_{\text{out}}(1-D) \Rightarrow V_{\text{out}}=D V_{\text{in}}$</span>. Endüktör akımı doğrusal testere dişi çizer:</p>
<div class="fcard">
  <span class="flabel">BUCK · CCM TASARIM DENKLEMLERİ</span>
  <div class="fmath">$$\Delta I_L=\frac{(V_{\text{in}}-V_{\text{out}})D}{L f_{\text{sw}}}=\frac{V_{\text{out}}(1-D)}{L f_{\text{sw}}},\qquad L_{\text{crit}}=\frac{(1-D)R}{2f_{\text{sw}}}$$</div>
  <div class="fmath">$$V_{\text{out,ripple}}\approx\frac{\Delta I_L}{8f_{\text{sw}}C_{\text{out}}}+\Delta I_L\cdot ESR,\qquad I_{C,\text{rms}}\approx\frac{\Delta I_L}{\sqrt{12}}$$</div>
  <p>İlk terim kondansatörün yükü beslerken boşalmasından, ikinci terim ESR üzerindeki ani gerilimden gelir. Seramik kondansatörlerde ESR küçük olduğundan kapasitif terim baskındır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 48 V’tan 12 V / 5 A senkron buck</h4>
  <ol>
    <li>Görev oranı: <span class="inline-math">$D=12/48=0{,}25$</span>; kesim oranı <span class="inline-math">$1-D=0{,}75$</span>.</li>
    <li><span class="inline-math">$L=22\ \mu\mathrm{H}$</span>, <span class="inline-math">$f_{\text{sw}}=250\ \mathrm{kHz}$</span>: <span class="inline-math">$\Delta I_L=\dfrac{(48-12)\times0{,}25}{22\times10^{-6}\times250\,000}=\dfrac{9}{5{,}5}=1{,}636\ \mathrm{A}$</span>. Bu, 5 A çıkış akımının <span class="inline-math">$\%32{,}7$</span>’sidir.</li>
    <li>Tepe ve etkin akımlar: <span class="inline-math">$I_{\text{pk}}=5+1{,}636/2=5{,}818\ \mathrm{A}$</span>, <span class="inline-math">$I_{\text{rms}}\approx\sqrt{5^2+(1{,}636)^2/12}=\sqrt{25+0{,}223}=5{,}022\ \mathrm{A}$</span>.</li>
    <li>Çıkış kondansatörü <span class="inline-math">$100\ \mu\mathrm{F}$</span>, ESR <span class="inline-math">$5\ \mathrm{m\Omega}$</span>: kapasitif dalgalanma <span class="inline-math">$1{,}636/(8\times250\,000\times100\times10^{-6})=8{,}18\ \mathrm{mV}$</span>; ESR dalgalanması <span class="inline-math">$1{,}636\times0{,}005=8{,}18\ \mathrm{mV}$</span>; toplam <span class="inline-math">$\approx16{,}4\ \mathrm{mV}$</span>, yani <span class="inline-math">$\%0{,}14$</span>.</li>
    <li>CCM sınırı: <span class="inline-math">$R=12/5=2{,}4\ \Omega$</span>, <span class="inline-math">$L_{\text{crit}}=0{,}75\times2{,}4/(2\times250\,000)=3{,}6\ \mu\mathrm{H}$</span>. 22 µH, sınırın yaklaşık 6 katıdır; nominal ve hafif yüklerde CCM’de kalır.</li>
  </ol>
</div>

<h3>Boost dönüştürücü</h3>
<p>İletimde endüktör girişe bağlanır: <span class="inline-math">$V_{L,\text{on}}=V_{\text{in}}$</span>. Kesimde endüktör diyot üzerinden çıkışa akar: <span class="inline-math">$V_{L,\text{off}}=V_{\text{in}}-V_{\text{out}}$</span>. Denge:</p>
<div class="fcard">
  <span class="flabel">BOOST · CCM DENKLEMLERİ</span>
  <div class="fmath">$$V_{\text{out}}=\frac{V_{\text{in}}}{1-D},\qquad I_L=\frac{I_{\text{out}}}{1-D}=\frac{P_{\text{out}}}{V_{\text{in}}},\qquad \Delta I_L=\frac{V_{\text{in}}D}{L f_{\text{sw}}}$$</div>
  <div class="fmath">$$L_{\text{crit}}=\frac{D(1-D)^2R}{2f_{\text{sw}}},\qquad \Delta V_{\text{out}}\approx\frac{I_{\text{out}}D}{f_{\text{sw}}C_{\text{out}}}+ESR\cdot I_{\text{out}}\text{ (kesim aralığı)}$$</div>
  <p>Boost’ta çıkışa akım yalnızca <span class="inline-math">$(1-D)T_s$</span> aralığında diyottan gelir; bu nedenle çıkış kondansatörü akımı kesintili ve tepe değeri yüksektir. Ayrıca CCM’de sağ yarı düzlemde bir sıfır (<span class="inline-math">$\omega_{\text{RHPZ}}\approx R(1-D)^2/L$</span>) bulunur; hızlı yük yanıtı isteyen uygulamalarda bu bant genişliğini sınırlar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 24 V’tan 48 V / 2 A boost</h4>
  <ol>
    <li>Görev oranı: <span class="inline-math">$D=1-V_{\text{in}}/V_{\text{out}}=1-24/48=0{,}5$</span>.</li>
    <li>Ortalama endüktör akımı: <span class="inline-math">$I_L=I_{\text{out}}/(1-D)=2/0{,}5=4\ \mathrm{A}$</span>; giriş gücü <span class="inline-math">$24\times4=96\ \mathrm{W}$</span>, çıkış <span class="inline-math">$48\times2=96\ \mathrm{W}$</span> (ideal).</li>
    <li><span class="inline-math">$L=47\ \mu\mathrm{H}$</span>, <span class="inline-math">$f=200\ \mathrm{kHz}$</span>: <span class="inline-math">$\Delta I_L=24\times0{,}5/(47\times10^{-6}\times200\,000)=12/9{,}4=1{,}277\ \mathrm{A}$</span>, yani ortalama akımın <span class="inline-math">$\%32$</span>’si.</li>
    <li>Çıkış kondansatörü <span class="inline-math">$220\ \mu\mathrm{F}$</span>: <span class="inline-math">$\Delta V\approx I_{\text{out}}D/(fC)=2\times0{,}5/(200\,000\times220\times10^{-6})=22{,}7\ \mathrm{mV}$</span> (ESR ihmal).</li>
    <li>RHPZ: <span class="inline-math">$\omega_{\text{RHPZ}}\approx R(1-D)^2/L = 24\times0{,}25/(47\times10^{-6}) = 1{,}28\times10^5\ \mathrm{rad/s}$</span>, yani <span class="inline-math">$f_{\text{RHPZ}}\approx20{,}3\ \mathrm{kHz}$</span>. Geri besleme kesişimi bunun çok altında (örneğin 2–4 kHz) tutulmalıdır.</li>
  </ol>
</div>

<h3>Buck-boost ve dönüşüm oranı haritası</h3>
<div class="fcard">
  <span class="flabel">BUCK-BOOST (TERS POLARİTELİ)</span>
  <div class="fmath">$$\frac{V_{\text{out}}}{V_{\text{in}}}=-\frac{D}{1-D},\qquad I_L=\frac{I_{\text{out}}}{1-D}=\frac{I_{\text{in}}}{D},\qquad \Delta I_L=\frac{V_{\text{in}}D}{L f_{\text{sw}}}$$</div>
  <p><span class="inline-math">$D=0{,}5$</span>’te <span class="inline-math">$|V_{\text{out}}|=V_{\text{in}}$</span> olur. Giriş akımı kesintili (anahtar iletim aralığında), çıkış akımı da kesintilidir (diyot iletim aralığında); bu yüzden giriş ve çıkışta daha fazla filtreleme gerekir. SEPIC ve Cuk bu sorunu seri kondansatör ve ikinci endüktörle çözer.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 12 V’tan büyüklüğü 5 V olan ters polariteli çıkış</h4>
  <ol>
    <li><span class="inline-math">$|V_o|/V_{\text{in}}=D/(1-D)=5/12 \Rightarrow D=5/(12+5)=0{,}294$</span>.</li>
    <li>2 A çıkış akımı için <span class="inline-math">$I_L=I_o/(1-D)=2/0{,}706=2{,}83\ \mathrm{A}$</span>.</li>
    <li>Giriş akımı ortalaması: <span class="inline-math">$I_{\text{in}}=D\cdot I_L=0{,}294\times2{,}83=0{,}833\ \mathrm{A}$</span>; güç <span class="inline-math">$12\times0{,}833=10\ \mathrm{W}$</span> = <span class="inline-math">$5\times2$</span> (ideal).</li>
    <li><span class="inline-math">$L=33\ \mu\mathrm{H}$</span>, <span class="inline-math">$f=150\ \mathrm{kHz}$</span>: <span class="inline-math">$\Delta I_L=12\times0{,}294/(33\times10^{-6}\times150\,000)=3{,}53/4{,}95=0{,}713\ \mathrm{A}$</span>; tepe akım <span class="inline-math">$2{,}83+0{,}36=3{,}19\ \mathrm{A}$</span>, doygunluk akımı en az 4 A seçilmelidir.</li>
  </ol>
</div>

<h3>DCM: hafif yükün gizli tuzağı</h3>
<p>Buck’ta DCM’de çıkış gerilimi artık yalnızca <span class="inline-math">$D$</span>’nin değil, yük direnci, endüktans ve frekansın da fonksiyonudur:</p>
<div class="fcard">
  <span class="flabel">BUCK · DCM KAZANCI</span>
  <div class="fmath">$$M=\frac{V_{\text{out}}}{V_{\text{in}}}=\frac{2}{1+\sqrt{1+\dfrac{4K}{D^2}}},\qquad K=\frac{2L}{R T_s}$$</div>
  <p><span class="inline-math">$K \ge 1-D$</span> iken CCM, <span class="inline-math">$K < 1-D$</span> iken DCM geçerlidir. DCM’de kazanç yüke bağlı hale gelir; yük azaldıkça çıkış gerilimi yükselir. Bu yüzden güç kaynaklarında hafif yükte darbe atlama (pulse skipping) veya zorunlu DCM benzetimi kullanılır.</p>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Buck akım dalgalanmasını <span class="inline-math">$V_{\text{in}}DT_s/L$</span> yerine <span class="inline-math">$V_{\text{in}}DT_s/L$</span> ile hesaplamak (aslında <span class="inline-math">$V_{\text{in}}-V_{\text{out}}$</span> olmalı) ya da boost’ta endüktör akımını çıkış akımına eşitlemek. Boost’ta <span class="inline-math">$I_L=I_o/(1-D)$</span>’dir; örneğin 12 V’tan 48 V’a 2 A alan bir boost 8 A giriş akımı çeker. Bir diğer yaygın hata, DCM’de buck kazancını hâlâ <span class="inline-math">$D$</span> sanmaktır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Laboratuvarda buck dalga formunu incelerken prob topraklarını dikkatli bağlayın: anahtar düğümü (switch node) toprağa göre yüksek dv/dt içerir; probun toprak krokodili bu noktaya bağlanırsa osiloskop şasisi üzerinden kısa devre yaparsınız. Akım ölçümünde akım probu yönü ve bant genişliği önemlidir; endüktör akımının ortalama değeri ile tepe değerini osiloskopta DC kaplin ve yeterli örnekleme hızıyla doğrulayın. Yüksek giriş gerilimli testlerde güç kaynağının akım sınırını ve enerji deposunu (büyük kondansatör) mutlaka boşaltma direnciyle güvenli hale getirin.
</div>
`;
