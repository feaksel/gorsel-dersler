export default String.raw`
<h3>Neden hiçbir şey “yukarıdan tutmuyor”?</h3>
<p>Bir uyduyu yörüngede tutan şey bir direk, bir ip ya da kaldırma kuvveti değildir; tek etken kütleçekimdir. Uydu, Dünya’nın merkezine doğru sürekli ivmelenir. Ancak yatay hızı o kadar büyüktür ki, bu düşüş sırasında kat ettiği yatay yol, Dünya yüzeyinin aşağı doğru kavislenmesiyle tam olarak eşleşir. Sonuç: uydu yüzeye hiçbir zaman ulaşamaz. Uzay aracının içindeki mikrogravite hissi de bu serbest düşüşün sonucudur; kütleçekim yok olmamıştır, sadece araç ve içindeki her şey birlikte düşmektedir.</p>

<div class="fcard">
  <span class="flabel">MERKEZCİL İVME VE KÜTLEÇEKİM</span>
  <div class="fmath">$$a_c = \frac{v^2}{r}, \qquad g(r) = \frac{GM}{r^2} = \frac{\mu}{r^2}$$</div>
  <p>Dairesel yörüngede bu iki ivme eşitlenir: <span class="inline-math">$\frac{v^2}{r} = \frac{\mu}{r^2}$</span>. Buradan dairesel yörünge hızı ve periyot çıkar.</p>
</div>

<div class="fcard">
  <span class="flabel">DAİRESEL YÖRÜNGE HIZI VE PERİYOT</span>
  <div class="fmath">$$v_c = \sqrt{\frac{\mu}{r}}, \qquad T = \frac{2\pi r}{v_c} = 2\pi\sqrt{\frac{r^3}{\mu}}$$</div>
  <p>Dünya için <span class="inline-math">$\mu = 398\,600{,}4418\ \text{km}^3/\text{s}^2$</span> ve ortalama yarıçap <span class="inline-math">$R_\oplus = 6371\ \text{km}$</span> alınır. Burada <span class="inline-math">$r$</span> yüzeyden yükseklik değil, <strong>Dünya’nın merkezinden uzaklıktır</strong>.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 400 km irtifada dairesel yörünge</h4>
  <ol>
    <li>Yörünge yarıçapı: <span class="inline-math">$r = 6371 + 400 = 6771\ \text{km}$</span>.</li>
    <li>Hız: <span class="inline-math">$v_c = \sqrt{398600{,}4418 / 6771} = \sqrt{58{,}87} \approx 7{,}673\ \text{km/s}$</span>.</li>
    <li>Periyot: <span class="inline-math">$T = 2\pi\sqrt{6771^3 / 398600{,}4418} \approx 5545\ \text{s} \approx 92{,}4\ \text{dk}$</span>.</li>
    <li>Günde tur sayısı: <span class="inline-math">$86\,164 / 5545 \approx 15{,}5$</span> yörünge (yıldız günü esas alınarak).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Jeostasyoner irtifayı türetmek</h4>
  <ol>
    <li>Jeostasyoner uydunun periyodu bir yıldız günüdür: <span class="inline-math">$T = 86\,164\ \text{s}$</span> (23 sa 56 dk 4 s), Güneş günü olan 24 sa değil.</li>
    <li>Yarıçap: <span class="inline-math">$r = \left(\mu T^2 / 4\pi^2\right)^{1/3}$</span>.</li>
    <li>Sayısal: <span class="inline-math">$T^2 = 7{,}424\times10^9\ \text{s}^2$</span>; <span class="inline-math">$\mu T^2/4\pi^2 \approx 7{,}497\times10^{19}\ \text{km}^3$</span>; küp kökü <span class="inline-math">$r \approx 42\,164\ \text{km}$</span> (ekvator yarıçapı 6378 km alındığında; ortalama yarıçap 6371 km ile aynı hesap 42 157 km verir).</li>
    <li>İrtifa: standart GEO irtifası ekvator yarıçapına göredir: <span class="inline-math">$h = 42\,164 - 6378 = 35\,786\ \text{km}$</span>.</li>
    <li>Hız: <span class="inline-math">$v_c = \sqrt{398600{,}4418 / 42164} \approx 3{,}075\ \text{km/s}$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kaçış hızı ve enerji</h4>
  <ol>
    <li>Dünya yüzeyinde dairesel hız: <span class="inline-math">$v_c(R_\oplus) = \sqrt{398600{,}4418/6371} \approx 7{,}910\ \text{km/s}$</span>.</li>
    <li>Kaçış hızı <span class="inline-math">$v_{esc} = \sqrt{2\mu/r} = \sqrt{2}\,v_c \approx 11{,}19\ \text{km/s}$</span>.</li>
    <li>Özgül enerji: <span class="inline-math">$\varepsilon = v^2/2 - \mu/r$</span>. 400 km dairesel yörüngede <span class="inline-math">$\varepsilon = -\mu/(2r) \approx -29{,}43\ \text{km}^2/\text{s}^2$</span>.</li>
    <li>400 km’den kaçmak için gereken ek hız: <span class="inline-math">$\Delta v = (\sqrt{2}-1)v_c \approx 0{,}414\times7{,}673 \approx 3{,}18\ \text{km/s}$</span>. Bu yüzden LEO’dan kaçış, yörüngeye çıkmaktan kıyasla çok daha pahalı bir manevradır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> “400 km irtifada yerçekimi yoktur” ya da “uydu ağırlıksızdır” demek. 400 km’de yerçekimi ivmesi <span class="inline-math">$g = \mu/r^2 \approx 8{,}69\ \text{m/s}^2$</span>, yani yüzeydeki 9,81 m/s²’nin yaklaşık %89’udur. Ağırlıksızlık hissi kütleçekimin yokluğundan değil, serbest düşüşten kaynaklanır. İkinci yaygın hata ise hesaplara irtifayı doğrudan <span class="inline-math">$r$</span> olarak koymaktır; <span class="inline-math">$r = R_\oplus + h$</span> yazılmazsa hız ve periyot %6–10 yanlış çıkar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Gerçek görevlerde yörünge hiçbir zaman mükemmel dairesel değildir ve tek kütleçekim kaynağı Dünya değildir: Dünya’nın basıklığı (J2), Güneş ve Ay’ın çekimi, güneş ışınım basıncı ve seyrek atmosfer sürüklemesi yörüngeyi sürekli bozar. Operasyon ekipleri bu yüzden düzenli “station-keeping” manevraları planlar; CubeSat gibi itkisiz uydularda ise yörünge yüksekliği baştan sürükleme ömrüne göre seçilir.
</div>

<h3>Gerçek ölçekli yörüngeler</h3>
<p>Bir yörünge şeması çizerken Dünya’yı küçük bir daire, yörüngeyi de keyfi büyük bir halka yapmak sezgileri yanıltır. 400 km irtifadaki bir yörüngenin yarıçapı Dünya yarıçapının yalnızca <span class="inline-math">$6771/6371 \approx 1{,}06$</span> katıdır; yani uydu yüzeyin hemen üstünde bir kabukta dolanır. Buna karşılık GEO yarıçapı Dünya’nın yaklaşık 6,6 katıdır. Bu dersteki yörünge sahneleri ve laboratuvarları, Dünya ile yörüngeyi aynı ölçekte çizer; etiketlerde yarıçap ve irtifa km cinsinden ayrı ayrı belirtilir.</p>

<div class="key-grid">
  <div><strong>400 km LEO</strong><span>r = 6771 km · v ≈ 7,67 km/s · T ≈ 92,4 dk</span></div>
  <div><strong>20 200 km MEO (GPS)</strong><span>r = 26 571 km · v ≈ 3,87 km/s · T ≈ 11 sa 58 dk</span></div>
  <div><strong>35 786 km GEO</strong><span>r = 42 157 km · v ≈ 3,07 km/s · T ≈ 23 sa 56 dk</span></div>
  <div><strong>Yüzey kaçış hızı</strong><span>v_esc ≈ 11,2 km/s · dairesel hız ≈ 7,91 km/s</span></div>
</div>

<p><strong>Kaynaklar:</strong> Newton, <em>Philosophiae Naturalis Principia Mathematica</em> (1687); WGS-84 / EGM96 jeodezik sabitleri; NASA “Basics of Space Flight — Orbits” ders notları; Vallado, <em>Fundamentals of Astrodynamics and Applications</em> (4. baskı, 2013).</p>
`;
