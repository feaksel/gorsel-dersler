export default {
  id: 9,
  number: '09',
  label: 'GÜRÜLTÜ & ALICI-VERİCİ',
  title: 'Gürültü, Alıcı ve Verici',
  subtitle: 'Sinyalin altında kalan gürültü tabanı, kaskad NF, IP3 ve PA verimliliği.',
  accent: '#fbbf24',
  accent2: '#fb7185',
  lab: 'noise',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Termal Gürültü ve Gürültü Sayısı',
      narration: `Her iletken, sıcaklığı sıfırın üzerinde olduğu sürece elektronların rastgele ısıl hareketi nedeniyle gürültü üretir. Oda sıcaklığında bu gürültünün güç spektral yoğunluğu boltzmann sabiti çarpı sıcaklıktır ve desibel cinsinden hertz başına eksi yüz yetmiş dört dBm'e, yani k T B'ye eşittir. Bir yükseltecin eklediği gürültü, gürültü sayısı F ile ifade edilir: girişteki sinyal-gürültü oranının çıkıştakine bölümü. Desibel cinsinden gürültü sayısı, NF eşittir on log F'dir. Eşdeğer gürültü sıcaklığı T e eşittir F eksi bir çarpı T sıfırdır; üç desibel NF yaklaşık iki çarpı gürültü gücü ve iki yüz seksen dokuz kelvin eşdeğer sıcaklık demektir. Yirmi megahertz bant genişliğinde üç desibel NF ile gürültü tabanı eksi doksan sekiz dBm olur.`,
    },
    {
      id: 'ch09-s2',
      title: 'Kaskad Gürültü (Friis) ve LNA',
      narration: `Bir alıcı zincirinin toplam gürültüsü Friis formülüyle hesaplanır: toplam F eşittir F bir artı F iki eksi bir bölü G bir artı F üç eksi bir bölü G bir G iki, diye devam eder. Buradaki G'ler doğrusaldır, yani desibel kazançların on üzeri bölü on alınmış hâlidir. Formülün mesajı nettir: ilk katın gürültüsü ve kazancı toplamı belirler. Örneğin on beş desibel kazançlı, bir virgül iki desibel NF'li bir LNA'nın ardından yedi desibel NF'li karıştırıcı ve dört desibel NF'li ara frekans yükselteci gelirse toplam NF yaklaşık bir virgül altı desibel kalır. Oysa LNA'dan önce üç desibel kayıplı kablo toplam NF'yi dört buçuk desibele çıkarır. Bu yüzden LNA mümkün olduğunca antene yakın yerleştirilir.`,
    },
    {
      id: 'ch09-s3',
      title: 'Doğrusalsızlık: P1dB, IP3 ve Dinamik Aralık',
      narration: `Yükselteç küçük sinyallerde doğrusal çalışır, çıkış gücü arttıkça sıkışır. Kazancın bir desibel düştüğü noktaya bir desibel sıkışma noktası denir. İki tonlu testte f bir ve f iki sinyalleri, üçüncü mertebeden iki f bir eksi f iki ve iki f iki eksi f bir bozulma ürünleri üretir. Bu ürünlerin gücü girişin küpüyle büyür; yani girişteki her desibel artışa üç desibel yükselir. Giriş üçüncü kesişim noktası IIP3, bu doğrunun temel tonla kesiştiği giriş gücüdür; OIP3 eşittir IIP3 artı kazanç. Spurious-free dinamik aralık, üçüncü mertebeden bozulma gürültü tabanına ulaşana kadarki aralıktır: IIP3 eksi gürültü tabanının üçte ikisi. Örneğin on dBm IIP3 ve eksi yüz dBm tabanla yetmiş üç virgül üç desibel bulunur.`,
    },
    {
      id: 'ch09-s4',
      title: 'Alıcı-Verici Mimarisi ve Verimlilik',
      narration: `Alıcı mimarileri, anten sinyalini işlenebilir bir ara frekansa taşımak için farklı yollar izler. Süperheterodin alıcıda sinyal önce ara frekansa indirilir; filtreleme ve yükseltme tek frekansta yapılır, ancak ayna frekansı ve hayalet sinyaller bastırılmalıdır. Doğrudan çevrim alıcıda sinyal tabana indirilir; daha az bileşen kullanır ama yerel osilatör sızıntısı ve I/Q dengesizliği doğurur. Duyarlılık, gürültü tabanı artı gürültü sayısı artı istenen minimum SNR'ye eşittir. Örneğin iki yüz kilohertz bantta beş desibel NF ve on desibel SNR ile duyarlılık yaklaşık eksi yüz altı dBm'dir. Vericide A, AB, B, C ve anahtarlamalı D, E, F sınıfı güç yükselteçleri verim ile doğrusallık arasında farklı dengeler kurar; modern sistemler dijital ön bozulmayla verimi artırır.`,
    },
  ],
  quiz: [
    {
      q: 'Oda sıcaklığında (290 K) termal gürültünün güç spektral yoğunluğu yaklaşık nedir?',
      options: ['−114 dBm/Hz', '−174 dBm/Hz', '−98 dBm/Hz', '−204 dBm/Hz'],
      answer: 1,
      explain: 'kTB = 10 log₁₀(1,38×10⁻²³ × 290 × 1) ≈ −203,97 dBW/Hz = −173,97 dBm/Hz ≈ −174 dBm/Hz. 20 MHz bant genişliğinde bu taban 73 dB yükselir; üzerine NF eklenir.',
    },
    {
      q: 'Friis kaskad gürültü formülüne göre bir alıcı zincirinin toplam gürültü sayısını en çok hangisi belirler?',
      options: [
        'Son katın kazancı',
        'İlk katın gürültüsü ve kazancı',
        'Toplam güç tüketimi',
        'Antenin fiziksel boyu',
      ],
      answer: 1,
      explain: 'F = F1 + (F2−1)/G1 + (F3−1)/(G1G2) + … ifadesinde ikinci ve sonraki katların gürültü katkısı önceki kazançlarla bölünür. Bu yüzden düşük NF’li ve yeterli kazançlı bir LNA ilk kata konur; ondan önceki kablo kaybı NF’yi doğrudan bozar.',
    },
  ],
};
