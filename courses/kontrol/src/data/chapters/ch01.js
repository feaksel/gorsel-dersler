export default {
  id: 1,
  number: '01',
  label: 'SİSTEM MODELLEME',
  title: 'Sistem Modelleme',
  subtitle: 'Kütle-yay-damperden DC motora, RC devresinden ters sarkaca: gerçek dünyayı denklemle konuşturmak.',
  accent: '#7aa2ff',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Kütle-Yay-Damper',
      narration: `Kontrolün ilk adımı, denetlemek istediğiniz sistemi bir denklemle tarif etmektir. En öğretici model kütle-yay-damperdir: kütleyi ivmelendiren net kuvvet, uygulanan kuvvetten yayın konuma bağlı geri çağırmasını ve damperin hıza bağlı sürtünmesini çıkarır. Denklem, m x çift nokta artı b x nokta artı k x eşittir F biçimindedir. Kütle eylemsizliği, damper enerjiyi sönümlemeyi, yay ise eski konuma dönme isteğini temsil eder. Kuvveti basamak gibi aniden açtığınızda kütle önce salınır, sonra damper enerjiyi emdikçe yeni denge noktasına oturur. Bu üç terimi okuyabilen mühendis, kamyon süspansiyonundan bina sismik izolatörüne kadar pek çok sistemi aynı şablonla düşünebilir.`,
    },
    {
      id: 'ch01-s2',
      title: 'RC Devresi ve Zaman Sabiti',
      narration: `Elektriksel dünyanın en sade modeli direnç ve kondansatörden oluşan RC devresidir. Girişe basamak gerilim uyguladığınızda kondansatör anında dolmaz; akım direnç üzerinden sınırlıdır, gerilim üstel bir eğriyle yükselir. Çıkışın son değerin yüzde altmış üç nokta ikisine ulaştığı süreye zaman sabiti denir ve direnç ile kapasitenin çarpımına eşittir. Üç zaman sabiti sonunda değişimin yüzde doksan beşi, beş zaman sabiti sonunda ise yüzde doksan dokuzu tamamlanır. Zaman sabiti büyükse sistem yavaştır, gecikmelidir; küçükse çeviktir ama gürültüye daha açıktır. Basit görünen bu tek kutuplu davranış, sensör filtrelerinden motor sargılarına ve ısıl süreçlere kadar kontrolün en sık karşılaşılan yapı taşıdır.`,
    },
    {
      id: 'ch01-s3',
      title: 'DC Motor: Elektrikten Dönmeye',
      narration: `Doğru akım motoru, elektrik enerjisini mekanik harekete çeviren klasik bir kontrol plantıdır. Armatur gerilimi, direnç düşümü, endüktansın akım değişimine gösterdiği direnç ve motorun kendi dönüşünden doğan zıt elektromotor kuvvetin toplamına eşittir. Akım ise manyetik alanla etkileşip tork üretir; tork, atalet ve sürtünmenin yanında yük torkuyla dengelenir. Endüktans zaman sabiti genellikle mekanik zaman sabitinden çok küçüktür; bu yüzden hız kontrolünde motor çoğu kez birinci mertebe, konum kontrolünde ise bir integral eklenmiş ikinci mertebe gibi modellenir. Yük torku bir bozucu olarak girer; denetleyicinin işi, gerilimi ayarlayarak hızı ya da açıyı istenen değerde tutmaktır.`,
    },
    {
      id: 'ch01-s4',
      title: 'Lineerleştirme: Küçük Sinyal',
      narration: `Gerçek sistemlerin çoğu doğrusal değildir: sarkacın torku açının sinüsüyle, akışkan debisi basınç farkının kareköküyle değişir. Buna karşın kontrol tasarımının koca araç kutusu, Laplace ve frekans yöntemleri, doğrusal sistemler için geliştirilmiştir. Köprüyü kuran şey lineerleştirmedir: bir çalışma noktası seçilir ve sistemin o nokta çevresindeki davranışı teğet doğrusuyla, yani birinci dereceden Taylor açılımıyla yaklaştırılır. Küçük sapmalar için sinüs teta yaklaşık tetaya, karekök ise yaklaşık doğrusal bir bağıntıya dönüşür. Model artık yalnızca o çalışma noktası ve küçük sapmalar için geçerlidir. Büyük sapmalarda doğrusal model yanıltabilir; bu yüzden kazanç zamanlama ve doğrusal olmayan yöntemleri ileride ayrıca göreceğiz.`,
    },
    {
      id: 'ch01-s5',
      title: 'Ters Sarkaç: Kararsızın Modeli',
      narration: `Ters sarkaç, kontrol mühendisliğinin en sevilen sınavıdır: çubuğu yukarıda dengede tutmak gerekir, oysa yerçekimi her sapmayı büyütür. Küçük açı yaklaşımıyla hareket denklemi, açının ikinci türevinin açıyla aynı işaretli olduğunu gösterir; karakteristik köklerden biri sağ yarı düzlemde, artı kök g bölü l’dedir. Bu kararsız kutup, geri besleme olmadan her küçük sapmanın üstel olarak büyümesi demektir. Arabayı sağa sola hareket ettirerek çubuğun tepesini yakalamak, durum geri beslemesinin en saf örneğidir: hem açı hem açısal hız ölçülür ya da kestirilir ve itme kuvveti buna göre seçilir. Laboratuvarlarda ters sarkaç, PID ayarından LQR’a ve gözlemci tasarımına kadar bütün araçları denemek için bir tezgâh görevi görür.`,
    },
  ],
  quiz: [
    {
      q: 'Kütle-yay-damper modelinde damper katsayısı b artırılırsa tipik olarak ne olur?',
      options: [
        'Salınımlar daha uzun süre devam eder',
        'Sistemin doğal frekansı sonsuza gider',
        'Salınımlar daha hızlı sönümlenir ve sistem daha yavaş oturur',
        'Yayın sertliği azalır ve denge konumu değişmez',
      ],
      answer: 2,
      explain: 'Damper hıza karşı kuvvet üretir ve enerjiyi sönümler. b büyüdükçe sönüm oranı artar, aşma azalır; aşırı sönümde ise yerleşme yavaşlar.',
    },
    {
      q: 'Birinci mertebe bir sistemin basamak cevabında son değerin %63,2’sine ulaşma süresi neyi verir?',
      options: [
        'Yükselme süresini',
        'Zaman sabiti τ’yu',
        'Sönüm oranı ζ’yi',
        'Doğal frekans ωn’i',
      ],
      answer: 1,
      explain: 'Birinci mertebe yanıt 1 − e^(−t/τ) olduğundan t = τ anında değer son değerin 1 − e^(−1) ≈ %63,2’sine eşittir.',
    },
  ],
};
