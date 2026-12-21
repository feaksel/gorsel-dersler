export default String.raw`
<h3>İzolasyon neden gereklidir?</h3>
<p>Şebekeden beslenen bir güç kaynağında çıkışın kullanıcıya dokunulabilir olması iki temel mühendislik şartı doğurur: <strong>can güvenliği</strong> ve <strong>toprak döngülerinin kesilmesi</strong>. Galvanik izolasyon, birincil (şebeke) ve ikincil (çıkış) devre arasında doğrudan iletken yol bırakmaz; enerji bir transformatörün manyetik alanı üzerinden aktarılır. Bu bariyer aynı zamanda güç toprağı ile sinyal toprağının ortak mod gürültüsünü ayırır. Ancak izolasyon bir “kara kutu” değildir: bariyerin büyüklüğü, kapasitesi, kaçak endüktansı ve güvenlik standartlarına uyumu tasarımın ayrılmaz parçasıdır.</p>

<h3>Flyback: tek anahtarla izoleli dönüşüm</h3>
<p>Flyback topolojisinde transformatör aslında bir <em>kuplaj endüktörüdür</em>: anahtar iletimdeyken enerji manyetik çekirdekte (mıknatıslanma endüktansı <span class="inline-math">$L_m$</span>’de) birikir, ikincil diyot ters kutuplu olduğundan kapalıdır. Anahtar kesildiğinde sargı gerilimleri ters döner, diyot iletime girer ve depolanan enerji yüke aktarılır. CCM’de çıkış gerilimi:</p>
<div class="fcard">
  <span class="flabel">FLYBACK · CCM</span>
  <div class="fmath">$$V_{\text{out}}=n\,V_{\text{in}}\,\frac{D}{1-D},\qquad n=\frac{N_s}{N_p},\qquad D=\frac{V_{\text{out}}}{V_{\text{out}}+nV_{\text{in}}}$$</div>
  <p>DCM’de enerji her periyotta tamamen boşalır ve çıkış gerilimi yüke bağlı olur: <span class="inline-math">$\tfrac12 L_m I_{p,\text{pk}}^2 f_{\text{sw}}=V_{\text{out}}^2/R$</span> ve <span class="inline-math">$I_{p,\text{pk}}=V_{\text{in}}D/(L_m f_{\text{sw}})$</span>. Flyback’te kaçak endüktans, anahtar kesiminde sıçrama üretir; RCD kenetleme veya aktif kenetleme bu enerjiyi emer.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 400 V baradan 12 V / 3 A flyback</h4>
  <ol>
    <li>Sarım oranı <span class="inline-math">$n=N_s/N_p=0{,}25$</span> seçilsin (örneğin 40:10 sarım).</li>
    <li>Görev oranı: <span class="inline-math">$D=\dfrac{12}{12+0{,}25\times400}=\dfrac{12}{112}=0{,}107$</span>; yani %10,7. Bu, CCM’de iletim kaybını düşük tutar.</li>
    <li>Çıkış gücü <span class="inline-math">$P_o=12\times3=36\ \mathrm{W}$</span>; verim <span class="inline-math">$\%88$</span> varsayımıyla <span class="inline-math">$P_{\text{in}}=40{,}9\ \mathrm{W}$</span>, ortalama giriş akımı <span class="inline-math">$I_{\text{in}}=40{,}9/400=0{,}102\ \mathrm{A}$</span>.</li>
    <li>İletim aralığındaki ortalama primer anahtar akımı: <span class="inline-math">$I_{sw,\text{ort}}\approx P_{\text{in}}/(V_{\text{in}}D)=40{,}9/(400\times0{,}107)=0{,}955\ \mathrm{A}$</span>. Dalgalanma <span class="inline-math">$\pm0{,}3\ \mathrm{A}$</span> ise tepe akım <span class="inline-math">$\approx1{,}26\ \mathrm{A}$</span>; anahtar ve diyot buna göre seçilir.</li>
    <li>Sarım oranını büyütmek <span class="inline-math">$D$</span>’yi artırır ve primer akım tepe değerini düşürür; ancak sekonder diyotun ters gerilimi ve sarım kaybı artar. Tasarım bu ödünleşimi dengeler.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — DCM flyback’te enerji aktarımı</h4>
  <ol>
    <li><span class="inline-math">$L_m=500\ \mu\mathrm{H}$</span>, tepe primer akımı <span class="inline-math">$I_{p,\text{pk}}=1{,}2\ \mathrm{A}$</span>: depolanan enerji <span class="inline-math">$E=\tfrac12 L_m I^2=0{,}5\times500\times10^{-6}\times1{,}44=360\ \mu\mathrm{J}$</span>.</li>
    <li><span class="inline-math">$f_{\text{sw}}=65\ \mathrm{kHz}$</span> ve her periyotta tam boşalma: aktarılan güç <span class="inline-math">$P=E f=360\times10^{-6}\times65\,000=23{,}4\ \mathrm{W}$</span>.</li>
    <li><span class="inline-math">$R=24\ \Omega$</span> yükte <span class="inline-math">$V_{\text{out}}=\sqrt{P R}=\sqrt{23{,}4\times24}=23{,}7\ \mathrm{V}$</span>. Yük direnci artarsa (daha hafif yük) çıkış gerilimi yükselir; bu yüzden DCM flyback’te geri besleme şarttır.</li>
    <li>Aynı çekirdekte tepe akı yoğunluğu <span class="inline-math">$B_{\text{pk}}=L_m I_{p,\text{pk}}/(N_p A_e)$</span> ile kontrol edilir; doygunluk için ferrit sınırı (<span class="inline-math">$\approx0{,}3\text{–}0{,}4\ \mathrm{T}$</span>) aşılmamalıdır.</li>
  </ol>
</div>

<h3>Forward, push-pull ve köprüler</h3>
<p><strong>Forward:</strong> birincil iletimdeyken enerji doğrudan ikincile aktarılır; çıkışta LC filtresi vardır. İdeal CCM’de <span class="inline-math">$V_{\text{out}}=nD V_{\text{in}}$</span>. Çekirdeğin her periyotta sıfırlanması gerekir: <span class="inline-math">$V_{\text{in}}D = V_{\text{reset}}(1-D)$</span>. Sıfırlama sargısı <span class="inline-math">$N_r=N_p$</span> ise <span class="inline-math">$V_{\text{reset}}=V_{\text{in}}$</span> ve <span class="inline-math">$D_{\max}=0{,}5$</span> olur; aktif kenetleme daha büyük görev oranlarına izin verir.</p>
<p><strong>Push-pull:</strong> ortası uçlu primerde iki anahtar sırayla iletime girer. Her iki yarının volt-saniyeleri eşit olmalıdır; anahtar gerilim düşümleri veya sürme süreleri farklıysa akı tek yöne kayar (flux walking) ve çekirdek doyar. <strong>Yarım köprü:</strong> iki anahtar ve iki bölücü kondansatör; transformatör primerine ±<span class="inline-math">$V_{\text{in}}/2$</span> uygular. <strong>Tam köprü:</strong> dört anahtar; primer ±<span class="inline-math">$V_{\text{in}}$</span> görür. Efektif görev oranı <span class="inline-math">$D_{\text{eff}}$</span> (doğrultulmuş darbe oranı) ile:</p>
<div class="fcard">
  <span class="flabel">İZOLELİ KÖPRÜLER · İDEAL CCM</span>
  <div class="fmath">$$V_{\text{out}}=n\,D_{\text{eff}}\,\frac{V_{\text{in}}}{2}\ \text{(yarım köprü)},\qquad V_{\text{out}}=n\,D_{\text{eff}}\,V_{\text{in}}\ \text{(tam köprü)},\qquad V_{\text{out}}=n\,D\,V_{\text{in}}\ \text{(forward)}$$</div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Yarım köprü ile 48 V’tan 12 V</h4>
  <ol>
    <li>Sarım oranı <span class="inline-math">$n=0{,}5$</span> (örneğin 20:10) ve hedef <span class="inline-math">$D_{\text{eff}}=0{,}8$</span> olsun.</li>
    <li>Yarım köprü: <span class="inline-math">$V_{\text{out}}=0{,}5\times0{,}8\times(48/2)=9{,}6\ \mathrm{V}$</span>. 12 V için <span class="inline-math">$n=12/(0{,}8\times24)=0{,}625$</span> gerekir.</li>
    <li>Aynı <span class="inline-math">$n=0{,}5$</span> ile tam köprü: <span class="inline-math">$V_{\text{out}}=0{,}5\times0{,}8\times48=19{,}2\ \mathrm{V}$</span>; yani 12 V için <span class="inline-math">$D_{\text{eff}}=0{,}5$</span> yeterlidir.</li>
    <li>Anahtar gerilim stresi: yarım köprüde <span class="inline-math">$V_{\text{in}}=48\ \mathrm{V}$</span>, tam köprüde de <span class="inline-math">$V_{\text{in}}=48\ \mathrm{V}$</span>; fark akım seviyesi ve primer kullanımındadır. Tam köprü yüksek güçte daha düşük primer akımı verir.</li>
  </ol>
</div>

<h3>LLC rezonans dönüştürücü</h3>
<p>LLC, yarım köprü anahtarlarını seri <span class="inline-math">$L_r$</span>–<span class="inline-math">$C_r$</span> tankına ve transformatörün mıknatıslanma endüktansı <span class="inline-math">$L_m$</span>’ye bağlar. Gerilim kazancı anahtarlama frekansıyla değişir: rezonansın altında (boost bölgesi) kazanç birden büyük, üzerinde (buck bölgesi) birden küçüktür. Seri rezonans frekansı ve kalite faktörü:</p>
<div class="fcard">
  <span class="flabel">LLC TANKI</span>
  <div class="fmath">$$f_r=\frac{1}{2\pi\sqrt{L_r C_r}},\qquad k=\frac{L_m}{L_r},\qquad Q=\frac{\sqrt{L_r/C_r}}{R_{ac}},\qquad R_{ac}=\frac{8}{\pi^2}\,n^2 R_{\text{yük}}$$</div>
  <p>Yarım köprüde primer anahtarların ölü zamanında mıknatıslanma akımı anahtar kapasitelerini boşaltarak ZVS sağlar. İkincil diyotlar ise rezonans yarı periyodunun sonunda akım sıfıra indiğinde kapanır (ZCS). Bu nedenle LLC, sert anahtarlamalı köprülere göre daha yüksek frekansta ve daha yüksek verimle çalışır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — LLC rezonans frekansı ve kazanç bölgeleri</h4>
  <ol>
    <li><span class="inline-math">$L_r=60\ \mu\mathrm{H}$</span>, <span class="inline-math">$C_r=33\ \mathrm{nF}$</span>: <span class="inline-math">$L_r C_r=60\times10^{-6}\times33\times10^{-9}=1{,}98\times10^{-12}$</span>, <span class="inline-math">$\sqrt{L_rC_r}=1{,}407\times10^{-6}\ \mathrm{s}$</span>.</li>
    <li><span class="inline-math">$f_r=1/(2\pi\times1{,}407\times10^{-6})\approx113{,}1\ \mathrm{kHz}$</span>.</li>
    <li><span class="inline-math">$L_m=300\ \mu\mathrm{H}$</span> ise <span class="inline-math">$k=L_m/L_r=5$</span>. <span class="inline-math">$f_{\text{sw}}=95\ \mathrm{kHz}$</span> (altında) çalıştırılırsa tank kazanç <span class="inline-math">$>1$</span>’dir; <span class="inline-math">$140\ \mathrm{kHz}$</span> (üzerinde) kazanç <span class="inline-math">$&lt;1$</span> olur.</li>
    <li>Ölü zaman seçimi: anahtar çıkış kapasitesi <span class="inline-math">$C_{\text{oss,eq}}$</span> ve mıknatıslanma akımı yeterli enerjiyi sağlayacak şekilde ölçülür; <span class="inline-math">$\tfrac12 L_m I_{m,\text{pk}}^2 \ge \tfrac12 C_{\text{eq}} V_{\text{bus}}^2$</span> kaba koşuludur. Ölü zaman çok kısa kalırsa ZVS kaybolur ve anahtarlama kaybı artar.</li>
  </ol>
</div>

<h3>Güvenlik ve yalıtım tasarımı</h3>
<p>IEC 60664-1, yalıtım koordinasyonunu çalışma gerilimi, kirlilik derecesi, malzeme grubu ve yükseklik üzerinden tanımlar; <strong>sızıntı yolu (creepage)</strong> yüzey boyunca, <strong>hava aralığı (clearance)</strong> havadaki en kısa mesafedir. Ürün güvenliği tarafında IEC 62368-1 (ses/video, bilgi ve iletişim teknolojisi ekipmanları) enerji kaynaklarını sınıflandırır ve erişilebilir bölümlerde gerilim/akım sınırları getirir. Takviye yalıtım, iki bağımsız temel yalıtım düzeyinde güvenlik demektir. Transformatörde birincil-ikincil arası sargılar, iyi bilinen yalıtım bandı ve uygun mesafelerle ayrılır; Y kondansatörü köprüsü ise yüksek frekanslı ortak mod akımına dönüş yolu sağlar. Bu kapasite büyütüldükçe kaçak akım artar; bu yüzden güvenlik sınırı ile EMI bütçesi arasında uzlaşma gerekir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Flyback çıkış gerilimini boost formülüyle <span class="inline-math">$V_o=V_{\text{in}}D/(1-D)$</span> hesaplamak (sarım oranı <span class="inline-math">$n$</span> unutulur) ya da forward dönüştürücüde çekirdek sıfırlamayı atlamak. Sıfırlama olmadan çekirdekteki akı her periyotta birikerek doygunluğa gider ve anahtar kısa sürede arızalanır. LLC’de ise kazancın frekansla monoton olmadığını unutmayın: alt ve üst kolda aynı kazanç iki farklı frekansta bulunabilir; kontrolcü histerezis ve yumuşak başlatma olmadan o bölgeler arasında zıplamamalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Galvanik yalıtımı ölçmek için yalıtım (hipot) testi yapılır; ancak bu test yüksek gerilimle yalıtımı zorlar ve ancak uygun test cihazı, sınırlı akım ve standartta belirtilen gerilim/süre ile yetkili laboratuvarda yapılmalıdır. Günlük geliştirmede izolasyon direncini yalıtım test cihazıyla ölçmek ve Y kondansatörlerini test öncesi devreden çıkarmak gerekir. İzoleli osiloskop probu, diferansiyel prob ve yalıtım transformatörü olmadan şebeke referanslı devrelerin ikincil tarafına topraklı osiloskop bağlamak, cihazı ve kullanıcıyı tehlikeye sokar.
</div>
`;
