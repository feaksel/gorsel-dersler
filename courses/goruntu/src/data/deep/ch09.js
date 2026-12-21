export default String.raw`
<h3>Renk bilimi: algıdan sayıya</h3>
<p>Renk, bir ışık spektrumunun insan görme sisteminde oluşturduğu algıdır; fiziksel olarak tek bir dalga boyu değil, sürekli bir güç dağılımıdır. CIE 1931 renk eşleştirme fonksiyonları bu dağılımı üç uyarım değerine <span class="inline-math">$(X,Y,Z)$</span> indirger. sRGB ekranlar bu değerleri doğrusal <span class="inline-math">$R,G,B$</span>’ye dönüştürüp gama kodlamasıyla 8 bite yazar. İki renk arasındaki farkın algısal ölçüsü CIEDE2000 ile hesaplanır; basit Öklid mesafesi Lab’de bile büyük farklarda yanıltıcı olabilir.</p>
<div class="fcard">
  <span class="flabel">sRGB → XYZ (D65)</span>
  <div class="fmath">$$\begin{bmatrix}X\\Y\\Z\end{bmatrix}=\begin{bmatrix}0{,}4124&0{,}3576&0{,}1805\\0{,}2126&0{,}7152&0{,}0722\\0{,}0193&0{,}1192&0{,}9505\end{bmatrix}\begin{bmatrix}R_{\text{lin}}\\G_{\text{lin}}\\B_{\text{lin}}\end{bmatrix}$$</div>
  <p>Matris doğrusal sRGB değerleri üzerinde uygulanır. <span class="inline-math">$Y$</span> kanalı parlaklık (luminance) ile doğrudan orantılıdır; bu yüzden gri dönüşümünde sıklıkla <span class="inline-math">$Y=0{,}2126R+0{,}7152G+0{,}0722B$</span> kullanılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Orta gri (128,128,128) sRGB’nin Lab açıklığı</h4>
  <ol>
    <li>Kod değeri <span class="inline-math">$C=128/255=0{,}502$</span>. Doğrusallaştırma: <span class="inline-math">$((0{,}502+0{,}055)/1{,}055)^{2{,}4}=0{,}2159$</span>.</li>
    <li>Gri için <span class="inline-math">$X=X_n L,\;Y=Y_n L,\;Z=Z_n L$</span> olduğundan <span class="inline-math">$Y/Y_n=0{,}2159$</span>.</li>
    <li><span class="inline-math">$f(0{,}2159)=0{,}2159^{1/3}=0{,}5998$</span>; <span class="inline-math">$L^*=116\times0{,}5998-16=53{,}6$</span>; <span class="inline-math">$a^*=b^*=0$</span>.</li>
    <li>Dikkat: kod değeri 0,5 olan gri, algısal açıklıkta 53,6’ya karşılık gelir; Lab açıklığı 50 olan bir gri kod değeri yaklaşık 119’dur. “Orta gri” algısal olarak kod 128’den daha koyudur.</li>
  </ol>
</div>

<h3>Çok spektral ve hiperspektral görüntüleme</h3>
<p>Çok spektral sensörler birkaç geniş bantta (ör. 4–13 bant) ölçüm yaparken hiperspektral sensörler onlarca–yüzlerce dar komşu bantta ölçer ve her piksel için bir yansıma spektrumu <span class="inline-math">$\rho(\lambda)$</span> üretir. Ortaya çıkan veri küpü <span class="inline-math">$M\times N\times L$</span> boyutundadır. Bant sayısı arttıkça komşu bantlar arasındaki yüksek korelasyon ve boyut laneti nedeniyle boyut indirgeme (PCA, MNF, otokodlayıcılar) uygulanır.</p>
<table>
  <tr><th>Görev</th><th>Bantlar</th><th>Çözünürlük</th><th>Periyot</th></tr>
  <tr><td>Landsat 8 OLI/TIRS</td><td>9 optik + 2 termal</td><td>30 m (pan 15 m), termal 100 m</td><td>16 gün</td></tr>
  <tr><td>Sentinel-2 MSI</td><td>13 bant</td><td>10 / 20 / 60 m</td><td>5 gün (ikiz uydu, 2A+2B)</td></tr>
  <tr><td>Sentinel-1 SAR</td><td>1 bant (C-bandı, 5,405 GHz)</td><td>IW modu ~5×20 m</td><td>12 gün (tek uydu), 6 gün (ikiz)</td></tr>
  <tr><td>Hiperspektral (PRISMA, EnMAP)</td><td>~200+ dar bant</td><td>30 m</td><td>talep üzerine</td></tr>
</table>

<div class="worked">
  <h4>Çözümlü örnek 2 — Bant örneklemesi ve veri hacmi</h4>
  <ol>
    <li>1024 × 1024 piksel, 224 bantlı 16 bit hiperspektral küp: <span class="inline-math">$1024^2\times224\times2\approx 4{,}70\times10^8$</span> bayt <span class="inline-math">$\approx470$</span> MB.</li>
    <li>Aynı sahnenin yalnızca 13 bantlı Sentinel-2 parçası: <span class="inline-math">$1024^2\times13\times2\approx27{,}3$</span> MB. Bant sayısı farkı veri boyutunu 17 katına çıkarır.</li>
    <li>PCA’da ilk 10 bileşen özdeğer toplamın %98’ini taşıyorsa, 224 bantlı küp 10 bileşene indirgenerek ~21 MB’a düşer ve çoğu sınıflandırma görevi için bilgi kaybı küçük kalır.</li>
  </ol>
</div>

<h3>Termal ışıma: Planck, Wien, Stefan–Boltzmann</h3>
<div class="fcard">
  <span class="flabel">TERMAL IŞIMA YASALARI</span>
  <div class="fmath">$$M_\lambda(\lambda,T)=\frac{2hc^2}{\lambda^5}\frac{1}{\exp\!\left(hc/\lambda k_BT\right)-1},\qquad \lambda_{\max}T=b=2{,}898\times10^{-3}\ \text{m·K}$$</div>
  <div class="fmath">$$M(T)=\varepsilon\sigma T^4,\qquad \sigma=5{,}670\times10^{-8}\ \text{W/(m}^2\text{·K}^4)$$</div>
  <p>Gerçek cisimler gri cisim gibi <span class="inline-math">$\varepsilon&lt;1$</span> yayma katsayısıyla ışır. Termal kameralar 8–14 µm bandında gelen ışımayı ölçer; parlaklık sıcaklığa, yayma katsayısına ve ortam yansımalarına bağlıdır. Radyometrik kalibrasyon <span class="inline-math">$T_b$</span> parlaklık sıcaklığından gerçek sıcaklığı kestirmek için <span class="inline-math">$\varepsilon$</span> ve atmosferik iletim düzeltmesi gerektirir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — İnsan vücudu ve çevre sıcaklığı</h4>
  <ol>
    <li>Oda sıcaklığı <span class="inline-math">$T=300$</span> K: <span class="inline-math">$\lambda_{\max}=2{,}898\times10^{-3}/300=9{,}66\ \mu$</span>m.</li>
    <li>İnsan cildi yaklaşık <span class="inline-math">$33^\circ\text{C}=306$</span> K: <span class="inline-math">$\lambda_{\max}=2{,}898\times10^{-3}/306=9{,}47\ \mu$</span>m. İkisi de 8–14 µm bandının içindedir; bu yüzden LWIR kameralar insan ve oda sıcaklığındaki nesneleri görüntülemeye uygundur.</li>
    <li>Sıcaklık 300 K’den 600 K’ye çıkarsa toplam ışıma gücü <span class="inline-math">$(600/300)^4=16$</span> katına çıkar; tepe dalga boyu 4,83 µm’ye kayar.</li>
    <li>Yayma katsayısı <span class="inline-math">$\varepsilon=0{,}95$</span> olan cilt ile <span class="inline-math">$\varepsilon=0{,}1$</span> olan parlak metal aynı sıcaklıkta termal kamerada çok farklı parlaklıkta görünür; metal aslında çevresini yansıtır.</li>
  </ol>
</div>

<h3>Spektral indeksler: NDVI ve arkadaşları</h3>
<div class="fcard">
  <span class="flabel">ANA SPEKTRAL İNDEKSLER</span>
  <div class="fmath">$$\text{NDVI}=\frac{\rho_{\text{NIR}}-\rho_{\text{Red}}}{\rho_{\text{NIR}}+\rho_{\text{Red}}},\qquad \text{NDWI}=\frac{\rho_{\text{Green}}-\rho_{\text{NIR}}}{\rho_{\text{Green}}+\rho_{\text{NIR}}},\qquad \text{NDBI}=\frac{\rho_{\text{SWIR}}-\rho_{\text{NIR}}}{\rho_{\text{SWIR}}+\rho_{\text{NIR}}}$$</div>
  <div class="fmath">$$\text{EVI}=2{,}5\,\frac{\rho_{\text{NIR}}-\rho_{\text{Red}}}{\rho_{\text{NIR}}+6\rho_{\text{Red}}-7{,}5\rho_{\text{Blue}}+1}$$</div>
  <p>NDVI’da su ve bulut negatif, çıplak toprak 0–0,2, seyrek bitki 0,2–0,4, yoğun sağlıklı bitki 0,4–0,9 aralığındadır. EVI, NDVI’nın yoğun bitki örtüsünde doyma ve atmosfer etkisi sorunlarını azaltmak için mavi bandı ve düzeltici katsayıları kullanır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Sentinel-2 bantlarından NDVI</h4>
  <ol>
    <li>Bir tarla pikselinde yüzey yansıması: kırmızı (B4, 665 nm) <span class="inline-math">$\rho_R=0{,}08$</span>, yakın kızılötesi (B8, 842 nm) <span class="inline-math">$\rho_{\text{NIR}}=0{,}48$</span>.</li>
    <li><span class="inline-math">$\text{NDVI}=(0{,}48-0{,}08)/(0{,}48+0{,}08)=0{,}40/0{,}56=0{,}714$</span>: yoğun ve sağlıklı bitki örtüsü.</li>
    <li>Aynı piksel su yüzeyi olsaydı NIR sudan neredeyse tamamen soğurulur (<span class="inline-math">$\rho_{\text{NIR}}\approx0{,}02$</span>), kırmızı da düşük (<span class="inline-math">$\rho_R=0{,}03$</span>): <span class="inline-math">$(0{,}02-0{,}03)/(0{,}05)=-0{,}20$</span>, negatif değer.</li>
    <li>Uydu görüntülerinde ham sayısal değerler (DN) atmosferik düzeltme ve kalibrasyonla yüzey yansımasına çevrilmelidir; aksi halde ince bulut ve aerosol NDVI’yı sistematik olarak düşürür.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: NDVI’yı ham 8 bit RGB JPEG’ten hesaplamak veya bantları karıştırmak.</strong> Tüketici kameralarının kırmızı kanalı yakın kızılötesine duyarlı değildir; gerçek NDVI ancak NIR bandı ölçen çok spektral sensörlerle anlamlıdır. Ayrıca Sentinel-2’de yer çözünürlükleri farklıdır (B4 ve B8 10 m, B11/B12 20 m); indeks hesaplamadan önce bantlar aynı ızgaraya yeniden örneklenmelidir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Tarımsal uzaktan algılamada NDVI tek başına yeterli değildir; hasat, sulama ve bulut gölgeleri indeksi etkiler. Güvenilir ürünlerde NDVI zaman serisi (her 5 günde bir) üzerinden gürültü temizlenir, bulut maskesi (SCL bandı) uygulanır ve toprak-adjusted bitki indeksleri (SAVI) ile karşılaştırılır. Termal bantlardan evapotranspirasyon kestirimi gibi üst düzey ürünler ise birçok bandın eşzamanlı fizik modeliyle birleştirilmesini gerektirir.
</div>
`;
