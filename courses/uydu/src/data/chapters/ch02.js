export default {
  id: 2,
  number: '02',
  label: 'FIRLATMA',
  title: 'Fırlatma ve Yerleştirme',
  subtitle: 'Bir uyduyu yörüngeye koymak; roket denklemi, doğru pencere ve kusursuz bir ayrılma zinciridir.',
  accent: '#ff9b6a',
  accent2: '#6c8cff',
  lab: null,
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Roket Denklemi: Tsiolkovski',
      narration: `Bir roketi hızlandıran şey, arkasına fırlattığı gazın momentumudur. Tsiolkovski’nin roket denklemi, hız değişiminin egzoz hızı çarpı başlangıç kütlesinin son kütleye oranının logaritmasına eşit olduğunu söyler: delta v eşittir Isp çarpı g sıfır çarpı ln m sıfır bölü m son. Burada Isp, motorun özgül itkisidir; saniye cinsinden bir süredir ve g sıfır yerçekimi ivmesiyle çarpılınca egzoz hızını verir. Örneğin 350 saniye özgül itkili bir motor, kütlesinin yüzde doksanını yakıt olarak taşıyan bir roketi saniyede yedi virgül dokuz kilometre hızlandırabilir. Gerçekte hava direnci ve yerçekimi kaybı yüzünden yörüngeye ulaşmak daha fazlasını ister. Bu yüzden roketler genellikle kademelidir: boşalan tankları ve motorları geride bırakmak kütle oranını büyütür.`,
    },
    {
      id: 'ch02-s2',
      title: 'Fırlatma Penceresi ve Dünya’nın Dönüşü',
      narration: `Fırlatma bir anda değil, doğru pencerede yapılır. Dünya ekvatorda doğuya doğru saniyede yaklaşık dört yüz altmış beş metre hızla döner; doğuya doğru fırlatmak bu hızı bedavaya ekler. Eğik yörüngeye çıkmak için fırlatma azimutu ve fırlatma zamanı, hedef yörünge düzlemiyle çakışacak biçimde seçilir. Yörünge düzlemini sonradan değiştirmek çok pahalıdır; çünkü uydu artık saniyede yaklaşık sekiz kilometre hızla hareket etmektedir. Bu yüzden ekipler hedefin yükselen düğüm geçişini bekler ve fırlatmayı dakikalar içinde bir pencereye sıkıştırır. Hava, rüzgâr ve menzil güvenliği de pencereyi daha da daraltır. Ekvatordan yapılan doğu yönlü bir fırlatma, deniz seviyesindeki dönüş hızını tamamen kullanırken, yüksek enlemlerde bu avantaj azalır ve eğim cezası büyür.`,
    },
    {
      id: 'ch02-s3',
      title: 'Fairing, Max-Q ve Titreşim',
      narration: `Roket kalktıktan hemen sonra gezegenimizin atmosferiyle boğuşur. Hız arttıkça dinamik basınç, yani hava yoğunluğu ile hızın karesinin çarpımının yarısı hızla yükselir ve maksimum Q noktasında roket en büyük aerodinamik yükü görür. Bu noktada motorlar geçici olarak kısılabilir; yapısal titreşim ve akustik enerji uydunun bileşenlerini yorar. Atmosferin büyük kısmı geride kaldığında, yaklaşık yüz kilometre civarında, roketin burnundaki iki parçalı kaplama, yani fairing, patlayıcı cıvatalarla ayrılır. Fairing hem uyduyu hava akımından ve ısınmadan korur hem de roketin aerodinamik hattını düzgünleştirir. Fırlatmanın ilk dakikaları, en sert ve en kritik dakikalardır. Uydunun yapısal testleri, bu akustik ve titreşim ortamı yerdeki akustik odalarda ve sarsıcılarda taklit edilerek yapılır.`,
    },
    {
      id: 'ch02-s4',
      title: 'Ayrılma, Açılma ve İlk Bip',
      narration: `Yörüngeye yaklaşırken roket son hız düzeltmesini yapar ve üst kademe motorunu kapatır. Ardından uydu, fırlatıcıdan sıcak gaz püskürtülerek ya da yayla itilerek ayrılır; bu ayrılma hızı genellikle saniyede birkaç metre kadardır. Uydu birkaç dakika boyunca kendi etrafında yavaşça dönerken güneş panellerini açar, bataryasını devreye alır ve güvenli moda geçer. İlk hedef, yer istasyonuna bir taşıyıcı sinyal ve temel telemetri göndermektir. Bu ilk bip, mühendislerin aylarca beklediği andır: uydu yaşıyordur. Yer istasyonu aldığı sinyalden ilk yörünge kestirimini çıkarır ve uyduyu izleme ağına kaydeder. İlk telemetri paketleri genellikle güneş paneli akımı, batarya gerilimi ve sıcaklık gibi temel değerleri taşır; bu değerler uydunun sağlıklı olduğunu gösterir.`,
    },
  ],
  quiz: [
    {
      q: 'Tsiolkovski roket denklemi Δv = Isp·g₀·ln(m₀/m_son) için hangisi doğrudur?',
      options: [
        'Kütle oranı sabitken Isp’yi iki katına çıkarmak Δv’yi tam dört katına çıkarır.',
        'Aynı Isp için başlangıç kütlesinin son kütleye oranı büyüdükçe Δv logaritmik olarak artar; yakıtın kütle içindeki payı arttıkça kazanç yavaşlar.',
        'Roketin son kütlesi sıfıra yaklaştıkça Δv sonsuza gider ve bu yüzden tek kademeli roket her yörüngeye ulaşır.',
        'Denklem yalnızca yerçekimi olmayan ortamda geçerlidir; fırlatmada kullanılmaz.',
      ],
      answer: 1,
      explain: 'Δv, ln(m₀/m_son) ile doğrusal artar; oranın büyümesi kazancı logaritmik kılar. Son kütle sıfır olamaz (motor, yakıt tankı, yapı ve yük kalır). Gerçek fırlatmada yerçekimi ve hava direnci kayıpları da eklenir; bu yüzden çok kademeli roketler kullanılır.',
    },
    {
      q: 'Bir fırlatmanın ekvatora yakın ve doğuya doğru yapılmasının başlıca nedeni nedir?',
      options: [
        'Ekvatorda hava yoğunluğu daha azdır.',
        'Dünya’nın doğuya doğru dönüş hızı ekvatorda en büyüktür (≈465 m/s) ve hedef yörünge düzlemiyle eşleşen bir fırlatma yakıt tasarrufu sağlar.',
        'Uydular yalnızca ekvator üzerinden geçen yörüngelere yerleşebilir.',
        'Doğuya fırlatmak yörünge eğimini sıfıra indirir.',
      ],
      answer: 1,
      explain: 'Dünya’nın dönüşü ekvatorda ≈465 m/s’lik doğuya yönelik bir başlangıç hızı verir. Fırlatma azimutu ve zamanı hedef düzlemle çakıştırılarak düzlem değiştirme maliyeti azaltılır; ancak eğim tamamen sıfır olmaz, hedef eğime göre seçilir.',
    },
  ],
};
