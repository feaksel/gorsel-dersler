export default {
  id: 9,
  number: '09',
  label: 'FİLTRELER',
  title: 'Filtreler ve Frekans Dünyası',
  subtitle: 'RC ve LC devrelerinden Butterworth ve Chebyshev’e: hangi frekansı geçireceğinize siz karar verin.',
  accent: '#ff9472',
  accent2: '#ffd166',
  lab: 'filter',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Frekans Alanı ve RC Alçak Geçiren',
      narration: `Bir sinyalin içindeki frekansları ayırmak istediğimizde filtreler devreye girer. En basit alçak geçiren filtre, seri bir direnç ve çıkışa paralel bir kondansatördür: alçak frekansta kondansatör yüksek empedans gösterir ve sinyal yüke ulaşır; yüksek frekansta kondansatör toprağa kısa devreye yaklaşır ve çıkış söner. Kesim frekansı bir bölü iki pi R C dir; bir kiloohm ve yüz nanofarad bin beş yüz doksan iki hertz verir. Bu frekansta kazanç eksi üç desibel, faz kayması eksi kırk beş derecedir. Ötesinde kazanç her on kat frekansta yirmi desibel düşer. R ile C nin yerini değiştirirsek yüksek geçiren filtre elde ederiz; DC ve düşük frekanslar engellenir.`,
    },
    {
      id: 'ch09-s2',
      title: 'LC Rezonans ve Q',
      narration: `Bir kondansatör ile bobin yan yana gelince enerji aralarında ileri geri salınır ve devre bir rezonans frekansı kazanır. Seri LC devrede rezonans, bir bölü iki pi karekök L C ile bulunur; on mikrohenri ve yüz nanofarad yüz elli dokuz kilohertz verir. Bu frekansta bobinin ve kondansatörün reaktansları eşit büyüklükte ve zıt işaretlidir; saf direnç kalır. Kalite faktörü Q, rezonans frekansının bant genişliğine oranıdır. Seri devrede Q, bir bölü R çarpı karekök L bölü C dir. On ohm ile Q bir olur ve bant genişliği yüz elli dokuz kilohertz iken, direnci bir ohm'a indirirsek Q on olur ve bant yalnızca on beş virgül dokuz kilohertze daralır. Yüksek Q, seçiciliği artırır. Rezonans devresinin seçiciliği Q ile ölçülür: bant genişliği yaklaşık merkez frekans bölü Q kadardır. Bu yüzden Q'yu on kat artırmak bandı on kat daraltır ve komşu istasyonları ayırmayı kolaylaştırır. Ancak yüksek Q yalnız dirençle değil, bobindeki kayıplarla ve dış yükün devreye bağlanma biçimiyle de belirlenir. Gerçek bobinlerin özdirenci sıcaklıkla artar, kondansatörlerin kayıpları da frekansla değişir. Orta bantta bobinin ve kondansatörün reaktansları eşit büyüklükte ve zıt işaretli olduğundan toplamları sıfırlanır; devreye yalnız direnç kalır ve akım en yüksek değerine ulaşır. Bu nedenle rezonans eğrisi tepe noktasını tam o frekansta verir.`,
    },
    {
      id: 'ch09-s3',
      title: 'Aktif Filtreler: Sallen-Key ve Butterworth',
      narration: `Op-amp kullanarak direnç ve kondansatörlerle kurulan filtreye aktif filtre diyoruz; bobinin hacminden kurtulur, çıkışı düşük empedanslı olur ve kazancı da ayarlayabiliriz. En yaygın iki kutuplu yapı Sallen-Key alçak geçirendir: eşit iki direnç ve eşit iki kondansatör, kesim frekansını belirler; geri besleme bölücüsünün kazancı ise Q kalite faktörünü belirler. Butterworth tepkisi en düz geçirme bandını ister: Q yaklaşık sıfır virgül yedi yüz yedi ve buna karşılık gelen kazanç üç eksi bir bölü Q, yani bir virgül elli dokuz olur. Chebyshev biraz daha dik bir kesim uğruna geçirme bandında sıfır virgül beş desibellik dalgalanmaya izin verir; Q yaklaşık sıfır virgül seksen altı, kazanç bir virgül seksen dört olur. Bessel ise darbe şeklini korumak için daha düşük Q seçer.`,
    },
    {
      id: 'ch09-s4',
      title: 'Filtre Seçimi: Bode, Roll-off ve Uygulama',
      narration: `Filtre tasarımında ilk karar hangi frekansların geçeceği, ikincisi kesimin ne kadar dik olacağıdır. Birinci derece bir filtre on kat frekansta yirmi desibel, ikinci derece kırk, dördüncü derece seksen desibel zayıflatır. Sallen-Key katlarını zincirleyerek dördüncü ve daha yüksek dereceli filtreler kurarız; her katın Q değeri Butterworth veya Chebyshev polinomuna göre seçilir. Bode grafiği hem genliği hem fazı gösterir; faz kayması zaman gecikmesine yol açar, bu yüzden kontrol döngülerinde ve ses sistemlerinde grup gecikmesi de önemlidir. Ses hoparlörlerinde aktif geçiş filtreleri, veri toplamada aliasing önleyici alçak geçirenler, gürültü bastırmada bant geçirenler kullanılır. Filtre, analog tasarımın en yaratıcı alanıdır.`,
    },
  ],
  quiz: [
    {
      q: 'R = 10 kΩ ve C = 10 nF ile kurulan birinci derece RC alçak geçiren filtrenin kesim frekansı yaklaşık kaçtır?',
      options: [
        '159 Hz',
        '1,59 kHz',
        '15,9 kHz',
        '159 kHz',
      ],
      answer: 1,
      explain: 'fc = 1/(2πRC) = 1/(2π · 10⁴ · 10⁻⁸) ≈ 1591,5 Hz ≈ 1,59 kHz. Bu frekansta |H| = 1/√2 (−3 dB); fc nin on katı üstünde kazanç −20 dB (0,1 kat) olur.',
    },
    {
      q: 'Eşit bileşenli Sallen-Key alçak geçiren filtresinin Butterworth (Q = 0,707) tepkisi için gereken kazanç K = 3 − 1/Q yaklaşık kaçtır?',
      options: [
        '1,00',
        '1,59',
        '2,00',
        '3,00',
      ],
      answer: 1,
      explain: 'Q = 1/√2 ≈ 0,7071 için K = 3 − 1/Q = 3 − √2 ≈ 1,586. Bu kazanç, 1 + Rf/Rg = 1,586 olacak şekilde Rf/Rg ≈ 0,586 seçilerek evirmeyen yükselteçle kurulur. Q = 0,864 (Chebyshev 0,5 dB) için K ≈ 1,842 olurdu.',
    },
  ],
};
