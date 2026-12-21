export default String.raw`
<h3>Konvolüsyon: komşuların ağırlıklı oyu</h3>
<p>Uzamsal bir doğrusal filtre, görüntüyü küçük bir çekirdek <span class="inline-math">$w$</span> ile konvolüsyona sokar. Ayrık gösterimde:</p>
<div class="fcard">
  <span class="flabel">AYRIK 2B KONVOLÜSYON</span>
  <div class="fmath">$$g[m,n]=\sum_{i=-a}^{a}\sum_{j=-b}^{b} w[i,j]\,f[m-i,n-j]$$</div>
  <p>Çekirdek boyutu <span class="inline-math">$(2a+1)\times(2b+1)$</span>’dir. Konvolüsyonda çekirdek ters çevrilir; korelasyonda çevrilmez. Simetrik çekirdeklerde (Gauss, ortalama, Laplastiyen) ikisi aynıdır; Sobel gibi asimetrik çekirdeklerde yön işaretini doğru korumak için ayrım önemlidir. Görüntü işleme kütüphaneleri pratikte korelasyon uygular ve buna da konvolüsyon der.</p>
</div>

<div class="fcard">
  <span class="flabel">SIK KULLANILAN 3×3 ÇEKİRDEKLER</span>
  <div class="fmath">$$K_{\text{ort}}=\frac{1}{9}\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix},\quad K_{G}=\frac{1}{16}\begin{bmatrix}1&2&1\\2&4&2\\1&2&1\end{bmatrix},\quad K_{\nabla^2}=\begin{bmatrix}0&1&0\\1&-4&1\\0&1&0\end{bmatrix}$$</div>
  <div class="fmath">$$S_x=\begin{bmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{bmatrix},\quad S_y=\begin{bmatrix}-1&-2&-1\\0&0&0\\1&2&1\end{bmatrix}$$</div>
</div>

<h3>Gauss çekirdeği ve ölçek</h3>
<div class="fcard">
  <span class="flabel">AYRIK GAUSS ÇEKİRDEĞİ</span>
  <div class="fmath">$$G_\sigma(x,y)=\frac{1}{2\pi\sigma^2}\exp\!\left(-\frac{x^2+y^2}{2\sigma^2}\right),\qquad G_\sigma(x,y)=G_\sigma(x)\,G_\sigma(y)$$</div>
  <p>İkinci eşitlik ayrılabilirliği gösterir: iki boyutlu Gauss, önce yatay sonra düşey bir boyutlu iki Gauss geçişiyle aynıdır. 3×3 çekirdek için <span class="inline-math">$\sigma\approx1$</span> seçimi <span class="inline-math">$[1,2,1]/4$</span> ağırlıklarını; 5×5 için <span class="inline-math">$\sigma\approx1$</span> seçimi <span class="inline-math">$[1,4,6,4,1]/16$</span> ağırlıklarını verir. Pratikte çekirdek yarıçapı <span class="inline-math">$\lceil 3\sigma\rceil$</span> seçilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 3×3 konvolüsyonu elle hesaplama</h4>
  <ol>
    <li>Giriş yaması <span class="inline-math">$F=\begin{bmatrix}10&20&30\\40&50&60\\70&80&90\end{bmatrix}$</span>, çekirdek ortalama <span class="inline-math">$K=\frac19\mathbf{1}_{3\times3}$</span> olsun.</li>
    <li>Merkez pikselin (50) yeni değeri tüm yamanın ortalamasıdır: <span class="inline-math">$(10+20+\dots+90)/9=450/9=50$</span>.</li>
    <li>Aynı yamaya Sobel <span class="inline-math">$S_x$</span> uygulanırsa: <span class="inline-math">$-10+30-2(40)+2(60)-70+90=20+40+20=80$</span>. Sağ taraf parlak olduğu için yatay gradyan pozitiftir.</li>
    <li><span class="inline-math">$S_y$</span> için: <span class="inline-math">$-10-20-30+70+80+90=180$</span>. Düşey gradyan da pozitif (aşağı doğru parlıyor). Gradyan büyüklüğü <span class="inline-math">$\sqrt{80^2+180^2}=\sqrt{38800}=197{,}0$</span>.</li>
    <li>Ortalama filtresi gürültünün standart sapmasını <span class="inline-math">$\sqrt{9}=3$</span> kat azaltır; Gauss filtresi kenar geçişlerinde daha doğal sonuç verir.</li>
  </ol>
</div>

<h3>Keskinleştirme: unsharp masking ve Laplastiyen</h3>
<div class="fcard">
  <span class="flabel">UNSHARP MASKING VE LAPLASTİYEN</span>
  <div class="fmath">$$g = f + \alpha\,(f - G_\sigma * f),\qquad \nabla^2 f = \frac{\partial^2 f}{\partial x^2}+\frac{\partial^2 f}{\partial y^2}$$</div>
  <p><span class="inline-math">$\alpha&gt;0$</span> detay güçlendirme katsayısıdır. Ayrık 4-komşuluk Laplastiyen çekirdeği toplamı sıfırdır; düz bölgede yanıt sıfırdır. Görüntüden Laplastiyenin <span class="inline-math">$\alpha$</span> katı çıkarıldığında kenarlar keskinleşir: <span class="inline-math">$g=f-\alpha\nabla^2 f$</span>.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Laplastiyen ve keskinleştirme sayısal örneği</h4>
  <ol>
    <li>Yatay bir kenar geçişi satırı: <span class="inline-math">$[100,100,100,200,200,200]$</span>. Merkeze (3. piksel, 100) 4-komşuluk Laplastiyen uygulayalım: iki yatay komşu 100 ve 200, düşey komşular düz kabul edilirse 100 ve 100.</li>
    <li><span class="inline-math">$\nabla^2 f=100+200+100+100-4\times100=100$</span>.</li>
    <li>Keskinleştirme: <span class="inline-math">$g=100-\alpha\times100$</span>. <span class="inline-math">$\alpha=0{,}5$</span> için <span class="inline-math">$g=50$</span>; kenarın koyu tarafı daha da koyulaşır, parlak tarafı <span class="inline-math">$200+50=250$</span>’ye çıkar. Kenar dikliği arttı.</li>
    <li><span class="inline-math">$\alpha=1$</span> değeri koyu tarafı 0’a düşürüp parlak tarafı 255’e kırpar; aşırı doz halka (halo) ve kırpma kaybı üretir.</li>
  </ol>
</div>

<h3>Medyan ve kenar koruma</h3>
<p>Medyan filtresi, <span class="inline-math">$(2a+1)\times(2b+1)$</span> penceredeki değerleri sıralayıp ortancayı seçer. Doğrusal olmadığı için süperpozisyon ilkesini sağlamaz ama tuz–biber (impulse) gürültüsüne karşı olağanüstüdür: pencere içindeki tek bir 0 veya 255 değeri sıralamada sona veya başa düşer ve ortancayı değiştirmez. Kenar üzerinde ise pencerenin çoğunluğu bir tarafta kaldığından kenar konumu korunur. Çift taraflı (bilateral) filtre ise hem uzamsal hem yoğunluk farkına göre ağırlık verir:</p>
<div class="fcard">
  <span class="flabel">ÇİFT TARAFLI FİLTRE</span>
  <div class="fmath">$$g[m,n]=\frac{1}{W}\sum_{i,j} f[m-i,n-j]\,\exp\!\left(-\frac{i^2+j^2}{2\sigma_s^2}\right)\exp\!\left(-\frac{(f[m-i,n-j]-f[m,n])^2}{2\sigma_r^2}\right)$$</div>
  <p><span class="inline-math">$\sigma_s$</span> uzamsal yayılımı, <span class="inline-math">$\sigma_r$</span> ise yoğunluk farkı toleransını belirler. Kenarın karşı tarafındaki pikseller yoğunluk farkı büyük olduğundan ağırlığı küçük olur ve kenar bulanıklaşmaz.</p>
</div>

<h3>Sınırlar, dolgu ve ayrıştırılabilirlik</h3>
<p>Çekirdek görüntü sınırına dayandığında dışarıdaki pikseller için dolgu gerekir: sıfır dolgu (<span class="inline-math">$0$</span>), kopyalama (kenar pikselinin tekrarı), yansıtma veya döngüsel sarma. Sıfır dolgu, kenarda yapay olarak koyulaşmış bir çerçeve üretir; kenar analizinde yansıtma genellikle en az yan etkiyi yaratır.</p>
<div class="fcard">
  <span class="flabel">MALİYET: DOĞRUDAN KONVOLÜSYON VE AYRIŞTIRILMIŞ GEÇİŞ</span>
  <div class="fmath">$$C_{\text{direct}}=K^2\ \text{çarpma/piksel},\qquad C_{\text{sep}}=2K\ \text{çarpma/piksel}$$</div>
  <p>Örneğin <span class="inline-math">$K=15$</span> için doğrudan yöntem 225, ayrıştırılmış yöntem 30 işlem gerektirir; hız kazancı <span class="inline-math">$225/30=7{,}5\times$</span>’tir. Büyük <span class="inline-math">$K$</span> değerlerinde avantaj daha da belirginleşir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 15×15 Gauss çekirdeğinin maliyeti</h4>
  <ol>
    <li>Doğrudan 2B konvolüsyon: piksel başına <span class="inline-math">$15^2=225$</span> çarpma ve 224 toplama.</li>
    <li>Yatay 1B geçiş: 15 çarpma; düşey 1B geçiş: 15 çarpma. Toplam 30 çarpma.</li>
    <li>1 megapiksellik görüntü için doğrudan yöntem <span class="inline-math">$2{,}25\times10^8$</span>, ayrıştırılmış yöntem <span class="inline-math">$3\times10^7$</span> çarpma gerektirir.</li>
    <li>FPGA veya gömülü sistemde bu fark, kare hızının 7,5 katına çıkması anlamına gelir; bu yüzden Gauss filtreleri neredeyse daima ayrıştırılmış uygulanır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: çekirdek toplamını normalize etmeyi unutmak.</strong> Ağırlıkları toplamı 1 olmayan bir bulanıklaştırma çekirdeği (ör. <span class="inline-math">$[1,2,1]$</span> toplamı 4 iken 16’ya bölmemek) görüntüyü 4 kat parlatır ve doyuma sokar. Buna karşılık kenar çekirdeklerinde (Sobel, Laplastiyen) toplamın sıfır olması istenir; sıfır olmazsa düz bölgelerde parlaklık kayması olur. Her çekirdeği kullanmadan önce toplamını kontrol edin.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Gerçek zamanlı görüntü işlemede pahalı olan tek şey çarpma değil, bellek erişimidir. Kayan pencere (sliding window) ve satır tamponu (line buffer) mimarileri, aynı pikselleri yeniden okumadan komşuluk erişimini sağlar. Ayrıştırılabilir filtreler hem işlem sayısını hem de ara bellek ihtiyacını azaltır. Endüstriyel kameralarda 5×5 Gauss filtresi tipik olarak 1–2 satır tamponuyla satır akışı üzerinde uygulanır.
</div>
`;
