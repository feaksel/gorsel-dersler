export default String.raw`
<h3>Ayrık zamanın dili</h3>
<p>Ayrık zamanlı bir sinyal $x[n]$ tam sayı indeksli bir dizidir. Birim dürtü $\delta[n]$ ve birim basamak $u[n]$ temel yapı taşlarıdır: $x[n]=\sum_k x[k]\delta[n-k]$. Ayrık sinüzoid $\cos(\omega n+\phi)$ için $\omega$ rad/örnek cinsindendir ve $2\pi$ periyodiktir; bu yüzden benzersiz frekanslar $[0,\pi]$ aralığındadır. $\omega=\pi$ en hızlı salınımdır ($(-1)^n$); $\omega=0$ sabit dizidir. Bu, sürekli zamandaki “frekans tek anlamlıdır” sezgisinden önemli bir farktır.</p>

<div class="fcard">
  <span class="flabel">KONVOLÜSYON & LTI</span>
  <div class="fmath">$$y[n]=(x*h)[n]=\sum_{k=-\infty}^{\infty}x[k]\,h[n-k],\qquad h[n]=T\{\delta[n]\}$$</div>
  <p>LTI sistem doğrusallık ve zamanla değişmezlik sağlar. Her giriş kaydırılmış dürtülerin ağırlıklı toplamı olduğundan çıkış, kaydırılmış dürtü yanıtlarının aynı ağırlıklarla toplamıdır. Konvolüsyon değişme ve birleşme özelliklerine sahiptir; $N_x$ ve $N_h$ uzunluklu sonlu dizilerin konvolüsyonu $N_x+N_h-1$ örnek sürer.</p>
</div>

<h3>Nedensellik, kararlılık, fark denklemleri</h3>
<p>Nedensel bir sistem $h[n]=0$ ($n<0$) koşulunu sağlar; gerçek zamanlı olabilmek için zorunludur. BIBO kararlılığı $\sum_n|h[n]|<\infty$ ile eşdeğerdir. Örneğin $h[n]=a^n u[n]$ dizisi $|a|<1$ için $\sum|a|^n=1/(1-|a|)$ sonlu olduğundan kararlıdır; $a=0{,}5$ için toplam 2’dir. Genel bir nedensel LTI sistem fark denklemiyle yazılır:</p>

<div class="fcard">
  <span class="flabel">FARK DENKLEMİ</span>
  <div class="fmath">$$\sum_{k=0}^{N}a_k\,y[n-k]=\sum_{k=0}^{M}b_k\,x[n-k],\qquad a_0=1$$</div>
  <p>$a_k$ katsayılarından en az biri ($k\ge1$) sıfırdan farklıysa geri besleme vardır ve sistem IIR’dir. Tüm $a_k=0$ ($k\ge1$) ise FIR olur. Doğrudan biçim I, her iki toplamı ayrı gecikme hattıyla; doğrudan biçim II ise gecikmeleri paylaşarak $\max(N,M)$ gecikme elemanıyla gerçekler.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Konvolüsyonu elle hesaplamak</h4>
  <ol>
    <li>$x[n]=\{1,2,3\}$, $h[n]=\{1,0{,}5\}$ (n=0’dan başlayarak). Çıkış $y[n]=\sum_k x[k]h[n-k]$.</li>
    <li>$y[0]=1\cdot1=1$; $y[1]=1\cdot0{,}5+2\cdot1=2{,}5$; $y[2]=2\cdot0{,}5+3\cdot1=4$; $y[3]=3\cdot0{,}5=1{,}5$.</li>
    <li>Sonuç $\{1;2{,}5;4;1{,}5\}$, uzunluk $3+2-1=4$. Kontrol: toplam çıkış $=9$, toplam giriş $\times$ toplam $h=6\times1{,}5=9$.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Üstel dürtü yanıtının kararlılığı</h4>
  <ol>
    <li>$h[n]=a^n u[n]$ için $\sum_{n=0}^{\infty}|a|^n=1/(1-|a|)$ yalnızca $|a|<1$ iken sonludur.</li>
    <li>$a=0{,}8$ için toplam 5; $a=-0{,}6$ için toplam $1/1{,}6=0{,}625$; her iki sistem de kararlıdır.</li>
    <li>$a=1$ için toplam ıraksar ve sistem sınırlı girişe sınırsız çıkış verir (birim basamak girişi $y[n]=n+1$).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Basit bir fark denklemini çözmek</h4>
  <ol>
    <li>$y[n]=0{,}9\,y[n-1]+x[n]$ sistemi, $x[n]=\delta[n]$ için $h[n]=0{,}9^n u[n]$ üretir (başlangıç dinlenmede).</li>
    <li>$x[n]=u[n]$ (basamak) girildiğinde $y[n]=(1-0{,}9^{n+1})/(1-0{,}9)=10(1-0{,}9^{n+1})$, yani sabit 10’a yaklaşır.</li>
    <li>Kalıcı hal kazancı $H(z)|_{z=1}=1/(1-0{,}9)=10$; bu, DC kazancının fark denkleminden doğrudan okunmasıdır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “FIR her zaman doğrusal fazlıdır” yanlıştır: FIR her zaman <em>kararlıdır</em>, doğrusal faz için katsayıların simetrik (veya antisimetrik) olması gerekir. İkinci yaygın hata, konvolüsyonda indeks kaydırmayı karıştırıp $h[n-k]$ yerine $h[k-n]$ kullanmaktır; ikincisi zamanı ters çevirir ve nedenselliği bozar. Üçüncüsü, $a_0$ katsayısını 1’e normalize etmeden fark denklemini kullanmaktır; tüm katsayılar $a_0$’a bölünmelidir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Gerçek bir FIR filtrenin dürtü yanıtını ölçmek için girişe tek örnek genişliğinde darbe vermek her zaman pratik değildir; bunun yerine MLS (maksimum uzunluklu dizi) veya logaritmik sinüs taraması kullanılıp çıkışla korelasyon alınarak dürtü yanıtı çıkarılır. Gömülü kodda fark denklemini doğrudan yazarken durum değişkenlerinin (geçmiş x ve y) döngü öncesi sıfırlandığından emin olun; aksi hâlde ölçümde beklenmeyen bir başlangıç geçici rejimi görürsünüz.
</div>

<p><strong>Kaynaklar:</strong> Oppenheim &amp; Schafer (2010), Bölüm 2–3; Proakis &amp; Manolakis, <em>Digital Signal Processing</em> (4. baskı, 2007), Bölüm 2–3; Lathi &amp; Green, <em>Linear Systems and Signals</em> (3. baskı, 2018); IEEE Std 1057 (dalga formu ölçümleri).</p>
`;
