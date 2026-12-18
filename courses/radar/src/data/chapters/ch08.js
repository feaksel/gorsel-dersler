export default {
  id: 8,
  number: '08',
  label: 'TÜRKİYE I · CENK & ÇAFRAD',
  title: 'Millî Gözün Doğuşu: CENK ve ÇAFRAD',
  subtitle: 'ASELSAN’ın dönen 4D arama radarlarından, dört yüzeyli GaN AESA süitine uzanan millî deniz radarı hikâyesi.',
  accent: '#ef4444',
  accent2: '#fbbf24',
  lab: 'naval',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Millî Radarın Yolculuğu',
      narration: `Türkiye'nin radar hikâyesi, bir bağımlılıktan bir ekosisteme uzanan yolculuktur. ASELSAN, bin dokuz yüz doksan bir yılında Savunma Sanayi İcra Komitesi kararıyla radar teknolojilerini ulusal öncelik ilan etti ve kurumsal bir radar merkezi kurdu. İlk yıllarda deniz kuvvetlerinin arama radarları büyük ölçüde yabancı tasarımlardı; Thales tasarımı SMART-S Mk2'nin üretimi Türkiye'de yapılıyordu. Zamanla ALPER gibi düşük yakalanma olasılıklı radarlar, basında MAR-D adıyla anılan X-bandı arama radarları ve ardından CENK ailesi geldi. Bugün ASELSAN; denizde CENK, ÇAFRAD ve AKREP, karada ALP ve KALKAN, havada MURAD, kıyıda SERDAR, insansız hava araçlarında FULMAR aileleriyle katmanlı bir radar ekosistemi sunuyor. Bu, tek bir ürün değil, ortak bir teknoloji tabanıdır.`,
    },
    {
      id: 'ch08-s2',
      title: 'CENK: Dönen 4D Göz',
      narration: `CENK, ASELSAN'ın dönen aktif faz dizili deniz arama radarlarının ailesidir. Küçük gemiler için X-bandı CENK 200-N, yüz kilometre etkin menzil, yetmiş derece irtifa kapsaması, on beş, otuz veya altmış devir dakika dönüş hızı ve dört yüz elli kilonun altında üst yapı ağırlığı sunar. S-bandındaki CENK 300-N ise dokuz yüz kilonun altındaki ağırlığıyla bin iz kapasitesi ve sıvı soğutma getirir. Amiral gemisi CENK 400-N, galyum nitrür tabanlı gönderme-alma modülleriyle çalışan iki eksenli AESA bir arama radarıdır; otuz devirde dönerken hüzmesini elektronik olarak yüz dereceye kadar saptırabilir, yetmiş derece irtifayı tarar ve bin hedefe kadar iz takibi yapar. Broşürdeki dört yüz kilometrelik enstrümantasyon menzili ve yüz altmış kilometrenin üzerindeki avcı uçağı tespiti üretici beyanıdır. TCG İstanbul'un ana arama radarı CENK 400-N'dür.`,
    },
    {
      id: 'ch08-s3',
      title: 'ÇAFRAD: Dört Parçalı Dijital Kalkan',
      narration: `ÇAFRAD, Çok Amaçlı Faz Dizinli Radar, tek bir radardan çok bir radar süitidir. Dört alt sistemden oluşur: S-bandında uzun menzilli hacim araması yapan UMR, dört yüz elli kilometre enstrümantasyon menzili ve iki binden fazla iz kapasitesiyle hava resminin bel kemiğidir. X-bandındaki ÇFR, hacim ve ufuk hattı araması yapar, alçaktan hızlı gelen küçük hedefleri izler; yüz elli kilometre menzil ve bin iz kapasitesi sunar. X-bandı AYR aydınlatma radarı, yarı aktif füzeleri hedefe yönlendirmek için sürekli aydınlatma sağlar. Dönmeyen IFF anteni ise Mode 1, 2, 3, C, S ve 5 sorgulamalarıyla dostu düşmandan ayırır. Hepsi GaN temelli aktif faz dizili antenlerdir; tek direkte toplanabilir ya da gövdeye dağıtılabilir. İki bin on sekizde tek yüzeyli ÇFR-1 ve AYR-1 prototipleri TCG Göksu'da ESSM ile canlı atışla sınandı. ÇAFRAD, TF-2000 hava savunma muhriplerinin ana sensörü olarak geliştiriliyor.`,
    },
    {
      id: 'ch08-s4',
      title: 'ÇAFRAD Görev Zamanlaması',
      narration: `ÇAFRAD'ın gücü, farklı bantların ve antenlerin bir orkestra gibi çalışmasından gelir. UMR, S-bandında geniş hacmi uzun menzilden tarar ve bir temas gördüğünde ÇFR'ye ipucu verir. ÇFR, X-bandındaki dar ve çevik hüzmesini o yöne çevirir; daha yüksek çözünürlükle hedefi sınıflandırır, hızını ve yörüngesini çıkarır. Tehdit öncelik kazandığında ateş kontrol çözümü hesaplanır; yarı aktif füze kullanılacaksa AYR o hedefe kilitlenip aydınlatmayı üstlenir. Bütün bunlar olurken IFF sorgusu dostu düşmandan ayırır ve gelişmiş elektronik korunma teknikleri devreye girer. AESA'nın hüzme çevikliği sayesinde aynı anda yüzlerce iz güncellenebilir. Bu, tek bir antenin gücünden çok, farklı görevleri aynı anda zamanlayabilen bir kaynak yönetimi başarısıdır.`,
    },
    {
      id: 'ch08-s5',
      title: 'CENK mi ÇAFRAD mı? Birlikte Nasıl Çalışırlar?',
      narration: `CENK ile ÇAFRAD rakip değil, birbirini tamamlayan iki yaklaşımdır. CENK 400-N gibi dönen iki eksenli AESA radarlar, tek yüzeyle geniş bir hacmi sürekli tarar; maliyet, güç ve ağırlık bakımından verimlidir. İstif sınıfı fırkateynlerde CENK 400-N arama radarı, AKREP 300-N atış kontrol radarı, ALPER 200-N düşük yakalanma olasılıklı yüzey radarı ve AKREP-NI aydınlatma radarı birlikte görev yapar. ÇAFRAD ise dört sabit yüzeyli, çok bantlı, çok görevli bir süittir; TF-2000 gibi bölge hava savunması yapacak büyük platformlarda uzun menzilli erken ihbar, hassas takip ve füze güdümünü aynı mimaride birleştirir. Ayrıca 2025'te tanıtılan ÇAFRAD METE gibi dört panelli X-bandı türevler, sabit yüzeyli AESA'yı daha hafif platformlara taşımayı amaçlar. Doğru soru hangisinin daha iyi olduğu değil, hangi platformun hangi görevi kaç saniyede yapması gerektiğidir.`,
    },
  ],
  quiz: [
    {
      q: 'CENK 400-N’nin temel mimari özelliği hangisidir?',
      options: [
        'X-bandı, dönen tek yüzeyli mekanik radar',
        'S-bandı, GaN T/R modüllü, iki eksenli AESA dönen arama radarı',
        'C-bandı, dört sabit yüzeyli pasif faz dizili radar',
        'Ku-bandı, yalnızca atış kontrolü için kullanılan monopulse radar',
      ],
      answer: 1,
      explain: 'CENK 400-N, S-bandında GaN tabanlı T/R modülleriyle çalışan 2 eksenli AESA bir arama radarıdır; mekanik olarak döner ve hüzmesini elektronik olarak de yönlendirebilir.',
    },
    {
      q: 'ÇAFRAD süitinde yarı aktif füze güdümü için hedefi sürekli aydınlatan alt sistem hangisidir?',
      options: ['UMR (S-bandı uzun menzilli arama)', 'ÇFR (X-bandı çok fonksiyonlu radar)', 'AYR (X-bandı aydınlatma radarı)', 'IFF anteni'],
      answer: 2,
      explain: 'AYR, X-bandında yarı aktif füzelerin hedefe kilitlenmesi için gereken aydınlatma sinyalini üretir; UMR hacim arar, ÇFR hassas takip yapar, IFF ise kimlik sorgular.',
    },
  ],
};
