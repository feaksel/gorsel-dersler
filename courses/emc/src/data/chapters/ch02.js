export default {
  id: 2,
  number: '02',
  label: 'STANDARTLAR',
  title: 'Emisyon Ölçümü ve Standartlar',
  subtitle: 'CISPR, EN 55032 ve FCC limitleri; iletim ve ışıma bantları, LISN, alıcı ve yarı yansımasız oda. Bu ders eğitim amaçlıdır; geçerli sürüm resmî standarttadır.',
  accent: '#f97316',
  accent2: '#facc15',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Kural Kitabı: CISPR, EN 55032, FCC',
      narration: `Emisyon ölçümü belirli bir standardın tarif ettiği düzenekle yapılır. Çoklukla karşılaştığımız CISPR 32, Avrupa'da EN 55032 adıyla yürürlüktedir ve çoklu ortam cihazlarının emisyon limitlerini belirler. Sınıf B, ev ve ofis gibi yaşam alanları için daha sıkıdır; sınıf A ise endüstriyel ortamlar içindir ve tipik olarak on desibel daha gevşektir. ABD'de Federal Communications Commission, yani FCC, Part 15 kapsamında sınıf B cihazlar için hem iletim hem ışıma limitleri koyar. Limitler, uygun sürüm ve cihaz sınıfına göre değişir; bu dersteki değerler eğitim amaçlı özetlerdir. Sertifikasyon için daima geçerli standart sürümü ve akredite laboratuvar geçerlidir. Avrupa Birliği'nde EMC Direktifi 2014/30/EU, radyo ekipmanı için ise Kırmızı Direktif 2014/53/EU emisyon ve bağışıklık gereklerini düzenler; üretici uygunluk beyanı ve teknik dosya hazırlar.`,
    },
    {
      id: 'ch02-s2',
      title: 'İletim Bandı: 150 kHz – 30 MHz',
      narration: `İletilen emisyon, cihazın güç veya ağ portundan kabloya verdiği radyo frekansı gürültüsüdür ve yüz elli kilohertz ile otuz megahertz arasında ölçülür. Ölçüm için hat empedansı sabitleme ağı, yani LISN kullanılır: elli mikrohenri ve elli ohm ile cihaza standart bir yük görürken, alıcıya da gürültüyü besler. CISPR 32 sınıf B için ana şebeke portunda kuazi-tepe limiti orta bantta elli altı, beş megahertz üzerinde altmış dB mikrovolttur; ortalama dedektör limiti bunun on desibel altındadır. Yüz elli ile beş yüz kilohertz arasında limit frekansın logaritmasıyla doğrusal azalır. Ölçümde çözünürlük bant genişliği dokuz kilohertzdir. Ölçüm sırasında LISN'in toprağı ölçüm odasının referans düzlemine kısa ve geniş bir bağlantıyla oturtulur; alıcı bandı tararken tepe ve ortalama değerler ayrı ayrı kaydedilir.`,
    },
    {
      id: 'ch02-s3',
      title: 'Işıma Bandı: 30 MHz – 1 GHz',
      narration: `Işınan emisyon, cihazın çevreye elektromanyetik dalga olarak yaydığı enerjidir. Ölçüm otuz megahertzden başlar; üst sınır cihazın içindeki en yüksek frekansa göre bir, beş hatta altı gigahertze kadar çıkabilir. CISPR 32 sınıf B için üç metrede ölçülen sınır, otuz ile iki yüz otuz megahertz arasında kırk, iki yüz otuz megahertz ile bir gigahertz arasında kırk yedi dB mikrovolt bölü metredir. On metrede aynı limitler on desibel daha düşüktür. Ölçümde alıcı anteni yatay ve dikey kutuplanmada, bir ila dört metre yükseklikte taranır ve cihaz dönen bir masa üzerinde üç yüz altmış derece çevrilir. Bir gigahertz üzerinde çözünürlük bant genişliği bir megahertze çıkar.`,
    },
    {
      id: 'ch02-s4',
      title: 'Ölçüm Odası: Sessiz Laboratuvar',
      narration: `Doğru bir ışıma ölçümü, dış dünyadan gelen yayınların bastırıldığı bir ortam ister. Yarı yansımasız oda, duvarları ve tavanı ferrit karolar ve piramit sünger soğurucularla kaplı, zemini ise iletken bir düzlem olan bir odadır. Zemin yansıması bilinçli olarak korunur; böylece cihazdan doğrudan gelen dalga ile zeminden yansıyan dalga, açık saha ölçümüne benzer biçimde girişim yapar. Odanın geçerliliği, normalize saha zayıflaması ölçümüyle düzenli olarak doğrulanır. Alıcı, dar bantlı ve hassas bir spektrum analizörüdür; anten faktörü, kablo kaybı ve ön yükselteç kazancı hesaba katılarak saha şiddetine çevrilir. Ortam gürültüsü limitin altında olmalıdır. Bu ders kapsamındaki kurulumlar öğretici bir özet sunar.`,
    },
  ],
  quiz: [
    {
      q: 'İletilen emisyon ölçümünde LISN (hat empedansı sabitleme ağı) kullanılmasının temel amacı nedir?',
      options: [
        'Cihazın gerilimini yükseltmek',
        'Cihaza standart ve tanımlı bir yük empedansı sunarken gürültüyü ölçüm alıcısına aktarmak',
        'Şebeke gürültüsünü tamamen yok etmek',
        'Ölçüm odasının sıcaklığını sabit tutmak',
      ],
      answer: 1,
      explain: 'LISN (50 µH / 50 Ω V-ağı) EUT portunda standardın öngördüğü empedansı tanımlar, şebekeye giden RF gürültüsünü bloke eder ve EUT gürültüsünü 50 Ω alıcı portuna yönlendirir. Ölçümlerin tekrarlanabilir olmasını sağlar.',
    },
    {
      q: 'CISPR 32 sınıf B ışıma limiti 3 m’de 30–230 MHz için 40 dBµV/m ise, 10 m’deki eşdeğer limit yaklaşık kaç dBµV/m olur?',
      options: ['30 dBµV/m', '40 dBµV/m', '50 dBµV/m', '20 dBµV/m'],
      answer: 0,
      explain: 'Uzak alanda alan şiddeti mesafeyle 1/d azalır; 10 m’ye çıkınca 20·log₁₀(10/3) ≈ 10,5 dB düşüş olur. Standart bunu 10 dB’lik farkla yansıtır: 3 m’de 40, 10 m’de 30 dBµV/m.',
    },
  ],
};
