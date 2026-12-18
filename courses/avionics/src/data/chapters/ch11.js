export default {
  id: 11,
  number: '11',
  label: 'KALİTE & TEST',
  title: 'Üretim, Test ve Uçuşa Hazırlık',
  subtitle: 'Atölye disiplini, test piramidi, ölçümle arıza avı ve uçuşa hazırlık kapısı.',
  accent: '#10b981',
  accent2: '#f59e0b',
  lab: 'acceptance',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Atölye: ESD, FOD, Takım Kontrolü',
      narration: `İyi bir harness, iyi bir atölyede doğar. Kablo yalıtımı ve elektronik bileşenler statik elektrikten zarar görebileceği için ESD korumalı çalışma alanları, bilek askıları ve topraklanmış masa yüzeyleri kullanılır. Yabancı cisim artıkları, yani FOD, en sinsi tehlikelerden biridir: kesilmiş bir tel ucu, yalıtım kırıntısı veya etiket parçası bir konnektöre ya da aviyoniğe kaçabilir. Bu yüzden kesme ve soyma işlemleri kontrollü yapılır, artıklar sayılır ve atılır, aletler iş sonunda sayılarak takım kontrolü sağlanır. Krimp aletleri, mastarlar, tork anahtarları ve ölçü aletleri kalibrasyon kayıtlarıyla izlenir. Operatörlerin ve denetçilerin eğitimi ve yetkinliği belgelenir. Ayrıca her malzeme lotu, her krimp işlemi ve her test sonucu kayıt altına alınır; çünkü izlenebilirlik olmadan güvenilirlik kanıtlanamaz.`,
    },
    {
      id: 'ch11-s2',
      title: 'Test Piramidi',
      narration: `Bir harness üretildikten sonra bir dizi testten geçer; her test farklı bir hata sınıfını yakalar. İlk aşamada görsel muayene ve işlem içi kontroller gelir: krimp kesiti, tel telleri, etiketler, torklar. Ardından süreklilik testi, her telin doğru pimden doğru pime gittiğini ve istenmeyen kısa devre olmadığını doğrular. İzolasyon direnci testi, iletkenler arasındaki ve gövdeye karşı yalıtımın yeterince yüksek direnç gösterdiğini ölçer. Dielektrik dayanım testi, yani hi-pot, yalıtımın belirlenen yüksek gerilime kısa süre dayandığını kanıtlar; ancak bu test hassas elektroniğe zarar verebileceği için devreye bağlı ekipmanlarda dikkatle uygulanır. Ekranın gövdeye bağlantısı, iki nokta arası direnç ölçümüyle; yüksek hızlı hatlar ise TDR, ekleme kaybı ve geri dönüş kaybı ölçümleriyle değerlendirilir. Her testin sınırı, ilgili ürün spesifikasyonunda ve test planında tanımlanır.`,
    },
    {
      id: 'ch11-s3',
      title: 'Ölçüm ve Arıza Avı',
      narration: `Arıza teşhisi, belirtiden kök nedene inen bir dedektiflik işidir. Tamamen açık bir devre genellikle kolay bulunur; zor olan, titreşimle ortaya çıkan kesintili temaslardır. Yüksek temas direnci, gevşek bir krimp, oksitlenmiş bir kontak veya hasarlı bir ek noktasına işaret eder. Toprağa kaçak ya da kısa devre, yalıtımın delindiği bir bölgeyi düşündürür. Ekran sürekliliği ölçülürken iki uç arasındaki çok düşük direnç değerleri, dört telli Kelvin ölçümüyle doğrulanır; sıradan iki telli bir multimetrenin test uçları bu düzeyde yanıltıcı olabilir. Zaman alanı reflektometresi, yani TDR, hatta gönderdiği darbenin yansımasını ölçerek empedans değişiminin kablo üzerindeki yerini yaklaşık olarak bulur. Arızalı hattı bulduktan sonra onarım, mutlaka onaylı veri, doğru malzeme ve tekrar test ile yapılır.`,
    },
    {
      id: 'ch11-s4',
      title: 'Uçuşa Hazırlık Kapısı',
      narration: `Bir harness sahaya çıkmadan önce son bir kapıdan geçer. Bu kapıda tasarım dokümanıyla üretilen ürünün aynı konfigürasyonda olduğu doğrulanır: parça numaraları, uzunluklar, etiketler, konnektör yönleri ve pim haritaları kontrol edilir. İlk üretimde veya önemli bir değişiklikten sonra ilk makale muayenesi, yani AS9102 kapsamında FAI, tüm tasarım özelliklerinin ölçülüp kaydedildiğini gösterir. Üretim kabul testi, süreklilik, izolasyon, dielektrik dayanım ve gerekli sinyal testlerini kapsar. Uçuş donanımı için özel olarak hazırlanan parçalar kırmızı etiket, ayrı paketleme ve koruma altında taşınır; uçuşa uygun olmayan parçalar açıkça ayrılır. Son olarak sertifika, malzeme izlenebilirlik kayıtları, test raporları ve sapma kayıtları tamamlanır. Uçuşa hazırlık, tek bir imza değil, tüm bu kanıtların eksiksiz olmasıdır.`,
    },
  ],
  quiz: [
    {
      q: 'Süreklilik testi ile izolasyon direnci testi arasındaki temel fark nedir?',
      options: [
        'İkisi de aynı şeyi ölçer, sadece adları farklıdır',
        'Süreklilik istenen iletken yollarının düşük dirençli olduğunu; izolasyon direnci ise ayrı iletkenler ve gövde arasındaki kaçağın yeterince yüksek dirençli olduğunu doğrular',
        'İzolasyon direnci yalnızca ekran bağlantısını ölçer',
        'Süreklilik testi yalnızca yüksek gerilim altında yapılır',
      ],
      answer: 1,
      explain: 'Süreklilik “istenen yol var mı, yeterince düşük dirençli mi?” sorusuna bakar. İzolasyon direnci ise “olması gereken yerde yalıtım yeterince iyi mi, istenmeyen kaçak var mı?” sorusunu yanıtlar.',
    },
    {
      q: 'AS9102 kapsamındaki İlk Makale Muayenesi (FAI) neyi doğrular?',
      options: [
        'Sadece ilk parçanın görünüşünü',
        'Üretim süreçlerinin tasarımda tanımlanan tüm özellikleri uygun biçimde üretebildiğini, ölçüm ve kayıtlarla',
        'Yalnızca malzeme maliyetini',
        'Test cihazının kalibrasyon tarihini',
      ],
      answer: 1,
      explain: 'FAI, ilk üretimden alınan temsili parça üzerinde tüm tasarım özelliklerinin ölçülüp belgelenmesini sağlar; sürecin tekrarlanabilir biçimde uygun ürün üretebildiğini gösterir.',
    },
  ],
};
