// PID Ayar Kartı — saha föyü (Ansiklopedi > Ayar Kartı sekmesi)
export const cheatSheet = String.raw`
<p class="deep-lead">PID AYAR KARTI · SAHA FÖYÜ</p>
<p>Bu kart, bir PID denetleyiciyi devreye alırken kullanılan pratik sırayı, klasik ayar formüllerini ve sık yapılan hataları tek sayfada toplar. Ayar formülleri bir <strong>başlangıç noktasıdır</strong>; son sözü doyum, gürültü, gecikme ve güvenlik sınırları söyler.</p>

<h3>1 · Devreye alma sırası</h3>
<table>
  <thead><tr><th>Adım</th><th>Yapılan</th><th>Bakılan ölçüt</th></tr></thead>
  <tbody>
    <tr><td>0</td><td>Manuel modda aktüatör yönü, sınırlar ve sensör kalibrasyonu doğrulanır</td><td>Yön doğru mu, doyum aralığı ne, gürültü kaç birim?</td></tr>
    <tr><td>1</td><td>Yalnızca $K_p$ açılır ($K_i=K_d=0$); küçük adımlarla salınım eşiğine yaklaşılır, %25–30 geri çekilir</td><td>Kararlılık payı, aşma, yükselme süresi</td></tr>
    <tr><td>2</td><td>$K_i$ eklenir; sıfır kalıcı hata için yeterli, salınımı bozmayacak kadar küçük</td><td>Kalıcı hata, yerleşme, integral süresi $T_i=K_p/K_i$</td></tr>
    <tr><td>3</td><td>$K_d$ (filtreli) eklenir; aşma ve salınım azaltılır</td><td>Aşma, faz marjı, kontrol gürültüsü</td></tr>
    <tr><td>4</td><td>İleri besleme, kaskad, kazanç zamanlama ve anti-windup devreye alınır</td><td>Bozucu tepkisi, doyum toparlanması, mod geçişleri</td></tr>
  </tbody>
</table>

<h3>2 · Ziegler–Nichols (basamak yanıtı)</h3>
<div class="fcard">
  <span class="flabel">Model</span>
  <div class="fmath">$$G(s) \approx \frac{K}{1+T s}\,e^{-L s}$$</div>
  <p>$K$: statik kazanç, $T$: zaman sabiti, $L$: ölü zaman (gecikme). Basamak yanıtının teğeti ekseni $L$’de keser. Geçerlilik: $0{,}1 \lesssim L/T \lesssim 1$.</p>
</div>
<table>
  <thead><tr><th>Denetleyici</th><th>$K_p$</th><th>$T_i$</th><th>$T_d$</th></tr></thead>
  <tbody>
    <tr><td>P</td><td>$T/(K L)$</td><td>—</td><td>—</td></tr>
    <tr><td>PI</td><td>$0{,}9\,T/(K L)$</td><td>$L/0{,}3 \approx 3{,}33 L$</td><td>—</td></tr>
    <tr><td>PID</td><td>$1{,}2\,T/(K L)$</td><td>$2 L$</td><td>$0{,}5 L$</td></tr>
  </tbody>
</table>
<p>Standart form: $C(s)=K_p\left(1+\frac{1}{T_i s}+T_d s\right)$, yani $K_i=K_p/T_i$, $K_d=K_p T_d$. Bu kurallar agresiftir; aşma %10–20’ye çıkabilir, gürültüsüz ve doğrusal süreçlerde iyi başlangıçtır.</p>

<h3>3 · Ziegler–Nichols (salınım yöntemi)</h3>
<p>Sistem yalnızca oransal iken $K_p$ artırılarak sabit genlikli salınımın başladığı <strong>kritik kazanç $K_u$</strong> ve <strong>salınım periyodu $T_u$</strong> bulunur.</p>
<table>
  <thead><tr><th>Denetleyici</th><th>$K_p$</th><th>$T_i$</th><th>$T_d$</th></tr></thead>
  <tbody>
    <tr><td>P</td><td>$0{,}50 K_u$</td><td>—</td><td>—</td></tr>
    <tr><td>PI</td><td>$0{,}45 K_u$</td><td>$T_u/1{,}2$</td><td>—</td></tr>
    <tr><td>PID (klasik)</td><td>$0{,}60 K_u$</td><td>$T_u/2$</td><td>$T_u/8$</td></tr>
    <tr><td>PID (some overshoot)</td><td>$0{,}33 K_u$</td><td>$T_u/2$</td><td>$T_u/3$</td></tr>
    <tr><td>PID (no overshoot)</td><td>$0{,}20 K_u$</td><td>$T_u/2$</td><td>$T_u/3$</td></tr>
  </tbody>
</table>

<h3>4 · AMIGO ve daha ölçülü başlangıçlar</h3>
<div class="fcard">
  <span class="flabel">AMIGO PID (Åström–Hägglund)</span>
  <div class="fmath">$$K_p = \frac{1}{K}\left(0{,}2 + 0{,}45\,\frac{T}{L}\right),\quad T_i = \frac{0{,}4 L + 0{,}8 T}{L + 0{,}1 T}\,L,\quad T_d = \frac{0{,}5 L T}{0{,}3 L + T}$$</div>
  <p>Dayanıklılığı (kazanç ve faz marjını) gözeten bir ayardır; Ziegler–Nichols’a göre daha yavaş ama daha az salınımlıdır. Ölü zamanı sıfıra yakın süreçlerde $T_i \to 0$ olur; bu durumda integral sınırı ayrıca ele alınmalıdır.</p>
</div>
<div class="worked">
  <h4>Hızlı örnek: $K=2$, $T=4$ sn, $L=1$ sn</h4>
  <ol>
    <li>ZN PID: $K_p = 1{,}2\cdot4/(2\cdot1)=2{,}4$; $T_i=2$ sn → $K_i=1{,}2$; $T_d=0{,}5$ sn → $K_d=1{,}2$.</li>
    <li>AMIGO: $K_p=\tfrac12(0{,}2+0{,}45\cdot4)=1{,}0$; $T_i=\frac{0{,}4+3{,}2}{1+0{,}4}\cdot1=2{,}57$ sn → $K_i=0{,}39$; $T_d=\frac{0{,}5\cdot1\cdot4}{0{,}3+4}=0{,}465$ sn → $K_d=0{,}47$.</li>
    <li>AMIGO ayarı yaklaşık yarı kazançla daha temkinli başlar; sahada %10–20 hızlandırma yapılabilir.</li>
  </ol>
</div>

<h3>5 · Tipik katsayı büyüklükleri (hızlı sezgi)</h3>
<table>
  <thead><tr><th>Büyüklük</th><th>Ne yapar?</th><th>Aşırıya kaçarsa</th></tr></thead>
  <tbody>
    <tr><td>$K_p \uparrow$</td><td>Hızlanır, kalıcı hata küçülür, bozucuya çeviklik artar</td><td>Aşma, salınım, gürültüye duyarlılık, doyum</td></tr>
    <tr><td>$K_i \uparrow$ ($T_i \downarrow$)</td><td>Kalıcı hatayı sıfırlar</td><td>Yavaş salınım, aşma, windup</td></tr>
    <tr><td>$K_d \uparrow$ ($T_d \uparrow$)</td><td>Sönüm ve faz marjı artar, aşma azalır</td><td>Gürültü yükseltme, türetim vuruşu, doyum</td></tr>
    <tr><td>$N$ (türev filtresi) $\uparrow$</td><td>Daha az filtre → daha çok sönüm</td><td>Gürültü geçişi artar</td></tr>
  </tbody>
</table>

<h3>6 · Pratik kurallar ve tuzaklar</h3>
<div class="key-grid">
  <div><strong>Örnekleme periyodu $T_s$</strong><span>Kapalı çevrim bant genişliğinin 10–30 katı ya da en hızlı zaman sabitinin $1/10$–$1/20$’si. $T_d$ için $T_s \le T_d/5$ iyi bir alt sınırdır.</span></div>
  <div><strong>Türev filtresi</strong><span>$T_f = T_d/N$, tipik $N=8\text{–}20$. Ölçülen değer üzerinden türet (setpoint ağırlığı $c=0$) türetim vuruşunu önler.</span></div>
  <div><strong>Anti-windup</strong><span>Çıkış doyumdaysa integrali durdur ya da geri hesaplama: $\dot I = K_i e + \frac{1}{T_t}(u_{\mathrm{sat}}-u)$, $T_t \approx \sqrt{T_i T_d}$.</span></div>
  <div><strong>Kaskad</strong><span>İç döngü dış döngüden en az 3–10 kat hızlı; dış döngü çıkışı iç döngünün referansı, sınırlı.</span></div>
  <div><strong>Kazanç zamanlama</strong><span>Katsayıları çalışma noktasına göre tablo/interpolasyon; geçişleri yumuşat, integrali taşı.</span></div>
  <div><strong>Gecikme</strong><span>Ölü zaman $L$ varsa faz marjı $\approx \omega_{gc} L$ kadar azalır. Pay yoksa model Smith kestiricisi ya da daha yavaş ayar.</span></div>
  <div><strong>Doyum</strong><span>Hızlı referans değişiminde rampa/limit; integrali doyum sırasında dondur.</span></div>
  <div><strong>Ölçüm</strong><span>Filtre gecikmesi de faz kaybettirir; filtreyi kontrol bant genişliğinin üstünde tut.</span></div>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Salınımı düzeltmek için $K_d$’yi yükseltip gürültüyü kontrol işaretine taşımak. Önce ölçüm filtresini ve türev filtresini ($N \le 10$) kontrol edin; salınım devam ederse $K_p$ ya da $K_i$ fazladır. Ayrıca kalıcı hatayı $K_p$’yi sonsuza götürerek kapatmaya çalışmak doyum ve kararsızlık üretir; çözüm integraldir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Ayar masada bitmez. Gerçek tesiste önce yön ve limitleri doğrulayın, sonra adım adım ilerleyin. Her değişiklikten sonra en az birkaç bozucu ve bir doyum senaryosu çalıştırın; kazancı artırmadan önce “bu döngü hangi gecikmeyi ve gürültüyü taşıyor?” sorusunu sorun.
</div>
`;
