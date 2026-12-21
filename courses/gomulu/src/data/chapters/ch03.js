export default {
  id: 3,
  number: '03',
  label: 'SAAT & GÜÇ',
  title: 'Saat Ağacı ve Güç',
  subtitle: "HSE, HSI, PLL, prescaler'lar, uyku modları ve yedek alanda yaşayan RTC.",
  accent: '#ffa94d',
  accent2: '#ff7d9c',
  lab: null,
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Kalp Atışı: HSE, HSI ve PLL',
      narration: `Mikrodenetleyicinin kalbi saattir. STM32F446'da on altı megahertzlik iç osilatör HSI her zaman hazırdır; ancak sıcaklıkla birkaç yüzde kayabilir. Daha kararlı zamanlama için sekiz megahertzlik harici kristal HSE kullanılır. Saat ağacında bir faz kilitli döngü, yani PLL, giriş saatini önce böler, sonra çarpar ve yeniden böler. Örneğin sekiz megahertz HSE'yi dörde böldüğümüzde iki megahertz elde ederiz; yüz seksen ile çarpıp ikiye böldüğümüzde yüz seksen megahertz sistem saati çıkar. PLL yapılandırması RCC_PLLCFGR kaydındaki M, N, P ve kaynak bitleriyle yapılır. Osilatör hazır olduğunda RCC_CFGR kaydındaki SWS bitleri yeni saati onaylar. Bu adım, tüm çevre birimlerinin hızını belirler.`,
    },
    {
      id: 'ch03-s2',
      title: "Prescaler'lar ve Zaman Tabanı",
      narration: `Sistem saatinden her çevre birimine doğrudan yüz seksen megahertz vermek ne gerekli ne de mümkündür. Bu yüzden saat ağacında bölücüler, yani prescaler'lar bulunur. AHB veri yolu bölücüsü bir olduğunda HCLK yüz seksen megahertz kalır. APB1 bölücüsü dört olduğunda çevre saati kırk beş megahertz olur ve bu hattaki zamanlayıcılar iki katıyla, doksan megahertz ile çalışır. APB2 bölücüsü iki olduğunda çevre saati doksan megahertz, zamanlayıcılar ise yüz seksen megahertz olur. Çekirdeğin içindeki SysTick zamanlayıcısı da bu HCLK ile beslenir; yükleme değeri bir milisaniyelik periyot için saat bölü bin eksi bir olarak hesaplanır. Bölücü kuralını bilmek, zamanlayıcı ve haberleşme hesaplarının temelidir.`,
    },
    {
      id: 'ch03-s3',
      title: 'Güç Modları: Sleep, Stop, Standby',
      narration: `Pille çalışan bir düğümde işlemci çoğu zaman veri beklemiştir. Cortex-M'de WFI veya WFE komutuyla uyku moduna girilir; ardından PWR_CR kaydındaki LPMS bitleri uyku derinliğini seçer. Sleep modunda yalnızca çekirdek saati durur, çevre birimleri çalışmaya devam eder ve herhangi bir kesme bizi saniyeler değil mikrosaniyeler içinde uyandırır. Stop modunda PLL ve yüksek hızlı osilatörler kapanır, SRAM'in içeriği korunur; uyanmak için harici kesme veya RTC alarmı gerekir. Standby modunda ise bir virgül iki voltluk çekirdek alanı tamamen kapanır; yalnızca yedek alan ve birkaç uyanma pini yaşamaya devam eder. Uyanma sonrası program baştan başlar. Uyku derinliği arttıkça tüketim düşer, uyanma gecikmesi ve bağlam kaybı artar.`,
    },
    {
      id: 'ch03-s4',
      title: 'RTC ve Yedek Alan: Uyuyan Saat',
      narration: `Stop veya Standby modunda bile zamanı takip etmek gerekir. Bunun için düşük hızlı harici bir otuz iki bin yedi yüz altmış sekiz hertzlik kristal LSE ve gerçek zaman saati RTC kullanılır. Otuz iki bin yedi yüz altmış sekiz iki üssü on beş olduğu için on beş bitlik bir bölücü tam bir saniyelik darbeyi üretir. RTC_TR ve RTC_DR kayıtları saati ve tarihi ikili kodlu ondalık düzeninde tutar; RTC_PRER ön bölücüleri, RTC_CR ise alarm ve uyanma kesmelerini yönetir. Yedek alan ayrı bir VBAT pininden beslenir; ana güç kesilse bile pille saat çalışmayı sürdürür. Alarm kesmesi çekirdeği uykudan uyandırabilir. Böylece cihaz günlerce suskun kalıp tam zamanında uyanabilir. Örneğin güneş enerjisiyle çalışan bir sensör düğümü bile yıllarca doğru tarih ve saat bilgisini koruyabilir.`,
    },
  ],
  quiz: [
    {
      q: 'STM32F446\'da 8 MHz HSE için PLLM=4, PLLN=180, PLLP=2 seçildiğinde SYSCLK kaç MHz olur?',
      options: ['90 MHz', '180 MHz', '360 MHz', '45 MHz'],
      answer: 1,
      explain: 'VCO girişi 8/4 = 2 MHz, VCO çıkışı 2×180 = 360 MHz, sistem saati 360/2 = 180 MHz olur.',
    },
    {
      q: 'Standby modunu Stop modundan ayıran temel özellik hangisidir?',
      options: [
        'Yalnızca çekirdek saatinin durması',
        'SRAM içeriğinin korunması',
        '1,2 V çekirdek alanının kapanması ve uyanmada programın baştan başlaması',
        'RTC\'nin tamamen kapanması',
      ],
      answer: 2,
      explain: 'Standby modunda 1,2 V alanı kapanır; yalnızca yedek alan (RTC, yedek SRAM) ve uyanma pinleri kalır. Uyanma bir reset gibi davranır.',
    },
  ],
};
