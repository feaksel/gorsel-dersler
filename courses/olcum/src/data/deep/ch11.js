export default String.raw`
<h3>Enstrümanlar konuşmaya başladığında: SCPI ve VISA</h3>
<p>Bir laboratuvarı birkaç enstrümandan oluşan bir test sistemine dönüştürmek için ortak bir komut dili ve ortak bir bağlantı katmanı gerekir. SCPI (Programlanabilir Enstrümanlar için Standart Komutlar) komutların sözdizimini, hiyerarşisini ve sorgu biçimini tanımlar. VISA ise GPIB, USB-TMC, Ethernet ve VXI gibi farklı fiziksel bağlantıları tek bir yazılım arayüzünde birleştirir. Python’da PyVISA bu ikisini pratik hale getirir.</p>

<div class="fcard">
  <span class="flabel">SCPI SÖZDİZİMİ</span>
  <div class="fmath">$$\text{MEASure}:\text{VOLTage}[: \text{DC}]? \;\longrightarrow\; +9{,}99812$$</div>
  <p>Komut ağacı kök düğümden başlar; iki nokta üst üste alt düğümleri ayırır. Büyük harfli kısım kısa biçim, tam yazım uzun biçimdir. Köşeli parantez içindeki düğüm isteğe bağlıdır. Soru işaretiyle biten komut yanıt döndürür; yıldızla başlayanlar IEEE 488.2 ortak komutlarıdır: *IDN?, *RST, *OPC?, *CLS.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Temel SCPI oturumu</h4>
  <ol>
    <li><code>*IDN?</code> → <code>ACME,DMM-6500,SN0421,1.2.3</code>. İlk adımda cihazın doğru model ve seri numarası olduğu doğrulanır.</li>
    <li><code>*RST</code> → cihazı bilinen varsayılan duruma getirir. Ardından <code>CONF:VOLT:DC 10</code> ile 10 V aralığı ve DC gerilim ölçümü seçilir.</li>
    <li><code>:MEAS:VOLT:DC?</code> → <code>+9.99812</code>. Ölçüm komutu genellikle yapılandırma, tetikleme ve okumayı tek adımda yapar.</li>
    <li><code>*OPC?</code> → <code>1</code> yanıtı, önceki komutların işlenmesinin tamamlandığını bildirir; akışta güvenli senkronizasyon sağlar.</li>
    <li><code>SYST:ERR?</code> → <code>+0,"No error"</code>. Hata yoksa kuyruk boştur; hata varsa negatif kod ve açıklama döner.</li>
  </ol>
</div>

<h3>VISA kaynakları ve PyVISA</h3>
<p>Her enstrümana bir VISA kaynak adıyla erişilir. Kaynak adı; arayüz tipi, kart/adres veya IP/port bilgisini içerir. PyVISA ile kaynak açılır, zaman aşımı ayarlanır ve komutlar gönderilip yanıtlar okunur. Test yazılımında zaman aşımı, satır sonu karakteri ve hata denetimi baştan ayarlanmalıdır.</p>

<div class="fcard">
  <span class="flabel">VISA KAYNAK ADI ÖRNEKLERİ</span>
  <div class="fmath">$$\text{GPIB0::22::INSTR}, \quad \text{USB0::0x2A8D::0x1301::MY12345678::INSTR}, \quad \text{TCPIP0::192.168.1.50::5025::SOCKET}$$</div>
  <p>LAN üzerinden ham soket bağlantısında birçok enstrüman 5025 TCP portunu kullanır. VXI-11 protokolünde ise kaynak adı <code>inst0::INSTR</code> ile biter. USB-TMC kaynağı üretici ve model kimliklerini içerir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: PyVISA ile ölçüm ve hata yönetimi</h4>
  <ol>
    <li><code>rm = pyvisa.ResourceManager()</code> ile VISA kütüphanesi başlatılır.</li>
    <li><code>inst = rm.open_resource('TCPIP0::192.168.1.50::5025::SOCKET')</code>; <code>inst.timeout = 2000</code> ile 2 s zaman aşımı ayarlanır.</li>
    <li><code>inst.write('CONF:VOLT:DC 10')</code> yapılandırmayı gönderir; <code>inst.query(':MEAS:VOLT:DC?')</code> yanıtı okur ve <code>float()</code> ile sayıya çevrilir.</li>
    <li>Her adımdan sonra <code>inst.query('SYST:ERR?')</code> okunur; <code>+0</code> dışındaki yanıt test akışını durdurmalıdır. Aksi halde bir sonraki ölçüm yanlış bir bağlamda alınabilir.</li>
  </ol>
</div>

<h3>Test dizisi, kayıt ve tekrarlanabilirlik</h3>
<p>Otomatik test bir durum makinesi olarak tasarlanmalıdır: başlat, yapılandır, tetiklemeye hazırla, tetikle, bekle, oku, sınırla karşılaştır, kaydet ve raporla. Her adımın sonucu ve süresi kaydedilir; hata durumunda akış güvenli bir duruma geçer. Ölçüm dağılımı ve süreç yeterliliği (Cpk), sistemin yalnızca doğru ölçüp ölçmediğini değil, üretimin toleranslar içinde ne kadar tutarlı kaldığını da gösterir.</p>

<div class="fcard">
  <span class="flabel">SÜREÇ YETERLİLİĞİ</span>
  <div class="fmath">$$C_{pk} = \min\!\left(\frac{\text{USL}-\mu}{3\sigma},\ \frac{\mu-\text{LSL}}{3\sigma}\right)$$</div>
  <p>5,00 V çıkış için $\text{USL}=5{,}05\ \text{V}$, $\text{LSL}=4{,}95\ \text{V}$, $\mu=5{,}00\ \text{V}$, $\sigma=0{,}01\ \text{V}$: her iki taraf da $0{,}05\ \text{V}$; $3\sigma=0{,}03\ \text{V}$; $C_{pk}=0{,}05/0{,}03=1{,}67$. Genellikle $C_{pk}\ge1{,}33$ yeterli, $\ge1{,}67$ mükemmel kabul edilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Çevrim süresi ve parti süresi</h4>
  <ol>
    <li>Bir test noktası 5 ms anahtarlama + 20 ms DMM ölçümü = 25 ms sürüyor. 20 nokta için $20 \times 25 = 500\ \text{ms}$.</li>
    <li>Röle oturma, osiloskop ve raporlama eklenerek gerçek çevrim süresi 350 ms ölçülüyor (bazı noktalar paralel okunuyor).</li>
    <li>1000 cihazlık parti: $1000 \times 0{,}35\ \text{s} = 350\ \text{s} \approx 5{,}8\ \text{dk}$ saf test süresi.</li>
    <li>Fixtür değişimi, kalibrasyon doğrulaması ve yeniden testler eklendiğinde toplam süre artar; kapasite planlaması bu ek süreleri içermelidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Yanıtın hazır olmasını beklemeden okumak. Birçok ölçüm komutu yanıtı hemen döndürmez; <code>*OPC?</code> veya servis isteği (SRQ) gibi senkronizasyon kullanılmazsa yazılım önceki ölçümün değerini okur. Ayrıca sabit bir <code>sleep</code> süresine güvenmek cihaz yavaşladığında veya yük arttığında sessiz hatalara yol açar; belirsiz bekleme yerine cihazın kendi tamamlanma bildirimi kullanılmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir gece boyu süren testte sonuçların bir kısmı “kaldı” görünüyordu. Sabah incelemede, test yazılımının hata kuyruğunu okumadığı ve bir DMM’nin zaman aşımı sonrası yeni bağlantıda aralığı sıfırladığı ortaya çıktı. Akışa hata kuyruğu denetimi ve her test başında yapılandırma doğrulaması eklenince sorun ortadan kalktı. Otomasyon, hataları gizlemek yerine görünür kılmalıdır.
</div>

<div class="key-grid">
  <div><strong>SCPI</strong><span>*IDN?, *RST, :MEAS:VOLT:DC?, *OPC?, SYST:ERR?</span></div>
  <div><strong>VISA</strong><span>GPIB0::22::INSTR · TCPIP0::IP::5025::SOCKET · USB0::…::INSTR</span></div>
  <div><strong>Akış</strong><span>Yapılandır → tetik için hazırla → *TRG → *OPC? → oku → karşılaştır → logla</span></div>
  <div><strong>Cpk</strong><span>5,00 V ± 50 mV, σ 10 mV → 1,67.</span></div>
</div>
`;
