// "SDR Frekans ve Modülasyon Föyü" — hızlı başvuru ansiklopedi sekmesi
export const fieldguide = String.raw`
<p><strong>SDR Frekans ve Modülasyon Föyü</strong>, sahadayken ve laboratuvarda hızlı başvuru için hazırlanmıştır: açık sinyaller, bant genişlikleri, örnekleme hızı hesabı, modülasyon özeti ve dönüşüm tabloları.</p>

<div class="legal-box">
  <strong>Yasal uyarı.</strong> Yalnızca açık ve yasal yayınları dinleyin: yayın FM’i, ADS-B, AIS, şifresiz meteoroloji uydu yayınları (arşiv/sentetik kayıtlar) ve amatör bantlar. Şifreli veya özel haberleşmeyi çözmek, izinsiz verici çalıştırmak, yayın bastırmak (jamming) ve lisanssız yüksek güçle yayın yapmak yasaktır. Türkiye’de frekans kullanımı BTK mevzuatına tabidir; bu föy hukuki tavsiye değildir.
</div>

<h3>1. Açık ve yasal sinyaller — hızlı kart</h3>
<table class="fg-table">
  <thead><tr><th>Sinyal</th><th>Frekans</th><th>Modülasyon / hız</th><th>Bant</th><th>Not</th></tr></thead>
  <tbody>
    <tr><td>Yayın FM’i</td><td>88–108 MHz</td><td>WBFM · Δf 75 kHz · stereo MPX + RDS</td><td>200 kHz kanal</td><td>Pilot 19 kHz, L−R 38 kHz, RDS 57 kHz; de-emphasis 50 µs (Avrupa) / 75 µs (ABD)</td></tr>
    <tr><td>NOAA APT</td><td>137 MHz (NOAA-15: 137,620 · NOAA-19: 137,100)</td><td>FM + 2400 Hz AM alt taşıyıcı</td><td>≈ 34 kHz</td><td>4160 px/sn, 2080 px/satır, Sync A 1040 Hz (7 çevrim), Sync B 832 darbe/sn; 2025’ten beri aktif APT yayını yok</td></tr>
    <tr><td>ADS-B (Mode S ES)</td><td>1090 MHz</td><td>PPM · 1 Mbit/s · DF17 112 bit</td><td>≈ 2 MHz</td><td>8 µs preamble, 24 bit ICAO, 56 bit ME, CRC-24; açık havacılık yayını</td></tr>
    <tr><td>AIS</td><td>161,975 / 162,025 MHz</td><td>GMSK · 9600 baud · HDLC</td><td>≈ 25 kHz (kanal 12,5/25 kHz)</td><td>Gemi MMSI, konum, SOG/COG; açık denizcilik yayını</td></tr>
    <tr><td>Amatör 2 m</td><td>144–146 MHz</td><td>SSB/CW/FM/sayısal (APRS 144,800 MHz)</td><td>değişken</td><td>Dinlemek serbest; yayın için amatör lisansı gerekir</td></tr>
    <tr><td>Amatör 70 cm</td><td>430–440 MHz</td><td>FM/SSB/sayısal</td><td>değişken</td><td>Bant planı ve güç sınırları lisans kapsamına göre değişir</td></tr>
    <tr><td>FT8 (amatör)</td><td>HF / 6 m / 2 m (ör. 7,074 MHz)</td><td>8-FSK · 15 s dilim · 50 Hz</td><td>50 Hz</td><td>Güçlü FEC ve Costas dizileriyle zayıf sinyal haberleşmesi</td></tr>
  </tbody>
</table>

<h3>2. Temel büyüklükler ve dB dönüşümleri</h3>
<div class="key-grid">
  <div><strong>dBm → güç</strong><span>$P_{\text{mW}} = 10^{P_{\text{dBm}}/10}$ · 0 dBm = 1 mW · +30 dBm = 1 W · −30 dBm = 1 µW</span></div>
  <div><strong>dB → oran</strong><span>+3 dB ≈ 2× · +6 dB ≈ 4× · +10 dB = 10× · +20 dB = 100× · −20 dB = 1/100</span></div>
  <div><strong>Desibel tanımı</strong><span>Güç: $10\log_{10}(P_2/P_1)$ · Gerilim (aynı empedans): $20\log_{10}(V_2/V_1)$</span></div>
  <div><strong>Isıl gürültü</strong><span>$N_0 = kT \approx -174\ \text{dBm/Hz}$ (290 K) · bantta $N = -174 + 10\log_{10}B + NF$ dBm</span></div>
  <div><strong>ADC ideal SQNR</strong><span>$\text{SQNR} \approx 6{,}02\,N + 1{,}76\ \text{dB}$ · 8 bit ≈ 50 dB · 12 bit ≈ 74 dB · 16 bit ≈ 98 dB</span></div>
  <div><strong>Görüntü bastırma</strong><span>$\text{IRR}_{\text{dB}} = 20\log_{10}(A_{\text{istenen}}/A_{\text{görüntü}})$ · hedef &gt; 50 dB</span></div>
</div>

<h3>3. Örnekleme hızı ve DDC bütçesi</h3>
<div class="worked">
  <h4>Kural: önce bant genişliği, sonra desimasyon</h4>
  <ol>
    <li>Karma örneklemede kuramsal alt sınır $f_s &gt; B$’dir; pratikte filtrenin geçiş bandı için $f_s \approx (2\text{–}3)\,B$ seçilir.</li>
    <li>Bant geçiren (gerçek) örneklemede $f_s$, $[f_L, f_H]$ bandını tek bir Nyquist bölgesine sığdırmalıdır: $\frac{2f_H}{n} &lt; f_s &lt; \frac{2f_L}{n-1}$.</li>
    <li>Desimasyon filtresi kesimi yeni Nyquist sınırının ($f_s/M/2$) altında kalmalı; CIC kullanılıyorsa sinc düşüşü FIR ile düzeltilmelidir.</li>
    <li>FFT çözünürlüğü: $\Delta f = f_{s,\text{çıkış}}/N$ · örnek başına bayt: uint8 2 B, int16 4 B, complex float32 8 B (karma I+Q).</li>
  </ol>
</div>
<table class="fg-table">
  <thead><tr><th>Uygulama</th><th>Bant B</th><th>Seçilen çıkış f_s</th><th>2,4 MS/s’den desimasyon</th></tr></thead>
  <tbody>
    <tr><td>ADS-B 1090 MHz</td><td>≈ 2 MHz</td><td>2,4 MS/s</td><td>×1 (doğrudan geniş bant kayıt)</td></tr>
    <tr><td>Yayın FM’i (stereo+RDS)</td><td>200 kHz</td><td>240 kS/s</td><td>÷2 → 1,2 MS/s → ÷5 → 240 kS/s</td></tr>
    <tr><td>NOAA APT (RF bant)</td><td>≈ 34 kHz</td><td>48 kS/s</td><td>÷10 → 240 kS/s → ÷5 → 48 kS/s</td></tr>
    <tr><td>Amatör SSB (ses)</td><td>≈ 3 kHz</td><td>24–48 kS/s</td><td>÷10 → 240 kS/s → ÷5 → 48 kS/s (veya ÷10)</td></tr>
  </tbody>
</table>
<p>Örnek: 2,4 MS/s, 8 bit karma akış $2{,}4\times10^6 \times 16 = 38{,}4\ \text{Mbit/s}$ (4,8 MB/s) eder ve USB 2.0’a sığar. 16 bit karma 20 MS/s ise $20\times10^6 \times 32 = 640\ \text{Mbit/s}$ ister; USB 2.0 pratik sınırını (~320 Mbit/s) aşar, USB 3 / Gigabit Ethernet gerekir.</p>

<h3>4. Modülasyon özeti ve bant genişlikleri</h3>
<table class="fg-table">
  <thead><tr><th>Modülasyon</th><th>Bilgi nerede?</th><th>Bant genişliği / eşik</th><th>Demodülasyon</th></tr></thead>
  <tbody>
    <tr><td>AM (DSB-LC)</td><td>Genlik (zarf)</td><td>$B = 2f_m$ · $m \le 1$ · verim $\eta = m^2/(2+m^2)$ (m=1’de %33,3)</td><td>Zarf dedektörü: $\sqrt{I^2+Q^2}$, DC engelle</td></tr>
    <tr><td>SSB (USB/LSB)</td><td>Tek yan bant</td><td>$B = f_m$ (ses için ≈ 3 kHz)</td><td>BFO / çarpım dedektörü, Hilbert dönüşümü</td></tr>
    <tr><td>FM</td><td>Anlık frekans</td><td>Carson: $B \approx 2(\Delta f + f_m)$ · yayın: 2(75+15) = 180 kHz</td><td>Kuadratür diskriminatör: $\Delta\varphi \approx \operatorname{Im}\{z[n]z^*[n-1]\}/|z|^2$</td></tr>
    <tr><td>PM</td><td>Anlık faz</td><td>$B \approx 2(\beta+1)f_m$ (β faz sapması)</td><td>Faz dedektörü / FM’in türevi</td></tr>
    <tr><td>ASK/OOK</td><td>Genlik</td><td>≈ $2R_s$ (ana lob)</td><td>Zarf + eşik</td></tr>
    <tr><td>FSK / GFSK</td><td>Ton frekansı</td><td>MSK: $h=0{,}5$ · Bluetooth GFSK: $h=0{,}28\text{–}0{,}35$, BT 0,5, 1 Msym/s</td><td>İki tonlu korelasyon / diskriminatör</td></tr>
    <tr><td>BPSK / QPSK</td><td>Faz</td><td>BPSK 1 bit/sembol (1 bit/s/Hz) · QPSK 2 bit/sembol (2 bit/s/Hz)</td><td>Eşleşen filtre + Costas + karar</td></tr>
    <tr><td>16/64/256-QAM</td><td>Genlik + faz</td><td>4 / 6 / 8 bit/sembol · $d_{\min}=\sqrt{6/(M-1)}$ (E_s=1)</td><td>Eşleşen filtre, AGC, taşıyıcı ve zamanlama senkronu</td></tr>
    <tr><td>OFDM</td><td>Çok alt taşıyıcı</td><td>$\Delta f = 1/T_u$ · CP ≥ kanal gecikme yayılımı · LTE Δf 15 kHz ($T_u \approx 66{,}7\ \mu\text{s}$)</td><td>FFT, tek-taplı ekolayzır, CP atma</td></tr>
  </tbody>
</table>

<h3>5. Hata olasılıkları (AWGN)</h3>
<div class="key-grid">
  <div><strong>BPSK / QPSK (bit)</strong><span>$P_b = Q\!\left(\sqrt{2E_b/N_0}\right)$ · QPSK’ta $E_s = 2E_b$ olduğundan aynı $E_b/N_0$’da bit hatası aynıdır.</span></div>
  <div><strong>Kare M-QAM (sembol)</strong><span>$P_s = 1 - \left(1 - 2\left(1-\tfrac{1}{\sqrt M}\right)Q\!\left(\sqrt{\tfrac{3E_s}{(M-1)N_0}}\right)\right)^2$</span></div>
  <div><strong>Q fonksiyonu</strong><span>$Q(x) = \tfrac{1}{2}\operatorname{erfc}(x/\sqrt 2)$ · örnek: $Q(1)=0{,}1587$ · $Q(3)=1{,}35\times10^{-3}$ · $Q(4)=3{,}17\times10^{-5}$</span></div>
  <div><strong>Senkronizasyon</strong><span>Costas: $e = \operatorname{sgn}(I)Q - \operatorname{sgn}(Q)I$ (QPSK) · döngü $\zeta \approx 1/\sqrt 2$ · kalan 90° belirsizliği eşsiz sözcük çözer.</span></div>
</div>

<h3>6. FFT, pencere ve spektrum ölçümü</h3>
<table class="fg-table">
  <thead><tr><th>Pencere</th><th>Ana lob (kutu)</th><th>Yan lob (dB)</th><th>ENBW (kutu)</th><th>Kullanım</th></tr></thead>
  <tbody>
    <tr><td>Dikdörtgen</td><td>2</td><td>−13,3</td><td>1,00</td><td>En iyi frekans çözünürlüğü, yüksek sızıntı</td></tr>
    <tr><td>Hann</td><td>4</td><td>−31,5</td><td>1,50</td><td>Genel spektrum izleme</td></tr>
    <tr><td>Hamming</td><td>4</td><td>−42,7</td><td>1,36</td><td>Dengeli bastırma</td></tr>
    <tr><td>Blackman-Harris</td><td>8</td><td>−92,0</td><td>2,00</td><td>Zayıf sinyal avı, düşük sızıntı</td></tr>
  </tbody>
</table>
<p>FFT işlem yükü: $\frac{N}{2}\log_2 N$ kelebek (ör. N=1024 → 5120; doğrudan DFT $N^2$ = 1.048.576). RBW $\approx \text{ENBW}\cdot f_s/N$. Enerji tespitinde eşik $=$ gürültü tabanı $+$ pay; üstel güç dağılımlı gürültüde teorik $P_{fa} = e^{-T/\mu}$ (T eşik, μ ortalama gürültü gücü).</p>

<h3>7. Hızlı kontrol listeleri</h3>
<div class="key-grid">
  <div><strong>Yeni bir SDR kartı ilk kullanım</strong><span>① Anten/uygun bağlantı ② Tekerlek kazancı (AGC yerine elle) ③ Doğru f_s ve merkez frekans ④ 6–12 dB taban üstü sinyal ⑤ ADC doyumu yok ⑥ Ham IQ kaydı + meta veri</span></div>
  <div><strong>Loopback testi</strong><span>① TX’ten anteni sök ② ≥ 30 dB zayıflatıcı ③ Koaksiyel kablo ④ Düşük güç (RX girişi güvenli) ⑤ IRR, EVM, frekans hassasiyeti ve spektral maske ölç ⑥ Kaydet</span></div>
  <div><strong>ADS-B çözüm akışı</strong><span>① 1090 MHz, 2,4 MS/s karma kayıt ② Preamble korelasyonu (8 µs, 4 darbe) ③ 112 bit PPM dilimleme ④ CRC-24 kalanı = 0 ⑤ DF17 alanları: ICAO, TC, çağrı işareti / irtifa / hız</span></div>
  <div><strong>APT çözüm akışı</strong><span>① 137 MHz FM demod ② 2400 Hz AM zarf ③ 4160 px/sn örnekleme ④ Sync A (1040 Hz, 7 çevrim) korelasyonuyla satır başı ⑤ 2080 px dilim: Sync A/Space A/Video A/Telem A/Sync B/Space B/Video B/Telem B</span></div>
</div>
`;
