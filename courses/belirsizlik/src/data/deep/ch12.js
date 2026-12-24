export default String.raw`
<h3>Uçtan uca hata bütçesi zinciri: sensörden karar mekanizmasına</h3>
<p>Gerçek bir algılama-güdüm-seyrüsefer zincirinde belirsizlik, kaynaktan son kullanıcıya doğru her halkada dönüşür ve birikerek ilerler: <strong>(1) Sensör fiziği</strong> (menzil + açı + AESA tarama) → <strong>(2) İz filtresi</strong> (kararlı hâl bastırması + manevra gecikmesi) → <strong>(3) İletişim ve veri yaşı</strong> (<span class="inline-math">$\sigma_v\tau + \frac{1}{2}a\tau^2$</span>) → <strong>(4) Platform seyrüseferi</strong> (INS sürüklenmesi, varsa ortak hata iptali) → <strong>(5) Odak düzlemi / karar sınırı</strong> (<span class="inline-math">$3\sigma$</span> vs. FOV veya koridor sınırı) → <strong>(6) Monte Carlo V&V</strong>.</p>

<div class="fcard">
  <span class="flabel">UÇTAN UCA TOPLAM SİSTEM HATASI (TSE — TOTAL SYSTEM ERROR)</span>
  <div class="fmath">$$\mathrm{TSE} = \sqrt{\mathrm{NSE}^2 + \mathrm{FTE}^2 + \mathrm{PDE}^2} \qquad (\text{Havacılık RNP / ICAO Doc 9613})$$</div>
  <p>Sivil havacılıkta RNP (<em>Required Navigation Performance</em>) standardı bile aynı RSS bütçesini kullanır: Seyrüsefer Sistemi Hatası (<strong>NSE</strong>), Uçuş Teknik Hatası (<strong>FTE</strong>) ve Yol Tanımlama Hatası (<strong>PDE</strong>) karekök toplamıyla birleştirilir ve toplamın zamanın en az %95’inde (<span class="inline-math">$\approx 2\sigma$</span>) belirtilen koridorda kalması istenir.</p>
</div>

<h3>Farklı mühendislik alanlarında ortak 3σ grameri</h3>
<ul>
  <li><strong>Uydu Yörünge Tayini ve Çarpışma Analizi:</strong> Yörüngedeki iki uydunun 3B kovaryans elipsoidleri (RTN: Radyal, Teğetsel, Normal eksenler) birleştirilerek çarpışma olasılığı <span class="inline-math">$P_c$</span> hesaplanır; <span class="inline-math">$P_c > 10^{-4}$</span> eşiğinde kaçınma manevrası planlanır.</li>
  <li><strong>Otonom Araçlar ve Robotik:</strong> LIDAR, kamera ve radar füzyonu, şerit ve engel konumlarını 2B kovaryans elipsleriyle izler; güvenli frenleme ve şerit değiştirme kararları <span class="inline-math">$3\sigma$</span> çarpışma zarflarına göre verilir.</li>
  <li><strong>Metroloji ve Endüstriyel Kalite (6σ):</strong> Üretim toleranslarında süreç yeterlilik indeksi <span class="inline-math">$C_{pk} = \min(\mathrm{USL}-\mu,\ \mu-\mathrm{LSL})/(3\sigma)$</span> doğrudan bias ve <span class="inline-math">$3\sigma$</span> oranını ölçer.</li>
</ul>

<h3>Saha kabul testi: ölçülen veriden bias ve σ ayrıştırması</h3>
<p>Saha testinde yüksek hassasiyetli referans (ör. RTK-GNSS veya optik izleyici; referans hatası <span class="inline-math">$\sigma_{\text{ref}} \le \sigma_{\text{test}}/5$</span>) ile <span class="inline-math">$N$</span> adet eşzamanlı artık hata <span class="inline-math">$e_i = z_i - x_{\text{ref},i}$</span> toplanır:</p>
<div class="fcard">
  <span class="flabel">SAHA VERİSİNDEN BİAS, SİGMA VE Kİ-KARE GÜVEN ARALIĞI</span>
  <div class="fmath">$$\hat{b} = \frac{1}{N}\sum_{i=1}^{N} e_i, \qquad s = \sqrt{\frac{1}{N-1}\sum_{i=1}^{N}(e_i - \hat{b})^2}, \qquad \mathrm{RMS} = \sqrt{\hat{b}^2 + \frac{N-1}{N}s^2}$$</div>
  <div class="fmath">$$\sigma_{\text{gerçek}} \in \left[s\sqrt{\frac{N-1}{\chi^2_{N-1,\,1-\alpha/2}}},\; s\sqrt{\frac{N-1}{\chi^2_{N-1,\,\alpha/2}}}\right]$$</div>
  <p>Örneğin yalnızca <span class="inline-math">$N = 10$</span> saha örneğiyle ölçülen <span class="inline-math">$s = 30\ \text{m}$</span> için %95 ki-kare güven aralığı <span class="inline-math">$[20{,}6\ \text{m},\ 54{,}8\ \text{m}]$</span> gibi çok geniş bir bant verir! Güvenilir kabul testi için yeterli bağımsız örneklem şarttır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Tam uçtan uca radar–INS–devir-teslim bütçesi</h4>
  <ol>
    <li>Gözetleme radarı (<span class="inline-math">$R = 40\ \text{km}$</span>, <span class="inline-math">$\sigma_\theta = 1{,}5\ \text{mrad}$</span> kararlı hâl): <span class="inline-math">$\sigma_{\text{radar}} = 40\times 1{,}5 = 60\ \text{m}$</span>.</li>
    <li>Veri yaşı <span class="inline-math">$\tau = 0{,}4\ \text{s}$</span> + manevra/hız bileşeni: <span class="inline-math">$\sigma_{\text{yaş}} = 35\ \text{m}$</span>.</li>
    <li>60 s serbest INS sürüklenmesi: <span class="inline-math">$\sigma_{\text{INS}} = 45\ \text{m}$</span>.</li>
    <li>Toplam çapraz 1σ: <span class="inline-math">$\sqrt{60^2 + 35^2 + 45^2} = \sqrt{6850} = 82{,}76\ \text{m}$</span> → <span class="inline-math">$3\sigma = 248{,}3\ \text{m}$</span>.</li>
    <li><span class="inline-math">$R_{\text{kalan}} = 10\ \text{km}$</span>’de odak düzlemi 3σ yarı açısı: <span class="inline-math">$248{,}3 / 10\,000 = 24{,}83\ \text{mrad} \approx 1{,}42^\circ$</span> (2,5° yarı FOV içine <span class="inline-math">$+1{,}08^\circ$</span> marjla sığar!).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Sivil havacılık RNP 0.3 koridor bütçesi</h4>
  <ol>
    <li>RNP 0.3 yaklaşma koridoru yarı genişliği <span class="inline-math">$0{,}3\ \text{NM} = 555{,}6\ \text{m}$</span> (%95 sınır).</li>
    <li>GNSS/INS seyrüsefer hatası <span class="inline-math">$\mathrm{NSE}_{95} = 18\ \text{m}$</span>, otopilot takip hatası <span class="inline-math">$\mathrm{FTE}_{95} = 120\ \text{m}$</span>, veri tabanı hatası <span class="inline-math">$\mathrm{PDE}_{95} = 15\ \text{m}$</span>.</li>
    <li>Toplam sistem hatası: <span class="inline-math">$\mathrm{TSE}_{95} = \sqrt{18^2 + 120^2 + 15^2} = 122{,}3\ \text{m} \ll 555{,}6\ \text{m}$</span> — FTE tek başına varyansın %96,3’ünü oluşturur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Saha testinde referans sensör hatasının ayrılması</h4>
  <ol>
    <li>Test edilen radarın saha referansına göre ölçülen 1σ farkı <span class="inline-math">$s_{\text{ölç}} = 12{,}5\ \text{m}$</span> olsun; kullanılan referans sistemin bilinen 1σ hatası <span class="inline-math">$\sigma_{\text{ref}} = 3{,}0\ \text{m}$</span>.</li>
    <li>İki sistem bağımsız olduğundan test edilen radarın gerçek standart sapması: <span class="inline-math">$\sigma_{\text{radar}} = \sqrt{12{,}5^2 - 3{,}0^2} = \sqrt{147{,}25} \approx 12{,}13\ \text{m}$</span>.</li>
    <li>Referans sistem test edilen cihazdan en az 3–5 kat daha hassas (TUR ≥ 4:1) seçilmelidir ki referans gürültüsü kabul kararını bozmasın.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Saha testinde ardışık 10 Hz örnekleri (ör. 10 saniyede 100 örnek) birbirinden bağımsız sanıp ki-kare güven aralığına <span class="inline-math">$N=100$</span> yazmak yanlıştır! İz filtresinin çıkışı zaman içinde güçlü biçimde otokorelasyonludur; etkin bağımsız örneklem sayısı <span class="inline-math">$N_{\text{eff}}$</span> çok daha küçüktür.
</div>

<div class="callout field">
  <strong>Belirsizliği yöneten mühendisin 7 altın kuralı.</strong> (1) Çıplak sayı verme, <span class="inline-math">$1\sigma/3\sigma$</span> ve boyutu belirt. (2) Biası kalibre et, rastgele sigmayı filtrele. (3) 2B/3B’de olasılığın düştüğünü (<span class="inline-math">$\chi^2$</span>) unutma. (4) Bağımsızda RSS ile baskın varyansı avla, farkta ortak hata iptalini kullan. (5) Uzak menzilde açısal hata + AESA <span class="inline-math">$\cos\theta$</span> + veri yaşını birlikte izle. (6) Analitik 3σ’yı Monte Carlo ile çapraz doğrula. (7) Arayüz isterini kara kutu ve test edilebilir yaz.
</div>
`;
