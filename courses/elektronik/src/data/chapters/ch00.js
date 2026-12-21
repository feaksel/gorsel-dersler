export default {
  id: 0,
  number: '00',
  label: 'TEMELLER',
  title: "Elektriğin ABC'si",
  subtitle: 'Yük, gerilim, akım, direnç ve güç: her devre bu dört büyüklüğün dilini konuşur.',
  accent: '#ff8f6b',
  accent2: '#ffd166',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Pilden Devreye',
      narration: `Bin sekiz yüzde Alessandro Volta, bakır ve çinko levhaları tuzlu suya batırılmış kartonlarla üst üste dizdi ve ilk sürekli elektrik kaynağını yaptı. O günden beri aynı soruyu sorarız: yükü harekete geçiren nedir? Bir coulomb, yaklaşık altı virgül iki çarpı on üzeri on sekiz elektronun yüküdür. Gerilim, birim yükü iki nokta arasında taşımak için harcanan enerjidir; volt olarak ölçülür. Akım ise saniyede geçen yük miktarıdır: bir amper, saniyede bir coulomb demektir. Kapalı bir çevrimde pil bu yükü iter, yük de dirençten geçerken enerjisini ısıya çevirir.`,
    },
    {
      id: 'ch00-s2',
      title: 'Ohm Yasası: Üçlü Denge',
      narration: `Georg Simon Ohm, bin sekiz yüz yirmi yedideki çalışmalarında basit ama evrensel bir oran buldu: bir iletkenin uçları arasındaki gerilim, üzerinden geçen akımla doğru orantılıdır. Orantı sabitine direnç diyoruz; birimi ohm'dur. Sağdaki grafikte dört ohm'luk bir direnç var: üzerine on iki volt uyguladığımızda üç amper akar. Direnç iki katına çıkarsa akım yarıya iner; gerilimi iki katına çıkarırsak akım da iki katına çıkar. Akım-gerilim grafiğinin eğimi iletkenliği verir. Direncin tersi olan bu büyüklük, devrenin yükü ne kadar kolay geçirdiğini gösterir. Dikkat edin, Ohm yasası her malzeme için doğrusal değildir; diyot ve ampul gibi elemanlarda direnç gerilimle değişebilir. Ayrıca gerçek bir iletkenin direnci sıcaklıkla artar, çünkü ısınan atomlar elektronların yolunu daha çok keser. Bu yüzden güç hesaplarında direncin sabit kaldığını varsaydığımızı açıkça belirtmek gerekir. İlk devre çözümlerinde birimleri volt, amper ve ohm cinsinden tutmak hata payını en aza indirir. Laboratuvarda ölçtüğünüz değerlerle hesapladığınız değeri karşılaştırmak, modelin sınırlarını görmenin en hızlı yoludur.`,
    },
    {
      id: 'ch00-s3',
      title: 'Güç ve Isı',
      narration: `Elektrik enerjisinin ne kadar hızlı harcandığını güç söyler ve birimi vatttır. Bir direncin üzerindeki güç, gerilim ile akımın çarpımına eşittir: on iki volt, dört ohm üzerinden üç amper geçirirse otuz altı vat ısı açığa çıkar. Aynı ifadeyi akım veya gerilimle de yazabiliriz: akımın karesi çarpı direnç ya da gerilimin karesi bölü direnç. Enerji ise gücün zamanla çarpımıdır; watt-saat veya joule cinsinden ölçülür. Dokuz voltluk, beş yüz miliamper-saatlik bir pil yaklaşık dört buçuk vat-saat, yani on altı kilojoule enerji saklar. Güç hesabı, hiçbir parçanın ısınıp yanmaması için ilk güvenlik kontrolüdür.`,
    },
    {
      id: 'ch00-s4',
      title: 'Ölçmek: Multimetre',
      narration: `Bir devreyi anlamanın ilk adımı onu doğru ölçmektir. Multimetre, seçtiğiniz kademeye göre voltmetre, ampermetre veya ohmmetre olur. Voltmetre ölçülecek iki noktanın paraleline bağlanır ve yüksek giriş direnci sayesinde devreyi neredeyse hiç yüklemez; iyi bir masaüstü multimetre on megaohm civarındadır. Ampermetre ise akımın geçtiği hattın serisine girer; iç direnci çok düşüktür, çünkü üzerinde gerilim düşürmemesi gerekir. Direnç ölçümü yalnızca enerjisiz devrede yapılır. Kırmızı probun voltaj girişine, siyahın ortak uca takıldığından ve akım ölçerken seri prize geçildiğinden emin olun.`,
    },
  ],
  quiz: [
    {
      q: 'On iki voltluk bir kaynağa dört ohm luk bir direnç bağlanırsa devreden geçen akım ve direncin harcadığı güç nedir?',
      options: [
        '3 A ve 36 W',
        '0,33 A ve 4 W',
        '48 A ve 576 W',
        '3 A ve 12 W',
      ],
      answer: 0,
      explain: 'Ohm yasasıyla I = V / R = 12 / 4 = 3 A. Güç P = V · I = 12 · 3 = 36 W; aynı sonuç I²R = 9 · 4 = 36 W ve V²/R = 144 / 4 = 36 W ile de bulunur.',
    },
    {
      q: 'Bir devredeki direncin üzerindeki gerilimi ölçmek için voltmetre nasıl bağlanmalıdır?',
      options: [
        'Direncin serisine, akımın geçtiği yolun ortasına',
        'Direncin iki ucuna paralel; giriş direnci yüksek olduğu için devreyi çok az yükler',
        'Devrenin enerjisi kesilip ohm kademesine alınarak',
        'Kaynağın negatif ucuna tek probla',
      ],
      answer: 1,
      explain: 'Voltmetre ölçülecek iki nokta arasındaki gerilim farkını okur, bu nedenle paralel bağlanır. Yüksek giriş direnci (masaüstünde tipik olarak 10 MΩ) sayesinde devreden çektiği akım ihmal edilebilir. Enerjisiz ölçüm yalnızca direnç ölçümü için gereklidir.',
    },
  ],
};
