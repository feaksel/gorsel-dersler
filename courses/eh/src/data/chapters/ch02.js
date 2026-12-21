export default {
  id: 2,
  number: '02',
  label: 'RADAR DENKLEMİ',
  title: 'Radarın Gözünden',
  subtitle: 'Gidiş-dönüş yol kaybı, radar kesiti, karıştırma denklemi ve yakma menzili.',
  accent: '#ff5d73',
  accent2: '#7ee0ff',
  lab: 'jamming',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Radar Denklemi: Gidiş-Dönüş',
      narration: `Bir radarın hedefi görebilmesi için önce güçlü bir darbe göndermesi, sonra hedeften dönen çok küçük bir yankıyı dinlemesi gerekir. Alınan güç, verici gücü, anten kazancının karesi, dalga boyunun karesi ve hedefin radar kesit alanıyla artar; menzilin dördüncü kuvvetiyle azalır. Araya sistem kayıpları ve alıcı gürültüsü de girer. Örnek bir X bandı radarımız olsun: yüz kilovat tepe gücü, otuz desibel kazanç, iki metrekare hedef. Elli kilometreden dönen yankı, bir megahertz gürültü bandında negatif sinyal-gürültü oranı verir; darbe sıkıştırma ve uzun gözlem süresi bu oranı yükseltir. Demek ki radarın gücü, gürültü tabanı ve işleme kazancı birlikte düşünülmelidir. İşleme kazancı, zayıf yankıyı gürültü tabanının üzerine çıkarabilir.`,
    },
    {
      id: 'ch02-s2',
      title: 'RCS: Hedefin Görünürlüğü',
      narration: `Radar kesit alanı, hedefin radar dalgasına ne kadar büyük bir ayna gibi göründüğünü anlatır ve metrekare cinsinden ifade edilir. Bu sayı hedefin gerçek yüzey alanı değildir; şekil, malzeme, dalga boyu ve bakış açısına göre değişir. Küre geometrisi yarıçapının karesiyle sabit bir kesit verir. Düz bir levha, dik bakışta çok parlak olabilirken yandan neredeyse görünmez olur. Köşe reflektörleri ise gelen dalgayı geri yansıtmak için tasarlanmıştır. Uçağın burnu, kanadı ve gövdesi farklı açılarda farklı kesitler üretir; bu yüzden bir uçağın RCS değeri tek bir sayı değil, yöne bağlı bir desendir. Radar mühendisleri hedefi gizlemek için işte bu yön bağımlılığını kullanır. Bu yüzden ölçümler kontrollü açılarla yapılır.`,
    },
    {
      id: 'ch02-s3',
      title: 'Karıştırma Denklemi',
      narration: `Şimdi hedefin yanına bir karıştırıcı koyalım. Karıştırıcı, radarın dinleme bandında gürültü üretir. Karıştırma sinyali yalnızca tek yönlü yol aldığı için menzil karesiyle zayıflar; hedef yankısı ise dört kuvvetiyle. Bu yüzden karıştırıcı uzakta çok etkilidir, yakında etkisini kaybeder. Karıştırma oranı J/S, karıştırıcı ile radarın güç kazanç oranına, menzil karesine ve hedef kesitine bağlıdır. Karıştırıcı gücünü daha geniş bir banda yayarsa radarın alıcı bandına yalnızca küçük bir pay düşer; bant genişliği oranı bu kaybı açıkça gösterir. Anten hüzme kazancı, polarizasyon uyumu ve kayıplar da hesaba girer. Şimdi sayıları yerine koyalım ve denklemin nasıl davrandığını görelim. Güç birimlerini desibele çevirirken referansları karıştırmamak gerekir. Böylece oranlar toplanabilir hale gelir.`,
    },
    {
      id: 'ch02-s4',
      title: 'Yakma Menzili ve Menzil Avantajı',
      narration: `J/S eğrisi menzil arttıkça yükselir; yani karıştırıcı uzak hedefleri daha kolay örter. Hedef yaklaştıkça radar yankısı daha hızlı büyür ve J/S belirli bir eşiğin altına düşer. Bu kritik noktaya yakma menzili, yani burn-through menzili denir. Yakma menzili karıştırıcı gücünün kareköküyle ters orantılıdır: karıştırıcı gücünü dört kat artırmak menzili yalnızca yarıya indirir. Radar işleme kazancı arttıkça tolere edebileceği J/S eşiği de yükselir ve yakma menzili büyür. Bu yüzden modern radarlar yalnızca güce değil, darbe sıkıştırma, Doppler süzgeci, düşük yan hüzme ve uyarlanabilir hüzmeleme gibi koruma yöntemlerine de yatırım yapar. Unutmayın: yakma menzili sabit bir doğa yasası değil, radarın kabul ettiği eşiğe bağlı bir tasarım büyüklüğüdür.`,
    },
  ],
  quiz: [
    {
      q: 'Monostatik radar denkleminde hedeften dönen yankı gücü, menzil R ile nasıl ölçeklenir?',
      options: [
        'R⁻¹ ile azalır',
        'R⁻² ile azalır',
        'R⁻³ ile azalır',
        'R⁻⁴ ile azalır',
      ],
      answer: 3,
      explain: 'Radar sinyali hedefe giderken R⁻², yansıyıp geri dönerken bir R⁻² daha kaybeder; toplamda R⁻⁴ ile azalır. Bu yüzden menzili iki katına çıkarmak yankı gücünü 12 dB azaltır.',
    },
    {
      q: 'Kendini koruyan (self-protection) bir gürültü karıştırıcısı için J/S oranı ideal koşullarda menzil arttıkça nasıl değişir?',
      options: [
        'R² ile artar; menzilin her iki katına çıkışı yaklaşık +6 dB kazandırır',
        'R⁴ ile artar; her iki kat menzil +12 dB kazandırır',
        'Menzilden bağımsızdır',
        'R⁻² ile azalır; menzil arttıkça karıştırıcı zayıflar',
      ],
      answer: 0,
      explain: 'Karıştırma tek yönlü (R⁻²), hedef yankısı iki yönlü (R⁻⁴) zayıflar. Oran J/S ∝ R² olduğundan uzakta karıştırıcı daha baskındır; menzil iki katına çıkınca J/S 20·log₁₀(2) ≈ 6,02 dB artar.',
    },
  ],
};
