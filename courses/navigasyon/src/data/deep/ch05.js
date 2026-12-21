export default String.raw`
<h3>Tutum entegrasyonu ve kuaterniyon kinematiği</h3>
<p>Strapdown bir atalet navigasyon sisteminde jiroskop gövdeye sabittir; ölçülen açısal hız $\boldsymbol\omega^b$ gövde çerçevesindedir. Yönelim $\mathbf R_b^n$ veya birim kuaterniyon $\mathbf q$ ile taşınır. Sürekli zaman denklemleri:</p>
<div class="fcard">
  <span class="flabel">TUTUM KİNEMATİĞİ</span>
  <div class="fmath">$$\dot{\mathbf R}_b^n=\mathbf R_b^n\,[\boldsymbol\omega^b]_\times,\qquad [\boldsymbol\omega]_\times=\begin{bmatrix}0&-\omega_z&\omega_y\\\omega_z&0&-\omega_x\\-\omega_y&\omega_x&0\end{bmatrix}$$</div>
  <div class="fmath">$$\dot{\mathbf q}=\tfrac12\,\mathbf q\otimes[0,\ \omega_x,\ \omega_y,\ \omega_z],\qquad \mathbf q_{k+1}=\mathbf q_k\otimes\exp\!\left(\tfrac12\boldsymbol\omega\Delta t\right)$$</div>
  <p>Sayısal uygulamada küçük dönüş için $\delta\mathbf q\approx[1,\ \tfrac12\omega_x\Delta t,\ \tfrac12\omega_y\Delta t,\ \tfrac12\omega_z\Delta t]$ kullanılır, ardından $\mathbf q\leftarrow\mathbf q/\|\mathbf q\|$ ile norm düzeltilir. Yüksek dönüş hızlarında ($\|\omega\|\Delta t$ büyükse) tek adım yerine alt adımlar veya kapalı form (Rodrigues) tercih edilir.</p>
</div>

<h3>Ölü hesap ve hata büyümesi</h3>
<p>Ölü hesapta (dead reckoning) konum, hızın veya ivmenin entegrasyonuyla ilerletilir: $\mathbf p_{k+1}=\mathbf p_k+\mathbf v_k\Delta t+\tfrac12\mathbf a_k\Delta t^2$. Atalet navigasyonunda yerçekimi ölçümden çıkarıldıktan sonra kalan $\mathbf a^n=\mathbf R_b^n\mathbf f^b+\mathbf g^n$ bir kez entegre edilerek hız, bir kez daha entegre edilerek konum bulunur. Hataların zamanla büyümesi karakteristiktir:</p>
<table>
  <thead><tr><th>Hata kaynağı</th><th>Hız hatası</th><th>Konum hatası</th><th>Örnek</th></tr></thead>
  <tbody>
    <tr><td>İvme biası $b_a$</td><td>$b_a t$</td><td>$\tfrac12 b_a t^2$</td><td>1 mg → 60 s’de 17,7 m, 1 saatte 63,6 km</td></tr>
    <tr><td>İvme beyaz gürültüsü</td><td>$\propto\sqrt t$</td><td>$\propto t^{3/2}$</td><td>VRW 0,03 m/s/√h → 60 s’de ~0,2 m</td></tr>
    <tr><td>Jiroskop biası $b_g$ (tilt)</td><td>$\tfrac12 g b_g t^2$</td><td>$\tfrac16 g b_g t^3$</td><td>1 °/h → 60 s’de 1,7 m, 1 saatte ~370 km</td></tr>
  </tbody>
</table>
<p>Bu büyüme hızları, ölü hesabın neden yalnızca mutlak referanslar arasında kısa süreli bir köprü olduğunu gösterir. Gerçek sistemlerde yerçekimi eğikliği ve Dünya eğriliği doğal bir geri besleme (Schuler döngüsü, periyot ~84,4 dk) oluşturur; ancak bu, kalibrasyonsuz sensörlerin hatasını yok etmez.</p>

<h3>Gimbal lock, Euler ve kuaterniyon</h3>
<p>Euler açıları üç sayıdır ve sezgiseldir; fakat Z-Y-X sırasında $\theta=\pm90^\circ$ olduğunda $\mathbf R_z$ ve $\mathbf R_x$ aynı eksene hizalanır. Bu noktada yaw ve roll türevleri $\dot\psi,\dot\phi$ arasındaki ayrım kaybolur: açısal hızlar $\sec\theta$ çarpanıyla büyür ve sayısal olarak ıraksar. Kuaterniyon dört bileşenlidir, birim küre üzerinde tanımlıdır ve hiçbir yönelimde tekillik üretmez. İki kuaterniyon arasında geçiş slerp ile yapılır: $\mathbf q(u)=\dfrac{\sin((1-u)\Omega)}{\sin\Omega}\mathbf q_0+\dfrac{\sin(u\Omega)}{\sin\Omega}\mathbf q_1$; burada $\cos\Omega=\mathbf q_0\cdot\mathbf q_1$ ve işaret $\Omega\le90^\circ$ olacak şekilde seçilir. Kuaterniyon $-q$ aynı dönüşü temsil ettiğinden normalizasyon ve işaret tutarlılığı önemlidir.</p>

<h3>Tamamlayıcı filtre, Mahony ve Madgwick</h3>
<p>Tamamlayıcı filtre, jiroskop entegrasyonunun yüksek frekanslı doğruluğu ile ivmeölçer/manyetometrenin uzun süreli kararlılığını tek fark denkleminde birleştirir:</p>
<div class="fcard">
  <span class="flabel">TAMAMLAYICI FİLTRE</span>
  <div class="fmath">$$\hat\theta_k=\alpha\left(\hat\theta_{k-1}+\omega_k\Delta t\right)+(1-\alpha)\,\theta_{\text{acc},k},\qquad \tau=\frac{\alpha\Delta t}{1-\alpha},\qquad f_c=\frac{1}{2\pi\tau}$$</div>
  <p>Transfer fonksiyonu $H_{\text{lp}}(z)=\dfrac{1-\alpha}{1-\alpha z^{-1}}$ alçak geçiren, $H_{\text{hp}}=1-H_{\text{lp}}$ ise yüksek geçiren koldur. $\alpha$ bire yaklaştıkça filtre jiroskopa daha çok güvenir, zaman sabiti uzar, kesim frekansı düşer. Mahony filtresi ölçülen yerçekimi ve manyetik vektörlerle tahmin edilen vektörlerin çapraz çarpımından oransal-integral (PI) düzeltici üretip jiroskop ölçümüne ekler. Madgwick filtresi ise kuaterniyonu, ivme ve manyetometre hata fonksiyonunun gradyanı yönünde bir adım günceller. Her ikisi de hesaplama yükü çok düşük olduğu için gömülü sistemlerde yaygındır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Kuaterniyon adımı</h4>
  <ol>
    <li>Başlangıç yönelimi kimlik $\mathbf q_0=[1,0,0,0]$; açısal hız $\boldsymbol\omega=[0,0,90^\circ/\text{s}]$ (z ekseni), $\Delta t=0{,}01$ s.</li>
    <li>Küçük dönüş $\delta\mathbf q\approx[1,\ 0,\ 0,\ \tfrac12\times(\pi/2)\times0{,}01]=[1,0,0,0{,}007854]$.</li>
    <li>Çarpım $\mathbf q_1\approx[1,0,0,0{,}007854]$; norm $\sqrt{1+0{,}007854^2}=1{,}000031$; normalize $\mathbf q_1\approx[0{,}9999995,0,0,0{,}007854]$.</li>
    <li>100 adım sonra toplam dönüş $90^\circ$’ye ulaşır ve kuaterniyon $[\cos45^\circ,0,0,\sin45^\circ]$’e yaklaşır. Norm düzeltmesi yapılmazsa yuvarlama hataları birikerek ölçek bozulmasına yol açar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Jiroskop biası ve tilt kaynaklı konum hatası</h4>
  <ol>
    <li>$b_g=1\ ^\circ/\text{h}=4{,}8481\times10^{-6}$ rad/s sabit bias ile 60 s sonunda oluşan tilt $\theta=b_g t=2{,}909\times10^{-4}$ rad $=0{,}01667^\circ$.</li>
    <li>Yatay ivme hatası $a_h\approx g\theta=9{,}80665\times2{,}909\times10^{-4}=2{,}853\times10^{-3}$ m/s² (bu değer zamanla doğrusal artar).</li>
    <li>60 s’de konum hatası $\frac16 g b_g t^3=\frac16\times9{,}80665\times4{,}8481\times10^{-6}\times216\,000=1{,}71$ m.</li>
    <li>3600 s’de aynı formül $\frac16\times9{,}80665\times4{,}8481\times10^{-6}\times4{,}6656\times10^{10}\approx3{,}70\times10^5$ m $=370$ km verir. Bu teorik üst sınırdır; gerçek INS’te Schuler geri beslemesi ve GNSS düzeltmesi hatayı sınırlar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Tamamlayıcı filtre kesim frekansı ve zayıflatma</h4>
  <ol>
    <li>$\alpha=0{,}98$, $\Delta t=0{,}01$ s: $\tau=\dfrac{0{,}98\times0{,}01}{0{,}02}=0{,}49$ s; $f_c=\dfrac{1}{2\pi\times0{,}49}=0{,}325$ Hz.</li>
    <li>0,1 Hz’lik yavaş salınımda alçak geçiren kazancı $|H_{\text{lp}}|=\dfrac{0{,}02}{\sqrt{1+0{,}98^2-2\times0{,}98\cos(2\pi\times0{,}1\times0{,}01)}}\approx0{,}955$; yani ivmeölçer bilgisinin %95’i geçer.</li>
    <li>1 Hz’lik hızlı gürültüde $|H_{\text{lp}}|\approx0{,}306$; gürültünün büyük kısmı bastırılır. Aynı frekansta yüksek geçiren jiroskop kolu $|H_{\text{hp}}|\approx0{,}952$ kazanç verir.</li>
    <li>$\alpha=0{,}95$ seçilseydi $\tau=0{,}19$ s, $f_c=0{,}838$ Hz olur; filtre ivmeölçere daha çok güvenir, gürültü artar ama jiroskop biasına tepki hızlanır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Tamamlayıcı filtreyi “jiroskop biasını sonsuza kadar düzelten” bir araç sanmak. İvmeölçer referansı sürekli yanlışsa (örneğin uzun süreli hızlanma veya merkezcil ivme) filtre yanlış tilti doğru kabul eder ve jiroskop biasını ona uydurur. Ayrıca dönüş matrisini güncellerken her adımda ortogonalize etmemek ($\mathbf R^{\mathsf T}\mathbf R=\mathbf I$ kaybı) veya kuaterniyonu normalize etmemek zamanla ölçek bozulmasına yol açar; Euler açılarını hızlı dönüşlerde birinci dereceden güncellemek de commutativity olmadığı için hata üretir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Tutum filtresini sahada doğrularken: (1) cihazı bilinen bir konumda sabit tutup 2–5 dk bekleyin, roll/pitch sapmasını ve jiroskop entegrasyonunun kaymasını kaydedin, (2) 90° döndürüp geri getirin — histerezis varsa kalibrasyon veya eksen kaçıklığı vardır, (3) manyetik bozulma testi için cihazı çelik masa üzerine koyup yön hatasını karşılaştırın, (4) uzun süreli uçuşta manyetometre yerine GNSS rota açısını referans alan kontrol noktaları ekleyin. Her testin çıktısını filtre parametreleriyle birlikte saklayın.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>D. H. Titterton &amp; J. L. Weston, <em>Strapdown Inertial Navigation Technology</em>, 2. baskı, IET, 2004.</li>
  <li>S. Madgwick, <em>An efficient orientation filter for inertial and inertial/magnetic sensor arrays</em>, rapor x-io, 2010.</li>
  <li>R. Mahony, T. Hamel &amp; J.-M. Pflimlin, “Nonlinear Complementary Filters on the Special Orthogonal Group”, <em>IEEE Trans. Automatic Control</em>, 53(5), 2008.</li>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, bölüm 5–6, Artech House, 2013.</li>
</ul>
`;
