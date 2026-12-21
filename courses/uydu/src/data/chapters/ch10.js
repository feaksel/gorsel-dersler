export default {
  id: 10,
  number: '10',
  label: 'GNSS',
  title: 'GNSS ve Konumlama',
  subtitle: 'Dört uydu, dört mesafe, tek çözüm: 20.200 kilometre öteden santimetre hassasiyetine.',
  accent: '#6ee7a8',
  accent2: '#5ad7e8',
  lab: 'gnss',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Trilaterasyon: Dört Küre, Tek Nokta',
      narration: `Bir GPS alıcısı aslında çok basit bir geometri sorusu çözer: bilinen konumlardaki uydulara olan uzaklıklarım neyse, bunların kesiştiği nokta benim konumumdur. Her uydu, sinyalini tam olarak bilinen bir zamanda ve kodla yayar; alıcı sinyalin varış zamanını ölçer ve ışık hızıyla çarparak sözde menzili bulur. Ancak alıcının saati ucuz bir kuvars osilatördür ve uyduların atomik saatleriyle senkron değildir. Bu ortak saat hatası, yani saat sapması, dördüncü bir bilinmeyen olarak denklemlere girer. Üç uydu iki boyutlu konumu ve zamanı belirlemeye çalışırken, dördüncü uydu dört bilinmeyenli dört denklemi çözülebilir kılar. Dört kürenin yüzeyi uzayda tek bir noktada kesişir; alıcı bu kesişimi sayısal yineleme yöntemleriyle saniyenin kesirleri içinde çözer.`,
    },
    {
      id: 'ch10-s2',
      title: 'Kod ve Taşıyıcı: Zamanı Ölçmek',
      narration: `GPS sinyali iki katmanlı bir ölçüm sunar. Kod katmanında uydu, saniyede bir milyon yirmi üç bin çipten oluşan ve her uyduya özgü bir C/A kodu yayar; bir çipin havadaki uzunluğu yaklaşık iki yüz doksan üç metredir. Alıcı yerel kodunun kopyasını kaydırarak en yüksek korelasyon tepesini bulur ve sinyalin gecikmesini ölçer. Taşıyıcı katmanında ise 1575,42 megahertzlik L1 dalgasının fazı izlenir; dalga boyu yalnızca on dokuz santimetredir ve faz ölçümü milimetre mertebesinde gürültü sağlar. Taşıyıcı fazının başlangıç belirsizliğini çözmek için RTK gibi teknikler kullanılır. Böylece kod sağlam bir mutlak konum, taşıyıcı ise yüksek hassasiyet verir. İki ölçüm birlikte kullanılarak hem ilk konum kilidi hem de yüksek hassasiyetli izleme elde edilir.`,
    },
    {
      id: 'ch10-s3',
      title: 'Yörünge Geometrisi ve DOP',
      narration: `Uyduların gökyüzündeki dağılımı, konum hatasının yönüne ve büyüklüğüne doğrudan etki eder. Hepsi aynı yönde kümelenmiş dört uydudan oluşan bir geometri, ölçüm gürültüsünü büyütür; gökyüzüne geniş yayılmış uydular ise hatayı küçültür. Bu etkiyi ölçmenin yolu DOP, yani seyreltme faktörüdür. Geometri matrisinin tersinden hesaplanan HDOP yatay, VDOP dikey, PDOP üç boyutlu konum ve TDOP zaman belirsizliğini büyütme katsayısıdır. DOP değeri bire yakınsa geometri mükemmeldir; beşin üzeri zayıf, onun üzeri kötü kabul edilir. Alıcılar düşük DOP’lu uyduları seçer ve yüksek DOP uyarısı verir. Bugünkü GPS, 55 derece eğimli altı yörünge düzleminde yirmi dörtten fazla uyduyla sürekli iyi bir geometri sağlar. Alıcı, yükselti açısı düşük uyduların gürültülü ölçümlerini ayıklar.`,
    },
    {
      id: 'ch10-s4',
      title: 'Hata Kaynakları: İyonosferden Çoklu Yola',
      narration: `Sözde menzil ölçümleri birkaç hata kaynağıyla kirlenir. İyonosferdeki serbest elektronlar radyo sinyalini geciktirir; bu gecikme gündüz ve güneş lekesi etkinliğine göre değişir ve çift frekansla büyük ölçüde giderilebilir. Troposferdeki su buharı da birkaç metre ek gecikme yaratır ve modellerle düzeltilir. Binalar, zemin ve sudan yansıyan sinyaller çoklu yol hatasına yol açar; alıcı anteni bu yansımaları bastıracak biçimde tasarlanır. Uydu saati ve yörünge kestirim hataları ise yayımlanan düzeltmelerle azaltılır. SBAS gibi bölgesel düzeltme sistemleri metre altı, RTK ve PPP gibi teknikler ise santimetreden birkaç desimetreye kadar doğruluk sağlar. Düzeltme teknikleri farklı altyapı gerektirir: SBAS uydu tabanlıdır, RTK yerel bir referans istasyonu ister, PPP ise küresel modeller ve hassas yörünge ürünleriyle çalışır.`,
    },
  ],
  quiz: [
    {
      q: 'GNSS konum çözümü için neden en az dört uyduya ihtiyaç vardır?',
      options: [
        'Üç uydu yalnızca yüksekliği verir, yatay konumu veremez.',
        'Alıcının ucuz saatinin uydu saatlerine göre bilinmeyen sapması üç konum koordinatına ek dördüncü bilinmeyen olarak girer; dört ölçüm dört denklemi çözer.',
        'Dördüncü uydu yalnızca yedeklik içindir; üç uyduyla da her zaman kesin konum bulunur.',
        'Her uydu yalnızca bir koordinatı ölçer: x, y, z ve zaman ayrı ayrı uydulardan gelir.',
      ],
      answer: 1,
      explain: 'Bilinmeyenler x, y, z ve alıcı saat sapması b’dir (4 bilinmeyen). Her uydu bir sözde menzil denklemi verir: ρ_i = ||r_i − r|| + c·b. En az dört uydu dört denklemi çözerek konumu ve saat sapmasını bulmayı sağlar; fazla uydular en küçük kareler ile doğruluğu artırır.',
    },
    {
      q: 'PDOP (Position Dilution of Precision) değeri 12 ise ne söylenebilir?',
      options: [
        'Uyduların gökyüzündeki geometrisi çok iyi; hata küçülür.',
        'Geometri kötüdür; aynı ölçüm gürültüsü konum hatasını yaklaşık 12 kat büyütür.',
        'Uyduların pil ömrü 12 saattir.',
        'Konum hatası her zaman tam 12 metredir.',
      ],
      answer: 1,
      explain: 'DOP, ölçüm gürültüsünün konum hatasına büyütme katsayısıdır: σ_konum ≈ PDOP × σ_ölçüm. PDOP 1 civarı ideal, 5 üzeri zayıf, 10 üzeri kötü kabul edilir; 12 kötü geometriye işaret eder, ancak tek başına metre cinsinden hatayı vermez.',
    },
  ],
};
