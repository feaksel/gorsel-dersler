export default String.raw`
<h3>Tıbbi görüntüleme zinciri: fizikten piksele</h3>
<p>Tıbbi görüntüleme yöntemleri farklı fiziksel büyüklükleri ölçer ve her biri kendi görüntü işleme hattına sahiptir:</p>
<div class="key-grid">
  <div><strong>Röntgen (X-ray)</strong><span>X ışınlarının doku tarafından üstel soğurulması <span class="inline-math">$I=I_0e^{-\int\mu\,ds}$</span>. Kemik ve metal yüksek soğurma nedeniyle parlak görünür.</span></div>
  <div><strong>Bilgisayarlı tomografi (CT)</strong><span>Farklı açılardan projeksiyonlar (sinogram) ölçülür; ters Radon dönüşümü ve filtreli geri izdüşüm ile kesit görüntüsü kurulur.</span></div>
  <div><strong>Manyetik rezonans (MRI)</strong><span>RF darbeleriyle uyarılan protonların sinyali zamanla ölçülür; ham veri k-uzayındadır ve 2B ters Fourier ile görüntüye dönüşür.</span></div>
  <div><strong>Ultrason</strong><span>Piezoelektrik transdüser 2–18 MHz ses dalgası gönderir; doku arayüzlerinden yansımaların gecikme ve genliği B-mod görüntüsünü oluşturur.</span></div>
</div>
<div class="fcard">
  <span class="flabel">CT HOUNSFIELD BİRİMİ</span>
  <div class="fmath">$$\text{HU}=1000\,\frac{\mu-\mu_{\text{su}}}{\mu_{\text{su}}},\qquad \text{su}=0\ \text{HU},\quad \text{hava}\approx-1000\ \text{HU},\quad \text{kemik}\approx+300\text{–}+2000\ \text{HU}$$</div>
  <p>Hounsfield ölçeği, farklı cihazlarda ve farklı tüplerde aynı dokunun benzer sayısal değer almasını sağlar. Pencereleme (ör. beyin penceresi genişlik 80, seviye 40 HU) bu geniş ölçeğin ilgilenilen kısmını 8 bit ekrana sığdırır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Hounsfield değeri hesabı</h4>
  <ol>
    <li>Suyun doğrusal soğurma katsayısı <span class="inline-math">$\mu_{\text{su}}=0{,}200\ \text{cm}^{-1}$</span> alınsın.</li>
    <li>Yağ dokusu <span class="inline-math">$\mu=0{,}184$</span>: <span class="inline-math">$\text{HU}=1000(0{,}184-0{,}200)/0{,}200=-80$</span>.</li>
    <li>Kortikal kemik <span class="inline-math">$\mu=0{,}400$</span>: <span class="inline-math">$\text{HU}=1000(0{,}400-0{,}200)/0{,}200=+1000$</span>.</li>
    <li>Hava <span class="inline-math">$\mu\approx0$</span>: <span class="inline-math">$\text{HU}=1000(0-0{,}200)/0{,}200=-1000$</span>. Beyin penceresinde (seviye 40, genişlik 80) yalnızca <span class="inline-math">$0$</span> ile <span class="inline-math">$80$</span> HU arası görünür; kemik ve hava doyuma gider.</li>
  </ol>
</div>

<p><strong>MRI’de k-uzayı ve Fourier.</strong> MRI sinyali <span class="inline-math">$k_x,k_y$</span> koordinatlarında örneklenir; örnekleme adımı <span class="inline-math">$\Delta k=1/\text{FOV}$</span> görüntü alanını (FOV), toplam kapsama <span class="inline-math">$k_{\max}$</span> ise uzamsal çözünürlüğü belirler. Görüntü, k-uzayının 2B ters Fourier dönüşümüyle elde edilir. Bu yüzden MRI görüntülerinde paralel görüntüleme ve sıkıştırılmış algılama (compressed sensing) gibi eksik k-uzayı örnekleme yöntemleri doğrudan görüntü işleme literatüründen gelir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — MRI k-uzayı çözünürlüğü</h4>
  <ol>
    <li>Görüntü alanı <span class="inline-math">$\text{FOV}=24$</span> cm, matris <span class="inline-math">$256\times256$</span> olsun.</li>
    <li>Piksel boyutu <span class="inline-math">$\Delta x=\text{FOV}/N=24/256=0{,}09375$</span> cm <span class="inline-math">$=0{,}94$</span> mm.</li>
    <li>k-uzayı örnekleme aralığı <span class="inline-math">$\Delta k=1/\text{FOV}=1/24\approx0{,}0417\ \text{cm}^{-1}$</span>; kapsama <span class="inline-math">$k_{\max}=N\Delta k/2\approx5{,}33\ \text{cm}^{-1}$</span>.</li>
    <li>Tarama süresi k-uzayı satır sayısıyla doğru orantılıdır; 256 satır yerine 128 satır (yarım Fourier) alınırsa süre yarıya iner, çözünürlük ise 1,88 mm’ye düşer veya paralel görüntüleme ile telafi edilir.</li>
  </ol>
</div>

<h3>Yer gözlemi: optik ve radar birlikte</h3>
<p>Landsat programı 1972’den bu yana orta çözünürlüklü optik kayıtları ücretsiz sunar; Sentinel-2 10–60 m aralığında 13 bantla 5 günlük tekrar süresi sağlar. Sentinel-1 ise C-bandı SAR ile bulut bağımsız görüntü ve InSAR ile yüzey hareketi ölçümü verir. Optik ve radar verisinin birleştirilmesi (fusion) hem yansıma hem yapı bilgisini kullanarak sınıflandırmayı iyileştirir.</p>
<div class="fcard">
  <span class="flabel">DEĞİŞİM TESPİTİ</span>
  <div class="fmath">$$d[m,n]=\left\|z_2[m,n]-z_1[m,n]\right\|,\qquad \text{karar}=\mathbb{1}\!\left[d[m,n]&gt;T\right]$$</div>
  <p>İki tarihli görüntüde önce geometrik ve radyometrik normalizasyon yapılır; bulut maskesi uygulanır; fark haritası eşiklenir veya iki tarihli özelliklerden ikili sınıflandırıcı eğitilir. Sel, tarım hasadı, kentsel büyüme ve orman kaybı tipik uygulamalardır.</p>
</div>

<h3>Endüstriyel görüntü ve kalite kontrol</h3>
<p>Üretim hattında satır tarayıcı kamera, hareketli şeridi sabit bir satır hızıyla tarar; satır hızı nesne hızıyla eşleşmezse görüntü enine ya da boyuna gerilir. Bu yüzden enkoder senkronizasyonu kritik bir tasarım parametresidir. Tespit edilen kusurlar morfolojik temizleme sonrası alan, uzunluk ve en-boy oranı gibi ölçütlerle sınıflandırılır.</p>
<div class="worked">
  <h4>Çözümlü örnek 3 — Satır tarayıcı çözünürlüğü ve alt piksel kenar</h4>
  <ol>
    <li>4096 pikselli satır kamerası 80 mm genişliğindeki şeridi tarasın: piksel boyutu <span class="inline-math">$80/4096=0{,}0195$</span> mm <span class="inline-math">$=19{,}5\ \mu$</span>m.</li>
    <li>Hat hızı 1,2 m/s ve satır frekansı 60 kHz ise hareket yönünde piksel boyutu <span class="inline-math">$1200/60000=0{,}020$</span> mm <span class="inline-math">$=20\ \mu$</span>m; iki yön neredeyse kare pikseldir (19,5 × 20 µm).</li>
    <li>0,1 piksel alt piksel interpolasyonla kenar konumu 2 µm duyarlılıkla bulunabilir; ancak lens distorsiyonu ve ısıl genleşme kalibre edilmezse sistematik hata kalır.</li>
    <li>Saniyede <span class="inline-math">$60\,000\times4096\approx2{,}46\times10^8$</span> piksel akar; 8 bit gri için bu <span class="inline-math">$\approx246$</span> MB/s veri hızı demektir. Bu yüzden kamera hattı ve işleme FPGA/GPU üzerinde akış tabanlı kurulur.</li>
  </ol>
</div>

<h3>Dersin sentezi: doğru aracı seçme rehberi</h3>
<table>
  <tr><th>Sorun</th><th>İlk başvurulacak araç</th><th>Gelişmiş seçenek</th><th>Bölüm</th></tr>
  <tr><td>Kontrast düşük / aydınlatma düzensiz</td><td>Kontrast germe, gama, histogram eşitleme</td><td>CLAHE, homomorfik filtre</td><td>02, 04</td></tr>
  <tr><td>Gürültü (Gauss)</td><td>Gauss / ortalama filtre</td><td>Wiener, NL-means, öğrenilmiş giderme</td><td>03, 05, 11</td></tr>
  <tr><td>Tuz–biber gürültüsü</td><td>Medyan filtre</td><td>Morfolojik gürültü temizleme</td><td>03, 06</td></tr>
  <tr><td>Periyodik parazit</td><td>Frekans alanında çentik filtre</td><td>Uyarlanabilir çentik, zaman serisi analizi</td><td>04</td></tr>
  <tr><td>Bulanıklık</td><td>Ters filtre (gürültüsüzse)</td><td>Wiener, Richardson–Lucy, öğrenilmiş dekonvolüsyon</td><td>05, 11</td></tr>
  <tr><td>Nesne sayımı / şekil</td><td>Eşikleme + morfoloji + bağlı bileşenler</td><td>İşaretçi watershed, U-Net / SAM</td><td>06, 08, 11</td></tr>
  <tr><td>Kenar / çizgi / köşe</td><td>Sobel, Canny, Harris, Hough</td><td>Öğrenilmiş kenar dedektörleri, segmenter</td><td>07, 11</td></tr>
  <tr><td>SAR görüntüsü</td><td>Odaklama + çoklu bakış + Lee/Gamma</td><td>InSAR, polarimetrik SAR, derin öğrenme</td><td>10, 11</td></tr>
</table>

<div class="worked">
  <h4>Çözümlü örnek 4 — Uçtan uca bir boru hattı tasarımı</h4>
  <ol>
    <li><strong>Problem:</strong> Fabrikada alüminyum levha yüzeyindeki çizikleri bulmak; görüntü 8 bit gri, aydınlatma tek taraflı.</li>
    <li><strong>Ön işleme:</strong> Tek taraflı aydınlatmayı dengelemek için homomorfik filtre veya büyük ölçekli ortalama çıkarma; hafif Gauss gürültü bastırma.</li>
    <li><strong>Özellik:</strong> Çizikler ince koyu çizgiler → top-hat (kapama − görüntü) morfolojik dönüşümü veya yönlü Sobel/Canny; ardından Hough ile doğrusal çizikler.</li>
    <li><strong>Karar:</strong> Uzunluk &gt; 2 mm ve genişlik &gt; 30 µm olan bileşenler kusur sayılır; morfolojik açma ile küçük lekeler elenir.</li>
    <li><strong>Doğrulama:</strong> Etiketli 500 görüntüde precision/recall, sınır Dice skoru ve yanlış alarm oranı ölçülür; üretim hattında her vardiya için kalibrasyon kontrol edilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: tek bir ölçüt veya tek bir görüntüyle genelleme yapmak.</strong> Farklı ışık, farklı kamera ve farklı hasta/coğrafyadan gelen görüntülerde parametrelerin sabit kalmayacağını unutmamak gerekir. Ayrıca HU, NDVI, PSNR gibi büyüklüklerin birimlerini ve normalizasyonlarını karıştırmak (ör. 0–255 ile 0–1 ölçeği, 8 bit ile 16 bit) sessizce yanlış sonuçlar üretir. Her işlem adımının giriş/çıkış veri tipini ve ölçeğini açıkça belgeleyin.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Klinik veya güvenlik kritik bir görüntüleme ürünü geliştiriyorsanız düzenleyici standartlar (tıbbi cihazlar için AB MDR 2017/745, yazılım için IEC 62304, yapay zekâ tıbbi cihaz rehberleri) ve izlenebilirlik şarttır: veri sürümü, model ağırlıkları, eşik değerleri, test sonuçları ve bilinen sınırlamalar kayıt altına alınır. Sorumlu mühendislik, modelin ne zaman yanılabileceğini bilmek ve kararı insan denetimine açık tutmaktır. Bu dersin 6 laboratuvarı, tüm bu kavramları gerçek pikseller üzerinde sınayabileceğiniz güvenli bir alandır.
</div>
`;
