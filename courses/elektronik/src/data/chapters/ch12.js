export default {
  id: 12,
  number: '12',
  label: 'PCB & ÜRETİM',
  title: "PCB'ye Doğru: Breadboard'dan Ürüne",
  subtitle: 'Breadboard, lehim, decoupling, toprak, ölçüm ve hata avı: devreyi güvenle çalışan bir ürüne dönüştürmek.',
  accent: '#ff8f6b',
  accent2: '#ffd166',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Breadboard: Lehimden Önce',
      narration: `Devre denemenin en hızlı yolu breadboard'dur. İçindeki yaylı metal klipler, orta oluk etrafında beşerli sıralar hâlinde dikey olarak bağlıdır: aynı sütundaki beş delik birbirine bağlıdır, orta oluk ise iki yanı ayırır. Entegreler bu oluğun üzerine oturtulur; böylece iki sıradaki bacaklar kısa devre olmaz. Delikler arası mesafe iki virgül elli dört milimetredir, yani bir onda bir inçtir. Kenarlardaki uzun raylar besleme ve toprak için kullanılır. Breadboard hızlıdır ama her klipte onlarca miliohm temas direnci, kablolarda ise küçük parazit kapasitesi vardır; yüksek frekanslı ve hassas devrelerde son sözü PCB söyler. Breadboard üzerinde yüksek akım taşıyan güç hatlarını kısa tutmak ve aynı rayı hem beslemeye hem sinyale ortak kullanmamak önemlidir. Entegre bacaklarını yerleştirirken orta oluğun doğru yanda kalmasına dikkat edilir; aksi hâlde bacaklar aynı klip sırasına düşer ve kısa devre olur. Uzun atlama kabloları anten gibi davranıp gürültü toplayabilir, bu yüzden sinyal kablolarını kısa ve toprak dönüşüne yakın tutmak gerekir. Ayrıca breadboard'daki temas direnci sıcaklıkla ve oksitlenmeyle artar; ölçüm sonuçları kararsız görünüyorsa bağlantıları yeniden bastırmak veya lehimli bir kartla doğrulamak gerekir. Prototip çalıştığında bir sonraki adım, şemayı ve yerleşimi PCB'ye taşımaktır.`,
    },
    {
      id: 'ch12-s2',
      title: 'Lehim: Metalurji ve Isı',
      narration: `Lehim, yalnızca yapıştırıcı değil, alaşım oluşturan bir metalürji işlemidir. Kalay-kurşun ötektik lehimi yüz seksen üç derecede erir; kurşunsuz SAC305 alaşımı ise iki yüz on yedi ila iki yüz yirmi derecede yumuşar. Bu yüzden kalaylı lehimde havya ucu üç yüz yirmi-üç yüz elli derece, kurşunsuzda üç yüz elli-üç yüz seksen derece civarında tutulur. İyi bir lehim parlak, koni biçimli ve ıslaktır; soğuk lehim matt ve grenlidir, köprü ise iki pad'i birleştirir. Önce pad ve bacak birlikte ısıtılır, sonra lehim beslenir ve hemen çekilir; uzun ısıtma pad'i kaldırır. Flux oksidi temizler, havalandırma ve koruyucu gözlük şarttır. ESD bileklik ve topraklanmış mat, statik yükten duyarlı parçaları korur.`,
    },
    {
      id: 'ch12-s3',
      title: 'Decoupling ve Toprak: Sessiz Güç',
      narration: `Bir entegre her anahtarlandığında besleme akımını nanoboyutlu darbeler hâlinde çeker; bu darbeleri yoldaki endüktans karşılamaya çalışırsa besleme gerilimi titrer. Çözüm decoupling kondansatörüdür: her entegrenin besleme bacağının hemen yanına yüz nanofaradlık seramik bir kondansatör ve biraz uzağa on mikrofaradlık bir tampon koyarız. Yüz nanofarad on megahertzde yaklaşık sıfır virgül on altı ohm empedans gösterir; yüksek frekansta kısa devre gibidir. Kritik olan kondansatörün varlığı değil, akım döngüsünün alanıdır: gidiş ve dönüş izleri ne kadar yakınsa endüktans o kadar küçüktür. Toprak, tek bir noktada birleşen yıldız düzeninde veya kesintisiz bir düzlem olarak tasarlanır; dijital ve analog dönüş yolları ayrılır.`,
    },
    {
      id: 'ch12-s4',
      title: 'PCB Tasarımı ve Termal Yönetim',
      narration: `Breadboard'dan PCB'ye geçerken amaç yalnızca lehimi kalıcı kılmak değil, parazitleri ve ısıyı yönetmektir. Bakır izlerin her milimetresi yaklaşık bir nanohenri endüktans taşır; bir via da yaklaşık aynı mertebede endüktans ekler. Bu yüzden yüksek akımlı yollar kısa ve geniş, geri dönüş yolu ise hemen altındaki toprak düzlemidir. Akım ölçümlerinde gerilim düşüşünü ölçen Kelvin bağlantısı kullanılır: güç yolu ile ölçüm yolu ayrılır. Isı için bakır alanı ve termal via dizileri bir ısı yayıcı gibi çalışır; güçlü transistörlerin altına çok sayıda via koymak birleşim sıcaklığını düşürür. Tasarım kuralları, bileşen yerleşimi ve okunabilir silkscreen, ilk kartın çalışma şansını artırır.`,
    },
    {
      id: 'ch12-s5',
      title: 'Ölçmek ve Hata Avlamak',
      narration: `Çalışmayan bir kartın önünde ilk kural panik yapmamaktır: önce besleme raylarını ölçün, sonra önyargı noktalarını, ardından sinyal yolunu izleyin. Multimetre on megaohm giriş direnciyle yavaş işaretleri iyi okur; osiloskop ise dalga şeklini ve zamanlamayı gösterir. On katlı probun giriş direnci yine on megaohm, kapasitesi on iki pikofarad civarındadır; yüz megaherzlik bir osiloskobun yükselebileceği en kısa kenar süresi yaklaşık üç virgül beş nanosaniyedir. Sıcak bir parça kısa devreye, soğuk bir bölge ise kopuk bağlantıya işaret eder. Sinyal enjeksiyonu, böl-ve-yönet yöntemi ve karşılaştırmalı ölçüm, hata avının en güvenilir araçlarıdır. Artık kendi devrenizi kurmaya hazırsınız.`,
    },
  ],
  quiz: [
    {
      q: 'Breadboard üzerinde orta oluğun iki yanındaki beş delikli sıralar hakkında hangisi doğrudur?',
      options: [
        'Aynı sütundaki beş delik birbirine bağlıdır; orta oluk iki yanı ayırır.',
        'Aynı satırdaki tüm delikler yatay olarak birbirine bağlıdır.',
        'Her delik birbirinden tamamen bağımsızdır.',
        'Orta oluk besleme gerilimi taşır.',
      ],
      answer: 0,
      explain: 'Standart breadboard da orta oluğun üstündeki A–E ve altındaki F–J sıralarında her sütun kendi içinde beş delikli bir klip şerididir. Entegre orta oluğa oturtulur, böylece iki yandaki bacaklar kısa devre olmaz. Kenardaki uzun raylar besleme/toprağa ayrılmıştır.',
    },
    {
      q: 'Bir entegrenin besleme bacağının hemen yanına 100 nF seramik decoupling kondansatörü koymanın temel amacı nedir?',
      options: [
        'Çıkış gerilimini yükseltmek',
        'Anahtarlama darbelerini kısa düşük endüktanslı bir döngüyle yerel olarak beslemek ve besleme gürültüsünü azaltmak',
        'Entegrenin saat frekansını artırmak',
        'Kartın ağırlığını azaltmak',
      ],
      answer: 1,
      explain: 'Dijital kapılar anahtarlanırken yüksek di/dt darbeleri çeker. Yakındaki 100 nF seramik kondansatör bu yüksek frekanslı akımı kısa bir yoldan sağlar; besleme izinin endüktansından kaynaklanan gerilim çökmelerini ve EMI yayılımını azaltır. Uzakta duran bir kondansatör endüktans yüzünden yüksek frekansta etkisiz kalır.',
    },
  ],
};
