export default {
  id: 10,
  number: '10',
  label: 'AYRIK ZAMAN',
  title: 'Ayrık Zaman Kontrolü',
  subtitle: 'Sürekli dünyayı örnekleyip z-düzlemine taşımak: tutucular, dijital PID, Tustin dönüşümü ve örnekleme periyodu.',
  accent: '#c084fc',
  accent2: '#2dd4bf',
  lab: null,
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Örnekleme ve z-Dönüşümü',
      narration: `Bugünün denetleyicileri bilgisayar içinde çalışır; yani sürekli sinyali belirli aralıklarla örnekler ve hesaplarını ayrık sayılarla yapar. Sürekli zamanın Laplace değişkeni s iken, ayrık zamanın değişkeni z’dir ve z eşittir e üzeri s T bağıntısıyla s’ye bağlanır. Burada T örnekleme periyodudur. Bu bağıntı s-düzlemindeki sol yarı düzlemi z-düzleminde birim çemberin içine katlar; sanal eksen ise birim çemberin kendisine dönüşür. Dolayısıyla ayrık zamanlı bir sistem kararlıdır, ancak ve ancak bütün kutupları birim çemberin içinde kalırsa. Sürekli kök yer eğrisinin ayrık karşılığı da bu çemberin içinde çizilir. Örnekleme periyodu büyüdükçe katlama bozulması artar; bu yüzden hem kararlılık hem de frekans yanıtı örnekleme hızından doğrudan etkilenir.`,
    },
    {
      id: 'ch10-s2',
      title: 'ZOH ve Ayrık Sistem Modeli',
      narration: `Sayısal denetleyici bir kontrol değeri hesapladığında, bu değeri bir sonraki örneklemeye kadar sabit tutmak gerekir; buna sıfır mertebe tutucu denir. Sıfır mertebe tutucu, ayrık komutları sürekli bir basamak sinyaline çevirir ve bu yüzden ortalama yarım örnekleme periyodu kadar faz gecikmesi getirir. Sürekli sistem modeli x nokta eşittir A x artı B u verildiğinde, T örnekleme periyoduyla tam ayrıklaştırma A d eşittir e üzeri A T ve B d eşittir A’nın tersi çarpı A d eksi I çarpı B biçimindedir. Böylece sürekli fizik, ayrık bir fark denklemine kusursuzca aktarılır. Elbette bu, girişin örnekler arasında sabit kaldığı varsayımıyla doğrudur. Tasarımda örnekleme periyodunu sistemin en hızlı zaman sabitinin onda biri ile yirmide biri mertebesinde seçmek iyi bir başlangıçtır.`,
    },
    {
      id: 'ch10-s3',
      title: 'Dijital PID: Fark Denklemi',
      narration: `Sürekli PID’i sayısal hâle çevirmenin birkaç yolu vardır. Konum algoritmasında oransal terim anlık hatayla, integral terim hataların toplamı çarpı örnekleme periyoduyla, türev terimi ise ardışık iki hata farkının örnekleme periyoduna bölümüyle hesaplanır. Ancak bu biçimde integral toplamı taşabilir ve mod değişimlerinde sıçrama yaratabilir. Hız algoritması yalnızca kontrol işaretindeki artışı hesaplar; böylece geçişler yumuşar ve elle ayar daha kolay olur. Sürekli tasarımı ayrığa taşımak için Tustin ya da bilinear dönüşüm kullanılır: s yerine iki bölü T çarpı z eksi bir bölü z artı bir yazılır. Bu dönüşüm frekans eksenini korur ama yüksek frekanslarda hafif çarpıtma yapar; yine de uygulamada çok yaygındır. Türev terimi dijitalde de mutlaka filtrelenmelidir.`,
    },
    {
      id: 'ch10-s4',
      title: 'Gecikme ve Örnekleme Seçimi',
      narration: `Ayrık zaman kontrolünün görünmez maliyeti gecikmedir. Sıfır mertebe tutucu ortalama yarım örnekleme periyodu, hesaplama ve haberleşme ise bunun üzerine ek gecikme katar. Bir omega frekansında T kadar gecikme, yaklaşık omega çarpı T radyan faz kaybı demektir; bu kayıp doğrudan faz marjını aşındırır. Örnekleme periyodunu büyütmek hesap yükünü azaltır ama faz payını daraltır; çok küçültmek ise ölçüm gürültüsünü ve niceleme hatalarını kontrol işaretine taşır. Kural olarak örnekleme frekansı kapalı çevrim bant genişliğinin en az on katı, tercihen yirmi ile otuz katı seçilir. Gecikme ölçülebiliyorsa ileri besleme ya da Smith kestiricisi gibi yöntemlerle etkisi azaltılabilir. Sayısal kontrol tasarımında T seçimi, kazanç seçimi kadar belirleyicidir.`,
    },
  ],
  quiz: [
    {
      q: 'z = e^(sT) eşlemesi altında s-düzleminin sol yarı düzlemi z-düzleminde nereye karşılık gelir?',
      options: [
        'Birim çemberin dışına',
        'Birim çemberin içine',
        'Sanal eksenin sağına',
        'Yalnızca negatif gerçek eksene',
      ],
      answer: 1,
      explain: 's = σ + jω için |z| = e^(σT) olur. σ < 0 ise |z| < 1 olur; kararlı s-kutupları birim çemberin içine düşer, sanal eksen (σ = 0) birim çembere eşlenir.',
    },
    {
      q: 'Örnekleme periyodu T büyütüldüğünde sıfır mertebe tutucunun yarattığı ortalama gecikme ve faz marjı için hangisi doğrudur?',
      options: [
        'Gecikme T/2 artar, faz marjı azalır',
        'Gecikme T/2 azalır, faz marjı artar',
        'Gecikme değişmez, faz marjı değişmez',
        'Gecikme 2T artar, faz marjı artar',
      ],
      answer: 0,
      explain: 'ZOH ortalama T/2 gecikme getirir; ω frekansında yaklaşık ωT/2 faz kaybı oluşur. T büyüdükçe kayıp büyür ve faz marjı küçülür.',
    },
  ],
};
