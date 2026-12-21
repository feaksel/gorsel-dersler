export default {
  id: 4,
  number: '04',
  label: 'UYDU MİMARİSİ',
  title: 'Uydu Mimarisi',
  subtitle: 'Platform yükü taşır: güç üretir, yönünü bulur, ısıyı atar, komut dinler ve verisini işler.',
  accent: '#5ad7e8',
  accent2: '#6c8cff',
  lab: 'cubesat',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Platform ve Yük: Uydunun İki Yarısı',
      narration: `Her uydu iki büyük parçadan oluşur: platform ve yük. Yük, görevi yapan cihazdır; bir haberleşme uydusunda alıcı-verici zinciri ve antenler, bir gözlem uydusunda kamera veya radar, bir bilim uydusunda deney paketidir. Platform ise yükü taşıyan ve ona yaşam ortamı sağlayan altyapıdır: güç, tutum belirleme ve kontrol, termal kontrol, komut ve veri işleme, telemetri ve telekomut, itki ve yapı. Platform, yükün elektriğini üretir, yönünü korur, ısısını atar ve yer istasyonuyla haberleşmesini sağlar. İyi bir tasarımda yük ile platform arasındaki arayüzler, güç bütçesi ve veri yolu sözleşmeleri en baştan net tanımlanır. Yük ne kadar güç tüketirse platformun panelleri, radyatörleri ve bataryası o ölçüde büyümek zorunda kalır.`,
    },
    {
      id: 'ch04-s2',
      title: 'Güç Sistemi: Güneş, Batarya, MPPT',
      narration: `Uydunun elektrik santrali güneş panelleri ve bataryalardır. Güneş panelleri, güneş ışığını yarı iletken eklemlerde doğru akıma çevirir; silisyum hücreler yüzde yirmi civarı, üçlü bileşik galyum arsenit hücreler yüzde otuzun üzerinde verim sağlayabilir. Bir maksimum güç noktası izleyici, yani MPPT, panelin akım-gerilim eğrisindeki en verimli noktayı sürekli takip eder. Güneş görülmediğinde lityum iyon batarya devreye girer; şarj denetleyicisi hücreleri sıcaklık ve gerilim sınırları içinde tutar. Güç bütçesi, güneşli sürede üretilen enerjinin yükleri beslemeye ve bataryayı bir sonraki tutulmaya hazırlamaya yetip yetmediğini hesaplar. Güneş panelinin akım-gerilim eğrisi doğrusal değildir; sıcaklık ve ışık açısı değiştikçe en verimli çalışma noktası kayar ve MPPT bu kaymayı sürekli izler.`,
    },
    {
      id: 'ch04-s3',
      title: 'AOCS: Yıldızlardan Yön Bulmak',
      narration: `Bir uydunun hangi yöne baktığını bilmesi ve o yönü koruması gerekir; bu görevi tutum belirleme ve kontrol sistemi üstlenir. Yıldız izleyicileri gökyüzündeki yıldız desenlerini tanıyıp saniyenin çok küçük kesirlerinde yönelimi ölçer; güneş sensörleri ve manyetometreler kaba kestirim sağlar. Düzeltme için tepki çarkları iç rotorlarını hızlandırarak momentum aktarır ve uyduyu ters yönde döndürür. Uzun süreli bozulmaları bırakmak için manyetotorquerler Dünya’nın manyetik alanıyla etkileşerek tepki çarklarını boşaltır. Yıldız izleyicinin ölçtüğü açı hatası, bir kontrol yasasıyla sıfıra sürülür. Hassas haberleşme antenleri ve kameralar için bu kararlılık şarttır. Hassas bir yıldız izleyici, birkaç yay saniyesi düzeyinde doğrulukla çalışarak uydunun hedefini milimetrik bir hüzme içinde tutmasına yardım eder.`,
    },
    {
      id: 'ch04-s4',
      title: 'C&DH, Termal ve Yapı: Sinir Sistemi ve İskelet',
      narration: `Uydunun beyni komut ve veri işleme birimidir: uçuş yazılımı sensörleri okur, yükü yönetir, telemetri paketlerini hazırlar ve komutları uygular. Veri yolları genellikle UART, CAN, RS-485 veya SpaceWire gibi standartlar üzerinden kurulur; her cihazın kendi adresi ve zamanlaması vardır. Termal kontrol, ısıyı güneşten ve elektronikten gölgeye taşıyan ısı boruları, radyatör yüzeyler, çok katmanlı izolasyon örtüleri ve dirençli ısıtıcılarla yapılır. Yapı ise alüminyum petek panellerle hafif ve rijit bir iskelet kurar; fırlatma yüklerini taşırken bileşenleri hizada tutar. Bu dört disiplin birlikte, küçük bir kutunun uzayda yıllarca çalışmasını sağlar. Tasarımda her alt sistem diğerinin ısısına, gücüne ve veri trafiğine etki eder; bu yüzden uydu mühendisliği sıkı bir sistem entegrasyonu disiplinidir.`,
    },
  ],
  quiz: [
    {
      q: 'Bir haberleşme uydusunda “platform” hangi bileşenleri kapsar?',
      options: [
        'Yalnızca haberleşme alıcı-vericisi ve antenler.',
        'Güç, AOCS, termal kontrol, C&DH, TT&C, itki ve yapı gibi yükü taşıyan altyapı alt sistemleri.',
        'Yalnızca güneş panelleri ve batarya.',
        'Yer istasyonundaki modem ve LNB zinciri.',
      ],
      answer: 1,
      explain: 'Platform (bus), görevi yapan yükü taşıyan ve ona güç, yönelim, ısı, komut/veri ve yapısal destek sağlayan alt sistemler bütünüdür. Haberleşme alıcı-vericisi ve antenler yüktür.',
    },
    {
      q: 'Bir uydunun tutumunu (yönelimini) değiştirmek için tepki çarkları nasıl çalışır?',
      options: [
        'Güneş panellerini güneşe çevirerek ısı üretir.',
        'İç rotorlarını hızlandırarak açısal momentum aktarır; uydu ters yönde döner ve manyetotorquerler zamanla biriken momentumu boşaltır.',
        'Radyo sinyali yayarak uyduyu ittirir.',
        'Yalnızca yıldız izleyiciyle ölçüm yapar, hareket üretmez.',
      ],
      answer: 1,
      explain: 'Tepki çarkı iç rotorunu hızlandırdığında korunumu gereği uydu gövdesi ters yönde döner. Tekerleklerin doyuma ulaşmasını önlemek için manyetotorquer gibi dış tork kaynaklarıyla momentum boşaltılır.',
    },
  ],
};
