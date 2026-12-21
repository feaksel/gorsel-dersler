export default String.raw`
<h3>LFSR: kayan yazmaç, XOR ve periyot</h3>
<p>Bir <strong>LFSR</strong> (Linear Feedback Shift Register) <span class="inline-math">$m$</span> flip-floptan oluşur; her saat vuruşunda bitler bir yana kayar, boşalan yere seçili karelerin XOR’u (geri besleme) yazılır. Geri besleme bir <span class="inline-math">$GF(2)$</span> polinomuyla tanımlanır. Polinom <strong>ilkel</strong> ise sıfırdan farklı her başlangıç durumu <span class="inline-math">$2^m-1$</span> uzunluğunda bir <strong>m-dizisi</strong> üretir: neredeyse rastgele istatistikler, dengeli 1/0 dağılımı (bir fazla 1) ve iyi otokorelasyon. LFSR üç yerde karşımıza çıkar: evrişimli kodlayıcı (Bölüm 05), CRC hesaplama ve karıştırıcı (scrambler)/pilot dizi üretimi.</p>
<div class="fcard">
  <span class="flabel">CRC = GF(2)’DE POLİNOM BÖLÜMÜ</span>
  <div class="fmath">$$M(x)\,x^L = Q(x)\,G(x) + R(x),\qquad \deg R < L,\qquad \text{CRC} = R(x)$$</div>
  <p>Alıcı <span class="inline-math">$M(x)x^L + R(x)$</span>’in <span class="inline-math">$G(x)$</span>’e kalansız bölünüp bölünmediğine bakar (sendrom). LFSR’de bölme, her saat bir bit kaydırma + üst bit 1 ise <span class="inline-math">$G(x)$</span> ile XOR’dan ibarettir; donanımda <span class="inline-math">$L$</span> flip-flop ve birkaç XOR kapısıdır.</p>
</div>
<p>5G NR’nin üç CRC polinomu (3GPP TS 38.212 §5.1): <strong>CRC-24A</strong> <span class="inline-math">$\mathtt{0x1864CFB}$</span> = <span class="inline-math">$x^{24}+x^{23}+x^{18}+x^{17}+x^{14}+x^{11}+x^{10}+x^{7}+x^{6}+x^{5}+x^{4}+x^{3}+x+1$</span> (taşıma bloğu); <strong>CRC-24B</strong> <span class="inline-math">$\mathtt{0x1800063}$</span> = <span class="inline-math">$x^{24}+x^{23}+x^{6}+x^{5}+x+1$</span> (kod bloğu); <strong>CRC-24C</strong> <span class="inline-math">$\mathtt{0x1B2B117}$</span> (BCH/PDCCH/DCI). Ayrıca CRC-16 <span class="inline-math">$\mathtt{0x11021}$</span>, CRC-11 <span class="inline-math">$\mathtt{0xE21}$</span> ve CRC-6 <span class="inline-math">$\mathtt{0x61}$</span> (UCI) kullanılır.</p>

<h3>Çözümlü Örnek 1 — Elde CRC bölmesi</h3>
<div class="worked">
  <h4>Mesaj 1101, <span class="inline-math">$G(x)=x^3+x+1$</span> (<span class="inline-math">$\mathtt{0b1011}$</span>), <span class="inline-math">$L=3$</span></h4>
  <ol>
    <li>Mesajı 3 sıfırla genişlet: <strong>1101000</strong> (yani <span class="inline-math">$M(x)x^3=x^6+x^5+x^3$</span>).</li>
    <li>Kaydırma yazmacı yöntemi (3 bit kalan): her <em>mesaj</em> biti için <span class="inline-math">$r\leftarrow (r\ll1)\,|\,b$</span>; taşan bit 1 ise <span class="inline-math">$r\leftarrow r\oplus\mathtt{1011}$</span>.</li>
    <li>Adım adım (a=0): 1→001; 1→011; 0→110; 1→1101⊕1011=0110 → kalan 110. Sonra üç sıfır: 0→1100⊕1011=0111 → 111; 0→1110⊕1011=0101 → 101; 0→1010⊕1011=0001 → 001.</li>
    <li>CRC = <strong>001</strong>; gönderilen kod kelimesi <strong>1101001</strong>. Kontrol: 1101001’i aynı yöntemle işlerken son kalan 000 çıkar.</li>
    <li><strong>Yorum:</strong> 3 bitlik CRC <span class="inline-math">$2^3-1=7$</span> sıfırdışı sendromuyla 7 tek-bit hatasının tümünü sezer; ama 8’den fazla bitlik patlamada garanti yoktur. CRC bir <em>hata sezme</em> kodudur, düzeltme yapmaz.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — m-dizisi (periyot 15)</h3>
<div class="worked">
  <h4>4 aşamalı LFSR, <span class="inline-math">$p(x)=x^4+x+1$</span>, başlangıç 1000</h4>
  <ol>
    <li>Durum <span class="inline-math">$[a_0,a_1,a_2,a_3]$</span>, çıkış <span class="inline-math">$a_0$</span>; yeni bit <span class="inline-math">$a_4=a_0\oplus a_1$</span> (çünkü <span class="inline-math">$x^4=x+1$</span>), yeni durum <span class="inline-math">$[a_1,a_2,a_3,a_4]$</span>.</li>
    <li>Durumlar: 1000→0001→0010→0100→1001→0011→0110→1101→1010→0101→1011→0111→1111→1110→1100→1000.</li>
    <li>Tam 15 farklı sıfırdışı durum gezilir; periyot <span class="inline-math">$2^4-1=15$</span>. Çıkış dizisi: 1,0,0,0,1,0,0,1,1,0,1,0,1,1,1 (8 tane 1, 7 tane 0).</li>
    <li>Bir periyotta 4 bitlik her sıfırdışı desen tam bir kez görülür; bu yüzden m-dizileri iyi otokorelasyonlu “sözde gürültü” üretir ve karıştırıcı/pilot dizilerinde kullanılır.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — 5G Gold dizisi ve donanım throughput’u</h3>
<div class="worked">
  <h4>31 dereceli iki LFSR ve LDPC çözücü hesabı</h4>
  <ol>
    <li><strong>Gold (TS 38.211 §5.2.1):</strong> <span class="inline-math">$x_1(n+31)=x_1(n+3)\oplus x_1(n)$</span>; <span class="inline-math">$x_2(n+31)=x_2(n+3)\oplus x_2(n+2)\oplus x_2(n+1)\oplus x_2(n)$</span>; <span class="inline-math">$c(n)=(x_1(n+N_c)\oplus x_2(n+N_c))\bmod2$</span>, <span class="inline-math">$N_c=1600$</span>. <span class="inline-math">$x_1(0)=1$</span>, <span class="inline-math">$x_1(1..30)=0$</span>; <span class="inline-math">$x_2$</span> tohumu <span class="inline-math">$c_{\text{init}}$</span>’ten yazılır. 1600 saatlik ön kaydırma, iki farklı hücrenin aynı diziyi kullanmaması içindir.</li>
    <li><strong>Throughput:</strong> 5G BG1, <span class="inline-math">$Z=384$</span>, 46 blok satırı, 10 yineleme; her saat bir satır işlenirse kod kelimesi başına <span class="inline-math">$46\times10=460$</span> saat.</li>
    <li><span class="inline-math">$f=300\ \mathrm{MHz}$</span>’de süre <span class="inline-math">$460/300\times10^6=1{,}53\ \mu\mathrm{s}$</span>; bilgi <span class="inline-math">$K=22Z=8448$</span> bit → <span class="inline-math">$8448/1{,}53\ \mu\mathrm{s}\approx5{,}5\ \mathrm{Gbit/s}$</span>.</li>
    <li>Yinelemeyi 5’e indirirsek (yüksek SNR’de erken durma) 11 Gbit/s; paralel iki çözücü çekirdeğiyle 22 Gbit/s. Gecikme ise yinelemelerle doğrusal artar — 5G URLLC tasarımında LDPC’nin yineleme sayısı bu yüzden sınırlanır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> LFSR’de geri besleme katsayılarını polinomun okunuşundan ters çevirmek: <span class="inline-math">$p(x)=x^4+x+1$</span> dizide <span class="inline-math">$a_{n+4}=a_{n+1}\oplus a_n$</span> demektir; katsayıları yanlış eşlemek periyodu <span class="inline-math">$2^m-1$</span>’den küçük yapar (indirgenemez olmayan bir geri besleme kısa döngülere düşer). İkincisi, CRC’de polinomu “0x1864CFB” diye yazıp bit genişliğini 24 yerine 25 sanmak: en soldaki 1, <span class="inline-math">$x^{24}$</span> terimidir, CRC 24 bittir. Üçüncüsü, Gold dizisinin tohumunun <span class="inline-math">$N_c$</span> kaydırması olmadan kullanılacağını sanmak; <span class="inline-math">$x_1$</span>’in ilk 31 bitini doğrudan tohum yapmak standart dışıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Gerçek donanım üç kalıba oturur: <strong>ASIC</strong> (5G baz istasyonu LDPC/Polar çekirdekleri; en yüksek throughput, en pahalı geliştirme), <strong>FPGA</strong> (prototip, uydu yükü, düşük/orta hacim; paralel ACS ve QC-LDPC kaydırıcıları), <strong>DSP/GPP</strong> (esnek ama güç tüketimi yüksek; SDR ve araştırma). QC-LDPC’de <span class="inline-math">$Z\times Z$</span> dairesel kaydırma birim matrisi, varil kaydırıcı ve bellek bankalarıyla çakışmasız erişim sağlar; katmanlı çözümleme yakınsamayı yaklaşık iki kat hızlandırır. Viterbi’de ise K=7 için 64 ACS birimi paralel çalışır, her saat 128 daldan 64’ü hayatta kalır; izleme derinliği ~5K (≈35) sonra yollar birleşir.
</div>

<p><strong>Kaynaklar:</strong> 3GPP TS 38.211 §5.2.1 (Gold dizisi), TS 38.212 §5.1 (CRC), §5.3.2 (LDPC); R. G. Gallager, <em>Principles of Digital Communication</em>; S. Lin &amp; D. J. Costello, Bölüm 7; J. G. Proakis &amp; M. Salehi, <em>Digital Communications</em>, Bölüm 8–10; Xilinx/AMD ve Intel FPGA uygulama notları (Viterbi, LDPC mimarileri).</p>
`;