export default String.raw`
<h3>Ataletsel sürüklenme fiziği: çift ve üçlü integral</h3>
<p>Bir ataletsel seyrüsefer sistemi (INS), dış radyo sinyaline gerek kalmadan kendi ivmeölçer ve jiroskop ölçümlerini integre ederek tutum, hız ve konum üretir. Bu bağımsızlığın bedeli, sensör sapmalarının zamanla hızla büyümesidir:</p>

<div class="fcard">
  <span class="flabel">KISA SÜRELİ INS SÜRÜKLENME TERİMLERİ (<span class="inline-math">$t \ll 84\ \text{dk}$</span>)</span>
  <div class="fmath">$$\delta p_{\text{acc}}(t) = \frac{1}{2}\,b_a\,t^2, \qquad \delta p_{\text{gyro}}(t) \approx \frac{1}{6}\,g\,b_g\,t^3, \qquad \delta p_{\text{hiz}}(t) = \frac{1}{2}\,g\,\delta\theta_0\,t^2$$</div>
  <p>Burada <span class="inline-math">$b_a$</span> ivmeölçer sapması (<span class="inline-math">$\text{m/s}^2$</span>), <span class="inline-math">$b_g$</span> jiroskop sapması (<span class="inline-math">$\text{rad/s}$</span>), <span class="inline-math">$\delta\theta_0$</span> başlangıç eğim (tilt) hizalama hatası ve <span class="inline-math">$g \approx 9{,}81\ \text{m/s}^2$</span> yerçekimi ivmesidir. Uzun sürelerde (<span class="inline-math">$t \sim 84{,}4\ \text{dk}$</span>) Dünya’nın küreselliği nedeniyle hata sonsuza gitmez, <strong>Schuler salınımına</strong> (<span class="inline-math">$T_S = 2\pi\sqrt{R_E/g} \approx 84{,}4\ \text{dk}$</span>) girer.</p>
</div>

<h3>Rastgele yürüyüş (Random Walk) ve zamanla büyüyen σ eğrisi</h3>
<p>Sabit sapmaların yanı sıra ivmeölçer beyaz gürültüsü <strong>Hız Rastgele Yürüyüşü (VRW)</strong>, jiroskop beyaz gürültüsü ise <strong>Açı Rastgele Yürüyüşü (ARW)</strong> üretir. İntegral altında rastgele yürüyüşün standart sapması <span class="inline-math">$\sqrt{t}$</span> (konumda <span class="inline-math">$t^{3/2}$</span>) ile büyür:</p>
<div class="fcard">
  <span class="flabel">RASTGELE YÜRÜYÜŞ VE YARDIMSIZ KONUM SİGMASI</span>
  <div class="fmath">$$\sigma_{\theta,\text{ARW}}(t) = N_{\text{ARW}}\sqrt{t}, \qquad \sigma_{v,\text{VRW}}(t) = N_{\text{VRW}}\sqrt{t}, \qquad \sigma_{p,\text{VRW}}(t) = N_{\text{VRW}}\sqrt{\frac{t^3}{3}}$$</div>
  <p>Pratik hata bütçelerinde taktik/seyrüsefer sınıfı bir INS’in kısa süreli yatay sürüklenmesi çoğunlukla kademeli bir hız eşdeğeri (<span class="inline-math">$\dot{\sigma}_{\text{INS}}$</span>, örn. <span class="inline-math">$0{,}3\text{–}1{,}5\ \text{m/s}$</span> veya <span class="inline-math">$0{,}5\text{–}1{,}0\ \text{NM/saat}$</span>) ile karakterize edilir.</p>
</div>

<h3>Veri yaşı (τ), güncelleme periyodu ve hedef manevrası</h3>
<p>Sensör ölçüm anı ile kullanım anı arasında veri işleme, paketleme ve veri bağı kaynaklı bir <strong>veri yaşı (latency) <span class="inline-math">$\tau$</span></strong> bulunur. Ayrıca iki güncelleme arasında <span class="inline-math">$T_{\text{up}} = 1/f_{\text{up}}$</span> süre geçer; en kötü anlık veri yaşı <span class="inline-math">$\tau_{\max} = \tau + T_{\text{up}}$</span>’tır. Eski bir konumu şimdiki ana ileri taşırken eklenen belirsizlik:</p>
<div class="fcard">
  <span class="flabel">VERİ YAŞI İLERİ TAŞIMA (EXTRAPOLATION) BÜTÇESİ</span>
  <div class="fmath">$$\sigma_{\text{yaş}}^2(\tau) = (\sigma_v\,\tau)^2 + \left(\frac{1}{2}\,\sigma_{a,\text{hedef}}\,\tau^2\right)^2$$</div>
  <p>Hız hatası <span class="inline-math">$\sigma_v$</span> gecikmeyle doğrusal (<span class="inline-math">$\tau$</span>), bilinmeyen hedef manevrası <span class="inline-math">$a_{\text{hedef}}$</span> ise <strong>karesel (<span class="inline-math">$\tau^2$</span>)</strong> büyür! Bu yüzden manevra yapabilen hedeflerde veri yaşını yarıya indirmek manevra kaynaklı hatayı <strong>4 kat</strong> azaltır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Taktik sınıf IMU (1 mg ivmeölçer, 1°/h jiroskop) — 60 s ve 120 s</h4>
  <ol>
    <li><span class="inline-math">$b_a = 1\ \text{mg} = 9{,}81\times 10^{-3}\ \text{m/s}^2$</span>; <span class="inline-math">$b_g = 1^\circ/\text{h} = 4{,}848\times 10^{-6}\ \text{rad/s}$</span>.</li>
    <li><strong><span class="inline-math">$t = 60\ \text{s}$</span>’de:</strong> <span class="inline-math">$\delta p_{\text{acc}} = 0{,}5\times 0{,}00981\times 3600 = 17{,}66\ \text{m}$</span>; <span class="inline-math">$\delta p_{\text{gyro}} = \frac{1}{6}(9{,}81)(4{,}848\times 10^{-6})(60^3) = 1{,}71\ \text{m}$</span>. RSS <span class="inline-math">$\approx 17{,}7\ \text{m}$</span>.</li>
    <li><strong><span class="inline-math">$t = 120\ \text{s}$</span>’de:</strong> <span class="inline-math">$\delta p_{\text{acc}} = 70{,}63\ \text{m}$</span> (4× arttı); <span class="inline-math">$\delta p_{\text{gyro}} = 13{,}70\ \text{m}$</span> (8× arttı!). RSS <span class="inline-math">$\approx 71{,}9\ \text{m}$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Veri yaşı τ = 1,5 s vs. 3,0 s’de hız ve manevra maliyeti</h4>
  <ol>
    <li>İz hız hatası <span class="inline-math">$\sigma_v = 8\ \text{m/s}$</span>, beklenmeyen hedef manevrası <span class="inline-math">$a = 1{,}5g \approx 14{,}7\ \text{m/s}^2$</span>.</li>
    <li><strong><span class="inline-math">$\tau = 1{,}5\ \text{s}$</span>:</strong> hız terimi <span class="inline-math">$8\times 1{,}5 = 12{,}0\ \text{m}$</span>; manevra terimi <span class="inline-math">$0{,}5\times 14{,}7\times 2{,}25 = 16{,}5\ \text{m}$</span> → RSS <span class="inline-math">$= 20{,}4\ \text{m}$</span>.</li>
    <li><strong><span class="inline-math">$\tau = 3{,}0\ \text{s}$</span>:</strong> hız terimi <span class="inline-math">$24{,}0\ \text{m}$</span>; manevra terimi <span class="inline-math">$0{,}5\times 14{,}7\times 9 = 66{,}2\ \text{m}$</span> → RSS <span class="inline-math">$= 70{,}4\ \text{m}$</span>! Gecikme iki katına çıkınca toplam hata 3,5 katına fırladı.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Güncelleme hızı (0,5 Hz vs. 2 Hz) ve etkin veri yaşı</h4>
  <ol>
    <li>Sabit iletim gecikmesi <span class="inline-math">$\tau_0 = 0{,}3\ \text{s}$</span> olsun.</li>
    <li><span class="inline-math">$f_{\text{up}} = 0{,}5\ \text{Hz}$</span> (<span class="inline-math">$T_{\text{up}} = 2{,}0\ \text{s}$</span>) iken bir sonraki paketten hemen önce veri yaşı <span class="inline-math">$\tau_{\max} = 2{,}3\ \text{s}$</span> olur.</li>
    <li><span class="inline-math">$f_{\text{up}} = 2\ \text{Hz}$</span> (<span class="inline-math">$T_{\text{up}} = 0{,}5\ \text{s}$</span>) yapıldığında <span class="inline-math">$\tau_{\max} = 0{,}8\ \text{s}$</span>’ye iner; <span class="inline-math">$2g$</span> manevra hatası <span class="inline-math">$51{,}9\ \text{m}$</span>’den yalnızca <span class="inline-math">$6{,}3\ \text{m}$</span>’ye (8,2 kat!) düşer.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Veri yaşı hesabında yalnızca haberleşme kanalının iletim süresini (örn. 50 ms) alıp radarın kendi tarama/filtreleme gecikmesini ve güncelleme periyodu beklemesini unutmak, gerçek <span class="inline-math">$\tau_{\max}$</span>’ı çoğu zaman 5–10 kat eksik hesaplamaya neden olur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Zaman damgası (<em>timestamp</em>) olmayan bir konum paketi, hareketli hedefte gürültülü bir ölçümden daha tehlikelidir. Tüm arayüz mesajlarında GPS/UTC eşzamanlı geçerlilik zamanı (<em>time of validity</em>) zorunlu tutulmalıdır (<em>Groves, Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>).
</div>
`;
