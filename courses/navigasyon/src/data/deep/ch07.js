export default String.raw`
<h3>Diferansiyel GNSS’ten RTK’ya</h3>
<p>Tek alıcılı GNSS’te hata, uydudan çok yoldan (yörünge, saat, iyonosfer, troposfer) ve alıcıdan (gürültü, çoklu yol) gelir. Yakındaki iki alıcı aynı uyduları aynı anda gördüğünden ortak hatalar büyük ölçüde benzerdir. <strong>DGPS</strong>, konumu bilinen referans istasyonunda hesaplanan kod düzeltmelerini RTCM mesajlarıyla gezici alıcıya iletir: $\Delta\rho_i=\rho_i^{\text{baz}}-\|\mathbf s_i-\mathbf p_{\text{baz}}\|$, $\rho_i^{\text{düz}}=\rho_i^{\text{rover}}-\Delta\rho_i$. Kod tabanlı DGPS doğruluğu tipik olarak $0{,}5$–$1$ m’dir; baz uzaklığı arttıkça iyonosfer ve troposferin mekânsal korelasyonu azalır ve düzeltme kalitesi düşer.</p>
<p><strong>RTK</strong> (Real-Time Kinematic) kodun yerine taşıyıcı fazı kullanır. Referans ve gezici alıcının aynı uydulara ait faz ölçümlerinden çift fark oluşturulur:</p>
<div class="fcard">
  <span class="flabel">ÇİFT FARK VE TAMSAYI BELİRSİZLİĞİ</span>
  <div class="fmath">$$\Phi_{AB}^{ij}=\left(\phi_A^i-\phi_B^i\right)-\left(\phi_A^j-\phi_B^j\right)=\frac{\|\mathbf s^i-\mathbf p_A\|-\|\mathbf s^i-\mathbf p_B\|-\|\mathbf s^j-\mathbf p_A\|+\|\mathbf s^j-\mathbf p_B\|}{\lambda}+N_{AB}^{ij}+\epsilon$$</div>
  <p>Çift fark alıcı ve uydu saat hatalarını, ortak atmosferik gecikmelerin büyük kısmını siler. Bilinmeyen $N_{AB}^{ij}$ tamsayıları <strong>LAMBDA</strong> (Least-squares AMBiguity Decorrelation Adjustment) gibi arama yöntemleriyle çözülür. Tamsayılar doğru sabitlendiğinde çözüm <em>fixed</em> olur ve doğruluk yaklaşık $\sigma_{\text{RTK}}\approx1\ \text{cm}+1\ \text{ppm}\cdot d$ ile modellenir. Sabitlenemediğinde <em>float</em> çözüm desimetre düzeyinde kalır.</p>
</div>

<h3>PPP, PPP-RTK ve SBAS</h3>
<p><strong>PPP</strong> (Precise Point Positioning) yerel baz istasyonuna ihtiyaç duymaz; IGS’nin küresel hassas yörünge ve saat ürünlerini kullanarak tek alıcıdan çift frekanslı ölçümlerle konum çözer. Klasik PPP’de tamsayı belirsizliklerinin ve atmosfer parametrelerinin yakınsaması 10–30 dakika sürer; doğruluk birkaç santimetredir. <strong>PPP-RTK</strong> bölgesel atmosferik ve saat düzeltmeleriyle yakınsamayı saniyelere indirir. <strong>SBAS</strong> (WAAS, EGNOS, GAGAN) jeostasyoner uydular üzerinden iyonosfer düzeltmeleri ve bütünlük bilgisi yayımlar; doğruluk $1$–$3$ m düzeyindedir ve havacılıkta LPV yaklaşmalarını destekler.</p>
<table>
  <thead><tr><th>Yöntem</th><th>Tipik doğruluk</th><th>Altyapı</th><th>Yakınsama</th></tr></thead>
  <tbody>
    <tr><td>Standalone kod</td><td>3–5 m yatay</td><td>Yok</td><td>Anında</td></tr>
    <tr><td>DGPS (kod)</td><td>0,5–1 m</td><td>Yerel baz / ağ</td><td>Anında</td></tr>
    <tr><td>RTK fixed</td><td>1 cm + 1 ppm·d</td><td>Baz veya ağ RTK</td><td>5–60 s</td></tr>
    <tr><td>PPP</td><td>2–5 cm</td><td>Küresel IGS ürünleri</td><td>10–30 dk</td></tr>
    <tr><td>SBAS</td><td>1–3 m</td><td>GEO uydu (ücretsiz)</td><td>Anında</td></tr>
  </tbody>
</table>

<h3>Çoklu takımyıldız, bütünlük ve saldırılar</h3>
<p>GPS + Galileo + GLONASS + BeiDou birlikte kullanıldığında görünür uydu sayısı orta enlemlerde 30–40’ı aşar; iyi geometri olasılığı artar, kentsel kanyonlarda çözüm sürekliliği iyileşir. L5/E5a ortak frekansı daha yüksek güç ve geniş bant sağlar. <strong>RAIM</strong> alıcı içi tutarlılık denetimiyle bozuk uyduyu yakalar; <strong>ARAIM</strong> çoklu takımyıldız için koruma seviyesi (protection level) hesaplar. Karıştırma (jamming) sinyali bastırır, aldatma (spoofing) sahte ama tutarlı sinyal üretir; çözüm çoklu frekans, açı anteni, şifreli sinyal (GPS M-code, Galileo PRS) ve INS ile çapraz kontroldür.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Ortak hatanın sadeleşmesi</h4>
  <ol>
    <li>Bir uydunun saat hatası $8$ m, iyonosfer gecikmesi $5$ m, troposfer $2{,}5$ m olsun. Baz istasyonu aynı hataları $0{,}1$ m kestirim gürültüsüyle ölçüp toplam $15{,}5$ m düzeltme yayımlar.</li>
    <li>Gezici alıcı 30 km ötede olsun; iyonosferin ancak %80’i ortak kaldığından rover’daki gerçek hata $8+2{,}5+5=15{,}5$ m değil, $8$ (saat ortak) $+2{,}8$ (troposfer ortak) $+5$ (iyonosfer) $=15{,}8$ m olsun. Düzeltme sonrası kalan hata $15{,}8-15{,}5+$ gürültü $\approx0{,}4$–$0{,}8$ m olur.</li>
    <li>Baz $80$ km’ye çıkarsa iyonosfer korelasyonu %40’a düşer ve kalan hata birkaç metreye çıkar; bu yüzden DGPS ağları bazları 20–30 km aralıkla kurar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — RTK doğruluğu ve baz boyu</h4>
  <ol>
    <li>$d=10$ km bazda fixed RTK hatası $1\ \text{cm}+1\ \text{ppm}\times10\,000\ \text{m}=1\ \text{cm}+1\ \text{cm}=2$ cm.</li>
    <li>$d=20$ km’de $1+2=3$ cm; $d=50$ km’de $1+5=6$ cm olur. Bu değerler 1σ yatay bileşen içindir; düşey belirsizlik genellikle 1,5–2 katıdır.</li>
    <li>Aynı bazda float çözüm $20$ cm ise fixed çözümün kazancı 100 kat, yani iki ondalık basamaktır. Ancak yanlış fixed (wrong fix) riskine karşı oran testi (ratio test) ve artık denetimi yapılmalıdır.</li>
    <li>Baz 30 km’yi aştığında iyonosfer farkı büyür; çift frekans kullanılsa bile yakınsama süresi dakikalara çıkar ve fix oranı düşer.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — PPP ve SBAS bütçesi</h4>
  <ol>
    <li>PPP’de uydu yörünge hatası $2$ cm, saat hatası $0{,}1$ ns $\approx3$ cm, troposfer artığı $5$ mm, taşıyıcı faz gürültüsü $2$ mm olsun. Toplam 1σ karesel toplam $\sqrt{2^2+3^2+0{,}5^2}\approx3{,}6$ cm mertebesindedir; yakınsama süresince belirsizlik bunun birkaç katıdır.</li>
    <li>SBAS’te UERE $2{,}5$ m ve HDOP $1{,}4$ ise yatay 1σ $3{,}5$ m; bütünlük koruma seviyesi bu değerin birkaç katı olabilir ($\sim8$–$12$ m). Havacılıkta yaklaşma kararı bu koruma seviyesine göre verilir.</li>
    <li>PPP-RTK’da bölgesel düzeltmeler yakınsamayı $10$–$30$ dakikadan $1$–$5$ dakikaya indirir; doğruluk sınıfı PPP ile aynı kalır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “RTK her yerde santimetre verir” sanmak. Fixed çözüm etiketi alıcı yazılımı tarafından verilir; çoklu yol ve yanlış tamsayı sabitlemesi durumunda metrelerce hatalı ama “fixed” görünen bir çözüm mümkündür. Ayrıca 1 ppm terimini unutmak (10 km’de 1 cm ekler), baz uzunluğuyla doğruluğun sabit kaldığını sanmak ve PPP’yi gerçek zamanlı santimetre konumlama sanmak yaygın yanılgılardır. SBAS’in $1$–$3$ m sınıfında olduğunu unutup cm beklemek de müşteri beklentisi hatalarına yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> RTK sahasında fix oranını ve baz uzunluğunu sürekli kaydedin; ormanlık alanda faz sıçramaları (cycle slip) arttığında çözüm float’a düşer. İyonosfer aktif dönemlerde gece çalışmak ve bazı 15 km’nin altında tutmak fix süresini kısaltır. PPP’de ise ürünlerin yaşına (ultra-rapid, rapid, final) ve saat kaymasına dikkat edin; yanlış ürün seti kullanmak yakınsamayı bozar. Her iki yöntemde de bağımsız bir kontrol noktası (bilinen nirengi) ile doğrulama yapmak gerekir.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>RTCM Special Committee 104, <em>RTCM Standard 10403.x: Differential GNSS Services — Version 3</em>.</li>
  <li>P. J. G. Teunissen, “The least-squares ambiguity decorrelation adjustment: a method for fast GPS integer ambiguity estimation”, <em>Journal of Geodesy</em>, 70:65–82, 1995.</li>
  <li>IGS, <em>International GNSS Service Products: Orbits and Clocks</em>, güncel erişim.</li>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, bölüm 7–8, Artech House, 2013.</li>
</ul>
`;
