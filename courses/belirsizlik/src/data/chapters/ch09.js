export default {
  id: 9,
  number: '09',
  label: 'DEVİR-TESLİM & 3σ KONİSİ',
  title: 'Arayıcı Devir-Teslimi ve 3σ Koni Kriteri',
  subtitle: 'Göreli hata elipsoidi, odak düzlemine açısal izdüşüm, FOV kilitlenme marjı ve erken/geç açma ödünleşimi.',
  accent: '#f472b6',
  accent2: '#38bdf8',
  lab: 'handover',
  labLabel: 'Devir-Teslim & 3σ Kilit',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Orta Safhadan Terminal Arayıcıya Geçiş',
      narration: `Uzun menzilli bir platform önce dış sensör desteği ve kendi ataletsel seyrüseferiyle orta safhada yol alır; hedefe yeterince yaklaştığında ise kendi üzerindeki terminal arayıcı başlığını açar. Bu kritik geçiş anına devir-teslim, yani handover diyoruz. Devir-teslim anında belirleyici olan mutlak koordinat hatası değil, platformun "hedef tam şurada" dediği nokta ile gerçek hedef arasındaki göreli hata elipsoididir. Bu elipsoid; dış radar iz hatası, veri bağı gecikmesi, hedef manevrası ve platformun kendi INS sürüklenmesinin bileşkesidir. Buna bir de platformun kendi tutum ve montaj hizalama belirsizliği eklenir. Eğer platform da aynı dış radarla izleniyorsa ortak hatalar fark alırken kısmen iptal olur.`,
    },
    {
      id: 'ch09-s2',
      title: 'Metreden Dereceye: Odak Düzlemine İzdüşüm',
      narration: `Arayıcı başlık hedefi metre cinsinden değil, kendi bakış eksenine göre açısal uzayda, yani yanca ve yükseliş dereceleri cinsinden görür. Bu nedenle üç boyutlu metre cinsinden göreli belirsizlik elipsoidi, devir-teslim anındaki kalan mesafeye bölünerek odak düzlemine iz düşürülür: açısal standart sapma yaklaşık çapraz konum sigması bölü kalan menzildir. Örneğin kalan mesafe on kilometre ve çapraz bir sigma yüz metre ise açısal bir sigma on miliradyan, yani yaklaşık sıfır virgül elli yedi derecedir. Üç sigma konisi ise bir virgül yetmiş iki derece yarı açılı bir belirsizlik çemberi çizer. Buna ek olarak platformun kendi yalpa ve yunuslama tutum hatası da odak düzlemine doğrudan derece olarak eklenir.`,
    },
    {
      id: 'ch09-s3',
      title: 'Görüş Alanı (FOV) ve Kilitlenme Marjı',
      narration: `Arayıcının tek bakışta veya hızlı tarama penceresinde kapsadığı açısal alan görüş alanı, yani FOV ile tanımlanır. Güvenilir bir kilitlenme için odak düzlemine yansıyan üç sigma hata elipsinin arayıcı penceresinin içine rahatça sığması gerekir. Pencerenin yarı açısı ile üç sigma elipsinin büyük yarı ekseni arasındaki farka kilitlenme marjı denir. İki boyutlu dairesel Gauss dağılımında yarı görüş açısı tam üç sigmaya eşitse ilk bakışta kilitlenme olasılığı yüzde doksan sekiz virgül seksen dokuzdur. Marj pozitifse hedef çok yüksek olasılıkla ilk bakışta yakalanır. Marj sıfırın altına inerse üç sigma zarfı görüş alanından taşar; hedef pencere dışında kalabilir ve arama süresi ya da kaçırma riski hızla yükselir.`,
    },
    {
      id: 'ch09-s4',
      title: 'Erken Açma mı, Geç Açma mı?',
      narration: `Devir-teslim mesafesini seçmek mühendislikteki en güzel ödünleşimlerden biridir. Arayıcıyı çok uzakta, yani erken açarsanız kalan menzil büyük olduğu için metre cinsinden aynı hata küçük bir açıya denk gelir ve üç sigma elipsi görüş alanına kolayca sığar; ancak mesafe büyük olduğu için radar denklemindeki dördüncü kuvvet yasası yüzünden sinyal-gürültü oranı hızla düşer ve tespit zorlaşır. Arayıcıyı çok yakında, yani geç açarsanız sinyal güçlüdür ama aynı metre hatası küçük mesafeye bölündüğünden açısal elips patlar ve görüş alanını aşabilir. Kalan mesafe yarıya indiğinde odak düzlemindeki üç sigma yarıçapı tam iki katına çıkar. İdeal açma penceresi, SNR sınırı ile açısal üç sigma sınırının kesiştiği bölgedir.`,
    },
  ],
  quiz: [
    {
      q: 'Devir-teslim anında kalan mesafe R_kalan = 8 km ve çapraz göreli hata 1σ = 120 m ise, odak düzlemindeki 3σ açısal yarıçap yaklaşık kaç derecedir?',
      options: ['0,86°', '1,50°', '2,58°', '4,50°'],
      answer: 2,
      explain: '1σ açısal = 120 / 8000 = 0,015 rad = 15 mrad ≈ 0,859°. 3σ açısal = 3 × 0,859° ≈ 2,58°.',
    },
    {
      q: 'Devir-teslim mesafesini (R_kalan) yarıya indirmek, metre cinsinden çapraz belirsizlik aynı kalırken odak düzlemindeki açısal 3σ yarıçapını nasıl etkiler?',
      options: [
        'Yarıya düşürür',
        'Değiştirmez',
        'İki katına çıkarır',
        'Dört katına çıkarır',
      ],
      answer: 2,
      explain: 'σ_θ ≈ σ_çapraz / R_kalan olduğundan kalan mesafe yarıya indiğinde açısal belirsizlik iki kat büyür; bu yüzden çok geç açma FOV taşmasına yol açabilir.',
    },
  ],
};
