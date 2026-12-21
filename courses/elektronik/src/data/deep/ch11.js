export default String.raw`
<h3>Güç dönüşümünün zinciri</h3>
<p>Bir elektronik cihazın güç kaynağı genellikle dört aşamadan geçer: şebeke gerilimini uygun seviyeye indiren <strong>trafo</strong>, AC’yi tek yönlü akıma çeviren <strong>doğrultucu</strong>, tepe aralarında enerji depolayan <strong>filtre kondansatörü</strong> ve çıkışı yükteki değişimlere rağmen sabit tutan <strong>regülatör</strong>. Bu zincirde her aşama kayıp üretir; verim, çıkış gücünün giriş gücüne oranıdır. Modern sistemlerde aradaki gerilim farkı büyükse lineer regülatör yerine anahtarlamalı dönüştürücü (buck, boost, buck-boost) tercih edilir.</p>

<div class="fcard">
  <span class="flabel">TRAFO VE DOĞRULTUCU</span>
  <div class="fmath">$$\frac{V_p}{V_s}=\frac{N_p}{N_s},\qquad V_pI_p=V_sI_s,\qquad V_{p,dc}=\sqrt2V_{s,rms}-n_dV_D$$</div>
  <p>İdeal trafoda güç korunur; gerçek trafoda bakır kaybı, çekirdek kaybı ve kaçak endüktans vardır. Köprü doğrultucuda <span class="inline-math">$n_d=2$</span> ve dalgalanma frekansı <span class="inline-math">$2f$</span>, yarım dalgada <span class="inline-math">$n_d=1$</span> ve <span class="inline-math">$f$</span>’dir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Trafo ve filtreli köprü çıkışı</h4>
  <ol>
    <li>İki yüz otuz voltu on iki volta düşüren trafonun sarım oranı <span class="inline-math">$N_p/N_s=230/12=19{,}17$</span>’dir.</li>
    <li>Sekonderden 2 A çekilirse ideal primer akımı <span class="inline-math">$I_p=I_s(N_s/N_p)=2/19{,}17=0{,}104\ \text{A}$</span> olur.</li>
    <li>On iki volt rms tepe değeri <span class="inline-math">$12\sqrt2=16{,}97\ \text{V}$</span>; köprüde 1,4 V düşünce <span class="inline-math">$V_{p,out}=15{,}57\ \text{V}$</span> kalır.</li>
    <li>İki bin iki yüz mikrofarad ve yüz ohm yükte: <span class="inline-math">$R_Lf_rC=100\cdot100\cdot2{,}2\times10^{-3}=22$</span>; <span class="inline-math">$V_{dc}\approx15{,}57/(1+1/44)=15{,}22\ \text{V}$</span>, <span class="inline-math">$V_r\approx15{,}22/22=0{,}692\ \text{V}$</span>.</li>
  </ol>
</div>

<h3>Lineer regülatör: güvenilir ama ısınan çözüm</h3>
<p>Lineer regülatör, giriş ile çıkış arasına seri bağlı bir geçiş elemanını sürekli ayarlayarak çıkışı sabit tutar. Basit bir 7805’te girişin çıkıştan en az yaklaşık 2 V yukarıda olması gerekir (düşüş gerilimi); bu fark, yük akımıyla çarpılarak ısıya dönüşür. Verim yaklaşık <span class="inline-math">$V_{out}/V_{in}$</span> kadardır. Isı hesabı termal dirençle yapılır: birleşim sıcaklığı <span class="inline-math">$T_j=T_a+P_D\theta_{JA}$</span>’dır ve güvenli sınırın (tipik olarak 125–150 °C) altında kalmalıdır.</p>

<div class="fcard">
  <span class="flabel">LİNEER REGÜLATÖR KAYBI VE TERMAL</span>
  <div class="fmath">$$P_D=(V_{in}-V_{out})I_{out},\qquad \eta=\frac{V_{out}}{V_{in}},\qquad T_j=T_a+P_D\theta_{JA},\qquad \theta_{JA}=\theta_{JC}+\theta_{CS}+\theta_{SA}$$</div>
  <p>Düşük düşüşlü (LDO) regülatörlerde <span class="inline-math">$V_{in}-V_{out}$</span> yüz milivolt mertebesine inebilir; bu, verimi belirgin yükseltir ama giriş dalgalanmasına karşı payı azaltır ve uygun çıkış kondansatörü gerektirir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 7805 güç ve ısı hesabı</h4>
  <ol>
    <li>Dokuz volt giriş, beş volt çıkış ve <span class="inline-math">$0{,}5\ \text{A}$</span> yük: <span class="inline-math">$P_D=(9-5)\cdot0{,}5=2{,}00\ \text{W}$</span>.</li>
    <li>Verim <span class="inline-math">$5/9=0{,}556$</span>, yani yüzde 55,6’dır; çıkış gücü <span class="inline-math">$5\cdot0{,}5=2{,}5\ \text{W}$</span>, girişten çekilen güç <span class="inline-math">$4{,}5\ \text{W}$</span> olur.</li>
    <li>Soğutucusuz <span class="inline-math">$\theta_{JA}=50\ ^\circ\text{C/W}$</span> ve ortam 25 °C ise <span class="inline-math">$T_j=25+2\cdot50=125\ ^\circ\text{C}$</span>; bu sınırdadır.</li>
    <li><span class="inline-math">$\theta_{JA}=10\ ^\circ\text{C/W}$</span> soğutucu ile <span class="inline-math">$T_j=45\ ^\circ\text{C}$</span> kalır. Düşük düşüşlü regülatörle girişi 5,2 V yapmak kaybı <span class="inline-math">$0{,}2\ \text{V}\cdot0{,}5\ \text{A}=0{,}1\ \text{W}$</span>’a indirir.</li>
  </ol>
</div>

<h3>Anahtarlamalı güç: buck ve boost</h3>
<p>Verimi yüzde 90’ların üzerine çıkarmak için transistör anahtar gibi kullanılır. Buck (düşürücü) dönüştürücüde anahtar ile bobin, girişten yüke enerji aktarır; anahtar açıkken serbest diyot bobin akımını sürdürür. Sürekli iletim kipinde ideal görev döngüsü <span class="inline-math">$D=V_{out}/V_{in}$</span>’dir. Bobin akım dalgalanması <span class="inline-math">$\Delta I_L=(V_{in}-V_{out})D/(Lf_{sw})$</span>, çıkış gerilim dalgalanması ise yaklaşık <span class="inline-math">$\Delta V_{out}\approx\Delta I_L/(8f_{sw}C)$</span>’dir. Boost (yükseltici) dönüştürücüde çıkış <span class="inline-math">$V_{out}=V_{in}/(1-D)$</span> olur.</p>

<div class="fcard">
  <span class="flabel">BUCK DÖNÜŞTÜRÜCÜ TASARIM DENKLEMLERİ</span>
  <div class="fmath">$$D=\frac{V_{out}}{V_{in}},\qquad \Delta I_L=\frac{(V_{in}-V_{out})D}{Lf_{sw}},\qquad \Delta V_{out}=\frac{\Delta I_L}{8f_{sw}C},\qquad P_{loss}=I_{rms}^2R_{DS(on)}+P_{sw}$$</div>
  <p>Kritik iletim sınırı, bobin akımı dalgalanmasının ortalama yük akımının iki katına eşit olduğu noktadır: <span class="inline-math">$\Delta I_L=2I_{out}$</span>. Altında iletim kesintili (DCM) olur ve bu denklemler değişir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 12 V’tan 5 V’a 1 A buck</h4>
  <ol>
    <li>Görev döngüsü <span class="inline-math">$D=5/12=0{,}417$</span>; anahtar her periyodun yüzde 41,7’sinde iletir.</li>
    <li><span class="inline-math">$L=22\ \mu\text{H}$</span>, <span class="inline-math">$f_{sw}=500\ \text{kHz}$</span>: <span class="inline-math">$\Delta I_L=7\cdot0{,}417/(22\times10^{-6}\cdot5\times10^5)=0{,}265\ \text{A}$</span>.</li>
    <li>Bu, 1 A ortalama akımın yüzde 26,5’idir ve sürekli iletim (CCM) için rahat bir paydır.</li>
    <li><span class="inline-math">$C=47\ \mu\text{F}$</span> ile <span class="inline-math">$\Delta V_{out}=0{,}265/(8\cdot5\times10^5\cdot47\times10^{-6})=1{,}41\ \text{mV}$</span>; ESR kaynaklı ek dalgalanma baskın olabilir.</li>
  </ol>
</div>

<h3>Verim, termal ve güvenlik</h3>
<p>Güç kaynağı tasarımında verim yalnızca ısıyı değil güvenilirliği ve pil ömrünü de belirler. Anahtarlamalı dönüştürücülerin kayıpları iletim kaybı (<span class="inline-math">$I^2R_{DS(on)}$</span>), anahtarlama kaybı (gerilim ve akımın aynı anda sıfırdan farklı olduğu geçiş anı) ve bobin çekirdek kaybıdır. Yüksek frekans bobin ve kondansatörü küçültür ama anahtarlama kaybını artırır; 200–600 kHz arası tipik bir dengedir. Giriş ve çıkış kondansatörlerinin dalga akımı anma değerleri, bobinin doyma akımı ve diyotun/MOSFET’in gerilim payı ayrı ayrı doğrulanır. Şebekeye doğrudan bağlı devrelerde yalıtım, kaçak akım ve güvenlik mesafeleri ilgili standartlara göre tasarlanır; bu eğitim içeriği teorik olup yüksek gerilim altında çalışmak özel yetki ve ekipman gerektirir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Güç kaynağı çıkışını yalnızca yüksüz ölçüp yükteki düşüşü ve dalgalanmayı hesaplamamak; regülatörün düşüş gerilimini, kapasitörün ESR’sini ve bobinin doyum akımını kontrol etmemek. Lineer regülatörde giriş-çıkış farkı büyükken soğutucusuz çalıştırmak termal kapanmaya veya kalıcı hasara yol açar. Anahtarlamalı dönüştürücüde geri besleme bölücüsünü çıkış ucuna değil bobin/kondansatör noktasına yanlış bağlamak veya toprak dönüşünü yüksek empedanslı bir yoldan geçirmek çıkışta salınım ve gürültü üretir. Ayrıca güç kaynağı çıkışına ters polarite uygulamak elektrolitik kondansatörleri ve entegreleri bozar; koruma diyodu veya ideal diyot düşünülmelidir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir güç kaynağını ilk kez devreye alırken önce akım sınırlı bir laboratuvar kaynağıyla besleyip yüksüz çıkışı doğrulayın, sonra küçük yükten büyük yüke kademeli gidin. Osiloskoptaki probu doğrudan anahtarlama düğümüne bağlarken kısa toprak yayı kullanın; uzun toprak kablosu anahtarlama kenarlarını yanlış gösterebilir ve gürültüyü artırır. Isı ölçümü için parmakla dokunmak yerine termal kamera veya termokupl kullanmak gerekir; elli derece üzerindeki parçalar ciddi yanık yapabilir. Yüksek gerilimli kapasitörleri deşarj etmeden dokunmayın; uygun boşaltma direnci ve güvenlik prosedürleri uygulanır.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Erickson &amp; Maksimović, <em>Fundamentals of Power Electronics</em> (3. baskı); TI SLVA477 / SLVA057 buck dönüştürücü uygulama notları; ON Semiconductor <em>Switchmode Power Supplies Reference Manual</em>; IEC 60950-1 / IEC 62368-1 güvenlik standartları (yeni IEC 62368-1); IEC 61000-3-2 harmonik akım emisyonu; EN 55032/55035 EMC standartları.</p>
`;
