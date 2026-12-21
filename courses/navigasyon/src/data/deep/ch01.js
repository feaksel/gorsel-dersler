export default String.raw`
<h3>Jeodezik koordinatlar ve WGS-84 elipsoidi</h3>
<p>Dünya’yı küre varsaymak kısa mesafelerde iş görür ama navigasyon doğruluğu metre altına indiğinde elipsoit zorunludur. <strong>WGS-84</strong> jeodezik referans sistemi yarı büyük eksen $a=6\,378\,137$ m, basıklık $f=1/298{,}257223563$ ve açısal dönüş hızı $\omega_E=7{,}2921150\times10^{-5}$ rad/s ile tanımlanır. Yarı küçük eksen $b=a(1-f)\approx6\,356\,752{,}314$ m, birinci dış merkezlik karesi $e^2=2f-f^2\approx0{,}00669437999$, ikinci dış merkezlik karesi $e'^2=e^2/(1-e^2)\approx0{,}00673949674$’tür.</p>
<p>Jeodezik enlem $\varphi$, noktadaki elipsoit normali ile ekvator düzlemi arasındaki açıdır; jeosantrik enlem ise merkezden noktaya giden doğrunun ekvatorla yaptığı açıdır. İkisi arasındaki fark $\varphi-\varphi'\approx e^2\sin(2\varphi)/2$ radyan olup $45^\circ$’de yaklaşık $0{,}192^\circ$’dir. Jeodezik yükseklik $h$, elipsoit yüzeyinden normal doğrultusunda ölçülür; GNSS elipsoit yüksekliği verir, haritalar çoğunlukla jeoit yüksekliği (ortometrik/ortometrik yükseklik) kullanır; aradaki fark jeoit dalgalanması $N$ ile $h=H+N$’dir.</p>

<div class="fcard">
  <span class="flabel">JEODEZİK → ECEF → ECEF → JEODEZİK</span>
  <div class="fmath">$$N(\varphi)=\frac{a}{\sqrt{1-e^2\sin^2\varphi}},\quad
  \begin{bmatrix}X\\Y\\Z\end{bmatrix}=
  \begin{bmatrix}(N+h)\cos\varphi\cos\lambda\\(N+h)\cos\varphi\sin\lambda\\(N(1-e^2)+h)\sin\varphi\end{bmatrix}$$</div>
  <div class="fmath">$$\lambda=\operatorname{atan2}(Y,X),\qquad p=\sqrt{X^2+Y^2},\qquad \varphi=\operatorname{atan2}\!\left(Z+e^2N\sin\varphi,\ p\right),\qquad h=\frac{p}{\cos\varphi}-N$$</div>
  <p>Ters dönüşümde $\varphi$ denklemi örtük olduğundan yineleme kullanılır; 3–4 turda milimetre altına yakınsar. Kutuplara çok yakın noktalarda $p/\cos\varphi$ yerine $h=Z/\sin\varphi-N(1-e^2)$ ifadesi sayısal olarak daha kararlıdır.</p>
</div>

<h3>Yerel teğet düzlem: NED ve ENU</h3>
<p>Bir referans noktası $(\varphi_0,\lambda_0)$ çevresinde ECEF fark vektörü yerel çerçeveye ortogonal bir dönüşümle taşınır:</p>
<div class="fcard">
  <span class="flabel">ECEF → NED DÖNÜŞÜMÜ</span>
  <div class="fmath">$$\begin{bmatrix}\Delta N\\\Delta E\\\Delta D\end{bmatrix}=
  \begin{bmatrix}
  -\sin\varphi_0\cos\lambda_0 & -\sin\varphi_0\sin\lambda_0 & \cos\varphi_0\\
  -\sin\lambda_0 & \cos\lambda_0 & 0\\
  -\cos\varphi_0\cos\lambda_0 & -\cos\varphi_0\sin\lambda_0 & -\sin\varphi_0
  \end{bmatrix}
  \begin{bmatrix}\Delta X\\\Delta Y\\\Delta Z\end{bmatrix}$$</div>
  <p>ENU’ya geçişte $(\Delta E,\Delta N,\Delta U)$ sırası kullanılır ve $\Delta U=-\Delta D$ olur. Matrisin satırları birim ve karşılıklı dik vektörlerdir; $R^{-1}=R^{\mathsf T}$ olduğundan ters dönüşüm matrisin transpozudur.</p>
</div>

<h3>Tutum: Euler açıları, DCM ve kuaterniyon</h3>
<p>Gövde eksenlerinden NED’e dönüşüm standart olarak $\mathbf R_{bn}=\mathbf R_z(\psi)\mathbf R_y(\theta)\mathbf R_x(\phi)$ sırasıyla yazılır. Burada $\psi$ yaw (kuzeyden saat yönü), $\theta$ pitch (burun yukarı pozitif) ve $\phi$ roll (sağ kanat aşağı pozitif) açılarıdır. $\mathbf R_{bn}$’in sütunları gövde eksenlerinin NED bileşenleridir; örneğin $\mathbf x_b=[\cos\theta\cos\psi,\ \cos\theta\sin\psi,\ -\sin\theta]^{\mathsf T}$. $\theta=\pm90^\circ$ olduğunda $\mathbf R_z$ ve $\mathbf R_x$ aynı eksende döner; yaw ile roll ayrı ayrı belirlenemez, bu duruma <strong>gimbal lock</strong> denir.</p>
<p>Kuaterniyon $\mathbf q=q_w+q_xi+q_yj+q_zk$ birim uzunlukta olup bir dönüşü tekillik olmadan temsil eder. Kinematik denklem $\dot{\mathbf q}=\tfrac12\,\mathbf q\otimes[0,\omega_x,\omega_y,\omega_z]$’tür. Ayrık güncellemede küçük dönüş $\delta\mathbf q\approx[1,\ \tfrac12\boldsymbol\omega\Delta t]$ ile çarpılır, sonra normalize edilir. $\mathbf q$ ve $-\mathbf q$ aynı yönelimi temsil eder; iki yönelim arasında geçişte işaret seçimi nokta çarpımı pozitif olacak şekilde yapılır ve slerp kullanılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Gövde dönüşü ve birim vektör</h4>
  <ol>
    <li>$\psi=90^\circ$, $\theta=10^\circ$, $\phi=0$ olsun. $\mathbf R_y(10^\circ)$ ve $\mathbf R_z(90^\circ)$ çarpılınca $\mathbf x_b=[0,\ \cos10^\circ,\ -\sin10^\circ]^{\mathsf T}=[0,\ 0{,}9848,\ -0{,}1736]^{\mathsf T}$ elde edilir.</li>
    <li>Bu, burnu doğuya dönük ve $10^\circ$ yukarı kalkık bir aracın ileri ekseninin NED’deki yönüdür: kuzey bileşeni sıfır, doğu bileşeni $0{,}9848$, düşey bileşeni $-0{,}1736$ (yani yukarı $0{,}1736$).</li>
    <li>$\phi=0$ roll dönüşü $\mathbf x_b$’yi değiştirmez (dönüş x ekseni etrafındadır). $\phi=10^\circ$ olsaydı $\mathbf y_b$ aşağı doğru $ \sin10^\circ$ bileşeni kazanırdı.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Rüzgâr üçgeni ve rota açısı</h4>
  <ol>
    <li>Uçak heading $\psi=62^\circ$, hava hızı $V_a=28$ m/s; rüzgâr NED’de $w_N=2{,}5$ m/s, $w_E=9$ m/s olsun.</li>
    <li>Hava hızı bileşenleri: $v_{aN}=28\cos62^\circ=13{,}15$ m/s, $v_{aE}=28\sin62^\circ=24{,}72$ m/s. Yer hızı: $v_N=15{,}65$ m/s, $v_E=33{,}72$ m/s.</li>
    <li>Yer hızı büyüklüğü $\sqrt{v_N^2+v_E^2}=37{,}17$ m/s; rota açısı $\chi=\operatorname{atan2}(v_E,v_N)=65{,}1^\circ$.</li>
    <li>Sürüklenme açısı $\chi-\psi=+3{,}1^\circ$: uçak burnunu $62^\circ$’de tutmasına rağmen rüzgâr onu $3{,}1^\circ$ doğuya sürüklemiştir. Rota planlamasında kerteriz ile heading bu yüzden ayrı tutulur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Euler’den kuaterniyona</h4>
  <ol>
    <li>Saf yaw $\psi=90^\circ$, $\theta=\phi=0$ için $\mathbf q=[\cos45^\circ,\ 0,\ 0,\ \sin45^\circ]=[0{,}7071,\ 0,\ 0,\ 0{,}7071]$.</li>
    <li>Genel Z-Y-X sırasında $\mathbf q=\mathbf q_z(\psi)\otimes\mathbf q_y(\theta)\otimes\mathbf q_x(\phi)$ çarpımı yapılır; her adımda birim norm korunur.</li>
    <li>Örneğin $\psi=90^\circ$, $\theta=10^\circ$ için $\mathbf q_y=[\cos5^\circ,0,\sin5^\circ,0]$, $\mathbf q_z=[\cos45^\circ,0,0,\sin45^\circ]$ çarpımı $\mathbf q\approx[0{,}7034,\ 0,\ 0{,}0616,\ 0{,}7078]$ verir.</li>
    <li>Kuaterniyondan dönüş matrisine geçişte $R_{11}=1-2(q_y^2+q_z^2)$ gibi ikinci dereceden ifadeler kullanılır; bu temsil ±90° civarında bile tekillik üretmez.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Rota açısını $\operatorname{atan2}(v_N,v_E)$ ile hesaplamak (eksenleri ters koymak) veya sonucu $[0^\circ,360^\circ)$ aralığına sarmayı unutmak. Doğrusu $\chi=\operatorname{atan2}(v_E,v_N)$’dir; kuzey $0^\circ$, doğu $90^\circ$, güney $180^\circ$, batı $270^\circ$ olur. Ayrıca negatif açıları kontrol ederken $-\operatorname{atan2}$ yerine $360^\circ$ eklemek gerekir. Hız vektörünün gövde çerçevesindeki bileşenleriyle NED’deki bileşenlerini aynı sembolle adlandırmamak da ikinci klasik hatadır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Koordinat dönüşümlerini saha verisiyle test ederken üç taban vaka kullanın: (1) ekvator–Greenwich $(\varphi=0,\lambda=0,h=0)$ → $(X,Y,Z)=(a,0,0)$; (2) kuzey kutbu → $(0,0,b)$; (3) aynı noktaya giden sıfır NED vektörü. Gerçek uçuş verisinde iki ardışık GNSS konumu arasındaki yatay hızı NED farkından hesaplayıp alıcının verdiği hızla karşılaştırmak, dönüşüm matrisinin ve işaretlerin doğruluğunu saniyeler içinde ortaya çıkarır.
</div>

<h3>Kinematik: hız, ivme, Coriolis ve Dünya’nın dönüşü</h3>
<p>Ataletsel çerçevede Newton yasası $\mathbf a_i=\mathbf f+\mathbf g_i$ biçimindedir; burada $\mathbf f$ özgül kuvvettir. Dünya’ya göre hareket eden bir araç için navigasyon denklemi (NED, yerel çerçeve) yaklaşık olarak $\dot{\mathbf v}_{eb}^n=\mathbf R_b^n\mathbf f^b-(2\boldsymbol\omega_{ie}^n+\boldsymbol\omega_{en}^n)\times\mathbf v_{eb}^n+\mathbf g^n$ olur. Günlük hızlarda ($<100$ m/s) Coriolis ve taşıma terimleri küçüktür fakat yüksek hızlı uçak, hipersonik araç ve navigasyon sınıfı INS yazılımlarında ihmal edilmez. Konum kinematiği ise $\dot\varphi=v_N/(M+h)$, $\dot\lambda=v_E/((N+h)\cos\varphi)$, $\dot h=-v_D$ ile verilir; burada $M$ meridyen eğrilik yarıçapıdır.</p>

<h3>Kaynaklar ve ileri okuma</h3>
<ul>
  <li>WGS-84: NGA.STND.0036_1.0.0_WGS84, National Geospatial-Intelligence Agency, 2014.</li>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, 2. baskı, Artech House, 2013 — bölüm 2–3.</li>
  <li>D. H. Titterton &amp; J. L. Weston, <em>Strapdown Inertial Navigation Technology</em>, 2. baskı, IET, 2004.</li>
  <li>J. A. Farrell, <em>Aided Navigation: GPS with High Rate Sensors</em>, McGraw-Hill, 2008.</li>
</ul>
`;
