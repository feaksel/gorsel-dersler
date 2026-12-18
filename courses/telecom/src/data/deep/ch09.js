export default String.raw`
<h3>Devre ve paket anahtarlama: iki farklı kaynak paylaşımı</h3>
<p>Devre anahtarlamada bir arama kurulurken uçtan uca fiziksel/zamansal bir yol rezerve edilir; kaynak konuşma boyunca o çağrıya aittir. Paket anahtarlamada ise veri başlıklı parçalara bölünür ve her paket, ağdaki düğümlerde <strong>depola-ilet (store-and-forward)</strong> yöntemiyle bir sonraki bağlantıya aktarılır. İstatistiksel çoklama sayesinde birçok patlamalı trafik akışı aynı bağlantıyı paylaşır; ortalama kullanım yükselir, maliyet düşer. Karşılığında paketler kuyruklarda bekler: <em>gecikme</em>, <em>jitter</em> ve kuyruk taşmasında <em>kayıp</em> ortaya çıkar. İnternet’in “best-effort” doğası buradan gelir; ses/video ve endüstriyel kontrol gibi uygulamalar gecikmeye duyarlıysa QoS, trafik şekillendirme veya aşırı boyutlandırma gerekir. Tarihçe: Paul Baran’ın (RAND, 1960’lar) dağıtık paket ağları ve Donald Davies’in (NPL) “packet” kavramı, 29 Ekim 1969’da UCLA–SRI arasındaki ilk ARPANET mesajına ve 1970’lerde TCP/IP’nin doğuşuna uzanır.</p>

<h3>Katmanlar ve kapsülleme</h3>
<table>
  <thead><tr><th>OSI (7 katman)</th><th>TCP/IP (5 katman)</th><th>Bu katmandaki birim</th><th>Örnek</th></tr></thead>
  <tbody>
    <tr><td>7 Uygulama</td><td rowspan="3">Uygulama</td><td>Veri / mesaj</td><td>HTTP, DNS, SMTP, gRPC</td></tr>
    <tr><td>6 Sunum</td><td>Kodlama, sıkıştırma, şifreleme</td><td>TLS (pratikte taşıma ile uygulama arası), UTF-8, JPEG</td></tr>
    <tr><td>5 Oturum</td><td>Oturum yönetimi</td><td>RPC oturumları, çerezler</td></tr>
    <tr><td>4 Taşıma</td><td>Taşıma</td><td>Segment (TCP) / datagram (UDP)</td><td>TCP, UDP, QUIC</td></tr>
    <tr><td>3 Ağ</td><td>Ağ / İnternet</td><td>Paket</td><td>IPv4, IPv6, ICMP</td></tr>
    <tr><td>2 Veri bağlantısı</td><td>Veri bağlantısı</td><td>Çerçeve</td><td>Ethernet, Wi-Fi 802.11, PPP</td></tr>
    <tr><td>1 Fiziksel</td><td>Fiziksel</td><td>Bit / sembol</td><td>1000BASE-T, fiber, 5G PHY</td></tr>
  </tbody>
</table>

<div class="fcard">
  <span class="flabel">KAPSÜLLEME (ENCAPSULATION)</span>
  <div class="fmath">$$\underbrace{\text{[Eth Başlık]}\,[\text{IP Başlık}]\,[\text{TCP Başlık}]\,\text{Uygulama Verisi}\,[\text{Eth FCS}]}_{\text{hat üzerindeki Ethernet çerçevesi}}$$</div>
  <p>Her katman yalnızca kendi başlığını ekler ve üst katmanın içeriğini yük (payload) olarak taşır. Yönlendiriciler tipik olarak 3. katmana kadar işler (IP başlığını okur, TTL’yi bir azaltır, yeni bir 2. katman çerçevesi oluşturur); switch’ler 2. katmanda MAC’e bakar. Bu ayrım, aynı IP paketinin bakır, fiber, Wi-Fi veya 5G üzerinden taşınabilmesini sağlar.</p>
</div>

<h3>Ethernet çerçevesi, switch ve yerel ağ</h3>
<table>
  <thead><tr><th>Alan</th><th>Uzunluk</th><th>Görev</th></tr></thead>
  <tbody>
    <tr><td>Preamble + SFD</td><td>7 + 1 B</td><td>Senkronizasyon, çerçeve başlangıcı (hat üzerinde ek yük)</td></tr>
    <tr><td>Hedef MAC</td><td>6 B</td><td>Yerel hedef arayüz (yayın: FF:FF:FF:FF:FF:FF)</td></tr>
    <tr><td>Kaynak MAC</td><td>6 B</td><td>Gönderen arayüz; switch öğrenmesi için kullanılır</td></tr>
    <tr><td>EtherType (802.1Q varsa 0x8100 + 4 B tag)</td><td>2 B</td><td>Yükün protokolü (0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP)</td></tr>
    <tr><td>Yük (payload)</td><td>46–1500 B</td><td>IP paketi; MTU 1500 B, jumbo çerçeveler 9000 B’ye kadar</td></tr>
    <tr><td>FCS (CRC-32)</td><td>4 B</td><td>Hata tespiti; bozuk çerçeve atılır, düzeltilmez</td></tr>
  </tbody>
</table>
<p><strong>Switch:</strong> Kaynak MAC’i ve geldiği portu tabloya yazar; hedef MAC tabloda varsa yalnızca o porta, yoksa/broadcast ise tüm portlara (flooding) gönderir. Her port ayrı bir çarpışma alanıdır ve tam çift yönlü çalışır. <strong>VLAN (802.1Q):</strong> 12 bitlik VLAN ID ile tek fiziksel altyapıda mantıksal yayın alanları ayırır. <strong>STP/RSTP:</strong> Yedekli fiziksel topolojilerde döngüleri kırar; modern veri merkezlerinde yerini TRILL/EVPN-VXLAN gibi çözümlere bırakır. <strong>Akış kontrolü yoktur:</strong> Ethernet çerçeveyi düşürür, güvenilirliği üst katman (TCP/QUIC) sağlar.</p>

<h3>IP, adresleme, yönlendirme ve DNS</h3>
<p><strong>IPv4</strong> 32 bit (noktalı dörtlü, ör. 192.168.1.10), <strong>IPv6</strong> 128 bittir (16 bitlik sekiz grup). <strong>CIDR</strong> öneki ağı belirtir: /24 → 256 adres (254 kullanılabilir host), /16 → 65.536 adres; yönlendiriciler “en uzun önek eşleşmesi” (longest prefix match) kuralıyla iletir. <strong>NAT</strong>, özel IPv4 adreslerini tek bir genel adres/port altında çevirir; IPv4 tükenmesini geciktirmiştir ama uçtan uca bağlanabilirliği zorlaştırır (delik açma, STUN/TURN). IPv6’da başlık sabit ve büyük adres alanı vardır; geçiş ikili yığın, tünelleme ve NAT64 ile yapılır. <strong>ARP</strong> aynı L2 ağında IP→MAC çözümlemesi yapar; IPv6’da bunun yerine NDP (Neighbor Discovery) vardır. <strong>DNS</strong> hiyerarşik bir ad alanıdır: kök → TLD (.tr, .com) → yetkili sunucular; özyinelemeli çözücüler TTL’li önbelleklerle yanıtı hızlandırır, DNSSEC imzalarla bütünlüğü sağlar. <strong>Yönlendirme:</strong> OSPF gibi iç ağ geçidi protokolleri bir otonom sistem (AS) içinde bağlantı durumu (link-state) ve Dijkstra ile en kısa yolu bulur; <strong>BGP</strong> AS’ler arasında yol-vektör (path-vector) bilgisi taşır ve politika/ekonomi temelli kararlar verir. İnternet, bu yüzden yalnızca bir graf değil, bir “ağların ağı”dır.</p>

<h3>Taşıma katmanı: TCP, UDP, QUIC ve TLS</h3>
<div class="fcard">
  <span class="flabel">TCP: GÜVENİLİR BAYT AKIŞI</span>
  <div class="fmath">$$\text{SYN}\rightarrow\text{SYN-ACK}\rightarrow\text{ACK},\qquad \text{BDP}=C\times\text{RTT},\qquad W_{\text{cwnd}}\ \text{AIMD: } +1\ \text{her RTT},\ \div 2\ \text{kayıpta}$$</div>
  <p>TCP her baytı sıra numarasıyla gönderir; alıcı ACK ve pencere (rwnd) ile akışı kontrol eder. Kayıp, üçlü tekrarlı ACK veya zaman aşımıyla fark edilir ve yeniden gönderilir. Tıkanıklık kontrolü yavaş başlangıç (slow start), ardından AIMD testere dişi (Reno) veya daha yumuşak CUBIC; modern BBR ise gecikme ve bant genişliği modeliyle çalışır. Yüksek hızlı, uzun RTT’li yollarda pencere ölçekleme ve büyük tamponlar gerekir.</p>
</div>
<table>
  <thead><tr><th>Özellik</th><th>TCP</th><th>UDP</th><th>QUIC (HTTP/3)</th></tr></thead>
  <tbody>
    <tr><td>Bağlantı / güvenilirlik</td><td>Bağlantılı, sıralı, güvenilir bayt akışı</td><td>Bağlantısız, en iyi çaba datagram</td><td>UDP üzerinde bağlantılı, güvenilir, şifreli</td></tr>
    <tr><td>El sıkışma</td><td>TCP 1 RTT + TLS 1.3 1 RTT</td><td>Yok</td><td>1 RTT (tekrar bağlantıda 0-RTT)</td></tr>
    <tr><td>Akış bağımsızlığı</td><td>Tek bayt akışı: kayıp tüm akışı bekletir (HOL blocking)</td><td>Uygulamaya bağlı</td><td>Çoklu bağımsız akış; bir kayıp diğerlerini bekletmez</td></tr>
    <tr><td>Hareketlilik</td><td>Bağlantı 4’lüyle (IP, port) bağlı; IP değişince kopar</td><td>—</td><td>Connection ID ile ağ değişiminde bağlantıyı korur</td></tr>
    <tr><td>Tipik kullanım</td><td>Web (HTTP/1.1, HTTP/2), dosya, SSH, e-posta</td><td>DNS, VoIP (RTP), oyun, video yayını</td><td>Modern web, video, API’ler</td></tr>
  </tbody>
</table>
<p><strong>TLS 1.3:</strong> İstemci ve sunucu ClientHello/ServerHello içinde anahtar paylaşımı (tipik X25519/ECDHE) yapar; sunucu sertifikasıyla kimliğini kanıtlar ve sertifika zinciri güvenilir bir kök CA’ya kadar doğrulanır. El sıkışmadan sonra trafik AEAD (AES-GCM veya ChaCha20-Poly1305) ile şifrelenir ve bütünlük korunur; gizli anahtarlar oturum sonunda silinerek ileri gizlilik (forward secrecy) sağlanır. QUIC, TLS 1.3’ü taşıma katmanına gömer; HTTP/3 başlık sıkıştırması (QPACK) ve akış önceliklendirmesiyle mobil/uzun RTT’li ağlarda gecikmeyi belirgin azaltır.</p>

<div class="worked">
  <h4>Çözümlü örnekler</h4>
  <ol>
    <li><strong>BDP:</strong> 10 Gbit/s, RTT 20 ms → <span class="inline-math">$10^{10}\times0{,}02 = 2\times10^8\ \text{bit}=25\ \text{MB}$</span> “uçta” veri olmalıdır. Bu, 64 KB’lık tek bir TCP penceresiyle 10 Gbit/s’e ulaşılamayacağını gösterir.</li>
    <li><strong>Çerçeve verimliliği:</strong> 1500 B yüklük çerçeve: 1500 / (8 preamble + 1500 + 18 başlık/sonda + 12 IFG) = 1500/1538 ≈ %97,5. 64 B’lik küçük çerçeve: yük 46 B, hat üzerinde 8+64+12=84 B → 46/84 ≈ %54,8. Küçük paketler hattı ek yükle doldurur; bu yüzden veri merkezlerinde çerçeve birleştirme (frame aggregation) ve büyük MTU kullanılır.</li>
  </ol>
</div>

<h3>Omurga, veri merkezi ve yazılım tanımlı ağlar</h3>
<p>Erişim ağları (GPON, DOCSIS, 5G) bir ISS’nin kenar yönlendiricisine bağlanır. ISS’ler birbirleriyle <strong>IXP</strong>’lerde eşleşir (peering); yukarı akış sağlayıcılarından <strong>transit</strong> satın alırlar. İçerik sağlayıcıları kendi küresel omurgalarını (AS’ler) işletir, <strong>CDN</strong> önbellekleriyle içeriği kullanıcıya yaklaştırır. Veri merkezinde sunucular <strong>Top-of-Rack (ToR)</strong> switch’lerine, onlar <strong>leaf</strong> switch’lere, leaf’ler <strong>spine</strong> switch’lere bağlanır: her leaf her spine’a bağlı olduğundan eşit maliyetli çoklu yol (ECMP) ve öngörülebilir gecikme elde edilir; bu Clos/leaf-spine mimarisi doğu-batı (sunucular arası) trafiğin patlamasına yanıt verir. <strong>SDN</strong> kontrol düzlemini veri düzleminden ayırır: merkezi denetleyici ağı uygulama ihtiyaçlarına göre programlar; <strong>NFV</strong> güvenlik duvarı, NAT, yük dengeleyici gibi işlevleri özel donanım yerine sanal makinelerde/konteynerlerde çalıştırır. Bulut, ölçeklenebilir veri merkezlerinin programlanabilir ağlarla birleşimidir.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “Switch güvenilir teslim sağlar”: Ethernet çerçeveyi taşır, kayıpta yeniden göndermez; güvenilirlik TCP/QUIC’in işidir. “IP adresi bilgisayarın kalıcı kimliğidir”: IP adresi ağa göre değişir; uçtan uca oturum kimliği taşıma katmanı ve TLS sertifikalarıyla kurulur. “CRC-32 veriyi düzeltir”: yalnızca hata tespiti yapar; düzeltme için FEC veya yeniden gönderim gerekir. “TLS yalnızca şifrelemedir”: kimlik doğrulama, bütünlük, anahtar anlaşması ve ileri gizliliği de kapsar. “TCP her zaman UDP’den iyidir”: gecikmeye duyarlı gerçek zamanlı uygulamalarda yeniden gönderim zararlı olabilir; QUIC ise ikisinin avantajlarını birleştirir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Katmanlı sorun giderme: önce fiziksel (link up, optik güç, CRC sayaçları), sonra L2 (MAC tablosu, VLAN, STP), L3 (IP, ARP, rota, TTL, MTU/PMTUD), L4 (port, el sıkışma, rwin/cwnd, retransmit), en son uygulama (DNS, TLS, HTTP). Wireshark’te bir TCP oturumunun zaman-çizelgesi (Time-Sequence) grafiği, kayıp ve sıfır pencere gibi sorunları saniyeler içinde görünür kılar.
</div>
`;
