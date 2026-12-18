export default String.raw`
<h3>PCB’de akım nereye döner?</h3>
<p>Bir izden akan akım kaynağına mutlaka bir yoldan dönmek zorundadır. Doğru akımda ve düşük frekansta en düşük <strong>dirençli</strong> yol, yani geometrik olarak en kısa yol seçilir. Yüksek frekansta ise en düşük <strong>endüktanslı</strong> yol kazanır; bu yol genellikle sinyal izinin hemen altındaki referans düzlemidir. Dönüş akımı izin altında yoğunlaşır, izin dışına doğru hızla azalır ve gidiş–dönüş manyetik alanları neredeyse tamamen söner. Bu yüzden sinyal bütünlüğü ile EMC aynı madalyonun iki yüzüdür: dönüş yolu iyi tasarlanmış bir kart hem temiz çalışır hem az ışır.</p>
<p>Toprak düzleminde bir yarık veya boşluk varsa, dönüş akımı bu kesintinin etrafından dolaşmak zorunda kalır. Halka alanı büyür, endüktans ve empedans süreksizliği artar; hem ışıma çoğalır hem komşu izlere karşı konuşma (crosstalk) yükselir. Katman değiştiren bir iz ise dönüş akımını da yanında taşımak zorundadır: sinyal viasının hemen yanına konan bir toprak viası bu geçişi kısa ve düşük endüktanslı yapar.</p>

<h3>Katman yığını ve referans düzlemleri</h3>
<p>Dört katmanlı bir kart, EMC açısından iki katmana göre büyük bir sıçrama sağlar. Yaygın yığın <strong>SIG–GND–PWR–SIG</strong> sırasıdır: her sinyal katmanı bir düzleme komşudur ve dönüş akımı hemen yanındaki düzlemde akar. Dış katmanlardaki hatlar <strong>mikroşerit</strong> (alanın bir kısmı havada), iç katmanlardaki hatlar <strong>şerit hat</strong> (iki düzlem arasında hapsolmuş, daha iyi ekranlanmış) olur. Güç düzlemini kart kenarından dielektrik kalınlığının 20 katı kadar içeri çekmek (20H kuralı) kenardan sızan alanı azaltır. Kart kenarı boyunca toprak düzlemlerini diken <strong>dikiş viasları</strong> kenar ışımasını sınırlar. Konnektörler kenara yakın, dönüş bağlantıları kısa yerleştirilir.</p>

<h3>Decoupling ve kapasitör öz-rezonansı</h3>
<p>Bir entegre anahtarlama anında kısa süreli akım çeker. Bu akım besleme düzleminden yeterince hızlı gelmezse gerilim çöker ve gürültü karta yayılır. Decoupling kapasitörü bu akımı yerinde depolar; ama yalnızca <strong>bağlantı halkası</strong> küçükse. Kapasitörün lehim pedleri, viası ve düzleme inişi ek endüktans (ESL) katar. Bir kapasitörün empedansı:</p>
$$ Z_C(f) = \sqrt{R_{\text{ESR}}^2 + \left(2\pi f L_{\text{ESL}} - \frac{1}{2\pi f C}\right)^2} $$
<p>Kapasitör, kendi kendine rezonans frekansı $f_r = 1/(2\pi\sqrt{L_{\text{ESL}}C})$ altında kapasitif, üstünde endüktif davranır. Bu yüzden geniş bant decoupling için farklı değerlerde kapasitörler paralel kullanılır ve her biri mümkün olduğunca hedef pine yakın yerleştirilir. Ferrit boncuk ise güç rayları arasında yüksek frekanslı gürültüyü ayırmak için kullanılır. Analog, dijital ve RF bölümler düzlem üzerinde ayrı bölgelerde tutulur.</p>

<div class="worked">
  <h4>Çözümleme 1 — Kapasitörlerin öz-rezonansı</h4>
  <ol>
    <li>$10\ \mu\text{F}$, $L_{\text{ESL}} = 1\ \text{nH}$: $f_r = 1/(2\pi\sqrt{10^{-9}\times10^{-5}}) = 1/(2\pi\times10^{-7}) \approx 1{,}59\ \text{MHz}$.</li>
    <li>$100\ \text{nF}$, $L_{\text{ESL}} = 0{,}5\ \text{nH}$: $f_r = 1/(2\pi\sqrt{0{,}5\times10^{-9}\times10^{-7}}) \approx 22{,}5\ \text{MHz}$.</li>
    <li>$1\ \text{nF}$, $L_{\text{ESL}} = 0{,}3\ \text{nH}$: $f_r \approx 290{,}6\ \text{MHz}$. Bu üçlü paralel kullanıldığında geniş bantta düşük empedans elde edilir.</li>
    <li>Aynı $100\ \text{nF}$ kapasitör 5 mm uzunluğunda bir izle bağlanırsa ek $L \approx 5\ \text{nH}$ gelir; toplam 5,5 nH ile $f_r$ yaklaşık 6,8 MHz’e düşer. Yerleşimin neden kritik olduğu açıktır.</li>
  </ol>
</div>

<h3>3W kuralı, saat sinyalleri ve kenar ışıması</h3>
<p>Komşu izler arasındaki karışma, izlerin paralel koştuğu uzunluk ve kenar hızıyla artar, aralarındaki mesafeyle azalır. <strong>3W kuralı</strong> iz merkezleri arasındaki mesafeyi iz genişliğinin en az üç katı yapmayı söyler; ideal $1/d$ azalımıyla bu yaklaşık $20\log_{10}3 \approx 9{,}5\ \text{dB}$ (pratikte “%70 azalma” olarak anılan) bir iyileşme demektir. Kritik hatlarda 10W’a kadar çıkılır; araya topraklanmış koruma izi ve vias konabilir.</p>
<p>Saat sinyalleri EMC’nin en inatçı kaynaklarındandır; keskin kenarları yüzlerce harmonik üretir. Saat izini kısa tutmak, bir düzlem üzerinde yürütmek, kart kenarından ve konnektörden uzaklaştırmak, kaynak ucuna seri sonlandırma direnci eklemek ve kristali koruma toprağıyla çerçevelemek temel önlemlerdir. Yayılı spektrum saati harmoniklerin tepe enerjisini birkaç kanala yayarak tepe ölçümünü düşürebilir; ancak komşu bantlarda gürültü tabanını yükselttiği için her sistemde uygun olmayabilir ve ölçümle doğrulanmalıdır.</p>

<div class="worked">
  <h4>Çözümleme 2 — 3W ve 10W aralığı</h4>
  <ol>
    <li>İz genişliği $W = 0{,}15\ \text{mm}$ ise 3W kuralı merkezden merkeze en az $0{,}45\ \text{mm}$ (kenardan kenara $0{,}30\ \text{mm}$ boşluk) ister.</li>
    <li>1W aralığa göre ideal karışma azalması: $20\log_{10}(3) \approx 9{,}5\ \text{dB}$; 10W’da $20\log_{10}(10) = 20\ \text{dB}$.</li>
    <li>Paralel koşu uzunluğu yarıya indirilirse karışma da yaklaşık 6 dB azalır. Yani mesafe ve uzunluk birlikte düşünülmelidir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümleme 3 — Decoupling bağlantı endüktansı</h4>
  <ol>
    <li>100 nF kapasitör pine 1 mm mesafede, tek via ile bağlanırsa toplam ek endüktans yaklaşık 1 nH olsun. 100 MHz’de empedansı: $X = 2\pi f L = 2\pi\times10^{8}\times10^{-9} \approx 0{,}63\ \Omega$.</li>
    <li>Aynı kapasitör 6 mm uzunluğunda ince bir izle bağlanırsa ek endüktans yaklaşık 6 nH olur; 100 MHz’de $X \approx 3{,}77\ \Omega$.</li>
    <li>Aradaki fark $20\log_{10}(6) \approx 15{,}6\ \text{dB}$’dir: yalnızca birkaç milimetrelik yerleşim farkı, kapasitörün yüksek frekans performansını belirgin biçimde değiştirir. Bu yüzden kapasitör pedi doğrudan toprak viasına ve mümkün olduğunca kısa bir bağlantıyla pine bağlanır.</li>
  </ol>
</div>

<h3>Sık karşılaşılan PCB hataları</h3>
<ul>
  <li>Yüksek hızlı izin altındaki toprak düzleminde yarık bırakmak veya düzlemi bölmek.</li>
  <li>Decoupling kapasitörünü pine yakın koymamak, viası uzun ve ince tutmak.</li>
  <li>Kart kenarına paralel uzun saat izi yürütmek, konnektörün hemen yanından geçirmek.</li>
  <li>Katman değiştirirken dönüş viası bırakmamak.</li>
  <li>Güç düzlemini kart kenarına kadar uzatıp kenar ışımasını artırmak.</li>
  <li>Diferansiyel çiftlerde simetriyi ve eş uzunluğu bozmak.</li>
</ul>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Toprak düzlemini bölmek gürültüyü izole eder sanmak. Bu, dönüş akımını dolambaçlı yola zorlar; halka alanı ve empedans süreksizliği büyür, ışıma ve karışma artar. Analog ve dijital bölgeleri aynı düzlem üzerinde mekânsal olarak ayırmak genellikle daha doğrudur; düzlemi yarmak yerine bileşen yerleşimini ve filtrelemeyi kullanın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Prototip kartta yüksek frekanslı bir tepe gördüğünüzde yakın alan probuyla kartı tarayın: en güçlü alan genellikle ya bir saat izinin konnektöre giden yolunda ya da decoupling halkası büyük bir güç girişinde çıkar. Düzeltme için önce seri direnç ve decoupling yerleşimini, sonra katman/düzlem değişikliklerini düşünün.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley — PCB yerleşimi, dönüş yolları, 3W ve 20H kuralları.</li>
  <li>IPC-2221 / IPC-2141 — baskı devre tasarımı ve iletim hattı temelleri.</li>
  <li>Howard Johnson &amp; Martin Graham, <em>High-Speed Digital Design: A Handbook of Black Magic</em>.</li>
</ul>
`;