export default String.raw`
<h3>Pasif karşı tedbirlerin fiziği</h3>
<p>Pasif önlemler yayın yapmadan çalışır: chaff radar dalgasını yansıtır, flare kızılötesi kaynak oluşturur, decoy sahte yankı üretir, RAM ise enerjiyi söndürür. Bu bölümde chaff dipollerinin rezonansını, bulut RCS’inin zamanla değişimini ve RCS yönetiminin radar menziline etkisini hesaplıyoruz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Chaff, flare ve RAM açık literatürdeki fiziksel ilkelerle anlatılır. Gerçek bir platformun karşı tedbir yükü, zamanlaması veya konfigürasyonu bu dersin kapsamında değildir.
</div>

<h3>Dipol rezonansı ve tek şerit RCS’i</h3>
<p>Metal bir şerit, gelen dalganın yarısı dalga boyu uzunluğunda ($L \approx \lambda/2$) olduğunda rezonansa girer ve güçlü biçimde geri saçılır. Dalga boyu $\lambda = c/f$; $10\ \text{GHz}$’de $\lambda \approx 3\ \text{cm}$, yani şerit uzunluğu yaklaşık $1{,}5\ \text{cm}$ olur. Rastgele yönelen yarım dalga dipollerin uzay ortalaması alındığında tek dipolün ortalama monostatik RCS’i:</p>
<p>$$\bar\sigma_1 \approx 0{,}17\,\lambda^2 \quad (\text{doğrusal polarizasyon, rastgele yönelim})$$</p>
<p>Literatürde bu katsayı 0,15–0,17 aralığında verilir; maksimum rezonans değeri $0{,}86\lambda^2$’ye kadar çıkar. Dairesel polarizasyonda ortalama değer yaklaşık $0{,}11\lambda^2$’dir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Chaff bulutu toplam RCS’i</h4>
  <ol>
    <li>$f = 10\ \text{GHz}$ → $\lambda = 0{,}03\ \text{m}$ → $\lambda^2 = 9\times10^{-4}\ \text{m}^2$.</li>
    <li>Tek dipol: $\bar\sigma_1 = 0{,}17 \times 9\times10^{-4} \approx 1{,}53\times10^{-4}\ \text{m}^2 = 1{,}53\ \text{cm}^2$.</li>
    <li>$N = 2\times10^6$ şerit için toplam $\sigma = N\bar\sigma_1 \approx 305{,}6\ \text{m}^2$.</li>
    <li>dBsm: $10\log_{10}(305{,}6) \approx 24{,}9\ \text{dBsm}$; 5 m²’lik bir hedefin (7,0 dBsm) çok üzerinde.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Frekansla ölçekleme</h4>
  <ol>
    <li>Aynı $2\times10^6$ şerit varsayımıyla frekans $3\ \text{GHz}$’e ($\lambda \approx 9{,}99\ \text{cm}$) düşerse $\lambda^2$ 11,1 kat büyür.</li>
    <li>$\sigma(3\ \text{GHz}) = \sigma(10\ \text{GHz})\times(10/3)^2 = 305{,}6\times11{,}11 \approx 3396\ \text{m}^2$.</li>
    <li>dBsm farkı: $20\log_{10}(10/3) \approx 10{,}46\ \text{dB}$ → $24{,}9 + 10{,}5 = 35{,}4\ \text{dBsm}$.</li>
    <li>Ancak rezonans şerit uzunluğuna bağlıdır: 10 GHz için kesilmiş kısa şeritler 3 GHz’de rezonansa girmez. Pratik chaff paketleri farklı uzunluklarda şerit içerir.</li>
  </ol>
</div>

<h3>Bulut yaşam döngüsü ve çözünürlük hücresi</h3>
<p>Chaff paketi açıldığında şeritler birkaç saniye içinde yayılır (bloom). Bulut genişledikçe radarın çözünürlük hücresine giren şerit oranı değişir. Radar hüzme genişliği $\theta$, menzil çözünürlüğü $\Delta R$ ve menzil $R$ için yaklaşık çözünürlük hacmi:</p>
<p>$$V_{res} \approx \frac{\pi\theta^2}{4}\,R^2\,\Delta R$$</p>
<p>Bulut yarıçapı $r(t) \approx r_0 + v_e t$ ise hacim $V_{cloud} = \frac{4}{3}\pi r^3$ olur. Hücreye giren dipol sayısı $N_{cell} = N\min(1, V_{res}/V_{cloud})$ ve etkin RCS $\sigma_{cell} \approx 0{,}17\lambda^2 N_{cell}$ şeklinde modellenebilir (elbette gerçek dağılım daha karmaşıktır).</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Hücre doluluk oranı</h4>
  <ol>
    <li>Varsayım: $R = 20\ \text{km}$, $\theta = 1{,}5^\circ = 0{,}0262\ \text{rad}$, $\Delta R = 10\ \text{m}$.</li>
    <li>$V_{res} \approx (\pi\times0{,}0262^2/4)\times(20\,000)^2\times10 \approx 2{,}15\times10^6\ \text{m}^3$.</li>
    <li>$t = 8\ \text{s}$’de $r \approx 12 + 2{,}28\times8 \approx 30{,}2\ \text{m}$ → $V_{cloud} \approx 1{,}16\times10^5\ \text{m}^3$; $V_{res} > V_{cloud}$ → tüm bulut hücrede, $\sigma_{cell} \approx 305{,}6\ \text{m}^2$.</li>
    <li>$t = 60\ \text{s}$’de $r \approx 149\ \text{m}$ → $V_{cloud} \approx 1{,}38\times10^7\ \text{m}^3$; oran $2{,}15/13{,}8 \approx 0{,}156$ → $\sigma_{cell} \approx 47{,}7\ \text{m}^2$ (−8,1 dB).</li>
  </ol>
</div>

<h3>RCS yönetimi ve menzil</h3>
<p>Radar menzili RCS’in dördüncü köküyle ölçeklenir:</p>
<p>$$R_{max} \propto \sigma^{1/4} \quad\Rightarrow\quad \frac{R_{yeni}}{R_{eski}} = \left(\frac{\sigma_{yeni}}{\sigma_{eski}}\right)^{1/4}$$</p>
<p>Kesiti 16 kat küçültmek menzili yarıya indirir ($16^{1/4}=2$). 10 dB’lik bir RCS azalması (10 kat) menzili $10^{1/4}\approx1{,}78$’e bölerek %44 kısaltır. Bu yüzden düşük gözlenebilirlik ve karıştırma birlikte kullanıldığında radarın yakma menzili daha da içeri itilir.</p>

<h3>Flare, decoy ve RAM</h3>
<ul>
  <li><strong>Flare (IRCM):</strong> Kızılötesi arayıcıyı yanıltmak için yüksek sıcaklıkta yanan yem; radar spektrumuyla ilgisi yoktur, kızılötesi bantta çalışır.</li>
  <li><strong>Radar decoy:</strong> Gelen darbeyi yükseltip geri yansıtan veya yayınlayan sahte hedef; çekilen (towed) veya serbest bırakılan türleri vardır.</li>
  <li><strong>RAM:</strong> Gelen enerjiyi sönümleyip ısıya çeviren soğurucu kaplama; kalınlık, bant ve açıya duyarlıdır.</li>
  <li><strong>Şekillendirme ve pasif iptal:</strong> Dik yansımaları saptırma ve yüzey yakını yansımaları girişimle bastırma.</li>
</ul>

<h3>Sık yapılan hata</h3>
<p><strong>Chaff’ı yalnızca “radarı kör eden bir bulut” sanmak.</strong> Chaff geniş bantlı bir gürültü kaynağı değildir; rezonans frekansına ve polarizasyona duyarlıdır, rüzgârla sürüklenir ve Doppler süzgeçleri tarafından ayıklanabilir. Ayrıca bulutun RCS’i toplam dipol sayısından ibaret değildir; çözünürlük hücresine giren etkin dipol sayısı ve dağılma zamanı belirleyicidir.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Chaff bulutunun kaderi büyük ölçüde rüzgâr, nem ve bırakma yüksekliğine bağlıdır. Test ve tatbikatlarda chaff’ın çevresel etkileri ve hava trafiğine olası girişimi planlanmalı; sivil havacılık ve spektrum koordinasyonu göz ardı edilmemelidir.
</div>
`;
