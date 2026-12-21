export default String.raw`
<h3>İki boyutlu ayrık Fourier dönüşümü</h3>
<p>Bir <span class="inline-math">$M\times N$</span> görüntünün iki boyutlu ayrık Fourier dönüşümü (DFT), görüntüyü iki boyutlu karmaşık üstel temel fonksiyonların doğrusal bileşimi olarak yazar:</p>
<div class="fcard">
  <span class="flabel">2B AYRIK FOURIER DÖNÜŞÜMÜ</span>
  <div class="fmath">$$F[k,l]=\sum_{m=0}^{M-1}\sum_{n=0}^{N-1} f[m,n]\,e^{-j2\pi\left(\frac{km}{M}+\frac{ln}{N}\right)},\qquad k=0,\dots,M-1,\;l=0,\dots,N-1$$</div>
  <div class="fmath">$$f[m,n]=\frac{1}{MN}\sum_{k=0}^{M-1}\sum_{l=0}^{N-1} F[k,l]\,e^{j2\pi\left(\frac{km}{M}+\frac{ln}{N}\right)}$$</div>
  <p>Her <span class="inline-math">$(k,l)$</span> çifti bir uzamsal frekansa karşılık gelir. <span class="inline-math">$F[k,l]$</span> karmaşık bir sayıdır: genliği <span class="inline-math">$|F[k,l]|$</span> o frekansın enerjisini, açısı <span class="inline-math">$\arg F[k,l]$</span> konumunu (fazını) taşır. Gerçek görüntülerde <span class="inline-math">$F$</span> eşlenik simetriktir: <span class="inline-math">$F[-k,-l]=F^*[k,l]$</span>.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 2×2 görüntünün DFT’si</h4>
  <ol>
    <li>Görüntü <span class="inline-math">$f=\begin{bmatrix}1&2\\3&4\end{bmatrix}$</span> olsun.</li>
    <li><span class="inline-math">$F[0,0]=\sum f=10$</span> (DC bileşeni, ortalama <span class="inline-math">$10/4=2{,}5$</span>’in 4 katı).</li>
    <li><span class="inline-math">$F[0,1]=1-2+3-4=-2$</span>; <span class="inline-math">$F[1,0]=1+2-3-4=-4$</span>.</li>
    <li><span class="inline-math">$F[1,1]=1-2-3+4=0$</span>.</li>
    <li>Sonuç <span class="inline-math">$F=\begin{bmatrix}10&-2\\-4&0\end{bmatrix}$</span>. DC baskın; yatay ve düşey eğimler sırasıyla <span class="inline-math">$k=0,l=1$</span> ve <span class="inline-math">$k=1,l=0$</span> bileşenlerinde toplanmıştır.</li>
  </ol>
</div>

<h3>Spektrumun okunması: fftshift ve log genlik</h3>
<p>Ham DFT çıktısında DC bileşeni <span class="inline-math">$[0,0]$</span> köşededir. <span class="inline-math">$(-1)^{m+n}$</span> çarpımıyla uzamsal görüntüyü modüle etmek ya da çıktıyı <span class="inline-math">$M/2,N/2$</span> kadar dairesel kaydırmak DC’yi merkeze taşır:</p>
<div class="fcard">
  <span class="flabel">MERKEZLEME VE GÖRÜNTÜLEME</span>
  <div class="fmath">$$F_c[k,l]=F\!\left[(k+M/2)\bmod M,\;(l+N/2)\bmod N\right],\qquad S[k,l]=\log\!\left(1+|F[k,l]|\right)$$</div>
  <p>Genlikler çok geniş bir dinamik aralığa yayıldığından doğrudan çizimde yalnızca DC noktası görünür; logaritma ayrıntıları görünür kılar. <span class="inline-math">$\text{ifftshift}$</span> ise merkezlenmiş spektrumu tersine kaydırır; maske uyguladıktan sonra ters FFT’den önce kullanılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Periyodik desenin spektrumdaki yeri</h4>
  <ol>
    <li><span class="inline-math">$256\times256$</span> görüntüde yatay yönde periyodu 16 piksel olan düzgün bir girişim deseni düşünün.</li>
    <li>Desen görüntü başına <span class="inline-math">$256/16=16$</span> çevrim içerir; normalize frekans <span class="inline-math">$k/256=16/256=1/16$</span>, yani <span class="inline-math">$k=16$</span>’dır.</li>
    <li>Merkezlenmiş spektrumda DC’den yatay olarak <span class="inline-math">$\pm16$</span> piksel uzaklıkta iki parlak nokta oluşur (eşlenik simetri nedeniyle).</li>
    <li>Çentik filtre bu iki noktanın çevresine küçük bir disk koyar: <span class="inline-math">$D(k,l)&lt;r_0$</span> ise <span class="inline-math">$H=0$</span>, değilse <span class="inline-math">$H=1$</span>. Ters FFT sonrası desen kaybolur.</li>
  </ol>
</div>

<h3>Frekans alanında filtreleme</h3>
<p>Doğrusal uzamsal filtrelemenin temel teoremi şudur: uzamsal konvolüsyon, frekans alanında noktasal çarpmaya karşılık gelir:</p>
<div class="fcard">
  <span class="flabel">KONVOLÜSYON TEOREMİ</span>
  <div class="fmath">$$g=f*h \;\Longleftrightarrow\; G[k,l]=F[k,l]\,H[k,l]$$</div>
  <p>Burada <span class="inline-math">$H$</span> filtre maskesidir. Gerçek çıkışın gerçek kalması için maske eşlenik simetrik olmalıdır: <span class="inline-math">$H[-k,-l]=H^*[k,l]$</span>; merkezlenmiş koordinatlarda bu <span class="inline-math">$D(k,l)=D(-k,-l)$</span> demektir. Dairesel konvolüsyon nedeniyle görüntü sınırlarında sarma (wrap-around) etkisi oluşur; bunu azaltmak için sıfır dolgu (zero-padding) kullanılır.</p>
</div>

<div class="fcard">
  <span class="flabel">LOW-PASS / HIGH-PASS MASKELERİ</span>
  <div class="fmath">$$H_{\text{ideal}}(k,l)=\begin{cases}1,&D(k,l)\le D_0\\0,&D(k,l)&gt;D_0\end{cases}\qquad H_{\text{Gauss}}^{\text{LP}}=e^{-D^2/(2D_0^2)}$$</div>
  <div class="fmath">$$H_{\text{Butter}}^{\text{LP}}=\frac{1}{1+\left(D/D_0\right)^{2n}},\qquad H_{\text{LP}}+H_{\text{HP}}=1$$</div>
  <p><span class="inline-math">$D(k,l)=\sqrt{(k-M/2)^2+(l-N/2)^2}$</span> merkezlenmiş radyal frekanstır. Butterworth filtresinde <span class="inline-math">$n$</span> derece (keskinlik), <span class="inline-math">$D_0$</span> kesim frekansıdır. <span class="inline-math">$D=D_0$</span>’da her derece için <span class="inline-math">$H=1/2$</span>’dir (−3 dB noktası). Yüksek geçiren filtre alçak geçirenin tümleyenidir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Butterworth ve Gauss kesim davranışı</h4>
  <ol>
    <li><span class="inline-math">$D_0=40$</span>, <span class="inline-math">$D=40$</span> noktasında: Butterworth derecesi ne olursa olsun <span class="inline-math">$H=1/(1+1)=0{,}5$</span>; Gauss <span class="inline-math">$H=e^{-0{,}5}=0{,}607$</span>.</li>
    <li>Butterworth <span class="inline-math">$n=2$</span> için <span class="inline-math">$D=80=2D_0$</span>: <span class="inline-math">$H=1/(1+2^4)=1/17\approx0{,}059$</span> (−24,6 dB). Aynı noktada Gauss: <span class="inline-math">$e^{-2}=0{,}135$</span>.</li>
    <li>Ideal filtre <span class="inline-math">$D_0=40$</span> için <span class="inline-math">$D=39$</span>’da 1, <span class="inline-math">$D=41$</span>’de 0’dır; bu süreksizlik uzamsal alanda sinc halkaları (Gibbs salınımı) üretir.</li>
    <li>Pratik seçim: bulanıklaştırma için Gauss (<span class="inline-math">$D_0=\sigma$</span> ile aynı ölçek), keskin ayrım için yüksek dereceli Butterworth, idealden kaçınma.</li>
  </ol>
</div>

<h3>Homomorfik filtreleme</h3>
<p>Bir görüntüdeki ışık şiddeti, aydınlatma bileşeni <span class="inline-math">$i(x,y)$</span> ile yansıtma bileşeni <span class="inline-math">$r(x,y)$</span>’nin çarpımı olarak modellenebilir: <span class="inline-math">$f(x,y)=i(x,y)\,r(x,y)$</span>. Aydınlatma genellikle yavaş değişir (alçak frekans), yansıtma ise nesne sınırlarında hızlı değişir (yüksek frekans). Logaritma bu çarpımı toplama çevirir:</p>
<div class="fcard">
  <span class="flabel">HOMOMORFİK FİLTRE</span>
  <div class="fmath">$$z(x,y)=\ln f(x,y)=\ln i(x,y)+\ln r(x,y)\;\xrightarrow{\;\mathcal{F}\;}\;Z(k,l)$$</div>
  <div class="fmath">$$S(k,l)=H(k,l)\,Z(k,l),\qquad g(x,y)=\exp\!\left(\mathcal{F}^{-1}\{S\}(x,y)\right)$$</div>
  <div class="fmath">$$H(k,l)=(\gamma_H-\gamma_L)\left[1-e^{-c\,D^2(k,l)/D_0^2}\right]+\gamma_L$$</div>
  <p>Tipik parametreler <span class="inline-math">$\gamma_L&lt;1$</span> (alçak frekansları bastır, ör. 0,5), <span class="inline-math">$\gamma_H&gt;1$</span> (yüksek frekansları vurgula, ör. 2,0), <span class="inline-math">$c\approx1$</span> geçiş keskinliği, <span class="inline-math">$D_0$</span> kesim frekansıdır. DC’de <span class="inline-math">$H(0)=\gamma_L$</span>, yüksek frekansta <span class="inline-math">$H\to\gamma_H$</span> olur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Homomorfik filtre uç değerleri</h4>
  <ol>
    <li><span class="inline-math">$\gamma_L=0{,}5$</span>, <span class="inline-math">$\gamma_H=2{,}0$</span>, <span class="inline-math">$c=1$</span>, <span class="inline-math">$D_0=30$</span> seçilsin.</li>
    <li>DC’de (<span class="inline-math">$D=0$</span>): <span class="inline-math">$H=(2-0{,}5)(1-1)+0{,}5=0{,}5$</span>. Ortalama log parlaklık yarıya indirilir; aydınlatma düzleştirilir.</li>
    <li><span class="inline-math">$D=D_0=30$</span>: <span class="inline-math">$e^{-1}=0{,}368$</span>, <span class="inline-math">$H=1{,}5\times0{,}632+0{,}5=1{,}448$</span>. Geçiş bölgesi ~1,45 kazançla geçilir.</li>
    <li><span class="inline-math">$D=3D_0=90$</span>: <span class="inline-math">$e^{-9}=0{,}000123$</span>, <span class="inline-math">$H\approx1{,}5+0{,}5=2{,}0$</span>. Yüksek frekanslı ayrıntılar iki katına çıkarılır.</li>
    <li>Sonuçta koyu gölgelerdeki ayrıntılar belirginleşir; kontrast yerel olarak artar ve gölge–ışık uyumsuzluğu azalır. Aşırı <span class="inline-math">$\gamma_H$</span> gürültüyü de iki katına çıkaracağı için parametreler dikkatle seçilmelidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: maskeyi fftshift’siz uygulamak veya asimetrik maske kullanmak.</strong> Ham FFT çıktısında DC sol üst köşedesiniz; merkezlenmiş spektruma göre tasarlanmış dairesel maskeyi doğrudan uygularsanız ortadaki bant yerine köşeleri filtreler, sonuçta görüntü bozulur. Ayrıca gerçek çıktı için maske eşlenik simetrik olmalıdır; yalnızca bir yarı düzlemi filtrelemek hayali (karmaşık) piksel değerleri üretir. Ters FFT öncesi <span class="inline-math">$\text{ifftshift}$</span> yapmayı da unutmayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bu dersteki homomorfik filtre anlatımı, ELE490 dönem projesi kapsamında incelenen klasik homomorfik filtreleme yaklaşımına saygılı bir selamla hazırlandı: log–FFT–maske–IFFT–exp zinciri, düşük ışıklı kamera görüntülerinde ve eski belge taramalarında hâlâ şaşırtıcı derecede etkilidir. Gerçek uygulamada <span class="inline-math">$\ln(0)$</span> tanımsızlığına karşı <span class="inline-math">$\ln(f+1)$</span> kullanılır; ayrıca FFT öncesi pencere veya yansıtma dolgusu sınır sıçramalarını azaltır. Python’da <span class="inline-math">$\text{numpy.fft.fft2}$</span> ve <span class="inline-math">$\text{fftshift}$</span> ile on satırda uygulanabilir.
</div>
`;
