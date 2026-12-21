export default String.raw`
<h3>Çoklu hız işlemeye neden ihtiyaç duyarız?</h3>
<p>Bir ses kaydını 48 kHz’de tutup 16 kHz’e indirmek, bir SDR alıcısında 2 MS/s’lik akışı 48 kS/s’ye düşürmek veya 44,1 kHz CD sesini 48 kHz’e taşımak günlük çoklu hız işleme problemleridir. Temel iki işlem <strong>desimasyon</strong> (hız düşürme, $M$) ve <strong>interpolasyon</strong> (hız yükseltme, $L$)’dur. Spektrum bakışıyla: bir dizinin $M$ kat desimasyonu spektrumu $2\pi$ içinde $M$ kat genişletir, $L$ kat yukarı örnekleme ise spektrumu sıkıştırıp görüntüler oluşturur.</p>

<div class="fcard">
  <span class="flabel">DESİMASYON & İNTERPOLASYON</span>
  <div class="fmath">$$\text{Desimasyon: } x_d[n]=v[Mn],\quad v[n]=(h*x)[n],\quad \omega_p=\frac{\pi}{M}$$$$\text{İnterpolasyon: } v[n]=\begin{cases}x[n/L],&L\mid n\\0,&L\nmid n\end{cases},\quad y[n]=L\,(h*v)[n],\quad \omega_p=\frac{\pi}{L}$$</div>
  <p>Desimasyonda filtre örnek atmadan önce alias oluşturacak bantları ($>\pi/M$) bastırmalıdır. İnterpolasyonda filtre sıfır eklemeden doğan görüntüleri ($>\pi/L$) siler ve genliği kaybetmemek için kazancı $L$ olmalıdır. Filtreler $M$ veya $L$ kat farklı örnekleme hızında çalışıyormuş gibi tasarlanabilir; polifaz bu maliyeti indirir.</p>
</div>

<h3>Polifaz ayrıştırma ve rasyonel oranlar</h3>
<p>Bir FIR filtrenin katsayıları $L$ faz grubuna ayrılır: $H(z)=\sum_{k=0}^{L-1}z^{-k}E_k(z^L)$ ve $E_k(z)=\sum_m h[k+mL]z^{-m}$. İnterpolasyonda çıkış yalnızca $n=Ln_0$ anlarında sıfırdan farklı girdi aldığından her çıkış örneği için tek bir polifaz dalı hesaplanır; böylece yüksek hızda çarpım $L$ kat azalır. Desimasyonda ise $M$ giriş örneği birleştirilip her fazın çıkışı düşük hızda üretilir; maliyet $M$ kat düşer. Rasyonel oran $L/M$ için önce $L$ kat interpolasyon, sonra $M$ kat desimasyon yapılır ve tek bir filtre kesimi $\pi/\max(L,M)$ ile birleştirilir. Örneğin 44,1 kHz → 48 kHz dönüşümü $L=160$, $M=147$ ile tam rasyoneldir (44,1·160 = 48·147 = 7056 kHz).</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — 48 kHz’den 16 kHz’e desimasyon</h4>
  <ol>
    <li>$M=48000/16000=3$. Yeni Nyquist 8 kHz olduğundan filtre kesimi 8 kHz’e ayarlanır: normalize $\omega_c=\pi/3$ (48 kHz’de 8/48 = 1/6 döngü/örnek).</li>
    <li>Filtre 48 kHz’de çalışır, ardından her 3 örnekten biri tutulur: çıkış 16 kHz.</li>
    <li>Polifaz ile filtre $M=3$ dala ayrılır; her çıkış örneği için dalların toplamı hesaplanır, toplam çarpım yaklaşık $N/3$’e iner.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 8 kHz’den 48 kHz’e interpolasyon</h4>
  <ol>
    <li>$L=6$; araya 5 sıfır konur, ara hız 48 kHz olur. Görüntüler orijinal 8 kHz’in katlarında (8, 16, 24 kHz …) belirir; 4 kHz üstü bastırılmalıdır.</li>
    <li>Filtre 48 kHz’de kesim $\omega_c=\pi/6$ (4 kHz) ve kazancı $L=6$ olacak şekilde tasarlanır.</li>
    <li>Polifazda her çıkış örneği yalnızca ilgili faz dalını kullanır; tek dalın uzunluğu $N/6$ olduğundan örnek başına maliyet düşer.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 44,1 → 48 kHz rasyonel dönüşüm</h4>
  <ol>
    <li>$48000/44100=160/147$; $L=160$, $M=147$. Ara hız $44100\cdot160=7{,}056\ \text{MHz}$.</li>
    <li>Birleşik filtre kesimi $\pi/\max(L,M)=\pi/160$ rad (yeni yüksek hızda 22,05 kHz) seçilir; filtre kazancı $L=160$’tır.</li>
    <li>Doğrudan yüksek hızda çalıştırmak çok pahalıdır; polifaz yapıda yalnızca 160 fazdan gerekeni hesaplanır. Pratik çeviriciler bu işi birkaç aşamalı yarım bant filtre ve CIC ile yapar.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Örnek atınca sadece çözünürlük azalır, alias olmaz” düşüncesi yanlıştır: filtre olmadan desimasyon, Nyquist üstündeki enerjiyi taban banda katlar. İkinci hata, interpolasyonda filtre kazancını $L$ yapmayı unutmaktır; sıfır ekleme ortalama genliği $1/L$’ye indirir. Üçüncü hata, desimasyon filtresinin kesimini yeni hızın $\pi$’si yerine eski hızın $\pi$’siyle karıştırmaktır: kesim eski hızda $\pi/M$’dir. Dördüncüsü, rasyonel dönüşümde yalnızca bir filtre kullanmayıp interpolasyon ve desimasyon filtrelerini ayrı ayrı zincirlemekle gereksiz maliyet yaratmaktır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir yazılım tanımlı radyo alıcısında ön uç 61,44 MS/s ile örnekler; ilk aşamada genellikle bir CIC veya yarım bant filtre zinciriyle 30,72 → 15,36 → 7,68 MS/s’ye inilir, ardından kanal seçici bir DDC gelir. Bu aşamaların kazancını (CIC kazancı $M^N$ veya $(RM)^N$) doğru telafi etmemek, spektrumda beklenmeyen bir DC ofset ve taşma yaratır. Ayrıca ondalık indirme sonrası grup gecikmesi arttığı için zamanlama döngülerinde toplam gecikme hesaba katılmalıdır.
</div>

<p><strong>Kaynaklar:</strong> Crochiere, R. E. &amp; Rabiner, L. R. (1983), <em>Multirate Digital Signal Processing</em>; Hogenauer, E. B. (1981), “An Economical Class of Digital Filters for Decimation and Interpolation”, <em>IEEE Trans. ASSP</em>; Oppenheim &amp; Schafer (2010), Bölüm 4.6 ve 7; Vaidyanathan, P. P. (1993), <em>Multirate Systems and Filter Banks</em>; ITU-R BS.1770 ses ölçüm önerisi (zincir bağlamı).</p>
`;
