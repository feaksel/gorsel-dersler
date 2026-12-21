export default String.raw`
<h3>Vaka çalışması: USB-C bağlantılı sensör kartı</h3>
<p>Şimdiye kadar öğrendiğimiz tüm kavramları tek bir gerçekçi tasarımda birleştirelim: bilgisayara USB-C üzerinden bağlanan, 40 × 30 mm boyutlarında dört katmanlı bir sensör kartı. Bu vaka, “şemadan üretime” zincirinin her adımını sayılarla takip etmenizi sağlar: gereksinim → blok mimarisi → stackup → yerleşim → yönlendirme → üretim paketi → bring-up → Rev B.</p>

<h3>1. Gereksinimler ve güç bütçesi</h3>
<table>
  <thead><tr><th>No</th><th>Gereksinim</th><th>Hedef değer</th></tr></thead>
  <tbody>
    <tr><td>R1</td><td>Besleme</td><td>5 V USB-C → 3,3 V (LDO) ve 1,2 V (buck) rayları</td></tr>
    <tr><td>R2</td><td>Veri</td><td>USB 2.0 High-Speed 480 Mbit/s, 90 Ω diferansiyel çift</td></tr>
    <tr><td>R3</td><td>Sensör</td><td>I2C (SDA/SCL) + kesme hattı, 3V3 besleme</td></tr>
    <tr><td>R4</td><td>Programlama</td><td>SWD konnektörü (SWDIO, SWCLK, NRST, GND, 3V3)</td></tr>
    <tr><td>R5</td><td>Mekanik</td><td>40 × 30 mm, 1,6 mm kalınlık, 4 katman</td></tr>
    <tr><td>R6</td><td>Üretim</td><td>Min 0,15 mm iz/boşluk, ilk parti 100 adet, IPC Sınıf 2</td></tr>
  </tbody>
</table>

<p>Güç bütçesi kabaca şöyle çıkarılır: 3V3 rayında MCU G/Ç ve çevre birimleri ≈ 45 mA, sensör ≈ 5 mA, LED ve pull-up’lar ≈ 5 mA, toplam ≈ 55 mA; 1V2 çekirdek rayında ≈ 50 mA. LDO’nun kendi tüketimi (≈ 5 mA) eklenir. Girişten çekilen toplam akım ≈ 108 mA, yani 5 V’ta ≈ 0,54 W’tır. Bu küçük güç, LDO’nun ısı problemini baştan gündemden çıkarır: 3V3 LDO kaybı ≈ <span class="inline-math">$(5-3{,}3)\times60\;\text{mA} \approx 0{,}10\;\text{W}$</span>’tır.</p>

<div class="fcard">
  <span class="flabel">VAKA HEDEF EMPEDANSI</span>
  <div class="fmath">$$Z_{\text{hedef}} = \frac{V\cdot \%\text{tolerans}}{\Delta I_{\text{basamak}}},\qquad H_{\text{kart}} = 4t_{\text{cu}} + 2h_{\text{prepreg}} + h_{\text{core}} + 2t_{\text{mask}}$$</div>
  <p>Bu iki bağıntı vakanın iki omurgasını oluşturur: güç bütünlüğü hedefi (üstte) ve 1,60 mm kalınlık bütçesi (sağda). Sayıları yerine koyduğumuzda 1,2 V / %3 / 0,2 A için <span class="inline-math">$Z_{\text{hedef}} = 0{,}18\;\Omega$</span> ve <span class="inline-math">$0{,}14+0{,}40+1{,}02+0{,}04 = 1{,}60\;\text{mm}$</span> elde edilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Hedef empedans seçimi ve decoupling</h4>
  <ol>
    <li>1,2 V çekirdek rayı ±%3 toleranslıysa izin verilen dalgalanma <span class="inline-math">$1{,}2\times0{,}03 = 36\;\text{mV}$</span>. MCU’nun anlık akım basamağı veri sayfasından ≈ 0,2 A alınırsa hedef empedans <span class="inline-math">$Z_{\text{hedef}} = 0{,}036/0{,}2 = 0{,}18\;\Omega$</span>.</li>
    <li>3V3 rayı ±%3 (≈ 99 mV) ve 0,15 A basamak için hedef <span class="inline-math">$0{,}099/0{,}15 = 0{,}66\;\Omega$</span>. Her iki hedef de rahat bir aralıktır; birkaç seramik kondansatör ve kesintisiz düzlemle sağlanır.</li>
    <li>Yerleşim: her güç pinine 100 nF (0402, ESL ≈ 0,5 nH, SRF ≈ 22,5 MHz) kondansatör pinin 2 mm yakınına, LDO çıkışına 10 µF, buck çıkışına 10 µF + 100 nF; toplu girişe 47 µF. Kondansatör toprak viası ayrı ve geniş, güç viası da ayrıdır.</li>
  </ol>
</div>

<h3>2. Stackup ve yerleşim kararları</h3>
<p>Doksan ohm diferansiyel, düşük maliyet ve 100 adetlik ilk parti dengesi dört katmanlı yığını işaret eder: L1 SİNYAL / L2 GND / L3 PWR / L4 SİNYAL. Böylece USB çifti ve kristal üst katmanda kesintisiz L2 GND referansıyla yürütülür; L3 güç düzlemi decoupling dönüşlerini taşır. Sıfır virgül 20 mm prepreg, üst izler için öngörülebilir dielektrik kalınlığı verir. Toplam kalınlık 4×0,035 + 2×0,20 + 1,02 + 0,04 = 1,60 mm’dir.</p>

<div class="fcard">
  <span class="flabel">VAKA EMPEDANS REÇETESİ</span>
  <div class="fmath">$$Z_0 = 36{,}408\ln\!\left(\frac{5{,}98h}{0{,}8w+t}\right),\qquad Z_{\text{diff}} \approx 2Z_0\left(1-0{,}48\,e^{-0{,}96\,s/h}\right)$$</div>
  <p>FR-4 (εr = 4,3), <span class="inline-math">$h = 0{,}20\;\text{mm}$</span> ve 1 oz bakır için katsayı <span class="inline-math">$87/\sqrt{5{,}71} = 36{,}408$</span>’dir. <span class="inline-math">$w = 0{,}25\;\text{mm}$</span> → <span class="inline-math">$Z_0 = 59{,}2\;\Omega$</span>; <span class="inline-math">$s = 0{,}15\;\text{mm}$</span> → <span class="inline-math">$Z_{\text{diff}} \approx 90{,}8\;\Omega$</span>. Aynı formüller laboratuvar ve doğrulama betiğiyle birebir aynıdır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: USB 90 Ω çiftinin geometrisi</h4>
  <ol>
    <li>Yığın: <span class="inline-math">$h = 0{,}20\;\text{mm}$</span> prepreg, <span class="inline-math">$t = 0{,}035\;\text{mm}$</span> (1 oz), FR-4 <span class="inline-math">$\varepsilon_r = 4{,}3$</span>.</li>
    <li>İz genişliği <span class="inline-math">$w = 0{,}25\;\text{mm}$</span> seçilirse tek iz empedansı <span class="inline-math">$Z_0 = 36{,}408\times\ln(5{,}98\times0{,}2/(0{,}8\times0{,}25+0{,}035)) \approx 59{,}2\;\Omega$</span>’dur.</li>
    <li>Kuplajlı diferansiyel yaklaşımıyla <span class="inline-math">$Z_{\text{diff}} = 2Z_0(1-0{,}48e^{-0{,}96s/h})$</span>. <span class="inline-math">$s = 0{,}15\;\text{mm}$</span> için <span class="inline-math">$s/h = 0{,}75$</span>: <span class="inline-math">$Z_{\text{diff}} \approx 90{,}8\;\Omega$</span> — hedef 90 Ω ± %10 içinde.</li>
    <li>Bitişik referans düzlemi L2 kesintisizdir; USB-C konnektöründen MCU’ya giderken hiçbir yarık aşılmaz. Çiftte katman değişimi gerekirse her sinyal viasının hemen yanına bir toprak viası konur; uzunluk eşlemesi pratikte kısa ve simetrik yürütmeyle sağlanır (hedef fark < 0,2 mm ≈ 1,2 ps).</li>
  </ol>
</div>

<p>Yerleşimde sıra şöyledir: USB-C konnektörü kenara; ESD TVS diyodu konnektörün hemen arkasına; güç regülatörleri ve toplu kondansatörler giriş yakınına; MCU kartın merkezine; decoupling kondansatörleri güç pinlerinin yanına; 8 MHz kristal saat pinlerine en yakın noktaya ve altında kesintisiz toprak düzlemiyle; sensör dijital bölümden ayrı bir köşeye; SWD konnektörü kenara. Analog ve dijital topraklar bölünmez; tek kesintisiz L2 GND düzlemi tüm kartı kaplar.</p>

<h3>3. Yönlendirme ve üretim paketi</h3>
<div class="worked">
  <h4>Çözümlü örnek 3: Panel, BOM ve CPL tutarlılığı</h4>
  <ol>
    <li>Kart 40 × 30 mm, ilk parti 100 adet. 2 × 2’lik bir panel (kaba 100 × 70 mm) 4 kart taşır; 100 adet için 25 panel yeterlidir (kenar rayları ve fire payıyla 26–27 panel planlanır). Panel kenarına 50 Ω kuplon ve 90 Ω diferansiyel kuplon hatları eklenir.</li>
    <li>BOM satırları: R1–R3 4,7 kΩ 0402 (I2C/SWD pull-up’ları), C1–C4 100 nF 0402, C5–C6 10 µF 0805, U1 LQFP-48 MCU, U2 SOT-23-5 LDO, U3 sensör, Y1 8 MHz 3225 kristal, D1 TVS SOD-323. Toplam 12–15 kalem; DNP alanı boş bırakılır.</li>
    <li>CPL: U1 (18,40; 14,20; 0°; üst), U2 (6,80; 5,10; 180°; üst), C1–C4 (21,2–24,6; 12,6; 90°; üst), J1 (2,00; 15,00; 0°; üst). Dönüş açıları EDA kütüphanesi ile dizgi makinesi kütüphanesi arasında farklı olabileceğinden ilk ürün onayında görsel olarak doğrulanır.</li>
    <li>Üretim dosyaları: Gerber X2 katmanları + Excellon matkap + stackup ve empedans notu + BOM + CPL + IPC Sınıf 2 beyanı. Gönderimden önce bağımsız görüntüleyicide katman hizası, alt katman aynası, maske açıklıkları ve delik çapları kontrol edilir.</li>
  </ol>
</div>

<h3>4. Bring-up, doğrulama ve Rev B dersleri</h3>
<div class="fcard">
  <span class="flabel">BRING-UP DOĞRULAMA ÖLÇÜTLERİ</span>
  <div class="fmath">$$\varepsilon_V = \frac{V_{\text{ölçülen}} - V_{\text{nominal}}}{V_{\text{nominal}}}\times100\%,\qquad \Delta f_{\text{izin}} = f_0\cdot\frac{\text{ppm}}{10^6}$$</div>
  <p>Ray toleransı bağıl hata ile, saat doğruluğu ise ppm bütçesiyle değerlendirilir. 3,31 V nominal 3,30 V’a göre <span class="inline-math">$+0{,}30\%$</span>; 1,19 V nominal 1,20 V’a göre <span class="inline-math">$-0{,}83\%$</span> sapmadır. 8 MHz kristal için ±50 ppm → ±400 Hz sınırı geçerlidir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4: Ölçüm sonuçlarının değerlendirilmesi</h4>
  <ol>
    <li>İlk enerji öncesi direnç ölçümü: 5V0 ↔ GND 4,52 kΩ, 3V3 ↔ GND 1,24 kΩ, 1V2 ↔ GND 860 Ω — kısa devre yok. Tezgâh kaynağı 5,00 V / 0,25 A sınırla bağlanır.</li>
    <li>Enerji verilince kaynak 0,108 A gösterir (beklenen ≈ 0,11 A); 5V0 = 5,00 V, 3V3 = 3,31 V (+%0,30), 1V2 = 1,19 V (−%0,83). Ray LED’leri yanar, ani ısınma yoktur.</li>
    <li>Osiloskopla yaylı toprak ucu kullanılarak 3V3 dalgalanması 18 mV_pp (bütçe 33 mV), 1V2 dalgalanması 9 mV_pp (bütçe 12 mV) ölçülür. 8 MHz saat 8,0001 MHz okunur (±50 ppm = ±400 Hz sınırı içinde). USB-C bilgisayara takıldığında cihaz High-Speed olarak tanınır.</li>
    <li>İlk kartta öğrenilen ders: Rev A’da TVS diyodu konnektörden 6 mm uzaktaydı; ESD testinde hatta 60 V’luk geçici tepe görüldü. Rev B’de TVS konnektöre 2 mm yaklaştırılıp toprak viası kısaltıldı, tepe 40 V’un altına indi. İkinci ders: U2 altındaki ped aralığı 0,1 mm artırılarak dizgide lehim köprüsü riski azaltıldı. Üçüncü ders: USB çiftinin uzunluk eşlemesi sıkılaştırıldı; göz açıklığı iyileşti.</li>
  </ol>
</div>

<h3>Vaka sonu kontrol listesi</h3>
<div class="key-grid">
  <div><strong>Şema &amp; netlist</strong><span>ERC temiz, blok mimarisi okunur, BOM şema ile eşleşiyor.</span></div>
  <div><strong>Stackup &amp; empedans</strong><span>4 katman, 1,60 mm, 50 Ω / 90 Ω hedefleri kuplonla doğrulanıyor.</span></div>
  <div><strong>Yerleşim &amp; yönlendirme</strong><span>Konnektör kenarda, decoupling pin dibinde, dönüş yolu kesintisiz, DRC/DFM temiz.</span></div>
  <div><strong>Üretim paketi</strong><span>Gerber/Excellon/BOM/CPL/stackup/empedans notu bağımsız görüntüleyicide denetlendi.</span></div>
  <div><strong>Bring-up</strong><span>Muayene → direnç → akım sınırlı enerji → ray/saat/USB doğrulaması; kayıt altında.</span></div>
  <div><strong>Revizyon</strong><span>Arızalar kök nedeniyle kaydedildi; Rev B’de düzeltmeler doğrulandı.</span></div>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: “İlk kart çalıştı, üretime hazır.”</strong> Tek bir kartın çalışması tasarımın doğrulandığı anlamına gelmez. Parti içi varyasyon (reçine/empedans, lehim pastası, bileşen toleransı), sıcaklık ve besleme gerilimi aralığı, ESD/EMC dayanımı ve uzun süreli kararlılık ayrı ayrı test edilmelidir. İlk ürün onayı, empedans kuplonu, fonksiyonel test ve gözle muayene birlikte imzalanmadan seri üretim başlatılmamalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bu dersin başındaki soruya dönelim: “Bir kartı çizerken elektronun nereye gittiğini görerek tasarla.” İyi bir PCB mühendisi, şemadaki bir neti görünce kafasında onun bakırdaki yolunu, dönüş akımının hangi düzlemden geçeceğini, via’da hangi empedans sıçramasını yaşayacağını ve üretimde hangi toleransla karşılaşacağını canlandırır. Bu dersi bitirdiğinizde elinizde bir kartın doğuşunu uçtan uca yönetecek bir çerçeve var: ölç, hesapla, yerleştir, doğrula, kaydet ve bir sonraki revizyonda daha iyisini yap.
</div>
`;
