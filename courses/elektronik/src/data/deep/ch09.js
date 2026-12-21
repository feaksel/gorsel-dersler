export default String.raw`
<h3>Filtre kavramı ve frekans alanı</h3>
<p>Bir filtre, sinyalin bazı frekans bileşenlerini geçirirken diğerlerini zayıflatır. Zaman alanında bu, giriş sinyalinin dürtü yanıtıyla konvolüsyonu demektir; frekans alanında ise transfer fonksiyonu <span class="inline-math">$H(j\omega)$</span> ile çarpmaya karşılık gelir. Transfer fonksiyonunun genliği geçirme bandını ve kesim dikliğini, fazı ise gecikmeyi belirler. Analog tasarımda ilk karar, hangi frekans aralığının korunacağı ve hangi frekansların ne kadar bastırılacağıdır.</p>

<div class="fcard">
  <span class="flabel">BİRİNCİ DERECE RC FİLTRE</span>
  <div class="fmath">$$f_c=\frac{1}{2\pi RC},\qquad H(jf)=\frac{1}{1+j(f/f_c)},\qquad |H|=\frac{1}{\sqrt{1+(f/f_c)^2}},\qquad \phi=-\arctan(f/f_c)$$</div>
  <p>Kesim frekansında genlik <span class="inline-math">$1/\sqrt2$</span> (yaklaşık <span class="inline-math">$-3{,}01\ \text{dB}$</span>) ve faz <span class="inline-math">$-45^\circ$</span>’dir. Kesimin çok üstünde genlik her on kat frekansta yirmi desibel azalır: <span class="inline-math">$-20\ \text{dB/dekad}$</span>.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — RC alçak geçiren hesap</h4>
  <ol>
    <li><span class="inline-math">$R=1\ \text{k}\Omega$</span>, <span class="inline-math">$C=100\ \text{nF}$</span> için <span class="inline-math">$RC=100\ \mu\text{s}$</span>.</li>
    <li><span class="inline-math">$f_c=1/(2\pi\cdot100\ \mu\text{s})=1{,}592\ \text{kHz}$</span>.</li>
    <li><span class="inline-math">$f=10f_c=15{,}92\ \text{kHz}$</span>’de genlik <span class="inline-math">$1/\sqrt{101}\approx0{,}0995$</span>, yani <span class="inline-math">$-20{,}04\ \text{dB}$</span>; faz <span class="inline-math">$-\arctan(10)=-84{,}3^\circ$</span>.</li>
    <li><span class="inline-math">$f=0{,}1f_c$</span>’de genlik <span class="inline-math">$0{,}995$</span> (<span class="inline-math">$-0{,}043\ \text{dB}$</span>) ve faz <span class="inline-math">$-5{,}7^\circ$</span>; geçirme bandı neredeyse düzdür.</li>
  </ol>
</div>

<h3>İkinci derece: LC rezonansı ve Q</h3>
<p>İki enerji depolayan eleman (L ve C) ikinci dereceden bir sistem oluşturur. Seri RLC devresinde rezonans frekansı <span class="inline-math">$f_0=1/(2\pi\sqrt{LC})$</span>’dir; bu frekansta endüktif ve kapasitif reaktanslar eşit büyüklükte ve zıt işaretlidir, devreye yalnızca R kalır. Kalite faktörü <span class="inline-math">$Q=(1/R)\sqrt{L/C}$</span> rezonansın keskinliğini belirler; bant genişliği yaklaşık <span class="inline-math">$BW=f_0/Q$</span>’dur. Yüksek Q seçiciliği artırır ama bileşen toleranslarına ve sıcaklığa duyarlılığı da artırır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — Seri RLC rezonansı</h4>
  <ol>
    <li><span class="inline-math">$L=10\ \mu\text{H}$</span>, <span class="inline-math">$C=100\ \text{nF}$</span>: <span class="inline-math">$\sqrt{LC}=\sqrt{10^{-6}}=10^{-3}\ \text{s}$</span>.</li>
    <li><span class="inline-math">$f_0=1/(2\pi\cdot10^{-3})=159{,}15\ \text{kHz}$</span>.</li>
    <li><span class="inline-math">$R=10\ \Omega$</span>: <span class="inline-math">$\sqrt{L/C}=\sqrt{10^{-6}/10^{-7}}=\sqrt{10}=3{,}162$</span>; <span class="inline-math">$Q=(1/10)\cdot3{,}162=0{,}316$</span>? Doğru hesap: <span class="inline-math">$L/C=10^{-5}/10^{-7}=100$</span>, <span class="inline-math">$\sqrt{100}=10$</span>, <span class="inline-math">$Q=10/10=1$</span>.</li>
    <li>Bant genişliği <span class="inline-math">$159{,}15/1=159{,}15\ \text{kHz}$</span>; <span class="inline-math">$R=1\ \Omega$</span> yapılırsa <span class="inline-math">$Q=10$</span> ve bant <span class="inline-math">$15{,}9\ \text{kHz}$</span>’e daralır.</li>
  </ol>
</div>

<h3>Aktif filtreler: Sallen-Key</h3>
<p>Op-amp ile kurulan aktif filtreler bobinin hacminden ve kayıplarından kurtarır; çıkışı düşük empedanslıdır ve kazanç ayarlanabilir. En yaygın iki kutuplu yapı Sallen-Key’dir. Eşit direnç ve eşit kondansatör seçildiğinde doğal açısal frekans <span class="inline-math">$\omega_0=1/(RC)$</span> olur; kalite faktörü geri besleme devresinin kazancı <span class="inline-math">$K=1+R_f/R_g$</span> tarafından belirlenir: <span class="inline-math">$Q=1/(3-K)$</span>. Kazanç 3’e yaklaştıkça Q sonsuza gider ve devre osilasyona girer; bu yüzden Sallen-Key tasarımında kazanç 3’ün altında tutulur.</p>

<div class="fcard">
  <span class="flabel">SALLEN-KEY (EŞİT R, C)</span>
  <div class="fmath">$$f_0=\frac{1}{2\pi RC},\qquad Q=\frac{1}{3-K},\qquad K=1+\frac{R_f}{R_g},\qquad H(s)=\frac{K}{s^2(RC)^2+sRC(3-K)+1}$$</div>
  <p>Butterworth tepkisi için <span class="inline-math">$Q=1/\sqrt2\approx0{,}7071$</span> ve <span class="inline-math">$K=3-\sqrt2\approx1{,}5858$</span>; <span class="inline-math">$0{,}5\ \text{dB}$</span> Chebyshev için <span class="inline-math">$Q\approx0{,}8637$</span> ve <span class="inline-math">$K\approx1{,}8422$</span>; Bessel için <span class="inline-math">$Q\approx0{,}5774$</span> ve <span class="inline-math">$K\approx1{,}268$</span>.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Butterworth Sallen-Key tasarımı</h4>
  <ol>
    <li><span class="inline-math">$R=10\ \text{k}\Omega$</span>, <span class="inline-math">$C=10\ \text{nF}$</span>: <span class="inline-math">$f_0=1/(2\pi\cdot10^4\cdot10^{-8})=1{,}592\ \text{kHz}$</span>.</li>
    <li>Butterworth için <span class="inline-math">$K=3-\sqrt2=1{,}5858$</span>; <span class="inline-math">$R_f/R_g=K-1=0{,}5858$</span>.</li>
    <li><span class="inline-math">$R_g=10\ \text{k}\Omega$</span> seçilirse <span class="inline-math">$R_f=5{,}858\ \text{k}\Omega$</span> (standart değerlerle 5,6 kΩ + 250 Ω veya dijital potansiyometre).</li>
    <li><span class="inline-math">$f=f_0$</span>’da genlik <span class="inline-math">$K\cdot Q=1{,}5858\cdot0{,}7071=1{,}1213$</span>, yani geçirme bandı kazancına göre tam <span class="inline-math">$-3{,}01\ \text{dB}$</span>’dir.</li>
  </ol>
</div>

<h3>Filtre aileleri ve seçim kriterleri</h3>
<p>Butterworth geçirme bandında en düz genliği verir; yüksek derecelerde kesim dikleşir fakat faz doğrusallığı bozulur. Chebyshev daha düşük dereceyle daha dik kesim sağlar, karşılığında geçirme bandında dalgalanma ve daha kötü geçici yanıt getirir. Bessel ise fazı doğrusala yakın tutarak darbe şeklini korur; osiloskop ve video sinyal zincirlerinde tercih edilir. Elliptik (Cauer) filtre durma bandında sıfırlar koyarak en dik geçişi sağlar. Seçim, uygulamanın genlik düzlüğüne mi, darbe sadakatine mi yoksa seçiciliğe mi öncelik verdiğine bağlıdır.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Sallen-Key’de <span class="inline-math">$Q=1/(3-K)$</span> bağıntısını unutup yüksek kazanç seçmek devreyi osilatöre çevirir. İkinci hata, Chebyshev’in geçirme bandı kazancını 1 sanmaktır: eşit bileşenli Sallen-Key’de DC kazancı <span class="inline-math">$K$</span>’dir ve <span class="inline-math">$0{,}5\ \text{dB}$</span> dalgalanma <span class="inline-math">$K$</span>’ye göre tanımlanır. Ayrıca gerçek op-amp’ın kazanç-bant çarpımı ve slew hızı, yüksek frekanslı filtrelerde ideal op-amp varsayımını geçersiz kılar; filtre kesim frekansı op-amp bant genişliğinin çok altında seçilmelidir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yüksek dereceli bir aktif filtreyi kurarken her kademenin kendi Q ve kazanç değerini kullanmak gerekir; tüm kademelere aynı Butterworth katsayısını vermek eğriyi bozar. Kondansatörlerin toleransı (seramiklerde yüzde 10–20) kesim frekansını doğrudan kaydırır; hassas filtrelerde yüzde 1–2 C0G kondansatör ve yüzde 0,1 direnç kullanılır. Bode ölçümünde sinyal jeneratörünün genliği sabit tutulmalı, osiloskop probu çıkış yükünü hesaba katmalıdır; ayrıca toprak döngüsü kaynaklı 50 Hz girişimi düşük seviyeli ölçümleri bozabilir.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Sedra &amp; Smith, <em>Microelectronic Circuits</em> (8. baskı) Bölüm 13; TI SLOA088 <em>Active Low-Pass Filter Design</em> ve SLOA093; Analog Devices <em>Filter Design Handbook</em>; IEC 60368/60115 filtre ve pasif bileşen standartları; ETSI EN 300 328 spektrum maskeleri (RF ön seçici bağlamında).</p>
`;
