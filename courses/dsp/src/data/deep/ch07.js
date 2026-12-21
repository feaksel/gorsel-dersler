export default String.raw`
<h3>Frekans yanıtını okumak</h3>
<p>Bir LTI filtrenin frekans yanıtı $H(e^{j\omega})=\sum_n h[n]e^{-j\omega n}=|H(e^{j\omega})|e^{j\phi(\omega)}$’dir. Burada $\omega=2\pi f/f_s$ normalize açısal frekanstır; $0$ DC, $\pi$ Nyquist’tir. Alçak geçiren bir filtrenin şartnamesi dört sayıyla özetlenir: geçiş bandı kenarı $f_p$ ve dalgalanması $\delta_p$, durdurma bandı kenarı $f_s^{\text{stop}}$ ve zayıflaması $A_s$. Aradaki bölge geçiş bandıdır ve genişliği $\Delta f=f_s^{\text{stop}}-f_p$’dir.</p>

<div class="fcard">
  <span class="flabel">KAZANÇ & FAZ</span>
  <div class="fmath">$$|H|_{\text{dB}}=20\log_{10}|H(e^{j\omega})|,\qquad \phi(\omega)=\arg H(e^{j\omega}),\qquad \tau_g(\omega)=-\frac{d\phi(\omega)}{d\omega}\ \text{(örnek)}$$</div>
  <p>Grup gecikmesi saniye cinsinden $\tau_g/f_s$’dir. $N$ katsayılı simetrik FIR için $\tau_g=(N-1)/2$ örnek sabittir. IIR’larda $\tau_g(\omega)$ frekansa göre değişir; özellikle kesim kenarına yakın hızlı değişim darbeleri bozar. Faz gecikmesi $\tau_p=-\phi/\omega$ taşıyıcının gecikmesidir ve grup gecikmesiyle karıştırılmamalıdır.</p>
</div>

<h3>Kutup-sıfır grafiği ve Bode eğrisi</h3>
<p>Kutup-sıfır düzleminde birim çember üzerinde yürürken her kutup kazancı yükseltir, her sıfır düşürür. Logaritmik frekans ekseninde (Bode) her kutup yüksek frekansta −20 dB/dekad eğim, her sıfır +20 dB/dekad eğim getirir. Birinci derece alçak geçiren $H(z)=(1-a)/(1-az^{-1})$ için DC kazanç 1, −3 dB açısı $\cos\omega_c=\frac{-1+4a-a^2}{2a}$ olur. $a=0{,}9$ ve $f_s=8\ \text{kHz}$ için $\omega_c\approx0{,}1054\ \text{rad}$ → $f_c=\omega_cf_s/(2\pi)\approx134\ \text{Hz}$. $a\to1$ oldukça kesim frekansı düşer ve darbe yanıtı uzar. Bode grafiğinde faz eğrisi de çizilir; kararlı bir minimum fazlı sistemde kazanç ve faz Hilbert dönüşümüyle birbirine bağlıdır.</p>

<div class="fcard">
  <span class="flabel">BİRİNCİ DERECE ALÇAK GEÇİREN</span>
  <div class="fmath">$$H(z)=\frac{1-a}{1-az^{-1}},\qquad |H(e^{j\omega})|=\frac{1-a}{\sqrt{1+a^2-2a\cos\omega}},\qquad \cos\omega_c=\frac{-1+4a-a^2}{2a}$$</div>
  <p>$a=0{,}5$ için $\omega_c=\arccos(( -1+2-0{,}25)/1)=\arccos(0{,}75)\approx0{,}723\ \text{rad}$; 8 kHz’de $f_c\approx920\ \text{Hz}$. $a=0{,}9$ için $f_c\approx134\ \text{Hz}$. Zaman sabiti yaklaşık $\tau\approx1/((1-a)2\pi)\cdot T_s$ değil; darbe yanıtı $h[n]=(1-a)a^nu[n]$ olup sönüm oranı $a$ ile belirlenir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Doğrusal fazlı FIR’da gecikme</h4>
  <ol>
    <li>$N=33$, $f_s=8\ \text{kHz}$ simetrik FIR: $\tau_g=16$ örnek.</li>
    <li>Saniye: $16/8000=2\ \text{ms}$. Faz: $\phi(\omega)=-\omega\cdot16$ rad (süreksizlikler dışında).</li>
    <li>Aynı filtre 48 kHz’de çalıştırılırsa gecikme $16/48000=0{,}333\ \text{ms}$ olur; katsayılar aynı kalsa bile frekans yanıtı 6 kat yukarı kayar ($f_c$ 6 katına çıkar).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Birinci derece alçak geçiren tasarımı</h4>
  <ol>
    <li>Hedef: $f_s=8\ \text{kHz}$, $f_c=134\ \text{Hz}$ civarı. $\omega_c=2\pi\cdot134/8000=0{,}1052\ \text{rad}$, $\cos\omega_c=0{,}99447$.</li>
    <li>Formülden $a$ çözümü: $a^2-(4-2\cos\omega_c)a+1=0$ → $a=0{,}9$ kökü seçilir (diğer kök 1,11 kararsız).</li>
    <li>Sistem $y[n]=0{,}1x[n]+0{,}9y[n-1]$; DC kazancı 1, Nyquist kazancı $0{,}1/1{,}9=0{,}0526$ (−25,6 dB).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Grup gecikmesinin darbe üzerindeki etkisi</h4>
  <ol>
    <li>Simetrik FIR (N=33, 2 ms sabit gecikme) bir dikdörtgen darbeyi bozmadan 2 ms kaydırır.</li>
    <li>IIR alçak geçiren aynı kesim frekansında kenarları yayar ve grup gecikmesi kesim kenarında birkaç örnek tepki yapar; 1 kHz ve 0,95 kHz bileşenleri farklı gecikmeyle çıkar, darbe genişler.</li>
    <li>Bu distorsiyon bir all-pass faz ekolayzırla (kutupları birim çember içinde, sıfırları eşlenik tersi) azaltılabilir; ancak tam doğrusal faz için FIR tercih edilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Faz gecikmesi ile grup gecikmesini karıştırmak, iletişim ve radar tasarımında ciddi hatalara yol açar. İkinci hata, dB hesabında güç ve genlik için aynı 10·log₁₀ çarpanını kullanmaktır; gerilim/genlik oranı için 20·log₁₀ gerekir. Üçüncü hata, aynı katsayı setini farklı $f_s$ değerlerinde “aynı filtre” sanmaktır: normalize frekans aynı kalır, fiziksel kesim frekansı $f_s$ ile ölçeklenir. Dördüncü hata, simetrik FIR’da fazı sıfır sanmaktır; aslında faz doğrusaldır ve sabit gecikme vardır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir sayısal filtreyi donanımda doğrularken hem genlik hem faz yanıtını ölçmek için şebeke analizörü veya vektör sinyal üreticiyle logaritmik sinüs taraması (chirp) kullanılır. Ölçülen grup gecikmesinde görülen dikenler genellikle katsayı yuvarlamasından veya sabit noktalı aritmetikte akümülatör taşmasından kaynaklanır. Üretim testinde ayrıca geçiş bandı kenarında 0,5 dB’lik bir kayma bile haberleşme standardı uyumluluğunu bozabileceğinden toleranslar şartnameye göre sıkı tutulur.
</div>

<p><strong>Kaynaklar:</strong> Oppenheim &amp; Schafer (2010), Bölüm 5–7; Bode, H. W. (1945), <em>Network Analysis and Feedback Amplifier Design</em>; Proakis &amp; Manolakis (2007), Bölüm 6; IEEE Std 1057; ITU-T G.711 ve ilgili ses ölçüm önerileri.</p>
`;
