export default String.raw`
<h3>1B’den 2B ve 3B’ye geçiş tuzağı (Ki-Kare Yasası)</h3>
<p>Mühendislikte en sık yapılan istatistik hatası, 1 boyutlu 68–95–99,7 kuralını doğrudan 2 boyutlu dairelere veya 3 boyutlu kürelere uygulamaktır. İki bağımsız standart normal değişkenin kareleri toplamı <span class="inline-math">$Q = (x/\sigma_x)^2 + (y/\sigma_y)^2$</span>, iki serbestlik dereceli <strong>ki-kare (<span class="inline-math">$\chi^2_2$</span>)</strong> dağılımına uyar ve kapalı formda Rayleigh/üstel olasılık verir:</p>

<div class="fcard">
  <span class="flabel">2B ELİPS KAPSAMA OLASILIĞI (<span class="inline-math">$\chi^2_2$</span>)</span>
  <div class="fmath">$$P\!\left(\mathbf{e}^\top P^{-1}\mathbf{e} \le k^2\right) = 1 - e^{-k^2/2}$$</div>
  <p>Bu formüle göre 2B’de: <span class="inline-math">$k=1 \Rightarrow \%39{,}35$</span>, <span class="inline-math">$k=2 \Rightarrow \%86{,}47$</span>, <span class="inline-math">$k=3 \Rightarrow \%98{,}89$</span>! İki boyutta <span class="inline-math">$\%95$</span> kapsama için <span class="inline-math">$k = \sqrt{-2\ln(0{,}05)} \approx 2{,}4477$</span>, <span class="inline-math">$\%99{,}73$</span> kapsama için <span class="inline-math">$k \approx 3{,}439$</span> gerekir.</p>
</div>

<p>Üç boyutta ise (<span class="inline-math">$\chi^2_3$</span>) kapsama daha da düşer: <span class="inline-math">$k=1 \Rightarrow \%19{,}87$</span>, <span class="inline-math">$k=2 \Rightarrow \%73{,}85$</span>, <span class="inline-math">$k=3 \Rightarrow \%97{,}07$</span>. Üç boyutta <span class="inline-math">$\%99$</span> kapsama için <span class="inline-math">$k \approx 3{,}368$</span> gerekir.</p>

<h3>Kovaryans matrisi P, özdeğerler ve dönme açısı</h3>
<p>İki boyutlu bir hata vektörü <span class="inline-math">$\mathbf{e} = [e_x,\, e_y]^\top$</span>’nin kovaryans matrisi:</p>
<div class="fcard">
  <span class="flabel">2B KOVARYANS MATRİSİ VE ÖZDEĞER GEOMETRİSİ</span>
  <div class="fmath">$$P = \begin{bmatrix}\sigma_x^2 & \rho\sigma_x\sigma_y \\ \rho\sigma_x\sigma_y & \sigma_y^2\end{bmatrix}, \qquad \tan(2\phi) = \frac{2\rho\sigma_x\sigma_y}{\sigma_x^2 - \sigma_y^2}$$</div>
  <p>Özdeğerler <span class="inline-math">$\lambda_{1,2} = \frac{\sigma_x^2+\sigma_y^2}{2} \pm \sqrt{\left(\frac{\sigma_x^2-\sigma_y^2}{2}\right)^2 + (\rho\sigma_x\sigma_y)^2}$</span> olarak bulunur. <span class="inline-math">$k\sigma$</span> elipsinin büyük ve küçük yarı eksenleri <span class="inline-math">$a = k\sqrt{\lambda_1}$</span> ve <span class="inline-math">$b = k\sqrt{\lambda_2}$</span>’dir; büyük eksen x ekseniyle <span class="inline-math">$\phi$</span> açısı yapar.</p>
</div>

<h3>2B mühendislik metrikleri: CEP, R95, DRMS, 2DRMS</h3>
<p>İzotropik (<span class="inline-math">$\sigma_x = \sigma_y = \sigma,\ \rho = 0$</span>) durumda en yaygın 2B doğruluk ölçütleri tek bir çarpanla birbirine dönüşür:</p>
<div class="fcard">
  <span class="flabel">İZOTROPİK 2B DÖNÜŞÜM KATSAYILARI</span>
  <div class="fmath">$$\mathrm{CEP}_{50} = 1{,}1774\,\sigma\ (\%50), \quad \mathrm{DRMS} = \sqrt{2}\,\sigma \approx 1{,}4142\,\sigma\ (\%63{,}2), \quad \mathrm{R95} = 2{,}4477\,\sigma\ (\%95), \quad 2\mathrm{DRMS} = 2{,}8284\,\sigma\ (\%98{,}2)$$</div>
  <p>Anizotropik (<span class="inline-math">$\sigma_{\text{küçük}} / \sigma_{\text{büyük}} \ge 0{,}3$</span>) durumda pratik CEP yaklaşımı: <span class="inline-math">$\mathrm{CEP} \approx 0{,}5887(\sigma_1 + \sigma_2)$</span> (burada <span class="inline-math">$\sigma_1=\sqrt{\lambda_1},\ \sigma_2=\sqrt{\lambda_2}$</span>). Genel DRMS tanımı ise <span class="inline-math">$\mathrm{DRMS} = \sqrt{\sigma_x^2 + \sigma_y^2} = \sqrt{\lambda_1 + \lambda_2}$</span>’dir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Eğik 2B kovaryans elipsinin eksenleri ve açısı</h4>
  <ol>
    <li>Verilenler: <span class="inline-math">$\sigma_x = 40\ \text{m}$</span>, <span class="inline-math">$\sigma_y = 30\ \text{m}$</span>, korelasyon <span class="inline-math">$\rho = +0{,}6$</span>.</li>
    <li>Kovaryans matrisi: <span class="inline-math">$P = \begin{bmatrix}1600 & 720 \\ 720 & 900\end{bmatrix}\ \text{m}^2$</span>.</li>
    <li>Ortalama ve fark: <span class="inline-math">$(1600+900)/2 = 1250$</span>, <span class="inline-math">$(1600-900)/2 = 350$</span>.</li>
    <li>Karekök terimi: <span class="inline-math">$\sqrt{350^2 + 720^2} = \sqrt{122500 + 518400} = \sqrt{640900} \approx 800{,}56\ \text{m}^2$</span>.</li>
    <li>Özdeğerler: <span class="inline-math">$\lambda_1 = 2050{,}56 \Rightarrow \sigma_1 = 45{,}28\ \text{m}$</span>; <span class="inline-math">$\lambda_2 = 449{,}44 \Rightarrow \sigma_2 = 21{,}20\ \text{m}$</span>.</li>
    <li>Dönme açısı: <span class="inline-math">$\tan(2\phi) = 1440 / 700 = 2{,}057 \Rightarrow 2\phi \approx 64{,}1^\circ \Rightarrow \phi \approx 32{,}0^\circ$</span>.</li>
    <li><span class="inline-math">$3\sigma$</span> elipsi (<span class="inline-math">$\%98{,}89$</span>): büyük yarı eksen <span class="inline-math">$135{,}8\ \text{m}$</span>, küçük yarı eksen <span class="inline-math">$63{,}6\ \text{m}$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Aynı sensörün 4 farklı metrikle raporlanması</h4>
  <ol>
    <li>İzotropik bir GNSS alıcısının yatay eksen standart sapması <span class="inline-math">$\sigma_E = \sigma_N = 10\ \text{m}$</span> olsun.</li>
    <li><span class="inline-math">$\mathrm{CEP} = 1{,}1774 \times 10 = 11{,}8\ \text{m}$</span> (<span class="inline-math">$\%50$</span>).</li>
    <li><span class="inline-math">$\mathrm{DRMS} = 1{,}4142 \times 10 = 14{,}1\ \text{m}$</span> (<span class="inline-math">$\%63{,}2$</span>).</li>
    <li><span class="inline-math">$\mathrm{R95} = 2{,}4477 \times 10 = 24{,}5\ \text{m}$</span> (<span class="inline-math">$\%95$</span>).</li>
    <li><span class="inline-math">$3\sigma$</span> dairesi <span class="inline-math">$= 30{,}0\ \text{m}$</span> (<span class="inline-math">$\%98{,}89$</span>). R95, CEP’nin tam <span class="inline-math">$2{,}079$</span> katıdır!</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 2B’de tam %99,73 kapsama için gereken ölçek</h4>
  <ol>
    <li>İstenen kapsama <span class="inline-math">$P = 0{,}9973$</span> olsun.</li>
    <li><span class="inline-math">$1 - e^{-k^2/2} = 0{,}9973 \Rightarrow e^{-k^2/2} = 0{,}0027$</span>.</li>
    <li><span class="inline-math">$k = \sqrt{-2\ln(0{,}0027)} = \sqrt{11{,}829} \approx 3{,}439$</span>.</li>
    <li>Yani 2B dairesel pencerede 1B’deki <span class="inline-math">$\%99{,}73$</span> güvenini tutturmak için yarıçap <span class="inline-math">$3\sigma$</span> değil <span class="inline-math">$3{,}44\sigma$</span> olmalıdır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “X ve Y eksenlerinin her ikisi de ±3σ (%99,73) içindeyse toplam 2B olasılık %99,73’tür” demek yanlıştır. Kare kutu (<span class="inline-math">$|e_x|\le 3\sigma, |e_y|\le 3\sigma$</span>) için olasılık <span class="inline-math">$0{,}9973^2 = \%99{,}46$</span>, <em>dairesel</em> 3σ (<span class="inline-math">$\sqrt{e_x^2+e_y^2}\le 3\sigma$</span>) için ise köşeler kesildiğinden yalnızca <span class="inline-math">$\%98{,}89$</span>’dur!
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> İki farklı üreticinin sensör kataloglarını karşılaştırırken biri CEP, diğeri R95 veya 2DRMS vermiş olabilir. Karşılaştırmadan önce hepsini ortak bir eksen standart sapmasına (<span class="inline-math">$\sigma$</span>) veya R95’e çevirin; aksi hâlde aynı performansa sahip iki sensör arasında 2 kat fark varmış gibi yanılırsınız (<em>NovAtel / ION GNSS Accuracy Standards</em>).
</div>
`;
