export default {
  id: 11,
  number: '11',
  label: 'DOĞRUSAL OLMAYAN',
  title: 'Doğrusal Olmayan Kontrol ve Pratik',
  subtitle: 'Doyma, histerezis, kayan kipli kontrol ve sahada işe yarayan pratik kurallar.',
  accent: '#f87171',
  accent2: '#fbbf24',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Doyma: Aktüatörün Sınırı',
      narration: `Doğrusal model, denetleyicinin istediği kadar büyük kontrol işareti üretebileceğini varsayar; gerçek aktüatörler ise bir yerde doyuma ulaşır. Motor en yüksek gerilimde döner, vana tam açılır, itici en fazla belli bir itki üretir. Doyma, küçük sinyallerde kazanç bir iken büyük sinyallerde kazancın azalması gibi davranır. Bu durum tanımlayıcı fonksiyonla analiz edilebilir: doyuma giren bir elemanın eşdeğer kazancı, giriş genliği büyüdükçe düşer; bu da sistemin etkin kazancını ve fazını değiştirir. En sık görülen sonuç, integralin doyum sırasında birikmeye devam etmesi ve aşmanın büyümesidir. Bu yüzden doğrusal PID tasarımı yapıldıktan sonra doyum senaryosu mutlaka simüle edilmeli, anti-windup ve hız sınırlayıcılar eklenmelidir. Aksi hâlde kâğıt üzerinde mükemmel görünen ayar, sahada salınıma girebilir.`,
    },
    {
      id: 'ch11-s2',
      title: 'Histerezis ve Limit Çevrimi',
      narration: `Aç-kapa denetleyicilerde sık görülen ikinci doğrusal olmayan öğe histerezistir. Termostat, röle ve iki konumlu vana, giriş büyürken bir eşikte, küçülürken daha farklı bir eşikte anahtarlar. Bu iki eşik arasındaki bant, gürültünün sürekli anahtarlama yapmasını engeller; ama aynı zamanda sistemi bir limit çevrimine, yani sabit genlikli kalıcı bir salınıma sürükleyebilir. Histerezisli bir rölenin tanımlayıcı fonksiyonu, eşdeğer kazancın genlikle azalmasına ve bir miktar faz gecikmesi getirmesine yol açar; bu gecikme genliği büyüten bir geri beslemeyle birleşince salınımın genliği ve periyodu belirlenir. Mühendis için soru, salınımın kabul edilebilir olup olmadığıdır: bir fırında sıcaklığın bir iki derece dalgalanması sorun değilken bir gimbalde bu kabul edilemez. Gerektiğinde histerezis daraltılır, ölü bant eklenir ya da sürekli denetim devreye alınır.`,
    },
    {
      id: 'ch11-s3',
      title: 'Kayan Kipli Kontrol',
      narration: `Doğrusal olmayan kontrolün güçlü bir aracı kayan kipli kontroldür. Önce hata ve hata türevinden oluşan bir anahtarlama yüzeyi tanımlanır; örneğin s eşittir hata türevi artı lambda çarpı hata. Sistem bu yüzeye ulaştığında yüzey üzerinde kalacak biçimde kontrol işareti, işareti hızlıca değiştirilen bir terimle üretilir. Bu sayede eşleşen belirsizliklere ve bozuculara karşı sağlamlık elde edilir; sistem yüzeyde adeta kayar. Ancak uygulamada kontrol işaretinin aniden ileri geri zıplaması çatırdama denen yüksek frekanslı titreşime yol açar; bu da mekanik aşınma ve gürültü demektir. Çözüm için sınır katmanı, doyuma giren düzgün geçişler ya da kızaklı kip gibi üst mertebe algoritmalar kullanılır. Kayan kipli kontrol, sağlamlıkla yumuşaklık arasındaki bu dengeyi kurduğunuzda robot kollarından güdümlü sistemlere kadar geniş bir alanda işe yarar.`,
    },
    {
      id: 'ch11-s4',
      title: 'Pratik Kontrol ve Sahaya Çıkış',
      narration: `Gerçek bir tesise girdiğinizde karşınıza doğrusal olmayan tek şey doyum ve histerezis değil çıkar. Vana sürtünmesi, dişli boşluğu, ölü zaman, ölçüm gecikmesi ve iki değişken arasındaki etkileşimler işin içine girer. İyi mühendis önce basit çözümleri dener: kaskad yapı, oran kontrolü, seçici ve geçersiz kılma mantığı, ileri besleme ve kazanç zamanlama. Ardından denetleyiciyi devreye alırken adım adım ilerler: önce integral ve türev kapalı, yalnızca oransal kazanç yükseltilir; sistem salınımın eşiğine yaklaştırılıp geri çekilir, sonra integral eklenir, en son türev gelir. Her adımda modelle karşılaştırma yapılır, sapmalar kaydedilir. Güvenlik sınırları, doyum ve manuel kontrol her zaman hazırda tutulur. Kontrol tasarımı bir formülle bitmez; sahada ölçmek, gözlemek ve sabırla ayarlamakla tamamlanır.`,
    },
  ],
  quiz: [
    {
      q: 'Bir aktüatörün doyuma girmesi denetleyici tasarımında neden ayrıca ele alınmalıdır?',
      options: [
        'Doyum sistemin tipini artırır ve kalıcı hatayı yok eder',
        'Doyum etkin kazancı düşürür ve integral birikerek aşmayı büyütebilir',
        'Doyum yalnızca gürültüyü azaltır, kararlılığı etkilemez',
        'Doyum yalnızca frekans ekseninde görülür, zaman cevabını değiştirmez',
      ],
      answer: 1,
      explain: 'Doyumda küçük sinyal kazancı korunurken büyük sinyal kazancı düşer. Integral, doyum süresince birikmeye devam ederse referansa varıldığında bile yüksek çıkış kalır ve aşma büyür.',
    },
    {
      q: 'Kayan kipli kontrolde “çatırdama” (chattering) nedir ve nasıl azaltılır?',
      options: [
        'Sensör gürültüsünün kapatılmasıyla; filtre kaldırılarak',
        'Kontrol işaretinin yüzey çevresinde aniden ileri geri zıplaması; sınır katmanı veya düzgün geçişle azaltılır',
        'Kontrol işaretinin sürekli sıfır olması; kazanç artırılarak',
        'İntegral teriminin kapatılmasıyla; türev eklenerek',
      ],
      answer: 1,
      explain: 'İşaret fonksiyonu gibi keskin anahtarlama, yüzey civarında yüksek frekanslı salınım (çatırdama) üretir. Sınır katmanı, doyma veya süper-burulma algoritmaları bunu yumuşatır.',
    },
  ],
};
