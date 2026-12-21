export default {
  id: 1,
  number: '01',
  label: 'YÖRÜNGE MEKANİĞİ',
  title: 'Yörünge Mekaniği',
  subtitle: 'Kepler’in gözlemlerinden Newton’un kütleçekimine: her yörünge altı sayı ve tek bir denklemle anlatılır.',
  accent: '#7b9cff',
  accent2: '#5ad7e8',
  lab: 'orbit',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Kepler’in Üç Yasası',
      narration: `Bir gezegen ya da uydu, merkezdeki kütlenin çevresinde bir elips çizer; merkezdeki kütle elipsin iki odağından birinde oturur. Kepler’in ikinci yasası, uydunun merkezden çizilen yarıçap vektörünün eşit zamanlarda eşit alan süpürdüğünü söyler: uydu yakın noktada hızlı, uzak noktada yavaştır. Üçüncü yasa ise periyodun karesinin yarı büyük eksenin küpüyle orantılı olduğunu verir; Newton bunu T kare eşittir dört pi kare bölü μ çarpı a küp olarak kesinleştirir. Burada a yarı büyük eksen, μ ise yaklaşık üç yüz doksan sekiz bin altı yüz kilometre küp bölü saniye karedir. Bu üç kural, tüm yörünge hesaplarının temelidir. Bir yörüngenin şeklini ve zamanlamasını anlamak için bu üç yasaya bakmak yeterlidir.`,
    },
    {
      id: 'ch01-s2',
      title: 'Yörüngeyi Tanımlayan Altı Sayı',
      narration: `Bir yörüngeyi uzayda tam olarak tanımlamak için altı sayıya ihtiyaç vardır. Yarı büyük eksen a, yörüngenin boyutunu ve periyodunu belirler. Eksantriklik e, yörüngenin ne kadar basık olduğunu gösterir; sıfırda daire, bire yaklaştıkça uzun elips olur. Eğim i, yörünge düzleminin ekvatorla yaptığı açıdır. Çıkış düğümü açıklığı Omega, yörüngenin ekvatoru hangi boylamda kestiğini; perijee argümanı omega, en yakın noktanın düğümden yönünü; gerçek anomali nu ise uydunun yörünge üzerindeki anlık konumunu söyler. Bu altı parametre, uzay ajanslarının yayımladığı iki satırlık TLE mesajlarının da temelidir. Örneğin eğimi sıfır olan bir yörünge ekvator üzerinde kalırken, 90 dereceye yakın bir yörünge kutupların üzerinden geçer ve Dünya’nın tamamını tarar.`,
    },
    {
      id: 'ch01-s3',
      title: 'Vis-Viva: Hız ve Enerji',
      narration: `Bir yörüngedeki hız, yalnızca bulunduğunuz yüksekliğe ve yörüngenin yarı büyük eksenine bağlıdır. Vis-viva denklemi, hızın karesini μ çarpı iki bölü r eksi bir bölü a olarak verir. Dairesel yörüngede r eşittir a olur ve ifade μ bölü r’ye sadeleşir. Dünya yüzeyine yakın dairesel hız yedi virgül dokuz kilometre bölü saniyedir; 400 kilometrede bu hız yedi virgül altmış yediye düşer. 35.786 kilometredeki jeostasyoner yörüngede ise hız artık üç virgül sıfır yedi kilometre bölü saniyeye iner. Uydunun toplam özgül enerjisi eksi μ bölü iki a’dır; enerji ne kadar az negatifse yörünge o kadar büyüktür. Enerji ile hız arasındaki bu ilişki, yörünge değiştirme manevralarının da temelini oluşturur.`,
    },
    {
      id: 'ch01-s4',
      title: 'LEO, MEO, GEO: Gerçek Ölçekli Yörünge Aileleri',
      narration: `Yörüngeleri irtifalarına göre üç ana aileye ayırırız. Alçak Dünya yörüngesi LEO, yaklaşık 160 ile 2.000 kilometre arasındadır; Uluslararası Uzay İstasyonu 400 kilometrede, yörünge periyodu yaklaşık doksan iki dakikadır. Orta Dünya yörüngesi MEO, 2.000 ile 35.786 kilometre arasında uzanır; GPS uyduları 20.200 kilometrede, periyodu yaklaşık on bir saat elli sekiz dakikadır. Jeostasyoner yörünge GEO ise 35.786 kilometre irtifada, ekvator düzleminde ve Dünya’nın dönüşüyle aynı yönde hareket eder; periyodu bir yıldız günüdür ve yeryüzünden bakınca sabit durur. İrtifa arttıkça kapsama alanı büyür, ancak gecikme ve fırlatma maliyeti de artar. Alçak yörünge düşük gecikme ve küçük antenler vaat ederken, yüksek yörünge geniş kapsama ve uzun ömür sağlar; seçim görevin ihtiyacına göre yapılır.`,
    },
    {
      id: 'ch01-s5',
      title: 'Hohmann Transferi: Yörünge Değiştirmek',
      narration: `Bir uyduyu alçak yörüngeden jeostasyoner yörüngeye taşımak için en ekonomik yol, Hohmann transferidir. Önce uyduyu perijede ateşlenen bir motor darbesiyle eliptik bir transfer yörüngesine sokarsınız; bu elipsin perijei 200 kilometre, apojesi 35.786 kilometredir. Apoje ulaşınca ikinci bir ateşleme yörüngeyi daireselleştirir. İlk darbe yaklaşık iki virgül kırk altı, ikinci darbe yaklaşık bir virgül kırk sekiz kilometre bölü saniyedir; toplam hız kazancı üç virgül dokuz dört kilometre bölü saniyeyi bulur. Gerçek görevlerde eğim değişimi ve itki verimliliği bu hesaba eklenir. Transferin süresi, yarı büyük ekseni yaklaşık yirmi dört bin üç yüz altmış dört kilometre olan bu elipsin periyodunun yarısı kadardır; yaklaşık beş saat on beş dakika.`,
    },
  ],
  quiz: [
    {
      q: 'Kepler’in ikinci yasasına göre eksantrikliği sıfır olmayan bir yörüngede uydu hakkında hangisi doğrudur?',
      options: [
        'Yörünge boyunca hızı her noktada aynıdır.',
        'Merkeze en yakın noktada (perijede) en hızlı, en uzak noktada (apojede) en yavaştır.',
        'Merkeze en yakın noktada en yavaş, en uzak noktada en hızlıdır.',
        'Hızı yalnızca uydunun kütlesine bağlıdır.',
      ],
      answer: 1,
      explain: 'Eşit zamanlarda eşit alan süpürülmesi için perijede yarıçap vektörü kısa olduğundan uydu daha hızlı, apojede ise daha yavaş hareket eder. Bunu vis-viva denklemi de doğrular: hız, r küçüldükçe artar.',
    },
    {
      q: 'Dünya yüzeyine yakın (r ≈ 6371 km) dairesel yörünge hızı yaklaşık 7,9 km/s iken 35.786 km irtifadaki GEO hızının yaklaşık 3,07 km/s olmasının nedeni nedir?',
      options: [
        'GEO’da yerçekimi tamamen ortadan kalkar.',
        'Dairesel hız √(μ/r) ile r’nin kareköküyle ters orantılıdır; irtifa arttıkça hız azalır.',
        'GEO uyduları Dünya ile aynı yönde dönmediği için yavaştır.',
        'Vis-viva denklemi yalnızca eliptik yörüngelerde geçerlidir.',
      ],
      answer: 1,
      explain: 'Dairesel yörüngede v = √(μ/r). r büyüdükçe hız düşer; GEO’da hız 3,07 km/s’dir ve Dünya’nın açısal dönüş hızıyla eşleştiği için uydu yerden sabit görünür.',
    },
  ],
};
