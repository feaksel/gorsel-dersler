export default {
  id: 1,
  number: '01',
  label: 'DALGA & ANTEN',
  title: 'Görünmeyen Dalganın Grameri',
  subtitle: 'Frekans, desibel, anten kazancı ve hüzme: radarın dili burada kurulur.',
  accent: '#5ad7e8',
  accent2: '#a78bfa',
  lab: 'radareq',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Radyo Dalgasından Yankıya',
      narration: `Radarın taşıyıcısı, görünmeyen bir elektromanyetik dalgadır. Frekansı f, dalga boyu lambda olan bu dalga boşlukta saniyede üç yüz bin kilometre hızla ilerler; yani lambda çarpı f eşittir ışık hızı. Radar mühendisleri frekansı genellikle bant adlarıyla anar: L, S, C, X, Ku ve Ka. S-bandı uzun menzilli arama için geniş antenlerle uyumludur; X-bandı ise aynı anten boyutuyla daha dar hüzme, daha yüksek çözünürlük ve daha hassas açı ölçümü verir. Bedeli ise yağmurda artan sönümleme ve daha kısa menzildir. Bu yüzden büyük bir savaş gemisi çoğu zaman iki dünyayı birden taşır: uzakta S-bandı, yakında ve alçakta X-bandı.`,
    },
    {
      id: 'ch01-s2',
      title: 'Desibel: Mühendisin Logaritmik Asası',
      narration: `Radar zincirinde kazançlarınız ve kayıplarınız on katlarla birbirine karışır. Bu yüzden mühendisler çarpma yerine toplama yapmayı seçer: desibel. Güç oranları için on çarpı logaritma on tabanında oran kullanılır. Üç desibel yaklaşık iki kat, on desibel tam on kat, yirmi desibel yüz kat demektir. Bir vata göre ifade edilen güce dBW, bir miliwata göre ifade edilene dBm denir. Otuz dBm bir vat, sıfır dBW de aynı güçtür. Termal gürültü tabanı oda sıcaklığında her hertz için eksi yüz yetmiş dört dBm'dir; bir megahertz bantta eksi yüz on dört dBm'e çıkar. Radar bütçesinin tamamı, bu logaritmik merdivende toplanan sayılardan ibarettir.`,
    },
    {
      id: 'ch01-s3',
      title: 'Anten: Enerjiyi Hüzmeleştirmek',
      narration: `İzotropik bir anten enerjiyi her yöne eşit yayar; gerçek radarlar ise enerjiyi ince bir hüzmede toplamak ister. Anten kazancı, ışıma yoğunluğunun izotropik antene göre kaç kat olduğunu söyler ve etkin açıklık alanıyla doğru orantılıdır: kazanç dört pi çarpı etkin alan bölü dalga boyunun karesidir. Bir çanak antenin çapı iki metre, frekansı üç gigahertz yani dalga boyu on santimetre olsun. Yüzde altmış verimle etkin alan yaklaşık bir virgül dokuz metrekare, kazanç da otuz dört dBi civarındadır. Hüzme genişliği ise dalga boyu bölü açıklıkla ölçeklenir: yaklaşık üç buçuk derece. Daha dar hüzme, daha yüksek açı çözünürlüğü ve daha az gürültü demektir; ama anteni büyütmek ağırlık ve maliyet getirir.`,
    },
    {
      id: 'ch01-s4',
      title: 'Yakın Alan, Uzak Alan ve Polarizasyon',
      narration: `Antenin hemen önündeki bölge, ışımanın henüz düzlemsel bir dalgaya dönüşmediği yakın alandır. Uzak alan yaklaşık iki D kare bölü lambda mesafesinden sonra başlar. İki metrelik bir X-bandı anten için bu mesafe iki yüz elli metreye yaklaşır; yani anteni kalibre etmek ve test etmek için özel ölçüm teknikleri gerekir. Polarizasyon ise elektrik alanın yönünü anlatır: yatay, düşey ya da dairesel. Deniz radarları çoğunlukla yatay polarizasyon kullanır; yağmur ve deniz yansımaları polarizasyonu karıştırabilir. Dairesel polarizasyon yağmuru bastırırken hedef yankısında kayıp yaratır. Her seçim, bir başka yerde bedel ödetir.`,
    },
  ],
  quiz: [
    {
      q: 'Aynı fiziksel açıklığa sahip bir anten için frekans artırıldığında aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'Hüzme genişler, kazanç düşer, yağmur kaybı azalır',
        'Hüzme daralır, kazanç artar, yağmur ve atmosfer kaybı artar',
        'Hüzme ve kazanç değişmez, yalnızca bant genişliği artar',
        'Kazanç artar, hüzme genişler, yağmur kaybı değişmez',
      ],
      answer: 1,
      explain: 'Kazanç 4π·A_etkin/λ² olduğundan frekans arttıkça (λ küçüldükçe) kazanç artar, hüzme λ/D oranıyla daralır; buna karşılık yağmur ve atmosferik sönümleme belirginleşir.',
    },
    {
      q: 'Bir zincirde 10 dB kazanç ve 3 dB kayıp art arda geliyorsa net kazanç yaklaşık kaç kattır?',
      options: ['7 kat', '13 kat', '5 kat', '0,7 kat'],
      answer: 2,
      explain: 'Desibelde toplama yapılır: 10 − 3 = 7 dB. 10 dB 10 kat, −3 dB yaklaşık yarısı (0,5) olduğundan net kazanç 10 × 0,5 = 5 kattır. 10^(7/10) ≈ 5,01.',
    },
  ],
};
