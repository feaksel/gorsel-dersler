export default {
  id: 9,
  number: '09',
  label: 'EWIS & EMNİYET',
  title: 'Havacılıkta EWIS ve Emniyet',
  subtitle: 'Kablajın yasal bir sistem olarak tanımı, ark izi dersleri, standartlar zinciri ve bakımda konfigürasyon disiplini.',
  accent: '#f43f5e',
  accent2: '#facc15',
  lab: null,
  scenes: [
    {
      id: 'ch09-s1',
      title: 'EWIS Nedir?',
      narration: `EWIS, yani Elektriksel Kablaj Ara Bağlantı Sistemi, bir uçakta elektrik enerjisi ve sinyal taşıyan her şeyi kapsayan yasal bir tanımdır. Yalnızca kablolar değil; konnektörler, sonlandırma elemanları, klemensler, yapıştırma ve topraklama bağlantıları, ek parçalar, kılıflar, ekranlar, kelepçeler, kablo bağları, etiketler ve sızdırmazlık elemanları da bu tanımın içindedir. On dört CFR yirmi beş nokta bin yedi yüz bir ve Avrupa'nın karşılık gelen CS-25 düzenlemeleri, EWIS'in uçuşa elverişlilik açısından ayrı bir sistem olarak ele alınmasını zorunlu kılar. Düzenleme, her bileşenin amacına uygun seçilmesini, mekanik zorlanmayı en aza indirecek biçimde kurulmasını, ark izi riskinin dikkate alınmasını, yakıt, hidrolik ve oksijen hatlarından güvenli biçimde ayrılmasını ve bakımda güvenilir biçimde muayene edilebilmesini şart koşar. Kısaca EWIS, kablajın artık görünmez bir yardımcı değil, güvenliğin doğrudan parçası olduğunu söyler.`,
    },
    {
      id: 'ch09-s2',
      title: 'Kapton Dersi ve Ark İzi',
      narration: `Yirminci yüzyılın son çeyreğinde hafif, ince ve yüksek sıcaklığa dayanıklı poliimid yalıtım, havacılıkta devrim gibi karşılandı. Ancak nem ve mekanik hasarla birleştiğinde poliimid yalıtımda ark izi oluşabiliyordu: küçük bir kıvılcım yalıtımı karbonlaştırıyor, karbon yolu iletken hale geliyor ve ark ilerleyerek çevredeki kablolara ve malzemelere sıçrayabiliyordu. Devre kesiciler bu düşük seviyeli, kesintili arkları her zaman algılamıyordu. Bin dokuz yüz doksan altıda TWA sekiz yüz uçağının yakıt tankı patlamasında ve bin dokuz yüz doksan sekizde Swissair yüz on bir uçağının Atlantik üzerindeki yangınında elektriksel arkların rolü, tüm sektörü sarstı. Bu vakalar yalıtım malzemesi seçiminin, kablo güzergâhının, bölme ayırımının, yangın algılama ve ark hata korumasının ne kadar hayati olduğunu gösterdi. Bugün poliimid hâlâ bazı uygulamalarda kullanılır; ama yalnızca uygun kaplama, test ve kurulum kurallarıyla ve çok daha güçlü bir güvenlik kültürüyle.`,
    },
    {
      id: 'ch09-s3',
      title: 'Standartlar Zinciri',
      narration: `Havacılık kablajı tek bir standartla yönetilmez; birbirine kenetlenmiş bir standartlar zinciri vardır. En üstte ulusal ve uluslararası havacılık düzenlemeleri, onun altında uçak ve sistem seviyesindeki gereksinimler bulunur. SAE AS50881, hava aracı kablajının seçim, yönlendirme, koruma ve kurulum kurallarını tanımlar. RTCA DO-160, ekipmanın sıcaklık, titreşim, yükseklik, nem, yıldırım ve elektromanyetik çevreye dayanıklılığını test eder. MIL-STD-461 ve MIL-STD-464 elektromanyetik uyumluluk ve tehdit gereksinimlerini belirler. İşçilik tarafında IPC/WHMA-A-620, kablaj ve harness montajı için kabul kriterlerini sınıflara ayırır; havacılık ve savunma çoğunlukla Sınıf üçü ister. NASA-STD-8739.4 ve ESA'nın ECSS standartları uzay ve yüksek güvenilirlikli işçilik için ek kurallar getirir. En altta ise AS9100 kalite yönetimi, AS9102 ilk makale muayenesi ve malzeme parça sertifikaları zinciri tamamlar.`,
    },
    {
      id: 'ch09-s4',
      title: 'Muayene, Onarım ve Konfigürasyon',
      narration: `Bir uçakta kablajın durumu, yalnızca arıza çıktığında değil, planlı muayenelerle izlenir. Zonal muayene, kablo demetlerinin bulunduğu bölgeleri belirli aralıklarla inceler; kelepçe gevşekliği, aşınma, sıvı sızıntısı, aşırı bükülme, ısı hasarı ve yabancı cisim aranır. Onarım kararı rastgele verilmez: hasarlı bir telin ne kadar uzunlukta değiştirileceği, ek yapılıp yapılamayacağı, hangi ek parçanın kullanılacağı ve yeni telin aynı boyda olması gerektiği onaylı bakım verileriyle belirlenir. Bir tel tamir edildiğinde boyu değişir; bu yüzden ekin yeri, kullanılan malzeme ve yapılan test kayıt altına alınır. Konfigürasyon yönetimi, uçan her kablo demetinin hangi tasarım revizyonuna ve hangi değişikliklere sahip olduğunu izler. Kayıt dışı bir onarım ya da yanlış parça, hem güvenliği hem de sertifikasyonu geçersiz kılar.`,
    },
  ],
  quiz: [
    {
      q: 'EWIS tanımına aşağıdakilerden hangisi dahil değildir?',
      options: [
        'Konnektörler ve arka kapaklar',
        'Kelepçeler, kablo bağları ve etiketler',
        'Ekranlar, kılıflar ve topraklama bağlantıları',
        'Uçak tip tasarımına dahil olmayan taşınabilir dizüstü bilgisayarlar',
      ],
      answer: 3,
      explain: '14 CFR 25.1701, tip tasarımına dahil olmayan taşınabilir cihazları ve uygun sertifikasyona sahip ekipman içi kablajı kapsam dışında bırakır. Kablolar, konnektörler, kelepçeler, etiketler ve ekranlar EWIS’in parçasıdır.',
    },
    {
      q: 'Kapton / poliimid yalıtımla ilgili temel ders nedir?',
      options: [
        'Hafif olduğu için her koşulda en güvenli yalıtımdır',
        'Nem ve hasarla birleşince ark izi başlatabilir; malzeme, kaplama, güzergâh ve muayene birlikte yönetilmelidir',
        'Yalnızca yüksek gerilimde kullanılamaz',
        'Yalnızca uzayda kullanılır, uçakta yasaktır',
      ],
      answer: 1,
      explain: 'Poliimid yalıtım hafif ve sıcaklığa dayanıklıdır; ancak uygun olmayan koşullarda wet arc tracking gösterebilir. Bu yüzden kaplamalı tipler, doğru güzergâh, ayrım, ark algılama ve muayene kritik önemdedir.',
    },
  ],
};
