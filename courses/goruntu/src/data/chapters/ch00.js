export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Görüntü Nedir?',
  subtitle: 'Bir ekrana güvenle bakmadan önce, ekrandaki sayıların ve o sayıları algılayan gözün hikâyesi.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Pikselin Doğuşu',
      narration: `Bir fotoğrafa baktığınızda renkler ve biçimler görürsünüz; bilgisayar ise yalnızca sayılar görür. Görüntü, iki boyutlu bir ışık şiddeti fonksiyonudur: yatay ve düşey koordinatların her birine düşen parlaklık. Bu fonksiyonu satırlara ve sütunlara bölmek örnekleme, her örneğin şiddetini sonlu sayıda basamağa yuvarlamak ise kuantizasyondur. Ortaya çıkan en küçük kareye piksel diyoruz. Sekiz bitlik gri bir görüntüde her piksel sıfır ile iki yüz elli beş arasında bir tamsayıdır; sıfır siyah, iki yüz elli beş beyazdır. Peki bu sayılar neden bu kadar önemli? Çünkü görüntü işlemenin bütün araçları, sonunda bu sayı dizisi üzerinde yapılan hesaplardan ibarettir.`,
    },
    {
      id: 'ch00-s2',
      title: 'Göz, Işık ve Sensör',
      narration: `İnsan gözü bir kamera değil, son derece uyum sağlayan bir algı sistemidir. Retinadaki çubuk hücreler düşük ışıkta parlaklığı, koni hücreler ise üç farklı dalga boyunda rengi algılar. Bu yüzden parlaklığa göre çok daha geniş bir aralıkta, logaritmik bir duyarlılıkla görürüz. Dijital kameralar ise sensör üzerindeki milyonlarca fotoselden ışığı elektronik yüke çevirir. Tek bir sensör hücresi renk görmez; üzerine yerleştirilen kırmızı, yeşil ve mavi filtrelerden oluşan Bayer mozaiği renk bilgisini yakalar ve interpolasyonla tam renkli görüntüye dönüştürülür. Gözün dinamik aralığı ile sensörün bit derinliği arasındaki fark, görüntü işlemenin en temel gerilimlerinden biridir.`,
    },
    {
      id: 'ch00-s3',
      title: 'Kısa Bir Görüntü Tarihi',
      narration: `Görüntüyü yakalama fikri neredeyse iki yüzyıllık bir serüvendir. Bin sekiz yüz yirmi altıda Niépce, penceresinden bakan görüntüyü saatler süren bir pozlamayla karanlık kutuda sabitledi. Yüz yıl sonra telefon icat edildi, ardından televizyon görüntüyü elektronik olarak taşımayı öğrendi. Bin dokuz yüz elli yedide Russell Kirsch, oğlunun fotoğrafını tarayıp yüz yetmiş altı çarpı yüz yetmiş altı piksellik ilk dijital görüntüyü elde etti. Peşinden uydular, tıbbi görüntüleme, radar ve derin öğrenme geldi. Bugün aynı sayı dizileri hem bir telefon fotoğrafını hem de bir okyanusun yer kabuğu hareketini gözlemliyor.`,
    },
  ],
  quiz: [
    {
      q: 'Dijital bir görüntüde "örnekleme" ve "kuantizasyon" sırasıyla neyi ifade eder?',
      options: [
        'Renk uzayını dönüştürmeyi ve görüntüyü sıkıştırmayı',
        'Görüntüyü satır–sütun ızgarasına bölmeyi ve her örneğin şiddetini sonlu basamaklara yuvarlamayı',
        'Kontrastı artırmayı ve gürültüyü azaltmayı',
        'Sensörü temizlemeyi ve lensi odaklamayı',
      ],
      answer: 1,
      explain: 'Örnekleme uzayı ayrıklaştırır (M×N piksel), kuantizasyon ise her örneğin genliğini 2^B basamağa yuvarlar. İkisi birlikte analog ışığı sayısal piksele dönüştürür.',
    },
    {
      q: '8 bitlik gri bir görüntüde bir pikselin alabileceği değer aralığı ve toplam gri seviye sayısı nedir?',
      options: ['1–8 arası, 8 seviye', '0–255 arası, 256 seviye', '0–100 arası, 101 seviye', '−128 ile +127 arası, 256 seviye'],
      answer: 1,
      explain: '8 bit ile 2⁸ = 256 farklı değer kodlanır; işaretsiz gösterimde bunlar 0 (siyah) ile 255 (beyaz) arasındadır.',
    },
  ],
};
