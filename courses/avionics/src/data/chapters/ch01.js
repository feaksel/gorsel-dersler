export default {
  id: 1,
  number: '01',
  label: 'TEMELLER',
  title: 'Elektriğin Fiziği ve Sinyal Bütünlüğü',
  subtitle: 'Bir telin neden ısındığını, sinyalin neden yansıdığını ve gürültünün neden kabloyu bazen bir antene çevirdiğini anlamakla başlar.',
  accent: '#5ad7e8',
  accent2: '#f6b64e',
  lab: 'wire',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Akım, Gerilim, Direnç',
      narration: `Bir iletkenin iki ucu arasında gerilim varsa yükler harekete geçer ve akım oluşur. Ohm yasası bize basit bir ilişki verir: gerilim, akım ile direncin çarpımıdır. Ancak sahada bu denklem bir soruya dönüşür: yükün ihtiyaç duyduğu akım, uzaktaki kaynaktan bu kabloyla taşındığında yükün ucunda yeterli gerilim kalıyor mu? Uzun bir hatta direnç, akımla çarpılıp gerilim düşümü yaratır; kalan gerilim yüke ulaşmazsa aviyonik ünite ya çalışmaz ya da kararsız çalışır. Ayrıca her akım, direnç üzerinde ısı üretir: güç kaybı akımın karesiyle direncin çarpımıdır. Kablo seçimi, işte bu iki sınırı, yani gerilim düşümü ve sıcaklık artışını birlikte yönetmektir.`,
    },
    {
      id: 'ch01-s2',
      title: 'Kablo Bir İletim Hattıdır',
      narration: `Kablo yalnızca direnç değildir; çevresindeki manyetik ve elektrik alanlar sayesinde birim uzunlukta endüktans ve kapasitans da taşır. Bu ikisi, hattın karakteristik empedansını belirler. Sinyalin yükselme süresi, hattaki gecikmeye göre kısaldıkça kablo artık sıradan bir bağlantı değil, bir iletim hattı gibi davranır. Uçtaki yük empedansı hat empedansıyla uyuşmazsa enerjinin bir kısmı geri yansır; yansıyan dalga gelen dalgayla üst üste binince gerilim aşması, basamak bozulması veya hatalı bit okumaları ortaya çıkar. Bu yüzden yüksek hızlı hatlarda sonlandırma dirençleri, doğru konnektör empedansı ve dengeli dönüş yolu tasarımın ayrılmaz parçasıdır.`,
    },
    {
      id: 'ch01-s3',
      title: 'Diferansiyel İkili',
      narration: `Gürültüyle savaşmanın en zarif yollarından biri, sinyali iki tel üzerinde eşit ve zıt işaretlerle taşımaktır. Alıcı bu iki tel arasındaki farka bakar; her iki tele de aynı anda binen ortak mod gürültüsü ise farkta büyük ölçüde yok olur. Bu yüzden çift burgulu kablolar, sinyal ve dönüşünü aynı manyetik alanda tutar ve dış alanların etkisini azaltır. Ancak bu koruma kendiliğinden gelmez: çiftin simetrisi bozulur, teller ayrılırsa veya ekranlama zayıfsa ortak mod gürültüsü diferansiyel sinyale dönüşür. ARINC 429, MIL-STD-1553 ve Ethernet gibi aviyonik veri yolları bu nedenle özenli çift yapısı, karakteristik empedansı ve ekran sonlandırmasıyla tanımlanır.`,
    },
    {
      id: 'ch01-s4',
      title: 'Toprak, Ekran ve Dönüş Yolu',
      narration: `Akım her zaman kaynağına dönecek bir yol arar. Bu yolun empedansı yüksekse, akım başka iletkenlerden, yapıdan hatta ekranlardan dolaşır; ortaya çıkan gerilim farkları hem gürültü hem de yıldırım ve arıza akımları için tehlikeli bir zemin hazırlar. İyi bir tasarımda her güç ve sinyal devresinin dönüş yolu, giden iletkenin hemen yanında ve mümkün olduğunca geniş kesitli tanımlanır. Ekranlar ise sinyal referansı değil, elektromanyetik kalkan görevi görür; bu yüzden bir konnektör pimine değil, arka kapakta üç yüz altmış derece sarılarak gövdeye bağlanır. Hangi ekranın iki ucunun, hangisinin tek ucunun topraklandığı ise devre tasarımının kararıdır.`,
    },
  ],
  quiz: [
    {
      q: '28 V DC ile beslenen bir yük 4 A çekiyor ve gidiş-dönüş toplam kablo direnci 0,5 Ω ise yükte kalan gerilim kaç volttur?',
      options: ['28 V', '26 V', '24 V', '14 V'],
      answer: 1,
      explain: 'Gerilim düşümü V = I·R = 4 × 0,5 = 2 V olur. Yüke ulaşan gerilim 28 − 2 = 26 V’tur. Toplam direnç gidiş ve dönüş iletkenini birlikte içerir.',
    },
    {
      q: 'Yüksek hızlı bir hatta yansımayı azaltmanın en temel yolu hangisidir?',
      options: [
        'Kablo boyunu mümkün olduğunca kısaltmak ve hattı karakteristik empedansına uygun sonlandırmak',
        'Ekranı mutlaka tek uçtan bir pime lehimlemek',
        'Kablo kesitini rastgele büyütmek',
        'Sonlandırma direncini tamamen kaldırmak',
      ],
      answer: 0,
      explain: 'Yansıma, yük empedansı hat empedansından farklı olduğunda oluşur. Doğru empedanslı kablo, uygun sonlandırma ve kısa, düzgün güzergâh yansımaları en aza indirir.',
    },
  ],
};
