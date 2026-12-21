export default {
  id: 2,
  number: '02',
  label: 'GEÇİCİ HAL',
  title: 'Kapasitör ve İndüktör: Enerjinin Geçici Hâli',
  subtitle: 'Yük depoları ve manyetik alanlar: RC/RL zaman sabitleri, enerji ve frekansa bağlı empedans.',
  accent: '#ff826c',
  accent2: '#ffc857',
  lab: 'rc',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Kondansatör: Yük Deposu',
      narration: `Kondansatör, iki iletken plaka ve aralarındaki yalıtkan dielektrikten oluşur. Gerilim uyguladığınızda bir plakada pozitif, diğerinde eşit miktarda negatif yük birikir. Depolanan yük, kapasite ile gerilimin çarpımıdır: yüz mikrofaradlık bir kondansatör on altı volta şarj edilirse bir virgül altı milicoulomb yük toplar. Depolanan enerji ise bir bölü iki çarpı kapasite çarpı gerilimin karesidir; aynı örnekte on iki virgül sekiz milijoule. Dielektrik malzeme, plakalar arasındaki alanı zayıflatıp kapasiteyi artırır. Elektrolitik kondansatörlerin kutuplu olması boşuna değildir: ters gerilim dielektrik katmanı bozar. Kapasite plaka alanıyla doğru, plakalar arası uzaklıkla ters orantılıdır; dielektrik sabiti de kapasiteyi çarpar. Bu yüzden aynı hacimde daha ince dielektrik ve daha büyük yüzey alanı daha çok yük depolar. Kondansatörler gerilim sınırına ulaşınca dielektrik delinir ve kısa devre olur; elektrolitiklerde kutupları ters bağlamak da aynı sonu bozar. Seramik kondansatörler yüksek frekansta iyidir ama sıcaklık ve gerilimle kapasitelerini kaybedebilir. Doğru parçayı seçmek için yalnız kapasite değerine değil, dielektrik sınıfına ve gerilim payına da bakılır.`,
    },
    {
      id: 'ch02-s2',
      title: 'RC Devresi: Zaman Sabiti',
      narration: `Bir kondansatörü direnç üzerinden şarj edelim: gerilim aniden yükselmez, üstel bir eğriyle hedefe yaklaşır. R çarpı C çarpımına zaman sabiti denir ve eğrinin karakterini belirler. On kiloohm ile yüz mikrofarad bir saniyelik zaman sabiti verir. Bir zaman sabiti sonunda kondansatör kaynak geriliminin yüzde altmış üç virgül ikisine ulaşır; beş zaman sabiti sonra yüzde doksan dokuz virgül üçü aşılmıştır. Şarj akımı ise başlangıçta en büyüktür ve aynı hızla söner. Deşarj da aynı üstel yasayla olur; bu yüzden RC devreleri gecikme, filtre ve zamanlayıcı olarak her yerde karşımıza çıkar.`,
    },
    {
      id: 'ch02-s3',
      title: 'İndüktör ve RL: Akımın Ataleti',
      narration: `İndüktör, telin sarıldığı bobin ve çevresinde oluşan manyetik alandır. Üzerindeki gerilim, akımın değişim hızıyla doğru orantılıdır: on milihenrilik bir bobinin akımı saniyede bir amper artarsa on milivolt gerilim doğurur. Akım iki amperken bobinde depolanan enerji bir bölü iki çarpı L çarpı akımın karesi, yani yirmi milijoule olur. RL devresinde akım aniden yükselemez; yüz milihenri ve on ohm, on milisaniyelik zaman sabiti verir ve akım bir zaman sabiti sonra yüzde altmış üç virgül ikiye ulaşır. Bobinin akımını aniden kesmek yüksek gerilim üretir; bu yüzden röle ve motorlara paralel koruma diyodu koyarız.`,
    },
    {
      id: 'ch02-s4',
      title: 'Empedans ve RC Filtresi',
      narration: `Alternatif akımda kondansatör ve indüktör, frekansa bağlı direnç gösterir. Kondansatörün empedansı bir bölü iki pi frekans çarpı kapasitedir; yüz mikrofarad elli hertzde yaklaşık otuz iki ohm'dur. İndüktörünki ise iki pi frekans çarpı endüktanstır; on milihenri bir kilohertzde altmış üç ohm eder. Yani kondansatör yüksek frekansları kısa devreye yakın geçirir, indüktör ise yüksek frekanslara kapıyı kapatır. Bir kiloohm ve yüz nanofarad ile kurulan RC alçak geçiren filtrenin kesim frekansı bir bölü iki pi R C ile bin beş yüz doksan iki hertz çıkar. Kesim frekansında çıkış, girişin yüzde yetmişine, yani eksi üç desibele düşer.`,
    },
  ],
  quiz: [
    {
      q: 'On kiloohm ve yüz mikrofaradlık bir RC devresinde zaman sabiti ve kondansatör geriliminin kaynağın %63,2 sine ulaştığı süre nedir?',
      options: [
        '0,1 s ve 0,1 s',
        '1 s ve 1 s',
        '10 s ve 6,3 s',
        '1 s ve 5 s',
      ],
      answer: 1,
      explain: 'τ = R·C = 10.000 Ω · 100×10⁻⁶ F = 1 s. Şarj eğrisi V(t) = Vs(1 − e^(−t/τ)); t = τ = 1 s konduğunda 1 − e⁻¹ ≈ 0,632 olur. %99,3 e ulaşmak için yaklaşık 5τ = 5 s gerekir.',
    },
    {
      q: 'Bir kiloohm ve yüz nanofaradlık RC alçak geçiren filtrenin kesim frekansı yaklaşık kaçtır?',
      options: [
        '159 Hz',
        '1,59 kHz',
        '15,9 kHz',
        '159 kHz',
      ],
      answer: 1,
      explain: 'fc = 1 / (2πRC) = 1 / (2π · 1000 · 100×10⁻⁹) ≈ 1591,5 Hz, yani yaklaşık 1,59 kHz. Bu frekansta |H| = 1/√2 ≈ 0,707 (−3 dB) ve faz kayması −45° olur.',
    },
  ],
};
