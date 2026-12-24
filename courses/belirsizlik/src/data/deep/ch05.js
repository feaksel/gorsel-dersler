export default String.raw`
<h3>Açı birimleri ve altın miliradyan kuralı</h3>
<p>Açısal doğruluk şartnamelerinde üç birim karşınıza çıkar: derece (<span class="inline-math">$^\circ$</span>), miliderece (<span class="inline-math">$\text{mdeg} = 10^{-3}\,^\circ$</span>) ve miliradyan (<span class="inline-math">$\text{mrad} = 10^{-3}\ \text{rad}$</span>). Temel dönüşüm ilişkileri:</p>

<div class="fcard">
  <span class="flabel">AÇI DÖNÜŞÜMLERİ VE ÇAPRAZ MENZİL</span>
  <div class="fmath">$$1\ \text{rad} = \frac{180^\circ}{\pi} \approx 57{,}2958^\circ, \qquad 1^\circ \approx 17{,}4533\ \text{mrad}, \qquad 1\ \text{mrad} \approx 57{,}30\ \text{mdeg}$$</div>
  <p>Küçük açılarda (<span class="inline-math">$\sin\theta \approx \theta$</span>) çapraz menzil hatası doğrudan menzil ile çarpılır: <span class="inline-math">$\sigma_{\text{çapraz}} = R\cdot \sigma_\theta$</span>. Altın pratik kural: <strong>1 mrad = 1 m / km</strong>.</p>
</div>

<h3>Polar kovaryansın Kartezyen uzaya dönüşümü (Jakobiyen)</h3>
<p>Bir radar hedefi kutupsal <span class="inline-math">$(R, \psi)$</span> koordinatlarında bağımsız <span class="inline-math">$\sigma_R$</span> ve <span class="inline-math">$\sigma_\psi$</span> hatalarıyla ölçsün. Kartezyen konum <span class="inline-math">$x = R\cos\psi,\ y = R\sin\psi$</span> olduğundan birinci mertebe doğrusallaştırma (Jakobiyen <span class="inline-math">$J$</span>) kovaryansı şöyle dönüştürür:</p>
<div class="fcard">
  <span class="flabel">POLAR → KARTEZYEN KOVARYANS DÖNÜŞÜMÜ</span>
  <div class="fmath">$$J = \begin{bmatrix}\cos\psi & -R\sin\psi \\ \sin\psi & R\cos\psi\end{bmatrix}, \qquad P_{xy} = J \begin{bmatrix}\sigma_R^2 & 0 \\ 0 & \sigma_\psi^2\end{bmatrix} J^\top = R_{\text{rot}}(\psi)\begin{bmatrix}\sigma_R^2 & 0 \\ 0 & (R\sigma_\psi)^2\end{bmatrix} R_{\text{rot}}^\top(\psi)$$</div>
  <p>Bu matris çarpımının geometrik anlamı kristal berraklığındadır: elipsin bir ekseni daima görüş hattı (LOS) boyunca <span class="inline-math">$\sigma_R$</span> uzunluğunda, ona dik diğer eksen ise çapraz menzil yönünde <span class="inline-math">$R\sigma_\psi$</span> uzunluğundadır. Uzak menzilde <span class="inline-math">$R\sigma_\psi \gg \sigma_R$</span> olduğu için 3B elipsoid ince bir <strong>krep (disk)</strong> şeklini alır.</p>
</div>

<h3>Hüzme genişliği, monopulse oranlaması ve SNR</h3>
<p>Tek darbeli (monopulse) bir radar, toplam (<span class="inline-math">$\Sigma$</span>) ve fark (<span class="inline-math">$\Delta$</span>) anten desenlerinin oranından hedef açısını ölçer. Termal gürültü kaynaklı açısal standart sapma:</p>
<div class="fcard">
  <span class="flabel">MONOPULSE AÇISAL DOĞRULUK FORMÜLÜ</span>
  <div class="fmath">$$\sigma_{\theta,\text{termal}} = \frac{\theta_{3\text{dB}}}{k_m \sqrt{2\,\mathrm{SNR}}}, \qquad \sigma_\theta = \sqrt{\sigma_{\theta,\text{termal}}^2 + \sigma_{\theta,\text{taban}}^2}$$</div>
  <p>Burada <span class="inline-math">$\theta_{3\text{dB}}$</span> 3 dB anten hüzme genişliği, <span class="inline-math">$k_m \approx 1{,}5\text{–}1{,}6$</span> tipik monopulse eğim katsayısı, <span class="inline-math">$\sigma_{\theta,\text{taban}}$</span> ise anten/radom kalibrasyon tabanıdır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 10 km vs. 60 km’de aynı radarın çapraz menzil hatası</h4>
  <ol>
    <li>Radar açısal doğruluğu <span class="inline-math">$\sigma_\theta = 2{,}0\ \text{mrad} \approx 0{,}115^\circ$</span> (115 mdeg) olsun.</li>
    <li><span class="inline-math">$R = 10\ \text{km}$</span>’de: <span class="inline-math">$\sigma_{\text{çapraz}} = 10\ \text{km} \times 2{,}0\ \text{m/km} = 20\ \text{m}$</span> (<span class="inline-math">$3\sigma = 60\ \text{m}$</span>).</li>
    <li><span class="inline-math">$R = 60\ \text{km}$</span>’de: <span class="inline-math">$\sigma_{\text{çapraz}} = 60 \times 2{,}0 = 120\ \text{m}$</span> (<span class="inline-math">$3\sigma = 360\ \text{m}$</span>).</li>
    <li>Aynı sırada menzil hatası sabit <span class="inline-math">$\sigma_R = 15\ \text{m}$</span> kalıyorsa, 60 km’deki en-boy oranı <span class="inline-math">$120 / 15 = 8:1$</span> olur!</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Monopulse hüzmeden açısal 1σ hesabı</h4>
  <ol>
    <li>Anten hüzme genişliği <span class="inline-math">$\theta_{3\text{dB}} = 2{,}0^\circ \approx 34{,}91\ \text{mrad}$</span>, <span class="inline-math">$k_m = 1{,}6$</span>, <span class="inline-math">$\mathrm{SNR} = 16\ \text{dB} \Rightarrow \mathrm{SNR}_{\text{lin}} \approx 39{,}81$</span>.</li>
    <li>Termal açısal 1σ: <span class="inline-math">$\sigma_{\theta,\text{termal}} = 34{,}91 / (1{,}6 \times \sqrt{2 \times 39{,}81}) = 34{,}91 / (1{,}6 \times 8{,}923) \approx 2{,}45\ \text{mrad}$</span> (<span class="inline-math">$0{,}140^\circ$</span>).</li>
    <li>Kalibrasyon tabanı <span class="inline-math">$\sigma_{\theta,\text{taban}} = 0{,}8\ \text{mrad}$</span> ise: <span class="inline-math">$\sigma_\theta = \sqrt{2{,}45^2 + 0{,}8^2} \approx 2{,}58\ \text{mrad}$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 45° yanca açısında Kartezyen kovaryansın köşegen dışı korelasyonu</h4>
  <ol>
    <li><span class="inline-math">$R = 50\ \text{km}$</span>, <span class="inline-math">$\psi = 45^\circ$</span>, <span class="inline-math">$\sigma_R = 10\ \text{m}$</span>, <span class="inline-math">$R\sigma_\psi = 100\ \text{m}$</span>.</li>
    <li><span class="inline-math">$\sigma_x^2 = \sigma_y^2 = 0{,}5\times(10^2 + 100^2) = 5050\ \text{m}^2 \Rightarrow \sigma_x = \sigma_y \approx 71{,}1\ \text{m}$</span>.</li>
    <li>Kovaryans terimi: <span class="inline-math">$\mathrm{Cov}(x,y) = 0{,}5\times(10^2 - 100^2) = -4950\ \text{m}^2$</span> → korelasyon <span class="inline-math">$\rho = -4950 / 5050 \approx -0{,}980$</span>!</li>
    <li>Köşegen dışı terimi (<span class="inline-math">$\rho = -0{,}98$</span>) atıp yalnızca <span class="inline-math">$\sigma_x = \sigma_y = 71\ \text{m}$</span> dairesi çizerseniz çapraz yöndeki 100 m’lik gerçek hatayı %29 eksik, radyal yöndeki 10 m’yi ise 7 kat fazla göstermiş olursunuz!</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Çok geniş açısal belirsizlikte (<span class="inline-math">$\sigma_\psi > 5^\circ$</span>) doğrusal Jakobiyen elipsi “muz” (<em>banana</em>) biçimli gerçek kutupsal yayılımı temsil edemez; bu durumda Unscented Dönüşüm (UT) veya Monte Carlo örneklemesi kullanılmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Şartnamelerde “mdeg” (miliderece) ile “mrad” (miliradyan) birimini karıştırmak tam <strong>57,3 kat</strong> hataya yol açar! 100 mdeg, 100 mrad değildir; yalnızca 1,745 mrad’dır. Her tablo başlığında birimi açıkça yazın ve kodda tüm iç hesapları SI birimi olan radyanla yapın.
</div>
`;
