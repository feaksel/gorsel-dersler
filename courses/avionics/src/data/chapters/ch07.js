export default {
  id: 7,
  number: '07',
  label: 'ÇEVRE',
  title: 'Kötü Ortam: Titreşim, Isı, Basınç, Sızma',
  subtitle: 'Titreşimden yıldırıma, yüksek irtifadan tuzlu havaya: kablajın hayatta kalma koşulları.',
  accent: '#fb923c',
  accent2: '#38bdf8',
  lab: null,
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Titreşim ve Yorulma',
      narration: `Bir uçak motoru çalışırken, iniş takımı yere değerken ve gövde türbülansa girerken kablaj sürekli hareket eder. Titreşim, kabloları özellikle sabitleme noktalarının hemen çıkışında yorar; kablo ile kenet, kablo ile yapı ya da iki kablo birbirine sürtünürse yalıtım ince ince aşınır. Kontaklarda ise mikro hareketler, temas yüzeylerinde oksit ve aşınma artıkları oluşturabilir; buna fretting korozyonu denir. DO-160'ın sekizinci bölümü, kurulum bölgesine ve uçak tipine göre sinüs ve rastgele titreşim profilleri tanımlar. Tasarımda çözüm üçlüdür: demeti yapıya mümkün olduğunca yakın ve yeterli sıklıkta kenetlemek, kabloya doğal bir güzergâh ve yumuşak geçişler vermek, konnektör arkasında yükü gövdeye aktaran bir zorlanma giderme sağlamak.`,
    },
    {
      id: 'ch07-s2',
      title: 'Yükseklik ve Korona',
      narration: `Yükseklik arttıkça atmosfer basıncı düşer ve havanın elektriksel yalıtım yeteneği azalır. Bu yüzden yüksek gerilimli hatlarda, konnektörlerde ve kablo uçlarında düşük basınçta korona ya da kısmi boşalma başlayabilir: hava içindeki küçük boşluklarda oluşan bu sessiz kıvılcımlar zamanla yalıtımı ve metalleri aşındırır. Otuz bin feet'in üzerindeki basınçlar için tasarlanan ekipmanlarda bu nedenle daha büyük hava aralığı, yüzey kaçak yolu ve sızdırmaz konnektörler gerekir. Basınç düşüşü termal yönetimi de etkiler: hava yoğunluğu azaldığı için konveksiyonla ısı atma zayıflar ve aynı akım daha yüksek sıcaklık artışı yaratır. Ayrıca ani basınç kaybı, kapalı bölmelerdeki havayı ve nemi hızla dışarı çekerek sızdırmazlık ve yoğuşma açısından ek zorluklar doğurur.`,
    },
    {
      id: 'ch07-s3',
      title: 'Isıl Döngü, Nem, Tuz, Akışkan',
      narration: `Bir uçak sabah soğuk bir meydandan kalkar, saatler içinde sıcak bir iklimde yere iner; kablo ve konnektör her döngüde farklı hızlarda genleşip büzülür. Malzemelerin genleşme katsayıları uyuşmazsa lehimler, krimp bölgeleri ve sızdırmazlık yüzeyleri zamanla yorulur. Nem, özellikle yoğuşma noktalarında ince bir su filmi oluşturur; tozla birleştiğinde iletken hale gelebilir ve korozyonu hızlandırır. Tuzlu hava, deniz üzerinde uçan ve deniz kenarında bekleyen sistemlerde metal yüzeyleri kemirir. Yakıt, hidrolik sıvı, çözücüler ve buz çözücü sıvılar kablo kılıflarını şişirebilir veya çatlatabilir. DO-160'ın dördüncü ila on dördüncü bölümleri bu etkenleri ayrı ayrı test eder; sahada ise damlama halkaları, sızdırmaz geçişler, uyumlu malzeme ve düzenli muayene koruma sağlar.`,
    },
    {
      id: 'ch07-s4',
      title: 'Yıldırım, HIRF ve EMP',
      narration: `Yıldırım uçağa doğrudan çarpmasa bile gövde üzerinden geçen büyük akım, kablajda kısa süreli ama çok yüksek gerilim ve akım darbeleri endükler. Yüksek yoğunluklu radyo frekans alanları, yani HIRF, özellikle uçuş kritik sistemlerin kablolarına enerji kupleyebilir. Elektromanyetik darbe ise çok daha geniş bantlı ve yıkıcı bir tehdit olarak görülür. Bu tehditlere karşı savunma tek bir önlem değildir: ekranlı kablolar, üç yüz altmış derece ekran sonlandırması, düşük empedanslı yapı bağlantıları, doğru güzergâh ve filtreler birlikte çalışır. MIL-STD-464, ekipman ile yapı arasındaki bağlantıda iki buçuk miliohm, kablo ekranından ekipman gövdesine olan yolda on beş miliohm mertebesinde düşük direnç ister. Yıldırım ve HIRF testleri DO-160'ın yirmi ikinci ve yirminci bölümlerinde, sistem düzeyinde ise MIL-STD-461 ve MIL-STD-464 çerçevesinde ele alınır.`,
    },
  ],
  quiz: [
    {
      q: 'Aviyonik bir kabloda "fretting korozyonu" hangi koşulda gelişir?',
      options: [
        'Sabit sıcaklıkta ve hareketsiz bir bağlantıda',
        'Titreşim altında temas yüzeylerinin küçük genlikli bağıl hareketiyle',
        'Yalnızca yüksek gerilim altında korona başladığında',
        'Kablo boyu çok kısa olduğunda',
      ],
      answer: 1,
      explain: 'Fretting, titreşim veya termal döngüyle temas yüzeylerinin mikro hareketi sonucu oksit/aşınma ürünlerinin birikmesi ve temas direncinin artmasıdır. Sabit, doğru krimpli ve uygun kontak basıncı korunmalıdır.',
    },
    {
      q: 'MIL-STD-464’te EMI amaçlı bağlantı için tipik olarak istenen direnç değeri hangisidir?',
      options: ['2,5 Ω', '25 mΩ', '2,5 mΩ (yapı bağlantıları)', '15 Ω'],
      answer: 2,
      explain: 'EMI/EMC amaçlı bağlantılarda 2,5 mΩ mertebesi hedeflenir; MIL-STD-464C ayrıca kablo ekranından ekipman gövdesine 15 mΩ veya daha az direnç ister.',
    },
  ],
};
