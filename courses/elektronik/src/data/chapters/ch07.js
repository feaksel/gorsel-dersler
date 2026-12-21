export default {
  id: 7,
  number: '07',
  label: 'GERİ BESLEME',
  title: 'Geri Besleme ve Kararlılık',
  subtitle: 'Çıktının bir kısmını girişe geri vermek: kazancı dizginleyip bant genişliğini, doğrusallığı ve empedansları kazanmak.',
  accent: '#ffa15c',
  accent2: '#ffd980',
  lab: 'opamp',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Negatif Geri Besleme: İlaç Gibi',
      narration: `Negatif geri besleme, çıkıştan ölçülen bir kısmı girişten çıkarır; böylece devre kendi hatasını düzeltir. Açık çevrim kazancı A ve geri besleme oranı beta ise kapalı çevrim kazancı A bölü bir artı A beta olur. Payda birden çok büyükse kazanç neredeyse yalnızca beta'ya, yani dış dirençlerin oranına bağlı kalır. Açık çevrim kazancı yüz bin ve beta yüzde bir ise kapalı çevrim kazancı yaklaşık yüz olur; kazanç hatası binde bir civarındadır. Döngü kazancı A beta büyüdükçe transistörün sıcaklıkla değişen parametreleri, üretim toleransları ve bozulma bastırılır. Bedeli ise kazançtan feragat etmektir; mühendislik bu takası bilinçli yapar.`,
    },
    {
      id: 'ch07-s2',
      title: 'Bant Genişliği ve Empedanslar',
      narration: `Geri besleme kazancı düşürürken bant genişliğini hemen hemen aynı oranda açar. Açık çevrim kazancı yüz desibel ve ilk kutup on hertz olan bir yükselteci düşünelim; kazanç-bant çarpımı yaklaşık bir megahertz'tir. Kazancı yüze indirirsek kapalı çevrim bant genişliği on kilohertze çıkar. Aynı döngü kazancı bozulmayı, gürültüyü ve besleme dalgalanmasının etkisini de bastırır. Empedanslarda ise seri geri besleme giriş direncini bir artı A beta kat büyütür, paralel geri besleme küçültür; çıkıştan gerilim örnekleyen düzen çıkış direncini aynı oranda düşürür. İdeal op-amp devrelerinin yüksek giriş, sıfıra yakın çıkış direnci bu geri besleme mimarisinden doğar. Geri besleme, doğrusal olmayan transistör eğrisini düzleştirirken harmonik bozulmayı da döngü kazancı kadar azaltır. Ancak bunun bedeli, açık çevrimdeki çok yüksek kazancı kullanmayı bırakmaktır; kapalı çevrim kazancı artık yalnız geri besleme ağıyla belirlenir. Eğer geri besleme ağı frekansa bağlıysa, yüksek frekanslarda beta değeri değişir ve kazanç yeniden yükselmeye başlar; bu da kararlılığı tehdit eder. Bu nedenle bant genişliğini genişletmek isterken döngü kazancının yeterli olduğu frekans aralığında kaldığımızdan emin oluruz. Doğru tasarım, kazanç ile kararlılık arasındaki dengeyi bilinçle kurar.`,
    },
    {
      id: 'ch07-s3',
      title: 'Dört Geri Besleme Topolojisi',
      narration: `Geri beslemeyi girişte seri veya paralel, çıkışta gerilim veya akım örnekleyerek birleştiririz; dört temel topoloji ortaya çıkar. Seri-paralel, yani gerilim-serisi geri besleme giriş direncini büyütür, çıkış direncini küçültür; evirmeyen op-amp yükselteci buna örnektir. Paralel-paralel, yani gerilim-şönt geri besleme hem giriş hem çıkış direncini düşürür; eviren yükselteç ve transempedans yükselteçleri bu sınıftadır. Seri-seri düzen çıkış direncini artırıp akım kaynağı gibi davranır; transiletkenlik yükselteçlerinde kullanılır. Paralel-seri topoloji ise akım kazancı sunar. Doğru topolojiyi seçmek, sinyal kaynağının ve yükün empedansına bakmakla başlar.`,
    },
    {
      id: 'ch07-s4',
      title: 'Kararlılık, Barkhausen ve Osilatörler',
      narration: `Geri besleme her zaman dost değildir: frekansa bağlı faz kayması yüz seksen dereceyi aştığında negatif geri besleme pozitife dönüşür ve devre osilasyona girebilir. Kararlılık için kazanç marjı ve faz marjı ölçülür; iyi bir tasarımda faz marjı en az kırk beş ila altmış derece olmalıdır. Tersine, osilatör yapmak istiyorsak bunu bilinçli olarak tasarlarız: Barkhausen kriteri, döngü kazancının frekansta bire eşit ve toplam faz kaymasının sıfır veya üç yüz altmış derece olmasını ister. Wien köprüsü osilatöründe on kiloohm ve on nanofaradlık RC ağı bin beş yüz doksan iki hertzde sıfır faz verir; yükselteç kazancı tam olarak üç ayarlanır ve sinüs dalgası kendiliğinden doğar.`,
    },
  ],
  quiz: [
    {
      q: 'Açık çevrim kazancı A = 100.000 ve geri besleme oranı β = 0,01 olan bir yükseltecin kapalı çevrim kazancı yaklaşık kaçtır?',
      options: [
        '100.000',
        '99,9',
        '1.000',
        '0,01',
      ],
      answer: 1,
      explain: 'Af = A/(1 + Aβ) = 100.000 / (1 + 100.000·0,01) = 100.000 / 1001 ≈ 99,90. Yaklaşık 1/β = 100 beklenirdi; aradaki fark 1/(Aβ) ≈ %0,1 oranında kazanç hatasıdır.',
    },
    {
      q: 'Wien köprüsü osilatöründe R = 10 kΩ ve C = 10 nF için salınım frekansı ve gereken yükselteç kazancı nedir?',
      options: [
        '1,59 kHz ve kazanç 3',
        '15,9 kHz ve kazanç 1',
        '159 Hz ve kazanç 3',
        '1,59 kHz ve kazanç 1,59',
      ],
      answer: 0,
      explain: 'f = 1/(2πRC) = 1/(2π · 10⁴ · 10⁻⁸) ≈ 1591,5 Hz. Wien ağı bu frekansta 1/3 oranında zayıflatır ve faz kayması sıfırdır; Barkhausen koşulu için Aβ = 1 → A = 3 gerekir.',
    },
  ],
};
