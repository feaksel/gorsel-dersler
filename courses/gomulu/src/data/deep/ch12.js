export default String.raw`
<h3>Sahadaki gömülü sistem: kapalı çevrim kontrol</h3>
<p>Bir motorun hızını, bir drone'un açısını veya bir fırın sıcaklığını sabit tutmak için kullanılan temel yapı kapalı çevrim kontroldür: referans (setpoint) ile sensörden okunan gerçek değer karşılaştırılır, hata hesaplanır ve denetleyici bu hataya göre bir çıkış üretir. Çıkış motor sürücüsüne PWM olarak uygulanır, mekanik sistem hareket eder ve enkoder/IMU geri bildirimi yeni hatayı belirler. Bu döngü her örnekleme periyodunda tekrarlanır; periyodun düzenliliği en az hesaplamanın hassasiyeti kadar önemlidir.</p>

<div class="fcard">
  <span class="flabel">AYRIK ZAMANLI PID</span>
  <div class="fmath">$$e[k] = r[k] - y[k], \qquad u[k] = K_p\,e[k] + K_i \sum_{j=0}^{k} e[j]\,\Delta t + K_d\,\frac{e[k]-e[k-1]}{\Delta t}$$</div>
  <p>İntegral terimi birikimli hatayı sıfırlar; türev terimi hatanın değişim hızına bakar. Çıkış <span class="inline-math">$u_{min} \le u \le u_{max}$</span> aralığına sınırlanır (ör. PWM duty %0–100). Uygulamada integral durdurma (clamping) veya geri hesaplama (back-calculation) ile anti-windup eklenir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: İlk üç örnekte PID çıkışı</h4>
  <ol>
    <li>Örnekleme <span class="inline-math">$\Delta t = 1\,ms$</span>, referans <span class="inline-math">$r = 1000\,RPM$</span>. Katsayılar <span class="inline-math">$K_p = 0{,}002$</span>, <span class="inline-math">$K_i = 2$</span>, <span class="inline-math">$K_d = 0{,}00002$</span> (çıkış % PWM).</li>
    <li><span class="inline-math">$k=0$</span>: <span class="inline-math">$y=0$</span>, <span class="inline-math">$e_0 = 1000$</span>. <span class="inline-math">$u_0 = 0{,}002\times1000 + 2\times1000\times0{,}001 + 0 = 2 + 2 = 4\%$</span>.</li>
    <li><span class="inline-math">$k=1$</span>: <span class="inline-math">$y=120$</span>, <span class="inline-math">$e_1 = 880$</span>. İntegral birikimi <span class="inline-math">$(1000+880)\times0{,}001 = 1{,}88$</span>; türev <span class="inline-math">$2\times10^{-5}\times(880-1000)/0{,}001 = -2{,}4$</span>.</li>
    <li><span class="inline-math">$u_1 = 0{,}002\times880 + 2\times1{,}88 - 2{,}4 = 1{,}76 + 3{,}76 - 2{,}4 = 3{,}12\%$</span>. Hata azalırken türev terimi negatif katkı vererek aşmayı frenler.</li>
  </ol>
</div>

<h3>Kazanç ayarı ve kararlılık</h3>
<p>PID katsayılarını seçmek bir denge işidir. <span class="inline-math">$K_p$</span> büyükse yanıt hızlanır ama aşma ve salınım artar; <span class="inline-math">$K_i$</span> kalıcı hatayı kapatır ama çok büyükse aşmayı ve windup'ı kötüleştirir; <span class="inline-math">$K_d$</span> aşmayı azaltır fakat ölçüm gürültüsünü yükseltir. Pratikte önce P ayarlanır, sonra I eklenir, en son D ince ayar yapılır. Gürültülü enkoder/IMU ölçümlerinde türev terimini ayrı bir alçak geçiren süzgeçten geçirmek (<span class="inline-math">$K_d$</span> filtresi) veya türevi hatanın kendisi yerine ölçülen değerden almak (setpoint değişimindeki ani türev sıçramasını önler) yaygındır.</p>

<div class="fcard">
  <span class="flabel">TAMAMLAYICI SÜZGEÇ (AÇI KESTİRİMİ)</span>
  <div class="fmath">$$\theta_{acc} = \mathrm{atan2}(a_y, a_z), \qquad \hat{\theta}[k] = \alpha\left(\hat{\theta}[k-1] + \omega[k]\,\Delta t\right) + (1-\alpha)\,\theta_{acc}[k]$$</div>
  <p>Tipik <span class="inline-math">$\alpha = 0{,}98$</span>: kısa vadede jiroskop (<span class="inline-math">$\omega$</span>) açıyı ilerletir, her örnekte ivmeölçerden gelen yerçekimi referansı sürüklenmeyi düzeltir. 1 kHz örneklemede zaman sabiti yaklaşık <span class="inline-math">$\tau \approx \Delta t/(1-\alpha) = 1\,ms/0{,}02 = 50\,ms$</span>.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Tamamlayıcı süzgeç adımı</h4>
  <ol>
    <li>Önceki açı tahmini <span class="inline-math">$\hat{\theta}=10{,}0°$</span>, jiroskop <span class="inline-math">$\omega = 20°/s$</span>, <span class="inline-math">$\Delta t = 0{,}001\,s$</span>, ivmeölçer açısı <span class="inline-math">$\theta_{acc}=10{,}6°$</span>, <span class="inline-math">$\alpha=0{,}98$</span>.</li>
    <li>Jiroskopla ilerletme: <span class="inline-math">$10{,}0 + 20\times0{,}001 = 10{,}02°$</span>.</li>
    <li>Düzeltme: <span class="inline-math">$0{,}98\times10{,}02 + 0{,}02\times10{,}6 = 9{,}8196 + 0{,}212 = 10{,}0316°$</span>.</li>
    <li>İvmeölçerin 0,6°'lik sıçraması tahmine yalnızca 0,012° yansıdı; buna karşılık ivmeölçer kalıcı olarak 0,4° yanlış olsaydı jiroskobun sürüklenmesi zamanla bu değere doğru düzeltilirdi.</li>
  </ol>
</div>

<h3>Barometrik yükseklik ve sensör kalibrasyonu</h3>
<p>Barometre basıncı ölçerek yükseklik kestirimi için standart atmosfer formülü kullanılır:</p>
<div class="fcard">
  <span class="flabel">BAROMETRİK YÜKSEKLİK</span>
  <div class="fmath">$$h = 44330\left(1 - \left(\frac{p}{p_0}\right)^{1/5{,}255}\right), \qquad p_0 = 1013{,}25\,hPa$$</div>
  <p>Örnek: <span class="inline-math">$p = 900\,hPa$</span> → <span class="inline-math">$h = 44330(1 - (900/1013{,}25)^{0{,}19029}) \approx 988{,}5\,m$</span>. Deniz seviyesi basıncı <span class="inline-math">$p_0$</span> hava durumuna göre değiştiği için mutlak yükseklik hatalı olabilir; iniş/kalkış tespiti için göreli fark kullanılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: İvmeölçer kalibrasyonu</h4>
  <ol>
    <li>İvmeölçer düz zeminde ±1 g ölçmelidir. Ölçülen <span class="inline-math">$a_z = 0{,}97\,g$</span> ise kazanç düzeltmesi <span class="inline-math">$k_z = 1/0{,}97 = 1{,}0309$</span>.</li>
    <li>Yatay eksende 0 g beklenirken <span class="inline-math">$a_x = 0{,}04\,g$</span> okunuyorsa ofset <span class="inline-math">$b_x = -0{,}04\,g$</span> çıkarılır.</li>
    <li>Düzeltme: <span class="inline-math">$a'_x = 1{,}0\cdot a_x - 0{,}04$</span>, <span class="inline-math">$a'_z = 1{,}0309\,a_z$</span>.</li>
    <li>Altı yüzey kalibrasyonu (her ekseni ±1 g yönünde ölçmek) kazanç ve ofseti daha doğru belirler; sıcaklık değişimiyle sıfır kayması değiştiğinden yüksek hassasiyetli uygulamalarda sıcaklık telafisi de eklenir.</li>
  </ol>
</div>

<h3>Uçuş kontrolcüsü: tüm parçaların sentezi</h3>
<p>Dört motorlu bir insansız hava aracının uçuş kontrolcüsü, öğrendiğimiz kavramların neredeyse tamamını bir araya getirir. IMU (ivmeölçer + jiroskop) SPI üzerinden birkaç kilohertz'de okunur; tamamlayıcı süzgeç açıyı kestirir; açı ve açısal hız PID döngüleri motor komutlarını hesaplar; zamanlayıcılar ESC sürücülerine PWM veya DShot sinyali üretir. Alıcıdan gelen kumanda UART/SBUS üzerinden okunur, telemetri ayrı bir UART'tan gönderilir, hata ayıklama verisi Flash'a veya RTT'ye yazılır.</p>

<table>
  <thead><tr><th>Görev</th><th>Periyot</th><th>Bütçe</th><th>Teknoloji</th></tr></thead>
  <tbody>
    <tr><td>IMU okuma + füzyon</td><td>250 µs (4 kHz)</td><td>~40 µs</td><td>SPI + DMA, kayan nokta</td></tr>
    <tr><td>Açı/hız PID</td><td>250 µs</td><td>~30 µs</td><td>FPU, tek duyarlıklı</td></tr>
    <tr><td>Motor çıkışı güncelleme</td><td>250 µs–1 ms</td><td>~10 µs</td><td>TIM PWM / DShot DMA</td></tr>
    <tr><td>Kumanda kanalı çözme</td><td>10 ms</td><td>~100 µs</td><td>UART + DMA ring buffer</td></tr>
    <tr><td>Telemetri / kayıt</td><td>20–100 ms</td><td>artık zaman</td><td>Düşük öncelikli görev / DMA</td></tr>
  </tbody>
</table>

<p>Döngü bütçesi aşılırsa kontrol gecikmesi artar ve araç salınmaya başlar. Bu yüzden motor çıkışını güncelleyen görev en yüksek önceliği alır; günlük yazma, ekran güncelleme ve telemetri düşük öncelikte çalışır. Watchdog, düşük pil alarmı ve motor kesme (failsafe) katmanları güvenlik açısından zorunludur.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> PID türev terimini ham enkoder/IMU farkından filtresiz almak (gürültü motoru titretir); integral terimini çıkış doygunluğunda sınırlamamak (windup nedeniyle aşma saatlerce sürer); kontrol döngüsünü <code>vTaskDelay</code> ile göreceli periyoda bağlamak (sürüklenme birikir, <code>vTaskDelayUntil</code> kullanın); ölçüm ile çıkış güncellemesi arasındaki gecikmeyi hesaba katmamak. Ayrıca ESC kalibrasyonu yapmadan motor komutu göndermek motorun dönmemesine veya ani tam gaz vermesine yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir kontrol sisteminde salınım varsa önce mekanik ve elektriksel nedenleri eleyin: gevşek bağlantı, yetersiz besleme (motor kalkışında gerilim çökmesi), yanlış enkoder yönü veya kutup sayısı. Ardından veri kaydını inceleyin; setpoint, ölçüm ve çıkışı aynı zaman ekseninde görmek, hangi terimin salınımı büyüttüğünü net gösterir. PID katsayılarını değiştirmeden önce her adımı kaydedin; böylece iyileşmenin gerçekten koddan mı yoksa ortam değişiminden mi geldiğini ayırt edebilirsiniz.
</div>
`;
