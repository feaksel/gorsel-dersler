export default String.raw`
<h3>Ataletsel ve uydu navigasyonunun tamamlayıcılığı</h3>
<p>INS ve GNSS’in hata spektrumları neredeyse zıttır. INS yüksek frekansta (100–2000 Hz) düşük gürültüyle dinamik hareketi ölçer, dış sinyale ihtiyaç duymaz; fakat bias ve gürültüsü entegrasyonla büyür. GNSS düşük frekansta (1–10 Hz) mutlak ve sınırlı hatalı konum verir; ama gürültülü, gecikmeli ve kesintiye açıktır. Füzyonun amacı bu iki hata spektrumunu Kalman filtresiyle birleştirerek her ölçekte düşük belirsizlik elde etmektir.</p>
<table>
  <thead><tr><th>Mimari</th><th>Ölçüm</th><th>Üstünlük</th><th>Sınır</th></tr></thead>
  <tbody>
    <tr><td>Gevşek bağlı</td><td>GNSS konum/hız çözümü</td><td>Basit, modüler, alıcı bağımsız</td><td>≥4 uydu; GNSS filtresi gecikme/gürültü ekler</td></tr>
    <tr><td>Sıkı bağlı</td><td>Ham sözde mesafe ve Doppler</td><td>3 uyduyla sürer; uydu bazında ağırlık</td><td>Zaman senkronu, durum boyutu büyür</td></tr>
    <tr><td>Derin bağlı</td><td>Takip döngüsüne geri besleme</td><td>Zayıf sinyal, karıştırma, yüksek dinamik</td><td>Alıcı iç yazılımına erişim</td></tr>
  </tbody>
</table>

<h3>Yardımcı sensörler: barometre, manyetometre ve ZUPT</h3>
<p><strong>Barometre</strong> basınçtan yükseklik kestirir (ISA troposfer modeli): $h\approx44\,330\,[1-(p/p_0)^{1/5{,}255}]$; deniz seviyesinde 1 hPa yaklaşık 8,3 m’ye karşılık gelir. Kısa vadede santimetre–metre altı düşey bilgi verir, ancak hava basıncı değişimleriyle saatler içinde onlarca metre sürüklenir; bu yüzden GNSS veya harita yüksekliğiyle düzeltilir. <strong>Manyetometre</strong> baş açısını sıfır hızda bile sınırlar; kalibrasyon ve yerel sapma modeli kalitesi kadar iyidir. <strong>ZUPT</strong> (Zero-Velocity Update), yaya ayağı yere bastığında gerçek hızın sıfır olduğu bilgisini sanal ölçüm $\mathbf z=\mathbf 0$, $\mathbf H=[\mathbf 0\ \mathbf I\ \mathbf 0]$ olarak filtreye verir; hız hatasını ve dolaylı olarak ivmeölçer biasını sıfıra çeker.</p>
<div class="fcard">
  <span class="flabel">ZUPT ÖLÇÜM MODELİ</span>
  <div class="fmath">$$\mathbf z_{\text{ZUPT}}=\mathbf 0=\mathbf v+\mathbf v_{\text{noise}},\qquad
  \mathbf R_{\text{ZUPT}}\approx\sigma_v^2\mathbf I,\qquad \sigma_v\approx0{,}02\text{–}0{,}1\ \text{m/s}$$</div>
  <p>Duruş algılama (stance detection) için ivme büyüklüğünün $g$ çevresindeki değişimi ve açısal hız büyüklüğünün küçüklüğü kullanılır. ZUPT yalnızca gerçekten duruş fazında uygulanmalıdır; hareket sırasında uygulanırsa filtre hızı sıfıra çeker ve ciddi hata üretir.</p>
</div>

<h3>Faktör grafikleri, IMU ön entegrasyonu ve döngü kapama</h3>
<p>Kalman filtresi problemi ileri yönde özyinelemeli çözer; geçmişte yapılan bir hatayı sonradan fark ettiğinde geriye dönük düzeltme yeteneği sınırlıdır. Faktör grafiği yaklaşımı tüm zaman adımlarını (poz durumlarını) düğüm, ölçümleri ve hareket kısıtlarını kenar olarak modeller ve tüm düğümleri birlikte en iyiler:</p>
<div class="fcard">
  <span class="flabel">MAP EN İYİLEME</span>
  <div class="fmath">$$\hat{\mathbf X}=\arg\min_{\{\mathbf x_i\}}\left(\sum_{i}\|\mathbf r_{\text{IMU}}(\mathbf x_i,\mathbf x_{i+1})\|^2_{\Sigma_{\text{IMU}}}+\sum_{j}\|\mathbf r_{\text{GNSS}}(\mathbf x_{k_j},\mathbf z_j)\|^2_{\Sigma_z}+\sum_{l}\|\mathbf r_{\text{loop}}(\mathbf x_a,\mathbf x_b)\|^2_{\Sigma_{\text{loop}}}\right)$$</div>
  <p>İki anahtar kare arasındaki yüzlerce IMU ölçümü <strong>ön entegrasyon</strong> ile tek bir göreli hareket faktörüne indirgenir (Forster ve ark., 2017). Bu, grafiğin düğüm başına birkaç kenarla hafif kalmasını sağlar. En iyileme Gauss-Newton veya Levenberg-Marquardt ile seyrek doğrusal sistem çözülerek yapılır (iSAM2, Ceres). Görsel atalet odometrisi (VIO) ve LiDAR atalet odometrisi (LIO), kamera/LiDAR özellikleri ile IMU ön entegrasyonunu birleştirir; döngü kapama eski bir yeri tanıyıp grafiğe kısıt ekleyerek biriken sürüklenmeyi geriye dönük sıfırlar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Barometrik yükseklik ve basınç</h4>
  <ol>
    <li>Deniz seviyesi basıncı $p_0=1013{,}25$ hPa iken ölçülen basınç $p=1003{,}25$ hPa olsun (10 hPa düşüş).</li>
    <li>$p/p_0=0{,}99013$; $(0{,}99013)^{0{,}190295}\approx e^{0{,}190295\times(-0{,}009918)}=e^{-0{,}001887}=0{,}998115$.</li>
    <li>$h=44\,330\times(1-0{,}998115)=44\,330\times0{,}001885\approx83{,}5$ m. Kısa mesafede 1 hPa $\approx8{,}35$ m kuralı bu sonuçla uyumludur.</li>
    <li>Aynı gün hava basıncı 8 hPa düşerse barometre aynı yükseklikte $+67$ m hata gösterir. GNSS irtifasıyla her dakika düzeltilen bir barometre bu sürüklenmeyi ortak mod olarak çıkarır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — GNSS kesintisinde kovaryans büyümesi ve dönüş</h4>
  <ol>
    <li>Konum kestirimi GNSS’ten yeni güncellenmiş: $\sigma^2=4$ m². GNSS 10 s kesildi; modelde süreç gürültüsü $q=0{,}5$ m²/s³ ve sabit hız varsayımı kullanılıyor.</li>
    <li>10 s sonunda konum varyansı yaklaşık $P\approx P_0+q t^3/3=4+0{,}5\times1000/3=170{,}7$ m², yani $\sigma\approx13{,}1$ m olur (hız belirsizliğinin konuma yansımasıyla birlikte).</li>
    <li>GNSS geri geldiğinde ölçüm varyansı $R=4$ m² ise kazanç $K=170{,}7/(170{,}7+4)=0{,}977$; yeni varyans $(1-K)\times170{,}7=3{,}9$ m², yani $\sigma$ tek adımda tekrar $\approx2$ m’ye iner.</li>
    <li>Kesinti sırasında INS hatası gerçekte bu modelden farklı büyüyebilir (bias ve tilt nedeniyle); bu yüzden Q gerçek atalet hatasına göre seçilmeli ve kesinti sonrası yenilik vektörünün $2\sigma$ içinde kalıp kalmadığı kontrol edilmelidir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — ZUPT’un hız biasına etkisi</h4>
  <ol>
    <li>Yaya adımında ivme biası $b_a=0{,}02$ m/s² ve adım süresi $0{,}5$ s olsun; ZUPT olmadan her adımda hız hatası $0{,}02\times0{,}5=0{,}01$ m/s birikir.</li>
    <li>10 adım sonra $0{,}10$ m/s hız hatası ve dolaylı konum kayması oluşur. ZUPT her duruşta $\sigma_v=0{,}05$ m/s sanal ölçümle hızı sıfıra çektiğinde bu birikim engellenir.</li>
    <li>Biasın kendisi de gözlemlenebilir hâle gelir: iki adım arasındaki hız artışı ile sıfır hız bilgisi karşılaştırılarak $b_a$ kestirilir; tipik olarak yaya INS’inde saatte yüzlerce metrelik sürüklenme onlarca metreye indirilir.</li>
    <li>Ancak koşu veya merdiven çıkışında duruş fazı kaybolur; ZUPT kapısı yanlış tetiklenirse hız yapay olarak sıfırlanır. Bu yüzden eşikler ivme ve dönüş istatistikleriyle birlikte ayarlanır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Sıkı bağlı füzyonda GNSS ölçümlerini birbirinden bağımsız sanmak ve aynı uyduyu hem konum çözümü hem ham sözde mesafe olarak iki kez saymak (çift sayma). Ayrıca gevşek bağlı çözümde alıcının zaman gecikmesini hesaba katmamak, yüksek dinamikli araçlarda ölçümün 50–200 ms eski kalmasına ve yenilik vektörünün sistematik kaymasına yol açar. Faktör grafiğinde döngü kapama kısıtını yanlış bir eşleştirmeyle eklemek ise tüm yörüngeyi bozar; bu yüzden eşleştirme için tutarlılık ve RANSAC/artık kontrolleri gerekir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Füzyon sistemini değerlendirirken tek bir uçuş/sürüş değil, senaryo matrisi çalıştırın: açık gökyüzü, kentsel kanyon, tünel/orman kesintisi, yüksek manevra, düşük sıcaklık, titreşim. Her senaryoda yenilik dizisi, NIS ortalaması, kovaryans tutarlılığı ve kesinti sonrası toparlanma süresini kaydedin. Ayrıca sensör arızalarını simüle edin (GNSS donması, manyetometre bozulması, barometre sıçraması) ve filtrenin sağlıklı sensörlerle ayakta kalıp kalmadığını doğrulayın.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, bölüm 9–13, Artech House, 2013.</li>
  <li>J. A. Farrell, <em>Aided Navigation: GPS with High Rate Sensors</em>, McGraw-Hill, 2008.</li>
  <li>C. Forster, L. Carlone, F. Dellaert &amp; D. Scaramuzza, “On-Manifold Preintegration for Real-Time Visual-Inertial Odometry”, <em>IEEE Trans. Robotics</em>, 33(1):1–21, 2017.</li>
  <li>M. Kaess ve ark., “iSAM2: Incremental Smoothing and Mapping Using the Bayes Tree”, <em>International Journal of Robotics Research</em>, 31(2):216–235, 2012.</li>
</ul>
`;
