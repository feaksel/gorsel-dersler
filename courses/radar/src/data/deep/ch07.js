export default String.raw`
<h3>Ufuk ve yayılma: geminin ilk düşmanı</h3>
<p>Dünya'nın yarıçapı <span class="inline-math">$R_E\approx6371\ \text{km}$</span>’dir. Atmosferde sıcaklık ve nem yükseklikle değiştikçe kırılma indisi azalır; standart atmosferde bu etki ışını hafifçe aşağı büker ve etkin Dünya yarıçapı <span class="inline-math">$R_E'\approx\frac{4}{3}R_E\approx8493\ \text{km}$</span> olur. Yükseklikleri <span class="inline-math">$h_r$</span> ve <span class="inline-math">$h_t$</span> (metre) olan radar ve hedef arasındaki görüş mesafesi:</p>
<div class="fcard">
  <span class="flabel">RADAR UFKU</span>
  <div class="fmath">$$d_{\text{km}}\approx\sqrt{2R_E'}\left(\sqrt{h_r}+\sqrt{h_t}\right)\approx4{,}12\left(\sqrt{h_r}+\sqrt{h_t}\right)\ \text{km}$$</div>
  <p>Kırılma olmasaydı katsayı <span class="inline-math">$\sqrt{2R_E}\approx3{,}57$</span> olurdu. Örnek: 30 m direk + 10 m seyir füzesi → <span class="inline-math">$4{,}12(\sqrt{30}+\sqrt{10})\approx35{,}6\ \text{km}$</span>. Aynı direk 10 km yüksekliğindeki uçağı <span class="inline-math">$4{,}12(\sqrt{30}+\sqrt{10\,000})\approx435\ \text{km}$</span>’den görebilir. Bu yüzden 400 km enstrümantasyon menzili olan bir radar bile alçak seyir füzelerine karşı 30–40 km ile sınırlıdır.</p>
</div>
<p><strong>Atmosferik kanallar (ducting):</strong> Sıcaklık terselmesi (inversion) veya nem gradyanı, radar ışınını deniz yüzeyine yakın bir kanal içinde hapsedebilir; bu "atmosferik dalga kılavuzu" etkisi menzili normalin çok üzerine çıkarabilir. Tersine, karışık hava koşullarında kırılma azalıp menzil kısalabilir. Bu yüzden deniz radarları hava durumu verisiyle çalışır ve yayılma modelleri (parabolik denklem, AREPS vb.) görev planlamasında kullanılır.</p>

<h3>Gemi radar süiti: görev paylaşımı</h3>
<table style="width:100%;border-collapse:collapse;font-size:13px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Görev</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Tipik bant / mimari</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Ne görür?</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Neden bu bant?</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">Uzun menzilli hacim / erken ihbar</td><td style="padding:6px 8px">L veya S-bandı, dönen büyük AESA</td><td style="padding:6px 8px">Uçak, helikopter, balistik, yüksek hedef</td><td style="padding:6px 8px">Geniş açıklıkla uzun menzil, yağmura dayanıklılık</td></tr>
    <tr><td style="padding:6px 8px">Çok fonksiyonlu arama-takip</td><td style="padding:6px 8px">S veya X-bandı, 4 sabit yüzeyli AESA</td><td style="padding:6px 8px">Çoklu hedef, sea-skimmer, füze</td><td style="padding:6px 8px">Sık güncelleme, yüksek çözünürlük, zaman paylaşımı</td></tr>
    <tr><td style="padding:6px 8px">Yüzey / ufuk araması</td><td style="padding:6px 8px">X-bandı, dönen AESA/AESA + LPI</td><td style="padding:6px 8px">Küçük tekne, denizaltı periskopu, seyir füzesi</td><td style="padding:6px 8px">Dar hüzme, yüksek çözünürlük, düşük tepe güçle LPI</td></tr>
    <tr><td style="padding:6px 8px">Atış kontrol</td><td style="padding:6px 8px">X/Ku/Ka-bandı, monopulse + EO</td><td style="padding:6px 8px">Seçili hedefin hassas açı/menzil/hızı</td><td style="padding:6px 8px">Miliradyan doğruluk, yüksek güncelleme</td></tr>
    <tr><td style="padding:6px 8px">Aydınlatma</td><td style="padding:6px 8px">X-bandı CW</td><td style="padding:6px 8px">Yarı aktif füze için hedef ışıması</td><td style="padding:6px 8px">Sürekli dalga yüksek ortalama güç ve Doppler referansı</td></tr>
    <tr><td style="padding:6px 8px">IFF</td><td style="padding:6px 8px">1/2/3/C/S/5 mod, L-bandı sorgulama</td><td style="padding:6px 8px">Dost-düşman kimliği</td><td style="padding:6px 8px">STANAG 4193 uyumu; askerî kimlik standardı</td></tr>
  </tbody>
</table>

<h3>Çok yollu girişim ve deniz yüzeyi</h3>
<p>Deniz radarı, hedefe giden direkt ışınla birlikte denizden yansıyan ikinci bir ışın da alır. İki ışının yol farkı <span class="inline-math">$\Delta R\approx2h_r\sin\theta$</span> olduğundan, hedef yüksekliği ve geliş açısına bağlı olarak yapıcı ve yıkıcı girişim lobları oluşur. Düşük irtifada bu loblar yüzünden hedef bazı açılarda görünmez hale gelir; frekans çeşitlemesi veya çoklu frekans bu "lobing" kaybına karşı kullanılır. Ayrıca deniz yüzeyi pürüzlülüğü saçılmayı dağıtır; bu, lobların keskinliğini azaltır ama clutter seviyesini yükseltir.</p>
<p><strong>Deniz clutter'ı</strong> için ampirik modeller (GIT, NRL, Morchin, HYBRID) kullanılır. Genel eğilimler: clutter şiddeti deniz durumu (dalga yüksekliği), rüzgâr hızı ve yönüyle artar; yatay ve düşey polarizasyon farkı geliş açısına göre değişir; düşük geliş açısında yatay polarizasyon genellikle daha yüksek clutter verir; X-bandı deniz clutter'ı S-bandından daha güçlüdür. Kısa darbeler ve dar hüzme hücre alanını küçülterek hedef-clutter oranını iyileştirir; MTD ve CFAR bu iyileştirmeyi karara dönüştürür.</p>

<h3>Dönen yüzey mi, dört sabit yüzey mi?</h3>
<table style="width:100%;border-collapse:collapse;font-size:13px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Kriter</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Dönen AESA (1 yüz)</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Sabit AESA (3–4 yüz)</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">Kapsama</td><td style="padding:6px 8px">360° mekanik + elektronik sektör</td><td style="padding:6px 8px">360° kesintisiz, her yüz ~90°</td></tr>
    <tr><td style="padding:6px 8px">Hedef güncelleme</td><td style="padding:6px 8px">Tur süresiyle sınırlı (örn. 2 sn)</td><td style="padding:6px 8px">Çok daha sık; öncelikli hedeflere hüzme ayırma</td></tr>
    <tr><td style="padding:6px 8px">Modül sayısı / maliyet</td><td style="padding:6px 8px">1× (en verimli)</td><td style="padding:6px 8px">3–4× (daha pahalı, ağır, güç yoğun)</td></tr>
    <tr><td style="padding:6px 8px">Aynı anda görev</td><td style="padding:6px 8px">Sınırlı (zaman paylaşımı)</td><td style="padding:6px 8px">Arama + çoklu takip + güdüm aynı anda</td></tr>
    <tr><td style="padding:6px 8px">Gemi üst yapısı</td><td style="padding:6px 8px">Daha az hacim ve RCS</td><td style="padding:6px 8px">Dört büyük yüzey, aerodinamik/RCS etkisi</td></tr>
    <tr><td style="padding:6px 8px">Örnekler</td><td style="padding:6px 8px">CENK 300/400-N, NS200, SMART-S Mk2, EMPAR, Sampson</td><td style="padding:6px 8px">SPY-1/6, APAR, Sea Fire, MF-STAR, ÇAFRAD, ÇAFRAD METE</td></tr>
  </tbody>
</table>

<h3>Dünya deniz radarlarına kısa bir bakış</h3>
<p>Aşağıdaki tablo üretici ve açık kaynak verilerinden derlenmiştir; değerler sürüme ve kaynağa göre değişebilir, kesin performans için resmî teknik şartnameler gerekir.</p>
<table style="width:100%;border-collapse:collapse;font-size:12.5px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Radar</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Bant</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Mimari</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Not</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">AN/SPY-1D(V)</td><td style="padding:6px 8px">S</td><td style="padding:6px 8px">4 sabit yüz, PESA</td><td style="padding:6px 8px">Aegis’in klâsik radarı; Flight IIA DDG’lerde hâlâ görevde</td></tr>
    <tr><td style="padding:6px 8px">AN/SPY-6(V)1</td><td style="padding:6px 8px">S</td><td style="padding:6px 8px">4 sabit yüz, AESA (37 RMA/yüz)</td><td style="padding:6px 8px">DDG Flight III; ABD Deniz Kuvvetleri “SPY+16 dB” hassasiyet beyan ediyor</td></tr>
    <tr><td style="padding:6px 8px">Sampson</td><td style="padding:6px 8px">S</td><td style="padding:6px 8px">2 yüz, dönen AESA</td><td style="padding:6px 8px">İngiltere Type 45 / Sea Viper; yüzlerce hedef, ~400 km tespit iddiası</td></tr>
    <tr><td style="padding:6px 8px">EMPAR</td><td style="padding:6px 8px">C</td><td style="padding:6px 8px">1 yüz, dönen PESA</td><td style="padding:6px 8px">Horizon sınıfı / PAAMS; ASTER güdümü</td></tr>
    <tr><td style="padding:6px 8px">Sea Fire</td><td style="padding:6px 8px">S</td><td style="padding:6px 8px">4 sabit yüz, tam dijital AESA</td><td style="padding:6px 8px">Thales; 300+ km hava kapsaması, 800+ iz, 90°’ye kadar irtifa</td></tr>
    <tr><td style="padding:6px 8px">APAR</td><td style="padding:6px 8px">X</td><td style="padding:6px 8px">4 sabit yüz, AESA</td><td style="padding:6px 8px">Hollanda/Almanya fırkateynleri; yarı aktif güdüm dahil</td></tr>
    <tr><td style="padding:6px 8px">MF-STAR (ELM-2248)</td><td style="padding:6px 8px">S</td><td style="padding:6px 8px">4 sabit yüz, dijital AESA</td><td style="padding:6px 8px">IAI/ELTA; korvet sürümü 250+ km, fırkateyn sürümü 450+ km (üretici)</td></tr>
    <tr><td style="padding:6px 8px">NS200</td><td style="padding:6px 8px">S</td><td style="padding:6px 8px">AESA, çift eksen çoklu hüzme (dönen)</td><td style="padding:6px 8px">Thales; 400 km’ye kadar (üretici)</td></tr>
    <tr><td style="padding:6px 8px">Kronos</td><td style="padding:6px 8px">C / X</td><td style="padding:6px 8px">AESA, dönen veya 4 sabit yüz</td><td style="padding:6px 8px">Leonardo; C-bandı arama, X-bandı StarFire</td></tr>
    <tr><td style="padding:6px 8px">SMART-S Mk2</td><td style="padding:6px 8px">S</td><td style="padding:6px 8px">Dönen çok hüzmeli 3D</td><td style="padding:6px 8px">Thales tasarımı, ASELSAN tarafından da üretilir; birçok donanmada</td></tr>
    <tr><td style="padding:6px 8px">CENK 400-N</td><td style="padding:6px 8px">S</td><td style="padding:6px 8px">Dönen 2 eksen AESA (GaN)</td><td style="padding:6px 8px">ASELSAN; TCG İstanbul’un ana arama radarı; 400 km enstrümantasyon, &gt;160 km avcı tespiti (üretici)</td></tr>
    <tr><td style="padding:6px 8px">ÇAFRAD</td><td style="padding:6px 8px">S + X</td><td style="padding:6px 8px">Sabit/dağıtık GaN AESA süiti</td><td style="padding:6px 8px">ASELSAN; UMR + ÇFR + AYR + IFF; TF-2000 için geliştiriliyor</td></tr>
  </tbody>
</table>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> "Büyük radar her yükseklikte aynı menzili verir" yanlış: alçak hedefte ufuk ve clutter, radarın gücünden önce gelir. "Dört yüzeyli AESA her zaman dönen radardan iyidir" yanıltıcıdır: maliyet, güç, ağırlık ve gemi üst yapısı dengeyi değiştirir. "Deniz clutter’ı sıfırlanabilir" de yanlış: ancak bastırılır, filtrelenir ve CFAR ile yönetilir; ciddi kayıplar (hedefin bastırılması) dahil bedelleri vardır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Deniz kabul testlerinde (SAT) radar performansı yalnızca güzel havada değil, farklı deniz durumları, elektronik karıştırma, çoklu hedef ve gemi manevrası altında ölçülür. Gemi hareketi hüzme stabilizasyonu, seyir füzesi taklidi alçak hedefler, kuş/tekne ayırt etme ve dost-düşman tanıma testleri tipik kabul kalemleridir.
</div>
`;
