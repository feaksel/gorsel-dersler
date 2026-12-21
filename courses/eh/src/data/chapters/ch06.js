export default {
  id: 6,
  number: '06',
  label: 'ECCM · FREKANS & ZAMAN',
  title: 'ECCM: Frekans ve Zaman',
  subtitle: 'Frekans atlama, darbe çeşitleme, PRF ajilitesi, düşük yakalanma olasılıklı radar ve koruma cephaneliği.',
  accent: '#ff5d73',
  accent2: '#ffb347',
  lab: 'freqhop',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Frekans Ajilitesi ve Atlama',
      narration: `Elektronik koruma, karıştırıcının işini zorlaştırmak için ona bilinmeyen ve hızlı değişen bir hedef sunar. Frekans ajilitesi, radarın darbeden darbeye çalışma frekansını değiştirmesidir. Frekans atlama ise daha geniş bir bant içinde önceden belirlenmiş bir desenle kanal değiştirmektir. Karıştırıcı geniş bantlı baraj yaparsa gücü binlerce kanala dağılmak zorunda kalır; dar bantlı takip edici yaparsa darbeyi algılayıp yeni frekansa yerleşmesi için zamana ihtiyaç duyar. Radar çok hızlı atlıyorsa karıştırıcı yetişemez. Bu yarışta atlama hızı, karıştırıcının yakalama süresi ve kullanılan bant genişliği birbirini dengeler; ayrıca atlama deseninin öngörülebilir olması karıştırıcıya ipucu verir. Şimdi bu yarışı laboratuvarda canlı olarak koşacağız. Atlamalı spektrum, dost sistemlerle de koordinasyon gerektirir. Aksi halde girişim kendi tarafını da vurur.`,
    },
    {
      id: 'ch06-s2',
      title: 'Darbe Çeşitleme ve Kodlama',
      narration: `Radar yalnızca frekansı değil, darbenin biçimini de değiştirebilir. Darbe genişliği ve tekrarlama aralığı çeşitlendirildiğinde karıştırıcının radar modunu takip etmesi zorlaşır. Daha önemlisi, uzun bir darbenin içine doğrusal frekans kiplemesi veya Barker gibi faz kodları bindirilirse radar aynı enerjiyi çok uzun bir darbede toplayıp sonra sıkıştırabilir. Buna darbe sıkıştırma denir. Sıkıştırma oranı, bant genişliği ile darbe süresinin çarpımına eşittir; kırk mikrosaniyelik bir darbe beş megahertz bantla iki yüz kat sıkıştırılabilir. Bu işlem hem menzil çözünürlüğünü artırır hem de işleme kazancı sağlar. Karıştırıcı bu kazancı yenmek için çok daha yüksek güç harcamak zorunda kalır; ayrıca doğru sıkıştırma için kodun kendisini de bilmesi gerekir.`,
    },
    {
      id: 'ch06-s3',
      title: 'PRF Ajilitesi ve Kilitlenme Önleme',
      narration: `Darbe tekrarlama sıklığı ya da aralığı, radarın hem menzil belirsizliğini hem de ortalama gücünü belirler. Sabit bir tekrarlama aralığı kullanan radar, aldatıcı bir tekrarlayıcının gelecek darbeyi tahmin etmesini kolaylaştırır. PRF kademeleme ve jitter, yani aralıkları düzensizleştirme, bu tahmini zorlaştırır. Radar ayrıca darbeleri farklı yönlere ve farklı frekanslara dağıtarak aldatıcı kopyanın doğru yere düşmesini engeller; kopya yanlış yöne veya yanlış frekansa düşerse radar onu ayıklar. Menzil kapısı çekmeye karşı öncü kenar takibi ve darbe tekrarlama oranı sınırlaması gibi yöntemler kullanılır. Buradaki temel fikir, aldatmanın ancak radarın düzenli ritmini öğrenebilirse çalışacağıdır; ritmi bozmak korumanın yarısıdır. Radar bu yöntemleri genellikle birlikte ve uyarlanabilir biçimde kullanır. Sabit bir reçete yoktur.`,
    },
    {
      id: 'ch06-s4',
      title: 'LPI: Düşük Yakalanma Olasılıklı Radar',
      narration: `Pasif alıcılar radarları çok uzaktan dinleyebildiği için modern radarlar daha sessiz olmayı öğrendi. Düşük yakalanma olasılıklı, yani LPI, radar yüksek tepe gücü yerine düşük güçlü ve çok geniş bantlı sürekli dalgalar kullanır. Enerji geniş bir spektruma yayıldığı için pasif alıcının gürültü tabanının altında kalabilir. Frekans modülasyonlu sürekli dalga ve kodlu dalga biçimleri, radarın kendi kendine işleme kazancı sağlamasına izin verirken yayını düşük olasılıklı hale getirir. Ancak LPI her derde deva değildir: uzun dinleme süresi, uyumlu alıcılar ve geniş bantlı sıkıştırma teknikleri bu avantajı azaltabilir. Yine de spektrumun dinleyicilerle dolu olduğu bir ortamda LPI, hayatta kalmanın önemli bir aracıdır.`,
    },
    {
      id: 'ch06-s5',
      title: 'ECCM Cephaneliği: Taktik Düzeyde Karşılık',
      narration: `ECCM yöntemleri tek tek değil, birlikte çalıştığında güçlüdür. Frekans atlama, PRF çeşitleme, darbe sıkıştırma, yan hüzme bastırma ve uyarlanabilir hüzmeleme bir radarın bağışıklığını artırır. Ayrıca home-on-jam, yani karıştırıcının yayınına doğru pasif olarak yönelmek, karıştırmayı riskli hale getirir; ancak bu yöntem de açık literatürde kavramsal düzeyde tartışılır. Taktik düzeyde ise yayın disiplini, yani gereksiz yere yayın yapmamak, savaş ihtiyat modları ve görev planlaması belirleyicidir. Bir radar ne kadar güçlü işleme yaparsa yapsın, yanlış zamanda ve yerde yayın yaparsa kendini ele verir. Elektronik koruma, mühendislikle taktik disiplinin birleşimidir; ikisi birbirinin yerini tutmaz. Eğitim ve tatbikatlar bu disiplinin sahada yerleşmesini sağlar. Ölçmeden yönetmek mümkün değildir.`,
    },
  ],
  quiz: [
    {
      q: 'Frekans atlamalı bir radarı karıştırmaya çalışan takip edici (follower) dar bantlı karıştırıcının başarısı en çok neye bağlıdır?',
      options: [
        'Karıştırıcının algılama ve yeni frekansa yerleşme süresinin, radarın kanalda kaldığı süreden (dwell) kısa olmasına',
        'Karıştırıcının toplam gücünün radarınkinden düşük olmasına',
        'Radarın hiç frekans değiştirmemesine',
        'Karıştırıcının tüm spektrumu sürekli süpürmesine',
      ],
      answer: 0,
      explain: 'Takip edici karıştırıcı önce sinyali algılayıp yeni frekansa kilitlenmelidir. Bu süre radarın hop süresinden (dwell time) kısaysa karıştırıcı kalan sürede etkili olabilir; hop hızı arttıkça kalan süre azalır ve karıştırma etkisi düşer.',
    },
    {
      q: 'Darbe sıkıştırmalı bir radarda sıkıştırma oranı (time-bandwidth product) nasıl tanımlanır?',
      options: [
        'Bant genişliği × darbe süresi (B·τ)',
        'Darbe süresi / PRI',
        'Tepe gücü × ortalama güç',
        'Anten kazancı / dalga boyu',
      ],
      answer: 0,
      explain: 'Sıkıştırma oranı B·τ çarpımıdır. Örneğin τ = 40 µs ve B = 5 MHz için B·τ = 200 (≈ 23 dB işleme kazancı) elde edilir; darbe hem enerjiyi uzun sürede toplar hem de sıkıştırma sonrası ince menzil çözünürlüğü sağlar.',
    },
  ],
};
