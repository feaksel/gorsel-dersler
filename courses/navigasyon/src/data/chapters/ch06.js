export default {
  id: 6,
  number: '06',
  label: 'UYDU NAVİGASYONU',
  title: 'GNSS Temelleri',
  subtitle: 'Uydu takımyıldızlarından trilaterasyona, kod ve taşıyıcı ölçümlerden DOP ve hata kaynaklarına: GPS nasıl konum bulur?',
  accent: '#5ad7e8',
  accent2: '#c084fc',
  lab: 'gnss',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Uydu Takımyıldızları ve Yörüngeler',
      narration: `Uydu navigasyonu, Dünya'nın etrafında saat gibi işleyen bir yapay takımyıldızla başlar. GPS uyduları yerden yaklaşık yirmi bin iki yüz kilometre yüksekte, yarı zamanlı bir yörüngede döner; bir tur yaklaşık on bir saat elli sekiz dakika sürer. Böylece her gün aynı geometri tekrar eder ve ufkun üzerinde çoğu zaman altı ila on uydu görünür. Uydular 1575,42 megahertz gibi L bandı frekanslarında kod ve taşıyıcı yayınlar; sinyalin yolu üzerindeki gecikmeleri ölçmek için kendi atom saatleriyle zaman damgası basarlar. Bugün GPS'in yanında Galileo, GLONASS ve BeiDou takımyıldızları da çalışır; farklı sistemlerin birleşimi görülebilir uydu sayısını ve geometrinin sağlamlığını artırır. Uydu yörüngesi ve saati bir kez bilinirse, alıcı için geriye tek bir iş kalır: mesafelerden kendi yerini çözmek.`,
    },
    {
      id: 'ch06-s2',
      title: 'Trilaterasyon: Kürelerin Kesişimi',
      narration: `Bir uyduya olan mesafeyi ölçmek için sinyalin uçtan uca uçuş süresi ışık hızıyla çarpılır. Tek bir mesafe sizi bir küre yüzeyine koyar; iki uydu iki kürenin kesiştiği bir çembere, üç uydu ise genellikle iki noktaya indirir. Bu noktalardan biri Dünya'nın dışında kalır, diğeri sizin konumunuzdur. Ama alıcının saati pahalı bir atom saati değildir; ortak bir saat sapması bütün mesafeleri aynı miktarda yanlış yapar. Bu bilinmeyen saat sapmasıyla birlikte toplam dört bilinmeyen, yani üç konum koordinatı ve bir saat farkı vardır. Dördüncü uydu denklemi tamamlar ve hem konumu hem de saat sapmasını çözer. Ölçümler doğrusal olmadığından çözüm yinelemeli en küçük kareler ya da Kalman filtresiyle bulunur.`,
    },
    {
      id: 'ch06-s3',
      title: 'Kod, Taşıyıcı ve Konum Çözümü',
      narration: `Uydudan gelen sinyalin iki farklı katmanı vardır: üzerine veri binilen yavaş bir kod ve çok daha hassas bir taşıyıcı dalga. GPS'in açık C/A kodu saniyede bir milyon yirmi üç bin çip yayar; her çip ışık hızında yaklaşık iki yüz doksan üç metre yol alır. Alıcı, kendi kopya kodunu kaydırarak en yüksek korelasyonu yakalar ve kod gecikmesini ölçer; bu yöntem sağlam ve belirsizliksizdir ama metre düzeyinde gürültülü olabilir. Taşıyıcı faz ise 1575,42 megahertzlik dalganın yaklaşık 19 santimetrelik dalga boyunu ölçer; milimetre hassasiyeti verir ama tam dalga sayısı, yani tamsayı belirsizliği bilinmez. Konum çözümünde dört uydunun doğrusallaştırılmış denklemleri geometri matrisi H altında toplanır ve düzeltme vektörü H transpoze H'in tersi çarpı H transpoze çarpı artık ile bulunur. Geometri iyi olduğunda dört ölçüm dört bilinmeyeni saniyede onlarca kez çözer.`,
    },
    {
      id: 'ch06-s4',
      title: 'DOP ve Uydu Geometrisi',
      narration: `Aynı gürültüdeki mesafe ölçümleri, uyduların gökyüzündeki dizilimine göre çok farklı konum belirsizliği üretir. Geometri matrisinden elde edilen kovaryans matrisi, konum ve saat belirsizliğini ölçekler; bu matrisin köşegeninden konum seyreltme çarpanı DOP değerleri hesaplanır. HDOP yatay, VDOP düşey, PDOP üç boyutlu konum, TDOP ise zaman belirsizliğini gösterir. Uydular gökyüzüne geniş bir açıyla yayıldığında DOP birden iki aralığında kalır ve kovaryans elipsi küçüktür. Hepsi aynı yönden, sıkışık bir küme hâlinde gelirse DOP yükselir, elips uzar; konum çözümü aynı gürültüyle çok daha belirsiz hâle gelir. Ölçülen UERE değeri beş metre ise HDOP bir buçuk iken yatay standart sapma yedi buçuk metre olur. Bu yüzden alıcılar yalnızca uydu sayısına değil, geometriye de bakar.`,
    },
    {
      id: 'ch06-s5',
      title: 'Hata Kaynakları ve Çoklu Yol',
      narration: `Uydu mesafesi ölçümünü bozan pek çok etki vardır. İyonosferin serbest elektronları sinyali yavaşlatır ve bu gecikme gündüz, düşük açılı uydularda onlarca metreye çıkabilir; çift frekanslı alıcılar iki ölçümü birleştirerek bu terimi büyük ölçüde yok eder. Troposferdeki su buharı da deniz seviyesinde birkaç metre, ufka yakın uydularda yirmi metreye varan gecikme ekler. Uydu saati ve yörünge kestirim hataları, alıcı gürültüsü ve en önemlisi çoklu yol yansımaları diğer kaynaklardır: binaların yanında sinyal duvardan yansıyarak daha uzun yoldan gelir ve mesafeyi şişirir. Bütün bu hataların toplamı, açık gökyüzünde birkaç metre konum belirsizliğine karşılık gelir. Orman, tünel ve kentsel kanyonlar ise hem sinyali keser hem de yansımaları artırarak GNSS'i zorlar.`,
    },
  ],
  quiz: [
    {
      q: 'GPS uydularının Dünya yüzeyinden yaklaşık yüksekliği ve yörünge periyodu hangi seçenekte doğrudur?',
      options: [
        '550 km, yaklaşık 90 dakika',
        '20 200 km, yaklaşık 11 saat 58 dakika',
        '35 786 km, yaklaşık 24 saat',
        '10 000 km, yaklaşık 6 saat',
      ],
      answer: 1,
      explain: 'GPS uyduları yaklaşık 20 200 km yükseklikte MEO yörüngesindedir; periyot yaklaşık 11 saat 58 dakika, yani yarım yıldız günüdür. 35 786 km ve 24 saat GEO yörüngesidir; yaklaşık 550 km ise LEO uyduları içindir.',
    },
    {
      q: 'Dört bilinmeyenli GNSS konum çözümünde neden en az dört uydu gerekir?',
      options: [
        'Üç uydu konumu, dördüncü uydu yalnızca hızı belirler',
        'Üç konum koordinatına ek olarak alıcı saatinin ortak sapması da bilinmediği için',
        'Dördüncü uydu iyonosfer gecikmesini ölçmek için zorunludur',
        'Üç uyduyla hiçbir zaman kesişim elde edilemez',
      ],
      answer: 1,
      explain: 'Alıcı saatinin uydu saatlerine göre ortak sapması δt, mesafeye c·δt ekler. Bilinmeyenler x, y, z ve δt olmak üzere dört tanedir; bu yüzden doğrusal olmayan sistemde en az dört bağımsız sözde mesafe denklemi gerekir.',
    },
  ],
};
