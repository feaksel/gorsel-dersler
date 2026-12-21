export default {
  id: 8,
  number: '08',
  label: 'YAYILIM & LİNK BÜTÇESİ',
  title: 'Yayılım ve Link Bütçesi',
  subtitle: 'Vericiden alıcıya gücün yol haritası: Friis, Fresnel, yağmur ve marj.',
  accent: '#34d399',
  accent2: '#7cc4ff',
  lab: 'friis',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Friis Denklemi ve Serbest Uzay Yol Kaybı',
      narration: `Friis denklemi, serbest uzayda iki anten arasındaki alınan gücü verir: alınan güç eşittir verici gücü çarpı iki anten kazancı çarpı lambda bölü dört pi d'nin karesi. Bu orandaki dört pi d bölü lambda karesi yol kaybıdır; desibel cinsinden otuz iki virgül kırk dört artı yirmi logaritma d kilometre artı yirmi logaritma f megahertz olarak yazılır. Örneğin iki virgül dört gigahertzde yüz metrede yol kaybı seksen desibeldir. Yirmi dBm verici gücü ve her biri iki dBi kazançlı antenlerle alınan güç eksi elli altı dBm'e düşer. Mesafe iki katına çıkınca kayıp altı desibel artar; frekans da iki katına çıkarsa yine altı desibel eklenir. Friis uzak alanda geçerlidir; gerçek ortamlarda ek kayıplar hesaba katılır.`,
    },
    {
      id: 'ch08-s2',
      title: 'Fresnel Bölgeleri ve Görüş Hattı',
      narration: `İki anten arasındaki görüş hattı boş olsa bile yeryüzeyi ve engeller dalgayı etkiler. Fresnel bölgeleri, bir noktadan diğerine giden dalganın etrafındaki elipsoidal hacimlerdir. İlk Fresnel yarıçapı, lambda çarpı d bir çarpı d iki bölü d bir artı d iki'nin kareköküne eşittir. Sağlıklı bağlantı için ilk bölgenin en az yüzde altmışı açık kalmalıdır. Örneğin beş kilometrelik bir hatta, orta noktada beş virgül sekiz gigahertzde ilk yarıçap sekiz metredir; yüzde altmışı dört virgül sekiz metredir. Dünyanın eğriliği de hesaba katılmalıdır: etkin yarıçap dört bölü üç alındığında orta noktadaki kabartı, kilometre cinsinden d bir çarpı d iki'nin yaklaşık sıfır virgül sıfır elli dokuz katıdır. Yetersiz açıklık kırınım kaybı yaratır; bu yüzden kuleler yükseltilir.`,
    },
    {
      id: 'ch08-s3',
      title: 'Atmosfer, Yağmur ve Çoklu Yol',
      narration: `Gerçek atmosfer, ideal serbest uzayın çok ötesinde kayıplar ekler. Su buharı yirmi iki gigahertz civarında, oksijen ise altmış gigahertz civarında güçlü soğurma çizgileri oluşturur; bu yüzden altmış gigahertz kısa menzilli yüksek hızlı bağlantılar için ilginçtir. Yağmur zayıflaması frekansla birlikte hızla artar; yirmi sekiz gigahertzde yirmi beş milimetre saatlik yağışta kilometre başına yaklaşık dört virgül altı desibel, yüz milimetre saatlik sağanakta on yedi virgül yedi desibel kayıp beklenir. Milimetre dalga bağlantıları bu yüzden kısa menzilli ve yüksek marjlı tasarlanır. Çoklu yol yansımaları ise sinyal genliğinde ve fazında hızlı dalgalanmalara, yani sönümlenmeye yol açar. Rayleigh ve Rician dağılımları bu sönümlenmeyi modeller; çeşitleme ve yönlü antenler etkiyi azaltır.`,
    },
    {
      id: 'ch08-s4',
      title: 'Link Bütçesi ve Polarizasyon',
      narration: `Link bütçesi, vericideki güçten alıcıdaki sinyal-gürültü oranına kadar bütün kazanç ve kayıpların tek bir tabloda toplanmasıdır. Verici gücüne anten kazancı eklenir, besleme ve filtre kayıpları çıkarılır; serbest uzay kaybı, atmosfer ve yağmur zayıflaması düşülür; alıcı anten kazancı ve kayıpları eklenir. Örneğin üç buçuk gigahertzde bir kilometre için yol kaybı yüz üç virgül üç desibeldir; otuz dBm verici, on iki dBi verici anteni, iki desibel kayıp ve sıfır dBi alıcı anteniyle alınan güç eksi altmış üç virgül üç dBm olur. Yüz megahertz bantta yedi desibel gürültü sayısıyla gürültü tabanı eksi seksen yedi dBm, SNR ise yirmi üç virgül yedi desibeldir. Polarizasyon uyumsuzluğu ek kayıp getirir; hedef marj genellikle on beş-yirmi desibeldir.`,
    },
  ],
  quiz: [
    {
      q: '2,4 GHz’de 100 m serbest uzay yol kaybı yaklaşık kaç dB’dir?',
      options: ['68 dB', '80 dB', '92 dB', '104 dB'],
      answer: 1,
      explain: 'FSPL = 32,44 + 20 log₁₀(0,1 km) + 20 log₁₀(2400 MHz) = 32,44 − 20 + 67,60 ≈ 80,04 dB. Aynı anten kazançlarıyla 20 dBm verici gücü −56,0 dBm alınan güce karşılık gelir.',
    },
    {
      q: 'Görüş hattı bağlantısında sağlıklı bir Fresnel açıklığı için ne önerilir?',
      options: [
        'İlk Fresnel bölgesinin en az %60’ı engelsiz kalmalıdır',
        'İlk Fresnel bölgesinin tamamı engellerle dolu olmalıdır',
        'Yalnızca görüş çizgisinin kendisi açık olması yeterlidir',
        'Üçüncü Fresnel bölgesinin %20’si açık olmalıdır',
      ],
      answer: 0,
      explain: 'Tipik kural, birinci Fresnel bölgesinin en az %60’ının (Fresnel yarıçapının %60’ı) engelsiz kalmasıdır. Bu açıklık sağlanmazsa kırınım kaybı hızla büyür; ayrıca dünyanın eğriliği ve bitki örtüsü için ek pay bırakılır.',
    },
  ],
};
