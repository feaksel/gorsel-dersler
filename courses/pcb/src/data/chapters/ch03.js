export default {
  id: 3,
  number: '03',
  label: 'EMPEDANS',
  title: 'Empedans Kontrollü Yollar',
  subtitle: 'Mikroşeritten stripline’a, 50 Ω’dan 90 ve 100 Ω diferansiyel çiftlere: bakır izin karakteristik empedansını gerçek formüllerle hesaplamak.',
  accent: '#fbbf24',
  accent2: '#5ad7e8',
  lab: 'impedance',
  labLabel: '50 Ω Mikroşerit & Diferansiyel',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Empedans: Z₀ = √(L/C)',
      narration: `Yüksek hızlı bir sinyal için PCB izi artık eş merkezli bir direnç değil, dağıtılmış bir iletim hattıdır. İzin her milimetresi küçük bir seri endüktans ve toprağa karşı küçük bir paralel kapasitans taşır. Bir elektromanyetik dalga bu merdiven boyunca ilerlerken gördüğü gerilim-akım oranına karakteristik empedans denir ve kayıpsız hatta Z₀ eşittir karekök L bölü C. Burada L ve C birim uzunluk başına endüktans ve kapasitanstır. İz genişliği artarsa kapasitans büyür, empedans düşer; iz alttaki düzlemden uzaklaşırsa kapasitans küçülür, empedans yükselir. Sinyal kenarı hattın uzunluğuna göre kısaldıkça bu dağıtılmış model zorunlu hâle gelir. Kayıplı hatlarda bu ifadeye direnç ve iletkenlik terimleri de katılır, ama sezgi aynı kalır.`,
    },
    {
      id: 'ch03-s2',
      title: 'Mikroşerit: Hava ve FR-4 Arasında',
      narration: `Mikroşerit, dış katmandaki bir izin altındaki tek referans düzlemiyle oluşturduğu en yaygın iletim hattıdır. Elektrik alanının bir kısmı havada, bir kısmı FR-4 içinde ilerler; bu yüzden sinyal havada uçan kısımla dielektrikteki kısmın ağırlıklı ortalaması olan efektif dielektrik sabitini görür. Geometriyi üç sayı belirler: iz genişliği, dielektrik kalınlığı ve bakır kalınlığı. Endüstri standardı yaklaşımda elli ohm için iz genişliği, kalınlık ve dielektrik sabitiyle logaritmik bir ilişkiyle hesaplanır: seksen yedi bölü karekök epsilon r artı bir virgül kırk bir, çarpı beş virgül doksan sekiz çarpı dielektrik kalınlığı bölü sıfır virgül sekiz çarpı iz genişliği artı bakır kalınlığının doğal logaritması. Dört katmanlı bir kartta sıfır virgül iki milimetre dielektrik üzerinde elli ohm için iz yaklaşık sıfır virgül otuz üç milimetredir.`,
    },
    {
      id: 'ch03-s3',
      title: 'Stripline: İki Düzlem Arasında',
      narration: `Stripline, bir iç sinyal katmanının iki referans düzleminin arasına gömülmesiyle oluşur. Elektrik alanı tamamen homojen dielektrik içinde kalır; bu yüzden efektif dielektrik sabiti doğrudan malzemenin kendisidir ve dış ortamdan bağımsızdır. İyi tarafı: mükemmel ekranlama, düşük yayılan emisyon ve öngörülebilir empedans. Bedeli: sinyalin daha yavaş ilerlemesi ve aynı empedans için daha dar iz genişliği. Endüstri yaklaşımında elli ohm stripline için genişlik, iki düzlem arasındaki toplam mesafeye göre altmış bölü karekök epsilon r çarpı dört çarpı toplam mesafe bölü sıfır virgül altmış yedi pi çarpı sıfır virgül sekiz çarpı iz genişliği artı bakır kalınlığının logaritmasıyla bulunur. Sıfır virgül otuz altı milimetre düzlem aralığında elli ohm için genişlik yalnızca sıfır virgül on bir milimetre civarındadır. Mikroşerit dış dünyaya açıktır, stripline ise zırhlı bir tünel gibidir.`,
    },
    {
      id: 'ch03-s4',
      title: 'Diferansiyel Çift: 90 ve 100 Ω',
      narration: `Diferansiyel sinyal, aynı genlikte ve zıt yönde iki izden oluşur. Alıcı yalnızca iki iz arasındaki farka baktığı için ortak mod gürültü büyük ölçüde reddedilir. Bu çiftin empedansı tek izin empedansından farklıdır: izler birbirine yaklaştıkça aralarındaki kuplaj artar ve diferansiyel empedans düşer. Kenardan kenara kuplajlı mikroşerit çiftler için yaygın yaklaşım, Z diferansiyel eşittir iki çarpı Z sıfır çarpı bir eksi sıfır virgül kırk sekiz çarpı e üzeri eksi sıfır virgül doksan altı çarpı boşluk bölü dielektrik kalınlığı. Burada boşluk, iki iz arasındaki mesafedir. Sıfır virgül iki milimetre dielektrik üzerinde sıfır virgül yirmi beş milimetre genişlikte ve sıfır virgül on beş milimetre aralıkta diferansiyel empedans yaklaşık doksan ohm olur. USB için doksan ohm, Ethernet ve LVDS için yüz ohm, PCIe Express için seksen beş ohm hedeflenir.`,
    },
    {
      id: 'ch03-s5',
      title: 'Empedans Ölçümü ve Tolerans',
      narration: `Hesapladığınız empedans, üreticinin preslediği bakırın gerçek geometrisine bağlıdır. Bu yüzden kontrollü empedans istenen kartlarda panelin kenarına test kuplonu, yani coupon yerleştirilir. Kuplon, üretimle aynı stackup ve yönlendirme kurallarıyla çizilmiş kısa iletim hatlarından oluşur. Üretici, kartlarla birlikte kuplonu da üretir ve TDR cihazıyla hattın empedansını ölçer. TDR, hatta gönderdiği hızlı bir basamak darbesinin yansımasını izleyerek empedans profilini çizer; yansıma varsa empedansın değiştiği noktayı gösterir. Tipik kabul yüzde on toleranstır; yüksek hızlı arayüzlerde bu yüzde beşe iner. Ölçüm sonucu geçmezse üretici prepreg kalınlığını, iz genişliğini veya Dk değerini düzeltip yeni bir lot üretir. Böylece tasarım ile üretim arasındaki sözleşme ölçülebilir bir belgeye dönüşür.`,
    },
  ],
  quiz: [
    {
      q: 'Sıfır virgül 2 mm dielektrik kalınlığı, 35 µm bakır ve εr = 4,3 için IPC yaklaşımıyla 50 Ω mikroşerit iz genişliği yaklaşık kaçtır?',
      options: ['0,15 mm', '0,33 mm', '0,64 mm', '2,8 mm'],
      answer: 1,
      explain: 'Z₀ = 87/√(εr+1,41)·ln(5,98h/(0,8w+t)) formülünde w ≈ 0,335 mm için 50 Ω elde edilir. 0,64 mm 0,36 mm dielektrikte, 2,8 mm ise 1,5 mm dielektrikte 50 Ω verir.',
    },
    {
      q: 'Diferansiyel çiftte iki iz birbirine yaklaştırıldığında (s azaldığında) diferansiyel empedans nasıl değişir?',
      options: [
        'Artar, çünkü izler arasındaki endüktans büyür.',
        'Azalır, çünkü izler arasındaki elektromanyetik kuplaj artar.',
        'Değişmez; diferansiyel empedans yalnızca dielektrik sabitine bağlıdır.',
        'Sıfıra düşer ve çift kısa devre olur.',
      ],
      answer: 1,
      explain: 'Yakınlaşan izler arasındaki kuplaj öz ve karşılıklı kapasitansı/endüktansı değiştirir; Zdiff = 2Z₀(1 − 0,48e^(−0,96s/h)) ilişkisinde s azalınca üstel terim büyür ve Zdiff düşer.',
    },
  ],
};
