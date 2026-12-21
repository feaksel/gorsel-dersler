// Tarihçe — 15 durak; görseller Wikimedia Commons'tan (lisans/atıf bilgileriyle)
export const timeline = [
  {
    year: '1887', title: 'Hertz elektromanyetik dalgaları kanıtlıyor', ch: 0, img: 'img/history/hertz.webp',
    text: 'Heinrich Rudolf Hertz, kıvılcım aralıklı verici ve halka alıcıyla elektromanyetik dalgaların varlığını deneysel olarak gösterdi; dalgaların ışık hızıyla yayıldığını ölçtü. Frekans birimine onun adı verildi.',
    credit: 'Heinrich Rudolf Hertz portresi · Robert Krewaldt, Public domain, Wikimedia Commons',
  },
  {
    year: '1901', title: 'Marconi: Atlantik ötesi radyo', ch: 0, img: 'img/history/marconi.webp',
    text: 'Guglielmo Marconi’nin ekibi 12 Aralık 1901’de İngiltere’den Newfoundland’a “S” harfini gönderdiğini duyurdu. Kıvılcım vericileri kısa sürede gemilerde ve kıyı istasyonlarında yaygınlaştı.',
    credit: 'Guglielmo Marconi portresi · Pach Brothers, Public domain, Wikimedia Commons',
  },
  {
    year: '1942', title: 'Lamarr–Antheil: frekans atlama patenti', ch: 0, img: 'img/history/lamarr.webp',
    text: 'Hedy Lamarr ve George Antheil’in 1941’de başvurduğu, 11 Ağustos 1942’de verilen ABD 2.292.387 numaralı patent, verici ve alıcının piyano rulosu gibi senkron atladığı bir gizli haberleşme sistemi tarif ediyordu. Fikir, yayma spektrumun öncüsü oldu.',
    credit: 'Hedy Lamarr, 1944 tanıtım fotoğrafı · Public domain, Wikimedia Commons',
  },
  {
    year: '1965', title: 'Cooley–Tukey: hızlı Fourier dönüşümü', ch: 4, img: null,
    text: 'James Cooley ve John Tukey’in yayımladığı radix-2 algoritma, DFT’yi N²’den (N/2)·log₂N işleme indirdi. FFT, sayısal sinyal işlemenin ve gerçek zamanlı spektrum analizinin önünü açtı.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1970’ler', title: 'Spektrum analizörleri ve ortalama', ch: 4, img: 'img/history/spectrum-analyzer.webp',
    text: 'Analog süpürmeli spektrum analizörleri ortalama, tepe ve veri tutma kiplerini sundu. Günümüz SDR spektrum ekranlarındaki “ortalama sayısı”, RBW ve tepe dedektörü kavramlarının çoğu bu cihazlardan miras kaldı.',
    credit: 'NEC 440A Mini-Ubiquitous spektrum analizörü · Jeff Keyzer, CC BY-SA 2.0, Wikimedia Commons',
  },
  {
    year: '1980’ler', title: 'DSP çipleri sayısal alıcıları mümkün kılıyor', ch: 3, img: null,
    text: 'Tek çipte çarpma-topla yapan sayısal sinyal işlemciler (ör. TI TMS320 ailesi) ve hızlı ADC’ler, filtreleme ve demodülasyonu donanım devrelerinden yazılıma taşımaya başladı.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1992', title: 'SPEAKeasy: yeniden programlanabilir radyo', ch: 0, img: null,
    text: 'DARPA’nın SPEAKeasy programı (1992–1995), sayısal sinyal işlemcilerle çok bantlı ve çok kipli çalışabilen, işlevi yazılımla değişen askeri radyo prototipleri geliştirdi. “Yazılım radyosu” fikri somutlaştı.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '2001', title: 'GNU Radio doğuyor', ch: 9, img: 'img/history/gnurdio.webp',
    text: 'Eric Blossom’un başlattığı GNU Radio, blok tabanlı akış grafikleriyle SDR geliştirmeyi açık kaynağa taşıdı. Bugün hâlâ derslerde ve araştırmada kullanılan ortak bir platformdur.',
    credit: 'GNU Radio Companion 3.8.1.0 ekran görüntüsü · Marcusmueller ettus, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2005', title: 'Ettus USRP1: erişilebilir SDR donanımı', ch: 1, img: 'img/history/usrp.webp',
    text: 'Ettus Research’ün USRP1 kartı, değiştirilebilir RF kız kartları ve USB üzerinden GNU Radio ile çalışan görece uygun fiyatlı bir donanım sundu. USRP ailesi üniversite laboratuvarlarının standardı hâline geldi.',
    credit: 'Ettus USRP1 · Polvi, Public domain, Wikimedia Commons',
  },
  {
    year: '2010’lar', title: 'ADS-B topluluk ağları', ch: 10, img: 'img/history/aircraft.webp',
    text: 'Ucuz SDR alıcıları ve açık kaynak demodülatörler (ör. dump1090 türevleri), 1090 MHz’deki açık ADS-B yayınlarını toplayıp uçuş verilerini paylaşan gönüllü ağların doğmasını sağladı.',
    credit: 'Airbus A320-214 · Pedro Aragão, CC BY-SA 3.0, Wikimedia Commons',
  },
  {
    year: '2012', title: 'RTL-SDR keşfi', ch: 0, img: 'img/history/rtl-sdr.webp',
    text: 'Araştırmacılar, Realtek RTL2832U tabanlı ucuz DVB-T USB çubuklarının ham IQ örneği dışa verebildiğini gösterdi. Böylece 20–30 dolar düzeyinde bir SDR donanımı milyonlarca kişiye ulaştı.',
    credit: 'RTL-SDR dongle · Joeceads, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2014', title: 'HackRF One ile açık donanım SDR', ch: 1, img: 'img/history/hackrf.webp',
    text: 'Michael Ossmann’ın tasarladığı HackRF One, 2014’teki Kickstarter kampanyasıyla geniş kitlelere ulaştı. 1 MHz–6 GHz aralığı, 20 MS/s örnekleme ve açık donanım tasarımı onu öğretim ve güvenlik araştırmalarında popüler kıldı.',
    credit: 'HackRF One PCB · wdwd, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2018', title: 'ADALM-PLUTO ve RFSoC çağı', ch: 1, img: 'img/history/fpga.webp',
    text: 'Analog Devices, 2018’de 325 MHz–3,8 GHz aralığında 12 bit ve 61,44 MS/s destekli, TX/RX yapabilen düşük maliyetli ADALM-PLUTO’yu sundu. Aynı yıllarda RFSoC çipleri ADC/DAC, FPGA ve işlemciyi tek pakette birleştirmeye başladı.',
    credit: 'Altera Cyclone 10 LP FPGA geliştirme kartı · Antti Lukats, CC0, Wikimedia Commons',
  },
  {
    year: '2020’ler', title: 'Açık kaynak uydu yer istasyonları', ch: 12, img: 'img/history/ground-station.webp',
    text: 'Küçük uyduların (CubeSat, LEO) artmasıyla SDR + açık kaynak demodülasyon tabanlı yer istasyonları üniversitelerde ve topluluklarda yaygınlaştı. NOAA-15’in 19 Ağustos 2025’te emekliye ayrılmasıyla APT yayınları da tarihe karıştı; kayıtlar arşivlerde yaşıyor.',
    credit: 'Aalto-1 uydu yer istasyonu anteni · Aalto-yliopisto, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2026', title: 'Geniş bant, yapay zekâ ve dağıtık diziler', ch: 12, img: 'img/history/yagi.webp',
    text: 'Doğrudan RF örnekleyen GHz bantlı dönüştürücüler, yapay öğrenmeyle sinyal sınıflandırma ve çok alıcılı TDOA/interferometri sistemleri yarının radyosunu şekillendiriyor. Temel ise değişmedi: IQ, FFT, senkronizasyon ve doğru mühendislik.',
    credit: '144 MHz Yagi antenler · Henryk Kotowski, CC BY 2.5, Wikimedia Commons',
  },
];
