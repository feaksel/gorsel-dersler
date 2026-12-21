export default {
  id: 11,
  number: '11',
  label: 'CUBESAT',
  title: 'CubeSat ve Yeni Uzay',
  subtitle: '10 santimetrelik küplerden 12U platformlara: standartlaşma uzayı üniversitelere ve girişimcilere açtı.',
  accent: '#6c8cff',
  accent2: '#5ad7e8',
  lab: 'cubesat',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'CubeSat Standardı: 1U, 3U, 6U, 12U',
      narration: `CubeSat fikri, küçük uyduları ortak bir mekanik ve elektriksel standarda oturtarak fırlatmayı ucuzlatmaktan doğdu. 1999’da Cal Poly ve Stanford’un başlattığı tanımla bir ünite, yani 1U, 10 santimetre kenar uzunluğunda bir küp ve en fazla 1,33 kilogram kütledir. Üç ünite, yani 3U, 10 çarpı 10 çarpı 34 santimetre ölçülerindedir ve kütlesi en fazla 4 kilogram olabilir. Daha büyük 6U ve 12U platformlar da aynı standart ailesinde tanımlanmıştır. Standart; rayların kesitini, kütle merkezini, çıkış anahtarını ve fırlatıcıya uyumu belirler. Böylece farklı ülkelerde yapılan uydular aynı tüpe, aynı fırlatma aracına sığabilir. Standart ayrıca metal rayların yüzey pürüzlülüğünü, elektriksel kapatma anahtarını ve antenlerin fırlatma sırasında katlı kalmasını da düzenler.`,
    },
    {
      id: 'ch11-s2',
      title: 'CubeSat’in İçi: Yığın, Kart, Anten',
      narration: `Bir CubeSat, birbirine cıvatalanmış ince baskılı devre kartları yığınıdır. En altta güç düzenleme sistemi, güneş hücrelerinden gelen gerilimi aküleri ve yükleri besleyecek raylara çevirir. Hemen üstünde uçuş bilgisayarı, sensör kartı ve haberleşme alıcı-vericisi bulunur. Tutum için küçük manyetometreler, güneş sensörleri, tepki çarkları veya manyetotorquerler kullanılır. Yük için kamera, radyo alıcısı veya bilimsel bir sensör eklenir. Dış yüzeylere yapıştırılan güneş hücreleri gövdeyi kaplar; katlanan antenler fırlatmadan sonra açılır. Tüm bu sistemler 10 santimetrelik bir kesite sığarken ısı, güç ve veri yolları dikkatle paylaşılır. Isı, küçük kutuda hızla birikir; bu yüzden güç düzenleyiciler ve radyo yükselteçleri uygun termal yollarla gövdeye bağlanır ve aşırı sıcaklığa karşı korunur.`,
    },
    {
      id: 'ch11-s3',
      title: 'Fırlatmaya Nasıl Biner? P-POD ve Ride-Share',
      narration: `CubeSat’ler genellikle tek başına fırlatılmaz; büyük bir roketin üzerinde ikincil yük olarak, yani ride-share anlaşmasıyla uzaya çıkar. Uydular, P-POD veya benzeri tüp biçimli fırlatıcıların içine yan yana dizilir. Fırlatıcı tüpün kapağı açıldığında bir yay, uyduyu raylar üzerinden saniyede birkaç metre hızla iter; uydu güvenli bir uzaklaşma hızıyla ana araçtan ayrılır. Uluslararası Uzay İstasyonu’ndan yapılan fırlatmalarda robot kol veya küçük bir hava kilidi kullanılır. Ayrıldıktan sonra uydu bir süre serbestçe takla atar; antenler açılır, güneş panelleri güneşe yönelir ve ilk telemetri gönderilir. Fırlatma şirketleri birden çok müşterinin uydusunu aynı tüpe yerleştirir ve her birini farklı zamanlarda ya da sırayla serbest bırakır; bu da yörünge yüksekliği ve eğimini ana göreve bağımlı kılar.`,
    },
    {
      id: 'ch11-s4',
      title: 'Üniversite Takımları ve Yeni Uzay Ekosistemi',
      narration: `CubeSat standardı uzayı yalnızca devletlerin ve büyük şirketlerin tekelinden çıkardı. 2003’te fırlatılan DTUsat ve Tokyo Teknoloji Enstitüsü’nün CUTE-1’i ilk öğrenci CubeSat’leri oldu; ardından Danimarka’nın AAUSAT serisi, Almanya’nın COMPASS-1’i ve Türkiye’nin ITUpSAT1’i gibi yüzlerce üniversite uydusu geldi. Öğrenciler gerçek bir uzay görevinin tüm aşamalarını yaşadı: tasarım, test, fırlatma, yer istasyonu ve veri analizi. Aynı standart, Planet Labs’ın görüntüleme takımyıldızlarından iletişim göstericilerine kadar ticari yeni uzay şirketlerinin de temelini attı. Küçük ekipler artık birkaç yılda yörüngeye ulaşabiliyor. Üstelik açık kaynaklı tasarım dosyaları, düşük maliyetli sensörler ve üniversite yer istasyonları sayesinde bilgi paylaşımı hızlanır; bir takımın öğrendiği ders yeni nesil görevlerin tasarımına doğrudan aktarılır. Bu topluluk kültürü, yeni uzay ekosisteminin en güçlü yakıtıdır.`,
    },
    {
      id: 'ch11-s5',
      title: 'Maliyet, Erişim ve Yörünge Sorumluluğu',
      narration: `Küçük uyduların maliyeti geleneksel büyük platformlara göre birkaç mertebe daha düşüktür; çünkü hazır ticari bileşenler, ortak fırlatma ve standart arayüzler kullanılır. Bir üniversite 3U uydusu birkaç yüz bin dolar mertebesinde bütçeyle geliştirilebilirken, büyük bir jeostasyoner uydu yüz milyonlarca dolara ulaşabilir. Ancak bu erişimin bir bedeli vardır: binlerce küçük uydu, alçak yörüngede çarpışma ve enkaz riskini büyütür. Uluslararası kurallar, görev ömrünün sonunda uyduların pasif olarak atmosferde yanmasını veya güvenli bir mezarlık yörüngesine taşınmasını ister. Yeni düzenlemeler alçak yörüngede beş yıl içinde yörüngeden çıkmayı zorunlu kılmaktadır. Örneğin üniversite uyduları çoğunlukla birkaç yıl içinde tasarlanıp fırlatılır; ticari takımyıldızlar ise tek seferde onlarca uyduyu aynı üretim hattından çıkarır.`,
    },
  ],
  quiz: [
    {
      q: 'CubeSat standardına göre 1U ve 3U birimlerinin yaklaşık dış ölçüleri ve azami kütleleri hangi seçenekte doğru verilmiştir?',
      options: [
        '1U: 10×10×10 cm, ≤1,33 kg · 3U: 10×10×34 cm, ≤4 kg',
        '1U: 20×20×20 cm, ≤2 kg · 3U: 20×20×60 cm, ≤8 kg',
        '1U: 10×10×10 cm, ≤0,5 kg · 3U: 10×10×30 cm, ≤1,5 kg',
        '1U: 5×5×5 cm, ≤0,25 kg · 3U: 5×5×15 cm, ≤1 kg',
      ],
      answer: 0,
      explain: 'Cal Poly / CubeSat Design Specification (CDS) standardına göre 1U 10×10×10 cm kesitinde ve en fazla 1,33 kg; 3U 10×10×34 cm (340,5 mm) uzunluğunda ve en fazla 4,00 kg’dır. 5×5×5 cm olanlar PocketQube (1P) sınıfıdır.',
    },
    {
      q: 'Bir CubeSat’in ride-share fırlatmasında P-POD/CSD benzeri fırlatıcının görevi nedir?',
      options: [
        'Uydunun güneş panellerini açmak.',
        'Birden çok CubeSat’i güvenli biçimde taşıyıp yay mekanizmasıyla ana araçtan kontrollü bir ayrılma hızıyla serbest bırakmak.',
        'Uyduyu doğrudan hedef yörüngeye iten roket motorunu sağlamak.',
        'Yer istasyonuyla iletişim kurmak.',
      ],
      answer: 1,
      explain: 'P-POD (Poly-Picosatellite Orbital Deployer) veya CSD benzeri fırlatıcılar CubeSat’leri standart raylarından kavrayarak taşır ve kapak açılınca yayla saniyede birkaç metre hızla güvenli biçimde bırakır. Fırlatma sonrası görev fırlatıcıya ait değildir.',
    },
  ],
};
