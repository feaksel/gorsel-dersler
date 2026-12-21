export default {
  id: 5,
  number: '05',
  label: 'REZONATÖRLER & FİLTRELER',
  title: 'Rezonatörler ve Filtreler',
  subtitle: 'Frekansı seçmek: enerjiyi doğru frekansta hapseden devreler ve keskin filtreler.',
  accent: '#f59e0b',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Rezonans ve Q Faktörü',
      narration: `Bir kondansatör ve bir bobin birbirinin reaktansını iptal ettiğinde rezonans oluşur. Seri rezonans frekansı iki pi çarpı karekök L C'nin tersidir. Örneğin yüz nanohenri ve on pikofarad, yüz elli dokuz virgül on beş megahertzde rezonansa gelir. Kalite faktörü Q, rezonansta depolanan enerjinin bir çevrimde harcanan enerjiye oranını ölçer ve seri devrede omega sıfır L bölü R'ye eşittir. Yüklü Q, dış devrenin eklediği kayıplarla düşer; bant genişliği merkez frekans bölü yüklü Q'dur. Örneğin Q elli olduğunda yüz elli dokuz megahertzde bant genişliği yaklaşık üç virgül iki megahertze iner. Rezonatördeki enerji, Q arttıkça daha uzun süre salınıp sönümlenir; bu yüzden yüksek Q seçicilik ve düşük faz gürültüsü sağlar.`,
    },
    {
      id: 'ch05-s2',
      title: 'Dağıtılmış Rezonatörler, Kristal ve Kavite',
      narration: `Yüksek frekansta rezonatörler artık toplu eleman değil, dağıtılmış yapılar olur. Kısa devreli çeyrek dalga hat bir paralel rezonatör gibi davranır; yarım dalga hat ise seri rezonatör oluşturur. Metal bir kavite içinde hapsolan elektromanyetik mod, binlerce mertebesinde Q değerine ulaşabilir. Dielektrik rezonatörler küçük boyutları ve yüksek Q'larıyla osilatörlerde kullanılır. Kuvars kristal ise piezoelektrik etkiyle mekanik rezonansı elektriksel sinyale çevirir; Q değeri on binlerden milyonlara çıkar ve frekans referansı olarak vazgeçilmezdir. Radar vericilerinde kullanılan magnetron kaviteleri de çok yüksek güçlü mikrodalga rezonatörlerine klasik bir örnektir. Kavite boyutları büyüdükçe rezonans frekansı düşer; mod aralığı daralır ve tek modlu çalışma için kavite ölçüleri dikkatle seçilir. Aşırı kuplaj bant genişletir, eksik kuplaj seçiciliği artırır.`,
    },
    {
      id: 'ch05-s3',
      title: 'Filtre Tipleri: Butterworth, Chebyshev, Eliptik',
      narration: `Filtreler, istenen frekans bandını geçirip diğerlerini bastırmak için kullanılır. Alçak geçiren prototipten yüksek geçiren, bant geçiren veya bant söndüren yanıtlara geçilebilir. Butterworth yanıtı geçirme bandında maksimum düzdür; Chebyshev biraz dalgalılık karşılığında daha dik kenar verir; eliptik filtre ise söndürme bandına sonlu sıfırlar koyarak en keskin geçişi sağlar. Bessel filtresi daha yavaş keser ama grup gecikmesini düz tutar, bu yüzden darbe sinyalleri için uygundur. Filtre mertebesi her dekadda yirmi n desibel eğim kazandırır. Tasarımda dalgalılık, ekleme kaybı, durdurma seviyesi ve grup gecikmesi arasında denge kurulur. Mikrodalga filtreler çoğunlukla kavite, interdigital veya mikroşerit rezonatörlerle kurulur.`,
    },
    {
      id: 'ch05-s4',
      title: 'Mikrodalga Filtreler, Ekleme Kaybı ve Seçicilik',
      narration: `Filtre seçerken yalnızca frekans yanıtına değil, ekleme kaybına, dönüş kaybına, durdurma seviyesine ve grup gecikmesi dalgalanmasına da bakmak gerekir. Yüksek Q'lu rezonatörler daha düşük ekleme kaybı verir; Cohn yaklaşımına göre bant geçiren bir filtrenin kaybı, prototip katsayıları toplamı bölü Q çarpı fraksiyonel bant genişliğiyle yaklaşık hesaplanır. Örneğin Q'su bin, fraksiyonel bant genişliği yüzde iki ve katsayı toplamı üç virgül iki olan bir filtre yaklaşık sıfır virgül yedi desibel kaybeder. Duplexer'lar verici ve alıcı yollarını aynı antende ayıran iki bant filtre birleşimidir. Baz istasyonlarında kavite filtreler; telefonlarda yüzey akustik dalga, kısaca SAW, ve hacimsel BAW filtreler kullanılır.`,
    },
  ],
  quiz: [
    {
      q: '100 nH endüktans ve 10 pF kondansatörden oluşan ideal LC devresinin rezonans frekansı nedir?',
      options: ['15,9 MHz', '159 MHz', '1,59 GHz', '15,9 kHz'],
      answer: 1,
      explain: 'f0 = 1/(2π√(LC)) = 1/(2π√(100×10⁻⁹ × 10×10⁻¹²)) = 1/(2π × 10⁻⁹) ≈ 159,15 MHz. Rezonansta endüktif ve kapasitif reaktanslar eşit büyüklükte ve zıt işaretlidir.',
    },
    {
      q: 'Butterworth, Chebyshev ve eliptik filtrelerden hangisi geçirme bandında en düz yanıtı verir?',
      options: ['Chebyshev', 'Eliptik (Cauer)', 'Butterworth', 'Bessel'],
      answer: 2,
      explain: 'Butterworth filtresi “maksimum düz” yanıtıyla geçirme bandında dalgalılık göstermez. Chebyshev eşit dalgalılık, eliptik filtre hem geçirme hem söndürme bandında dalgalılık kullanır; Bessel ise doğrusal faza odaklanır.',
    },
  ],
};
