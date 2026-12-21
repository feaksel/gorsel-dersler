export default String.raw`
<h3>Platform ve yük: bir uydu iki sistemdir</h3>
<p>Uydu mimarisi, görevi yapan <strong>yük</strong> ile onu yaşatan <strong>platform</strong> arasındaki sözleşmeyle başlar. Yük (haberleşme yükü, kamera, radar, bilimsel sensör) ne kadar güç, veri, kütle ve ısı üretirse platform o ölçüde boyutlandırılır. Platformun başlıca alt sistemleri: elektrik güç (EPS), tutum ve yörünge kontrol (AOCS), komut ve veri işleme (C&DH), termal kontrol (TCS), telemetri/telekomut (TT&C), itki ve yapıdır. İyi bir tasarımda her arayüz — güç rayı gerilimi, veri yolu protokolü, konektör tipi, ısı yolu — belgelenir ve entegrasyon testlerinde doğrulanır.</p>

<div class="fcard">
  <span class="flabel">GÜNEŞ PANELİ GÜCÜ</span>
  <div class="fmath">$$P_{sa} = S_0\,A\,\eta\,k_{\text{ill}}, \qquad S_0 = 1361\ \text{W/m}^2$$</div>
  <p><span class="inline-math">$A$</span> etkin hücre alanı, <span class="inline-math">$\eta$</span> hücre verimi, <span class="inline-math">$k_{\text{ill}}$</span> ışık geliş açısı ve gövdeye monte panellerin ortalama projeksiyon katsayısıdır. Yörünge başına üretilen enerji <span class="inline-math">$E_{\text{üret}} = P_{sa}\,t_{\text{güneş}}$</span>’tir.</p>
</div>

<div class="fcard">
  <span class="flabel">YÖRÜNGE PERİYODU, TUTULMA VE ENERJİ DENGESİ</span>
  <div class="fmath">$$T = 2\pi\sqrt{\frac{r^3}{\mu}},\quad T_{\text{gölge}} = f_e T,\quad T_{\text{güneş}} = (1-f_e)T$$</div>
  <div class="fmath">$$E_{\text{üret}} = P_{sa}T_{\text{güneş}},\qquad E_{\text{tüket}} = P_{\text{yük}}T,\qquad E_{\text{marj}} = E_{\text{üret}} - E_{\text{tüket}}$$</div>
  <p>Tutulmada bataryanın sağlaması gereken enerji <span class="inline-math">$E_{\text{bat}} = P_{\text{yük}}T_{\text{gölge}}/\text{DoD}$</span>’dir; <span class="inline-math">$\text{DoD}$</span> deşarj derinliğidir (Li-iyon için tipik %20–40).</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 3U CubeSat güç bütçesi</h4>
  <ol>
    <li>Varsayımlar: <span class="inline-math">$A = 0{,}08\ \text{m}^2$</span>, <span class="inline-math">$\eta = 0{,}30$</span>, <span class="inline-math">$k_{\text{ill}} = 0{,}55$</span>, 550 km dairesel yörünge (β = 0), ortalama yük <span class="inline-math">$P_{\text{yük}} = 3 + 8\times0{,}38 = 6{,}04\ \text{W}$</span> (3 W platform + 8 W yükün %38 görev döngüsü).</li>
    <li>Yörünge: <span class="inline-math">$r = 6921\ \text{km}$</span>, <span class="inline-math">$T = 5730\ \text{s} = 95{,}5\ \text{dk}$</span>; tutulma oranı <span class="inline-math">$f_e \approx 0{,}372$</span> → <span class="inline-math">$t_{\text{gölge}} = 35{,}6\ \text{dk}$</span>, <span class="inline-math">$t_{\text{güneş}} = 60{,}0\ \text{dk} = 3597\ \text{s}$</span>.</li>
    <li>Panel gücü: <span class="inline-math">$P_{sa} = 1361\times0{,}08\times0{,}30\times0{,}55 = 17{,}97\ \text{W}$</span>.</li>
    <li>Üretim: <span class="inline-math">$E_{\text{üret}} = 17{,}97\times3597 = 64\,623\ \text{J} = 17{,}95\ \text{Wh}$</span> (1 Wh = 3600 J).</li>
    <li>Tüketim: <span class="inline-math">$E_{\text{tüket}} = 6{,}04\times5730 = 34\,609\ \text{J} = 9{,}61\ \text{Wh}$</span>.</li>
    <li>Marj: <span class="inline-math">$17{,}95 - 9{,}61 = +8{,}34\ \text{Wh/yörünge}$</span>; güneşli sürede bataryayı doldurmaya fazlasıyla yeter.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Batarya boyutu ve şarj kontrolü</h4>
  <ol>
    <li>Aynı uydu için tutulma sırasında tüketilecek enerji: <span class="inline-math">$E_{\text{gölge}} = 6{,}04\ \text{W}\times(35{,}6/60)\ \text{sa} = 3{,}58\ \text{Wh}$</span>.</li>
    <li>DoD = 0,40 seçilirse gereken nominal batarya kapasitesi: <span class="inline-math">$C_{\min} = 3{,}58/0{,}40 = 8{,}95 \approx 8{,}9\ \text{Wh}$</span>; 12 Wh’lik bataryanın kullanılabilir kısmı <span class="inline-math">$12\times0{,}40 = 4{,}8\ \text{Wh}$</span> olduğundan tutulmayı rahatça karşılar.</li>
    <li>Güneşli sürede şarj için gereken enerji, %90 şarj verimiyle: <span class="inline-math">$3{,}58/0{,}90 = 3{,}98\ \text{Wh}$</span>.</li>
    <li>Güneşli sürede kullanılabilir fazla: <span class="inline-math">$(17{,}97 - 6{,}04)\times(59{,}95/60) = 11{,}92\ \text{Wh}$</span>; şarj ihtiyacının üç katı. Yani darboğaz güneş paneli değil, bataryanın DoD’si ve kütlesidir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — AOCS: tepki çarkı torku ve momentumu</h4>
  <ol>
    <li>3U CubeSat’in bir eksen etrafındaki eylemsizlik momenti <span class="inline-math">$I \approx 0{,}02\ \text{kg·m}^2$</span> olsun.</li>
    <li>Hedeften 10 saniyede 2°/s açısal hıza çıkmak: <span class="inline-math">$\omega = 2^\circ/\text{s} = 2\pi\times2/360 = 0{,}0349\ \text{rad/s}$</span>; <span class="inline-math">$\alpha = \omega/t = 0{,}00349\ \text{rad/s}^2$</span>.</li>
    <li>Gereken tork: <span class="inline-math">$\tau = I\alpha = 0{,}02\times0{,}00349 = 7{,}0\times10^{-5}\ \text{N·m}$</span>.</li>
    <li>Çarkın depolaması gereken momentum: <span class="inline-math">$H = I\omega = 0{,}02\times0{,}0349 = 7{,}0\times10^{-4}\ \text{N·m·s}$</span>.</li>
    <li>Dış bozucu torklar (güneş basıncı, manyetik) küçük ama süreklidir; manyetotorquerler çark hızını sıfırlamak için kullanılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Güneş paneli hesabında <span class="inline-math">$k_{\text{ill}}$</span>’i (ışık açısı ve gövdeye monte geometri) atlayıp <span class="inline-math">$1361\times A\times\eta$</span>’yı doğrudan kullanmak. Bu, gücü 2–3 kat fazla tahmin eder ve yörüngede bataryanın tükenmesine yol açar. Benzer biçimde “ortalama güç” ile “güneşli süredeki güç” karıştırılmamalıdır: enerji yörünge başına hesaplanırken güneşli ve gölgeli süreler ayrılmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Uçuş kabulünden önce uydu termal vakum (TVAC) testine girer: düşük basınçta güneş simülatörü ve soğuk duvarlarla uzayın sıcaklık döngüsü taklit edilir. Testte beklenmeyen bir sıcak nokta çıkarsa radyatör kaplaması, ısı borusu yönü veya ısıtıcı zamanlaması değiştirilir. Elektrik güç testleri ise güneş paneli simülatörüyle gölge geçişleri canlandırılarak batarya şarj/deşarj döngüsü doğrulanır.
</div>

<h3>Yönelim ve veri: AOCS ile C&DH</h3>
<p>Tutum belirleme sensörleri yıldız izleyici (yay saniyesi hassasiyeti), güneş sensörü ve manyetometredir; jiroskoplar kısa süreli hız bilgisini verir. Kontrol yasası genellikle PID veya LQR tabanlıdır; aktuatorler tepki çarkları, manyetotorquerler ve iticilerdir. C&DH tarafında ise komutların doğrulanması, telemetri paketleme, görev zamanlaması ve FDIR bulunur. Veri yolları SpaceWire, CAN, RS-485 veya UART olabilir; kritik veri yolları çift (redundant) tasarlanır. Tüm alt sistemler tek bir ortak zaman tabanına (millisaniye veya daha iyi) senkronize çalışır.</p>

<p><strong>Kaynaklar:</strong> Wertz &amp; Larson, <em>Space Mission Analysis and Design (SMAD)</em>; ECSS-E-ST-10C (System engineering); NASA “State of the Art of Small Spacecraft Technology” (2023/2024); Cal Poly CubeSat Design Specification (Rev. 14).</p>
`;
