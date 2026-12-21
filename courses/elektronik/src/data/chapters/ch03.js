export default {
  id: 3,
  number: '03',
  label: 'YARI İLETKEN',
  title: 'Yarı İletkenin Doğuşu: Diyot',
  subtitle: 'PN ekleminden doğrultucuya, zenerden LED’e: akımın tek yönlü kapısı.',
  accent: '#ff8f6b',
  accent2: '#ffe08a',
  lab: 'diode',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'PN Eklemi ve Band Diyagramı',
      narration: `Saf silikon kristalinin iletkenliği oda sıcaklığında sınırlıdır; çünkü elektronlar valans bandından iletim bandına geçmek için yaklaşık bir virgül on iki elektronvolt enerjiye ihtiyaç duyar. Az miktarda beş değerlikli fosfor katarsak fazla elektronlar donör olur ve N tipi bölge oluşur; üç değerlikli bor katarsak eksik bağlar yani boşluklar P tipi bölgeyi doğurur. Bu iki bölgeyi birleştirdiğimizde eklemde elektronlar ve boşluklar karşılıklı yayılır, geride hareketli yük kalmayan bir tükenim bölgesi ve yaklaşık sıfır virgül yedi voltluk iç potansiyel bariyer oluşur. İleri beslemede bariyer alçalır, ters beslemede yükselir.`,
    },
    {
      id: 'ch03-s2',
      title: 'Diyodun I-V Eğrisi: Tek Yönlü Kapı',
      narration: `Diyot, PN ekleminin iki uçlu hâlidir ve akımı temelde tek yönde geçirir. İleri gerilim sıfırdan yükselirken başlangıçta neredeyse hiç akım akmaz; yaklaşık sıfır virgül altı ile sıfır virgül yedi volt arasında dirsek noktası geçilir ve akım üstel olarak artar. Bu davranışı Shockley denklemi anlatır: doyum akımı çarpı e üzeri V bölü n çarpı termal gerilim eksi bir. Oda sıcaklığında termal gerilim yaklaşık yirmi altı milivolttur. Ters yönde ise yalnızca nanoamper mertebesinde kaçak akım geçer; ters gerilim çok artarsa zener veya çığ kırılması başlar. Tarihte Fleming'in 1904 valfi ve De Forest'in 1906 triyodu, bu tek yönlü kapının ilk elektronik örnekleriydi.`,
    },
    {
      id: 'ch03-s3',
      title: 'Doğrultma: AC’den DC’ye',
      narration: `Şebekeden gelen alternatif gerilimi tek yönlü akıma çevirmenin yolu doğrultucudan geçer. On iki volt efektif değerindeki bir kaynağın tepe gerilimi on altı virgül doksan yedi volttur. Yarım dalga doğrultucu yalnızca pozitif yarım dalgayı geçirir; ideal diyotla ortalama çıkış beş virgül kırk volt, sıfır virgül yedi voltluk diyot düşüşüyle beş virgül on sekiz volttur. Köprü doğrultucuda dört diyot ikişerli gruplar hâlinde iletime girer ve her iki yarım dalga yüke aynı yönde akar; tepe çıkış on beş virgül elli yedi volta, dalgalanma frekansı yüz hertz'e çıkar. Çıkışa büyük bir kondansatör bağlayınca tepe aralarında yük beslenir ve dalgalanma küçülür. Kapasitörlü filtrenin dalgalanmasını azaltmak için kapasiteyi büyütmek, yük akımını düşürmek veya doğrultucuyu tam dalgaya çevirmek gerekir. Dalgalanma tepe arası gerilim yaklaşık yük akımı bölü dalgalanma frekansı çarpı kapasitedir. Bu yüzden köprü doğrultucu aynı kapasite ve yükte dalgalanmayı yarıya indirir; çünkü dalgalanma frekansı elli hertzden yüz hertz'e çıkar. Diyotların tepe ters gerilimi ve ilk şarj anındaki akım darbesi de gözden kaçmamalıdır. Pratik güç kaynağı tasarımında diyot akımı, kapasitörün dalga akımı ve trafo direnci birlikte hesaplanır.`,
    },
    {
      id: 'ch03-s4',
      title: 'Zener, LED ve Gerçek Diyotlar',
      narration: `Ters kırılma bölgesi de işe yarar: zener diyodu, kırılma geriliminde hemen hemen sabit bir gerilim tutar. On iki volttan iki yüz yirmi ohm üzerinden beslenen beş virgül bir voltluk zener, bir kiloohm yüke yirmi altı miliamper akıtır ve yükün geri kalanını regüle eder. Işık yayan diyot ise doğru yönlü akımda elektron-boşluk birleşmesinden foton üretir; kırmızı bir LED'in ileri gerilimi yaklaşık iki volt, mavi LED'in üç volt civarındadır. Beş volttan on beş miliamperle sürmek için seri direnç iki yüz ohm olur. Schottky diyotları düşük düşüş, TVS diyotları ise aşırı gerilim koruması için kullanılır.`,
    },
  ],
  quiz: [
    {
      q: 'On iki volt efektif değerindeki (12 V rms, 50 Hz) bir kaynak köprü doğrultucuyla doğrultuluyor; her diyotta 0,7 V düşüş var. Kondansatörsüz tepe çıkış gerilimi yaklaşık kaç volttur?',
      options: [
        '12,0 V',
        '16,97 V',
        '15,57 V',
        '10,8 V',
      ],
      answer: 2,
      explain: 'Tepe gerilimi 12·√2 ≈ 16,97 V. Köprüde akım her yarım dalgada iki diyottan geçer: 2 × 0,7 = 1,4 V düşer. Tepe çıkış ≈ 16,97 − 1,4 = 15,57 V. (Tek diyotlu yarım dalgada 0,7 V düşerdi.)',
    },
    {
      q: 'Beş voltluk bir kaynaktan ileri gerilimi 2,0 V olan kırmızı LED i 15 mA ile yakmak için seri direnç kaç ohm seçilmelidir?',
      options: [
        '100 Ω',
        '200 Ω',
        '333 Ω',
        '47 Ω',
      ],
      answer: 1,
      explain: 'Direnç üzerinde kalan gerilim 5 − 2 = 3 V. Ohm yasasıyla R = V / I = 3 / 0,015 = 200 Ω. Direncin harcadığı güç 3 · 0,015 = 45 mW olur; standart 220 Ω değeri ile akım ≈ 13,6 mA olur.',
    },
  ],
};
