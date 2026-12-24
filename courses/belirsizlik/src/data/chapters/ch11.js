export default {
  id: 11,
  number: '11',
  label: 'HATA BÜTÇESİ & ARAYÜZ İSTERİ',
  title: 'Sistem Hata Bütçesi ve Kara Kutu Arayüz İsterleri',
  subtitle: 'Üstten alta RSS bütçe dağıtımı, Pareto duyarlılığı, kara kutu TİD yazımı ve tipik şartname tuzakları.',
  accent: '#fbbf24',
  accent2: '#38bdf8',
  lab: 'montecarlo',
  labLabel: 'Monte Carlo & TİD',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Üstten Alta RSS Bütçe Ağacı',
      narration: `Bir sistem mimarı olarak elinizde en tepede tek bir hedef vardır: örneğin devir-teslim anında toplam üç sigma hatası en fazla üç yüz metre olmalı. Bu, toplam bir sigma bütçenizin yüz metre olduğu anlamına gelir; yani toplam varyans bütçeniz on bin metrekaredir. Şimdi bu on bin metrekareyi alt sistemlere paylaştırırsınız: diyelim yüzde ellisi dış radar izine, yüzde yirmi beşi ataletsel sürüklenmeye, yüzde on beşi veri yaşı ve gecikmeye, yüzde onu da sistem marjına. Karekökleri aldığınızda radar yaklaşık yetmiş bir metre, INS elli metre, gecikme otuz dokuz metre, marj ise otuz iki metre bir sigma payı alır. Böylece her ekip kendi sınırını net bilir ve marj tek merkezde şeffafça yönetilir. Buna üstten alta hata bütçesi dağıtımı denir.`,
    },
    {
      id: 'ch11-s2',
      title: 'Duyarlılık Analizi ve Pareto Kaldıracı',
      narration: `Bütçe tutmadığında veya maliyet baskısı doğduğunda bütün alt sistemleri eşit oranda sıkıştırmak en verimsiz yoldur. Bunun yerine duyarlılık analizi yapılır: her bir hata kaleminin toplam varyanstaki yüzde payı hesaplanır. Matematik bize çok zarif bir gerçek gösterir: bir bileşeni yüzde on iyileştirdiğinizde toplam sigmada elde ettiğiniz oransal kazanç doğrudan o bileşenin varyans payına eşittir. Eğer bir kalem toplam varyansın yüzde yetmişini oluşturuyorsa onu yüzde yirmi iyileştirmek sistemde büyük bir nefes açar. Oysa varyansın yalnızca yüzde üçünü oluşturan başka bir bileşeni yarıya indirseniz bile toplam üç sigma neredeyse kıpırdamaz. Pareto prensibi hata bütçelerinde birebir işler: genellikle iki ya da üç baskın kalem toplam belirsizliğin yüzde sekseninden fazlasını belirler.`,
    },
    {
      id: 'ch11-s3',
      title: 'Kara Kutu Arayüz İsterleri (TİD) Nasıl Yazılır?',
      narration: `İki farklı ekip veya alt sistem arasındaki sınırda, örneğin iz sağlayan sensör ile izi tüketen platform arasında, Teknik İster Dokümanı yani TİD yazılır. İyi bir arayüz isteri "kara kutu" prensibiyle yazılır: alıcı alt sistemin kendi iç mimarisini, görüş açısını veya gizli tasarım ayrıntılarını ifşa etmeden, yalnızca arayüz sınırında ölçülebilir girdi koşullarını tanımlar. Örneğin "kararlı hâlde, otuz derece tarama açısı içinde, hedef konum doğruluğu bir sigma elli metre, hız doğruluğu bir sigma iki metre bölü saniye, veri yaşı en çok sıfır virgül beş saniye ve güncelleme hızı en az iki hertz olacaktır" gibi net, sınanabilir maddeler kurulur. Böylece iki ekip birbirinin iç tasarımına bağımlı kalmadan özgürce ve güvenle geliştirme yapabilir.`,
    },
    {
      id: 'ch11-s4',
      title: 'Şartnamede Düşülen Dört Ölümcül Tuzak',
      narration: `Sahada en çok tartışma çıkaran şartname kusurları dört başlıkta toplanır. Birincisi: "hata en fazla elli metre olacaktır" gibi mutlak sınır yazmak; oysa Gauss kuyruğu teorik olarak sonsuza uzanır, doğru ifade "bir sigma elli metre" veya "yüzde doksan dokuz virgül yedi olasılıkla yüz elli metre" olmalıdır. İkincisi: ölçüm koşulunu unutmak; kararlı hâl mi, tarama açısı kaç derece, hedef manevra yapıyor mu? Üçüncüsü: koordinat eksen takımını belirtmemek; radyal mı, çapraz mı, yatay mı, üç boyutlu küresel mi? Dördüncüsü ise test edilebilirliktir: hangi referans sensörle ve kaç bağımsız denemeyle kanıtlanacağı belirsiz bir ister, kağıt üstünde güzel görünse de gerçek mühendislikte geçersizdir.`,
    },
  ],
  quiz: [
    {
      q: 'Toplam 1σ bütçesi 100 m (toplam varyans 10.000 m²) olan bir sistemde 3 bağımsız alt sistemin varyans payları %50, %34 ve %16 olarak dağıtılırsa, %50 pay alan alt sistemin 1σ bütçesi yaklaşık kaç metredir?',
      options: ['50,0 m', '70,7 m', '86,6 m', '100,0 m'],
      answer: 1,
      explain: 'Varyans payı %50 = 5.000 m² olduğundan standart sapma payı √5000 ≈ 70,71 m olur (diğerleri √3400 ≈ 58,3 m ve √1600 = 40,0 m; √(70,71²+58,31²+40²) = 100 m).',
    },
    {
      q: 'Aşağıdakilerden hangisi iyi yazılmış, sınanabilir bir kara kutu arayüz isterine (TİD) en uygun örnektir?',
      options: [
        'Radar hatası her koşulda asla 40 metreyi geçmeyecektir.',
        'Sensör, alıcının 6° görüş açısına sığacak kadar iyi veri verecektir.',
        'Kararlı hâlde, ±45° tarama açısı içinde ve 50 km menzilde yatay konum hatası ≤ 40 m (1σ), veri yaşı ≤ 0,4 s ve güncelleme hızı ≥ 2 Hz olacaktır.',
        'Konum doğruluğu sahada mümkün olduğunca yüksek tutulacaktır.',
      ],
      answer: 2,
      explain: 'İyi bir kara kutu arayüz isteri; istatistiksel tanımı (1σ), eksen/boyutu (yatay), çalışma zarfını (kararlı hâl, tarama açısı, menzil) ve zamanlama sınırlarını (veri yaşı, hız) alıcının iç tasarımını ifşa etmeden ölçülebilir biçimde tanımlar.',
    },
  ],
};
