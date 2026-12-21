export default {
  id: 11,
  number: '11',
  label: 'ARAÇLAR VE GELECEK',
  title: 'Araçlar, Otomasyon ve Gelecek',
  subtitle: 'CI/CD, model tabanlı geliştirme, yapay zekâ ve açık kaynak: sertifikasyonun yarını.',
  accent: '#b8a5ff',
  accent2: '#f6b64e',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Otomasyon ve CI/CD',
      narration: `Modern ekipler derleme, statik analiz, test ve kapsama raporlarını sürekli entegrasyon hatlarında otomatik çalıştırır. Bu otomasyon hız kazandırır ama sorumluluğu ortadan kaldırmaz. DO-178C açısından kritik soru şudur: Bu araç süreçlerden birini ortadan kaldırıyor veya azaltıyor mu ve çıktısı başka bir yolla doğrulanıyor mu? Eğer bir betik izlenebilirlik matrisini üretiyor ve sonuçlar kimse tarafından kontrol edilmeden kanıt olarak kabul ediliyorsa, o betik de bir doğrulama aracıdır ve nitelendirme kapsamına girebilir. CI hattı ayrıca tekrarlanabilir olmalıdır: aynı commit, aynı araç sürümleri ve aynı ayarlarla aynı çıktıyı üretmelidir. Otomasyon, disiplinli bir sürecin hızlandırıcısıdır; disiplinsizliğin kılıfı değildir.`,
    },
    {
      id: 'ch11-s2',
      title: 'Model Tabanlı Geliştirme',
      narration: `Model tabanlı geliştirme, gereksinimleri ve tasarımı çalıştırılabilir modellerle ifade eder. Bir uçuş kontrol yasası modeli, simülasyon ortamında test edilebilir; otomatik kod üretimiyle yazılıma dönüşebilir. DO-331 eki bu yaklaşımın hangi koşullarda DO-178C hedeflerini karşılayabileceğini ve modellerin nasıl doğrulanacağını açıklar. Model ile kod arasındaki izlenebilirlik, model kapsama analizi ve simülasyon sonuçlarının kanıt değeri kritik konulardır. Kod üretici aracın çıktısı incelenip test edilmiyorsa araç nitelendirmesi gündeme gelir; genellikle bu, TQL bir gibi yüksek bir seviye demektir. Model tabanlı geliştirme güçlüdür, ancak modelin kendisi de konfigürasyon yönetimine tabi bir yaşam döngüsü verisidir. Görselde modelden koda ve testlere uzanan canlı izlenebilirlik zincirini izleyeceksiniz.`,
    },
    {
      id: 'ch11-s3',
      title: 'Yapay Zekâ ve Otonomi',
      narration: `Yapay zekâ ve makine öğrenmesi, havacılık sertifikasyonunun en zorlu tartışma alanıdır. DO-178C ve DO-254, davranışı önceden tanımlanmış ve belirlenimci sistemler varsayar. Oysa öğrenilmiş bir modelin davranışı eğitim verisine bağlıdır; her girdi için gerekçesini satır satır göstermek kolay değildir. Bu yüzden otoriteler ve standart kuruluşları, yapay zekâ için yeni güvence çerçeveleri üzerinde çalışır: veri kalitesi, öğrenme sürecinin doğrulanması, belirsizlik yönetimi, dağılım dışı girdiler ve çalışma zamanı izleme gibi konular öne çıkar. Bugün kritik seviyeli bir uçuş fonksiyonu için “yapay zekâ sertifikalıdır” demek yerine, sınırlı kullanım alanları ve ek koruma katmanları konuşulur. Bu alan hızla gelişiyor; eğitim içeriğimiz güncel resmî rehberlik yerine geçmez. Görselde bir sinir ağı modelinin güvence katmanlarıyla çevrelenmesini inceliyoruz.`,
    },
    {
      id: 'ch11-s4',
      title: 'Açık Kaynak ve Güvenilir Yazılım',
      narration: `Açık kaynak yazılımlar artık havacılık projelerinde de yaygınlaşıyor; işletim sistemleri, protokol yığınları ve test araçları bunlara örnek. Açık kaynak kullanmak güvenlik gerekçesiyle otomatik olarak yasak değildir, ancak kanıt yükümlülüğünü ortadan kaldırmaz. Kullanılan bileşenin sürümü, kaynağı, lisansı ve değişiklikleri kayıt altına alınmalı; yazılım güvencesi açısından diğer tüm kod gibi ele alınmalıdır. Önceden geliştirilmiş yazılım ve açık kaynak bileşenler için saha deneyimi ve doğrulama kanıtları değerlendirilir. Ayrıca siber güvenlik, uçuşa elverişlilikten ayrı bir eksen olarak DO-326A ve DO-356A gibi belgelerle yönetilir. Gelecekte DO-254A ve DO-160H gibi güncellemeler ve otonom sistemler için yeni rehberler gündeme gelecek. Değişmeyen şey şudur: her yeni teknoloji, izlenebilir kanıt üretmek zorundadır.`,
    },
  ],
  quiz: [
    {
      q: 'Bir ekip, izlenenebilirlik matrisini üreten kendi betiğinin çıktısını hiç kimse kontrol etmeden doğrulama kanıtı olarak kabul ediyor. Bu durumda betik için hangisi söylenebilir?',
      options: [
        'Hiçbir değerlendirme gerekmez, çünkü betik şirket içinde yazılmıştır.',
        'Betik bir doğrulama sürecini otomatikleştirmektedir ve çıktısı başka yolla doğrulanmadığından araç nitelendirmesi kapsamına girebilir (tipik olarak 3. kriter).',
        'Betik mutlaka TQL-1 seviyesinde nitelendirilmelidir.',
        'Betik yalnızca bir yardımcı programdır, DO-178C kapsamında hiçbir zaman araç sayılmaz.',
      ],
      answer: 1,
      explain: 'Kendi yazdığınız betikler de dâhil olmak üzere, bir doğrulama faaliyetini otomatikleştiren ve çıktısı başka yolla doğrulanmayan araçlar nitelendirme gerektirebilir. Matris üreten betik tipik olarak hatayı yalnızca kaçırabileceği için 3. kriter ve TQL-5 kapsamındadır; ancak kullanımına göre değerlendirilmelidir.',
    },
    {
      q: 'DO-331 model tabanlı geliştirme ekiyle ilgili hangisi doğrudur?',
      options: [
        'Modeller yalnızca dokümantasyon amaçlıdır; doğrulama kapsamına girmez.',
        'Modeller gereksinim veya tasarım ifadesi olabilir; model-kod izlenebilirliği, modelin doğrulanması ve simülasyon kanıtları yaşam döngüsü boyunca yönetilmelidir.',
        'Model tabanlı geliştirme kullanıldığında DO-178C’nin tüm hedefleri geçersiz olur.',
        'DO-331 yalnızca donanım tasarımı için geçerlidir.',
      ],
      answer: 1,
      explain: 'DO-331, modelleri DO-178C’nin gereksinim ve tasarım verileri olarak ele alır; model doğrulaması, model-kod izlenebilirliği, kapsama ve araç nitelendirmesi gibi ek hususları düzenler. DO-254 donanım içindir; DO-331 yazılım ekidir.',
    },
  ],
};
