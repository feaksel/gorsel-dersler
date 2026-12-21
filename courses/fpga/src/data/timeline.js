// Tarihçe — 16 durak; görseller Wikimedia Commons'tan (lisans/atıf bilgileriyle)
export const timeline = [
  {
    year: '1837–1937', title: 'Röle: elektrikle çalışan mantık', ch: 1, img: 'img/history/relay.webp',
    text: 'Telgraf röleleri, zayıf elektrik sinyalini mıknatısla mekanik bir kontağa dönüştürdü. Açık/kapalı kontaklar Boolean mantığının ilk fiziksel kapılarıydı; 1930’larda Zuse’nin röleli makineleri ikili hesaplamaya uzanacaktı.',
    credit: 'AZ7 küçük sinyal rölesi (~1985), Revox B215’ten · Retired electrician, CC0, Wikimedia Commons',
  },
  {
    year: '1904', title: 'Vakum tüpü: elektronik yükselteç ve anahtar', ch: 0, img: 'img/history/vacuum-tube.webp',
    text: 'John Ambrose Fleming’in diyot tüpü ve Lee de Forest’ın triyodu, elektrik akımını mekanik parça olmadan kontrol etmeyi sağladı. Tüpler ilk elektronik bilgisayarların hızlı ama büyük, sıcak ve güvenilmez anahtarları oldu.',
    credit: 'Triyot vakum tüpleri, Musée Bolo (EPFL) · Rama & Musée Bolo, CC BY-SA 2.0 FR, Wikimedia Commons',
  },
  {
    year: '1946', title: 'ENIAC: on binlerce tüp', ch: 0, img: 'img/history/eniac.webp',
    text: 'Yaklaşık 18.000 vakum tüpüyle çalışan ENIAC, saniyede binlerce toplama yapabiliyordu. Tüplerin sık sık değiştirilmesi gerekiyordu; bu deneyim, daha küçük ve dayanıklı anahtar arayışını hızlandırdı.',
    credit: 'ENIAC’te tüp değiştiren teknisyen (ABD Ordusu fotoğrafı, M. Weik) · Public domain, Wikimedia Commons',
  },
  {
    year: '1947', title: 'Transistör: Bell Laboratuvarları', ch: 0, img: 'img/history/transistor.webp',
    text: 'John Bardeen, Walter Brattain ve William Shockley nokta-temaslı transistörü gösterdi. Transistör; tüpün büyüklüğünü, ısısını ve kırılganlığını ortadan kaldırarak tümleşik devrelerin ve mikroişlemcilerin yolunu açtı.',
    credit: 'İlk transistörün 1997 tarihli kopyası (Lucent) · Federal employee, Public domain, Wikimedia Commons',
  },
  {
    year: '1960’lar', title: 'TTL ve MSI: kutu kutu mantık', ch: 1, img: 'img/history/ttl.webp',
    text: '74-serisi TTL yongaları, AND/OR/NOT kapılarını plastik kılıflara taşıdı. 7400 dört NAND, 74138 decoder, 74181 ALU gibi orta ölçekli tümleşik devreler (MSI) on yıllarca kart üzerinde dijital sistemlerin omurgası oldu.',
    credit: '74LS00 dörtlü 2 girişli NAND (düşük güçlü Schottky TTL) · Mister rf, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '1970’ler', title: 'PAL, PLA ve GAL: kullanıcının programladığı mantık', ch: 2, img: 'img/history/gal.webp',
    text: 'Programlanabilir mantık dizileri, birçok ayrık TTL yongasının işini tek kutunun içine sigorta veya EEPROM hücreleriyle aldı. Kullanıcı AND-OR düzlemini kendisi tanımlıyor; aynı aygıt farklı devreleri gerçekleştirebiliyordu.',
    credit: 'GAL16V8 programlanabilir mantık aygıtının kalıbı (National Semiconductor) · Epop, CC BY-SA 3.0, Wikimedia Commons',
  },
  {
    year: '1971', title: 'Intel 4004: ilk ticari tek çip mikroişlemci', ch: 10, img: 'img/history/intel4004.webp',
    text: 'Intel 4004, 2.300 civarı transistörle 4 bitlik bir işlemciyi tek yongada topladı. Programı bir bellekten okuyup yorumlayan bu küçük çip, yazılımla değiştirilebilen donanım çağını başlattı.',
    credit: 'Intel 4004 (açılmış kılıf), 1971 · the Science Museum, CC BY 4.0, Wikimedia Commons',
  },
  {
    year: '1971', title: '4004’ün maske düzeni: karmaşıklığın haritası', ch: 10, img: 'img/history/intel4004-layout.webp',
    text: 'Aynı yılın geliştirme aşamasından kalan 4004 maske çizimi, işlemcinin nasıl düzenli bir hücre ve yönlendirme ızgarasına yerleştirildiğini gösterir. Bugün milyarlarca transistörlü çipler de aynı yerleştirme-yönlendirme fikriyle tasarlanır.',
    credit: 'Intel 4004 geliştirme maske düzeni (1971) · Wolfgang Stief / Pittigrilli, CC0, Wikimedia Commons',
  },
  {
    year: '1985', title: 'Xilinx XC2064: ilk ticari FPGA', ch: 5, img: 'img/history/xc2018.webp',
    text: 'XC2064, 1985’te 64 yapılandırılabilir mantık bloğuyla (her birinde iki 3 girişli LUT) piyasaya çıktı. “Logic Cell Array” olarak anılan bu aygıt, kullanıcının kapıları ve bağlantıları SRAM yapılandırmasıyla tanımlamasına izin verdi. Fotoğraftaki XC2018 ise 1986’da gelen ikinci LCA ailesindendir.',
    credit: 'Xilinx XC2018-50 PC84C LCA · Swtpc6800 Michael Holley, CC0, Wikimedia Commons',
  },
  {
    year: '2000’ler', title: 'FPGA’lar haberleşme ve gömülü sistemlere girdi', ch: 5, img: 'img/history/altera-fpga.webp',
    text: 'SRAM tabanlı FPGA’lar, çoklu protokol köprüleri, hat kartları ve hızlı prototipleme için standart hâle geldi. Altera ACEX gibi düşük maliyetli aileler, yönlendirici ve sunucu kartlarında ayrı bir çip olarak bile kullanıldı.',
    credit: 'Altera ACEX EP1K50FC256-1 FPGA (Cisco 3800 serisi sunucu kartından) · Crazyblocks, CC0, Wikimedia Commons',
  },
  {
    year: '2012', title: 'Zynq-7000: SoC FPGA yaygınlaşıyor', ch: 11, img: 'img/history/zedboard.webp',
    text: 'İşlemci çekirdekleriyle (ARM) FPGA kumaşını aynı silikonda birleştiren SoC FPGA’lar, yazılım esnekliği ile donanım hızlandırmayı tek karta getirdi. ZedBoard bu dönemin eğitim ve prototip topluluğunda en bilinen kartlarından biri oldu.',
    credit: 'Xilinx ZedBoard geliştirme kartı, Embedded World 2014 · Ordercrazy, CC0, Wikimedia Commons',
  },
  {
    year: '2014', title: 'FPGA ekosistemi: modüller ve açık kaynak akışlar', ch: 5, img: 'img/history/fpga-module.webp',
    text: 'FPGA üreticileri çekirdek çipleri kadar sistem modülleri, taşıyıcı kartlar ve araç akışlarıyla da yarışıyordu. Fuar standlarındaki “Everything FPGA” söylemi, teknolojinin artık tek bir çipten çok bir tasarım ekosistemi olduğunu özetliyordu.',
    credit: 'Embedded World 2014, Enclustra FPGA standı · Ordercrazy, CC0, Wikimedia Commons',
  },
  {
    year: '2016', title: 'HiFive1: RISC-V silikonda', ch: 10, img: 'img/history/hifive1.webp',
    text: '2011’de Berkeley’de doğan açık RISC-V komut seti, 2016’da SiFive’ın HiFive1 kartındaki FE310 yongasıyla uygun fiyatlı bir geliştirme kartına indi. Artık herkes kendi işlemcisini tasarlayıp ürettirebilirdi.',
    credit: 'SiFive HiFive1 (FE310 RISC-V) geliştirme kartı · Gareth Halfacree, CC BY-SA 2.0, Wikimedia Commons',
  },
  {
    year: '2019', title: 'RISC-V mikrodenetleyiciler: GD32VF103', ch: 10, img: 'img/history/nanofront.webp',
    text: 'Çinli üreticiler RISC-V çekirdeklerini düşük maliyetli mikrodenetleyicilere taşıdı. GD32VF103 tabanlı Sipeed Longan Nano gibi kartlar, açık komut setini hobici ve öğrenci projelerinde yaygınlaştırdı.',
    credit: 'Sipeed Longan Nano ön yüz (GD32VF103 RISC-V) · Popolon, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2021', title: 'LicheeRV: RISC-V ile Linux', ch: 11, img: 'img/history/licheerv.webp',
    text: 'Allwinner D1 gibi uygulama sınıfı RISC-V SoC’lar, Linux çalıştırabilen tek kart bilgisayarları mümkün kıldı. LicheeRV Dock, açık kaynak çekirdekleri düşük maliyetli gömülü Linux sistemlerine taşıyan örneklerden biri oldu.',
    credit: 'LicheeRV Dock (RISC-V SoM taşıyıcı kartı) · Popolon, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2022 → 2026', title: 'Ucuz FPGA çağı ve açık araç zincirleri', ch: 12, img: 'img/history/tangnano.webp',
    text: 'Gowin Tang Nano 9K gibi on dolarlık seviyedeki FPGA kartları, ücretsiz ve açık kaynak sentez-STA araçlarıyla birleşince dijital tasarım öğrenmek için gereken donanım duvarını neredeyse sıfırladı. Bugün masanızda bir FPGA, ekranınızda bir editörle kendi işlemcinizi üretebilirsiniz.',
    credit: 'Sipeed Tang Nano 9K (Gowin GW1NR-9) · Popolon, CC0, Wikimedia Commons',
  },
];
