export default String.raw`
<h3>Doğrusal olmayan sistemlerde kestirim: EKF</h3>
<p>Gerçek sensör modelleri doğrusal değildir: uydu mesafesi $\sqrt{(x-x_s)^2+(y-y_s)^2+(z-z_s)^2}$, manyetometre açısı $\operatorname{atan2}(y,x)$, tutum kinematiği ise dönme grubu üzerindedir. Genişletilmiş Kalman filtresi (EKF), doğrusal olmayan $f$ ve $h$ fonksiyonlarını mevcut kestirim noktasında birinci dereceden Taylor açılımıyla yakınlar:</p>
<div class="fcard">
  <span class="flabel">EKF DENKLEMLERİ</span>
  <div class="fmath">$$\hat{\mathbf x}_k^-=f(\hat{\mathbf x}_{k-1},\mathbf u_{k-1}),\qquad
  \mathbf F_{k-1}=\left.\frac{\partial f}{\partial \mathbf x}\right|_{\hat{\mathbf x}_{k-1}},\qquad
  \mathbf P_k^-=\mathbf F_{k-1}\mathbf P_{k-1}\mathbf F_{k-1}^{\mathsf T}+\mathbf Q_{k-1}$$</div>
  <div class="fmath">$$\mathbf y_k=\mathbf z_k-h(\hat{\mathbf x}_k^-),\qquad
  \mathbf H_k=\left.\frac{\partial h}{\partial \mathbf x}\right|_{\hat{\mathbf x}_k^-},\qquad
  \mathbf S_k=\mathbf H_k\mathbf P_k^-\mathbf H_k^{\mathsf T}+\mathbf R_k$$</div>
  <div class="fmath">$$\mathbf K_k=\mathbf P_k^-\mathbf H_k^{\mathsf T}\mathbf S_k^{-1},\qquad
  \hat{\mathbf x}_k=\hat{\mathbf x}_k^-+\mathbf K_k\mathbf y_k,\qquad
  \mathbf P_k=(\mathbf I-\mathbf K_k\mathbf H_k)\mathbf P_k^-$$</div>
  <p>EKF’nin doğruluğu doğrusallaştırma artığına bağlıdır: belirsizlik büyük ya da fonksiyon güçlü eğriyse teğet yaklaşımı ortalamayı yanlı kaydırır. Iterasyonlu EKF (IEKF) her adımda doğrusallaştırmayı birkaç kez yeniler; UKF ise türev almadan dağılımı sigma noktalarıyla taşır.</p>
</div>

<h3>Ölçüm Jacobian’larına örnekler</h3>
<p><strong>Menzil ölçümü:</strong> $h(\mathbf p)=\|\mathbf p-\mathbf s\|=r$ için türev $\mathbf H=\dfrac{\partial r}{\partial \mathbf p}=-\dfrac{(\mathbf s-\mathbf p)^{\mathsf T}}{r}$ (alıcıdan uyduya birim vektörün negatifi) olur. <strong>Yatak açısı (bearing):</strong> $\theta=\operatorname{atan2}(y-y_s,x-x_s)$ için $\mathbf H=\big[-\dfrac{y-y_s}{r^2},\ \dfrac{x-x_s}{r^2}\big]$. <strong>Sabit hızlı model:</strong> $\mathbf F=\begin{bmatrix}\mathbf I&\Delta t\,\mathbf I\\\mathbf 0&\mathbf I\end{bmatrix}$, ölçüm konumsa $\mathbf H=[\mathbf I\ \mathbf 0]$. Tutarlılık için tüm açıların radyan, mesafelerin metre cinsinden aynı birim sisteminde tutulması gerekir.</p>

<h3>UKF: Unscented dönüşüm</h3>
<p>UKF, $n$ boyutlu bir Gauss dağılımını $2n+1$ deterministik <strong>sigma noktası</strong>yla temsil eder ve bu noktaları doğrusal olmayan fonksiyondan geçirerek dönüşmüş ortalama ve kovaryansı hesaplar:</p>
<div class="fcard">
  <span class="flabel">SIGMA NOKTALARI VE AĞIRLIKLAR</span>
  <div class="fmath">$$\lambda=\alpha^2(n+\kappa)-n,\qquad \boldsymbol\chi_0=\hat{\mathbf x},\qquad
  \boldsymbol\chi_i=\hat{\mathbf x}\pm\left(\sqrt{(n+\lambda)\mathbf P}\right)_i$$</div>
  <div class="fmath">$$W_m^{(0)}=\frac{\lambda}{n+\lambda},\quad W_c^{(0)}=\frac{\lambda}{n+\lambda}+(1-\alpha^2+\beta),\quad
  W_m^{(i)}=W_c^{(i)}=\frac{1}{2(n+\lambda)}$$</div>
  <p>Tipik seçim $\alpha=10^{-3}$, $\kappa=0$, $\beta=2$’dir. Kare kök Cholesky ayrışımıyla alınır. UKF ortalamayı ikinci dereceye, kovaryansı üçüncü dereceye kadar doğru yakalar; Jacobian türetmek gerekmez. Bedeli her adımda $2n+1$ fonksiyon değerlendirmesidir.</p>
</div>

<h3>Hata durumlu Kalman filtresi ve tutum (ESKF)</h3>
<p>Tutum $SO(3)$ üzerinde yaşadığı için üç Euler açısıyla doğrudan Kalman uygulamak tekillik ve norm kısıtı sorunları doğurur. Hata durumlu Kalman filtresi (ESKF) durumu ikiye ayırır: <strong>nominal durum</strong> $\bar{\mathbf x}=(\bar{\mathbf p},\bar{\mathbf v},\bar{\mathbf q},\bar{\mathbf b}_a,\bar{\mathbf b}_g)$ doğrusal olmayan denklemlerle ilerletilir; <strong>hata durumu</strong> $\delta\mathbf x=(\delta\mathbf p,\delta\mathbf v,\delta\boldsymbol\theta,\delta\mathbf b_a,\delta\mathbf b_g)\in\mathbb R^{15}$ ise doğrusal Kalman filtresiyle kestirilir. Tutum hatası çarpımsaldır: $\mathbf q_{\text{gerçek}}=\bar{\mathbf q}\otimes\delta\mathbf q$, $\delta\mathbf q\approx[1,\ \tfrac12\delta\boldsymbol\theta]$.</p>
<div class="fcard">
  <span class="flabel">ESKF DÖNGÜSÜ</span>
  <div class="fmath">$$\text{İlerlet: }\bar{\mathbf x}\leftarrow f(\bar{\mathbf x},\mathbf u),\qquad
  \mathbf P^-\leftarrow\mathbf F\mathbf P\mathbf F^{\mathsf T}+\mathbf Q,\qquad
  \mathbf K=\mathbf P^-\mathbf H^{\mathsf T}(\mathbf H\mathbf P^-\mathbf H^{\mathsf T}+\mathbf R)^{-1}$$</div>
  <div class="fmath">$$\text{Enjekte et: }\bar{\mathbf p}\leftarrow\bar{\mathbf p}+\delta\hat{\mathbf p},\quad
  \bar{\mathbf q}\leftarrow\bar{\mathbf q}\otimes\exp\!\left(\tfrac12\delta\hat{\boldsymbol\theta}\right),\quad
  \delta\mathbf x\leftarrow\mathbf 0$$</div>
  <p>Enjeksiyondan sonra hata durumu sıfırlanır ve kovaryans ilgili hata koordinatlarına göre yeniden başlatılır. Bu mimari modern INS/GNSS yazılımlarının çoğunda kullanılır: düşük hızlı hata dinamiği doğrusal Kalman için uygundur, büyük tutum hareketleri ise nominal kuaterniyonda tekilliksiz taşınır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Menzil ölçümünün doğrusallaştırılması</h4>
  <ol>
    <li>Alıcı kestirimi $\hat{\mathbf p}=(10,20)$ km, uydu $\mathbf s=(210,10)$ km olsun. Menzil $r=\sqrt{200^2+(-10)^2}\approx200{,}25$ km.</li>
    <li>$\mathbf H=-\dfrac{(\mathbf s-\hat{\mathbf p})^{\mathsf T}}{r}=\big[-200/200{,}25,\ 10/200{,}25\big]\approx[-0{,}9988,\ +0{,}0499]$.</li>
    <li>Ölçülen menzil $201{,}0$ km ise yenilik $y=201{,}0-200{,}25=0{,}75$ km; kestirim belirsizliği $\sigma=1$ km ise $H P H^{\mathsf T}\approx0{,}9985$ km², ölçüm gürültüsü $\sigma_z=0{,}05$ km ($R=0{,}0025$ km²) alınırsa $S\approx1{,}001$, $K\approx P H^{\mathsf T}/S$ bileşenleri alıcıyı uydu yönünde $0{,}75\tan$ kaydırır.</li>
    <li>Uydu yönü birim vektörü ile kazanç aynı doğrultuda olduğundan güncelleme yalnızca menzil yönünde güven kazandırır; enine doğrultuda belirsizlik değişmez. Bu yüzden tek ölçüm dairesi değil, çok ölçüm kesişimi konum verir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 2B sabit hızlı EKF: tek adım</h4>
  <ol>
    <li>Durum $\hat{\mathbf x}=[10,20,2,1]^{\mathsf T}$ (m, m/s), $\mathbf P=\operatorname{diag}(4,4,1,1)$, $\Delta t=1$ s, $q=0{,}5$ m²/s³ olsun. $\mathbf F\hat{\mathbf x}=[12,21,2,1]^{\mathsf T}$.</li>
    <li>$\mathbf F\mathbf P\mathbf F^{\mathsf T}+\mathbf Q$ hesabı $\mathbf P^-=\begin{bmatrix}5{,}167&0&1{,}25&0\\0&5{,}167&0&1{,}25\\1{,}25&0&1{,}5&0\\0&1{,}25&0&1{,}5\end{bmatrix}$ verir.</li>
    <li>GNSS ölçümü $\mathbf z=[12{,}5,20{,}8]^{\mathsf T}$, $\mathbf R=\operatorname{diag}(4,4)$. Yenilik $\mathbf y=[0{,}5,-0{,}2]^{\mathsf T}$; $\mathbf S=5{,}167\mathbf I+4\mathbf I=9{,}167\mathbf I$.</li>
    <li>Kazanç $K=\begin{bmatrix}0{,}5636&0\\0&0{,}5636\\0{,}1364&0\\0&0{,}1364\end{bmatrix}$; güncel durum $\hat{\mathbf x}=[12{,}282,\ 20{,}887,\ 2{,}068,\ 0{,}973]^{\mathsf T}$. NIS $=(0{,}5^2+0{,}2^2)/9{,}167=0{,}0316$ (2 boyutlu ölçüm için beklenen 2; bu tek adımda ölçüm oldukça “sakin”).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — UKF sigma noktaları (1B)</h4>
  <ol>
    <li>$n=1$, $\hat x=0$, $\sigma=2$ m ($P=4$), $\alpha=0{,}5$, $\kappa=0$, $\beta=2$: $\lambda=\alpha^2(n+\kappa)-n=0{,}25-1=-0{,}75$.</li>
    <li>$\sqrt{n+\lambda}=\sqrt{0{,}25}=0{,}5$; sigma noktaları $\chi_0=0$, $\chi_{1,2}=\hat x\pm0{,}5\times2=\pm1$ m.</li>
    <li>Ağırlıklar $W_0=-0{,}75/0{,}25=-3$, $W_{1,2}=1/(2\times0{,}25)=2$; toplam $-3+2+2=1$. Varyans $\sum W_i(\chi_i-\hat x)^2=2(1)^2+2(-1)^2=4$ m², yani girdi kovaryansı tam korunur.</li>
    <li>Doğrusal olmayan $h(x)=x^2$ geçişinde: çıktılar $0,1,1$, ağırlıklı ortalama $\mu_y=2\times1\times2=4$ (gerçek $E[x^2]=4$), varyans $W_0(0-4)^2+2\cdot2\cdot(1-4)^2=48+36=84$; gerçek varyans $E[x^4]-\mu^2=3\sigma^4-\sigma^4=2\times16=32$? Burada ağırlık tanımına göre $\beta$ kovaryans ağırlığında düzeltme getirir: $W_c^{(0)}=W_m^{(0)}+(1-\alpha^2+\beta)=-3+(1-0{,}25+2)=−0{,}25$; $W_c(0-4)^2=4$, $\mu_y$ için $W_m^{(0)}×0+2×1×2=4$; $\sigma_y^2=(-0{,}25)(16)+2×2×(1-4)^2=... = -4+36=32$ m⁴, gerçek değerle birebir uyumlu. Bu, UKF’nin neden $\beta$ düzeltmesine ihtiyaç duyduğunu gösterir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> EKF’de Jacobian’ı yanlış noktada hesaplamak: $\mathbf F$ bir önceki güncellenmiş kestirimde, $\mathbf H$ ise ölçüm öncesi tahmin $\hat{\mathbf x}^-$’te değerlendirilir. Ayrıca açı ölçümlerinde yeniliği $-180^\circ$ ile $+180^\circ$ arasına sarmayı unutmak (angle wrapping) filtrenin $\pm180^\circ$ civarında kopmasına yol açar. UKF’de kovaryans matrisinin pozitif tanımlılığını kaybetmesi, sigma noktalarının karekökünün alınamamasına neden olur; kare kök UKF veya küçük jitter ($P+\epsilon I$) gerekir. ESKF’de ise hata enjeksiyonundan sonra $\delta\mathbf x$’i sıfırlamayı ve kovaryansı tutarlı biçimde sıfırlamayı unutmak kestirimi bozar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Doğrusal olmayan bir filtreyi sahaya almadan önce şu üç testi yapın: (1) kapalı çevrim testi — ölçümleri kullanmadan yalnız tahminle ilerletip yeniliklerin sıfır ortalamalı olup olmadığına bakın (sistematik işaret model hatasıdır), (2) sentetik doğrulama — bilinen yörünge ve gürültü üretip $\mathbf P$ ile gerçek hatanın NEES’ini karşılaştırın, (3) uç durumlar — sıfır hız, 180° dönüş, uzun kesinti, düşük uydu sayısı. Bu testler EKF/UKF/ESKF seçiminin ve Q/R değerlerinin sahada sürpriz yaşatmasını engeller.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>S. J. Julier &amp; J. K. Uhlmann, “Unscented Filtering and Nonlinear Estimation”, <em>Proceedings of the IEEE</em>, 92(3):401–422, 2004.</li>
  <li>E. A. Wan &amp; R. van der Merwe, “The Unscented Kalman Filter for Nonlinear Estimation”, <em>IEEE Adaptive Systems for Signal Processing, Communications, and Control Symposium</em>, 2000.</li>
  <li>J. Solà, “Quaternion kinematics for the error-state Kalman filter”, arXiv:1711.02508, 2017.</li>
  <li>Y. Bar-Shalom, X. R. Li &amp; T. Kirubarajan, <em>Estimation with Applications to Tracking and Navigation</em>, Wiley, 2001.</li>
</ul>
`;
