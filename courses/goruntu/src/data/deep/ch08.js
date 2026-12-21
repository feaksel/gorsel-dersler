export default String.raw`
<h3>Eşikleme: iki sınıfa ayırma</h3>
<p>Segmentasyonun en temel aracı eşiklemedir. <span class="inline-math">$T$</span> eşiğiyle ikili maske <span class="inline-math">$B[m,n]=\mathbb{1}[f[m,n]&gt;T]$</span> üretilir. Küresel eşik tüm görüntüde sabittir; aydınlatma düzensizliğinde yerel (adaptif) eşikleme, örneğin her pikselin çevresinde ortalama artı sabit bir sapma kullanılır. Çok seviyeli eşikleme ise birden çok sınıf ayırır.</p>
<div class="fcard">
  <span class="flabel">OTSU ÖLÇÜTÜ</span>
  <div class="fmath">$$\sigma_B^2(t)=\omega_0(t)\,\omega_1(t)\left[\mu_0(t)-\mu_1(t)\right]^2,\qquad t^*=\arg\max_t \sigma_B^2(t)$$</div>
  <div class="fmath">$$\omega_0=\sum_{k\le t}p_k,\quad \mu_0=\frac{1}{\omega_0}\sum_{k\le t}k\,p_k,\quad \omega_1=1-\omega_0,\quad \mu_1=\frac{1}{\omega_1}\sum_{k&gt;t}k\,p_k$$</div>
  <p>Toplam varyans <span class="inline-math">$\sigma^2=\sigma_B^2+\sigma_W^2$</span> sabit olduğundan sınıflar arası varyansı en büyüklemek sınıf içi varyansı en aza indirmeye eşdeğerdir. Tüm eşikler için <span class="inline-math">$O(L)$</span> kümülatif toplamla hesaplanır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Otsu eşiğini elle bulma</h4>
  <ol>
    <li>10 piksellik görüntüde değerler: üç adet 1, iki adet 2, beş adet 6. Olasılıklar <span class="inline-math">$p_1=0{,}3,\;p_2=0{,}2,\;p_6=0{,}5$</span>.</li>
    <li><span class="inline-math">$t=1$</span> (sınıflar {1} ve {2,6}): <span class="inline-math">$\omega_0=0{,}3,\;\mu_0=1$</span>; <span class="inline-math">$\omega_1=0{,}7,\;\mu_1=(0{,}2\times2+0{,}5\times6)/0{,}7=3{,}4/0{,}7=4{,}857$</span>; <span class="inline-math">$\sigma_B^2=0{,}3\times0{,}7\times(3{,}857)^2=3{,}124$</span>.</li>
    <li><span class="inline-math">$t=2$</span> (sınıflar {1,2} ve {6}): <span class="inline-math">$\omega_0=0{,}5,\;\mu_0=(0{,}3+0{,}4)/0{,}5=1{,}4$</span>; <span class="inline-math">$\mu_1=6$</span>; <span class="inline-math">$\sigma_B^2=0{,}5\times0{,}5\times(4{,}6)^2=5{,}29$</span>.</li>
    <li><span class="inline-math">$t=6$</span> için <span class="inline-math">$\omega_1=0$</span>, <span class="inline-math">$\sigma_B^2=0$</span>. En büyük değer <span class="inline-math">$t=2$</span>’dedir; eşik 2 (veya 2 ile 6 arasında herhangi bir tamsayı) seçilir. Bu, sezgisel olarak 1–2 grubunu 6’dan ayırır.</li>
  </ol>
</div>

<h3>Bölge büyütme ve bağlı bileşenler</h3>
<p>Bölge büyütme, tohum noktalarından başlayarak benzerlik ölçütünü sağlayan komşuları bölgeye katar. Tohumlar otomatik olarak histogram tepelerinden, yerel minimumlardan veya önceki bir aşamanın işaretçilerinden seçilebilir. İkili maskede bağlı bileşenleme, aynı ön plan değerine sahip komşu pikselleri tek etikete birleştirir: 4-komşuluk yalnızca yatay/düşey, 8-komşuluk çaprazları da sayar. İki geçişli birleşim-bul (union-find) algoritması <span class="inline-math">$O(MN)$</span> sürede çalışır.</p>
<div class="fcard">
  <span class="flabel">BÖLGE BENZERLİĞİ</span>
  <div class="fmath">$$\left|f(q)-\mu_R\right|\le \tau_s\quad\text{ve}\quad \operatorname{dist}_{\text{renk}}(c(q),c(R))\le\tau_c$$</div>
  <p><span class="inline-math">$\mu_R$</span> bölgenin güncel ortalaması, <span class="inline-math">$q$</span> aday komşu pikseldir. Ölçüt tohum pikseline göre değil bölge ortalamasına göre güncellenirse büyüme daha kararlı olur.</p>
</div>

<h3>Watershed: topografya benzetmesi</h3>
<p>Gradyan büyüklüğü görüntüsü bir yükseklik haritası gibi düşünülür. Su en düşük noktalardan (havza tabanları) yükselir; farklı havzalardan gelen sular karşılaşınca aralarına set (watershed çizgisi) örülür. Ham gradyan üzerinde her küçük gürültü çukuru ayrı bir havza doğurduğundan aşırı bölütleme olur. Çözüm işaretçi tabanlı watershed’tir: yalnızca seçilen işaretçilerden su yükselir, diğer yerlerde set oluşmaz.</p>
<div class="fcard">
  <span class="flabel">İŞARETÇİ TABANLI WATERSHED</span>
  <div class="fmath">$$M_k=\operatorname{localmax}\!\left(D_A\right),\qquad \text{havzalar}=\operatorname{Watershed}\!\left(\|\nabla f\|,\;M\right)$$</div>
  <p>Burada <span class="inline-math">$D_A$</span> ikili maskenin uzaklık dönüşümüdür. Değen hücrelerde her hücrenin merkezinde bir yerel maksimum bulunur; bu işaretçilerden yükselen su, hücre sınırlarında buluşarak nesneleri ayırır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Değen iki disk ve uzaklık dönüşümü</h4>
  <ol>
    <li>Yarıçapı 10 piksel olan iki disk merkezleri arasında 18 piksel mesafe olacak şekilde birbirine değsin (hafifçe üst üste binsin).</li>
    <li>İkili maskenin uzaklık dönüşümü her diskin merkezinde 10’a yakın iki yerel maksimum verir; temas bölgesinde ise değer ~2’ye düşer.</li>
    <li>Yerel maksimumlar işaretçi seçilirse watershed sınırı tam temas bölgesinden geçer ve diskler iki ayrı nesne olarak etiketlenir.</li>
    <li>İşaretçi kullanılmazsa gradyan görüntüsündeki küçük çukurlar onlarca aşırı parçaya bölünür; bu yüzden önce Gauss bulanıklaştırma ve h-minima gibi tepe bastırma adımları uygulanır.</li>
  </ol>
</div>

<h3>K-ortalamalar ve süperpikseller</h3>
<div class="fcard">
  <span class="flabel">K-MEANS AMAÇ FONKSİYONU</span>
  <div class="fmath">$$J=\sum_{i=1}^{k}\sum_{x\in C_i}\|x-\mu_i\|^2,\qquad \mu_i=\frac{1}{|C_i|}\sum_{x\in C_i}x$$</div>
  <p>Lloyd algoritması: (1) her noktayı en yakın merkeze ata, (2) merkezleri ortalamayla güncelle, (3) atamalar değişmeyene kadar yinele. Her adımda <span class="inline-math">$J$</span> azalır; sonuç yerel minimuma bağlıdır, bu yüzden k-means++ başlatma kullanılır. SLIC süperpiksel algoritması 5 boyutlu özellik <span class="inline-math">$[L,a,b,x,y]$</span> üzerinde k-means çalıştırır; <span class="inline-math">$x,y$</span> koordinatları <span class="inline-math">$m/S$</span> katsayısıyla ölçeklenir (<span class="inline-math">$S=\sqrt{MN/k}$</span> ortalama yama aralığı).</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 1B k-means yakınsaması</h4>
  <ol>
    <li>Veri: <span class="inline-math">$\{1,2,3,10,11,12\}$</span>, <span class="inline-math">$k=2$</span>. Başlangıç merkezleri <span class="inline-math">$\mu_1=2,\;\mu_2=11$</span>.</li>
    <li>Atama: 1,2,3 en yakın <span class="inline-math">$\mu_1$</span>; 10,11,12 en yakın <span class="inline-math">$\mu_2$</span>.</li>
    <li>Güncelleme: <span class="inline-math">$\mu_1=(1+2+3)/3=2$</span>, <span class="inline-math">$\mu_2=(10+11+12)/3=11$</span>. Merkezler değişmedi, algoritma yakınsadı.</li>
    <li>Amaç fonksiyonu: <span class="inline-math">$((1-2)^2+(2-2)^2+(3-2)^2)+((10-11)^2+(11-11)^2+(12-11)^2)=2+2=4$</span>.</li>
  </ol>
</div>

<h3>Segmentasyon kalitesini ölçmek</h3>
<div class="fcard">
  <span class="flabel">DICE VE IoU (JACCARD)</span>
  <div class="fmath">$$\text{Dice}=\frac{2TP}{2TP+FP+FN},\qquad \text{IoU}=\frac{TP}{TP+FP+FN}$$</div>
  <p><span class="inline-math">$TP$</span> doğru ön plan, <span class="inline-math">$FP$</span> yanlış alarm, <span class="inline-math">$FN$</span> kaçırılan ön plandır. Dice her zaman IoU’dan büyüktür veya eşittir; ilişki <span class="inline-math">$\text{Dice}=2\,\text{IoU}/(1+\text{IoU})$</span>’dur. Nesne sayımı gibi görevlerde ayrıca sınır F-ölçütü (Boundary F-score) değerlendirilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Dice ve IoU</h4>
  <ol>
    <li>Bir hücre modeli <span class="inline-math">$TP=80$</span> doğru piksel, <span class="inline-math">$FP=10$</span> fazla, <span class="inline-math">$FN=20$</span> eksik piksel üretmiş olsun.</li>
    <li><span class="inline-math">$\text{Dice}=160/(160+10+20)=160/190=0{,}842$</span>.</li>
    <li><span class="inline-math">$\text{IoU}=80/(80+10+20)=80/110=0{,}727$</span>.</li>
    <li>Kontrol: <span class="inline-math">$2\times0{,}727/(1+0{,}727)=1{,}454/1{,}727=0{,}842$</span>. Değerler tutarlıdır; raporlarken hangi ölçütün kullanıldığı belirtilmelidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: düzensiz aydınlatmada küresel Otsu uygulamak ve watershed’i işaretçisiz çalıştırmak.</strong> Bir tarafta gölge, öteki tarafta parlama varsa tek eşik nesnelerin bir kısmını arka plana yutar. Bu durumda yerel eşikleme, aydınlatma düzeltmesi (homomorfik/kontrast normalizasyonu) veya watershed tercih edin. İşaretçisiz watershed ise gürültünün her tepeciğini ayrı havza yaparak yüzlerce gereksiz parça üretir; önce işaretçi veya tepe bastırma ekleyin.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Patoloji ve hücre sayımı boru hatlarında segmentasyon çıktısı doğrudan klinik ölçüm olmadığı için insan denetimi ve belirsiz durumlarda çoklu gözlemci uzlaşması gerekir. Modelin hangi eşik ve işaretçi parametreleriyle çalıştığı kaydedilmeli; aynı görüntü farklı parametrelerle yeniden işlendiğinde sayımların değişebileceği unutulmamalıdır.
</div>
`;
