export default {
  id: 1,
  number: '01',
  label: 'DÜZENLEYİCİ ÇERÇEVE',
  title: 'Havacılık Düzenleyici Çerçeve',
  subtitle: 'ICAO standartları, FAA ve EASA kuralları, SHGM uygulamaları ve onay türleri.',
  accent: '#c9b27a',
  accent2: '#7fb8ff',
  lab: null,
  scenes: [
    {
      id: 'ch01-s1',
      title: 'ICAO ve Chicago Sözleşmesi',
      narration: `Modern havacılık hukukunun temeli, bin dokuz yüz kırk dörtte imzalanan Chicago Sözleşmesi ile atıldı. Bu sözleşmeyle Uluslararası Sivil Havacılık Örgütü, yani ICAO doğdu. ICAO doğrudan uçak sertifikası vermez; üye ülkelerin uygulayacağı asgari standartları ve önerilen uygulamaları Ekler halinde yayımlar. Uçuşa elverişlilikle ilgili temel metin Sekizinci Ek’tir. Her ülke kendi sivil havacılık otoritesini kurar ve bu standartları ulusal mevzuatına aktarır. Böylece bir yolcu uçağının tasarımı, üretimi ve bakımı ortak bir güvenlik diline bağlanır. Ekler doğrudan bağlayıcı kanun değildir; ancak ülkeler arasındaki karşılıklı tanıma ve ticaretin ortak zemini oldukları için ulusal kuralların neredeyse tamamı buradan beslenir. ABD’de FAA, Avrupa’da EASA, Türkiye’de SHGM bu çerçevenin başlıca uygulayıcılarıdır. Şimdi bu otoritelerin araçlarını ve onay türlerini tek tek tanıyalım.`,
    },
    {
      id: 'ch01-s2',
      title: 'FAA ve 14 CFR',
      narration: `Amerika Birleşik Devletleri’nde Federal Havacılık İdaresi, yani FAA, elli sekizde kabul edilen Federal Havacılık Kanunu’yla kuruldu. FAA’nın kuralları Federal Düzenlemeler Kanunu’nun on dördüncü başlığında, kısaca on dört CFR’de yer alır. Yirmi birinci kısım sertifikasyon süreçlerini, yirmi üç ve yirmi beşinci kısımlar uçak tasarım standartlarını, otuz üç ve otuz beşinci kısımlar motor ve pervane standartlarını düzenler. Tip sertifikası, ek tip sertifikası, teknik standart emri ve üretim onayları bu çerçevede verilir. FAA, uyumluluğun gösterilmesi için danışma genelgeleri yayımlar ve yetkilendirilmiş mühendisler ile onaylı kuruluşlar üzerinden denetim yapar. Danışma genelgesi bir kural değil, kuralı karşılamanın kabul edilmiş bir yolunu anlatır; farklı bir yöntem de gerekçelendirilerek önerilebilir. Kuralı bilmek, hangi onayın hangi kapıdan geçtiğini anlamanın ilk adımıdır.`,
    },
    {
      id: 'ch01-s3',
      title: 'EASA, CS ve Part-21',
      narration: `Avrupa’da Avrupa Birliği Havacılık Güvenliği Ajansı, yani EASA, Köln merkezli olarak bin iki yüz ikide kuruldu ve eski ortak havacılık otoritelerinin görevlerini devraldı. EASA’nın tasarım süreçleri, yedi yüz kırk sekiz bölü iki bin on iki sayılı tüzüğün eki olan Part-21 içinde tanımlanır. Tasarım onay kuruluşları, üretim kuruluşları, ek tip sertifikaları ve Avrupa teknik standart emri yetkilendirmeleri bu bölümde düzenlenir. Uçaklar için sertifikasyon şartnameleri, yani CS-23 ve CS-25 gibi belgeler kabul edilebilir uyumluluk yöntemleriyle desteklenir. EASA ile FAA arasındaki ikili havacılık güvenliği anlaşmaları, bir tarafın onaylarının diğerinde tanınmasını kolaylaştırır. Bu uyum, küresel tedarik zincirinde tek bir tasarımın iki pazarda da onaylanmasını mümkün kılar.`,
    },
    {
      id: 'ch01-s4',
      title: 'SHGM ve Onay Türleri',
      narration: `Türkiye’de Sivil Havacılık Genel Müdürlüğü, yani SHGM, Ulaştırma ve Altyapı Bakanlığı’na bağlı olarak sivil havacılığı düzenler ve denetler. SHGM, ICAO standartlarıyla uyumlu ve Avrupa mevzuatıyla büyük ölçüde harmonize edilmiş kendi yönetmeliklerini uygular; tasarım ve sertifikasyon işlemleri SHY-21 gibi düzenlemelerle yürütülür. Şimdi onay ailelerini ayıralım: tip sertifikası bir uçak modelinin tasarımını onaylar; ek tip sertifikası mevcut tasarımda yapılan büyük değişikliği onaylar; teknik standart emri belirli bir cihazın asgari performansını onaylar; uçuşa elverişlilik belgesi ise tek bir uçağın uçabileceğini gösterir. Bu belgeler birbirinin yerine geçmez. Örneğin onaylı bir cihazı uçağa takmak, kurulumun uygunluğunu kendiliğinden kanıtlamaz. Doğru onay yolunu seçmek, projenin ilk planlama kararıdır ve sonraki tüm kanıt setini belirler.`,
    },
  ],
  quiz: [
    {
      q: 'ICAO’nun havacılık sertifikasyonundaki rolü için hangisi doğrudur?',
      options: [
        'Her üye ülke adına doğrudan tip sertifikası ve uçuşa elverişlilik belgesi düzenler.',
        'Üye ülkeler için asgari standartları ve önerilen uygulamaları Ekler halinde yayımlar; onaylama yetkisi ulusal otoritelerdedir.',
        'Yalnızca havaalanı işletmeciliği kurallarını belirler, uçuşa elverişlilikle ilgilenmez.',
        'Ulusal otoritelerin yerine geçerek bakım denetimlerini yürütür.',
      ],
      answer: 1,
      explain: 'ICAO, Chicago Sözleşmesi’ne dayanan standart ve önerilen uygulamaları (SARPs) hazırlar; sertifika ve denetim yetkisi FAA, EASA, SHGM gibi ulusal/uluslararası otoritelerdedir.',
    },
    {
      q: 'Bir uçak modelinde koltuk düzenini ve kokpit aviyoniklerini kapsamlı biçimde değiştirmek isteyen bir tasarım kuruluşu öncelikle hangi onaya başvurmalıdır?',
      options: [
        'Tek bir uçağın uçuşa elverişlilik belgesine',
        'Ek tip sertifikası (STC) veya mevcut tip sertifikasında büyük değişiklik onayına',
        'Yalnızca bir TSO etiketine',
        'Üretim sertifikasına',
      ],
      answer: 1,
      explain: 'Tip tasarımında yapılan ve havacılık güvenliğini etkileyebilecek büyük değişiklikler ek tip sertifikası (STC) veya tip sertifikası tadilatı gerektirir. TSO bir cihazın asgari performansıdır, kurulumu tek başına onaylamaz.',
    },
  ],
};
