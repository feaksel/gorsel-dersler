export default String.raw`
<h3>Hızlı kenarların fiziği: dv/dt, di/dt ve halkalanma</h3>
<p>Bir anahtarın kapanma/yükselme kenarı ne kadar dikse, anahtarlama kaybı o kadar küçük olur; ancak gürültü de o kadar büyük olur. Anahtar düğümünün yükselme süresi <span class="inline-math">$t_r$</span> ise gerilim değişim hızı <span class="inline-math">$dv/dt\approx V/t_r$</span>’dir. Örneğin 400 V’luk düğüm 20 ns’de yükselirse <span class="inline-math">$dv/dt=20\ \mathrm{V/ns}=2\times10^7\ \mathrm{V/s}$</span>. Bu gerilim hızı, parazitik kapasiteler üzerinden akım enjekte eder:</p>
<div class="fcard">
  <span class="flabel">PARAZİTİK AKIM VE HALKALANMA</span>
  <div class="fmath">$$i_{\text{kap}}=C\frac{dv}{dt},\qquad V_{\text{overshoot}}\approx L_{\text{döngü}}\frac{di}{dt},\qquad f_{\text{halka}}\approx\frac{1}{2\pi\sqrt{L_{\text{döngü}}C_{\text{oss}}}}$$</div>
  <p>Komütasyon döngüsündeki parazitik endüktans <span class="inline-math">$L_{\text{döngü}}$</span> (DC bara kondansatörü, anahtar bacakları, dönüş yolu) 5–20 nH mertebesindedir. <span class="inline-math">$di/dt=1\ \mathrm{kA/\mu s}$</span> ve <span class="inline-math">$L=10\ \mathrm{nH}$</span> ise <span class="inline-math">$10\ \mathrm{V}$</span> sıçrama oluşur; 10 kA/µs’de bu 100 V’a çıkar ve anahtarın gerilim sınıfını zorlar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Halkalanma frekansı ve RC snubber</h4>
  <ol>
    <li>48 V’luk bir buck anahtarında <span class="inline-math">$L_{\text{döngü}}=15\ \mathrm{nH}$</span>, <span class="inline-math">$C_{\text{oss}}=150\ \mathrm{pF}$</span>: <span class="inline-math">$L C=2{,}25\times10^{-18}\ \mathrm{s^2}$</span>, <span class="inline-math">$\sqrt{LC}=1{,}5\times10^{-9}\ \mathrm{s}$</span>, <span class="inline-math">$f_{\text{halka}}=1/(2\pi\times1{,}5\times10^{-9})=106{,}1\ \mathrm{MHz}$</span>.</li>
    <li>Kritik sönümleme için snubber direnci: <span class="inline-math">$R_s\approx\sqrt{L/C}=\sqrt{15\times10^{-9}/150\times10^{-12}}=\sqrt{100}=10\ \Omega$</span>.</li>
    <li>Snubber kondansatörü <span class="inline-math">$C_s\approx(2\text{–}3)C_{\text{oss}}\approx470\ \mathrm{pF}$</span>. Snubber direncinin harcadığı güç her açılışta <span class="inline-math">$\tfrac12 C_s V^2$</span>: <span class="inline-math">$P_s=\tfrac12\times470\times10^{-12}\times48^2\times300\,000=0{,}162\ \mathrm{W}$</span>.</li>
    <li>Aynı <span class="inline-math">$C_s$</span> 400 V barada kullanılsaydı: <span class="inline-math">$P_s=0{,}5\times470\times10^{-12}\times160\,000\times300\,000=11{,}3\ \mathrm{W}$</span> olurdu. Bu yüzden yüksek gerilimde snubber’ı düşük endüktanslı bir yerleşimle küçültmek, hatta anahtar yerine diyot/transformatör sargısı üzerine koymak gerekir.</li>
  </ol>
</div>

<h3>EMI: iletimli ve ışımalı gürültü</h3>
<p>Elektromanyetik uyumluluk (EMC), cihazın hem çevresine aşırı gürültü yaymaması (emission) hem de çevresel gürültüye dayanması (immunity) demektir. Anahtarlama gürültüsü tipik olarak 150 kHz–30 MHz bandında kablolar üzerinden <strong>iletimli</strong>, 30 MHz üzerinde ise <strong>ışımalı</strong> olarak yayılır. İletimli gürültü iki bileşene ayrılır: hat ve nötr arasında zıt yönde akan diferansiyel mod (DM) ve her iki hatta aynı yönde akıp topraktan dönen ortak mod (CM).</p>
<div class="fcard">
  <span class="flabel">EMI FİLTRESİ ELEMANLARI</span>
  <div class="fmath">$$Z_X=\frac{1}{2\pi f C_X}\ (\text{hat-nötr}),\qquad I_{\text{kaçak}}=2\pi f_{\text{şebeke}} C_{Y,\text{toplam}} V_{\text{şebeke}}\ (\text{Y kondansatörleri}),\qquad Z_{CM}=2\pi f L_{CM}$$</div>
  <p>X kondansatörü hattan hatta bağlanır ve DM gürültüsünü süzer; Y kondansatörü hat(lar)dan toprağa/şasiye bağlanır ve CM akımına dönüş yolu verir. Y kapasitesi kaçak akımı artırdığından sınırlıdır; ortak mod şoku iki sargıyı aynı yönde akıtan CM akımına yüksek empedans, zıt yönde akıtan DM akımına ise düşük empedans gösterir. Şebeke beslemeli bir cihazda <span class="inline-math">$2\times2{,}2\ \mathrm{nF}$</span> Y kapasitesi 230 V / 50 Hz’de <span class="inline-math">$I=2\pi\times50\times4{,}4\times10^{-9}\times230\approx0{,}32\ \mathrm{mA}$</span> kaçak akım oluşturur; bu, ürün güvenliği sınırları içinde tasarlanmalıdır.</p>
</div>
<p><strong>Test ve standartlar:</strong> iletimli emisyon ölçümü LISN (Line Impedance Stabilization Network) ile yapılır; LISN şebeke empedansını standartlaştırır ve gürültü gerilimini ölçer. CISPR 11 endüstriyel/bilimsel/tıbbi ekipmanlar, CISPR 32 ise bilgi teknolojisi ekipmanları için emisyon sınırlarını tanımlar. Harmonik akım emisyonu IEC 61000-3-2 (16 A’ya kadar), gerilim dalgalanmaları IEC 61000-3-3, güvenlik ise IEC 62368-1 gibi standartlarla düzenlenir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — Yükselme süresinden bant genişliği ve PCB döngüsü</h4>
  <ol>
    <li>Bir kare dalganın <span class="inline-math">$t_r=20\ \mathrm{ns}$</span> kenarı için spektral bant genişliği kaba <span class="inline-math">$BW\approx0{,}35/t_r=0{,}35/20\times10^{-9}=17{,}5\ \mathrm{MHz}$</span>’tir. <span class="inline-math">$t_r=5\ \mathrm{ns}$</span>’de bu <span class="inline-math">$70\ \mathrm{MHz}$</span>’e çıkar; ışımalı emisyon riski belirgin artar.</li>
    <li>Döngü alanı <span class="inline-math">$A$</span>’yı yarıya indirmek (örneğin DC bara kondansatörünü anahtarın dibine koymak) ışıma kaynağının etkinliğini kabaca yarıya indirir. Bu yüzden yerleşim, filtreden önce gelir: “önce düzen, sonra filtre”.</li>
    <li>Ortak mod akımı toprak ne kadar geniş ve düşük empedanslıysa o kadar iyi döner; yıldız topraklama ve metal şasi, CM akımını Y kapasiteleri ve şase üzerinden kaynağına geri gönderir. Uzun toprak atlamaları (pigtail) parazitik endüktans ekler ve EMI’yi kötüleştirir.</li>
  </ol>
</div>

<h3>Koruma: arızayı mikrosaniyede yakalamak</h3>
<p>Güç devrelerinde bir kısa devre, anahtarı birkaç mikrosaniyede yok edebilir. Bu yüzden koruma katmanları hiyerarşik çalışır:</p>
<div class="key-grid">
  <div><strong>Desatrasyon (DESAT)</strong><span>İletimde V_CE veya V_DS beklenenden yüksekse kısa devre/doğrusal bölge algılanır; sürücü kapıyı yumuşakça kapatır (soft turn-off). Birkaç µs içinde tepki verir.</span></div>
  <div><strong>Akım sınırı</strong><span>Şönt veya akım sensörüyle periyot periyot tepe akım sınırlanır. Aşırı akımda darbe genişliği kısaltılır; dönüştürücü akım kaynağına dönüşür.</span></div>
  <div><strong>Aşırı gerilim</strong><span>TVS diyotları, varistörler (MOV) ve aktif kenetleme gerilim sıçramalarını sınırlar. Enerji emme kapasitesi ve tekrar sayısı belirtilmelidir.</span></div>
  <div><strong>Ani akım ve sigorta</strong><span>NTC/ön direnç kondansatör şarjını sınırlar; sigortanın erime I²t değeri yarı iletkenin kısa devre dayanımıyla koordine edilir.</span></div>
  <div><strong>Sıcaklık</strong><span>NTC/PTC termistör, sıcaklık sensörü ve termal kapatma. Sürücü ve MCU sıcaklık arızasını raporlar; PSU fan arızasında gücü derate eder.</span></div>
  <div><strong>Fonksiyonel güvenlik</strong><span>ISO 26262 (otomotiv, ASIL), IEC 61508 (endüstriyel, SIL) kapsamında arıza modları analiz edilir; aktif kısa devre (ASC) gibi güvenli durumlar tanımlanır.</span></div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — I²t koordinasyonu ve arıza enerjisi</h4>
  <ol>
    <li>Bir kısa devrede akım 3 µs içinde 0’dan 500 A’ye doğrusal yükseliyor ve desatrasyon bu süre sonunda anahtarı kapatıyor. Akım rampalı olduğundan <span class="inline-math">$I^2t=\int i^2 dt \approx I_{\text{tepe}}^2\,t_f/3 = 500^2\times3\times10^{-6}/3=0{,}25\ \mathrm{A^2s}$</span>.</li>
    <li>Sigorta 5 ms’de 300 A’da atıyor olsa aynı arızada <span class="inline-math">$I^2t\approx300^2\times0{,}005\approx450\ \mathrm{A^2s}$</span> mertebesinde enerji geçirir; yarı iletken bunu kaldıramaz. Bu yüzden sigorta yalnızca yedek (backup) korumadır; hızlı elektronik koruma şarttır.</li>
    <li>Tekrarlanan kısa devre testlerinde anahtarın veri sayfasındaki kısa devre dayanım süresi (örneğin <span class="inline-math">$10\ \mu\mathrm{s}$</span>) ve maksimum bağlantı sıcaklığı aşılmamalıdır. Koruma devresinin algılama gecikmesi, sürücü yayılma gecikmesi ve yumuşak kapanma süresi birlikte hesaplanır.</li>
  </ol>
</div>

<h3>Güvenilirlik: ömür yorulma ile ölçülür</h3>
<div class="fcard">
  <span class="flabel">GÜVENİLİRLİK ÖLÇÜTLERİ</span>
  <div class="fmath">$$\text{FIT}=\frac{\text{arıza sayısı}\times10^9}{\text{toplam cihaz-saati}},\qquad MTBF=\frac{10^9}{\sum \text{FIT}},\qquad t_{\text{ömür}}(T_2)=t_{\text{ömür}}(T_1)\cdot 2^{-(T_2-T_1)/10\,^\circ\mathrm{C}}$$</div>
  <p>Arrhenius kuralı (her 10 °C artışta hızın iki katına çıkması) kimyasal bozulmalar için yaklaşık bir üst kuraldır. Güç çevrimlerinde ise lehim, bağ teli ve çip altı bağlantılar termal genleşme farkıyla yorulur; Coffin-Manson ilişkisi ömür çevrim sayısını sıcaklık salınımıyla ölçekler: <span class="inline-math">$N_f\propto(\Delta T_j)^{-m}$</span>, lehim için <span class="inline-math">$m\approx2\text{–}3$</span>.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — FIT, MTBF ve güç çevrimi ömrü</h4>
  <ol>
    <li>Bir dönüştürücüde 20 kritik bileşenin her biri 10 FIT olsun; toplam <span class="inline-math">$\sum FIT=200$</span>, <span class="inline-math">$MTBF=10^9/200=5\times10^6\ \mathrm{saat}$</span> (yaklaşık 570 yıl, sürekli çalışmada).</li>
    <li>Bağlantı sıcaklığı 85 °C’den 105 °C’ye çıkan bir elektrolitik kondansatörün ömrü Arrhenius kuralıyla <span class="inline-math">$2^{-20/10}=1/4$</span>’üne iner: 10 yıl yerine 2,5 yıl.</li>
    <li>Bir IGBT modülü <span class="inline-math">$\Delta T_j=60\ \mathrm{K}$</span> ile 100.000 çevrim dayanıyorsa, <span class="inline-math">$m=2{,}5$</span> ve <span class="inline-math">$\Delta T_j=90\ \mathrm{K}$</span> için <span class="inline-math">$N_f\approx100\,000\times(60/90)^{2{,}5}=100\,000\times0{,}363=36\,300$</span> çevrim. Sıcaklık salınımını 10 K azaltmak ömrü belirgin uzatır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> EMI filtresinde X ve Y kondansatörlerinin yerini karıştırmak: Y kondansatörü hattan hatta bağlanırsa yüksek darbe gerilimine dayanmaz ve güvenlik riski doğurur; X kondansatörü toprağa bağlanırsa yeterli darbe dayanımı olmayabilir ve kaçak akım sınırları aşılır. Bir diğer ölümcül hata, sigortayı yarı iletkenin hızlı kısa devre koruması sanmaktır; sigorta korur ama anahtar ölmeden önce değil. Güvenilirlikte ise yalnızca “oda sıcaklığı ömrü”ne bakmak; gerçek ömür güç çevrimi sayısı ve sıcaklık salınımıyla belirlenir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> EMI ön uyumluluk testleri LISN, akım probu ve spektrum analizörüyle laboratuvarda yapılabilir; ancak nihai uygunluk akredite bir laboratuvarda standardsal düzeneğe göre ölçülür. Anahtarlama kaynaklı gürültüyü görmek için osiloskopta yüksek bant genişliği ve kısa toprak yayı (ground spring) kullanın; uzun toprak kablosu probun kendi halkalanmasını ölçer. Yüksek gerilim altında güvenilirlik testleri (HALT/HAST, güç çevrimi) yetkili laboratuvarda yapılmalı; test odasında enerji izolasyonu, deşarj ve sıcak yüzey koruması olmadan güç çevrimi denemeyin.
</div>
`;
