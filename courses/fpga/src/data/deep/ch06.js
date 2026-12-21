export default String.raw`
<h3>Donanımı tarif etmek: eşzamanlı düşünmek</h3>
<p>Yazılımda satırlar sırayla çalışır; Verilog'da ise her <code>assign</code>, her <code>always</code> bloğu ve her modül örneği <strong>aynı anda</strong> vardır. Sentez aracı kodu bir yapıya (netlist) çevirir: teller, LUT'lar, flip-floplar, bellekler, DSP'ler. Bu zihniyetle bakmadığınız sürece "for döngüsü"nü bir işlemci döngüsü sanır, "gecikme" eklemeye çalışır ya da bir değişkeni yanlışlıkla mandala dönüştürürsünüz.</p>

<div class="fcard"><span class="flabel">ÜÇ TEMEL KALIP</span>
  <div class="fmath">$$\text{Tel/Mantık: } \texttt{assign y = a \& b;}\qquad \text{Yazmaç: } \texttt{always\_ff @(posedge clk) q <= d;}\qquad \text{Birleşimsel: } \texttt{always\_comb y = a ^ b;}$$</div>
  <p>Bu üç kalıp dışına çıkmadan yazılan kod hem okunur hem sentezlenebilir. Her zaman her iki tarafı aynı genişlikte tutun; sabitleri parametre yapın.</p></div>

<h3>Çözümlü örnek 1: 4 bitlik sayaç — koddan kapıya</h3>
<div class="worked">
  <h4>Kaynak ve sentez karşılığı</h4>
  <ol>
    <li><code>always_ff @(posedge clk) if (rst) q <= 4'd0; else if (en) q <= q + 4'd1;</code> → 4 adet flip-flop (q[3:0]) + 4 bitlik artırıcı + sıfırlama/enable MUX'ları.</li>
    <li>Artırıcının her biti tek LUT6'ya sığar; elde taşıma zincirinden geçer. Yaklaşık kaynak: 4 FF, 4–6 LUT.</li>
    <li>Kritik yol: q[0] → taşıma zinciri → q[3]'ün D girişi ≈ 4 taşıma adımı + LUT + setup; 100 MHz'de rahatlıkla kapanır.</li>
    <li>16 bit yapmak için parametreyi değiştirmek yeterlidir: $W=16$ → 16 FF, ~16 LUT; taşıma zinciri 16 basamak. Sayaç 65.536 durumu dolaşır.</li>
  </ol>
</div>

<h3>always_ff ve always_comb: kurallar ve tuzaklar</h3>
<table>
  <thead><tr><th>Kural</th><th>Saatli blok (<code>always_ff</code>)</th><th>Birleşimsel blok (<code>always_comb</code>)</th></tr></thead>
  <tbody>
    <tr><td>Hassasiyet listesi</td><td>Yalnızca <code>@(posedge clk)</code> (gerekirse asenkron reset)</td><td>@* gerekmez; <code>always_comb</code> tüm okunanları duyarlı yapar</td></tr>
    <tr><td>Atama türü</td><td>Non-blocking <code>&lt;=</code></td><td>Blocking <code>=</code></td></tr>
    <tr><td>Yan etki</td><td>Flip-flop / yazmaç</td><td>LUT ağı</td></tr>
    <tr><td>Sık hata</td><td>Aynı yazmacı iki blokta sürmek</td><td>Bir değişkene bazı yollarda değer atamamak → mandal</td></tr>
    <tr><td>Reset</td><td>Senkron: <code>if (rst)</code> içeride; asenkron: <code>or posedge rst</code></td><td>Reset yok</td></tr>
  </tbody>
</table>

<h3>Çözümlü örnek 2: yanlışlıkla mandal çıkarmak ve düzeltmek</h3>
<div class="worked">
  <h4>Hatalı ve düzeltilmiş <code>always_comb</code></h4>
  <ol>
    <li>Hatalı: <code>always_comb if (sel) y = a;</code> — <code>sel=0</code> iken <code>y</code>'ye atama yok; sentezci önceki değeri saklamak için mandal üretir ve "latch inferred" uyarısı verir.</li>
    <li>Düzeltme: <code>always_comb begin y = 1'b0; if (sel) y = a; end</code> — varsayılan atama her yolda değer verir, yalnızca LUT ve MUX kalır.</li>
    <li>Mandalın bedeli: zamanlama analizi zorlaşır (seviye duyarlı yol), glitch riski artar; FPGA'da mandal bazen bilinçli kullanılsa da istemeden oluşması ciddi bir koddan kaynaklanan hatadır.</li>
    <li>Denetim: sentez logunda "Latch" ya da "LD" raporunu arayın; kaynakta her <code>always_comb</code> bloğunun ilk satırlarında varsayılan atamalar koyun.</li>
  </ol>
</div>

<h3>Çözümlü örnek 3: parametreli vardiya yazmacı</h3>
<div class="worked">
  <h4>Generate ile N bitlik SIPO</h4>
  <ol>
    <li>Tanım: <code>module sipo #(parameter int N=8) (input logic clk, input logic din, output logic [N-1:0] q);</code></li>
    <li>Gövde: <code>always_ff @(posedge clk) q <= {q[N-2:0], din};</code> — N=8 için 8 FF ve aralarında 7 bağlantı çizgisi.</li>
    <li>Alternatif generate: her bit için <code>ff[i]</code>: <code>ff[0] <= din; ff[i] <= ff[i-1];</code> — elaborasyonda N adet ayrı örnek açılır; sentez sonucu aynıdır.</li>
    <li>N=8'de bir bit 8 kenar sonra çıkışa ulaşır; saat 100 MHz ise gecikme 80 ns'dir. Bu, 8/100 µs = 80 ns'lik bir dijital gecikme hattıdır.</li>
  </ol>
</div>

<h3>Sentezlenebilir alt küme: sınırlar</h3>
<p><strong>Sentezlenir:</strong> module/port, parametre, generate, assign, always_ff, always_comb, statik sınırlı for, if/case/casez, sabitler, toplama-çıkarma-çarpma (gerekirse DSP'ye eşlenir). <strong>Genellikle sentezlenmez:</strong> <code>#gecikme</code>, <code>initial</code> ile sürülen mantık (FPGA'da bazı araçlar başlangıç değerini destekler ama taşınabilir değildir), <code>$display</code>/<code>$finish</code>, <code>real</code>, <code>string</code>, dinamik dizi/kuyruk, <code>fork/join</code>, rastgele sayı üreteçleri. Testbench bu yapıların yaşam alanıdır; sentezlenen RTL ise yalnızca donanıma dönüşen kalıplardan oluşur.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: genişlik uyuşmazlığı ve işaretsiz genişletme.</strong> <code>logic [7:0] a; logic [3:0] b; assign y = a + b;</code> ifadesinde b, işaretsiz olduğu için sıfırla genişletilir (0..15); negatiflik bekleniyorsa <code>$signed</code> gerekir. Ayrıca <code>4'd8 + 4'd8</code> 4 bitlik sonuçta 0 verir (taşma sessizdir); toplama sonucunu bir bit geniş tutun (<code>logic [4:0] sum = {1'b0,a} + {1'b0,b};</code>). Sentez aracı genişlik uyarılarını (WIDTHTRUNC/WIDTHEXPAND) ciddiye alın; çoğu zaman gizli bir taşma veya işaret hatası oradan çıkar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Kodunuz simülasyonda doğru çalışıp kartta farklı davranıyorsa ilk bakılacak yer reset ve saat kalıplarıdır: reset'i senkron mu asenkron mu kullandınız, bütün yazmaçlar resetleniyor mu, ilk çevrimde enable/valid sinyalleri tanımsız (X) mı kalıyor? Sentez ve simülasyon loglarındaki uyarıları gizlemeyin; Vivado'da "Synthesis Messages" içindeki latch, çoklu sürücü (multi-driven net) ve kısıtsız saat uyarıları neredeyse her zaman gerçek bir soruna işaret eder.
</div>
`;
