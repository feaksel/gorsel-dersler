export default String.raw`
<h3>Güç bütünlüğü: yongaya temiz enerji taşımak</h3>
<p>Bir yonga her saat çevriminde akımını aniden değiştirir; bu değişim ne kadar hızlıysa güç yolunun empedansı o kadar önemli hâle gelir. <strong>Güç dağıtım ağı</strong> (PDN — Power Distribution Network), gerilim regülatörünün çıkışından başlayıp toplu kondansatörler, PCB güç/toprak düzlemleri, via’lar, decoupling kondansatörleri ve yonganın pedlerinden geçerek çekirdeğe ulaşan tüm pasif yapıdır. Doğru zihinsel model, PDN’i ideal bir tel değil, <em>frekansa bağlı empedansı olan bir devre</em> olarak görmektir.</p>

<div class="fcard">
  <span class="flabel">HEDEF EMPEDANS</span>
  <div class="fmath">$$Z_{\text{hedef}} = \frac{\Delta V_{\text{izin}}}{\Delta I_{\text{basamak}}},\qquad \Delta V_{\text{izin}} = V\cdot (\%\text{ tolerans})$$</div>
  <p>PDN’in yonganın gördüğü empedansı, yükün akım çektiği tüm frekans aralığında <span class="inline-math">$Z_{\text{hedef}}$</span>’in altında kalmalıdır. Tipik olarak çekirdek geriliminin ±%3–5’i dalgalanma bütçesi ayrılır; gerilim düşükken aynı mutlak akım basamağı daha düşük hedef empedans ister.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 1,0 V çekirdek için hedef empedans</h4>
  <ol>
    <li>Çekirdek gerilimi <span class="inline-math">$V = 1{,}00\;\text{V}$</span>, izin verilen toplam dalgalanma %5 → <span class="inline-math">$\Delta V = 50\;\text{mV}$</span>.</li>
    <li>Yonga anlık olarak <span class="inline-math">$\Delta I = 10\;\text{A}$</span> basamak çekiyor: <span class="inline-math">$Z_{\text{hedef}} = 0{,}050/10 = 5\;\text{m}\Omega$</span>.</li>
    <li>Aynı kartta 3,3 V bir G/Ç rayı için %3 tolerans ve 2 A basamak: <span class="inline-math">$Z_{\text{hedef}} = (3{,}3\times0{,}03)/2 \approx 49{,}5\;\text{m}\Omega$</span>. Düşük gerilimli çekirdek rayları bu yüzden en sıkı hedefe sahiptir.</li>
    <li>Hedef empedans DC’de kablo/iz direnciyle, orta frekansta kondansatör ESR/ESL’siyle, yüksek frekansta düzlem kapasitansı ve yonga üstü kapasitansla sağlanır.</li>
  </ol>
</div>

<h3>Gerçek kondansatör: C, ESR ve ESL</h3>
<p>Bir decoupling kondansatörü ideal bir kapasite değil; seri direnç (<strong>ESR</strong>) ve seri endüktans (<strong>ESL</strong>) ile birlikte üç elemanlı bir devredir. Empedansı frekansla azalır, kendi kendine rezonans frekansında (SRF) yalnızca ESR’ye iner, sonra endüktif olarak yükselir:</p>

<div class="fcard">
  <span class="flabel">KONDANSATÖR EMPEDANSI VE SRF</span>
  <div class="fmath">$$Z(f) = \text{ESR} + j\!\left(2\pi f\,\text{ESL} - \frac{1}{2\pi f\,C}\right),\qquad f_{\text{SRF}} = \frac{1}{2\pi\sqrt{\text{ESL}\cdot C}}$$</div>
  <p>SRF’nin altında kapasitif, üstünde endüktiftir. Bu nedenle farklı değerlerde kondansatörler paralel kullanılır: küçük değer yüksek frekansa, büyük değer alçak frekansa hizmet eder. Ne var ki iki kondansatörün paralel birleşimi ESR ve ESL farklılığı nedeniyle arada bir <em>anti-rezonans</em> tepesi oluşturabilir; bu tepe hedef empedansı aşmamalıdır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: 100 nF ve 10 µF kondansatörlerin SRF’si</h4>
  <ol>
    <li>0402 100 nF seramik: <span class="inline-math">$C = 100\;\text{nF}$</span>, tipik <span class="inline-math">$\text{ESL} = 0{,}5\;\text{nH}$</span>, <span class="inline-math">$\text{ESR} = 10\;\text{m}\Omega$</span>. <span class="inline-math">$f_{\text{SRF}} = 1/(2\pi\sqrt{0{,}5\times10^{-9}\times100\times10^{-9}}) = 1/(2\pi\times7{,}07\times10^{-9}) \approx 22{,}5\;\text{MHz}$</span>.</li>
    <li>0805 10 µF: <span class="inline-math">$\text{ESL} = 1{,}0\;\text{nH}$</span>, <span class="inline-math">$\text{ESR} = 15\;\text{m}\Omega$</span>, <span class="inline-math">$C = 10\;\mu\text{F}$</span>. <span class="inline-math">$f_{\text{SRF}} = 1/(2\pi\sqrt{10^{-9}\times10^{-5}}) = 1/(2\pi\times10^{-7}) \approx 1{,}59\;\text{MHz}$</span>.</li>
    <li>100 MHz’de 100 nF için reaktif kısım <span class="inline-math">$X = 2\pi\times10^8\times0{,}5\times10^{-9} - 1/(2\pi\times10^8\times10^{-7}) = 0{,}3142 - 0{,}0159 = 0{,}298\;\Omega$</span>; ESR 10 mΩ ile <span class="inline-math">$|Z| \approx 0{,}298\;\Omega$</span>. Aynı noktada 10 µF’ın reaktif kısmı ≈ 0,628 Ω; ikisi paralel ≈ 0,202 Ω. Bu, 5 mΩ hedefinin çok üzerindedir! 100 MHz’de asıl işi düzlem kapasitansı, paket ve çok daha küçük ESL’li kondansatörler yapar.</li>
    <li>Bu yüzden 100 nF’ın ESL’si 0,2 nH’ye indirilirse 100 MHz’de reaktif kısım <span class="inline-math">$0{,}1257 - 0{,}0159 = 0{,}1098\;\Omega$</span>, ESR ile birlikte <span class="inline-math">$|Z| \approx 0{,}110\;\Omega$</span> olur; via ve ped endüktansını da hesaba katmak için toplam döngü endüktansı (kondansatör ESL + via + ped) kullanılır.</li>
  </ol>
</div>

<h3>Zaman ölçeğine göre iş bölümü</h3>
<p>Yonga 10 A’lik basamağı 100 ps içinde çektiğinde regülatörün tepki süresi (tipik onlarca mikrosaniye) yanıt veremez. Bu boşluğu katmanlı bir enerji deposu doldurur: nanosaatlerde yonga üstü kapasitans ve paket, onlarca nanosaniyede yonganın hemen yanındaki seramik kondansatörler, yüz nanosaniyeden mikrosaniyelere kadar toplu (bulk) kondansatörler, daha uzun sürelerde ise regülatör devreye girer. Bir kondansatörün tg süresinde sağlayabildiği gerilim düşümü basitçe:</p>

<div class="fcard">
  <span class="flabel">KONDANSATÖR BOŞALMASI</span>
  <div class="fmath">$$\Delta V = \frac{I\,\Delta t}{C},\qquad C_{\text{gerekli}} = \frac{I\,\Delta t}{\Delta V_{\text{izin}}}$$</div>
  <p>100 nF’lık bir kondansatör 10 A akımı yalnızca <span class="inline-math">$\Delta t = C\Delta V/I = 100\times10^{-9}\times0{,}05/10 = 0{,}5\;\text{ns}$</span> boyunca 50 mV sınırı içinde besleyebilir; 10 µF için bu süre 50 µs’ye çıkar. İşte toplu kondansatörlerin neden yüz mikrofarad mertebesinde olduğu buradan görülür.</p>
</div>

<h3>Ferrit boncuk, LDO ve güç ağacı</h3>
<p>Güç ağacı, ana girişten yongaların ihtiyaç duyduğu raylara inen hiyerarşik dönüştürme planıdır. Ana düşüşler yüksek verimli anahtarlamalı regülatörlerle (buck), hassas analog/saat rayları ise düşük gürültülü doğrusal regülatörlerle (LDO) yapılır. <strong>Ferrit boncuk</strong>, DC direnci düşük (onlarca mΩ) fakat yüksek frekansta kayıplı empedansı yüzlerce ohm’a çıkan bir malzemedir; güç hattına seri konarak yüksek frekans gürültüsünü ısıya çevirir. Yalnız başına bir ferrit boncuk güçlü bir filtre değildir: çıkışına ve girişine konan kondansatörlerle birlikte alçak geçiren filtre oluşturur.</p>

<div class="fcard">
  <span class="flabel">LC FİLTRE KESİM FREKANSI</span>
  <div class="fmath">$$f_c = \frac{1}{2\pi\sqrt{L\,C}},\qquad \text{PSRR}_{\text{dB}} = 20\log_{10}\!\left(\frac{\Delta V_{\text{giriş}}}{\Delta V_{\text{çıkış}}}\right)$$</div>
  <p>Örneğin 1 µH endüktans ve 100 nF kapasitans <span class="inline-math">$f_c = 1/(2\pi\sqrt{10^{-6}\times10^{-7}}) \approx 503\;\text{kHz}$</span> verir; kesim frekansının iki katı ötesinde her oktavda 12 dB zayıflama sağlar. Ferrit boncuklu filtrede endüktans frekansla kayıplı empedansa dönüştüğü için gürültü ısıya çevrilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: LDO ısı tasarımı</h4>
  <ol>
    <li>5 V girişten 3,3 V / 300 mA veren bir LDO düşünün. Güç kaybı <span class="inline-math">$P = (5 - 3{,}3)\times0{,}3 = 0{,}51\;\text{W}$</span>.</li>
    <li>SOT-23-5 kılıfın birleşim-ortam termal direnci <span class="inline-math">$\theta_{ja} \approx 200\;\text{K/W}$</span> ise sıcaklık artışı <span class="inline-math">$200\times0{,}51 = 102\,^\circ\text{C}$</span>; 40 °C ortamda birleşim 142 °C’ye çıkar, izin sınırını (125 °C) aşar.</li>
    <li>Daha büyük kılıf + geniş bakır alanla <span class="inline-math">$\theta_{ja} \approx 50\;\text{K/W}$</span>: artış 25,5 °C, birleşim 65,5 °C — güvenli. Alternatif olarak 3,3 V’u buck ile üretip LDO’yu düşük akımlı hassas dala ayırmak da kaybı azaltır.</li>
    <li>Sonuç: LDO seçimi yalnızca PSRR ve gürültü değil, gerilim farkı × akım ısı bütçesi problemidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: Kondansatörü koyup yerleşimi unutmak.</strong> 100 nF’lık kondansatörü yonganın 5 cm uzağına koyup ince bir izle bağlamak, ESL’yi birkaç nanohenry’ye çıkarır ve kondansatörün etkin SRF’sini birkaç MHz’ye düşürür. Decoupling’de değer seçimi kadar hatta daha önemlisi <strong>yerleşimdir</strong>: kondansatör güç pininin hemen yanında, toprak viası kısa ve geniş, bağlantı döngüsü en küçük olmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bring-up’ta ray dalgalanmasını ölçerken probun toprak timsahını uzun tutmak, gördüğünüz 50–100 mV tepelerin çoğunu kendiniz üretir. Yaylı toprak ucuyla kondansatör pedlerine doğrudan temas edin, osiloskobu AC kuplaja alın ve bant genişliğini (ör. 20 MHz) sınırlayın. Ölçtüğünüz dalgalanmanın yüksek frekans bileşeni hedef empedans eğrisinin hangi bölgesine denk geliyorsa (seramik mi, düzlem mi) iyileştirmeyi o bölgeye yapın.
</div>
`;
