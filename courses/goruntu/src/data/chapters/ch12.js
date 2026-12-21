export default {
  id: 12,
  number: '12',
  label: 'UYGULAMALAR',
  title: 'Uygulama: Tıptan Uyduya',
  subtitle: 'Sahada görüntü işleme: tıbbi görüntüleme, yer gözlemi, endüstriyel kalite kontrol ve yarının araçları.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Tıbbi Görüntüleme',
      narration: `Tıp, görüntü işlemenin en hayati uygulama alanlarından biridir. Röntgen X ışınlarının dokular tarafından farklı oranlarda soğurulmasını iki boyutlu bir görüntüye çevirir. Bilgisayarlı tomografi, farklı açılardan alınan projeksiyonları ters Radon dönüşümüyle geri kurarak kesitsel görüntüler üretir; burada değerler Hounsfield birimiyle ifade edilir ve su sıfır, hava eksi bin, kemik ise yüzlerce ile binin üzerinde değer alır. Manyetik rezonans görüntüleme ise iyonlaştırıcı radyasyon kullanmadan dokuların manyetik özelliklerinden farklı yumuşak doku kontrastları elde eder. Ultrason ise ses dalgalarının yansımasını gerçek zamanlı görüntüler. Bu modalitelerin hepsi gürültü azaltma, süper çözünürlük, birleştirme ve otomatik bölütleme gibi yoğun görüntü işleme adımlarından geçer.`,
    },
    {
      id: 'ch12-s2',
      title: 'Uydu ve Yer Gözlemi',
      narration: `Yer gözlem uyduları, Dünya'yı düzenli aralıklarla farklı bantlarda görüntüleyerek bize gezegenin zaman içindeki halini verir. Landsat yaklaşık elli yıldır yörüngede ve otuz metre çözünürlüklü kayıtlarıyla tarım, ormansızlaşma ve kentleşme çalışmalarının temelini oluşturur. Avrupa'nın Sentinel uyduları ise optik ve radar görüntülerini ücretsiz ve açık olarak sunar. İki tarihli görüntüyü üst üste koyup farklarını almak, yeni yapılaşmayı, sel sınırlarını veya orman kaybını ortaya çıkarır. Optik görüntüler bulutla kapanabilirken Sentinel-1 radar uydusu her havada görüntü alır ve yüzey hareketlerini milimetre duyarlılığıyla izleyebilir. Görüntü işleme artık iklim ve afet yönetiminin ortak dili haline gelmiştir.`,
    },
    {
      id: 'ch12-s3',
      title: 'Endüstriyel Görü ve Kalite Kontrol',
      narration: `Fabrikalarda görüntü işleme, üretim hattının gözü ve kulağıdır. Satır tarayıcı kameralar hareket halindeki kâğıt, çelik veya kumaş şeridini sürekli tarayarak çizik, leke, delik ve renk sapmalarını gerçek zamanlı yakalar. Klasik yöntemlerde eşikleme, morfolojik temizleme ve şablon eşleme yeterli olurken, karmaşık kusurlarda derin öğrenme modelleri kullanılır. Alt piksel kenar tespiti ve kalibrasyon sayesinde ölçümler mikrometre düzeyine iner. Termal kameralar aşırı ısınan motorları veya lehim hatalarını daha arıza oluşmadan tespit eder. Üç boyutlu tarama ve yapılandırılmış ışık sistemleri ise parça geometrisini doğrular. Burada gecikme ve yanlış alarm oranı çok kritiktir; çünkü sistem dakikada binlerce parçayı değerlendirmek zorundadır.`,
    },
    {
      id: 'ch12-s4',
      title: 'Gelecek: Temel Modeller ve Sorumlu Yapay Zekâ',
      narration: `Bu yolculuğun sonuna geldiğinizde artık biliyorsunuz ki görüntü işleme tek bir algoritma değil, bir düşünme biçimidir. Bir pikselin sayı olduğunu, komşularıyla ilişkisinin anlam taşıdığını, frekansın gizli yapıyı açığa çıkardığını ve öğrenilen temsillerin bu araçları nasıl katladığını gördünüz. Gelecekte temel görüntü modelleri, çok bantlı uydu verisinden tıbbi taramaya kadar farklı problemleri tek çatı altında çözmeye çalışacak. Ancak her tahmin bir belirsizlik taşır; güvenilir sistemler yalnızca doğru sonuç vermekle kalmaz, ne zaman emin olmadığını da bilir. Sorumlu mühendislik, veriyi, önyargıyı ve sonucu sorgulamayı gerektirir. Şimdi laboratuvarlara geçin ve bu fikirleri kendi ellerinizle piksellerin üzerinde deneyin.`,
    },
  ],
  quiz: [
    {
      q: 'Bilgisayarlı tomografide suyun Hounsfield birimi değeri 0 HU, havanın −1000 HU olduğuna göre bu ölçek neden kullanışlıdır?',
      options: [
        'Her dokunun X ışını soğurma katsayısını suya göre standart bir ölçeğe oturttuğu için farklı cihazlar arasında karşılaştırmayı kolaylaştırır',
        'Görüntünün renkli olmasını sağlar',
        'Yalnızca kemik dokusunu gösterebilir',
        'Manyetik rezonans sinyalini ölçer',
      ],
      answer: 0,
      explain: 'Hounsfield birimi, doku soğurma katsayısının sudan farkının su katsayısına bölünüp 1000 ile çarpılmasıyla tanımlanır. Böylece su 0, hava −1000 olur; kemik ve metal yüksek pozitif değerler alır.',
    },
    {
      q: 'Sentinel-1 radar uydusunun bulutlu havada ve gece görüntü alabilmesinin nedeni nedir?',
      options: [
        'Görünür ışıkla çok yüksek çözünürlüklü optik sensör kullanması',
        'Kendi mikrodalga sinyalini gönderip yankısını ölçen aktif bir radar olması',
        'Yalnızca termal kızılötesi ışımayı algılaması',
        'Bulutları sonradan yazılımla silmesi',
      ],
      answer: 1,
      explain: 'SAR aktif bir sensördür: kendi mikrodalga darbesini yollar ve yansımasını dinler. Mikrodalgalar bulutları büyük ölçüde geçer ve güneş ışığına ihtiyaç duyulmaz.',
    },
  ],
};
