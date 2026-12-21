export default {
  id: 11,
  number: '11',
  label: 'OTOMASYON',
  title: "Otomasyon: SCPI, PyVISA ve Test Dizileri",
  subtitle: 'Enstrümanın dilini öğrenmek: SCPI komutları, VISA bağlantıları ve otomatik test dizileri.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: 'scpi',
  labLabel: 'SCPI Komut Konsolu',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'SCPI: Enstrümanın Dili',
      narration: `Bir enstrümanı bilgisayardan sürmek için ortak bir dile ihtiyaç vardır. SCPI, yani Programlanabilir Enstrümanlar için Standart Komutlar, bu dili tanımlar. Komutlar bir ağaç yapısı izler: örneğin ölçüm düğümünün altında gerilim ve doğru akım düğümleri bulunur. Yıldızla başlayan ortak komutlar cihaz kimliğini sorar, cihazı sıfırlar ya da işlem bitimini bildirir. Soru işaretiyle biten bir komut yanıt bekler; örneğin kimlik sorusuna üretici, model, seri numarası ve yazılım sürümü döner. SCPI komutları büyük ölçüde büyük küçük harfe duyarsızdır; köşeli parantezler isteğe bağlı düğümleri gösterir. Kuyruk okunduğunda hata olup olmadığı da görülür. İyi bir test yazılımı önce kimliği sorar, sonra cihazı bilinen bir duruma getirir. Yıldızla başlayan komutlar cihazdan bağımsızdır ve her enstrümanda bulunur.`,
    },
    {
      id: 'ch11-s2',
      title: 'VISA, PyVISA ve Bağlantılar',
      narration: `SCPI komutları enstrümanın dilini tanımlar; ama bu komutların bilgisayardan cihaza nasıl ulaşacağı da ayrı bir katmandır. VISA, GPIB, USB test ve ölçüm sınıfı, Ethernet ve seri gibi farklı fiziksel bağlantıları tek bir programlama arayüzünde birleştirir. Her cihaza bir kaynak adıyla ulaşılır: GPIB kartı ve cihaz adresi, USB üretici ve seri numarası ya da ağ üzerinde IP adresi ve soket portu. Python dünyasında PyVISA bu kaynakları açar, zaman aşımı koyar ve komut gönderip yanıt okumayı kolaylaştırır. Ağ üzerinden standart bir soket bağlantısı 5025 portunu kullanır. Bağlantı kurulurken zaman aşımı, okuma sonlandırma karakteri ve hata denetimi baştan ayarlanmalıdır; aksi hâlde bir test gece yarısı sessizce takılabilir. Kaynak adı yanlışsa ya da cihaz kapalıysa zaman aşımı hatası alınır.`,
    },
    {
      id: 'ch11-s3',
      title: 'Test Dizisi ve Akış Kontrolü',
      narration: `Otomatik bir test, tek bir komut değil, sıralı bir durum makinesidir. Önce cihaz sıfırlanır ve gerekli ölçüm fonksiyonları yapılandırılır; ardından tetikleme kaynağı veri yolu olarak seçilir, cihaz tetiklemeye hazırlanır ve yazılımdan gelen tetik komutuyla ölçüm başlatılır. İşlem bitimini beklemek için işlem tamamlandı sorgusu kullanılır; yanıt bir geldiğinde sonuç okunur. Okunan değer tolerans sınırlarıyla karşılaştırılır, geçti ya da kaldı olarak kaydedilir ve sıradaki noktaya geçilir. Her adımda hata kuyruğu denetlenir; beklenmeyen bir yanıt akışı durdurur. Bin cihazlık bir parti, cihaz başına 350 milisaniye çevrim süresiyle yaklaşık altı dakikada tamamlanır. İyi kurgulanmış bir test dizisi, tekrarlanabilir ve kendini belgeleyen bir süreçtir. Test dizisi, her adımın sonucunu ve süresini kayıt altına almalıdır.`,
    },
    {
      id: 'ch11-s4',
      title: 'Kayıt, Rapor ve Tekrarlanabilirlik',
      narration: `Ölçülen her değer, zaman damgası ve cihaz kimliğiyle birlikte kaydedilmelidir; kayıt tutulmayan ölçüm tekrarlanamaz. Otomatik test dizileri sonuçları genellikle virgülle ayrılmış metin dosyalarına ya da bir veri tabanına yazar ve parti sonunda özet bir rapor üretir. Süreç yeterliliğini anlamak için ölçüm dağılımına bakılır: alt ve üst tolerans sınırları ile ortalama ve standart sapma karşılaştırılır. Örneğin beş voltluk bir çıkışın toleransı artı eksi 50 milivolt, standart sapması 10 milivolt ise süreç yeterlilik indeksi yaklaşık 1,67 çıkar. Bu değer sürecin sınırlara göre dengeli ve güvenli olduğunu gösterir. Altın cihazla periyodik doğrulama, sistemin kendisinin de kalibre kaldığını kanıtlar. Veri dosyası, cihaz ayarlarını ve test yazılımı sürümünü de içermelidir.`,
    },
  ],
  quiz: [
    {
      q: 'SCPI komutlarında “*IDN?” sorgusunun amacı nedir?',
      options: [
        'Cihazın ekran parlaklığını ayarlamak.',
        'Cihazın üretici, model, seri numarası ve yazılım sürümü bilgisini okumak.',
        'Cihazı fabrika ayarlarına sıfırlamak.',
        'Ölçülen gerilimin ortalamasını almak.',
      ],
      answer: 1,
      explain: '“*IDN?” IEEE 488.2 zorunlu ortak komutudur ve bağlanan enstrümanın kimliğini (üretici, model, seri numara, sürüm) döndürür. Test yazılımı genellikle ilk adımda bunu çağırarak doğru cihaza bağlandığını doğrular.',
    },
    {
      q: 'Üst tolerans 5,05 V, alt tolerans 4,95 V, ortalama 5,00 V ve standart sapma 0,01 V ise süreç yeterlilik indeksi Cpk = min(USL−μ, μ−LSL)/(3σ) kaçtır?',
      options: ['1,00', '1,33', '1,67', '2,00'],
      answer: 2,
      explain: 'USL − μ = 0,05 V ve μ − LSL = 0,05 V; en küçüğü 0,05 V’tur. 3σ = 3 × 0,01 = 0,03 V. Cpk = 0,05 / 0,03 ≈ 1,67. Genellikle Cpk ≥ 1,33 yeterli, ≥ 1,67 mükemmel kabul edilir.',
    },
  ],
};
