export default {
  id: 7,
  number: '07',
  label: 'SİNYAL BÜTÜNLÜĞÜ',
  title: 'Dijital Sinyaller ve Sinyal Bütünlüğü',
  subtitle: 'Göz diyagramı, jitter, kenar hızı, crosstalk ve prob etkisiyle yüksek hızlı dijital ölçüm.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: 'eye',
  labLabel: 'Göz Diyagramı & Jitter',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Dijital Sinyalin Anatomisi',
      narration: `Dijital sinyal aslında iki seviye arasında sonlu hızda geçen analog bir dalgadır. Saniyede bir gigabitlik bir veri akışında her bit 1 nanosaniyelik bir birim aralığı kaplar. Yükselme ve düşme süreleri, mantıksal eşik seviyeleri, aşma ve zil sesi bu aralığın içinde kaybolmamalıdır. Rastgele bit dizileriyle üretilen bir sinyal, osiloskop ekranında sonsuz sayıda farklı darbe gösterir; bu yüzden ölçüm için tekrarlayan bir desen ya da uzun bir kayıt kullanılır. Lojik analizör hangi bitlerin geldiğini söyler ama kenar şeklini, yükselme süresini ve gürültü payını göstermez. Sinyal bütünlüğü, tam da bu analog ayrıntıların dijital kararları nasıl etkilediğini inceler. Yükselme süresi ve aşma miktarı, sürücü gücü ile hat empedansından etkilenir.`,
    },
    {
      id: 'ch07-s2',
      title: 'Göz Diyagramı ve Maske',
      narration: `Bir dijital veri akışını bit periyoduna göre üst üste bindirdiğinizde ortaya göz diyagramı çıkar. Her bit geçişi gözün köşelerini çizerken, gözün ortasındaki açıklık karar vermek için kalan payı gösterir. Bir gigabitlik bağlantıda birim aralığı 1 nanosaniyedir; ekranda 850 pikosaniyelik göz genişliği ve 600 milivoltluk göz yüksekliği görüyorsanız, karar devresi küçük gürültülere karşı hâlâ güvenlidir. Maske testi, gözün belirli bir yasak bölgeye girip girmediğini denetler. Gürültü artınca göz yukarıdan ve aşağıdan kapanır; zamanlama belirsizliği artınca yatayda daralır. Kalite faktörü, iki seviyenin ortalamaları farkını standart sapmaları toplamına böler; bu örnekte 10 çıkar ve hata olasılığının ne kadar küçük olduğunu anlatır. Maske testi, gözün yasak bölgeye girip girmediğini otomatik olarak denetler.`,
    },
    {
      id: 'ch07-s3',
      title: 'Jitter: Zamanlama Gürültüsü',
      narration: `Jitter, bir dijital kenarın ideal zamanından ne kadar saptığıdır. Rastgele jitter termal gürültüden doğar ve Gauss dağılımı izler; belirlenimli jitter ise desen etkileşimi ya da güç kaynağı gürültüsü gibi tekrarlanabilir nedenlerden gelir. Bir gigabitlik bağlantıda birim aralığı 1000 pikosaniyedir; 20 pikosaniye etkin değerinde rastgele jitter, hata olasılığı saniyede bir trilyonda bir hedeflendiğinde yaklaşık artı eksi 140 pikosaniye, yani toplamda 280 pikosaniyelik bir zamanlama payı ister. Bu hesap, Gauss dağılımında 7 sigma değerine karşılık gelir. Ber eğrisi, yani bit hata oranı eğrisi ile göz diyagramının zaman ekseni boyunca kalan açıklığı, kullanılabilir zamanlama payını gösterir. Jitter ölçerken osiloskobun kendi zaman tabanının jitter’ı da bütçeye eklenir; bu katkı unutulmamalıdır. Belirlenimli jitter desen bağımlıdır ve tekrarlayan dalga biçimlerinde kendini gösterir.`,
    },
    {
      id: 'ch07-s4',
      title: 'Kenar Hızı, Bant Genişliği ve Prob',
      narration: `Yüz pikosaniyelik bir kenarı ölçmek için osiloskopun kendi yükselme süresi yeterince kısa olmalıdır. 0,35 bölü yükselme süresi kuralıyla sinyalin bant genişliği 3,5 gigahertz çıkar. Osiloskop bu kadar geniş bantlı olmazsa ölçülen kenar yuvarlanır ve daha yavaş görünür; hata payını yüzde beşin altında tutmak için osiloskobun kenar süresi sinyalinkinin yaklaşık üçte biri, yani bant genişliği üç katı kadar olmalıdır. Probun kapasitesi ise ayrı bir tuzaktır: on pikofaradlık prob kapasitesi elli ohm kaynak direnciyle 500 pikosaniyelik bir zaman sabiti yapar ve 1,1 nanosaniyelik yükselme süresi ekler. Yüz pikosaniyelik kenar böylece tamamen kaybolur. Bu yüzden yüksek hızlı dijital ölçümde düşük kapasiteli aktif prob ya da uygun bir zayıflatıcı kullanılır. Bu nedenle yüksek hızlı ölçümde prob ve osiloskop birlikte değerlendirilir.`,
    },
    {
      id: 'ch07-s5',
      title: 'Crosstalk, Yansıma ve Sonlandırma',
      narration: `Yan yana koşan iletkenler birbirlerine manyetik ve kapasitif kuplajla enerji aktarır. Saldırgan hattaki 3,3 voltluk bir basamak, yüzde 7,6 kuplajla kurban hatta 250 milivoltluk bir sivri tepe bindirebilir; bu da mantıksal eşik payını yer. Yansımalar ise hattın sonu uyumsuzsa sinyali bastırır ya da bozar. Kaynak ucu sonlandırması, sürücünün çıkış direnciyle seri bir direnç ekleyerek toplamı elli ohma tamamlar; on ohm çıkış direncine 40 ohm seri direnç, yansıma katsayısını sıfıra indirir. Seri sonlandırma yalnızca noktadan noktaya hatlarda iyi çalışır ve yüksek empedanslı alıcının girişine güvenmek zorundadır. Ölçüm yaparken probun eklediği kapasite ve toprak döngüsü, gördüğünüz zil sesinin bir kısmını kendisi üretebilir; bu yüzden sinyal bütünlüğü ölçümünde bağlantı düzeni en az cihaz kadar önemlidir. Toprak döngüsünü küçültmek, ölçülen zil sesinin bir kısmını da ortadan kaldırır.`,
    },
  ],
  quiz: [
    {
      q: '1 Gbit/s NRZ bir bağlantıda birim aralığı (UI) ve 100 ps yükselme süreli bir kenar için sinyalin yaklaşık bant genişliği nedir? (tr ≈ 0,35 / BW)',
      options: ['UI = 100 ps; BW ≈ 350 MHz', 'UI = 1 ns; BW ≈ 3,5 GHz', 'UI = 1 ns; BW ≈ 350 MHz', 'UI = 10 ns; BW ≈ 35 MHz'],
      answer: 1,
      explain: '1 Gbit/s = 10⁹ bit/s olduğundan UI = 1/10⁹ = 1 ns. tr = 100 ps için BW ≈ 0,35 / 100 ps = 3,5×10⁹ Hz = 3,5 GHz. Osiloskop ve prob bu bant genişliğini desteklemezse kenar yuvarlak ölçülür.',
    },
    {
      q: '50 Ω kaynak direnciyle kullanılan 10 pF’lik bir prob kapasitesi, RC zaman sabiti ve %10–90 yükselme süresi olarak yaklaşık ne ekler? (tr ≈ 2,2·RC)',
      options: ['τ = 50 ps, tr ≈ 110 ps', 'τ = 500 ps, tr ≈ 1,1 ns', 'τ = 5 ns, tr ≈ 11 ns', 'τ = 500 ps, tr ≈ 100 ps'],
      answer: 1,
      explain: 'τ = R·C = 50 Ω × 10 pF = 500 ps. %10–90 yükselme süresi ≈ 2,2·τ ≈ 1,1 ns olur. Bu, 100 ps’lik bir kenarı tamamen maskeler; bu yüzden yüksek hızlı ölçümde 1 pF altı aktif problar tercih edilir.',
    },
  ],
};
