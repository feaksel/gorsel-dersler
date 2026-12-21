export default {
  id: 5,
  number: '05',
  label: 'CHAFF · FLARE · DECOY',
  title: 'Pasif Karşı Tedbirler',
  subtitle: 'Yarım dalga dipoller, süzülen chaff bulutları, flare ve decoy\'lar, radar soğurucu yüzeyler.',
  accent: '#ff8f6b',
  accent2: '#ffd166',
  lab: 'chaff',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Chaff: Yarım Dalga Dipoller',
      narration: `Chaff, radarı aldatmak için havaya bırakılan çok sayıda ince metal şeritten oluşur. Her şerit, radarın dalga boyunun yaklaşık yarısı uzunluğunda bir dipol gibi davranır ve gelen dalgayla rezonansa girerek onu her yöne yeniden yansıtır. Rastgele yönelimli tek bir yarım dalga dipolün ortalama radar kesiti, dalga boyunun karesi cinsinden yaklaşık sıfır virgül on yedi çarpı lambda kare alınır. Bir milyon şerit düşünün: etkin kesit yüz elli metrekareyi aşar. Ancak rezonans keskin olduğu için chaff belirli bir frekans bandında etkilidir; radar frekans değiştirirse etkisi azalır. İkinci Dünya Savaşı'ndaki Window fotoğrafı bu fikrin ne kadar eski olduğunu gösteriyor. Bu yüzden chaff paketleri genellikle birden çok uzunlukta şerit içerir.`,
    },
    {
      id: 'ch05-s2',
      title: 'Chaff Bulutu: Doğuş, Süzülme, Dağılma',
      narration: `Chaff havaya bırakıldığında hemen mükemmel bir bulut olmaz. Önce paket açılır, şeritler birkaç saniye içinde yayılarak bir bulut haline gelir; buna bloom denir. Bulut rüzgârla sürüklenir, yerçekimiyle yavaşça alçalır ve türbülansla genişler. Radarın çözünürlük hücresine giren şerit sayısı zamanla değişir: bulut hücreyi tamamen doldurduğunda kesit en yüksektir, sonra dağıldıkça düşer. Chaff bulutu radar ekranında gerçek uçaktan çok daha güçlü bir yankı üretebilir ve izi koparabilir. Fakat bulut neredeyse rüzgâr hızıyla hareket eder; uçak ise çok daha hızlıdır. Bu hız farkı, Doppler süzgeçlerinin chaff'a karşı neden bu kadar etkili olduğunu açıklar. Rüzgâr yönü ve şiddeti bulutun nereye sürükleneceğini belirler. Radarın çözünürlük hücresi bu hesabın anahtarıdır.`,
    },
    {
      id: 'ch05-s3',
      title: 'Flare, Decoy ve Soğurucu Kaplamalar',
      narration: `Pasif önlemler yalnızca radar chaff'ından ibaret değildir. Isı güdümlü füzelerin sensörünü yanıltmak için uçaklardan sıcak flare'ler atılır; bunlar motorun kızılötesi izine benzer parlak kaynaklar oluşturur. Radar için çekilen decoy'lar ise uçağın yerine sahte bir yankı üretir. Diğer yandan hedefin kendisini daha az görünür yapmak için radar soğurucu malzemeler, özel boya katmanları ve şekillendirme kullanılır. Soğurucu malzeme gelen enerjiyi ısıya çevirerek yansıtmayı azaltır; şekillendirme ise dik yansımaları başka yönlere saptırır. Bütün bu yöntemlerin ortak amacı, hedefin radar kesitini ya da sensörün gördüğü yanlış hedefi değiştirmektir. Ama hiçbiri tek başına sihirli değildir; her biri belirli bir tehdit ve bant için tasarlanır.`,
    },
    {
      id: 'ch05-s4',
      title: 'RCS Yönetimi ve Gizlilik (Stealth)',
      narration: `Gizlilik, yani stealth, bir uçağı tamamen görünmez yapmak değil, radarın onu yeterince uzaktan tespit etmesini zorlaştırmaktır. Radar menzili radar kesitinin dördüncü köküyle değişir: kesiti on altı kat küçültmek menzili yarıya indirir. Bu yüzden bir iki desibel kesit azaltmak bile operasyonel olarak anlamlıdır. Şekillendirme dik açılı yansımaları önler, radar soğurucu malzemeler enerjiyi sönümler, pasif iptal katmanları ise yüzeye yakın yansımaları girişimle bastırır. Ama düşük gözlenebilirlik pahalıdır, bakım gerektirir ve her açıdan aynı değildir. Üstelik düşük kesitli bir platform karıştırmayla birleştiğinde radarın yakma menzilini daha da içeri iter ve radarın güvenli mesafesini daraltır. Ayrıca bakım ve onarım maliyetleri de tasarım kararlarını etkiler. Gizlilik ile performans arasında sürekli bir denge kurulur.`,
    },
  ],
  quiz: [
    {
      q: 'Chaff şeritlerinin radar dalgasını güçlü biçimde geri yansıtması hangi koşula bağlıdır?',
      options: [
        'Şerit uzunluğunun radarın dalga boyunun yaklaşık yarısı (λ/2 rezonansı) olması',
        'Şeritlerin radar frekansından bağımsız olarak her uzunlukta aynı etkiyi göstermesi',
        'Şeritlerin yalnızca manyetik malzemeden yapılması',
        'Radarın dalga boyunun şerit uzunluğunun bin katı olması',
      ],
      answer: 0,
      explain: 'Yarım dalga dipol rezonansı, şerit uzunluğu λ/2 civarında olduğunda en güçlü geri saçılmayı verir. Rezonans bant genişliği sınırlı olduğu için farklı frekanslarda etki azalır; pratikte farklı uzunluklarda şerit karışımları kullanılır.',
    },
    {
      q: 'Modern bir Doppler radarının chaff bulutunu gerçek uçaktan ayırmasını sağlayan temel fark nedir?',
      options: [
        'Chaff şeritleri radarı hiç yansıtmaz',
        'Chaff bulutu rüzgârla yavaş sürüklenirken uçağın radyal hızının çok daha yüksek olması',
        'Uçak her zaman daha büyük RCS değerine sahiptir',
        'Chaff yalnızca kızılötesi bantta etkilidir',
      ],
      answer: 1,
      explain: 'Chaff kütlesi hafif olduğu için rüzgâr ve yerçekimiyle yavaş hareket eder; uçağın hızı bunun çok üzerindedir. Doppler/MTI işleme, hız farkına göre chaff yankısını süzüp atabilir.',
    },
  ],
};
