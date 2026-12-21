export default String.raw`
<h3>Gök mekaniğinin iki katmanı: Kepler ve Newton</h3>
<p>Kepler’in üç yasası gözlemden çıkmış kinematik kurallardır; Newton’un kütleçekim yasası ise bu kuralların nedenini açıklar. Bağlı bir yörünge, odaklarından birinde merkezî kütlenin bulunduğu bir elipstir. Uydunun yarıçap vektörü eşit zamanlarda eşit alan süpürdüğü için uydu perijede hızlı, apojede yavaştır. Periyodun karesi ise yarı büyük eksenin küpüyle orantılıdır.</p>

<div class="fcard">
  <span class="flabel">KEPLER’İN ÜÇÜNCÜ YASASI (NEWTON FORMU)</span>
  <div class="fmath">$$T^2 = \frac{4\pi^2}{\mu}a^3 \quad\Longrightarrow\quad T = 2\pi\sqrt{\frac{a^3}{\mu}}$$</div>
  <p>Burada <span class="inline-math">$a$</span> yarı büyük eksendir; ortalama yörünge yarıçapı değil, elipsin en uzun yarıçapıdır. Dairesel yörüngede <span class="inline-math">$a = r$</span> olur.</p>
</div>

<div class="fcard">
  <span class="flabel">VIS-VIVA VE ÖZGÜL ENERJİ</span>
  <div class="fmath">$$v^2 = \mu\left(\frac{2}{r} - \frac{1}{a}\right), \qquad \varepsilon = \frac{v^2}{2} - \frac{\mu}{r} = -\frac{\mu}{2a}$$</div>
  <p>Hız yalnızca anlık uzaklık <span class="inline-math">$r$</span> ve <span class="inline-math">$a$</span>’ya bağlıdır; uydunun kütlesi denklemden düşer. <span class="inline-math">$a$</span> büyüdükçe enerji sıfıra yaklaşır; <span class="inline-math">$a \to \infty$</span> parabolik kaçış yörüngesine karşılık gelir.</p>
</div>

<h3>Yörüngeyi tanımlayan altı eleman</h3>
<table>
  <tr><th>Eleman</th><th>Anlamı</th><th>Tipik aralık</th></tr>
  <tr><td><span class="inline-math">$a$</span></td><td>Yarı büyük eksen; boyut ve periyot</td><td>LEO’da ≈ 6 700–8 400 km</td></tr>
  <tr><td><span class="inline-math">$e$</span></td><td>Eksantriklik; elipsin basıklığı</td><td>0 (daire) – 0,9+</td></tr>
  <tr><td><span class="inline-math">$i$</span></td><td>Eğim; yörünge ile ekvator arası açı</td><td>0°–98° (SSO ≈ 98°)</td></tr>
  <tr><td><span class="inline-math">$\Omega$</span></td><td>Yükselen düğümün sağ açıklığı</td><td>0°–360°</td></tr>
  <tr><td><span class="inline-math">$\omega$</span></td><td>Perijee argümanı</td><td>0°–360°</td></tr>
  <tr><td><span class="inline-math">$\nu$ (veya <span class="inline-math">$M_0$</span>)</span></td><td>Uydunun yörüngedeki anlık açısal konumu</td><td>0°–360°</td></tr>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1 — Molniya benzeri yüksek eksantrikli yörünge</h4>
  <ol>
    <li>Veriler: <span class="inline-math">$a = 26\,554\ \text{km}$</span>, <span class="inline-math">$e = 0{,}74$</span>.</li>
    <li>Perijee ve apojee: <span class="inline-math">$r_p = a(1-e) = 26\,554\times0{,}26 = 6904\ \text{km}$</span> (irtifa ≈ 533 km); <span class="inline-math">$r_a = a(1+e) = 46\,204\ \text{km}$</span> (irtifa ≈ 39 833 km).</li>
    <li>Periyot: <span class="inline-math">$T = 2\pi\sqrt{26554^3/398600} \approx 43\,066\ \text{s} \approx 11{,}96\ \text{sa}$</span> — yarı günlük yörünge.</li>
    <li>Perijede hız: <span class="inline-math">$v_p = \sqrt{398600\,(2/6904 - 1/26554)} \approx 10{,}02\ \text{km/s}$</span>.</li>
    <li>Apojede hız: <span class="inline-math">$v_a = \sqrt{398600\,(2/46204 - 1/26554)} \approx 1{,}50\ \text{km/s}$</span>.</li>
    <li>Açısal momentum korunumu: <span class="inline-math">$r_p v_p = r_a v_a \approx 69\,200\ \text{km}^2/\text{s}$</span>. Hız oranı <span class="inline-math">$v_p/v_a = r_a/r_p \approx 6{,}7$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — LEO 200 km’den GEO’ya Hohmann transferi</h4>
  <ol>
    <li>Başlangıç yarıçapı <span class="inline-math">$r_1 = 6371 + 200 = 6571\ \text{km}$</span>; hedef <span class="inline-math">$r_2 = 42\,157\ \text{km}$</span>.</li>
    <li>Transfer elipsinin yarı büyük ekseni: <span class="inline-math">$a_t = (r_1 + r_2)/2 = 24\,364\ \text{km}$</span>.</li>
    <li>Dairesel hızlar: <span class="inline-math">$v_{c1} = \sqrt{398600/6571} = 7{,}788\ \text{km/s}$</span>; <span class="inline-math">$v_{c2} = 3{,}075\ \text{km/s}$</span>.</li>
    <li>Transfer hızları: <span class="inline-math">$v_{p} = \sqrt{398600(2/6571 - 1/24364)} = 10{,}245\ \text{km/s}$</span>; <span class="inline-math">$v_{a} = \sqrt{398600(2/42157 - 1/24364)} = 1{,}597\ \text{km/s}$</span>.</li>
    <li>Motor darbeleri: <span class="inline-math">$\Delta v_1 = 10{,}245 - 7{,}788 = 2{,}457\ \text{km/s}$</span>; <span class="inline-math">$\Delta v_2 = 3{,}075 - 1{,}597 = 1{,}478\ \text{km/s}$</span>; toplam <span class="inline-math">$3{,}935\ \text{km/s}$</span>.</li>
    <li>Transfer süresi: <span class="inline-math">$t = T_t/2 = \pi\sqrt{a_t^3/\mu} \approx 18\,925\ \text{s} \approx 5{,}26\ \text{sa}$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 400 km dairesel yörüngeden kaçış manevrası</h4>
  <ol>
    <li>Mevcut hız: <span class="inline-math">$v_c = 7{,}673\ \text{km/s}$</span>; mevcut özgül enerji <span class="inline-math">$\varepsilon = -\mu/(2r) = -29{,}43\ \text{km}^2/\text{s}^2$</span>.</li>
    <li>Kaçış için enerji sıfır olmalıdır: <span class="inline-math">$v_{esc} = \sqrt{2\mu/r} = \sqrt{2}\,v_c = 10{,}851\ \text{km/s}$</span>.</li>
    <li>Gereken tek darbe: <span class="inline-math">$\Delta v = v_{esc} - v_c = 3{,}178\ \text{km/s}$</span>.</li>
    <li>Dikkat: Bu değer “Dünya’dan kurtulmak” için 400 km yörüngedeki bir uyduya uygulanacak darbedir; Dünya yüzeyinden hesaplanan 11,2 km/s ile karıştırılmamalıdır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Yörünge değiştirme manevralarında “yükseğe çıkmak için sürekli motora basmak gerekir” sanılır. Oysa Hohmann transferinde iki kısa teğetsel darbe yeterlidir; motoru perijede çalıştırmak yörüngeyi uzatır, apojede tekrar çalıştırmak daireselleştirir. Başka bir sık hata, perijee ve apojee hızlarını birbirine karıştırmak ya da eksantriklikte <span class="inline-math">$r_p = a(1-e)$</span> yerine <span class="inline-math">$a(1+e)$</span> kullanmaktır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Gerçek GEO fırlatmalarında Hohmann transferi sıklıkla eğim değişimiyle birleştirilir: fırlatma sahasının enlemi yüzünden transfer yörüngesi ekvatorla birkaç derece eğik başlar. Apjedeki tek bir darbe hem yörüngeyi daireselleştirir hem de eğimi sıfıra indirir; motor darbe vektörünün yönü bu yüzden dikkatle hesaplanır (örneğin Ariane 5 GTO’ları 6–7° eğimle başlar).
</div>

<h3>Yörünge aileleri ve seçim ödünleşimi</h3>
<p>Alçak yörünge (LEO) küçük çanak ve düşük gecikme sunar, ancak tek uydu bir noktadan dakikalar içinde geçip gider ve atmosferik sürükleme görev ömrünü sınırlar. Orta yörünge (MEO) GNSS gibi geniş kapsama ve orta gecikme isteyen sistemlere uygundur. Jeostasyoner yörünge (GEO) sabit bakış açısı ve sürekli kapsama sağlar; bedeli 35 786 km yolun getirdiği yaklaşık 239 ms gidiş-dönüş gecikmesi ve yüksek fırlatma maliyetidir. Yüksek eksantrikli yörüngeler (HEO) ise özellikle kutuplara yakın bölgelerde uzun süreli görüş için tercih edilir.</p>

<p><strong>Kaynaklar:</strong> Vallado, <em>Fundamentals of Astrodynamics and Applications</em>; Curtis, <em>Orbital Mechanics for Engineering Students</em>; NASA “Basics of Space Flight”; ESA “Types of Orbits”; Cal Poly CDS notları.</p>
`;
