export default {
  id: 11,
  number: '11',
  label: 'UÇTAN UCA',
  title: 'Uçtan Uca',
  subtitle: 'Link bütçesinden telemetriye, TLS’ten kuantum sonrası kriptografiye, standartlardan EMC ve bit başına enerjiye: teoriyi sahaya indirmek.',
  accent: '#4ade80',
  accent2: '#fb7185',
  lab: 'linkbudget',
  labLabel: 'Kablosuz Link Bütçesi',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Link Bütçesi: Bir Hattın Anatomisi',
      narration: `Bir kablosuz bağlantının çalışıp çalışmayacağını ve ne kadar hızlı olacağını anlamanın yolu, gücü vericiden alıcıya bir muhasebe defteri gibi izlemektir. Vericinin otuz dBm çıkışına sekiz dBi anten kazancı ekleyin: EIRP otuz sekiz dBm. Sinyal üç buçuk gigahertzte beş yüz metre ilerlerken serbest uzay yol kaybı yaklaşık doksan yedi desibel olur; alınan güç eksi elli dokuz dBm'e düşer. Alıcıda yüz megahertzlik bant ve yedi desibel gürültü sayısıyla termal gürültü tabanı eksi seksen yedi dBm'dir. Aradaki fark, yani SNR, yirmi sekiz desibeldir. Shannon formülüne koyduğumuzda yaklaşık saniyede sıfır virgül dokuz gigabitlik bir kapasite sınırı görürüz. Gerçek sistemde bunun altında kalırız; çünkü kodlama, kontrol yükü, yağmur, bina ve gölgelenme payları vardır.`,
    },
    {
      id: 'ch11-s2',
      title: 'Telemetri: Ağın Sinir Sistemi',
      narration: `Büyük bir ağı ayakta tutan şey yalnızca iyi tasarım değil, sürekli ölçümdür. Telemetri, ağdaki cihazların durumunu, sayaçlarını, gecikmelerini ve hatalarını merkeze akıtan sinir sistemidir. Eski yöntem SNMP, cihazları dakikalarda bir yoklar; modern akış telemetrisi ise model tabanlı gNMI aboneliğiyle saniyenin altında, hatta yüz milisaniye aralıklarla veri akıtır. Akış kayıtları IPFIX veya NetFlow ile hangi trafiğin nereye gittiğini özetler; loglar olayları, dağıtık izler ise bir isteğin mikroservisler arasındaki yolculuğunu gösterir. Bu veriler zaman serisi veritabanlarına akar, panolar ve alarmlar besler. Yapay zekâ destekli otomasyon, anomaliyi fark edip trafiği yedek yola yönlendirebilir. Ölçemediğiniz şeyi yönetemezsiniz; ama telemetrinin kendisi de bant ve işlemci maliyeti demektir.`,
    },
    {
      id: 'ch11-s3',
      title: 'Güven: TLS, PKI ve Kuantum Tehdidi',
      narration: `İnternet'te veri göndermek, açık bir meydanda kartpostal okumak gibidir; her yönlendirici paketi görebilir. TLS 1.3, bu yolculuğu güvenli hale getirmek için istemci ve sunucunun bir el sıkışmayla geçici bir anahtar üretmesini sağlar. Sunucu, sertifika yetkililerinin imzaladığı bir sertifika zinciriyle kimliğini kanıtlar; el sıkışmadan sonra veri şifrelenir ve bütünlüğü kriptografik etiketle korunur. Bugünün güvenliği büyük ölçüde çarpanlara ayırma ve eliptik eğri ayrık logaritması gibi matematik problemlerinin zorluğuna dayanır. Ne var ki yeterince büyük bir kuantum bilgisayar, Shor algoritmasıyla bu problemleri çözebilir. "Şimdi kaydet, sonra çöz" saldırılarına karşı NIST, 2024'te kafes tabanlı ML-KEM ve ML-DSA ile özet tabanlı SLH-DSA standartlarını yayımladı. Geçiş, hibrit anahtar değişimiyle başladı bile.`,
    },
    {
      id: 'ch11-s4',
      title: 'Standartlar, EMC ve Enerji',
      narration: `Bütün bu parçaların birlikte çalışması tesadüf değil. IEEE 802.3 Ethernet'ten 802.11'e, 3GPP hücresel sistemlere, IETF internet protokollerine, ITU-T ve ITU-R ise telekom ve spektruma yön verir. Standartlar ortak dili kurar; sertifikasyon ve test kuruluşları uyumu denetler. Elektromanyetik uyumluluk ise cihazların hem başkalarını bozmamasını hem de bozulmaya dayanmasını sağlar: ekranlama, filtreleme, doğru topraklama ve spektrum maskeleri. Son muhasebe ise enerjidir. Bir biti taşımanın termodinamik bir bedeli vardır; optik bağlantılarda bit başına onlarca pikojoule, makro hücrelerde ise yüz binlerce kat fazlası harcanır. Veri merkezlerinde güç kullanım etkinliği, baz istasyonlarında uyku modları ve yenilenebilir enerji, mühendisliğin yeni performans ölçütleridir.`,
    },
  ],
  quiz: [
    {
      q: '3,5 GHz’de 500 m için FSPL ≈ 97,3 dB, EIRP = 38 dBm, alıcı anten kazancı 0 dBi ise alınan güç ve 100 MHz / NF 7 dB için termal gürültü tabanı nedir?',
      options: [
        '−59,3 dBm ve −87 dBm',
        '−69,3 dBm ve −77 dBm',
        '−49,3 dBm ve −97 dBm',
        '−59,3 dBm ve −97 dBm',
      ],
      answer: 0,
      explain: 'P_rx = EIRP − FSPL + G_r = 38 − 97,3 + 0 = −59,3 dBm. N = −174 + 10log₁₀(100×10⁶) + 7 = −174 + 80 + 7 = −87 dBm. SNR = 27,7 dB.',
    },
    {
      q: 'NIST’in Ağustos 2024’te yayımladığı FIPS 203 (ML-KEM) ve FIPS 204 (ML-DSA) standartları neyi çözer?',
      options: [
        'Kuantum bilgisayarların Shor algoritmasıyla RSA/ECC’yi kırmasına karşı, klasik bilgisayarlarda çalışan kuantum sonrası kriptografiyi (PQC)',
        'Yalnızca kuantum donanımı gerektiren QKD anahtar dağıtımını',
        'Fiberdeki kromatik dispersiyonu',
        '5G’de mmWave yol kaybını',
      ],
      answer: 0,
      explain: 'ML-KEM (CRYSTALS-Kyber kökenli), ML-DSA (Dilithium) ve SLH-DSA (SPHINCS+) kuantum sonrası kriptografi standartlarıdır; kafes/özet tabanlı matematikle klasik cihazlarda yazılım güncellemesiyle çalışır. QKD ayrı bir fiziksel teknolojidir.',
    },
  ],
};
