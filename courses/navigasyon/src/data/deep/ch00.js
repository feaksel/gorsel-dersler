export default String.raw`
<h3>Navigasyon probleminin matematiksel çerçevesi</h3>
<p>Navigasyon, bir aracın <strong>durum vektörü</strong>nü (konum, hız, tutum ve sensör sapmaları) gürültülü ölçümlerden ve dinamik bir modelden kestirme problemidir. En yalın hâlde durum vektörü dokuz büyüklükten oluşur: konum $\mathbf p \in \mathbb R^3$, hız $\mathbf v \in \mathbb R^3$ ve tutum (yönelim) $\mathbf R \in SO(3)$. Gerçek filtrelerde buna ivmeölçer biası $\mathbf b_a$, jiroskop biası $\mathbf b_g$, alıcı saat sapması $c\,\delta t$ ve rüzgâr gibi terimler eklenir; tipik bir INS/GNSS filtresinin durumu 15–21 boyuta ulaşır.</p>
<p>Her sensör aynı gerçeğin farklı bir izdüşümünü gürültüyle ölçer. Genel ölçüm modeli $z_k = h(x_k) + v_k$ biçimindedir; burada $h(\cdot)$ ölçüm fonksiyonu, $v_k \sim \mathcal N(0,R_k)$ ise ölçüm gürültüsüdür. Navigasyon mühendisliğinin özü, bu eksik ve gürültülü ölçümleri tek bir olasılıksal kestirimde birleştirmek, yani her an <em>nerede olduğunu ve bu bilgiden ne kadar emin olduğunu</em> birlikte söylemektir.</p>

<div class="fcard">
  <span class="flabel">DURUM VE ÖLÇÜM MODELLERİ</span>
  <div class="fmath">$$\mathbf x_{k+1}=f(\mathbf x_k,\mathbf u_k)+\mathbf w_k,\qquad \mathbf z_k=h(\mathbf x_k)+\mathbf v_k,\qquad \mathbf w_k\sim\mathcal N(0,Q_k),\ \mathbf v_k\sim\mathcal N(0,R_k)$$</div>
  <p>Doğrusal sistemlerde $f(\mathbf x)=\mathbf F\mathbf x+\mathbf B\mathbf u$ ve $h(\mathbf x)=\mathbf H\mathbf x$ alınır; doğrusal olmayan durumlarda EKF, UKF veya parçacık filtresi devreye girer. Kalman filtresi bu model çiftini kullanarak durumun ortalamasını ve kovaryansını taşır.</p>
</div>

<h3>Ölçüm zinciri ve belirsizliğin ölçüsü</h3>
<p>Bir navigasyon zinciri tipik olarak şu halkalardan oluşur: fiziksel büyüklük → sensör (gerilim/sayı) → kalibrasyon ve hata düzeltmesi → referans çerçevesine dönüşüm → füzyon filtresi → görev katmanı (rota, kontrol, karar). Her halka hata ekler; iyi bir tasarım her hatanın büyüklüğünü aynı birimde karşılaştırmayı sağlar. Örneğin konum hatası metre, hız hatası m/s, tutum hatası radyan veya derece, zaman hatası nanosaniye cinsinden ifade edilir.</p>
<p>Belirsizliği tek sayı olarak değil, dağılım olarak taşımak esastır. Bu ders boyunca kullanılacak temel semboller: $\mu$ ortalama, $\sigma$ standart sapma, $P$ kovaryans matrisi, $Q$ süreç gürültüsü kovaryansı, $R$ ölçüm gürültüsü kovaryansı ve $K$ Kalman kazancıdır.</p>

<h3>Referans çerçeveleri: aynı vektör, farklı görünüş</h3>
<table>
  <thead><tr><th>Çerçeve</th><th>Merkez / eksenler</th><th>Tipik kullanım</th></tr></thead>
  <tbody>
    <tr><td>ECI</td><td>Dünya merkezi, yıldızlara göre sabit</td><td>Uydu yörünge mekaniği, Newton denklemleri</td></tr>
    <tr><td>ECEF</td><td>Dünya merkezi, Dünya ile döner (X Greenwich, Z kuzey kutbu)</td><td>GNSS konum çözümü, WGS-84 koordinatları</td></tr>
    <tr><td>NED</td><td>Yerel teğet düzlem: Kuzey, Doğu, Aşağı</td><td>Hava/deniz aracı tutumu, GPS hızı, rota açısı</td></tr>
    <tr><td>ENU</td><td>Yerel teğet düzlem: Doğu, Kuzey, Yukarı</td><td>Harita, nokta bulutu, jeodezik yazılım</td></tr>
    <tr><td>Gövde (body)</td><td>Araca sabit: x ileri, y sağ, z aşağı</td><td>IMU ölçümleri, kontrol yasaları, manyetometre</td></tr>
  </tbody>
</table>
<p>Dönüşümler ortogonal matrislerle yapılır: $\mathbf v^{\text{çerçeve}} = \mathbf R\,\mathbf v^{\text{kaynak}}$, $\mathbf R^{-1}=\mathbf R^{\mathsf T}$, $\det\mathbf R=+1$. Dönüşümün yönünü karıştırmak, navigasyon yazılımlarında en sık rastlanan hatalardan biridir; bir vektörü önce ters çevirip sonra döndürmek gerekirken düz döndürmek sinyalin işaretini bozar.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Ankara için ECEF koordinatları</h4>
  <ol>
    <li>WGS-84 sabitleri: $a=6\,378\,137$ m, $f=1/298{,}257223563$, $e^2=2f-f^2=0{,}00669437999$.</li>
    <li>$\varphi=39{,}9334^\circ$, $\lambda=32{,}8597^\circ$, $h=890$ m için $\sin\varphi=0{,}641947$, $\sin^2\varphi=0{,}412096$.</li>
    <li>Normal yarıçap: $N(\varphi)=\dfrac{a}{\sqrt{1-e^2\sin^2\varphi}}=\dfrac{6\,378\,137}{\sqrt{1-0{,}00669438\times0{,}412096}}\approx 6\,386\,951{,}63$ m.</li>
    <li>$X=(N+h)\cos\varphi\cos\lambda\approx 4\,114\,446{,}03$ m; $Y=(N+h)\cos\varphi\sin\lambda\approx 2\,657\,651{,}23$ m; $Z=(N(1-e^2)+h)\sin\varphi\approx 4\,072\,889{,}31$ m.</li>
    <li>Dünya merkezinden uzaklık $|\mathbf r|=\sqrt{X^2+Y^2+Z^2}\approx 6\,468{,}8$ km. Ters dönüşüm bu değerleri 1 mm altı hatayla $\varphi,\lambda,h$’ye geri verir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Ankara’dan İstanbul’a NED farkı</h4>
  <ol>
    <li>İstanbul ($41{,}0082^\circ$ K, $28{,}9784^\circ$ D, $h=40$ m) ECEF’i hesaplanır ve Ankara’nınkinden çıkarılır: $\Delta X\approx +102{,}12$ km, $\Delta Y\approx -322{,}45$ km, $\Delta Z\approx +90{,}25$ km.</li>
    <li>Ankara’nın $\varphi_0,\lambda_0$ açılarıyla ECEF→NED matrisi uygulanır: $\Delta N\approx +126{,}44$ km, $\Delta E\approx -326{,}27$ km, $\Delta D\approx +10{,}45$ km.</li>
    <li>Yatay uzaklık $\sqrt{\Delta N^2+\Delta E^2}\approx 349{,}91$ km; $\Delta D$ ile birlikte eğik uzaklık $\sqrt{\Delta N^2+\Delta E^2+\Delta D^2}\approx 350{,}07$ km olur. $\Delta D$’nin pozitif (aşağı) çıkması, İstanbul’un Ankara’nın teğet düzlemine göre Dünya eğriliği nedeniyle ufkun altında kalmasındandır; düz bir harita düzleminde bu terim yoktur.</li>
    <li>Ders çıkarımı: yerel düzlem yalnızca referans noktası çevresinde geçerlidir; yüzlerce kilometre ötede eğrilik terimleri (veya doğrudan ECEF kullanımı) zorunludur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Birim çevrimi ve sürüklenme</h4>
  <ol>
    <li>$1^\circ/\text{h} = \frac{\pi/180}{3600}\ \text{rad/s} = 4{,}8481\times10^{-6}$ rad/s; aynı değer $2{,}7778\times10^{-4}\ ^\circ/\text{s}$’dir.</li>
    <li>Dünya’nın dönüş hızı $\omega_E=7{,}292115\times10^{-5}$ rad/s $= 15{,}0411^\circ/\text{h}$; yani Dünya 24 saatte değil, yıldız günü olan 23 sa 56 dk 4 s’de bir tur atar.</li>
    <li>$5^\circ/\text{h}$ sabit jiroskop biasıyla 30 dakikada oluşan açı hatası $5\times0{,}5=2{,}5^\circ$; bu hata yerçekimini $9{,}81\sin(2{,}5^\circ)\approx0{,}43$ m/s² yatay ivmeye çevirir ve kısa sürede konumu metrelerce kaydırır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Enlem” kelimesini jeodezik enlemle (elipsoit normali ile ekvator arası) jeosantrik enlemle (Dünya merkezinden noktaya giden doğru ile ekvator arası) karıştırmak. 40° enlemde fark yaklaşık 0,19°’dir; bu da 21 km’lik bir kuzey-güney kaymasına karşılık gelir. Aynı şekilde NED’de D ekseni <em>aşağı</em> pozitif, yukarı negatiftir; ENU’ya geçerken $D \leftrightarrow -U$ ve $N \leftrightarrow E$ değişimi yapılmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Navigasyon zincirini hata ayıklarken önce çerçeveleri ve birimleri doğrulayın: (1) her vektörün hangi çerçevede olduğunu değişken adına yazın ($v_\text{ned}^\text{body}$ gibi), (2) birim testini bilinen bir nokta ve bilinen bir dönüşle başlatın (örneğin sıfır hızda $|\mathbf f|=g$), (3) bir dönüşümün tersini uygulayıp kimlik matrisi elde ediliyor mu bakın ($R R^T=I$), (4) sonuçları makul aralıklarla karşılaştırın (yüzeyde $N\approx6\,370$ km, yüzeyde $|\omega|\approx15^\circ/\text{h}$).
</div>

<h3>Tarihsel bağlam ve kaynaklar</h3>
<p>Navigasyonun dönüm noktaları: Çin’de manyetik yön bulma araçları (Han dönemi, MÖ 2. yy), John Harrison’ın H4 deniz kronometresi (1761), Elmer Sperry’nin jiroskop pusulası (1908), V-2’nin atalet güdümü (1942–44), Sputnik 1’in radyo işaretleri (1957), Transit (1960), Rudolf Kalman’ın özyinelemeli filtre makalesi (1960), Apollo Guidance Computer (1966), ilk GPS uydusu Navstar 1 (1978) ve GPS’in tam operasyonel kabiliyeti (1995).</p>
<ul>
  <li>WGS-84: NGA.STND.0036_1.0.0 (2014), <em>Department of Defense World Geodetic System 1984</em>.</li>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, 2. baskı, Artech House, 2013.</li>
  <li>R. E. Kalman, “A New Approach to Linear Filtering and Prediction Problems”, <em>Trans. ASME J. Basic Engineering</em>, 82(1):35–45, 1960.</li>
  <li>NASA Apollo Guidance Computer ve IMU dokümantasyonu, MIT Instrumentation Laboratory raporları.</li>
</ul>
`;
