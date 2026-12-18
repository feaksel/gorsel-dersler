export default {
  id: 4,
  number: '04',
  label: 'KESMELER',
  title: 'Kesmeler ve Olaylar',
  subtitle: 'NVIC öncelikleri, EXTI kenarları, ISR kuralları ve gecikme bütçesi.',
  accent: '#ff7d9c',
  accent2: '#7dd3fc',
  lab: 'nvic',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Kesme Nedir? Anlık Müdahale',
      narration: `Ana döngü bir işi bitirmeden dış dünyadan gelen acil bir olayı fark etmek için sürekli yoklama yapmak pahalıdır. Kesme mimarisi bu sorunu tersine çevirir: donanım olayı fark eder, çekirdeğe haber verir ve çekirdek mevcut işini güvenle saklayıp kısa bir işleyiciye atlar. İşleyici bitince kaldığı yerden ana döngüye döner. Bir kesmenin tepki süresi, olayın kenarından işleyicinin ilk komutuna kadar geçen süredir; buna kesme gecikmesi denir. Bekleme durumları, daha yüksek öncelikli bir işleyicinin çalışması ve kuyruk bağlama bu gecikmeyi etkiler. Kesmeler sayesinde işlemci boşuna beklemez, enerji tasarrufu yapar ve olaylara mikrosaniyeler içinde yanıt verir. Ancak paylaşılan veriler artık yarış koşuluna açıktır.`,
    },
    {
      id: 'ch04-s2',
      title: 'NVIC: Öncelik, Preemption ve Alt Öncelik',
      narration: `Cortex-M4 içindeki NVIC, harici kesmeleri önceliklerine göre yönetir. STM32F4 ailesinde öncelik alanı dört bitliktir; yani on altı farklı öncelik düzeyi kullanılabilir ve sıfır en yüksek önceliktir. SCB_AIRCR kaydındaki PRIGROUP alanı, öncelik bitlerini öncelik ve alt öncelik olarak ikiye böler. Yüksek öncelikli grup, düşük öncelikli grubun işleyicisini kesebilir; aynı gruptaki kesmeler birbirini kesemez, yalnızca sıraya girer. NVIC_IPR kayıtları her kesmenin önceliğini, NVIC_ISER etkinleştirmeyi, NVIC_ISPR ise bekleyen kesmeleri tutar. İki kesme aynı anda gelirse önce yüksek öncelikli olan, eşit öncelikte ise vektör numarası küçük olan çalışır. Öncelik tasarımı, gerçek zamanlı bir sistemin en kritik kararıdır.`,
    },
    {
      id: 'ch04-s3',
      title: 'EXTI ve GPIO Kenarı: Dış Dünyadan Olay',
      narration: `Harici kesme hattı EXTI, GPIO pinlerindeki gerilim değişimlerini olaya çevirir. Önce SYSCFG_EXTICR kayıtlarıyla bir hattın hangi porta bağlanacağı seçilir; örneğin PC13 için EXTI13 alanına iki yazılır. Ardından EXTI_IMR kesme maskesini açar, RTSR yükselen kenarı veya FTSR düşen kenarı seçer. Olay gerçekleştiğinde EXTI_PR kaydındaki ilgili bit yükselir ve NVIC'e bekleyen kesme işareti gider. İşleyicide bu biti bir yazarak temizlemek zorunludur; aksi hâlde kesme sürekli yeniden tetiklenir. Mekanik bir düğme basıldığında milisaniyeler süren sıçramalar oluşur; bu yüzden yazılım veya donanım süzgeciyle zıplama giderme yapılır. Nucleo kartındaki B1 düğmesi PC13 pinine bağlıdır ve basıldığında düşük seviyeye çeker.`,
    },
    {
      id: 'ch04-s4',
      title: 'ISR Kuralları ve Gecikme Bütçesi',
      narration: `Kesme işleyicileri kısa, öngörülebilir ve bloklamayan kodlardan oluşmalıdır. İçinde printf, dinamik bellek ayırma veya sonsuz bekleme olmamalı; işleyici yalnızca zaman kritik işi yapıp gerisini ana döngüye ya da bir göreve bayrakla devretmelidir. Ana döngüyle paylaşılan değişkenler volatile olarak işaretlenir, çok kelimeli verilerde kesme geçici olarak maskelenir veya atomik tampon kullanılır. Cortex-M'de istisna girişi on iki çevrim sürer; Flash bekleme durumları ve yığın erişimiyle bu süre artar. DWT_CYCCNT sayacı ya da bir GPIO pinini işleyicinin başında ve sonunda faaliyete geçirmek, gecikmeyi osiloskopta ölçmenin en temiz yoludur. Bütçe aşılırsa öncelikleri ve işleyici uzunluğunu yeniden düşünmek gerekir.`,
    },
  ],
  quiz: [
    {
      q: 'STM32F4\'te 4 bit öncelik alanıyla kaç farklı öncelik düzeyi tanımlanabilir ve hangisi en yüksektir?',
      options: ['8 düzey; 7 en yüksek', '16 düzey; 0 en yüksek', '32 düzey; 31 en yüksek', '4 düzey; 1 en yüksek'],
      answer: 1,
      explain: 'Dört bit 2⁴ = 16 düzey verir; Cortex-M mimarisinde küçük sayı daha yüksek önceliktir, 0 en yüksektir.',
    },
    {
      q: 'Bir EXTI kesme işleyicisinde EXTI_PR kaydındaki bekleyen bit temizlenmezse ne olur?',
      options: [
        'Kesme bir daha hiç tetiklenmez',
        'İşleyici bitince NVIC otomatik temizler',
        'Kesme sürekli yeniden tetiklenir ve işlemci ana döngüye dönemez',
        'Yalnızca saat frekansı düşer',
      ],
      answer: 2,
      explain: 'EXTI_PR biti yazılarak temizlenmelidir (write-1-to-clear). Temizlenmezse bekleyen kesme hemen tekrar oluşur ve işleyiciye yeniden girilir.',
    },
  ],
};
