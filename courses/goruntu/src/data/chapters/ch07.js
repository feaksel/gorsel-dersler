export default {
  id: 7,
  number: '07',
  label: 'ÖZELLİK ÇIKARIMI',
  title: 'Kenar, Köşe ve Özellik',
  subtitle: 'Görüntünün iskeletini bulmak: gradyan, Canny, Harris köşeleri ve Hough dönüşümü.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: 'kenar',
  labLabel: 'Kenar Dedektörleri',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Türev ve Gradyan',
      narration: `Bir görüntüde kenar, parlaklığın aniden değiştiği yerdir. Bu yüzden kenar bulmak, aslında değişimin hızını ölçmek demektir; yani türev almak. Ayrık görüntüde türev, komşu pikseller arasındaki farkla yaklaşık olarak hesaplanır. İki boyutta bu, yatay ve düşey türevlerden oluşan bir gradyan vektörü verir. Gradyanın büyüklüğü kenarın ne kadar güçlü olduğunu, yönü ise kenarın hangi yöne dik olduğunu söyler. Sobel operatörü, türev alırken aynı zamanda hafif bir yumuşatma yapmak için üç çarpı üçlük iki çekirdek kullanır: bir yatay, bir düşey. Prewitt operatörü benzerdir ama yumuşatma ağırlıkları daha zayıftır. Gradyan haritası ham haliyle gürültülüdür ve kalın kenarlar üretir; bu yüzden Canny gibi daha olgun dedektörlere ihtiyaç duyarız.`,
    },
    {
      id: 'ch07-s2',
      title: 'Canny: Temiz Kenarlar',
      narration: `John Canny'nin bin dokuz yüz seksen altıdaki dedektörü, kenar bulmayı dört adımlı bir ardışık düzen olarak tanımlar. Önce görüntü Gauss filtresiyle yumuşatılır ve gürültünün ürettiği sahte kenarlar bastırılır. Sonra Sobel benzeri bir gradyan hesaplanır. Üçüncü adım en önemlisidir: maksimum olmayan bastırma. Her pikselin gradyanı, kendi yönü boyunca iki komşusuyla karşılaştırılır ve yalnızca yerel tepe olanlar tutulur; böylece kalın kenarlar tek piksel inceliğinde çizgilere indirgenir. Son adım iki eşikli histerezistir: güçlü eşiği aşan pikseller kesin kenardır, zayıf eşik ile güçlü eşik arasındakiler ise ancak bir kesin kenara komşuysa kabul edilir. Bu sayede kesintisiz ve temiz kenarlar elde edilir.`,
    },
    {
      id: 'ch07-s3',
      title: 'Köşeler ve Harris',
      narration: `Kenar bir yönde keskinlik gösterirken köşe iki farklı yönde de değişim gösteren noktadır; bu yüzden eşleme ve takip için çok değerlidir. Harris ve Stephens, bir pencereyi küçük miktarlarda kaydırdığında parlaklığın ne kadar değiştiğini inceleyen bir ölçüt önerdi. Bu değişim, görüntü türevlerinden oluşturulan iki çarpı iki bir yapı tensörüyle özetlenir. Tensörün iki özdeğeri pencerenin iki yöndeki değişim gücünü verir: ikisi de küçükse düz bölge, biri büyük biri küçükse kenar, ikisi de büyükse köşedir. Harris yanıtı, determinant eksi izin karesinin bir katı olarak hesaplanır ve bu sayede dönmelere karşı değişmezdir. Günümüzde SIFT, ORB ve öğrenilmiş anahtar nokta dedektörleri bu fikrin daha gelişmiş torunlarıdır.`,
    },
    {
      id: 'ch07-s4',
      title: 'Hough ile Çizgi Bulma',
      narration: `Kenar haritası bize pikselleri verir ama çoğu zaman bizden çizgi, daire ya da sütun gibi geometrik yapılar istenir. Hough dönüşümü burada devreye girer. Uzamsal alandaki her kenar pikseli, kendisinden geçebilecek bütün doğruları parametre uzayında bir eğri olarak oylar. Bir doğru üzerinde bulunan çok sayıda kenar pikseli, parametre uzayında aynı noktada birikerek parlak bir tepe oluşturur. Böylece gürültülü ve kopuk kenarlar arasından bile doğruları güvenle çıkarabiliriz. Eğim sonsuz olmasın diye normal biçim kullanılır: x kosinüs teta artı y sinüs teta eşittir rho. Teta sıfır ile yüz seksen derece arasında taranır, rho çözünürlüğü ise oy birikimini belirler. Aynı yöntem daireler ve elipsler için de genişletilebilir ve şerit tespitinden belge taramaya kadar kullanılır.`,
    },
  ],
  quiz: [
    {
      q: 'Canny kenar dedektöründe "maksimum olmayan bastırma" adımının amacı nedir?',
      options: [
        'Görüntüdeki gürültüyü tamamen yok etmek',
        'Kalın kenar bantlarını, gradyan yönü boyunca yalnızca yerel en güçlü pikseli bırakarak tek piksel inceliğine indirmek',
        'Renkli görüntüyü gri seviyeye çevirmek',
        'Çizgileri Hough uzayına oylamak',
      ],
      answer: 1,
      explain: 'Maksimum olmayan bastırma her pikseli gradyan doğrultusundaki iki komşusuyla karşılaştırır; yerel tepe değilse siler. Böylece kenarlar inceltilir.',
    },
    {
      q: 'Harris köşe dedektöründe yapı tensörünün iki özdeğeri de büyükse o nokta nedir?',
      options: ['Düz bölge', 'Yalnızca bir yönde değişen kenar', 'İki yönde de değişen köşe', 'Gürültülü arka plan'],
      answer: 2,
      explain: 'Özdeğerler pencerenin iki dik yöndeki değişim enerjisini ölçer. İkisi de küçükse düz, biri büyükse kenar, ikisi de büyükse köşe (ya da köşeye benzer karmaşık doku) söz konusudur.',
    },
  ],
};
