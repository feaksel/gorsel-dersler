export default String.raw`
<h3>Konum bir zaman ölçümüdür</h3>
<p>GNSS alıcısı aslında uydulara olan mesafeleri doğrudan ölçmez; sinyalin uçuş süresini ölçer ve ışık hızıyla çarpar. Her uydu kendi atomik saatiyle, kendi sözde-rastgele kodu ve taşıyıcısıyla yayın yapar. Alıcı, kendi saatini referans alarak dört (veya daha fazla) uydudan sözde menzil ölçer. Bilinmeyenler konumun üç bileşeni ve alıcı saatinin uydulara göre sapmasıdır.</p>

<div class="fcard">
  <span class="flabel">SÖZDE MENZİL DENKLEMİ</span>
  <div class="fmath">$$\rho_i = c\,(t_{r,i} - t_{s,i}) = \left\|\vec r_i - \vec r\right\| + c\,\delta t + \varepsilon_i$$</div>
  <p><span class="inline-math">$\vec r = (x,y,z)$</span> alıcı konumu, <span class="inline-math">$\delta t$</span> alıcı saat sapması, <span class="inline-math">$\varepsilon_i$</span> atmosfer ve gürültü gibi hata terimleridir. Dört uydu için dört bilinmeyenli doğrusal olmayan denklem sistemi Gauss-Newton ile çözülür.</p>
</div>

<div class="fcard">
  <span class="flabel">GEOMETRİ MATRİSİ VE DOP</span>
  <div class="fmath">$$G = \begin{bmatrix} -\hat u_1^T & 1 \\ \vdots & \vdots \\ -\hat u_n^T & 1 \end{bmatrix},\qquad Q = (G^TG)^{-1}$$</div>
  <div class="fmath">$$\text{GDOP} = \sqrt{\text{tr}(Q)},\quad \text{PDOP} = \sqrt{Q_{xx}+Q_{yy}+Q_{zz}},\quad \text{TDOP} = \sqrt{Q_{tt}}$$</div>
  <p><span class="inline-math">$\hat u_i$</span> alıcıdan uydu <span class="inline-math">$i$</span>’ye birim bakış vektörüdür. <span class="inline-math">$\sigma_{\text{konum}} \approx \text{DOP}\times\sigma_{\rho}$</span>: DOP bir hata kaynağı değil, geometrinin ölçüm gürültüsünü büyütme katsayısıdır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Saat sapması ve sözde menzil</h4>
  <ol>
    <li>Bir uydunun gerçek menzili 22 000 km olsun; ışık süresi <span class="inline-math">$22\,000/299\,792{,}458 = 0{,}07338\ \text{s} = 73{,}38\ \text{ms}$</span>.</li>
    <li>Alıcının saati 1 mikrosaniye (µs) geç kalmışsa her sözde menzile <span class="inline-math">$c\times1\ \mu\text{s} = 299{,}8\ \text{m}$</span> ortak hata ekler.</li>
    <li>Dört uydunun ölçümünde bu ortak hata ayrı bir bilinmeyen olarak çözülür: tahmin edilen <span class="inline-math">$\delta t = +1{,}00\ \mu\text{s}$</span> ise alıcı bu sapmayı tüm menzillerden çıkarır ve konumu düzeltir.</li>
    <li>5 µs’lik bir sapma tek başına 1,5 km hataya yol açardı; dördüncü uydu olmadan saat hatası konumla karışır ve çözüm bozulur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Kod çipi ve taşıyıcı dalga boyu</h4>
  <ol>
    <li>GPS L1 taşıyıcı <span class="inline-math">$f_{L1} = 1575{,}42\ \text{MHz}$</span> → dalga boyu <span class="inline-math">$\lambda = c/f = 2{,}9979\times10^8/1{,}57542\times10^9 = 0{,}1903\ \text{m} \approx 19{,}0\ \text{cm}$</span>.</li>
    <li>C/A kodu çip hızı <span class="inline-math">$1{,}023\ \text{Mchip/s}$</span> → çip süresi <span class="inline-math">$1/1{,}023\times10^6 = 977{,}5\ \text{ns}$</span>; bir çipin havadaki uzunluğu <span class="inline-math">$c\times977{,}5\ \text{ns} = 293{,}1\ \text{m}$</span>.</li>
    <li>Kod ölçümü ~1/100 çip çözünürlüğüyle yaklaşık 3 m; taşıyıcı faz ölçümü ~1/100 dalga boyuyla ~2 mm gürültü sağlar.</li>
    <li>Taşıyıcı fazın tam sayı dalga belirsizliği (ambiguity) RTK ile çözüldüğünde santimetre düzeyinde konum elde edilir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — İyi ve kötü geometride DOP</h4>
  <ol>
    <li>İdeal durum: dört uydu birbirine dik ikişerli yönlerdeyse (bir gökyüzünde dört yöne yayılmış) geometri matrisi neredeyse ortogonaldir; GDOP ≈ 2,0–2,5, PDOP ≈ 1,8–2,2.</li>
    <li>Kötü durum: dört uydu da aynı yönde (örneğin hepsi güney ufkuna yakın) kümelenmişse <span class="inline-math">$G$</span>’nin satırları neredeyse paraleldir; <span class="inline-math">$G^TG$</span> neredeyse tekildir ve DOP 10–100 mertebesine fırlar.</li>
    <li>Ölçüm gürültüsü <span class="inline-math">$\sigma_\rho = 5\ \text{m}$</span> ise iyi geometride yatay hata ≈ 1,5–2,5 m × 5 = 8–12 m, kötü geometride 50–500 m’ye çıkabilir.</li>
    <li>Bu yüzden alıcılar düşük elevasyonlu veya kümelenmiş uyduları ayıklar, yüksek DOP’ta çözümü reddeder veya uyarı verir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> “Dört uydu varsa konum kesin doğrudur” sanmak. Dört denklem çözülebilir olsa da kötü geometri ölçüm gürültüsünü onlarca kat büyütebilir. İkinci yaygın hata, DOP’u doğrudan metre cinsinden hata sanmaktır: DOP birimsiz bir katsayıdır, metre cinsinden hata için ölçüm gürültüsüyle çarpılmalıdır. Üçüncü hata, iyonosfer gecikmesini frekanstan bağımsız sabit bir ofset saymaktır; gecikme 1/f² ile değiştiğinden çift frekanslı alıcılar bunu birleştirerek büyük ölçüde giderebilir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Açık gökyüzünde dahi yüksek binalar arasında çalışan alıcılar yansıyan sinyallerden (multipath) muzdariptir; anten yerleşimi ve zemin düzlemi (ground plane) bu etkiyi azaltır. Tarım, ölçüm ve insansız hava aracı uygulamalarında baz istasyonu (base) ile gezici (rover) arasında radyo bağlantısı kurulan RTK sistemleri kullanılır; burada yatay doğruluk 1–2 cm + 1 ppm mertebesindedir ve baz hattı uzadıkça hata hafifçe artar.
</div>

<h3>GNSS takımyıldızları ve sinyaller</h3>
<p>GPS’in yanında GLONASS, Galileo ve BeiDou da küresel kapsama sunar; çoklu sistem (multi-GNSS) alıcıları aynı anda 30+ uyduyu görerek hem DOP’u iyileştirir hem de çözümü kısa sürede kilitler. Galileo E1/E5, GPS L1/L2/L5 gibi birden çok frekans, iyonosfer düzeltmesi ve girişime direnç sağlar. Hassas zamanlama için taşıyıcı faz ve saat ürünleri kullanılır; finans, enerji şebekeleri ve haberleşme ağları GNSS zamanına bağımlıdır.</p>

<p><strong>Kaynaklar:</strong> IS-GPS-200N (GPS Interface Specification); Kaplan &amp; Hegarty, <em>Understanding GPS/GNSS: Principles and Applications</em> (3. baskı); Misra &amp; Enge, <em>Global Positioning System: Signals, Measurements, and Performance</em>; Galileo OS SIS ICD.</p>
`;
