export default String.raw`
<h3>Parabol anten: geometriden kazanca</h3>
<p>Bir paraboloid, odaktan çıkan ışınları eksene paralel yansıtır; tersinirlik ilkesi gereği uzaktan gelen paralel ışınları da odakta toplar. Bu özellik, uydu yer istasyonlarında yüksek kazanç ve dar hüzme elde etmenin temelidir. Yüzeyin dalga boyuna göre yeterince düzgün olması gerekir; Ka bandında (λ ≈ 1 cm) yüzey hataları milimetre mertebesinde tutulmalıdır.</p>

<div class="fcard">
  <span class="flabel">ANTEN KAZANCI VE HÜZME GENİŞLİĞİ</span>
  <div class="fmath">$$G = \eta\left(\frac{\pi D}{\lambda}\right)^2,\qquad G_{\text{dBi}} = 10\log_{10} G$$</div>
  <div class="fmath">$$\theta_{3\text{dB}} \approx 70^\circ\,\frac{\lambda}{D},\qquad \text{FSPL} = 20\log_{10}\!\left(\frac{4\pi d}{\lambda}\right)$$</div>
  <p><span class="inline-math">$\eta$</span> besleme ve yüzey kayıplarını içeren verimdir (tipik 0,55–0,70). <span class="inline-math">$\lambda = c/f$</span>’dir; 12 GHz’de <span class="inline-math">$\lambda = 2{,}498\ \text{cm}$</span>.</p>
</div>

<div class="fcard">
  <span class="flabel">ALICI PERFORMANSI: G/T VE GÜRÜLTÜ</span>
  <div class="fmath">$$\frac{G}{T}\Big|_{\text{dB/K}} = G_{\text{dBi}} - 10\log_{10} T_{\text{sys}},\qquad T_{\text{sys}} = T_{\text{ant}} + T_{\text{LNB}} + L\,T_0 + \cdots$$</div>
  <p>Burada <span class="inline-math">$L$</span> LNB öncesi kablo kaybı (lineer oran) ve <span class="inline-math">$T_0 = 290\ \text{K}$</span>’dir. LNB’den önceki 1 dB kayıp (<span class="inline-math">$L = 1{,}26$</span>) sisteme yaklaşık 75 K ekler; bu yüzden LNB çanağın hemen odağında olmalıdır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 12 GHz’de 2,4 m çanak</h4>
  <ol>
    <li>Dalga boyu: <span class="inline-math">$\lambda = c/f = 2{,}9979\times10^8 / 12\times10^9 = 0{,}02498\ \text{m}$</span>.</li>
    <li>Çap/dalga boyu: <span class="inline-math">$\pi D/\lambda = \pi\times2{,}4/0{,}02498 = 301{,}9$</span>.</li>
    <li>Kazanç: <span class="inline-math">$G = 0{,}65\times301{,}9^2 = 0{,}65\times91\,140 = 59\,241 \approx 47{,}7\ \text{dBi}$</span>.</li>
    <li>Hüzme genişliği: <span class="inline-math">$\theta_{3\text{dB}} \approx 70^\circ\times0{,}02498/2{,}4 = 0{,}73^\circ$</span>.</li>
    <li>GEO uydusu 0,73°’lik bu hüzme içinde tutulmalıdır; bu yüzden çanak yüzeyi rüzgârda esnemeyecek rijit bir yapıya ve hassas sürücüye sahip olmalıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — G/T hesabı ve LNB gürültüsü</h4>
  <ol>
    <li>Anten kazancı <span class="inline-math">$G = 47{,}7\ \text{dBi}$</span>; anten gürültü sıcaklığı <span class="inline-math">$T_{\text{ant}} = 40\ \text{K}$</span> (yüksek elevasyon, temiz gökyüzü).</li>
    <li>LNB gürültü sıcaklığı <span class="inline-math">$T_{\text{LNB}} = 60\ \text{K}$</span>; LNB öncesi koaksiyel kayıp 0,5 dB → <span class="inline-math">$L = 10^{0{,}05} = 1{,}122$</span>, katkı <span class="inline-math">$(L-1)\times290 \approx 35\ \text{K}$</span>.</li>
    <li>Toplam sistem sıcaklığı (ilk yaklaşım): <span class="inline-math">$T_{\text{sys}} \approx 40 + 60 + 35 = 135\ \text{K}$</span>.</li>
    <li><span class="inline-math">$10\log_{10}135 = 21{,}3\ \text{dB/K}$</span>; <span class="inline-math">$G/T = 47{,}7 - 21{,}3 = 26{,}4\ \text{dB/K}$</span>.</li>
    <li>Kayıp 1,5 dB’ye çıksaydı katkı ≈ 119 K, toplam 219 K, G/T ≈ 24,3 dB/K olurdu; 2,1 dB kayıp demek. Bu yüzden “kablo kalitesi” doğrudan link bütçesine yazılır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — L bandı dönüştürme ve kablo kaybı</h4>
  <ol>
    <li>Ku bandı gelen sinyal 12,2 GHz; LNB yerel osilatörü 10,75 GHz ile karıştırır → ara frekans <span class="inline-math">$f_{\text{IF}} = 12{,}2 - 10{,}75 = 1{,}45\ \text{GHz} = 1450\ \text{MHz}$</span>.</li>
    <li>30 m RG-6 kablonun 1450 MHz’de kaybı ≈ 0,3 dB/m → 9 dB. Bu kayıp sinyalin gücünü düşürür; ancak gürültü de aynı oranda düştüğü için SNR bozulmaz, yalnızca alıcı giriş seviyesi düşer.</li>
    <li>Buna karşılık aynı kayıp LNB’den <em>önce</em> olsaydı gürültü tabanını yükseltir ve G/T’yi bozardı. Bu ayrım, düşük gürültülü kuvvetlendiricinin neden antene yakın olması gerektiğini açıklar.</li>
    <li>Yukarı yönde modem L bandı (ör. 1400 MHz) üretir; BUC yerel osilatörüyle 14,0 GHz’e çevirir: <span class="inline-math">$f_{\text{RF}} = 14{,}0\ \text{GHz}$</span> (Ku yukarı yön).</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Anten kazancını hesaplarken çapı metre, dalga boyunu milimetre bırakıp oranı yanlış kurmak ya da <span class="inline-math">$G = \eta(\pi D/\lambda)^2$</span> sonucunu dB’ye çevirmeyi unutmak. Ayrıca G/T’de T’nin <strong>lineer kelvin</strong> cinsinden toplanıp sonra dB’ye çevrilmesi gerekir; dB değerleri doğrudan toplanamaz. 100 K + 50 K = 150 K’dir, 20 dBK + 17 dBK ≠ 37 dBK.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Sahada anten montajından sonra “güneş gürültüsü” veya uydu taşıyıcısıyla hizalama yapılır: çanak azimut/elevasyon ve besleme odak konumu ince ayarlanırken alınan C/N₀ izlenir. Yağmurda LNB önündeki besleme kapağında su birikmesi bile birkaç dB kayba yol açabilir; düzenli bakım ve nem tahliyesi link bütçesinin sessiz kahramanıdır.
</div>

<h3>Takip ve SDR: sinyali yörüngede izlemek</h3>
<p>Alçak yörüngeli bir uydu dakikalar içinde gökyüzünü kat eder. TLE’den hesaplanan azimut–elevasyon tablosu anten sürücüsüne yüklenir; yüksek kazançlı dar hüzme antenlerde ek olarak kapalı çevrim takip (konik tarama, monopulse veya adım takip) kullanılır. SDR alıcıda ise LNB çıkışı doğrudan örneklenir; yazılımda sayısal aşağı dönüştürme, kanal filtreleme, Doppler ön-düzeltmesi ve demodülasyon yapılır. Spektrum şelalesi, geçiş sırasında taşıyıcının S biçimli Doppler izini görselleştirir; bu izin şekli laboratuvardaki Doppler modülüyle doğrulanabilir.</p>

<p><strong>Kaynaklar:</strong> Balanis, <em>Antenna Theory: Analysis and Design</em>; Maral &amp; Bousquet, <em>Satellite Communications Systems</em>; ARRL <em>Radio Amateur’s Handbook</em> (EME/uydu istasyonları); ITU-R P.676 (atmosferik soğurma); GNU Radio ve SatNOGS topluluk dokümantasyonu.</p>
`;
