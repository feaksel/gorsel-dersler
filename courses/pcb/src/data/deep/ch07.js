export default String.raw`
<h3>Yerleşim: yönlendirmenin kaderini belirleyen ilk kararlar</h3>
<p>Yönlendirme sırasında yaşanan tıkanıklıkların çoğu yönlendirme becerisinden değil, başlangıçtaki kötü <strong>yerleşimden</strong> kaynaklanır. İyi bir yerleşim mekanik gerçeklerle başlar: kart sınırı, montaj delikleri, konnektörlerin kenardaki konumu ve anten gibi korunması gereken bölgeler (<em>keepout</em>). Ardından güç girişi ve regülatörler, besledikleri yüklerin yanına yerleştirilir; böylece güç akımı uzun ve dar yollardan geçmek zorunda kalmaz. Merkezî yongaların decoupling kondansatörleri her güç pininin hemen yanına, kristal osilatör ise saat pinlerine mümkün olduğunca yakın konur.</p>

<p>Yerleşim kalitesini ölçmenin pratik yolu <strong>ratsnest</strong> toplam uzunluğu ve bağlantı çaprazlaşmalarıdır. Bileşenleri kaydırdıkça ratsnest çizgilerinin kısalıp sakinleşmesi, yönlendirmenin ne kadar rahat geçeceğinin ön göstergesidir. Analog ve dijital bölgeler ayrılır, hassas sensör girişleri konnektörden kısa ve korumalı yolla gelir, yüksek hızlı arayüzler kendi konnektörlerinden yongaya doğrudan hizalanır.</p>

<h3>Katman ataması ve yönlendirme sırası</h3>
<p>Katman ataması, hangi sinyalin hangi katmanda ve hangi ağırlıklı yönde yürüyeceğine dairdir. Yaygın desen üst katmanda yatay, alt katmanda dikey ağırlıklı yönlendirme yaparak via sayısını azaltmaktır. İç katmanlar referans düzlemi (GND/PWR) olarak ayrılır. Yönlendirme sırası kritiktir ve genellikle şöyledir: (1) güç hatları, (2) saat sinyalleri, (3) diferansiyel çiftler ve yüksek hızlı veri yolları, (4) yavaş/kontrol hatları. Diferansiyel çiftler birlikte ve simetrik yürütülür, referans düzlemleri değiştirilmez; izler 45° köşelerle döner. Yönlendirme bitince kalan bakır alanlar toprak düzlemine bağlanır ve dikiş via’larıyla birleştirilir.</p>

<div class="fcard">
  <span class="flabel">IPC-2221 İZ AKIM TAŞIMA YAKLAŞIMI</span>
  <div class="fmath">$$I = k\,\Delta T^{0{,}44}\,A^{0{,}725},\qquad A = \frac{w}{0{,}0254}\cdot\frac{t}{0{,}0254}\;\;[\text{mil}^2]$$</div>
  <p>Dış katman izleri için <span class="inline-math">$k = 0{,}048$</span>, iç katman izleri için <span class="inline-math">$k = 0{,}024$</span> alınır; <span class="inline-math">$A$</span> mil kare cinsinden kesit alanı, <span class="inline-math">$\Delta T$</span> izin çevreye göre izin verilen sıcaklık artışıdır (°C). İç katmanlar ısıyı daha zor attığı için aynı kesitte yaklaşık yarı akım taşır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Güç izi genişliği seçimi</h4>
  <ol>
    <li>1 oz (35 µm) dış katmanda 1,0 mm genişliğinde bir izin kesiti: <span class="inline-math">$w = 1/0{,}0254 = 39{,}37\;\text{mil}$</span>, <span class="inline-math">$t = 35\times10^{-3}/0{,}0254 = 1{,}378\;\text{mil}$</span>, <span class="inline-math">$A = 54{,}25\;\text{mil}^2$</span>.</li>
    <li><span class="inline-math">$\Delta T = 10\,^\circ\text{C}$</span> için: <span class="inline-math">$I = 0{,}048\times10^{0{,}44}\times54{,}25^{0{,}725} = 0{,}048\times2{,}754\times18{,}02 \approx 2{,}39\;\text{A}$</span>.</li>
    <li>3 A taşımak için ya iz genişliği ~1,35 mm’ye çıkarılır ya 2 oz bakır kullanılır (aynı genişlikte yaklaşık iki kat akım) ya da her iki yüzde paralel izler ve çok sayıda via ile akım paylaştırılır.</li>
    <li>Direnç kontrolü: 1 mm genişlik, 1 oz, 30 mm uzunlukta <span class="inline-math">$R = R_\square\times(30/1) = 0{,}491\times30 \approx 14{,}7\;\text{m}\Omega$</span>; 2,4 A’da düşüm 35 mV, kayıp 85 mW. Isınma hesabıyla birlikte iki kriter de sağlanmalıdır.</li>
  </ol>
</div>

<h3>Net sınıfları ve kural tabanlı tasarım</h3>
<p>Modern PCB yazılımlarında her net bir <strong>net sınıfına</strong> atanır ve iz genişliği, bakırdan bakıra boşluk, via çapı, pad boyutu, empedans ve eşleme kuralları bu sınıflar üzerinden tanımlanır. Kurallar üreticinin yetenek dosyasından türetilir: örneğin minimum iz/boşluk 0,15 mm, minimum via 0,30/0,15 mm, minimum halka genişliği 0,15 mm. Kural motoru yönlendirme sırasında her hamleyi anında denetler; böylece hatalar işin sonunda değil doğduğu anda yakalanır. Kısıtlar çakıştığında (örneğin diferansiyel çiftin sıkı boşluğu ile minimum bakır boşluğu) öncelik sırası ve gerekiyorsa üreticiden onaylı muafiyet açıkça tanımlanmalıdır.</p>

<h3>Uzunluk ayarı ve eşleme</h3>
<p>Kaynak-senkron paralel arayüzlerde (DDR bellek veri yolları, paralel kamera arayüzleri, geniş veri yolları) bitler aynı saat kenarıyla örneklenir. Veri hatlarının ve saat/strobe hattının birbirine göre belirli bir gecikme penceresinde kalması gerekir. Tasarımcı hedef uzunluğu belirler, kısa izleri meander desenleriyle uzatır ve sonuçta skew raporunu denetler. Uzunluk farkı <span class="inline-math">$\Delta t = \Delta L\cdot t_{pd}$</span> ile zaman farkına dönüşür; FR-4’te 1 mm ≈ 6–7 ps’dir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: DDR veri yolu uzunluk bütçesi</h4>
  <ol>
    <li>Sekiz veri hattı (DQ0–DQ7) ve bir veri strobe’u (DQS) aynı katmanda mikroşerit olarak yürüyor; <span class="inline-math">$t_{pd} = 6{,}0\;\text{ps/mm}$</span> alalım.</li>
    <li>Ölçülen uzunluklar: DQS 52,0 mm; DQ0 50,1 mm; DQ1 52,4 mm; DQ2 49,8 mm; diğerleri 50,5–52,2 mm aralığında. En uzun hat 52,4 mm olduğuna göre hedef 52,4 mm’dir.</li>
    <li>En kısa hat DQ2 (49,8 mm) için eklenecek uzunluk <span class="inline-math">$52{,}4 - 49{,}8 = 2{,}6\;\text{mm}$</span>; bu, <span class="inline-math">$2{,}6\times6{,}0 = 15{,}6\;\text{ps}$</span> skew’ı kapatır.</li>
    <li>DQS ile en uzun DQ arasındaki fark <span class="inline-math">$52{,}4 - 52{,}0 = 0{,}4\;\text{mm} \approx 2{,}4\;\text{ps}$</span>’dir; okuma yakalama payı için DQS’in veri merkezine (bir miktar gecikmeyle) hizalanması ayrı bir “write leveling / read DQS offset” hesabıdır.</li>
    <li>Meander kıvrımları arasında en az 3–4 iz genişliği boşluk bırakılır; aksi hâlde kendi kendine kuplaj eklenen uzunluğun etkisini azaltır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 45° köşe ve kıvrım uzunluğu</h4>
  <ol>
    <li>Bir iz (0, 0) noktasından (10, 0)’a gidip 90° dönerek (10, 10)’a ulaşıyor; toplam uzunluk 10 + 10 = 20 mm’dir.</li>
    <li>Köşe 45° pahlanırsa (x, 0) → (10−a, 0) → (10, a) → (10, 10): düz kısımlar <span class="inline-math">$(10-a) + (10-a) = 20 - 2a$</span>, çapraz kısım <span class="inline-math">$a\sqrt{2}$</span>. Toplam <span class="inline-math">$20 - 2a + 1{,}414a = 20 - 0{,}586a$</span>. <span class="inline-math">$a = 2\;\text{mm}$</span> için uzunluk 18,83 mm olur (1,17 mm kısalma).</li>
    <li>Kazanç yalnızca uzunluk değildir: 45° dönüş, 90° keskin köşedeki akım yoğunlaşmasını, parazitik kapasiteyi ve üretimde asit tuzağı riskini azaltır. Yüksek hızlı hatlarda 45° köşeler standarttır; 90° köşeler ise yalnızca yavaş sinyallerde ve zorunlu geometrilerde kullanılır.</li>
    <li>Kıvrım/meander eklerken her kıvrımın iki 45° dönüşle yapılması ve komşu kollar arasında yeterli boşluk bırakılması gerekir; aksi hâlde eklenen uzunluk kendi kendine kuplaj yüzünden beklenen gecikmeyi vermez.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: Yönlendirme sırasında katman değiştirip referansı değiştirmek.</strong> İç katmandaki bir hattı dış katmana via ile taşımak, hem empedansı değiştirir (stripline <span class="inline-math">$\varepsilon_r$</span>’si ile mikroşerit <span class="inline-math">$\varepsilon_{\text{eff}}$</span>’i farklıdır) hem yayılma gecikmesini değiştirir hem de dönüş akımının referans düzlemi değiştiği için dönüş viası gerektirir. Uzunluk eşlemesi yaparken farklı katmanlardaki uzunlukları doğrudan toplamak yanıltıcıdır; her katmanın gecikmesini ayrı hesaplayın veya kritik yolu tek katmanda tutun.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yerleşimi dondurmadan önce karta konnektörleri, montaj deliklerini ve varsa ekran kutusu ayaklarını 3B olarak yerleştirin. Gerçek üretimde en pahalı sürprizler elektriksel değil mekanik olur: USB-C konnektörünün kart kenarından taşması, ekran kapağının en yüksek kondansatöre çarpması, test probunun sığmaması. Ayrıca her kritik güç rayı, saat ve haberleşme hattı için silkscreen ile etiketlenmiş test noktaları bırakın; bring-up sırasında bu pedler size saatler kazandırır.
</div>
`;
