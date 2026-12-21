export default {
  id: 6,
  number: '06',
  label: 'PID DENETLEYİCİ',
  title: 'PID Denetleyici',
  subtitle: 'Şimdiki hata, geçmişin birikimi ve geleceğin tahmini: oransal, integral ve türevsel etkinin ustalığı.',
  accent: '#fbbf24',
  accent2: '#b48cff',
  lab: 'pid',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'P: Şimdiki Hata',
      narration: `Oransal denetleyici en sade olandır: hata ne kadar büyükse düzeltme o kadar büyüktür. Kontrol işareti, kazanç Kp ile hata e’nin çarpımıdır. Kp’yi artırmak sistemi hızlandırır, bozuculara karşı daha çevik yapar ve kalıcı hatayı küçültür; ama faz payını da aşındırır, aşmayı ve salınımı büyütür. Sıfır tipi bir sistemde basamak referansa karşı kalıcı hata, bir bölü bir artı açık çevrim kazancı kadardır; yani Kp’yi sonsuza götürmeden bu hatayı sıfırlayamazsınız. Oransal kontrol bu yüzden çoğu zaman tek başına yeterli değildir. Geçmişten gelen birikimi ve geleceğe dair bir öngörüyü eklemek gerekir. Tıpkı eski buhar makinesi governorunda olduğu gibi, dengeyi bulmak kazancı doğru ayarlamakla başlar.`,
    },
    {
      id: 'ch06-s2',
      title: 'I: Geçmişin Birikimi',
      narration: `İntegral etki, hatanın zaman içindeki birikimini kontrol işaretine katar. Denetim işareti, integral kazancı Ki çarpı hatanın integralidir. Küçük ama sürekli kalan bir hata bile integrali büyütür ve sonunda sistemi harekete geçirir; bu yüzden integral, basamak referansa ve sabit bozuculara karşı kalıcı hatayı sıfırlar. Bedeli ise faz gecikmesidir: entegratör eksi doksan derece faz getirir, sistem yavaşlar ve salınım eğilimi artar. Ayrıca kontrol işareti fiziksel sınırına dayandığında integral birikmeye devam eder; buna integral windup denir ve sistem hedefi aştıktan sonra bile itmeyi sürdürür. Pratik PID tasarımında integral kazancını ölçülü tutmak ve doyuma karşı koruma eklemek neredeyse zorunludur.`,
    },
    {
      id: 'ch06-s3',
      title: 'D: Geleceğin Tahmini',
      narration: `Türevsel etki, hatanın değişim hızına bakar; yani hatanın birazdan nereye gideceğini tahmin eder. Kontrol işaretine türev kazancı Kd çarpı hatanın türevini eklemek, sistemin hızlanmasını görünce frene basmaya benzer. Bu, sönümü artırır, aşmayı azaltır ve faz marjını yükseltir; dolayısıyla daha yüksek oransal kazanç kullanmaya izin verir. Ancak türev gürültüye son derece duyarlıdır: ölçümdeki küçük bir titreme türevde büyük sıçramalara dönüşür. Ayrıca referans aniden değiştiğinde hatanın türevi sonsuza yaklaşır ve kontrol işareti kısa bir darbe yer, buna türetim vuruşu denir. Bu yüzden gerçek uygulamada türev her zaman bir alçak geçiren filtreyle sınırlanır ve çoğu zaman referans yerine ölçülen çıktı üzerinden alınır.`,
    },
    {
      id: 'ch06-s4',
      title: 'Pratik PID: Filtre ve Anti-Windup',
      narration: `Ders kitaplarındaki ideal PID ile gerçek denetleyici arasında önemli farklar vardır. Önce türev terimi birinci mertebe bir filtreyle sınırlanır: türev kazancı N ile bölünür, filtre zaman sabiti türev süresinin N’e bölümüdür; N tipik olarak sekiz ile yirmi arasında seçilir. İkinci olarak, çıkış doyduğunda integralin birikmesini engelleyen anti-windup mekanizması eklenir; geri hesaplama ya da koşullu entegrasyon en yaygın yöntemlerdir. Üçüncü olarak ayar formu önemlidir: paralel, standart ya da seri biçimler aynı fiziksel davranışı farklı katsayılarla yazar. Referans ağırlıkları ise oransal ve türevsel terimlerin yalnızca ölçülen değere uygulanmasını sağlayarak basamak geçişlerini yumuşatır. Bunlar sahada PID’in gerçekten işe yaramasını sağlayan detaylardır.`,
    },
    {
      id: 'ch06-s5',
      title: 'Ayar Kuralları: Ziegler-Nichols ve AMIGO',
      narration: `PID katsayılarını bulmanın ilk sistematik yolu Ziegler ve Nichols’un yirminci yüzyılın ortasında önerdiği kurallardır. Basamak yanıtı yönteminde sistemin tepki eğrisinden gecikme ve zaman sabiti kestirilir; bu ikisinden oransal, integral ve türev katsayıları hesaplanır. Salınım yönteminde ise yalnızca oransal kazanç artırılarak sistemin sabit genlikle salınmaya başladığı kritik kazanç ve salınım periyodu bulunur. Bu değerlerden PID katsayıları türetilir; ancak bu kurallar agresif ayarlar üretir, aşmayı yüzde on ile yirmi arasına çıkarabilir. AMIGO ve Cohen-Coon gibi yöntemler ile röle tabanlı otomatik ayar daha ölçülü sonuçlar verir. Her durumda bu formüller başlangıç noktasıdır; son ayar model, gürültü ve güvenlik sınırları gözetilerek yapılır.`,
    },
  ],
  quiz: [
    {
      q: 'Sıfır tipi bir sistemde yalnızca oransal denetleyici kullanılırsa basamak referansa karşı kalıcı hata nasıl olur?',
      options: [
        'Her zaman sıfırdır',
        'Kp artırıldıkça azalır ama sonlu kalır',
        'Kp artırıldıkça büyür',
        'Yalnızca sönüm oranına bağlıdır',
      ],
      answer: 1,
      explain: 'Tip 0 sistemde ess = 1/(1 + Kp·K) olur. Kp → ∞ limitinde sıfıra yaklaşır ama sonlu Kp için sıfırlanmaz; kalıcı hatayı sıfırlamak için integral gerekir.',
    },
    {
      q: 'Pratik PID’te türev terimine filtre eklenmesinin temel nedeni nedir?',
      options: [
        'İntegral windup’ı önlemek',
        'Kalıcı hatayı sıfırlamak',
        'Ölçüm gürültüsünün türevde büyük sıçramalara yol açmasını sınırlamak',
        'Sistem tipini artırmak',
      ],
      answer: 2,
      explain: 'Saf türev yüksek frekans kazancını sınırsız büyütür; gürültü kontrol işaretinde büyük titremeler yaratır. Tf = Td/N filtre zaman sabiti türevi sınırlar.',
    },
  ],
};
