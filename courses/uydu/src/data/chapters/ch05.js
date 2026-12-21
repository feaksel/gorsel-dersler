export default {
  id: 5,
  number: '05',
  label: 'LİNK BÜTÇESİ',
  title: 'Uydu Haberleşmesi ve Link Bütçesi',
  subtitle: 'Mikrovat mertebesindeki bir sinyal milyonlarca kat kayba rağmen duyulur; çünkü her desibel hesaplanır.',
  accent: '#6c8cff',
  accent2: '#5ad7e8',
  lab: 'linkbudget',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Link Bütçesi: Güç Nereye Gidiyor?',
      narration: `Uydu haberleşmesi bir güç muhasebesidir. Verici uydu, gücünü bir antenle tek bir yöne yükseltir; buna etkin izotropik yayılan güç, yani EIRP denir. Sinyal uzayda ilerlerken serbest uzay yol kaybıyla zayıflar; bu kayıp frekansın karesi ve mesafenin karesiyle artar. Yer istasyonunda sinyal, kazançlı bir çanak antenle toplanır ve alıcı sistemin gürültüsüyle karşılaştırılır; bu oran G bölü T, yani anten kazancının sistem gürültü sıcaklığına oranıdır. Taşıyıcı-gürültü yoğunluğu C bölü N sıfır, EIRP eksi yol kaybı artı G bölü T artı 228 virgül 6 desibel ile hesaplanır. Bu tek satır, tüm link bütçesinin omurgasıdır. Her aşamada kayıpları ve kazançları aynı birimde toplamak, tasarımın en sağlam alışkanlığıdır.`,
    },
    {
      id: 'ch05-s2',
      title: 'Parabol Anten: Kazanç, EIRP ve G/T',
      narration: `Parabol anten, gelen düzlem dalgayı odaktaki besleme noktasında toplar; verici olarak da odaktaki beslemeyi paralel bir demete dönüştürür. Kazancı, çanak çapının dalga boyuna oranıyla büyür: G yaklaşık verim çarpı pi çarpı D bölü lambda’nın karesidir. Örneğin 12 gigahertzte 2,4 metre çapında bir çanak, yüzde 65 verimle yaklaşık kırk sekiz desibel kazanç verir; hüzme genişliği ise yaklaşık bir derecenin altındadır. EIRP, verici gücü artı anten kazancı eksi besleme kaybıdır. G bölü T ise alıcı çanak kazancının sistem gürültü sıcaklığına bölümüdür. Büyük çanak hem daha çok kazanç hem daha dar hüzme demektir. Aynı çanak daha yüksek frekansta çalıştığında dalga boyu küçüldüğü için kazancı ve hüzme keskinliği belirgin biçimde artar.`,
    },
    {
      id: 'ch05-s3',
      title: 'Serbest Uzay Kaybı ve Gürültü Tabanı',
      narration: `Serbest uzay yol kaybı kulağa enerji kaybı gibi gelse de aslında ışımanın küresel yayılmasından doğan geometrik bir seyrelmedir. Güç, uzaklığın karesiyle ters orantılı olarak dört pi r karelik küre yüzeyine yayılır; dalga boyu küçüldükçe aynı kazanç için daha büyük elektriksel açıklık gerekir. Formül pratikte 92 virgül 45 artı 20 log d kilometre artı 20 log f gigahertz olarak yazılır. Alıcı tarafında ise her direnç termal gürültü üretir: N sıfır eşittir k çarpı T, burada k Boltzmann sabitidir ve 290 kelvinde eksi 174 desibel milivat bölü hertz’e karşılık gelir. Yol kaybı ile gürültü tabanı arasındaki fark, sinyalin duyulabilirliğini belirler. Bu yüzden alıcı kazancı ile gürültü sıcaklığı hep birlikte düşünülür.`,
    },
    {
      id: 'ch05-s4',
      title: 'Yağmur, Bulut ve Atmosfer',
      narration: `On gigahertz üzerindeki frekanslarda atmosferin en büyük düşmanı sudur. Yağmur damlaları, dalga boyuna yaklaşan boyutlarıyla sinyali hem soğurur hem saçar; özgül zayıflama, yağış şiddetinin üssüyle artar: gama eşittir k çarpı R üssü alfa. 12 gigahertzte şiddetli bir yağış metrede birkaç desibel kayba yol açabilirken, 20 gigahertzte bu değer kat kat büyür. Sinyalin atmosferde kat ettiği yol elevasyon açısı düştükçe uzar; bu yüzden yer istasyonları yüksek elevasyon açılarını tercih eder. Link tasarımında yağmur marjı, yılın belirli bir yüzdesinde bağlantının kesilmemesi için ayrılan ek desibeldir. Düşük frekanslı yedek kanallar veya adaptif kodlama bu marjı yönetir. Yağışın yanında bulut, sis ve su buharı da özellikle yüksek frekanslarda ek zayıflama yaratır.`,
    },
    {
      id: 'ch05-s5',
      title: 'LEO mu GEO mu? Gecikme ve Kapsama',
      narration: `Haberleşme uyduları çoğunlukla iki uçta toplanır. Jeostasyoner bir uydu 35.786 kilometre uzaktadır; Dünya’dan bakınca sabit durur, üç uydu neredeyse kutuplar hariç tüm yerküreyi kapsar, ancak sinyalin gidiş-dönüşü en az iki yüz otuz dokuz milisaniye sürer. Alçak yörüngeli bir uydu ise 550 kilometrede, gecikmeyi birkaç milisaniyeye indirir ve daha güçlü sinyal görür; fakat dakikalar içinde geçip gider, bu yüzden dünya çapında yüzlerce uydudan oluşan bir takımyıldız ve yer istasyonları arasında hızlı geçiş gerekir. Günümüzde fibere rakip olan alçak yörünge takımyıldızları bu ödünleşimi hız ve kapsama lehine çevirmiştir. Orta yörüngedeki GPS uyduları ise gecikme ile kapsama arasında bir denge kurar; 20.200 kilometreden gelen sinyal yaklaşık yetmiş milisaniyede ulaşır.`,
    },
  ],
  quiz: [
    {
      q: 'Bir uydu linkinde taşıyıcı-gürültü yoğunluğu C/N₀ için doğru ifade hangisidir? (EIRP dBW, FSPL dB, G/T dB/K)',
      options: [
        'C/N₀ = EIRP + FSPL + G/T + 228,6',
        'C/N₀ = EIRP − FSPL + G/T + 228,6',
        'C/N₀ = EIRP − FSPL − G/T − 228,6',
        'C/N₀ = P_t + G_t − G_r + FSPL',
      ],
      answer: 1,
      explain: 'C/N₀ = P_rx − N₀ = (EIRP − FSPL + G_r) − (10log k + 10log T) = EIRP − FSPL + (G_r − 10log T) − 10log k = EIRP − FSPL + G/T + 228,6. Burada −10log₁₀(k) = +228,6 dBW/K/Hz’dir.',
    },
    {
      q: 'Yağış şiddeti arttıkça uydunun bağlantıyı korumak için adaptif kodlama kullanmasının temel mantığı nedir?',
      options: [
        'Yağmurda taşıyıcı frekansını otomatik olarak artırır.',
        'Yağmur zayıflaması arttığında daha dayanıklı (düşük verimli) bir modülasyon-kod kademesine geçerek gereken C/N eşiğini düşürür; hava düzelince daha yüksek kademeye çıkar.',
        'Yağmurda uydu gücünü sürekli iki katına çıkarır.',
        'Alıcı antenin çapını fiziksel olarak büyütür.',
      ],
      answer: 1,
      explain: 'Yağmur, C/N₀ değerini düşürür. ACM, C/N₀ ölçümüne göre MODCOD kademesini düşürerek bağlantının kesilmesini önler; sonuçta kullanıcı kesinti yerine düşük veri hızı yaşar. Yağmur geçince yüksek kademe geri döner.',
    },
  ],
};
