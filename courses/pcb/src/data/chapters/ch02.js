export default {
  id: 2,
  number: '02',
  label: 'KATMAN YIĞINI',
  title: 'Katman Yığını ve Malzemeler',
  subtitle: 'FR-4’ün cam elyafından prepreg ve core sandviçine: kartın iskeletini ve karakterini kuran beş katman kararı.',
  accent: '#a3e635',
  accent2: '#fbbf24',
  lab: 'stackup',
  labLabel: 'Stackup Kurucu',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'FR-4: Cam, Reçine ve Dielektrik',
      narration: `FR-4, bir karton parçası değil; cam elyafı dokumasının epoksi reçineyle doyurulup sertleştirildiği kompozit bir yalıtkandır. Cam dokuma mekanik dayanımı ve boyutsal kararlılığı sağlar, reçine ise lifleri bir arada tutar ve elektriksel olarak yalıtır. FR-4 adındaki FR, alev geciktirici anlamına gelir; dört rakamı ise yalnızca bir malzeme sınıfıdır, tek bir reçete değildir. Tipik bir FR-4'ün bağıl dielektrik sabiti dört virgül üç civarında, kayıp tanjantı ise yüzde iki dolaylarındadır. Cam geçiş sıcaklığı, yani Tg, yüz otuz ile yüz seksen derece arasında değişir; yüksek Tg, kurşunsuz lehimleme ve çok katmanlı lamine sırasında kartın çarpılmamasını sağlar. Ayrıca nem emme oranı ve cam dokuma yönü de boyutsal kararlılığı etkiler.`,
    },
    {
      id: 'ch02-s2',
      title: 'Prepreg ve Core: Sandviçin İnşası',
      narration: `Çok katmanlı bir kart, tek parça bir bloktan oyulmaz; katman katman preslenir. Core, yani çekirdek, iki yüzü bakır folyoyla kaplı, tam kürlenmiş bir levhadır. Prepreg ise yarı kürlenmiş reçine emdirilmiş cam dokumadır; oda sıcaklığında yapışkandır ve pres altında ısıyla akarak katmanları birbirine bağlar. Dört katmanlı bir yığında dış folyolar ve iç çekirdek, iki prepreg tabakasıyla beraber sıcak preslenir; reçine akar, boşlukları doldurur ve bakır yüzeylere mekanik tutunma sağlar. Prepreg kalınlığı yalnızca mekanik değil elektriksel bir parametredir: dış iz ile altındaki referans düzlemi arasındaki mesafeyi o belirler. Bu yüzden empedans hesabı, stackup tablosundaki her prepreg satırıyla başlar.`,
    },
    {
      id: 'ch02-s3',
      title: 'İki, Dört, Altı Katman: Ne Kazanırız?',
      narration: `İki katmanlı bir kart en ucuz ve en hızlı üretilen seçenektir; ancak referans düzlemi için tüm güç ve toprak bağlantılarını dar yollarla taşımak zorundadır. Dört katmana çıktığınızda tipik yığın sinyal, toprak, güç, sinyal olur. İçerideki kesintisiz toprak düzlemi her üst izin altından dönüş akımını alır, empedansı öngörülebilir kılar ve yayılan gürültüyü ciddi biçimde azaltır. Altı katmanda iki iç sinyal katmanı daha kazanır, yüksek hızlı çiftleri kendi referans düzlemleri arasına gömer ve yönlendirme yoğunluğunu artırırsınız. Her ek katman maliyeti, üretim adımını ve laminasyon riskini artırır. Doğru soru “en çok katman hangisi?” değil, “sinyallerimin dönüş yolu ve empedansı için hangi referans düzlemlerine ihtiyacı var?” sorusudur.`,
    },
    {
      id: 'ch02-s4',
      title: 'Dk ve Df: Hız ve Kayıp',
      narration: `Bir dielektriğin iki sayısı yüksek hızlı tasarımın kaderini belirler. Bağıl dielektrik sabiti Dk, sinyalin o ortamda ne kadar yavaşlayacağını ve aynı geometride empedansın nasıl düşeceğini söyler: Dk büyüdükçe empedans düşer, yayılma gecikmesi artar. Dk ayrıca frekansla ve reçine içeriğiyle hafifçe değişir; cam dokumanın ağırlığı ve reçine oranı partiden partiye tolerans yaratır. Kayıp tanjantı Df ise sinyal enerjisinin dielektrikte ısıya dönüşme oranını belirler; yüksek frekansta on gigahertz üzerinde FR-4'ün standart Df değeri ciddi zayıflama yaratır. Bu yüzden yüksek hızlı ve RF kartlarda düşük Dk ve düşük Df'li özel laminatlar, örneğin hidrokarbon veya PTFE esaslı malzemeler tercih edilir.`,
    },
    {
      id: 'ch02-s5',
      title: 'Kalınlık Bütçesi ve Tolerans',
      narration: `Stackup tablosu bir malzeme listesi değil, sıkı bir muhasebe defteridir. Standart kart kalınlığı bir virgül altı milimetre, toleransı çoğu üreticide yüzde on kadardır. Toplam kalınlığa bakır katmanları, core, prepreg tabakaları ve iki yüzdeki lehim maskesi katkı koyar; örneğin dört katmanlı bir tasarımda dört ons bakır, iki prepreg, bir core ve maske toplandığında hedefe oturmalıdır. Üreticiye verilen stackup dosyasında her katmanın malzemesi, kalınlığı, Dk değeri ve bakır ağırlığı açıkça yazılır. Kontrollü empedans isteniyorsa tolerans yüzde on, bazen yüzde beşe kadar sıkılaşır. Pres sırasında reçine akışı bakır kalınlığını ve dielektrik mesafeyi değiştirebilir; bu yüzden üreticinin geri bildirimi stackup onayı alınmadan üretim başlamaz.`,
    },
  ],
  quiz: [
    {
      q: 'Dört katmanlı bir PCB’de tipik Sinyal–Toprak–Güç–Sinyal yığınının en önemli avantajı nedir?',
      options: [
        'Dış katmanlardaki izlerin altında kesintisiz bir toprak referans düzlemi bulunması ve dönüş akımlarının öngörülebilir olması',
        'Kartın üretim maliyetinin iki katmanlı karta göre düşmesi',
        'Bakır kalınlığının otomatik olarak iki katına çıkması',
        'Lehim maskesine hiç ihtiyaç kalmaması',
      ],
      answer: 0,
      explain: 'İç toprak düzlemi, üst sinyal izleri için kesintisiz bir dönüş yolu ve kontrollü empedans sağlar; bu da sinyal bütünlüğünü ve EMC performansını belirgin şekilde iyileştirir.',
    },
    {
      q: 'Dielektriğin Dk (bağıl dielektrik sabiti) değeri artarsa aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'Aynı geometride empedans artar, yayılma gecikmesi azalır.',
        'Aynı geometride empedans düşer, yayılma gecikmesi artar.',
        'Empedans değişmez, yalnızca iletkenlik artar.',
        'Df sıfıra düşer.',
      ],
      answer: 1,
      explain: 'Z₀ ≈ (iletim hattı geometrisi)/√εr olduğundan Dk artınca empedans düşer; yayılma hızı c/√εr azalır, yani gecikme √εr ile artar.',
    },
  ],
};
