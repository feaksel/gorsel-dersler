export default String.raw`
<h3>Gerçek zamanlılık: ortalama değil, en kötü durum</h3>
<p>Bir gömülü sistemde "hızlı" olmak yeterli değildir; <strong>öngörülebilir</strong> olmak gerekir. Sert gerçek zamanlı bir görev, son teslim süresini (deadline) her koşulda kaçırmamalıdır. Periyodik görevler için temel model: her görev <span class="inline-math">$T_i$</span> periyotla gelir ve <span class="inline-math">$C_i$</span> kadar işlemci zamanı tüketir. Tek çekirdekte zamanlanabilirlik için gerekli koşul işlemci kullanımının 1'i aşmamasıdır:</p>

<div class="fcard">
  <span class="flabel">İŞLEMCI KULLANIMI VE ORAN MONOTONİK SINIR</span>
  <div class="fmath">$$U = \sum_{i=1}^{n} \frac{C_i}{T_i} \le 1, \qquad U_{RM} \le n\left(2^{1/n} - 1\right)$$</div>
  <p>Oran monotonik (Rate Monotonic) sabit öncelik atamasında kısa periyotlu görev en yüksek önceliği alır. <span class="inline-math">$n$</span> görev için yeterli (ama gerekli değil) sınır: <span class="inline-math">$n=2$</span> için 0,828; <span class="inline-math">$n=3$</span> için 0,780; <span class="inline-math">$n\to\infty$</span> için <span class="inline-math">$\ln 2 \approx 0{,}693$</span>. Bu sınırın altında kalan her görev kümesi RM ile zamanlanabilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Üç görevi oran monotonik sıralamak</h4>
  <ol>
    <li>Görev A: <span class="inline-math">$C=0{,}4\,ms, T=2\,ms$</span>; Görev B: <span class="inline-math">$C=0{,}6\,ms, T=4\,ms$</span>; Görev C: <span class="inline-math">$C=1{,}5\,ms, T=10\,ms$</span>.</li>
    <li>Kullanım: <span class="inline-math">$U = 0{,}4/2 + 0{,}6/4 + 1{,}5/10 = 0{,}20 + 0{,}15 + 0{,}15 = 0{,}50$</span> (%50).</li>
    <li>RM öncelik sırası (kısa periyot en yüksek): A (1) &gt; B (2) &gt; C (3). <span class="inline-math">$U = 0{,}50 &lt; 0{,}780$</span> olduğundan zamanlanabilirlik garanti.</li>
    <li>En kötü yanıt süresi A için <span class="inline-math">$0{,}4\,ms$</span>; B için <span class="inline-math">$0{,}4 + 0{,}6 = 1{,}0\,ms$</span> (deadline 4 ms); C için <span class="inline-math">$0{,}4+0{,}6+1{,}5 = 2{,}5\,ms$</span> (deadline 10 ms). Tümü rahatça yetişir.</li>
  </ol>
</div>

<h3>FreeRTOS görev yaşam döngüsü ve zamanlayıcı</h3>
<p>FreeRTOS'ta her görevin bir TCB'si (Task Control Block) ve kendi yığını vardır. Görev dört durumdan birindedir: <em>Running</em>, <em>Ready</em>, <em>Blocked</em> (zaman veya kuyruk/semafor bekliyor), <em>Suspended</em> (askıya alınmış, zamanlayıcı seçmez). Zamanlayıcı her sistem tikinde (tipik 1 ms, <code>configTICK_RATE_HZ = 1000</code>) çalışır ve hazır görevler arasında en yüksek öncelikli olanı seçer. Aynı öncelikli görevler arasında round-robin dilimleme yapılır (configUSE_TIME_SLICING).</p>

<ul>
  <li><strong>Bağlam değişimi:</strong> Cortex-M portunda SysTick veya <code>taskYIELD()</code> <code>PendSV</code> istisnasını bekleyen duruma getirir; PendSV en düşük öncelikli istisna olduğu için tüm kesmeler bittikten sonra güvenle R4–R11, PSP ve LR kaydedilir/değiştirilir.</li>
  <li><strong>vTaskDelay / vTaskDelayUntil:</strong> İlki göreceli gecikme (sürüklenme birikir), ikincisi mutlak periyot korur. Periyodik kontrol döngüleri için <code>vTaskDelayUntil</code> tercih edilir.</li>
  <li><strong>xTaskCreate:</strong> görev fonksiyonu, ad, yığın derinliği (kelime cinsinden Cortex-M'de 4 bayt/kelime), parametre, öncelik ve görev tutamacı alır.</li>
</ul>

<div class="fcard">
  <span class="flabel">YIĞIN BÜTÇESİ (ÖRNEK)</span>
  <div class="fmath">$$SRAM_{kullanilabilir} = 128\,KB - \text{veri/bss/heap} - \text{çekirdek} - \text{IDLE} - \text{timer task}$$</div>
  <p>128 KB SRAM'in 16 KB'ı çekirdek, kuyruk ve heap tarafından kullanılsa 112 KB kalır. 1 KB'lık (256 kelime) 4 uygulama görevi + 512 B boşta görevi ≈ 4,5 KB eder; geri kalan büyük tamponlar (DMA, ring buffer, ekran) için kalır. Her görevin yığın yüksek su işareti <code>uxTaskGetStackHighWaterMark()</code> ile izlenmelidir.</p>
</div>

<h3>Kuyruk, semafor ve mutex</h3>
<p>FreeRTOS'ta görevler arası iletişim çekirdek nesneleriyle yapılır. Kuyruk (queue) sabit boyutlu elemanları FIFO sırasında taşır; dolu kuyruğa yazma veya boş kuyruktan okuma görevi belirtilen süre boyunca bloklar. Kesme işleyicileri yalnızca <code>xQueueSendFromISR</code> / <code>xQueueReceiveFromISR</code> gibi <code>FromISR</code> ekli API'leri çağırabilir; bu işlevler <code>pxHigherPriorityTaskWoken</code> bayrağıyla bağlam değişimi ister.</p>

<table>
  <thead><tr><th>Nesne</th><th>Ne için?</th><th>Sahiplik</th><th>Öncelik devri</th></tr></thead>
  <tbody>
    <tr><td>Kuyruk</td><td>Veri taşıma (sensör örneği, komut)</td><td>Yok</td><td>—</td></tr>
    <tr><td>İkili semafor</td><td>Olay bildirimi, kesme→görev uyandırma</td><td>Yok</td><td>—</td></tr>
    <tr><td>Sayma semaforu</td><td>Kaynak havuzu sayımı (ör. 4 DMA akışı)</td><td>Yok</td><td>—</td></tr>
    <tr><td>Mutex</td><td>Paylaşılan kaynağa karşılıklı dışlama</td><td>Var</td><td>Var (sahip yükseltilir)</td></tr>
  </tbody>
</table>

<h3>Öncelik tersine dönmesi: Mars Pathfinder dersi</h3>
<p>1997'de Mars Pathfinder yüzey aracında, yüksek öncelikli bir görev düşük öncelikli görevin tuttuğu kilit nedeniyle beklerken orta öncelikli bir görev araya giriyordu. Düşük öncelikli görev kilidi bırakamadığı için yüksek öncelikli görev ilerleyemiyor, watchdog ise tekrar tekrar sistemi resetliyordu. Çözüm, kilit sahibinin önceliğinin geçici olarak yükseltilmesi (priority inheritance) oldu.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Öncelik devri kazancı</h4>
  <ol>
    <li>Düşük öncelikli L (öncelik 1) mutex'i tutuyor ve 2 ms çalışacak; yüksek öncelikli H (öncelik 3) aynı mutex'i istiyor; orta öncelikli M (öncelik 2) 5 ms hazır.</li>
    <li>Devir yoksa: H mutex'i beklerken M çalışır (5 ms), sonra L kalan 2 ms'yi bitirir → H'nin beklemesi ~7 ms.</li>
    <li>Öncelik devri açıksa: H beklemeye başladığı anda L geçici olarak öncelik 3'e yükselir; M araya giremez, L 2 ms'de kilidi bırakır, H hemen çalışır → bekleme ~2 ms.</li>
    <li>Kritik bölge içinde H, L'yi beklemek yerine işini tamamlar; sistemin en kötü yanıt süresi öngörülebilir hâle gelir.</li>
  </ol>
</div>

<h3>Kuyruk ve mutex'te yaygın tasarım kararları</h3>
<div class="worked">
  <h4>Çözümlü örnek 3: Sensör görevi + kontrol görevi + günlükçü</h4>
  <ol>
    <li>IMU okuma görevi 1 kHz'de (1 ms) çalışır ve 16 baytlık örnek paketini <code>xQueueSend</code> ile kontrol kuyruğuna bırakır. Kuyruk uzunluğu 8 → 8 ms tampon.</li>
    <li>Kontrol görevi en yüksek öncelikte (ör. 4) kuyruktan son paketi alır, PID hesaplar, PWM günceller. Kuyruk boşsa 1 ms bloklar; böylece gereksiz CPU tüketmez.</li>
    <li>Günlükçü görev düşük öncelikle (1) saniyede bir SD karta veya RTT'ye kayıt yazar; I²C ekran görevi (2) 10 Hz'de yenilenir ve ekran veri yolunu korumak için mutex kullanır.</li>
    <li>ISR'den gelen UART baytları ring buffer'a yazılır, boşta kesmesi veya DMA yarı tampon kesmesi bir göreve semafor verir. Böylece kesmeler kısa kalır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Yüksek öncelikli görevde <code>vTaskDelay</code> yerine meşgul bekleme (<code>while(!flag)</code>) yapmak; kritik bölgede (kesmeler kapalıyken) uzun iş çevirmek; aynı mutex'i iç içe kilitlemek veya iki mutex'i ters sırada alıp kilitlenme (deadlock) yaratmak; kuyruğa büyük yapıları kopyalayarak göndermek yerine işaretçi kuyruğu kullanmayı unutmak. Ayrıca görev önceliğini 0 (IDLE) yapmak görevin hiç çalışmamasına yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir RTOS projesinde "bazen takılıyor" şikâyetinde ilk istenecek şey görev çalışma izidir. FreeRTOS'un <code>configUSE_TRACE_FACILITY</code> ve <code>vTaskGetRunTimeStats</code> özellikleriyle her görevin CPU yüzdesini ve boşta kalma süresini ölçün; SystemView benzeri araçlar Gantt çizelgesini canlı gösterir. Boşta görevin çalışma oranı aniden sıfıra düşüyorsa bir görev sonsuz döngüde veya yüksek öncelikli bir görev yanlışlıkla sürekli hazır kalıyordur.
</div>
`;
