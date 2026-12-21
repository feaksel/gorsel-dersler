export default String.raw`
<h3>TT&C: uyduyla konuşmanın üç ayağı</h3>
<p>TT&amp;C (Telemetry, Tracking and Command), uydunun yerden görünmeyen iç dünyasını şeffaf kılan iletişim katmanıdır. <strong>Telemetri</strong> uydudan yere sağlık ve durum verisi gönderir; <strong>tracking</strong> uydunun yörüngesini ve konumunu izler; <strong>telekomut</strong> ise yerden uyduya eylem talimatı iletir. Alçak yörüngeli küçük uydularda bu üç işlev genellikle VHF/UHF veya S-bandı bir alıcı-vericiyle yürütülür; büyük platformlarda daha yüksek hızlı ayrı kanallar kullanılır.</p>

<div class="fcard">
  <span class="flabel">CCSDS UZAY PAKETİ BAŞLIĞI (6 BAYT)</span>
  <div class="fmath">$$\text{Paket} = \underbrace{\text{6 bayt başlık}}_{\text{versiyon, tip, APID, sekans, uzunluk}} + \underbrace{\text{veri alanı}}_{\text{0–65 535 bayt}}$$</div>
  <p>Başlıkta 3 bit sürüm, 1 bit paket tipi, 11 bit APID, 2 bit sekans bayrağı, 14 bit sekans sayacı ve 16 bit paket veri uzunluğu bulunur. APID her alt sistemi (EPS, AOCS, OBC, yük) ayırt eder; sekans sayacı kayıp paketleri yakalamayı sağlar.</p>
</div>

<div class="fcard">
  <span class="flabel">TELEKOMUT DOĞRULAMA ZİNCİRİ</span>
  <div class="fmath">$$\text{Algıla} \rightarrow \text{Çerçeve/CRC} \rightarrow \text{Kimlik doğrula} \rightarrow \text{Aralık/işlem doğrula} \rightarrow \text{Uygula} \rightarrow \text{ACK/NACK}$$</div>
  <p>Kritik komutlar iki adımlı onay (arm + execute), zaman etiketi veya sıra numarası denetimi içerebilir. Geçersiz paketler reddedilir ve olay günlüğüne yazılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Telemetri paket bütçesi</h4>
  <ol>
    <li>Bir telemetri paketi 6 bayt CCSDS başlığı + 40 bayt housekeeping verisi = 46 bayt = 368 bit.</li>
    <li>Saniyede 1 paket gönderilirse veri hızı 368 bit/s; 1 kbit/s’lik telemetri kanalında 2 paket/s rahatça sığar.</li>
    <li>Bir geçişte 8 dakika (480 s) boyunca 2 paket/s gönderilirse 960 paket = 960 × 46 = 44 160 bayt ≈ 44 kB telemetri iner.</li>
    <li>Her pakette 2 bayt CRC-16 olduğunu varsayarsak ek yük %4,3’tür; ileri hata düzeltme (FEC) kodlaması ile kanal yükü daha da artabilir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Arıza eşiği ve FDIR kararı</h4>
  <ol>
    <li>Bir batarya hücresinin güvenli gerilim aralığı 3,0–4,2 V; uçuş yazılımı 10 saniyelik ortalama <span class="inline-math">$V_{\text{bat}} \le 3{,}10\ \text{V}$</span> koşulunu arıza eşiği seçsin.</li>
    <li>Ölçümler 3 saniye boyunca 3,08 V gelirse koşul doğrulanır; sayaç artırılır, tek örnek gürültüden kaynaklı yanlış alarm engellenir (debounce).</li>
    <li>Sayaç üç ardışık pencerede de aşarsa FDIR yükleri kapatır, güneş panellerini güneşe çevirir ve güvenli moda girer.</li>
    <li>Yer ekibi ertesi geçişte telemetriyi inceler; arıza geçiciyse modu yükseltir, kalıcıysa yedek batarya hattına geçer.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Watchdog ve görev zamanlaması</h4>
  <ol>
    <li>RTOS’ta üç periyodik görev olsun: AOCS kontrolü 100 ms (öncelik yüksek), telemetri 1 s, yük işleme 10 s (öncelik düşük).</li>
    <li>Bir saniyede AOCS 10 kez, telemetri 1 kez, yük 0,1 kez ortalama çalışır; toplam işlemci yükü %100’ü aşarsa düşük öncelikli görevler gecikir.</li>
    <li>Watchdog, ana döngü tarafından her 500 ms içinde beslenmelidir. AOCS görevi 100 ms periyotla çalıştığı için normalde 5 kez besleme yapar; 500 ms beslenmezse donanım watchdog’u işlemciyi resetler.</li>
    <li>Reset sonrası FDIR kaydı kalıcı bellekte tutulur; böylece ekip arızanın hangi görevde oluştuğunu görebilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Telekomut paketini yalnızca bir CRC ile korumayı yeterli sanmak. CRC iletim hatalarını yakalar ama kötü niyetli veya yanlış hedeflenmiş komutu engellemez; yanlış bir APID veya yetkisiz yükseltme komutu uyduyu güvenli moda sokabilir. Öte yandan aşırı karmaşık doğrulama da yeni arıza kaynağıdır: her denetim kuralının test edilmiş, geri alınabilir ve günlüğe yazılır olması gerekir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yörüngede yazılım güncellemesi yaparken ekipler genellikle A/B kopya (bank) yöntemi kullanır: yeni imaj pasif kopyaya yüklenir, sağlama toplamı doğrulanır, uydu güvenli bir anda yeniden başlatılarak yeni kopyadan açılır. Açılış başarısız olursa watchdog eski kopyaya geri döner. Bu nedenle uydu üreticileri “uçmakta olan yazılımı asla doğrudan güncelleme” kuralını benimser.
</div>

<h3>Uçuş yazılımı ve güvenilirlik kültürü</h3>
<p>Uçuş yazılımı, sınırlı işlemci gücü ve bellek altında deterministik davranmak zorundadır: dinamik bellek ayırma yerine önceden ayrılmış tamponlar, kayan nokta yerine sabit nokta aritmetiği (bazı platformlarda), kesin öncelikli zamanlama ve sınırlı kod karmaşıklığı tercih edilir. Testler birim testlerinden donanım-yazılım ortak benzetimine (HIL), oradan termal-vakum ve titreşim sonrası uçuş modeli testlerine uzanır. Yazılım güvenilirliği ölçmek için kapsam analizi, statik analiz ve hata ağacı analizi kullanılır.</p>

<p><strong>Kaynaklar:</strong> CCSDS 133.0-B-2 (Space Packet Protocol); ECSS-E-ST-40C (Software engineering); ECSS-Q-ST-80C (Software product assurance); NASA “Flight Software” ve “Fault Management” el kitapları; Wertz &amp; Larson, <em>SMAD</em>.</p>
`;
