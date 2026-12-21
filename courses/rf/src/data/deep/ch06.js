export default String.raw`
<h3>Işımanın fiziği ve yarım dalga dipol</h3>
<p>Elektromanyetik ışımanın kaynağı <strong>ivmelenen elektrik yükleridir</strong>. Bir iletken üzerinde sinüzoidal akım salınırken yükler sürekli hızlanıp yavaşlar; bu ivme, iletkenden uzaklaşan bir elektromanyetik dalga yaratır. Dalga, uzak alanda enine (transvers) bir yapıdadır: <span class="inline-math">$\mathbf{E}$</span>, <span class="inline-math">$\mathbf{H}$</span> ve yayılma yönü <span class="inline-math">$\mathbf{k}$</span> karşılıklı diktir ve <span class="inline-math">$E/H=\eta_0\approx377\ \Omega$</span>’dur.</p>
<p>En temel rezonant anten <strong>yarım dalga dipoldür</strong>. İdeal olarak uzunluğu <span class="inline-math">$\lambda/2$</span>’dir; ince telde uçlardaki akım sıfır olduğundan akım dağılımı <span class="inline-math">$I(z)=I_0\cos(kz)$</span> biçimindedir. Işıma direnci (giriş akımına göre) yaklaşık <span class="inline-math">$73\ \Omega$</span>, rezonansta giriş empedansı <span class="inline-math">$73+j42{,}5\ \Omega$</span>’tur; reaktansı sıfırlamak için boyun yaklaşık <span class="inline-math">$0{,}48\lambda$</span>’a kısaltılması gerekir (tel kalınlığına göre değişir). Dipolün uzak alan deseni:</p>
<div class="fcard"><span class="flabel">YARIM DALGA DİPOL DESENİ VE YÖNLÜLÜĞÜ</span>
<div class="fmath">$$F(\theta)=\frac{\cos\!\left(\frac{\pi}{2}\cos\theta\right)}{\sin\theta}, \qquad D_{\max}=1{,}64\ (2{,}15\ \text{dBi}), \qquad R_{\text{rad}}\approx73\ \Omega$$</div>
<p><span class="inline-math">$\theta$</span> dipol ekseninden ölçülür. Eksen boyunca (<span class="inline-math">$\theta=0,\pi$</span>) ışıma sıfırdır; yatay düzlemde (<span class="inline-math">$\theta=90^\circ$</span>) maksimumdur. Üç boyutlu desen bir “halka” (donut) biçimindedir. Koaksiyel kablo dengesiz (unbalanced) beslemedir; dengeli dipole bağlanırken balun kullanılmalıdır, aksi hâlde kablo dış yüzeyinde akan akım deseni bozar.</p></div>

<h3>Yönlülük, kazanç, hüzme genişliği ve EIRP</h3>
<p>Bir antenin belirli yöndeki ışıma yoğunluğu <span class="inline-math">$U(\theta,\phi)$</span> (W/sr) cinsinden ifade edilir. Toplam ışıma gücü <span class="inline-math">$P_{\text{rad}}=\oint U\,d\Omega$</span> olduğundan yönlülük, en büyük ışıma yoğunluğunun ortalamaya oranıdır. Gerçek antenin iletken/dielektrik kayıpları verim <span class="inline-math">$\eta$</span>’yı düşürür ve kazanç <span class="inline-math">$G=\eta D$</span> olur.</p>
<div class="fcard"><span class="flabel">ANTEN PARAMETRELERİ</span>
<div class="fmath">$$D=\frac{4\pi U_{\max}}{P_{\text{rad}}}, \qquad G=\eta D, \qquad \mathrm{EIRP}=P_t+G_t-L_t\ (\text{dB}), \qquad G\approx\frac{41253}{\theta_E^\circ\,\theta_H^\circ}$$</div>
<p>Son bağıntı, iki dik düzlemdeki yarı güç hüzme genişliklerinden (HPBW) kazanç tahminidir; sabit 41253 derece-kare, izotropik kaynaktan gelen tam küre katı açısıdır (birçok kaynakta 27000–30000 kullanılır; bu, hüzme şekline göre ampirik bir katsayıdır). Örneğin <span class="inline-math">$\theta_E=\theta_H=20^\circ$</span> için ideal <span class="inline-math">$G\approx103{,}1=20{,}1\ \text{dBi}$</span>; <span class="inline-math">$\eta=0{,}6$</span> ile <span class="inline-math">$G\approx17{,}9\ \text{dBi}$</span>.</p></div>

<h3>Dizi faktörü ve hüzme şekillendirme</h3>
<p><strong>Dizi faktörü</strong> (array factor), özdeş <span class="inline-math">$N$</span> elemanın uzak alan desenini tek elemanın deseninden ayıran çarpandır. Doğrusal bir dizide elemanlar arası uzaklık <span class="inline-math">$d$</span>, ardışık elemanlar arasındaki faz kayması <span class="inline-math">$\alpha$</span> ve geniş kenardan (broadside) ölçülen açı <span class="inline-math">$\phi$</span> ise:</p>
<div class="fcard"><span class="flabel">DOĞRUSAL DİZİ FAKTÖRÜ</span>
<div class="fmath">$$\mathrm{AF}(\phi)=\frac{\sin\!\left(\frac{N\psi}{2}\right)}{N\sin\!\left(\frac{\psi}{2}\right)}, \qquad \psi=kd\sin\phi+\alpha, \qquad \alpha=-kd\sin\phi_0$$</div>
<p>Düzgün uyarımda ana hüzme <span class="inline-math">$\phi_0$</span> yönüne bakar. Yarım güç genişliği yaklaşık <span class="inline-math">$\mathrm{HPBW}\approx0{,}886\lambda/(Nd\cos\phi_0)$</span> radyandır (geniş kenar için <span class="inline-math">$50{,}8^\circ/(Nd/\lambda)$</span>). İlk yan lob düzgün uyarımda <span class="inline-math">$-13{,}2\ \text{dB}$</span>’dir; daha düşük yan lob için kenar elemanların genliği azaltılır (Taylor, Dolph–Chebyshev, Hann ağırlıkları). Izgara loblarını (grating lobe) önlemek için geniş kenarda <span class="inline-math">$d\le\lambda/2$</span>, <span class="inline-math">$\phi_0$</span>’ya taramada ise</p>
<div class="fmath">$$d\le\frac{\lambda}{1+|\sin\phi_0|}$$</div>
<p>koşulu sağlanmalıdır. Aksi hâlde dizi, istenmeyen ikinci bir ana hüzme üretir.</p></div>

<h3>Yakın alan, uzak alan ve ölçüm</h3>
<p>Anten çevresindeki alan üç bölgeye ayrılır. <strong>Reaktif yakın alan</strong> <span class="inline-math">$r&lt;0{,}62\sqrt{D^3/\lambda}$</span> aralığında elektromanyetik enerji geri salınır; <strong>Fresnel (ışıyan yakın alan)</strong> bölgesi ışıma deseninin hâlâ mesafeyle değiştiği geçiş bölgesidir. <strong>Fraunhofer (uzak alan)</strong> bölgesi, anten en büyük boyutu <span class="inline-math">$D$</span> olmak üzere</p>
<div class="fcard"><span class="flabel">UZAK ALAN SINIRI VE FAZ HATASI</span>
<div class="fmath">$$r_{\text{FF}} \ge \frac{2D^2}{\lambda}, \qquad \Delta\phi_{\max}=\frac{\pi D^2}{4\lambda r}\ \text{rad}$$</div>
<p>Uzak alan sınırında (<span class="inline-math">$r=2D^2/\lambda$</span>) maksimum faz hatası <span class="inline-math">$\pi/8=22{,}5^\circ$</span>’dir. Işıma deseni ancak bu bölgede mesafeden bağımsızdır.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1 — N = 8 dizinin HPBW ve kazancı</h4>
  <ol>
    <li><span class="inline-math">$d=0{,}5\lambda$</span>, geniş kenar <span class="inline-math">$\phi_0=0$</span>: <span class="inline-math">$\mathrm{HPBW}\approx0{,}886/(8\cdot0{,}5)=0{,}2215\ \text{rad}=12{,}7^\circ$</span>.</li>
    <li>Dizi faktörü kazancı (izotropik elemanlarla): <span class="inline-math">$10\log_{10}8=9{,}03\ \text{dB}$</span>.</li>
    <li><span class="inline-math">$\phi_0=30^\circ$</span>’ye tarandığında: <span class="inline-math">$\mathrm{HPBW}\approx12{,}7^\circ/\cos30^\circ=14{,}7^\circ$</span>; kazanç <span class="inline-math">$\cos\phi_0$</span> ≈ −1,25 dB tarama kaybına uğrar.</li>
    <li>Izgara lobu koşulu: <span class="inline-math">$d\le\lambda/(1+\sin30^\circ)=0{,}667\lambda$</span>; <span class="inline-math">$d=0{,}5\lambda$</span> güvenlidir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — D = 1 m anten, 10 GHz</h4>
  <ol>
    <li><span class="inline-math">$\lambda=3\times10^8/10^{10}=0{,}03\ \text{m}$</span>.</li>
    <li>Reaktif yakın alan sınırı: <span class="inline-math">$0{,}62\sqrt{1^3/0{,}03}=0{,}62\cdot5{,}77=3{,}58\ \text{m}$</span>.</li>
    <li>Fraunhofer sınırı: <span class="inline-math">$2D^2/\lambda=2/0{,}03=66{,}7\ \text{m}$</span>.</li>
    <li>5 m’de ölçüm yapılırsa faz hatası <span class="inline-math">$\pi\cdot1/(4\cdot0{,}03\cdot5)=5{,}24\ \text{rad}=300^\circ$</span> olur; desen tamamen bozulur. 1,2 m çanak 12 GHz’de <span class="inline-math">$2\cdot1{,}44/0{,}025=115{,}2\ \text{m}$</span> uzak alan ister; bu yüzden kompakt anten test aralığı (CATR) kullanılır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Polarizasyon uyumsuzluğu</h4>
  <ol>
    <li>İki doğrusal anten arasında <span class="inline-math">$\theta=45^\circ$</span> dönme varsa kayıp <span class="inline-math">$20\log_{10}|\cos45^\circ|=20\log_{10}(0{,}707)=-3{,}01\ \text{dB}$</span>.</li>
    <li><span class="inline-math">$\theta=60^\circ$</span> için <span class="inline-math">$20\log_{10}(0{,}5)=-6{,}02\ \text{dB}$</span>; <span class="inline-math">$\theta=90^\circ$</span>’de teorik kayıp sonsuzdur (pratikte çapraz polarizasyon ayrımıyla 20–30 dB bastırma).</li>
    <li>Dairesel polarize anten, doğrusal antenle 3 dB kayıpla çalışır (gelen gücün yarısı); iki zıt yönlü dairesel polarizasyon (RHCP/LHCP) arasında ise 20 dB’den fazla yalıtım elde edilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: dBd ile dBi’yi karıştırmak.</strong> <span class="inline-math">$0\ \text{dBd}=2{,}15\ \text{dBi}$</span>’dir; yarım dalga dipol referansıyla verilen kazanç, izotropik referansa göre 2,15 dB daha küçük görünür. Dizi kazancını hesaplarken eleman kazancını iki kez saymak veya tarama kaybını unutmak da yaygındır. Yakın alanda ölçülen deseni uzak alan deseni sanmak, anten ölçümlerinde en pahalı hatadır. Polarizasyon uyumsuzluğunu “kablo kaybı gibi” dB bütçesine eklerken 90°’de sonlu bir değer beklemeyin.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Anten ölçümünde DUT’u yansımasız bir ortama yerleştirin; çevredeki direkler, kablolar ve ölçüm odasının duvarları desene girişim yapar. Besleme kablosunu DUT’tan dik açıyla çıkarın ve kablo dış yüzeyindeki akımı bastırmak için ferrit boğumlar veya balun kullanın. VNA ile S₁₁ ölçerken antenin çevresini elinizle değiştirmeyin; VSWR’nin merkez frekansı çevreye çok duyarlıdır. Ölçüm sonrası deseni hem E hem H düzleminde kaydedin ve kazancı referans antenle (gain transfer) doğrulayın.
</div>
`;
