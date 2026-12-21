// DSP Formül Föyü — hızlı başvuru (KaTeX ile işlenir)
export const formulaSheet = String.raw`
<p><strong>DSP Formül Föyü</strong>, sınavda, laboratuvarda ve tasarım masasında en sık gereken bağıntıları tek sayfada toplar. Her kartta sembollerin birimleri ve kısa bir kullanım notu vardır. Ayrıntılı çözümlü örnekler ilgili bölümün Derinleşme sekmesindedir.</p>

<div class="fcard">
  <span class="flabel">ÖRNEKLEME & NYQUIST</span>
  <div class="fmath">$$f_s=\frac{1}{T_s},\qquad f_s>2f_{\max},\qquad f_{\text{alias}}=\left|f-kf_s\right|_{\min},\qquad \Delta f=\frac{f_s}{N}=\frac{1}{T}$$</div>
  <p>$f_s$ Hz, $T_s$ saniye. Anti-alias filtresi örneklemeden önce $f_s/2$ üstünü bastırır. Kuantizasyon gürültüsü $B$ bit için $\mathrm{SQNR}\approx 6{,}02B+1{,}76\ \text{dB}$ (tam ölçekli sinüs).</p>
</div>

<div class="fcard">
  <span class="flabel">AYRIK ZAMAN & KONVOLÜSYON</span>
  <div class="fmath">$$y[n]=\sum_{k=-\infty}^{\infty}x[k]\,h[n-k]=(x*h)[n],\qquad Y(e^{j\omega})=X(e^{j\omega})H(e^{j\omega})$$</div>
  <p>Nedensellik: $h[n]=0$ ($n<0$). BIBO kararlılık: $\sum_n|h[n]|<\infty$. Kırmızı çizgi: konvolüsyon uzunluğu $N_x+N_h-1$. Frekansta konvolüsyon çarpmaya dönüşür (DTFT).</p>
</div>

<div class="fcard">
  <span class="flabel">Z-DÖNÜŞÜMÜ & TRANSFER FONKSİYONU</span>
  <div class="fmath">$$X(z)=\sum_{n=-\infty}^{\infty}x[n]z^{-n},\qquad H(z)=\frac{B(z)}{A(z)}=\frac{\sum_{k=0}^{M}b_kz^{-k}}{\sum_{k=0}^{N}a_kz^{-k}}$$$$H(e^{j\omega})=H(z)\big|_{z=e^{j\omega}}$$</div>
  <p>Nedensel kararlılık: tüm kutuplar $|p_i|<1$. Birim çember üzerindeki kazanç: $|H(e^{j\omega})|=\frac{\prod|e^{j\omega}-z_i|}{\prod|e^{j\omega}-p_i|}$. Biquad: $a_0=1$, $|a_2|<1$, $|a_1|<1+a_2$; $a_1=-2r\cos\theta$, $a_2=r^2$.</p>
</div>

<div class="fcard">
  <span class="flabel">DFT / FFT & PENCERELEME</span>
  <div class="fmath">$$X[k]=\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N},\qquad k=0,\dots,N-1,\qquad \mathcal{O}_{\text{FFT}}=N\log_2N$$</div>
  <p>Kutu genişliği $\Delta f=f_s/N$. Zero-padding DTFT’yi sık örnekler, çözünürlüğü artırmaz. Pencere ana lob genişlikleri (kutu): dikdörtgen 2, Hann 4, Hamming 4, Blackman 6; yan lob seviyeleri sırasıyla −13, −31,5, −43, −58 dB. Güç: $P=\frac{1}{N}\sum|x[n]|^2$ (Parseval).</p>
</div>

<div class="fcard">
  <span class="flabel">FIR TASARIMI</span>
  <div class="fmath">$$h_d[n]=\frac{\sin(\omega_c n)}{\pi n},\quad n\ne0;\qquad h[n]=h_d[n-M]\,w[n],\quad M=\frac{N-1}{2}$$</div>
  <p>$\omega_c=2\pi f_c/f_s$ rad/örnek. Doğrusal faz: $h[n]=h[N-1-n]$, grup gecikmesi $\tau_g=(N-1)/(2f_s)$ saniye. Pencere yöntemi geçiş genişliği yaklaşık $\Delta f\approx c\,f_s/N$ ($c=2$ dikdörtgen, 4 Hann/Hamming, 6 Blackman).</p>
</div>

<div class="fcard">
  <span class="flabel">IIR & BİLİNEAR DÖNÜŞÜM</span>
  <div class="fmath">$$s=\frac{2}{T}\frac{1-z^{-1}}{1+z^{-1}},\qquad \Omega=2f_s\tan\!\left(\frac{\omega}{2}\right),\qquad \Omega_c=2f_s\tan\!\left(\frac{\pi f_c}{f_s}\right)$$</div>
  <p>Butterworth analog prototip: $|H_a(j\Omega)|^2=\dfrac{1}{1+(\Omega/\Omega_c)^{2N}}$, kesimde −3 dB, eğim $20N$ dB/dekad. 2. derece alçak geçiren Butterworth (bilinear, $k=\sqrt2\,\omega_c$, $\omega_c=\tan(\pi f_c/f_s)$): $b_0=k^2/D,\ b_1=2k^2/D,\ b_2=k^2/D$; $a_1=2(k^2-1)/D,\ a_2=(1-k+k^2)/D$; $D=1+k+k^2$.</p>
</div>

<div class="fcard">
  <span class="flabel">FREKANS YANITI, BODE & GRUP GECİKMESİ</span>
  <div class="fmath">$$|H|_{\text{dB}}=20\log_{10}|H|,\qquad \phi(\omega)=\arg H(e^{j\omega}),\qquad \tau_g(\omega)=-\frac{d\phi}{d\omega}\ \text{(örnek)}$$</div>
  <p>Normalize frekans: $\omega=2\pi f/f_s$. Her kutup yüksek frekansta −20 dB/dekad, her sıfır +20 dB/dekad eğim katar. Doğrusal fazda $\tau_g$ sabittir; IIR’da frekansa göre değişir ve darbe biçimini bozar.</p>
</div>

<div class="fcard">
  <span class="flabel">ÇOKLU HIZ İŞLEME</span>
  <div class="fmath">$$x_d[n]=x[Mn],\qquad x_u[n]=\begin{cases}x[n/L],&n=Ln_0\\0,&\text{diğer}\end{cases},\qquad \text{LPF kesim: }\frac{\pi}{M}\ \text{veya}\ \frac{\pi}{L}$$</div>
  <p>Örnek atma spektrumu $2\pi$ içinde $M$ kat genişletir; sıfır ekleme spektrumu sıkıştırır ve görüntü üretir. İnterpolasyon filtresi kazancı $L$ olmalıdır. Rasyonel oran $L/M$: önce $L$ kat yukarı, sonra $M$ kat aşağı; birleşik filtrenin kesimi $\pi/\max(L,M)$.</p>
</div>

<div class="fcard">
  <span class="flabel">ADAPTİF FİLTRELER: LMS & NLMS</span>
  <div class="fmath">$$e[n]=d[n]-\mathbf w^T[n]\mathbf x[n],\qquad \mathbf w[n+1]=\mathbf w[n]+2\mu\,e[n]\mathbf x[n]$$</div>
  <p>LMS yakınsama: $0<\mu<1/\lambda_{\max}$ (kararlılık sınırı $2/\lambda_{\max}$); artık hata (misadjustment) küçük $\mu$ için $M\approx \tfrac{\mu}{2}\operatorname{tr}(R)$. NLMS: $\mathbf w[n+1]=\mathbf w[n]+\dfrac{\mu}{\varepsilon+\|\mathbf x\|^2}e[n]\mathbf x[n]$, $0<\mu<2$. Wiener en iyi çözüm: $\mathbf w^*=R^{-1}\mathbf p$.</p>
</div>

<div class="fcard">
  <span class="flabel">SPEKTRAL KESTİRİM</span>
  <div class="fmath">$$\hat P_{\text{per}}(\omega)=\frac{1}{N}\left|\sum_{n=0}^{N-1}x[n]e^{-j\omega n}\right|^2,\qquad \operatorname{Var}\{\hat P_{\text{Welch}}\}\approx\frac{1}{K}P^2(\omega)$$</div>
  <p>Periodogram tutarsızdır (varyans $N$ ile azalmaz). Welch $K$ segmentin güçlerini ortalar; segment uzunluğu $L$ çözünürlüğü $\Delta f=f_s/L$ belirler. AR($p$): $x[n]=-\sum_{k=1}^p a_kx[n-k]+e[n]$, $H(z)=1/A(z)$; Yule-Walker denklemleri otokorelasyondan $a_k$’yi çözer.</p>
</div>

<div class="fcard">
  <span class="flabel">IQ, DDC & EŞLEŞEN FİLTRE</span>
  <div class="fmath">$$x(t)=\Re\{z(t)e^{j\omega_ct}\},\quad z(t)=I(t)+jQ(t),\qquad y[n]=x[n]e^{-j\omega_c n},\qquad h_{\text{MF}}[n]=s[N-1-n]$$</div>
  <p>Gerçek karıştırma ±$\omega_c$ kopyaları üretir; karma karıştırma tek kopyayı taban banda taşır. DDC: NCO → karma çarpma → LPF → desimasyon. Eşleşen filtre örnekleme anında SNR’ı en büyükler (AWGN’de $2E/N_0$). RRC darbe şekillendirme + eşleşen filtre = yükseltilmiş kosinüs (ISI’siz göz açıklığı).</p>
</div>

<div class="fcard">
  <span class="flabel">DONANIM: SABİT NOKTA & GERÇEK ZAMAN</span>
  <div class="fmath">$$Q1.15:\ x\in[-1,1-2^{-15}],\quad \text{LSB}=2^{-15}\approx3{,}05\times10^{-5},\qquad \Delta t_{\text{blok}}=\frac{N_{\text{blok}}}{f_s}$$</div>
  <p>Çarpım bit genişliği iki katına çıkar (Q1.15 × Q1.15 → Q2.30), toplama koruma biti ister. Gerçek zamanlılık: en kötü durum işlem süresi $<1/f_s$ (örnek başına) veya $<N_{\text{blok}}/f_s$ (blok). 48 kHz’de 64 örnekli blok 1,333 ms gecikme ekler.</p>
</div>
`;
