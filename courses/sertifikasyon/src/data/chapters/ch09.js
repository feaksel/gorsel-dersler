export default {
  id: 9,
  number: '09',
  label: 'CİHAZ ONAYI',
  title: 'TSO, ETSO ve Cihaz Onayı',
  subtitle: 'Hazır aviyonik cihazların asgari performans standartları, yetkilendirmeleri ve kurulum onayından farkı.',
  accent: '#9fc6ff',
  accent2: '#f6b64e',
  lab: null,
  scenes: [
    {
      id: 'ch09-s1',
      title: 'TSO Nedir?',
      narration: `Her aviyonik cihaz sıfırdan bir uçak tip sertifikasıyla birlikte geliştirilmez. Radyo altimetre, transponder veya seyir göstergesi gibi pek çok cihaz, FAA’nın yayımladığı teknik standart emirlerine, yani TSO’lara göre tasarlanır. Bir TSO, belirli bir cihaz sınıfı için asgari performans standarttır; on dört CFR yirmi birinci kısım O alt bölümü yetkilendirme sürecini düzenler. Üretici, TSO yetkilendirmesi almak için tasarım uygunluğunu, üretim uygunluğunu ve sürekli uçuşa elverişlilik bilgilerini gösterir. Yabancı üreticiler için tasarım onay mektubu düzenlenebilir; bu bir üretim onayı değildir. TSO’lu cihazın üzerinde uygun işaretler bulunur. Ancak unutmayın: TSO onayı cihazın asgari performansını gösterir, uçağa takıldığında kurulumun güvenli olduğunu göstermez.`,
    },
    {
      id: 'ch09-s2',
      title: 'ETSO ve Avrupa Yolu',
      narration: `Avrupa’da FAA’nın TSO’suna karşılık gelen yapı Avrupa teknik standart emri, yani ETSO’dur. EASA, Part-21’in O alt bölümü kapsamında ETSO yetkilendirmesi düzenler; cihazların uyması gereken asgari performans şartnameleri CS-ETSO içinde numaralandırılmış ekler halinde yayımlanır. Başvuru sahibi tasarım, üretim ve kalifikasyon kanıtlarını sunar; üretici cihazın tasarım değişikliklerini sınıflandırır ve büyük değişiklikler için yeniden onay alır. Ürün üzerindeki ETSO işareti, cihazın adını veya tanımını ve ilgili ETSO numarasını taşır. FAA ile EASA arasındaki ikili anlaşmalar, bir tarafın TSO veya ETSO yetkilendirmesinin diğer tarafta kabulünü kolaylaştırır. Yine de her iki düzenleyici otoritenin kendi ek şartları ve kabul süreçleri olabilir; pazar hedefleri baştan planlanmalıdır.`,
    },
    {
      id: 'ch09-s3',
      title: 'Cihaz Kalifikasyonu ve Kullanım',
      narration: `Bir TSO, cihazın çevresel dayanımını ve yazılım-donanım güvencesini çoğu zaman ilgili standartlara atıfla belirler. Örneğin bir TSO; cihazın DO-160G çevre testlerinden geçmesini, yazılımı varsa DO-178C veya dengi bir güvence seviyesini, karmaşık donanımı varsa DO-254’ü karşılamasını isteyebilir. Bu atıflar TSO’nun ekinde ve ilgili performans şartnamesinde açıkça yazılır. Cihazın hava aracına kurulumu ise ayrı bir uyumluluk meselesidir: güç bütçesi, soğutma, arayüzler, elektromanyetik etkileşim, kablaj ve kokpit yerleşimi değerlendirilmelidir. Bu nedenle TSO’lu bir cihaz takmak tek başına uçağı onaylı yapmaz; kurulum genellikle tip sertifikası tadilatı veya ek tip sertifikası gerektirir. Görselde cihaz etiketleri ile kurulum onayı arasındaki farkı canlı olarak karşılaştırıyoruz.`,
    },
    {
      id: 'ch09-s4',
      title: 'Onay Ailesi: TC, STC, TSOA, PMA',
      narration: `Havacılık onaylarını bir aile gibi düşünün. Tip sertifikası bir uçak modelinin bütün tasarımını onaylar; ek tip sertifikası bu tasarımda yapılan büyük bir değişikliği kapsar. TSO yetkilendirmesi veya ETSO yetkilendirmesi tek bir cihazın asgari performansını onaylar; üretim sertifikası ise seri üretimin onaylı tasarıma uygun yapıldığını gösterir. Parça üretim onayı, onaylı bir tasarımın yerine kullanılabilecek yedek parça üretimini düzenler. Nihayet tek bir uçağa verilen uçuşa elverişlilik belgesi, o uçağın onaylı tasarıma ve bakım durumuna uygun olduğunu gösterir. Bir projede hangi onayların gerektiği, değişikliğin kapsamına ve ürünün yeni mi yoksa değiştirilmiş mi olduğuna bağlıdır. Bu ayrımı bilmek, doğru başvuru yolunu ve doğru kanıt setini seçmenizi sağlar.`,
    },
  ],
  quiz: [
    {
      q: 'Bir TSO veya ETSO yetkilendirmesinin kapsadığı şey için hangisi doğrudur?',
      options: [
        'Cihazın belirli bir uçak tipine kurulmasının güvenli olduğunu onaylar.',
        'Cihazın ilgili asgari performans standardını karşıladığını gösterir; hava aracına kurulum uyumluluğu ayrıca değerlendirilmelidir.',
        'Uçağın tip sertifikasının yerine geçer.',
        'Yalnızca cihazın fiyatını ve teslim süresini belirler.',
      ],
      answer: 1,
      explain: 'TSO/ETSO bir cihazın asgari performans standardına uygunluğunu belgeler. Kurulumun uçağa uygunluğu (güç, soğutma, arayüzler, EWIS, kokpit entegrasyonu) tip sertifikası değişikliği veya STC kapsamında ayrıca gösterilir.',
    },
    {
      q: 'Aşağıdaki onaylardan hangisi tek bir uçağın onaylı tasarıma ve bakım durumuna uygun olduğunu gösterir?',
      options: [
        'Tip sertifikası (TC)',
        'Teknik standart emri yetkilendirmesi (TSOA)',
        'Parça üretim onayı (PMA)',
        'Standart uçuşa elverişlilik belgesi (Certificate of Airworthiness)',
      ],
      answer: 3,
      explain: 'Uçuşa elverişlilik belgesi tek bir uçağın uçabilecek durumda olduğunu gösterir. Tip sertifikası tasarımı, TSOA cihazı, PMA yedek parçayı, üretim sertifikası ise üretim sistemini onaylar.',
    },
  ],
};
