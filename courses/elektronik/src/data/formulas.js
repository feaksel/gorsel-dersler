export const formulasHtml = String.raw`
<p>Bu föy, ders boyunca kullanılan temel bağıntıları tek sayfada toplar. Her kartta formül ve tipik bir sayısal örnek yer alır; ayrıntılı çözümler bölümlerin Derinleşme notlarındadır.</p>

<h3>Temeller ve DC ağlar</h3>
<div class="formula-grid">
  <div class="formula-card"><strong>Ohm yasası ve güç</strong><div class="fmath">$$V=I R,\qquad P=V I=I^2R=\frac{V^2}{R},\qquad W=\int P\,dt$$</div><p>12 V / 4 Ω → 3 A, 36 W. Enerji: 1 Wh = 3600 J.</p></div>
  <div class="formula-card"><strong>Kirchhoff yasaları</strong><div class="fmath">$$\sum I_{giren}=\sum I_{cikan},\qquad \sum_{cevrim} V=0$$</div><p>Düğümde 5 A giren = 2 A + 3 A çıkan. Çevrimde 12 − 4,8 − 7,2 = 0.</p></div>
  <div class="formula-card"><strong>Seri – paralel – bölücü</strong><div class="fmath">$$R_s=R_1+R_2,\quad \frac1{R_p}=\frac1{R_1}+\frac1{R_2},\quad V_o=V_{in}\frac{R_2}{R_1+R_2}$$</div><p>6 Ω ∥ 3 Ω = 2 Ω; 12 V · 5k/(10k+5k) = 4 V (yüksüz), 15k yükle 3,27 V.</p></div>
  <div class="formula-card"><strong>Thevenin – Norton – maksimum güç</strong><div class="fmath">$$V_{Th}=V_{oc},\quad R_{Th}=\frac{V_{oc}}{I_{sc}},\quad I_L=\frac{V_{Th}}{R_{Th}+R_L},\quad P_{max}=\frac{V_{Th}^2}{4R_{Th}}$$</div><p>Vth = 4 V, Rth = 2 Ω → RL = 2 Ω iken Pmax = 2 W.</p></div>
</div>

<h3>Geçici hal ve frekans</h3>
<div class="formula-grid">
  <div class="formula-card"><strong>Kondansatör ve RC</strong><div class="fmath">$$Q=CV,\quad E=\frac12CV^2,\quad \tau=RC,\quad V_C(t)=V_S(1-e^{-t/\tau})$$</div><p>10 kΩ × 100 µF = 1,00 s; 1τ → %63,2 (7,58 V), 5τ → %99,3 (5,00 s).</p></div>
  <div class="formula-card"><strong>İndüktör ve RL</strong><div class="fmath">$$v=L\frac{di}{dt},\quad E=\frac12LI^2,\quad \tau=\frac{L}{R},\quad i(t)=I_{son}(1-e^{-t/\tau})$$</div><p>100 mH / 10 Ω = 10 ms; 10 mH ve 2 A → 20 mJ.</p></div>
  <div class="formula-card"><strong>Reaktans – empedans</strong><div class="fmath">$$X_C=\frac1{2\pi fC},\quad X_L=2\pi fL,\quad f_c=\frac1{2\pi RC}$$</div><p>100 µF @ 50 Hz → 31,83 Ω; 10 mH @ 1 kHz → 62,83 Ω; 1 kΩ + 100 nF → fc = 1,59 kHz.</p></div>
</div>

<h3>Yarı iletkenler</h3>
<div class="formula-grid">
  <div class="formula-card"><strong>Diyot (Shockley)</strong><div class="fmath">$$I_D=I_S\left(e^{V_D/(nV_T)}-1\right),\qquad V_T=\frac{kT}{q}\approx25{,}85\ \text{mV}$$</div><p>Oda sıcaklığında ileri düşüş 0,6–0,7 V; LED kırmızı ~1,8–2,0 V, mavi ~2,8–3,2 V.</p></div>
  <div class="formula-card"><strong>Doğrultma ve filtre</strong><div class="fmath">$$V_p=\sqrt2 V_{rms},\quad V_{dc}\approx\frac{V_p-n_dV_D}{1+\frac1{2R_Lf_rC}},\quad V_r\approx\frac{V_{dc}}{R_Lf_rC}$$</div><p>12 Vrms köprü: 15,57 V tepe, 1000 µF/1 kΩ → Vdc 15,49 V, Vr 0,155 V.</p></div>
  <div class="formula-card"><strong>BJT</strong><div class="fmath">$$I_E=I_C+I_B,\quad \beta=\frac{I_C}{I_B},\quad g_m=\frac{I_C}{V_T},\quad r_\pi=\frac{\beta}{g_m},\quad A_v\approx-\frac{R_C}{r_e'}$$</div><p>Ic = 1 mA → gm = 38,7 mS, β = 100 → rπ = 2,59 kΩ; Vbe −2 mV/°C.</p></div>
  <div class="formula-card"><strong>MOSFET</strong><div class="fmath">$$I_D=\frac12 k(V_{GS}-V_{TH})^2,\quad g_m=kV_{ov},\quad R_{DS(on)},\quad P_{dyn}=\alpha CV^2f$$</div><p>k = 2 mA/V², Vov = 1 V → Id = 1 mA, gm = 2 mS; 10 pF, 3,3 V, 100 MHz, α = 0,2 → 2,18 mW.</p></div>
</div>

<h3>Yükselteçler, geri besleme, op-amp</h3>
<div class="formula-grid">
  <div class="formula-card"><strong>Kazanç ve desibel</strong><div class="fmath">$$A_{dB}=20\log_{10}|A_v|,\quad GBW=|A_v|f_H,\quad f_L=\frac1{2\pi R_{in}C}$$</div><p>100× = 40 dB; GBW 100 MHz, Av 100 → BW 1 MHz; 1 µF + 10 kΩ → 15,9 Hz.</p></div>
  <div class="formula-card"><strong>Geri besleme</strong><div class="fmath">$$A_f=\frac{A}{1+A\beta},\quad f_{cl}=f_{ol}(1+A\beta),\quad |A\beta|=1,\ \angle A\beta=0^\circ\ \text{(osilasyon)}$$</div><p>A = 100.000, β = 0,01 → Af = 99,90 (hedef 100); döngü kazancı 1001.</p></div>
  <div class="formula-card"><strong>Op-amp devreleri</strong><div class="fmath">$$A_{inv}=-\frac{R_f}{R_{in}},\quad A_{noninv}=1+\frac{R_f}{R_g},\quad V_{out}=-R_f\sum\frac{V_i}{R_i}$$</div><p>22k/2,2k → −10; 1 + 18k/2k → +10; 2 V/10k + 1 V/20k ile Rf 10k → −2,50 V.</p></div>
  <div class="formula-card"><strong>İntegral, türev, Schmitt</strong><div class="fmath">$$V_{out}=-\frac1{RC}\int V_{in}dt,\quad V_{out}=-RC\frac{dV_{in}}{dt},\quad V_{TH}=\pm V_{sat}\frac{R_1}{R_1+R_2}$$</div><p>RC = 100 µs → eğim 10 V/ms; Vs = ±10 V, 1k/9k → eşik ±1 V, histerezis 2 V.</p></div>
</div>

<h3>Filtreler, gürültü, güç ve ölçüm</h3>
<div class="formula-grid">
  <div class="formula-card"><strong>Rezonans ve Sallen-Key</strong><div class="fmath">$$f_0=\frac1{2\pi\sqrt{LC}},\quad Q=\frac1R\sqrt{\frac LC},\quad Q=\frac1{3-K},\quad K=1+\frac{R_f}{R_g}$$</div><p>10 µH/100 nF → 159 kHz; R = 1 Ω → Q = 10; Butterworth K = 1,586, Chebyshev 0,5 dB K = 1,842.</p></div>
  <div class="formula-card"><strong>Gürültü ve bozulma</strong><div class="fmath">$$v_n=\sqrt{4kTRB},\quad SNR=20\log_{10}\frac{V_s}{V_n},\quad THD=\frac{\sqrt{\sum V_n^2}}{V_1},\quad ENOB=\frac{SINAD-1{,}76}{6{,}02}$$</div><p>1 kΩ, 20 kHz → 0,576 µV; %3 + %1 → %3,16; SINAD 60 dB → 9,67 bit.</p></div>
  <div class="formula-card"><strong>Güç kaynağı</strong><div class="fmath">$$P_D=(V_{in}-V_{out})I,\quad T_j=T_a+P_D\theta_{JA},\quad D=\frac{V_{out}}{V_{in}},\quad \Delta I_L=\frac{(V_{in}-V_{out})D}{Lf_{sw}}$$</div><p>9 V → 5 V @ 0,5 A: 2 W, %55,6; buck 12→5 V, 22 µH, 500 kHz: D = 0,417, ΔIL = 0,265 A.</p></div>
  <div class="formula-card"><strong>Ölçüm ve PCB</strong><div class="fmath">$$t_r\approx\frac{0{,}35}{BW},\quad X_L=2\pi fL_{iz},\quad V_{hum}=I_{loop}R_{gnd}$$</div><p>100 MHz → 3,5 ns; 10× prob 10 MΩ ∥ ~12 pF; 1 A · 0,1 Ω toprak yolu → 100 mV hum.</p></div>
</div>

<div class="callout field"><strong>Sahada not.</strong> Formülleri kullanırken birimleri daima temel SI birimlerine çevirin (kΩ → 10³ Ω, µF → 10⁻⁶ F, mA → 10⁻³ A). Yaklaşık formüller (dalgalanma, kare yasası, tek kutuplu bant genişliği) varsayımları sağlandığında geçerlidir; sonucu benzetim veya ölçümle doğrulamak mühendisliğin parçasıdır.</div>

<div class="callout warn"><strong>Güvenlik.</strong> Bu föy teorik eğitim içindir. 230 V şebeke ve yüksek gerilimli kondansatörler ölümcüldür; enerji altında devreye dokunmayın, uygun izolasyon ve ölçüm kademeleri kullanın.</div>
`;
