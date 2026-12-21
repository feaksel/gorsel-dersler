export default {
  id: 12,
  number: '12',
  label: 'VAKA ÇALIŞMASI',
  title: 'Vaka: Bir Kartın Sertifikasyonu',
  subtitle: 'Temsilî bir uçuş kontrol kartının gereksinimden onaya uzanan uçtan uca yolculuğu.',
  accent: '#f6b64e',
  accent2: '#7ee0b8',
  lab: 'traceability',
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Görev Tanımı ve DAL',
      narration: `Şimdi öğrendiklerimizi temsilî bir vakada birleştirelim. Hayalî bir uçak programında yunuslama ekseninde tutum koruma ve komut takibi yapan bir uçuş kontrol kartı geliştiriyoruz. Kart, sensör verilerini işleyip aktüatör komutları üretiyor; içinde bir işlemci yazılımı ve bir FPGA giriş-çıkış denetleyicisi var. Fonksiyonel tehlike değerlendirmesinde, bu fonksiyonun kontrolsüz kaybının “tehlikeli” arıza etkisi yarattığı belirleniyor. Uçak seviyesinde FDAL B atanıyor; mimari ve bağımsızlık analizi sonucunda kartın yazılım ve donanım kalemleri için IDAL B seviyesi seçiliyor. Bu seviye; DO-178C’de altmış dokuz hedefin on sekizinin bağımsız doğrulanmasını, DO-254’te ise Level B tasarım güvencesi hedeflerini gündeme getiriyor. Artık plan ailesini bu hedefe göre kuracağız.`,
    },
    {
      id: 'ch12-s2',
      title: 'Gereksinimlerden Mimariye',
      narration: `Sistem mühendisliği ekibi, uçak seviyesindeki gereksinimleri kart seviyesine indiriyor. Yüksek seviye gereksinimler; yunuslama açısı komutunu, sensör geçerlilik denetimini, aktüatör limitlerini ve arıza durumunda güvenli çıkış davranışını tanımlıyor. Aşağı seviye gereksinimler ise filtre katsayıları, zamanlama pencereleri, FPGA içindeki seri veri yolu protokolü ve bellek haritası gibi ayrıntıları içeriyor. Kartın arayüz kontrol dokümanı; güç, ARINC 429 hatları, ayrık giriş-çıkışlar ve aktüatör komut arayüzünü sabitliyor. Donanım ve yazılım arasındaki sınır bilinçli olarak çiziliyor: FPGA yalnızca deterministik giriş-çıkış ve zamanlama yapar, kontrol yasası yazılımda çalışır. Türetilmiş gereksinimler sistem seviyesine geri bildirilir. Böylece mimari, hem güvenlik hedeflerini hem de doğrulama stratejisini taşıyabilir hâle gelir.`,
    },
    {
      id: 'ch12-s3',
      title: 'Kanıt Üretimi: Yazılım ve Donanım',
      narration: `Geliştirme ekibi planlara göre ilerliyor: yazılımda PSAC ve beş temel plan, donanımda PHAC ve doğrulama planı yürürlükte. Gereksinim incelemeleri, tasarım analizleri, birim ve entegrasyon testleri, yapısal kapsama analizi ve bağımsız doğrulama adım adım tamamlanıyor. FPGA için sentez sonrası simülasyon, eşdeğerlik kontrolü ve hedef kart üzerinde testler yapılıyor; kullanılan IP bloklarının uygunluğu belgeleniyor. Kart, DO-160G kapsamında sıcaklık, titreşim, güç kalitesi, EMI ve yıldırım endüktif geçici testlerine giriyor. Kablaj, EWIS ayrım ve tanımlama kurallarına göre tasarlanıyor; kullanılan hazır bileşenler için TSO veya ETSO kanıtları toplanıyor. İzlenebilirlik matrisi her gereksinimi koda ve teste bağlarken, problem raporları düzeltmeleri ve regresyon testlerini kaydediyor. Kanıt dosyası böylece tek tek belgelerden değil, birbirini destekleyen bir sistemden oluşuyor.`,
    },
    {
      id: 'ch12-s4',
      title: 'Denetim ve Onay',
      narration: `Sıra otorite incelemesinde. Otorite ekip, planlama aşamasında planları ve araç stratejisini, geliştirme aşamasında gereksinim ve tasarım süreçlerini, doğrulama aşamasında testleri ve kapsama analizini, son aşamada ise uygunluk özetini ve konfigürasyon kayıtlarını inceliyor. Bulgular problem raporlarına dönüşüyor; her biri düzeltilip kapatılıyor. Yazılım uygunluk özeti ve donanım uygunluk özeti, hedeflerin nasıl karşılandığını ve varsa kalan konuları açıklıyor. Kartın uçağa kurulumu için arayüz, soğutma, güç ve kablaj uyumluluğu gösterilerek tip tasarımı değişikliği onaylanıyor. Uçağın bireysel uçuşa elverişlilik belgesi ise bu onaylı tasarım ve bakım durumu üzerine düzenleniyor. Görselde bir onay mührü gibi görünen bu belge, aslında yıllar süren mühendislik kararlarının ve kanıtlarının özetidir.`,
    },
    {
      id: 'ch12-s5',
      title: 'Sizden Sonra: Yaşayan Güvence',
      narration: `Sertifikasyon uçak hizmete girdiğinde bitmez. Kartın sahada gösterdiği davranışlar izlenir, bakım programı EWIS denetimlerini ve kart sağlık kontrollerini içerir, değişiklikler yeniden etki analizine tabi tutulur. Bir yazılım güncellemesi veya FPGA yapılandırma değişikliği, aynı kanıt zincirinin yeniden kurulmasını gerektirir. Bu ders boyunca gördüğünüz araçlar birbirinden bağımsız konular değildi: güvenlik hedefleri seviyeleri, seviyeler kanıt derinliğini, kanıt ise nihai onayı belirledi. Öğrendiklerinizi laboratuvarlarda uygulayarak pekiştirin: DAL belirleyin, yaşam döngüsü kapılarını açın, çevre profili seçin, izlenebilirlik matrisini onarın ve EWIS denetimi yapın. Unutmayın: bu içerik eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Yolculuk sizinle devam ediyor.`,
    },
  ],
  quiz: [
    {
      q: 'Temsilî vakada “tehlikeli” arıza etkisine sahip bir fonksiyon için FDAL ve tipik kalem seviyesi hangisidir?',
      options: ['FDAL A / IDAL C', 'FDAL B / IDAL B (mimari ve bağımsızlık gerekçesiyle)', 'FDAL D / IDAL A', 'FDAL E / IDAL E'],
      answer: 1,
      explain: 'ARP4754A’da tehlikeli arıza etkisi FDAL B’ye karşılık gelir; mimari ve bağımsızlık analizi sonucunda kalem seviyesi IDAL B olarak atanır. Bu durumda DO-178C Seviye B (69 hedefin 18’i bağımsız) uygulanır.',
    },
    {
      q: 'Kartın uçağa kurulumu onaylandıktan sonra yapılan bir yazılım güncellemesi için hangisi beklenir?',
      options: [
        'Eski test sonuçları hiç değişmeden geçerli kalır; yeni sürüm aynı işlevi görmektedir.',
        'Değişiklik etki analizi, güncellenmiş gereksinim-kod-test izlenebilirliği, regresyon testleri ve güncellenmiş konfigürasyon/uygunluk kayıtlarıyla yeniden onay veya onay tadilatı gerekir.',
        'Yalnızca kullanım kılavuzunun kapak sayfası güncellenir.',
        'Sertifikasyon dosyası arşivlendiği için hiçbir kayıt güncellenmez.',
      ],
      answer: 1,
      explain: 'Sertifikasyon yaşam döngüsü boyunca sürer. Her değişiklik; etki analizi, doğrulama/regresyon kanıtları, konfigürasyon yönetimi ve gerekli durumlarda otorite onayı gerektirir. Aksi hâlde onaylı konfigürasyonla uçan ürün arasındaki bağ kopar.',
    },
  ],
};
