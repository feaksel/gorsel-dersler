export default {
  id: 7,
  number: '07',
  label: 'İLERİ PID',
  title: 'İleri PID ve Kazanç Zamanlama',
  subtitle: 'İleri besleme, kaskad döngüler, kazanç zamanlama ve sarsıntısız geçiş: PID’in gerçek endüstriyel hâli.',
  accent: '#fb923c',
  accent2: '#5ad7e8',
  lab: 'pid',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'İleri Besleme: Bozucuyu Önceden Gör',
      narration: `Geri besleme her zaman hatayı görüp düzeltir; yani geç kalır. Eğer bir bozucuyu hata büyümeden önce ölçebiliyorsanız, ileri besleme devreye girer. Bozucu ile çıktı arasındaki transfer fonksiyonunu, düzeltici yolu ise girişten çıktıya giden transfer fonksiyonunu ters çevirerek seçersiniz. Bu model ters çevrimi idealde bozucunun etkisini tamamen iptal eder. Ne var ki gerçek sistemlerde ters çevrim kararsız ya da gerçekleştirilemez olabilir, gecikmeler ve model hataları kusursuz iptale izin vermez. Bu yüzden ileri besleme geri beslemenin yerini almaz, onu destekler: ileri besleme yükün büyük kısmını taşır, PID ise kalan hatayı kapatır. Aynı fikir referans şekillendirme ön filtresinde de kullanılır.`,
    },
    {
      id: 'ch07-s2',
      title: 'Kaskad Kontrol: İç ve Dış Döngü',
      narration: `Bir sistemde hem hızlı hem yavaş iki ölçülebilir büyüklük varsa, tek döngü yerine iç içe iki döngü kurmak çoğu zaman daha iyidir. Kaskad kontrolde dış döngü yavaş değişkeni, örneğin sıcaklığı ölçer ve iç döngüye bir hedef üretir; iç döngü ise vana konumu ya da akış gibi hızlı değişkeni denetler. İç döngünün bant genişliği dış döngünün en az üç ile on katı seçilir; böylece dışarıdan bakıldığında iç döngü neredeyse anlık çalışır. Soğutucu akışındaki ani dalgalanma, tedarik basıncındaki düşüş gibi dış bozucular iç döngüde daha sıcaklık etkilenmeden bastırılır. Ayrıca doğrusal olmayan vana karakteristiği de iç döngü sayesinde etkisizleşir. Kaskad, tek döngüyle çözülemeyen hız ile kararlılık çatışmasının en zarif cevabıdır.`,
    },
    {
      id: 'ch07-s3',
      title: 'Kazanç Zamanlama: Değişen Sistemler',
      narration: `Bir sistemin davranışı çalışma noktasına göre değişiyorsa, tek bir sabit PID ayarı her yerde iyi olamaz. Uçağın dinamiği hıza, tankın seviyesi sıvı yüksekliğine, robot kolunun eylemsizliği ise uzantısına bağlıdır. Kazanç zamanlama, sistemin anlık çalışma noktasını ölçüp o noktada tasarlanmış katsayılar arasında geçiş yapmaktır. Doğrusallaştırma hâlâ işe yarar ama artık tek bir teğet doğrusu yerine çalışma noktasına göre bir aile kullanılır. Bu yaklaşımın riski, geçiş anlarında oluşabilecek sıçramalar ve zamanlama değişkeni yanlış ölçülürse ortaya çıkan kestirim hatasıdır. Bu yüzden kazançlar genelde interpolasyonla yumuşatılır ve geçişler sarsıntısız aktarım yöntemleriyle desteklenir.`,
    },
    {
      id: 'ch07-s4',
      title: 'Sarsıntısız Geçiş: Bumpless Transfer',
      narration: `Operatör sistemi manuel moddan otomatik moda aldığında ya da iki farklı ayar seti arasında geçtiğinde, kontrol işaretinin aniden sıçramaması gerekir. Aksi hâlde motor zıplar, vana çarpar, ürün bozulur. Bunun için integral durumu, manuel moddayken çıkışla uyumlu tutulur: integral terimi sürekli olarak mevcut kontrol işaretine yetişecek biçimde güncellenir. Otomatik moda geçildiğinde denetleyici kaldığı yerden devam eder; buna sarsıntısız geçiş denir. Aynı zamanda referans, rampa şeklinde yumuşatılarak oransal ve türevsel vuruşlar da engellenir. Kaskad sistemlerde iç döngünün hedefi dış döngünün çıkışıyla sınırlandırılır. Bu ayrıntılar ilk bakışta küçük görünür ama gerçek tesislerde kontrolün güvenilirliğini belirleyen şey çoğu zaman bu geçiş mantığıdır.`,
    },
  ],
  quiz: [
    {
      q: 'Kaskad kontrolde iç döngünün bant genişliği dış döngüye göre neden daha yüksek seçilir?',
      options: [
        'İç döngünün sensörü daha pahalı olduğu için',
        'İç döngü hızlı iç bozucuları dışarıdan bakıldığında neredeyse anlık bastırsın diye',
        'Dış döngünün integral terimini sıfırlamak için',
        'Kazanç marjını sıfırlamak için',
      ],
      answer: 1,
      explain: 'İç döngü yeterince hızlıysa dış döngü onu kısa bir gecikmeyle takip eder; iç bozucular dış değişkeni etkilemeden iç döngüde bastırılır.',
    },
    {
      q: 'Sarsıntısız geçiş (bumpless transfer) için manuel moddayken en kritik hazırlık hangisidir?',
      options: [
        'Türev kazancını sıfırlamak',
        'İntegral durumunu mevcut kontrol çıkışıyla uyumlu tutmak (izleme)',
        'Referansı sıfırda tutmak',
        'Ölçüm filtresini kapatmak',
      ],
      answer: 1,
      explain: 'İntegral terimi kontrol çıkışını izleyerek güncellenirse otomatik moda geçişte çıkış aynı değerden devam eder ve sıçrama olmaz.',
    },
  ],
};
