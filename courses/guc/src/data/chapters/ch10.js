export default {
  id: 10,
  number: '10',
  label: 'TASARIM',
  title: 'DC-DC Dönüştürücü Tasarımı',
  subtitle: 'Spesifikasyondan şemaya ve ısıya: 48 V’tan 12 V / 10 A senkron buck tasarımı.',
  accent: '#ffbe6b',
  accent2: '#f472b6',
  lab: 'buckboost',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Spesifikasyon ve Topoloji Seçimi',
      narration: 'Tasarıma somut bir spesifikasyonla başlayalım: giriş 36 ila 60 volt, nominal 48 volt; çıkış 12 volt ve 10 amper; anahtarlama frekansı 300 kilohertz; endüktör akım dalgalanması çıkış akımının yüzde otuzu; çıkış dalgalanması yüzde birin altında; verim yüzde doksan dördün üzerinde. Giriş gerilimi çıkışın her zaman üzerinde olduğu için buck topolojisi uygundur. Görev oranı 60 voltta yüzde 20, 36 voltta yüzde otuz üç arasında değişir. Anahtarlar en az 60 volt görmeli, marjla 80 ila 100 voltluk MOSFET seçilmelidir. Düşük çıkış gerilimi ve yüksek akım nedeniyle diyot yerine senkron alt anahtar kullanmak verim için şarttır. Giriş ve çıkış kondansatörleri ile akım algılama da tasarıma dahildir. Spesifikasyon net olduğunda topoloji ve eleman seçimi kendiliğinden daralır.',
    },
    {
      id: 'ch10-s2',
      title: 'Endüktör Seçimi ve Dalga Formu',
      narration: 'Endüktör seçimi dalgalanma hedefiyle başlar. En yüksek giriş gerilimi olan 60 voltta görev oranı beşte birdir; giriş eksi çıkış 48 volt eder. Yüzde otuz dalgalanma 3 amperdir. Endüktans, 48 volt çarp 0,2 bölü 3 amper çarp 300 kilohertz eşittir yaklaşık 10,7 mikrohenri bulunur. Standart bir 12 mikrohenri değer seçilir; böylece dalgalanma 60 voltta 2,7 amper, 48 voltta 2,5 amper olur. Tepe akım 11,3 amperi, doygunluk akımı ise en az 14 amper olan bir çekirdek gerekir. Sarım direnci 8 miliohm seçilirse 10 amperde bakır kaybı 0,8 watt olur. Çekirdek kaybı, hava aralığı ve sıcaklık artışı birlikte değerlendirilir. Endüktör seçimi, doygunluk akımı ve sıcaklık artışıyla birlikte doğrulanır.',
    },
    {
      id: 'ch10-s3',
      title: 'Anahtar, Sürücü ve Snubber',
      narration: 'Anahtar seçimi gerilim marjı, iletim direnci ve kapı yükü arasında denge kurar. 48 voltluk barada 80 voltluk bir MOSFET rahat bir marj sağlar. Sıcak durumda iletim direnci 6 miliohm olan iki anahtarla toplam iletim kaybı yaklaşık 0,6 watt kalır. Anahtarlama kaybı; giriş gerilimi, akım, geçiş süreleri ve frekansla artar; 10 nanosaniyelik toplam geçişte bu yaklaşık 0,7 watt ekler. Kapı yükü 30 nanokülom, kapı gerilimi 10 volt ve frekans 300 kilohertz ise sürücü kaybı 0,09 watt olur. Yüksek hızlı anahtarlama, anahtar düğümündeki parazitik endüktans ve kapasiteyle halkalanma yapar; RC snubber veya yavaşlatılmış kapı direnci bu salınımı söndürür. Ölü zaman tipik olarak elli nanosaniyedir. Snubber ve kapı direnci, kayıp ile gürültü arasındaki dengeyi ayarlar.',
    },
    {
      id: 'ch10-s4',
      title: 'Çıkış Filtresi, Geri Besleme ve Bode',
      narration: 'Çıkış dalgalanması iki bileşenden gelir: endüktör akımının kondansatörü şarj etmesi ve eşdeğer seri direnç üzerindeki ani gerilim. İki yüz mikrofaradlık çıkış kapasitesi ve yaklaşık 5 miliohm eşdeğer dirençle dalgalanma 5,6 milivolt kapasitif ve 13,5 milivolt dirençli bileşenle toplam 19 milivolt, yani yüzde 0,16 olur. Giriş filtresi 12 mikrohenri ve 200 mikrofaradın rezonansı 3,2 kilohertz çevresindedir; ESR sıfırı 159 kilohertzdedir. Kesişim frekansı 30 kilohertz, yani anahtarlama frekansının onda biri seçilir; tip üç kompanzatör faz payını elli derecenin üzerine çıkarır. Beş amperlik yük sıçramasında gerilim sapması ve toparlanma süresi benzetimle doğrulanır. İyi bir dönüştürücü, iyi bir spesifikasyon ve ölçümle başlar. Ölçüm ve benzetim örtüşmeden tasarım tamamlanmış sayılmaz.',
    },
  ],
  quiz: [
    {
      q: '60 V girişten 12 V çıkışa, 300 kHz’de ve %30 dalgalanma hedefiyle (ΔI = 3 A) çalışacak CCM buck için gereken endüktans yaklaşık kaç µH’dir?',
      options: [
        '3,3 µH',
        '5,3 µH',
        '10,7 µH',
        '21,3 µH',
      ],
      answer: 2,
      explain: 'En yüksek giriş geriliminde D = V_out/V_in = 12/60 = 0,2 olur. L = (V_in − V_out)·D / (ΔI·f) = (60 − 12) × 0,2 / (3 × 300.000) = 9,6 / 900.000 ≈ 10,7 µH bulunur. Standart 12 µH seçilirse dalgalanma biraz daha da düşer.',
    },
    {
      q: '12 V / 10 A çıkışlı bir buck’ta ΔI = 3 A, C_out = 200 µF ve ESR = 5 mΩ ise kapasitif ve ESR kaynaklı tepe-tepe çıkış dalgalanması yaklaşık ne kadardır?',
      options: [
        '≈ 2,5 mV',
        '≈ 19 mV (5,6 mV kapasitif + 13,5 mV ESR)',
        '≈ 150 mV',
        '≈ 1,2 V',
      ],
      answer: 1,
      explain: 'Kapasitif bileşen ΔI/(8·f·C) = 2,7 / (8 × 300.000 × 200×10⁻⁶) ≈ 5,6 mV’tur (60 V girişte ΔI ≈ 2,7 A). ESR bileşeni ΔI·ESR ≈ 2,7 × 0,005 ≈ 13,5 mV’tur. Toplam ≈ 19 mV, yani 12 V’un yalnızca %0,16’sıdır.',
    },
  ],
};
