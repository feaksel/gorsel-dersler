export default String.raw`
<h3>Geniş bant aralıklı yarı iletkenler: malzeme neden her şeyi değiştirir?</h3>
<p>Bir güç cihazının bloke ettiği gerilim, kritik elektrik alanı <span class="inline-math">$E_c$</span> ile sürüklenme bölgesi kalınlığının çarpımıdır. Silisyumun bant aralığı 1,12 eV iken SiC’te 3,26 eV, GaN’da ise 3,4 eV’tur; daha geniş bant aralığı çok daha yüksek kritik alan (yaklaşık 10 kat) ve dolayısıyla aynı gerilim için çok daha ince, düşük dirençli bir sürüklenme bölgesi demektir.</p>
<div class="fcard">
  <span class="flabel">MALZEME KARŞILAŞTIRMASI (TİPİK DEĞERLER)</span>
  <div class="fmath">$$\begin{array}{l|ccc} & \mathrm{Si} & \mathrm{4H\text{-}SiC} & \mathrm{GaN} \\ \hline E_g\ (\mathrm{eV}) & 1{,}12 & 3{,}26 & 3{,}4 \\ E_c\ (\mathrm{MV/cm}) & 0{,}3 & 2{,}2\text{–}3 & 3\text{–}3{,}3 \\ \mu_e\ (\mathrm{cm^2/Vs}) & 1400 & 900 & 2000\ (\text{2DEG}) \\ \lambda_{\text{ısı}}\ (\mathrm{W/cm\,K}) & 1{,}5 & 3{,}7\text{–}4{,}9 & 1{,}3 \end{array}$$</div>
  <p>SiC yüksek gerilim (650–1700 V) ve yüksek sıcaklık/ısı iletkenliği gerektiren çekiş inverteri, şarj istasyonu ve şebeke dönüştürücülerinde; GaN ise 650 V altında çok yüksek frekans (MHz) ve düşük kapasite gerektiren veri merkezi güç kaynakları, adaptörler ve LiDAR sürücülerinde öne çıkar. GaN HEMT’in gövde diyodu yoktur, kapı gerilimi güvenli pencere içinde (tipik olarak 5–6 V açık, negatif kapanma) sürülmelidir.</p>
</div>

<h3>Kablosuz güç transferi: kuplaj ve rezonans</h3>
<p>İki bobin arasındaki manyetik kuplaj, ortak endüktans <span class="inline-math">$M=k\sqrt{L_1L_2}$</span> ile tanımlanır (<span class="inline-math">$0\le k\le1$</span>). Verici bobin <span class="inline-math">$\omega$</span> açısal frekanslı akımla sürüldüğünde alıcıda <span class="inline-math">$\omega M I_1$</span> gerilimi indüklenir. Hava aralığı büyüdükçe <span class="inline-math">$k$</span> hızla düşer; rezonans kondansatörleri kaçak reaktansları kompanze ederek verimi yükseltir.</p>
<div class="fcard">
  <span class="flabel">SERİ-SERİ REZONANS · VERİM (YAKLAŞIK)</span>
  <div class="fmath">$$\omega_0=\frac{1}{\sqrt{L_1C_1}}=\frac{1}{\sqrt{L_2C_2}},\qquad R_{\text{yansıtılmış}}=\frac{(\omega M)^2}{R_2+R_L}$$</div>
  <div class="fmath">$$\eta=\frac{(\omega M)^2 R_L}{(R_2+R_L)\left[R_1(R_2+R_L)+(\omega M)^2\right]}$$</div>
  <p>Burada <span class="inline-math">$R_1,R_2$</span> bobin kayıpları, <span class="inline-math">$R_L$</span> alıcı yüküdür. Kuplaj azaldıkça <span class="inline-math">$(\omega M)^2$</span> küçülür; hem aktarılan güç hem verim düşer. Telefon şarjı 5–15 W, EV kablosuz şarjı 11–22 kW düzeyindedir; yabancı cisim algılama (metal ısınması) ve ICNIRP maruziyet sınırları zorunludur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 85 kHz kablosuz güç transferinde kuplajın etkisi</h4>
  <ol>
    <li><span class="inline-math">$L_1=L_2=100\ \mu\mathrm{H}$</span>, <span class="inline-math">$k=0{,}20$</span>: <span class="inline-math">$M=k\sqrt{L_1L_2}=0{,}20\times100\ \mu\mathrm{H}=20\ \mu\mathrm{H}$</span>.</li>
    <li><span class="inline-math">$f=85\ \mathrm{kHz}$</span>: <span class="inline-math">$\omega=2\pi f=534\,071\ \mathrm{rad/s}$</span>; <span class="inline-math">$\omega M=534\,071\times20\times10^{-6}=10{,}68\ \Omega$</span>; <span class="inline-math">$(\omega M)^2=114{,}1\ \Omega^2$</span>.</li>
    <li><span class="inline-math">$R_1=R_2=0{,}5\ \Omega$</span>, <span class="inline-math">$R_L=10\ \Omega$</span>: <span class="inline-math">$\eta=\dfrac{114{,}1\times10}{10{,}5\,[0{,}5\times10{,}5+114{,}1]}=\dfrac{1141}{10{,}5\times119{,}35}=\dfrac{1141}{1253{,}2}=0{,}910\Rightarrow\%91{,}0$</span>.</li>
    <li>Hava aralığı artıp <span class="inline-math">$k=0{,}10$</span>’a düşerse <span class="inline-math">$M=10\ \mu\mathrm{H}$</span>, <span class="inline-math">$\omega M=5{,}34\ \Omega$</span>, <span class="inline-math">$(\omega M)^2=28{,}5\ \Omega^2$</span>. <span class="inline-math">$\eta=\dfrac{28{,}5\times10}{10{,}5\,[5{,}25+28{,}5]}=\dfrac{285}{354{,}4}=0{,}804\Rightarrow\%80{,}4$</span>. Kuplaj yarıya düşünce verim %91’den %80’e iner; hizalama ve hava aralığı bu yüzden kritik tasarım parametreleridir.</li>
  </ol>
</div>

<h3>800 V araç mimarisi, V2G ve batarya</h3>
<div class="fcard">
  <span class="flabel">AYNI GÜÇ, İKİ GERİLİM</span>
  <div class="fmath">$$P=VI,\qquad P_{\text{kayıp}}=I^2R=\frac{P^2R}{V^2}\quad\Rightarrow\quad V\ \text{iki katına}\Rightarrow I\ \text{yarıya},\ P_{\text{kayıp}}\ \text{dörtte bire}$$</div>
  <p>Örneğin 150 kW’lık bir DC hızlı şarjda 400 V’ta akım 375 A, 800 V’ta 187,5 A’dır. Kablo + konnektör direnci <span class="inline-math">$0{,}05\ \Omega$</span> ise kayıp 400 V’ta <span class="inline-math">$375^2\times0{,}05=7{,}03\ \mathrm{kW}$</span>, 800 V’ta <span class="inline-math">$187{,}5^2\times0{,}05=1{,}76\ \mathrm{kW}$</span> olur. Kazanç büyüktür; ancak 800 V sınıfında yalıtım koordinasyonu, kısmi deşarj, 1200 V SiC cihazlar ve yüksek dv/dt EMI gibi yeni zorluklar doğar. V2G’de araç bataryası çift yönlü OBC veya inverterle şebekeye güç verir; BMS hücre sıcaklıklarını ve gerilimlerini izleyerek CC-CV şarj ve güvenli deşarjı yönetir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 60 kWh batarya ve 100 kW şarj</h4>
  <ol>
    <li>400 V nominal batarya, 60 kWh enerji: kapasite <span class="inline-math">$C_{\text{bat}}\approx60\,000/400=150\ \mathrm{Ah}$</span>.</li>
    <li>100 kW DC şarjda 400 V’ta akım <span class="inline-math">$I=100\,000/400=250\ \mathrm{A}$</span>; bu <span class="inline-math">$250/150=1{,}67\mathrm{C}$</span> demektir.</li>
    <li>%20’den %80’e (36 kWh) ideal sabit güçle süre: <span class="inline-math">$t=36/100=0{,}36\ \mathrm{h}=21{,}6\ \mathrm{dk}$</span>. Gerçekte yüksek SoC’ta akım azalır (CC-CV) ve süre uzar.</li>
    <li>Aynı 100 kW, 800 V’ta <span class="inline-math">$125\ \mathrm{A}$</span> ve <span class="inline-math">$0{,}83\mathrm{C}$</span>’dir; aynı hücre için daha düşük akım gerilimi ve ısı yükü demektir. Batarya hücrelerinin seri/paralel sayısı: 400 V için 100 seri Li-ion hücre (4,0 V/hücre) ve 150 Ah için paralel diziler; 800 V için 200 seri hücre.</li>
  </ol>
</div>

<h3>Veri merkezleri, HVDC ve uzay</h3>
<div class="fcard">
  <span class="flabel">DAĞITIM GERİLİMİ VE KAYIP</span>
  <div class="fmath">$$I=\frac{P}{V},\qquad P_{\text{kayıp}}=\frac{P^2R}{V^2},\qquad \text{1 MW yükte 48 V} \Rightarrow I=20\,833\ \mathrm{A};\quad \text{800 V}\Rightarrow I=1\,250\ \mathrm{A}$$</div>
  <p>Aynı iletken direnci için 800 V dağıtımın kaybı 48 V’a göre <span class="inline-math">$(20\,833/1250)^2\approx278$</span> kat daha azdır. Bu yüzden veri merkezlerinde 48 V raf dağıtımından 400 V/800 V DC veya katı hal transformatörü tabanlı mimarilere geçiş tartışılır. Yüksek gerilim doğru akım (HVDC) iletiminde ise bir kutup için <span class="inline-math">$P_{\text{hat}}=V_{\text{hat}}I$</span> ve kayıp <span class="inline-math">$I^2R$</span>’dir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — ±500 kV, 1000 MW HVDC bağlantısı</h4>
  <ol>
    <li>Bipolar bağlantıda toplam <span class="inline-math">$P=2V_{\text{kutup}}I$</span>: <span class="inline-math">$I=1000\times10^6/(2\times500\,000)=1000\ \mathrm{A}$</span>.</li>
    <li>Kutup başına hat direnci <span class="inline-math">$R=10\ \Omega$</span> ise toplam iletim kaybı <span class="inline-math">$2I^2R=2\times1000^2\times10=20\ \mathrm{MW}$</span>, yani <span class="inline-math">$\%2$</span>.</li>
    <li>Kutup başına gerilim düşümü <span class="inline-math">$\Delta V=I R=10\,000\ \mathrm{V}=10\ \mathrm{kV}$</span> (<span class="inline-math">$\%2$</span>).</li>
    <li>Aynı gücü 400 V ile taşımak <span class="inline-math">$I=1{,}25\ \mathrm{MA}$</span> ve <span class="inline-math">$2I^2R$</span> ile gigawatt mertebesinde kayıp demektir. Gerilim ve güç ölçeği arasındaki bu uçurum, AC transformatör + DC HVDC mimarisini zorunlu kılar. Uzayda ise ISS’in güneş panelleri yüz kilovatlar mertebesinde güç üretir; iyon iticiler ve güç işleme birimleri yüksek verimli DC-DC dönüştürücüler kullanır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Kablosuz güç transferinde verimi hava aralığına ve hizalamaya bağlı olmadan sabit sanmak; ya da 800 V mimariye geçişin yalnızca “daha iyi” olduğunu, yalıtım/kısmi deşarj/EMI ve şarj altyapısı uyumluluğu maliyetlerini yok saymak. Veri merkezi gücünde ise kW ile kWh’yi karıştırmak veya 48 V’ta akımın yüzlerce değil on binlerce amper olduğunu unutmak yaygın hatalardır. SiC/GaN’de kapı sürme penceresini ihmal etmek (GaN’da aşırı kapı gerilimi) cihazı anında yok eder.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Elektrikli araç yüksek gerilim sistemleri (400/800 V DC) turuncu kablolarla işaretlenir ve servis sırasında güvenlik eğitimi gerektirir; enerji kesildikten sonra bile invertör DC link kondansatörleri yüksektir ve deşarj edilmelidir. Kablosuz şarj testlerinde manyetik alan ölçümü ve yabancı cisim testleri güvenlik için zorunludur. HVDC/şebeke ölçekli testler ise akredite tesislerde, sistem operatörü izniyle yapılır; laboratuvar ortamında yüksek güçlü DC bara denemeleri için uygun yalıtım, acil durdurma ve güvenlik mesafeleri sağlanmalıdır.
</div>
`;
