export default {
  id: 1,
  number: '01',
  label: 'DEVRE YASALARI',
  title: 'Devre Yasaları ve Ağ Teoremleri',
  subtitle: 'Kirchhoff, seri-paralel, gerilim bölücü, Thevenin ve süperpozisyon: her ağı sistematik çözmenin yolu.',
  accent: '#ff9f6b',
  accent2: '#ffd166',
  lab: 'circuit',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Kirchhoff: Yükün Korunumu',
      narration: `Gustav Kirchhoff, yükün ve enerjinin korunumunu devre diline çevirdi. Bir düğüm noktasına giren akımların toplamı, çıkan akımların toplamına eşittir; buna akım yasası diyoruz. Soldaki düğüme beş amper giriyorsa, iki ve üç amperlik iki koldan ayrılır: toplam yine beş amperdir. İkinci yasa ise kapalı bir çevrimdeki gerilim düşüşlerinin toplamının sıfır olmasıdır. On iki voltluk kaynak, seri bağlı dört ve altı ohm üzerinde sırasıyla dört virgül sekiz ve yedi virgül iki volt düşürür; toplamı yine on iki volttur. Bu iki yasa, bütün doğrusal devre analizinin temelidir.`,
    },
    {
      id: 'ch01-s2',
      title: 'Seri, Paralel ve Gerilim Bölücü',
      narration: `Dirençler seri bağlandığında aynı akım hepsinden geçer ve dirençler toplanır: dört ohm artı altı ohm, on ohm eder. On iki voltta bu, bir virgül iki amper akım demektir. Paralel bağlandığında ise gerilim ortaktır ve dirençlerin tersleri toplanır; altı ohm ile üç ohm paralel bağlanırsa eş değer direnç iki ohm olur. İki dirençli basit bir gerilim bölücü, çıkış gerilimini oranlar: on kiloohm ve beş kiloohm, on iki voltu dörde böler. Ancak çıkışa on beş kiloohm yük bağlarsanız paralel etki devreye girer ve çıkış üç virgül yirmi yedi volta düşer. Yükleme, gerilim bölücülerinin en sık unutulan gerçeğidir. Dikkat edilmesi gereken nokta, gerilim bölücünün yalnızca yüksüzken oranı korumasıdır. Yük direnci bölücü dirençlerine göre çok büyükse hata küçük kalır; en az on kat büyüklük iyi bir başlangıç kuralıdır. Tersine, düşük dirençli bir yük bağlamak çıkışı çökertebilir. Bu yüzden sinyal seviyesi ayarlayacak bölücüleri yüksek dirençli seçmek, ama gürültüye karşı da aşırı yükseltmemek gerekir. Eş değer direnç hesabında paralel kolları önce tek tek hesaplayıp sonra seri toplamak karışıklığı önler.`,
    },
    {
      id: 'ch01-s3',
      title: 'Thevenin ve Norton: İki Elemana İndirgemek',
      narration: `Thevenin teoremi der ki: doğrusal iki uçlu bir ağ, bir gerilim kaynağı ile seri bir dirençle tamamen temsil edilebilir. Soldaki on iki voltluk kaynak, altı ohm seri ve üç ohm paralel dirençten oluşan devreye bakalım. Yüksüz çıkış gerilimi, üç ohm üzerindeki dört volttur; kaynak kısa devre edilince görülen eş değer direnç ise altı paralel üç, yani iki ohm'dur. Altı ohm luk yük bağlayınca yük akımı sıfır virgül beş amper, yük gerilimi üç volt olur. Yüke en fazla güç, yük direnci iki ohm'a eşit olduğunda aktarılır: iki vat. Norton eşdeğeri ise aynı devreyi iki amperlik akım kaynağı ve paralel iki ohm ile anlatır.`,
    },
    {
      id: 'ch01-s4',
      title: 'Süperpozisyon ve Düğüm Analizi',
      narration: `Birden çok bağımsız kaynak varsa süperpozisyon işimizi kolaylaştırır: her kaynağı tek başına bırakıp katkıları toplarız. Gerilim kaynağını sıfırlamak onu kısa devre, akım kaynağını sıfırlamak ise açık devre yapmak demektir. Ortadaki düğümde üç kol var: on iki voltluk kaynaktan altı ohm, altı voltluk kaynaktan üç ohm ve toprağa dört ohm. On iki volt tek başına iki virgül altmış yedi volt, altı volt tek başına yine iki virgül altmış yedi volt katkı verir; toplam beş virgül otuz üç volttur. Aynı sonuca düğüm analiziyle de ulaşırız: düğüm denklemlerini matrise yazıp çözmek, büyük devrelerde en güvenilir yöntemdir.`,
    },
  ],
  quiz: [
    {
      q: 'On iki voltluk kaynağa seri bağlı on kiloohm ve beş kiloohm luk bir gerilim bölücünün çıkışına on beş kiloohm luk bir yük bağlanırsa çıkış gerilimi yaklaşık kaç volt olur?',
      options: [
        '4,00 V',
        '3,27 V',
        '6,00 V',
        '2,00 V',
      ],
      answer: 1,
      explain: 'Yüksüz çıkış 12 · 5/(10+5) = 4 V olurdu. Yükle birlikte 5 kΩ ile 15 kΩ paralel: 5·15/(5+15) = 3,75 kΩ. Yeni bölücü: 12 · 3,75/(10+3,75) = 3,273 V. Yükün paralel etkisi çıkışı düşürür.',
    },
    {
      q: 'Thevenin eşdeğer gerilimi 4 V ve eşdeğer direnci 2 Ω olan bir kaynağa 6 Ω luk yük bağlanırsa yük akımı ve yüke aktarılan güç ne olur?',
      options: [
        '0,5 A ve 1,5 W',
        '0,67 A ve 2,67 W',
        '1 A ve 6 W',
        '0,5 A ve 2 W',
      ],
      answer: 0,
      explain: 'I = Vth / (Rth + RL) = 4 / (2 + 6) = 0,5 A. Yük gerilimi 0,5 · 6 = 3 V; güç P = V · I = 3 · 0,5 = 1,5 W (ya da I²·RL = 0,25 · 6 = 1,5 W). En fazla güç aktarımı RL = Rth = 2 Ω olduğunda 2 W olurdu.',
    },
  ],
};
