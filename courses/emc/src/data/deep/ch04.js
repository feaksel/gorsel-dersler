export default String.raw`
<h3>Ekranlama nedir, ne değildir?</h3>
<p>Ekranlama, iletken bir örtünün elektromanyetik alanı bir hacimden uzak tutmasıdır. Faraday kafesinin 1830’lardaki deneylerinden bugünün uçak gövdelerine ve veri merkezlerine kadar ilke aynıdır: gelen alan iletken yüzeydeki serbest yükleri hareket ettirir, yükler yeniden dağılarak iç hacimde alanı büyük ölçüde söndürür. Ancak gerçek bir kutu kusursuz değildir: havalandırma delikleri, kapak dikişleri, display pencereleri ve içeri giren kablolar bu bütünlüğü bozar. Ayrıca düşük frekanslı manyetik alan ince iletkenleri kolayca geçer.</p>

<h3>Ekranlama etkinliği (SE) ve deri derinliği</h3>
<p>Bir ekranın başarımı, ekran yokken ve varken ölçülen alanların oranıyla ifade edilir:</p>
$$ SE[\text{dB}] = 20\log_{10}\frac{E_{\text{gelen}}}{E_{\text{geçen}}} $$
<p>Soğurma kaybı, alanın iletken içine girerken deri derinliği $\delta$ kadar mesafede $1/e$’ye düşmesinden gelir. Deri derinliği ve soğurma kaybı:</p>
$$ \delta = \sqrt{\frac{2}{\omega\mu\sigma}} = \sqrt{\frac{1}{\pi f \mu_0 \mu_r \sigma}}, \qquad A[\text{dB}] \approx 8{,}686\,\frac{t}{\delta} $$
<p>Bakır için ($\sigma = 5{,}8\times10^7\ \text{S/m}$, $\mu_r = 1$) pratik formül $\delta[\text{mm}] \approx 66/\sqrt{f[\text{Hz}]}$ olur. Her deri derinliği yaklaşık 8,7 dB soğurma demektir. Yansıma kaybı ise gelen dalganın empedansı ile metalin yüzey empedansı $|Z_s| = \sqrt{2\pi f \mu/\sigma}$ arasındaki uyumsuzluktan doğar; uzak alanda düzlem dalga için $R[\text{dB}] \approx 20\log_{10}(377/(4|Z_s|))$ kullanılır. Toplam SE yaklaşık $SE = A + R$ (çok ince levhalarda çoklu yansıma düzeltmesi $B$ ile birlikte) olarak düşünülür.</p>

<div class="worked">
  <h4>Çözümleme 1 — Bakırın deri derinliği ve soğurması</h4>
  <ol>
    <li>1 MHz: $\delta = 66/\sqrt{10^6} = 0{,}066\ \text{mm} = 66\ \mu\text{m}$.</li>
    <li>100 MHz: $\delta = 66/\sqrt{10^8} = 0{,}0066\ \text{mm} = 6{,}6\ \mu\text{m}$ (1 MHz’dekinin onda biri).</li>
    <li>1 GHz: $\delta = 66/\sqrt{10^9} \approx 2{,}09\ \mu\text{m}$; 50 Hz’de ise 9,35 mm.</li>
    <li>50 µm kalınlığında bakır levha için soğurma: 1 MHz’de $A = 8{,}686\times50/66 \approx 6{,}6\ \text{dB}$; 100 MHz’de $65{,}7\ \text{dB}$; 1 GHz’de $208\ \text{dB}$.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümleme 2 — Yansıma kaybı neden yüksek?</h4>
  <ol>
    <li>1 MHz’de bakır için yüzey direnci: $R_s = \sqrt{\pi f\mu_0/\sigma} = \sqrt{\pi\times10^6\times4\pi\times10^{-7}/5{,}8\times10^7} \approx 2{,}61\times10^{-4}\ \Omega$.</li>
    <li>$|Z_s| \approx \sqrt{2}R_s \approx 3{,}69\times10^{-4}\ \Omega$.</li>
    <li>Uzak alanda $R = 20\log_{10}(377/(4\times3{,}69\times10^{-4})) \approx 108\ \text{dB}$.</li>
    <li>Toplam teorik SE $6{,}6 + 108 \approx 115\ \text{dB}$ olur. Bu kadar yüksek bir değer, gerçek bir kutuda dikiş ve kablo sızıntısı nedeniyle asla görülmez; pratikte üst sınır 40–80 dB civarındadır.</li>
  </ol>
</div>

<h3>Açıklıklar, dikişler ve rezonans</h3>
<p>Bir ekranın en zayıf noktası genellikle en büyük açıklığıdır. En büyük boyutu $d$ olan bir açıklık için (yarıkta uzunluk, yuvarlak delikte çap) yaklaşık açıklık kaybı:</p>
$$ SE_{\text{açıklık}} \approx 20\log_{10}\frac{\lambda}{2d} \quad (d < \lambda/2), \qquad d \ge \lambda/2 \Rightarrow SE_{\text{açıklık}} \approx 0\ \text{dB} $$
<p>Açıklığın boyu yarım dalga boyuna ulaştığında yarık bir <strong>yuva antene</strong> dönüşür ve ekranlama etkinliği neredeyse sıfıra iner. 1 GHz’de $\lambda = 30\ \text{cm}$ olduğundan 15 cm’lik bir yarık tam rezonanstır. Aynı boyutta $n$ adet delik varsa kayıp $20\log_{10}n$ kadar daha kötüleşir; örneğin 10 delik 20 dB ek kayıp demektir. Çözüm; açıklıkları küçültmek, dikişleri iletken conta ile kapatmak ve havalandırmayı dalga kılavuzu kesme frekansının altında çalışan petek yapılarla yapmaktır. Dairesel bir dalga kılavuzunun kesme frekansı yaklaşık $f_c[\text{GHz}] \approx 175{,}8/D[\text{mm}]$ ve kesme altındaki sönümü yaklaşık $32\,d/D\ \text{dB}$’dir.</p>

<div class="worked">
  <h4>Çözümleme 3 — Yarık boyu ve rezonans</h4>
  <ol>
    <li>1 GHz’de $\lambda = 30\ \text{cm}$. 15 cm’lik yarık: $d = \lambda/2$ olduğundan $SE_{\text{açıklık}} = 0\ \text{dB}$ (tam rezonans).</li>
    <li>5 cm’lik yarık: $SE = 20\log_{10}(30/10) = 9{,}5\ \text{dB}$; rezonansı $f = c/(2d) = 3\ \text{GHz}$’dedir.</li>
    <li>2 cm’lik yarık: $SE = 20\log_{10}(30/4) = 17{,}5\ \text{dB}$.</li>
    <li>Petek örneği: hücre çapı $D = 6\ \text{mm}$ ise kesme frekansı $175{,}8/6 \approx 29{,}3\ \text{GHz}$; derinlik $d = 12\ \text{mm}$ için sönüm $32\times12/6 = 64\ \text{dB}$ olur. Böylece havalandırma açıklığı yüksek frekansta dalga kılavuzu gibi davranır.</li>
  </ol>
</div>

<h3>Malzeme ve ferritler</h3>
<p>Yüksek frekansta bakır, alüminyum ve pirinç iyi iletkenlikleri sayesinde yansıma ve soğurma sağlar. Düşük frekanslı manyetik alanlarda ise yüksek manyetik geçirgenlikli ($\mu_r$ büyük) çelik alaşımları veya mu-metal, akıyı gövde içinde yönlendirmek için kullanılır; ancak doyuma dikkat etmek gerekir. <strong>Ferrit boncuk ve klipsler</strong> ekran değildir: hedef frekansta kayıplı empedans ($Z = R + jX$) ekleyerek yüksek frekanslı akımı ısıya çevirirler. Ferrit seçimi hedef frekans, anma akımı, sıcaklık ve boyut göz önünde bulundurularak yapılır; DC akım arttıkça çekirdek doyuma yaklaşır ve empedans düşer.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Kutu ekranını kalınlaştırmaya odaklanıp açıklıkları ve kablo sonlandırmasını ihmal etmek. 1 GHz’de 15 cm’lik bir yarık, 100 µm bakır levhanın yüzlerce desibel soğurmasını anlamsız kılar; ekranlama etkinliği en zayıf halka tarafından belirlenir. Ayrıca kablo ekranını damlama teliyle bağlamak veya ekranı sinyal dönüşü olarak kullanmak yaygın hatalardır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir kutunun ekranlama etkinliğini sorgularken önce en büyük açıklığı, ardından kapak dikişini ve son olarak kutuyu geçen kabloların sonlandırmasını inceleyin. Sızdıran bir yarığı geçici olarak iletken bantla kapatıp spektrumu yeniden ölçmek, iyileştirmenin hangi açıklıktan geldiğini saniyeler içinde gösterir.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley — ekranlama, açıklık rezonansı ve petek dalga kılavuzu.</li>
  <li>CISPR 16-1-4 — ölçüm odaları ve soğurucular.</li>
  <li>IEEE Std 299 — ekranlama etkinliği ölçüm yöntemi.</li>
</ul>
`;