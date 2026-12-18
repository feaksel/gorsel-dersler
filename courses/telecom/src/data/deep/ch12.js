export default String.raw`
<h3>Bugünün ölçeği: 800G, 1,6T ve eşevreli ışık</h3>
<p>Ethernet hız evrimi 10 Mbit/s’den (1983) 100M, 1G, 10G, 40G/100G ve 200G/400G’ye (802.3bs, 2017) uzandı. <strong>IEEE 802.3df-2024</strong> (Şubat 2024) 400G ve 800G Ethernet’i standartlaştırdı; <strong>IEEE 802.3dj-2026</strong> (Aralık 2026) ise şerit başına 200 Gbit/s PAM4 (224G SerDes sınıfı) ile 800G ve <strong>1,6 Tbit/s</strong> Ethernet’i tanımladı. Bu hızlarda fiziksel katman ile paket katmanı arasındaki sınır bulanıklaşır: ham BER <span class="inline-math">$10^{-4}$</span> mertebesinde olabilir ve <strong>RS-FEC</strong> (Reed-Solomon ileri hata düzeltme) katman-1’de sürekli çalışarak hatayı <span class="inline-math">$10^{-13}$</span>’ün altına çeker.</p>

<div class="fcard">
  <span class="flabel">PAM4, EŞEVRELİ OPTİK VE KAPASİTE</span>
  <div class="fmath">$$R_b = R_s\log_2 4 = 2R_s,\qquad 8\times200\ \text{Gbit/s}=1{,}6\ \text{Tbit/s},\qquad C_{\text{fiber}}\approx N_\lambda\times R_\lambda$$</div>
  <p><strong>PAM4:</strong> İki bit’i dört gerilim seviyesiyle tek sembolde taşır; sembol hızı bit hızının yarısıdır (ör. 100G/lane için 50 GBd, 200G/lane için 100 GBd). Göz diyagramı üç dikey göz açıklığına sahiptir; doğrusallık, gürültü ve zamanlama payı daha sıkıdır. <strong>Eşevreli optik:</strong> 400ZR/ZR+ gibi takılabilir (pluggable, QSFP-DD/OSFP) modüller, DP-16QAM/64QAM ve DSP ile tek dalga boyunda 100–400G+ taşır; C bandı (1530–1565 nm, 50 GHz ızgarada ~80 kanal) ve L bandı (1565–1625 nm) birlikte 160’a yakın kanal oluşturur; 400–800G dalga boyu hızlarıyla tek fiber çiftinde onlarca–yüz Tbit/s mertebesi mümkündür. <strong>Eş-paketli optik (CPO):</strong> switch ASIC’in hemen yanına yerleştirilen optik motorlar, kart üzerindeki elektrik izlerini santimetrelerden milimetrelere indirerek 1,6T arayüzlerin pJ/bit bütçesini korur; ısı yönetimi ve servis edilebilirlik yeni tasarım zorluklarıdır. Yapay zekâ kümeleri doğu-batı trafiğini ve radyo erişim ağı (RAN) enerjisini patlattığı için 2026’da telekom mühendisliği Shannon sınırının yanına <strong>termodinamik verimlilik sınırını</strong> koymuştur.</p>
</div>

<h3>5G-Advanced ve 6G: bir sonraki sıçrama neyi çözmeli?</h3>
<p><strong>5G-Advanced (3GPP Rel-18, Haziran 2024):</strong> Radyo arayüzüne AI/ML entegrasyonu, düşük karmaşıklıklı <strong>RedCap</strong> cihazlar (giyilebilir/endüstriyel sensör), <strong>NTN</strong> uydu erişimi, enerji tasarrufu (NES), XR ve yukarı bağlantı iyileştirmeleri. Rel-19 ve sonrası, 5G-A’yı 6G’ye köprüleyen araştırma/standartlaştırma adımlarını içerir.</p>
<table>
  <thead><tr><th>6G aday teknolojisi</th><th>Fikir</th><th>Potansiyel</th><th>Temel zorluk</th></tr></thead>
  <tbody>
    <tr><td>Sub-THz / THz (100–300 GHz)</td><td>Onlarca GHz’lik dev kanallar</td><td>100 Gbit/s–1 Tbit/s kısa menzil</td><td>Yüksek yol kaybı, PA verimi, ADC/DAC, LOS zorunluluğu, maliyet</td></tr>
    <tr><td>RIS (Reconfigurable Intelligent Surface)</td><td>Yüzeydeki yüzlerce ayarlanabilir yansıtıcı elemanla dalgayı yönlendirmek</td><td>Gölge bölgelerde kapsama, enerji verimli hüzme</td><td>Kanal kestirme, sürekli ayar, donanım kaybı, pilot yükü</td></tr>
    <tr><td>ISAC (Joint Communication & Sensing)</td><td>Aynı dalgayla hem veri hem radar/algılama</td><td>Otonom araç, endüstri, insansız hava aracı algılama</td><td>Kaynak paylaşımı, gizlilik, dalga biçimi tasarımı</td></tr>
    <tr><td>AI-native hava arayüzü ve ağ</td><td>Kanal kestirme, hüzmeleme, kodlama ve kaynak yönetimini öğrenen modeller</td><td>Karmaşık ortamlarda uyum, otomasyon</td><td>Genelleme, gecikme, enerji, açıklanabilirlik, güven</td></tr>
    <tr><td>NTN / HAPS / LEO</td><td>Yerel olmayan uydu ve yüksek irtifa platformlarıyla küresel kapsama</td><td>Kapsanmayan bölgeler, afet, denizcilik</td><td>Gecikme, Doppler, spektrum paylaşımı, terminal maliyeti</td></tr>
  </tbody>
</table>
<p><strong>IMT-2030 çerçevesi:</strong> ITU-R, 6G için 2030 ve sonrasını hedefleyen vizyon ve çerçeve çalışmalarını (IMT-2030) yürütür; hedefler arasında artırılmış kapasite, güvenilirlik, konumlama/algılama doğruluğu, sürdürülebilirlik ve yapay zekâ entegrasyonu vardır. Gerçekçi beklenti: 6G bir “telefon standardı” olmaktan çok, algılama + iletişim + hesaplama + yapay zekâyı birleştiren, farklı bantlarda farklı hücre tipleriyle çalışan heterojen bir sistem olacaktır. İlk ticari dağıtımların 2030’ların başını bulması beklenir; laboratuvar gösterimleri ile ölçekli ticari ağ arasındaki uçurum (enerji, maliyet, standartlaşma) küçümsenmemelidir.</p>

<h3>Kuantum iletişim: kübit, dolanıklık, BB84 ve gerçekçilik</h3>
<div class="fcard">
  <span class="flabel">KÜBİT & BB84</span>
  <div class="fmath">$$|\psi\rangle=\alpha|0\rangle+\beta|1\rangle,\quad |\alpha|^2+|\beta|^2=1;\qquad \text{no-cloning}:\ \nexists\,U,\ U(|\psi\rangle|0\rangle)=|\psi\rangle|\psi\rangle\ \forall\psi$$</div>
  <p><strong>Kübit:</strong> İki seviyeli kuantum sistemi (foton polarizasyonu, atomik seviyeler, süperiletken devre). Ölçüm, durumu <span class="inline-math">$|0\rangle$</span> veya <span class="inline-math">$|1\rangle$</span> tabanında <span class="inline-math">$|\alpha|^2$</span>, <span class="inline-math">$|\beta|^2$</span> olasılıklarıyla çözer; kopyalama teoremi bilinmeyen bir kuantum durumunun kopyalanamayacağını söyler. <strong>BB84 (Bennett &amp; Brassard, 1984):</strong> Alice her bit için rastgele iki tabandan (dik <span class="inline-math">$+$</span> veya çapraz <span class="inline-math">$\times$</span>) birini seçip tek foton gönderir; Bob rastgele taban seçerek ölçer. Açık kanaldan hangi tabanları kullandıklarını karşılaştırır, aynı tabandakileri “süzerek” ham anahtar yapar, bir alt kümeyi hata oranı (QBER) için feda eder. Eve yanlış tabanla ölçerse durumu bozar; yaklaşık <span class="inline-math">$\%25$</span>’e varan ek QBER oluşur. Taraflar QBER eşiği (güvenlik analizine göre ~%11) aşılırsa anahtarı iptal eder, sonra hata düzeltme ve gizlilik genişletmesi (privacy amplification) uygular.</p>
</div>
<p><strong>Sınırlar ve gerçekçilik:</strong> Fiberde foton kaybı nedeniyle tek bağlantı mesafesi yüz kilometreler mertebesindedir; uzatmak için güvenilir (trusted) düğümler veya araştırma aşamasındaki kuantum tekrarlayıcılar/bellekler gerekir. Fotonları yükseltmek (klonlamak) yasaktır; kuantum röleler için kuantum bellek, dolanıklık takası ve düşük gürlü arayüzler henüz olgun değildir. Uydu tabanlı QKD (ör. Micius, 2017) ve şehir içi test ağları umut vericidir; ancak QKD yalnızca <em>anahtar dağıtımı</em> sağlar, cihaz güveni (yan kanal saldırıları) ve maliyet sorunları vardır. <strong>Kuantum internet</strong> (dağıtık dolanıklık, dolanıklık tabanlı uygulamalar, dağıtık kuantum hesaplama) uzun vadeli bir araştırma hedefidir; bugünün güvenliği için pratik çözüm <strong>PQC (ML-KEM/ML-DSA)</strong> ve hibrit dağıtımdır.</p>

<h3>Büyük sentez: on ilke</h3>
<div class="key-grid">
  <div><strong>1. Bilgi fiziksel bir temsil ister.</strong><span>Yük, akım, alan, foton, spin… Temsil olmadan iletim yoktur.</span></div>
  <div><strong>2. Gürültü ve bant genişliği iki temel kısıttır.</strong><span>Her kanalın bir gürültü tabanı ve frekans aralığı vardır; tasarım bu ikisiyle pazarlıktır.</span></div>
  <div><strong>3. Fourier ve LTI ortak dildir.</strong><span>Zaman–frekans ikiliği filtre, modülasyon, örnekleme ve eşitlemenin zeminidir.</span></div>
  <div><strong>4. Modülasyon ve kodlama bir ödünleşimdir.</strong><span>Güç, spektral verim, gecikme ve karmaşıklık aynı anda maksimize edilemez.</span></div>
  <div><strong>5. Shannon sınırı pazarlık kabul etmez.</strong><span>Kodlar ve sistemler sınıra yaklaşır; sınırı aşan tasarım yoktur.</span></div>
  <div><strong>6. Analog temel, dijital soyutlama.</strong><span>Her dijital bitin altında gürültülü, sınırlı bantlı bir analog fizik yatar.</span></div>
  <div><strong>7. Katmanlama karmaşıklığı yönetir.</strong><span>Her katman üsttekine servis, alttakine bağımlılık olmadan çalışır.</span></div>
  <div><strong>8. Kaynak paylaşımı ölçek yaratır.</strong><span>Frekans, zaman, kod, uzay, dalga boyu ve paket paylaşımı maliyeti düşürür.</span></div>
  <div><strong>9. Standartlar ve ölçüm olmadan ölçek olmaz.</strong><span>Birlikte çalışabilirlik ve telemetri, küresel ağın ön koşuludur.</span></div>
  <div><strong>10. Her nesil yeni bir sentezdir.</strong><span>Fizik + matematik + sistem mühendisliği + ekonomi; hiçbiri tek başına yeterli değildir.</span></div>
</div>

<h3>Öğrenme yol haritası</h3>
<p><strong>Temel ders kitapları:</strong> Sinyaller ve sistemler için Oppenheim &amp; Willsky, <em>Signals and Systems</em>; olasılık ve rastgele süreçler için Papoulis &amp; Pillai; analog/RF için Razavi, <em>RF Microelectronics</em> ve Sedra &amp; Smith; haberleşme teorisi için Proakis &amp; Salehi, <em>Digital Communications</em> ve Goldsmith, <em>Wireless Communications</em>; bilgi teorisi için Cover &amp; Thomas, <em>Elements of Information Theory</em> ve Shannon’ın 1948 makalesi; optik için Agrawal, <em>Fiber-Optic Communication Systems</em>; ağlar için Kurose &amp; Ross, <em>Computer Networking</em> ve Tanenbaum, <em>Computer Networks</em>; Ethernet’in iç yapısı için IEEE 802.3 ve Charles Spurgeon’un <em>Ethernet: The Definitive Guide</em> kitabı. <strong>Kurslar:</strong> MIT OCW 6.003 (Signals and Systems), 6.450 (Digital Communications), 6.02 (Communication Systems); Stanford EE359 (Wireless); çevrimiçi 3GPP/IEEE/IETF standartları ve RFC’ler. <strong>Uygulama:</strong> GNU Radio + RTL-SDR ile spektrum ve modülasyon gözlemi, Wireshark ile paket analizi, MATLAB/Python ile BER ve OFDM benzetimi, bir Raspberry Pi ile küçük bir ağ/lab kurulumu.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “6G sadece daha yüksek frekans ve daha yüksek hızdır”: 6G’nin zorluğu kapsama, enerji, maliyet, algılama ve AI entegrasyonudur; THz tek başına çözüm değildir. “Kuantum bilgisayarlar her şeyi anında çözer”: yalnızca belirli problem sınıflarında (ör. Shor, Grover’ın karekök hızlanması) avantaj vardır; genel amaçlı “her şeyi çözen” makine değildir. “QKD, PQC’nin yerine geçer”: QKD anahtar dağıtımı için fiziksel altyapı ister; PQC yazılım güncellemesiyle mevcut internette çalışır. “Fiber sınırsızdır”: C+L bantları, doğrusal olmayan etkiler, enerji ve cihaz bant genişliği kapasiteyi sınırlar.
</div>

<div class="callout field">
  <strong>Kapanış.</strong> 1837’de bir telgraf anahtarıyla başlayan yolculuk, bugün tek bir fiber çiftinde onlarca terabit ve havada hüzmelere yönelen milimetre dalgalarla devam ediyor. Bu yolculuğun her adımında aynı mühendislik refleksi vardı: doğayı anlamak, sınırlarını ölçmek, sonra o sınırların içinde zarafetle tasarım yapmak. Sıradaki tuğlayı siz koyacaksınız.
</div>
`;
