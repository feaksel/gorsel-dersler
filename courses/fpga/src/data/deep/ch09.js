export default String.raw`
<h3>Bellek hiyerarşisi: hız, kapasite ve maliyet üçgeni</h3>
<p>Hiçbir bellek aynı anda hem en hızlı, hem en büyük, hem en ucuz olamaz. Bu yüzden sistemler katmanlı bellek kullanır: yazmaçlar (0 çevrim, onlarca bit), dağınık LUTRAM (1 çevrim, birkaç yüz bit), blok RAM (1–2 çevrim, onlarca kilobit), dış DDR/SDRAM (onlarca–yüzlerce çevrim, gigabaytlar) ve flash/SD (binlerce çevrim, kalıcı). Programın çalışma kümesi (working set) küçükse üst katmanlara sığar ve sistem hızlı görünür; sığmıyorsa alt katmanın gecikmesi baskın olur.</p>

<div class="fcard"><span class="flabel">BLOK RAM YAPILANDIRMA TABLOSU</span>
  <div class="fmath">$$\text{36 Kb} = 36\,864\ \text{bit}:\quad 32K\times1,\; 16K\times2,\; 8K\times4,\; 4K\times9,\; 2K\times18,\; 1K\times36$$</div>
  <p>Derinlik arttıkça genişlik azalır. 9 bitlik genişlik, 8 bit veri + 1 bit eşlik (parity) içindir. İki adet 18 Kb yarım blok birleştirilerek 36 Kb yapılır; 18 Kb kullanmak da mümkündür.</p></div>

<h3>FIFO: işaretçi aritmetiği</h3>
<p>Derinliği $2^n$ olan bir FIFO'da yazma ve okuma işaretçileri $n+1$ bittir: alt $n$ bit adresi, en üst bit ise "sarma" (wrap) bayrağını tutar. Böylece dolu ve boş durumları tek karşılaştırmayla ayrılır:</p>
<div class="fcard"><span class="flabel">FIFO İŞARETÇİ KURALLARI</span>
  <div class="fmath">$$\text{empty}: wptr == rptr \qquad \text{full}: wptr[n] \ne rptr[n]\ \wedge\ wptr[n-1:0] == rptr[n-1:0]$$</div>
  <p>Derinlik 8 için işaretçi 4 bittir: 0..7 adres + 8 (MSB=1, alt=0). Yazma $wptr \leftarrow wptr+1$, okuma $rptr \leftarrow rptr+1$; ikisi aynı çevrimde yapılabilir. Neredeyse dolu bayrağı, kalan boş göz sayısı eşiğin altına düştüğünde kalkar.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1: Gray kodlu işaretçiler (derinlik 8)</h4>
  <ol>
    <li>İkili işaretçiler 0..15 (4 bit, 8 göz + sarma biti). Gray kodu: $g = b \oplus (b \gg 1)$.</li>
    <li>0→0 (0000), 1→1 (0001), 2→3 (0011), 3→2 (0010), 4→6 (0110), 5→7 (0111), 6→5 (0101), 7→4 (0100), 8→12 (1100), …, 15→8 (1000).</li>
    <li>Her ardışık çift arasında tam bir bit değişir; dolayısıyla karşı saat alanında bitler farklı anlarda yakalansa bile alınan değer ya $g(k)$ ya da $g(k+1)$ olur, asla ara bir çöp değer olmaz.</li>
    <li>Dolu karşılaştırması Gray kodunda: üst iki bit farklı, kalan bitler aynı. (İkili karşılaştırmadaki MSB farkı + alt bitler aynı kuralının Gray karşılığı.)</li>
  </ol>
</div>

<h3>UART: baud bölücüsü ve örnekleme</h3>
<p>UART çerçevesi 8N1'de 10 bittir: 1 başlangıç (0), 8 veri (LSB önce), 1 durdurma (1). Verici her biti $T_{bit} = 1/\text{baud}$ süre boyunca hatta tutar. Alıcı, başlangıç bitinin düşüşünü gördükten sonra bitin ortasına denk gelecek şekilde sayar; 16× örneklemede her bit için 16 tik ilerler ve 8., 9., 10. tiklerde (ortada) üç örnek alıp çoğunluk oylaması yapar.</p>
<div class="fcard"><span class="flabel">BAUD BÖLÜCÜSÜ İKİ AYRI YERDEDİR</span>
  <div class="fmath">$$\text{Bit sayacı bölücüsü}: N_{bit} = \frac{f_{clk}}{\text{baud}}, \qquad \text{16× tik bölücüsü}: N_{tick} = \frac{f_{clk}}{16\cdot\text{baud}} = \frac{N_{bit}}{16}$$</div>
  <p>Çoğu FPGA UART çekirdeği 16× örnekleme saati üretir; bu durumda bölücü tam sayı olmalıdır ve yuvarlama baud hatası yaratır. Kesirli bölücü (fractional accumulator) veya daha yüksek saat kullanmak hatayı azaltır. UART, iki taraf arasında tolerans olarak yaklaşık ±%2–3 baud hatasına dayanabilir (10 bitlik çerçevede son bitin ortasına kadar kayma birikmemelidir).</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2: 50 MHz ve 100 MHz'de 115200 baud</h4>
  <ol>
    <li>Bit süresi bölücüsü (clocks per bit): $50\,000\,000 / 115\,200 = 434{,}03 \Rightarrow N=434$; gerçek baud $= 50\,000\,000/434 = 115\,207{,}4$; hata $= (115\,207{,}4-115\,200)/115\,200 = +0{,}0064\%$.</li>
    <li>16× tik bölücüsü: $50\,000\,000 / (16 \times 115\,200) = 27{,}127 \Rightarrow$ tam sayı 27 seçilirse gerçek baud $= 50\,000\,000/(16\times27) = 115\,740{,}7$; hata $+0{,}47\%$ (hâlâ kabul edilebilir sınırda).</li>
    <li>100 MHz'de bit bölücüsü: $100\,000\,000/115\,200 = 868{,}06 \Rightarrow 868$; gerçek baud $= 115\,207{,}4$; hata yine $+0{,}0064\%$.</li>
    <li>100 MHz'de 16× tik bölücüsü: $100\,000\,000/(16\times115\,200) = 54{,}25 \Rightarrow 54$; gerçek baud $= 115\,740{,}7$ ($+0{,}47\%$). Daha iyi doğruluk için 54/55 dönüşümlü kesirli bölücü kullanılabilir: ortalama 54,25 → tam 115.200 baud.</li>
    <li>Örnekleme noktası: bit başlangıcından 8 tik sonra, yani $8 \times 27 = 216$ saat çevrimi sonra (50 MHz, N_tick=27) bitin ortasındadır.</li>
  </ol>
</div>

<h3>SPI: dört tel, dört mod</h3>
<p>SPI senkron ve tam çift yönlüdür: CS (seçim, aktif düşük), SCLK (saat), MOSI (master → slave) ve MISO (slave → master). Verici ve alıcı 8 bitlik kaydırmalı yazmaçlardır; her SCLK kenarında bir bit kaydırılır. İki parametre davranışı belirler: CPOL saatin boştaki seviyesi (0 = düşük, 1 = yüksek), CPHA ise örnekleme kenarı (0 = ilk kenar örnekle, ikinci kenarda kaydır; 1 = ilk kenarda kaydır, ikinci kenarda örnekle).</p>
<table>
  <thead><tr><th>Mod</th><th>CPOL</th><th>CPHA</th><th>Boş seviye</th><th>Örnekleme kenarı</th><th>Kaydırma kenarı</th></tr></thead>
  <tbody>
    <tr><td>0</td><td>0</td><td>0</td><td>Düşük</td><td>Yükselen (ilk)</td><td>Düşen</td></tr>
    <tr><td>1</td><td>0</td><td>1</td><td>Düşük</td><td>Düşen (ikinci)</td><td>Yükselen</td></tr>
    <tr><td>2</td><td>1</td><td>0</td><td>Yüksek</td><td>Düşen (ilk)</td><td>Yükselen</td></tr>
    <tr><td>3</td><td>1</td><td>1</td><td>Yüksek</td><td>Yükselen (ikinci)</td><td>Düşen</td></tr>
  </tbody>
</table>
<p>SCLK 12,5 MHz ise 8 bitlik bir transfer 8 × 80 ns = 640 ns sürer; saniyede 1,56 milyon bayt aktarılır. UART'ta aynı veri 115200 baudda 86,8 µs sürer — SPI yaklaşık 135 kat daha hızlıdır, ancak her slave için ayrı CS teli ve ortak saat gerekir.</p>

<h3>AXI-Lite: beş kanal, tek kural</h3>
<p>AXI-Lite bellek eşlemeli kayıtlara okuma/yazma yapar. Yazma için AW (adres), W (veri), B (cevap); okuma için AR (adres), R (veri) kanalı vardır. Her kanalda gönderici VALID, alıcı READY üretir; aktarım ikisi de 1 iken saat kenarında tamamlanır. Gönderici VALID'i kaldırdıktan sonra READY gelene kadar adres/veriyi ve VALID'i değiştiremez. Alıcı READY'yi istediği kadar bekletebilir (backpressure).</p>

<div class="worked">
  <h4>Çözümlü örnek 3: AXI-Lite yazma işleminin çevrim sayısı</h4>
  <ol>
    <li>Master AWVALID'i kaldırır; slave 2 çevrim sonra AWREADY verir → adres kabul (2 çevrim).</li>
    <li>W kanalı aynı anda hazır olabilir: WVALID hemen kalkar, slave WREADY'yi 1 çevrim sonra verir → veri kabul (1 çevrim, AW ile paralel yürüdüğü için toplamda ek 0–1 çevrim).</li>
    <li>Slave yazmayı tamamlayınca BVALID'i kaldırır; master BREADY'yi hemen verir → cevap 1 çevrimde alınır.</li>
    <li>Toplam: adres 2 + veri (paralel, en fazla 1) + cevap 1 = en iyi 3, bu örnekte 4 çevrim. 100 MHz'de 40 ns; ardından master yeni yazma başlatabilir.</li>
    <li>Okuma benzer: AR (adres) + R (veri) → 2–3 çevrim. Yazma ve okuma kanalları bağımsız olduğundan eşzamanlı yapılabilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: "UART bölücüsü = f_clk / baud" derken 16× örneklemeyi unutmak ya da FIFO'da ikili işaretçiyi doğrudan karşı saat alanına vermek.</strong> UART'ta iki ayrı bölücü olduğunu (bit süresi ve 16× tik) ve yuvarlama hatasının iki taraf arasında toplandığını unutmayın: gönderici $+0{,}5\%$ yavaş, alıcı $-0{,}5\%$ hızlıysa 10 bitlik çerçevede son bit 0,1 bit kayabilir; toleransı hesaplamadan "çalışıyor" demeyin. FIFO'da ise ikili işaretçiyi karşı saat alanına olduğu gibi geçirmek, birden fazla bit aynı anda değiştiğinde tutarsız işaretçi okunmasına yol açar; Gray kod veya senkronize el sıkışma zorunludur. Ayrıca AXI'da VALID'i READY görmeden geri çekmek veya veriyi değiştirmek protokol ihlalidir; simülasyonda assertion ile yakalayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> UART hattını ilk kez osiloskopla veya ILA ile incelerken 0x55 (0101 0101) baytını gönderin: LSB önce gönderildiği için hat üzerinde 0-1-0-1-0-1-0-1 ve aynı genişlikte kare dalgalar görürsünüz; bit süresini buradan ölçmek en kolay yöntemdir. FIFO ve AXI hatalarında ise ILA'da VALID/READY çiftini ve işaretçileri aynı pencereye koyun; "veri kayboldu" şikâyetlerinin çoğu, READY düşükken VALID'in geri çekilmesi ya da aynı çevrimde okuma-yazma sırasının yanlış modellenmesidir.
</div>
`;
