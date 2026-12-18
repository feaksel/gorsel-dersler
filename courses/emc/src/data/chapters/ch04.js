export default {
  id: 4,
  number: '04',
  label: 'EKRANLAMA',
  title: 'Ekranlama',
  subtitle: 'Faraday kafesinden gerçek kutulara: ekranlama etkinliği, deri derinliği, açıklık rezonansları, dikişler, ferritler ve ekran sonlandırma.',
  accent: '#e879f9',
  accent2: '#ffb347',
  lab: 'shielding',
  labLabel: 'Ekranlama Etkinliği & Açıklık Rezonansı',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Faraday Kafesi: İçeride Sıfır Alan mı?',
      narration: `Michael Faraday, on dokuzuncu yüzyılın otuzlu yıllarında yaptığı deneylerde iletken bir kafesin içine yerleştirdiği elektroskobun dışarıdaki yüklerden etkilenmediğini gösterdi. Bugün buna Faraday kafesi diyoruz. İletken yüzeydeki serbest elektronlar dış alana tepki vererek yeniden dağılır ve kafesin iç hacminde alanı büyük ölçüde sıfırlar. Ama gerçek bir kutu kusursuz değildir: havalandırma delikleri, kapı dikişleri, kablo girişleri ve ekranı delip geçen her iletken bu bütünlüğü bozar. Üstelik yalnızca elektrik alanı değil, düşük frekanslı manyetik alan da gövdeyi kolayca geçer. Yani ekranlama bir kutu almakla değil, bütünlüğü korumakla ilgilidir. Kafesin içindeki elektronik, kafesin kendi yükünü ve dışarıdaki statik alanı hissetmez; ancak kafesin içine giren güç ve haberleşme kabloları bu korumayı delip geçebilir.`,
    },
    {
      id: 'ch04-s2',
      title: 'Ekranlama Etkinliği (SE)',
      narration: `Bir ekranın başarımını ekranlama etkinliği ile ölçeriz: SE, ekran yokken ve varken ölçülen elektrik alanlarının oranının yirmi logaritma on katıdır. Yüksek frekansta bu etkinlik iki temel mekanizmadan gelir: yansıma ve soğurma. Soğurma, alanın iletkenin içine girerken deri derinliği denilen bir mesafede üstel olarak sönümlenmesidir. Bakırda deri derinliği yaklaşık altmış altı milimetre bölü frekansın kareköküdür; bir megahertzde sıfır virgül sıfır altı altı milimetre, yüz megahertzde onda birine düşer. Her deri derinliği yaklaşık sekiz virgül yedi desibel soğurma demektir. Yansıma ise düşük frekansta baskındır; manyetik alan için zayıftır. Yansıma kaybı, gelen dalganın empedansı ile metalin yüzey empedansı arasındaki orana bağlıdır; uzak alanda dalga empedansı frekansla arttıkça elektrik alan ekranlaması genellikle güçlenir.`,
    },
    {
      id: 'ch04-s3',
      title: 'Açıklıklar, Dikişler ve Rezonans',
      narration: `Bir ekranın en zayıf noktası genellikle en büyük açıklığıdır. Küçük bir delik ya da ince uzun bir yarık, gelen dalganın bir kısmını içeri sızdırır. Sızıntı, açıklığın en uzun boyutunun dalga boyuna oranıyla büyür; yaklaşık olarak λ bölü iki d'nin yirmi logaritması kadar bir zayıflama düşünülür. Açıklığın boyu yarım dalga boyuna ulaştığında yarık bir yuva antene dönüşür ve ekranlama etkinliği neredeyse sıfıra iner. Bir gigahertzde dalga boyu otuz santimetredir; beş santimetrelik bir yarık on beş santimetrelik yarım dalgaya hiç de uzak değildir. Aynı boyutta birden çok delik zayıflamayı delik sayısıyla daha da kötüleştirir. Çözüm, dikişleri iletken conta ile kapatmak, delikleri küçültmek ve havalandırmayı petek dalga kılavuzlarıyla yapmaktır.`,
    },
    {
      id: 'ch04-s4',
      title: 'Ferrit ve Ekran Sonlandırma',
      narration: `İyi bir ekran, doğru sonlandırılmadığında işe yaramaz. Kablo ekranı gövdeye yalnızca bir damlama teliyle bağlanırsa, bu telin endüktansı yüksek frekanslarda ekranı şasiye bağlamaz; içeriden akan ortak mod akım gövdeye geçemeden dışarı sızar. Doğru uygulama, ekranı konnektörün metal arka kabuğuna üç yüz altmış derece sarılan bir kelepçeyle bağlamaktır. Ekranlama etkinliği düşük frekansta iki uçtan topraklama, yüksek frekansta ise ekran boyunca her yerde kesintisiz şasi bağlantısı ister. Ferrit boncuk ve klipsler ise ekran değildir; kablo üzerindeki yüksek frekanslı ortak mod akıma dirençli empedans ekleyerek onu ısıya çevirir. Ferrit, ekranın tamamlayıcısıdır, yerine geçmez.`,
    },
  ],
  quiz: [
    {
      q: 'Bakır bir ekranda 1 MHz’deki deri derinliği yaklaşık 0,066 mm olduğuna göre 100 MHz’de yaklaşık kaç mm olur?',
      options: ['0,0066 mm', '0,066 mm', '0,66 mm', '6,6 mm'],
      answer: 0,
      explain: 'δ = 66 / √f(Hz) mm (bakır) ilişkisiyle frekans 100 kat artınca deri derinliği √100 = 10 kat azalır: 0,066 / 10 = 0,0066 mm. Yüksek frekansta alan iletkenin çok daha ince bir yüzey tabakasında hapsolur.',
    },
    {
      q: 'Bir metal kutunun kapağında 1 GHz’de (λ = 30 cm) boyu 15 cm’ye yaklaşan bir yarık varsa ne olur?',
      options: [
        'Ekranlama etkinliği artar, çünkü yarık alanı hapseder',
        'Yarık yarım dalga rezonansına yaklaşır ve yuva anten gibi davranarak ekranı büyük ölçüde etkisiz bırakır',
        'Yalnızca manyetik alan geçer, elektrik alan geçmez',
        'Yarık yalnızca 50 Hz’de sorun olur',
      ],
      answer: 1,
      explain: 'En uzun boyutu λ/2’ye ulaşan yarık bir yuva antene dönüşür; rezonansta ekranlama etkinliği neredeyse sıfıra düşer. Bu yüzden dikişler conta ile kapatılır ve havalandırma açıklıkları küçük tutulur.',
    },
  ],
};
