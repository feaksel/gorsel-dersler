export default {
  id: 4,
  number: '04',
  label: 'RSS & KORELASYON',
  title: 'Hataların Birleşimi — RSS ve Ortak Hata İptali',
  subtitle: 'Pisagor sezgisiyle karekök toplamı, baskın hata kuralı ve korelasyonun (ρ) toplama/çıkarma gücü.',
  accent: '#34d399',
  accent2: '#38bdf8',
  lab: 'rss',
  labLabel: 'RSS & Korelasyon',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Neden Düz Toplanmaz? Pisagor ve RSS',
      narration: `Bir sistemde iki bağımsız hata kaynağı düşünün: radarın bir sigma hatası otuz metre, platform konumlama hatası yirmi beş metre. İlk refleks bunları düz toplayıp elli beş metre demektir. Oysa iki bağımsız rastgele hatanın her ikisinin de aynı anda aynı yönde uç değer alması çok nadirdir; çoğu zaman biri artı yöne giderken diğeri eksi yöne gider ve kısmen birbirini söndürür. İstatistikte toplanan şey standart sapmalar değil varyanslardır. Dolayısıyla toplam standart sapma, karelerinin toplamının kareköküdür; buna RSS deriz. Otuzun karesi dokuz yüz, yirmi beşin karesi altı yüz yirmi beş; toplam bin beş yüz yirmi beşin karekökü yaklaşık otuz dokuz metredir. Tıpkı iki dik vektörün hipotenüsü gibi: bağımsız hatalar birbirine dik yönlerde birleşir ve gerçekçi bütçe düz toplamdan belirgin biçimde küçüktür.`,
    },
    {
      id: 'ch04-s2',
      title: 'Baskın Hata Kuralı: Bütçeyi Nereye Harcamalı?',
      narration: `RSS kuralının mühendislikte çarpıcı bir sonucu vardır: baskın hata hakimiyeti. Yüz metrelik bir hata kaynağının yanına on beş metrelik ikinci bir bağımsız hata eklerseniz toplam yüz on beş metre olmaz; yüzün karesi artı on beşin karesinin karekökü yalnızca yüz bir virgül bir metre çıkar! Şimdi tersinden düşünün: on beş metrelik o küçük hatayı milyonlarca lira harcayıp tamamen sıfıra indirseniz bile toplam belirsizlik yalnızca bir virgül bir metre iyileşir. Çünkü küçük bileşenin toplam varyanstaki payı yalnızca yüzde iki virgül ikidir. Buna karşılık yüz metrelik baskın hatayı yüzde otuz azaltmak toplamı doğrudan yetmiş iki metreye çeker. Hata bütçesi mühendisliğinde altın kural budur: her zaman varyans payı en büyük olan baskın terimi avla.`,
    },
    {
      id: 'ch04-s3',
      title: 'Korelasyon Farkı ve Ortak Hata İptali',
      narration: `Peki iki hata kaynağı bağımsız değilse ne olur? İşte burada korelasyon katsayısı ro devreye girer. İki hata aynı yönde birlikte sürükleniyorsa, yani ro artı bire yakınsa, toplama işleminde şansınız kalmaz: hatalar düz toplanır ve en kötü duruma ulaşır. Ama bu madalyonun olağanüstü bir öteki yüzü vardır: fark alma! Hedefin konumunu ve kendi platformunuzun konumunu aynı radar veya aynı referans sensörle ölçerseniz, ikisinde de aynı ortak sapma bulunur. Göreli konumu bulmak için ikisini çıkardığınızda ortak hata eksi iki ro sigma bir sigma iki terimiyle birbirini iptal eder. Diferansiyel uydu seyrüseferi de tam bu ilkeyle çalışır. Kendi platformunu aynı sensörle izlemenin gücü işte bu ortak hata iptalinden gelir.`,
    },
    {
      id: 'ch04-s4',
      title: 'Genel Varyans Formülü ve Sistem Uygulaması',
      narration: `İki hata kaynağının toplamı veya farkı için evrensel yasa tek satırdadır: toplam varyans eşittir sigma bir kare artı sigma iki kare, toplamada artı, çıkarmada eksi iki ro sigma bir sigma iki. Ro sıfırken bu yasa tanıdık RSS formülüne döner. Ro artı birken toplamada düz toplama, çıkarmada ise mutlak farka, yani tam ortak mod iptaline indirgenir. Gerçek bir sistem bütçesinde ilk iş hangi hata terimlerinin bağımsız, hangilerinin aynı saate, aynı atmosfere veya aynı montaj eksenine bağlı olduğunu ayırmaktır. Ayrıca bilinen sabit biasların rastgele gürültüyle körü körüne karekök toplamına sokulmaması gerekir. Korelasyonu yanlış sıfır varsaymak bütçeyi tehlikeli biçimde iyimser yapar; fark ölçümündeki ortak mod iptalini gözden kaçırmak ise gereksiz yere pahalı sensör seçtirir.`,
    },
  ],
  quiz: [
    {
      q: 'Bağımsız iki hata kaynağı σ₁ = 100 m ve σ₂ = 15 m olarak verilmiştir. Toplam RSS standart sapması yaklaşık kaç metredir?',
      options: ['115,0 m', '107,5 m', '101,1 m', '85,0 m'],
      answer: 2,
      explain: 'σ_top = √(100² + 15²) = √(10000 + 225) = √10225 ≈ 101,12 m. Baskın hata (100 m) toplam varyansın %97,8’ini oluşturur.',
    },
    {
      q: 'Hedef ve öz-platform konumları aynı sensörle ölçüldüğünde her ikisinde de ortak σ = 40 m hata ve ρ = +0,85 korelasyon oluşuyor. Göreli konum hatası (fark) σ_göreli yaklaşık kaç metredir?',
      options: ['56,6 m', '80,0 m', '21,9 m', '40,0 m'],
      answer: 2,
      explain: 'Farkta ortak hata iptali: σ_göreli = √(σ₁² + σ₂² − 2ρσ₁σ₂) = √(1600 + 1600 − 2·0,85·1600) = √480 ≈ 21,91 m.',
    },
  ],
};
