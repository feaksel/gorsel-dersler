// Tarihçe — 15 durak; 11 durakta Wikimedia Commons arşiv fotoğrafı
export const timeline = [
  {
    year: '1948', title: 'Shannon: Enformasyon Teorisi', ch: 1, img: 'img/history/shannon.webp',
    text: 'Claude Shannon, “A Mathematical Theory of Communication” makalesiyle bit, entropi ve kanal kapasitesini tanımladı. Kapasiteye ulaşan kodların var olduğunu kanıtladı ama nasıl kurulacağını açık bıraktı.',
    credit: 'Claude E. Shannon (Konrad Jacobs / MFO, Oberwolfach) · CC BY-SA 2.0 DE, Wikimedia Commons',
  },
  {
    year: '1950', title: 'Hamming: İlk Hata Düzelten Kod', ch: 3, img: 'img/history/eniac.webp',
    text: 'Richard Hamming, Bell System Technical Journal’daki “Error Detecting and Error Correcting Codes” makalesiyle Hamming(7,4)’ü ve Hamming uzaklığını verdi. Aynı dönemde erken elektronik bilgisayarlar (ENIAC vb.) güvenilir bellek ve veri yolları için kodlara ihtiyaç duyuyordu.',
    credit: 'ENIAC başında Glen Beck ve Betty Snyder (U.S. Army, PD) · Wikimedia Commons',
  },
  {
    year: '1960', title: 'Reed–Solomon: Cebirsel Kodlar', ch: 4, img: null,
    text: 'Irving Reed ve Gustave Solomon, “Polynomial Codes over Certain Finite Fields” ile sonlu cisimler üzerinde çalışan, patlama hatalarına dayanıklı MDS kodlarını tanıttı. Yıllar sonra CD, DVD, uydu ve derin uzayın standardı olacaklardı.',
    credit: 'Özgün teknik illüstrasyon (1960 makalesi: J. SIAM 8(2), 300–304)',
  },
  {
    year: '1962', title: 'Gallager: LDPC Kodları', ch: 7, img: 'img/history/gallager.webp',
    text: 'Robert G. Gallager, MIT doktora çalışmasını “Low-Density Parity-Check Codes” adıyla yayımladı: seyrek H matrisi, düzenli (dv, dc) tasarımı ve mesaj geçişli çözücü. Hesap gücü yetmediği için fikir 1990’lara dek uykuda kaldı.',
    credit: 'Robert G. Gallager (Marie Gallager, 2014) · CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '1967', title: 'Viterbi Algoritması', ch: 5, img: 'img/history/viterbi.webp',
    text: 'Andrew J. Viterbi, kafes üzerinde en olası yolu durum sayısıyla doğrusal karmaşıklıkla bulan dinamik programlama algoritmasını yayımladı. Yumuşak kararla birleşince uydu modemlerinin ve derin uzayın vazgeçilmezi oldu.',
    credit: 'Andrew J. Viterbi (Canyigitozen, 2005) · CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '1968–69', title: 'Berlekamp–Massey, Chien, Forney', ch: 4, img: null,
    text: 'Elwyn Berlekamp ve James Massey hata bulucu polinomu en kısa LFSR olarak çözerken; Robert Chien kök aramasıyla hata konumlarını, David Forney hata büyüklüklerini hesapladı. Reed–Solomon böylece pratikte çözülebilir oldu.',
    credit: 'Özgün teknik illüstrasyon',
  },
  {
    year: '1977', title: 'Voyager: RS + Evrişimli Kod', ch: 5, img: 'img/history/voyager.webp',
    text: 'Voyager 1 ve 2, 1977’de fırlatıldı. K=7, oran 1/2 (171,133)₈ evrişimli iç kod ve Viterbi çözücü tüm görevde çalıştı; 1986 Uranüs ve 1989 Neptün karşılaşmalarında dışta serpiştirilmiş RS(255,223) devreye girdi.',
    credit: 'Voyager uzay aracı NASA çizimi · PD-USGov-NASA, Wikimedia Commons',
  },
  {
    year: '1982', title: 'CD ve CIRC: RS Günlük Hayatta', ch: 4, img: 'img/history/cd.webp',
    text: 'Philips ve Sony’nin Compact Disc standardı, çapraz geçmeli iki Reed–Solomon katmanı (CIRC: RS(32,28) ve RS(28,24)) ile parmak izi ve çizik hatalarını bastırdı. DVD daha sonra (208,192)×(182,172) RS çarpım kodunu kullandı.',
    credit: 'Compact Disc (Arun Kulshreshtha) · CC BY-SA 2.5, Wikimedia Commons',
  },
  {
    year: '1993', title: 'Turbo Kodlar: Sınıra 0,5 dB', ch: 6, img: null,
    text: 'Claude Berrou, Alain Glavieux ve Punya Thitimajshima, ICC 1993 Cenevre’de paralel birleştirilmiş iki RSC kodlayıcı ve yinelemeli yumuşak çözümlemeyle 10⁻⁵ BER’e 0,7 dB’de ulaştı. Kodlama dünyası bir gecede değişti.',
    credit: 'Özgün teknik illüstrasyon (Berrou vd., ICC 1993)',
  },
  {
    year: '1996', title: 'LDPC Yeniden Keşfediliyor', ch: 7, img: 'img/history/mackay.webp',
    text: 'David MacKay–Radford Neal ve Michael Sipser–Daniel Spielman, Gallager’ın unutulmuş kodlarının turbo kodlara denk, hatta bazı rejimlerde daha iyi performans verdiğini gösterdi. 2001’de düzensiz LDPC ve yoğunluk evrimiyle eşikler kapasiteye indi.',
    credit: 'David J. C. MacKay (David Stern, 2008 dolayları) · CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2003', title: 'DVB-S2: BCH + LDPC Standardı', ch: 7, img: 'img/history/dish.webp',
    text: 'ETSI DVB-S2 standardı, dışta BCH ve içte 64 800 / 16 200 bitlik LDPC bloklarıyla uydu yayıncılığında Shannon sınırına ~1 dB yaklaştı; on bir kod oranı ve QPSK’dan 32APSK’ya modülasyonlar getirdi.',
    credit: 'Uydu TV çanakları (Vsatinet, 2017) · CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2009', title: 'Arıkan: Polar Kodlar', ch: 8, img: null,
    text: 'Erdal Arıkan, “Channel Polarization” makalesiyle (IEEE Trans. Inf. Theory 55(7): 3051–3073) kanal kutuplaşmasına dayanan, açık yapıda ve düşük karmaşıklıkla kapasiteye ulaşan ilk kod ailesini tanıttı. 2010 IEEE IT Society Paper Award, 2018 Hamming Madalyası ve 2019 Shannon Ödülü’yle onurlandırıldı.',
    credit: 'Özgün teknik illüstrasyon (Arıkan, 2009; fotoğraf değil)',
  },
  {
    year: '2016', title: '3GPP 5G NR Kararı: LDPC + Polar', ch: 8, img: 'img/history/tower5g.webp',
    text: '3GPP RAN1 çalışmalarında eMBB veri kanalları için LDPC, kontrol kanalları için Polar kodlar seçildi. Böylece 2009’un teorik buluşu, on yıl içinde küresel bir hava arayüzü standardının parçası oldu.',
    credit: 'o2 5G baz istasyonu antenleri, Münih (Yumikember, 2023) · CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2018', title: '5G NR İlk Tam Sürüm', ch: 8, img: 'img/history/tower5g2.webp',
    text: '3GPP Release 15 ile 5G NR standardı tamamlandı. Veri (PDSCH/PUSCH) LDPC BG1/BG2 + HARQ IR; kontrol (PBCH, PDCCH, UCI ≥12 bit) Polar + CA-SCL; küçük UCI Reed–Muller/simpleks kodlarıyla taşınıyor.',
    credit: '5G kulesi, Denver (Jeffrey Beall, 2021) · CC BY 4.0, Wikimedia Commons',
  },
  {
    year: '2020’ler', title: 'Wi-Fi 7, SSD ve 6G Araştırması', ch: 12, img: 'img/history/ssd.webp',
    text: 'Wi-Fi 7 (802.11be) 4096-QAM ve LDPC’yi; SSD denetleyicileri yüzlerce yinelemeli yumuşak LDPC’yi; 5G-Advanced ve 6G çalışmaları PAC kodları ve düşük gecikmeli polar türevlerini gündeme taşıdı. Yarış sürüyor.',
    credit: 'Kingston NV2 2 TB NVMe SSD (Jacek Halicki, 2023) · CC BY-SA 4.0, Wikimedia Commons',
  },
];
