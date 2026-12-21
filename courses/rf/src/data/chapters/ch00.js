export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: "RF'e Giriş ve Elektromanyetik Spektrum",
  subtitle: 'Görünmeyen dalgaların dili: frekans, dalga boyu ve bir RF sisteminin blokları.',
  accent: '#7cc4ff',
  accent2: '#b48cff',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'RF Nedir, Neden Ayrı Bir Dil?',
      narration: `Radyo frekansı, yaklaşık üç kilohertz ile üç yüz gigahertz arasındaki elektromanyetik dalgalarla çalışır. Bu bantta dalga boyu, devre boyutlarıyla karşılaştırılabilir hâle gelir: yüz megahertzde üç metre, bir gigahertzde otuz santimetre, yirmi dört gigahertzde ise yalnızca on iki buçuk milimetredir. Bu yüzden RF mühendisliği devre elemanlarını toplu değil, dağılmış parametrelerle ve yürüyen dalgalarla düşünür. Kablo artık yalnızca bir tel değil; gecikmesi, empedansı ve kaybı olan bir iletim hattıdır. Anten ise elektrik enerjisini uzaya ışıyan bir dönüştürücüdür. Dalga boyu aynı zamanda anten boyutunu belirler: yarım dalga dipol, yüz megahertzde bir buçuk metre, iki virgül dört gigahertzde altı santimetre uzunluğundadır. Bu yüzden RF tasarımı frekans seçimiyle başlar.`,
    },
    {
      id: 'ch00-s2',
      title: 'Elektromanyetik Spektrum ve Bantlar',
      narration: `Elektromanyetik spektrumu logaritmik bir eksende düşünün: her on kat frekans, dalga boyunu on kat kısaltır. Üç kilohertzde dalga boyu yüz kilometreyi bulur; otuz gigahertzde bir santimetreye, üç yüz gigahertzde ise bir milimetreye iner. Spektrum; düşük, orta, yüksek, çok yüksek, ultra yüksek, süper yüksek ve ekstrem yüksek frekans bantlarına ayrılır. Orta dalga radyo, kısa dalga, FM yayını, GSM, Wi-Fi, GPS, beşinci nesil hücresel ağ ve radar sistemleri bu skalada farklı pencerelere yerleşir. Bant seçimi; menzil, bant genişliği, anten boyutu ve yayılım arasındaki dengeyle yapılır. Uluslararası tahsisler bu bantları servisler arasında paylaştırır: amatör telsiz, yayıncılık, havacılık, denizcilik, mobil ve uydu ayrı pencerelerde çalışır. Her ülkenin düzenleyici kurumu bu tahsisleri ulusal mevzuata aktarır.`,
    },
    {
      id: 'ch00-s3',
      title: 'RF Sisteminin Anatomisi',
      narration: `Bir RF sisteminin kalbinde dört işlev yatar: üretmek, yükseltmek, filtrelemek ve ışımak. Vericide osilatör sinyali modüle edilir, güç yükselteci seviyeyi çıkarır, filtre istenmeyen harmonikleri süzer ve anten dalgayı uzaya bırakır. Alıcıda anten zayıf sinyali toplar; düşük gürültülü yükselteç, karıştırıcı, ara frekans filtresi ve analog-dijital çevirici onu işlenebilir hâle getirir. Sistem tasarımının ortak dili desibeldir: güçler toplanır, kayıplar çıkarılır, kazançlar eklenir. Bu derste iletim hattından Smith chart'a, empedans uyumlamadan anten dizilerine ve link bütçesine kadar bu zinciri adım adım kuracağız. Bir RF mühendisinin ilk sorusu hangi frekansta, ne kadar güçle ve ne kadar gürültüyle çalışacağıdır; bu üç soru bütün tasarımı yönlendirir. Sistem bütçesi bu soruların cevabıyla kurulur.`,
    },
  ],
  quiz: [
    {
      q: "2,4 GHz'te boş uzaydaki dalga boyu yaklaşık nedir?",
      options: ['1,25 m', '12,5 cm', '3,0 cm', '1,25 cm'],
      answer: 1,
      explain: 'λ = c / f = 3×10⁸ / 2,4×10⁹ = 0,125 m = 12,5 cm. Gigahertz mertebesindeki frekanslarda dalga boyu santimetre ölçeğine iner; bu yüzden devre boyutları dalga boyuyla karşılaştırılabilir olur.',
    },
    {
      q: 'Bir RF devresini “dağılmış parametrelerle” modellemek neden gerekir?',
      options: [
        'Yalnızca doğru akım analizi yapmak için',
        'Devre boyutu dalga boyuyla karşılaştırılabilir olduğunda gerilim ve akım hat boyunca konuma bağlı hâle gelir',
        'Anten kazancını doğrudan iki katına çıkarmak için',
        'Frekans düşükken kabloyu daha hafif yapmak için',
      ],
      answer: 1,
      explain: 'Hat uzunluğu dalga boyunun yaklaşık onda birini aştığında toplu devre modeli geçersizleşir. Her noktanın kendi gerilimi, akımı ve fazı olur; bu yüzden R, L, G, C metre başına dağılmış parametreler olarak tanımlanır.',
    },
  ],
};
