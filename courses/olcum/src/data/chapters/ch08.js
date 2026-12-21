export default {
  id: 8,
  number: '08',
  label: 'FREKANS VE ZAMAN',
  title: 'Frekans, Zaman ve Sayaçlar',
  subtitle: 'Saniyede kaç dalga, nanosaniyede kaç ppm? Sayaçlar, saatler, Allan varyansı ve PLL.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Frekans Sayacı ve Kapı Süresi',
      narration: `Frekans sayacı, belirli bir kapı süresi boyunca giriş sinyalinin kaç kenar geçtiğini sayar ve bu sayıyı kapı süresine böler. Bu yöntemin doğal bir belirsizliği vardır: sayılan kenar sayısı tam olarak bir eksik ya da bir fazla olabilir. Dolayısıyla bağıl hata yaklaşık olarak bir bölü frekans çarpı kapı süresidir. On megahertzlik bir sinyali bir saniyelik kapıyla sayarsanız hata en fazla on milyonda bir, yani 0,1 ppm olur. Kapı süresini 10 milisaniyeye indirirseniz hata 10 ppm’e çıkar. Karşılıklı sayıcılar ise giriş sinyalinin periyodu boyunca çok daha hızlı bir referans saatini sayarak düşük frekanslarda da yüksek çözünürlük elde eder. Yüksek kararlılık için sıcaklık kontrollü osilatör ya da GPS disiplinli referans kullanılır. Kapı süresi uzadıkça ölçüm süresi artar ama çözünürlük iyileşir.`,
    },
    {
      id: 'ch08-s2',
      title: 'Saat Kararlılığı ve Allan Varyansı',
      narration: `Bir saatin doğruluğu ile kararlılığı farklı şeylerdir. Doğruluk ortalama frekansın nominal değere yakınlığıdır; kararlılık ise frekansın zaman içinde ne kadar az dalgalandığıdır. Standart sapma, frekans kayması yavaşça değiştiğinde yanıltıcı olur; bu yüzden metrolojide Allan varyansı kullanılır. Allan sapması, belirli bir ortalama süresi tau için ardışık frekans ortalamaları arasındaki farkın istatistiğini ölçer. Beyaz frekans gürültüsünde eğri eksi yarım eğimle iner; osilatörün iyi bir noktası bir saniyede on üzeri eksi on bir olabilir. Yüz saniyede bu değer yaklaşık on kat iyileşir. Daha uzun sürelerde sıcaklık ve yaşlanma etkileri eğriyi düzleştirir ya da yükseltir. GPS disiplinli osilatörler uzun süreli kararlılığı uydu referansından alır. Allan sapması, osilatörün farklı ortalama sürelerinde nasıl davrandığını gösteren bir eğridir.`,
    },
    {
      id: 'ch08-s3',
      title: 'PLL ve Frekans Sentezi',
      narration: `Faz kilitli döngü, bir osilatörün çıkış frekansını ve fazını bir referansa kilitleyen geri besleme sistemidir. Faz dedektörü referans ile bölünmüş çıkış arasındaki faz farkını ölçer, döngü süzgeci bu hatayı gerilime çevirir ve gerilim kontrollü osilatörün frekansını ayarlar. Geri besleme bölücüsü N ise kilitli durumda çıkış frekansı referans frekansının N katıdır. On megahertzlik bir referansı 2400’e bölerek sentezleyen bir döngü 24 gigahertz üretir. Bu çarpma, referansın faz gürültüsünü bant içinde 20 log N, yani yaklaşık 67,6 desibel kötüleştirir. Döngü bant genişliği 100 kilohertz ise referans gürültüsü bu bant içinde baskındır; bant dışında ise VCO’nun kendi gürültüsü görünür. Döngü kilitleme süresi ve kararlılığı, süzgecin bant genişliğiyle belirlenir.`,
    },
  ],
  quiz: [
    {
      q: '10 MHz’lik bir sinyal, 10 ms kapı süresiyle basit bir frekans sayacıyla ölçülürse ±1 sayım belirsizliğinden kaynaklanan bağıl hata en fazla ne olur?',
      options: ['±0,1 ppm', '±1 ppm', '±10 ppm', '±100 ppm'],
      answer: 2,
      explain: 'Bağıl hata ≈ 1 / (f × T) = 1 / (10×10⁶ × 0,01) = 1 / 10⁵ = 10⁻⁵ = 10 ppm. Kapı süresi 1 s olsaydı hata 10 kat azalarak 0,1 ppm olurdu.',
    },
    {
      q: '10 MHz referanslı bir PLL’de geri besleme bölücüsü N = 2400 ise çıkış frekansı ve referans faz gürültüsündeki kötüleşme (20·log10 N) yaklaşık nedir?',
      options: ['24 GHz; ≈ 67,6 dB', '2,4 GHz; ≈ 67,6 dB', '24 GHz; ≈ 33,8 dB', '240 MHz; ≈ 47,6 dB'],
      answer: 0,
      explain: 'f_out = N·f_ref = 2400 × 10 MHz = 24 GHz. 20·log10(2400) = 20 × 3,380 ≈ 67,6 dB. Bu nedenle yüksek frekanslı sentezleyicilerde düşük faz gürültülü referans ve dar döngü bant genişliği seçilir.',
    },
  ],
};
