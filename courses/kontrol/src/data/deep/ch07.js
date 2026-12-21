export default String.raw`
<h3>Gerçek PID neden yetmez? Yapısal iyileştirmeler</h3>
<p>Geri besleme hatayı düzeltir ama hatayı <em>gördükten sonra</em>. Bozucu veya referans ölçülebiliyorsa, model yardımıyla hatayı oluşmadan iptal eden yollar eklenir. Bu bölümdeki dört teknik — ileri besleme, kaskad, kazanç zamanlama ve sarsıntısız geçiş — sahada “daha iyi ayar”dan çok daha fazla kazandırır.</p>
<div class="fcard">
  <span class="flabel">İleri besleme (bozucu ölçülüyorsa)</span>
  <div class="fmath">$$Y=G_p(U+G_d D)\;\Rightarrow\;U_{\mathrm{ff}}=-G_d D,\qquad U=C(s)(R-Y)+U_{\mathrm{ff}}$$</div>
  <p>Gff = −Gd (tesis girişine etkiyen bozucu için) ya da genel olarak −Gd/Gp biçimindedir. Model hatası varsa kalan bozucu <span class="inline-math">$(G_d-G_{d,\mathrm{model}})D$</span> kadardır; bu artığı geri besleme temizler. İleri besleme asla geri beslemenin yerini almaz.</p>
</div>
<div class="fcard">
  <span class="flabel">Kaskad: iki zaman ölçeği</span>
  <div class="fmath">$$G_{\mathrm{inner}}(s)=\frac{K_{pi}}{1+K_{pi}} \cdot \frac{1}{\tau_i s/(1+K_{pi})+1}\;\ll\;\tau_o$$</div>
  <p>İç döngü kapalı çevrim zaman sabiti <span class="inline-math">$\tau_i/(1+K_{pi})$</span> dış döngü zaman sabitinden en az 3–10 kat küçükse, dışarıdan bakıldığında iç döngü anlık çalışır ve iç bozucular dış değişkene ulaşmadan bastırılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — İleri besleme kazancı ve model hatası</h4>
  <ol>
    <li>Bozucu tesis girişine birinci mertebe filtreden giriyor: <span class="inline-math">$G_d(s)=1/(0{,}3s+1)$</span>, tesis <span class="inline-math">$G_p(s)=1/(s+1)$</span>. Ölçülen bozucu <span class="inline-math">$D(s)$</span>.</li>
    <li>İdeal ileri besleme: <span class="inline-math">$U_{\mathrm{ff}}=-G_d(s)D(s)=-\dfrac{1}{0{,}3s+1}D(s)$</span>. Bu, bozucunun tesise girmeden önce aynı dinamikle iptal edilmesi demektir.</li>
    <li>Yalnızca kazanç <span class="inline-math">$k_{\mathrm{ff}}=0{,}8$</span> uygulanırsa kalan bozucu <span class="inline-math">$(1-0{,}8)G_dD=0{,}2G_dD$</span>: başlangıçtaki sapmanın %20’si kalır, geri besleme bunu toparlar.</li>
    <li>Saf gecikme ileri beslemede <span class="inline-math">$e^{-sL}$</span> gerektirir; bu nedensel değildir. Bu yüzden gecikmeli kanallarda ileri besleme ancak gecikme kadar önceden ölçüm varsa ya da yaklaşık (lead) filtreyle uygulanır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Kaskad bant genişlikleri</h4>
  <ol>
    <li>İç döngü (akış): <span class="inline-math">$\tau_i=0{,}12\ \mathrm{s}$</span>, P kazancı <span class="inline-math">$K_{pi}=7$</span>, birim geri besleme. Kapalı çevrim zaman sabiti <span class="inline-math">$\tau_{i,cl}=\tau_i/(1+K_{pi})=0{,}12/8=0{,}015\ \mathrm{s}$</span>.</li>
    <li>İç döngü bant genişliği <span class="inline-math">$\omega_{i}\approx 67\ \mathrm{rad/s}$</span>; dış döngü (sıcaklık) <span class="inline-math">$\tau_o=1{,}2\ \mathrm{s}$</span> → <span class="inline-math">$\omega_o\approx0{,}83\ \mathrm{rad/s}$</span>.</li>
    <li>Oran <span class="inline-math">$\omega_i/\omega_o\approx80$</span>: kaskad varsayımı fazlasıyla sağlanır. Dış döngü tasarlanırken iç döngüyü birim kazançlı, <span class="inline-math">$0{,}015\ \mathrm{s}$</span> gecikmeli bir eleman gibi düşünmek yeterlidir.</li>
    <li>İç bozucu <span class="inline-math">$d_i$</span> akış hattına girdiğinde iç döngü onu <span class="inline-math">$\sim0{,}015\ \mathrm{s}$</span> içinde bastırır; sıcaklık neredeyse hiç sapmaz. Tek döngüde ise aynı bozucu doğrudan sıcaklığı <span class="inline-math">$1{,}2\ \mathrm{s}$</span> ölçeğinde sarsar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kazanç zamanlama tablosu</h4>
  <ol>
    <li>Tesis parametreleri çalışma değişkeni <span class="inline-math">$v$</span>’ye bağlı: <span class="inline-math">$K(v)=1+1{,}5v$</span>, <span class="inline-math">$T(v)=0{,}4+0{,}9v$</span>. Hedef kapalı çevrim: <span class="inline-math">$\omega_n=2{,}2$</span>, <span class="inline-math">$\zeta=0{,}8$</span>.</li>
    <li>PI + birinci mertebe tesis için karakteristik <span class="inline-math">$Ts^2+(1+KK_p)s+KK_i$</span>; istenen <span class="inline-math">$s^2+2\zeta\omega_ns+\omega_n^2$</span> ile eşitlenirse <span class="inline-math">$K_p=\dfrac{2\zeta\omega_nT-1}{K}$</span>, <span class="inline-math">$K_i=\dfrac{\omega_n^2T}{K}$</span>.</li>
    <li><span class="inline-math">$v=0{,}2$</span> (<span class="inline-math">$K=1{,}3$</span>, <span class="inline-math">$T=0{,}58$</span>): <span class="inline-math">$K_p=(2\cdot0{,}8\cdot2{,}2\cdot0{,}58-1)/1{,}3=0{,}80$</span>, <span class="inline-math">$K_i=4{,}84\cdot0{,}58/1{,}3=2{,}16$</span>.</li>
    <li><span class="inline-math">$v=1{,}0$</span> (<span class="inline-math">$K=2{,}5$</span>, <span class="inline-math">$T=1{,}3$</span>): <span class="inline-math">$K_p=(4{,}576-1)/2{,}5=1{,}43$</span>, <span class="inline-math">$K_i=4{,}84\cdot1{,}3/2{,}5=2{,}52$</span>.</li>
    <li><span class="inline-math">$v=0{,}5$</span>’te sabit ayar (<span class="inline-math">$K=1{,}75$</span>, <span class="inline-math">$T=0{,}85$</span>): <span class="inline-math">$K_p=1{,}14$</span>, <span class="inline-math">$K_i=2{,}35$</span>. Aynı sabit ayar <span class="inline-math">$v=0{,}2$</span>’de göreli olarak %43 fazla kazanç (agresif), <span class="inline-math">$v=1$</span>’de %20 eksik kazanç (tembel) verir. Zamanlama bu farkı kapatır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Sarsıntısız geçiş hesabı</h4>
  <ol>
    <li>Manuel modda kontrol çıkışı <span class="inline-math">$u_{\mathrm{man}}=1{,}2\ \mathrm{V}$</span>, çıktı <span class="inline-math">$y=1{,}2$</span>, referans <span class="inline-math">$r=1$</span> → <span class="inline-math">$e=-0{,}2$</span>. PI: <span class="inline-math">$K_p=1{,}5$</span>, <span class="inline-math">$K_i=2{,}0$</span>.</li>
    <li>İzleme yoksa otomatiğe geçildiği anda <span class="inline-math">$I=0$</span> ve <span class="inline-math">$u=K_p e+I=-0{,}3\ \mathrm{V}$</span>: 1,2 V’dan −0,3 V’a <span class="inline-math">$1{,}5\ \mathrm{V}$</span> sıçrama; motor/vana şok yer.</li>
    <li>İzleme ile manueldeyken <span class="inline-math">$I=u_{\mathrm{man}}-K_p e=1{,}2-1{,}5\cdot(-0{,}2)=1{,}5$</span> tutulur. Geçişte <span class="inline-math">$u=K_p e+I=-0{,}3+1{,}5=1{,}2\ \mathrm{V}$</span>: tam süreklilik.</li>
    <li>Aynı ilke iki ayar seti arasında geçişte de kullanılır: yeni denetleyicinin integrali eski çıkışa eşitlenir; ayrıca referans rampalı verilir ki <span class="inline-math">$K_p$</span> ve <span class="inline-math">$K_d$</span> terimleri vuruş yapmasın.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Model tersi (<span class="inline-math">$1/G_p$</span>) kararsız veya uygun olmayan (pay derecesi paydadan büyük) olduğunda onu doğrudan ileri besleme bloğu olarak koymak; bu, kararsızlık veya sonsuz kazanç üretir. Kararsız sıfır (sağ yarı düzlem sıfır) içeren sistemlerde kusursuz ters model nedensel ve kararlı değildir. İkinci sık hata: önce dış döngüyü ayarlamak — kaskadda her zaman iç döngü önce ayarlanır, yoksa dış döngü gecikmeli/oynak bir iç döngüyle boğuşur. Üçüncüsü: kazanç zamanlamada geçişleri yumuşatmamak ve integrali taşımamak; katsayı sıçraması kontrol işaretini vurur.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Kaskad her zaman mümkün değildir; iç değişken güvenilir ve hızlı ölçülmelidir. Ölçüm gürültüsü iç döngüde büyütülürse kazançları düşürmek gerekir. Kazanç zamanlama tablosu dağıtım sırasında saha ölçümleriyle doldurulur; laboratuvar tablosu başlangıçtır. Sarsıntısız geçiş yalnızca yazılımda değil, operatör prosedüründe de olmalıdır: manuelden otomatiğe geçiş öncesi referans mevcut çıktıya eşitlenir (setpoint tracking) veya çıktı referansa getirilir.
</div>
`;
