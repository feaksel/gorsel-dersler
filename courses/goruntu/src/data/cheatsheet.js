// Ansiklopedi "Filtre & Kernel Föyü" sekmesi — derse özgü hızlı başvuru
export default String.raw`
<h3>Uzamsal çekirdekler (3×3)</h3>
<table>
  <tr><th>Ad</th><th>Çekirdek</th><th>Toplam</th><th>Etki</th></tr>
  <tr><td>Ortalama (kutu)</td><td><span class="inline-math">$\frac{1}{9}[1\,1\,1;\,1\,1\,1;\,1\,1\,1]$</span></td><td>1</td><td>Bulanıklaştırır, gürültüyü azaltır</td></tr>
  <tr><td>Gauss σ≈1</td><td><span class="inline-math">$\frac{1}{16}[1\,2\,1;\,2\,4\,2;\,1\,2\,1]$</span></td><td>1</td><td>Yumuşak, yön bağımsız bulanıklık</td></tr>
  <tr><td>Sobel Gx</td><td><span class="inline-math">$[-1\,0\,1;\,-2\,0\,2;\,-1\,0\,1]$</span></td><td>0</td><td>Yatay gradyan (düşey kenarlar)</td></tr>
  <tr><td>Sobel Gy</td><td><span class="inline-math">$[-1\,-2\,-1;\,0\,0\,0;\,1\,2\,1]$</span></td><td>0</td><td>Düşey gradyan (yatay kenarlar)</td></tr>
  <tr><td>Laplastiyen (4-komşu)</td><td><span class="inline-math">$[0\,1\,0;\,1\,-4\,1;\,0\,1\,0]$</span></td><td>0</td><td>İzotropik kenar/nokta vurgusu</td></tr>
  <tr><td>Laplastiyen (8-komşu)</td><td><span class="inline-math">$[-1\,-1\,-1;\,-1\,8\,-1;\,-1\,-1\,-1]$</span></td><td>0</td><td>Daha güçlü kenar vurgusu</td></tr>
  <tr><td>Keskinleştirme</td><td><span class="inline-math">$[0\,-1\,0;\,-1\,5\,-1;\,0\,-1\,0]$</span></td><td>1</td><td>Merkez + komşulardan çıkarma</td></tr>
  <tr><td>Kabartma</td><td><span class="inline-math">$[-2\,-1\,0;\,-1\,1\,1;\,0\,1\,2]$</span></td><td>1</td><td>Tek yönde rölyef görünümü</td></tr>
</table>
<div class="fcard">
  <span class="flabel">GÜVENLİ KULLANIM KURALI</span>
  <div class="fmath">$$\sum_{i,j} w[i,j]=\begin{cases}1,&\text{parlaklık korunacaksa}\\0,&\text{kenar/türev filtresi}\\1,&\text{keskinleştirme (toplam 1)}\end{cases}$$</div>
  <p>Kenar çekirdeklerinde negatif değerler çıkışı 0–255 dışına taşırabilir; sonucu <span class="inline-math">$|\cdot|$</span>, kırpma ya da ölçekleme ile görüntüleyin.</p>
</div>

<h3>Frekans alanı filtreleri</h3>
<div class="fcard">
  <span class="flabel">RADYAL FREKANS D(k,l) = √((k−M/2)² + (l−N/2)²)</span>
  <div class="fmath">$$H_{\text{ideal}}^{\text{LP}}=\mathbb{1}[D\le D_0],\qquad H_{\text{Gauss}}^{\text{LP}}=e^{-D^2/(2D_0^2)},\qquad H_{\text{Butter}}^{\text{LP}}=\frac{1}{1+(D/D_0)^{2n}}$$</div>
  <div class="fmath">$$H_{\text{HP}}=1-H_{\text{LP}},\qquad H_{\text{band}}=\mathbb{1}[D_1\le D\le D_2],\qquad H_{\text{notch}}=\begin{cases}0,&|D-D_k|<r_k\\1,&\text{diğer}\end{cases}$$</div>
  <div class="fmath">$$H_{\text{homo}}=(\gamma_H-\gamma_L)\left(1-e^{-cD^2/D_0^2}\right)+\gamma_L,\quad \gamma_L\approx0{,}5,\ \gamma_H\approx2{,}0$$</div>
</div>

<h3>Morfoloji operatörleri</h3>
<table>
  <tr><th>Operatör</th><th>Sembol</th><th>Tanım / etki</th></tr>
  <tr><td>Erozyon</td><td><span class="inline-math">$A\ominus B$</span></td><td><span class="inline-math">$\{z:B_z\subseteq A\}$</span>; küçültür, adacıkları siler</td></tr>
  <tr><td>Genişleme</td><td><span class="inline-math">$A\oplus B$</span></td><td><span class="inline-math">$\{z:\hat B_z\cap A\neq\varnothing\}$</span>; büyütür, delikleri kapatır</td></tr>
  <tr><td>Açma</td><td><span class="inline-math">$A\circ B$</span></td><td><span class="inline-math">$(A\ominus B)\oplus B$</span>; parlak adacık ve çıkıntıları siler</td></tr>
  <tr><td>Kapama</td><td><span class="inline-math">$A\bullet B$</span></td><td><span class="inline-math">$(A\oplus B)\ominus B$</span>; koyu delik ve çatlakları doldurur</td></tr>
  <tr><td>Morfolojik gradyan</td><td><span class="inline-math">$g$</span></td><td><span class="inline-math">$(A\oplus B)\setminus(A\ominus B)$</span>; sınır haritası</td></tr>
  <tr><td>White top-hat</td><td><span class="inline-math">$T_w$</span></td><td><span class="inline-math">$A-(A\circ B)$</span>; küçük parlak detaylar</td></tr>
  <tr><td>Black top-hat</td><td><span class="inline-math">$T_b$</span></td><td><span class="inline-math">$(A\bullet B)-A$</span>; küçük koyu detaylar</td></tr>
</table>

<h3>Noktasal işlemler ve histogram</h3>
<div class="fcard">
  <span class="flabel">DÖNÜŞÜMLER (L = 2^B)</span>
  <div class="fmath">$$s=\operatorname{clip}(ar+b,0,L-1),\qquad s=(L-1)\left(\frac{r}{L-1}\right)^{\gamma},\qquad s_k=\operatorname{round}\!\big((L-1)\,c(k)\big)$$</div>
  <div class="fmath">$$c(k)=\sum_{j=0}^{k}\frac{h(j)}{MN},\qquad \text{kırpma: } L_{\text{clip}}=\frac{S}{H}\left(1+\frac{\alpha}{100}\right)$$</div>
</div>

<h3>Kenar, köşe, çizgi</h3>
<div class="fcard">
  <span class="flabel">ÖZET FORMÜLLER</span>
  <div class="fmath">$$\|\nabla f\|=\sqrt{G_x^2+G_y^2},\quad \alpha=\operatorname{atan2}(G_y,G_x),\quad \text{kenar yönü}=\alpha\pm90^\circ$$</div>
  <div class="fmath">$$R=\det M-k(\operatorname{tr}M)^2,\qquad x\cos\theta+y\sin\theta=\rho$$</div>
  <p>Canny sırası: Gauss → gradyan → maksimum olmayan bastırma (gradyan yönü boyunca) → histerezis eşikleme (<span class="inline-math">$T_{\text{low}}\approx0{,}4\,T_{\text{high}}$</span>).</p>
</div>

<h3>Restorasyon, SAR ve derin öğrenme</h3>
<div class="fcard">
  <span class="flabel">HIZLI FORMÜL KARTI</span>
  <div class="fmath">$$W_{\text{Wiener}}=\frac{H^*}{|H|^2+K},\qquad \text{PSNR}=10\log_{10}\frac{(L-1)^2}{\text{MSE}},\qquad \text{Dice}=\frac{2TP}{2TP+FP+FN}$$</div>
  <div class="fmath">$$\delta_r=\frac{c}{2B},\quad \delta_{rg}=\frac{c}{2B\sin\theta_i},\quad \delta_a=\frac{D}{2},\quad \Delta r_{2\pi}=\frac{\lambda}{2},\quad \text{ENL}=L$$</div>
  <div class="fmath">$$H_{\text{out}}=\left\lfloor\frac{H+2P-K}{S}\right\rfloor+1,\qquad \#\text{param}=(K^2C_{\text{in}}+1)C_{\text{out}}$$</div>
</div>
<div class="callout field">
  <strong>Nasıl kullanılır?</strong> Laboratuvarlarda denediğiniz her parametreyi bu föyle karşılaştırın. Örneğin Konvolüsyon Oyun Alanı’nda <span class="inline-math">$[0\,-1\,0;\,-1\,5\,-1;\,0\,-1\,0]$</span> çekirdeğini seçtiğinizde toplamın 1 olduğunu, ortalamada 1/9 ile normalize edildiğini kendiniz doğrulayabilirsiniz.
</div>
`;
