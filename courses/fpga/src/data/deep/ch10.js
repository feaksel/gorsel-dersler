export default String.raw`
<h3>Açık bir sözleşme: RISC-V</h3>
<p>RISC-V (okunuşu "risk five"), 2010'da Berkeley'de Krste Asanović, Andrew Waterman, Yunsup Lee ve David Patterson önderliğinde başlatılan ve 2011'de ilk belirtimi yayımlanan açık komut seti mimarisidir. "Açık" olması yalnızca ücretsiz olması değil, belirtimin herkesin inceleyip uygulayabileceği, uzantıların topluluk komiteleriyle standartlaştığı bir yönetişim modeli demektir. Taban komut seti küçük tutulur; çarpma (M), atomik işlemler (A), kayan nokta (F/D), sıkıştırılmış 16 bit komutlar (C) gibi özellikler isteğe bağlı uzantılardır.</p>
<div class="fcard"><span class="flabel">RV32I TABAN TAMSAYI MİMARİSİ</span>
  <div class="fmath">$$32\ \text{yazmaç}\ (x0\text{–}x31),\quad \text{her biri }32\ \text{bit},\quad x0 \equiv 0,\quad 2^{32}\ \text{bayt adres}, \quad \text{40 temel komut}$$</div>
  <p>Komutlar sabit 32 bit uzunluktadır ve 4 bayt hizalıdır (C uzantısı olmadan). Küçük-endian (little-endian) bellek düzeni kullanılır. Buyruk biçimleri yalnızca altı tanedir: R, I, S, B, U, J.</p></div>

<h3>Komut formatları ve bit alanları</h3>
<table>
  <thead><tr><th>Format</th><th>31:25</th><th>24:20</th><th>19:15</th><th>14:12</th><th>11:7</th><th>6:0</th></tr></thead>
  <tbody>
    <tr><td>R</td><td>funct7</td><td>rs2</td><td>rs1</td><td>funct3</td><td>rd</td><td>opcode (0x33)</td></tr>
    <tr><td>I (ALU/yük)</td><td colspan="2">imm[11:0]</td><td>rs1</td><td>funct3</td><td>rd</td><td>0x13 / 0x03</td></tr>
    <tr><td>I (jalr)</td><td colspan="2">imm[11:0]</td><td>rs1</td><td>funct3=0</td><td>rd</td><td>0x67</td></tr>
    <tr><td>S</td><td>imm[11:5]</td><td>rs2</td><td>rs1</td><td>funct3</td><td>imm[4:0]</td><td>0x23</td></tr>
    <tr><td>B</td><td>imm[12|10:5]</td><td>rs2</td><td>rs1</td><td>funct3</td><td>imm[4:1|11]</td><td>0x63</td></tr>
    <tr><td>U</td><td colspan="2">imm[31:12]</td><td colspan="2">—</td><td>rd</td><td>0x37 / 0x17</td></tr>
    <tr><td>J</td><td colspan="2">imm[20|10:1|11|19:12]</td><td colspan="2">—</td><td>rd</td><td>0x6F</td></tr>
  </tbody>
</table>
<p>Neredeyse bütün komutlarda hedef yazmaç <code>rd</code> ve opcode aynı bit konumundadır; bu düzen, kod çözücüyü ve kayıt dosyası okumasını komutun tipi belli olmadan başlatabilmeyi sağlar. B ve J formatlarındaki "karıştırılmış" ofset bitleri, donanımda işaret bitinin 31. bitten okunabilmesini ve MUX'ların sadeleşmesini sağlar; yazılımcı için fark etmez, assembler üretir.</p>

<h3>Çözümlü örnek 1: <code>sw x2, 8(x1)</code> kodlamak</h3>
<div class="worked">
  <h4>S-tipi saklama komutu</h4>
  <ol>
    <li>Alanlar: opcode = 0100011 (0x23), funct3 = 010 (2, kelime), rs1 = 1, rs2 = 2, imm = 8.</li>
    <li>imm = 8 = 0000 0000 1000₂ → imm[11:5] = 0000000, imm[4:0] = 01000.</li>
    <li>Bitleri yerleştir: 31:25 = 0; 24:20 = 00010 (2); 19:15 = 00001 (1); 14:12 = 010; 11:7 = 01000 (8); 6:0 = 0100011.</li>
    <li>Birleştir: 0000 0000 0010 0000 1010 0100 0010 0011₂ = <code>0x0020A423</code>.</li>
  </ol>
</div>

<h3>Çözümlü örnek 2: <code>beq x1, x2, +16</code> kodlamak</h3>
<div class="worked">
  <h4>B-tipi dallanma</h4>
  <ol>
    <li>opcode = 1100011 (0x63), funct3 = 000 (beq), rs1 = 1, rs2 = 2, offset = 16 bayt (2 baytlık birimlerle 8).</li>
    <li>16 = 0000 0000 0001 0000₂; 13 bitlik işaretli ofset: imm[12]=0, imm[11]=0, imm[10:5]=000000, imm[4:1]=1000 (8), imm[0]=0.</li>
    <li>31:25 = imm[12] + imm[10:5] = 0000000; 24:20 = rs2 = 00010; 19:15 = 00001; 14:12 = 000; 11:7 = imm[4:1] + imm[11] = 1000 0.</li>
    <li>Birleştir: 0000 0000 0010 0000 1000 1000 0110 0011₂ = <code>0x00208863</code>.</li>
  </ol>
</div>

<h3>Tek döngülü veri yolu</h3>
<p>Tek döngülü RV32I işlemcisi beş adımı tek saat periyoduna sığdırır: (1) PC'den komut getir (IMEM), (2) komutu çöz ve yazmaç dosyasını oku, (3) hemen değeri üret ve ALU'da işle, (4) gerekirse veri belleğine eriş (DMEM), (5) sonucu yazmaç dosyasına yaz ve sonraki PC'yi seç. Yükleme komutu bu zincirin tamamını kullanır; bu yüzden saat periyodu en az yükleme yolunun gecikmesi kadardır.</p>
<div class="fcard"><span class="flabel">TEK DÖNGÜ KRİTİK YOLU (ÖRNEK)</span>
  <div class="fmath">$$T_{1c} = t_{cq} + t_{IMEM} + t_{RF} + t_{ALU} + t_{DMEM} + t_{mux} + t_{setup}$$</div>
  <p>Örnek değerler: 1,2 + 3,0 + 1,5 + 2,5 + 3,0 + 0,5 + 0,8 = 12,5 ns → $F_{max} = 80\ \text{MHz}$. Her komut bir çevrim sürer (CPI = 1) ama saat yavaştır.</p></div>

<h3>Çözümlü örnek 3: aynı program üç mimaride</h3>
<div class="worked">
  <h4>1..10 toplamı programı: 35 komut (9 kez dönen 3 komutluk gövde dâhil)</h4>
  <ol>
    <li><strong>Tek döngü:</strong> 35 komut × 1 çevrim × 12,5 ns = 437,5 ns.</li>
    <li><strong>Çok döngü:</strong> ortalama 4 çevrim/komut, 35 × 4 = 140 çevrim; saat kısmen daha kısa (ör. 8 ns) → 1.120 ns. Tek döngüden yavaş olabilir! Kazancı, daha az donanım ve yüksek frekanslı küçük çekirdeklerde ortaya çıkar.</li>
    <li><strong>5 aşamalı pipeline:</strong> 35 komut, 10 dal (9 alınan + 1 dur), 0 load-use. Çevrim ≈ 35 + 4 (dolum) + 10 (dal cezası) = 49; dinamikte 57 çevrim (program sonundaki jal dahil). $T = 12{,}5/5 + 0{,}4 = 2{,}9\ \text{ns}$ → 57 × 2,9 = 165,3 ns.</li>
    <li>Pipeline hızlanması: $437{,}5 / 165{,}3 = 2{,}65\times$. Teorik 5×'in altında kalmamızın nedeni dal cezaları ve dolum gecikmesidir.</li>
  </ol>
</div>

<h3>Hemen değer aralıkları ve sınırlar</h3>
<table>
  <thead><tr><th>Format</th><th>İşaretli bit sayısı</th><th>Aralık</th><th>Tipik kullanım</th></tr></thead>
  <tbody>
    <tr><td>I</td><td>12</td><td>−2048 … +2047</td><td>addi, lw/sw ofseti (S'de de 12 bit)</td></tr>
    <tr><td>U</td><td>20 (üst bitler)</td><td>0 … 0xFFFFF (<<12)</td><td>lui, auipc</td></tr>
    <tr><td>B</td><td>13 (2'ye katlanmış)</td><td>−4096 … +4094 bayt</td><td>koşullu dallar</td></tr>
    <tr><td>J</td><td>21 (2'ye katlanmış)</td><td>−1.048.576 … +1.048.574 bayt</td><td>jal, fonksiyon çağrıları</td></tr>
  </tbody>
</table>
<p>Bir dala hedef 4 KiB'tan uzaksa assembler "out of range" hatası verir; çözüm ara bir atlama (trampoline) ya da <code>jal</code> kullanmaktır. Yükleme/saklama ofseti 2 KiB'ı aşarsa önce <code>lui</code> ile adresin üst yarısı yüklenip <code>addi</code> ile alt kısım eklenir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: "RV32I'da 32 komut var" ya da "B formatında ofset doğrudan bit 31:20'de durur".</strong> RV32I 40 temel komut içerir (sayı, yazmaç sayısı 32 ile karıştırılır). Ayrıca B ve J formatlarında ofset bitleri karıştırılmıştır; <code>0x00208863</code> kodunu "imm = 0x00208" diye okumak yanlıştır. Doğru çözüm için bitleri tabloya göre toplayıp işaret genişletin. Bir diğer tuzak: <code>addi x0, x0, 5</code> yazmak x0'ı değiştirmez (x0 daima sıfırdır); <code>nop</code> = <code>addi x0, x0, 0</code>'dır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Kendi RV32I çekirdeğinizi Basys3'te ilk kez çalıştırırken önce saat ve reset'i, sonra PC'nin 4'er artışını, ardından yazmaç dosyası yazmasını ILA ile doğrulayın. Program belleğini <code>$readmemh</code> ile yükleyin ve ilk komutun makine kodunu (ör. <code>0x00000093</code>) ILA'da okumadan "çalışmıyor" demeyin. Bu dersin 4. laboratuvarındaki simülatör, aynı programların gerçek kodlamasını ve pipeline davranışını tarayıcıda adım adım izlemenizi sağlar.
</div>
`;
