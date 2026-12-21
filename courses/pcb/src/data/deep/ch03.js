export default String.raw`
<h3>İletim hattı neden “direnç” değildir?</h3>
<p>Bir sinyalin yükselme süresi, hattın yayılma gecikmesine göre kısalmaya başladığında devre çözümlemesi kökten değişir. Artık iz, uçları arasında gerilim düşen empedanssız bir tel değil; her milimetresinde seri endüktans <span class="inline-math">$L'$</span> ve paralel kapasitans <span class="inline-math">$C'$</span> taşıyan <strong>dağıtılmış bir iletim hattıdır</strong>. Kayıpsız bir hatta ilerleyen elektromanyetik dalganın gerilim/akım oranı karakteristik empedansı verir:</p>

<div class="fcard">
  <span class="flabel">KARAKTERİSTİK EMPEDANS VE HIZ</span>
  <div class="fmath">$$Z_0 = \sqrt{\frac{L'}{C'}},\qquad v = \frac{1}{\sqrt{L'C'}} = \frac{c}{\sqrt{\varepsilon_{\text{eff}}}},\qquad t_{pd} = \frac{\sqrt{\varepsilon_{\text{eff}}}}{c}$$</div>
  <p>Burada <span class="inline-math">$L'$</span> H/m, <span class="inline-math">$C'$</span> F/m cinsindendir; <span class="inline-math">$c = 2{,}998\times10^8\;\text{m/s}$</span>’dir. <span class="inline-math">$t_{pd}$</span> saniye/metre; pratikte ps/mm olarak kullanılır: <span class="inline-math">$t_{pd}\;[\text{ps/mm}] = 3{,}3356\sqrt{\varepsilon_{\text{eff}}}$</span>.</p>
</div>

<p>Empedansın geometriyle ilişkisi sezgisel iki cümlede özetlenebilir: <strong>iz genişliği artarsa</strong> düzleme karşı kapasitans büyür, empedans düşer; <strong>dielektrik kalınlığı artarsa</strong> kapasitans küçülür, empedans yükselir. Dielektrik sabiti <span class="inline-math">$\varepsilon_r$</span> arttığında da kapasitans büyür, hem empedans düşer hem sinyal yavaşlar. Devre kartı tasarımı bu üç kolu (w, h, εr) bakır kalınlığı ve üretim toleranslarıyla birlikte dengelemektir.</p>

<h3>Mikroşerit: hava ile dielektrik arasında paylaşılan alan</h3>
<p>Dış katmandaki bir izin altındaki tek referans düzlemiyle oluşturduğu yapıya <strong>mikroşerit</strong> denir. Elektrik alan çizgilerinin bir kısmı havada, bir kısmı FR-4 içinde ilerlediği için sinyalin gördüğü bağıl dielektrik sabiti iki ortamın ağırlıklı ortalaması olan <strong>efektif dielektrik sabiti</strong> <span class="inline-math">$\varepsilon_{\text{eff}}$</span>’tir. Endüstriyel taslaklarda en yaygın kullanılan kapanış bağıntıları IPC-2141 (Wadell) ve Hammerstad yaklaşımlarıdır:</p>

<div class="fcard">
  <span class="flabel">MİKROŞERİT — IPC-2141 VE HAMMERSTAD</span>
  <div class="fmath">$$Z_0 = \frac{87}{\sqrt{\varepsilon_r+1{,}41}}\ln\!\left(\frac{5{,}98\,h}{0{,}8\,w + t}\right),\qquad \varepsilon_{\text{eff}} = \frac{\varepsilon_r+1}{2}+\frac{\varepsilon_r-1}{2}\left(1+\frac{12h}{w}\right)^{-1/2}$$</div>
  <p>İlk bağıntı <span class="inline-math">$0{,}1 &lt; w/h &lt; 3$</span> ve <span class="inline-math">$1 &lt; \varepsilon_r &lt; 15$</span> aralığında iyi sonuç verir; geçerlilik sınırları dışına çıkıldığında alan çözücü veya daha ayrıntılı eşdeğer modeller (Hammerstad–Jensen 1980) kullanılmalıdır. İkinci bağıntı sıfır kalınlık için geçerlidir; kalın bakırda etkin genişlik biraz artar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 4 katmanlı kartta 50 Ω mikroşerit</h4>
  <ol>
    <li>Verilenler: <span class="inline-math">$h = 0{,}20\;\text{mm}$</span> (L1–L2 prepreg), <span class="inline-math">$t = 0{,}035\;\text{mm}$</span> (1 oz), <span class="inline-math">$\varepsilon_r = 4{,}3$</span>; hedef <span class="inline-math">$Z_0 = 50\;\Omega$</span>.</li>
    <li>Katsayı: <span class="inline-math">$87/\sqrt{4{,}3+1{,}41} = 87/2{,}3896 = 36{,}408$</span>. Hedef logaritma değeri: <span class="inline-math">$50/36{,}408 = 1{,}3733$</span>, dolayısıyla <span class="inline-math">$5{,}98h/(0{,}8w+t) = e^{1{,}3733} = 3{,}948$</span>.</li>
    <li><span class="inline-math">$0{,}8w + 0{,}035 = 5{,}98\times0{,}20/3{,}948 = 0{,}3029\;\text{mm}$</span> → <span class="inline-math">$w = (0{,}3029-0{,}035)/0{,}8 = 0{,}335\;\text{mm}$</span>.</li>
    <li>Efektif dielektrik sabiti: <span class="inline-math">$\varepsilon_{\text{eff}} = (4{,}3+1)/2 + (4{,}3-1)/2\,(1+12\times0{,}2/0{,}335)^{-1/2} = 2{,}65 + 1{,}65\times(8{,}164)^{-1/2} = 3{,}227$</span>.</li>
    <li>Gecikme: <span class="inline-math">$t_{pd} = 3{,}3356\sqrt{3{,}227} = 5{,}99\;\text{ps/mm}$</span>; 100 mm’lik hat 599 ps gecikme yapar. 300 ps kenarlı bir sinyal için <span class="inline-math">$t_r &lt; 2t_{pd}$</span> sağlandığından dağıtılmış model şarttır.</li>
  </ol>
</div>

<h3>Stripline: iki düzlem arasında zırhlı tünel</h3>
<p>İç sinyal katmanı iki referans düzleminin arasına gömüldüğünde alan tamamen homojen dielektrik içinde kalır; <span class="inline-math">$\varepsilon_{\text{eff}} = \varepsilon_r$</span> olur. Bu yapı mükemmel ekranlama, çok düşük yayılan emisyon ve dış ortamdan bağımsız öngörülebilir empedans sağlar. Bedeli daha yavaş yayılma (<span class="inline-math">$\sqrt{4{,}3}$</span> → 6,92 ps/mm) ve aynı empedans için daha dar iz genişliğidir; ayrıca çok katmanlı pres ve delik maliyeti gerekir.</p>

<div class="fcard">
  <span class="flabel">STRIPLINE — IPC-2141 YAKLAŞIMI</span>
  <div class="fmath">$$Z_0 = \frac{60}{\sqrt{\varepsilon_r}}\ln\!\left(\frac{4b}{0{,}67\pi\,(0{,}8w+t)}\right)$$</div>
  <p><span class="inline-math">$b$</span> iki referans düzlemi arasındaki toplam dielektrik mesafedir. Eşit olmayan üst/alt dielektrik kalınlıklarında (asimetrik stripline) bu basit bağıntı yalnızca ön tasarım içindir; kesin değer 2B/3B alan çözücüyle doğrulanır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Stripline 50 Ω ve 90 Ω hedefi</h4>
  <ol>
    <li>4 katmanlı bir iç hat için <span class="inline-math">$b = 0{,}36\;\text{mm}$</span>, <span class="inline-math">$t = 0{,}035\;\text{mm}$</span>, <span class="inline-math">$\varepsilon_r = 4{,}3$</span> alalım. Katsayı <span class="inline-math">$60/\sqrt{4{,}3} = 28{,}93$</span>.</li>
    <li>50 Ω için logaritma: <span class="inline-math">$50/28{,}93 = 1{,}728$</span> → oran <span class="inline-math">$e^{1{,}728} = 5{,}63$</span> → <span class="inline-math">$0{,}8w+0{,}035 = (4\times0{,}36)/(5{,}63\times0{,}67\pi) = 0{,}1214$</span> → <span class="inline-math">$w \approx 0{,}108\;\text{mm}$</span>.</li>
    <li>Aynı yığında 100 Ω differansiyel çift hedefleniyorsa tek izin empedansı daha yüksek seçilir; örneğin <span class="inline-math">$Z_0 \approx 60\;\Omega$</span> için <span class="inline-math">$w \approx 0{,}064\;\text{mm}$</span> mertebesine iner. Bu kadar ince izler üretim minimumu (0,1–0,15 mm) ve kayıp açısından sorunlu olacağından genellikle dış katman mikroşerit diferansiyel çiftler tercih edilir.</li>
  </ol>
</div>

<h3>Diferansiyel çift: iki iz, tek empedans</h3>
<p>Diferansiyel sinyalde iki iz eşit genlikte ve zıt yönde sürülür. Alıcı yalnızca <span class="inline-math">$V_+ - V_-$</span> farkına baktığı için her iki hatta aynı yönde binen ortak mod gürültü büyük ölçüde reddedilir. Çiftin uçları arasından görülen empedans <strong>diferansiyel empedans</strong> <span class="inline-math">$Z_{\text{diff}}$</span>’tir; her izin referans düzlemine karşı empedansı ise tek uçlu <span class="inline-math">$Z_0$</span>’dır. İzler birbirine yaklaştıkça aralarındaki elektromanyetik kuplaj artar (karşılıklı kapasitans ve endüktans değişir) ve <span class="inline-math">$Z_{\text{diff}}$</span> düşer.</p>

<div class="fcard">
  <span class="flabel">KENARDAN KUPLAJLI DİFERANSİYEL MİKROŞERİT</span>
  <div class="fmath">$$Z_{\text{diff}} \approx 2Z_0\left(1-0{,}48\,e^{-0{,}96\,s/h}\right)$$</div>
  <p>Bu IPC-2141 merkezli yaklaşımda <span class="inline-math">$s$</span> iki iz arasındaki kenardan-kenara boşluktur. Geçerlilik aralığı tipik olarak <span class="inline-math">$0{,}1 &lt; s/h &lt; 3$</span>’tür. Hassas tasarımlarda 2B alan çözücü kullanılmalı; bağıntı ön tasarım ve sezgi kazanmak için idealdir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: USB 2.0 için 90 Ω diferansiyel çift</h4>
  <ol>
    <li>Seçilen yığın: <span class="inline-math">$h = 0{,}20\;\text{mm}$</span>, <span class="inline-math">$t = 0{,}035\;\text{mm}$</span>, <span class="inline-math">$\varepsilon_r = 4{,}3$</span>. İz genişliği <span class="inline-math">$w = 0{,}25\;\text{mm}$</span> olsun.</li>
    <li>Tek iz empedansı: <span class="inline-math">$Z_0 = 36{,}408\times\ln(5{,}98\times0{,}2/(0{,}8\times0{,}25+0{,}035)) = 36{,}408\times\ln(1{,}196/0{,}235) = 36{,}408\times\ln(5{,}089) = 36{,}408\times1{,}627 = 59{,}2\;\Omega$</span>.</li>
    <li><span class="inline-math">$s = 0{,}15\;\text{mm}$</span> için <span class="inline-math">$s/h = 0{,}75$</span>: <span class="inline-math">$Z_{\text{diff}} = 2\times59{,}2\times(1-0{,}48e^{-0{,}72}) = 118{,}4\times(1-0{,}2336) = 90{,}7\;\Omega$</span>. Hedef 90 Ω ± %10 içindedir.</li>
    <li>100 Ω (Ethernet/LVDS) için aynı genişlikte boşluk büyütülür: <span class="inline-math">$s \approx 0{,}24\;\text{mm}$</span> civarında <span class="inline-math">$e^{-0{,}96s/h}$</span> küçülür ve <span class="inline-math">$Z_{\text{diff}} \approx 100\;\Omega$</span> olur. 85 Ω (PCIe) için boşluk daraltılır veya iz genişliği artırılır.</li>
  </ol>
</div>

<h3>Empedans ölçümü: kuplon ve TDR</h3>
<p>Hesap kâğıt üzerinde biter, üretimde ise gerçek geometri hüküm sürer. Kontrollü empedans istenen panellerde kartların yanına aynı stackup ve kurallarla çizilmiş <strong>test kuplonu</strong> yerleştirilir. Üretici kuplonu TDR (Time-Domain Reflectometry) cihazıyla ölçer: hatta gönderilen hızlı bir basamak darbesinin yansıması zaman ekseninde izlenir; empedans değişimi yansıma katsayısı <span class="inline-math">$\Gamma$</span>’dan okunur.</p>

<div class="fcard">
  <span class="flabel">YANSIMA KATSAYISI</span>
  <div class="fmath">$$\Gamma = \frac{Z_L - Z_0}{Z_L + Z_0},\qquad \text{yansıyan gerilim} = \Gamma\,V_{\text{gelen}}$$</div>
  <p>Hedef 50 Ω hattaki yük 55 Ω ise <span class="inline-math">$\Gamma = 5/105 = 0{,}0476$</span>, yani gelen dalganın %4,8’i yansır. Bu, ±%10 toleransın (45–55 Ω) neden görünür bir yansıma sınırı olduğunu açıklar.</p>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: Nominal değerle üretim toleransını unutmak.</strong> 50 Ω hesabı 0,335 mm verdi diye 0,33 mm’lik iz üretimde ±0,025 mm gravür toleransıyla 0,305–0,355 mm aralığında oluşabilir; bu da empedansı yaklaşık ±2–3 Ω kaydırır. Buna prepreg kalınlık toleransı (±%10) ve Dk toleransı (üreticiden üreticiye) eklenince toplam sapma rahatça ±%10’u bulur; bu yüzden kuplonla TDR doğrulaması ve gerekirse ±%5 toleranslı özel üretim gerekir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Empedans ölçümünde en sık karşılaşılan sorun kuplonun yanlış tasarımıdır: kuplon karta çok yakınsa gravür yükü farklı olur, lehim maskesi kaplanmışsa (bazı üreticilerde maske dielektrik gibi davranır ve empedansı birkaç Ω düşürür) hesaba katılmalıdır ve TDR probu için yeterli toprak teması (GSG pad) unutulmamalıdır. Kuplonu üreticinin kendi önerdiği şablonla veya onaylattığınız geometriyle oluşturun; ölçüm raporunda hangi iz genişliğinin hangi hedefe ait olduğunu net etiketleyin.
</div>
`;
