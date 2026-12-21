export default String.raw`
<h3>Semboller ve takımyıldız geometrisi</h3>
<p>Sayısal modülasyonda bitler doğrudan kabloya binmez; $k$ bitlik gruplar $M=2^k$ noktalı bir takımyıldızın bir noktasına eşlenir. Sembol hızı $R_s$ (sembol/sn) ve bit hızı $R_b = k R_s$’dir. Ortalama sembol enerjisi $E_s$ sabit tutulduğunda noktaların birbirine uzaklığı arttıkça gürültüye dayanıklılık artar, ama aynı bantta taşınan bit sayısı azalır.</p>
<p>Kare $M$-QAM için ortalama enerji 1’e normalize edildiğinde en yakın iki nokta arasındaki uzaklık</p>
<div class="callout">
  $d_{\min} = \sqrt{\dfrac{6\,E_s}{M-1}} \quad\Rightarrow\quad E_s=1\ \text{için } d_{\min}=\sqrt{\tfrac{6}{M-1}}$
</div>
<p>olur. 16-QAM için $d_{\min}=\sqrt{6/15}=0{,}632$; 64-QAM için $0{,}309$; 256-QAM için $0{,}153$ (birim ortalama sembol enerjisiyle). Her ek bit uzaklığı yaklaşık yarıya indirir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: sembol hızı, bit hızı ve bant genişliği</h4>
  <ol>
    <li>64-QAM’da $k=\log_2 64 = 6$ bit/sembol. 5 MBaud sembol hızıyla ham bit hızı $R_b = 6 \times 5 = 30$ Mbit/s.</li>
    <li>Dik kanalda (roll-off α ile) gerekli bant genişliği $B = R_s(1+\alpha)$’dır. $\alpha=0{,}2$ için $B = 5 \times 1{,}2 = 6$ MHz.</li>
    <li>Spektral verim: $R_b/B = 30/6 = 5$ bit/s/Hz; ideal sınır $k/(1+\alpha) = 6/1{,}2 = 5$.</li>
    <li>Aynı 6 MHz bantta QPSK (2 bit/sembol) kullanılsaydı $R_s = 5$ MBaud → $R_b = 10$ Mbit/s elde edilirdi; 64-QAM üç kat hız sağlar ama çok daha yüksek SNR ister.</li>
  </ol>
</div>

<h3>BPSK ve QPSK’da hata olasılığı</h3>
<p>AWGN kanalda BPSK için bit hata olasılığı $P_b = Q(\sqrt{2E_b/N_0})$’dır. QPSK’da $E_s = 2E_b$ olduğundan aynı $E_b/N_0$’da bit hata olasılığı BPSK ile aynıdır; QPSK aynı bant genişliğinde iki kat bit taşır. QPSK’nın sembol hata olasılığı yaklaşık $P_s \approx 2Q(\sqrt{E_s/N_0})$ (küçük hata olasılıklarında) olup $P_b \approx P_s/2$ (Gray eşleme) ile tutarlıdır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: QPSK’da gerekli Eb/N0</h4>
  <ol>
    <li>Hedef bit hata olasılığı $P_b = 10^{-5}$ olsun. $Q(x)=10^{-5}$ için $x \approx 4{,}265$ (Q-fonksiyonu tablosu/yaklaşımı).</li>
    <li>$\sqrt{2E_b/N_0} = 4{,}265 \Rightarrow E_b/N_0 = 4{,}265^2/2 = 9{,}09$ (lineer) $\Rightarrow 10\log_{10}(9{,}09) = 9{,}59$ dB.</li>
    <li>QPSK için $E_s/N_0 = 2E_b/N_0 \Rightarrow 12{,}60$ dB (sembol başına 2 bit).</li>
    <li>Pratik sistemlerde kodlama kazancıyla bu eşik 2–5 dB daha aşağı çekilebilir; ancak pilot/senkron kaybı ve uygulama kayıpları bu payın bir kısmını geri alır.</li>
  </ol>
</div>

<h3>OFDM: çok taşıyıcı ve diklik</h3>
<p>Geniş bantta tek taşıyıcı kullanmak çok kısa sembol süresi ve karmaşık bir ekolayzır gerektirir. OFDM bandı $N$ dar alt taşıyıcıya böler; her alt taşıyıcıda sembol süresi $T_u$ uzundur. Alt taşıyıcı aralığı $\Delta f = 1/T_u$ seçilirse alt taşıyıcılar birbirine diktir: bir alt taşıyıcının sinc biçimli spektrumunun sıfırları diğer tüm alt taşıyıcıların merkezlerine düşer. Verici modülasyonlu sembolleri bir ters FFT (IFFT) ile tek seferde üretir, alıcı FFT ile ayırır. Çok yollu gecikmenin semboller arası girişimini önlemek için her sembolün başına döngüsel önek (CP) eklenir; CP süresi kanalın gecikme yayılımından büyük olmalıdır. Bedeli yüksek PAPR (tepe/ortalama güç oranı) ve frekans ofsetine duyarlılıktır (taşıyıcılar arası girişim, ICI).</p>

<div class="worked">
  <h4>Çözümlü örnek 3: LTE benzeri OFDM parametreleri</h4>
  <ol>
    <li>LTE’de alt taşıyıcı aralığı $\Delta f = 15$ kHz’dir. Sembol süresi $T_u = 1/\Delta f = 66{,}67\ \mu\text{s}$.</li>
    <li>Normal CP süresi $\approx 4{,}7\ \mu\text{s}$ (ilk sembolde 5,2 µs). Toplam sembol süresi $66{,}67+4{,}69 = 71{,}35\ \mu\text{s}$; sembol başına CP oranı $\approx 6{,}6\%$ ek yük.</li>
    <li>10 MHz’lik iletim bandında 600 kullanılabilir alt taşıyıcı vardır; 15 kHz aralıkla toplam işgal $600 \times 15 = 9$ MHz, kenarlarda koruma bantları kalır.</li>
    <li>Kanalın gecikme yayılımı 4,7 µs’den küçükse CP tüm çok yollu kopyaları soğurur ve tek-taplı ekolayzır yeterli olur.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> QPSK ile 16-QAM’i “16-QAM daha iyi, her zaman kullan” diye karşılaştırmak. Yüksek kademe yalnızca yüksek SNR’da avantajlıdır; sabit güç bütçesinde 256-QAM’in 16-QAM’e göre ~15 dB daha fazla Es/N0 istediği unutulur. Ayrıca OFDM’de CP’yi “gereksiz tekrar” sanmak: CP olmadan çok yollu kanalda ISI ve ICI oluşur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir kablosuz sinyali çözerken önce modülasyonu değil, bant genişliğini ve sembol hızını kestirin: spektrumdaki ana lob genişliği $R_s(1+\alpha)$ hakkında bilgi verir. Takımyıldızı gözle incelerken bulutun dönmesi CFO, eksen etrafında eğrilmesi IQ dengesizliği, yatay/dikey gerginlik farkı ise I/Q kazanç uyuşmazlığı işaretidir.
</div>
`;
