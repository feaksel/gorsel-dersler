export default String.raw`
<h3>Güç ve enerji: gerilim ile akımın ortak hikâyesi</h3>
<p>Bir devrede gerilim ve akımı ayrı ayrı ölçmek güç hakkında yalnızca sınırlı bir fikir verir. Gerçek güç, gerilim ile akımın anlık çarpımının zaman ortalamasıdır. Alternatif akımda iki büyüklük aynı fazda değilse görünen gücün bir kısmı iş yapmadan ileri geri salınır. RF’de ise dalga boyu kısaldığı için gücü doğrudan absorbe eden sensörler kullanmak gerekir.</p>

<div class="fcard">
  <span class="flabel">AC GÜÇ İLİŞKİLERİ</span>
  <div class="fmath">$$S = V_{\text{rms}} I_{\text{rms}}, \quad P = V_{\text{rms}} I_{\text{rms}}\cos\varphi, \quad Q = V_{\text{rms}} I_{\text{rms}}\sin\varphi, \quad \text{PF} = \frac{P}{S}$$</div>
  <p>Sinüzoidal gerilim ve akımda $S^2 = P^2 + Q^2$ olur. Harmonikli akımlarda $P$ için gerçek etkin değer (True-RMS) ve doğru bant genişliği gerekir; basit ortalama veya tepe dedektörü yanıltıcı sonuç verir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Güç üçgeni</h4>
  <ol>
    <li>Yük 230 V rms gerilim çekiyor ve 5 A rms akım çekiyor; güç faktörü 0,8 (geride).</li>
    <li>Görünen güç: $S = 230 \times 5 = 1150\ \text{VA}$.</li>
    <li>Gerçek güç: $P = S \times 0{,}8 = 920\ \text{W}$.</li>
    <li>Reaktif güç: $Q = S \times \sin\varphi = 1150 \times 0{,}6 = 690\ \text{var}$ (çünkü $\cos\varphi=0{,}8 \Rightarrow \sin\varphi=0{,}6$).</li>
    <li>Faz açısı $\varphi = \arccos(0{,}8) = 36{,}87^\circ$. Akım gerilimden 36,87° geride kalır.</li>
  </ol>
</div>

<div class="fcard">
  <span class="flabel">dBm – WAT DÖNÜŞÜMÜ</span>
  <div class="fmath">$$P_{\text{W}} = 10^{(P_{\text{dBm}}-30)/10}, \qquad P_{\text{dBm}} = 10\log_{10}\!\left(\frac{P_{\text{W}}}{1\ \text{W}}\right) + 30$$</div>
  <p>0 dBm = 1 mW; +10 dBm = 10 mW; +20 dBm = 100 mW; +30 dBm = 1 W; −10 dBm = 100 µW. +23 dBm = $10^{-0{,}7}\ \text{W} \approx 0{,}1995\ \text{W} \approx 200\ \text{mW}$.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Şönt direnci ve Kelvin bağlantısı</h4>
  <ol>
    <li>$R_{\text{şönt}} = 0{,}01\ \Omega$ dirençten $I = 10\ \text{A}$ geçiyor.</li>
    <li>Gerilim düşümü: $V = I R = 10 \times 0{,}01 = 0{,}100\ \text{V} = 100\ \text{mV}$.</li>
    <li>Dirençte harcanan güç: $P = I^2 R = 100 \times 0{,}01 = 1{,}00\ \text{W}$; bu ısı olarak ortama verilir.</li>
    <li>Bağlantı telleri 10 mΩ ek direnç taşısa ve gerilim bu tellerden okunsaydı ölçülen düşüm 200 mV olurdu: %100 hata. Dört telli Kelvin bağlantısı akım ve gerilim yollarını ayırarak bu hatayı önler.</li>
    <li>100 mV/A transfer oranlı pensli prob aynı akımı 1,00 V olarak okur; teli kesmeye gerek kalmaz.</li>
  </ol>
</div>

<h3>Enerji, verim ve bekleme gücü</h3>
<p>Enerji, gücün zaman boyunca integralidir: $E = \int P(t)\,dt$. Pratikte kilovatsaat (kWh) kullanılır: 1 kWh = 1000 W × 3600 s = 3,6 MJ. Verim, çıkış gücünün giriş gücüne oranıdır. Bekleme gücü küçük görünmesine rağmen 7/24 çalışan cihazlarda yıllık tüketimde önemli bir kalem oluşturur.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Verim, kayıp ve yıllık tüketim</h4>
  <ol>
    <li>Anahtarlamalı güç kaynağı girişten $P_{\text{in}} = 120\ \text{W}$ alıp çıkışa $P_{\text{out}} = 108\ \text{W}$ veriyor.</li>
    <li>Kayıp: $120 - 108 = 12\ \text{W}$; verim $\eta = 108/120 = 0{,}90 = \%90$.</li>
    <li>Bekleme gücü 0,5 W olan bir cihaz yılda $0{,}5 \times 8760 = 4380\ \text{Wh} = 4{,}38\ \text{kWh}$ tüketir.</li>
    <li>Verim %92’ye çıkarılsaydı aynı 108 W çıkış için giriş 117,4 W olur, kayıp 9,4 W’a inerdi; 24 saatte 61 Wh, yılda 22,3 kWh tasarruf edilirdi.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Osiloskopla şebeke gerilimindeki bir devreyi ölçerken probun toprağını devrenin nötrüne veya fazına bağlamak. Osiloskop toprağı koruma toprağına bağlı olduğundan bu bağlantı kısa devre akımına ve ciddi güvenlik riskine yol açar. Şebeke ölçümleri için diferansiyel prob, izolasyon trafosu veya uygun CAT sınıflı izole cihaz kullanılmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir LED sürücüsünün güç faktörü 0,55 ölçülüyordu; akım dalga biçimi darbe şeklindeydi. Basit ortalama algılayan güç ölçer ile True-RMS ölçer arasında %18 fark görüldü. Doğru ölçüm için wattmetrenin akım kanalının bant genişliği ve True-RMS yeteneği kontrol edildi; ayrıca şönt direncinin sıcaklık katsayısı hesaba katıldı.
</div>

<div class="key-grid">
  <div><strong>P, Q, S</strong><span>P = S·cosφ, Q = S·sinφ, S = V·I; 230 V · 5 A · PF 0,8 → 920 W / 690 var / 1150 VA.</span></div>
  <div><strong>dBm</strong><span>0 dBm = 1 mW; +30 dBm = 1 W; −10 dBm = 100 µW.</span></div>
  <div><strong>Şönt</strong><span>0,01 Ω · 10 A → 100 mV ve 1 W; Kelvin bağlantısı şart.</span></div>
  <div><strong>Enerji</strong><span>1 kWh = 3,6 MJ; 0,5 W × 8760 h = 4,38 kWh/yıl.</span></div>
</div>
`;
