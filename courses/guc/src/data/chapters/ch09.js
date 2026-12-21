export default {
  id: 9,
  number: '09',
  label: 'ŞEBEKE',
  title: 'Şebeke Bağlantılı İnverterler',
  subtitle: 'Şebekeye güvenle bağlanmak: PLL ile kilitlenmek, aktif-reaktif gücü yönetmek, ada moduna hazır olmak.',
  accent: '#ffb347',
  accent2: '#38bdf8',
  lab: 'grid',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Şebeke Senkronizasyonu ve PLL',
      narration: 'Şebekeye bağlı bir inverter, akımını şebeke gerilimiyle doğru açıda enjekte etmek zorundadır; bunun için önce şebekenin faz açısını kusursuz izlemelidir. En yaygın yöntem, senkron referans çerçeveli faz kilitlemeli döngüdür. Üç faz gerilim önce Clarke ve Park dönüşümüyle şebeke frekansında dönen bir çerçeveye taşınır; kilitliyken Q ekseni gerilimi sıfır, D ekseni gerilimi ise tepe gerilimine eşit olur. Q gerilimi bir PI denetleyicide sıfıra sürülür; denetleyicinin çıkışı açısal hızı, onun integrali ise şebeke açısını verir. Döngü filtresi harmonikleri ve gerilim düşmelerindeki sıçramaları yumuşatır. Doğru kilit, güvenli ve düşük harmonikli enjeksiyonun ilk şartıdır. Şebeke harmonikleri ve dengesizlikleri PLL’in tasarımını doğrudan etkiler.',
    },
    {
      id: 'ch09-s2',
      title: 'Aktif ve Reaktif Güç Kontrolü',
      narration: 'Şebeke açısı kilitlendiğinde güç denetimi şaşırtıcı biçimde basitleşir. D ekseni gerilimi tepe değere, Q ekseni gerilimi sıfıra eşitken aktif güç D ekseni akımıyla, reaktif güç ise Q ekseni akımıyla orantılı olur: aktif güç bir buçuk çarp D gerilimi çarp D akımı, reaktif güç ise eksi bir buçuk çarp D gerilimi çarp Q akımıdır. Akım referansları dışarıdan gelen aktif ve reaktif güç komutlarından hesaplanır; içeride hızlı akım halkası bu referansları takip eder. Ancak akım vektörünün büyüklüğü anahtarların ve endüktörün izin verdiği daire içinde kalmalıdır; bu yüzden referanslar önceliklendirilir ve sınırlandırılır. Dominant aktif güç kontrolünde Q akımı sıfır, reaktif destek modunda ise belirli bir Q akımı verilir. Akım sınırı, şebeke arızasında inverteri ve yarı iletkenleri korur.',
    },
    {
      id: 'ch09-s3',
      title: 'LCL Filtre, THD ve Şebeke Kodları',
      narration: 'PWM gerilimi yüksek frekanslı anahtarlama harmonikleri taşır; şebekeye doğrudan verilirse hem kayıp hem de elektromanyetik kirlilik doğar. LCL filtresi, inverter tarafındaki L1 endüktansı, şebeke tarafındaki L2 endüktansı ve aralarındaki paralel C kondansatöründen oluşur; iki endüktör ve kondansatör üçüncü dereceden bir alçak geçiren filtre yapar. Rezonans frekansı, L1 artı L2 bölü L1 çarp L2 çarp C oranının kareköküyle bulunur ve anahtarlama frekansının altında, şebeke frekansının çok üzerinde seçilir. Pasif veya aktif sönümleme rezonansı bastırır. IEEE 519 ve IEC 61727 gibi standartlar akım harmoniklerini ve güç faktörünü sınırlar; tipik şebeke akımı toplam harmonik bozulması yüzde beşin altında tutulur. Şebeke kodu ayrıca arıza sırasında devrede kalma davranışını tanımlar. Şebeke kodu, yalnızca harmonikleri değil, arıza anındaki davranışı da belirler.',
    },
    {
      id: 'ch09-s4',
      title: 'Ada Modu, Şebeke Desteği ve Depolama',
      narration: 'Şebeke bağlantılı inverter yalnızca akım kaynağı gibi davranırsa, şebeke koptuğunda gerilimi ve frekansı kimse sağlamaz; bu yüzden ada modu algılama zorunludur. Pasif yöntemler aşırı veya düşük gerilim ile frekansı izler; aktif yöntemler ise küçük bozuntular enjekte ederek adayı ayırt eder. Bataryalı bir depolama inverteri şebeke varken gerilim kaynağı olarak da çalışabilir; buna grid-forming denir ve şebekeye atalet, frekans-watt ve volt-var desteği sunar. Büyük güneş santralleri ve veri merkezleri gibi ölçeklerde HVDC bağlantıları tristör veya IGBT vanalarıyla gigawattlara ulaşır. AC toplama sistemlerinde harmonik ve kararlılık yönetimi öne çıkar. Böylece inverter, şebekenin pasif izleyicisi olmaktan çıkıp aktif destekçisine dönüşür.',
    },
  ],
  quiz: [
    {
      q: 'Senkron referans çerçeveli bir PLL kilitliyken d−q eksen gerilimleri için hangisi doğrudur?',
      options: [
        'v_d = 0 ve v_q = tepe gerilim; PI denetleyici v_d’yi sıfıra sürer.',
        'v_q = 0 ve v_d = tepe gerilim; PI denetleyici v_q’yı sıfıra sürer.',
        'v_d ve v_q her zaman sıfırdır.',
        'v_d = v_q = tepe gerilim / √2 olur.',
      ],
      answer: 1,
      explain: 'Park dönüşümü gerilim vektörünü şebeke açısıyla dönen çerçeveye taşır. Açı doğruysa vektör tamamen D eksenine düşer: v_q = 0, v_d = V_tepe. PI denetleyici v_q hatasını sıfıra sürerek açısal hızı ve açıyı ayarlar; böylece faz kilitlenir.',
    },
    {
      q: 'Şebeke geriliminin d ekseni tepe değeri 325 V ve enjekte edilen d ekseni akımı 20,5 A ise aktif güç yaklaşık kaç watt olur?',
      options: [
        '≈ 3,3 kW',
        '≈ 6,7 kW',
        '≈ 10 kW',
        '≈ 13,3 kW',
      ],
      answer: 2,
      explain: 'P = (3/2)·(v_d·i_d + v_q·i_q) ve kilitliyken v_q = 0 olduğundan P = 1,5 × 325 × 20,5 ≈ 9.994 W, yani yaklaşık 10 kW olur. 10 kW / 230 V şebekede hat akımı ≈ 25 A tepe (≈ 17,7 A RMS) mertebesindedir. Reaktif güç ise Q = −(3/2)·v_d·i_q ile q ekseni akımından gelir.',
    },
  ],
};
