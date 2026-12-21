export default String.raw`
<h3>TLE’den geçişe: gökyüzünde randevu</h3>
<p>Bir yer istasyonunun uyduyu ne zaman göreceğini önceden bilmesi, görev planlamasının temelidir. Bugün bunun en yaygın yolu, iki satırlık TLE elemanlarını SGP4 gibi analitik bir yayılım modeliyle ileriye taşımaktır. TLE, ortalama hareket <span class="inline-math">$n$</span> (devir/gün), eğim <span class="inline-math">$i$</span>, RAAN <span class="inline-math">$\Omega$</span>, eksantriklik <span class="inline-math">$e$</span>, perijee argümanı <span class="inline-math">$\omega$</span> ve ortalama anomali <span class="inline-math">$M$</span> değerlerini taşır. SGP4 bunların içine Dünya’nın J2 basıklığı ve sürükleme terimlerini katar.</p>

<div class="fcard">
  <span class="flabel">GEÇİŞ GEOMETRİSİ</span>
  <div class="fmath">$$\rho = \sqrt{r^2 - R_\oplus^2\cos^2\theta} - R_\oplus\sin\theta$$</div>
  <div class="fmath">$$\psi = \arccos\!\left(\frac{R_\oplus}{r}\cos\theta\right) - \theta$$</div>
  <p><span class="inline-math">$r = R_\oplus + h$</span> uydu yarıçapı, <span class="inline-math">$\theta$</span> elevasyon açısı, <span class="inline-math">$\rho$</span> eğik mesafe, <span class="inline-math">$\psi$</span> istasyon ile uydu alt noktası arasındaki merkez açıdır. <span class="inline-math">$\theta = 0^\circ$</span> ufukta <span class="inline-math">$\rho_{\max} = \sqrt{r^2 - R_\oplus^2}$</span> olur.</p>
</div>

<div class="fcard">
  <span class="flabel">DOPPLER KAYMASI</span>
  <div class="fmath">$$f_D(t) = -\frac{v_r(t)}{c} f_c,\qquad v_r = \frac{(\vec r_{\text{sat}} - \vec r_{\text{st}})\cdot \vec v_{\text{sat}}}{\rho}$$</div>
  <p><span class="inline-math">$f_c$</span> taşıyıcı frekans, <span class="inline-math">$v_r$</span> radyal hızdır (yaklaşırken negatif alınırsa işaret değişir; fiziksel olarak yaklaşan uydunun frekansı artar). Ufuk civarında radyal hız en büyük, TCA’da sıfırdır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 550 km uydunun ufuk mesafesi ve kapsama açısı</h4>
  <ol>
    <li>Uydu yarıçapı: <span class="inline-math">$r = 6371 + 550 = 6921\ \text{km}$</span>.</li>
    <li>Ufuktaki eğik mesafe: <span class="inline-math">$\rho_{\max} = \sqrt{6921^2 - 6371^2} = \sqrt{7{,}31\times10^6} \approx 2704\ \text{km}$</span>.</li>
    <li>Maksimum merkez açısı: <span class="inline-math">$\psi_{\max} = \arccos(6371/6921) = \arccos(0{,}9205) \approx 23{,}0^\circ$</span>. Bir yer istasyonu, uydunun alt noktası kendisinden en fazla 23° uzaktayken onu ufukta görebilir.</li>
    <li>Yer yüzeyindeki kapsama yarıçapı: <span class="inline-math">$R_\oplus\psi = 6371\times(23{,}0\times\pi/180) \approx 2557\ \text{km}$</span>.</li>
    <li>10° elevasyon maskesinde <span class="inline-math">$\psi = \arccos(0{,}9205\cos10^\circ) - 10^\circ \approx 15{,}1^\circ$</span>, <span class="inline-math">$\rho \approx 1880\ \text{km}$</span>; kapsama daralır ama atmosferik gürültü azalır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 437 MHz’de Doppler S eğrisi</h4>
  <ol>
    <li>Dairesel yörünge hızı 550 km’de: <span class="inline-math">$v = \sqrt{398600/6921} = 7{,}59\ \text{km/s}$</span>.</li>
    <li>Maksimum radyal hız (ufka yakın, azami elevasyon düşükken) uydu hızına yaklaşır: <span class="inline-math">$v_{r,\max} \lesssim 7{,}6\ \text{km/s}$</span>.</li>
    <li>437 MHz’de tepe kayma: <span class="inline-math">$|f_D| = f_c v_r/c = 437\times10^6\times7{,}6/2{,}998\times10^8 \approx 11{,}1\ \text{kHz}$</span>.</li>
    <li>12 GHz’de aynı hız: <span class="inline-math">$|f_D| \approx 12\times10^9\times7{,}6/2{,}998\times10^8 \approx 304\ \text{kHz}$</span>.</li>
    <li>TCA’da <span class="inline-math">$v_r = 0$</span> olduğundan <span class="inline-math">$f_D = 0$</span>; geçişin başında +, sonunda − işaretlidir. Geçiş süresi 550 km ve 30° azami elevasyonda tipik olarak 7–10 dakikadır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — İndirme kapasitesi ve çizelge</h4>
  <ol>
    <li>Bir geçiş 8 dakika sürüyor ve ortalama bağlantı hızı 50 Mbit/s ise aktarılabilir veri: <span class="inline-math">$50\times10^6\times480 = 2{,}4\times10^{10}\ \text{bit} = 3{,}0\ \text{GB}$</span> (1 GB = 8×10⁹ bit).</li>
    <li>Gün içinde 4 geçiş varsa toplam ≈ 12 GB; yük 12 GB’lık görüntü üretiyorsa ekip ya daha yüksek hız, ya daha çok istasyon ya da veri sıkıştırma kullanmalıdır.</li>
    <li>Çakışma örneği: iki uydu aynı istasyona 14:02–14:10 ve 14:08–14:16 arasında görünüyorsa 2 dakikalık çakışmada düşük öncelikli yük bir sonraki geçişe ertelenir; telemetri her zaman önceliklidir.</li>
    <li>Batarya kısıtı: her geçişte verici 20 W çekiyorsa 8 dakikada <span class="inline-math">$20\times480/3600 = 2{,}67\ \text{Wh}$</span> enerji harcanır; çizelge bunu güneşli/gölgeli yörünge bütçesine göre planlamalıdır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> TLE’yi “uydunun anlık GPS konumu” sanmak. TLE ortalama elemanlardır; yayılım modeliyle (SGP4) belirli bir referans zamandan ileriye taşınır ve zamanla hata birikir. Atmosferik sürükleme yüksek güneş etkinliğinde arttığı için birkaç günlük eski TLE’de konum hatası onlarca kilometreye çıkabilir, bu da AOS/LOS zamanlarını dakikalar kaydırabilir. Ayrıca Doppler işaretini ters çevirmek (uzaklaşan uyduya pozitif demek) yaygın bir kavram karışıklığıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Amatör uydu takipçileri genellikle CelesTrak gibi kataloglardan TLE indirir, SatNOGS veya benzeri yazılımlarla geçişleri planlar. Gerçek bir geçişte anteni yalnızca azimut–elevasyon tablosuyla değil, sinyal seviyesi ölçerek de ince ayar yaparlar. Çok yüksek elevasyonlu geçişlerde anten hızlı dönmek zorundadır; bu yüzden bazı istasyonlar “zenit geçişlerinde” anten hız sınırına takılmamak için düşük maksimum elevasyonlu geçişleri tercih eder.
</div>

<h3>Yer izi ve gündüz–gece sınırı</h3>
<p>Dünya dönerken uydunun yer izi her turda batıya doğru kayar. Eğimi <span class="inline-math">$i$</span> olan bir yörüngede yer izi en fazla <span class="inline-math">$\pm i$</span> enlemleri arasında kalır; bu yüzden 53° eğimli bir uydu 78° kuzeydeki bir istasyondan hiç görünmez. Güneş eşzamanlı yörüngeler (i ≈ 98°) ise her geçişte aynı yerel saati koruyarak tutarlı aydınlatma sağlar. Gündüz/gece sınırı (terminatör), güneşin deklinasyonu ve Greenwich saat açısıyla belirlenir; yer istasyonunun gölgede olması termal gürültüyü ve geçişin elektrik tüketimini etkiler.</p>

<p><strong>Kaynaklar:</strong> Vallado vd., “Revisiting Spacetrack Report #3” (AIAA 2006-6753, SGP4); CelesTrak TLE açıklamaları; Wertz &amp; Larson, <em>SMAD</em>; ITU-R P.618 (yağmur ve geçiş); ARRL uydu iletişimi bölümü.</p>
`;
