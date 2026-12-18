export default {
  id: 1,
  number: '01',
  label: 'SİNYALİN GRAMERİ',
  title: 'Sinyalin Grameri',
  subtitle: 'Bilgiyi taşıyan dalgayı tarif etmenin, parçalarına ayırmanın ve gürültüden ayırmanın dili.',
  accent: '#4fd1e3',
  accent2: '#9a8cff',
  lab: 'fourier',
  labLabel: 'Harmonik Sentez',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Dalganın Anatomisi',
      narration: `Her şey tek bir sinüsle başlar. Bir çember üzerinde sabit hızla dönen bir ok düşünün; bu okun gölgesi, zamanda ilerledikçe kusursuz bir dalga çizer. Okun uzunluğu genliği, yani sinyalin gücünü belirler. Saniyedeki dönüş sayısı frekanstır; bir tam turun süresi ise periyot. Başlangıçtaki açı fazdır ve iki dalganın aynı anda nerede olduğunu söyler. Elektrik mühendisleri bu dönen oka fazör der ve karmaşık devreleri onunla hesaplar. Bir sinüzoidin genliğini, frekansını ve fazını biliyorsanız, o sinyal hakkında bilinecek her şeyi biliyorsunuz demektir. Şimdi bu basit tuğlayla çok daha karmaşık sinyaller inşa edeceğiz.`,
    },
    {
      id: 'ch01-s2',
      title: "Fourier'in Sihirli Prizması",
      narration: `Bin sekiz yüz yirmi ikide Joseph Fourier, devrim niteliğinde bir fikir ortaya attı: Kare dalga gibi köşeli bir sinyal bile aslında basit sinüslerin toplamından inşa edilebilir. Temel frekansa üçüncü, beşinci, yedinci harmonikleri ekledikçe kenarlar dikleşir. Kenarlardaki inatçı yüzde dokuzluk taşma ise Gibbs olayı olarak bilinir. Bir prizma nasıl beyaz ışığı renklere ayırırsa, Fourier dönüşümü de karmaşık bir sinyali frekans bileşenlerine ayırır. Artık sinyale zaman ekseninde değil, frekans ekseninde de bakabiliriz. Bu ikili bakış, modülasyondan bant genişliğine, gürültüden kanal kapasitesine kadar bütün haberleşmenin ortak dili olacak.`,
    },
    {
      id: 'ch01-s3',
      title: 'Bant Genişliği: Hızın Faturası',
      narration: `Zamanda kısa bir darbe, frekansta geniş bir iz bırakır. Darbeyi daralttıkça spektrumu yayılır; bu bir kusur değil, doğanın kuralıdır. İkisinin çarpımı yaklaşık sabit kalır. Saniyede daha çok bit göndermek istiyorsak sembolleri kısaltmak zorundayız; kısa semboller ise daha geniş bir bant genişliği ister. İşte bu yüzden bant genişliği, haberleşmenin en kıt ve en pahalı kaynaklarından biridir. Bir kanalın yalnızca belirli bir frekans aralığından geçmesine izin verirseniz, hızlı darbelerin köşeleri yuvarlanır ve komşu semboller birbirine karışmaya başlar. Bölümün sonunda bu fikri, kanalın taşıyabileceği azami hızı veren Shannon formülünde yeniden göreceğiz.`,
    },
    {
      id: 'ch01-s4',
      title: 'Desibel, Gürültü ve Filtreler',
      narration: `Gerçek alıcılar sıcaklığın yarattığı bir gürültü denizinde yüzer. Oda sıcaklığında bu deniz, her hertz için yaklaşık eksi yüz yetmiş dört dBm'dir. Bant genişliğini on kat artırırsanız gürültü tabanı on desibel yükselir. Mühendisler bu yüzden güçleri desibel ölçeğinde konuşur: çarpımlar toplama, üstel oranlar yönetilebilir sayılara dönüşür. Sinyalin gürültü denizinin ne kadar üstünde kaldığına sinyal-gürültü oranı, kısaca SNR diyoruz. Peki sinyali gürültüden nasıl ayırırız? Doğrusal sistemler, dürtü yanıtıyla tanımlanır; çıkış girişin bu yanıtla konvolüsyonudur. Frekans uzayında ise konvolüsyon sihirli biçimde çarpıma dönüşür: filtre, sinyalin spektrumunu şekillendirir.`,
    },
  ],
  quiz: [
    {
      q: 'Frekansı 100 Hz olan bir sinüsün periyodu ve açısal frekansı nedir?',
      options: ['10 ms ve 100 rad/s', '10 ms ve 200π ≈ 628 rad/s', '100 ms ve 100π rad/s', '1 ms ve 628 rad/s'],
      answer: 1,
      explain: 'T = 1/f = 1/100 = 0,01 s = 10 ms; ω = 2πf = 200π ≈ 628 rad/s.',
    },
    {
      q: 'Bir alıcının bant genişliği 10 katına çıkarılır, diğer her şey sabit kalırsa termal gürültü tabanı ve SNR nasıl değişir?',
      options: [
        'Gürültü tabanı 10 dB artar, SNR yaklaşık 10 dB azalır.',
        'Gürültü tabanı değişmez, SNR 10 dB artar.',
        'Gürültü tabanı 3 dB artar, SNR değişmez.',
        'Gürültü tabanı 10 dB azalır, SNR 10 dB artar.',
      ],
      answer: 0,
      explain: 'Termal gürültü P = kTB bant genişliğiyle doğru orantılıdır; 10 kat bant = +10 dB gürültü. Sinyal gücü aynıysa SNR 10 dB düşer.',
    },
  ],
};
