export default {
  id: 4,
  number: '04',
  label: 'DÖNÜŞ YOLU',
  title: 'Dönüş Yolları ve Toprak',
  subtitle: 'Akım daima bir çevrim kapatır: sinyal nereden giderse, dönüşü de oradan gelmek zorundadır. Ve yüksek frekansta dönüş, en kısa yolu değil en küçük endüktansı seçer.',
  accent: '#34d399',
  accent2: '#a3e635',
  lab: 'returnpath',
  labLabel: 'Dönüş Yolu & Via',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Akım Nereden Döner?',
      narration: `Bir izi incelerken çoğu kişi yalnızca sinyalin gittiği yolu görür; oysa akım her zaman bir çevrim kapatır. Sürücüden çıkan akım yüke ulaşır ve kaynağa geri dönmek zorundadır. Alçak frekansta dönüş akımı en düşük dirençli yolu seçer; bu yüzden toprak düzleminde dağılarak ilerler. Yüksek frekansta ise en düşük endüktanslı yol kazanır ve dönüş akımı doğrudan sinyal izinin altındaki referans düzleminde, izin hemen altından akar. Çünkü bu yol en küçük çevrim alanını oluşturur; alan küçüldükçe endüktans ve yayılan gürültü azalır. Tasarımcının işi, sinyal izinin altında kesintisiz bir referans düzlemi tutmaktır. Bu ilkeyi anlamak, dönüş yolu tasarımının neden empedans kadar önemli olduğunu açıklar.`,
    },
    {
      id: 'ch04-s2',
      title: 'Split Plane: Yarığı Geçmek',
      narration: `Toprak düzlemini ikiye bölen bir yarık, dijital ve analog bölgeleri ayırmak için masum görünür; ama o yarığın üzerinden geçen her hızlı sinyal için tuzaktır. Dönüş akımı izin altından devam edemez, yarığın ucuna kadar gidip etrafını dolaşmak zorunda kalır. Çevrim alanı bir anda büyür; endüktans artar, sinyal kenarları bozulur ve yarık kenarları bir anten gibi ışıma yapmaya başlar. Ayrıca iki düzlem arasındaki potansiyel farkı da gürültüyü bir bölgeden diğerine taşır. Çözüm, hızlı sinyali yarığın üzerinden geçirmemek ya da dönüş yolunu hemen yakınında bir köprü kondansatörü veya dikiş via'larıyla kapatmaktır. Toprak düzlemi bölünebilir; ama altından geçen dönüş yolu asla bölünmemelidir.`,
    },
    {
      id: 'ch04-s3',
      title: 'Via Geçişi ve Dönüş Via’sı',
      narration: `Sinyal bir viasıyla üst katmandan alt katmana indiğinde, dönüş akımı da referans düzleminden diğerine geçmek zorundadır. Eğer iki düzlem aynı nete aitse, sinyal viasının hemen yanına yerleştirilen bir dönüş viası bu geçişi kolaylaştırır. Aksi hâlde akım en yakın bağlantı noktasına, örneğin bir decoupling kondansatörüne veya kartın ucundaki bir bağlantıya kadar dolaşır; aradaki mesafe çevrim alanını ve endüktansı büyütür. yüksek hızlı diferansiyel çiftlerde her sinyal viasının yanına toprak viası koymak standart bir alışkanlıktır. Katman geçişi aynı zamanda empedans süreksizliği yaratır: via'nın padleri ve anti-pad boşluğu kapasitans ve endüktans ekler. Bu yüzden yüksek hızda via sayısı minimumda tutulur ve dönüş yolu asla yalnız bırakılmaz.`,
    },
    {
      id: 'ch04-s4',
      title: 'Ground Loop ve Yıldız Toprak Efsanesi',
      narration: `İki cihaz veya iki bölüm arasında birden fazla toprak yolu varsa, aralarında bir çevrim oluşur. Bu çevrimden geçen değişken manyetik akı, Faraday yasasıyla bir gürültü gerilimi endükler; buna ground loop denir. Ses sistemlerindeki uğultu, sensör ölçümlerindeki kayma çoğu zaman bu çevrimden gelir. Eski alışkanlık her alt sistemi yıldız noktasında birleştirmekti; ancak yüksek frekansta ince bir yıldız teli yüksek endüktans demektir. Modern PCB'de doğru cevap çoğu zaman kesintisiz, düşük endüktanslı bir toprak düzlemidir. Düzlem üzerinde akım kendi en küçük çevrim yolunu bulur; hassas analog ve gürültülü dijital bölümleri ise tek noktada bağlamak yerine yerleşimle ve dönüş yollarını ayırarak yönetmek gerekir.`,
    },
  ],
  quiz: [
    {
      q: 'Yüksek frekanslı bir sinyal izinin dönüş akımı neden doğrudan izin altındaki referans düzleminden akar?',
      options: [
        'Toprak düzleminin direnci her yerde sıfır olduğu için',
        'Bu yolun en küçük çevrim alanını, dolayısıyla en düşük endüktansı oluşturması nedeniyle',
        'Dönüş akımı yalnızca sinyal izinin içinden geçebildiği için',
        'Yüksek frekansta akım toprak düzlemine hiç girmez',
      ],
      answer: 1,
      explain: 'Yüksek frekansta endüktif empedans direncin önüne geçer. Akım, izin hemen altından dönerek en küçük akı çevrimini seçer; bu da en düşük endüktansı verir.',
    },
    {
      q: 'Toprak düzlemindeki bir yarığın (split) üzerinden hızlı bir sinyal geçirilirse ne olur?',
      options: [
        'Dönüş akımı yarığın etrafını dolaşmak zorunda kalır; çevrim alanı, endüktans ve yayılan emisyon artar.',
        'Sinyal yarıkta otomatik olarak yansır ve hiçbir gürültü oluşmaz.',
        'Yarık yalnızca DC akımı etkiler, yüksek hızlı sinyali etkilemez.',
        'İz empedansı tam olarak 50 Ω’da sabit kalır.',
      ],
      answer: 0,
      explain: 'Kesintisiz dönüş yolu kalmadığında akım yarığın ucuna gidip dolaşır. Büyüyen çevrim alanı endüktansı ve EMI’yi artırır, kenarları bozar.',
    },
  ],
};
