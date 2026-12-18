export default {
  id: 6,
  number: '06',
  label: 'AESA',
  title: 'Radarın Dijital Devrimi',
  subtitle: 'Binlerce küçük radar, tek bir büyük zekâ: aktif elektronik taramalı dizilerin içine bakıyoruz.',
  accent: '#38bdf8',
  accent2: '#fbbf24',
  lab: 'phased',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'T/R Modülünün İçi',
      narration: `Bir AESA'nın kalbi, her anten elemanının arkasındaki gönderme-alma modülüdür; kısaca T/R modülü. Gönderme zincirinde faz kaydırıcı sinyalin fazını, zayıflatıcı genliğini ayarlar; güç yükselteci sinyali antene sürer. Alma zincirinde antene gelen zayıf yankı önce limitleyici ve sirkülatörden geçer, düşük gürültülü yükselteçte gürültü eklemeden yükseltilir; sonra tekrar faz ve genlik kontrolünden geçerek alıcıya verilir. Sirkülatör aynı anteni gönderim ve alım için paylaştırır. Tüm bu bloklar birkaç milimetrekarelik tek bir monolitik mikrodalga tümleşik devresine sığabilir. Modülün gücü, verimi ve ısısı doğrudan radarın menzilini ve güvenilirliğini belirler.`,
    },
    {
      id: 'ch06-s2',
      title: 'Binlerce Küçük Radar',
      narration: `AESA'nın gücü ölçeklenebilirlikten gelir. Bir gemi radarında birkaç bin, bir savaş uçağında ise bin civarı T/R modülü bulunabilir. Her modül aynı sinyali paylaşır ama fazı ve genliği ayrı ayrı kontrol edilir; böylece hüzme mikrosaniyeler içinde istenen yöne atılabilir. Bu hız, aynı radarın bir milisaniyede hacim araması yapmasına, sonraki milisaniyede birkaç hedefi hassas izlemesine ve ardından bir füze için aydınlatma yapmasına imkân tanır. Modüllerden biri bozulursa dizinin kazancı yalnızca küçük bir oranda düşer; buna zarif bozulma, yani graceful degradation denir. Yüzde beş modül kaybı, birkaç ondalık desibel kayıptan ibarettir; radar görevine devam eder.`,
    },
    {
      id: 'ch06-s3',
      title: 'GaN, Isı ve Soğutma',
      narration: `AESA'nın en büyük düşmanı görünmeyen bir şeydir: ısı. Her modülün güç yükselteci verimli olsa bile enerjinin önemli bir kısmını ısıya çevirir; binlerce modül yan yana gelince yoğun bir ısı yükü doğar. İlk AESA'larda galyum arsenik transistörler kullanılıyordu. Galyum nitrür, yani GaN, daha geniş bant aralığına, daha yüksek kırılma alanına ve daha yüksek güç yoğunluğuna sahiptir; aynı boyutta çok daha fazla güç ve verim verir. Bu yüzden CENK, ÇAFRAD ve MURAD gibi yeni nesil radarlar GaN tabanlıdır. Bedeli, daha yüksek sıcaklık ve daha karmaşık soğutma sistemidir. Gemi radarlarında sıvı soğutma kanalları, uçaklarda ise yakıt veya hava ile soğutma kullanılır. Tasarım, güç ile ısıyı aynı anda dengelemek zorundadır.`,
    },
    {
      id: 'ch06-s4',
      title: 'Dijital Hüzmeleme ve Bilişsel Radar',
      narration: `Modern AESA'larda analog faz kaydırıcıların yerini giderek daha çok sayısal alıcı kanalları alıyor. Her elemanın veya alt dizinin çıkışı doğrudan sayısallaştırıldığında, hüzme oluşturma bir yazılım işlemine dönüşür. Artık aynı anda birden çok alım hüzmesi üretilebilir, yan loblar adaptif olarak bastırılabilir ve karıştırıcı yönünde sıfır oluşturulabilir. MIMO radarlar ise farklı elemanlardan farklı dalga biçimleri yayarak uzayda daha fazla serbestlik kazanır. Bütün bunların üstüne bilişsel radar katmanı eklenir: radar çevresini dinler, frekans ve dalga biçimini değiştirir, kaynaklarını yeniden planlar. Radar artık sabit bir cihaz değil, çevresine uyum sağlayan bir sensör sistemidir.`,
    },
    {
      id: 'ch06-s5',
      title: 'Elektronik Kalkan: ECCM',
      narration: `Elektronik harp çağında radar yalnızca görmekle kalmaz, görülmemek ve aldatılmamak zorundadır. Karıştırıcı bir uçak, radarın frekansına gürültü yayarak yankıyı bastırabilir ya da yanlış hedef üretmek için yankıyı taklit eden sinyaller gönderebilir. Radarın cevabı karşı-karşı tedbirlerdir: hızlı frekans atlama, düşük yakalanma olasılıklı dalga biçimleri, düşük yan loblar, yan lob bastırma, karıştırıcıyı yön bulup hüzmede boşluk açma ve karıştırıcıya doğru gitme. AESA'nın hüzme çevikliği ve çoklu görev yeteneği bu oyunu değiştirdi; çünkü radar bir yandan normal taramaya devam ederken diğer yandan karıştırıcıyı izleyebilir. Yine de her karıştırma tekniğine karşı sihirli bir çözüm yoktur; bu, ölçüm ile karşı ölçüm arasında süren bir mühendislik yarışıdır.`,
    },
  ],
  quiz: [
    {
      q: 'AESA’yı PESA’dan ayıran en temel özellik hangisidir?',
      options: [
        'AESA’da tek bir yüksek güçlü verici ve merkezî faz kaydırıcılar bulunur',
        'AESA’da her anten elemanının (veya alt dizinin) kendi gönderme-alma modülü vardır',
        'AESA yalnızca mekanik olarak dönen antenlerle çalışır',
        'AESA yalnızca kısa menzilli navigasyon radarlarında kullanılır',
      ],
      answer: 1,
      explain: 'PESA’da tek verici gücü faz kaydırıcılarla dağıtılır. AESA’da ise güç dağıtık olarak her elemanın T/R modülünde üretilir; bu da zarif bozulma, hızlı hüzme atma ve çoklu görev sağlar.',
    },
    {
      q: 'GaN teknolojisinin AESA’ya sağladığı başlıca avantaj ve bunun bedeli nedir?',
      options: [
        'Daha düşük güç yoğunluğu; bedeli daha büyük anten',
        'Daha yüksek güç yoğunluğu ve verim; bedeli daha yoğun ısı yönetimi ihtiyacı',
        'Daha düşük maliyet; bedeli menzilin azalması',
        'Daha yavaş hüzme taraması; bedeli daha az güvenilirlik',
      ],
      answer: 1,
      explain: 'GaN daha geniş bant aralığı ve yüksek kırılma alanı sayesinde aynı boyutta daha çok RF güç üretir; bu güç ısıya dönüştüğü için sıvı soğutma veya güçlü termal tasarım gerekir.',
    },
  ],
};
