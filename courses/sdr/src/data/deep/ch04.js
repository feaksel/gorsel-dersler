export default String.raw`
<h3>FFT: böl ve yönet</h3>
<p>Ayrık Fourier dönüşümü (DFT), $N$ örnekli bir diziyi $N$ frekans katsayısına dönüştürür:</p>
<div class="callout">
  $X[k] = \sum_{n=0}^{N-1} x[n]\,e^{-j2\pi kn/N}, \qquad k = 0,1,\dots,N-1$
</div>
<p>Doğrudan hesaplama $N^2$ karmaşık çarpma-topla işlemi gerektirir. Radix-2 Cooley–Tukey FFT’si diziyi tekrar tekrar çift/tek indekslere ayırıp kelebek işlemleriyle birleştirir; toplam işlem $\frac{N}{2}\log_2 N$ kelebektir. $N=1024$ için DFT $1.048.576$ işlem, FFT ise $5120$ kelebek (yaklaşık 205 kat daha az) demektir. Her kutu aralığı $\Delta f = f_s/N$’dir.</p>
<p>FFT çıktısı $N$ kutudur; $N$ çift ise $k=0$ DC, $k=N/2$ Nyquist kutusudur. Karma bir sinyalde $[-f_s/2, f_s/2]$ düzenine geçmek için $X[k]$ dizisinin ikinci yarısını başa almak yeterlidir (fftshift).</p>

<div class="worked">
  <h4>Çözümlü örnek 1: 2,4 MS/s’de FFT çözünürlüğü</h4>
  <ol>
    <li>$N=256$: $\Delta f = 2.400.000 / 256 = 9375$ Hz = 9,375 kHz.</li>
    <li>$N=1024$: $\Delta f = 2343{,}75$ Hz $\approx 2{,}34$ kHz.</li>
    <li>$N=4096$: $\Delta f = 585{,}94$ Hz.</li>
    <li>Bir ton 100,0 kHz’de ise $N=256$’da kutu indeksi $100/9{,}375 = 10{,}67$’dir; yani tam kutuya düşmez. Pencere olmadan bu, sızıntı ve tepe kaybı demektir.</li>
  </ol>
</div>

<h3>Pencereler, sızıntı ve çit etkisi</h3>
<p>FFT sonlu bir zaman penceresi üzerinde alınır. Sinyal pencere kenarında sıfıra inmek zorunda değildir; ani kesilme, spektrumda sinc biçimli yan loblar (sızıntı) yaratır. Pencere fonksiyonu örnekleri kenarlara doğru yumuşakça sıfıra indirir. Bedeli ana lobun genişlemesi, kazancı ise yan lobların bastırılmasıdır.</p>
<div class="key-grid">
  <div><strong>Dikdörtgen</strong><span>Ana lob 2 kutu, yan lob −13,3 dB, ENBW 1,0. En keskin çözünürlük, en yüksek sızıntı.</span></div>
  <div><strong>Hann</strong><span>Ana lob 4 kutu, yan lob −31,5 dB, ENBW 1,5. Genel amaçlı spektrum izleme.</span></div>
  <div><strong>Blackman-Harris</strong><span>Ana lob 8 kutu, yan lob −92 dB, ENBW 2,0. Zayıf tonları güçlü komşunun yanında görmek için.</span></div>
  <div><strong>Çit etkisi kaybı</strong><span>Ton iki kutu arasında (0,5 kutu ofset) kaldığında tepe okuması düşer: dikdörtgende −3,92 dB, Hann’da −1,42 dB.</span></div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: RBW, ENBW ve gürültü tabanı</h4>
  <ol>
    <li>2,4 MS/s ve $N=2048$ Hann penceresi için kutu genişliği $\Delta f = 1171{,}9$ Hz, etkin gürültü bandı $\text{ENBW} = 1{,}5 \times 1171{,}9 = 1757{,}8$ Hz.</li>
    <li>Oda sıcaklığında ısıl gürültü yoğunluğu $-174$ dBm/Hz’dir. Gürültü figürü 7 dB olan bir alıcıda bu banttaki gürültü tabanı: $-174 + 10\log_{10}(1757{,}8) + 7 = -174 + 32{,}45 + 7 = -134{,}55$ dBm.</li>
    <li>Aynı ayarla RBW’yi 10 kat genişletirsek (kutu sayısı 10 kat azalırsa) taban $+10$ dB yükselir: $-124{,}55$ dBm.</li>
    <li>Not: Tepe dedektörü kullanıldığında ekranda görünen gürültü tırtığının tepesi ortalama tabanın birkaç dB üzerinde olabilir; ortalama iz (RMS/average) bu farkı kapatır.</li>
  </ol>
</div>

<h3>Ortalama, desibel ve waterfall</h3>
<p>Tek bir FFT karesinin gürültüsü üstel (Rayleigh genlikli) dağılım gösterir; kutu güçleri geniş bir aralıkta dalgalanır. <strong>Güç ortalaması</strong> lineer güçte yapılmalıdır: $\bar P[k] = \frac{1}{K}\sum_{i=1}^K |X_i[k]|^2$. dB değerlerinin aritmetik ortalaması yanlış (aşağı yanlı) sonuç verir. Üstel ortalama, $y[n]=\alpha x[n]+(1-\alpha)y[n-1]$ yinelemesiyle son kareleri ağırlıklı birleştirir ve donanımda kolay uygulanır. $K$ kareyle ortalama alındığında gürültü gücünün standart sapması yaklaşık $1/\sqrt K$ azalır; ortalama taban seviyesi değişmez, ancak tırtık küçülür.</p>
<p>Waterfall, her FFT karesinin gücünü bir renk satırı olarak dikey eksende biriktirir. Yatay eksen frekans, dikey eksen zaman, renk güçtür. Saniyenin onda biri süren paketler, atlamalı yayınlar veya yavaşça sürüklenen taşıyıcılar yalnızca waterfall’da ayırt edilir. Waterfall renk ölçeği (min/max dB) doğru ayarlanmazsa ya gürültü hep aynı renk görünür ya da güçlü sinyaller doygunlaşır.</p>
<p><strong>Enerji tespiti:</strong> gürültü tabanının üzerine bir eşik konur. Karma AWGN’de kutu gücü üstel dağıldığından, ortalama gücü $\mu$ olan gürültüde eşik $T$ için yanlış alarm olasılığı $P_{fa} = e^{-T/\mu}$’dür. $T/\mu = 9{,}5$ dB (≈ 8,91 lineer) için $P_{fa}\approx 1{,}35\times10^{-4}$ (kutu başına). Pek çok kutu tarandığından birim zamandaki sahte alarm sayısı kutu sayısı ve FFT hızıyla çarpılır; bu yüzden pratik sistemlerde eşik 10–15 dB üstünde tutulur ya da CFAR kullanılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: ortalama sonrası dalgalanma</h4>
  <ol>
    <li>Tek karede bir gürültü kutusunun gücü üstel dağılır; göreli standart sapma $\sigma_P/\mu = 1$’dir (yani dB cinsinden geniş tırtık).</li>
    <li>$K=16$ bağımsız kare ortalaması alınırsa göreli standart sapma $1/\sqrt{16}=0{,}25$’e iner.</li>
    <li>dB cinsinden yaklaşık dalgalanma $10\log_{10}(1\pm0{,}25)$ → üst/alt kenarlar ≈ +1,0 / −1,25 dB; tek karede bu aralık çok daha geniştir.</li>
    <li>Bedeli: ortalama belleği ve gecikme ($K$ kare süresi); kısa süreli darbe sinyalleri uzun ortalamada zayıflar. Bu yüzden izleme modunda kısa tutulur (4–16 kare).</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Ortalamayı dB değerleri üzerinde almak (ör. $(-80)+(-84)$ dB’lerin ortalaması) veya waterfall ölçeğini otomatik bırakıp zayıf sinyalleri görünmez kılmak. Ayrıca FFT boyunu yalnızca çözünürlük için büyütüp zaman çözünürlüğünü ve işlem yükünü unutmak: 4096 noktalı FFT, 2,4 MS/s’de 1,7 ms pencere demektir; 1 ms’lik darbe bu pencerede kaybolur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir sinyali ararken önce geniş bant (2,4 MS/s, N=1024, ortalama 4) ile waterfall’ı tarayın; şüpheli bir iz gördüğünüzde merkez frekansı oraya kaydırıp bant genişliğini daraltın ve RBW’yi küçültün. Zayıf bir taşıyıcıyı güçlü komşunun yanında arıyorsanız Blackman-Harris + ortalama 16 seçin, ancak çözünürlük kaybını not edin.
</div>
`;
