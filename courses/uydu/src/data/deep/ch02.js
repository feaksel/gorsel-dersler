export default String.raw`
<h3>Roket denklemi neden logaritmiktir?</h3>
<p>Bir roket, kütlesini arkasına doğru yüksek hızla fırlatarak ivmelenir. Yakıt yandıkça toplam kütle azalır; bu yüzden roketin hız kazancı doğrusal değil logaritmiktir. Tsiolkovski’nin 1903’te türettiği denklem, ideal (yerçekimi ve hava direnci olmayan) ortamda hız değişimini verir.</p>

<div class="fcard">
  <span class="flabel">ROKET DENKLEMİ</span>
  <div class="fmath">$$\Delta v = v_e \ln\frac{m_0}{m_f} = I_{sp}\,g_0 \ln\frac{m_0}{m_f}$$</div>
  <p><span class="inline-math">$m_0$</span> fırlatma kütlesi, <span class="inline-math">$m_f$</span> yakıt bitince kalan kütledir. <span class="inline-math">$I_{sp}$</span> saniye cinsinden özgül itki, <span class="inline-math">$v_e = I_{sp}g_0$</span> egzoz hızıdır. Denklem, yerçekimi ve aerodinamik kayıpları içermez; gerçek fırlatmada bu kayıplar ayrıca düşülür.</p>
</div>

<div class="fcard">
  <span class="flabel">FIRLATMA KAYIP BÜTÇESİ (TİPİK)</span>
  <div class="fmath">$$\Delta v_{\text{ideal}} = \Delta v_{\text{yörünge}} + \Delta v_{\text{yerçekimi}} + \Delta v_{\text{sürükleme}} + \Delta v_{\text{yönlendirme}}$$</div>
  <p>LEO için yörünge hızı ≈ 7,8 km/s iken toplam ideal Δv ihtiyacı tipik olarak 9,2–9,8 km/s aralığındadır; yerçekimi kaybı 1,4–2,0 km/s gibi en büyük payı alır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Tek kademeli roketin sınırı</h4>
  <ol>
    <li>Motor <span class="inline-math">$I_{sp} = 350\ \text{s}$</span>, kütle oranı <span class="inline-math">$m_0/m_f = 10$</span>.</li>
    <li>Egzoz hızı: <span class="inline-math">$v_e = 350\times9{,}80665 = 3432\ \text{m/s}$</span>.</li>
    <li>Hız kazancı: <span class="inline-math">$\Delta v = 3432\times\ln 10 = 3432\times2{,}3026 \approx 7903\ \text{m/s} \approx 7{,}90\ \text{km/s}$</span>.</li>
    <li>Fırlatma kayıpları (~1,7 km/s) düşülünce yörüngeye kalan ≈ 6,2 km/s olur; 7,8 km/s’lik LEO hızına ulaşamaz. Kütle oranını 20’ye çıkarmak <span class="inline-math">$\Delta v = 3432\ln20 = 10{,}28\ \text{km/s}$</span> verir, ama tank+yapı kütlesini toplam kütlenin %5’ine indirmek yapısal olarak neredeyse imkânsızdır. Çözüm: kademeli roket.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — İki kademeli roketle LEO</h4>
  <ol>
    <li>1. kademe: <span class="inline-math">$I_{sp1} = 300\ \text{s}$</span>, kütle oranı 4,0 → <span class="inline-math">$v_{e1} = 2942\ \text{m/s}$</span>, <span class="inline-math">$\Delta v_1 = 2942\ln4 = 4078\ \text{m/s}$</span>.</li>
    <li>2. kademe (üst kademe): <span class="inline-math">$I_{sp2} = 450\ \text{s}$</span>, kütle oranı 3,5 → <span class="inline-math">$v_{e2} = 4413\ \text{m/s}$</span>, <span class="inline-math">$\Delta v_2 = 4413\ln3{,}5 = 5529\ \text{m/s}$</span>.</li>
    <li>Toplam ideal kazanç: <span class="inline-math">$4078 + 5529 = 9607\ \text{m/s} \approx 9{,}61\ \text{km/s}$</span>.</li>
    <li>Yerçekimi + sürükleme + yönlendirme kayıpları için ~1,7 km/s ayırınca yörüngeye net ≈ 7,9 km/s kalır; bu 400–500 km LEO için yeterlidir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Dünya’nın dönüşü ve eğim cezası</h4>
  <ol>
    <li>Bir enlemde doğuya dönüş hızı: <span class="inline-math">$v_{\text{dönüş}} = \Omega_\oplus R_\oplus \cos\varphi \approx 465{,}1\cos\varphi\ \text{m/s}$</span>.</li>
    <li>Kourou (5,2°K): <span class="inline-math">$465{,}1\cos5{,}2^\circ \approx 463\ \text{m/s}$</span>; Cape Canaveral (28,5°K): ≈ 409 m/s; Baikonur (45,9°K): ≈ 324 m/s.</li>
    <li>Ekvatordan doğuya fırlatma, 300 km yörünge hızına (~7,73 km/s) göre yaklaşık %6 bedava hız kazandırır.</li>
    <li>Yörünge düzlemini 5° döndürmek için gereken hız: <span class="inline-math">$\Delta v \approx 2v\sin(\Delta i/2) = 2\times7{,}7\times\sin2{,}5^\circ \approx 0{,}67\ \text{km/s}$</span>. Bu yüzden fırlatma zamanı ve azimutu hedef düzlemle en baştan çakıştırılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Özgül itki <span class="inline-math">$I_{sp}$</span>’yi hız birimi sanmak. Saniye cinsinden <span class="inline-math">$I_{sp}$</span> ancak <span class="inline-math">$g_0$</span> ile çarpılınca egzoz hızına dönüşür. Ayrıca “kütle oranı” ile “yakıt kütle kesri” karıştırılmamalıdır: <span class="inline-math">$m_0/m_f = 10$</span>, toplam kütlenin %90’ının yakıt olduğu anlamına gelir; <span class="inline-math">$\ln(1/0{,}1) = 2{,}30$</span> ile <span class="inline-math">$\ln(10)$</span> aynıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Fırlatma günü ekiplerin en çok izlediği iki an max-Q ve kademe ayrılmasıdır. Max-Q’da roket çoğu zaman motor gücünü geçici olarak kısar (throttle bucket); böylece yapısal yük ve uydu üzerindeki akustik titreşim sınırlanır. CubeSat gibi ikincil yükler ise fırlatıcının ana yükünden farklı titreşim ortamına maruz kalabilir; bu yüzden fırlatma aracı üreticisinin yayımladığı “launch environment” eğrilerine göre test edilirler.
</div>

<h3>İlk bipe giden zincir</h3>
<p>Ayrılma sonrası ilk dakikalar uydunun en kırılgan anıdır: güneş panelleri katlıdır, batarya sınırlıdır ve yönelim kontrolü henüz devrede değildir. Uydu genellikle “detumble” modunda manyetotorquerlerle dönmesini yavaşlatır, panellerini açar ve güneşe yönelir. Yer istasyonu ise önceden hesaplanan yörünge kestirimine göre ilk geçişte taşıyıcı frekansını tarar; Doppler kayması ve düşük SNR yüzünden ilk temas bazen planlanan geçişten bir sonraki geçişe kayabilir.</p>

<p><strong>Kaynaklar:</strong> Tsiolkovski, <em>Issledovanie mirovykh prostranstv reaktivnymi priborami</em> (1903); NASA “Rocket Equation” ve “Launch Vehicle” ders notları; SpaceX / Arianespace kullanıcı el kitapları (fırlatma ortamı ve arayüzler); Cal Poly CDS.</p>
`;
