export default String.raw`
<h3>IIR filtreler: geri beslemenin ekonomi</h3>
<p>IIR filtre, $y[n]=-\sum_{k=1}^{N}a_k y[n-k]+\sum_{k=0}^{M}b_k x[n-k]$ fark denklemiyle tanımlanır. Payda katsayıları geri besleme içerir; sistemin dürtü yanıtı sonsuz uzunluktadır. Aynı geçiş keskinliği için FIR’a göre çok daha az çarpım ve gecikme kullanır; örneğin 8. derece bir Butterworth IIR, 100+ katsayılı FIR’ın işini görebilir. Bedeli doğrusal olmayan faz, kararlılık kaygısı ve kuantizasyona duyarlılıktır.</p>

<div class="fcard">
  <span class="flabel">ANALOG PROTOTİPLER</span>
  <div class="fmath">$$\text{Butterworth: }|H_a(j\Omega)|^2=\frac{1}{1+(\Omega/\Omega_c)^{2N}},\qquad \text{kesimde }-3\ \text{dB},\quad \text{eğim }20N\ \text{dB/dekad}$$</div>
  <p>Butterworth kutupları $s$ düzleminde $\Omega_c$ yarıçaplı çemberin sol yarısına eşit açılarla dizilir: $p_k=\Omega_c e^{j\pi(2k+N+1)/(2N)}$. Chebyshev Tip I geçiş bandında $\pm$ dalgalanma, Tip II durdurma bandında dalgalanma verir. Eliptik (Cauer) her iki bantta eş dalgalıdır ve en dik geçişi verir. Bessel ise grup gecikmesini en düz tutar.</p>
</div>

<h3>Bilinear dönüşüm ve ön-bükülme</h3>
<p>Bilinear dönüşüm $s=\frac{2}{T}\frac{1-z^{-1}}{1+z^{-1}}$ eşlemesiyle analog prototipi ayrık zamana taşır. Sol yarı $s$ düzlemi birim çemberin içine, sanal eksen birim çembere eşlenir; dolayısıyla kararlı analog filtre kararlı dijital filtre verir. Ancak frekans eşlemesi doğrusal değildir: $\Omega=\frac{2}{T}\tan(\omega/2)=2f_s\tan(\pi f/f_s)$. Belirli bir dijital kesim $f_c$ için analog prototip kesimi $\Omega_c=2f_s\tan(\pi f_c/f_s)$ seçilerek ön-bükülme yapılır.</p>

<div class="fcard">
  <span class="flabel">2. DERECE BUTTERWORTH BIQUAD (BILINEAR)</span>
  <div class="fmath">$$\omega_c=\tan\!\left(\frac{\pi f_c}{f_s}\right),\quad k=\sqrt2\,\omega_c,\quad D=1+k+k^2$$$$b_0=\frac{k^2}{D},\ b_1=\frac{2k^2}{D},\ b_2=\frac{k^2}{D};\qquad a_1=\frac{2(k^2-1)}{D},\ a_2=\frac{1-k+k^2}{D}$$</div>
  <p>$T=1$ normalize edilmiştir. DC kazancı $(b_0+b_1+b_2)/(1+a_1+a_2)=1$. Kararlılık üçgeni: $|a_2|<1$, $|a_1|<1+a_2$. $k$ küçüldükçe kutuplar $z\approx1$’e yaklaşır ve sabit noktalı duyarlılık artar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 1 kHz @ 8 kHz biquad katsayıları</h4>
  <ol>
    <li>$f_c/f_s=1/8$ → $\omega_c=\tan(\pi/8)=0{,}414214$; $k=\sqrt2\cdot0{,}414214=0{,}585786$; $k^2=0{,}171573$.</li>
    <li>$D=1+0{,}585786+0{,}171573=1{,}757359$.</li>
    <li>$b_0=b_2=0{,}171573/1{,}757359=0{,}097631$; $b_1=0{,}195262$; $a_1=2(0{,}171573-1)/1{,}757359=-0{,}942809$; $a_2=(1-0{,}585786+0{,}171573)/1{,}757359=0{,}333333$.</li>
    <li>Kutuplar $0{,}4714\pm j0{,}3402$, yarıçap $\sqrt{0{,}3333}=0{,}5774$, açı $\approx35{,}3^\circ$; $f\approx8\ \text{kHz}\cdot35{,}3/(360)=785\ \text{Hz}$ civarında hafif tepe, $f_c=1\ \text{kHz}$’de −3 dB.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Ön-bükülmenin önemi</h4>
  <ol>
    <li>8 kHz’de 3 kHz kesim isteniyor. Ön-bükülme yapmadan analog prototipi $\Omega_c=2\pi\cdot3000\ \text{rad/s}$ alıp bilinear dönüşüm uygularsak dijital kesim $\omega=2\arctan(\Omega_cT/2)=2\arctan(1{,}178)\approx1{,}734\ \text{rad}$, yani $f\approx1{,}734\cdot8000/(2\pi)\approx2{,}21\ \text{kHz}$ çıkar; hedef 3 kHz’den %26 sapma olur.</li>
    <li>Doğru yaklaşım: önce dijital hedefi ön-bükül: $\Omega_c=2f_s\tan(\pi f_c/f_s)=16000\cdot\tan(3\pi/8)=38627\ \text{rad/s}$. Bununla tasarlanan prototip bilinear dönüşümden sonra $\omega=2\arctan(\Omega_c/(2f_s))=2\arctan(2{,}414)=3\pi/4$ verir; $f_c$ tam 3 kHz’de −3 dB olur.</li>
    <li>Bükülme farkı: 1 kHz’de $\tan(\pi/8)=0{,}414$ iken $\pi/8=0{,}393$ olup fark %5,4’tür; 3 kHz’de bu fark %54’e çıkar. Yüksek normalize frekanslarda ön-bükülme zorunludur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kutup yarıçapı, Q ve tepe</h4>
  <ol>
    <li>Biquad paydası $1-1{,}8z^{-1}+0{,}95z^{-2}$ olsun: $a_1=-1{,}8$, $a_2=0{,}95$. Kararlılık: $|a_2|=0{,}95<1$ ve $1+a_2=1{,}95>|a_1|=1{,}8$ ✓.</li>
    <li>$r=\sqrt{0{,}95}=0{,}9747$; $\cos\theta=1{,}8/(2r)=0{,}9234$ → $\theta=0{,}394\ \text{rad}$ (22,6°). 8 kHz’de tepe $\approx0{,}394/(2\pi)\cdot8000=502\ \text{Hz}$.</li>
    <li>Yaklaşık Q: $Q\approx\theta/(2(1-r))$ (küçük açı için) $=0{,}394/(2\cdot0{,}0253)\approx7{,}8$. Sabit noktalı 16 bit katsayıda $a_1,a_2$ adımı $3\times10^{-5}$ iken kutup yarıçapındaki duyarlılık $r$’nin değişimini ~$10^{-4}$ mertebesinde etkiler; kritik filtrelerde daha geniş katsayı gerekir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Analoğu dijitale çevirirken ön-bükülmeyi atlamak, özellikle $f_c>f_s/4$ durumunda kesim frekansını ciddi biçimde kaydırır. İkinci hata, yüksek dereceli bir IIR’ı tek bir doğrudan biçimde gerçeklemektir; katsayı yuvarlaması kutupları birim çember dışına itebilir. Her zaman biquad kaskadı ve tercihen ikinci derece bölümlerde düşük Q’lu sıralama kullanın. Üçüncü hata, Butterworth’ün −3 dB noktasını “kesimden sonra her şey sıfır” sanmaktır; 20N dB/dekad eğim sonlu bir geçiş bırakır. Dördüncüsü, ayrık katsayıları $a_0$’a bölmeyi unutmaktır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir ses DSP’sinde 50/60 Hz şebeke gürültüsünü bastırmak için iki ayrı biquad çentik filtresi kullanılır; bunların Q’su 20–30 civarında seçilir ve katsayılar 48 kHz için hesaplanır. Filtre çalışırken kullanıcı örnekleme hızını değiştirirse katsayıların yeniden hesaplanması gerekir; aksi hâlde çentik frekansı yanlış yere kayar. Endüstriyel uygulamalarda IIR katsayıları 32 bit kayan noktada tutulup biquad işlemleri çift duyarlıkla yapılır, çıkışa doyum uygulanır.
</div>

<p><strong>Kaynaklar:</strong> Butterworth, S. (1930), “On the Theory of Filter Amplifiers”, <em>Wireless Engineer</em>; Oppenheim &amp; Schafer (2010), Bölüm 7; Orfanidis, S. J., <em>Introduction to Signal Processing</em> (2010); S. J. Orfanidis, “Digital Parametric Equalizer Design”; Audio EQ Cookbook (R. Bristow-Johnson).</p>
`;
