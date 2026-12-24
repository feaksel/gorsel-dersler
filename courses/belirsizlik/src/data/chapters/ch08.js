export default {
  id: 8,
  number: '08',
  label: 'KARARLI HÂL & İZ FİLTRELEME',
  title: 'Kararlı Hâl Takibi ve İz Filtreleme',
  subtitle: 'Sayısal türev felaketi, geçici yakınsama vs. kararlı hâl, Kalman kovaryans döngüsü ve Q/R manevra ikilemi.',
  accent: '#38bdf8',
  accent2: '#6ee7a8',
  lab: 'covariance',
  labLabel: '2B Kovaryans & CEP',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Gürültülü Konumdan Hız Hesaplamanın Felaketi',
      narration: `Bir hedefin hızını bulmak için iki ardışık konum ölçümünü çıkarıp zaman aralığına bölmek kulağa son derece masum gelir. Şimdi matematiğe bakalım: konum standart sapması otuz metre ve ölçümler arasında yarım saniye olsun. İki bağımsız ölçümün farkının standart sapması kök iki çarpı otuz, yani kırk iki virgül dört metredir. Bunu yarım saniyeye böldüğünüzde hız hatası saniyede tam seksen beş metre çıkar! Yani saatte üç yüz kilometrenin üzerinde bir hız saçılması! Üstelik örnekleme aralığını kısaltıp daha sık ölçüm aldıkça bu ham türev gürültüsü ters orantılı olarak daha da büyür. İşte bu yüzden gerçek hiçbir takip sistemi ham konum farkını doğrudan hız diye kullanmaz; zaman içinde çok sayıda ölçümü birleştiren bir iz filtresine ihtiyaç duyar.`,
    },
    {
      id: 'ch08-s2',
      title: 'Geçici Evre ve Kararlı Hâl (Steady-State)',
      narration: `Bir iz takip filtresi hedefi ilk kez yakaladığında elinde yalnızca bir iki tarama vardır; bu ilk saniyelerde konum ve özellikle hız belirsizliği çok büyüktür. Buna geçici evre, yani yakınsama süreci denir. Yeni ölçümler geldikçe filtre hedefin doğrultusunu ve hızını öğrenir; kovaryans elipsi hızla küçülerek belirli bir alt tabana oturur. Bu oturduğu denge durumuna kararlı hâl, yani steady-state diyoruz. Genellikle beş ila on tarama sonra filtrenin hatası bu kararlı tabana yerleşir ve artık her yeni taramada tahmin ile güncelleme birbirini dengeler. Mühendislik şartnamelerinde konum ve hız doğruluğu neredeyse her zaman "kararlı hâlde" koşuluyla yazılır; çünkü iz başlatmanın ilk iki taramasında hiçbir filtre kararlı hâl performansını veremez.`,
    },
    {
      id: 'ch08-s3',
      title: 'Kovaryans Döngüsü: Tahmin Şişer, Güncelleme Daralır',
      narration: `Birbirinden bağımsız N adet ölçümün ortalamasını aldığınızda rastgele hata bir bölü karekök N oranında bastırılır; örneğin dokuz ölçüm standart sapmayı üçe böler. Alfa-beta ve Kalman filtreleri bu prensibi hareketli hedeflere uyarlar. Her tarama döngüsü iki ritmik adımdan oluşur: önce tahmin adımında hareket modeli hedefi ileri taşır ve süreç gürültüsü eklendiği için belirsizlik elipsi şişer. Hemen ardından yeni sensör ölçümü geldiğinde güncelleme adımı eski tahmin ile yeni ölçümü belirsizliklerinin tersiyle ağırlıklandırarak birleştirir ve elips daralır. Böylece ortaya çıkan sonuç hem eski tahminden hem tek ölçümden daha keskindir. Kararlı hâlde bu şişme ve daralma tam bir testere dişi dengesine oturur.`,
    },
    {
      id: 'ch08-s4',
      title: 'Manevra İkilemi: Proses Gürültüsü Q ve Ölçüm R',
      narration: `Filtreyi ne kadar ağır yapmalıyız? İşte iz takibinin kalbindeki Q ile R ödünleşimi budur. Ölçüm gürültüsü R'ye göre proses gürültüsü Q'yu çok küçük seçerseniz, filtre hedefin neredeyse hiç manevra yapmayacağına inanır. Düz giden bir hedefte harika bir gürültü bastırma sağlar ve elipsi küçücük yapar. Ama hedef aniden sert bir dönüş yaptığında ağır filtre yeni ölçümlere yavaş güvenir ve hedefin gerisinde kalır; buna iz gecikmesi, yani lag denir ve ivmeyle orantılı büyür. Q'yu büyütürseniz manevrayı çabuk yakalarsınız ama düz uçuşta gürültü bastırmanız zayıflar. Modern takip sistemleri bu ikilemi düz uçuş ve manevra modellerini paralel çalıştıran çoklu model filtrelerle yönetir.`,
    },
  ],
  quiz: [
    {
      q: 'Bağımsız iki konum ölçümünün her birinde σ_p = 20 m gürültü varsa ve Δt = 0,5 s arayla alınıp v = (x₂ − x₁) / Δt hesaplanırsa, ham hız hatası σ_v yaklaşık kaç m/s olur?',
      options: ['20,0 m/s', '28,3 m/s', '40,0 m/s', '56,6 m/s'],
      answer: 3,
      explain: 'σ_v = √(2)·σ_p / Δt = 1,4142 × 20 / 0,5 = 56,57 m/s. Kısa Δt’de ham türev ölçüm gürültüsünü şiddetle büyütür.',
    },
    {
      q: 'Bir Kalman iz filtresinde proses gürültüsü Q çok küçük, ölçüm gürültüsü R ise görece büyük seçilirse aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'Düz giden hedefte gürültü iyi bastırılır ama hedef manevra yaptığında iz geride kalır (lag artar)',
        'Manevra anında gecikme sıfıra iner ama düz uçuşta gürültü sonsuz olur',
        'Filtre her ölçümü doğrudan çıktı olarak kopyalar',
        'Kararlı hâl kovaryansı sonsuza ıraksar',
      ],
      answer: 0,
      explain: 'Küçük Q/R oranı düşük Kalman kazancı demektir: düz hareketi pürüzsüzleştirir ama ani ivmelenmelere yavaş tepki vererek dinamik gecikme (lag) üretir.',
    },
  ],
};
