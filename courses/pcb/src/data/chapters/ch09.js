export default {
  id: 9,
  number: '09',
  label: 'ÜRETİM',
  title: 'DFM, DFA ve Üretim Çıktıları',
  subtitle: 'Tasarımın fabrikada hayatta kalması: üretilebilirlik kurallarından Gerber dosyalarına, BOM’dan dizgi koordinatlarına.',
  accent: '#a3e635',
  accent2: '#5ad7e8',
  lab: 'drc',
  labLabel: 'DRC/DFM Kural Denetçisi',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'DFM: Üretilebilir Tasarım',
      narration: `Bir kart bilgisayarda kusursuz görünebilir; önemli olan fabrikanın onu sorunsuz üretebilmesidir. Üretilebilir tasarım, kısaca DFM, iz genişliği ve boşlukları, via çapı ve halka genişliğini, delikler arası mesafeyi ve lehim maskesi açıklıklarını üreticinin yeteneklerine uydurmak demektir. Örneğin çok ince bir halka genişliği matkap kaymasıyla kopabilir; iki pad arasında kalan çok ince maske şeridi ise pullanıp lehim köprüsüne yol açar. Silkscreen baskısı asla açık pedlerin üzerine binmemelidir; aksi hâlde lehimsiz veya kirli birleşim oluşur. Bakır izlerin dal kısımları, yani dead copper, antenden farksızdır ve temizlenmelidir. DFM kontrolü, DRC hatalarının ötesine geçip üreticinin fiziksel kimyasını ve toleranslarını düşünmeyi gerektirir.`,
    },
    {
      id: 'ch09-s2',
      title: 'DFA: Monte Edilebilirlik ve Panel',
      narration: `Bir kartın üretilmesi yeterli değildir; üzerine bileşenlerin de hızlı ve hatasız dizilmesi gerekir. Monte edilebilirlik için tasarım, kısaca DFA, dizgi makinesinin ihtiyaç duyduğu referans noktaları sağlar. Kartın en az iki köşesine global fiducial, yani optik hizalama işareti konur; ince aralıklı BGA ve QFN kılıfların yakınına ise yerel fiducial'lar eklenir. Bileşenler arasındaki boşluk, lehim pastası şablonunun uygulanabilmesi ve sıcak hava ile yeniden işlenebilmesi için yeterli olmalıdır. Kartlar tek tek üretilmez; V-score veya kırılabilir bağlantı köprüleriyle panele dizilir. Panel tasarımında kenar boşluğu, taşıma bölgeleri ve her kartta tekrar eden fiducial'lar düşünülür. Kutupsuz görünen bazı bileşenler bile polarite işaretiyle işaretlenir; dizgi hatası çoğu zaman ilk testte yakalanır.`,
    },
    {
      id: 'ch09-s3',
      title: 'Gerber, ODB++ ve Üretim Dosyaları',
      narration: `Fabrika sizin çiziminizi değil, üretim dosyalarınızı görür. En yaygın format Gerber'dir; her katman ayrı bir dosya olarak gönderilir: üst bakır, alt bakır, iç katmanlar, lehim maskesi, silkscreen, lehim pastası ve kart kenarı. Delikler ise Excellon formatındaki matkap dosyasıyla tanımlanır: her delik çapı için ayrı alet ve koordinat listesi. Modern iş akışında Gerber X2 veya ODB++ gibi paket formatları, katmanın işlevini, stackup bilgisini ve net isimlerini de taşıyarak yorum hatalarını azaltır. Gönderimden önce dosyalar bağımsız bir görüntüleyicide açılıp katman hizaları, ayna görüntüsü, eksik maske açıklıkları ve delik çapları kontrol edilir. Bir fabrika CAM mühendisi sizin yerinize tasarım yapmaz; yalnızca dosyalarınızı yorumlar.`,
    },
    {
      id: 'ch09-s4',
      title: 'BOM, CPL ve Sipariş Paketi',
      narration: `Profesyonel bir üretim siparişi birkaç dosyadan oluşur ve her biri ayrı bir sorumluluk taşır. Malzeme listesi BOM, her referans için değer, kılıf, üretici parça numarası ve adedi listeler; alternatif parçalar ve montaj edilmeyecek bileşenler açıkça işaretlenir. Dizgi koordinat dosyası CPL, her bileşenin yatay ve düşey konumunu, dönüş açısını ve üst ya da alt yüzeyde olduğunu söyler. Bunlara stackup dosyası, delik toleransları, yüzey kaplama tercihi, empedans raporu ve kalite sınıfı eşlik eder. Kalite sınıfı IPC sınıf iki veya üç gibi bir seviyeyle belirtilir; sınıf üç, yüksek güvenilirlikli havacılık ve tıbbi ürünler için kabul kriterlerini sıkılaştırır. Sipariş paketinin eksiksizliği, ilk üretimde ortaya çıkacak sürprizleri en aza indirir.`,
    },
  ],
  quiz: [
    {
      q: 'Silkscreen (ipek baskı) katmanındaki bir yazının açık SMD pedin üzerine binmesi neden istenmez?',
      options: [
        'Yazı rengi bakırın empedansını değiştirir',
        'Mürekkep lehimlenebilir yüzeyi kirleterek zayıf veya kopuk lehim birleşimine yol açabilir',
        'Silkscreen bakırı aşındırır',
        'Yalnızca estetik bir sorundur, işlevsel etkisi yoktur',
      ],
      answer: 1,
      explain: 'İpek baskı mürekkebi lehim pastası ve lehimlenebilirlik üzerinde kalıntı bırakır; bu da ıslanmayı engelleyerek soğuk veya kopuk lehime neden olabilir.',
    },
    {
      q: 'Dizgi (pick-and-place) makinesinin kart üzerindeki bileşenleri doğru hizalaması için kullanılan optik referans işaretine ne denir?',
      options: ['Test noktası (TP)', 'Fiducial', 'Via', 'Keepout'],
      answer: 1,
      explain: 'Fiducial, dizgi makinesinin kamerasının kartın konumunu ve dönüşünü hesaplamasını sağlayan küçük bakır + maske açıklığı hedefleridir; genellikle en az iki global ve gerekiyorsa yerel fiducial kullanılır.',
    },
  ],
};
