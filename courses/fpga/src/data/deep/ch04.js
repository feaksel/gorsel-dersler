export default String.raw`
<h3>Zamanlama bütçesi: tek eşitsizlikte bütün sistem</h3>
<p>Senkron bir devrede bütün yollar aynı saat kenarıyla başlar ve bir sonraki kenarda yakalanır. Başlatan flip-flopun çıkışı $t_{cq}$ kadar sonra değişir; aradaki birleşimsel mantık ve yönlendirme $t_{comb}$ kadar sürer; hedef flip-flop veriyi kenardan $t_{setup}$ önce kararlı ister. İki yazmacın saatleri arasındaki fark $t_{skew}$ ise kurulum kısıtı şöyle yazılır:</p>
<div class="fcard"><span class="flabel">KURULUM KISITI</span>
  <div class="fmath">$$T_{clk} \ge t_{cq} + t_{comb} + t_{setup} + t_{skew}^{(\text{etkin})} \qquad\Longrightarrow\qquad F_{max} = \frac{1}{T_{min}}$$</div>
  <p>$t_{skew}$ burada hedef saati geciktiren etkin kaymadır. İşaret, kaymanın yönüne göre yorumlanır: hedef saat geç geliyorsa (pozitif skew) kurulum zorlaşır, hedef saat erken geliyorsa kurulum kolaylaşır ama tutma zorlaşır.</p></div>
<div class="fcard"><span class="flabel">TUTMA KISITI</span>
  <div class="fmath">$$t_{cq,min} + t_{comb,min} \ge t_{hold} + t_{skew}$$</div>
  <p>Tutma kısıtı saat periyodundan bağımsızdır; veri bir sonraki kenarı beklemeden çok erken değişirse ihlal edilir. Çözüm hızlı yola tampon eklemek veya saat ağacını dengelemektir.</p></div>

<h3>Çözümlü örnek 1: 100 MHz'de slack ve Fmax</h3>
<div class="worked">
  <h4>$t_{cq}=1{,}2$, $t_{comb}=6{,}5$, $t_{setup}=0{,}8$, $t_{skew}=0{,}4$ ns</h4>
  <ol>
    <li>Toplam gereken süre: $1{,}2 + 6{,}5 + 0{,}8 + 0{,}4 = 8{,}9\ \text{ns}$.</li>
    <li>100 MHz'de periyot 10 ns → slack $= 10 - 8{,}9 = +1{,}1\ \text{ns}$.</li>
    <li>$F_{max} = 1 / 8{,}9\ \text{ns} = 112{,}36\ \text{MHz}$.</li>
    <li>Mantık 6,5 ns'den 4,5 ns'ye indirilirse: $T_{min} = 6{,}9\ \text{ns}$, $F_{max} = 144{,}9\ \text{MHz}$, 100 MHz'de slack +3,1 ns.</li>
  </ol>
</div>

<h3>Çözümlü örnek 2: metastabilite ve MTBF</h3>
<p>Kurulum veya tutma ihlal edildiğinde yazmaç, gerilimi karar eşiğine yakın olan bir noktada asılı kalır. Çıkış üstel bir kuyrukla rastgele bir süre sonra 0 ya da 1'e çözülür. Belirli bir çözülme süresi $t_r$ içinde çözülmeme olasılığı $\propto e^{-t_r/\tau}$'dur; burada $\tau$ teknolojiye özgü çözülme zaman sabitidir (tipik 20–40 ps). İki ardışık hata arasındaki ortalama süre:</p>
<div class="fcard"><span class="flabel">MTBF</span>
  <div class="fmath">$$MTBF = \frac{e^{t_r/\tau}}{T_0 \, f_{clk} \, f_{data}}$$</div>
  <p>$T_0$ yazmacın "metastabilite penceresi" parametresi (tipik 10–20 ps), $f_{clk}$ hedef saat, $f_{data}$ asenkron verinin değişme hızıdır. $t_r$ üstel olarak etki ettiği için birkaç yüz pikosaniye bile MTBF'i milyonlarca yıla çıkarır.</p></div>

<div class="worked">
  <h4>İki floplu senkronizatörde MTBF ($\tau = 35\ \text{ps}$, $T_0 = 15\ \text{ps}$, $f_{clk}=100\ \text{MHz}$, $f_{data}=1\ \text{MHz}$)</h4>
  <ol>
    <li>Payda: $T_0 f_{clk} f_{data} = 15\times10^{-12} \times 10^8 \times 10^6 = 1{,}5\times10^{3} = 1500$ (birimsiz sayı; saniye cinsinden MTBF için payda budur).</li>
    <li>İki flop arasında bir tam saat periyodu vardır: $t_r \approx T_{clk} - t_{setup} - t_{cq} = 10 - 0{,}8 - 1{,}2 = 8{,}0\ \text{ns}$. Bu süre çok uzun olduğundan $e^{8/0{,}035} = e^{228{,}6} \approx 1{,}85\times10^{99}$; MTBF $\approx 1{,}85\times10^{99} / 1500 \approx 1{,}2\times10^{96}\ \text{s} \approx 3{,}9\times10^{88}$ yıl olur. 100 MHz'de iki flop fazlasıyla yeterlidir.</li>
    <li>Zor durum: çok yüksek saat hızlarında veya ek gecikmeler nedeniyle $t_r$ yalnızca $0{,}5\ \text{ns}$ kaldığında $e^{0{,}5/0{,}035} = e^{14{,}29} \approx 1{,}6\times10^6$; MTBF $\approx 1{,}6\times10^6 / 1500 \approx 1{,}07\times10^3\ \text{s} \approx 17{,}8\ \text{dk}$ olur.</li>
    <li>$t_r = 0{,}2\ \text{ns}$'ye düşerse: $e^{0{,}2/0{,}035} = e^{5{,}71} \approx 303 \Rightarrow MTBF \approx 303 / 1500 \approx 0{,}20\ \text{s}$. Çözülmeye tanınan süredeki birkaç yüz pikosaniye, güvenilirliği on yıllardan saniye altına indirebilir.</li>
    <li>Üçüncü flop eklemek $t_r$'yi bir saat periyodu daha uzatır; MTBF $e^{T_{clk}/\tau}$ çarpanıyla büyür (100 MHz'de bu çarpan $e^{285{,}7} \approx 10^{124}$'tür). Bu yüzden yüksek hızlı tasarımlarda 3-FF senkronizatör tercih edilir.</li>
  </ol>
</div>

<h3>Çözümlü örnek 3: tek bit mi, çok bit mi?</h3>
<div class="worked">
  <h4>6 bitlik bir sayaç 100 MHz alanından 90 MHz alanına aktarılıyor</h4>
  <ol>
    <li>İkili sayaçta aynı anda birden fazla bit değişebilir (ör. 011111 → 100000: 6 bit). Bitler farklı gecikmelerle yakalanırsa alıcı 000000 veya 111111 gibi hiç üretilmemiş bir değer okuyabilir.</li>
    <li>Çözüm 1 — Gray kod: ardışık sayılar tek bitte farklıdır; $g = b \oplus (b \gg 1)$. 6 bitlik Gray sayacı her adımda 1 bit değiştirdiğinden, örnekleme anında ya eski ya yeni değer yakalanır; asla tutarsız bir ara değer oluşmaz. Her bit 2-FF senkronizatörden geçirilir.</li>
    <li>Çözüm 2 — Handshake: kaynak veriyi sabit tutar, <code>req</code> seviyesini kaldırır; alıcı iki kez örnekleyip kararlı veriyi alır ve <code>ack</code> döndürür. Veri yolunda herhangi bir senkronizatör yoktur; yalnızca kontrol sinyalleri senkronize edilir.</li>
    <li>Çözüm 3 — Asenkron FIFO: yazma ve okuma işaretçileri Gray kodlu olarak karşı alana geçirilir; veri RAM'de bekler, her iki taraf da kendi saatinde okur/yazar.</li>
  </ol>
</div>

<h3>CDC tasarım kuralları</h3>
<table>
  <thead><tr><th>Kural</th><th>Neden</th><th>İhlalin bedeli</th></tr></thead>
  <tbody>
    <tr><td>Senkronizatör flopları arasına mantık koyma</td><td>Metastabil çıkış mantığı sürebilir, ek gecikme çözülme süresini kısaltır</td><td>Nadiren, ölçülemeyen hatalar</td></tr>
    <tr><td>Çok bitli veriyi bit bit senkronize etme</td><td>Bitler arası skew tutarsız kod üretir</td><td>Yanlış adres/sayaç değerleri</td></tr>
    <tr><td>Kombinasyonel mantık çıkışını doğrudan CDC'ye sokma</td><td>Glitch'ler ek darbe üretir</td><td>Hayalet kesmeler</td></tr>
    <tr><td>ASYNC_REG özniteliği ve false path kısıtı kullan</td><td>Araç yerleştirmeyi iyileştirir, STA'yı doğru yönlendirir</td><td>Skew artışı, yanlış zamanlama raporu</td></tr>
  </tbody>
</table>

<div class="callout warn">
  <strong>Sık yapılan hata: "Çift flop koydum, artık metastabilite olmaz" ya da "Her biti 2-FF ile senkronize ederim, veri de güvenli olur".</strong> Senkronizatör metastabilitenin <em>çıkışa ulaşmasını</em> engellemez; olasılığını çözülme süresiyle üstel olarak azaltır. MTBF hesabını yapmadan "güvenli" demek mühendislik değildir. İkincisi, çok bitli veride bitlerin ayrı ayrı senkronize edilmesi tutarsız kod üretir; veri yolu için Gray kod, handshake veya async FIFO şarttır. Son olarak senkronizatör çıkışını kombinasyonel mantığa sokup başka bir saat alanına geri göndermek de yeni bir CDC hata kaynağıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> FPGA'da rastgele hataların (ör. günlerce çalışıp bir kez takılma) en sık kaynağı senkronize edilmemiş bir kontrol sinyalidir. ILA ile metastabil bir sinyali yakalamak zordur; çünkü hata seyrektir. Bu yüzden CDC denetimini araç raporları ve kod incelemesiyle yapın: her <code>posedge</code> bloğundaki sinyalin hangi saat alanına ait olduğunu işaretleyin. Xilinx'te <code>report_cdc</code> komutu, tüm saat alanı geçişlerini listeler; kısıt dosyanızdaki <code>set_false_path</code> ve <code>set_max_delay -datapath_only</code> satırlarının her birinin bir gerekçesi olsun.
</div>
`;
