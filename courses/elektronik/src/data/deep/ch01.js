export default String.raw`
<h3>Kirchhoff yasaları: yükün ve enerjinin korunumu</h3>
<p>Gustav Kirchhoff’un 1845’te iki yasa olarak derlediği ilkeler, aslında iki korunum yasasının devre diline çevirisidir. Akım yasası (KCL), bir düğümde yükün birikmediğini söyler: giren akımların toplamı çıkan akımların toplamına eşittir. Gerilim yasası (KVL) ise kapalı bir çevrimde elektrik alanının korunumlu olmasından gelir: gerilim kazançları ve düşüşlerinin cebirsel toplamı sıfırdır. İki yasa da doğrusal elemanlarla sınırlı değildir; doğrusal olmayan devrelerde de yön bağımsız geçerlidir.</p>

<div class="fcard">
  <span class="flabel">KCL VE KVL</span>
  <div class="fmath">$$\sum_k I_k=0 \quad\text{(bir düğümde)},\qquad \sum_m V_m=0 \quad\text{(bir çevrimde)}$$</div>
  <p>İşaret kuralı kritik önemdedir: düğümden çıkan akımlar pozitif seçilirse girenler negatif yazılır; çevrimde direnç üzerinde akım yönünde ilerlerken gerilim düşüşü eksi işaret alır.</p>
</div>

<p>Devre analizinde en güvenilir yöntem, bilinmeyen düğüm gerilimlerini referans düğüme göre tanımlayıp her bağımsız düğüm için KCL yazmaktır. <span class="inline-math">$n$</span> düğümlü bir devrede <span class="inline-math">$n-1$</span> bağımsız KCL denklemi vardır; elde edilen iletkenlik matrisi simetrik ve genellikle seyrek olur. Büyük şebekelerde bu yaklaşım bilgisayar tabanlı SPICE çözücülerinin temelidir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Düğüm analizi</h4>
  <ol>
    <li>Düğüm A’ya on iki voltluk kaynaktan altı ohm, altı voltluk kaynaktan üç ohm, toprağa dört ohm bağlı. KCL: <span class="inline-math">$\frac{V_A-12}{6}+\frac{V_A-6}{3}+\frac{V_A}{4}=0$</span>.</li>
    <li>Payda 12’de: <span class="inline-math">$2(V_A-12)+4(V_A-6)+3V_A=0\Rightarrow9V_A=48$</span>.</li>
    <li>Sonuç: <span class="inline-math">$V_A=5{,}333\ \text{V}$</span>.</li>
    <li>Kontrol: düğüm iletkenlik formülü <span class="inline-math">$V_A=\frac{12/6+6/3}{1/6+1/3+1/4}=\frac{4}{0{,}75}=5{,}333\ \text{V}$</span>; iki yöntem aynı sonucu doğrular.</li>
  </ol>
</div>

<h3>Seri-paralel, bölücüler ve yükleme etkisi</h3>
<p>Seri bağlı dirençlerde akım ortaktır ve dirençler toplanır; paralel bağlı dirençlerde gerilim ortaktır ve ters dirençler toplanır. Gerilim bölücü, bu sonucun doğrudan bir uygulamasıdır. Ancak bölücünün çıkışına bir yük bağlandığında, yük direnci alt koldaki dirençle paralel düşer ve çıkış gerilimi beklenenden düşer. Bu yüzden bir bölücüyü tasarlarken yük empedansının en az on katı mertebesinde akım çekecek şekilde direnç seçilir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — Yüklü gerilim bölücü</h4>
  <ol>
    <li>On iki voltluk kaynak, üstte on kiloohm, altta beş kiloohm: yüksüz çıkış <span class="inline-math">$V_{out}=12\cdot\frac{5}{15}=4{,}00\ \text{V}$</span>.</li>
    <li>Çıkışa on beş kiloohm yük bağlanınca alt kol: <span class="inline-math">$5\parallel15=\frac{5\cdot15}{20}=3{,}75\ \text{k}\Omega$</span>.</li>
    <li>Yeni çıkış: <span class="inline-math">$V_{out}=12\cdot\frac{3{,}75}{10+3{,}75}=3{,}273\ \text{V}$</span>.</li>
    <li>Hata yaklaşık yüzde on sekizdir; yükü on kat büyütmek hatayı yüzde iki seviyesine indirir.</li>
  </ol>
</div>

<h3>Thevenin ve Norton eşdeğerleri</h3>
<p>Doğrusal iki uçlu bir ağ, dışarıdan bakıldığında yalnızca iki parametreyle temsil edilebilir: açık devre gerilimi <span class="inline-math">$V_{Th}$</span> ve kaynaklar sıfırlanmışken görülen eşdeğer direnç <span class="inline-math">$R_{Th}$</span>. Bu, connected yük değiştikçe devrenin geri kalanını yeniden çözmek zorunda kalmamak demektir. Norton eşdeğeri ise aynı ağı <span class="inline-math">$I_N=V_{Th}/R_{Th}$</span> akım kaynağı ve paralel <span class="inline-math">$R_{Th}$</span> ile anlatır. Kaynak dönüşümü, Thevenin ile Norton arasında sürekli geçiş sağlar.</p>

<div class="fcard">
  <span class="flabel">THEVENIN / NORTON</span>
  <div class="fmath">$$V_{Th}=V_{oc},\qquad R_{Th}=\frac{V_{oc}}{I_{sc}},\qquad I_L=\frac{V_{Th}}{R_{Th}+R_L}$$</div>
  <p><span class="inline-math">$I_{sc}$</span> çıkış kısa devre akımıdır. Yüke en fazla güç <span class="inline-math">$R_L=R_{Th}$</span> olduğunda aktarılır ve değeri <span class="inline-math">$P_{max}=V_{Th}^2/(4R_{Th})$</span> olur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Thevenin ve maksimum güç</h4>
  <ol>
    <li>On iki voltluk kaynak, altı ohm seri ve üç ohm paralel dirençten oluşan ağın çıkışı yüksüzken üç ohm üzerindeki gerilim: <span class="inline-math">$V_{Th}=12\cdot\frac{3}{6+3}=4\ \text{V}$</span>.</li>
    <li>Kaynak kısa devre edilince uçlardan görülen direnç: <span class="inline-math">$R_{Th}=6\parallel3=2\ \Omega$</span>.</li>
    <li>Altı ohm yük bağlanırsa: <span class="inline-math">$I_L=4/(2+6)=0{,}5\ \text{A}$</span>, <span class="inline-math">$V_L=3\ \text{V}$</span>, <span class="inline-math">$P_L=1{,}5\ \text{W}$</span>.</li>
    <li>Maksimum güç <span class="inline-math">$R_L=2\ \Omega$</span> ile: <span class="inline-math">$P_{max}=4^2/(4\cdot2)=2\ \text{W}$</span>; verim ise yüzde ellidir. Güç sistemlerinde maksimum güç değil yüksek verim hedeflendiği için kaynak direnci yükten çok küçük tutulur.</li>
  </ol>
</div>

<h3>Süperpozisyon</h3>
<p>Doğrusal bir devrede birden çok bağımsız kaynak varsa her kaynağın katkısı ayrı ayrı hesaplanıp toplanabilir. Bir gerilim kaynağı sıfırlanırken kısa devre, bir akım kaynağı sıfırlanırken açık devre yapılır. Bu yöntem özellikle kavramsal olarak aydınlatıcıdır; ancak kaynak sayısı arttıkça düğüm analizine göre daha çok işlem gerektirir. Bağımlı kaynaklar sıfırlanamaz, yerlerinde bırakılır.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Thevenin direncini hesaplarken gerilim kaynağını açık devre yapmak veya akım kaynağını kısa devre etmek klasik hatadır; doğrusu gerilim kaynağı kısa devre, akım kaynağı açık devredir. Bir başka yaygın hata, yüklü bir gerilim bölücünün çıkışını yüksüz oranla hesaplamaktır. Süperpozisyonda ise güç toplanmaz: güç gerilim veya akımın karesiyle orantılı olduğundan doğrusal değildir; güç yalnızca toplam gerilim ve toplam akımdan hesaplanır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Gerçek bir kaynağın Thevenin direncini ölçmenin pratik yolu iki farklı yükte çıkış gerilimini okumaktır: <span class="inline-math">$R_{Th}=(V_{oc}/V_{load}-1)R_L$</span>. Bu ölçüm, regülatör çıkışının yük regülasyonu zayıfsa bunu hemen ortaya çıkarır. Maksimum güç aktarımı teoremi ses ve RF çıkış katlarında empedans uyumu için kullanılır; güç izlerinde ise tellerin ve kaynağın ısınmasını önlemek için düşük kaynak direnci hedeflenir.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Gustav Kirchhoff, <em>Über den Zusammenhang zwischen der Elektricitätsmenge und der elektromotorischen Kraft</em> (1845); MIT OCW 6.002 <em>Circuits and Electronics</em> ders notları; Nilsson &amp; Riedel, <em>Electric Circuits</em> (11. baskı) düğüm analizi ve ağ teoremleri; IEEE Std 315 devre sembolleri; SPICE (Berkeley) temel düğüm analizi ve MNA formülasyonu.</p>
`;
