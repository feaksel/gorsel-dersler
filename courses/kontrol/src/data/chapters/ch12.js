export default {
  id: 12,
  number: '12',
  label: 'GERÇEK SİSTEMLER',
  title: 'Gerçek Sistemler: Gimbal, Quadrotor, Füze',
  subtitle: 'Titreşen bir gövdede bakışı sabit tutmaktan dört motorla altı serbestlik derecesine ve güdüme.',
  accent: '#e879f9',
  accent2: '#5ad7e8',
  lab: 'gimbal',
  scenes: [
    {
      id: 'ch12-s1',
      title: 'İki Eksenli Gimbal',
      narration: `Bir kamera gimbalini düşünün: taşıt sarsılırken görüntü sarsılmamalıdır. Gimbal, bilerek değil, gimbalin taşındığı gövdenin hareketiyle zorlanır; taşıyıcı gövde hangi yöne dönerse dönsün bakış ekseni sabit kalmalıdır. Her eksen, ataleti ve sürtünmesi olan bir motorla döndürülür; gövde ivmesi ise bir bozucu tork olarak bu dinamiğe girer. Çözüm iki katmanlıdır: jiroskoplar açısal hızı ölçer, PID denetleyici bu hızı referansa göre sıfırlar; ayrıca gövdeye bağlı bir jiroskop açısal hızını ileri besleme olarak motora iletir. Bu ileri besleme uygun kazançla uygulanırsa bozucu, hata büyümeden iptal edilir. Geriye kalan küçük hata PID ile düzeltilir. İki eksen arasındaki kuplaj ve mekanik titreşim ise pratikte gimbalin en büyük imtihanıdır.`,
    },
    {
      id: 'ch12-s2',
      title: 'Quadrotor: Dört Motor, Altı Serbestlik',
      narration: `Bir quadrotor dört pervaneyle uçar; yatay hareket için önce yana yatması gerekir. Bu yüzden eksik eylemlendirilmiş bir sistemdir: altı serbestlik derecesine karşılık dört motor komutu vardır. Dört pervanenin toplam itkisi yukarı yönlü kuvveti, devir farkları ise yunuslama, yalpalama ve sapma torklarını üretir. Kontrol mimarisi kaskaddır: dış döngü konum ve hızı, iç döngü ise açı ve açısal hızı denetler. İç döngü küçük bir ataletle çok hızlı çalışır; açı ölçümü ve açısal hız kestirimi ivmeölçer ve jiroskop füzyonuyla sağlanır. Pervanelerin indüklediği akış ve gövde esnekliği gibi etkiler modele tam girmediğinden, PID her zaman bir miktar model hatasıyla baş etmek zorundadır. Gözlemci ve Kalman filtresi bu döngünün görünmez kahramanıdır.`,
    },
    {
      id: 'ch12-s3',
      title: 'Füze Güdümü: Oransal Seyrüsefer',
      narration: `Hedefi takip eden bir füze için önemli olan yalnızca nereye yöneleceği değil, hedefe hangi geometriyle yaklaşacağıdır. Oransal seyrüsefer kuralında füzenin yanal ivmesi, görüş hattının dönme hızı ile yaklaşma hızının çarpımına ve bir seyrüsefer sabitine bağlanır. Sabit genellikle üç ile beş arasında seçilir. Görüş hattının dönme hızı sıfıra yaklaşırsa füze, çarpışma rotasına yerleşmiş demektir; yani hedefle aynı doğrultuda sabit bir açıyı korur. Bu dış güdüm döngüsü, füzenin içindeki otopilota bir ivme komutu verir. Otopilot da açı ve açısal hız döngülerini PID ve ileri besleme ile kapatarak bu komutu kanatçıklara ve motora aktarır. Güdüm yasası ne kadar zarif olursa olsun, ivme sınırları ve gecikmeler hesaba katılmazsa hedefi ıskalar.`,
    },
    {
      id: 'ch12-s4',
      title: 'Otopilot: Gökyüzünde PID',
      narration: `Bir uçağın otopilotu, açısal konumu ve hızı tutmak için kanatçık, elevatör ve dümeni sürekli ayarlar; havadaki türbülans bir bozucudur. Burada öğrendiğimiz bütün fikirler bir arada çalışır: kaskad döngüler, açısal hız ölçümü için jiroskoplar, hava verisiyle kazanç zamanlama, trimi korumak için integral ve sarsıntısız geçiş. Sperry’nin ilk jiroskopik otopilotundan Apollo’nun rehberlik bilgisayarına ve bugünün insansız hava araçlarına kadar hikâye aynıdır: ölç, karşılaştır, modelle öngör ve düzelt. Bu yolculukta kontrol döngüsünün dilini, kutuplardan kök yer eğrisine, PID’den durum uzayına ve Kalman filtresine kadar öğrendiniz. Artık bir sistem gördüğünüzde önce sorun: çıktı ölçülüyor mu, hata nasıl geri besleniyor ve kararlılığı ne koruyor? Sıfırdan kontrole hoş geldiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Bir kamerayı taşıyan iki eksenli gimbalde gövde sarsıntısını en hızlı bastırmanın yolu nedir?',
      options: [
        'Yalnızca integral kazancını artırmak',
        'Gövde hızını ölçüp ileri besleme ile motora uygulamak, kalan hatayı PID ile düzeltmek',
        'Türev kazancını sıfırlamak',
        'Örnekleme periyodunu büyütmek',
      ],
      answer: 1,
      explain: 'Gövde hareketi ölçülebiliyorsa ileri besleme bozucuyu hata büyümeden iptal eder; PID yalnızca model hatasından ve gecikmeden kalan artığı temizler.',
    },
    {
      q: 'Oransal seyrüsefer güdümünde seyrüsefer sabiti N sabit hızda artırılırsa tipik olarak ne olur?',
      options: [
        'Füze hedeften uzaklaşır',
        'Görüş hattı dönme hızına verilen ivme cevabı sertleşir; yörünge düzleşir ama ivme talebi ve gecikmeye duyarlılık artar',
        'İvme talebi her zaman azalır',
        'Güdüm yasası doğrusal olmayan hâle gelir ve çalışmaz',
      ],
      answer: 1,
      explain: 'a = N·Vc·λ̇ olduğundan N büyüdükçe aynı görüş hattı dönüşüne daha çok ivme istenir. Yörünge çarpışma rotasına daha çabuk oturur; ancak son aşamada ivme ve gürültü duyarlılığı büyür.',
    },
  ],
};
