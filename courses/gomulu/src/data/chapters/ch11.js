export default {
  id: 11,
  number: '11',
  label: 'ÜRÜNLEŞME',
  title: 'Düşük Güç, Güvenlik ve Ürünleşme',
  subtitle: "Pil ömründen güvenli önyüklemeye, üretim testinden OTA'ya sahaya çıkış.",
  accent: '#34d399',
  accent2: '#ff7d9c',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Pil Ömrü Mühendisliği: Enerji Bütçesi',
      narration: `Bir düğümün pil ömrü, ortalama akım tüketimiyle doğrudan ters orantılıdır. Ortalama akımı bulmak için her modun akımı, o modda geçirdiği süreyle çarpılır ve toplam periyoda bölünür. Örneğin düğüm on saniyelik periyodun yüzde doksan dokuzunda on mikroamper uyurken yalnızca yüz milisaniye boyunca otuz miliamper çekiyorsa ortalama akım yaklaşık üç yüz on mikroamper olur. İki yüz yirmi miliamper-saatlik bir madeni para pili bu yükle yaklaşık yedi yüz on saat, yani otuz güne yakın dayanır. Bu yüzden tasarımda uyanma süresini kısaltmak, sensörleri güç kapılarıyla kapatmak ve regülatörün kendi tüketimini düşürmek kritik önem taşır. Enerji bütçesi, pil seçimiyle değil mimariyle kazanılır veya kaybedilir.`,
    },
    {
      id: 'ch11-s2',
      title: 'Güvenli Önyükleme ve Güven Kökü',
      narration: `Bir ürünün güvenliği, ilk komutun çalıştığı andan itibaren başlar. Güvenli önyükleme zincirinde değiştirilemez bir kök güven, önce bootloader'ın ardından uygulamanın özetini ve imzasını doğrular. Bu zincirdeki bir halka doğrulanamazsa sistem uygulamaya geçmez. STM32F4'te okuma koruması seviyeleri, hata ayıklama portunun üretim kartlarında kilitlenmesini sağlar; ikinci seviye geri döndürülemez ve yalnızca güvenilir geliştirme akışında kullanılmalıdır. Anahtarların yongada güvenli biçimde saklanması, yani güvenli öğe veya korumalı birim, sahada kurtarma saldırılarına karşı koruma sunar. Cortex-M23 ve M33 çekirdekleri TrustZone-M ile güvenli ve güvenli olmayan dünyaları donanımda ayırır. Akıllı kartlar bu güven zincirinin en olgun örneklerindendir. Güvenlik sonradan eklenen bir özellik değil, ürün mimarisinin parçasıdır.`,
    },
    {
      id: 'ch11-s3',
      title: 'Ürünleşme: Test, Kalibrasyon ve Üretim',
      narration: `Prototipte çalışan bir kart, ürüne dönüşmek için üretim testinden geçmelidir. Tasarım aşamasında test noktaları, SWD başlığı ve seri numarası yazma yolu düşünülür. Fabrikada kartlar bir test fikstürüne yerleştirilir; pogo pinlerle güç verilir, SWD üzerinden ürün yazılımı yüklenir ve kalibrasyon sabitleri yazılır. Ardından kendi kendini test eden rutinler GPIO, ADC, saat ve haberleşme hatlarını kontrol eder; sonuçlar seri numarasıyla kayıt altına alınır. Kalibrasyon verileri kazanç ve ofset düzeltmelerini içerir; CRC ile korunur ve okunamazsa güvenli varsayılan değerler kullanılır. Isıl yaşlandırma, ESD ve EMC testleri ürünün saha güvenilirliğini ölçer. Seri üretimde her kartın geçtiği istasyonlar ve test sonuçları izlenebilir olmalıdır. İyi mühendislik, hatayı sahada değil hatta yakalar.`,
    },
    {
      id: 'ch11-s4',
      title: 'OTA, Güvenlik ve Saha Güncellemeleri',
      narration: `Sahadaki binlerce cihaza yazılım göndermek, tek bir kartı programlamaktan farklı bir disiplindir. Sunucu yeni yazılımı imzalar, sürüm ve cihaz uyumluluğunu ekler; cihaz paketi indirir, imzayı doğrular, yedek yuvaya yazar ve yeniden başlayarak kendini onaylar. Güncellemeler dalga dalga yayılır: önce küçük bir pilot grup, ardından tüm filo. Her cihazdan alınan açılış ve hata telemetrisi, sorun çıktığında otomatik geri almayı tetikler. Avrupa Birliği'nin 2024 yılında yürürlüğe giren Siber Dayanıklılık Yasası, bağlantılı ürünlerde güvenlik açıklarının yönetilmesini ve güncelleme desteğini zorunlu kılar. Bu yüzden güncelleme kanalı, güvenli önyükleme ve telemetri birlikte tasarlanmalıdır. Güvenlik yalnızca kodu değil, ürünün tüm yaşam döngüsünü kapsar. Sahadaki her cihazın hangi sürümü çalıştırdığını bilmek, güvenlik açığı çıktığında dakikalar içinde doğru karar vermenizi sağlar.`,
    },
  ],
  quiz: [
    {
      q: '220 mAh pille ortalama 310 µA çeken bir düğüm yaklaşık kaç saat çalışır?',
      options: ['71 saat', '710 saat', '7 100 saat', '71 gün'],
      answer: 1,
      explain: 't = 220 mAh / 0,31 mA ≈ 709,7 saat ≈ 29,6 gün. Cevap 710 saattir.',
    },
    {
      q: 'Güvenli önyükleme zincirinde "güven kökü" (Root of Trust) neyi ifade eder?',
      options: [
        'Kullanıcı şifresinin bulunduğu metin dosyası',
        'Değiştirilemeyen ve doğrulama zincirinin başladığı güvenilir donanım/yazılım temeli',
        'UART hattının baud hızı',
        'Pil geriliminin alt sınırı',
      ],
      answer: 1,
      explain: 'Güven kökü, değiştirilemeyen bir donanım veya ROM bileşenidir; önyükleme zincirindeki her imza doğrulaması ondan türetilen güvene dayanır.',
    },
  ],
};
