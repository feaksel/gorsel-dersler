export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Dijital Dünyaya Giriş',
  subtitle: 'Sürekli bir dünyadan iki kararlı seviyeye: ölçüm, gürültü payı ve neden FPGA?',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Analog Dünyadan Bitlere',
      narration: `Bir mikrofonun önünde konuştuğunuzu düşünün. Hava basıncı sürekli değişiyor; mikrofon bu değişimi sürekli bir gerilime çeviriyor. Bu gerilimin her an sonsuz sayıda olası değeri vardır. Dijital sistem ise yalnızca iki kararlı durumu tanır: sıfır ve bir. Aradaki köprü analog-dijital çeviricidir. Önce belirli aralıklarla örnek alır, sonra her örneği sonlu sayıda seviyeye yuvarlar. Saniyede kırk dört bin yüz örnek ve on altı bitlik çözünürlük, ses için altmış beş bin beş yüz otuz altı ayrı seviye demektir. Bitlere dönüştüğümüzde bilgi artık kopyalanabilir, saklanabilir ve gürültüye karşı daha dayanıklı olur. Bu çevrimin ilk adımı örnekleme, ikincisi kuantizasyon ve kodlamadır.`,
    },
    {
      id: 'ch00-s2',
      title: 'Lojik Seviyeler ve Gürültü Payı',
      narration: `Dijital dünyada sıfır ve bir soyut kavramlardır; gerçekte voltajlarla temsil edilirler. Üç virgül üç voltluk bir ailede girişin mantıksal sıfır sayılması için sıfır virgül sekiz voltun altında, mantıksal bir sayılması için iki voltun üstünde olması gerekir. Çıkışlar ise sıfır için sıfır virgül dört voltun altına, bir için iki virgül dört voltun üstüne iner. Aradaki boşluklar gürültü payıdır: kötü niyetli parazit, seviyeyi karar eşiğinden uzak tutar. Yüksek gürültü payı, güvenilir dijital sistemin ilk şartıdır. Bu seviyeleri üreten aygıt, 1947'de Bell Laboratuvarları'nda icat edilen transistördür. Böylece dijital tasarım, voltajın kesin değeriyle değil, güvenli bantlarla ilgilenir.`,
    },
    {
      id: 'ch00-s3',
      title: 'Neden FPGA?',
      narration: `Aynı mantığı üç farklı yolla kurabilirsiniz. İşlemci, hazır donanımı üzerinde yazılımı sırayla çalıştırır: esnektir ama her komut için birkaç çevrim harcar. ASIC, tam istediğiniz devreyi silikondan döker: en hızlı ve en verimli çözümdür, ancak tasarım aylar sürer ve milyonlarca dolarlık başlangıç maliyeti ister. FPGA ise içindeki yapılandırılabilir mantık bloklarını ve yönlendirme ağını bir bit akışıyla yeniden bağlar. Üzerine istediğiniz paralel devreyi kurar, dakikalar içinde yeniden programlar, hatayı düzeltebilirsiniz. Bu yüzden prototipler, haberleşme sistemleri ve küçük seriler için vazgeçilmezdir. Şimdi kapıdan başlayıp kendi RISC-V işlemcimize kadar ilerleyeceğiz. Bu ders boyunca her adımı canlı devreler ve dalga formlarıyla izleyeceğiz.`,
    },
  ],
  quiz: [
    {
      q: 'Analog bir ses sinyalini dijitale çevirirken ilk yapılan işlem hangisidir?',
      options: [
        'Sinyali belirli zaman aralıklarında örneklemek',
        'Sinyalin frekansını yarıya indirmek',
        'Her örneği iki bitlik sayıya çevirmek',
        'Gürültüyü tamamen yok etmek',
      ],
      answer: 0,
      explain: 'Analog-dijital çeviricide önce örnekleme (zamanda ayrıklaştırma), ardından kuantizasyon (genlikte sonlu seviyeye yuvarlama) ve kodlama gelir.',
    },
    {
      q: 'ASIC ile FPGA’yı başlangıç maliyeti ve esneklik açısından karşılaştıran ifade hangisidir?',
      options: [
        'FPGA’nın başlangıç maliyeti ASIC’ten çok daha yüksektir.',
        'ASIC yeniden programlanabilir, FPGA ise üretim sonrası değiştirilemez.',
        'ASIC yüksek başlangıç maliyeti ve uzun tasarım süresi karşılığında en yüksek verimi verir; FPGA ise sonradan yeniden programlanabilir.',
        'FPGA yalnızca yazılım geliştirmek için kullanılır, donanım ezmez.',
      ],
      answer: 2,
      explain: 'ASIC’te silikon maskeleri pahalıdır ve tek seferliktir; FPGA’da mantık blokları ve yönlendirme SRAM tabanlı yapılandırma bitleriyle değiştirilebilir.',
    },
  ],
};
