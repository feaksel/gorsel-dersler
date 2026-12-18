export default {
  id: 4,
  number: '04',
  label: 'DOPPLER & CLUTTER',
  title: 'Hareketin Frekans İmzası',
  subtitle: 'Deniz, kara ve yağmur yerinde dururken uçak, füze ve insansız hava aracı Doppler’iyle konuşur.',
  accent: '#a78bfa',
  accent2: '#f472b6',
  lab: 'doppler',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Hareketin Frekans İmzası',
      narration: `Hareketli bir hedef yankının frekansını değiştirir. Hedef radara yaklaşıyorsa dönüş frekansı yükselir, uzaklaşıyorsa düşer. Gidiş dönüş olduğu için kayma, iki çarpı radyal hız bölü dalga boyudur. X-bandında on gigahertz civarında dalga boyu üç santimetredir; saniyede otuz metre hızla yaklaşan bir uçak yaklaşık iki kilohertzlik kayma yaratır. Bu, darbe başına faz değişimi olarak okunur: her darbe geldiğinde sinyal biraz daha hızlı dönmüş ve fazı biraz daha ilerlemiştir. Yavaş hareketli bir hedefi saniyeler boyunca dinleyip fazı takip edersek, çok küçük hızları bile santimetre bölü saniye mertebesinde ölçebiliriz. Doppler, yalnızca hızı değil, hedefi denizden ve karadan ayırmayı da sağlar.`,
    },
    {
      id: 'ch04-s2',
      title: 'Clutter: Denizin Gürültüsü',
      narration: `Radarın gördüğü her yankı hedef değildir. Deniz yüzeyi, kara, yağmur, kuşlar ve hatta böcekler de yankı üretir; bunlara clutter, yani yansıma gürültüsü diyoruz. Deniz clutter'ı rüzgara, dalga yüksekliğine, bakış açısına ve polarizasyona göre değişir. Dalga tepeleri radarı kısa süreli parlak kıvılcımlarla doldurur; buna deniz kıvılcımı denir. Clutter'ın hızı genellikle düşüktür; yani Doppler spektrumunda sıfır hız civarında geniş bir tepe oluşturur. Bir savaş uçağı ise yüzlerce metre bölü saniye hızıyla bu tepenin çok dışına düşer. Radar işlemenin ilk büyük görevi, bu sıfır yakınındaki kalabalığı bastırıp hareketli iğneyi samanlıkta bulmaktır.`,
    },
    {
      id: 'ch04-s3',
      title: 'MTI: Durağanı Silmek',
      narration: `En eski çözüm, hareketli hedef göstergesi, yani MTI'dır. Radar bir darbe gönderir, bir sonraki darbeyi gönderir ve iki yankıyı birbirinden çıkarır. Sabit bir dağdan veya sabit bir binadan gelen yankı her darbede aynıdır; çıkarma işlemi onu sıfırlar. Hareketli bir hedefin fazı darbeler arasında değiştiği için çıkarma işleminden sağ çıkar. Tek gecikmeli bu süzgecin bir kusuru vardır: hedefin faz kayması iki pi'nin tam katlarına denk geldiğinde, yani belirli kör hızlarda, hedef de tıpkı sabit bir cisim gibi silinir. Çok gecikmeli süzgeçler aynı noktalardaki çentikleri derinleştirir; kör hızları kaydıran yöntem ise birden çok farklı PRF ile ölçüm yapmaktır. Daha güçlü yöntem ise gelen darbeleri hızlı Fourier dönüşümüyle Doppler filtresi bankasından geçirmektir.`,
    },
    {
      id: 'ch04-s4',
      title: 'MTD, CFAR ve Tespit',
      narration: `Darbe Doppler işleme, yani MTD, her menzil hücresindeki yankı dizisini bir dizi darbe üzerinden Fourier dönüşümüne sokar. Böylece menzil ve Doppler eksenlerinden oluşan iki boyutlu bir harita elde ederiz: sabit clutter sıfırıncı Doppler kanalında toplanır, uçak ve füze ise kendi hızlarına karşılık gelen kanallarda parlar. Şimdi karar verme sırası gelir: bir hücredeki enerji gerçek bir hedef mi, yoksa gürültünün tesadüfi bir tepe noktası mı? Sabit bir eşik kullanırsanız, deniz kabardığında yüzlerce yanlış alarm alırsınız. CFAR, yani sabit yanlış alarm oranı, her hücrenin çevresindeki komşu hücrelerden gürültü seviyesini kestirir ve eşiği ona göre yükseltir veya düşürür. Eşik hep gürültünün üzerinde yüzer; böylece yanlış alarm oranı ortalama sabit kalır.`,
    },
  ],
  quiz: [
    {
      q: 'X-bandında (λ ≈ 3 cm) 60 m/s hızla uzaklaşan bir İHA’nın Doppler kayması yaklaşık kaçtır?',
      options: ['400 Hz', '2 kHz', '4 kHz', '20 kHz'],
      answer: 2,
      explain: 'f_D = 2·v/λ = 2 × 60 / 0,03 = 4000 Hz = 4 kHz. Yaklaşan hedefte işaret pozitif, uzaklaşan hedefte negatif alınır.',
    },
    {
      q: 'CA-CFAR’ın sabit eşiğe göre temel avantajı nedir?',
      options: [
        'Hedefin RKA’sını büyütür',
        'Gürültü ve clutter seviyesi değişse bile ortalama yanlış alarm oranını yaklaşık sabit tutar',
        'Doppler kaymasını sıfırlar',
        'Anten kazancını iki katına çıkarır',
      ],
      answer: 1,
      explain: 'CFAR, komşu referans hücrelerinden yerel gürültü gücünü kestirip eşiği onunla ölçekler; böylece yanlış alarm olasılığı ortam ne kadar gürültülü olursa olsun hedefe yakın kalır.',
    },
  ],
};
