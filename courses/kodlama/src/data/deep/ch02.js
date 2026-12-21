export default String.raw`
<h3>GF(2): bütün ikili kodların zemini</h3>
<p>İkili kodlarda alfabe <span class="inline-math">$\{0,1\}$</span> ve aritmetik <strong>GF(2)</strong>’dir: toplama XOR (<span class="inline-math">$1+1=0$</span>), çarpma AND’dir. Bir <strong>doğrusal blok kod</strong> <span class="inline-math">$C(n,k)$</span>, <span class="inline-math">$\mathrm{GF}(2)^n$</span> içinde <span class="inline-math">$k$</span> boyutlu bir alt uzaydır; <span class="inline-math">$2^k$</span> kod kelimesi içerir ve herhangi iki kod kelimesinin XOR’u yine bir kod kelimesidir. Bu kapalılık, kodun bütün dağılımını <span class="inline-math">$k$</span> satırlık bir <strong>üretici matrisi</strong> <span class="inline-math">$G$</span> ile tanımlamamızı sağlar.</p>
<div class="fcard">
  <span class="flabel">KODLAMA VE DENETİM</span>
  <div class="fmath">$$c = m\,G \in \{0,1\}^{1\times n},\qquad G H^{T} = 0,\qquad s = r\,H^{T}$$</div>
  <p><span class="inline-math">$G$</span>: <span class="inline-math">$k\times n$</span>, <span class="inline-math">$H$</span>: <span class="inline-math">$(n-k)\times n$</span> <strong>parite denetim matrisi</strong>. <span class="inline-math">$r=mG+e$</span> alındığında sendrom <span class="inline-math">$s = eH^T$</span> yalnızca hataya bağlıdır. <span class="inline-math">$G=[I_k\mid P]$</span> ise <span class="inline-math">$H=[P^T\mid I_{n-k}]$</span> sistemli biçimdir.</p>
</div>
<p>Bir kod kelimesinin <strong>ağırlığı</strong> içindeki 1’lerin sayısıdır. Doğrusal kodda iki farklı kod kelimesi arasındaki Hamming uzaklığı, XOR’larının ağırlığına eşit olduğundan <strong>minimum mesafe</strong> sıfırdan farklı en küçük ağırlıktır: <span class="inline-math">$d_{\min}=\min_{c\ne 0} w(c)$</span>. Bölüm 02’nin ana teoremi şudur: bir kod <span class="inline-math">$t=\lfloor (d_{\min}-1)/2\rfloor$</span> hataya kadar <em>kesin olarak</em> düzeltir, <span class="inline-math">$d_{\min}-1$</span> hataya kadar hata <em>varlığını</em> sezer.</p>

<h3>Çözümlü Örnek 1 — (5,2) kodu: G, H ve kod kelimeleri</h3>
<div class="worked">
  <h4><span class="inline-math">$G=\begin{bmatrix}1&0&1&1&0\\0&1&1&0&1\end{bmatrix}$</span> sistemli üretici</h4>
  <ol>
    <li><span class="inline-math">$P=\begin{bmatrix}1&1&0\\1&0&1\end{bmatrix}$</span>, dolayısıyla <span class="inline-math">$H=[P^T\mid I_3]=\begin{bmatrix}1&1&1&0&0\\1&0&0&1&0\\0&1&0&0&1\end{bmatrix}$</span>.</li>
    <li>Mesajlar: 00→00000; 01→01101; 10→10110; 11→11011.</li>
    <li>Sıfırdan farklı ağırlıklar: 3, 3, 4 → <span class="inline-math">$d_{\min}=3$</span>, <span class="inline-math">$t=1$</span>.</li>
    <li>Kontrol: <span class="inline-math">$G H^T = 0$</span>; ör. 01101 için satırlar: <span class="inline-math">$c_1\oplus c_2\oplus c_3=0\oplus1\oplus1=0$</span>, <span class="inline-math">$c_1\oplus c_4=0\oplus0=0$</span>, <span class="inline-math">$c_2\oplus c_5=1\oplus1=0$</span> ✓.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — Sendromla tek hata düzeltme</h3>
<div class="worked">
  <h4>Gönderilen 10110, 3. bitte hata: r = 10010</h4>
  <ol>
    <li><span class="inline-math">$s = r H^T$</span>: <span class="inline-math">$s_1=r_1\oplus r_2\oplus r_3=1\oplus0\oplus0=1$</span>, <span class="inline-math">$s_2=r_1\oplus r_4=1\oplus1=0$</span>, <span class="inline-math">$s_3=r_2\oplus r_5=0\oplus0=0$</span>.</li>
    <li>Sendrom <span class="inline-math">$s=100$</span>. <span class="inline-math">$H$</span>’nin sütunları: 1:110, 2:101, 3:100, 4:010, 5:001. 100 → 3. sütun; 3. biti çevir: 10110 ✓.</li>
    <li><span class="inline-math">$d_{\min}=3$</span> olduğundan bütün tek hataların sendromları farklıdır ve ağırlığı 1 olan hata vektörleriyle birebir eşleşir; 5 sütun 5 farklı sıfırdışı sendrom verir.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — Sınırlar ve (7,4) Hamming’in kusursuzluğu</h3>
<div class="worked">
  <h4>Küre paketleme (Hamming) sınırı</h4>
  <ol>
    <li><span class="inline-math">$t$</span> hataya kadar düzeltme için her kod kelimesinin etrafındaki <span class="inline-math">$\sum_{i=0}^{t}\binom{n}{i}$</span> kelimelik küreler ayrık olmalı: <span class="inline-math">$2^k\sum_{i=0}^{t}\binom{n}{i}\le 2^n$</span>.</li>
    <li>(7,4), <span class="inline-math">$t=1$</span>: <span class="inline-math">$2^4(1+7)=16\cdot 8=128=2^7$</span>. Eşitlik sağlanır → <strong>kusursuz kod</strong>: 128 alınan kelimenin tamamı bir kod kelimesinin 0 veya 1 hata uzağındadır.</li>
    <li>Aynı sınırla (8,4) için <span class="inline-math">$t=1$</span>: <span class="inline-math">$16\cdot 9=144\le 256$</span>; (8,4) genişletilmiş Hamming kodu <span class="inline-math">$d_{\min}=4$</span> ile çift hatayı da sezer, <span class="inline-math">$t=1$</span>’dir (kusursuz değildir).</li>
    <li>Singleton sınırı <span class="inline-math">$d_{\min}\le n-k+1$</span>: (7,4) için 4; Hamming’in 3’ü bunun altındadır. Eşitliği sağlayan RS kodları (Bölüm 04) MDS sınıfındadır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “<span class="inline-math">$H$</span>’nin sütunlarını satır sanmak” ve sendromu <span class="inline-math">$H r^T$</span> yerine <span class="inline-math">$rH$</span> ile hesaplamak (satır vektörü <span class="inline-math">$r$</span> için <span class="inline-math">$s = rH^T$</span> satır vektörüdür, sütun vektörü için <span class="inline-math">$s=Hr$</span>). Ayrıca <span class="inline-math">$d_{\min}$</span>’i <span class="inline-math">$G$</span>’nin satır ağırlıklarının en küçüğü sanmak: satırların XOR’ları daha küçük ağırlıklı olabilir. <span class="inline-math">$d_{\min}$</span> ya bütün <span class="inline-math">$2^k-1$</span> sıfırdışı kelime taranarak ya <span class="inline-math">$H$</span>’nin en az bağımlı sütun sayısıyla bulunur. (7,4) Hamming için 3 sütun toplamı sıfır olan en küçük küme olduğundan <span class="inline-math">$d_{\min}=3$</span>’tür.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Sunucu ECC bellekleri (DDR4/DDR5 ECC) her 64 bitlik veri sözcüğüne 8 denetim biti ekler: 72 bitlik <span class="inline-math">(72,64)</span> genişletilmiş Hamming kodu <span class="inline-math">$d_{\min}=4$</span> ile tek biti düzeltir, iki biti sezer (SECDED). DİKKAT: 8 denetim bitinin hepsi Hamming paritesi değildir; 7’si konum için, 1’i genel çiftlik içindir. 5G NR PBCH’de ise bilgi 24 bit, CRC 24C ile 24 bit, ardından 512 bit Polar kod; aynı cebirsel düşünce (denetim + minimum mesafe) farklı ölçekte devam eder (3GPP TS 38.212 §7.3).
</div>

<p><strong>Kaynaklar:</strong> R. W. Hamming, <em>Error Detecting and Error Correcting Codes</em>, Bell Syst. Tech. J. 29 (1950) 147–160; S. Lin &amp; D. J. Costello, <em>Error Control Coding</em>, 2. baskı, Bölüm 3; R. G. Gallager, <em>Principles of Digital Communication</em>; MacWilliams &amp; Sloane, <em>The Theory of Error-Correcting Codes</em>.</p>
`;