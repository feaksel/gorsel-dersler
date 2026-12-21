export default String.raw`
<h3>Neden uyumlama? Yansımanın bedeli</h3>
<p>Bir kaynaktan yüke güç aktarırken yük empedansı kaynak ya da hat empedansıyla uyuşmuyorsa gelen dalganın bir kısmı geri yansır. Yansıyan güç yüke ulaşmaz; ayrıca verici çıkışına geri dönerek güç yükseltecinin sıcaklığını artırır, doğrusallığını bozar ve aşırı durumda yükselteci tahrip edebilir. Yansımanın üç temel ölçüsü şudur:</p>
<div class="fcard"><span class="flabel">YANSIMA VE UYUMSUZLUK KAYBI</span>
<div class="fmath">$$\Gamma=\frac{Z_L-Z_0}{Z_L+Z_0}, \qquad \frac{P_{\text{yan}}}{P_{\text{gelen}}}=|\Gamma|^2, \qquad \mathrm{RL}=-20\log_{10}|\Gamma|, \qquad L_{\text{uyumsuz}}=-10\log_{10}(1-|\Gamma|^2)$$</div>
<p>Örnek: VSWR 2 → <span class="inline-math">$|\Gamma|=1/3$</span>, yansıyan güç %11,1, dönüş kaybı 9,54 dB, uyumsuzluk kaybı 0,51 dB. VSWR 3 → <span class="inline-math">$|\Gamma|=0{,}5$</span>, yansıyan güç %25, uyumsuzluk kaybı 1,25 dB. VSWR 1,5 → <span class="inline-math">$|\Gamma|=0{,}2$</span>, yansıyan güç %4, dönüş kaybı 14 dB.</p></div>
<p><strong>Eşlenik uyumlama:</strong> Maksimum güç aktarımı teoremi, karmaşık kaynak empedansı <span class="inline-math">$Z_S=R_S+jX_S$</span> için yük empedansının <span class="inline-math">$Z_L=Z_S^*=R_S-jX_S$</span> olmasını gerektirir. O zaman kaynak direnci kadar yük direnci kalır ve devre rezonans hâlindedir. Alçak frekansta güç aktarımı için “gerilim aktarımı” (maksimum gerilim kazancı) farklı bir ölçüttür; RF’te hedef neredeyse her zaman <span class="inline-math">$50\ \Omega$</span>’luk standart empedansa uyumlamaktır.</p>
<div class="callout">
  <strong>50 Ω nereden geldi?</strong> Hava dielektrikli koaksiyel bir hatta en düşük iletken kaybı yaklaşık 77 Ω’ta, en yüksek gerilim dayanımı yaklaşık 60 Ω’ta (iç/dış yarıçap oranı <span class="inline-math">$e$</span>), en yüksek güç taşıma ise yaklaşık 30 Ω’ta gerçekleşir. 50 Ω, güç taşıma ile düşük kayıp arasındaki tarihsel uzlaşmadır. Yayıncılıkta ve video (75 Ω) sistemlerinde farklı standartlar kullanılır; RF test ekipmanlarının ortak dili 50 Ω’tur.
</div>

<h3>Toplu (lumped) uyumlama: L-network</h3>
<p>En yaygın dar bant uyumlama ağı iki reaktif elemandan oluşan L-network’tür: yüksek dirençli tarafa paralel, düşük dirençli tarafa seri bir reaktans. Direnç dönüşüm oranı <span class="inline-math">$R_{\text{yüksek}}/R_{\text{düşük}}$</span>, devrenin yüklü kalite faktörünü belirler:</p>
<div class="fcard"><span class="flabel">L-NETWORK TASARIM DENKLEMLERİ</span>
<div class="fmath">$$Q=\sqrt{\frac{R_{\text{yüksek}}}{R_{\text{düşük}}}-1}, \qquad X_{\text{seri}}=Q\,R_{\text{düşük}}, \qquad X_{\text{paralel}}=\frac{R_{\text{yüksek}}}{Q}$$</div>
<p>Yüksek direnç tarafında paralel eleman, düşük direnç tarafında seri eleman bulunur. Reaktansların işareti aynı olmak zorunda değildir; seçilen topolojiye (alçak geçiren: seri L + paralel C; yüksek geçiren: seri C + paralel L) göre endüktans/kapasitansa çevrilir. Fraksiyonel bant genişliği yaklaşık <span class="inline-math">$1/Q$</span>’dur.</p></div>
<p>L-network ideal dirençli yükü dönüştürür. Yükün bir de reaktansı varsa önce seri bir elemanla bu reaktans iptal edilir; ardından direnç dönüşümü yapılır. Örneğin <span class="inline-math">$50+j50\ \Omega$</span> yük için önce seri <span class="inline-math">$-j50\ \Omega$</span>’luk kondansatör konur, yük <span class="inline-math">$50\ \Omega$</span> dirence indirgenir; sonra 50 Ω–50 Ω arasında ek dönüşüm gerekmez.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — 50 Ω ↔ 200 Ω L-network (100 MHz)</h4>
  <ol>
    <li><span class="inline-math">$Q=\sqrt{200/50-1}=\sqrt{3}\approx1{,}732$</span>.</li>
    <li>Seri reaktans (düşük direnç tarafı): <span class="inline-math">$X_s=Q R_{\text{düşük}}=1{,}732\cdot50=86{,}6\ \Omega$</span>. Alçak geçiren topolojide bu bir seri bobindir: <span class="inline-math">$L=X_s/\omega=86{,}6/(2\pi\cdot10^8)=137{,}8\ \text{nH}$</span>.</li>
    <li>Paralel reaktans (yüksek direnç tarafı, 200 Ω yüke paralel): <span class="inline-math">$X_p=R_{\text{yüksek}}/Q=115{,}5\ \Omega$</span>. Kondansatör: <span class="inline-math">$C=1/(\omega X_p)=13{,}8\ \text{pF}$</span>.</li>
    <li>Doğrulama: <span class="inline-math">$Y_p=1/200+j2\pi\cdot10^8\cdot13{,}8\times10^{-12}=0{,}005+j0{,}00866\ \text{S}$</span>; <span class="inline-math">$Z_p=1/Y_p=50-j86{,}6\ \Omega$</span>; seri <span class="inline-math">$+j86{,}6\ \Omega$</span> eklenince <span class="inline-math">$Z_{\text{in}}=50+j0\ \Omega$</span>.</li>
    <li>Fraksiyonel bant genişliği ≈ <span class="inline-math">$1/1{,}732\approx\%58$</span>; VSWR ≤ 2 için kullanılabilir bant daha dardır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Yük 50 Ω’tan küçükse (25 Ω → 50 Ω)</h4>
  <ol>
    <li><span class="inline-math">$R_{\text{yüksek}}=50$</span>, <span class="inline-math">$R_{\text{düşük}}=25$</span>: <span class="inline-math">$Q=\sqrt{50/25-1}=1$</span>.</li>
    <li>Seri eleman düşük direnç tarafında, yani 25 Ω yüke seridir: <span class="inline-math">$X_s=Q\cdot25=25\ \Omega$</span> → alçak geçiren için <span class="inline-math">$L=39{,}8\ \text{nH}$</span> (100 MHz).</li>
    <li>Paralel eleman yüksek direnç tarafında, yani 50 Ω kaynak tarafına paraleldir: <span class="inline-math">$X_p=50/1=50\ \Omega$</span> → <span class="inline-math">$C=31{,}8\ \text{pF}$</span> (100 MHz).</li>
    <li>Kontrol: <span class="inline-math">$Z_{\text{yük}}+jX_s=25+j25$</span>; admitansı <span class="inline-math">$1/(25+j25)=(1-j1)/50\ \text{S}$</span>; paralel <span class="inline-math">$+j/50$</span> süseptans eklenince toplam <span class="inline-math">$1/50\ \text{S}$</span>, yani 50 Ω.</li>
  </ol>
</div>

<h3>Dağıtılmış uyumlama: çeyrek dalga trafo ve stub’lar</h3>
<p><strong>Çeyrek dalga trafo:</strong> Yalnızca dirençli bir yükü <span class="inline-math">$Z_0$</span> hattına uyumlamak için araya karakteristik empedansı <span class="inline-math">$Z_0'=\sqrt{Z_0 Z_L}$</span> olan <span class="inline-math">$\lambda/4$</span> uzunlukta bir hat bölümü konur. Girişte <span class="inline-math">$Z_{\text{in}}=Z_0'^2/Z_L=Z_0$</span> görünür. Frekans değişince elektriksel uzunluk değiştiği için bant dardır; bant genişletmek için birden çok <span class="inline-math">$\lambda/4$</span> bölümü (binomial, Chebyshev) veya üstel/Klopfenstein taper kullanılır.</p>
<p><strong>Tek stub:</strong> Yük noktasından jeneratöre doğru, sabit <span class="inline-math">$|\Gamma|$</span> çemberi üzerinde normalize iletkenliğin <span class="inline-math">$g=1$</span> olduğu çembere gelinene kadar ilerlenir; ardından kalan süseptans paralel bir stub ile iptal edilir. İki kesişim genellikle iki çözüm verir. Açık devre stub’ın normalize süseptansı <span class="inline-math">$b=\tan(\beta l)$</span>, kısa devre stub’ınki <span class="inline-math">$b=-\cot(\beta l)$</span>’dir. <strong>Çift stub</strong> yönteminde iki stub arasında sabit bir aralık (ör. <span class="inline-math">$3\lambda/8$</span>) bırakılarak yükün hattaki konumundan bağımsız eşleme sağlanır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — 100 + j100 Ω yükü tek stub ile 50 Ω’a eşlemek (1 GHz)</h4>
  <ol>
    <li><span class="inline-math">$z_L=2+j2$</span>, <span class="inline-math">$\Gamma_L=(1+j2)/(3+j2)=(5+j4)/13=0{,}3846+j0{,}3077$</span>; <span class="inline-math">$|\Gamma|=0{,}620$</span>, açı <span class="inline-math">$38{,}66^\circ$</span>.</li>
    <li>Admitans <span class="inline-math">$g=1$</span> çemberi (Γ düzleminde merkez <span class="inline-math">$(-0{,}5,0)$</span>, yarıçap 0,5) ile <span class="inline-math">$|\Gamma|=0{,}620$</span> çemberi kesişimi <span class="inline-math">$\Gamma=-0{,}3846-j0{,}4865$</span> noktasıdır (saat yönünde <span class="inline-math">$158{,}1^\circ$</span> dönüş).</li>
    <li>Dönme açısı <span class="inline-math">$2\beta l_1=158{,}1^\circ$</span> → <span class="inline-math">$l_1=158{,}1/720=0{,}2195\lambda$</span>; 1 GHz’de <span class="inline-math">$l_1=6{,}59\ \text{cm}$</span>.</li>
    <li>Bu noktada <span class="inline-math">$y=1+j1{,}581$</span>. Gerekli stub süseptansı <span class="inline-math">$b_{\text{stub}}=-1{,}581$</span>.</li>
    <li>Kısa devre stub: <span class="inline-math">$-\cot(\beta l)=-1{,}581$</span> → <span class="inline-math">$\beta l=32{,}31^\circ$</span>, <span class="inline-math">$l=0{,}0898\lambda=2{,}69\ \text{cm}$</span>. Açık devre stub: <span class="inline-math">$\tan(\beta l)=-1{,}581$</span> → <span class="inline-math">$\beta l=122{,}31^\circ$</span> (0–180 aralığında), <span class="inline-math">$l=0{,}3398\lambda=10{,}19\ \text{cm}$</span>.</li>
  </ol>
</div>

<h3>Geniş bant sınırı: Bode–Fano ödünleşimi</h3>
<p>Herhangi bir kayıplı yük için yansıma büyüklüğü ile bant genişliği birbirine bağlıdır. Paralel RC yükü için Bode–Fano integral sınırı</p>
<div class="fcard"><span class="flabel">BODE–FANO SINIRI</span>
<div class="fmath">$$\int_0^\infty \ln\frac{1}{|\Gamma(\omega)|}\,d\omega \le \frac{\pi}{RC}$$</div>
<p>Bant genişliği artırıldıkça <span class="inline-math">$|\Gamma|$</span>’nın küçük tutulması zorlaşır. Çözüm, uyumlama ağının mertebesini artırmak (çok kademeli trafo, taper hat, çok elemanlı filtre) ve gerçek elemanların sınırlı Q’su, toleransları ile parazitiklerini hesaba katmaktır.</p></div>

<div class="callout warn">
  <strong>Sık yapılan hata: yük reaktansını yok saymak.</strong> L-network formülleri yalnızca dirençli yükler içindir; karmaşık yükte önce seri reaktans iptali gerekir. Q’yu bant genişliğinin tersi sanmak da yaygındır: <span class="inline-math">$Q$</span> büyüdükçe bant <em>daralır</em> ve kayıplara duyarlılık artar. Stub hesabında açık ve kısa devre stub süseptans işaretlerini karıştırmak (tanjant ile kotanjantı yer değiştirmek) yanlış uzunluk verir. Çeyrek dalga trafonun yalnızca tasarım frekansında ideal 50 Ω verdiğini, komşu frekanslarda yansımanın hızla arttığını unutmayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Uyumlama ağını kurduktan sonra mutlaka VNA ile ölçün ve Smith izini inceleyin. SMD elemanların kendi seri direnci ve paralel kapasitesi, özellikle 1 GHz üzerinde hesabı bozar; 0402/0201 kılıf ve kısa toprak dönüşü tercih edin. Yüksek güçlü PA çıkışında VSWR koruma devresi (yansıyan güç algılama ve besleme kısma) yazılımdan bağımsız bir donanım güvenliği olarak düşünülmelidir.
</div>
`;
