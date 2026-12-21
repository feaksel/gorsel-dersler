export default String.raw`
<h3>Görüntü: iki boyutlu bir ışık fonksiyonu</h3>
<p>Matematiksel olarak bir gri seviye görüntü, <span class="inline-math">$f(x,y)$</span> biçiminde sürekli bir parlaklık fonksiyonudur. Burada <span class="inline-math">$x$</span> yatay, <span class="inline-math">$y$</span> düşey koordinattır ve fonksiyonun değeri ışık şiddetini, yani birim alana düşen foton enerjisini temsil eder. Sayısal bir görüntü ise bu fonksiyonun ayrık bir yaklaşımıdır:</p>
<div class="fcard">
  <span class="flabel">AYRIK GÖRÜNTÜ MODELİ</span>
  <div class="fmath">$$I[m,n] = Q\!\left(f(m\Delta x,\; n\Delta y)\right),\quad m=0,\dots,M-1,\; n=0,\dots,N-1$$</div>
  <p><span class="inline-math">$\Delta x,\Delta y$</span> örnekleme aralıkları, <span class="inline-math">$Q$</span> ise kuantizasyon basamaklarına yuvarlama işlemidir. <span class="inline-math">$M\times N$</span> çarpımı görüntünün piksel sayısını verir.</p>
</div>
<p>Örnekleme uzayı, kuantizasyon ise genliği ayrıklaştırır. İki işlem de bilgi kaybeder: örnekleme çok seyrekse ince ayrıntılar kaybolur (aliasing), kuantizasyon basamakları kaba ise yumuşak geçişlerde bantlaşma oluşur. Görüntü işleme mühendisliğinin ilk kararı bu iki parametreyi uygulamanın ihtiyacına göre seçmektir.</p>

<h3>Temel büyüklükler ve bellek hesabı</h3>
<div class="fcard">
  <span class="flabel">HAM VERİ HACMİ</span>
  <div class="fmath">$$\text{Bayt} = M \cdot N \cdot C \cdot \frac{B}{8}$$</div>
  <p><span class="inline-math">$C$</span> kanal sayısı (gri için 1, RGB için 3), <span class="inline-math">$B$</span> kanal başına bit derinliğidir. Depolama hesabında <span class="inline-math">$2^{10}$</span> tabanlı KiB/MiB ile onluk MB ayrımını karıştırmamak gerekir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 12 megapiksellik fotoğrafın ham boyutu</h4>
  <ol>
    <li>Çözünürlük: <span class="inline-math">$4000 \times 3000 = 12\,000\,000$</span> piksel.</li>
    <li>RGB, kanal başına 8 bit (24 bit/piksel): piksel başına <span class="inline-math">$24/8 = 3$</span> bayt.</li>
    <li>Toplam: <span class="inline-math">$12\times10^6 \times 3 = 36\times10^6$</span> bayt <span class="inline-math">$\approx 36$</span> MB (onluk) veya <span class="inline-math">$34{,}3$</span> MiB.</li>
    <li>Aynı sensör 12 bit Bayer ham veri üretirse kanal başına 1 değer vardır: <span class="inline-math">$12\times10^6 \times 12/8 = 18$</span> MB. RGB’ye dönüştürme (demosaicing) veri hacmini iki katına çıkarır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Bit derinliği ve gri seviye çözünürlüğü</h4>
  <ol>
    <li>8 bit görüntüde seviye sayısı <span class="inline-math">$2^8 = 256$</span>, değerler 0–255 arasındadır.</li>
    <li>12 bit (tıbbi CT, ham kamera) için <span class="inline-math">$2^{12} = 4096$</span> seviye, 0–4095 aralığı elde edilir.</li>
    <li>Adım büyüklüğü tam ölçek için <span class="inline-math">$1/(2^B-1)$</span>’dir: 8 bitte <span class="inline-math">$1/255 \approx 0{,}39\%$</span>, 12 bitte <span class="inline-math">$1/4095 \approx 0{,}024\%$</span>.</li>
    <li>16 bit işaretli tamsayı kullanan CT’de Hounsfield değerleri <span class="inline-math">$-1024$</span> ile <span class="inline-math">$+3071$</span> arasını rahatça temsil eder.</li>
  </ol>
</div>

<h3>Göz, ışık ve sensör: iki farklı gama</h3>
<p>Retinadaki çubuk ve koni hücreleri ışığı elektriksel sinyale çevirir. Gözün parlaklık algısı yaklaşık logaritmiktir; bu nedenle bir sahnenin en parlak ve en karanlık bölgesi arasındaki fiziksel oran (dinamik aralık) çok büyük olsa da algılanan kontrast daha sıkışık hissedilir. Kamera sensöründe her fotosit ışığı yüke çevirir; tek hücre renk ayırt etmediğinden sensör yüzeyine kırmızı–yeşil–mavi filtreler içeren Bayer mozaiği yerleştirilir:</p>
<div class="fcard">
  <span class="flabel">BAYER MOZAİĞİ (RGGB)</span>
  <div class="fmath">$$\begin{bmatrix} R & G \\ G & B \end{bmatrix}\quad\text{2×2 temel hücre},\qquad \text{yeşil örnek yoğunluğu } 2\times$$</div>
  <p>Yeşil kanal insan gözünün en duyarlı olduğu bölgeye karşılık geldiği için örnek sayısı iki katına çıkarılır. Eksik renkler komşu piksellerden interpolasyonla (demosaicing) tahmin edilir.</p>
</div>
<p>Dinamik aralık, en yüksek doygun sinyalin gürültü tabanına oranıdır. İdeal bir <span class="inline-math">$B$</span> bitlik sensör kuramsal olarak <span class="inline-math">$\text{DR} \approx 20\log_{10}(2^B) \approx 6{,}02B$</span> dB sunar; gerçek sensörlerde okuma gürültüsü ve dolum kapasitesi bu sınırı daraltır. HDR görüntüleme, aynı sahneden farklı pozlarda birden çok kare alıp bunları doğrusal ışıkta birleştirerek bu sınırı aşar.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — Piksel koordinatı ve örnekleme sayısı</h4>
  <ol>
    <li>Bir görüntü <span class="inline-math">$640\times480$</span> piksel olsun; satır ve sütunlar 0’dan başlarsa son pikselin koordinatı <span class="inline-math">$[479,639]$</span>’dur.</li>
    <li>Merkeze en yakın piksel: <span class="inline-math">$m=\lfloor 479/2\rfloor=239$</span>, <span class="inline-math">$n=\lfloor 639/2\rfloor=319$</span>.</li>
    <li>Bir RGB görüntüsünde toplam örnek sayısı: <span class="inline-math">$640\times480\times3 = 921\,600$</span> örnek; 8 bitlikse <span class="inline-math">$921\,600$</span> bayt <span class="inline-math">$\approx 900$</span> KiB.</li>
    <li>Sıkıştırma oranı 10:1 olan JPEG dosyası yaklaşık 90 KB’ye iner; ama bu kayıpsız değildir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: bit ve baytı karıştırmak, kanal sayısını unutmak.</strong> “12 MP fotoğraf 12 MB’tır” cümlesi yanlıştır; RGB 8 bitte ham boyut 36 MB’tır. Ayrıca ağ hızları Mbit/s (megabit/saniye), dosya boyutları MB (megabayt) cinsindendir; 1 bayt = 8 bit çarpanı unutulduğunda hesaplar sekiz katına kadar sapar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir görüntüleme zincirinde ilk soru şudur: “Veri kaç bit ve hangi renk uzayında geliyor?” Tıbbi cihazlar çoğunlukla 12–16 bit gri veri üretir; bunu ekranda 8 bite indirirken pencereleme (window/level) yaparsınız. Ham veriyi kaybedip 8 bit PNG’ye dönüştürmek, sonraki tüm analizlerin dinamik aralığını kalıcı olarak kısıtlar. Arşivlemede daima ham veya kayıpsız sıkıştırılmış (TIFF, DICOM, 16 bit PNG) biçimi tercih edin.
</div>

<h3>Görüntü işlemenin kısa kronolojisi</h3>
<table>
  <tr><th>Yıl</th><th>Kilometre taşı</th><th>Neden önemli?</th></tr>
  <tr><td>1826/27</td><td>Niépce, <em>Le Gras’taki Pencereden Görünüm</em></td><td>Karanlık kutuda saatler süren pozlamayla ilk kalıcı fotoğraf.</td></tr>
  <tr><td>1957</td><td>Russell Kirsch, SEAC tarayıcısında 176×176 dijital görüntü</td><td>Piksel ızgarasının ilk somut örneği (oğlu Walden’ın portresi).</td></tr>
  <tr><td>1965</td><td>Mariner 4, Mars’ın ilk yakın çekimi</td><td>Uzaydan sayısal görüntü iletimi ve radyometrik düzeltme.</td></tr>
  <tr><td>1972</td><td>Landsat 1 (ERTS-1)</td><td>Çok spektral yer gözleminin sürekli arşivi başladı.</td></tr>
  <tr><td>1973–77</td><td>Lauterbur, Mansfield ve ilk insan MRI</td><td>K-space’i Fourier ile örnekleyen tıbbi görüntüleme.</td></tr>
  <tr><td>1978</td><td>Seasat SAR</td><td>Sentetik açıklıklı radarın sivil uydu uygulaması.</td></tr>
  <tr><td>2012</td><td>AlexNet</td><td>Derin evrişimli ağların görüntü tanımada çığır açması.</td></tr>
</table>
<p>Bu kronoloji, dersin iki ana eksenini özetler: <strong>fiziksel ölçüm</strong> (ışığı yakalamak, örneklemek, kuantize etmek) ve <strong>matematiksel çıkarım</strong> (piksel dizisinden anlam, ölçüm ve karar üretmek). Sonraki bölümlerde önce sayı dizisinin kendi özelliklerini, ardından bu diziyi dönüştüren araçları ve nihayet radar görüntülerinden derin öğrenmeye uzanan uygulamaları göreceğiz.</p>
`;
