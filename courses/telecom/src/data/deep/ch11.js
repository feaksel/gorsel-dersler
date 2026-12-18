export default String.raw`
<h3>Link bütçesi: gücün muhasebe defteri</h3>
<p>Bir kablosuz bağlantı tasarlarken sorulan ilk soru “kaç megabit?” değil, “alıcıya yeterli SNR ulaşıyor mu?” olmalıdır. Tüm kazanç ve kayıplar dB cinsinden toplanır; doğrusal çarpmalar yerine toplama yapılır:</p>

<div class="fcard">
  <span class="flabel">UÇTAN UCA LİNK BÜTÇESİ</span>
  <div class="fmath">$$\mathrm{EIRP}=P_t+G_t-L_t,\qquad P_r=\mathrm{EIRP}-\mathrm{FSPL}-L_{\text{ek}}+G_r$$$$\mathrm{FSPL_{dB}}=32{,}44+20\log_{10}d_{\text{km}}+20\log_{10}f_{\text{MHz}},\qquad N=-174+10\log_{10}B+\mathrm{NF}$$$$C=B\log_2\!\left(1+\frac{P_r}{N}\right)$$</div>
  <p><span class="inline-math">$L_{\text{ek}}$</span> duvar, yağmur, atmosfer, gövde kaybı ve polarizasyon uyumsuzluğunu; <span class="inline-math">$\mathrm{NF}$</span> alıcı gürültü sayısını (dB) temsil eder. Uydu bağlantılarında alıcı kalitesi <span class="inline-math">$G/T$</span> (dB/K) ile ifade edilir. Bütçe sonunda pozitif bir sistem marjı (fading margin) bırakılmıyorsa bağlantı “kâğıt üzerinde çalışıyor” olsa bile sahada kopar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek: 3,5 GHz 5G hattı (500 m, 100 MHz)</h4>
  <ol>
    <li>Verici <span class="inline-math">$P_t=30\ \text{dBm}$</span>, anten kazancı <span class="inline-math">$G_t=8\ \text{dBi}$</span>, kayıp yok → <span class="inline-math">$\mathrm{EIRP}=38\ \text{dBm}$</span>.</li>
    <li><span class="inline-math">$d=0{,}5\ \text{km}$</span>, <span class="inline-math">$f=3500\ \text{MHz}$</span>: <span class="inline-math">$\mathrm{FSPL}=32{,}44+20\log_{10}(0{,}5)+20\log_{10}(3500)=32{,}44-6{,}02+70{,}88=97{,}30\ \text{dB}$</span>.</li>
    <li>Alıcı telefon anteni <span class="inline-math">$G_r=0\ \text{dBi}$</span> → <span class="inline-math">$P_r=38-97{,}30+0=-59{,}30\ \text{dBm}$</span>. (Bina içi 15–20 dB ek kayıp varsa <span class="inline-math">$P_r\approx-75\ \text{dBm}$</span>’ye düşer.)</li>
    <li>Termal gürültü: <span class="inline-math">$N=-174+10\log_{10}(10^8)+7=-174+80+7=-87\ \text{dBm}$</span>; SNR <span class="inline-math">$=27{,}7\ \text{dB}$</span> → doğrusal <span class="inline-math">$10^{2.77}\approx589$</span>.</li>
    <li>Shannon: <span class="inline-math">$C=100\times10^6\log_2(590)\approx100\times10^6\times9{,}20=920\ \text{Mbit/s}$</span>. Pratik tek akış verimi kodlama, pilot, kontrol ve MIMO korelasyonuyla bunun tipik %50–70’i kadardır.</li>
  </ol>
</div>

<h3>Telemetri ve gözlemlenebilirlik: ölçmeden yönetilmez</h3>
<table>
  <thead><tr><th>Yaklaşım</th><th>Nasıl çalışır?</th><th>Tipik çözünürlük</th><th>Kullanım</th></tr></thead>
  <tbody>
    <tr><td>SNMP (polling)</td><td>Yönetici cihazları periyodik yoklar (GET/GETBULK); trap’ler olay bildirir</td><td>Dakikalar</td><td>Cihaz durumu, arayüz sayaçları, uyarılar</td></tr>
    <tr><td>gNMI + OpenConfig (streaming)</td><td>Cihaz, istemcinin abone olduğu YANG yolundaki yapılandırma/durum verisini akış olarak gönderir</td><td>100 ms–saniye</td><td>Yüksek çözünürlüklü arayüz/optik/kalite metrikleri, otomasyon</td></tr>
    <tr><td>NetFlow / IPFIX / sFlow</td><td>Yönlendiriciler akışları örnekleyerek veya topluca dışa aktarır (5-tuple, bayt/paket sayısı)</td><td>Akış bazında sn–dk</td><td>Trafik profili, DDoS, kapasite planlama</td></tr>
    <tr><td>Syslog / olay kayıtları</td><td>Cihazlar zaman damgalı olay mesajları gönderir</td><td>Olay anı</td><td>Konfigürasyon, donanım/yazılım hataları, güvenlik</td></tr>
    <tr><td>OpenTelemetry (metrics, traces, logs)</td><td>Uygulama ve servisler istek izlerini (span), metrik ve logları standart biçimde dışa aktarır</td><td>İstek bazında</td><td>Dağıtık sistemlerde uçtan uca gecikme ve hata ayıklama</td></tr>
  </tbody>
</table>
<p><strong>Kapalı döngü:</strong> Toplanan metrikler zaman serisi veritabanında saklanır; SLO/SLA panoları ve eşik/ML tabanlı anomalı dedektörleri alarm üretir. Otomasyon, anomaliyi doğrulayıp trafiği yedek yola yönlendirebilir (traffic engineering), bozuk optik modülü devre dışı bırakabilir veya yeni kapasite açabilir. <strong>Dijital ikiz</strong>, üretim ağının benzetim modelini kullanarak değişiklikleri önceden test etmeye yarar. Telemetrinin kendisi de kaynak tüketir: yüksek kardinaliteli metrikler, örnekleme oranı ve saklama süresi maliyet–görünürlük dengesi gözetilerek seçilmelidir. Optik tarafta DOM (digital optical monitoring: güç, sıcaklık, bias), OTDR ve OSNR ölçümleri; RF tarafta hücre KPI’ları (RSRP/RSRQ/SINR, BLER, handover başarısı) aynı gözlemlenebilirlik şemsiyesindedir.</p>

<h3>Güvenlik: TLS 1.3, PKI, PQC ve QKD ayrımı</h3>
<p><strong>TLS 1.3 (RFC 8446)</strong> el sıkışması tipik olarak 1 RTT’dir: ClientHello içinde anahtar paylaşımı (ör. X25519/ECDHE) ve desteklenen şifre paketleri gider; ServerHello ile sunucu anahtar paylaşımı, sertifika, imza doğrulaması ve Finished gelir. Taraflar <strong>HKDF</strong> ile oturum anahtarlarını türetir; uygulama verisi <strong>AEAD</strong> (AES-128/256-GCM veya ChaCha20-Poly1305) ile şifrelenir ve doğrulanır. Geçici anahtarlar oturum sonunda silinir; böylece sunucunun uzun vadeli özel anahtarı sonradan çalınsa bile geçmiş trafik çözülemez (<strong>ileri gizlilik</strong>). <strong>PKI:</strong> Kök CA → ara CA → sunucu sertifikası zinciri, alan adı ve geçerlilik süresi doğrulanır; iptal için CRL/OCSP ve kısa ömürlü sertifikalar (ACME/Let’s Encrypt) kullanılır. Kurumsal ağlarda IPsec VPN, kablosuzda WPA3-SAE, hücresel kimlikte 5G-AKA ve SUCI gizliliği devreye girer.</p>

<div class="fcard">
  <span class="flabel">KUANTUM TEHDİDİ & PQC</span>
  <div class="fmath">$$\text{RSA/ECC} + \text{Shor} \rightarrow \text{kırılır};\qquad \text{FIPS 203/204/205 (Ağu 2024)}:\ \text{ML-KEM},\ \text{ML-DSA},\ \text{SLH-DSA}$$</div>
  <p>Shor algoritması, yeterince büyük ve hatasız bir kuantum bilgisayarda RSA ve ECC’yi polinom zamanda çözer. “Şimdi kaydet, sonra çöz” (harvest now, decrypt later) tehdidi, bugün şifrelenmiş uzun ömürlü verilerin gelecekte açılabileceği anlamına gelir. NIST’in Ağustos 2024’te yayımladığı <strong>FIPS 203 ML-KEM</strong> (anahtar kapsülleme; CRYSTALS-Kyber kökenli), <strong>FIPS 204 ML-DSA</strong> (imza; Dilithium) ve <strong>FIPS 205 SLH-DSA</strong> (özet tabanlı imza; SPHINCS+) standartları klasik bilgisayarlarda çalışan kuantum sonrası kriptografiyi tanımlar. Geçişte <strong>hibrit</strong> anahtar değişimi (ör. X25519 + ML-KEM-768) kullanılır; böylece iki şemadan biri kırılsa bile diğeri güvenlik sağlar. <strong>QKD</strong> (kuantum anahtar dağıtımı) ise farklı bir yaklaşımdır: tek fotonların kuantum durumlarıyla anahtar üretir, dinleyeni fizik yasalarıyla yakalar; ancak güvenilir tekrarlayıcılar, mesafe sınırı, donanım maliyeti ve cihaz güveni gerektirir. QKD, PQC’nin yerine geçmez; onu tamamlayan niş bir teknolojidir (ayrıntı Bölüm 12’de).</p>
</div>

<h3>Standartlar, EMC ve enerji: görünmeyen çerçeve</h3>
<p><strong>Standart kuruluşları:</strong> IEEE 802.3 (Ethernet), IEEE 802.11 (Wi-Fi), IEEE 802.15 (WPAN), 3GPP (2G–5G/5G-A/6G), IETF (IP, TCP, QUIC, HTTP, DNS, BGP, TLS RFC’leri), ITU-T (telekom sistemleri, PCM, SDH, PON, G.652 fiber), ITU-R (spektrum ve radyo yayıncılığı), ETSI (Avrupa telekom standartları ve 3GPP ortaklığı), CableLabs (DOCSIS), Wi-Fi Alliance (Wi-Fi sertifikasyonu), MEF (Carrier Ethernet), ONF (SDN). <strong>EMC/EMI:</strong> Cihaz hem yayılan emisyon sınırlarına (FCC Part 15, CISPR 32/EN 55032) hem de bağışıklık (immunity, EN 55035) ve RF spektrum maskesi/ACLR testlerine uymalıdır; insan maruziyeti için ICNIRP/ülke SAR limitleri (ör. 10 g ortalama 2,0 W/kg AB/Türkiye; 1 g ortalama 1,6 W/kg ABD) geçerlidir.</p>

<div class="fcard">
  <span class="flabel">ENERJİ VERİMLİLİĞİ</span>
  <div class="fmath">$$E_b=\frac{P}{R}\ [\text{J/bit}],\qquad \mathrm{PUE}=\frac{P_{\text{tesis,toplam}}}{P_{\text{BT}}},\qquad T_{\text{kesinti}}=T_{\text{yıl}}\,(1-A_{\text{SLA}})$$</div>
  <p>Optik bağlantılarda bit başına enerji onlarca pJ/bit (ör. 400G modülde ~10–30 pJ/bit mertebesi) düzeyindeyken makro hücresel baz istasyonlarında yol kaybı, güç kuvvetlendirici verimsizliği ve boşta bekleme nedeniyle µJ/bit mertebesine, yani yüz binlerce kat fazlasına çıkar. Mobil şebeke enerjisinin büyük kısmı RAN’da (baz istasyonlarında) tüketilir; bu yüzden 3GPP Rel-18 enerji tasarrufu (uyku modları, taşıyıcı kapatma) kritiktir. Veri merkezlerinde PUE ideali 1,0’dır; Uptime Institute 2026 verilerine göre tesis ortalaması ~1,52, kapasite ağırlıklı ortalama ~1,36, yeni hiper ölçekli tesislerde 1,1–1,3 aralığı hedeflenir. Karbon yoğunluğu CUE (kg CO₂e/kWh BT) ile izlenir. SLA erişilebilirliği “beş dokuz” (%99,999) yılda yalnızca ~5,26 dakika kesintiye izin verir; her ek dokuz maliyeti katlar.</p>
</div>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “PQC kuantum bilgisayar gerektirir”: hayır, ML-KEM/ML-DSA klasik işlemcilerde çalışır; yalnızca matematiksel zorluk varsayımı kuantum saldırılarına dayanıklıdır. “QKD bütün iletişimi şifreler”: QKD yalnızca simetrik anahtar dağıtımına hizmet eder; veri şifreleme yine AES gibi simetrik bir şifreyle yapılır. “Link bütçesi = menzil hesabı”: menzil hedef SNR’a, hedef SNR ise modülasyon/kodlama ve hedef hıza bağlıdır. “PUE 1,0’a indirmek enerjiyi sıfırlar”: PUE yalnızca tesis ek yükünü ölçer; asıl tüketim BT ekipmanının kendisidir (E_b ve kullanım verimliliği de önemlidir).
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Saha sorun gidermede katman sırası: (1) fiziksel (lazer bias, optik güç, DOM, TDR/OTDR, PoE gerilimi), (2) PHY (BER, FEC hataları, SNR/MCS, CRC), (3) L2 (MAC öğrenme, VLAN, döngü), (4) L3 (rota, ARP/NDP, TTL, MTU/PMTUD), (5) L4/uygulama (retransmit, pencere, DNS, TLS, HTTP). Her adımda “beklenen değer”i ölçmeden ilerlemeyin; belirti (yavaşlık) ile kök neden (ör. fiberde bükülme kaybı veya TCP’de sıfır pencere) çoğu zaman farklı katmanlardadır.
</div>
`;
