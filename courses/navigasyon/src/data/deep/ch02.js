export default String.raw`
<h3>Dünya manyetik alanı: dipol yaklaşımı ve elemanları</h3>
<p>Dünya’nın sıvı dış çekirdeğindeki konveksiyon ve dinamo etkisi, gezegen ölçeğinde bir manyetik alan üretir. Yüzeyde alan şiddeti yaklaşık $25$–$65\ \mu\text{T}$’dir ve ekvatora göre kutuplarda yaklaşık iki kat daha güçlüdür. Alan vektörü yerel NED çerçevesinde üç bileşenle tanımlanır: kuzey $\mathbf B_N$, doğu $\mathbf B_E$ ve aşağı $\mathbf B_D$. Bunlardan türetilen elemanlar:</p>
<ul>
  <li>Yatay şiddet $H=\sqrt{B_N^2+B_E^2}$.</li>
  <li>Toplam şiddet $B=\sqrt{H^2+B_D^2}=\sqrt{B_N^2+B_E^2+B_D^2}$.</li>
  <li>Eğim (dip) $I=\operatorname{atan2}(B_D,H)$; ekvatorda $0^\circ$, kutuplarda $\pm90^\circ$.</li>
  <li>Manyetik sapma $D=\operatorname{atan2}(B_E,B_N)$; doğu pozitif, batı negatif.</li>
</ul>
<p>Alan referansı olarak NOAA/NGDC’nin <strong>WMM2025</strong> (World Magnetic Model, 2025–2030) veya IAGA’nın <strong>IGRF-14</strong> küresel harmonik modelleri kullanılır. Sapma konuma ve yıla göre değişir; Ankara çevresinde 2025–2026 için $D\approx+5{,}5^\circ$ (doğu), $I\approx56^\circ$ mertebesindedir. Uçuş planlamasında sapma yıllık güncellenmeden kullanılmamalıdır.</p>

<div class="fcard">
  <span class="flabel">MANYETOMETRE ÖLÇÜM MODELİ</span>
  <div class="fmath">$$\mathbf m = \mathbf A\,\mathbf R_{nb}\,\mathbf B^{\,n}+\mathbf b_{\text{hard}}+\boldsymbol\varepsilon,\qquad
  H=B\cos I,\qquad Z=B\sin I$$</div>
  <p>Burada $\mathbf A$ soft-iron ve ölçek/eksen kaçıklığı bozulmalarını içeren $3\times3$ matris, $\mathbf b_{\text{hard}}$ sabit ofset, $\boldsymbol\varepsilon$ gürültüdür. $\mathbf R_{nb}$ gövde eksenlerinden NED’e dönüşümdür. İdeal durumda ölçüm vektörünün ucu, sensör her yöne döndürüldükçe yarıçapı $B$ olan bir küre çizer; bozulmalarla bu küre elipsoide dönüşür ve merkezi kayar.</p>
</div>

<h3>Tilt dengelemeli baş açısı hesabı</h3>
<p>Manyetometre ölçümü gövde eksenlerindedir. Düz bir zeminde değilken yatay bileşeni elemek için önce ölçüm roll $\phi$ ve pitch $\theta$ açılarıyla yatay düzleme döndürülür:</p>
<div class="fcard">
  <span class="flabel">YATAY DÜZLEME İNDİRGEME</span>
  <div class="fmath">$$\mathbf h=\mathbf R_y(\theta)\,\mathbf R_x(\phi)\,\mathbf m
  =\begin{bmatrix}h_N\\h_E\\h_D\end{bmatrix},\qquad
  \psi_{\text{mag}}=\operatorname{atan2}(-h_E,\ h_N),\qquad \psi_{\text{hakiki}}=\psi_{\text{mag}}-D$$</div>
  <p>Buradaki işaret düzeni, $\mathbf h$ vektörünün kuzeyi $h_N$, doğuyu $h_E$ gösterecek biçimde seçilen gövde konvansiyonuna bağlıdır. Sensör eksenleri farklıysa (örneğin x sağ, y ileri) önce eksen permütasyonu uygulanır; yazılımda bu konvansiyonu açıkça test etmek gerekir. Yalnızca düz zemin varsayımıyla $\psi=\operatorname{atan2}(-m_y,m_x)$ hesaplamak, $20^\circ$ roll açısında $10^\circ$’nin üzerinde sistematik hata yaratabilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Eğim ve yatay bileşen</h4>
  <ol>
    <li>Ankara’da toplam alan $B=48\ \mu\text{T}$ ve eğim $I=56^\circ$ olsun.</li>
    <li>Yatay bileşen $H=B\cos I=48\times\cos56^\circ=48\times0{,}5592=26{,}84\ \mu\text{T}$.</li>
    <li>Düşey bileşen $Z=B\sin I=48\times0{,}8290=39{,}79\ \mu\text{T}$. Kontrol: $\sqrt{26{,}84^2+39{,}79^2}=48{,}0\ \mu\text{T}$.</li>
    <li>Kuzey kutbuna yaklaşıldığında $I\to90^\circ$ ve $H\to0$ olur; yön bilgisi taşıyan bileşen kaybolur, manyetometre gürültüsü açıyı rastgeleleştirir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Sapma düzeltmesi ve yön hatası</h4>
  <ol>
    <li>Tilt dengelemesi yapılmış bir manyetometre $\psi_{\text{mag}}=42{,}0^\circ$ gösteriyor ve bölgede $D=+5{,}5^\circ$ (doğu) olsun.</li>
    <li>Hakiki baş açısı $\psi=\psi_{\text{mag}}-D=36{,}5^\circ$ olur.</li>
    <li>Sapma ihmal edilirse $5{,}5^\circ$ sistematik yön hatası oluşur. 10 km’lik bir rotada yanal sapma $10\,\text{km}\times\tan5{,}5^\circ\approx0{,}96$ km, yani neredeyse 1 km’dir.</li>
    <li>Sapma batı yönlü ($D=-4^\circ$) olsaydı $\psi=42-(-4)=46^\circ$ elde edilirdi; işaret kuralı $D$’nin doğu pozitif tanımından gelir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Hard/soft iron kalibrasyonu</h4>
  <ol>
    <li>Ham ölçümlerin $x$ eksenindeki en küçük ve en büyük değerleri $B_{x,\min}=-61\ \mu\text{T}$ ve $B_{x,\max}=+75\ \mu\text{T}$ olsun.</li>
    <li>Basit merkez kestirimi $b_x=(B_{x,\max}+B_{x,\min})/2=(75-61)/2=+7\ \mu\text{T}$; yarı eksen $r_x=(75+61)/2=68\ \mu\text{T}$.</li>
    <li>$y$ ekseni için aynı işlem $b_y=-11\ \mu\text{T}$, $r_y=54\ \mu\text{T}$ verirse soft-iron ölçek oranı $r_y/r_x=54/68=0{,}794$ olur. Kalibre edilmiş bileşen $m_x'=(m_x-b_x)$ ve $m_y'=(r_x/r_y)(m_y-b_y)$ yapılarak $y$ ekseni $x$ eksenine göre ölçeklenir.</li>
    <li>Gerçek elipsoit oturtma, tam $3\times3$ simetrik $\mathbf A$ matrisi ve ofseti en küçük karelerle çözer; sonuçta kalibre edilmiş nokta bulutunun yarıçapı her yönde $B$ sabitine oturur. Tipik saha iyileşmesi: yön hatası $20^\circ$’den $2^\circ$ altına iner.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Manyetometre verisini kalibre etmeden doğrudan “pusula” olarak kullanmak veya tilt dengelemesini ihmal etmek. Telefonu masaya koyup gördüğünüz yön, hoparlör mıknatısı ve pil akımı nedeniyle $10$–$30^\circ$ sapabilir. Ayrıca sapma işaretini ters uygulamak (batı sapmayı eklemek) sistematik hatayı iki katına çıkarır; kalibrasyon setini cihaz gövdesine sabitlenmiş metal parçalarla birlikte almak gerekir, çünkü sensör çıkarılıp takıldığında soft-iron matrisi değişir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Saha kalibrasyonunda sensörü 8 çizer gibi değil, her eksen etrafında tam turlar ve farklı eğimlerle döndürün; her yöne kabaca 30–50 örnek toplayın. Toplanan veride en büyük- en küçük kuralı gürültüye duyarlıdır; elipsoit oturtmada aykırı noktaları (örneğin çelik masa üzerindeki ölçümleri) dışarıda bırakın. Kalibrasyon setini uçuş öncesi aynı manyetik ortamda tekrarlayın ve artık hatayı $\|m'\|$’nin $B$ etrafındaki standart sapmasıyla raporlayın.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>NOAA/NGDC, <em>World Magnetic Model 2025 (WMM2025) Technical Report</em>, 2024.</li>
  <li>IAGA, <em>International Geomagnetic Reference Field: IGRF-14</em>, Earth, Planets and Space, 2025.</li>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, bölüm 5 (Manyetometreler), Artech House, 2013.</li>
  <li>V. Renaudin, M. H. Afzal &amp; G. Lachapelle, “Complete triaxis magnetometer calibration in the magnetic domain”, <em>Journal of Sensors</em>, 2010.</li>
</ul>
`;
