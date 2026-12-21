export default String.raw`
<h3>Hüzme şekillendirme ve Massive MIMO</h3>
<p>Modern kablosuz sistemlerin temel aracı <strong>hüzme şekillendirme</strong>dir: bir anten dizisinin elemanlarının genlik ve fazını ayarlayarak ışıma desenini istenen kullanıcılara yöneltmek. Analog hüzme şekillendirmede tek RF zinciri ve faz kaydırıcılar kullanılır; hüzme yönlendirilebilir ancak aynı anda bağımsız çoklu hüzme oluşturmak sınırlıdır. Dijital hüzme şekillendirmede her elemanın kendi ADC/DAC zinciri bulunur; tam esneklik ve çok kullanıcılı MIMO sağlanır, ancak maliyet, güç tüketimi ve veri hacmi artar. Hibrit mimari alt dizilerle analog ve dijitali dengeler. Massive MIMO olarak adlandırılan baz istasyonlarında 64 verici-alıcı kanalı ve yüzlerce anten elemanı bulunur; sistem aynı zaman-frekans kaynağında birden çok kullanıcıya uzamsal olarak ayrı hüzme gönderir.</p>
<div class="fcard"><span class="flabel">DİZİ KAZANCI VE TARAMA</span>
<div class="fmath">$$G_{\text{dizi}}\approx10\log_{10}(N_{\text{eleman}})\ \text{dB}, \qquad \alpha_n=-nkd\sin\phi_0, \qquad \Delta\phi_{\text{tarama}}\approx\cos\phi_0$$</div>
<p>Yarım dalga aralıklı <span class="inline-math">$N=256$</span> elemanlı bir dizi, tek elemana göre <span class="inline-math">$10\log_{10}256=24{,}08\ \text{dB}$</span> dizi kazancı ekler. Tipik 5 dBi yama elemanıyla toplam kazanç yaklaşık 29 dBi’ye çıkar; bu, 28 GHz’de 1 km’lik <span class="inline-math">$121{,}4\ \text{dB}$</span> FSPL’yi büyük ölçüde dengeler. Tarama açısı büyüdükçe etkin açıklık <span class="inline-math">$\cos\phi_0$</span> kadar küçülür, hüzme genişler ve kazanç biraz düşer (tarama kaybı).</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 64T64R Massive MIMO kazancı</h4>
  <ol>
    <li>Dizi elemanı sayısı 256 (ör. 64 çift polarize eleman), her eleman 5 dBi kazançlı yama olsun.</li>
    <li>Dizi faktörü kazancı: <span class="inline-math">$10\log_{10}(256)=24{,}08\ \text{dB}$</span>.</li>
    <li>Toplam ideal kazanç: <span class="inline-math">$5+24{,}08=29{,}08\ \text{dBi}$</span>. <span class="inline-math">$60^\circ$</span> taramada <span class="inline-math">$10\log_{10}(\cos60^\circ)=-3{,}01\ \text{dB}$</span> tarama kaybıyla 26,1 dBi kalır.</li>
    <li>5G 3,5 GHz’de dalga boyu 8,57 cm olduğundan yarım dalga aralık 4,3 cm’dir; 256 elemanlı düzlemsel dizi yaklaşık 64×64 cm panel demektir. 28 GHz’de aynı eleman sayısı çok daha küçük panelde sığar.</li>
  </ol>
</div>

<h3>AESA ve elektronik tarama</h3>
<p><strong>Aktif elektronik taramalı dizi (AESA)</strong>, her anten elemanının arkasına yerleştirilmiş bir verici-alıcı (T/R) modülü kullanır. Her modül kendi faz kaydırıcısı, zayıflatıcısı, güç yükselteci, düşük gürültülü yükselteci ve koruma devresine sahiptir. Bu mimari mekanik dönüşü ortadan kaldırır: hüzme mikrosaniyeler içinde istenen yöne döner, aynı anda birden fazla hüzme oluşturulabilir, girişim yönlerine adaptif sıfırlar (null) yerleştirilebilir ve düşük olasılıklı kesişme (LPI) dalga biçimleri üretilebilir. Galyum nitrür (GaN) yüksek güç yoğunluğu ve verim sağlar. Bedeli eleman başına maliyet, karmaşık güç dağıtımı ve ciddi ısı yönetimidir; modül arızası durumunda dizi kalibrasyonu ve ağırlıklarının güncellenmesi gerekir.</p>

<h3>Uydu haberleşmesi: yörünge, gecikme ve link bütçesi</h3>
<p>Uydu yer istasyonları yer ile uzay arasındaki RF bağlantısını anten, yükselteç, yukarı/aşağı çevirici ve modem zinciriyle kurar. Yörünge seçimi gecikmeyi ve yol kaybını doğrudan etkiler:</p>
<div class="fcard"><span class="flabel">YÖRÜNGE KARŞILAŞTIRMASI</span>
<div class="fmath">$$t_{\text{RTT}}=\frac{2d}{c}, \qquad \mathrm{FSPL}=32{,}44+20\log_{10}d_{\text{km}}+20\log_{10}f_{\text{MHz}}$$</div>
<table>
  <thead><tr><th>Yörünge</th><th>Yükseklik</th><th>Yayılma RTT</th><th>FSPL (12 GHz)</th><th>Özellik</th></tr></thead>
  <tbody>
    <tr><td>GEO</td><td>35 786 km</td><td>238,7 ms</td><td>205,1 dB</td><td>Sabit, 3 uyduyla neredeyse küresel kapsama; yüksek gecikme</td></tr>
    <tr><td>LEO</td><td>≈550 km</td><td>3,67 ms</td><td>168,8 dB</td><td>Düşük gecikme; çok sayıda uydu, hızlı el değiştirme, Doppler</td></tr>
  </tbody>
</table>
<p>GEO’da 12 GHz’de FSPL <span class="inline-math">$32{,}44+20\log_{10}(35786)+20\log_{10}(12000)=32{,}44+91{,}07+81{,}58=205{,}09\ \text{dB}$</span>’dir. LEO 550 km’de aynı frekansta <span class="inline-math">$32{,}44+54{,}81+81{,}58=168{,}83\ \text{dB}$</span>’tir. LEO uyduları 12 GHz’de saniyede 7,6 km hızla hareket ettiğinden maksimum Doppler kayması <span class="inline-math">$\Delta f=f_0 v/c\approx12\times10^9\cdot7{,}6/3\times10^8\approx304\ \text{kHz}$</span> mertebesindedir; alıcı frekans takibi bunu telafi etmelidir.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2 — GEO indirme linki (12 GHz)</h4>
  <ol>
    <li>Uydu EIRP’si <span class="inline-math">$55\ \text{dBW}$</span>. Birim dönüşümü: <span class="inline-math">$1\ \text{dBW}=30\ \text{dBm}$</span>, dolayısıyla <span class="inline-math">$55\ \text{dBW}=55+30=+85\ \text{dBm}$</span>.</li>
    <li>1,2 m çanak, 12 GHz, <span class="inline-math">$\eta=0{,}65$</span>: kazanç 41,7 dBi; FSPL 205,1 dB. Diğer kayıplar ihmal: <span class="inline-math">$P_r\approx85+41{,}7-205{,}1=-78{,}4\ \text{dBm}$</span>.</li>
    <li>27 MHz bant, NF 1 dB: <span class="inline-math">$N=-174+10\log_{10}(27\times10^6)+1=-174+74{,}31+1=-98{,}69\ \text{dBm}$</span>.</li>
    <li><span class="inline-math">$\mathrm{SNR}=20{,}29\ \text{dB}$</span>. Yükseliş (uplink) bütçesi ayrı hesaplanır; yer istasyonu EIRP’si, uydu G/T değeri ve yağmur marjı belirleyicidir.</li>
  </ol>
</div>

<h3>6G, RIS, ISAC ve yeni sınırlar</h3>
<p>Altıncı nesil (6G) araştırmaları 2026 itibarıyla standart öncesi aşamadadır; 3GPP ve ITU-R çalışmaları 2030 civarında ticari kullanım hedefler. Öne çıkan başlıklar: 100 GHz üzeri sub-THz ve fotonik destekli vericiler, büyük bant genişliği; yeniden yapılandırılabilir akıllı yüzeyler (RIS) ile kontrol edilebilir yansıma ve kapsama; yapay zekâ doğal hava arayüzü; algılama ve iletişimin birleşimi (ISAC) ile aynı dalga biçiminin hem veri hem radar/çevre algılaması için kullanılması; enerji verimliliği ve sürdürülebilirlik. Hangi frekans veya algoritma seçilirse seçilsin değişmeyen temel sorular aynıdır: yansıma katsayısı nedir, hat uyumlu mu, S parametreleri ne diyor, anten deseni nereye bakıyor, link bütçesi yeterli mi, gürültü tabanı nerede ve ölçüm güvenilir mi?</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — LEO yükseliş linki ve Doppler</h4>
  <ol>
    <li>550 km yükseklikteki LEO uydusuna 14 GHz’de yükseliş: <span class="inline-math">$\mathrm{FSPL}=32{,}44+20\log_{10}(550)+20\log_{10}(14000)=32{,}44+54{,}81+82{,}92=170{,}17\ \text{dB}$</span>.</li>
    <li>Yer istasyonu <span class="inline-math">$P_t=40\ \text{dBm}$</span>, <span class="inline-math">$G_t=38\ \text{dBi}$</span>, uydu alıcı <span class="inline-math">$G_r=30\ \text{dBi}$</span>, besleme/atmosfer kaybı toplam 2 dB: <span class="inline-math">$P_r=40+38-2-170{,}17+30=-64{,}17\ \text{dBm}$</span>.</li>
    <li>100 MHz bant, NF 2 dB: <span class="inline-math">$N=-174+80+2=-92\ \text{dBm}$</span>; <span class="inline-math">$\mathrm{SNR}=27{,}83\ \text{dB}$</span>. Yağmur ve bulut marjı için 10 dB ayrılırsa 17,8 dB çalışma marjı kalır.</li>
    <li>Ufuk geçişinde 7,6 km/s hızla 14 GHz’de Doppler kayması <span class="inline-math">$\Delta f=f_0v/c=14\times10^9\cdot7{,}6/(3\times10^8)\approx355\ \text{kHz}$</span>’dir; alıcı frekans takip döngüsü bu kaymayı sürekli izlemelidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: dBW ve dBm’i karıştırmak.</strong> <span class="inline-math">$55\ \text{dBW}=85\ \text{dBm}$</span>’dir; 55 dBm (≈316 W) yazmak 30 dB, yani 1000 kat güç hatası yapar. Uydu link bütçesinde EIRP dBW, alınan güç dBm cinsinden verildiğinde birim dönüşümü yapılmazsa SNR tamamen yanlış çıkar. Fazlı dizide tarama açısı ile faz kaymasının işaretini karıştırmak hüzneyi ters yöne çevirir; ızgara lobu sınırının <span class="inline-math">$d\le\lambda/(1+|\sin\phi_0|)$</span> olduğunu, geniş kenarda <span class="inline-math">$d\le\lambda/2$</span> ile aynı şey olduğunu unutmayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir fazlı dizi veya Massive MIMO panelini devreye alırken önce eleman/kanal kalibrasyonunu ve faz tutarlılığını doğrulayın; sıcaklık değişimi faz kaymasına yol açar, kalibrasyon tabloları sıcaklıkla güncellenmelidir. Uydu çanağında LNB besleme voltajını, kutuplanma dönüşünü (LNB skew) ve yağmur marjını kontrol edin. LEO terminallerinde el değiştirme ve Doppler kayması için yeterli işlem gücü ve anten kazanç bütçesi gerekir. Sonuç olarak iyi bir RF mühendisi önce ölçer, sonra hesaplar, tasarımı ölçümle doğrular ve her zaman marj bırakır.
</div>
`;
