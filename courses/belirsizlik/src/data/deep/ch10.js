export default String.raw`
<h3>Analitik 3σ ne zaman yetersiz kalır?</h3>
<p>Kapalı form RSS ve <span class="inline-math">$\chi^2_2$</span> elipsi, sistemin doğrusal ve hataların Gauss olduğu bölgede olağanüstü hızlıdır. Ancak şu beş durumda analitik model sapmaya başlar: (1) <strong>doğrusal olmayan geometri</strong> (geniş açılı polar dönüşüm, radyo ufku kesilmesi), (2) <strong>Gauss dışı dağılımlar</strong> (düzgün dağılımlı rastgele manevra zamanı, çarpık rüzgâr/glint kuyrukları), (3) <strong>kesintili veri bağı</strong> (paket kaybı), (4) <strong>dairesel olmayan pencereler</strong> (dikdörtgen FOV, tarama desenleri) ve (5) <strong>duruma bağlı karar mantıkları</strong> (iz kopması / yeniden yakalama).</p>

<h3>Monte Carlo benzetimi ve binom güven aralığı</h3>
<p>Monte Carlo yöntemi, <span class="inline-math">$N$</span> bağımsız sanal koşumda tüm belirsiz girişleri kendi dağılımlarından örnekleyip tam sistem modelini çalıştırır. <span class="inline-math">$k$</span> başarılı koşum gözlendiğinde deneysel başarı tahmini <span class="inline-math">$\hat{p} = k/N$</span> olur. Küçük veya yüksek olasılıklı (<span class="inline-math">$\hat{p} \to 1$</span>) kuyruklarda kaba Wald aralığı (<span class="inline-math">$\hat{p}\pm z\sqrt{\hat{p}(1-\hat{p})/N}$</span>) çöker (ör. <span class="inline-math">$\hat{p}=1$</span> iken sıfır genişlik verir!); bunun yerine <strong>Wilson skor güven aralığı</strong> kullanılır:</p>

<div class="fcard">
  <span class="flabel">WİLSON %95 GÜVEN ARALIĞI (<span class="inline-math">$z = 1{,}96$</span>)</span>
  <div class="fmath">$$p_{\text{alt,üst}} = \frac{\hat{p} + \frac{z^2}{2N} \pm z\sqrt{\frac{\hat{p}(1-\hat{p})}{N} + \frac{z^2}{4N^2}}}{1 + \frac{z^2}{N}}$$</div>
  <p>Ayrıca <span class="inline-math">$N$</span> denemede <strong>hiç hata gözlenmediğinde</strong> (<span class="inline-math">$k = N$</span>), gerçek başarısızlık olasılığı <span class="inline-math">$q = 1-p$</span> için <strong>3 Kuralı (Rule of Three)</strong> geçerlidir: %95 güvenle <span class="inline-math">$q \le 3/N$</span>. Örneğin 20’de 20 başarı yalnızca <span class="inline-math">$q \le 15\%$</span> (<span class="inline-math">$p \ge 85\%$</span>) garantisi verir!</p>
</div>

<h3>Doğrulama ve Geçerleme (V&V): Analitik + Sayısal Çakıştırma</h3>
<p>Mühendislik kalitesi, analitik 3σ elipsi ile Monte Carlo nokta bulutunun üst üste bindirilmesiyle doğrulanır. Örneklem standart hatası <span class="inline-math">$\mathrm{SE} = \sqrt{p(1-p)/N}$</span> olduğundan, <span class="inline-math">$p = 0{,}99$</span> düzeyini <span class="inline-math">$\pm 0{,}003$</span> hassasiyetle ölçmek için gereken koşum sayısı:</p>
<div class="fcard">
  <span class="flabel">GEREKLİ MONTE CARLO KOŞUM SAYISI</span>
  <div class="fmath">$$N \ge \frac{z^2\,p(1-p)}{E^2}$$</div>
  <p><span class="inline-math">$p=0{,}99$</span>, <span class="inline-math">$z=1{,}96$</span> ve <span class="inline-math">$E=0{,}003$</span> (%0,3 hata payı) için <span class="inline-math">$N \ge 4226$</span> koşum gerekir. Örneklem hatasını yarıya indirmek her zaman koşum sayısını <strong>4 katına</strong> çıkarır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 20/20 başarının yanılsaması (Wilson güven aralığı)</h4>
  <ol>
    <li><span class="inline-math">$N = 20$</span> koşumda <span class="inline-math">$k = 20$</span> (<span class="inline-math">$\hat{p} = 1{,}00$</span>), %95 güven için <span class="inline-math">$z = 1{,}96$</span> (<span class="inline-math">$z^2 = 3{,}8416$</span>).</li>
    <li>Wilson alt sınırı: <span class="inline-math">$p_{\text{alt}} = \frac{1 + 3{,}8416/40 - 1{,}96\sqrt{3{,}8416/1600}}{1 + 3{,}8416/20} = \frac{1{,}0960 - 0{,}0960}{1{,}1921} = \frac{1}{1{,}1921} \approx 0{,}8389$</span> (%83,9!).</li>
    <li>%99 başarıyı %95 güvenle kanıtlamak için sıfır hata durumunda en az <span class="inline-math">$N \ge \ln(0{,}05)/\ln(0{,}99) \approx 299$</span> ardışık hatasız koşum gerekir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: N = 4000 koşumda %98,9 kilitlenme oranının güven aralığı</h4>
  <ol>
    <li><span class="inline-math">$N = 4000$</span> koşumda <span class="inline-math">$k = 3956$</span> başarı → <span class="inline-math">$\hat{p} = 0{,}9890$</span>.</li>
    <li>Standart hata: <span class="inline-math">$\sqrt{0{,}989\times 0{,}011 / 4000} \approx 0{,}00165$</span> (%0,165).</li>
    <li>Wilson %95 güven aralığı: <span class="inline-math">$[\%98{,}53,\ \%99{,}18]$</span> — teorik 2B 3σ değeri olan <span class="inline-math">$\%98{,}89$</span> tam aralığın ortasındadır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Kuantiller ve kuyruk riski (Gauss vs. Ağır Kuyruk)</h4>
  <ol>
    <li>Analitik Gauss modelde 1B <span class="inline-math">$\sigma = 50\ \text{m}$</span> için %99,73 eşiği <span class="inline-math">$150\ \text{m}$</span>’dir.</li>
    <li>Ancak koşumların %5’inde sensör 3 saniyelik veri kesintisi yaşayıp <span class="inline-math">$\sigma = 140\ \text{m}$</span>’ye çıkıyorsa karışım dağılımı oluşur.</li>
    <li>Karışımın toplam standart sapması yalnızca <span class="inline-math">$\sqrt{0{,}95\cdot 50^2 + 0{,}05\cdot 140^2} = 57{,}9\ \text{m}$</span> görünür (<span class="inline-math">$3\sigma \approx 174\ \text{m}$</span>), ama gerçek %99,73 kuyruk eşiği Monte Carlo’da <strong>275 m</strong> çıkar! Kuyruk riskini yalnızca sayısal benzetim yakalar.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Sözde-rastgele sayı üretecinin tohumunu (<em>seed</em>) sabit tutmadan her değişiklikte farklı rastgele serilerle iki tasarımı kıyaslamak, küçük farkları Monte Carlo gürültüsünde boğar. İki tasarımı kıyaslarken <strong>Ortak Rastgele Sayılar (CRN)</strong> tekniğiyle aynı tohumu kullanın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Gerçek mühendislik doğrulama raporlarında yalnızca “10.000 koşumda %99,2 başarı” yazmak yetmez; başarısız olan 80 koşumun ortak nedenlerini (ör. hangi tarama açısı, hangi manevra yönü) kümelemek tasarım zayıflığını açığa çıkarır (<em>Rubinstein & Kroese, Simulation and the Monte Carlo Method</em>).
</div>
`;
