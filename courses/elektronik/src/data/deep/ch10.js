export default String.raw`
<h3>Gürültünün fiziği: termal, shot ve 1/f</h3>
<p>Elektronik gürültü, istenmeyen ve genellikle rastgele olan sinyal dalgalanmalarıdır. Her dirençte sıcaklık nedeniyle oluşan <strong>termal (Johnson–Nyquist) gürültü</strong> kaçınılmazdır; tayf yoğunluğu frekanstan bağımsızdır. PN eklemlerinden akım aktıkça <strong>shot gürültüsü</strong> doğar. Düşük frekanslarda ise yarı iletken yüzey tuzaklarından kaynaklanan <strong>1/f (flicker) gürültüsü</strong> baskındır ve spektral yoğunluk frekansla ters orantılıdır. Toplam gürültü, tüm kaynakların spektral yoğunluklarının bant genişliği üzerinden integrali ve kareköküyle bulunur.</p>

<div class="fcard">
  <span class="flabel">TERMAL GÜRÜLTÜ</span>
  <div class="fmath">$$v_n=\sqrt{4kTRB}\ \text{(V rms)},\qquad e_n=\sqrt{4kTR}\ \text{(V/}\sqrt{\text{Hz}}\text{)},\qquad i_n=\sqrt{\frac{4kTB}{R}}$$</div>
  <p><span class="inline-math">$k=1{,}380649\times10^{-23}\ \text{J/K}$</span> Boltzmann sabitidir. Oda sıcaklığında <span class="inline-math">$4kT\approx1{,}6568\times10^{-20}\ \text{J}$</span>’dur. On kiloohm direnç için yoğunluk <span class="inline-math">$12{,}87\ \text{nV}/\sqrt{\text{Hz}}$</span>, yüz ohm için <span class="inline-math">$1{,}287\ \text{nV}/\sqrt{\text{Hz}}$</span>’dir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Direnç gürültüsü</h4>
  <ol>
    <li><span class="inline-math">$R=1\ \text{k}\Omega$</span>, <span class="inline-math">$T=300\ \text{K}$</span>: yoğunluk <span class="inline-math">$\sqrt{4\cdot1{,}380649\times10^{-23}\cdot300\cdot1000}=4{,}070\ \text{nV}/\sqrt{\text{Hz}}$</span>.</li>
    <li><span class="inline-math">$B=20\ \text{kHz}$</span> bantta toplam gürültü: <span class="inline-math">$4{,}070\ \text{nV}\cdot\sqrt{20000}=0{,}576\ \mu\text{V rms}$</span>.</li>
    <li>Bant genişliği dört katına çıkarılırsa (80 kHz) gürültü yalnızca iki katına, yani <span class="inline-math">$1{,}151\ \mu\text{V}$</span>’a çıkar.</li>
    <li><span class="inline-math">$R=10\ \text{k}\Omega$</span> için yoğunluk <span class="inline-math">$\sqrt{10}$</span> katına, <span class="inline-math">$12{,}87\ \text{nV}/\sqrt{\text{Hz}}$</span>’a yükselir.</li>
  </ol>
</div>

<h3>SNR, gürültü bütçesi ve ortalama</h3>
<p>Gürültünün sinyale oranı <span class="inline-math">$SNR=20\log_{10}(V_s/V_n)$</span> ile desibel cinsinden ifade edilir. Bir ölçüm zincirinde her kat gürültü ekler ve önceki katın gürültüsünü kazancıyla çarpar; bu yüzden ilk katın düşük gürültülü seçilmesi kritiktir. Rastgele gürültüyü azaltmanın etkili yolu birden çok ölçümü ortalamaktır: bağımsız <span class="inline-math">$N$</span> ölçümün ortalaması gürültüyü <span class="inline-math">$\sqrt N$</span> katına böler, SNR’ı <span class="inline-math">$10\log_{10}N$</span> desibel artırır. Bu yöntem yalnızca rastgele gürültü için geçerlidir; 50 Hz şebeke girişimi gibi periyodik bozulmalar ortalamayla kaybolmaz.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — SNR ve ortalama</h4>
  <ol>
    <li><span class="inline-math">$1\ \text{V rms}$</span> sinyal ve <span class="inline-math">$0{,}576\ \mu\text{V rms}$</span> gürültü: oran <span class="inline-math">$1{,}736\times10^6$</span>.</li>
    <li><span class="inline-math">$SNR=20\log_{10}(1{,}736\times10^6)=124{,}8\ \text{dB}$</span>.</li>
    <li>On altı ölçüm ortalaması: gürültü <span class="inline-math">$4$</span> kat azalır, SNR kazancı <span class="inline-math">$10\log_{10}16=12{,}0\ \text{dB}$</span> olur.</li>
    <li>Yüz ölçüm ortalaması <span class="inline-math">$20\ \text{dB}$</span> kazandırır; ancak ölçüm süresi on altı ölçümün altı katına çıkar.</li>
  </ol>
</div>

<h3>Bozulma: harmonikler ve THD</h3>
<p>Doğrusal olmayan bir eleman sinüse kendi harmoniklerini ekler. Toplam harmonik bozulma <span class="inline-math">$THD=\sqrt{V_2^2+V_3^2+\cdots}/V_1$</span> ile tanımlanır. Gerçek ölçümlerde gürültü de işin içine girer ve <span class="inline-math">$THD+N$</span> ölçülür. Bir analog-dijital çeviricinin etkin bit sayısı <span class="inline-math">$ENOB=(SINAD-1{,}76)/6{,}02$</span> ile bulunur; burada <span class="inline-math">$SINAD=-20\log_{10}(THD+N)$</span>’dir. Kırpılan bir sinüs özellikle tek dereceli harmonikleri güçlü biçimde üretir; bu yüzden yükselteç çıkışında kırpılma olup olmadığını anlamak için spektrum analizi yapılır.</p>

<div class="fcard">
  <span class="flabel">THD, SINAD VE ENOB</span>
  <div class="fmath">$$THD=\frac{\sqrt{\sum_{n\ge2}V_n^2}}{V_1},\qquad SINAD=-20\log_{10}\sqrt{THD^2+N^2},\qquad ENOB=\frac{SINAD-1{,}76}{6{,}02}$$</div>
  <p>İdeal <span class="inline-math">$N$</span> bitlik bir çeviricinin SINAD değeri <span class="inline-math">$6{,}02N+1{,}76\ \text{dB}$</span>’dir. Gerçek çeviricilerde bu değerin altına düşülür ve ENOB, katalogdaki bit sayısından küçük çıkar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — THD ve ENOB</h4>
  <ol>
    <li>Temel <span class="inline-math">$V_1=1\ \text{V}$</span>, ikinci harmonik <span class="inline-math">$30\ \text{mV}$</span> (%3), üçüncü <span class="inline-math">$10\ \text{mV}$</span> (%1).</li>
    <li><span class="inline-math">$THD=\sqrt{0{,}03^2+0{,}01^2}=0{,}0316=\%3{,}16$</span>.</li>
    <li><span class="inline-math">$THD+N=0{,}1\%$</span> ise SINAD <span class="inline-math">$-20\log_{10}(0{,}001)=60\ \text{dB}$</span>’dir.</li>
    <li><span class="inline-math">$ENOB=(60-1{,}76)/6{,}02=9{,}67\ \text{bit}$</span>; bu, katalogda 12 bit yazan bir çeviricinin bile 9,7 bitlik performans verdiği anlamına gelebilir.</li>
  </ol>
</div>

<h3>CMRR, PSRR ve toprak döngüsü</h3>
<p>Diferansiyel yükselteçler ortak mod sinyallerini bastırmak için tasarlanır. <span class="inline-math">$CMRR=20\log_{10}(A_d/A_{cm})$</span> ne kadar büyükse ortak mod reddi o kadar iyidir. Benzer biçimde <span class="inline-math">$PSRR$</span> besleme dalgalanmasının çıkışa sızmasını ölçer. Gerçek dünyanın en yaygın gürültü sorunu toprak döngüsüdür: iki cihaz farklı noktalardan topraklandığında dönüş akımı toprak yolunun direnci üzerinde gerilim düşürür ve bu gerilim hassas sinyale seri biner. Yıldız topraklama, diferansiyel ölçüm, izolasyon ve tek nokta referansı bu döngüyü kırar.</p>

<div class="worked">
  <h4>Çözümlü örnek 4 — Toprak döngüsü humu</h4>
  <ol>
    <li>Bir amperlik 50 Hz dönüş akımı, 0,1 Ω’luk ortak toprak yolundan geçiyor.</li>
    <li>Oluşan gerilim: <span class="inline-math">$V=I\cdot R=1\cdot0{,}1=100\ \text{mV}$</span>.</li>
    <li>Bu gerilim 10 mV’luk sensör sinyaline seri binerse sinyalin on katı bir hum oluşur; <span class="inline-math">$20\log_{10}(0{,}1/0{,}01)=20\ \text{dB}$</span> girişim demektir.</li>
    <li>Toprak yolunu 1 mΩ’a indirmek (kalın bakır, yıldız nokta) humu 1 mV’a düşürür; diferansiyel alıcı ile ortak mod tamamen elenir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Gürültüyü yalnızca “kötü kablo” sanmak; oysa direncin kendi termal gürültüsü fiziksel bir alt sınırdır ve doğru direnç seçilmeden sıfırlanamaz. Ortalama alarak 50 Hz girişimini yok etmeye çalışmak da boşunadır; periyodik girişim ortalamada azalmaz. Ölçüm bant genişliğini gereğinden geniş tutmak, gereksiz gürültüyü içeri almak demektir. Ayrıca osiloskop probunun toprak kablosu uzun bir döngü oluşturarak ölçülen sinyale sahte 50 Hz ve yüksek frekanslı zil ekleyebilir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Düşük seviyeli bir sensör ölçümünde önce bant genişliğini daraltın (anti-aliasing filtresi), sonra kabloyu bükümlü çift yapın ve ekranı tek uçtan topraklayın. Toprak döngüsü şüphesi varsa sinyal girişini kısa devre edip gürültüyü ölçmek, kaynağın devreye mi yoksa ortama mı ait olduğunu gösterir. Ortalama sayısını artırmadan önce bağlantı ve topraklamayı düzeltmek çoğu zaman on kat daha etkilidir. ESD ve EMI için ferrit boncuk, TVS diyot ve uygun ekranlama pratikte birlikte kullanılır.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Sedra &amp; Smith, <em>Microelectronic Circuits</em> (8. baskı) Bölüm 10–11; Analog Devices <em>Op Amp Applications Handbook</em> (gürültü bölümü) ve MT-047/MT-048 notları; TI SLOA082; IEEE Std 1057/1241 dijitalleştirme ve gürültü ölçümü; IEC 61000-6-3 EMC emisyon standardı; Ott, <em>Electromagnetic Compatibility Engineering</em>.</p>
`;
