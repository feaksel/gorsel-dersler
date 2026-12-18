# Sıfırdan Gigabit’e · Bilgiden optik ağa

Bu dört bölümde aynı soruyu izliyoruz. Bir saniyede kaç **yeni** bit, hangi hata olasılığıyla karşıya ulaşır? Hızlarda ondalık ön ekler kullanılır. Her sahne için 50 saniye ayrılır. İlk 8 saniyede soru görünür, sonraki 27 saniyede anlatıyla birlikte düzenek çalışır, son 15 saniyede deneyin ilk sonucu gösterilir. Öğrenci kontrolü devralınca ses durur. Turkuaz sürekli çizgi gönderileni, kehribar kesikli çizgi bozulmayı, mor halkalar alıcının kararını gösterir. Renklerin yanında şekil ve metin de kullanılır.

## 5 · Enformasyonun Fiziği

### Bilgi paketi

Claude Shannon’ın 1948’de Bell System Technical Journal’ın temmuz ve ekim sayılarında yayımlanan *A Mathematical Theory of Communication* çalışması, kaynağın istatistiği ile kanalın güvenilir taşıma sınırını aynı modelde buluşturdu. İkili bilgi birimi (binary digit, bit) eş olasılıklı iki seçenek arasındaki belirsizliğe karşılık gelir. Ayrık rastgele değişken X’in x sonucunun olasılığı p(x) ise özbilgi (self-information) ve entropi (entropy) şöyledir.

$$I(x)=-\log_2 p(x),\qquad H(X)=-\sum_x p(x)\log_2 p(x).$$

Toplam olası sonuçlar üzerindedir, sıfır olasılıklı terim sıfır kabul edilir. Birimler bit ve bit/kaynak simgesidir. Bağımlı dizilerde geçmiş bilindiğinde kalan belirsizliği ölçen entropi hızı (entropy rate) önemlidir. Kayıpsız kaynak kodlamada (lossless source coding) Huffman yöntemi en düşük olasılıklı iki düğümü tekrar tekrar birleştirir. İkili ön ek kodunda (prefix code) hiçbir sözcük diğerinin başlangıcı olamaz. Optimum tek simgeli kodun ortalama uzunluğu L için H ≤ L < H+1 geçerlidir, tek sonuçlu durumda boş sözcüğe izin verilir.

**Örnek 1.** A, B, C, D olasılıkları sırasıyla 1/2, 1/4, 1/8, 1/8 olsun. 0, 10, 110, 111 kodlarıyla L = 0,5×1 + 0,25×2 + 0,25×3 = 1,75 bit/simge elde edilir. Bu dağılımda H de 1,75’tir. Sabit iki bite göre beklenen tasarruf %12,5’tir. Kod tablosunu taşıma maliyeti hesaba katılmamıştır.

Toplamsal beyaz Gauss gürültüsü (additive white Gaussian noise, AWGN) işarete eklenir, incelenen bantta düz güç spektrumuna ve Gauss genlik dağılımına sahiptir. Shannon–Hartley bağıntısında kapasite (channel capacity) C bit/s, bant genişliği (bandwidth) B hertz, S alınan ortalama işaret gücü ve N aynı banttaki gürültü gücüdür. İşaret-gürültü oranı (signal-to-noise ratio, SNR) doğrusal alınır.

$$C=B\log_2(1+S/N),\qquad N=kTB.$$

İkinci eşitlik uyumlu yükte kullanılabilir termal gürültü (thermal noise) içindir. k = 1,380649×10⁻²³ J/K Boltzmann sabiti, T mutlak sıcaklık, B burada eşdeğer gürültü bant genişliğidir. 290 K’de kT yaklaşık −174 dBm/Hz eder. dBm, 1 mW referanslı güç düzeyidir. Gürültü faktörü (noise factor) F giriş SNR’sinin çıkış SNR’sine oranıdır. Gürültü sayısı (noise figure) NF = 10 log₁₀ F desibeldir.

**Örnek 2.** 290 K kaynak, 20 MHz bant ve 5 dB NF için girişe indirgenmiş toplam gürültü −174 + 73,01 + 5 ≈ −96 dBm’dir. −76 dBm işaretle fark 20 dB, doğrusal oran 100 olur. İdeal eşdeğer kanal kapasitesi 20×10⁶ log₂(101) ≈ 133,2 Mbit/s çıkar. Bu değer uygulama hızını garanti etmez.

İleri hata düzeltme (forward error correction, FEC) düzenli fazlalık ekler. Kod oranı (code rate) r, bilgi biti sayısının iletilen kod biti sayısına oranıdır.

| Yöntem | Alıcının kullandığı yapı ve sınır |
|---|---|
| Üçlü tekrar (repetition) | Çoğunluk tek ters dönmeyi düzeltir, r = 1/3. |
| Hamming(7,4) | Üç eşlik denetiminin sendromu (syndrome) tek hatanın yerini verir. Çift hatada standart düzeltici yanılabilir. |
| Reed–Solomon | Sonlu cisimde simgelerle çalışır. 2t denetim simgesi konumu bilinmeyen t simge hatasını düzeltebilir. |
| Evrişimli kod (convolutional code) ve Viterbi | Bellekli kodlayıcının kafes diyagramında (trellis) birikimli metriği en iyi yolu seçer. |
| Turbo | Araya serpiştirici (interleaver) ile bağlanan bileşen çözücüler olasılık bilgisi alışverişi yapar. |
| Düşük yoğunluklu eşlik denetimi (low-density parity-check, LDPC) | Seyrek graf üzerinde yinelemeli mesajlaşma yapar. |
| Kutupsal kod (polar code) | Sentetik bit kanallarını güvenilirliklerine göre ayırır, zayıf konumlara bilinen bitler koyar. |

Kodlama kazancı (coding gain), aynı hedef bit hata oranında (bit error rate, BER) gerekli bilgi biti enerjisi/gürültü yoğunluğu oranındaki dB tasarrufudur. Enerji, hız, bant ve gecikme koşullarını belirtin. Shannon sınırı (Shannon limit) ideal AWGN için spektral verim η = R/B sıfıra yaklaşırken E_b/N₀ ≥ (2^η−1)/η → ln 2 ≈ −1,59 dB biçimindedir. R bilgi hızı, E_b = S/R, N₀ = N/B tek taraflı gürültü güç yoğunluğudur. −1,59 dB her hızdaki SNR eşiği değildir.

### Sahne planı

#### 5.1 · Sürprizin cetveli

**Hedef** — Olasılıktan ortalama bilgiye geçmek.

**Anlatı** — Bir sensörün yüz okumada doksan dokuz kez aynı mesajı verdiğini düşünün. Beklenen mesajın gelmesi bize çok az şey öğretir. Ender alarm daha fazla belirsizlik giderir, ama ortalamaya yalnızca görüldüğü sıklıkta katılır. Olasılıklar eşitlendiğinde iki sonuçlu kaynağın ortalama bilgisi bir bite ulaşır.

**Canvas ve deney** — Soldaki yüz kareyi sırayla çevirin, sağdaki iki çubuğun boyunu −log₂ p ile, enini p ile belirleyin. Alanları H eğrisinin altındaki tek şeride taşıyın. Alarm olasılığını sürükletin, uçlarda sonsuz yüksekliği kırık eksenle gösterin.

#### 5.2 · Dalların maliyeti

**Hedef** — Huffman ağacını kurup çözmek.

**Anlatı** — Dört mesaj için önce eşit uzunlukta adresler ayıralım. Şimdi en seyrek iki mesajı aynı dalın altına taşıyalım. Kökten yaprağa yürüdüğümüzde sık mesajın yolu kısalıyor. Alıcı her yaprakta köke dönerek boşluksuz dizinin sınırlarını bulabiliyor.

**Canvas ve deney** — Ağırlıklı dört diski alt sıraya dizin, birleşirken ebeveyni yukarı çıkarın. Sol kenarlara 0, sağa 1 yazın. Öğrenci 010111 dizisini tıklayarak çözsün, her yaprakta L sayacı güncellensin.

#### 5.3 · Alıcının duyduğu uğultu

**Hedef** — Gürültü yoğunluğu ile bütünleşik gücü ayırmak.

**Anlatı** — Antendeki işaret sabitken alıcı filtresini genişletelim. Her yeni frekans dilimi biraz daha gürültü getirir. Alıcının kendi devreleri de ölçülen oranı düşürür. Şimdi iki gücü aynı referans düzleminde karşılaştırıp kapasiteyi hesaplayabiliriz.

**Canvas ve deney** — Frekans ekseninde düz tabanı tarayın, filtre sınırlarını açarken taralı alanı güç göstergesine akıtın. B ve NF sürgüleriyle örnek 2’yi kurdurun. Bant iki katına çıktığında +3,01 dB etiketini yaklaştırın.

#### 5.4 · Hatanın adresi

**Hedef** — Eşlik denetimleriyle hata bulmak.

**Anlatı** — Yedi lambadan dördü mesajı, üçü denetimi taşıyor. Bir lamba ters döndüğünde onu izleyen denetimler birlikte alarm verir. Alarm bitlerini doğru sırada okuyunca hatanın adresini buluruz. İkinci bir hatada aynı mantığın nasıl yanlış bir karar verdiğini izleyelim.

**Canvas ve deney** — Lambaları 1–7 numaralandırın. Altlarına 1,3,5,7 ve 2,3,6,7 ve 4,5,6,7 kümelerini üç yatay bağlantı yolu olarak çizin. Öğrenci 5’i çevirince sendromu 101 gösterin, sonra 2’yi de çevirterek yanlış düzeltmeyi işaretleyin.

#### 5.5 · İki farklı bütçe

**Hedef** — Kaynak sıkıştırması ile kanal korumasını ilişkilendirmek.

**Anlatı** — Bir fotoğrafın küçük ayrıntılarından vazgeçmek ile paketin yolda bozulması farklı olaylardır. Kaynak kodlayıcı önce kabul ettiğimiz kaliteye göre bir temsil seçer. Kanal kodlayıcı o temsili korumak için yeni bitler üretir. İki aşamanın süresini birlikte ölçünce gecikmenin nerede doğduğunu görebiliriz.

**Canvas ve deney** — Sekiz çarpı sekiz gri pikselli deseni nicemleyin, çıkan bitleri kutulara ve eşlik bitlerini çizgili bölmelere yerleştirin. Gri düzey sayısı ve r değişince ortalama karesel hata ile gönderim süresini yan yana güncelleyin.

### Derinleşme · Bir sınırı deneyle okumak

Bir kaynağın ne kadar bilgi ürettiğini anlamak için önce gözlem birimini seçelim. Her milisaniyede bir örnek veren bir anahtar düşünün. Anahtar bazen dakikalarca açık kalıyor, sonra uzun süre kapanıyor. Gün sonunda açık ve kapalı süreler eşit olabilir. Tek bir örneğin entropisini hesaplarsanız bir bit bulursunuz. Oysa önceki örneği bilen bir alıcı, sıradaki değeri çoğu zaman doğru kestirir. Değişim zamanlarını kodlayan bir sistem bu bağımlılıktan yararlanır. Öğrencinin aynı histogramı veren iki farklı diziyi ekranda görmesi, zaman sırasının neden önemli olduğunu ortaya çıkarır.

Bu gözlemi sınamak için ilk diziyi bağımsız yazı tura atışlarından üretin. İkinci dizide bir önceki değeri yüzde doksan dokuz olasılıkla koruyun. İlk biti eşit olasılıkla seçin. İkinci kaynağın bir adım sonraki belirsizliği, değişti ve değişmedi sonuçlarının ikili entropisidir. Bu değer yaklaşık 0,081 bit eder. Uzun dizilerde başlangıç bitinin örnek başına bedeli küçülür. Bir örneği tek başına kodlayan ikili Huffman ağacında ise iki yaprak vardır ve her biri bir bit ister. Blokların birlikte kodlanması bu farkı azaltabilir.

Şimdi kaynak çıktısını bir radyo bağlantısına verelim. Kaynak saniyede bin örnek üretiyorsa ikinci modelin asimptotik bilgi üretimi saniyede yaklaşık seksen bir bittir. Kısa bir gözlemde art arda pek çok değişim görülebilir. Çıkış hızını sabitlemek isteyen bir tasarımcı tampon kullanır. Tampon dolduğunda oluşacak gecikmeyi yalnızca ortalama entropiye bakarak tahmin edemezsiniz. Sıkıştırılmış blok boylarının dağılımı ve izin verilen bekleme süresi de gerekir. Sesli bir görüşmede geç gelen kusursuz bir paket bile oynatıcı için işlevini kaybedebilir.

Kayıplı kodlamada hız–bozulma kuramı (rate–distortion theory) kabul edilen hata ölçüsünü açıkça modele ekler. R(D) = min I(X;Y) ifadesinde Y yeniden oluşturulan örnek, I(X;Y) karşılıklı bilgi (mutual information), D izin verilen ortalama bozulmadır. En küçük değer, beklenen d(X,Y) maliyeti D’yi aşmayan koşullu yeniden üretim dağılımları üzerinden alınır. Burada d iki örneğin ne kadar farklı olduğunu puanlar. Bir fotoğrafta iki gri değerin farkını kareye almak kolaydır. Aynı ölçü, küçük bir yazının okunabilirliğini her zaman iyi temsil etmez. Ölçüt seçimi uygulamanın amacından gelir.

Kaynak–kanal ayrımı (source–channel separation) uygun durağan belleksiz modellerde ve yeterince uzun bloklarla sıkıştırma ile korumayı ayrı tasarlamaya izin verir. Kaynağın saniyedeki örnek sayısı ile örnek başına gereken bit sayısı çarpıldığında elde edilen hız kanal kapasitesinin altında kalmalıdır. Kanalı kaynak örneği başına iki kez kullanabiliyorsanız bir kullanım başına verilen kapasiteyi de ikiyle çarpmalısınız. Birimleri eşitlemek, teorik sonucun yanlış yorumlandığı pek çok örneği daha hesap başlamadan düzeltir.

Deneyin son aşamasında aynı mesajı üç kez göndermeyi deneyin. Her gönderime aynı enerjiyi verirseniz toplam enerjiyi üç katına çıkarmış olursunuz. Bu durumda gözlenen iyileşmenin ne kadarını kodun sağladığını ayıramazsınız. Toplam bilgi biti enerjisini sabitleyin ve üç kopyaya paylaştırın. Alıcıda önce sert kararlarla çoğunluk oylaması yapın, ardından örnek genliklerini toplayarak karar verin. İkinci yöntem güvenilir gözlemlere daha çok ağırlık verir. Bağımsız eş varyanslı Gauss gürültüsünde uygun birleştirme, aynı toplam enerjili tek ikili iletimin performansını verir. Tekrarın bant maliyeti ise kalır.

Son grafikte her ölçüm noktasına gözlenen hata sayısını da yazın. On bin bitte hiç hata görmeyen bir deney, milyonda bir hata hedefini doğrulayamaz. Bağımsız denemelerde sıfır hata için yaklaşık yüzde doksan beş güven düzeyindeki üst sınır üç bölü deneme sayısıdır. Hatalar kümeleniyorsa bağımsızlık varsayımını yeniden inceleyin. Bu küçük istatistik notu, simülasyon ekranında sıfıra düşen eğrinin yanlış bir güven yaratmasını önler.

Deney raporunda kaynak modeli, kanal modeli ve karar kuralı için birer satır ayırın. Her satırda hangi varsayımı değiştirdiğinizi belirtin. Örneğin hataları bağımsız üretmek yerine kısa kümeler halinde üretirseniz aynı ortalama hata oranında paket kaybının nasıl değiştiğini ayrıca ölçebilirsiniz.

### Kaynakça · Erişim 16 Aralık 2026

- [Shannon, 1948, özgün makale ve kanal teoremleri](https://web.mit.edu/6.441/spring05/reading/shannon1948.pdf)
- [MIT 6.441, bilgi kuramı, sıkıştırma ve hız–bozulma](https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/5d8f16adc3385c9ff2975b121bd620e4_MIT6_441S16_course_notes.pdf)
- [Analog Devices, alıcı duyarlılığı ve gürültü sayısı](https://www.analog.com/en/resources/technical-articles/2022/07/16/08/01/improving-receiver-sensitivity-with-external-lna.html)

## 6 · Modülasyonun Sanatı

### Bilgi paketi

Temel bant (baseband) modeli sıfır frekans çevresindedir. Geçiş bandına (passband) taşırken eş fazlı (in-phase) I ve dik fazlı (quadrature) Q bileşenleri aynı taşıyıcının iki dik izdüşümünü sürer. j² = −1, t zaman, f_c taşıyıcı frekansı olmak üzere karmaşık zarf (complex envelope) z = I+jQ ve gerçek dalga şöyledir.

$$s(t)=I(t)\cos(2\pi f_c t)-Q(t)\sin(2\pi f_c t).$$

Fazör (phasor) oku z’yi, işaret takımyıldızı (constellation) olası simge merkezlerini gösterir. Genlik kaydırmalı anahtarlama (amplitude shift keying, ASK) genliği seçer. Aç-kapa anahtarlaması (on-off keying, OOK) bir seviyeyi sıfırlar. Frekans kaydırmalı anahtarlama (frequency shift keying, FSK) farklı tonlar seçer. Faz kaydırmalı anahtarlamanın (phase shift keying, PSK) ikili, dört ve sekiz fazlı biçimleri BPSK, QPSK ve 8PSK sırasıyla 1, 2, 3 bit/simge taşır. Darbe genlik modülasyonu (pulse amplitude modulation, PAM) tek eksende seviyeler kullanır. Dik genlik modülasyonu (quadrature amplitude modulation, QAM) iki ekseni birleştirir.

| Kare QAM mertebesi M | 16 | 64 | 256 | 1024 | 4096 |
|---|---:|---:|---:|---:|---:|
| Eksen başına seviye | 4 | 8 | 16 | 32 | 64 |
| İkili etiket uzunluğu log₂ M | 4 | 6 | 8 | 10 | 12 |

Eş olasılıklı sabit etiketlemede simge hızı R_s baud ise bilgi hızı R = r R_s log₂ M olur, pilotlar ve ek alanlar hariçtir. Spektral verimlilik (spectral efficiency) R/B bit/s/Hz’dir. Nyquist ölçütü birleşik darbenin diğer tam simge anlarında sıfır olmasını ister. Darbe şekillendirme (pulse shaping) için verici ve uyumlu alıcıda kök yükseltilmiş kosinüs (root raised cosine, RRC) filtreleri birleşince yükseltilmiş kosinüs oluşur. Taşıyıcı çevresindeki ideal toplam genişlik B = (1+α)R_s, α sıfır ile bir arasındaki yuvarlanma katsayısıdır (roll-off). Göz diyagramı (eye diagram) üst üste çizilmiş simge aralıklarıyla gürültü ve zamanlama payını gösterir.

**Örnek 1.** 64-QAM, 5 MBd, r = 3/4 ve α = 0,2 ile R = 22,5 Mbit/s, B = 6 MHz, verim 3,75 bit/s/Hz olur. Altı bitlik simge etiketi tek başına verimi belirlemez.

Tepe/ortalama güç oranı (peak-to-average power ratio, PAPR) bir gözlemde en büyük |z|² değerinin ortalama |z|² değerine oranıdır. Hata vektörü büyüklüğü (error vector magnitude, EVM) için ideal a_i ve düzeltilmiş ölçüm y_i aynı i simgesine aittir.

$$\mathrm{EVM}_{rms}=\sqrt{\frac{\sum_i|y_i-a_i|^2}{\sum_i|a_i|^2}},\qquad P_b=Q_G(\sqrt{2E_b/N_0}).$$

İkinci ifade eşzamanlı algılanan kodsuz BPSK’nin AWGN bit hata olasılığıdır. Q_G standart normal değişkenin argümanı aşma olasılığıdır. Gray etiketli QPSK aynı E_b/N₀ için aynı eğriyi verir. Kanal eşitleme (equalization) gecikmiş kopyaların etkisini azaltır, derin frekans çukurlarında tersleme gürültüyü büyütebilir.

Dik frekans bölmeli çoğullama (orthogonal frequency-division multiplexing, OFDM) faydalı süre T_u boyunca Δf = 1/T_u aralıklı tonlar kullanır. Ters hızlı Fourier dönüşümü (inverse fast Fourier transform, IFFT) zaman örneklerini üretir, FFT tonları ayırır. Döngüsel ön ek (cyclic prefix, CP) son örnekleri başa kopyalar. Uygun zamanlama ve yeterli CP ile zamanla yaklaşık sabit kanalda her ton tek karmaşık katsayıyla eşitlenebilir. OFDMA çok kullanıcılı erişimde zaman ve ton gruplarını paylaştırır. Su doldurma (water-filling) bilinen paralel kanallarda toplam güç kısıtıyla P_i = max(0, μ−N_i/|h_i|²) seçer. P_i ton gücü, N_i ton gürültüsü, h_i kanal genlik katsayısı, μ toplam gücü sağlayan ortak düzeydir.

**Örnek 2.** Δf = 15 kHz seçilirse T_u ≈ 66,67 µs olur. Öğretim amacıyla 5 µs CP ekleyince faydalı süre oranı 66,67/71,67 ≈ %93,0’dır. 600 veri tonu ve QPSK ile kodlama öncesi hız 1200/71,67 µs ≈ 16,74 Mbit/s olur.

Yayılı spektrum (spread spectrum) doğrudan dizide (direct-sequence spread spectrum, DSSS) her biti hızlı çiplerle çarpar, frekans atlamada (frequency-hopping spread spectrum, FHSS) taşıyıcıyı bilinen sırayla değiştirir. Kod bölmeli çoklu erişimde (code-division multiple access, CDMA) hizalı Walsh dizilerinin iç çarpımı sıfırdır. Gecikme bu avantajı bozabilir.

Tek giriş tek çıkış (single-input single-output, SISO), tek giriş çok çıkış (SIMO), çok giriş tek çıkış (MISO) ve çok giriş çok çıkış (multiple-input multiple-output, MIMO) sırasıyla verici ve alıcı anten sayılarını sınıflandırır. Uzamsal çoğullama (spatial multiplexing) bağımsız akışlar, çeşitlilik (diversity) yedek gözlemler, hüzmeleme (beamforming) yönlü toplama sağlar. Büyük ölçekli MIMO (massive MIMO) çok sayıda antenle birden fazla kullanıcıyı ayırabilir. Eşit güç ve beyaz gürültü altında anlık verim log₂ det(I + ρHHᴴ/n_t) olur. I alıcı boyutlu birim matris, H normalize kanal matrisi, Hᴴ eşlenik devriği, n_t verici anten sayısı, ρ toplam referans SNR’si, det determinanttır. Yüksek SNR’de log₂ρ önündeki katsayı kanalın rankıdır. Bağlantı uyarlaması (link adaptation) içinde uyarlamalı modülasyon ve kodlama (adaptive modulation and coding, AMC) ölçümlerden mertebe ve kod oranı seçer.

### Sahne planı

#### 6.1 · Dönen okun gölgesi

**Hedef** — I/Q ile gerçek dalgayı eşlemek.

**Anlatı** — Bir okun ucunu düzlemde istediğiniz noktaya getirin. Ok taşıyıcıyla dönerken yatay gölgesi bir sinüs dalgası çizer. Uzunluğu değiştirince genlik, başlangıç açısını değiştirince faz değişir. Dönüş hızını değiştirirseniz başka bir tona geçersiniz.

**Canvas ve deney** — Birim çemberdeki ucun izdüşümünü kayan zaman izine bağlayın. I ve Q tutamaçlarıyla s(t) terimlerini aydınlatın. OOK, FSK ve BPSK düğmeleri aynı 1010 dizisini oynatsın.

#### 6.2 · Noktalar sıklaşınca

**Hedef** — Karar mesafesini görünür kılmak.

**Anlatı** — Aynı ortalama güce sahip iki takımyıldız seçelim. Daha çok nokta yerleştirdiğimizde komşular yaklaşır. Aynı gürültü oku artık bir karar sınırını geçebilir. Alıcının yanlış simge seçmesiyle kaç bitin değiştiğini etiketten okuyabiliriz.

**Canvas ve deney** — Normalize 16 ve 256-QAM ızgaralarını çapraz geçişle değiştirin. Bir örneğe en yakın dört merkezi büyüteçte gösterin. Gürültü sürgüsü aynı rastgele örneklerle EVM ve BER grafiklerini beslesin.

#### 6.3 · Gözün açıldığı an

**Hedef** — Simge zamanlaması ve eşitlemeyi bağlamak.

**Anlatı** — Darbelerin kuyrukları komşu aralıklara uzanıyor. Doğru anda örneklediğimizde komşuların katkısı sıfıra inebilir. Gecikmiş bir kopya ekleyince bu düzen değişir. Eşitleyicinin ardından göz açıklığını tekrar ölçelim.

**Canvas ve deney** — PAM4 izini iki simgelik parçalar halinde katlayın, saydam yüz izi üst üste bindirin. Düşey imleci sürükletin. Gecikmiş yankıyı açınca önce ve sonra gözlerini ortak ölçekte gösterin.

#### 6.4 · Birbirine değen tonlar

**Hedef** — Ortogonallik ile koruma süresini ayırmak.

**Anlatı** — Her tonun spektrumu komşusunun merkezinde sıfırdan geçiyor. Alıcı tam pencere boyunca topladığında diğer tonun etkisi siliniyor. Bir önceki bloktan kalan yankı bu hesabı bozabilir. Bloğun sonunu başa ekleyip alıcı penceresini yeniden yerleştirelim.

**Canvas ve deney** — Sekiz sinc eğrisinin sıfırlarını FFT sütunlarına hizalayın. Son dört örneği kopyalayıp taralı CP alanına taşıyın. Yankı gecikmesi CP’yi aşınca komşu kutulardaki hata gücünü artırın, toplam dalgada PAPR tepesini işaretleyin.

#### 6.5 · Aynı anda iki konuşma

**Hedef** — Kod ve frekansla kullanıcı ayırmak.

**Anlatı** — İki kullanıcı aynı anda farklı Walsh dizileri gönderiyor. Alıcı aradığı diziyi toplamla çarpıp topluyor. Bir kullanıcı geç geldiğinde diğerinin katkısı tam silinmeyebilir. Şimdi aynı kullanıcıları ayrı zaman ve frekans kutularına yerleştirelim.

**Canvas ve deney** — (+,+,−,−) ve (+,−,−,+) çiplerini basamaklı şeritler halinde toplayın. İkinci şeridi döngüsel bir çip kaydırın. OFDMA görünümünde kutuları kullanıcılara sürükletin, FHSS seçilince her zaman sütununda etkin tonu değiştirin.

#### 6.6 · İki anten kaç yol eder?

**Hedef** — Kanal rankına göre akış seçmek.

**Anlatı** — İki alıcı birbirinden farklı karışımlar duyduğunda iki bilinmeyeni çözebiliriz. Karışımlar benzeştikçe küçük ölçüm hataları büyür. Bu koşulda tek akışı güçlendirmek daha çok doğru paket getirebilir. Alıcı geri bildirimine göre hem akış sayısını hem kod oranını değiştirelim.

**Canvas ve deney** — İki anten çifti arasındaki dört yolu kalınlık ve faz halkalarıyla çizin. H sütunlarını iki ok olarak yakınlaştırın. Yansıtıcıyı sürükledikçe tekil değerleri, seçilen QAM’ı ve başarılı bit sayısını yenileyin.

### Derinleşme · Alıcının karar masası

Bir takımyıldız grafiği gördüğünüzde ilk iş eksenlerin nasıl ölçeklendiğini sorun. On altı noktalı kare bir düzeni her eksende eksi üç, eksi bir, artı bir ve artı üç değerleriyle kurabilirsiniz. Bir eksenin ortalama karesi beştir. İki ekseni topladığınızda simge başına ortalama enerji on çıkar. Bütün koordinatları onun kareköküne bölerseniz ortalama enerji bir olur. Daha yüksek mertebeye geçtiğinizde aynı normalleştirmeyi yeni noktalar için yeniden yapın. Aksi halde daha sık bir düzen denerken farkında olmadan verici gücünü de artırabilirsiniz.

Alıcı en yakın merkezi seçtiğinde aslında bir istatistiksel varsayım kullanır. Eş olasılıklı simgeler ve her iki eksende eş varyanslı bağımsız Gauss gürültüsü altında Öklid uzaklığı uygun karar ölçüsüdür. Noktaların çevresindeki bulutlar elips biçimindeyse bir eksendeki sapma diğerinden daha olağan olabilir. Alıcı bu bilgiyle uzaklıkları ağırlıklandırabilir. Bütün bulutların ortak açıyla dönmesi taşıyıcı faz hatasını düşündürür. Dış noktaların merkeze doğru bükülmesi güç yükseltecinin sıkışmasına işaret edebilir. Bu görsel belirtiler sonraki ölçümü seçmeye yardım eder.

Bir kod çözücü için kararın güveni de önemlidir. Sınırın hemen sağındaki örnek ile ideal merkezin yanındaki örnek aynı biti üretebilir. İlkine daha az güvenmek mantıklıdır. Yumuşak karar (soft decision) alıcısı, her bitin sıfır ve bir olma olasılıklarının oranını logaritmik ölçekte aktarabilir. İşaret hangi değerin öne çıktığını, mutlak büyüklük tercihin gücünü ifade eder. Kullanılan işaret uzlaşmasını verici test dizisiyle doğrulamak gerekir. Ters çevrilmiş güven işaretleri, çok temiz bir kanalda bile kod çözücüyü yanıltabilir.

Çok taşıyıcılı bir sistemde aynı düşünceyi frekans eksenine taşıyın. Bir yansıma belli tonlarda doğrudan yolu desteklerken başka tonlarda onu söndürebilir. Pilot (pilot symbol) adı verilen bilinen simgeler o anki kanalın ölçülmesine yardım eder. Alıcı ölçümler arasında kestirim yapar. Hareket arttıkça eski ölçümler geçerliliğini yitirir. Pilotları sıklaştırmak izlemeyi iyileştirir, ancak veri için kalan kaynakları azaltır. Öğrenci pilot aralığını değiştirirken başarılı paketlerden hesaplanan hızı izlerse bu ödünleşimi doğrudan görebilir.

Su doldurma deneyinde her tonu tabanı farklı yükseklikte bir kap olarak çizin. Taban yüksekliği, o tondaki gürültünün kanal güç kazancına bölümüdür. Eşit genişlikli kaplara ortak bir seviyeye kadar su dökün. En yüksek tabanlar kuru kalabilir. Su miktarı toplam verici gücünü temsil eder. Bu çözüm vericinin kanal durumunu bildiği ve toplam kapasiteyi büyütmeye çalıştığı ideal duruma aittir. Gerçek bir erişim sistemi ayrıca kullanıcılar arasında hizmet paylaşımı, ton başına güç sınırları ve sınırlı sayıda modülasyon seçeneğiyle uğraşır.

Gönderim zincirinin sonunda yükselteci de hesaba katın. Çok sayıda ton aynı anda benzer faza geldiğinde kısa süreli büyük bir tepe doğabilir. Sayısal örnekler arasındaki tepeleri yakalamak için dalgayı daha sık örnekleyin. Yükseltecin doğrusal çalışma bölgesinde kalmak isteyen mühendis ortalama çıkış gücünü azaltabilir. Tepeleri kırpmak ise bant içinde hata üretir ve komşu bantlara enerji yayabilir. Bu yüzden EVM grafiğinin yanına güç spektrumunu eklemek iyi bir laboratuvar alışkanlığıdır.

Son olarak AMC kararını ölçümden bir paket sonra uygulayın. Hızlı değişen kanalda yüksek mertebe seçimi yürürlüğe girdiğinde koşullar kötüleşmiş olabilir. Yeniden gönderilen paketlerin süresini hesaba katın ve yalnızca ilk kez teslim edilen veri bitlerini sayın. Bu ölçü faydalı veri hızını (goodput) verir. İki farklı eşik tablosunu aynı kanal kaydı üzerinde çalıştırarak karar gecikmesinin maliyetini adil biçimde karşılaştırabilirsiniz.

Karşılaştırmanın sonunda her düzenin hangi koşullarda seçildiğini bir tabloya kaydedin. Bir sütuna kanal ölçümünü, ikinci sütuna vericinin kararını, üçüncü sütuna paketin sonucunu yazın. Özellikle başarısız paketlerden hemen önceki ölçümlere bakın. Eski bir ölçüme göre alınmış karar ile doğru zamanda alınmış aşırı iyimser bir kararı böylece ayırabilirsiniz.

### Kaynakça · Erişim 16 Aralık 2026

- [MIT 6.450, kanallar ve modülasyon](https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/1e8d60eb6c0a68cc48e81af039fd4af6_book_6.pdf)
- [Tse ve Viswanath, Fundamentals of Wireless Communication, özellikle 3–5 ve 7–10. bölümler](https://stanford.edu/~dntse/wireless_book)

## 7 · Bakırın Sınırları

### Bilgi paketi

Bükümlü çift (twisted pair) dengeli bir iletim hattıdır. Diferansiyel işaret (differential signal) V_d = V₁−V₂, ortak kip (common mode) V_c = (V₁+V₂)/2 olarak tanımlanır. V₁ ve V₂ aynı referansa göre iki iletken gerilimidir. Burgu, dış alanın iki tele bağlaşımını ortalamaya yardım eder. Ortak kip bastırma oranı (common-mode rejection ratio, CMRR) diferansiyel kazancın ortak kip kazancına mutlak oranının 20 log₁₀ katıdır. Hat dengesizliği ortak kipi fark işaretine dönüştürebilir.

Karakteristik empedans (characteristic impedance) Z₀ dengeli Ethernet çiftinde nominal 100 Ω, kablo televizyonunun eş eksenli kablosunda (coaxial cable) 75 Ω’dur. Koaksiyelde merkez iletkeni dielektrik, dış iletken ve kılıf çevreler. Ekranlama (shielding) işaretinde eğik çizgiden önce ortak ekran, sonra çift ekranı belirtilir. U/UTP ekransız, F/UTP ortak folyolu, S/FTP ortak örgülü ve her çifti folyoludur.

| Bileşen kategorisi | Belirtim üst frekansı | Örnek kanal uygulaması |
|---|---:|---|
| Cat 5e | 100 MHz | 1000BASE-T, 100 m |
| Cat 6 | 250 MHz | 1G, 100 m. 10G mevcut tesisatta yabancı çapraza bağlı olarak yaklaşık 37–55 m değerlendirilir. |
| Cat 6A | 500 MHz | 10GBASE-T, 100 m |
| Cat 7 | 600 MHz | ISO/IEC Sınıf F, 10G, 100 m. TIA kategori dizisinde yer almaz. |
| Cat 8 | 2000 MHz | 25G/40GBASE-T, iki bağlantılı 30 m kanal |

Kanal uzunluğu ara bağlantı kablolarını da kapsar. Frekans sınırı kablolama test aralığını bildirir. Fiziksel katman (physical layer, PHY) kodlama ve çift sayısıyla bit hızını belirler.

| IEEE dönüm noktası | Bir yönde taşıma |
|---|---|
| 802.3i, 1990, 10BASE-T | Manchester kodu her bit ortasında geçiş üretir. Ayrı gönderme ve alma çiftleri kullanılır. |
| 802.3u, 1995, 100BASE-TX | Dört bit beş kod bitine çevrilir (4B5B), karıştırma ve üç seviyeli geçiş kodu (multi-level transmit, MLT-3) ile 125 MBd oluşur. |
| 802.3ab, 1999, 1000BASE-T | Dört çiftte eşzamanlı çift yönlü 125 MBd, dört boyutlu kafes kodlu PAM-5. Ortalama 2 bilgi biti/çift/simge. |
| 802.3an, 2006, 10GBASE-T | Dört çiftin her birinde 800 MBd ve 16 genlik düzeyi. İki boyutlu 128-DSQ eşlemesi, LDPC, çerçeveleme, eğitim ve yankı giderme kullanılır. |

**Örnek 1.** Gigabitte 4×125×2 = 1000 Mbit/s. 10G’de 10 000/(4×800) = 3,125 bilgi biti/çift/simge. İki PAM-16 koordinatının 256 olası birleşiminden 128 nokta seçilince 7 etiket biti iki koordinata dağılır. Kod ve çerçeve ek yükü öncesindeki 3,5 ile 3,125 arasındaki fark buradan izlenebilir. DSL benzerliği eğitim ve eşitlemededir. Ethernet’in kendi çerçeve yapısı vardır.

Ekleme kaybı (insertion loss) girişten çıkışa güç azalmasıdır. Yakın uç ve uzak uç çapraz konuşma (near-end/far-end crosstalk, NEXT/FEXT) başka bir çiftin sırasıyla verici tarafında ve karşı uçta ölçülen bağlaşımıdır. Yabancı çapraz konuşma (alien crosstalk) komşu kablolardan gelir. Yük empedansı Z_L için gerilim yansıma katsayısı Γ ve geri dönüş kaybı (return loss) RL şöyledir.

$$\Gamma=(Z_L-Z_0)/(Z_L+Z_0),\qquad RL=-20\log_{10}|\Gamma|.$$

**Örnek 2.** 100 Ω hattı 120 Ω ile sonlandırınca Γ = 20/220 ≈ 0,091 ve RL ≈ 20,83 dB olur. Gelen gücün yaklaşık %0,83’ü yansır. Büyük RL daha az yansıma gösterir.

Sayısal abone hattı (digital subscriber line, DSL) ailesinde ayrık çok tonlu iletim (discrete multitone, DMT) tonlara farklı bit sayıları yükler. Tipik asimetrik ADSL’de yaklaşık 1,1 MHz, ADSL2+’ta 2,2 MHz üst sınır görülür. VDSL2’de 17a ve 35b profilleri yaklaşık 17,7 ve 35,3 MHz’e uzanır. Bant planı (band plan) yönlere ayrı aralıklar ayırır. G.fast kısa hatlarda 106 veya 212 MHz profilleri ve zaman bölmeli çift yön (time-division duplex, TDD) kullanır. Kablo üzerinden veri hizmeti arabirimi belirtimi (Data Over Cable Service Interface Specification, DOCSIS) 3.1’de aşağı yönde OFDM, yukarı yönde OFDMA ve uygun tonlarda 4096-QAM gibi yoğun düzenler vardır.

Ethernet üzerinden güç (Power over Ethernet, PoE) doğru akımı çift üzerinde ortak kipte taşır. IEEE 802.3af, at, bt Tip 3 ve bt Tip 4 için en yüksek sınıflarda kaynak/cihaz güçleri sırasıyla 15,4/12,95 W, 30/25,5 W, 60/51 W ve 90/71,3 W’tır. Elektromanyetik uyumluluk (electromagnetic compatibility, EMC) yayım ve bağışıklığı kapsar. Elektromanyetik girişim (electromagnetic interference, EMI) açısından çift dengesi, uçta burgunun korunması, ekran sürekliliği ve uygun eşpotansiyel bağlantı önemlidir.

### Sahne planı

#### 7.1 · İki tele aynı uğultu

**Hedef** — Ortak kipin çıkarılmasını izlemek.

**Anlatı** — İki tel aynı işareti ters yönlerde taşıyor. Yakındaki bir kaynak iki gerilimi birlikte yukarı itiyor. Alıcı farkı aldığında ortak katkı kayboluyor. Tellerden biri daha çok etkilenirse çıkışta küçük bir kalıntı beliriyor.

**Canvas ve deney** — Sinüs biçimli iki telin üstten geçen kısmını dönüşümlü kalınlaştırın. Üç osiloskop izinde V₁, V₂ ve farkı kaydırın. Bağlaşım dengesini %100’den %80’e indirterek kalan uğultuyu ölçtürün.

#### 7.2 · Aynı prizde dört nesil

**Hedef** — Baud ile bit hızını ayırmak.

**Anlatı** — Manchester’da saat bilgisi bitin ortasındaki geçişte saklıdır. Sonraki nesilde dört veri bitine beş kod biti ayrılır. Gigabit bağlantıda dört çift birlikte çalışır. On gigabitte hem simgeler hızlanır hem alıcının ayırdığı gerilim seviyeleri çoğalır.

**Canvas ve deney** — Dört yatay izde yön oklarını hareket ettirin. Nesil seçilince dikey ölçeği 3, 5 veya 16 seviyeye geçirin. Bir simge aralığını dondurup toplam hız formülündeki üç çarpanı seçtirin.

#### 7.3 · Yankı hangi uçta?

**Hedef** — Yansıma ile çiftler arası girişimi ayırmak.

**Anlatı** — Kısa bir darbe bağlantı noktasında kısmen geri dönüyor. Aynı sırada komşu çiftte küçük bir kopya oluşuyor. Hangi hatta ve hangi uçta ölçtüğümüz sorunun adını belirler. Şimdi dışarıdan ikinci bir kabloyu demete yaklaştıralım.

**Canvas ve deney** — İki kablo kesiti ve üç paralel çizgi üzerinde darbe paketlerini yürütün. Dört ölçüm ucuna farklı zaman damgaları koyun. Z_L değişince Γ işaretine göre yankıyı ters çevirin, komşu kablo mesafesini bağımsız ayarlatın.

#### 7.4 · Telefon hattındaki küçük kanallar

**Hedef** — DMT bit yüklemesi ve yön paylaşımını anlamak.

**Anlatı** — Modem açıldığında farklı frekansları tek tek ölçüyor. Temiz tonlara uzun etiketler, gürültülü tonlara kısa etiketler veriyor. Hat uzadıkça yüksek frekansların payı genellikle azalıyor. Aynı spektrumu iki yöne zamanla paylaştırmanın sonucunu da görelim.

**Canvas ve deney** — Altmış dört temsili tonun üstüne bit blokları yığın. Dar bant girişimini fareyle gezdirin. VDSL2 görünümünde yönleri tarama desenleriyle ayırın, G.fast görünümünde zaman perdesini ileri geri kaydırın.

#### 7.5 · Kılıfın içindeki iki hizmet

**Hedef** — Paylaşımlı koaksiyel erişim ile PoE’yi ayırt etmek.

**Anlatı** — Kablo internetinde bir mahalledeki modemler ortak bir dönüş kanalına erişir. Merkez, çakışmayı önlemek için kaynak kutuları atar. Ayrı bir Ethernet bağlantısında ise erişim noktası aynı kablodan enerji de alabilir. Güç kaynağı ile cihaz arasında kalan farkın bir kısmı iletkenlerde ısıya dönüşür.

**Canvas ve deney** — Solda 75 Ω koaksiyeli katmanlarına açın, üç modemden gelen kutuları zaman çizelgesine yerleştirin. Sağda Ethernet trafolarının orta uçlarından eş yönlü akım okları çıkarın. PoE tipini seçtirip cihaz güç sınırını gösterin.

### Derinleşme · Sahadaki kabloyu okumak

Bir bina bağlantısı arada bir gigabit hızından yüz megabite düşüyorsa önce hangi çiftlerin kullanıldığını düşünün. Yüz megabitlik klasik bağlantı iki çiftle çalışabilir. Gigabit bağlantı dört çifti de kullanır. Bir sonlandırma kusuru bu yüzden daha düşük hızda gözden kaçabilir. Bağlantının hangi hızda kurulduğunu, iki ucun yeteneklerini ve hata sayaçlarını birlikte kaydedin. Tek bir hız testi, kablo kusuru ile yoğun bir ağın etkisini birbirinden ayırmak için yeterli bilgi vermez.

Bir süreklilik ölçeri sekiz iletkenin de doğru uçlara ulaştığını gösterebilir. Buna rağmen bir diferansiyel devrenin iki teli farklı fiziksel çiftlerden seçilmiş olabilir. Ayrık çift (split pair) denen bu durumda doğru pin numaraları yüksek frekansta gereken dengeyi sağlamaz. İki telin yan yana aynı çevreyi görmesi gerekir. Laboratuvar çiziminde her telin ait olduğu burguyu ayrı desenle işaretleyin. Uçları doğru numaraya bağlanmış iki farklı düzenin neden farklı girişim topladığını öğrenci böylece izleyebilir.

Bir sonraki adımda zaman alanı yansıtıcısı (time-domain reflectometer, TDR) kullandığınızı düşünün. Cihaz kısa bir geçiş gönderir ve geri dönen dalgayı zaman ekseninde kaydeder. Kablodaki yayılma hızı saniyede iki yüz milyon metre ve dönüş süresi dört yüz nanosaniye ise işaret toplam seksen metre gitmiştir. Kusur yaklaşık kırk metre uzaktadır. İkiye bölme işlemi gidiş ve dönüş yollarından gelir. Gerçek ölçümde kullanılan hız katsayısı kablonun dielektrik yapısına bağlıdır. Yanlış katsayı doğru zaman ölçümünü yanlış mesafeye dönüştürebilir.

Yansımanın işareti de bilgi taşır. İdeal açık uç gerilim dalgasını aynı yönde geri yollar. Kısa devre ters işaretli bir yansıma üretir. Birbirine yakın iki süreksizlikten dönen dalgalar üst üste binebilir. Çok kısa bir ara kabloyu değiştirince ölçülen frekans eğrisindeki çukurların yeri değişebilir. Bu nedenle rapora yalnızca en kötü sayıyı yazmak yerine eğrinin tamamını ve ölçümün hangi uçtan yapıldığını ekleyin. Farklı uçlardan yapılan ölçümler kusurun yerini daraltmaya yardım eder.

Çapraz konuşmayı değerlendirirken cihazın gösterdiği büyüklüğün tanımına bakın. İstenmeyen bağlaşımın kayıp cinsinden büyük görünmesi iyi bir sonuç olabilir. Ekleme kaybında ise büyük değer alıcıya daha az yararlı güç ulaştığını anlatır. İki eğriyi aynı grafiğe yerleştirdiğinizde aradaki mesafe frekansla daralabilir. Aynı demetteki diğer çiftlerin katkıları güç olarak toplanır. Desibel cinsinden verilen ayrı katkıları önce doğrusal güç oranlarına dönüştürmek gerekir. Eşit güçlü iki bağımsız girişim toplamda yaklaşık üç desibel artış yaratır.

Gigabit ve üzerindeki alıcılar kendi gönderdikleri diziyi bildiklerinden yankının bir modelini kurabilir. Uyarlamalı filtre (adaptive filter) geçmiş gönderim örneklerini farklı katsayılarla ağırlıklandırıp tahmini yankıyı üretir. Alınan karışımdan bu tahmin çıkarılır. Eğitim sırasında katsayılar gözlenen kalıntıya göre düzeltilir. Aynı cihazın diğer çiftlerde gönderdiği işaretlere de erişim vardır. Komşu bir kablodaki bağımsız vericinin örnekleri çoğunlukla bilinmez. Yabancı çapraz konuşmanın kablo düzeni ve fiziksel ayırma yoluyla azaltılmasının önemli nedenlerinden biri budur.

Son deneyde aynı demeti hem veri hem enerji taşırken ele alın. İletken kaybı akımın karesiyle ve dirençle orantılıdır. Akımı iki katına çıkarıp direnci sabit tuttuğunuzda ısıya dönüşen güç dört katına çıkar. Sıcaklığın artması bakırın direncini de yükseltir. Cihazın çektiği gücü, kaynağın ayırdığı sınıf bütçesini ve anahtarın bütün portları için sağlayabildiği toplam gücü ayrı göstergelerde tutun. Böylece her portun tek başına desteklediği bir yükün bütün portlarda aynı anda neden karşılanamayabileceği anlaşılır.

Ölçüm raporunun sonuna kullanılan ara kabloların uzunluklarını ve cihazın seçili test standardını ekleyin. Kalıcı bağlantı ile iki uçtaki ara kabloları içeren kanal farklı sınırlarla değerlendirilir. Aynı tesisatı yeniden ölçerken bu seçimi sabit tutmak, bir onarımın gerçekten işe yarayıp yaramadığını anlamayı kolaylaştırır.

### Kaynakça · Erişim 16 Aralık 2026

- [IEEE 802.3, Ethernet çalışma grubu ve standartlar](https://www.ieee802.org/3/) ve [10GBASE-T kodlama tasarım belgesi, tarihsel öneri](https://www.ieee802.org/3/an/public/nov04/ungerboeck_1_1104.pdf)
- [Fluke Networks, kategori ve hız ilişkisi](https://www.flukenetworks.com/blog/cabling-chronicles/bandwidth-and-data-rates) ve [Cat 8 kanal koşulları](https://www.flukenetworks.com/knowledge-base/applicationstandards-articles-copper/category-8-cabling-fact-sheet)
- [Ethernet Alliance, PoE sertifikasyonu](https://ethernetalliance.org/poecert/) ve [Ethernet yol haritası](https://ethernetalliance.org/wp-content/uploads/2024/03/2024-Ethernet-Roadmap-Digital-Version-March-2024.pdf)
- ITU-T [ADSL2+](https://www.itu.int/rec/T-REC-G.992.5/en), [VDSL2](https://www.itu.int/rec/T-REC-G.993.2/en), [G.fast](https://www.itu.int/rec/T-REC-G.9701/en)
- [CableLabs, DOCSIS 3.1 fiziksel katman belirtimi](https://account.cablelabs.com/server/alfresco/d2eb7f4e-5966-4023-99f5-6e44a812abca)

## 8 · Işığın Otoyolu

### Bilgi paketi

Snell yasasında (Snell’s law) n₁ ve n₂ kırılma indisleri, θ₁ ve θ₂ yüzey normalinden ölçülen geliş ve kırılma açılarıdır. Çekirdek (core) indisi n₁, optik kılıf (cladding) indisi n₂’den büyükken kritik açı θ_c aşılırsa tam iç yansıma (total internal reflection) gerçekleşir. Dış ortam indisi n₀, uç yüzünde fiber ekseninden ölçülen en büyük kabul açısı θ_a olsun. Meridyen ışınları için adım indisli (step-index) fiberin sayısal açıklığı (numerical aperture, NA) şöyledir.

$$n_1\sin\theta_1=n_2\sin\theta_2,\quad \theta_c=\arcsin(n_2/n_1),\quad NA=n_0\sin\theta_a=\sqrt{n_1^2-n_2^2}.$$

Kademeli indisli (graded-index) çekirdekte indis dışa doğru azalır, farklı yolların grup gecikmeleri yakınlaşır. Tek modlu (single-mode) fiber tek temel uzamsal modu, çok modlu (multimode) fiber çok sayıda uzamsal modu kılavuzlar. Zayıf kılavuzlayan dairesel adım indisli modelde V = 2πa NA/λ < 2,405 tek mod koşuludur. a çekirdek yarıçapı, λ boşluktaki dalga boyudur.

**Örnek 1.** n₁ = 1,48 ve n₂ = 1,46 için NA = √0,0588 ≈ 0,2425. Havada kabul yarı açısı yaklaşık 14,0°, iç sınırda kritik açı yaklaşık 80,6° olur. Açıların referans doğruları farklıdır.

| Aile | Tipik kullanım ve ayırt edici özellik |
|---|---|
| ITU-T G.652 | 1310 nm yakınında sıfır kromatik dispersiyon, 1550 nm çevresinde düşük kayıp |
| ITU-T G.655 | 1550 nm bölgesinde sıfırdan farklı kaydırılmış dispersiyon, yoğun çoklamada doğrusal olmayan karışımı sınırlamaya yardımcı olur |
| OM3, OM4, OM5 | 50/125 µm çok modlu fiber. 850 nm’de asgari etkin modal bant genişliği–mesafe çarpımı sırasıyla 2000, 4700, 4700 MHz·km. OM5 ayrıca daha geniş dalga boyu aralığı için tanımlanır. |

Rayleigh saçılması (Rayleigh scattering) küçük indis düzensizliklerinden kaynaklanır, katkısı yaklaşık 1/λ⁴ ile azalır. Silika tek modlu fiberde 1550 nm’de yaklaşık 0,2 dB/km tipik zayıflama (attenuation) görülebilir. Ek ve konektörler ayrıca sayılır. Modal dispersiyon (modal dispersion) modlar arası gecikme, kromatik dispersiyon (chromatic dispersion) spektral bileşenlerin grup hızı farkıdır. Polarizasyon modu dispersiyonu (polarization mode dispersion, PMD) iki ana polarizasyon durumunun istatistiksel gecikme farkıdır.

$$\Delta t_{\rm chr}\approx |D|L\Delta\lambda,\quad \Delta t_{\rm PMD,rms}\approx D_{\rm PMD}\sqrt L.$$

L uzunluk (km), D kromatik katsayı (ps/nm/km), Δλ kaynak spektral genişliği (nm), D_PMD istatistiksel katsayı (ps/√km), Δt süre (ps) gösterir. İlk yaklaşım dar spektrum içindir. İkinci model rastgele bağlaşımlı uzun hatlara uygundur.

**Örnek 2.** 20 km, 0,2 dB/km, dört adet 0,3 dB bağlantı ve on adet 0,1 dB ek toplam 6,2 dB kayıp getirir. 0 dBm gönderimde −6,2 dBm alınır. Varsayımsal −18 dBm duyarlılığa göre 11,8 dB pay, 3 dB tasarım rezervi sonrası 8,8 dB kalır. Aynı hatta D = 17 ps/nm/km ve Δλ = 0,1 nm ile yaklaşık 34 ps genişleme oluşur. Güç hesabı tek başına zamanlama yeterliliğini göstermez.

Işık yayan diyot (light-emitting diode, LED) geniş spektrumlu bir kaynaktır. Dikey boşluklu yüzey yayan lazer (vertical-cavity surface-emitting laser, VCSEL) kısa 850 nm bağlantılarda, dağıtılmış geri beslemeli lazer (distributed feedback laser, DFB) tek modlu hatlarda yaygındır. Harici modülasyon (external modulation, EM) sürekli ışığı ayrı bir elemanda değiştirir. Elektrosoğurmalı modülatörle bütünleşik lazer (electro-absorption modulated laser, EML) buna bir örnektir. PIN fotodiyot p ve n bölgeleri arasında öz katman içerir. Çığ fotodiyodu (avalanche photodiode, APD) iç kazançla beraber ek gürültü getirir. Duyarlılık (receiver sensitivity) belirli hız ve hedef hata oranı için gereken asgari giriş gücüdür.

Eşevreli optik (coherent optics) alıcısı yerel lazerle girişim kurarak iki polarizasyonun I/Q bileşenlerini ölçer. Çift polarizasyonlu QAM (dual-polarization QAM, DP-QAM) ve sayısal işaret işleme (digital signal processing, DSP) ile faz, polarizasyon karışımı ve dispersiyon izlenir. Erbiyum katkılı fiber yükselteci (erbium-doped fiber amplifier, EDFA) pompalanmış katkılı ortamda, Raman yükseltmesi (Raman amplification) pompa ile işaret arasındaki uyarılmış saçılmayla kazanç sağlar.

Dalga boyu bölmeli çoğullama (wavelength-division multiplexing, WDM) aynı fiberde ayrı optik taşıyıcılar kullanır. Kaba WDM (CWDM) G.694.2’de 20 nm ızgara, yoğun WDM (DWDM) G.694.1’de 193,1 THz referanslı frekans ızgarası kullanır. Geleneksel C bandı yaklaşık 1530–1565 nm’dir. Kullanılabilir 4 THz içinde 50 GHz aralıkla yaklaşık 80 yuva vardır. Daha geniş kullanılabilir bantta 80’in üzerine çıkılabilir. Yeniden yapılandırılabilir optik ekle/çıkar çoğullayıcısı (reconfigurable optical add-drop multiplexer, ROADM) seçili kanalları farklı yönlere geçirir.

Eve kadar fiber (fiber to the home, FTTH) için pasif optik ağ (passive optical network, PON) merkezde optik hat terminalini (optical line terminal, OLT) pasif bölücüyle abone optik ağ terminallerine (optical network terminal, ONT) bağlar. 1:32 ve 1:64 yaygın örneklerdir. G.984 GPON’da yaygın hat hızları aşağı/yukarı 2,48832/1,24416 Gbit/s, G.9807.1 XGS-PON’da 9,95328/9,95328 Gbit/s’dir. G.989 NG-PON2’de dört yaklaşık 10G dalga boyuyla aşağı yönde yaklaşık 40G toplam kapasite sağlanabilir.

| Ortam | Güçlü olduğu kullanım | Tasarım sınırı |
|---|---|---|
| Bükümlü bakır | Bina içinde veri ve cihaz besleme | Kayıp, çift dengesi, demet girişimi |
| Koaksiyel | Mevcut kablo TV dağıtımında geniş bant | Ortak dönüş yolu gürültüsü ve paylaşım |
| Fiber | Uzun mesafe ve çok dalga boyu, dielektrik camda EMI bağışıklığı | Optik bütçe, temiz bağlantı, dispersiyon ve uç cihaz maliyeti |

### Sahne planı

#### 8.1 · Işığın giriş bileti

**Hedef** — Kabul konisiyle kritik açıyı ayırmak.

**Anlatı** — Işını fiberin ön yüzüne farklı açılarla gönderelim. İçerideki ışın çekirdek sınırına ulaştığında açıyı bu kez yüzey normalinden ölçeriz. Kritik açının üzerinde ışın geri yansır. Uçtaki kabul konisini belirleyen indis farkını şimdi değiştirebiliriz.

**Canvas ve deney** — İki yüzeye ayrı kesikli normal çizin, açı yaylarını farklı desenlerle doldurun. Işın ucunu sürükletin, Snell hesabından yol parçalarını üretin. Eşik altında kılıfa geçen dalı görünür yapın.

#### 8.2 · Bir darbe üç varış

**Hedef** — Modal ve kromatik genişlemeyi ayırt etmek.

**Anlatı** — Aynı anda çıkan üç ışın farklı yollar izliyor. Kademeli indis dışarıdaki yolu hızlandırarak varışları yakınlaştırabilir. Tek uzamsal moda geçtiğimizde bu yol farkı kaybolur. Kaynağın dalga boyu aralığı genişse darbe yine yayılabilir.

**Canvas ve deney** — Üç şeritte zikzak, eğri ışın ve temel modun çan biçimli alanını çizin. Varışları ortak zaman histogramına düşürün. Δλ sürgüsüyle yalnız kromatik katkıyı değiştirin, 34 ps örneğini işaretleyin.

#### 8.3 · Fotonlardan karara

**Hedef** — Doğrudan ve eşevreli algılamayı karşılaştırmak.

**Anlatı** — Bir fotodiyot gelen optik gücü akıma dönüştürüyor. Aynı güce sahip iki farklı faz bu ölçümde ayırt edilemiyor. Yerel lazeri eklediğimizde girişim faz farkını ölçülebilir hale getiriyor. İki polarizasyonu ayırıp dört elektriksel izi işlemciye verelim.

**Canvas ve deney** — Fazları ters iki oku aynı güç çubuğuna bağlayın. Optik hibrit açılınca dört izden iki I/Q düzlemi oluşturun. Yerel lazer fazını döndürtün, DSP açıkken noktaların yeniden hizalanmasını gösterin.

#### 8.4 · Renklerin kavşağı

**Hedef** — Yükseltme ile dalga boyu yönlendirmesini ayırmak.

**Anlatı** — Her optik taşıyıcı farklı bir veri akışı götürüyor. Yükselteç aynı banttaki çok sayıda taşıyıcıyı birlikte güçlendiriyor. Kavşakta yalnız seçtiğimiz kanalı başka bir şehre ayırabiliyoruz. Kanal aralığını küçültünce filtrelerin ayırması gereken komşular yaklaşıyor.

**Canvas ve deney** — 193,1 THz merkezli cetvelde 80 temsili sütun çizin. EDFA sonrasında gürültü tabanını da yükseltin. Öğrenci bir sütunu ROADM çıkışına taşısın, 50 ve 100 GHz aralıklarında yuva sayısını karşılaştırsın.

#### 8.5 · Bir liften mahalleye

**Hedef** — Güç bölünmesi ve zaman paylaşımını hesaplamak.

**Anlatı** — Merkezden çıkan ışık pasif bir noktada dallara ayrılıyor. Her ev aşağı yöndeki akışın zayıflamış bir kopyasını görüyor. Yukarı yönde terminaller sırayla konuşuyor. Daha çok abone bağlarken güç payı ile aktarım süresini ayrı ayrı izlemeliyiz.

**Canvas ve deney** — Beş kademeli ikili ağacı açın, dalların kalınlığını güçle ölçekleyin. Altıncı kademeyi ekletip 3,01 dB farkı gösterin. Üç aktif ONT’nin dönüş paketlerini çakışmasız zaman pencerelerine sürükletin.

#### 8.6 · Raftan okyanusa

**Hedef** — Paralel şeritlerle kıtalararası kapasiteyi ilişkilendirmek.

**Anlatı** — Veri merkezinde dört adet yüz gigabitlik optik şerit bir 400G bağlantı kurabilir. Denizaltında aynı fiber çiftine çok sayıda dalga boyu eklenir. Hat boyunca yükselteçler kaybolan gücü geri kazandırırken gürültü birikir. Bir kesintide hizmetin sürmesi için başka bir güzergâhta yeterli boş kapasite gerekir.

**Canvas ve deney** — Dört seviyeli PAM4 izlerini dörtten sekize çıkarıp 400G ve 800G örneklerini gösterin. Görüntüyü kıyı istasyonlarına uzaklaştırın, deniz tabanına tekrarlayıcı simgeleri dizin. Bir kesinti seçildiğinde yedek yol doluluğunu ve taşınamayan trafiği hesaplatın.

### Derinleşme · Bir optik hattın uçtan uca hesabı

Bir optik bağlantıyı değerlendirirken ilk olarak vericinin garanti edilen en düşük çıkış gücünü bulun. Ardından alıcının hedef hata oranındaki duyarlılığını aynı birimle yazın. Bu iki değerin desibel cinsinden farkı izin verilen toplam kaybı verir. Üreticinin tipik çıkış gücüyle hesap yapmak sıcaklık veya yaşlanma etkilerini gözden kaçırabilir. En kısa güzergâh için de ters yönde bir kontrol gerekir. Vericinin en yüksek çıkışı ve hattın en düşük kaybı bir araya geldiğinde alıcı aşırı yüklenebilir.

Pasif bölücünün maliyetini anlamak için ışığın bütün çıkışlara eşit dağıldığını varsayın. Otuz iki çıkışlı ideal bir bölücüde tek çıkışa giriş gücünün otuz ikide biri düşer. On çarpı otuz ikinin on tabanındaki logaritması yaklaşık 15,05 desibeldir. Altmış dört çıkışta aynı hesap 18,06 desibel verir. Gerçek cihazlarda ek kayıp ve çıkışlar arası farklılıklar bulunur. Proje hesabında en kötü çıkış için verilen değeri kullanın. Bir çıkışa abone bağlanmaması diğer kollara daha fazla ışık göndermez.

Aynı ağacın zaman paylaşımı farklı işler. Yukarı yönde bazı terminaller boşta kaldığında merkez uygun bir zamanlama politikasıyla diğerlerine daha uzun gönderim fırsatları verebilir. Yakın bir evin işareti ile uzaktaki evin işareti merkezde farklı güçlerle ve farklı gecikmelerle görülür. Merkez önce yayılma sürelerini ölçer ve gönderim başlangıçlarını ayarlar. Patlamalı kip alıcısı (burst-mode receiver) her yeni pakette değişebilen genlik ve saat koşullarına hızla uyum sağlamalıdır. Koruma aralıkları ve başlıklar kullanılabilir süreyi azaltır.

Bir veri merkezinde aynı kapasite sorusu daha kısa mesafelerde karşımıza çıkar. Dört seviyeli PAM4 her simgeye iki etiket biti yerleştirir. Dört adet yüz gigabitlik şerit ile dört yüz gigabit, sekiz şeritle sekiz yüz gigabit sınıfı bağlantı kurulabilir. Bunlar olası mimarilerdir. Şeritlerin ayrı fiberler veya farklı dalga boyları üzerinden taşınması optik arabirime bağlıdır. Gerçek hat hızına hata düzeltme ve çerçeveleme ekleri dahildir. Dört seviye arasındaki üç göz açıklığını ayrı ölçmek, belirli bir seviyedeki sıkışmayı bulmaya yardım eder.

Okyanus geçişinde ise güç bütçesini tek bir uçtan uca çıkarma işlemiyle değerlendirmek yetersiz kalır. Denizaltı tekrarlayıcıları (repeaters) modern optik sistemlerde çoğunlukla ışığı doğrudan yükseltir. Her yükselteç kendiliğinden yayım kaynaklı gürültü de ekler. Bir sonraki yükselteç hem işareti hem önceki gürültüyü büyütür. Bu yüzden alıcıdaki toplam optik güç makul görünürken optik işaret gürültü oranı düşmüş olabilir. Kanal başına gücü artırmak da belli bir noktadan sonra camdaki doğrusal olmayan etkileşimleri güçlendirir.

Somut bir ölçek için Google’ın 2021 yılında hizmete girdiğini açıkladığı Dunant sistemini ele alın. Atlantik geçişinde on iki fiber çifti için açıklanan toplam kapasite saniyede 250 terabittir. Bu rakamı on ikiye böldüğünüzde çift başına yaklaşık 20,8 terabitlik aritmetik ortalama bulursunuz. Bu sonuç tek bir dalga boyunun hızını veya herhangi bir anda taşınan gerçek müşteri trafiğini vermez. Bir kapasite duyurusunu okurken sayının dalga boyuna, fiber çiftine ya da bütün sisteme ait olduğunu mutlaka işaretleyin.

Bir kesinti senaryosunda haritada iki ayrı çizgi görmek başlangıç için yeterlidir. Ardından bu çizgilerin aynı kıyı istasyonuna, enerji kaynağına veya dar deniz geçidine bağımlı olup olmadığını inceleyin. Ortak bir fiziksel olay iki rotayı birlikte etkileyebilir. Sağlam kalan güzergâhın başka müşterilere ayrılmış kapasitesini de düşmek gerekir. Öğrenci deneyinde boş kapasitesi saniyede üç terabit olan bir hatta beş terabitlik trafik yönlendirin. İki terabitlik açık, fiziksel yedeklilik ile hizmet sürekliliği arasındaki ilişkiyi görünür kılar.

Deneyin sonunda onarım tamamlandığında trafiği eski yoluna bir anda döndürmekle aşamalı olarak geri taşımayı karşılaştırın. Her adımda iki yolun kullanımını kaydedin. Kısa süreli bir yoğunluk artışının hangi bağlantıda kuyruk oluşturduğunu gözlemleyerek fiziksel onarımın ardından hizmetin normale dönme süresini de ölçebilirsiniz.

### Kaynakça · Erişim 16 Aralık 2026

- [Fiber Optic Association, kurulum ve kayıp ölçümü](https://thefoa.org/tech/ref/1pstandards/FOA%20Installation%20Standard%202025%20V1.pdf) ve [Corning, fiber sınıfları ve optik özellikler](https://www.corning.com/catalog/coc/documents/generic-specifications/PGS098.pdf)
- ITU-T [G.652 tek modlu fiber](https://www.itu.int/epublications/publication/itu-t-g-652-2024-08-characteristics-of-a-single-mode-optical-fibre-and-cable), [G.655 kaydırılmış dispersiyon](https://www.itu.int/rec/t-rec-g.655/en), [G.694.1 DWDM](https://www.itu.int/ITU-T/recommendations/rec.aspx?id=14498), [G.694.2 CWDM](https://www.itu.int/rec/T-REC-G.694.2/en)
- ITU-T [GPON G.984.2](https://www.itu.int/rec/T-REC-G.984.2/en), [XGS-PON G.9807.1](https://www.itu.int/rec/T-REC-G.9807.1/en), [NG-PON2 G.989.2](https://www.itu.int/rec/T-REC-G.989.2/en)
- [IEEE 802.3df, optik şerit seçenekleri](https://www.ieee802.org/3/df/public/adhoc/optics/0422_OPTX/johnson_3df_optx_01_220414.pdf) ve [Ciena, eşevreli DSP örnekleri](https://www.ciena.com/products/wavelogic/wavelogic-family)
- [Google Cloud, Dunant kapasitesi ve hizmete giriş tarihi](https://cloud.google.com/blog/products/infrastructure/googles-dunant-subsea-cable-is-now-ready-for-service) ve [ITU, denizaltı kablolarında dayanıklılık](https://www.itu.int/en/mediacentre/Pages/PR-2024-11-29-advisory-body-submarine-cable-resilience.aspx)
