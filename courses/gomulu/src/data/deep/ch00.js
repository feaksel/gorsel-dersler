export default String.raw`
<h3>Neden "gömülü" diyoruz?</h3>
<p>Bir gömülü sistem, bir ürünün içine gömülmüş ve kendi varlığını kullanıcıya hissettirmeden belirli bir işi yapan bilgisayardır. Çamaşır makinesinin sıcaklık ve motor denetimi, akıllı kartın kimlik doğrulaması, uçuş kontrolcüsünün açı hesapları ve bir sensör düğümünün sıcaklık paketleri bu tanıma girer. Kullanıcı bir ekran ya da işletim sistemi görmez; yalnızca cihazın doğru çalışmasını görür. Bu yüzden gömülü yazılımda başarı ölçütü "göze hoş görünmek" değil, <strong>kaynakları sınırlı bir donanımda güvenilir ve zamanında çalışmaktır</strong>.</p>

<p>Gömülü bir sistemin tipik kısıtları üç başlıkta toplanır: <em>zaman</em>, <em>enerji</em> ve <em>bellek</em>. Bir masaüstü uygulaması yüz milisaniye gecikirse kullanıcı fark etmeyebilir; fakat bir motor kontrol döngüsü bir milisaniyelik periyodu kaçırırsa sistem salınmaya başlar. Benzer biçimde bir düğüm yıllarca bir düğme pil ile çalışacaksa her mikrosaniyenin enerji karşılığı vardır. STM32F446RE gibi tipik bir modern mikrodenetleyicide 180 MHz'e kadar çalışan Cortex-M4F çekirdeği, 512 KB Flash ve 128 KB SRAM bulunur; bu kaynaklar cömert görünse de gerçek bir üründe yığınlar, kuyruklar, tamponlar ve bootloader aynı alanı paylaşır.</p>

<div class="fcard">
  <span class="flabel">İŞLEMCİ KULLANIMI</span>
  <div class="fmath">$$U = \sum_{i=1}^{n} \frac{C_i}{T_i} \le 1$$</div>
  <p>Periyodik görevlerde <span class="inline-math">$C_i$</span> görevin işlemci süresini, <span class="inline-math">$T_i$</span> periyodunu gösterir. Tek çekirdekte tüm görevlerin zamanında yetişebilmesi için toplam kullanımın 1'i aşmaması gerekir; pratikte kesme yükü ve engellenmeler için pay bırakılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Gerçek zamanlı mı, hızlı mı?</h4>
  <ol>
    <li>Bir sensör düğümü 10 ms periyotla 200 µs'lik bir ölçüm görevi çalıştırıyor: <span class="inline-math">$C/T = 200\,\mu s / 10\,ms = 0{,}02$</span>, yani %2 kullanım.</li>
    <li>Aynı düğümde 1 ms periyotlu 100 µs'lik bir haberleşme görevi daha var: <span class="inline-math">$100/1000 = 0{,}10$</span>.</li>
    <li>Toplam kullanım <span class="inline-math">$U = 0{,}02 + 0{,}10 = 0{,}12$</span>; işlemci yükü düşük olsa bile 1 ms'lik görevin son teslim süresi vardır.</li>
    <li>Ölçüm görevi 1 ms'lik periyodu aşarsa sistem "yavaş" değil, <strong>gerçek zamanlı gereksinimini ihlal etmiş</strong> sayılır.</li>
  </ol>
</div>

<h3>Mikrodenetleyici ile mikroişlemci arasındaki çizgi</h3>
<p>Bir mikroişlemci yalnızca çekirdektir; çalışmak için kart üzerindeki harici RAM, Flash ve çevre yongalarına ihtiyaç duyar. Mikrodenetleyici ise bu bileşenlerin büyük bölümünü tek silikonda birleştirir. Bunun iki önemli sonucu vardır:</p>
<ul>
  <li><strong>Öngörülebilirlik:</strong> Flash, SRAM ve çevre birimleri kısa ve bilinen yollarla çekirdeğe bağlıdır; kesme gecikmesi ve erişim süreleri ölçülebilir ve tekrarlanabilirdir.</li>
  <li><strong>Bütünleşik güç yönetimi:</strong> Kullanılmayan çevre birimlerinin saat kapıları kapatılabilir, çekirdek uyku modlarına sokulabilir.</li>
</ul>

<table>
  <thead><tr><th>Ölçüt</th><th>Masaüstü CPU / MPU</th><th>Mikrodenetleyici (MCU)</th></tr></thead>
  <tbody>
    <tr><td>Bellek</td><td>Harici DRAM, SSD, önbellek hiyerarşisi</td><td>Yonga içi Flash ve SRAM, küçük önbellek veya yok</td></tr>
    <tr><td>İşletim sistemi</td><td>Genel amaçlı OS, sanal bellek</td><td>Çıplak metal, süper döngü veya RTOS</td></tr>
    <tr><td>Başlatma süresi</td><td>Saniyeler</td><td>Milisaniyeler, bazen mikrosaniyeler</td></tr>
    <tr><td>Zamanlama garantisi</td><td>Çaba gösterilir, garanti edilmez</td><td>Tasarımın merkezinde yer alır</td></tr>
    <tr><td>Tüketim</td><td>Onlarca–yüzlerce watt</td><td>Miliwatt'tan mikrowatt'a (uykuda)</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 2: Enerji bütçesine ilk bakış</h4>
  <ol>
    <li>Bir düğüm 10 saniyelik periyodun 9,9 saniyesinde 10 µA uyuyor, 0,1 saniyesinde 30 mA çekiyor.</li>
    <li>Ortalama akım: <span class="inline-math">$I_{ort} = 10\,\mu A \times 0{,}99 + 30\,mA \times 0{,}01 = 9{,}9 + 300 = 309{,}9\,\mu A$</span>.</li>
    <li>220 mAh kapasiteli bir düğme pil ile ömür: <span class="inline-math">$t = 220\,mAh / 0{,}3099\,mA \approx 710\,saat \approx 29{,}6\,gün$</span>.</li>
    <li>Uyanık süre yarıya indirilirse ortalama akım yaklaşık 160 µA'ya düşer ve ömür iki katına yaklaşır. Görüldüğü gibi pil ömrü kodun mimarisinden doğrudan etkilenir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: 8 bit CPU ile 32 bit toplamayı kıyaslamak</h4>
  <ol>
    <li>8 bit bir çekirdekte 32 bit iki sayıyı toplamak 4 baytlık işlem ve elde taşıma zinciri demektir; yaklaşık 8–12 komut, birkaç çevrim.</li>
    <li>Cortex-M4'te aynı işlem tek <code>ADD</code> komutudur: 180 MHz'de 1 çevrim ≈ 5,6 ns.</li>
    <li>Diyelim ki 1 kHz kontrol döngüsü her turda 200 aritmetik işlem yapıyor: 8 bit çekirdekte ~3000 çevrim (ör. 16 MHz'de 188 µs), Cortex-M4'te ~400 çevrim (180 MHz'de 2,2 µs).</li>
    <li>Fark yalnızca hız değil, bırakılan zaman bütçesidir: 32 bit çekirdek karmaşık sensör füzyonu ve haberleşmeye yer açar. Yine de 8 bit MCU'lar düşük maliyetli basit işlerde hâlâ yaygındır.</li>
  </ol>
</div>

<h3>Bu ders nasıl çalışılmalı?</h3>
<div class="key-grid">
  <div><strong>00–03 · Temeller</strong><span>Cortex-M mimarisi, vektör tablosu, linker, kayıt seviyesi GPIO, saat ağacı ve güç modları.</span></div>
  <div><strong>04–06 · Çevre birimleri</strong><span>NVIC ve EXTI, zamanlayıcı/PWM/encoder, ADC/DAC ve filtreleme.</span></div>
  <div><strong>07–08 · Haberleşme ve bellek</strong><span>UART, SPI, I²C, CAN; DMA, ring buffer, CRC ve SWD/RTT hata ayıklama.</span></div>
  <div><strong>09–10 · Gerçek zamanlı yazılım</strong><span>FreeRTOS görevleri, kuyruklar, mutex ve öncelik devri; protokol tasarımı ve bootloader.</span></div>
  <div><strong>11–12 · Ürün ve saha</strong><span>Enerji bütçesi, güvenli önyükleme, üretim testi, OTA; PID, sensör füzyonu ve uçuş kontrolcüsü.</span></div>
  <div><strong>6 laboratuvar</strong><span>Kayıt seviyesi GPIO, NVIC, PWM motor, protokol çözücü, RTOS zamanlayıcı, ring buffer &amp; CRC.</span></div>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> "Hızlı çalışıyorsa gerçek zamanlıdır" sanmak. Ortalama süre düşük olsa bile en kötü durumdaki gecikme ve titreme son teslim süresini aşabilir. Gerçek zamanlı tasarımda ölçüt ortalama değil, <em>en kötü durum</em>dur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir sahada "bazen donuyor" şikâyetiyle gelen kartta ilk bakılacak yer genellikle kesme içinde yapılan uzun işlemlerdir. Kesme gecikmesini bir GPIO pinini işleyicinin başında ve sonunda faaliyete geçirip osiloskopla ölçmek, dakikalar içinde sorunun kaynağını gösterir. Tahmin yerine ölçüm, gömülü mühendisliğin ilk kuralıdır.
</div>
`;
