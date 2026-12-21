export default String.raw`
<h3>EMC’nin iki yüzü: yaymamak ve etkilenmemek</h3>
<p>Elektromanyetik uyumluluk (EMC), bir elektronik cihazın iki yükümlülüğünü tanımlar: bulunduğu ortamda başka kaynakların yaydığı elektromanyetik enerjiye yeterince dayanmak (<em>bağışıklık</em>) ve ortama izinsiz elektromanyetik enerji yaymamak (<em>emisyon</em>). PCB tasarımının EMC ile ilgili ilk ve en güçlü kuralı, akım çevrimlerinin alanını küçük tutmaktır. Çünkü yayılan alanın uzak bölgedeki yeşil büyüklüğü, akım çevriminin manyetik dipol momentiyle, yani <span class="inline-math">$A\cdot I$</span> ile ve frekansın karesiyle artar:</p>

<div class="fcard">
  <span class="flabel">KÜÇÜK ÇEVRİMİN IŞIMASI (SEZGİSEL)</span>
  <div class="fmath">$$E_{\text{uzak}} \propto \frac{f^2\,A\,I}{r}\qquad \Longrightarrow\qquad \frac{E_2}{E_1} = \left(\frac{f_2}{f_1}\right)^2\left(\frac{A_2}{A_1}\right)\left(\frac{I_2}{I_1}\right)$$</div>
  <p>Bu bağıntı, frekans iki katına çıkınca aynı çevrimden yayılan alanın dört katına çıktığını gösterir. Çevrim alanı A’yı yarıya indirmek (dönüş akımını izin altına toplamak) aynı kazanımı sağlar. Bu yüzden kesintisiz referans düzlemi, yarık üzerinden geçmeyen hızlı izler ve via yanında dönüş viası EMC’nin ilk savunma hattıdır.</p>
</div>

<p>İkinci temel kavram <strong>kenar yayılımı</strong>dır: güç ve toprak düzlemleri kart kenarına kadar uzanırsa aralarındaki elektrik alan kenardan dışarı taşar ve düzlemin kenarı bir yarık anten gibi ışır. Bu nedenle düzlemler kart kenarından genellikle 0,5–1 mm içeri çekilir (pullback) ve kenar boyunca toprak dikiş via’ları yerleştirilir. Dikiş via’ları düzlemleri eşpotansiyelde tutar, kavite rezonanslarını bastırır ve ekran kenarlarının toprağa temasını iyileştirir.</p>

<div class="fcard">
  <span class="flabel">DİKİŞ VİASI ARALIĞI — λ/20 KURALI</span>
  <div class="fmath">$$\lambda = \frac{c}{f},\qquad d_{\text{via}} \le \frac{\lambda}{20}$$</div>
  <p>Yüksek frekanslı akımın düzlemler arasında kaçak yapmaması için dikiş via’ları dalga boyunun yirmide biri aralıktan sık yerleştirilir. Boşlukta <span class="inline-math">$\lambda = c/f$</span> kullanılır; dielektrik içinde etkin dalga boyu daha kısadır, dolayısıyla bu kuralı dielektrikte daha da sıkı uygulamak güvenlidir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Dikiş via aralığı ve çevrim alanı kazancı</h4>
  <ol>
    <li>100 MHz için <span class="inline-math">$\lambda = 2{,}998\times10^8/10^8 = 3{,}00\;\text{m}$</span>; <span class="inline-math">$\lambda/20 = 15\;\text{cm}$</span>.</li>
    <li>500 MHz için <span class="inline-math">$\lambda = 60\;\text{cm}$</span>; <span class="inline-math">$\lambda/20 = 3\;\text{cm}$</span>.</li>
    <li>1 GHz için <span class="inline-math">$\lambda = 30\;\text{cm}$</span>; <span class="inline-math">$\lambda/20 = 1{,}5\;\text{cm}$</span>. 2,4 GHz için <span class="inline-math">$\lambda = 12{,}5\;\text{cm}$</span>; <span class="inline-math">$\lambda/20 = 6{,}2\;\text{mm}$</span>.</li>
    <li>Bir izin dönüş yolu izin 10 mm yanından dolaşırken çevrim alanı 20 mm² ise, kesintisiz düzlemle dönüş izin 0,2 mm altına indiğinde etkin çevrim alanı yaklaşık 0,4 mm²’ye düşer: 50 kat küçülme, aynı akım ve frekansta yayılan alanda 50 kat (≈ 34 dB) azalma demektir.</li>
  </ol>
</div>

<h3>Filtreler: gürültüyü kaynağında söndürmek</h3>
<p>Gürültüyü düzeltmenin en ucuz yolu onu üretmemektir (yavaş kenarlar, küçük çevrimler, doğru sonlandırma). Buna rağmen konnektörden giren veya çıkan yüksek frekanslı gürültüyü bastırmak için giriş filtreleri kullanılır. En yaygın yapı <strong>pi filtre</strong>dir: giriş ve çıkışta birer paralel kondansatör, ortada seri bir ferrit boncuk veya endüktans. Ferrit boncuk DC akımı neredeyse kayıpsız geçirirken yüksek frekansta kayıplı bir empedans (örneğin 100 MHz’de 600 Ω) sunar; kondansatör ise yüksek frekans bileşenini toprağa yönlendirir.</p>

<div class="fcard">
  <span class="flabel">FERRİT + KONDANSATÖR ZAYIFLAMA</span>
  <div class="fmath">$$f_c = \frac{1}{2\pi\sqrt{L\,C}},\qquad A_{\text{dB}}(f) \approx 20\log_{10}\!\left(1+\frac{Z_{\text{ferrit}}(f)}{|Z_C(f)|}\right)$$</div>
  <p>Burada <span class="inline-math">$|Z_C(f)| = \sqrt{\text{ESR}^2 + (2\pi f\,\text{ESL} - 1/(2\pi f C))^2}$</span>’dir. İdeal durumda 100 MHz’de 600 Ω ferrit ve 100 nF kondansatör (<span class="inline-math">$|Z_C| \approx 0{,}016\;\Omega$</span> tekil ideal kapasite) çok büyük zayıflama verir; pratikte kondansatörün ESL’si ve toprak bağlantı endüktansı zayıflamayı sınırlar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Pi filtrenin kesimi ve pratik sınırı</h4>
  <ol>
    <li>1 µH endüktans ve 100 nF kapasitans için kesim frekansı: <span class="inline-math">$f_c = 1/(2\pi\sqrt{10^{-6}\times10^{-7}}) \approx 503\;\text{kHz}$</span>.</li>
    <li>Kesim frekansının 10 katındaki (5 MHz) ikinci mertebeden bir LC filtrede zayıflama ideal olarak 40 dB mertebesindedir; gerçekte bobinin kendi direnci, kapasitansın ESR’si ve yerleşim endüktansı bu değeri düşürür.</li>
    <li>Ferrit boncuklu pi filtrede 100 MHz’de ferrit empedansı 600 Ω, 100 nF kondansatörün eşdeğer seri endüktansı 0,5 nH ise <span class="inline-math">$|Z_C| \approx 2\pi\times10^8\times0{,}5\times10^{-9} = 0{,}314\;\Omega$</span>. Oran <span class="inline-math">$600/0{,}314 \approx 1910$</span> (≈ 66 dB) olur; toprak viası ve pedlerle toplam endüktans 2 nH’ye çıkarsa <span class="inline-math">$|Z_C| = 1{,}26\;\Omega$</span>, oran 476 (≈ 54 dB) olur.</li>
    <li>Diferansiyel veri hatlarında (USB, Ethernet) ise ortak mod gürültüsünü hedefleyen <strong>ortak mod şok bobini</strong> kullanılır: istenen diferansiyel akım zıt yönlü olduğu için çekirdekte manyetik akı oluşturmez, ortak mod gürültü ise aynı yönde akıp yüksek empedansla karşılaşır.</li>
  </ol>
</div>

<h3>Ekranlama: açıklıkların fiziği</h3>
<p>Metal bir ekran kutusu, yüksek frekanslı alanları iletken yüzeyindeki akımlarla yansıtıp hapseder. Ancak her kutu havalandırma delikleri, kablo geçişleri ve kapak yarıkları içerir; ekranın etkinliği büyük ölçüde bu açıklıkların dalga boyuna göre boyutuna bağlıdır. En tehlikeli açıklık türü <strong>uzun ve dar yarık</strong>tır: yarık, uzunluğu yarım dalga boyuna yaklaştığında bir yarık anten gibi davranır ve içerideki alanı dışarıya (veya tersini) verimli biçimde kuplajlar. Bu nedenle havalandırma delikleri küçük ve çok sayıda yuvarlak delik olarak açılır, kapak temas noktaları sıklaştırılır ve yarıklar akım yoluna dik yerleştirilir.</p>

<div class="fcard">
  <span class="flabel">EKİL EKRAN ETKİNLİĞİ</span>
  <div class="fmath">$$\text{SE}_{\text{dB}} = 20\log_{10}\!\left(\frac{E_{\text{gelen}}}{E_{\text{geçen}}}\right)$$</div>
  <p>Ekran etkinliği desibel cinsinden gelen alanın geçen alana oranıdır. 40 dB etkinlik alan şiddetini 100 kat, 60 dB ise 1000 kat azaltır. Açıklık boyutu dalga boyunun 1/20’sinin çok altında tutulduğunda sızıntı ihmal edilebilir; açıklık büyüdükçe etkinlik hızla düşer.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Yarık anten ve ekran açıklığı</h4>
  <ol>
    <li>1 GHz’de boşlukta dalga boyu 30 cm’dir; <span class="inline-math">$\lambda/2 = 15\;\text{cm}$</span>. 15 cm uzunluğunda bir yarık (örneğin birleşim yeri açık kalmış uzun bir kapak aralığı) yarım dalga yarık antene yaklaşır ve güçlü ışıma yapar.</li>
    <li>Aynı ekranda 2 mm çapında 40 adet yuvarlak havalandırma deliği açılırsa en büyük boyut <span class="inline-math">$\lambda/150$</span> mertebesindedir; her bir deliğin sızıntısı çok küçük kalır ve toplam etkinlik onlarca dB yüksek seviyede kalır.</li>
    <li>Bir yarık ile eşdeğer alanı 2 mm’lik deliklerle karşılaştırmak için en uzun boyut esas alınır: 20 mm uzunluğunda 1 mm genişliğinde bir yarık, 1 GHz’de hâlâ <span class="inline-math">$\lambda/15$</span> boyutundadır ve deliklerden çok daha fazla sızdırır.</li>
    <li>Ekran kutusu kart toprağına kenar boyunca sık temas etmelidir; temastaki boşluklar veya boyasız olmayan temas yüzeyleri ekranı kendiliğinden yarıklı hâle getirir. Kart üzerinde ise hassas düğüm çevresine düşük empedansla toprağa bağlanan bir koruma halkası (guard ring) yüzey kaçağını ve yakın alan kuplajını azaltır.</li>
  </ol>
</div>

<h3>ESD ve koruma: nanosaatlerde gelen darbe</h3>
<p>İnsan vücudunda biriken statik yük, bir konnektöre dokunulduğunda kısa sürede boşalır. IEC 61000-4-2 standardı bu olayı modellemek için <span class="inline-math">$150\;\text{pF}$</span> kondansatör ve <span class="inline-math">$330\;\Omega$</span> dirençten oluşan bir deşarj ağı tanımlar. Tipik temas deşarjı seviyeleri ±4 kV ve ±8 kV’tur (hava deşarjı ±8 kV, ±15 kV’a kadar çıkabilir). 8 kV temas darbesinin tepe akımı yaklaşık 30 A, yükselme süresi 0,7–1 ns mertebesindedir. Bu kadar hızlı bir akımı yonganın içine ulaşmadan toprağa boşaltmak gerekir.</p>

<div class="fcard">
  <span class="flabel">ESD ENERJİSİ VE KISILTIRMA GERİLİMİ</span>
  <div class="fmath">$$E = \frac{1}{2}CV^2,\qquad V_{\text{kıstırma}} \approx V_{\text{TVS}} + L_{\text{bağlantı}}\frac{\mathrm{d}i}{\mathrm{d}t}$$</div>
  <p>8 kV ve 150 pF için depolanan enerji <span class="inline-math">$E = 0{,}5\times150\times10^{-12}\times(8000)^2 = 4{,}8\;\text{mJ}$</span>’dir. Küçük görünse de bu enerji nanosaatlerde boşaldığı için tepe gücü onlarca kilowatt mertebesindedir. TVS diyodunun kıstırma gerilimine, toprağa giden bağlantı endüktansının akım değişim hızıyla çarpımı eklenir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4: TVS konnektöre yakın mı, uzak mı?</h4>
  <ol>
    <li>30 A tepe akımı 1 ns içinde akan bir ESD darbesinde <span class="inline-math">$\mathrm{d}i/\mathrm{d}t \approx 30\;\text{A/ns}$</span> alalım.</li>
    <li>TVS konnektörün hemen yanında ve toprak viası kısa olsun: toplam bağlantı endüktansı <span class="inline-math">$L \approx 1\;\text{nH}$</span>. Ek gerilim <span class="inline-math">$L\,\mathrm{d}i/\mathrm{d}t = 1\;\text{nH}\times30\;\text{A/ns} = 30\;\text{V}$</span>. TVS kıstırması 12 V ise hatta görülen tepe ≈ 42 V.</li>
    <li>TVS konnektörden 20 mm uzakta ve toprak dönüşü uzun bir izle yapılıyorsa <span class="inline-math">$L \approx 10\;\text{nH}$</span> çıkabilir: ek gerilim 300 V; hat üzerindeki tepe ≈ 312 V olur ve yonganın giriş koruma diyotları hasar görebilir.</li>
    <li>Bu yüzden koruma sırası: konnektör → TVS (kısa, geniş toprak viası) → seri direnç/ferrit → yonga içi koruma diyotları. Konnektör kalkanı ve metal gövde de doğrudan düşük endüktanslı toprağa bağlanır; ESD akımının geçeceği yollar dar ve uzun tutulmaz.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: “Ferrit boncuk her şeyi çözer” ya da “filtre kondansatörünü uzak koymak.”</strong> Filtre topolojisi doğru olsa bile yerleşim yanlışsa işe yaramaz: kondansatörün toprağa bağlantısı uzun ve ince olursa endüktansı filtreyi devre dışı bırakır, giriş ve çıkış bakırları birbirine yakın geçerse gürültü filtreyi atlayarak kuplaj yapar. Giriş filtresi konnektörün hemen arkasında, korunan bölgeyle arasında temiz bir ayrım çizgisi olacak şekilde yerleştirilir; ferrit boncuğun doyma akımı ve DC direnci yük akımına göre seçilir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> EMC laboratuvarı testlerinde başarısız olan bir kartta ilk şüpheli her zaman en büyük akım çevrimi ve en uzun açıklıktır. Kartı test odasına götürmeden önce spektrum analizörü + yakın alan probu (H-probe) ile baskın gürültü kaynağının kaynağını bulun: frekans tepe noktası bir saat osilatörünün harmoniklerine mi, bir anahtarlamalı regülatörün anahtarlama frekansına mı ait? Kaynağı bulduktan sonra yapılan küçük bir yerleşim değişikliği (dönüş viası eklemek, yarığı kapatmak, filtre kondansatörünü yaklaştırmak) çoğu zaman ekran kutusu eklemekten daha etkili ve ucuzdur.
</div>
`;
