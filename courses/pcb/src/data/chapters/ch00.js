export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Kartın Anatomisi',
  subtitle: 'Her elektronik cihazın altında bakır, cam elyafı ve reçineden örülmüş sessiz bir şehir planı yatar.',
  accent: '#a3e635',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Katmanlı Bir Şehir Planı',
      narration: `Elinizdeki çıplak bir baskılı devre kartı, aslında üst üste yapıştırılmış katmanlı bir şehir planıdır. En altta mekanik omurgayı taşıyan cam elyafı ve epoksi reçineden oluşan yalıtkan substrat bulunur. Onun üzerine ince bakır folyo yapıştırılır; devre izleri ve pedler bu bakırdan oyulur. Bakırın üstü yeşil lehim maskesiyle kaplanır: yalnızca lehimlenecek pedler açıkta kalır, izler oksitlenmeye ve lehim köprülerine karşı korunur. En üstte ise beyaz silkscreen veya ipek baskı vardır; bileşen yerlerini, kutupları ve referansları insan gözüyle okunur kılar. Dört katman birlikte çalışır: substrat taşır, bakır iletir, maske korur, ipek anlatır. Katmanların sırası ve kalınlığı, kartın hem mekanik hem elektriksel karakterini belirler.`,
    },
    {
      id: 'ch00-s2',
      title: 'İz, Via ve Pad: Elektronun Yolu',
      narration: `Kartın üzerinde akan elektrik, üç temel yapı taşıyla yol alır. İz, bakır folyodan oyulmuş dar bir şerittir ve sinyali bir noktadan diğerine taşır; genişliği hem akımı hem karakteristik empedansı belirler. Pad, bileşenin ayağının veya lehim topunun oturduğu bakır adadır; yüzey montajda SMD ped, delikli bileşenlerde ise halka biçimindedir. Via ise katmanlar arasında açılan ve içi bakırla kaplanan küçük bir tüneldir. Sinyal üst katmandan iç katmana bu tünelle iner. Bir via'nın çevresindeki bakır halkaya yüzük, deliğe ise matkap çapı denir; ikisinin farkı annular ring, yani halka genişliği üretim güvenilirliğinin ilk şartıdır. Bu üç yapı taşını okumak, kart üzerindeki herhangi bir noktayı zihinde canlandırmayı mümkün kılar.`,
    },
    {
      id: 'ch00-s3',
      title: 'Milimetre, Mikron ve Mil',
      narration: `PCB tasarımı milimetreyle başlar ama mikron ve mil ile bitirilir. Standart bir kart kalınlığı bir virgül altı milimetredir; tipik bir FR-4 levha bu kalınlıkta üretilir. Bakır kalınlığı ounce cinsinden söylenir: bir ons bakır, bir fit kare alana yayıldığında yaklaşık otuz beş mikron kalınlık verir; iki ons ise yetmiş mikron eder. Bir mil, inçin binde biridir ve yirmi beş virgül dört mikrona eşittir. Tipik bir sinyal izi sıfır virgül iki milimetre, yani iki yüz mikron genişliğindedir. İnsan saçı yaklaşık yetmiş mikrondur; yani iziniz saç telinden üç kat kalındır. Bu ölçekleri kafanızda canlandırmak, üretim toleranslarını okumayı kolaylaştırır. Toleransları doğru okumak, tasarımın üretimde sürprizle karşılaşmasını önler.`,
    },
  ],
  quiz: [
    {
      q: 'Bir PCB katman yığınında silkscreen (ipek baskı) katmanının temel görevi nedir?',
      options: [
        'Bakır izleri kimyasal aşındırmaya karşı korumak',
        'Katmanlar arasındaki elektriksel bağlantıyı sağlamak',
        'Bileşen yerlerini, kutupları ve referansları insan gözüyle okunur biçimde göstermek',
        'Kartın mekanik sertliğini artırmak',
      ],
      answer: 2,
      explain: 'Silkscreen, lehim maskesinin üzerine basılan işaretleme katmanıdır; iz korumaz, iletmez ve mekanik dayanım sağlamaz. Bileşen konumu, polarite ve referans kodları gibi montaj bilgilerini taşır.',
    },
    {
      q: '1 oz bakır folyonun yaklaşık kalınlığı ve 1 milin karşılığı hangi seçenekte doğru verilmiştir?',
      options: [
        '1 oz ≈ 18 µm; 1 mil = 25,4 µm',
        '1 oz ≈ 35 µm; 1 mil = 25,4 µm',
        '1 oz ≈ 70 µm; 1 mil = 12,7 µm',
        '1 oz ≈ 35 µm; 1 mil = 254 µm',
      ],
      answer: 1,
      explain: '1 oz/ft² bakır yaklaşık 34,8 µm (≈35 µm), 2 oz ise ≈70 µm kalınlıktadır. 1 mil = 0,001 inç = 25,4 µm’dir.',
    },
  ],
};
