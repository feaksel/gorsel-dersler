export default String.raw`
<h3>VNA ile ölçüm: ekrandaki izi doğru okumak</h3>
<p>Vektör ağ analizörü, iki kapılı bir devrenin S parametrelerini frekansa göre hem genlik hem faz olarak ölçer. Ekranda logaritmik büyüklük (dB), faz, Smith izi, VSWR veya grup gecikmesi gösterilebilir. Bir filtrenin merkez frekansında <span class="inline-math">$S_{11}=-16\ \text{dB}$</span> ve <span class="inline-math">$S_{21}=-1{,}2\ \text{dB}$</span> okunuyorsa:</p>
<div class="fcard"><span class="flabel">S₁₁ VE S₂₁ OKUMALARI</span>
<div class="fmath">$$|S_{11}|=10^{-16/20}=0{,}1585, \qquad \mathrm{VSWR}=\frac{1+0{,}1585}{1-0{,}1585}=1{,}377, \qquad \mathrm{RL}=16\ \text{dB}$$</div>
<div class="fmath">$$|S_{21}|=10^{-1{,}2/20}=0{,}871, \qquad \frac{P_{\text{çıkış}}}{P_{\text{giriş}}}=10^{-1{,}2/10}=0{,}759\ (\%75{,}9)$$</div>
<p>Doğru ölçüm için: kalibrasyon düzlemi konektör yüzüne taşınmış olmalı; kablolar sabit tutulmalı; kaynak gücü DUT’u sıkıştırmayacak kadar düşük seçilmeli; IF bant genişliği ve ortalama gürültü ile ölçüm süresi arasında denge kurulmalıdır. Zaman alanı geçitleme (time-domain gating), bir konektördeki yansımayı DUT’un yansımasından ayırmak için kullanılır.</p></div>

<h3>Spektrum analizörü: süpürmeli alıcı</h3>
<p>Spektrum analizörü, sinyalin gücünü frekansın fonksiyonu olarak gösteren süpürmeli bir alıcıdır. Yerel osilatör bir bant filtresini (RBW) frekans boyunca kaydırır; her noktada algılayıcı ortalama gücü ölçer. Ekranda görünen ortalama gürültü tabanı, RBW ve cihazın gürültü sayısına bağlıdır:</p>
<div class="fcard"><span class="flabel">SPEKTRUM ANALİZÖRÜ GÜRÜLTÜ TABANI</span>
<div class="fmath">$$N_{\text{ekran}}\approx-174+10\log_{10}(\mathrm{RBW})+\mathrm{NF}\ (\text{dBm})$$</div>
<p>RBW 10 kHz ve NF 20 dB için <span class="inline-math">$-174+40+20=-114\ \text{dBm}$</span>. RBW 10 kat azaltılırsa taban 10 dB düşer (−124 dBm), fakat süpürme süresi uzar. VBW (video bant genişliği) ortalamayı ve izin dalgalanmasını etkiler; ölçüm doğruluğu için giriş zayıflatıcısı, ön seçici ve kalibrasyon dikkate alınmalıdır. Spektrum analizörüyle taşıyıcı gücü, harmonikler, istenmeyen yayınlar (spur), komşu kanal gücü (ACPR), işgal edilen bant genişliği (OBW) ve faz gürültüsü ölçülür.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1 — RBW ve gürültü tabanı</h4>
  <ol>
    <li>RBW 10 kHz, NF 20 dB: <span class="inline-math">$N=-174+10\log_{10}(10^4)+20=-114\ \text{dBm}$</span>.</li>
    <li>RBW 1 kHz’e düşürülürse: <span class="inline-math">$-174+30+20=-124\ \text{dBm}$</span>; 10 dB iyileşme.</li>
    <li>RBW 1 MHz’e çıkarılırsa: <span class="inline-math">$-174+60+20=-94\ \text{dBm}$</span>. Görünen taban 20 dB yükselir, ancak geniş bantlı sinyallerin toplam gücü daha doğru okunur.</li>
  </ol>
</div>

<h3>Yazılım tanımlı radyo, jeneratör ve güç ölçümü</h3>
<p><strong>Yazılım tanımlı radyo (SDR):</strong> Anten sinyali ön seçici ve düşük gürültülü yükselteçten geçirilir, bir tuner/karıştırıcıyla ara frekansa veya doğrudan tabana indirilir, analog-dijital çeviriciyle (ADC) örneklenir ve bundan sonraki demodülasyon, filtreleme ve spektrum analizi sayısal işaretçide (DSP/FFT) yapılır. SDR başarımını belirleyen parametreler dinamik aralık, IIP3, görüntü bastırma, ADC bit sayısı ve örnekleme saati jitteridir. <strong>Sinyal jeneratörü</strong> sürekli dalga (CW), süpürme, iki tonlu (IMD ölçümü), AWGN veya modülasyonlu çerçeve üretebilir. <strong>Güç ölçer</strong> ve <strong>frekans sayacı</strong> ölçülen seviye ve frekansı bağımsız olarak doğrular.</p>
<div class="fcard"><span class="flabel">KAZANÇ ÖLÇÜMÜ</span>
<div class="fmath">$$G_{\text{dB}}=P_{\text{out,dBm}}-P_{\text{in,dBm}}, \qquad P_{\text{sens}}=P_{\text{in,min}}+\text{belirsizlik}$$</div>
<p>Örneğin jeneratörden −20,0 dBm verilip DUT çıkışında 0,00 dBm ölçülürse kazanç 20,0 dB’dir. Kablolar, adaptörler ve cihaz kalibrasyonu ölçüm belirsizliğini oluşturur; belirsizlik bütçesi raporlanmadan ölçüm tamamlanmış sayılmaz.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2 — İki tonlu IP3 ve kazanç ölçümü</h4>
  <ol>
    <li>Bir yükseltece iki eşit ton, her biri −25 dBm girişle veriliyor. Çıkışta temel tonlar −5 dBm (kazanç 20 dB) ölçülüyor.</li>
    <li>Üçüncü mertebeden bozulma ürünleri çıkışta −65 dBm ölçülüyor: temel tona göre 60 dB aşağıda.</li>
    <li>Kesişim noktası: bozulma her +1 dB girişte +3 dB arttığından, temel tonun bozulmayı 60 dB kapatması için girişin <span class="inline-math">$60/2=30\ \text{dB}$</span> artması gerekir. <span class="inline-math">$\mathrm{OIP3}\approx-5+30=+25\ \text{dBm}$</span>, <span class="inline-math">$\mathrm{IIP3}=25-20=+5\ \text{dBm}$</span>.</li>
    <li>Bu değerler yalnızca yükselteç sıkışma bölgesine girmeden, küçük sinyal doğrusal bölgesinde geçerlidir.</li>
  </ol>
</div>

<h3>Saha ölçümü, EMC ön uyum ve standartlar</h3>
<p><strong>EMC (elektromanyetik uyumluluk)</strong> iki yönlüdür: bir cihazın yaydığı emisyonun sınırların altında kalması (emisyon) ve dış elektromanyetik alanlara/geçici darbelere karşı çalışmaya devam etmesi (bağışıklık). Yasal emisyon ölçümleri yarı yankısız odada (SAC) veya açık saha test sahasında (OATS) yapılır. Örneğin CISPR 32 Class B multimedya cihazları için 10 m ölçüm mesafesinde ışıyan emisyon sınırı 30–230 MHz aralığında <span class="inline-math">$30\ \text{dB}\mu\text{V/m}$</span>, 230–1000 MHz aralığında <span class="inline-math">$37\ \text{dB}\mu\text{V/m}$</span> (quasi-peak) düzeyindedir.</p>
<div class="fcard"><span class="flabel">BAĞIŞIKLIK STANDARTLARI (IEC 61000-4 SERİSİ)</span>
<table>
  <thead><tr><th>Standart</th><th>Test</th><th>Tipik seviyeler</th></tr></thead>
  <tbody>
    <tr><td>IEC 61000-4-2</td><td>Elektrostatik deşarj (ESD)</td><td>Temas ±4/±8 kV, hava ±8/±15 kV (seviye 2–4)</td></tr>
    <tr><td>IEC 61000-4-3</td><td>Işıyan RF alan bağışıklığı</td><td>80 MHz–6 GHz, 3 V/m (seviye 2–3)</td></tr>
    <tr><td>IEC 61000-4-4</td><td>Hızlı geçici darbe (EFT)</td><td>Güç hattı ±1 kV, sinyal ±0,5 kV (tipik)</td></tr>
  </tbody>
</table>
<p>Ön uyumluluk ölçümleri geliştirme maliyetini düşürür: yakın alan probuyla kart üzerindeki sıcak noktalar bulunur, LISN ile güç hattı iletken emisyonu ölçülür, spektrum analizörü ve anten faktörüyle ışıyan emisyon taranır. Tipik düzeltmeler: ferrit boncuklar, ekranlama, toprak düzeni, filtreleme, yavaş kenarlar ve kablo yönlendirmesi.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 3 — CISPR 32 marjı ve ölçüm belirsizliği</h4>
  <ol>
    <li>288 MHz’de ölçülen tepe <span class="inline-math">$29{,}5\ \text{dB}\mu\text{V/m}$</span>, sınır 37 dBµV/m ise görünen marj <span class="inline-math">$7{,}5\ \text{dB}$</span>’dir.</li>
    <li>Ancak ölçüm belirsizliği ±3–4 dB ise en kötü durumda marj 3,5 dB’ye iner; bu nedenle ön uyumlulukta hedef en az 6 dB marj bırakmaktır.</li>
    <li>Elde 29,5 dBµV/m’lik bir spur varsa, kaynağını bulmak için yakın alan probuyla kart taranır ve ilgili saat/DC-DC dönüştürücü üzerinde ferrit, ekran veya filtre uygulanır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: kalibrasyon düzlemini ve RBW’yi görmezden gelmek.</strong> VNA ölçümünde kabloyu kalibre ettikten sonra değiştirmek veya konektörü gevşetmek sonucu bozar. Spektrum analizöründe RBW’yi değiştirince gürültü tabanının değiştiğini unutup iki ölçümü karşılaştırmak yanıltıcıdır; ayrıca giriş zayıflatıcısı çok düşükse harmonikler ve sıkışma sahte spur üretir. ESD testinde “cihaz hâlâ çalışıyor” demek yeterli değildir; performans kriteri A/B/C’ye göre değerlendirme yapılır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Saha ölçümüne çıkmadan önce ölçüm sistemini kendi kendine test edin: bilinen bir sinyal kaynağı, 50 Ω yük, kalibre edilmiş kablo ve referans anten. Anten faktörü ve kablo kaybı düzeltmelerini kaydedin. Ölçüm yerinde spektrumun temiz bir bandını bulup gürültü tabanını doğal ortam gürültüsüyle karşılaştırın; şehir içinde ortam gürültüsü cihazın tabanından yüksek olabilir. Sonuçları zaman damgası, konum, cihaz ayarları ve belirsizlik bütçesiyle arşivleyin.
</div>
`;
