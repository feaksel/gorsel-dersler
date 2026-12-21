export default String.raw`
<h3>Durum uzayı: sistemin iç haritası</h3>
<p>Transfer fonksiyonu yalnızca giriş-çıkış ilişkisini görür. Durum uzayı ise sistemin <em>hafızasını</em> oluşturan durum değişkenlerini açıkça yazar:</p>
<div class="fcard">
  <span class="flabel">Sürekli ve ayrık durum denklemleri</span>
  <div class="fmath">$$\dot{x}=Ax+Bu,\quad y=Cx+Du \qquad\Longleftrightarrow\qquad x[k+1]=A_dx[k]+B_du[k],\quad y[k]=Cx[k]+Du[k]$$</div>
  <p><span class="inline-math">$x\in\mathbb{R}^n$</span> durum vektörü, <span class="inline-math">$A$</span> sistem matrisi, <span class="inline-math">$B$</span> giriş matrisi, <span class="inline-math">$C$</span> çıkış matrisi, <span class="inline-math">$D$</span> doğrudan geçiş matrisidir. Transfer fonksiyonu <span class="inline-math">$G(s)=C(sI-A)^{-1}B+D$</span>’dir; kutuplar <span class="inline-math">$A$</span>’nın özdeğerleridir.</p>
</div>
<div class="fcard">
  <span class="flabel">Kontrolör kanonik biçim (payda s³ + a₂s² + a₁s + a₀)</span>
  <div class="fmath">$$A=\begin{bmatrix}0&1&0\\0&0&1\\-a_0&-a_1&-a_2\end{bmatrix},\quad B=\begin{bmatrix}0\\0\\1\end{bmatrix},\quad C=\begin{bmatrix}1&0&0\end{bmatrix}$$</div>
  <p>Bu biçimde transfer fonksiyonu doğrudan <span class="inline-math">$1/(s^3+a_2s^2+a_1s+a_0)$</span>’dır; durum geri beslemesiyle kutupları atamak katsayı eşitlemeye indirgenir. Her kontrol edilebilir tek girişli sistem bu biçime dönüştürülebilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — DC motorun durum uzayı modeli</h4>
  <ol>
    <li>Durumlar <span class="inline-math">$x_1=i$</span> (armatür akımı), <span class="inline-math">$x_2=\omega$</span> (açısal hız); giriş <span class="inline-math">$u=v$</span>, çıkış <span class="inline-math">$y=\omega$</span>.</li>
    <li>Denklemler: <span class="inline-math">$L\dot i=-Ri-K_e\omega+v$</span>, <span class="inline-math">$J\dot\omega=K_ti-b\omega-T_L$</span>.</li>
    <li>Matrisler: <span class="inline-math">$A=\begin{bmatrix}-R/L & -K_e/L\\ K_t/J & -b/J\end{bmatrix}$</span>, <span class="inline-math">$B=\begin{bmatrix}1/L\\0\end{bmatrix}$</span>, <span class="inline-math">$C=\begin{bmatrix}0&1\end{bmatrix}$</span>. Örnek değerler <span class="inline-math">$R=1\ \Omega$</span>, <span class="inline-math">$L=2\ \mathrm{mH}$</span>, <span class="inline-math">$K_e=K_t=0{,}05$</span>, <span class="inline-math">$J=0{,}01$</span>, <span class="inline-math">$b=0{,}02$</span>.</li>
    <li><span class="inline-math">$A=\begin{bmatrix}-500 & -25\\ 5 & -2\end{bmatrix}$</span>. Özdeğerler: <span class="inline-math">$\det(sI-A)=(s+500)(s+2)+125=s^2+502s+1125$</span> → yaklaşık <span class="inline-math">$-497{,}8$</span> ve <span class="inline-math">$-2{,}26$</span>. Elektriksel kutup çok hızlı, mekanik kutup baskın (<span class="inline-math">$\tau_m\approx0{,}44\ \mathrm{s}$</span>).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Kontrol edilebilirlik ve gözlenebilirlik</h4>
  <ol>
    <li><span class="inline-math">$A=\begin{bmatrix}0&1&0\\0&0&1\\-6&-11&-6\end{bmatrix}$</span>, <span class="inline-math">$B=[0,0,1]^T$</span>, <span class="inline-math">$C=[1,0,0]$</span>.</li>
    <li>Wc: <span class="inline-math">$B=[0,0,1]^T$</span>, <span class="inline-math">$AB=[0,1,-6]^T$</span>, <span class="inline-math">$A^2B=[1,-6,25]^T$</span>. <span class="inline-math">$W_c=\begin{bmatrix}0&0&1\\0&1&-6\\1&-6&25\end{bmatrix}$</span>, <span class="inline-math">$\det W_c=-1\neq0$</span> → kontrol edilebilir.</li>
    <li>Wo satırları: <span class="inline-math">$C=[1,0,0]$</span>, <span class="inline-math">$CA=[0,1,0]$</span>, <span class="inline-math">$CA^2=[0,0,1]$</span> → <span class="inline-math">$W_o=I$</span>, <span class="inline-math">$\det W_o=1$</span> → gözlenebilir.</li>
    <li>Kontrolör kanonik sistemde hem <span class="inline-math">$W_c$</span> hem <span class="inline-math">$W_o$</span>’in tersinir olması tesadüf değildir; katsayılar (<span class="inline-math">$-6,-11,-6$</span>) bu özelliği garanti eder. <span class="inline-math">$B=[0,1,0]^T$</span> olsaydı <span class="inline-math">$W_c$</span>’nin ilk iki sütunu aynı kalırdı? <span class="inline-math">$AB=[1,0,-11]^T$</span>, <span class="inline-math">$A^2B=[0,1,-6]^T$</span>; bu durumda da tam rank çıkar. Kontrol edilemeyen klasik örnek <span class="inline-math">$B=[0,0,0]^T$</span> veya blok ayrık sistemde giriş almayan moddur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Ackermann ile kutup atama</h4>
  <ol>
    <li>Aynı <span class="inline-math">$A,B$</span> için istenen kapalı çevrim kutupları <span class="inline-math">$-1{,}4\pm j1{,}428$</span> (<span class="inline-math">$\zeta=0{,}7$</span>, <span class="inline-math">$\omega_n=2$</span>) ve <span class="inline-math">$-4$</span>.</li>
    <li>İstenen polinom: <span class="inline-math">$(s^2+2{,}8s+4)(s+4)=s^3+6{,}8s^2+15{,}2s+16$</span>.</li>
    <li>Kontrolör kanonik biçimde kapalı çevrim <span class="inline-math">$A-BK$</span>’nin son satırı <span class="inline-math">$[-6-k_1,\,-11-k_2,\,-6-k_3]$</span> olur; katsayıları eşitleyince <span class="inline-math">$k_1=16-6=10$</span>, <span class="inline-math">$k_2=15{,}2-11=4{,}2$</span>, <span class="inline-math">$k_3=6{,}8-6=0{,}8$</span>.</li>
    <li>Ackermann formülü <span class="inline-math">$K=[0\;0\;1]W_c^{-1}\varphi(A)$</span> aynı sonucu verir: <span class="inline-math">$K=[10\;\;4{,}2\;\;0{,}8]$</span>. Başlangıç <span class="inline-math">$x(0)=[0{,}4,0,0]^T$</span> için <span class="inline-math">$u(0)=-Kx(0)=-4{,}0$</span>’dir; tepe kontrol işareti bu büyüklüktedir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — LQR ile çift integratör</h4>
  <ol>
    <li><span class="inline-math">$A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$</span>, <span class="inline-math">$B=[0,1]^T$</span>, <span class="inline-math">$Q=\mathrm{diag}(q_1,q_2)$</span>, <span class="inline-math">$R=r$</span>.</li>
    <li>CARE: <span class="inline-math">$A^TP+PA-PBR^{-1}B^TP+Q=0$</span>. <span class="inline-math">$P=\begin{bmatrix}p_{11}&p_{12}\\p_{12}&p_{22}\end{bmatrix}$</span> yazılınca: <span class="inline-math">$q_1-p_{12}^2/r=0\Rightarrow p_{12}=\sqrt{q_1r}$</span>; <span class="inline-math">$p_{11}=p_{12}p_{22}/r$</span>; <span class="inline-math">$p_{22}=\sqrt{r(2p_{12}+q_2)}$</span>.</li>
    <li><span class="inline-math">$K=R^{-1}B^TP=[p_{12}/r,\;p_{22}/r]$</span>. <span class="inline-math">$Q=\mathrm{diag}(4,1)$</span>, <span class="inline-math">$R=1$</span> için <span class="inline-math">$p_{12}=2$</span>, <span class="inline-math">$p_{22}=\sqrt{1\cdot(4+1)}=\sqrt5$</span> → <span class="inline-math">$K=[2,\;2{,}236]$</span>.</li>
    <li>Kapalı çevrim: <span class="inline-math">$A-BK=\begin{bmatrix}0&1\\-2&-2{,}236\end{bmatrix}$</span>, karakteristik <span class="inline-math">$s^2+2{,}236s+2$</span> → <span class="inline-math">$\omega_n=\sqrt2=1{,}414$</span>, <span class="inline-math">$\zeta=2{,}236/(2\sqrt2)=0{,}791$</span> (aşma ≈ %1,8).</li>
    <li><span class="inline-math">$R$</span>’yi 4’e çıkarın: <span class="inline-math">$p_{12}=\sqrt{4\cdot4}=4$</span>, <span class="inline-math">$K=[4/4,\;\sqrt{4(8+1)}/4]=[1,\;1{,}5]$</span>; kapalı çevrim <span class="inline-math">$s^2+1{,}5s+1$</span> (<span class="inline-math">$\omega_n=1$</span>, <span class="inline-math">$\zeta=0{,}75$</span>) — daha yavaş ama %75 daha az kazanç/enerji. Kontrol cezası arttıkça sistem temkinlileşir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Kutup atamayı “kutupları istediğim kadar sola koyayım, ne kadar hızlı o kadar iyi” sanmak. Kutuplar sola gidince kazanç <span class="inline-math">$K$</span> ve ilk anda istenen kontrol işareti büyür; doyum, gürültü ve örnekleme sınırı devreye girer. İkinci hata, Ackermann formülünü kontrolör kanonik olmayan bir sistemde <span class="inline-math">$W_c$</span>’yi hesaba katmadan uygulamaktır. Üçüncüsü, <span class="inline-math">$C$</span> matrisini yanlış seçip gözlenebilirliği bozmak ya da LQR’de <span class="inline-math">$Q,R$</span>’yi boyutsuz/ölçeksiz seçmektir: <span class="inline-math">$Q$</span> durum birimlerinin ters karesi, <span class="inline-math">$R$</span> kontrol biriminin ters karesi ölçeğindedir (Bryson).
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Gerçek denetleyici bütün durumları ölçemez; <span class="inline-math">$u=-K\hat x$</span> kullanılır ve ayrılma ilkesi gereği <span class="inline-math">$K$</span> ile <span class="inline-math">$L$</span> ayrı tasarlanır. Ancak doyum ve gecikme gibi etkiler bu ayrılmayı bozar: gözlemci doyum sırasında modeli yanlış besleyebilir, bu yüzden gözlemciye de ölçülen girişi (doymuş <span class="inline-math">$u$</span>’yu) vermek gerekir. Apollo’dan modern İHA’lara kadar durum uzayı tasarımı; kontrol edilebilirlik, gözlenebilirlik ve sayısal koşullanma (Wc’nin koşul sayısı) kontrolleriyle sahaya iner.
</div>
`;
