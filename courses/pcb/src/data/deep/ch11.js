export default String.raw`
<h3>Bring-up: kartı güvenle uyandırmak</h3>
<p>Fabrikadan yeni gelen bir kart, üzerinde yazılı olan devreyi henüz <em>kanıtlamamıştır</em>. <strong>Bring-up</strong>, kartı ilk kez enerjilendirip güç raylarını, saatleri ve arayüzleri adım adım doğrulayarak çalışır hâle getirme sürecidir. Bu sürecin altın kuralı şudur: <em>önce ölç, sonra enerji ver; enerjiyi daima sınırlı akımla ve kademeli ver.</em> Yanlış sırayla yapılan bir ilk enerji, tek bir lehim köprüsünü yongayı ve kartı yakabilecek bir olaya dönüştürebilir.</p>

<ol>
  <li><strong>Gözle muayene:</strong> Lehim köprüsü, eksik veya kaymış bileşen, ters polarite (diyot, elektrolit, konnektör), yabancı cisim ve kırık/çatlak bileşen aranır. Büyüteç veya mikroskop altında konnektör ve ince kılıfların (QFN, BGA) lehimleri kontrol edilir.</li>
  <li><strong>Enerjisiz direnç ölçümü:</strong> Multimetre direnç veya diyot modunda her güç rayının toprağa karşı direnci ölçülür. Onlarca ohm veya üzeri beklenir; 0–1 Ω kısa devre demektir. Ayrıca 5 V girişi ile toprak arasındaki direnç, kısa devre olmadığını doğrular.</li>
  <li><strong>Akım sınırı ve gerilim ayarı:</strong> Tezgâh güç kaynağında gerilim doğru değere (ör. 5,00 V) ayarlanır, akım sınırı beklenen boşta akımın biraz üzerine (ör. boşta 108 mA için 0,25 A) konur. Bu iki ayar, olası bir kısa devrede kaynağın güvenli bir akımda kalmasını sağlar.</li>
  <li><strong>Kademeli enerji:</strong> Kart enerjilendirilir; kaynağın gösterdiği gerilim ve akım izlenir. Ani yüksek akım, gerilim çökmesi veya ısınma varsa enerji kesilir. Raylar en düşük gerilimden başlanarak veya mevcut girişten itibaren sırayla doğrulanır.</li>
  <li><strong>Ray ve saat doğrulaması:</strong> Her rayın gerilimi tolerans içinde mi, 3V3/1V2 dalgalanması kabul bandında mı, kristal/saat frekansı doğru mu, konnektör arabirimi tanınıyor mu? Ölçümler kayda geçirilir.</li>
</ol>

<div class="fcard">
  <span class="flabel">AKIM SINIRLI KAYNAK MODELİ</span>
  <div class="fmath">$$I = \min\!\left(I_{\text{sınır}},\;\frac{V_{\text{ayar}}}{R_{\text{yük}}}\right),\qquad V_{\text{ray}} = I\cdot R_{\text{kısa}}\;\;(\text{CC modunda})$$</div>
  <p>Kaynak sabit gerilim (CV) modunda ayarlı gerilimi verir; yük akımı sınıra ulaşırsa sabit akım (CC) moduna geçer ve çıkış gerilimini akım sınırı × yük direnci değerine düşürür. Kısa devrede bu davranış kartı korur: gerilim çöker, güç kaynağı yalnızca ayarlanan akımı verir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Kısa devrede akım sınırı kartı nasıl korur?</h4>
  <ol>
    <li>3V3 rayında 0,8 Ω’luk bir kısa devre olduğunu ve girişin 5 V olduğunu varsayalım (regülatör üzerinden eşdeğer yük direnci ≈ 0,8 Ω).</li>
    <li>Akım sınırı 0,25 A ayarlıysa: sınır olmasaydı kaynak <span class="inline-math">$5/0{,}8 = 6{,}25\;\text{A}$</span> vermek isterdi; ama sınır devreye girer, akım 0,25 A’da kalır ve ray gerilimi <span class="inline-math">$V = 0{,}25\times0{,}8 = 0{,}20\;\text{V}$</span>’a çöker. Regülatör üzerindeki güç <span class="inline-math">$(5-0{,}2)\times0{,}25 \approx 1{,}2\;\text{W}$</span> ile sınırlı kalır; kart güvende kalır ve kısa devre termal kamera/dokunmayla hemen bulunur.</li>
    <li>Akım sınırı 1 A’ya açılmış olsaydı: ray gerilimi 0,8 V’a çıkar, güç 3,4 W’a fırlar, küçük kılıflı regülatör veya yonga saniyeler içinde aşırı ısınabilirdi. Sınırsız (5 A) kaynakta ise 20 W’ı aşan kısa devre gücü kartı yakardı.</li>
    <li>Sonuç: akım sınırı kartın “sigortasıdır”; sınır devreye girdiğinde gerilimin çökmesi bir hata değil, korumanın çalıştığının işaretidir.</li>
  </ol>
</div>

<h3>Ölçüm sanatı: osiloskop, test noktaları ve prob</h3>
<p>Bir kartı “çalışıyor” diye nitelendirmek için ölçümlerin doğru koşullarda yapılması gerekir. İyi tasarlanmış kart, kritik güç raylarına, saat çıkışlarına ve veri hatlarına silkscreen ile etiketlenmiş <strong>test noktaları</strong> (TP pedleri) koyar. Ölçümde sık yapılan hatalar ölçümün kendisini bozar: uzun toprak timsahı kablosu endüktans ekleyerek sahte ringing üretir; yetersiz bant genişliği hızlı kenarları bastırır; yanlış kuplaj (DC yerine AC veya tersi) sonucu yanlış yorumlatır; diferansiyel sinyal tek uçlu probla ölçüldüğünde ortak mod gürültüsü ölçüme karışır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Ray dalgalanması ölçümü ve bant genişliği</h4>
  <ol>
    <li>3,3 V ± %1 (33 mV) izin verilen bir rayın dalgalanması ölçülecek. Osiloskop probu 10× konumda, bant genişliği 20 MHz sınırlı, AC kuplajda ve ölçek 10 mV/kare olarak ayarlanır.</li>
    <li>Probun yaylı toprak ucu doğrudan çıkış kondansatörünün toprak pedine, uç ise artı pedine temas ettirilir. Uzun timsah kablosuyla ölçüm yapılırsa 30–50 nH ek endüktans, hızlı anahtarlama kenarlarında 50–100 mV sahte tepe üretebilir; bu da gerçek 18 mV’luk dalgalanmayı yanlışlıkla “başarısız” gösterebilir.</li>
    <li>Ölçülen izin yüksekliği 18 mV ise bütçe 33 mV’un yaklaşık %55’idir; marj yeterlidir. 40 mV ölçülürse önce prob tekniği (yaylı uç, kısa döngü) kontrol edilir; teknik doğruysa decoupling yerleşimi / ESL gözden geçirilir.</li>
    <li>Bant genişliği 20 MHz’e sınırlamak 20 MHz üstü gürültüyü (ör. DC-DC anahtarlama zıplamaları) görmezden gelir; birçok standart ölçüm tanımı bu sınırı kullanır. Ancak EMC veya sinyal bütünlüğü için geniş bant (ör. 500 MHz–1 GHz) ölçüm gerekir; iki ölçümü ayrı ayrı raporlamak en sağlıklısıdır.</li>
  </ol>
</div>

<div class="fcard">
  <span class="flabel">SAAT DOĞRULUĞU — PPM</span>
  <div class="fmath">$$\Delta f = f_0\cdot\frac{\text{ppm}}{10^6}$$</div>
  <p>8,000 MHz’lik bir kristal osilatör ±50 ppm toleranslıysa izin verilen frekans kayması <span class="inline-math">$8\times10^6\times50\times10^{-6} = 400\;\text{Hz}$</span>’dir (7,9996–8,0004 MHz). Frekans sayacı veya osiloskopla (yeterli kapı süresiyle) ölçüm yapılır; USB gibi arayüzlerde ayrıca saat frekansı toleransı ve jitter önemlidir.</p>
</div>

<h3>Arıza avı: sistematik yaklaşım</h3>
<p>Bring-up her zaman planlandığı gibi gitmez; asıl mühendislik bir arıza çıktığında başlar. Rastgele parça değiştirmek yerine sistematik ilerlemek gerekir: (1) gözle muayene, (2) enerjisiz diyot/direnç ölçümü, (3) sınırlı akımla enerji verip termal kamera veya dokunmayla ısınan bileşeni bulma, (4) gerekirse hattı ikiye bölme (şüpheli kondansatör veya yongayı sökmek), (5) sağlam bir referans kartla karşılaştırma. Kısa devre avında besleme rayına düşük akımlı bir kaynak bağlanıp multimetreyle gerilim düşümü izlenmesi (veya termal kamera) kısa devrenin fiziksel konumunu hızla verir.</p>

<p>Diğer sık arıza sınıfları: montaj hataları (eksik bileşen, ters lehim, kaymış pin), lehim kalitesi (köprü, soğuk lehim, boşluklu BGA), gerilim rayı sorunları (regülatör geri besleme direnci yanlış, kondansatör ters), saat sorunları (kristal yanlış yükleme kapasitansı, kısa/açık iz, yanlış osilatör konfigürasyonu), konfigürasyon/yazılım sorunları (boot pinleri, firmware). Belirtiden kök nedene gitmek için “hangi ölçüm hangi hipotezi test ediyor?” sorusu sorulur.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Bring-up kaydı ve sağlık kontrolü</h4>
  <ol>
    <li>Bir kartın 5 V girişinde boşta 108 mA çektiği ölçülmüşse giriş gücü <span class="inline-math">$P = 5\times0{,}108 = 0{,}54\;\text{W}$</span>’tır.</li>
    <li>3V3 rayı 3,31 V, 1V2 rayı 1,19 V ölçülürse sapmalar: <span class="inline-math">$(3{,}31-3{,}30)/3{,}30 = +0{,}30\%$</span> ve <span class="inline-math">$(1{,}19-1{,}20)/1{,}20 = -0{,}83\%$</span>. İkisi de ±%3 bütçesinin içindedir.</li>
    <li>Ray dalgalanması 3V3 için 18 mV_pp ölçülürse %1’lik bütçe olan 33 mV’un altındadır; 1V2 için 9 mV_pp, %1’lik 12 mV bütçesinin altındadır.</li>
    <li>Bu değerler kart seri numarası, yazılım sürümü, tezgâh ayarları ve tarihle birlikte bring-up kaydına işlenir. Aynı kayıt, bir sonraki revizyonun referans verisi olur: “Rev A’da 3V3 dalgalanması 18 mV idi; Rev B’de 12 mV’a indi” gibi karşılaştırmalar tasarımın gerçekten iyileşip iyileşmediğini gösterir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: Muayene ve direnç ölçümünü atlayıp doğrudan tam gerilim vermek.</strong> “Kart zaten 5 V’luk, ne olacak ki?” diyerek akım sınırı olmadan enerji vermek, 5 V girişi ile 3V3 rayı arasında kısa devre varsa regülatörü, ters lehimli bir kondansatörü veya yongayı anında yakabilir. Ayrıca 3V3 ve 1V2 raylarının 5 V kaynağa doğrudan bağlı olmadığını (LDO/buck çıkışı olduğunu) unutup yanlış raya gerilim uygulamak da yaygın bir hatadır. Her zaman: gözle bak → enerjisiz direnç ölç → gerilimi ve akım sınırını ayarla → kademeli ver.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bring-up sırasında kartın yanına boş bir bring-up formu ve kalem koymak, ekranda not tutmaktan daha güvenilirdir. Formda her ray için beklenen değer, ölçülen değer, tolerans ve test noktası adı hazır yazılı olsun; ölçüm sonuçlarını doldururken aynı zamanda “beklenen değer neydi?” sorusunu da her seferinde hatırlarsınız. Bir arıza bulduğunuzda kartı zorlamak yerine enerjiyi kesin, kısa devre/ısınma kaynağını belgeleyin ve kök nedeni (tasarım mı, dizgi mi, bileşen mi, lehim mi?) yazın; bu kayıt bir sonraki revizyonun en değerli girdisidir.
</div>
`;
