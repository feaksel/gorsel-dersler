export default {
  id: 6,
  number: '06',
  label: 'MATEMATİKSEL MORFOLOJİ',
  title: 'Morfoloji ve Şekil',
  subtitle: 'Kümeler üzerinden şekil analizi: erozyon, genişleme, açma, kapama, iskelet ve uzaklık dönüşümü.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: 'morfo',
  labLabel: 'Morfoloji & Segmentasyon',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Yapı Elemanı ve Erozyon',
      narration: `Matematiksel morfoloji, görüntüyü bir kümeler dünyası olarak ele alır ve şekilleri küçük bir şablonla yoklar. Bu şablona yapı elemanı denir; genellikle bir disk, kare veya çarpı biçimindedir. Erozyon işleminde yapı elemanı görüntünün üzerinde dolaştırılır ve yalnızca tamamen nesnenin içine düştüğü konumlar korunur. Sonuç, nesnenin bir miktar aşınması, ince çıkıntıların ve küçük lekelerin yok olmasıdır. Erozyon aynı zamanda nesnenin sınırını içeri doğru kaydırır ve birbirine ince köprülerle bağlı parçaları ayırır. İkili görüntülerde bu işlem mantıksal bir VE olarak düşünülebilir: yapı elemanının kapsadığı bütün pikseller ön planda olmalıdır. Gri seviyeli görüntülerde ise komşuluk içindeki en küçük değeri seçmeye karşılık gelir.`,
    },
    {
      id: 'ch06-s2',
      title: 'Genişleme ve Dualite',
      narration: `Genişleme erozyonun aynadaki görüntüsüdür: yapı elemanı nesnenin herhangi bir pikseline değdiğinde merkez konumu işaretlenir. Sonuçta nesne genişler, küçük delikler ve çatlaklar kapanır, yakın parçalar birbirine yapışır. İkili morfolojide erozyon ve genişleme birbirinin tümleyeni üzerinden dualite ilişkisiyle bağlıdır: birinin tümleyende uygulanması diğerinin tümleyenine karşılık gelir. Gri seviyeli görüntülerde genişleme komşuluk içindeki en büyük değeri alır; bu yüzden parlak bölgeler büyür ve koyu çukurlar dolar. Yapı elemanının biçimi çok önemlidir: kare eleman yatay ve düşey yönleri, disk eleman ise yön bağımsız büyümeyi tercih eder. Genişleme tek başına kullanıldığında gürültüyü de büyüttüğü için genellikle erozyonla birleştirilerek açma ya da kapama operatörleri oluşturulur.`,
    },
    {
      id: 'ch06-s3',
      title: 'Açma ve Kapama',
      narration: `Erozyon ile genişlemeyi art arda kullanmak iki temel operatörü doğurur. Önce erozyon sonra genişleme yapılırsa buna açma denir; nesnenin genel boyutu korunurken ince çıkıntılar, küçük adacıklar ve dar köprüler silinir. Ters sırayla yani önce genişleme sonra erozyon yapılırsa buna kapama denir; nesne sınırlarındaki küçük çukurlar, delikler ve dar yarıklar doldurulur. Her iki operatör de yapı elemanına göre idempotenttir: bir kez uygulamakla iki kez uygulamak aynı sonucu verir. Açma ve kapama gürültü temizlemede, hücre çekirdeklerinin sayılmasında, damar ağlarının ayrıştırılmasında ve endüstriyel yüzey kusurlarının tespitinde yaygın olarak kullanılır. Ayrıca üst üste farklı boyutlarda uygulanan morfolojik filtreler, görüntüyü ölçek bileşenlerine ayırmaya da yarar.`,
    },
    {
      id: 'ch06-s4',
      title: 'İskelet ve Uzaklık Dönüşümü',
      narration: `Bir şeklin ince bir çizgiye indirgenmiş haline iskelet ya da medyal eksen denir. İskelet, nesnenin topolojisini ve uzantılarını korurken fazlalık kalınlığı atar; böylece damar ağları, karakterler ve karmaşık siluetler daha kolay analiz edilir. İskelet çıkarımının zarif bir yolu erozyonları üst üste uygulayıp her adımda kaybolan sınır noktalarını toplamaktır. Bununla yakından ilişkili araç uzaklık dönüşümüdür: her ön plan pikseline en yakın arka plan pikseline olan mesafeyi yazar. Uzaklık dönüşümünün yerel maksimumları nesnelerin merkezlerine, sırt çizgileri ise iskelete karşılık gelir. Bu harita aynı zamanda temas halindeki hücreleri ayırmak için watershed algoritmasına başlangıç tohumları sağlar. Böylece şekil analizi doğrudan bölütleme problemine bağlanır.`,
    },
  ],
  quiz: [
    {
      q: 'İkili görüntüde küçük beyaz adacıkları ve ince çıkıntıları silmek, ama kalan nesnelerin boyutunu büyük ölçüde korumak istiyorsunuz. Hangi işlem uygundur?',
      options: ['Yalnızca erozyon', 'Yalnızca genişleme', 'Açma (önce erozyon, sonra genişleme)', 'Kapama (önce genişleme, sonra erozyon)'],
      answer: 2,
      explain: 'Açma, erozyonla silinen küçük detayları genişleme ile geri getirirken büyük nesneleri yaklaşık aynı boyutta bırakır. Kapama ise delik ve çukurları doldurur.',
    },
    {
      q: 'Uzaklık dönüşümü bir ön plan pikseline neyi yazar?',
      options: [
        'Pikselin parlaklık değerini',
        'En yakın arka plan pikseline olan Öklid ya da şehir bloğu mesafesini',
        'Komşu piksellerin ortalama rengini',
        'Görüntünün Fourier katsayısını',
      ],
      answer: 1,
      explain: 'Uzaklık dönüşümü her nesne pikseli için en yakın sınır/arka plan pikseline olan mesafeyi hesaplar; sırt çizgileri iskeleti, yerel maksimumlar ise nesne merkezlerini verir.',
    },
  ],
};
