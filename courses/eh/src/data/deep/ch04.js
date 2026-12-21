export default String.raw`
<h3>Aldatma ve sayısal RF belleği (DRFM)</h3>
<p>Aldatma, radarın ölçüm zincirini yanlış bilgiyle besleme sanatıdır. Radar menzili gecikmeden, hızı Doppler kaymasından, yönü anten açısından çıkarır. Bu bölümde menzil/hız/açı kapısı çekme tekniklerini, DRFM’in çalışma prensibini ve aldatmaya karşı koruma yöntemlerini inceliyoruz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> DRFM ve aldatma zinciri burada bir sistem mühendisliği ve sinyal işleme eğitimi olarak ele alınır. Gerçek bir aldatıcıya ait parametre, zamanlama veya kod tarifi verilmez.
</div>

<h3>Menzil kapısı çekme (RGPO)</h3>
<p>Radar, hedef yankısını dar bir zaman penceresinde (menzil kapısı) izler. Kopya yankının radar darbesine göre gecikmesi $\tau_d$ ise sahte hedefin menzil kayması:</p>
<p>$$\Delta R = \frac{c\,\tau_d}{2}$$</p>
<p>tutar. RGPO’da kopya önce gerçek yankının hemen yanında ($\tau_d$ küçük) ve benzer genlikte üretilir; kapı içinde kaldıktan sonra $\tau_d$ kademeli olarak artırılır. Radar en güçlü yankıyı izlediği için kapı yavaşça sahte hedefe kayar. Çekme hızı $\dot R = c\,\dot\tau_d/2$ radarın takip döngüsünün izleyebileceği hızla uyumlu olmalıdır; çok hızlı olursa kopya kapıdan çıkar, çok yavaş olursa gerçek yankı baskın kalır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Gecikme ve menzil kayması</h4>
  <ol>
    <li>Gerçek hedef $R_0 = 60\ \text{km}$; kopya $120\ \text{m/s}$ hızla $2{,}5\ \text{s}$ boyunca çekiliyor.</li>
    <li>Menzil kayması $\Delta R = 120 \times 2{,}5 = 300\ \text{m}$.</li>
    <li>Gerekli ek gecikme $\tau_d = 2\Delta R/c = 2\times300 / 3\times10^8 = 2{,}0\ \mu\text{s}$.</li>
    <li>Radar darbesinin menzil çözünürlüğü $\tau = 1\ \mu\text{s}$ ise $\Delta R_{res} = c\tau/2 = 150\ \text{m}$; 300 m’lik kayma iki çözünürlük hücresine karşılık gelir.</li>
  </ol>
</div>

<h3>Hız ve açı kapısı çekme</h3>
<p>Hız kapısı (VGPO), kopyanın taşıyıcı frekansını kaydırarak Doppler kaymasını değiştirir. Frekans kaydırması $\Delta f$ ise buna karşılık gelen radyal hız kayması:</p>
<p>$$\Delta v_r = \frac{\lambda\,\Delta f}{2} \quad(\text{radar çift yönlü ölçümde}, \ f_d = -2v_r/\lambda)$$</p>
<p>Pasif ESM’de ise tek yönlü gözlem olduğu için $f_d = -v_r/\lambda$ kullanılır. Açı aldatma (AGPO), monopulse radarın toplam-fark kanal karşılaştırmasını bozacak biçimde kopya sinyalin genlik ve fazını değiştirmeye dayanır. Monopulse tek darbede açı ölçtüğü için basit genlik aldatması zordur; ancak koherent ve faz kontrolü yapılabilen kopyalar hâlâ risk oluşturur.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Doppler’den hız kayması</h4>
  <ol>
    <li>X bandı radar $f = 10\ \text{GHz}$ → $\lambda = 3\ \text{cm}$.</li>
    <li>Kopyada $\Delta f = 2\ \text{kHz}$ frekans kayması uygulanırsa çift yönlü hız kayması $\Delta v_r = \lambda\Delta f/2 = 0{,}03\times2000/2 = 30\ \text{m/s}$.</li>
    <li>Radarın Doppler çözünürlüğü gözlem süresi $T = 10\ \text{ms}$ ile $\Delta f_{res} \approx 1/T = 100\ \text{Hz}$ ise 2 kHz’lik kayma 20 çözünürlük hücresidir.</li>
  </ol>
</div>

<h3>DRFM nasıl çalışır?</h3>
<p>DRFM zinciri: RF alıcı → aşağı çevirme (I/Q) → analog-sayısal dönüştürücü (ADC) → bellek → sayısal işleme (gecikme, frekans kaydırma, genlik) → sayısal-analog dönüştürücü (DAC) → yeniden yukarı çevirme ve yayın. Kritik büyüklükler:</p>
<ul>
  <li><strong>Anlık bant genişliği:</strong> Radar dalga biçimini bozmadan kopyalamak için yeterli olmalıdır ($f_s \ge 2B$).</li>
  <li><strong>Bit derinliği:</strong> İdeal niceleme SQNR’ı $\text{SQNR} \approx 6{,}02N + 1{,}76\ \text{dB}$; 8 bit ≈ 49,9 dB, 10 bit ≈ 62,0 dB.</li>
  <li><strong>Gecikme:</strong> ADC, bellek ve DAC gecikmesi kopyanın gerçek yankıya ne kadar yakın başlayabileceğini belirler.</li>
  <li><strong>Koherentlik:</strong> Faz kararlılığı Doppler/angle aldatması için şarttır.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 3: Niceleme biti ve dinamik aralık</h4>
  <ol>
    <li>4 bit DRFM: $\text{SQNR} \approx 6{,}02\times4 + 1{,}76 = 25{,}8\ \text{dB}$; 16 seviye.</li>
    <li>8 bit: $49{,}9\ \text{dB}$; 256 seviye.</li>
    <li>12 bit: $74{,}0\ \text{dB}$; 4096 seviye.</li>
    <li>Her ek bit yaklaşık 6 dB dinamik aralık kazandırır; ancak yüksek hızlı ADC ve bellek maliyeti/güç tüketimi artar.</li>
  </ol>
</div>

<h3>Sahte hedef bulutları ve ECCM yanıtı</h3>
<p>DRFM tek kopya yerine farklı gecikme ve frekanslarda birçok kopya üretebilir. Radarlar buna karşı:</p>
<ul>
  <li><strong>Kodlu dalga biçimleri / darbe sıkıştırma:</strong> Kopyanın doğru korelasyon tepesi üretmesi için radarın kodunu bilmesi gerekir.</li>
  <li><strong>Öncü kenar takibi:</strong> Yankının en erken gelen kısmına kilitlenerek gecikmeli kopyaları dışarıda bırakır.</li>
  <li><strong>Frekans atlama ve PRF çeşitleme:</strong> Aldatıcının radarın dilini ve ritmini takip etmesini zorlaştırır.</li>
  <li><strong>Çoklu darbe / tutarlılık kontrolleri:</strong> Kopyanın fiziksel olarak tutarsız sıçramalarını yakalar.</li>
</ul>

<h3>Sık yapılan hata</h3>
<p><strong>Gecikme ile menzil kaymasını karıştırmak.</strong> $\Delta R = c\,\tau_d/2$ formülündeki $2$ çarpanı gidiş-dönüş yolundan gelir. Tek yönlü düşünüp $\Delta R = c\tau_d$ yazmak menzili iki katına çıkarır. Aynı şekilde radar Doppler’i çift yönlü ($f_d = -2v_r/\lambda$), pasif ESM ise tek yönlü ($f_d = -v_r/\lambda$) ölçer.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Aldatma başarısı yalnızca sinyalin doğruluğuna değil, <em>zamanlamasına ve güvenilirliğine</em> bağlıdır. Radar tarafında bir kopyayı yakalamak için genellikle tek ölçüt yeterli değildir: genlik, faz, PRI tutarlılığı, kinematik süreklilik ve geçmiş iz birlikte değerlendirilir. Modelleme yaparken bu katmanları ayrı ayrı test edilebilir tutmak gerekir.
</div>
`;
