export default String.raw`
<h3>Pipeline tehlikeleri: bağımlılıkların yönetimi</h3>
<p>Pipeline, komutları üst üste bindirirken programın sıralı semantiğini korumak zorundadır. Tehlike (hazard), bir komutun ihtiyaç duyduğu değerin henüz hazır olmaması ya da kontrol akışının henüz kesinleşmemesidir. Üç tür bağımlılık vardır: veri (RAW, WAR, WAW), kontrol (dal) ve yapısal (kaynak çakışması). Sıralı (in-order) bir pipeline'da WAR ve WAW oluşmaz; asıl uğraş RAW ve dallardır.</p>

<div class="fcard"><span class="flabel">TEHLİKE TÜRLERİ</span>
  <div class="fmath">$$\text{RAW: } \texttt{add x1,x2,x3} \;\to\; \texttt{sub x4,x1,x5}, \qquad \text{Kontrol: } \texttt{beq} \;\to\; \text{sonraki komutlar}$$</div>
  <p>RAW'da ikinci komut x1'in yeni değerine ihtiyaç duyar; yazmaç dosyasına yazma WB aşamasında olur. Çözüm: sonucu ara yazmaçlardan EX girişine yönlendirmek (forwarding) veya durdurmak (stall).</p></div>

<h3>İleri besleme (forwarding) yolları</h3>
<p>EX aşamasındaki ALU'nun iki girişi için üç kaynak yarışır: yazmaç dosyasından okunan değer, EX/MEM yazmacındaki önceki komutun ALU sonucu ve MEM/WB yazmacındaki bir önceki komutun sonucu. Her giriş için bir 3:1 MUX ve karşılaştırıcılar (hedef yazmaç numarası = kaynak yazmaç numarası ve hedefin gerçekten yazacağı bilgisi) gerekir. Yükleme komutunun sonucu ancak MEM aşaması sonunda çıktığı için EX/MEM'den ileri beslenemez; bu yüzden hemen ardından gelen bağımlı komut bir çevrim durdurulur ve sonuç MEM/WB'den beslenir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: load-use programında çevrim sayısı</h4>
  <ol>
    <li>Program (7 komut): addi x1,40; sw x1,64; lw x2,64(x0); add x3,x2,x2; addi x4,x3,5; sw x4,256; jal x0,0.</li>
    <li>Pipeline dolumu 4 çevrim; 7 komut + 1 load-use kabarcığı + 1 jal (kendine döngü) için pipeline'da 1 çevrim ekstra = toplam 12 çevrim (benzetimde doğrulandı).</li>
    <li>İleri besleme sayısı 5'tir: sw'ye x1 (EX/MEM), add'ye x2 (MEM/WB), addi'ye x3 (EX/MEM), sw'ye x4 (EX/MEM), ... Ara yazmaç değerleri her çevrimde bir sonraki komutun girişine seçilir.</li>
    <li>Kabarcık olmasaydı 11 çevrim yeterdi; CPI = 12/7 ≈ 1,71 (dolum ve dur biti dâhil). Uzun döngülerde dolum amortise edilir; asıl ek maliyet load-use başına 1 çevrimdir.</li>
  </ol>
</div>

<h3>CMOS'tan performansa: CPI denklemi</h3>
<div class="fcard"><span class="flabel">İŞLEMCİ BAŞARIM DENKLEMi</span>
  <div class="fmath">$$\text{Süre} = \text{Komut Sayısı} \times CPI \times T_{clk}, \qquad CPI = 1 + f_{loaduse} + f_{branch}\cdot p_{miss}\cdot c_{branch}$$</div>
  <p>Üç çarpanın herhangi biri kötüleşiyorsa diğerini iyileştirmek yetmeyebilir: pipeline saati kısaltır, derleyici komut sayısını azaltır, iyi tahmin ve önbellek CPI'yı 1'e yaklaştırır.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2: CPI bütçesi</h4>
  <ol>
    <li>Komutların %20'si yükleme ve bunların yarısı hemen bir bağımlı komut tarafından kullanılıyor: load-use katkısı $0{,}20 \times 0{,}50 \times 1 = 0{,}10$ çevrim.</li>
    <li>Komutların %15'i koşullu dal; 2 çevrim cezalı, tahmin isabeti %90: dal katkısı $0{,}15 \times 0{,}10 \times 2 = 0{,}03$ çevrim.</li>
    <li>$CPI \approx 1 + 0{,}10 + 0{,}03 = 1{,}13$. Derleyici yükleme ile kullanım arasına bağımsız komut yerleştirirse load-use katkısı sıfıra iner → CPI 1,03.</li>
    <li>%10 CPI iyileşmesi, saat frekansını %10 artırmakla aynı başarımı verir; ama genellikle daha az güç ve alan maliyeti taşır.</li>
  </ol>
</div>

<h3>Dallanma tahmini</h3>
<p>Dallar pipeline'ı en çok bozan yapılardır. Dal hedefi ve yönü EX aşamasında (veya daha erken, ID'de) çözüldüğünde yanlış yoldan getirilen komutların temizlenmesi gerekir. Statik tahmin (her zaman "alınmaz" ya da geriye dallar "alınır") basittir; dinamik tahmin ise dalın geçmişine bakar. En yaygın yapı taşı, her dal için 2 bitlik doyuran sayaçtır:</p>
<table>
  <thead><tr><th>Durum</th><th>Kod</th><th>Tahmin</th><th>Alınan dal →</th><th>Alınmayan dal →</th></tr></thead>
  <tbody>
    <tr><td>Güçlü alınmaz (SNT)</td><td>00</td><td>Alınmaz</td><td>Zayıf alınır (01)</td><td>SNT (00)</td></tr>
    <tr><td>Zayıf alınır (WNT)</td><td>01</td><td>Alınmaz</td><td>Güçlü alınır (10)</td><td>SNT (00)</td></tr>
    <tr><td>Zayıf alınır (WT)</td><td>10</td><td>Alınır</td><td>Güçlü alınır (11)</td><td>Zayıf alınmaz (01)</td></tr>
    <tr><td>Güçlü alınır (ST)</td><td>11</td><td>Alınır</td><td>ST (11)</td><td>Zayıf alınır (10)</td></tr>
  </tbody>
</table>
<p>Bir döngünün sonundaki dal her seferinde alınır, bir kez alınmaz; tek bitlik tahmin o tek seferde iki kez yanılırken 2 bitlik sayaç yalnızca bir kez yanılır. Daha gelişmiş işlemciler dal geçmişi tabloları ve iki seviyeli öngörücüler kullanır; hedef adres için ayrıca dal hedefi tamponu (BTB) tutulur.</p>

<h3>Önbellek: hesabın kalbi</h3>
<div class="fcard"><span class="flabel">ADRES BÖLÜMLEMESİ VE AMAT</span>
  <div class="fmath">$$\text{Adres} = [\underbrace{\text{etiket}}_{32 - s - b} \mid \underbrace{\text{indeks}}_{s} \mid \underbrace{\text{ofset}}_{b}], \qquad AMAT = t_{hit} + m \cdot t_{miss}$$</div>
  <p>Satır boyu $2^b$ bayt, küme sayısı $2^s$. 32 baytlık satırda $b=5$; 64 kümede $s=6$; etiket $32-5-6=21$ bit. Iskalama oranı $m$ düştükçe veya ceza $t_{miss}$ küçüldükçe AMAT iyileşir.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 3: AMAT ve L2 önbelleği</h4>
  <ol>
    <li>Doğrudan eşlemeli L1: isabet 1 çevrim, ıskalama oranı %5, ceza 50 çevrim → $AMAT = 1 + 0{,}05\times50 = 3{,}5$ çevrim.</li>
    <li>2 yollu küme ilişkisel L1 çakışmaları azaltır: ıskalama %2 → $AMAT = 1 + 0{,}02\times50 = 2{,}0$ çevrim (%43 iyileşme).</li>
    <li>L2 eklenirse (L1 ıskalaması %5, L2 isabeti %80, L2 isabeti 10 çevrim, L2 ıskalaması 100 çevrim): ortalama ıskalama cezası $= 10 + 0{,}2\times100 = 30$; $AMAT = 1 + 0{,}05\times30 = 2{,}5$ çevrim.</li>
    <li>Komut başına 1,4 bellek erişimi varsa bellek kaynaklı CPI katkısı: $1{,}4 \times (AMAT - 1)$ benzeri modellenir; L2'li durumda $1 + 1{,}4\times0{,}05\times30 = 3{,}1$ ama L1 isabeti zaten temel CPI'a dâhil olduğundan ek gecikme $1{,}4\times0{,}05\times30 = 2{,}1$ çevrim mertebesindedir — bu yüzden L1 isabet oranı kritiktir.</li>
  </ol>
</div>

<h3>Soft-core SoC: donanım + yazılım</h3>
<p>FPGA üzerine kurulan yumuşak çekirdek bir işlemci (PicoRV32, VexRiscv, MicroBlaze, Nios II) çevresinde bir adres haritasına göre bellek ve çevre birimleriyle çevrilir. Tipik bir harita: 0x0000_0000–0x0000_FFFF BRAM (kod + veri), 0x1000_0000 GPIO, 0x1000_1000 UART, 0x1000_2000 zamanlayıcı, 0x1000_3000 SPI. İşlemci bu adreslere normal bellek erişimi yapar gibi yazar; adres çözücü (decoder) hangi çevre birimini seçeceğini belirler. Yazılım C ile yazılıp RISC-V derleyicisiyle derlenir, <code>objcopy</code> ile hex dosyasına çevrilir ve BRAM başlangıç dosyası olarak yüklenir. Bu akış, donanım ve yazılım ekiplerini aynı kart üzerinde aynı hızda yinelemeye izin verir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: "İleri besleme load-use'u da çözer" ya da "Dallanma tahmini yanlışsa sonuç bozulur".</strong> İleri besleme yalnızca sonucu hazır olan komutları kurtarır; yükleme verisi MEM aşaması sonunda hazır olduğu için hemen sonraki komutun EX aşamasına yetişmez ve bir çevrimlik kabarcık kaçınılmazdır (derleyici bağımsız komut koymadıkça). Yanlış dal tahmini ise sonucu bozmaz; yalnızca boşuna çalışan komutların iptal edilmesine ve performans kaybına yol açar. Doğrulama testlerinde hem işlevselliği (tüm yazmaç/bellek sonuçları) hem de performans sayaçlarını (CPI, durdurma, tahmin isabeti) ayrı ayrı kontrol edin.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Soft-core bir SoC'de "yazılım çalışmıyor" sorununun yarısı donanım adres haritasıyla ilgilidir: C kodu 0x1000_1000'e yazdığını sanırken donanımda o adres boştur veya yanlış çevre birimine gider. İlk get-up'ta yazılımdan yalnızca bir LED yakmasını ve bir UART karakteri ("A") göndermesini isteyin; ikisi de çalışıyorsa saat, reset, bellek ve veri yolu temeldir. Sonra kesme, zamanlayıcı ve DMA gibi katmanları ekleyin. Adres haritasını hem Verilog başlığında hem bağlayıcı betiğinde tek bir doğruluk kaynağından üretin.
</div>
`;
