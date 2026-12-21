export default String.raw`
<h3>Neden kendi protokolünü tasarlarsın?</h3>
<p>Bir mikrodenetleyici ile bilgisayar, başka bir kart veya bir sensör modülü arasında hazır bir protokol (ör. Modbus, MAVLink, NMEA) işini görmüyorsa ya da çok daha hafif bir çözüm gerekiyorsa kendi çerçevenizi tasarlarsınız. İyi bir çerçeve üç soruyu yanıtlar: <em>mesaj nerede başlar ve biter</em>, <em>bozulmayı nasıl anlarım</em> ve <em>ileride yeni alanları nasıl eklerim</em>.</p>

<h3>Çerçeve biçimi: eşleme + uzunluk + CRC</h3>
<p>Seri bir hatta (UART, TCP, USB CDC) veri sürekli bir bayt akışıdır. En yaygın sağlam tasarım, iki baytlık bir eşleme sözcüğü (ör. <code>0xAA 0x55</code>), sabit uzunlukta bir başlık ve değişken uzunlukta yük taşır. Örnek çerçeve:</p>
<table>
  <thead><tr><th>Alan</th><th>Bayt</th><th>Açıklama</th></tr></thead>
  <tbody>
    <tr><td>SYNC</td><td>2</td><td><code>0xAA 0x55</code> — çerçeve başlangıcı</td></tr>
    <tr><td>VER</td><td>1</td><td>Protokol sürümü (ör. 1)</td></tr>
    <tr><td>TYPE</td><td>1</td><td>Mesaj tipi (1 = telemetri, 2 = komut, 3 = ACK)</td></tr>
    <tr><td>LEN</td><td>1</td><td>Yük uzunluğu, 0–64 bayt</td></tr>
    <tr><td>SEQ</td><td>1</td><td>Sıra numarası; kayıp/tekrar tespiti için</td></tr>
    <tr><td>PAYLOAD</td><td>LEN</td><td>Yük (küçük sonlu alanlar)</td></tr>
    <tr><td>CRC16</td><td>2</td><td>Başlık + yük üzerinde CRC-16/CCITT-FALSE</td></tr>
  </tbody>
</table>

<p>Uzunluk tabanlı ayrıştırmada yükün içinde <code>0xAA 0x55</code> geçmesi sorun değildir, çünkü alıcı yalnızca başlıktan sonra <code>LEN</code> kadar bayt okur. Eşleme sözcüğü ise gürültü veya senkron kaybından sonra alıcının yeniden hizalanmasını sağlar. Yük içinde eşleme dizisi geçebiliyorsa iki yaygın çözüm vardır: ya çerçeveyi <em>kaçış dizileriyle</em> (byte stuffing) kodlamak ya da uzunluk alanına güvenip eşleme sözcüğünü yalnızca başlangıçta aramak.</p>

<div class="fcard">
  <span class="flabel">ÇERÇEVE VERİMLİLİĞİ</span>
  <div class="fmath">$$\eta = \frac{LEN}{LEN + 8} \quad (\text{8 bayt sabit başlık + CRC}), \qquad T_{çerçeve} = \frac{10 \times (LEN + 8)}{baud}$$</div>
  <p>115200 baud (8N1) hızında 16 baytlık yüklü bir çerçeve 24 bayt = 240 bit = 2,08 ms sürer; verim %66,7'dir. 64 baytlık yükte verim %88,9'a çıkar. Küçük paketlerin başlık/CRC yükü ve çerçeveleme gecikmesi nedeniyle verim düşer.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Çerçeve boyutu ve süre</h4>
  <ol>
    <li>Yük 12 bayt, sabit alanlar 8 bayt → toplam 20 bayt. 8N1 ile <span class="inline-math">$20 \times 10 = 200$</span> bit.</li>
    <li>115200 baud'da süre: <span class="inline-math">$200/115200 = 1{,}736\,ms$</span>.</li>
    <li>Verim: <span class="inline-math">$12/20 = \%60$</span>. Saniyede en fazla <span class="inline-math">$1000/1{,}736 \approx 576$</span> çerçeve, yani 6 912 bayt yük taşınabilir.</li>
    <li>Başlık alanlarını 8'den 6'ya indirmek verimi %66,7'ye çıkarır ama yeni bir alan gerekirse sürüm uyumluluğu zorlaşır; şimdiki ihtiyaç ile gelecekteki esneklik dengelenmelidir.</li>
  </ol>
</div>

<h3>Alıcı durum makinesi (FSM)</h3>
<p>Alıcı tek bir kesme veya görev içinde gelen her baytı işler. Bayt bayt ilerleyen bir durum makinesi, bloklamayan ve test edilebilir bir ayrıştırıcı üretir: her durum yalnızca bir sonraki bayta bakar ve belirli koşulda başka duruma geçer.</p>
<ul>
  <li><strong>WAIT_SYNC1:</strong> <code>0xAA</code> gelirse SYNC2'ye geç; değilse kal.</li>
  <li><strong>WAIT_SYNC2:</strong> <code>0x55</code> gelirse başlığı okumaya başla; değilse gelen bayt yeni <code>0xAA</code> ise burada kal, değilse SYNC1'e dön.</li>
  <li><strong>READ_HEADER:</strong> 5 bayt (VER, TYPE, LEN, SEQ + ileride eklenecek) toplanır. LEN &gt; MAX_PAYLOAD ise hata ve SYNC1'e dön.</li>
  <li><strong>READ_PAYLOAD:</strong> LEN bayt tampona yazılır, paralel olarak CRC güncellenir.</li>
  <li><strong>READ_CRC:</strong> İki bayt CRC okunur; hesaplananla eşleşirse mesaj kuyruğa teslim edilir, yoksa hata sayacı artar. Her durumda SYNC1'e dönülür.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 2: Durum geçişini elle izlemek</h4>
  <ol>
    <li>Gelen baytlar: <code>00 AA 13 AA 55 01 02 03 02 34 12 00 00</code>.</li>
    <li><code>00</code>: SYNC1 bekliyor, yok sayılır. <code>AA</code>: SYNC2'ye geçer. <code>13</code>: yanlış, SYNC1'e döner.</li>
    <li><code>AA 55</code>: eşleme bulundu; başlık <code>01 02 03 02</code> = VER 1, TYPE 2, LEN 3, SEQ 2. Yük 3 bayt: <code>34 12 00</code>.</li>
    <li>CRC-16/CCITT-FALSE hesaplanır ve gelen değerle karşılaştırılır; doğruysa mesaj kuyruğa girer. Zaman aşımı (ör. 5 ms bayt gelmezse) makineyi SYNC1'e döndürür ki yarım çerçeve sonraki trafiği kilitlemesin.</li>
  </ol>
</div>

<h3>Bootloader: Flash'ı paylaşmak</h3>
<p>Bootloader, reset sonrası ilk çalışan ve uygulamayı başlatan küçük bir programdır. STM32F446RE'nin 512 KB Flash'ı sektörlere ayrılmıştır: sektör 0–3 16 KB, sektör 4 64 KB, sektör 5–7 128 KB. Tipik bir yerleşim:</p>
<table>
  <thead><tr><th>Bölge</th><th>Adres</th><th>Boyut</th><th>İçerik</th></tr></thead>
  <tbody>
    <tr><td>Sektör 0–1</td><td>0x0800 0000</td><td>32 KB</td><td>Bootloader (vektör tablosu + güncelleme mantığı)</td></tr>
    <tr><td>Sektör 2–7</td><td>0x0800 8000</td><td>480 KB</td><td>Uygulama (kendi vektör tablosu başta)</td></tr>
    <tr><td>Yedek SRAM / opsiyon</td><td>0x4002 4000 / OTP</td><td>4 KB</td><td>Güncelleme bayrağı, sürüm, geri alma sayacı</td></tr>
  </tbody>
</table>

<p>Uygulama 0x08008000'den çalışırken vektör tablosu orada olduğundan <code>SCB-&gt;VTOR = 0x08008000</code> yazılmalıdır; ayrıca uygulamanın linker script'i Flash başlangıcını <code>0x08008000</code> yapmalıdır. Bootloader uygulamaya atlarken şunları yapar: yeni yığın işaretçisini <code>__set_MSP(*(uint32_t*)APP_BASE)</code> ile yükler, uygulama vektör tablosunun geçerli olup olmadığını kontrol eder (ilk kelime SRAM aralığında mı? reset vektörü Flash aralığında mı?) ve reset işleyicisinin adresine dallanır.</p>

<div class="fcard">
  <span class="flabel">FLASH YAZMA DİZİSİ (STM32F4)</span>
  <div class="fmath">$$\text{KEYR} \leftarrow 0x45670123,\ 0xCDEF89AB \;\Rightarrow\; \text{CR.SER}=1 \to \text{CR.STRT}=1 \to \text{SR.BSY}=0$$</div>
  <p>Silme sektör bazındadır; yazma 32 bit kelime (bazı serilerde 8 bit) hizalıdır ve yalnızca 1→0 yönünde değiştirir. Bu yüzden yeni veri yazılmadan önce sektör silinmelidir. <code>FLASH_SR</code> içindeki <code>BSY</code>, <code>PGSERR</code>, <code>WRPERR</code> bayrakları kontrol edilmelidir; işlem sırasında kesmelerin okuma sırasında bekleme yaratabileceğini unutmayın.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Güncelleme süresi ve parça boyutu</h4>
  <ol>
    <li>Uygulama 120 KB, UART 115200 baud ile 8N1 (10 bit/bayt) aktarılıyor: <span class="inline-math">$120\,000 \times 10 / 115200 \approx 10{,}4\,s$</span> saf aktarım.</li>
    <li>Yüklü çerçeve verimi %80 ise gerçek süre <span class="inline-math">$10{,}4/0{,}8 = 13{,}0\,s$</span>; Flash yazma gecikmeleri her 256 baytlık sektörde 20–40 ms sürebileceğinden toplam ~15 s beklenmelidir.</li>
    <li>Her yazma bloğu (ör. 1 KB) kendi CRC'siyle doğrulanırsa hatalı blok hemen yeniden istenir; tüm dosyanın sonundaki imza/özet ise bütünlüğü garanti eder.</li>
    <li>Güncelleme sırasında elektrik kesilirse yarım kalan uygulama geçersiz sayılmalı (geçerlilik bayrağı en son yazılır) ve bootloader tekrar güncelleme kipinde kalmalıdır.</li>
  </ol>
</div>

<h3>Güvenilir yükseltme: A/B yuvalar, imza ve geri alma</h3>
<p>Tek yuvalı güncellemede yazma sırasında güç kesilirse cihaz açılmaz hâle gelebilir. A/B şemasında uygulama iki yuvada (A ve B) tutulur. Çalışan yuva kullanılırken yeni görüntü diğer yuvaya yazılır, başlığındaki özet ve dijital imza doğrulanır, sürüm numarası anti-rollback sayacıyla karşılaştırılır. Doğrulama başarılıysa önyükleyici önyükleme bayrağını diğer yuvaya çevirir ve resetler.</p>
<ul>
  <li><strong>Kendini onaylama:</strong> Yeni görüntü açılıp uygulama katmanı sağlıklı başladığını bildirene kadar "deneme" sayılır. Onay gelmezse önyükleyici eski yuvaya döner (rollback).</li>
  <li><strong>İmza:</strong> Görüntü özeti (SHA-256) geliştirme makinesinde özel anahtarla (ör. ECDSA P-256 veya Ed25519) imzalanır; cihaz yonganın korumalı alanındaki genel anahtarla doğrular. İmza gizlilik değil, <em>özgünlük ve bütünlük</em> sağlar.</li>
  <li><strong>Güvenli önyükleme:</strong> Değiştirilemez ROM/bootloader'dan başlayan zincir, her aşamayı yüklemeden önce doğrular; doğrulanmayan kod çalıştırılmaz.</li>
  <li><strong>Anti-rollback:</strong> Sürüm sayacı tek yönlü artırılır; saldırgan bilinen açığı olan eski imzalı görüntüyü geri yükleyemez.</li>
</ul>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Uygulamanın vektör tablosunu 0x08008000'e taşıyıp <code>SCB-&gt;VTOR</code>'u güncellememek (kesmeler yanlış adrese gider, ilk kesmede çöker); Flash yazma öncesi sektör silmeyi atlamak; güncelleme bayrağını yazmadan önce yeni görüntüyü doğrulamamak; imza doğrulamasını atlayıp yalnızca CRC'ye güvenmek. Ayrıca bootloader'da kesme kullanıyorsanız uygulamaya atlamadan önce tüm kesmeleri kapatıp SysTick'i durdurmayı unutmayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Ürün bootloader'ında "fabrika kurtarma" yolunu mutlaka bırakın: belirli bir pin (ör. BOOT0) veya bir komutla cihaz her zaman güncelleme kipinde açılabilsin. Ayrıca yeni firmware'i sahaya yollamadan önce düşük gerilimde (ör. pil %10) güncelleme testi yapın; gerçek saha kesintileri çoğunlukla yetersiz güç ve kötü bağlantı sırasında olur.
</div>
`;
