export default String.raw`
<h3>Örnekleme: kopyalar ve Nyquist koşulu</h3>
<p>İdeal örnekleme, sürekli bir sinyali zaman içinde darbe dizisiyle çarpmaktır. Frekans alanında bu işlem, sinyalin spektrumunu her $f_s$ katında tekrarlamak anlamına gelir. Bant sınırlı bir sinyalin en yüksek frekansı $f_m$ ise kopyaların çakışmaması için $f_s &gt; 2f_m$ gerekir. Karma örneklemede spektrum tek kopyadır ve koşul $f_s &gt; B$ olur.</p>
<p>Eğer koşul ihlal edilirse yüksek frekanslar düşük frekanslı bir hayalete katlanır. $f_m$ frekanslı bir ton $f_s$ ile örneklendiğinde görünen frekans</p>
<div class="callout">
  $f_{\text{alias}} = \left| f_m - \operatorname{round}\!\left(\dfrac{f_m}{f_s}\right) f_s \right|$
</div>
<p>olur. Analog ön filtrenin (anti-aliasing) görevi, örnekleme yapılmadan önce bu katlanacak bileşenleri bastırmaktır.</p>

<h3>Bant geçiren örnekleme: bilinçli katlama</h3>
<p>Sinyal dar bir bantta ve yüksek frekanstaysa $f_s$’yi $2f_H$’dan küçük seçip bandı bir Nyquist bölgesinden tabana katlayabiliriz. Bölge genişliği $f_s/2$’dir. $[f_L, f_H]$ bandının w. bölgeye ($[w f_s/2, (w+1) f_s/2]$) sığması için bir $n$ tamsayısıyla</p>
<div class="callout">
  $\dfrac{2 f_H}{n} &lt; f_s &lt; \dfrac{2 f_L}{n-1}$
</div>
<p>koşulu sağlanmalıdır (burada $n = w+1$). Örneğin $f_c = 70$ MHz, $f_L = 69{,}9$, $f_H = 70{,}1$ MHz için $n=6$ seçilirse $23{,}37 &lt; f_s &lt; 27{,}96$ MHz aralığı geçerlidir (bandın oturduğu bölge tek ise). Tabana düşen kopyanın frekansı yine $|f_c - k f_s|$ ile bulunur.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: 70 MHz bandını 25 MS/s ile örneklemek</h4>
  <ol>
    <li>$f_L = 69{,}9$ MHz, $f_H = 70{,}1$ MHz, $f_s = 25$ MHz. Bölge indeksi: $\lfloor 2f_L/f_s \rfloor = \lfloor 139{,}8/25 \rfloor = 5$, $\lfloor 2f_H/f_s \rfloor = \lfloor 140{,}2/25 \rfloor = 5$; aynı bölge → bant çakışmıyor.</li>
    <li>Katlanan frekans: $f_c / f_s = 70/25 = 2{,}8 \Rightarrow k = 3$; $|70 - 3 \times 25| = 5$ MHz. Bant $5 \pm 0{,}1$ MHz’e iner.</li>
    <li>Bölge numarası 6 (çift) olduğundan spektrum ters dönmez; tek bölgelerde spektrum aynalanır. Bu, dijital tarafa bilinmesi gereken bir ayrıntıdır.</li>
    <li>Kontrol: bant genişliği 200 kHz, $f_s/2 = 12{,}5$ MHz’nin çok altında; başka bir kopya da bu bölgeye düşmez.</li>
  </ol>
</div>

<h3>Dijital aşağı çevirme (DDC) zinciri</h3>
<p>DDC üç adımdan oluşur: (1) NCO ile karma çarpma, (2) alçak geçiren filtre, (3) desimasyon. NCO’nun faz akümülatörü her örnekte $\Delta\varphi = (f_0/f_s)2^W$ ekler; $W$ bitlik akümülatörde taşma 2π’ye karşılık gelir. Çarpma sonrası istenen kanal 0 Hz’e iner, komşular uzaklaşır. Filtre, yeni örnekleme hızının yarısını aşan her şeyi bastırmalıdır; aksi halde desimasyon bu bileşenleri tabana katlar.</p>
<p><strong>CIC filtresi</strong> ardışık $N$ integratör, $R$ desimasyon ve $N$ comb (differans) aşamasından oluşur; çarpma içermediği için yüksek hızlarda çok verimlidir. Frekans yanıtı $\left|\frac{\sin(\pi f R)}{\sin(\pi f)}\right|^N$ biçimindedir (gecikme $M=1$ için). $R$ büyüdükçe geçiş bandının kenarında sinc kaynaklı genlik düşüşü (droop) artar; bunu sonraki FIR eşitleyici düzeltir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: 2,4 MS/s’den 240 kS/s’ye DDC bütçesi</h4>
  <ol>
    <li>Yayın FM’i için 200 kHz bant gerekir. Güvenlik payıyla çıkış hızı 240 kS/s seçilir (Nyquist güvenliği 120 kHz, bant 200 kHz olduğundan 240 kHz span yeterlidir: karma örneklemede span = $f_s = 240$ kHz).</li>
    <li>Toplam desimasyon $M = 2.400.000 / 240.000 = 10$. İki kademe: önce ÷2 (1,2 MS/s), sonra ÷5 (240 kS/s).</li>
    <li>İkinci kademede yeni Nyquist sınırı 120 kHz’dir; kanal 100 kHz’e kadar uzanıyorsa filtre geçiş bandı ~100 kHz, durdurma bandı 120 kHz’den hemen sonra başlamalıdır.</li>
    <li>FFT çözünürlüğü: 240 kS/s ve 1024 nokta için $\Delta f = 234{,}4$ Hz; 256 nokta için 937,5 Hz.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: CIC düşüşü hesabı</h4>
  <ol>
    <li>$R=4$, $N=3$ CIC filtresinin 100 kHz’deki kazancını hesaplayalım. Giriş örnek hızı 2,4 MS/s ise normalize frekans $f = 100/2400 = 1/24 \approx 0{,}04167$.</li>
    <li>Tek kademe: $\left|\frac{\sin(\pi R f)}{R\sin(\pi f)}\right| = \left|\frac{\sin(\pi/6)}{4\sin(\pi/24)}\right| = \frac{0{,}5}{4\times 0{,}13053} = 0{,}9576$.</li>
    <li>$N=3$ için $(0{,}9576)^3 = 0{,}878$. Desibel: $20\log_{10}(0{,}878) = -1{,}13$ dB.</li>
    <li>Yani 100 kHz’de istenen sinyal 1,13 dB zayıflar. FIR eşitleyici geçiş bandında bu düşüşü tersine çevirir; ölçüm doğruluğu isteniyorsa bu düzeltme ihmal edilmemelidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Desimasyondan önce filtreyi unutmak ya da kesim frekansını yanlış hesaplamak. Yeni Nyquist sınırı $f_s/(2M)$’dir; filtre bu sınırın altına inmelidir. Ayrıca CIC’in geçiş bandı düşüşünü düzeltmemek ölçüm tabanlı uygulamalarda (spektrum seviyesi, SNR) sistematik hataya yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> RTL-SDR ile 2,4 MS/s’de kayıt alıp SDR# veya GNU Radio’da WBFM demodüle ederken 240 kS/s civarı bir kanal hızı seçin. 200 kHz’lik bir FM istasyonunu 120 kS/s’ye indirmek kanalın kenarlarını (stereo/RDS) keser; 240 kS/s hem stereo hem RDS için rahat bir bütçedir.
</div>
`;
