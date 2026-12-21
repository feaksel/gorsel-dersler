export default {
  id: 12,
  number: '12',
  label: 'HUKUK · ETİK · GELECEK',
  title: 'Hukuk, Etik ve Gelecek',
  subtitle: 'Uluslararası hukuk çerçevesi, sorumlu mühendislik, otonomi ve spektrumu korumaya dair kapanış.',
  accent: '#ff7a59',
  accent2: '#6ee7a8',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Hukuki Çerçeve: Hava, Deniz, Uzay ve Spektrum',
      narration: `Elektromanyetik spektrum fiziksel bir kaynak olduğu kadar hukuki bir alandır. Uluslararası hukukta kuvvet kullanma yasağı, çatışma hukukunun ayırt etme, orantılılık ve önlem ilkeleri elektronik harp eylemlerini de kapsar. Radyo spektrumunun kullanımı ise Uluslararası Telekomünikasyon Birliği'nin radyo düzenlemeleriyle çerçevelenir; zararlı girişim yasaklanmıştır. Sivil havacılık, denizcilik ve acil iletişim gibi hizmetlerin korunması özel önem taşır. Barış zamanında GPS karıştırıcısı kullanmak birçok ülkede açıkça suçtur. Uzayda ise dış uzay antlaşması gibi metinler askeri kullanımı sınırlayan ilkeler içerir. Bu ders hukuki tavsiye değildir; yalnızca kavramsal bir çerçeve sunar. Ulusal mevzuat da spektrum kullanımını ve girişim yaptırımlarını ayrıca düzenler. Bu düzenlemeler barış zamanı ile çatışma hukuku arasında köprü kurar.`,
    },
    {
      id: 'ch12-s2',
      title: 'Etik, Sorumluluk ve Farkındalık',
      narration: `Elektronik harp çift kullanımlı bir teknolojidir: aynı anten ve alıcı hem eğitim hem de saldırı için kullanılabilir. Bu yüzden sorumluluk yalnızca mühendislikte değil, kullanım bağlamındadır. Yanlış hedeflenmiş bir karıştırma hastane çağrılarını, uçak seyrüseferini veya acil yardım iletişimini kesebilir. Açık kaynaklı öğrenme, simülasyon ve savunma araştırması değerlidir; ancak gerçek sistem parametreleri, operasyonel tarifler ve tehdit kütüphaneleri bu dersin kapsamı dışındadır. Bu sınır, hem etik hem de hukuki bir tercihtir. Spektrumu korumak, onu kimin ne zaman kullanacağını düşünmekle başlar. Mühendislik öğrencisi için doğru soru, bu bilgiyi nasıl sorumlu ve savunmacı bir bağlamda kullanacağıdır. Açık kaynak toplulukları güvenlik araştırmasını ve eğitimi destekleyebilir. Ancak paylaşılan bilginin sınırı sorumlulukla çizilir.`,
    },
    {
      id: 'ch12-s3',
      title: 'Otonomi ve Bilişsel EH',
      narration: `Geleceğin elektronik harbi daha hızlı ve daha bağlantılı görünüyor. Yazılım tanımlı radyolar ve hızlı dijital işlemciler, aynı donanım üzerinde farklı dalga biçimlerini çalıştırabilir. Bilişsel sistemler, ortamı gözleyip karıştırma stratejisini gerçek zamanlı güncellemeyi hedefler. Ancak otonomi beraberinde doğrulama, şeffaflık ve hesap verebilirlik sorularını getirir. Bir algoritmanın neden o kararı verdiğini açıklayamıyorsak, sonuçlarından kim sorumludur? Bu yüzden insan gözetimi, test edilebilirlik ve güvenli geri çekilme mekanizmaları tasarımın parçası olmalıdır. Ayrıca otonom sistemlerin test ortamları gerçekçi ama güvenli olmalı; dağılım dışı durumlarda sisteme güvenmek yerine belirsizliği bildirmesi beklenmelidir. Teknoloji hızlanırken mühendislik etiği de onunla birlikte evrilmek zorundadır. İnsan denetimi, sistemin sınırlarını bilen bir operatörle anlam kazanır.`,
    },
    {
      id: 'ch12-s4',
      title: 'Gelecek ve Kapanış: Spektrumu Korumak',
      narration: `Bu yolculukta spektrumun nasıl kullanıldığını ve korunduğunu gördük. Chain Home'un direklerinden bugünün sayısal radyolarına, karıştırma denkleminden TDOA konumlandırmaya, chaff bulutlarından adaptif hüzmelemeye kadar gelen fikirlerin çoğu hâlâ aynı temel sorulara yanıt arıyor: Enerjiyi nasıl verimli kullanırım? Bilgiyi gürültüden nasıl ayırırım? Karşı tarafın ne bildiğini nasıl kısıtlarım? Spektrum paylaşılan bir kaynaktır; onu korumak için teknik bilgi, hukuki çerçeve ve etik sorumluluk birlikte gerekir. Laboratuvarlarda denklemleri kurcalayın, ama sınırları unutmayın: burada öğrendikleriniz yalnızca eğitim ve farkındalık içindir. Bir sonraki adım, gözlem yeteneğinizi merak ve sorumlulukla birleştirmektir. Belki bir gün bu denklemleri savunma, seyrüsefer bütünlüğü veya spektrum paylaşımı için kullanacaksınız. Hangi yönde ilerlerseniz ilerleyin, merakınızı ve etik sınırlarınızı birlikte taşıyın.`,
    },
  ],
  quiz: [
    {
      q: 'Barış zamanında sivil GNSS sinyallerini karıştırmak neden hem hukuki hem de toplumsal açıdan ciddi bir sorundur?',
      options: [
        'GNSS sinyalleri kimse tarafından kullanılmadığı için',
        'Zararlı girişim genellikle yasaklanmıştır; havacılık, denizcilik, elektrik şebekeleri ve acil hizmetler konum ve zaman bilgisini kaybedebilir',
        'Karıştırma yalnızca uzayda etkili olduğu için',
        'Uydu sinyalleri şifreli olduğu için hiç etkilenmez',
      ],
      answer: 1,
      explain: 'Uluslararası telekomünikasyon düzenlemeleri ve ulusal mevzuat zararlı girişimi yasaklar. GNSS; seyrüsefer, zamanlama ve acil hizmetlerin omurgası olduğundan sivil karıştırma ciddi güvenlik ve yasal sonuçlar doğurur.',
    },
    {
      q: 'Bilişsel/otonom elektronik harp sistemlerinde insan denetiminin sürdürülmesi neden önemlidir?',
      options: [
        'İnsanlar sistemlerden daha hızlı işlem yaptığı için',
        'Hesap verebilirlik, açıklanabilirlik ve yanlış sınıflandırma/karar risklerinin sınırlanması için',
        'Otonom sistemler hiçbir zaman sensör verisi okuyamadığı için',
        'Yalnızca maliyeti artırmak için',
      ],
      answer: 1,
      explain: 'Otonom sistemler hızlı karar verebilir ama dağılım dışı durumlarda hata yapabilir. İnsan denetimi; yetki sınırları, açıklanabilirlik, test/doğrulama ve hesap verebilirlik sağlar.',
    },
  ],
};
