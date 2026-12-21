export default String.raw`
<h3>Endüktör: enerjiyi boşlukta saklamak</h3>
<p>Bir endüktörün manyetik devresi bir direnç devresine benzer: manyetomotor kuvvet <span class="inline-math">$NI$</span>, manyetik akı <span class="inline-math">$\Phi$</span>, manyetik direnç <span class="inline-math">$\mathcal{R}$</span>. Hava aralığı manyetik direncin büyük kısmını oluşturur; enerji ağırlıklı olarak bu boşlukta depolanır. Hava aralığı ihmal edilebilir çekirdek direnciyle birlikte:</p>
<div class="fcard">
  <span class="flabel">ENDÜKTÖR TASARIM BAĞINTILARI</span>
  <div class="fmath">$$L\approx\frac{\mu_0 N^2 A_e}{l_g},\qquad B_{\text{pk}}=\frac{L\,I_{\text{pk}}}{N A_e},\qquad E=\frac{1}{2}L I_{\text{pk}}^2,\qquad l_g\approx\frac{\mu_0 N^2 A_e}{L}$$</div>
  <p>Burada <span class="inline-math">$A_e$</span> etkin çekirdek kesiti, <span class="inline-math">$l_g$</span> toplam hava aralığıdır. <span class="inline-math">$B_{\text{pk}}$</span> formülü, endüktans tanımından (<span class="inline-math">$N\Phi=LI$</span>) doğrudan gelir; hava aralığındaki akı sıçraması (fringing) nedeniyle gerçek değer biraz daha yüksektir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 10 µH / 20 A endüktörün hava aralığı ve akı yoğunluğu</h4>
  <ol>
    <li><span class="inline-math">$L=10\ \mu\mathrm{H}$</span>, <span class="inline-math">$I_{\text{pk}}=20\ \mathrm{A}$</span>: depolanan enerji <span class="inline-math">$E=\tfrac12\times10\times10^{-6}\times20^2=2{,}0\ \mathrm{mJ}$</span>.</li>
    <li><span class="inline-math">$N=10$</span> sarım, <span class="inline-math">$A_e=100\ \mathrm{mm^2}=100\times10^{-6}\ \mathrm{m^2}$</span>: <span class="inline-math">$B_{\text{pk}}=10\times10^{-6}\times20/(10\times100\times10^{-6})=200\times10^{-6}/10^{-3}=0{,}20\ \mathrm{T}$</span>. Ferrit için <span class="inline-math">$0{,}3\ \mathrm{T}$</span> sınırının altındadır.</li>
    <li>Gerekli hava aralığı (çekirdek direnci ihmal): <span class="inline-math">$l_g=\mu_0 N^2 A_e/L = 4\pi\times10^{-7}\times100\times100\times10^{-6}/10\times10^{-6}\approx1{,}26\ \mathrm{mm}$</span>. Çekirdeğin kendi direnci ve aralık kenar etkisi nedeniyle ölçümle ayarlanır.</li>
    <li>Sarım direnci <span class="inline-math">$8\ \mathrm{m\Omega}$</span> ve etkin akım <span class="inline-math">$14\ \mathrm{A}$</span> ise bakır kaybı <span class="inline-math">$P_{\text{cu}}=14^2\times0{,}008=1{,}57\ \mathrm{W}$</span>; sıcaklık artışı ve akım yoğunluğu ayrıca kontrol edilir.</li>
  </ol>
</div>

<h3>Çekirdek kayıpları: histerezis + girdap akımı</h3>
<p>Manyetik malzeme her periyotta B–H döngüsünü izler ve histerezis kaybı üretir; ayrıca değişen akı çekirdekte girdap akımları doğurur. Ferrit gibi seramik malzemelerde özdirenç yüksek olduğundan girdap kaybı küçüktür. Toplam çekirdek kayıp yoğunluğu ampirik Steinmetz bağıntısıyla tahmin edilir:</p>
<div class="fcard">
  <span class="flabel">STEINMETZ · ÇEKİRDEK KAYBI</span>
  <div class="fmath">$$P_v = k\,f^\alpha\,B_{\text{pk}}^\beta\ \ [\mathrm{W/m^3}],\qquad P_{\text{çekirdek}}=P_v\cdot V_e$$</div>
  <p>Tipik ferrit için <span class="inline-math">$\alpha\approx1{,}3\text{–}1{,}6$</span>, <span class="inline-math">$\beta\approx2{,}2\text{–}2{,}8$</span>. <span class="inline-math">$k$</span> malzemeye, sıcaklığa ve dalga şekline bağlıdır; üretici eğrileri kullanılmalıdır. Kare dalgada <span class="inline-math">$k$</span> sinüzoidal veriden farklıdır (iGSE/Dickman yaklaşımı). Frekansı iki katına çıkarmak kaybı yaklaşık <span class="inline-math">$2^{1{,}5}\approx2{,}8$</span> kat artırır; akı yoğunluğunu %20 azaltmak ise <span class="inline-math">$0{,}8^{2{,}5}\approx0{,}57$</span>’ye düşürür.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Çekirdek kaybı ve sıcaklık</h4>
  <ol>
    <li>Bir ferrit çekirdeğin etkin hacmi <span class="inline-math">$V_e=6\ \mathrm{cm^3}=6\times10^{-6}\ \mathrm{m^3}$</span>. <span class="inline-math">$100\ \mathrm{kHz}$</span>, <span class="inline-math">$B_{\text{pk}}=0{,}12\ \mathrm{T}$</span>’de kayıp yoğunluğu <span class="inline-math">$P_v=1{,}5\times10^5\ \mathrm{W/m^3}$</span> olsun.</li>
    <li><span class="inline-math">$P_{\text{çekirdek}}=1{,}5\times10^5\times6\times10^{-6}=0{,}90\ \mathrm{W}$</span>.</li>
    <li>Bakır kaybı <span class="inline-math">$1{,}57\ \mathrm{W}$</span> ile toplam <span class="inline-math">$2{,}47\ \mathrm{W}$</span>. Çekirdek kaybı toplamın <span class="inline-math">$\%36$</span>’sıdır.</li>
    <li>Amacı <span class="inline-math">$B_{\text{pk}}$</span>’yi <span class="inline-math">$0{,}10\ \mathrm{T}$</span>’ye düşürmek: kayıp <span class="inline-math">$1{,}5\times10^5\times(0{,}10/0{,}12)^{2{,}5}\approx1{,}5\times10^5\times0{,}634=0{,}57\ \mathrm{W}$</span> olur; sarım sayısı %20 artırılır, bakır kaybı bir miktar yükselebilir. Denge noktası ölçümle bulunur.</li>
  </ol>
</div>

<h3>Transformatör: Faraday yasası ve pencere kullanımı</h3>
<p>Kare dalga gerilimle sürülen bir transformatörde akı üçgen dalga çizer; tepe akı yoğunluğu:</p>
<div class="fcard">
  <span class="flabel">TRANSFORMATÖR AKI</span>
  <div class="fmath">$$B_{\text{pk}}=\frac{V_{\text{pri}}}{4 N_p A_e f_{\text{sw}}}\quad\text{(simetrik kare dalga)},\qquad \frac{N_s}{N_p}=\frac{V_s}{V_p}$$</div>
  <p>Pencere alanı <span class="inline-math">$A_w$</span>, bakır dolgu katsayısı <span class="inline-math">$K_u$</span> ve akım yoğunluğu <span class="inline-math">$J$</span> ile alan çarpımı <span class="inline-math">$A_p=A_e A_w \propto P/(f B J)$</span>. Frekansı iki katına çıkarmak manyetik boyutu yaklaşık yarıya indirir; ama çekirdek kaybı ve yalıtım/EMI zorlukları artar.</p>
</div>

<h3>Deri ve yakınlık etkisi</h3>
<div class="fcard">
  <span class="flabel">DERİ KALINLIĞI</span>
  <div class="fmath">$$\delta=\sqrt{\frac{\rho}{\pi f\mu}},\qquad \delta_{\text{Cu}}(50\ \mathrm{Hz})\approx9{,}3\ \mathrm{mm},\quad \delta_{\text{Cu}}(1\ \mathrm{kHz})\approx2{,}1\ \mathrm{mm},\quad \delta_{\text{Cu}}(100\ \mathrm{kHz})\approx0{,}21\ \mathrm{mm}$$</div>
  <p>Bakırın özdirenci <span class="inline-math">$\rho\approx1{,}72\times10^{-8}\ \Omega\cdot\mathrm{m}$</span> alınmıştır. İletken kalınlığı <span class="inline-math">$\delta$</span>’dan büyükse akım yüzeyde akar, direnç artar. Çok katmanlı sarımlarda komşu iletkenlerin alanı akımı bir kenara iter (yakınlık etkisi); kayıp deri etkisinden daha yüksek olabilir. Çözüm: <span class="inline-math">$\le 2\delta$</span> kalınlığında folyo, ince yassı iletken veya izole ince tellerden Litz teli; sargıyı katman yerine yan yana düzenlemek.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 100 kHz’de iletken seçimi</h4>
  <ol>
    <li>Bakırda <span class="inline-math">$\delta=\sqrt{1{,}72\times10^{-8}/(\pi\times10^5\times4\pi\times10^{-7})}=\sqrt{4{,}357\times10^{-8}}=2{,}09\times10^{-4}\ \mathrm{m}\approx0{,}21\ \mathrm{mm}$</span>.</li>
    <li>1 mm yarıçaplı (2 mm çap) yuvarlak telde <span class="inline-math">$r/\delta\approx4{,}8$</span>; akım yalnızca yüzeydeki ince kabukta akar, AC direnci DC direncinin birkaç katı olur.</li>
    <li>Litz teli için tek tel çapı <span class="inline-math">$\le 2\delta\approx0{,}4\ \mathrm{mm}$</span>, pratikte <span class="inline-math">$0{,}1\text{–}0{,}2\ \mathrm{mm}$</span> seçilir. 100 kHz’de 0,1 mm telli Litz, 2 mm tek tele göre kayda değer kazanç sağlar; ancak 1 MHz üzerinde <span class="inline-math">$\delta\approx0{,}066\ \mathrm{mm}$</span> olduğundan daha ince teller veya folyo gerekir.</li>
  </ol>
</div>

<h3>Termal ağ: kayıptan bağlantı sıcaklığına</h3>
<div class="fcard">
  <span class="flabel">KARARLI DURUM TERMAL AĞ</span>
  <div class="fmath">$$T_j=T_a+P\left(R_{\theta jc}+R_{\theta cs}+R_{\theta sa}\right),\qquad Z_{\theta}(t)\ \text{darbe yüklerinde sıcaklık artışını verir}$$</div>
  <p><span class="inline-math">$R_{\theta jc}$</span> paket içi (bağlantı-gövde), <span class="inline-math">$R_{\theta cs}$</span> termal macun/izolasyon, <span class="inline-math">$R_{\theta sa}$</span> soğutucu-ortam direncidir. Doğal konveksiyonda <span class="inline-math">$R_{\theta sa}$</span> büyüktür; zorlanmış hava, sıvı soğutma veya buhar odası bunu düşürür. Bağlantı sıcaklığı azami değerin (<span class="inline-math">$150\ ^\circ\mathrm{C}$</span> veya <span class="inline-math">$175\ ^\circ\mathrm{C}$</span>) altında kalmalı ve güvenilirlik için marj bırakılmalıdır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Soğutucu seçimi</h4>
  <ol>
    <li>Kayıp <span class="inline-math">$P=18\ \mathrm{W}$</span>, <span class="inline-math">$R_{\theta jc}=0{,}5$</span>, macun <span class="inline-math">$R_{\theta cs}=0{,}3$</span>, doğal konveksiyonlu soğutucu <span class="inline-math">$R_{\theta sa}=2{,}0\ ^\circ\mathrm{C/W}$</span>, ortam <span class="inline-math">$T_a=40\ ^\circ\mathrm{C}$</span>.</li>
    <li><span class="inline-math">$T_j=40+18\times(0{,}5+0{,}3+2{,}0)=40+18\times2{,}8=90{,}4\ ^\circ\mathrm{C}$</span>.</li>
    <li>Zorlanmış hava ile <span class="inline-math">$R_{\theta sa}=0{,}9\ ^\circ\mathrm{C/W}$</span>’a inerse: <span class="inline-math">$T_j=40+18\times1{,}7=70{,}6\ ^\circ\mathrm{C}$</span>. Sıcaklık 20 °C düşer; Arrhenius yaklaşımıyla birçok bozulma mekanizması için ömür yaklaşık 4 kat uzar.</li>
    <li>Ters kontrol: <span class="inline-math">$T_{j,\max}=150\ ^\circ\mathrm{C}$</span> hedefiyle izin verilen <span class="inline-math">$R_{\theta sa}\le (150-40)/18-0{,}8=6{,}11-0{,}8=5{,}31\ ^\circ\mathrm{C/W}$</span>; seçilen 2,0 değeri rahatça bu sınırın altındadır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Endüktör akı yoğunluğunu <span class="inline-math">$B=L I/(N A_e)$</span> yerine yalnızca akımla orantılı sanmak ya da sarım sayısını unutmak. Ayrıca ferritin doygunluk akısının sıcaklıkla düştüğünü (örneğin 100 °C’de oda sıcaklığına göre %15–20 azalabildiğini) hesaba katmamak, soğukta çalışan iyi bir tasarımın sıcakta doygunluğa girmesine yol açar. Bakır kaybını da yalnızca DC dirençle hesaplamak yüksek frekansta ciddi hata getirir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Manyetik bileşenleri ölçerken LCR metre yalnızca küçük sinyal endüktansını verir; doygunluk akımını görmek için endüktörü darbe akımıyla sürüp akım tepe değerinde endüktansın düşüşü izlenmelidir. Sargı sıcaklığını direnç değişiminden kestirmek için bakırın sıcaklık katsayısını (<span class="inline-math">$\approx0{,}00393/^\circ\mathrm{C}$</span>) kullanabilirsiniz. Termal kamera ve termokupl ile sıcak noktaları doğrulayın; yüksek gerilimli çekirdeklerde test sonrası kondansatörleri boşaltıp, sıcak yüzeylere dokunmadan önce soğumayı bekleyin.
</div>
`;
