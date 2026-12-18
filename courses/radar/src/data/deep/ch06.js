export default String.raw`
<h3>AESA'nın yapı taşı: T/R modülü</h3>
<p>Aktif elektronik taramalı dizide (AESA) her anten elemanının arkasında kendi gönderme-alma modülü bulunur. Modülün görevleri:</p>
<ul>
  <li><strong>Gönderme:</strong> Faz kaydırıcı ve kazanç kontrolü → güç yükselteci (PA) → sirkülatör → anten elemanı.</li>
  <li><strong>Alma:</strong> Anten elemanı → sirkülatör/limitleyici → düşük gürültülü yükselteç (LNA) → faz/Genlik kontrolü → birleştirme ağı (analog) veya ADC (dijital).</li>
  <li><strong>Kontrol:</strong> her modülün fazı, genliği ve sağlık durumu; sıcaklık ve akım telemetrisi.</li>
</ul>
<p>Sirkülatör, aynı anten elemanını verici ve alıcı arasında paylaştıran üç kapılı ferrit bir elemandır; verici darbesi sırasında alıcıyı koruyan limitleyici (PIN diyot veya GaN limiter) çok hassas LNA’nın yanmasını engeller. T/R modülleri çoğunlukla çok katmanlı seramik/PCB üzerine kurulu MMIC (monolitik mikrodalga tümleşik devre) yongalarıyla, ısıyı gövdeye ileten metal tabanlı paketlerde üretilir. Bir gemide binlerce modül, havada yüzlerce–binlerce modül bulunabilir.</p>

<h3>Zarif bozulma ve güvenilirlik</h3>
<p>Bir AESA'da <span class="inline-math">$N$</span> modülden <span class="inline-math">$N_f$</span> tanesi arızalanırsa dizi kazancı yaklaşık <span class="inline-math">$1-N_f/N$</span> oranında azalır; yani dB kaybı <span class="inline-math">$10\log_{10}(1-N_f/N)$</span> olur. %5 modül kaybı ≈ −0,22 dB, %10 kayıp ≈ −0,46 dB, %30 kayıp ≈ −1,55 dB kayıptır. Bu, PESA'daki tek merkezi verici arızasının radarı tamamen kör etmesinin karşıtlığıdır. Güvenilirlik açısından AESA'ların ortalama arıza aralığı (MTBF) çok yüksektir; modüller sahada tek tek değiştirilebilir (LRU/MRU mantığı). Ancak arızalı modüllerin fazı rastgele dağıldığında yan lob seviyeleri yükselebilir; kalibrasyon ve izleme yazılımı bu modülleri devre dışı bırakır.</p>

<h3>GaAs'ten GaN'a: güç, verim ve ısı</h3>
<table style="width:100%;border-collapse:collapse;font-size:13px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Özellik</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">GaAs (galyum arsenik)</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">GaN (galyum nitrür)</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">Bant aralığı</td><td style="padding:6px 8px">~1,42 eV</td><td style="padding:6px 8px">~3,4 eV</td></tr>
    <tr><td style="padding:6px 8px">Kırılma alanı</td><td style="padding:6px 8px">Düşük</td><td style="padding:6px 8px">Çok yüksek (~10×)</td></tr>
    <tr><td style="padding:6px 8px">Güç yoğunluğu</td><td style="padding:6px 8px">Orta</td><td style="padding:6px 8px">Çok yüksek</td></tr>
    <tr><td style="padding:6px 8px">Verim (PAE)</td><td style="padding:6px 8px">Orta</td><td style="padding:6px 8px">Yüksek</td></tr>
    <tr><td style="padding:6px 8px">Termal zorluk</td><td style="padding:6px 8px">Daha düşük ısı akısı</td><td style="padding:6px 8px">Çok yüksek ısı akısı; iyi soğutma şart</td></tr>
    <tr><td style="padding:6px 8px">Radar önemi</td><td style="padding:6px 8px">İlk AESA'lar, düşük maliyetli diziler</td><td style="padding:6px 8px">Yeni nesil uzun menzilli / yüksek güçlü AESA'lar (CENK 300/400-N, ÇAFRAD, MURAD)</td></tr>
  </tbody>
</table>
<p style="margin-top:10px">GaN yüksek güç ve verimi sayesinde aynı anten alanında daha uzun menzil veya daha az modülle aynı performans sağlar; ayrıca daha geniş bantta çalışabilir. Bedeli ısıdır: bir modül %30–50 verimle çalışıyorsa DC gücünün %50–70'i ısıya dönüşür. Gemi radarlarında soğuk plaka üzerinden sıvı soğutma (glikol-su), uçak radarlarında yakıt ısı değiştiricisi veya hava soğutma kullanılır. Sıcaklık yükseldikçe PA kazancı ve verimi düşer; bu yüzden termal tasarım RF tasarımla eşzamanlı yürütülür.</p>

<div class="worked">
  <h4>Çözümlü örnek: modül sayısı ve güç</h4>
  <ol>
    <li>Bir X-bandı AESA'da 1.000 modül ve modül başına 20 W tepe RF güç olsun: toplam tepe güç 20 kW.</li>
    <li>%10 görev döngüsünde ortalama RF gücü 2 kW; PA verimi %35 ise DC girişi <span class="inline-math">$2/0{,}35\approx5{,}7\ \text{kW}$</span>, atık ısı ≈ 3,7 kW (RF çıkışı hedefe gider; kalanı ısıdır).</li>
    <li>100 modül arızalansa kazanç kaybı <span class="inline-math">$10\log_{10}(0{,}9)=-0{,}46\ \text{dB}$</span>; menzil kaybı <span class="inline-math">$10^{-0{,}46/40}\approx0{,}974$</span>, yani %2,6.</li>
    <li>Modül başına 20 W yerine 40 W'a çıkılsa (aynı modül sayısı, daha iyi soğutma) menzil <span class="inline-math">$2^{1/4}=1{,}19$</span> kat artar; ama ısı yükü de iki katına çıkar.</li>
  </ol>
</div>

<h3>Dijital hüzmeleme, MIMO ve bilişsel radar</h3>
<p><strong>Dijital hüzmeleme (DBF):</strong> her elemanın (veya alt dizinin) çıkışı ayrı ADC'lerle sayısallaştırılırsa hüzme oluşturma FFT/çarpma işlemine dönüşür. Aynı anda birden çok alım hüzmesi üretilebilir, her hüzmenin yan lobları adaptif olarak bastırılabilir. Uçak radarlarında alt dizi seviyesinde DBF (MURAD'da olduğu gibi), büyük sabit yüzeyli radarlarda ise alt dizi veya eleman seviyesinde DBF kullanılır. Donanım maliyeti ve veri hacmi en büyük kısıttır.</p>
<p><strong>MIMO radar:</strong> farklı elemanlardan dik (orthogonal) dalga biçimleri yayarak <span class="inline-math">$N_t\times N_r$</span> sanal dizi oluşturur; uzaysal çözünürlük ve parametre kestirimi artar. Bedeli, toplam gücün dalga biçimleri arasında bölünmesi ve alıcıda daha karmaşık işlemedir.</p>
<p><strong>Bilişsel radar:</strong> spektrumu dinler, karıştırma ve clutter ortamına göre frekans, PRF, dalga biçimi, bakış süresi ve hüzme planını gerçek zamanlı değiştirir. "En az karıştırılan frekans" (LJF) seçimi, ÇAFRAD METE broşüründe de listelenen bir örnektir.</p>

<h3>ECCM: elektronik karşı-karşı tedbirler</h3>
<table style="width:100%;border-collapse:collapse;font-size:13px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Tehdit</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Etkisi</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Radarın cevabı</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">Gürültü karıştırma</td><td style="padding:6px 8px">Gürültü tabanını yükseltir, menzili kısaltır</td><td style="padding:6px 8px">Frekans atlama, dar hüzme, düşük yan lob, darbe entegrasyonu, karıştırıcıya doğru gitme (home-on-jam)</td></tr>
    <tr><td style="padding:6px 8px">Aldatma (DRFM)</td><td style="padding:6px 8px">Sahte hedef, yanlış menzil/hız</td><td style="padding:6px 8px">Darbe çeşitleme, frekans atlama, polarizasyon çeşitleme, iz tutarlılık kontrolleri</td></tr>
    <tr><td style="padding:6px 8px">Yan lob karıştırma</td><td style="padding:6px 8px">Yan lobdan sızan güçlü girişim</td><td style="padding:6px 8px">Düşük yan lob ağırlıklandırma, yan lob bastırma (SLB), adaptif boşluk (nulling)</td></tr>
    <tr><td style="padding:6px 8px">Anti-radyasyon füzesi</td><td style="padding:6px 8px">Yayına kilitlenip radarı vurur</td><td style="padding:6px 8px">Yayın kısma (EMCON), dar hüzme/tarama deseni değiştirme, yem/tuzak yayıcılar, hızlı konuşlanma</td></tr>
  </tbody>
</table>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> "AESA karıştırılamaz" yanlıştır; güçlü ve akıllı karıştırma hâlâ etkilidir, AESA sadece daha çevik ve dayanıklıdır. "Her modülün ayrı vericisi olması gücü sınırsız yapar" yanlış: toplam güç modül sayısı × modül gücüyle sınırlıdır, ayrıca ısı ve DC güç bütçesi belirleyicidir. "Dijital hüzmeleme = daha iyi menzil" değildir; asıl kazancı esneklik, çoklu hüzme ve adaptif bastırmadır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> AESA'nın gerçek performansını broşürdeki modül sayısından değil; modül başına RF gücü, görev döngüsü, soğutma kapasitesi, anten açıklığı ve kalibrasyon kalitesinden okumak gerekir. Bir arıza sonrası yan lob yükselmesi, yanlış alarm artışı ve iz kaybıyla kendini gösterebilir; BIT (built-in test) kayıtlarını düzenli izleyin.
</div>
`;
