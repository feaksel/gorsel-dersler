export default {
  id: 8,
  number: '08',
  label: 'IŞIĞIN OTOYOLU',
  title: "Işığın Otoyolu",
  subtitle: 'Tam iç yansımadan erbiyum katkılı yükselteçlere, dalga boyu çoklamasından okyanus ötesi fiberlere.',
  accent: '#5fe3ff',
  accent2: '#8b7bff',
  lab: null,
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Işığı Hapseden Cam: TIR & NA',
      narration: `Fiber optik, aslında son derece basit bir fizik hilesine dayanır: Tam iç yansıma. Cam bir çekirdeği, ondan biraz daha düşük kırılma indisine sahip bir kılıf tabakasıyla sararsak, çekirdek içinde ilerleyen ışık kılıf sınırına geldiğinde kırılmadan tamamen geri yansır. Işık, kırılma indisi yüksek ortamdan düşük olana geçerken gelme açısı kritik açıyı aştığında bu gerçekleşir. Fiberin ışığı kabul edebileceği açı konisi ise sayısal açıklık, yani kısaca NA ile tanımlanır; kırılma indislerinin karelerinin farkının kareköküne eşittir. Işık camın içinde boşluktakinden yaklaşık üçte iki hızla, yani saniyede iki yüz bin kilometreyle ilerler. Bu, kilometre başına yalnızca beş mikrosaniyelik bir gecikme demektir.`,
    },
    {
      id: 'ch08-s2',
      title: 'Tek Mod, Çok Mod ve Dispersiyon',
      narration: `Fiberin iki temel ailesi vardır. Çok modlu fiberin elli mikronluk geniş çekirdeğinde ışık farklı açılarda ilerleyen birçok mod halinde yayılır; bu modlar farklı yollar katettiği için varış zamanları kayar ve darbe genişler. Kademeli kırılma indisi bu modal dispersiyonu azaltır. Çok modlu fiber, kısa mesafelerde ve veri merkezlerinde sekiz yüz elli nanometreli ucuz lazerlerle kullanılır. Tek modlu fiberin çekirdeği ise yalnızca dokuz mikron kadardır ve tek bir yol sunar; on üç yüz on ve bin beş yüz elli nanometre pencerelerinde onlarca kilometre boyunca taşır. Yine de kromatik dispersiyon ve kutuplama modu dispersiyonu darbeyi genişletir. Camın zayıflaması bin beş yüz elli nanometrede kilometrede yalnızca sıfır virgül iki desibeldir; yani ışık yüz kilometre sonra gücünün yaklaşık yüzde birine iner.`,
    },
    {
      id: 'ch08-s3',
      title: 'Lazer, Dedektör ve Coherent Işık',
      narration: `Basit bir fiber bağlantıda bitler lazeri açıp kapatarak ışık darbelerine dönüştürülür. Çıkışta bir fotodiyot, PIN ya da çığlı APD, fotonları elektrik akımına çevirir; bir transempedans kuvvetlendirici ve karar devresi yeniden bitleri üretir. Buna doğrudan algılama denir. Yüksek hızlarda ise ışığın yalnızca varlığını değil, genliğini, fazını ve polarizasyonunu da kullanırız. Eşevreli optik sistemde verici, iki polarizasyonda QAM sembolleri gönderir. Alıcı, yerel bir lazer osilatörüyle sinyali 90 derece karıştırıcıda girişime sokar, dengeli fotodiyotlarla I ve Q bileşenlerini ölçer ve yüksek hızlı sayısal sinyal işlemcisiyle taşıyıcının fazını, polarizasyon karışmasını ve dispersiyonu yazılımla geri çevirir. Işığın içinde bir yazılım radyosu çalışır.`,
    },
    {
      id: 'ch08-s4',
      title: 'EDFA & WDM: Tek Lifte Yüzlerce Nehir',
      narration: `Bir fiberde ışık zayıflar; onu her seferinde elektriğe çevirip yeniden güçlendirmek pahalıdır. Erbiyum katkılı fiber yükselteç, yani EDFA, bu sorunu optik dünyada çözer. Erbiyum iyonlarıyla katkılanmış kısa bir fiber parçası, dokuz yüz seksen veya bin dört yüz seksen nanometreli pompa lazerleriyle uyarılır; içeri giren bin beş yüz otuz ile bin beş yüz altmış beş nanometre arasındaki bütün sinyalleri elektrik dönüşümü olmadan güçlendirir. Bu geniş bant, dalga boyu bölmeli çoklamaya kapı açar: Aynı fibere farklı dalga boylarında seksen, yüz, hatta daha fazla bağımsız kanal bindirilir. Her kanal dört yüz gigabit taşırsa tek bir fiber çifti saniyede otuz terabitin üzerine çıkar. Yeniden yapılandırılabilir optik ekle-çıkar çoğullayıcılar, her dalga boyunu yol üzerinde ayrı ayrı yönlendirmemize izin verir.`,
    },
    {
      id: 'ch08-s5',
      title: 'PON & Denizaltı: Dünyayı Saran Cam',
      narration: `Fiber artık yalnızca omurgada değil, evlerimizin kapısında. Pasif optik ağlarda, merkezdeki optik hat terminali, güç gerektirmeyen pasif bölücülerle fiberi otuz iki ya da altmış dört aboneye paylaştırır. Aşağı yönde veriler tek bir dalga boyunda, tüm abonelere zaman bölmeli olarak yayınlanır; yukarı yönde aboneler kendi zaman dilimlerinde sırayla gönderir. GPON saniyede iki buçuk gigabit, XGS-PON ise on gigabit simetrik hız sunar. Kıtalar arasında ise denizaltı fiber kabloları yatar: Her yetmiş seksen kilometrede bir optik yükselteçlerle güçlendirilen kablolar, okyanus tabanında on binlerce kilometre uzanır ve uluslararası veri trafiğinin neredeyse tamamını taşır. Bir çapa darbesi ya da denizaltı heyelanı bir kabloyu kesebilir; bu yüzden ağlar yedekli rotalarla tasarlanır. Cam, bugün gezegenin sinir sistemidir.`,
    },
  ],
  quiz: [
    {
      q: 'Kırılma indisleri n₁ = 1,48 ve n₂ = 1,46 olan bir fiberin sayısal açıklığı (NA) yaklaşık nedir?',
      options: ['0,02', '0,20', '0,24', '0,98'],
      answer: 2,
      explain: 'NA = √(n₁² − n₂²) = √(1,48² − 1,46²) = √(2,1904 − 2,1316) = √0,0588 ≈ 0,242. Bu, hava ortamında kabul açısı sinüsünün ≈0,24 (yaklaşık 14°) olduğunu söyler.',
    },
    {
      q: '1550 nm’de 0,2 dB/km zayıflaması olan bir fiberde 100 km sonra sinyal gücü kaç dB azalır ve bu zayıflamayı optik alanda telafi eden eleman hangisidir?',
      options: [
        '20 dB; EDFA (erbiyum katkılı fiber yükselteç)',
        '2 dB; PIN fotodiyot',
        '0,2 dB; WDM splitter',
        '200 dB; Raman filtresi',
      ],
      answer: 0,
      explain: 'Toplam kayıp = 0,2 dB/km × 100 km = 20 dB (güç 100’de 1’ine iner). EDFA, 1530–1565 nm bandındaki sinyalleri O-E-O dönüşümü olmadan optik olarak güçlendirir.',
    },
  ],
};
