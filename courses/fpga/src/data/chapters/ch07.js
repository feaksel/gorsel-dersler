export default {
  id: 7,
  number: '07',
  label: 'DOĞRULAMA',
  title: 'Simülasyon ve Doğrulama',
  subtitle: 'Testbench, dalga formu okuma, kendini denetleyen testler, kapsam ve formal yöntemler.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Testbench: Doğruluğun Aynası',
      narration: `Doğrulama, tasarımın yalnızca "derleniyor" olmasıyla değil, her koşulda doğru sonucu üretmesiyle ilgilidir. Testbench, tasarımı kullanıcı gibi çevreleyen bir simülasyon ortamıdır. Bir uyarıcı katmanı saat, sıfırlama ve veri işlemlerini üretir; bir izleyici çıkışları örnekler; bir karşılaştırıcı beklenen sonuçla gerçek sonucu tutar. Tasarımın kendisine dokunmaz, onu yalnızca dışarıdan sürer ve gözler. İyi bir testbench ölçeklenebilir olmalıdır: rastgele testler, köşe durumları ve hata enjeksiyonu eklenebilmelidir. Simülasyonda yakalanan bir hata, kart üzerinde saatler kaybettiren bir hatadan binlerce kat ucuzdur. Ayrıca testbench, tasarımın doğru olduğunu değil, test edilen koşullarda yanlış yapmadığını gösterir; bu ayrımı akılda tutmak gerekir.`,
    },
    {
      id: 'ch07-s2',
      title: 'Dalga Formu Okuma',
      narration: `Dalga formu, dijital devrenin zaman içindeki hikâyesidir. Saat dalgasının her yükselen kenarı bir kalp atışıdır; sinyallerin bu kenarlara göre nerede değiştiğini okumak gerekir. Bir istek sinyali saat kenarından önce kararlı olmalı, cevap ise belirli bir gecikmeden sonra gelmelidir. Veri yolu birden fazla bit taşıyorsa tek bir çizgi yerine zaman aralıklarıyla bölünen bir otobüs olarak çizilir. İmleçle ölçüm yaparken kurulum ihlaline, fazladan geçen çevrimlere ve yanlış anda örneklenen sinyallere dikkat edilir. Aşağıdaki sahnede bir istek ile onay arasındaki gecikme sayılıyor; uyuşmayan bir kenar kırmızıyla görünüyor. Ölçüm imleci iki kenar arasındaki süreyi doğrudan nanosaniye cinsinden gösterir. Bir sinyalin kırmızıya dönmesi ya da belirsiz değer alması çoğu zaman ihlalin ilk işaretidir.`,
    },
    {
      id: 'ch07-s3',
      title: 'Self-Checking ve Golden Model',
      narration: `Dalga formuna tek tek bakmak küçük devrelerde işe yarar; büyük tasarımlarda testlerin kendini denetlemesi gerekir. Bunun için altın model denilen, davranışı yüksek seviyeli bir dilde yazılmış bir referans kullanılır. Aynı rastgele uyaranlar hem altın modele hem de sentezlenebilir tasarıma uygulanır; bir skor tahtası çıkışları karşılaştırır. Uyuşmazlık olduğunda test durur ve zamansal iz, girişler ve beklenen değer raporlanır. Testin geçmesi için hata sayacının sıfır kalması ve beklenen işlem sayısına ulaşılması gerekir. Tohum değeri sabit tutularak aynı rastgele test her zaman tekrar üretilebilir. Hata mesajına tohum değerini eklemek, bulunan sorunun aynı koşullarla tekrar üretilmesini sağlar.`,
    },
    {
      id: 'ch07-s4',
      title: 'Kapsam ve Formal',
      narration: `Bir testin geçmesi, test edilen durumların hepsinin doğru olduğunu göstermez. Kapsam, hangi durumların gerçekten ziyaret edildiğini ölçer: komut tipleri, durum makinesinin her durumu, taşma ve sıfır gibi sınır değerleri ve bunların çapraz birleşimleri. Kapsam delikleri yeni kısıtlı rastgele testlerle kapatılır. Formal doğrulama ise simülasyonun aksine örnekleme yapmaz; matematiksel olarak bütün olası davranışları arar ve bir iddianın her zaman doğru olduğunu kanıtlamaya çalışır. Simülasyon hatanın varlığını gösterebilir; formal ise belirli bir derinliğe kadar hatanın yokluğunu gösterebilir. Kapsam yüzde yüze yaklaşsa bile kapsamın kendisi doğruluk kanıtı değildir; yalnızca hangi durumların sınandığını gösterir.`,
    },
  ],
  quiz: [
    {
      q: 'Kendini denetleyen (self-checking) testbench’in en önemli bileşeni nedir?',
      options: [
        'Yalnızca dalga formunu ekrana çizen görüntüleyici',
        'Beklenen çıktıyı üreten altın model ile DUT çıktısını karşılaştıran skor tahtası',
        'Sentez aracının alan raporu',
        'Kart üzerindeki LED’lerin fiziksel parlaklığı',
      ],
      answer: 1,
      explain: 'Self-checking testbench, uyaranı hem referans modele hem DUT’a uygular ve çıktıları otomatik karşılaştırır; testin geçip geçtiğini insan gözüne bırakmaz.',
    },
    {
      q: 'Formal doğrulamanın simülasyona göre temel farkı nedir?',
      options: [
        'Formal yalnızca kapı seviyesinde çalışır, RTL’yi anlamaz',
        'Formal, rastgele örnekler yerine bütün olası davranışları matematiksel olarak araştırır',
        'Formal doğrulama saat sinyali olmadan daima daha hızlıdır',
        'Formal yalnızca kapsam yüzdesini hesaplar',
      ],
      answer: 1,
      explain: 'Simülasyon sonlu sayıda uyaran dener; formal yöntemler tasarımın durum uzayını sembolik olarak keşfeder ve bir özelliğin (sınırlı derinlikte de olsa) her zaman sağlandığını kanıtlayabilir.',
    },
  ],
};
