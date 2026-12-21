export default String.raw`
<h3>Neden sonlu cisim? Neden GF(2⁸)?</h3>
<p>İkili Hamming kodu bit düzeyinde çalışır; oysa gerçek hatalar çoğu zaman <strong>patlama</strong> (burst) hâlinde gelir: bir çizik, bir sönümlenme ya da bir gürültü patlaması art arda gelen bitleri bozar. Reed–Solomon kodları, <span class="inline-math">$m$</span> biti tek bir <strong>sembol</strong> sayıp <span class="inline-math">$\mathrm{GF}(2^m)$</span> üzerinde çalışır; böylece tek sembol hatası <span class="inline-math">$m$</span> bitlik bir patlamayı temsil eder. Uygulamada en yaygın seçim <span class="inline-math">$m=8$</span>, yani bayt semboldür: <span class="inline-math">$\mathrm{GF}(256)$</span>.</p>
<p><span class="inline-math">$\mathrm{GF}(256)$</span>, <span class="inline-math">$\mathrm{GF}(2)$</span> üzerinde 8. dereceden bir ilkel polinomla kurulur. Yaygın seçim <span class="inline-math">$p(x)=x^8+x^4+x^3+x^2+1$</span>’tir (<span class="inline-math">$\mathtt{0x11D}$</span>). Toplama ve çıkarma XOR’dur; çarpma polinom çarpımının <span class="inline-math">$p(x)$</span> modunda indirgenmesidir. <span class="inline-math">$\alpha=2$</span> ilkel elemandır: <span class="inline-math">$\alpha^0,\dots,\alpha^{254}$</span> sıfırdan farklı 255 elemanı gezer, <span class="inline-math">$\alpha^{255}=1$</span>.</p>
<div class="fcard">
  <span class="flabel">GF(256) LOG/ANTILOG ARİTMETİĞİ (0x11D)</span>
  <div class="fmath">$$a\cdot b = \alpha^{(\log_\alpha a + \log_\alpha b)\bmod 255},\qquad a\oplus b = a\ \text{XOR}\ b,\qquad a^{-1}=\alpha^{255-\log_\alpha a}$$</div>
  <p>Örnek: <span class="inline-math">$\log_\alpha(\mathtt{0x57})=189$</span>, <span class="inline-math">$\log_\alpha(\mathtt{0x83})=247$</span>; <span class="inline-math">$189+247=436\equiv 181 \pmod{255}$</span>; <span class="inline-math">$\alpha^{181}=\mathtt{0x31}$</span>. Aynı sayılarla <span class="inline-math">$\mathtt{0x57}\oplus\mathtt{0x83}=\mathtt{0xD4}$</span>, <span class="inline-math">$\mathtt{0x57}^{-1}=\alpha^{255-189}=\alpha^{66}=\mathtt{0x61}$</span>.</p>
</div>

<h3>RS kodlama: değerlendirme polinomu ve üretici</h3>
<p>Bir RS<span class="inline-math">$(n,k)$</span> kodu <span class="inline-math">$n\le 2^m-1$</span> için <span class="inline-math">$n-k=2t$</span> parite sembolü ekler. Sistemli kodlamada mesaj polinomu <span class="inline-math">$g(x)=\prod_{i=0}^{2t-1}(x-\alpha^{fcr+i})$</span> ile bölünür; kalan paritenin negatifi eklenir. Kodun minimum mesafesi <span class="inline-math">$d_{\min}=n-k+1=2t+1$</span>’dir ve Singleton sınırını eşitlikle sağlar (MDS kod). Bu yüzden <span class="inline-math">$t$</span> hata <em>veya</em> <span class="inline-math">$2t$</span> silinme onarılabilir; karışık durumda <span class="inline-math">$2e+s\le 2t$</span> koşulu geçerlidir.</p>
<p>RS(255,223): <span class="inline-math">$2t=32$</span>, <span class="inline-math">$d_{\min}=33$</span>, <span class="inline-math">$t=16$</span> sembol; <span class="inline-math">$R=223/255\approx0{,}875$</span>. Voyager’ın dış kodu serpiştirilmiş RS(255,223)’tür (CCSDS); CD’de CIRC’in iki katmanı kısaltılmış RS(32,28) ve RS(28,24)’tür; QR kodları da <span class="inline-math">$\mathrm{GF}(256)$</span> üzerinde RS kullanır.</p>

<h3>Çözümlü Örnek 1 — GF(256) çarpma ve ters</h3>
<div class="worked">
  <h4><span class="inline-math">$\mathtt{0x57}\cdot\mathtt{0x83}$</span>, toplama ve ters</h4>
  <ol>
    <li><span class="inline-math">$\log(0x57)=189$</span>, <span class="inline-math">$\log(0x83)=247$</span>; toplam <span class="inline-math">$436\bmod 255=181$</span>.</li>
    <li>Antilog tablosundan <span class="inline-math">$\alpha^{181}=\mathtt{0x31}$</span>. Yani <span class="inline-math">$0x57\cdot0x83=0x31$</span>.</li>
    <li>Toplama ayrı bir kuraldır: <span class="inline-math">$0x57\oplus0x83 = 0xD4$</span> (bit XOR).</li>
    <li>Ters: <span class="inline-math">$0x57^{-1}=\alpha^{255-189}=\alpha^{66}=\mathtt{0x61}$</span>; kontrol: <span class="inline-math">$0x57\cdot0x61=1$</span>.</li>
    <li>Bölme: <span class="inline-math">$a/b=a\cdot b^{-1}$</span>; ör. <span class="inline-math">$0x57/0x83 = 0x57\cdot0x83^{-1}$</span>, loglar üzerinden <span class="inline-math">$189-247\equiv197\pmod{255}$</span>.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — RS parametreleri ve kısaltma</h3>
<div class="worked">
  <h4>RS(255,223)’ten CD’nin RS(32,28)’ine</h4>
  <ol>
    <li>RS(255,223): <span class="inline-math">$n-k=32$</span>, <span class="inline-math">$t=16$</span>, <span class="inline-math">$d_{\min}=33$</span>; 16 bayta kadar herhangi bir hata desenini (ör. 128 ardışık bitin bir kısmı) düzeltir, 32 bayt silinmeyi onarır.</li>
    <li><strong>Kısaltma:</strong> ilk <span class="inline-math">$s=255-32=223$</span> mesaj sembolünü sıfır kabul edip göndermemek kodu (32,28)’e indirir; parite ve düzeltme gücü değişmez.</li>
    <li>CD’de CIRC iki katman kullanır: C1 = RS(32,28) ve C2 = RS(28,24), her ikisinde de <span class="inline-math">$2t=4$</span>, <span class="inline-math">$t=2$</span>, <span class="inline-math">$d_{\min}=5$</span>. Araya giren çapraz serpiştirici patlamaları iki katmana dağıtır.</li>
    <li>DVD’de RS-PC: satırlarda (208,192), sütunlarda (182,172) → her kodda <span class="inline-math">$t=8$</span>, <span class="inline-math">$d_{\min}=17$</span>; çarpım kodun toplam gücü çok daha yüksektir.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — Sendrom, Berlekamp–Massey, Chien, Forney</h3>
<div class="worked">
  <h4>RS(7,3), <span class="inline-math">$2t=4$</span>, fcr=0; kod kelimesi 12 34 56 37 E6 78 D9</h4>
  <ol>
    <li><strong>Sendrom:</strong> <span class="inline-math">$S_j=r(\alpha^j)=\sum_i r_i(\alpha^j)^i$</span>, <span class="inline-math">$j=0,\dots,3$</span>. Geçerli kod kelimesinde dördü de 0’dır; bir hata olsaydı <span class="inline-math">$S_j = Y_1 X_1^{\,j}$</span> olurdu (<span class="inline-math">$X_1$</span> hata konumu, <span class="inline-math">$Y_1$</span> hata büyüklüğü).</li>
    <li><strong>Berlekamp–Massey:</strong> sendrom dizisini üreten en kısa LFSR’nin bağlantı polinomu <span class="inline-math">$\Lambda(x)$</span>’ı yinelemeli olarak bulur; kökleri hata konumlarının tersleridir.</li>
    <li><strong>Chien araması:</strong> <span class="inline-math">$\Lambda(\alpha^{-i})$</span> ifadesini <span class="inline-math">$i=0,\dots,n-1$</span> için tarar; sıfır çıkan <span class="inline-math">$i$</span> hatalı sembolün konumudur.</li>
    <li><strong>Forney:</strong> <span class="inline-math">$\Omega(x)=S(x)\Lambda(x)\bmod x^{2t}$</span> hata değerlendiricisiyle <span class="inline-math">$Y_k=\frac{X_k\,\Omega(X_k^{-1})}{\Lambda'(X_k^{-1})}$</span> (fcr=0) hesaplanır; hatalı konumdaki sembole XOR’lanır.</li>
    <li><strong>Silinme (erasure):</strong> konumlar bilindiğinden <span class="inline-math">$\Lambda(x)=\prod(1-X_k x)$</span> doğrudan yazılır; sorun doğrusal denklem sistemine iner (Vandermonde), Forney ile <span class="inline-math">$2t$</span>’ye kadar onarım yapılır. RS(255,223)’te <span class="inline-math">$2t=32$</span> olduğundan 32 sembol silinmeye kadar tam onarım mümkündür.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> RS’de “t=16 hata düzeltir” ifadesini bit hatası sanmak: bu <em>sembol</em> hatasıdır ve sembol 8 bitlik bayttır; 16 bayta kadar herhangi bir hata deseni düzeltilir, ama 17 bayt tek bit bile bozulsa garanti yoktur. İkinci sık hata, farklı uygulamalarda fcr (ilk kök üssü) ve ilkel polinomun değiştiğini unutmaktır: CCSDS/QR genelde fcr=0 ile 0x11D kullanırken bazı standartlar fcr=1 ve başka polinom kullanır; log/antilog tabloları buna göre kurulmalıdır. Üçüncüsü: <span class="inline-math">$2e+s\le 2t$</span> koşulunu aşan karışık hata/silinme desenlerinde çözücünün “düzeltme” adına yanlış koda atlamasıdır (miscorrection).
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Voyager 2’nin Uranüs (1986) ve Neptün (1989) karşılaşmalarında hatasız görüntü alınabilmesi için dış kod serpiştirilmiş RS(255,223) devreye alındı; aynı dönemde içte K=7 evrişimli kod çalışıyordu (Bölüm 05). QAM/OFDM tabanlı 5G NR’de ise veri kanallarında RS yerine LDPC, kontrol kanallarında Polar tercih edilir; ancak RS fikri hâlâ QR kodlarda, uydu yayını DVB-S2’de (BCH dış kod) ve optik depolamada yaşar.
</div>

<p><strong>Kaynaklar:</strong> I. S. Reed &amp; G. Solomon, <em>Polynomial Codes over Certain Finite Fields</em>, J. SIAM 8 (1960) 300–304; E. R. Berlekamp, <em>Algebraic Coding Theory</em>; J. L. Massey, <em>Shift-Register Synthesis and BCH Decoding</em>, IEEE Trans. IT 15 (1969); R. T. Chien, Bell Syst. Tech. J. 43 (1964); D. Forney, <em>On Decoding BCH Codes</em>, IEEE Trans. IT 11 (1965); CCSDS 131.0-B; ECMA-130 (CD-ROM); ECMA-267 (DVD).</p>
`;