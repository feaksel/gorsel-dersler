export default {
  id: 10,
  number: '10',
  label: 'PROTOKOL & BOOT',
  title: 'Protokol Tasarımı ve Bootloader',
  subtitle: 'Kendi çerçeveni tasarla, durum makinesiyle ayrıştır, güvenle güncelle.',
  accent: '#f59e0b',
  accent2: '#f472b6',
  lab: null,
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Kendi Protokolünü Tasarla: Çerçeveleme',
      narration: `Bir UART ya da TCP akışı yalnızca bayt dizisidir; nerede bir mesajın başlayıp bittiğini protokol tasarımı belirler. Basit bir çerçeve, iki baytlık bir eşleme sözcüğüyle başlar: 0xAA ve 0x55. Ardından sürüm, mesaj tipi, yük uzunluğu ve sıra numarası gelir; yükün ardından iki baytlık CRC yer alır. Uzunluk alanı alıcının kaç bayt okuyacağını bilmesini sağlar; eşleme sözcüğü ise gürültüden sonra yeniden hizalama imkânı verir. Yük içinde eşleme dizisi geçebileceğinden ya bayt doldurma ya da uzunluk tabanlı ayrıştırma kullanılır. Çok baytlı alanların hangi bayt sırasıyla gönderildiği açıkça belirtilmelidir. Sürüm alanı, ileride protokolü bozmadan genişletmeyi mümkün kılar. İyi çerçeve tasarımı, hem makine hem de mantık analizörüyle okunabilir olmalıdır.`,
    },
    {
      id: 'ch10-s2',
      title: 'Durum Makinesi: Alıcı Ayrıştırıcı',
      narration: `Gelen baytları tek tek işleyen bir alıcı, en temiz şekilde sonlu durum makinesiyle yazılır. Başlangıç durumunda ilk eşleme baytı beklenir; yanlış bayt gelirse durum değişmez. İkinci bayt doğruysa başlık okunmaya başlar. Başlık tamamlandığında uzunluk doğrulanır; makul değilse ya da belirlenen zaman aşımı geçerse makine yeniden eşleme aramaya döner. Yük baytları geldikçe tampona yazılır ve CRC hesaplanır. Son iki bayttan sonra hesaplanan değer çerçevedekiyle karşılaştırılır; doğruysa mesaj hazır kuyruğuna teslim edilir, yanlışsa hata sayacı artırılır. Her durum yalnızca bir sonraki bayta bakar; böylece kod doğrusal, test edilebilir ve bloklamaz olur. Durum geçiş tablosu, aynı protokolün hem C hem Python tarafında birebir uygulanmasını kolaylaştırır. Zaman aşımı, yarım kalan çerçevenin akışı kilitlemesini önler.`,
    },
    {
      id: 'ch10-s3',
      title: 'Bootloader: Kendini Güncelleyen Cihaz',
      narration: `Kart sahaya çıktıktan sonra yazılımını güncellemek için bootloader denen küçük bir önyükleme programı kullanılır. Flash belleğin başında duran bootloader, açılışta uygulama geçerliyse ona atlar; güncelleme bayrağı set edilmişse yeni yazılımı kabul eder. STM32F446'nın beş yüz on iki kilobaytlık Flash'ı sektörlere ayrılmıştır; ilk iki sektör yani otuz iki kilobayt bootloader'a ayrılabilir. Uygulama sekiz sıfır seksen bin adresinden başlar ve vektör tablosunu oraya taşımak için SCB_VTOR kaydına bu adres yazılır. Gelen parçalar Flash'a yazılmadan önce FLASH_KEYR kaydına iki anahtar değeri yazılarak kilit açılır, sektör silinir ve CR kaydındaki programlama bitiyle yazma yapılır. Her yazma sonrası BSY biti beklenir. İşlem sonunda tüm görüntünün CRC'si veya kriptografik özeti doğrulanır ve bayrak onaylanır.`,
    },
    {
      id: 'ch10-s4',
      title: 'Güvenilir Yükseltme: A/B, İmza ve Geri Alma',
      narration: `Güncelleme sırasında elektrik kesilirse cihaz tuğlaya dönüşmemelidir. Bunun endüstri standardı çözümü A ve B adlı iki uygulama yuvasıdır. Cihaz bir yuvada çalışırken yeni görüntü diğer yuvaya yazılır ve başlığındaki imza ile özet doğrulanır. İmza, üreticinin özel anahtarıyla atılır ve cihazdaki genel anahtarla kontrol edilir; böylece yalnızca yetkili yazılım kabul edilir. Doğrulama başarılıysa önyükleyici yeni yuvayı seçer ve yeniden başlatır. Yeni görüntü açılışta kendini onaylayana kadar geri alma sayacı korunur; sistem açılmazsa önyükleyici eski yuvaya geri döner. Sürüm numarası tek yönlü bir sayaçla izlenerek eski ve güvenlik açığı içeren yazılıma dönüş engellenir. Aynı anda güvenli önyükleme zinciri, değiştirilemez kök güvenden başlayarak bootloader ve uygulamayı doğrular. Böylece OTA, hem güvenli hem de kesintiye dayanıklı olur.`,
    },
  ],
  quiz: [
    {
      q: 'STM32F446\'da uygulama 0x08008000 adresinden başlayacaksa vektör tablosunun doğru okunması için hangi kayıt ayarlanmalıdır?',
      options: ['SCB->VTOR', 'RCC->CFGR', 'GPIOA->MODER', 'NVIC->ISER'],
      answer: 0,
      explain: 'SCB_VTOR vektör tablosu ofset kaydıdır. Uygulama Flash\'ta farklı bir adresten başladığında buraya uygulamanın vektör tablosu adresi yazılır.',
    },
    {
      q: 'A/B yükseltme şemasında yeni görüntünün açılışta kendini onaylamaması durumunda ne olur?',
      options: [
        'Cihaz kalıcı olarak kilitlenir',
        'Önyükleyici önceki çalışan yuvaya geri döner',
        'Yeni görüntü zorla çalıştırılmaya devam eder',
        'Flash tümüyle silinir',
      ],
      answer: 1,
      explain: 'A/B şemasının amacı budur: yeni yazılım test edilene kadar eski yuva dokunulmadan kalır; başarısız açılışta önyükleyici geri alma yapar.',
    },
  ],
};
