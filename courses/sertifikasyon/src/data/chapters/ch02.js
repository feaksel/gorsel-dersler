export default {
  id: 2,
  number: '02',
  label: 'SİSTEM MÜHENDİSLİĞİ',
  title: 'Sistem Mühendisliği ve ARP4754A',
  subtitle: 'Gereksinim, mimari, doğrulama ve geliştirme güvencesi seviyeleri: kanıtın iskeleti.',
  accent: '#e8b86d',
  accent2: '#8ad6c8',
  lab: 'dal',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'V Modeli ve Yaşam Döngüsü',
      narration: `Havacılıkta bir sistemi geliştirmek, önce doğru soruyu tanımlayıp sonra bu sorunun cevabını katman katman inşa etmektir. SAE’nin ARP4754A rehberi, sivil uçak ve sistem geliştirmeyi bu disiplinle çerçeveler; yirmi üçte yayımlanan ARP4754B aynı yaklaşımı günceller. V modelinin sol kanadında uçak seviyesinden sistem seviyesine inen gereksinimler, mimari tahsisler ve kalem gereksinimleri yer alır. Sağ kanadında ise kalem doğrulaması, entegrasyon ve uçak seviyesi testleri yükselir. Alt noktada tasarım ve üretim vardır. Modelin her basamağında doğrulama ve doğrulama kriterleri tanımlanır; böylece bir üst seviyedeki iddia ile alt seviyedeki kanıt birbirine bağlanır. Geliştirme süreci tek yönlü bir şelale değil, geri bildirimlerle beslenen bir döngüdür. Bir gereksinim hatası en üstte yakalanırsa maliyeti küçük kalır; uçuş testinde ortaya çıkarsa tüm tasarımı sarsabilir.`,
    },
    {
      id: 'ch02-s2',
      title: 'Gereksinimler: Doğru Şeyi mi?',
      narration: `Gereksinim mühendisliğinin iki temel sorusu vardır: Doğru şeyi mi yapıyoruz ve şeyi doğru mu yapıyoruz? Birincisi doğrulamadır, yani gereksinimlerin gerçekten güvenli ve istenen davranışı tanımladığını göstermek; ikincisi doğrulamadır, yani tasarımın ve kodun bu gereksinimleri karşıladığını kanıtlamaktır. İyi bir gereksinim belirsizlikten uzak, ölçülebilir, tutarlı, izlenebilir ve doğrulanabilir olmalıdır. Geliştirme sırasında ortaya çıkan türetilmiş gereksinimler, yalnızca tasarımcının tercihi olarak kalamaz; sistem seviyesine geri bildirilir ve orada doğrulanır. Görselde bir gereksinimin uçak hedefinden alt kalemlere nasıl bölündüğünü ve geri izlenebilirlik oklarını canlı olarak izliyorsunuz. Bu iki yönlü bağ, denetim sırasında ilk sorulan sorudur: Hangi gereksinim nereden geldi ve hangi kanıtla doğrulandı? Bu soruya net cevap veremeyen bir proje, teknik olarak doğru olsa bile uyumluluğu gösteremez.`,
    },
    {
      id: 'ch02-s3',
      title: 'Geliştirme Güvencesi ve DAL',
      narration: `Bir arızanın uçak üzerindeki etkisi, o fonksiyonun ne kadar sıkı geliştirilmesi gerektiğini belirler. ARP4754A burada iki kavram getirir: fonksiyonel geliştirme güvencesi seviyesi ve kalem geliştirme güvencesi seviyesi. Uçak seviyesindeki fonksiyonlara atanan seviyeye FDAL, bunlardan sistem ve donanım-yazılım kalemlerine düşen seviyeye IDAL denir. Seviyeler A’dan E’ye gider; A felaket, E ise güvenlik etkisi olmayan arıza etkisini temsil eder. Mimari, yedeklilik ve bağımsızlık, seviyenin kalemler arasında nasıl paylaştırılacağını etkiler. Bir fonksiyonun tüm kalemleri aynı seviyeyi almak zorunda değildir; ancak seviyeyi düşüren her mimari iddia, ortak neden analiziyle kanıtlanmalıdır. DAL bir kod kalite notu değil, geliştirme güvencesinin ciddiyet düzeyidir. Aynı kavram yazılımda DO-178C’nin, donanımda DO-254’ün omurgasıdır.`,
    },
    {
      id: 'ch02-s4',
      title: 'İzlenebilirlik ve Arayüzler',
      narration: `Sistem mühendisliğinin görünmez tutkalı izlenebilirlik ve arayüz yönetimidir. Her uçak seviyesi gereksinim, hangi sistem gereksinimlerine; her sistem gereksinimi hangi donanım ve yazılım kalemlerine dönüştüğü kayıt altına alınır. Arayüz kontrol dokümanları; güç, veri yolu, zamanlama ve fiziksel bağlantıları tanımlar. Bir gereksinim değiştiğinde etki analizi yapılır: hangi tasarım, kod, test ve onay belgesi etkilenecek? Doğrulama sırasında rüzgâr tüneli, donanım döngüsü veya uçuş testi gibi farklı kanıt ortamları kullanılır; her ortamın sınırları ayrıca değerlendirilir ve simülasyon sonuçlarının gerçek donanımda geçerliliği gösterilir. İzlenebilirlik matrisi, bir denetçinin tek bakışta kopuk halkayı görmesini sağlar. Laboratuvarda bu matrisi kendiniz kuracak ve kopuk bağlantıları bulacaksınız.`,
    },
  ],
  quiz: [
    {
      q: 'ARP4754A’da “gereksinim doğrulaması” (validation) ile “doğrulama” (verification) arasındaki fark nedir?',
      options: [
        'Validation, kodun derlenmesini; verification, testlerin çalıştırılmasını ifade eder.',
        'Validation “doğru gereksinimleri mi tanımladık?” sorusunu; verification “gereksinimleri doğru uyguladık mı?” sorusunu yanıtlar.',
        'İkisi aynıdır; yalnızca farklı standartlarda farklı adlandırılır.',
        'Validation yalnızca donanım, verification yalnızca yazılım için kullanılır.',
      ],
      answer: 1,
      explain: 'Validation, gereksinimlerin ve hedeflerin doğruluğunu ve tamlığını; verification ise tasarım, kod ve entegre ürünün bu gereksinimleri karşıladığını gösterir.',
    },
    {
      q: 'Bir uçuş kontrol fonksiyonunun arızası “felaket” (catastrophic) etkisine yol açıyorsa, fonksiyon seviyesindeki geliştirme güvencesi seviyesi (FDAL) ve bunun yazılım kalemine yansıması için hangisi tipiktir?',
      options: [
        'FDAL E; yazılım DAL E',
        'FDAL D; yazılım DAL A',
        'FDAL A; yazılım kalemi için tipik olarak DAL A (mimari ve bağımsızlık gerekçeleriyle farklılaştırılmadıkça)',
        'FDAL B; yazılım için seviye atanmaz',
      ],
      answer: 2,
      explain: 'Felaket arıza etkisi FDAL A’ya karşılık gelir. Kalem seviyesinde IDAL, mimari ve bağımsızlık analizine göre atanır; tek kanallı kritik yazılım kalemi tipik olarak DAL A güvencesi gerektirir.',
    },
  ],
};
