export default String.raw`
<h3>Olasılık dili: rastgele değişken, yoğunluk ve Gauss dağılımı</h3>
<p>Navigasyon problemleri deterministik değildir: ölçümler gürültülüdür, modeller eksiktir ve gelecek öngörülemez. Bu nedenle durum ve ölçümler rastgele değişken olarak modellenir. Bir Gauss dağılımı $\mathcal N(\mu,\sigma^2)$ iki parametreyle tamamen belirlenir:</p>
<div class="fcard">
  <span class="flabel">GAUSS YOĞUNLUĞU</span>
  <div class="fmath">$$p(x)=\frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right),\qquad \Pr(|x-\mu|\le k\sigma)=\operatorname{erf}\!\left(\frac{k}{\sqrt2}\right)$$</div>
  <p>$k=1$ için $\%68{,}27$, $k=2$ için $\%95{,}45$, $k=3$ için $\%99{,}73$ elde edilir. Çok boyutlu Gauss dağılımı ortalama vektörü $\boldsymbol\mu$ ve kovaryans matrisi $\mathbf P$ ile ifade edilir: $p(\mathbf x)=\frac{1}{(2\pi)^{n/2}|\mathbf P|^{1/2}}\exp\!\big(-\tfrac12(\mathbf x-\boldsymbol\mu)^{\mathsf T}\mathbf P^{-1}(\mathbf x-\boldsymbol\mu)\big)$.</p>
</div>
<p>İki boyutlu bir kovaryans elipsi, $\mathbf P$’nin öz ayrışımıyla çizilir. $\mathbf P\mathbf v_i=\lambda_i\mathbf v_i$ ise yarı eksenler $\sqrt{\lambda_i}$ ve yönler $\mathbf v_i$’dir. Dikkat: 1B’de $\pm1\sigma$ olasılığın %68’ini içerirken 2B’de Mahalanobis yarıçapı 1 olan elipsin içi $\Pr(r^2\le1)=1-e^{-1/2}\approx\%39{,}35$’tir. %95 güven elipsi için yarıçaplar $k=\sqrt{\chi^2_{2,0.95}}=\sqrt{5{,}991}\approx2{,}447$ ile çarpılır.</p>

<h3>Bayes kuralı ve Gauss çarpımı</h3>
<div class="fcard">
  <span class="flabel">BAYES VE GAUSS GÜNCELLEMESİ</span>
  <div class="fmath">$$p(\mathbf x\mid\mathbf z)=\frac{p(\mathbf z\mid\mathbf x)\,p(\mathbf x)}{p(\mathbf z)}\propto\underbrace{p(\mathbf z\mid\mathbf x)}_{\text{olabilirlik}}\underbrace{p(\mathbf x)}_{\text{önsel}}$$</div>
  <div class="fmath">$$\mathbf P^{-1}=\mathbf P_0^{-1}+\mathbf R^{-1}\ \text{(bilgi toplanır)},\qquad \hat{\mathbf x}=\mathbf P\left(\mathbf P_0^{-1}\boldsymbol\mu_0+\mathbf R^{-1}\mathbf z\right)$$</div>
  <p>1B Gauss durumunda bu ifadeler tanıdık ağırlıklı ortalamaya indirgenir: $\hat x=\mu_0+K(z-\mu_0)$, $K=\sigma_0^2/(\sigma_0^2+\sigma_z^2)$, $\sigma_{\text{sonsal}}^2=(1-K)\sigma_0^2$. Kalman filtresinin düzeltme adımı tam olarak bu formülün matris versiyonudur; bu yüzden Kalman filtresi “önceki inanç ile yeni ölçümün Bayesçi birleşimi” olarak okunmalıdır.</p>
</div>

<h3>Kestiriciler: en küçük kareler, MLE, MAP ve MMSE</h3>
<table>
  <thead><tr><th>Kestirici</th><th>Amaç</th><th>Doğrusal Gauss karşılığı</th></tr></thead>
  <tbody>
    <tr><td>En küçük kareler (LS)</td><td>$\min\sum(z_i-h_i(x))^2$</td><td>Ağırlıksız ölçümlerde MLE ile aynı</td></tr>
    <tr><td>En çok olabilirlik (MLE)</td><td>$\max p(z\mid x)$</td><td>Gauss gürültüde ağırlıklı LS; önsel yok</td></tr>
    <tr><td>MAP</td><td>$\max p(x\mid z)$</td><td>Önsel + ölçüm; Gauss’ta sonsal ortalama</td></tr>
    <tr><td>MMSE</td><td>$\min\mathbb E\|\hat x-x\|^2$</td><td>Sonsal ortalama $\mathbb E[x\mid z]$</td></tr>
  </tbody>
</table>
<p>Doğrusal Gauss modelde dördü de aynı sonucu verir; doğrusal olmayan veya Gauss olmayan durumlarda ayrışırlar. Örneğin çok modlu bir sonsalda MAP tek bir tepe seçerken MMSE iki modun ortasına düşebilir. Kalman filtresi doğrusal Gauss varsayımı altında bu dört yaklaşımın ortak kesişimidir.</p>

<h3>Durum uzayı, kovaryans taşıma ve gürültü matrisleri</h3>
<p>Dinamik sistem $\mathbf x_{k+1}=\mathbf F_k\mathbf x_k+\mathbf B_k\mathbf u_k+\mathbf w_k$ ve $\mathbf z_k=\mathbf H_k\mathbf x_k+\mathbf v_k$ denklemleriyle tanımlanır. Gürültüler bağımsız, sıfır ortalamalı ve $\mathbf Q_k,\mathbf R_k$ kovaryanslıdır. Kovaryans $\mathbf P_{k+1}^-=\mathbf F_k\mathbf P_k\mathbf F_k^{\mathsf T}+\mathbf Q_k$ ile taşınır. $\mathbf F\mathbf P\mathbf F^{\mathsf T}$ terimi belirsizliği döndürür ve gerer; $\mathbf Q$ ise modelin ihmal ettiği etkilerin (örneğin sabit hız modelinde ivme değişimleri) belirsizliğini ekler.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Gauss aralıkları ve 2B elips</h4>
  <ol>
    <li>1B’de $\mu=12$ m, $\sigma=2$ m ise $[10,14]$ m aralığı $\%68{,}27$, $[8,16]$ m $\%95{,}45$, $[6,18]$ m $\%99{,}73$ olasılık taşır.</li>
    <li>2B’de aynı $\sigma$ ile dairesel kovaryans $\mathbf P=\sigma^2\mathbf I$ için 1σ elipsi yarıçapı 2 m olup alan olasılığı yalnızca $\%39{,}35$’tir.</li>
    <li>%95 güven elipsi yarıçapı $2{,}447\times2=4{,}89$ m olur. Raporlarda “1σ elips” yerine “%95 güven elipsi” yazmak, kullanıcıların belirsizliği yanlış yorumlamasını engeller.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Gauss çarpımıyla Kalman düzeltmesi</h4>
  <ol>
    <li>Önsel: $\mu_0=0$ m, $\sigma_0^2=100$ m². Ölçüm: $z=10$ m, $\sigma_z^2=4$ m².</li>
    <li>Kazanç $K=\dfrac{100}{100+4}=0{,}96154$.</li>
    <li>Sonsal ortalama $\hat x=0+0{,}96154\times(10-0)=9{,}6154$ m.</li>
    <li>Sonsal varyans $\sigma^2=(1-K)\times100=3{,}8462$ m², yani $\sigma=1{,}961$ m. Ölçüm tek başına 2 m belirsizlik taşırken iki kaynağın birleşmesi 1,96 m’ye inmiştir; çünkü önsel de az da olsa bilgi taşır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kovaryans matrisinin öz ayrışımı</h4>
  <ol>
    <li>$\mathbf P=\begin{bmatrix}100&48\\48&64\end{bmatrix}$ m² olsun. İz $=164$, determinant $=6400-2304=4096$.</li>
    <li>Öz değerler $\lambda_{1,2}=\dfrac{164}{2}\pm\sqrt{82^2-4096}=82\pm51{,}26$; $\lambda_1=133{,}26$, $\lambda_2=30{,}74$ m².</li>
    <li>Yarı eksenler $\sqrt{\lambda_1}=11{,}54$ m ve $\sqrt{\lambda_2}=5{,}54$ m. Korelasyon $\rho=48/(10\times8)=0{,}60$.</li>
    <li>Uzun eksenin açısı $\vartheta=\tfrac12\operatorname{atan2}(2\times48,\ 100-64)=\tfrac12\times69{,}44^\circ=34{,}72^\circ$’dir. Elips kuzeydoğu-güneybatı yönünde uzanır; ölçüm güncellemesi bu yönde kısaltıp enine daraltır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Varyans ile standart sapmayı karıştırmak ($P=4$ m² iken $\sigma=2$ m’dir; $R$’ye 2 yazmak gürültüyü dört kat küçük varsaymaya yol açar). İkinci yaygın hata 2B elipsin %68 içerdiğini sanmaktır; doğrusu %39,3’tür. Üçüncüsü, kovaryans matrisinin köşegen dışı terimlerini ihmal etmek (bağımsız eksenler varsaymak) ve korelasyonlu belirsizliği yanlış kestirmektir. Dördüncüsü ise Bayes’te olabilirlik ile önseli karıştırıp ölçüm gürültüsünü modele, model belirsizliğini sensöre yazmaktır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir kestirim raporu hazırlarken her zaman şu dördünü birlikte yazın: kestirim değeri, belirsizlik (kovaryans veya standart sapmalar), güven düzeyi (1σ mı %95 mi) ve korelasyon yapısı. Test verisinde kestirim hatasının bildirilen kovaryansla tutarlı olup olmadığını (NIS/NEES) kontrol edin; aşırı özgüvenli sistemler (bildirilen $\sigma$’nın gerçek hatadan küçük olması) sahada en tehlikeli olanlardır.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>S. M. Kay, <em>Fundamentals of Statistical Signal Processing: Estimation Theory</em>, Prentice Hall, 1993.</li>
  <li>Y. Bar-Shalom, X. R. Li &amp; T. Kirubarajan, <em>Estimation with Applications to Tracking and Navigation</em>, Wiley, 2001.</li>
  <li>S. Thrun, W. Burgard &amp; D. Fox, <em>Probabilistic Robotics</em>, MIT Press, 2005 — bölüm 2–3.</li>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, bölüm 3, Artech House, 2013.</li>
</ul>
`;
