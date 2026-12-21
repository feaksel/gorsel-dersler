export default {
  id: 10,
  number: '10',
  label: 'MİKRODALGA & YENİ SINIRLAR',
  title: 'Mikrodalga ve Yeni Sınırlar',
  subtitle: "Planar hatlardan dalga kılavuzlarına, metamalzemelerden terahertz'e uzanan üst frekanslar.",
  accent: '#818cf8',
  accent2: '#22d3ee',
  lab: null,
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Mikroşerit ve Planar Hatlar',
      narration: `Mikroşerit, dielektrik tabakanın bir yüzünde iletken şerit, diğer yüzünde toprak düzlemi olan planardır. Alanın bir kısmı dielektrikte, bir kısmı havada ilerlediği için etkin dielektrik sabiti iki ortam arasında bir değer alır ve yaklaşık olarak epsilon artı bir bölü iki artı farkın yarısı çarpı on iki h bölü w'nin kareköküyle hesaplanır. Şerit genişliğinin tabaka kalınlığına oranı karakteristik empedansı belirler: FR-4 üzerinde elli ohm için genişlik kalınlığın yaklaşık bir virgül dokuz katıdır. Mikroşerit kayıpları iletken kaybı, dielektrik kaybı ve ışıma kaybından oluşur. Köşe dönüşleri, geçiş delikleri ve toprak düzlemindeki süreksizlikler empedans bozulmalarına yol açar. Koplanar dalga kılavuzu ve şerit hat gibi diğer planar yapılar yüksek frekansta farklı avantajlar sunar.`,
    },
    {
      id: 'ch10-s2',
      title: 'Dalga Kılavuzları ve Modlar',
      narration: `Dalga kılavuzu, metal boru içinde dalganın yansıyarak ilerlediği dağıtılmış bir iletim hattıdır. Dikdörtgen kılavuzda en düşük mod olan TE on'un kesim frekansı ışık hızı bölü iki çarpı genişliktir. WR-90 kılavuzunun yirmi iki virgül seksen altı milimetrelik genişliği için kesim frekansı altı virgül elli altı gigahertzdir; tek modlu aralık on üç virgül bir gigahertze uzanır, önerilen bant sekiz virgül iki ile on iki virgül dört gigahertz arasıdır. Kesim frekansının üzerinde kılavuz dalga boyu, serbest uzay dalga boyu bölü karekök bir eksi kesim bölü frekans karesidir. Örneğin on gigahertzde otuz milimetrelik dalga boyu yaklaşık otuz dokuz virgül sekiz milimetreye uzar. Kılavuzlar yüksek güç ve düşük kayıp isteyen radar ve uydu sistemlerinde kullanılır.`,
    },
    {
      id: 'ch10-s3',
      title: 'Metamalzeme, DGS ve Yapısal Yüzeyler',
      narration: `Metamalzemeler, doğada bulunmayan elektromanyetik özellikleri yapay birim hücrelerle elde eden yapılardır. Veselago'nun bin dokuz yüz altmış sekizdeki öngörüsüne göre dielektrik sabiti ve manyetik geçirgenliği aynı anda negatif olan bir ortamda kırılma negatif olur ve faz hızı ters yöne bakar. Pendry'nin halka rezonatörleri ve ince tellerden oluşan yapılar bu fikri mikrodalgada deneysel olarak gösterdi. Günümüzde metamalzemeler; fazlı yüzeyler, yeniden yapılandırılabilir akıllı yüzeyler, elektromanyetik bant aralığı yapıları ve anten miniaturizasyonunda kullanılıyor. Ancak dar bant genişliği, kayıplar, üretim toleransları ve maliyet hâlâ önemli kısıtlar. Yapısal yüzeyler, özellikle altı gigahertz ve üzeri bantlarda baz istasyonu kapsamasını iyileştirmek için aktif olarak araştırılıyor.`,
    },
    {
      id: 'ch10-s4',
      title: 'Milimetre Dalga, Terahertz ve Fotonik',
      narration: `Otuz gigahertz ile üç yüz gigahertz arasındaki milimetre dalgalar, on kat daha küçük antenler ve çok geniş bant genişliği vaat eder. Yüz gigahertz ile on terahertz arasındaki bölge ise terahertz boşluğu olarak bilinir; klasik elektronik bu frekanslarda güç üretmekte, optik yöntemler ise verimli tespitte zorlanır. Yüksek frekansın bedeli yol kaybıdır: yüz kırk gigahertzde bir kilometrelik serbest uzay kaybı yüz otuz beş virgül dört desibeldir. Atmosferde yüz kırk ve iki yüz yirmi gigahertz civarında göreli geçirgen pencereler bulunur. Fotonik destekli terahertz kaynaklar, UTC fotodiyotlar ve yonga üstü antenler bu boşluğu doldurmaya çalışıyor. Terahertz; yüksek çözünürlüklü görüntüleme, madde analizi, algılama-iletişim birleşimi ve altıncı nesil araştırmalarında öne çıkıyor.`,
    },
  ],
  quiz: [
    {
      q: 'Genişliği 22,86 mm olan WR-90 dikdörtgen dalga kılavuzunda TE10 modunun kesim frekansı yaklaşık nedir?',
      options: ['3,28 GHz', '6,56 GHz', '13,1 GHz', '22,9 GHz'],
      answer: 1,
      explain: 'TE10 için fc = c/(2a) = 3×10⁸ / (2 × 0,02286) ≈ 6,56 GHz. Tek modlu bant fc ile 2·fc (13,1 GHz) arasındadır; WR-90 için önerilen çalışma bandı 8,2–12,4 GHz’dir.',
    },
    {
      q: 'Mikroşerit hatta tabaka kalınlığı sabitken iletken şerit genişliği artırılırsa karakteristik empedans nasıl değişir?',
      options: ['Artar', 'Azalır', 'Değişmez', 'Önce artar, sonra sabit kalır'],
      answer: 1,
      explain: 'Şerit genişledikçe birim uzunluk başına kapasite artar; kayıpsız yaklaşımda Z0 ≈ √(L/C) olduğundan karakteristik empedans düşer. Bu yüzden 50 Ω’luk hat, 75 Ω’luk hatta göre daha geniştir.',
    },
  ],
};
