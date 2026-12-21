export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Güç Elektroniğine Giriş',
  subtitle: 'Bir MOSFET’in anahtarlamasından şebekeye bağlı invertere: elektriği biçimlendiren yarı iletken sanatı.',
  accent: '#ffb347',
  accent2: '#ff7a4d',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Neden Anahtarlamalı?',
      narration: 'Bir güç kaynağının işi basittir: yüksek gerilimi düşürmek ya da yükseltmek. Peki bunu neden bir dirençle değil de anahtarla yaparız? Lineer bir regülatörde transistör, ayarlı bir direnç gibi davranır. Örneğin on iki voltu beş volta düşürürken üç amper çekelim: transistörün üzerinde yedi volt kalır ve yirmi bir watt ısıya dönüşür; verim yalnızca yüzde kırk iki civarındadır. Oysa anahtarlamalı dönüştürücü, MOSFET’i ya tamamen kapatır ya da tamamen açar. Açıkken gerilim düşer, kapalıyken akım kesilir; kayıp her iki durumda da küçüktür. Enerjiyi kısa sürelerle endüktörde ve kondansatörde depolayıp yüke aktarırız. Böylece verim yüzde doksanlara çıkar; boyut ve ısı ciddi biçimde azalır. Isı yönetimi de bu yüzden anahtarlamalı tasarımın doğal parçasıdır.',
    },
    {
      id: 'ch00-s2',
      title: 'Güç Dönüşümünün Haritası',
      narration: 'Güç elektroniği dört temel dönüşümü yönetir. DC’den DC’ye: telefon şarjındaki buck dönüştürücü ya da elektrikli araçtaki yüksek gerilim dönüştürücüsü. DC’den AC’ye: güneş panellerini şebekeye bağlayan inverter, bataryalı bir evin şebeke beslemesi ya da asenkron motoru süren değişken frekanslı sürücü. AC’den DC’ye: prizden gelen şebeke gerilimini düzelten doğrultucu ve güç faktörü düzeltici. AC’den AC’ye: gerilimi ve frekansı yeniden kuran matris dönüştürücü ya da AC kıyıcı. Bu dönüşümlerin ölçeği mikrowattlardan gigawattlara uzanır. Arka planda hep aynı fikir vardır: enerjiyi yarı iletken anahtarlarla dilimleyip manyetik ve kapasitif elemanlarda depolayarak istenen biçime sokmak. Ölçek ne olursa olsun anahtar, enerji deposu, kontrol ve koruma dörtlüsü değişmez.',
    },
    {
      id: 'ch00-s3',
      title: 'Dört Yapı Taşı',
      narration: 'Her güç elektroniği devri dört yapı taşının dansıdır. Birincisi anahtar: MOSFET, IGBT ya da SiC ve GaN gibi yarı iletkenler; görevleri ya çok düşük dirençle iletmek ya da yüksek gerilimi bloke etmektir. İkincisi enerji deposu: endüktör, transformatör ve kondansatör; akımı ve gerilimi istenen biçimde şekillendirir. Üçüncüsü kontrol: PWM üreten bir denetleyici, sensörlerden gelen ölçümlerle geri besleme yapar ve döngüyü kararlı tutar. Dördüncüsü koruma ve termal tasarım: aşırı akım, aşırı gerilim ve ısı yönetimi olmadan hiçbir devre güvenilir değildir. Bu dörtlü, bir cep telefonu şarjından ülke şebekesine kadar her ölçekte tekrarlanır. Şimdi anahtardan başlayıp şebekeye doğru ilerliyoruz. Bu dersin her bölümü bu dörtlünün bir yüzünü derinleştirir.',
    },
  ],
  quiz: [
    {
      q: '12 V girişten 5 V çıkışa 3 A sağlayan lineer bir regülatörün yaklaşık verimi nedir?',
      options: [
        'Yaklaşık %42; transistör üzerinde 7 V × 3 A = 21 W ısı oluşur.',
        'Yaklaşık %90; lineer regülatörler anahtarlamalı devrelerden daha verimlidir.',
        'Yaklaşık %100; yalnızca çıkış gücü önemlidir.',
        'Yaklaşık %25; giriş gücünün dörtte biri yüke gider.',
      ],
      answer: 0,
      explain: 'Çıkış gücü 5 V × 3 A = 15 W, giriş gücü 12 V × 3 A = 36 W’dır. Kayıp 7 V × 3 A = 21 W, verim 15 / 36 ≈ %41,7 olur. Anahtarlamalı bir buck dönüştürücü aynı işi tipik olarak %90 civarında verimle yapar.',
    },
    {
      q: 'Bir güneş panelinin DC çıkışını 50 Hz şebekeye uyumlu AC’ye çeviren devre hangi güç dönüşümünü yapar?',
      options: [
        'AC → DC doğrultma',
        'DC → DC dönüştürme',
        'DC → AC evirici (inverter)',
        'AC → AC frekans dönüştürme',
      ],
      answer: 2,
      explain: 'DC → AC dönüşümüne evirici, yaygın adıyla inverter denir. Şebekeye bağlı bir PV inverter, panelin DC gerilimini sinüsoidal AC akıma çevirir ve şebekeyle senkronize eder.',
    },
  ],
};
