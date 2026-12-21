export default {
  id: 5,
  number: '05',
  label: 'KONTROL',
  title: 'PWM, Kontrol ve Döngü',
  subtitle: 'Anahtarı ne zaman açıp kapatacağız? PWM, geri besleme ve kararlılığın dili.',
  accent: '#ffb347',
  accent2: '#6ee7a8',
  lab: 'pwm',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'PWM’in Grameri',
      narration: 'Bir anahtarın iletim süresinin periyoda oranına görev oranı denir. Görev oranı yüzde elli olan 20 kilohertzlik bir darbe dizisi, anahtar düğümünde ortalama giriş geriliminin yarısını üretir. Darbe genişliği modülasyonu, bir taşıyıcı üçgen dalgayı referans sinyalle karşılaştırarak kenar konumlarını kaydırır. Referans genliğinin taşıyıcı genliğine oranı modülasyon indeksidir; birden küçük kaldığında darbe sayısı ve genliği doğrusal kalır. Harmonikler taşıyıcı frekansının katları ve yan bantlarında toplanır; modülasyon indeksi arttıkça temel bileşen büyür, düşük dereceli harmonikler yükselir. Darbe frekansı ne kadar yüksekse filtre o kadar küçük olur; ancak anahtarlama kaybı artar. PWM, güç elektroniğinin alfabesidir. Görev oranı çözünürlüğü de düşük çıkış gerilimlerinde hatayı belirler.',
    },
    {
      id: 'ch05-s2',
      title: 'Gerilim Modu ve Akım Modu Kontrol',
      narration: 'Gerilim modu kontrolde hata yükselteci, çıkış gerilimiyle referans arasındaki farkı güçlendirir ve bu gerilimi taşıyıcıyla karşılaştırarak görev oranını belirler. Düzenin iki kutbu vardır ve faz gecikmesi yüzünden kompanzasyon gerekir. Akım modu kontrolde ise anahtar akımı ikinci bir iç döngüyle, tepe değeri bir referansla karşılaştırılarak periyot periyot sınırlanır. Böylece çıkış LC’sinin ikinci kutbu kaybolur ve kontrol tek kutuplu bir sistem gibi davranır. Ancak görev oranı yarımı aştığında eğim telafisi olmadan alt harmonik salınım başlar; bu yüzden osilasyon eğiminin yarısından büyük bir eğim eklenir. Ortalama akım modu ve tepe akım modu, akım referansının nasıl oluşturulduğuyla ayrılır. Akım modu kontrol, aşırı akım korumasını da doğal olarak kolaylaştırır.',
    },
    {
      id: 'ch05-s3',
      title: 'Geri Besleme ve Kompanzasyon',
      narration: 'Bir buck dönüştürücünün çıkış filtresi endüktans ve kondansatörden oluşan ikinci dereceden bir alçak geçiren filtre gibi davranır: iki kutbu vardır ve rezonans çevresinde faz yüz elli dereceye kadar düşer. Kondansatörün eşdeğer seri direnci bir sıfır ekler; akım modu kontrolü ya da tip üç kompanzatör ise ağa faz yükseltme sağlar. Hedef, kazanç kesişim frekansında yeterli faz payı bırakmaktır; tipik olarak kırk beş ile altmış derece arası istenir ve kesişim, anahtarlama frekansının onda birinin altında seçilir. Örneğin 10 mikrohenri ve 470 mikrofaradlık bir filtre için LC rezonansı yaklaşık 2,3 kilohertzdir. Yük sıçramalarında çıkış geriliminin ne kadar ve ne sürede toparlandığı, geri besleme döngüsünün gerçek sınavıdır. Kompanzatör seçimi, güç katı parametreleri kadar yük ve sıcaklık aralığına da bağlıdır.',
    },
    {
      id: 'ch05-s4',
      title: 'Ölü Zaman, Shoot-Through ve Dijital Kontrol',
      narration: 'Yarım köprüde üst ve alt anahtarın aynı anda iletime girmesi DC barayı kısa devre eder. Bu yüzden birinin kapanmasıyla diğerinin açılması arasına ölü zaman konur; örneğin birkaç yüz nanosaniye. Ölü zaman kısa olursa shoot-through riski doğar, uzun olursa gövde diyodunda geçiş kaybı artar. Sayısal kontrol çağında PWM, bir DSP veya FPGA içindeki zamanlayıcıyla üretilir; analog to akım örneklemesi PWM darbesine senkronize edilir, böylece anahtarlama gürültüsü ölçümü kirletmez. Bununla birlikte örnekleme, hesap ve güncelleme gecikmeleri döngüye faz gecikmesi ekler; yüksek frekansta bu gecikme kararlılığı sınırlar. Dijital kontrolün avantajı esneklik, tanı ve haberleşmedir. Bu yüzden yüksek frekanslı dijital kontrol, dikkatli zamanlama ve ölçüm gerektirir.',
    },
  ],
  quiz: [
    {
      q: '400 V DC baradan beslenen bir yarım köprüde üst anahtarın görev oranı 0,35 ise anahtar düğümünün ortalama gerilimi kaç volttur?',
      options: [
        '35 V',
        '140 V',
        '200 V',
        '260 V',
      ],
      answer: 1,
      explain: 'Endüktör akımı sürekliyken anahtar düğümünün ortalama gerilimi V_sw = D · V_bus = 0,35 × 400 = 140 V olur. Çıkışa bağlı bir LC filtre bu ortalama değeri DC çıkışa taşır.',
    },
    {
      q: 'Tepe akım modu kontrollü bir buck dönüştürücüde görev oranı 0,5’in üzerine çıktığında eğim telafisi neden eklenir?',
      options: [
        'Çıkış gerilimini iki katına çıkarmak için',
        'Anahtarlama frekansını düşürmek için',
        'Alt harmonik (yarım frekans) salınımını ve kararsızlığı önlemek için',
        'Kapı sürücüsünün akımını artırmak için',
      ],
      answer: 2,
      explain: 'Tepe akım modunda D > 0,5 olduğunda küçük bir bozulma her periyotta büyüyerek yarım anahtarlama frekansında salınıma yol açar (subharmonic oscillation). Osilasyon eğiminin yarısından büyük bir yapay eğim eklemek döngüyü kararlı kılar.',
    },
  ],
};
