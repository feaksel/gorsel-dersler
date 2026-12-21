export default {
  id: 7,
  number: '07',
  label: 'HASSAS GNSS',
  title: 'Farklı GNSS ve RTK',
  subtitle: 'DGPS’ten RTK’ya, PPP ve SBAS’tan çoklu takımyıldıza: metrelerden santimetreye, doğruluktan bütünlüğe.',
  accent: '#2dd4bf',
  accent2: '#a78bfa',
  lab: null,
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Diferansiyel GNSS: Ortak Hataları Çıkarmak',
      narration: `Standart GNSS'in hatası çoğunlukla uydudan gelmeyen, atmosferden ve yörünge bilgisinden gelen ortak bir hatadır. Birkaç on kilometre ötedeki sabit bir referans istasyonu kendi konumunu tam olarak bildiği için uydulardan gelen mesafelerin fazlalığını hesaplayabilir. Bu düzeltmeler RTCM formatında radyo ya da internet üzerinden yakındaki alıcıya iletilir. Alıcının ölçtüğü koddan aynı düzeltme çıkarıldığında iyonosfer, troposfer ve saat hatalarının büyük kısmı sadeleşir. Kod tabanlı diferansiyel GNSS, yani DGPS, doğruluğu birkaç metreden yaklaşık yarım ile bir metreye indirir. Aynı fikir açık denizlerde yüzer şamandıralar ve havaalanlarında yerel düzeltme ağlarıyla da kullanılır. Ancak DGPS kod ölçümüyle sınırlı kaldığı için santimetre hassasiyetine ulaşamaz.`,
    },
    {
      id: 'ch07-s2',
      title: 'RTK: Taşıyıcı Fazla Santimetreye İnmek',
      narration: `Gerçek zamanlı kinematik, yani RTK, düzeltmeyi kodun değil taşıyıcı fazın üzerine kurar. Referans istasyonu ve gezici alıcı aynı uyduların taşıyıcı fazını ölçer; iki ölçüm arasındaki fark alındığında uydu saati ve çoğu atmosferik hata neredeyse tamamen silinir. Geriye dalga boyu 19 santimetre olan bir faz ve tam dalga sayısını gösteren tamsayı belirsizliği kalır. Bu belirsizlikler tamsayı en küçük kareler yöntemleriyle, örneğin LAMBDA algoritmasıyla aranır; tamsayılar doğru bulunduğunda çözüm sabit, yani fixed olur. Fixed RTK doğruluğu yaklaşık bir santimetre artı baz uzunluğunun milyonda biri kadardır; on kilometrelik bazda bu iki santimetreye karşılık gelir. Belirsizlikler henüz tamsayıya bağlanmadığında çözüm float kalır ve genellikle desimetre düzeyindedir. Baz uzadıkça iyonosfer farkı büyür, sabit çözüm için gereken süre uzar ve uydu sayısı kritik hâle gelir.`,
    },
    {
      id: 'ch07-s3',
      title: 'PPP, SBAS ve Hassas Nokta Konumlama',
      narration: `RTK yerel bir referans istasyonu gerektirirken PPP, yani hassas nokta konumlama, dünya çapında yayımlanan hassas uydu yörüngeleri ve saat düzeltmeleriyle tek alıcıdan konum çözer. Uluslararası GNSS Servisi'nin ürünleri uydu saatlerini nanosaniye altı doğrulukla verir; alıcı çift frekanslı ölçümlerle iyonosferi de yok ettiğinde birkaç santimetreye inebilir. Bedeli başlangıç yakınsama süresidir: klasik PPP'de tamsayı belirsizliklerinin oturması on ile otuz dakika sürebilir. PPP-RTK, bölgesel düzeltmelerle bu süreyi saniyelere indirmeyi amaçlar. SBAS ise daha mütevazı bir hedef taşır: jeostasyoner uydular üzerinden yayımlanan bütünlük ve iyonosfer düzeltmeleriyle GPS doğruluğunu bir ile üç metreye çıkarır. Avrupa'da EGNOS, Kuzey Amerika'da WAAS ve Hindistan'da GAGAN bu hizmeti verir; havacılıkta yaklaşma prosedürlerini destekler.`,
    },
    {
      id: 'ch07-s4',
      title: 'Çoklu Takımyıldız, L5 ve Bütünlük',
      narration: `Modern alıcılar artık tek bir takımyıldıza bağlı değildir. GPS, Galileo, GLONASS ve BeiDou'nun birlikte kullanılması gökyüzünde görülebilir uydu sayısını otuz kırkın üzerine çıkarır, iyi geometri olasılığını artırır ve kentsel kanyonlarda bile çözümü ayakta tutar. L5 gibi ikinci ve üçüncü sivil frekanslar iyonosferi doğrudan yok etmenin yanında daha yüksek güç ve daha geniş bant sağlar. Ancak askeri ve sivil altyapılar için asıl mesele yalnızca doğruluk değil, güvenilirliktir. Alıcı, sinyal bütünlüğünü izleyerek bozuk uyduları dışlar; gelişmiş alıcı otonom bütünlük izleme algoritmaları hata sınırlarını garanti eder. Karıştırma ve aldatma saldırılarına karşı çoklu frekans, çoklu takımyıldız, atalet navigasyonu ve açı anten dizileri birlikte kullanılır. Bu yüzden yeni nesil GNSS bir doğruluk yarışı olduğu kadar bir dayanıklılık mühendisliğidir.`,
    },
  ],
  quiz: [
    {
      q: '10 km baz uzunluğunda fixed RTK’nın tipik doğruluğu yaklaşık nedir?',
      options: ['2 cm', '20 cm', '2 m', '20 m'],
      answer: 0,
      explain: 'Fixed RTK doğruluğu ≈ 1 cm + 1 ppm × baz uzunluğu. 10 km = 10 000 m için 1 ppm = 1 cm; toplam ≈ 2 cm olur.',
    },
    {
      q: 'DGPS ile RTK arasındaki temel fark nedir?',
      options: [
        'DGPS yalnızca taşıyıcı faz kullanır, RTK kod kullanır',
        'DGPS kod ölçümü ve ortak hata düzeltmeleriyle metre altına iner; RTK taşıyıcı faz ve tamsayı belirsizlik çözümüyle santimetreye ulaşır',
        'RTK uydu saati düzeltmesine ihtiyaç duymaz, DGPS duyar',
        'DGPS yalnızca denizde, RTK yalnızca havada kullanılır',
      ],
      answer: 1,
      explain: 'DGPS kod ölçümlerine referans istasyondan gelen düzeltmeleri uygular (yaklaşık 0,5–1 m). RTK ise taşıyıcı faz farklarını ve tamsayı belirsizlik çözümünü kullanarak santimetre düzeyine iner.',
    },
  ],
};
