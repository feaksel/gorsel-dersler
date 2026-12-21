export default {
  id: 12,
  number: '12',
  label: 'VAKA',
  title: 'Vaka: Bir Kartın Doğuşu',
  subtitle: 'Şemadan üretime uçtan uca bir örnek: USB-C bağlantılı, dört katmanlı bir sensör kartının doğuşunu adım adım izlemek.',
  accent: '#a3e635',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Gereksinim: Ne Yapmalı?',
      narration: `Şimdiye kadar öğrendiklerimizi tek bir kartta birleştirelim. Örnek tasarımımız, USB-C üzerinden beslenen ve bilgisayarla yüksek hızlı veri alışverişi yapan dört katmanlı bir sensör kartı olsun. Gereksinim listesi şöyle: beş volt girişten üç virgül üç volt ve bir virgül iki volt rayları üretmek, bir mikrodenetleyiciyi çalıştırmak, USB 2.0 yüksek hızlı veri hattını doksan ohm diferansiyel empedansla taşımak, bir I2C sensörünü okumak ve programlama için SWD konnektörü sunmak. Kart boyutu kırk çarpı otuz milimetre, kalınlığı bir virgül altı milimetre olacak. Maliyet hedefi düşük, üretim adedi ise ilk parti için yüz. Bu net gereksinimler, stackup ve yerleşim kararlarının çerçevesini çizer.`,
    },
    {
      id: 'ch12-s2',
      title: 'Şemadan Stackup’a ve Yerleşime',
      narration: `Şemada beş blok görürüz: USB-C giriş ve ESD koruması, güç regülatörleri, mikrodenetleyici, sensör ve programlama konnektörü. USB veri hattı doğrudan mikrodenetleyiciye gider; güç ise regülatörlere ve oradan tüm yüklere dağılır. Doksan ohm diferansiyel ve düşük maliyet dengesi bize dört katmanlı bir yığın seçtirir: üst sinyal, iç toprak, iç güç ve alt sinyal. Sıfır virgül iki milimetre prepreg, üst izler ile toprak düzlemi arasında öngörülebilir bir dielektrik kalınlığı verir. Yerleşimde USB-C konnektörü kenara, ESD diyotları hemen arkasına, mikrodenetleyici merkeze, decoupling kondansatörleri güç pinlerinin yanına, kristal ise saat pinlerine en yakın noktaya yerleşir. Bu kararların hepsi daha önce öğrendiğimiz stackup ve yerleşim ilkelerine dayanır.`,
    },
    {
      id: 'ch12-s3',
      title: 'Yönlendirme: 90 Ω USB, Dönüş ve PDN',
      narration: `Yönlendirmeye güç hatlarıyla başlanır: beş volt giriş ve regülatör çıkışları geniş bakırla taşınır, her rayın kondansatörleri kendi via'larıyla düzlemlere bağlanır. Ardından USB-C veri çifti, hesaplanan genişlik ve boşlukla, iki iz yan yana ve simetrik olarak yongaya yürütülür. Çift katman değiştirdiğinde her sinyal viasının hemen yanına bir toprak viası konur; böylece dönüş akımı kesintisiz kalır. Kristal izleri kısa ve korumalı tutulur, altlarında toprak düzlemi bulunur. Kartın kalan alanları toprak düzlemiyle doldurulur ve dikiş via'larıyla birleştirilir. Son adımda DRC ve DFM denetimi çalıştırılır: tüm boşluklar, halka genişlikleri ve silkscreen kuralları temiz geçer. Tasarım kuralı denetimi, yönlendirmenin son ve tarafsız hakemidir.`,
    },
    {
      id: 'ch12-s4',
      title: 'Üretim, Bring-up ve Dersler',
      narration: `Tasarım tamamlanınca Gerber, matkap, BOM ve dizgi dosyaları üretim paketine dönüştürülür. Panelde yer alan empedans kuplonuyla birlikte kartlar üretilir, dizgi ve reflow sonrası ilk parti elimize ulaşır. Bring-up akım sınırlı güç kaynağıyla başlar: üç virgül üç volt rayı beklenen akımı çeker, bir virgül iki volt çekirdek rayı temiz yükselir. Osiloskopta saat sinyali ve ray dalgalanması ölçülür; USB-C takıldığında bilgisayar cihazı tanır ve sensör verisi akmaya başlar. İlk kartta öğrenilen küçük bir ders kayda geçer: ESD diyotlarını biraz daha konnektöre yaklaştırmak ikinci revizyonda kıstırma gerilimini düşürecektir. Kart doğrulanmış ve üretime hazırdır. İşte bir kartın doğuşu, fikirden doğrulanmış ürüne giden bu disiplinli zincirdir.`,
    },
  ],
  quiz: [
    {
      q: 'USB 2.0 yüksek hızlı veri hattı için tipik diferansiyel empedans hedefi ve dört katmanlı kartta tercih edilen yığın hangisidir?',
      options: [
        '100 Ω diferansiyel; Sinyal–Sinyal–Sinyal–Sinyal',
        '90 Ω diferansiyel; Sinyal–Toprak–Güç–Sinyal',
        '50 Ω diferansiyel; Güç–Sinyal–Sinyal–Güç',
        '120 Ω diferansiyel; Toprak–Toprak–Sinyal–Sinyal',
      ],
      answer: 1,
      explain: 'USB 2.0 yüksek hızlı (480 Mbit/s) diferansiyel hat hedefi 90 Ω’dur. Dört katmanlı Sinyal–Toprak–Güç–Sinyal yığını, üst izler için kesintisiz referans ve öngörülebilir empedans sağlar.',
    },
    {
      q: 'Bring-up sırasında USB-C veri hattının bilgisayar tarafından tanınmaması durumunda ilk bakılacak yerlerden biri hangisidir?',
      options: [
        'Kartın silkscreen yazı tipi',
        'Diferansiyel çiftin sürekliliği, ESD/koruma bileşenlerinin montajı ve D+/D− hatlarının yonga pinlerine doğru bağlantısı',
        'Yalnızca yazılım sürümü',
        'Kartın paneldeki fiducial konumu',
      ],
      answer: 1,
      explain: 'Tanınmama sorununda önce fiziksel katman gelir: D+/D− sürekliliği, ters/kayık ESD diyotu, eksik montaj ve konnektör lehimleri kontrol edilir; ardından sinyal bütünlüğü ve yazılıma bakılır.',
    },
  ],
};
