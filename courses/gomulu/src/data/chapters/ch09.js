export default {
  id: 9,
  number: '09',
  label: 'RTOS',
  title: 'Gerçek Zamanlılık ve RTOS',
  subtitle: "Görevler, öncelikler, kuyruklar, mutex'ler ve FreeRTOS ile determinist zamanlama.",
  accent: '#ff7d9c',
  accent2: '#6ee7b7',
  lab: 'rtos',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Gerçek Zaman Nedir? Deadline ve Determinizm',
      narration: `Gömülü bir sistemde başarı, ortalama hız değil en kötü durumda zamanında yetişmektir. Sert gerçek zamanlı bir görevde son teslim süresi kaçırıldığında sistem kabul edilemez bir hata vermiş sayılır; yumuşak gerçek zamanlı sistemde ise gecikme kaliteyi düşürür. Bir görev periyodik olarak T sürede bir çalışıyor ve C kadar işlemci kullanıyorsa, işlemci kullanımı C bölü T'dir. Tüm görevlerin kullanım oranları toplamı birden küçük olduğunda bile zamanlama garantisi için öncelik sıralaması ve engellenme süreleri önemlidir. Oran monotonik atamada kısa periyotlu görev daha yüksek öncelik alır. Titreme, yani jitter, periyodun kendisi kadar kritik olabilir. Determinizm, ne zaman çalışacağını önceden bilmektir.`,
    },
    {
      id: 'ch09-s2',
      title: 'Görevler, Durumlar ve Zamanlayıcı',
      narration: `FreeRTOS'ta her görev kendi yığınına ve görev kontrol bloğuna sahip bağımsız bir akıştır. Görevler çalışıyor, hazır, engellenmiş veya askıya alınmış durumlarından birinde bulunur. Çekirdek zamanlayıcı, her sistem tikinde SysTick kesmesiyle çalışır ve hazır görevler arasında en yüksek öncelikli olanı seçer. Görev değişimi, Cortex-M portunda PendSV istisnası üzerinden gerçekleşir; böylece bağlam kaydetme yarıda kalmaz. Görevler vTaskDelay veya vTaskDelayUntil ile gönüllü olarak bekleme durumuna geçer; kesme beklemediği sürece düşük öncelikli görev çalışamaz. Tick hızı tipik olarak saniyede bin, yani bir milisaniyedir. xTaskCreate çağrısı görev fonksiyonunu, yığın boyutunu, parametreyi ve önceliği alır. Öncelikler ve yığınlar, RTOS tasarımının iki temel bütçesidir.`,
    },
    {
      id: 'ch09-s3',
      title: 'Kuyruk, Semafor ve Mutex',
      narration: `Görevler birbirleriyle paylaşılan değişkenler üzerinden değil, çekirdeğin sunduğu güvenli iletişim nesneleriyle konuşmalıdır. Kuyruk, sabit boyutlu elemanları önce gelen önce çıkar düzeninde taşır; bir görev dolu kuyruğa yazarken diğeri boş kuyruktan okur. Kesme işleyicileri kuyruğa yalnızca FromISR ekli API'lerle yazabilir; bu işlevler gerekirse yüksek öncelikli bir görevi hemen hazır hâle getirir. İkili semafor bir olayın gerçekleştiğini bildirmek, sayma semaforu ise birden çok kaynağın sayısını izlemek için kullanılır. Mutex ise bir kaynağa aynı anda yalnızca bir görevin erişmesini sağlar ve sahibini hatırlar. Kuyruklar ve mutex'ler kopyalama maliyetiyle birlikte değerlendirilmelidir; büyük tamponlar için işaretçi kuyrukları tercih edilir. Doğru senkronizasyon, yarış koşullarının ilacıdır.`,
    },
    {
      id: 'ch09-s4',
      title: 'Priority Inversion ve Gerçek Zamanlı Tasarım',
      narration: `Öncelik tersine dönmesi, gerçek zamanlı sistemlerin en sinsi hatalarından biridir. Düşük öncelikli bir görev ortak bir kaynağın kilidini tutarken yüksek öncelikli görev o kaynağı bekler; bu sırada orta öncelikli bağımsız bir görev çalışmaya başlarsa düşük öncelikli görev ilerleyemez ve yüksek öncelikli görev beklemeye devam eder. 1997'de Mars Pathfinder yüzey aracında bu senaryo tekrarlayan watchdog resetlerine yol açmış, çözüm mutex'e öncelik devri eklemek olmuştu. Öncelik devri, kaynağı tutan görevin geçici olarak bekleyen yüksek öncelikli görevin önceliğine yükseltilmesidir. FreeRTOS mutex'leri öncelik devrini destekler; ancak tasarımda kilit sürelerini kısa tutmak, kesmeleri kısa yazmak ve görevleri oran monotonik ilkeyle önceliklendirmek yine de mühendisin sorumluluğudur.`,
    },
    {
      id: 'ch09-s5',
      title: 'FreeRTOS ile Mikrodenetleyici: Gerçek Proje',
      narration: `Gerçek bir üründe FreeRTOS'u yapılandırmak, görevleri ve bellek bütçesini birlikte düşünmeyi gerektirir. STM32F446'nın yüz yirmi sekiz kilobaytlık SRAM'i, görev yığınları, kuyruklar, çekirdek denetim yapıları ve boşta kalma görevi arasında paylaşılır. Motor kontrol görevi bir kilohertzde, ekran görevi on hertzde, haberleşme görevi yirmi hertzde çalışabilir; her biri kendi yığın yüksek su işaretini izlemelidir. Kuyruklar ISR ile görevler arasında köprü kurar, mutex paylaşılan I²C veri yolunu korur. SystemView benzeri izleme araçları görev çalışma sürelerini ve bağlam değişimlerini görselleştirir. Heap_4 gibi bir ayırıcı, parçalanmayı sınırlar. İyi bir RTOS tasarımı, her görevin son teslim süresini ölçülebilir kılar ve watch dog'un neden tetiklendiğini tahmin değil kayıtla açıklar.`,
    },
  ],
  quiz: [
    {
      q: 'C = 0,4 ms / T = 2 ms ve C = 0,6 ms / T = 4 ms olan iki periyodik görevin toplam işlemci kullanımı nedir?',
      options: ['%15', '%35', '%50', '%75'],
      answer: 1,
      explain: 'U = 0,4/2 + 0,6/4 = 0,2 + 0,15 = 0,35; yani %35. Tek çekirdekte zamanlama için U ≤ 1 koşulu sağlanır.',
    },
    {
      q: 'Priority inversion (öncelik tersine dönmesi) durumunda FreeRTOS mutex\'lerinin sağladığı çözüm nedir?',
      options: [
        'Bekleyen yüksek öncelikli görevin önceliğini düşürmek',
        'Kaynağı tutan düşük öncelikli görevi geçici olarak bekleyen yüksek öncelikli görevin önceliğine yükseltmek (öncelik devri)',
        'Kesmeleri tamamen kapatmak',
        'Tüm görevleri aynı önceliğe getirmek',
      ],
      answer: 1,
      explain: 'Öncelik devri (priority inheritance), kaynağı tutan görevin geçici olarak yükseltilmesiyle orta öncelikli görevlerin araya girmesini engeller.',
    },
  ],
};
