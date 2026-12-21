export default String.raw`
<h3>Uzay bir sıcaklık değil, bir enerji dengesidir</h3>
<p>“Uzay eksi 270 derecedir” ifadesi yanıltıcıdır; sıcaklık maddeye ait bir istatistiksel büyüklüktür, vakumun sıcaklığı yoktur. Bir uydunun sıcaklığı, soğurduğu güneş ve albedo ışınımı, içindeki elektronik kayıplar ve yaydığı kızılötesi ışımanın dengesinden belirlenir. Isı transferi yalnızca ışıma ile gerçekleşir.</p>

<div class="fcard">
  <span class="flabel">IŞIMA DENGESİ</span>
  <div class="fmath">$$P_{\text{soğur}} = \alpha A_{\perp} S_0, \qquad P_{\text{yay}} = \varepsilon\sigma A T^4, \qquad \sigma = 5{,}670374419\times10^{-8}\ \frac{\text{W}}{\text{m}^2\text{K}^4}$$</div>
  <p>Güneşe dik bir yüzey için <span class="inline-math">$S_0 \approx 1361\ \text{W/m}^2$</span> (1 AU). İnce bir plaka her iki yüzünden de ışıyorsa yayılan güç iki katına çıkar; pratikte yüzey oranı <span class="inline-math">$A_{\text{radyasyon}}/A_{\text{güneş}}$</span> hesaba katılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Dengede yüzey sıcaklığı</h4>
  <ol>
    <li>Tek yüzü güneşe bakan, arka yüzü yalıtılmış bir yüzey için denge: <span class="inline-math">$\alpha S_0 = \varepsilon\sigma T^4$</span>.</li>
    <li><span class="inline-math">$T = \left(\dfrac{\alpha S_0}{\varepsilon\sigma}\right)^{1/4}$</span>.</li>
    <li><span class="inline-math">$\alpha/\varepsilon = 1$</span> için: <span class="inline-math">$T = (1361/5{,}67\times10^{-8})^{1/4} \approx 394\ \text{K} \approx 121\ ^\circ\text{C}$</span>.</li>
    <li>Beyaz boya gibi <span class="inline-math">$\alpha/\varepsilon = 0{,}3$</span> bir yüzeyde: <span class="inline-math">$T = 394\times0{,}3^{1/4} \approx 292\ \text{K} \approx 19\ ^\circ\text{C}$</span>.</li>
    <li>Koyu, düşük emisiviteli <span class="inline-math">$\alpha/\varepsilon = 3$</span> yüzeyde: <span class="inline-math">$T \approx 518\ \text{K} \approx 245\ ^\circ\text{C}$</span>. Demek ki kaplama seçimi sıcaklığı onlarca derece değiştirir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Tutulma oranı ve süresi</h4>
  <ol>
    <li>550 km irtifada <span class="inline-math">$r = 6921\ \text{km}$</span>, periyot <span class="inline-math">$T = 2\pi\sqrt{6921^3/398600} \approx 5730\ \text{s} \approx 95{,}5\ \text{dk}$</span>.</li>
    <li>Güneş yörünge düzlemindeyken (β = 0) silindirik gölge modeliyle tutulma oranı: <span class="inline-math">$f_e = \frac{1}{\pi}\arcsin(R_\oplus/r)$</span>.</li>
    <li><span class="inline-math">$\arcsin(6371/6921) = \arcsin(0{,}9205) = 1{,}169\ \text{rad}$</span>; <span class="inline-math">$f_e = 1{,}169/\pi = 0{,}3722$</span>, yani yörüngenin ≈ %37,2’si gölgede.</li>
    <li>Tutulma süresi: <span class="inline-math">$0{,}3722\times95{,}5 \approx 35{,}6\ \text{dk}$</span>; güneşli süre ≈ 60,0 dk (59,95 dk).</li>
    <li>Genel beta açısı formülü: <span class="inline-math">$f_e = \frac{1}{\pi}\arccos\!\left(\frac{\sqrt{r^2-R_\oplus^2}}{r\cos\beta}\right)$</span>; argüman 1’i aşarsa tutulma yoktur. 550 km için sınır <span class="inline-math">$\beta^\ast = \arccos(0{,}3905) \approx 67{,}0^\circ$</span>’dir; β = 60°’de <span class="inline-math">$f_e \approx 21{,}5\%$</span>’e düşer.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Yörüngede ısınan elektronik kutusu</h4>
  <ol>
    <li>Yüzey alanı <span class="inline-math">$A = 0{,}12\ \text{m}^2$</span>, emisivite <span class="inline-math">$\varepsilon = 0{,}85$</span>, iç tüketim <span class="inline-math">$P_{\text{iç}} = 8\ \text{W}$</span>, gölgede güneş yok diyelim.</li>
    <li>Denge: <span class="inline-math">$P_{\text{iç}} = \varepsilon\sigma A T^4$</span>.</li>
    <li><span class="inline-math">$T^4 = \dfrac{8}{0{,}85\times5{,}67\times10^{-8}\times0{,}12} = 1{,}383\times10^9\ \text{K}^4$</span>.</li>
    <li><span class="inline-math">$T \approx 193\ \text{K} \approx -80\ ^\circ\text{C}$</span>. Bu değer tipik elektronik alt sınırının (−40 °C) çok altındadır; tasarımcı ya ısıtıcı ekler ya da radyatör alanını/kaplamayı değiştirir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Güneş akısını her yüzey için tam <span class="inline-math">$1361\ \text{W/m}^2$</span> almak. Güneşe eğik bir panel <span class="inline-math">$\cos\theta$</span> ile daha az güç soğurur (bir uydu yüzeyi güneşle 60° yapıyorsa yalnızca yarısını alır). İkinci hata, ışıma alanını soğurma alanına eşit saymaktır; çoğu yüzey her iki yüzünden ışır ve radyatörler özellikle büyük alanla tasarlanır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Alçak yörüngede Güney Atlantik Anomalisi üzerinden geçişlerde parçacık akısı belirgin artar; bazı uydular bu bölgede yüksek hassasiyetli sensörlerini kapatır veya bellek taraması başlatır. Ayrıca Kapton ve polimer yüzeyler atomik oksijenle erozyona uğradığı için yüzey kaplamaları görev ömrü boyunca değişir; termal model, görev başı ve görev sonu arasındaki bu değişimi de kapsayacak biçimde güncellenir.
</div>

<h3>Radyasyon ve enkaz: iki görünmez tehdit</h3>
<p>Van Allen kuşakları, manyetik alanda yakalanmış yüksek enerjili proton ve elektronlardan oluşur. Toplam iyonlaştırıcı doz güneş hücrelerinin verimini düşürür ve CMOS devrelerin eşik gerilimlerini kaydırır. Tek olay bozulmaları (SEU) geçici bit hatalarıdır; ECC bellek, watchdog ve periyodik yeniden yükleme ile yönetilir. Alçak yörüngede atmosferin seyrek kalıntısı sürükleme yaratır; 400 km’de bir uydu yılda birkaç kilometre–onlarca kilometre alçalabilir. Enkaz riski ise hızdan gelir: 800 km’de yörüngesel hız ≈ 7,5 km/s olduğundan 1 cm’lik bir parça bile ciddi hasar verebilir. Görev sonu yörüngeden çıkarma kuralları (IADC 25 yıl kılavuzu, yeni LEO görevleri için FCC 5 yıl kuralı) bu yüzden tasarımın ayrılmaz parçasıdır.</p>

<p><strong>Kaynaklar:</strong> NASA “Space Environment” ve “Spacecraft Thermal Control” el kitapları; ECSS-E-ST-10-04C (Space environment); ECSS-E-ST-10-03C (Testing); IADC Space Debris Mitigation Guidelines (Rev. 3, 2021); FCC Second Report and Order (2022) 5-year deorbit rule.</p>
`;
