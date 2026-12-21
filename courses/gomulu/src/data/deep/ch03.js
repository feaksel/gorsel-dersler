export default String.raw`
<h3>Saat ağacı: tek kaynaktan onlarca frekans</h3>
<p>Bir mikrodenetleyicide çekirdek, bellek ve çevre birimler aynı hızda çalışmak zorunda değildir. Saat ağacı, düşük güçlü osilatörlerden başlayıp PLL ile çoğaltılan ve bölücülerle çevre birimlerine dağıtılan bir frekans şebekesidir. STM32F446'da dört temel kaynak vardır: HSI (16 MHz iç RC), HSE (8 MHz harici kristal), LSI (yaklaşık 32 kHz iç RC) ve LSE (32,768 kHz harici kristal). PLL bu kaynaklardan birini alıp sistem saatini üretir.</p>

<div class="fcard">
  <span class="flabel">PLL DENKLEMLERİ (STM32F4)</span>
  <div class="fmath">$$f_{VCO,in} = \frac{f_{PLLsrc}}{M}, \qquad f_{VCO,out} = f_{VCO,in} \times N, \qquad f_{SYSCLK} = \frac{f_{VCO,out}}{P}$$</div>
  <p>Kurallar: <span class="inline-math">$1 \le f_{VCO,in} \le 2\,MHz$</span> (tavsiye 2 MHz), <span class="inline-math">$100 \le f_{VCO,out} \le 432\,MHz$</span>, <span class="inline-math">$N \in [50, 432]$</span>, <span class="inline-math">$P \in \{2,4,6,8\}$</span>. USB için 48 MHz gerekirse <span class="inline-math">$Q$</span> veya STM32F446'daki ikinci PLL olan PLLSAI kullanılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 8 MHz HSE'den 180 MHz üretmek</h4>
  <ol>
    <li>HSE = 8 MHz seçilir. <span class="inline-math">$M = 4$</span> ile <span class="inline-math">$f_{VCO,in} = 8/4 = 2\,MHz$</span> (izinli aralığın üst sınırı, düşük jitter için iyi).</li>
    <li><span class="inline-math">$N = 180$</span> seçilirse <span class="inline-math">$f_{VCO,out} = 2 \times 180 = 360\,MHz$</span> (100–432 MHz aralığında).</li>
    <li><span class="inline-math">$P = 2$</span> ile <span class="inline-math">$f_{SYSCLK} = 360/2 = 180\,MHz$</span>; STM32F446'nın en yüksek çekirdek frekansı.</li>
    <li>Kayıt: <code>RCC_PLLCFGR = (4 &lt;&lt; 0) | (180 &lt;&lt; 6) | (0 &lt;&lt; 16) | (1 &lt;&lt; 22)</code> — PLLP alanında 00 = /2, PLLSRC = 1 HSE seçer. Ardından <code>RCC_CR.PLLON = 1</code> beklenir, Flash bekleme durumları (5 WS @ 180 MHz, 2,7–3,6 V) ayarlanır ve <code>RCC_CFGR.SW = 10</code> ile PLL seçilir.</li>
  </ol>
</div>

<h3>Prescaler'lar ve zamanlayıcı saati kuralı</h3>
<p>AHB prescaler'ı (HPRE) HCLK'yı, APB1 (PPRE1) ve APB2 (PPRE2) prescaler'ları çevre saatlerini belirler. Buradaki en sık karıştırılan kural şudur: <strong>APB bölücüsü 1'den büyükse o hattaki zamanlayıcıların saati PCLK'nin iki katıdır.</strong> Bunun nedeni zamanlayıcıların tasarımının yüksek çözünürlüklü sayım ihtiyacıdır.</p>

<table>
  <thead><tr><th>Düğüm</th><th>Bölücü</th><th>Frekans</th><th>Not</th></tr></thead>
  <tbody>
    <tr><td>SYSCLK</td><td>—</td><td>180 MHz</td><td>PLL çıkışı</td></tr>
    <tr><td>HCLK (AHB)</td><td>HPRE = /1</td><td>180 MHz</td><td>Çekirdek, bellek, DMA, GPIO</td></tr>
    <tr><td>PCLK1 (APB1)</td><td>PPRE1 = /4</td><td>45 MHz</td><td>Maksimum 45 MHz; TIM2–7, 12–14 saati 90 MHz</td></tr>
    <tr><td>PCLK2 (APB2)</td><td>PPRE2 = /2</td><td>90 MHz</td><td>Maksimum 90 MHz; TIM1/8–11 saati 180 MHz</td></tr>
  </tbody>
</table>

<div class="fcard">
  <span class="flabel">SYSTICK İLE 1 ms TİK</span>
  <div class="fmath">$$f_{SYSTICK} = HCLK = 180\,MHz, \qquad \text{RELOAD} = \frac{180\,000\,000}{1000} - 1 = 179\,999$$</div>
  <p><code>SysTick_LOAD = 179999</code>, <code>SysTick_VAL = 0</code>, <code>SysTick_CTRL = 0x7</code> (ENABLE | TICKINT | CLKSOURCE) yazıldığında her 1 ms'de bir SysTick istisnası oluşur. FreeRTOS'un varsayılan <code>configTICK_RATE_HZ = 1000</code> ayarı tam olarak bunu kullanır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: SysTick'i 1 kHz'e ayarlamak</h4>
  <ol>
    <li>HCLK = 180 MHz ise bir milisaniye <span class="inline-math">$180\,000\,000 \times 0{,}001 = 180\,000$</span> çevrimdir.</li>
    <li>Sayaç 0'dan RELOAD'a kadar sayıp sıfırlandığı için <span class="inline-math">$RELOAD = 180000 - 1 = 179999$</span> yazılır.</li>
    <li>Gerçekleşen periyot <span class="inline-math">$(179999+1)/180\,MHz = 1{,}000000\,ms$</span> olur.</li>
    <li>Eğer yanlışlıkla HCLK 16 MHz sanılıp 15999 yazılsaydı tik 11,25 kat hızlı (88,9 µs) olur, RTOS'taki tüm gecikmeler yanlış hesaplanırdı.</li>
  </ol>
</div>

<h3>Güç modları: uyku neyi kapatır?</h3>
<p>Cortex-M çekirdeği <code>WFI</code> (Wait For Interrupt) veya <code>WFE</code> (Wait For Event) komutuyla uykuya girer. Hangi kaynakların kapanacağını <code>PWR_CR.LPMS</code> bitleri belirler:</p>
<table>
  <thead><tr><th>Mod</th><th>LPMS</th><th>Kapanan birimler</th><th>Uyanma</th><th>Uyanma gecikmesi</th></tr></thead>
  <tbody>
    <tr><td>Run</td><td>000</td><td>—</td><td>—</td><td>—</td></tr>
    <tr><td>Sleep</td><td>001</td><td>Yalnızca CPU saati</td><td>Herhangi bir kesme</td><td>Çok kısa (µs altı)</td></tr>
    <tr><td>Stop</td><td>010</td><td>PLL, HSI, HSE; SRAM korunur</td><td>EXTI, RTC alarmı, LPTIM</td><td>Birkaç µs</td></tr>
    <tr><td>Standby</td><td>011</td><td>1,2 V alanı; SRAM kaybolur</td><td>WKUP pini, RTC, IWDG, NRST</td><td>Reset gibi (ms)</td></tr>
  </tbody>
</table>

<p>Stop modunda uyanmak için <code>SCB_SCR.SLEEPDEEP</code> biti set edilir ve <code>PWR_CR</code> ayarlanır; uyanma kesmesinin NVIC'te etkin olması gerekir. Standby modunda çekirdek alanı kapandığı için uyanma bir reset gibi davranır: program baştan başlar, ancak <code>RCC_CSR.SFTRST</code> / <code>PWR_CSR.SBF</code> bayrağı sistemin standby'dan uyandığını bildirir. Yedek alan (RTC, RTC backup registers, 4 KB yedek SRAM) VBAT beslemesi varsa korunur.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: RTC ile 1 Hz zaman tabanı</h4>
  <ol>
    <li>LSE = 32 768 Hz kristal, RTC giriş saati olarak seçilir.</li>
    <li>Zaman tabanı 1 Hz olsun isteniyorsa toplam bölme <span class="inline-math">$32768/1 = 32768$</span> olmalıdır.</li>
    <li><code>RTC_PRER</code> iki alandan oluşur: zaman tabanı bölücüsü (20 bit) ve takvim bölücüsü (16 bit). Tipik ayar: <span class="inline-math">$PREDIV\_A = 127$</span> (128'e böler), <span class="inline-math">$PREDIV\_S = 255$</span> (256'ya böler).</li>
    <li>Çarpım: <span class="inline-math">$128 \times 256 = 32768$</span> → tam 1 Hz. Alarm kesmesi stop modundaki çekirdeği uyandırır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> 180 MHz'e geçerken Flash bekleme durumlarını (latency) güncellememek veya APB1 bölücüsünü 4 yerine 1 bırakmak (PCLK1 = 180 MHz > 45 MHz sınırı). Ayrıca PLL'yi HSE hazır olmadan (HSERDY beklemeden) seçmek sistemin kilitlenmesine neden olur. <code>RCC_CFGR.SWS</code> bitleri yeni saatin gerçekten devreye girdiğini doğrulamak için okunmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Pil ile çalışan bir üründe ölçüm yapmadan güç modu seçmeyin. Akım probu veya Northbridge tipi bir ölçüm kartıyla Run, Sleep, Stop ve Standby akımlarını gerçek kartta ölçün; regülatörün kendi tüketimi, LED'ler ve harici sensörlerin uyku akımı çoğu zaman çekirdeğin kendisinden daha büyüktür. Uyku moduna geçmeden önce kullanılmayan GPIO'ları analog giriş veya çıkış düşük seviyeye ayarlamak da sürpriz akım yollarını keser.
</div>
`;
