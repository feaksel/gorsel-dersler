export default {
  id: 8,
  number: '08',
  label: 'ISI & GÜÇ',
  title: 'Isı ve Güç Elektroniği Yerleşimi',
  subtitle: 'Kayıp her watt ısıya döner. Termal dirençten creepage’e, snubber’dan termal via’ya: güç elektroniğinin fiziksel disiplini.',
  accent: '#fb923c',
  accent2: '#fb7185',
  lab: null,
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Isı Nereye Gider? Termal Direnç',
      narration: `Her elektronik bileşen, üzerinden geçen akımın ve gerilim düşümünün çarpımı kadar ısı üretir. Bu ısı, yonganın birleşim noktasından başlayıp kılıf, lehim, PCB ve çevre havasına doğru bir sıcaklık farkı yaratarak akar. Isı akışına gösterilen dirence termal direnç denir ve elektrikteki Ohm yasasına benzer: sıcaklık farkı, güç çarpı termal dirençtir. Bir paket veri sayfasında birleşimden ortama termal direnç, yani teta j a, Kelvin bölü watt cinsinden verilir. Ortam sıcaklığı elli derece ve kayıp güç iki watt ise teta j a yirmi beş Kelvin bölü watt olan bir yonganın birleşim sıcaklığı yüz dereceye çıkar. Tasarımcı bu zinciri kısaltmak için bakır alan, termal via ve soğutucu kullanır.`,
    },
    {
      id: 'ch08-s2',
      title: 'Bakır Alan ve Termal Via’lar',
      narration: `PCB'nin kendisi bir soğutucudur; yeter ki bakırı doğru kullanın. Bir yonganın altındaki geniş bakır alan, ısıyı çevreye yayan bir kanatçık gibi çalışır. Ancak üst katmandaki ısıyı alt katmanlara ve toprak düzlemine taşımak için termal via dizileri gerekir. Bir via'nın ısı direnci, bakır cidarının kesit alanına ve via uzunluğuna bağlıdır; uzunluk bölü iletkenlik çarpı alan formülüyle hesaplanır. Örneğin 0,3 milimetre delik çapı, 25 mikron bakır kaplama ve 1,6 milimetre kalınlıkta tek bir via yaklaşık yüz yetmiş altı Kelvin bölü watt direnç gösterir; dokuz via paralel bağlandığında bu değer yirmi Kelvin bölü watt civarına iner. Termal via'lar elektriksel via'lardan farklı olarak genellikle lehim emmeyi önlemek için tentelenir veya dolgulanır.`,
    },
    {
      id: 'ch08-s3',
      title: 'Creepage, Clearance ve İzolasyon',
      narration: `Yüksek gerilim taşıyan bir kartta iki iletken arasındaki mesafe, yalnızca kıvılcım atlamaması için değil, yüzeyde zamanla oluşan iz iletkenliği için de önemlidir. Hava üzerinden en kısa mesafeye clearance, yani açıklık denir; yalıtkan yüzeyi boyunca ölçülen en kısa yola ise creepage, yani sıvama yolu denir. Creepage genellikle clearance'tan büyüktür; çünkü toz, nem ve parmak izi yüzeyde iletken bir yol oluşturabilir. Gerekli mesafeler çalışma gerilimine, kirlilik derecesine, malzeme grubuna ve temel ya da takviyeli izolasyon ayrımına göre standart tablolardan okunur. Örneğin şebeke gerilimli bir bölgede iki taraf arasına yalıtım için kart üzerinde hava yarığı açmak, creepage yolunu uzatmanın etkili bir yoludur. İzolasyon bariyeri tasarımı, güvenlik sertifikasyonunun ilk kapısıdır.`,
    },
    {
      id: 'ch08-s4',
      title: 'Snubber ve Anahtarlama Ringingi',
      narration: `Bir MOSFET veya IGBT her açılıp kapandığında, devredeki parazitik endüktans ile anahtarın çıkış kapasitansı arasında yüksek frekanslı bir salınım başlar. Anahtarlama düğümündeki gerilim sıçraması, endüktans çarpı akım değişim hızı kadar bir aşırı gerilim yaratır; buna ringing denir. Ringing hem EMI üretir hem de anahtarı ve sürücüyü yorar. En yaygın çözüm, anahtarın iki ucu arasına yerleştirilen RC snubber'dır: direnç salınımın enerjisini söndürür, kondansatör ise gerilim yükselme hızını sınırlar. Değerler devre parazitikleri ölçülerek belirlenir; yanlış seçilen snubber kayıp gücü artırır. Ayrıca geçiş kapısı direnci anahtarlama hızını yavaşlatır, kelvin kaynak bağlantısı ise sürücü döngüsünü güç döngüsünden ayırır. İyi bir güç layout'u, ısıyı ve gürültüyü aynı anda yönetir.`,
    },
  ],
  quiz: [
    {
      q: 'Ortam sıcaklığı 50 °C, kayıp güç 2 W ve birleşimden ortama termal direnç 25 K/W ise birleşim sıcaklığı kaç °C olur?',
      options: ['75 °C', '100 °C', '125 °C', '150 °C'],
      answer: 1,
      explain: 'T_j = T_a + P·θ_ja = 50 + 2 × 25 = 100 °C. Tasarımda birleşim sıcaklığı, veri sayfasındaki üst sınırın (sıklıkla 125–150 °C) güvenli altında kalmalıdır.',
    },
    {
      q: 'Creepage (sıvama yolu) ile clearance (açıklık) arasındaki fark hangi seçenekte doğru açıklanmıştır?',
      options: [
        'İkisi de aynı mesafedir; yalnızca farklı dillerde adlandırılır.',
        'Clearance havadaki en kısa mesafedir; creepage yalıtkan yüzeyi boyunca ölçülen en kısa yoldur ve genellikle daha büyüktür.',
        'Clearance yüzey boyuncadır; creepage havadaki mesafedir.',
        'Creepage yalnızca bakır kalınlığını ifade eder.',
      ],
      answer: 1,
      explain: 'Clearance iki iletken arasındaki hava mesafesidir; creepage yalıtkan yüzey boyunca alınan yoldur. Yüzeydeki nem ve kirlilik nedeniyle creepage çoğu zaman daha büyük seçilir.',
    },
  ],
};
