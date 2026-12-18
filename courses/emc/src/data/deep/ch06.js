export default String.raw`
<h3>Kablo: çoğu üründe en güçlü anten</h3>
<p>Bir cihazın en büyük ışıma kaynağı genellikle içindeki devre değil, ona bağlanan kablolardır. Uzunluk dalga boyunun anlamlı bir kesrine yaklaştığında kablo verimli bir antene dönüşür: 100 MHz’de $\lambda = 3\ \text{m}$ olduğundan 1 m’lik bir kablo $\lambda/3$ mertebesindedir ve çok verimli ışıyabilir. Bu yüzden kablaj; kesit, burgu, ekran, sonlandırma, demetleme ve güzergâh kararlarıyla birlikte bir EMC tasarım aracı olarak düşünülmelidir.</p>

<h3>Çift burgu ve dengeli hat</h3>
<p>Gidiş ve dönüş iletkenleri ayrı döşendiğinde aralarında geniş bir halka kalır ve dış manyetik alan bu halkada gerilim endükler. Çift burgu, iki iletkeni düzenli aralıklarla birbirinin etrafına sararak halkaları küçük ve birbirine zıt yönlü hale getirir. Düzgün bir dış alanın endüklediği gerilimler ardışık burgularda birbirini götürür; tipik kazanç etkin alan açısından yaklaşık 10 kattır (20 dB). Ayrıca iki iletkenin toprağa göre empedansı eşitse ortak mod gürültü diferansiyel bir hataya dönüşmeden alıcı tarafından reddedilir. Ethernet, CAN ve RS-485 gibi haberleşmeler bu yüzden burgulu ve diferansiyeldir.</p>

<div class="worked">
  <h4>Çözümleme 1 — Burgunun kazancı</h4>
  <ol>
    <li>Düz çift: 1 m uzunluk, 20 mm ayrım → $A = 1\times0{,}02 = 0{,}02\ \text{m}^2$.</li>
    <li>Çift burgu ile etkin alan yaklaşık onda bire iner: $A_{\text{eff}} \approx 0{,}002\ \text{m}^2$.</li>
    <li>Endüklenen gürültü $V = 2\pi f B A$ alanla doğru orantılı olduğundan kazanç $20\log_{10}(0{,}1) = -20\ \text{dB}$ olur.</li>
  </ol>
</div>

<h3>Ekran ve 360° sonlandırma</h3>
<p>Ekranlı kabloda folyo veya örgü ekran, iç iletkenleri dış elektrik alanından korur. Ancak ekranın kendisi de bir iletkendir ve üzerinde ortak mod akım taşır. Ekranı konnektörden çıkarıp ince, uzun bir damlama teliyle (pigtail) şasiye bağlamak yüksek frekansta ekranı etkisiz bırakır; çünkü telin endüktansı $L \approx 1\ \text{nH/mm}$ mertebesindedir. Doğru yöntem, ekranı konnektörün metal arka kabuğuna 360° saran bir kelepçeyle bağlamaktır. Düşük frekansta (ses bandı) şasi potansiyel farkından doğan döngü akımını önlemek için ekranı tek uçtan topraklamak yaygındır; yüksek frekansta ise ekranın her yerde şasiye referanslı kalması için iki uçtan ve mümkünse ara noktalardan bağlanır. Karma sistemlerde uzak uca bir kondansatör eklenerek düşük frekansta açık, yüksek frekansta kısa devre davranışı elde edilir.</p>

<div class="worked">
  <h4>Çözümleme 2 — Pigtail endüktansı</h4>
  <ol>
    <li>100 mm uzunluğunda ince damlama teli: $L \approx 100\ \text{nH}$.</li>
    <li>100 MHz’de empedans: $|Z| = 2\pi\times10^{8}\times100\times10^{-9} \approx 62{,}8\ \Omega$.</li>
    <li>360° kelepçe ile bağlantı endüktansı 2–5 nH mertebesine iner: 100 MHz’de 1,3–3,1 Ω. Aradaki fark, ekranın yüksek frekansta ne kadar etkili kalacağını belirler.</li>
  </ol>
</div>

<h3>Döngü alanı, ayrım ve güzergâh</h3>
<p>Kablajda altın kural şudur: akımın döndüğü yolu bil ve halkayı küçült. Sinyal kablosu ile dönüş iletkeni yan yana gitmeli; güç ve motor kablolarıyla duyarlı sinyal kabloları arasında mesafe bırakılmalıdır. Manyetik kuplaj mesafeyle hızla azalır: iki kat mesafe tipik olarak 6 dB azalma demektir. Zorunlu kesişmeler 90° çaprazlanmalı, uzun paralel koşulardan kaçınılmalıdır. Kablolar şasi yüzeyine yakın ve üzerindeki yarıklardan uzak yürütülmelidir; havada asılı bir kablo hem daha çok ışır hem de dış alanlara daha açıktır.</p>

<div class="worked">
  <h4>Çözümleme 3 — Mesafe ile azalma</h4>
  <ol>
    <li>Güç kablosu ile sensör kablosu arasındaki mesafe 10 mm’den 100 mm’ye çıkarılırsa manyetik kuplaj yaklaşık $1/r$ ile azalır.</li>
    <li>Kazanç: $20\log_{10}(10/100) = -20\ \text{dB}$ (10 kat azalma).</li>
    <li>Halka alanı da aynı oranda küçüldüğü için hem bağışıklık hem emisyon aynı anda iyileşir.</li>
  </ol>
</div>

<h3>Konektörler, pim düzeni ve demet ayrımı</h3>
<p>Konektör, kablonun gövdeye girdiği sınırdır ve çoğu zaman EMC’nin en zayıf halkasıdır. Metal gövdeli konektörün arka kabuğu şasiye geniş yüzeyle bağlanır. Pim düzeninde yüksek hızlı çiftlerin etrafına toprak pimleri konur, böylece dönüş yolu kısalır ve komşu pimlere kuplaj azalır. Duyarlı analog girişler ile güç/motor pimleri karıştırılmaz. Kablolar türlerine göre (motor, güç, sinyal, RF) ayrı demetlerde taşınır; kesişimler dik yapılır. Konektörün hemen arkasına yerleştirilen ESD ve surge koruma elemanları darbeleri cihazın içine girmeden şasiye yönlendirir; bu elemanların toprak bağlantısı ne kadar kısaysa o kadar etkilidir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Ekranı sinyal dönüşü olarak kullanmak. Diferansiyel veya tek uçlu sinyalin dönüş akımı kendi iletkeninden veya referans düzleminden akmalıdır; ekran yalnızca elektrik alan bariyeri ve ortak mod akımın şasiye döndüğü yoldur. Ayrıca ekranı yalnızca bir uçtan topraklayıp yüksek frekansta da bunu sürdürmek, ekranın anten gibi davranmasına yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Kablaj değişikliği en ucuz EMC müdahalesidir: kabloyu 10 cm kaydırmak, demeti ayırmak veya ekranı 360° kelepçeyle bağlamak bazen yeni bir PCB turundan daha fazla kazanç sağlar. Bu yüzden prototip aşamasında kablo güzergâhını sabit bir şablonla belgeleyin ve her değişikliği ölçümle karşılaştırın.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley — kablaj, ekran sonlandırma ve demetleme.</li>
  <li>IEC 61000-5-2 — bağışıklık için topraklama ve kablolama kılavuzu.</li>
  <li>MIL-STD-461G ilgili testlerin kablo düzenekleri (CS114, RE102, RS103).</li>
</ul>
`;