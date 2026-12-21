export default String.raw`
<h3>Standartlaşma nasıl bir pazar yarattı?</h3>
<p>1999’da Cal Poly San Luis Obispo ve Stanford Üniversitesi’nin yayımladığı CubeSat tanımı, küçük uydular için ortak bir “fiziksel arayüz” oluşturdu. Birim küp 10×10×10 cm’dir (1U). Bu standart sayesinde farklı ülkelerde yapılan uydular aynı fırlatıcı tüpüne yüklenebilir, aynı test altyapısıyla doğrulanabilir ve fırlatma şirketleri için öngörülebilir bir yük haline gelir.</p>

<table>
  <tr><th>Boyut</th><th>Dış ölçüler (yaklaşık)</th><th>Azami kütle (CDS)</th><th>Tipik kullanım</th></tr>
  <tr><td>1U</td><td>10 × 10 × 10 cm</td><td>1,33 kg</td><td>Teknoloji gösterimi, eğitim, radyo beacon</td></tr>
  <tr><td>2U</td><td>10 × 10 × 20 cm</td><td>2,67 kg</td><td>Küçük kamera, IoT/AIS yükü</td></tr>
  <tr><td>3U</td><td>10 × 10 × 34 cm</td><td>4,00 kg</td><td>Yaygın araştırma/gözlem platformu</td></tr>
  <tr><td>6U</td><td>10 × 20 × 30 cm</td><td>12 kg</td><td>Gelişmiş yük, elektrikli itki, gözlem</td></tr>
  <tr><td>12U</td><td>20 × 20 × 30 cm</td><td>≈ 24 kg (sınıf)</td><td>Birkaç yük, yüksek güç, iletişim</td></tr>
</table>
<p>Not: Azami kütleler CubeSat Design Specification sürümüne ve fırlatıcıya göre değişebilir; 1U/3U için yaygın değerler 1,33 kg ve 4,00 kg’dır. Standart ayrıca rayların kesitini, kütle merkezi toleransını, çıkış anahtarının (remove-before-flight) konumunu, antenlerin fırlatmada gövde içinde kalmasını ve yüzey iletkenliği/kaplama kurallarını tanımlar.</p>

<div class="fcard">
  <span class="flabel">CUBESAT GÜÇ BÜTÇESİ (LABORATUVAR MODELİ)</span>
  <div class="fmath">$$P_{sa} = S_0 A \eta k_{\text{ill}},\qquad f_e = \frac{1}{\pi}\arccos\!\left(\frac{\sqrt{r^2-R_\oplus^2}}{r\cos\beta}\right)$$</div>
  <div class="fmath">$$E_{\text{üret}} = P_{sa}(1-f_e)T,\qquad E_{\text{tüket}} = P_{\text{yük}}T,\qquad T = 2\pi\sqrt{\frac{r^3}{\mu}}$$</div>
  <p>Tutulma tümüyle yoksa <span class="inline-math">$f_e = 0$</span> alınır (kutup yazı/güneş eşzamanlı özel geometrilerde). Batarya gereksinimi <span class="inline-math">$E_{\text{bat}} = P_{\text{yük}}T f_e / \text{DoD}$</span>’dir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 1U’dan 3U’ya ölçekleme</h4>
  <ol>
    <li>1U gövdenin 4 yan yüzü toplam alanı: <span class="inline-math">$4\times0{,}10\times0{,}10 = 0{,}04\ \text{m}^2$</span>; 3U’da <span class="inline-math">$4\times0{,}10\times0{,}34 = 0{,}136\ \text{m}^2$</span>, yani 3,4 kat.</li>
    <li>Gövdeye monte hücrelerde güneş her an yalnız bir yüzü aydınlattığından etkin projeksiyon <span class="inline-math">$k_{\text{ill}} \approx 0{,}5$</span> alınır; açılır panellerde bu oran yükselir.</li>
    <li>3U için <span class="inline-math">$A_{\text{hücre}} = 0{,}08\ \text{m}^2$</span>, <span class="inline-math">$\eta = 0{,}30$</span>, <span class="inline-math">$k_{\text{ill}} = 0{,}55$</span> → <span class="inline-math">$P_{sa} = 17{,}96\ \text{W}$</span> (güneşli).</li>
    <li>Aynı hücre verimiyle 1U’da <span class="inline-math">$A = 0{,}023\ \text{m}^2$</span> → <span class="inline-math">$P_{sa} \approx 5{,}2\ \text{W}$</span>; bu yüzden 1U genellikle düşük görev çevrimli (beacon + sensör) görevlerle sınırlıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Yörünge irtifası ve tutulma</h4>
  <ol>
    <li>400 km’de <span class="inline-math">$r = 6771\ \text{km}$</span>: <span class="inline-math">$T = 5545\ \text{s} = 92{,}4\ \text{dk}$</span>; <span class="inline-math">$f_e = \arcsin(6371/6771)/\pi = 0{,}386$</span> → tutulma 35,7 dk, güneşli 56,7 dk.</li>
    <li>550 km’de <span class="inline-math">$r = 6921\ \text{km}$</span>: <span class="inline-math">$T = 95{,}6\ \text{dk}$</span>; <span class="inline-math">$f_e = 0{,}3725$</span> → tutulma 35,6 dk, güneşli 60,0 dk.</li>
    <li>İlginç sonuç: irtifa 150 km artınca periyot 3,2 dk uzar, tutulma süresi neredeyse aynı kalır (≈ 35,6 dk), güneşli süre ≈ 3,3 dk artar; güneşli süre üretimi hafifçe iyileşir.</li>
    <li>Ancak sürükleme 400 km’de çok daha güçlüdür; görev ömrü hedefleniyorsa 500–600 km bandı tipik seçimdir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Yörüngeden çıkma süresi kestirimi</h4>
  <ol>
    <li>Alçak yörüngede atmosferik sürükleme ivmesi <span class="inline-math">$a_D = \tfrac12\rho v^2 C_D A/m$</span>’dir. 400 km’de <span class="inline-math">$\rho \approx 4\times10^{-12}\ \text{kg/m}^3$</span>, <span class="inline-math">$v \approx 7670\ \text{m/s}$</span>, <span class="inline-math">$C_D \approx 2{,}2$</span>.</li>
    <li>3U CubeSat için <span class="inline-math">$A/m \approx 0{,}03\ \text{m}^2 / 3\ \text{kg} = 0{,}01\ \text{m}^2/\text{kg}$</span>.</li>
    <li><span class="inline-math">$a_D \approx 0{,}5\times4\times10^{-12}\times7{,}67^2\times10^6\times2{,}2\times0{,}01 \approx 2{,}6\times10^{-7}\ \text{m/s}^2$</span>.</li>
    <li>Yörünge enerjisini kaybetme hızı yaklaşık <span class="inline-math">$\dot a \approx -2a^2 a_D/\mu$</span>; sayısal büyüklük yılda birkaç km alçalma mertebesindedir. Güneş etkinliği arttıkça üst atmosfer genişler ve bu süre belirgin kısalır; bu yüzden görev sonu deorbit, gerçekçi bir atmosfer modeliyle (ör. NRLMSISE-00) ve en kötü durum için hesaplanır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> CubeSat kütle sınırını (1U için 1,33 kg, 3U için 4 kg) “sadece öneri” sanmak ya da 3U’yu 30 cm sanmak. CDS’te 3U uzunluğu 340,5 mm’dir; fırlatıcı raylarına milimetrik toleransla oturur. Ayrıca güneş paneli alanını gövde yüzey alanının tamamı sanmak: hücreler arası boşluk, konektör, gölgeleme ve güneş geliş açısı nedeniyle gerçek etkin alan belirgin biçimde küçüktür.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Üniversite takımları genellikle ilk uydularında 1U ile başlar, ikinci görevde 3U’ya geçer. En sık görev kaybı nedenleri arasında ilk temasın kurulamaması, antenin açılmaması, batarya derin deşarjı ve yazılım kilidi sayılır. Bu yüzden “flat sat” (masa üstü düz uydu) testleri, güneş simülatörüyle şarj/deşarj testi ve yer istasyonu provası, fırlatmadan önce mutlaka yapılır.
</div>

<h3>Yeni Uzay ve sorumluluk</h3>
<p>Hazır ticari bileşenler (COTS), standart fırlatıcılar ve paylaşımlı fırlatmalar maliyeti düşürdü; ancak binlerce küçük uydu alçak yörüngede enkaz riskini ve astronomik gözlemler için ışık kirliliğini artırdı. Uluslararası kurallar (IADC 25 yıl kılavuzu, ISO 24113) ve ulusal düzenleyiciler (ör. FCC’nin 2022’de kabul ettiği LEO’da 5 yıl içinde deorbit kuralı) görev sonu yörüngeden çıkışı, çarpışma önleme manevralarını ve enkaz azaltıcı tasarımı zorunlu kılmaya başladı. CubeSat ekipleri için bu, tasarımın ilk gününden itibaren sürükleme ömrü, pasif deorbit (drag sail gibi) veya itki seçeneklerini düşünmek anlamına gelir.</p>

<p><strong>Kaynaklar:</strong> Cal Poly, <em>CubeSat Design Specification</em> (Rev. 14, 2022); NASA, <em>CubeSat 101</em> (2017); IADC Space Debris Mitigation Guidelines (Rev. 3, 2021); ISO 24113:2019; FCC IB Docket 22-271 (2022); AAUSAT3 ve ITUpSAT1 görev kayıtları.</p>
`;
