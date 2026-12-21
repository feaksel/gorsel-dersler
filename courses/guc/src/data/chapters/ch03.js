export default {
  id: 3,
  number: '03',
  label: 'DC → DC',
  title: 'Buck, Boost, Buck-Boost',
  subtitle: 'Endüktörün volt-saniye dengesi üzerine kurulu üç temel dönüştürücü.',
  accent: '#ffb347',
  accent2: '#5ad7e8',
  lab: 'buckboost',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Buck: Volt-Saniye Dengesi',
      narration: 'Buck dönüştürücü, giriş gerilimini endüktör ve kondansatörle daha düşük bir DC seviyeye indirir. Anahtar iletimdeyken endüktörün sol ucu girişe, sağ ucu çıkışa bağlanır; endüktör üzerinde giriş eksi çıkış kadar gerilim kalır ve akım doğrusal yükselir. Anahtar kesildiğinde serbest dönen diyot sağ ucu toprağa çeker; endüktör eksi çıkış gerilimiyle boşalır ve akım doğrusal düşer. Kararlı durumda endüktörün bir periyottaki net volt-saniyesi sıfır olmalıdır. Bu denge, çıkış geriliminin girişin görev oranı katı olduğunu verir: görev oranı yüzde yirmi beşse çıkış, girişin dörtte biridir. Akım dalgalanması, giriş eksi çıkış gerilimi çarpı iletim süresinin endüktansa bölümüyle bulunur. Bu oran yalnızca sürekli iletimde ve ideal elemanlarla tam olarak geçerlidir.',
    },
    {
      id: 'ch03-s2',
      title: 'Boost: Gerilimi Yukarı Çekmek',
      narration: 'Boost dönüştürücü aynı elemanları kullanır ama farklı bir sırayla: endüktör girişe seri, anahtar endüktörün çıkışını toprağa, diyot ise çıkışa bağlanır. Anahtar iletimdeyken endüktör giriş gerilimiyle şarj olur; diyot kapalıdır ve yükü yalnızca çıkış kondansatörü besler. Anahtar kesildiğinde endüktör akımı diyot üzerinden çıkışa akar ve giriş gerilimi ile kendi gerilimini üst üste bindirerek çıkışı yükseltir. Volt-saniye dengesi, çıkış geriliminin giriş bölü bir eksi görev oranı olduğunu gösterir. Örneğin 12 voltu 48 volta çıkarmak için görev oranı yüzde 75’tir. Giriş akımı süreklidir; çıkış diyot akımı kesintilidir. Ayrıca sağ yarı düzlemde bir sıfır, geri besleme kontrolünü zorlaştırır. Bu yüzden yüksek çıkış gerilimi isteyen boost tasarımlarında görev oranı 0,9’un altında tutulur.',
    },
    {
      id: 'ch03-s3',
      title: 'Buck-Boost ve Dört Dönüşüm Oranı',
      narration: 'Buck-boost dönüştürücüde endüktör, anahtar iletimdeyken enerji biriktirir; anahtar kesildiğinde bu enerji diyot üzerinden yüke boşalır. Çıkış geriliminin işareti girişin tersidir; büyüklüğü giriş çarpı görev oranı bölü bir eksi görev oranıdır. Görev oranı yarım olduğunda çıkış büyüklüğü girişe eşit olur; yarımdan küçükse gerilim düşer, büyükse yükselir. Bu yüzden buck-boost hem düşürüp hem yükseltebilir; bedeli ters polarite ve kesintili çıkış akımıdır. Aynı ailede Cuk dönüştürücü kondansatörle enerji aktarır ve giriş-çıkış akımını sürekli tutar; SEPIC ve Zeta ise pozitif çıkışla çalışır. Dönüşüm oranı eğrilerini karşılaştırmak topoloji seçiminin ilk adımıdır. Ters polarite gerektirmeyen uygulamalarda SEPIC ya da iki aşamalı çözümler tercih edilir.',
    },
    {
      id: 'ch03-s4',
      title: 'CCM, DCM ve Sınır',
      narration: 'Endüktör akımı hiç sıfıra düşmüyorsa dönüştürücü sürekli iletim modunda, kısaca CCM’de çalışır. Yük hafifledikçe ortalama akım düşer ve akım dalgalanması sıfır çizgisine değdiğinde sınıra ulaşılır; altında kesintili iletim modu, yani DCM başlar. Buck için sınır endüktansı, bir eksi görev oranı çarp yük direnci bölü iki çarp frekanstır. Örneğin 24 volttan 12 volta, 6 ohm yükle, 100 kilohertzde çalışan bir buck için sınır endüktans 15 mikrohenridir. Bunun altında çıkış gerilimi görev oranından bağımsız olarak yükselir; kazanç değişir ve kontrol daha zorlaşır. Tasarımda genellikle nominal yükün biraz altında CCM’de kalmayı hedefleriz. Hafif yük verimi ve dinamik yanıt, iletim moduyla yakından ilişkilidir.',
    },
    {
      id: 'ch03-s5',
      title: 'Senkron Doğrultma ve Pratik Kayıplar',
      narration: 'Klasik buck devresinde anahtar kesilirken akımı diyot taşır; diyodun ileri gerilim düşümü, düşük çıkış gerilimlerinde verimin en büyük düşmanıdır. Örneğin 5 voltluk çıkışta 0,4 voltluk bir diyot düşümü tek başına yüzde sekiz kayıp demektir. Senkron buck, diyodun yerine kanalı düşük dirençli başka bir MOSFET koyar; akım, direnci birkaç miliohm olan kanaldan akar. Böylece 5 volt 3 amperlik bir çıkışta diyot kaybı yerine yalnızca onlarca miliwatt harcanır. İki anahtarın kısa süreliğine birlikte iletime geçmesini engellemek için ölü zaman bırakılır; bu aralıkta gövde diyodu iletime girer. Hafif yükte darbe atlama ve diyot benzetimi kayıpları azaltır. Doğru ölü zaman seçimi, senkron buck’ın verimini doğrudan etkiler.',
    },
  ],
  quiz: [
    {
      q: '48 V girişten 12 V çıkış üreten, 200 kHz’de çalışan ve 10 µH endüktör kullanan CCM buck dönüştürücüde tepe-tepe endüktör akım dalgalanması ne kadardır?',
      options: [
        '1,5 A',
        '3,0 A',
        '4,5 A',
        '9,0 A',
      ],
      answer: 2,
      explain: 'Görev oranı D = V_out / V_in = 12 / 48 = 0,25’tir. ΔI_L = (V_in − V_out)·D / (L·f) = (48 − 12) × 0,25 / (10×10⁻⁶ × 200×10³) = 9 / 2 = 4,5 A olur.',
    },
    {
      q: '12 V girişten 36 V çıkışa 2 A sağlayan ideal CCM boost dönüştürücünün görev oranı ve ortalama giriş (endüktör) akımı nedir?',
      options: [
        'D = 0,333; I_L = 2 A',
        'D = 0,667; I_L = 6 A',
        'D = 0,667; I_L = 2 A',
        'D = 0,750; I_L = 8 A',
      ],
      answer: 1,
      explain: 'Boost’ta V_out = V_in / (1 − D) → D = 1 − 12/36 = 0,667. Güç dengesinden V_in·I_L = V_out·I_out → I_L = (36 × 2) / 12 = 6 A. Çıkış akımı kesintili olsa da giriş endüktör akımı süreklidir.',
    },
  ],
};
