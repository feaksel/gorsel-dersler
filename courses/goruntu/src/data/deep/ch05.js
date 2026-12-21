export default String.raw`
<h3>Bozulma modeli: olan biten aslında nedir?</h3>
<p>Restorasyon, bozulmuş görüntüden orijinaline en yakın kestirimi üretme problemidir. Doğrusal, uzamsal olarak değişmeyen bozulmalar şöyle modellenir:</p>
<div class="fcard">
  <span class="flabel">GÖZLEM MODELİ</span>
  <div class="fmath">$$g[m,n]=(h*f)[m,n]+\eta[m,n]\;\Longleftrightarrow\;G(u,v)=H(u,v)\,F(u,v)+N(u,v)$$</div>
  <p><span class="inline-math">$h$</span> nokta yayılma fonksiyonu (PSF), <span class="inline-math">$H$</span> optik transfer fonksiyonu (OTF), <span class="inline-math">$\eta$</span> gürültüdür. Kamera sarsıntısı hareket bulanıklığı, odak hatası Gauss PSF’si, difraksiyon ise hava diskini (Airy pattern) üretir.</p>
</div>
<p>Hareket bulanıklığı için <span class="inline-math">$L$</span> piksel uzunluğunda, <span class="inline-math">$\theta$</span> açılı düzgün bir çizgi PSF kullanılır: çizgi üzerindeki her noktaya <span class="inline-math">$1/L$</span> ağırlık düşer. Gauss bulanıklık ise <span class="inline-math">$\sigma$</span> parametreli bir Gauss PSF’sidir. Frekans alanında hareket bulanıklığının OTF’si sinc biçimindedir ve sıfır geçişleri içerir:</p>
<div class="fcard">
  <span class="flabel">HAREKET VE GAUSS OTF</span>
  <div class="fmath">$$H_{\text{motion}}(u,v)=\frac{\sin\!\left(\pi L(u\cos\theta+v\sin\theta)\right)}{\pi L(u\cos\theta+v\sin\theta)}$$</div>
  <div class="fmath">$$H_{\text{Gauss}}(u,v)=\exp\!\left(-2\pi^2\sigma^2(u^2+v^2)\right)$$</div>
  <p>Hareket OTF’sinin sıfır noktalarında spektrum bilgisi tamamen silinmiştir; bu frekanslardaki bilgi hiçbir doğrusal yöntemle geri kazanılamaz.</p>
</div>

<h3>Gürültü modelleri ve istatistikleri</h3>
<table>
  <tr><th>Model</th><th>Kaynak</th><th>İstatistik / özellik</th><th>Uygun temizleme</th></tr>
  <tr><td>Gauss</td><td>Elektronik ısıl gürültü, karanlık akım</td><td>Toplamsal, sıfır ortalamalı, varyans <span class="inline-math">$\sigma^2$</span></td><td>Ortalama, Gauss, Wiener, NL-means</td></tr>
  <tr><td>Tuz–biber</td><td>Bozuk sensör hücreleri, iletim hataları</td><td>Rastgele 0 / 255 sıçramaları</td><td>Medyan filtre</td></tr>
  <tr><td>Poisson</td><td>Foton sayım istatistiği</td><td>Varyans = ortalama; sinyal bağımlı</td><td>Anscombe/variance-stabilizing dönüşüm + Gauss filtresi</td></tr>
  <tr><td>Benek (speckle)</td><td>SAR, ultrason, lazer</td><td>Çarpımsal: <span class="inline-math">$g=f\cdot s$</span></td><td>Lee, Gamma, Frost, NL-means, çoklu bakış</td></tr>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1 — Ters filtrenin gürültüyü büyütmesi</h4>
  <ol>
    <li>Frekans alanında bozulma <span class="inline-math">$H=0{,}2$</span> ve gürültü genliği <span class="inline-math">$|N|=0{,}01$</span> olsun. Ters filtre <span class="inline-math">$1/H=5$</span>; çıkıştaki gürültü <span class="inline-math">$0{,}01\times5=0{,}05$</span> olur.</li>
    <li>Yüksek frekansta <span class="inline-math">$H=0{,}02$</span>: kazanç <span class="inline-math">$50$</span>, gürültü <span class="inline-math">$0{,}50$</span>’ye çıkar; sinyal zaten zayıfladığı için çıktı gürültü tarafından yutulur.</li>
    <li>Bu yüzden pratik ters filtre <span class="inline-math">$\hat F=G\cdot H^*/(|H|^2+\epsilon)$</span> gibi bir düzenleme terimi ekler veya yalnızca <span class="inline-math">$|H|&gt;H_{\min}$</span> bandında çalışır.</li>
    <li>Düzenleme ne kadar büyükse gürültü o kadar az büyür ama bulanıklık da o kadar az giderilir; bu temel ödünleşimdir.</li>
  </ol>
</div>

<h3>Wiener filtresi: istatistiksel en iyi doğrusal kestirim</h3>
<p>Wiener filtresi, orijinal görüntü ile kestirim arasındaki ortalama karesel hatayı en aza indiren doğrusal filtreyi verir. Görüntü ve gürültünün durağan, ilintisiz rastgele süreçler olduğu varsayımıyla:</p>
<div class="fcard">
  <span class="flabel">WİENER FİLTRESİ</span>
  <div class="fmath">$$\hat F(u,v)=W(u,v)\,G(u,v),\qquad W(u,v)=\frac{H^*(u,v)}{\left|H(u,v)\right|^2+K},\qquad K=\frac{S_\eta(u,v)}{S_f(u,v)}$$</div>
  <p>Burada <span class="inline-math">$S_\eta$</span> gürültü güç spektral yoğunluğu, <span class="inline-math">$S_f$</span> orijinal görüntünün güç spektral yoğunluğudur. Pratikte <span class="inline-math">$K$</span> bilinmediği için sabit bir düzenleme parametresi olarak seçilir: <span class="inline-math">$W=H^*/(|H|^2+K)$</span>. <span class="inline-math">$K=0$</span> ise ters filtreye indirgenir; <span class="inline-math">$K$</span> büyükse yüksek frekanslar söndürülür.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Ters filtre ile Wiener’in karşılaştırması</h4>
  <ol>
    <li><span class="inline-math">$K=0{,}01$</span> ve gürültü genliği <span class="inline-math">$|N|=0{,}01$</span> alalım. Üç frekans noktası için <span class="inline-math">$H=0{,}5$</span>, <span class="inline-math">$0{,}1$</span>, <span class="inline-math">$0{,}02$</span>.</li>
    <li>Ters filtre kazancı <span class="inline-math">$1/H$</span>: sırasıyla 2, 10, 50. Çıkış gürültüsü: 0,02, 0,10, 0,50.</li>
    <li>Wiener kazancı <span class="inline-math">$H/(H^2+K)$</span>: <span class="inline-math">$0{,}5/(0{,}25+0{,}01)=1{,}923$</span>; <span class="inline-math">$0{,}1/(0{,}01+0{,}01)=5$</span>; <span class="inline-math">$0{,}02/(0{,}0004+0{,}01)=1{,}923$</span>.</li>
    <li>Wiener’in çıkış gürültüsü: 0,019, 0,05, 0,019. Yüksek frekansta kazancı 50’den 1,9’a düşürerek gürültüyü patlatmadan bulanıklığı büyük ölçüde geri kazandırır.</li>
  </ol>
</div>

<h3>Kalite ölçütleri: PSNR ve SSIM</h3>
<div class="fcard">
  <span class="flabel">PSNR VE MSE</span>
  <div class="fmath">$$\text{MSE}=\frac{1}{MN}\sum_{m,n}\left(f[m,n]-g[m,n]\right)^2,\qquad \text{PSNR}=10\log_{10}\!\left(\frac{(L-1)^2}{\text{MSE}}\right)\ \text{dB}$$</div>
  <p>PSNR piksel başına ortalama karesel hatayı logaritmik ölçeğe taşır; ancak yapısal bozulmalara karşı duyarsızdır. SSIM (yapısal benzerlik) parlaklık, kontrast ve yapı bileşenlerini yerel pencerelerde karşılaştırır ve insan algısıyla daha iyi örtüşür.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — MSE ve PSNR hesabı</h4>
  <ol>
    <li>8 bitlik iki görüntü arasındaki ortalama karesel hata <span class="inline-math">$\text{MSE}=4$</span> olsun (ortalama 2 gri seviye sapma).</li>
    <li><span class="inline-math">$(L-1)^2=255^2=65025$</span>.</li>
    <li><span class="inline-math">$\text{PSNR}=10\log_{10}(65025/4)=10\log_{10}(16256{,}25)\approx 42{,}1$</span> dB.</li>
    <li><span class="inline-math">$\text{MSE}=100$</span> için PSNR <span class="inline-math">$\approx 28{,}1$</span> dB olur. Tipik olarak 30 dB üzeri kabul edilebilir, 40 dB üzeri çok iyi kabul edilir; ancak ölçüt mutlaka aynı veri aralığında karşılaştırılmalıdır.</li>
  </ol>
</div>

<p><strong>Diğer yöntemler:</strong> Richardson–Lucy algoritması Poisson gürültüsü varsayımıyla yinelemeli olarak maksimum olabilirlik kestirimi yapar ve astronomi/mikroskopide popülerdir. Düzenlemeli en küçük kareler (constrained least squares) çözümün pürüzsüzlüğünü cezalandıran bir düzenleme terimi ekler. Kör dekonvolüsyon ise PSF bilinmediğinde PSF ve görüntüyü dönüşümlü olarak kestirmeye çalışır; kötü koşullanmış bir problem olduğu için güçlü önseller gerektirir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: hafif <span class="inline-math">$K$</span> seçip Wiener’i ters filtre gibi kullanmak veya PSNR’ı tek başına yeterli sanmak.</strong> <span class="inline-math">$K$</span> çok küçükse (ör. <span class="inline-math">$10^{-6}$</span>) filtre ters filtreye dönüşür ve gürültü patlar; çok büyükse görüntü bulanık kalır. Ayrıca Gaussian gürültü ekleyip PSNR’a bakarak seçim yapmak, yapısal bozulmaları (çizgi, halka, benek) gizleyebilir; görsel inceleme ve SSIM gibi ek ölçütlerle doğrulayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Floresan mikroskopisinde görüntüler foton gürültüsü (Poisson) ve bulanıklık içerir; Richardson–Lucy veya öğrenilmiş CARE/Noise2Void ağları standart hale gelmiştir. Bu modellerin çıktısını ölçüm için kullanacaksanız dekonvolüsyonun doğrusal olmadığını ve parlaklık oranlarını değiştirebileceğini unutmayın; nicel analiz öncesi kalibrasyon zorunludur.
</div>
`;
