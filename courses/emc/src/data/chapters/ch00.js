export default {
  id: 0,
  number: '00',
  label: 'TEMELLER',
  title: 'Gürültünün Doğası',
  subtitle: 'Gürültü nereden doğar, neden uyum ararız? EMI, EMC ve EMS arasındaki fark, frekansın ölçeği ve gürültü bütçesinin dili.',
  accent: '#ff6b6b',
  accent2: '#ffb347',
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Gürültü Nedir?',
      narration: `Elektromanyetik uyumluluk, kısaca EMC, bir cihazın kendi elektromanyetik ortamında istendiği gibi çalışması ve çevresindeki hiçbir şeye dayanılmaz girişim yapmamasıdır. Burada iki ayrı disiplin birleşir: emisyon, yani cihazın dışarı verdiği istenmeyen enerji; bağışıklık ya da EMS, yani dışarıdan gelen girişime dayanma yeteneği. Bu ikisinin arasında kalan EMI ise bir bozulmanın kendisidir; kaynak, kuplaj yolu ve kurban cihazdan oluşan bir üçlüdür. Bu üçlüden herhangi birini keserseniz girişim biter. İyi bir tasarımın amacı, cihazı bu üçlünün içinde görünmez kılmaktır. İyi bir EMC tasarımı gürültüyü kaynağında azaltmayı, yayılma yolunu kesmeyi ve kurbanın bağışıklığını artırmayı birlikte düşünür; bu üçünden en ucuz olanı genellikle kaynağı susturmaktır.`,
    },
    {
      id: 'ch00-s2',
      title: 'Frekans, Dalga Boyu, Ölçek',
      narration: `Gürültüyü anlamanın anahtarı frekanstır. Dalga boyu, ışık hızının frekansa bölümüyle bulunur: elli hertzlik şebeke akımının dalga boyu altı bin kilometre, yüz megahertzlik bir saat sinyalininki üç metre, iki virgül dört gigahertzlik kablosuz ağın dalga boyu ise on iki buçuk santimetredir. Bu ölçek farkı her şeyi değiştirir: uzun kablolar yüksek frekansta verimli birer antene dönüşür, küçük boşluklar dalga boyuyla kıyaslanabilir hale gelir. Yakın alan sınırı yaklaşık olarak dalga boyunun iki pi'de biridir; otuz megahertzde bu sınır bir buçuk metredir. Yani devrenizin boyutu, gürültünün nasıl davranacağını belirler.`,
    },
    {
      id: 'ch00-s3',
      title: 'Gürültü Bütçesi ve Desibel',
      narration: `EMC bir eşik değil, bir bütçe işidir. Her kaynağın belirli bir genlikte gürültü ürettiğini, kuplaj yolunun bunu zayıflattığını ve kurbanın belirli bir bağışıklık payı istediğini düşünün. Desibel, bu oranları toplanabilir hale getirir: güçte on desibel on kat demektir; gerilimde yirmi desibel on kat demektir. Ölçümlerde sıkça kullanılan dB mikrovolt ise bir mikrovolta göre gerilim seviyesidir. Bir ürünü riske atmamak için limit çizgisinin hemen altında kalmak yetmez; tipik olarak altı desibel emniyet payı hedeflenir. Çünkü üretim toleransı, kablaj ve sıcaklık ölçümünüzü birkaç desibel kaydırabilir. Bütçeyi tablo halinde yazmak, hangi adımda ne kadar kazanç sağladığınızı görmeyi ve ekibin geri kalanıyla aynı dili konuşmayı kolaylaştırır.`,
    },
  ],
  quiz: [
    {
      q: 'Elektromanyetik uyumluluğun (EMC) iki temel ayağı aşağıdakilerden hangisidir?',
      options: ['Emisyon ve bağışıklık (immunity)', 'Gerilim ve akım', 'İletim ve yalıtım', 'Frekans ve genlik'],
      answer: 0,
      explain: 'EMC; cihazın dışarıya istenmeyen enerji vermemesi (emisyon) ve dışarıdan gelen girişime dayanması (bağışıklık) olarak iki yönlüdür. EMI ise bu dengenin bozulmasıyla ortaya çıkan girişimin adıdır.',
    },
    {
      q: '100 MHz frekansında bir sinyalin boşluktaki dalga boyu yaklaşık kaçtır?',
      options: ['30 cm', '3 m', '30 m', '3 cm'],
      answer: 1,
      explain: 'λ = c / f = 300 / f(MHz) = 300 / 100 = 3 m. Aynı formülle 50 Hz için 6.000 km, 2,4 GHz için 12,5 cm bulunur.',
    },
  ],
};
