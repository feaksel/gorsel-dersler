export default String.raw`
<h3>Sinyal nedir, neden matematik?</h3>
<p>Bir sinyal, bir fiziksel büyüklüğün başka bir değişkene göre haritasıdır: $x(t)$ ses basıncı, sensör gerilimi ya da bir hisse senedinin fiyatı olabilir. Mühendislikte bu haritayı üç soruyla sınıflandırırız: <em>zaman sürekli mi ayrık mı, genlik sürekli mi kesikli mi, davranış deterministik mi rastgele mi?</em> Bu derste önce sürekli–ayrık zaman ayrımına, sonra genlikteki kuantizasyona odaklanıyoruz.</p>

<div class="fcard">
  <span class="flabel">TEMEL SİNÜZOİD</span>
  <div class="fmath">$$x(t)=A\cos(2\pi f t+\phi)=A\cos(\Omega t+\phi),\qquad \Omega=2\pi f$$</div>
  <p>$A$ genlik (birimi fiziksel büyüklüğün birimi), $f$ frekans (Hz), $\phi$ başlangıç fazı (radyan). Periyot $T=1/f$. Karmaşık gösterimde $A e^{j\phi}$ dönen bir fazördür; türev almak $j\Omega$ ile çarpmaya dönüşür.</p>
</div>

<h3>Spektrum fikri: her sinyal sinüzoidlerin toplamı</h3>
<p>Fourier’nin 1807’de ortaya koyduğu ve 1822’de <em>Théorie analytique de la chaleur</em> kitabında yayımladığı fikir, yeterince düzenli her sinyalin farklı frekanslardaki sinüzoidlerin ağırlıklı toplamı olarak yazılabileceğidir. Bir kare dalga yalnızca tek harmoniklerden oluşur ve $n$. harmoniğin genliği $1/n$ ile azalır. Dolayısıyla zaman alanındaki karmaşık dalga biçimi, frekans alanında birkaç çizgiye dönüşür. DFT, FFT ve z-dönüşümü bu fikrin ayrık dünyadaki araçlarıdır.</p>

<div class="callout">
  <strong>Neden DSP?</strong> Analog bir devre sıcaklıkla kayar, yaşlanır ve her kopyada farklı toleransla üretilir. Sayısal filtre ise aynı katsayılarla her çalıştırmada bit düzeyinde aynı sonucu verir. Üstelik katsayıları yazılımla değiştirebilir, aynı donanımda farklı standartları çalıştırabilir, adaptif algoritmalarla ortama uyum sağlayabilirsiniz. Bunun bedeli ADC/DAC maliyeti, saat ve güç tüketimi, sonlu bit genişliği ve gecikmedir.
</div>

<h3>Sayısal zincir: ADC → DSP → DAC</h3>
<p>Tipik bir zincir şu sırayı izler: <strong>sensör → analog koşullandırma (yükselteç, filtre) → anti-alias LPF → örnekle-tut → ADC → DSP → DAC → yeniden kurma LPF → sürücü/aktüatör</strong>. Burada iki farklı süreksizleştirme vardır: zaman ekseninde örnekleme ($t=nT_s$) ve genlik ekseninde kuantizasyon ($2^B$ seviye). İkisi ayrı bozulma türleri üretir: birincisi yanlış yapılırsa <em>aliasing</em>, ikincisi yetersizse <em>kuantizasyon gürültüsü</em>.</p>

<div class="fcard">
  <span class="flabel">TAM ÖLÇEKLİ KUANTİZASYON</span>
  <div class="fmath">$$\Delta=\frac{V_{FS}}{2^B},\qquad \mathrm{SQNR_{dB}}\approx 6{,}02\,B+1{,}76$$</div>
  <p>$B$ bit için $2^B$ seviye; hata $|\!e\!|\le\Delta/2$, ortalama hata gücü $\Delta^2/12$. 8 bit → 49,9 dB; 12 bit → 74,0 dB; 16 bit → 98,1 dB; 24 bit → 146,3 dB. Bu bağıntı tam ölçekli sinüzoid ve düzgün dağılımlı hata varsayımıyla geçerlidir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Örnekleme hızı ve veri oranı</h4>
  <ol>
    <li>Telefon bandı $f_{\max}=3{,}4\ \text{kHz}$ olsun. Nyquist koşulu $f_s>6{,}8\ \text{kHz}$; standart $f_s=8\ \text{kHz}$ seçilir ve 600 Hz geçiş payı kalır.</li>
    <li>16 bit lineer PCM’de bir kanalın bit hızı $R_b=8000\times16=128\ \text{kbit/s}$ olur (8 bit A-law ile 64 kbit/s).</li>
    <li>10 dakikalık stereo 48 kHz / 16 bit kayıt: $48000\times16\times2\times600=921{,}6\ \text{Mbit}\approx115{,}2\ \text{MB}$ depolama ister.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — dB ve genlik</h4>
  <ol>
    <li>Bir sinyalin genliği 2 katına çıkarsa $20\log_{10}2\approx+6{,}02\ \text{dB}$; gücü 2 katına çıkarsa $10\log_{10}2\approx+3{,}01\ \text{dB}$ kazanır.</li>
    <li>1 V tepe genliği 0 dBV, 1 mW güç 0 dBm referansıdır; 50 Ω’da 1 mW = 223,6 mV rms.</li>
    <li>–40 dB’lik bir zayıflama genliği $10^{-40/20}=0{,}01$ katına, yani %1’ine indirir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — ADC gürültü bütçesi</h4>
  <ol>
    <li>16 bit ADC tam ölçek 2 Vpp olsun: $\Delta = 2/65536 \approx 30{,}5\ \mu\text{V}$.</li>
    <li>Teorik SQNR $6{,}02\times16+1{,}76=98{,}1\ \text{dB}$; pratik çeviricilerde THD ve saat jitteri nedeniyle 90–95 dB ölçülür.</li>
    <li>Ön yükseltecin gürültüsü 20 $\mu$V rms ise toplam gürültüde ADC’den büyük olabilir; sistem bütçesi en gürültülü halkaya göre değil tüm halkaların kareler toplamına göre yapılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “DSP’de gecikme yoktur” ya da “sayısal filtre analogun birebir kopyasıdır” demek yanıltıcıdır. Her zincirde ADC, algoritma ve tampon gecikmesi vardır; ayrıca sonlu bit genişliği kuantizasyon ve taşma etkileri doğurur. Bir diğer yaygın hata, örnekleme hızını yalnızca sinyalin görünen frekansına göre seçip girişteki yüksek frekanslı gürültüyü hesaba katmamaktır; anti-alias filtresi bu yüzden şarttır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir veri toplama kartı seçerken yalnızca “kaç MHz örnekleme” etiketine bakmayın: etkin bit sayısı (ENOB), giriş gürültüsü, anti-alias filtre bant genişliği ve referans gerilimi kalitesi gerçek performansı belirler. Ses hattında 24 bit etiketli bir çeviricinin 102 dB A-ağırlıklı SNR vermesi tipikken, taşınabilir osiloskoplarda 8 bit çevirici yüksek örnekleme hızıyla öne çıkar. Tasarım hedefiniz ses ise dinamik aralık, hız ise bant genişliği önceliklidir.
</div>

<p><strong>Kaynaklar:</strong> Fourier, J. (1822), <em>Théorie analytique de la chaleur</em>; Oppenheim &amp; Schafer, <em>Discrete-Time Signal Processing</em> (3. baskı, 2010), Bölüm 1–4; IEEE Std 1241 (ADC testleri); ITU-T G.711 (A-law/μ-law PCM ses).</p>
`;
