export default {
  id: 11,
  number: '11',
  label: 'GELECEK & SENTEZ',
  title: 'Yarının Radarı ve Büyük Sentez',
  subtitle: 'Bilişsel radarlar, elektronik harp, SAR görüntüleme ve on ilkede bütün bir yankı bilimi.',
  accent: '#c084fc',
  accent2: '#facc15',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Radarın Sonraki On Yılı',
      narration: `Radarın geleceği, daha büyük antenlerden çok daha akıllı sistemlerden geçiyor. GaN olgunlaşırken galyum oksit ve elmas gibi daha geniş bant aralıklı malzemeler araştırılıyor. Sayısal hüzmeleme her elemana kadar iniyor; yazılım tanımlı radarlar aynı donanımla farklı görevleri birkaç milisaniyede değiştirebiliyor. Elektronik harp, haberleşme ve radar tek bir çok fonksiyonlu RF sistemi içinde birleşiyor. Yapay zekâ; tespit, sınıflandırma ve kaynak yönetiminde giderek daha çok rol alıyor; ancak kararın hesap verebilirliği ve karşı tedbirlerin adaptasyonu yeni bir güvenlik sorusu. Dağıtık koherent diziler, birden çok platformun antenlerini tek bir büyük radar gibi kullanmayı deniyor. Uzay tabanlı radarlar ise okyanusların ve kıtaların kesintisiz gözlemini hedefliyor. Bir şey değişmiyor: radarın dili hâlâ elektromanyetizma, zaman ve bilgi.`,
    },
    {
      id: 'ch11-s2',
      title: 'Elektronik Harp: Görünmez Düello',
      narration: `Radar ile karıştırıcı arasındaki düello, görünmeyen bir satranç gibidir. Karıştırıcı gürültü yayarak alıcının gürültü tabanını yükseltir; ya da dijital RF hafızasıyla radarın darbesini yakalayıp gecikmeli ve sahte yankılar üreterek ekranda hayalet hedefler oluşturur. Radar buna frekans atlama, darbe çeşitleme, düşük yan lob, yan lob bastırma, adaptif hüzme boşluğu ve karıştırıcıyı takip edip ona doğru gitme gibi yöntemlerle cevap verir. Pasif çalışmak da bir seçenektir: radar sessiz kalır, hedefi elektro-optik sensörler veya başka bir platformun radarından gelen izlerle takip eder. Tersine, anti-radyasyon füzeleri radarın yayınına kilitlenir; bu yüzden modern radarlar yayınlarını kısar, hüzme şeklini değiştirir ve sahte yayıcılarla tuzağa çeker. Bu yarışta kazanan taraf, spektrumu daha iyi yöneten ve daha hızlı uyum sağlayandır.`,
    },
    {
      id: 'ch11-s3',
      title: 'SAR ve ISAR: Işıkla Fotoğraf Çekmek',
      narration: `Bir uçağın burnundaki küçük anten, yüzlerce kilometre uzaktaki bir şehrin yüksek çözünürlüklü görüntüsünü nasıl çeker? Cevap sentetik açıklıklı radar, yani SAR'dır. Uçak ilerlerken aynı noktaya farklı açılardan yankı gönderir; hedefin farklı açılardan gelen yankılarını, uçağın konumunu biliyormuş gibi tek bir büyük antenle toplanmış gibi birleştirir. Menzil çözünürlüğü bant genişliğinden, yan açı çözünürlüğü ise sentetik açıklık uzunluğundan gelir; ideal şerit haritalama SAR'ında yan açı çözünürlüğü fiziksel anten boyutunun yarısı mertebesindedir. Gemilerde kullanılan ters SAR, yani ISAR ise hedefin kendi hareketini kullanarak dönen bir geminin iki boyutlu görüntüsünü oluşturur. Böylece radar, yalnızca nokta izlemekle kalmaz; hedefin şeklini görüp sınıflandırabilir. SAR görüntüleme yeteneği MURAD ve FULMAR gibi hava radarlarının görev profillerinde de yer alır.`,
    },
    {
      id: 'ch11-s4',
      title: 'Büyük Sentez: Bir Yankının On İlkesi',
      narration: `Şimdi bütün yolculuğu on ilkeye indirelim. Bir: radar denklemi her şeyi yönetir; güç ve açıklık menzili dördüncü kökle belirler. İki: çözünürlük bant genişliğinden gelir, darbe sıkıştırma enerji ile çözünürlüğü barıştırır. Üç: PRF, menzil ve hız arasında bir ödünleşmedir; belirsizlik her zaman bir yerde saklanır. Dört: Doppler hareketi görünür kılar ve clutter'ı ezmenin anahtarıdır. Beş: hüzme, açıklık ve dalga boyuyla belirlenir; yan loblar ve grating loblar disiplin ister. Altı: AESA, gücü elemanlara dağıtarak hız, güvenilirlik ve çoklu görev kazandırır; bedeli ısı ve maliyettir. Yedi: tespit bir eşik değil, istatistiksel bir karardır; CFAR ve entegrasyon hayat kurtarır. Sekiz: denizde ufuk, clutter ve çok yollu girişim fiziği belirler. Dokuz: gemi radarı bir sensör süitidir; arama, takip, atış kontrolü ve aydınlatma birlikte çalışır. On: Türkiye artık CENK, ÇAFRAD, AKREP, ALPER, MURAD, ALP ve KALKAN ile bu bilimin her katmanında kendi sesiyle konuşuyor. Bir yankı daha gönderin; yolculuk devam ediyor.`,
    },
  ],
  quiz: [
    {
      q: 'SAR’da yan açı (cross-range) çözünürlüğünü belirleyen temel unsur nedir?',
      options: [
        'Alıcının gürültü figürü',
        'Platformun hareketiyle sentezlenen uzun açıklık ve hedefin Doppler geçmişi',
        'Yalnızca darbe yineleme frekansı',
        'Antenin dairesel polarizasyonu',
      ],
      answer: 1,
      explain: 'SAR, platform ilerlerken aynı bölgeye farklı açılardan bakıp yankıların faz/Doppler geçmişini işleyerek çok uzun bir sentetik anten açıklığı oluşturur; yan açı çözünürlüğü bu açıklığa bağlıdır.',
    },
    {
      q: 'DRFM tabanlı aldatma (deception) karıştırması ne yapar?',
      options: [
        'Yalnızca gürültü gücünü artırarak alıcıyı sağırlaştırır',
        'Radarın sinyalini yakalayıp işleyerek gecikmeli/sahte kopyalar üretir; hayalet hedef veya yanlış menzil-hız gösterir',
        'Hedefin radar kesit alanını fiziksel olarak küçültür',
        'Radarın antenini mekanik olarak döndürür',
      ],
      answer: 1,
      explain: 'DRFM, gelen radar darbesini sayısal olarak kaydedip değiştirilmiş kopyalarını geri gönderir. Bu, radarın gerçek hedefle aynı yönde sahte izler görmesine ya da menzil/hız ölçümünün bozulmasına yol açar.',
    },
  ],
};
