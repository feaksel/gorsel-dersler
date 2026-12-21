export default {
  id: 4,
  number: '04',
  label: 'KÖK YER EĞRİSİ',
  title: 'Kök Yer Eğrisi',
  subtitle: 'Kazanç arttıkça kapalı çevrim kutuplarının s-düzlemindeki dansı: dallar, asimptotlar ve sanal eksen geçişi.',
  accent: '#f472b6',
  accent2: '#b48cff',
  lab: 'rootlocus',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Kök Yer Eğrisinin Doğuşu',
      narration: `Kapalı çevrim karakteristik denklemi bir artı K G H eşittir sıfırdır. Burada K bir kazanç parametresidir. Kök yer eğrisi, K sıfırdan sonsuza giderken bu denklemin köklerinin, yani kapalı çevrim kutuplarının s-düzleminde çizdiği yolların tamamıdır. K sıfırken kapalı çevrim kutupları açık çevrim kutuplarının üzerindedir; K sonsuza giderken dallar açık çevrim sıfırlarına doğru ilerler, sıfır sayısı yetmezse sonsuza uzanır. Örneğin s çarpı s artı iki paydası olan bir sistemde iki kutup sıfır ve eksi ikidedir; kazanç arttıkça bu iki kök birbirine yaklaşır, ortada buluşup sanal eksene dik bir doğrultuda ayrılır. Bu yüzden kök yer eğrisi, kazanç değişiminin kararlılığı ve hızı nasıl etkilediğini tek bir haritada gösteren eşsiz bir tasarım aracıdır.`,
    },
    {
      id: 'ch04-s2',
      title: 'Dallar, Asimptotlar, Ayrılma',
      narration: `Kök yer eğrisini nokta nokta çözmek yerine kurallarla çizmek mümkündür. Dallar kutuplardan başlar, sıfırlarda biter; sayıları açık çevrim kutup sayısı kadardır. Sonlu sıfırlara ulaşamayan dallar sonsuza gider ve sonsuzdaki doğrultuları asimptotlarla belirlenir. Asimptotların gerçek ekseni kestiği ağırlık merkezi, kutupların toplamından sıfırların toplamı çıkarılıp kutup-sıfır farkına bölünerek bulunur. Asimptot açıları ise yüz seksen derece bölü farkın tek katlarıdır. Örneğin sıfır, eksi iki ve eksi dörtte üç kutbu bulunan sistemde üç asimptot vardır: altmış, yüz seksen ve üç yüz derece; merkezleri eksi ikidir. Ayrılma noktaları ise kazancın s’ye göre türevinin sıfır olduğu, yani kazanç eğrisinin tepe yaptığı yerlerdir. Bu kurallar, tasarımcıya kazanç sürgüsünü oynatmadan önce net bir kroki verir.`,
    },
    {
      id: 'ch04-s3',
      title: 'Sanal Ekseni Aşmak: K_kritik',
      narration: `Kök yer eğrisinin en kritik anı, bir dalın sanal ekseni geçtiği andır; çünkü o anda kapalı çevrim kararlılıktan kararsızlığa döner. Bu kritik kazancı bulmanın iki yolu vardır: Routh tablosunu K’ya göre kurup ilk sütunun sıfır olduğu değeri aramak ya da s yerine j omega koyup gerçek ve sanal kısımları ayrı ayrı sıfırlamaktır. Klasik örnekte payda s çarpı s artı iki çarpı s artı dört, yani karakteristik polinom s küp artı altı s kare artı sekiz s artı K’dır. Routh tablosunda kararlılık için K’nın kırk sekizden küçük olması gerekir; tam sınırda kutuplar artı eksi j iki kök iki’dir, yani yaklaşık iki nokta seksen üç radyan bölü saniyede salınırlar. Kazanç kırk sekizi aştığı anda bu iki kutup sağ yarı düzleme geçer ve sistem salınarak büyür.`,
    },
    {
      id: 'ch04-s4',
      title: 'PID’in İzi: Kutup Ekleme',
      narration: `Kök yer eğrisi yalnızca bir analiz aracı değildir; denetleyici tasarlamanın da görsel dilidir. Oransal bir denetleyici yalnızca kazancı değiştirdiğinden kutuplar mevcut dallar üzerinde kayar ve çoğu zaman istenen hız ile yeterli sönüm çatışır. Türevsel etki, yani PD denetleyici, transfer fonksiyonuna bir sıfır ekler; bu sıfır kök yer eğrisini kendine doğru çeker, dalları sol yarı düzleme büker ve sönümü artırır. İntegral etki ise orijine bir kutup ekleyerek kalıcı hatayı sıfırlar ama sisteme doksan derece faz gecikmesi getirir ve kararlılığı zorlar. Bu yüzden PI denetleyicide genellikle kutbun hemen yanına bir sıfır konur. PID ise hem kutup hem iki sıfır ekleyerek hız, sönüm ve kalıcı doğruluk arasında denge kurar. Kök yer eğrisi üzerinde kutup ve sıfırların yerini değiştirerek bu dengeyi doğrudan gözleyebilirsiniz.`,
    },
  ],
  quiz: [
    {
      q: 's(s+2)(s+4) açık çevrim paydası için kök yer eğrisinin asimptotlarının ağırlık merkezi (centroid) neresidir?',
      options: ['−1', '−2', '−3', '−4'],
      answer: 1,
      explain: 'σa = (Σkutuplar − Σsıfırlar)/(n−m) = (0 − 2 − 4 − 0)/3 = −2. Üç asimptot ±60° ve 180° doğrultusundadır.',
    },
    {
      q: 'PD denetleyicinin eklediği sıfır, kök yer eğrisini tipik olarak nasıl etkiler?',
      options: [
        'Dalları sağa iter ve kararlılık payını azaltır',
        'Dalları kendisine doğru çekerek sönümü ve faz marjını artırır',
        'Kalıcı hatayı tek başına sıfırlar',
        'Sistemin tipini bir artırır',
      ],
      answer: 1,
      explain: 'Sıfırın pozitif faz katkısı (faz ilerletme) kök yer eğrisini sola çeker, sönümü ve kararlılık payını artırır. Kalıcı hatayı sıfırlamak integral etkinin işidir.',
    },
  ],
};
