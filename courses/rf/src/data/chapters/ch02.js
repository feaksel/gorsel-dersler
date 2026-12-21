export default {
  id: 2,
  number: '02',
  label: 'SMITH CHART',
  title: 'Smith Chart',
  subtitle: 'Karmaşık yansıma düzleminde bütün empedans evrenini tek bir daireye sığdıran araç.',
  accent: '#a78bfa',
  accent2: '#7cc4ff',
  lab: 'smith',
  scenes: [
    {
      id: 'ch02-s1',
      title: "1939: Smith Chart'ın Doğuşu",
      narration: `Smith chart, 1939'da Bell Laboratuvarlarında Phillip Smith tarafından geliştirilen grafik bir hesap aracıdır. Temel fikir basittir: normalize empedans z eşittir Z bölü Z sıfır, gama eşittir z eksi bir bölü z artı bir dönüşümüyle karmaşık yansıma düzlemine taşınır. Pasif yüklerin gerçek kısmı sıfır veya pozitif olduğu için bütün empedans evreni birim çemberin içine sığar. Düzlemin sağ yarısındaki doğrular ve çemberler, yansıma düzleminde de çemberlere dönüşür. Kısa devre eksi bir noktasında, açık devre artı bir noktasında, elli ohm ise tam merkezde oturur. Dijital çağa rağmen chart, uyumlama ağlarını gözle tasarlamak ve sezgi kazanmak için hâlâ eşsizdir.`,
    },
    {
      id: 'ch02-s2',
      title: 'Sabit R ve Sabit X Çemberleri',
      narration: `Smith chart'ı okumanın anahtarı iki çember ailesidir. Sabit normalize direnç çemberleri, merkezi r bölü bir artı r apsisinde ve yarıçapı bir bölü bir artı r olan çemberlerdir; hepsi artı bir noktasından geçer. Örneğin r eşittir bir çemberi merkezden geçer ve bütün elli ohm dirençli yükleri temsil eder. Sabit reaktans yayları ise merkezi bir ve bir bölü x noktasında, yarıçapı bir bölü x mutlak değeri olan çemberlerin parçalarıdır. Üst yarı indüktif artı x, alt yarı kapasitif eksi x değerlerini taşır. En dıştaki birim çember r eşittir sıfır eksenidir; yani saf reaktans eğrisidir. Bu çemberler süsleme değil, doğrudan gama eşittir z eksi bir bölü z artı bir koordinat dönüşümünün çizimidir.`,
    },
    {
      id: 'ch02-s3',
      title: 'Normalize Empedans ve Chart Okuma',
      narration: `Bir empedansı chart'a koymadan önce elli ohm'a bölerek normalize ederiz. Mesela yüz artı elli j ohm, normalize düzlemde iki artı bir j olur. Bunu gama dönüşümüne koyarsak eksi bir artı j bölü üç artı j elde ederiz; bu da sıfır virgül dört artı sıfır virgül iki j'ye eşittir. Yansıma büyüklüğü yaklaşık sıfır virgül dört dört yedi, açısı yirmi altı virgül altı derecedir. Bu noktada VSWR yaklaşık iki virgül altmış iki, dönüş kaybı ise yaklaşık yedi desibeldir. Chart üzerinde r eşittir iki çemberi ile x eşittir bir yayının kesişimini bulmak yeterlidir. Aynı noktayı kutupsal biçimde okuyunca yansıma katsayısının genliğini ve fazını da doğrudan görürsünüz.`,
    },
    {
      id: 'ch02-s4',
      title: 'Admitans ve Birleşik Chart',
      narration: `Paralel elemanlarla çalışırken empedans yerine admitans kullanmak kolaylaştırır. Normalize admitans y eşittir G artı j B çarpı Z sıfır, empedansın tersidir. Smith chart'ı merkez etrafında yüz seksen derece çevirdiğinizde sabit iletkenlik çemberleri ve sabit süseptans yayları ortaya çıkar; buna admitans chart denir. Paralel bir kondansatör pozitif süseptans ekler; sabit iletkenlik çemberi üzerinde saat yönünde kaydırır. Paralel bobin ise negatif süseptans ekler. Seri elemanlar sabit direnç çemberi üzerinde, paralel elemanlar sabit iletkenlik çemberi üzerinde hareket ettirir. Örneğin bir gigahertzde elli ohm yüke paralel iki pikofarad bağlamak, normalize süseptansı sıfır virgül altmış üç artırır. Birleşik chart, seri ve paralel elemanları aynı diyagramda birleştirmeyi sağlar.`,
    },
    {
      id: 'ch02-s5',
      title: 'Chart Üzerinde Hareket: Hat, Stub ve Elemanlar',
      narration: `Bir iletim hattı boyunca yüke doğru değil, jeneratöre doğru ilerlemek chart üzerinde saat yönünde dönmeye karşılık gelir. Dönme açısı iki beta l, yani elektriksel uzunluğun iki katıdır; yarım dalga boyu tam bir tur demektir. Chart'ın dışındaki dalga boyu ölçeği tam bu yüzden vardır. Seri bir eleman eklemek sabit direnç çemberi boyunca, paralel bir eleman eklemek sabit iletkenlik çemberi boyunca hareket ettirir. Uyumlama, yük noktasını seri ve paralel reaktif adımlarla merkeze taşıma sanatıdır. Örneğin elli artı elli j ohm yükü önce bir seri elemanla uygun bir noktaya, ardından paralel bir stub ile merkeze taşınabilir. Bu geometrik yol, her adımda eklenen elemanın değerini doğrudan verir.`,
    },
  ],
  quiz: [
    {
      q: '50 Ω sistemde 100 + j50 Ω yükün normalize empedansı ve Smith chart’taki yeri nedir?',
      options: [
        '2 + j1; r = 2 çemberi ile x = +1 yayının kesişimi',
        '1 + j2; r = 1 çemberi ile x = +2 yayının kesişimi',
        '50 + j50; chart’ın merkezi',
        '2 − j1; alt (kapasitif) yarı',
      ],
      answer: 0,
      explain: 'z = Z/Z0 = (100 + j50)/50 = 2 + j1. Gerçek kısım 2 olduğu için r = 2 çemberi, sanal kısım +1 olduğu için üst yarıdaki x = +1 yayı kesişir. Γ = (z − 1)/(z + 1) = (1 + j)/(3 + j) = 0,4 + j0,2.',
    },
    {
      q: 'Smith chart üzerinde jeneratöre doğru hareket etmek ne yapar?',
      options: [
        'Noktayı merkez etrafında saat yönünün tersine döndürür',
        'Noktayı saat yönünde 2βl kadar döndürür; yarım dalga tam bir tura karşılık gelir',
        'Yalnızca reaktansı değiştirir, direnci sabit tutar',
        'Empedansı her zaman gerçek yapar',
      ],
      answer: 1,
      explain: 'Hat boyunca yüke doğru giderken Γ, e^(−2jβl) ile, jeneratöre doğru giderken e^(+2jβl) ile döner. Chart’ta jeneratöre doğru hareket saat yönündedir ve l = λ/2 için 2βl = 2π, yani tam bir tur atılır.',
    },
  ],
};
