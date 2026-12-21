export default {
  id: 6,
  number: '06',
  label: 'MANYETİK & ISI',
  title: 'Manyetikler ve Termal',
  subtitle: 'Endüktörün ve transformatörün görünmeyen hayatı; kayıpların ısıya dönüştüğü yer.',
  accent: '#f97316',
  accent2: '#60a5fa',
  lab: 'loss',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Endüktör Tasarımı ve Doygunluk',
      narration: 'Bir endüktörün işi, manyetik alanda enerji depolamaktır; depolanan enerji yarım çarp endüktans çarp akımın karesidir. Ferrit çekirdeğin hava aralığı, manyetik direnci artırıp doygunluğu geciktirir ve endüktans değerini kararlı kılar. Endüktans, sarım sayısının karesi, geçirgenlik ve kesit alanıyla doğru, manyetik yol uzunluğuyla ters orantılıdır. Ancak akım arttıkça çekirdek doyuma yaklaşır; akı yoğunluğu sınırı aştığında endüktans hızla düşer ve akım kontrolsüz yükselir. Tasarımda tepe akı yoğunluğunu ferrit için tipik olarak sıfır virgül üç teslanın altında tutarız. Örneğin 10 mikrohenri ve 20 amper tepe akımı 2 milijul enerji depolar. Akım yoğunluğu, pencere alanı ve deri etkisi sarım kayıplarını belirler. Sarım kaybı, çekirdek kaybı ve sıcaklık artışı birlikte ölçülmeden endüktör doğrulanmaz.',
    },
    {
      id: 'ch06-s2',
      title: 'Transformatör ve Çekirdek Kayıpları',
      narration: 'Transformatör, Faraday yasasıyla çalışır: sarımdaki gerilim, manyetik akının zamana göre değişiminin sarım sayısı katıdır. Akı, gerilim bölü frekans ve sarım sayısı çarpımına bağlıdır; bu yüzden frekans yükseldikçe aynı çekirdek daha küçük kesitle aynı gücü taşır. Çekirdek kayıpları histerezis ve girdap akımından doğar; Steinmetz bağıntısı bu kaybı frekansın yaklaşık bir virgül üç ile bir virgül altı, akı yoğunluğunun ise iki ile üçüncü kuvvetiyle ölçekler. Ferrit yüksek frekansta düşük kayıp verir, ancak doygunluk akısı düşüktür; nanocrystalline ve amorf çekirdekler orta frekansta yüksek geçirgenlik sunar. Bakır kaybı sarım direnciyle artar; pencere alanı, akım yoğunluğu ve ısı transferi birlikte tasarlanır. Çekirdek malzemesi seçimi, frekans ve sıcaklık hedeflerine göre yapılır.',
    },
    {
      id: 'ch06-s3',
      title: 'Deri ve Yakınlık Etkisi',
      narration: 'Doğru akımda bir iletkenin kesiti tümüyle akım taşır; frekans yükseldikçe akım iletkenin yüzeyine doğru sıkışır. Buna deri etkisi denir ve deri kalınlığı, özdirencin frekans ve geçirgenlik çarpımına bölümünün kareköküyle belirlenir. Bakırda deri kalınlığı 50 hertzde yaklaşık 9,3 milimetre iken 100 kilohertzde yalnızca 0,21 milimetredir. Sarımlar üst üste katmanlandığında komşu iletkenlerin manyetik alanı akımı bir kenara iter; buna yakınlık etkisi denir ve kaybı deri etkisinden daha da büyütebilir. Çözüm: daha ince folyo, yassı iletken veya izole bireysel tellerden örülmüş Litz teli kullanmak, sarımı az katmanla düzenlemektir. Yüksek frekanslı endüktörlerde AC direnç katsayısı dikkatle hesaplanır. Yüksek frekansta sargı düzeni, malzeme seçiminden daha belirleyici olabilir.',
    },
    {
      id: 'ch06-s4',
      title: 'Termal Yönetim ve Soğutma',
      narration: 'Yarı iletkenin ömrünü ve güvenilirliğini belirleyen asıl büyüklük bağlantı sıcaklığıdır. Kayıplar ısıya dönüşür ve bağlantıdan ortama doğru bir termal direnç ağı üzerinden akar. Kararlı durumda bağlantı sıcaklığı, ortam sıcaklığı artı kayıp çarp toplam termal dirençtir. Örneğin 20 watt kayıp, 1,5 santigrat derece bölü watt toplam direnç ve 45 derece ortam sıcaklığında bağlantı sıcaklığı 75 derece olur. 175 derecelik bir silisyum sınırına göre makul bir marj vardır; ama geçici yüklerde sıcaklık termal empedansla gecikmeli yükselir. Doğal konveksiyon, zorlanmış hava, sıvı soğutma ve buhar odası seçenekleri güce göre seçilir. Termal macun, kalın bakır alanlar, termal vias ve izole metal taban levhaları direnci düşürür. Termal tasarım, güç yoğunluğunun gerçek sınırını çizen disiplindir.',
    },
  ],
  quiz: [
    {
      q: '10 µH, 10 sarımlı bir endüktörün etkin çekirdek kesiti 100 mm²’dir. 20 A tepe akımında yaklaşık tepe akı yoğunluğu ne kadardır?',
      options: [
        '0,02 T',
        '0,2 T',
        '2 T',
        '20 T',
      ],
      answer: 1,
      explain: 'B_peak ≈ L·I_peak / (N·A_e) = (10×10⁻⁶ × 20) / (10 × 100×10⁻⁶) = 200×10⁻⁶ / 1×10⁻³ = 0,2 T. Ferrit için 0,3 T sınırının altında kaldığı için doygunluk riski düşüktür; hava aralığı veya daha büyük kesit marjı artırır.',
    },
    {
      q: 'Kaybı 12 W olan bir MOSFET’in bağlantıdan ortama toplam termal direnci 2,5 °C/W ve ortam sıcaklığı 50 °C ise kararlı durum bağlantı sıcaklığı kaç °C olur?',
      options: [
        '62 °C',
        '74 °C',
        '80 °C',
        '92 °C',
      ],
      answer: 2,
      explain: 'T_j = T_a + P · R_θJA = 50 + 12 × 2,5 = 50 + 30 = 80 °C olur. Tasarımda yarı iletkenin azami bağlantı sıcaklığına (örneğin 150 veya 175 °C) göre marj bırakılır; ısı kaynağı darbe yüklerinde termal empedans nedeniyle geçici olarak daha da ısınabilir.',
    },
  ],
};
