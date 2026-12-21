export default String.raw`
<h3>Modelleme bir sanat değil, disiplinli bir çeviridir</h3>
<p>Fiziksel bir sistemi kontrol etmek için önce onu <em>konuşturan</em> denklemi yazmak gerekir. Modelleme adımları her sistemde aynıdır: (1) sınırı ve ilgilenilen davranışı seç, (2) enerji depolarını ve akışlarını belirle, (3) korunum yasalarını (Newton, Kirchhoff, kütle-enerji dengesi) uygula, (4) denge noktası çevresinde lineerleştir, (5) parametreleri ölç veya tanımla.</p>
<div class="fcard">
  <span class="flabel">Kütle–yay–damper ve standart ikinci mertebe</span>
  <div class="fmath">$$m\ddot{x}+b\dot{x}+k x=F(t)\;\Longrightarrow\;\frac{X(s)}{F(s)}=\frac{1/m}{s^2+\frac{b}{m}s+\frac{k}{m}}=\frac{1/k}{\frac{s^2}{\omega_n^2}+\frac{2\zeta}{\omega_n}s+1}$$</div>
  <p>Burada <span class="inline-math">$\omega_n=\sqrt{k/m}$</span> doğal frekans, <span class="inline-math">$\zeta=\dfrac{b}{2\sqrt{km}}$</span> sönüm oranıdır. Statik kazanç <span class="inline-math">$1/k$</span>: sabit kuvvet altında yayın uzaması.</p>
</div>
<div class="fcard">
  <span class="flabel">DC motor (armatür kontrollü)</span>
  <div class="fmath">$$v=R i+L\frac{di}{dt}+K_e\omega,\qquad T=K_t i,\qquad J\frac{d\omega}{dt}=T-b\omega-T_L$$</div>
  <p>Endüktans ihmal edilirse (<span class="inline-math">$L/R \ll J/b$</span>) hız için birinci mertebe model kalır: <span class="inline-math">$\Omega(s)/V(s)\approx K_m/(\tau_m s+1)$</span>, burada <span class="inline-math">$K_m = K_t/(Rb+K_eK_t)$</span> ve <span class="inline-math">$\tau_m = JR/(Rb+K_eK_t)$</span>. Yük torku <span class="inline-math">$T_L$</span> bir bozucudur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — İkinci mertebe parametreleri</h4>
  <ol>
    <li><span class="inline-math">$m=2\ \mathrm{kg}$</span>, <span class="inline-math">$b=4\ \mathrm{N\,s/m}$</span>, <span class="inline-math">$k=8\ \mathrm{N/m}$</span>.</li>
    <li><span class="inline-math">$\omega_n=\sqrt{8/2}=2\ \mathrm{rad/s}$</span>.</li>
    <li><span class="inline-math">$\zeta = b/(2\sqrt{km}) = 4/(2\sqrt{16}) = 0{,}5$</span>.</li>
    <li>Basamak cevabında aşma <span class="inline-math">$M_p = 100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}$</span> <span class="inline-math">$= 100\,e^{-\pi\cdot0{,}5/\sqrt{0{,}75}} \approx \%16{,}3$</span>; tepe zamanı <span class="inline-math">$t_p = \pi/\omega_d = \pi/(2\sqrt{0{,}75}) \approx 1{,}81\ \mathrm{s}$</span>.</li>
    <li>Statik kazanç <span class="inline-math">$1/k = 0{,}125\ \mathrm{m/N}$</span>: 1 N sabit kuvvet yayı 12,5 cm uzatır (F adımı 1 N ise son değer 0,125 m).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — RC zaman sabiti ve kesim frekansı</h4>
  <ol>
    <li><span class="inline-math">$R=1\ \mathrm{k\Omega}$</span>, <span class="inline-math">$C=1\ \mathrm{mF}$</span> → <span class="inline-math">$\tau = RC = 10^3 \times 10^{-3} = 1\ \mathrm{s}$</span>.</li>
    <li>Basamak cevabı <span class="inline-math">$v_C(t)=V_0(1-e^{-t/\tau})$</span>. <span class="inline-math">$t=\tau$</span>’da <span class="inline-math">$\%63{,}2$</span>, <span class="inline-math">$t=3\tau$</span>’da <span class="inline-math">$\%95{,}0$</span>, <span class="inline-math">$t=5\tau$</span>’da <span class="inline-math">$\%99{,}3$</span>.</li>
    <li>Köşe frekansı <span class="inline-math">$f_c = 1/(2\pi\tau) = 0{,}159\ \mathrm{Hz}$</span>, <span class="inline-math">$\omega_c = 1\ \mathrm{rad/s}$</span>.</li>
    <li>Filtre olarak kullanılırsa 1 kHz’te kazanç <span class="inline-math">$1/\sqrt{1+(2\pi\cdot1000)^2}\approx 1{,}59\times10^{-4}$</span> (<span class="inline-math">$-76\ \mathrm{dB}$</span>): yüksek frekanslı gürültü güçlü biçimde bastırılır, ama 1 saniyelik gecikme bedeliyle.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Lineerleştirme ve hata sınırı</h4>
  <ol>
    <li><span class="inline-math">$f(\theta)=\sin\theta$</span> fonksiyonunu <span class="inline-math">$\theta_0 = 0$</span> çevresinde lineerleştirin: <span class="inline-math">$f'(\theta_0)=\cos 0 = 1$</span> → <span class="inline-math">$\sin\theta \approx \theta$</span>.</li>
    <li><span class="inline-math">$\theta = 0{,}2\ \mathrm{rad}$</span> için gerçek hata: <span class="inline-math">$\theta-\sin\theta = 0{,}2-0{,}198669 = 0{,}001331\ \mathrm{rad}$</span>, bağıl hata <span class="inline-math">$\%0{,}67$</span>.</li>
    <li><span class="inline-math">$\theta = 1\ \mathrm{rad}$</span>’da hata <span class="inline-math">$1-0{,}8415 = 0{,}1585$</span>, bağıl hata <span class="inline-math">$\%15{,}9$</span>.</li>
    <li>Kural: <span class="inline-math">$\theta \lesssim 0{,}3\ \mathrm{rad}$</span> (<span class="inline-math">$\approx 17^\circ$</span>) için lineer model <span class="inline-math">$\%1$</span> altında kalır. Ters sarkaçta <span class="inline-math">$\theta_0=\pi$</span> çevresinde küçük sapma <span class="inline-math">$\phi = \theta-\pi$</span> için <span class="inline-math">$\sin(\pi+\phi)\approx -\phi$</span> yazılır; işaret değişir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Ters sarkaç ne kadar hızlı kaçar?</h4>
  <ol>
    <li><span class="inline-math">$g=9{,}81\ \mathrm{m/s^2}$</span>, <span class="inline-math">$l=0{,}60\ \mathrm{m}$</span> → <span class="inline-math">$\lambda=\sqrt{g/l}=\sqrt{16{,}35}=4{,}04\ \mathrm{rad/s}$</span>.</li>
    <li>Açık çevrimde küçük sapma <span class="inline-math">$\phi(t)=\phi_0 e^{4{,}04\,t}$</span> gibi büyür (<span class="inline-math">$\cosh$</span> ile simetrik).</li>
    <li>Başlangıç sapması <span class="inline-math">$1^\circ=0{,}01745\ \mathrm{rad}$</span> ise <span class="inline-math">$45^\circ=0{,}785\ \mathrm{rad}$</span>’a ulaşma süresi (kabaca <span class="inline-math">$e^{\lambda t}=45$</span>): <span class="inline-math">$t=\ln 45/4{,}04 \approx 0{,}94\ \mathrm{s}$</span>. Yani geri besleme gecikmesi 1 saniyeyi aşarsa çubuk düşer.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Lineerleştirilmiş modeli büyük sapmalarda kullanmak ve “kütle büyürse sistem hızlanır” sanmak. Kütle <span class="inline-math">$m$</span> artınca <span class="inline-math">$\omega_n=\sqrt{k/m}$</span> <em>azalır</em>, sistem yavaşlar; aynı kuvvetle daha küçük ivme elde edilir. Bir diğer yaygın hata, DC motorda endüktansı ihmal edip konum kontrolünde integral etkiyi unutmaktır: hız modeli birinci mertebedir, konum modeli ise bir integratör daha içerir (<span class="inline-math">$\theta'=\omega$</span>) ve ikinci mertebe olur.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Model parametreleri kataloğun değil, sahanın gerçeğidir: motorun <span class="inline-math">$R$</span>’si sıcaklıkla artar, yayın <span class="inline-math">$k$</span>’sı yaşlanır, damper sızdırır. Bu yüzden iyi mühendis nominal modeli yazar ama belirsizlik aralığını da not eder ve kazancı bu aralığa dayanıklı seçer. Birimleri her adımda yazmak (N, m, s, rad) boyut hatalarını yakalar: <span class="inline-math">$\zeta$</span> ve <span class="inline-math">$\omega_n$</span> boyutsuz/rad·s⁻¹ olmalıdır.
</div>
`;
