export default {
  id: 10,
  number: '10',
  label: 'RV32I TASARIMI',
  title: 'İşlemci Tasarımı: RV32I',
  subtitle: 'Açık komut seti, tek döngü veri yolu, komut kod çözme, çok döngü ve pipeline.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: 'cpu',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'RISC-V: Açık Bir Sözleşme',
      narration: `RISC-V, California Üniversitesi Berkeley'de Krste Asanović, Andrew Waterman, Yunsup Lee ve David Patterson önderliğinde geliştirilen açık komut seti mimarisidir. Kimseye lisans ücreti ödemeden kendi işlemcinizi tasarlayabilir, üretebilir ve yazılım geliştirebilirsiniz. En temel 32 bitlik taban olan RV32I, otuz iki adet genel amaçlı yazmaç içerir; sıfır numaralı yazmaç her zaman sıfır okunur. Komutlar sabit otuz iki bit uzunluğundadır ve kırk temel komut, altı biçim olan R, I, S, B, U ve J formatlarına yayılır. Çarpma, bölme, kayan nokta ve sıkıştırılmış komutlar isteğe bağlı eklentilerdir. Bu sadelik, küçük bir FPGA'da bile gerçek bir işlemci kurmayı mümkün kılar. Yazmaç adları da gelenekseldir: yığın işaretçisi x2, dönüş adresi x1, sıfır yazmacı x0 gibi. Açık standart, üniversite projelerinden ticari yongalara kadar aynı komut setini paylaştırır.`,
    },
    {
      id: 'ch10-s2',
      title: 'Tek Döngü Veri Yolu',
      narration: `Tek döngülü bir işlemci her komutu bir saat çevriminde tamamlar. Veri yolu program sayacıyla başlar: adres komut belleğine gider, okunan otuz iki bitlik komut yazmaç dosyasından iki kaynağı okur, hemen değer üretilir, ALU işlemi yapar, gerekirse veri belleğine erişilir ve sonuç yazmacıya geri yazılır. Kontrol birimi opcode, funct3 ve funct7 alanlarına bakarak her çoklayıcının seçimini ve bellek yazma iznini belirler. En uzun yol genellikle yükleme komutudur: komut belleği, yazmaç dosyası, ALU, veri belleği ve geri yazma art arda gelir. Bu yüzden saat periyodu bu uzun yola göre seçilmek zorundadır. Kontrol sinyalleri kayıtçı yazma, bellek okuma, bellek yazma, dal ve ALU işlemi seçimidir. Bu sinyallerin hepsi paralel çalışır; başarısız bir zamanlama tek bir komutu bile bozabilir.`,
    },
    {
      id: 'ch10-s3',
      title: 'Komut Formatları ve Kod Çözme',
      narration: `Her RV32I komutunun en düşük yedi biti opcode, yani işlem kodudur. R formatında iki kaynak yazmaç, hedef yazmaç, işlem seçen funct3 ve funct7 alanları vardır. I formatında on iki bitlik işaretli bir hemen değer bulunur; yükleme, addi ve jalr bu biçimdedir. S formatı saklama komutları içindir ve hemen değeri iki parçaya bölünür. B ve J formatlarındaki dallanma ve atlama ofsetleri ise donanımı basitleştirmek için bilinçli olarak karıştırılmış bit sıralarıyla kodlanır. Bütün hemen değerler işaret genişletmeye tabidir. Kod çözücü, otuz iki telden opcode ve işlev alanlarını ayırıp kontrol sinyallerine çeviren bir LUT ağıdır. Böylece hedef adres ve atlama hedefi aynı toplama ağını kullanır; bu da donanımı küçültür.`,
    },
    {
      id: 'ch10-s4',
      title: 'Çok Döngülü ve Pipeline’lı',
      narration: `Tek döngülü işlemci basit ve doğrulanması kolaydır, ancak her komut en yavaş komut kadar bekler. Çok döngülü tasarım ALU'yu ve belleği birden fazla çevrimde yeniden kullanır; saat daha kısa olur, fakat komut başına üç ile beş çevrim harcanır. Beş aşamalı pipeline ise komut getirme, kod çözme, yürütme, bellek ve geri yazma aşamalarını üst üste bindirir. Ideal koşullarda her çevrim bir komut tamamlanır ve saat kısa kalır. Böylece komut başına ortalama çevrim bir olsa bile başarım tek döngüyü kat kat aşar. Bedeli, veri ve dal tehlikelerini çözen ileri besleme, durdurma ve tahmin donanımıdır. Pipeline’ın avantajını görmek için komut sayısı büyüdükçe çevrim başına tamamlanan işe bakmak gerekir.`,
    },
    {
      id: 'ch10-s5',
      title: 'Kendi İşlemcin: Hello RV32I',
      narration: `Şimdi bir programı bizim küçük işlemcimizde çalıştıralım. Amaç birden ona kadar sayıları toplamak: sonuç elli beş, yani on altılık tabanda otuz yedi olmalı. Program bir sayacı artırır, toplama ekler, bellekte bir karşılaştırma değeri tutar ve dal komutuyla döngüyü sürdürür. Her komut gerçek RV32I kodlamasıyla komut belleğine yazılır. İşlemci çalıştıkça yazmaçların ve belleğin nasıl değiştiğini adım adım izleyebiliriz. Sonuç, bellek eşlemeli genel amaçlı çıkış kaydına yazıldığında LED'ler yanar. Bu küçük sistem; işlemci, komut belleği, veri belleği ve giriş çıkış birimiyle gerçek bir çipin minyatür bir örneğidir. Aynı programı tek döngülü, çok döngülü ve beş aşamalı pipeline üzerinde çalıştırıp çevrim sayılarını karşılaştırmak öğreticidir.`,
    },
  ],
  quiz: [
    {
      q: 'RV32I’da x0 yazmacının özel görevi nedir?',
      options: [
        'Her zaman sıfır okunur; yazma girişimleri yok sayılır',
        'Dönüş adresini saklar',
        'Yığın işaretçisidir',
        'Yalnızca çarpma sonucunu tutar',
      ],
      answer: 0,
      explain: 'x0 sabit sıfır yazmacıdır; okunduğunda daima 0 verir ve yapılan yazmalar etkisizdir. RISC-V’de sık kullanılan bir sadeleştirmedir (ör. nop = addi x0, x0, 0).',
    },
    {
      q: 'Beş aşamalı bir pipeline’da `lw x1, 0(x2)` komutunu hemen izleyen `add x3, x1, x4` komutu için genellikle ne gerekir?',
      options: [
        'Hiçbir şey; ileri besleme tek başına yeterlidir',
        'Tek çevrimlik bir durdurma (bubble), çünkü yükleme verisi MEM aşaması sonunda hazırdır',
        'İki çevrimlik durdurma ve pipeline’ın boşaltılması',
        'Dallanma tahmini devre dışı bırakılması',
      ],
      answer: 1,
      explain: 'ALU-ALU bağımlılıkları EX→EX ileri beslemesiyle çözülür; ancak yükleme sonucu MEM sonunda geldiği için bir sonraki komutun EX aşamasına yetişmez, hazard birimi bir çevrimlik kabarcık ekler.',
    },
  ],
};
