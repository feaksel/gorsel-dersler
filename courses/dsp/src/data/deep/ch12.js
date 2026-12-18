export default String.raw`
<h3>Sayıları donanımda temsil etmek</h3>
<p>DSP algoritması kâğıt üzerinde doğru olsa bile sonlu bit genişliğiyle gerçeklendiğinde yuvarlama, taşma ve ölçekleme sorunları ortaya çıkar. <strong>Kayan nokta</strong> (IEEE 754 float32) geniş dinamik aralık ve ~7 anlamlı ondalık basamak sunar; üs alanı sayesinde çok küçük ve çok büyük değerler aynı formatta kalır. Buna karşılık toplama/çarpma birimleri daha karmaşık, güç tüketimi daha yüksektir ve sonuçlar işlem sırasına göre son bitte değişebilir. <strong>Sabit nokta</strong> ise ondalık noktanın sabit bir bit konumunda olduğu tamsayı aritmetiğidir; Q1.15 formatında 1 işaret + 15 kesir biti vardır: aralık $[-1, 1-2^{-15}]$, adım $2^{-15}\approx3{,}05\times10^{-5}$.</p>

<div class="fcard">
  <span class="flabel">KAYAN NOKTA & Q FORMATLARI</span>
  <div class="fmath">$$Q(m,n):\ \text{değer}=I\cdot2^{-n},\quad I\in[-2^{m-1},2^{m-1}-1],\qquad Q1.15:\ \text{LSB}=2^{-15}\approx30{,}5\ \mu$$</div>
  <p>Q1.15’te iki sayının çarpımı Q2.30 olur; sonucu tekrar Q1.15’e getirmek için sağa 15 bit kaydırılır. Toplama taşmaya yol açabilir; bu yüzden akümülatörde koruma bitleri (ör. 32–40 bit) kullanılır. Taşmada sarmalama (wrap-around) işaretin ani ters dönmesine, doyuma alma (saturation) ise en büyük değere kırpmaya yol açar. Çarpma öncesi sinyal seviyesini 1/2–3/4 aralığında tutmak hem taşmayı hem kuantizasyon gürültüsünü dengeler.</p>
</div>

<h3>DSP çekirdekleri: MAC ve bellek mimarisi</h3>
<p>FIR, IIR, FFT ve korelasyon gibi işlemlerin ortak noktası $a\leftarrow a+b\cdot c$ biçimindeki <strong>MAC</strong> (multiply–accumulate) işlemidir. DSP’ler bu işlemi tek çevrimde yapmak üzere tasarlanır: değiştirilmiş Harvard mimarisi komut ve veriyi aynı anda getirir, donanım döngüsü dallanma yükünü kaldırır, dairesel adresleme kayan pencereyi kopyalamadan sunar. Texas Instruments, 8 Nisan 1983’te TMS32010’u tanıttı; 16 bit sabit noktalı bu çip, çevrim başına MAC ve dış bellek arayüzüyle DSP çağını başlattı. Modern FPGA’lerde DSP48 dilimleri 25×18 bit çarpıcı ve 48 bit akümülatör sunar; mobil SoC’lerde ise özel DSP/vector birimleri ses, kamera ve modem işlerini üstlenir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Q1.15’te çarpma ve doğruluk</h4>
  <ol>
    <li>$x=0{,}5$ Q1.15’te $16384$ tamsayısıdır ($0{,}5\times32768$). $h=0{,}2$ için en yakın $0{,}2\times32768=6553{,}6$ → 6554.</li>
    <li>Çarpım $16384\times6554=107\,380\,736$. Q1.15’e dönmek için 15 bit sağa kaydırılır: $\lfloor107380736/32768\rfloor=3276$ (yuvarlanmış 3277).</li>
    <li>Sonuç $3276/32768=0{,}0999756$; gerçek değer $0{,}5\times0{,}2000122=0{,}1000061$. Hata $\sim3\times10^{-5}$ (1 LSB) mertebesinde; 16 bit çarpan sonrası birikimli hata 24–32 bit akümülatörle sınırlanır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Gerçek zamanlı blok gecikmesi bütçesi</h4>
  <ol>
    <li>Ses sistemi $f_s=48\ \text{kHz}$, blok boyu $N=64$. Bir blok $64/48000=1{,}333\ \text{ms}$’de dolar; tampon gecikmesi en az 1 blok (ortalama yarım blok) ekler.</li>
    <li>Blok işleme süresi 0,4 ms, ADC 0,1 ms, DAC 0,15 ms ve çift tamponlama 1 blok ise toplam gecikme $1{,}333+0{,}4+0{,}1+0{,}15\approx1{,}98\ \text{ms}$.</li>
    <li>Canlı sahne izleme için 1–2 ms tipik kabul edilebilir; akustik eko iptalinde 10 ms’nin altı tercih edilir. Blok boyu 256 olsaydı tek başına tampon $5{,}33\ \text{ms}$ olurdu.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Sabit noktalı ölçekleme ve taşma</h4>
  <ol>
    <li>64 katsayılı FIR filtresinde her katsayı $|h[k]|\le0{,}1$ ve giriş $|x[n]|\le1$ olsun; çıkış üst sınırı $\sum|h[k]|=6{,}4$’tir, Q1.15 aralığını aşar.</li>
    <li>Çözüm: katsayıları $\sum|h[k]|=6{,}4$ ile ölçekleyip çıkışı kazanca göre geri çarpmak ya da girişi 1/8’e ölçekleyip akümülatörü Q4.15 (20+ bit) tutmaktır.</li>
    <li>Teorik SQNR 16 bit için 98 dB olsun; girişi 1/8’e düşürmek sinyali 18 dB zayıflatır ve etkin SQNR ~80 dB’ye iner. Bu yüzden taşma payını gereğinden büyük tutmak da doğruluğu yer; optimum ölçekleme sinyal tepe faktörüne göre yapılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Daha fazla bit her zaman daha iyi sestir” kestirmesi eksiktir: kazanç yapısı kötüyse 24 bit çevirici bile 12 bitlik performans verir; ölçümde ENOB’a bakın. İkinci hata, sabit noktalı toplamada taşmayı görmezden gelmektir; sarmalama en sinsi hatadır çünkü sonuç tamamen geçerli bir sayı gibi görünür. Üçüncü hata, float32’yi “sonsuz hassasiyet” sanmaktır: 16 milyondan büyük tamsayılar artık tek tek temsil edilemez ve FFT gibi uzun toplamlarda birikimli yuvarlama hatası belirginleşir. Dördüncüsü, gerçek zamanlı bütçeyi ortalama işlem süresine göre yapıp en kötü durum (WCET) ve önbellek/DMA gecikmelerini atlamaktır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir Cortex-M veya C2000 üzerinde FIR çalıştırırken CMSIS-DSP gibi kütüphanelerin Q15/Q31 vektör fonksiyonlarını kullanmak, elle yazılan döngüye göre 3–5 kat hız kazandırabilir; ancak sayısal taşma davranışları kütüphaneye göre farklıdır (bazıları doyum yapar, bazıları yapmaz). Üretim öncesi testte girişe tam ölçekli sinüs + darbe uygulayıp çıkışta kırpılma ve spektral bozulma (THD) ölçülmelidir. Ayrıca radar ve savunma sistemlerinde radyasyona dayanıklı 1867VC10T gibi TMS320C25 türevleri kullanılır; ticari ve askeri sıcaklık aralıklarında saat ve güç bütçesi yeniden doğrulanır.
</div>

<p><strong>Kaynaklar:</strong> Texas Instruments, TMS320C1x/2x kullanım kılavuzları ve “TMS32010” ürün geçmişi; Xilinx/AMD, <em>7 Series DSP48E1 Slice User Guide</em> (UG479); ARM, <em>CMSIS-DSP</em> dokümantasyonu; Oppenheim &amp; Schafer (2010), Bölüm 6; IEEE 754-2019 (kayan nokta aritmetiği); IEEE Std 1057 (ölçüm).</p>
`;
