export default {
  id: 6,
  number: '06',
  label: 'ANTEN TEORİSİ',
  title: 'Anten Teorisi',
  subtitle: 'Hızlanan yüklerin uzaya bıraktığı dalga: dipolden dizi faktörüne ışımayı hesaplamak.',
  accent: '#fb7185',
  accent2: '#fbbf24',
  lab: 'array',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Işıma ve Yarım Dalga Dipol',
      narration: `Elektromanyetik ışımanın kaynağı hızlanan yüklerdir. Bir iletken üzerinde sinüzoidal akım salınırken yükler sürekli hızlanıp yavaşlar ve uzaya dalga yayılır. En temel anten yarım dalga dipoldür: uzunluğu serbest uzayda yarım dalga boyuna yakındır, pratikte rezonans için sıfır virgül kırk sekiz dalga boyuna kısaltılır. Akım dipol boyunca kosinüs dağılımı gösterir. Işıma direnci yaklaşık yetmiş üç ohm'dur; rezonansta giriş empedansı yetmiş üç artı kırk iki j ohm civarındadır. Dipolün yönlendirmesi bir virgül altmış dört, yani iki virgül on beş dBi'dir. Düzlemsel ışıma deseni sekiz şeklini andırır; eksende sıfır, yatay düzlemde maksimumdur. Gerçek beslemede dengeli dipolü koaksiyel hatta bağlamak için balun gerekir.`,
    },
    {
      id: 'ch06-s2',
      title: 'Işıma Deseni, Yönlendirme ve Kazanç',
      narration: `Bir antenin yönlülüğü, en güçlü yöndeki ışıma yoğunluğunun ortalama ışıma yoğunluğuna oranıdır; kazanç ise yönlülük çarpı verimdir. İzotropik anten her yöne eşit ışır ve yönlülüğü birdir. Hüzme genişliği, gücün yarıya düştüğü açı aralığıdır. Örneğin yirmi derece çarpı yirmi derece hüzme genişliği olan ideal bir antenin kazancı yaklaşık kırk bir bin iki yüz elli üç bölü dört yüz, yani yüz üç, yirmi otuz desibel civarıdır; pratikte yüzde altmış verimle bu on altı desibele yaklaşır. Polar desenler desibel ölçeğinde çizilir: dış halka sıfır desibel, iç halkalar onar desibel düşüşü gösterir. Anten kazancı desibel olarak EIRP hesabına doğrudan girer.`,
    },
    {
      id: 'ch06-s3',
      title: 'Dizi Faktörü ve Hüzme Şekillendirme',
      narration: `N elemanlı doğrusal bir dizinin uzak alan deseni, tek elemanın deseniyle dizi faktörünün çarpımıdır. Dizi faktörü, elemanlar arasındaki faz farkının ve uzaysal gecikmenin sinüs bölü sinüs ifadesidir. Bütün elemanlar aynı fazdaysa hüzme geniş kenara, yani diziye dik yöne bakar. Her elemana doğrusal artan bir faz kayması uygulandığında ana hüzme elektronik olarak döner. Eleman sayısı arttıkça hüzme daralır; yarım dalga aralıklı N elemanlı dizi için yarı güç genişliği yaklaşık sıfır virgül sekiz seksen altı lambda bölü N d'dir. Düzgün uyarımlı dizinin en büyük yan lobu eksi on üç virgül iki desibeldir; daha düşük yan lob için Taylor veya Dolph-Chebyshev ağırlıkları kullanılır.`,
    },
    {
      id: 'ch06-s4',
      title: 'Yakın Alan, Uzak Alan ve Ölçüm',
      narration: `Bir antenin yakın alanı reaktif yakın alan ve Fresnel bölgesinden oluşur; uzak alan ise Fraunhofer bölgesidir. Işıma deseni ancak uzak alanda, yani anten boyutunun karesinin iki katı bölü dalga boyundan daha uzak mesafelerde ölçülebilir. Örneğin bir metrelik bir anten on gigahertzde, dalga boyu üç santimetreyken altmış altı virgül yedi metreden sonra uzak alana girer. Bu mesafe laboratuvarda çoğu zaman yoktur; bu yüzden yankısız odalarda yakın alan taraması yapılır veya kompakt anten test aralıkları kullanılır. Yansımasız odanın duvarları soğurucu piramitlerle kaplıdır ve yansımaları eksi kırk desibelin altına indirir. Ölçüm belirsizliği için oda doğrulaması ve referans anten kalibrasyonu şarttır.`,
    },
    {
      id: 'ch06-s5',
      title: 'Polarizasyon, Empedans ve Besleme',
      narration: `Polarizasyon, elektrik alan vektörünün yayılma yönüne dik düzlemde çizdiği eğridir. Doğrusal polarizasyon dikey veya yatay olabilir; dairesel polarizasyon ise iki dik bileşenin doksan derece faz farkıyla birleşmesinden doğar ve sağ el ya da sol el yönünde döner. Dairesel polarizasyonda eksen oranı bir ideal olsa da gerçekte eliptik bir yörünge görülür. Verici ve alıcı polarizasyonları uyuşmazsa kayıp oluşur: doğrusal iki anten arasında kırk beş derece dönme üç desibel, doksan derece ise pratikte tam kayıp demektir. Dairesel bir anten doğrusal bir antenle yaklaşık üç desibel kayıpla çalışır ama uydu izlerinde Faraday dönmesinden etkilenmez. Besleme noktasındaki empedans, balun ve karşılıklı kuplaj anten verimini belirleyen temel tasarım değişkenleridir.`,
    },
  ],
  quiz: [
    {
      q: 'İdeal yarım dalga dipolün yönlülüğü ve dBi cinsinden kazancı nedir?',
      options: ['1,00 (0 dBi)', '1,64 (2,15 dBi)', '2,15 (3,32 dBi)', '4,00 (6,02 dBi)'],
      answer: 1,
      explain: 'Yarım dalga dipolün yönlülüğü D = 1,64’tür; 10 log₁₀(1,64) ≈ 2,15 dBi. Kayıpsız kabul edilen dipolün kazancı yönlülüğüne eşittir; ışıma direnci yaklaşık 73 Ω’dur.',
    },
    {
      q: 'Çapı 1 m olan bir anten 10 GHz’de (λ = 3 cm) uzak alan (Fraunhofer) sınırına yaklaşık kaç metrede ulaşır?',
      options: ['3,3 cm', '6,7 m', '66,7 m', '667 m'],
      answer: 2,
      explain: 'Fraunhofer sınırı r = 2D²/λ = 2 × 1² / 0,03 ≈ 66,7 m’dir. Bu mesafeden önce ışıma deseni antene olan uzaklıkla değişir; bu yüzden uzak alan ölçümleri genellikle yankısız odada veya kompakt test aralığında yapılır.',
    },
  ],
};
