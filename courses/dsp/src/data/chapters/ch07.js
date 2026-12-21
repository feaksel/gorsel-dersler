export default {
  id: 7,
  number: '07',
  label: 'FREKANS YANITI',
  title: 'Frekans Yanıtı, Bode ve Grup Gecikmesi',
  subtitle: 'Bir filtrenin kazancı ve fazı her frekansta ne söyler? Desibel eğrisinden grup gecikmesine.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: 'fir',
  labLabel: 'FIR Filtre Tasarımcısı',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Frekans Yanıtı H(e^{jω})',
      narration: `Bir filtrenin katsayılarını bilmek yeterli değildir; hangi frekansı ne kadar geçirdiğini görmek isteriz. Frekans yanıtı, dürtü yanıtının birim çember üzerindeki z-dönüşümüdür: h[n] çarpı e üzeri eksi j omega n toplamı. Sonuç karmaşık bir sayıdır; büyüklüğü kazanç, açısı fazdır. Normalize frekans omega, saniyedeki frekansın örnekleme hızına oranının ikiπ katıdır. Alçak geçiren bir filtrede geçiş bandı, kesim kenarı ve durdurma bandı bu eğrinin üç bölgesidir. Kesim frekansı genellikle kazancın tepe değerinden üç desibel düştüğü nokta olarak tanımlanır. Gerçek sinyallerde bir filtrenin zaman alanındaki etkisini görmek için birim dürtü veya basamak yanıtına da bakmak faydalıdır.`,
    },
    {
      id: 'ch07-s2',
      title: 'Bode ve Kutup-Sıfır Grafiği',
      narration: `Bode grafiği, kazancı desibel ve fazı derece cinsinden logaritmik frekans eksenine karşı çizer. Her kutup yüksek frekanslarda yirmi desibel bölü dekatlık aşağı eğim, her sıfır ise yukarı eğim ekler. Kutup-sıfır düzleminde kazanç yine uzaklık oranıdır: birim çember üzerinde yürüdükçe bir kutba yaklaşmak kazancı yükseltir, bir sıfıra yaklaşmak düşürür. Keskin bir rezonans, birim çembere yakın bir kutup çiftinden doğar; çentik ise birim çembere yakın sıfırlarla yapılır. Bu geometrik bakış, karmaşık transfer fonksiyonlarını tek bakışta okumayı sağlar. Sayısal filtrelerde frekans ekseni örnekleme hızına göre normalize edilir; bu yüzden aynı katsayılar farklı örnekleme hızlarında farklı fiziksel kesim frekansları verir.`,
    },
    {
      id: 'ch07-s3',
      title: 'Faz ve Grup Gecikmesi',
      narration: `Filtrenin fazı, her frekans bileşeninin ne kadar kaydırıldığını söyler. Grup gecikmesi, fazın frekansa göre türevinin eksi işaretlisidir ve dalga zarfının filtrede geçirdiği gecikmeyi verir. Doğrusal fazda grup gecikmesi tüm frekanslarda sabittir; böylece sinyalin biçimi bozulmadan yalnızca gecikmiş olur. Simetrik N katsayılı FIR filtrenin grup gecikmesi N eksi bir bölü iki örnek, yani N eksi bir bölü iki fs saniyedir. Örneğin otuz üç katsayılı filtre sekiz kilohertzde iki milisaniye geciktirir. IIR filtrelerde faz doğrusal olmadığı için dikdörtgen darbelerin kenarları yayılır; bu bozulma faz ekolayzırla azaltılabilir. Ses sistemlerinde faz bozulması genellikle fark edilmezken radar ve sayısal haberleşmede darbe biçimi doğrudan bilgi taşıdığı için kritik olur.`,
    },
    {
      id: 'ch07-s4',
      title: 'Filtre Seçimi ve Şartname',
      narration: `Bir filtre tasarlamadan önce şartnameyi yazmak gerekir: geçiş bandı kenarı ve dalgalanması, durdurma bandı kenarı ve zayıflaması, örnekleme hızı, faz gereksinimi ve hesaplama bütçesi. Geçiş bandı darsa ya da zayıflama yüksekse FIR filtrenin katsayı sayısı hızla büyür; IIR aynı şartnameyi çok daha düşük dereceyle karşılar. Buna karşılık doğrusal faz ve kararlılık garanti isteniyorsa FIR öne çıkar. Ses sistemlerinde elli hertz şebeke cızırtısını silmek için çentik filtre, hoparlör ayrımı için çapraz geçiren filtreler, ölçümde ise hareketli ortalama gibi basit yapılar kullanılır. Doğru seçim, uygulamanın ihtiyacına göre bu ödünlerin bilinçli dengesidir. Laboratuvarda katsayı sayısını ve pencereyi değiştirerek bu ödünleri kendi gözünüzle karşılaştırabilirsiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Grup gecikmesi tanımı aşağıdakilerden hangisidir?',
      options: [
        'Fazın frekansa göre türevinin eksi işaretlisi: τg(ω) = −dφ/dω',
        'Kazancın desibel cinsinden değeri',
        'Filtrenin katsayı sayısı',
        'Örnekleme periyodunun iki katı',
      ],
      answer: 0,
      explain: 'Grup gecikmesi zarf gecikmesini verir: τg = −dφ/dω. Doğrusal fazda sabittir; simetrik FIR’da (N−1)/2 örnektir.',
    },
    {
      q: '8 kHz örneklemede 33 katsayılı simetrik FIR filtrenin grup gecikmesi kaç milisaniyedir?',
      options: ['0,5 ms', '1 ms', '2 ms', '4 ms'],
      answer: 2,
      explain: 'Gecikme (N−1)/2 = 16 örnektir. 16 / 8000 Hz = 0,002 s = 2 ms.',
    },
  ],
};
