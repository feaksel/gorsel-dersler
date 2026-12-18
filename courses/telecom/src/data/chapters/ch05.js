export default {
  id: 5,
  number: '05',
  label: 'ENFORMASYONUN FİZİĞİ',
  title: 'Enformasyonun Fiziği',
  subtitle: 'Belirsizliği bitlerle ölçmek, kaynağı sıkıştırmak, gürültülü kanalın mutlak sınırını bulmak ve ona yaklaşmak.',
  accent: '#a78bfa',
  accent2: '#fbbf24',
  lab: 'shannon',
  labLabel: 'Entropi & Kapasite',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Entropi: Sürprizin Ölçüsü',
      narration: `Bir mesajın ne kadar bilgi taşıdığını nasıl ölçeriz? Claude Shannon, 1948'de şaşırtıcı bir cevap verdi: Bilgi, belirsizliğin azalmasıdır. Çok beklenmedik bir olay gerçekleştiğinde çok bilgi öğreniriz; neredeyse kesin bir olay bize neredeyse hiçbir şey söylemez. Bu yüzden bir olayın sürprizi, olasılığının eksi iki tabanında logaritmasıyla ölçülür. Bir kaynağın bütün olası mesajları üzerinden ortalama sürpriz ise entropidir. Adil bir madeni paranın entropisi tam bir bit'tir; hileli bir para daha az belirsizlik taşır. Entropi, kaynağımızı kayıpsız sıkıştırırken sembol başına ortalama en az kaç bit kullanmamız gerektiğini söyler.`,
    },
    {
      id: 'ch05-s2',
      title: "Kaynak Kodlama: Daha Az Bitle Anlatmak",
      narration: `Entropi bir alt sınırdır; peki bu sınıra nasıl yaklaşırız? Sık kullanılan sembollere kısa kodlar, seyrek kullanılanlara uzun kodlar vererek. Yeter ki hiçbir kod diğerinin başlangıcı olmasın; böylece alıcı bit akışını soldan sağa okurken nerede duracağını kestirebilsin. Huffman algoritması, en düşük olasılıklı iki sembolü birleştirerek bir ağaç kurar ve ortalama kod uzunluğunu entropiye çok yaklaştırır. Mors kodunda sık harflerin kısa tutulması da aynı sezgiydi; ancak Huffman'da önek koşulu sayesinde ayırıcı boşluklara gerek kalmaz. Sıkıştırma yalnızca kayıpsız değildir: Ses ve videoda insan algısının fark edemediği ayrıntıları atarak çok daha yüksek oranlar elde ederiz.`,
    },
    {
      id: 'ch05-s3',
      title: 'Shannon-Hartley: Hızın Yasası',
      narration: `Şimdi bu kitabın belki de en önemli denklemi. Gürültülü bir kanalda, hatasız olarak saniyede en fazla ne kadar bilgi gönderebiliriz? Shannon-Hartley teoremi der ki kapasite, bant genişliği ile bir artı sinyal-gürültü oranının iki tabanında logaritmasının çarpımıdır. Dikkat edin: Gürültü arttıkça kapasite logaritmik olarak, yani giderek artan maliyetle büyür. SNR'yi iki katına çıkarmak yüksek oranlarda yalnızca bir bit/s/Hz civarı kazandırır. Bant genişliği ise doğrudan çarpan gibi görünür; ancak sinyal gücü sabitken bandı sonsuza götürürseniz gürültü de büyür ve kapasite bir tavana yaklaşır. Bu tavanın bedeli, bit başına enerjinin gürültüye oranının doğal logaritmasının sıfır virgül altmış dokuz, yani eksi bir nokta elli dokuz desibelin üzerinde olmasıdır. Bunun altında hatasız iletişim fiziksel olarak imkânsızdır.`,
    },
    {
      id: 'ch05-s4',
      title: 'Hata Düzeltme: Gürültüye Karşı Zafer',
      narration: `Shannon yalnızca bir sınır çizmedi; o sınıra ulaşmanın yolunu da gösterdi: uygun kodlama ve yeterince uzun bloklar. En basit fikir tekrardır: Her biti üç kez gönderin, çoğunluk oyu bir hatayı düzeltir; ama hız üçte bire düşer. Hamming, 1950'de dört veri bitine üç denetim biti ekleyerek tek hataları düzelten zarif bir kod kurdu. Sonra konvolüsyon kodları, Viterbi çözücü, 1993'te Turbo kodlar, LDPC ve Arıkan'ın Polar kodları geldi. Bugün 5G'nin kontrol kanallarında Polar, veri kanallarında LDPC kullanılıyor. Modern kodlar, uzun bloklarda Shannon sınırına bir desibelin altında yaklaşarak gürültünün içinden hatasız veri çıkarır.`,
    },
  ],
  quiz: [
    {
      q: 'Adil bir madeni para (p=0,5) ve her zaman tura gelen hileli bir para için entropi sırasıyla nedir?',
      options: ['1 bit ve 1 bit', '1 bit ve 0 bit', '0 bit ve 1 bit', '2 bit ve 0 bit'],
      answer: 1,
      explain: 'H = −Σ p log₂ p. Adil para için −(0,5·log₂0,5 + 0,5·log₂0,5) = 1 bit. Sonucu kesin olan hileli para için belirsizlik ve entropi 0’dır.',
    },
    {
      q: 'B = 20 MHz, SNR = 20 dB olan bir kanalın Shannon kapasitesi yaklaşık nedir? (log₂(101) ≈ 6,66)',
      options: ['Yaklaşık 66,6 Mbit/s', 'Yaklaşık 133 Mbit/s', 'Yaklaşık 400 Mbit/s', 'Yaklaşık 2 Gbit/s'],
      answer: 1,
      explain: 'SNR_dB = 20 → doğrusal SNR = 100. C = 20×10⁶ × log₂(1+100) = 20×10⁶ × 6,66 ≈ 133 Mbit/s. Spektral verim ≈ 6,66 bit/s/Hz.',
    },
  ],
};
