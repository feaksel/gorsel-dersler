export default String.raw`
<h3>1. On altın kural</h3>
<div class="key-grid">
  <div><strong>01 · Ortama uygun seç</strong><span>Konnektör, arka kapak ve kablo; sıcaklık, titreşim, sıvı, basınç ve EMI ortamına göre seçilir.</span></div>
  <div><strong>02 · Kalibreli alet, doğru ayar</strong><span>Krimp; doğru çerçeve, pozisyoner, seçici ayar ve mastar doğrulamasıyla yapılır.</span></div>
  <div><strong>03 · Kanıt isteyen krimp</strong><span>Görsel denetim ve periyodik çekme testi olmadan krimpin güvenilirliği kanıtlanmaz.</span></div>
  <div><strong>04 · 360° ekran</strong><span>Ekran sinyal pimine değil, arka kapakta çevresel olarak gövdeye bağlanır.</span></div>
  <div><strong>05 · Geometriye saygı</strong><span>Demet çapı, doluluk, bükülme yarıçapı ve kenet aralığı hesaplanır ve formboard’da doğrulanır.</span></div>
  <div><strong>06 · Ayır ve koru</strong><span>Güç, düşük seviyeli sinyal, RF ve piroteknik hatlar ayrılır; keskin kenar, ısı ve sürtünme korunur.</span></div>
  <div><strong>07 · Derating’i unutma</strong><span>Gerilim düşümü, sıcaklık, yükseklik ve demet içi ısınma birlikte hesaplanır.</span></div>
  <div><strong>08 · Okunabilir kimlik</strong><span>Her tel ve konnektör kalıcı, doğru ve iki uçtan okunabilir etiketlenir.</span></div>
  <div><strong>09 · Test ve kayıt</strong><span>Test, üretimin sonradan eklenen adımı değil, ayrılmaz parçasıdır; sonuçlar izlenebilir olmalıdır.</span></div>
  <div><strong>10 · Değişikliği belgele</strong><span>Kayıt dışı onarım veya değişiklik, güvenilirliği ve hava elverişliliğini geçersiz kılar.</span></div>
</div>

<h3>2. Kazalardan öğrenmek: üç vaka</h3>
<table>
  <thead><tr><th>Vaka</th><th>Ne oldu?</th><th>Kablaj / mühendislik dersi</th></tr></thead>
  <tbody>
    <tr><td><strong>Apollo 1 (1967)</strong></td><td>Yer testi sırasında kapsülde çıkan yangın, üç astronotun yaşamını yitirmesine yol açtı. Saf oksijenli ortamda elektriksel bir kıvılcım ve yanıcı malzemeler yangını hızlandırdı.</td><td>Kablo güzergâhı, elektriksel bağlantılar, malzeme yanıcılığı, kapsül içi atmosfer ve acil çıkış tasarımı birlikte ele alınmalıdır. Yangın sonrası tasarım, test ve güvenlik kültürü kökten değişti.</td></tr>
    <tr><td><strong>TWA Flight 800 (1996)</strong></td><td>Merkez kanat yakıt tankındaki buhar patladı. NTSB, patlamanın kaynağını yakıt tankı buharı olarak belirledi; kısa devre kaynaklı ark olası ateşleme kaynağı olarak değerlendirildi.</td><td>Yakıt tankı çevresindeki elektriksel tesisat, kablo ayrımı, ark arıza koruması, yaşlanan kablaj ve muayene rejimleri güçlendirildi.</td></tr>
    <tr><td><strong>Swissair Flight 111 (1998)</strong></td><td>MD-11’in Atlantik üzerindeki düşüşüne giden yangın kokpit üstü bölgede başladı. Eğlence sistemi kablosunda ark izi bulundu; yanıcı yalıtım ve sertifikasyon süreçleri sorgulandı.</td><td>Onaysız değişiklikler, yetersiz belgelenmiş güzergâh, yanıcı malzeme ve bakım/sertifikasyon boşlukları ölümcül olabilir. Tesisat değişikliği de uçuşa elverişlilik kapsamındadır.</td></tr>
  </tbody>
</table>

<h3>3. Saha kontrol listeleri: beş kapı</h3>
<table>
  <thead><tr><th>Kapı</th><th>Temel sorular</th></tr></thead>
  <tbody>
    <tr><td>Tasarım</td><td>Akım/gerilim düşümü ve derating hesaplandı mı? Ortam sınıfı, titreşim bölgesi, EMI, ayırma, bükülme yarıçapı, konnektör ve arka kapak doğru mu? Yedeklilik ve hata güvenliği düşünüldü mü?</td></tr>
    <tr><td>Gelen malzeme</td><td>Parça numarası, lot, sertifika, sıcaklık sınıfı, depolama ve raf ömrü kontrol edildi mi? Uygun olmayan parça karantinaya alındı mı?</td></tr>
    <tr><td>Montaj</td><td>Formboard ve kablo listesi doğru mu? Soyulma boyu, krimp ayarı, tel telleri, ekran 360°, tork, etiket ve alet sayımı tamam mı?</td></tr>
    <tr><td>Test</td><td>Süreklilik, pim haritası, IR, gerekliyse DWV, ekran/bond, TDR ve sinyal testleri geçti mi? Sonuçlar kayda geçti mi?</td></tr>
    <tr><td>Uçuş öncesi</td><td>Konfigürasyon, FOD, sızdırmazlık, emniyet kilidi, etiket, paketleme, CoC ve sapma kayıtları tam mı? Kırmızı etiket ayrımı doğru mu?</td></tr>
  </tbody>
</table>
<p>Bu beş kapının ayrıntılı, işaretlenebilir hâli <strong>Ansiklopedi → Saha</strong> sekmesindedir. İşaretlemeleriniz tarayıcınızda saklanır; her proje için sıfırlayıp yeniden kullanabilirsiniz.</p>

<h3>4. Ustalık yolu ve kariyer</h3>
<ul>
  <li><strong>Harness / kablaj tasarım mühendisi:</strong> Şema, kablo listesi, 3B güzergâh, seçim ve analizler. Gerekli temel: elektrik devreleri, iletim hattı, malzeme, standartlar, CAD/ECAD.</li>
  <li><strong>Üretim / proses mühendisi:</strong> Formboard, takım, işlem talimatı, verimlilik ve kalite. Krimp/lehim prosesleri ve alet doğrulaması derinlemesine öğrenilir.</li>
  <li><strong>Kalite / denetim:</strong> IPC/WHMA-A-620 eğitmenliği (CIS/CIT), denetim, kök neden analizi, AS9100/AS9102.</li>
  <li><strong>Sertifikasyon / hava elverişliliği:</strong> EWIS, DO-160, EMC, değişiklik değerlendirmesi ve uyum kanıtı.</li>
  <li><strong>Uzay ürün güvencesi / malzeme:</strong> Outgassing, ECSS/NASA standartları, temiz oda, ESD, parça izlenebilirliği.</li>
</ul>
<p>Öğrenme sırası önerisi: (1) temel elektrik + iletim hattı, (2) IPC/WHMA-A-620 Sınıf 3 farkındalığı, (3) NASA-STD-8739.4 ve krimp uygulaması, (4) konnektör katalogları ve AS85049 arka kapaklar, (5) SAE AS50881 ve DO-160, (6) MIL-STD-1553/ARINC 429/AFDX fiziksel katmanları, (7) EWIS ve hava elverişliliği, (8) uzay/askeri özel gereksinimler. Her adımda bir laboratuvarı veya gerçek bir katalog/çizim incelemesini eşleştirin.</p>

<h3>5. Etik ve güvenlik</h3>
<p>Kablaj mühendisliği, hataların uzun süre görünmediği ama sonuçlarının ağır olduğu bir alandır. Bu yüzden etik ilkeler basittir: <strong>yetkin olmadığınız işi yapmayın, yapılan işi belgeleyin, şüpheli durumu yukarı bildirin ve “çalışıyor” ile “uygun” arasındaki farkı asla karıştırmayın.</strong> Bir testin geçmesi, ürünün her koşulda güvenli olduğunu kanıtlamaz; doğru tasarım, doğru proses, doğru test ve doğru kayıt birlikte gerekir.</p>

<div class="callout field">
  <strong>Son söz.</strong> Bir uçağın ya da fırlatma aracının güvenilirliği, büyük ölçüde görünmeyen ayrıntılarda saklıdır: doğru krimplenmiş bir kontak, üç yüz altmış derece bağlanmış bir ekran, bir milimetre doğru soyulmuş bir yalıtım, okunabilir bir etiket ve eksiksiz bir test kaydı. Teldedir görev; ayrıntıdadır güvenilirlik.
</div>
`;
