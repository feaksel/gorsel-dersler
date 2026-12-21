export default String.raw`
<h3>PWM’in zaman ve frekans dünyası</h3>
<p>Sabit periyotlu bir darbe dizisinde anahtarın iletim süresi <span class="inline-math">$t_{\text{on}}=D T_s$</span>, kesim süresi <span class="inline-math">$(1-D)T_s$</span>’dir. Anahtar düğümünün ortalama gerilimi doğrudan görev oranıyla ölçeklenir:</p>
<div class="fcard">
  <span class="flabel">ORTALAMA VE HARMONİKLER</span>
  <div class="fmath">$$\overline{v_{sw}}=D\,V_{\text{in}},\qquad v_{sw}(t)=D V_{\text{in}}+\sum_{n=1}^{\infty}\frac{2V_{\text{in}}}{n\pi}\sin(n\pi D)\cos(2\pi n f_{\text{sw}} t)$$</div>
  <p>Harmonikler anahtarlama frekansının tam katlarında ve <span class="inline-math">$\sin(n\pi D)/n$</span> zarfıyla düşer. <span class="inline-math">$D=0{,}5$</span>’te çift harmonikler kaybolur. Bu nedenle PWM sinyalini filtrelemek, taşıyıcı frekansını ve bant genişliğini bilmeyi gerektirir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Zamanlama ve ölü zaman etkisi</h4>
  <ol>
    <li>400 V baradan 100 V çıkış hedefi: <span class="inline-math">$D=100/400=0{,}25$</span>. <span class="inline-math">$f_{\text{sw}}=200\ \mathrm{kHz}$</span> için <span class="inline-math">$T_s=5\ \mu\mathrm{s}$</span>, iletim süresi <span class="inline-math">$t_{\text{on}}=1{,}25\ \mu\mathrm{s}$</span>.</li>
    <li>Yarım köprüde her geçişte <span class="inline-math">$t_d=100\ \mathrm{ns}$</span> ölü zaman varsa, etkin üst darbe süresi <span class="inline-math">$1{,}25-0{,}1=1{,}15\ \mu\mathrm{s}$</span>’ye düşer (alt darbe de kendi ölü zamanını kaybeder, akım yönüne göre gövde diyodu iletir).</li>
    <li>Etkin görev oranı kaybı yaklaşık <span class="inline-math">$\Delta D \approx t_d f_{\text{sw}} = 0{,}1\,\mu\mathrm{s}\times200\ \mathrm{kHz}=0{,}02$</span>; bu <span class="inline-math">$\%8$</span>’lik bir hata demektir (<span class="inline-math">$0{,}02/0{,}25$</span>).</li>
    <li>Çözüm: ölü zamanı ihtiyaç kadar küçültmek ve/veya komut gerilimine akım yönüne bağlı ölü zaman telafisi eklemek. 20 kHz’de aynı ölü zamanın etkisi 10 kat daha azdır.</li>
  </ol>
</div>

<h3>Sinüzoidal PWM ve modülasyon indeksi</h3>
<p>SPWM’de referans <span class="inline-math">$v_{\text{ref}}(t)=m_a V_{\text{tri}}\sin(\omega_1 t)$</span>, taşıyıcı ise <span class="inline-math">$V_{\text{tri}}$</span> genlikli üçgen dalgadır. <span class="inline-math">$m_a\le1$</span> doğrusal bölgede çıkışın temel bileşeni referansla orantılıdır: tam köprüde tepe değeri <span class="inline-math">$m_a V_{\text{dc}}$</span>, yarım köprüde <span class="inline-math">$m_a V_{\text{dc}}/2$</span>. Harmonikler taşıyıcı frekansı <span class="inline-math">$f_c$</span> ve yan bantlarında (<span class="inline-math">$k f_c \pm n f_1$</span>) kümelenir. Modülasyon indeksi birden büyük olduğunda aşırı modülasyon başlar; temel bileşen doygunlaşır ve düşük mertebeli harmonikler hızla yükselir.</p>

<h3>Gerilim modu ve akım modu kontrol</h3>
<p><strong>Gerilim modu:</strong> hata yükselteci <span class="inline-math">$v_c=H(s)(V_{\text{ref}}-V_o)$</span> üretir; PWM karşılaştırıcısı <span class="inline-math">$v_c$</span> ile taşıyıcıyı karşılaştırarak <span class="inline-math">$D$</span>’yi belirler. Buck’ın LC filtresi ikinci dereceden bir kutup çifti oluşturur; <span class="inline-math">$D=0{,}5$</span>’te ölçeklenmeyen karmaşık kutuplar fazı hızla <span class="inline-math">$-180^\circ$</span>’ye çeker. <strong>Akım modu:</strong> anahtar akımı ölçülür ve her periyotta tepe değeri <span class="inline-math">$v_c$</span>’ye ulaştığında darbe kesilir. Böylece güç katı bir akım kaynağı gibi davranır; çıkış LC’sinin ikinci kutbu kontrol döngüsünden silinir.</p>

<div class="fcard">
  <span class="flabel">TEPE AKIM MODU · EĞİM TELAFİSİ</span>
  <div class="fmath">$$m_1=\frac{V_{\text{in}}-V_{\text{out}}}{L},\qquad m_2=\frac{V_{\text{out}}}{L},\qquad m_a>\frac{m_2-m_1}{2}\ \text{(DCM hariç, tüm D için); güvenli seçim } m_a\approx\frac{m_2}{2}$$</div>
  <p>Eğim telafisi, kontrol geriliminden çıkarılan/eklenen yapay bir rampadır. <span class="inline-math">$D>0{,}5$</span> olduğunda indüktör akımının kesim eğimi <span class="inline-math">$m_2$</span> başlangıç eğiminden büyüktür; telafi olmadan bozulma her periyotta büyür ve <span class="inline-math">$f_{\text{sw}}/2$</span>’de alt harmonik salınım doğar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 48 V’tan 36 V’a tepe akım modunda eğim telafisi</h4>
  <ol>
    <li><span class="inline-math">$D=36/48=0{,}75$</span>, <span class="inline-math">$L=10\ \mu\mathrm{H}$</span>.</li>
    <li>İletim eğimi: <span class="inline-math">$m_1=(48-36)/10\,\mu\mathrm{H}=12/10^{-5}=1{,}2\times10^6\ \mathrm{A/s}=1{,}2\ \mathrm{A}/\mu\mathrm{s}$</span>.</li>
    <li>Kesim eğimi: <span class="inline-math">$m_2=36/10\,\mu\mathrm{H}=3{,}6\times10^6\ \mathrm{A/s}=3{,}6\ \mathrm{A}/\mu\mathrm{s}$</span>.</li>
    <li>Gerekli en küçük telafi eğimi: <span class="inline-math">$m_a>(m_2-m_1)/2=(3{,}6-1{,}2)/2=1{,}2\ \mathrm{A}/\mu\mathrm{s}$</span>. Güvenli tasarım için <span class="inline-math">$m_a\approx m_2/2=1{,}8\ \mathrm{A}/\mu\mathrm{s}$</span> seçilir.</li>
    <li>Bu rampa, osilasyon eğimine uygun bir direnç-kondansatör veya dijital ramp ile PWM karşılaştırıcısına eklenir; aşırı telafi ise akım döngüsü kazancını ve yanıtı yavaşlatır.</li>
  </ol>
</div>

<h3>Geri besleme: kutuplar, sıfırlar ve faz payı</h3>
<div class="fcard">
  <span class="flabel">BUCK GÜÇ KATI · KÜÇÜK İŞARET</span>
  <div class="fmath">$$\omega_0=\frac{1}{\sqrt{LC}},\qquad Q\approx R\sqrt{\frac{C}{L}},\qquad \omega_{\text{esr}}=\frac{1}{R_C C},\qquad \omega_{\text{RHPZ}}\approx\frac{R(1-D)^2}{L}\ \text{(boost/buck-boost)}$$</div>
  <p>Buck’ta LC çift kutbu <span class="inline-math">$-180^\circ$</span> faz kaydırır; ESR sıfırı fazı <span class="inline-math">$+90^\circ$</span> yükseltir. Tip III kompanzatör iki sıfır ve üç kutup ile bu kaybı karşılar. Hedef: kesişim frekansı <span class="inline-math">$f_c \lesssim f_{\text{sw}}/10$</span>, faz payı <span class="inline-math">$45^\circ\text{–}60^\circ$</span>, kazanç payı <span class="inline-math">$\ge 6\text{–}10\ \mathrm{dB}$</span>.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — LC kutbu, ESR sıfırı ve kesişim seçimi</h4>
  <ol>
    <li><span class="inline-math">$L=10\ \mu\mathrm{H}$</span>, <span class="inline-math">$C=470\ \mu\mathrm{F}$</span>: <span class="inline-math">$LC=4{,}7\times10^{-9}\ \mathrm{s^2}$</span>, <span class="inline-math">$\sqrt{LC}=6{,}86\times10^{-5}\ \mathrm{s}$</span>, <span class="inline-math">$f_0=1/(2\pi\times6{,}86\times10^{-5})=2{,}32\ \mathrm{kHz}$</span>.</li>
    <li>ESR <span class="inline-math">$R_C=20\ \mathrm{m\Omega}$</span>: <span class="inline-math">$f_{\text{esr}}=1/(2\pi\times0{,}02\times470\times10^{-6})=16{,}9\ \mathrm{kHz}$</span>.</li>
    <li><span class="inline-math">$f_{\text{sw}}=200\ \mathrm{kHz}$</span> için <span class="inline-math">$f_c=20\ \mathrm{kHz}$</span> seçilirse kesişim ESR sıfırının biraz üzerindedir; kompanzatörün sıfırları <span class="inline-math">$f_0$</span> çevresine yerleştirilerek faz payı <span class="inline-math">$>50^\circ$</span>’ye çıkarılır.</li>
    <li>Yük <span class="inline-math">$R=2{,}4\ \Omega$</span> (12 V / 5 A) için <span class="inline-math">$Q\approx R\sqrt{C/L}=2{,}4\sqrt{470\times10^{-6}/10^{-5}}=2{,}4\times6{,}86=16{,}5$</span>. Yüksek Q, rezonans tepe noktasını sivri yapar; kompanzatör bu tepeyi bastırmalıdır. Yük azaldıkça Q düşer, döngü daha kolay kararlı olur (akım modunda ise durum farklıdır).</li>
  </ol>
</div>

<h3>Dijital kontrolün getirdiği gecikme</h3>
<p>DSP/FPGA tabanlı bir denetleyicide akım örneklemesi PWM darbesinin ortasına (gürültüsüz an) senkronize edilir. Hesaplanan yeni görev oranı ise bir sonraki periyotta uygulanır. Bu “örnekle → hesapla → güncelle” zinciri, döngüye ortalama <span class="inline-math">$1{,}5T_s$</span> civarında faz gecikmesi ekler: <span class="inline-math">$\Delta\varphi = 360^\circ\cdot f_c\cdot t_{\text{gecikme}}$</span>. Örneğin <span class="inline-math">$f_{\text{sw}}=200\ \mathrm{kHz}$</span>’de <span class="inline-math">$1{,}5T_s=7{,}5\ \mu\mathrm{s}$</span>; <span class="inline-math">$f_c=20\ \mathrm{kHz}$</span>’de bu <span class="inline-math">$54^\circ$</span> faz kaybı demektir. Bu yüzden yüksek anahtarlama frekansında ya örnekleme gecikmesi azaltılır (PWM’nin hemen başında örnekleme, çift güncelleme) ya da daha yüksek bant genişlikli bir kompanzatör/öngörülü kontrol kullanılır.</p>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Akım modu kontrolde eğim telafisini “her durumda %50 rampa” diye ezberlemek veya yanlış işaretle eklemek. Telafi miktarı ve yönü, <span class="inline-math">$D>0{,}5$</span> bölgesinde alt harmonik salınımı bastıracak şekilde seçilmelidir; ayrıca iletim başlangıcındaki anahtar açılış sıçraması (leading-edge spike) ölçülmeden önce akım sinyali körleme (blanking) süresiyle maskelenmelidir. Döngü analizinde ise ölçüm enjeksiyon noktasını rastgele seçmek sonucu bozar: gerilim modunda çıkıştan geri besleme empedansı üzerinden, akım modunda ise ölçülen akım döngüsü kırılarak yapılmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir dönüştürücünün kontrol döngüsünü osiloskopta adım yanıtıyla test etmek (yük sıçraması, referans sıçraması) en güvenilir ilk adımdır: aşırı salınım, yavaş toparlanma veya sürekli salınım faz payının yetersiz olduğunu gösterir. Bode eğrisi ölçümünde izolasyon trafosu veya frekans yanıtı analizörü kullanın; sinyal enjeksiyonunu güç katına zarar vermeyecek seviyede tutun. Yüksek gerilimli DC barada prob toprağını ve diferansiyel ölçüm bağlantılarını çift kontrol edin.
</div>
`;
