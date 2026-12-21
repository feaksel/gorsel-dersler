export default {
  id: 1,
  number: '01',
  label: 'ESM & ELINT',
  title: 'Spektrum ve Sinyal İstihbaratı',
  subtitle: 'Pasif dinlemenin grameri: bantlar, ESM/ELINT ayrımı, radar ikaz alıcısı ve darbe tanımlayıcı kelime.',
  accent: '#ff7a59',
  accent2: '#ffd166',
  lab: null,
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Elektromanyetik Spektrum Haritası',
      narration: `Elektromanyetik spektrum, frekansı kilohertz'den yüzlerce gigahertze uzanan dev bir kaynaktır. Alçak frekanslı HF dalgaları iyonosferden yansıyarak kıtaları aşar; VHF ve UHF bandındaki yayınlar ufuk çizgisine yakın kalır. Radar ve elektronik harp çoğunlukla L, S, C, X bandı, Ku ve Ka gibi mikrodalga bantlarında yoğunlaşır, çünkü buralarda dar hüzme ve yüksek çözünürlük elde edilir. Ama frekans yükseldikçe yağmur, yaprak ve atmosfer soğurması artar; aynı zamanda daha geniş bantlar ve daha küçük antenler mümkün olur. Her bandın kendine özgü bir takas dengesi vardır. Bir sinyal istihbaratçısı için ilk adım, hangi bantta ne tür bir yayın olduğunu ve bu yayının yayılma koşullarını okumaktır. Şimdi spektrumu birlikte tarayalım.`,
    },
    {
      id: 'ch01-s2',
      title: 'ELINT, ESM, COMINT ve SIGINT',
      narration: `Sinyal istihbaratı, yayılan her türlü enerjiden bilgi çıkarma işidir. Radyo ve iletişim yayınlarını dinleyen dala COMINT, radar gibi elektronik yayıcıların teknik özelliklerini kaydeden dala ELINT denir. ESM ise taktik görevde elektronik destek sağlar: tehditleri sınıflandırır, yön verir ve karar vericinin önüne koyar. Pasif alıcının en büyük avantajı tek yönlü yoldur. Radar sinyali iki yönlü gidip geldiği için menzilin dördüncü kuvvetiyle zayıflar; ESM ise yalnızca bir yönlü kayıpla dinlediği için çok daha uzaktan duyabilir. Ama alıcının kendi gürültüsü, tarama kaybı ve anten kazancı bu avantajı sınırlar. Ayrıca pasif alıcı yayın yapmadığı için kendini ele vermez. Birazdan bu menzil avantajını bir örnekle hesaplayacağız.`,
    },
    {
      id: 'ch01-s3',
      title: 'RWR: Kokpitteki Kulak',
      narration: `Radar ikaz alıcısı, RWR, kokpitteki pasif kulaktır. Uçağın çevresine yerleştirilmiş birkaç küçük anten, gelen radar darbelerinin yönünü, frekansını, darbe genişliğini, tekrarlama aralığını ve genliğini dinler. Gösterge, tehdidin hangi yönden geldiğini bir halka üzerinde işaretler; arama, kilitlenme gibi modları ayırt etmeye çalışır ve bazen pilotu sesli uyarılarla bilgilendirir. RWR'nin yanıt süresi hayati önemdedir, çünkü darbe akışı saniyede binlerce satır olabilir. Ancak bu cihaz da bir sensördür: yanlış sınıflandırma, çok yollu yansıma veya gürültü mürettebatı yanıltabilir. Bu yüzden eğitimde gerçek kütüphaneler yerine açık, kurgusal tehdit imzaları kullanacağız. Anten yerleşimi de yön kestiriminin doğruluğunu ve kör noktaları belirler. Bu nedenle iyi bir RWR tasarımı anten düzeniyle başlar.`,
    },
    {
      id: 'ch01-s4',
      title: 'Darbe Tanımlayıcı Kelime (PDW) ve Kütüphane',
      narration: `Bir alıcı, her radar darbesini bir veri satırına yazar: darbe geliş zamanı, yönü, frekansı, darbe genişliği, genliği ve tekrarlama aralığı. Buna darbe tanımlayıcı kelime, yani PDW, denir. Saniyede binlerce darbe geldiğinde asıl zorluk bunları kaynağına göre ayırmaktır; buna deinterleaving denir. Alıcı, tekrarlama aralığı ve frekans tutarlılığına bakarak aynı radara ait darbeleri gruplar, sonra bu imzayı bir kütüphaneyle karşılaştırır. Örüntü tanıma, ölçüm toleransı ve tarama modu bu eşleştirmeyi güçlendirir veya zorlaştırır. Gerçek hava savunma kütüphaneleri sınıflandırılmıştır ve bu derste yer almaz. Biz kurgusal eğitim yayıcılarıyla PDW çıkarımını, gruplamayı ve önceliklendirmeyi açıkça göreceğiz. Kayıtlar daha sonra teknik istihbarat analizi için arşivlenir. Zaman damgası bu analizde kritik rol oynar.`,
    },
  ],
  quiz: [
    {
      q: 'Pasif bir ESM alıcısının, aynı verici gücüyle çalışan bir radara göre çok daha uzaktan sinyal algılayabilmesinin temel nedeni nedir?',
      options: [
        'ESM alıcısının her zaman daha büyük bir anten kazancına sahip olması',
        'Radar sinyalinin gidiş-dönüş (iki yönlü, R⁻⁴) zayıflamasına karşılık ESM yolunun tek yönlü (R⁻²) olması',
        'ESM alıcılarının yalnızca kısa menzilde çalışması',
        'Radar dalgalarının atmosferde hiç zayıflamaması',
      ],
      answer: 1,
      explain: 'Radar yankısı iki yönlü yayılır ve R⁴ ile zayıflar. ESM yalnızca yayılan sinyali tek yönlü dinler (R²); bu nedenle ideal koşullarda çok daha uzaktan algılayabilir. Alıcı hassasiyeti ve anten kazancı yine de bu avantajı sınırlar.',
    },
    {
      q: 'Bir radar darbesine ait darbe tanımlayıcı kelimede (PDW) aşağıdakilerden hangisi doğrudan yer almaz?',
      options: [
        'Geliş zamanı (TOA)',
        'Taşıyıcı frekansı ve darbe genişliği (PW)',
        'Geliş açısı (AOA) ve genlik',
        'Hedef uçağın radar kesit alanı (RCS)',
      ],
      answer: 3,
      explain: 'PDW, alıcıya ulaşan darbenin ölçülebilir özelliklerini içerir: zaman, yön, frekans, darbe genişliği, genlik, PRI/PRF. Hedefin RCS değeri yayıcıya değil yansıtıcı hedefe ait bir büyüklüktür.',
    },
  ],
};
