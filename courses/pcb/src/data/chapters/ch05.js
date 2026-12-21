export default {
  id: 5,
  number: '05',
  label: 'GÜÇ BÜTÜNLÜĞÜ',
  title: 'Güç Bütünlüğü',
  subtitle: 'Voltaj regülatöründen yonganın çekirdeğine kadar gücün temiz kalması: PDN, decoupling ve hedef empedans.',
  accent: '#fb7185',
  accent2: '#fbbf24',
  lab: 'pdn',
  labLabel: 'Decoupling & PDN Seçici',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'PDN: Güç Bir İletim Hattıdır',
      narration: `Güç dağıtım ağı, kısaca PDN, voltaj regülatöründen başlayıp düzlemler, viaslar, decoupling kondansatörleri ve yonga pedlerinden geçerek yükün çekirdeğine ulaşan tüm güç yoludur. Çoğu kişi bu yolu ideal bir tel sanır; oysa hızlı yük değişimleri karşısında her parçanın direnci, endüktansı ve kapasitansı vardır. Yonga bir anda akım çektiğinde, regülatörün cevabı gecikir; bu boşluğu yakındaki kondansatörler ve düzlem kapasitansı doldurur. PDN tasarımının amacı, yongayı gören empedansı tüm ilgili frekans aralığında hedef empedansın altında tutmaktır. Bunun için güç düzlemini kesintisiz tutmak, viasları kısa ve çok sayıda yapmak, kondansatörleri yonganın hemen yanına yerleştirmek gerekir. Kısacası PDN, yongaya enerji taşıyan pasif bir devre olarak tasarlanmalıdır.`,
    },
    {
      id: 'ch05-s2',
      title: 'Decoupling: Kapasitörün Frekans Dansı',
      narration: `Bir decoupling kondansatörü gerçekte üç elemanın seri devresidir: kapasitans C, eşdeğer seri direnç ESR ve eşdeğer seri endüktans ESL. Empedansı, frekans düştükçe kapasitif davranışla azalır, sonra rezonans frekansında yalnızca ESR'ye iner ve üzerinde endüktif olarak yükselir. Rezonans frekansı, yani SRF, iki pi karekök L C'nin tersidir. Sıfır virgül beş nanohenry ESL'li yüz nanofaradlık bir kondansatör yaklaşık yirmi iki megahertzde rezonansa gelir; on mikrofaradlık bir kondansatör ise bir buçuk megahertz civarında. Bu yüzden farklı değerlerde kondansatörler paralel kullanılır. Ancak yüksek frekansta kondansatörü devreye bağlayan via'lar ve bakır pedler de endüktans ekler; doğru yerleşim, değer seçiminden çoğu zaman daha önemlidir.`,
    },
    {
      id: 'ch05-s3',
      title: 'Ferrit, LDO ve Güç Ağacı',
      narration: `Güç ağacı, ana giriş geriliminden yongaların ihtiyaç duyduğu düşük gerilimlere inen hiyerarşik bir dağıtım şemasıdır. Örneğin on iki voltluk giriş önce beş volta, sonra üç virgül üç volta, ardından bir volt civarındaki çekirdek gerilimine düşer. Ana düşüşler anahtarlamalı regülatörlerle verimli biçimde yapılır; hassas analog ve saat devreleri içinse gürültüyü susturan düşük damlalı doğrusal regülatörler, yani LDO'lar tercih edilir. Anahtarlama gürültüsünü bir hattan diğerine geçirmemek için ferrit boncuklar ve RC ya da LC filtreler kullanılır. Ferrit boncuk, yüksek frekansta endüktif empedansı yükselen kayıplı bir malzemedir; DC direnci düşük olduğu için güç kaybı azdır, ancak yüksek frekans gürültüsünü ısıya çevirir.`,
    },
    {
      id: 'ch05-s4',
      title: 'Hedef Empedans ve Gerilim Dalgalanması',
      narration: `PDN tasarımının sayısal hedefi tek bir formülden çıkar: hedef empedans, izin verilen gerilim dalgalanması bölü anlık akım değişimidir. Örneğin bir voltluk çekirdek geriliminde yüzde beş dalgalanmaya, yani elli milivolta izin veriliyorsa ve yonga on amperlik bir basamak çekiyorsa hedef empedans beş miliohm eder. Bu, bir kondansatörün tek başına başaramayacağı kadar düşük bir değerdir; çünkü yüz nanofaradlık bir kondansatör on amperde elli milivoltluk payı yalnızca yarım nanosaniyede tüketir. Bu yüzden PDN katmanlı bir iş bölümüdür: nanosaniyelerde yonga üstü kapasitans ve yakın seramik kondansatörler, mikrosaniyelerde toplu kondansatörler, daha uzun sürelerde ise regülatör devreye girer. Her frekans bandında farklı bir bileşen sahne alır; tasarım bu bayrak yarışını planlamaktır.`,
    },
  ],
  quiz: [
    {
      q: '1,0 V çekirdek gerilimi, %5 dalgalanma izni (50 mV) ve 10 A anlık akım basamağı için hedef PDN empedansı kaçtır?',
      options: ['0,5 mΩ', '5 mΩ', '50 mΩ', '500 mΩ'],
      answer: 1,
      explain: 'Z_hedef = ΔV/ΔI = 50 mV / 10 A = 5 mΩ. Kondansatör, düzlem ve via endüktansları bu eşiğin altında kalacak şekilde tasarlanmalıdır.',
    },
    {
      q: 'Bir decoupling kondansatörünün kendi kendine rezonans frekansı (SRF) altında ve üstünde nasıl davrandığı hangi seçenekte doğrudur?',
      options: [
        'SRF altında endüktif, üstünde kapasitif davranır.',
        'SRF altında kapasitif, üstünde endüktif davranır; SRF’de empedansı ESR’ye yaklaşır.',
        'Her frekansta yalnızca direnç gibi davranır.',
        'SRF yalnızca ESR değerine bağlıdır.',
      ],
      answer: 1,
      explain: 'Z = ESR + j(ωL − 1/ωC) ifadesinde düşük frekansta −1/ωC baskındır (kapasitif), yüksek frekansta ωL baskın (endüktif); ω = 1/√(LC) anında reaktif kısımlar birbirini götürür.',
    },
  ],
};
