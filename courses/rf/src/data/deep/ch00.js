export default String.raw`
<h3>RF neden ayrı bir dil konuşur?</h3>
<p><strong>Radyo frekansı (RF)</strong>, yaklaşık <span class="inline-math">$3\ \text{kHz}$</span> ile <span class="inline-math">$300\ \text{GHz}$</span> arasındaki elektromanyetik dalgalarla çalışan mühendislik alanıdır. Bu aralığın alt sınırı insan kulağının duyabildiği en düşük ses frekansına yakınken üst sınırı kızılötesi ışığın eşiğidir; yani RF, sesin bittiği yerden ışığın başladığı yere uzanan dev bir penceredir. Bu pencerede tasarım yapmanın geleneksel elektronikten en temel farkı, <strong>dalga boyunun devre boyutlarıyla karşılaştırılabilir hâle gelmesidir</strong>.</p>
<p>Boş uzayda bir elektromanyetik dalganın frekansı <span class="inline-math">$f$</span>, dalga boyu <span class="inline-math">$\lambda$</span> ve yayılma hızı <span class="inline-math">$c \approx 2{,}998\times10^8\ \text{m/s}$</span> arasında</p>
<div class="fcard"><span class="flabel">TEMEL BAĞINTI</span>
<div class="fmath">$$\lambda = \frac{c}{f}, \qquad f = \frac{c}{\lambda}, \qquad k = \beta = \frac{2\pi}{\lambda}$$</div>
<p><span class="inline-math">$k=\beta$</span> faz sabiti, bir metrede biriken fazı radyan cinsinden verir. Bir iletim hattında dalga dielektrik içinde yavaşladığında <span class="inline-math">$\lambda_g=\lambda_0\cdot VF$</span> olur; burada <span class="inline-math">$VF$</span> hız faktörüdür.</p></div>
<p>Örneğin 100 MHz’de dalga boyu 3 m, 1 GHz’de 30 cm, 2,4 GHz’de 12,5 cm, 24 GHz’de 1,25 cm ve 77 GHz’de yalnızca 3,9 mm’dir. 10 cm boyundaki bir baskı devre izi 100 MHz’de dalga boyunun yalnızca %3’ü kadarken, 2,4 GHz’de %80’ine ulaşır. Dalga boyunun onda birini geçen boyutlarda devreyi “toplu” (lumped) elemanlarla modellemek, yani her noktada gerilimin aynı olduğunu varsaymak geçersizleşir; artık her santimetrenin kendi gecikmesi, fazı ve empedansı vardır.</p>

<div class="callout">
  <strong>RF’in üç yerel yasası.</strong> (1) <em>Yürüyen dalgalar:</em> Gerilim ve akım hattın her noktasında farklıdır; ileri giden ve yansıyan dalgaların toplamıdır. (2) <em>Empedans sürekliliği:</em> Kaynak, hat, filtre ve anten aynı referans empedansta (çoğunlukla 50 Ω) buluşmazsa enerjinin bir kısmı geri yansır. (3) <em>Desibel:</em> Çok geniş güç aralıkları toplama–çıkarma yapılabilen logaritmik birimlerle ifade edilir: <span class="inline-math">$P_{\text{dBm}}=10\log_{10}(P/1\ \text{mW})$</span>.
</div>

<h3>Elektromanyetik spektrum ve bantlar</h3>
<p>RF spektrumu geleneksel olarak on katlık (dekad) aralıklarla adlandırılır. Uluslararası Telekomünikasyon Birliği’nin (ITU) tanımladığı bantlar tabloda özetlenmiştir. Her on kat frekans, dalga boyunu on kat kısaltır; bu yüzden anten boyutları düşük frekansta metrelerle, milimetre dalgada milimetrelerle ölçülür.</p>
<table>
  <thead><tr><th>Bant</th><th>Frekans</th><th>Dalga boyu</th><th>Tipik kullanım</th></tr></thead>
  <tbody>
    <tr><td>VLF / LF</td><td>3–300 kHz</td><td>100–1 km</td><td>Denizaltı, uzun dalga yayını, seyrüsefer</td></tr>
    <tr><td>MF</td><td>300 kHz–3 MHz</td><td>1 km–100 m</td><td>AM yayını (≈1 MHz), denizcilik</td></tr>
    <tr><td>HF</td><td>3–30 MHz</td><td>100–10 m</td><td>Kısa dalga yayını, amatör telsiz, iyonosfer</td></tr>
    <tr><td>VHF</td><td>30–300 MHz</td><td>10–1 m</td><td>FM yayını, TV, havacılık VHF</td></tr>
    <tr><td>UHF</td><td>300 MHz–3 GHz</td><td>1 m–10 cm</td><td>GSM/LTE, GPS 1,575 GHz, Wi-Fi 2,4 GHz</td></tr>
    <tr><td>SHF</td><td>3–30 GHz</td><td>10–1 cm</td><td>Wi-Fi 5/6 GHz, 5G 3,5 GHz, radar, uydu</td></tr>
    <tr><td>EHF</td><td>30–300 GHz</td><td>1 cm–1 mm</td><td>5G mmWave 28 GHz, 77 GHz radar, 6G araştırmaları</td></tr>
  </tbody>
</table>
<p>Bant seçimi bir ödünleşmedir: düşük frekans daha az yol kaybı ve daha geniş kapsama, yüksek frekans ise daha geniş bant genişliği, daha küçük anten ve daha yüksek çözünürlük sunar; karşılığında yüksek frekansta anten kazancıyla telafi edilmesi gereken yol kaybı, atmosferik soğurma ve yağmur zayıflaması büyür.</p>

<h3>Desibel, dBm ve bütçe mantığı</h3>
<p>Desibel bir orandır; dBm ise 1 mW’a göre mutlak güçtür. RF sistemlerinde neredeyse bütün hesaplar bu iki birimle yapılır, çünkü zincirdeki kazançlar toplanır, kayıplar çıkarılır.</p>
<div class="fcard"><span class="flabel">GÜÇ, GERİLİM VE MUTLAK SEVİYE</span>
<div class="fmath">$$G_{\text{dB}}=10\log_{10}\frac{P_2}{P_1}, \qquad G_{\text{dB}}=20\log_{10}\frac{V_2}{V_1}\ (\text{aynı }R), \qquad P_{\text{dBm}}=10\log_{10}\frac{P_{\text{mW}}}{1\ \text{mW}}$$</div>
<p>+3 dB ≈ 2 kat, +10 dB = 10 kat, −20 dB = 1/100 güç demektir. 0 dBm = 1 mW, +30 dBm = 1 W, −30 dBm = 1 µW, −90 dBm = 1 pW.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Dalga boyu ve dipol boyu</h4>
  <ol>
    <li>2,4 GHz için dalga boyu: <span class="inline-math">$\lambda = 3\times10^8 / (2{,}4\times10^9) = 0{,}125\ \text{m} = 12{,}5\ \text{cm}$</span>.</li>
    <li>İdeal yarım dalga dipolün boyu: <span class="inline-math">$L = \lambda/2 = 6{,}25\ \text{cm}$</span>. Gerçek tel dipol ince kenar etkisiyle rezonansa yaklaşık <span class="inline-math">$0{,}48\lambda \approx 6{,}0\ \text{cm}$</span>’de gelir.</li>
    <li>77 GHz radar için <span class="inline-math">$\lambda = 3\times10^8 / 77\times10^9 = 3{,}90\ \text{mm}$</span>; yarım dalga anten yalnızca 1,95 mm boyundadır. Antenin avuç içi büyüklüğünde olmasının nedeni budur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Basit bir verici–alıcı bütçesi</h4>
  <ol>
    <li>Verici gücü <span class="inline-math">$P_t=20\ \text{dBm}$</span> (100 mW), verici anten kazancı <span class="inline-math">$G_t=6\ \text{dBi}$</span>, besleme kaybı <span class="inline-math">$L_t=1\ \text{dB}$</span>: EIRP <span class="inline-math">$=20+6-1=25\ \text{dBm}$</span> (≈316 mW).</li>
    <li>10 km’de 2,4 GHz serbest uzay yol kaybı: <span class="inline-math">$32{,}44+20\log_{10}(10)+20\log_{10}(2400)=32{,}44+20+67{,}60=120{,}04\ \text{dB}$</span>.</li>
    <li>Alıcı anten kazancı 0 dBi ve ek kayıp yoksa alınan güç <span class="inline-math">$25-120{,}04=-95{,}04\ \text{dBm}$</span>, yani yaklaşık 0,31 pikowatt’tır.</li>
    <li>Yüzde bir hatayla hesaplanabilen bu bütçe, gerçek sistemde kablo, polarizasyon, hava ve gürültü payları eklenmeden tamamlanmış sayılmaz.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Desibel farkından oran bulmak</h4>
  <ol>
    <li>Bir yükselteç girişe −40 dBm verildiğinde çıkışta −18 dBm ölçülüyor: kazanç <span class="inline-math">$G=(-18)-(-40)=+22\ \text{dB}$</span>.</li>
    <li>Doğrusal kazanç: <span class="inline-math">$10^{22/10}=10^{2{,}2}\approx158{,}5$</span>.</li>
    <li>Giriş 1 µW ise çıkış <span class="inline-math">$1\ \mu\text{W}\times158{,}5\approx158{,}5\ \mu\text{W}=-18\ \text{dBm}$</span> olur; güç 1 µW’dan 158 µW’a çıkmıştır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: dB ile dBm’i karıştırmak.</strong> “Kazanç 20 dB” bir orandır; “çıkış 20 dBm” mutlak güçtür (100 mW). İki dBm değerini toplamak fiziksel olarak anlamsızdır; dBm’e yalnızca dB eklenip çıkarılır. Benzer biçimde <span class="inline-math">$20\log_{10}$</span> ile <span class="inline-math">$10\log_{10}$</span> yalnızca güç ve gerilim oranı ayrımı yapıldığında doğru kullanılır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir RF kartını ilk kez çalıştırırken önce besleme ve referans saatini, sonra yerel osilatörü, en son RF çıkışını ölçün. Spektrum analizörünün girişini aşırı sürüklememek için önce en yüksek zayıflatmayı seçin; DC besleme hattına seri kondansatör koymayı unutmayın. “Çalışmıyor” vakalarının büyük kısmı yanlış referans empedansı, eksik kalibrasyon veya besleme gürültüsüdür.
</div>
`;
