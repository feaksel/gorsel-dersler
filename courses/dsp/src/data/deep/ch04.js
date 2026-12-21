export default String.raw`
<h3>DFT: sonlu kaydın spektrumu</h3>
<p>Ayrık Fourier dönüşümü $N$ örnekli bir diziyi $N$ frekans kutusuna ayırır: $X[k]=\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N}$. $k$. kutunun frekansı $f_k=kf_s/N$, kutu genişliği $\Delta f=f_s/N=1/T$’dir. Gerçek giriş için $X[N-k]=X^*[k]$ eşlenik simetrisi geçerlidir; bu yüzden tek taraflı spektrumda $k=0\dots N/2$ aralığı çizilir ve $k=0$ ile $k=N/2$ için çarpan 1, diğerleri için 2 kullanılır.</p>

<div class="fcard">
  <span class="flabel">DFT & FFT MALİYETİ</span>
  <div class="fmath">$$X[k]=\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N},\qquad \text{DFT: } O(N^2),\qquad \text{FFT: } O(N\log_2N)$$</div>
  <p>Radix-2 FFT’de $\log_2N$ aşama, her aşamada $N/2$ kelebek vardır. $N=1024$ için doğrudan DFT yaklaşık $10^6$ karmaşık çarpma, FFT ise $5120$ kelebek (yaklaşık $10240$ karmaşık çarpma) yapar. Kelebek bağıntısı: $X_{m+1}[p]=X_m[p]+W_N^qX_m[p+N/2]$, $X_{m+1}[p+N/2]=X_m[p]-W_N^qX_m[p+N/2]$, $W_N=e^{-j2\pi/N}$.</p>
</div>

<h3>Pencereleme, sızıntı ve çözünürlük</h3>
<p>DFT, kaydın periyodik tekrarlandığını varsayar. Kayıt $\Delta f$’nin tam katı olmayan bir tona denk gelirse başlangıç ve bitiş uyuşmaz; dikdörtgen pencere spektrumda sinc biçimli sızıntı üretir. Dikdörtgen pencerenin ilk yan lobu −13,3 dB’dir. Hann (−31,5 dB, ana lob 4 kutu), Hamming (−42,8 dB, 4 kutu), Blackman (−58,1 dB, 6 kutu) yan lobları bastırırken ana lobu genişletir. Çözünürlük tanımı dikkat ister: <strong>kutu aralığı</strong> $\Delta f=f_s/N$ pencereden bağımsızdır; <strong>iki tonu ayırma gücü</strong> ise pencerenin ana lob genişliğine ve sinyal-gürültü oranına bağlıdır. Hann penceresiyle iki eşit tonun ayrılması için yaklaşık $2\Delta f$–$4\Delta f$ ayrım gerekir.</p>

<div class="fcard">
  <span class="flabel">PENCERE KARŞILAŞTIRMASI</span>
  <div class="fmath">$$w_{\text{Hann}}[n]=0{,}5-0{,}5\cos\frac{2\pi n}{N-1},\qquad w_{\text{Hamming}}[n]=0{,}54-0{,}46\cos\frac{2\pi n}{N-1}$$</div>
  <p>Yan lob (dB): dikdörtgen −13,3, Hann −31,5, Hamming −42,8, Blackman −58,1. Ana lob genişliği (kutu): 2; 4; 4; 6. Tutarlı kazanç (genlik düzeltmesi): pencerenin toplamının $N$’e oranı; Hann 0,5, Hamming 0,54, Blackman 0,42. ENBW (gürültü için): 1,0; 1,5; 1,36; 1,73 kutu.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Kutu hesabı ve örnekleme</h4>
  <ol>
    <li>$f_s=48\ \text{kHz}$, $N=1024$ → $\Delta f=48000/1024=46{,}875\ \text{Hz}$.</li>
    <li>1 kHz tonu $k=1000/46{,}875=21{,}33$. kutuya düşmez; en yakın kutular 21 ve 22’dir. Bu yüzden dikdörtgen pencerede belirgin sızıntı görülür.</li>
    <li>Tonu 0,5 saniye kaydedip $N=24000$ alırsak $\Delta f=2\ \text{Hz}$ olur; $1000/2=500$. kutuya tam oturur ve sızıntı kaybolur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — İki yakın tonu ayırmak</h4>
  <ol>
    <li>1 kHz ve 1,1 kHz tonları $f_s=48\ \text{kHz}$ ile örnekleniyor; ayrım 100 Hz.</li>
    <li>Hann penceresiyle güvenli ayrım için $\Delta f\lesssim 25\ \text{Hz}$ hedefleyelim: $N=f_s/\Delta f\ge 48000/25=1920$; 2’nin kuvveti olarak $N=2048$ seçilir.</li>
    <li>$N=2048$ için $\Delta f=23{,}4\ \text{Hz}$ ve kayıt süresi $T=42{,}7\ \text{ms}$ olur. $N=1024$ (46,9 Hz kutu) iki tonu Hann’da ayırmakta zorlanır; zero padding bunu düzeltmez.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Parseval ile ölçekleme kontrolü</h4>
  <ol>
    <li>$x[n]=A\cos(2\pi k_0 n/N)$ tam kutuya oturmuş olsun. Zaman alanı gücü $P=\frac{1}{N}\sum x^2[n]=A^2/2$.</li>
    <li>DFT’de yalnızca $k_0$ ve $N-k_0$ kutuları $|X[k]|=AN/2$ değerini alır; diğerleri sıfırdır.</li>
    <li>Parseval: $\frac{1}{N}\sum|X[k]|^2=\frac{1}{N}\cdot2\cdot(AN/2)^2=A^2N/2$, $N$’e bölünce $A^2/2$ elde edilir. Tek taraflı genlik $2|X[k]|/N=A$ doğru ölçeklenir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Zero padding çözünürlüğü artırır” inancı en yaygın hatadır; sıfır eklemek yalnızca aynı DTFT’yi daha sık noktalarda örnekler. İkinci hata, dB çizerken 10·log₁₀ kullanmaktır: <em>genlik</em> spektrumu için 20·log₁₀ doğrudur, 10·log₁₀ güç içindir. Üçüncü hata, pencere uyguladıktan sonra genliği pencerenin tutarlı kazancıyla düzeltmeyi atlamaktır; Hann uygulanan saf bir sinüsün tepe değeri düzeltilmezse yarıya düşer. Dördüncü hata, kutu indeksi $k$ ile fiziksel frekansı karıştırmaktır: $f=kf_s/N$.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir spektrum analizörüyle ölçüm yaparken önce RBW (çözünürlük bandı) ve VBW (video bant genişliği) ayarlarını kaydedin; aynı sinyalin farklı RBW’lerde farklı gürültü tabanı ve farklı tepe yükseklikleri göstermesi normaldir. Gürültü tabanı 10·log₁₀(RBW) ile ölçeklendiğinden iki ölçümü karşılaştırmadan önce RBW’yi eşitleyin. OFDM veya darbe sinyallerinde ise ortalama (RMS) dedektör ile tepe (peak) dedektörü arasındaki fark birkaç dB olabilir; ölçüm standardınızı (ör. ETSI EN 300 328) bu ayrıntıya göre seçin.
</div>

<p><strong>Kaynaklar:</strong> Cooley, J. W. &amp; Tukey, J. W. (1965), “An Algorithm for the Machine Calculation of Complex Fourier Series”, <em>Math. Comp.</em> 19; Oppenheim &amp; Schafer (2010), Bölüm 8–10; Harris, F. J. (1978), “On the Use of Windows for Harmonic Analysis with the DFT”, <em>Proc. IEEE</em> 66(1); IEEE Std 1057.</p>
`;
