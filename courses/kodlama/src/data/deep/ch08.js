export default String.raw`
<h3>Kutuplaşma: kanalı iyileştirmek değil, ayırmak</h3>
<p>Erdal Arıkan (1958, Ankara; 1987’den beri Bilkent Üniversitesi’nde; MIT’te Robert G. Gallager danışmanlığında doktora) 2009’da IEEE Transactions on Information Theory’de yayımladığı <em>“Channel Polarization: A Method for Constructing Capacity-Achieving Codes for Symmetric Binary-Input Memoryless Channels”</em> (cilt 55, sayı 7, s. 3051–3073) makalesiyle kodlama tarihine yeni bir aile ekledi. Fikir, kanalın kopyalarını birleştirip yeniden ayırmaktır: <span class="inline-math">$N$</span> bağımsız kullanım, <span class="inline-math">$N$</span> “sanal kanala” dönüşür; bunların bir kısmı kusursuz kanala (<span class="inline-math">$I\to1$</span>), bir kısmı tamamen kullanışsız kanala (<span class="inline-math">$I\to0$</span>) yaklaşır. Bilgi yalnızca iyi kanallara konur, kötülere sabit (dondurulmuş) değer yazılır.</p>
<div class="fcard">
  <span class="flabel">POLAR DÖNÜŞÜM VE BEC KUTUPLAŞMASI</span>
  <div class="fmath">$$G_N = G_2^{\otimes n},\quad G_2=\begin{bmatrix}1&0\\1&1\end{bmatrix},\qquad x = u\,G_N$$
  $$Z(W^-) = 2Z - Z^2,\qquad Z(W^+) = Z^2,\qquad Z(W)=\sqrt{1-I(W)^2}\ \text{(genel ikili)}$$</div>
  <p>Kodlama <span class="inline-math">$(N/2)\log_2 N$</span> XOR ile <span class="inline-math">$O(N\log N)$</span>’dir (<span class="inline-math">$N=2^n$</span>). BEC’te <span class="inline-math">$Z$</span> tam olarak silinme olasılığıdır; <span class="inline-math">$Z\to0$</span> güvenilir, <span class="inline-math">$Z\to1$</span> kullanışsız kanal demektir.</p>
</div>

<h3>Çözümlü Örnek 1 — BEC(0,5) için N=8 kutuplaşması</h3>
<div class="worked">
  <h4><span class="inline-math">$\varepsilon=0{,}5$</span>, <span class="inline-math">$N=8$</span>, <span class="inline-math">$K=4$</span></h4>
  <ol>
    <li>N=1: 0,5. N=2: <span class="inline-math">$2(0{,}5)-0{,}25=0{,}75$</span> ve <span class="inline-math">$0{,}25$</span>.</li>
    <li>N=4: 0,75 → 0,9375 ve 0,5625; 0,25 → 0,4375 ve 0,0625.</li>
    <li>N=8: sırasıyla her eleman (2Z−Z², Z²) üretir: 0,99609; 0,87891; 0,80859; 0,31641; 0,68359; 0,19141; 0,12109; 0,00391.</li>
    <li>En güvenilir 4 kanal (en küçük Z): 8 (0,00391), 7 (0,12109), 6 (0,19141), 4 (0,31641). Bilgi kümesi <strong>{4, 6, 7, 8}</strong>; dondurulmuş küme {1, 2, 3, 5}.</li>
    <li>Tasarım oranı <span class="inline-math">$K/N=1/2$</span>, kanal kapasitesi <span class="inline-math">$1-\varepsilon=1/2$</span>: iyi kanalların kapasitesi bu oranı karşılamaya yetiyor (<span class="inline-math">$Z$</span> toplamı 0,633; birlik sınırı gevşek, gerçek SC hatası daha düşük).</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — N=8 dönüşümü: u’dan x’e</h3>
<div class="worked">
  <h4>Bilgi kümesi {4,6,7,8}, bilgi bitleri <span class="inline-math">$m=(1,0,1,0)$</span></h4>
  <ol>
    <li>Yerleştirme: <span class="inline-math">$u=(0,0,0,1,0,0,1,0)$</span> (4→1, 6→0, 7→1, 8→0; dondurulmuşlar 0).</li>
    <li>Kelebek aşama 1 (uzunluk 1 çiftleri): <span class="inline-math">$(0,0,0,1,0,0,1,0)\to(0,0,1,1,0,0,1,0)$</span>.</li>
    <li>Aşama 2 (uzunluk 2): <span class="inline-math">$[0,0,1,1]\to[1,1,1,1]$</span>, <span class="inline-math">$[0,0,1,0]\to[1,0,1,0]$</span>; dizi <span class="inline-math">$(1,1,1,1,1,0,1,0)$</span>.</li>
    <li>Aşama 3 (uzunluk 4): <span class="inline-math">$x_j = a_j\oplus b_j$</span>, <span class="inline-math">$x_{j+4}=b_j$</span>: <span class="inline-math">$x=(0,1,0,1,1,0,1,0)$</span>.</li>
    <li>Doğrulama: <span class="inline-math">$x_1=\bigoplus u=0$</span>; <span class="inline-math">$x_8=u_8=0$</span>; <span class="inline-math">$x_4=u_4\oplus u_8=1$</span>; <span class="inline-math">$x_5=u_5\oplus u_6\oplus u_7\oplus u_8=1$</span> ✓.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — SC, SCL ve CA-SCL</h3>
<div class="worked">
  <h4>Liste neden kısa blokta kazandırır?</h4>
  <ol>
    <li><strong>SC:</strong> bitleri 1’den N’e sırayla çözer; her karar bir sonrakinin girdisidir. Tek bir erken hata bütün kuyruğu bozabilir. Karmaşıklık <span class="inline-math">$O(N\log N)$</span>.</li>
    <li><strong>SCL (Tal–Vardy, 2011):</strong> her bilgi bitinde her aday 0 ve 1 ile dallanır, yol metriği <span class="inline-math">$\mathrm{PM}\leftarrow \mathrm{PM}+\ln(1+e^{-(1-2b)L})$</span> (min-sum yaklaşımıyla) güncellenir ve en iyi <span class="inline-math">$L$</span> yol tutulur. Karmaşıklık <span class="inline-math">$O(LN\log N)$</span>.</li>
    <li><strong>CRC yardımı:</strong> blok sonunda <span class="inline-math">$L$</span> adayın CRC’sini geçen en iyi yol seçilir. 5G NR PDCCH’de <span class="inline-math">$L=8$</span> ve CRC24C kullanılır; CRC, listeyi “doğru adayı seçme” işaretiyle besler.</li>
    <li>Laboratuvar deneyi: BSC’de <span class="inline-math">$N=16$</span>, <span class="inline-math">$p=0{,}05$</span>, K=8 için SC 25 hatalı blok verirken CA-SCL 8 hatalı blokta kalır — küçük blokta liste + CRC belirgin kazanç sağlar.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Polar kodlar güvenilirliği <span class="inline-math">$u$</span>’nun sırasına göre belirler” sanmak: güvenilirlik kanal indeksine (kod biti konumuna) göredir; hangi <span class="inline-math">$u_i$</span>’nin iyi kanala gittiği dönüşümün yapısından çıkar. İkincisi, 5G NR’deki Polar kodun SC ile çözüldüğünü düşünmek: standartta kontrol kanalları için CRC yardımlı liste çözümleme (CA-SCL) ve önceden tanımlı güvenilirlik sırası Q (uzunluk 1024) vardır; ayrıca UCI’da küçük bloklar (<span class="inline-math">$A\le 11$</span>) Polar değil Reed–Muller/simpleks kodlarıyla taşınır. Üçüncüsü, <span class="inline-math">$N$</span>’i herhangi bir sayı sanmak: <span class="inline-math">$N=2^n$</span> olmalıdır; 5G NR’de <span class="inline-math">$N\le 1024$</span>’e kadar 2’nin kuvvetleri kullanılır (PBCH’de N=512).
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> 5G NR kontrol zinciri (3GPP TS 38.212): <strong>PBCH</strong> 24 bit yük + CRC24C → 48 bit bilgi; Polar <span class="inline-math">$N=512$</span>, oran uydurma <span class="inline-math">$E=864$</span> (tekrarla). <strong>PDCCH</strong>: DCI + CRC24C (RNTI ile karıştırılmış), <span class="inline-math">$L=8$</span> CA-SCL. <strong>UCI</strong>: <span class="inline-math">$A\ge12$</span> için Polar (12–19 bit CRC6, <span class="inline-math">$A\ge20$</span> CRC11); <span class="inline-math">$18\le K\le25$</span> olduğunda <span class="inline-math">$n_{PC}=3$</span> parite-denetim biti eklenir; <span class="inline-math">$A\le11$</span> küçük blok kodları. Arıkan bu çalışmayla 2010 IEEE Bilgi Teorisi Derneği Makale Ödülü, 2018 IEEE Richard W. Hamming Madalyası ve 2019 Claude E. Shannon Ödülü’nü aldı.
</div>

<p><strong>Kaynaklar:</strong> E. Arıkan, <em>Channel Polarization: A Method for Constructing Capacity-Achieving Codes for Symmetric Binary-Input Memoryless Channels</em>, IEEE Trans. IT 55(7) (2009) 3051–3073; E. Arıkan, <em>Channel Combining and Splitting for Cutoff Rate Improvement</em>, IEEE Trans. IT 52 (2006); I. Tal &amp; A. Vardy, <em>List Decoding of Polar Codes</em>, IEEE Trans. IT 61(5) (2015) 2213–2226 (ISIT 2011); E. Arıkan, <em>From Sequential Decoding to Channel Polarization and Back Again</em>, arXiv:1908.09594 (2019); 3GPP TS 38.212 §5.3, §7.3.</p>
`;