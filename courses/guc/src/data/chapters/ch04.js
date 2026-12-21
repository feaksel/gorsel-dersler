export default {
  id: 4,
  number: '04',
  label: 'İZOLE',
  title: 'İzoleli Topolojiler',
  subtitle: 'Galvanik ayrım ve güvenlik: flyback’tan LLC rezonansa, transformatörün gücü.',
  accent: '#f59e0b',
  accent2: '#a78bfa',
  lab: null,
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Neden İzolasyon? Flyback Dönüştürücü',
      narration: 'Güç kaynaklarının çoğunda çıkışın şebekeden galvanik olarak yalıtılması gerekir: hem kullanıcı güvenliği hem de toprak döngülerini kırmak için. Flyback dönüştürücü bunu tek bir transformatörle başarır. Transformatör burada aslında bir kuplaj endüktörü gibi çalışır: anahtar iletimdeyken enerji manyetik çekirdekte birikir, ikincil diyot kapalıdır. Anahtar kesildiğinde gerilim ters döner, diyot iletime girer ve enerji yüke ve çıkış kondansatörüne boşalır. Çıkış gerilimi, giriş çarpı sarım oranı çarpı görev oranı bölü bir eksi görev oranıdır. Kaçak endüktansın doğurduğu sıçramayı RCD kenetleme veya aktif kenetleme söndürür. Flyback, yüz elli watın altındaki adaptörlerin ve yardımcı güç kaynaklarının favorisidir. Flyback’in sadeliği, düşük maliyetli izole güç kaynaklarında onu hâlâ vazgeçilmez kılar.',
    },
    {
      id: 'ch04-s2',
      title: 'Forward, Push-Pull ve Köprü Topolojileri',
      narration: 'Flyback enerjiyi çekirdekte depolarken, forward dönüştürücü gücü doğrudan iletim süresince ikincile aktarır. Transformatörün birincil sargısını her periyotta sıfırlamak gerekir; yoksa çekirdek doygunluğa sürüklenir. Sıfırlama sargısı, aktif kenetleme veya rezonans sıfırlama bunun için kullanılır; çıkışta ise LC filtre bulunur. Push-pull topolojide ortası uçlu birincil sargıyı iki anahtar sırayla sürer; iki koldaki volt-saniyelerin dengeli olması şarttır, aksi halde akı kayması olur. Yarım köprüde iki anahtar ve iki bölücü kondansatör vardır; birincil yalnızca yarım giriş gerilimini görür. Tam köprü dört anahtarla birincile artı eksi giriş gerilimini uygular; yüksek güçlü uygulamalarda en verimli seçenektir. Akı dengesi bozulduğunda çekirdek doyar ve anahtarlar kısa sürede arızalanır.',
    },
    {
      id: 'ch04-s3',
      title: 'LLC Rezonans Dönüştürücü',
      narration: 'LLC rezonans dönüştürücü, yarım köprü anahtarlarını bir rezonans tankına bağlar: seri rezonans endüktansı, rezonans kondansatörü ve transformatörün mıknatıslanma endüktansı. Tank, anahtarlama frekansıyla empedansını değiştirir; çıkış gerilimi frekans modülasyonuyla ayarlanır. Rezonans frekansının altında veya çevresinde çalışırken birincil anahtarlar sıfır gerilimde açılır; ikincil diyotlar ise sıfır akımda kapanır. Bu yumuşak anahtarlama, yüksek frekansta bile verimi yüzde doksan sekizlere çıkarır. Örneğin 60 mikrohenri ve 33 nanofaradlık bir tankın rezonans frekansı yaklaşık 113 kilohertzdir. LLC, sunucu güç kaynaklarında, televizyonlarda ve elektrikli araç yerleşik şarj cihazlarında yaygındır. Tank kazancı frekansla değişirken kontrolcü yumuşak başlatma ve frekans sınırlarına ihtiyaç duyar.',
    },
    {
      id: 'ch04-s4',
      title: 'Yalıtım, Güvenlik ve Yalıtımlı Sürücü',
      narration: 'Yalıtım yalnızca bir transformatör sarmak değildir; mekanik ve elektriksel bir disiplindir. Yalıtıcı bariyerin iki tarafı arasındaki mesafe, çalışma gerilimine ve kirlilik derecesine göre sızıntı yolu ve hava aralığı kurallarına uymalıdır. Temel yalıtım ve takviye yalıtım gibi sınıflar, IEC 60664 ve ürün güvenliği standardı IEC 62368-1 gibi belgelerde tanımlanır. Transformatörün birincil-ikincil arası kapasitesi ve kaçak endüktansı yüksek frekanslı akım yolları oluşturur; bunlar ortak mod gürültüsünün ve EMI’nin ana kaynağıdır. Geri besleme optokuplör veya sayısal yalıtıcıyla, kapı sürme ise yalıtımlı sürücülerle yapılır. Güvenlik marjı, verimden ve maliyetten daha önce gelir. Bu nedenle izolasyon, sürücü ve EMI tasarımı birlikte ele alınmalıdır.',
    },
  ],
  quiz: [
    {
      q: '48 V girişten beslenen, sarım oranı N_s/N_p = 0,25 ve görev oranı D = 0,5 olan ideal CCM flyback dönüştürücünün çıkış gerilimi kaç volttur?',
      options: [
        '6 V',
        '12 V',
        '24 V',
        '48 V',
      ],
      answer: 1,
      explain: 'Flyback çıkışı V_out = V_in · (N_s/N_p) · D/(1 − D) = 48 × 0,25 × (0,5/0,5) = 12 V olur. Flyback volt-saniye dengesi buck-boost’a benzer; tek fark sarım oranının çarpan olarak eklenmesidir.',
    },
    {
      q: 'LLC rezonans dönüştürücünün yüksek verimle çalışmasının temel nedeni nedir?',
      options: [
        'Anahtarların sert anahtarlama ile çok yüksek frekansta sürülmesi',
        'Rezonans tankı sayesinde birincil anahtarların sıfır gerilimde (ZVS), ikincil diyotların sıfır akımda (ZCS) geçiş yapması',
        'Transformatörün doygunlukta çalıştırılıp akının sıfırlanmaması',
        'Çıkış geriliminin yalnızca görev oranıyla ayarlanması',
      ],
      answer: 1,
      explain: 'LLC’de gerilim kazancı anahtarlama frekansıyla ayarlanır. Uygun çalışma bölgesinde anahtar kapasiteleri rezonans akımıyla boşaldığı için anahtarlar sıfır gerilimde açılır; ikincil diyotlar ise akım sıfıra indiğinde kapanır. Kuyruk ve çakışma kayıpları büyük ölçüde ortadan kalkar.',
    },
  ],
};
