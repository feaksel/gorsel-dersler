export default {
  id: 5,
  number: '05',
  label: 'FIR TASARIMI',
  title: 'FIR Filtre Tasarımı',
  subtitle: 'Sinc darbesini pencerelemek: sonlu katsayılarla doğrusal fazlı, her zaman kararlı filtreler kurmak.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: 'fir',
  labLabel: 'FIR Filtre Tasarımcısı',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'FIR Yapısı ve Kazanç',
      narration: `Sonlu dürtü yanıtlı filtre, çıkışını yalnızca girişin bugünkü ve geçmiş değerlerinin ağırlıklı toplamı olarak hesaplar. Katsayılar bir kademeli gecikme hattı boyunca dizilir; her örnek kendi katsayısıyla çarpılıp toplanır. Geri besleme olmadığı için FIR filtre her zaman kararlıdır ve tüm kutupları z-düzleminin merkezinde yer alır. En güzel özelliği ise katsayılar simetrikse doğrusal faz vermesidir. Bu durumda grup gecikmesi tüm frekanslarda sabittir ve N katsayılı filtrenin gecikmesi N eksi bir bölü iki örnektir. Örneğin beş katsayılı bir filtre tam iki örnek geciktirir. Katsayılar antisimetrik seçildiğinde ise Hilbert dönüştürücü gibi doksan derece faz kaydıran filtreler elde edilir.`,
    },
    {
      id: 'ch05-s2',
      title: 'İdeal Alçak Geçiren ve Sinc',
      narration: `İdeal bir alçak geçiren filtrenin frekans yanıtı bir dikdörtgendir: kesim frekansına kadar bire eşit, sonrasında sıfır. Bunun ters ayrık zamanlı Fourier dönüşümü sinc fonksiyonudur: sinüs omega c çarpı n bölü pi n. Ne yazık ki sinc darbesi sonsuza uzanır ve sıfırdan önce de değer alır; yani ideal filtre ne sonludur ne de nedenseldir. Pratik çözüm darbeyi ortadan sağa kaydırıp sonlu sayıda katsayıyla kesmek ve bir pencereyle çarpmaktır. Ani kesme, kesim kenarında yüzde dokuz civarında Gibbs salınımına yol açar. Pencere seçimi ana lob genişliği ile yan lob bastırması arasındaki ödünü belirler. Kaiser penceresi ise tek bir parametreyle yan lob bastırması ile ana lob genişliği arasında sürekli bir ayar sunar.`,
    },
    {
      id: 'ch05-s3',
      title: 'Tasarım Denklemi ve Örnek',
      narration: `Pratikte tasarım birkaç adıma iner: hedef kesim frekansı, geçiş bandı genişliği ve durdurma bandı zayıflamasını belirle, katsayı sayısını tahmin et, pencereyi seç ve katsayıları hesapla. Pencere yönteminde geçiş bandı yaklaşık olarak ana lob genişliği çarpı fs bölü N kadardır. Örneğin sekiz kilohertz örnekleme, bir kilohertz kesim frekansı ve otuz üç katsayılı Hamming penceresi seçelim. Hamming'in ana lobu dört kutu genişliğinde olduğundan geçiş bandı yaklaşık dokuz yüz yetmiş hertz olur; durdurma bandı zayıflaması kırk iki desibelin üzerindedir. Katsayılar ideal sinc ile pencerenin çarpımıdır ve toplamı bire normalize edilir. Daha titiz tasarımlarda Parks-McClellan gibi eş dalgalı yöntemler katsayı sayısını daha da düşürebilir.`,
    },
    {
      id: 'ch05-s4',
      title: 'Uygulama: Giriş ve Çıkış',
      narration: `Tasarlanan filtreyi gerçek bir girişe uyguladığımızda ne görürüz? Sekiz yüz hertzlik yararlı ton geçiş bandında olduğu için neredeyse değişmeden geçer; dört buçuk kilohertzlik girişim ise durdurma bandında olduğundan güçlü biçimde bastırılır. Katsayılar simetrik olduğu için çıkış dalgası biçim değiştirmez, yalnızca sabit bir gecikmeyle gecikir. Bu özellik dijital haberleşmede ve ses işlemede dalga biçiminin korunması gereken yerlerde paha biçilmezdir. Filtrenin kazanç hesapları geçiş bandı dalgalanması, durdurma bandı zayıflaması ve geçiş genişliğiyle değerlendirilir. Yarı bant filtreler ise iki kat ondalık indirme için özel verimli bir ailedir. Katsayı sayısı arttıkça geçiş bandı daralır ve durdurma bandı derinleşir; ancak gecikme ve çarpım maliyeti de büyür.`,
    },
  ],
  quiz: [
    {
      q: '33 katsayılı simetrik doğrusal fazlı bir FIR filtrenin örnek cinsinden grup gecikmesi kaçtır?',
      options: ['33 örnek', '32 örnek', '16 örnek', '8 örnek'],
      answer: 2,
      explain: 'Simetrik FIR filtrede grup gecikmesi (N−1)/2 örnektir: (33−1)/2 = 16 örnek. 8 kHz örneklemede bu 2 ms’ye karşılık gelir.',
    },
    {
      q: 'İdeal alçak geçiren filtrenin dürtü yanıtı neden doğrudan kullanılamaz?',
      options: [
        'Katsayıları negatif olduğu için',
        'Sonsuz uzunlukta ve nedensel olmadığı için',
        'Frekans yanıtı doğrusal fazlı olmadığı için',
        'Yalnızca yüksek frekanslarda çalıştığı için',
      ],
      answer: 1,
      explain: 'İdeal dikdörtgen frekans yanıtının ters dönüşümü sinc’tir; sonsuz desteklidir ve n<0 için de sıfırdan farklıdır. Bu yüzden kırpılır, kaydırılır ve pencerelenir.',
    },
  ],
};
