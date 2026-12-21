export default String.raw`
<h3>Birleşimsel devre tasarımının evrensel tarifi</h3>
<p>Çıktısı yalnızca o anki girişlere bağlı olan her devre birleşimseldir. Tasarım akışı neredeyse her zaman aynıdır: (1) giriş/çıkış sayısını belirle, (2) doğruluk tablosunu kur, (3) fonksiyonu sadeleştir, (4) kapıları veya LUT'ları eşle, (5) gecikme ve alanı denetle. Bu bölümde bu akışın en sık kullanılan yapı taşlarını inceliyoruz.</p>

<h3>MUX: donanımın çok yollu anahtarı</h3>
<p>$2^n$ veri girişli bir çoklayıcı, $n$ seçim bitiyle bu girişlerden birini çıkışa bağlar. 4:1 MUX'un Boolean ifadesi:</p>
<div class="fcard"><span class="flabel">4:1 MUX</span>
  <div class="fmath">$$Y = S_1' S_0' D_0 + S_1' S_0 D_1 + S_1 S_0' D_2 + S_1 S_0 D_3$$</div>
  <p>Bu ifade, iki seçim bitinin dört minterimiyle dört veri girişinin kapılanmasıdır. Shannon açılımı der ki: herhangi bir $n$ değişkenli fonksiyon, $n-1$ seçimli bir $2^{n-1}$:1 MUX ve giriş değişkenleri/tersleriyle gerçekleştirilebilir. Bu yüzden MUX, LUT'un da atasıdır: bir LUT aslında girişlerle adreslenen bir MUX ağacıdır.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1: 8:1 MUX seçim kodunun çözülmesi</h4>
  <ol>
    <li>8 giriş için seçim biti sayısı: $n = \log_2 8 = 3$ ($S_2 S_1 S_0$).</li>
    <li>$S_2 S_1 S_0 = 101_2 = 5$ ise $D_5$ girişi çıkışa iletilir; diğer yedi AND kapısı kapalıdır.</li>
    <li>Kapı sayısı: 8 adet 4 girişli AND (3 seçim + 1 veri) + 1 adet 8 girişli OR. Ağaç yapısıyla 7 adet 2:1 MUX da yeterlidir.</li>
    <li>Gecikme: tek seviye AND-OR yaklaşık 2 kapı gecikmesi; ağaç yapıda $\log_2 8 = 3$ MUX gecikmesi.</li>
  </ol>
</div>

<h3>Decoder: adresleri tek sıcak (one-hot) çıkışa çevirmek</h3>
<p>n:2<sup>n</sup> decoder, n bitlik kodu alıp 2<sup>n</sup> çıkışından yalnızca birini 1 yapar. 2:4 decoder için $Y_0 = A'B'$, $Y_1 = A'B$, $Y_2 = AB'$, $Y_3 = AB$. Decoder + AND kapıları, herhangi bir SOP ifadesini doğrudan minterimlerden üretmenin standart yoludur: her AND kapısı decoder'ın bir çıkışını ürün terimi seçimi olarak kullanır. Adres çözmede, yazmaç dosyası seçiminde ve bellek yonga seçimlerinde kullanılır.</p>

<h3>Toplayıcılar: bir bitten otuz iki bite</h3>
<div class="fcard"><span class="flabel">YARIM VE TAM TOPLAYICI</span>
  <div class="fmath">$$\text{Yarım: } S = A \oplus B,\quad C = A \cdot B \qquad \text{Tam: } S = A \oplus B \oplus C_{in},\quad C_{out} = AB + C_{in}(A \oplus B)$$</div>
  <p>Tam toplayıcı, iki yarım toplayıcıdan kurulabilir: birincisi $A \oplus B$ ve $AB$ üretir; ikincisi bu toplamı $C_{in}$ ile toplayıp son toplamı ve $C_{in}(A \oplus B)$'yi verir; iki elde OR kapısında birleşir.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2: 4 bitlik ripple-carry toplayıcının gecikmesi</h4>
  <ol>
    <li>Her tam toplayıcıda elde girişi → elde çıkışı yolu 2 kapı gecikmesi (AND + OR) olsun; $t_{carry} = 0{,}12\ \text{ns}$.</li>
    <li>İlk basamaktaki elde, $A_0, B_0$ ve $C_{in}$ geldikten sonra 0,12 ns'de hazır olur; her sonraki basamak 0,12 ns ekler.</li>
    <li>4 bit için toplam elde yayılımı: $4 \times 0{,}12 = 0{,}48\ \text{ns}$; ayrıca ilk XOR ve son toplam XOR için 2 XOR gecikmesi (ör. $2 \times 0{,}08 = 0{,}16\ \text{ns}$) eklenir.</li>
    <li>Toplam ≈ 0,64 ns. Bit sayısı 32'ye çıkarsa yayılım $32 \times 0{,}12 = 3{,}84\ \text{ns}$ + XOR'lar; bu, 100 MHz'de (10 ns) sorun olmasa da yüksek hızlı 64 bit toplamada kritik yolun ta kendisi olur.</li>
  </ol>
</div>

<h3>Elde ileriye bakma (carry-lookahead)</h3>
<p>Her basamak için iki sinyal tanımlarız: <strong>üretme</strong> $G_i = A_i B_i$ (bu basamak kendi eldesini üretir) ve <strong>yayma</strong> $P_i = A_i \oplus B_i$ (gelen eldeyi geçirir). O zaman:</p>
<div class="fcard"><span class="flabel">ELDE DENKLEMLERİ</span>
  <div class="fmath">$$C_{i+1} = G_i + P_i C_i, \qquad C_1 = G_0 + P_0 C_0, \qquad C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0$$</div>
  <p>Bütün $G_i$ ve $P_i$ paralel olarak bir kapı gecikmesinde hesaplanır; ardından her elde, AND-OR ağacıyla (iki seviye) doğrudan hesaplanır. Böylece elde gecikmesi $O(n)$'den pratikte sabit mertebeye iner; bedeli daha fazla kapı ve yüksek fan-in'dir.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 3: 4 bitlik CLA'nın elde gecikmesi</h4>
  <ol>
    <li>$G_i, P_i$ bir AND/XOR gecikmesiyle hazır olsun: 0,08 ns.</li>
    <li>$C_4 = G_3 + P_3 G_2 + P_3 P_2 G_1 + P_3 P_2 P_1 G_0 + P_3 P_2 P_1 P_0 C_0$: 4 girişli terimler için AND ağacı 2 seviye (0,16 ns) + OR 0,06 ns.</li>
    <li>Toplam elde gecikmesi $\approx 0{,}08 + 0{,}16 + 0{,}06 = 0{,}30\ \text{ns}$; ripple'daki 0,48 ns'ye göre belirgin kazanç.</li>
    <li>Ancak fan-in arttıkça kapasite yükü ve yönlendirme gecikmesi büyür; 16 bitin üzerinde genellikle 4 bitlik CLA blokları hiyerarşik birleştirilir.</li>
  </ol>
</div>

<h3>ALU, bayraklar ve dallanma</h3>
<p>ALU, işlem seçme koduna göre aynı operandlar üzerinde paralel hesaplar yapar: ADD, SUB (ikiye tümleyen: $A + \bar{B} + 1$), AND, OR, XOR, SLT (işaretli küçüktür). Sonuç bir MUX ile seçilir. Bayraklar:</p>
<table>
  <thead><tr><th>Bayrak</th><th>Koşul</th><th>Kullanım</th></tr></thead>
  <tbody>
    <tr><td>Z (Zero)</td><td>Sonuç = 0</td><td>eşitlik, döngü sonu</td></tr>
    <tr><td>N (Negative)</td><td>Sonucun işaret biti = 1</td><td>işaretli karşılaştırma</td></tr>
    <tr><td>C (Carry)</td><td>İşaretsiz elde/borç</td><td>işaretsiz karşılaştırma, çok kelimeli toplama</td></tr>
    <tr><td>V (Overflow)</td><td>İşaretli taşma: $C_{in} \oplus C_{out}$ (MSB)</td><td>işaretli taşma denetimi</td></tr>
  </tbody>
</table>
<p>RISC-V'de ayrı bir bayrak yazmacı yoktur; karşılaştırma ve dal tek komutta birleşir (ör. <code>blt x2, x3, loop</code>). Bu, bayrak bağımlılıklarını azaltır ve pipeline'ı sadeleştirir.</p>

<h3>PLA: iki düzlemli programlanabilir mantık</h3>
<p>PLA'da girişler hem doğru hem ters halleriyle bir AND düzlemine girer; düzlemdeki her yatay hat bir çarpım terimidir. Çıkışlar OR düzleminde bu çarpım terimlerinin seçilmiş birleşimidir. Kesişim noktalarındaki sigorta/EEPROM hücreleri programlanarak istenen SOP gerçekleştirilir. Düzenli yapı sayesinde her çıkışın gecikmesi aynıdır (iki düzlem); ancak çarpım terimleri bütün çıkışlarca paylaşıldığı için büyük fonksiyonlarda verim düşebilir. PAL'de OR düzlemi sabittir, GAL'de silinebilir programlanabilir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: çıkarma ve karşılaştırmada elde girişini unutmak.</strong> $A - B$ işlemi $A + \bar{B} + 1$'dir; ilk basamağın elde girişi 1 bağlanmazsa sonuç bir eksik çıkar. Aynı şekilde $A \ge B$ kontrolü için $C_{out}$'tan mı yoksa $V$ ile $N$ XOR'undan mı yararlanılacağı işaretli/işaretsiz duruma göre değişir. İşaretsiz $A < B$ için yeterli koşul elde çıkışının 0 olmasıdır; işaretli karşılaştırmada $N \oplus V$ kullanılır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir toplayıcıyı hızlandırmadan önce sentez raporundan kritik yolun gerçekten elde zinciri mi yoksa LUT'lar arası yönlendirme mi olduğuna bakın. FPGA'da taşıma zinciri özel ve çok hızlıdır; 32 bitlik bir toplayıcı genellikle 32 LUT + taşıma zinciriyle 300–400 MHz'de rahatça çalışır. CLA'yı elle kurmak çoğu zaman gereksizdir; ama zamanlama raporunu okumak zorunludur.
</div>
`;
