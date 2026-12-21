export default String.raw`
<h3>Kesme, işlemciyi bekleme derdinden kurtarır</h3>
<p>Bir düğmeye basıldığını anlamak için ana döngüde sürekli <code>if (GPIOA-&gt;IDR &amp; (1&lt;&lt;0))</code> sorgulamak (polling) çalışır ama işlemciyi meşgul eder ve olaya tepki süresi döngünün uzunluğuna bağlı kalır. Kesme mimarisinde donanım olayı fark eder, NVIC'e bekleyen biti koyar ve çekirdek uygun anda mevcut akışını keserek işleyiciyi çağırır. Bu, iki büyük kazanç sağlar: işlemci boşta uyuyabilir (düşük güç) ve tepki süresi döngü uzunluğundan bağımsız, öngörülebilir olur.</p>

<div class="fcard">
  <span class="flabel">KESME GECİKMESİ BÜTÇESİ</span>
  <div class="fmath">$$t_{latency} = t_{sync} + t_{entry} + t_{stack} + t_{wait}, \qquad t_{entry,Cortex-M} = 12\ \text{çevrim}$$</div>
  <p>İstisna girişi donanımda 12 çevrim sürer (yığınlama dahil, bekleme durumu yoksa). Buna en uzun mevcut işleyicinin kalan süresi, aynı veya daha yüksek öncelikli kesmelerin maskelenmesi ve Flash bekleme durumları eklenir. 180 MHz'de 12 çevrim yalnızca <span class="inline-math">$66{,}7\,ns$</span> olsa da, uzun bir işleyicinin içindeyken bu süre yüzlerce mikrosaniyeye çıkabilir.</p>
</div>

<h3>NVIC: öncelik bitleri nasıl bölünür?</h3>
<p>STM32F4'te her kesme için 4 anlamlı öncelik biti vardır (<code>__NVIC_PRIO_BITS = 4</code>), yani 16 düzey. <code>SCB_AIRCR</code> içindeki <code>PRIGROUP</code> alanı bu bitlerin kaçının <em>grup önceliği</em> (preemption) kaçının <em>alt öncelik</em> olduğunu belirler. Küçük sayı daha yüksek önceliktir. Yazma yaparken <code>AIRCR</code>'ın üst 16 bitine <code>0x05FA</code> anahtarı yazılmalıdır, aksi hâlde yazma yok sayılır.</p>

<table>
  <thead><tr><th>PRIGROUP</th><th>Grup (preemption) biti</th><th>Alt öncelik biti</th><th>Düzey (grup × alt)</th></tr></thead>
  <tbody>
    <tr><td>3</td><td>4</td><td>0</td><td>16 × 1</td></tr>
    <tr><td>4</td><td>3</td><td>1</td><td>8 × 2</td></tr>
    <tr><td>5</td><td>2</td><td>2</td><td>4 × 4</td></tr>
    <tr><td>6</td><td>1</td><td>3</td><td>2 × 8</td></tr>
    <tr><td>7</td><td>0</td><td>4</td><td>1 × 16 (yalnızca sıra)</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1: Aynı anda gelen iki kesme</h4>
  <ol>
    <li>PRIGROUP = 5 (2 bit grup, 2 bit alt) olsun. TIM2 kesmesinin IPR değeri <code>0b0110_0000</code> (0x60), EXTI15_10 kesmesi <code>0b1001_0000</code> (0x90) olsun.</li>
    <li>Üst 4 bit: TIM2 = <code>0110</code> → grup <code>01</code> = 1, alt <code>10</code> = 2. EXTI15_10 = <code>1001</code> → grup <code>10</code> = 2, alt <code>01</code> = 1.</li>
    <li>İkisi aynı anda beklerken önce TIM2 çalışır (grup 1 &lt; grup 2).</li>
    <li>TIM2 işleyicisi çalışırken EXTI15_10 gelirse, grup değeri daha yüksek (2 &gt; 1) olduğundan TIM2'yi <strong>kesemez</strong>; TIM2 bitince kuyruk bağlama ile EXTI15_10 çalışır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Gecikme ölçümü ve bütçe</h4>
  <ol>
    <li>180 MHz'de 12 çevrimlik donanım girişi: <span class="inline-math">$12 / 180\,MHz = 66{,}7\,ns$</span>.</li>
    <li>Flash 5 bekleme durumuyla çalışıyorsa yığın erişimleri ve ilk komut getirme gecikmesi eklenir; gerçekçi bütçe 1–2 µs civarıdır.</li>
    <li>Aynı öncelik grubunda 20 µs süren bir işleyici çalışıyorsa yeni kesme en fazla 20 µs + 1–2 µs bekler.</li>
    <li>Motor kontrolü 20 kHz PWM (50 µs periyot) kullanıyorsa 20 µs'lik bir işleyici bütçenin %40'ını tek başına yer. Bu yüzden aynı öncelik grubundaki işleyiciler kısa tutulmalı veya yeni kesme daha yüksek grup önceliğine alınmalıdır.</li>
  </ol>
</div>

<h3>EXTI: dış dünyadan gelen kenarlar</h3>
<p>GPIO pinleri doğrudan NVIC'e bağlanmaz; EXTI denetleyicisi üzerinden geçer. Adımlar şöyledir:</p>
<ol>
  <li><strong>RCC:</strong> <code>SYSCFG</code> ve ilgili GPIO portunun saatini aç (<code>RCC_APB2ENR.SYSCFGEN</code>, <code>RCC_AHB1ENR.GPIOCEN</code>).</li>
  <li><strong>Port seçimi:</strong> PC13 için <code>SYSCFG_EXTICR4</code> kaydının EXTI13 alanı (bit [23:20]) değeri <code>0b0010</code> (port C) yapılır.</li>
  <li><strong>Kenar ve maske:</strong> <code>EXTI_RTSR</code> yükselen, <code>EXTI_FTSR</code> düşen kenarı seçer; <code>EXTI_IMR</code> ilgili biti açar.</li>
  <li><strong>NVIC:</strong> EXTI15_10 kesmesi (<code>EXTI15_10_IRQn = 40</code>) için <code>NVIC_ISER1</code> bit 8 set edilir, öncelik <code>NVIC_IPR</code>'ye yazılır.</li>
  <li><strong>ISR:</strong> <code>EXTI_PR</code> kaydında ilgili bit 1 yazılarak temizlenir. Temizlenmezse kesme sonsuz döngüye girer.</li>
</ol>

<div class="fcard">
  <span class="flabel">MEKANİK ZIPLAMA GİDERME</span>
  <div class="fmath">$$t_{debounce} \approx 5\text{–}20\,ms, \qquad \text{Filtre örneği: kesme zaman damgası } \Delta t \ge 20\,ms$$</div>
  <p>Mekanik düğme ilk temasta 5–20 ms boyunca hızlı açılıp kapanır. Basit çözüm: işleyicide bir bayrak set edip ana döngüde <code>HAL_GetTick()</code> ile 20 ms sonra durumu tekrar okumak. Daha temiz çözüm: EXTI'yi devre dışı bırakıp bir zamanlayıcıyla 20 ms sonra yeniden etkinleştirmek.</p>
</div>

<h3>ISR yazma kuralları</h3>
<ul>
  <li><strong>Kısa tut:</strong> İşleyici içinde hesaplama, döngü veya beklemeyi minimumda tut; uzun işi <code>volatile</code> bir bayrak veya kuyruk üzerinden ana döngüye/göreve devret.</li>
  <li><strong>Bloklama yok:</strong> <code>printf</code>, <code>malloc</code>, <code>HAL_Delay</code>, dosya/bus işlemleri işleyicide çağrılmamalıdır; bunlar başka kesmeleri bekleyebilir ve kilitlenme yaratır.</li>
  <li><strong>Paylaşılan veri:</strong> Ana döngü ile paylaşılan değişkenler <code>volatile</code> olmalı; çok kelimeli (64 bit) verilerde okuma/yazma kesme tarafından bölünmesin diye kritik bölge veya atomik kopya kullanılmalıdır.</li>
  <li><strong>RTOS uyumu:</strong> FreeRTOS'ta işleyiciden yalnızca <code>*FromISR</code> API'leri çağrılabilir; gerekirse <code>portYIELD_FROM_ISR</code> ile bağlam değişimi istenir.</li>
  <li><strong>Ölç:</strong> <code>DWT-&gt;CYCCNT</code> farkı ya da işleyici giriş/çıkışında GPIO pinini set/reset edip osiloskopla ölçmek gerçek süreyi verir.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 3: Kritik bölge süresini hesaplamak</h4>
  <ol>
    <li>Ana döngüde kesmeler kapatılarak 64 bitlik bir sensör değeri kopyalanıyor; bölge içinde 40 komut var ve her komut ortalama 1,5 çevrim sürüyor.</li>
    <li>180 MHz'de süre: <span class="inline-math">$40 \times 1{,}5 / 180\,MHz = 333\,ns$</span>.</li>
    <li>Bu süre boyunca gelen bir EXTI kesmesinin tepkisi en az 333 ns + 67 ns (12 çevrim giriş) ≈ 0,4 µs gecikir; kabul edilebilir.</li>
    <li>Aynı bölgede bir <code>HAL_Delay(1)</code> veya Flash yazma olsaydı süre milisaniyelere çıkar, 20 kHz motor kontrolü 50 µs'lik periyodu kaçırırdı. Kritik bölgede yalnızca birkaç atama ve bellek kopyası yapın; uzun işi dışarıda yapın.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> EXTI_PR bitini temizlemeyi unutmak (kesme sürekli yeniden girer), ISR içinde <code>HAL_Delay</code> çağırmak (SysTick önceliği düşükse kilitlenir) ve bayrak değişkenini <code>volatile</code> yapmadan derleyicinin optimize etmesine izin vermek. Ayrıca NVIC öncelik değerini 0–15 yerine 0–255 aralığında sanıp taşan değerler yazmak da yaygın bir hatadır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Kesme gecikmesi ölçümü için en pratik yöntem "GPIO işaretleme"dir: işleyicinin ilk satırında bir test pinini set edin, son satırında resetleyin. Osiloskopta hem olay pinine hem test pinine bakarak gecikmeyi ve işleyici süresini gerçek zamanda görürsünüz. Bu ölçüm, optimizasyon sonrası kazancı sayıyla raporlamanızı da sağlar.
</div>
`;
