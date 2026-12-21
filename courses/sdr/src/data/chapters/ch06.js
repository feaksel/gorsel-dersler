export default {
  id: 6,
  number: '06',
  label: 'DİJİTAL MODÜLASYON',
  title: 'Dijital Modülasyon',
  subtitle: 'Bitleri karma düzlemde noktalara, çemberlere ve alt taşıyıcılara yerleştirmek.',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  lab: 'constellation',
  labLabel: 'Takımyıldız & Sembol Senkronu',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Semboller, Bitler ve Takımyıldız',
      narration: `Sayısal modülasyonda bitler tek tek kabloya binmez; belirli sayıda bit bir sembolde toplanır. M noktalı bir takımyıldızda her sembol logaritma iki tabanında M bit taşır. Dört noktalı QPSK'da her sembol iki bit, on altı noktalı QAM'da dört bit, iki yüz elli altı noktalı QAM'da sekiz bit bulunur. Sembol hızı saniyede kaç sembol gönderildiğini, bit hızı ise bunun bit sayısıyla çarpımını verir. Her sembol karma düzlemde bir noktadır; I ve Q bileşenleri iki ayrı genlik değişkeni gibi davranır. Gray kodlamasıyla komşu noktalara tek bit farkı yerleştirilir; böylece gürültü bir sembolü komşusuna kaydırdığında yalnızca bir bit hata yapar. Takımyıldızın ne kadar sıkışık olduğu, gürültüye ne kadar dayanıklı olacağını belirler.`,
    },
    {
      id: 'ch06-s2',
      title: 'ASK, FSK ve GFSK',
      narration: `En basit sayısal modülasyonlar bilgiyi tek bir fiziksel nicelikte taşır. Genlik kaydırmalı anahtarlamada taşıyıcı ya vardır ya yoktur; alıcı bir zarf dedektörüyle bunu ayırt edebilir, ancak zayıf sinyallerde gürültü genlikle karışır. Frekans kaydırmalı anahtarlamada bitlere göre iki ayrı ton gönderilir. Tonlar arasındaki fark sembol süresinin tersinden yeterince büyükse iki ton dik kalır ve alıcı hangi tonda enerji olduğuna bakar. Bluetooth gibi sistemlerde Gauss şekillendirmeli FSK kullanılır: veri darbeleri yumuşatılarak yan bantlar bastırılır ve komşu kanallara taşma azaltılır. Bu yüzden GFSK, basitliği ve dar spektrumuyla kısa mesafe kablosuzların favorisidir. FSK'da genlik sabit kaldığı için güç yükselteçleri de verimli çalışır.`,
    },
    {
      id: 'ch06-s3',
      title: 'BPSK ve QPSK',
      narration: `Faz kaydırmalı anahtarlamada bilgi taşıyıcının fazına yazılır. BPSK'da iki nokta vardır: sıfır ve yüz seksen derece. Yani sembol artı bir ya da eksi birdir; bu iki nokta arasındaki uzaklık en büyük olduğu için BPSK gürültüye karşı en dayanıklı ikili modülasyondur. QPSK'da I ve Q eksenlerine ikişer nokta yerleştirilir; sembol başına iki bit taşınır ve aynı bant genişliğinde hız iki katına çıkar, karşılığında noktalar biraz yaklaşır. QPSK'da doksan derecelik belirsizlik vardır: alıcı takımyıldızı döndürmüş olabilir, bunu çerçeve başlığındaki bilinen semboller çözer. Bu modülasyonlar uydu bağlantılarında, GPS'te ve kablosuz ağlarda yaygın olarak kullanılır. Semboller arası geçişte faz sıçraması yaratmamak için darbe şekillendirme filtreleri kullanılır.`,
    },
    {
      id: 'ch06-s4',
      title: 'QAM: Daha Çok Nokta, Daha Az Mesafe',
      narration: `QAM, genlik ve fazı birlikte kullanarak aynı bantta daha çok bit taşır. Kare bir takımyıldızda noktalar bir ızgaraya dizilir; on altı, altmış dört ve iki yüz elli altı nokta sırasıyla dört, altı ve sekiz bitlik semboller üretir. Ama her ek bit noktaları birbirine yaklaştırır. Ortalama sembol enerjisi sabit tutulduğunda en yakın iki nokta arasındaki uzaklık M arttıkça küçülür; aynı gürültü seviyesinde karar sınırları daha kolay aşılır. Bu yüzden yüksek kademeli QAM yalnızca yüksek sinyal gürültü oranı olan kanallarda kullanılır. Kablosuz sistemler kanal iyiyken kademeyi yükseltir, kötüleşince düşürür. Buna uyarlamalı modülasyon ve kodlama denir; hız değil, önce bağlantının korunması esastır.`,
    },
    {
      id: 'ch06-s5',
      title: 'OFDM: Çok Taşıyıcıyla Geniş Bant',
      narration: `Geniş bantlı bir kanalda tek bir taşıyıcıyla çok yüksek hızda sembol göndermek, çok kısa sembol süreleri ve dolayısıyla çok pahalı bir ekolayzır demektir. OFDM bunun yerine bandı yüzlerce hatta binlerce dar alt taşıyıcıya böler. Her alt taşıyıcı yavaş semboller taşır ve alt taşıyıcıların aralığı sembol süresinin tersi seçildiğinde birbirine dik kalır; yani yan lobları diğer taşıyıcıların tam sıfır noktalarına düşer. Verici bu alt taşıyıcıları bir ters FFT ile tek seferde üretir, alıcı ise FFT ile ayırır. Kanalın gecikmeli kopyalarının semboller arasını karıştırmaması için her sembolün başına döngüsel önek eklenir. Wi-Fi, LTE, beşinci nesil ve sayısal yayıncılık bu fikrin üzerine kuruludur; bedeli ise yüksek tepe ortalama güç oranıdır.`,
    },
  ],
  quiz: [
    {
      q: '64-QAM’da sembol hızı 1 MBaud ise ham bit hızı kaç Mbit/s’dir?',
      options: ['4 Mbit/s', '6 Mbit/s', '8 Mbit/s', '64 Mbit/s'],
      answer: 1,
      explain: '64-QAM’da her sembol log₂64 = 6 bit taşır. 1 MBaud × 6 bit/sembol = 6 Mbit/s.',
    },
    {
      q: 'OFDM’de döngüsel önek (cyclic prefix) ne işe yarar?',
      options: [
        'Sinyalin tepe gücünü düşürür',
        'Çok yollu gecikmeli kopyaların sembol sonuna taşmasını sembol başına zarar vermeden soğurur, semboller arası girişimi azaltır',
        'Alt taşıyıcıları birbirine dik hale getirir',
        'FFT boyutunu yarıya indirir',
      ],
      answer: 1,
      explain: 'Döngüsel önek, sembolün sonundan bir parçanın başa kopyalanmasıdır. Kanalın gecikme yayılımı önek süresinden kısaysa semboller arası girişim (ISI) önek içinde kalır ve FFT penceresi temiz bir dairesel evrişim görür. Tepe gücünü ise artırır.',
    },
  ],
};
