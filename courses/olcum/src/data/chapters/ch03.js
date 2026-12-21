export default {
  id: 3,
  number: '03',
  label: 'PROBE VE BAĞLANTI',
  title: "Probe'lar ve Bağlantı",
  subtitle: 'Ölçümün zayıf halkası çoğu zaman probdur: yükleme, toprak yayı ve diferansiyel düşünmek.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: 'scope',
  labLabel: 'Osiloskop Tezgâhı',
  scenes: [
    {
      id: 'ch03-s1',
      title: '1x / 10x ve Probe Yüklemesi',
      narration: `Pasif bir osiloskop probu, ölçtüğünüz devreye paralel bir empedans ekler. On kat zayıflatan bir prob, uçta dokuz megaohm ile osiloskobun bir megaohm girişini böler ve gerilimi onda bire indirir. Bu yüzden on kat prob, devreyi on megaohm ve yaklaşık on iki pikofarad ile yükler. Bir kat probda ise yük bir megaohm ve yaklaşık yüz pikofarad olur; yüz megahertzte bu kapasitenin reaktansı yalnızca 16 ohm kalır ve devreyi ciddi biçimde bozar. On kat probda aynı frekansta reaktans 133 ohmdur. Probdaki ayarlı kondansatör, kare dalganın köşelerini düzeltmek için kullanılır; aşırı ya da eksik telafi köşelerde taşma veya yuvarlanma yaratır. Telafi vidası, probun kendi kapasitesini devrenin ve osiloskobun kapasitesine uydurur.`,
    },
    {
      id: 'ch03-s2',
      title: 'Toprak Yayı ve Gizli İndüktans',
      narration: `Probun ucundan iyi haberler var; kötü haber ise toprak kablosunda saklıdır. On santimetrelik bir toprak yayı yaklaşık 100 nanohenry endüktans taşır. Bu endüktans, probun on iki pikofaradlık kapasitesiyle bir rezonans devresi kurar ve yaklaşık 145 megahertzte çınlamaya yol açar. Aynı yaydan saniyede bir amperlik çok hızlı bir akım geçtiğinde endüktans gerilimi L çarpı di bölü dt ile 100 volta kadar çıkabilir; bu yüzden ölçülen dalgada olmayan sivri tepeler görürsünüz. Toprak yayını bir yaylı toprak ucuyla değiştirip endüktansı on nanohenrye indirmek rezonansı 459 megahertze taşır ve dalga şekli anında temizlenir. Bu yüzden yüksek hızlı ölçümde toprak bağlantısı probun kendisi kadar önemlidir.`,
    },
    {
      id: 'ch03-s3',
      title: 'Aktif, Diferansiyel ve Akım Probeları',
      narration: `Her ölçüm için farklı bir prob gerekir. Aktif prob, uçta bir yükselteç taşıdığı için giriş kapasitesi bir pikofarada kalır; yüz megahertzte reaktansı 1,6 kilohm olur ve devreye neredeyse dokunmaz. Diferansiyel prob, iki nokta arasındaki farkı ölçerken ortak moddaki gerilimi bastırır; 60 desibel ortak mod bastırma oranı, 10 voltluk ortak modun yalnızca 10 milivolt hataya dönüşmesi demektir. Akım probu ise telin çevresindeki manyetik alanı gerilime çevirir; transfer oranı genellikle litrede bir volt, yani amper başına bir volttur. İki amperlik bir akım iki volt okunur. Yüksek gerilimde izolasyon ve kategori sınıfı da en az doğruluk kadar önemlidir. Ortak mod gerilimi yüksek ortamlarda diferansiyel prob vazgeçilmezdir.`,
    },
    {
      id: 'ch03-s4',
      title: 'Bağlantı Sanatı: Prob Etkisi',
      narration: `Doğru probu seçmek işin yarısıdır; diğer yarısı nasıl bağladığınızdır. On pikofaradlık bir yük, elli megahertzte 318 ohm reaktans demektir ve elli ohm bir hatta bağlandığında ölçümü ciddi biçimde yükler. Uzun toprak kablosu bir anten gibi davranır, yakındaki anahtarlama gürültüsünü toplar ve döngü alanı büyüdükçe hata artar. Bu yüzden prob ucunu yüke mümkün olduğunca kısa bir toprak yayı ya da yaylı uçla bağlayın; toprak kablosunu bükmeyin, sinyal ve toprağı birlikte sarın. Ölçmeden önce probun telafisini kalibrasyon çıkışında kontrol edin, bant genişliğini ve zayıflama oranını osiloskoba tanıtın. Unutmayın: en iyi osiloskop bile kötü bir probla yanlış gösterir. Kısa ve düzenli bağlantı, iyi bir probun sağladığı doğruluğu korur.`,
    },
  ],
  quiz: [
    {
      q: 'Yüksek frekanslı devrelerde 1x yerine 10x prob tercih edilmesinin temel nedeni nedir?',
      options: [
        '10x prob sinyalin genliğini büyütür ve daha yüksek ölçüm çözünürlüğü sağlar.',
        '10x probun devreye eklediği kapasite (yaklaşık 12 pF) 1x proba (yaklaşık 100 pF) göre çok daha düşüktür; yükleme etkisi ve yüksek frekans hatası azalır.',
        '10x prob yalnızca AC sinyalleri geçirir, DC bileşeni engeller.',
        '10x prob toprak yayı endüktansını ortadan kaldırır.',
      ],
      answer: 1,
      explain: '10x prob 9 MΩ + 1 MΩ gerilim bölücü ile sinyali zayıflatır ama giriş kapasitesini yaklaşık 12 pF düzeyine indirir. 100 MHz’te 1x probun 100 pF’si ≈ 15,9 Ω, 10x probun 12 pF’si ≈ 133 Ω reaktans gösterir; bu nedenle yüksek frekansta 10x prob devreyi çok daha az bozar.',
    },
    {
      q: 'Bir osiloskop ölçümünde dalga üzerinde 150 MHz civarında zil sesi (ringing) görülüyor; sinyal kaynağında böyle bir salınım yok. En olası neden ve çözüm hangisidir?',
      options: [
        'Probun 10x/1x anahtarı bozuktur; probu değiştirmek gerekir.',
        'Uzun toprak yayının endüktansı prob kapasitesiyle LC rezonansı oluşturuyordur; yaylı kısa toprak ucu kullanmak rezonansı yükseltir ve zili azaltır.',
        'Trigger seviyesi çok düşüktür; trigger kaynağını değiştirmek gerekir.',
        'Osiloskopun hafızası dolmuştur; kayıt uzunluğunu artırmak gerekir.',
      ],
      answer: 1,
      explain: '100 nH toprak yayı ve 12 pF prob kapasitesi ≈ 145 MHz’te rezonansa girer. Yaylı toprak ucu endüktansı 10 nH’ye indirip rezonansı ≈ 459 MHz’e taşır; böylece ölçülen bandın dışında kalan zil sesi kaybolur.',
    },
  ],
};
