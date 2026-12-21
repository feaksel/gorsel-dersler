export default {
  id: 5,
  number: '05',
  label: 'MOSFET',
  title: 'MOSFET: Gerilimle Kontrol',
  subtitle: 'Yalıtılmış kapı, eşik gerilimi ve kare yasası: modern elektroniğin sessiz iş gücü.',
  accent: '#ff9a7a',
  accent2: '#ffcf5c',
  lab: 'transistor',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Alan Etkili Kapı: NMOS ve PMOS',
      narration: `MOSFET, metal-oksit-yarı iletken yapısının kısaltmasıdır; adı da yapısını anlatır. Kapı elektrodu, silikon dioksit yalıtkanıyla kanaldan ayrılmıştır; bu yüzden kapıdan neredeyse hiç doğru akım akmaz. NMOS'ta kaynak ve savak bölgeleri N tipidir; kapıya kaynağa göre eşik geriliminin üzerinde pozitif gerilim uygulandığında yalıtkanın altında elektron kanalı oluşur ve akım geçer. PMOS bunun tersidir: negatif kapı gerilimi boşluk kanalı açar. Eşik gerilimi tipik olarak bir ila iki volt civarındadır. Kapıyı gerilimle kontrol ettiğimiz için giriş direnci gigaohm mertebesine çıkar; MOSFET bu yüzden hem dijital hem güç elektroniğinin temelidir.`,
    },
    {
      id: 'ch05-s2',
      title: 'Eşik, Doyum ve Kare Yasası',
      narration: `NMOS'un transfer eğrisi eşik gerilimine kadar sıfırdır; eşik aşıldıktan sonra savak akımı, aşırı sürme geriliminin karesiyle artar. Doyum bölgesinde akım, bir bölü iki çarpı iletkenlik parametresi çarpı kapı-savak gerilimi eksi eşik geriliminin karesiyle verilir. İletkenlik parametresi iki miliamper bölü volt kare ve eşik bir virgül beş volt ise, kapıya iki virgül beş volt uygulamak bir voltluk aşırı sürme, yani bir miliamper savak akımı demektir. Savak direnci iki virgül iki kiloohm ve besleme on iki volt olduğunda savak gerilimi dokuz virgül sekiz volt kalır. Küçük sinyal iletkenliği gm, iletkenlik parametresi çarpı aşırı sürme gerilimine eşittir ve burada iki milisiemens'tir. Doyum ile triyot arasındaki sınırı gösteren eğri, Vds eşittir Vov denklemidir. Bu sınırın solunda MOSFET gerilim kontrollü bir direnç gibi davranır ve küçük Vds için kanal direnci yaklaşık bir bölü k çarpı Vov olur. Sağında ise akım artık Vds'ten neredeyse bağımsızdır; yalnız kanal boyu kısalması nedeniyle hafifçe artar. Analog yükselteçlerde transistörü doyumda tutmak, çıkıştan yüksek dirençli bir akım kaynağı görmek demektir. Anahtar olarak kullanırken ise Vgs'i eşiğin çok altına veya çok üstüne sürmek kayıpları küçük tutar. Kapı kapasitesini şarj etmek için gereken akım, anahtarlama hızını belirler.`,
    },
    {
      id: 'ch05-s3',
      title: 'MOSFET Anahtar ve CMOS İnverter',
      narration: `Dijital dünyada MOSFET bir anahtar olarak çalışır. NMOS'u alçak tarafta kullanırsak kapı gerilimi yükseldiğinde kanal açar; açık direnci elli miliohm olan bir MOSFET bir amper taşıdığında yalnızca elli milivolt düşer ve elli miliwat kaybeder. Bu yüzden güç dönüştürücülerde ve motor sürücülerinde MOSFET vazgeçilmezdir. CMOS invertörde ise üstte PMOS, altta NMOS bulunur; giriş düşükken PMOS iletir, yüksekken NMOS iletir ve statik durumda neredeyse hiç akım akmaz. Dinamik güç tüketimi, anahtarlama etkinliği çarpı yük kapasitesi çarpı besleme geriliminin karesi çarpı frekansla hesaplanır; on pikofarad, üç virgül üç volt, yüz megaherz ve yüzde yirmi etkinlikte bu iki virgül iki miliwatttır.`,
    },
    {
      id: 'ch05-s4',
      title: 'BJT mi MOSFET mi?',
      narration: `İki transistör ailesi de kazanç ve anahtarlama yapar; seçimi uygulama belirler. BJT akımla kontrol edilir, giriş direnci düşüktür, eşik ve iletkenlik eşleşmesi iyidir, düşük gürültülü analog ve akım aynaları için idealdir. MOSFET ise gerilimle kontrol edilir, giriş direnci çok yüksektir, hızlı anahtarlanır ve paralel bağlanması kolaydır; dijital devrelerin, PWM güç katlarının ve anahtarlamalı kaynakların bel kemiğidir. MOSFET'in kapı kapasitesi sürme devresi ister, eşik gerilimi sıcaklıkla düşer ve statik elektriğe duyarlıdır. Yüksek gerilimli güçte IGBT, çok yüksek frekansta ise galyum nitrür ve silisyum karbür MOSFET'ler öne çıkar.`,
    },
  ],
  quiz: [
    {
      q: 'İletkenlik parametresi k = 2 mA/V² ve eşik gerilimi Vth = 1,5 V olan NMOSun kapı gerilimi 2,5 V iken doyumdaki savak akımı kaçtır?',
      options: [
        '0,5 mA',
        '1,0 mA',
        '2,0 mA',
        '4,0 mA',
      ],
      answer: 1,
      explain: 'Aşırı sürme Vov = Vgs − Vth = 2,5 − 1,5 = 1,0 V. Doyumda Id = ½·k·Vov² = ½ · 2 mA/V² · (1 V)² = 1,0 mA. Aynı Vgs ile doyumda Vds ≥ Vov = 1 V olmalıdır.',
    },
    {
      q: 'CMOS invertörün statik güç tüketimi neden neredeyse sıfırdır?',
      options: [
        'Çünkü her iki transistör de sürekli doyumdadır.',
        'Çünkü giriş düşükken PMOS kesimde, giriş yüksekken NMOS kesimde kalır; beslemeden toprağa doğru akım yolu oluşmaz.',
        'Çünkü MOSFETlerin kapı kapasitesi yoktur.',
        'Çünkü çıkış her zaman toprağa bağlıdır.',
      ],
      answer: 1,
      explain: 'CMOS = tamamlayıcı MOS: mantıksal 0 veya 1 durumunda transistörlerden biri kesimdedir, dolayısıyla sürekli (statik) akım akmaz. Enerji yalnızca çıkış durum değiştirirken kapasitelerin şarj/deşarjı sırasında harcanır: P ≈ αCV²f.',
    },
  ],
};
