export default String.raw`
<h3>Gradyan: değişimin yönü ve şiddeti</h3>
<p>Sürekli bir görüntü fonksiyonu <span class="inline-math">$f(x,y)$</span> için gradyan vektörü, en hızlı artışın yönünü ve büyüklüğünü verir:</p>
<div class="fcard">
  <span class="flabel">GRADYAN</span>
  <div class="fmath">$$\nabla f=\begin{bmatrix}G_x\\G_y\end{bmatrix}=\begin{bmatrix}\partial f/\partial x\\\partial f/\partial y\end{bmatrix},\qquad \|\nabla f\|=\sqrt{G_x^2+G_y^2},\qquad \alpha=\operatorname{atan2}(G_y,G_x)$$</div>
  <p>Gradyan vektörü kenara diktir; kenarın kendi yönü ise buna dik açıdadır (<span class="inline-math">$\alpha\pm90^\circ$</span>). Ayrık görüntüde türev sonlu farklarla yaklaşık hesaplanır; merkezi fark <span class="inline-math">$\partial f/\partial x\approx[f(x+1,y)-f(x-1,y)]/2$</span> bir piksellik gecikme avantajı sağlar.</p>
</div>

<div class="fcard">
  <span class="flabel">SOBEL, PREWITT VE SCHARR ÇEKİRDEKLERİ</span>
  <div class="fmath">$$S_x^{\text{Sobel}}=\begin{bmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{bmatrix},\quad P_x=\begin{bmatrix}-1&0&1\\-1&0&1\\-1&0&1\end{bmatrix},\quad H_x=\begin{bmatrix}-3&0&3\\-10&0&10\\-3&0&3\end{bmatrix}$$</div>
  <p>Üçü de yatay türevi tahmin eder; düşey karşılıkları matrisin devriğidir. Sobel satır ortalamasıyla hafif Gauss yumuşatması içerir; Scharr dönel simetriyi daha iyi korur. Kenar gücü genellikle basitlik için <span class="inline-math">$|G_x|+|G_y|$</span> ile de hesaplanabilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Sobel gradyanı ve yönü</h4>
  <ol>
    <li>Önceki bölümdeki yama için <span class="inline-math">$G_x=80$</span>, <span class="inline-math">$G_y=180$</span> bulunmuştu.</li>
    <li>Büyüklük: <span class="inline-math">$\|\nabla f\|=\sqrt{80^2+180^2}=196{,}98$</span>.</li>
    <li>Yön: <span class="inline-math">$\alpha=\operatorname{atan2}(180,80)=66{,}0^\circ$</span>; yani gradyan sağ-yukarı yönelimli, kenar ise buna dik olarak <span class="inline-math">$-24^\circ$</span> (veya <span class="inline-math">$156^\circ$</span>) yönelimlidir.</li>
    <li>Maksimum olası Sobel çıkışı, 0–255 aralığında <span class="inline-math">$4\times255$</span> katkıyla <span class="inline-math">$\sqrt{(4\times255)^2+(4\times255)^2}\approx1442$</span> olabilir; görüntülemek için ölçekleme (ör. 1/4 veya yüzdelik kırpma) gerekir.</li>
  </ol>
</div>

<h3>Canny kenar dedektörü</h3>
<p>Canny (1986), kenar dedektörü için üç ölçüt önerir: iyi tespit (gerçek kenarları kaçırmamak, sahte kenar üretmemek), iyi konumlama (kenar merkezine yakın) ve tek yanıt (tek bir kenara tek çizgi). Bu ölçütlere ulaşan ardışık düzen dört adımdan oluşur:</p>
<div class="key-grid">
  <div><strong>1 · Gauss yumuşatma</strong><span><span class="inline-math">$G_\sigma * f$</span> ile gürültü bastırılır; <span class="inline-math">$\sigma$</span> büyüdükçe sahte kenarlar azalır, ince detaylar da kaybolur.</span></div>
  <div><strong>2 · Gradyan</strong><span>Sobel benzeri çekirdeklerle <span class="inline-math">$G_x,G_y$</span>, büyüklük ve yön hesaplanır; yön en yakın 0°, 45°, 90°, 135° kuantalanır.</span></div>
  <div><strong>3 · Maksimum olmayan bastırma</strong><span>Her piksel kendi gradyan yönündeki iki komşusuyla karşılaştırılır; yerel maksimum değilse sıfırlanır → 1 piksel incelik.</span></div>
  <div><strong>4 · Histerezis eşikleme</strong><span><span class="inline-math">$T_{\text{high}}$</span> üstü kesin kenar; <span class="inline-math">$T_{\text{low}}$</span>–<span class="inline-math">$T_{\text{high}}$</span> arası yalnızca güçlü kenara 8-komşu bağlıysa kabul edilir.</span></div>
</div>
<div class="fcard">
  <span class="flabel">HİSTEREZİS KURALI</span>
  <div class="fmath">$$T_{\text{low}}\approx 0{,}4\,T_{\text{high}}\ \text{–}\ 0{,}5\,T_{\text{high}}\qquad (\text{tipik oran } 2{:}1\text{–}3{:}1)$$</div>
  <p>Eşikler mutlak değer olarak da seçilebilir (ör. 80/160) ya da gradyan büyüklüğünün yüzdelik dilimlerinden (ör. %70/%90) belirlenebilir. Histerezis, kopuk zayıf kenarları güçlü olanlara bağlayarak süreklilik sağlar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Canny eşiklerinin seçimi</h4>
  <ol>
    <li>8 bit görüntüde Sobel gradyan büyüklüğü 0–1442 aralığındadır. Ölçeklenmiş gradyan (÷4) 0–360 aralığına gelir.</li>
    <li><span class="inline-math">$T_{\text{high}}=120$</span>, <span class="inline-math">$T_{\text{low}}=60$</span> seçilsin (2:1 oran).</li>
    <li>Bir kenar noktasında <span class="inline-math">$G=140&gt;T_{\text{high}}$</span> ise kesin kenardır. <span class="inline-math">$G=75$</span> olan komşu nokta zayıf adaydır; kesin kenara komşu olduğu için kabul edilir.</li>
    <li><span class="inline-math">$G=75$</span> olan izole bir nokta güçlü komşuya bağlanamazsa elenir. Yalnızca tek yüksek eşik kullanmak kenarları kopardı, yalnızca düşük eşik kullanmak gürültüyü kenar yapardı.</li>
  </ol>
</div>

<h3>Harris köşe dedektörü ve yapı tensörü</h3>
<p>Bir <span class="inline-math">$P\times P$</span> pencereyi <span class="inline-math">$(u,v)$</span> kadar kaydırdığında ortalama karesel parlaklık değişimi şöyledir:</p>
<div class="fcard">
  <span class="flabel">HARRIS YANITI</span>
  <div class="fmath">$$E(u,v)\approx\begin{bmatrix}u&v\end{bmatrix}M\begin{bmatrix}u\\v\end{bmatrix},\qquad M=\sum_{x,y} w(x,y)\begin{bmatrix}I_x^2&I_xI_y\\I_xI_y&I_y^2\end{bmatrix}$$</div>
  <div class="fmath">$$R=\det(M)-k\,\operatorname{tr}(M)^2=\lambda_1\lambda_2-k(\lambda_1+\lambda_2)^2,\qquad k\approx0{,}04\text{–}0{,}06$$</div>
  <p>Özdeğer yorumu: <span class="inline-math">$\lambda_1,\lambda_2$</span> küçük → düz bölge; biri büyük biri küçük → kenar; ikisi de büyük → köşe. <span class="inline-math">$R$</span> pozitif ve büyükse köşe, negatifse kenar, sıfıra yakınsa düz bölgedir. <span class="inline-math">$\operatorname{tr}$</span> ve <span class="inline-math">$\det$</span> kullanmak özdeğer hesabından daha hızlıdır ve dönmeye karşı değişmezdir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Harris yanıtının sınıflandırılması</h4>
  <ol>
    <li><span class="inline-math">$\lambda_1=1{,}0$</span>, <span class="inline-math">$\lambda_2=0{,}8$</span>, <span class="inline-math">$k=0{,}05$</span>: <span class="inline-math">$\det=0{,}8$</span>, <span class="inline-math">$\operatorname{tr}=1{,}8$</span>, <span class="inline-math">$\operatorname{tr}^2=3{,}24$</span>; <span class="inline-math">$R=0{,}8-0{,}05\times3{,}24=0{,}638&gt;0$</span> → güçlü köşe.</li>
    <li><span class="inline-math">$\lambda_1=1{,}0$</span>, <span class="inline-math">$\lambda_2=0{,}02$</span>: <span class="inline-math">$\det=0{,}02$</span>, <span class="inline-math">$\operatorname{tr}^2=1{,}04$</span>; <span class="inline-math">$R=0{,}02-0{,}052=-0{,}032&lt;0$</span> → kenar.</li>
    <li><span class="inline-math">$\lambda_1=\lambda_2=0{,}01$</span>: <span class="inline-math">$R=0{,}0001-0{,}05\times0{,}0004=0{,}00008\approx0$</span> → düz bölge.</li>
    <li>Seçim: <span class="inline-math">$R$</span>’yi pozitif eşikle ve yerel maksimumlarla süzmek (maksimum olmayan bastırma) köşe noktalarını seyrekleştirir.</li>
  </ol>
</div>

<h3>Hough dönüşümü: noktalardan doğrulara</h3>
<p>Kenar haritasında bir doğru üzerindeki noktalar <span class="inline-math">$(x_i,y_i)$</span> aynı <span class="inline-math">$(\rho,\theta)$</span> parametresini paylaşır. Normalleştirilmiş doğru denklemi:</p>
<div class="fcard">
  <span class="flabel">NORMALLENMİŞ HOUGH DOĞRUSU</span>
  <div class="fmath">$$x\cos\theta+y\sin\theta=\rho,\qquad \theta\in[0^\circ,180^\circ)$$</div>
  <p>Her kenar pikselsi, <span class="inline-math">$\theta$</span>’nın tüm değerleri için bir <span class="inline-math">$\rho=x\cos\theta+y\sin\theta$</span> oyu verir; bu, parametre uzayında bir sinüzoiddir. Bir doğru üzerindeki noktaların sinüzoidleri aynı <span class="inline-math">$(\rho,\theta)$</span> noktasında kesişir ve birikim ızgarasında tepe oluşturur. Tepeler eşiklenerek doğrular bulunur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Hough parametreleri (0,1) ve (1,3) noktalarından geçen doğru</h4>
  <ol>
    <li>Doğru denklemi: <span class="inline-math">$y=2x+1\;\Rightarrow\;-2x+y=1$</span>.</li>
    <li>Normalize et: <span class="inline-math">$\sqrt{(-2)^2+1^2}=\sqrt5$</span>. Böylece <span class="inline-math">$\cos\theta=-2/\sqrt5\approx-0{,}894$</span>, <span class="inline-math">$\sin\theta=1/\sqrt5\approx0{,}447$</span>, <span class="inline-math">$\rho=1/\sqrt5\approx0{,}447$</span>.</li>
    <li>Açı: <span class="inline-math">$\theta=\operatorname{atan2}(0{,}447,-0{,}894)=153{,}43^\circ$</span>.</li>
    <li>Kontrol: <span class="inline-math">$(0,1)$</span> için <span class="inline-math">$0+1\times0{,}447=0{,}447$</span>; <span class="inline-math">$(1,3)$</span> için <span class="inline-math">$-0{,}894+3\times0{,}447=0{,}447$</span>. İki nokta da doğruyu oylar.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: gradyan yönünü kenar yönü sanmak.</strong> Sobel’in verdiği <span class="inline-math">$\operatorname{atan2}(G_y,G_x)$</span> açısı kenara dik, yani kenarın normalidir; kenarın kendisi buna <span class="inline-math">$90^\circ$</span> eklenerek bulunur. Canny’de maksimum olmayan bastırmayı gradyan yönü boyunca (kenara dik) yapmak gerekir; kenar boyunca yapmak kenarları inceltmez. Ayrıca Hough’ta <span class="inline-math">$\theta$</span> aralığını <span class="inline-math">$180^\circ$</span> yerine <span class="inline-math">$360^\circ$</span> taramak aynı doğruyu iki kez sayar ve birikimi bozar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Endüstriyel ölçümde kenar konumu piksel altı doğrulukla bulunur: gradyan profili kenar çevresinde birkaç pikselde modellenir, alt piksel maksimumu parabolik interpolasyonla veya Gauss kenar modeliyle kestirilir. Şerit takibinde ise Hough veya RANSAC ile doğrular çıkarılıp perspektif düzeltme uygulanır. Bu adımların hepsi önceki bölümlerdeki gradyan ve gürültü kavramlarına dayanır.
</div>
`;
