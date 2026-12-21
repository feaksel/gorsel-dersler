export default String.raw`
<h3>Elektronik harbin haritası</h3>
<p><strong>Sıfırdan Elektronik Harbe</strong>, elektromanyetik spektrumda bilgi edinme, engelleme ve koruma arasındaki dengeyi açık literatürün diliyle anlatır. Ders boyunca radarın nasıl çalıştığını değil, spektrumun nasıl kullanıldığını, paylaşıldığını ve korunduğunu merkeze alıyoruz. Her bölüm bir önceki bölümün üzerine inşa edilir: ESM/ELINT ile dinlemeyi, radar denklemi ve karıştırma oranıyla güç dengesini, DRFM ve pasif önlemlerle aldatmayı, ECCM ile korumayı, TDOA/FDOA ile konum bulmayı ve hukuk-etik çerçeveyi öğreneceksiniz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Bu ders yalnızca açık literatür, eğitim ve farkındalık amacı taşır. Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi içermez. Laboratuvarlardaki yayıcı ve senaryolar tamamen kurgusal öğretim modelleridir; gerçek bir sistemin frekans, darbe veya konum bilgisi olarak kullanılamaz.
</div>

<h3>Üç dal, tek sistem</h3>
<p>Elektronik harp üç görev etrafında düzenlenir:</p>
<ul>
  <li><strong>Elektronik destek (ES/ESM):</strong> Pasif dinleme; yayınları algılar, sınıflandırır, yön ve konum çıkarır. Yayın yapmadığı için kendini ele vermez.</li>
  <li><strong>Elektronik taarruz (EA/ECM):</strong> Gürültü, aldatma veya yönlendirilmiş enerjiyle karşı sensörleri ve bağlantıları bozar. Güçlü ama aktif olduğu için kendisi de bir yayıcıdır.</li>
  <li><strong>Elektronik koruma (EP/ECCM):</strong> Frekans atlama, darbe sıkıştırma, yan hüzme bastırma ve uyarlanabilir hüzmeleme gibi tekniklerle kendi sistemini güçlendirir.</li>
</ul>
<p>Bu dallar birbirinden bağımsız değildir. Etkili bir taarruz için önce iyi bir destek resmi gerekir; sürdürülebilir bir görev için de koruma gerekir. Örneğin bir radar ikaz alıcısı tehdidi tanımlar (ES), karıştırıcı tehdidi baskılar (EA), frekans atlama ise radarın karıştırma altında çalışmaya devam etmesini sağlar (EP).</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Spektrum görünmez olduğu için etkileri çoğu zaman dolaylı fark edilir: bozulan bir seyrüsefer sinyali, kesilen bir acil çağrı veya yanlış alarm üreten bir radar. Bu yüzden elektronik harp mühendisliği yalnızca güç ve anten hesabı değil, aynı zamanda sistem mühendisliği, hukuk ve etik farkındalığıdır.
</div>

<h3>Çözümlü örnek 1: Bir yayının menzilini iki katına çıkarmak</h3>
<p>Alınan güç mesafeyle $R^{-2}$ (tek yönlü) veya $R^{-4}$ (gidiş-dönüş) ölçeklenir. Bir radarın gücünü sabit tutup menzilini iki katına çıkarmak isterseniz gidiş-dönüş yolda kayıp:</p>
<div class="worked">
  <h4>Çözüm</h4>
  <ol>
    <li>İki kat menzil için $R^4$ çarpanı $2^4 = 16$ olur.</li>
    <li>Desibel cinsinden artış: $10\log_{10}(16) \approx 12{,}04\ \text{dB}$.</li>
    <li>Yani radar gücünü yaklaşık 16 katına çıkarmak (veya 12 dB işleme kazancı eklemek) gerekir.</li>
    <li>Tek yönlü pasif dinlemede ise $R^2$ çarpanı $2^2 = 4$ olur; sadece $6{,}02\ \text{dB}$ yeterlidir.</li>
  </ol>
</div>

<h3>Çözümlü örnek 2: Desibel ve doğrusal oran</h3>
<p>Bir güç oranı $P_2/P_1 = 1000$ ise desibelde $10\log_{10}(1000) = 30\ \text{dB}$ olur. Tersine $+20\ \text{dB}$, doğrusal olarak $10^{2} = 100$ kat demektir. Güç büyüklükleri (W, mW) için $10\log_{10}$, genlik büyüklükleri (V, A) için $20\log_{10}$ kullanılır.</p>
<div class="worked">
  <h4>Çözüm</h4>
  <ol>
    <li>$100\ \text{kW} = 10^5\ \text{W} = 10^8\ \text{mW}$ → $+80\ \text{dBm}$.</li>
    <li>$1\ \text{W} = 10^3\ \text{mW}$ → $+30\ \text{dBm}$.</li>
    <li>Aradaki oran $80 - 30 = 50\ \text{dB}$, yani $10^5$ kat güçtür.</li>
  </ol>
</div>

<h3>Çözümlü örnek 3: Bant genişliği ve güç yoğunluğu</h3>
<p>Toplam gücü $P_j = 100\ \text{W}$ olan bir karıştırıcı, $1\ \text{MHz}$ yerine $100\ \text{MHz}$ banda yayılırsa güç spektral yoğunluğu $100$ kat azalır: $10\log_{10}(100) = 20\ \text{dB}$ kayıp. Bu, bölüm 03’teki baraj karıştırma cezasının temelidir.</p>
<div class="worked">
  <h4>Çözüm</h4>
  <ol>
    <li>Dar bant yoğunluğu: $100\ \text{W}/1\ \text{MHz} = 100\ \mu\text{W/Hz}$.</li>
    <li>Geniş bant yoğunluğu: $100\ \text{W}/100\ \text{MHz} = 1\ \mu\text{W/Hz}$.</li>
    <li>Oran $100$ → $20\ \text{dB}$ kayıp. Aynı güç, daha az yoğunluk.</li>
  </ol>
</div>

<h3>Sık yapılan hata</h3>
<p><strong>Güç (dBm) ile oran (dB) birimlerini karıştırmak.</strong> $+30\ \text{dBm}$ mutlak bir güç seviyesidir (1 W); $+30\ \text{dB}$ ise 1000 kat oran demektir. J/S gibi oranları hesaplarken tüm terimleri tutarlı birimlerde (W, mW veya dBm) yazın ve “dBm − dBm = dB” kuralını unutmayın.</p>

<h3>Öğrenme yolculuğu</h3>
<div class="key-grid">
  <div><strong>00–02 · Dil ve denklem</strong><span>ES/EA/EP, spektrum, ESM/ELINT, radar denklemi, RCS, J/S.</span></div>
  <div><strong>03–05 · Saldırı ve pasif önlem</strong><span>Gürültü, swept/darbe, aldatma, DRFM, chaff, flare, RAM.</span></div>
  <div><strong>06–08 · Koruma ve konum</strong><span>Atlama, darbe sıkıştırma, LPI, hüzme/null, polarizasyon, TDOA/FDOA.</span></div>
  <div><strong>09–12 · Sistem ve çerçeve</strong><span>Tanıma, Monte Carlo, platformlar, hukuk, etik, gelecek.</span></div>
</div>
`;
