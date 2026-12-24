export default {
  id: 7,
  number: '07',
  label: 'INS SÜRÜKLENMESİ & VERİ YAŞI',
  title: 'Zamanla Büyüyen Hata — INS Sürüklenmesi ve Veri Yaşı',
  subtitle: 'İvmeölçer ve jiroskop sürüklenmesi, rastgele yürüyüş ve gecikme (τ) ile hedef manevrasının maliyeti.',
  accent: '#a78bfa',
  accent2: '#38bdf8',
  lab: 'crossrange',
  labLabel: 'Çapraz Menzil & AESA',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Ataletsel Seyrüsefer Neden Sürüklenir?',
      narration: `Bir ataletsel seyrüsefer birimi, yani INS, dışarıdan hiçbir radyo sinyali almadan yalnızca ivmeölçer ve jiroskoplarla kendi konumunu hesaplar. Ancak ivmeden hıza bir kez, hızdan konuma ikinci kez integral alırsınız. İşte tehlike bu çift integraldedir: ivmeölçerdeki küçücük bir sabit sapma b a, zamanın karesiyle büyüyerek yarım b a t kare konum hatası üretir. Örneğin yalnızca bir mili g ivmeölçer sapması yüz saniye sonunda kırk dokuz metre konum hatası doğurur. Jiroskop sapması ise platformun tutum açısını zamanla kaydırır; dikey eksen yanlış hesaplanınca yerçekimi ivmesinin yatay bileşeni yanlışlıkla ileri ivme sanılır ve zamanın küpüyle büyüyen bir sürüklenme başlar. Başlangıç hizalama hatası da bu büyümenin tohumudur.`,
    },
    {
      id: 'ch07-s2',
      title: 'Rastgele Yürüyüş ve Şişen Hata Zarfı',
      narration: `Sabit sapmalar kalibrasyonla kısmen azaltılsa bile ataletsel sensörlerdeki beyaz gürültünün integrali durdurulamaz. Hız rastgele yürüyüşü ve açı rastgele yürüyüşü, dışarıdan GNSS veya radar düzeltmesi gelmediği sürece belirsizliği sürekli büyütür. Örneğin saniyede bir metre mertebesinde tipik bir sürüklenme profiliyle otuz saniye sonunda otuz metre, altmış saniyede altmış ila seksen metre, yüz yirmi saniyede ise yüz elli metreyi aşan bir standart sapma zarfı oluşabilir. Çok uzun uçuşlarda ise Dünya'nın küreselliği hatayı sonsuza götürmek yerine seksen dört dakikalık Schuler salınımına çevirir. Başka deyişle INS kısa sürede son derece pürüzsüz ve kesintisiz veri verir; ancak uzun süre yardımsız bırakıldığında belirsizlik küresi sessizce büyür.`,
    },
    {
      id: 'ch07-s3',
      title: 'Veri Yaşı ve Hedef Manevrasının Maliyeti',
      narration: `Bir radar ölçümü yaptığı an ile o bilginin bir veri bağı üzerinden uçan bir platforma ulaştığı an arasında her zaman bir gecikme, yani veri yaşı tau vardır. Platform bu eski konumu şimdiki zamana ileri taşımak zorundadır. Eğer hedefin hız tahmininde sigma v kadar hata varsa, bu hata veri yaşı tau ile çarpılarak doğrudan konum hatasına dönüşür. Dahası hedef o gecikme süresince bilinmeyen bir a manevrası yaparsa, buna ek olarak yarım a tau kare kadar bir sapma doğar. İki saniyelik gecikmede yalnızca iki g'lik bir manevra neredeyse kırk metre, üç saniyede seksen sekiz metre, dört saniyede ise yüz elli yedi metre ek belirsizlik yaratır. Bu yüzden zaman damgası olmayan bir konum paketi, hareketli hedefte gürültülü ölçümden bile daha tehlikelidir.`,
    },
    {
      id: 'ch07-s4',
      title: 'Güncelleme Hızı ile Gecikme Ödünleşimi',
      narration: `Sistem tasarımında sıkça sorulan soru şudur: saniyede iki kez gelen ama yarım saniye gecikmeli ve biraz gürültülü bir iz verisi mi daha iyidir, yoksa beş saniyede bir gelen ama tek başına çok hassas bir ölçüm mü? Yanıt hedef dinamiğinde saklıdır. Sabit hızla düz giden bir hedefte yavaş ama hassas güncelleme iyi çalışır. Fakat manevra yapabilen bir hedefte uzun güncelleme periyodu boyunca yarım a t kare terimi patlar ve elips hızla şişer. Unutmayın ki en kötü anlık veri yaşı, iletim gecikmesi ile güncelleme periyodunun toplamına eşittir. Bu yüzden hata bütçesinde yalnızca konum standart sapması değil, maksimum veri yaşı ve en düşük güncelleme hızı da her zaman birlikte şart koşulur.`,
    },
  ],
  quiz: [
    {
      q: 'İvmeölçerde sabit b_a = 1 mg ≈ 0,00981 m/s² sapma varsa, çift integral sonucu t = 100 s sonunda oluşan konum sürüklenmesi ½·b_a·t² yaklaşık kaç metredir?',
      options: ['0,98 m', '9,81 m', '49,1 m', '98,1 m'],
      answer: 2,
      explain: 'Δx = 0,5 × 0,00981 × 100² = 0,5 × 98,1 = 49,05 m. İki kez integral alındığı için hata t² ile büyür.',
    },
    {
      q: 'Veri yaşı τ = 3 s iken hedef a = 2g ≈ 19,62 m/s² ivmeyle beklenmedik bir manevra yaparsa, ileri taşıma (extrapolation) kaynaklı ek sapma ½·a·τ² yaklaşık kaç metredir?',
      options: ['29,4 m', '58,9 m', '88,3 m', '176,6 m'],
      answer: 2,
      explain: 'Δx_manevra = 0,5 × 19,62 × 3² = 0,5 × 19,62 × 9 = 88,29 m.',
    },
  ],
};
