export default {
  id: 4,
  number: '04',
  label: 'S-PARAMETRELERİ',
  title: 'S-Parametreleri ve Ağ Analizi',
  subtitle: 'Yüksek frekansta devreyi değil, yürüyen dalgaların saçılmasını ölçeriz.',
  accent: '#22d3ee',
  accent2: '#a78bfa',
  lab: 'vna',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'İki Kapılı Ağ ve S-Parametreleri',
      narration: `Alçak frekansta bir devreyi gerilim ve akım ölçerek karakterize ederiz. Yüksek frekansta ise açık veya kısa devre koşulları parazitik etkiler yüzünden güvenilmezdir; ayrıca gerilimi doğrudan ölçmek zordur. S-parametreleri bu sorunu çözer: her kapı elli ohm ile sonlandırılır ve kapılara gelen ile yansıyan güç dalgaları tanımlanır. S on bir, ikinci kapı uyumlu iken birinci kapıdan yansıyan dalganın gelen dalgaya oranıdır. S yirmi bir ise birinci kapıdan gelen dalganın ikinci kapıya ne kadarının geçtiğini verir. Bir iki kapılı ağın bütün davranışı iki çarpı iki bir S matrisiyle temsil edilir. Karşılıklı pasif ağlarda S on iki eşittir S yirmi bir; kayıpsız ağda ise S matrisi üniterdir.`,
    },
    {
      id: 'ch04-s2',
      title: 'dB, Kayıp, Kazanç ve 50 Ω Referansı',
      narration: `Desibel, iki güç oranının on tabanlı logaritmasının on katıdır. On desibel on kat güç, üç desibel yaklaşık iki kat güç, eksi yirmi desibel yüzde bir güç demektir. Gerilim veya akım oranları için yirmi logaritma kullanılır; elli ohm gibi sabit empedansta bu, güç oranıyla aynı sonucu verir. Bir filtrenin ekleme kaybı S yirmi birin desibel cinsinden negatif değeridir; örneğin eksi iki buçuk desibel, gücün yaklaşık yüzde elli altısının geçtiği anlamına gelir. Dönüş kaybı ise eksi yirmi log S on bir büyüklüğüdür; on sekiz desibel dönüş kaybı, yansıma katsayısı sıfır virgül yüz yirmi altı ve VSWR yaklaşık bir virgül iki dokuz demektir. S yirmi birin fazı da grup gecikmesi hesaplamak için kullanılır.`,
    },
    {
      id: 'ch04-s3',
      title: 'VNA Mimarisi ve SOLT Kalibrasyonu',
      narration: `Vektör ağ analizörü, bir sinyal kaynağı, yönlü kuplörler ve alıcı kanallarıyla gelen ve yansıyan dalgaların karmaşık oranını ölçer. Ölçümün doğru olması için kablo, konektör ve cihaz içi hataların düzeltilmesi gerekir. Bu hatalar yönlülük, kaynak uyumsuzluğu, yansıma izleme, izolasyon, yük uyumsuzluğu ve iletim izleme terimleriyle modellenir. Tek kapılı kalibrasyonda açık, kısa devre ve yük standardı kullanılır; iki kapılı ölçümde buna thru eklenir ve bu yönteme kısaca SOLT denir. Kalibrasyon sonrası ölçüm düzlemi konektör yüzüne taşınır. Elektronik kalibrasyon modülleri bu adımları saniyeler içinde tekrarlanabilir biçimde yapar. Ölçüm öncesi kablo ve adaptörlerin sağlamlığı, süpürme süresi ve kaynak gücü kontrol edilir; kalibrasyon standartlarının yıpranmamış olması sonucun tekrarlanabilirliğini belirler.`,
    },
    {
      id: 'ch04-s4',
      title: 'Ölçüm Hataları, Fixture ve De-embedding',
      narration: `Ölçüm hatalarının büyük kısmı kalibrasyon düzleminden sonra devreye giren test kabloları, adaptörler ve fikstürlerden kaynaklanır. Bir metre koaksiyel kablo, sinyale yaklaşık beş nanosaniye gecikme ve frekansla artan faz kayması ekler; bu da Smith chart üzerinde noktayı döndürür. TRL kalibrasyonu thru, reflect ve line standartlarıyla fikstür düzlemine kadar kalibre etmeyi sağlar. Zaman alanı geçitleme, kablodaki yansımaları istenen bölgeden ayırmak için kullanılır. De-embedding yöntemleri ise fikstürün etkisini matematiksel olarak çıkarır. Anten ölçerken kablo dış yüzeyindeki akımı bastırmak için ferrit boğumlar veya balun kullanılır. Her ölçümün belirsizlik bütçesi ve referans düzlemi açıkça raporlanmalıdır. Fikstürü de-embed etmek için bazen aynı yapıda boş bir test yapısı üretilip ölçülür; böylece parazitik kapasite ve endüktans çıkarılır.`,
    },
  ],
  quiz: [
    {
      q: 'S11 = −16 dB ölçülen bir yükün yansıma katsayısı büyüklüğü ve VSWR’si yaklaşık nedir?',
      options: ['0,025 ve 1,05', '0,158 ve 1,38', '0,40 ve 2,33', '0,84 ve 11,4'],
      answer: 1,
      explain: '|S11| = 10^(−16/20) = 0,1585. VSWR = (1 + 0,1585)/(1 − 0,1585) ≈ 1,377. Dönüş kaybı 16 dB olduğundan yansıyan güç gelen gücün %2,5’i kadardır.',
    },
    {
      q: 'SOLT kalibrasyonunda “L” hangi standardı temsil eder?',
      options: ['Line (hat)', 'Load (yük)', 'Loss (kayıp)', 'Loop (döngü)'],
      answer: 1,
      explain: 'SOLT: Open (açık devre), Short (kısa devre), Load (50 Ω uyumlu yük) ve Thru (doğrudan geçiş). İlk üçü tek kapılı yansıma kalibrasyonunu, Thru ise iki kapılı iletim kalibrasyonunu tamamlar.',
    },
  ],
};
