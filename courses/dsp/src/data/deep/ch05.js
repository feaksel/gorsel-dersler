export default String.raw`
<h3>FIR filtre: sonlu bellek, garantili kararlılık</h3>
<p>$N$ katsayılı bir FIR filtrenin çıkışı $y[n]=\sum_{k=0}^{N-1}h[k]x[n-k]$’tir. Geri besleme olmadığı için tüm kutuplar $z=0$’dadır ve sistem her katsayı değerinde kararlıdır. Katsayılar simetrikse ($h[n]=h[N-1-n]$) frekans yanıtı $H(e^{j\omega})=e^{-j\omega(N-1)/2}\tilde H(\omega)$ biçiminde yalnızca doğrusal bir faz çarpanı taşır; $\tilde H(\omega)$ gerçektir. Böylece grup gecikmesi tam olarak $(N-1)/2$ örnektir. Antisimetrik katsayılar ise (merkez sıfır) 90° faz kaydıran Hilbert dönüştürücü verir.</p>

<div class="fcard">
  <span class="flabel">İDEAL ALÇAK GEÇİREN & PENCERE</span>
  <div class="fmath">$$h_d[n]=\frac{\sin(\omega_c n)}{\pi n}\ (n\ne0),\qquad h_d[0]=\frac{\omega_c}{\pi}$$$$h[n]=h_d[n-M]\,w[n],\qquad M=\frac{N-1}{2}$$</div>
  <p>$\omega_c=2\pi f_c/f_s$ rad/örnek. Pratikte $h[n]$ toplamı 1’e normalize edilerek DC kazancı tam yapılır. Kırpma, kesim kenarında yaklaşık %9 Gibbs aşması yaratır; pencere bu aşmayı yan lob bastırmasıyla (ama ana lob genişleterek) azaltır. Geçiş genişliği yaklaşık $\Delta f\approx c\,f_s/N$: dikdörtgen $c=2$, Hann/Hamming $c=4$, Blackman $c=6$.</p>
</div>

<h3>Pencere yöntemi ve Kaiser formülü</h3>
<p>Şartnameyi geçiş bandı kenarı $f_p$, durdurma bandı kenarı $f_s^{\text{stop}}$, geçiş genişliği $\Delta f=f_s^{\text{stop}}-f_p$ ve durdurma zayıflaması $A$ (dB) ile yazarız. Kaiser yaklaşımıyla katsayı sayısı $N\approx\frac{A-8}{2{,}285\,\Delta\omega}+1$ (burada $\Delta\omega=2\pi\Delta f/f_s$) ve pencere parametresi $\beta$: $A>50$ için $\beta=0{,}1102(A-8{,}7)$, $A\le21$ için $\beta=0$ vb. Parks–McClellan (Remez) eş dalgalı tasarım aynı şartnameyi genellikle daha da az katsayıyla karşılar.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — 33 katsayılı Hamming alçak geçiren</h4>
  <ol>
    <li>$f_s=8\ \text{kHz}$, $f_c=1\ \text{kHz}$ → $f_c/f_s=0{,}125$, $\omega_c=0{,}25\pi$. $N=33$ için $M=16$.</li>
    <li>Merkez katsayı $h_d[0]=0{,}25$; diğerleri $h_d[k]=\sin(0{,}25\pi k)/(\pi k)$. Hamming: $w[n]=0{,}54-0{,}46\cos(2\pi n/32)$.</li>
    <li>$h[n]=h_d[n-16]w[n]$, sonra tüm katsayılar $\sum h[n]$’ye bölünür. Simetri sayesinde $h[16]=0{,}244$ ve $h[0]=h[32]\approx-0{,}001$ gibi değerler elde edilir.</li>
    <li>Geçiş genişliği yaklaşık $4f_s/N=4\cdot8000/33\approx970\ \text{Hz}$; durdurma zayıflaması ~43 dB. Grup gecikmesi $(33-1)/2=16$ örnek = 2 ms.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Katsayı sayısını şartnameden kestirmek</h4>
  <ol>
    <li>Şartname: $f_s=48\ \text{kHz}$, $f_p=2\ \text{kHz}$, $f_{\text{stop}}=4\ \text{kHz}$, durdurma zayıflaması $A=60\ \text{dB}$.</li>
    <li>$\Delta f=2\ \text{kHz}$, $\Delta\omega=2\pi\cdot2000/48000=0{,}2618$ rad.</li>
    <li>Kaiser: $N\approx(60-8)/(2{,}285\cdot0{,}2618)+1\approx52{,}3+1\approx54$; pencere $\beta=0{,}1102(60-8{,}7)\approx5{,}65$. Uygulamada tek sayı $N=55$ seçilir.</li>
    <li>Hesaplama maliyeti: 55 MAC/örnek; 48 kHz’de 2,64 M MAC/s. Hamming ile yaklaşık $N\approx4f_s/\Delta f=4\cdot48/2=96$ gerekirdi; Kaiser/Parks–McClellan belirgin kazanç sağlar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Gecikme ve çıkış hizası</h4>
  <ol>
    <li>$N=33$, $f_s=8\ \text{kHz}$ doğrusal fazlı FIR girişteki 800 Hz tonu geçirir, 5 kHz’i bastırır.</li>
    <li>Çıkış dalgası girişin 2 ms gecikmiş kopyasıdır: $y(t)\approx x(t-2\ \text{ms})$ (geçiş bandında küçük dalgalanma dışında).</li>
    <li>Örnek indeksiyle: $y[n]\approx x[n-16]$. Bir darbe algılama sisteminde bu sabit gecikme bilinerek eşik anı 16 örnek kaydırılmalıdır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Filtre katsayılarını $\sum h[n]=1$ normalizasyonunu yapmadan kullanmak DC kazancını bozar; geçiş bandında birkaç dB sapma görülür. İkinci hata, $h_d[n]$’yi $n=0$ merkezli bırakıp kaydırma yapmadan nedensel filtre sanmaktır; sonuçta ya negatif indeksli (gerçeklenemez) ya da fazı bozuk bir filtre elde edilir. Üçüncü hata, geçiş genişliği formülündeki $f_s/N$’yi Hz cinsinden kullanırken ana lob genişliğini kutu cinsinden (2/4/6) karıştırmaktır. Dördüncü hata, keyfi karmaşık sinyallerde (IQ) simetrik FIR’ın yine doğrusal faz verdiğini varsaymaktır; karmaşık dürtü yanıtı için eşlenik simetri gerekir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Gömülü bir FPGA/DSP üzerinde 100’den fazla katsayılı FIR’ı tek örnek başına hesaplamak yerine, aynı filtreyi polifaz yapıyla çoklu hızda çalıştırmak veya FFT tabanlı blok konvolüsyon kullanmak gerekebilir. Ses ekolayzerlerinde 10–30 bantlık paralel filtre bankası yerine biquad kaskadı tercih edilirken, radar eşleşen filtrelerde 64–256 katsayılı doğrusal fazlı FIR’lar standarttır. Katsayıları sabit noktaya (Q1.15) yuvarladıktan sonra durdurma bandı zayıflamasının birkaç dB bozulabileceğini unutmayın; kritik tasarımlarda katsayı genişliğini artırın (Q1.23 gibi).
</div>

<p><strong>Kaynaklar:</strong> Kaiser, J. F. (1974), “Nonrecursive Digital Filter Design Using the I₀-sinh Window Function”, <em>Proc. IEEE ISCAS</em>; Parks, T. W. &amp; McClellan, J. H. (1972), “Chebyshev Approximation for Nonrecursive Digital Filters with Linear Phase”, <em>IEEE Trans. CT</em>; Oppenheim &amp; Schafer (2010), Bölüm 7; TI, <em>FIR Filter Design</em> uygulama notları.</p>
`;
