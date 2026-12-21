export default String.raw`
<h3>İdeal op-amp: iki kurala indirgenen bir soyutlama</h3>
<p>Operasyonel yükselteç, yüksek açık çevrim kazancına sahip diferansiyel bir yükselteçtir. İdeal modelde açık çevrim kazancı sonsuz, giriş direnci sonsuz, çıkış direnci sıfır ve bant genişliği sonsuz varsayılır. Negatif geri besleme kurulduğunda bu soyutlama iki günlük kurala dönüşür: girişler arasındaki gerilim sıfırdır (<span class="inline-math">$V_+=V_-$</span>, sanal kısa devre) ve giriş terminallerine akım akmaz (<span class="inline-math">$I_+=I_-=0$</span>). Bu kurallar, gerçek op-amp’ın çok yüksek kazancının ve giriş direncinin bir sonucudur; geri besleme yoksa sanal kısa devre de olmaz ve cihaz karşılaştırıcı gibi davranır.</p>

<div class="fcard">
  <span class="flabel">ALTIN KURALLAR VE TEMEL DEVRELER</span>
  <div class="fmath">$$V_-=V_+,\quad I_-=I_+=0,\qquad A_{inv}=-\frac{R_f}{R_{in}},\qquad A_{noninv}=1+\frac{R_f}{R_g}$$</div>
  <p>Eviren toplayıcı <span class="inline-math">$V_{out}=-R_f\sum_i V_i/R_i$</span>; fark alıcı <span class="inline-math">$V_{out}=(R_f/R_{in})(V_2-V_1)$</span>; integral alıcı <span class="inline-math">$V_{out}(t)=-\frac{1}{RC}\int V_{in}\,dt$</span>’tir. Bu devrelerin tamamı sanal toprak veya sanal kısa devre varsayımıyla türetilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Eviren yükselteç ve doyum</h4>
  <ol>
    <li><span class="inline-math">$R_f=22\ \text{k}\Omega$</span>, <span class="inline-math">$R_{in}=2{,}2\ \text{k}\Omega$</span>: <span class="inline-math">$A_v=-22/2{,}2=-10$</span>.</li>
    <li><span class="inline-math">$V_{in}=0{,}5\ \text{V}$</span> için <span class="inline-math">$V_{out}=-5{,}00\ \text{V}$</span>; giriş direnci <span class="inline-math">$2{,}2\ \text{k}\Omega$</span>’dur.</li>
    <li><span class="inline-math">$\pm12\ \text{V}$</span> beslemede gerçek 741 çıkışı rayların yaklaşık 1,3 V içinde doyuma girer; <span class="inline-math">$V_{in}=1{,}5\ \text{V}$</span> için ideal <span class="inline-math">$-15\ \text{V}$</span> istense de çıkış yaklaşık <span class="inline-math">$-10{,}5\ \text{V}$</span>’ta kırpılır.</li>
    <li>Sanal toprak düğümü eksi girişte 0 V’ta kalır; giriş akımı <span class="inline-math">$0{,}5/2{,}2\ \text{k}\Omega=0{,}227\ \text{mA}$</span>, tamamı geri besleme direncinden akar.</li>
  </ol>
</div>

<h3>Evirmeyen, toplayıcı, fark alıcı</h3>
<p>Evirmeyen düzenin girişi doğrudan op-amp’ın yüksek dirençli artı ucuna verilir; bu yüzden giriş direnci çok yüksektir ve sinyal fazı korunur. Eviren toplayıcı, sanal toprağa birden çok girişin kendi dirençleriyle akmasını sağlar; her giriş diğerlerinden bağımsız olarak ağırlıklandırılır. Fark alıcı ise iki girişin farkını yükseltir; ancak dört direncin oranı tam eşleşmezse ortak mod sinyali çıkışa sızar. Enstrümantasyon yükselteci üç op-amp ve tek bir kazanç direnciyle bu sorunu çözer ve sensör köprüleri, EKG gibi düşük seviyeli uygulamalarda kullanılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — Eviren toplayıcı</h4>
  <ol>
    <li><span class="inline-math">$R_f=10\ \text{k}\Omega$</span>, <span class="inline-math">$R_1=10\ \text{k}\Omega$</span>, <span class="inline-math">$V_1=2\ \text{V}$</span>; <span class="inline-math">$R_2=20\ \text{k}\Omega$</span>, <span class="inline-math">$V_2=1\ \text{V}$</span>.</li>
    <li>Giriş akımları: <span class="inline-math">$I_1=2/10\ \text{k}\Omega=0{,}20\ \text{mA}$</span>, <span class="inline-math">$I_2=1/20\ \text{k}\Omega=0{,}05\ \text{mA}$</span>.</li>
    <li>Toplam akım <span class="inline-math">$0{,}25\ \text{mA}$</span>; çıkış <span class="inline-math">$V_{out}=-10\ \text{k}\Omega\cdot0{,}25\ \text{mA}=-2{,}50\ \text{V}$</span>.</li>
    <li>İkinci girişin ağırlığı birincinin yarısı kadardır; dirençler değiştirilerek ağırlıklı toplam tasarlanır.</li>
  </ol>
</div>

<h3>İntegral ve türev</h3>
<p>Geri besleme koluna kondansatör koymak zaman alanında integral almaya karşılık gelir. Eviren integral alıcıda giriş direnci üzerinden gelen sabit akım kondansatörü doğrusal olarak şarj eder; çıkış <span class="inline-math">$-V_{in}/(RC)$</span> eğimiyle rampa yapar. Kare dalga girişi üçgen dalgaya, sinüs girişi kosinüse dönüşür. Girişe kondansatör, geri beslemeye direnç konursa türev alıcı elde edilir; çıkış girişin değişim hızıyla orantılıdır. Türev alıcı yüksek frekanslı gürültüyü büyüttüğü için pratikte girişe küçük bir seri direnç eklenir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — İntegral ve türev</h4>
  <ol>
    <li><span class="inline-math">$R=10\ \text{k}\Omega$</span>, <span class="inline-math">$C=10\ \text{nF}$</span>: <span class="inline-math">$RC=100\ \mu\text{s}$</span>.</li>
    <li>Girişe <span class="inline-math">$+1\ \text{V}$</span> sabit uygulanırsa çıkış eğimi <span class="inline-math">$-1/(100\ \mu\text{s})=-10\ \text{kV/s}$</span>, yani <span class="inline-math">$-10\ \text{V/ms}$</span>’dir.</li>
    <li>Bir milisaniye sonunda ideal çıkış <span class="inline-math">$-10\ \text{V}$</span>’tur; <span class="inline-math">$\pm12\ \text{V}$</span> beslemede doyum sınırı yaklaşık <span class="inline-math">$-10{,}5\ \text{V}$</span> olduğundan hemen kırpılmaya başlar.</li>
    <li>Türev alıcıda aynı RC ile <span class="inline-math">$1\ \text{kHz}$</span>’lik <span class="inline-math">$1\ \text{V}$</span> tepe sinüsün çıkış genliği <span class="inline-math">$\omega RC\cdot V_p=2\pi\cdot1000\cdot100\ \mu\text{s}\cdot1=0{,}628\ \text{V}$</span>, fazı 90° ileridedir.</li>
  </ol>
</div>

<h3>Karşılaştırıcı, Schmitt trigger ve gerçek op-amp sınırları</h3>
<p>Geri besleme olmadan op-amp karşılaştırıcı olur: fark pozitifse çıkış pozitif raya, negatifse negatif raya yapışır. Giriş gürültüsü eşik civarında titriyorsa çıkış hızla zıplar; buna çözüm pozitif geri besleme ekleyerek Schmitt trigger yapmaktır. Pozitif geri besleme iki ayrı eşik oluşturur: üst eşik <span class="inline-math">$V_{TH}=+V_{sat}R_1/(R_1+R_2)$</span>, alt eşik <span class="inline-math">$V_{TL}=-V_{sat}R_1/(R_1+R_2)$</span>. Gerçek op-amp’larda kazanç-bant çarpımı, slew hızı, giriş ofseti, ortak mod aralığı ve çıkış akımı sınırları tasarımı belirler. 741’in yaklaşık 1 MHz kazanç-bant çarpımı ve 0,5 V/µs slew hızı, yüksek hızlı uygulamalarda yerini TL072, OPA serisi veya CMOS raylı op-amp’lara bırakmıştır.</p>

<div class="worked">
  <h4>Çözümlü örnek 4 — Schmitt trigger eşikleri</h4>
  <ol>
    <li><span class="inline-math">$V_{sat}=\pm10\ \text{V}$</span>, <span class="inline-math">$R_1=1\ \text{k}\Omega$</span> (toprak), <span class="inline-math">$R_2=9\ \text{k}\Omega$</span> (çıkıştan artı girişe).</li>
    <li>Üst eşik: <span class="inline-math">$V_{TH}=+10\cdot1/(1+9)=+1\ \text{V}$</span>; alt eşik <span class="inline-math">$-1\ \text{V}$</span>.</li>
    <li>Histerezis genişliği <span class="inline-math">$2\ \text{V}$</span>’tur; giriş bu bant içinde kaldıkça çıkış değişmez.</li>
    <li>Gürültü tepe değeri 1 V’un altındaysa yanlış tetikleme olmaz; yavaş ve gürültülü sensör sinyalleri temiz kare dalgaya çevrilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Sanal toprak kuralını geri besleme yokken de uygulamak: karşılaştırıcıda girişler eşit değildir ve op-amp raylara çakılır. İkinci yaygın hata, çıkışın besleme rayına kadar sallanacağını sanmaktır; 741 gibi klasik op-amp’larda çıkış raylara 1–2 V kala doyuma girer. Ayrıca giriş sinyalini ortak mod aralığının dışına çıkarmak, faz tersinmesine ve kilitlenmeye yol açabilir. Yüksek kazançlı integral devresinde DC yol olmadığından küçük ofset gerilimi bile çıkışı raya oturtur; pratikte paralel büyük bir direnç veya periyodik sıfırlama anahtarı gerekir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Op-amp devresini beslerken dekuplaj kondansatörlerini (100 nF seramik) besleme bacaklarının hemen yanına koymak zorunludur; yoksa yüksek frekanslı salınımlar ve osiloskopta görülen garip zırlamalar kaçınılmaz olur. Probla sanal toprağı ölçmek devreyi bozmaz, ancak prob kapasitesi integral alıcıda eğriyi etkileyebilir. Slew hızı sınırı, büyük genlikli yüksek frekanslı çıkışta sinüsü üçgene çevirir; gerekli slew hızı <span class="inline-math">$SR\ge2\pi f V_p$</span> ile kontrol edilir.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Sedra &amp; Smith, <em>Microelectronic Circuits</em> (8. baskı) Bölüm 2, 9–11; TI μA741 veri sayfası (SLOS094); Analog Devices <em>Op Amp Applications Handbook</em>; TI SLOA011 / SBOA092 uygulama notları; IEEE Std 315 semboller.</p>
`;
