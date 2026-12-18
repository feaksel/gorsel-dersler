export default {
  id: 5,
  number: '05',
  label: 'EKRAN & KORUMA',
  title: 'Kablo Hazırlığı ve Ekran Sonlandırma',
  subtitle: 'Katmanları zedelemeden açmak, ekranı üç yüz altmış derece bağlamak ve arka kapağı doğru kurmak.',
  accent: '#22d3ee',
  accent2: '#fb7185',
  lab: null,
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Kablo Katmanlarını Açmak',
      narration: `Koaksiyel, twinax ve quadrax gibi korumalı kablolar bir soğan gibidir: katman katman açılır. En içte iletken veya iletken çifti, çevresinde dielektrik, onun üzerinde folyo ya da örgü ekran, gerekiyorsa ikinci bir ekran ve en dışta kılıf bulunur. Uç hazırlarken en kritik kural, hiçbir katmanı gereğinden fazla kesmemek ve özellikle ince koaksiyel kablolarda iç iletkene çentik atmamaktır. Çentik, ilk bakışta görünmez; titreşim altında bir çatlağa ve kopmaya dönüşür. PTFE ve benzeri yalıtımlar soğuk akma yapabildiği için kılıf sıyırma aletlerinin bıçak derinliği ve sıcaklık ayarı doğru olmalıdır. Lazer sıyırma, özellikle yüksek hızlı veri kablolarında temiz ve tekrarlanabilir bir yüzey sağlar. Soyulan her katmanın boyu, kullanılacak kontak ve arka kapak ailesine göre ölçülendirilir.`,
    },
    {
      id: 'ch05-s2',
      title: '360 Derece Ekran Bağlantısı',
      narration: `Ekranın işe yaraması için elektromanyetik alanın ekran üzerinde oluşturduğu akımın, konnektör gövdesine düşük empedansla akması gerekir. Ekranın örgüsünü bir tel haline getirip tek bir pime lehimlemek, yani pigtail yapmak, doğru akımda süreklilik ölçerken sorunsuz görünür; ancak yüksek frekansta bu ince tel bir endüktans gibi davranır ve ekranı neredeyse işe yaramaz hale getirir. Ölçümler, pigtail sonlandırmanın üç yüz altmış derece gövde bağlantısına göre onlarca desibel daha kötü olabildiğini gösterir. Doğru yöntem, örgüyü bir kelepçe, halka veya konik yüzeyle arka kapağın çevresine üç yüz altmış derece oturtmaktır. Ekranın iki ucunun mu, yoksa yalnızca bir ucunun mu bağlanacağı ise devre tasarımında belirlenir; yüksek hızlı ve tehdit altındaki hatlarda genellikle iki uç da bağlanır.`,
    },
    {
      id: 'ch05-s3',
      title: 'Arka Kapak, Keçe, Zorlanma Giderme',
      narration: `Konnektörün arkası, çoğu zaman arızanın başladığı yerdir. Kablo, konnektörün arkasından çıktığı anda eğilme, titreşim ve çekme kuvvetiyle karşılaşır; bu yüzden arka kapak, kablo demetini mekanik olarak kavramalı ve yükü kontaklardan uzak tutmalıdır. Sızdırmazlık gerekliyse arka kapak conta, keçe ve ısı ile büzüşen bir botla tamamlanır. Kullanılmayan kontak yuvalarına kör tıkaç, boş kablo girişlerine sızdırmazlık tapaları takılır; aksi halde nem ve toz içeri sızar. Arka kapak vidaları belirtilen torkta sıkılır ve gerekiyorsa emniyet teliyle kilitlenir. Kablo çıkışında yeterli servis payı ve yumuşak bir kavis bırakılır; bu kavis, konnektörün montaj sırasında zorlanmasını önler.`,
    },
    {
      id: 'ch05-s4',
      title: 'Isı ile Büzüşme ve Koruma',
      narration: `Isıyla büzüşen borular, kablajın görünmeyen ama en çok işe yarayan yardımcılarıdır. İkiye bir veya üçe bir büzülme oranına sahip borular, ek yeri, lehim kovanı, ekran geçişi ve kablo gövdesi üzerinde sızdırmaz bir koruma oluşturur. Yapışkanlı tipler su girişini engeller; yapışkansız tipler ise dar alanlarda ve yüksek sıcaklıkta tercih edilir. Uygulamada borunun malzemesi kablonun yalıtımıyla uyumlu olmalı ve ısı tabancası doğru sıcaklıkta kullanılmalıdır; aşırı ısı, komşu kabloların yalıtımını sessizce bozabilir. Koruma amaçlı örgü, spiral sargı ve dış kılıflar ise aşınmaya açık noktalarda, özellikle metal kenarlardan ve kelepçelerden geçen bölgelerde kullanılır. İyi bir koruma, kabloyu olduğundan daha sert ve kalın yapmadan, doğru yerde esneklik bırakır.`,
    },
  ],
  quiz: [
    {
      q: 'Ekranı bir tel haline getirip tek bir konnektör pimine lehimlemek (pigtail) neden tercih edilmez?',
      options: [
        'DC süreklilik testinden hiç geçmediği için',
        'Pigtail endüktansı yüksek frekansta ekranın etkinliğini ciddi biçimde düşürdüğü için',
        'Kablo kesitini fiziksel olarak büyüttüğü için',
        'Ekranın yalnızca optik sinyalleri taşıması gerektiği için',
      ],
      answer: 1,
      explain: 'Pigtail DC’de iletken görünür; ancak yüksek frekansta endüktansı yükselir. Ölçümlerde 360° arka kapak bağlantısına göre 30–40 dB’ye varan kayıplar bildirilir.',
    },
    {
      q: 'Sızdırmaz bir konnektörde kullanılmayan kontak yuvaları için ne yapılmalıdır?',
      options: [
        'Boş bırakılır, hava akışı sağlanır',
        'Kör tıkaç / sızdırmazlık tapası ile kapatılır',
        'Su geçirmeyen bantla dışarıdan sarılır',
        'Pim yuvasına lehim doldurulur',
      ],
      answer: 1,
      explain: 'Kullanılmayan yuvalar, uygun kör tıkaç ve conta tapalarıyla kapatılmazsa nem, toz ve sıvı içeri girer; bu da yalıtım direncini ve korozyon dayanımını düşürür.',
    },
  ],
};
