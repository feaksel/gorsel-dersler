export default String.raw`
<h3>Paylaşılan ortam: CSMA/CA ve gizli terminal</h3>
<p>Kablosuz yerel ağda (802.11) düğümler yarı çift yönlüdür: Kendi gönderdikleri sinyal, alıcıların zayıf sinyallerini bastırdığı için çarpışmayı fark etmek (CSMA/CD) pratik değildir. Bu yüzden <strong>CSMA/CA</strong> kullanılır: Dinle → boşsa <strong>DIFS</strong> kadar bekle → rastgele geri çekilme sayacından (contention window, CW) seçilen dilim sayısını boş kanalda say → gönder → alıcıdan <strong>SIFS</strong> sonra ACK al. ACK gelmezse pencere iki katına çıkarılarak (binary exponential backoff) yeniden denenir.</p>

<div class="fcard">
  <span class="flabel">GİZLİ TERMİNAL & RTS/CTS</span>
  <div class="fmath">$$P(\text{çarpışma})\ \text{azalır},\qquad \text{NAV}: \text{diğer düğümlerin sanal taşıyıcı dinlemesi}$$</div>
  <p>A–B–C diziliminde A ve C birbirini duyamaz ama ikisi de B’ye ulaşır. İkisi aynı anda gönderirse B’de çarpışma olur. <strong>RTS/CTS</strong> el sıkışmasında A, B’ye kısa bir RTS gönderir; B’nin yanıtı olan CTS’yi C de duyar ve içindeki süre bilgisini <strong>NAV</strong> (Network Allocation Vector) olarak kaydedip susar. Bedeli ek gecikme ve çerçeve yüküdür; bu yüzden RTS/CTS genellikle uzun çerçevelerde veya yoğun ortamlarda açılır. Günümüzde 802.11ax/be’de OFDMA ve çoklu kullanıcı zamanlaması, çekişmeyi daha da azaltır.</p>
</div>

<h3>Wi-Fi evrimi: 802.11 nesilleri</h3>
<table>
  <thead><tr><th>Nesil / Standart</th><th>Yıl</th><th>Bant</th><th>Kanal</th><th>Teorik tepe PHY</th><th>Kilit yenilikler</th></tr></thead>
  <tbody>
    <tr><td>802.11b</td><td>1999</td><td>2,4 GHz</td><td>20 MHz</td><td>11 Mbit/s</td><td>DSSS/CCK</td></tr>
    <tr><td>802.11a/g</td><td>1999/2003</td><td>5 / 2,4 GHz</td><td>20 MHz</td><td>54 Mbit/s</td><td>OFDM</td></tr>
    <tr><td>802.11n (Wi-Fi 4)</td><td>2009</td><td>2,4/5 GHz</td><td>40 MHz</td><td>600 Mbit/s</td><td>MIMO, 4 akış, 64-QAM</td></tr>
    <tr><td>802.11ac (Wi-Fi 5)</td><td>2013</td><td>5 GHz</td><td>80/160 MHz</td><td>6,9 Gbit/s</td><td>DL MU-MIMO, 256-QAM, 8 akış</td></tr>
    <tr><td>802.11ax (Wi-Fi 6/6E)</td><td>2019/2020</td><td>2,4/5/6 GHz</td><td>160 MHz</td><td>9,6 Gbit/s</td><td>OFDMA, UL/DL MU-MIMO, 1024-QAM, TWT, BSS Coloring</td></tr>
    <tr><td>802.11be (Wi-Fi 7)</td><td>2024/2025</td><td>2,4/5/6 GHz</td><td>320 MHz</td><td>46 Gbit/s</td><td>4096-QAM (12 bit/sembol), 16 akış, MLO, preamble puncturing</td></tr>
  </tbody>
</table>
<p><strong>OFDMA:</strong> Wi-Fi 6’da 20 MHz kanal, farklı boyutlarda Kaynak Birimlerine (RU: 26, 52, 106, 242… alt taşıyıcı) bölünebilir; erişim noktası aynı anda birden çok istemciye farklı RU’lar ayırır. Küçük bir IoT paketi tüm kanalı işgal etmez. <strong>Wi-Fi 7 / MLO:</strong> 320 MHz kanal (6 GHz, bölgesel spektrum kadar), 4096-QAM ve 16 uzamsal akışla 46 Gbit/s teorik PHY hızına ulaşır; ancak tipik telefonlar 2×2 MIMO taşır (teorik ~5,8 Gbit/s) ve gerçek TCP verimi MAC ek yükü, çekişme, duvar kaybı ve AP kapasitesiyle bunun belirgin altındadır. MLO, 2,4/5/6 GHz bağlantılarını eşzamanlı kullanarak gecikmeyi ve kesintiyi azaltır. 6 GHz bandı (5925–7125 MHz, 1200 MHz) ABD başta olmak üzere birçok ülkede yalnızca lisanssız Wi-Fi 6E/7’ye ayrılmıştır (Avrupa’da üst bölüm için IMT tartışmaları sürer); WPA3-SAE ve 6 GHz’de WPA3 zorunluluğu güvenliği güçlendirir.</p>

<h3>Hücresel evrim: hücreler, çoklama ve çekirdek</h3>
<p><strong>Hücre kavramı:</strong> Coğrafya, çokgen hücrelere bölünür; aynı frekans kümesi yeterince uzak hücrelerde yeniden kullanılır (<span class="inline-math">$N$</span>’li küme, ör. 7’li yeniden kullanım). Kenar hücrelerde girişim lisansa rağmen planlama gerektirir. Kullanıcı hücreler arasında hareket ederken <strong>handover</strong> (el değiştirme) oturumu kesmeden baz istasyonunu değiştirir; farklı operatör ağları arasında <strong>roaming</strong> anlaşmalarla mümkün olur. SIM/USIM, AKA kimlik doğrulama ve anahtar anlaşması sağlar.</p>
<table>
  <thead><tr><th>Nesil</th><th>Çoklama</th><th>Çekirdek / mimari</th><th>Tipik tepe hız</th><th>Kilit dönüşüm</th></tr></thead>
  <tbody>
    <tr><td>1G (AMPS, NMT)</td><td>FDMA, analog FM</td><td>Analog hücresel</td><td>—</td><td>Hücresel kapsama, otomatik handover</td></tr>
    <tr><td>2G (GSM)</td><td>TDMA + FDMA (200 kHz taşıyıcı, 8 zaman dilimi)</td><td>Devre anahtarlamalı çekirdek</td><td>9,6–14,4 kbit/s (EDGE ~384 kbit/s)</td><td>Dijital ses, SIM, SMS, şifreleme; GPRS/EDGE ile paket veri</td></tr>
    <tr><td>3G (UMTS/WCDMA)</td><td>DS-CDMA, 5 MHz</td><td>Devre + paket çekirdek</td><td>384 kbit/s → HSPA+ 42 Mbit/s</td><td>Mobil internet, ses ve veri aynı taşıyıcıda</td></tr>
    <tr><td>4G (LTE)</td><td>OFDMA (aşağı), SC-FDMA (yukarı), MIMO</td><td>Tamamen IP, EPC (EPC: MME, SGW, PGW, HSS)</td><td>~100–300 Mbit/s (LTE-A ile Gbit/s’e yakın)</td><td>Düz IP mimarisi, düşük gecikme, VoLTE, küçük hücreler</td></tr>
    <tr><td>5G NR</td><td>OFDMA, esnek nümeroloji, massive MIMO, hüzmeleme</td><td>5GC servis tabanlı mimari, UPF, MEC, dilimleme</td><td>Gbit/s (eMBB), mmWave’de çok Gbit/s</td><td>Üç kullanım senaryosu, düşük gecikme, endüstriyel IoT, dilimleme</td></tr>
  </tbody>
</table>

<h3>5G NR: esnek nümeroloji, massive MIMO ve dilimleme</h3>
<div class="fcard">
  <span class="flabel">5G NR NÜMEROLOJİSİ</span>
  <div class="fmath">$$\Delta f = 2^{\mu}\cdot15\ \text{kHz},\qquad T_{\text{slot}}=\frac{1\ \text{ms}}{2^{\mu}},\qquad \mu\in\{0,1,2,3,4\}$$</div>
  <p>Veri için 15, 30, 60, 120 kHz alt taşıyıcı aralıkları seçilebilir (240 kHz yalnızca senkronizasyon sinyal bloğu için kullanılır). Küçük aralık (15–30 kHz) FR1’de (sub-6 GHz) geniş kapsama ve hareketlilik için; büyük aralık (60–120 kHz) FR2’de (mmWave, 24–71 GHz) yüksek Doppler ve düşük gecikme için uygundur. Slot süresi <span class="inline-math">$\mu=3$</span>’te 0,125 ms’dir. <strong>FR1</strong> 410 MHz–7,125 GHz, <strong>FR2</strong> 24,25–71 GHz aralığındadır. 3,5 GHz’de 100 MHz kanal, 28 GHz’de 100–400 MHz’lik tek taşıyıcılar kullanılabilir; taşıyıcı birleştirmeyle daha geniş bantlar elde edilir. <strong>Massive MIMO</strong> (64T64R, 128T128R) ile dar hüzmeleme, çok kullanıcılı uzaysal çoğullama ve yüksek dizi kazancı sağlanır. <strong>5G-Advanced (3GPP Rel-18, Haziran 2024)</strong> AI/ML destekli radyo yönetimi, RedCap (düşük karmaşıklıklı IoT), NTN, enerji tasarrufu ve XR iyileştirmelerini getirir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek: mmWave’de Doppler ve yol kaybı</h4>
  <ol>
    <li><strong>Doppler:</strong> <span class="inline-math">$f_d=v f_c/c$</span>. 120 km/sa = 33,3 m/s hızla 28 GHz’de <span class="inline-math">$f_d=33{,}3\times28\times10^9/3\times10^8\approx3{,}1\ \text{kHz}$</span>; 3,5 GHz’de ise yalnızca <span class="inline-math">$\approx389\ \text{Hz}$</span>. 28 GHz’de 120 kHz alt taşıyıcı aralığı bu kaymaya karşı rahattır; 3,5 GHz’de 15 kHz de yeterlidir.</li>
    <li><strong>Ek kayıp:</strong> Aynı kazanç ve mesafede 28 GHz, 3,5 GHz’e göre <span class="inline-math">$20\log_{10}(28/3{,}5)=18{,}1\ \text{dB}$</span> daha fazla yol kaybı yaşar. Bu, 64 elemanlı bir dizinin dizi kazancıyla (teorik <span class="inline-math">$10\log_{10}64=18\ \text{dB}$</span>) kapatılabilir; ama hüzme hizalaması ve gölgelenme yönetimi zorunlu hale gelir.</li>
    <li><strong>LEO gecikmesi:</strong> 550 km irtifada tek yön yayılma <span class="inline-math">$550/3\times10^8=1{,}83\ \text{ms}$</span>, uçtan uca RTT (kullanıcı–uydu–yer istasyonu–ağ) tipik 20–40 ms; GEO’da (35.786 km) yalnızca tek yön <span class="inline-math">$\approx119\ \text{ms}$</span>, RTT <span class="inline-math">$\ge238\ \text{ms}$</span>’dir.</li>
  </ol>
</div>

<h3>Kısa menzil IoT, konumlama ve uydular</h3>
<p><strong>BLE:</strong> 2,4 GHz, GFSK, düşük görev döngüsü, 1 Mbit/s (LE 2M); 10–100 m, saat/kulaklık/sensör. <strong>Zigbee/Thread (IEEE 802.15.4):</strong> 2,4 GHz, 250 kbit/s, örgü (mesh) ağı, düşük güç; Matter uygulama katmanı akıllı ev cihazlarını birleştirir. <strong>NFC/RFID:</strong> 13,56 MHz endüktif kuplaj, cm mesafe, kart/ödeme. <strong>LoRa/LoRaWAN:</strong> lisanssız sub-GHz (868 MHz Avrupa, 915 MHz Amerika), <strong>chirp spread spectrum (CSS)</strong>; 125 kHz bant genişliğinde SF7’den SF12’ye yayma faktörü duyarlılığı ~12 dB iyileştirirken veri hızını 32 kat (2⁵) düşürür, hava süresini uzatır. 2–15 km kırsal kapsama, yıllarca pil ömrü, düşük hızlı telemetri. <strong>GNSS (GPS):</strong> ~20.200 km MEO, L1 1575,42 MHz; en az 4 uydudan kod fazı/pseudorange ile 3B konum + alıcı saat hatası; görelilik düzeltmeleri olmadan günde ~10 km’lik hata birikir (uydu saatleri günde +38,7 µs düzeltilir).</p>
<p><strong>Uydular:</strong> <strong>GEO</strong> (35.786 km, 24 saat periyot) sabit görüş alanı, geniş kapsama, yüksek gecikme; <strong>MEO</strong> (ör. 8.000–20.200 km) navigasyon ve bazı geniş bant takımyıldızları; <strong>LEO</strong> (300–1.200 km) düşük gecikme, küçük hücreler, binlerce uydu gerektirir. 3GPP Rel-17/18 NTN, standart telefonların doğrudan uyduya bağlanmasını (Direct-to-Cell) tanımlar; Starlink D2C gibi sistemler daha düşük ~340 km irtifada çalışarak yol kaybını azaltır.</p>

<h3>Spektrum: görünmez anayasa ve kapasite denklemi</h3>
<p>ITU-R, spektrumu bölgelere göre tahsis eder; ulusal düzenleyiciler (Türkiye’de BTK, ABD’de FCC) lisanslama, ihale ve denetimden sorumludur. <strong>Lisanslı</strong> bantlar (ör. 700/800/900/1800/2100/2600 MHz, 3,5 GHz) operatörlere özel kullanım hakkı verir; <strong>lisanssız</strong> bantlarda (2,4 GHz ISM, 5 GHz U-NII, 6 GHz) güç ve maske kurallarına uyan her onaylı cihaz çalışabilir; <strong>paylaşımlı</strong> bantlarda (CBRS 3,5 GHz’de SAS; 6 GHz’de AFC) öncelikli/ikincil kullanıcı katmanları bulunur. Türkiye’de 16 Ekim 2025’teki 5G yetkilendirme ihalesinde 700 MHz ve 3,5 GHz’de toplam 400 MHz spektrum dağıtıldı; 5G, 1 Nisan 2026’dan itibaren kademeli olarak hizmete girdi.</p>

<div class="fcard">
  <span class="flabel">ALAN KAPASİTESİ (YAKLAŞIK)</span>
  <div class="fmath">$$C_{\text{alan}}\approx N_{\text{hücre}}\times B_{\text{kanal}}\times \eta_{\text{tek akış}}\times N_{\text{akış}}\quad[\text{bit/s}]$$</div>
  <p>Burada <span class="inline-math">$\eta_{\text{tek akış}}$</span> tek akış için bit/s/Hz (modülasyon ve kodlama dahil spektral verim), <span class="inline-math">$N_{\text{akış}}$</span> uzaysal çoğullama (MIMO) kazancıdır; MIMO kazancı yalnızca <span class="inline-math">$N_{\text{akış}}$</span> çarpanında sayılır. Kapasiteyi artırmanın yolları: (1) daha verimli modülasyon/kodlama ve daha çok akış, (2) daha fazla spektrum (yeni bantlar, paylaşım, daha geniş kanal), (3) daha çok hücre (küçük hücreler, mmWave yoğunlaştırma) ve (4) daha iyi girişim yönetimi. Her yolun maliyet, enerji ve karmaşıklık bedeli vardır; “5G = hız” değil, “5G = senaryoya göre uyarlanmış kapasite + gecikme + güvenilirlik” demektir.</p>
</div>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “5G her yerde mmWave hızı verir”: mmWave yalnızca FR2’dir, kısa menzilli ve LOS’a yakındır; yaygın kapsama FR1 (ör. 3,5 GHz) ve 700 MHz ile sağlanır. “Wi-Fi 7 telefonumda 46 Gbit/s olur”: 46 Gbit/s, 16 akış + 320 MHz + 4096-QAM teorik PHY toplamıdır; telefon 2×2 MIMO ile sınırlıdır. “Daha yüksek frekans daha hızlıdır”: yüksek frekans daha geniş bant sağlar, ama yol kaybı, nüfuz ve enerji verimliliği daha kötüdür. “Lisanssız bant sınırsız ve kural dışıdır”: güç, bant genişliği ve spektrum maskesi kuralları vardır; uymayan cihaz yasaktır. “Uydular fiberin yerini alır”: kapasite yoğunluğu ve maliyet açısından tamamlayıcıdır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Kablosuz saha ölçümünde yalnızca RSSI’a bakmayın: SNR, SINR, RSRP/RSRQ, MCS, BLER, kanal kullanım oranı, geri çekilme (retry) oranı ve gecikme dağılımı birlikte okunmalıdır. Hücre planlamada anten eğimi (tilt), azimut, yükseklik ve komşu hücre girişimi kapsama–kapasite dengesini belirler; bir hücreyi güçlendirmek komşusunu girişimle bozabilir.
</div>
`;
