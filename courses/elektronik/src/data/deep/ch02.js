export default String.raw`
<h3>Kondansatör: yükün potansiyel enerjisi</h3>
<p>Kondansatör, iki iletken plaka arasına yerleştirilmiş bir dielektrikten oluşur. Plakalar arasına gerilim uygulanınca yükler ayrılır ve elektrik alanında enerji depolar. Kapasite; plaka alanı <span class="inline-math">$A$</span>, uzaklık <span class="inline-math">$d$</span> ve dielektriğin bağıl geçirgenliği <span class="inline-math">$\varepsilon_r$</span> ile belirlenir. Dielektrik malzeme yalnızca kapasiteyi artırmaz; delinme gerilimi, sıcaklık katsayısı ve dielektrik kaybı gibi gerçek dünya sınırlarını da belirler.</p>

<div class="fcard">
  <span class="flabel">KAPASİTE, YÜK VE ENERJİ</span>
  <div class="fmath">$$C=\frac{\varepsilon_r\varepsilon_0 A}{d},\qquad Q=C\,V,\qquad E=\frac12 C V^2=\frac{Q^2}{2C}$$</div>
  <p>Akım ile gerilim ilişkisi türevseldir: <span class="inline-math">$i_C=C\,dV/dt$</span>. Bu yüzden kondansatör gerilimi ani sıçrayamaz; gerilimde bir süreksizlik yaratmak sonsuz akım gerektirir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Yüz mikrofaradlık kondansatör</h4>
  <ol>
    <li>Yüz mikrofarad, on altı volta şarj edilirse yük: <span class="inline-math">$Q=100\times10^{-6}\cdot16=1{,}60\ \text{mC}$</span>.</li>
    <li>Depolanan enerji: <span class="inline-math">$E=\frac12\cdot100\times10^{-6}\cdot16^2=12{,}8\ \text{mJ}$</span>.</li>
    <li>Gerilim on altıdan yirmi dörde çıkarılırsa enerji karesiyle arttığından <span class="inline-math">$E_2/E_1=(24/16)^2=2{,}25$</span> katına, yani <span class="inline-math">$28{,}8\ \text{mJ}$</span>’a çıkar.</li>
    <li>Gerilim sınırı aşılırsa dielektrik delinir; bu yüzden seçilen kondansatörün anma gerilimi çalışma geriliminin en az bir buçuk katı olmalıdır.</li>
  </ol>
</div>

<h3>RC devresi ve zaman sabiti</h3>
<p>Bir kondansatörün direnç üzerinden şarjı birinci mertebeden doğrusal bir diferansiyel denklemle tanımlanır. Çözüm üstel bir eğridir ve tek parametresi <span class="inline-math">$\tau=RC$</span> zaman sabitidir. Bir zaman sabiti sonunda hedefin <span class="inline-math">$1-e^{-1}\approx\%63{,}2$</span>’si tamamlanır. Pratikte beş zaman sabiti sonunda hedefin yüzde 99,3’üne ulaşılır ve süreç bitti sayılır. Akım ise başlangıçta <span class="inline-math">$V/R$</span> iken aynı üstel yasayla söner.</p>

<div class="fcard">
  <span class="flabel">RC ŞARJ VE DEŞARJ</span>
  <div class="fmath">$$V_C(t)=V_S\left(1-e^{-t/RC}\right),\qquad i_C(t)=\frac{V_S}{R}e^{-t/RC},\qquad V_C(t)=V_0e^{-t/RC}$$</div>
  <p>Yarılanma süresi <span class="inline-math">$t_{1/2}=\tau\ln2\approx0{,}693\,\tau$</span>’dır. Deşarjda bir zaman sabiti sonunda gerilim yüzde 36,8’e düşer.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Zaman sabiti ve imleçler</h4>
  <ol>
    <li>On kiloohm ve yüz mikrofarad: <span class="inline-math">$\tau=10^4\cdot100\times10^{-6}=1{,}00\ \text{s}$</span>.</li>
    <li>On iki voltluk kaynakla şarjda bir saniyede gerilim <span class="inline-math">$12(1-e^{-1})=7{,}585\ \text{V}$</span> olur.</li>
    <li>Yüzde 99,3 seviyesi <span class="inline-math">$5\tau=5{,}00\ \text{s}$</span>’de yakalanır; bu anda gerilim <span class="inline-math">$11{,}92\ \text{V}$</span>’tur.</li>
    <li>Başlangıç akımı <span class="inline-math">$12/10^4=1{,}20\ \text{mA}$</span>, bir zaman sabiti sonra <span class="inline-math">$0{,}441\ \text{mA}$</span>’e düşer.</li>
  </ol>
</div>

<h3>İndüktör: akımın manyetik ataleti</h3>
<p>İndüktör, sarımlı bir telin çevresinde manyetik alan depolar. Gerilimi akımın değişim hızıyla orantılıdır: <span class="inline-math">$v_L=L\,di/dt$</span>. Bu nedenle bobin akımı ani sıçrayamaz; akımını aniden kesmek yüksek gerilim darbesi doğurur. RL devresinde zaman sabiti <span class="inline-math">$\tau=L/R$</span>’dir ve akım aynı üstel yasayla hedef değerine yaklaşır. Bobinde depolanan enerji <span class="inline-math">$\frac12LI^2$</span>’dir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — RL devresi ve koruma diyodu</h4>
  <ol>
    <li>Yüz milihenri ve on ohm: <span class="inline-math">$\tau=L/R=0{,}1/10=10\ \text{ms}$</span>.</li>
    <li>On iki voltluk kaynakla kararlı akım <span class="inline-math">$I=12/10=1{,}2\ \text{A}$</span>, bir zaman sabiti sonra <span class="inline-math">$1{,}2\cdot0{,}632=0{,}758\ \text{A}$</span>.</li>
    <li>Kararlı durumda depolanan enerji: <span class="inline-math">$\frac12\cdot0{,}1\cdot1{,}2^2=72\ \text{mJ}$</span>.</li>
    <li>Akımı bir milisaniyede kesmek istersek ortalama gerilim <span class="inline-math">$L\,\Delta i/\Delta t=0{,}1\cdot1{,}2/0{,}001=120\ \text{V}$</span> olur; anahtarı korumak için paralel bir serbest geçiş (flyback) diyodu koyulur.</li>
  </ol>
</div>

<h3>Frekans alanı: reaktans ve empedans</h3>
<p>Sinüzoidal kararlı durumda türev ve integral işlemleri karmaşık empedansla çarpmaya dönüşür: <span class="inline-math">$Z_C=1/(j\omega C)$</span> ve <span class="inline-math">$Z_L=j\omega L$</span>. Kondansatörün reaktansı frekansla ters, indüktörünki doğru orantılıdır. Bir RC alçak geçiren devrede kesim frekansı <span class="inline-math">$f_c=1/(2\pi RC)$</span> olup burada kazanç eksi üç desibele düşer ve faz eksi 45 derece kayar. İlk derece bir filtre kesimden sonra her on kat frekansta yirmi desibel zayıflatır.</p>

<div class="worked">
  <h4>Çözümlü örnek 4 — Empedans ve kesim frekansı</h4>
  <ol>
    <li>Yüz mikrofaradlık kondansatörün elli hertzde reaktansı: <span class="inline-math">$X_C=1/(2\pi\cdot50\cdot100\times10^{-6})=31{,}83\ \Omega$</span>.</li>
    <li>On milihenrilik bobinin bir kilohertzde reaktansı: <span class="inline-math">$X_L=2\pi\cdot1000\cdot0{,}01=62{,}83\ \Omega$</span>.</li>
    <li>Bir kiloohm ve yüz nanofaradlık RC filtrenin kesim frekansı: <span class="inline-math">$f_c=1/(2\pi\cdot1000\cdot100\times10^{-9})=1{,}592\ \text{kHz}$</span>.</li>
    <li>Yirmi kilohertzde bu filtre kesimin <span class="inline-math">$12{,}57$</span> katı frekanstadır; kazanç <span class="inline-math">$-10\log_{10}(1+12{,}57^2)\approx-22\ \text{dB}$</span>’dir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Kondansatörü “DC’de sonsuz direnç, AC’de kısa devre” diye ezberleyip her frekansta kısa devre sanmak; gerçekte reaktans frekansa bağlıdır ve eşdeğer seri direnç (ESR) ile eşdeğer seri endüktans (ESL) yüksek frekansta belirleyici olur. Elektrolitik kondansatörü ters gerilimle çalıştırmak veya anma gerilimine çok yakın kullanmak dielektriği bozar; patlama ve yangın riski doğurur. Bobin akımını diyotsuz kesmek ise anahtarı ve yalıtımı deler.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Osiloskopla RC eğrisi ölçerken probun giriş kapasitesi (10× probla yaklaşık 12 pF) kondansatöre paralel eklenir; yüz nanofarad mertebesinde bu ihmal edilebilir, ama piko farad mertebesindeki devrelerde ölçümün kendisi devreyi değiştirir. Zaman sabitini ölçmenin en sağlam yolu, eğrinin yüzde 10 ile yüzde 90 noktaları arasındaki süreyi <span class="inline-math">$2{,}2\tau$</span>’ye bölmektir. Yüksek Q’lu LC devrelerinde ise probun toprak kablosu döngü endüktansı ekleyip rezonansı kaydırır; kısa yaylı prob ucu kullanılır.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> MIT OCW 6.002 <em>Circuits and Electronics</em> ders notları; Sedra &amp; Smith, <em>Microelectronic Circuits</em> (8. baskı) Bölüm 1; IEC 60384-1 sabit kondansatörler standardı; EIA-198 seramik dielektrik sınıfları (C0G/NP0, X7R, Y5V); Coilcraft ve TDK uygulama notları bobin doyum akımı ve ESR/ESL ölçümleri.</p>
`;
