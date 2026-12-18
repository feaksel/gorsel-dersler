// Tarihçe — 16 durak; tüm görseller Wikimedia Commons'tan (lisans/atıf bilgileriyle)
export const timeline = [
  {
    year: '1822', title: 'Fourier: ısıyı sinüzoidlere ayırmak', ch: 0, img: 'img/history/fourier.webp',
    text: 'Joseph Fourier, ısı akışı denklemlerini çözmek için fonksiyonları sinüzoidlere ayırdı. 1807 tarihli ilk mémoire ve 1822’de yayımlanan Théorie analytique de la chaleur, bugünkü Fourier dönüşümünün doğuşuydu.',
    credit: 'Jean-Baptiste Joseph Fourier portresi — Julien-Léopold Boilly, Public domain, Wikimedia Commons',
  },
  {
    year: '1928', title: 'Nyquist: hattan saniyede kaç örnek?', ch: 1, img: 'img/history/nyquist.webp',
    text: 'Harry Nyquist, telgraf hatlarında iletilebilecek en yüksek işaret hızını inceledi. “Certain Topics in Telegraph Transmission Theory” çalışması, örnekleme teoreminin ve Nyquist kriterinin temelini attı.',
    credit: 'Harry Nyquist anıt taşı (İsveç) — FredN, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '1928', title: 'Hartley: bilginin logaritmik ölçüsü', ch: 0, img: 'img/history/hartley.webp',
    text: 'Ralph Vinton Lyon Hartley, bilgi miktarının logaritma ile ölçülmesi gerektiğini ve sınırlı bant genişliği ile zamanın taşınabilecek sembol sayısını sınırladığını gösterdi. Shannon’un entropi kavramı bu fikrin üzerine kuruldu.',
    credit: 'R. V. L. Hartley portresi — aile arşivi, CC BY-SA 3.0, Wikimedia Commons',
  },
  {
    year: '1948', title: 'Shannon: bilgi teorisi', ch: 1, img: 'img/history/shannon.webp',
    text: 'Claude Elwood Shannon, “A Mathematical Theory of Communication” makalesiyle bit, entropi ve kanal kapasitesini tek bir matematiksel çerçevede tanımladı. Örnekleme teoreminin Shannon ayağı da bu dönemin ürünüdür.',
    credit: 'Claude E. Shannon (Bell Laboratories) — Tekniska museet arşivi, Public domain, Wikimedia Commons',
  },
  {
    year: '1960', title: 'Kalman: gürültü içinde en iyi kestirim', ch: 9, img: 'img/history/kalman.webp',
    text: 'Rudolf E. Kálmán, gürültülü ölçümlerden sistem durumunu özyinelemeli olarak kestiren filtresini yayımladı. Kalman filtresi ve Wiener filtresi, adaptif ve en iyi kestirim kuramının iki büyük sütunu oldu.',
    credit: 'Rudolf Kálmán — Gert-Martin Greuel, CC BY-SA 2.0 DE, Wikimedia Commons',
  },
  {
    year: '1965', title: 'Cooley–Tukey: FFT sıçraması', ch: 4, img: 'img/history/spectrum-analyzer.webp',
    text: 'James Cooley ve John Tukey, DFT’yi N·log₂N işlemle hesaplayan hızlı algoritmayı yayımladı; Gauss’un daha eski bir benzeri de vardı. FFT, spektrum analizörlerinden OFDM’e kadar her şeyi mümkün kıldı.',
    credit: 'Spektrum analizörü (868,8 MHz) — Giacomo Alessandroni, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '1970’ler', title: 'Ölçüm laboratuvarının analog çağı', ch: 1, img: 'img/history/oscilloscope.webp',
    text: 'Sayısal sinyal işleme yaygınlaşmadan önce laboratuvarların gözü analog osiloskoplardı. Tektronix 475A gibi yüksek bant genişlikli cihazlar, dalga formlarını gerçek zamanlı izleyerek DSP’nin doğrulanacağı ölçüm kültürünü kurdu.',
    credit: 'Tektronix 475A osiloskop — Pittigrilli, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '1982', title: 'Compact Disc: cebimizde 16 bit PCM', ch: 8, img: 'img/history/compact-disc.webp',
    text: 'Philips ve Sony’nin geliştirdiği CD standardı, 44,1 kHz örnekleme ve 16 bit PCM sesi tüketiciye taşıdı. Dijital ses, örnekleme ve hata düzeltme kodlarının ilk kitlesel zaferi oldu.',
    credit: 'Compact Disc — Arun Kulshreshtha, CC BY-SA 2.5, Wikimedia Commons',
  },
  {
    year: '1983', title: 'TMS32010: ilk büyük DSP ailesi', ch: 12, img: 'img/history/dsp32010.webp',
    text: 'Texas Instruments, 8 Nisan 1983’te TMS32010’u tanıttı. 16 bit sabit noktalı, değiştirilmiş Harvard mimarili ve tek çevrimde MAC yapabilen bu çip, gerçek zamanlı DSP’yi laboratuvardan ürüne taşıdı. Görsel, ikinci kaynak General Instrument DSP32010’un kalıbıdır.',
    credit: 'General Instrument DSP32010 kalıbı — Pauli Rautakorpi, CC BY 3.0, Wikimedia Commons',
  },
  {
    year: '1985', title: 'TMS32020: ikinci nesil DSP', ch: 12, img: 'img/history/tms32020.webp',
    text: 'TMS32010 ailesinin ardından gelen TMS32020, daha geniş bellek adreslemesi ve zengin komut setiyle sayısal filtreleri ve konuşma kodlayıcılarını daha karmaşık uygulamalara taşıdı.',
    credit: 'Texas Instruments TMS32020 — Konstantin Lanzet, CC BY 3.0, Wikimedia Commons',
  },
  {
    year: '1990’lar', title: 'DSP çipleri müzik ve efekt kutularında', ch: 12, img: 'img/history/dsp-guitar.webp',
    text: 'TMS320 ailesi gitar efekt işlemcilerinden sintezayzerlere kadar ses cihazlarına girdi. Sabit noktalı DSP’ler gecikme, yankı ve filtre algoritmalarını tek bir çipte gerçek zamanlı çalıştırabiliyordu.',
    credit: 'TMS320 tabanlı gitar efekt işlemcisi — Mataresephotos, CC BY 3.0, Wikimedia Commons',
  },
  {
    year: '1992', title: 'GSM ve cep telefonunda sayısal ses', ch: 12, img: 'img/history/nokia-1011.webp',
    text: 'İlk seri üretim GSM telefonu Nokia 1011, sayısal hücresel çağı simgeliyor. Ses kodlama, kanal eşitleme ve şifreleme gibi görevler cep telefonlarının içindeki DSP’lere düştü.',
    credit: 'Nokia 1011 — Jkbw, CC BY 3.0, Wikimedia Commons',
  },
  {
    year: '2009', title: 'Perseus: masaüstünde yazılım radyosu', ch: 11, img: 'img/history/perseus.webp',
    text: 'Yüksek hızlı ADC’ler ve FPGA tabanlı dijital aşağı çevirme, kısa dalga dinleyicilerine yazılım tanımlı radyo kalitesi getirdi. Perseus gibi alıcılar tüm demodülasyonu bilgisayara bıraktı.',
    credit: 'Perseus SDR alıcısı — g7ahn, CC BY 2.0, Wikimedia Commons',
  },
  {
    year: '2011', title: 'FUNcube Dongle: uydu için SDR', ch: 11, img: 'img/history/funcube.webp',
    text: 'FUNcube Dongle, amatör uydu alıcılarını ucuz ve taşınabilir bir USB SDR cihazına kavuşturdu. Böylece öğrenciler ve amatörler gerçek uydu sinyallerini kendi yazdıkları DSP zincirleriyle çözebildi.',
    credit: 'FUNcube Dongle Pro — Jeff Keyzer, CC BY-SA 2.0, Wikimedia Commons',
  },
  {
    year: '2012', title: 'RTL-SDR: 20 dolarlık devrim', ch: 11, img: 'img/history/rtl-sdr.webp',
    text: 'DVB-T televizyon USB belleklerinin RTL2832U yongasının ham I/Q örnekleri verebildiği keşfedildi. RTL-SDR hareketi, yazılım tanımlı radyoyu ve DSP öğrenimini kitleselleştirdi.',
    credit: 'RTL-SDR alıcı düzeneği — Joeceads, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2015', title: 'Rad1o: açık donanımlı SDR platformu', ch: 11, img: 'img/history/rad1o.webp',
    text: 'Chaos Computer Club’ın kamp için tasarladığı Rad1o, açık donanım ve yazılımla geniş bantlı bir SDR platformu sundu. Günümüzde SDR, araştırmadan güvenlik testlerine kadar geniş bir alanda standart araç oldu.',
    credit: 'Rad1o (2) — ubahnverleih, CC0, Wikimedia Commons',
  },
];
