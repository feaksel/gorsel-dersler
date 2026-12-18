export default {
  id: 3,
  number: '03',
  label: 'DARBE & MENZİL',
  title: 'Zamanın İçinden Gelen Yankı',
  subtitle: 'Darbe genişliği çözünürlüğü, PRF belirsizliği, sıkıştırma ise özgürlüğü belirler.',
  accent: '#6ee7a8',
  accent2: '#5ad7e8',
  lab: 'pulse',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Giden Darbe, Dönen Yankı',
      narration: `Radarın en eski ve en sezgisel türü, darbeli radardır. Verici çok kısa bir süre, örneğin bir mikrosaniye boyunca yüksek güçlü bir sinyal yayar ve susar. Bu süre içinde sinyal üç yüz metre ilerler; gidip dönüşü iki mikrosaniye sürer. Alıcı, her an gelen sinyali dinler ve yankının döndüğü anı kaydeder. Bir mikrosaniyelik gecikme yüz elli metre menzile, on mikrosaniye bir buçuk kilometreye, yüz mikrosaniye on beş kilometreye karşılık gelir. Ekranda yatay ekseni mesafeye çevirdiğimizde, her yankı bir tepe olarak belirir. A ölçeği dediğimiz bu grafik, bir radarın en temel görüntüsüdür.`,
    },
    {
      id: 'ch03-s2',
      title: 'Çözünürlük: İki Hedefi Ayırmak',
      narration: `İki hedef ne zaman tek bir leke gibi görünür? Darbenin uzunluğu belirleyicidir. Verici bir mikrosaniye yayın yaparsa, darbe uzayda üç yüz metre uzunluğundadır ve iki yankı ancak menzil farkı yüz elli metreden fazlaysa ayrılır. Genel kural menzil çözünürlüğünün ışık hızı çarpı darbe genişliği bölü iki olmasıdır; bant genişliğiyle yazarsak ışık hızı bölü iki B olur. On megahertzlik bir bantla yaklaşık on beş metre çözünürlük elde ederiz. Daha kısa darbe daha iyi çözünürlük verir ama aynı tepe gücünde daha az enerji taşır; bu yüzden kısa darbe menzili kısaltır. Mühendislik cevabı, birazdan göreceğimiz darbe sıkıştırmadır.`,
    },
    {
      id: 'ch03-s3',
      title: 'PRF ve Menzil Belirsizliği',
      narration: `Radar darbelerini saniyede belirli bir sayıda yineler; buna darbe yineleme frekansı, PRF denir. İki darbe arasındaki süre, yani PRI, bir darbe yineleme aralığıdır. Bir sonraki darbeyi göndermeden önce önceki darbenin yankısının dönebileceği en uzak mesafe, belirsiz olmayan menzildir: ışık hızı bölü iki PRF. PRF on kilohertz ise en fazla on beş kilometre menzil belirsizsizdir. Ama bir kısıt daha var: radar yayın yaparken kendi alıcısını kör eder. Giden darbe sırasında gelen zayıf yankılar duyulamaz; buna tutulma, yani eclipsing denir. Yüksek PRF daha çok enerji ve daha iyi Doppler demektir ama menzil belirsizliğini artırır. Düşük PRF ise menzili açar, hızı belirsizleştirir.`,
    },
    {
      id: 'ch03-s4',
      title: 'Darbe Sıkıştırma: Uzun Darbenin Sihri',
      narration: `Uzun darbe çok enerji taşır ama menzil çözünürlüğü kötüdür; kısa darbe iyi çözünürlük verir ama enerjisi azdır. Darbe sıkıştırma bu ikilemi yıkar. Verici, bir mikrosaniye değil yüz mikrosaniye süren uzun bir darbe yollar; fakat bu darbenin frekansını zaman içinde doğrusal olarak değiştirir. Buna doğrusal frekans modülasyonu, yani chirp denir. Alıcı, gelen yankıyı bu chirp'in aynadaki kopyası olan eşleşmiş filtreyle işler. Frekans bileşenleri tek bir anda üst üste biner ve uzun darbe, genişliği bant genişliğinin tersi kadar olan keskin bir darbeye sıkışır. Yüz mikrosaniyelik darbe, on megahertzlik bantla bin kat sıkışır ve on beş metre çözünürlük verir. Artık hem enerjiyi hem çözünürlüğü aynı anda taşıyoruz.`,
    },
  ],
  quiz: [
    {
      q: '10 MHz bant genişliğine sahip ideal bir dalga biçiminin menzil çözünürlüğü yaklaşık nedir?',
      options: ['1,5 m', '15 m', '150 m', '1,5 km'],
      answer: 1,
      explain: 'ΔR = c / (2B) = 3×10⁸ / (2 × 10⁷) = 15 m. Çözünürlük darbe süresinden değil, kullanılan bant genişliğinden gelir.',
    },
    {
      q: 'PRF’si 4 kHz olan bir darbeli radarın belirsiz olmayan (unambiguous) menzili nedir?',
      options: ['7,5 km', '18,75 km', '37,5 km', '75 km'],
      answer: 2,
      explain: 'R_belirsiz = c / (2·PRF) = 3×10⁸ / (2 × 4000) = 37 500 m = 37,5 km. PRI = 250 µs’dir.',
    },
  ],
};
