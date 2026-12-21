export default {
  id: 6,
  number: '06',
  label: 'VERILOG',
  title: 'HDL: Sentezlenebilir Verilog',
  subtitle: 'Modül, always_ff, always_comb, parametre ve testbench: donanımı tarif eden dilin kuralları.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Modül: Donanımın Tanımı',
      narration: `Donanım tanımlama dili yazılım değildir; satırlar sırayla çalışan komutlar değil, aynı anda var olan yapılar tarif eder. En küçük birim modüldür: giriş ve çıkış portları, içindeki teller, yazmaçlar ve mantık blokları. Örneğin bir sayaç modülü saat, sıfırlama ve etkinleştirme girişleri alır; parametreyle genişliği değiştirilebilen bir çıkış üretir. Modülün içindeki her atama, sentez aracı için bir donanım parçasına karşılık gelir. Bir modül başka modüllerin içine örneklenerek hiyerarşik sistemler kurulur. İyi kod, hem insanın okuyabileceği hem de sentezcinin doğrudan kapıya çevirebileceği koddur. Port yönleri input, output ve isteğe bağlı inout olarak açıkça belirtilir; her port bir fiziksel bağlantıdır. Modül adı ve port listesi, sistemin en üst seviyeden okunabilen sözleşmesidir.`,
    },
    {
      id: 'ch06-s2',
      title: 'always_ff ve always_comb',
      narration: `Sentezlenebilir Verilog'un iki temel kalıbı vardır. always_ff bloğu saat kenarında tetiklenir; içindeki eşitlik işareti flip-flop oluşturur ve blok içinde bağlantısal olmayan atama, yani non-blocking atama kullanılır. always_comb bloğu ise girişlerden herhangi biri değiştiğinde çalışır; içindeki bloklayan atamalar bir LUT bulutu üretir. Birleşimsel blokta bir değişkene bütün yollarda değer atamazsanız sentezci "saklamalı" bir devre, yani istenmeyen bir mandal çıkarır. Sıfırlama senkron ya da asenkron seçilebilir; ancak her zaman aynı kalıbı kullanmak ve kodun niyetini açık yazmak gerekir. Kurallar basittir, fakat bu disiplin bütün projenin okunabilirliğini belirler. İyi kodda bir yazmaç yalnızca tek bir always_ff bloğunda sürülür; iki bloktan sürmek birden çok sürücü hatasıdır.`,
    },
    {
      id: 'ch06-s3',
      title: 'Sentezlenebilir Alt Küme',
      narration: `Verilog'un tamamı silikona dönüşmez. Modüller, tel ve mantık vektörleri, parametreler, statik sınırlı for döngüleri, if ve case yapıları, assign ve iki always kalıbı sentezlenebilir. Buna karşılık bekleme geciktirmeleri, ekrana yazdırma, başlangıç blokları, gerçek sayılar, dinamik diziler ve rastgele sayı üreticileri genellikle donanıma dönüşmez; bunlar simülasyon ve testbench içindir. Sentezci bir yapıyı kabul etmiyorsa ya da beklenmedik mandal ve kombinasyon döngüsü üretiyorsa, sorun çoğu zaman bu ayrımı karıştırmaktan kaynaklanır. Kodu yazarken kendinize hep şunu sorun: bu satır hangi kabloya ya da hangi flip-flopa karşılık geliyor? Sentez aracı bu nedenle her zaman kullanılan hedefin kılavuzundaki desteklenen yapı listesini esas alır.`,
    },
    {
      id: 'ch06-s4',
      title: 'Parametre ve Generate',
      narration: `Sabitleri kodun içine gömmek yerine parametre kullanmak, aynı modülü farklı genişlik ve derinliklerde yeniden kullanmayı sağlar. Örneğin sekiz bit yerine on altı bit bir toplayıcı istediğinizde yalnızca parametre değerini değiştirirsiniz. Generate döngüsü ise kodu yazarken tekrar etmek zorunda kalmadan donanımı çoğaltır: genvar ile döndürülen her adım, elaborasyon sırasında ayrı bir kapı ya da kayıtçı örneği üretir. Böylece bit dilimli toplayıcılar, kaydırmalı yazmaç dizileri ve bellek örnekleri kısa ve hatasız tanımlanır. Parametreler sentez aşamasında sabitlenir; bu yüzden koşullar derleme zamanında bilinir ve donanımda ekstra seçici maliyet oluşturmaz. Aynı parametrelerle farklı örnekler oluşturmak da generate blokları sayesinde kısa ve okunur kalır.`,
    },
    {
      id: 'ch06-s5',
      title: 'Testbench ve İlk Benzetim',
      narration: `Yazdığınız modülün doğru çalıştığını görmek için onu bir testbench içine yerleştirirsiniz. Testbench'in portları yoktur; bir modül gibi sentezlenmez. İçinde saat üreten bir always bloğu, sıfırlama dizisini uygulayan bir görev, giriş sinyallerini süren atamalar ve çıkışları izleyen kontroller bulunur. Örneğimize yüz megahertzlik bir saat verir, sıfırlamayı bırakır ve etkinleştirmeyi açtığımızda sayaç her kenarda bir artmalıdır. Benzetim çalıştırıcısı dalga formunu kaydeder; artık sinyallerin zaman içindeki davranışını gerçek bir osiloskoptaki gibi okuyabiliriz. İlk benzetimde sayaç sıfırdan on beşe kadar sayıp başa döner. Testbench kendi başına bir modül gibi yazılır ama sentezlenmek üzere tasarlanmaz; yalnızca simülatörde çalışır.`,
    },
  ],
  quiz: [
    {
      q: 'Birleşimsel always bloğunda bazı girdi birleşimlerinde bir değişkene değer atanmazsa sentez aracı ne yapar?',
      options: [
        'Derleme hatası verip durur',
        'Değişkeni otomatik olarak sıfıra bağlar',
        'İstenmeyen bir mandal (latch) çıkarır',
        'Kodu otomatik olarak saatli flip-flopa çevirir',
      ],
      answer: 2,
      explain: 'Eksik atama, değişkenin önceki değerini korumasını gerektirir; bu da hafıza, yani mandal (latch) demektir. Birleşimsel blokta varsayılan atama vererek bu önlenir.',
    },
    {
      q: 'Generate for döngüsü sentez sırasında ne üretir?',
      options: [
        'Çalışma zamanında sırayla yürütülen yazılım döngüsü',
        'Elaborasyonda açılan, her adım için ayrı donanım örneği',
        'Yalnızca testbench’te kullanılan rastgele uyaranlar',
        'Otomatik olarak yerleştirme ve yönlendirme sonucu',
      ],
      answer: 1,
      explain: 'Generate, derleme/elaborasyon sırasında statik olarak açılır ve her genvar adımı için ayrı bir donanım örneği oluşturur; çalışma zamanında döngü yoktur.',
    },
  ],
};
