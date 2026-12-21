export default String.raw`
<h3>Döner alan, senkron hız ve kayma</h3>
<p>Üç fazlı stator sargılarına 120° faz farklı dengeli akımlar verildiğinde, hava aralığında sabit genlikli ve sabit hızla dönen bir manyetik alan oluşur. Bu alanın dakikadaki devir sayısı stator frekansı ve kutup sayısıyla belirlenir:</p>
<div class="fcard">
  <span class="flabel">SENKRON HIZ VE KAYMA</span>
  <div class="fmath">$$n_s=\frac{120 f_s}{p_{\text{kutup}}}\ [\mathrm{d/d}],\qquad s=\frac{n_s-n_r}{n_s},\qquad f_r=s f_s$$</div>
  <p>Asenkron motorda rotor, döner alandan geri kalır; kayma <span class="inline-math">$s$</span> rotor baralarında indüklenen akımın frekansını <span class="inline-math">$f_r=sf_s$</span> verir. Nominal yükte kayma tipik olarak %1–5 arasındadır; kalkışta <span class="inline-math">$s=1$</span>’dir. Senkron motorda (PMSM veya alan sargılı) kalıcı mıknatıs/uyarma alanı stator alanıyla kilitlenir ve kayma sıfırdır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 4 kutuplu asenkron motor</h4>
  <ol>
    <li><span class="inline-math">$f_s=50\ \mathrm{Hz}$</span>, <span class="inline-math">$p_{\text{kutup}}=4$</span>: <span class="inline-math">$n_s=120\times50/4=1500\ \mathrm{d/d}$</span>.</li>
    <li>Yükte kayma <span class="inline-math">$s=\%2{,}5=0{,}025$</span>: <span class="inline-math">$n_r=n_s(1-s)=1500\times0{,}975=1462{,}5\ \mathrm{d/d}$</span>.</li>
    <li>Rotor akım frekansı: <span class="inline-math">$f_r=0{,}025\times50=1{,}25\ \mathrm{Hz}$</span>. Rotor kayıpları <span class="inline-math">$P_{\text{rotor}}=s P_{\text{hava aralığı}}$</span> kadardır; kayma küçüldükçe verim artar.</li>
    <li>Mekanik açısal hız: <span class="inline-math">$\omega_r=2\pi n_r/60=2\pi\times1462{,}5/60\approx153{,}15\ \mathrm{rad/s}$</span> (yaklaşık 1462 d/d).</li>
  </ol>
</div>

<h3>V/f kontrolü ve alan zayıflatma</h3>
<p>Makinenin hava aralığı akısı stator gerilimi ve frekansıyla orantılıdır: <span class="inline-math">$\Phi \propto V_s/f_s$</span> (stator direnci ve kaçak reaktans ihmal edilerek). Akıyı sabit tutmak için düşük frekanslarda gerilimi orantılı düşürmek gerekir; yoksa çekirdek doyar, mıknatıslanma akımı ve kayıplar hızla artar. Anma noktasının üzerinde ise gerilim DC bara sınırına ulaştığından frekans artırılırken gerilim sabit kalır ve akı frekansla ters orantılı azalır:</p>
<div class="fcard">
  <span class="flabel">V/f VE ALAN ZAYIFLATMA</span>
  <div class="fmath">$$\frac{V_s}{f_s}=\text{sabit}\ (f_s\le f_{\text{anma}),\qquad T_{\max}\propto\left(\frac{V_s}{f_s}\right)^2,\qquad P_{\max}\approx\text{sabit}\ (f_s>f_{\text{anma})$$</div>
  <p>Düşük frekanslarda stator direnci üzerindeki <span class="inline-math">$I_s R_s$</span> düşümü oransal olarak büyür; bu yüzden <span class="inline-math">$V_s$</span>’ye düşük hızda bir miktar gerilim eklenir (IR telafisi). Skaler V/f kontrolünde tork, yük açısı ve kayma kendiliğinden ayarlanır; ancak hızlı tork yanıtı ve hassas tork denetimi mümkün değildir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 400 V / 50 Hz motorun V/f eğrisi</h4>
  <ol>
    <li>Anma oranı: <span class="inline-math">$V/f=400/50=8\ \mathrm{V/Hz}$</span>.</li>
    <li><span class="inline-math">$f=30\ \mathrm{Hz}$</span>: <span class="inline-math">$V=8\times30=240\ \mathrm{V}$</span>; <span class="inline-math">$f=10\ \mathrm{Hz}$</span>: <span class="inline-math">$V=80\ \mathrm{V}$</span>.</li>
    <li>10 Hz’de stator direnci <span class="inline-math">$R_s=0{,}5\ \Omega$</span> ve akım <span class="inline-math">$I=12\ \mathrm{A}$</span> ise direnç düşümü <span class="inline-math">$6\ \mathrm{V}$</span>’tur; akıyı korumak için komut yaklaşık <span class="inline-math">$80+6=86\ \mathrm{V}$</span>’a çıkarılır (yaklaşık <span class="inline-math">$R_s I$</span> vektörel telafisiyle).</li>
    <li><span class="inline-math">$f=75\ \mathrm{Hz}$</span>’de gerilim 400 V’ta kalır: <span class="inline-math">$V/f=5{,}33$</span>. Akı <span class="inline-math">$V/f$</span> ile orantılı olduğundan anma değerinin <span class="inline-math">$50/75=0{,}667$</span> katına, yani yüzde 66,7’sine düşer. Sabit güç bölgesinde tork <span class="inline-math">$1/f$</span> ile azalır: <span class="inline-math">$T(75)=T_{\text{anma}}\times50/75=0{,}667\,T_{\text{anma}}$</span>.</li>
  </ol>
</div>

<h3>Clarke ve Park dönüşümleri</h3>
<p>Üç fazlı akımların toplamı sıfırdır (<span class="inline-math">$i_a+i_b+i_c=0$</span>); dolayısıyla yalnızca iki bağımsız bileşen vardır. Genlik korunumlu Clarke dönüşümü üç fazı durağan <span class="inline-math">$\alpha\beta$</span> eksenlerine indirger; Park dönüşümü ise bu eksenleri rotor akısıyla birlikte <span class="inline-math">$\theta$</span> açısıyla döndürür:</p>
<div class="fcard">
  <span class="flabel">CLARKE VE PARK (GENLİK KORUNUMLU)</span>
  <div class="fmath">$$i_\alpha=\tfrac{2}{3}\left(i_a-\tfrac{1}{2}i_b-\tfrac{1}{2}i_c\right),\qquad i_\beta=\tfrac{2}{3}\cdot\tfrac{\sqrt3}{2}\left(i_b-i_c\right)$$</div>
  <div class="fmath">$$i_d=i_\alpha\cos\theta+i_\beta\sin\theta,\qquad i_q=-i_\alpha\sin\theta+i_\beta\cos\theta$$</div>
  <p>Dengeli sinüzoidal akımlarda <span class="inline-math">$i_\alpha,i_\beta$</span> sabit genlikli ve <span class="inline-math">$\omega$</span> açısal hızıyla dönen bir vektör oluşturur. Rotor akısı <span class="inline-math">$\theta$</span> ile hizalandığında <span class="inline-math">$i_d$</span> ve <span class="inline-math">$i_q$</span> DC büyüklükler olur; böylece AC motorun torku iki DC akım gibi denetlenebilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Clarke-Park dönüşümü sayısal örnek</h4>
  <ol>
    <li><span class="inline-math">$i_a=10\ \mathrm{A}$</span>, <span class="inline-math">$i_b=i_c=-5\ \mathrm{A}$</span> olsun. <span class="inline-math">$i_\alpha=\tfrac23(10+2{,}5+2{,}5)=\tfrac23\times15=10\ \mathrm{A}$</span>; <span class="inline-math">$i_\beta=\tfrac23\cdot\tfrac{\sqrt3}{2}(-5+5)=0$</span>.</li>
    <li>Rotor akı açısı <span class="inline-math">$\theta=30^\circ$</span>: <span class="inline-math">$i_d=10\cos30^\circ+0=8{,}66\ \mathrm{A}$</span>, <span class="inline-math">$i_q=-10\sin30^\circ+0=-5{,}0\ \mathrm{A}$</span>.</li>
    <li>Anlık akım vektörünün büyüklüğü korunur: <span class="inline-math">$\sqrt{i_d^2+i_q^2}=\sqrt{8{,}66^2+5^2}=10\ \mathrm{A}$</span>; Park dönüşümü bir döndürmedir, uzunluğu değiştirmez.</li>
    <li>Yüzey mıknatıslı motor için <span class="inline-math">$p_p=4$</span> kutup çifti, <span class="inline-math">$\lambda_m=0{,}10\ \mathrm{Wb}$</span>, <span class="inline-math">$i_d=0$</span> ve <span class="inline-math">$i_q=50\ \mathrm{A}$</span>: <span class="inline-math">$T=\tfrac32 p_p \lambda_m i_q=\tfrac32\times4\times0{,}10\times50=30\ \mathrm{N\cdot m}$</span>.</li>
  </ol>
</div>

<h3>Tork denklemi ve FOC döngüsü</h3>
<div class="fcard">
  <span class="flabel">d−q ÇERÇEVESİNDE TORK</span>
  <div class="fmath">$$T_e=\tfrac32 p_p\left(\lambda_d i_q-\lambda_q i_d\right)=\tfrac32 p_p\left[\lambda_m i_q+(L_d-L_q)i_d i_q\right]$$</div>
  <p>İkinci terim relüktans torkudur; iç mıknatıslı (IPM) motorlarda <span class="inline-math">$L_d<L_q$</span> olduğundan negatif <span class="inline-math">$i_d$</span> pozitif tork katkısı sağlar (MTPA). Yüzey mıknatıslı (SPMSM) motorlarda <span class="inline-math">$L_d\approx L_q$</span> olduğundan en verimli çalışma <span class="inline-math">$i_d=0$</span> ile olur. Hız arttıkça gerilim sınırı <span class="inline-math">$\sqrt{v_d^2+v_q^2}\le V_{\max}$</span> devreye girer; negatif <span class="inline-math">$i_d$</span> akıyı zayıflatır ve hızı yükseltir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — 30 N·m torkta güç ve alan zayıflatma</h4>
  <ol>
    <li>Örnek 3’teki motor <span class="inline-math">$n=3000\ \mathrm{d/d}$</span> hızla dönsün: <span class="inline-math">$\omega_m=2\pi\times3000/60=314{,}16\ \mathrm{rad/s}$</span>.</li>
    <li>Mekanik güç: <span class="inline-math">$P=T\omega_m=30\times314{,}16=9425\ \mathrm{W}\approx9{,}42\ \mathrm{kW}$</span>. Verim <span class="inline-math">$\%95$</span> ise elektriksel giriş <span class="inline-math">$\approx9{,}92\ \mathrm{kW}$</span>.</li>
    <li>Elektriksel açısal hız: <span class="inline-math">$\omega_e=p_p\omega_m=4\times314{,}16=1256{,}6\ \mathrm{rad/s}$</span>; zıt elektromotor kuvvet tepe değeri <span class="inline-math">$E=\lambda_m\omega_e=0{,}10\times1256{,}6=125{,}7\ \mathrm{V}$</span> (faz başına).</li>
    <li>Hız iki katına çıkarılıp gerilim sınırına takılınca akı zayıflatılır: <span class="inline-math">$\lambda_m$</span> etkin olarak yarıya iner; aynı akım sınırında tork yarıya düşer, güç sabit kalır. Negatif <span class="inline-math">$i_d$</span> bu bölgede sürekli <span class="inline-math">$-I_d$</span> kaybı demektir; motorun toplam akımı <span class="inline-math">$\sqrt{i_d^2+i_q^2}\le I_{\max}$</span> dairesinde kalır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Kutup sayısı ile kutup çifti sayısını karıştırmak: senkron hız formülü <span class="inline-math">$n_s=120f/p_{\text{kutup}}$</span> kullanırken elektriksel açı ve tork denklemleri <span class="inline-math">$p_p=p_{\text{kutup}}/2$</span> kutup çifti sayısını kullanır. 4 kutuplu bir motorda <span class="inline-math">$p_p=2$</span>’dir; tork denklemine 4 yazmak torku iki katı hatalı hesaplamaya yol açar. Bir diğer yaygın hata, FOC’ta <span class="inline-math">$i_d$</span> ve <span class="inline-math">$i_q$</span>’nun yerini değiştirmek ya da Park açısı için hızı yanlış entegre etmektir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Motor sürücüsü testlerinde dönen makine çevresinde koruyucu kapak, acil durdurma ve mekanik yük güvenliği olmadan çalışmayın; ani tork sıçraması kaplin veya mili fırlatabilir. Sensörlü FOC’ta enkoder sıfır açısı (offset) kalibrasyonu yanlışsa motor tork üretmez ve aşırı akım çeker; kalibrasyonu düşük akım ve kilitli rotorla yapın. Akım probu ve yüksek gerilimli DC bara ölçümlerinde izolasyon kurallarına uyun; DC link kondansatörlerini deşarj etmeden sürücü terminallerine dokunmayın.
</div>
`;
