export default {
  id: 12,
  number: '12',
  label: 'GELECEK',
  title: 'Gücün Geleceği',
  subtitle: 'SiC ve GaN çağı, kablosuz güç, araçtan şebekeye ve veri merkezi ölçeğinde şebeke.',
  accent: '#ffb347',
  accent2: '#ff7a4d',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'SiC ve GaN Çağı',
      narration: 'İlk otuz yılın kahramanları silisyum MOSFET ve IGBT’ydi; önümüzdeki on yılın malzemeleri ise geniş bant aralıklı yarı iletkenler. Silisyum karbür MOSFET’ler 1200 ila 1700 volt sınıfında, 800 voltluk elektrikli araç baralarında ve hızlı şarj istasyonlarında çekiş inverterini daha küçük, daha hafif ve daha verimli kılıyor. Galyum nitrür HEMT’ler ise 650 volt altında megahertz frekanslarında çalışarak veri merkezi güç kaynaklarının hacmini küçültüyor. Paketleme de değişiyor: gümüş sinterleme, çift taraflı soğutma ve gömülü çipler termal direnci düşürüyor. Zorluklar sürüyor: hassas kapı sürme, hızlı kenarların doğurduğu EMI, güvenilirlik verisi ve maliyet. Ama eğri açıkça yukarı bakıyor. Geniş bant aralıklı cihazlar, şebeke ve ulaşımda verim sınırını yeniden çiziyor.',
    },
    {
      id: 'ch12-s2',
      title: 'Kablosuz Güç Transferi',
      narration: 'Kablosuz güç transferi, havadan geçen manyetik alanla enerji taşır. Verici bobin yüksek frekanslı bir akımla sürülür; oluşturduğu değişken manyetik akı alıcı bobinde gerilim indükler. İki bobinin ortak endüktansı ve kuplaj katsayısı, aktarılan gücü ve verimi belirler. Hava aralığı büyüdükçe kuplaj düşer; bunu telafi etmek için her iki taraf da rezonans kondansatörleriyle ayarlanır. Telefon şarjı beş ila on beş watt düzeyinde çalışırken, elektrikli araçlar için on bir ila yirmi iki kilovatlık statik kablosuz şarj ve hareket halinde dinamik şarj deneniyor. Verim, hizalama ve mesafeye çok duyarlıdır; yabancı cisim algılama, ısınmayı ve güvenlik riskini önlemek için zorunludur. İnsan maruziyeti ICNIRP sınırlarıyla denetlenir. Gelecekte kablosuz şarj, durağan otoparklardan hareket halindeki araçlara uzanacak.',
    },
    {
      id: 'ch12-s3',
      title: 'Elektrikli Araçlar, V2G ve Batarya',
      narration: 'Ulaşımın elektrikleşmesi, güç elektroniğini araçların içine taşıdı. 400 voltluk mimariden 800 voltluk mimariye geçiş, aynı güç için akımı yarıya indirir; bakır kaybını dörde böler ve şarj süresini kısaltır. Araç içindeki çekiş inverteri 300 ila 500 kilovatı, yerleşik şarj cihazı ise 11 ila 22 kilovat AC şarjı yönetir. Çift yönlü şarj cihazları ve inverterler, aracın bataryasını şebekeye bağlayarak araçtan şebekeye, yani V2G hizmeti sunmasını sağlar. Batarya yönetim sistemi hücre gerilimlerini ve sıcaklıkları izler; sabit akım ve sabit gerilim eğrisiyle şarjı yönetir. İkinci ömür uygulamaları ve şebeke depolaması, bataryanın değerini ömrü boyunca korur. Batarya, şarj cihazı ve şebeke arasındaki diyalog güç elektroniğiyle kurulur.',
    },
    {
      id: 'ch12-s4',
      title: 'Şebekede Ölçek: Veri Merkezleri, HVDC ve Uzay',
      narration: 'Ölçek büyüdükçe sorun da değişir. Yapay zekâ veri merkezleri, raf başına onlarca kilovat ve tesis başına yüzlerce megavat tüketiyor; 48 voltluk raf dağıtımından 800 voltluk DC mimarilere ve katı hal transformatörlerine geçiş tartışılıyor. Şebeke tarafında tristör vanalı HVDC hâlâ en yüksek güçte en olgun seçenek; IGBT veya SiC tabanlı gerilim kaynaklı dönüştürücüler ise daha esnek şebeke desteği sunuyor. Güneş, rüzgâr ve batarya gibi inverter tabanlı kaynaklar arttıkça, grid-forming kontrol ve depolama atalet sağlamak için öne çıkıyor. Uzayda istasyonların güneş panelleri yüz kilovatlar mertebesinde güç üretiyor; iyon iticiler ve gelişmiş güç işleme birimleri aynı ilkelerle çalışıyor. Gücün geleceği, bugün öğrendiğiniz anahtarların üzerine kurulacak. Bu yolculukta öğrendiğiniz her denklem, yarının şebekesini kurmanıza yardım edecek.',
    },
  ],
  quiz: [
    {
      q: 'Aynı gücü taşıyan bir elektrikli araç çekiş sisteminde 400 V mimari yerine 800 V mimariye geçilirse akım ve iletim kayıpları nasıl değişir?',
      options: [
        'Akım iki katına çıkar, kayıplar dört katına çıkar.',
        'Akım yarıya iner, aynı dirençte iletim kayıpları dörtte bire iner.',
        'Akım aynı kalır, kayıplar yarıya iner.',
        'Akım yarıya iner, kayıplar iki katına çıkar.',
      ],
      answer: 1,
      explain: 'Sabit güçte P = V·I olduğundan gerilim iki katına çıkınca akım yarıya iner. Bakır kaybı I²·R olduğu için akımın yarıya inmesi kaybı (1/2)² = 1/4’e düşürür; yine de 800 V izolasyon, kısmi deşarj ve anahtar gerilim sınıfı gibi yeni zorluklar getirir.',
    },
    {
      q: 'Kablosuz güç transferinde hava aralığı büyüdüğünde verimin düşmesinin temel nedeni ve telafisi nedir?',
      options: [
        'Kuplaj katsayısı düşer; alıcı ve verici rezonans tanklarıyla manyetik bağ zayıflığı telafi edilir.',
        'Frekans otomatik olarak sıfıra düşer; bu yüzden daha büyük batarya gerekir.',
        'Hava aralığı arttıkça kuplaj katsayısı bire yaklaşır; verim artar.',
        'Manyetik alan yerine iletim akımı kullanılır; rezonans gerekmez.',
      ],
      answer: 0,
      explain: 'Ortak endüktans M = k·√(L1·L2) olduğundan aralık büyüdükçe kuplaj katsayısı k hızla düşer ve bağ zayıflar. Verici ve alıcı taraftaki seri veya paralel rezonans kondansatörleri, kaçak endüktansları kompanze ederek güç aktarımını ve verimi yükseltir. Yabancı cisim algılama ve ICNIRP maruziyet sınırları güvenlik için zorunludur.',
    },
  ],
};
