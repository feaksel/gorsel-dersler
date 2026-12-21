export default String.raw`
<h3>İletim hattı: devre değil, dağılmış bir dalga ortamı</h3>
<p>Bir iletim hattı, üzerinde elektromanyetik dalganın kılavuzlandığı iki veya daha çok iletkenden oluşur: koaksiyel kablo, mikroşerit, çift burgu, şerit hat. Hat uzunluğu dalga boyunun yaklaşık onda birini geçtiğinde gerilim ve akım artık konuma bağlıdır. Hattın her birim uzunluğu dört dağılmış parametreyle modellenir: seri direnç <span class="inline-math">$R$</span> (Ω/m), seri endüktans <span class="inline-math">$L$</span> (H/m), paralel iletkenlik <span class="inline-math">$G$</span> (S/m) ve paralel kapasite <span class="inline-math">$C$</span> (F/m).</p>
<p>Küçük bir <span class="inline-math">$\Delta z$</span> parçası için Kirchhoff gerilim ve akım yasaları yazılıp <span class="inline-math">$\Delta z \to 0$</span> limiti alındığında <strong>telegrafçı denklemleri</strong> elde edilir:</p>
<div class="fcard"><span class="flabel">TELEGRAFÇI DENKLEMLERİ</span>
<div class="fmath">$$-\frac{\partial V}{\partial z}=RI+L\frac{\partial I}{\partial t}, \qquad -\frac{\partial I}{\partial z}=GV+C\frac{\partial V}{\partial t}$$</div>
<div class="fmath">$$\frac{\partial^2 V}{\partial z^2}=\gamma^2 V, \qquad \gamma=\alpha+j\beta=\sqrt{(R+j\omega L)(G+j\omega C)}$$</div>
<p>Sinüzoidal kararlı hâlde çözüm ileri ve geri giden iki dalganın toplamıdır: <span class="inline-math">$V(z)=V^+e^{-\gamma z}+V^-e^{+\gamma z}$</span>. Kayıpsız hatta <span class="inline-math">$\alpha=0$</span>, <span class="inline-math">$\beta=\omega\sqrt{LC}$</span> olur.</p></div>
<p>İleri giden gerilim ve akım dalgasının oranı <strong>karakteristik empedansı</strong> tanımlar. Kayıpsız bir hatta bu oran gerçektir ve yalnızca geometri ile dielektrikten bağımsızdır:</p>
<div class="fcard"><span class="flabel">KARAKTERİSTİK EMPEDANS VE FAZ HIZI</span>
<div class="fmath">$$Z_0=\sqrt{\frac{R+j\omega L}{G+j\omega C}}, \qquad Z_0^{\text{kayıpsız}}=\sqrt{\frac{L}{C}}, \qquad v_p=\frac{1}{\sqrt{LC}}=\frac{\omega}{\beta}, \qquad VF=\frac{v_p}{c}$$</div>
<p>Tipik yarı-esnek koaksiyelde <span class="inline-math">$L'\approx250\ \text{nH/m}$</span>, <span class="inline-math">$C'\approx100\ \text{pF/m}$</span>: <span class="inline-math">$Z_0=\sqrt{250/100}=50\ \Omega$</span>, <span class="inline-math">$v_p=1/\sqrt{2{,}5\times10^{-17}}=2\times10^8\ \text{m/s}$</span>, yani <span class="inline-math">$VF\approx0{,}67$</span>.</p></div>

<h3>Yansıma, duran dalga ve VSWR</h3>
<p>Hattın sonuna bağlanan yükün empedansı <span class="inline-math">$Z_L$</span>, karakteristik empedans <span class="inline-math">$Z_0$</span>’dan farklıysa gerilim ve akımın bir kısmı geri yansır. Yansıma katsayısı <span class="inline-math">$\Gamma$</span>, yük noktasında yansıyan dalganın gelen dalgaya oranıdır:</p>
<div class="fcard"><span class="flabel">YANSIMA KATSAYISI VE DURAN DALGA ORANI</span>
<div class="fmath">$$\Gamma_L=\frac{Z_L-Z_0}{Z_L+Z_0}=\frac{z_L-1}{z_L+1}, \qquad \Gamma(z)=\Gamma_L e^{-2j\beta z}\ (\text{yüke doğru}), \qquad \Gamma(l)=\Gamma_L e^{-2j\beta l}\ (\text{jeneratöre doğru})$$</div>
<div class="fmath">$$\mathrm{VSWR}=\frac{V_{\max}}{V_{\min}}=\frac{1+|\Gamma|}{1-|\Gamma|}, \qquad |\Gamma|=\frac{\mathrm{VSWR}-1}{\mathrm{VSWR}+1}, \qquad \mathrm{RL}=-20\log_{10}|\Gamma|\ \text{dB}$$</div>
<p>Yansıyan güç oranı <span class="inline-math">$|\Gamma|^2$</span>, yüke ulaşan güç oranı <span class="inline-math">$1-|\Gamma|^2$</span>, uyumsuzluk kaybı ise <span class="inline-math">$-10\log_{10}(1-|\Gamma|^2)$</span> dB’dir. Yükte gerilim maksimumu <span class="inline-math">$|V^+|(1+|\Gamma|)$</span>, minimumu <span class="inline-math">$|V^+|(1-|\Gamma|)$</span>’dir; gerilim minimumları <span class="inline-math">$\lambda/2$</span> aralıkla tekrarlanır.</p></div>
<p>Hattın herhangi bir noktasındaki giriş empedansı, yüke doğru ya da jeneratöre doğru ilerlerken döner. <span class="inline-math">$l$</span> jeneratörden yüke uzaklık olmak üzere:</p>
<div class="fcard"><span class="flabel">GİRİŞ EMPEDANSI</span>
<div class="fmath">$$Z_{\text{in}}(l)=Z_0\frac{Z_L+jZ_0\tan(\beta l)}{Z_0+jZ_L\tan(\beta l)}$$</div>
<p><span class="inline-math">$\beta l=\pi/2$</span> (<span class="inline-math">$l=\lambda/4$</span>): <span class="inline-math">$Z_{\text{in}}=Z_0^2/Z_L$</span>. <span class="inline-math">$\beta l=\pi$</span> (<span class="inline-math">$l=\lambda/2$</span>): <span class="inline-math">$Z_{\text{in}}=Z_L$</span>. Açık devre <span class="inline-math">$\lambda/4$</span> stub girişte kısa devre, kısa devre stub açık devre gibi görünür.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 50 Ω hatta 100 Ω yük</h4>
  <ol>
    <li><span class="inline-math">$\Gamma=(100-50)/(100+50)=50/150=1/3$</span>, <span class="inline-math">$\mathrm{VSWR}=(1+1/3)/(1-1/3)=2$</span>.</li>
    <li>Yansıyan güç <span class="inline-math">$|\Gamma|^2=1/9\approx\%11{,}1$</span>; yüke giden güç %88,9; uyumsuzluk kaybı <span class="inline-math">$-10\log_{10}(8/9)=0{,}51\ \text{dB}$</span>.</li>
    <li>Dönüş kaybı <span class="inline-math">$-20\log_{10}(1/3)=9{,}54\ \text{dB}$</span>.</li>
    <li>Hat <span class="inline-math">$\lambda/4$</span> uzunluğundaysa <span class="inline-math">$Z_{\text{in}}=50^2/100=25\ \Omega$</span>; <span class="inline-math">$\lambda/2$</span> uzunluğundaysa <span class="inline-math">$Z_{\text{in}}=100\ \Omega$</span> olarak tekrarlanır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Karmaşık yükün giriş empedansı</h4>
  <ol>
    <li>50 Ω hat, yük <span class="inline-math">$Z_L=50+j50\ \Omega$</span>, uzunluk <span class="inline-math">$l=\lambda/8$</span>: <span class="inline-math">$\beta l=2\pi/\lambda\cdot\lambda/8=\pi/4$</span>, <span class="inline-math">$\tan\beta l=1$</span>.</li>
    <li>Pay: <span class="inline-math">$Z_L+jZ_0=(50+j50)+j50=50+j100$</span>. Payda: <span class="inline-math">$Z_0+jZ_L=50+j(50+j50)=j100$</span>.</li>
    <li><span class="inline-math">$Z_{\text{in}}=50\cdot(50+j100)/(j100)=50\cdot(1-j0{,}5)=50-j25\ \Omega$</span>. Endüktif yük, çeyrek dalgadan kısa hat parçasıyla kapasitif görünüme dönmüştür.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kayıplı koaksiyel bütçesi</h4>
  <ol>
    <li>RG-58 sınıfı koaksiyelde yaklaşık zayıflama <span class="inline-math">$\alpha\approx0{,}019\sqrt{f_{\text{MHz}}}\ \text{dB/m}$</span> alınabilir: 100 MHz’de 0,19 dB/m, 1 GHz’de 0,60 dB/m.</li>
    <li>30 m kablo 1 GHz’de <span class="inline-math">$30\times0{,}60=18\ \text{dB}$</span> kaybettirir; bu <span class="inline-math">$10^{-18/10}=0{,}0158$</span>, yani gücün %1,58’inin kaldığı (≈63 kat azalma) demektir.</li>
    <li>Bu kayıp alıcı gürültü sayısına da doğrudan eklenir: LNA’dan önce 18 dB kablo varsa sistem NF’si en az 18 dB olur. Bu yüzden yüksek frekansta LNA kabloya değil antene yakın konur.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: VSWR ile yansıma katsayısını karıştırmak.</strong> VSWR 1,5 için <span class="inline-math">$|\Gamma|=0{,}5$</span> değil, <span class="inline-math">$(1{,}5-1)/(1{,}5+1)=0{,}2$</span>’dir; yansıyan güç %4’tür. Bir diğer yaygın hata, <span class="inline-math">$\lambda/2$</span> hattın empedansı “ters çevirdiğini” sanmaktır; oysa <span class="inline-math">$\lambda/2$</span> yükü aynen tekrarlar. Kayıplı hatta yansıma katsayısının hat boyunca sönümlendiğini unutmayın: ölçülen VSWR girişte daha küçük görünebilir, bu yükün uyumlu olduğu anlamına gelmez.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> VSWR ölçerken test kablosunu sabit tutun ve ölçüm öncesi açık, kısa ve 50 Ω yükle kalibrasyon yapın. Antenin yanına konan el veya yakındaki metal nesneler VSWR’yi birkaç ondalık değiştirebilir. Uzun kablo kullanıyorsanız kaybı ayrıca ölçün; 20 dB kayıplı bir kablo 2:1 VSWR’yi girişte 1,2:1 gibi gösterebilir.
</div>
`;
