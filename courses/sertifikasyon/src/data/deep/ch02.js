export default String.raw`
<h3>ARP4754A/B: sistem geliştirmenin çerçevesi</h3>
<p>SAE ARP4754A <em>Guidelines for Development of Civil Aircraft and Systems</em> (Aralık 2010), uçak ve sistem geliştirmeyi tek bir yaşam döngüsü altında birleştirir. Aralık 2023'te yayımlanan <strong>ARP4754B</strong> bu rehberi günceller ve güvenlik değerlendirmesinin ayrıntılarını ARP4761A'ya bırakır. FAA'nın AC 20-174 genelgesi hâlâ ARP4754A'yı tanır; ARP4754B'nin tanınması program bazında otoriteyle teyit edilmelidir. Bu nedenle metinlerde “ARP4754A” ve “ARP4754B” ayrımını bilerek kullanmak gerekir.</p>
<p>Rehberin kalbi V modeli ve <strong>geliştirme güvencesi</strong> (development assurance) kavramıdır. Geliştirme güvencesi, bir hatanın geliştirme sürecinde ortaya çıkma ve fark edilmeden kalma olasılığını azaltmak için süreçlerin ne kadar sıkı yürütüleceğini belirler. Hata ağacındaki bir arızayı tamamen yok etmek mümkün olmayabilir; ama geliştirme hatasını yakalayacak kanıtı güçlendirebilirsiniz.</p>

<h3>Validation ve verification farkı</h3>
<p>İki kavram çoğu zaman karıştırılır:</p>
<ul>
  <li><strong>Validation (doğrulama):</strong> “Doğru gereksinimleri mi tanımladık?” Gereksinimlerin uçak seviyesi hedeflerle tutarlı, tam ve doğru olduğunu gösterir.</li>
  <li><strong>Verification:</strong> “Gereksinimleri doğru uyguladık mı?” Tasarım, kod ve entegre ürünün bu gereksinimleri karşıladığını gösterir.</li>
</ul>
<p>$$\text{Validation: } \text{hedef} \leftrightarrow \text{gereksinim}, \qquad \text{Verification: } \text{gereksinim} \leftrightarrow \text{uygulama}$$</p>
<p>Bir gereksinim yanlış yazılmışsa, onu kusursuz uygulamak yine de yanlış bir ürün verir. Bu yüzden validation yalnızca kâğıt üzerinde değil, simülasyon, prototip, pilot değerlendirmesi ve uçuş testleriyle de desteklenir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: İki kanallı mimaride DAL tahsisi</h4>
  <ol>
    <li>Bir fonksiyonun arıza durumu “tehlikeli” olsun; ARP4754A'ya göre FDAL B ve hedef olasılık $P \le 10^{-7}$ / uçuş saati mertebesidir.</li>
    <li>İki bağımsız ve farklı tasarımlı kanal her biri $10^{-5}$ / saat arıza oranına sahipse, VE kapısı üst olayı $10^{-5} \times 10^{-5} = 10^{-10}$ yapar.</li>
    <li>Bu hesap bağımsızlık kanıtına dayanır. Kanallar arasında ortak güç kaynağı, ortak yazılım veya aynı bölgede ortak çevre etkisi varsa bağımsızlık zayıflar ve her kanal için daha yüksek güvence (ör. IDAL B) gerekebilir.</li>
    <li>Sonuç: İki bağımsız kanalda IDAL C tahsisi gerekçelendirilebilir; ancak CCA ve bağımsızlık kanıtı olmadan bu indirgeme yapılamaz.</li>
  </ol>
</div>

<h3>Gereksinimlerin nitelikleri</h3>
<p>İyi bir gereksinim şu özellikleri taşır: <strong>gerekli, belirsizlikten uzak, doğrulanabilir, tutarlı, tam, izlenebilir ve tasarımı gereksiz kısıtlamayan</strong>. “Sistem güvenilir olacaktır” bir gereksinim değildir; “Sensör hatası tespit edildiğinde 100 ms içinde güvenli çıkış moduna geçilecektir” ölçülebilir bir gereksinimdir. Geliştirme sırasında ortaya çıkan türetilmiş gereksinimler sistem seviyesine bildirilir ve oradaki validation sürecine girer.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Gereksinim ayrıştırma ve izlenebilirlik oranı</h4>
  <ol>
    <li>Bir uçuş fonksiyonu için 12 adet uçak seviyesi gereksinim, 48 adet sistem gereksinimi ve 192 adet kalem (yazılım/donanım) gereksinimi tanımlandığını varsayalım.</li>
    <li>Her üst gereksinim ortalama 4 alt gereksinime ayrılmıştır: $12 \times 4 = 48$ ve $48 \times 4 = 192$. Bu bir “tam ayrıştırma” kontrolüdür; oranlar tutmuyorsa eksik veya fazla tahsis vardır.</li>
    <li>Kalem gereksinimlerinden 184'ü testlere bağlanmışsa kapsam $184/192 = 0{,}9583$, yani %95,8'dir. Kalan 8 gereksinim için test eklenmeli veya neden test edilemeyeceği (ör. analizle doğrulama) gerekçelendirilmelidir.</li>
  </ol>
</div>

<h3>Arayüz yönetimi ve entegrasyon</h3>
<p>Sistem seviyesinde en sık hatalar arayüzlerde ortaya çıkar: bir tarafın 28 V beklediği yere diğerinin 12 V göndermesi, farklı zamanlama pencereleri, farklı birimler (derece/saniye ile radyan/saniye), ters işaretli eksenler. Arayüz kontrol dokümanı (ICD) yalnızca kablo listesi değildir; sinyal adı, yönü, birimi, aralığı, çözünürlüğü, güncelleme hızı, hata davranışı ve sahiplik bilgisini içerir. Entegrasyon testleri, bu sözleşmenin her iki tarafta da doğru uygulandığını gösterir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Ortak kaynak riski (bağımsızlık kaybı)</h4>
  <ol>
    <li>İki kanalın bağımsız arıza oranı $10^{-5}$ / saat, ortak güç kartı nedeniyle ortak neden arıza oranı $2 \times 10^{-6}$ / saat olsun.</li>
    <li>Bağımsız çarpım katkısı $10^{-10}$ mertebesinde kalırken toplam üst olay oranı yaklaşık $2 \times 10^{-6}$ olur.</li>
    <li>Yani ortak neden, bağımsız çarpımdan yaklaşık 20.000 kat daha baskındır. Bu durumda yedeklilik kâğıt üzerinde vardır ama sayısal olarak neredeyse hiçbir kazanç sağlamaz; ortak güç kaynağının ayrılması veya mimarinin değiştirilmesi gerekir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> DAL'i “kodun kalitesi” veya “testin zorluğu” sanmak. DAL, bir arıza etkisinin güvenlik ciddiyetine karşılık gelen <em>geliştirme güvencesi düzeyidir</em>; seviye yükseldikçe hedef sayısı, bağımsızlık, kapsama ve veri ayrıntısı artar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir gereksinim değiştiğinde “kim etkilenir?” sorusunu toplantıda değil, izlenebilirlik aracında yanıtlayabilmek gerekir. Aksi hâlde değişiklikler sessizce birikir ve doğrulama aşamasında büyük sürprizler doğurur.
</div>
`;
