export default String.raw`
<h3>Cortex-M4F: küçük çekirdek, büyük sözleşme</h3>
<p>ARM Cortex-M4, ARMv7E-M mimarisini uygulayan 32 bitlik bir gömülü çekirdektir. "E" harfi DSP uzantısını, "F" ise tek duyarlıklı kayan nokta birimini (FPU) gösterir. STM32F446RE'de bu çekirdek 180 MHz'e kadar çalışır. Mimarînin güzelliği, karmaşık işletim sistemlerinin ihtiyaç duyduğu <em>donanım desteğini</em> (yığınlama, öncelikli kesmeler, sistem tiki) küçük bir çekirdeğe sığdırmış olmasıdır; bu yüzden çıplak metal projelerde de RTOS projelerinde de aynı temel kavramlar geçerlidir.</p>

<h3>Register dosyası: R0–R15 ve özel kayıtlar</h3>
<p>Çekirdeğin programcıya görünen temel durumu on altı 32 bitlik kayıttan oluşur. C derleyicisi bu kayıtları ARM EABI çağrı sözleşmesine göre atar:</p>
<table>
  <thead><tr><th>Kayıt</th><th>Ad</th><th>Görev</th><th>Çağrı kuralı</th></tr></thead>
  <tbody>
    <tr><td>R0–R3</td><td>a1–a4</td><td>Parametreler, dönüş değeri, geçici hesap</td><td>Çağıran tarafından saklanır</td></tr>
    <tr><td>R4–R11</td><td>v1–v8</td><td>Kalıcı yerel değişkenler</td><td>Çağıran (callee) saklar</td></tr>
    <tr><td>R12</td><td>IP</td><td>Geçici geçiş kaydı</td><td>Çağıran saklar</td></tr>
    <tr><td>R13</td><td>SP (MSP/PSP)</td><td>Yığın işaretçisi</td><td>Daima 8 bayt hizalı olmalı</td></tr>
    <tr><td>R14</td><td>LR</td><td>Bağlantı/dönüş adresi</td><td>BL komutu yazar</td></tr>
    <tr><td>R15</td><td>PC</td><td>Program sayacı</td><td>Thumb kipinde en düşük bit 1</td></tr>
  </tbody>
</table>

<p>Bunların yanında programcının doğrudan eriştiği özel kayıtlar vardır:</p>
<ul>
  <li><strong>xPSR (Program Status Register):</strong> APSR bayraklarını (N, Z, C, V, Q), IPSR etkin istisna numarasını ve EPSR içindeki Thumb (T) bitini birleştirir.</li>
  <li><strong>PRIMASK:</strong> 1 olduğunda NMI ve HardFault dışındaki tüm kesmeleri maskeler. Kısa kritik bölgelerde <code>CPSID i</code> / <code>CPSIE i</code> ile kullanılır.</li>
  <li><strong>BASEPRI:</strong> Belirli bir öncelik düzeyi ve altındaki kesmeleri maskeler; yüksek öncelikli kesmelerin kritik bölgeyi kesmesine izin verir.</li>
  <li><strong>FAULTMASK:</strong> Yalnızca NMI'yi açık bırakarak hataları ve kesmeleri maskeler.</li>
  <li><strong>CONTROL:</strong> İş parçacığı kipinde MSP mi PSP mi kullanılacağını ve ayrıcalık düzeyini seçer. RTOS görevleri PSP kullanır.</li>
</ul>

<div class="fcard">
  <span class="flabel">ÖNCELİK ALANI VE GRUPLAMA</span>
  <div class="fmath">$$\text{öncelik}_8 = (\text{preemption} \ll (4 - g)) \mid \text{subpriority}, \quad \text{IPR}[k] \text{ üst 4 bit}$$</div>
  <p>STM32F4'te <code>__NVIC_PRIO_BITS = 4</code> olduğundan yalnızca üst 4 bit anlamlıdır. <code>SCB_AIRCR.PRIGROUP</code> bu 4 bitin kaçını preemption (kesme) kaçını alt öncelik olarak kullanacağını belirler. Küçük sayı daha yüksek önceliktir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: PRIGROUP ile öncelik bölmek</h4>
  <ol>
    <li>4 öncelik biti vardır. PRIGROUP = 3 seçilirse 4 bitin üst <strong>4</strong> biti preemption, alt <strong>0</strong> biti alt öncelik olur; 16 preemption düzeyi, 1 alt düzey.</li>
    <li>PRIGROUP = 5 seçilirse üst <strong>2</strong> bit preemption (4 düzey), alt <strong>2</strong> bit alt öncelik (4 düzey) olur.</li>
    <li>Kesme A için öncelik değeri <code>0b0110</code> (6), kesme B için <code>0b1001</code> (9) olsun. PRIGROUP = 5'te A'nın preemption alanı <code>01</code> (1), B'nin <code>10</code> (2)'dir; A, B'yi kesebilir.</li>
    <li>Aynı preemption alanına sahip iki kesme (ör. <code>0b0100</code> ve <code>0b0111</code>) birbirini <em>kesemez</em>; alt öncelik yalnızca aynı anda bekleyenler arasında sıra belirler.</li>
  </ol>
</div>

<h3>Bellek haritası: 4 GB'lık düzen</h3>
<p>Cortex-M adres uzayı 32 bit yani 4 GB'tır ve mimari olarak bölgelere ayrılmıştır. Bu düzen, farklı üreticilerin yongalarında yazılım taşınabilirliğini kolaylaştırır:</p>
<table>
  <thead><tr><th>Adres aralığı</th><th>Bölge</th><th>STM32F446RE'de tipik kullanım</th></tr></thead>
  <tbody>
    <tr><td>0x0000 0000 – 0x1FFF FFFF</td><td>Code</td><td>Flash 0x0800 0000 (512 KB), sistem belleği, OTP</td></tr>
    <tr><td>0x2000 0000 – 0x3FFF FFFF</td><td>SRAM</td><td>SRAM 0x2000 0000 (128 KB), yığın tepesi 0x2002 0000</td></tr>
    <tr><td>0x4000 0000 – 0x5FFF FFFF</td><td>Peripheral</td><td>APB1 0x4000 0000, APB2 0x4001 0000, AHB1 0x4002 0000</td></tr>
    <tr><td>0x6000 0000 – 0x9FFF FFFF</td><td>External RAM</td><td>FSMC/FMC harici bellek bölgeleri</td></tr>
    <tr><td>0xE000 0000 – 0xE00F FFFF</td><td>System / PPB</td><td>NVIC, SCB, SysTick, MPU, DWT, ITM, debug</td></tr>
  </tbody>
</table>

<p>Bu haritada dikkat edilmesi gereken nokta, <strong>her şeyin bellek gibi görünmesidir</strong>. Bir GPIO kaydına yazmak için <code>*(volatile uint32_t *)0x40020018 = (1u << 5)</code> yazmak yeterlidir; işlemci bu adrese bir store komutu yollar, bus matrisi isteği ilgili çevre birimine iletir. "Bellek eşlemeli G/Ç" kavramı buradan gelir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: GPIOA_BSRR adresini bulmak</h4>
  <ol>
    <li>GPIOA taban adresi <code>0x4002 0000</code>, BSRR ofseti <code>0x18</code>'dir.</li>
    <li>Adres: <span class="inline-math">$0x40020000 + 0x18 = 0x40020018$</span>.</li>
    <li>PA5'i set etmek için yazılacak değer: <span class="inline-math">$1 \ll 5 = 0x0020$</span>.</li>
    <li>PA5'i reset etmek için üst on altı bitten yazılır: <span class="inline-math">$1 \ll (5+16) = 0x00200000$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Little-endian ve yığın çerçevesi</h4>
  <ol>
    <li>32 bit <code>0x12345678</code> değeri <code>0x20000000</code> adresine yazılırsa bellek baytları: <code>0x20000000 = 0x78</code>, <code>+1 = 0x56</code>, <code>+2 = 0x34</code>, <code>+3 = 0x12</code> olur.</li>
    <li>Bir kesme girişinde yığına itilen 8 kelime 32 baytlık çerçeve oluşturur; kesme içindeki C kodu yığın işaretçisi 8 bayt hizalı kaldığı için ABI kurallarına uygun çalışır.</li>
    <li>Kesme sırasında <code>PC</code> yığına itilen değer dönüş adresidir; <code>LR</code> ise işleyici çağrılmadan önce <code>0xFFFFFFF9</code> (MSP, iş parçacığı/kesme) gibi EXC_RETURN değerini taşır.</li>
    <li>Bu nedenle HardFault analizinde yığındaki 7. kelime (PC) hatanın oluştuğu komutu, 6. kelime (LR) çağrı zincirini gösterir. Bayt sırası ve çerçeve düzeni bilinirse bellek dökümü okunabilir hâle gelir.</li>
  </ol>
</div>

<h3>İstisna modeli: donanımın yaptığı iş</h3>
<p>Bir kesme veya hata oluştuğunda çekirdek <strong>sekiz kaydı</strong> aktif yığına otomatik olarak iter: R0, R1, R2, R3, R12, LR, PC (dönüş adresi) ve xPSR. Bu 8 kelimelik çerçeve 32 bayttır. Böylece kesme işleyicisi normal bir C fonksiyonu gibi yazılabilir; derleyici gereken diğer kalıcı kayıtları kendisi saklar. İşleyici <code>BX LR</code> benzeri özel dönüşle bitirildiğinde çekirdek yığından geri yükler. Dönüş sırasında <code>LR</code>'de taşınan <strong>EXC_RETURN</strong> değeri (ör. 0xFFFFFFF9) hangi yığına ve hangi kipe dönüleceğini bildirir.</p>

<p>İstisna numaraları sabittir: 1 Reset, 2 NMI, 3 HardFault, 4 MemManage, 5 BusFault, 6 UsageFault, 11 SVCall, 12 DebugMon, 14 PendSV, 15 SysTick. Harici IRQ0 bu listenin 16. girdisinden başlar. <code>NVIC_ISER</code> etkinleştirmeyi, <code>NVIC_ISPR</code>/<code>ICPR</code> bekleyen bitleri, <code>NVIC_IPR</code> öncelikleri yönetir. Bir işleyici bitmeden daha yüksek öncelikli bir kesme gelirse <em>geç varış</em> (late-arrival) ile vektör değişir; işleyici bittiğinde bekleyen başka bir kesme varsa <em>kuyruk bağlama</em> (tail-chaining) ile bağlam yığından geri yüklenip yeniden yüklenmeden geçilir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Kesme işleyicisinde <code>return</code> yerine normal fonksiyon çağırıp yığın dengesini bozmak ya da <code>LR</code>'yi C kodunda değiştirmek. İşleyicileri <code>void f(void)</code> biçiminde yazın, derleyicinin ürettiği dönüş dizisine dokunmayın; ayrıca işleyici içinde yüzer nokta kullanacaksanız FPU bağlamının nasıl saklandığını (EXC_RETURN'ün bit 4'ü) hesaba katın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> HardFault aldığınızda panik yapmayın; yığındaki <code>PC</code>, <code>LR</code> ve <code>xPSR</code> değerlerini okuyup <code>addr2line</code> veya harita dosyası ile kaynak satırına inmek çoğu zaman hatayı saniyeler içinde gösterir. Çoğu HardFault; hatalı hizalı erişim, NULL işaretçi, taşan yığın veya kapalı saati olan bir çevre birimine erişimden kaynaklanır. Hata ayıklayıcıda "HardFault_Handler" içinde durup çağıran adresi incelemek ilk adımınız olsun.
</div>
`;
