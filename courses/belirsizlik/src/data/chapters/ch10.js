export default {
  id: 10,
  number: '10',
  label: 'MONTE CARLO & DOĞRULAMA',
  title: 'Monte Carlo Benzetimi ve Kilitlenme Olasılığı',
  subtitle: 'Doğrusal olmayan sistemler, binlerce rastgele koşum, binom güven aralığı ve analitik-sayısal V&V.',
  accent: '#2dd4bf',
  accent2: '#f59e0b',
  lab: 'montecarlo',
  labLabel: 'Monte Carlo & TİD',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Analitik 3σ Ne Zaman Yetmez?',
      narration: `Şimdiye dek kurduğumuz RSS ve kovaryans elipsi denklemleri, hataların Gauss dağılımlı ve sistemin doğrusal olduğu varsayımına dayanır. Çoğu ön tasarım için bu analitik araçlar hızı ve sezgisel gücüyle eşsizdir. Fakat gerçek sistemler çoğu zaman doğrusal değildir: bir hedef aniden keskin manevra yapabilir, radar görüş ufku ölçümleri rastgele anlarda kesebilir, arayıcı penceresi dairesel değil dikdörtgen olabilir veya rüzgârla karışık tutum hataları dağılımı çarpıtabilir. Üstelik nadir veri kesintileri dağılımın kuyruklarını ağırlaştırarak analitik üç sigmanın ötesinde sürpriz taşmalar doğurabilir. Dağılım Gauss dışına çıktığında analitik üç sigma formülü ya fazla iyimser ya fazla kötümser kalır; işte o noktada sayısal benzetim devreye girer.`,
    },
    {
      id: 'ch10-s2',
      title: 'Monte Carlo Yöntemi: Binlerce Sanal Koşum',
      narration: `Bin dokuz yüz kırk altı yılında Stanislaw Ulam ve John von Neumann'ın öncülüğünde doğan Monte Carlo yöntemi, karmaşık olasılık problemlerini şaşırtıcı bir sadelikle çözer. Sistem modelinizi kurarsınız ve her koşumda tüm belirsiz girişler için — radar gürültüsü, INS sapması, rüzgâr, veri gecikmesi, hedef manevrası — kendi olasılık dağılımlarından rastgele sayılar çekersiniz. Sonra bu sanal senaryoyu bin veya on bin kez tekrarlayıp her defasında hedefin görüş alanı içinde kalıp kalmadığını sayarsınız. Başarılı koşumların toplam koşuma oranı size doğrudan deneysel kilitlenme olasılığını verir. Böylece doğrusal olmayan fizik, paket kaybı ve tarama mantığı tek bir gerçekçi benzetimde eksiksiz sınanır.`,
    },
    {
      id: 'ch10-s3',
      title: 'Örneklem Sayısı N ve Kuyruk Riski',
      narration: `Bir mühendis gelip "yirmi koşum yaptım, yirmisi de tuttu, başarımız yüzde yüz!" derse hemen durup binom güven aralığına bakmalısınız. Yirmi denemede sıfır hata görmek, gerçek olasılığın yüzde doksan dokuz olduğunu asla kanıtlamaz; yüzde doksan beş Wilson güven düzeyinde gerçek başarı oranı hâlâ yüzde seksen dört kadar düşük olabilir! Ünlü üç kuralına göre sıfır hatada başarısızlık üst sınırı yaklaşık üç bölü N kadardır. Özellikle yüzde doksan dokuz gibi yüksek olasılıklı kuyruk olaylarını doğrulamak için yüzlerce değil binlerce bağımsız koşum gerekir. Örneklem hatası bir bölü karekök N ile küçülür; yani hatayı yarıya indirmek için koşum sayısını dört katına çıkarmanız şarttır.`,
    },
    {
      id: 'ch10-s4',
      title: 'Analitik Elips ve Nokta Bulutunun Çakıştırılması',
      narration: `Doğrulama ve geçerleme mühendisliğinde en güçlü disiplin, analitik hesap ile Monte Carlo benzetimini her zaman aynı grafikte üst üste koymaktır. İki yöntem doğrusal bölgede örtüşüyorsa hem formülleriniz hem simülasyon kodunuz birbirini doğrulamış demektir. İkisi ayrışmaya başladığı an ise paha biçilmez bir ipucu yakalarsınız: ya benzetimde bir birim veya işaret hatası vardır, ya da doğrusal olmayan bir fiziksel etki, örneğin tarama sınırı veya manevra çarpıklığı, dağılımın kuyruğunu uzatmıştır. Ayrıca iki tasarımı kıyaslarken aynı rastgele tohum dizisini kullanmak Monte Carlo gürültüsünü temizler. İyi bir hata bütçesi, tek bir yönteme değil bu disiplinli çapraz doğrulamaya yaslanır.`,
    },
  ],
  quiz: [
    {
      q: 'N = 20 bağımsız Monte Carlo koşumunun tamamı başarılı olduğunda (20/20 = %100), bu sonuç gerçek kilitlenme olasılığının %99’un üzerinde olduğunu kanıtlar mı?',
      options: [
        'Evet, 20’de 20 sıfır hata demektir ve %99,73’ü garanti eder',
        'Hayır; küçük N’de binom güven aralığı çok geniştir (%95 Wilson alt sınırı ~%83,9’dur)',
        'Evet, çünkü Gauss dağılımı 20 örnekte tamamen yakınsar',
        'Yalnızca sensör biası sıfırsa kanıtlar',
      ],
      answer: 1,
      explain: 'N = 20, k = 20 için %95 Wilson güven aralığının alt sınırı yaklaşık %83,9’dur (Clopper-Pearson alt sınırı ~%83,2). Yüksek olasılıklı kuyrukları doğrulamak için binlerce koşum gerekir.',
    },
    {
      q: 'Monte Carlo benzetiminde örneklem kaynaklı tahmin belirsizliğini (standart hatayı) yarıya indirmek için koşum sayısı N kaç katına çıkarılmalıdır?',
      options: ['2 katına', '3 katına', '4 katına', '10 katına'],
      answer: 2,
      explain: 'Monte Carlo standart hatası √(p(1−p)/N) ∝ 1/√N oranında küçülür; hatayı yarıya indirmek için N dört katına çıkarılmalıdır.',
    },
  ],
};
