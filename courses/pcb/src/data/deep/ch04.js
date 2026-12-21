export default String.raw`
<h3>Akım bir çevrim kapatır: dönüş yolunun fiziği</h3>
<p>Elektronik tasarımda en yaygın kör nokta, sinyalin gittiği yolu çizerken dönüşünü hiç düşünmemektir. Oysa bir sürücüden yüke giden her akım, kaynağa geri dönmek zorundadır; aksi hâlde yük üzerinde net yük birikir ve devre çalışmaz. Alçak frekansta (DC) dönüş akımı en düşük <strong>dirençli</strong> yolu seçer ve geniş bir toprak düzlemine yayılır. Yüksek frekansta ise devrenin empedansını endüktans belirler; akım en düşük <strong>endüktanslı</strong> yolu, yani oluşturduğu manyetik akı çevrim alanını en aza indiren yolu seçer. Bu yol, sinyal izinin hemen altındaki referans düzleminden, izin tam altından geçen yoldur.</p>

<div class="fcard">
  <span class="flabel">İLETİM HATTI PARAMETRELERİ</span>
  <div class="fmath">$$L' = \frac{Z_0\sqrt{\varepsilon_{\text{eff}}}}{c},\qquad C' = \frac{\sqrt{\varepsilon_{\text{eff}}}}{Z_0\,c},\qquad Z_0 = \sqrt{\frac{L'}{C'}}$$</div>
  <p>50 Ω, <span class="inline-math">$\varepsilon_{\text{eff}} = 3{,}22$</span> olan bir mikroşeritte birim uzunluk endüktansı <span class="inline-math">$L' = 50\times1{,}795/(2{,}998\times10^8) \approx 299\;\text{nH/m} = 0{,}30\;\text{nH/mm}$</span>’dir. 50 mm’lik bir hattın toplam endüktansı ≈ 15 nH, kapasitansı ≈ 6,0 pF olur. Bu endüktans, dönüş yolu izin altından ayrıldığında hızla büyür.</p>
</div>

<h3>Yarık (split plane) ve kesilen dönüş yolu</h3>
<p>Dijital ve analog bölgeleri ayırmak için toprak düzlemini ikiye bölmek ilk bakışta mantıklı görünür; ancak yarık üzerinden geçen her hızlı sinyal için dönüş akımı izin altından devam edemez, yarığın ucuna kadar gidip etrafını dolaşmak zorunda kalır. Çevrim alanı büyür; endüktans, gecikme değişimi ve yansıma artar. Dahası yarık kenarları arasındaki gerilim farkı bir anten gibi ışıma yapar ve yarık bir yaka antene dönüşür. Tasarım kuralı basittir: <strong>hızlı sinyalin altındaki referans düzlemi kesintisiz olmalıdır</strong>. Katman değiştiren sinyal viasının hemen yanına dönüş viası konur; iki farklı gerilim bölgesi arasında geçiş gerekiyorsa dönüş yolu, sinyal viasının yakınına yerleştirilen bir dikiş kondansatörüyle (stitching capacitor) köprülenir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Dönüş viası uzaklığının bedeli</h4>
  <ol>
    <li>1,6 mm kalınlıklı kartta L1’den L4’e inen bir sinyal viası düşünelim. Dönüş viası sinyal viasından <span class="inline-math">$d$</span> uzakta, iki koşut silindir gibi modellenirse çevrim endüktansı yaklaşık <span class="inline-math">$L_{\text{çevrim}} \approx \dfrac{\mu_0 t}{\pi}\ln\!\dfrac{d}{r}$</span> olur (<span class="inline-math">$t$</span> kart kalınlığı, <span class="inline-math">$r$</span> via yarıçapı).</li>
    <li><span class="inline-math">$r = 0{,}15\;\text{mm}$</span>, <span class="inline-math">$t = 1{,}6\;\text{mm}$</span> için katsayı <span class="inline-math">$\mu_0 t/\pi = 4\times10^{-7}\times1{,}6\times10^{-3} = 0{,}64\;\text{nH}$</span>’dir.</li>
    <li><span class="inline-math">$d = 2\;\text{mm}$</span> (dönüş viası hemen yanda): <span class="inline-math">$\ln(2/0{,}15) = 2{,}59 \Rightarrow L \approx 1{,}66\;\text{nH}$</span>. <span class="inline-math">$d = 20\;\text{mm}$</span> (uzak bağlantı): <span class="inline-math">$\ln(133) = 4{,}89 \Rightarrow L \approx 3{,}13\;\text{nH}$</span>.</li>
    <li>Kenar hızı <span class="inline-math">$\text{d}i/\text{d}t = 0{,}22\;\text{A/ns}$</span> olan bir sürücü için endüklenen gürültü <span class="inline-math">$V = L\cdot\text{d}i/\text{d}t$</span>: yakın dönüşte 0,37 V, uzak dönüşte 0,69 V. Çevrim alanı ise <span class="inline-math">$d\times t$</span> ile 3,2 mm²’den 32 mm²’ye, yani on katına çıkar; ışıma eğilimi de bu oranda artar.</li>
    <li>Yarık üzerinden geçişte dönüş yolu yarığın ucuna kadar dolaşır; etkin ayrılma 18–20 mm daha büyür ve çevrim alanı 60–80 mm²’ye fırlar. Bu yüzden yüksek hızlı viasyonlarda “sinyal viası + hemen yanında dönüş viası” standarttır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: 50 mm hattın endüktansı ve kapasitansı</h4>
  <ol>
    <li>50 Ω, <span class="inline-math">$\varepsilon_{\text{eff}} = 3{,}22$</span> mikroşerit için birim uzunluk endüktansı: <span class="inline-math">$L' = Z_0\sqrt{\varepsilon_{\text{eff}}}/c = 50\times1{,}795/2{,}998\times10^8 = 2{,}993\times10^{-7}\;\text{H/m} \approx 299\;\text{nH/m}$</span>.</li>
    <li>Birim uzunluk kapasitansı: <span class="inline-math">$C' = \sqrt{\varepsilon_{\text{eff}}}/(Z_0 c) = 1{,}795/(50\times2{,}998\times10^8) = 1{,}197\times10^{-10}\;\text{F/m} \approx 120\;\text{pF/m}$</span>.</li>
    <li>50 mm’lik hat için <span class="inline-math">$L = 14{,}97\;\text{nH}$</span>, <span class="inline-math">$C = 5{,}99\;\text{pF}$</span>. Kontrol: <span class="inline-math">$\sqrt{L/C} = \sqrt{14{,}97\times10^{-9}/5{,}99\times10^{-12}} = 50{,}0\;\Omega$</span>; <span class="inline-math">$1/\sqrt{LC} = 1{,}67\times10^8\;\text{m/s}$</span>, yani <span class="inline-math">$t_{pd} = 5{,}99\;\text{ps/mm}$</span>.</li>
    <li>Dönüş yolu izin altından 10 mm yana kaysa dönüş akımı çevrimi genişler; endüktans hattın toplamının birkaç katına çıkabilir ve aynı kenar hızında gürültü gerilimi orantılı olarak büyür. Bu yüzden dönüş yolunun sürekliliği yalnızca EMC değil, aynı zamanda sinyal bütünlüğü meselesidir.</li>
  </ol>
</div>

<h3>Via geçişi: empedans süreksizliği ve anti-pad</h3>
<p>Bir via yalnızca dönüş yolu için değil, empedans açısından da süreksizliktir. Via pad’i ve geçtiği düzlemlerin çevresindeki <strong>anti-pad</strong> boşlukları parazitik kapasitans; via gövdesinin uzunluğu ise seri endüktans ekler. Yüksek hızlı hatlarda via sayısı minimumda tutulur, pad boyutu küçültülür, anti-pad çapı empedans sürekliliği için ayarlanır ve kullanılmayan via gövdesi (stub) back-drilling veya mikro-via ile kısaltılır. Diferansiyel çiftlerde her sinyal viasının yanına bir toprak viası koymak hem dönüş yolunu kısaltır hem de çiftin simetrisini korur.</p>

<h3>Ground loop ve “yıldız toprak” efsanesi</h3>
<p>İki alt sistem arasında birden fazla toprak bağlantısı varsa, aralarında bir kapalı çevrim oluşur. Çevrimden geçen değişken manyetik akı Faraday yasasıyla gürültü gerilimi endükler:</p>

<div class="fcard">
  <span class="flabel">FARADAY YASASI — ENDÜKLENEN GÜRÜLTÜ</span>
  <div class="fmath">$$\varepsilon = -\frac{\mathrm{d}\Phi_B}{\mathrm{d}t} = -A\,\frac{\mathrm{d}B}{\mathrm{d}t}$$</div>
  <p>Burada <span class="inline-math">$A$</span> çevrimin gördüğü etkin alan, <span class="inline-math">$B$</span> manyetik akı yoğunluğudur. 50 Hz şebeke yakınında 10 cm²’lik bir çevrimde <span class="inline-math">$\mathrm{d}B/\mathrm{d}t = 1\;\text{T/s}$</span> mertebesindeki bir değişim 1 mV gürültü demektir; yüksek empedanslı sensör girişlerinde bu birkaç bit hataya yol açar.</p>
</div>

<p>Eski alışkanlık her alt sistemi tek bir “yıldız noktasında” birleştirmektir. DC ve çok düşük frekansta bu yaklaşım akımın başka yollara sapmasını engelleyebilir; ancak yüksek frekansta ince bir yıldız teli yüksek endüktans demektir. Modern PCB’de doğru yaklaşım kesintisiz, geniş ve düşük endüktanslı bir toprak düzlemidir: düzlem üzerinde akım kendi en küçük çevrim yolunu bulur. Hassas analog bölgeyi korumak için dirençli bölmeler yerine <em>yerleşim</em> (analog bölgeyi dijitalden uzakta tutmak, kendi yerel referans düzlemini kesintisiz bırakmak) ve gerekirse yerel koruma halkaları (guard ring) kullanılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: İnce yıldız telinin endüktansı</h4>
  <ol>
    <li>10 cm uzunluğunda, 1 mm çapında (yarıçap <span class="inline-math">$r = 0{,}5\;\text{mm}$</span>) bir toprak teli için yaklaşık endüktans: <span class="inline-math">$L \approx 2\times10^{-7}\,\ell\left[\ln(2\ell/r)-0{,}75\right]$</span>.</li>
    <li><span class="inline-math">$\ell = 0{,}1\;\text{m}$</span>, <span class="inline-math">$2\ell/r = 0{,}2/0{,}0005 = 400$</span>, <span class="inline-math">$\ln 400 = 5{,}99$</span>: <span class="inline-math">$L \approx 2\times10^{-7}\times0{,}1\times5{,}24 = 1{,}05\times10^{-7}\;\text{H} \approx 0{,}105\;\mu\text{H}$</span>.</li>
    <li>100 MHz’de bu telin empedansı <span class="inline-math">$X_L = 2\pi f L \approx 2\pi\times10^8\times1{,}05\times10^{-7} \approx 66\;\Omega$</span>’dur. Aynı uzunluktaki geniş bir toprak düzlemi ise birkaç miliohm mertebesindedir.</li>
    <li>20 mA/ns hızında bir akım değişiminde tel üzerindeki endüktif düşüm <span class="inline-math">$L\,\mathrm{d}i/\mathrm{d}t = 1{,}05\times10^{-7}\times2\times10^7 \approx 2{,}1\;\text{V}$</span>’tur. Bu yüzden yüksek frekansta “yıldız noktasına ince tel” çözüm değil, sorunun kendisidir; kesintisiz ve geniş toprak düzlemi gerekir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: “Toprak düzlemini bölmek gürültüyü azaltır.”</strong> Toprak düzlemini bölmek DC’de akımı yönlendirir gibi görünür, ancak hızlı sinyallerin dönüş yolunu keser. Ölçümlerde en sık görülen “split plane geçişi” hatası, bir analog-dijital bölmede birkaç hattın yarığı aşmasıdır. Çözüm düzlemi bölmek değil, bileşenleri ve güç girişlerini doğru yerleştirip tek noktada bağlanması gereken hassas bir referans varsa onu ayrı bir lokal düzlemle (veya diferansiyel ölçümle) yönetmektir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bring-up sırasında bir kartın “bazen çalışıp bazen çalışmaması” (özellikle yüksek hızlı arayüzde) çoğu zaman dönüş yolu veya decoupling döngüsüyle ilgilidir. Osiloskop probunu sinyal pedinin hemen yanındaki toprak noktasına yaylı uçla bağlayın; uzun toprak teli kullanırsanız gördüğünüz ringingin ne kadarı kartın, ne kadarı probun kendi çevriminin olduğunu ayırt edemezsiniz. Kartı tasarlarken her kritik hattın yanına küçük bir toprak ölçüm noktası koymak bu teşhisi dakikalara indirir.
</div>
`;
