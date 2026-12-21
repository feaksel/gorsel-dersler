export default {
  id: 4,
  number: '04',
  label: 'DRFM & ALDATMA',
  title: 'Aldatma ve DRFM',
  subtitle: 'Menzil, hız ve açı kapılarını yanıltmak; darbeyi hatırlayıp yeniden üreten sayısal bellek.',
  accent: '#ff5d73',
  accent2: '#c4a1ff',
  lab: 'drfm',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Range Gate Pull-Off (RGPO)',
      narration: `Bir radar hedefi izlerken menzil kapısı denen küçük bir zaman penceresi kullanır: yankının hangi gecikmede geldiğine bakarak hedefin uzaklığını ölçer. Range gate pull-off, yani menzil kapısı çekme, bu güveni istismar eder. Aldatıcı cihaz önce gelen darbeyi biraz geciktirerek kopyalar, böylece radarın kapısı içinde kalır. Sonra gecikmeyi yavaş yavaş artırır; radar daha güçlü kopyayı gerçek yankı sanarak kapısını onun peşinden sürükler. Sonunda gerçek hedef kapının dışında kalır ve radar yanlış menzili izlemeye başlar. Bu yöntemin başarısı, kopyanın genliğinin gerçek yankıya göre ayarlanmasına ve gecikme hızının radarın takip döngüsünü şaşırtmamasına bağlıdır. Kapı çekme tamamlandığında radar ya sahte hedefi izler ya da izi tamamen kaybeder.`,
    },
    {
      id: 'ch04-s2',
      title: 'Velocity Gate ve Açı Aldatma',
      narration: `Radar yalnızca menzili değil, Doppler kaymasından hızı ve anten açısından yönü de ölçer. Velocity gate pull-off, hız kapısını yavaşça gerçek hedefin Doppler frekansından uzaklaştırarak sahte bir hız izlenimi oluşturur. Açı aldatmada ise kopya sinyalin fazı veya genliği değiştirilerek radarın yön hatası sıfır noktası kaydırılmaya çalışılır. Monopulse radar birden fazla kanaldan gelen sinyali karşılaştırdığı için basit genlik aldatmasına daha dirençlidir; ancak koherent ve fazı kontrol edilmiş kopyalar hâlâ zorluk çıkarabilir. Bütün bu tekniklerde ortak fikir aynıdır: radarın güvendiği ölçüm eksenini yanlış bir gerçeklikle beslemek. Şimdi hız kapısı ve açı hatası eğrisini birlikte görelim. Radar bu sapmayı fark ederse kapıyı kapatıp yeni arama başlatabilir.`,
    },
    {
      id: 'ch04-s3',
      title: 'DRFM: Sinyali Hatırlayan Cihaz',
      narration: `DRFM, sayısal radyo frekansı belleği demektir. Gelen radar darbesini anten ve alıcı üzerinden alır, aşağı frekansa indirir, yüksek hızlı bir analog-sayısal dönüştürücüyle örnekler ve belleğe yazar. İstenen gecikme ve frekans kaydırması sayısal ortamda uygulanır; ardından darbe yeniden oluşturulup radara geri gönderilir. Bu zincirin kritik özellikleri anlık bant genişliği, bit derinliği, gecikme süresi ve sahte sinyalin gerçek darbeyle faz tutarlılığıdır. Sekiz bitlik bir niceleme yaklaşık elli desibel sinyal-gürültü oranı verir. Gecikme çok küçükse kopya gerçek yankının hemen yanında belirir; gecikme büyüdükçe sahte hedef ekranda uzaklaşır. Aşağıda bu sürecin bloklarını canlı olarak izleyeceğiz. Sayısal gecikme çözünürlüğü, sahte hedefin menzil adımını belirler. Örnekleme hızı ise anlık bant genişliğini sınırlar.`,
    },
    {
      id: 'ch04-s4',
      title: 'Sahte Hedef Bulutları ve ECCM Yanıtı',
      narration: `DRFM yalnızca tek bir kopya üretmekle kalmaz; farklı gecikme ve frekanslarda birçok sahte hedef oluşturabilir. Radar ekranında gerçek hedefin çevresinde bir hayalet bulut belirir, takip algoritmaları hangisinin gerçek olduğunu ayırt etmekte zorlanır. Radarlar buna karşılık olarak darbe sıkıştırmalı kodlu dalga biçimleri, hızlı frekans atlama, darbe tekrarlama sıklığı çeşitlemesi ve öncü kenar takibi gibi yöntemler kullanır. Öncü kenar takibi, yankının en erken gelen kısmına kilitlenerek gecikmeli kopyaları dışarıda bırakmaya çalışır. Kodlu darbelerde ise kopyanın doğru korelasyon tepeciği üretmesi için radarın kodunu bilmesi gerekir. Aldatma ile koruma arasındaki yarış, tam olarak bu ayrıntılarda yaşanır; her yeni aldatma yöntemi karşısında yeni bir doğrulama katmanı doğar.`,
    },
  ],
  quiz: [
    {
      q: 'RGPO (Range Gate Pull-Off) saldırısında radarın menzil kapısı neden yanlış hedefe kayar?',
      options: [
        'Radarın anteni bozulduğu için hedefi hiç göremez',
        'Aldatıcı, radar darbesini geciktirilmiş ve genliği ayarlanmış kopyalarla tekrar tekrar üretir; kapı en güçlü yankıyı izleyerek kopyayla birlikte sürüklenir',
        'Karıştırıcı radarın güç kaynağını keser',
        'Radar hedefin RCS değerini yanlış hesaplar',
      ],
      answer: 1,
      explain: 'RGPO, radarın menzil kapısı takip döngüsünü hedefler. Kopya önce gerçek yankının yanında belirir, sonra gecikmesi kademeli artırılır; radar kopyayı izlemeye başlayınca gerçek hedef kapı dışında kalır.',
    },
    {
      q: 'N bitlik ideal bir DRFM niceleyicisinin sinyal-gürültü oranı (SQNR) yaklaşık olarak nasıl hesaplanır?',
      options: [
        'N dB',
        '3·N dB',
        '6,02·N + 1,76 dB',
        'N² dB',
      ],
      answer: 2,
      explain: 'Tam ölçekli sinüzoid için ideal niceleme SQNR değeri SQNR ≈ 6,02N + 1,76 dB olur. 8 bit için ≈ 49,9 dB, 10 bit için ≈ 62,0 dB. Her ek bit yaklaşık 6 dB dinamik aralık kazandırır.',
    },
  ],
};
