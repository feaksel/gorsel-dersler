export default String.raw`
<h3>Küme dili: ikili morfolojinin temelleri</h3>
<p>İkili görüntüyü ön plan piksellerinin kümesi <span class="inline-math">$A\subset\mathbb{Z}^2$</span> olarak düşünelim. Yapı elemanı <span class="inline-math">$B$</span> ise küçük bir şekil kümesidir (ör. 3×3 kare veya disk). İki temel işlem, <span class="inline-math">$B$</span>’nin aynadaki yansıması <span class="inline-math">$\hat B=\{-b:b\in B\}$</span> kullanılarak tanımlanır:</p>
<div class="fcard">
  <span class="flabel">EROZYON VE GENİŞLEME</span>
  <div class="fmath">$$A\ominus B=\{z:\; B_z\subseteq A\},\qquad A\oplus B=\{z:\; \hat B_z\cap A\neq\varnothing\}$$</div>
  <p><span class="inline-math">$B_z$</span>, <span class="inline-math">$B$</span>’nin <span class="inline-math">$z$</span> kadar ötelenmiş halidir. Erozyonda yapı elemanı tamamen <span class="inline-math">$A$</span>’nın içinde olmalıdır; genişlemede <span class="inline-math">$A$</span> ile en az bir pikselliğine temas etmesi yeterlidir. Gri seviyeli görüntülerde erozyon yerel minimum, genişleme yerel maksimum alır:</p>
</div>
<div class="fcard">
  <span class="flabel">GRİ SEVİYELİ MORFOLOJİ</span>
  <div class="fmath">$$(f\ominus B)(x)=\min_{b\in B} f(x+b),\qquad (f\oplus B)(x)=\max_{b\in B} f(x-b)$$</div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 5×5 ikili görüntüde erozyon ve genişleme</h4>
  <ol>
    <li>Görüntü (1 = ön plan):
    <span class="inline-math">$\begin{bmatrix}0&0&1&0&0\\0&1&1&1&0\\1&1&1&1&1\\0&1&1&1&0\\0&0&1&0&0\end{bmatrix}$</span> (bir eşkenar dörtgen) ve <span class="inline-math">$B$</span> 3×3 kare olsun (merkez dâhil 9 piksel).</li>
    <li>Erozyon: 3×3 karenin tamamen içeride kaldığı tek merkez (2,2) (0-indeksli) olur; sonuç yalnızca merkez pikselin kaldığı 5×5 görüntüdür. Kenarlardaki tüm noktalar silinir.</li>
    <li>Genişleme: kare, dörtgenin herhangi bir pikseline değdiğinde merkez işaretlenir; dörtgenin her yanına bir piksel eklenir ve köşeler dolmaya başlar. Sonuçta daha büyük, köşeleri yuvarlatılmış bir bölge oluşur.</li>
    <li>Dolgu davranışı sınırları etkiler: sıfır dolguda kenardaki pikseller erozyonda silinir, genişlemede kenara taşamaz.</li>
  </ol>
</div>

<h3>Dualite, açma ve kapama</h3>
<div class="fcard">
  <span class="flabel">DUALİTE VE MORFOLOJİK OPERATÖRLER</span>
  <div class="fmath">$$(A\ominus B)^c = A^c \oplus \hat B,\qquad (A\oplus B)^c = A^c \ominus \hat B$$</div>
  <div class="fmath">$$\text{Açma: } A\circ B=(A\ominus B)\oplus B,\qquad \text{Kapama: } A\bullet B=(A\oplus B)\ominus B$$</div>
  <p>Açma ve kapama idempotenttir, artan (monoton) operatörlerdir ve sırasıyla erozyon/genişleme tarafından alttan/üstten sınırlanır: <span class="inline-math">$A\bullet B\supseteq A\supseteq A\circ B$</span>. Açma küçük parlak adacıkları ve ince çıkıntıları siler; kapama küçük koyu delikleri ve çatlakları doldurur.</p>
</div>
<p><strong>Morfolojik gradyan</strong> <span class="inline-math">$(A\oplus B)\setminus(A\ominus B)$</span> nesnelerin bir piksel kalınlığında sınırını verir. <strong>Vuruş–örtme (hit-or-miss)</strong> dönüşümü ise bir yapı elemanı çiftiyle (<span class="inline-math">$B_1$</span> nesnenin içinde bulunmalı, <span class="inline-math">$B_2$</span> arka planda bulunmalı) belirli köşe veya desenleri bulur: <span class="inline-math">$A\circledast(B_1,B_2)=(A\ominus B_1)\cap(A^c\ominus B_2)$</span>. İnceleme (thinning) ve iskelet çıkarımı bu fikrin yinelemeli uygulamalarıdır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — Açma ile gürültü temizleme</h4>
  <ol>
    <li>Bir biyomedikal maskede 1200 piksellik ana hücre ve rastgele dağılmış 20 adet 2×2’lik parlak leke olsun. Yapı elemanı 5×5 kare seçilsin.</li>
    <li>Açmanın erozyon adımı 2×2 lekeleri (5×5 kare içine sığmadıklarından) tamamen siler; ana hücrenin sınırından 2 piksel aşınır.</li>
    <li>Genişleme adımı ana hücreyi 2 piksel geri büyütür ve boyutunu yaklaşık geri kazandırır; ancak silinen lekeler geri gelmez.</li>
    <li>Sonuçta nesne alanı büyük ölçüde korunurken adacık sayısı 20’den 0’a düşer. Kapama uygulansaydı içerideki küçük koyu delikler kapanır, ama dıştaki parlak adacıklar aynen kalırdı.</li>
  </ol>
</div>

<h3>Uzaklık dönüşümü, iskelet ve tanecik ölçümü</h3>
<p>Uzaklık dönüşümü her ön plan pikseli <span class="inline-math">$p\in A$</span> için en yakın arka plan pikseline olan mesafeyi hesaplar:</p>
<div class="fcard">
  <span class="flabel">UZAKLIK DÖNÜŞÜMÜ VE İSKELET</span>
  <div class="fmath">$$D_A(p)=\min_{q\in A^c} d(p,q),\qquad \text{iskelet: } S(A)=\bigcup_{k\ge0} S_k(A)$$</div>
  <p>Yaygın metrikler: şehir bloğu <span class="inline-math">$d_1=|x_1-x_2|+|y_1-y_2|$</span>, satranç tahtası <span class="inline-math">$d_\infty=\max(|x_1-x_2|,|y_1-y_2|)$</span> ve Öklid <span class="inline-math">$d_2=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}$</span>. İki geçişli şamfer algoritmaları <span class="inline-math">$O(MN)$</span> sürede yaklaşık Öklid uzaklığı verir. Lantuéjoul formülünde <span class="inline-math">$S_k(A)=(A\ominus kB)\setminus\big((A\ominus kB)\circ B\big)$</span> parçalarının birleşimi iskeleti oluşturur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Uzaklık değerlerinden kalınlık kestimi</h4>
  <ol>
    <li>Düzgün bir disk yarıçapı <span class="inline-math">$R=12$</span> piksel olsun. Merkezindeki uzaklık dönüşümü değeri Öklid metrikte yaklaşık 12’dir.</li>
    <li>Diskin sınırında değer 1’e yakındır. Yerel maksimumun değeri <span class="inline-math">$D_{\max}=12$</span> diskin yarıçapını, dolayısıyla çap <span class="inline-math">$2D_{\max}\approx24$</span> pikseli verir.</li>
    <li>Şehir bloğu metriğinde aynı disk için merkezde değer yine ~12 olur ama çapraz yönlerde mesafe farkı nedeniyle şekil eşdeğer olmayan bir biçimde büyür; bu yüzden şekil ölçümlerinde Öklid yaklaşımı tercih edilir.</li>
    <li>Granülometri: açma sonrası kalan toplam alanı yapı elemanı boyutuna göre çizmek, nesne boyut dağılımını (tanecik eğrisi) verir; bu malzeme ve hücre analizinde kullanılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: açma ile kapamayı karıştırmak ve yapı elemanı boyutunu nesne boyutundan büyük seçmek.</strong> Açma parlak gürültü adacıklarını siler, kapama koyu delikleri doldurur; tersini uygulamak sorunu büyütür. Ayrıca yapı elemanı çapı bazı nesne bölümlerinden büyükse açma o nesneyi tamamen silebilir. Nesne kalınlığının en az 2–3 katından küçük yapı elemanı seçin ve sonucu daima orijinal maskeyle görselleştirerek kontrol edin.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Hücre çekirdeği sayımında tipik zincir şöyledir: gri görüntü → Gauss bulanıklaştırma → eşikleme → kapama ile delik doldurma → uzaklık dönüşümü → yerel maksimumlardan işaretçi çıkarma → işaretçi tabanlı watershed. Morfolojik temizleme burada kozmetik değil, sayım doğruluğunu belirleyen ölçüm adımıdır; her adımın parametresi belgelenmeli ve farklı görüntülerde tutarlı kalmalıdır.
</div>
`;
