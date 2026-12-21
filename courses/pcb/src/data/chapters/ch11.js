export default {
  id: 11,
  number: '11',
  label: 'BRING-UP',
  title: 'Bring-up ve Test',
  subtitle: 'Kart fabrikadan geldi: şimdi sıra onu güvenle uyandırmakta. Akım sınırlı ilk enerjiden osiloskopa, arıza avından doğrulamaya.',
  accent: '#5ad7e8',
  accent2: '#a3e635',
  lab: 'bringup',
  labLabel: 'Bring-up Test Sırası',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'İlk Enerji: Akım Sınırlı Başlat',
      narration: `Yeni gelen bir kartı ilk kez enerjilendirmek, bir binanın elektrik şalterini ilk kez kaldırmak gibidir: önce kısa devre var mı diye bakılır. Kart güç kaynağına bağlanmadan önce gözle muayene yapılır; lehim köprüsü, eksik bileşen, ters takılmış polarite aranır. Ardından her güç rayının toprağa karşı direnci ölçülür; kısa devre yoksa beklenen direnç onlarca ohm veya daha yüksek olur. İlk enerji mutlaka akım sınırlı tezgâh kaynağıyla verilir: gerilim doğru ayarlanır, akım sınırı beklenen boşta akımın biraz üzerine konur. Sınır devreye girer ve gerilim çökerse kaynak durdurulur; böylece bir kısa devre kartı yakmadan fark edilir. Raylar sırayla, en düşük gerilimden başlanarak yükseltilir.`,
    },
    {
      id: 'ch11-s2',
      title: 'Test Noktaları ve Ölçüm',
      narration: `İyi tasarlanmış bir kart, kendini ölçmeye hazır teslim eder. Kritik güç raylarına, saat çıkışlarına ve veri yollarına test noktaları, yani TP pedleri yerleştirilir; bunlar probun güvenle temas edebileceği, silkscreen ile işaretlenmiş bakır noktalardır. Ölçüm sırasında osiloskop probunun uzun toprak timsahı yerine yaylı toprak ucu kullanmak, yüksek frekanslı ringingi ve yanlış okumaları önler. Ray dalgalanması ölçülürken prob doğrudan kondansatör pedlerine, bant genişliği yeterli ve AC kuplajlı konumda bağlanır. Diferansiyel sinyaller ise tek uçlu probla değil diferansiyel probla ölçülür; aksi hâlde ortak mod gürültüsü ölçümü bozar. Ölçüm sonuçları beklenen tolerans bantlarıyla karşılaştırılarak kayda geçirilir. Kaydedilen her ölçüm, bir sonraki revizyon için referans verisi olur.`,
    },
    {
      id: 'ch11-s3',
      title: 'Arıza Avı: Şema, Direnç, Termal',
      narration: `Bring-up her zaman planlandığı gibi gitmez; asıl mühendislik arıza çıktığında başlar. İlk adım göz ve koku duyusudur: yanık bileşen, şişmiş kondansatör, kararmış iz. Ardından kart enerjisizken diyot kademesinde direnç ölçümü yapılır; toprağa çok düşük direnç gösteren ray, kısa devrenin hangi hatta olduğunu söyler. Kısa devreyi bulmanın pratik yolu, besleme rayına sınırlı akım verip gerilim düşümünü takip etmek veya termal kamera ile ısınan bileşeni görmektir. Bazen arızalı bölgeyi ayırmak için ikiye bölme yöntemi kullanılır: kondansatörlerden biri sökülür, kısa devre kaybolursa suçlu bulunmuştur. Şema, netlist ve kart üzerindeki test noktaları bu avın haritasıdır. Sabırlı ve sistematik ilerlemek, rastgele parça değiştirmekten çok daha hızlı sonuç verir.`,
    },
    {
      id: 'ch11-s4',
      title: 'Hata Kaydı ve Doğrulama',
      narration: `Bir kartı uyandırmak kadar, o gün olanları kaydetmek de önemlidir. Hangi kart seri numarasıyla, hangi yazılım sürümüyle, hangi ölçüm değerleriyle test edildi; hangi rayların gerilimi, hangi saatlerin frekansı ve jitter'ı ölçüldü? Bunlar bir bring-up kaydına yazılır. Karşılaşılan her arıza, kök nedeni ve uygulanan düzeltme belgelenir; bir sonraki revizyonda aynı tasarım hatasının tekrarlanmaması için geri bildirim dosyasına eklenir. Gerekli durumlarda sıcak hava istasyonuyla bileşen değişimi, tel yaması veya pad onarımı yapılır. Tüm testler geçtiğinde kart artık bir prototip değil, doğrulanmış bir tasarımdır. İyi bir bring-up, yalnızca kartı değil, tasarım sürecini de olgunlaştırır. Böylece sıradaki kart daha ilk enerjide daha az sürprizle karşılaşır.`,
    },
  ],
  quiz: [
    {
      q: 'Yeni gelen bir kartı ilk enerjilendirmede tezgâh güç kaynağında akım sınırı neden ayarlanır?',
      options: [
        'Kartın daha hızlı açılmasını sağlamak için',
        'Olası bir kısa devrede akımı güvenli bir değerde tutup kartın ve bileşenlerin yanmasını önlemek için',
        'Ölçüm probunun doğru okuma yapması için',
        'Gerilim dalgalanmasını tamamen sıfırlamak için',
      ],
      answer: 1,
      explain: 'Akım sınırı, kısa devre veya ters polarite durumunda güç kaynağının yalnızca küçük bir akım vermesini sağlar; gerilim çökerse ya da sınır devreye girerse enerji kesilerek kart korunur.',
    },
    {
      q: 'Yüksek frekanslı ray dalgalanmasını (ripple) osiloskopla ölçerken doğru yaklaşım hangisidir?',
      options: [
        'Uzun toprak timsahı kablosuyla, DC kuplajda ve dar bantta ölçmek',
        'Yaylı toprak ucu veya kısa toprak bağlantısıyla, kondansatör pedlerine doğrudan, uygun bant genişliğinde ve AC kuplajda ölçmek',
        'Kartı kapatıp toprak düzleminden rastgele bir noktaya probu dokundurmak',
        'Yalnızca multimetreyle ölçmek',
      ],
      answer: 1,
      explain: 'Uzun toprak teli endüktans ekleyip sahte ringing üretir. Yaylı toprak ucu, doğrudan ped teması, AC kuplaj ve yeterli bant genişliği gerçek dalgalanmayı görmeyi sağlar.',
    },
  ],
};
