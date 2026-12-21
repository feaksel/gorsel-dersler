export default String.raw`
<h3>Zamanlayıcı: sayacın üç ayarı</h3>
<p>STM32'nin genel amaçlı zamanlayıcıları (TIM2–TIM5, TIM9–TIM14) özünde üç ayarla çalışan programlanabilir sayaçlardır: ön ölçekleyici <code>PSC</code>, otomatik yeniden yükleme <code>ARR</code> ve karşılaştırma/yakalama <code>CCR</code>. Önce giriş saati <code>PSC+1</code>'e bölünür, ardından sayaç her tikte bir artar ve <code>ARR</code>'ye ulaştığında sıfırlanır. Bu döngü bir güncelleme olayı (<code>UEV</code>) üretir ve <code>SR.UIF</code> bayrağını yükseltir.</p>

<div class="fcard">
  <span class="flabel">TEMEL ZAMANLAYICI DENKLEMLERİ</span>
  <div class="fmath">$$f_{count} = \frac{f_{TIM}}{PSC+1}, \qquad T_{update} = \frac{(PSC+1)(ARR+1)}{f_{TIM}}, \qquad D = \frac{CCR}{ARR+1}$$</div>
  <p>Zamanlayıcı saati <span class="inline-math">$f_{TIM}$</span> APB2'de 180 MHz, APB1'de 90 MHz'dir (APB bölücüsü &gt; 1 olduğu için PCLK'nin iki katı). <span class="inline-math">$D$</span> görev döngüsüdür; <span class="inline-math">$CCR &gt; ARR$</span> yazılırsa çıkış %100'de kalır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 20 kHz motor PWM'i</h4>
  <ol>
    <li>TIM1 saati <span class="inline-math">$f_{TIM} = 180\,MHz$</span>. Hedef <span class="inline-math">$f_{PWM} = 20\,kHz$</span>.</li>
    <li>Toplam bölme: <span class="inline-math">$180\,000\,000 / 20\,000 = 9000$</span>.</li>
    <li><span class="inline-math">$PSC = 8$</span> (bölme 9) ve <span class="inline-math">$ARR = 999$</span> (periyot 1000) seçilirse <span class="inline-math">$9 \times 1000 = 9000$</span> sağlanır.</li>
    <li>%30 görev döngüsü için <span class="inline-math">$CCR = 0{,}30 \times 1000 = 300$</span>. Çözünürlük <span class="inline-math">$1/1000 = 0{,}1\%$</span>.</li>
    <li>3,3 V beslemede ortalama çıkış gerilimi: <span class="inline-math">$V_{ort} = D \times V_{DD} = 0{,}30 \times 3{,}3 = 0{,}99\,V$</span>.</li>
  </ol>
</div>

<h3>PWM çıkışı ve ölü zaman</h3>
<p>Bir kanalı PWM yapmak için <code>TIMx_CCMR1</code> içindeki <code>OCxM</code> alanı <code>110</code> (PWM kipi 1) yapılır, preload biti (<code>OCxPE</code>) açılır, <code>CCER.CCxE</code> ile çıkış etkinleştirilir ve <code>CR1.ARPE</code> ile ARR gölgelemesi kullanılır. Böylece yeni CCR/ARR değerleri bir sonraki güncelleme olayında devreye girer ve dalga biçiminde kısa süreli bozulmalar oluşmaz.</p>

<p>Yarım köprü veya tam köprü sürücülerde üst (CH1) ve alt (CH1N) anahtarların aynı anda iletime girmesi kısa devreye (shoot-through) yol açar. <code>TIM1_BDTR</code> kaydındaki <code>DTG[7:0]</code> alanı, bir kanalın kapanmasıyla diğerinin açılması arasına donanımsal ölü zaman ekler. Tipik bir motor sürücüsünde 0,5–2 µs ölü zaman yeterlidir; çok uzun ölü zaman ise distorsiyona ve düşük verime neden olur. Ana çıkış etkinleştirme biti <code>BDTR.MOE</code> set edilmeden ileri çıkışlar görünmez.</p>

<h3>Giriş yakalama: darbeyi zaman damgalamak</h3>
<p>Input capture kipinde kanal girişindeki seçilen kenar geldiğinde <code>CNT</code> değeri <code>CCR</code>'ye kopyalanır ve <code>CCxIF</code> bayrağı yükselir. Periyot ölçmek için iki ardışık aynı kenar arasındaki fark alınır; darbe genişliği için yükselen ve düşen kenar arasındaki fark kullanılır. PWM input kipinde (slave reset + iki kanal) tek bir sinyalden hem periyot hem görev döngüsü donanımda çıkarılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Servo PWM sinyalini ölçmek</h4>
  <ol>
    <li>180 MHz sayaçla zaman çözünürlüğü <span class="inline-math">$1/180\,MHz = 5{,}56\,ns$</span>.</li>
    <li>50 Hz servo sinyalinin periyodu <span class="inline-math">$20\,ms$</span> → yakalanan fark <span class="inline-math">$20\,ms \times 180\,MHz = 3\,600\,000$</span> çevrim.</li>
    <li>16 bit sayaçta bu değer taşacağı için <code>PSC = 179</code> (bölme 180 → 1 MHz) seçilirse periyot <span class="inline-math">$20\,000$</span> sayım olur.</li>
    <li>1,5 ms yüksek süre: <span class="inline-math">$1500$</span> sayım → görev döngüsü <span class="inline-math">$1500/20000 = 7{,}5\%$</span>. Darbe 1 ms ile 2 ms arasında değişirken sayım 1000–2000 aralığında okunur.</li>
  </ol>
</div>

<h3>Encoder arayüzü: yön ve konum donanımda</h3>
<p>Artımlı enkoderin A ve B kanalları arasında 90° faz farkı vardır. <code>TIMx_SMCR</code> içindeki <code>SMS = 001</code> (yalnız A say) veya <code>SMS = 011</code> (A ve B'nin her iki kenarı — 4× çözümleme) seçilir; <code>ECE = 1</code> encoder modunu açar. Sayaç yönü otomatik belirlenir: A önde ise ileri, B önde ise geri sayar.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Enkoderden devir ve hız</h4>
  <ol>
    <li>Enkoder tur başına 500 darbe (CPR) üretiyor; 4× çözümlemede tur başına <span class="inline-math">$500 \times 4 = 2000$</span> sayı vardır.</li>
    <li>10 ms'lik periyodik örneklemede <code>CNT</code> 20 sayı ilerledi. Saniyedeki sayı: <span class="inline-math">$20 / 0{,}01 = 2000$</span> sayı/s.</li>
    <li>Mekanik hız: <span class="inline-math">$n = 2000 / (4 \times 500) = 1$</span> tur/s = <span class="inline-math">$60\,RPM$</span>.</li>
    <li>16 bit sayaç 65535'te sarılır; yön değişimlerinde işaretli fark için <code>(int16_t)(yeni - eski)</code> kullanmak taşma etrafında doğru sonuç verir. 32 bit TIM2/TIM5 seçilirse sarması çok daha seyrektir.</li>
  </ol>
</div>

<h3>Watchdog: yazılımın son güvenlik ağı</h3>
<p>Bağımsız watchdog IWDG kendi LSI osilatörüyle (nominal 32 kHz) çalışır; ana saat çökse bile saymaya devam eder. <code>IWDG_KR</code> kaydına önce <code>0xCCCC</code> yazılarak başlatılır, ardından <code>0xAAAA</code> yazılarak sayacı yeniden yüklenir (beslenir). <code>IWDG_PR</code> ön bölücüyü (4–256 arası), <code>IWDG_RLR</code> 12 bitlik yeniden yükleme değerini belirler. Zaman aşımı:</p>
<div class="fcard">
  <span class="flabel">IWDG ZAMAN AŞIMI</span>
  <div class="fmath">$$t_{IWDG} = \frac{(RLR + 1) \times \text{prescaler}}{f_{LSI}}, \qquad f_{LSI} \approx 32\,kHz$$</div>
  <p>Örnek: prescaler = 64, RLR = 2499 → <span class="inline-math">$t = 2500 \times 64 / 32\,000 = 5\,s$</span>. LSI'nin toleransı geniştir (veri sayfasında geniş bir aralık); güvenli tasarım en kısa olası LSI'yi ve en uzun yazılım yolunu hesaba katar.</p>
</div>

<p>Pencere watchdog WWDG ise sayacı yalnızca tanımlı bir zaman penceresinde beslemeye izin verir. Besleme çok erken yapılırsa da hata oluşur; bu, ana döngünün başıboş bir döngüde hızla dönüp watchdog'u yanlışlıkla beslemesini engeller. Her iki watchdog'u da yalnızca ana döngünün veya en düşük öncelikli görevin "her şey yolunda" onayıyla beslemek iyi bir pratiktir; kesme içinde beslemek amacı bozar.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> <code>PSC</code> ve <code>ARR</code> değerlerini "bölme" sanıp 1 eklemeyi unutmak (PSC = 9 yazınca 9'a değil 10'a böler), PWM'de <code>CCR = ARR</code> ile %100 beklerken aslında <span class="inline-math">$ARR/(ARR+1)$</span> elde etmek ve <code>ARPE</code>/<code>OCxPE</code> preload bitlerini açmadan çalışma anında CCR değiştirip dalga biçiminde kırpılma yaratmak. Ayrıca motor sürücüsünde <code>BDTR.MOE</code>'yi set etmeyi unutmak da çok yaygındır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Motor kontrolünde PWM frekansı seçimi bir ödünleşmedir: çok düşük frekans (ör. 1–5 kHz) sesli gürültü ve yüksek akım dalgalanması, çok yüksek frekans (50 kHz+) ise anahtarlama kayıpları getirir. 16–25 kHz aralığı insan kulağının üst sınırının ötesinde olup verimli bir dengedir. Frekansı ölçmek için CCR'yi %50 yapıp çıkış pinini osiloskopla izlemek yeterlidir; gerçek periyodu su ve gerilimle birlikte kaydetmek saha hatalarında işinizi kolaylaştırır.
</div>
`;
