export default String.raw`
<h3>Emisyon ölçümü neden standartla tanımlanır?</h3>
<p>Bir cihazın “ne kadar gürültü yaydığı” tek başına bir ölçü değildir; sonuç; antenin yüksekliği, ölçüm mesafesi, kablo düzeni, alıcının bant genişliği ve dedektörü gibi onlarca değişkene bağlıdır. Bu yüzden CISPR, FCC ve diğer düzenleyiciler ölçümü <strong>standardın tarif ettiği düzenekle</strong> tanımlar. Bu dersteki sayılar eğitim amaçlı bir özettir; resmî uygunluk için geçerli standart sürümü, cihaz sınıfı ve akredite laboratuvar esastır.</p>
<p>Avrupa’da çoklu ortam cihazları için <strong>CISPR 32 / EN 55032</strong>, ABD’de dijital cihazlar için <strong>FCC Part 15 Subpart B</strong> sıkça başvurulan kaynaklardır. AB’de emisyon ve bağışıklık birlikte <strong>EMC Direktifi 2014/30/EU</strong> kapsamındadır; radyo vericili cihazlar için Kırmızı Direktif 2014/53/EU devreye girer.</p>

<h3>Sınıf A ve Sınıf B</h3>
<p>CISPR 32 iki sınıf tanımlar. <strong>Sınıf B</strong>, ev ve ofis gibi radyo alıcılarının yakın olduğu ortamlar için daha sıkıdır. <strong>Sınıf A</strong> endüstriyel ortamlar içindir ve tipik olarak 10 dB daha gevşektir. Aşağıdaki tablo CISPR 32 sınıf B ana şebeke iletim ve ışıma limitlerini özetler:</p>
<table>
  <thead><tr><th>Ölçüm</th><th>Frekans</th><th>QP limiti</th><th>AV limiti</th></tr></thead>
  <tbody>
    <tr><td>İletim (AC şebeke)</td><td>0,15–0,5 MHz</td><td>66 → 56 dBµV</td><td>56 → 46 dBµV</td></tr>
    <tr><td>İletim (AC şebeke)</td><td>0,5–5 MHz</td><td>56 dBµV</td><td>46 dBµV</td></tr>
    <tr><td>İletim (AC şebeke)</td><td>5–30 MHz</td><td>60 dBµV</td><td>50 dBµV</td></tr>
    <tr><td>Işıma (3 m)</td><td>30–230 MHz</td><td>40 dBµV/m</td><td>—</td></tr>
    <tr><td>Işıma (3 m)</td><td>230–1000 MHz</td><td>47 dBµV/m</td><td>—</td></tr>
  </tbody>
</table>
<p>0,15–0,5 MHz aralığında iletim limiti frekansın logaritmasıyla doğrusal azalır. Sınıf A limitleri bu değerlerin yaklaşık 10 dB üzerindedir (iletimde 0,15–0,5 MHz’de 79/66 dBµV, 0,5–30 MHz’de 73/60 dBµV gibi).</p>

<div class="worked">
  <h4>Çözümleme 1 — 3 m ve 10 m ölçüm mesafesi</h4>
  <ol>
    <li>Uzak alanda alan şiddeti mesafeyle $1/d$ azalır: $E_2 = E_1 \cdot d_1/d_2$.</li>
    <li>3 m’deki $40\ dB\mu V/m$ bir limitin 10 m karşılığı: $40 - 20\log_{10}(10/3) \approx 40 - 10{,}46 \approx 30\ dB\mu V/m$.</li>
    <li>Standart bu farkı 10 dB olarak yuvarlar: 10 m limitleri 30 ve 37 dBµV/m’dir. Ters yönde 3 m limitleri 10 m limitlerinden 10 dB yüksektir.</li>
  </ol>
</div>

<h3>İletim ölçümü: LISN ve 9 kHz RBW</h3>
<p>İletilen emisyon, cihazın güç portundan kabloya verdiği RF gerilimidir ve 150 kHz–30 MHz arasında ölçülür. Cihazın gördüğü hat empedansı şebekenin durumuna göre değişmesin diye araya <strong>LISN</strong> (Line Impedance Stabilization Network, 50 µH / 50 Ω V-ağı) konur. LISN şebekeden gelen gürültüyü bloke eder, EUT gürültüsünü 50 Ω alıcı portuna yönlendirir ve tekrarlanabilir bir yük empedansı tanımlar. Ölçümde çözünürlük bant genişliği 9 kHz’dir; hem kuazi-tepe (QP) hem ortalama (AV) dedektörle ayrı tarama yapılır.</p>

<h3>Işıma ölçümü: yarı yansımasız oda ve anten</h3>
<p>Işıma ölçümü 30 MHz’den başlar; üst sınır cihazın içindeki en yüksek frekansa göre 1 GHz, 5 GHz veya 6 GHz’e çıkabilir. Ölçüm yarı yansımasız odada (SAC) veya açık saha test sitesinde (OATS) yapılır. Odanın duvarları ve tavanı ferrit karolar ve piramit soğurucularla kaplıdır; zemini iletken bir yansıtıcı düzlemdir. Cihaz dönen masa üzerinde 360° çevrilir; alıcı anteni yatay ve dikey kutuplanmada 1–4 m yükseklikte taranır. 1 GHz altında RBW 120 kHz, üzerinde 1 MHz kullanılır.</p>

<div class="worked">
  <h4>Çözümleme 2 — EIRP’den saha şiddeti</h4>
  <ol>
    <li>Uzak alanda $E = \sqrt{30\,P_{\text{EIRP}}}/d$ (V/m). Desibel cinsinden türetilirse: $E[dB\mu V/m] = P_{\text{EIRP}}[dBm] - 20\log_{10}(d[\text{m}]) + 104{,}8$.</li>
    <li>Örnek: $P_{\text{EIRP}} = 0\ dBm$ ($1\ \text{mW}$), $d = 3\ \text{m}$: $E = 0 - 20\log_{10}3 + 104{,}8 = 95{,}2\ dB\mu V/m$.</li>
    <li>Kontrol: $E = \sqrt{30\times10^{-3}}/3 = 0{,}0577\ \text{V/m} = 57{,}7\ \text{mV/m}$; $20\log_{10}(57.700) \approx 95{,}2\ dB\mu V/m$.</li>
    <li>Aynı kaynak 10 m’de: $95{,}2 - 20\log_{10}(10/3) \approx 84{,}7\ dB\mu V/m$.</li>
  </ol>
</div>

<h3>Oda geçerliliği ve ölçüm belirsizliği</h3>
<p>Bir odanın ölçümü doğru yansıtıp yansıtmadığı <strong>normalize saha zayıflaması (NSA)</strong> ölçümüyle düzenli olarak doğrulanır. Ayrıca ortam gürültüsü, ölçülecek limitlerin en az 6 dB altında olmalıdır. Alıcıya bağlı anten faktörü, kablo kaybı ve ön yükselteç kazancı hesaba katılarak okunan seviye saha şiddetine çevrilir:</p>
$$ E[dB\mu V/m] = V_{\text{alıcı}}[dB\mu V] + AF[dB/m] + L_{\text{kablo}}[dB] - G_{\text{ön yükselteç}}[dB] $$

<div class="worked">
  <h4>Çözümleme 3 — Alıcıdan saha şiddetine</h4>
  <ol>
    <li>Alıcı $42\ dB\mu V$ gösteriyor; anten faktörü $12\ \text{dB/m}$, kablo kaybı $3\ \text{dB}$, ön yükselteç kazancı $20\ \text{dB}$.</li>
    <li>Saha şiddeti: $42 + 12 + 3 - 20 = 37\ dB\mu V/m$.</li>
    <li>30–230 MHz sınıf B 3 m limiti $40\ dB\mu V/m$ olduğuna göre marj $3\ \text{dB}$’dir; 6 dB hedefinin altında kaldığı için riskli sayılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Farklı dedektör veya bant genişliğiyle yapılan ölçümleri doğrudan karşılaştırmak. QP limiti 56 dBµV iken tepe (peak) ölçüm 65 dBµV çıkabilir; bu tek başına “limit aşıldı” demek değildir. Önce aynı dedektör, RBW ve mesafeyle ölçün; QP/AV gerektiğinde ilgili tepede ayrıca ölçüm yapın. Ayrıca bu dersteki limit özetlerini resmî standart yerine kullanmayın; yürürlükteki sürüm ve cihaz sınıfı değişebilir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Ön ölçümlerde en sık yapılan hata ortam gürültüsünü (FM yayınları, Wi-Fi, LED sürücüler, güç kaynakları) kendi cihazınızın emisyonu sanmaktır. Cihazı kapatıp spektrumu kaydedin; tepe noktaları ortamda da varsa ölçüm düzeneğinizi değiştirin veya odanın kapısını/yönünü değiştirerek hangi tepe olduğunu ayırın.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>CISPR 32:2015+AMD1:2019 / EN 55032:2015+A11:2020 — çoklu ortam cihazları emisyonu.</li>
  <li>CISPR 16-1-1, CISPR 16-1-2, CISPR 16-1-4, CISPR 16-2-1, CISPR 16-2-3 — ölçüm cihazları ve yöntemleri.</li>
  <li>FCC 47 CFR Part 15 Subpart B — dijital cihazların sınırsız radyo frekansı emisyonu.</li>
  <li>EMC Direktifi 2014/30/EU; Radyo Ekipmanı Direktifi 2014/53/EU.</li>
  <li>ANSI C63.4 — ABD’de düşük gerilimli elektrikli cihazların emisyon ölçüm yöntemi.</li>
</ul>
`;