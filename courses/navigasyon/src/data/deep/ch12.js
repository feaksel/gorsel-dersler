export default String.raw`
<h3>Sahada navigasyon: uygulamaya göre gereksinimler</h3>
<p>Her uygulama farklı bir doğruluk, güncelleme hızı, bütünlük ve dayanıklılık dengesi kurar. Bir dört rotorlu İHA’nın iç kontrol döngüsü 200–1000 Hz tutum, 50–100 Hz konum ister; otonom bir araçta konum belirsizliği şerit genişliğinin çok altında (desimetre) olmalı ve sensör arızasında güvenli duruş garanti edilmelidir. Gemi ve denizaltı günler süren görevlerde düşük sürüklenme, füze ve uzay aracı ise dış sinyal olmadan uzun süreli atalet doğruluğu ister.</p>
<table>
  <thead><tr><th>Uygulama</th><th>Tipik sensör seti</th><th>Gereksinim</th><th>Kritik risk</th></tr></thead>
  <tbody>
    <tr><td>Çok rotorlu İHA</td><td>IMU, GNSS, baro, mag, optik akış/VIO</td><td>Tutum 100+ Hz, konum 1–3 m (RTK’da cm)</td><td>Titreşim, GNSS kesintisi, pervane manyetik gürültüsü</td></tr>
    <tr><td>Otonom araç</td><td>RTK GNSS, IMU, LiDAR, kamera, harita</td><td>10–20 cm konum, fail-operational</td><td>Kentsel kanyon, hava koşulları, yazılım doğrulaması</td></tr>
    <tr><td>Gemi</td><td>Jiroskop pusulası, INS, GNSS, radar</td><td>Rota ve konum sürekliliği</td><td>Jiroskop sürüklenmesi, GNSS aldatma</td></tr>
    <tr><td>Denizaltı</td><td>INS, seyir hesabı, yıldız/akustik</td><td>Saatlerce düşük sürüklenme</td><td>Yüzeyde hizalama, batimetri bilgisi</td></tr>
    <tr><td>Füze</td><td>Atalet güdümü (gyro + ivmeölçer)</td><td>Uçuş süresi boyunca yüksek doğruluk</td><td>Bias, titreşim, sıcaklık, karşı önlem</td></tr>
    <tr><td>Uçak</td><td>IRS, GNSS, baro, VOR/DME/ILS</td><td>PBN/RNP hata sınırı garantisi</td><td>Bütünlük (RAIM/ABAS), iyonosfer</td></tr>
    <tr><td>Uzay aracı</td><td>IMU, yıldız izleyici, DSN radyo</td><td>Yörünge ve tutum doğruluğu</td><td>Radyasyon, gecikme, otonomi</td></tr>
  </tbody>
</table>

<h3>İHA ve otonom araçlarda füzyon mimarisi</h3>
<p><strong>İHA’larda</strong> iç döngü IMU’dan gelen tutum kestirimiyle motor devirlerini saniyede yüzlerce kez günceller. Dış döngü GNSS konumu, barometre irtifası ve manyetometre baş açısını bir Kalman filtresinde birleştirir. Kapalı alan veya GNSS bozulmasında görsel atalet odometrisi (VIO) veya optik akış devreye girer; optik akış zemin dokusuna ihtiyaç duyar ve irtifa ile ölçeklenir. Sürü navigasyonunda İHA’lar göreli konum/mesafe ölçümlerini paylaşarak birbirlerinin mutlak konum bilgisini destekler; bu, komşu düğümlerin konumlarının da durum vektörüne eklenmesini (kovaryans korelasyonuyla) gerektirir.</p>
<p><strong>Otonom araçlarda</strong> konumlama tek sensörle değil bir yığınla yapılır: RTK GNSS harita koordinatında santimetre sağlar; IMU ve tekerlek odometrisi yüksek hızlı süreklilik verir; LiDAR ve kamera hem çevre algısı hem de haritaya göre konumlama (map matching) için kullanılır. GNSS kesildiğinde LIO/VIO ve önceden çıkarılmış yüksek çözünürlüklü harita ile konum korunur. Emniyet tarafında sensör arızası tespiti, çapraz kontrol ve güvenli duruş (fail-safe) / sınırlı sürüş (fail-operational) mimarileri gerekir.</p>

<h3>Deniz, denizaltı ve kutup navigasyonu</h3>
<p>Gemide jiroskop pusulası hakiki kuzeyi verir, INS rota ve hızı entegre eder, GNSS mutlak konum sağlar; radar ve akıntı kestirimi kıyı seyrinde çapraz kontrol sunar. Denizaltılar yüzeyde veya periskop derinliğinde GNSS ile hizalanır; dalışta yalnızca INS, seyir hesabı ve gerektiğinde yıldız gözlemi, akustik konum belirleme veya deniz tabanı haritası kullanılır. Yüksek doğruluklu bir navigasyon sınıfı INS’in sürüklenmesi 1 deniz mili/gün (1 NM = 1852 m) mertebesindedir; periyodik düzeltmelerle birçok görev için yeterli olur. Kutuplara yaklaşıldığında meridyenler kutuplarda birleşir, hakiki kuzey tanımsızlaşır ve pusula hatları (loxodrome) anlamını yitirir; bu nedenle kutup bölgelerinde grid kuzeyi, ataletsel çerçeve ve büyük daire rotaları kullanılır.</p>

<h3>Füzeler, uçaklar ve uzay araçları</h3>
<p>Balistik füzelerde güdüm tamamen ataletseldir: fırlatmadan itki kesilene kadar ivmeölçer ve jiroskop verileri entegre edilerek hız ve konum hesaplanır; dış sinyal kullanılmadığı için karıştırmadan etkilenmez. Uçaklarda ataletsel referans sistemi (IRS) GNSS, barometrik irtifa ve yer istasyonlarıyla birlikte çalışır; performansa dayalı navigasyon (PBN) hava sahasında RNP/RNAV hata sınırlarını garanti eder. Uzay araçlarında IMU, yıldız izleyiciler ve Dünya istasyonlarından gelen radyo ölçümleri birleşir; Apollo’nun AGC’si ve IMU’su 1969 Ay görevlerinde bu zincirin ilk büyük sınavıydı.</p>

<h3>Gelecek yönelimleri</h3>
<ul>
  <li><strong>Kuantum sensörler:</strong> soğuk atom interferometreleri ivme ve dönüşü çok düşük sürüklenmeyle ölçebilir; günümüzde laboratuvar ve erken saha prototipleri düzeyindedir.</li>
  <li><strong>Çip ölçeğinde atom saatleri (CSAC):</strong> nanosaniye mertebesinde zamanlama ile GNSS kesintisinde saat tutma ve derin uzayda otonom zamanlama sağlar.</li>
  <li><strong>LEO PNT:</strong> alçak yörünge takımyıldızları daha güçlü sinyal ve yeni geometriyle GNSS’e yedek ve bütünlük katmanı olabilir.</li>
  <li><strong>Öğrenmeye dayalı modeller:</strong> nöral atalet odometrisi ve öğrenilmiş dinamik modeller klasik filtrelerle melezlenirken güvenlik ve belirsizlik garantileri kritik kalır.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 1 — İHA algı dizisi gecikme bütçesi</h4>
  <ol>
    <li>IMU 200 Hz (5 ms örnekleme), tutum kestirimi 1 ms işlem; iç döngü toplam gecikmesi $\approx6$ ms. 30 m/s hızla giden bir İHA bu sürede 18 cm yol alır; tutum kontrolü için kabul edilebilir.</li>
    <li>GNSS 5 Hz gelir (200 ms aralık) ve alıcı çözümü 50 ms gecikmeli olsun; konum ölçümünün ortalama yaşı $100+50=150$ ms, bu da 30 m/s’de 4,5 m zamanlama hatası demektir.</li>
    <li>Bu yüzden GNSS ölçümü filtreye verilmeden önce zaman damgasıyla uygun duruma geri yayılır (measurement time alignment) veya filtre zaman kaydırmalı (delayed-state) çalışır. Aksi hâlde 30 m/s’de 4–5 m’lik sistematik gecikme hatası oluşur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Otonom araçta konumlama hata bütçesi</h4>
  <ol>
    <li>RTK GNSS yatay 1σ $=2$ cm, harita hatası $=5$ cm, zaman senkronu hatası 1 ms $\times$ 30 m/s $=3$ cm, LiDAR eşleştirme artığı $=4$ cm olsun.</li>
    <li>Bağımsız kaynaklar varsayılırsa karesel toplam $\sqrt{2^2+5^2+3^2+4^2}=\sqrt{54}\approx7{,}3$ cm olur.</li>
    <li>%95 güven düzeyi için 2B çarpanı 2,45 alınırsa $\approx18$ cm. Şerit genişliği 3,5 m olan bir yolda bu, şerit merkezinin oldukça güvenli biçimde bilinmesi demektir; ancak hata kaynakları korelasyonluysa toplam daha büyük olabilir.</li>
    <li>Harita hatası 20 cm’ye çıkarsa toplam $\sqrt{4+400+9+16}\approx20{,}7$ cm (1σ), %95’te 51 cm’ye ulaşır. Bu, harita güncelliğinin sensör kalitesi kadar belirleyici olduğunu gösterir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Denizaltı INS sürüklenmesi ve düzeltme</h4>
  <ol>
    <li>1 deniz mili/gün sınıfı bir INS için 24 saatlik dalışta sürüklenme 1852 m’dir; 6 saatte doğrusal yaklaşımla $\approx463$ m.</li>
    <li>Dalış ortasında bir yıldız gözlemi veya akustik konum düzeltmesi $\sigma=200$ m belirsizlikle yapılırsa Kalman filtresi bu ölçümü INS kestirimiyle birleştirir; kalan belirsizlik $\approx\sqrt{(463^{-2}+200^{-2})^{-1}}\approx182$ m’ye iner.</li>
    <li>Düzeltme yapılmazsa 48 saatte sürüklenme 3,7 km’yi aşar. Bu sayı, denizaltı görev planlamasında periyodik yıldız/akustik fiks ihtiyacını nicel olarak gösterir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Füzyon her hatayı düzeltir” sanmak. Kalman filtresi yalnızca modelde temsil edilen ve ölçümlerle gözlemlenebilen hataları düzeltebilir; gözlemlenemeyen bir bias (örneğin uzun süre sabit hızda giden araçta ivme biası ile konum kaymasının ayrışamaması) filtrenin özgüvenini artırırken gerçek hatayı büyütmeye devam eder. Ayrıca otonom sistemlerde “GNSS var” varsayımıyla tek sensöre bağımlı mimari kurmak, aldatma ve karıştırmaya karşı sistemin tamamen savunmasız kalmasına yol açar. Kutup bölgelerinde manyetik pusulayı hakiki kuzey gibi kullanmak da klasik bir saha hatasıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Göreve çıkmadan önce sensör sağlık kontrol listesi: (1) tüm sensörlerin zaman damgaları aynı saat kaynağına senkron mu ve gecikmeleri ölçülmüş mü? (2) GNSS anteni konumu ile IMU arasındaki kol (lever arm) kalibre edilmiş mi? (3) yedekli sensörler birbirini çapraz kontrol ediyor mu (örneğin iki GNSS alıcısı, iki IMU)? (4) kesinti senaryosunda filtre davranışı ve güvenli mod geçişi test edildi mi? (5) tüm ham veri ve yenilik istatistikleri uçuş sonrası analiz için kaydediliyor mu? Bu kontroller, laboratuvarda mükemmel çalışan bir sistemin sahada güvenilir kalmasını sağlar.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, 2. baskı, Artech House, 2013.</li>
  <li>FAA, <em>Performance-Based Navigation (PBN) Manual</em> (Doc 9613), ICAO, 2013.</li>
  <li>NASA, <em>Apollo Guidance, Navigation, and Control</em> ve Apollo Guidance Computer teknik raporları.</li>
  <li>RTCA DO-229 / DO-384 ve EUROCAE ED-259, GNSS alıcı ve bütünlük standartları.</li>
</ul>
`;
