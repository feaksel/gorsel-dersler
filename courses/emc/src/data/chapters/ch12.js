export default {
  id: 12,
  number: '12',
  label: 'SAHA & KURALLAR',
  title: 'Saha Vakaları ve Tasarım Kuralları',
  subtitle: 'Öğretici vaka analizleri, yirmi altın tasarım kuralı, topraklama ve ekranlama kontrol listeleri; tasarım gözden geçirme kapıları.',
  accent: '#ff6b6b',
  accent2: '#ffd166',
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Vaka 1: Anahtarlamalı Güç Kaynağı',
      narration: `Temsili bir saha vakasıyla başlayalım: bir anahtarlamalı güç kaynağı, otuz ile iki yüz otuz megahertz arasında sınıf B ışıma limitlerini aşıyor. Ölçümde tepeler anahtarlama frekansının harmoniklerine denk geliyor ve akım pensi kabloda belirgin bir ortak mod akımı gösteriyor. Kaynak, transformatörün sargıları arasındaki parazitik kapasite üzerinden şasiye sıçrayan yüksek dv/dt gerilimidir. Önce anahtarlama kenarlarını yavaşlatan bir snubber eklenir, ardından transformatör sargıları ekranlanır ve şasiye bağlanır. Hattaki ortak mod şok bobini ile Y kapasiteleri tamamlar; kart yerleşiminde anahtarlama halkası küçültülür. Her adımda spektrum yeniden ölçülür ve kazanç desibel cinsinden kaydedilir.`,
    },
    {
      id: 'ch12-s2',
      title: 'Vaka 2: Motor Sürücüsü ve Uzun Kablo',
      narration: `İkinci vaka bir endüstriyel motor sürücüsü: uzun motor kablosu, çevredeki sensör kablolarına gürültü biniyor ve iletim emisyonu limitin üzerinde çıkıyor. İnverterin hızlı anahtarlaması, motor kablosunun ekranı ile şasi arasında yüksek frekanslı ortak mod akım sürüyor. Çözümde önce motor kablosu ekranlı seçiliyor ve ekran her iki uçta üç yüz altmış derece metal kelepçeyle topraklanıyor. Sürücü çıkışına ortak mod şok bobini ve gerekiyorsa dv/dt filtresi ekleniyor. Sensör kabloları güç kablosundan ayrılıyor ve zorunlu kesişmeler doksan derece yapılıyor. Bu örnek, kablajın tek başına bir filtre ve anten tasarımı olduğunu gösterir: doğru sonlandırılmış bir ekran, pahalı bir filtre değişiminden daha etkilidir. Motor kablosunun ekranlanması yetmezse sürücü çıkışına dv/dt filtresi eklemek gerilim değişim hızını düşürür, hem ışımayı hem de motor yalıtımındaki zorlanmayı azaltır.`,
    },
    {
      id: 'ch12-s3',
      title: 'Vaka 3: ESD ve Yıldırım Saha Arızası',
      narration: `Üçüncü vaka, kullanıcı erişimine açık bir portun elektrostatik deşarjla bozulmasıdır. Şema üzerinde TVS diyodu vardır; ama baskı devrede diyotun toprak bağlantısı konektörden uzakta ve ince bir izle şasiye gidiyordur. Bu uzun yol, darbe akımının yüksek frekanslı bileşenini yükseltir ve korunan entegreye geçit verir. Diyot konektöre taşınır, toprak dönüşü kısa ve geniş bir yüzeyle şasiye bağlanır, hatta bir seri direnç eklenir. Havacılık tarafında benzer senaryo yıldırımın endüklediği geçicilerle ortaya çıkar; DO-160G yirmi ikinci bölüm kablo demeti ve pin enjeksiyonu testleriyle bu dayanımı sınar. Koruma zinciri kaba, orta ve hassas elemanların koordinasyonuyla kurulur.`,
    },
    {
      id: 'ch12-s4',
      title: 'Yirmi Kural ve Kontrol Listesi',
      narration: `Şimdi yirmi kurala sıkıştıralım. EMC'yi mimari aşamasında planlayın; dönüş yolunu her zaman bilin; döngü alanını küçültün; referans düzlemini kesintisiz tutun; hızlı izleri kısa ve düzlem üzerinde yürütün; 3W kuralını uygulayın; decoupling halkasını küçük tutun; saatleri kenardan ve konektörden uzaklaştırın; sonlandırma ile kenarları yavaşlatın; konektörleri kenara koyun. Ekranı üç yüz altmış derece sonlandırın; kabloları ayırın ve dik kesiştirin; ekranı sinyal dönüşü olarak kullanmayın; çift burgu ve ortak mod şok kullanın; ferriti hedef frekansa göre seçin; filtreyi kutu girişine koyun; giriş ve çıkış kablolarını ayırın; şasiyi geniş ve kısa şeritlerle bağlayın; ESD korumasını konektöre yakın kurun; ve altı desibel marjla ön uyumluluk ölçün. Bu yirmi kuralı bir poster gibi duvara asmak yetmez; her tasarım gözden geçirmesinde kontrol listesiyle maddeleri tek tek işaretlemek ve ölçümle doğrulamak gerekir.`,
    },
  ],
  quiz: [
    {
      q: 'Uzun bir motor kablosundan kaynaklanan ortak mod emisyonu azaltmak için en etkili ilk adım aşağıdakilerden hangisidir?',
      options: [
        'Motor kablosunu daha uzun yapmak',
        'Ekranlı motor kablosunu her iki uçta 360° metal kelepçeyle şasiye bağlamak ve ortak mod/dv/dt filtrelemeyi doğru yere koymak',
        'Sensör kablolarını motor kablosuna sararak demetlemek',
        'Sürücünün topraklama bağlantısını sökmek',
      ],
      answer: 1,
      explain: 'Uzun motor kablosu hızlı anahtarlama kenarlarıyla ortak mod akım taşır. Ekranın her iki uçta 360° sonlandırılması dönüş yolunu kapatır; sürücü çıkışına eklenen ortak mod bobini veya dv/dt filtresi kalan akımı sınırlar. Kabloyu demetlemek kuplajı artırır.',
    },
    {
      q: 'EMC tasarımına ne zaman başlanmalıdır?',
      options: [
        'Sertifikasyon testi başarısız olunca, kart yeniden tasarlanırken',
        'Mimari ve şema aşamasında; kural ve kontrol listeleri her tasarım gözden geçirmesinde uygulanarak',
        'Yalnızca seri üretim başladıktan sonra',
        'Yalnızca ürün etiketi hazırlanırken',
      ],
      answer: 1,
      explain: 'Katman yığını, dönüş yolları, kablaj ve filtre yerleşimi gibi kararların çoğu mimari aşamada alınır. Sonradan yapılan düzeltmeler hem pahalıdır hem de çoğu zaman kozmetiktir; EMC bir tasarım gözden geçirme disiplinidir.',
    },
  ],
};
