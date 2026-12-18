export default {
  id: 10,
  number: '10',
  label: 'KABLOSUZUN BÜYÜSÜ',
  title: 'Kablosuzun Büyüsü',
  subtitle: 'Paylaşılan havada CSMA/CA’dan Wi-Fi 7’ye, 1G’den 5G NR’ye, kısa menzil IoT’den uydulara ve spektrumun ekonomi politiğine.',
  accent: '#ff8a4c',
  accent2: '#62b6ff',
  lab: 'linkbudget',
  labLabel: 'Kablosuz Link Bütçesi',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Paylaşılan Hava: CSMA/CA',
      narration: `Kablosuzda herkes aynı havayı paylaşır ve bir cihaz kendi yayınını dinlerken diğerlerinin sinyalini duyamaz. Bu yüzden çarpışmayı fark edip durdurmak yerine, baştan önlemek gerekir: taşıyıcı dinleme ve çarpışmadan kaçınma, kısaca CSMA/CA. Bir cihaz göndermek istediğinde önce ortamın boş olmasını bekler, birkaç rastgele geri çekilme dilimi sayar ve sonra gönderir. Alıcı paketi doğru alırsa hemen bir ACK onayı yollar. İki cihaz aynı anda saymayı bitirirse çarpışma olur ve geri çekilme penceresi büyütülerek yeniden denenir. Gizli terminal problemi ise ayrı bir derttir: Birbirini duymayan iki istasyon, aradaki erişim noktasına aynı anda gönderebilir. RTS ve CTS çerçeveleri, gönderimden önce ortamı sanal olarak rezerve ederek bu sorunu hafifletir.`,
    },
    {
      id: 'ch10-s2',
      title: "Wi-Fi: 802.11b'den Wi-Fi 7'ye",
      narration: `Wi-Fi, lisanssız bantlarda çalışan ve herkesin kullanabildiği bir başarı hikâyesidir. 1999'daki 802.11b, 2,4 gigahertzte on bir megabit sunuyordu. Ardından 5 gigahertzte OFDM kullanan 802.11a ve 2,4 gigahertzte 802.11g geldi. Wi-Fi 4, yani 802.11n, MIMO ve kırk megahertz kanallarla hızı altı yüz megabite çıkardı. Wi-Fi 5, 256-QAM, seksen megahertz kanallar ve aşağı yönde çok kullanıcılı MIMO ile gigabitlere ulaştı. Wi-Fi 6, OFDMA ile kanalı küçük kaynak birimlerine bölerek çok sayıda cihaza aynı anda hizmet etti; 1024-QAM ve altı gigahertz bandıyla Wi-Fi 6E geldi. Wi-Fi 7 ise üç yüz yirmi megahertzlik kanallar, 4096-QAM, on altı akışa kadar MIMO ve en önemlisi 2,4, 5 ve 6 gigahertz bantlarını aynı anda kullanan çoklu bağlantı işlemiyle teorik olarak kırk altı gigabite uzanır.`,
    },
    {
      id: 'ch10-s3',
      title: "Hücresel Evrim: 1G'den 4G'ye",
      narration: `Hücresel sistemlerin temel fikri, geniş bir alanı, aynı frekansları yeniden kullanabildiğimiz küçük hücrelere bölmektir. Birinci nesil analog sistemler, her kullanıcıya ayrı bir frekans kanalı veren FDMA kullanıyordu. İkinci nesil GSM, dijital sesi zaman dilimlerine bölen TDMA ve frekans atlamalı FDMA ile geldi; SIM kart, SMS ve şifreleme hayatımıza girdi. GPRS ve EDGE ile paket veri eklendi. Üçüncü nesil UMTS, geniş bant CDMA kullanarak veri hızlarını megabitlere taşıdı; HSPA ile daha da hızlandı. Dördüncü nesil LTE ise aşağı yönde OFDMA, yukarı yönde SC-FDMA, MIMO ve tamamen IP tabanlı bir çekirdek ağ getirdi. Artık ses de VoLTE ile veri paketleri üzerinden taşınıyordu; hızlar yüz megabitlerden gigabitlere yaklaştı.`,
    },
    {
      id: 'ch10-s4',
      title: '5G NR: mmWave, Massive MIMO, Dilimler',
      narration: `Beşinci nesil, tek bir hız hedefi değil, üç farklı kullanım senaryosunu birlikte hedefler: artırılmış mobil geniş bant, düşük gecikmeli ve yüksek güvenilirli iletişim ve kilometrekarede milyonlarca cihazı bağlayan devasa makine tipi iletişim. 5G NR, altı gigahertzin altındaki orta bantta yüz megahertzlik kanallarla yüksek kapsama, yirmi dört gigahertzin üzerindeki milimetre dalga bandında ise yüzlerce megahertzlik geniş kanallarla devasa kapasite sunar. Ama mmWave kolay kolay engelleri aşamaz; çözüm, altmış dört verici-alıcı kanallı devasa MIMO anten dizileriyle hüzmelemektir. Şebeke, kullanıcıyı ve hareketini izleyerek dar bir ışık huzmesi gibi sinyal gönderir. Esnek nümeroloji, alt taşıyıcı aralığını on beş kilohertzten yüz yirmi kilohertze kadar değiştirerek gecikme ve hareket hızına uyum sağlar. Ağ dilimleme ise aynı fiziksel altyapı üzerinde farklı ihtiyaçlara özel sanal ağlar kurar.`,
    },
    {
      id: 'ch10-s5',
      title: 'Kısa Menzil, IoT ve Uydu',
      narration: `Kablosuz dünyası yalnızca telefonlardan ibaret değildir. Kol saatinizden kulaklığınıza Bluetooth düşük enerjiyle on metreye kadar, akıllı ev sensörleri Zigbee ve Thread ile örgü ağı kurarak, kapı kartınız NFC ile santimetreler ötesine kadar bağlanır. LoRa ise chirp yayılı spektrum modülasyonuyla şehir ölçeğinde kilometrelerce uzağa, düşük hızda ama yıllarca pille çalışan düğümler bağlar. Gökyüzünde GPS uyduları konum belirlemek için zaman sinyalleri yayar. İletişim uydularında ise yörünge yüksekliği kaderi belirler: Otuz beş bin kilometre yükseklikteki sabit yörüngeli uydular geniş kapsama sunar ama tek yönlü yüz yirmi milisaniye gecikme yaratır. Alçak yörüngedeki binlerce uydudan oluşan takımyıldızlar, elli milisaniye civarı gecikmeyle geniş bant interneti gökyüzünden verebilir. Yeni standartlar, normal telefonların doğrudan uyduya bağlanmasını da mümkün kılmaya başlıyor.`,
    },
    {
      id: 'ch10-s6',
      title: 'Spektrum: Görünmez Anayasa',
      narration: `Bütün bu sistemlerin paylaştığı görünmez bir kaynak var: elektromanyetik spektrum. Spektrum tükenmez değildir; frekanslar birbirine karışmadan kullanılmak zorundadır. Bu yüzden ülkelerde düzenleyici kurumlar, Türkiye'de BTK, Amerika'da FCC, uluslararası düzeyde ise ITU, hangi bandın hangi hizmete, lisanslı mı yoksa lisanssız mı tahsis edileceğini belirler. Lisanslı bantlar açık artırmalarla operatörlere verilirken, 2,4 ve 6 gigahertz gibi lisanssız bantlarda kurallara uyan herkes kablosuz cihaz üretebilir. Girişim yönetimi, koruma bantları ve spektrum maskeleri bu düzenin polisidir. Kablosuz kapasiteyi artırmanın üç yolu vardır: daha verimli modülasyon ve kodlama, daha çok anten ve hüzme, daha küçük ve yoğun hücreler. Spektrum kıt olduğu için asıl yarış, onu bit başına en verimli kullanmaktır.`,
    },
  ],
  quiz: [
    {
      q: 'Wi-Fi’da CSMA/CA’da “gizli terminal” problemi nedir ve RTS/CTS bunu nasıl hafifletir?',
      options: [
        'Bir istasyon diğerinin yayınını duyamadan erişim noktasına gönderir; RTS/CTS, gönderim öncesi ortamı sanal olarak rezerve eder.',
        'İki cihaz aynı anda yalnızca Ethernet kablosunda çarpışır; RTS/CTS kabloyu kilitler.',
        'Erişim noktası çok fazla cihaz görünce yayını durdurur; RTS/CTS cihazları gruplar.',
        'Kanal genişliği küçülür; RTS/CTS kanalı genişletir.',
      ],
      answer: 0,
      explain: 'A ve C birbirini duymuyorsa ikisi de B’ye aynı anda gönderebilir. A, B’den RTS ile izin ister; B’nin yanıtı olan CTS’yi C de duyarak NAV ile ortamı sanal olarak meşgul işaretler ve bekler.',
    },
    {
      q: '5G NR’de 64T64R massive MIMO ve hüzmeleme neden özellikle mmWave (FR2) için kritiktir?',
      options: [
        'mmWave’de yol kaybı çok yüksektir; dar hüzmele dizi kazancı ve yönsel kazanç sağlayarak bu kaybı telafi eder.',
        'mmWave sinyalleri binalardan kolayca geçtiği için hüzmeleme gerekmez.',
        'mmWave yalnızca düşük hızlı IoT cihazlarında kullanılır.',
        'Hüzmeleme alt taşıyıcı sayısını artırarak bant genişliğini iki katına çıkarır.',
      ],
      answer: 0,
      explain: '28 GHz’de 3,5 GHz’e göre serbest uzay kaybı belirgin daha yüksektir (~18 dB daha fazla) ve nüfuz zayıftır. Çok elemanlı faz dizileri hedefe enerji odaklayarak (dizi kazancı + dar hüzme) hem bütçeyi kapatır hem de çok kullanıcılı uzaysal çoğullama sağlar.',
    },
  ],
};
