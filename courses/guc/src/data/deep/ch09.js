export default String.raw`
<h3>Şebekeye bağlanmanın ilk şartı: fazı bilmek</h3>
<p>Şebekeye bağlı bir inverter gerilim kaynağı değil, denetimli bir <em>akım kaynağı</em> gibi çalışır: şebeke geriliminin açısını ve genliğini izler, buna uygun bir akım vektörü enjekte eder. Şebeke açısı yanlış kestirilirse aktif güç dalgalanır, reaktif güç yanlış yöne akar, hatta inverter akım limitine takılır. Bu yüzden senkronizasyon, şebeke bağlantılı güç elektroniğinin en kritik yapı taşıdır.</p>

<h3>SRF-PLL: q ekseni gerilimini sıfıra sürmek</h3>
<p>Üç faz gerilimi Clarke dönüşümüyle <span class="inline-math">$v_\alpha, v_\beta$</span>’ya, ardından PLL’in tahmin ettiği <span class="inline-math">$\hat\theta$</span> açısıyla Park dönüşümüyle <span class="inline-math">$v_d, v_q$</span>’ya taşınır. Şebeke vektörü <span class="inline-math">$\theta_g$</span> açısındayken tahmin açısı <span class="inline-math">$\hat\theta$</span> ise:</p>
<div class="fcard">
  <span class="flabel">SRF-PLL · HATA SİNYALİ</span>
  <div class="fmath">$$v_d=V_m\cos(\theta_g-\hat\theta)\approx V_m,\qquad v_q=V_m\sin(\theta_g-\hat\theta)\approx V_m(\theta_g-\hat\theta)$$</div>
  <div class="fmath">$$\hat\omega = \omega_{\text{ff}} + K_p v_q + K_i\int v_q\,dt,\qquad \hat\theta=\int \hat\omega\,dt$$</div>
  <p>Kilitliyken <span class="inline-math">$v_q=0$</span> ve <span class="inline-math">$v_d=V_m$</span> olur. <span class="inline-math">$\omega_{\text{ff}}$</span> (örneğin <span class="inline-math">$2\pi\cdot50$</span>) ileri beslemeli anma frekansıdır; PI denetleyici küçük faz hatalarını düzeltir. Döngünün doğal frekansı ve sönüm oranı:</p>
  <div class="fmath">$$\omega_n=\sqrt{V_m K_i},\qquad \zeta=\frac{K_p\sqrt{V_m}}{2\sqrt{K_i}}=\frac{V_m K_p}{2\omega_n}$$</div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — PLL kazançları ve faz hatası</h4>
  <ol>
    <li>Şebeke tepe gerilimi <span class="inline-math">$V_m=325\ \mathrm{V}$</span>, hedef doğal frekans <span class="inline-math">$f_n=20\ \mathrm{Hz}$</span> (<span class="inline-math">$\omega_n=2\pi\times20=125{,}66\ \mathrm{rad/s}$</span>), sönüm <span class="inline-math">$\zeta=0{,}707$</span>.</li>
    <li><span class="inline-math">$K_i=\omega_n^2/V_m=125{,}66^2/325=48{,}6\ \mathrm{s^{-1}V^{-1}}$</span> (birimler integrator çıkışına göre değişir; sayısal olarak <span class="inline-math">$\mathrm{rad/s}$</span> başına <span class="inline-math">$\mathrm{V}$</span> cinsinden düşünülebilir).</li>
    <li><span class="inline-math">$K_p=2\zeta\omega_n/V_m=2\times0{,}707\times125{,}66/325=0{,}547$</span>.</li>
    <li>Şebeke açısı 5° (<span class="inline-math">$0{,}0873\ \mathrm{rad}$</span>) ilerideyse hata gerilimi <span class="inline-math">$v_q=325\sin5^\circ=28{,}3\ \mathrm{V}$</span>’tur. PI bu hatayı sıfıra sürerken frekans komutu geçici olarak artar ve PLL birkaç on milisaniyede kilitlenir. <span class="inline-math">$f_n$</span> arttıkça kilitlenme hızlanır; ancak harmonik ve gürültüye duyarlılık artar, bu yüzden şebeke gürültüsü için ön filtre veya pozitif dizi ayrıştırıcı kullanılır.</li>
  </ol>
</div>

<h3>d−q çerçevesinde aktif ve reaktif güç</h3>
<p>Üç fazlı anlık güç, Park dönüşümünün güç korunumlu olup olmamasına göre ölçek değiştirir. Genlik korunumlu dönüşümle (faz tepe değerleri korunur):</p>
<div class="fcard">
  <span class="flabel">GÜÇ DENKLEMLERİ (GENLİK KORUYUMLU)</span>
  <div class="fmath">$$P=\tfrac32\left(v_d i_d+v_q i_q\right),\qquad Q=\tfrac32\left(v_q i_d-v_d i_q\right)$$</div>
  <p>Şebeke gerilimi d eksenine hizalıysa (<span class="inline-math">$v_d=V_m,\ v_q=0$</span>): <span class="inline-math">$P=\tfrac32 V_m i_d$</span> ve <span class="inline-math">$Q=-\tfrac32 V_m i_q$</span>. Yani <strong>aktif güç d ekseni akımıyla</strong>, <strong>reaktif güç q ekseni akımıyla</strong> denetlenir. Q’nun işareti seçilen kurala bağlıdır: burada <span class="inline-math">$i_q<0$</span> ise <span class="inline-math">$Q>0$</span> (inverter şebekeye reaktif güç veriyor). Akım referansları:</p>
  <div class="fmath">$$i_d^{\text{ref}}=\frac{2P^{\text{ref}}}{3V_m},\qquad i_q^{\text{ref}}=-\frac{2Q^{\text{ref}}}{3V_m},\qquad \left(i_d^{\text{ref}}\right)^2+\left(i_q^{\text{ref}}\right)^2\le I_{\max}^2$$</div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 10 kW + 3 kvar komutu ve akım sınırı</h4>
  <ol>
    <li><span class="inline-math">$V_m=325\ \mathrm{V}$</span> (230 V RMS faz), <span class="inline-math">$P=10\ \mathrm{kW}$</span>: <span class="inline-math">$i_d=2\times10\,000/(3\times325)=20{,}51\ \mathrm{A}$</span>.</li>
    <li><span class="inline-math">$Q=3\ \mathrm{kvar}$</span>: <span class="inline-math">$i_q=-2\times3000/(3\times325)=-6{,}15\ \mathrm{A}$</span>.</li>
    <li>Akım vektörü büyüklüğü: <span class="inline-math">$\sqrt{20{,}51^2+6{,}15^2}=21{,}41\ \mathrm{A}$</span>; anahtar/endüktör sınırı <span class="inline-math">$I_{\max}=25\ \mathrm{A}$</span> ise komut uygulanabilir.</li>
    <li>Şimdi <span class="inline-math">$P=14\ \mathrm{kW}$</span> ve <span class="inline-math">$Q=3\ \mathrm{kvar}$</span> istenirse <span class="inline-math">$i_d=28{,}72\ \mathrm{A}$</span>, <span class="inline-math">$|i|=29{,}4\ \mathrm{A}>25\ \mathrm{A}$</span>. Aktif güce öncelik verilirse <span class="inline-math">$i_d$</span> 25 A ile sınırlanır ve <span class="inline-math">$i_q=0$</span> yapılır; ulaşılabilir aktif güç <span class="inline-math">$P_{\max}=\tfrac32\times325\times25=12{,}19\ \mathrm{kW}$</span> olur. Reaktif öncelikli modda ise <span class="inline-math">$i_q=-6{,}15\ \mathrm{A}$</span> korunur, <span class="inline-math">$i_d=\sqrt{25^2-6{,}15^2}=24{,}23\ \mathrm{A}$</span>, <span class="inline-math">$P=11{,}81\ \mathrm{kW}$</span> kalır.</li>
  </ol>
</div>

<h3>LCL filtresi ve harmonik bütçesi</h3>
<p>İnverter çıkışındaki PWM gerilimi taşıyıcı frekansı çevresinde harmonikler içerir. LCL filtresi (inverter tarafı <span class="inline-math">$L_1$</span>, şebeke tarafı <span class="inline-math">$L_2$</span>, paralel <span class="inline-math">$C_f$</span>) iki kutup ve bir sıfır oluşturarak yüksek frekansları −60 dB/dekad bastırır. Rezonans frekansı ve sönümleme:</p>
<div class="fcard">
  <span class="flabel">LCL TASARIMI</span>
  <div class="fmath">$$f_{\text{res}}=\frac{1}{2\pi}\sqrt{\frac{L_1+L_2}{L_1L_2C_f}},\qquad 10f_{\text{şebeke}}<f_{\text{res}}<0.5f_{\text{sw}}\ \text{(kaba kural)}$$</div>
  <p>Rezonansı sönümlemek için kondansatöre seri bir direnç (<span class="inline-math">$R_d$</span>, pasif sönümleme) ya da aktif sönümleme kontrolü eklenir. Şebeke empedansı zayıf şebekede değiştiğinden rezonans kayabilir; bu yüzden <span class="inline-math">$f_{\text{res}}$</span> anahtarlama frekansının yarısının altında ve şebeke armoniklerinden uzakta seçilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 1,59 kHz LCL rezonansı ve sönümleme</h4>
  <ol>
    <li><span class="inline-math">$L_1=L_2=2\ \mathrm{mH}$</span>, <span class="inline-math">$C_f=10\ \mu\mathrm{F}$</span>: <span class="inline-math">$L_1L_2C_f=2\times10^{-3}\times2\times10^{-3}\times10\times10^{-6}=4\times10^{-11}$</span>.</li>
    <li><span class="inline-math">$L_1+L_2=4\times10^{-3}\ \mathrm{H}$</span>; oran <span class="inline-math">$4\times10^{-3}/4\times10^{-11}=10^8$</span>; karekök <span class="inline-math">$10^4\ \mathrm{rad/s}$</span>.</li>
    <li><span class="inline-math">$f_{\text{res}}=10^4/(2\pi)=1591{,}5\ \mathrm{Hz}$</span>. <span class="inline-math">$f_{\text{sw}}=10\ \mathrm{kHz}$</span> için <span class="inline-math">$f_{\text{res}}<f_{\text{sw}}/2=5\ \mathrm{kHz}$</span> ve <span class="inline-math">$>10\times50=500\ \mathrm{Hz}$</span> koşulu sağlanır.</li>
    <li>Pasif sönümleme için kondansatöre seri küçük bir <span class="inline-math">$R_d$</span> eklenir. Rezonanstaki karakteristik empedans <span class="inline-math">$1/(\omega_{\text{res}}C_f)=1/(10^4\times10^{-5})=10\ \Omega$</span>’dur; bunun yaklaşık üçte biri (2–4 Ω) rezonans tepesini belirgin biçimde bastırır. Direnç 50 Hz’de küçük empedans oluştururken rezonansta kayıp yaratır; çok büyük seçilirse temel frekanstaki kayıp artar.</li>
  </ol>
</div>

<h3>Şebeke kodları, ada modu ve grid-forming</h3>
<p>Şebeke kodları yalnızca harmonik sınırı koymaz; gerilim ve frekans arıza sınırlarını, düşük/yüksek gerilimde devrede kalma (LVRT/HVRT) sürelerini, güç faktörü aralığını ve reaktif destek eğrilerini tanımlar. IEEE 519 harmonik sınırlarını, IEC 61727 PV şebeke arayüzünü, IEEE 1547 ise dağıtık kaynakların şebekeye bağlantı gereksinimlerini düzenler. Ada modu algılama iki katmanlıdır: pasif izleme (aşırı/düşük gerilim ve frekans, faz sıçraması) ve aktif bozma (frekans kaydırma, empedans ölçümü, harmonik enjeksiyonu). Grid-following inverterlar şebeke güçlüyken yeterlidir; inverter tabanlı kaynakların payı arttıkça kısa devre gücü düşer ve <strong>grid-forming</strong> kontrol (sanal atalet, frekans-watt, volt-var) şebeke kararlılığı için gerekli olur.</p>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Şebeke gerilimini d eksenine hizaladıktan sonra aktif gücü <span class="inline-math">$i_q$</span> ile eşlemek (motor FOC’undaki alışkanlıkla karıştırmak). Şebeke VOC’de d ekseni gerilimle aynı fazdadır; aktif güç <span class="inline-math">$i_d$</span>, reaktif güç <span class="inline-math">$i_q$</span> ile orantılıdır. Bir diğer hata, PLL çıkışını doğrudan akım referansına koyup akım halkasının gecikmesini ve LCL filtresini ihmal etmek; bu, düşük kısa devre güçlü şebekede hızlı salınımlara yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Şebekeye bağlı inverteri devreye almadan önce izolasyon trafosu ve şebeke benzetimi (grid simulator) kullanmak standarttır. Kilitleme (lock) öncesi AC geriliminin genliği, frekansı ve faz dizisi kontrol edilir; yanlış faz dizisi veya yüksek harmonikli bir şebekede PLL kilitlenmeyebilir. Anti-adalama testleri güvenlik açısından zorunludur; şebeke kesildiğinde inverterin yasal süre içinde durduğu ölçülmelidir. Yüksek DC bara ve AC şebeke aynı anda enerjiliyken topraklı osiloskop bağlamak tehlikelidir; izoleli prob ve diferansiyel ölçüm kullanın.
</div>
`;
