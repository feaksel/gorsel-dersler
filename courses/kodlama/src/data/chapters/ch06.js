export default {
  id: 6,
  number: '06',
  label: 'YİNELEMELİ',
  title: 'Turbo Kodlar',
  subtitle: 'İki basit kodlayıcının arasında gezinen yumuşak bilgi: 1993’te Shannon sınırına yaklaşan ilk pratik kod.',
  accent: '#fb7185',
  accent2: '#fbbf24',
  lab: null,
  scenes: [
    {
      id: 'ch06-s1',
      title: '1993: Sınırın Kapısı Aralanıyor',
      narration: `Seksenli yılların sonunda uzmanlar, iyi kodların pratikte Shannon sınırından hâlâ birkaç desibel uzakta kalacağına inanıyordu. Sonra 1993'te Claude Berrou, Alain Glavieux ve Punya Thitimajshima, Cenevre'de düzenlenen IEEE Uluslararası Haberleşme Konferansı'nda turbo kodları tanıttı. Bildirinin başlığı iddialıydı: Shannon sınırına yakın hata düzeltmeli kodlar. Yöntem iki basit kodlayıcının bir araya getirilmesinden oluşuyordu; ama sonuç, o güne kadar görülmemiş bir performanstı. Altmış dört bin bitlik bloklarla yarım oranlı turbo kod, on üzeri eksi beşlik bit hata oranına sıfır virgül yedi desibelde ulaşıyordu. Bu, yarım oranlı ikili modülasyonun sınırına yalnızca yarım desibelin biraz üzerinde bir mesafeydi. Kodlama dünyası bir gecede değişti.`,
    },
    {
      id: 'ch06-s2',
      title: 'Paralel Birleştirme ve İki RSC',
      narration: `Turbo kodlayıcı, aynı mesajı iki farklı düzenden geçiren iki özdeş ve basit kodlayıcıdan oluşur. Her biri, sekiz durumlu, geri beslemeli ve sistemli bir evrişimli kodlayıcıdır; geri besleme, birinci ileri beslemeli çıkışı girişe geri ekleyerek kodu sonsuz dürtü yanıtlı yapar. Birinci kodlayıcı bitleri geldiği sırayla işler; ikincisinden önce araya bir serpiştirici girer ve bitlerin sırasını uzun bir blok boyunca karıştırır. İkinci kodlayıcı da karışık sırayı işler. Çıkışta bir sistemli veri, bir birinci parite, bir de ikinci parite dizisi olur: doğal oran üçte birdir. Bunun yarısını delerek yarım oran elde edilir. Serpiştirici sayesinde iki kodlayıcının zayıf noktaları çakışmaz; kod, uzun ve rastgele görünümlü bir blok koduna dönüşür.`,
    },
    {
      id: 'ch06-s3',
      title: 'BCJR ve Yumuşak Bilgi Alışverişi',
      narration: `Turbo kodun kalbi çözücü tarafındadır. İki kafes çözücü sırayla çalışır. Her biri BCJR adı verilen, yani ileri ve geri olasılık hesabını yapan bir yumuşak giriş yumuşak çıkış algoritmasını kullanır: ileri yönlü alfa, geri yönlü beta ve dal ölçüsü gama hesaplarıyla her bitin bir olma olasılığı çıkarılır. Çözücü, kendi girişinden gelen bilgilerle parite bitlerinin taşıdığı yeni bilgiyi ayırmaya özen gösterir; ayırdığı bu dışsal bilgiyi serpiştirici üzerinden öteki çözücüye yollar. İkinci çözücü de kendi dışsal bilgisini birinciye geri gönderir. Papatya falı gibi başlayan bu yineleme birkaç turda kendiliğinden bir çığ gibi hataları siler; kodun adı da bu geri beslemeli turbo döngüsünden gelir.`,
    },
    {
      id: 'ch06-s4',
      title: 'Turbo Kazancı, Bedeli ve Mirası',
      narration: `Turbo kodların kazancı çarpıcıdır ama bedelsiz değildir. Yinelemeli çözümleme, her geçişte bütün bloğu yeniden işlediği için gecikme ve işlem yükü getirir; tipik olarak altı sekiz yineleme yeterlidir. Blok çok uzun olursa yineleme sayısı ve bellek büyür, çok kısa olursa da serbest mesafesi düşer. Ayrıca yüksek sinyal gürültü oranlarında düşük ağırlıklı kelimelerden kaynaklanan bir hata tabanı görülebilir. Bütün bu sınırlara rağmen turbo kodlar üçüncü nesil cep telefonlarında, LTE'nin bütün veri kanallarında, sayısal uydu yayıncılığında ve derin uzay standartlarında yıllarca kullanıldı. 5G NR'de veri için LDPC, kontrol için Polar seçildi; ama turbo kodların yumuşak bilgi alışverişi fikri modern alıcıların hepsinde yaşamaya devam ediyor.`,
    },
  ],
  quiz: [
    {
      q: 'Turbo kodlayıcıda serpiştiricinin (interleaver) temel görevi nedir?',
      options: [
        'Kod oranını yarıya indirerek parite bitlerini azaltmak.',
        'İki bileşen kodlayıcının zayıf noktalarını birbirinden ayırıp hataları seyrelterek uzun ve rastgele görünümlü bir kod oluşturmak.',
        'Kanal gürültüsünü fiziksel olarak azaltmak.',
        'Serbest mesafeyi her zaman sınırsız yapmak.',
      ],
      answer: 1,
      explain: 'Serpiştirici, bitlerin sırasını blok boyunca karıştırır; iki RSC bileşeninin düşük ağırlıklı girdileri aynı anda tetiklemesini engeller ve birlikte düşük ağırlıklı kod kelimeleri üretmeyi zorlaştırır.',
    },
    {
      q: 'Turbo kodların çözümünde bileşen çözücüler arasında el değiştiren bilgiye ne ad verilir?',
      options: ['Dışsal (extrinsic) bilgi', 'Kanal kapasitesi', 'Parite katsayısı', 'Sembol enerjisi'],
      answer: 0,
      explain: 'Her SISO çözücü kendi önsel (a priori) girdisi ile parite bitlerinden elde ettiği yeni bilgiyi ayırır: bu dışsal bilgidir. Öteki çözücüye önsel bilgi olarak iletilir; böylece bilgi yinelemeli olarak zenginleşir.',
    },
  ],
};
