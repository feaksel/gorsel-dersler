export default {
  id: 4,
  number: '04',
  label: 'YAZILIM GÜVENCESİ',
  title: 'DO-178C Yazılım',
  subtitle: 'Seviyeler, planlar, geliştirme, doğrulama ve yaşam döngüsü verileriyle havacılık yazılımının güvencesi.',
  accent: '#f6b64e',
  accent2: '#7ee0b8',
  lab: 'lifecycle',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'DO-178C’nin Yeri ve Tarihi',
      narration: `Havacılık yazılımının anayasası sayılan DO-178C, RTCA ve EUROCAE iş birliğiyle bin on bir yılının sonunda tamamlandı; Avrupa’da ED-12C adıyla yayımlanır. İlk DO-178 seksen iki, A sürümü seksen beş, B sürümü doksan iki yılında gelmişti. C sürümü hedef tabanlı yaklaşımı korurken modern yazılım tekniklerine kapı açtı ve araç nitelendirme ile teknoloji eklerini ayrı belgelere taşıdı. FAA bunu iki bin on yedide yayımlanan AC 20-115D, EASA ise AMC 20-115D ile kabul edilebilir uyumluluk yöntemi olarak tanır. Belge belirli bir yaşam döngüsü modeli dayatmaz; bunun yerine her seviye için karşılanması gereken hedefleri ve üretilmesi gereken yaşam döngüsü verilerini tanımlar. Bu esneklik, ekiplerin kendi süreçlerini kurmasına izin verirken her hedefin kanıtlanmasını zorunlu kılar.`,
    },
    {
      id: 'ch04-s2',
      title: 'Beş Seviye ve Hedefler',
      narration: `DO-178C’de seviye, yazılımın arıza durumunun uçak üzerindeki etkisinden türetilir. Seviye A felaket, B tehlikeli, C büyük, D küçük etkiye karşılık gelir; E ise güvenlik etkisi olmayan yazılımdır. Ek A’daki tablolar her seviyede kaç hedefin karşılanacağını ve bunlardan kaçının bağımsız doğrulama gerektirdiğini gösterir: A için yetmiş bir hedefin otuzu, B için altmış dokuz hedefin on sekizi, C için altmış iki hedefin beşi, D için yirmi altı hedefin ikisi bağımsızdır. E seviyesinde hedef yoktur; yine de yazılımın uçuştan çıkarılmasını engelleyen bir arıza yaratmaması beklenir. Bağımsızlık, doğrulayan kişinin geliştiren kişi olmaması demektir. Seviye yükseldikçe yalnızca hedef sayısı değil, doğrulamanın bağımsızlığı, kapsama derinliği ve yaşam döngüsü verisinin ayrıntısı da artar.`,
    },
    {
      id: 'ch04-s3',
      title: 'Planlama: PSAC ve Plan Ailesi',
      narration: `DO-178C’de her şey plandan doğar. Yazılım yönleri sertifikasyon planı, yani PSAC, otoriteyle kurulacak anlaşmanın omurgasıdır: yazılım seviyesi, yaşam döngüsü, araçlar, tedarikçi denetimi ve kritik konular burada açıklanır. Onu geliştirme planı, doğrulama planı, konfigürasyon yönetimi planı ve kalite güvence planı izler. Gereksinim yönetimi veya problem raporu yönetimi gibi ek süreçler varsa bunlar da planlanır. Plan ailesi yalnızca bir doküman yığını değildir; her faaliyetin giriş ve çıkış kriterleri, sorumluları ve üretilecek verileri tanımlanır. Otorite inceleme noktaları, planların gerçekten uygulandığını ve değişikliklerin kontrollü yürüdüğünü denetler. Planlar erken yazılır, ancak proje boyunca değişen gerçekliğe göre güncellenir ve her değişiklik izlenir.`,
    },
    {
      id: 'ch04-s4',
      title: 'Geliştirme ve Doğrulama',
      narration: `Geliştirme sürecinde yüksek seviye gereksinimlerden düşük seviye gereksinimlere, oradan mimariye, kaynak koda ve yüklenebilir nesne koda inilir. Doğrulama süreci ise inceleme, analiz ve testlerle bu çıktıların doğru olduğunu gösterir. Testler yalnızca normal değerleri değil, geçersiz girdiler ve arıza durumları gibi sağlamlık koşullarını da kapsar. Yapısal kapsama, gereksinim tabanlı testlerin kodu ne ölçüde çalıştırdığını ölçer: C seviyesinde deyim kapsaması, B seviyesinde karar kapsaması, A seviyesinde değiştirilmiş koşul ve karar kapsaması aranır. D seviyesinde yapısal kapsama hedefi yoktur. Kapsama bir doğruluk kanıtı değil, testlerin eksik kalan bölgelerini görünür kılan bir dedektördür. Kapsamayan kod parçaları ya ek test gerektirir ya da gereksiz kodun kaldırılmasını gündeme getirir.`,
    },
    {
      id: 'ch04-s5',
      title: 'CM, QA ve Sertifikasyon İrtibatı',
      narration: `Yazılımın doğru olması yeterli değildir; hangi sürümün doğru olduğunun da bilinmesi gerekir. Konfigürasyon yönetimi yaşam döngüsü verilerini kimliklendirir, sürümler arasındaki farkları izler ve değişiklikleri kontrol altına alır. Kalite güvence süreci ise planların uygulandığını, süreçlerin ve ürünlerin uygunluğunu bağımsız olarak denetler. Sertifikasyon irtibatı, otoriteyle teknik diyaloğu yürütür; uygunluk özeti yani SAS, tüm hedeflerin nasıl karşılandığını ve kalan konuları özetler. Otorite genellikle dört aşamalı inceleme yapar: planlama, geliştirme, doğrulama ve nihai uygunluk. Her aşamada sorulan soru aynıdır: Planlanan faaliyet gerçekten yapıldı mı ve kanıtı izlenebilir mi? Kalite güvence bulguları kapatılmadan ve konfigürasyon kayıtları güncellenmeden bir sonraki kapıya geçilmez. Laboratuvarda bu kapıları seviyeye göre kendiniz açıp kapatacaksınız.`,
    },
  ],
  quiz: [
    {
      q: 'DO-178C Ek A’ya göre hangi yazılım seviyesinde yapısal kapsama olarak deyim, karar ve değiştirilmiş koşul/karar kapsaması (MC/DC) birlikte istenir?',
      options: ['Seviye E', 'Seviye D', 'Seviye C', 'Seviye A'],
      answer: 3,
      explain: 'Seviye A’da deyim, karar ve MC/DC birlikte gerekir. Seviye B’de deyim ve karar, Seviye C’de yalnızca deyim kapsaması aranır; Seviye D’de yapısal kapsama hedefi yoktur.',
    },
    {
      q: 'DO-178C’de “bağımsız doğrulama” ne anlama gelir?',
      options: [
        'Testlerin farklı bir şehirdeki laboratuvarda yapılması',
        'Doğrulamayı yapan kişinin, doğrulanan çıktıyı geliştiren kişiden ayrı olması',
        'Yazılımın farklı bir programlama diliyle yeniden yazılması',
        'Yalnızca otoritenin testleri kendi başına çalıştırması',
      ],
      answer: 1,
      explain: 'Bağımsızlık, doğrulama faaliyetini yürüten kişinin geliştirme sorumluluğundan ayrılmasıdır; organizasyonel ve teknik tarafsızlığı sağlar. Hangi hedeflerde aranacağı seviyeye göre değişir.',
    },
  ],
};
