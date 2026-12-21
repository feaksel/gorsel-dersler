export default {
  id: 8,
  number: '08',
  label: 'DURUM UZAYI',
  title: 'Durum Uzayı ve Geri Besleme',
  subtitle: 'Sistemin içini görmek: durum denklemleri, kontrol edilebilirlik, kutup atama ve LQR ile en iyi uzlaşma.',
  accent: '#60a5fa',
  accent2: '#b48cff',
  lab: 'poleplace',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Durum Uzayı: Sistemin İçini Görmek',
      narration: `Transfer fonksiyonu sistemi yalnızca giriş ve çıkıştan görür; oysa içeride birbirine bağlı birden çok enerji deposu vardır. Durum uzayı bu iç değişkenleri açıkça yazar. Durum denklemi, durum vektörünün türevinin A matrisi çarpı durum artı B matrisi çarpı girişe eşit olduğunu söyler; çıktı denklemi ise çıktının C durum artı D giriş olduğunu. Durum vektörünün boyutu, sistemin hafızasıdır; kütle-yay-damperde konum ve hız, motorda akım ve açısal hız bu hafızayı oluşturur. Bu gösterim tek bir transfer fonksiyonuyla anlatılamayan çok girişli çok çıkışlı sistemleri de kapsar. Ayrıca faz portresinde durumun iki boyutlu düzlemde nasıl aktığını görürüz. Apollo’nun rehberlik bilgisayarından modern uçuş kontrolüne kadar geri besleme tasarımı bu dilde yazılır.`,
    },
    {
      id: 'ch08-s2',
      title: 'Kontrol Edilebilirlik ve Gözlenebilirlik',
      narration: `Durum uzayında iki temel soru sorarız. Birincisi: girişi kullanarak sistemi herhangi bir başlangıç durumundan istediğim duruma sonlu zamanda götürebilir miyim? Bu, kontrol edilebilirliktir ve B, AB, A kare B diye devam eden kontrol edilebilirlik matrisinin tam mertebeli olmasıyla sınanır. İkincisi: çıktı geçmişine bakarak bütün durumu kestirebilir miyim? Bu da gözlenebilirliktir ve C, CA, CA kare diye giden gözlenebilirlik matrisinin tam mertebeli olmasıyla anlaşılır. Eğer bir mod hem kontrol edilemiyor hem de gözlenemiyorsa sistemin o parçası kararlıysa ona dokunmaya gerek yoktur; değilse hiçbir denetleyici onu kurtaramaz. Bu iki kavram, tasarıma başlamadan önce sistemin ne kadarının gerçekten bizim kontrolümüzde olduğunu söyler.`,
    },
    {
      id: 'ch08-s3',
      title: 'Durum Geri Beslemesi: u = −Kx',
      narration: `Bütün durumlar ölçülebiliyorsa kontrol en güzel hâline kavuşur: kontrol işaretini durumların doğrusal bir bileşkesi olarak geri besleriz. u eksi K çarpı x. Kapalı çevrim dinamiği artık A eksi B K matrisiyle belirlenir. Burada K bir kazanç satır vektörüdür ve n boyutlu bir sistemde n adet kapalı çevrim kutbunu istediğimiz yere taşıyabiliriz; yeter ki sistem kontrol edilebilir olsun. İkinci mertebe bir sistemde K’nın iki elemanı sönüm oranını ve doğal frekansı belirler. Üçüncü mertebe ve üstü için Ackermann formülü kullanılır ya da doğrudan istenen karakteristik polinomun katsayıları eşitlenir. Ancak gerçekte bütün durumlar ölçülemez; bu yüzden kutup atama tek başına yeterli değildir, gözlemciye ihtiyaç duyarız.`,
    },
    {
      id: 'ch08-s4',
      title: 'LQR: En İyi Uzlaşma',
      narration: `Kutup atamada kutupları nereye koyacağımıza biz karar veririz; peki ya en iyi yer neresidir? Doğrusal karesel regülatör, bu soruya bir maliyet fonksiyonu tanımlayarak cevap verir: durum sapmalarının karelerinin ağırlıklı toplamı ile kontrol çabasının karelerinin ağırlıklı toplamının zaman içindeki integralini en küçüklemek. Q matrisi hangi durumları önemsediğimizi, R ise ne kadar enerji harcamaya razı olduğumuzu söyler. Çözüm, cebirsel Riccati denklemini sağlayan P matrisi ve K eşittir R tersi çarpı B devrik çarpı P kazancıdır. Bu tasarım kontrol edilebilir sistemler için kapalı çevremin kararlılığını kendiliğinden garanti eder. R büyükse denetleyici temkinli, Q büyükse agresif olur; mühendisin işi bu iki ağırlığı fiziksel hedeflere göre seçmektir.`,
    },
    {
      id: 'ch08-s5',
      title: 'Kutup Atama ve LQR Karşılaştırması',
      narration: `Kutup atama ile LQR kardeştir ama farklı sorulara cevap verir. Kutup atama doğrudan zaman alanı hedeflerini konuşur: yerleşme süresi, aşma, salınım frekansı. LQR ise durum sapması ile kontrol enerjisi arasındaki ödünleşimi optimize eder ve doğal olarak iyi bir denge bulur. İki yöntemde de referansı takip etmek için ileri yol kazancı eklenir; hedef durum sabitse N bar, integral etkili referans için ise bir entegratör ya da ön filtre kullanılır. Gerçek uygulamada çoğu zaman çıkış ölçülür, durumlar gözlemciyle kestirilir ve denetleyici bu kestirimlerle çalışır. Ayrılma ilkesi sayesinde denetleyici ve gözlemci kutupları ayrı ayrı tasarlanabilir. Bir sonraki bölümde tam da bu gözlemci ve Kalman kestiricisi konusuna dalıyoruz.`,
    },
  ],
  quiz: [
    {
      q: 'Kontrol edilebilirlik matrisi [B  AB  A²B] tam mertebeli değilse bu ne anlama gelir?',
      options: [
        'Sistem her durumdan her duruma götürülemez; bazı modlar girişle etkilenemez',
        'Sistemin bütün kutupları sağ yarı düzlemdedir',
        'Çıkış gürültüsüz ölçülüyordur',
        'LQR kazancı her zaman sonsuz olur',
      ],
      answer: 0,
      explain: 'Kontrol edilebilirlik matrisinin rankı durum boyutundan küçükse ulaşılamayan bir alt uzay vardır; o modlar girişle taşınamaz ya da bastırılamaz.',
    },
    {
      q: 'LQR tasarımında R ağırlığı büyütülürse tipik olarak ne olur?',
      options: [
        'Kontrol çabası artar, sistem daha agresif olur',
        'Kontrol çabası ucuzladığı için kapalı çevrim hızlanır',
        'Kontrol çabası pahalılaşır; kazançlar küçülür, cevap daha yavaş ve temkinli olur',
        'Sistemin kararlılığı garanti edilemez',
      ],
      answer: 2,
      explain: 'R kontrol girişinin maliyetini ağırlaştırır. LQR daha küçük K seçer; daha az eylem, daha yavaş ama daha az enerji harcayan bir cevap ortaya çıkar.',
    },
  ],
};
