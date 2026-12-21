export default String.raw`
<h3>Derin uzayda ölçek: ışık bile yavaş kalır</h3>
<p>Derin uzay haberleşmesinde karşılaşılan ilk ve en temel sınır, ışığın boşluktaki sonlu hızıdır. Dünya–Mars uzaklığı iki gezegenin konumuna göre yaklaşık 55 milyon ile 400 milyon kilometre arasında değişir. Bu, tek yönlü 3–22 dakika, gidiş-dönüş 6–44 dakika demektir. Bu gecikme yüzünden uzay araçları otonom çalışmak, Dünya ekipleri ise saatler/dakikalar öncesinin telemetrisine göre karar vermek zorundadır.</p>

<div class="fcard">
  <span class="flabel">IŞIK SÜRESİ VE YOL KAYBI</span>
  <div class="fmath">$$t_{\text{ışık}} = \frac{d}{c},\qquad \text{FSPL} = 20\log_{10}\!\left(\frac{4\pi d}{\lambda}\right)$$</div>
  <p>Mars en yakın konumdayken (55 milyon km) 8,4 GHz X bandı için FSPL ≈ 265 dB mertebesindedir. 70 m’lik DSN çanağı 8,4 GHz’de ≈ 68 dBi kazanç sağlar; bu yüzden derin uzay linkleri watt bile değil, birkaç watt’lık verici ve devasa antenlerle kurulur.</p>
</div>

<div class="fcard">
  <span class="flabel">OPTİK HÜZME IŞIMA (DIVERGENCE)</span>
  <div class="fmath">$$\theta_{\text{div}} \approx \frac{\lambda}{D},\qquad \text{optik kazanç} \propto \left(\frac{D}{\lambda}\right)^2$$</div>
  <p>1550 nm dalga boyunda 20 cm’lik bir teleskop için hüzme sapması ≈ 7,8 µrad’dır; aynı çapta 8,4 GHz radyo anteni ise ≈ 0,088 rad (25 000 kat geniş) hüzme üretir. Optik bantta enerji çok daha küçük bir alana yoğunlaşır; ancak hizalama ve bulut sorunu zorlaşır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Mars’a komut gecikmesi</h4>
  <ol>
    <li>Dünya–Mars uzaklığı <span class="inline-math">$d = 150\times10^6\ \text{km}$</span> olsun.</li>
    <li>Tek yönlü ışık süresi: <span class="inline-math">$t = 150\times10^6 / 299\,792{,}458 = 500{,}3\ \text{s} \approx 8{,}34\ \text{dk}$</span>.</li>
    <li>Gidiş-dönüş: ≈ 16,7 dk. “İleri git” komutu gönderilip aracın yanıtı gelene kadar geçen süre budur.</li>
    <li>En uzak konumda 400 milyon km: <span class="inline-math">$t = 1334\ \text{s} \approx 22{,}2\ \text{dk}$</span>; gidiş-dönüş ≈ 44,5 dk.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — DSOC optik bağlantı bütçesi büyüklük mertebesi</h4>
  <ol>
    <li>31 milyon km uzaklıkta 1550 nm lazerle 267 Mbit/s iletildi (NASA DSOC, Aralık 2023).</li>
    <li>Yol kaybı: <span class="inline-math">$\text{FSPL} = 20\log_{10}\!\left(\frac{4\pi\times3{,}1\times10^{10}}{1{,}55\times10^{-6}}\right) = 20\log_{10}(2{,}51\times10^{17}) \approx 348\ \text{dB}$</span>.</li>
    <li>Radyo X bandı 8,4 GHz aynı mesafede: <span class="inline-math">$20\log_{10}(4\pi\times3{,}1\times10^{10}/0{,}0357) \approx 321\ \text{dB}$</span> — sayısal olarak radyo yol kaybı daha düşük görünür; ancak aynı çapta anten kazancı optikte <span class="inline-math">$(D/\lambda)^2$</span> oranında çok daha büyüktür ve hüzme çok daha dar olduğu için alıcı teleskop kazancı ile birlikte net link bütçesi optik lehine döner.</li>
    <li>Bu yüzden optik bağlantılar yüksek veri hızını mümkün kılar; asıl zorluk atmosferde bulut geçişleri ve foton dedektörü gürültüsüdür.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Yerçekimi desteğiyle hız kazancı</h4>
  <ol>
    <li>Bir uzay aracı, Güneş etrafında <span class="inline-math">$v_\odot = 29{,}8\ \text{km/s}$</span> hızla dolanan bir gezegenin yanından geçiyor. Gezegene göre giriş hızı <span class="inline-math">$v_\infty$</span>, çıkış hızı büyüklükçe aynıdır; ancak yön değişir.</li>
    <li>Gezegen merkezli çerçevede hız vektörü <span class="inline-math">$\Delta\theta$</span> kadar dönerse, Güneş merkezli hız değişimi <span class="inline-math">$\Delta v \approx 2v_\infty\sin(\Delta\theta/2)$</span> olur (gezegen hızı yönünde geçişte).</li>
    <li>Örnek: <span class="inline-math">$v_\infty = 6\ \text{km/s}$</span>, <span class="inline-math">$\Delta\theta = 60^\circ$</span> → <span class="inline-math">$\Delta v = 2\times6\times\sin30^\circ = 6\ \text{km/s}$</span>.</li>
    <li>Gezegen bu enerjiyi kendi yörünge hareketinden verir (gezegen çok az yavaşlar). Voyager 2’nin Jüpiter, Satürn, Uranüs ve Neptün karşılaşmaları bu ilkeyle dış gezegenlere ulaştı.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> “Işık hızı sabit olduğu için derin uzayda gerçek zamanlı kontrol yapılabilir” sanmak. Gecikme, kontrol döngüsünü doğrudan bozar; Mars’taki bir aracı saniyede bir komutla sürmek mümkün değildir. Ayrıca optik haberleşmede radyo link bütçesi formüllerini olduğu gibi kopyalamak: optikte gürültü termal değil çoğunlukla foton (shot) gürültüsü ve arka plan ışığıdır; hüzme hizalama kaybı (pointing loss) dB cinsinden çok hızlı artar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> DSN istasyonları Dünya kendi ekseninde döndüğü için ağ şeklinde üç kıtaya dağılmıştır: Goldstone (ABD), Madrid (İspanya) ve Canberra (Avustralya). Bir görevden diğerine geçerken “handover” yapılır; sinyal kesilmeden anten değiştirilir. S-bandı, X-bandı ve Ka-bandı (32 GHz) kanalları farklı görevlerde eşzamanlı kullanılır; Ka bandı daha yüksek veri hızı sağlar ama yağmur ve atmosferik sönümlemeye daha duyarlıdır.
</div>

<h3>Takımyıldızlar ve geleceğin mimarisi</h3>
<p>Alçak yörünge mega-takımyıldızları (Starlink, OneWeb, Kuiper) yüzlerce–binlerce uyduyu lazer uydular arası bağlantılarla örerek yörüngede bir ağ omurgası kurmayı hedefler. 3GPP 5G NTN standartları uyduyu yer ağının doğal bir erişim katmanı haline getirir; doğrudan telefona uydu servisi, dar bant IoT ve afet iletişimi öne çıkan kullanım alanlarıdır. Bu büyüme yörünge enkazı, frekans koordinasyonu, astronomik gözlem ve siber güvenlik gibi yeni yönetişim sorunlarını da beraberinde getirir. Geleceğin mühendisi için uzay haberleşmesi artık yalnızca “çanak + uydu” değil; yörünge, spektrum, yazılım ve politika arasında denge kuran çok katmanlı bir sistemdir.</p>

<p><strong>Kaynaklar:</strong> NASA JPL “DSOC” basın ve teknik yayınları (2023–2024); NASA “Deep Space Network” el kitabı; CCSDS 211.0-B (Proximity-1) ve ilgili optik iletişim notları; 3GPP TR 38.821 (Solutions for NR to support NTN); IADC/ISO 24113 enkaz azaltma belgeleri.</p>
`;
