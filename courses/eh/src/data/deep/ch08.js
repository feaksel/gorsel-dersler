export default String.raw`
<h3>Pasif konumlandırma: AOA, TDOA ve FDOA</h3>
<p>Bir yayıcının konumunu, kendisine ait hiçbir vericiyi kullanmadan yalnızca dinlenen sinyallerden çıkarmak pasif konumlandırmanın temelidir. Bu bölümde geliş açısı (AOA), varış zamanı farkı (TDOA), varış frekansı farkı (FDOA) ve bunların birleşik kullanımını inceliyoruz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Konum bulma yöntemleri açık matematiksel modellerle anlatılır. Gerçek bir yayıcının konumu, frekansı veya operasyonel hedefleme zinciri bu dersin kapsamı dışındadır.
</div>

<h3>AOA ve interferometri</h3>
<p>İki anten arasındaki $d$ tabanına $\theta$ açısıyla gelen düzlem dalga için faz farkı $\Delta\varphi = 2\pi(d/\lambda)\sin\theta$. Antenler yakınsa ($d < \lambda/2$) açı çözümü tektir ama duyarlılık düşüktür; $d$ büyürse çözünürlük artar, ancak $|\Delta\varphi|$ ölçümü $2\pi$’yi aştığında belirsizlik (gratür lobları) doğar. Çözüm çoklu taban (kısa + uzun anten çiftleri) kullanmaktır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Faz farkından açı</h4>
  <ol>
    <li>$f = 10\ \text{GHz}$ → $\lambda = 3\ \text{cm}$; $d = 6\ \text{cm} = 2\lambda$.</li>
    <li>Ölçülen faz farkı $\Delta\varphi = \pi/2$ rad ($90^\circ$) ise $\sin\theta = \Delta\varphi\,\lambda/(2\pi d) = (\pi/2)\times3/(2\pi\times6) = 0{,}125$.</li>
    <li>$\theta \approx 7{,}2^\circ$; ancak $d = 2\lambda > \lambda/2$ olduğu için $\sin\theta = 0{,}125$ dışında başka çözümler de mümkündür — kısa taban bu belirsizliği çözer.</li>
  </ol>
</div>

<h3>TDOA ve hiperboller</h3>
<p>Bir yayıcının $S_0$ ve $S_i$ sensörlerine varış zamanı farkı $\Delta t_i$ ise yol farkı $\Delta d_i = c\,\Delta t_i$ olur. Sabit $\Delta d$ eğrisi hiperboldür:</p>
<p>$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad a = \frac{|\Delta d|}{2}, \quad b = \sqrt{c_0^2 - a^2}$$</p>
<p>Burada $c_0$ iki sensör arasındaki yarım taban uzunluğudur. İki boyutta konum için en az üç sensör (iki bağımsız hiperbol) gerekir; fazlalık sensörler en küçük kareler kestirimi ve hata azaltma sağlar. Sensör saati hatası $\sigma_t$ ise yol farkı hatası $\sigma_d = c\sigma_t$: $1\ \text{ns}$ hata $\approx 30\ \text{cm}$.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: TDOA ve ölçüm hatası</h4>
  <ol>
    <li>Yayıcı $S_0$’a $60\ \text{km}$, $S_1$’e $75\ \text{km}$ uzaklıkta olsun.</li>
    <li>Yol farkı $\Delta d = 15\ \text{km}$; zaman farkı $\Delta t = 15/299\,792{,}458 \approx 50{,}0\ \mu\text{s}$.</li>
    <li>Ölçüm hatası $\sigma_t = 100\ \text{ns}$ ise $\sigma_d = 3\times10^8\times100\times10^{-9} = 30\ \text{m}$.</li>
    <li>Bu 30 m’lik yol farkı hatası, sensör geometrisine bağlı olarak konumda onlarca–yüzlerce metre belirsizliğe büyür (GDOP).</li>
  </ol>
</div>

<h3>FDOA ve birleşik çözüm</h3>
<p>Hareketli bir yayıcı veya sensör için Doppler kayması $f_d = -(v_r/\lambda)$ (tek yönlü). İki sensörde ölçülen kayma farkı FDOA’dır: $\Delta f_i = f_{d,i} - f_{d,0}$. $10\ \text{GHz}$’de ($\lambda = 0{,}03\ \text{m}$) $10\ \text{m/s}$ radyal hız farkı $\Delta f = 10/0{,}03 \approx 333\ \text{Hz}$ yapar. TDOA ve FDOA ölçümleri birleştirilip en küçük kareler veya Gauss–Newton ile çözüldüğünde konum belirsizliği küçülür.</p>
<p>Hata kovaryansı Fisher bilgi matrisinin tersiyle bulunur. Ölçüm vektörü $h(x,y)$ ve ölçüm gürültüsü kovaryansı $W^{-1}$ için:</p>
<p>$$F = J^T W J, \qquad \Sigma = F^{-1}$$</p>
<p>Burada $J = \partial h/\partial(x,y)$ Jacobian’dır. $\Sigma$’nın özdeğerleri ve özvektörleri belirsizlik elipsini verir: büyük eksen $\sqrt{\lambda_1}$, güven düzeyi $k$ için $k\sqrt{\lambda_1}$.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Bir boyutta hata yayılımı</h4>
  <ol>
    <li>Bir ölçümün konum duyarlılığı $\partial h/\partial x = 0{,}02\ \text{km}^{-1}$ ve ölçüm standart sapması $\sigma_h = 0{,}03\ \text{km}$ olsun.</li>
    <li>Konum standart sapması $\sigma_x = \sigma_h / |\partial h/\partial x| = 0{,}03/0{,}02 = 1{,}5\ \text{km}$.</li>
    <li>İkinci bağımsız ölçüm aynı duyarlılıkla eklenirse bilgi iki katına çıkar, standart sapma $\sqrt{2}$ kat azalır: $\approx 1{,}06\ \text{km}$.</li>
    <li>Duyarlılığı 2 katına çıkarmak hatayı yarıya indirir; bu yüzden geometri (GDOP) ölçüm gürültüsü kadar önemlidir.</li>
  </ol>
</div>

<h3>Hata kaynakları ve sınırlar</h3>
<ul>
  <li><strong>Geometri (GDOP):</strong> Sensörler tek hat üzerindeyse hiperboller birbirini keskin kesmez, elips uzar.</li>
  <li><strong>Saat senkronizasyonu:</strong> TDOA’da nanosaniye düzeyi ortak zaman; GNSS ortak zamanı veya kararlı osilatör gerekir.</li>
  <li><strong>Çok yollu yansıma:</strong> Gecikmeli kopyalar hatalı hiperboller üretir; sağlam (robust) kestirim gerekir.</li>
  <li><strong>Yayıncı sessizliği:</strong> Yayın kesilirse pasif ölçüm de kesilir.</li>
  <li><strong>Veri gecikmesi:</strong> Ağda birleştirme gecikmesi ortak resmin tazeliğini etkiler.</li>
</ul>

<h3>Sık yapılan hata</h3>
<p><strong>FDOA için yayıcının veya sensörün hareket etmesini unutmak.</strong> Tüm platformlar durgun ve yayıcı sabitse Doppler kayması sıfırdır; FDOA hiçbir bilgi taşımaz. Ayrıca radarın çift yönlü Doppler’i ($2v_r/\lambda$) ile pasif alıcının tek yönlü Doppler’i ($v_r/\lambda$) karıştırılmamalıdır.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Pasif konumlandırma sistemleri genellikle “tek ölçüm = tek nokta” vaadiyle pazarlanmaz; doğru çıktı, hata elipsi ve güven düzeyiyle birlikte sunulan bir kestirimdir. Harita üzerinde gösterilen elipsin şekli sensör yerleşimine göre saatler içinde değişebilir; operatör bunu görebilmelidir.
</div>
`;
