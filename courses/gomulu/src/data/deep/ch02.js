export default String.raw`
<h3>Kaynaktan Flash'a: dört adımlı zincir</h3>
<p>Gömülü bir projede kaynak kodun karta ulaşması dört belirgin adımdan geçer. Bu zinciri zihninizde canlandırmak, derleme ve bağlama hatalarının çoğunu dakikalar içinde çözer:</p>
<ol>
  <li><strong>Derleme (compile):</strong> <code>gcc -c main.c -o main.o</code> — C kaynağı hedef mimariye ait makine kodu ve sembol tablosu içeren nesne dosyasına dönüşür.</li>
  <li><strong>Bağlama (link):</strong> <code>arm-none-eabi-gcc main.o startup.o -T STM32F446RE_FLASH.ld -o firmware.elf</code> — bağlayıcı bölümleri linker script'e göre adreslere yerleştirir, sembolleri çözer.</li>
  <li><strong>Dönüştürme:</strong> <code>objcopy -O binary firmware.elf firmware.bin</code> veya <code>-O ihex</code> — ELF'teki ham bölümler düz ikili veya Intel HEX'e çevrilir.</li>
  <li><strong>Yükleme ve reset:</strong> ST-Link/J-Link SWD üzerinden Flash'a yazar, çekirdeği resetler; çekirdek vektör tablosunu okuyup <code>Reset_Handler</code>'a atlar.</li>
</ol>

<div class="fcard">
  <span class="flabel">BAĞLANTI SONRASI BELLEK YERLEŞİMİ</span>
  <div class="fmath">$$\text{Flash: } 0x08000000 \xrightarrow{\text{.isr\_vector}} \xrightarrow{\text{.text + .rodata}} \xrightarrow{\text{.data (LMA)}} \qquad \text{SRAM: } .data \xrightarrow{.bss} \xrightarrow{\text{heap}} \xrightarrow{\text{stack } \downarrow}$$</div>
  <p>Yığın genellikle SRAM'in tepesinden aşağı, yığın (heap) aşağıdan yukarı büyür. Başlangıç MSP değeri SRAM'in üst sınırıdır: STM32F446RE için <span class="inline-math">$0x20000000 + 128\,KB = 0x20020000$</span>.</p>
</div>

<h3>Vektör tablosu ve startup akışı</h3>
<p>Flash'ın ilk iki kelimesi çekirdeğin reset anında okuduğu değerlerdir. Birinci kelime başlangıç MSP'si, ikinci kelime <code>Reset_Handler</code> adresidir. Üçüncü kelimeden itibaren NMI, HardFault, MemManage, BusFault, UsageFault, SVCall, PendSV, SysTick ve harici IRQ vektörleri sıralanır. <code>Reset_Handler</code> C ortamını hazırlar:</p>
<ol>
  <li><code>.data</code> bölümünü Flash'taki <code>_sidata</code> adresinden SRAM'deki <code>_sdata</code>..<code>_edata</code> aralığına kopyalar.</li>
  <li><code>.bss</code> bölümünü <code>_sbss</code>..<code>_ebss</code> aralığında sıfırlar.</li>
  <li><code>SystemInit()</code> ile FPU'yu ve temel saat ayarlarını yapar.</li>
  <li><code>__libc_init_array()</code> ile statik C++ kurucularını çağırır, sonra <code>main()</code>'e atlar.</li>
</ol>

<div class="worked">
  <h4>Çözümlü örnek 1: .data ve .bss boyutunu hesaplamak</h4>
  <ol>
    <li>Bir projede <code>.text + .rodata</code> 12 480 bayt, <code>.data</code> 320 bayt, <code>.bss</code> 1 856 bayt, vektör tablosu 256 bayt olsun.</li>
    <li>Flash kullanımı: <span class="inline-math">$256 + 12480 + 320 = 13\,056\,bayt \approx 12{,}75\,KB$</span> (0,320 KB'lık Flash'ın %2,5'i).</li>
    <li>SRAM kullanımı: <span class="inline-math">$320 + 1856 = 2\,176\,bayt \approx 2{,}13\,KB$</span>; 128 KB SRAM'in %1,7'si.</li>
    <li>Geriye kalan SRAM yığın ve heap için ayrılır. Derleyicinin ürettiği <code>.map</code> dosyası bu sayıları kesin olarak verir; <code>arm-none-eabi-size firmware.elf</code> özet çıkarır.</li>
  </ol>
</div>

<h3>Linker script: MEMORY ve SECTIONS</h3>
<p>Linker script iki temel bloktan oluşur. <code>MEMORY</code> fiziksel bölgeleri adlandırır; <code>SECTIONS</code> hangi giriş bölümünün hangi çıktı bölümüne, hangi adrese ve hangi hizalama ile yerleşeceğini söyler:</p>
<pre><code>MEMORY {
  FLASH (rx)  : ORIGIN = 0x08000000, LENGTH = 512K
  RAM   (rwx) : ORIGIN = 0x20000000, LENGTH = 128K
}
SECTIONS {
  .isr_vector : { KEEP(*(.isr_vector)) } >FLASH
  .text       : { *(.text*) *(.rodata*) } >FLASH
  _sidata = LOADADDR(.data);
  .data : { _sdata = .; *(.data*) _edata = .; } >RAM AT> FLASH
  .bss  : { _sbss = .; *(.bss*) *(COMMON) _ebss = .; } >RAM
  _estack = ORIGIN(RAM) + LENGTH(RAM);
}</code></pre>

<p>Buradaki <code>AT&gt; FLASH</code> ifadesi kritik önemlidir: <code>.data</code> değişkenlerinin <em>çalışma adresi</em> (VMA) SRAM'de, <em>yükleme adresi</em> (LMA) ise Flash'tadır. Reset sırasında değişkenlerin başlangıç değerleri Flash'tan SRAM'e kopyalanır. Eğer <code>AT&gt; FLASH</code> yazılmazsa bağlayıcı .data için SRAM'de yer ayırır ama Flash'a kopya koymaz; bellek dışı adreslere yükleme veya çalışma anında çöp değerler oluşur.</p>

<h3>RCC ve GPIO: ilk ışık için gerçek kayıtlar</h3>
<p>STM32'de çevre birimleri reset sonrası saat almadığı için kapalıdır. Bu, enerji tasarrufu için bilinçli bir tasarımdır ve ilk tuzağı da yaratır: kayıtları doğru yazsanız bile saat kapısı açık değilse hiçbir şey olmaz.</p>

<div class="fcard">
  <span class="flabel">PA5 ÇIKIŞI İÇİN SİHİRLİ SAYILAR</span>
  <div class="fmath">$$\text{RCC\_AHB1ENR} \leftarrow 1 \ll 0 \;(\text{GPIOAEN}), \qquad \text{GPIOA\_MODER} \leftarrow (\text{MODER} \,\&\, \sim(3 \ll 10)) \mid (1 \ll 10)$$</div>
  <p>PA5 için MODER alanı bit [11:10]'dur; <code>01</code> genel amaçlı çıkış demektir. Set: <code>GPIOA_BSRR = 1 &lt;&lt; 5</code>; reset: <code>GPIOA_BSRR = 1 &lt;&lt; (5 + 16)</code>.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: MODER'de PA5'i çıkış yapmak</h4>
  <ol>
    <li>Başlangıçta <code>GPIOA_MODER = 0xA8000000</code> gibi bir değer okunabilir (üst pinlerin özel işlevleri).</li>
    <li>PA5 alanını temizle: <span class="inline-math">$\text{MODER} \leftarrow \text{MODER} \,\&\, \sim(0b11 \ll 10) = \text{MODER} \,\&\, 0xFFFFF3FF$</span>.</li>
    <li>Çıkış kipini yaz: <span class="inline-math">$\text{MODER} \leftarrow \text{MODER} \mid (0b01 \ll 10) = \text{MODER} \mid 0x00000400$</span>.</li>
    <li>Sonuçta bit [11:10] = <code>01</code> olur; diğer pinlerin modları değişmez. Önce temizlemeden yazmak <code>11</code> (analog) gibi istenmeyen bir mod üretebilir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 16 MHz HSI ile kaba gecikme</h4>
  <ol>
    <li>Reset sonrası SYSCLK = HSI = 16 MHz'dir; bir çevrim 62,5 ns'dir.</li>
    <li><code>for (volatile int i = 0; i &lt; 160000; i++)</code> döngüsü her turda birkaç çevrim harcar; ortalama 4 çevrim/tur varsayarsak süre <span class="inline-math">$160000 \times 4 / 16\,MHz = 40\,ms$</span> olur.</li>
    <li>Bu süre derleyici optimizasyonuna, Flash bekleme durumlarına ve sıcaklığa göre değişir; bu yüzden LED yakıp söndürmede kabul edilebilir ama haberleşme veya motor kontrolünde asla yeterli değildir.</li>
    <li>Gerçek zamanlama için donanım zamanlayıcısı (Bölüm 05) veya SysTick kullanılmalıdır; <code>volatile</code> değişken olmadan döngü tamamen silinebilir!</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Vektör tablosunun Flash'ta 0x08000000'de değil de SRAM'de başladığını sanmak ya da bootloader sonrası <code>SCB_VTOR</code>'u güncellemeyi unutmak. Ayrıca <code>BSRR</code> yerine <code>ODR |= (1 &lt;&lt; 5)</code> yazmak kesme sırasında diğer pinin bitini kaybettirebilir; set/reset için daima BSRR kullanın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yeni bir kartta ilk blink çalışmıyorsa kontrol sırası şudur: (1) SWD bağlantısı ve hedef gerilimi, (2) linker script'te Flash/RAM adresleri, (3) <code>SystemInit</code> ve saat kapıları, (4) LED'in bağlı olduğu pin (Nucleo-F446RE'de LD2 = PA5), (5) pin sürüş kipi. Bu beş adım çoğu "kart ölü" vakasını dakikalar içinde çözer. Osiloskop veya multimetre ile pini ölçmek, kodu suçlamadan önce donanımı doğrulamanın en hızlı yoludur.
</div>
`;
