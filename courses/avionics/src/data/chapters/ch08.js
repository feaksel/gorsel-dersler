export default {
  id: 8,
  number: '08',
  label: 'VERİ YOLLARI',
  title: 'Haberleşme Omurgası: Veri Yolları ve Kablolar',
  subtitle: 'ARINC 429’dan MIL-STD-1553B’ye, AFDX ve fiberden koaksiyel ve güç hatlarına: aviyonik kablajın sinir hatları.',
  accent: '#60a5fa',
  accent2: '#f472b6',
  lab: 'bus',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'ARINC 429',
      narration: `ARINC 429, ticari havacılıkta en köklü veri yollarından biridir. Tek yönlü, yayın esaslı ve şaşırtıcı derecede basittir: bir verici, bir ya da en fazla yirmi alıcıya aynı anda konuşur. Fiziksel katman, yetmiş sekiz ohm karakteristik empedanslı ekranlı burgulu bir çifttir. Sinyal, iki tel arasında artı on, sıfır ve eksi on voltluk üç seviyeli bipolar sıfıra dönüşlü kodlamayla taşınır; her bit sıfıra döndüğü için saat sinyali ayrıca gönderilmez. On iki buçuk ya da yüz kilobit hızında çalışan otuz iki bitlik kelimeler; etiket, veri, kaynak hedef tanımlayıcısı, işaret ve eşlik bitinden oluşur. Ekran, tasarım gereği her iki uçtan ve varsa ara bağlantı noktalarından topraklanır. Hız düşük görünse de basitlik ve belirlenimcilik, onu on yıllardır güvenilir kılan şeydir.`,
    },
    {
      id: 'ch08-s2',
      title: 'MIL-STD-1553B',
      narration: `MIL-STD-1553B, askeri aviyonikte komut ve kontrolün omurgasıdır. Tek bir veri yolu denetleyicisi, en fazla otuz bir uzak terminale komut gönderir; terminal yanıt verir, bir veri yolu izleyicisi ise trafiği pasif olarak dinler. Veri hızı saniyede bir megabittir ve Manchester iki kodlaması kullanılır. Fiziksel ortam, yetmiş sekiz ohm civarında empedanslı, ekranlı bir twinax kablodur. Terminaller ana hatta doğrudan değil, çoğunlukla transformatörlü kuplaj kutuları üzerinden bağlanır; bu kutulardaki arıza izolasyon dirençleri, bir terminalde kısa devre olsa bile ana hattın çalışmaya devam etmesini sağlar. Her iki uç yetmiş sekiz ohm ile sonlandırılır. Transformatörlü stub uzunluğu tipik olarak yirmi feet'i aşmamalıdır ve sistem neredeyse her zaman A ve B adlı iki yedekli hat olarak kurulur. Bu mimari, tek bir kablo arızasında görevin devam etmesini mümkün kılar.`,
    },
    {
      id: 'ch08-s3',
      title: 'Ethernet, AFDX ve Fiber',
      narration: `Modern uçaklar artık noktadan noktaya veri yollarıyla yetinmiyor; yolcu eğlencesinden uçuş kontrollerine kadar artan bant genişliği ihtiyacı, Ethernet tabanlı ağları aviyonik omurgaya taşıdı. AFDX, yani ARINC altı yüz altmış dört Bölüm yedi, ticari Ethernet'in fiziksel ve protokol yapısını alır; ancak sanal bağlantılar, bant genişliği tahsisi ve zamanlama garantileriyle belirlenimci hale getirir. Fiziksel katmanda genellikle yüz ohm quadrax kablo ya da fiber optik kullanılır; bağlantılar A ve B olmak üzere çift yedeklidir. Gigabit Ethernet ve daha yüksek hızlar için dört çiftli kablolar veya fiber tercih edilir. Havacılık fiber konnektörleri arasında ARINC sekiz yüz bir termini öne çıkar: on altı numara yuvaya yerleşen, cinsiyetsiz, seramik ferrule'lü ve MIL-DTL-38999 tarzı gövdelere uyumlu bir yapıdır. Fiber, elektromanyetik girişime bağışıklığı ve hafifliğiyle yüksek hızlı hatlarda giderek daha fazla yer kaplar.`,
    },
    {
      id: 'ch08-s4',
      title: 'Koaksiyel, Güç ve Diskret',
      narration: `Her sinyal yüksek hızlı bir veri yolu değildir. Antenler, radar ve RF alıcıları elli ya da yetmiş beş ohm koaksiyel kablolarla bağlanır; burada empedans sürekliliği, geri dönüş kaybı ve ekran kalitesi doğrudan sinyal kalitesini belirler. MIL-DTL-17 ailesindeki RG-316 gibi ince esnek koaksiyeller, RG-400 gibi çift örgülü kablolar ve yarı sert koaksiyeller farklı frekans, güç ve bükülme ihtiyaçlarına cevap verir. Güç dağıtımında ise yirmi sekiz volt DC, yüz on beş volt dört yüz hertz AC ve iki yüz yetmiş volt DC gibi hatlar; kesit, gerilim düşümü ve koruma açısından ayrıca tasarlanır. Diskret sinyaller, açma kapama komutları ve durum bilgileri tek tellerle taşınır; bu hatlarda gerilim düşümü, ortak dönüş ve kısa devre koruması ön plandadır. İyi bir harness, bu farklı sinyal ailelerini aynı demette bir arada yaşatırken birbirini bozmamasını sağlar.`,
    },
  ],
  quiz: [
    {
      q: 'MIL-STD-1553B veri yolu hakkında hangisi doğrudur?',
      options: [
        '100 Mbps hızlı, tek yönlü ve 20 alıcılı bir yayın yoludur',
        '1 Mbps hızlı, çift yedekli, 78 Ω twinax ve tipik olarak 20 ft’yi aşmayan transformatörlü stub’lara sahiptir',
        'Fiber optik üzerinden 1 Gbps hızda çalışır',
        'Sonlandırma gerektirmeyen, doğrudan bağlanan bir halkadır',
      ],
      answer: 1,
      explain: '1553B, 1 Mbps Manchester II kodlaması, 78 Ω civarı twinax, her iki uçta 78 Ω sonlandırma, transformatörlü kuplaj ve tipik 20 ft stub sınırı ile çift yedekli (A/B) çalışır.',
    },
    {
      q: 'ARINC 429’un fiziksel katmanı için hangisi doğrudur?',
      options: [
        '50 Ω koaksiyel, tek uçlu 5 V sinyal',
        '78 Ω ekranlı burgulu çift, ±10 V bipolar sıfıra dönüşlü kodlama, 12,5 veya 100 kbps',
        '100 Ω quadrax, 100 Mbps Ethernet',
        '75 Ω twinax, 1 Mbps Manchester kodlama',
      ],
      answer: 1,
      explain: 'ARINC 429, 78 Ω ekranlı STP üzerinde ±10 V (diff.) bipolar RZ sinyali kullanır. Hız 12,5 kbps (12–14,5) veya 100 kbps’dir; ekran her iki uçta topraklanır.',
    },
  ],
};
