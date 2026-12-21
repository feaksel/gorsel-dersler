export default String.raw`
<h3>Adaptif dünyaya giriş</h3>
<p>Klasik filtre tasarımı sistemin istatistiklerini önceden bilmemizi gerektirir. Oysa akustik ortam, telefon hattı veya kablosuz kanal zamanla değişir. Adaptif filtre, katsayı vektörünü $\mathbf w[n]$ her örnekte hata sinyaline bakarak günceller. Amaç ortalama kare hatayı (MSE) en aza indirmektir: $J(\mathbf w)=E\{e^2[n]\}$, $e[n]=d[n]-\mathbf w^T\mathbf x[n]$. Bu maliyet fonksiyonu $\mathbf w$’de ikinci dereceden bir kasedir:</p>

<div class="fcard">
  <span class="flabel">WIENER ÇÖZÜMÜ & LMS</span>
  <div class="fmath">$$J(\mathbf w)=\sigma_d^2-2\mathbf w^T\mathbf p+\mathbf w^T\mathbf R\mathbf w,\qquad \mathbf w^*=\mathbf R^{-1}\mathbf p,\qquad J_{\min}=\sigma_d^2-\mathbf p^T\mathbf R^{-1}\mathbf p$$$$\text{LMS: }\mathbf w[n+1]=\mathbf w[n]+2\mu\,e[n]\mathbf x[n],\qquad 0<\mu<\frac{1}{\lambda_{\max}}$$</div>
  <p>$\mathbf R=E\{\mathbf x\mathbf x^T\}$ giriş otokorelasyon matrisi, $\mathbf p=E\{\mathbf x d[n]\}$ çapraz korelasyon vektörüdür. LMS, $\nabla J=-2\mathbf p+2\mathbf R\mathbf w$ gradyanının anlık kestirimi $-2e[n]\mathbf x[n]$ doğrultusunda ilerler. Kararlılık sınırı $2/\lambda_{\max}$’tır; yakınsama için $0<\mu<1/\lambda_{\max}$ önerilir. Küçük $\mu$ için artık hata (misadjustment) $M\approx\frac{\mu}{2}\operatorname{tr}(\mathbf R)$ ve toplam fazla MSE $\approx M J_{\min}$’dir.</p>
</div>

<h3>NLMS ve pratik kararlar</h3>
<p>LMS’in yakınsama hızı giriş gücüne bağlıdır: $\mathbf R$’nin öz değerleri büyürse aynı $\mu$ için adım büyür ve kararsızlık riski doğar. Normalize LMS, adımı giriş vektörünün anlık enerjisiyle böler: $\mathbf w[n+1]=\mathbf w[n]+\frac{\mu}{\varepsilon+\|\mathbf x[n]\|^2}e[n]\mathbf x[n]$. Burada $0<\mu<2$ yeterlidir ve yakınsama giriş seviyesinden büyük ölçüde bağımsızdır. $\varepsilon$ küçük pozitif bir düzenlileştirme sabitidir; giriş sıfırken sıfıra bölmeyi engeller. Daha hızlı yakınsama gerektiren ve işlem gücü bol olan uygulamalarda RLS, özdeğer yayılımından bağımsız yakınsama sunar ama karmaşıklığı $O(N^2)$’dir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Tek katsayılı LMS yakınsaması</h4>
  <ol>
    <li>Giriş $x[n]$ beyaz gürültü, varyansı $\sigma_x^2=1$; bilinmeyen kazanç $w_0=2$; $d[n]=2x[n]+v[n]$, $v$ gürültüsü $\sigma_v^2=0{,}01$. Burada $R=1$, $p=2$, $w^*=2$, $J_{\min}=0{,}01$.</li>
    <li>Yakınsama için $\mu<1/R=1$; $\mu=0{,}01$ seçelim. Beklenen hata $\xi[n]=\mathbb E\{e^2[n]\}=J_{\min}+(w[n]-w^*)^2R$.</li>
    <li>Başlangıç $w[0]=0$: başlangıç MSE’si $0{,}01+4=4{,}01$. Beklenti yaklaşık $(1-2\mu R)^n=(0{,}98)^n$ ile söner; $n=200$’de kalan hata payı $0{,}98^{200}\approx0{,}018$, yani $J\approx0{,}01+4\cdot0{,}018=0{,}082$.</li>
    <li>Artık hata $M\approx\frac{\mu}{2}\operatorname{tr}(R)=0{,}005$; toplam fazla MSE $0{,}005\cdot0{,}01$ çok küçük. $\mu$’yü 0,5 yaparsak yakınsama hızlanır ama $M\approx0{,}25$ ile gürültü tabanı belirgin yükselir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — İki katsayılı Wiener çözümü</h4>
  <ol>
    <li>$\mathbf R=\begin{bmatrix}1&0{,}5\\0{,}5&1\end{bmatrix}$, $\mathbf p=\begin{bmatrix}1\\0{,}2\end{bmatrix}$ olsun. Determinant $1-0{,}25=0{,}75$.</li>
    <li>$\mathbf R^{-1}=\frac{1}{0{,}75}\begin{bmatrix}1&-0{,}5\\-0{,}5&1\end{bmatrix}=\begin{bmatrix}1{,}333&-0{,}667\\-0{,}667&1{,}333\end{bmatrix}$.</li>
    <li>$\mathbf w^*=\mathbf R^{-1}\mathbf p=\begin{bmatrix}1{,}333-0{,}133\\-0{,}667+0{,}267\end{bmatrix}=\begin{bmatrix}1{,}2\\-0{,}4\end{bmatrix}$. $\sigma_d^2=3$ ise $J_{\min}=3-\mathbf p^T\mathbf w^*=3-(1\cdot1{,}2+0{,}2\cdot(-0{,}4))=3-1{,}12=1{,}88$.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — NLMS adımı</h4>
  <ol>
    <li>İki katsayılı filtre $\mathbf w=[0{,}5; -0{,}2]$, giriş $\mathbf x[n]=[1; 0{,}5]$, istenen $d[n]=0{,}9$ olsun. Çıkış $y=0{,}5\cdot1+(-0{,}2)\cdot0{,}5=0{,}4$; hata $e=0{,}9-0{,}4=0{,}5$.</li>
    <li>$\|\mathbf x\|^2=1+0{,}25=1{,}25$; $\varepsilon=10^{-6}$ ihmal edilir. $\mu=0{,}5$ için güncelleme: $\Delta\mathbf w=0{,}5\cdot0{,}5/1{,}25\cdot[1;0{,}5]=0{,}2\cdot[1;0{,}5]=[0{,}2;0{,}1]$. Yeni $\mathbf w=[0{,}7;-0{,}1]$.</li>
    <li>Yeni çıkış $0{,}7-0{,}05=0{,}65$, hata $0{,}25$’e düştü. Aynı giriş gücü 100 katına çıksaydı NLMS bölme sayesinde adım büyüklüğü değişmeyecekti (LMS’de 100 kat büyür ve kararsızlaşırdı).</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> LMS’te $\mu$’yi yalnızca “küçük olsun” diye seçip giriş gücünü hesaba katmamak, güçlü sinyalde ıraksamaya yol açar; $\mu<1/\lambda_{\max}$ koşulunu her zaman $\mathbf R$’nin en büyük öz değerine göre denetleyin. İkinci hata, gürültü gidericide referans sensörün yararlı sinyali de içermesine göz yummaktır; referansta yararlı sinyal varsa adaptif filtre onu da siler (sinyal iptali). Üçüncü hata, öğrenme eğrisini tek bir denemenin MSE’siyle çizmektir; MSE eğrisi birçok bağımsız gerçeklemenin ortalamasıdır. Dördüncüsü, eko iptalinde çift konuşma dedektörünü atlayıp güncellemeyi her zaman açık bırakmaktır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Gerçek bir hoparlör-mikrofon eko iptalcisinde filtre uzunluğu oda yankı süresiyle ($T_{60}$) belirlenir: 48 kHz’de 200 ms yankı için 9600 katsayı gerekir. Bu yüzden üretim sistemleri önce frekans alanında (blok LMS / PBFDAF) çalışır ve çift konuşma dedektörü, NLP (doğrusal olmayan işlemci) ve rahat gürültü üreteciyle birlikte gelir. Kulaklık aktif gürültü engellemede ise gürültü 1 kHz altında baskın olduğundan 32–128 katsayılı NLMS saniyede binlerce kez güncellenebilir; gecikme 1 ms altında tutulmalıdır.
</div>

<p><strong>Kaynaklar:</strong> Widrow, B. &amp; Stearns, S. D. (1985), <em>Adaptive Signal Processing</em>; Haykin, S. (2014), <em>Adaptive Filter Theory</em> (5. baskı); Wiener, N. (1949), <em>The Extrapolation, Interpolation, and Smoothing of Stationary Time Series</em>; ITU-T G.168 (eko iptalci testleri); 3GPP TS 26.131/132 (terminal akustik testleri).</p>
`;
