export default {
  id: 8,
  number: '08',
  label: 'OP-AMP',
  title: 'Op-Amp: Analogun İsviçre Çakısı',
  subtitle: 'İdeal op-amp, sanal toprak, eviren-evirmeyen, toplayıcı, integral ve karşılaştırıcı: tek yapı taşıyla onlarca devre.',
  accent: '#ff8f6b',
  accent2: '#ffd166',
  lab: 'opamp',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'İdeal Op-Amp ve Altın Kurallar',
      narration: `Operasyonel yükselteç, adını analog hesaplama çağındaki toplama, çarpma ve integral işlemlerinden alır. İdeal modelde açık çevrim kazancı sonsuz, giriş direnci sonsuz, çıkış direnci sıfır ve bant genişliği sonsuzdur. Negatif geri besleme kurulduğunda bu soyutlama iki altın kurala indirgenir: girişler arasındaki gerilim farkı sıfır olur, yani sanal kısa devre oluşur; ve op-amp girişlerine akım akmaz. Gerçek bir 741'de açık çevrim kazancı yüz desibelin üzerinde, kazanç-bant çarpımı yaklaşık bir megahertz, slew hızı ise yarım volt bölü mikrosaniye civarındadır. Yine de besleme rayları sınırlıdır; çıkış hiçbir zaman besleme gerilimini aşamaz.`,
    },
    {
      id: 'ch08-s2',
      title: 'Eviren ve Evirmeyen Yükselteçler',
      narration: `Eviren yükselteçte giriş gerilimi giriş direnci üzerinden eksi girişe gelir; artı giriş topraklanmıştır, dolayısıyla eksi giriş sanal toprakta tutulur. Kazanç, eksi geri besleme direncinin giriş direncine bölümüdür. Yirmi iki kiloohm ve iki virgül iki kiloohm kazancı eksi on yapar; yarım voltluk bir giriş, beş voltluk ters fazlı bir çıkışa dönüşür. Evirmeyen düzenin girişi artı uca verilir; kazanç bir artı geri besleme direncinin toprak direncine oranıdır. On sekiz kiloohm ve iki kiloohm yine on kat kazanç verir ama çıkış girişle aynı fazdadır ve giriş direnci çok yüksektir. Her iki devrede de çıkış, besleme raylarına sıfır virgül bir ila iki volt kala doyuma girer. Eviren yükseltecin giriş direnci büyük ölçüde giriş direnci R_in ile sınırlıdır; bu yüzden yüksek empedanslı sensörleri doğrudan bağlamak sinyali zayıflatır. Evirmeyen düzen ise girişi doğrudan op-amp'ın yüksek dirençli artı girişine verir, dolayısıyla çok daha az yük getirir. Kazancı ayarlamak için geri besleme direncini değiştirmek kolaydır, ancak çok yüksek kazançlarda bant genişliği kazanç-bant çarpımı nedeniyle daralır. Ayrıca giriş gerilimi besleme raylarının dışına yaklaşırsa giriş katı doğrusal çalışmaz; ortak mod aralığı veri sayfasından kontrol edilmelidir. Çıkış akımı da yüke yetmelidir; aksi hâlde gerilim düşer ve kırpılma başlar.`,
    },
    {
      id: 'ch08-s3',
      title: 'Toplayıcı, Fark Alıcı ve Enstrümantasyon',
      narration: `Sanal toprak harika bir toplama noktasıdır: birden çok giriş kendi dirençleriyle eksi girişe akar, toplam akım geri besleme direncinden geçer ve gerilimler ağırlıklı olarak toplanır. On kiloohm geri besleme, on kiloohm ve yirmi kiloohm giriş dirençleriyle iki volt ve bir voltluk girişler eksi iki virgül beş voltluk çıkış verir. Fark alıcı ise iki girişin farkını yükseltir; dört direncin oranı tam eşleşmezse ortak mod sinyali sızar, bu yüzden CMRR direnç toleransına çok duyarlıdır. Enstrümantasyon yükselteci üç op-amp ve tek bir kazanç direnciyle bu sorunu çözer; sensör köprülerinde, tıbbi cihazlarda ve endüstriyel ölçümde standarttır.`,
    },
    {
      id: 'ch08-s4',
      title: 'İntegral, Türev ve Dalga Şekillendirme',
      narration: `Geri besleme koluna kondansatör koyunca matematik değişir. Eviren integral alıcıda giriş direnci R üzerinden gelen akım kondansatörü şarj eder; çıkış, girişin eksi bir bölü R C katı süreklilik integralidir. On kiloohm ve on nanofarad yüz mikrosaniyelik zaman sabiti verir; girişe artı bir volt uygularsak çıkış saniyede on bin volt hızla, yani milisaniyede on volt eğimle düşer. Girişe kare dalga verirsek çıkış üçgen dalgaya dönüşür. R ve C nin yerini değiştirmek türev alıcı yapar; çıkış girişin değişim hızıyla orantılıdır ve gürültüyü yükseltir. Bu iki blok fonksiyon üretecinin, PID denetleyicinin ve rampa tipi analog-dijital çeviricinin temelidir.`,
    },
    {
      id: 'ch08-s5',
      title: 'Karşılaştırıcı ve Schmitt Trigger',
      narration: `Geri besleme yoksa op-amp bir yükselteç değil, karşılaştırıcıdır. Artı giriş eksi girişten yüksekse çıkış pozitif raya, düşükse negatif raya yapışır; böylece sinüs veya üçgen girişi kare dalgaya çevrilir. Ama giriş eşik civarında gürültüyle titriyorsa çıkış defalarca zıplar. Pozitif geri besleme ekleyerek Schmitt trigger yaparız: artı ucun gerilimi çıkıştan iki dirençle bölünür ve iki ayrı eşik oluşur. On voltluk raylarda bir kiloohm ve dokuz kiloohm ile üst ve alt eşikler artı eksi bir volt olur; giriş bu genişlikteki histerezis bandını aşmadan çıkış değişmez. Böylece gürültülü bir sensör sinyali temiz bir dijital kenara dönüşür.`,
    },
  ],
  quiz: [
    {
      q: 'Eviren bir op-amp yükselteçte Rf = 22 kΩ, Rin = 2,2 kΩ ve giriş gerilimi 0,5 V ise çıkış gerilimi nedir?',
      options: [
        '+5,0 V',
        '−5,0 V',
        '−0,55 V',
        '−10 V',
      ],
      answer: 1,
      explain: 'Eviren yükselteçte Av = −Rf/Rin = −22k/2,2k = −10. Vout = Av · Vin = −10 · 0,5 V = −5,0 V. Çıkış girişle ters fazdadır; ±12 V beslemede −5 V doyum sınırının içindedir.',
    },
    {
      q: 'Toplam geri besleme direnci Rf = 10 kΩ olan eviren bir toplayıcıda V1 = 2 V (R1 = 10 kΩ) ve V2 = 1 V (R2 = 20 kΩ) girilirse çıkış gerilimi nedir?',
      options: [
        '−2,5 V',
        '+2,5 V',
        '−3,0 V',
        '−1,5 V',
      ],
      answer: 0,
      explain: 'Sanal toprak nedeniyle her giriş kendi akımını üretir: I1 = 2/10k = 0,2 mA, I2 = 1/20k = 0,05 mA. Toplam 0,25 mA, Rf üzerinden akar: Vout = −Rf·(V1/R1 + V2/R2) = −10k · 0,25 mA = −2,5 V.',
    },
  ],
};
