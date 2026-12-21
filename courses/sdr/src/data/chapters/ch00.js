export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Radyoyu Yazılımla Yapmak',
  subtitle: 'Antenden gelen dalgayı sayıya çevirip geri kalan her şeyi kodla kurmak: yazılım tanımlı radyonun vaadi budur.',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Antenden Bit\'e: Yeni Bir Radyo',
      narration: `Bir radyo alıcısını düşünün: anten, filtre, yükselteç, karıştırıcı, demodülatör ve hoparlör. Geleneksel radyoda bu zincirin her halkası ayrı bir donanımdır ve yalnızca kendi işini yapar. Yazılım tanımlı radyoda ise sinyal, antene olabildiğince yakın bir yerde sayısallaştırılır; bundan sonraki filtreleme, aşağı çevirme ve demodülasyon işlemlerinin tamamı bilgisayarda akan kodla yapılır. Aynı donanım, farklı bir yazılımla bir anda uçak takip alıcısına, bir anda da meteoroloji uydusu yer istasyonuna dönüşebilir. Bu bölümde bu zinciri baştan sona kuracağız. Radyoyu donanımdan yazılıma taşımak, onu yeniden programlanabilir bir ölçüm aletine dönüştürür.`,
    },
    {
      id: 'ch00-s2',
      title: 'Kara Kutudan Açık Kaynağa',
      narration: `Geleneksel bir süperheterodin alıcıda kanal seçimi bir kristal filtrenin dar geçiş bandına, demodülasyon ise sabit bir devreye bağlıdır. Başka bir modülasyonu dinlemek için lehim makinesine ihtiyaç duyarsınız. Yazılım tanımlı radyoda bant genişliği, merkez frekans ve demodülasyon türü birer değişkendir. Yine de her şey yazılım değildir: ön uçtaki düşük gürültülü yükselteç, bant geçiren filtre ve analog sayısal dönüştürücü hâlâ fizikseldir ve performansın tavanını belirler. İyi bir SDR tasarımı, doğru örnekleme hızı ile temiz bir analog ön ucu birleştirir. Yazılım güncellemesiyle yeni bir demodülatör eklemek, yeni bir kart satın almaktan çok daha hızlıdır.`,
    },
    {
      id: 'ch00-s3',
      title: 'Lamarr\'dan USRP\'ye: Fikrin Tarihi',
      narration: `Fikrin kökleri bir hayli eskiye uzanır. Tesla ve Marconi'nin deneyleri radyonun doğuşunu müjdeledi. Bin dokuz yüz kırk ikide Hedy Lamarr ile George Antheil, frekans atlamalı bir haberleşme sistemi için patent aldı. Doksanlı yıllarda askeri SPEAKeasy programı sayısal sinyal işlemcilerle çok bantlı radyoyu denedi. İki binli yıllarda GNU Radio ve Ettus USRP açık kaynak yazılım radyo ekosistemini kurdu. İki bin on ikide ucuz DVB-T alıcı çiplerinin ham IQ çıkışı keşfedildi; RTL-SDR doğdu. Ardından HackRF ve düşük maliyetli geniş bant kartlar geldi. Bugün topluluklar kendi uydu yer istasyonlarını kuruyor. Yalnızca açık ve yasal yayınları dinlemeyi ilke edineceğiz.`,
    },
  ],
  quiz: [
    {
      q: 'Yazılım tanımlı radyoyu geleneksel alıcıdan ayıran temel özellik nedir?',
      options: [
        'Antenin yerini tamamen yazılımın alması',
        'Sinyalin analog sayısal dönüştürücüyle sayısallaştırıldıktan sonra filtreleme ve demodülasyonunun yazılımla yapılması',
        'Yalnızca sayısal modülasyonları dinleyebilmesi',
        'Hiç analog bileşen içermemesi',
      ],
      answer: 1,
      explain: 'SDR, analog ön uçtan sonra sinyali örnekler; kanal seçimi, aşağı çevirme ve demodülasyon gibi işlemler işlemcide çalışan yazılımla yapılır. Anten, LNA ve ADC hâlâ fiziksel bileşenlerdir.',
    },
    {
      q: 'Hedy Lamarr ve George Antheil’in 1942 tarihli patenti hangi fikri içeriyordu?',
      options: [
        'Süperheterodin alıcı',
        'Sayısal darbe kod modülasyonu',
        'Frekans atlamalı (frequency hopping) haberleşme',
        'Faz kilitli döngü',
      ],
      answer: 2,
      explain: 'US 2.292.387 numaralı patent, verici ve alıcının senkron biçimde frekans değiştirdiği bir gizli haberleşme sistemini tarif eder; bu fikir günümüz yayma spektrum ve frekans atlama sistemlerinin öncüsüdür.',
    },
  ],
};
