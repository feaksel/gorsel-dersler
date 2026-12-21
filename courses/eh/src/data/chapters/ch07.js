export default {
  id: 7,
  number: '07',
  label: 'ANTEN & POLARİZASYON',
  title: 'ECCM: Uzay ve Polarizasyon',
  subtitle: 'Yan hüzme bastırma, adaptif hüzmeleme, monopulse ve polarizasyon çeşitlemesiyle uzayda koruma.',
  accent: '#f2546b',
  accent2: '#7ee0ff',
  lab: null,
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Yan Hüzme Bastırma (SLB) ve SLC',
      narration: `Radar anteni asıl hüzme dışında yan hüzmeler de üretir. Uzaktan karıştıran bir verici ana hüzme yerine yan hüzmelere girerse, karıştırma gücü anten kazancı kadar zayıflamış olarak gelir; ama yine de hedefi bastırabilir. Yan hüzme bastırma, yardımcı bir anten ve karşılaştırma kanalı kullanır: yardımcı kanal ana kanaldan daha güçlü bir sinyal görürse bu sinyalin yan hüzmeden geldiği anlaşılır ve işleme alınmaz. Yan hüzme iptal edici ise yardımcı antenlerden gelen sinyali uygun ağırlıklarla çıkararak karıştırmayı söndürür. Bu yöntemler özellikle uzak destek karıştırmasına karşı değerlidir, çünkü karıştırıcı çoğu zaman yan hüzmeden içeri sızar. Ana hüzmeden gelen karıştırma için ise başka koruma katmanları gerekir.`,
    },
    {
      id: 'ch07-s2',
      title: 'Adaptif Hüzme Şekillendirme ve Nokta Bastırma',
      narration: `Faz dizili antenlerde her bir elemanın fazı ve genliği sayısal olarak kontrol edilebilir. Bu özgürlük, anten desenini elektrikle değiştirmeyi mümkün kılar. Adaptif hüzmeleme, karıştırıcının geldiği yönde desene bir çukur, yani null yerleştirir; böylece karıştırma gücü anten çıkışında sıfıra yaklaşır. Aynı anda hedef yönünde kazanç korunur. Dijital hüzme şekillendirme, alınan sinyali her elemanda ayrı örnekleyip işleyerek birden fazla yönde aynı anda çukur oluşturabilir. Bu teknoloji AESA radarların en güçlü ECCM araçlarından biridir. Ancak çok hızlı hareket eden karıştırıcılar, kestirim gecikmesi ve kalibrasyon hataları çukur kalitesini sınırlar; bu yüzden dizi kalibrasyonu düzenli olarak yenilenmelidir. Dizi elemanlarının sayısı arttıkça çukur derinliği ve açı çözünürlüğü artar.`,
    },
    {
      id: 'ch07-s3',
      title: 'Monopulse ve Açı Aldatmayı Savuşturmak',
      narration: `Monopulse radar, tek bir darbede hedefin açısını ölçmek için toplam ve fark hüzme desenlerini karşılaştırır. Fark kanalının işareti hedefin merkezden hangi yana saptığını, büyüklüğü ise ne kadar saptığını söyler. Bu yöntem, tarama sırasında birden çok darbe toplayan eski radarlara göre aldatmaya çok daha dirençlidir. Yine de iki kaynaktan gelen sinyaller aynı anda fark kanalını bozabilir; buna karşı çoklu darbe tutarlılığı, polarizasyon çeşitlemesi ve açı geçmişi kontrolü kullanılır. Yan hüzmeden gelen karıştırma ise fark deseninde farklı bir etki yaratır; yan hüzme bastırma devreye girer. Açı aldatmasını anlamak, radarın yön bulma zincirindeki her karşılaştırmayı tanımakla başlar. Faz karşılaştırması da bu tutarlılık zincirinin parçasıdır. Tek darbe ölçümü hızlıdır.`,
    },
    {
      id: 'ch07-s4',
      title: 'Polarizasyon Çeşitlemesi',
      narration: `Elektromanyetik dalganın elektrik alanı yayılma yönüne diktir; bu dik düzlemde doğrusal, dairesel veya eliptik polarizasyon olabilir. Radar anteni genellikle yatay veya düşey doğrusal polarizasyonla çalışır; hava durumu ve chaff karıştırması ise polarizasyonu karışık hale getirebilir. Polarizasyon çeşitlemesi, radarın bir darbede yatay, sonrakinde düşey polarizasyon göndermesidir. Chaff gibi rastgele yönelimli dipoller polarizasyona duyarlıdır ve bazı konfigürasyonlarda çapraz polarizasyonlu yankı zayıflar. Dairesel polarizasyon ise yağmur ve iyonosfer kaynaklı dönmeleri daha iyi tolere eder. Polarizasyon, spektrum ve zamanın yanında uzayın da korunması gereken üçüncü serbestlik derecesidir; doğru seçilmiş polarizasyon hem gürültüyü hem de aldatmayı azaltabilir. Anten tasarımında polarizasyon uyumu kayıpları doğrudan azaltır. Bu yüzden sistem tasarımı bütüncül yapılır.`,
    },
  ],
  quiz: [
    {
      q: 'Yan hüzme bastırma (SLB) devresi ne işe yarar?',
      options: [
        'Yardımcı antenin sinyali ana anteninkinden daha güçlüyse, gelen enerjinin yan hüzmeden (ör. karıştırıcıdan) geldiğini anlar ve o darbeyi işleme almaz',
        'Radarın tepe gücünü iki katına çıkarır',
        'Karıştırıcının frekansını ölçüp ona karıştırma yapar',
        'Hedefin RCS değerini büyütür',
      ],
      answer: 0,
      explain: 'SLB, ana hüzme ile düşük kazançlı yardımcı anten kanalını karşılaştırır. Ana kanalda sinyal varken yardımcı kanal daha güçlü görünüyorsa sinyalin yan hüzme yönünden geldiği sonucuna varılır ve bloke edilir.',
    },
    {
      q: 'AESA gibi faz dizili bir radarda adaptif hüzmeleme (null steering) nasıl uygulanır?',
      options: [
        'Anten fiziksel olarak döndürülerek karıştırıcıdan uzaklaştırılır',
        'Dizi elemanlarının faz ve/veya genlik ağırlıkları ayarlanarak karıştırıcı yönünde anten deseninde bir çukur (null) oluşturulur',
        'Karıştırıcının frekansına geçilerek onunla aynı dalga gönderilir',
        'Alıcı bant genişliği sıfıra indirilir',
      ],
      answer: 1,
      explain: 'Faz dizilerinde her elemanın ağırlığı sayısal olarak kontrol edilir. Uygun ağırlıklarla karıştırıcı yönünde desen sıfırı (null) oluşturulur, hedef yönündeki kazanç korunur. Birden fazla karıştırıcı için birden çok null gerekebilir.',
    },
  ],
};
