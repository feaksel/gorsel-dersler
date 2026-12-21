export default {
  id: 6,
  number: '06',
  label: 'YÜKSELTEÇLER',
  title: 'Küçük Sinyal ve Yükselteçler',
  subtitle: 'Çalışma noktası etrafında doğrusallaştırma, kazanç, bant genişliği ve güç sınıfları.',
  accent: '#ff8f6b',
  accent2: '#ffd166',
  lab: null,
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Küçük Sinyal Modeli: gm ve rπ',
      narration: `Bir yükselteç, DC önyargının üzerine binen küçük bir salınımı büyütür. Bu yüzden transistörü çalışma noktası etrafında doğrusallaştırırız. Küçük sinyal modelinde baz-emetör arasında r pi direnci, kollektör-emetör arasında ise gm çarpı v pi akım kaynağı bulunur. Kollektör akımı bir miliamper ve termal gerilim yirmi beş virgül sekiz milivolt ise gm yaklaşık otuz sekiz virgül yedi milisiemens'tir. Akım kazancı yüz olan bir transistörde r pi, beta bölü gm ile iki virgül elli dokuz kiloohm çıkar. Erken gerilimi yüz volt alırsak çıkış direnci ro yüz kiloohm olur. Bu üç parametre, herhangi bir küçük sinyal kazancını hesaplamaya yeter.`,
    },
    {
      id: 'ch06-s2',
      title: 'Kazanç, Desibel ve Bant Genişliği',
      narration: `Gerilim kazancı, çıkış salınımının giriş salınımına oranıdır; negatif işaret fazın ters döndüğünü gösterir. Yüz kat kazanç, desibel ölçeğinde yirmi logaritma yüz, yani kırk desibeldir. Gerçek yükselteçler her frekansta aynı kazancı vermez: kuplaj kondansatörü alçak frekansları, transistörün iç kapasiteleri ise yüksek frekansları keser. Kazancın tepe değerinin yüzde yetmişine düştüğü nokta eksi üç desibel kesim frekansıdır. Bir mikrofaradlık kuplaj kondansatörü on kiloohm giriş direnciyle on beş virgül dokuz hertzlik alt kesim yapar. Kazanç-bant genişliği çarpımı sabittir: yüz megaherzlik bir yükselteçte kazancı yüze indirirseniz bant genişliği bir megaherz olur. Desibel ölçeği, çarpımsal oranları toplamsal hale getirdiği için kazancı kat kat hesaplamayı kolaylaştırır: iki kat kazanç üst üste eklenen altı desibel demektir. Bant genişliği daralırken sinyalin fazı da frekansa göre kayar; her kutup doksan dereceye kadar faz kayması ekler. Yükselteci zincirlerken bant genişliklerini çarpmak yerine her katın zaman sabitini ayrı ayrı hesaplamak gerekir; baskın olan en yavaş kutup toplam bant genişliğini belirler. Bu yüzden yüksek hızlı tasarımlarda ilk katı küçük kazançlı ve geniş bantlı seçmek, sonraki katlarda kazancı artırmak yaygın bir stratejidir.`,
    },
    {
      id: 'ch06-s3',
      title: 'Kaskat Yükselteçler ve Tampon',
      narration: `Tek bir transistör kazancı sınırlıdır; daha fazlası için katları zincirleriz. İki ortak emetör katı seri bağlanırsa kazançlar çarpılır: yüz çarpı yüz, on bin kat, yani seksen desibel. Ama katlar birbirini yükler; ikinci katın giriş direnci birinci katın kollektör direnciyle paralel görünür ve kazancı düşürür. Bu yüzden aralara tampon koyarız: ortak kollektör, yani emetör izleyici, kazancı bir civarında tutarken yüksek giriş ve düşük çıkış direnci sunar. MOSFET'te karşılığı ortak savak, ardından ortak kaynak katıdır; kaskat yapıda bir transistörü ortak baz olarak dizmek Miller etkisini azaltır ve bant genişliğini açar. İyi bir yükselteç, kazanç kadar empedans uyumunu da düşünür.`,
    },
    {
      id: 'ch06-s4',
      title: 'Güç Sınıfları: A, AB, B ve D',
      narration: `Çıkış katı, yükseltilen sinyali hoparlöre veya motora güç olarak teslim eder. Sınıf A yükselteçte transistör sinyalin tamamı boyunca iletimde kalır; doğrusallık mükemmeldir ama verim dirençli yükte en fazla yüzde yirmi beş, bobinli yükte yüzde ellidir. Sınıf B itme-çekme düzeninde iki transistör yarım dalgaları sırayla işler; teorik verim yüzde yetmiş sekiz virgül beşe çıkar, ancak sıfır geçişinde çaprazlama bozulması doğar. Sınıf AB, küçük bir öngerilim akımıyla bu bozulmayı azaltır ve ses yükselteçlerinin standardıdır. Sınıf D ise transistörleri anahtar olarak yüksek hızda açıp kapatır; verim yüzde doksanları aşar, çıkıştaki darbe genişliği modülasyonlu sinyal alçak geçiren filtreyle geri kazanılır.`,
    },
  ],
  quiz: [
    {
      q: 'Kollektör akımı 1 mA, termal gerilim 25,85 mV ve β = 100 olan bir transistörde gm ve rπ nedir?',
      options: [
        'gm ≈ 38,7 mS ve rπ ≈ 2,59 kΩ',
        'gm ≈ 25,85 mS ve rπ ≈ 3,87 kΩ',
        'gm ≈ 100 mS ve rπ ≈ 1 kΩ',
        'gm ≈ 38,7 µS ve rπ ≈ 2,59 MΩ',
      ],
      answer: 0,
      explain: 'gm = Ic / VT = 1 mA / 25,85 mV ≈ 38,68 mS. rπ = β / gm = 100 / 38,68 mS ≈ 2,585 kΩ. Ayrıca gm = Ic/VT olduğundan sıcaklık arttıkça VT artar ve gm hafifçe azalır.',
    },
    {
      q: 'Sınıf B itme-çekme çıkış katının sınıf A ya göre en önemli iki özelliği hangisidir?',
      options: [
        'Daha yüksek verim (teorik %78,5) ama sıfır geçişinde çaprazlama bozulması',
        'Daha düşük verim (%25) ve daha yüksek doğrusallık',
        'Hiç bozulma olmaması ve %100 verim',
        'Yalnızca DC yükleri sürebilmesi',
      ],
      answer: 0,
      explain: 'Sınıf B de iki transistör yarım dalgayı sırayla iletir; yüke verilen güç / beslemeden çekilen güç oranı en fazla π/4 ≈ %78,5 olur. Ancak iletim eşiği geçişinde her iki transistörün de kapalı kaldığı ölü bölge çaprazlama bozulmasına yol açar; sınıf AB bunu küçük bir öngerilimle giderir.',
    },
  ],
};
