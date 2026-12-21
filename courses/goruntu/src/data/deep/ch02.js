export default String.raw`
<h3>Noktasal işlemler: tek piksel, tek kural</h3>
<p>Noktasal (pointwise) bir işlem, çıkış pikselini yalnızca aynı konumdaki giriş pikselinden hesaplar: <span class="inline-math">$s[m,n]=T(r[m,n])$</span>. Komşuluk kullanılmadığı için işlem son derece hızlıdır ve bir arama tablosu (LUT) ile donanımda tek geçişte uygulanabilir. Doğrusal dönüşüm, gama, logaritma, eşikleme ve histogram eşitleme bu ailenin üyeleridir.</p>
<div class="fcard">
  <span class="flabel">DOĞRUSAL SEVİYE DÖNÜŞÜMÜ</span>
  <div class="fmath">$$s = \operatorname{clip}\!\left(a\,r + b,\;0,\;L-1\right),\qquad a=\frac{L-1}{r_{\max}-r_{\min}},\quad b=-a\,r_{\min}$$</div>
  <p><span class="inline-math">$a$</span> kontrastı (kazancı), <span class="inline-math">$b$</span> parlaklığı (kaydırmayı) belirler. <span class="inline-math">$a&gt;1$</span> kontrastı artırır, <span class="inline-math">$0&lt;a&lt;1$</span> azaltır. <span class="inline-math">$r_{\min},r_{\max}$</span> seçimi histogramın yüzdelik dilimlerinden (ör. %1 ve %99) yapılırsa aykırı pikseller kırpmayı yönetmez.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Kontrast germe</h4>
  <ol>
    <li>8 bitlik görüntüde pikseller 40–180 aralığına sıkışmış olsun. Tam ölçeğe germek için <span class="inline-math">$a=255/(180-40)=1{,}8214$</span>, <span class="inline-math">$b=-40\times1{,}8214=-72{,}86$</span>.</li>
    <li>Giriş <span class="inline-math">$r=40$</span>: <span class="inline-math">$s=1{,}8214\times40-72{,}86=0$</span>; giriş <span class="inline-math">$r=180$</span>: <span class="inline-math">$s=255$</span>.</li>
    <li>Giriş <span class="inline-math">$r=110$</span>: <span class="inline-math">$s=1{,}8214\times110-72{,}86=127{,}5\approx 128$</span>.</li>
    <li>Giriş değeri 40’tan küçük veya 180’den büyük pikseller 0 ya da 255’e kırpılır; bu piksellerin ayrıntısı kaybolur.</li>
  </ol>
</div>

<h3>Gama ve logaritmik dönüşümler</h3>
<div class="fcard">
  <span class="flabel">GAMA DÜZELTME (İLGİLİ GÖSTERİM)</span>
  <div class="fmath">$$s=(L-1)\left(\frac{r}{L-1}\right)^{\gamma},\qquad \gamma&lt;1:\ \text{koyular aydınlanır},\quad \gamma&gt;1:\ \text{parlaklar sıkışır}$$</div>
  <p>Gama düzeltme, ekranın doğrusal olmayan aktarım eğrisini telafi etmek için kullanıldığı gibi, gölge veya vurgu ayrıntısını ortaya çıkarmak için de kullanılır. Logaritmik dönüşüm <span class="inline-math">$s=c\log(1+r)$</span> ise özellikle Fourier spektrumu, SAR genliği ve geniş dinamik aralıklı bilimsel verilerin görüntülenmesinde standarttır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Gama 0,5 ve 2,0 karşılaştırması</h4>
  <ol>
    <li><span class="inline-math">$\gamma=0{,}5$</span> için giriş <span class="inline-math">$r=64$</span>: <span class="inline-math">$s=255\,(64/255)^{0{,}5}=255\times0{,}501=127{,}8\approx128$</span>. Koyu bir piksel 64’ten 128’e yükseldi.</li>
    <li>Aynı gama için <span class="inline-math">$r=200$</span>: <span class="inline-math">$s=255\,(200/255)^{0{,}5}=255\times0{,}8856=225{,}8\approx226$</span>. Parlak bölge görece az değişti.</li>
    <li><span class="inline-math">$\gamma=2{,}0$</span> için <span class="inline-math">$r=128$</span>: <span class="inline-math">$s=255\,(128/255)^2=255\times0{,}252=64{,}3\approx64$</span>. Görüntü belirgin biçimde koyulaşır.</li>
    <li>Gamma dönüşümü tekil ve kapalı formdadır; tersi <span class="inline-math">$1/\gamma$</span> gama ile yapılır (8 bit yuvarlama nedeniyle küçük kayıplar olur).</li>
  </ol>
</div>

<h3>Histogram ve olasılık modeli</h3>
<p>8 bit bir görüntünün histogramı <span class="inline-math">$h(k)$</span>, <span class="inline-math">$k=0,\dots,255$</span> değerinin kaç kez geçtiğini sayar. Normalize histogram <span class="inline-math">$p(k)=h(k)/(MN)$</span> gri seviyelerin olasılık kütle fonksiyonudur. Kümülatif dağılım fonksiyonu (CDF):</p>
<div class="fcard">
  <span class="flabel">HİSTOGRAM EŞİTLEME DÖNÜŞÜMÜ</span>
  <div class="fmath">$$c(k)=\sum_{j=0}^{k} p(j),\qquad s_k = \operatorname{round}\!\left((L-1)\,c(k)\right)$$</div>
  <p>Bu standart biçim, en düşük kullanılan seviyeyi sıfıra taşımaz. Bazı yazılımlar <span class="inline-math">$c_{\min}$</span>’i çıkarıp yeniden ölçekler: <span class="inline-math">$s_k=\operatorname{round}\!\big((L-1)(c(k)-c_{\min})/(1-c_{\min})\big)$</span>. İki yaklaşım da geçerlidir; farkı raporlarken belirtmek gerekir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 8 piksellik görüntüde histogram eşitleme</h4>
  <ol>
    <li>Piksel değerleri: <span class="inline-math">$[50,50,80,120,120,120,200,250]$</span>. Olasılıklar: <span class="inline-math">$p(50)=2/8$</span>, <span class="inline-math">$p(80)=1/8$</span>, <span class="inline-math">$p(120)=3/8$</span>, <span class="inline-math">$p(200)=1/8$</span>, <span class="inline-math">$p(250)=1/8$</span>.</li>
    <li>CDF değerleri: <span class="inline-math">$c(50)=0{,}25$</span>, <span class="inline-math">$c(80)=0{,}375$</span>, <span class="inline-math">$c(120)=0{,}75$</span>, <span class="inline-math">$c(200)=0{,}875$</span>, <span class="inline-math">$c(250)=1$</span>.</li>
    <li>Standart formülle yeni değerler: <span class="inline-math">$50\to\mathrm{round}(255\times0{,}25)=64$</span>; <span class="inline-math">$80\to 96$</span>; <span class="inline-math">$120\to 191$</span>; <span class="inline-math">$200\to 223$</span>; <span class="inline-math">$250\to 255$</span>.</li>
    <li>Eşitlenmiş görüntü: <span class="inline-math">$[64,64,96,191,191,191,223,255]$</span>. Aralık 50–250’den 64–255’e genişledi ve seviyeler arası boşluklar daha dengeli dağıldı.</li>
    <li><span class="inline-math">$c_{\min}$</span> düzeltmeli varyantta <span class="inline-math">$50\to0$</span>, <span class="inline-math">$80\to43$</span>, <span class="inline-math">$120\to170$</span>, <span class="inline-math">$200\to213$</span>, <span class="inline-math">$250\to255$</span> bulunur.</li>
  </ol>
</div>

<h3>CLAHE: karolara bölerek yerel kontrast</h3>
<p>Küresel eşitleme, görüntünün tek bir histogramına bakar; bir bölgesi çok parlak, öteki çok koyuysa iki tarafı da memnun edemez. CLAHE (Contrast Limited Adaptive Histogram Equalization) görüntüyü <span class="inline-math">$N_t\times N_t$</span> karolara böler (tipik 8×8), her karonun kendi CDF’sini hesaplar ve histogram tepelerini bir kırpma sınırında (clip limit) keserek gürültü büyümesini denetler. Kırpılan kütle tüm seviyelere eşit dağıtılır. Komşu karolar arasında süreksizlik oluşmaması için her pikselin dönüşümü, çevresindeki dört karo merkezinin dönüşümünün bilineer interpolasyonuyla bulunur.</p>
<div class="fcard">
  <span class="flabel">CLAHE KIRPMA VE YENİDEN DAĞITMA</span>
  <div class="fmath">$$L_{\text{clip}}=\frac{S}{H}\cdot\left(1+\frac{\alpha}{100}\right),\qquad h'(k)=\min(h(k),L_{\text{clip}}),\qquad \text{artık kütle}\Rightarrow h'(k)\mathrel{+}=\Delta$$</div>
  <p><span class="inline-math">$S$</span> karo piksel sayısı, <span class="inline-math">$H$</span> gri seviye sayısı, <span class="inline-math">$\alpha$</span> kullanıcı kırpma parametresidir. Karo başına 512×512 görüntüde 8×8 bölme ile her karo <span class="inline-math">$64\times64=4096$</span> piksel içerir; 256 seviye için ortalama 16 piksel/seviyedir.</p>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: renkli görüntünün RGB kanallarını ayrı ayrı eşitlemek.</strong> Üç kanalın CDF’si farklı olduğundan her kanal farklı miktarda gerilir; sonuçta ten rengi ve doğal tonlar kayar. Doğrusu parlaklık kanalını (YCbCr’de <span class="inline-math">$Y$</span>, Lab’de <span class="inline-math">$L^*$</span>) eşitleyip renk kanallarını korumak ya da aynı dönüşümü orantılı uygulamaktır. İkinci yaygın hata, <span class="inline-math">$a$</span> katsayısını hesaplarken kırpmayı (<span class="inline-math">$\operatorname{clip}$</span>) göz ardı edip doğrusal formülü tüm piksellere uygulamaktır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Tıbbi görüntülemede ham veri 12–16 bittir; ekran 8 bit olduğu için pencereleme (window width/level) uygulanır. Bu, aslında bir parça-doğrusal noktasal dönüşümdür: seçilen merkez ve genişlik dışındaki değerler kırpılır. Radyologlar kemik, akciğer ve yumuşak doku için farklı pencere ayarları kullanır. Ham veriyi saklamak, sonradan farklı bir pencereyle yeniden değerlendirme özgürlüğünü korur.
</div>
`;
