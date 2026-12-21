export default String.raw`
<h3>Haberleşme protokollerini neye göre seçeriz?</h3>
<p>Bir mikrodenetleyici çevresindeki sensör, ekran, bellek, sürücü ve diğer kartlarla konuşurken aynı sorunla karşılaşır: sinyali hangi tel üzerinden, hangi hızda ve hangi hata denetimiyle taşıyacağız? UART, SPI, I²C ve CAN bu sorunun farklı noktalarında duran dört çözümdür. Birini seçerken bakılacak eksenler: pin sayısı, hız, mesafe, çoklu cihaz desteği, saat paylaşımı, hata sezme ve yazılım karmaşıklığıdır.</p>

<h3>UART: asenkron çerçeve ve baud hesabı</h3>
<p>UART'ta saat hattı yoktur; alıcı ve verici aynı baud hızını önceden bilmek zorundadır. Hat boşta yüksek kalır, çerçeve bir başlangıç biti (0) ile başlar, ardından en önemli bitten değil <strong>en önemsiz bitten (LSB first)</strong> başlayarak 5–9 veri biti, isteğe bağlı eşlik biti ve 1–2 durdurma biti gelir. STM32'de baud böleni <code>USART_BRR</code> kaydındadır:</p>

<div class="fcard">
  <span class="flabel">USART BAUD BÖLENİ (OVER8 = 0)</span>
  <div class="fmath">$$USARTDIV = \frac{f_{PCLK}}{16 \times baud}, \qquad BRR = (\lfloor USARTDIV \rfloor \ll 4) \mid \mathrm{round}((USARTDIV - \lfloor USARTDIV \rfloor)\times 16)$$</div>
  <p>Kesirli kısım 4 bit olduğu için yuvarlama hatası en fazla 1/32'dir; bu da yüksek hızlarda bile binde birkaç hata demektir. Hata %2–3'ü geçerse çerçeve kayması (framing error) başlar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 90 MHz'de 115200 baud</h4>
  <ol>
    <li><span class="inline-math">$USARTDIV = 90\,000\,000 / (16 \times 115200) = 48{,}828125$</span>.</li>
    <li>Tamsayı <span class="inline-math">$48 = 0x30$</span>; kesir <span class="inline-math">$0{,}828125 \times 16 = 13{,}25 \to 13 = 0xD$</span>.</li>
    <li><span class="inline-math">$BRR = 0x030D = 781$</span>; gerçekleşen baud <span class="inline-math">$90\,000\,000 / (16 \times 781/16) = 90\,000\,000/781 = 115\,236{,}9$</span> baud.</li>
    <li>Hata: <span class="inline-math">$(115236{,}9 - 115200)/115200 = +0{,}032\%$</span>, ihmal edilebilir. 8N1 çerçevede 10 bit/bayt → saniyede 11 520 bayt, bayt başına 86,8 µs.</li>
  </ol>
</div>

<h3>SPI: dört tel, tam çift yönlü</h3>
<p>SPI'da ana cihaz SCK, MOSI, MISO ve her köle için ayrı NSS üretir. Veri alışverişi iki kaydırmalı yazmaç arasında bir döngü gibi çalışır: ana cihaz <code>SPI_DR</code>'ye yazdığı baytı gönderirken aynı anda köleden bir bayt alır. Saat kutupları <code>CPOL</code> ve faz <code>CPHA</code> dört kip tanımlar:</p>
<table>
  <thead><tr><th>Kip</th><th>CPOL</th><th>CPHA</th><th>Boşta SCK</th><th>Örnekleme kenarı</th></tr></thead>
  <tbody>
    <tr><td>0</td><td>0</td><td>0</td><td>Düşük</td><td>Yükselen (ilk kenar)</td></tr>
    <tr><td>1</td><td>0</td><td>1</td><td>Düşük</td><td>Düşen (ikinci kenar)</td></tr>
    <tr><td>2</td><td>1</td><td>0</td><td>Yüksek</td><td>Düşen (ilk kenar)</td></tr>
    <tr><td>3</td><td>1</td><td>1</td><td>Yüksek</td><td>Yükselen (ikinci kenar)</td></tr>
  </tbody>
</table>

<div class="fcard">
  <span class="flabel">SPI SAAT BÖLÜCÜSÜ</span>
  <div class="fmath">$$f_{SCK} = \frac{f_{PCLK}}{2^{BR+1}}, \qquad BR \in \{0,1,\dots,7\}$$</div>
  <p>PCLK2 = 90 MHz'de BR = 3 seçilirse <span class="inline-math">$f_{SCK} = 90/16 = 5{,}625\,MHz$</span>; 8 bit aktarım <span class="inline-math">$8/5{,}625\,MHz = 1{,}42\,\mu s$</span> sürer. Slave cihazın veri sayfasındaki en yüksek SCK sınırı aşılmamalıdır.</p>
</div>

<h3>I²C: iki tel, adresleme ve onay</h3>
<p>I²C'de SDA ve SCL açık toplayıcıdır; her iki hat da dirençle pozitif beslemeye çekilir. Veri yalnızca SCL düşükken değiştirilebilir; SCL yüksekken SDA'da oluşan geçişler başlangıç (START: düşen) ve durdurma (STOP: yükselen) koşullarıdır. Çerçeve şöyledir: START → 7 bit adres + 1 bit R/W → ACK → (isteğe bağlı kayıt adresi → ACK) → veri baytları → ACK/NACK → STOP. Her bayttan sonra dokuzuncu saatte alıcı SDA'yı çekerek ACK verir; son baytta ana cihaz NACK verip STOP üretir.</p>

<div class="fcard">
  <span class="flabel">I²C ZAMANLAMA VE YÜKSELME SÜRESİ</span>
  <div class="fmath">$$t_{bit} = \frac{1}{f_{SCL}}, \qquad t_r \approx 0{,}8473\,R_{pull} C_{bus}$$</div>
  <p>100 kHz standart kipte <span class="inline-math">$t_{bit} = 10\,\mu s$</span>; 9 bitlik adres+ACK çerçevesi 90 µs sürer. 4,7 kΩ çekme direnci ve 100 pF hat kapasitesiyle <span class="inline-math">$t_r \approx 0{,}8473 \times 4700 \times 100\,pF \approx 398\,ns$</span>, 100 kHz için izin verilen 1000 ns'nin altındadır. Hızlı kipte (400 kHz) kapasite ve direnç daha küçük seçilmelidir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: MPU-6050 kimlik kaydını okumak</h4>
  <ol>
    <li>MPU-6050'nin 7 bit adresi <code>0x68</code>'dir; yazma baytı <span class="inline-math">$0x68 \ll 1 | 0 = 0xD0$</span>, okuma baytı <span class="inline-math">$0x68 \ll 1 | 1 = 0xD1$</span>.</li>
    <li>WHO_AM_I kaydı <code>0x75</code>'tir. İşlem: START → 0xD0 (ACK) → 0x75 (ACK) → tekrar START → 0xD1 (ACK) → okunan bayt (ACK değil, ana NACK verir) → STOP.</li>
    <li>Beklenen veri <code>0x68</code>'dir. 100 kHz'de toplam 5 bayt + 5 onay biti + başlangıç/durdurma yaklaşık 450 µs sürer.</li>
    <li>Okunan değer 0x68 değilse ilk bakılacaklar: yanlış adres, pull-up eksikliği, SDA/SCL karışıklığı ve saat germe desteğinin yazılımda işlenmemesi.</li>
  </ol>
</div>

<h3>CAN: hakemlik ve hata denetimi</h3>
<p>Klasik CAN (ISO 11898-1) çerçevesi: SOF (baskın 0), 11 bit tanımlayıcı, RTR, IDE, r0, 4 bit DLC, 0–8 bayt veri, 15 bit CRC, CRC sınırlayıcı, ACK yuvası, ACK sınırlayıcı, 7 bit EOF ve 3 bit ara çerçeve boşluğu. Bit düzeyinde hakemlik sayesinde iki düğüm aynı anda gönderdiğinde çekinik (1) gönderip hatta baskın (0) gören düğüm çekilir; hattı en küçük tanımlayıcıya sahip mesaj kazanır. Beş aynı bit üst üste gelirse verici bir stuff bit ekler.</p>

<div class="fcard">
  <span class="flabel">CAN BİT ZAMANLAMA (bxCAN, APB1 = 45 MHz)</span>
  <div class="fmath">$$t_q = \frac{BRP}{f_{PCLK}}, \qquad t_{bit} = (1 + BS1 + BS2)\,t_q, \qquad \text{örnekleme noktası} = \frac{1+BS1}{1+BS1+BS2}$$</div>
  <p>500 kbit/s için <span class="inline-math">$t_{bit} = 2\,\mu s$</span>. BRP = 5 seçilirse <span class="inline-math">$t_q = 5/45\,MHz = 111{,}11\,ns$</span>; 18 tq gerekir. BS1 = 15, BS2 = 2 seçilirse <span class="inline-math">$18 \times 111{,}11\,ns = 2\,\mu s$</span> ve örnekleme noktası <span class="inline-math">$16/18 = 88{,}9\%$</span> olur. bxCAN'de BRP alanına 4, TS1'e 14, TS2'ye 1 yazılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 500 kbit/s ve hakemlik</h4>
  <ol>
    <li>500 kbit/s'de bir bit <span class="inline-math">$1/500\,000 = 2\,\mu s$</span>; 8 baytlık veri çerçevesi yaklaşık 111–130 bit (stuff bitleriyle) yani 222–260 µs sürer.</li>
    <li>İki düğüm aynı anda gönderiyor: A tanımlayıcı <code>0x123</code> = <code>001 0010 0011</code>, B tanımlayıcı <code>0x122</code> = <code>001 0010 0010</code>.</li>
    <li>İlk 10 bit aynıdır; son bitte A çekinik (1), B baskın (0) gönderir. A hattı 0 okuduğunu fark eder ve göndermeyi bırakır, B çakışmasız devam eder.</li>
    <li>Dolayısıyla <code>0x122</code> daha yüksek önceliklidir. ACK yuvasında hattı en az bir alıcı baskın yapar; kimse yapmazsa ACK hatası oluşur. Verici 6 ardışık hatadan sonra hata-durdurucu (bus-off) durumuna geçer.</li>
  </ol>
</div>

<h3>Protokol seçim tablosu</h3>
<table>
  <thead><tr><th>Ölçüt</th><th>UART</th><th>SPI</th><th>I²C</th><th>CAN</th></tr></thead>
  <tbody>
    <tr><td>Tel sayısı</td><td>2 (TX/RX)</td><td>4 + her köle için CS</td><td>2 (SDA/SCL)</td><td>2 diferansiyel (CAN_H/L)</td></tr>
    <tr><td>Tipik hız</td><td>9,6 k–1 Mbit/s</td><td>1–50 Mbit/s</td><td>100 k–3,4 Mbit/s</td><td>125 k–1 Mbit/s (FD'de 5+ Mbit/s)</td></tr>
    <tr><td>Çoklu cihaz</td><td>Nokta-nokta</td><td>Her cihaz ayrı CS</td><td>Adresleme, onlarca cihaz</td><td>Çoklu ana, hakemlik</td></tr>
    <tr><td>Saat hattı</td><td>Yok (asenkron)</td><td>Var (SCK)</td><td>Var (SCL)</td><td>Bit senkronizasyonu (SOF)</td></tr>
    <tr><td>Hata sezgisi</td><td>Eşlik (zayıf)</td><td>Yok (uygulamaya bağlı)</td><td>ACK</td><td>CRC-15, stuff, ACK, form</td></tr>
    <tr><td>Tipik kullanım</td><td>Terminal, GPS, modem</td><td>Ekran, SD, ADC, IMU</td><td>Sensörler, EEPROM</td><td>Otomotiv, robot, endüstriyel ağ</td></tr>
  </tbody>
</table>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> I²C çekme dirençlerini unutmak ya da çok büyük seçmek (hat yükselemez, ACK alınamaz); UART'ta çapraz bağlamayı unutmak (TX→RX, RX→TX) ve ortak GND olmadan iki kartı bağlamak; SPI'da kölelerin farklı kiplerde olmasını gözden kaçırmak; CAN'da 120 Ω sonlandırma dirençlerini iki uçtan birine koymayı unutmak. Ayrıca 5 V TTL ile 3,3 V STM32 pinini doğrudan bağlamak pini kalıcı olarak bozabilir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir haberleşme sorununda ilk adım kodu değiştirmek değil, hattı görmektir. Ucuz bir mantık analizörü veya osiloskopla SDA/SCL ya da TX pinine bakın: saat var mı, kenarlar temiz mi, ACK dokuzuncu darbede geliyor mu? Uzun kablolarda 100 kHz I²C'nin bile yükselme süresini aştığını görürsünüz; bu durumda ya hızı düşürün ya da çekme direncini azaltın. Protokol çözücü yazılımlar bayt dökümünü hazır verir ama elektriksel sorunu ancak dalga biçimi gösterir.
</div>
`;
