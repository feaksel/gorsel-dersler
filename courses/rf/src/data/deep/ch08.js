export default String.raw`
<h3>Friis denklemi ve serbest uzay yol kaybı</h3>
<p>Serbest uzayda, birbirinden yeterince uzakta (uzak alanda) bulunan ve birbirine bakan iki anten arasındaki güç aktarımı <strong>Friis denklemi</strong> ile verilir. Verici gücü <span class="inline-math">$P_t$</span>, anten kazançları <span class="inline-math">$G_t,G_r$</span> (doğrusal), dalga boyu <span class="inline-math">$\lambda$</span> ve mesafe <span class="inline-math">$d$</span> için:</p>
<div class="fcard"><span class="flabel">FRİİS DENKLEMİ VE FSPL</span>
<div class="fmath">$$P_r=P_t G_t G_r\left(\frac{\lambda}{4\pi d}\right)^2, \qquad \mathrm{FSPL}=\left(\frac{4\pi d}{\lambda}\right)^2$$</div>
<div class="fmath">$$\mathrm{FSPL}_{\text{dB}}=20\log_{10}\!\left(\frac{4\pi d}{\lambda}\right)=32{,}44+20\log_{10}d_{\text{km}}+20\log_{10}f_{\text{MHz}}$$</div>
<p>32,44 sabiti, <span class="inline-math">$d$</span> km ve <span class="inline-math">$f$</span> MHz kullanıldığında ortaya çıkar (<span class="inline-math">$4\pi/c\times10^9$</span> birleşimi). Mesafe veya frekans iki katına çıktığında FSPL 6,02 dB artar. Friis denklemi yalnızca görüş hattı, yansımasız ortam ve uzak alan (<span class="inline-math">$d\ge2D^2/\lambda$</span>) için geçerlidir.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 2,4 GHz, 100 m bağlantı</h4>
  <ol>
    <li><span class="inline-math">$d=0{,}1\ \text{km}$</span>, <span class="inline-math">$f=2400\ \text{MHz}$</span>: <span class="inline-math">$\mathrm{FSPL}=32{,}44+20\log_{10}(0{,}1)+20\log_{10}(2400)$</span>.</li>
    <li><span class="inline-math">$=32{,}44-20+67{,}60=80{,}04\ \text{dB}$</span>.</li>
    <li><span class="inline-math">$P_t=20\ \text{dBm}$</span>, <span class="inline-math">$G_t=G_r=2\ \text{dBi}$</span>, ek kayıp yok: <span class="inline-math">$P_r=20+2+2-80{,}04=-56{,}04\ \text{dBm}$</span>.</li>
    <li>Mesafe 200 m’ye çıkarsa FSPL 86,06 dB olur, alınan güç 6 dB düşerek −62,1 dBm’e iner.</li>
  </ol>
</div>

<h3>Fresnel bölgeleri, görüş hattı ve dünya kabartısı</h3>
<p>İki anten arasındaki enerji yalnızca doğrudan çizgi boyunca değil, çevresindeki elipsoidal hacim içinde de akar. <strong>Fresnel bölgeleri</strong> bu hacmin katmanlarıdır. İlk Fresnel bölgesinin yarıçapı, yükseklik farkı ihmal edilerek:</p>
<div class="fcard"><span class="flabel">FRESNEL YARIÇAPI VE DÜNYA KABARTISI</span>
<div class="fmath">$$r_n=\sqrt{\frac{n\lambda d_1 d_2}{d_1+d_2}}, \qquad r_1=\sqrt{\frac{\lambda d_1 d_2}{d_1+d_2}}, \qquad h\approx\frac{d_1d_2}{2kR_E},\quad k=\frac{4}{3}$$</div>
<p>Pratik kural, ilk Fresnel bölgesinin en az %60’ının engelsiz kalmasıdır. <span class="inline-math">$k=4/3$</span> etkin dünya yarıçapıyla <span class="inline-math">$R_E=6371\ \text{km}$</span> alındığında orta noktadaki kabartı metre cinsinden <span class="inline-math">$h\approx0{,}0589\,d_1(\text{km})\,d_2(\text{km})$</span> olur.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 5 km, 5,8 GHz görüş hattı</h4>
  <ol>
    <li><span class="inline-math">$\lambda=3\times10^8/5{,}8\times10^9=0{,}0517\ \text{m}$</span>.</li>
    <li>Orta nokta <span class="inline-math">$d_1=d_2=2500\ \text{m}$</span>: <span class="inline-math">$r_1=\sqrt{0{,}0517\cdot2500\cdot2500/5000}=\sqrt{64{,}66}=8{,}04\ \text{m}$</span>.</li>
    <li>%60 açıklık: <span class="inline-math">$0{,}6\cdot8{,}04=4{,}82\ \text{m}$</span>. Engel bu sınırın altındaysa kırınım kaybı ihmal edilebilir.</li>
    <li>Orta noktada dünya kabartısı: <span class="inline-math">$h=0{,}0589\cdot2{,}5\cdot2{,}5=0{,}37\ \text{m}$</span>. 40 km’lik bir hat için <span class="inline-math">$d_1=d_2=20\ \text{km}$</span> → <span class="inline-math">$h=0{,}0589\cdot400=23{,}6\ \text{m}$</span>; kule yükseklikleri buna göre ayarlanmalıdır.</li>
  </ol>
</div>

<h3>Atmosfer, yağmur ve çoklu yol</h3>
<p><strong>Atmosferik gaz soğurması:</strong> Su buharı 22 GHz civarında, oksijen 60 GHz civarında güçlü soğurma çizgileri oluşturur. Deniz seviyesinde 60 GHz’de oksijen soğurması yaklaşık 15 dB/km’dir; bu yüzden 60 GHz kısa menzilli yüksek hızlı bağlantılar için kullanılır. 22 GHz ve 183 GHz su buharı çizgileri uydu ve radyo astronomisinde önemlidir.</p>
<p><strong>Yağmur zayıflaması:</strong> ITU-R P.838-3 modeline göre özgül zayıflama <span class="inline-math">$\gamma_R=kR^\alpha$</span> (dB/km) ile verilir; <span class="inline-math">$R$</span> yağış şiddeti (mm/sa), <span class="inline-math">$k$</span> ve <span class="inline-math">$\alpha$</span> frekans ile polarizasyona bağlı katsayılardır. Yatay polarizasyon ve yatay yol için 28 GHz’de <span class="inline-math">$k_H\approx0{,}2051$</span>, <span class="inline-math">$\alpha_H\approx0{,}968$</span>’dir.</p>
<div class="fcard"><span class="flabel">ITU-R P.838-3 (YATAY POLARİZASYON, 28 GHz)</span>
<div class="fmath">$$\gamma_R=0{,}2051\,R^{0{,}968}\ \text{dB/km}$$</div>
<p>Örnek: <span class="inline-math">$R=25\ \text{mm/sa}$</span> → <span class="inline-math">$\gamma_R=0{,}2051\cdot25^{0{,}968}=4{,}62\ \text{dB/km}$</span>; <span class="inline-math">$R=100\ \text{mm/sa}$</span> → <span class="inline-math">$0{,}2051\cdot100^{0{,}968}=17{,}69\ \text{dB/km}$</span>. Gerçek uzun yollarda yağmur yoğunluğu tüm yol boyunca aynı olmadığından P.530 etkin yol uzunluğu kullanılır; ders laboratuvarında yollar ≤20 km için tam yol uzunluğu alınır.</p></div>
<p><strong>Çoklu yol ve sönümlenme:</strong> Sinyal binalardan, zeminden veya sudan yansıyarak birden çok gecikmeyle alıcıya ulaşır. Görüş hattı olmayan ortamlarda alınan zarf <em>Rayleigh</em>, baskın bir doğrudan bileşen varsa <em>Rician</em> dağılımına uyar. Sönümlenmeye karşı çeşitleme (mekân, frekans, zaman, polarizasyon), yönlü antenler, ekolayzer ve 15–30 dB marj kullanılır.</p>

<h3>Link bütçesi: adım adım</h3>
<p>Link bütçesi, verici çıkışından alıcı gürültü tabanına kadar bütün kazanç, kayıp ve marjların tek tabloda toplanmasıdır. Tipik bir bütçe denklemi:</p>
<div class="fcard"><span class="flabel">LİNK BÜTÇESİ VE GÜRÜLTÜ TABANI</span>
<div class="fmath">$$P_r=P_t+G_t-L_{\text{tx}}-\mathrm{FSPL}-L_{\text{atm}}-L_{\text{rain}}+G_r-L_{\text{rx}}$$</div>
<div class="fmath">$$N=-174+10\log_{10}B_{\text{Hz}}+\mathrm{NF}\ (\text{dBm}), \qquad \mathrm{SNR}=P_r-N, \qquad M=\mathrm{SNR}-\mathrm{SNR}_{\min}$$</div>
<p>−174 dBm/Hz, 290 K’de termal gürültü güç spektral yoğunluğudur (<span class="inline-math">$10\log_{10}(kT_0\cdot1000)$</span>).</p></div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 3,5 GHz, 1 km, 100 MHz bant</h4>
  <ol>
    <li><span class="inline-math">$\mathrm{FSPL}=32{,}44+20\log_{10}(1)+20\log_{10}(3500)=32{,}44+0+70{,}88=103{,}32\ \text{dB}$</span>.</li>
    <li>Verici: <span class="inline-math">$P_t=30\ \text{dBm}$</span>, <span class="inline-math">$G_t=12\ \text{dBi}$</span>, besleme kaybı 2 dB, alıcı kazancı 0 dBi, ek kayıp yok: <span class="inline-math">$P_r=30+12-2-103{,}32=-63{,}32\ \text{dBm}$</span>.</li>
    <li>Gürültü tabanı: <span class="inline-math">$N=-174+10\log_{10}(100\times10^6)+7=-174+80+7=-87{,}0\ \text{dBm}$</span>.</li>
    <li><span class="inline-math">$\mathrm{SNR}=-63{,}32-(-87{,}0)=23{,}68\ \text{dB}$</span>. Hedef minimum SNR 10 dB ise marj <span class="inline-math">$13{,}68\ \text{dB}$</span>’dir; yağmur veya sönümlenme bu marjı aşarsa bağlantı düşer.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — 28 GHz mmWave'de yağmur etkisi</h4>
  <ol>
    <li>200 m’lik bağlantıda 25 mm/sa yağış: <span class="inline-math">$L_{\text{rain}}=4{,}62\cdot0{,}2=0{,}92\ \text{dB}$</span>.</li>
    <li>100 mm/sa sağanakta: <span class="inline-math">$17{,}69\cdot0{,}2=3{,}54\ \text{dB}$</span>. 1 km olsaydı kayıp 17,7 dB’ye çıkardı; bu yüzden mmWave bağlantıları kısa menzilli ve yüksek marjlı tasarlanır.</li>
    <li>Aynı 200 m’de 28 GHz FSPL: <span class="inline-math">$32{,}44+20\log_{10}(0{,}2)+20\log_{10}(28000)=32{,}44-13{,}98+88{,}94=107{,}40\ \text{dB}$</span>; yüksek dizi kazancıyla telafi edilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: Friis’i her ortama uygulamak.</strong> Friis denklemi serbest uzay ve uzak alan içindir; bina içi, sokak arası veya engelli yollarda ek kayıp (duvar, gölgeleme, kırınım) modellenmeden hesaplanan güç gerçekte ölçülenden çok iyimser çıkar. Yağmur zayıflamasını frekanstan bağımsız sanmak da yanlıştır: 28 GHz’de 100 mm/sa yağış 17,7 dB/km iken 3,5 GHz’de ihmal edilebilir. Link bütçesinde dBm ve dB birimlerini karıştırmayın; gürültü tabanını hesaplarken bant genişliğini Hz cinsinden koymayı unutmayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Saha keşfinde yalnızca harita mesafesine bakmayın: Fresnel bölgesini kesecek ağaçlar, yeni yapılar ve mevsimsel yaprak örtüsü menzili değiştirir. Kule yüksekliği ve anten eğimini (downtilt) ayarlarken dünya kabartısını ve bitki payını ekleyin. Ölçüm modunda RSSI ve SNR’yi birlikte izleyin; sinyal gücü yüksek olsa bile gürültü tabanı yükseldiyse (girişim) link kalitesi düşer. Yağmur marjını iklim verisine göre seçin, yıllık en kötü sağanak için ayrı senaryo hesaplayın.
</div>
`;
