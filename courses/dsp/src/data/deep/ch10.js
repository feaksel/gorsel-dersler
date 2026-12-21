export default String.raw`
<h3>Rastgele sinyallerin spektrumu: güç spektral yoğunluğu</h3>
<p>Deterministik sinyallerde enerji spektrumu yeterlidir; gürültü gibi sonsuz süreli rastgele süreçlerde ise birim frekans başına ortalama güç, yani <strong>güç spektral yoğunluğu</strong> (PSD) tanımlanır. Wiener–Khinchin teoremine göre PSD, otokorelasyon dizisinin Fourier dönüşümüdür: $S_{xx}(e^{j\omega})=\sum_{k=-\infty}^{\infty}r_{xx}[k]e^{-j\omega k}$. Uygulamada tek bir sonlu $x[n]$ kaydından PSD kestirilir ve bu işin temel gerilimi çözünürlük ile varyans arasındadır.</p>

<div class="fcard">
  <span class="flabel">PERIODOGRAM & WELCH</span>
  <div class="fmath">$$\hat P_{\text{per}}(e^{j\omega})=\frac{1}{N}\left|\sum_{n=0}^{N-1}x[n]e^{-j\omega n}\right|^2,\qquad \hat P_{\text{Welch}}(e^{j\omega})=\frac{1}{K}\sum_{k=1}^{K}\hat P_k(e^{j\omega})$$</div>
  <p>Periodogramın beklenen değeri $S_{xx}$’e yaklaşır (pencereyle hafif yanlı) ama varyansı $S_{xx}^2$ mertebesinde kalır, $N$ ile azalmaz; bu yüzden tutarsızdır. Welch kaydı $K$ parçaya böler, her birini pencereler, periodogramları hesaplar ve ortalar; varyans yaklaşık $1/K$ (örtüşmeli parçalarda daha az) azalır. Parça uzunluğu $L$ ise çözünürlük $\Delta f=f_s/L$’dir; $L$ küçüldükçe $K$ artar (varyans düşer) ama çözünürlük kötüleşir.</p>
</div>

<h3>Parametrik AR modeli</h3>
<p>Parametrik yaklaşımda sinyalin bir modelden üretildiği varsayılır. En yaygın olan $p$. derece otoregresif model $x[n]=-\sum_{k=1}^{p}a_kx[n-k]+e[n]$’dir; burada $e[n]$ beyaz gürültüdür. Transfer fonksiyonu $H(z)=1/A(z)$ tümü kutupludur; güç spektral yoğunluğu $\hat S_{AR}(\omega)=\sigma_e^2/|A(e^{j\omega})|^2$ olur. Katsayılar Yule–Walker normal denklemlerinden $R\mathbf a=-\mathbf r$ çözülerek bulunur ve Levinson–Durbin özyinelemesi bunu $O(p^2)$ işlemle yapar. AR modeli kısa kayıtlarda pürüzsüz, yüksek çözünürlüklü tepe kestirimi verir; ancak model uygun değilse yanlı kestirim üretir ve gerçek gürültü tabanını olduğundan düşük gösterebilir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Periodogramın tek kutu varyansı</h4>
  <ol>
    <li>Beyaz Gauss gürültü $x[n]\sim\mathcal N(0,\sigma^2)$ için gerçek PSD her frekansta sabit $S_{xx}=\sigma^2$’dir (fs normalize 1).</li>
    <li>Periodogram $\hat P[k]=\frac{1}{N}|X[k]|^2$; $X[k]$ karmaşık Gauss olduğundan $|X[k]|^2$ üstel dağılımlıdır: $\mathbb E\{\hat P\}=\sigma^2$, $\operatorname{Var}\{\hat P\}=\sigma^4$.</li>
    <li>Varyans $N$’den bağımsızdır; $N=4096$ de olsa standart sapma ortalamayla aynı büyüklüktedir (görünür çubuklarda ±10 dB dalgalanma).</li>
    <li>Welch’te $K$ bağımsız ortalama alınınca $\operatorname{Var}\approx\sigma^4/K$ olur; $K=16$ ile standart sapma 4 kat (12 dB) azalır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Welch parametre seçimi</h4>
  <ol>
    <li>$f_s=48\ \text{kHz}$, 1 saniyelik kayıt (48000 örnek). $N_{\text{seg}}=1024$ seçilirse $\Delta f=48000/1024=46{,}875\ \text{Hz}$.</li>
    <li>Yüzde 50 örtüşmeyle adım 512 örnek; segment sayısı $\lfloor(48000-1024)/512\rfloor+1=92$. Bağımsız ortalama sayısı örtüşme nedeniyle daha az olsa da varyans ciddi düşer.</li>
    <li>Hann penceresi 1,5 kutu eşdeğer gürültü bandı getirir; tepe genlik doğru okunmalı, gürültü tabanı 10·log₁₀(1,5)≈1,76 dB yükselir. Aynı ölçümü 2048 örnekle yapsaydık $\Delta f=23{,}4\ \text{Hz}$ olur, çözünürlük iki kat iyileşir ama ortalama sayısı yarıya iner.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — AR(2) spektrum tepe frekansı</h4>
  <ol>
    <li>$x[n]=-a_1x[n-1]-a_2x[n-2]+e[n]$ için $A(z)=1+a_1z^{-1}+a_2z^{-2}$. Kutuplar $r e^{\pm j\theta}$ ise $a_1=-2r\cos\theta$, $a_2=r^2$.</li>
    <li>Örneğin $r=0{,}95$, $\theta=0{,}6\ \text{rad}$ (34,4°): $a_1=-2\cdot0{,}95\cdot0{,}8253=-1{,}568$, $a_2=0{,}9025$. $f_s=8\ \text{kHz}$’de tepe $\theta f_s/(2\pi)=0{,}6\cdot8000/6{,}283=764\ \text{Hz}$ civarındadır.</li>
    <li>Spektrum $\hat S(\omega)=\sigma_e^2/|1-1{,}568e^{-j\omega}+0{,}9025e^{-j2\omega}|^2$. Tepe yarıçapı $r\to1$’e yaklaştıkça keskinleşir; $r=0{,}95$ için yaklaşık Q $= \theta/(2(1-r))=0{,}6/0{,}1=6$.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Welch’te ortalamayı dB cinsinden almak yanlıştır; güçler ortalanır, sonra dB’ye çevrilir. İkinci hata, daha fazla ortalama için segmenti çok kısaltıp çözünürlüğü farkında olmadan yok etmektir. Üçüncüsü, periodogramın tek bir gerçekleşmesindeki dikenleri gerçek ton sanmaktır; varyans yüzünden gürültü tabanında büyük dalgalanmalar normaldir. Dördüncüsü, AR modelinin tümü kutuplu yapısının gürültü tabanını modelleyemediğini unutup AR eğrisinin tabanını gerçek gürültü seviyesi sanmaktır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Titreşim analizinde (ör. rulman arızası) darbe tekrarlı bileşenler zayıf ve geniş bant gürültü içinde kaybolur; bu yüzden önce zarf demodülasyonu (Hilbert zarfı), sonra Welch PSD veya dar bantlı AR uygulanır. Ses alanında ise oda akustiği ölçümleri (RT60, arka plan gürültüsü NC eğrileri) 1/3 oktav bantlarda ortalamalı spektrumlarla raporlanır; aynı verinin farklı bant genişliklerinde farklı görünmesi hataya değil, bant genişliği normalizasyonuna bağlıdır (PSD birimi güç/Hz).
</div>

<p><strong>Kaynaklar:</strong> Welch, P. D. (1967), “The Use of Fast Fourier Transform for the Estimation of Power Spectra”, <em>IEEE Trans. Audio Electroacoust.</em>; Kay, S. M. (1988), <em>Modern Spectral Estimation</em>; Stoica, P. &amp; Moses, R. (2005), <em>Spectral Analysis of Signals</em>; Oppenheim &amp; Schafer (2010), Bölüm 10–11; IEEE Std 1057.</p>
`;
