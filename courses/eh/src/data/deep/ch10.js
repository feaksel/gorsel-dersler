export default String.raw`
<h3>Elektronik harp simülasyonu ve model güvenilirliği</h3>
<p>Elektronik harp pahalı, karmaşık ve hızlıdır; bu yüzden kararlar önce modellerde sınanır. İyi bir simülasyon gerçeğin kopyası değil, doğru soruyu sorabilen, belirsizliğini açıkça gösteren ve sınırları yazılmış bir soyutlamadır. Bu bölümde senaryodan modele, Monte Carlo’dan duyarlılık analizine ve doğrulama/geçerlik disiplinine bakıyoruz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Bu nottaki senaryolar, eğriler ve sayılar tamamen sentetik öğretim örnekleridir; gerçek bir harekât planı veya sistem performansı iddiası taşımaz.
</div>

<h3>Model kurma katmanları</h3>
<ol>
  <li><strong>Senaryo:</strong> Varlıklar, konumlar, hareket, frekans ve güç bütçesi.</li>
  <li><strong>Fizik:</strong> Yayılma kaybı, gürültü, gölgeleme, çok yollu yansıma.</li>
  <li><strong>Sinyal:</strong> Anten deseni, dalga biçimi, darbe sıkıştırma, bant genişliği.</li>
  <li><strong>Karar:</strong> Algılama eşiği, sınıflandırma, öncelik ve zamanlama.</li>
  <li><strong>Analiz:</strong> Ölçütler, belirsizlik, duyarlılık, sınır durumları.</li>
</ol>

<h3>Monte Carlo ve güven aralığı</h3>
<p>Rastgele bir çıktının ortalaması $\bar X$ ve standart sapması $s$ olan $n$ bağımsız koşu için ortalamanın standart hatası $s/\sqrt{n}$ olur. Yaklaşık %95 güven aralığı:</p>
<p>$$\bar X \pm z_{0.975}\,\frac{s}{\sqrt{n}} \approx \bar X \pm 1{,}96\,\frac{s}{\sqrt{n}}$$</p>
<p>Aralık genişliğini yarıya indirmek için koşu sayısını 4 katına çıkarmak gerekir. Bu nedenle kaç koşunun yeterli olduğu, istenen hassasiyet ve çıktının değişkenliğine bağlıdır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Güven aralığı</h4>
  <ol>
    <li>1000 Monte Carlo koşusunda ortalama tespit menzili $\bar X = 40{,}0\ \text{km}$, standart sapma $s = 4{,}0\ \text{km}$.</li>
    <li>Standart hata $= 4{,}0/\sqrt{1000} \approx 0{,}126\ \text{km}$.</li>
    <li>%95 güven aralığı $\approx 40{,}0 \pm 1{,}96\times0{,}126 = [39{,}75,\ 40{,}25]\ \text{km}$.</li>
    <li>Aynı hassasiyet için $n=4000$ olsaydı aralık yarıya inerdi: $\pm 0{,}12\ \text{km}$.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Yüzdelik dilim ve kötü senaryo</h4>
  <ol>
    <li>Tespit menzili dağılımının %10 dilimi $32{,}6\ \text{km}$, ortalaması $40\ \text{km}$ olsun.</li>
    <li>Ortalamanın %10 altındaki bir sonuç, koşuların yalnızca %10’unda görülür; planlamada “kötü gün” senaryosu olarak izlenir.</li>
    <li>Ortalama ile %10 dilim arasındaki fark $7{,}4\ \text{km}$; yalnızca ortalamayı raporlamak bu riski gizlerdi.</li>
  </ol>
</div>

<h3>Duyarlılık analizi ve Tornado grafiği</h3>
<p>Her parametre belirsizlik aralığında tek tek değiştirilip çıktıdaki değişim ölçülür. Bir parametrenin etkisi $\Delta Y_i = Y(x_i^{max}) - Y(x_i^{min})$ ise çubuk uzunluğu bu farkla orantılıdır. En uzun çubuk en kritik parametreyi gösterir; ölçüm ve modelleme çabası önce oraya yönelir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Duyarlılık sıralaması</h4>
  <ol>
    <li>J/S çıktısı için duyarlılık aralıkları: $P_j$ için 9 dB, $\sigma$ için 7 dB, $R$ için 6 dB, $G_j$ için 4 dB.</li>
    <li>$P_j$’deki 9 dB belirsizlik, karıştırıcı gücünü ölçmenin en kritik hedef olduğunu gösterir.</li>
    <li>Bütçe sınırlıysa önce $P_j$ belirsizliğini azaltacak ölçüm/doğrulama yapılır; ardından $\sigma$ gelir.</li>
  </ol>
</div>

<h3>Doğrulama (verification) ve geçerlik (validation)</h3>
<p>İki kavram sık karıştırılır:</p>
<ul>
  <li><strong>Doğrulama:</strong> “Modeli doğru mu kurduk?” Birim testleri, birim dönüşümleri, korunum kontrolleri, sıfır/sonsuz/sınır girdileri, tohum tekrarlanabilirliği.</li>
  <li><strong>Geçerlik:</strong> “Doğru modeli mi kurduk?” Modelin gerçek soruyu makul doğrulukta temsil edip etmediği; açık kaynak gözlemlerle karşılaştırma, uzman incelemesi, geçersizlik aralıklarının yazılması.</li>
</ul>
<p>Kampanya düzeyinde analiz, tek angajmanları zaman çizelgesinde birleştirir; görev başarısı, hayatta kalma, spektrum erişimi ve maliyet gibi birden çok gösterge (MOE) birlikte değerlendirilir. Tek bir sayıya indirgeme, yan etkileri ve varsayımları gizler.</p>

<h3>Sık yapılan hata</h3>
<p><strong>Tek bir deterministik koşuyu “sonuç” sanmak.</strong> Rastgele gecikme, gürültü ve manevra ihmal edildiğinde simülasyon gerçekçi görünen ama kırılgan bir nokta tahmini verir. Monte Carlo olmadan güven aralığı, yüzdelik dilim ve kötü senaryo görülemez. Ayrıca modeli gerçek veriyle karşılaştırmadan mutlak sayılara güvenmek geçerlik sorununu gizler.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir simülasyon raporunda sonuç kadar şu üç şey okunmalıdır: hangi varsayımlar yapıldı, hangi parametreler belirsiz ve hangi aralıkta model geçersiz. Modelin sınırlarını yazmak, sonuçlarını yazmak kadar önemlidir; aksi halde araç, karar vericinin özgüvenini gerçek bilgisinden daha hızlı büyütür.
</div>
`;
