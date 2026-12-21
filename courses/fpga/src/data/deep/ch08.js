export default String.raw`
<h3>Kritik yol: hızın tek gerçek sınırı</h3>
<p>Bir senkron devrenin saat periyodu, yazmaçtan yazmaca en yavaş yolun süresinden küçük olamaz. Bu yola kritik yol denir ve gecikmesi dört parçadan oluşur: başlatan yazmacın $t_{cq}$'sı, aradaki mantık + yönlendirme $t_{comb}$, hedefin $t_{setup}$'ı ve etkin saat kayması $t_{skew}$.</p>
<div class="fcard"><span class="flabel">ZAMANLAMA DENKLEMİ</span>
  <div class="fmath">$$T_{clk} \ge t_{cq} + t_{comb} + t_{setup} + t_{skew}, \qquad F_{max} = \frac{1}{T_{clk,min}}$$</div>
  <p>Buradaki $t_{comb}$ mantık seviyesi sayısı değil, LUT gecikmeleri + tel gecikmeleridir. FPGA'da yönlendirme tipik olarak toplam $t_{comb}$'un yarısıyla üçte ikisi arasındadır.</p></div>

<h3>Çözümlü örnek 1: kritik yol ve Fmax</h3>
<div class="worked">
  <h4>$t_{cq}=1{,}2$, $t_{comb}=3{,}4$, $t_{setup}=0{,}8$, $t_{skew}=0{,}4$ ns</h4>
  <ol>
    <li>$T_{min} = 1{,}2 + 3{,}4 + 0{,}8 + 0{,}4 = 5{,}8\ \text{ns}$.</li>
    <li>$F_{max} = 1/5{,}8\ \text{ns} = 172{,}4\ \text{MHz}$.</li>
    <li>100 MHz'de ($T=10\ \text{ns}$) slack: $10 - 5{,}8 = +4{,}2\ \text{ns}$; tasarım %72 hız payıyla çalışır.</li>
    <li>Mantık seviyesi artıp $t_{comb}$ 9,0 ns olsaydı $T_{min} = 11{,}4\ \text{ns} \Rightarrow F_{max} = 87{,}7\ \text{MHz}$; 100 MHz kapanmazdı. Çözüm: $t_{comb}$'u 9'dan 6,6 ns'ye indirmek (ör. yeniden yapılandırma) ya da bir aşama eklemek.</li>
  </ol>
</div>

<h3>Pipeline: işi zamana yaymak</h3>
<p>Kritik yolu kısaltmanın en sistematik yolu, araya yazmaç koymaktır. Uzun birleşimsel zincir $k$ parçaya bölündüğünde her aşamanın mantığı kabaca $1/k$'ya iner; saat periyodu ise aşama başına eklenen yazmaç gecikmesi $t_{reg} = t_{cq} + t_{setup}$ kadar artar:</p>
<div class="fcard"><span class="flabel">k AŞAMALI PIPELINE</span>
  <div class="fmath">$$T_{clk}(k) \approx \frac{t_{comb}}{k} + t_{reg}, \qquad \text{Gecikme} = k \cdot T_{clk}, \qquad \text{Verim} \approx \frac{1}{T_{clk}}$$</div>
  <p>Aynı anda $k$ iş yürür; kararlı durumda her çevrim bir iş tamamlanır. Tek bir işin baştan sona süresi (gecikme) ise $k$ çevrim kadar artar. Pipeline gecikmeyi değil, verimi artırır.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2: derinlik–hız–gecikme tablosu</h4>
  <p>$t_{comb}=8{,}0\ \text{ns}$, $t_{reg}=0{,}4\ \text{ns}$ olsun ($t_{reg}$ = $t_{cq}+t_{setup}$).</p>
  <table>
    <thead><tr><th>k</th><th>T = 8/k + 0,4 (ns)</th><th>Fmax (MHz)</th><th>Gecikme k·T (ns)</th><th>İdeal kazanç</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>8,4</td><td>119,0</td><td>8,4</td><td>1,00×</td></tr>
      <tr><td>2</td><td>4,4</td><td>227,3</td><td>8,8</td><td>1,91×</td></tr>
      <tr><td>4</td><td>2,4</td><td>416,7</td><td>9,6</td><td>3,50×</td></tr>
      <tr><td>8</td><td>1,4</td><td>714,3</td><td>11,2</td><td>6,00×</td></tr>
      <tr><td>16</td><td>0,9</td><td>1111,1</td><td>14,4</td><td>9,33×</td></tr>
    </tbody>
  </table>
  <p>16 aşamada ideal hızdan %42 kayıp vardır; her iki katı aşama yalnızca ~1,55× kazandırır. Ayrıca 32-bit yolun 16 aşamaya bölünmesi ciddi kontrol karmaşıklığı (tehlikeler, bayraklar, durdurmalar) getirir. Pratik tatlı nokta genellikle 4–8 aşamadır.</p>
</div>

<h3>Çözümlü örnek 3: hızlanma ve verim</h3>
<div class="worked">
  <h4>n = 100 komut, k = 5 aşama (tek çevrimli sistemde CPI = 1 ama T = 5×)</h4>
  <ol>
    <li>Pipelinesız: 100 komut × 5 çevrim = 500 çevrim süre (aynı saat varsayımıyla).</li>
    <li>Pipeline'lı: dolum $k-1 = 4$ çevrim + 100 komut = 104 çevrim.</li>
    <li>Hızlanma: $500/104 = 4{,}81\times$; ideal $S = \frac{nk}{n+k-1} = \frac{100\cdot5}{104} = 4{,}81\times$ (ideal 5'in %96,2'si).</li>
    <li>n = 10 komut olsaydı: $S = 50/14 = 3{,}57\times$; kısa iş yüklerinde dolum ve boşaltma baskındır.</li>
    <li>Tehlikelerden dolayı ortalama CPI 1,15 olsaydı: çevrim = $4 + 100 \times 1{,}15 = 119 \Rightarrow S = 500/119 = 4{,}20\times$; %15'lik CPI artışı hızlanmanın ~%13'ünü yer.</li>
  </ol>
</div>

<h3>Alan–frekans ödünleşimi</h3>
<p>Hızlandırmanın bedeli kaynaklardır. Bir işi $k$ paralel birimle yapmak, mantık alanını kabaca $k$ katına çıkarır ama gecikmeyi $k$'ya böler; aynı işi tek birimde zaman içinde paylaşmak (zaman çoklama) alanı küçültür, fakat seçici (MUX) ekler, gecikmeyi artırır ve daha yüksek saat ödünü gerektirir. FPGA'da kaynaklar heterojendir: LUT/FF bol, DSP/BRAM sınırlı ve belirli bölgelerdedir; bir tasarım DSP dilimlerini tüketirse sentezci çarpıcıyı LUT'lara taşır ve hem alan hem frekans kötüleşir.</p>
<table>
  <thead><tr><th>Teknik</th><th>Alan</th><th>Fmax</th><th>Gecikme</th><th>Ne zaman?</th></tr></thead>
  <tbody>
    <tr><td>Pipeline ekle</td><td>+FF (az)</td><td>Artar</td><td>Tek iş için artar</td><td>Kritik yol mantık ağırlıklıysa</td></tr>
    <tr><td>Paralelleştir (unroll)</td><td>+LUT/FF/DSP çok</td><td>Aynı kalır</td><td>Azalır</td><td>Veri bağımsız, kaynak bolsa</td></tr>
    <tr><td>Kaynak paylaş (fold)</td><td>Azalır</td><td>Düşebilir</td><td>Artar</td><td>Kaynak darsa, verim yeterliyse</td></tr>
    <tr><td>Mantığı sadeleştir</td><td>Azalır</td><td>Artar</td><td>Azalır</td><td>Her zaman ilk denenecek</td></tr>
    <tr><td>Retiming</td><td>Aynı</td><td>Artar</td><td>Genelde aynı</td><td>Araç destekliyorsa, aşama dengesizse</td></tr>
  </tbody>
</table>

<div class="callout warn">
  <strong>Sık yapılan hata: "Pipeline gecikmeyi azaltır" ya da "sadece saati hızlandırdım, her şey hızlandı".</strong> Pipeline tek bir işin gecikmesini (latency) <em>artırır</em>; kazandırdığı şey birim zamanda tamamlanan iş sayısıdır (throughput). Ayrıca giriş/çıkış gecikmeleri veya arayüz protokolü sabitse (ör. bellek erişimi 100 çevrim), pipeline yalnızca çekirdeği hızlandırır ve toplam kazancı kısıtlar. Saat kısıtını 200 MHz yapıp sentez almak da sihir değildir: araç ya hedefi tutamaz (negatif slack) ya da mantığı kopyalar/ yeniden kurar (alan artar). Dengeyi raporlardan okuyun.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Zamanlama kapanmıyorsa önce raporun en kötü 10 yolunu (worst paths) inceleyin: bunların kaçı yönlendirme ağırlıklı, kaçında yüksek fan-out (ör. bir sayacın bütün bitlerine giden enable) var, kaçı uzak yerleşmiş bloklardan geçiyor? Çoğu zaman tek bir büyük MUX veya 32 bitlik karşılaştırıcı kritik yolu tıkayan suçludur. Yüksek fan-out'a yerel kopyalama (register duplication) veya pipeline eklemek; uzak blokları yerleştirme kısıtı (Pblock/floorplan) ile yakınlaştırmak; aşırı durumda saati biraz düşürüp önce doğru çalışan bir tasarımı karta yüklemek en sağlıklı adımlardır.
</div>
`;
