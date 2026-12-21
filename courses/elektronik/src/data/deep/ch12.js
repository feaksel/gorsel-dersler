export default String.raw`
<h3>Breadboard’dan PCB’ye geçiş</h3>
<p>Breadboard, deliklerin altındaki yaylı kliplerle hızlı prototip kurmaya yarar. Her sütundaki beş delik birbirine bağlıdır; orta oluk DIP entegrenin iki sırasını ayırır. Delik adımı 2,54 mm (0,1 inç) standarttır. Ancak breadboard yüksek frekanslı ve hassas devreler için uygun değildir: kliplerin temas direnci onlarca miliohm ile dalgalanır, uzun atlama kabloları anten gibi davranır ve parazit kapasitesi ekler. PCB ise bakır izleri, pad’leri ve toprak düzlemiyle hem tekrarlanabilir hem de elektriksel olarak öngörülebilir bir yapı sunar.</p>

<div class="fcard">
  <span class="flabel">PCB PARAZİTLERİ VE EMPEDANS</span>
  <div class="fmath">$$L_{iz}\approx1\ \text{nH/mm},\qquad L_{via}\approx1\ \text{nH},\qquad Z_C=\frac{1}{2\pi fC},\qquad X_L=2\pi fL$$</div>
  <p>Bir milimetre iz yaklaşık 1 nH endüktans taşır; 10 MHz’de 1 cm izin reaktansı <span class="inline-math">$2\pi\cdot10^7\cdot10\ \text{nH}\approx0{,}63\ \Omega$</span>’dur. Yüz megahertzde ise 1 cm izin reaktansı <span class="inline-math">$6{,}3\ \Omega$</span> eder; bu yüzden yüksek frekansta izin kısalığı belirleyicidir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Dekuplaj empedansı</h4>
  <ol>
    <li>Yüz nanofaradlık seramik kondansatörün 10 MHz’deki kapasitif reaktansı: <span class="inline-math">$X_C=1/(2\pi\cdot10^7\cdot100\times10^{-9})=0{,}159\ \Omega$</span>.</li>
    <li>On mikrofaradlık kondansatörün 100 kHz’deki reaktansı: <span class="inline-math">$X_C=1/(2\pi\cdot10^5\cdot10\times10^{-6})=0{,}159\ \Omega$</span>.</li>
    <li>Aynı 100 nF kondansatör 100 Hz’de <span class="inline-math">$15{,}9\ \text{k}\Omega$</span> gösterir; yani alçak frekans dalgalanmasını tek başına süzemez, büyük kondansatör gerekir.</li>
    <li>Bu yüzden her entegrenin yanına 100 nF seramik ve biraz uzağa 10 µF bulk kondansatör koyulur; ikisi paralel çalışarak geniş bant düşük empedans sağlar.</li>
  </ol>
</div>

<h3>Lehimleme: metalurji, ısı ve güvenilirlik</h3>
<p>Lehim, yalnızca mekanik tutkal değil, bakır pad ile bileşen bacağı arasında ara metalik bağ oluşturan bir alaşımdır. Kalay-kurşun ötektik lehimi (Sn63Pb37) 183 °C’de erir; kurşunsuz SAC305 alaşımı 217–220 °C civarında erir. İyi bir lehim parlak, içbükey (konik) ve ıslak görünür; soğuk lehim mat, grenli ve çatlaklıdır. Havya ucu kalaylı lehimde 320–350 °C, kurşunsuzda 350–380 °C tutulur. Önce pad ve bacak birlikte ısıtılır, lehim beslenir ve hemen çekilir; uzun ısıtma pad’i kaldırır, aşırı lehim köprü oluşturur.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — Lehim ısı bütçesi ve güvenlik</h4>
  <ol>
    <li>Otuz vatlık bir havyanın ucuna 2 saniyede aktardığı enerji en fazla <span class="inline-math">$30\ \text{W}\cdot2\ \text{s}=60\ \text{J}$</span>’dür; bunun küçük bir kısmı ekleme gider, çoğu havya ucunda ve havada dağılır.</li>
    <li>Kurşunsuz lehimin erime sıcaklığı daha yüksek olduğundan uç sıcaklığı 30–50 °C artırılır; ancak 400 °C üzeri uç oksitlenir ve flux çok hızlı tükenir.</li>
    <li>Parlak olmayan, yuvarlak ve yüzeye yayılmayan lehim soğuk lehimdir; mekanik olarak tutsa bile temas direnci yüksek ve uzun vadede kopkandır.</li>
    <li>Kurşun ve flux dumanı sağlığa zararlıdır; havada asılı partiküllere karşı duman emici, eldiven ve gözlük kullanılır, lehim sonrası eller yıkanır.</li>
  </ol>
</div>

<h3>Toprak, decoupling ve sinyal bütünlüğü</h3>
<p>Dijital bir entegre her anahtarlandığında besleme akımını kısa darbeler halinde çeker. Bu darbeleri besleme izinin endüktansı karşılamaya çalışırsa gerilim çökmeleri ve toprak sıçramaları doğar. Yerel decoupling kondansatörü, darbe akımını kısa bir döngüden sağlar. Döngü alanı ne kadar küçükse endüktans o kadar azdır; bu yüzden kondansatörün gövdesi değil, bağlantı yolu önemlidir. Toprak düzlemi kesintisiz tutulur, yüksek hızlı sinyaller dönüş yolunun hemen üstünde kalır, analog ve dijital topraklar tek noktada birleştirilir. Yıldız topraklama, diferansiyel ölçüm ve Kelvin bağlantısı, toprak düşüşlerinin hassas ölçümü bozmasını engeller.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kelvin akım ölçümü</h4>
  <ol>
    <li>On miliohm’luk bir şönt direncten 1 A akım geçiyor; duyarlı gerilim <span class="inline-math">$V=I\cdot R=10\ \text{mV}$</span>’tur.</li>
    <li>Akım yolu üzerindeki 2 mm’lik bakır izin direnci yaklaşık <span class="inline-math">$0{,}5\ \text{m}\Omega$</span> olsa bile bu, ölçüme <span class="inline-math">$0{,}5\ \text{mV}$</span> yani yüzde 5 hata ekler.</li>
    <li>Kelvin bağlantısında ölçüm izleri pad’in iç kenarlarından ayrı çekilir; içlerinden akım akmadığı için bu hata ortadan kalkar.</li>
    <li>Aynı mantıkla akım ölçüm direncini toprak düzleminden bağımsız bir yoldan okumak gerekir.</li>
  </ol>
</div>

<h3>Termal yönetim ve ölçüm</h3>
<p>Bir güç elemanının birleşim sıcaklığı, harcanan güç ile termal direncin çarpımı kadar ortamın üzerine çıkar. PCB’de bakır alan genişletmek, termal via dizileriyle ısıyı alt düzleme taşımak ve hava akışını doğru yönlendirmek termal direnci belirgin düşürür. Ölçüm tarafında multimetre yavaş DC değerleri ve dirençleri yüksek doğrulukla ölçer; osiloskop ise dalga şekli, kenar süresi ve geçici olayları gösterir. On katlı prob 10 MΩ ve yaklaşık 12 pF yük getirir; 1× probun kapasitesi daha yüksek ve bant genişliği daha düşüktür. Bir osiloskobun yükselebileceği en kısa kenar süresi yaklaşık <span class="inline-math">$t_r\approx0{,}35/BW$</span>’dir; 100 MHz cihaz için bu 3,5 ns’dir.</p>

<div class="fcard">
  <span class="flabel">TERMAL VE ÖLÇÜM BAĞINTILARI</span>
  <div class="fmath">$$T_j=T_a+P_D\theta_{JA},\qquad t_r\approx\frac{0{,}35}{BW},\qquad Z_{probe}=10\ \text{M}\Omega\parallel12\ \text{pF}\ (\text{10×})$$</div>
  <p>Termal via dizisi ve geniş bakır alan <span class="inline-math">$\theta_{JA}$</span>’yı düşürür. Ölçüm probu devreye paralel kapasite ve direnç eklediğinden yüksek empedanslı devrelerde ölçümün kendisi devreyi değiştirir.</p>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Decoupling kondansatörünü entegreden santimetrelerce uzağa koymak, toprak düzlemini sinyal yollarıyla kesmek ve yüksek frekanslı dönüş akımını dar bir köprüden geçirmek gürültü ve EMI üretir. Breadboard üzerinde yüksek akım hattını ince atlama kablosuyla taşımak gerilim düşümü ve ısınma yapar. Lehimde “daha fazla lehim daha iyi tutar” sanmak köprüleri ve soğuk bağlantıları gizler. ESD’ye duyarlı parçalara çıplak elle dokunmak, bileklik takmamak ve topraklanmamış havya kullanmak sessiz hasarlar bırakabilir. Osiloskopla ölçüm yaparken probun toprak klipsini rastgele bir noktaya değil devrenin toprağına bağlamak gerekir; aksi hâlde kısa devre oluşur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Çalışmayan bir kartı onarırken sistematik ilerleyin: önce besleme raylarını ve akım tüketimini ölçün, sonra önyargı noktalarını, ardından sinyal yolunu kademe kademe izleyin. Isınan parça kısa devreye, soğuk kalan bölge kopuk bağlantıya işaret eder; ancak termal kamera olmadan parmakla teşhis dışında termokupl veya IR termometre kullanmak daha güvenlidir. Hata avında böl-ve-yönet yöntemi, sinyal enjeksiyonu ve bilinen iyi bir kartla karşılaştırma en hızlı yollardır. Kartı ilk kez enerjilendirirken akım sınırlı kaynak kullanmak ve duman/ısı belirtisinde hemen kesmek, çoğu zaman birden çok parçanın yanmasını önler.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> IPC-2221A <em>Generic Standard on Printed Board Design</em>; IPC-A-610 <em>Acceptability of Electronic Assemblies</em>; IPC J-STD-001 lehimleme standardı; IPC-7351 pad kütüphanesi; Henry Ott, <em>Electromagnetic Compatibility Engineering</em>; Howard Johnson &amp; Martin Graham, <em>High-Speed Digital Design</em>; ANSI/ESD S20.20 ESD kontrol programı; Tektronix <em>ABCs of Probes</em>.</p>
`;
