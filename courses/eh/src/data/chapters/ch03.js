export default {
  id: 3,
  number: '03',
  label: 'ECM · KARIŞTIRMA',
  title: 'Karıştırma Teknikleri',
  subtitle: 'Baraj, nokta, süpürmeli ve aldatıcı karıştırmanın güç, bant genişliği ve geometriyle dansı.',
  accent: '#ff6b5e',
  accent2: '#ffb347',
  lab: 'jamming',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Gürültü Karıştırma: Baraj ve Nokta',
      narration: `Gürültü karıştırma, radarın dinleme bandını benzer gürültüyle doldurmaya çalışır. Nokta karıştırma, gücünü radarın çalışma frekansındaki dar bir banda yoğunlaştırır; güç yoğunluğu yüksektir ama radar frekans değiştirirse etkisiz kalır. Baraj karıştırma ise tüm bandı kaplar; radar hangi frekansa geçerse geçsin gürültüyü görür, fakat gücü geniş alana dağıldığı için her kanala düşen pay azalır. Yüz megahertzlik baraj karıştırma, bir megahertzlik alıcı bandında yirmi desibel kayıp demektir. Süpürmeli karıştırma ise dar bantlı gürültüyü spektrumda gezinir ve her frekansa sırayla uğrar. Hangisinin seçileceği, radarın frekans bilgisi, ajilitesi ve karıştırıcının elindeki güç bütçesiyle doğrudan ilişkilidir. Baraj karıştırmanın bedeli bu bant genişliği cezasıdır. Nokta karıştırma ise doğru frekansı bilmeyi gerektirir.`,
    },
    {
      id: 'ch03-s2',
      title: 'Swept ve Darbe Karıştırma',
      narration: `Karıştırıcı her zaman sürekli gürültü yaymak zorunda değildir. Süpürmeli karıştırma, dar bir gürültü bandını tüm çalışma aralığında periyodik olarak dolaştırır; radarın frekansına ancak tarama anında denk gelirse etkili olur. Darbe karıştırma ise kısa ve güçlü darbelerle çalışır: düşük görev çevrimi sayesinde tepe gücü yüksek tutulabilir, ama ortalama güç sınırlıdır. Radar tarafında, hedefi yanlışlıkla gürültü sanmamak için darbe tekrarlama sıklığı ve genlik eşikleri kullanılır. Bu tekniklerin ortak noktası, sınırlı gücü zaman ve frekans ekseninde akıllıca paylaşmaktır. Bir karıştırıcı aynı anda hem çok geniş hem çok güçlü olamaz; enerjinin korunumu buna izin vermez. Bu yüzden her karıştırma planı bir ödünleşimler tablosudur.`,
    },
    {
      id: 'ch03-s3',
      title: 'Aldatma (Deception) Karıştırma',
      narration: `Gürültü karıştırma radarı kör ederken, aldatma karıştırma onu yanlış görmeye ikna etmeye çalışır. Radar bir yankının geliş zamanından menzil, Doppler kaymasından hız, anten açısından yön çıkarır. Aldatıcı bir verici, radarın darbesini yakalayıp gecikmeli, kaydırılmış veya güçlendirilmiş kopyalar göndererek yanlış bir hedef izlenimi yaratabilir. Sahte hedefler radar ekranında gerçek hedefin önünde ya da arkasında belirir; takip kapıları bu kopyalara kaydırılmaya çalışılır. Aldatmanın gücü, radarın darbesine uygun ve tutarlı bir sinyal üretebilmekten gelir; gürültü gibi geniş bantlı olmak zorunda değildir, aksine radarın dilini konuşur. Bu yüzden birazdan ayrıntılı bakacağımız sayısal radyo frekansı belleği, yani DRFM, aldatmanın bel kemiğidir. Sahte hedefin gücü ve gecikmesi radarın kapılarını yönlendirir.`,
    },
    {
      id: 'ch03-s4',
      title: 'Karıştırıcı Geometrisi: Kendini Koruma, Refakat, Uzak Destek',
      narration: `Karıştırıcının nerede durduğu en az gücü kadar önemlidir. Kendini koruma karıştırması, karıştırıcının koruduğu platformun üzerinde olduğu durumdur; radar yankısı da karıştırıcı da aynı menzildedir ve J/S menzilin karesiyle değişir. Refakat karıştırması, korunan pakete eşlik eden ayrı bir platformdan yapılır ve menzil geometrisi daha karmaşıktır. Uzak destek karıştırması ise radarın menzil dışında kalan güvenli bir noktadan, geniş bir bölgeyi aynı anda örtmeye çalışır. Uzak karıştırıcı radarın ana hüzmesi yerine yan hüzmelerine girebilir; bu da anten kazancı ve karıştırıcı gücünü doğrudan etkiler. Geometriyi doğru kurmak, hesapların ilk şartıdır; aynı güç, farklı geometride onlarca desibel farklı sonuç verebilir. Kendini koruma ile uzak destek arasındaki güç farkı çoğunlukla geometriden gelir.`,
    },
    {
      id: 'ch03-s5',
      title: 'Karıştırmanın Sınırları: Güç, Enerji, Termal',
      narration: `Karıştırıcı sihirli bir değnek değildir. Bir uçağa sığacak güç kaynağı, üretebileceği sürekli gücü ve atık ısıyı sınırlar. Bant genişliğini iki katına çıkarmak güç yoğunluğunu yarıya indirir; gücü iki katına çıkarmak ise menzil avantajını yalnızca dört kök kadar artırır. Ayrıca karıştırıcı kendi radarını da köreltebilir, bu yüzden anten yalıtımı, filtreleme ve frekans planlaması gerekir. Modern sistemlerde karıştırma yalnızca bir katmandır: pasif önlemler, manevra, düşük gözlenebilirlik ve görev planlaması birlikte kullanılır. Ve unutmayın: radyo spektrumu paylaşılan bir kaynaktır; izinsiz yayın birçok ülkede ciddi hukuki sorumluluk doğurur. Isı yönetimi, güç elektroniği ve anten boyutu birbirini doğrudan kısıtlar. Bu nedenle karıştırma görevi sıkı bir sistem mühendisliği disiplinidir.`,
    },
  ],
  quiz: [
    {
      q: 'Baraj karıştırmanın nokta karıştırmaya göre avantajı ve bedeli aşağıdakilerden hangisidir?',
      options: [
        'Avantaj: radarın frekansını bilmeden geniş bandı kaplar. Bedel: güç geniş alana dağıldığı için alıcı bandına düşen güç yoğunluğu azalır.',
        'Avantaj: her kanala tam güç verir. Bedel: yalnızca tek frekansta çalışır.',
        'Avantaj: hiç enerji harcamaz. Bedel: radar tarafından hiç fark edilmez.',
        'Avantaj: yalnızca darbe tekrarlama sıklığını değiştirir. Bedel: modülasyon gerektirir.',
      ],
      answer: 0,
      explain: 'Baraj karıştırma tüm çalışma bandını gürültüyle doldurur; frekans bilinmese de etkilidir. Ancak P_j gücü B_j bandına yayıldığından radarın B_r bantlı alıcısına yalnızca B_r/B_j oranında pay düşer (ör. 1 MHz / 100 MHz = −20 dB).',
    },
    {
      q: 'Karıştırıcının bant genişliğini iki katına çıkarmak, aynı toplam güçle neye yol açar?',
      options: [
        'Güç yoğunluğu yarıya iner; radarın alıcı bandına düşen karıştırma gücü azalır',
        'Karıştırma gücü iki katına çıkar',
        'Yakma menzili iki katına çıkar',
        'Radarın gürültü tabanı düşer',
      ],
      answer: 0,
      explain: 'Aynı toplam güç daha geniş spektruma yayılırsa güç spektral yoğunluğu (W/Hz) azalır. Baraj karıştırmada Br/Bj kaybı tam olarak bu etkiyi ifade eder.',
    },
  ],
};
