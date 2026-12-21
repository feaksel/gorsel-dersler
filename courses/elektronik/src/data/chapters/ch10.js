export default {
  id: 10,
  number: '10',
  label: 'GÜRÜLTÜ',
  title: 'Gürültü, Bozulma ve Gerçek Dünya',
  subtitle: 'Termal gürültü, SNR, THD, CMRR ve toprak döngüsü: ideal denklemlerle gerçek ölçümler arasındaki fark.',
  accent: '#ff8a7a',
  accent2: '#ffc857',
  lab: null,
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Termal Gürültü: Elektronların Fısıltısı',
      narration: `Sıcaklık mutlak sıfırın üzerinde olduğu sürece elektronlar rastgele hareket eder ve her direnç kendi içinde bir gürültü gerilimi üretir. Bu termal gürültünün etkin değeri, dört çarpı Boltzmann sabiti çarpı mutlak sıcaklık çarpı direnç çarpı bant genişliğinin kareköküdür. Bir kiloohm için spektral yoğunluk oda sıcaklığında yaklaşık dört nanovolt bölü karekök hertzdir. Yirmi kilohertzlik ses bandında toplam gürültü sıfır virgül elli sekiz mikrovolt etkin değer olur. Bu gürültü beyazdır, yani spektrumda her frekansta aynı yoğunluktadır. Direnci düşürmek veya bant genişliğini daraltmak gürültüyü azaltır; sıcaklığı düşürmek ise ancak karekök oranında işe yarar. Termal gürültü, tek tek elektronların rastgele ısıl hareketinden doğar ve devreye özgü bir kaynak değildir; her dirençte sıcaklıkla birlikte vardır. Bu yüzden gürültü tabanını sıfırlamak mümkün değildir, ancak doğru direnç seçimiyle küçültülebilir. Örneğin yüksek empedanslı bir sensörü doğrudan okuyan devre, sensörün kendi gürültüsünü ve giriş katının gürültüsünü birlikte yükseltir. Gürültü analizinde dirençlerin yanında op-amp'ın gerilim ve akım gürültüsü de hesaba katılır; hangisinin baskın olduğu kaynak empedansına bağlıdır. Düşük gürültü tasarımı, bant genişliğini ihtiyaçtan fazla açmamakla ve ilk katı doğru seçmekle başlar.`,
    },
    {
      id: 'ch10-s2',
      title: 'SNR, Gürültü Bütçesi ve Ortalama',
      narration: `Bir ölçümün kalitesini sinyalin gürültüye oranı belirler. Gerilim oranlarında desibel, yirmi logaritma sinyal bölü gürültü ile hesaplanır. Bir voltluk etkin sinyal, sıfır virgül elli sekiz mikrovoltluk gürültünün yüz binlerce katıdır; bu da yaklaşık yüz yirmi beş desibellik bir dinamik aralık demektir. Gürültüyü azaltmanın pratik bir yolu ortalamadır: birbirinden bağımsız N ölçümün ortalaması gürültüyü karekök N kat azaltır. On altı ölçüm ortalaması sinyal-gürültü oranını on iki desibel iyileştirir; yüz ölçüm ise yirmi desibel kazandırır. Ancak bu yalnızca gürültü rastgele ve girişim periyodik değilse işe yarar. Kazanç katmanlarını sıralarken ilk katın gürültüsü baskın olduğu için düşük gürültülü ön yükselteç şarttır.`,
    },
    {
      id: 'ch10-s3',
      title: 'Bozulma: THD, Harmonikler ve ENOB',
      narration: `Doğrusal olmayan bir yükselteç sinüse kendi harmoniklerini ekler: ikinci, üçüncü ve daha yüksek katlar temel frekansın tam katlarında belirir. Toplam harmonik bozulma, harmoniklerin etkin değerlerinin kareleri toplamının karekökünün temel bileşene oranıdır. Temel yüzde üç ikinci, yüzde bir üçüncü harmonik içeriyorsa toplam bozulma yüzde üç virgül on altıdır. Bozulma ve gürültüyü birlikte ölçen büyüklük THD artı N dir; binde bir, yani eksi altmış desibel olduğunda sinyal-gürültü ve bozulma oranı altmış desibeldir. Bir analog-dijital çeviricinin etkin bit sayısı bu değerden bir virgül yetmiş altı çıkarılıp altı virgül sıfır ikiye bölünerek bulunur; altmış desibel yaklaşık dokuz virgül yedi bit eder. Kırpılan bir sinüsün tepe noktaları bu harmonikleri en belirgin şekilde üretir.`,
    },
    {
      id: 'ch10-s4',
      title: 'CMRR, PSRR ve Toprak Döngüsü',
      narration: `Gerçek op-amp iki girişe aynı anda gelen ortak mod gerilimini tamamen yok edemez. CMRR, diferansiyel kazancın ortak mod kazancına oranıdır; doksan desibel, ortak modun yalnızca otuz iki binde birinin çıkışa ulaştığı anlamına gelir. Benzer şekilde PSRR, besleme dalgalanmasının çıkışa ne kadar sızdığını ölçer; seksen desibel iyi bir değerdir. Gerçek dünyanın en sinsi düşmanı ise toprak döngüsüdür: bir amperlik dönüş akımı, on miliohm'luk ortak toprak yolunda yüz milivoltluk elli hertz gürültüsü doğurur ve bu doğrudan hassas sensör sinyaline biner. Yıldız topraklama, diferansiyel ölçüm, izolasyon ve tek noktadan referans bu döngüyü kırar; gürültüyü yok etmek değil, yolunu kesmek gerekir.`,
    },
  ],
  quiz: [
    {
      q: '1 kΩ luk bir direncin 300 K de 20 kHz bant genişliğindeki termal gürültü gerilimi yaklaşık kaçtır? (k = 1,380649×10⁻²³ J/K)',
      options: [
        '0,58 µV rms',
        '4,07 nV rms',
        '58 µV rms',
        '0,58 mV rms',
      ],
      answer: 0,
      explain: 'vn = √(4kTRB) = √(4 · 1,380649×10⁻²³ · 300 · 1000 · 20000) ≈ √(3,3136×10⁻¹³) ≈ 5,756×10⁻⁷ V ≈ 0,576 µV rms. 4,07 nV/√Hz değeri ise spektral yoğunluktur; bant genişliğinin kareköküyle çarpılınca 0,576 µV elde edilir.',
    },
    {
      q: 'THD+N değeri %0,1 (yani −60 dB) olan bir ADC nin SINAD değeri 60 dB ise etkin bit sayısı (ENOB) yaklaşık kaçtır?',
      options: [
        '6,0 bit',
        '9,7 bit',
        '12,0 bit',
        '16,0 bit',
      ],
      answer: 1,
      explain: 'ENOB = (SINAD − 1,76) / 6,02 = (60 − 1,76) / 6,02 ≈ 9,67 bit. İdeal bir N bit ADC nin SINAD değeri 6,02N + 1,76 dB olduğundan bu formül kullanılır. 16 bit için SINAD ≈ 98 dB gerekir.',
    },
  ],
};
