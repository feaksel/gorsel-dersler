export default String.raw`
<h3>Doğruluk (Bias) ve Hassasiyet (Sigma) ayrımı</h3>
<p>Ölçüm mühendisliğinde <strong>doğruluk</strong> (<em>accuracy / trueness</em>) ölçümlerin ortalamasının gerçek değere yakınlığını, <strong>hassasiyet</strong> (<em>precision</em>) ise ölçümlerin kendi ortalamaları etrafındaki tutarlılığını anlatır. Toplam karesel ortalama hata (<strong>RMSE / RMS</strong>), bu iki farklı bileşeni Pisagor bağıntısıyla birleştirir:</p>

<div class="fcard">
  <span class="flabel">TOPLAM RMS HATA: BİAS + SİGMA</span>
  <div class="fmath">$$\mathrm{RMS} = \sqrt{\mathbb{E}\bigl[(z - x_{\text{gerçek}})^2\bigr]} = \sqrt{b^2 + \sigma^2}$$</div>
  <p>Bias <span class="inline-math">$b=0$</span> olduğunda <span class="inline-math">$\mathrm{RMS} = \sigma$</span> (1σ) olur. Bias büyükse (<span class="inline-math">$|b| \gg \sigma$</span>), filtreleme değil <strong>kalibrasyon</strong> yapılmalıdır; sigma büyükse kalibrasyon yetmez, sensör SNR’ı veya filtre kazancı iyileştirilmelidir.</p>
</div>

<h3>Gauss (Normal) dağılımı: ortalama, varyans ve standart sapma</h3>
<p>Ortalaması <span class="inline-math">$\mu$</span>, varyansı <span class="inline-math">$\sigma^2$</span> olan bir boyutlu normal dağılımın olasılık yoğunluk fonksiyonu (PDF):</p>
<div class="fcard">
  <span class="flabel">1B GAUSS OLASILIK YOĞUNLUĞU</span>
  <div class="fmath">$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$$</div>
  <p>Eğrinin büküm noktaları tam <span class="inline-math">$\mu \pm \sigma$</span> konumundadır. <span class="inline-math">$z = (x-\mu)/\sigma$</span> dönüşümü herhangi bir normal dağılımı standart normal <span class="inline-math">$\mathcal{N}(0,1)$</span> dağılımına indirger.</p>
</div>

<h3>68–95–99,7 kuralı ve mühendislik anlamı</h3>
<p>Standart normal dağılımın simetrik <span class="inline-math">$[-k\sigma, +k\sigma]$</span> aralığındaki kapsama olasılıkları ve dışarıda kalma (kuyruk) oranları:</p>
<div class="fcard">
  <span class="flabel">1B NORMAL DAĞILIM KAPSAMA TABLOSU</span>
  <div class="fmath">$$P(|X-\mu|\le 1\sigma) = 68{,}2689\%, \quad P(|X-\mu|\le 2\sigma) = 95{,}4500\%, \quad P(|X-\mu|\le 3\sigma) = 99{,}7300\%$$</div>
  <p>Dışarıda kalma olasılıkları sırasıyla <span class="inline-math">$\%31{,}73$</span> (<span class="inline-math">$\approx 1/3{,}15$</span>), <span class="inline-math">$\%4{,}55$</span> (<span class="inline-math">$\approx 1/22$</span>) ve <span class="inline-math">$\%0{,}27$</span> (<span class="inline-math">$\approx 1/370$</span>)’dir. <span class="inline-math">$4\sigma$</span>’da taşma <span class="inline-math">$1/15\,787$</span>, <span class="inline-math">$5\sigma$</span>’da <span class="inline-math">$1/1{,}74\times 10^6$</span> olur.</p>
</div>

<h3>Ortalama mutlak hata (MAE) ile 1σ ve 3σ farkı</h3>
<p>Sıfır biaslı bir Gauss hatasında mutlak hatanın beklenen değeri (MAE), standart sapmadan küçüktür:</p>
<div class="fcard">
  <span class="flabel">MAE, MEDYAN (PE) VE 1σ İLİŞKİSİ</span>
  <div class="fmath">$$\mathrm{MAE} = \mathbb{E}[|X-\mu|] = \sqrt{\frac{2}{\pi}}\,\sigma \approx 0{,}7979\,\sigma, \qquad \mathrm{PE}_{50} = 0{,}6745\,\sigma$$</div>
  <p>Yani <span class="inline-math">$1\sigma = 30\ \text{m}$</span> olan bir sensörün ortalama mutlak hatası yalnızca <span class="inline-math">$23{,}9\ \text{m}$</span>, medyan hatası <span class="inline-math">$20{,}2\ \text{m}$</span>, ancak tasarım zarfı olan <span class="inline-math">$3\sigma$</span> tam <span class="inline-math">$90\ \text{m}$</span>’dir!</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 1σ = 30 m şartnamesinin tam profili</h4>
  <ol>
    <li>Bir arayüz belgesinde 1B konum doğruluğu <span class="inline-math">$1\sigma = 30\ \text{m}$</span> (sıfır bias) verilmiş olsun.</li>
    <li>Ölçümlerin <span class="inline-math">$\%50$</span>’si <span class="inline-math">$\pm 0{,}6745 \times 30 = \pm 20{,}2\ \text{m}$</span> içinde kalır.</li>
    <li>Ölçümlerin <span class="inline-math">$\%68{,}27$</span>’si <span class="inline-math">$\pm 30\ \text{m}$</span> içinde, <span class="inline-math">$\%31{,}73$</span>’ü 30 m’nin dışındadır.</li>
    <li>Ölçümlerin <span class="inline-math">$\%95{,}45$</span>’i <span class="inline-math">$\pm 60\ \text{m}$</span>, <span class="inline-math">$\%99{,}73$</span>’ü <span class="inline-math">$\pm 90\ \text{m}$</span> içinde kalır.</li>
    <li>1000 bağımsız görevde ortalama <span class="inline-math">$2{,}7$</span> kez hatanın 90 m’yi aşması beklenir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Kalibre edilmemiş biasın 3σ penceresini çökertmesi</h4>
  <ol>
    <li>Bir sensörün rastgele gürültüsü <span class="inline-math">$\sigma = 10\ \text{m}$</span>, tasarım penceresi ise <span class="inline-math">$[-30\ \text{m}, +30\ \text{m}]$</span> (<span class="inline-math">$\pm 3\sigma$</span>) olsun.</li>
    <li>Kalibrasyon kayması yüzünden <span class="inline-math">$b = +15\ \text{m}$</span> (<span class="inline-math">$+1{,}5\sigma$</span>) bias oluşursa, sağ sınır artık <span class="inline-math">$(30-15)/10 = +1{,}5\sigma$</span>, sol sınır <span class="inline-math">$(-30-15)/10 = -4{,}5\sigma$</span> uzaklıktadır.</li>
    <li>Sağ kuyruk taşması <span class="inline-math">$1 - \Phi(1{,}5) \approx 6{,}68\%$</span> olur! Yani <span class="inline-math">$0{,}27\%$</span> olan kaçırma olasılığı bir anda <strong>25 kat</strong> artarak <span class="inline-math">$\%6{,}68$</span>’e fırlar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Bias ve Sigma ayrıştırılmış RMS bütçesi</h4>
  <ol>
    <li>Bir radar altimetresi 500 m gerçek yükseklikte yapılan testlerde ortalama <span class="inline-math">$506\ \text{m}$</span> okuyor (<span class="inline-math">$b = +6\ \text{m}$</span>) ve standart sapması <span class="inline-math">$\sigma = 2{,}5\ \text{m}$</span> çıkıyor.</li>
    <li>Kalibrasyon öncesi toplam RMS hata: <span class="inline-math">$\mathrm{RMS} = \sqrt{6^2 + 2{,}5^2} = \sqrt{42{,}25} = 6{,}50\ \text{m}$</span>.</li>
    <li>Yazılımla <span class="inline-math">$-6\ \text{m}$</span> ofset kalibrasyonu uygulandığında (kalibrasyon artığı <span class="inline-math">$0{,}5\ \text{m}$</span> kalsın): yeni <span class="inline-math">$\mathrm{RMS} = \sqrt{0{,}5^2 + 2{,}5^2} \approx 2{,}55\ \text{m}$</span> — donanıma dokunmadan <span class="inline-math">$\%61$</span> iyileşme!</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Ölçümlerin %95’i ±2σ içindedir” kuralını tek taraflı sınırlarla karıştırmayın. Çift taraflı %95,0 sınırı <span class="inline-math">$\pm 1{,}96\sigma$</span>, tek taraflı %95 sınırı ise <span class="inline-math">$+1{,}645\sigma$</span>’dır. Ayrıca <span class="inline-math">$1\sigma$</span> değerini asla “maksimum hata” gibi okumayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Örneklem standart sapması hesaplarken <span class="inline-math">$N$</span> yerine <span class="inline-math">$N-1$</span>’e bölmek (Bessel düzeltmesi), özellikle <span class="inline-math">$N < 30$</span> saha testlerinde gerçek <span class="inline-math">$\sigma$</span>’yı olduğundan küçük tahmin etme yanlılığını önler. Referans: <em>JCGM 100:2008 (GUM) §4.2</em>.
</div>
`;
