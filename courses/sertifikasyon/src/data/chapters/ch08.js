export default {
  id: 8,
  number: '08',
  label: 'KABLAJ VE EWIS',
  title: 'EWIS ve 14 CFR 25.1701',
  subtitle: 'Uçağın sinir sistemi olan elektrik kablajı: tasarım, ayrım, tanımlama, koruma ve bakım.',
  accent: '#f6b64e',
  accent2: '#b8d16a',
  lab: 'ewis',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'EWIS Nedir?',
      narration: `Uçağın sinir sistemi tek tek kablolardan değil, birbirine bağlı bir ağdan oluşur. İngilizcede elektrik kablaj ara bağlantı sistemi anlamına gelen EWIS kısaltması kullanılır; on dört CFR yirmi beş nokta bin yedi yüz bir bunu geniş bir tanımla tarif eder. Kablo, iletken, konnektör, bağlantı elemanı, kelepçe, koruma kılıfı, ek noktası, topraklama ve bunların arasındaki tüm bağlantılar bu sistemin parçasıdır. İki bin yedide yürürlüğe giren düzenleme, kablajı ayrı bir sistem olarak ele alınmasını zorunlu kıldı. Çünkü geçmişte kablo demetleri çoğu zaman diğer sistemlerin arkasında unutulan bir ayrıntı gibi görülmüş, yaşlanma ve sürtünme kaynaklı arızalar ciddi sonuçlar doğurmuştu. Artık EWIS tasarımın, üretimin ve bakımın ortak sorumluluğudur.`,
    },
    {
      id: 'ch08-s2',
      title: 'Tasarım Kuralları: Ayrım ve Emniyet',
      narration: `On dört CFR yirmi beşinci kısım H alt bölümü EWIS kurallarını yirmi beş nokta bin yedi yüz bir ile bin yedi yüz otuz üç arasında düzenler. Yirmi beş nokta bin yedi yüz üç, her EWIS bileşeninin işlevine uygun, emniyetli ve doğru kurulmuş olmasını ister. Yirmi beş nokta bin yedi yüz yedi sistem ayrımını, yirmi beş nokta bin yedi yüz dokuz ise sistem emniyetini düzenler: bir kablo demetinin arızası kritik bir sistemi etkilememelidir. Yakıt, hidrolik ve sıcak yüzeylerden fiziksel ayrım, yedekli kanalların farklı güzergâhlarda yürütülmesi, uygun bağlama ve topraklama bu kuralların özüdür. Diğer maddeler yangın koruması, devre koruma cihazları ve yanıcı sıvı güvenliğini düzenler. Ayrım, kâğıt üzerindeki bir çizgiden çok fiziksel bir güvenlik önlemidir.`,
    },
    {
      id: 'ch08-s3',
      title: 'Tanımlama, Bağlantı ve Bakım',
      narration: `İyi bir kablaj, arıza anında bulunabilen ve sökülebilen kablajdır. Yirmi beş nokta bin yedi yüz on bir her EWIS bileşeninin tanımlanmasını ister; böylece teknisyen doğru kabloyu, doğru konnektörü ve doğru yedek parçayı güvenle eşleştirebilir. Yirmi beş nokta bin yedi yüz on dokuz erişilebilirlik ve denetim kolaylığını düzenler. Yirmi beş nokta bin yedi yüz yirmi dokuz ise sürekli uçuşa elverişlilik talimatlarında EWIS denetim ve bakım programlarını zorunlu kılar. Uygulamada bükülme yarıçapı, kelepçe aralığı, koruma manşonu, gerilim giderme ve sürtünme koruması gibi ayrıntılar yaşlanmayı yavaşlatır. Görselde bir kablo demetinin hasar noktaları taranırken bu kuralların her birinin hangi riski azalttığını izleyeceksiniz. Tanımlama ve erişim olmadan bakım, tahmine dayanır.`,
    },
    {
      id: 'ch08-s4',
      title: 'EWIS Denetimi ve Saha',
      narration: `EWIS kuralları yalnızca yeni tasarımlar için değil, uçuştaki uçakların sürekli uçuşa elverişliliği için de önemlidir. Denetimlerde kablajın genel durumu, izolasyon aşınması, bağlantı sıkılığı, sıvı birikimi, yanıcı sıvı hatlarına yakınlık ve onarımların doğruluğu kontrol edilir. Bölgesel analiz, aynı bölgedeki birden çok sistemin ortak tehditlerini görünür kılar. Bir kablo demeti hasar gördüğünde, yalnızca o kabloyu değil, güzergâhın paylaştığı diğer sistemleri ve acil durum prosedürlerini de düşünmek gerekir. Kırk maddelik bir denetim listesi bu disiplini günlük işe çevirir. Laboratuvarda bu listenin kritik maddelerini işaretleyecek, açık kalan riskleri ve puanınızı göreceksiniz. Unutmayın: kablaj uçağın en çok ihmal edilen ama en yaygın yangın ve arıza kaynaklarından biridir.`,
    },
  ],
  quiz: [
    {
      q: '14 CFR 25.1701’e göre EWIS tanımına aşağıdakilerden hangisi dahildir?',
      options: [
        'Yalnızca akım taşıyan tek damarlı bakır kablolar',
        'Kablolar, konnektörler, kelepçeler, koruma kılıfları, ek noktaları, topraklama ve bunlar arasındaki bağlantılar dâhil tüm elektrik kablaj sistemleri',
        'Yalnızca kokpit göstergeleri',
        'Sadece motor ve yakıt sistemi kabloları',
      ],
      answer: 1,
      explain: 'EWIS tanımı geniştir: tel, kablaj cihazı, konnektör, bağlantı elemanı, kelepçe, koruma, ek, topraklama ve bunların kurulumunu kapsar. Amaç kablajı parçalar toplamı değil, bütünleşik bir sistem olarak ele almaktır.',
    },
    {
      q: 'Bir EWIS tasarımında yedekli iki veri yolu (kanal A ve kanal B) neden farklı güzergâhlarda yürütülmelidir?',
      options: [
        'Kablolama maliyetini artırmak için',
        'Ortak bir fiziksel hasar, sıcaklık, sıvı sızıntısı veya yangının iki kanalı aynı anda devre dışı bırakmasını önlemek için',
        'Bakım süresini kısaltmak için',
        'Radyo yayımını artırmak için',
      ],
      answer: 1,
      explain: 'Sistem ayrımı (25.1707) ve sistem emniyeti (25.1709) gerekleri, yedekli kanalların ortak tehlikelere karşı bağımsızlığını korumayı amaçlar. Aynı demetten geçen iki kanal tek bir kesme veya yangınla birlikte kaybedilebilir.',
    },
  ],
};
