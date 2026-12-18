export default {
  id: 1,
  number: '01',
  label: 'KAYNAK & KUPLAJ',
  title: 'EMI Kaynakları ve Kuplaj Yolları',
  subtitle: 'Gürültü hangi kaynaktan doğar ve kurbana hangi yolla ulaşır? İletim, ışıma, kapasitif ve endüktif kuplaj, ortak ve diferansiyel mod.',
  accent: '#ff7a59',
  accent2: '#ffd166',
  lab: 'modes',
  labLabel: 'Common/Differential Mode Ayırt Edici',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'İletim mi, Işıma mı?',
      narration: `Gürültü kurban cihaza iki temel yoldan ulaşır. İletim, gürültünün iletkenler üzerinden, kablolar ve güç hatları boyunca taşınmasıdır; genellikle yüz elli kilohertz ile otuz megahertz arasında ölçülür. Işıma ise enerjinin elektromanyetik dalga olarak havada ilerlemesidir ve otuz megahertzden sonra baskın hale gelir. Bu otuz megahertz sınırı bir fizik yasası değil, ölçüm standardı kolaylığıdır; aslında her iletken biraz da anten gibi davranır. Bir metrelik kablo yüz megahertzde dalga boyunun üçte birine yaklaşır ve çok verimli ışıyabilir. Bu yüzden kablo, çoğu üründe en güçlü emisyon antenidir. Bir cihazın aynı gürültüsü, kabloya bindiğinde iletim, kablodan havaya sıçradığında ışıma olarak karşımıza çıkar; ayrım ölçüm düzeneğine göre değişir.`,
    },
    {
      id: 'ch01-s2',
      title: 'Anahtarlama: Gürültünün Motoru',
      narration: `Modern elektroniğin en yaygın gürültü kaynağı anahtarlamalı devrelerdir. Bir transistör gerilimi hızla değiştirdiğinde yüksek dv/dt, akımı hızla kestiğinde ise yüksek di/dt üretir. Dikdörtgen bir anahtarlama dalgasının spektrumu, temel frekanstan başlayıp yüzlerce megahertze uzanan harmoniklerden oluşur. Kenar süresi kısaldıkça spektrumun köşe frekansı yükselir ve daha yüksek frekanslara daha çok enerji taşınır. GaN ve SiC gibi geniş bant aralıklı yarı iletkenler anahtarlamayı hızlandırır; verimi artırırken yüz megahertz üzerindeki emisyon riskini de büyütür. Ayrıca her anahtarlama halkasındaki parazitik endüktans ve kapasite, çınlamaya ve ek ışımaya yol açar.`,
    },
    {
      id: 'ch01-s3',
      title: 'Kapasitif Kuplaj: Elektrik Alanı',
      narration: `Yan yana duran iki iletken arasında her zaman bir kapasite vardır. Kapasite, plakaların alanıyla doğru, aralarındaki mesafeyle ters orantılıdır: C eşittir epsilon çarpı A bölü d. Gürültülü bir düğüm gerilim değiştirdiğinde, bu kapasite üzerinden komşu devreye bir yer değiştirme akımı akıtır: i eşittir iki pi frekans çarpı C çarpı V. Yani frekans iki katına çıkarsa kuplaj akımı da iki katına çıkar. Kapasitif kuplaj yüksek empedanslı düğümlerde daha güçlüdür. Başlıca çareler mesafeyi artırmak, gerilim değişim hızını sınırlamak, yüzey alanını küçültmek ve gürültülü düğümle kurban arasına topraklanmış bir ekran koymaktır. Ekranı gürültülü düğüme değil, alıcı tarafa ya da toprağa bağlamak kapasitif kuplajı yansıma yoluyla büyük ölçüde keser; toprak dönüşü kısa tutulmazsa ekranın kendisi gürültü kaynağına dönüşür.`,
    },
    {
      id: 'ch01-s4',
      title: 'Endüktif Kuplaj: Manyetik Alan',
      narration: `Değişen bir akım, çevresinde değişen bir manyetik alan oluşturur ve bu alan yakındaki bir halkada gerilim endükler. Endüklenen gerilim, karşılıklı endüktans M ile akımın değişim hızının çarpımına eşittir: V eşittir eksi M çarpı di bölü dt. Bu yüzden endüktif kuplaj yüksek akım ve düşük empedanslı kaynaklarda öne çıkar; şebeke transformatörleri, motor kabloları ve anahtarlama döngüleri tipik kaynaklardır. Güçlü yönü kaynak akımının değişim hızı, kurban ise halkanın alanıdır. Çare, gürültü kaynağından uzaklaşmak, halkaları küçültmek, iletkenleri burgmak ve manyetik alana dik yönlendirmektir. Zırhlı kablo manyetik alana düşük frekansta sınırlı koruma sağlar; asıl çözüm geometridir.`,
    },
    {
      id: 'ch01-s5',
      title: 'Ortak Mod ve Diferansiyel Mod',
      narration: `Bir kablodaki gürültüyü iki bileşene ayırırız. Diferansiyel mod akım, gidiş iletkeninden çıkar ve dönüş iletkeninden geri döner; iki iletkenin manyetik alanları büyük ölçüde birbirini götürür. Ortak mod akım ise tüm iletkenlerden aynı yönde akar ve şasi ya da toprak üzerinden geri döner. Bu ayrım kritiktir: diferansiyel mod akım küçük bir halka oluştururken, ortak mod akım kablonun tamamını tek kollu bir anten gibi kullanır. Sahada birkaç mikroamperlik ortak mod akımı, sınıf B ışıma limitlerini aşmaya yetebilir. Bu yüzden teşhisin ilk adımı, gürültünün hangi modda olduğunu ölçmektir; filtre ve ferrit seçimi de bu moda göre yapılır. Bir kablodan geçen ortak mod akımını ölçmek için akım pensi kullanılır; akımın yönü ve büyüklüğü, filtre ve ferrit seçimini doğrudan belirler.`,
    },
  ],
  quiz: [
    {
      q: 'Kapasitif kuplajla ilgili aşağıdaki ifadelerden hangisi doğrudur?',
      options: [
        'Kuplaj akımı frekansla ters orantılıdır',
        'Kuplaj akımı frekans ve gerilim değişim hızıyla artar',
        'Yalnızca yüksek akımlı devrelerde görülür',
        'İletkenler arasındaki mesafe arttıkça kuplaj artar',
      ],
      answer: 1,
      explain: 'i = 2πfCV ilişkisi nedeniyle kapasitif kuplaj akımı frekansla doğru orantılıdır; gerilim değişim hızı arttıkça ve mesafe azaldıkça (C büyüdükçe) artar.',
    },
    {
      q: 'Bir kablodan geçen ortak mod (common-mode) akımı neden diferansiyel mod akımından daha tehlikelidir?',
      options: [
        'Daha yüksek frekanslı olduğu için',
        'Tüm iletkenlerden aynı yönde akıp kablonun tamamını anten gibi kullandığı için',
        'Yalnızca doğru akımda görüldüğü için',
        'Toprak iletkenini hiç kullanmadığı için',
      ],
      answer: 1,
      explain: 'Diferansiyel mod akımın manyetik alanı gidiş-dönüş iletkenlerinde büyük ölçüde sönümlenir. Ortak mod akım ise bütün iletkenlerden aynı yönde akarak kabloyu etkin bir monopole antene dönüştürür; birkaç µA bile ışıma limitlerini aşabilir.',
    },
  ],
};
