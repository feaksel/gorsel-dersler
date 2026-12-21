export default String.raw`
<h3>Radar denklemi ve karıştırma oranı</h3>
<p>Bu bölüm elektronik harbin sayısal omurgasıdır. Radar hedefe iki yönlü bir yol kat eden güç gönderir; karıştırıcı ise tek yönlü bir gürültü kaynağıdır. Bu asimetri, uzakta karıştırıcıyı güçlü, yakında ise radarı güçlü kılar. Aşağıdaki denklemler açık kaynak ders kitaplarının (Skolnik, Adamy, Poisel) standart modelleridir.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Tüm sayısal örnekler öğretici varsayımlardır; gerçek bir sistemin gücü, frekansı veya menzili değildir. Amaç denklemlerin nasıl davrandığını görmektir.
</div>

<h3>Monostatik radar denklemi</h3>
<p>Heften dönen yankı gücü:</p>
<p>$$P_r = \frac{P_t G^2 \lambda^2 \sigma}{(4\pi)^3 R^4 L}$$</p>
<p>Burada $P_t$ tepe gücü, $G$ anten kazancı, $\lambda$ dalga boyu, $\sigma$ radar kesit alanı, $R$ menzil ve $L$ toplam kayıptır. Gürültü tabanı $N = k T_0 B F$ olup $290\ \text{K}$’de $kT_0 \approx -174\ \text{dBm/Hz}$’dir. Alıcı girişindeki SNR:</p>
<p>$$\text{SNR} = \frac{P_r}{N} = \frac{P_t G^2 \lambda^2 \sigma}{(4\pi)^3 R^4 k T_0 B F L}$$</p>

<div class="worked">
  <h4>Çözümlü örnek 1: X bandı radar ve gürültü tabanı</h4>
  <ol>
    <li>Varsayım: $P_t = 100\ \text{kW} = 80\ \text{dBm}$, $G = 30\ \text{dBi}$, $f = 10\ \text{GHz}$ ($\lambda \approx 0{,}03\ \text{m}$), $\sigma = 2\ \text{m}^2$, $R = 50\ \text{km}$, $L = 3\ \text{dB}$.</li>
    <li>Desibel formu: $P_r = P_t + 2G + 20\log\lambda + 10\log\sigma - 30\log(4\pi) - 40\log R - L$.</li>
    <li>$P_r = 80 + 60 - 30{,}46 + 3{,}01 - 32{,}98 - 187{,}96 - 3 \approx -111{,}4\ \text{dBm}$.</li>
    <li>Gürültü ($B = 1\ \text{MHz}$, $F = 3\ \text{dB}$): $N = -174 + 10\log(10^6) + 3 = -111{,}0\ \text{dBm}$.</li>
    <li>$\text{SNR} \approx -0{,}4\ \text{dB}$: ham yankı gürültünün hemen altında. Darbe sıkıştırma ve uzun gözlem süresi işleme kazancı ekler.</li>
  </ol>
</div>

<h3>Radar kesit alanı (RCS)</h3>
<p>RCS, hedefin radar dalgasına ne kadar büyük yansıtıcı gibi göründüğüdür ve $1\ \text{m}^2$’ye göre $\text{dBsm} = 10\log_{10}(\sigma/1\ \text{m}^2)$ ile ifade edilir. Küre için $\sigma = \pi r^2$; yarım metre yarıçaplı küre $\sigma = \pi(0{,}5)^2 \approx 0{,}785\ \text{m}^2 \approx -1{,}05\ \text{dBsm}$ olur. Düz levha ve uçak gibi cisimlerde RCS bakış açısına göre güçlü loblar ve derin sıfırlar gösterir.</p>

<h3>Karıştırma denklemi</h3>
<p>Kendini koruyan, alıcı bandıyla uyumlu (nokta) bir gürültü karıştırıcısı için:</p>
<p>$$\frac{J}{S} = \frac{4\pi\, P_j G_j\, R^2}{P_t G_t\, \sigma}\cdot\frac{B_r}{B_j}\cdot\frac{G_{rj}}{G_r}\cdot\frac{1}{L_j'}$$</p>
<p>Ana hüzmede $G_{rj}/G_r = 1$, kayıplar ihmal edilirse klasik form elde edilir:</p>
<p>$$\left(\frac{J}{S}\right)_{dB} = 10\log_{10}\frac{P_j G_j}{P_t G_t} + 10\log_{10}\frac{4\pi R^2}{\sigma} + 10\log_{10}\frac{B_r}{B_j}$$</p>
<p>Kilometre ve metrekare ile sabit terim $10\log_{10}(4\pi\times10^6) \approx 71{,}0\ \text{dB}$’dir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: J/S hesabı ve bant cezası</h4>
  <ol>
    <li>Varsayım: $P_t = 100\ \text{kW}$, $G_t = 30\ \text{dBi}$, $P_j = 10\ \text{W}$, $G_j = 10\ \text{dBi}$, $\sigma = 2\ \text{m}^2$, $R = 30\ \text{km}$, $B_r = B_j = 1\ \text{MHz}$.</li>
    <li>Güç-kazanç oranı: $10\log_{10}(100/10^8) = -60{,}0\ \text{dB}$.</li>
    <li>Menzil–kesit terimi: $10\log_{10}(4\pi (30\,000)^2 / 2) = 97{,}5\ \text{dB}$ (71,0 + 20log30 − 10log2 = 71,0 + 29,54 − 3,01 = 97,5).</li>
    <li>Toplam ideal J/S $= -60{,}0 + 97{,}5 = +37{,}5\ \text{dB}$; radar kaybı 3 dB ise yankı düştüğü için oran $+40{,}5\ \text{dB}$ olur.</li>
    <li>Karıştırıcı aynı gücü 100 MHz’e yayarsa $B_r/B_j = 1/100$ → $-20\ \text{dB}$ ceza: J/S $+17{,}5\ \text{dB}$’ye iner.</li>
  </ol>
</div>

<h3>Yakma menzili</h3>
<p>J/S, kendini koruyan geometride $R^2$ ile büyüdüğü için uzakta yüksek, yakında düşüktür. J/S’nin radarın tolere ettiği $K = (J/S)_{req}$ eşiğine indiği menzil yakma menzilidir:</p>
<p>$$R_{bt} = \sqrt{\frac{K\,\sigma\,P_t G_t\,B_j}{4\pi\,P_j G_j\,B_r}}$$</p>
<p>Uzak destek karıştırmasında $R_j$ sabit kaldığı için J/S $\propto R_t^4/R_j^2$ olur ve yakma menzili dördüncü kökle gelir:</p>
<p>$$R_{bt} = \left[\frac{K\,\sigma\,P_t G_t\,R_j^2\,B_j}{4\pi\,P_j G_j\,B_r}\right]^{1/4}$$</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Yakma menzili ve güç ölçeklemesi</h4>
  <ol>
    <li>Varsayım: $P_t = 100\ \text{kW}$, $G_t = 30\ \text{dBi}$, $\sigma = 5\ \text{m}^2$, $P_j = 1\ \text{W}$, $G_j = 6\ \text{dBi}$, eşik $K = 10^{0{,}3} \approx 2{,}0$ ($+3\ \text{dB}$), $B_r = B_j$.</li>
    <li>$R_{bt} = \sqrt{2{,}0 \cdot 5 \cdot 10^8 / (4\pi \cdot 3{,}98)} \approx 4470\ \text{m} \approx 4{,}47\ \text{km}$.</li>
    <li>Karıştırıcı gücü 4 katına ($4\ \text{W}$) çıkarsa $R_{bt}$ yarıya iner: $2{,}23\ \text{km}$.</li>
    <li>Hedef RCS’i 4 kat küçülürse yakma menzili yine yarıya iner. Düşük gözlenebilirlik ve karıştırma aynı yönde çalışır.</li>
  </ol>
</div>

<h3>Sık yapılan hata</h3>
<p><strong>Yakma menzilini sabit bir sayı sanmak.</strong> $R_{bt}$; radarın moduna, kabul ettiği J/S eşiğine, bant genişliğine, kayıplara, anten hüzme kazancına ve karıştırıcının polarizasyon/geometrisine bağlıdır. “J/S = 0 dB” ile “J/S = +10 dB” eşiği arasında yakma menzili $\sqrt{10} \approx 3{,}16$ kat değişir. Hangi eşiğin kullanıldığı her hesapta açıkça yazılmalıdır.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir karıştırma senaryosunu değerlendirirken önce birimleri ve geometriyi çizin: radar nerede, hedef nerede, karıştırıcı nerede, hangi anten hüzmesi devrede? Denklem doğru olsa bile yanlış geometri (örneğin ana hüzme yerine yan hüzme kazancı kullanmak) sonucu onlarca desibel kaydırır.
</div>
`;
