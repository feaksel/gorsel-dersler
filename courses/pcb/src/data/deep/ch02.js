export default String.raw`
<h3>FR-4: bir malzeme sınıfı, tek bir reçete değil</h3>
<p><strong>FR-4</strong> kısaltması “Flame Retardant 4”ten gelir; belirli bir üretici reçetesi değil, alev geciktirici cam elyafı–epoksi kompozit laminatların genel sınıfıdır. Cam elyafı dokuması mekanik dayanım ve boyutsal kararlılığı, epoksi reçine ise yalıtım ve katmanları bir arada tutan bağlayıcılığı sağlar. Elektriksel davranışı iki sayı özetler: bağıl dielektrik sabiti <span class="inline-math">$D_k$</span> (<span class="inline-math">$\varepsilon_r$</span>) ve kayıp tanjantı <span class="inline-math">$D_f$</span> (<span class="inline-math">$\tan\delta$</span>). Tipik FR-4 için <span class="inline-math">$\varepsilon_r \approx 4{,}3$</span> ve <span class="inline-math">$D_f \approx 0{,}02$</span> alınır; ancak bu değerler reçine içeriğine, cam dokuma tipine ve frekansa göre değişir.</p>

<p>Termal davranışta en önemli iki eşik <strong>cam geçiş sıcaklığı</strong> (<span class="inline-math">$T_g$</span>, tipik 130–180 °C) ve ayrışma sıcaklığıdır. <span class="inline-math">$T_g$</span>’nin üzerinde reçine camsı hâlden kauçuksu hâle geçer; genleşme katsayısı büyür, delik cidarındaki bakır gerilir, çok katmanlı pres ve kurşunsuz lehimleme (reflow tepe sıcaklığı ~260 °C) sırasında kart çarpılabilir. Bu yüzden çok katmanlı ve güvenilirliği yüksek kartlarda <span class="inline-math">$T_g \ge 170\,^\circ\text{C}$</span> olan yüksek Tg’li laminatlar seçilir.</p>

<div class="fcard">
  <span class="flabel">DİELEKTRİKTE KAYIP — ZAYIFLAMA</span>
  <div class="fmath">$$\alpha_d = \frac{\pi f \sqrt{\varepsilon_r}\,\tan\delta}{c}\;\;[\text{Np/m}] \qquad\Longrightarrow\qquad \alpha_{d,\text{dB/m}} = 8{,}686\,\alpha_d$$</div>
  <p>Bu bağıntı homojen (stripline benzeri) bir hatta dielektrik kaybının frekansla <em>doğrusal</em> arttığını gösterir. Mikroşeritte alanın bir kısmı havada olduğundan etkin değer <span class="inline-math">$\varepsilon_{\text{eff}}$</span> ve dolgu faktörü kullanılır; büyüklük mertebesi aynı kalır. İletken kaybı ise frekansın kareköküyle artar ve yüzey pürüzlülüğüyle daha da büyür.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 5 GHz’de FR-4 ne kadar kaybettirir?</h4>
  <ol>
    <li>FR-4 için <span class="inline-math">$\varepsilon_r = 4{,}3$</span>, <span class="inline-math">$\tan\delta = 0{,}02$</span>, <span class="inline-math">$f = 5\times10^9\;\text{Hz}$</span> alalım.</li>
    <li><span class="inline-math">$\alpha_d = \pi\times5\times10^9\times\sqrt{4{,}3}\times0{,}02 / 2{,}998\times10^8 = 2{,}17\;\text{Np/m}$</span>.</li>
    <li>Desibele çevrim: <span class="inline-math">$2{,}17\times8{,}686 = 18{,}9\;\text{dB/m}$</span>; inç başına (0,0254 m) <span class="inline-math">$18{,}9\times0{,}0254 \approx 0{,}48\;\text{dB/inç}$</span>.</li>
    <li>10 GHz’de bu değer iki katına çıkar: <span class="inline-math">$\approx 0{,}96\;\text{dB/inç}$</span>. <span class="inline-math">$D_f = 0{,}005$</span> olan düşük kayıplı bir laminatta aynı hesap 5 GHz için ≈ 0,12 dB/inç verir.</li>
    <li>Sonuç: 20 cm’lik bir hatta 5 GHz’de yalnızca dielektrik kayıp ≈ 3,8 dB’dir; iletken kaybı ve via’lar eklenince bütçe hızla daralır. Yüksek hızlı seri hatlarda düşük <span class="inline-math">$D_f$</span>’li laminat kaçınılmaz hâle gelir.</li>
  </ol>
</div>

<h3>Stackup muhasebesi: prepreg, core ve kalınlık bütçesi</h3>
<p>Çok katmanlı bir kart, tek parça levhadan oyulmaz; <strong>core</strong> (iki yüzü bakır kaplı, tam kürlenmiş çekirdek) ve <strong>prepreg</strong> (yarı kürlenmiş reçine emdirilmiş cam dokuma) tabakalarının ısı ve basınç altında lamine edilmesiyle kurulur. Dört katmanlı tipik bir yığında üst ve alt folyolar iki prepreg ile iç core’a yapışır. Toplam kalınlık basit bir toplamdır:</p>

<div class="fcard">
  <span class="flabel">DÖRT KATMANLI KALINLIK BÜTÇESİ</span>
  <div class="fmath">$$H_{\text{toplam}} = 4\,t_{\text{cu}} + 2\,h_{\text{prepreg}} + h_{\text{core}} + 2\,t_{\text{mask}}$$</div>
  <p>1 oz bakır (<span class="inline-math">$t_{\text{cu}} = 0{,}035\;\text{mm}$</span>), <span class="inline-math">$h_{\text{prepreg}} = 0{,}20\;\text{mm}$</span>, <span class="inline-math">$h_{\text{core}} = 1{,}02\;\text{mm}$</span> ve maske <span class="inline-math">$t_{\text{mask}} = 0{,}02\;\text{mm}$</span> seçilirse: <span class="inline-math">$0{,}14 + 0{,}40 + 1{,}02 + 0{,}04 = 1{,}60\;\text{mm}$</span>. Nominal 1,60 mm için tolerans çoğu üreticide ±%10’dur (1,44–1,76 mm).</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Aynı 50 Ω hedefi, iki farklı yığın</h4>
  <ol>
    <li>IPC-2141 mikroşerit yaklaşımı: <span class="inline-math">$Z_0 = \dfrac{87}{\sqrt{\varepsilon_r+1{,}41}}\ln\dfrac{5{,}98h}{0{,}8w+t}$</span>.</li>
    <li>İki katmanlı 1,6 mm kartta referans düzlemi en alttadır; dielektrik kalınlığı core’un tamamıdır: <span class="inline-math">$h = 1{,}50\;\text{mm}$</span> (bakır ve maske sonrası). <span class="inline-math">$\varepsilon_r = 4{,}3$</span>, <span class="inline-math">$t = 0{,}035\;\text{mm}$</span> için 50 Ω çözümü <span class="inline-math">$w \approx 2{,}80\;\text{mm}$</span>’dir.</li>
    <li>Dört katmanlı yığında üst izin altındaki referans L2’dir ve aradaki dielektrik yalnızca prepreg’dir: <span class="inline-math">$h = 0{,}20\;\text{mm}$</span>. Aynı formül 50 Ω için <span class="inline-math">$w \approx 0{,}335\;\text{mm}$</span> verir.</li>
    <li>Yani referans düzlemini izin 0,20 mm altına getirmek, iz genişliğini yaklaşık sekizde birine indirir; aynı kart alanına çok daha fazla yüksek hızlı hat sığar ve dönüş yolu kesintisiz olur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 6 katmanlı yığın ve stripline genişliği</h4>
  <ol>
    <li>Önerilen 6 katmanlı yığın: L1 SİNYAL (üst, mikroşerit), L2 GND, L3 SİNYAL (iç, stripline), L4 PWR, L5 SİNYAL (iç, stripline), L6 GND. Bu yapıda L3’ün referansları L2 (GND) ve L4 (PWR), L5’inkiler L4 (PWR) ve L6 (GND)’dir.</li>
    <li>Kalınlık bütçesi: 6 bakır (<span class="inline-math">$6\times0{,}035=0{,}21$</span>), 3 prepreg (<span class="inline-math">$3\times0{,}18=0{,}54$</span>), 2 core (<span class="inline-math">$2\times0{,}40=0{,}80$</span>), maske 0,04 → toplam 1,59 mm; hedef aralık içindedir.</li>
    <li>L3 için düzlemler arası yaklaşık toplam mesafe <span class="inline-math">$b \approx h_{\text{core}} + h_{\text{prepreg}} = 0{,}58\;\text{mm}$</span> alınır. Stripline yaklaşımı <span class="inline-math">$Z_0 = \dfrac{60}{\sqrt{\varepsilon_r}}\ln\dfrac{4b}{0{,}67\pi(0{,}8w+t)}$</span> ile 50 Ω çözümü <span class="inline-math">$w \approx 0{,}20\;\text{mm}$</span> civarındadır.</li>
    <li>Dikkat: gerçek asimetrik stripline çözümü elektromanyetik alan çözücüsüyle doğrulanmalıdır; tablo değerleri üreticinin alan çözücü çıktısıyla teyit edilir.</li>
  </ol>
</div>

<h3>Malzeme seçimi karar tablosu</h3>
<table>
  <thead><tr><th>Uygulama</th><th>Tipik laminat</th><th>Dk / Df (yaklaşık)</th><th>Neden</th></tr></thead>
  <tbody>
    <tr><td>Genel amaçlı dijital, mikrodenetleyici</td><td>Standart FR-4</td><td>4,3 / 0,02</td><td>Ucuz, yaygın, yeterli sinyal bütünlüğü</td></tr>
    <tr><td>Yüksek hızlı SerDes, 10G+ Ethernet</td><td>Orta/düşük kayıplı FR-4 veya hidrokarbon</td><td>3,7–4,1 / 0,008–0,012</td><td>Düşük dielektrik zayıflama, kararlı Dk</td></tr>
    <tr><td>RF, mmWave, radar</td><td>PTFE / seramik dolgulu laminat</td><td>2,2–3,5 / 0,001–0,004</td><td>Çok düşük kayıp, kontrollü Dk</td></tr>
    <tr><td>Çok katmanlı, kurşunsuz reflow</td><td>Yüksek Tg FR-4 (Tg ≥ 170 °C)</td><td>4,2–4,5 / 0,015–0,02</td><td>Pres ve reflow’da çarpılmaya direnç</td></tr>
  </tbody>
</table>

<div class="callout warn">
  <strong>Sık yapılan hata: Dk değerini sabit ve tek sayı sanmak.</strong> Veri sayfasındaki Dk genellikle 1 GHz veya 10 GHz’de, belirli bir reçine oranı ve test yöntemiyle ölçülür. Aynı “FR-4” ailesindeki iki üreticinin Dk’sı 0,1–0,2 farklı olabilir; bu da 50 Ω’da %2–4 kayma demektir. Kontrollü empedans isteyen her tasarımda üreticinin <em>kendi stackup verisi</em> ve kuplon ölçümü esas alınmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Pres sırasında prepreg’in reçinesi dışarı akar ve cam dokuma oranı bölgeden bölgeye hafifçe değişir. Bu nedenle kartın merkezi ile kenarı arasında dielektrik kalınlık ve Dk farkı oluşabilir. Kritik diferansiyel çiftlerde izleri kart kenarına çok yaklaştırmamak, geniş bakır boşlukları (copper thieving/dummy) dengelemek ve empedans kuplonunun kartlarla aynı panel konumunda üretildiğinden emin olmak iyi bir pratiktir.
</div>
`;
