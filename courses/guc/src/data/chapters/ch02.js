export default {
  id: 2,
  number: '02',
  label: 'AC → DC',
  title: 'Doğrultucular ve Güç Faktörü',
  subtitle: 'Diyottan PFC’ye: şebeke gerilimini DC bara çevirirken güç faktörünü ve harmonikleri evcilleştirmek.',
  accent: '#ffd166',
  accent2: '#ff7a4d',
  lab: null,
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Yarım Dalga ve Tam Dalga',
      narration: 'Şebeke gerilimi sinüzoidaldir; yük ise çoğu zaman DC ister. İlk adım doğrultmadır. Tek diyotlu yarım dalga doğrultucu, sinyalin yalnızca pozitif yarısını geçirir; ortalama çıkış, tepe geriliminin yaklaşık yüzde otuz ikisine, yani pi bölü ikiye eşittir. İki diyotlu orta uçlu ve dört diyotlu köprü devreleri ise her iki yarıyı da yüke aktarır; ortalama çıkış tepe geriliminin iki bölü pi katı, yaklaşık yüzde altmış üç virgül yedisidir. 230 voltluk şebekenin tepe değeri 325 volttur; tam dalga ortalaması yaklaşık 207 volt eder. Dalgalanma frekansı yarım dalgada 50, tam dalgada 100 hertze çıkar. Köprüde daima iki diyot iletimdedir; doğrultulan gerilim doğru yönlüdür. Bu yüzden doğrultucu seçimi yalnızca gerilime değil, dalgalanma frekansına da bakar.',
    },
    {
      id: 'ch02-s2',
      title: 'Köprü Doğrultucu ve Kapasitör Filtresi',
      narration: 'Doğrultucunun ardından büyük bir bara kondansatörü gelir. Kondansatör, tepe gerilime yakın bir DC tutar; yalnızca şebeke anlık gerilimi kondansatörü aştığında diyotlar kısa bir süre iletime girer. Bu yüzden şebekeden çekilen akım dar, yüksek tepeli darbelerden oluşur; tepe akım faktörü yükselir. Dalgalanma gerilimi, yük akımının frekans ile kapasite çarpımına bölümüyle yaklaşık olarak bulunur. Örneğin 100 hertz dalgalanma frekansında 1,7 amper yük akımı ve 470 mikrofarad kondansatörle tepe-tepe dalgalanma yaklaşık 36 volt, yani 300 voltun yüzde on ikisi kadar olur. Açılışta boş kondansatör neredeyse kısa devre gibidir; ani akımı sınırlamak için NTC termistör veya röleli ön direnç kullanılır. Kondansatör seçimi, dalgalanma, tepe akım ve ömür arasında bir dengedir.',
    },
    {
      id: 'ch02-s3',
      title: 'Güç Faktörü ve Harmonik Bozulma',
      narration: 'Şebekeden çekilen akım sinüzoidal ve gerilimle aynı fazdaysa güç faktörü birdir. Kapasitörlü doğrultucuda ise akım kısa darbeler halinde aktığı için hem gerilimle faz kayması hem de ciddi harmonik bozulma vardır. Güç faktörü, aktif gücün görünen güce oranıdır; dalga şekli bozulduğunda akımın toplam harmonik bozulması yükselir ve aynı aktif güç için daha büyük akım çekilir. Örneğin 500 watlık bir yük, sıfır virgül altmış güç faktörüyle 833 voltamper görünür güç ister; 230 voltta akım 3,6 ampere çıkar. Güç faktörü bir olan aynı yükte akım 2,2 amperdir. Fazladan akım kablolarda ve transformatörde ek kayıp, gerilim düşümü ve harmonik kirlilik demektir. Harmonik akımlar ayrıca nötr iletkeni ve transformatörü gereksiz yere ısıtır.',
    },
    {
      id: 'ch02-s4',
      title: 'Aktif PFC: Akımı Şebekeye Benzetmek',
      narration: 'Pasif çözümler büyük endüktörlerle harmonikleri bir miktar yumuşatır, ama modern standartlar daha fazlasını ister. Aktif güç faktörü düzeltici, köprüden çıkan doğrultulmuş sinüsü bir boost dönüştürücüyle yükseltirken akımı gerilimle aynı şekle zorlar. Denetleyici, 400 voltluk DC bara gerilimini referansla karşılaştırır; hata yükseltecinin çıkışı, doğrultulmuş şebeke geriliminin dalga şekliyle çarpılarak akım referansı üretilir. Böylece şebeke akımı sinüsü taklit eder; güç faktörü yüzde 99’un üzerine, akım bozulması yüzde 5’in altına iner. Sürekli iletim, kritik iletim ve interleaved topolojiler vardır; SiC tabanlı köprüsüz totem direği PFC yüksek verim için tercih edilir. PFC, şebeke kalitesini yükseltirken dönüştürücüye bir kontrol döngüsü daha ekler.',
    },
  ],
  quiz: [
    {
      q: '230 V efektif (RMS) sinüzoidal şebekeyi besleyen ideal bir tam dalga köprü doğrultucunun ortalama çıkış gerilimi yaklaşık kaç volttur?',
      options: [
        '≈ 103 V (V_m / π)',
        '≈ 207 V (2·V_m / π)',
        '≈ 230 V (V_rms)',
        '≈ 325 V (V_m)',
      ],
      answer: 1,
      explain: 'Tepe gerilim V_m = 230 × √2 ≈ 325 V’tur. Tam dalga doğrultmanın ortalaması 2·V_m/π = 2 × 325 / 3,1416 ≈ 207 V olur. 103 V yarım dalga ortalamasıdır; 325 V ise kapasitörlü durumda ulaşılan tepe değerdir.',
    },
    {
      q: '500 W aktif güç çeken bir yükün güç faktörü 0,6 ise şebekeden çekilen görünür güç ve 230 V’taki akım ne kadardır?',
      options: [
        'S = 300 VA, I ≈ 1,3 A',
        'S = 500 VA, I ≈ 2,2 A',
        'S ≈ 833 VA, I ≈ 3,6 A',
        'S ≈ 1500 VA, I ≈ 6,5 A',
      ],
      answer: 2,
      explain: 'Görünür güç S = P / PF = 500 / 0,6 ≈ 833 VA’dır. Akım I = S / V = 833 / 230 ≈ 3,6 A olur. Güç faktörü 1 olsaydı akım 500 / 230 ≈ 2,2 A kalırdı; aradaki fark kayıp ve harmonik kirlilik olarak sisteme yüklenir.',
    },
  ],
};
