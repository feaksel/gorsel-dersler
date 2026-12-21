export default {
  id: 12,
  number: '12',
  label: 'MODERN RF',
  title: 'Modern RF: 5G, AESA, Uydu',
  subtitle: "Dijital ışınlama, aktif diziler ve uzay bağlantıları: RF'in bugünü ve yarını.",
  accent: '#c084fc',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Hüzme Şekillendirme ve Massive MIMO',
      narration: `Hüzme şekillendirme, anten dizisindeki her elemanın genlik ve fazını ayarlayarak ışıma desenini istenen kullanıcılara yöneltmektir. Analog hüzme şekillendirme tek bir RF zinciriyle faz kaydırıcılar kullanır; dijital hüzme şekillendirme her elemana kendi verici-alıcı zincirini verir ve çok daha esnek çok kullanıcılı MIMO sağlar. Hibrit mimari, maliyet ve karmaşıklığı dengelemek için alt diziler oluşturur. Massive MIMO adı verilen sistemlerde baz istasyonunda altmış dört verici-alıcı kanalı ve yüzlerce anten elemanı bulunur. Yarım dalga aralıklı iki yüz elli altı elemanlı ideal bir dizi, tek elemana göre yirmi dört desibel dizi kazancı ekler; tipik bir yama elemanıyla toplam kazanç otuz dBi civarına çıkar. Bu kazanç, milimetre dalganın yüksek yol kaybını dengelemek için hayati önemdedir.`,
    },
    {
      id: 'ch12-s2',
      title: 'AESA ve Elektronik Tarama',
      narration: `Aktif elektronik taramalı dizi, kısaca AESA, her anten elemanının arkasına yerleştirilmiş küçük bir verici-alıcı modülü kullanır. Her modül kendi faz kaydırıcısı, zayıflatıcısı, güç yükselteci, düşük gürültülü yükselteci ve koruma devresine sahiptir. Böylece hüzme mekanik kısım olmadan, mikrosaniyeler içinde istenen yöne döndürülür; hatta birden fazla hüzme eşzamanlı oluşturulabilir. Galyum nitrür transistörler yüksek güç yoğunluğu ve düşük gürültü sağlayarak modül sayısını artırır. Dizi ayrıca girişim yönlerine adaptif sıfırlar koyabilir ve düşük olasılıklı kesişme sağlayan dalga biçimleri üretebilir. Bunun bedeli yüksek maliyet, karmaşık güç dağıtımı ve ciddi ısı yönetimidir. AESA; uçak radarlarından deniz platformlarına, hava savunmadan uydu terminallerine kadar geniş bir alanda oyun değiştirici olmuştur.`,
    },
    {
      id: 'ch12-s3',
      title: 'Uydu Haberleşmesi',
      narration: `Uydu yer istasyonları yer ile uzay arasındaki bağlantıyı anten, yükselteç, çevirici ve modem zinciriyle kurar. Yörünge seçimi bütçeyi doğrudan etkiler: yer sabit yörüngede uydu otuz beş bin yedi yüz seksen altı kilometre uzaktadır; gidiş-dönüş gecikmesi yalnızca yayılma için iki yüz otuz dokuz milisaniyeyi bulur. Alçak yörünge uyduları beş yüz elli kilometrede gecikmeyi birkaç milisaniyeye indirir ama çok sayıda uydu ve hızlı el değiştirme gerektirir. On iki gigahertzde serbest uzay kaybı yer sabit yörüngede iki yüz beş, alçak yörüngede yüz altmış dokuz desibeldir. Örneğin elli beş dBW EIRP'li uydu ve kırk bir dBi kazançlı çanakla alınan güç eksi yetmiş sekiz dBm olur; yirmi yedi megahertz bantta yirmi desibel SNR elde edilir.`,
    },
    {
      id: 'ch12-s4',
      title: "RF'in Geleceği: 6G, RIS ve Sentez",
      narration: `RF mühendisliğinin geleceği daha yüksek frekanslar, daha akıllı yüzeyler ve yazılımla tanımlanmış radyolardan geçiyor. Altıncı nesil araştırmaları yüz gigahertz üzeri, fotonik destekli vericiler, yeniden yapılandırılabilir akıllı yüzeyler ve yapay zekâ destekli hava arayüzleri; aynı zamanda algılama ve iletişimin birleşimini hedefliyor. Ancak hangi frekans veya algoritma olursa olsun temel sorular değişmiyor: yansıma katsayısı nedir, hat uyumlu mu, S parametreleri ne diyor, anten deseni nereye bakıyor, link bütçesi yeterli mi, gürültü tabanı nerede ve ölçümümüz güvenilir mi? Bu derste başladığımız yolculuk iletim hattındaki yansımadan Smith chart'taki noktaya, oradan dizi faktörüne ve link bütçesine uzanıyordu. Şimdi laboratuvarlarla sezginizi pekiştirme vakti: iyi bir RF mühendisi önce ölçer, sonra hesaplar ve her zaman marj bırakır.`,
    },
  ],
  quiz: [
    {
      q: 'Yarım dalga aralıklı 256 elemanlı ideal bir doğrusal dizide dizi faktörü kazancı tek elemana göre yaklaşık kaç dB’dir?',
      options: ['6 dB', '12 dB', '24 dB', '48 dB'],
      answer: 2,
      explain: 'Düzgün uyarımlı N elemanlı dizide dizi faktörü kazancı 10 log₁₀(N) dB’dir: 10 log₁₀(256) = 24,08 dB. Buna tek elemanın kendi kazancı (örneğin yama için ~5–7 dBi) eklenir.',
    },
    {
      q: 'Yer sabit yörüngedeki (35.786 km) bir uydunun yalnızca yayılma gecikmesiyle oluşan gidiş-dönüş süresi yaklaşık nedir?',
      options: ['12 ms', '47 ms', '239 ms', '1,2 s'],
      answer: 2,
      explain: 'RTT = 2d/c = 2 × 35 786 000 / 299 792 458 ≈ 0,2387 s ≈ 239 ms. Alçak yörüngede 550 km için bu süre yaklaşık 3,7 ms’dir; gerçek uçtan uca gecikmeye işleme ve kuyruk süreleri de eklenir.',
    },
  ],
};
