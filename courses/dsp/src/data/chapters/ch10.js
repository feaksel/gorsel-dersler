export default {
  id: 10,
  number: '10',
  label: 'SPEKTRAL KESTİRİM',
  title: 'Spektral Kestirim',
  subtitle: 'Gürültü içinden güç spektrumunu çıkarmak: periodogram, Welch ortalaması ve AR modelleri.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: 'spectrum',
  labLabel: 'DFT/FFT Spektrum Laboratuvarı',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Periodogram ve Beklenen Değer',
      narration: `Rastgele bir sürecin güç spektral yoğunluğunu tek bir sonlu kayıttan kestirmek istiyoruz. En doğrudan yöntem periodogramdır: kaydın DFT'sinin karesel büyüklüğünü alıp N'e bölmek. Periodogramın beklenen değeri gerçek spektruma yaklaşır, fakat varyansı kayıt uzunluğundan bağımsız olarak büyük kalır. Yani N'i ne kadar büyütürseniz büyütün, tek bir periodogram gürültülü bir testere dişi görünümünde kalır. Çözünürlük ise N arttıkça iyileşir; bu ikilik spektral kestirimin temel gerilimidir. Çözüm, birbiriyle ilişkisiz birçok tahminin gücünü ortalamaktır. Ortalama alınan segment sayısı arttıkça kestirim gerçek eğriye yaklaşır ama her segmentin kısalması çözünürlüğü feda etmek anlamına gelir.`,
    },
    {
      id: 'ch10-s2',
      title: 'Welch Yöntemi',
      narration: `Welch yöntemi tam bu ortalama fikrini kullanır. Uzun kaydı üst üste binen K parçaya böler; her parçaya bir pencere uygular, FFT'sini alır ve karesel büyüklükleri ortalar. Böylece varyans yaklaşık K kat azalır ve spektrum pürüzsüzleşir. Karşılığında her parça kısaldığı için frekans çözünürlüğü kötüleşir. Tipik olarak yüzde elli örtüşme ve Hann penceresi kullanılır; örtüşme, kenarlardaki bilgi kaybını telafi eder. Örneğin kırk sekiz kilohertzde bin yirmi dört örnekli parçalar kırk altı nokta dokuz hertzlik çözünürlük verir. Parça uzunluğu ile ortalama sayısı arasındaki seçim, çözünürlük-varyans ödünüdür. Uygulamada örtüşme oranı, pencere türü ve FFT uzunluğu ölçümün amacına göre seçilir; dar bantlı sinyaller için uzun segment gerekir.`,
    },
    {
      id: 'ch10-s3',
      title: 'Parametrik AR ve Modelleme',
      narration: `Parametrik yöntemler spektrumu doğrudan ölçmek yerine sinyali bir modele uydurur. En yaygın model, günümüz örneğinin geçmiş örneklerin doğrusal birleşimi ile beyaz girişimden oluştuğu otoregresif yani AR modelidir. Oto-korelasyon denklemleri Yule-Walker sistemiyle çözülür; Levinson-Durbin özyinelemesi bu çözümü verimli hesaplar. Elde edilen tümü kutuplu transfer fonksiyonunun kazancı, modelin spektral kestirimi olur. AR modeli özellikle kısa kayıtlarda ve tepe içeren spektrumlarda düşük varyanslı, pürüzsüz sonuç verir. Model derecesi çok küçükse tepeler birleşir, çok büyükse sahte çatallanmalar oluşur; AIC ve BIC ölçütleri dengeyi bulmaya yardım eder. AR modeli gürültülü kısa kayıtlarda tepe frekanslarını daha keskin gösterse de gerçek gürültü tabanını olduğundan düşük gösterebilir; bu yanlılığı unutmamak gerekir.`,
    },
    {
      id: 'ch10-s4',
      title: 'Çözünürlük ve Uygulamada Spektrum',
      narration: `Spektral kestirimde başarı, zayıf bir tonu gürültü tabanından ayırabilmekle ölçülür. İki yakın tonu ayırmak için kayıt süresinin frekans aralığının tersinden uzun olması gerekir; örneğin yüz hertz arayla iki ton için en az on milisaniyelik kayıt gerekir. Ortalama alırken güçleri ortalamak gerekir; desibel değerlerinin ortalaması yanlı sonuç verir. Pencereleme sızıntıyı bastırır, ortalama varyansı düşürür, AR ise model önyargısı getirir. Gerçek bir spektrum analizörü bu üç aracı birlikte sunar: kullanıcı çözünürlük bandını, ortalama sayısını ve pencere türünü seçerek ölçümünü şekillendirir. Bu nedenle iki spektrum aynı görünse bile farklı pencere ve ortalama ayarlarıyla üretilmiş olabilir; ölçüm notlarını kaydetmek şarttır.`,
    },
  ],
  quiz: [
    {
      q: 'Tek bir periodogramın kayıt uzunluğu N artırıldığında güç spektral yoğunluk kestirimi için hangisi söylenebilir?',
      options: [
        'Varyansı 1/N ile azalır.',
        'Varyansı N’den bağımsız olarak büyük kalır; tahmin tutarsızdır.',
        'Yanlı hale gelir.',
        'Çözünürlüğü kötüleşir.',
      ],
      answer: 1,
      explain: 'Periodogramın varyansı spektrumun karesiyle orantılıdır ve N büyüdükçe sıfıra gitmez. Bu yüzden tutarlı kestirim için Welch gibi ortalama yöntemleri kullanılır.',
    },
    {
      q: 'Welch yönteminde parça uzunluğunu yarıya indirmek neyi değiştirir?',
      options: [
        'Çözünürlük iki kat iyileşir, daha az ortalama alınır.',
        'Çözünürlük iki kat kötüleşir, daha fazla parça ortalanarak varyans azalır.',
        'Varyans değişmez, çözünürlük değişmez.',
        'Spektrumda sızıntı tamamen yok olur.',
      ],
      answer: 1,
      explain: 'Δf = fs/L olduğundan L yarıya inince kutu genişliği iki kat büyür (çözünürlük kötüleşir); buna karşılık aynı kayıttan daha fazla parça elde edilir ve ortalama varyansı azaltır.',
    },
  ],
};
