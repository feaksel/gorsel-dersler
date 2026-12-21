export default String.raw`
<h3>Bir test sisteminin doğuşu: gereksinimden güvene</h3>
<p>Bir test sistemi, test edilecek ürünün gereksinimlerinden doğar. Gereksinimler sayısal kabul sınırlarına, bu sınırlar ölçüm yöntemlerine, ölçüm yöntemleri de fixture, enstrüman seçimi, otomasyon ve raporlamaya dönüşür. Bu bölümde ders boyunca öğrendiğimiz tüm parçaları tek bir sistem tasarımında birleştiriyoruz.</p>

<div class="fcard">
  <span class="flabel">GEREKSİNİMDEN KABUL SINIRINA</span>
  <div class="fmath">$$3{,}3\ \text{V} \pm \%2 \;\Rightarrow\; 3{,}3 \pm 0{,}066\ \text{V} = [3{,}234;\ 3{,}366]\ \text{V}, \qquad 25\ \text{MHz} \pm 50\ \text{ppm} \;\Rightarrow\; \pm 1{,}250\ \text{kHz}$$</div>
  <p>Bir gereksinim ölçülebilir değilse test edilemez. “Yeterince kararlı çalışmalı” gibi ifadeler; frekans, gerilim, sıcaklık, süre ve yük koşullarıyla sayısal sınırlara çevrilmelidir. İzlenebilirlik matrisi her gereksinimi bir veya daha fazla test maddesine bağlar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Gereksinim analizi ve marj</h4>
  <ol>
    <li>Besleme 3,3 V ±%2: $3{,}3 \times 0{,}02 = 0{,}066\ \text{V}$; kabul aralığı 3,234–3,366 V.</li>
    <li>Ölçüm belirsizliği $U = 5\ \text{mV}$ ($k=2$) ise koruma bantlı kabul sınırları daralır: 3,239–3,361 V. Üretim hedefi bu aralığın merkezine yakın tutulmalıdır.</li>
    <li>25 MHz saat ±50 ppm: $25\times10^6 \times 50\times10^{-6} = 1250\ \text{Hz} = 1{,}25\ \text{kHz}$. Frekans sayacında 1 s kapıda 10 ppm belirsizlik varsa 50 ppm toleransının %20’si ölçüm belirsizliğine gider; daha uzun kapı veya daha iyi referans gerekir.</li>
    <li>Akım tüketimi &lt; 1,2 A: şönt ve osiloskop bant genişliği, anahtarlama tepe akımlarını da yakalayacak şekilde seçilmelidir.</li>
  </ol>
</div>

<h3>Fixture ve sinyal bütünlüğü</h3>
<p>Test fixture’ı, ürünü enstrümanlara bağlayan elektriksel ve mekanik arayüzdür. Kısa toprak yolları, 50 Ω kontrollü empedans hatları, düşük kapasiteli röleler ve eşit uzunlukta diferansiyel çiftler içermelidir. FR4 üzerinde sinyal yaklaşık $1{,}4\times10^8\ \text{m/s}$ hızla ilerler; bu da 1 ns’de 140 mm, 10 cm’de 0,71 ns demektir.</p>

<div class="fcard">
  <span class="flabel">FIXTURE GECİKMESİ VE UZUNLUK EŞLEME</span>
  <div class="fmath">$$t_d = \frac{l}{v}, \qquad \Delta t = \frac{\Delta l}{v}, \qquad v \approx \frac{c}{\sqrt{\varepsilon_{\text{eff}}}} \approx 1{,}4\times10^8\ \text{m/s}\ \text{(FR4)}$$</div>
  <p>10 mm uzunluk farkı $\Delta t = 0{,}010/1{,}4\times10^8 = 71{,}4\ \text{ps}$ zamanlama kayması yaratır. 5 Gbit/s gibi 200 ps UI’lı bir sistemde bu kayma UI’nın %36’sına karşılık gelir; bu yüzden yüksek hızlı hatlarda uzunluk eşleme zorunludur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Fixture gecikmesi ve de-embed</h4>
  <ol>
    <li>Fixture üzerindeki 15 cm’lik bir hat: $t_d = 0{,}15 / 1{,}4\times10^8 = 1{,}07\ \text{ns}$.</li>
    <li>Yansıma ölçümünde gidiş-dönüş $2t_d = 2{,}14\ \text{ns}$ gecikme ekler. 1 GHz’te bu $360^\circ \times 1\times10^9 \times 2{,}14\times10^{-9} = 770{,}4^\circ$ faz dönmesi demektir.</li>
    <li>Fixture’ın S parametreleri ölçülüp de-embed edilmezse DUT’un S11’i tamamen yanlış yorumlanır.</li>
    <li>10 mm’lik uzunluk eşitsizliği 71,4 ps kayma yapar; 1 ns kenar için bu küçük görünse de 100 ps kenarda %71 oranında önemlidir.</li>
  </ol>
</div>

<h3>ATE, raporlama ve son karar</h3>
<p>Otomatik test istasyonu (ATE); DUT, fixture, güç kaynağı, DMM, osiloskop, sinyal üreteci, anahtarlama matrisi ve denetleyiciden oluşur. Denetleyici yazılım, SCPI komutlarını PyVISA ile gönderir; test akışını yürütür, sonuçları sınırlarla karşılaştırır ve rapor üretir. Rapor; ölçülen değer, birim, belirsizlik, kalibrasyon durumu, karar kuralı ve izlenebilirlik bilgisini içermelidir.</p>

<div class="fcard">
  <span class="flabel">RAPORLANAN SONUÇ VE KARAR</span>
  <div class="fmath">$$x_{\text{rapor}} = x_{\text{ölçülen}} \pm U\ (k=2), \qquad \text{Uygunluk: } |x - x_{\text{hedef}}| + U \le T_{\text{tolerans}}$$</div>
  <p>Örnek: ölçüm $9{,}99840\ \text{V}$, $U = 0{,}46\ \text{mV}$; tolerans $10{,}000 \pm 5\ \text{mV}$. Hata $= -1{,}60\ \text{mV}$; $|{-1{,}60}| + 0{,}46 = 2{,}06\ \text{mV} \le 5\ \text{mV}$ olduğundan sonuç koruma bantlı kuralda bile güvenle uygundur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Rapor kararı ve belirsizlik payı</h4>
  <ol>
    <li>Ölçülen değer $9{,}99840\ \text{V}$, belirsizlik $U = 0{,}00046\ \text{V}$ ($k=2$).</li>
    <li>Hedef 10,000 V, tolerans ±0,005 V. Hata: $9{,}99840 - 10{,}000 = -0{,}00160\ \text{V} = -1{,}60\ \text{mV}$.</li>
    <li>Koruma bantlı kabul: $|-1{,}60| + 0{,}46 = 2{,}06\ \text{mV} \le 5{,}00\ \text{mV}$ → uygundur; marj 2,94 mV.</li>
    <li>Belirsizlik toleransın %41’ine çıksaydı ($U=2{,}06\ \text{mV}$), aynı ölçüm hâlâ geçerdi ama marj daralırdı. Belirsizlik toleransın yarısına yaklaşıyorsa ölçüm sistemi iyileştirilmelidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Test sistemini yalnızca “çalışıyor” diye kabul etmek; kablolama, fixture ve yazılım sürümünü konfigürasyon yönetimine almamak. Aynı test iki farklı kabloyla farklı sonuç veriyorsa tekrarlanabilirlik yoktur. Ayrıca raporda belirsizliği ve karar kuralını yazmadan “geçti” damgası basmak, teknik olarak eksik ve denetimlerde savunulamaz bir rapordur.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Yeni kurulan bir test istasyonunda ilk 200 kartın tamamı geçti; ancak müşteri tarafında %3 saha dönüşü oldu. İncelemede test fixture’ının uzun toprak kablosuyla yapılan osiloskop ölçümünün kenar sıçramalarını bastırdığı ve osiloskobun bant sınırının yanlış ayarlandığı görüldü. Golden unit doğrulaması haftalık yapılmıyordu; yapıldığında sorun bir hafta içinde yakalanacaktı. Otomasyonun hızı, ancak doğrulanmış bir ölçüm sistemiyle anlam kazanır.
</div>

<div class="key-grid">
  <div><strong>Gereksinim → sınır</strong><span>3,3 V ±%2 → 3,234–3,366 V; 25 MHz ±50 ppm → ±1,25 kHz.</span></div>
  <div><strong>Fixture</strong><span>FR4’te 1 ns ≈ 140 mm; 10 mm fark ≈ 71 ps.</span></div>
  <div><strong>ATE</strong><span>DUT → fixture → enstrümanlar → denetleyici → rapor; 20 nokta ≈ 0,5 s.</span></div>
  <div><strong>Rapor</strong><span>Değer + birim + U + kalibrasyon + karar kuralı + izlenebilirlik.</span></div>
</div>
`;
