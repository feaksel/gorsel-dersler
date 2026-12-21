export default {
  id: 1,
  number: '01',
  label: 'İLETİM HATLARI',
  title: 'İletim Hatları',
  subtitle: 'Dalga boyuyla yarışan tellerde gerilim ve akım artık konumun fonksiyonudur.',
  accent: '#38bdf8',
  accent2: '#818cf8',
  lab: 'line',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Dağılmış Parametreler ve Telegrafçı Denklemleri',
      narration: `Alçak frekansta bir telin direncini ve endüktansını tek bir toplu eleman gibi düşünebiliriz. Fakat hat uzunluğu dalga boyunun onda birini aştığında bu yaklaşım çöker. Artık her metre, kendi seri direnci er, seri endüktansı el, paralel iletkenliği ge ve paralel kapasitesi ce ile dağılmış bir devredir. Bu dört büyüklükten karakteristik empedans, ze sıfır eşittir karekök er artı j omega el bölü ge artı j omega ce olur; kayıpsız durumda yalnızca karekök el bölü ce kalır. Faz hızı da bir bölü karekök el ce'dir. Tipik koaksiyelin metre başına iki yüz elli nanohenri ve yüz pikofaradı, elli ohm ve ışık hızının üçte ikisi demektir.`,
    },
    {
      id: 'ch01-s2',
      title: 'Yansıma Katsayısı ve Empedans',
      narration: `Dalga hatta ilerlerken yükün empedansı karakteristik empedansla uyuşmazsa enerjinin bir kısmı geri yansır. Yansıma katsayısı gama, yük empedansı eksi Z sıfır bölü yük empedansı artı Z sıfır şeklinde tanımlanır. Elli ohm hat üzerinde yüz ohm'luk bir yük için gama artı üçte birdir; yirmi beş ohm için eksi üçte bir, kısa devre için eksi bir, açık devre için artı bir olur. Uyumlu yükte yansıma tamamen kaybolur. Hattın herhangi bir noktasındaki giriş empedansı, gamanın eksi iki j beta l ile döndürülmesiyle bulunur. Bu dönme, ilerleyen bölümlerde Smith chart üzerindeki hareketin de temelidir.`,
    },
    {
      id: 'ch01-s3',
      title: 'Duran Dalga ve VSWR',
      narration: `İleri giden ve yansıyan dalga, hat üzerinde üst üste binerek duran dalga deseni oluşturur. Gerilim zarfının en büyük ve en küçük değerleri arasındaki orana gerilim duran dalga oranı, kısaca VSWR denir ve bir artı gama mutlak değeri bölü bir eksi gama mutlak değerine eşittir. VSWR iki ise yansıma katsayısı üçte bir, yansıyan güç oranı yüzde on bir, dönüş kaybı dokuz buçuk desibel demektir. VSWR bir buçuk olduğunda yansıyan güç yüzde dörde, dönüş kaybı on dört desibele düşer. Bir VSWR ölçer aslında hattın iki noktası arasındaki gerilim oranını ölçer; bu yüzden kalibrasyonlu yönlü kuplör isabetli okuma için şarttır.`,
    },
    {
      id: 'ch01-s4',
      title: 'Kayıplı Hatlar, Deri Etkisi ve Dispersiyon',
      narration: `Gerçek hatlarda iletken ve dielektrik kayıpları nedeniyle dalga zayıflar. Yüksek frekansta akım iletkenin yüzeyine doğru sıkışır; buna deri etkisi denir. Bakırda deri derinliği yüz megahertzde yaklaşık altı buçuk mikrometre, bir gigahertzde ise iki mikrometredir. Bu yüzden iç iletkeni kalınlaştırmak yerine yüzeyi gümüş kaplamak daha etkilidir. Tipik bir RG-58 sınıfı koaksiyel yüz megahertzde metre başına yaklaşık sıfır iki, bir gigahertzde sıfır altı desibel kaybeder; otuz metrelik bir hatta bu on sekiz desibele, yani gücün altmış üç kat azalmasına yol açar. Dielektrikte faz hızı ışıktan yavaştır; hız faktörü genelde sıfır altmış altıdır. Dispersiyon ise farklı frekansların farklı hızlarla ilerlemesidir.`,
    },
    {
      id: 'ch01-s5',
      title: 'Empedans Dönüşümü ve Çeyrek Dalga Hattı',
      narration: `Bir iletim hattının giriş empedansı, yükün empedansına ve hattın elektriksel uzunluğuna bağlıdır. Çeyrek dalga boyunda hat empedansı ters çevirir: giriş empedansı Z sıfır kare bölü yük empedansı olur. Yüz ohm yükü elli ohm hatta bağlarsak girişte yirmi beş ohm görürüz; çeyrek dalga açık bir stub ise girişte kısa devre gibi davranır. Bu özellik empedans trafosu, bias tee ve balun yapımında kullanılır. Yüz ohm yükü elli ohm'a uyumlamak için gereken çeyrek dalga hattın karakteristik empedansı, elli çarpı yüzün karekökü, yani yetmiş virgül yedi ohm'dur. Bir gigahertzde hız faktörü sıfır altmış altı olan koaksiyelde çeyrek dalga yalnızca dört virgül dokuz beş santimetredir. Yarım dalga hat ise empedansı olduğu gibi tekrarlar.`,
    },
  ],
  quiz: [
    {
      q: '50 Ω karakteristik empedanslı bir hatta 100 Ω yük bağlandığında |Γ| ve VSWR nedir?',
      options: ['|Γ| = 1/3 ve VSWR = 2', '|Γ| = 1/2 ve VSWR = 3', '|Γ| = 1/3 ve VSWR = 1,5', '|Γ| = 2 ve VSWR = 3'],
      answer: 0,
      explain: 'Γ = (ZL − Z0)/(ZL + Z0) = (100 − 50)/(100 + 50) = 1/3. VSWR = (1 + |Γ|)/(1 − |Γ|) = (1 + 1/3)/(1 − 1/3) = 2. Yansıyan güç oranı |Γ|² = 1/9 ≈ %11,1 olur.',
    },
    {
      q: 'VSWR = 1,5 olan bir hatta yansıyan güç, ileri giden gücün yaklaşık yüzde kaçıdır?',
      options: ['%1', '%4', '%11', '%25'],
      answer: 1,
      explain: '|Γ| = (VSWR − 1)/(VSWR + 1) = 0,5/2,5 = 0,2. Yansıyan güç oranı |Γ|² = 0,04, yani %4’tür. Dönüş kaybı −20 log₁₀(0,2) ≈ 14 dB’dir.',
    },
  ],
};
