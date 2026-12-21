export default {
  id: 11,
  number: '11',
  label: 'RİSKLER & SOC',
  title: 'Riskler, Önbellek ve SoC',
  subtitle: 'Veri ve dal tehlikeleri, ileri besleme, önbellek hiyerarşisi ve donanım-yazılım birlikte tasarımı.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Veri Tehlikeleri',
      narration: `Pipeline'da komutlar üst üste binerken bir sonraki komut, henüz geri yazılmamış bir yazmacı okumak isteyebilir. Buna okuma sonrası yazma tehlikesi, yani RAW denir. Örneğin bir toplama komutunun x1'e yazdığı sonucu hemen ardından gelen çıkarma komutu kullanacaksa, x1 hâlâ eski değerini taşıyor olabilir. İleri besleme yoksa pipeline, sonuç yazmaç dosyasına yazılana kadar beklemek zorunda kalır ve araya iki balon çevrim eklenir. Savaş sonrası yazma ve yazma sonrası yazma tehlikeleri sıralı işlemcilerde genellikle sorun olmaz. Asıl mücadele, veriyi üreten aşamadan tüketecek aşamaya en kısa yoldan ulaştırmaktır. Bazı mimarilerde bu görevleri derleyiciye bırakmak için gecikme yuvaları tanımlanır; RISC-V bunu donanımın çözmesini tercih eder.`,
    },
    {
      id: 'ch11-s2',
      title: 'İleri Besleme ve Durdurma',
      narration: `İleri besleme birimi, yürütme aşamasındaki ALU girişlerine giden yolda bir çoklayıcı ekler. Üretilen sonuç yürütme bellek ya da bellek yazma yazmacında hazırsa, yazmaç dosyasını beklemeden doğrudan ALU'ya yönlendirilir. Böylece ardışık ALU komutları ek çevrim harcamadan çalışır. Ancak yükleme komutunun sonucu ancak bellek aşamasının sonunda çıkar; hemen sonraki komut bunu kullanamaz. Tehlike algılama birimi bu durumda program sayacını ve getirme-kod çözme yazmacını bir çevrim dondurur, yürütme aşamasına kabarcık ekler. Tek çevrimlik bu ceza, yükleme-kullanma bağımlılığının pratik maliyetidir; derleyici de komutları yeniden sıralayarak bu cezayı azaltabilir. İleri besleme yollarının doğru seçilmesi, hem hız hem de doğruluk için kritik bir tasarım kararıdır.`,
    },
    {
      id: 'ch11-s3',
      title: 'Dal Tehlikesi ve Tahmin',
      narration: `Koşullu bir dal komutunun sonucu kesinleşene kadar pipeline, yanlış yoldan getirilmiş komutlarla doludur. Dal yönü yanlış tahmin edilmişse bu komutlar iptal edilir ve doğru hedeften yeniden getirme yapılır. İki bitlik doyuran sayaç, her dal için zayıf ve güçlü olarak tutulan bir tahmin durumu tutar; iki kez üst üste yanılırsa ancak o zaman yön değiştirir. Bu yüzden döngülerde çok yüksek isabet oranı sağlar. Dalları kod çözme aşamasında çözmek cezayı aza indirir; hedef önbelleği ise hedef adresi önceden sağlar. RISC-V'de ayrı koşul kodu kaydı yoktur; karşılaştırma ve dal tek komutta birleşir. Dal tahmininin başarısı, işlemcinin gerçek program üzerindeki başarımını tek başına büyük ölçüde değiştirebilir.`,
    },
    {
      id: 'ch11-s4',
      title: 'Önbellek: Hızın Gizli Katmanı',
      narration: `İşlemci her veri erişiminde yavaş dış belleğe gitseydi saat hızı anlamsız kalırdı. Önbellek, yakın zamanda kullanılan veri ve komutları küçük ve hızlı bir bellekte tutar. Bellek otuz iki baytlık bloklar, yani satırlar hâlinde taşınır; adres etiket, küme indeksi ve satır içi ofset alanlarına bölünür. Doğrudan eşlemeli önbellekte her adres tek bir yere gidebilir; iki yollu küme ilişkisel önbellekte aynı indekse iki satır sığar ve çakışma azalır. İsabet birkaç çevrim, ıskalama ise elli ila yüz çevrim sürebilir. Ortalama bellek erişim süresi, isabet süresi artı ıskalama oranı çarpı ıskalama cezasıyla hesaplanır. Yazma politikası ve değiştirme algoritması da başarımı etkiler; yazılımın erişim deseni ise önbelleğin kaderini belirler.`,
    },
    {
      id: 'ch11-s5',
      title: 'Soft-Core SoC: Donanım + Yazılım',
      narration: `Sonunda bütün parçaları bir araya getiriyoruz. FPGA üzerine yerleştirilen yumuşak çekirdek bir işlemci; PicoRV32, VexRiscv ya da MicroBlaze gibi hazır bir tasarımla kurulabilir. Çevresinde blok RAM'de kod ve veri belleği, bir zamanlayıcı, GPIO, UART ve SPI gibi çevre birimleri bulunur. Hepsi ortak bir veri yolu standardıyla, örneğin AXI-Lite ya da Wishbone ile bağlanır. Yazılım derlenip makine koduna çevrilir ve bellek başlangıç dosyasına yazılır. Bir çevre birimi eklemek için Verilog modülü yazıp adres haritasına ekler, sürücüsünü de C dilinde yazarsınız. Donanım ile yazılımı birlikte tasarlamak, FPGA'in en güçlü yanıdır. Böylece aynı FPGA kartı üzerinde hem özel hızlandırıcı hem de onu yöneten yazılım birlikte geliştirilip sınanabilir.`,
    },
  ],
  quiz: [
    {
      q: 'Pipeline’da yükleme (lw) komutundan hemen sonra o yüklenen değeri kullanan bir ALU komutu gelirse ne olur?',
      options: [
        'İleri besleme tek başına yeterlidir, hiç bekleme olmaz',
        'Tehlike birimi bir çevrimlik durdurma (bubble) ekler',
        'Pipeline tamamen boşaltılır ve program baştan çalışır',
        'Yükleme komutu iptal edilir',
      ],
      answer: 1,
      explain: 'Yükleme verisi MEM aşaması sonunda hazır olur; bir sonraki komutun EX aşamasına yetişmediği için bir çevrimlik kabarcık eklenir (load-use hazard).',
    },
    {
      q: 'Ortalama bellek erişim süresi (AMAT) formülü hangisidir?',
      options: [
        'AMAT = isabet süresi + ıskalama oranı × ıskalama cezası',
        'AMAT = ıskalama oranı × isabet süresi',
        'AMAT = isabet süresi × ıskalama cezası',
        'AMAT = ıskalama cezası / isabet oranı',
      ],
      answer: 0,
      explain: 'Örneğin isabet 1 çevrim, ıskalama oranı %5 ve ıskalama cezası 50 çevrim ise AMAT = 1 + 0,05 × 50 = 3,5 çevrim olur.',
    },
  ],
};
