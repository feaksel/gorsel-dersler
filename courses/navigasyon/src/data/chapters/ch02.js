export default {
  id: 2,
  number: '02',
  label: 'MANYETİK YÖN',
  title: 'Pusula ve Manyetik',
  subtitle: 'Dünya manyetik alanından manyetometreye, sapma ve eğimden hard/soft iron kalibrasyonuna: yön bulmanın fiziksel zemini.',
  accent: '#e879f9',
  accent2: '#38bdf8',
  lab: null,
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Dünya Manyetik Alanı ve Manyetometre',
      narration: `Dünyanın sıvı dış çekirdeğindeki hareketler, gezegeni dev bir mıknatısa çevirir. Manyetik alan çizgileri güney yarımküreden çıkıp kuzeyde içeri girer; ekvatorda yatay, kutuplara yakın dikey uzanır. Yüzeydeki alan şiddeti yaklaşık 25 ile 65 mikrotesla arasındadır. Üç eksenli bir manyetometre, bu alanın gövde eksenlerine düşen bileşenlerini ölçer. Tek bir vektör ölçümü kâğıt üzerinde üç sayıdır; ama işin içine sensörün kendi sapmaları, aracın demir aksamı ve yerel manyetik bozulmalar girince yön bulmak bir kalibrasyon problemine dönüşür. Bu bölümde önce alanın geometrisini, ardından sapma ve eğim açılarını, son olarak da hard ve soft iron bozulmalarını modelleyeceğiz.`,
    },
    {
      id: 'ch02-s2',
      title: 'Sapma, Eğim ve Hakiki Kuzey',
      narration: `Pusula iğnesi manyetik kuzeye bakar; oysa harita ve rota hesapları hakiki kuzeye göre yapılır. Bu iki kuzey arasındaki yatay açıya manyetik sapma denir ve coğrafi konuma göre birkaç derece doğu ya da batı olabilir. Manyetik alan vektörünün yatay düzlemle yaptığı açı ise eğimdir; Ankara çevresinde eğim yaklaşık 56 derece, sapma yaklaşık 5,5 derece doğudur. Yatay bileşen H eşittir B çarpı kosinüs eğim olduğundan eğim büyüdükçe yön bilgisi zayıflar. Tilt dengelenmiş bir manyetometre çözümünde önce gövde ölçümü yatay düzleme döndürülür, sonra ark tanjant ile manyetik baş açısı bulunur ve sapma çıkarılır. Sapma modeli jeomanyetik referans modelleriyle yıllık güncellenmelidir.`,
    },
    {
      id: 'ch02-s3',
      title: 'Hard Iron, Soft Iron ve Kalibrasyon',
      narration: `Bir telefonu ya da İHA'yı masaya koyduğunuzda manyetometrenin okuduğu vektör, Dünya'nın alanına sabit bir ofset ve bozulmuş bir ölçek eklenmiş hâlidir. Sabit ofsete hard iron denir ve hoparlör mıknatısı, pil ya da çelik vida gibi kaynaklardan gelir. Soft iron ise çevredeki ferromanyetik malzemenin alanı yönlere göre farklı oranda bükmesidir ve simetrik bir üçe üç matrisle modellenir. Ölçüm denklemi, gerçek alanın matrisle çarpımı artı ofset artı gürültüdür. Kalibrasyon için sensör sekiz çizer gibi birden çok yönde döndürülür; toplanan noktalar elipsoide oturtulur, merkez ofseti, eksen uzunlukları soft iron düzeltmesini verir. Düzeltmeden sonra nokta bulutu düzgün bir küreye oturur ve yön hatası birkaç dereceye iner.`,
    },
  ],
  quiz: [
    {
      q: 'Yatay bileşeni H = B·cos I olduğuna göre manyetik eğim I arttıkça yön ölçümü nasıl etkilenir?',
      options: [
        'H artar, yön ölçümü kolaylaşır',
        'H azalır, yön bilgisi zayıflar ve gürültüye duyarlılık artar',
        'H değişmez, yalnızca sapma değişir',
        'H azalır ama yön ölçümü etkilenmez',
      ],
      answer: 1,
      explain: 'H = B cos I; eğim kutuplara yaklaştıkça 90°’ye yaklaşır ve yatay bileşen sıfıra gider. Yön bilgisi taşıyan bileşen küçüldüğü için gürültü ve kalibrasyon hatalarına duyarlılık artar.',
    },
    {
      q: 'Hard iron bozulması manyetometre ölçümünü nasıl etkiler?',
      options: [
        'Ölçüme yöne bağlı olmayan sabit bir vektör ofseti ekler',
        'Alanı yönlere göre farklı oranda ölçekler, elipsoit bozulması yaratır',
        'Yalnızca sıcaklıkla değişen bir ölçek faktörü oluşturur',
        'Uydu sinyalinin gecikmesine neden olur',
      ],
      answer: 0,
      explain: 'Hard iron etkisi sabit bir manyetik ofsettir; ölçüm küresini merkezinden kaydırır. Soft iron ise 3×3 simetrik bir matrisle alanı yönlere göre büker ve elipsoide çevirir.',
    },
  ],
};
