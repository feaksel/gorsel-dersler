export default String.raw`
<h3>Ölçemediğinizi modele emanet edin</h3>
<p>Durum geri beslemesi <span class="inline-math">$u=-Kx$</span> bütün durumları ister; oysa sensörler sınırlıdır. Sayısal türev <span class="inline-math">$\hat\omega[k]=(y[k]-y[k-1])/T</span> gürültüyü <span class="inline-math">$1/T$</span> katsayısıyla büyütür. Gözlemci, sistem modelini ve ölçülen girişi kullanarak durumların tamamı için filtrelenmiş bir kestirim üretir.</p>
<div class="fcard">
  <span class="flabel">Luenberger gözlemcisi ve hata dinamiği</span>
  <div class="fmath">$$\dot{\hat x}=A\hat x+Bu+L(y-C\hat x),\qquad e=\hat x-x\;\Rightarrow\;\dot e=(A-LC)e$$</div>
  <p>Ölçüm farkı <span class="inline-math">$y-C\hat x$</span> <em>yenilik</em> (residual/innovation) olarak <span class="inline-math">$L$</span> kazancıyla geri beslenir. <span class="inline-math">$A-LC$</span>’nin özdeğerleri sol yarı düzleme yerleştirilirse kestirim hatası dış girişlerden bağımsız olarak söner. <span class="inline-math">$L$</span>’yi bulmak, <span class="inline-math">$(A^T,C^T)$</span> çifti için kutup atamayla aynı problemdir — buna <em>dualite</em> denir.</p>
</div>
<div class="fcard">
  <span class="flabel">Kalman filtresi — özyinelemeli olasılıksal kestirim</span>
  <div class="fmath">$$\begin{aligned}\text{Öngörü:}\quad & \hat x^-_k=F\hat x_{k-1}+Bu_{k-1}, & P^-_k=FP_{k-1}F^T+Q\\ \text{Düzeltme:}\quad & K_k=P^-_kC^T(CP^-_kC^T+R)^{-1}, & \hat x_k=\hat x^-_k+K_k(y_k-C\hat x^-_k)\\ & P_k=(I-K_kC)P^-_k\end{aligned}$$</div>
  <p>Kalman kazancı <span class="inline-math">$K_k$</span> iki belirsizliği tartar: <span class="inline-math">$P^-$</span> (model/öngörü belirsizliği) ve <span class="inline-math">$R$</span> (ölçüm gürültüsü). <span class="inline-math">$R$</span> büyükse <span class="inline-math">$K$</span> küçülür, filtre modele güvenir; <span class="inline-math">$Q$</span> büyükse <span class="inline-math">$K$</span> büyür, filtre ölçüme koşar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Luenberger kazancı (çift integratör)</h4>
  <ol>
    <li><span class="inline-math">$A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$</span>, <span class="inline-math">$C=[1,0]$</span>, <span class="inline-math">$L=[l_1,l_2]^T$</span>.</li>
    <li><span class="inline-math">$A-LC=\begin{bmatrix}-l_1&1\\-l_2&0\end{bmatrix}$</span>, karakteristik <span class="inline-math">$s^2+l_1s+l_2$</span>.</li>
    <li>İki kutbu <span class="inline-math">$-p$</span>’de çakıştırmak için <span class="inline-math">$(s+p)^2=s^2+2ps+p^2$</span> → <span class="inline-math">$l_1=2p$</span>, <span class="inline-math">$l_2=p^2$</span>.</li>
    <li><span class="inline-math">$p=5$</span> için <span class="inline-math">$L=[10,25]^T$</span>; hata <span class="inline-math">$e(t)=(c_1+c_2t)e^{-5t}$</span> ile söner. <span class="inline-math">$p=15$</span> seçilirse hata 3 kat hızlı söner ama <span class="inline-math">$L$</span> 3 ile 9 kat büyür ve aynı büyütme ölçüm gürültüsüne uygulanır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Ayrık gözlemci kazancı (lab tesisi)</h4>
  <ol>
    <li>Ders laboratuvarındaki ayrık tesis: <span class="inline-math">$A_d=\begin{bmatrix}0{,}99507&0{,}09786\\-0{,}09786&0{,}9560\end{bmatrix}$</span>, <span class="inline-math">$C=[1,0]$</span>, <span class="inline-math">$T=0{,}1\ \mathrm{s}$</span>.</li>
    <li>Gözlemci kutbu sürekli <span class="inline-math">$p=10\ \mathrm{rad/s}$</span> → ayrık kutup <span class="inline-math">$z=e^{-pT}=e^{-1}=0{,}3679$</span> (çift).</li>
    <li><span class="inline-math">$l_1=a_{11}+a_{22}-2z=0{,}99507+0{,}9560-0{,}7358=1{,}2153$</span>.</li>
    <li><div class="fmath">$$l_2=\dfrac{z^2-(a_{11}-l_1)a_{22}+a_{12}a_{21}}{a_{12}}=\dfrac{0{,}1353-(-0{,}2202)(0{,}9560)+0{,}09786(-0{,}09786)}{0{,}09786}\approx3{,}44$$</div>. Hata dinamiği <span class="inline-math">$(A_d-LC)^k$</span> ile her örnekte <span class="inline-math">$|z|=0{,}368$</span> oranında küçülür.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Skaler Kalman filtresi</h4>
  <ol>
    <li>Model <span class="inline-math">$x_{k+1}=0{,}97x_k+w_k$</span>, <span class="inline-math">$Q=0{,}004$</span>, ölçüm <span class="inline-math">$y_k=x_k+v_k$</span>, <span class="inline-math">$R=0{,}03$</span>.</li>
    <li>Durgun durumda <span class="inline-math">$P^-=F^2P+Q$</span> ve <span class="inline-math">$K=P^-/(P^-+R)$</span>, <span class="inline-math">$P=(1-K)P^-$</span>. Yerine koyunca <span class="inline-math">$P^- = F^2\dfrac{P^-R}{P^-+R}+Q$</span> ikinci derece denkleme indirgenir.</li>
    <li>Sayısal çözüm: <span class="inline-math">$P^-\approx0{,}0121$</span>, <span class="inline-math">$K\approx0{,}288$</span>, <span class="inline-math">$P\approx0{,}0086$</span>. Ölçüm gürültüsü standart sapması <span class="inline-math">$\sqrt{0{,}03}=0{,}173$</span> iken kestirim standart sapması <span class="inline-math">$\sqrt{0{,}0086}=0{,}093$</span>’tür: gürültü neredeyse yarıya indi.</li>
    <li><span class="inline-math">$R$</span>’yi 0,25’e çıkarın: <span class="inline-math">$K\approx0{,}0965$</span>’e düşer; ölçüm gürültüsü 0,5 iken kestirim standart sapması <span class="inline-math">$\sqrt{0{,}0241}=0{,}155$</span> olur. Filtre ölçüme daha az güvenir, modelin yavaş sönümü baskın kalır. <span class="inline-math">$R=0{,}6$</span> için <span class="inline-math">$K\approx0{,}056$</span>, <span class="inline-math">$\sigma\approx0{,}184$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Ölçüm gürültüsü neden türevle patlar?</h4>
  <ol>
    <li>Enkoder açısı <span class="inline-math">$y=\theta+n$</span>, gürültü genliği <span class="inline-math">$|n|\le0{,}002\ \mathrm{rad}$</span>, örnekleme <span class="inline-math">$T=0{,}01\ \mathrm{s}$</span>.</li>
    <li>Geri fark türevi: <span class="inline-math">$\hat\omega[k]=(y[k]-y[k-1])/T$</span>. Gürültünün türeve katkısı <span class="inline-math">$2\cdot0{,}002/0{,}01=0{,}4\ \mathrm{rad/s}$</span> sıçramalar!</li>
    <li>Gerçek hız 2 rad/s olsa bile kestirim %20 titreşir; türev terimi bu titreşimi <span class="inline-math">$K_d$</span> ile çarpar, motor uğuldar. <span class="inline-math">$T$</span>’yi 0,1 s’ye çıkarmak gürültüyü 10 kat azaltır ama gecikme ekler.</li>
    <li>Gözlemci bu ikilemi modelle çözer: <span class="inline-math">$p=10$</span> rad/s gözlemcide hata 0,1 s’de söner, gürültü ise <span class="inline-math">$L$</span> üzerinden sınırlı ölçüde geçer. Kalman ise <span class="inline-math">$Q/R$</span> oranına göre optimum dengeyi seçer.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Gözlemci kutuplarını “olabildiğince hızlı” seçmek. Hızlı gözlemci (<span class="inline-math">$L$</span> büyük) model hatasına ve ölçüm gürültüsüne karşı hassastır; ayrık uygulamada örnekleme periyodunun yarısından hızlı kutuplar sayısal olarak anlamsızlaşır ve gürültü <span class="inline-math">$1/T$</span> ile şişer. İkinci hata, Kalman filtresinde <span class="inline-math">$Q$</span> ve <span class="inline-math">$R$</span>’yi ölçü birimlerine dikkat etmeden seçmek: konum (m) ve hız (m/s) aynı ölçekte değildir. Üçüncüsü, yenilik (innovation) dizisini hiç kontrol etmemektir — beyaz ve sıfır ortalamalı olmalıdır; değilse model ya da <span class="inline-math">$Q,R$</span> yanlıştır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Apollo’nun rehberlik bilgisayarında Kalman filtresi, iniş radarı ve atalet ölçüm birimi verilerini birleştirmek için kullanıldı; bugün telefonunuzun pusulası, İHA’nın tutuş kestirimi ve gimbalin açısal hız filtresi aynı denklemlerle çalışır. Gözlemciyi gömülü sisteme koyarken (i) ölçülen girişin doyum sonrası gerçek değerini besleyin, (ii) <span class="inline-math">$y-C\hat x$</span>’i makul sınırlar içinde tutun (sensör arızasında sıfırlayın/reddedin), (iii) kovaryans matrisini simetrik tutun (<span class="inline-math">$P\leftarrow(P+P^T)/2$</span>), (iv) başlangıç belirsizliği <span class="inline-math">$P_0$</span>’ı gerçekçi seçin.
</div>
`;
