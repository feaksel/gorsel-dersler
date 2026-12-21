export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Elektronik Harp Nedir?',
  subtitle: 'Spektrumun görünmez altyapısında bilgi toplamak, engellemek ve korumak üzerine bir harita.',
  accent: '#ff5d73',
  accent2: '#ffb347',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Spektrumda Bir Mücadele',
      narration: `Elektromanyetik spektrum görünmez bir altyapıdır: telefonlarımız, uçak seyrüseferi, uydu konumlandırma, hava radarı ve hastane cihazları aynı ortamı paylaşır. Elektronik harp, bu ortamda bilgi toplamak, karşı tarafın kullanımını engellemek veya kendi kullanımımızı korumak için elektromanyetik enerjiyi kullanma sanatı ve bilimidir. Yalnızca savaş alanına ait bir konu değildir; spektrumun nasıl paylaşıldığını anlamak, kesintisiz iletişim ve seyrüsefer güvenliği için de gereklidir. Bir hastanenin kablosuz izleme sistemi ile bir radar aynı fizik yasalarına tabidir. Bu derste yalnızca açık literatürü, temel denklemleri ve eğitim amaçlı modelleri ele alacağız; operasyonel ayrıntılara ve gerçek sistem parametrelerine girmeyeceğiz. Bu yaklaşım, dersi hem güncel hem de hukuki ve etik açıdan güvenli tutar.`,
    },
    {
      id: 'ch00-s2',
      title: 'ES · EA · EP Üçlüsü',
      narration: `Elektronik harp üç temel görev etrafında düzenlenir. Elektronik destek, ESM ya da ES, pasif dinlemeyle yayılan sinyalleri algılar, sınıflandırır ve yönünü belirler. Elektronik taarruz, EA ya da ECM, gürültü, aldatma veya hedefe yönelik enerjiyle düşman sensörlerini ve bağlantılarını bozmayı amaçlar. Elektronik koruma ise EP ya da ECCM, karıştırmaya ve aldatmaya karşı radar ile haberleşme sistemlerini güçlendirir. Bu üç dal birbirini besler: iyi dinleme olmadan etkili taarruz, iyi koruma olmadan da sürdürülebilir görev olmaz. Örneğin bir radar ikaz alıcısı tehdidi tanımlar, karıştırıcı onu baskılar, frekans atlama ise kendi radarımızı korur. Şimdi bu üçlüyü spektrum üzerinde canlı olarak izleyelim. Üçü birlikte düşünüldüğünde elektronik harp bir sistem disiplini haline gelir.`,
    },
    {
      id: 'ch00-s3',
      title: 'Bir Asırlık Sinyal Savaşı',
      narration: `Bu mücadelenin kısa bir tarihi vardır. Bin dokuz yüz otuz beşte Watson-Watt'ın ekibi, uçakları radyo dalgasıyla uzaktan görmeyi gösterdi ve Chain Home zinciri doğdu. İkinci Dünya Savaşı'nda operatörler ekran başında düşman uçaklarını izlerken, karşı taraf da bu ekranları kör etmenin yollarını aradı; chaff, yani Window, ve ilk karıştırıcılar böyle ortaya çıktı. Savaş sonrası dönemde radar ikaz alıcıları kokpitlere girdi, sayısal bellekler aldatmayı keskinleştirdi ve faz dizili antenler hüzme şekillendirmeyi mümkün kıldı. Bugün bilişsel elektronik harp ve yazılım tanımlı radyolar konuşuluyor. Bu ders boyunca bu yüz yıllık zinciri, denklemler ve kavramlar üzerinden adım adım çözeceğiz. Her dönüm noktasında yeni bir sensör, yeni bir karşı önlem doğurdu.`,
    },
  ],
  quiz: [
    {
      q: 'Elektronik harbin üç temel görev dalı hangi seçenekte doğru verilmiştir?',
      options: [
        'ES (elektronik destek), EA (elektronik taarruz), EP (elektronik koruma)',
        'AM (genlik modülasyonu), FM (frekans modülasyonu), PM (faz modülasyonu)',
        'TDOA, FDOA, AOA',
        'Chaff, flare, decoy',
      ],
      answer: 0,
      explain: 'Elektronik harp; dinleme/istihbarat (ES/ESM), engelleme/aldatma (EA/ECM) ve koruma (EP/ECCM) dallarından oluşur. Diğer seçenekler modülasyon türleri, konum bulma yöntemleri ve pasif önlemlerdir.',
    },
    {
      q: 'Aşağıdakilerden hangisi elektronik harbin sivil yaşamdaki önemini en iyi açıklar?',
      options: [
        'Yalnızca savaş uçaklarında kullanılan bir teknoloji olması',
        'GNSS, havacılık haberleşmesi ve acil servis telsizleri gibi ortak spektrum hizmetlerinin girişimden etkilenebilmesi',
        'Elektronik harp cihazlarının yalnızca laboratuvarda çalışması',
        'Spektrumun yalnızca askeri kullanıcılara ayrılmış olması',
      ],
      answer: 1,
      explain: 'Spektrum paylaşılan bir kaynaktır. Konumlandırma, seyrüsefer ve acil iletişim aynı elektromanyetik ortamı kullanır; zararlı girişim sivil güvenliği doğrudan etkiler.',
    },
  ],
};
