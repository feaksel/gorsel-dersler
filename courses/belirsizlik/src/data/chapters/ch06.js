export default {
  id: 6,
  number: '06',
  label: 'SENSÖR & AESA ETKİLERİ',
  title: 'Sensör Hataları — Radar, AESA Tarama Kaybı ve Ortam',
  subtitle: 'Termal gürültü, hedef parıltısı, çoklu yol, AESA cos(θ) hüzme genişlemesi ve 4/3 radyo ufku.',
  accent: '#fb923c',
  accent2: '#38bdf8',
  lab: 'crossrange',
  labLabel: 'Çapraz Menzil & AESA',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Radar Hata Kaynakları: Gürültü, Glint ve Çoklu Yol',
      narration: `Bir radarın açısal ve menzil hatası yalnızca alıcıdaki termal gürültüden ibaret değildir. Hedef tek bir nokta değil, kanat, gövde ve motor gibi çok sayıda yansıtıcıdan oluşan karmaşık bir cisimdir. Bu yansımaların faz girişimi hedefin görünür yansıma merkezini rastgele kaydırır; buna hedef parıltısı yani glint denir ve kısa menzilde bazen hedefin fiziksel sınırlarının bile dışına taşabilir. Uzak menzilde termal gürültü baskınken, yakın mesafede glint açısal hatayı ele geçirir. Buna ek olarak atmosferik kırılma radar ışınını hafifçe büker, deniz veya düz zemin üzerindeki yansımalar ise doğrudan gelen sinyalle karışarak çoklu yol hatası üretir. Gerçekçi bir sensör bütçesi bu dört kaynağın her birini ayrı terim olarak hesaba katar.`,
    },
    {
      id: 'ch06-s2',
      title: 'AESA Tarama Kaybı ve Kosinüs Yasası',
      narration: `Aktif elektronik taramalı diziler, yani AESA radarlar, mekanik dönme olmadan hüzmeyi mikro saniyeler içinde yönlendirir. Fakat fiziğin bedeli vardır: hüzmeyi anten normalinden teta tarama açısıyla yana çevirdiğinizde antenin hedefe bakan etkin açıklığı kosinüs teta çarpanıyla daralır. Daralan açıklık iki şeyi aynı anda kötüleştirir: hüzme genişliği bir bölü kosinüs teta kadar açılır ve iki yönlü anten kazancı düştüğü için SNR azalır. Altmış derece tarama açısında kosinüs sıfır virgül beştir; hüzme tam iki kat genişler ve iki yönlü kazanç kaybı da eklendiğinde termal açısal sigma dört katına kadar tırmanabilir. Bu yüzden pratikte elektronik tarama çoğunlukla altmış dereceyle sınırlanır ve AESA şartnamesi her zaman tarama açısının fonksiyonu olarak verilmelidir.`,
    },
    {
      id: 'ch06-s3',
      title: 'Kargaşa ve Alçak İrtifada Yükseliş Hatası',
      narration: `Deniz yüzeyine veya engebeli araziye çok yakın uçan bir hedefi izlemek, radar mühendisliğinin en çetin problemlerinden biridir. İlk olarak deniz dalgaları ve yer yüzeyi, hedef yankısına kıyasla çok güçlü kargaşa sinyali döndürür; Doppler filtresi kargaşayı bastırsa da sinyal-kargaşa oranı düşer. İkinci olarak hedef ile onun deniz yüzeyindeki ayna görüntüsü aynı radar hüzmesi içine girdiğinde monopulse yükseliş kanalı iki kaynağı ayıramaz ve görünür yükseliş açısı şiddetle salınır. Dalga boyu ve yüzey pürüzlülüğüne bağlı bu ayna girişimi, hedefin bazen gerçekte olduğundan çok daha alçakta ya da yüksekte görünmesine yol açar. Sonuçta yükseliş eksenindeki belirsizlik, yanca eksenindekinin birkaç katına çıkabilir ve elips dikeyde ciddi biçimde uzar.`,
    },
    {
      id: 'ch06-s4',
      title: 'Radyo Ufku ve Ölçüm Kesintisinde Belirsizlik',
      narration: `Dünya küresel olduğu için radar dalgaları ufkun ötesindeki alçak hedefleri doğrudan göremez. Atmosferin yoğunluk gradyanı dalgaları hafifçe aşağı büktüğünden etkin Dünya yarıçapı gerçek yarıçapın dört bölü üç katı alınır; buna dört bölü üç radyo ufku modeli denir. Örneğin yirmi beş metre yükseklikteki bir radar anteninin deniz seviyesindeki ufku yaklaşık yirmi virgül altı kilometredir; hedef daha yüksekteyse iki ufuk mesafesi toplanır. Hedef ufkun altına indiğinde veya kısa süreli gölgeleme yaşadığında yeni ölçüm kesilir. Ölçüm gelmediği her saniyede sistem yalnızca son hız tahminiyle serbest öngörü yapar; hız belirsizliği zamanla çarpılır, olası manevra ise zamanın karesiyle eklenir ve kovaryans elipsi durdurulamaz biçimde şişmeye başlar.`,
    },
  ],
  quiz: [
    {
      q: 'Bir AESA anteninde hüzme normalden θ = 60° yana tarandığında, geometrik açıklık daralmasına bağlı hüzme genişliği yaklaşık kaç katına çıkar?',
      options: ['1,15 kat', '1,41 kat', '2,00 kat', '4,00 kat'],
      answer: 2,
      explain: 'Etkin açıklık cos(θ) ile azaldığı için hüzme genişliği 1 / cos(θ) oranında büyür. cos(60°) = 0,5 olduğundan hüzme 1 / 0,5 = 2 kat genişler (ayrıca SNR düşüşü açısal σ’yı daha da artırır).',
    },
    {
      q: 'Standart 4/3 Dünya yarıçapı modelinde h₁ = 25 m yükseklikteki bir radarın deniz yüzeyindeki (h₂ = 0 m) radyo ufku d ≈ 4,12·√h₁ km kaç kilometredir?',
      options: ['10,3 km', '20,6 km', '41,2 km', '82,4 km'],
      answer: 1,
      explain: 'd_ufuk ≈ 4,12 · √(25) = 4,12 × 5 = 20,6 km.',
    },
  ],
};
