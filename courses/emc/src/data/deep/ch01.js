export default String.raw`
<h3>Gürültü kaynaktan kurbana nasıl ulaşır?</h3>
<p>EMI üçlüsünün ortasındaki <strong>kuplaj yolu</strong>, EMC mühendisliğinin en verimli müdahale noktasıdır. Gürültü kurbana iki temel yolla ulaşır: iletkenler boyunca <strong>iletim (conducted)</strong> ve elektromanyetik dalga olarak havada <strong>ışıma (radiated)</strong>. Ölçüm standartları iletim bandını 150 kHz–30 MHz, ışıma bandını 30 MHz ve üzeri olarak ayırır; ancak bu sınır bir fizik yasası değil, ölçüm düzeneği kolaylığıdır. Gerçekte her iletken biraz anten, her boşluk biraz kuplaj kapasitesidir.</p>
<p>Yakın alanda iki temel mekanizma öne çıkar: gerilim değişiminin elektrik alanla <strong>kapasitif kuplajı</strong> ve akım değişiminin manyetik alanla <strong>endüktif kuplajı</strong>. Uzak alanda ise gürültü artık bir düzlem dalgadır ve kaynağın akım dağılımı ile geometrisi onu bir anten gibi ışımaya zorlar.</p>

<h3>Anahtarlama: modern gürültünün motoru</h3>
<p>Bir MOSFET veya IGBT anahtarlanırken gerilim yüksek hızla değişir ($dv/dt$) ve akım hızlıca kesilir ($di/dt$). Dikdörtgen bir anahtarlama dalgasının spektrumu temel frekansın harmoniklerinden oluşur; zarfı kabaca şu köşe frekanslarıyla tanımlanır: darbe genişliği $\tau$ için $f_1 = 1/(\pi\tau)$ ve kenar süresi $t_r$ için $f_2 = 1/(\pi t_r)$. $f_2$’nin üzerinde zarf yaklaşık $-40\ \text{dB/dekad}$ hızla düşer. Yani kenar süresini yarıya indirmek, yüksek frekanslara taşınan enerjiyi belirgin biçimde artırır. GaN ve SiC gibi geniş bant aralıklı yarı iletkenler verimi yükseltirken bu spektrum genişlemesini de beraberinde getirir.</p>

<div class="worked">
  <h4>Çözümleme 1 — Kenar süresi ve köşe frekansı</h4>
  <ol>
    <li>Kenar süresi $t_r = 2\ \text{ns}$ olan bir anahtarlama dalgası için köşe frekansı: $f_2 = 1/(\pi t_r) = 1/(\pi\times2\times10^{-9}) \approx 159\ \text{MHz}$.</li>
    <li>Aynı devre $t_r = 1\ \text{ns}$ ile çalışırsa: $f_2 \approx 318\ \text{MHz}$.</li>
    <li>Altı desibellik fark pek masum görünse de 159–318 MHz bandında emisyon limitleri çoğu üründe zaten zorlayıcıdır; bu yüzden “gereğinden hızlı” kenarlar sık sık pahalı filtre gerektirir.</li>
  </ol>
</div>

<h3>Kapasitif kuplaj: elektrik alanı</h3>
<p>Yan yana iki iletken arasındaki kapasite, plaka alanı $A$ ile doğru, aradaki mesafe $d$ ile ters orantılıdır:</p>
$$ C = \varepsilon_0 \varepsilon_r \frac{A}{d}, \qquad i_{\text{kuplaj}} = 2\pi f C V $$
<p>Bu bir <strong>akım kaynağıdır</strong>: kurban devrenin empedansı yüksekse gürültü gerilimi büyür. Bu nedenle yüksek empedanslı sensör ve ADC girişleri en kırılgan noktalardır. Frekans iki katına çıkınca kuplaj akımı iki katına çıkar; $dv/dt$ arttıkça da artar. Azaltmanın yolları mesafeyi artırmak ($C$ düşer), gürültülü düğümün yüzey alanını küçültmek, gerilim değişim hızını sınırlamak ve gürültülü düğümle kurban arasına topraklanmış bir ekran koymaktır.</p>

<div class="worked">
  <h4>Çözümleme 2 — 10 cm² plaka ne kadar akım kuplar?</h4>
  <ol>
    <li>Veriler: $A = 10\ \text{cm}^2 = 1\times10^{-3}\ \text{m}^2$, $d = 1\ \text{mm} = 1\times10^{-3}\ \text{m}$, $\varepsilon_r = 4$.</li>
    <li>$C = 8{,}854\times10^{-12}\times4\times(10^{-3}/10^{-3}) \approx 35{,}4\ \text{pF}$.</li>
    <li>$f = 30\ \text{MHz}$, $V = 24\ \text{V}$ için: $i = 2\pi\times30\times10^{6}\times35{,}4\times10^{-12}\times24 \approx 0{,}160\ \text{A} = 160\ \text{mA}$.</li>
    <li>Bu, kusurlu bir paralel plaka için <em>teorik üst sınırdır</em>; gerçekte alan çizgilerinin bir kısmı havadan kapanır. Yine de frekans yükseldikçe kuplajın neden bu kadar ciddi olduğunu gösterir.</li>
  </ol>
</div>

<h3>Endüktif kuplaj: manyetik alanı</h3>
<p>Değişen akım çevresinde manyetik alan üretir; yakındaki bir halkadan geçen akı değişimi Faraday yasasıyla gerilim endükler:</p>
$$ v_{\text{end}} = -M\frac{di}{dt} $$
<p>Burada $M$ karşılıklı endüktanstır ve iki halkanın alanı, ortak eksene göre yönelimi ve aralarındaki mesafeyle belirlenir. Endüktif kuplaj yüksek akım ve düşük empedanslı kaynaklarda (motor kablosu, anahtarlama halkası, transformatör) öne çıkar. Manyetik alan metalleri kolayca geçtiği için ince bir metal ekran düşük frekansta neredeyse işe yaramaz; asıl çare mesafeyi artırmak, halka alanını küçültmek (burgu, yan yana dönüş), kaynağa dik yönlendirmek ve akım değişim hızını azaltmaktır.</p>

<div class="worked">
  <h4>Çözümleme 3 — 10 nH karşılıklı endüktans</h4>
  <ol>
    <li>Kaynak: 10 A tepe akım, 100 kHz anahtarlama, 50 ns kenar süresi. Yaklaşık $di/dt \approx 10\ \text{A}/50\ \text{ns} = 2\times10^{8}\ \text{A/s}$.</li>
    <li>$M = 10\ \text{nH}$ için endüklenen gerilim: $v = 10\times10^{-9}\times2\times10^{8} = 2\ \text{V}$.</li>
    <li>Bu gerilim, 3,3 V’luk bir lojik girişte doğrudan yanlış tetiklemeye yetebilir. $M$’yi 1 nH’ye indirmek (daha yakın dönüş, dik yönlendirme, mesafe) gürültüyü 200 mV’a düşürür.</li>
  </ol>
</div>

<h3>Ortak mod ve diferansiyel mod</h3>
<p>Bir kablodaki akımları iki moda ayırmak teşhisin anahtarıdır. İletken akımları $i_A$ ve $i_B$ ise:</p>
$$ i_{\text{CM}} = \frac{i_A + i_B}{2}, \qquad i_{\text{DM}} = \frac{i_A - i_B}{2} $$
<p>Diferansiyel modda akım gidiş iletkeninden çıkar, dönüş iletkeninden geri döner; iki iletkenin manyetik alanları uzakta büyük ölçüde birbirini götürür. Ortak modda akım tüm iletkenlerden aynı yönde akar ve şasi/toprak üzerinden geri döner; kablo tek kollu bir anten gibi davranır. Aynı akım genliğinde ortak mod ışıma verimi tipik olarak diferansiyel moddan kat kat fazladır; sahada birkaç mikroamperlik ortak mod akımı sınıf B ışıma limitlerini aşabilir. Mod ayrımı; akım pensi, ferrit testi ve kablo ayırma deneyleriyle yapılır.</p>

<div class="worked">
  <h4>Çözümleme 4 — Faz farkından mod çıkarımı</h4>
  <ol>
    <li>İki iletkende aynı $I_n$ genliğinde gürültü akımı var; B iletkeni A’ya göre $\phi$ faz farkıyla akıyor: $i_A = I_n\sin(\omega t)$, $i_B = I_n\sin(\omega t + \phi)$.</li>
    <li>Toplam ve fark: $|I_{\text{CM}}| = I_n|\cos(\phi/2)|$, $|I_{\text{DM}}| = I_n|\sin(\phi/2)|$.</li>
    <li>$\phi = 0^\circ$ (aynı faz): $I_{\text{CM}} = I_n$, $I_{\text{DM}} = 0$ — saf ortak mod.</li>
    <li>$\phi = 180^\circ$ (zıt faz): $I_{\text{CM}} = 0$, $I_{\text{DM}} = I_n$ — saf diferansiyel mod.</li>
    <li>$\phi = 90^\circ$: iki mod da $I_n/\sqrt{2}$ genliğinde eşit görünür; enerji iki moda bölünmüştür.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Diferansiyel mod gürültüsünü ortak mod filtresiyle bastırmaya çalışmak. Ortak mod şok bobini diferansiyel akımda yalnızca küçük kaçak endüktansıyla etkili olur; diferansiyel gürültü için X kapasitesi ve hat arası seri empedans gerekir. Benzer biçimde, yalnızca diferansiyel moda bakan bir ölçüm ortak mod akımının kablo üzerinden ışımasını gözden kaçırır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir kabloya ferrit klips takıp spektrumu izlediğinizde tepe belirgin biçimde düşüyorsa gürültünün kablo üzerinden ortak modla çıktığına dair güçlü bir kanıt elde edersiniz. Aynı deneyi kabloyu yarı yoldan ayırarak veya kabloyu toprak yüzeyine yaklaştırarak yineleyin; sonuçlar mod ayrımını neredeyse bedava yapar.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>Clayton R. Paul, <em>Introduction to Electromagnetic Compatibility</em>, Wiley — kapasitif/endüktif kuplaj ve mod ayrımı.</li>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley — kablo anteni ve ortak mod akım.</li>
  <li>IEC 61000-4-6, iletim yoluyla RF bağışıklığı (ortak mod testinin standart karşılığı).</li>
</ul>
`;