export default {
  id: 8,
  number: '08',
  label: 'BAĞIŞIKLIK',
  title: 'Bağışıklık (Immunity)',
  subtitle: 'ESD, EFT, surge ve RF bağışıklığı: IEC 61000-4 serisi, darbe enerjisi, koruma zinciri, demodülasyon ve performans kriterleri.',
  accent: '#fbbf24',
  accent2: '#34d399',
  lab: 'esd',
  labLabel: 'ESD/Surge Koruma Zinciri',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Bağışıklık ve EMC Direktifi',
      narration: `Bir cihaz yalnızca az gürültü yaymakla kalmaz, aynı zamanda gürültüye dayanıklı olmak zorundadır. Avrupa Birliği'nin EMC Direktifi, bu iki yönü birlikte şart koşar: emisyon ve bağışıklık. Bağışıklık testleri IEC 61000-4 serisinde tanımlanır: elektrostatik deşarj için dört iki, hızlı geçici darbeler için dört dört, yıldırım benzeri surge darbeleri için dört beş, radyo frekansı ışıma için dört üç ve iletim yoluyla RF için dört altı. Her test bir performans kriteriyle değerlendirilir: normal çalışma, geçici bozulma ve kendiliğinden düzelme ya da kalıcı hasar yok. Bağışıklık, yazılım ve mekanik tasarımla birlikte sistemin bütününü ilgilendirir.`,
    },
    {
      id: 'ch08-s2',
      title: 'ESD: 15 kV, 150 pF, 30 A',
      narration: `İnsan vücudu küçük bir kapasitördür: IEC 61000-4-2 modelinde yüz elli pikofarad ve üç yüz otuz ohm ile temsil edilir. Sekiz kilovoltluk bir deşarjın enerjisi yarım C V kare formülüyle dört virgül sekiz milijoule, tepe akımı ise otuz amper civarındadır. Bu darbe saniyenin yüzde birinden daha kısa sürede yükselir; yani içerdiği çok yüksek frekanslar her şeyi bir anten gibi kullanır. Standart seviyeler temas deşarjında iki, dört, altı ve sekiz kilovolt, hava deşarjında on beş kilovolta kadar çıkar. Koruma zinciri tipik olarak konektörde TVS diyodu, kısa bir seri direnç veya ferrit, veri hattı için küçük bir kapasite ve şasiye kısa toprak bağlantısı içerir. TVS diyodunun kırpma gerilimi normal çalışma geriliminin üzerinde seçilir; ters yönde normal sinyali bozmamalı, darbe geldiğinde ise hızlıca iletime geçip enerjiyi toprağa akıtmalıdır.`,
    },
    {
      id: 'ch08-s3',
      title: 'EFT ve Surge: Hızlı ve Güçlü',
      narration: `Bağışıklık darbeleri iki farklı karakterde gelir. Elektriksel hızlı geçici darbe, yani EFT, röle ve motor gibi endüktif yüklerin anahtarlanmasıyla oluşan çok hızlı, kısa süreli bir darbe trenidir; standart beş bölü elli nanosaniyelik darbeyi iki buçuk ile yüz kilohertz tekrar hızında paketler halinde uygular. Surge ise şebeke anahtarlama ve yıldırım kaynaklı daha yavaş ama çok daha enerjik bir darbedir; açık devre gerilimi bir virgül iki bölü elli mikrosaniye, kısa devre akımı sekiz bölü yirmi mikrosaniye dalga biçimiyle tanımlanır. Koruma zincirinde gaz deşarj tüpü kaba enerjiyi, varistör orta seviyeyi, TVS diyodu ise hızlı ve hassas kırpmayı üstlenir; aralarındaki seri empedans koordinasyonu sağlar.`,
    },
    {
      id: 'ch08-s4',
      title: 'RF Bağışıklığı ve Demodülasyon',
      narration: `Yüksek frekanslı elektromanyetik alanlar, yalıtılmış iletkenler ve yarı iletken eklemler tarafından doğrultulabilir. Buna demodülasyon ya da audio rectification denir: amplifikatörün, sensörün veya analog dijital dönüştürücünün girişinden içeri sızan yüz megahertzlik bir taşıyıcı, içeride düşük frekanslı bir gürültüye dönüşür. Bu yüzden dört üç testi seksen megahertz ile bir gigahertz, gerekirse altı gigahertz arasında on volt bölü metre gibi alanlarla yapılır; dört altı testi ise yüz elli kilohertz ile seksen megahertz arasında kablolara iletim yoluyla RF enjekte eder. Çare, girişte ortak mod filtresi, yeterli ekranlama, dengeli hatlar ve her tümleşik devrenin besleme girişinde yerel decoupling kapasitesidir. Dengeli alıcı girişler ortak mod gürültüyü reddeder; ancak iki girişin empedansı farklıysa bu gürültü diferansiyel bir hataya dönüşür, bu yüzden direnç toleransları da önemlidir.`,
    },
  ],
  quiz: [
    {
      q: 'IEC 61000-4-2 modeline göre 150 pF kapasite 8 kV’a yüklüyse deşarj enerjisi yaklaşık kaçtır?',
      options: ['4,8 mJ', '4,8 µJ', '48 mJ', '0,48 J'],
      answer: 0,
      explain: 'E = ½CV² = 0,5 × 150×10⁻¹² F × (8000 V)² = 0,5 × 150×10⁻¹² × 64×10⁶ = 4,8×10⁻³ J = 4,8 mJ. Enerji küçük görünse de 1 ns’den kısa yükselme süresi çok yüksek tepe akımı (≈30 A) yaratır.',
    },
    {
      q: 'Aşağıdaki darbelerden hangisi IEC 61000-4-5 “surge” testini tanımlar?',
      options: [
        '5/50 ns darbe treni, 2,5–100 kHz tekrar hızı',
        '1,2/50 µs açık devre gerilimi ve 8/20 µs kısa devre akımı',
        '0,7–1 ns yükselme süreli 150 pF/330 Ω deşarj',
        '1 MHz sönümlü sinüzoidal darbe',
      ],
      answer: 1,
      explain: 'IEC 61000-4-5 surge dalga biçimi açık devrede 1,2/50 µs gerilim, kısa devrede 8/20 µs akımdır. 5/50 ns EFT (61000-4-4), 150 pF/330 Ω ise ESD (61000-4-2) modelidir.',
    },
  ],
};
