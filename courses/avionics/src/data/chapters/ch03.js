export default {
  id: 3,
  number: '03',
  label: 'BAĞLANTI',
  title: 'Konnektörün Anatomisi',
  subtitle: 'MIL-DTL-38999’dan Micro-D’ye: bir konnektörün kabuğu, inserti, kontakları, contası ve kutuplaması.',
  accent: '#f472b6',
  accent2: '#5ad7e8',
  lab: 'connector',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Neden Konnektör?',
      narration: `Kablolar kalıcı olarak lehimlenebilir ya da krimp edilebilir; ama bir uçağı monte etmek, bir aviyonik üniteyi değiştirmek veya bir test cihazını bağlamak için ayrılabilir bağlantı gerekir. Konnektör, iki kablo demetini ya da bir kablo ile bir ekipmanı mekanik olarak kilitleyen, elektriksel teması düşük dirençle sürdüren ve gerektiğinde ayrılabilen bir arayüzdür. Bu yüzden basit bir parça değil; kilitlenme, sızdırmazlık, ekran sürekliliği, kutuplama, titreşim ve hata güvenliği gibi pek çok işlevi birlikte taşıyan bir sistem bileşenidir. Havacılıkta dairesel konnektörler, dikdörtgen D-sub ve Micro-D aileleri, koaksiyel ve fiber optik konnektörler en sık karşılaşacağımız gruplardır.`,
    },
    {
      id: 'ch03-s2',
      title: 'MIL-DTL-38999: Dört Seri',
      narration: `MIL-DTL-38999, havacılık ve savunmada en yaygın kullanılan yüksek güvenilirlikli dairesel konnektör ailesidir. Dört serisi vardır: Seri bir ve iki süngü kilitlidir; Seri üç, üç başlangıçlı dişli, kendinden kilitlemeli kavrama halkasıyla titreşime karşı çok daha güvenlidir ve en yaygın tercihtir; Seri dört ise çeyrek tur sürmeli kilit kullanır. Seri üçün önemli bir özelliği scoop-proof olmasıdır: dişi ve erkek konnektör yanlış açıyla yaklaşsa bile kontak pimleri birbirine çarpmadan önce gövde yönlendirir. Kabuk boyutu, insert düzeni ve anahtar konumu birlikte konnektörün kimliğini belirler. Örneğin on yedi ebadı bir kabukta yirmi altı adet yirmi numara kontak taşıyan bir düzen, on yedi yirmi altı koduyla anılır.`,
    },
    {
      id: 'ch03-s3',
      title: 'Anatomiden İçeri',
      narration: `Bir üç sekiz dokuz doksan dokuz konnektörü dışarıdan bakınca tek bir metal silindir gibi görünür; oysa içinde katmanlar vardır. En dışta kabuk ve kavrama halkası, içinde yalıtkan insert, insert içinde pin veya soket kontaklar, kontakları yerinde tutan metal tırnaklar, arka tarafta tellerin geçtiği kauçuk conta ve iki konnektör yüz yüze geldiğinde sızdırmazlığı sağlayan arayüz contası bulunur. Arka kapak ise yalnızca kapatmaz; ekranı gövdeye bağlar, kabloyu mekanik olarak destekler ve ortama karşı korur. Kontaklar renk kodlu yerleştirme ve çıkarma aletleriyle takılır; yanlış alet tırnağı ezer ve kontak geri çekilerek kesintiye yol açar. Bu yüzden konnektör montajı, doğru alet ve doğrulanmış işlem olmadan yapılamaz.`,
    },
    {
      id: 'ch03-s4',
      title: 'Kodlama, Kutuplama ve Seçim',
      narration: `Bir konnektör ailesini seçmek, yalnızca kontak sayısını eşleştirmek değildir. Önce ortam belirleyicidir: sızdırmazlık, titreşim, sıcaklık ve sıvı teması hangi sınıfı gerektiriyor? Sonra sinyal türü gelir: güç, düşük seviyeli analog, yüksek hızlı diferansiyel, koaksiyel veya fiber. Kontak yoğunluğu, akım taşıma kapasitesi, kabuk boyutu ve arka kapak seçenekleri buna göre daralır. Yanlış eşleşmeyi önlemek için anahtar konumu, farklı kutuplama ve renk kodları kullanılır. Örneğin iki benzer konnektörü aynı panele takarken farklı anahtar konumları seçmek, bakım sırasında yanlış takmayı neredeyse imkânsız hale getirir. İyi seçim, en küçük ya da en çok kontaklı olan değil; göreve en uygun dengeli olandır.`,
    },
  ],
  quiz: [
    {
      q: 'MIL-DTL-38999 Seri III’ü öne çıkaran kilit ve kontak koruma özelliği hangisidir?',
      options: [
        'Süngü kilit ve düz kontak yüzeyi',
        'Üç başlangıçlı dişli kendinden kilitlemeli kavrama ve scoop-proof gövde',
        'Çeyrek tur sürmeli kilit ve plastik kabuk',
        'Kilit olmadan yalnızca sürtünmeli geçme',
      ],
      answer: 1,
      explain: 'Seri III, üç başlangıçlı dişli kendinden kilitlemeli kavrama ve scoop-proof yapı sayesinde yüksek titreşimli ortamlarda tercih edilir. Seri I/II süngü, Seri IV ise sürmeli kilit kullanır.',
    },
    {
      q: 'Aynı kabuk boyutunda iki farklı konnektörün yanlışlıkla birbirine takılmasını en etkili biçimde ne engeller?',
      options: [
        'Kablo rengini değiştirmek',
        'Farklı anahtar konumu / kutuplama seçmek',
        'Konnektörü daha parlak bir metalle kaplamak',
        'Kontak sayısını aynı tutmak',
      ],
      answer: 1,
      explain: 'Anahtar/anahtar yuvası konumları (normal N ve alternatif A, B, C… konumları) mekanik bir kodlama sağlar. Renk etiketi yardımcıdır ama tek başına yanlış eşleşmeyi fiziksel olarak engellemez.',
    },
  ],
};
