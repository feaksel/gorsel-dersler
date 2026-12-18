export default {
  id: 0,
  number: '00',
  label: 'GİRİŞ',
  title: 'Gömülü Sistem Nedir?',
  subtitle: 'Enerji verildiği an başlayan hikâye: görünmeyen bilgisayarların dünyasına ilk adım.',
  accent: '#ff7d9c',
  accent2: '#ffb347',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Enerji Verildiği An',
      narration: `Kartın güç pinine üç virgül üç volt geldiği an, dünyanın en küçük bilgisayarlarından biri uyanır. Önce besleme gerilimi yükselir, reset hattı bırakılır ve Cortex-M çekirdeği vektör tablosunun ilk iki kelimesini okur: başlangıç yığın işaretçisi ve reset vektörü. Program sayacı, Flash bellekteki reset işleyicisine atlar; startup kodu veri bölümünü kopyalar, sıfırlanmış belleği temizler ve main fonksiyonunu çağırır. Ekranda, klavyede ve işletim sisteminde hiçbir iz yoktur; buna rağmen saniyede yüz seksen milyon çevrimlik bir zamanlama, bir LED'i yakmak için sabırsızca beklemektedir. Bu ilk an, tüm gömülü yazılımın kaderini belirleyen sessiz ve kusursuz bir devir teslimdir; tek bir yanlış adres bile kartı sessiz bırakır.`,
    },
    {
      id: 'ch00-s2',
      title: 'Mikrodenetleyici mi, Bilgisayar mı?',
      narration: `Masaüstü bilgisayarımızda ayrı bir işlemci, harici bellek ve genişletme yuvaları vardır. Mikrodenetleyicide ise işlemci çekirdeği, Flash program belleği, SRAM, saat üniteleri ve çevre birimleri tek bir yongada birleşir. Bu bütünleşme yalnızca maliyeti ve kart alanını küçültmez; gecikmeyi de öngörülebilir kılar. Bir motor kontrol döngüsünün tam zamanında koşması, kesmenin her seferinde aynı çevrim sayısında yanıt vermesi gerekir. Bilgisayar hızla doğru sonuç ararken, gömülü sistem doğru sonucu tam zamanında üretmek zorundadır. Bu yüzden gömülü mühendisliği, donanım ile yazılımın aynı masada tasarlandığı bir disiplin olarak düşünmeliyiz. Ayrıca bir gömülü mühendis, kod yazmaya başlamadan önce kartın saatini, bellek haritasını ve pinlerini tanımak zorundadır.`,
    },
    {
      id: 'ch00-s3',
      title: 'Gömülü Dünyanın Haritası',
      narration: `Gömülü sistemler etrafımızdaki her şeyin içinde saklıdır: çamaşır makinesinin motorunda, akıllı kartın güvenlik çipinde, endüstriyel robot kolunda, insansız hava aracının uçuş kontrolcüsünde ve otomobilin fren sisteminde. Ortak noktaları, sınırlı bellek ve enerjiyle gerçek zamanlı bir görevi güvenle yerine getirmektir. Bir görevin gerçek zamanlı sayılması, hızlı olmasına değil, son teslim süresine her koşulda uymasına bağlıdır. Bu derste Apollo'nun yönlendirme bilgisayarından bugünün Cortex-M mikrodenetleyicilerine, kayıt seviyesinden FreeRTOS'a uzanan zinciri adım adım kuracağız. Her bölüm, bir sonraki tuğlanın temeli olacak. Her uygulamada güvenilirlik, hız kadar önemlidir; çünkü bu cihazlar çoğu zaman insan müdahalesi olmadan yıllarca çalışır.`,
    },
  ],
  quiz: [
    {
      q: 'Cortex-M çekirdeği enerji verildikten sonra ilk olarak hangi iki değeri vektör tablosundan okur?',
      options: [
        'Saat frekansı ve ADC kalibrasyonu',
        'Başlangıç yığın işaretçisi (MSP) ve reset vektörü',
        'UART baud hızı ve GPIO yön ayarı',
        'Flash sayfa boyutu ve DMA kanalı',
      ],
      answer: 1,
      explain: 'Vektör tablosunun ilk kelimesi başlangıç ana yığın işaretçisini (MSP), ikinci kelimesi Reset_Handler adresini taşır. Çekirdek bu adresten yürütmeye başlar.',
    },
    {
      q: 'Bir sistemin "gerçek zamanlı" olması neyi ifade eder?',
      options: [
        'İşlemcisinin saniyede en az bir milyar çevrim yapmasını',
        'Üzerinde mutlaka bir işletim sistemi çalışmasını',
        'Sonuçların her koşulda belirlenen son teslim süresi (deadline) içinde üretilmesini',
        'Yalnızca pil ile çalışmasını',
      ],
      answer: 2,
      explain: 'Gerçek zamanlılık hız değil, zamanlama garantisidir: doğru sonuç, son teslim süresinden önce üretilmelidir. Geç kalan doğru sonuç, kontrol sistemlerinde yanlış sonuç kadar zararlıdır.',
    },
  ],
};
