export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Neden Sertifikasyon?',
  subtitle: 'Uçuşa elverişlilik bir belgeden fazlasıdır: tasarımın, kanıtın ve sorumluluğun zinciridir.',
  accent: '#d6c7a1',
  accent2: '#f6b64e',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Uçuşa Elverişlilik Nedir?',
      narration: `Bir uçağa bindiğinizde, kapılar kapanmadan önce görünmez bir cümle doğrulanır: Bu uçak, tasarlandığı görev için güvenli ve uçuşa elverişlidir. Uçuşa elverişlilik yalnızca bir kâğıt değil; tasarım gereksinimlerinin, analizlerin, testlerin ve üretim kayıtlarının oluşturduğu bir kanıt zinciridir. Sertifikasyon ise bu zincirin yetkili otorite tarafından incelenmesi ve kabul edilmesidir. Bu derste havacılık sertifikasyonunun mühendislik dilini öğreneceğiz: sistem mühendisliğinden güvenlik değerlendirmesine, yazılım ve donanım güvencesinden çevre testlerine, kablajdan cihaz onayına kadar. Her bölümde bir kavramı görsel bir süreçle, gerçek bir standartla ve uygulamalı bir laboratuvarla ilişkilendireceğiz. İçerik eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez.`,
    },
    {
      id: 'ch00-s2',
      title: 'Neden Kanıt Zinciri?',
      narration: `Havacılık, güvenliği önce güvene değil, kanıta dayandırma kararıyla olgunlaştı. Bir sistemin iyi niyetle tasarlandığını söylemek yetmez; gereksinimlerin doğru tanımlandığını, tasarımın bu gereksinimleri karşıladığını, kodun ve silikonun doğru üretildiğini, cihazın zorlu çevre koşullarında çalıştığını ve kurulumun güvenli olduğunu göstermeniz gerekir. Bu yüzden sertifikasyon bir sınav değil, yaşam döngüsü boyunca biriken bir dosyadır. Beş sütun üzerinde yükselir: gereksinim ve güvenlik, tasarım güvencesi, çevresel kalifikasyon, kurulum ve kablaj, konfigürasyon ve veri yönetimi. Bu sütunlardan biri zayıflarsa en güzel görünen test raporu bile uçağı uçurmaya yetmez. Şimdi bu sütunların haritasını çıkaracağız; her adımda görsel kinayeleri ve canlı akışları takip edin.`,
    },
    {
      id: 'ch00-s3',
      title: 'Sertifikasyonun Haritası',
      narration: `Karşınızda bir uçağın onay yolculuğu var. Önce uçak seviyesinde gereksinimler ve güvenlik hedefleri belirlenir; ARP4754A geliştirme sürecini, ARP4761 güvenlik değerlendirmesini yönlendirir. Tehlikeli arıza etkileri seviyelere, yani DAL değerlerine dönüşür. Yazılım tarafında DO-178C, donanım tarafında DO-254 bu seviyeye uygun kanıtları ister. Cihazın uçağın neresinde çalışacağı DO-160G çevre testlerini belirler; kablaj ise EWIS kurallarına tabidir. Hazır cihazlar TSO veya ETSO ile onaylanır. Tüm bu parçalar konfigürasyon yönetimi ve izlenebilirlik matrisiyle birbirine bağlanır. Sonunda tip sertifikası, ek onay veya cihaz onayı ve nihayet uçağın uçuşa elverişlilik belgesi ortaya çıkar. Bu haritayı zihninizde tutarsanız, ilerleyen bölümlerde her belgenin hangi boşluğu doldurduğunu kolayca göreceksiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Havacılıkta “uçuşa elverişlilik” (airworthiness) kavramını en iyi açıklayan ifade hangisidir?',
      options: [
        'Uçağın yalnızca ilk uçuş gününde sorunsuz kalkmasıdır.',
        'Uçağın, tasarımına ve ilgili gereksinimlere uygun olarak güvenli biçimde uçabilecek durumda olması ve bunun süreklilik taşıyıcı belge ve denetimlerle sürdürülmesidir.',
        'Uçağın üreticisinin kendi kendine düzenlediği bir kalite sertifikasıdır.',
        'Sadece motorların test edilmesiyle kanıtlanan teknik bir ölçümdür.',
      ],
      answer: 1,
      explain: 'Uçuşa elverişlilik; tasarım uygunluğu, üretim ve bakım sürekliliğinin birlikte sağlandığı durumdur. Tip sertifikası, uçuşa elverişlilik belgesi ve sürekli uçuşa elverişlilik yönetimi bu zincirin parçalarıdır.',
    },
    {
      q: 'Bir sertifikasyon programında “kanıt zinciri” neden bu kadar önemlidir?',
      options: [
        'Otoritenin belge sayısını azaltmak istemesi nedeniyle.',
        'Gereksinimden teste kadar her iddianın izlenebilir, doğrulanabilir ve denetlenebilir olması gerektiği için.',
        'Yalnızca yazılım geliştiricilerin işini kolaylaştırmak için.',
        'Uçak üreticisinin pazarlama faaliyetlerini desteklemek için.',
      ],
      answer: 1,
      explain: 'Sertifikasyon “güven bana” demez; her güvenlik iddiasının hangi gereksinimden geldiğini, nasıl doğrulandığını ve hangi kanıtla desteklendiğini gösteren izlenebilir bir zincir ister.',
    },
  ],
};
