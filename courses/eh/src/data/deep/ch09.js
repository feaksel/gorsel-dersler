export default String.raw`
<h3>Sinyal tanıma, öğrenme ve insan denetimi</h3>
<p>Ham darbe akışından anlamlı tehdit resmi çıkarmak, elektronik harbin veri bilimi tarafıdır. Bu bölümde özellik çıkarımı, deinterleaving, kural tabanlı ve öğrenen sınıflandırıcılar, veri kalitesi ve otonom sistemlerde insan denetimini inceliyoruz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Bu not açık istatistik ve makine öğrenmesi kavramlarını elektronik harp bağlamına uygular. Gerçek tehdit kütüphanesi, sınıflandırma etiketleri veya operasyonel eşikler içermez; tüm örnekler kurgusaldır.
</div>

<h3>PDW’den özellik vektörüne</h3>
<p>Her darbe bir PDW (TOA, RF, PW, PRI/PRF, AOA, genlik) üretir. Sınıflandırma için bu ölçümler bir özellik vektöründe birleştirilir: $\mathbf{x} = [f_{RF}, \tau_{PW}, PRI, AOA, P]^T$. Deinterleaving, iç içe geçmiş darbeleri kaynaklara ayırma problemidir; PRI tutarlılığı, RF kararlılığı ve tarama deseni kullanılır.</p>
<p>Bir yayıcının ortalama $\mu$ ve varyans $\sigma^2$ ile normal dağıldığını varsayalım. Ölçüm toleransı $\pm\epsilon$ için ayırt edilebilirlik, dağılımların ayrışma oranına (ör. Mahalanobis uzaklığı) bağlıdır. İki yayıcının özellikleri çok yakınsa tek ölçümle sınıflandırma güvenilir olmaz.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Niceleme/ölçüm gürültüsü ve sınıf ayrımı</h4>
  <ol>
    <li>Kurgusal iki yayıcının ortalama RF’leri $9{,}4\ \text{GHz}$ ve $9{,}8\ \text{GHz}$, standart sapmaları $\sigma = 0{,}08\ \text{GHz}$ olsun.</li>
    <li>Aradaki fark $0{,}4\ \text{GHz} = 5\sigma$.</li>
    <li>Tek ölçümle yanlış sınıflama olasılığı çok küçüktür; ama ölçüm $\sigma$’sı $0{,}25\ \text{GHz}$’e çıkarsa fark yalnızca $1{,}6\sigma$ kalır ve hata olasılığı belirgin biçimde artar.</li>
    <li>Sonuç: ölçüm kalitesi (kalibrasyon, SNR, bant genişliği) sınıflandırma başarısının ön koşuludur.</li>
  </ol>
</div>

<h3>Kural tabanlı sistemler ve öğrenen modeller</h3>
<p>Kural tabanlı bir sınıflandırıcı, özellik uzayını eksenlere paralel dikdörtgenlere böler: “RF 8–11 GHz ve PW &lt; 1,5 µs ise sınıf A”. Bu yapı şeffaftır ve hata ayıklaması kolaydır; ancak ölçüm kaydığında veya sınıflar eğik sınırlarla ayrılıyorsa kırılganlaşır. Öğrenen bir model (ör. destek vektör makinesi, sinir ağı) örneklerden karar sınırını öğrenir; eğitim verisi temsili değilse yanılgıya düşer. Aşırı öğrenme (overfitting) eğitim doğruluğunu yükseltirken test/generalizasyon doğruluğunu düşürür. Dağılım dışı (OOD) örneklerde model yüksek güvenle yanlış sınıflayabilir; bu yüzden belirsizlik tahmini ve ret seçeneği şarttır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Karışıklık matrisinden doğruluk ve hata oranı</h4>
  <ol>
    <li>Üç sınıflı bir testte 300 örnekten oluşan karışıklık matrisi satır toplamları 100’er, köşegen $86, 74, 84$ olsun.</li>
    <li>Genel doğruluk $= (86+74+84)/300 = 244/300 \approx \%81{,}3$.</li>
    <li>B sınıfı için geri çağırma (recall) $= 74/100 = \%74$; B’nin %19’u C olarak yanlış sınıflanmış.</li>
    <li>Yalnızca genel doğruluğa bakmak B–C karışıklığını gizlerdi; sınıf başına metrik ve karışıklık matrisi gerekir.</li>
  </ol>
</div>

<h3>Güven kalibrasyonu ve belirsizlik</h3>
<p>Bir model “%90 eminim” dediğinde gerçek doğruluk da %90 civarında olmalıdır. Değilse güven kalibrasyonu bozuktur; sıcaklık ölçekleme veya kalibrasyon seti kullanılır. Belirsizlik için entropi $H(p) = -\sum p_i \log_2 p_i$ veya maksimum sınıf olasılığı eşiği kullanılabilir. Model güveni eşiğin altındaysa “bilinmiyor / insan incelemesi” döndürmek, yanlış teşhisten daha güvenlidir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Entropi ile belirsizlik</h4>
  <ol>
    <li>Model olasılıkları $[0{,}95, 0{,}03, 0{,}02]$ → $H \approx -(0{,}95\log_2 0{,}95 + 0{,}03\log_2 0{,}03 + 0{,}02\log_2 0{,}02) \approx 0{,}34\ \text{bit}$; düşük belirsizlik.</li>
    <li>Olasılıklar $[0{,}45, 0{,}35, 0{,}20]$ → $H \approx 1{,}48\ \text{bit}$; yüksek belirsizlik.</li>
    <li>Eşik $H_{\max}=1{,}0\ \text{bit}$ seçilirse ikinci örnek insan incelemesine/ret kuyruğuna gider.</li>
  </ol>
</div>

<h3>Otonomi ve insan denetimi</h3>
<ul>
  <li><strong>Hızlı döngü:</strong> Sensörden özellik çıkarımına ve önceliklendirmeye kadar olan adımlar otomatik olabilir.</li>
  <li><strong>Yetkili aksiyon:</strong> Yayın/karıştırma gibi sonuç doğuran kararlar açık yetki sınırlarına ve mümkünse insan onayına bağlanmalıdır.</li>
  <li><strong>Açıklanabilirlik:</strong> Hangi özelliklerin kararı nasıl etkilediği kaydedilmeli; kara kutu çıktısı operatöre gerekçe sunmaz.</li>
  <li><strong>Güvenli geri çekilme:</strong> Model arızalandığında veya dağılım dışı girdi geldiğinde sistem güvenli moda dönmeli, manuel devralmaya izin vermelidir.</li>
</ul>

<h3>Sık yapılan hata</h3>
<p><strong>Yalnızca doğruluk oranına bakmak.</strong> Dengesiz veri setinde çoğunluk sınıfını ezberleyen bir model yüksek doğruluk gösterebilir ama azınlık sınıfını (ör. nadir tehdit) tamamen kaçırır. Karışıklık matrisi, sınıf başına kesinlik/geri çağırma, kalibrasyon ve OOD testi olmadan model sahaya konmaz.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir tanıma modelinin gerçek başarısı laboratuvar verisinde değil, farklı coğrafya, hava ve kalibrasyon durumlarındaki testlerde ölçülür. Model sürümleri, eğitim verisi dağılımı ve bilinen sınırları dokümante edilmelidir; “çalışıyordu” cümlesi mühendislik kanıtı değildir.
</div>
`;
