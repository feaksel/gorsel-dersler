export default String.raw`
<h3>Laplace dönüşümü: diferansiyelden cebire</h3>
<p>Zaman alanında bir LTI sistemin girişi <span class="inline-math">$u(t)$</span>, çıkışı <span class="inline-math">$y(t)$</span> ise sabit katsayılı doğrusal diferansiyel denklem şu biçimdedir:</p>
<div class="fcard">
  <span class="flabel">Diferansiyel denklem → cebirsel denklem</span>
  <div class="fmath">$$\sum_{k=0}^{n} a_k \frac{d^k y}{dt^k}=\sum_{j=0}^{m} b_j \frac{d^j u}{dt^j}\;\xrightarrow{\;\mathcal{L}\;}\;\Big(\sum a_k s^k\Big)Y(s)=\Big(\sum b_j s^j\Big)U(s)+I(s)$$</div>
  <p><span class="inline-math">$I(s)$</span> başlangıç koşullarından gelen terimdir. Sıfır başlangıç koşulunda kaybolur ve <span class="inline-math">$G(s)=Y(s)/U(s)$</span> yalın hâlde kalır.</p>
</div>
<table>
  <thead><tr><th>Zaman fonksiyonu <span class="inline-math">$f(t)$</span></th><th>Laplace <span class="inline-math">$F(s)$</span></th><th>Not</th></tr></thead>
  <tbody>
    <tr><td><span class="inline-math">$\delta(t)$</span> birim dürtü</td><td><span class="inline-math">$1$</span></td><td>Dürtü yanıtı = <span class="inline-math">$g(t)$</span></td></tr>
    <tr><td><span class="inline-math">$1(t)$</span> birim basamak</td><td><span class="inline-math">$1/s$</span></td><td>Basamak yanıtı = <span class="inline-math">$G(s)/s$</span></td></tr>
    <tr><td><span class="inline-math">$e^{-at}$</span></td><td><span class="inline-math">$1/(s+a)$</span></td><td>Kutup <span class="inline-math">$s=-a$</span></td></tr>
    <tr><td><span class="inline-math">$\sin(\omega t)$</span></td><td><span class="inline-math">$\omega/(s^2+\omega^2)$</span></td><td>Sanal eksen kutupları <span class="inline-math">$\pm j\omega$</span></td></tr>
    <tr><td><span class="inline-math">$t$</span> rampa</td><td><span class="inline-math">$1/s^2$</span></td><td>Çift kutup orijinde</td></tr>
    <tr><td><span class="inline-math">$e^{-at}\cos(\omega t)$</span></td><td><span class="inline-math">$(s+a)/[(s+a)^2+\omega^2]$</span></td><td>Sönümlü salınım</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1 — Payda köklerinden zaman cevabı</h4>
  <ol>
    <li><span class="inline-math">$G(s)=\dfrac{1}{s^2+3s+2}=\dfrac{1}{(s+1)(s+2)}$</span>. Kutuplar <span class="inline-math">$s=-1$</span> ve <span class="inline-math">$s=-2$</span>; iki gerçek kutup, aşırı sönümlü.</li>
    <li>Basamak yanıtı: <span class="inline-math">$Y(s)=\dfrac{1}{s(s+1)(s+2)}=\dfrac{1/2}{s}-\dfrac{1}{s+1}+\dfrac{1/2}{s+2}$</span> (kısmi kesirler).</li>
    <li>Ters dönüşüm: <span class="inline-math">$y(t)=\tfrac12 - e^{-t} + \tfrac12 e^{-2t}$</span>, <span class="inline-math">$y(0)=0$</span>, <span class="inline-math">$y(\infty)=\tfrac12$</span> (statik kazanç <span class="inline-math">$1/2$</span>).</li>
    <li>Dürtü yanıtı: <span class="inline-math">$g(t)=e^{-t}-e^{-2t}$</span>; tepe değeri <span class="inline-math">$t=\ln 2$</span>’de <span class="inline-math">$0{,}25$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Blok diyagramı indirgeme</h4>
  <ol>
    <li>İleri yol <span class="inline-math">$G(s)=\dfrac{s+1}{s(s+2)}$</span>, geri besleme <span class="inline-math">$H(s)=1$</span> (birim negatif).</li>
    <li><span class="inline-math">$T(s)=\dfrac{G}{1+G}=\dfrac{s+1}{s(s+2)+(s+1)}=\dfrac{s+1}{s^2+3s+1}$</span>.</li>
    <li>Kapalı çevrim kutupları: <span class="inline-math">$s_{1,2}=\dfrac{-3\pm\sqrt{9-4}}{2}=\{-0{,}382,\;-2{,}618\}$</span>. Baskın kutup <span class="inline-math">$-0{,}382$</span>; yerleşme süresi kabaca <span class="inline-math">$4/0{,}382\approx10{,}5\ \mathrm{s}$</span>.</li>
    <li>Sıfır <span class="inline-math">$s=-1$</span> baskın kutba yakın olduğundan cevabı hızlandırır ve aşma yaratabilir; sıfırlar da zaman cevabını değiştirir, ama kararlılığı kutuplar belirler.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kutup–sıfır haritası okuma</h4>
  <ol>
    <li><span class="inline-math">$G(s)=\dfrac{s+3}{(s+1)(s^2+4s+13)}$</span>. İkinci çarpanın kökleri: <span class="inline-math">$s=-2\pm j3$</span>.</li>
    <li>Kutuplar: <span class="inline-math">$-1$</span>, <span class="inline-math">$-2\pm j3$</span>; sıfır: <span class="inline-math">$-3$</span>. Üç kutup, sol yarı düzlemde → açık çevrim kararlı.</li>
    <li>Karmaşık çiftin sönüm oranı <span class="inline-math">$\zeta = 2/\sqrt{2^2+3^2}=2/\sqrt{13}\approx0{,}555$</span>, doğal frekans <span class="inline-math">$\omega_n=\sqrt{13}\approx3{,}61\ \mathrm{rad/s}$</span>.</li>
    <li>Bu modun sönme zarfı <span class="inline-math">$e^{-2t}$</span>; zaman sabiti <span class="inline-math">$0{,}5\ \mathrm{s}$</span>. Yavaş mod ise <span class="inline-math">$e^{-t}$</span> (1 s) olduğundan baskın dinamik gerçek kutuptur.</li>
  </ol>
</div>

<h3>Blok diyagramı cebiri</h3>
<table>
  <thead><tr><th>Bağlantı</th><th>Eşdeğer transfer fonksiyonu</th></tr></thead>
  <tbody>
    <tr><td>Seri: <span class="inline-math">$G_1$</span> ardından <span class="inline-math">$G_2$</span></td><td><span class="inline-math">$G_1G_2$</span></td></tr>
    <tr><td>Paralel: <span class="inline-math">$G_1\pm G_2$</span></td><td><span class="inline-math">$G_1\pm G_2$</span></td></tr>
    <tr><td>Negatif geri besleme <span class="inline-math">$H$</span></td><td><span class="inline-math">$\dfrac{G}{1+GH}$</span></td></tr>
    <tr><td>Pozitif geri besleme</td><td><span class="inline-math">$\dfrac{G}{1-GH}$</span></td></tr>
    <tr><td>Toplama noktasını blok içinden geçirme</td><td>Blok <span class="inline-math">$1/G$</span> ile çarpılır (veya bölünür)</td></tr>
  </tbody>
</table>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Geri besleme kuralını yazarken pay ve paydayı karıştırmak (<span class="inline-math">$G/(1+GH)$</span> yerine <span class="inline-math">$GH/(1+GH)$</span> yazmak) veya pozitif geri beslemede paydadaki işareti unutmak. İkinci klasik hata, sıfırların kararlılığı belirlediğini sanmaktır: kararlılık yalnızca <em>kapalı çevrim kutuplarının</em> (karakteristik denklemin köklerinin) konumuna bağlıdır. Pay paydadan büyük dereceli bir “transfer fonksiyonu” fiziksel olarak nedensel değildir; gerçek sistemlerde genelde payda derecesi ≥ pay derecesidir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Transfer fonksiyonu doğrusal ve zamanla değişmeyen (LTI) davranışı temsil eder. Gerçek tesis; doyum, ölü zaman, ölçüm gürültüsü ve parametre değişimi içerir. Modeli kurarken hangi etkileri bilerek dışarıda bıraktığınızı yazın; ilerideki saha testinde bu varsayımların hangisinin bozulduğunu ararsınız. Belirsiz parametreler için tek bir <span class="inline-math">$G(s)$</span> yerine bir aile (<span class="inline-math">$G_1, G_2$</span>) düşünmek, sağlam tasarımın ilk adımıdır.
</div>
`;
