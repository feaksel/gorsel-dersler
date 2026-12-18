export default {
  id: 1,
  number: '01',
  label: 'ÖRNEKLEME',
  title: 'Örnekleme ve Nyquist',
  subtitle: 'Sürekli bir dalgayı belirli anlarda okumak neyi kaybettirir, neyi korur? Katlanma hayaletinden anti-alias filtresine.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: 'sampling',
  labLabel: 'Sinyal Karıştırıcı & Örnekleme',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Örnekleme Teoremi',
      narration: `Analog bir dalga zamanda kesintisizdir. Onu sayısal dünyaya taşımanın ilk adımı örneklemedir: sinyalin değerini eşit aralıklarla, Ts saniyede bir okumak. Örnekleme hızı fs, Ts'nin tersidir. Nyquist-Shannon teoremi der ki, en yüksek frekansı fm olan bant sınırlı bir sinyali kayıpsız temsil etmek için fs, 2fm'den büyük olmalıdır. Eşitlik sınırı ideal filtre gerektirdiği için pratikte her zaman koruma payı bırakılır. Örneğin 440 hertzlik bir la notası 8 kilohertzde örneklendiğinde her periyoda yaklaşık on sekiz örnek düşer; geri kazanılan dalga orijinaliyle birebir örtüşür. Örnekleme anları arasındaki değerleri bilmesek de bant sınırlılığı sayesinde bu boşluklar tek anlamlı biçimde doldurulabilir.`,
    },
    {
      id: 'ch01-s2',
      title: 'Aliasing: Katlanan Hayalet',
      narration: `Örnekleme hızı yeterince yüksek değilse ne olur? Yüksek frekanslı bileşenler kendilerini fs'nin katları etrafında katlayarak düşük frekanslı sahte bir hayalete dönüşür; buna aliasing, yani katlanma denir. Katlanmış frekans, sinyal frekansının en yakın fs katından farkının mutlak değeridir. Bin iki yüz hertzlik bir tonu saniyede bin kez örneklediğinizde sonuç iki yüz hertzlik bir ton gibi görünür; bu iki sinyal örneklerden ayırt edilemez. Spektrumda kopyalar üst üste biner. Katlanan bileşenler sonradan yazılımla geri kurtarılamaz; bu yüzden örneklemeden önce analog alçak geçiren filtre zorunludur. Bu yüzden örnekleme hızını seçmek yalnızca bir hesap değil, sinyalin içeriğini ve gürültüsünü tanımayı gerektiren bir tasarım kararıdır.`,
    },
    {
      id: 'ch01-s3',
      title: 'Anti-Alias Filtresi',
      narration: `Aliasing'i önlemenin tek güvenilir yolu, örneklemeden hemen önce sinyalin bant genişliğini sınırlamaktır. Anti-alias filtresi bir analog alçak geçiren filtredir; geçiş bandını korur, Nyquist sınırının üzerindeki her şeyi bastırır. Klasik telefon sesi üç yüz ile üç bin dört yüz hertz arasındadır. Sekiz kilohertz örneklemede Nyquist sınırı dört kilohertzdir; geriye üç bin dört yüz ile dört bin hertz arasında geçiş bandı için pay kalır. Filtrenin ideal dik duvar olması gerekmez; gerçek eğimi ve durdurma bandı zayıflaması örnekleme hızıyla birlikte tasarlanır. Daha yüksek örnekleme, analog filtrenin işini belirgin biçimde kolaylaştırır. Gerçek filtrelerde geçiş bandı dik değildir; bu nedenle örnekleme hızı, filtre eğimi ve bant genişliği birlikte optimize edilir.`,
    },
    {
      id: 'ch01-s4',
      title: 'Yeniden Kurma: Örnekten Sürekliye',
      narration: `Örneklerden sürekli dalgayı geri kurmak da bir filtreleme işidir. Örneklenmiş sinyalin spektrumu, asıl spektrumun fs aralıklarla kopyalarından oluşur. Sıfır mertebeden tutma çıkışı basamaklı bir merdivendir; içinde yüksek frekanslı kopyalar ve zarf bozulması taşır. Bir yeniden kurma alçak geçiren filtresi, fs eksi fm ile fs artı fm arasındaki bu kopyaları siler ve sinüs biçimli enterpolasyonu yaklaşık gerçekleştirir. Teorik kusursuz kurulum sinc fonksiyonuyla yapılır; pratikte filtrenin keskinliği için aşırı örnekleme kullanılır. Aşırı örnekleme kopyaları uzaklaştırır, analog filtreyi ucuzlatır ve çıkışı pürüzsüzleştirir. Örneğin kırk sekiz kilohertzlik bir ses kaydında yüzlerce katlık dijital ondalık indirme, çıkışı yirmi dört bitlik bir çeviriciye uygun hale getirir.`,
    },
    {
      id: 'ch01-s5',
      title: 'Oversampling ve Sigma-Delta',
      narration: `Örnekleme hızını bant genişliğinin çok üzerine çıkarmak, yani aşırı örnekleme, kuantizasyon gürültüsünü geniş bir frekans bandına yayar. Sigma-delta çevirici bunu daha ileri taşır: geri beslemeli bir döngüyle gürültüyü düşük frekanslardan yüksek frekanslara iter. Böylece ses bandı neredeyse temiz kalır; yüksek frekanstaki gürültü ise dijital ondalık indirme filtresiyle atılır. Kırk dört nokta bir kilohertzlik bir ses sinyali için iki nokta sekiz megahertz civarında örnekleme yapan tek bitlik bir modülatör, on altı bitlik bir çeviricinin dinamik aralığına ulaşabilir. Modern ses ve ölçüm çeviricilerinin çoğu bu ilkeyle çalışır. Böylece hem analog ön filtre basitleşir hem de bit derinliği düşük olsa bile yüksek çözünürlük elde edilir.`,
    },
  ],
  quiz: [
    {
      q: 'Sekiz kilohertzde örneklenen, en yüksek frekansı 3,4 kHz olan bir ses sinyali için hangisi doğrudur?',
      options: [
        'Nyquist sınırı 8 kHz olduğundan örnekleme yetersizdir.',
        'Nyquist sınırı 4 kHz’tir; 8 kHz örnekleme 600 Hz geçiş bandı payı bırakır.',
        'Teoreme göre en az 3,4 kHz ile örneklemek yeterlidir.',
        'Aliasing’i önlemek için örnekleme hızı sinyal frekansından küçük olmalıdır.',
      ],
      answer: 1,
      explain: 'fs > 2fm = 6,8 kHz gerekir. 8 kHz bunu sağlar ve 3,4 kHz ile 4 kHz arasında analog anti-alias filtrenin geçiş bandı için 600 Hz pay bırakır.',
    },
    {
      q: '1,2 kHz’lik bir sinüzoid saniyede 1000 örnekle örnekleniyor. Örneklerden görünen alias frekansı kaçtır?',
      options: ['200 Hz', '400 Hz', '800 Hz', '1200 Hz'],
      answer: 0,
      explain: 'Alias frekansı en yakın fs katından farktır: |1200 − 1×1000| = 200 Hz. Örnekler 200 Hz’lik bir sinüzoidle birebir aynıdır; ayrım mümkün değildir.',
    },
  ],
};
