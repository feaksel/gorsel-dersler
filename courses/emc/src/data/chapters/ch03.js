export default {
  id: 3,
  number: '03',
  label: 'TOPRAK & BONDING',
  title: 'Topraklama ve Bonding',
  subtitle: 'Toprak sonsuz bir çukur değildir; frekansa bağlı empedansı olan bir dönüş yoludur. Yıldız, çok nokta ve hibrit topraklama, ground loop ve düşük endüktanslı bonding.',
  accent: '#ff6b6b',
  accent2: '#ffb347',
  lab: 'looparea',
  labLabel: 'Döngü Alanı & Kablo Yerleşimi',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Toprak Ne Demek?',
      narration: `Toprak kelimesi en çok yanlış anlaşılan kavramlardan biridir. Aslında üç ayrı şeyden söz ederiz: elektrik güvenliği için koruma toprağı, devrelerin gerilim referansı olan sinyal toprağı ve mekanik yapıyı oluşturan şasi ya da gövde toprağı. Hiçbiri sihirli biçimde sıfır volt değildir. Bir iletkenin toprağa bağlanmış olması, üzerinde gerilim düşmeyeceği anlamına gelmez; çünkü her iletkenin endüktansı ve direnci vardır. Yüksek frekansta toprak bağlantısının empedansı çoğunlukla endüktif hale gelir ve akım en kısa, en geniş yüzeyden dönmek ister. Bu yüzden topraklamayı bir nokta değil, tasarlanmış bir dönüş yolu olarak düşünmeliyiz. Sahada toprak direnci ölçülürken doğru frekansı seçmek gerekir; elli hertzde düşük görünen bir bağlantı, megahertzde onlarca ohm empedans gösterebilir.`,
    },
    {
      id: 'ch03-s2',
      title: 'Yıldız, Çok Nokta, Hibrit',
      narration: `Düşük frekanslarda, yani kabaca otuz kilohertzin altında, tek noktalı yıldız topraklama avantajlıdır: her devrenin dönüş akımı ayrı bir iletkenle tek bir referans noktasına gelir ve iki devre aynı toprak iletkenini paylaşmadığı için ortak empedans kuplajı oluşmaz. Ses devrelerinde duyulan uğultunun çoğu bu paylaşılan dönüşten doğar. Yüksek frekansta ise yıldız bağlantının uzun ince telleri endüktans yüzünden yüksek empedans gösterir. Bu bölgede çok noktalı topraklama, yani her devrenin en yakın noktadan geniş bir şasi düzlemine bağlanması tercih edilir. Hibrit yaklaşım ikisini birleştirir: düşük frekans için yıldız referans, yüksek frekans için şasiye çok noktalı bağlantı.`,
    },
    {
      id: 'ch03-s3',
      title: 'Toprak Döngüsü (Ground Loop)',
      narration: `İki cihaz farklı noktalardan toprağa bağlandığında, aralarındaki toprak iletkeni ve sinyal kablosu bir halka oluşturur. Değişen bir manyetik alan bu halkanın içinden geçtiğinde Faraday yasasına göre bir gerilim endüklenir: V eşittir eksi d phi bölü dt. Elli hertzlik şebeke akımları bu halkada milivolt düzeyinde uğultu üretebilir; bu da mikrovolt düzeyindeki sensör sinyallerinin yanında devasa kalır. Çözümler halkayı küçültmek, yıldız topraklama veya izolasyon kullanmak, sinyali diferansiyel olarak taşımak, ortak mod şok bobini eklemek ve ekranı doğru sonlandırmaktır. Toprak döngüsünü kesmek güvenlik toprağını kesmek değildir; sinyal referansını ayırmaktır. Toprak döngüsünü teşhis etmenin basit bir yolu, şüpheli kabloyu bir akım transformatöründen geçirip elli hertz ve harmoniklerindeki akımı izlemektir; akım toprak iletkeninden akıyorsa döngü vardır.`,
    },
    {
      id: 'ch03-s4',
      title: 'Bonding: Düşük Empedanslı Bağlantı',
      narration: `Bonding, metal kütleler arasında düşük empedanslı, kalıcı bir elektriksel bağlantı kurmaktır. Amaç tüm şasinin aynı potansiyele gelmesini sağlamak ve dönüş akımlarına geniş, kısa bir yol sunmaktır. Burada belirleyici olan dirençten çok endüktanstır: ince ve uzun bir telin endüktansı yaklaşık milimetre başına bir nanohenriye yaklaşır. Yüz milimetrelik bir tel yüz megahertzde yaklaşık atmış üç ohm empedans gösterir; oysa geniş ve kısa bir örgülü şerit bunun çok altındadır. Bu yüzden kablo ekranı gövdeye damlama teliyle değil, üç yüz altmış derece sarılan bir kelepçeyle bağlanır. Boyalı yüzeyler kazınır, cıvatalar sıkılanır ve bağlantılar korozyona karşı korunur.`,
    },
    {
      id: 'ch03-s5',
      title: 'Döngü Alanı: Sessiz Anteni Küçültmek',
      narration: `Bir devrede gidiş ve dönüş akımı arasındaki mesafe, farkında olmadan bir halka anteni çizer. Bu halkadan geçen değişen manyetik alan gerilim endükler; halkadan akan akım da aynı halkadan manyetik alan yayar. Işıma verimi frekansın karesi ve halka alanıyla doğru orantılıdır. Bu yüzden döngü alanını yarıya indirmek, aynı akım ve frekansta ışımayı altı desibel azaltır. Pratikte bunun anlamı şudur: sinyal iletkenini dönüş iletkeninin hemen yanından götürün, çift burgu kullanın, düzlem üzerinden atlayan izlerden kaçının ve kablo demetlerini kapatın. Dönüş yolunu bilmek, sorunun yarısını çözmektir. Aynı mantıkla baskı devrede bir iz ile altındaki toprak düzlemi arasındaki mesafe de halkayı belirler; bu yüzden yüksek hızlı izler ince dielektrikle düzleme yakın yürütülür.`,
    },
  ],
  quiz: [
    {
      q: 'Bir ses sisteminde 50 Hz uğultunun kaynağı olarak iki cihaz arasındaki toprak döngüsü gösteriliyor. Aşağıdakilerden hangisi bu döngüyü kesmeye yönelik doğru bir çözümdür?',
      options: [
        'Güvenlik toprağını tamamen sökmek',
        'Sinyali diferansiyel olarak taşımak veya yıldız topraklama kullanmak',
        'Sinyal kablosunu daha uzun ve daha kalın seçmek',
        'Şasi bağlantılarını boyayarak yalıtmak',
      ],
      answer: 1,
      explain: 'Diferansiyel taşıma, ortak moddaki toprak gürültüsünü reddeder; yıldız topraklama ise ortak dönüş iletkenini ayırarak halkayı açar. Güvenlik toprağını kaldırmak hem tehlikelidir hem de yeni bir güvenlik sorunu yaratır.',
    },
    {
      q: 'Yüksek frekanslı (RF) bağlantılarda bonding için geniş, kısa ve örgülü bir şerit kullanılmasının nedeni nedir?',
      options: [
        'Estetik görünmesi ve daha hafif olması',
        'Yüksek frekansta bağlantı empedansını direnç değil endüktans belirlediği için endüktansı küçültmesi',
        'Yalnızca doğru akım taşıyabilmesi',
        'Isı iletkenliğinin daha yüksek olması',
      ],
      answer: 1,
      explain: 'İnce uzun bir telin endüktansı yaklaşık 1 nH/mm’dir; 100 mm’de 100 nH, 100 MHz’de yaklaşık 63 Ω empedans demektir. Geniş ve kısa şerit/örgü, akımın geniş yüzeyden akmasını sağlayarak endüktansı ve dolayısıyla RF empedansını düşürür.',
    },
  ],
};
