export default {
  id: 7,
  number: '07',
  label: 'ÇEVRE KOŞULLARI',
  title: 'DO-160G Çevre Koşulları',
  subtitle: 'Sıcaklık, yükseklik, titreşim, güç kalitesi, EMI ve yıldırım: cihazın uçakta hayatta kalma sınavı.',
  accent: '#ffb65c',
  accent2: '#6fd6ff',
  lab: 'do160',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'DO-160G Nedir, Ne Değil?',
      narration: `Bir aviyonik kutu laboratuvara girip eksi elli beş dereceden artı yetmiş dereceye, güçlü titreşimlere ve yıldırım darbelerine dayanmadan uçağa binemez. RTCA DO-160G, hava aracı ekipmanı için çevresel koşulları ve test yöntemlerini tanımlayan bu sınavın kitabıdır; Aralık iki bin onda yayımlandı ve Avrupa’da ED-14G olarak geçer. DO-160 bir güvenlik analizi veya arıza oranı tahmini değildir; belirli bir kategori altında testi geçip geçmediğinizi gösterir. Hangi kategorilerin uygulanacağını standart değil, uçağın tipi ve ekipmanın kurulacağı bölge belirler. Test sonuçları çevresel kalifikasyon formunda toplanır. Bir kategoride X işareti testin yapılmadığını gösterir; düşük seviyede geçildiği anlamına gelmez. Bu ayrımı unutmak, kurulum bölgesiyle uyumsuz bir ekipmanı farkında olmadan sertifikasyon dosyasına sokabilir.`,
    },
    {
      id: 'ch07-s2',
      title: 'Sıcaklık, Yükseklik, Nem',
      narration: `Dördüncü bölüm sıcaklık ve yükseklik testlerini düzenler. Kategori harfi kurulumun basınçlandırılıp basınçlandırılmadığını ve azami irtifayı, rakam ise sıcaklık kontrolünü anlatır. A grubu basınçlandırılmış ve kabin basıncı on beş bin fit eşdeğerinin altına düşmeyen uçakları, B grubu yirmi beş bin fite kadar basınçsız uçakları, C otuz beş bin, D elli bin, F elli beş bin, E yetmiş bin fite kadar olan uçakları kapsar. Testler yalnızca sabit sıcaklıkta bekletme değildir: çalışma ve depolama sıcaklıkları, ani sıcaklık değişimi, sızdırmazlık, basınç düşmesi ve yer üstü basınç testleri yapılır. Beşinci bölüm sıcaklık değişim hızını, altıncı bölüm nemi ele alır. Soğutma kaybı testleri de bu bölümde yer alır.`,
    },
    {
      id: 'ch07-s3',
      title: 'Titreşim, Şok ve Mekanik',
      narration: `Uçuş sırasında motor, fan, türbülans ve iniş darbeleri ekipmanı sürekli zorlar. Yedinci bölüm çalışma şoklarını ve çarpışma güvenliğini, sekizinci bölüm ise titreşimi düzenler. Titreşim kategorisi tek bir harfle ifade edilmez; uçak tipi, kategori ve bölge birlikte seçilir. Standart titreşim testi sabit kanatlı uçakların normal çalışma ortamını temsil eder. Sağlam titreşim testi daha yüksek seviyelerde yapı ve işlev dayanıklılığını, yüksek seviyeli kısa süreli test ise fan kanadı kaybı gibi olağan dışı olayları temsil eder. Testlerde rezonans taraması, rastgele titreşim ve dayanıklılık süreleri uygulanır. Dokuzuncu bölüm patlayıcı atmosferi, onuncu bölüm su sızdırmazlığını, on bir ve on dördüncü bölümler sıvı ve tuzlu sis etkilerini inceler.`,
    },
    {
      id: 'ch07-s4',
      title: 'EMC, Güç ve Yıldırım',
      narration: `Ekipman uçakta yalnız değildir; elektriksel olarak gürültülü bir ortamda yaşar. On altıncı bölüm güç girişini, on yedinci bölüm gerilim darbelerini, on sekiz ve on dokuzuncu bölümler sinyal duyarlılığını ele alır. Yirminci ve yirmi birinci bölümler radyo frekansı bağışıklığı ve yayımıdır; yayım kategorileri ekipmanın antene yakınlığına göre L, M ve H gibi sınıflarla tanımlanır. Yirmi ikinci bölüm yıldırımın endüktif geçici etkilerini inceler: pin enjeksiyonu seviyeleri birden beşe gider ve üçüncü seviyede 3 numaralı dalga biçimi için altı yüz volt yirmi dört amper, 4 numaralı biçim için üç yüz volt altmış amper uygulanır. Yirmi üçüncü bölüm doğrudan yıldırım etkilerini, yirmi dört buzlanmayı, yirmi beş elektrostatik boşalmayı, yirmi altı yangın dayanımını kapsar.`,
    },
    {
      id: 'ch07-s5',
      title: 'Kategori Seçimi ve Kanıt',
      narration: `DO-160G’de doğru soru “hangi testi geçti?” değil, “bu ekipman uçağın neresinde ve hangi görevi görüyor?” sorusudur. Kokpitteki basınçlandırılmış bir ekran birimi ile motor bölgesindeki bir kontrol kutusu aynı sıcaklık, titreşim ve yıldırım ortamını paylaşmaz. Seçilen profil; uçak tipi, kurulum bölgesi, basınçlandırma durumu, motor yakınlığı ve güvenlik rolüne göre belirlenir. Test raporu; kategoriyi ve gerekçesini, uygulanan testleri, kullanılan odaları ve fonksiyonel performans sonuçlarını içermelidir. Kalifikasyon benzerliği yoluyla mevcut testlerden yararlanılacaksa, değişikliğin her çevresel etkiye tesir etmediği ayrıca gösterilmelidir. Bu kanıt aynı zamanda ortak neden analizini ve yedekli kanalların gerçekten bağımsız kalıp kalmadığını destekler. Laboratuvarda farklı uçak ve bölge seçimleriyle profil çıkaracaksınız.`,
    },
  ],
  quiz: [
    {
      q: 'DO-160G’de bir ekipman için uygulanacak test kategorilerini ne belirler?',
      options: [
        'Ekipman üreticisinin pazarlama ekibi seçer.',
        'Uçağın tipi, uçuş zarfı ve ekipmanın kurulacağı bölge ile basınçlandırma ve sıcaklık kontrolü gibi kurulum koşulları; bu seçim ekipman şartnamesi ve uçak üreticisiyle koordine edilir.',
        'Yalnızca ekipmanın ağırlığı.',
        'Standart her ekipman için tek bir sabit kategori tanımlar.',
      ],
      answer: 1,
      explain: 'DO-160 testlerinin şiddeti ekipmanın uçak içindeki gerçek çevresine bağlıdır. Kategoriler uçak tipi, azami irtifa, basınçlandırma, sıcaklık kontrolü, motor yakınlığı ve kurulum bölgesine göre seçilir.',
    },
    {
      q: 'DO-160G Bölüm 22 pin enjeksiyonu 3. seviyede 4 numaralı dalga biçimi (6,4/69 mikrosaniye gerilim çift üstel) için açık devre gerilimi ve kısa devre akımı yaklaşık olarak hangi çifttir?',
      options: ['300 V / 60 A', '600 V / 24 A', '1500 V / 60 A', '750 V / 150 A'],
      answer: 0,
      explain: 'Seviye 3’te dalga biçimi 4 için 300 V / 60 A uygulanır. 600 V / 24 A dalga biçimi 3’e, 1500 V / 60 A ve 750 V / 150 A ise seviye 4’e aittir.',
    },
  ],
};
