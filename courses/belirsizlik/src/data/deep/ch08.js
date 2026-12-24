export default String.raw`
<h3>Sayısal türev felaketi: gürültülü konumdan hız bulmak</h3>
<p>Ardışık iki bağımsız konum ölçümünün (<span class="inline-math">$z_1, z_2$</span>, her birinin standart sapması <span class="inline-math">$\sigma_p$</span>) farkını zaman aralığı <span class="inline-math">$\Delta t$</span>’ye bölerek hız kestirmeye çalışırsanız ölçüm gürültüsü şiddetle büyütülür:</p>

<div class="fcard">
  <span class="flabel">HAM İKİ-NOKTA HIZ KESTİRİMİ BELİRSİZLİĞİ</span>
  <div class="fmath">$$\hat{v} = \frac{z_2 - z_1}{\Delta t} \;\Longrightarrow\; \sigma_{\hat{v}} = \frac{\sqrt{\sigma_p^2 + \sigma_p^2}}{\Delta t} = \frac{\sqrt{2}\,\sigma_p}{\Delta t}$$</div>
  <p>Zaman aralığı <span class="inline-math">$\Delta t$</span> küçüldükçe hız hatası <span class="inline-math">$1/\Delta t$</span> ile patlar! Bu nedenle ham konum farkı hiçbir zaman doğrudan hız çıktısı olarak verilmez; zaman içinde biriktirilen gözlemler bir <strong>iz filtresi</strong> (α-β veya Kalman filtresi) ile işlenir.</p>
</div>

<h3>Geçici evre (yakınsama) ve Kararlı Hâl (Steady-State)</h3>
<p>Bir iz başlatıldığında (<em>track initiation</em>) filtrenin başlangıç kovaryansı <span class="inline-math">$P_0$</span> çok büyüktür. İlk 3–8 taramada konum ve hız hataları hızla azalır (<strong>geçici/yakınsama evresi</strong>) ve ardından filtre bir denge kovaryansına (<span class="inline-math">$P_\infty$</span>) oturur (<strong>kararlı hâl / steady-state</strong>). Kararlı hâlde her döngüde tahminin şişirdiği kovaryans, güncellemenin daralttığı miktara tam eşittir.</p>

<div class="fcard">
  <span class="flabel">KALMAN FİLTRESİ KOVARYANS DÖNGÜSÜ</span>
  <div class="fmath">$$P_{k|k-1} = F P_{k-1|k-1} F^\top + Q \quad (\text{Tahmin: Şişer}), \qquad P_{k|k} = (I - K_k H) P_{k|k-1} \quad (\text{Güncelleme: Daralır})$$</div>
  <p>Kalman kazancı <span class="inline-math">$K_k = P_{k|k-1} H^\top (H P_{k|k-1} H^\top + R)^{-1}$</span>, tahmin belirsizliği ile ölçüm belirsizliği <span class="inline-math">$R$</span> arasında optimal ağırlıklandırmayı otomatik yapar. Sabit hedeflerde <span class="inline-math">$Q=0$</span> iken <span class="inline-math">$N$</span> ölçüm sonrası <span class="inline-math">$\sigma_N = \sigma_p/\sqrt{N}$</span> elde edilir.</p>
</div>

<h3>α–β filtresi ve Q/R manevra ikilemi</h3>
<p>Sabit güncelleme periyodu <span class="inline-math">$T$</span>’de çalışan doğrusal bir <strong>α–β iz filtresinde</strong> kararlı hâl konum ve hız varyans azaltma oranları (<em>Variance Reduction Ratio — VRR</em>) kapalı formda bilinir:</p>
<div class="fcard">
  <span class="flabel">α–β FİLTRESİ KARARLI HÂL VARYANS AZALTMA VE MANEVRA GECİKMESİ</span>
  <div class="fmath">$$\frac{\sigma_{\hat{x}}^2}{\sigma_p^2} = \frac{2\alpha^2 + \beta(2 - 3\alpha)}{\alpha(4 - 2\alpha - \beta)}, \qquad e_{\text{lag,sabit ivme}} = \frac{a\,T^2}{\beta}$$</div>
  <p>Küçük <span class="inline-math">$\alpha, \beta$</span> (küçük <span class="inline-math">$Q/R$</span>) düz giden hedefte büyük gürültü bastırma sağlar; ancak hedef <span class="inline-math">$a$</span> ivmesiyle manevra yaptığında kararlı hâl gecikmesi <span class="inline-math">$a T^2 / \beta$</span> büyür! Manevra eden hedefler için <strong>IMM (Interacting Multiple Model)</strong> filtreleri düz uçuş ve manevra modellerini paralel çalıştırır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: İki gürültülü konumdan hız hesabı vs. 10 taramalı filtre</h4>
  <ol>
    <li>Radar konum hatası <span class="inline-math">$\sigma_p = 30\ \text{m}$</span>, tarama aralığı <span class="inline-math">$\Delta t = 0{,}5\ \text{s}$</span>.</li>
    <li>Ham iki nokta hız hatası: <span class="inline-math">$\sigma_{\hat{v}} = \sqrt{2}\times 30 / 0{,}5 = 84{,}85\ \text{m/s}$</span> (<span class="inline-math">$\approx 305\ \text{km/saat}$</span>!).</li>
    <li>Buna karşılık <span class="inline-math">$N = 10$</span> taramalı (<span class="inline-math">$4{,}5\ \text{s}$</span> pencere) doğrusal en küçük kareler hız kestiriminde <span class="inline-math">$\sigma_{\hat{v}} = \frac{\sigma_p}{\Delta t}\sqrt{\frac{12}{N(N^2-1)}} = 60\times\sqrt{12/990} \approx 6{,}61\ \text{m/s}$</span> — <strong>12,8 kat</strong> iyileşme!</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: α = 0,4, β = 0,1 filtresinde gürültü bastırma ve 2g lag</h4>
  <ol>
    <li>Verilenler: <span class="inline-math">$\alpha = 0{,}4,\ \beta = 0{,}1,\ T = 1{,}0\ \text{s},\ \sigma_p = 50\ \text{m}$</span>.</li>
    <li>Konum VRR: <span class="inline-math">$\frac{2(0{,}16) + 0{,}1(2 - 1{,}2)}{0{,}4(4 - 0{,}8 - 0{,}1)} = \frac{0{,}32 + 0{,}08}{0{,}4 \times 3{,}1} = \frac{0{,}40}{1{,}24} \approx 0{,}3226$</span>.</li>
    <li>Filtre çıkışı kararlı hâl konum 1σ: <span class="inline-math">$\sigma_{\hat{x}} = \sqrt{0{,}3226}\times 50 \approx 28{,}4\ \text{m}$</span> (ham ölçümden %43 daha temiz!).</li>
    <li>Ancak hedef <span class="inline-math">$a = 2g = 19{,}62\ \text{m/s}^2$</span> sabit ivmeli dönüşe geçerse gecikme hatası: <span class="inline-math">$e_{\text{lag}} = 19{,}62 \times 1^2 / 0{,}1 = 196{,}2\ \text{m}$</span>!</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 1B Kalman güncelleme adımı (belirsizlik daralması)</h4>
  <ol>
    <li>Tahmin edilen konum belirsizliği <span class="inline-math">$\sigma_{\text{tahmin}} = 40\ \text{m}$</span> (<span class="inline-math">$P^- = 1600\ \text{m}^2$</span>).</li>
    <li>Yeni gelen radar ölçümünün belirsizliği <span class="inline-math">$\sigma_{\text{ölç}} = 30\ \text{m}$</span> (<span class="inline-math">$R = 900\ \text{m}^2$</span>).</li>
    <li>Kalman kazancı: <span class="inline-math">$K = 1600 / (1600 + 900) = 0{,}64$</span>.</li>
    <li>Güncellenmiş varyans: <span class="inline-math">$P^+ = (1 - 0{,}64)\times 1600 = 576\ \text{m}^2 \Rightarrow \sigma^+ = 24{,}0\ \text{m}$</span> — iki kaynaktan herhangi birinden daha keskin!</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Şartnamede “iz doğruluğu 25 m (1σ)” yazıp bunun kaç tarama sonra (kararlı hâl) ve hangi hedef manevrası altında geçerli olduğunu belirtmemek, kabul testinde filtre geçici evresinde veya 4g dönüşünde testin başarısız sayılmasına yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir iz filtresinin sağlıklı (tutarlı) çalışıp çalışmadığını anlamanın altın testi <strong>NIS (Normalized Innovation Squared)</strong> denetimidir: yenilik vektörünün beklenen kovaryansa oranı <span class="inline-math">$\chi^2$</span> sınırları içinde kalmalıdır. NIS sürekli yüksekse <span class="inline-math">$Q$</span> çok küçüktür ve filtre manevrada geride kalıyordur (<em>Bar-Shalom & Li, Multitarget-Multisensor Tracking</em>).
</div>
`;
