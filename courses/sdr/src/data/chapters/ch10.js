export default {
  id: 10,
  number: '10',
  label: 'GERÇEK SİNYALLER',
  title: 'Gerçek Sinyaller',
  subtitle: 'Yayın FM’inden ADS-B’ye, NOAA APT’sinden AIS ve amatör bantlara: açık ve yasal yayınları çözmek.',
  accent: '#58d8f8',
  accent2: '#9d8cff',
  lab: 'adsb',
  labLabel: 'ADS-B / NOAA APT Paket Çözücü',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Yayın FM’i: 88–108 MHz',
      narration: `Seksen sekiz ile yüz sekiz megahertz arasındaki yayın FM bandı, SDR'ye adım atmak için en cömert laboratuvardır. Tek bir istasyon iki yüz kilohertzlik bir kanalın içinde yer alır. Mono ses yaklaşık on beş kilohertzlik bir bant kaplar; yetmiş beş kilohertzlik frekans sapması taşıyıcının çevresinde geniş bir alan kullanır. Stereo yayın on dokuz kilohertzlik bir pilot tonu ve otuz sekiz kilohertzlik taşıyıcıda genlik modüle edilmiş fark sinyalini ekler; RDS verisi ise elli yedi kilohertzte oturur. Alıcıda kuadratür demodülatör, de-emphasis filtresi ve stereo çözücü çalışır. Yayın FM'i herkese açık ve dinlenmesi serbesttir; yalnızca izinsiz verici kurmamak gerekir. Bir SDR ile bu bandı taramak, gerçek spektrumun ders kitabından ne kadar zengin olduğunu gösterir.`,
    },
    {
      id: 'ch10-s2',
      title: 'ADS-B: 1090 MHz’de Uçakları Anlamak',
      narration: `Bin doksan megahertzte uçakların yaydığı ADS-B sinyalleri, havacılıkta en yaygın açık veri kaynaklarından biridir. Her genişletilmiş mesaj yüz on iki bitten oluşur; yirmi dört bit uçağın ICAO adresini, kalan alanlar ise konum, irtifa, hız ya da çağrı işaretini taşır. Modülasyon darbe konum modülasyonudur: her bitin birinci ya da ikinci yarısına bir darbe yerleşir ve mesaj saniyede bir milyon bit hızıyla akar. Sekiz mikrosaniyelik bir başlangıç deseni alıcının çerçeveyi bulmasını sağlar. Karma IQ kaydını önce demodüle edip yirmi dört bitlik CRC ile doğrularız; ardından alanları çözerek uçağın kimliğini, irtifasını ve hızını okuyabiliriz. Bu sinyaller havacılık güvenliği için açıkça yayınlanır; amacımız yalnızca dinlemek ve anlamaktır.`,
    },
    {
      id: 'ch10-s3',
      title: 'NOAA APT: Satır Satır Görüntü',
      narration: `Kutup yörüngesindeki NOAA meteoroloji uyduları, yüz otuz yedi megahertz bandında APT denilen analog bir görüntü yayını yapardı. Sinyal, iki bin dört yüz hertzlik bir alt taşıyıcı üzerine genlik modüle edilip FM ile gönderilir. Saniyede iki satır, yani dört bin yüz altmış piksel akar; her satır iki bin seksen pikseldir ve iki görüntü kanalına ayrılır. Her kanalın başında yedi çevrimlik bir senkron darbesi bulunur: A kanalında bin kırk hertzlik kare dalga, B kanalında sekiz yüz otuz iki darbe. Alıcı yazılım önce zarfı çıkarır, sonra senkronu korelasyonla arayıp satırları hizalar. NOAA on beş Ağustos iki bin yirmi beşte emekliye ayrıldı; bugün APT kayıtları arşiv ve eğitim sinyalleriyle inceleniyor. Yayın şifresiz ve herkese açıktı.`,
    },
    {
      id: 'ch10-s4',
      title: 'AIS, Amatör Telsiz ve Açık Protokoller',
      narration: `Deniz taşımacılığında gemiler, yüz altmış bir nokta dokuz yedi beş ve yüz altmış iki nokta sıfır iki beş megahertz frekanslarında AIS mesajları yayar. Bu mesajlar saniyede dokuz bin altı yüz bitlik Gauss minimum kaydırmalı anahtarlamayla gider ve geminin kimliğini, konumunu, hızını ve rotasını taşır. Amatör telsizciler ise iki metre ve yetmiş santimetre bantlarında SSB, FM ve sayısal kipler kullanır; APRS paketleri ve FT8 gibi zayıf sinyal kipleri bunların başında gelir. FT8, elli hertzlik dar bir bantta on beş saniyelik dilimlerde çalışır ve düşük sinyal gürültü oranlarında bile haberleşmeye imkân tanır. Amatör bantlarda dinlemek ile yayın yapmak farklıdır: yayın yapmak için lisans gerekir. Yazılım radyo, bu açık protokol dünyasını masanıza taşır.`,
    },
    {
      id: 'ch10-s5',
      title: 'Yasal Sınırlar ve Etik Dinleme',
      narration: `Teknik beceri kadar önemli olan şey, bu beceriyi nerede kullanacağımızı bilmektir. Yazılım tanımlı radyoyla yayın FM'i, açık havacılık ve denizcilik yayınları, şifresiz meteoroloji uyduları ve amatör bantlar gibi herkese açık yayınları dinlemek meşrudur. Buna karşılık şifreli ya da özel haberleşmeyi çözmeye çalışmak, izinsiz verici çalıştırmak, başka bir yayını bastırmak veya lisanssız güçlü sinyal yaymak yasaktır ve ciddi yaptırımlar doğurur. Türkiye'de frekans kullanımı ve haberleşme cihazları ilgili mevzuata tabidir; amatör telsizcilik sınavları ve çağrı işaretleri yetkili kurumlarca düzenlenir. Laboratuvarlarda kablolu döngü ya da zayıflatıcı kullanarak yayın yapmadan test etmeyi alışkanlık haline getirin. İyi bir radyo amatörü önce dinler, ölçer ve saygı gösterir.`,
    },
  ],
  quiz: [
    {
      q: 'Yayın FM’inde stereo fark sinyalini taşıyan alt taşıyıcının frekansı kaç kHz’dir?',
      options: ['15 kHz', '19 kHz', '38 kHz', '57 kHz'],
      answer: 2,
      explain: 'MPX taban bandında L+R 0–15 kHz’i kaplar; 19 kHz pilot tonu vardır; L−R fark sinyali 38 kHz taşıyıcısında DSB-SC ile modüle edilir (alıcı pilotu ikiye katlayarak 38 kHz’i üretir); RDS 57 kHz’tedir.',
    },
    {
      q: 'Mode S genişletilmiş squitter (ADS-B) mesajı kaç bit ve CRC kaç bittir?',
      options: ['56 bit mesaj, 12 bit CRC', '112 bit mesaj, 24 bit CRC', '128 bit mesaj, 16 bit CRC', '112 bit mesaj, 8 bit CRC'],
      answer: 1,
      explain: 'DF17 genişletilmiş squitter 112 bittir (8 bit DF + 24 bit ICAO + 56 bit yük + 24 bit CRC/parity); kısa Mode S mesajları ise 56 bittir.',
    },
  ],
};
