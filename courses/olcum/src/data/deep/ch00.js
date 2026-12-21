export default String.raw`
<h3>Ölçmek neden bir felsefe işidir?</h3>
<p><strong>Sıfırdan Ölçüme</strong> boyunca tek bir soru bize eşlik edecek: <em>Elimdeki sayı gerçekten ne kadar doğru ve bunu nereden biliyorum?</em> Bir ölçüm; fiziksel bir büyüklüğün bir sensörle elektrik sinyaline dönüştürülmesi, koşullama, örnekleme ve yorumlama zincirinden geçer. Bu zincirin her halkası ölçüme bir katkı ekler. Bu yüzden bir ölçüm sonucu üç parçadan oluşur: <strong>sayı</strong>, <strong>birim</strong> ve <strong>belirsizlik</strong>. Birimi yazılmayan sayı mühendislikte bir anlam taşımaz; belirsizliği yazılmayan sayı ise güvenilirliği kanıtlanmamış bir iddiadır.</p>

<div class="fcard">
  <span class="flabel">TEMEL TANIMLAR</span>
  <div class="fmath">$$\text{Ölçüm hatası } e = x_{\text{ölçülen}} - x_{\text{gerçek}} \qquad \text{Bağıl hata } = \frac{e}{x_{\text{gerçek}}} \times 100\%$$</div>
  <p>Hata işaretli bir büyüklüktür: pozitifse okuma gerçek değerden büyüktür. Düzeltme ise hatanın ters işaretlisidir: $x_{\text{düzeltilmiş}} = x_{\text{ölçülen}} + c$, burada $c = -e$.</p>
</div>

<h3>Doğruluk ve kesinlik: iki ayrı kalite</h3>
<p>Laboratuvarda en sık karıştırılan iki kavram doğruluk ve kesinliktir. <strong>Doğruluk (trueness)</strong>, çok sayıda ölçümün ortalamasının gerçek değere yakınlığıdır; sistematik sapma (bias) ile ters ilişkilidir. <strong>Kesinlik (precision)</strong> ise aynı koşullarda yapılan ölçümlerin birbirine yakınlığıdır; rastgele hatanın büyüklüğünü yansıtır. Bir cihaz her seferinde 10,050 V gösteriyorsa kesinliği yüksek, doğruluğu düşüktür. Başka bir cihaz 10,00 V civarında ±0,08 V saçılıyorsa doğru olabilir ama kesin değildir. İdeal cihaz ikisini birden sağlar; gerçek laboratuvarda ise hangi hatanın baskın olduğunu bilmek, onu azaltmanın ilk adımıdır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Hata ve bağıl hata</h4>
  <ol>
    <li>Kalibre edilmiş bir referans $10{,}000\ \text{V}$ gösterirken bir multimetre $10{,}120\ \text{V}$ okuyor.</li>
    <li>Hata: $e = 10{,}120 - 10{,}000 = +0{,}120\ \text{V} = +120\ \text{mV}$.</li>
    <li>Bağıl hata: $e/x_{\text{gerçek}} = 0{,}120/10{,}000 = 0{,}012 = \%1{,}20$.</li>
    <li>Düzeltme: $c = -120\ \text{mV}$. Düzeltilmiş sonuç $10{,}120 - 0{,}120 = 10{,}000\ \text{V}$ olur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Ortalama ve standart sapma</h4>
  <p>Bir gerilim referansı beş kez ölçülüyor: $9{,}98$, $10{,}02$, $10{,}00$, $9{,}99$, $10{,}01\ \text{V}$.</p>
  <ol>
    <li>Ortalama: $\bar{x} = (9{,}98 + 10{,}02 + 10{,}00 + 9{,}99 + 10{,}01)/5 = 10{,}000\ \text{V}$.</li>
    <li>Sapmalar: $-0{,}02$, $+0{,}02$, $0$, $-0{,}01$, $+0{,}01\ \text{V}$; kareler toplamı $0{,}0010\ \text{V}^2$.</li>
    <li>Örneklem standart sapması: $s = \sqrt{0{,}0010/(5-1)} \approx 0{,}0158\ \text{V}$.</li>
    <li>Ortalamanın standart belirsizliği (A tipi): $u = s/\sqrt{5} \approx 0{,}0071\ \text{V}$. Tek bir ölçümün saçılımı 15,8 mV iken ortalamanın belirsizliği 7,1 mV’ye iner.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Kalibrasyon düzeltmesi ve kalan belirsizlik</h4>
  <ol>
    <li>Bir sıcaklık ölçerin kalibrasyon sertifikasında 100 °C noktasında gösterdiği değer $100{,}4\ ^\circ\text{C}$, düzeltme $-0{,}4\ ^\circ\text{C}$, genişletilmiş belirsizlik $U = 0{,}3\ ^\circ\text{C}$ ($k=2$) yazıyor.</li>
    <li>Ham okuma $100{,}4\ ^\circ\text{C}$ ise düzeltilmiş sonuç $100{,}4 - 0{,}4 = 100{,}0\ ^\circ\text{C}$ olur.</li>
    <li>Standart belirsizlik $u = U/k = 0{,}3/2 = 0{,}15\ ^\circ\text{C}$; raporlanan genişletilmiş belirsizlik yine $0{,}3\ ^\circ\text{C}$ ($k=2$).</li>
    <li>Sonuç: $(100{,}0 \pm 0{,}3)\ ^\circ\text{C}$. Düzeltme yapılmış olsa bile belirsizlik sıfırlanmaz; çünkü referansın kendisi de belirsizlik taşır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> “Cihaz kalibre edildi, artık hatası yoktur” demek. Kalibrasyon bir karşılaştırma ve belgeleme işlemidir; sonuçta sapma, düzeltme ve ölçüm belirsizliği raporlanır. Cihazın ayarlanması (adjustment) ayrı bir işlemdir ve ayar sonrası bile yeni bir kalibrasyonla belirsizlik belirlenmelidir. Ayrıca düzeltmeyi okumaya eklemeyi unutmak veya işaretini ters uygulamak çok yaygın bir hatadır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir üretim hattında aynı tip 40 multimetrenin yıllık ölçümleri incelendiğinde, cihazların çoğunun tekrarlanabilirliğinin iyi olduğu ama ortak bir sistematik sapma taşıdığı görüldü. Sorun cihazlarda değil, kalibrasyon sırasında kullanılan referansın yanlış sıcaklık düzeltmesiyle kullanılmasındaydı. Ölçüm zincirinin en zayıf halkası çoğu zaman en pahalı cihaz değil, en az sorgulanan varsayımdır.
</div>

<h3>İzlenebilirlik zinciri</h3>
<p>Bir ölçüm sonucunun güvenilirliği, onu uluslararası temel birimlere bağlayan kesintisiz bir karşılaştırma zincirine dayanır. Bu zincirde her halkanın kendi belirsizliği vardır ve belirsizlikler toplandıkça sonuçtaki toplam belirsizlik büyür. ISO/IEC 17025:2017, kalibrasyon ve test laboratuvarlarının yeterliliğini, tarafsızlığını ve sonuçlarını belirsizlikle raporlamasını düzenler.</p>

<table>
  <thead><tr><th>Halka</th><th>Görev</th><th>Tipik belirsizlik düzeyi</th></tr></thead>
  <tbody>
    <tr><td>SI temel birimleri</td><td>Birimlerin tanımı</td><td>Tanım gereği temel</td></tr>
    <tr><td>Ulusal metroloji enstitüsü</td><td>Ulusal referansları gerçekleştirmek</td><td>10⁻⁸ – 10⁻¹² düzeyi</td></tr>
    <tr><td>Akredite kalibrasyon laboratuvarı</td><td>Çalışma standartlarını kalibre etmek</td><td>10⁻⁶ – 10⁻⁴ düzeyi</td></tr>
    <tr><td>Çalışma standardı</td><td>Sahada/tezgâhta referans</td><td>10⁻⁵ – 10⁻³ düzeyi</td></tr>
    <tr><td>Ölçü aleti (DUT)</td><td>Günlük ölçüm</td><td>Uygulamaya bağlı</td></tr>
  </tbody>
</table>

<div class="key-grid">
  <div><strong>Sayı + birim</strong><span>“10” değil “10,000 V”. Birim, büyüklüğün dilidir.</span></div>
  <div><strong>Belirsizlik</strong><span>Sonucun güven aralığını ve kapsama katsayısını yaz.</span></div>
  <div><strong>Doğruluk vs kesinlik</strong><span>Sistematik sapma düzeltilir, rastgele saçılım istatistikle azaltılır.</span></div>
  <div><strong>İzlenebilirlik</strong><span>Belgesiz referans, güvenilir ölçüm değildir.</span></div>
</div>
`;
