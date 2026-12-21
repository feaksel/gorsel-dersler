export default String.raw`
<h3>Termal gürültü ve gürültü sayısı</h3>
<p>Her iletken, mutlak sıfırın üzerindeki sıcaklığı nedeniyle yük taşıyıcılarının rastgele ısıl hareketinden doğan gürültü üretir. Beyaz gürültü olarak modellenen bu gürültünün bir hertzlik banttaki gücü <span class="inline-math">$kT$</span>’dir:</p>
<div class="fcard"><span class="flabel">TERMAL GÜRÜLTÜ VE GÜRÜLTÜ TABANI</span>
<div class="fmath">$$N_{\text{Hz}}=kT_0\approx1{,}38\times10^{-23}\cdot290=4{,}00\times10^{-21}\ \text{W/Hz}=-173{,}98\ \text{dBm/Hz}$$</div>
<div class="fmath">$$N_{\text{dBm}}=-174+10\log_{10}B_{\text{Hz}}+\mathrm{NF}=kTB\cdot F$$</div>
<p>Bant genişliği 10 kat artarsa gürültü gücü 10 dB artar. Örneğin 20 MHz bantta termal taban <span class="inline-math">$-174+73{,}01=-100{,}99\ \text{dBm}$</span>; 3 dB gürültü sayısıyla <span class="inline-math">$-97{,}99\ \text{dBm}$</span> olur.</p></div>
<p>Bir yükseltecin eklediği gürültü <strong>gürültü sayısı</strong> <span class="inline-math">$F$</span> ile ifade edilir: girişteki SNR’nin çıkıştaki SNR’ye oranı. <span class="inline-math">$F\ge1$</span>’dir; desibel cinsinden <span class="inline-math">$\mathrm{NF}=10\log_{10}F$</span>’dir. Eşdeğer gürültü sıcaklığı <span class="inline-math">$T_e=(F-1)T_0$</span> cihazın kendi eklediği gürültüyü girişe indirger. Örneğin NF 3 dB → <span class="inline-math">$F=10^{0{,}3}=1{,}995$</span>, <span class="inline-math">$T_e=0{,}995\cdot290=288{,}6\ \text{K}$</span>.</p>

<h3>Kaskad gürültü (Friis formülü) ve LNA</h3>
<p>Bir alıcı zincirinin toplam gürültüsü, her katın gürültü sayısı ve önceki katların kazancıyla belirlenir:</p>
<div class="fcard"><span class="flabel">FRİİS KASKAD GÜRÜLTÜ FORMÜLÜ</span>
<div class="fmath">$$F_{\text{toplam}}=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}+\cdots+\frac{F_n-1}{G_1G_2\cdots G_{n-1}}$$</div>
<p><span class="inline-math">$G_i$</span> doğrusal kazançtır (<span class="inline-math">$G_i=10^{G_{i,\text{dB}}/10}$</span>). Formülün mesajı açıktır: ilk katın gürültüsü ve kazancı toplamı belirler. Bir kayıp (örneğin kablo) ilk kata konduğunda <span class="inline-math">$F_{\text{kablo}}=L$</span> ve <span class="inline-math">$G_{\text{kablo}}=1/L$</span> olduğundan sonraki katların gürültü katkısı <span class="inline-math">$L$</span> ile çarpılır; kayıp LNA’nın gürültüsünü de doğrudan artırır.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1 — LNA + karıştırıcı + IF yükselteci</h4>
  <ol>
    <li>LNA: <span class="inline-math">$G_1=15\ \text{dB}=31{,}62$</span>, <span class="inline-math">$\mathrm{NF}_1=1{,}2\ \text{dB}$</span> → <span class="inline-math">$F_1=10^{0{,}12}=1{,}318$</span>.</li>
    <li>Karıştırıcı: <span class="inline-math">$G_2=8\ \text{dB}=6{,}31$</span>, <span class="inline-math">$\mathrm{NF}_2=7\ \text{dB}$</span> → <span class="inline-math">$F_2=5{,}012$</span>. IF yükselteci: <span class="inline-math">$\mathrm{NF}_3=4\ \text{dB}$</span> → <span class="inline-math">$F_3=2{,}512$</span>.</li>
    <li><span class="inline-math">$F_{\text{toplam}}=1{,}318+(5{,}012-1)/31{,}62+(2{,}512-1)/(31{,}62\cdot6{,}31)$</span>.</li>
    <li><span class="inline-math">$=1{,}318+0{,}1269+0{,}00758=1{,}4527$</span> → <span class="inline-math">$\mathrm{NF}=10\log_{10}(1{,}4527)=1{,}62\ \text{dB}$</span>.</li>
    <li>LNA’dan önce 3 dB kayıplı kablo konursa: <span class="inline-math">$F_{\text{kablo}}=10^{0{,}3}=2{,}0$</span>, <span class="inline-math">$G_k=0{,}5$</span>; <span class="inline-math">$F_{\text{toplam}}=2+(1{,}4527-1)/0{,}5=2{,}905$</span> → <span class="inline-math">$\mathrm{NF}=4{,}63\ \text{dB}$</span> (yaklaşık 3 dB artış).</li>
  </ol>
</div>

<h3>Doğrusalsızlık: P1dB, IP3 ve SFDR</h3>
<p>Gerçek yükselteçler ve karıştırıcılar yalnızca küçük sinyallerde doğrusaldır. Çıkış gücü arttıkça kazanç sıkışır; <strong>1 dB sıkışma noktası (P1dB)</strong>, küçük sinyal kazancının 1 dB düştüğü giriş/çıkış gücüdür. İki tonlu testte <span class="inline-math">$f_1,f_2$</span> tonları, üçüncü mertebeden <span class="inline-math">$2f_1-f_2$</span> ve <span class="inline-math">$2f_2-f_1$</span> bozulma ürünleri üretir; bu ürünlerin çıkış gücü giriş gücünün küpüyle büyür (girişte her +1 dB’ye karşılık +3 dB).</p>
<div class="fcard"><span class="flabel">IP3, OIP3 VE SFDR</span>
<div class="fmath">$$\mathrm{OIP3}=\mathrm{IIP3}+G_{\text{dB}}, \qquad \mathrm{SFDR}=\frac{2}{3}\left(\mathrm{IIP3}-N_{\text{giriş}}\right)$$</div>
<p><span class="inline-math">$\mathrm{IIP3}$</span>, temel ton doğrusu ile üçüncü mertebeden bozulma doğrusunun sanal kesişiminin girişe indirgenmiş gücüdür. SFDR (spurious-free dynamic range), bozulma ürünlerinin gürültü tabanına eşitlendiği giriş gücü aralığıdır. Girişe indirgenmiş gürültü tabanı <span class="inline-math">$N_{\text{giriş}}=-174+10\log_{10}B+\mathrm{NF}$</span>’dir.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2 — SFDR hesabı</h4>
  <ol>
    <li>Bir alıcıda <span class="inline-math">$\mathrm{IIP3}=+10\ \text{dBm}$</span>, bant genişliği 200 kHz, toplam NF 5 dB, kazanç 20 dB.</li>
    <li>Girişe indirgenmiş gürültü tabanı: <span class="inline-math">$-174+10\log_{10}(2\times10^5)+5=-174+53{,}01+5=-115{,}99\ \text{dBm}$</span>.</li>
    <li><span class="inline-math">$\mathrm{SFDR}=\tfrac{2}{3}(10-(-115{,}99))=\tfrac{2}{3}\cdot125{,}99=83{,}99\ \text{dB}$</span>.</li>
    <li><span class="inline-math">$\mathrm{OIP3}=10+20=+30\ \text{dBm}$</span>. Bant 20 MHz’e çıkarsa gürültü tabanı 20 dB yükselir (−95,99 dBm) ve SFDR <span class="inline-math">$\tfrac{2}{3}\cdot105{,}99=70{,}66\ \text{dB}$</span>’ye düşer.</li>
  </ol>
</div>

<h3>Alıcı ve verici mimarileri</h3>
<p><strong>Süperheterodin alıcı:</strong> RF sinyali önce düşük gürültülü yükselteçten, ardından karıştırıcıda yerel osilatörle çarpılarak sabit bir ara frekansa (IF) indirilir. Ayna frekansı <span class="inline-math">$f_{\text{IMG}}=2f_{\text{LO}}-f_{\text{RF}}$</span> (aşağı çevrimde) RF filtresiyle bastırılmalıdır; IF filtresi ve yükselteci tek frekansta çalıştığı için yüksek seçicilik ve kazanç sağlanır. <strong>Doğrudan çevrim (sıfır-IF) alıcı:</strong> RF sinyali doğrudan tabana indirilir; daha az bileşen ve entegrasyona uygunluk sunar, ancak LO sızıntısı (kendinden karışma), DC ofset, I/Q dengesizliği ve 1/f gürültüsü sorunları vardır. Duyarlılık, istenen minimum SNR’de girişte gereken en düşük güçtür:</p>
<div class="fcard"><span class="flabel">DUYARLILIK VE GÜÇ YÜKSELTEÇ SINIFLARI</span>
<div class="fmath">$$P_{\text{sens}}=-174+10\log_{10}B+\mathrm{NF}+\mathrm{SNR}_{\min}\ (\text{dBm})$$</div>
<p>Örnek: <span class="inline-math">$B=200\ \text{kHz}$</span>, <span class="inline-math">$\mathrm{NF}=5\ \text{dB}$</span>, <span class="inline-math">$\mathrm{SNR}_{\min}=10\ \text{dB}$</span> → <span class="inline-math">$-174+53{,}01+5+10=-105{,}99\ \text{dBm}$</span>. Güç yükselteçleri A (düşük verim, yüksek doğrusallık), AB (yaygın uzlaşma), B, C (yüksek verim, dar bant/doğrusalsızlık) ve anahtarlamalı D/E/F (yüksek verim) sınıflarına ayrılır. Modern vericilerde dijital ön bozulma (DPD) doğrusallığı geri kazandırır.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Duyarlılık ve gürültü tabanı bütçesi</h4>
  <ol>
    <li>20 MHz bantlı bir alıcı <span class="inline-math">$\mathrm{NF}=3\ \text{dB}$</span> ve en az 8 dB SNR istiyor. Girişe indirgenmiş gürültü tabanı: <span class="inline-math">$-174+10\log_{10}(20\times10^6)+3=-174+73{,}01+3=-97{,}99\ \text{dBm}$</span>.</li>
    <li>Duyarlılık: <span class="inline-math">$-97{,}99+8=-89{,}99\ \text{dBm}$</span>. Anten girişindeki bu değerin altındaki sinyaller hedef kaliteyi sağlayamaz.</li>
    <li>Anten önüne 2 dB kayıplı besleme kablosu konursa <span class="inline-math">$F_k=10^{0{,}2}=1{,}585$</span>, <span class="inline-math">$G_k=0{,}631$</span>; toplam <span class="inline-math">$F=1{,}585+(1{,}995-1)/0{,}631=3{,}162$</span> → <span class="inline-math">$\mathrm{NF}=5{,}0\ \text{dB}$</span>. Duyarlılık 2 dB kötüleşir: <span class="inline-math">$-87{,}99\ \text{dBm}$</span>.</li>
    <li>Bant 10 MHz’e düşürülürse gürültü tabanı 3 dB azalır ve duyarlılık <span class="inline-math">$-92{,}99\ \text{dBm}$</span>’e iyileşir. Bant genişliği, gürültü ve veri hızı arasındaki bu ödünleşim link bütçesinde birlikte ele alınmalıdır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: gürültü sayılarını desibel cinsinden toplamak.</strong> Kaskad gürültü formülü <span class="inline-math">$F$</span> ve <span class="inline-math">$G$</span> doğrusal değerlerle çalışır; <span class="inline-math">$\mathrm{NF}$</span> değerlerini doğrudan toplamak yanlıştır. Gürültü tabanını hesaplarken bant genişliğini Hz olarak koymayı, 20 MHz’i 20 yazmamayı unutmayın. SFDR formülündeki <span class="inline-math">$2/3$</span> çarpanı üçüncü mertebeden bozulma için geçerlidir; ikinci mertebeden ürünler için farklıdır. P1dB’yi IP3 ile karıştırmayın: P1dB tek tonlu sıkışma, IP3 iki tonlu bozulma ölçüsüdür.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Alıcı gürültüsünü ölçerken (Y-faktörü yöntemi) girişi 50 Ω ile sonlandırın ve ölçüm öncesi spektrum analizörünün kendi gürültü tabanını kalibre edin. LNA’yı antene mümkün olduğunca yakın yerleştirin, besleme kablosunu kısa tutun ve toprak dönüşünü sağlam yapın. Yükseltecin kararlılığını (kendiliğinden salınım) kontrol edin; giriş/çıkış yüklemesi uygun değilse yükselteç osile edebilir. Yüksek kazançlı zincirlerde giriş seviyesini adım adım artırarak sıkışma noktasını belirleyin.
</div>
`;
