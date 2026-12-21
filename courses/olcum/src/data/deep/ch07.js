export default String.raw`
<h3>Dijital sinyal aslında analog bir dalgadır</h3>
<p>“1” ve “0” kavramsal olarak keskin olsa da osiloskop ekranında gördüğünüz şey sonlu yükselme süresi olan bir analog gerilimdir. Yüksek hızlı dijital ölçümde amaç, bu dalganın alıcı tarafından doğru karar verilecek kadar temiz kalıp kalmadığını anlamaktır. Göz diyagramı, jitter, kenar süresi, crosstalk ve prob yüklemesi bu sorunun cevabını veren araçlardır.</p>

<div class="fcard">
  <span class="flabel">BİRİM ARALIĞI VE KENAR SÜRESİ</span>
  <div class="fmath">$$\text{UI} = \frac{1}{R}, \qquad \text{BW} \approx \frac{0{,}35}{t_r}, \qquad t_{r,\text{toplam}} = \sqrt{t_{r,\text{skop}}^2 + t_{r,\text{prob}}^2}$$</div>
  <p>1 Gbit/s NRZ akış için UI = 1 ns. 100 ps yükselme süreli kenarın bant genişliği $0{,}35/100\ \text{ps} = 3{,}5\ \text{GHz}$’tir. Osiloskop bu kadar hızlı değilse kenarı yuvarlak ölçer.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Prob yüklemesi ve kenar süresi</h4>
  <ol>
    <li>50 Ω kaynak direnciyle kullanılan 10 pF probun zaman sabiti $\tau = R C = 50 \times 10\times10^{-12} = 500\ \text{ps}$.</li>
    <li>%10–90 yükselme süresi ≈ $2{,}2\tau = 1{,}10\ \text{ns}$.</li>
    <li>100 ps’lik gerçek kenar, prob nedeniyle neredeyse 1,1 ns görünür; neredeyse 11 kat yavaşlama.</li>
    <li>1 pF aktif prob kullanılsaydı $\tau = 50\ \text{ps}$, $t_r \approx 110\ \text{ps}$ olurdu; iki kat daha az bozulma. Ayrıca 10 pF probun 50 MHz’te reaktansı $1/(2\pi \cdot 50\times10^6 \cdot 10\times10^{-12}) = 318\ \Omega$’dur.</li>
  </ol>
</div>

<h3>Göz diyagramı, maske ve Q faktörü</h3>
<p>Uzun bir bit dizisi birim aralığı penceresine üst üste bindirildiğinde göz diyagramı oluşur. Dikey açıklık gürültü payını, yatay açıklık zamanlama payını gösterir. Maske testi gözün belirli bir yasak bölgeye girip girmediğini denetler. Q faktörü, iki mantık seviyesinin ortalamaları arasındaki farkı standart sapmalarının toplamına böler ve hata olasılığı hakkında hızlı bir kestirim verir.</p>

<div class="fcard">
  <span class="flabel">GÖZ AÇIKLIĞI VE Q FAKTÖRÜ</span>
  <div class="fmath">$$Q = \frac{\mu_1 - \mu_0}{\sigma_1 + \sigma_0}, \qquad \text{BER} \approx \frac{1}{2}\operatorname{erfc}\!\left(\frac{Q}{\sqrt{2}}\right)$$</div>
  <p>Seviye farkı 800 mV ve her iki seviyenin standart sapması 40 mV ise $Q = 800/(40+40) = 10$ olur; bu, çok düşük bir hata olasılığına karşılık gelir. Pratikte Q ölçümü gürültü ve jitter’ın gözü nasıl kapadığını hızlıca özetler.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Jitter bütçesi ve bathtub</h4>
  <ol>
    <li>1 Gbit/s bağlantıda UI = 1000 ps. Rastgele jitter RMS değeri $\sigma_{\text{RJ}} = 20\ \text{ps}$.</li>
    <li>BER $= 10^{-12}$ için Gauss kuyruğunda yaklaşık 7σ gerekir: $7 \times 20 = 140\ \text{ps}$ tek yönlü.</li>
    <li>Toplam zamanlama payı $T_J \approx 2 \times 140 = 280\ \text{ps}$; bu, 1000 ps UI’nın %28’idir.</li>
    <li>Belirlenimli jitter 30 ps eklenirse toplam bütçe 310 ps’e çıkar; kalan göz açıklığı 690 ps’ye iner. Bathtub eğrisi farklı BER seviyelerinde bu açıklığı gösterir.</li>
  </ol>
</div>

<h3>Crosstalk ve sonlandırma</h3>
<p>Yan yana koşan iki iletken arasında kapasitif ve endüktif kuplaj vardır. Saldırgan hattaki hızlı gerilim ve akım değişimleri kurban hatta kısa süreli sivri tepeler (glitch) bindirir. Yansımaları önlemek için hat sonu 50 Ω ile sonlandırılır; kaynak ucu sonlandırmasında sürücü çıkış direncine seri direnç eklenerek toplam 50 Ω’a tamamlanır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Crosstalk ve seri sonlandırma</h4>
  <ol>
    <li>3,3 V’luk bir basamak, %7,6 kuplaj katsayısıyla komşu hatta $3{,}3 \times 0{,}076 = 0{,}251\ \text{V} \approx 250\ \text{mV}$ tepe üretir.</li>
    <li>Sürücünün çıkış direnci 10 Ω ve hat empedansı 50 Ω ise seri sonlandırma direnci $R_s = 50 - 10 = 40\ \Omega$ olur.</li>
    <li>Toplam kaynak empedansı 10 + 40 = 50 Ω olduğundan $\Gamma = (50-50)/(50+50) = 0$; ilk dalga yükte yansımaz.</li>
    <li>Seri sonlandırma yalnızca noktadan noktaya hatlarda etkilidir; çoklu yük veya çok noktalı veri yollarında paralel sonlandırma tercih edilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Yüksek hızlı dijital sinyalleri 10x probla ama uzun toprak kablosuyla ölçüp görülen zil sesini devrenin kendi sorunu sanmak. Probun kapasitesi ve toprak döngüsü endüktansı sahte ring ve yavaşlama üretir. Ayrıca “1 GHz bant genişliği 1 Gbit/s için yeter” varsayımı yanıltıcıdır; 100 ps kenar için sinyalin kendisi 3,5 GHz bant genişliği ister.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir SerDes hattında göz diyagramı jitter nedeniyle kapanıyordu. Yapılan incelemede osiloskobun kendi zaman tabanı jitter’ının 8 ps rms olduğu, ölçülen 18 ps’nin yarısına yakınını cihazın eklediği görüldü. Daha düşük jitter’lı bir ölçüm kurulumuyla tekrarlanan ölçümde göz açıklığı belirgin biçimde büyüdü. Ölçüm sisteminin katkısını bilmeden DUT’u suçlamak yanlış olur.
</div>

<div class="key-grid">
  <div><strong>UI</strong><span>1/R; 1 Gbit/s → 1 ns.</span></div>
  <div><strong>Göz</strong><span>Yükseklik gürültü payı, genişlik zamanlama payı; Q = fark / σ toplamı.</span></div>
  <div><strong>Jitter</strong><span>RJ 20 ps → BER 1e−12 için ~±140 ps (2×7σ).</span></div>
  <div><strong>Prob</strong><span>10 pF × 50 Ω → τ 500 ps, tr 1,1 ns; aktif prob şart.</span></div>
</div>
`;
