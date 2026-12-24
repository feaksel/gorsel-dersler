export default String.raw`
<h3>Neden kusursuz ölçüm yoktur?</h3>
<p>Fiziksel dünyada herhangi bir niceliği (mesafe, açı, hız, zaman veya sıcaklık) ölçen her sensör, gerçek değerin üzerine çeşitli bozucu etkiler bindirir. Bir ölçüm sonucu <span class="inline-math">$z$</span> genel olarak üç bileşenin toplamı biçiminde modellenir:</p>

<div class="fcard">
  <span class="flabel">TEMEL ÖLÇÜM MODELİ</span>
  <div class="fmath">$$z = x_{\text{gerçek}} + b + \varepsilon, \qquad \mathbb{E}[\varepsilon] = 0,\quad \mathrm{Var}(\varepsilon) = \sigma^2$$</div>
  <p>Burada <span class="inline-math">$x_{\text{gerçek}}$</span> bilinmeyen gerçek değer, <span class="inline-math">$b$</span> sistematik sapma (<em>bias</em>), <span class="inline-math">$\varepsilon$</span> ise sıfır ortalamalı ve <span class="inline-math">$\sigma$</span> standart sapmalı rastgele ölçüm gürültüsüdür.</p>
</div>

<p>Bu rastgele gürültü tek bir kusurdan değil, birbirinden bağımsız fiziksel süreçlerin birleşiminden doğar: alıcı devrelerdeki Johnson–Nyquist termal gürültüsü (<span class="inline-math">$P_n = k_B T B$</span>), analog-sayısal çevirici kuantizasyon adımı (<span class="inline-math">$\sigma_q = \Delta / \sqrt{12}$</span>), atmosferik kırılma dalgalanmaları, yerel osilatör faz gürültüsü ve mekanik titreşimler. Bu yüzden aynı hedefi ardışık 10 kez ölçtüğünüzde 10 farklı sayı görmeniz arıza değil, ölçüm fiziğinin doğal imzasıdır.</p>

<h3>Deterministik düşünceden olasılıksal mühendisliğe</h3>
<p>Deterministik yaklaşım bir niceliği tek bir sayı (<span class="inline-math">$R = 10\,000\ \text{m}$</span>) olarak görür. Oysa gerçek bir sistem tasarımında şu soruyu sorarsınız: <em>“Gerçek hedef, sensörün raporladığı noktanın etrafındaki hangi zarfın içinde ve hangi olasılıkla bulunur?”</em> Bu geçiş, mühendisliği bir “tek değer hesaplama” disiplininden <strong>olasılık yoğunluk fonksiyonlarını (PDF) ve hata zarflarını yönetme</strong> disiplinine dönüştürür.</p>

<div class="fcard">
  <span class="flabel">GÜVEN ARALIĞI VE HATA ZARFI</span>
  <div class="fmath">$$P\!\left(|z - x_{\text{gerçek}}| \le k\sigma\right) = \int_{-k\sigma}^{+k\sigma} \frac{1}{\sigma\sqrt{2\pi}} e^{-u^2/(2\sigma^2)}\,du = \mathrm{erf}\!\left(\frac{k}{\sqrt{2}}\right)$$</div>
  <p><span class="inline-math">$k=1$</span> için <span class="inline-math">$\%68{,}27$</span>, <span class="inline-math">$k=2$</span> için <span class="inline-math">$\%95{,}45$</span> ve <span class="inline-math">$k=3$</span> için <span class="inline-math">$\%99{,}73$</span> olasılık elde edilir. Sistem tasarımı daima bu olasılık hedefiyle birlikte tanımlanır.</p>
</div>

<h3>Ceres’ten modern hata bütçelerine: en küçük kareler</h3>
<p>1801’de Giuseppe Piazzi’nin yalnızca 40 gün gözlemleyebildiği cüce gezegen Ceres, Güneş arkasında kaybolduğunda gökbilimciler yalnızca birkaç derecelik gürültülü açı verisiyle tam yörüngeyi bulamıyordu. 24 yaşındaki Carl Friedrich Gauss, gözlem artıklarının (<span class="inline-math">$r_i = z_i - \hat{z}_i(\theta)$</span>) karelerinin toplamını en küçükleyen <strong>en küçük kareler</strong> (<em>least squares</em>) yöntemini kurdu:</p>
<div class="fcard">
  <span class="flabel">EN KÜÇÜK KARELER KRİTERİ (GAUSS, 1801 / 1809)</span>
  <div class="fmath">$$\hat{\theta} = \arg\min_{\theta} \sum_{i=1}^{N} \bigl(z_i - h_i(\theta)\bigr)^2$$</div>
  <p>Gauss, <em>Theoria Motus</em> (1809) eserinde, ölçüm hataları normal (Gauss) dağılımlıysa en küçük kareler kestiricisinin aynı zamanda <strong>en büyük olabilirlik (MLE)</strong> kestiricisi olduğunu kanıtladı.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 10 ardışık mesafe ölçümünden ortalama ve 1σ</h4>
  <ol>
    <li>Bir lazer telemetre sabit bir hedefe karşı şu 10 okumayı (metre) üretiyor: <span class="inline-math">$10002, 9995, 10008, 9999, 10004, 9992, 10001, 10006, 9996, 9997$</span>.</li>
    <li>Örneklem ortalaması: <span class="inline-math">$\bar{z} = \frac{1}{10}\sum z_i = 100\,000 / 10 = 10\,000{,}0\ \text{m}$</span>.</li>
    <li>Sapma kareleri toplamı: <span class="inline-math">$2^2+(-5)^2+8^2+(-1)^2+4^2+(-8)^2+1^2+6^2+(-4)^2+(-3)^2 = 4+25+64+1+16+64+1+36+16+9 = 236\ \text{m}^2$</span>.</li>
    <li>Yansız örneklem standart sapması (<span class="inline-math">$N-1=9$</span>): <span class="inline-math">$s = \sqrt{236/9} \approx \sqrt{26{,}22} \approx 5{,}12\ \text{m}$</span> (<span class="inline-math">$1\sigma$</span>).</li>
    <li>Bu sensör için 1B <span class="inline-math">$3\sigma$</span> saçılım zarfı <span class="inline-math">$\pm 3 \times 5{,}12 \approx \pm 15{,}4\ \text{m}$</span> olarak öngörülür.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: ADC kuantizasyon belirsizliği (B-bit sayısallaştırma)</h4>
  <ol>
    <li>Tam ölçeği <span class="inline-math">$R_{\max} = 4096\ \text{m}$</span> olan bir menzil sayacının 12 bitlik çözünürlüğü: <span class="inline-math">$\Delta = 4096 / 2^{12} = 1{,}0\ \text{m}$</span>.</li>
    <li>Kuantizasyon hatası <span class="inline-math">$[-\Delta/2, +\Delta/2]$</span> aralığında düzgün dağıldığından standart sapması: <span class="inline-math">$\sigma_q = \Delta / \sqrt{12} = 1{,}0 / 3{,}464 \approx 0{,}289\ \text{m}$</span>.</li>
    <li>Sensörün kendi termal gürültüsü <span class="inline-math">$\sigma_{\text{termal}} = 3{,}0\ \text{m}$</span> ise kuantizasyonun toplam <span class="inline-math">$1\sigma$</span>’ya etkisi: <span class="inline-math">$\sqrt{3^2 + 0{,}289^2} \approx 3{,}014\ \text{m}$</span> — yalnızca <span class="inline-math">$\%0{,}5$</span> artış.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: N ölçümün ortalamasının belirsizliği</h4>
  <ol>
    <li>Tek ölçümün rastgele hatası <span class="inline-math">$\sigma = 12\ \text{m}$</span> olsun (bias <span class="inline-math">$b = 0$</span>).</li>
    <li>Bağımsız <span class="inline-math">$N = 16$</span> ölçümün ortalamasının standart sapması: <span class="inline-math">$\sigma_{\bar{z}} = \sigma / \sqrt{N} = 12 / \sqrt{16} = 3{,}0\ \text{m}$</span>.</li>
    <li>Eğer cihazda <span class="inline-math">$b = +8\ \text{m}$</span> sistematik sapma varsa, <span class="inline-math">$N = 16$</span> ortalama rastgele gürültüyü 3 m’ye düşürür ama <span class="inline-math">$+8\ \text{m}$</span> bias hiç azalmaz!</li>
  </ol>
</div>

<h3>Sistem mühendisliğinde 6 basamaklı yol haritası</h3>
<p>Bu derste izleyeceğimiz zincir altı basamaktan oluşur: (1) <strong>1B dağılım ve 1σ–3σ</strong>, (2) <strong>2B/3B kovaryans ve RSS/korelasyon</strong>, (3) <strong>açısal çapraz menzil ve AESA tarama fiziği</strong>, (4) <strong>zamanla büyüyen INS sürüklenmesi ve veri yaşı</strong>, (5) <strong>kararlı hâl iz filtreleme ve devir-teslim konisi</strong>, (6) <strong>Monte Carlo doğrulama ve kara kutu arayüz isterleri (TİD)</strong>. Referans standartlar arasında ölçüm belirsizliğinin uluslararası rehberi <em>JCGM 100:2008 (GUM)</em> ve <em>IEEE Std 145 / 686</em> yer alır.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Ölçüm sayısı 100’e çıkarılırsa toplam hata 10 kat küçülür” ifadesi yalnızca <em>sıfır biaslı ve bağımsız</em> rastgele hatalar için geçerlidir. Sistematik sapma (bias) veya zamanla yavaş değişen renkli gürültü ortalama almakla sıfırlanmaz.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir cihazın kataloğunda yalnızca “Doğruluk: 5 m” yazıyorsa bu sayı eksik bilgidir. İmalatçıdan veya test ekibinden bunun <span class="inline-math">$1\sigma$</span> mı, <span class="inline-math">$3\sigma$</span> mı, CEP mi yoksa maksimum hata mı olduğunu ve hangi kalibrasyon/sıcaklık koşulunda ölçüldüğünü mutlaka isteyin.
</div>
`;
