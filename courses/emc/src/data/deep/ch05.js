export default String.raw`
<h3>Filtre: gürültüyü sınırda durdurmak</h3>
<p>Filtre, istenmeyen frekansları geçirmeden istenen sinyali korur. EMC filtresinin başarımı <strong>ekleme kaybı (insertion loss)</strong> ile ölçülür:</p>
$$ IL[\text{dB}] = 20\log_{10}\frac{V_{\text{filtresiz}}}{V_{\text{filtreli}}} $$
<p>20 dB ekleme kaybı gürültü gerilimini 10 kat, 40 dB 100 kat azaltır. Etkili bir filtre gürültünün cihazın dışına çıktığı ya da içeri girdiği sınırda — kutu girişinde — bulunur. Filtre konektörden uzaktaysa aradaki kablolar gürültüyü yeniden anten gibi yayar. Ayrıca filtrenin giriş ve çıkış kabloları birbirine yaklaşırsa gürültü filtreyi kuplajla atlar.</p>

<h3>Mertebe, eğim ve rezonans</h3>
<p>Pasif alçak geçiren filtrelerin kesim sonrası eğimi mertebeyle artar: 1. mertebe $-20$, 2. mertebe $-40$, 3. mertebe $-60\ \text{dB/dekad}$. İkinci mertebe bir LC filtresinin köşe frekansı ve genlik yanıtı:</p>
$$ f_0 = \frac{1}{2\pi\sqrt{LC}}, \qquad |H(f)| = \frac{1}{\sqrt{\left(1-(f/f_0)^2\right)^2 + \left(\frac{f}{Q f_0}\right)^2}} $$
<p>Burada $Q$ kalite faktörüdür. $Q$ yüksekse filtre köşe frekansında gürültüyü yükseltebilir: rezonansta $|H| = Q$ olduğundan $Q = 4$ için 12 dB kazanç (yani 12 dB amplifikasyon) oluşur. Bu yüzden LC filtrelerde sönümleme direnci veya kayıplı ferrit kullanmak gerekir. Ayrıca gerçek kapasitörlerin eşdeğer seri endüktansı (ESL) ve direnci (ESR), yüksek frekansta filtrenin davranışını tamamen değiştirir.</p>

<div class="worked">
  <h4>Çözümleme 1 — LC filtrenin köşe frekansı ve bastırması</h4>
  <ol>
    <li>$L = 100\ \mu\text{H}$, $C = 100\ \text{nF}$ seçilsin: $LC = 10^{-4}\times10^{-7} = 10^{-11}$.</li>
    <li>$f_0 = 1/(2\pi\sqrt{10^{-11}}) = 1/(2\pi\times3{,}162\times10^{-6}) \approx 50{,}3\ \text{kHz}$.</li>
    <li>$f = 1\ \text{MHz}$’de $r = f/f_0 \approx 19{,}9$. $Q = 1{,}5$ için $|H| \approx 1/\sqrt{(1-r^2)^2+(r/Q)^2} \approx 1/395$.</li>
    <li>$IL = -20\log_{10}|H| \approx 51{,}9\ \text{dB}$; asimptotik kural $40\log_{10}(19{,}9) \approx 52{,}0\ \text{dB}$ ile uyumludur.</li>
    <li>Aynı filtre 10 MHz’de teorik olarak yaklaşık 92 dB verir; pratikte parazitik kapasite ve endüktans nedeniyle 60–80 dB civarında doyabilir.</li>
  </ol>
</div>

<h3>Ortak mod ve diferansiyel mod filtreleri</h3>
<p>Ortak mod ve diferansiyel mod gürültü farklı filtreler ister. <strong>Ortak mod şok bobininde</strong> iki sargı aynı çekirdeğe sarılır: diferansiyel akımın manyetik akıları birbirini götürürken ortak mod akımın akıları toplanır. Böylece ortak mod akım yüksek bir endüktansla karşılaşır (örneğin 1 mH), diferansiyel sinyal ise yalnızca küçük kaçak endüktansı (tipik olarak %1 mertebesinde) görür. <strong>X kapasiteleri</strong> hatlar arasına (L–N) bağlanır ve diferansiyel modu süzer; <strong>Y kapasiteleri</strong> hatlardan toprağa bağlanır ve ortak mod akımı şasiye drene eder. Y kapasiteleri şebeke frekansında kaçak akım oluşturur; değerleri güvenlik standardının kaçak akım ve yalıtım sınırlarına göre belirlenir (tipik olarak birkaç nanofarad).</p>

<h3>Ferrit boncuk: kayıplı seri empedans</h3>
<p>Ferrit boncuk, hedef frekansın üzerinde dirençli bileşeni baskın hale gelen küçük bir ferrit elemandır. 50 Ω’luk bir sistemde seri bağlı $|Z|$ empedansının ekleme kaybı yaklaşık</p>
$$ IL[\text{dB}] \approx 20\log_{10}\left(1 + \frac{|Z|}{Z_{\text{sistem}}}\right) $$
<p>ile hesaplanır. Örneğin 100 MHz’de 600 Ω empedanslı bir boncuk 50 Ω sistemde $20\log_{10}(1+600/50) = 20\log_{10}13 \approx 22{,}3\ \text{dB}$ sağlar. Gerçek uygulamada boncuğun yeri, hattın empedansı ve parazitik kapasiteler sonucu değiştirir; bu yüzden ölçümle doğrulanır. Ferrit seçerken hedef frekanstaki empedans eğrisine, anma akımına, sıcaklığa ve doyum riskine bakılır.</p>

<div class="worked">
  <h4>Çözümleme 2 — Ferrit boncuk ekleme kaybı</h4>
  <ol>
    <li>Boncuk 100 MHz’de 600 Ω, sistem empedansı 50 Ω: $IL = 20\log_{10}(1+12) \approx 22{,}3\ \text{dB}$.</li>
    <li>Aynı boncuk 30 MHz’de modelde yaklaşık 373 Ω ($R \approx 330\ \Omega$, $X \approx 173\ \Omega$) gösterir: $IL = 20\log_{10}(1+373/50) \approx 18{,}5\ \text{dB}$.</li>
    <li>1 GHz’de parazitik kapasite nedeniyle empedans düşerse ekleme kaybı azalır; bu yüzden boncuğun empedans eğrisi hedef bantta düz kalmalıdır.</li>
  </ol>
</div>

<h3>Pi filtre, feedthrough ve panel filtreleri</h3>
<p><strong>Pi filtre</strong> iki şönt kapasite arasına seri bir eleman koyar (C–L–C); 3. mertebe olduğundan kesim sonrası $-60\ \text{dB/dekad}$ eğim sağlar. <strong>Feedthrough kapasite</strong>, bir iletkeni çevreleyen metal gövdeyi doğrudan şasiye bağlayarak çok düşük endüktanslı bir dönüş yolu sunar. <strong>Panel filtresi</strong> kutu duvarına vidalanır; gövdesi şasiyle geniş temas eder, giriş ve çıkış iletkenleri ayrı taraftadır. Bütün bu yapılarda başarı, filtre elemanlarının kendisi kadar yerleşime de bağlıdır: kısa bacak, geniş toprak teması, giriş–çıkış ayrımı.</p>

<div class="worked">
  <h4>Çözümleme 3 — Pi filtrenin bastırması</h4>
  <ol>
    <li>Kesim frekansı $f_c = 80\ \text{kHz}$ olan 3. mertebe bir Pi filtrenin ideal yanıtı $IL \approx 10\log_{10}(1+(f/f_c)^6)$ ile modellenebilir.</li>
    <li>800 kHz’de $f/f_c = 10$: $IL \approx 10\log_{10}(1+10^6) \approx 60\ \text{dB}$.</li>
    <li>8 MHz’de $f/f_c = 100$: ideal 120 dB; pratik sınır 90 dB alınabilir. Parazitik kuplaj bu değeri daha da düşürebilir; bu yüzden giriş ve çıkış demetleri ayrılmalıdır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Filtreyi “kara kutu” gibi görüp yalnızca ekleme kaybı eğrisine bakmak. Filtrenin çalışması kaynak ve yük empedansına bağlıdır; yüksek empedanslı bir hatta seri LC filtresi rezonans yapıp gürültüyü yükseltebilir. Ayrıca Y kapasitelerini güvenlik sınırının üzerinde seçmek kaçak akımı artırır ve ürün güvenlik testinden geçmez. Filtre gövdesini uzun bir telle şasiye bağlamak da tüm kazancı silebilir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir filtre taktıktan sonra hem iletim hem ışıma ölçümünü yineleyin. Filtre bir modu bastırırken (örneğin diferansiyel) diğer modu (ortak mod) yükseltmiş olabilir veya gürültüyü başka bir kablo üzerinden dışarı itmiş olabilir. Ekleme kaybı ölçümünü mutlaka ürünün gerçek empedans ortamında yapın.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley — EMI filtreleri ve bileşen seçimi.</li>
  <li>CISPR 17 — pasif EMI filtrelerin ekleme kaybı ölçüm yöntemleri.</li>
  <li>IEC 60938 / IEC 60384 ilgili bölümleri — X ve Y kapasiteleri güvenlik sınıfları.</li>
</ul>
`;