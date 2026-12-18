export default String.raw`
<h3>Radar nedir? Üç kelimede bütün hikâye</h3>
<p><strong>RADAR</strong>, İngilizce <em>Radio Detection and Ranging</em> sözünün kısaltmasıdır: radyo dalgalarıyla tespit ve mesafe ölçme. Bugün "radar" sözcüğü yalnızca bir cihazı değil, kocaman bir mühendislik disiplinini anlatır. Radar, hedefe elektromanyetik enerji gönderir; hedefin saçtığı küçük yankıyı toplar ve bu yankının <em>gecikmesinden</em>, <em>yönünden</em>, <em>frekansındaki değişimden</em> ve <em>genliğinden</em> hedef hakkında bilgi çıkarır.</p>

<div class="fcard">
  <span class="flabel">İKİ TEMEL SORU</span>
  <div class="fmath">$$R=\frac{c\,\Delta t}{2},\qquad f_D=\frac{2v_r}{\lambda}$$</div>
  <p><strong>Ne kadar uzakta?</strong> Yankının gidiş-dönüş süresi <span class="inline-math">$\Delta t$</span> ölçülür; ışık hızı <span class="inline-math">$c\approx 3\times10^8\ \text{m/s}$</span> ile çarpılıp ikiye bölünür. 1 ms gecikme 150 km demektir. <strong>Ne kadar hızlı?</strong> Hareketin yarattığı Doppler kayması <span class="inline-math">$f_D$</span> ölçülür; burada <span class="inline-math">$v_r$</span> hedefin radar doğrultusundaki (radyal) hızıdır. Yandan geçen bir hedefin radyal hızı sıfırdır; yani Doppler yalnızca yaklaşma/uzaklaşma bileşenini görür.</p>
</div>

<p>Bu iki denklem deneme tahtası gibidir: radarın gücü, çözünürlüğü, menzili, gürültüyle savaşı, elektronik harbe dayanıklılığı ve gemideki görev paylaşımı, hep bu iki sorunun daha iyi cevaplanmasından doğar. Bir radarın "daha iyi" olması tek bir sayıyla ölçülmez: menzil, çözünürlük, güncelleme hızı, iz kapasitesi, karıştırmaya direnç, güç tüketimi, ağırlık, soğutma ve maliyet aynı anda yönetilmesi gereken bir ödünleşmeler kümesidir.</p>

<h3>Radar zinciri: bir uçtan öbürüne</h3>
<p>Bir radarı anlamak için onu bir sinyal hattı olarak düşünmek gerekir:</p>
<ol>
  <li><strong>Dalga biçimi üreticisi:</strong> Darbe süresi, bant genişliği, frekans atlama deseni ve modülasyon burada belirlenir.</li>
  <li><strong>Verici ve anten:</strong> Sinyal güçlendirilir ve hüzme halinde uzaya yollanır. AESA'da bu görev binlerce T/R modülüne dağıtılmıştır.</li>
  <li><strong>Yayılma ortamı:</strong> Atmosfer, yağmur, deniz yüzeyi ve ufuk, sinyalin gücünü ve yönünü değiştirir.</li>
  <li><strong>Hedef ve RKA:</strong> Hedefin şekli, malzemesi ve bakış açısı yankının büyüklüğünü belirler.</li>
  <li><strong>Alıcı:</strong> Anten yankıyı toplar; LNA, mikser ve ADC sinyali sayısal dünyaya taşır.</li>
  <li><strong>Sinyal işleme:</strong> Darbe sıkıştırma, Doppler filtreleri, MTI/MTD ve CFAR tespiti yapar.</li>
  <li><strong>İzleyici ve kaynak yönetimi:</strong> Ölçümler zamana yayılıp yörüngeye dönüştürülür; hüzme ve enerji hedeflere dağıtılır.</li>
  <li><strong>Komuta ve silah:</strong> Savaş yönetim sistemi, izleri operatöre ve silahlara taşır.</li>
</ol>

<div class="callout">
  <strong>Zincir en zayıf halkası kadar güçlüdür.</strong> Kırk dBi kazançlı mükemmel bir anten, gürültü figürü kötü bir alıcıyla ya da yanlış kurgulanmış bir CFAR eşiğiyle çöpe gidebilir. Bu yüzden radar mühendisliği tek bir alan değil; elektromanyetik, RF devre, sayısal işaret işleme, istatistik ve sistem mühendisliğinin kesişimidir.
</div>

<h3>"4D radar" ne demek?</h3>
<p>Tanıtım metinlerinde sık geçen <strong>4D</strong> ifadesi, çoğunlukla üç boyutlu konumun (menzil, yan açı, yükseliş) yanına <em>Doppler/hız</em> ya da <em>zaman içinde yüksek güncelleme</em> boyutunu ekleyen radarlar için kullanılır. Yani dördüncü boyut, hedefin yalnızca nerede olduğunu değil, ne kadar hızlı hareket ettiğini ve bu bilginin ne sıklıkla tazelendiğini anlatır. CENK 200-N, 300-N ve 400-N ASELSAN tarafından "4D gözetleme radarı" olarak sınıflandırılır.</p>

<h3>Bu yolculuk nasıl okunmalı?</h3>
<div class="key-grid">
  <div><strong>00–02 · Dil ve bütçe</strong><span>Yankı, elektromanyetik dalga, bantlar, desibel, anten, radar denklemi ve RKA.</span></div>
  <div><strong>03–04 · Zaman ve hareket</strong><span>Darbe, menzil çözünürlüğü, PRF, darbe sıkıştırma; Doppler, clutter, MTI, CFAR.</span></div>
  <div><strong>05–06 · Elektronik tarama</strong><span>Faz dizileri, hüzme şekillendirme, monopulse, PESA’dan AESA’ya; T/R modülü, GaN, dijital hüzmeleme, ECCM.</span></div>
  <div><strong>07 · Deniz radarı</strong><span>Ufuk, atmosferik kırılma ve çok yollu yayılım, gemi radar süiti, dönen ve sabit yüzeyler, dünya örnekleri.</span></div>
  <div><strong>08–09 · Türkiye</strong><span>CENK, ÇAFRAD, AKREP, ALPER, MURAD, ALP, KALKAN ve millî ekosistem.</span></div>
  <div><strong>10–11 · Pratik ve gelecek</strong><span>Tasarım akışı, sayısal bütçe, AESA boyutlandırma, test; elektronik harp, SAR ve sentez.</span></div>
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir radar sistemiyle ilgili iddiayı değerlendirirken önce şu üç soruyu sorun: <em>Hedef nedir (RKA, yükseklik, hız)? Hangi koşullar tanımlanmış (hava, clutter, yanlış alarm olasılığı, tespit olasılığı)? Hangi mesafe türü verilmiş (enstrümantasyon, etkin, tespit)?</em> Bu üç soru cevaplanmadan "şu kadar kilometre görür" cümlesi mühendislik değil reklamdır.
</div>
`;
