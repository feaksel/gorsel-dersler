export default String.raw`
<h3>DMA: CPU'nun omzundan veri taşımak</h3>
<p>Sürekli akan veri (ADC örnekleri, UART baytları, SPI ekran kareleri) için her baytta kesme almak işlemciyi boğar. DMA denetleyicisi kaynak adres ile hedef adres arasında sayacı azaltarak kopyalama yapar; işlemci yalnızca tampon yarısı veya tamamı dolduğunda kesme alır. STM32F446'da DMA1 ve DMA2 vardır; her biri 8 akış (stream) içerir. Bir akışın temel kayıtları:</p>
<ul>
  <li><code>DMA_SxCR</code>: EN (etkin), DIR (yön), CIRC (dairesel), PINC/MINC (adres artırma), PSIZE/MSIZE (veri genişliği), PL (öncelik).</li>
  <li><code>DMA_SxNDTR</code>: kalan aktarım sayısı. Her aktarımda 1 azalır; sıfır olduğunda TCIF bayrağı yükselir.</li>
  <li><code>DMA_SxPAR</code> ve <code>DMA_SxM0AR</code>: çevre birimi ve bellek adresleri.</li>
</ul>

<div class="fcard">
  <span class="flabel">DMA AKTARIM SÜRESİ VE BANT GENİŞLİĞİ</span>
  <div class="fmath">$$t_{transfer} = \frac{N \times \text{veri genişliği}}{f_{bus} \times \text{verim}}, \qquad T_{tampon} = \frac{N_{tampon}}{f_s}$$</div>
  <p>Örneğin 10 kHz örnekleme ile 256 örneklik dairesel tampon <span class="inline-math">$256 / 10\,kHz = 25{,}6\,ms$</span>'de dolar. CPU 25,6 ms'de bir kesmeyle uyanıp 256 örneği işler; bayt başına kesme yükü ortadan kalkar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: ADC + DMA tampon bütçesi</h4>
  <ol>
    <li>ADC üç kanalı 10 kHz'de tarıyor; her kanal 16 bit tampona yazılıyor. Saniyede <span class="inline-math">$30\,000$</span> örnek = 60 000 bayt/s.</li>
    <li>256 örneklik (kanal başına ~85) yarım tampon kesmesi: <span class="inline-math">$128 / 30\,000 = 4{,}27\,ms$</span>'de bir.</li>
    <li>Her kesmede 128 örnek işleniyor; işleme 200 µs sürüyorsa CPU yükü <span class="inline-math">$200\,\mu s / 4{,}27\,ms \approx 4{,}7\%$</span> olur.</li>
    <li>Aynı işi bayt başına kesmeyle yapsaydık 30 000 kesme/s demekti; 180 MHz'de her kesme 12 çevrim giriş + 40 çevrim işleyici = 52 çevrim → <span class="inline-math">$30000 \times 52 / 180\,MHz = 0{,}87\%$</span> yalnızca giriş/çıkış; işlem yüküyle birlikte kat kat artardı. DMA, ölçeklenebilirlik kazandırır.</li>
  </ol>
</div>

<h3>Ring buffer: kilitsiz üretici-tüketici</h3>
<p>Kesme işleyicisi veri üretir, ana döngü tüketir. Tek üretici tek tüketici (SPSC) düzeninde yazma ve okuma işaretçileri <code>head</code> (yazma) ve <code>tail</code> (okuma) ayrı değişkenlerdir; <code>head</code> yalnızca üretici tarafından, <code>tail</code> yalnızca tüketici tarafından değiştirilir. Kapasite <span class="inline-math">$N$</span> ise indeksler <span class="inline-math">$\bmod N$</span> ilerler. Bir yuvayı boş bırakarak dolu/boş ayrımı <code>head == tail</code> (boş) ve <code>(head+1) % N == tail</code> (dolu) ile yapılabilir; alternatif olarak <code>count</code> sayacı tutulur.</p>

<div class="fcard">
  <span class="flabel">TAMPON PAYI VE TAŞMA</span>
  <div class="fmath">$$T_{bayt} = \frac{10}{baud}\ \text{(8N1)}, \qquad T_{tampon} = N \times T_{bayt}$$</div>
  <p>115200 baud'da 8N1 çerçeve bayt başına 10 bit taşır: <span class="inline-math">$T_{bayt} = 10/115200 = 86{,}81\,\mu s$</span>. 64 baytlık tampon <span class="inline-math">$64 \times 86{,}81\,\mu s = 5{,}56\,ms$</span> pay verir. Tüketici bu süreden uzun sürerse <code>head</code> <code>tail</code>'i yakalar, en eski veri ezilir ve overrun sayacı artar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Tampon boyutu seçimi</h4>
  <ol>
    <li>UART 115200 baud'da kesintisiz veri geliyor; ana döngü en kötü durumda 3 ms'de bir tamponu boşaltabiliyor.</li>
    <li>Gereken kapasite: <span class="inline-math">$3\,ms / 86{,}81\,\mu s \approx 34{,}6$</span> bayt → en az 35, güvenlik payıyla 64 bayt.</li>
    <li>64 baytlık tampon 5,56 ms pay sunar; 3 ms'lik en kötü durum bütçesinin %54'ünü kullanır.</li>
    <li>DMA dairesel tamponu kullanılıyorsa donanım da aynı anda yazabilir; bu durumda <code>NDTR</code>'den okuma konumu hesaplanır ve yazılım tamponun işlenmiş kısmını işaretler.</li>
  </ol>
</div>

<h3>CRC: polinom bölmesiyle hata yakalamak</h3>
<p>CRC hesaplaması GF(2) üzerinde polinom bölmesinin kalanıdır. Veri bitleri bir polinomun katsayıları gibi ele alınır; her bit için geri beslemeli kaydırmalı yazmaç (LFSR) güncellenir. Uygulamada en yaygın üç CRC'nin parametreleri ve standart "123456789" test dizgisi için doğrulanmış kontrol değerleri:</p>

<table>
  <thead><tr><th>Ad</th><th>Genişlik</th><th>Polinom</th><th>Başlangıç</th><th>Yansıtma</th><th>Son XOR</th><th>Kontrol</th></tr></thead>
  <tbody>
    <tr><td>CRC-8 (CCITT)</td><td>8</td><td>0x07</td><td>0x00</td><td>Hayır</td><td>0x00</td><td>0xF4</td></tr>
    <tr><td>CRC-16/CCITT-FALSE</td><td>16</td><td>0x1021</td><td>0xFFFF</td><td>Hayır</td><td>0x0000</td><td>0x29B1</td></tr>
    <tr><td>CRC-32/ISO-HDLC</td><td>32</td><td>0x04C11DB7</td><td>0xFFFFFFFF</td><td>Evet</td><td>0xFFFFFFFF</td><td>0xCBF43926</td></tr>
  </tbody>
</table>

<div class="fcard">
  <span class="flabel">CRC-8/CCITT BİT BAZLI GÜNCELLEME</span>
  <div class="fmath">$$crc \leftarrow crc \oplus (bayt), \quad 8\ \text{kez: } crc \leftarrow \begin{cases}(crc \ll 1) \oplus 0x07 & bit_7 = 1 \\ crc \ll 1 & bit_7 = 0\end{cases}$$</div>
  <p>Tabloyu önceden hesaplayıp 256 girişli bir dizi kullanmak aynı sonucu 8 kat hızlı verir. STM32F4'te ayrıca donanım CRC birimi (CRC_DR) vardır; yapılandırması 32 bit CRC-32 için yansıtma farkına dikkat etmelidir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Bozulmuş paketi yakalamak</h4>
  <ol>
    <li>Alıcı 8 baytlık veri + 2 baytlık CRC-16-CCITT çerçevesi bekliyor. Veri <code>01 03 00 00 00 0A C5 CD</code>, gelen CRC <code>0xCD C5</code> (küçük sonlu) olsun.</li>
    <li>Alıcı veri üzerinde CRC-16/CCITT-FALSE hesaplar ve çıkan değeri gelen iki baytla karşılaştırır.</li>
    <li>Bir bit bozulduysa (ör. <code>0x0A</code> → <code>0x0B</code>) CRC-16 tek bitlik hatayı kesin yakalar (herhangi bir tek bit hatası için Hamming uzaklığı ≥ 3).</li>
    <li>Uyuşmazlıkta paket sessizce kullanılmaz; hata sayacı artırılır ve gerekiyorsa yeniden gönderim istenir. CRC bir hata <em>sezgi</em> kodudur, hatayı düzeltmez.</li>
  </ol>
</div>

<h3>SWD, RTT ve gerçek hata ayıklama</h3>
<p>printf ile hata ayıklamanın üç maliyeti vardır: seri portu meşgul eder, zamanlamayı bozar ve hata oluştuğunda çoğu zaman çalışmaz. Cortex-M'nin kalıcı hata ayıklama altyapısı çok daha güçlüdür:</p>
<ul>
  <li><strong>SWD:</strong> SWDIO ve SWCLK ile bellek okuma/yazma, durdurma, tek adım, kırılma noktaları. ST-Link kart üzerinde hazır gelir.</li>
  <li><strong>FPB/DWT:</strong> donanım kırılma noktaları (sınırlı sayıda) ve veri izleme noktaları. <code>DWT-&gt;CYCCNT</code> çevrim sayacı süre ölçümü için altın standarttır.</li>
  <li><strong>ITM/SWO ve RTT:</strong> hedef çalışırken tek yönlü izleme akışı (ITM) veya iki yönlü halka tampon iletişimi (RTT). RTT yalnızca hata ayıklayıcı bağlıyken çalışır ve UART pinine ihtiyaç duymaz.</li>
  <li><strong>HardFault analizi:</strong> yığındaki PC, LR, xPSR ve hata kayıtlarını (<code>SCB_CFSR</code>, <code>SCB_HFSR</code>, <code>SCB_MMFAR</code>, <code>SCB_BFAR</code>) okuyarak hatanın türünü ve adresini bulmak.</li>
</ul>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Ring buffer'da <code>head</code>/<code>tail</code> değişkenlerini <code>volatile</code> yapmamak, her iki tarafı da kesme içinde güncellemek (kilitsizlik varsayımını bozar) ve derleyiciye bellek bariyeri olmadan sıralama güvencesi bırakmak. Ayrıca CRC'de polinomun yansıtılmış biçimiyle doğrudan biçimini karıştırmak (ör. CRC-32'de 0x04C11DB7 yerine 0xEDB88320 kullanmak) yanlış kontrol değerleri üretir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Sahada "nadiren bozuluyor" denilen haberleşme hatalarında önce ring buffer taşma sayacını ve DMA hata bayraklarını izleyin. Paket kaybı belli bir yükten sonra başlıyorsa tampon yetersizdir; rastgele zamanda oluyorsa elektriksel gürültü veya toprak döngüsü olabilir. RTT günlüklerini zaman damgasıyla kaydetmek, hangi sırayla ne olduğunu görmenin en hafif yoludur.
</div>
`;
