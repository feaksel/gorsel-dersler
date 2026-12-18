export default String.raw`
<h3>Radarın geleceği: daha akıllı, daha bağlı, daha zor görülür</h3>
<p><strong>Malzeme ve cihaz:</strong> GaN bugünün yeni nesil AESA’larının standardı hâline gelirken araştırmacılar daha geniş bant aralıklı galyum oksit (Ga₂O₃) ve elmas tabanlı cihazları inceliyor. Bu malzemeler daha yüksek güç yoğunluğu ve sıcaklık dayanımı vaat eder; üretim maliyeti ve güvenilirliği hâlâ araştırma konusudur.</p>
<p><strong>Dijital ve yazılım tanımlı radarlar:</strong> ADC/DAC hızları arttıkça hüzmeleme, filtreleme ve dalga biçimi üretimi yazılıma taşınır. Aynı donanım, görev sırasında farklı dalga biçimleri ve bantlarla radar, haberleşme veya elektronik harp gibi farklı roller üstlenebilir (çok fonksiyonlu RF sistemleri). Orta vadede sensör füzyonu, yapay zekâ destekli tespit/sınıflandırma ve kaynak yönetimi öne çıkıyor; ancak modelin kararı tekrar üretilebilir, denetlenebilir ve karşı tedbirlere dayanıklı olmalıdır.</p>
<p><strong>Dağıtık ve koherent sistemler:</strong> Birden çok platformun (uçak, gemi, insansız hava aracı, uydu) antenlerini faz-koherent biçimde birleştirmek daha büyük sentetik açıklık, çok statik görüş ve karıştırmaya direnç sağlar. Zorluk; zaman/frekans senkronizasyonu, veri bağlantısı bant genişliği ve gecikme belirsizliğidir.</p>
<p><strong>Uzay ve yeni ufuklar:</strong> Uzay tabanlı radar (örneğin SAR uyduları ve balistik füze erken ihbar uyduları) ve pasif radar ağları, geniş alan gözetimini mümkün kılar. Kuantum radarı ve foton sayma gibi kavramlar araştırma aşamasındadır; laboratuvar gösterimleri ile operasyonel sistemler arasındaki mesafe henüz büyüktür.</p>

<h3>Elektronik harp: karıştırma ve karşı tedbirler</h3>
<table style="width:100%;border-collapse:collapse;font-size:12.5px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Karıştırma tekniği</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Nasıl çalışır?</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Karşı önlem</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">Gürültü (noise) karıştırma</td><td style="padding:6px 8px">Hedefin frekansına geniş veya dar bantta gürültü yayarak SNR’yi düşürür</td><td style="padding:6px 8px">Frekans atlama, dar hüzme, yan lob bastırma, daha uzun entegrasyon, home-on-jam</td></tr>
    <tr><td style="padding:6px 8px">DRFM tabanlı aldatma</td><td style="padding:6px 8px">Radar darbesini yakalar, gecikmeli/kopya darbelerle sahte hedef veya yanlış menzil-hız üretir</td><td style="padding:6px 8px">Darbe/frekans/polarizasyon çeşitleme, tutarlılık ve kinematik kontrolleri, AESA çoklu hüzme</td></tr>
    <tr><td style="padding:6px 8px">Kestirme / aldatıcı hedef (repeater)</td><td style="padding:6px 8px">Yankıyı yükseltip yanlış konumda gösterir</td><td style="padding:6px 8px">Monopulse, çoklu statik konum, ESM-EO füzyonu</td></tr>
    <tr><td style="padding:6px 8px">Anti-radyasyon füzesi</td><td style="padding:6px 8px">Radarın yayınına pasif olarak yönelir</td><td style="padding:6px 8px">EMCON, hüzme yönetimi, tuzak yayıcılar, hareketli konuşlanma, kısa yayın süreleri</td></tr>
  </tbody>
</table>
<p style="margin-top:10px">Elektronik harbin pasif tarafı da en az aktif taraf kadar önemlidir: ESM sistemleri düşman yayınlarını dinleyip tehdit kütüphanesiyle eşleştirir, yön ve frekans ölçer. Bu yüzden modern radarlar düşük yan lob, hızlı frekans atlama, düşük yakalanma olasılıklı dalga biçimleri ve yayın süresini kısma gibi tekniklerle “elektronik sessizlik” ile “sürekli gözetleme” arasında dinamik denge kurar.</p>

<h3>SAR ve ISAR: radarla görüntü çekmek</h3>
<p>Gerçek açıklıklı bir radarın yan açı (cross-range) çözünürlüğü <span class="inline-math">$\delta_{az}\approx R\theta_{3\text{dB}}\approx R\lambda/D$</span>’dir: menzil arttıkça kötüleşir. SAR, platform hareketi boyunca aynı bölgeye farklı açılardan bakıp yankıların faz geçmişini koherent olarak işleyerek sentetik bir açıklık <span class="inline-math">$L_s=vT$</span> oluşturur. İdeal şerit haritalama (strip-map) SAR’da yan açı çözünürlüğü:</p>
<div class="fcard">
  <span class="flabel">SAR ÇÖZÜNÜRLÜĞÜ</span>
  <div class="fmath">$$\delta_r=\frac{c}{2B},\qquad \delta_{az}\approx\frac{R\lambda}{2L_s}\ \text{(doğrusal; açısal: }\lambda/(2L_s)\text{ rad)},\qquad \delta_{az}^{\text{ideal}}\approx\frac{D}{2}$$</div>
  <p>Burada <span class="inline-math">$D$</span> gerçek anten uzunluğudur; ilginç biçimde daha küçük anten, daha geniş hüzme ve daha uzun sentetik açıklık sayesinde daha ince yan açı çözünürlüğü verebilir (menzil bağımsız!). Pratikte hareket hatası, türbülans ve hedef hareketi bu sınırı zorlar; odaklama (motion compensation, autofocus) kritik önemdedir.</p>
</div>
<p><strong>ISAR</strong> (ters SAR) ise radar sabitken hedefin (örneğin bir geminin veya uçağın) kendi dönme/ötelenme hareketini kullanarak hedefin iki boyutlu görüntüsünü oluşturur. Deniz hedeflerinde gemi yalpalama/baş-kıç vurma hareketi farklı yönlerden yankı toplanmasını sağlar; uzun izleme süresi ve yüksek bant genişliği gerekir. SAR/ISAR görüntüleme, sınıflandırma ve hedef tanıma (ATR) için güçlü bir kaynaktır. SAR yetenekleri MURAD ve FULMAR gibi hava radarlarının görev profillerinde de yer alır; ISAR daha çok deniz/yer hedeflerinin sınıflandırılmasında kullanılır.</p>

<h3>Büyük sentez: bir yankının on ilkesi</h3>
<ol>
  <li><strong>Radar denklemi her şeyi yönetir:</strong> Menzil gücün ve kazancın dördüncü köküyle ölçeklenir; güç, açıklık, gürültü ve kayıp aynı bütçenin kalemleridir.</li>
  <li><strong>Çözünürlük bant genişliğidir:</strong> Kısa darbe kadar bant genişliği ve darbe sıkıştırma; enerji ile çözünürlük çatışmasını çözer.</li>
  <li><strong>Zaman–frekans belirsizliği:</strong> PRF; menzil belirsizliği, hız belirsizliği ve tutulma arasında bir seçimdir. Hiçbir radar her üçünde birden mükemmel değildir.</li>
  <li><strong>Doppler hareketi görünür kılar:</strong> Clutter’ı bastırmanın ve yavaş hedefleri ayırmanın anahtarıdır; ancak yalnızca radyal hızı görür.</li>
  <li><strong>Hüzme açıklık ve dalga boyudur:</strong> Yan loblar ve grating loblar tasarım disiplini; ağırlıklandırma ve λ/2 aralık temel araçlardır.</li>
  <li><strong>AESA gücü dağıtır:</strong> Hız, zarif bozulma ve çoklu görev kazandırır; bedeli maliyet, güç ve ısıdır.</li>
  <li><strong>Tespit istatistiksel bir karardır:</strong> CFAR, entegrasyon ve Pd/Pfa dengesi; gürültü ve clutter olmadan radar tasarlanamaz.</li>
  <li><strong>Deniz fiziği her şeyi değiştirir:</strong> Ufuk, multipath lobing, deniz clutter’ı ve atmosferik kanallar; alçak hedefte güç değil görüş geometrisi kazanır.</li>
  <li><strong>Gemi radarı bir süittir:</strong> Arama, takip, atış kontrolü, aydınlatma, IFF ve EO; hepsi savaş yönetim sisteminde tek bir hava resminde birleşir.</li>
  <li><strong>Türkiye bu bilimin her katmanında:</strong> CENK, ÇAFRAD, AKREP, ALPER, MURAD, ALP, KALKAN ve daha fazlası; millî radar ekosistemi artık tasarım, üretim, test ve ihracat yapabilen bir bütündür.</li>
</ol>

<div class="callout">
  <strong>Nereye bakmalı?</strong> Radar öğrenmeye devam etmek için: Skolnik’in <em>Introduction to Radar Systems</em> ve <em>Radar Handbook</em>’ı, Richards’ın <em>Principles of Modern Radar</em> serisi, Stimson’ın <em>Introduction to Airborne Radar</em>’ı, Mahafza’nın <em>Radar Systems Analysis and Design Using MATLAB</em>’ı ve NATO/STANAG belgeleri. Üretici broşürlerini okurken bu kitaptaki “menzil türleri” ve “tanımlı koşullar” çerçevesini kullanın.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir radarın geleceğini ya da üstünlüğünü ilan eden haberlere şüpheyle yaklaşın: ölçüm koşulları, karşı tedbirler ve entegrasyon gerçekliği olmadan hiçbir teknoloji tek başına zafer getirmez. Öğrenmenin en kalıcı yolu, elinize bir hesap makinesi alıp bu bölümlerdeki denklemleri kendi sayılarınızla yeniden çalıştırmaktır.
</div>
`;
