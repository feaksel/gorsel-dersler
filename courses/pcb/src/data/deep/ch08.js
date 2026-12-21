export default String.raw`
<h3>Isı akışı bir Ohm yasasıdır</h3>
<p>Elektronik bir bileşende harcanan her watt ısıya dönüşür. Bu ısı, yonganın aktif bölgesinden (birleşim, <em>junction</em>) kılıfına, lehim ve PCB’ye, oradan çevre havasına doğru bir sıcaklık farkı yaratarak akar. Isı akışına karşı gösterilen dirence <strong>termal direnç</strong> denir ve elektrikteki Ohm yasasının birebir ikizi vardır:</p>

<div class="fcard">
  <span class="flabel">TERMAL OHM YASASI</span>
  <div class="fmath">$$T_j = T_a + P\cdot\theta_{ja},\qquad \Delta T = P\cdot\theta,\qquad \theta = \frac{L}{k\cdot A}$$</div>
  <p>Burada <span class="inline-math">$\theta$</span> K/W (veya °C/W), <span class="inline-math">$P$</span> watt, <span class="inline-math">$T_j$</span> birleşim sıcaklığı, <span class="inline-math">$T_a$</span> ortam sıcaklığıdır. Toplam termal direnç seri yolda toplanır: <span class="inline-math">$\theta_{ja} = \theta_{jc} + \theta_{cs} + \theta_{sa}$</span> (birleşim→kılıf, kılıf→soğutucu/kart, soğutucu/kart→hava). Isı iletimi için <span class="inline-math">$k$</span> malzemenin ısı iletkenliğidir; bakır için <span class="inline-math">$k \approx 385\;\text{W/(m·K)}$</span>, FR-4 için tipik <span class="inline-math">$k \approx 0{,}3\;\text{W/(m·K)}$</span>’tir. Aradaki üç mertebelik fark, PCB’de termal tasarımın neden “bakırla” yapıldığını açıklar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Birleşim sıcaklığı ve güvenli güç sınırı</h4>
  <ol>
    <li>Bir yonganın veri sayfasında <span class="inline-math">$\theta_{ja} = 25\;\text{K/W}$</span>, izin verilen en yüksek birleşim sıcaklığı <span class="inline-math">$T_{j,\max} = 125\,^\circ\text{C}$</span> verilmiş; ortam sıcaklığı 50 °C, kayıp güç 2 W olsun.</li>
    <li><span class="inline-math">$T_j = 50 + 2\times25 = 100\,^\circ\text{C}$</span>; sınırın 25 °C altındadır.</li>
    <li>Aynı kartta güç 3 W’a çıkarsa <span class="inline-math">$T_j = 50 + 3\times25 = 125\,^\circ\text{C}$</span> — sınıra tam dayanır; güvenlik payı için izin verilen en yüksek güç <span class="inline-math">$P_{\max} = (125-50)/25 = 3\;\text{W}$</span> olsa da pratikte %80’i (≈2,4 W) hedeflenir.</li>
    <li>Eğer kart üzerindeki geniş bakır alan ve termal via’larla <span class="inline-math">$\theta_{ja}$</span> 18 K/W’a düşürülürse 3 W’ta <span class="inline-math">$T_j = 50 + 54 = 104\,^\circ\text{C}$</span> olur; aynı güçte 21 °C kazanç sağlanır.</li>
  </ol>
</div>

<h3>Termal via’lar ve bakır alan</h3>
<p>Bir yonganın altındaki geniş bakır alan (exposed pad ve copper pour) ısıyı yanlara yayar; ancak üst katmandaki ısıyı alt katmanlardaki toprak düzlemine ve oradan çevreye taşımak için <strong>termal via dizileri</strong> gerekir. Bir via’nın ısı direnci, bakır cidarının kesit alanı üzerinden hesaplanır: <span class="inline-math">$\theta_{\text{via}} = L/(k\cdot \pi d\,t_{\text{cu}})$</span>. Burada <span class="inline-math">$L$</span> via uzunluğu (kart kalınlığı), <span class="inline-math">$d$</span> delik çapı, <span class="inline-math">$t_{\text{cu}}$</span> cidar bakır kalınlığıdır. Termal via’lar lehim emmemesi için tentelenir (üzeri lehim maskesiyle kapatılır) ya da iletken/dielektrik dolgu ile doldurulur.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: 3×3 termal via dizisi</h4>
  <ol>
    <li>Parametreler: <span class="inline-math">$d = 0{,}30\;\text{mm}$</span>, <span class="inline-math">$t_{\text{cu}} = 25\;\mu\text{m}$</span>, <span class="inline-math">$L = 1{,}60\;\text{mm}$</span>, bakır <span class="inline-math">$k = 385\;\text{W/(m·K)}$</span>.</li>
    <li>Cidar kesiti: <span class="inline-math">$A = \pi\times0{,}30\times10^{-3}\times25\times10^{-6} = 2{,}36\times10^{-8}\;\text{m}^2$</span>.</li>
    <li>Tek via: <span class="inline-math">$\theta_1 = 1{,}6\times10^{-3}/(385\times2{,}36\times10^{-8}) = 176{,}4\;\text{K/W}$</span>.</li>
    <li>Dokuz via paralel (ısı yayılımı düzgün olduğunda): <span class="inline-math">$\theta_9 = 176{,}4/9 = 19{,}6\;\text{K/W}$</span>. 2 W kayıpta via dizisi üzerinden sıcaklık farkı <span class="inline-math">$2\times19{,}6 = 39{,}2\;\text{K}$</span> olur; üst bakır yayılım direnci ve alt düzlem yayılımı bunun üzerine eklenir.</li>
    <li>Not: Dizinin tamamı aynı sıcaklık gradyanını paylaşmadığından gerçek toplam direnç ideal paralel değerinden biraz yüksektir; 3×3 veya 4×4 dizi, tek büyük via’dan çok daha etkilidir.</li>
  </ol>
</div>

<h3>Yüksek gerilim ve güvenlik: clearance, creepage, izolasyon</h3>
<p>Şebeke veya yüksek gerilim taşıyan bir kartta iki iletken arasındaki mesafe yalnızca kıvılcım atlamaması için değil, yüzeyde zamanla oluşan iletken iz (tracking) için de önemlidir. <strong>Clearance (açıklık)</strong> iki iletken arasındaki havadaki en kısa mesafedir ve darbe gerilimine (geçici aşırı gerilimlere) karşı belirlenir. <strong>Creepage (sıvama yolu)</strong> yalıtkan yüzeyi boyunca ölçülen en kısa yoldur ve çalışma gerilimi, kirlilik derecesi, malzemenin izleme dayanımı (CTI) ve izolasyon türüne (temel/takviyeli) göre tablolardan okunur. Creepage çoğunlukla clearance’tan büyüktür; çünkü toz, nem ve tuz birikintisi yüzeyde iletken bir yol oluşturabilir.</p>

<div class="fcard">
  <span class="flabel">MALZEME GRUPLARI (IEC 60664-1)</span>
  <div class="fmath">$$\text{Grup I: CTI} \ge 600 \quad\text{·}\quad \text{II: } 400 \le \text{CTI} &lt; 600 \quad\text{·}\quad \text{IIIa: } 175 \le \text{CTI} &lt; 400 \quad\text{·}\quad \text{IIIb: } 100 \le \text{CTI} &lt; 175$$</div>
  <p>CTI (Comparative Tracking Index), yalıtkan yüzeyin iletken iz oluşumuna karşı dayanımını ölçer. Standart tablolarda aynı gerilim ve kirlilik derecesi için daha iyi malzeme grubu daha kısa creepage mesafesine izin verir. Standart FR-4 tipik olarak Grup IIIa/IIIb davranışı gösterir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 250 V~ şebeke bariyeri ve kart yarığı</h4>
  <ol>
    <li>Tipik bir örnek senaryo: 250 V~ çalışma gerilimi, kirlilik derecesi 2 (PD2 — sıradan ofis/ev ortamı), malzeme grubu IIIb, temel izolasyon. IEC 60664-1 / IEC 62368-1 tablolarında bu kombinasyon için creepage yaklaşık 2,5 mm, clearance ise darbe gerilimi seviyesine göre yaklaşık 1,5 mm mertebesindedir. Takviyeli izolasyonda creepage 5,0 mm’ye, clearance yaklaşık 3,0 mm’ye çıkar.</li>
    <li>Bu sayılar örnektir ve kesin değerler ilgili standart tablosundan, ürünün aşırı gerilim kategorisi ve kirlilik derecesine göre alınmalıdır; ancak tasarım sezgisi nettir: yüzey yolu havadaki açıklıktan uzun olmalıdır.</li>
    <li>Kart yüzeyine bir yarık (slot) açmak, kuş uçuşu mesafeyi değiştirmeden yüzey boyunca yolu uzatır: 0,8 mm genişliğinde ve 2 mm derinliğinde bir yarık, creepage’e yaklaşık 4 mm ekler. Böylece 2,5 mm’lik tablo değeri geniş bir yalıtım bölgesi kurmadan sağlanabilir.</li>
    <li>İzolasyon bölgesi altında hiçbir katmanda bakır, via veya delik bulunmamalıdır; yalnızca yüzeyde değil iç katmanlarda da güvenlik mesafesi korunur.</li>
  </ol>
</div>

<h3>Anahtarlama ve snubber</h3>
<p>Bir MOSFET veya IGBT her açılıp kapandığında, devredeki parazitik endüktans ile anahtarın çıkış kapasitansı arasında yüksek frekanslı bir salınım (ringing) başlar. Anahtarlama düğümündeki gerilim sıçraması, endüktans çarpı akım değişim hızı kadar bir aşma yaratır: <span class="inline-math">$V_{\text{aşma}} \approx L_{\text{par}}\,\mathrm{d}i/\mathrm{d}t$</span>. Salınımın frekansı <span class="inline-math">$f_{\text{ring}} = 1/(2\pi\sqrt{L_{\text{par}}C})$</span> ile verilir. Bu salınım hem EMI üretir hem anahtarı ve sürücüyü yorar; aşırı gerilim anahtarın kırılma gerilimini aşarsa bileşen tahrip olur.</p>

<div class="fcard">
  <span class="flabel">SNUBBER VE RINGING BAĞINTILARI</span>
  <div class="fmath">$$f_{\text{ring}} = \frac{1}{2\pi\sqrt{L_{\text{par}}C_{\text{oss}}}},\qquad V_{\text{aşma}} \approx L_{\text{par}}\frac{\mathrm{d}i}{\mathrm{d}t},\qquad R_s \approx \sqrt{\frac{L_{\text{par}}}{C_{\text{oss}}}},\qquad P_{C_s} = C_s V^2 f_{sw}$$</div>
  <p>RC snubber’da <span class="inline-math">$R_s$</span> salınımın enerjisini söndürür, <span class="inline-math">$C_s$</span> ise gerilim yükselme hızını sınırlar. Snubber kayıpları <span class="inline-math">$P = C_s V^2 f_{sw}$</span> ile artar; bu yüzden <span class="inline-math">$C_s$</span> gereğinden büyük seçilmez ve direncin güç anma değeri hesaplanır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4: Ringing frekansı ve snubber direnci</h4>
  <ol>
    <li>Parazitik endüktans <span class="inline-math">$L_{\text{par}} = 10\;\text{nH}$</span>, anahtar çıkış kapasitansı <span class="inline-math">$C_{\text{oss}} = 100\;\text{pF}$</span> olsun.</li>
    <li>Salınım frekansı: <span class="inline-math">$f_{\text{ring}} = 1/(2\pi\sqrt{10^{-8}\times10^{-10}}) = 1/(2\pi\times10^{-9}) \approx 159\;\text{MHz}$</span>.</li>
    <li>1 A/ns hızla kapanan bir akımda aşma: <span class="inline-math">$V_{\text{aşma}} = 10\times10^{-9}\times10^{9} = 10\;\text{V}$</span>; 48 V’luk bir hatta 58 V tepe oluşur. MOSFET kırılma gerilimi 60 V ise pay neredeyse kalmamıştır.</li>
    <li>Kritik sönümleme için snubber direnci: <span class="inline-math">$R_s \approx \sqrt{L/C} = \sqrt{10^{-8}/10^{-10}} = 10\;\Omega$</span>; snubber kondansatörü tipik olarak <span class="inline-math">$C_{\text{oss}}$</span>’un 2–3 katı (ör. 220 pF) seçilir. 200 kHz anahtarlamada 24 V üzerinden kayıp <span class="inline-math">$P = 220\times10^{-12}\times24^2\times2\times10^5 \approx 25\;\text{mW}$</span>’tır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: Snubber’ı yalnızca “ringing var” diye koymak.</strong> Değeri ölçülmeden seçilen snubber ya hiç işe yaramaz ya da anahtarlamayı gereksiz yavaşlatıp kayıpları artırır. Önce osiloskopta gerilim ve akım probuyla ringing frekansı ve tepe gerilimi ölçülür, <span class="inline-math">$L_{\text{par}}$</span> ve <span class="inline-math">$C_{\text{oss}}$</span> çıkarılır, snubber buna göre boyutlandırılır. Direnç değeri çok küçükse salınım sönümlenmez, çok büyükse anahtarın kapasitansıyla yavaş bir RC yükü oluşturur. Ayrıca snubber’ın fiziksel yerleşimi de kritiktir: anahtara ve güç döngüsüne ne kadar yakınsa parazitik endüktans o kadar azdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Güç elektroniği kartlarında termal kamera ve kızılötesi ölçüm, ilk enerjiden sonra en çok bilgi veren araçtır; ancak parlak metal yüzeyler yansıtıcıdır. Ölçüm yaparken yüzeye mat siyah boya/kâğıt bant uygulamak veya emisivite ayarını doğru yapmak gerekir. Ayrıca yüksek gerilimli bölgede ölçüm probunun toprak krokodili kartın başka bir noktasına değerse kısa devre oluşturabilir; diferansiyel prob veya izolasyonlu prob kullanın ve ilk enerjiyi daima sınırlı akımla, tercihen seri ampul/elektronik yük ile verin.
</div>
`;
