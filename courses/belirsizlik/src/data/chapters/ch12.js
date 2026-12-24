export default {
  id: 12,
  number: '12',
  label: 'SENTEZ & GERÇEK UYGULAMALAR',
  title: 'Gerçek Mühendislik Uygulamaları ve Sentez',
  subtitle: 'Uçtan uca hata bütçesi zinciri, havacılık–uzay–otonomi evrenselliği, saha kabul testi ve 7 altın kural.',
  accent: '#38bdf8',
  accent2: '#f59e0b',
  lab: 'handover',
  labLabel: 'Devir-Teslim & 3σ Kilit',
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Uçtan Uca Bir Hata Bütçesi Zinciri',
      narration: `Şimdi öğrendiğimiz her halkayı tek bir uçtan uca mühendislik zincirinde birleştirelim. Bir gözetleme radarı kırk kilometrede bir hedefi yakalıyor; birkaç tarama sonra iz filtresi kararlı hâle oturuyor ve açısal çapraz menzil hatası altmış metre bir sigmaya iniyor. Bu iz verisi sıfır virgül dört saniye gecikmeyle hareketli bir platforma aktarılıyor; hız hatası ve olası hedef manevrası otuz beş metre ekliyor. Platformun kendi INS sürüklenmesi altmış saniye sonunda kırk beş metre katıyor. Karekök toplamı yaklaşık seksen üç metre bir sigma, yani iki yüz kırk sekiz metre üç sigma veriyor. On kilometre kalan mesafede bu, bir virgül kırk iki derecelik bir kilit konisi demektir; iki buçuk derecelik görüş alanına rahatça sığar — tüm zincir tek bir ortak dilde birleşti!`,
    },
    {
      id: 'ch12-s2',
      title: 'Havacılık, Uzay ve Otonomide Aynı 3σ Dili',
      narration: `Bu derste kurduğumuz üç sigma belirsizlik dili yalnızca radar ve güdüme özgü değildir; güvenlik kritik bütün modern mühendisliğin ortak grameridir. Sivil havacılıkta RNP, yani Gerekli Seyrüsefer Performansı koridorları, uçağın toplam sistem hatasının zamanın en az yüzde doksan beşinde belirli deniz mili içinde kalmasını zorunlu kılar. Uydu yörünge tayininde yer istasyonu ölçümleri üç boyutlu kovaryans elipsoidleriyle çarpışma olasılığı hesabına girer ve eşik aşılınca kaçınma manevrası planlanır. Otonom araçlarda ise LIDAR, kamera ve radar füzyonu, şerit koruma ve frenleme kararlarını anlık üç sigma güven zarfları üzerinden verir. Alan değişir, ama matematik ve hata bütçesi disiplini birebir aynıdır.`,
    },
    {
      id: 'ch12-s3',
      title: 'Saha Testi, Kabul ve Bias–Sigma Ayrımı',
      narration: `Kağıt üstünde kusursuz görünen hata bütçesinin son sınavı saha testidir. Test menzilinde yüksek hassasiyetli bir referans sistemle, örneğin diferansiyel GNSS veya optik izleyiciyle, sensörünüzün çıktısını zaman eşlemeli olarak karşılaştırırsınız. Referans sistem test edilen sensörden en az dört beş kat daha hassas olmalıdır ki kendi gürültüsü sonucu bozmasın. Elde edilen artık hataların ortalaması size sistematik sapmayı, yani biası verir; ortalama çıkarıldıktan sonraki karekök ortalama ise rastgele standart sapmayı, yani sigmayı ortaya koyar. Kısıtlı test sayısında örneklem sigmasının da bir güven aralığı olduğunu unutmadan ki-kare testiyle şartnameye uygunluk kanıtlanır. Eğer bias baskınsa kalibrasyona, sigma baskınsa sensör veya filtre ayarına dönülür.`,
    },
    {
      id: 'ch12-s4',
      title: 'Belirsizliği Yöneten Mühendisin 7 Altın Kuralı',
      narration: `Yolculuğumuzu mühendislik masanızın başucuna asabileceğiniz yedi altın kuralla kapatalım. Bir: sayıyı asla çıplak söyleme, her zaman bir sigma mı üç sigma mı belirt. İki: biası kalibre et, rastgele sigmayı filtrele ve bütçele. Üç: iki ve üç boyutta olasılığın düştüğünü asla unutma. Dört: bağımsız hatalarda RSS ile baskın varyansı avla, fark ölçümünde ortak hata iptalini kullan. Beş: uzun menzilde açısal hata, elektronik tarama kaybı ve veri yaşını birlikte takip et. Altı: analitik üç sigmayı mutlaka Monte Carlo ile çapraz doğrula. Yedi: arayüz isterini kara kutu ve test edilebilir biçimde yaz. Artık belirsizlikten korkmuyor, onu güvenilir sistemler kurmanın en keskin mühendislik aracı olarak yönetiyorsunuz.`,
    },
  ],
  quiz: [
    {
      q: 'Bir uçtan uca zincirde bağımsız 1σ bileşenleri: radar izi 60 m, veri yaşı + manevra 35 m ve INS sürüklenmesi 45 m ise, toplam 1σ ve 3σ konum belirsizliği yaklaşık kaç metredir?',
      options: [
        '1σ ≈ 140 m, 3σ ≈ 420 m',
        '1σ ≈ 82,8 m, 3σ ≈ 248,3 m',
        '1σ ≈ 46,7 m, 3σ ≈ 140,0 m',
        '1σ ≈ 75,0 m, 3σ ≈ 225,0 m',
      ],
      answer: 1,
      explain: 'σ_top = √(60² + 35² + 45²) = √(3600 + 1225 + 2025) = √6850 ≈ 82,76 m; 3σ = 3 × 82,76 ≈ 248,3 m.',
    },
    {
      q: 'Saha kabul testinde referans sisteme göre ölçülen 100 hatanın ortalaması +18 m, ortalama çıkarıldıktan sonraki standart sapması 4 m çıkmıştır. Toplam RMS hata ve en etkili düzeltme nedir?',
      options: [
        'RMS ≈ 18,4 m; öncelikle +18 m sistematik bias kalibrasyonla giderilmelidir',
        'RMS ≈ 4,0 m; sistem zaten mükemmeldir',
        'RMS ≈ 22,0 m; yalnızca filtre ağırlaştırılmalıdır',
        'RMS ≈ 14,0 m; örneklem sayısı azaltılmalıdır',
      ],
      answer: 0,
      explain: 'RMS = √(bias² + σ²) = √(18² + 4²) = √340 ≈ 18,44 m. Hatanın %95’ten fazlası sistematik sapmadan geldiği için en yüksek kazanç kalibrasyonla +18 m biası kaldırmaktır.',
    },
  ],
};
