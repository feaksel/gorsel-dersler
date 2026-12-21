export default String.raw`
<h3>Negatif geri beslemenin matematiği</h3>
<p>Geri besleme, yükseltecin çıkışından bir örnek alıp girişe geri götürmektir. Negatif geri beslemede bu örnek girişten çıkarılır ve hata sinyali yükseltece verilir. Açık çevrim kazancı <span class="inline-math">$A$</span>, geri besleme oranı <span class="inline-math">$\beta$</span> ise kapalı çevrim kazancı <span class="inline-math">$A_f=A/(1+A\beta)$</span> olur. Döngü kazancı <span class="inline-math">$A\beta$</span> birden çok büyükse kazanç yaklaşık <span class="inline-math">$1/\beta$</span>’ya eşitlenir ve böylece yalnızca dış direnç oranına bağlı, kararlı bir kazanç elde edilir. Bu, transistörün sıcaklıkla değişen parametrelerinden bağımsız tasarım yapmanın anahtarıdır.</p>

<div class="fcard">
  <span class="flabel">KAPALI ÇEVRİM KAZANCI VE DUYARLILIK</span>
  <div class="fmath">$$A_f=\frac{A}{1+A\beta},\qquad \frac{dA_f}{A_f}=\frac{1}{1+A\beta}\frac{dA}{A},\qquad f_{cl}=f_{ol}(1+A\beta)$$</div>
  <p>Kazanç duyarlılığı döngü kazancı kadar azalır. Bant genişliği ise aynı oranda açılır; kazanç-bant çarpımı korunur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Kapalı çevrim kazanç</h4>
  <ol>
    <li><span class="inline-math">$A=100{,}000$</span> ve <span class="inline-math">$\beta=0{,}01$</span> (yüzde bir) için döngü kazancı <span class="inline-math">$A\beta=1000$</span>’dir.</li>
    <li><span class="inline-math">$A_f=100{,}000/(1+1000)=99{,}90$</span>; hedef <span class="inline-math">$1/\beta=100$</span>’dür.</li>
    <li>Kazanç hatası yaklaşık <span class="inline-math">$1/(A\beta)=0{,}1\%$</span>’dir.</li>
    <li>Üretim toleransı yüzde on olan <span class="inline-math">$\beta$</span> dirençleri kullanılsa bile kapalı çevrim kazancı bu tolerans oranında değişir; açık çevrim kazancındaki yüzde ellilik bir sapma ise yalnızca binde bir etki yapar.</li>
  </ol>
</div>

<h3>Bant genişliği ve empedans dönüşümü</h3>
<p>Geri besleme yalnızca kazancı kararlı kılmaz; aynı döngü kazancı oranında bant genişliğini açar, doğrusallığı artırır, giriş ve çıkış empedanslarını tasarımcının istediği yöne çeker. Girişte seri toplama giriş direncini <span class="inline-math">$(1+A\beta)$</span> katına çıkarır; paralel toplama aynı oranda düşürür. Çıkıştan gerilim örnekleme çıkış direncini aynı oranda azaltır; akım örnekleme artırır. Bu dört birleşim dört temel geri besleme topolojisini doğurur.</p>

<table>
  <thead><tr><th>Topoloji</th><th>Giriş</th><th>Çıkış</th><th>Zin</th><th>Zout</th><th>Tipik örnek</th></tr></thead>
  <tbody>
    <tr><td>Seri-paralel</td><td>Gerilim (seri)</td><td>Gerilim</td><td>×(1+Aβ)</td><td>÷(1+Aβ)</td><td>Evirmeyen op-amp</td></tr>
    <tr><td>Paralel-paralel</td><td>Akım (paralel)</td><td>Gerilim</td><td>÷(1+Aβ)</td><td>÷(1+Aβ)</td><td>Eviren op-amp</td></tr>
    <tr><td>Seri-seri</td><td>Gerilim</td><td>Akım</td><td>×(1+Aβ)</td><td>×(1+Aβ)</td><td>Transiletkenlik yükselteci</td></tr>
    <tr><td>Paralel-seri</td><td>Akım</td><td>Akım</td><td>÷(1+Aβ)</td><td>×(1+Aβ)</td><td>Akım yükselteci</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 2 — Bant genişliği ve empedans</h4>
  <ol>
    <li>Açık çevrim kazancı 100 dB (100.000) ve ilk kutbu 10 Hz olan yükseltecin GBW’si <span class="inline-math">$10^5\cdot10=1\ \text{MHz}$</span>’tir.</li>
    <li>Kapalı çevrim kazanç 100’e (<span class="inline-math">$\beta=0{,}01$</span>) indirilince bant genişliği <span class="inline-math">$10\cdot(1+100.000\cdot0{,}01)=10{,}01\ \text{kHz}$</span> olur.</li>
    <li>Açık çevrim giriş direnci <span class="inline-math">$1\ \text{M}\Omega$</span> olan seri-paralel yapıda kapalı çevrim giriş direnci yaklaşık <span class="inline-math">$1\ \text{G}\Omega$</span>’a çıkar.</li>
    <li>Açık çevrim çıkış direnci <span class="inline-math">$100\ \Omega$</span> ise gerilim örneklemede <span class="inline-math">$0{,}1\ \Omega$</span>’a düşer; böylece yük değişimleri çıkışı neredeyse etkilemez.</li>
  </ol>
</div>

<h3>Kararlılık, faz marjı ve Barkhausen</h3>
<p>Yüksek frekanslarda her kutup faz gecikmesi ekler. Döngü kazancının 1 olduğu frekansta toplam faz kayması 180°’ye yaklaşırsa negatif geri besleme pozitife dönüşür ve devre osilasyona girebilir. Kararlılık ölçüsü faz marjıdır: kazanç kesişim frekansında fazın −180°’den uzaklığı. İyi bir tasarımda en az 45°–60° faz marjı ve 10 dB kadar kazanç marjı hedeflenir. Osilatör yapmak istendiğinde ise bu durum bilinçli olarak tasarlanır: Barkhausen kriteri, döngü kazancının büyüklüğünün 1 ve toplam faz kaymasının 0° (veya 360°) olmasını ister.</p>

<div class="fcard">
  <span class="flabel">BARKHAUSEN VE WIEN KÖPRÜSÜ</span>
  <div class="fmath">$$|A\beta|=1,\qquad \angle A\beta=0^\circ\ (360^\circ),\qquad f_0=\frac{1}{2\pi RC},\qquad A=3\ \text{(Wien)}$$</div>
  <p>Wien ağında seri RC ve paralel RC kolları <span class="inline-math">$f_0$</span>’da 1/3 oranında böler ve sıfır faz kayması verir; bu yüzden yükselteç kazancı tam 3 olmalıdır. Pratikte kazanç 3’ün biraz üzerinde tutulup genlik sınırlayıcıyla dengelenir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Wien osilatörü</h4>
  <ol>
    <li><span class="inline-math">$R=10\ \text{k}\Omega$</span>, <span class="inline-math">$C=10\ \text{nF}$</span>: <span class="inline-math">$f_0=1/(2\pi\cdot10^4\cdot10^{-8})=1{,}592\ \text{kHz}$</span>.</li>
    <li>Wien ağının bu frekanstaki gerilim oranı <span class="inline-math">$1/3$</span>’tür; Barkhausen için <span class="inline-math">$A=3$</span> gerekir.</li>
    <li>Evirmeyen yükselteçle kazanç 3 yapmak için <span class="inline-math">$1+R_f/R_g=3\Rightarrow R_f=2R_g$</span>; <span class="inline-math">$R_g=10\ \text{k}\Omega$</span> seçilirse <span class="inline-math">$R_f=20\ \text{k}\Omega$</span> olur.</li>
    <li>Kazanç 3,05 yapılırsa salınım büyümeye başlar; bir diyot veya lamba sınırlayıcı genliği sabitler.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Geri beslemenin yalnızca kazancı düşürmek olduğunu sanmak; oysa asıl kazanç kararlılık, doğrusallık, bant genişliği ve empedans kontrolüdür. İkinci klasik hata, açık çevrim kazancını yüksek seçip faz kompanzasyonunu ihmal etmek ve yükte salınım almaktır. Ayrıca pozitif geri beslemeyi kararlılık için kullanmaya kalkmak (Schmitt trigger dışında) devreyi kilitler; topoloji seçilirken geri beslemenin işareti ve örnekleme biçimi birlikte düşünülmelidir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir yükselteç osilasyona girdiğinde ilk bakılacak yer besleme değil toprak düzenidir: uzun toprak dönüş yolları, yetersiz decoupling ve yük kapasitesi faz marjını yer. Osiloskopla çıkışı izlerken prob toprak kablosunun kısa olması, ölçülen salınımın devreye ait mi yoksa prob döngüsüne mi ait olduğunu ayırt ettirir. Kararlılık testi için basamak cevabındaki aşma miktarı da kullanılır: yüzde on aşma yaklaşık 60° faz marjına karşılık gelir.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Sedra &amp; Smith, <em>Microelectronic Circuits</em> (8. baskı) Bölüm 10–11; Gray &amp; Meyer, <em>Analysis and Design of Analog Integrated Circuits</em> (5. baskı); TI SLOA011 / Analog Devices MT-033 geri besleme ve kararlılık uygulama notları; IEEE Std 315 semboller.</p>
`;
