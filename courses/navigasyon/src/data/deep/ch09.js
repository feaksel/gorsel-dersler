export default String.raw`
<h3>Kalman filtresi: iki Gauss’un çarpımından özyinelemeli kestirime</h3>
<p>Kalman filtresi, doğrusal Gauss bir dinamik sistemde durumun koşullu dağılımını (ortalama ve kovaryans) özyinelemeli olarak güncelleyen en iyi (minimum varyanslı) kestiricidir. Sezgisel çıkış noktası tek boyutlu Gauss çarpımıdır: önsel $\mathcal N(\mu^-,P^-)$ ile ölçüm $\mathcal N(z,R)$ çarpıldığında yeni ortalama $\mu=\mu^-+K(z-\mu^-)$ ve yeni varyans $P=(1-K)P^-$ olur; burada $K=P^-/(P^-+R)$. Kalman’ın bütün matris cebiri bu tek satırın çok boyutlu genellemesidir.</p>

<div class="fcard">
  <span class="flabel">KALMAN DENKLEMLERİ (DOĞRUSAL)</span>
  <div class="fmath">$$\textbf{Tahmin:}\quad \hat{\mathbf x}_k^-=\mathbf F_{k-1}\hat{\mathbf x}_{k-1}+\mathbf B_{k-1}\mathbf u_{k-1},\qquad
  \mathbf P_k^-=\mathbf F_{k-1}\mathbf P_{k-1}\mathbf F_{k-1}^{\mathsf T}+\mathbf Q_{k-1}$$</div>
  <div class="fmath">$$\textbf{Düzeltme:}\quad \mathbf y_k=\mathbf z_k-\mathbf H_k\hat{\mathbf x}_k^-,\qquad
  \mathbf S_k=\mathbf H_k\mathbf P_k^-\mathbf H_k^{\mathsf T}+\mathbf R_k,\qquad
  \mathbf K_k=\mathbf P_k^-\mathbf H_k^{\mathsf T}\mathbf S_k^{-1}$$</div>
  <div class="fmath">$$\hat{\mathbf x}_k=\hat{\mathbf x}_k^-+\mathbf K_k\mathbf y_k,\qquad
  \mathbf P_k=(\mathbf I-\mathbf K_k\mathbf H_k)\mathbf P_k^-$$</div>
  <p>Sayısal uygulamada kovaryans için Joseph formu tercih edilir: $\mathbf P_k=(\mathbf I-\mathbf K\mathbf H)\mathbf P^-\,(\mathbf I-\mathbf K\mathbf H)^{\mathsf T}+\mathbf K\mathbf R\mathbf K^{\mathsf T}$. Bu form simetrinin ve pozitif tanımlılığın yuvarlama hatalarına rağmen korunmasına yardımcı olur.</p>
</div>

<h3>Yenilik, kazanç ve kovaryansın anlamı</h3>
<p><strong>Yenilik</strong> $\mathbf y_k=\mathbf z_k-\mathbf H\hat{\mathbf x}_k^-$ ölçümün tahmine kattığı yeni bilgidir. Sıfır ortalamalı ve $\mathbf S_k$ kovaryanslı olmalıdır; sistematik işaretli yenilikler model veya kalibrasyon hatasına işaret eder. <strong>Kazanç</strong> $\mathbf K$ tahmin ile ölçüm arasındaki ağırlıktır: $\mathbf P^-$ büyükse ya da $\mathbf R$ küçükse kazanç büyür ve filtre ölçüme daha çok kayar. <strong>Kovaryans</strong> ise kestirimin belirsizliğidir; tahmin adımı onu büyütür ve döndürür, düzeltme adımı küçültür.</p>
<p>Ölçüm uzayında <strong>NIS</strong> (Normalized Innovation Squared) $=\mathbf y^{\mathsf T}\mathbf S^{-1}\mathbf y$ ile hesaplanır; $m$ boyutlu ölçüm için tutarlı bir filtrede beklenen değeri $m$’dir. Durum uzayında <strong>NEES</strong> $=(\hat{\mathbf x}-\mathbf x)^{\mathsf T}\mathbf P^{-1}(\hat{\mathbf x}-\mathbf x)$ beklenen değeri durum boyutu $n$’dir. Bu istatistikler filtrenin özgüveninin haklı olup olmadığını ölçer.</p>

<h3>Q ve R seçimi: filtrenin özgüven ayarı</h3>
<table>
  <thead><tr><th>Parametre</th><th>Temsil ettiği</th><th>Etkisi</th><th>Seçim yolu</th></tr></thead>
  <tbody>
    <tr><td>$\mathbf Q$</td><td>Model kusuru, ihmal edilen ivmeler</td><td>Q↑ → K↑, hızlı ama gürültülü</td><td>Manevra/ivme gücü veya deneme</td></tr>
    <tr><td>$\mathbf R$</td><td>Sensör gürültüsü</td><td>R↑ → K↓, yumuşak ama gecikmeli</td><td>Durgun veride ölçülen varyans</td></tr>
    <tr><td>$\mathbf P_0$</td><td>Başlangıç belirsizliği</td><td>İlk kazancı belirler</td><td>Önsel bilgi veya geniş değer</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1 — 1B sabit konum: ilk adım</h4>
  <ol>
    <li>Önsel $\hat x_0=0$ m, $P_0=100$ m²; ölçüm $z_1=10$ m, $R=4$ m²; sabit konum modeli için $Q=0$ (bu adımda).</li>
    <li>$P_1^-=100$, $S_1=104$, $K_1=100/104=0{,}96154$, $y_1=10-0=10$ m.</li>
    <li>$\hat x_1=0+0{,}96154\times10=9{,}6154$ m; $P_1=(1-0{,}96154)\times100=3{,}8462$ m² ($\sigma=1{,}961$ m).</li>
    <li>NIS $=y_1^2/S_1=100/104=0{,}9615$; 1 boyutlu ölçüm için beklenen 1’e çok yakındır, yani ölçüm ve önsel belirsizlikleri tutarlıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Kararlı hâl kazancı ve kovaryansı</h4>
  <ol>
    <li>Aynı sistemde süreç gürültüsü $Q=0{,}01$ m² olsun. Kararlı hâlde $P=P^-$ çözümü $P^2+QP-QR=0$’dır.</li>
    <li>$P_\infty=(-0{,}01+\sqrt{0{,}01^2+4\times0{,}01\times4})/2=(-0{,}01+\sqrt{0{,}1601})/2=0{,}19506$ m².</li>
    <li>$P^-=P+Q=0{,}20506$; $S=4{,}20506$; $K_\infty=0{,}20506/4{,}20506=0{,}04877$.</li>
    <li>İlk adımda ölçüme %96 güvenen filtre, kararlı hâlde her ölçümün yalnızca %4,9’unu modele katar; çünkü model belirsizliği artık çok küçüktür. $Q$’yu $0{,}2$’ye çıkarmak $P_\infty\approx0{,}80$ m² ve $K_\infty\approx0{,}20$ yapar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 2B sabit hızda kovaryans taşıma</h4>
  <ol>
    <li>Durum $[x,v_x]^{\mathsf T}$, $\Delta t=1$ s, $\mathbf F=\begin{bmatrix}1&1\\0&1\end{bmatrix}$, $\mathbf Q=q\begin{bmatrix}\Delta t^3/3&\Delta t^2/2\\\Delta t^2/2&\Delta t\end{bmatrix}$ ile $q=0{,}1$ m²/s³ alınsın.</li>
    <li>Başlangıç $\mathbf P_0=\operatorname{diag}(4,1)$ m²/(m²/s²) olsun. $\mathbf F\mathbf P_0\mathbf F^{\mathsf T}=\begin{bmatrix}5&1\\1&1\end{bmatrix}$.</li>
    <li>$\mathbf Q=0{,}1\begin{bmatrix}1/3&1/2\\1/2&1\end{bmatrix}=\begin{bmatrix}0{,}0333&0{,}05\\0{,}05&0{,}1\end{bmatrix}$ eklenince $\mathbf P_1=\begin{bmatrix}5{,}0333&1{,}05\\1{,}05&1{,}1\end{bmatrix}$ olur.</li>
    <li>Konum varyansı 4’ten 5,03’e yükseldi ve hız-konum kovaryansı 1,05 ile pozitif korelasyon oluştu: hızdaki belirsizlik konuma yansıdı. Bir sonraki adımda bu korelasyon konum varyansını daha da hızlı büyütecektir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> $\mathbf Q$ ve $\mathbf R$’yi birbirine karıştırmak ya da “daha küçük $R$ daha iyi doğruluk verir” diye düşünmek. $R$ gerçek ölçüm gürültüsünden küçük seçilirse kazanç aşırı büyür, filtre gürültüyü ve çoklu yol sıçramalarını gerçek sanar; kovaryans olduğundan küçük görünür ve NIS testi başarısız olur. Ölçüm modeli $\mathbf z=\mathbf H\mathbf x$ ise $\mathbf R$’nin birimi ölçüm biriminin karesidir (m², (°)² gibi); durum birimleriyle karıştırmak boyut hatasına yol açar. Ayrıca $\mathbf P=(\mathbf I-\mathbf K\mathbf H)\mathbf P^-$ güncellemesini her adımda simetrikleştirmemek ($\mathbf P\leftarrow\tfrac12(\mathbf P+\mathbf P^{\mathsf T})$) sayısal bozulmaya neden olur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Kalman filtresini sahada ayarlarken: (1) durgun veride $\mathbf R$’yi ölçün, (2) manevra verisinde yenilik dizisini kaydedin, (3) ortalama NIS’in ölçüm boyutuna yakın olup olmadığına bakın; sürekli büyükse $\mathbf R$’yi büyütün veya $\mathbf Q$’yu artırın, (4) kesinti sonrası ilk güncellemede yenilik vektörünün beklenen $2\sigma$ sınırında kalmasını kontrol edin, (5) çok büyük yenilikleri tek başına reddetmek yerine $\mathbf R$’yi geçici büyütün (robust gate). Tüm bu kayıtları filtre parametreleriyle sürümleyin.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>R. E. Kalman, “A New Approach to Linear Filtering and Prediction Problems”, <em>Trans. ASME J. Basic Engineering</em>, 82(1):35–45, 1960.</li>
  <li>R. G. Brown &amp; P. Y. C. Hwang, <em>Introduction to Random Signals and Applied Kalman Filtering</em>, 4. baskı, Wiley, 2012.</li>
  <li>Y. Bar-Shalom, X. R. Li &amp; T. Kirubarajan, <em>Estimation with Applications to Tracking and Navigation</em>, Wiley, 2001.</li>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, bölüm 3 ve 9, Artech House, 2013.</li>
</ul>
`;
