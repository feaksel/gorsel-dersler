export default {
  id: 0,
  number: '00',
  label: 'SİNYAL DÜNYASI',
  title: 'Sinyal Nedir? Sürekli ve Ayrık Dünya',
  subtitle: 'Ses, voltaj ve veri; hepsi bir sinyal. Sürekli dünyayı sayıların diline çeviren köprüyü kuruyoruz.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Sinyalin Dili',
      narration: `Bir sinyal, bir büyüklüğün zaman içinde nasıl değiştiğini taşıyan matematiksel bir betimdir. Ses basıncı, kalp ritmi, borsa fiyatı ya da bir antenin gördüğü voltaj; hepsi birer sinyaldir. Sinyaller sürekli veya ayrık, belirgin bir kurala uyan deterministik ya da rastgele olabilir. En temel yapı taşı sinüzoiddir: genlik, frekans ve faz onu tamamen belirler. Şebeke gerilimi elli hertzde salınır; bir ses kaydı ise binlerce farklı frekansın toplamıdır. Fourier'nin iki yüz yıl önce gösterdiği gibi, karmaşık görünen her sinyal aslında daha basit sinüzoidlerin üst üste binmesidir. Sinyal işlemenin ilk sorusu her zaman şudur: hangi bilgiyi taşıyoruz ve bu bilgiyi hangi temsilde daha kolay okuyabiliriz?`,
    },
    {
      id: 'ch00-s2',
      title: 'Analogdan Dijitale Köprü',
      narration: `Gerçek dünya süreklidir; bilgisayarlar ise sayılarla çalışır. Bu yüzden her dijital sinyal işleme zinciri bir çeviriyle başlar. Bir sensörden gelen voltaj önce analog koşullandırmadan, ardından anti-alias alçak geçiren filtreden geçer. Örnekle-tut devresi sinyali belirli anlarda dondurur; analog-dijital çevirici bu değerleri sonlu basamaklara yuvarlayıp ikili sayılara yazar. İşlemci bu sayı dizisini filtreler, sıkıştırır veya analiz eder. Çıkışta dijital-analog çevirici ve yeniden kurma filtresi, ayrık örneklerden akıcı bir sürekli dalga üretir. Bu zincirin her halkası kendi bozulmasını ekler; iyi bir tasarım bu bozulmaları bütçe içinde tutar. Örnekleme hızı ve bit derinliği arttıkça kopya sadakati artar; ancak veri hızı, depolama ve güç maliyeti de doğru orantılı büyür.`,
    },
    {
      id: 'ch00-s3',
      title: 'Neden DSP?',
      narration: `Aynı işi analog devrelerle de yapabiliriz; neden yazılım ve sayısal işlemci tercih ederiz? Çünkü sayısal filtre bir kez doğru çalıştığında sıcaklıkla sürmez, yaşlanmaz ve her cihazda birebir aynı sonucu verir. Katsayılarını değiştirerek aynı donanımda farklı bir filtre, farklı bir ekolayzer ya da yeni bir haberleşme standardı çalıştırabilirsiniz. Adaptif filtreler gürültü ortamına gerçek zamanlı uyum sağlar; kaydedilmiş veri üzerinde tekrar tekrar deney yapılabilir. Bedeli ise örnekleme hızı, güç tüketimi, gecikme ve bit genişliği sınırlarıdır. DSP mühendisliği, bu iki dünyanın ödünlerini bilinçli yönetme sanatıdır. Bu yüzden gerçek ürünlerde analog ve sayısal bölümler genellikle birlikte tasarlanır; sınır noktaları doğru seçmek başarının yarısıdır.`,
    },
  ],
  quiz: [
    {
      q: 'Bir sinüzoidi tamamen belirleyen üç parametre aşağıdakilerden hangisidir?',
      options: [
        'Genlik, frekans ve faz',
        'Genlik, örnekleme hızı ve bit derinliği',
        'Frekans, bant genişliği ve gürültü',
        'Periyot, faz ve kuantizasyon adımı',
      ],
      answer: 0,
      explain: 'x(t) = A·cos(2πf t + φ) ifadesinde A genliği, f frekansı, φ ise başlangıç fazını verir. Örnekleme hızı ve bit derinliği sayısallaştırma parametreleridir, sinüzoidin kendisine ait değildir.',
    },
    {
      q: 'Sayısal sinyal işlemenin analog devrelere göre en belirgin avantajı hangisidir?',
      options: [
        'Hiç gecikme getirmez ve ADC gerektirmez',
        'Aynı donanımda katsayıları değiştirerek farklı işlevleri tekrarlanabilir biçimde çalıştırabilir',
        'Sıcaklık ve yaşlanmadan etkilenmez ama gürültüye karşı hiçbir bağışıklığı yoktur',
        'Bant genişliğini sınırsız artırır',
      ],
      answer: 1,
      explain: 'Katsayılar yazılımla değiştirilebilir; aynı kod her cihazda aynı sonucu verir. Bedeli ADC/DAC, saat, güç, gecikme ve bit genişliği sınırlarıdır; gecikme yine vardır.',
    },
  ],
};
