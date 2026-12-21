export default {
  id: 8,
  number: '08',
  label: 'MOTOR SÜRÜCÜ',
  title: 'AC Motor Sürücüleri ve FOC',
  subtitle: 'Değişken hızdan vektör kontrolüne: manyetik alanı milisaniyeler içinde yönlendirmek.',
  accent: '#ff9f43',
  accent2: '#4ade80',
  lab: 'foc',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'DC Motordan AC Motora',
      narration: 'Klasik DC motoru sürmek kolaydır: hızı armatür gerilimiyle, torku armatür akımıyla ayarlarsınız; tork ile akı doğal olarak diktir. AC asenkron motorda ise manyetik alan, stator sargılarının üç fazlı akımlarıyla döner bir alan oluşturur. Senkron devir, frekans çarp yüz yirmi bölü kutup sayısıdır; rotor bu alanı bir kayma kadar geriden izler. Örneğin dört kutuplu bir motor 50 hertzde dakikada 1500 devirle döner; yükte hız biraz düşer. AC motoru değişken frekanslı bir inverterle sürmek hem hızı hem torku serbest bırakır; ama doğru tork için yalnızca frekansı değil, stator akımının yönünü de yönetmek gerekir. Senkron hız ve kayma hesabı, her motor sürücüsü tasarımının ilk adımıdır.',
    },
    {
      id: 'ch08-s2',
      title: 'V/f Kontrolü ve Alan Zayıflatma',
      narration: 'Skaler kontrol, yani volt bölü frekans sabit tutma yöntemi, asenkron motorun hava aralığı akısını sabit tutmanın en basit yoludur. Anma gerilimi ve anma frekansı oranı, örneğin 400 volt bölü 50 hertz eşittir 8 volt bölü hertz, referans alınır. Frekans düştükçe gerilim de orantılı düşürülür; böylece akı sabit kalır ve motor doymaz. Ancak düşük frekansta stator direnci üzerindeki gerilim düşümü oransal olarak büyür; tork azalır, bunun için düşük hızlarda gerilim telafisi eklenir. Anma frekansının üzerine çıkıldığında gerilim bara sınırına takılır ve akı zayıflar; buna alan zayıflatma denir. Sabit güç bölgesinde tork, hızla ters orantılı azalır. V/f kontrolü basit olmasına rağmen, yüksek performanslı uygulamalarda yetersiz kalır.',
    },
    {
      id: 'ch08-s3',
      title: 'Vektör Kontrol: Clarke ve Park',
      narration: 'Vektör kontrolün fikri şudur: üç fazlı stator akımını rotorun manyetik akısına hizalı iki eksene ayırabilirsek, asenkron motor bir DC motor kadar kolay yönetilir. Önce Clarke dönüşümü üç faz akımını iki dik eksene indirger; ardından Park dönüşümü bu eksenleri rotor akısıyla birlikte dönen bir çerçeveye taşır. D ekseni akıyı, Q ekseni torku temsil eder. Akı sabit tutulurken Q ekseni akımı artırılırsa tork doğrudan ve hızlıca yükselir. Doğru açıyı bulmak için rotor konumu kodlayıcıdan okunur ya da gerilim modeli ve gözlemciyle kestirilir. Dönüşümlerin hızı ve akım halkasının bant genişliği tork yanıtını belirler. D ve Q eksenlerinin ayrılması, tork ve akı denetimini birbirinden bağımsız hale getirir.',
    },
    {
      id: 'ch08-s4',
      title: 'FOC Döngüsü ve Sensörsüz Kontrol',
      narration: 'Alan yönlendirmeli kontrol, akım halkasını en içte tutar: rotor akı açısıyla dönen çerçevede D ve Q akımları ölçülür, PI denetleyicileri bunları referanslarla karşılaştırır ve bulunan gerilim vektörü ters Park dönüşümüyle üç faza dağıtılır. Yüzey mıknatıslı motorlarda D akımı sıfır tutulur; iç mıknatıslı motorlarda ise negatif D akımıyla relüktans torku kullanılır. Hız veya tork dış döngüsü, Q akım referansını üretir; alan zayıflatma bölgesinde negatif D akımı akıyı düşürür. Sensörsüz uygulamalarda gözlemci, motorun gerilim ve akımından rotor konumunu kestirir; sıfır hızda bu zorlaşır. FOC; elektrikli araçlarda, robot kollarda, dronlarda ve yüksek verimli pompa ve kompresörlerde standarttır. Sensörsüz kestirim, maliyet ve güvenilirlik avantajı sağlarken düşük hızda zorlaşır.',
    },
  ],
  quiz: [
    {
      q: '4 kutuplu bir asenkron motor 50 Hz şebekeden beslendiğinde senkron devri 1500 d/d’dır. Kayma %2 ise rotor devri yaklaşık kaç d/d olur?',
      options: [
        '1440 d/d',
        '1470 d/d',
        '1500 d/d',
        '1530 d/d',
      ],
      answer: 1,
      explain: 'Rotor devri n_r = n_s · (1 − s) = 1500 × (1 − 0,02) = 1470 d/d olur. Kayma, rotorun döner alandan geri kalma oranıdır; yük arttıkça kayma artar ve rotor devri düşer.',
    },
    {
      q: 'FOC’ta rotor akısına hizalı d−q çerçevesinde D ve Q ekseni akımları neyi temsil eder?',
      options: [
        'D akımı torku, Q akımı akıyı temsil eder; ikisi de zıt yönlüdür.',
        'D akımı akıyı (mıknatıslanma), Q akımı ise torku temsil eder.',
        'Her ikisi de yalnızca anahtarlama kaybını belirler.',
        'D akımı şebeke frekansını, Q akımı ise gerilim genliğini belirler.',
      ],
      answer: 1,
      explain: 'Park dönüşümüyle rotor akısı D eksenine hizalandığında akı bileşeni D akımıyla, tork ise Q akımıyla denetlenir. Yüzey mıknatıslı motorlarda i_d = 0 tutulur ve tork yaklaşık i_q ile doğru orantılıdır; böylece motor DC motor gibi kontrol edilir.',
    },
  ],
};
