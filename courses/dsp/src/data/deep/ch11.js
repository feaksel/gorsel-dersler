export default String.raw`
<h3>Karma sinyaller ve IQ: frekansın iki yüzü</h3>
<p>Gerçek bir band geçiren sinyal $x(t)=A(t)\cos(\omega_c t+\phi(t))$ biçimindedir. Euler özdeşliğiyle $x(t)=\Re\{z(t)e^{j\omega_ct}\}$ yazılabilir; burada $z(t)=I(t)+jQ(t)$ <strong>karma zarf</strong>tır. $I=A\cos\phi$, $Q=A\sin\phi$ olduğundan genlik $\sqrt{I^2+Q^2}$, faz $\operatorname{atan2}(Q,I)$ olur. Gerçek bir sinyalin Fourier spektrumu eşlenik simetrik olduğundan pozitif ve negatif frekanslar bağımsız bilgi taşıyamaz; karma sinyalde ise $X(e^{j\omega})$ ile $X(e^{-j\omega})$ bağımsızdır. Bu, aynı bant genişliğinde iki kat bilgi (I ve Q) taşımanın ve frekansı negatif tarafa da kaydırmanın matematiksel temelidir.</p>

<div class="fcard">
  <span class="flabel">EULER & DDC</span>
  <div class="fmath">$$x(t)=\Re\{z(t)e^{j\omega_ct}\}=I(t)\cos\omega_ct-Q(t)\sin\omega_ct$$$$y[n]=x_{\text{RF}}[n]\,e^{-j\omega_c n}\ \xrightarrow{\text{LPF}}\ z[n]\ \xrightarrow{\downarrow M}\ z_d[n]$$</div>
  <p>Karma çarpan $e^{-j\omega_cn}=\cos\omega_cn-j\sin\omega_cn$ NCO’da üretilir. Gerçek bir $x_{\text{RF}}$ sinyali karma çarpıldığında spektrum $-\omega_c$ kaydırılır; $+\omega_c$’deki kopya $2\omega_c$’ye gider ve alçak geçiren filtreyle atılır. Gerçek kosinüsle çarpmada ise hem $+\omega_c$ hem $-\omega_c$ kopyaları taban banda taşınır; istenmeyen ayna (image) bileşeni sinyalin eşleniğiyle çakışır ve filtrelenemez. Bu yüzden modern alıcılar I/Q örnekleme ve karma DDC kullanır.</p>
</div>

<h3>Eşleşen filtre ve darbe şekillendirme</h3>
<p>AWGN kanalda gürültü gücü $N_0/2$ iken alınan sinyal $r[n]=s[n]+w[n]$ olsun. Örnekleme anında SNR’ı en büyükleyen doğrusal filtre, dürtü yanıtı $h[n]=s[N-1-n]$ olan <strong>eşleşen filtredir</strong>; çıkış $s[n]$’in otokorelasyonu olup tepe değeri $\sum s^2[n]$’dir. Örnekleme anındaki SNR $2E_s/N_0$ olur. Sayısal haberleşmede semboller arası girişimi (ISI) sıfırlamak için vericide karekök yükseltilmiş kosinüs (RRC) darbe, alıcıda eşleşen RRC filtre kullanılır; ikisinin çarpımı ISI’sız yükseltilmiş kosinüs yanıtı verir. RRC’nin yuvarlanma faktörü $\alpha\in[0,1]$ bant genişliği $(1+\alpha)R_s/2$ ile darbe kuyruğu uzunluğu arasında denge kurar.</p>

<div class="fcard">
  <span class="flabel">EŞLEŞEN FİLTRE & ISI</span>
  <div class="fmath">$$h_{\text{MF}}[n]=s[N-1-n],\qquad y[n]=\sum_k s[k]s[k-(n-(N-1))]=R_{ss}[n-N+1]$$$$H_{\text{RC}}(f)=H_{\text{RRC}}(f)^2=\begin{cases}1,&|f|\le\frac{1-\alpha}{2T_s}\\[2pt]\cos^2\!\left(\frac{\pi T_s}{2\alpha}\left(|f|-\frac{1-\alpha}{2T_s}\right)\right),&\frac{1-\alpha}{2T_s}<|f|\le\frac{1+\alpha}{2T_s}\\0,&|f|>\frac{1+\alpha}{2T_s}\end{cases}$$</div>
  <p>ISI’siz örnekleme koşulu (Nyquist darbe ölçütü): $g(kT_s)=0$ ($k\ne0$). Göz diyagramında açıklık gürültü payını, kapanma ISI veya zamanlama hatasını gösterir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Karma çarpma ve spektrum kayması</h4>
  <ol>
    <li>Gerçek giriş $x[n]=\cos(2\pi f_0n/f_s)$, $f_0=100\ \text{Hz}$, $f_s=1000\ \text{Hz}$ olsun; spektrumu $\pm100\ \text{Hz}$’de iki çizgidir.</li>
    <li>NCO $e^{-j2\pi 100n/1000}$ ile karma çarpım: $x[n]e^{-j\omega_0n}=\frac12(e^{j\omega_0n}+e^{-j\omega_0n})e^{-j\omega_0n}=\frac12+\frac12e^{-j2\omega_0n}$.</li>
    <li>İlk terim 0 Hz’te karma DC (I=0,5, Q=0); ikinci terim $-200\ \text{Hz}$’te hızlı bir bileşen. Alçak geçiren filtre ikinciyi siler, taban bantta tek DC kalır.</li>
    <li>Gerçek kosinüsle çarpsaydık: $\cos\omega_0n\cdot\cos\omega_0n=\frac12+\frac12\cos2\omega_0n$; sonuç gerçek ve 100 Hz’teki bilgiyi taşıyan ayrı bir Q kanalı yoktur; eşlenik kopya ayrılamaz.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Eşleşen filtre çıkışı</h4>
  <ol>
    <li>Darbe $s[n]=\{1,2,3,2,1\}$ ($N=5$). Enerjisi $E=\sum s^2=1+4+9+4+1=19$.</li>
    <li>Eşleşen filtre $h[n]=s[4-n]=\{1,2,3,2,1\}$ (bu darbe simetrik olduğundan aynıdır). Çıkış $y[n]=s[n]*h[n]$: [1, 4, 10, 20, 31, 36, 31, 20, 10, 4, 1].</li>
    <li>Merkez $n=4$’te tepe değeri $y[4]=1^2+2^2+3^2+2^2+1^2=19=E$, yani otokorelasyonun sıfır gecikme değeri. Gürültüde bu tepede örneklemek SNR’ı en büyükler; SNR $2E/N_0$ olur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — RRC bant genişliği ve yuvarlanma</h4>
  <ol>
    <li>Sembol hızı $R_s=1\ \text{MBd}$ (T_s = 1 µs). $\alpha=0{,}35$ seçilirse yükseltilmiş kosinüs bant genişliği $(1+\alpha)R_s/2=1{,}35/2=0{,}675\ \text{MHz}$.</li>
    <li>RRC tek başına bant genişliği $(1+\alpha)R_s/2$ olan karekök yanıttır; alıcı ve verici zinciri toplamda RC’yi oluşturur. $\alpha$ küçüldükçe bant genişliği $0{,}5\ \text{MHz}$’e yaklaşır ama darbe kuyruğu uzar ve zamanlama hatasına duyarlılık artar.</li>
    <li>Örnekleme hızı $f_s=2R_s=2\ \text{MS/s}$ alınırsa sembol başına 2 örnek düşer; pratik alıcılar genellikle 4–8 örnek/sembol kullanır (ör. $f_s=8\ \text{MS/s}$, 8 örnek/sembol).</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Gerçek sinyali karma çarpıp tek kopya beklemek veya karma sinyalin negatif frekanslarını “fiziksel değil” saymaktır; karma dünyada negatif frekans bilgi taşır. İkinci hata, eşleşen filtreyi darbenin aynısı sanmaktır: $h[n]=s[n]$ yalnızca simetrik darbelerde doğrudur; genel doğru biçim ters zamanlı kopyadır. Üçüncü hata, DDC’de karma çarpmadan sonra alçak geçiren filtreyi atlayıp doğrudan desimasyon yapmaktır; $2\omega_c$’deki kopya taban banda katlanır. Dördüncüsü, RRC ile RC’yi karıştırıp tek tarafta yükseltilmiş kosinüs kullanmaktır; göz diyagramı kapanır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> RTL-SDR gibi ucuz alıcılarda 8 bit I/Q örnekleri 2,4 MS/s civarında gelir; sinyal seviyesini ADC tam ölçeğinin %60–70’ine ayarlamak kuantizasyon gürültüsünü ve bit hatalarını azaltır. I/Q dengesizliği (genlik ve faz uyumsuzluğu) ise ayna sinyalini bastırma oranını sınırlar; ölçümde 40 dB civarı ayna bastırması tipikken kalibre edilmiş ön uçlarda 60 dB’yi aşar. SDR yazılımında DDC kazancını ve DC ofset çıkarma (DC offset removal) adımını unutmak, spektrumun ortasında büyük bir tepe olarak kendini gösterir.
</div>

<p><strong>Kaynaklar:</strong> Proakis, J. G. &amp; Salehi, M., <em>Digital Communications</em> (5. baskı, 2008), Bölüm 4 ve 9; Sklar, B., <em>Digital Communications</em> (2. baskı, 2001); ITU-R SM.1600 (sayısal alıcı ölçümleri); ETSI EN 302 625 / 3GPP TS 36.104 (SDR ve baz istasyonu RF şartnameleri); Rice, M., <em>Digital Communications: A Discrete-Time Approach</em> (2009).</p>
`;
