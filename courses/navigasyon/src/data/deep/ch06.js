export default String.raw`
<h3>Uydu yörüngeleri ve takımyıldızlar</h3>
<p>GPS uyduları Dünya merkezinden yaklaşık $a=26\,560$ km yarıçaplı (yerden $\approx20\,200$ km yükseklikte) orta Dünya yörüngesinde (MEO) döner. Kepler’in üçüncü yasasından periyot $T=2\pi\sqrt{a^3/\mu}$ olur; $\mu=3{,}986004418\times10^{14}\ \text{m}^3/\text{s}^2$ alındığında $T\approx43\,080$ s $=11$ sa 58 dk, yani yarım yıldız günü bulunur. Yörünge hızı $v=\sqrt{\mu/a}\approx3{,}87$ km/s’dir. Altı yörünge düzlemi (55° eğim) ve her düzlemde dörtten fazla uydu ile tasarlanan takımyıldız, her gün aynı geometriyi tekrarlar.</p>
<p>Modern alıcılar GPS (L1 C/A, L2C, L5), Galileo (E1, E5a, E5b, E6), GLONASS (L1/L2, FDMA ve CDMA) ve BeiDou (B1C, B2a, B3I) sinyallerini birlikte işler. L1 1575,42 MHz, L2 1227,60 MHz, L5 1176,45 MHz’tir; dalga boyları $\lambda=c/f$ ile sırasıyla 19,03 cm, 24,42 cm ve 25,48 cm olur.</p>

<div class="fcard">
  <span class="flabel">SÖZDE MESAFE VE DOĞRUSALLAŞTIRMA</span>
  <div class="fmath">$$\rho_i=\|\mathbf s_i-\mathbf p\|+c\,\delta t_r+\varepsilon_i,\qquad
  \mathbf H_i=\left[-\frac{\mathbf s_i-\mathbf p}{\|\mathbf s_i-\mathbf p\|},\ 1\right],\qquad
  \Delta\mathbf x=(\mathbf H^{\mathsf T}\mathbf H)^{-1}\mathbf H^{\mathsf T}\Delta\boldsymbol\rho$$</div>
  <p>Burada $\mathbf s_i$ uydu konumu, $\mathbf p=[x,y,z]^{\mathsf T}$ alıcı konumu, $\delta t_r$ alıcı saat sapmasıdır. Dört uydu dört bilinmeyen (üç konum + saat) verir; doğrusal olmayan sistem Gauss-Newton yinelemesiyle çözülür. Ölçüm sayısı dörtten fazlaysa artık kareler toplamı en aza indirilir ve kovaryans $\sigma^2(\mathbf H^{\mathsf T}\mathbf H)^{-1}$ olur.</p>
</div>

<h3>Kod, taşıyıcı faz ve ölçüm hassasiyeti</h3>
<p>C/A kodu 1,023 Mchip/s hızında 1023 çipli bir PRN dizisidir; çip süresi $1/(1{,}023\times10^6)=977{,}5$ ns, buna karşılık gelen yol 293,05 m’dir. Alıcı kendi kopya kodunu kaydırarak korelasyon tepe noktasını bulur; tepe genişliği bir çip olduğundan kod ölçüm gürültüsü metre düzeyindedir. Taşıyıcı faz ise 1575,42 MHz sinüsün fazını ölçer; milimetre hassasiyetindedir fakat tam dalga sayısı $N$ bilinmez:</p>
<div class="fcard">
  <span class="flabel">TAŞIYICI FAZ GÖZLEMİ</span>
  <div class="fmath">$$\phi=\frac{\|\mathbf s-\mathbf p\|}{\lambda}+N+\frac{c\,\delta t}{\lambda}-\frac{I}{\lambda}+m+\epsilon$$</div>
  <p>İki alıcı ve iki uydu arasındaki çift fark (double difference) alıcı ve uydu saat hatalarını ve çoğu atmosferik gecikmeyi siler; geriye $N$ tamsayı belirsizliği ve küçük artıklar kalır. Bu yüzden RTK ve PPP gibi yöntemler taşıyıcı faz üzerine kuruludur.</p>
</div>

<h3>DOP ve hata kaynakları</h3>
<p>Kovaryans matrisi $\mathbf Q=(\mathbf H^{\mathsf T}\mathbf H)^{-1}$ ile verilir. Köşegen terimlerinden konum seyreltme çarpanları türetilir:</p>
<div class="fmath">$$\text{HDOP}=\sqrt{Q_{EE}+Q_{NN}},\quad \text{VDOP}=\sqrt{Q_{UU}},\quad \text{PDOP}=\sqrt{Q_{EE}+Q_{NN}+Q_{UU}},\quad \text{TDOP}=\sqrt{Q_{tt}},\quad \text{GDOP}=\sqrt{\operatorname{tr}\mathbf Q}$$</div>
<p>Konum kovaryansı $\sigma^2\mathbf Q$ olduğundan yatay standart sapma $\sigma_h=\text{UERE}\times\text{HDOP}$ olur. Uydular gökyüzüne yayıldığında DOP düşer; kümelenmiş uydularda aynı yöndeki ölçümler farklı yönleri ayırt edemez ve DOP büyür. Başlıca hata kaynakları: iyonosfer gecikmesi ($\propto1/f^2$, gündüz ve düşük elevasyonda $1$–$30$ m), troposfer ($2{,}3$ m zenit, ufukta $20+$ m), uydu yörünge/saat hataları ($0{,}5$–$2$ m), çoklu yol ($1$–$10$ m), alıcı gürültüsü ($0{,}3$–$1{,}5$ m). Çift frekanslı iyonosferden arındırılmış kombinasyon:</p>
<div class="fcard">
  <span class="flabel">İYONOSFERDEN ARINDIRILMIŞ KOMBİNASYON</span>
  <div class="fmath">$$\rho_{\text{IF}}=\frac{f_1^2\,\rho_1-f_2^2\,\rho_2}{f_1^2-f_2^2},\qquad I_1=I,\quad I_2=I\frac{f_1^2}{f_2^2}$$</div>
  <p>Bu kombinasyon iyonosfer terimini tamamen yok eder; bedeli kod gürültüsünün yaklaşık 3,5 kata (L1/L5 için) büyümesidir. Taşıyıcı fazda gürültü zaten milimetre olduğundan bu bedel önemsizdir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — GPS yörünge periyodu ve hızı</h4>
  <ol>
    <li>$a=6\,378+20\,200=26\,578$ km $=2{,}6578\times10^7$ m (tam değer 26 560 km).</li>
    <li>$T=2\pi\sqrt{a^3/\mu}=2\pi\sqrt{(2{,}656\times10^7)^3/(3{,}986\times10^{14})}\approx4{,}308\times10^4$ s $=11$ sa 58 dk.</li>
    <li>$v=\sqrt{\mu/a}\approx\sqrt{3{,}986\times10^{14}/2{,}656\times10^7}\approx3{,}874$ m/s $\approx3{,}87$ km/s.</li>
    <li>Yörünge periyodu yarım yıldız günü olduğundan uydu bir sonraki gün aynı saatte gökyüzünde yaklaşık aynı yerde görünür (4 dakika erken).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Örnek geometrinin DOP değerleri</h4>
  <ol>
    <li>Alıcı orijindeyken dört uydu yönü sırasıyla $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ ve $(-0{,}7,-0{,}7,0{,}7)$ birim vektörleriyle temsil edilsin (basitleştirilmiş örnek). $\mathbf H$ satırları $[-\mathbf u_i,1]$ olur.</li>
    <li>$\mathbf Q=(\mathbf H^{\mathsf T}\mathbf H)^{-1}$ hesaplanır; bu geometri için $\text{HDOP}\approx1{,}464$, $\text{VDOP}\approx1{,}592$, $\text{PDOP}\approx2{,}163$, $\text{TDOP}\approx0{,}897$, $\text{GDOP}\approx2{,}342$ elde edilir.</li>
    <li>UERE $=5$ m alınırsa yatay 1σ belirsizlik $5\times1{,}464=7{,}32$ m, düşey 1σ $5\times1{,}592=7{,}96$ m olur; yatay %95 çember yarıçapı yaklaşık $2{,}45\times7{,}32\approx17{,}9$ m’dir.</li>
    <li>Aynı uydular dar bir açıdan (örneğin hepsi kuzeydoğuda düşük elevasyonda) gelirse HDOP onlara, VDOP ise 50’lerin üzerine çıkar; çözüm matematiksel olarak mümkün olsa da pratikte kullanılamaz.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Işık hızı, çip ve taşıyıcı faz</h4>
  <ol>
    <li>$c=299\,792\,458$ m/s: $1\ \text{ms}\rightarrow299{,}79$ km, $1\ \mu\text{s}\rightarrow299{,}79$ m, $1\ \text{ns}\rightarrow29{,}98$ cm.</li>
    <li>Bir C/A çipi $1/(1{,}023\times10^6)=9{,}775\times10^{-7}$ s; yol $c\times9{,}775\times10^{-7}=293{,}05$ m. Kod gecikmesi 0,2 çip ölçülürse mesafe belirsizliği $\approx58{,}6$ m değil, korelasyon gürültüsüne bağlı olarak tipik $0{,}5$–$3$ m’dir (çok örnekli takip).</li>
    <li>L1 taşıyıcı dalga boyu $\lambda=299\,792\,458/1{,}57542\times10^9=0{,}19029$ m $=19{,}03$ cm. Ölçülen kesirli faz 0,37 çip ve tamsayı belirsizlik 1200 dalga ise toplam menzil $1200\times0{,}19029+0{,}37\times0{,}19029\approx228{,}36+0{,}07=228{,}43$ m’dir. $N$ yanlış çözülürse hata tam dalga katları ($\pm19$ cm) olur.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Daha fazla uydu her zaman daha iyi konum demektir” varsayımı yalnızca uydular iyi geometrideyse doğrudur; kötü geometride uydu eklemek DOP’u iyileştirmeyebilir. İkincisi, sözde mesafedeki saat sapması işaretini karıştırmak ($\rho=\|\mathbf s-\mathbf p\|+c\,\delta t_r$; alıcı saati ilerideyse ölçülen mesafe uzun çıkar). Üçüncüsü, HDOP ile VDOP’u toplayıp PDOP sanmak ($\text{PDOP}^2=\text{HDOP}^2+\text{VDOP}^2$). Dördüncüsü ise tek frekans iyonosfer düzeltmesini frekansın kendisiyle ters değil karesiyle ters orantılı olduğunu unutmaktır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> GNSS verisi toplarken her uydu için yükseklik açısı, C/N0 (dB-Hz) ve kullanılan frekansları kaydedin. Yansımalı ölçümler genellikle düşük C/N0 ve ani sıçramalarla kendini gösterir; elevasyon maskesini 5°–10°’nin altına indirmek gürültüyü artırır, 15°–20° ise kentsel kanyonlarda uydu sayısını kritik biçimde azaltır. Çözüm sonrası artıkların (residual) dağılımı sıfır ortalamalı ve C/N0’a bağlı olmalıdır; sistematik artık varsa iyonosfer/troposfer modeli veya saat hatası işareti kontrol edilmelidir.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>IS-GPS-200, <em>NAVSTAR GPS Space Segment/Navigation User Segment Interfaces</em>, güncel revizyon.</li>
  <li>European Union, <em>Galileo Open Service Signal-In-Space Interface Control Document (OS-SIS-ICD)</em>.</li>
  <li>P. Misra &amp; P. Enge, <em>Global Positioning System: Signals, Measurements, and Performance</em>, 2. baskı, Ganga-Jamuna Press, 2011.</li>
  <li>E. D. Kaplan &amp; C. J. Hegarty, <em>Understanding GPS/GNSS: Principles and Applications</em>, 3. baskı, Artech House, 2017.</li>
</ul>
`;
