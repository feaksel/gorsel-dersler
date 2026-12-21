// "Verilog & RV32I Föyü" — ansiklopedinin beşinci sekmesi (kopya kâğıdı)
export default String.raw`
<div class="cheat">
  <div class="callout field"><strong>Nasıl kullanılır?</strong> Bu föy; Verilog kalıpları, sentezlenebilirlik kuralları, RV32I komut formatları, opcode tablosu ve zamanlama formüllerini tek sayfada toplar. Laboratuvarlarda ve kendi projelerinizde hızlı başvuru olarak kullanın.</div>

  <h3>1 · Sentezlenebilir Verilog iskeleti</h3>
  <pre class="code">module counter #(
  parameter int W = 4
) (
  input  logic         clk,
  input  logic         rst,    // senkron, aktif yüksek
  input  logic         en,
  output logic [W-1:0] q
);
  always_ff @(posedge clk) begin
    if (rst)      q &lt;= '0;
    else if (en)  q &lt;= q + 1'b1;
  end
endmodule</pre>
  <pre class="code">// Birleşimsel mantık: her yolda değer ata (mandal çıkarma!)
always_comb begin
  y = '0;                  // varsayılan
  case (sel)
    2'b00: y = a;
    2'b01: y = b;
    2'b10: y = a + b;
    default: y = a ^ b;
  endcase
end</pre>
  <pre class="code">// Parametreli FSM: Moore çıkışı yazmaçtan gelir
typedef enum logic [1:0] {S0, S1, S2, S3} state_t;
state_t state, next;
always_ff @(posedge clk) if (rst) state &lt;= S0; else state &lt;= next;
always_comb begin
  next = state; out = 1'b0;
  case (state)
    S0: if (in5)  next = S1;
    S1: if (in10) next = S2;
    S2: if (in5)  next = S3; else if (in10) next = S3;
    S3: begin out = 1'b1; next = S0; end
  endcase
end</pre>
  <table>
    <thead><tr><th>Sentezlenir</th><th>Sentezlenmez (testbench)</th></tr></thead>
    <tbody>
      <tr><td>module, port, parametre, generate</td><td>#gecikme, wait, fork/join</td></tr>
      <tr><td>assign, always_ff, always_comb</td><td>initial, $display, $readmemh (genelde)</td></tr>
      <tr><td>Statik sınırlı for döngüsü</td><td>Dinamik döngü sınırı, while (keyfi)</td></tr>
      <tr><td>if, case, casez</td><td>real, string, sınıf, dinamik dizi</td></tr>
      <tr><td>Yazmaçlarda &lt;=, birleşimselde =</td><td>Bir blokta hem &lt;= hem = karışık kullanımı</td></tr>
    </tbody>
  </table>

  <h3>2 · Zamanlama ve performans formülleri</h3>
  <div class="fcard"><span class="flabel">KURULUM (SETUP) BÜTÇESİ</span>
    <div class="fmath">$$T_{clk} \ge t_{cq} + t_{comb} + t_{setup} + t_{skew} \qquad F_{max} = \frac{1}{T_{min}}$$</div>
    <p>100 MHz’de T = 10 ns; 1,2 + 6,5 + 0,8 + 0,4 = 8,9 ns → slack = +1,1 ns.</p></div>
  <div class="fcard"><span class="flabel">KURULUM / TUTMA ZAMAN PAYI</span>
    <div class="fmath">$$\text{slack}_{setup} = T_{clk} - (t_{cq}+t_{comb}+t_{setup}+t_{skew}) \qquad \text{slack}_{hold} = t_{cq}+t_{comb,min}-t_{hold}-t_{skew}$$</div>
    <p>Negatif slack ihlaldir. Kurulumu düzeltmek için mantığı kısalt veya pipeline ekle; tutmayı düzeltmek için kısa yola tampon ekle.</p></div>
  <div class="fcard"><span class="flabel">PIPELINE HIZLANMASI</span>
    <div class="fmath">$$S(n,k) = \frac{n\cdot k}{n + k - 1} \xrightarrow{n\to\infty} k \qquad CPI = 1 + \frac{\text{stall çevrimleri}}{\text{komut sayısı}}$$</div>
    <p>k aşama, n iş. Aşama süresi dengesizse en yavaş aşama hızı belirler; her yazmaç t_cq + t_setup ekler.</p></div>
  <div class="fcard"><span class="flabel">METASTABİLİTE (MTBF)</span>
    <div class="fmath">$$MTBF = \frac{e^{t_r/\tau}}{T_0\, f_{clk}\, f_{data}}$$</div>
    <p>t_r: çözülmeye kalan süre. 2-FF senkronizatörde t_r ≈ T_clk; her ek FF süreyi bir T_clk artırır.</p></div>
  <div class="fcard"><span class="flabel">ÖNBELLEK (AMAT)</span>
    <div class="fmath">$$AMAT = t_{hit} + m \cdot t_{miss} \qquad CPI_{mem} = CPI_{base} + f_{mem}\cdot m \cdot t_{miss}$$</div>
    <p>m: ıskalama oranı. İsabet 1 çevrim, m = %5, ceza 50 çevrim → AMAT = 3,5 çevrim.</p></div>

  <h3>3 · RV32I komut formatları</h3>
  <table>
    <thead><tr><th>Format</th><th>31:25 funct7</th><th>24:20</th><th>19:15 rs1</th><th>14:12 funct3</th><th>11:7 rd</th><th>6:0 opcode</th></tr></thead>
    <tbody>
      <tr><td><strong>R</strong></td><td>funct7</td><td>rs2</td><td>rs1</td><td>funct3</td><td>rd</td><td>0110011 (0x33)</td></tr>
      <tr><td><strong>I</strong></td><td colspan="2">imm[11:0]</td><td>rs1</td><td>funct3</td><td>rd</td><td>0010011 (0x13) / 0000011 (0x03) / 1100111 (0x67)</td></tr>
      <tr><td><strong>S</strong></td><td>imm[11:5]</td><td>rs2</td><td>rs1</td><td>funct3</td><td>imm[4:0]</td><td>0100011 (0x23)</td></tr>
      <tr><td><strong>B</strong></td><td>imm[12|10:5]</td><td>rs2</td><td>rs1</td><td>funct3</td><td>imm[4:1|11]</td><td>1100011 (0x63)</td></tr>
      <tr><td><strong>U</strong></td><td colspan="2">imm[31:12]</td><td colspan="2">—</td><td>rd</td><td>0110111 (0x37) / 0010111 (0x17)</td></tr>
      <tr><td><strong>J</strong></td><td colspan="2">imm[20|10:1|11|19:12]</td><td colspan="2">—</td><td>rd</td><td>1101111 (0x6F)</td></tr>
    </tbody>
  </table>

  <h3>4 · Opcode ve funct haritası</h3>
  <table>
    <thead><tr><th>Komut</th><th>Tip</th><th>Opcode</th><th>funct3</th><th>funct7</th><th>İşlem</th></tr></thead>
    <tbody>
      <tr><td>lui / auipc</td><td>U</td><td>0x37 / 0x17</td><td>—</td><td>—</td><td>rd = imm«12 / rd = pc + imm«12</td></tr>
      <tr><td>jal / jalr</td><td>J / I</td><td>0x6F / 0x67</td><td>— / 0</td><td>—</td><td>rd = pc+4; pc += imm / pc = (rs1+imm)&amp;~1</td></tr>
      <tr><td>beq / bne / blt / bge / bltu / bgeu</td><td>B</td><td>0x63</td><td>0 / 1 / 4 / 5 / 6 / 7</td><td>—</td><td>karşılaştır, doğruysa pc += imm</td></tr>
      <tr><td>lb / lh / lw / lbu / lhu</td><td>I</td><td>0x03</td><td>0 / 1 / 2 / 4 / 5</td><td>—</td><td>rd = Mem[rs1+imm]</td></tr>
      <tr><td>sb / sh / sw</td><td>S</td><td>0x23</td><td>0 / 1 / 2</td><td>—</td><td>Mem[rs1+imm] = rs2</td></tr>
      <tr><td>addi / slti / sltiu / xori / ori / andi</td><td>I</td><td>0x13</td><td>0 / 2 / 3 / 4 / 6 / 7</td><td>—</td><td>rd = rs1 op imm</td></tr>
      <tr><td>slli / srli / srai</td><td>I</td><td>0x13</td><td>1 / 5 / 5</td><td>0 / 0 / 0x20</td><td>shamt = imm[4:0]</td></tr>
      <tr><td>add / sub</td><td>R</td><td>0x33</td><td>0</td><td>0x00 / 0x20</td><td>rd = rs1 ± rs2</td></tr>
      <tr><td>sll / slt / sltu / xor / srl / sra / or / and</td><td>R</td><td>0x33</td><td>1 / 2 / 3 / 4 / 5 / 5 / 6 / 7</td><td>0 (sra: 0x20)</td><td>rd = rs1 op rs2</td></tr>
      <tr><td>fence / ecall / ebreak</td><td>I</td><td>0x0F / 0x73</td><td>—</td><td>—</td><td>sistem</td></tr>
    </tbody>
  </table>

  <h3>5 · Elle çözülmüş kod örnekleri</h3>
  <table>
    <thead><tr><th>Assembly</th><th>Makine kodu</th><th>Kontrol</th></tr></thead>
    <tbody>
      <tr><td>addi x1, x0, 5</td><td><code>0x00500093</code></td><td>imm=5, rs1=0, f3=0, rd=1, op=0x13</td></tr>
      <tr><td>add x2, x1, x3</td><td><code>0x00308133</code></td><td>f7=0, rs2=3, rs1=1, f3=0, rd=2, op=0x33</td></tr>
      <tr><td>sw x2, 8(x1)</td><td><code>0x0020a423</code></td><td>imm[11:5]=0, rs2=2, rs1=1, f3=2, imm[4:0]=8, op=0x23</td></tr>
      <tr><td>beq x1, x2, 16</td><td><code>0x00208863</code></td><td>offset=16 → imm[4:1]=8, op=0x63</td></tr>
      <tr><td>jal x1, 8</td><td><code>0x008000ef</code></td><td>offset=8 → imm[10:1]=4, rd=1, op=0x6F</td></tr>
      <tr><td>lui x5, 0x12345</td><td><code>0x123452b7</code></td><td>imm[31:12]=0x12345, rd=5, op=0x37</td></tr>
    </tbody>
  </table>

  <h3>6 · Pipeline tehlike hızlı başvuru</h3>
  <table>
    <thead><tr><th>Tehlike</th><th>Örnek</th><th>Çözüm</th><th>Ceza</th></tr></thead>
    <tbody>
      <tr><td>ALU-ALU RAW</td><td><code>add x1,…</code> → <code>sub x4,x1,…</code></td><td>EX/MEM → EX ileri besleme</td><td>0 çevrim</td></tr>
      <tr><td>Load-use RAW</td><td><code>lw x1,…</code> → <code>add x3,x1,…</code></td><td>Durdurma (kabarcık) + MEM/WB → EX besleme</td><td>1 çevrim</td></tr>
      <tr><td>Alınan dal</td><td><code>blt …</code> → yanlış yoldaki komutlar</td><td>IF/ID ve ID/EX temizle, PC’yi hedefe yükle</td><td>1 çevrim (EX’te çözülürse)</td></tr>
      <tr><td>Tahmin yanlışı</td><td>Tahmin edilen yön yanlış</td><td>Pipeline’ı boşalt</td><td>Aşamaya göre 1–3 çevrim</td></tr>
    </tbody>
  </table>

  <h3>7 · Her derse lazım sayılar</h3>
  <div class="key-grid">
    <div><strong>Artix-7 XC7A35T (Basys 3)</strong><span>33.280 mantık hücresi · 5.200 dilim · 20.800 LUT6 · 41.600 FF · 90 DSP48E1 · 50×36 Kb BRAM (1.800 Kb) · 5 CMT · 100 MHz osilatör</span></div>
    <div><strong>6-LUT kapasitesi</strong><span>2^6 = 64 SRAM hücresi; 2^64 farklı fonksiyon. 6 girişli herhangi bir Boolean fonksiyonu tek LUT’a sığar.</span></div>
    <div><strong>UART 115200 8N1</strong><span>10 bit/çerçeve · bit 8,68 µs · çerçeve 86,8 µs · 16× örnekleme 7200 Hz · 50 MHz ÷ 115200 = 434 → %0,006 hata</span></div>
    <div><strong>Örnek zamanlama</strong><span>t_cq=1,2 · t_comb=6,5 · t_setup=0,8 · skew=0,4 ns → T_min=8,9 ns, slack=+1,1 ns @100 MHz, Fmax=112,4 MHz</span></div>
    <div><strong>Pipeline</strong><span>8 ns mantık, 0,4 ns FF: k=1→8,4 ns; k=2→4,4 ns; k=4→2,4 ns; k=8→1,4 ns. Gecikme = k·T, verim ≈ 1/T.</span></div>
    <div><strong>LED kalp atışı</strong><span>100 MHz / 2^26 = 1,4901 Hz (q[25]); q[25] her 2^25 = 33.554.432 çevrimde = 0,3355 s’de çevrilir.</span></div>
    <div><strong>MTBF örneği</strong><span>τ=35 ps, T0=15 ps, f_clk=100 MHz, f_data=1 MHz, t_r=2 ns → MTBF ≈ 4,2×10^24 s; t_r=0,2 ns → ≈ 202 s.</span></div>
    <div><strong>Önbellek</strong><span>AMAT = 1 + 0,05·50 = 3,5 çevrim; 32 bayt satır, adres = etiket | indeks | ofset (5 bit).</span></div>
  </div>
</div>
`;
