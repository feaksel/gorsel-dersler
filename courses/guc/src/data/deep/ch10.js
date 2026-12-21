export default String.raw`
<h3>Spesifikasyondan mimariye</h3>
<p>İyi bir DC-DC tasarımı bir denklemle değil, net bir spesifikasyonla başlar. Aşağıdaki örnek ders boyunca kullanılan 48 V → 12 V / 10 A senkron buck dönüştürücüdür: giriş 36–60 V (nominal 48 V), çıkış 12 V / 10 A (120 W), anahtarlama frekansı 300 kHz, endüktör akım dalgalanması <span class="inline-math">$\le30\%$</span>, çıkış dalgalanması <span class="inline-math">$<1\%$</span> (120 mV), hedef verim <span class="inline-math">$>\%94$</span>.</p>

<div class="fcard">
  <span class="flabel">GÖREV ORANI ARALIĞI VE MARJLAR</span>
  <div class="fmath">$$D_{\min}=\frac{V_o}{V_{in,\max}}=\frac{12}{60}=0{,}20,\qquad D_{\max}=\frac{12}{36}=0{,}333,\qquad V_{DS,\max}\ge V_{in,\max}\times1{,}3\approx78\ \mathrm{V}$$</div>
  <p>60 V girişe 80–100 V sınıfı MOSFET seçmek anahtar düğümündeki halkalanma ve sıçramalar için marj bırakır. 12 V çıkış 10 A’de diyot (≈0,4 V) iletim kaybı <span class="inline-math">$\approx4\ \mathrm{W}$</span> olurdu; bu yüzden alt anahtar olarak düşük <span class="inline-math">$R_{DS(\text{on})}$</span>’lu MOSFET (senkron doğrultma) kullanmak şarttır. Çift yönlü akım gerekiyorsa (örneğin batarya şarj/deşarj) senkron buck zaten iki yönlü akıtabilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Endüktans seçimi ve akım dalgalanması</h4>
  <ol>
    <li>Hedef dalgalanma <span class="inline-math">$\Delta I=0{,}30\times10=3{,}0\ \mathrm{A}$</span>. En zor durum en yüksek giriş gerilimidir (<span class="inline-math">$D=0{,}20$</span>, <span class="inline-math">$V_{in,\max}=60\ \mathrm{V}$</span>):</li>
    <li><span class="inline-math">$L=\dfrac{(V_{in}-V_o)D}{\Delta I\,f_{sw}}=\dfrac{(60-12)\times0{,}20}{3\times300\,000}=\dfrac{9{,}6}{900\,000}=10{,}67\ \mu\mathrm{H}$</span>. Standart <span class="inline-math">$L=12\ \mu\mathrm{H}$</span> seçilir.</li>
    <li>Gerçekleşen dalgalanma: 60 V’ta <span class="inline-math">$\Delta I=(48\times0{,}20)/(12\times10^{-6}\times300\,000)=9{,}6/3{,}6=2{,}67\ \mathrm{A}$</span>; 48 V’ta <span class="inline-math">$D=0{,}25$</span>: <span class="inline-math">$\Delta I=36\times0{,}25/3{,}6=2{,}50\ \mathrm{A}$</span>; 36 V’ta <span class="inline-math">$D=0{,}333$</span>: <span class="inline-math">$\Delta I=24\times0{,}333/3{,}6=2{,}22\ \mathrm{A}$</span>.</li>
    <li>Tepe akım (60 V): <span class="inline-math">$I_{pk}=10+2{,}67/2=11{,}33\ \mathrm{A}$</span>. Doygunluk akımı en az <span class="inline-math">$1{,}25\times11{,}33\approx14{,}2\ \mathrm{A}$</span> (tercihen 15–16 A) seçilir.</li>
    <li>Etkin akım: <span class="inline-math">$I_{L,\text{rms}}\approx\sqrt{10^2+(2{,}67)^2/12}=\sqrt{100+0{,}594}=10{,}03\ \mathrm{A}$</span>. DCR <span class="inline-math">$8\ \mathrm{m\Omega}$</span> ise bakır kaybı <span class="inline-math">$P_{cu}=10{,}03^2\times0{,}008\approx0{,}80\ \mathrm{W}$</span>.</li>
  </ol>
</div>

<h3>Manyetik kontrol: doygunluk ve çekirdek kaybı</h3>
<div class="worked">
  <h4>Çözümlü örnek 2 — 12 µH endüktörün akı yoğunluğu</h4>
  <ol>
    <li><span class="inline-math">$N=10$</span> sarım, <span class="inline-math">$A_e=100\ \mathrm{mm^2}$</span>, <span class="inline-math">$I_{pk}=11{,}33\ \mathrm{A}$</span>: <span class="inline-math">$B_{pk}=\dfrac{L I_{pk}}{N A_e}=\dfrac{12\times10^{-6}\times11{,}33}{10\times100\times10^{-6}}=\dfrac{1{,}36\times10^{-4}}{10^{-3}}=0{,}136\ \mathrm{T}$</span>.</li>
    <li>Ferrit için <span class="inline-math">$B_{sat}\approx0{,}3\text{–}0{,}4\ \mathrm{T}$</span> (sıcaklıkla düşer); 0,136 T rahat bir marjdır. Hava aralığı <span class="inline-math">$l_g\approx\mu_0 N^2 A_e/L = 4\pi\times10^{-7}\times100\times100\times10^{-6}/12\times10^{-6}\approx1{,}05\ \mathrm{mm}$</span> (çekirdek direnci ihmal).</li>
    <li>Depolanan enerji: <span class="inline-math">$E=\tfrac12 L I_{pk}^2=0{,}5\times12\times10^{-6}\times128{,}4=0{,}77\ \mathrm{mJ}$</span>.</li>
    <li>Çekirdek kaybı: 300 kHz, 0,136 T civarında ferrit kayıp yoğunluğu üretici eğrisinden okunur (örneğin <span class="inline-math">$\sim 100\ \mathrm{kW/m^3}$</span>); <span class="inline-math">$V_e=3\ \mathrm{cm^3}=3\times10^{-6}\ \mathrm{m^3}$</span> için <span class="inline-math">$P_{core}\approx0{,}30\ \mathrm{W}$</span>. Sıcaklık 100 °C’ye çıkınca kayıp değişebilir; ölçümle doğrulanır.</li>
  </ol>
</div>

<h3>Kayıp bütçesi ve verim</h3>
<div class="worked">
  <h4>Çözümlü örnek 3 — 120 W’ta kayıpların dökümü (48 V giriş)</h4>
  <ol>
    <li><strong>Sıcak iletim direnci:</strong> 25 °C’de <span class="inline-math">$R_{DS(\text{on})}=4\ \mathrm{m\Omega}$</span>, <span class="inline-math">$\alpha=0{,}006/^\circ\mathrm{C}$</span>, <span class="inline-math">$T_j\approx100\ ^\circ\mathrm{C}$</span>: <span class="inline-math">$R=4[1+0{,}006\times75]=5{,}8\ \mathrm{m\Omega}\approx6\ \mathrm{m\Omega}$</span>.</li>
    <li><strong>İletim kaybı:</strong> üst ve alt anahtar toplamı <span class="inline-math">$P_{cond}=I_{L,rms}^2 R (D+1-D)=10{,}03^2\times0{,}006\approx0{,}60\ \mathrm{W}$</span> (ölü zaman gövde diyodu kaybı ayrıca ~0,05–0,1 W).</li>
    <li><strong>Anahtarlama kaybı:</strong> <span class="inline-math">$t_r+t_f=10\ \mathrm{ns}$</span>: <span class="inline-math">$P_{sw}\approx\tfrac12\times48\times10\times10\times10^{-9}\times300\,000=0{,}72\ \mathrm{W}$</span> (çıktı kapasitesi kaybı ihmal edildi; <span class="inline-math">$C_{oss}$</span> ve ölü zaman diyot kaybı eklenirse ~0,9 W).</li>
    <li><strong>Kapı sürme:</strong> her iki anahtar için <span class="inline-math">$Q_g=30\ \mathrm{nC}$</span>, <span class="inline-math">$V_{GS}=10\ \mathrm{V}$</span>: <span class="inline-math">$P_g=2\times30\times10^{-9}\times10\times300\,000=0{,}18\ \mathrm{W}$</span>.</li>
    <li><strong>Manyetik:</strong> bakır 0,80 W + çekirdek 0,30 W = 1,10 W. <strong>Diğer</strong> (ESR, kontrol, snubber) ≈0,25 W.</li>
    <li><strong>Toplam:</strong> <span class="inline-math">$0{,}60+0{,}72+0{,}18+1{,}10+0{,}25\approx2{,}85\ \mathrm{W}$</span>; <span class="inline-math">$\eta=120/(120+2{,}85)=0{,}9768\Rightarrow\%97{,}7$</span>. Hedef olan %94’ün rahatça üzerindedir; gerçek prototipte ölçümle doğrulanır.</li>
  </ol>
</div>

<h3>Çıkış filtresi ve geri besleme</h3>
<div class="worked">
  <h4>Çözümlü örnek 4 — Dalgalanma, LC ve kompanzasyon</h4>
  <ol>
    <li>Çıkış kapasitörü <span class="inline-math">$C_{out}=200\ \mu\mathrm{F}$</span> (2×100 µF polimer), eşdeğer ESR <span class="inline-math">$5\ \mathrm{m\Omega}$</span>, <span class="inline-math">$\Delta I=2{,}67\ \mathrm{A}$</span> (60 V):
      <span class="inline-math">$\Delta V_C=\Delta I/(8 f C)=2{,}67/(8\times300\,000\times200\times10^{-6})=5{,}56\ \mathrm{mV}$</span>;
      <span class="inline-math">$\Delta V_{ESR}=2{,}67\times0{,}005=13{,}35\ \mathrm{mV}$</span>; toplam <span class="inline-math">$\approx18{,}9\ \mathrm{mV}$</span> (<span class="inline-math">$\%0{,}16$</span>).</li>
    <li>LC çift kutbu: <span class="inline-math">$f_0=\dfrac{1}{2\pi\sqrt{LC}}=\dfrac{1}{2\pi\sqrt{12\times10^{-6}\times200\times10^{-6}}}=3{,}25\ \mathrm{kHz}$</span>.</li>
    <li>ESR sıfırı: <span class="inline-math">$f_{esr}=\dfrac{1}{2\pi R_C C}=\dfrac{1}{2\pi\times0{,}005\times200\times10^{-6}}=159{,}2\ \mathrm{kHz}$</span>.</li>
    <li>Kesişim <span class="inline-math">$f_c=30\ \mathrm{kHz}=f_{sw}/10$</span> seçilir. Tip III kompanzatörün sıfırları <span class="inline-math">$f_0$</span> çevresine (örneğin 2,5 kHz ve 4 kHz), kutupları ESR sıfırı ve <span class="inline-math">$f_{sw}/2$</span> çevresine yerleştirilir; hedef faz payı <span class="inline-math">$>50^\circ$</span>.</li>
    <li>5 A’lik yük sıçramasında döngü tepki süresi <span class="inline-math">$\approx 1/(2\pi f_c)=5{,}3\ \mu\mathrm{s}$</span> kabul edilirse ilk gerilim düşüşü kabaca <span class="inline-math">$\Delta V\approx\Delta I\cdot t/C+\Delta I\cdot ESR=5\times5{,}3\times10^{-6}/200\times10^{-6}+5\times0{,}005\approx0{,}133+0{,}025\approx0{,}16\ \mathrm{V}$</span> (yüzde 1,3). Bu kaba kestirimdir; gerçek tepe sapma ve toparlanma benzetim ve ölçümle doğrulanır.</li>
  </ol>
</div>

<div class="fcard">
  <span class="flabel">TASARIM KONTROL LİSTESİ</span>
  <div class="fmath">$$\text{Spesifikasyon}\rightarrow \text{topoloji}\rightarrow D_{\min/\max}\rightarrow L,\ I_{pk},\ B_{pk}\rightarrow \text{anahtar/sürücü}\rightarrow C_{out},\ ESR\rightarrow \text{kompanzasyon}\rightarrow \text{termal}\rightarrow \text{EMI}\rightarrow \text{ölçüm}$$</div>
  <p>Her aşama bir öncekinin çıktısını girdi alır. Örneğin verim bütçesindeki iletim kaybı, <span class="inline-math">$R_{DS(\text{on})}$</span>’un sıcak değerine; o da bağlantı sıcaklığına bağlıdır. Bu yüzden tasarım genellikle 2–3 iterasyonda yakınsar: sıcaklık tahmini ile gerilim/kayıp hesabı birbirini doğrular.</p>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Endüktörü yalnızca nominal giriş gerilimine (48 V) göre hesaplamak; oysa en yüksek dalgalanma ve en düşük görev oranı en yüksek giriş geriliminde (60 V) oluşur. Benzer biçimde doygunluk akımını ortalama çıkış akımına (10 A) eşitlemek tehlikelidir: tepe akım 11,3 A’dir, sıcaklık ve toleranslarla bu değer daha da yükselir. Çıkış dalgalanmasını yalnızca <span class="inline-math">$\Delta I/(8fC)$</span> ile hesaplayıp ESR bileşenini yok saymak da düşük ESR olmayan kondansatörlerde kötü sürpriz yaratır. Kompanzasyon kesişimini anahtarlama frekansına çok yakın seçmek ise döngüyü kararsız kılar.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Prototip ilk kez enerjilenirken akım sınırlı bir laboratuvar güç kaynağı, seri sigorta ve düşük gerilimle başlayın; ölü zamanı ve PWM’i osiloskopta yük bağlı değilken doğrulayın, shoot-through olmadığından emin olun. Verim ölçümünde giriş ve çıkış gücünü aynı anda, kalibreli cihazlarla ve kelvin bağlantılarıyla ölçün; küçük farklar (örneğin %97 ile %95) ölçüm hatasıyla karışabilir. Isı ölçümünde termal kamera + termokupl kullanın, sıcak yüzeylere ve deşarj edilmemiş kondansatörlere dikkat edin.
</div>
`;
