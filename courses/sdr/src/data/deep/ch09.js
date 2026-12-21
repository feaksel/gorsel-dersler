export default String.raw`
<h3>Akış grafiği düşüncesi</h3>
<p>Yazılım tanımlı bir alıcı, örnek akışını dönüştüren bloklar zinciridir. Her bloğun giriş/çıkış örnek tipi (complex, float, byte), bir örnek hızı dönüşüm oranı ve bir gecikmesi vardır. GNU Radio’da bu zincir grafik arayüzde (GRC) kurulur, Python’a çevrilir ya da doğrudan kodla yazılır. Tipik bir yayın FM alıcısı:</p>
<div class="callout">
  RTL-SDR Source (2,4 MS/s, complex) → Rational Resampler (1/10) → 240 kS/s → Low Pass Filter → WBFM Receive → 48 kS/s float → Audio Sink
</div>
<p>Bloklar arasında örnek hızı tutarlılığı şarttır: 240 kS/s çıkış veren bir bloktan 48 kS/s bekleyen bir bloğa doğrudan bağlantı kurulamaz; araya rasyonel yeniden örnekleyici ya da WBFM gibi kendi içinde desimasyon yapan bir blok gerekir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: rasyonel yeniden örnekleme oranı</h4>
  <ol>
    <li>RTL-SDR 2,4 MS/s, hedef 240 kS/s: oran $240/2400 = 1/10$. Rational Resampler’da interpolation $L=1$, decimation $M=10$ seçilir.</li>
    <li>48 kS/s’den 44,1 kS/s ses kartı hızına geçmek için oran $44100/48000 = 147/160$’tır: $L=147$, $M=160$.</li>
    <li>Büyük $L,M$ değerleri içeride daha uzun bir FIR filtresi gerektirir; işlem yükünü azaltmak için önce kaba tamsayı desimasyonla hız düşürülür (ör. 240 kS/s → 48 kS/s), sonra küçük oranlı yeniden örnekleme yapılır.</li>
  </ol>
</div>

<h3>Ham IQ kaydı ve meta veri</h3>
<p>Ham IQ kaydı, alıcı bandının zaman içindeki en eksiksiz temsilidir. Ancak dosyanın anlamlı olması için merkez frekans, örnekleme hızı, format, kazanç ve zaman damgası gibi meta veriler gereklidir. Yaygın formatlar:</p>
<div class="key-grid">
  <div><strong>uint8 (2 bayt/örnek)</strong><span>8 bit kartlar (RTL-SDR, HackRF) için doğal; 2,4 MS/s’de 4,8 MB/s, 10 sn = 48 MB.</span></div>
  <div><strong>int16 (4 bayt/örnek)</strong><span>12–14 bit kartlar (USRP, Pluto, LimeSDR) için kayıpsız; 2,4 MS/s’de 9,6 MB/s.</span></div>
  <div><strong>complex float32 (8 bayt/örnek)</strong><span>İşleme/arşiv formatı; 2,4 MS/s’de 19,2 MB/s, 10 sn = 192 MB.</span></div>
  <div><strong>GNU Radio .cf32 / .c64</strong><span>File Sink bloğu ile yazılır; aynı dosya File Source ile tekrar oynatılarak yinelenebilir deney sağlar.</span></div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: disk ve aktarım bütçesi</h4>
  <ol>
    <li>10 dakikalık 2,4 MS/s int16 kayıt: $2{,}4\times10^6 \times 4\ \text{bayt/sn} \times 600\ \text{sn} = 5{,}76\ \text{GB}$.</li>
    <li>Aynı süre complex float32 ile 11,52 GB olur; uint8 ile 2,88 GB.</li>
    <li>Örnek veriler gürültüye benzediği için kayıpsız sıkıştırma (gzip) kazancı genelde %1–5’tir; sıkıştırmaya güvenilmez.</li>
    <li>Bu yüzden uzun izleme kayıtlarında ya yalnızca ilgi bandı kaydedilir (DDC + desimasyon) ya da tetiklemeli kayıt (sinyal tespit edilince yaz) kullanılır.</li>
  </ol>
</div>

<h3>Python ile FM alıcısı: adım adım</h3>
<p>Aynı zinciri NumPy/SciPy ile yazmak her adımı görünür kılar:</p>
<ol>
  <li><code>iq = np.fromfile("fm.iq", dtype=np.complex64)</code> — ham kayıt (fs = 2,4 MS/s).</li>
  <li><code>iq *= np.exp(-2j*np.pi*f_off*np.arange(len(iq))/fs)</code> — kanalı tabana taşıyan NCO.</li>
  <li><code>h = sig.firwin(65, 0.2, fs=fs)</code> ve <code>sig.lfilter(h, 1.0, iq)</code> — FIR alçak geçiren filtre; kesim 0,2 × 2,4 MHz = 480 kHz, kanal genişliğine göre ayarlanır.</li>
  <li><code>bb = bp[::10]</code> — ↓10 desimasyon, 240 kS/s. (Örnekleme öncesi filtre zorunlu!)</li>
  <li><code>d = np.angle(bb[1:]*np.conj(bb[:-1]))</code> — kuadratür demodülatör. Sonuç rad/örnek; istenirse $f_s/(2\pi)$ ile Hz’e çevrilir.</li>
  <li><code>d = sig.lfilter([1-a], [1, -a], d)</code> — tek kutuplu de-emphasis ($a=e^{-T/\tau}$; 240 kS/s için $T=4{,}167\ \mu\text{s}$, $\tau=50\ \mu\text{s}$ → $e^{-0{,}0833}=0{,}920$).</li>
  <li>Sesi 48 kHz’e yeniden örnekleyip WAV olarak yazın.</li>
</ol>
<p>Bu adımların her biri bir sahnedeki gibi çalışır; hata yaptığınızda hangi adımda bozulduğunu görmek çok kolaydır.</p>

<h3>Gerçek zamanlılık: örnek başına bütçe</h3>
<p>2,4 MS/s hızında her örnek için yalnızca saniyede 2,4 milyon kez işlem yapabilirsiniz. Örnek başına 100 işlem, saniyede 240 MFLOP/s demektir. Seyreltmeyi erken yapmak (ör. 2,4 MS/s’de yalnızca 8 işlem, ardından 240 kS/s’de 120 işlem) toplam yükü 288 MFLOP/s’den 48 MFLOP/s’ye düşürür — 6 kat kazanç. Tamponlar kısa tutulursa gecikme azalır, uzun tutulursa ani işlemci dalgalanmalarına dayanıklılık artar. GNU Radio’da “O” (overflow) göstergesi çıktı tamponunun taştığını, yani işlemcinin yetişemediğini söyler.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: FFT tabanlı spektrumun işlem yükü</h4>
  <ol>
    <li>2,4 MS/s akıştan her 256 örnekte bir 1024 noktalık FFT alınıyor: saniyedeki FFT sayısı $2{,}4\times10^6/256 = 9375$.</li>
    <li>Her FFT’de kelebek sayısı $(1024/2)\times10 = 5120$; saniyede $9375 \times 5120 \approx 48$ milyon kelebek.</li>
    <li>Kelebek başına yaklaşık 10 FLOP alınırsa $\approx 0{,}48$ GFLOP/s. Modern bir CPU’da bu tek çekirdekte rahatça yapılabilir, ancak GUI çizimi ve demodülasyon eklenince bütçe zorlanır.</li>
    <li>FFT boyunu 512’ye düşürmek (çözünürlük 4,69 kHz) kelebek sayısını yarıya indirir; 256 örnekte bir yerine 512 örnekte bir almak da hızı yarıya indirir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Ham IQ kaydını meta veri olmadan paylaşmak veya dosya formatını karıştırmak (uint8 dosyayı int16 sanmak gibi) — sonuç tamamen anlamsız bir spektrumdur. Bir diğer yaygın hata, gerçek zamanlı akışta FIR filtreyi desimasyondan sonra uygulamak: örtüşen komşular geri getirilemez. Ayrıca ekranda O göstergesi varken “sinyal bozuk” diye demodülatörde hata aramak yanıltıcıdır; önce performans sorununu çözün.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Öğrenme sürecinde canlı dinlemek yerine önce 5–10 saniyelik ham IQ kayıtları alıp aynı dosya üzerinde çalışın. Bir FM demodülatörünü yazdıktan sonra dosyayı farklı filtre kesimleri ve de-emphasis sabitleriyle tekrar tekrar işleyip çıktıları karşılaştırın; bu, canlı yayında fark edemediğiniz parametre etkilerini net biçimde gösterir.
</div>
`;
