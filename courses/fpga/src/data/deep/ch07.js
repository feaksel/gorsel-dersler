export default String.raw`
<h3>Doğrulama zihniyeti: "çalışıyor gibi görünüyor" yeterli değil</h3>
<p>Donanım tasarımında bir hatanın maliyeti aşamaya göre çarpıcı biçimde artar: simülasyonda dakikalar, sentezde saatler, kart üzerinde günler, sahada ise geri çağırma. Bu yüzden doğrulama, tasarımın sonuna eklenen bir adım değil, baştan planlanan bir süreçtir. İyi bir doğrulama planı üç soruyu yanıtlar: <em>neyi</em> doğruluyorum (özellikler), <em>hangi uyaranlarla</em> (testler), <em>doğru olduğunu nasıl biliyorum</em> (kontrol mekanizması).</p>

<div class="fcard"><span class="flabel">DOĞRULAMA KATMANLARI</span>
  <div class="fmath">$$\text{Driver} \;\longrightarrow\; \text{DUT} \;\longrightarrow\; \text{Monitor} \;\longrightarrow\; \text{Scoreboard} \;\longrightarrow\; \text{Pass/Fail}$$</div>
  <p>Driver uyaranı üretir, monitor çıkışı örnekler, scoreboard beklenenle karşılaştırır. Assertion'lar ise protokol kurallarını her an denetler; ihlali olduğu çevrimde yakalar.</p></div>

<h3>Testbench: tasarımın aynası</h3>
<pre class="code">module tb_counter;
  logic clk = 0, rst, en;
  logic [3:0] q;
  counter #(.W(4)) dut (.clk, .rst, .en, .q);

  always #5 clk = ~clk;          // 100 MHz (10 ns periyot)

  initial begin
    rst = 1; en = 0; repeat (3) @(posedge clk);
    rst = 0; en = 1;
    repeat (20) begin
      @(posedge clk); #1;
      if (q !== expected) $fatal(1, "q=%0d beklenen=%0d", q, expected);
      expected = expected + 1'b1;
    end
    $display("PASS"); $finish;
  end
endmodule</pre>
<p>Yukarıdaki gibi <code>if ... $fatal</code> içeren bir testbench <strong>kendini denetleyen</strong> testtir: insan gözü dalga formuna bakmadan testin geçtiğini söyler. <code>#1</code> gecikmesi saat kenarından sonra yerleşmenin tamamlanmasını beklemek içindir; sentezlenen RTL'de böyle gecikmeler kullanılmaz.</p>

<h3>Çözümlü örnek 1: gecikme iddiası ve kontrolü</h3>
<div class="worked">
  <h4>İstek (req) yükseldikten sonra en geç 4 çevrim içinde ack gelmeli</h4>
  <ol>
    <li>İddia: <code>assert property (@(posedge clk) disable iff (!rst_n) req |-> ##[1:4] ack);</code></li>
    <li>Sayma: req'in örneklendiği kenar $t_0$ ise ack en erken bir sonraki kenarda (1 çevrim) en geç 4 çevrim sonra gelmelidir.</li>
    <li>Gözlenen: ack 6. kenarda geldi → iddia ihlal edildi, simülatör $t_0+6T$ anını ve sinyal değerlerini raporlar.</li>
    <li>Düzeltme: tasarımdaki bekleme sayacı 4'ten 2'ye çekilirse ack en geç 3. çevrimde gelir ve iddia sağlanır.</li>
  </ol>
</div>

<h3>Dalga formu okuma: kenarlardan hikâye çıkarmak</h3>
<p>Simülatör dalga formunda önce saat periyodunu doğrulayın, sonra sıfırlamanın bırakıldığı kenarı bulun, ardından istek/cevap sırasını izleyin. Otobüs sinyalleri (ör. 8 bitlik <code>data</code>) yalnızca geçerli olduğu aralıklarda anlamlıdır; <code>valid</code> düşükken otobüsün değeri önemsizdir. Kurulum ihlali genellikle bir sinyalin saat kenarıyla aynı anda değişmesi, bir verinin ise bir önceki kenarda gelmesi gereken yerde görülmesiyle belli olur.</p>
<table>
  <thead><tr><th>Belirti</th><th>Olası neden</th><th>İlk bakılacak yer</th></tr></thead>
  <tbody>
    <tr><td>X (belirsiz) değer</td><td>Sıfırlanmamış yazmaç veya çoklu sürücü</td><td>Reset dizisi, aynı sinyale yazan always blokları</td></tr>
    <tr><td>Bir çevrim kayma</td><td>Blocking/non-blocking karışıklığı</td><td>Saatli bloklarda <code>=</code> kullanımı</td></tr>
    <tr><td>Saatin kenarıyla aynı anda değişen veri</td><td>Testbench'te yanlış kenarda uyaran sürme</td><td>Driver'ın negedge mi posedge mi kullandığı</td></tr>
    <tr><td>Sonsuz döngü / tekrar eden durum</td><td>FSM geçişinde eksik durum veya yanlış karşılaştırma</td><td>Durum tablosu, case default dalı</td></tr>
  </tbody>
</table>

<h3>Çözümlü örnek 2: kapsam matematiği</h3>
<div class="worked">
  <h4>4 komut tipi × 5 sınır durumu = 20 çapraz kapsam kutusu</h4>
  <ol>
    <li>Örnek uzayı: her test kutusu eşit olasılıkla $1/20$ seçilsin. Bağımsız 100 testte belirli bir kutunun hiç görülmeme olasılığı: $(19/20)^{100} = 0{,}00592$.</li>
    <li>Beklenen boş kutu sayısı: $20 \times 0{,}00592 = 0{,}118$; yani 100 testle kapsamın %99,4 civarında kapanması beklenir.</li>
    <li>Pratikte dağılım eşit değildir; nadir köşe durumları (ör. taşma + negatif + sıfır aynı anda) çok daha seyrek gelir. Kısıtlı rastgele test bu nadir kombinasyonları hedefleyecek kısıtlarla yönlendirilir.</li>
    <li>Kalan delikleri kapatmak için yönlendirilmiş (directed) testler yazılır; kapsam %100'e ulaşınca bile doğruluğun kanıtı olmadığı, yalnızca planlanan durumların sınandığı unutulmamalıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: formun kısıtlı rastgele testte yanlışlık yakalaması</h4>
  <ol>
    <li>Altın model: $y = (a + b) \bmod 256$; DUT ise 8 bitlik toplayıcı. 10.000 rastgele $(a,b)$ çifti üretilir, tohum (seed) = 20261218 olarak kaydedilir.</li>
    <li>Test 3.417. vektörde $a=200, b=100$ için beklenen 44, DUT çıkışı 45 verirse hata raporlanır: tohum, vektör sırası ve beklenen/gerçek değer.</li>
    <li>Aynı tohumla tekrar çalıştırıldığında aynı 3.417. vektör üretilir; hata deterministik olarak tekrar görülür ve düzeltme sonrası testin geçtiği doğrulanır.</li>
    <li>Hata düzeltildikten sonra bu vektör regresyon listesine eklenir; böylece gelecekte aynı hatanın dönmesi anında yakalanır.</li>
  </ol>
</div>

<h3>Formal doğrulama ne verir, ne vermez?</h3>
<p>Simülasyon, seçilen uyaranların sonucunu gösterir; "bu tasarımda hata yoktur" diyemez. Formal yöntemler ise tasarımın durum uzayını sembolik olarak (SAT/SMT çözücülerle) tarar ve bir iddianın ihlal edilebileceği bir yol bulmaya çalışır. İhlal yoksa iddia <em>kanıtlanır</em> (sınırsız derinlikte); varsa karşı örnek (counterexample) dalga formu olarak sunulur. Sınırlı derinlikte (bounded model checking) yalnızca $k$ çevrime kadar hata olmadığı kanıtlanır. Formal, özellikle kontrol mantığı, FSM güvenlik özellikleri, FIFO taşma/boşalma kuralları ve protokol el sıkışmaları için çok etkilidir; veri yolu aritmetiğinin genişliği büyüdükçe durum uzayı patlar ve eşdeğerlik denetimi araçları (formal equivalence checking) devreye girer.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: "Testbench'te hata yok, öyleyse tasarım doğru" ya da testbench'te DUT ile aynı hatayı yapmak.</strong> Altın modelin bağımsız yazılması gerekir; aynı formülü aynı hatalı sabitle iki yere kopyalarsanız test her zaman "geçer". Ayrıca testbench'te değişkenleri <code>initial</code> içinde başlatmayı unutmak, <code>==</code> yerine <code>===</code> kullanmamak ve uyaranı saat kenarında sürmek (yarış) yanlış sonuçlara yol açar. Son olarak sadece "PASS" yazdırmak yeterli değildir; testin gerçekten beklenen sayıda işlem yaptığını da denetleyin (ör. 20 vektörün 20'si de karşılaştırıldı mı?).
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Regresyonda her testin tohumunu ve derleme sürümünü (git commit) loglayın; "dün çalışıyordu" tartışmasını bu kayıt bitirir. CI'da test süresini ölçün: simülasyon dakikalar içinde bitmiyorsa testi bölün veya daha hızlı bir simülatöre geçin. Kapı seviyesi simülasyonu (post-synthesis) ve zamanlama simülasyonu (SDF) yalnızca son aşamada, kısa ama kritik testlerle koşulur; RTL simülasyonu günlük geliştirmenin bel kemiğidir.
</div>
`;
