export default {
  id: 1,
  number: '01',
  label: 'ANAHTARLAR',
  title: 'Yarı İletken Anahtarlar',
  subtitle: 'Diyottan SiC MOSFET’e: ideal anahtarın, iletim ve anahtarlama kayıplarının fiziği.',
  accent: '#ffb347',
  accent2: '#6fd8c9',
  lab: 'pwm',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'İdeal Anahtar ve Diyot',
      narration: 'Bir anahtarın iki durumu vardır: ya açıktır ve üzerinden akım geçmez, ya kapalıdır ve uçları arasında gerilim kalmaz. İdeal anahtarda kayıp sıfırdır; gerçek yarı iletken anahtarda ise iletimde direnç ya da doyma gerilimi, geçişte ise sınırlı akım ve gerilim aynı andadır. Diyot bu ailenin en basit üyesidir: akımı tek yöne geçirir, ters yönde bloke eder. İleri yönde yaklaşık sıfır virgül yedi voltluk bir gerilim düşürür; ters dönüşte azınlık taşıyıcıları boşalırken kısa süre ters akım akıtır. Buna ters toparlanma yükü denir. Serbest dolaşım diyodu, endüktör akımına anahtar kapalıyken bir yol açar; köprü doğrultucularda dört diyot birlikte çalışır. Bu yüzden diyot seçimi yalnızca akıma değil, anahtarlama hızına da bağlıdır.',
    },
    {
      id: 'ch01-s2',
      title: 'MOSFET: Kanaldan Akıma',
      narration: 'MOSFET, gerilimle sürülen tek kutuplu bir anahtardır. Kapı ile kaynak arasına eşik geriliminin üzerinde bir gerilim uyguladığınızda kanal açılır ve akım, iletim direnci kadar az gerilim düşümüyle akar. Bu direnç sıcaklıkla artar; tipik olarak her on santigrat derecede yüzde altı ile yedi yükselir. Örneğin beş miliohm dirençli bir MOSFET’ten yirmi amper geçerse iletim kaybı iki watt olur. Kapı gerilimi yükselirken geri besleme kapasitesi nedeniyle Miller platosu görülür. Giriş kapasitesi, çıkış kapasitesi ve toplam kapı yükü, sürme akımını ve anahtarlama hızını belirler. Yüz voltun altındaki uygulamalarda MOSFET rakipsizdir. Kanal direnci ile kapasite arasındaki denge, çip tasarımının temel ödünleşimidir.',
    },
    {
      id: 'ch01-s3',
      title: 'IGBT ve Tristör',
      narration: 'Gerilim ve akım büyüdükçe MOSFET’in dirençli kanalı pahalılaşır. IGBT, girişte bir MOSFET yapısıyla çıkışta bipolar bir transistörü birleştirir: kapı gerilimiyle kolayca sürülür, iletimde ise bipolar taşıyıcı yoğunluğu sayesinde yüzlerce amper yüksek gerilimde taşınır. Bedeli, doyma gerilimi ve kapanırken sönen kuyruk akımıdır; bu yüzden IGBT’ler birkaç kilohertzden yirmi kilohertze kadar verimlidir. Tristör ise dört katmanlı bir kilittir: kapı darbesiyle iletmeye başlar, akım sıfıra inene kadar açık kalır. Şebeke komütasyonlu HVDC vanaları ve büyük endüksiyon fırınları hâlâ tristörle çalışır. Tristörün avantajı, çok yüksek gerilim ve akımda düşük iletim kaybıdır.',
    },
    {
      id: 'ch01-s4',
      title: 'SiC ve GaN: Geniş Bant Aralığı',
      narration: 'Silisyumun bant aralığı yaklaşık bir virgül on iki elektronvolttur. Silisyum karbürde bu değer üç virgül iki altı, galyum nitrürde üç virgül dört elektronvolttur. Geniş bant aralığı, malzemenin on kat daha yüksek elektrik alanına dayanmasını sağlar; aynı gerilim için sürüklenme bölgesi on kat incelir, direnç ve kapasite düşer. SiC MOSFET’ler bin iki yüz ila bin yedi yüz volt sınıfında elektrikli araç çekiş inverterlerinde ve şarj istasyonlarında kullanılır. GaN HEMT’ler ise altı yüz elli voltun altında, megahertz mertebesinde anahtarlama frekansıyla veri merkezi güç kaynaklarında ve adaptörlerde öne çıkar. Zorluklar: kapı sürme hassasiyeti, hızlı kenarların doğurduğu EMI ve maliyettir. Malzeme kazancı, doğru sürücü ve yerleşimle birleşmeden sisteme yansımaz.',
    },
    {
      id: 'ch01-s5',
      title: 'Sürme, Ölü Zaman ve Koruma',
      narration: 'Bir güç anahtarı ancak doğru sürülürse vaat ettiğini verir. Kapı sürücüsü, MOSFET’in kapı yükünü kısa sürede şarj edecek akımı sağlar; örneğin altmış nanokülomluk bir kapı yükünü elli nanosaniyede yüklemek için bir amperin üzerinde tepe akım gerekir. Şebekeden yalıtılmış devrelerde sürücü galvanik yalıtım da sağlar. Yarım köprü kolunda iki anahtarın aynı anda iletime geçmesi kısa devre demektir; buna shoot-through denir ve ölü zaman eklenerek önlenir. Aşırı akımda ise desatrasyon algılaması anahtarı mikrosaniyeler içinde kapatır. Yavaş kapı direnci kayıpları, hızlı kapı direnci ise gerilim salınımlarını artırır. Sürücü tasarımı bir denge sanatıdır. Koruma ve sürme birlikte tasarlandığında anahtarın ömrü uzar.',
    },
  ],
  quiz: [
    {
      q: 'İletim direnci 4 mΩ olan bir MOSFET’ten sürekli 25 A akıyor. Yaklaşık iletim kaybı ne kadardır?',
      options: [
        '0,1 W',
        '2,5 W',
        '25 W',
        '100 W',
      ],
      answer: 1,
      explain: 'İletimde anahtar yaklaşık bir direnç gibi davranır: P = I² · R_DS(on) = 25² × 0,004 = 625 × 0,004 = 2,5 W. Bu kayıp anahtarın sıcaklığını yükseltir; R_DS(on) sıcaklıkla arttığı için gerçek kayıp daha da büyüyebilir.',
    },
    {
      q: '1200 V, 400 A’lık bir traksiyon inverterinde SiC MOSFET yerine IGBT kullanmanın tipik sonucu nedir?',
      options: [
        'Aynı akımda daha yüksek doyma gerilimi ve kuyruk akımı nedeniyle daha yüksek iletim ve anahtarlama kaybı',
        'Daha düşük gerilim düşümü ve sınırsız anahtarlama frekansı',
        'Kapı sürücüsüne hiç ihtiyaç kalmaması',
        'Anahtarın çift kutuplu olması nedeniyle akımın kendiliğinden kesilmesi',
      ],
      answer: 0,
      explain: 'IGBT, yüksek gerilimde bipolar iletim sayesinde makul bir doyma gerilimine sahiptir; ancak V_CE(sat) sıfır değildir, kapanırken kuyruk akımı akıtır ve anahtarlama hızı SiC MOSFET’e göre sınırlıdır. Bu yüzden IGBT tipik olarak birkaç ila yirmi kilohertz bandında tercih edilir.',
    },
  ],
};
