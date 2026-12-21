export default {
  id: 2,
  number: '02',
  label: 'LAPLACE & TRANSFER',
  title: 'Laplace ve Transfer Fonksiyonları',
  subtitle: 'Diferansiyel denklemlerin s-düzlemine taşınması: kutuplar, sıfırlar ve blok diyagramların cebiri.',
  accent: '#a78bfa',
  accent2: '#38bdf8',
  lab: null,
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Laplace Dönüşümü: Zaman → s',
      narration: `Zaman alanındaki diferansiyel denklemleri çözmek çoğu zaman zahmetlidir; özellikle giriş işareti değiştiğinde her seferinde baştan integral almak gerekir. Laplace dönüşümü burada devreye girer: bir f fonksiyonunu sıfırdan sonsuza, e üzeri eksi s t çarpanıyla integralleyip s değişkeninin fonksiyonuna çevirir. Sihri türevden gelir: zaman alanında türev almak, s düzleminde s ile çarpmaya dönüşür. Böylece diferansiyel denklem cebirsel bir denkleme indirgenir; başlangıç koşulları da kaynağa kendiliğinden eklenir. Ayrıca iki fonksiyonun zamanda konvolüsyonu, s düzleminde basitçe çarpıma dönüşür. Öğrencilerin ezberlediği basamak, darbe ve üstel çiftleri bu sayede transfer fonksiyonu kurmanın alfabesi hâline gelir.`,
    },
    {
      id: 'ch02-s2',
      title: 'Transfer Fonksiyonu G(s)',
      narration: `Sıfır başlangıç koşuluyla, çıkışın Laplace dönüşümünün girişinkine oranına transfer fonksiyonu denir. G(s) eşittir Y(s) bölü U(s). Bu oran, sistemi içeriden görmemize gerek kalmadan giriş-çıkış ilişkisini özetler; genellikle payı sıfırları, paydası kutupları taşıyan iki polinomun oranıdır. Giriş bir darbe olduğunda Laplace dönüşümü bir olduğundan çıkış doğrudan G(s)’in ters dönüşümü, yani dürtü yanıtıdır. Basamak girişi için çıkış G(s)’in s’ye bölümüdür. Transfer fonksiyonu yalnızca doğrusal, zamanla değişmeyen ve toplanırlık sağlayan sistemler için tanımlıdır; başlangıç koşulları sıfır değilse toplamsal terimler ayrıca eklenmelidir. Bu gösterim, karmaşık blok diyagramlarını basit cebirsel ifadelere çevirmenin anahtarıdır.`,
    },
    {
      id: 'ch02-s3',
      title: 'Kutuplar ve Sıfırlar',
      narration: `Transfer fonksiyonunun paydasını sıfır yapan karmaşık sayılara kutuplar, payını sıfır yapanlara ise sıfırlar denir. Kutuplar sistemin kişiliğidir: kapalı çevrim dışarıdan zorlanmadığında çıkış, kutupların belirlediği e üzeri p t terimlerinin toplamı gibi davranır. Sol yarı düzlemdeki kutuplar söner, sanal eksendeki kutuplar kalıcı salınım üretir, sağ yarı düzlemdekiler ise büyüyerek kararsızlığa yol açar. Bu yüzden s-düzlemi bir kararlılık haritasıdır. Sıfırlar ise belirli frekanslarda sistemin çıkışını bastırır, bazı kutupların etkisini görünmez kılar; ancak tek başlarına kararlılığı belirlemezler. Kutup-sıfır haritasını okuyabilen bir mühendis, transfer fonksiyonunun davranışını daha denklemi çözmeden tahmin eder. Kök yer eğrisi ve frekans tasarımı hep bu harita üzerinde oynanır.`,
    },
    {
      id: 'ch02-s4',
      title: 'Blok Diyagramı İndirgeme',
      narration: `Karmaşık bir sistem, kutuların oklarla birbirine bağlandığı bir blok diyagramıyla çizilir. Bu diyagramın güzelliği, cebir kurallarıyla sadeleştirilebilmesidir. Art arda bağlı bloklar çarpılır; paralel yolların çıkışları toplanır. En önemlisi geri besleme kuralıdır: ileri yol G ve geri besleme yolu H ise kapalı çevrim transfer fonksiyonu G bölü bir artı G H olur. Negatif geri beslemede bu payda, bir artı çarpım, kararlılığın ve duyarlılığın kalbidir. Toplama noktalarını taşımak veya ayrılma noktalarını blok içinden geçirmek için blokların uygun oranlarla çarpılması gerekir. Çok döngülü sistemlerde Mason’ın kazanç formülü, döngü kazançlarını ve dokunmayan döngüleri sayarak sonucu kestirme yoldan verir.`,
    },
  ],
  quiz: [
    {
      q: 'Laplace dönüşümünde zaman alanındaki türev alma işlemi (sıfır başlangıç koşuluyla) s-düzleminde neye karşılık gelir?',
      options: [
        's ile bölmeye',
        's ile çarpmaya',
        'Zamanda kaydırmaya',
        'Frekansı ikiye katlamaya',
      ],
      answer: 1,
      explain: 'L{d f/dt} = s F(s) − f(0). Sıfır başlangıç koşulunda türev, s ile çarpma hâline gelir; diferansiyel denklem cebirsel denkleme dönüşür.',
    },
    {
      q: 'Sürekli zamanlı bir transfer fonksiyonunun s-düzlemindeki kutupları için hangisi doğrudur?',
      options: [
        'Sanal eksendeki kutuplar her zaman sönümlü kararlılık verir',
        'Sağ yarı düzlemdeki basit bir kutup sönümlü kararlılık verir',
        'Sol yarı düzlemdeki kutuplar sönümlü kararlılık verir; sağ yarı düzlemdekiler kararsızlık verir',
        'Kararlılık yalnızca sıfırların konumuna bağlıdır',
      ],
      answer: 2,
      explain: 'p = σ + jω kutbu için zaman terimi e^(σt)’dir. σ < 0 ise (sol yarı düzlem) terim söner; σ > 0 ise büyür. Sanal eksende σ = 0 olup sürekli eşit genlikli salınım olur.',
    },
  ],
};
