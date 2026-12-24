export default String.raw`
<h3>Gerçek radar hata kaynakları bütçesi</h3>
<p>Termal gürültü, bir radarın açısal hatasının yalnızca başlangıç noktasıdır. Gerçek sahada en az dört ana fiziksel hata kaynağı birlikte çalışır:</p>
<ul>
  <li><strong>Termal gürültü (<span class="inline-math">$\sigma_{\text{termal}}$</span>):</strong> <span class="inline-math">$1/\sqrt{\mathrm{SNR}}$</span> ile ölçeklenir; uzak menzilde (<span class="inline-math">$\mathrm{SNR} \propto R^{-4}$</span>) hızla baskınlaşır.</li>
  <li><strong>Hedef parıltısı / Glint (<span class="inline-math">$\sigma_{\text{glint}}$</span>):</strong> Karmaşık hedefteki çoklu yansıtıcıların faz girişimi görünür yansıma merkezini fiziksel boyut <span class="inline-math">$L$</span> mertebesinde kaydırır (<span class="inline-math">$\sigma_{\text{glint,çapraz}} \approx 0{,}15\text{–}0{,}35\,L$</span>); açısal olarak <span class="inline-math">$\sigma_{\theta,\text{glint}} \propto L/R$</span> olduğundan <em>kısa menzilde</em> baskındır!</li>
  <li><strong>Çoklu yol (Multipath):</strong> Deniz veya düz zemin yansımasının doğrudan yankıyla girişimi; özellikle alçak irtifa yükseliş kanalında ağır salınımlar doğurur.</li>
  <li><strong>Atmosferik kırılma ve kalibrasyon artığı:</strong> Troposferin kırılma indisi (<span class="inline-math">$N$</span>) radyo ışınını büker; radom faz bozulması ve eksen hizalama artığı alt tabanı belirler.</li>
</ul>

<h3>AESA tarama açısı (FOR) ve kosinüs yasası</h3>
<p>Düzlemsel bir faz dizili (AESA) anten, hüzmeyi anten normalinden <span class="inline-math">$\theta_{\text{scan}}$</span> açısıyla elektronik olarak yönlendirdiğinde hedef doğrultusuna iz düşen etkin açıklık <span class="inline-math">$D_{\text{etkin}} = D_0\cos\theta_{\text{scan}}$</span> olur. Bunun açısal doğruluğa etkisi çift yönlüdür:</p>
<div class="fcard">
  <span class="flabel">AESA TARAMA AÇISININ AÇISAL SİGMAYA ETKİSİ</span>
  <div class="fmath">$$\theta_{3\text{dB}}(\theta) \approx \frac{\theta_{3\text{dB}}(0)}{\cos\theta}, \qquad G(\theta) \approx G_0(\cos\theta)^\alpha \;\;(\alpha \approx 1{,}2\text{–}1{,}5)$$</div>
  <div class="fmath">$$\mathrm{SNR}(\theta) \propto G^2(\theta) \propto (\cos\theta)^{2\alpha} \;\Longrightarrow\; \sigma_{\theta,\text{termal}}(\theta) \approx \frac{\sigma_{\theta,\text{termal}}(0)}{(\cos\theta)^{1+\alpha}}$$</div>
  <p>Yalnızca geometrik hüzme genişlemesi (<span class="inline-math">$1/\cos\theta$</span>) bile 60°’de 2× artış yaratırken, iki yönlü kazanç kaybı (<span class="inline-math">$\alpha \approx 1{,}2$</span>) dahil edildiğinde termal açısal sigma 60°’de <span class="inline-math">$0{,}5^{-2{,}2} \approx 4{,}6$</span> kata kadar fırlayabilir! Bu nedenle AESA sistemleri pratikte çoğunlukla <span class="inline-math">$\pm 60^\circ$</span> tarama sınırında çalışır.</p>
</div>

<h3>Radyo ufku (4/3 Dünya yarıçapı) ve kesinti büyümesi</h3>
<p>Standart atmosferde kırılma indisi yükseklikle azaldığı için elektromanyetik ışınlar hafifçe aşağı bükülür. Bu etki, düz ışın geometrisinde Dünya yarıçapının <span class="inline-math">$R_{\text{eff}} = \frac{4}{3}R_E \approx 8495\ \text{km}$</span> alınmasıyla modellenir:</p>
<div class="fcard">
  <span class="flabel">4/3 RADYO UFKU DENKLEMİ</span>
  <div class="fmath">$$d_{\text{ufuk}}\ [\text{km}] \approx \sqrt{2 R_{\text{eff}} h_1} + \sqrt{2 R_{\text{eff}} h_2} \approx 4{,}12\left(\sqrt{h_{1,\text{m}}} + \sqrt{h_{2,\text{m}}}\right)$$</div>
  <p>Hedef bu mesafenin ötesinde ufuk altına inerse yeni radar ölçümü kesilir; iz filtresi yalnızca serbest öngörü (<em>coasting</em>) moduna geçer ve konum varyansı hız belirsizliğiyle <span class="inline-math">$\sigma_x^2(t) = \sigma_{x0}^2 + (\sigma_v t)^2 + \frac{1}{4}\sigma_a^2 t^4$</span> şeklinde şişer.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: AESA’da 0°, 45° ve 60° tarama açısında açısal belirsizlik</h4>
  <ol>
    <li>Anten normalinde (<span class="inline-math">$\theta=0^\circ$</span>) termal açısal hata <span class="inline-math">$\sigma_0 = 1{,}2\ \text{mrad}$</span>, kalibrasyon tabanı <span class="inline-math">$0{,}5\ \text{mrad}$</span>, eleman deseni üssü <span class="inline-math">$\alpha = 1{,}2$</span> olsun.</li>
    <li><strong>0°’de:</strong> <span class="inline-math">$\sigma_\theta(0^\circ) = \sqrt{1{,}2^2 + 0{,}5^2} = 1{,}30\ \text{mrad}$</span>.</li>
    <li><strong>45°’de:</strong> <span class="inline-math">$\cos 45^\circ = 0{,}7071$</span>, <span class="inline-math">$0{,}7071^{-2{,}2} \approx 2{,}14$</span> → termal <span class="inline-math">$2{,}57\ \text{mrad}$</span>, toplam <span class="inline-math">$\sqrt{2{,}57^2+0{,}5^2} = 2{,}62\ \text{mrad}$</span> (2,0× artış).</li>
    <li><strong>60°’de:</strong> <span class="inline-math">$\cos 60^\circ = 0{,}5$</span>, <span class="inline-math">$0{,}5^{-2{,}2} \approx 4{,}59$</span> → termal <span class="inline-math">$5{,}51\ \text{mrad}$</span>, toplam <span class="inline-math">$5{,}54\ \text{mrad}$</span> (4,3× artış!).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Glint vs. Termal gürültü geçiş mesafesi</h4>
  <ol>
    <li>Hedef kanat açıklığı <span class="inline-math">$L = 12\ \text{m}$</span> → çapraz glint <span class="inline-math">$\sigma_{\text{glint}} \approx 0{,}25 L = 3{,}0\ \text{m}$</span> (mesafeden bağımsız).</li>
    <li>Radar açısal hatası <span class="inline-math">$\sigma_\theta = 1{,}5\ \text{mrad}$</span> ise <span class="inline-math">$R = 1\ \text{km}$</span>’de termal çapraz hata yalnızca <span class="inline-math">$1{,}5\ \text{m}$</span> iken glint <span class="inline-math">$3{,}0\ \text{m}$</span> ile baskındır!</li>
    <li><span class="inline-math">$R = 20\ \text{km}$</span>’de ise termal çapraz hata <span class="inline-math">$30\ \text{m}$</span>’ye çıkarken glint hâlâ <span class="inline-math">$3{,}0\ \text{m}$</span> (<span class="inline-math">$\%1$</span> varyans payı) kalır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 36 m radar anteni ve 100 m irtifadaki hedefin radyo ufku</h4>
  <ol>
    <li>Radar anten yüksekliği <span class="inline-math">$h_1 = 36\ \text{m} \Rightarrow \sqrt{36} = 6$</span>.</li>
    <li>Hedef irtifası <span class="inline-math">$h_2 = 100\ \text{m} \Rightarrow \sqrt{100} = 10$</span>.</li>
    <li>4/3 radyo ufku: <span class="inline-math">$d_{\text{ufuk}} = 4{,}12 \times (6 + 10) = 65{,}9\ \text{km}$</span>. Hedef 16 m’ye inerse ufuk <span class="inline-math">$4{,}12\times(6+4) = 41{,}2\ \text{km}$</span>’ye daralır!</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> AESA radar şartnamesini yalnızca “boresight (0°)” değerinden alıp bütün ±60° sektör boyunca sabit <span class="inline-math">$\sigma_\theta$</span> varsaymak, sektör kenarındaki gerçek 3σ elipsini 2 ila 4 kat küçük hesaplamaya yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Deniz üzerinde alçak irtifa hedeflerinde çoklu yol yükseliş hatasını bastırmak için yalnızca tek frekanslı monopulse yetmez; frekans çevikliği (<em>frequency agility</em>), yüksek bakış açısı veya çift bant / elektro-optik destekli iz füzyonu kullanılır (<em>Barton, Radar System Analysis and Modeling</em>).
</div>
`;
