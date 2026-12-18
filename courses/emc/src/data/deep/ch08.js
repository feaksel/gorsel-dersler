export default String.raw`
<h3>Bağışıklık: cihazın zırhı</h3>
<p>Bağışıklık, bir cihazın dış elektromanyetik bozuculara maruz kalırken beklenen performansı sürdürebilmesidir. Avrupa Birliği’nin EMC Direktifi 2014/30/EU emisyon ile bağışıklığı birlikte şart koşar. Bağışıklık testleri IEC 61000-4 serisinde tanımlanır ve her test bir <strong>performans kriteriyle</strong> değerlendirilir: A kriteri test sırasında ve sonrasında normal çalışma; B kriteri test sırasında geçici bozulma ve test sonrasında kendiliğinden düzelme; C kriteri kullanıcı müdahalesiyle düzelme, kalıcı hasar olmaması.</p>

<h3>ESD: en hızlı darbe</h3>
<p>İnsan vücudu küçük bir kapasitördür. IEC 61000-4-2 modeli bunu $C = 150\ \text{pF}$ ve $R = 330\ \Omega$ ile temsil eder. Yüklü kapasitenin enerjisi</p>
$$ E = \frac{1}{2}CV^2 $$
<p>ile verilir. 8 kV’luk bir temas deşarjı için $E = 0{,}5\times150\times10^{-12}\times(8000)^2 = 4{,}8\ \text{mJ}$ olur. Enerji küçük görünse de yükselme süresi 1 ns’den kısadır ve tepe akımı 8 kV’ta yaklaşık 30 A’dır (yaklaşık 3,75 A/kV). Bu denli hızlı bir darbe çok yüksek frekans bileşenleri taşır: bağlantı endüktansları üzerinde büyük gerilim aşmaları yaratır. Standart seviyeler temas deşarjında 2, 4, 6, 8 kV; hava deşarjında 2, 4, 8, 15 kV’tur.</p>

<div class="worked">
  <h4>Çözümleme 1 — ESD enerjisi ve akımı</h4>
  <ol>
    <li>8 kV temas: $E = 0{,}5\times150\times10^{-12}\times64\times10^6 = 4{,}8\times10^{-3}\ \text{J} = 4{,}8\ \text{mJ}$.</li>
    <li>15 kV hava deşarjı: $E = 0{,}5\times150\times10^{-12}\times(15000)^2 \approx 16{,}9\ \text{mJ}$.</li>
    <li>Tepe akımı kaba kuralı: $I_{\text{tepe}} \approx 3{,}75\ \text{A/kV}$ → 8 kV’ta 30 A, 15 kV’ta 56 A.</li>
    <li>Devre zaman sabiti $\tau = RC = 330\times150\times10^{-12} = 49{,}5\ \text{ns}$; ancak ilk tepe 1 ns mertebesindeki yükselme süresiyle belirlenir.</li>
  </ol>
</div>

<h3>EFT ve surge: hızlı tren ve enerjik dalga</h3>
<p><strong>EFT (Electrical Fast Transient)</strong>, röle ve kontaktör gibi endüktif yüklerin anahtarlanmasıyla oluşan çok hızlı darbe trenidir. IEC 61000-4-4’te darbe 5/50 ns’dir (5 ns yükselme, 50 ns yarı genlik süresi) ve 2,5–100 kHz tekrar hızında paketler halinde uygulanır; tipik seviyeler ±0,5, 1, 2 ve 4 kV’tur. <strong>Surge</strong> ise şebeke anahtarlama ve yıldırım kaynaklı daha yavaş ama çok daha enerjik bir darbedir: IEC 61000-4-5 kombinasyon üreteci açık devrede 1,2/50 µs gerilim, kısa devrede 8/20 µs akım üretir (kaynak empedansı 2 Ω). Seviyeler ±0,5, 1, 2, 4 kV’tur; telekom hatlarında 10/700 µs dalga biçimi de kullanılır.</p>

<div class="worked">
  <h4>Çözümleme 2 — EFT ve surge enerjisi</h4>
  <ol>
    <li>EFT: 2 kV, 50 Ω kaynak → tepe akımı $I = 2000/50 = 40\ \text{A}$. Yaklaşık darbe enerjisi $E \approx \tfrac{1}{2}V I \tau = 0{,}5\times2000\times40\times50\times10^{-9} = 2\ \text{mJ}$ mertebesindedir.</li>
    <li>Surge: 2 kV, 2 Ω kaynak → tepe akımı $I = 2000/2 = 1000\ \text{A}$. Yaklaşık kaynak enerjisi $E \approx \tfrac{1}{2}V I t \approx 0{,}5\times2000\times1000\times20\times10^{-6} = 20\ \text{J}$ mertebesindedir.</li>
    <li>Enerji ölçeği: EFT (mJ) $\ll$ ESD (birkaç–onlarca mJ) $\ll$ surge (J–kJ). Bu yüzden koruma zinciri kaba (GDT/varistör), orta (seri empedans) ve hassas (TVS) katmanlardan kurulur.</li>
  </ol>
</div>

<h3>Koruma zinciri ve kalan gerilim</h3>
<p>Bir portun korunması için tipik zincir şudur: konektör → TVS diyodu ve/veya varistör → seri direnç veya ferrit → küçük şönt kapasite → korunan entegre. TVS diyodu konektörün hemen arkasında, kısa ve geniş bir toprak dönüşüyle bağlanmalıdır. TVS’nin kırpma gerilimi normal çalışma geriliminin üzerinde seçilir; darbe anında hızla iletime geçip enerjiyi toprağa akıtır. Ancak darbe akımının değişim hızı, TVS bağlantı endüktansı üzerinde bir aşma gerilimi yaratır:</p>
$$ V_{\text{aşma}} = L \frac{dI}{dt}, \qquad V_{\text{IC}} = V_{\text{clamp}} + V_{\text{aşma}}\cdot k_f, \qquad k_f = \frac{1}{1 + R_s C / t_r} $$
<p>Bu basit eğitim modelinde $k_f$, seri direnç ve şönt kapasitenin oluşturduğu RC süzgecinin hızlı aşmayı ne kadar azalttığını gösterir. Gerçek devrede TVS’nin dinamik direnci, kapasitesi ve hat empedansı da hesaba katılır.</p>

<div class="worked">
  <h4>Çözümleme 3 — TVS yerleşimi ve kalan gerilim</h4>
  <ol>
    <li>8 kV ESD, $V_{\text{TVS}} = 12\ \text{V}$, $R_s = 33\ \Omega$, $L = 10\ \text{nH}$, $C = 10\ \text{nF}$ seçilsin.</li>
    <li>Kaynak empedansı $V_0/I_{\text{tepe}} = 8000/30 \approx 266{,}7\ \Omega$; seri dirençle akım $I = 30\times266{,}7/(266{,}7+33) \approx 26{,}7\ \text{A}$.</li>
    <li>Kırpma: $V_{\text{clamp}} = 12 + 0{,}5\times26{,}7 \approx 25{,}3\ \text{V}$.</li>
    <li>Aşma: $L\,dI/dt = 10\times10^{-9}\times26{,}7/1\times10^{-9} \approx 267\ \text{V}$.</li>
    <li>RC süzgeci: $k_f = 1/(1 + 33\times10\times10^{-9}/1\times10^{-9}) = 1/331 \approx 0{,}003$; IC’ye kalan aşma $\approx 0{,}8\ \text{V}$. Toplam $V_{\text{IC}} \approx 26{,}1\ \text{V}$.</li>
    <li>Aynı devrede $L = 50\ \text{nH}$ ve $C = 1\ \text{nF}$ olsaydı $k_f = 1/(1+33) \approx 0{,}029$ ve kalan gerilim yüzlerce volta çıkardı. Endüktansı küçültmek ve kapasiteyi doğru seçmek belirleyicidir.</li>
  </ol>
</div>

<h3>RF bağışıklığı ve demodülasyon</h3>
<p>Yüksek frekanslı alanlar yalıtılmış iletkenler ve yarı iletken eklemler tarafından doğrultulabilir. Buna <strong>demodülasyon</strong> ya da audio rectification denir: amplifikatör, sensör veya ADC girişine sızan 100 MHz’lik bir taşıyıcı, içeride düşük frekanslı bir gürültüye veya DC kaymaya dönüşür. IEC 61000-4-3 ışınan RF alan testini (80 MHz–1 GHz, gerekirse 6 GHz’e kadar; tipik 10 V/m), IEC 61000-4-6 ise 150 kHz–80 MHz arasında iletim yoluyla RF enjeksiyonunu (CDN veya kelepçeyle; tipik 3–10 V) tanımlar. Otomotivde ISO 11452 ve CISPR 25 ailesi benzer testleri farklı seviyelerle uygular. Çare; girişte ortak mod filtresi, yeterli ekranlama ve 360° sonlandırma, dengeli alıcı girişleri, her entegrede yerel decoupling ve yazılımda ortalama/aralık kontrolüdür.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> TVS diyodunu şemaya koyup PCB’de konektörden uzağa, ince uzun bir toprak iziyle bağlamak. Şemada doğru görünen koruma, yerleşimde eklenen endüktans yüzünden darbe anında etkisiz kalır. Ayrıca TVS kırpma gerilimini besleme gerilimine çok yakın seçmek normal çalışmada kaçak akımı ve bozulmayı artırır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bağışıklık sorunlarında önce hangi kriterin ihlal edildiğini netleştirin: cihaz reset mi atıyor (yazılım/watchdog), ölçüm kayıyor mu (analog giriş filtresi), yoksa kalıcı hasar mı var (koruma koordinasyonu)? Aynı darbe farklı katmanlarda farklı belirtiler verir; belirtiyi görmeden çözüm seçmek kumar olur.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>IEC 61000-4-2 (ESD), IEC 61000-4-3 (ışınan RF), IEC 61000-4-4 (EFT), IEC 61000-4-5 (surge), IEC 61000-4-6 (iletim RF).</li>
  <li>EMC Direktifi 2014/30/EU; Kırmızı Direktif 2014/53/EU.</li>
  <li>ISO 11452 serisi ve CISPR 25 — otomotiv bağışıklık/emisyon standartları.</li>
  <li>IEC 61000-4-1 — bağışıklık testlerine genel bakış.</li>
</ul>
`;