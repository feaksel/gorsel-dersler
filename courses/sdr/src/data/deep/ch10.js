export default String.raw`
<h3>Yayın FM’i: tek kanalda üç katman</h3>
<p>88–108 MHz bandındaki her yayın istasyonu 200 kHz’lik bir kanalda yer alır. Taban bant (MPX) sinyali üç bileşenden oluşur: (1) $L+R$ mono toplamı 0–15 kHz bandında, (2) 19 kHz’lik pilot tonu, (3) $L-R$ fark sinyalinin 38 kHz alt taşıyıcısını bastırılmış taşıyıcılı genlik modülasyonuyla (DSB-SC) taşınması. Alıcı pilotu ikiye katlayıp 38 kHz taşıyıcıyı yeniden üretir; $L=\tfrac12[(L+R)+(L-R)]$, $R=\tfrac12[(L+R)-(L-R)]$ olur. 57 kHz civarında RDS (Radio Data System) sayısal verisi taşınır. Toplam sapma 75 kHz’i geçemez; stereo ve RDS bileşenleri bu bütçeyi paylaşır.</p>
<div class="callout">
  $B \approx 2(\Delta f + f_m) = 2(75+15) = 180\ \text{kHz} \quad (\text{kanal aralığı } 200\ \text{kHz})$
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: stereo bileşenlerin frekans yerleşimi</h4>
  <ol>
    <li>Mono ses 0–15 kHz: $L+R$ bileşeni doğrudan taban banttadır.</li>
    <li>Pilot 19 kHz: genliği toplam sapmanın %8–10’u kadardır; alıcı faz kilidiyle (PLL) 38 kHz taşıyıcıyı üretir.</li>
    <li>$L-R$ DSB-SC: 38 kHz taşıyıcısının iki yanında 23–53 kHz aralığını kaplar.</li>
    <li>RDS: 57 kHz’te dar bantlı (≈ 2–3 kHz) veri; stereo fark sinyalinin üst kenarından 4 kHz yukarıdadır.</li>
  </ol>
</div>

<h3>ADS-B ve Mode S: 112 bitin anatomisi</h3>
<p>1090 MHz’deki ADS-B yayınları Mode S genişletilmiş squitter (DF17) çerçeveleri kullanır. Modülasyon darbelerin 1 µs’lik bit süresinin ilk yarısına (bit 1) ya da ikinci yarısına (bit 0) yerleştirildiği PPM’dir; veri hızı 1 Mbit/s’dir. Her çerçeve 8 µs’lik bir preamble ile başlar: 0, 1,0, 3,5 ve 4,5 µs anlarında 0,5 µs genişliğinde dört darbe. Preamble’dan sonra 112 bit gelir (112 µs); toplam mesaj 120 µs’dir. Çerçeve yapısı:</p>
<div class="key-grid">
  <div><strong>Bit 1–5: DF</strong><span>Downlink Format; DF17 = 10001.</span></div>
  <div><strong>Bit 6–8: CA</strong><span>Capability (transponder yetenekleri).</span></div>
  <div><strong>Bit 9–32: ICAO</strong><span>24 bit uçak adresi (ör. 4840D6).</span></div>
  <div><strong>Bit 33–88: ME</strong><span>56 bitlik ADS-B yükü: TC (5 bit) + içerik.</span></div>
  <div><strong>Bit 89–112: CRC</strong><span>İlk 88 bitin CRC-24 kalanı; alıcıda tüm çerçeve üzerinden kalan 0 olmalı.</span></div>
</div>
<p>Yaygın yük tipleri: TC 1–4 kimlik/çağrı işareti (8 karakter × 6 bit), TC 9–18 barometrik irtifalı konum (12 bit irtifa + CPR kodlu enlem/boylam), TC 19 hız (doğu-batı ve kuzey-güney bileşenleri, dikey hız). İrtifa alanında Q=1 ise 25 ft’lik basamaklarla $h = 25N - 1000$ ft (N, Q biti çıkarılmış 11 bitlik değer) uygulanır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: ADS-B irtifa çözümü</h4>
  <ol>
    <li>Örnek çerçeve: 8D40621D58C382D690C8AC2863A7. ME yükü 58C382D690C8AC’dir.</li>
    <li>TC = ilk 5 bit = 11 (konum). İrtifa alanı ME bit 9–20 (0-tabanlı 8..19) = 0xC38 = 1100 0011 1000₂.</li>
    <li>Q biti (alanın 4. biti, 0-tabanlı 4) = 1. Q çıkarılır: $N = (0xC38 \gg 5) \ll 4 \;|\; (0xC38 \& 0xF) = 0x61 \cdot 16 + 8 = 1560$.</li>
    <li>İrtifa: $1560 \times 25 - 1000 = 38000$ ft. Doğrulama: bu çerçeve 38.000 ft irtifa verir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: ADS-B hız çözümü</h4>
  <ol>
    <li>Örnek çerçeve: 8D485020994409940838175B284F, ME = 99440994083817, TC = 19, alt tip (subtype) = 1 (yer hızı).</li>
    <li>Doğu-batı işareti bit 13 (ME içinde 0-tabanlı) = 0 (doğu), büyüklük bit 14–23 = 9 → 8 kt. Kuzey-güney işareti bit 24 = 1 (güney), büyüklük bit 25–34 = 160 → 159 kt.</li>
    <li>Yer hızı $\sqrt{8^2 + 159^2} \approx 159$ kt; rota $\operatorname{atan2}(v_{doğu}, v_{kuzey}) = \operatorname{atan2}(8, -159) \approx 182{,}88^\circ$.</li>
    <li>Dikey hız: işaret bit 36 = 1 (iniş), büyüklük bit 37–45 = 14 → $-(14-1)\times64 = -832$ ft/dk. GNSS–baro farkı bit 48–55 = 550 ft çıkar.</li>
  </ol>
</div>

<h3>NOAA APT: analog görüntünün satır geometrisi</h3>
<p>NOAA kutup uydularının 137 MHz bandındaki APT yayını, 2400 Hz’lik bir alt taşıyıcının genlik modülasyonuyla FM’lenmesiyle gönderilir (RF bant ≈ 34 kHz). Taban bantta saniyede 4160 piksel akar; iki satır/sn hızıyla her satır 0,5 sn ve 2080 pikseldir. Satır yapısı:</p>
<div class="callout">
  Sync A (39) + Space A (47) + Video A (909) + Telem A (45) + Sync B (39) + Space B (47) + Video B (909) + Telem B (45) = 2080 piksel
</div>
<p>Sync A, 1040 Hz’lik bir kare dalganın 7 çevrimidir (her çevrim 4 piksel: iki açık, iki koyu; toplam 28 piksel artı 11 sıfır). Sync B ise 832 darbe/sn’lik 7 darbedir (her darbe 5 piksel periyotta 3 açık, 2 koyu + 4 sıfır). Alıcı yazılımı önce FM demodülasyonu, sonra 2400 Hz alt taşıyıcıya kuadratür karıştırma ve alçak geçiren filtreyle zarfı çıkarır; ardından 4160 Hz’e yeniden örnekleyip Sync A şablonuyla normalize korelasyon yapar. Korelasyon tepeleri satır başlarını verir; her satır 909 piksellik iki video kanalına ve telemetri takozlarına bölünür.</p>

<div class="worked">
  <h4>Çözümlü örnek 4: APT örnekleme ve satır hizalama</h4>
  <ol>
    <li>Bir satır 2080 piksel ve satır hızı 2 satır/sn ise piksel hızı $2080 \times 2 = 4160$ px/sn’dir.</li>
    <li>APT taban bandı 48 kHz ile örneklendiyse piksel başına örnek sayısı $48000/4160 = 11{,}538$ olur; 39 piksellik Sync A şablonu 48 kHz’de 450 örnektir.</li>
    <li>Korelasyon tepesi 24000. örnekteyse satır başı $24000 / 11{,}538 \approx 2080$ piksele karşılık gelir (ikinci satır).</li>
    <li>Video A, satır başından 39+47=86 piksel sonra başlar ve 909 piksel (48 kHz’de ≈ 10488 örnek) sürer. Piksel değerleri yerel min–maks normalizasyonuyla 0–255 gri tona eşlenir.</li>
  </ol>
</div>

<h3>AIS, APRS ve FT8: kısa bir bakış</h3>
<p><strong>AIS</strong> gemilerin 161,975 ve 162,025 MHz’de 9600 baud GMSK ile yaydığı HDLC çerçeveleridir; 24 bit eğitim dizisi, bayrak (0x7E), yük (MMSI, konum, hız, rota) ve 16 bit FCS içerir. <strong>APRS</strong> amatör telsizde 1200 baud AFSK ile (Avrupa’da 144,800 MHz) konum ve mesaj paketleri taşır. <strong>FT8</strong> 50 Hz’lik dar bantta 15 saniyelik dilimlerde 8-FSK ve güçlü FEC kullanır; 79 sembollük yapısındaki Costas dizileri senkronizasyonu sağlar. Her üçünde de açık protokol tanımı sayesinde ham IQ kaydından çözümleme öğreticidir.</p>

<div class="legal-box">
  <strong>Yasal ve etik çerçeve.</strong> Bu bölümdeki tüm sinyaller açık ve yasal yayınlardır: yayın FM’i, ADS-B, AIS, şifresiz meteoroloji uyduları ve amatör bantlar. Şifreli/özel haberleşmeyi çözmeye çalışmak, izinsiz verici çalıştırmak, yayın bastırmak veya lisanssız güçlü yayın yapmak yasaktır. Türkiye’de frekans kullanımı BTK mevzuatına tabidir. NOAA-15’in 19 Ağustos 2025’te emekliye ayrılmasıyla aktif APT yayını kalmamıştır; eğitimde sentetik kayıt ve arşiv kullanılır.
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> ADS-B’de PPM bitlerini yanlış dilimlemek: bit süresi 1 µs olduğundan 4 MS/s’de her bit 4 örnektir (ilk 2 örnek ilk yarı, son 2 örnek ikinci yarı). Örnekleme hızı 2,4 MS/s seçilirse 1 µs = 2,4 örnek olur ve bit sınırları kesirli kalır; bu yüzden 1090 MHz kayıtlarında 4 MS/s veya 2 MS/s gibi bit süresini tamsayı örneğe bölen hızlar tercih edilir. APT’de ise 2400 Hz alt taşıyıcıyı doğrudan zarf sanmak (DC bileşen) satır atlamalara ve anlamsız görüntüye yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> NOAA APT uydu geçişleri tipik olarak 8–15 dakika sürer ve uydu ufuktan yükselirken frekansında Doppler kayması görülür (137 MHz’de ±3 kHz civarı). Bu yüzden geniş bant (ör. 48 kHz) kayıt alıp yazılımda taşıyıcıyı takip etmek gerekir. Günümüzde aktif APT uydusu olmadığından eğitimde sentetik kayıtlar ve arşiv WAV dosyalarıyla çalışmak en sağlıklı yoldur.
</div>
`;
