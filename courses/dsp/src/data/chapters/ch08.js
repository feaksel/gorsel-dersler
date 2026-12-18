export default {
  id: 8,
  number: '08',
  label: 'ÇOKLU HIZ',
  title: 'Çoklu Hız İşleme',
  subtitle: 'Örnekleme hızını değiştirmek: ondalık indirme, ara değerleme, polifaz verimliliği ve filtre bankaları.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Desimasyon: Hız Düşürme',
      narration: `Bazen sinyalin tamamına değil, daha yavaş bir örnekleme hızına ihtiyaç duyarız. Desimasyon, her M örnekten yalnızca birini tutmaktır. Fakat örnek atmak spektrumu genişletir ve yeni bir katlanma riski doğurur; bu yüzden örneklerden önce kesim frekansı yeni Nyquist sınırı olan fs bölü iki M'ye ayarlanmış bir alçak geçiren filtre kullanılır. Örneğin kırk sekiz kilohertzden on altı kilohertz'e inmek için M eşittir üç seçilir ve sekiz kilohertzin üzerindeki her şey önce temizlenir. Bu filtreyi yüksek hızda çalıştırmak pahalıdır; polifaz yapılar bu maliyeti önemli ölçüde düşürür. Desimasyon filtresi kazancı bir olacak şekilde tasarlanır; aksi hâlde çıkış işaretinin genliği hatalı ölçeklenir.`,
    },
    {
      id: 'ch08-s2',
      title: 'İnterpolasyon: Hız Yükseltme',
      narration: `Örnekleme hızını yükseltmek için interpolasyon yapılır: ardışık örneklerin arasına L eksi bir tane sıfır yerleştirilir, ardından bir alçak geçiren filtre uygulanır. Sıfır yerleştirmek spektrumu sıkıştırır ve orijinal spektrumun görüntülerini oluşturur; filtre bu görüntüleri siler ve aradaki değerleri yumuşak biçimde doldurur. Çıkışın genliği L kat küçülmemesi için filtre kazancı L olacak şekilde ölçeklenir. Örneğin sekiz kilohertzlik sesi kırk sekiz kilohertze çıkarmak için L eşittir altı kullanılır ve dört kilohertzin üzerindeki görüntüler filtrelenir. Dijital ses çeviricilerinin çoğunda bu işlem birkaç aşamada yapılır. Bu işlem, analog çıkış filtresinin yükünü azaltmak için ses çeviricilerde ve yazılım tanımlı radyolarda yaygın biçimde kullanılır.`,
    },
    {
      id: 'ch08-s3',
      title: 'Polifaz ve Rasyonel Oranlar',
      narration: `Gerçek sistemlerde hız oranı çoğu zaman kesirli olur: kırk dört nokta bir kilohertzlik bir kaydı kırk sekiz kilohertze çevirmek gibi. Bu durumda önce L kat yukarı, sonra M kat aşağı örnekleme yapılır; L yüz altmış, M yüz kırk yedi gibi büyük sayılar olabilir. Tek bir filtre hem görüntüleri hem de aliasları bastıracak biçimde seçilir. Polifaz ayrıştırmasında filtre, alt filtrelerin gecikmeli toplamlarına bölünür ve yalnızca gerekli fazlar hesaplanır. Böylece yüksek hızda çalışan çarpım sayısı L veya M katına varan oranlarda azalır. Yarım bant filtreler ve CIC yapıları bu aile içinde en yaygın verimli araçlardır. Rasyonel oranlı çeviricilerde toplam gecikme ve bellek kullanımı da filtre uzunluğuyla birlikte dikkatle hesaplanmalıdır.`,
    },
    {
      id: 'ch08-s4',
      title: 'Filtre Bankaları ve Uygulamalar',
      narration: `Çoklu hız işlemenin en güçlü fikri, sinyali birden fazla alt banda ayırmaktır. Analiz filtresi bankası girişi birbirini tamamlayan bantlara böler ve her bandı ondalık indirir; sentez bankası tersini yaparak sinyali yeniden birleştirir. Ayna görüntülü karesel filtrelere sahip QMF bankaları, alt bantlardaki aliasları birbirini götürecek biçimde tasarlanır. Dalgacık dönüşümü ve modern kanal ayırıcılar bu fikrin uzantısıdır. OFDM gibi çok taşıyıcılı haberleşmede ise hızlı Fourier dönüşümü, aynı anda çok sayıda alt kanalı ayıran bir filtre bankası gibi çalışır. Ses biçim dönüştürme ve hız değiştirme bu ailenin günlük kullanımdaki en yaygın örnekleridir. Bu mimariler sayesinde tek bir geniş bantlı çeviriciden gelen veri, yazılımla birçok bağımsız kanala ayrılabilir.`,
    },
  ],
  quiz: [
    {
      q: '48 kHz’den 16 kHz’e desimasyon (M = 3) yapılacak. Alçak geçiren filtrenin kesim frekansı en fazla kaç olmalıdır?',
      options: ['24 kHz', '16 kHz', '8 kHz', '4 kHz'],
      answer: 2,
      explain: 'Yeni örnekleme hızı 16 kHz olduğundan yeni Nyquist sınırı 8 kHz’tir. Örnek atmadan önce 8 kHz üzeri bastırılmalıdır.',
    },
    {
      q: 'L = 4 kat interpolasyonda örnekler arasına sıfır yerleştirdikten sonra alçak geçiren filtrenin kazancı neden L olacak şekilde ölçeklenir?',
      options: [
        'Görüntüleri büyütmek için',
        'Sıfır eklenmesi ortalama genliği 1/L’ye düşürdüğü için',
        'Filtreyi kararsız hâle getirmek için',
        'Örnekleme hızını düşürmek için',
      ],
      answer: 1,
      explain: 'Sıfır yerleştirme, zaman ekseninde enerjiyi seyreltir ve sıfır frekansındaki kazancı L’de bire indirir. Filtrenin DC kazancı L olmazsa çıkış genliği düşük kalır.',
    },
  ],
};
