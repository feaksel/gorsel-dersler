export default {
  id: 3,
  number: '03',
  label: 'UZAMSAL FİLTRELER',
  title: 'Konvolüsyon ve Uzamsal Filtreler',
  subtitle: 'Piksellerin komşularıyla konuşması: çekirdekler, bulanıklaştırma, keskinleştirme ve medyan.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: 'konvolusyon',
  labLabel: 'Konvolüsyon Oyun Alanı',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Komşuluk ve Kernel',
      narration: `Bir pikselin değerini yalnızca kendisiyle değil, komşularıyla birlikte hesaplamak görüntü işlemenin büyük sıçramasıdır. Bunun aracı küçük bir ağırlık matrisi, yani çekirdektir. Çekirdek görüntünün üzerinde kaydırılır; her konumda altındaki pikseller ağırlıklarla çarpılır, toplanır ve merkeze yazılır. Bu işleme konvolüsyon ya da pratikte korelasyon denir. Çekirdeğin boyutu, örneğin üç çarpı üç veya beş çarpı beş, filtrenin kaç komşuyu gördüğünü belirler. Ağırlıkların toplamı genellikle birdir; böylece düz bir bölgenin parlaklığı değişmez. Ağırlıkların dağılımı filtrenin karakterini belirler: merkez yüksekse keskinleştirir, komşular eşitse bulanıklaştırır. Şimdi bu küçük matrisin nasıl güçlü bir araç olduğunu göreceğiz.`,
    },
    {
      id: 'ch03-s2',
      title: 'Ortalama ve Gauss Bulanıklık',
      narration: `En basit bulanıklaştırma, çekirdekteki tüm ağırlıkları eşit alan ortalama filtresidir. Komşuların ortalaması gürültüyü azaltır ama kenarları da yumuşatır ve dikdörtgen biçimli izler bırakır. Gauss çekirdeği ise ağırlıkları merkezden uzaklaştıkça yumuşak biçimde azaltır. İki boyutlu Gauss, standard sapması sigma olan bir çan eğrisinin örneklenmesidir; küçük sigma ince ayrıntıları korur, büyük sigma geniş bölgeleri düzleştirir. Gauss filtresi ayrıştırılabilir: iki boyutlu işlem önce yatay sonra düşey bir boyutlu iki geçişle aynı sonucu verir. Ölçek uzayı fikri de buradan doğar; bir görüntüyü farklı sigma değerleriyle bulanıklaştırıp çıkararak farklı büyüklükteki yapıları bulabilirsiniz. Kenar dedektörlerinin neredeyse tamamı işe bir Gauss bulanıklaştırmayla başlar.`,
    },
    {
      id: 'ch03-s3',
      title: 'Keskinleştirme ve Laplastiyen',
      narration: `Bulanıklaştırmanın tersi keskinleştirmektir. Görüntünün bulanık bir kopyasını çıkarırsanız geriye yalnızca yüksek frekanslı ayrıntılar, yani kenarlar kalır. Bu farkı orijinal görüntüye belli bir katsayıyla geri eklersek kenarlar güçlenir; bu yönteme bulanıklığı giderme maskesi, yani unsharp masking denir. Laplastiyen operatörü ise ikinci türeve dayanır ve tek bir çekirdekle dört ya da sekiz komşu yönündeki eğriliği ölçer. Çekirdeğin toplamı sıfırdır; düz bölgelerde yanıt vermez, kenarlarda ve noktalarda güçlü tepki üretir. Görüntüden Laplastiyenin bir katını çıkarmak da keskinleştirme yapar. Ancak aşırı dozda keskinleştirme gürültüyü de büyütür ve kenarların çevresinde parlak koyu halkalar oluşturur. Bu yüzden keskinleştirme her zaman ölçülü ve gürültüyle birlikte değerlendirilmelidir.`,
    },
    {
      id: 'ch03-s4',
      title: 'Medyan ve Kenar Koruma',
      narration: `Ortalama ve Gauss filtreleri, görüntüdeki tuz biber gürültüsü gibi ani uç değerleri çevreye yayarak lekeler bırakır. Medyan filtresi ise çekirdekteki pikselleri büyüklük sırasına dizer ve ortadaki değeri seçer. Tek bir aşırı parlak ya da karanlık piksel sıralamada uca düşer ve ortancayı etkilemez; bu yüzden tuz biber gürültüsünü neredeyse tamamen siler. Dahası medyan bir kenarı bulanıklaştırmaz, keskinliğini korur. Çünkü kenarın iki yanındaki değerler ayrı kümelerde kalır. Bununla birlikte medyan doğrusal bir işlem değildir; ince çizgileri ve köşeleri aşındırabilir. Kenar koruyan yumuşatmanın modern örnekleri çift taraflı filtre, Gauss olmayan yönlendirilmiş filtreler ve günümüzde öğrenilmiş ağlardır. Ama medyan, sadeliği ve dayanıklılığıyla hâlâ vazgeçilmez bir temel taşıdır.`,
    },
    {
      id: 'ch03-s5',
      title: 'Sınırlar, Dolgu ve Ayrılabilirlik',
      narration: `Çekirdek görüntünün kenarına geldiğinde komşularının bir kısmı dışarıda kalır. Bu durumda sıfır dolgu, kenar pikselinin kopyalanması veya içeri doğru yansıtma gibi dolgu yöntemlerinden biri seçilmelidir. Yanlış dolgu, kenarlarda koyu ya da parlak çerçeveler oluşturur. Ayrıca ağırlıkların toplamını kontrol etmek gerekir; toplam birden farklıysa görüntü genel olarak kararır veya parlar. Büyük çekirdeklerde maliyet hızla artar: K çarpı K bir çekirdek piksel başına K kare çarpma gerektirir. Ancak Gauss gibi ayrıştırılabilir çekirdekler iki adet K elemanlı geçişe indirgenebilir ve maliyet K kareden iki K'ya düşer. Örneğin on beş çarpı on beş bir Gauss çekirdeği yüz seksen işlem yerine otuz işlemle uygulanabilir. Bu küçük ayrıntı, gerçek zamanlı görüntü işlemede devasa bir hız kazancıdır.`,
    },
  ],
  quiz: [
    {
      q: 'Tüm ağırlıkları 1/16 olan 4×4 ortalama filtresi yerine 3×3 Gauss çekirdeği [1 2 1; 2 4 2; 1 2 1]/16 kullanmanın temel farkı nedir?',
      options: [
        'Gauss çekirdeği merkeze daha yakın piksellere daha yüksek ağırlık verir; sonuç daha yumuşak ve yön bağımsız bulanıklaşır.',
        'Gauss çekirdeği görüntüyü keskinleştirir.',
        'Ortalama filtresi gürültüyü hiç azaltmaz.',
        'Gauss çekirdeği yalnızca ikili görüntülerde çalışır.',
      ],
      answer: 0,
      explain: 'Gauss ağırlıkları merkezden uzaklaştıkça azalır (1-2-1 / 2-4-2 örüntüsü), bu da kutu filtresindeki sert kesilmeyi ve yönlü izleri önler.',
    },
    {
      q: 'Görüntüde rastgele tek piksellik beyaz ve siyah noktalar (tuz–biber gürültüsü) varsa hangi filtre en uygundur?',
      options: ['3×3 ortalama filtresi', '3×3 Gauss filtresi', '3×3 medyan filtresi', 'Laplastiyen filtresi'],
      answer: 2,
      explain: 'Medyan, komşuluk içindeki uç değerleri sıralamada görmezden gelir; tuz–biber noktalarını silerken kenarları da büyük ölçüde korur. Doğrusal filtreler bu noktaları çevreye yayar.',
    },
  ],
};
