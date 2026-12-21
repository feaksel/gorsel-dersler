export default String.raw`
<h3>MEMS atalet sensörlerinin fiziği</h3>
<p>Mikroelektromekanik sistem (MEMS) ivmeölçerlerde silikon bir sismik kütle, mikro ölçekli yaylarla asılıdır. Kütleye ivme etki ettiğinde denge konumundan sapar; tarak biçimli hareketli ve sabit elektrotlar arasındaki kapasite farkı $\Delta C$ ölçülür ve gerilime çevrilir. Duyarlılık, kütle yer değiştirmesi $\Delta x = m a/k$ ile yay sabiti $k$ arasındaki orana bağlıdır. MEMS jiroskoplar ise elektrostatik olarak rezonansa sürülen bir kütlenin, gövde döndüğünde Coriolis kuvveti $\mathbf F_C=-2m(\boldsymbol\Omega\times\mathbf v)$ nedeniyle dik eksende sapmasını ölçer. Sapma miktarı dönüş hızıyla orantılıdır; dolayısıyla sensör doğrudan açısal hız $\omega$ verir, açı değil.</p>
<p>MEMS’in küçük kütlesi düşük maliyet, düşük güç ve küçük boyut sağlarken gürültü, bias kararsızlığı ve sıcaklık duyarlılığı gibi bedelleri de getirir. Taktik ve navigasyon sınıfı sistemlerde halka lazer jiroskopları (RLG), fiber optik jiroskoplar (FOG) veya rezonatör jiroskoplar kullanılır; bunların bias kararlılığı $0{,}001$–$0{,}1\ ^\circ/\text{h}$ mertebesine inebilir.</p>

<div class="fcard">
  <span class="flabel">İVMEÖLÇER VE JİROSKOP ÖLÇÜM MODELLERİ</span>
  <div class="fmath">$$\mathbf f^b=\mathbf R_b^{n\mathsf T}(\mathbf a^n-\mathbf g^n)+\mathbf b_a+\boldsymbol\varepsilon_a,\qquad \mathbf y_\omega=(1+\mathbf s)\boldsymbol\omega^b+\mathbf b_g+\boldsymbol\varepsilon_g$$</div>
  <p>$\mathbf g^n=[0,0,g]^{\mathsf T}$ NED’de aşağı yönlüdür ($g\approx9{,}80665$ m/s²). Durgun bir sensörde $\mathbf a^n=0$ olduğundan $\mathbf f^b=-\mathbf R_b^{n\mathsf T}\mathbf g^n$ olur; yani sensör yerçekimine karşı destek kuvvetini, yukarı yönlü $+1g$ özgül kuvvet olarak okur. Serbest düşüşte $\mathbf a^n=\mathbf g^n$ olduğundan $\mathbf f^b=0$’dır.</p>
</div>

<h3>İvmeölçerden tilt kestirimi</h3>
<p>z ekseni aşağı, x ileri, y sağ olan NED gövde konvansiyonunda durgun ivmeölçer ölçümü $\mathbf f^b=g[\sin\theta,\ -\sin\phi\cos\theta,\ -\cos\phi\cos\theta]^{\mathsf T}$ olur. Buradan roll ve pitch:</p>
<div class="fcard">
  <span class="flabel">YERÇEKİMİYLE TILT</span>
  <div class="fmath">$$\phi=\operatorname{atan2}(-f_y,\ -f_z),\qquad \theta=\operatorname{atan2}\!\left(f_x,\ \sqrt{f_y^2+f_z^2}\right)$$</div>
  <p>Formül yalnızca özgül kuvvetin neredeyse tamamen yerçekiminden geldiği durgun veya sabit hız durumlarında geçerlidir. Aracın ileri ivmesi $a_x$ ise $f_x$’e karışır ve pitch kestirimi $\operatorname{atan2}(a_x+g\sin\theta,\ g\cos\theta)$ kadar yanılır. Virajdaki merkezcil ivme $\omega\times v$ benzer biçimde roll’ü bozar. Bu yüzden ivmeölçer tilt için alçak geçiren, jiroskop ise yüksek geçiren referans olarak birleştirilir.</p>
</div>

<h3>Jiroskop entegrasyonu, bias ve gürültü birimleri</h3>
<p>Açı, açısal hızın zaman integralidir: $\theta(t)=\int_0^t\omega(\tau)\,d\tau$. Ayrık örneklemede $\theta_{k+1}=\theta_k+\omega_k\Delta t$ (Euler) veya trapez kuralı $\theta_{k+1}=\theta_k+\tfrac12(\omega_k+\omega_{k+1})\Delta t$ kullanılır. Ölçümde sabit bias $b$ varsa hata $\Delta\theta=b\,t$ ile doğrusal büyür. Rastgele beyaz gürültünün standart sapması ise karekök zamanla büyür: $\sigma_\theta(t)=\text{ARW}\cdot\sqrt{t}$.</p>
<table>
  <thead><tr><th>Büyüklük</th><th>Birim</th><th>Dönüşüm / not</th></tr></thead>
  <tbody>
    <tr><td>Açısal hız</td><td>rad/s veya °/s</td><td>$1\ ^\circ/\text{s}=0{,}0174533$ rad/s</td></tr>
    <tr><td>Bias</td><td>°/h veya rad/s</td><td>$1\ ^\circ/\text{h}=4{,}8481\times10^{-6}$ rad/s</td></tr>
    <tr><td>ARW</td><td>°/√h veya rad/√s</td><td>$0{,}5\ ^\circ/\sqrt{\text{h}} = 1{,}4544\times10^{-4}$ rad/√s</td></tr>
    <tr><td>Ölçek faktörü</td><td>ppm veya %</td><td>$0{,}1\%=1000$ ppm</td></tr>
    <tr><td>Gürültü yoğunluğu</td><td>°/s/√Hz</td><td>ARW[°/√h] = $60\times$ yoğunluk</td></tr>
  </tbody>
</table>
<p>Son satırdaki 60 çarpanı, 1 Hz örneklemede bir saatin 3600 örnek içermesinden gelir: $\text{ARW}=\sigma_\omega\sqrt{3600}=60\,\sigma_\omega$, burada $\sigma_\omega$ tek örneğin gürültü standart sapmasıdır (°/s). Veri sayfası gürültü yoğunluğunu °/s/√Hz veriyorsa ARW’ye çevirirken $60$ ile çarpmak gerekir; bu karışıklık sensör seçiminde sık hatalara yol açar.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Durgun ivmeölçerden tilt</h4>
  <ol>
    <li>Bir IMU durgun hâlde $\mathbf f=[+1{,}70,\ -2{,}44,\ -9{,}32]^{\mathsf T}$ m/s² ölçüyor. Önce büyüklük kontrolü: $\sqrt{1{,}70^2+2{,}44^2+9{,}32^2}=9{,}79$ m/s² (yerçekimiyle uyumlu).</li>
    <li>Roll: $\phi=\operatorname{atan2}(-f_y,-f_z)=\operatorname{atan2}(2{,}44,9{,}32)=14{,}7^\circ$.</li>
    <li>Pitch: $\theta=\operatorname{atan2}(f_x,\sqrt{f_y^2+f_z^2})=\operatorname{atan2}(1{,}70,9{,}63)=10{,}0^\circ$.</li>
    <li>Aynı sensör 2 m/s² ileri ivmelenirken $f_x=1{,}70+2{,}0=3{,}70$ olsaydı pitch $21^\circ$ hesaplanır, gerçek $10^\circ$ yarıya yakın hata yapardı. Jiroskop bu sırada $10^\circ$’yi korur; tamamlayıcı filtre ikisini harmanlar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Bias ve ARW ile sürüklenme</h4>
  <ol>
    <li>Bias $b=10\ ^\circ/\text{h}=0{,}1667\ ^\circ/\text{dk}$ olsun. $1^\circ$ hata süresi $t=1/0{,}1667=6$ dakika; 1 saatte $10^\circ$ hata oluşur.</li>
    <li>ARW $=0{,}5\ ^\circ/\sqrt{\text{h}}$ ise 1 saatte $\sigma=0{,}5^\circ$, 4 saatte $\sigma=0{,}5\sqrt4=1{,}0^\circ$, 9 saatte $1{,}5^\circ$ olur.</li>
    <li>60 dakikalık bir koşuda hem $10\ ^\circ/\text{h}$ bias hem $0{,}5\ ^\circ/\sqrt{\text{h}}$ ARW varsa beklenen hata $10^\circ$ sistematik (düzeltilebilir) + $0{,}5^\circ$ rastgele (düzeltilemez) bileşenden oluşur.</li>
    <li>Bias durgun ilk 2 dakikada ortalama alınarak kestirilirse kalan belirsizlik ARW ile sınırlıdır: $\sigma_{\hat b}\approx\text{ARW}/\sqrt{t_\text{kal}}\approx0{,}5/\sqrt{0{,}0333}\approx2{,}74\ ^\circ/\text{h}$; yani 120 s kalibrasyon tek başına düşük gürültülü sensörlerde yeterlidir, gürültülü sensörlerde daha uzun durgun süre gerekir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Ayrık entegrasyon hatası</h4>
  <ol>
    <li>100 Hz ($\Delta t=0{,}01$ s) örnekleme ve sabit $\omega=90^\circ/\text{s}$ dönüşte Euler entegrasyonu $\theta_N=N\cdot90\cdot0{,}01=0{,}9^\circ$ adımlarla tam sonucu verir.</li>
    <li>$\omega(t)$ doğrusal artıyorsa (örneğin $\dot\omega=200^\circ/\text{s}^2$) tek adımda Euler hatası $\tfrac12\dot\omega\Delta t^2=\tfrac12\times200\times10^{-4}=0{,}01^\circ$; 1 saniyede 100 adımda toplam $1^\circ$’ye yakın hata birikebilir.</li>
    <li>Trapez kuralı bu hatayı $O(\Delta t^2)$’ye indirir; yüksek dönüşlerde alt adım (substep) veya kapalı kübik integrasyon kullanılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Durgun ivmeölçer sıfır okur” ya da “jiroskop açıyı verir” sanmak. Durgun ivmeölçer $+1g$ yukarı özgül kuvvet okur; sıfır yalnızca serbest düşüşte görülür. Jiroskop ise hız ölçer; açı için mutlaka entegrasyon ve birim dönüşümü gerekir. İkinci yaygın hata °/s ile rad/s’yi, ARW °/√h ile gürültü yoğunluğu °/s/√Hz’i karıştırmak; üçüncüsü ise ivmeölçer tilt formülünü hızlanma sırasında uygulamaktır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Sensör entegrasyonunda ilk gün yapılacak testler: (1) durgun masada $|\mathbf f|$ ortalaması ve standart sapması $g$ etrafında mı? ($\pm0{,}05$ m/s² içi normal), (2) altı yüzü de masaya koyup her eksende $\pm g$ okunuyor mu ve bias/ölçek katsayıları çıkarılıyor mu?, (3) jiroskop 10 dakika durgun bekletilip ortalama, Allan sapması ve bias kayması (°/h) hesaplandı mı?, (4) sıcaklık sensörü kaydedilip çalışma sıcaklığında kalibrasyon tekrarlandı mı? Bu kayıtlar Kalman filtresinin $Q$ ve $R$ seçimine doğrudan girdi olur.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>IEEE Std 952-1997, <em>IEEE Standard Specification Format Guide and Test Procedure for Single-Axis Interferometric Fiber Optic Gyros</em>.</li>
  <li>IEEE Std 1293-1998, <em>IEEE Standard Specification Format Guide and Test Procedure for Linear, Single-Axis, Nongyroscopic Accelerometers</em>.</li>
  <li>D. H. Titterton &amp; J. L. Weston, <em>Strapdown Inertial Navigation Technology</em>, IET, 2004.</li>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, bölüm 4–5, Artech House, 2013.</li>
</ul>
`;
