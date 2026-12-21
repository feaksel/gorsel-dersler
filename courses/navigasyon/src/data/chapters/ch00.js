export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Neredeyim?',
  subtitle: 'Navigasyonun tek sorusu: nerede, hangi yönde ve ne kadar hızla? Pusuladan Kalman filtresine uzanan zincire ilk bakış.',
  accent: '#c084fc',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Navigasyon Problemi',
      narration: `Telefonunuzdaki harita sizi mavi bir noktayla gösterir, bir İHA hedefini kendi kendine bulur, bir gemi bulutların arkasında bile rotasında kalır. Bütün bu sistemlerin yanıtladığı tek bir soru vardır: Neredeyim, nereye gidiyorum ve hangi yöne bakıyorum? Bu soruya sayısal yanıt vermek için üç konum, üç hız ve üç tutum açısı, yani dokuz büyüklük kestirmek gerekir. Pusula, ivmeölçer, jiroskop ve uydu alıcısı aynı gerçeğe farklı gürültülerle bakar. Navigasyon mühendisliği, bu eksik ve gürültülü ölçümleri tek bir tutarlı durum kestiriminde birleştirme sanatıdır.`,
    },
    {
      id: 'ch00-s2',
      title: 'Referans Çerçeveleri',
      narration: `Bir yeri tarif etmek için önce nereye göre ölçtüğünüzü söylemelisiniz. Dünyanın merkezine göre ECEF, yıldızlara göre ECI, bulunduğunuz noktadaki teğet düzleme göre kuzey-doğu-aşağı yani NED, aracın kendi gövdesine göre ise body eksenleri kullanılır. Aynı hız vektörü bir çerçevede kuzeye bakar, başka bir çerçevede sıfır görünür. Hesapların çoğu eksenler karıştırıldığı için değil, dönüşüm matrisinin yönü ters çevrildiği için yanlış olur. Bu derste her büyüklüğü hangi çerçevede tanımlandığını yazarak takip edeceğiz; dönüşümlerin yönünü ve birim vektörleri asla atlamayacağız.`,
    },
    {
      id: 'ch00-s3',
      title: "Pusuladan Kalman'a",
      narration: `Navigasyonun tarihi, tek bir soruya verilen yanıtların tarihidir. İki bin yıl önce Çin'de manyetik yön bulma araçları belirdi; ancak boylamı bulmak için güvenilir bir saat gerekiyordu ve Harrison'ın kronometresi bunu denizlerde mümkün kıldı. Yirminci yüzyılda jiroskop pusulası, V-2 güdüm sistemi ve Apollo'nun atalet navigasyonu hareketli araçlarda konum kestirdi. Sputnik'in radyo sinyalleri uydu navigasyonunu başlattı; GPS, 1978'de ilk uydularıyla yörüngeye girdi. Aynı yıllarda Rudolf Kalman'ın 1960'taki özyinelemeli filtre makalesi, gürültülü ölçümlerle belirsiz dinamik sistemleri birleştirmenin evrensel dilini yazdı. Bugün cebimizdeki tek bir çip, bu zincirin tamamını saniyede yüzlerce kez çalıştırır.`,
    },
  ],
  quiz: [
    {
      q: 'Bir navigasyon filtresinin kestirdiği tipik durum vektörü aşağıdakilerden hangisini içerir?',
      options: [
        'Yalnızca enlem ve boylam',
        'Konum, hız ve tutum (yönelim) ile sensör sapma kestirimleri',
        'Yalnızca görülebilir uydu sayısı',
        'Yalnızca haritanın ölçeği ve yönü',
      ],
      answer: 1,
      explain: 'Navigasyon durumu tipik olarak konum (3), hız (3) ve tutum (3) olmak üzere dokuz büyüklük; gerçek filtrelerde bunlara ivmeölçer ve jiroskop biasları da eklenir.',
    },
    {
      q: 'NED çerçevesinin eksenleri hangi sırayla tanımlanır?',
      options: [
        'Kuzey – Batı – Aşağı',
        'Kuzey – Doğu – Aşağı',
        'Yerel – Doğu – Yukarı',
        'Kuzey – Doğu – Yukarı',
      ],
      answer: 1,
      explain: 'NED, North–East–Down kısaltmasıdır: x kuzey, y doğu, z aşağıdır. Doğu-kuzey-yukarı düzeni ENU çerçevesidir; ikisi karıştırılmamalıdır.',
    },
  ],
};
