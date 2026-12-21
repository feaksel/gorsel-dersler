export default String.raw`
<h3>Anten deseni, adaptif hüzmeleme ve polarizasyon</h3>
<p>Uzay ve polarizasyon, frekans ve zamanın yanında elektronik korumanın üçüncü ve dördüncü boyutlarıdır. Bir radar anteni yalnızca ana hüzmesiyle değil, yan hüzmeleriyle de güç toplar; bu yüzden uzak karıştırıcılar çoğu zaman yan hüzmeden sızar. Adaptif diziler bu sızıntıyı desen üzerinde çukur açarak bastırabilir.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Anten dizisi ve polarizasyon konuları açık mühendislik literatürüne dayalı eğitim amaçlı özetlerdir; gerçek bir radarın hüzme ağırlıkları veya kalibrasyon değerleri paylaşılmaz.
</div>

<h3>Dizi faktörü ve hüzme şekillendirme</h3>
<p>$N$ eşit aralıklı elemandan oluşan doğrusal bir dizide, elemanlar arası uzaklık $d$ ve geliş açısı $\theta$ için normalize dizi faktörü:</p>
<p>$$AF(\theta) = \frac{1}{N}\left|\frac{\sin\left(\frac{N\pi d}{\lambda}(\sin\theta - \sin\theta_0)\right)}{\sin\left(\frac{\pi d}{\lambda}(\sin\theta - \sin\theta_0)\right)}\right|$$</p>
<p>$\theta_0$ hüzmenin yönlendirildiği açıdır. Eleman ağırlıkları değiştirilerek hüzme genişliği, yan hüzme seviyesi ve null konumları kontrol edilir.</p>

<h3>Yan hüzme bastırma (SLB) ve iptal (SLC)</h3>
<ul>
  <li><strong>SLB:</strong> Ana kanal $\Sigma$ ile düşük kazançlı yardımcı anten $A$ karşılaştırılır. Yardımcı kanal gücü ana kanaldan büyükse sinyalin yan hüzmeden geldiği anlaşılır ve darbe işleme alınmaz. Eşik oranı $A/\Sigma$ genellikle sabit bir tasarım parametresidir.</li>
  <li><strong>SLC:</strong> $M$ yardımcı anten sinyali uyarlanabilir ağırlıklarla ana kanaldan çıkarılır: $y = x_{main} - \sum w_i x_i$. Amaç karıştırma kalan gücünü minimize etmektir; ana hüzme kazancı korunur.</li>
</ul>
<p>SLB/SLC’nin koruduğu alan <em>yan hüzme karıştırmasıdır</em>. Ana hüzmeden gelen karıştırmaya karşı frekans atlama, darbe sıkıştırma veya home-on-jam gibi başka katmanlar gerekir.</p>

<h3>Adaptif null ve kestirim</h3>
<p>Karıştırıcının yönü $\theta_j$ kestirildiğinde dizi ağırlıkları $w$ şöyle seçilebilir: istenen yönde birim kazanç, $\theta_j$ yönünde sıfır. Bu, doğrusal kısıtlı en küçük kareler (LCMV) veya örnek matris tersleme (SMI) gibi yöntemlerle yapılır:</p>
<p>$$w = R^{-1}a(\theta_0)\,\frac{1}{a^H(\theta_0)R^{-1}a(\theta_0)}$$</p>
<p>Burada $R$ alınan kovaryans matrisi, $a(\theta)$ dizi yön vektörüdür. Pratikte $R$ sonlu örneklerden kestirilir; kestirim gecikmesi, kalibrasyon hataları ve hızlı hareket eden kaynaklar null derinliğini ve konumunu sınırlar.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Dizi hüzme genişliği</h4>
  <ol>
    <li>$N = 16$ elemanlı doğrusal dizi, $d = \lambda/2$, geniş kenar ($\theta_0 = 0$) yönlendirilmiş.</li>
    <li>Yarım güç hüzme genişliği yaklaşık $\Delta\theta \approx 50{,}8^\circ/N \approx 3{,}2^\circ$ (geniş kenar, $\cos\theta_0 = 1$).</li>
    <li>$32$ elemana çıkılırsa $\Delta\theta \approx 1{,}6^\circ$; açı çözünürlüğü iki kat artar, ancak donanım ve kalibrasyon yükü artar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: SLC iptal avantajı</h4>
  <ol>
    <li>Yardımcı antenin karıştırmayı ana kanaldan daha güçlü görmesi iptal için yeterli koşuldur.</li>
    <li>İdeal iptal edici, karıştırma gücünü $J_{res} = J(1 - \rho^2)$ seviyesine indirir; $\rho$ ana ve yardımcı kanal arasındaki korelasyon katsayısıdır.</li>
    <li>$\rho = 0{,}99$ ise $1-\rho^2 = 0{,}0199$ → iptal avantajı $10\log_{10}(1/0{,}0199) \approx 17\ \text{dB}$.</li>
    <li>$\rho = 0{,}999$ ise avantaj $\approx 27\ \text{dB}$; kalibrasyon ve gürültü bu sınırı belirler.</li>
  </ol>
</div>

<h3>Monopulse ve polarizasyon</h3>
<p>Monopulse radar toplam ($\Sigma$) ve fark ($\Delta$) kanallarını tek darbede karşılaştırır; açı hatası yaklaşık $e \propto \Delta/\Sigma$ ile verilir ve sıfır geçişi hedef açısını gösterir. Polarizasyon ise elektrik alanın dik düzlemde izlediği eğridir: doğrusal, dairesel veya eliptik. Stokes parametreleri veya Jones vektörüyle temsil edilir; iki ortogonal polarizasyon bileşeni ölçülerek çapraz polarizasyon ayrımı ve polarizasyon çeşitlemesi yapılabilir.</p>
<p>Dairesel polarizasyonlu bir dalganın düzlemsel yüzeyden yansıdığında dönme yönü değişir; yağmur damlaları gibi küçük küresel saçıcılar polarizasyonu daha az bozar. Yarım dalga chaff dipolleri ise doğrusal polarizasyona güçlü, çapraz polarizasyona zayıf yanıt verir; bu fark chaff yankısını azaltmak için kullanılabilir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Polarizasyon kaybı</h4>
  <ol>
    <li>Verici yatay doğrusal polarize, alıcı anten düşey doğrusal polarize olsun (ideal ortogonal).</li>
    <li>İdeal durumda polarizasyon uyum kaybı sonsuzdur; gerçekte antenin çapraz polarizasyon ayrımı (XPI) sınırlar.</li>
    <li>XPI $= 25\ \text{dB}$ ise istenmeyen polarizasyondan sızan güç $10^{-2{,}5} \approx 0{,}00316$ kat, yani yaklaşık $-25\ \text{dB}$’dir.</li>
    <li>Chaff yankısı rastgele yönelimli dipollerden geldiği için polarizasyon oranı $0{,}17\lambda^2$ (doğrusal) ile $0{,}11\lambda^2$ (dairesel) arasında değişir; bu fark yaklaşık $10\log_{10}(0{,}17/0{,}11) \approx 1{,}9\ \text{dB}$’dir.</li>
  </ol>
</div>

<h3>Sık yapılan hata</h3>
<p><strong>Null’u her derde deva sanmak.</strong> Adaptif hüzmeleme yalnızca kestirilen yön(ler) için çukur oluşturur. Karıştırıcı yön değiştirirse, çok hızlı hareket ederse (kestirim gecikmesi), çok yakın iki kaynak varsa veya dizi kalibrasyonu bozulmuşsa çukur kaybolur. Ayrıca ana hüzmedeki hedefe yakın bir karıştırıcı için null koymak hedef kazancını da düşürebilir.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Faz dizili bir sistemin gerçek performansı büyük ölçüde kalibrasyon ve test altyapısına bağlıdır. Her elemanın genlik/faz yanıtı, sıcaklıkla değişen kaymalar ve anten yüzeyindeki arızalar düzenli ölçülmelidir. Laboratuvarda kâğıt üzerinde −30 dB null hesaplamak, sahada kalibre edilmemiş bir dizide −10 dB’den iyi sonuç vermeyebilir.
</div>
`;
