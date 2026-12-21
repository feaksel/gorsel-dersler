export default {
  id: 8,
  number: '08',
  label: 'TDOA · FDOA · AOA',
  title: 'Konum Bulma ve Hedefleme',
  subtitle: 'Geliş açısı, interferometri, varış zamanı ve frekans farkıyla pasif konumlandırma.',
  accent: '#ff7a59',
  accent2: '#6ee7a8',
  lab: 'tdoa',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'AOA ve İnterferometri',
      narration: `Pasif sistemler bir yayıcının yerini önce yönünden bulmaya çalışır. AOA, yani geliş açısı, anten dizisi veya yön bulucu antenlerle ölçülür. İnterferometri, aralarında belirli bir mesafe bulunan iki antene gelen dalganın faz farkını ölçer. Faz farkı, geliş açısının sinüsü ve antenler arası mesafenin dalga boyuna oranıyla ilişkilidir. Antenler birbirine yakınsa geniş açı belirsizliği olmadan ölçüm yapılabilir ama açı çözünürlüğü düşer; aralarındaki mesafe büyüdükçe çözünürlük artar, ancak faz belirsizliği yani birden fazla çözüm ortaya çıkar. Bu ikilem, çok kısa tabanlı ve uzun tabanlı interferometrelerin birlikte kullanılmasıyla aşılır. AOA tek başına yön verir; kesin konum için birden fazla ölçüm gerekir. Birden çok sensörün yön çizgileri kesiştirilerek konum kestirilir.`,
    },
    {
      id: 'ch08-s2',
      title: 'TDOA: Varış Zamanı Farkı',
      narration: `Varış zamanı farkı, yani TDOA, bir yayıcının sinyalinin farklı sensörlere ulaşma süreleri arasındaki farkı ölçer. İki sensör arasındaki zaman farkını ışık hızıyla çarpınca yol farkı elde edilir. Sabit bir yol farkına sahip noktaların geometrisi bir hiperboldür; bu yüzden iki sensör tek bir eğri verir, üçüncü sensör eklenince hiperboller kesişerek konumu belirler. Bu yöntemin ana zorluğu sensörlerin saatlerinin çok hassas senkronize olmasıdır; bir nanosaniyelik hata yaklaşık otuz santimetre yol farkına karşılık gelir. Sensörlerin birbirine göre kötü yerleştiği geometrilerde belirsizlik elipsi büyür. GDOP diye adlandırılan geometrik seyreltme, ölçüm hatasının konuma nasıl büyüdüğünü anlatır. İyi geometri, aynı ölçüm hatasıyla çok daha küçük bir elips üretir.`,
    },
    {
      id: 'ch08-s3',
      title: 'FDOA ve Birleşik Konumlandırma',
      narration: `FDOA, farklı sensörlerde ölçülen Doppler frekans kaymaları arasındaki farktır. Yayıcı hareket ediyorsa veya sensörler hareketliyse, her sensörün gördüğü radyal hız farklı olur; bu fark frekansa ve geometriye bağlıdır. On gigahertzlik bir sinyalde saniyede on metre radyal hız farkı yaklaşık üç yüz otuz hertz kayma demektir. TDOA ve FDOA ölçümleri birleştirildiğinde tek başına hiperbollerin bıraktığı belirsizlik azalır ve konum kestirimi keskinleşir. Hangi ölçümün ne kadar güvenilir olduğu, hata varyansları ve sensör geometrisiyle belirlenir. Sonuç, haritada bir nokta değil, bir güven elipsidir. Bu elipsi küçültmek için daha iyi sensör yerleşimi, daha uzun gözlem süresi ve daha düşük ölçüm gürültüsü gerekir.`,
    },
    {
      id: 'ch08-s4',
      title: 'Konumdan Hedefe: ESM\'in Rolü',
      narration: `Konum bulma, pasif istihbaratın son adımı değildir; karar sürecine girdi sağlar. Bir ESM sistemi tespit ettiği yayıcının türünü, yönünü ve mümkünse konumunu çıkarır; sonra bu bilgiyi görev planlayıcılarının ortak resmine ekler. Birden çok platformun ölçümleri birleştirildiğinde kapsama alanı büyür, belirsizlik azalır. Ancak pasif konumlandırmanın sınırları vardır: yayıcı yayın yapmayı keserse iz kaybolur, çok yollu yansıma yanlış sonuç verir ve gecikmeli sinyaller hiperbolleri bozar. Bu yüzden modern sistemler aktif sensörlerle pasif ölçümleri karşılaştırarak güvenilirlik artırır. Açık literatürde bu zincir, sensörden karar vericiye uzanan bir veri kaynağı olarak anlatılır; burada da onunla sınırlı kalıyoruz. Bu ortak resim, karar vericinin zamanında ve doğru soru sormasını sağlar.`,
    },
  ],
  quiz: [
    {
      q: 'İki boyutlu düzlemde TDOA ile tek bir yayıcının konumunu belirlemek için neden en az üç sensör gerekir?',
      options: [
        'İki sensör yalnızca bir hiperbol (sabit yol farkı eğrisi) verir; üçüncü sensörün hiperbolü kesişerek konumu belirler',
        'İki sensör hiçbir zaman zaman farkı ölçemez',
        'Sensör sayısı arttıkça dalga boyu küçülür',
        'Üç sensör olmadan sinyal yayılmaz',
      ],
      answer: 0,
      explain: 'Her sensör çifti bir varış zamanı farkı ve dolayısıyla bir hiperbol verir. İki sensörle sonsuz noktadan oluşan bir eğri elde edilir; üçüncü sensör ikinci bir hiperbol ekleyerek kesişim noktasını belirler. Dördüncü ve sonraki sensörler fazlalık (overdetermined) çözüm ve hata azaltma sağlar.',
    },
    {
      q: 'TDOA ölçümünde sensör saatleri arasında 1 nanosaniyelik bir senkronizasyon hatası, yaklaşık ne kadar yol farkı hatasına karşılık gelir?',
      options: [
        'Yaklaşık 3 milimetre',
        'Yaklaşık 30 santimetre',
        'Yaklaşık 30 metre',
        'Yaklaşık 3 kilometre',
      ],
      answer: 1,
      explain: 'Yol farkı = c·Δt = (3×10⁸ m/s)·(1×10⁻⁹ s) = 0,3 m = 30 cm. Bu yüzden TDOA sistemlerinde çok kararlı saat senkronizasyonu (ör. GNSS ortak zamanı) kritik önemdedir.',
    },
  ],
};
