export default {
  id: 12,
  number: '12',
  label: 'UYGULAMALAR ve SENTEZ',
  title: 'Navigasyon Uygulamaları',
  subtitle: 'İHA’lardan otonom araçlara, gemi ve denizaltılardan füzeler ve uzay araçlarına: pusuladan Kalman’a zincirin sahada karşılığı.',
  accent: '#fbbf24',
  accent2: '#c084fc',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'İHA, Sürü ve Otonom Araç',
      narration: `Bir dört rotorlu İHA havada asılı kalabilmek için saniyede yüzlerce kez tutum ve konum kestirmek zorundadır. Gövdedeki IMU titreşim ve pervane gürültüsü altında çalışır; GNSS açık havada konum verir, barometre yüksekliği dengeler, manyetometre baş açısını destekler, optik akış düşük irtifada hızı ölçer. Kamera tabanlı görsel atalet odometrisi GNSS olmadan da kapalı alanda konum verebilir. Sürü hâlinde uçan İHA'lar konumlarını birbirleriyle paylaşarak göreli geometriyi güçlendirir; her biri mutlak uydudan yoksun kalsa bile sürü içinde konumunu koruyabilir. Otonom araçlarda ise katman daha da kalındır: çift frekanslı RTK GNSS, yüksek kaliteli IMU, LiDAR, kamera ve yüksek çözünürlüklü harita birlikte çalışır. Amaç yalnızca konumu bilmek değil, bunu her hava koşulunda ve arıza durumunda güvenle bilmektir.`,
    },
    {
      id: 'ch12-s2',
      title: 'Gemi, Denizaltı ve Kutup Navigasyonu',
      narration: `Denizde navigasyon yüzyıllar boyunca kerteriz, rota ve seyir defteriyle yapıldı; bugün köprüüstünde jiroskop pusulası, ataletsel sistem ve GNSS birlikte çalışır. Gemi yavaş döner, ama uzun süreler boyunca sabit bir rotada kalır; bu yüzden jiroskop pusulasının sürüklenmesi ve zamanla kuzey hatası özenle izlenir. Denizaltılar su altındayken GNSS sinyali alamaz; yüzeye yakın hâlde uyduyla konumlarını düzeltir, sonra saatlerce süren dalışlarda yalnızca ataletsel sistem, seyir hesabı ve gerekirse yıldız ya da deniz tabanı haritasıyla hareket eder. Kutuplara yaklaşıldığında boylam çizgileri kutuplarda birleşir, pusula hatları anlamını yitirir ve hakiki kuzey tanımsızlaşır; bu nedenle kutup bölgelerinde grid yönü veya ataletsel çerçeve kullanılır. Her deniz ortamı, sensörlerin hangi hata kaynağına karşı duyarlı olduğunu öğretir.`,
    },
    {
      id: 'ch12-s3',
      title: 'Füzeler, Uçaklar ve Uzay Araçları',
      narration: `Ataletsel navigasyonun en zorlu sınavı, dışarıdan hiçbir düzeltme sinyali almayan araçlardır. Balistik füzelerde güdüm, fırlatmadan itki kesilene kadar atalet ölçümleriyle hız ve konum kestirir; GNSS'e ihtiyaç duymaz ve karıştırılabilir bir sinyale güvenmez. Uçaklarda ataletsel referans sistemi, GNSS, barometrik irtifa ve yer istasyonları birlikte kullanılır; performansa dayalı navigasyon, belirli bir hava sahasında konum belirsizliğinin sınırlarını garanti eder. Uzay araçlarında ise ataletsel ünite, yıldız izleyiciler ve Dünya istasyonlarından gelen radyo ölçümleri birleşir. Apollo'nun yönlendirme bilgisayarı, sınırlı bellekle bu görevleri yerine getirmek için özel bir mimariyle tasarlandı. Ortak ders şudur: güvenilir navigasyon, tek bir sensöre değil, birbirini denetleyen farklı fiziksel ölçümlere dayanır.`,
    },
    {
      id: 'ch12-s4',
      title: "Pusuladan Kalman'a: Sentez ve Gelecek",
      narration: `Başladığımız soruya dönelim: nerede olduğumuzu nasıl biliyoruz? Cevap, tek bir sensörde değil, belirsizliği dürüstçe taşıyan bir zincirde saklı. Koordinat çerçeveleri ölçümleri ortak bir dile çevirir; manyetometre yönü, ivmeölçer özgül kuvveti, jiroskop açısal hızı verir; kalibrasyon sistematik hataları temizler; GNSS mutlak konumu sınırlar; Kalman filtresi ve türevleri bu gürültülü parçaları olasılıksal bir sentezde birleştirir. Gelecekte soğuk atom interferometreli kuantum sensörleri, çip ölçeğinde atom saatleri, LEO takımyıldızlarıyla güçlenen PNT ve öğrenmeye dayalı modeller bu zinciri daha hassas ve daha dayanıklı kılacak. Ama temel sezgi aynı kalacak: ölç, güvenme, belirsizliği hesapla ve kanıtla inancını güncelle.`,
    },
  ],
  quiz: [
    {
      q: 'Denizaltılar su altında uzun süre dalışta kaldığında hangi navigasyon yaklaşımı tipiktir?',
      options: [
        'Sürekli GNSS ile konum ölçmek',
        'Ataletsel navigasyonu seyir hesabı ve gerektiğinde yıldız, akustik veya deniz tabanı haritası gibi yardımcılarla desteklemek',
        'Yalnızca manyetik pusula kullanmak',
        'Barometreyle yatay konum bulmak',
      ],
      answer: 1,
      explain: 'Su altında GNSS sinyali alınamaz. Denizaltılar yüzeyde GNSS ile hizalanır; dalışta INS/ölü hesap kullanır, yıldız gözlemi, akustik yer belirleme veya deniz tabanı haritasıyla zaman zaman sürüklenmeyi sınırlar.',
    },
    {
      q: 'Otonom araçlarda GNSS kesildiğinde konum kestirimini sürdürmek için en yaygın yaklaşım hangisidir?',
      options: [
        'Direksiyonu kilitleyip durmak',
        'IMU ile LiDAR/kamera tabanlı odometriyi ve önceden yüklenmiş yüksek çözünürlüklü haritayı birleştirmek',
        'Yalnızca manyetometre açısını entegre etmek',
        'Tek frekanslı kod GPS ölçümüne geçmek',
      ],
      answer: 1,
      explain: 'Otonom araçlar GNSS olmadığında IMU, LiDAR ve kamera tabanlı odometri ile harita eşleştirmeyi birleştirir; döngü kapama ve çevresel özellikler sürüklenmeyi sınırlar. Yalnızca manyetometre entegrasyonu saniyeler içinde güvenilmez hâle gelir.',
    },
  ],
};
