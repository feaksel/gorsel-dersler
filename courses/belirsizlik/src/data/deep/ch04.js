export default String.raw`
<h3>Bağımsız hatalarda RSS: Pisagor geometrisi</h3>
<p>İki rastgele hata değişkeni <span class="inline-math">$X_1$</span> ve <span class="inline-math">$X_2$</span> sıfır ortalamalı ve istatistiksel olarak bağımsız (<span class="inline-math">$\mathrm{Cov}(X_1,X_2)=0$</span>) ise, toplamlarının varyansı bireysel varyansların toplamına eşittir. Bu nedenle standart sapmalar düz değil <strong>karelerinin toplamının karekökü (RSS — Root Sum of Squares)</strong> biçiminde birleşir:</p>

<div class="fcard">
  <span class="flabel">BAĞIMSIZ HATALARDA RSS KURALI</span>
  <div class="fmath">$$\sigma_{\text{top}} = \sqrt{\sigma_1^2 + \sigma_2^2 + \cdots + \sigma_n^2}$$</div>
  <p>Her hata bileşeni birbirine dik eksenlerdeki vektörler gibi davranır. Üç eşit bağımsız hata (<span class="inline-math">$\sigma$</span>) birleştiğinde toplam <span class="inline-math">$3\sigma$</span> değil <span class="inline-math">$\sqrt{3}\,\sigma \approx 1{,}732\sigma$</span> olur.</p>
</div>

<h3>Baskın hata kuralı ve varyans payı</h3>
<p>Bir bileşenin toplam belirsizliğe gerçek katkısı standart sapma oranı (<span class="inline-math">$\sigma_i/\sigma_{\text{top}}$</span>) ile değil, <strong>varyans payı</strong> ile ölçülür:</p>
<div class="fcard">
  <span class="flabel">VARYANS KATKI PAYI VE DUYARLILIK</span>
  <div class="fmath">$$w_i = \frac{\sigma_i^2}{\sigma_{\text{top}}^2}, \qquad \sum_{i=1}^{n} w_i = 1, \qquad \frac{\partial \sigma_{\text{top}}}{\partial \sigma_i} = \frac{\sigma_i}{\sigma_{\text{top}}}$$</div>
  <p>Eğer <span class="inline-math">$\sigma_2 \le 0{,}2\,\sigma_1$</span> ise ikinci hatanın toplam varyanstaki payı <span class="inline-math">$\%4$</span>’ün, toplam <span class="inline-math">$\sigma$</span>’ya etkisi ise <span class="inline-math">$\%2$</span>’nin altındadır! Optimizasyon bütçesi her zaman en büyük <span class="inline-math">$w_i$</span> terimine harcanmalıdır.</p>
</div>

<h3>Korelasyon (ρ) ve Ortak Hata İptali (Common-Mode Cancellation)</h3>
<p>İki hata kaynağı arasında <span class="inline-math">$\rho \in [-1, +1]$</span> doğrusal korelasyon katsayısı varsa, toplam (<span class="inline-math">$X_1 + X_2$</span>) ve fark (<span class="inline-math">$X_1 - X_2$</span>) işlemlerinin varyansı:</p>
<div class="fcard">
  <span class="flabel">GENEL VARYANS YASASI (TOPLAM VE FARK)</span>
  <div class="fmath">$$\sigma_{X_1 \pm X_2}^2 = \sigma_1^2 + \sigma_2^2 \pm 2\rho\sigma_1\sigma_2$$</div>
  <p><strong>Toplamada (+)</strong> pozitif korelasyon (<span class="inline-math">$\rho > 0$</span>) toplam hatayı büyütür (<span class="inline-math">$\rho=+1 \Rightarrow \sigma_1+\sigma_2$</span> en kötü durum). <strong>Çıkarmada (−)</strong> ise pozitif korelasyon ortak hatayı iptal eder! Özellikle <span class="inline-math">$\sigma_1 = \sigma_2 = \sigma$</span> iken fark hatası <span class="inline-math">$\sigma_{\text{fark}} = \sigma\sqrt{2(1-\rho)}$</span> olur; <span class="inline-math">$\rho \to 1$</span> oldukça ortak sapma neredeyse sıfırlanır.</p>
</div>

<p>Bu ilke gerçek sistemlerde çok değerlidir: diferansiyel GNSS (DGPS/RTK) uydu saat ve iyonosfer hatalarını iptal eder; aynı gözetleme radarıyla hem hedefi hem öz-platformu izlemek ise radarın açısal montaj/atmosfer sapmasını göreli konum hesabından büyük ölçüde siler.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: 30 m ve 25 m bağımsız hatalar — Düz toplam vs. RSS</h4>
  <ol>
    <li>Düz (kötümser) toplam: <span class="inline-math">$30 + 25 = 55{,}0\ \text{m}$</span> (yalnızca <span class="inline-math">$\rho = +1$</span> ise geçerli).</li>
    <li>Bağımsız RSS toplamı: <span class="inline-math">$\sqrt{30^2 + 25^2} = \sqrt{900 + 625} = \sqrt{1525} \approx 39{,}05\ \text{m}$</span>.</li>
    <li>Varyans payları: birinci kaynak <span class="inline-math">$900/1525 = \%59{,}0$</span>, ikinci kaynak <span class="inline-math">$625/1525 = \%41{,}0$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Baskın hata (100 m) + küçük hata (15 m)</h4>
  <ol>
    <li>Başlangıç toplamı: <span class="inline-math">$\sigma_{\text{top}} = \sqrt{100^2 + 15^2} = \sqrt{10225} \approx 101{,}12\ \text{m}$</span>.</li>
    <li>Varyans payları: <span class="inline-math">$w_1 = 97{,}8\%$</span>, <span class="inline-math">$w_2 = 2{,}2\%$</span>.</li>
    <li><em>Senaryo A:</em> Küçük hatayı tamamen sıfırlarsanız (<span class="inline-math">$15 \to 0\ \text{m}$</span>) toplam yalnızca <span class="inline-math">$1{,}12\ \text{m}$</span> azalır (<span class="inline-math">$100\ \text{m}$</span>).</li>
    <li><em>Senaryo B:</em> Baskın hatayı yalnızca <span class="inline-math">$\%30$</span> azaltırsanız (<span class="inline-math">$100 \to 70\ \text{m}$</span>) toplam <span class="inline-math">$\sqrt{70^2+15^2} = 71{,}59\ \text{m}$</span>’ye iner — <strong>26 kat daha yüksek verim!</strong></li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Aynı sensörle hedef ve öz-platform farkında ortak hata iptali</h4>
  <ol>
    <li>Radar hem hedefi (<span class="inline-math">$\sigma_H = 50\ \text{m}$</span>) hem kendi platformunu (<span class="inline-math">$\sigma_P = 50\ \text{m}$</span>) ölçüyor. Ortak anten hizalama ve atmosfer kırılması nedeniyle iki ölçüm arası korelasyon <span class="inline-math">$\rho = +0{,}80$</span>.</li>
    <li>Bağımsız sanılsaydı göreli konum hatası: <span class="inline-math">$\sqrt{50^2 + 50^2} = 70{,}71\ \text{m}$</span>.</li>
    <li>Gerçek korelasyonlu fark hatası: <span class="inline-math">$\sigma_{\text{göreli}} = \sqrt{50^2 + 50^2 - 2(0{,}80)(50)(50)} = \sqrt{1000} \approx 31{,}62\ \text{m}$</span>!</li>
    <li>Ortak hata iptali göreli belirsizliği yarıdan fazla (<span class="inline-math">$\%55{,}3$</span>) küçülttü.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Sistematik sapmaları (bias) rastgele sigmalarla körü körüne RSS yapıp “nasıl olsa karekökü küçülür” demek tehlikelidir. Eğer iki bias aynı işaretle biliniyorsa cebirsel toplanır (<span class="inline-math">$b_1 + b_2$</span>); yalnızca yönü bilinmeyen, rastgele üretimden gelen kalibrasyon artıkları sıfır ortalamalı birer <span class="inline-math">$\sigma$</span> bileşeni olarak RSS’e girebilir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Çoklu sensör füzyonunda aynı temel saate, aynı barometreye veya aynı referans haritasına dayanan iki veriyi “bağımsız” diye birleştirmek, filtrenin kendi kovaryansını gerçekte olduğundan çok küçük sanmasına (<em>overconfidence / filter inconsistency</em>) yol açar. Referans: <em>Bar-Shalom, Estimation with Applications to Tracking and Navigation</em>.
</div>
`;
