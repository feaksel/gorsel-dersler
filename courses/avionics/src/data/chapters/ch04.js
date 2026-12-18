export default {
  id: 4,
  number: '04',
  label: 'MONTAJ',
  title: 'Krimp: Görünmeyen Kusursuz Bağ',
  subtitle: 'Doğru alet, doğru pozisyoner, doğru seçici ayarı ve kesitte gizlenen gaz geçirmez bir bağ.',
  accent: '#34d399',
  accent2: '#f6b64e',
  lab: 'crimp',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Krimp mi, Lehim mi?',
      narration: `Bir iletkeni kontağa bağlamanın iki klasik yolu lehim ve krimptir. Lehim, özellikle eski konnektörlerde, hermetik geçişlerde ve ekran sonlandırmada hâlâ kullanılır; ancak elle yapılan lehimde ısı, yalıtımı geriye doğru büzebilir, iletkeni sertleştirip titreşim altında kırılgan hale getirebilir ve uzmanlığa çok duyarlıdır. Krimp ise kontak gövdesini kontrollü bir kalıpla iletkenin üzerine sıkıştırarak soğuk kaynak benzeri gaz geçirmez bir bağ oluşturur. Doğru takım, doğru pozisyoner ve doğru seçici ayarıyla tekrarlanabilir; sahada lehimden çok daha hızlı ve denetlenebilirdir. Bu nedenle modern aviyonik harness üretiminin standardı krimptir; lehim ise özel durumların ve onaylı işlemlerin konusudur.`,
    },
    {
      id: 'ch04-s2',
      title: 'Aletin Anatomisi',
      narration: `Krimp aleti sıradan bir pense değildir. İyi bir alet, kalibre edilmiş bir çerçeve, kontak tipine özgü bir pozisyoner veya turret, kabloya uygun seçici ayarı ve tam çevrimi tamamlamadan açılmayan bir mandal mekanizması içerir. Dört veya sekiz oyuklu uçlar kontak gövdesini çevresel olarak ezer; koaksiyel ekranlar ve büyük kesitli kontaklar için ise altıgen kalıplar kullanılır. Pozisyoner, kontağın doğru derinlikte durmasını ve iletkenin krimp bölgesinin tam ortasına oturmasını sağlar. Seçici ayar, tel kesitiyle kontaktaki krimp yuvası eşleşmesine göre aletin sıkma derinliğini belirler. Aletin üzerindeki her ayar, bir kalibrasyon ve doğrulama rejimine tabidir; go ve no-go mastarlarıyla düzenli olarak kontrol edilir.`,
    },
    {
      id: 'ch04-s3',
      title: 'Dört Oluk ve Bir Kesit',
      narration: `İyi bir krimpin sırrı kesitte gizlidir. İletken telleri, krimp yuvasının içinde boşluksuz ve düzgün bir demet oluşturacak şekilde yerleşmelidir; hiçbir tel yuvanın dışında kalmamalı, kıvrılmamalı veya kesilmemelidir. Krimp yuvasının girişinde hafif bir çan ağzı, yani bellmouth görülmesi tellerin yuvaya zedelenmeden girdiğini gösterir. Yalıtım, yuvanın girişine çok yakın olmalı ama içine girmemelidir; aralarında kontrol edilebilir küçük bir boşluk bırakılır. Aşırı krimplenmiş bir kontakta bakır tel kesiti incelir ve kopma riski artar; yetersiz krimpte ise yüksek direnç, ısınma ve zamanla gevşeme görülür. Kontak ayrıca yuvasına doğru yerleştirilmeli ve tırnak sesli biçimde kilitlenmelidir.`,
    },
    {
      id: 'ch04-s4',
      title: 'Çekme Testi ve Denetim',
      narration: `Krimpin elektriksel sürekliliği göstermesi yeterli değildir; mekanik dayanımı da kanıtlanmalıdır. Bunun için üretim örnekleri çekme testine tabi tutulur. NASA-STD-8739.4 tablosuna göre yirmi iki AWG bakır iletken için en az elli yedi Newton, yirmi AWG için doksan iki Newton, on sekiz AWG için yüz kırk iki Newton, on altı AWG için yüz seksen üç Newton, on dört AWG için iki yüz doksan Newton ve on iki AWG için dört yüz elli dokuz Newton çekme dayanımı aranır. Testte kopma, iletkenin kendisinden veya krimp dışından olmalıdır; kontak içinden tel sıyrılıp çıkıyorsa bağ zayıftır. Denetçi ayrıca tel tellerinin dışarıda kalıp kalmadığını, yalıtımın hasar görüp görmediğini ve kontağın yuvada geri çekilip çekilmediğini büyütme altında inceler.`,
    },
  ],
  quiz: [
    {
      q: 'NASA-STD-8739.4’e göre 20 AWG bakır iletkenli bir krimp bağlantısının karşılaması gereken minimum çekme dayanımı nedir?',
      options: ['36 N', '57 N', '92 N', '183 N'],
      answer: 2,
      explain: 'Tablo 12-1’de 20 AWG için minimum 92 N (21 lbf) verilir. 57 N 22 AWG, 183 N ise 16 AWG içindir.',
    },
    {
      q: 'Aşağıdakilerden hangisi krimp bağlantısında kabul edilemez bir kusurdur?',
      options: [
        'Yuvanın girişinde hafif bir çan ağzı (bellmouth) bulunması',
        'İletken tellerinin bir kısmının krimp yuvasının dışında kalması',
        'Yalıtımın krimp yuvasının hemen gerisinde, kontrol edilebilir küçük bir boşlukla durması',
        'Kontak tırnağının yuvaya oturması',
      ],
      answer: 1,
      explain: 'Dışarıda kalan tel telleri hem kesiti azaltır hem de kısa devre ve kopma riski yaratır. Bellmouth ve doğru yalıtım boşluğu ise kabul edilebilir iyi işçilik göstergeleridir.',
    },
  ],
};
