export default String.raw`
<h3>Radyoyu yazılımla yapmak ne demek?</h3>
<p>Geleneksel bir alıcıda anten sinyali önce analog bir süperheterodin zincirinden geçer: bant geçiren filtre, düşük gürültülü yükselteç, karıştırıcı, kristal ara frekans filtresi ve demodülatör. Bu zincirin her halkası belirli bir frekans bandı ve belirli bir modülasyon için tasarlanmıştır. <strong>Yazılım tanımlı radyo (SDR)</strong> ise sinyali antene mümkün olduğunca yakın bir noktada sayısallaştırır; örnekleme sonrasındaki filtreleme, frekans kaydırma, demodülasyon ve çözümleme işlemlerinin tamamı işlemcide çalışan kodla yapılır.</p>
<p>Bu tanım iki uç arasında bir yelpazeyi kapsar: ADC’yi doğrudan antene bağlayan ideal bir “tam yazılım radyosu” ile analog ön ucu ve dijitalleştirmeyi kart üzerinde yapan, ancak sonrasındaki işlemeyi bilgisayara bırakan pratik SDR kartları. RTL-SDR, HackRF One, USRP B210 ve ADALM-PLUTO gibi kartların hepsi bu ikinci gruba girer.</p>

<div class="callout">
  <strong>Neden yazılım?</strong> Aynı IQ örnek akışından hareketle bir yazılım güncellemesiyle FM yayını, ADS-B, NOAA APT, AIS ya da amatör SSB dinleyebilirsiniz. Donanım sabit kalır; merkez frekans, bant genişliği, filtre ve demodülatör parametreleri değişken olur. Ayrıca ham IQ kaydedilip aynı algoritma defalarca sınanabilir.
</div>

<h3>Zincirin tamamı: antenden bitlere</h3>
<p>Bu derste kuracağımız zinciri tek bir cümlede özetleyebiliriz: <em>anten → RF ön uç → ADC → dijital aşağı çevirme (DDC) → kanal filtresi ve desimasyon → senkronizasyon ve demodülasyon → çözümleme</em>. Her aşamanın kendine özgü bir matematiği, bir bütçesi ve bir takası vardır:</p>
<div class="key-grid">
  <div><strong>00–01 · Fizik ve donanım</strong><span>Anten, bant filtresi, LNA, karıştırıcı, ADC, veri yolu hızı.</span></div>
  <div><strong>02–04 · IQ ve spektrum</strong><span>Karma sinyaller, negatif frekans, örnekleme, DDC, FFT, waterfall.</span></div>
  <div><strong>05–08 · Demodülasyon ve kodlama</strong><span>AM/FM/SSB, PSK/QAM/OFDM, AGC, CFO, Costas, FEC, CRC.</span></div>
  <div><strong>09–12 · Sistem ve gerçek dünya</strong><span>GNU Radio, performans, ADS-B, NOAA APT, yön bulma, loopback testi, gelecek.</span></div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 8 bit karma akışın veri hızı</h4>
  <ol>
    <li>Bir karma (I/Q) örnek, I ve Q için ayrı ayrı 8 bit içerir: $2 \times 8 = 16\ \text{bit} = 2\ \text{bayt}$.</li>
    <li>RTL-SDR benzeri bir kart 2,4 MS/s’de örnekliyorsa ham veri hızı: $2{,}4\times10^6 \times 16 = 38{,}4\ \text{Mbit/s}$.</li>
    <li>Bayt cinsinden: $38{,}4/8 = 4{,}8\ \text{MB/s}$. USB 2.0’ın teorik 480 Mbit/s ve pratik ~320 Mbit/s bütçesine rahatça sığar.</li>
    <li>10 saniyelik kayıt: $4{,}8 \times 10 = 48\ \text{MB}$.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: complex float32 ile aynı kayıt ne kadar yer kaplar?</h4>
  <ol>
    <li>Complex float32’de her I ve Q bileşeni 32 bit (4 bayt) kayan noktalı sayıdır: örnek başına $8\ \text{bayt}$.</li>
    <li>2,4 MS/s için veri hızı: $2{,}4\times10^6 \times 8 = 19{,}2\ \text{MB/s}$ = $153{,}6\ \text{Mbit/s}$.</li>
    <li>10 saniyede depolama: $192\ \text{MB}$. Aynı kayıt int16 ile 96 MB, uint8 ile 48 MB olur.</li>
    <li>Bu yüzden uzun kayıtlarda int16 veya uint8 tercih edilir; işleme öncesi float32’ye çevrilir. Kayıp olmadan saklamak için 8 bit kartlarda uint8 yeterlidir; 12–14 bit kartlarda int16 gerekir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 20 MS/s geniş bant kart USB 2.0’a sığar mı?</h4>
  <ol>
    <li>HackRF One 8 bit karma örnek üretir: örnek başına 2 bayt. 20 MS/s için $20\times10^6 \times 16 = 320\ \text{Mbit/s}$ = 40 MB/s.</li>
    <li>Bu, USB 2.0’ın pratik sınırının (~320 Mbit/s) tam kenarındadır; pratikte 20 MS/s’ye yakın hızlarda kayıp (dropped samples) görülebilir.</li>
    <li>16 bit karma 20 MS/s ise $640\ \text{Mbit/s}$ ister ve USB 2.0’a sığmaz; USB 3.0 (5 Gbit/s) veya Gigabit Ethernet gerekir.</li>
    <li>Tasarım dersi: örnekleme hızı ile bit derinliği çarpımı veri yolunu belirler; geniş bant için arayüz seçimi en az ADC kadar önemlidir.</li>
  </ol>
</div>

<h3>Bir kısa tarih: Lamarr’dan açık kaynak ekosisteme</h3>
<p>Radyonun temel fikri 19. yüzyıl sonunda Hertz ve Marconi’nin deneyleriyle olgunlaştı. 1942’de Hedy Lamarr ve George Antheil’in aldığı ABD 2.292.387 numaralı patent, verici ve alıcının senkron biçimde frekans değiştirdiği bir sistem tarif ediyordu. 1960’larda Cooley–Tukey FFT’si sayısal sinyal işlemeyi hızlandırdı; 1980’lerde DSP çipleri ve hızlı ADC’ler sayısal alıcıları mümkün kıldı. 1990’larda DARPA’nın SPEAKeasy programı yeniden programlanabilir askeri radyoyu gösterdi. 2001’de GNU Radio, 2005’te Ettus USRP1 açık kaynak SDR ekosistemini kurdu. 2012’de ucuz DVB-T alıcı çiplerinin ham IQ çıkışı keşfedildi (RTL-SDR), 2014’te HackRF One ve 2018’de ADALM-PLUTO gibi düşük maliyetli kartlar geldi.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “SDR her şeyi yazılım yapar, donanım önemsizdir” sanmak. Gerçekte performansın tavanını analog ön uç belirler: gürültü figürü, doğrusallık (IIP3), filtre bastırması, saat saflığı ve ADC dinamik aralığı. Kötü bir ön uçla en iyi yazılım bile zayıf sinyali kurtaramaz. Ayrıca SDR “sihirli” biçimde şifreli yayınları çözmez; yalnızca açık ve yasal yayınları incelemek için kullanılır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yeni bir SDR kartıyla ilk işiniz loopback ya da bilinen bir yayın FM istasyonunu dinlemek olsun. Önce anteni takın, kazancı düşük/orta bir adıma alın, merkez frekansı bilinen bir istasyona getirin ve 2,4 MS/s’de ham IQ kaydı alın. Kaydı daha sonra tekrar tekrar işlemek, canlı ayar denemekten çok daha öğreticidir.
</div>
`;
