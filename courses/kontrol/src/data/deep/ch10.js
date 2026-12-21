export default String.raw`
<h3>Ayrık zaman: sürekli dünyayı sayıyla yönetmek</h3>
<p>Sayısal denetleyici ölçer, hesaplar ve yazar; bunu <span class="inline-math">$T$</span> saniyede bir yapar. Ayrık zamanlı bir sistemin dinamiği <span class="inline-math">$x[k+1]=A_dx[k]+B_du[k]$</span>’dir. Sürekli ve ayrık modeller arasındaki köprü <span class="inline-math">$z=e^{sT}$</span>’dir:</p>
<div class="fcard">
  <span class="flabel">z-düzlemi kararlılığı ve eşleme</span>
  <div class="fmath">$$s=\sigma+j\omega\;\Rightarrow\;z=e^{\sigma T}e^{j\omega T}\;\Rightarrow\;|z|=e^{\sigma T},\quad \angle z=\omega T$$</div>
  <p>Sol yarı düzlem (<span class="inline-math">$\sigma<0$</span>) birim çemberin içine (<span class="inline-math">$|z|<1$</span>), sanal eksen (<span class="inline-math">$\sigma=0$</span>) birim çemberin kendisine eşlenir. Ayrık sistem kararlıdır ⇔ bütün kutupları <span class="inline-math">$|z|<1$</span>’dir. <span class="inline-math">$s=\pm j\omega_s/2$</span> (<span class="inline-math">$\omega_s=2\pi/T$</span>) noktaları <span class="inline-math">$z=-1$</span>’e düşer: Nyquist sınırı.</p>
</div>
<div class="fcard">
  <span class="flabel">Sıfır mertebe tutucu ile tam ayrıklaştırma</span>
  <div class="fmath">$$A_d=e^{AT},\qquad B_d=\left(\int_0^Te^{A\tau}d\tau\right)B,\qquad G_d(z)=(1-z^{-1})\,\mathcal{Z}\!\left\{\mathcal{L}^{-1}\!\left[\frac{G(s)}{s}\right]\right\}$$</div>
  <p>Çift integratör için <span class="inline-math">$A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$</span> → <span class="inline-math">$A_d=\begin{bmatrix}1&T\\0&1\end{bmatrix}$</span>, <span class="inline-math">$B_d=\begin{bmatrix}T^2/2\\T\end{bmatrix}$</span>. ZOH girişi örnekler arasında sabit tutar; bu yüzden ortalama <span class="inline-math">$T/2$</span> saniyelik bir gecikme ekler. Ayrıca frekans ekseninde <span class="inline-math">$\omega$</span> ve <span class="inline-math">$\omega+2\pi/T$</span> aynı <span class="inline-math">$z$</span> noktasına eşlenir; örneklemeden önce analog anti-aliasing filtresi şarttır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Kutupları z-düzlemine taşımak</h4>
  <ol>
    <li>Sürekli kutuplar <span class="inline-math">$s=-2\pm j3$</span>, <span class="inline-math">$T=0{,}1\ \mathrm{s}$</span>.</li>
    <li><span class="inline-math">$|z|=e^{\sigma T}=e^{-0{,}2}=0{,}8187$</span>; açı <span class="inline-math">$\pm\omega T=\pm0{,}3\ \mathrm{rad}$</span>.</li>
    <li><span class="inline-math">$z=0{,}8187(\cos0{,}3\pm j\sin0{,}3)$</span> <span class="inline-math">$=0{,}8187(0{,}9553\pm j0{,}2955)$</span> <span class="inline-math">$=0{,}7821\pm j0{,}2419$</span>.</li>
    <li><span class="inline-math">$|z|=0{,}8187<1$</span> → kararlı. Aynı sönüm oranı <span class="inline-math">$\zeta=\cos(\angle z)$</span>? Dikkat: sürekli <span class="inline-math">$\zeta$</span> ve ayrık kutup açısı doğrudan aynı değildir; <span class="inline-math">$s=\frac1T\ln z=-2\pm j3$</span> geri dönüşümüyle <span class="inline-math">$\zeta=2/\sqrt{13}=0{,}555$</span> bulunur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Ayrık PI (konum formu) tasarımı</h4>
  <ol>
    <li>Sürekli PI: <span class="inline-math">$C(s)=K_p(1+\frac{1}{T_is})$</span>, <span class="inline-math">$K_p=2$</span>, <span class="inline-math">$T_i=0{,}5\ \mathrm{s}$</span>. <span class="inline-math">$T=0{,}1\ \mathrm{s}$</span> ile ileri fark/Euler integral: <span class="inline-math">$I[k]=I[k-1]+K_p\frac{T}{T_i}e[k]$</span>.</li>
    <li>Katsayılar: <span class="inline-math">$K_p=2$</span>, <span class="inline-math">$K_i=K_p/T_i=4\ \mathrm{s^{-1}}$</span>, <span class="inline-math">$K_iT=0{,}4$</span>.</li>
    <li>Hız formu: <span class="inline-math">$\Delta u[k]=K_p(e[k]-e[k-1])+K_iT\,e[k]=2(e[k]-e[k-1])+0{,}4\,e[k]$</span>; <span class="inline-math">$u[k]=u[k-1]+\Delta u[k]$</span>.</li>
    <li>Eğer türev de eklenseydi <span class="inline-math">$K_d/T$</span> çarpanı gelirdi: <span class="inline-math">$K_d=0{,}1$</span> ve <span class="inline-math">$T=0{,}01$</span> için <span class="inline-math">$K_d/T=10$</span>; aynı türev kazancı örnekleme periyodu 10 kat küçülünce 10 kat büyük fark katsayısına dönüşür. Bu yüzden türev filtrelenmeli ve <span class="inline-math">$T\le T_d/5$</span> gözetilmelidir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Tustin dönüşümü ve frekans çarpıtması</h4>
  <ol>
    <li>Tustin: <span class="inline-math">$s\approx\frac{2}{T}\frac{z-1}{z+1}$</span>. İntegratör <span class="inline-math">$C(s)=1/s$</span> için <span class="inline-math">$C(z)=\frac{T}{2}\frac{z+1}{z-1}$</span>; kutup <span class="inline-math">$z=1$</span>, sıfır <span class="inline-math">$z=-1$</span>.</li>
    <li>Birinci mertebe <span class="inline-math">$C(s)=1/(s+1)$</span>, <span class="inline-math">$T=0{,}1$</span>: <span class="inline-math">$C(z)=\frac{0{,}1(z+1)}{(2{,}1z-1{,}9)}=\frac{0{,}04762(z+1)}{z-0{,}9048}$</span>.</li>
    <li>Frekans çarpıtması: <span class="inline-math">$\omega_a=\frac{2}{T}\tan(\omega_dT/2)$</span>. <span class="inline-math">$\omega_d=10\ \mathrm{rad/s}$</span>, <span class="inline-math">$T=0{,}1$</span> → <span class="inline-math">$\omega_a=20\tan(0{,}5)=10{,}93\ \mathrm{rad/s}$</span>. Yani ayrık tasarımın 10 rad/s’si sürekli 10,93 rad/s’ye karşılık gelir; kritik frekanslarda ön-çarpıtma (prewarping) uygulanır.</li>
    <li>DC kazancı korunur: <span class="inline-math">$z=1\Rightarrow C(1)=\frac{T}{2}\cdot\frac{2}{0}=1$</span> (integratör için) ve <span class="inline-math">$C(1)=1$</span> (birinci mertebe için). Tustin, sol yarı düzlemi birim çembere eşlediği için kararlılığı korur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Örnekleme periyodu ve gecikme</h4>
  <ol>
    <li>Sürekli tasarım: <span class="inline-math">$\omega_{gc}=2{,}05\ \mathrm{rad/s}$</span>, <span class="inline-math">$\mathrm{PM}=48{,}0^\circ=0{,}838\ \mathrm{rad}$</span>.</li>
    <li>ZOH <span class="inline-math">$T=0{,}2\ \mathrm{s}$</span> ekleyince ek faz kaybı <span class="inline-math">$\omega_{gc}T/2=2{,}05\cdot0{,}1=0{,}205\ \mathrm{rad}=11{,}7^\circ$</span>; PM <span class="inline-math">$36{,}3^\circ$</span>’ye düşer.</li>
    <li><span class="inline-math">$T=0{,}5\ \mathrm{s}$</span> olsaydı ek kayıp <span class="inline-math">$2{,}05\cdot0{,}25=0{,}5125\ \mathrm{rad}=29{,}4^\circ$</span>, PM <span class="inline-math">$18{,}6^\circ$</span>; aşma ve salınım artardı.</li>
    <li>Kural: <span class="inline-math">$T\lesssim \frac{1}{10\text{–}30}\,\frac{1}{\omega_{BW}}$</span> ya da en hızlı zaman sabitinin 1/10–1/20’si. Buna bir de hesaplama (1 örnek) ve haberleşme gecikmesi eklenir; toplam gecikme faz marjı bütçesinden pay alır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Sürekli tasarlanmış PID katsayılarını hiç değiştirmeden ayrık denetleyiciye koymak ve “T küçük, sorun olmaz” demek. <span class="inline-math">$T$</span> yeterince küçük değilse faz marjı erir; türev terimi <span class="inline-math">$K_d/T$</span> ile niceleme gürültüsünü yükseltir. İkinci hata, Tustin dönüşümünde ön-çarpıtmayı unutmaktır: tasarlanan kesim frekansı hedeften kayar. Üçüncüsü, integral için geri fark yerine ileri fark kullanıp bir örnek fazladan gecikme eklemektir. Dördüncüsü: <span class="inline-math">$z$</span>-düzleminde kutup yerleştirirken kararlılık sınırının hâlâ <span class="inline-math">$|z|=1$</span> olduğunu unutup sürekli <span class="inline-math">$\zeta,\omega_n$</span> formüllerini doğrudan <span class="inline-math">$z$</span>’ye uygulamaktır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Gömülü denetleyicide (MCU/DSP) PID genelde sabit noktalı veya 32-bit kayan noktayla koşar; örnekleme jitter’ı (<span class="inline-math">$T$</span>’nin her döngüde biraz değişmesi) ve ADC nicelemesi hesaba katılmalıdır. PWM ile senkron örnekleme akım dalgalanmasını azaltır. Motor sürücülerinde akım döngüsü 10–20 kHz, hız döngüsü 1–2 kHz, konum döngüsü 100–500 Hz gibi kaskad hızlar yaygındır. Kritik bir ipucu: ayrık denetleyiciye geçmeden önce sürekli tasarımı <span class="inline-math">$T$</span> ve ZOH gecikmesi ekleyerek yeniden doğrulamak; marjlar yeterli değilse kazancı düşürmek ya da ileri faz eklemektir.
</div>
`;
