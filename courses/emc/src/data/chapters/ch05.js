export default {
  id: 5,
  number: '05',
  label: 'FİLTRELEME',
  title: 'Filtreler',
  subtitle: 'Ekleme kaybı, ortak ve diferansiyel mod filtreleri, ferrit boncuklar, LC ve Pi devreleri, feedthrough kapasiteler ve panel filtreleri.',
  accent: '#fb7185',
  accent2: '#38bdf8',
  lab: 'filter',
  labLabel: 'Ferrit & Filtre Seçici',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Filtre Neyi Süzer?',
      narration: `Filtre, istenmeyen frekansları geçirmeden istenen sinyali korumaya yarar. EMC'de filtrenin başarımı ekleme kaybı ile ifade edilir: filtre takılmadan önce ve takıldıktan sonra yükte ölçülen gerilimlerin oranının yirmi logaritması. Yirmi desibel ekleme kaybı, gürültünün gerilimini on kat azaltmak demektir. Etkili bir filtre, gürültü kaynağına değil, gürültünün cihazın dışına çıktığı ya da içeri girdiği sınıra, yani kutu girişine yerleştirilir. Aksi halde filtre ile konektör arasındaki kablolar gürültüyü yeniden anten gibi yayar. Ayrıca filtrenin giriş ve çıkış iletkenleri birbirine yaklaşırsa gürültü filtreyi atlayarak kuplaj yapar. Filtre tasarımı, kaynak ve yük empedanslarını da hesaba katmak zorundadır. Filtre seçerken yalnızca ekleme kaybı eğrisine değil, anma akımına, gerilime, sıcaklığa ve güvenlik sertifikasına da bakmak gerekir; yanlış seçilmiş bir filtre ısınır ya da doyuma gider.`,
    },
    {
      id: 'ch05-s2',
      title: 'Common-Mode ve Diferansiyel Filtreler',
      narration: `Ortak mod ve diferansiyel mod gürültü farklı filtreler ister. Ortak mod şok bobininde iki sargı aynı çekirdek üzerine sarılır: diferansiyel akımın manyetik akıları birbirini götürürken, ortak mod akımın akıları toplanır ve bobin yüksek bir empedans gösterir. Küçük kaçak endüktansı ise diferansiyel moda da bir miktar bastırma sağlar. Diferansiyel mod gürültü için hatlar arasına bağlanan X kapasiteleri, ortak mod için hatlardan toprağa bağlanan Y kapasiteleri kullanılır. Y kapasiteleri şebeke frekansında kaçak akım oluşturur ve güvenlik standardıyla sınırlıdır. Bu yüzden seçimleri yalnızca filtre karakteristiğine göre değil, kaçak akım, gerilim dayanımı ve güvenlik kurallarına göre yapmak gerekir.`,
    },
    {
      id: 'ch05-s3',
      title: 'Ferrit Boncuk: Kayıplı İndüktör',
      narration: `Ferrit boncuk, yüksek frekansta kayıplı hale gelen küçük bir indüktördür. Empedansı bir gerçek ve bir sanal bileşenden oluşur: Z eşittir R artı j X. Düşük frekansta bobin gibi davranır; belirli bir frekansın üzerinde ise dirençli bileşen baskın çıkar ve yüksek frekanslı akımı gerçekten soğurur, ısıya çevirir. Bu yüzden ferrit bir ekran değil, bir kayıp elemanıdır. Seçim yaparken hedef frekanstaki empedans değerine, çalışma akımına ve sıcaklığa bakmak gerekir. Doğru akım arttıkça çekirdek doyuma yaklaşır ve empedans düşer; bu yüzden büyük gövdeli boncuk her zaman daha iyi değildir. Ayrıca boncuğu kablo demetine klipslemek, yalnızca o kablodan geçen ortak mod akıma etki eder. İki farklı ferrit boncuğun aynı empedansı farklı frekanslarda verebileceğini unutmayın; seçimde mutlaka hedef gürültü frekansındaki eğriye bakılır.`,
    },
    {
      id: 'ch05-s4',
      title: 'LC, Pi ve Merdiven Filtreler',
      narration: `Pasif alçak geçiren filtrelerin kesim dikliği mertebesiyle belirlenir: birinci mertebe her on kat frekansta yirmi, ikinci mertebe kırk, üçüncü mertebe altmış desibel bastırma sağlar. İkinci mertebe bir LC filtresinin köşe frekansı iki pi kök içinde L çarpı C'dir. Ancak keskin bir kesim dikliği bedava gelmez: kaynak ve yük empedansıyla birleşen LC devresi rezonans yapabilir ve bastırmak yerine belirli bir frekansta gürültüyü yükseltebilir. Bu yüzden sönümleme direnci veya kayıplı ferrit gerekir. Gerçek kapasitörlerin eşdeğer seri endüktansı ve direnci, yüksek frekansta filtreyi kendi kendine kısa devre ettirebilir. Pi filtre, iki kapasite arasına bir seri eleman koyarak hem giriş hem çıkışta düşük empedans sağlar.`,
    },
    {
      id: 'ch05-s5',
      title: 'Panel Filtresi ve Feedthrough',
      narration: `Kutu içine giren her kablo bir giriş kapısıdır. Bu yüzden filtre tam olarak kablonun metal gövdeyi deldiği noktada, yani panel üzerinde olmalıdır. Feedthrough kapasite, iletkeni çevreleyen metal bir gövdeyle toprağa çok düşük endüktanslı bir yol sunar; sinyal hattı içeri girerken yüksek frekanslı gürültü doğrudan şasiye dren edilir. Filtreli konnektörler aynı ilkeyi çok sayıda pim için tekrarlar. Panel filtresinin metal gövdesi şasiye geniş bir yüzeyle ve kısa vidalarla bağlanmalıdır; uzun bir toprak teli tüm kazancı siler. Giriş kablosu ile çıkış kablosu birbirinden ayrılmalı, filtrenin toprağı ile şasi arasında gerilim farkı bırakılmamalıdır. Böylece filtre, kutunun ekranıyla birlikte tek bir bariyer gibi çalışır.`,
    },
  ],
  quiz: [
    {
      q: 'İkinci mertebe bir alçak geçiren LC filtresi, köşe frekansının çok üzerinde her on kat frekans artışında yaklaşık kaç dB bastırma sağlar?',
      options: ['20 dB', '40 dB', '60 dB', '10 dB'],
      answer: 1,
      explain: 'n. mertebe bir filtrenin asimptotik eğimi 20·n dB/dekattır. İkinci mertebe (LC) için 40 dB/dekad, üçüncü mertebe (Pi/LC+RC) için 60 dB/dekad olur. Parazitikler ve rezonans bu ideal eğimi sınırlayabilir.',
    },
    {
      q: 'Ortak mod şok bobinin diferansiyel akıma karşı düşük empedans göstermesinin nedeni nedir?',
      options: [
        'Sargıların farklı çekirdeklerde olması',
        'Diferansiyel akımın iki sargıdaki manyetik akılarının birbirini götürmesi',
        'Yalnızca doğru akımda çalışması',
        'İçinde bir kapasitör bulunması',
      ],
      answer: 1,
      explain: 'Ortak mod şokta iki sargı aynı çekirdeğe ters yönde sarılır. Diferansiyel (gidiş-dönüş) akımın akıları birbirini götürür ve çekirdek doyuma gitmez; ortak mod akımın akıları ise toplanarak yüksek endüktanslı bir empedans oluşturur.',
    },
  ],
};
