export default String.raw`
<h3>Frekans ve zaman: aynı madalyonun iki yüzü</h3>
<p>Frekans, bir saniyede kaç çevrimin tamamlandığını; zaman ise bu çevrimlerin ne kadar sürdüğünü anlatır. Modern laboratuvarda frekansı 10⁻¹² bağıl belirsizlikle ölçebilen atomik referanslar varken, bir osilatörün kısa vadeli kararlılığını ölçmek ayrı bir uzmanlık alanıdır. Sayaçlar, Allan varyansı ve faz kilitli döngüler bu alanın temel araçlarıdır.</p>

<div class="fcard">
  <span class="flabel">SAYAÇ BELİRSİZLİĞİ</span>
  <div class="fmath">$$\frac{\Delta f}{f} = \pm\frac{1}{f \cdot T_{\text{kapı}}}$$</div>
  <p>±1 sayım belirsizliği, kapı süresi $T$ boyunca sayılan kenar sayısının tam olmayabileceğini yansıtır. 10 MHz için 1 s kapıda $\Delta f/f = 1/(10^7 \times 1) = 10^{-7} = 0{,}1\ \text{ppm}$. Kapı 10 ms’ye inerse hata 10 ppm’e çıkar. Kapı süresini uzatmak veya karşılıklı sayım kullanmak çözünürlüğü artırır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Kapı süresi ve sayaç hatası</h4>
  <ol>
    <li>10,000000 MHz sinyal, 1 s kapı ile sayılıyor. Sayım $10^7 \pm 1$ olabilir.</li>
    <li>Bağıl hata $1/10^7 = 10^{-7}$. Frekans hatası $10\ \text{MHz} \times 10^{-7} = 1\ \text{Hz}$.</li>
    <li>Kapı 10 ms olursa sayım $10^5 \pm 1$; bağıl hata $10^{-5}$, frekans hatası 100 Hz olur.</li>
    <li>Karşılıklı sayıcı 100 MHz referansla 10 MHz sinyalin bir periyodunu (100 ns) 10 referans kenarı olarak ölçer; çözünürlük 10 ns mertebesine iner.</li>
  </ol>
</div>

<h3>Kararlılık, doğruluk ve Allan varyansı</h3>
<p>Bir saatin <strong>doğruluğu</strong> ortalama frekansının nominal değere yakınlığıdır; <strong>kararlılığı</strong> ise frekansın zaman içinde ne kadar az dalgalandığıdır. Standart sapma, frekans kayması yavaşça değiştiğinde (1/f gürültüsü, sıcaklık, yaşlanma) yanıltıcı olur. Allan varyansı, ardışık ortalama süresi $\tau$ olan frekans ortalamalarının farkını kullanarak kararlılığı ölçer.</p>

<div class="fcard">
  <span class="flabel">ALLAN SAPMASI</span>
  <div class="fmath">$$\sigma_y(\tau) = \sqrt{\frac{1}{2(N-1)}\sum_{k=1}^{N-1}\left(\bar{y}_{k+1} - \bar{y}_k\right)^2}$$</div>
  <p>Burada $\bar{y}_k$, $k$’nci $\tau$ aralığındaki bağıl frekans ortalamasıdır. Beyaz frekans modülasyonu gürültüsünde $\sigma_y(\tau) \propto \tau^{-1/2}$ (log-log eğim −1/2); flicker FM’de sabit; rastgele yürüyüşte $\tau^{+1/2}$ artar. 1 s’de $10^{-11}$ olan bir OCXO, 100 s’de yaklaşık $10^{-12}$ değerine iner.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Allan sapmasından güven aralığı</h4>
  <ol>
    <li>OCXO’nun 1 s’deki Allan sapması $1{,}0\times10^{-11}$. 10 MHz çıkışta bu, 1 s içinde $10^7 \times 10^{-11} = 100\ \mu\text{Hz}$ frekans belirsizliği demektir.</li>
    <li>100 s ortalamada beyaz FM davranışıyla $\sigma_y \approx 10^{-11}/\sqrt{100} = 10^{-12}$.</li>
    <li>Bir gün boyunca biriken faz hatası kaba tahminle $\Delta t = \sigma_y \times t$: $10^{-11} \times 86400\ \text{s} \approx 0{,}86\ \mu\text{s}$ (kısa vadeli beyaz gürültü için üst sınır).</li>
    <li>GPS disiplinli osilatör uzun vadede uydu zamanına kilitlenerek bu birikimi düzeltir; kısa vadede yerel OCXO’nun düşük jitter’ını korur.</li>
  </ol>
</div>

<h3>PLL ve frekans sentezi</h3>
<p>Faz kilitli döngü (PLL); faz dedektörü, döngü süzgeci, gerilim kontrollü osilatör (VCO) ve geri besleme bölücüsünden oluşur. Faz dedektörü referans ile bölünmüş çıkış arasındaki faz hatasını ölçer; döngü süzgeci bu hatayı VCO kontrol gerilimine çevirir. Kilitli durumda çıkış frekansı referansın $N$ katıdır.</p>

<div class="fcard">
  <span class="flabel">PLL FREKANS VE FAZ GÜRÜLTÜSÜ</span>
  <div class="fmath">$$f_{\text{out}} = N f_{\text{ref}}, \qquad \mathcal{L}_{\text{çıkış, bant içi}} = \mathcal{L}_{\text{ref}} + 20\log_{10} N$$</div>
  <p>10 MHz referans ve $N = 2400$ için $f_{\text{out}} = 24\ \text{GHz}$. Faz gürültüsü çarpanı $20\log_{10}(2400) = 67{,}6\ \text{dB}$’dir. Döngü bant genişliği içinde referans gürültüsü baskındır; dışında VCO’nun kendi gürültüsü görülür. 100 kHz döngü bant genişliği bu geçişi belirler.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: PLL bölücü oranı ve çıkış frekansı</h4>
  <ol>
    <li>Referans 10,000 MHz; istenen çıkış 24,000 GHz.</li>
    <li>Bölücü oranı $N = 24000/10 = 2400$.</li>
    <li>Faz dedektörü frekansı $f_{\text{pd}} = f_{\text{ref}} = 10\ \text{MHz}$; VCO çıkışı 2400’e bölünerek geri beslenir.</li>
    <li>Referansın 10 kHz ofsetteki faz gürültüsü $-150\ \text{dBc/Hz}$ ise bant içinde çıkış gürültüsü $-150 + 67{,}6 = -82{,}4\ \text{dBc/Hz}$ olur. Bu yüzden düşük gürültülü referans ve uygun döngü filtresi seçimi kritiktir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Frekans sayacının “hatasız” olduğunu düşünmek. Sayaç kendi zaman tabanının belirsizliğini de ölçüme ekler; kalibre edilmemiş bir TCXO referansla ölçülen frekans, cihazın doğruluğundan daha iyi olamaz. Ayrıca yüksek giriş gürültüsü veya yetersiz tetikleme seviyesi sahte kenar sayımına yol açarak büyük hatalar üretir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir baz istasyonu testinde 10 MHz referans dağıtım kablosunun uzunluğu yanlışlıkla iki katına çıkarıldığında kısa vadeli faz gürültüsü değişmedi ama günlük drift arttı. Allan sapması ölçümü, sorunun referans kablosundaki sıcaklık kaynaklı gecikme değişimi olduğunu gösterdi. Kabloyu sıcaklık kontrollü ortamda tutmak ve sistem düzeyinde Allan ölçümü yapmak sorunu kalıcı olarak çözdü.
</div>

<div class="key-grid">
  <div><strong>Kapı süresi</strong><span>Δf/f = 1/(f·T); 10 MHz · 1 s → 0,1 ppm.</span></div>
  <div><strong>Allan</strong><span>OCXO 1 s → 1e−11; white FM eğimi −1/2; 100 s → 1e−12.</span></div>
  <div><strong>PLL</strong><span>f_out = N·f_ref; 2400 × 10 MHz = 24 GHz.</span></div>
  <div><strong>Faz gürültüsü</strong><span>20·log10(2400) ≈ 67,6 dB bant içi kötüleşme.</span></div>
</div>
`;
