# Sıfırdan Gigabit'e — Araştırma Paketi 03: Ağ, Kablosuz Haberleşme ve Uçtan Uca Sistem Mühendisliği (Bölüm 9–11)

> **Hedef Kitle:** Elektrik-Elektronik Mühendisliği (EE) lisans öğrencileri ve telekomünikasyon meraklıları  
> **Format:** Canvas 2D tabanlı etkileşimli animasyon ve seslendirmeli web ansiklopedisi için doğrulanmış teknik referans, storyboard ve derinleşme metinleri  
> **Kapsam:** Bölüm 9 (*Paketlerin Yükselişi*), Bölüm 10 (*Kablosuzun Büyüsü*), Bölüm 11 (*Uçtan Uca*)  
> **Son Doğrulama / Erişim Tarihi:** 16 Aralık 2026

---

## Bölüm 9: "Paketlerin Yükselişi"

### 9.1 Doğrulanmış Bilgi Paketi

#### 9.1.1 Kilit Kavramlar

**Devre Anahtarlama (Circuit Switching) ve Paket Anahtarlama (Packet Switching):**  
Geleneksel telefon şebekesi (PSTN), iki uç arasında görüşme boyunca fiziksel veya zaman/frekans dilimli adanmış bir yol ayıran **devre anahtarlama** mimarisine dayanır. Bu yaklaşımda gecikme sabittir ancak konuşma aralarındaki sessizliklerde kaynak israf edilir. 1960'larda Paul Baran, Donald Davies ve Leonard Kleinrock tarafından temelleri atılan **paket anahtarlama** ise veriyi küçük **paketlere (packets)** böler, her pakete hedef adresini taşıyan bir başlık (header) ekler ve ağ bağlantılarının **istatistiksel çoklama (statistical multiplexing)** ile paylaşılmasını sağlar. Paketler ara düğümlerde **depola-ve-ilet (store-and-forward)** prensibiyle işlenir; trafik patlamalarında tamponlarda (buffer) kuyruklanır ve aşırı yükte düşebilir (packet drop).

**Katmanlı Mimari: OSI 7 Katman Modeli ve TCP/IP Yığını:**  
**Açık Sistemler Ara Bağlantısı (Open Systems Interconnection, OSI)** modeli (ISO/IEC 7498), haberleşme işlevlerini yedi soyut katmana ayırır: (1) Fiziksel (Physical), (2) Veri Bağı (Data Link), (3) Ağ (Network), (4) Taşıma (Transport), (5) Oturum (Session), (6) Sunum (Presentation) ve (7) Uygulama (Application). Pratik İnternet mimarisi olan **TCP/IP modeli** (RFC 1122) ise bu yapıyı dört katmanda toplar: Ağ Erişimi (Link), İnternet (Internet), Taşıma (Transport) ve Uygulama (Application).

**Kapsülleme (Encapsulation):**  
Uygulama katmanında üretilen **veri (data)**, yığından aşağı inerken her katmanın kontrol bilgilerini (başlık ve gerekirse sonluk) alarak dönüşür:
$$\text{Veri (Data)} \xrightarrow{\text{L4}} \text{Segment / Datagram} \xrightarrow{\text{L3}} \text{Paket (Packet)} \xrightarrow{\text{L2}} \text{Çerçeve (Frame)} \xrightarrow{\text{L1}} \text{Bit Akışı (Bits / Semboller)}$$
Alıcı tarafta bu süreç tersine işler (**kapsül açma / decapsulation**).

**Ethernet Çerçevesi (Ethernet Frame), MAC Adresi ve Katman-2 Anahtarlama:**  
IEEE 802.3 standardına göre bir Ethernet II çerçevesi şu alanlardan oluşur:
- **Giriş Dizisi (Preamble, 7 bayt)** (`10101010...`) + **Çerçeve Başlangıç Sınırlayıcısı (Start Frame Delimiter, SFD, 1 bayt)** (`10101011`): Alıcı saat senkronizasyonunu sağlar (L1 yükü olarak sayılır).
- **Hedef ve Kaynak MAC Adresleri (Destination/Source Media Access Control Address, 6'şar bayt):** 48-bitlik küresel benzersiz donanım adresleridir; ilk 24 bit IEEE tarafından atanan **Kurumsal Benzersiz Tanımlayıcı (Organizationally Unique Identifier, OUI)**, son 24 bit üretici cihaz numarasıdır.
- **EtherType (2 bayt):** Üst katman protokolünü belirtir (`0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6, `0x8100` 802.1Q VLAN etiketi).
- **Yük (Payload, 46–1500 bayt):** Standart **Maksimum İletim Birimi (Maximum Transmission Unit, MTU)** 1500 bayttır; 46 bayttan kısa veriler dolgu (padding) ile tamamlanır, böylece minimum çerçeve boyu 64 bayt (başlık+yük+FCS) olur.
- **Çerçeve Kontrol Dizisi (Frame Check Sequence, FCS, 4 bayt):** IEEE 802.3 **Döngüsel Artıklık Denetimi (Cyclic Redundancy Check, CRC-32)** polinomu ($G(x) = x^{32}+x^{26}+x^{23}+x^{22}+x^{16}+x^{12}+x^{11}+x^{10}+x^8+x^7+x^5+x^4+x^2+x+1$, `0x04C11DB7`) ile tek/çoklu bit hatalarını tespit eder. Çerçeveler arasında en az 12 baytlık **Çerçeve Arası Boşluk (Interframe Gap, IFG)** bulunur.

**Çakışma Alanı (Collision Domain), Yayın Alanı (Broadcast Domain) ve CSMA/CD'den Tam Çift Yönlüye Geçiş:**  
İlk Ethernet ağları ortak koaksiyel kablo (10BASE5/10BASE2) ve Katman-1 çoklayıcı (hub) üzerinde **yarı çift yönlü (half-duplex)** çalışıyordu. Tüm cihazlar aynı **çakışma alanını** paylaşıyor ve **Çarpışma Algılamalı Taşıyıcı Dinleyen Çoklu Erişim (Carrier Sense Multiple Access with Collision Detection, CSMA/CD)** mekanizmasını kullanıyordu: düğüm hattı dinler, boşsa gönderir, çakışma algılarsa bozma sinyali (jam signal) yollar ve **ikili üstel geri çekilme (binary exponential backoff)** ile beklerdi. Çakışmanın çerçeve bitmeden algılanabilmesi için minimum çerçeve süresi, gidiş-dönüş yayılım süresinden uzun olmalıydı (10 Mbps'de 512 bit = 64 bayt $\Rightarrow 51.2\,\mu\text{s}$ yuva süresi). **Katman-2 Anahtarların (Switch)** yaygınlaşması ve bükümlü çiftte ayrı iletim/alım yollarının kullanılmasıyla **tam çift yönlü (full-duplex)** haberleşmeye geçildi; anahtar her portu ayrı bir çakışma alanına böldüğü için modern 1G/10G/400G/800G Ethernet'te CSMA/CD fiilen tarih oldu. Ancak anahtarlar **yayın alanını (broadcast domain)** bölmez; bunu **Yönlendiriciler (Routers)** ve **Sanal Yerel Alan Ağları (Virtual LAN, VLAN)** yapar.

**VLAN (IEEE 802.1Q) ve Yayılan Ağaç Protokolleri (STP/RSTP):**  
**IEEE 802.1Q**, Ethernet başlığına 4 baytlık bir etiket (Tag) ekler; içindeki 12-bitlik **VLAN Tanımlayıcısı (VLAN ID, VID)** ile tek fiziksel anahtar üzerinde 4094 adet mantıksal yayın alanı yalıtımı sağlar (3-bitlik PCP alanı ise Katman-2 QoS önceliklendirmesi yapar). Anahtarlar arası yedekli bağlantılar Katman-2'de **yayın fırtınası (broadcast storm)** ve MAC tablosu kararsızlığına yol açar. **Yayılan Ağaç Protokolü (Spanning Tree Protocol, STP — IEEE 802.1D)**, **Köprü Protokolü Veri Birimleri (BPDU)** değiş tokuşuyla bir **Kök Köprü (Root Bridge)** seçip yedek yolları mantıksal olarak engelleyerek döngüsüz topoloji kurar. **Hızlı STP (Rapid STP, RSTP — IEEE 802.1w)**, yakınsama süresini 30–50 saniyeden milisaniyelere/1–2 saniyeye indirmiştir.

**ARP, IPv4/IPv6, CIDR ve NAT:**  
**Adres Çözümleme Protokolü (Address Resolution Protocol, ARP — RFC 826)**, yerel ağda bilinen bir IPv4 adresinin karşılık gelen MAC adresini yayın (broadcast) sorgusuyla öğrenir (IPv6'da bu işlevi ICMPv6 tabanlı **Komşu Keşif Protokolü / Neighbor Discovery Protocol, NDP — RFC 4861** üstlenir).  
- **IPv4 (RFC 791):** 32-bit adres ($\approx 4.29 \times 10^9$ adres), değişken (20–60 bayt) başlık, başlık sağlama toplamı (header checksum) ve paketlerin sonsuz döngüye girmesini önleyen **Yaşam Süresi (Time to Live, TTL)** alanı içerir. **Sınıfsız Alanlar Arası Yönlendirme (Classless Inter-Domain Routing, CIDR — RFC 4632)**, eski A/B/C sınıflarını kaldırarak `/prefix` notasyonuyla esnek alt ağ maskeleme ve rota özetlemesi (route aggregation) getirmiştir. Adres kıtlığını aşmak için kullanılan **Ağ Adresi Çevirisi (Network Address Translation, NAT / PAT — RFC 3022)**, özel IPv4 adreslerini (RFC 1918) port numaraları yardımıyla tek/az sayıda genel IPv4 arkasına gizler, ancak uçtan uca bağlanabilirliği kırar.
- **IPv6 (RFC 8200):** 128-bit adres ($\approx 3.4 \times 10^{38}$ adres), sabit 40 baytlık sadeleştirilmiş başlık (yönlendiricilerde başlık sağlama toplamı ve parçalamayı kaldırır), **Atlama Sınırı (Hop Limit)**, durumsuz otomatik yapılandırma (SLAAC) ve yerleşik çoklu yayın/uzantı başlıkları sunar.

**Yönlendirme (Routing), OSPF, BGP ve DNS:**  
Yönlendiriciler, gelen paketin hedef IP adresini **yönlendirme tablosundaki (routing table)** öneklerle **en uzun önek eşleşmesi (longest prefix match)** kuralıyla karşılaştırır.
- **OSPFv2 (Open Shortest Path First — RFC 2328):** Bir **Otonom Sistem (Autonomous System, AS)** içinde çalışan **bağlantı-durumu (link-state)** iç geçit protokolüdür (IGP). Yönlendiriciler LSA (Link-State Advertisement) yayarak tüm topoloji haritasını (LSDB) çıkarır ve **Dijkstra'nın En Kısa Yol Önce (SPF)** algoritmasıyla düşük maliyetli yolları hesaplar.
- **BGP-4 (Border Gateway Protocol — RFC 4271):** İnternet'i oluşturan on binlerce AS'yi birbirine bağlayan **yol-vektörü (path-vector)** dış geçit protokolüdür (EGP). Saf mesafe yerine ticari politikalar (yerel tercih, AS_PATH uzunluğu, MED) üzerinden karar verir. Operatörler ya ücretli **transit** satın alır ya da **İnternet Değişim Noktalarında (Internet Exchange Point, IXP)** doğrudan **eşleşme (peering)** yaparak maliyeti ve gecikmeyi düşürür.
- **DNS (Domain Name System — RFC 1034/1035):** İnsan okunabilir alan adlarını IP adreslerine (A/AAAA), yetkili sunuculara (NS) veya posta sunucularına (MX) çözen hiyerarşik dağıtık veritabanıdır. İstemci özyinelemeli çözümleyiciye (recursive resolver) sorar; çözümleyici önbellekte (TTL süresi boyunca) yoksa kök (`.`) → Üst Düzey Alan (TLD, `.tr`/`.com`) → yetkili ad sunucusu zincirini yinelemeli (iterative) olarak sorgular.

**Taşıma Katmanı: TCP, UDP, QUIC, TLS 1.3 ve HTTP Evrimi:**  
- **TCP (Transmission Control Protocol — RFC 9293, eski RFC 793):** Bağlantı yönelimli, güvenilir, sıralı bayt akışı sunar. **3 yollu el sıkışma (3-way handshake: SYN → SYN-ACK → ACK)** ile başlar. Alıcının tamponunu taşırmamak için **akış kontrolü (flow control)** (`rwnd` penceresi) ve **kayan pencere (sliding window)** kullanır. Ağ darboğazını yönetmek için **tıkanıklık kontrolü (congestion control)** uygular (`cwnd`):
  - **TCP Reno (RFC 5681):** Kayıp tabanlı **Toplamsal Artış Çarpımsal Azalış (AIMD)**; yavaş başlangıç (slow start) sonrası her RTT'de $+1$ MSS artar, kayıpta yarıya iner. Yüksek hızlı uzun mesafeli hatlarda tek bir kayıptan toparlanması çok yavaştır.
  - **TCP CUBIC (RFC 9438, Ağustos 2023):** Pencere büyümesini RTT'den bağımsız olarak son kayıptan geçen zamanın kübik fonksiyonuyla yönetir; modern Linux/Windows/macOS çekirdeklerinin varsayılan algoritmasıdır.
  - **BBR (Bottleneck Bandwidth and Round-trip propagation time):** Google tarafından geliştirilen model tabanlı yaklaşımdır; paket kaybını beklemek yerine darboğaz bant genişliği ($BtlBw$) ve minimum gidiş-dönüş yayılım süresini ($RTprop$) kestirerek çalışma noktasını tam BDP'de tutar ve **tampon şişmesini (bufferbloat)** önler.
- **UDP (User Datagram Protocol — RFC 768):** Yalnızca 8 baytlık başlığa sahip, bağlantısız, yeniden iletimsiz, düşük ek yüklü taşıma protokolüdür (DNS, VoIP, çevrimiçi oyunlar ve QUIC'in taşıyıcısı).
- **TLS 1.3 (Transport Layer Security — RFC 8446, Ağustos 2018):** Eski zayıf şifre paketlerini kaldıran, yalnızca **ileri gizlilik (forward secrecy)** sağlayan geçici Diffie-Hellman (ECDHE) kullanan ve kriptografik el sıkışmayı **1-RTT**'ye (oturum devamında **0-RTT**'ye) indiren güvenlik katmanıdır.
- **HTTP/1.1 → HTTP/2 → QUIC (RFC 9000) & HTTP/3 (RFC 9114):** HTTP/1.1 metin tabanlıdır ve aynı TCP bağlantısında uygulama katmanı **hat başı engellemesine (Head-of-Line blocking, HOL blocking)** maruz kalır. HTTP/2 (RFC 9113) ikili çerçeveleme, çoklama (multiplexing) ve HPACK başlık sıkıştırması getirdi ancak tüm akışlar tek TCP bağlantısında olduğundan tek bir kayıp TCP paketi tüm akışları dondurur (taşıma katmanı HOL blocking). **QUIC (RFC 9000, Mayıs 2021)**, UDP üzerinde çalışır, TLS 1.3'ü gömülü olarak taşır (bağlantı + şifreleme toplam **1-RTT**, tekrar bağlantıda **0-RTT**), birbirinden bağımsız çoklu akışlarla HOL engellemesini çözer ve IP adresi değişse bile (Wi-Fi → 5G geçişi) **Bağlantı Kimliği (Connection ID)** sayesinde oturumu korur (**bağlantı göçü / connection migration**). **HTTP/3 (RFC 9114, Haziran 2022)**, HTTP semantiğini QUIC ve QPACK başlık sıkıştırması üzerine oturtur.

**Gecikme (Latency), Seğirme (Jitter), Güvenilirlik ve Modern Ethernet/Veri Merkezi Mimarileri:**  
Ağ kalitesi dört temel metrikle ölçülür: tek yön/gidiş-dönüş **gecikme**, paketler arası gecikme varyasyonu olan **seğirme (jitter)**, veri aktarım hızı ve paket kaybına bağlı **güvenilirlik**.  
- **Ethernet Hız Evrimi:** 1983'te 10 Mbps (10BASE5) ile başlayan IEEE 802.3 ailesi; 100M (1995), 1G (1998/1999), 10G (2002), 40G/100G (2010), 200G/400G (802.3bs, 2017), 100G/şerit tabanlı **800G Ethernet (IEEE 802.3df-2024, onay Şubat 2024)** ve 200G/şerit (224G SerDes, PAM4) tabanlı **800G ve 1.6 Tb/s Ethernet (IEEE 802.3dj-2026, onay 9 Aralık 2026)** seviyesine ulaşmıştır.
- **Ethernet Üzerinden Güç (Power over Ethernet, PoE):** Tek Cat5e/Cat6 kablodan veriyle birlikte DC güç taşır: IEEE 802.3af (Type 1, PSE 15.4 W), 802.3at PoE+ (Type 2, PSE 30 W), **802.3bt PoE++ / 4PPoE (2018)** ise dört bükümlü çifti de kullanarak Type 3'te **60 W** (PD'de ~51 W) ve Type 4'te **100 W** (PD'de ~71–90 W) güç sağlar.
- **Zamana Duyarlı Ağlar (Time-Sensitive Networking, TSN):** Endüstriyel otomasyon ve otomotiv için standart Ethernet'e deterministik, mikrosaniye düzeyinde sınırlı gecikme kazandırır; **IEEE 802.1AS (gPTP)** ile nanosekonder hassasiyette saat senkronizasyonu ve **IEEE 802.1Qbv (Time-Aware Shaper)** ile zaman kapılı kuyruk çizelgeleme uygular.
- **Veri Merkezi, SDN/NFV, Bulut ve CDN:** Modern veri merkezleri, geleneksel 3 katmanlı (access-distribution-core) STP topolojisi yerine tüm sunucular arasında eşit atlama sayısı ve yüksek doğu-batı (east-west) bant genişliği sağlayan, **Clos ağı** prensibine dayalı **Yaprak-Omurga (Leaf-Spine)** mimarisini ve **Eşit Maliyetli Çoklu Yol (ECMP)** yönlendirmeyi kullanır. **Yazılım Tanımlı Ağlar (Software-Defined Networking, SDN)**, kontrol düzlemini (control plane) veri düzleminden (data plane) ayırarak merkezi programlanabilirlik (OpenFlow, P4) sunar; **Ağ İşlevi Sanallaştırma (Network Functions Virtualization, NFV)** ise güvenlik duvarı, yük dengeleyici ve yönlendirici gibi donanım kutularını standart x86/ARM sunucularda sanal/konteyner iş yükleri olarak çalıştırır. **Bulut (Cloud)** bilişim, **İçerik Dağıtım Ağları (Content Delivery Network, CDN — BGP Anycast ve uç önbellekleme)**, denizaltı fiber optik **İnternet omurgası** ve bölgesel **IXP**'ler birlikte küresel gecikmeyi onlarca milisaniyeye indirir.

#### 9.1.2 Temel Denklemler ve Sembol Tanımları

1. **Uçtan Uca Paket Gecikmesi (Tek Atlama İçin):**
$$d_{\text{düğüm}} = d_{\text{işleme}} + d_{\text{kuyruk}} + d_{\text{iletim}} + d_{\text{yayılım}} = d_{\text{işleme}} + d_{\text{kuyruk}} + \frac{L}{R} + \frac{s}{v}$$
- $L$: Paket uzunluğu (bit)
- $R$: Bağlantı iletim hızı (bit/s)
- $s$: Fiziksel hat uzunluğu (m)
- $v$: Sinyalin ortamdaki yayılım hızı (m/s; standart tek modlu fiberde $v \approx c / n \approx 2.0 \times 10^8\text{ m/s}$, bakır kabloda $\approx 2.0\text{–}2.3 \times 10^8\text{ m/s}$)
- $d_{\text{kuyruk}}$: Tampon yoğunluğuna ($\rho = La/R$, trafik şiddeti) bağlı stokastik kuyruklama gecikmesi (M/M/1 modelinde $E[d_{\text{kuyruk}}] = \frac{\rho}{\mu(1-\rho)}$)

2. **Bant Genişliği–Gecikme Çarpımı (Bandwidth-Delay Product, BDP) ve Kayan Pencere Verimi:**
$$\text{BDP} = R \cdot \text{RTT}, \qquad T_{\max} \le \frac{W}{\text{RTT}}$$
- $\text{RTT}$: Gidiş-dönüş süresi (Round-Trip Time, s)
- $W$: Etkin TCP pencere boyutu ($\min(\text{cwnd}, \text{rwnd})$, bit veya bayt)
- $T_{\max}$: Pencereyle sınırlı maksimum TCP aktarım hızı (bit/s)

3. **TCP Reno Verim Modeli (Mathis Yaklaşımı) ve TCP CUBIC Pencere Fonksiyonu (RFC 9438):**
$$T_{\text{Reno}} \approx \frac{\text{MSS} \cdot 8}{\text{RTT}} \cdot \frac{1.22}{\sqrt{p}}$$
$$W_{\text{CUBIC}}(t) = C(t - K)^3 + W_{\max}, \qquad K = \sqrt[3]{\frac{W_{\max}(1 - \beta_{\text{cubic}})}{C}}$$
- $\text{MSS}$: Maksimum Segment Boyutu (Maximum Segment Size, bayt; tipik IPv4 Ethernet için 1460 B)
- $p$: Paket kayıp olasılığı (boyutsuz)
- $W_{\max}$: Son tıkanıklık olayından hemen önceki pencere boyutu (segment sayısı)
- $t$: Son pencere azaltımından bu yana geçen süre (s)
- $C$: CUBIC ölçekleme sabiti (RFC 9438'de varsayılan $C = 0.4$)
- $\beta_{\text{cubic}}$: Çarpımsal azaltım faktörü (RFC 9438'de varsayılan $\beta_{\text{cubic}} = 0.7$)

4. **Ethernet Katman-2 Çerçeve Verimliliği:**
$$\eta_{\text{Eth}} = \frac{L_{\text{yük}}}{L_{\text{yük}} + L_{\text{başlık+FCS}} + L_{\text{preamble+SFD}} + L_{\text{IFG}}}$$
- $L_{\text{başlık+FCS}} = 18\text{ B}$ (802.1Q etiketi varsa $22\text{ B}$), $L_{\text{preamble+SFD}} = 8\text{ B}$, $L_{\text{IFG}} = 12\text{ B}$

#### 9.1.3 Çözümlü Sayısal Örnekler

**Örnek 9.1 — Uzun Mesafeli 10 Gbps Bağlantıda BDP, TCP Reno Çöküşü ve CUBIC Avantajı:**  
İstanbul ile Frankfurt arasındaki bir veri merkezi omurgasında hat hızı $R = 10\text{ Gbps}$ ($10^{10}\text{ bit/s}$), gidiş-dönüş süresi $\text{RTT} = 45\text{ ms}$ ve $\text{MSS} = 1460\text{ B}$'dir.  
(a) Hattı %100 doldurmak için gereken minimum TCP pencere boyutunu (BDP) bayt ve segment cinsinden bulunuz.  
(b) TCP Reno'nun bu hızı sürdürebilmesi için tolere edebileceği maksimum paket kayıp olasılığını ($p$) hesaplayınız.  
(c) TCP CUBIC'in ($C = 0.4$, $\beta_{\text{cubic}} = 0.7$) bir kayıp sonrası $W_{\max}$ değerine yeniden ulaşma süresini ($K$) bulunuz.

*Çözüm:*  
**(a)** BDP hesabı:
$$\text{BDP} = R \cdot \text{RTT} = 10^{10}\text{ bit/s} \times 0.045\text{ s} = 4.5 \times 10^8\text{ bit} = 56.25\text{ MB}$$
Segment cinsinden pencere boyutu:
$$W_{\text{pkt}} = \frac{4.5 \times 10^8\text{ bit}}{1460 \times 8\text{ bit/segment}} \approx 38\,527.4\text{ segment}$$
*(Not: Standart 16-bit TCP penceresi en fazla 65.5 KB'dır; 56.25 MB için RFC 7323 TCP Window Scaling seçeneği zorunludur.)*

**(b)** TCP Reno için $T_{\text{Reno}} = 10^{10}\text{ bit/s}$ koşulundan $p$'yi çekelim:
$$\sqrt{p} = \frac{1460 \times 8 \times 1.22}{0.045 \times 10^{10}} = 3.1665 \times 10^{-5} \implies p \approx 1.003 \times 10^{-9}$$
Bu sonuç, TCP Reno'nun 10 Gbps hızı koruyabilmesi için **yaklaşık 1 milyar pakette en fazla 1 paket kaybına** dayanabileceğini gösterir — pratik İnternet omurgalarında imkânsızdır!

**(c)** TCP CUBIC'in toparlanma süresi $K$:
$$K = \sqrt[3]{\frac{38\,527.4 \times (1 - 0.7)}{0.4}} = \sqrt[3]{28\,895.55} \approx \mathbf{30.69\text{ s}}$$
Buna karşılık TCP Reno her RTT'de yalnızca 1 segment artarak $0.5 \times 38\,527 \times 0.045\text{ s} \approx 867\text{ saniye}$ (14.5 dakika!) harcardı. CUBIC toparlanmayı ~28 kat hızlandırır.

---

**Örnek 9.2 — Ethernet Çerçeve Verimliliği ve Paket Anahtarlama Boru Hattı (Pipelining) Kazancı:**  
(a) 1500 B yük taşıyan tam boyutlu bir Ethernet II çerçevesi ile 46 B yük taşıyan minimum boyutlu çerçevenin tel üzerindeki (wire-level) verimliliğini karşılaştırınız.  
(b) $F = 10\text{ MB}$ ($8 \times 10^7\text{ bit}$) boyutundaki bir dosya, her biri $R = 100\text{ Mbps}$ hızında ve $d_{\text{yayılım}} = 2\text{ ms}$ yayılım gecikmeli $N = 3$ ardışık depola-ve-ilet (store-and-forward) bağlantısından geçiriliyor. Veriyi tek blok göndermek ile $L = 1500\text{ B}$ ($12\,000\text{ bit}$) paketlere bölmek arasındaki toplam iletim süresini (kuyruklama ve başlık ek yükü ihmal edilerek) karşılaştırınız.

*Çözüm:*  
**(a)** 1500 B yük için toplam tel yükü: $1500 + 18 + 8 + 12 = 1538\text{ B}$:
$$\eta_{1500} = \frac{1500}{1538} \times 100\% = \mathbf{97.53\%}$$
46 B yük (64 B çerçeve) için toplam tel yükü: $64 + 8 + 12 = 84\text{ B}$:
$$\eta_{46} = \frac{46}{84} \times 100\% = \mathbf{54.76\%}$$
Küçük paketler (ör. ses/oyun veya yalnızca TCP ACK trafiği) hat kapasitesinin neredeyse yarısını çerçeveleme ek yüküne harcar.

**(b)** Tek blok (bölünmeden) iletimde her düğüm tüm 10 MB'ı alıp sonra iletir:
$$T_{\text{tek}} = N \cdot \frac{F}{R} + N \cdot d_{\text{yayılım}} = 3 \times \frac{8 \times 10^7}{10^8} + 3 \times 0.002 = 2.400 + 0.006 = \mathbf{2.4060\text{ s}}$$
$K = F / L = 8 \times 10^7 / 12\,000 = 6666.67$ paketle boru hattı (pipelining) çalışmasında son paket yola çıktıktan sonra yalnızca $(N - 1) = 2$ ek paket iletim süresi gerekir:
$$T_{\text{paket}} = \left(\frac{F}{L} + N - 1\right)\frac{L}{R} + N \cdot d_{\text{yayılım}} = (6666.67 + 2) \times 0.00012 + 0.006 = 0.80024 + 0.006 = \mathbf{0.8062\text{ s}}$$
Paketlere bölme sayesinde 3 atlamalı ağda aktarım süresi **yaklaşık 3 kat hızlanmıştır**.

#### 9.1.4 Kritik Tarihçe ve Standartlar

| Yıl | Dönüm Noktası / Standart | Önemi |
| :---: | :--- | :--- |
| **1969** | ARPANET İlk Bağlantısı | UCLA–SRI arasında paket anahtarlamalı ilk iletişim |
| **1973 / 1983** | Ethernet (R. Metcalfe) / IEEE 802.3 | Paylaşımlı kablo, CSMA/CD ve 10 Mbps yerel ağ devrimi |
| **1981** | RFC 791 (IPv4) & RFC 793 (TCP) | İnternet protokol yığınının kurucu spesifikasyonları |
| **1998** | IEEE 802.1Q & RFC 2328 (OSPFv2) | VLAN etiketleme ve ölçeklenebilir bağlantı-durumu IGP |
| **2006** | RFC 4271 (BGP-4) | Küresel Otonom Sistemler arası yönlendirmenin modern temeli |
| **2015–2018** | IEEE 802.1Qbv (TSN), RFC 8200 (IPv6), RFC 8446 (TLS 1.3), IEEE 802.3bt (PoE++) | Deterministik Ethernet, modern IPv6, 1-RTT güvenlik, 100 W PoE |
| **2021–2023** | RFC 9000 (QUIC), RFC 9114 (HTTP/3), RFC 9293 (TCP STD 7), RFC 9438 (CUBIC) | Modern web taşıma yığınının standartlaşması |
| **2024–2026** | IEEE 802.3df-2024 (800G) & IEEE 802.3dj-2026 (1.6 Tb/s, 9 Aralık 2026) | Yapay zekâ ve hiper-ölçekli veri merkezi omurgalarında 200G/şerit çağı |

#### 9.1.5 Yaygın Yanlış Anlamalar

1. **"Bant genişliği artarsa gecikme (ping) otomatik olarak düşer."**  
   *Gerçek:* Bant genişliği ($R$) yalnızca **iletim gecikmesini ($L/R$)** azaltır. İstanbul–Frankfurt arasındaki ~1800 km fiberin fiziksel ışık hızı kaynaklı **yayılım gecikmesi** ($2 \times 1800\text{ km} / 200\,000\text{ km/s} = 18\text{ ms}$ minimum) hat 100 Mbps de olsa 400 Gbps de olsa değişmez.
2. **"Switch'ler yayın (broadcast) trafiğini durdurur."**  
   *Gerçek:* Katman-2 anahtarlar yalnızca **çakışma alanını** böler; `FF:FF:FF:FF:FF:FF` hedefli ARP gibi yayın çerçevelerini aynı VLAN içindeki tüm portlara taşırır (flood). Yayın alanını yalnızca yönlendiriciler veya VLAN segmentasyonu böler.
3. **"TCP bağlantısında hızı belirleyen tek şey alıcı penceresidir."**  
   *Gerçek:* Gönderici her an $\min(\text{cwnd}, \text{rwnd})$ ile sınırlıdır; ayrıca tampon şişmesi (bufferbloat) veya yüksek BDP'de TCP Window Scaling eksikliği hattın %10'unun bile kullanılmamasına neden olabilir.
4. **"QUIC, UDP kullandığı için güvenilmezdir."**  
   *Gerçek:* QUIC güvenilirliği, kayıp tespitini, tıkanıklık kontrolünü ve TLS 1.3 şifrelemesini UDP yükünün içinde kendisi uygular; UDP yalnızca eski orta kutulardan (NAT/güvenlik duvarı) geçmek için taşıyıcı zarf görevi görür.
5. **"NAT bir güvenlik duvarıdır ve IPv6'ya geçince güvenliği kaybederiz."**  
   *Gerçek:* NAT bir adres çeviri mekanizmasıdır, güvenlik işlevi değildir. Durum bilgili güvenlik duvarı (stateful firewall) IPv6'da da NAT olmadan gelen istenmeyen bağlantıları eksiksiz engeller.

---

### 9.2 Sahne Sahne Storyboard Önerisi (Bölüm 9)

#### Sahne 9.1: "Hattı Kapamak mı, Paketlere Bölmek mi?" (50 sn)
- **Öğrenme Hedefi:** Devre anahtarlama ile paket anahtarlama arasındaki temel kaynak paylaşımı ve boru hattı (pipelining) farkını kavramak.
- **Anlatı Özü (3–5 cümle):** Eski telefon santralleri konuşmasanız bile iki ucun arasındaki bakır hattı sadece size kilitlerdi. İnternet ise verinizi küçük zarflara — paketlere — bölüp ortak otoyola çıkarır. Her paket üzerinde gideceği adresi taşır; böylece aynı fiberi milyonlarca kullanıcı istatistiksel olarak paylaşır. Üstelik bir paket yoldayken diğeri sonraki düğümden geçerek boru hattı etkisiyle toplam süreyi kat kat kısaltır.
- **Canvas 2D Görsel Animasyon Tarifi:** Ekran yatay olarak ikiye bölünür. Üst şeritte (*Devre Anahtarlama*, sıcak kehribar `#F59E0B`), A'dan B'ye tek sürekli boru çizilir; konuşma duraklamalarında boru boş kalır, C kullanıcısı kırmızı kilit ikonuyla bekler. Alt şeritte (*Paket Anahtarlama*, camgöbeği `#06B6D4` ve mor `#8B5CF6`), 3 yönlendirici düğümü arasında renkli dikdörtgen paket blokları ardışık kayar; her düğümün altında küçük dolup boşalan FIFO kuyruk çubuğu animasyonu çalışır. Sağ üstte canlı zaman sayacı ve denklem katmanı (overlay) belirir: $T_{\text{paket}} = (K + N - 1)\frac{L}{R} + N d_{\text{yayılım}}$.
- **Etkileşimli Laboratuvar / Mini Deney:** Kullanıcı sürgülerle paket boyutunu ($L$: 64 B – 10 MB) ve düğüm sayısını ($N$: 1–6) değiştirir; "Gönder" düğmesiyle tek blok vs bölünmüş paket yarışını başlatır ve başlık ek yükü büyüdükçe optimum paket boyutunun neden ortada çıktığını (U-şekilli gecikme grafiği) keşfeder.

#### Sahne 9.2: "Matruşka Bebekleri: Kapsülleme ve Ethernet Çerçevesi" (50 sn)
- **Öğrenme Hedefi:** OSI/TCP-IP katmanları boyunca verinin başlıklarla sarılmasını ve bir Ethernet çerçevesinin alanlarını (MAC, VLAN, Payload, CRC-32) tanımak.
- **Anlatı Özü (3–5 cümle):** Tarayıcınıza bir adres yazdığınızda, bu metin ağa tek parça ham veri olarak çıkmaz. Taşıma katmanı port numaralarını, IP katmanı küresel adresleri, Ethernet katmanı ise yerel MAC adreslerini ve CRC-32 hata kontrolünü zarf üstüne zarf gibi ekler. Anahtarlar yalnızca en dıştaki MAC zarfına bakıp çerçeveyi doğru porta ışık hızıyla yönlendirir; VLAN etiketleri ise tek bir kabloda görünmez duvarlar örer.
- **Canvas 2D Görsel Animasyon Tarifi:** Ekranın solunda dikey 5 katmanlı bir asansör kulesi (*Uygulama → TCP → IP → Ethernet → Fiziksel*) yer alır. Ortadaki parlak beyaz "HTTP GET" bloğu aşağı indikçe her katmanda soluna ve sağına renk kodlu başlık blokları manyetik bir "tık" animasyonuyla yapışır (TCP: yeşil `#10B981`, IP: mavi `#3B82F6`, Ethernet MAC/802.1Q/FCS: turuncu `#F97316`). Fiziksel katmana inince çerçeve dikdörtgeni titreşen PAM4/NRZ elektriksel darbelere çözünür; altta çerçeve bayt cetveli (`7B Preamble | 1B SFD | 6B Dst MAC | 6B Src MAC | 2B Type | 46-1500B Data | 4B CRC-32`) yakınlaştırılarak verimlilik oranı $\eta_{\text{Eth}}$ overlay olarak gösterilir.
- **Etkileşimli Laboratuvar / Mini Deney:** **"Çerçeve Muayene ve Bit Bozma Masası"** — Öğrenci Ethernet yük boyutunu seçip 802.1Q VLAN etiketini açıp kapatır; çerçeve içindeki herhangi bir bite tıklayarak `0↔1` çevirir ve alıcı tarafta CRC-32 polinom bölmesinin kalanının sıfırdan farklı çıkıp çerçeveyi kırmızı "FCS HATASI — DÜŞÜRÜLDÜ" uyarısıyla reddetmesini görür.

#### Sahne 9.3: "İnternetin Pusulası: ARP, IP, OSPF ve BGP" (55 sn)
- **Öğrenme Hedefi:** Yerel ağda MAC/ARP ile küresel İnternet'te IP/CIDR, OSPF ve BGP/AS yönlendirmesinin görev ayrımını anlamak.
- **Anlatı Özü (3–5 cümle):** Bir paketin İstanbul'daki bilgisayarınızdan Tokyo'daki bir sunucuya ulaşması için iki farklı harita gerekir. Kendi odanızda ARP bağırarak ağ geçidinin MAC adresini bulur, ancak paket dışarı çıktığı anda küresel IP adresleri ve CIDR önekleri devreye girer. Şirket içinde OSPF en kısa yolu Dijkstra algoritmasıyla hesaplarken, kıtalar arası otonom sistemler (AS) BGP üzerinden hem teknik mesafeyi hem de peering anlaşmalarını gözeterek yolu seçer.
- **Canvas 2D Görsel Animasyon Tarifi:** İki ölçekli harita görünümü: Sol köşede küçük bir yerel ağ dairesinde ARP yayın dalgası sarı halkalar halinde yayılır ve yalnızca ağ geçidi yanıt verir. Kamera uzaklaşır (smooth zoom-out) ve kıtalar arası 5 farklı renkte AS bulutu (AS64512–AS64516) ve merkezde parlak elmas şeklinde bir IXP düğümü belirir. Bir AS içinde OSPF kenar maliyetleri (10, 20, 5) yanıp sönerek Dijkstra en kısa yol ağacını yeşil çizgiyle vurgular; AS'ler arasında ise BGP `AS_PATH` etiketleri paket üzerinde anlık güncellenir ve her atlamada `TTL` sayacı `64 → 63 → 62` azalır.
- **Etkileşimli Laboratuvar / Mini Deney:** **"BGP Rota Mühendisi & CIDR Hesaplayıcı"** — Öğrenci bir yönlendiricideki bağlantıyı tıklayıp keser (fiber kopması simülasyonu); OSPF'in alternatif yolu saniyeler içinde yeniden hesaplamasını ve bir IXP peering bağlantısı eklendiğinde BGP `AS_PATH` uzunluğunun ve RTT'nin nasıl düştüğünü canlı izler.

#### Sahne 9.4: "Trafik Polisi: TCP El Sıkışması, CUBIC, BBR ve Bufferbloat" (55 sn)
- **Öğrenme Hedefi:** TCP 3 yollu el sıkışma, kayan pencere ve Reno/CUBIC/BBR tıkanıklık kontrol algoritmalarının çalışma dinamiklerini ayırt etmek.
- **Anlatı Özü (3–5 cümle):** İnternet'te kimse merkezi bir trafik ışığı işletmez; her gönderici yolun ne kadar dolu olduğunu kendi sezmek zorundadır. TCP bağlantıyı üç adımlı selamlaşmayla kurar ve kayan pencereyle hatta paket sürer. Klasik Reno testere dişi gibi büyüyüp kayıpta yarıya düşerken, CUBIC zaman tabanlı kübik eğriyle dev hatları doldurur; Google'ın BBR'ı ise kaybı beklemeden darboğazı modelleyerek tampon şişmesini ve gereksiz gecikmeyi engeller.
- **Canvas 2D Görsel Animasyon Tarifi:** Üstte istemci–darboğaz yönlendirici–sunucu borusu (darboğazda şeffaf bir "tampon kovası" dolup taşar). Altta gerçek zamanlı bir koordinat grafiği çizilir: X ekseni zaman, Y ekseni `cwnd` (segment) ve sağ Y ekseni kuyruk gecikmesi (ms). Aynı anda üç yarı şeffaf eğri yarışır: kırmızı keskin testere dişi (**Reno**), mavi S-biçimli kübik eğri (**CUBIC**, denklem overlay'i $W(t) = C(t-K)^3 + W_{\max}$), ve zümrüt yeşili düşük-kuyruklu düz plato (**BBR**, $BtlBw \times RTprop$ çizgisi). Reno/CUBIC kovayı taşırırken kuyruk gecikmesi kırmızıya döner, BBR'da kova neredeyse boş ama çıkış borusu %100 dolu kalır.
- **Etkileşimli Laboratuvar / Mini Deney:** **"Tıkanıklık Kontrolü Yarış Pisti"** — Öğrenci darboğaz hızı ($R$), RTT, tampon boyutu ve rastgele kayıp oranını ($p$) ayarlar; Reno, CUBIC ve BBR'ı aynı hatta çalıştırıp verim (Mbps) ve ortalama gecikme (ms) skorlarını karşılaştırır.

#### Sahne 9.5: "Web'in Yeni Motoru: TLS 1.3, QUIC/HTTP3 ve Hiper-Ölçekli Omurga" (50 sn)
- **Öğrenme Hedefi:** HTTP/2'deki taşıma katmanı hat başı engellemesinin QUIC/HTTP/3 ile nasıl aşıldığını ve veri merkezlerinin (Leaf-Spine, CDN) uçtan uca deneyimi nasıl hızlandırdığını görmek.
- **Anlatı Özü (3–5 cümle):** Tek bir TCP bağlantısına onlarca web isteğini sıkıştıran HTTP/2'de, kaybolan tek bir paket sıradaki tüm fotoğraf ve betikleri dondurur. QUIC ise UDP üzerinde tamamen bağımsız akışlar açar, TLS 1.3 şifrelemesini en baştaki tek gidiş-dönüşe gömer ve evden çıkıp 5G'ye geçtiğinizde bile bağlantınızı koparmaz. Arka planda ise 800G ve 1.6 Terabit Ethernet'le örülü yaprak-omurga veri merkezleri ve size en yakın CDN sunucuları yanıtı milisaniyeler içinde ekrana taşır.
- **Canvas 2D Görsel Animasyon Tarifi:** Sol yarıda **TCP + TLS 1.2 + HTTP/2** (3 gidiş-dönüş merdiven diyagramı + 3 renkli akışın tek boruda giderken kırmızı paketin kaybolmasıyla mavi ve yeşil paketlerin kırmızı bariyerde kilitlenmesi — HOL blocking). Sağ yarıda **QUIC + TLS 1.3 + HTTP/3** (1-RTT / 0-RTT hızlı kilit ikonu + 3 paralel şerit; kırmızı şeritteki paket düşse bile mavi ve yeşil şeritler kesintisiz akar). Sahnenin son 15 saniyesinde telefon ikonu Wi-Fi kulesinden 5G baz istasyonuna geçer, IP etiketi değişir ama altın renkli `CID: 0x7A4F` rozeti parlayarak video akışının kesilmediğini gösterir.
- **Etkileşimli Laboratuvar / Mini Deney:** **"HOL Blocking & Bağlantı Göçü Simülatörü"** — Kullanıcı paket kayıp yüzdesini (%0–%5) artırıp bir düğmeyle "Wi-Fi → 5G Geçişi" tetikler; iki yan yana sanal web sayfasının (HTTP/2 vs HTTP/3) 12 görsel parçasının hangisinde daha hızlı yüklendiğini milisaniye kronometresiyle ölçer.

---

### 9.3 Kaynakça (Bölüm 9)

1. IETF, **RFC 9293 — Transmission Control Protocol (TCP)** (STD 7), Ağustos 2022. URL: https://www.rfc-editor.org/info/rfc9293 (Erişim tarihi: 16 Aralık 2026).
2. IETF, **RFC 9438 — CUBIC for Fast and Long-Distance Networks**, Ağustos 2023. URL: https://www.rfc-editor.org/info/rfc9438 (Erişim tarihi: 16 Aralık 2026).
3. IETF, **RFC 9000 — QUIC: A UDP-Based Multiplexed and Secure Transport**, Mayıs 2021. URL: https://www.rfc-editor.org/info/rfc9000 (Erişim tarihi: 16 Aralık 2026).
4. IETF, **RFC 9114 — HTTP/3**, Haziran 2022. URL: https://www.rfc-editor.org/info/rfc9114 (Erişim tarihi: 16 Aralık 2026).
5. IETF, **RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3**, Ağustos 2018. URL: https://www.rfc-editor.org/info/rfc8446 (Erişim tarihi: 16 Aralık 2026).
6. IETF, **RFC 8200 — Internet Protocol, Version 6 (IPv6) Specification**, Temmuz 2017. URL: https://www.rfc-editor.org/info/rfc8200 (Erişim tarihi: 16 Aralık 2026).
7. IETF, **RFC 4271 — A Border Gateway Protocol 4 (BGP-4)**, Ocak 2006. URL: https://www.rfc-editor.org/info/rfc4271 (Erişim tarihi: 16 Aralık 2026).
8. IETF, **RFC 2328 — OSPF Version 2**, Nisan 1998. URL: https://www.rfc-editor.org/info/rfc2328 (Erişim tarihi: 16 Aralık 2026).
9. IEEE Standards Association, **IEEE Std 802.3df-2024** (400 Gb/s & 800 Gb/s Ethernet, Şubat 2024) ve **IEEE Std 802.3dj-2026** (200 Gb/s/lane, 800G & 1.6 Tb/s Ethernet, Aralık 2026) Çalışma Grubu Sayfaları. URL: https://www.ieee802.org/3/ (Erişim tarihi: 16 Aralık 2026).
10. IEEE Standards Association, **IEEE Std 802.1Qbv-2015 — Time-Sensitive Networking: Enhancements for Scheduled Traffic** ve **IEEE Std 802.3bt-2018 (PoE++)**. URL: https://1.ieee802.org/tsn/ (Erişim tarihi: 16 Aralık 2026).
11. Kurose, J. F. ve Ross, K. W., *Computer Networking: A Top-Down Approach* (8. Baskı), Pearson, 2021. (Ağ katmanları, BDP ve gecikme analizi için temel ders kitabı referansı).

---

### 9.4 "Derinleşme" Paneli Notları (Bölüm 9)

Modern ağ mühendisliğinde "paket anahtarlama" kavramı ders kitaplarında çoğu zaman tek bir soyut kuyruk olarak gösterilse de, günümüzün 800 Gbps ve 1.6 Tbps sınıfı anahtarlama yongalarında (switch ASIC) yaşananlar başlı başına bir mikro-mimari ve kontrol kuramı harikasıdır. Bir 51.2 Tbps kapasiteli modern veri merkezi anahtarı saniyede onlarca milyar paketi işlerken her bir paket için ayırabileceği bütçe yalnızca birkaç nanosaniyedir. Bu hızda klasik yazılım yönlendirmesi imkânsız olduğundan paket başlığı ayrıştırma, en uzun önek eşleşmesi (LPM) ve erişim denetim listesi (ACL) sorguları **Üçlü İçerik Adreslenebilir Bellek (Ternary Content-Addressable Memory, TCAM)** ile **P4 (Programming Protocol-independent Packet Processors)** gibi programlanabilir boru hattı (pipeline) donanımlarında sabit çevrim süresinde yürütülür.

Bu devasa hızlarda geleneksel TCP tıkanıklık kontrolünün iki yapısal açmazı ortaya çıkar: **mikro-patlamalar (microbursts)** ve **içe-döküm (incast)** problemi. Yapay zekâ eğitim kümelerinde (GPU cluster) binlerce hızlandırıcı aynı anda gradyan eşitlemesi (AllReduce) yaptığında, bir yaprak anahtarının tek bir çıkış portuna milisaniyeden kısa sürede gigabaytlarca trafik yığılır. Sığ paylaşımlı tamponlu (shallow-buffered) veri merkezi anahtarlarında geleneksel kayıp tabanlı TCP (Reno/CUBIC) kuyruğu doldurup paket düşürmeden yavaşlayamaz; bu da kuyruk gecikmesini (tail latency, p99) katlayarak tüm eğitim adımını yavaşlatır. Çözüm olarak **Açık Tıkanıklık Bildirimi (Explicit Congestion Notification, ECN — RFC 3168)** ve **Veri Merkezi TCP (DCTCP — RFC 8257)** ile **RDMA over Converged Ethernet (RoCEv2)** mimarileri geliştirilmiştir. ECN'de anahtar kuyruk doluluğu belirli bir eşiği geçtiğinde paketi düşürmek yerine IP başlığındaki 2-bitlik ECN alanını `11` (CE — Congestion Experienced) olarak işaretler; alıcı bu işareti göndericiye geri besler ve gönderici penceresini kademeli olarak kısar. Böylece sıfır paket kaybıyla çok düşük kuyruk doluluğu elde edilir.

Geniş alan ağlarında (WAN) ise tersine sorun olan **tampon şişmesi (bufferbloat)** uzun yıllar İnternet gecikmesini gizlice baltalamıştır. Ev modemlerinden operatör yönlendiricilerine kadar aygıtlara ucuz DRAM belleklerle yüzlerce milisaniyelik dev FIFO kuyruklar yerleştirilmiş, kayıp tabanlı TCP algoritmaları bu kuyrukları sürekli %100 dolu tutarak etkileşimli görüntülü görüşme ve oyun trafiğine 200–500 ms ek gecikme bindirmiştir. Bu soruna karşı iki tamamlayıcı cephede devrim yaşanmıştır: yönlendirici tarafında **Aktif Kuyruk Yönetimi (AQM)** algoritmaları (**CoDel**, **FQ-CoDel — RFC 8290** ve **CAKE**), paketlerin kuyrukta bekleme süresini ölçüp akışları adil kuyruklayarak fare akışları (DNS, ses, ACK) fil akışlardan (büyük indirmeler) yalıtır; uç düğüm tarafında ise **BBR** tıkanıklık kontrolü, kuyruğu hiç doldurmadan çalışma noktasını tam Kleinrock optimumunda ($BtlBw \times RTprop$) tutmaya çalışır.

Öte yandan İnternet'in yönlendirme düzlemi olan **BGP**, 1989'daki ilk tasarımında karşılıklı güvene dayandığından **BGP rota kaçırma (route hijacking)** ve **rota sızıntısı (route leak)** olaylarına tarihsel olarak açık kalmıştır. Yanlış yapılandırılmış tek bir Otonom Sistem daha özgül bir `/24` öneki duyurduğunda, en uzun önek eşleşmesi kuralı nedeniyle küresel trafik dakika içinde yanlış ülkeye akabilir. Bu riski kapatmak için günümüzde **Kaynak Açık Anahtar Altyapısı (Resource Public Key Infrastructure, RPKI — RFC 6480)** ve **Rota Kökeni Doğrulaması (Route Origin Validation, ROV)** hızla zorunlu standart haline gelmiştir. RPKI sayesinde IP önek sahibi, kriptografik olarak imzalanmış **ROA (Route Origin Authorization)** kayıtlarıyla hangi AS numarasının kendi bloğunu duyurmaya yetkili olduğunu ilan eder; büyük Tier-1 operatörler ve IXP rota sunucuları geçersiz (invalid) duyuruları otomatik olarak reddeder.

Son olarak, 2026'da onaylanan **IEEE 802.3dj (1.6 Tbps)** gibi ultra-yüksek hızlı Ethernet bağlantılarında fiziksel katman ile paket katmanı arasındaki sınır giderek bulanıklaşmaktadır. Şerit başına 200 Gbps'ye çıkıldığında bakır izlerdeki sinyal kaybı ve optik modüllerdeki gürültü nedeniyle tek bir bit hatası bile olağan hale gelir; bu yüzden ham BER artık $10^{-4}$ düzeyindedir ve **Reed-Solomon İleri Hata Düzeltme (RS-FEC)** Katman-1'de kesintisiz çalışarak hatayı $10^{-13}$ altına çeker. Özetle modern ağ mühendisliği; elektromanyetik fizik, bilgi kuramı, kontrol teorisi ve dağıtık sistemlerin kusursuz bir orkestrasyonudur.

---

## Bölüm 10: "Kablosuzun Büyüsü"

### 10.1 Doğrulanmış Bilgi Paketi

#### 10.1.1 Kilit Kavramlar

**Radyo Spektrumu (Radio Spectrum) ve Paylaşılan Ortam (Shared Medium):**  
Kablolu haberleşmede elektromanyetik dalga bakır veya cam kılavuz içinde hapsedilirken, kablosuz haberleşmede tüm vericiler aynı uzayı — yani **paylaşılan radyo ortamını** — kullanır. Sinyal mesafenin karesiyle zayıflarken (serbest uzayda $1/d^2$, binalı kentsel ortamda $1/d^{3.5\text{–}4}$), çok yollu yayılım (multipath propagation) nedeniyle yansıyan dalgalar alıcıda yıkıcı girişime (**sönümleme / fading**) yol açar. Ayrıca bir radyo vericisi yayın yaparken kendi anteninden çıkan güçlü sinyal (ör. $+20\text{ dBm}$) alıcı devresini sağırlaştırdığı için ($-90\text{ dBm}$ civarı komşu sinyali duyamaz) geleneksel kablosuz arayüzler aynı frekansta aynı anda hem gönderip hem dinleyemez; bu yüzden kablolu Ethernet'teki CSMA/CD yerine **çarpışmadan kaçınma** mekanizmaları gerekir.

**CSMA/CA, RTS/CTS, ACK ve Gizli Terminal Problemi (Hidden Terminal Problem):**  
IEEE 802.11 kablosuz yerel alan ağları **Çarpışmadan Kaçınmalı Taşıyıcı Dinleyen Çoklu Erişim (Carrier Sense Multiple Access with Collision Avoidance, CSMA/CA)** kullanır:
1. İstasyon ortamı **DIFS (Distributed Inter-Frame Space)** boyunca boş algılarsa rastgele bir **geri çekilme (backoff)** sayacını geri sayar ve çerçeveyi yollar.
2. Alıcı çerçeveyi hatasız alırsa çok kısa bir **SIFS (Short Inter-Frame Space)** sonrası pozitif **Onay (Acknowledgment, ACK)** gönderir; ACK gelmezse gönderici çarpışma varsayıp çekişme penceresini (contention window, $CW$) ikiye katlar.
3. **Gizli Terminal Problemi:** A ve C istasyonları orta noktadaki B erişim noktasını (AP) duyar ama mesafe veya duvar yüzünden birbirlerini duyamazlar. İkisi de ortamı boş sanıp aynı anda B'ye iletim yaptığında B'de çarpışma oluşur. Çözüm olarak **RTS/CTS (Request to Send / Clear to Send)** el sıkışması kullanılır: A, B'ye süre bilgisi içeren RTS yollar; B herkese (C dâhil) CTS yayınlar. CTS'yi duyan C, kendi **Ağ Ayırma Vektörü (Network Allocation Vector, NAV)** sayacını (sanal taşıyıcı algılama) kurup iletim bitene kadar susar. (Bunun tersi, gereksiz yere beklemeye yol açan **maruz/açık terminal problemidir — exposed terminal problem**.)

**IEEE 802.11 Tarihi, Wi-Fi Nesilleri ve WPA2/WPA3 Güvenliği:**  
1997'deki 2 Mbps'lik ilk IEEE 802.11'den günümüz Wi-Fi 7'sine kadar evrim, daha geniş kanallar, daha yüksek dereceli QAM, çoklu anten (MIMO) ve çoklu kullanıcı zamanlamasıyla gerçekleşmiştir:
- **802.11b (1999):** 2.4 GHz, DSSS/CCK, en fazla 11 Mbps; Wi-Fi'ı evlere sokan ilk dalga.
- **802.11a (1999) ve 802.11g (2003):** **Dikgen Frekans Bölmeli Çoklama (Orthogonal Frequency-Division Multiplexing, OFDM)** ile 54 Mbps (5 GHz ve 2.4 GHz).
- **802.11n / Wi-Fi 4 (2009):** 2.4/5 GHz, 40 MHz kanal, **Çoklu Giriş Çoklu Çıkış (MIMO)** uzamsal akışları ile 600 Mbps.
- **802.11ac / Wi-Fi 5 (2013):** Yalnızca 5 GHz, 80/160 MHz kanal, 256-QAM, indirme yönünde **Çok Kullanıcılı MIMO (DL MU-MIMO)**.
- **802.11ax / Wi-Fi 6 ve Wi-Fi 6E (2021):** Yoğun ortam verimliliği odaklıdır. 2.4 ve 5 GHz'e ek olarak Wi-Fi 6E ile temiz **6 GHz bandı** (5925–7125 MHz, bölgeye göre 500–1200 MHz ek spektrum) açılmıştır. **OFDMA (Orthogonal Frequency-Division Multiple Access)** bir kanalı **Kaynak Birimlerine (Resource Units, RU)** bölerek aynı anda onlarca küçük IoT/mobil cihaza paralel veri taşır; **DL/UL MU-MIMO**, **1024-QAM** (10 bit/sembol), eş-kanal girişimini azaltan **BSS Coloring** ve pil tasarruflu **Hedef Uyanma Zamanı (Target Wake Time, TWT)** getirir.
- **802.11be / Wi-Fi 7 (IEEE-SA onayı 26 Eylül 2024; resmî yayım 22 Temmuz 2025):** **320 MHz** ultra geniş kanallar (6 GHz), **4096-QAM** (12 bit/sembol, 1024-QAM'a göre %20 ham hız artışı), maksimum 16 uzamsal akışla **46 Gbps** teorik fiziksel katman hızı, parazitli alt kanalı atlayabilen **Ön-ek Delme (Preamble Puncturing)** ve amiral gemisi **Çoklu Bağlantı İşlemi (Multi-Link Operation, MLO)** sunar. MLO, tek bir cihazın 2.4, 5 ve 6 GHz bantlarını eşzamanlı birleştirerek hem hızı katlamasını hem de gecikme/seğirmeyi milisaniye düzeyine indirmesini sağlar.
- **Wi-Fi Güvenliği:** **WPA2 (802.11i)**, AES-CCMP şifrelemesi kullanır ancak önceden paylaşılan anahtar (PSK) modunda çevrimdışı sözlük saldırılarına ve 4 yollu el sıkışmada KRACK benzeri yeniden oynatma açıklarına duyarlıydı. **WPA3**, **Eşitlerin Eşzamanlı Kimlik Doğrulaması (Simultaneous Authentication of Equals, SAE / Dragonfly)** el sıkışmasını getirerek çevrimdışı kaba kuvvet saldırılarını imkânsızlaştırır, **ileri gizlilik (forward secrecy)** sağlar ve yönetim çerçevelerini korumayı (**Protected Management Frames, PMF**) zorunlu kılar.

**Hücresel Ağların Evrimi (1G'den 5G-Advanced'e):**
- **1G — AMPS (1983):** Analog FM ses, **Frekans Bölmeli Çoklu Erişim (FDMA)**, 30 kHz kanallar; şifrelemesiz, yalnızca ses.
- **2G — GSM (1991):** Sayısal devrim. 200 kHz taşıyıcılarda **FDMA + TDMA** (taşıyıcı başına 8 zaman dilimi), GMSK modülasyonu, abone kimliğini donanımdan ayıran **SIM (Subscriber Identity Module)** kartı, temel şifreleme ve **SMS** doğuşu.
- **2.5G — GPRS / EDGE:** GSM üzerine paket anahtarlama eklenmesi; EDGE'de 8-PSK modülasyonuyla ~384 kbps'ye çıkış.
- **3G — UMTS / WCDMA / HSPA (2000'ler):** 5 MHz geniş bant **Kod Bölmeli Çoklu Erişim (CDMA)**; tüm komşu hücreler aynı frekansı dikgen yayma kodlarıyla paylaşır, **yumuşak aktarım (soft handover)** destekler; HSPA+ ile 42 Mbps'ye ulaşır.
- **4G — LTE (3GPP Rel-8, 2008):** Tamamen paket anahtarlamalı (**all-IP**) mimari (**Gelişmiş Paket Çekirdeği / Evolved Packet Core, EPC**). İndirmede (downlink) **OFDMA**, yüklemede (uplink) mobil telefonun güç yükselticisini zorlayan **Tepe-Ortalama Güç Oranını (PAPR)** düşürmek için **Tek Taşıyıcılı FDMA (SC-FDMA)** kullanır. MIMO, taşıyıcı birleştirme (Carrier Aggregation) ve devre anahtarlamalı ses yerine IMS tabanlı **VoLTE (Voice over LTE)** getirir.
- **5G NR (New Radio — 3GPP Rel-15/16/17/18):** Üç kullanım eksenini hedefler: **eMBB** (yüksek hız), **URLLC** (ultra güvenilir düşük gecikme, <1–5 ms) ve **mMTC** (kilometrekare başına 1 milyon IoT cihazı).
  - *Frekans Bantları:* **FR1** (410 MHz – 7.125 GHz, geniş kapsama ve orta bant kapasite) ve **FR2** (**milimetre dalga / mmWave**, 24.25 – 52.6 GHz+, yüzlerce MHz bant genişliği ancak yüksek yol kaybı ve engel duyarlılığı — klasik **kapsama/kapasite ödünleşimi**).
  - *Fiziksel Katman Yenilikleri:* 64T64R/128T128R **Devasa MIMO (Massive MIMO)** ve aktif anten dizileriyle kullanıcıya enerji odaklayan **Hüzmeleme (Beamforming)**; 3GPP TS 38.211'de tanımlı **Esnek Nümeroloji (Flexible Numerology)** ($\Delta f = 2^\mu \cdot 15\text{ kHz}$, $\mu \in \{0,1,2,3,4\}$: 15, 30, 60, 120, 240 kHz alt taşıyıcı aralığı).
  - *Mimari Yenilikler:* Mevcut 4G çekirdeğini kullanan **NSA (Non-Standalone)** geçişinden tam bağımsız 5G çekirdekli (**5GC**) **SA (Standalone)** mimariye geçiş; tek fiziksel altyapıyı farklı SLA garantili sanal ağlara bölen **Ağ Dilimleme (Network Slicing)** ve hesaplamayı baz istasyonunun hemen arkasına taşıyan **Çoklu Erişim Uç Bilişim (Multi-access Edge Computing, MEC)**.
  - *5G-Advanced (3GPP Rel-18, 18 Haziran 2024 donduruldu):* Radyo arayüzüne (AI/ML) yapay zekâ entegrasyonu, **RedCap (Reduced Capability)** giyilebilir/endüstriyel IoT, ağ enerji tasarrufu (NES), XR optimizasyonu ve gelişmiş Karasal Olmayan Ağlar (NTN) getirir.

**Hücre Kavramı, Aktarım (Handover), Dolaşım (Roaming), SIM/AKA ve RAN/Çekirdek Mimarisi:**  
Kısıtlı radyo spektrumu, kapsama alanının altıgen modellere bölünmesi ve frekansların belirli mesafe (yeniden kullanım kümesi boyutu $N$) ötedeki hücrelerde tekrarlanmasıyla (**frekans yeniden kullanımı / frequency reuse**) ölçeklenir. Kullanıcı hareket ederken bağlantıyı koparmadan komşu hücreye devretmeye **aktarım (handover)** (4G'de X2, 5G'de Xn/N2 arayüzleri üzerinden), başka bir operatörün/ülkenin ağına bağlanmaya ise **dolaşım (roaming)** denir. Kimlik doğrulama ve oturum anahtarı türetimi **SIM/eSIM** içindeki gizli kök anahtar ($K$) ile **5G-AKA (Authentication and Key Agreement)** protokolünde yapılır; 5G, eski nesillerdeki IMSI yakalayıcı (stingray) saldırılarına karşı abone kimliğini havada açık göndermeyip ev ağının açık anahtarıyla şifreleyerek **SUCI (Subscription Concealed Identifier)** olarak iletir. Mimari olarak 4G'de **eNodeB** baz istasyonları **EPC**'ye (MME, SGW, PGW, HSS) bağlanırken; 5G'de **gNodeB** (dağıtık mimaride **CU/DU/RU** şeklinde bölünebilir, **Open RAN**) tamamen bulut-yerel **Servis Tabanlı Mimarili (SBA) 5G Çekirdeğine (5GC)** bağlanır: kontrol düzleminde **AMF** (erişim/hareketlilik), **SMF** (oturum yönetimi), **AUSF/UDM** (kimlik doğrulama); kullanıcı veri düzleminde ise paketleri yüksek hızda yönlendiren **UPF (User Plane Function)** görev yapar.

**Kısa Menzil ve IoT Teknolojileri:**
- **Bluetooth Klasik ve BLE (Bluetooth Low Energy):** 2.4 GHz ISM bandında GFSK modülasyonu ve Wi-Fi girişiminden kaçan **Uyarlamalı Frekans Atlaması (AFH)** kullanır. BLE (40 adet 2 MHz kanal, GATT profili), mikro-watt ortalama güçle tek düğme pille yıllarca çalışır.
- **Zigbee, Thread ve Matter:** Zigbee ve Thread, fiziksel/MAC katmanında **IEEE 802.15.4** (2.4 GHz'de 250 kbps, ultra düşük güç) üzerine kurulu kendi kendini onaran örgü (mesh) ağlarıdır. Zigbee kapalı uygulama profili kullanırken, **Thread** doğrudan **6LoWPAN** üzerinden **IPv6** yönlendirilebilirliği sunar. **Matter** ise bir radyo standardı değil, Wi-Fi, Thread ve Ethernet üzerinde çalışarak Apple/Google/Amazon akıllı ev ekosistemlerini birleştiren evrensel uygulama katmanı dilidir.
- **Wi-Fi HaLow (IEEE 802.11ah):** 1 GHz altı ISM bantlarında (~850–950 MHz, 1–16 MHz kanallar) 150 kbps – 86 Mbps hız ve kilometre ölçeğinde duvar delicilik sunan yerel IP tabanlı uzun menzilli IoT Wi-Fi'ıdır.
- **LoRa / LoRaWAN:** Fiziksel katmanda **Cıvıltı Yayılı Spektrum (Chirp Spread Spectrum, CSS)** kullanan düşük güç geniş alan ağıdır (LPWAN). Frekansı doğrusal tarayan cıvıltılarla (chirp) **Yayılma Faktörü (Spreading Factor, SF7–SF12)** arttıkça işlem kazancı yükselir; alıcı **termal gürültünün 20 dB altındaki** ($-20\text{ dB SNR}$) sinyalleri bile çözebilir. Semtech SX1262 gibi alıcı-vericiler 125 kHz bantta $-137\text{ dBm}$ duyarlılık ve **160–170 dB link bütçesi** sunar (Avrupa 868 MHz bandında yasal %1 görev döngüsü — duty cycle — sınırlıdır).
- **NFC ve RFID:** **NFC** (13.56 MHz, ISO/IEC 14443) birkaç santimetrelik yakın alan manyetik (endüktif) kuplajla ödeme/erişim sağlar. **RFID** ise LF (125 kHz), HF (13.56 MHz) ve pasif etiketlerde 10+ metre menzile ulaşan UHF (860–960 MHz) bantlarında okuyucunun dalgasını modüle edip geri yansıtan **geri saçılım (backscatter)** prensibiyle çalışır.

**GPS / GNSS (Küresel Navigasyon Uydu Sistemleri):**  
GPS (ABD), Galileo (AB), GLONASS (Rusya) ve BeiDou (Çin) orta dünya yörüngesindeki (~20,200 km GPS) uydulardan kesin zaman damgalı yayılı spektrum (CDMA) sinyalleri (GPS **L1: 1575.42 MHz**, **L2: 1227.60 MHz**, **L5: 1176.45 MHz**) yayınlar. Alıcı, uydulardan sinyalin varış süresini ölçerek **sözde mesafe (pseudorange)** hesaplar; ucuz kuvars alıcı saatindeki sapmayı ($\Delta t$) ve 3B konumu ($x, y, z$) çözmek için **en az 4 uydu** ile **üçlü/çoklu uzaklık ölçümü (trilaterasyon / multilaterasyon — TDOA)** yapar. Mühendislikte kritik bir gerçek: uydudaki atomik saatler, zayıf kütleçekimi nedeniyle **Genel Görelilik** gereği günde **$+45.9\,\mu\text{s}$ hızlı**, $3.87\text{ km/s}$ yörünge hızı nedeniyle **Özel Görelilik** gereği günde **$-7.2\,\mu\text{s}$ yavaş** çalışır; net **$+38.7\,\mu\text{s/gün}$** fark düzeltilmezse konum hatası günde **~11 km** büyür. Bu nedenle $10.23\text{ MHz}$ ana osilatör fırlatmadan önce $10.229999999543\text{ MHz}$'e ayarlanır.

**Uydu Haberleşmesi (GEO/MEO/LEO, Starlink ve Direct-to-Cell / NTN):**  
- **GEO (Yer Eşzamanlı Yörünge, 35,786 km):** Dünya'ya göre sabit durur, 3 uydu kutuplar hariç küreyi kapsar; ancak fiziksel ışık hızı nedeniyle gidiş-dönüş (RTT) gecikmesi **~480–600 ms**'dir ve yol kaybı çok yüksektir (~200 dB).
- **MEO (Orta Yörünge, ~8,000–20,200 km):** O3b (8,062 km, ~125–150 ms RTT) ve GNSS uyduları.
- **LEO (Alçak Dünya Yörüngesi, 340–1,200 km):** **Starlink** geniş bant takımyıldızı (~450–550 km kabuklar, Ku/Ka bantları, elektronik yönlendirmeli faz dizili antenler ve uzayda **optik lazer uydular arası bağlantılar — ISL**) 7–10 ms saf yayılım gecikmesiyle gerçek hayatta **25–50 ms RTT** sunar. Ancak yüksek yörünge hızı ($\approx 7.6\text{ km/s}$) nedeniyle **yüzlerce kHz Doppler kayması** ve 3–5 dakikada bir uydu aktarımı (beam/satellite handover) gerektirir.
- **Doğrudan Hücreye (Direct-to-Cell, D2C) ve 3GPP NTN:** 3GPP **Release 17 (Haziran 2022)** ile standartlaşan ve **Rel-18** ile genişleyen **Karasal Olmayan Ağlar (Non-Terrestrial Networks, NTN)**, standart akıllı telefonların modifikasyonsuz olarak doğrudan uyduya bağlanmasını sağlar. Starlink'in D2C uyduları bu yüzden yol kaybını düşürmek için daha alçak (**~340 km**) yörüngede uçar ve uzayda "baz istasyonu (eNodeB)" taşıyarak karasal operatörlerin (ör. T-Mobile PCS) hücresel spektrumunu kullanır.

**Spektrum Regülasyonu, Girişim Yönetimi ve Hücre Planlama:**  
Elektromanyetik spektrum sonlu bir kamu kaynağıdır. **Lisanslı spektrum** (hücresel operatör ihaleleri) özel kullanım ve öngörülebilir QoS sağlarken; **lisanssız (ISM / 6 GHz)** bantlar Wi-Fi, Bluetooth ve LoRa için serbest inovasyon alanı sunar ancak paylaşımlı girişime açıktır. Yeni nesil **paylaşımlı spektrum** mekanizmaları (ABD 3.5 GHz CBRS ve 6 GHz Otomatik Frekans Koordinasyonu — AFC) veritabanı kontrollü dinamik kullanım getirir. Hücre planlamasında mühendisler önce link bütçesinden **İzin Verilebilir Maksimum Yol Kaybını (MAPL)**, buradan yayılım modeliyle hücre yarıçapını bulur; kapasite yetersizliğinde hücreleri **3 sektörlü (120°)** antenlere böler, küçük hücreler (small cells) ekler ve **Hücreler Arası Girişim Koordinasyonu (ICIC)** ile kenar kullanıcılarını korur.

#### 10.1.2 Temel Denklemler ve Sembol Tanımları

1. **Hücresel Frekans Yeniden Kullanımı ve Eş-Kanal Sinyal/Girişim Oranı (SIR):**
$$N = i^2 + i j + j^2, \qquad Q = \frac{D}{R} = \sqrt{3N}, \qquad \text{SIR} \approx \frac{(D/R)^n}{i_0} = \frac{(\sqrt{3N})^n}{6}$$
- $N$: Küme boyutu (cluster size, $i,j \in \mathbb{Z}_{\ge 0}$, ör. $N \in \{1, 3, 4, 7, 12\}$)
- $D$: Eş-kanal hücre merkezleri arası mesafe (m), $R$: Hücre yarıçapı (m), $Q$: Eş-kanal yeniden kullanım oranı
- $n$: Yol kaybı üssü (path-loss exponent; serbest uzay 2, kentsel ortam 3.5–4), $i_0$: Birinci katman eş-kanal girişim yapan hücre sayısı (yönsüz antende 6, 120° sektörlemede 2)

2. **5G NR Esnek Nümeroloji (3GPP TS 38.211):**
$$\Delta f = 2^\mu \cdot 15\text{ kHz}, \qquad T_{\text{slot}} = 2^{-\mu}\text{ ms}, \qquad \mu \in \{0, 1, 2, 3, 4\}$$
- $\Delta f$: Alt taşıyıcı aralığı (Subcarrier Spacing, SCS)
- $T_{\text{slot}}$: 14 OFDM sembolü içeren normal döngüsel önekli (Normal CP) yuva süresi

3. **LoRa CSS Bit Hızı ve Alıcı Duyarlılığı:**
$$R_b = \text{SF} \cdot \frac{\text{BW}}{2^{\text{SF}}} \cdot \text{CR}, \qquad S_{\min} = -174 + 10\log_{10}(\text{BW}) + \text{NF} + \text{SNR}_{\text{req}}(\text{SF})$$
- $\text{SF}$: Yayılma faktörü ($7 \dots 12$), $\text{BW}$: Kanal bant genişliği (Hz; tipik 125 kHz), $\text{CR}$: Kodlama oranı (Coding Rate; tipik $4/5$)
- $-174\text{ dBm/Hz}$: Oda sıcaklığında ($290\text{ K}$) termal gürültü güç yoğunluğu ($10\log_{10}(k_B T \cdot 1000)$)
- $\text{NF}$: Alıcı gürültü faktörü (dB), $\text{SNR}_{\text{req}}$: Demodülasyon eşiği (SF7 için $-7.5\text{ dB}$, SF12 için $-20\text{ dB}$)

4. **LEO Uydu Yörünge Hızı ve Maksimum Doppler Kayması:**
$$v_{\text{orb}} = \sqrt{\frac{\mu_E}{R_E + h}}, \qquad f_{d,\max}(\varepsilon) \approx \frac{v_{\text{orb}} \cdot R_E \cos\varepsilon}{c(R_E + h)} \cdot f_c$$
- $\mu_E = 3.986 \times 10^{14}\text{ m}^3/\text{s}^2$: Dünya'nın standart kütleçekim parametresi, $R_E = 6371\text{ km}$: Dünya yarıçapı, $h$: Yörünge yüksekliği (m)
- $\varepsilon$: Minimum yükseliş açısı (elevation angle), $f_c$: Taşıyıcı frekansı (Hz), $c = 2.998 \times 10^8\text{ m/s}$

#### 10.1.3 Çözümlü Sayısal Örnekler

**Örnek 10.1 — Starlink LEO (550 km) vs GEO (35,786 km): Yörünge Hızı, Doppler Kayması ve Gecikme:**  
$h_{\text{LEO}} = 550\text{ km}$ irtifadaki bir LEO uydusu $f_c = 12\text{ GHz}$ Ku-bandında yayın yapmaktadır.  
(a) Uydunun yörünge hızını ($v_{\text{orb}}$) ve yer terminalinin $\varepsilon = 25^\circ$ minimum yükseliş açısında göreceği maksimum Doppler kaymasını ($f_{d,\max}$) hesaplayınız.  
(b) Kullanıcı $\to$ Uydu $\to$ Yer İstasyonu $\to$ Uydu $\to$ Kullanıcı tam gidiş-dönüş (4 bacak) minimum ışık-hızı yayılım gecikmesini LEO ($550\text{ km}$) ve GEO ($35,786\text{ km}$) için karşılaştırınız.

*Çözüm:*  
**(a)** Yörünge hızı:
$$v_{\text{orb}} = \sqrt{\frac{3.986 \times 10^{14}}{(6371 + 550) \times 10^3}} = \sqrt{5.7593 \times 10^7} \approx \mathbf{7589\text{ m/s}}\;(\approx 27\,320\text{ km/s})$$
$\varepsilon = 25^\circ$ yükseliş açısında ($\cos 25^\circ \approx 0.9063$) maksimum Doppler kayması:
$$f_{d,\max}(25^\circ) = \frac{7589 \times 6371 \times 0.9063}{2.9979 \times 10^8 \times 6921} \times 12 \times 10^9 \approx \mathbf{253.4\text{ kHz}}$$
*(Ufukta $\varepsilon = 0^\circ$ için $279.6\text{ kHz}$'e ulaşır. Bu dev frekans kayması, uydu üzerinden geçen ~5 dakika içinde $+253\text{ kHz}$'den $-253\text{ kHz}$'e sürekli sürüklenir; alıcının hızlı frekans kilitleme ve ön-telafi yapması şarttır.)*

**(b)** Tepe noktası (zenith) için 4 bacaklı saf fiziksel yayılım RTT'si:
$$\text{RTT}_{\text{LEO,min}} = \frac{4 \times 550 \times 10^3}{2.9979 \times 10^8} \approx \mathbf{7.34\text{ ms}}$$
$$\text{RTT}_{\text{GEO,min}} = \frac{4 \times 35\,786 \times 10^3}{2.9979 \times 10^8} \approx \mathbf{477.5\text{ ms}}$$
Eğik mesafe ve yönlendirme/kodlama eklendiğinde LEO gerçekte **25–50 ms** (karasal geniş bantla yarışır) verirken, GEO **550–650 ms**'ye çıkarak gerçek zamanlı ses/oyun ve klasik TCP verimini ağır biçimde baltalar.

---

**Örnek 10.2 — LoRaWAN (868 MHz, SX1262): SF7 vs SF12 Duyarlılık, Bit Hızı ve Menzil Ödünleşimi:**  
Avrupa 868 MHz bandında çalışan bir LoRaWAN sensörü ($\text{BW} = 125\text{ kHz}$, $\text{CR} = 4/5$, $\text{EIRP} = +16\text{ dBm}$, ağ geçidi anten kazancı $G_r = 2\text{ dBi}$, alıcı gürültü faktörü $\text{NF} = 6\text{ dB}$) iki farklı ayarda test ediliyor: **SF7** ($\text{SNR}_{\text{req}} = -7.5\text{ dB}$) ve **SF12** ($\text{SNR}_{\text{req}} = -20.0\text{ dB}$).  
Her iki durum için bit hızını, alıcı duyarlılığını, izin verilen maksimum yol kaybını (MAPL) ve ideal serbest uzay menzilini ($d_{\text{FSPL}}$) hesaplayınız.

*Çözüm:*  
Termal gürültü tabanı + NF: $-174 + 10\log_{10}(125\,000) + 6 = -174 + 50.97 + 6 = -117.03\text{ dBm}$.

- **SF7:**
  - $R_{b,7} = 7 \times \frac{125\,000}{2^7} \times \frac{4}{5} = \mathbf{5468.8\text{ bit/s}}$
  - $S_{\min,7} = -117.03 + (-7.5) \approx \mathbf{-124.5\text{ dBm}}$
  - $\text{MAPL}_7 = 16 + 2 - (-124.5) = \mathbf{142.5\text{ dB}}$
  - $\text{FSPL} = 32.45 + 20\log_{10}(d_{\text{km}}) + 20\log_{10}(868) = 142.5 \implies d_{\text{FSPL},7} \approx \mathbf{367.7\text{ km}}$

- **SF12:**
  - $R_{b,12} = 12 \times \frac{125\,000}{2^{12}} \times \frac{4}{5} = \mathbf{293.0\text{ bit/s}}$ (SF7'ye göre ~18.7 kat yavaş!)
  - $S_{\min,12} = -117.03 + (-20.0) \approx \mathbf{-137.0\text{ dBm}}$
  - $\text{MAPL}_{12} = 16 + 2 - (-137.0) = \mathbf{155.0\text{ dB}}$ ($+12.5\text{ dB}$ ek bütçe)
  - $d_{\text{FSPL},12} = 10^{(155.0 - 32.45 - 58.77)/20} \approx \mathbf{1550.7\text{ km}}$

*Mühendislik Yorumu:* Serbest uzayda çıkan 1550 km değeri, yüksek irtifa balonları ve LEO küp uydularla kırılan >1300 km LoRa dünya rekorlarını açıklar. Yer seviyesinde ise binalar, ağaçlar ve Dünya eğriliği nedeniyle yol kaybı üssü $n \approx 3.5$ ve gölgeleme marjı ~20 dB eklendiğinde pratik menzil kentsel alanda 2–5 km, kırsal alanda 10–15 km mertebesine iner.

#### 10.1.4 Kritik Tarihçe ve Standartlar

| Yıl | Dönüm Noktası / Standart | Önemi |
| :---: | :--- | :--- |
| **1983 / 1991** | 1G AMPS / 2G GSM (ETSI) | Analog hücresel başlangıç ve sayısal SIM/SMS devrimi |
| **1997 / 1999** | IEEE 802.11, 802.11b ve 802.11a | Lisanssız 2.4/5 GHz Wi-Fi ve OFDM'in yaygınlaşması |
| **2008** | 3GPP Release 8 (4G LTE) | Tamamen IP çekirdek (EPC), OFDMA/SC-FDMA ve mobil geniş bant |
| **2015–2018** | LoRaWAN 1.0, IEEE 802.11ah (Wi-Fi HaLow), WPA3 | LPWAN/IoT patlaması ve modern SAE Wi-Fi güvenliği |
| **2018–2021** | 3GPP Rel-15/16 (5G NR) & IEEE 802.11ax (Wi-Fi 6/6E) | FR1/FR2, Massive MIMO, 5GC SBA ve 6 GHz OFDMA |
| **2022** | 3GPP Release 17 (NTN) & Matter 1.0 | Standart 5G uydu iletişimi ve evrensel akıllı ev uygulama katmanı |
| **2024–2025** | 3GPP Rel-18 5G-Advanced (Haziran 2024) & IEEE 802.11be Wi-Fi 7 (Onay Eylül 2024, Yayım Temmuz 2025) | AI-destekli 5G-A, 320 MHz, 4096-QAM ve MLO dönemi |

#### 10.1.5 Yaygın Yanlış Anlamalar

1. **"5G her zaman çok kısa menzillidir ve her sokak lambasına anten ister."**  
   *Gerçek:* Bu yalnızca 28 GHz+ **FR2 (mmWave)** için geçerlidir. Türkiye'de de ihale edilen **700 MHz (n28)** 5G bandı kilometrelerce kırsal kapsama ve güçlü bina içi nüfuz sağlar; **3.5 GHz (n78)** orta bant ise mevcut 4G kule yerleşimiyle şehir ölçeğinde yüksek kapasite sunar.
2. **"Wi-Fi 7'nin 46 Gbps hızı telefonumda 46 Gbps göreceğim anlamına gelir."**  
   *Gerçek:* 46 Gbps, 320 MHz kanal + 4096-QAM + 16×16 MIMO teorik PHY üst sınırıdır. Akıllı telefonlar genellikle 2×2 MIMO anten taşır (~5.8 Gbps PHY), üstelik MAC/CSMA ek yükü ve duvar kayıpları nedeniyle gerçek TCP verimi bunun %50–70'i civarındadır.
3. **"GPS alıcısı uydulara sinyal gönderip konumunu sorar."**  
   *Gerçek:* GPS tamamen **tek yönlü ve pasiftir**. Uydular yalnızca zaman damgalı yayın yapar; telefonunuzun yerini uydu bilmez (aksi halde milyarlarca telefon aynı anda uyduya bağlanamazdı).
4. **"LoRa sinyali gürültünün altına düşerse çözülemez."**  
   *Gerçek:* Geniş bant cıvıltı yayılı spektrum (CSS) işlem kazancı sayesinde LoRa, SF12'de **$-20\text{ dB}$ SNR'da** (sinyal gücü gürültü gücünün 1/100'ü iken) bile hatasız demodülasyon yapar.
5. **"Matter yeni bir kablosuz radyo frekansıdır."**  
   *Gerçek:* Matter yalnızca uygulama katmanı (L7) standardıdır; radyo taşımacılığını Wi-Fi, Thread (802.15.4) veya kablolu Ethernet'e devreder.

---

### 10.2 Sahne Sahne Storyboard Önerisi (Bölüm 10)

#### Sahne 10.1: "Karanlık Odada Konuşmak: CSMA/CA, Gizli Terminal ve RTS/CTS" (50 sn)
- **Öğrenme Hedefi:** Kablosuz ortamda neden çarpışma algılanamadığını, gizli terminal problemini ve RTS/CTS + NAV çözümünü görsel olarak içselleştirmek.
- **Anlatı Özü (3–5 cümle):** Kablosuz ağ, karanlık bir odada herkesin aynı havayı paylaştığı bir sohbet gibidir. Kendi sesiniz o kadar yüksektir ki konuşurken başkasının sözünüzü kestiğini duyamazsınız; bu yüzden Wi-Fi önce dinler, rastgele bekler ve alıcıdan "duydum" onayı ister. Arada bir duvar varsa iki cihaz birbirini duymadan aynı anda erişim noktasına konuşur ve paketler havada çarpışır. RTS/CTS el sıkışması ise odaya "sıra bende, şu kadar milisaniye susun" diye rezervasyon ilan ederek bu karmaşayı çözer.
- **Canvas 2D Görsel Animasyon Tarifi:** Sol (Cihaz A) ve sağ (Cihaz C) köşede iki dizüstü bilgisayar, ortada Erişim Noktası (B). A ve C'nin etrafında yarı şeffaf kapsama daireleri çizilir; ikisi de B'yi kapsar ama birbirleriyle kesişmez. İlk bölümde (RTS/CTS kapalı): A ve C'den çıkan mavi ve turuncu dalga halkaları B'de üst üste binip kırmızı kıvılcım ("ÇARPIŞMA!") patlatır. İkinci bölümde (RTS/CTS açık): A'dan B'ye kısa yeşil `RTS` oku gider, B'den her iki yana altın renkli `CTS` dalgası yayılır; C'nin üstünde kırmızı geri sayım çubuğu (`NAV: 1.4 ms`) belirip C'yi susturur, A veriyi güvenle gönderir ve yeşil `ACK` alır.
- **Etkileşimli Laboratuvar / Mini Deney:** **"Gizli Terminal Müdahalesi"** — Öğrenci C cihazını sürükleyip A'nın kapsama alanına sokar/çıkarır ve `RTS/CTS` anahtarını açıp kapatır; canlı verim (throughput) ve çarpışma oranı çubuk grafiğinde RTS/CTS ek yükünün düşük yoğunlukta hızı hafifçe düşürüp gizli terminal varken verimi nasıl 3 kat artırdığını görür.

#### Sahne 10.2: "Wi-Fi 6'dan Wi-Fi 7'ye: OFDMA Kamyonları, 4096-QAM ve MLO" (55 sn)
- **Öğrenme Hedefi:** Wi-Fi'ın OFDM'den OFDMA'ya, 4096-QAM takımyıldızına ve MLO ile çoklu bant birleştirmeye nasıl sıçradığını anlamak.
- **Anlatı Özü (3–5 cümle):** Eski Wi-Fi'da tek bir akıllı ampul 50 baytlık bir komut gönderirken bile tüm 20 MHz'lik otoyolu tek başına kapatırdı. Wi-Fi 6'daki OFDMA, aynı nakliye kamyonunu farklı boyutlarda kutulara — Kaynak Birimlerine — bölerek onlarca cihazın paketini tek seferde taşır. Wi-Fi 7 bunu 320 MHz dev otoyollara, sembol başına 12 bit sıkıştıran 4096-QAM'a ve cihazın 2.4, 5 ve 6 GHz şeritlerinden aynı anda veri akıttığı Çoklu Bağlantı İşlemine (MLO) taşır.
- **Canvas 2D Görsel Animasyon Tarifi:** Üç aşamalı akıcı geçiş: (1) Sol tarafta **OFDM** zaman-frekans ızgarasında her zaman dilimi tek renkle boyanır (küçük IoT paketi sütunu yarım boş bırakır); sağda **OFDMA** aynı zaman dilimini 4 farklı renkte yatay RU şeritlerine bölerek %100 doldurur. (2) Kamera bir noktaya yakınlaşır ve I/Q düzleminde `64-QAM → 256-QAM → 1024-QAM → 4096-QAM` takımyıldızı noktaları yoğunlaşır; gürültü bulutu (AWGN) büyüdüğünde 4096-QAM noktalarının nasıl birbirine karıştığı görsel olarak gösterilir. (3) Altta 2.4, 5 ve 6 GHz üç paralel tünel çizilir; **MLO** paketleri dinamik olarak boş tünellere dağılır, 5 GHz'de anlık parazit çıktığında trafik 6 GHz'e sıfır kesintiyle akar.
- **Etkileşimli Laboratuvar / Mini Deney:** **"Wi-Fi 7 Hız ve SNR Laboratuvarı"** — Kullanıcı SNR sürgüsünü (10–45 dB) ve kanal genişliğini (20–320 MHz) değiştirir; canvas'ta 4096-QAM noktalarının titreşimini (EVM) ve otomatik modülasyon düşüşünü (MCS adaptasyonu) anlık izler, MLO'yu açınca gecikme (p99) grafiğinin nasıl düzleştiğini ölçer.

#### Sahne 10.3: "1G'den 5G-Advanced'e: Altıgen Hücreler, Hüzmeleme ve Esnek Nümeroloji" (55 sn)
- **Öğrenme Hedefi:** Hücresel frekans yeniden kullanımını, 5G NR'da esnek nümerolojiyi, Massive MIMO hüzmelemeyi ve 5GC ağ dilimlemeyi kavramak.
- **Anlatı Özü (3–5 cümle):** Tek bir dev verici tüm şehri kapsasaydı aynı anda sadece yüzlerce kişi konuşabilirdi; hücresel ağ, şehri altıgen hücrelere bölüp aynı frekansı uzak hücrelerde tekrarlayarak kapasiteyi milyonlara katlar. 1G analog sesten 4G'nin tümüyle IP mimarisine uzanan yolculuk, 5G'de bambaşka bir esnekliğe kavuştu. Devasa MIMO anten dizileri enerjiyi tüm çevreye saçmak yerine lazer gibi doğrudan hareketli telefona odaklar; esnek nümeroloji ise 700 MHz'den milimetre dalgaya kadar yuva süresini 1 milisaniyeden 62.5 mikrosaniyeye indirir.
- **Canvas 2D Görsel Animasyon Tarifi:** Üst katmanda renk kodlu ($N=3$ veya $N=7$) altıgen hücre haritası üzerinde yürüyen bir kullanıcı ikonu hücre sınırını geçerken sinyal gücü grafiği kesişir ve **Handover** animasyonuyla bağlantı yeşil çizgiyle yeni gNodeB'ye devredilir. Ardından bir gNodeB'ye yaklaşılır: 64 elemanlı anten ızgarasından çıkan dairesel dalgalar faz kaymasıyla girişim yaparak parlak camgöbeği bir **hüzmeye (beam)** dönüşür ve koşan üç farklı kullanıcıyı ayrı hüzmelerle takip eder. Alt şeritte 3GPP TS 38.211 denklem overlay'i ($\Delta f = 2^\mu \cdot 15\text{ kHz}$) belirir; $\mu=0$'dan $\mu=3$'e kaydıkça zaman yuvalarının 8 kat daralıp frekans şeritlerinin 8 kat genişlediği görselleştirilir.
- **Etkileşimli Laboratuvar / Mini Deney:** **"Faz Dizili Hüzme Yönlendirici (Beamforming Sandbox)"** — Öğrenci anten eleman sayısını ($N_a$: 2–32) ve komşu elemanlar arası faz farkını ($\Delta\phi$) kaydırarak canlı kutupsal ışıma örüntüsünün (radiation pattern) ana lobunun dönmesini ve yan lobların bastırılmasını anlık dener.

#### Sahne 10.4: "Uzaydan Gelen Sinyal: GPS Göreliliği ve LEO Starlink Doppler Yarışı" (50 sn)
- **Öğrenme Hedefi:** GNSS trilaterasyonu ile saat/görelilik düzeltmesinin kritikliğini ve LEO ile GEO uyduları arasındaki gecikme ve Doppler farkını kavramak.
- **Anlatı Özü (3–5 cümle):** Başınızın 20 bin kilometre üzerinde dönen GPS uydularının atomik saatleri, Einstein'ın görelilik kuramları yüzünden yerdeki saatlere göre günde 38.7 mikrosaniye ileri gider; bu fark düzeltilmezse haritanız bir günde 11 kilometre şaşar. Haberleşme uydularında ise 35 bin 786 kilometredeki GEO uyduları yarım saniyelik gecikme yaratırken, 550 kilometrede saniyede 7.6 kilometre hızla uçan LEO takımyıldızları fiber benzeri gecikme sunar. Bu hızın bedeli ise yüzlerce kilohertze ulaşan dev Doppler kayması ve birkaç dakikada bir gerçekleşen uzay aktarımıdır.
- **Canvas 2D Görsel Animasyon Tarifi:** Sol panelde Dünya etrafında 4 GPS uydusu; genişleyen eş merkezli dairelerin kesişim noktası alıcı saat hatası $\Delta t$ varken bulanık bir üçgen, 4. uydu eklenip $\Delta t$ çözülünce keskin bir nokta olur; küçük bir gösterge `+45.9 µs (Genel) - 7.2 µs (Özel) = +38.7 µs/gün` dengesini çizer. Sağ panelde ölçekli yörünge kesiti: tepede sabit duran GEO uydusuna çıkan sinyal paketi ağır ağır tırmanırken (`RTT: 478 ms`), alçakta hızla kayan 3 LEO uydusu arasında paket hızla seker (`RTT: 30 ms`). LEO uydusu yaklaşırken dalgalar sıkışıp maviye (pozitif Doppler $+253\text{ kHz}$), uzaklaşırken seyrelip kırmızıya ($-253\text{ kHz}$) kayar ve uydular arası yeşil lazer (ISL) ışını parlar.
- **Etkileşimli Laboratuvar / Mini Deney:** **"Uydu Yörünge ve Doppler Hesaplayıcı"** — Öğrenci uydu yüksekliğini ($h$: 340 km D2C – 35,786 km GEO) ve frekansı (1.9 GHz – 28 GHz) seçer; yörüngedeki uydunun geçiş hızı, canlı Doppler S-eğrisi, RTT göstergesi ve yol kaybı anlık güncellenir.

#### Sahne 10.5: "IoT Ormanı: Gürültünün Altında Fısıldayan LoRa Cıvıltıları ve BLE/Thread" (45 sn)
- **Öğrenme Hedefi:** Kısa menzil/yüksek verimli BLE–Thread–Matter ile uzun menzil/ultra düşük hızlı LoRaWAN (CSS) arasındaki enerji–hız–menzil ödünleşimini kavramak.
- **Anlatı Özü (3–5 cümle):** Her kablosuz cihaz gigabit peşinde değildir; bir tarım sensörü on yıl boyunca tek bir pille günde yalnızca birkaç bayt göndermek ister. Ev içinde Bluetooth LE, IEEE 802.15.4 tabanlı Thread ve onları birleştiren Matter düşük güçle akıllı cihazları konuşturur. Kilometrelerce öteye ulaşmak gerektiğinde ise LoRa, frekansı yukarı tarayan cıvıltı dalgalarıyla sinyalini termal gürültünün 20 desibel altına gizleyerek mucizevi bir menzile ulaşır.
- **Canvas 2D Görsel Animasyon Tarifi:** Ekranın ortasında bir spektrogram (zaman–frekans şelalesi) yer alır. Yoğun gri karıncalanma (termal gürültü tabanı) altında insan gözünün zar zor seçtiği çapraz neon yeşil **LoRa cıvıltı çizgileri (chirps)** akar; alıcı tarafta ters-cıvıltı (de-chirp) çarpımı yapıldığında FFT spektrumunda tek bir keskin altın renkli pik gürültünün üstüne fırlar (`SNR = -20 dB → Çözüldü!`). Sol altta 4'lü radar grafiği (Menzil / Hız / Pil Ömrü / Maliyet) üzerinde BLE, Zigbee/Thread, Wi-Fi HaLow ve LoRaWAN poligonları karşılaştırmalı döner.
- **Etkileşimli Laboratuvar / Mini Deney:** **"LoRa Yayılma Faktörü (SF) & Pil Ömrü Tezgâhı"** — Kullanıcı SF7'den SF12'ye adım atarken spektrogramdaki cıvıltı eğiminin yavaşladığını, havada kalma süresinin (Time-on-Air) ~20 kat uzadığını, pil ömrü sayacının düştüğünü ama erişim menzilinin katlandığını eşzamanlı gözlemler.

---

### 10.3 Kaynakça (Bölüm 10)

1. IEEE Standards Association, **IEEE Std 802.11be-2024 — Enhancements for Extremely High Throughput (Wi-Fi 7)** (Onay: 26 Eylül 2024; Yayım: 22 Temmuz 2025). URL: https://standards.ieee.org/ieee/802.11be/7516/ (Erişim tarihi: 16 Aralık 2026).
2. Wi-Fi Alliance, **Wi-Fi Certified 7, WPA3 ve Wi-Fi HaLow (802.11ah) Teknik Kaynakları**. URL: https://www.wi-fi.org/discover-wi-fi (Erişim tarihi: 16 Aralık 2026).
3. 3GPP / ETSI, **3GPP TS 38.211 (ETSI TS 138 211) — NR; Physical channels and modulation** (Release 15–18). URL: https://www.etsi.org/deliver/etsi_ts/138200_138299/138211/ (Erişim tarihi: 16 Aralık 2026).
4. 3GPP, **Release 18 (5G-Advanced) ve Release 17 Non-Terrestrial Networks (NTN) Spesifikasyon Portalı** (Rel-18 dondurma: Haziran 2024). URL: https://www.3gpp.org/specifications-technologies/releases/release-18 (Erişim tarihi: 16 Aralık 2026).
5. Semtech Corporation, **SX1261/SX1262 Long Range, Low Power, Sub-GHz RF Transceiver Datasheet & LoRa Modulation Basics (AN1200.22)**. URL: https://www.semtech.com/products/wireless-rf/lora-connect/sx1262 (Erişim tarihi: 16 Aralık 2026).
6. Connectivity Standards Alliance (CSA), **Matter & Zigbee Teknik Mimarisi**. URL: https://csa-iot.org/all-solutions/matter/ (Erişim tarihi: 16 Aralık 2026).
7. Goldsmith, A., *Wireless Communications*, Cambridge University Press, 2005; Rappaport, T. S., *Wireless Communications: Principles and Practice* (2. Baskı), Prentice Hall, 2002. (Hücresel yeniden kullanım, sönümleme ve çoklu erişim teorisi için temel kaynaklar).
8. Ashby, N., "Relativity in the Global Positioning System", *Living Reviews in Relativity*, 6(1), 2003. URL: https://link.springer.com/article/10.12942/lrr-2003-1 (Erişim tarihi: 16 Aralık 2026).

---

### 10.4 "Derinleşme" Paneli Notları (Bölüm 10)

Kablosuz haberleşmenin fiziksel sınırlarını aşan en çarpıcı iki modern mühendislik atılımı **Devasa MIMO (Massive MIMO)** kanallarının matris fiziği ile **Yüzeysel Olmayan/Ayrıştırılmış RAN (Open RAN & NTN)** mimarileridir. Bir Elektrik-Elektronik Mühendisliği öğrencisi için MIMO'yu yalnızca "daha fazla anten, daha hızlı internet" olarak görmek büyük resmi kaçırmaktır. $N_t$ verici ve $N_r$ alıcı anten arasındaki çok yollu kablosuz kanal $\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}$ doğrusal sisteminde $\mathbf{H} \in \mathbb{C}^{N_r \times N_t}$ karmaşık kanal matrisidir. Bu matrise **Tekil Değer Ayrışımı (Singular Value Decomposition, SVD)** uygulandığında ($\mathbf{H} = \mathbf{U}\mathbf{\Sigma}\mathbf{V}^H$), zengin saçılımlı (rich scattering) ortamda birbirine karışmış elektromanyetik dalgalar matematiksel olarak $\min(N_t, N_r)$ adet birbirinden bağımsız paralel alt-kanala ayrışır; yani eskiden düşman görülen duvar yansımaları (multipath), MIMO'da kapasiteyi doğrusal çarpan değerli bir **uzamsal çoğullama (spatial multiplexing)** kaynağına dönüşür.

Ancak 5G NR'ın 64T64R dizilerinde kritik bir pratik darboğaz doğar: **Kanal Durum Bilgisi (Channel State Information, CSI)** edinimi. Vericinin $\mathbf{V}$ ön-kodlama matrisini (precoding) hesaplayabilmesi için $\mathbf{H}$ matrisini bilmesi gerekir. **Frekans Bölmeli Çift Yönlü (FDD)** sistemlerde indirme ve yükleme farklı frekanslarda olduğundan kanal karşılıklı değildir ve her bir anten için ayrı pilot sinyali yollayıp telefondan geri bildirim istemek spektrumu tüketir. Bu yüzden 3.5 GHz (n78) gibi orta bant 5G ağları neredeyse evrensel olarak **Zaman Bölmeli Çift Yönlü (TDD)** çalışır: indirme ve yükleme aynı frekansta kısa zaman aralıklarıyla değiştiğinden elektromanyetik **karşılıklılık (channel reciprocity)** geçerlidir. Telefonun gönderdiği tek bir **Sondaj Referans Sinyali (SRS)** ile baz istasyonu tüm 64 antenin indirme kanalını doğrudan ölçer ve saniyede binlerce kez hüzmelerini günceller. Milimetre dalgada (FR2) ise her antene ayrı RF zinciri (DAC/ADC, karıştırıcı, PA) koymak güç tüketimi ve maliyet açısından imkânsız olduğundan **hibrit hüzmeleme (hybrid beamforming)** — sayısal temel bant ön-kodlama ile analog faz kaydırıcıların birleşimi — kullanılır.

Öte yandan 4G'den 5G'ye geçerken LTE yüklemesinde neden **SC-FDMA** (DFT-s-OFDM) seçildiği, temel sinyal işleme açısından öğretici bir örnektir. Standart OFDM, yüzlerce bağımsız alt taşıyıcının toplamıdır; Merkezi Limit Teoremi gereği bu toplam zaman uzayında zaman zaman çok yüksek genlikli anlık tepeler üretir (**yüksek PAPR**, ~10–12 dB). Cep telefonundaki güç yükselticisi (PA) bu tepeleri kırpmadan (non-linear distortion ve komşu kanala sızıntı — ACLR yaratmadan) yükseltebilmek için nominal gücünün çok altında (**back-off**) çalışmak zorunda kalır ve batarya hızla tükenir. SC-FDMA, IFFT öncesine bir $M$-noktalı DFT bloğu ekleyerek enerjiyi tüm alt taşıyıcılara yayar, zaman uzayında tek taşıyıcılı sinyal karakteri kazandırır ve PAPR'ı 3–4 dB düşürür. 5G NR, hem yüksek kapasiteli yakın kullanıcılar için CP-OFDM'i hem de hücre kenarındaki güç-sınırlı telefonlar için DFT-s-OFDM'i dinamik olarak seçebilir.

Son olarak, 3GPP Release 17/18 ile hayatımıza giren **Karasal Olmayan Ağlar (NTN)** ve Doğrudan Hücreye (D2C) uydular, geleneksel hücresel protokolleri zorlayan üç fiziksel parametreyi yeniden yazmıştır. Birincisi, 550 km'lik bir LEO uydusunda dahi rastgele erişim (RACH) zamanlama avansı (Timing Advance) karasal maksimumun (~100 km) çok üzerindedir; bu yüzden telefon kendi GNSS konumunu ve uydunun yörünge efemeris verisini kullanarak zaman ve Doppler **ön-telafisi (pre-compensation)** yapar. İkincisi, standart HARQ (Hybrid ARQ) süreç sayısı (16) uydu RTT'sini doldurmaya yetmediğinden Rel-17'de 32 HARQ sürecine çıkılmış ve gerekirse HARQ geri bildirimi kapatılabilir hale getirilmiştir. Üçüncüsü, yüksek hızla akan uydu ayak izleri (moving cells) yüzünden binlerce telefonun aynı anda handover fırtınası başlatmasını önlemek için **koşullu aktarım (Conditional Handover, CHO)** ve zamana/konuma dayalı tetikleyiciler tanımlanmıştır. Böylece karasal baz istasyonları ile uzaydaki takımyıldızlar ilk kez tek bir birleşik 3GPP standardında buluşmuştur.

---

## Bölüm 11: "Uçtan Uca"

### 11.1 Doğrulanmış Bilgi Paketi

#### 11.1.1 Kilit Kavramlar

**Uçtan Uca Link Bütçesi (Link Budget) ve RF/Shannon Zinciri:**  
Bir haberleşme bağlantısının çalışıp çalışmayacağını ve saniyede kaç megabit taşıyabileceğini belirleyen temel mühendislik muhasebesi **link bütçesidir**. Verici çıkış gücü ($P_t$), verici anten kazancı ($G_t$) ve besleme hattı kaybı ($L_t$) birleşerek **Eşdeğer İzotropik Yayılan Güç (Effective Isotropic Radiated Power, EIRP)** değerini verir. Sinyal havada ilerlerken **Serbest Uzay Yol Kaybı (Free-Space Path Loss, FSPL)** ve ek atmosferik/bina/yağmur kayıplarına ($L_{\text{ek}}$) uğrar. Alıcı tarafta anten kazancı ($G_r$) sinyali toplar; ancak alıcı elektroniği sinyale oda sıcaklığı termal gürültüsü ($k_B T B$) ve kendi **Gürültü Faktörü (Noise Figure, NF)** kadar gürültü ekler. Uydu ve derin uzay haberleşmesinde alıcı kalitesi tek bir birleşik figür olan **$G/T$ (Anten Kazancı / Sistem Gürültü Sıcaklığı oranı, dB/K)** ile ifade edilir. Sonuçta elde edilen **Sinyal-Gürültü Oranı (Signal-to-Noise Ratio, SNR)** ve kanal bant genişliği ($B$), **Shannon–Hartley teoremiyle** o fiziksel kanalın mutlak bilgi kuramsal kapasite sınırını ($C$) belirler.

**Telemetri ve Gözlemlenebilirlik (Telemetry and Observability):**  
Modern bir operatör ağı saniyede terabitlerce veri taşırken arızaları kullanıcı şikâyet etmeden önce görmek için çok katmanlı gözlemlenebilirlik kullanır:
- **SNMP (Simple Network Management Protocol — v1/v2c/v3):** Geleneksel sorgulama (polling) tabanlı yönetim protokolüdür (MIB/OID ağaçları). 5 dakikalık sorgu aralıkları mikro-patlamaları kaçırdığı ve cihaz CPU'sunu yorduğu için yerini akış telemetrisine bırakmaktadır.
- **gNMI (gRPC Network Management Interface) ve Akış Telemetrisi (Streaming Telemetry):** **OpenConfig** ve **YANG** satıcıdan bağımsız veri modelleriyle, yönlendiricilerin arayüz sayaçlarını ve BGP/durum değişikliklerini HTTP/2 üzerinden gRPC ile milisaniye/saniye ölçeğinde toplayıcıya **itme (push / subscribe)** modeliyle aktarmasını sağlar.
- **Akış Tabanlı İzleme (NetFlow / IPFIX / sFlow):** Cihaz sağlığı yerine *kimin kiminle ne kadar konuştuğunu* izler. **IPFIX (RFC 7011)** NetFlow v9'un IETF standardıdır; **sFlow** ise yüksek hızlı anahtarlarda istatistiksel paket örneklemesi ($1/N$) yaparak düşük donanım yüküyle trafik profilini çıkarır.
- **Syslog (RFC 5424):** Yapılandırılmış zaman damgası, önem derecesi (severity 0–7) ve olay kayıtlarını merkezi günlük sunucusuna iletir.
- **OpenTelemetry (OTel):** Bulut-yerel (CNCF) evrensel gözlemlenebilirlik çerçevesidir; metrikleri (gNMI), günlükleri (Syslog) ve dağıtık uygulama izlerini (traces) tek bir OTLP boru hattında birleştirir.
- **Aktif Tanılama, KPI'lar, SLA ve Ağ Dijital İkizi (Network Digital Twin, NDT):** `ping` (ICMP Echo ile RTT ve paket kaybı) ve `traceroute` (artan IP TTL/Hop Limit değerleriyle her atlamadan `ICMP Time Exceeded` alarak yol keşfi) anlık tanılama sağlar. Ağ kalitesi **verim (throughput)**, **gecikme (latency)**, **seğirme (jitter)** ve **paket kaybı (packet loss)** KPI'larıyla ölçülür ve kurumsal sözleşmelerde **Hizmet Düzeyi Anlaşması (Service Level Agreement, SLA)** ile bağlanır (ör. "beş dokuz" **%99.999** erişilebilirlik yılda en fazla **5.26 dakika** kesinti demektir). **Ağ Dijital İkizi (NDT)** ise canlı telemetriyle beslenen yüksek doğruluklu sanal ağ kopyasıdır; BGP politika veya fiber kesinti senaryolarını üretim ağına dokunmadan önce simüle eder.

**Uçtan Uca Güvenlik, Kuantum Sonrası Kriptografi (PQC) ve QKD:**
- **TLS 1.3 (RFC 8446) ve PKI (Public Key Infrastructure):** Web ve API trafiğini uçtan uca korur. Sunucu kimliği **X.509 sayısal sertifikaları** ve güvenilir **Sertifika Otoriteleri (CA)** zinciriyle doğrulanır; iptal/şeffaflık kontrolleri OCSP Stapling ve Certificate Transparency (CT) ile yapılır.
- **VPN / IPsec (RFC 4301 / IKEv2 RFC 7296):** Katman-3'te şifreli tüneller kurar. **IKEv2** ile anahtar anlaşması yapılır, **ESP (Encapsulating Security Payload)** ile veri gizliliği ve bütünlüğü (tünel veya aktarım modunda) sağlanır (modern hafif alternatif olarak **WireGuard** da yaygınlaşmıştır). Kablosuz erişimde **WPA3 (SAE)** ve hücreselde **SIM / 5G-AKA** uç güvenliğini tamamlar.
- **Kuantum Sonrası Kriptografi (Post-Quantum Cryptography, PQC):** Büyük ölçekli hata-düzeltmeli bir kuantum bilgisayar, Shor algoritmasıyla bugün kullandığımız RSA ve Eliptik Eğri (ECC/ECDHE) kriptografisini kırabilir. Saldırganların bugünkü şifreli trafiği kaydedip gelecekte çözme riskine (**"şimdi topla, sonra çöz" / Harvest Now, Decrypt Later**) karşı **NIST**, **13 Ağustos 2024** tarihinde ilk üç nihai PQC standardını yayımlamıştır:
  - **FIPS 203 — ML-KEM** (Modül-Kafes Tabanlı Anahtar Kapsülleme Mekanizması, CRYSTALS-Kyber kökenli)
  - **FIPS 204 — ML-DSA** (Modül-Kafes Tabanlı Sayısal İmza, CRYSTALS-Dilithium kökenli)
  - **FIPS 205 — SLH-DSA** (Durumsuz Özet Tabanlı Sayısal İmza, SPHINCS+ kökenli)
  Günümüzde TLS 1.3 ve SSH uygulamaları hibrit anahtar değişimine (ör. `X25519MLKEM768`) geçmektedir.
- **Kuantum Anahtar Dağıtımı (Quantum Key Distribution, QKD):** Matematiksel zorluk yerine doğrudan kuantum fiziğine (kuantum **kopyalanamazlık teoremi — no-cloning theorem** ve ölçümün durumu bozması) dayanır. **BB84 protokolü** (Bennett & Brassard, 1984), tek foton polarizasyon tabanlarıyla gizli anahtar paylaşır; bir dinleyici (Eve) fotonları ölçerse **Kuantum Bit Hata Oranı (QBER)** yükselir (BB84'te güvenlik sınırı **%11 QBER**'dir). Ancak fotonlar klasik EDFA yükselticilerle çoğaltılamadığından 1550 nm fiberin $0.2\text{ dB/km}$ zayıflaması ve dedektör karanlık sayımları nedeniyle standart nokta-nokta BB84 pratikte **100–300 km** ile sınırlıdır (kriyojenik SNSPD ve **Twin-Field QKD** ile laboratuvar rekorları 1000 km'yi aşmıştır; uzun mesafede kuantum tekrarlayıcılar veya güvenilir düğümler/uydular gerekir).

**Küresel Telekomünikasyon Standart Kuruluşları:**  
- **IEEE 802:** Yerel ve metropol alan ağları (802.3 Ethernet, 802.11 Wi-Fi, 802.15.4 IoT, 802.1 VLAN/TSN).
- **3GPP (3rd Generation Partnership Project):** Küresel hücresel standartlar (2G GSM'den 4G LTE, 5G NR, 5G-Advanced Rel-18 ve 6G çalışmalarına).
- **IETF (Internet Engineering Task Force):** RFC belgeleriyle İnternet protokolleri (IP, TCP, QUIC, HTTP, BGP, TLS, IPFIX).
- **ITU-T / ITU-R (Birleşmiş Milletler Uluslararası Telekomünikasyon Birliği):** Küresel radyo spektrum tahsisi (Dünya Radyokomünikasyon Konferansı — WRC), IMT-2020 (5G) çerçevesi, G.652 fiber ve PON standartları.
- **ETSI:** Avrupa telekom standartları (GSM'in doğuşu, NFV, 3GPP kurucu ortağı).
- **CableLabs:** Koaksiyel/HFC kablo geniş bant standartları (DOCSIS 3.1/4.0).
- **Wi-Fi Alliance:** IEEE 802.11 cihazlarının birlikte çalışabilirlik (interoperability) test ve sertifikasyonu (Wi-Fi Certified 7, WPA3).
- **MEF (Metro Ethernet Forum):** Operatör sınıfı Carrier Ethernet, SD-WAN, SASE ve API otomasyonu (LSO).

**EMC/EMI, Spektrum Uyumu ve Regülasyon (BTK, FCC):**  
Her elektronik cihaz hem başka cihazları bozmamalı (**Elektromanyetik Girişim / Electromagnetic Interference, EMI** sınırları — CISPR 32 / EN 55032, FCC Part 15) hem de dış elektromanyetik alanlara dayanıklı olmalıdır (**Elektromanyetik Uyumluluk / Electromagnetic Compatibility, EMC**). RF vericileri komşu frekans kanallarına taşmamak için sıkı **spektrum maskelerine** ve **Komşu Kanal Sızıntı Oranına (ACLR)** uymalı; insan dokusunda soğurulan elektromanyetik güç olan **Özgül Soğurma Oranı (Specific Absorption Rate, SAR)** sınırlarını (ICNIRP/AB/Türkiye: 10 g doku ortalamasında **2.0 W/kg**; ABD FCC: 1 g doku ortalamasında **1.6 W/kg**) geçmemelidir.  
Ulusal düzeyde ABD'de **FCC**, Türkiye'de ise **Bilgi Teknolojileri ve İletişim Kurumu (BTK)** spektrum planlaması ve yetkilendirme ihalelerini yürütür. Türkiye'de **16 Ekim 2025** tarihinde gerçekleştirilen **5G yetkilendirme ihalesinde**, geniş kırsal/bina içi kapsama için **700 MHz** (3 paket) ve yüksek kentsel kapasite için **3.5 GHz** (8 paket) bantlarında toplam **400 MHz** spektrum (11 paket, asgari değer 2.125 milyar ABD Doları) Turkcell, Türk Telekom ve Vodafone arasında dağıtılmış; yetkilendirme süresi **31 Aralık 2042**'ye kadar belirlenerek 5G'nin **1 Nisan 2026** itibarıyla kademeli hizmete girmesi ve kademeli olarak %60'a kadar yerli / %30'a kadar milli haberleşme ürünü kullanılması kararlaştırılmıştır.

**Enerji Verimliliği, PUE ve Yeşil Telekom:**  
Telekom şebekeleri ve veri merkezleri küresel elektriğin kayda değer bir payını tüketir. Enerji verimliliği iki temel metrikle ölçülür:
- **Bit Başına Enerji ($E_b = P / R$, J/bit):** Optik fiber bağlantılarda onlarca piko-joule/bit düzeyindeyken, makro hücresel baz istasyonlarında hava arayüzü yol kaybı ve güç yükseltici (PA) verimsizliği yüzünden mikro-joule/bit mertebesindedir. Mobil şebeke enerjisinin %70–80'ini RAN (baz istasyonları) tükettiği için **3GPP Rel-18 Ağ Enerji Tasarrufu (NES)**, trafik düşükken taşıyıcı/anten/zaman yuvası uyku modlarıyla gücü dinamik kısar.
- **Güç Kullanım Etkinliği (Power Usage Effectiveness, PUE):** Veri merkezinin toplam tesis gücünün BT ekipman gücüne oranıdır (ideal = 1.0). **Uptime Institute Küresel Veri Merkezi Anketlerine** göre sektör genelinde tesis başına ortalama PUE 2024'te **1.56**, 2025'te **1.54** ve 2026'da **1.52** seviyesinde seyrederken, büyük ölçekli bulut tesislerini ağırlıklandıran **kapasite ağırlıklı ortalama PUE 2026'da 1.36**'ya, yeni nesil sıvı/evaporatif soğutmalı hiper-ölçekli tesislerde ise **1.1–1.3** aralığına inmiştir. **Karbon Kullanım Etkinliği (CUE, $\text{kg CO}_2\text{e / kWh BT}$)** yenilenebilir enerji entegrasyonuyla karbon ayak izini izler.

**Ölçüm Cihazları ve Saha Sorun Giderme Pratiği:**  
Saha mühendisleri arıza teşhisinde **OSI katmanına göre sistematik yöntem** izler (genellikle **aşağıdan yukarıya**: L1 kablo/ışık gücü → L2 MAC/VLAN/CRC → L3 IP/rota → L4 port/TCP → L7 DNS/TLS/uygulama; veya **böl-ve-fethet** ile L3 `ping`'den başlayarak):
- **Zayıflatıcı (Attenuator):** RF veya fiber optik alıcıyı aşırı güçlü sinyalle doyuma (saturation) sokup yakmamak için bilinen dB (3, 10, 20 dB) kayıp ekleyen pasif elemandır.
- **OTDR (Optical Time-Domain Reflectometer):** Fiber içine kısa lazer darbeleri yollar; cam içindeki **Rayleigh geri saçılımı** ile fiber zayıflamasını (dB/km) ve ek/kırık noktalarındaki **Fresnel yansımaları** ile kopma mesafesini metre hassasiyetinde haritalar.
- **Spektrum Analizörü (Spectrum Analyzer):** Sinyalin gücünü frekans ekseninde gösterir; **Çözünürlük Bant Genişliği (RBW)** daraltıldıkça gürültü tabanı (**DANL**) iner, parazit avı, harmonikler ve ACLR ölçülür.
- **Vektör Ağ Analizörü (Vector Network Analyzer, VNA):** RF anten, filtre ve kabloların genlik ve faz içeren **Saçılım Parametrelerini (S-Parametreleri)** ölçer: **$S_{11}$** (yansıma / geri dönüş kaybı — Return Loss ve **VSWR**) anten empedans uyumunu, **$S_{21}$** ise iletim kazancı/ekleme kaybını verir.
- **BER Test Cihazı (BERT) ve Göz Diyagramı (Eye Diagram):** Bilinen **Sözde Rastgele İkili Diziler (PRBS)** göndererek doğrudan Bit Hata Oranını ölçer; osiloskopta üst üste bindirilen sembol geçişlerinin oluşturduğu "göz" ne kadar açıksa gürültü ve zamanlama (jitter) marjı o kadar sağlıklıdır.
- **Wireshark (Paket Yakalama ve Analiz):** L2–L7 arası ham çerçeveleri kaydeder (PCAP). Mühendisler `tcp.analysis.retransmission`, `tcp.analysis.zero_window` veya `tls.handshake` görüntüleme filtreleriyle TCP pencere tıkanmalarını, MTU parçalanmalarını ve DNS/TLS gecikme darboğazlarını milisaniye hassasiyetinde tespit eder.

#### 11.1.2 Temel Denklemler ve Sembol Tanımları

1. **Tam RF Link Bütçesi, Friis Serbest Uzay Yol Kaybı ve Uydu $C/N_0$ Denklemi:**
$$\text{EIRP}_{\text{dBm}} = P_{t,\text{dBm}} + G_{t,\text{dBi}} - L_{t,\text{dB}}$$
$$\text{FSPL}_{\text{dB}} = 20\log_{10}\!\left(\frac{4\pi d f}{c}\right) = 32.45 + 20\log_{10}(d_{\text{km}}) + 20\log_{10}(f_{\text{MHz}})$$
$$P_{r,\text{dBm}} = \text{EIRP}_{\text{dBm}} - \text{FSPL}_{\text{dB}} - L_{\text{ek,dB}} + G_{r,\text{dBi}} - L_{r,\text{dB}}$$
$$N_{\text{dBm}} = -174 + 10\log_{10}(B_{\text{Hz}}) + \text{NF}_{\text{dB}}, \qquad \text{SNR}_{\text{dB}} = P_{r,\text{dBm}} - N_{\text{dBm}}$$
$$\left(\frac{C}{N_0}\right)_{\text{dB-Hz}} = \text{EIRP}_{\text{dBW}} - \text{FSPL}_{\text{dB}} - L_{\text{ek,dB}} + \left(\frac{G}{T}\right)_{\text{dB/K}} - k_{\text{dBW/(Hz}\cdot\text{K)}}$$
- $k = 1.380649 \times 10^{-23}\text{ J/K} \implies k_{\text{dBW/(Hz}\cdot\text{K)}} = -228.6\text{ dBW/(Hz}\cdot\text{K)}$ (Boltzmann sabiti)
- $\text{SNR}_{\text{dB}} = (C/N_0)_{\text{dB-Hz}} - 10\log_{10}(B_{\text{Hz}})$

2. **Shannon–Hartley Kanal Kapasitesi ve Friis Kaskat Gürültü Faktörü:**
$$C = B \log_2\!\left(1 + 10^{\text{SNR}_{\text{dB}}/10}\right), \qquad F_{\text{toplam}} = F_1 + \frac{F_2 - 1}{G_1} + \frac{F_3 - 1}{G_1 G_2} + \cdots$$
- $C$: Tek uzamsal akış için teorik üst sınır kapasite (bit/s), $B$: Kanal bant genişliği (Hz)
- $F_i, G_i$: Kaskat alıcı zincirindeki $i$. katın doğrusal gürültü faktörü ve güç kazancı (ilk kat olan Düşük Gürültülü Yükseltici — LNA — sistemin toplam gürültüsünü belirler!)

3. **VNA Empedans Uyumu, Enerji Verimliliği (PUE & $E_b$) ve SLA Erişilebilirliği:**
$$\text{VSWR} = \frac{1 + |S_{11}|}{1 - |S_{11}|}, \qquad \text{RL}_{\text{dB}} = -20\log_{10}|S_{11}|$$
$$\text{PUE} = \frac{P_{\text{tesis,toplam}}}{P_{\text{BT}}}, \qquad E_b = \frac{P}{R}\;(\text{J/bit}), \qquad T_{\text{kesinti}} = T_{\text{yıl}} \cdot (1 - A_{\text{SLA}})$$
- $|S_{11}|$: Gerilim yansıma katsayısı ($|\Gamma|$), $\text{RL}$: Geri dönüş kaybı (Return Loss, dB)
- $A_{\text{SLA}}$: Kesirli erişilebilirlik (ör. $0.99999$), $T_{\text{yıl}} = 525\,960\text{ dk}$ ($365.25\text{ gün}$)

#### 11.1.3 Çözümlü Sayısal Örnekler

**Örnek 11.1 — Üçlü Uçtan Uca Link Bütçesi ve Shannon Kapasitesi Karşılaştırması (5G NR vs Wi-Fi 7 vs LEO Uydu):**  
Aşağıdaki üç gerçekçi indirme (downlink) senaryosu için FSPL, alınan güç (veya $C/N_0$), SNR ve tek-akış (SISO) Shannon kapasitesini hesaplayıp karşılaştırınız:
- **(a) 5G NR (3.5 GHz Orta Bant):** $P_t = 46\text{ dBm}$ (40 W), $G_t = 18\text{ dBi}$, $L_t = 2\text{ dB}$ ($\text{EIRP} = 62\text{ dBm}$), $d = 1\text{ km}$, kentsel gölgeleme/yapı kaybı $L_{\text{ek}} = 25\text{ dB}$, $G_r = 0\text{ dBi}$, $\text{NF} = 7\text{ dB}$, $B = 100\text{ MHz}$.
- **(b) Wi-Fi 7 (6 GHz İç Mekan):** $\text{EIRP} = 23\text{ dBm}$ (200 mW Avrupa LPI sınırı), $d = 15\text{ m}$ ($0.015\text{ km}$), iki duvar geçiş kaybı $L_{\text{ek}} = 14\text{ dB}$, $G_r = 2\text{ dBi}$, $\text{NF} = 6\text{ dB}$, $B = 160\text{ MHz}$.
- **(c) LEO Starlink (12 GHz Ku-Bant):** $\text{EIRP} = 38\text{ dBW}$ ($68\text{ dBm}$), eğik mesafe $d = 600\text{ km}$, atmosfer/yağmur kaybı $L_{\text{ek}} = 2.5\text{ dB}$, yer terminali $G/T = 10\text{ dB/K}$, $B = 250\text{ MHz}$.

*Çözüm:*  
**(a) 5G NR (3.5 GHz, 1 km):**
$$\text{FSPL}_{5G} = 32.45 + 20\log_{10}(1) + 20\log_{10}(3500) = 32.45 + 0 + 70.88 = \mathbf{103.33\text{ dB}}$$
$$P_r = 62 - 103.33 - 25 + 0 = \mathbf{-66.33\text{ dBm}}$$
$$N = -174 + 10\log_{10}(10^8) + 7 = -174 + 80 + 7 = \mathbf{-87.00\text{ dBm}}$$
$$\text{SNR}_{5G} = -66.33 - (-87.00) = \mathbf{20.67\text{ dB}}\;(\text{doğrusal } 116.7)$$
$$C_{5G} = 100 \times \log_2(1 + 116.7) = \mathbf{687.8\text{ Mbps}}\;\text{(tek akış; 4}\times\text{4 MIMO ile pratikte 1.5–2+ Gbps)}$$

**(b) Wi-Fi 7 (6 GHz, 15 m, 2 duvar):**
$$\text{FSPL}_{\text{WF}} = 32.45 + 20\log_{10}(0.015) + 20\log_{10}(6000) = 32.45 - 36.48 + 75.56 = \mathbf{71.53\text{ dB}}$$
$$P_r = 23 - 71.53 - 14 + 2 = \mathbf{-60.53\text{ dBm}}$$
$$N = -174 + 10\log_{10}(1.6 \times 10^8) + 6 = -174 + 82.04 + 6 = \mathbf{-85.96\text{ dBm}}$$
$$\text{SNR}_{\text{WF}} = -60.53 - (-85.96) = \mathbf{25.43\text{ dB}}\;(\text{doğrusal } 348.9)$$
$$C_{\text{WF}} = 160 \times \log_2(1 + 348.9) = \mathbf{1352.0\text{ Mbps}}\;(\approx 1.35\text{ Gbps tek akış})$$

**(c) LEO Uydu (12 GHz Ku-Bant, 600 km):**
$$\text{FSPL}_{\text{LEO}} = 32.45 + 20\log_{10}(600) + 20\log_{10}(12\,000) = 32.45 + 55.56 + 81.58 = \mathbf{169.60\text{ dB}}$$
$$C/N_0 = 38 - 169.60 - 2.5 + 10 - (-228.6) = \mathbf{104.50\text{ dB-Hz}}$$
$$\text{SNR}_{\text{LEO}} = 104.50 - 10\log_{10}(2.5 \times 10^8) = 104.50 - 83.98 = \mathbf{20.52\text{ dB}}\;(\text{doğrusal } 112.7)$$
$$C_{\text{LEO}} = 250 \times \log_2(1 + 112.7) = \mathbf{1707.7\text{ Mbps}}\;\text{(tüm huzme Shannon sınırı; kodlama ve çoklu kullanıcı paylaşımıyla tek abone ~150–300 Mbps)}$$

| Sistem | Mesafe | Frekans / Bant | EIRP | FSPL | SNR | Tek-Akış Shannon $C$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **5G NR (FR1)** | 1 km | 3.5 GHz / 100 MHz | 62 dBm | 103.33 dB | 20.67 dB | **687.8 Mbps** |
| **Wi-Fi 7 (6 GHz)** | 15 m | 6 GHz / 160 MHz | 23 dBm | 71.53 dB | 25.43 dB | **1352.0 Mbps** |
| **LEO Uydu (Ku)** | 600 km | 12 GHz / 250 MHz | 68 dBm | 169.60 dB | 20.52 dB | **1707.7 Mbps** |

*Temel İçgörü:* Üç sistem arasında mesafe **40,000 kat** (15 m → 600 km) ve FSPL neredeyse **100 dB** (10 milyar kat güç oranı!) değişmesine rağmen, yüksek uydu EIRP'si, faz dizili yönlü anten ($G/T$) ve geniş bant genişliği sayesinde üç sistemin de alıcıda ulaştığı SNR yaklaşık 20–25 dB bandında dengelenir.

---

**Örnek 11.2 — Veri Merkezi PUE Tasarrufu, Bit Başına Enerji ($E_b$) ve SLA Kesinti Bütçesi:**  
(a) $P_{\text{BT}} = 10\text{ MW}$ bilişim yüküne sahip bir veri merkezi, soğutma modernizasyonuyla PUE değerini 2026 sektör ortalaması olan $1.52$'den hiper-ölçekli seviye olan $1.20$'ye düşürüyor. Yıllık (8760 saat) kurtarılan elektrik enerjisini (MWh) hesaplayınız.  
(b) Ortalama $1200\text{ W}$ tüketen ve $600\text{ Mbps}$ taşıyan bir 5G gNodeB ile $12\text{ W}$ tüketen bir 400 Gbps optik alıcı-vericinin bit başına enerjisini ($E_b$) karşılaştırınız.  
(c) %99.999 ("beş dokuz") SLA sözleşmesinin yıllık maksimum planlanmamış kesinti süresini bulunuz.

*Çözüm:*  
**(a)** Kurtarılan yıllık tesis enerjisi:
$$\Delta E_{\text{yıl}} = P_{\text{BT}} \cdot (\text{PUE}_{\text{eski}} - \text{PUE}_{\text{yeni}}) \cdot 8760 = 10\text{ MW} \times (1.52 - 1.20) \times 8760\text{ h} = \mathbf{28\,032\text{ MWh/yıl}}$$
*(Yaklaşık 8–9 bin hanenin yıllık elektrik tüketimine eşdeğer tasarruf!)*

**(b)** Bit başına enerji karşılaştırması:
$$E_{b,\text{5G}} = \frac{1200\text{ W}}{600 \times 10^6\text{ bit/s}} = 2.0 \times 10^{-6}\text{ J/bit} = \mathbf{2.00\,\mu\text{J/bit}}$$
$$E_{b,\text{400G-optik}} = \frac{12\text{ W}}{400 \times 10^9\text{ bit/s}} = 3.0 \times 10^{-11}\text{ J/bit} = \mathbf{30.0\text{ pJ/bit}}$$
Kablolu optik aktarım, bit başına enerjide kablosuz radyo erişiminden **~66,000 kat** daha verimlidir; bu yüzden modern ağ tasarımında veriyi mümkün olan en erken noktada fiber optiğe indirmek (fiber-deep) temel enerji kuralıdır.

**(c)** %99.999 SLA kesinti bütçesi ($T_{\text{yıl}} = 365.25 \times 24 \times 60 = 525\,960\text{ dk}$):
$$T_{\text{kesinti}} = 525\,960 \times (1 - 0.99999) = \mathbf{5.26\text{ dakika/yıl}}$$

#### 11.1.4 Kritik Tarihçe ve Standartlar

| Yıl | Dönüm Noktası / Standart | Önemi |
| :---: | :--- | :--- |
| **1948** | C. E. Shannon — *A Mathematical Theory of Communication* | Tüm link bütçelerinin nihai sınırı olan Shannon–Hartley kapasitesi |
| **1984** | Bennett & Brassard — BB84 Protokolü | Kuantum Anahtar Dağıtımının (QKD) teorik doğuşu |
| **1988–2002** | SNMPv1–v3, RFC 5424 (Syslog, 2009), RFC 7011 (IPFIX, 2013) | Klasik ağ izleme, günlükleme ve akış telemetrisi standartları |
| **2015–2018** | OpenConfig / gNMI, OpenTelemetry (2019), TLS 1.3 (RFC 8446) | Model güdümlü akış telemetrisi ve modern uçtan uca şifreleme |
| **Ağustos 2024** | NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA) | Dünyanın ilk nihai Kuantum Sonrası Kriptografi (PQC) standartları |
| **16 Ekim 2025** | BTK Türkiye 5G Yetkilendirme İhalesi | 700 MHz ve 3.5 GHz'de 400 MHz spektrum; 1 Nisan 2026 kademeli 5G başlangıcı |
| **2026** | Uptime Institute Küresel Veri Merkezi Raporu | Tesis ortalama PUE 1.52, kapasite ağırlıklı PUE 1.36 |

#### 11.1.5 Yaygın Yanlış Anlamalar

1. **"Kuantum sonrası kriptografi (PQC) için kuantum bilgisayara veya özel fiber donanıma ihtiyacımız var."**  
   *Gerçek:* Bu, **QKD** ile **PQC**'nin karıştırılmasıdır. NIST FIPS 203/204/205 (PQC) tamamen klasik bilgisayarlarda, telefonlarda ve mevcut İnternet'te yazılım güncellemesiyle çalışan kafes/özet tabanlı matematiksel algoritmalardır; özel kuantum donanım istemezler.
2. **"Daha yüksek anten kazancı (dBi) antene yeni enerji ekler / güç üretir."**  
   *Gerçek:* Anten pasif bir elemandır; enerji üretmez. Yüksek kazançlı anten (ör. uydu çanağı veya 5G hüzmeleme) aynı toplam RF gücünü her yöne saçmak yerine dar bir koniye odaklayarak o doğrultudaki güç yoğunluğunu artırır.
3. **"VNA'da $S_{11} = -20\text{ dB}$ kötü, $S_{11} = -2\text{ dB}$ iyidir."**  
   *Gerçek:* $S_{11}$ **yansıyan** gücü gösterir! $-20\text{ dB}$ yalnızca %1 gücün geri yansıdığını (%99'unun antenden yayıldığını, mükemmel $\text{VSWR} \approx 1.22$) gösterirken; $-2\text{ dB}$ gücün %63'ünün vericiye geri teptiğini (kötü empedans uyumu) ifade eder.
4. **"Bir ağda %99 erişilebilirlik (iki dokuz) çoğu iş için yeterlidir."**  
   *Gerçek:* %99 erişilebilirlik yılda **3.65 gün** (87.6 saat) tam kesinti demektir. Telekom çekirdeği ve finansal ağlar %99.999 (5.26 dk/yıl) gerektirir; her ek "dokuz", yedekli güç, çift fiber güzergâh ve otomatik RSTP/BGP/5GC failover maliyeti demektir.
5. **"İlk kat (LNA) yerine ikinci kata daha iyi yükseltici koymak alıcı gürültüsünü aynı oranda azaltır."**  
   *Gerçek:* Friis kaskat gürültü formülü ($F_{\text{toplam}} = F_1 + \frac{F_2 - 1}{G_1} + \dots$) gereği anten çıkışındaki ilk yükselticinin (LNA) gürültü faktörü ve kazancı, sonraki tüm katların gürültüsünü $G_1$ oranında bastırır; bu yüzden baz istasyonlarında LNA doğrudan kule tepesindeki antene entegre edilir.

---

### 11.2 Sahne Sahne Storyboard Önerisi (Bölüm 11)

#### Sahne 11.1: "Desibel Şelalesi: 5G, Wi-Fi 7 ve LEO Uydu Link Bütçesi" (55 sn)
- **Öğrenme Hedefi:** Vericiden alıcıya RF gücünün dB ölçeğinde nasıl yükselip düştüğünü (EIRP, FSPL, NF, SNR) ve Shannon kapasitesiyle bağlantısını üç farklı teknoloji üzerinde karşılaştırmalı kavramak.
- **Anlatı Özü (3–5 cümle):** İster odanızdaki Wi-Fi yönlendiricisi ister 600 kilometre tepedeki bir Starlink uydusu olsun, her kablosuz bağlantı aynı fiziksel sınavı geçer: link bütçesi. Sinyal verici antenden kazanımla çıkar, uzayda mesafe ve frekansın karesiyle devasa yol kaybına uğrar ve alıcıya termal gürültünün biraz üzerinde ulaşmaya çalışır. İlginç olan şu ki 15 metrelik Wi-Fi ile 600 kilometrelik uydu arasında 100 desibellik yol kaybı farkı olsa da, anten kazancı ve bant genişliği dengesi sayesinde ikisi de 20 desibelin üzerinde SNR ile gigabit sınıfı kapasiteye ulaşır.
- **Canvas 2D Görsel Animasyon Tarifi:** Sol–sağ ekseninde bir **"Desibel Şelale Grafiği (Waterfall Power Profile)"** çizilir. Y ekseni $+70\text{ dBm}$'den $-110\text{ dBm}$'e iner; en altta kırmızı kesikli **Termal Gürültü + NF Tabanı** (`-86 dBm`) uzanır. Ekranda üç renkli enerji çizgisi (Mor: 5G 3.5 GHz, Camgöbeği: Wi-Fi 7 6 GHz, Altın: LEO 12 GHz) soldan sağa adım adım ilerler: `PA Çıkışı → +Anten Kazancı (EIRP zirvesi) → -FSPL (keskin düşüş!) → -Duvar/Yağmur → +Alıcı Kazancı`. Her çizginin gürültü tabanıyla arasındaki dikey yeşil ok **SNR** olarak parlar ve sağda $C = B\log_2(1+\text{SNR})$ denklem overlay'iyle canlı kapasite göstergelerini (688 / 1352 / 1708 Mbps) doldurur.
- **Etkileşimli Laboratuvar / Mini Deney:** **"Evrensel Link Bütçesi & Shannon Tasarımcısı"** — Öğrenci ön ayar olarak `5G`, `Wi-Fi 7` veya `LEO Uydu` seçer; ardından mesafe, frekans, yağmur/duvar kaybı, LNA gürültü faktörü ve bant genişliği sürgüleriyle oynar. Sinyal çizgisi kırmızı gürültü tabanının altına indiğinde bağlantı kopar ("LINK DOWN") ve hangi parametreyi artırarak (daha büyük anten mi, daha dar bant mı?) bağlantıyı kurtaracağını deneyimler.

#### Sahne 11.2: "Ağın Sinir Sistemi: SNMP'den gNMI, OpenTelemetry ve Dijital İkize" (50 sn)
- **Öğrenme Hedefi:** Eski yoklama (polling) tabanlı SNMP'nin neden modern ağlarda yetersiz kaldığını ve gNMI akış telemetrisi, IPFIX, OpenTelemetry ile Ağ Dijital İkizinin rolünü kavramak.
- **Anlatı Özü (3–5 cümle):** Saniyede terabitler akan bir omurgada arızayı beş dakikada bir "iyi misin?" diye sorarak yakalayamazsınız; çünkü mikro-patlamalar milisaniyeler içinde gelip geçer. Modern ağlar SNMP yoklaması yerine gNMI akış telemetrisiyle durum verilerini sürekli akıtır, IPFIX ile akış haritasını çıkarır ve OpenTelemetry boru hattında uygulama izleriyle birleştirir. Tüm bu canlı verilerle beslenen Ağ Dijital İkizi ise bir fiber kesintisini veya yeni bir BGP kuralını gerçek müşterileri etkilemeden önce sanal ikizde test etmenizi sağlar.
- **Canvas 2D Görsel Animasyon Tarifi:** Üst şeritte (*Eski: SNMP Polling*), izleme sunucusundan yönlendiriciye her 5 saniyede bir yavaş gri soru işareti gider; aradaki 2. saniyede yönlendiricide kırmızı bir mikro-patlama ("DROP!") yanıp söner ama SNMP bunu hiç görmez. Alt şeritte (*Modern: gNMI Streaming + OTel*), yönlendiriciden saniyede 60 karelik pürüzsüz camgöbeği veri nehirleri (metrikler, IPFIX akışları, RFC 5424 syslog kıvılcımları) OpenTelemetry hunisine akar ve mikro-patlama anında yakalanır. Sağda yarı şeffaf holografik bir topoloji (**Ağ Dijital İkizi**) belirir; sanal bir makas ikizdeki bir fiberi keser, trafik yeniden yönlendirilir ve yeşil "SİMÜLASYON BAŞARILI — SLA %99.999 KORUNDU" damgası basılır.
- **Etkileşimli Laboratuvar / Mini Deney:** **"Polling vs Streaming Dedektifi"** — Öğrenci mikro-patlama süresini (10 ms – 2 s) ve SNMP sorgu aralığını ayarlar; iki zaman serisi grafiğinde SNMP'nin kaçırdığı paket düşüşlerini gNMI'nin nasıl yakaladığını karşılaştırır, ayrıca `traceroute` simülasyonunda TTL'i adım adım artırarak darboğaz atlamasını bulur.

#### Sahne 11.3: "Kuantum Çağına Kalkan: TLS 1.3, PKI, PQC (ML-KEM) ve QKD" (55 sn)
- **Öğrenme Hedefi:** TLS 1.3 ve PKI güven zincirinin işleyişini, kuantum bilgisayarların yarattığı tehdidi ve NIST PQC (FIPS 203–205) ile fiziksel QKD (BB84) arasındaki farkı netleştirmek.
- **Anlatı Özü (3–5 cümle):** Bugün İnternet'teki her güvenli oturum TLS 1.3 ve X.509 sertifika zinciriyle korunur; ancak gelecekteki güçlü bir kuantum bilgisayar, bugünden kaydedilen şifreli verileri Shor algoritmasıyla çözebilir. Bu yüzden NIST, 2024'te klasik bilgisayarlarda çalışan kafes tabanlı ML-KEM ve ML-DSA standartlarını devreye aldı. Fiziksel katmanda ise Kuantum Anahtar Dağıtımı (BB84), fotonların kuantum kopyalanamazlık ilkesiyle bir dinleyiciyi anında ifşa eder; ancak fiber kaybı yüzünden şimdilik birkaç yüz kilometreyle sınırlıdır.
- **Canvas 2D Görsel Animasyon Tarifi:** Ekran iki bölgeye ayrılır. Sol (*Klasik + PQC*): İstemci ve sunucu arasında X.509 sertifika zinciri doğrulanır, ardından klasik eliptik eğri anahtarına saldıran mor bir "Kuantum Shor Işını" eski kilidi kırar; kullanıcı "FIPS 203 ML-KEM" kalkanını açınca 3B dönen matematiksel kafes (lattice) ızgarası ışını geri sektirir. Sağ (*QKD — BB84*): Alice'ten Bob'a yatay/dikey (`+`) ve çapraz (`×`) polarizasyonlu fotonlar fiber borudan uçar. Ortaya kırmızı gözlü "Eve" dinleyicisi girip fotonları ölçtüğünde polarizasyonlar bozulur, Bob'un ekranındaki **QBER sayacı** `%2 → %25` fırlayarak kırmızı alarm (`QBER > %11 — ANAHTAR İPTAL!`) çalar.
- **Etkileşimli Laboratuvar / Mini Deney:** **"BB84 Foton Tabanı & Dinleyici Yakalama Oyunu"** — Öğrenci Bob rolünde rastgele `+` ve `×` polarizasyon filtreleri seçer, "Dinleyici (Eve) Aktif" anahtarını açıp kapatarak 20 fotonluk bir aktarımda QBER'in nasıl %0'dan ~%25'e sıçrayıp dinleyiciyi matematiksel kesinlikle ele verdiğini dener.

#### Sahne 11.4: "Bit Başına Joule: PUE, Yeşil Baz İstasyonları ve Spektrum Ekonomisi" (45 sn)
- **Öğrenme Hedefi:** Telekom altyapısının enerji ve karbon ayak izini ($E_b$, PUE), fiber vs kablosuz enerji farkını ve BTK/FCC spektrum regülasyonunun rolünü kavramak.
- **Anlatı Özü (3–5 cümle):** Gönderdiğiniz her gigabaytın gerçek bir termodinamik bedeli vardır. Bir 400G optik modül tek bir biti yalnızca 30 pikojoule enerjiyle taşırken, havaya yayın yapan bir 5G baz istasyonu bit başına bunun altmış bin katı enerji harcar; veri merkezlerinde ise elektriğin üçte biri sunucular yerine soğutmaya gidebilir. İşte bu yüzden modern mühendislik, 3GPP uyku modlarıyla boş baz istasyonlarını milisaniyelerde uykuya yatırır, sıvı soğutmayla PUE'yi 1.2'nin altına çeker ve BTK ile FCC gibi düzenleyiciler kıt spektrumu en verimli kullanacak kurallarla tahsis eder.
- **Canvas 2D Görsel Animasyon Tarifi:** Sol tarafta bir veri merkezi kesiti: 10 MW elektrik girişi iki kalın boruya ayrılır — mavi boru sunucu raflarına ($P_{\text{BT}}$), turuncu ısı borusu soğutma kulelerine gider; üstteki PUE göstergesi `1.52 → 1.20` inerken turuncu atık ısı borusu incelir ve yanındaki sayaç `+28,032 MWh/yıl tasarruf` yazar. Sağ tarafta logaritmik bir enerji ölçeği çubuğu: `400G Optik (30 pJ/bit)` minicik parlak nokta, `5G gNodeB (2 µJ/bit)` dev sütun; gece saat `03:00` olunca 5G kulesinin anten panelleri yumuşakça kararır (`3GPP Rel-18 Uyku Modu: -%45 güç`).
- **Etkileşimli Laboratuvar / Mini Deney:** **"Şebeke Karbon ve PUE Optimizatörü"** — Öğrenci bir operatörün 24 saatlik trafik eğrisi üzerinde baz istasyonu uyku modlarını, veri merkezi soğutma tipini (eski hava vs sıvı soğutma) ve yenilenebilir enerji payını değiştirerek yıllık MWh, ton $\text{CO}_2$ ve bit başına joule skorunu düşürür.

#### Sahne 11.5: "Saha Çantası: VNA, OTDR, Spektrum Analizörü ve Wireshark ile Arıza Avı" (55 sn)
- **Öğrenme Hedefi:** Katman-1'den Katman-7'ye gerçek saha ölçüm cihazlarının (OTDR, VNA, Spektrum Analizörü, BERT, Wireshark) hangi arızayı nasıl teşhis ettiğini somut olarak tanımak.
- **Anlatı Özü (3–5 cümle):** Ağ koptuğunda usta bir mühendis tahminde bulunmaz; OSI katmanları boyunca doğru ölçüm cihazını eline alır. Fiber yeraltında koptuysa OTDR geri saçılan lazer ışığıyla kopukluğu 14.3 kilometrede metre hassasiyetinde bulur; anten kablosu su aldıysa VNA'daki $S_{11}$ eğrisi yansıyan gücü hemen ele verir. Havada gizli bir parazit varsa Spektrum Analizörü frekans tepesini yakalar; fiziksel hat kusursuz ama uygulama yavaşsa Wireshark paket kaydındaki TCP yeniden iletimleri suçluyu saniyeler içinde işaret eder.
- **Canvas 2D Görsel Animasyon Tarifi:** 4 bölmeli gerçekçi bir mühendislik osiloskop/laboratuvar kokpiti: (1) **OTDR ekranı:** Düzgün aşağı eğimli yeşil Rayleigh çizgisi 14.3 km'de keskin dikey bir Fresnel piki yapıp gürültüye düşer (`KOPUKLUK: 14.32 km`). (2) **VNA ekranı:** 3.5 GHz'de derin bir vadi (`S11 = -22 dB`) gevşek konnektör simülasyonuyla `-4 dB`'ye yükselip kırmızı uyarı verir. (3) **BERT Göz Diyagramı:** Temiz açık yeşil "göz" gürültü artınca bulanıklaşıp kapanır. (4) **Wireshark şelalesi:** Akan paket satırları arasında siyah/kırmızı `[TCP Retransmission]` ve `[TCP ZeroWindow]` satırları otomatik vurgulanır.
- **Etkileşimli Laboratuvar / Mini Deney:** **"7 Katmanlı Arıza Avı (Troubleshooting Escape Room)"** — Öğrenciye 3 rastgele saha vakası verilir (ör. "5G sitesi hız düştü", "Veri merkezi yedeği yavaş", "Fiber link kalkmıyor"). Çantasındaki 5 araçtan (OTDR, VNA, Spektrum Analizörü, `traceroute`, Wireshark) en fazla 2 tanesini seçip ölçüm yaparak kök nedeni doğru OSI katmanıyla eşleştirir.

---

### 11.3 Kaynakça (Bölüm 11)

1. National Institute of Standards and Technology (NIST), **FIPS 203 (ML-KEM)**, **FIPS 204 (ML-DSA)** ve **FIPS 205 (SLH-DSA)** Post-Quantum Cryptography Standards (Yayım: 13 Ağustos 2024). URL: https://csrc.nist.gov/pubs/fips/203/final , https://csrc.nist.gov/pubs/fips/204/final , https://csrc.nist.gov/pubs/fips/205/final (Erişim tarihi: 16 Aralık 2026).
2. Bilgi Teknolojileri ve İletişim Kurumu (BTK), **5G Yetkilendirme İhalesi Duyuru ve Mevzuat Sayfası** (İhale: 16 Ekim 2025; 700 MHz ve 3.5 GHz bantları). URL: https://www.btk.gov.tr/ (Erişim tarihi: 16 Aralık 2026).
3. Uptime Institute, **Global Data Center Survey (2024–2026 PUE Bulguları)**. URL: https://uptimeinstitute.com/ (Erişim tarihi: 16 Aralık 2026).
4. IETF, **RFC 7011 — Specification of the IP Flow Information Export (IPFIX) Protocol**, Eylül 2013. URL: https://www.rfc-editor.org/info/rfc7011 (Erişim tarihi: 16 Aralık 2026).
5. IETF, **RFC 5424 — The Syslog Protocol**, Mart 2009. URL: https://www.rfc-editor.org/info/rfc5424 (Erişim tarihi: 16 Aralık 2026).
6. OpenConfig Working Group, **gNMI (gRPC Network Management Interface) ve YANG Veri Modelleri**. URL: https://www.openconfig.net/ (Erişim tarihi: 16 Aralık 2026).
7. Cloud Native Computing Foundation (CNCF), **OpenTelemetry Documentation**. URL: https://opentelemetry.io/docs/ (Erişim tarihi: 16 Aralık 2026).
8. Bennett, C. H. ve Brassard, G., "Quantum cryptography: Public key distribution and coin tossing", *Proceedings of IEEE International Conference on Computers, Systems and Signal Processing*, Bangalore, 1984 (yeniden basım *Theoretical Computer Science*, 560, 2014). URL: https://doi.org/10.1016/j.tcs.2014.05.025 (Erişim tarihi: 16 Aralık 2026).
9. ITU-R / ITU-T, **Radio Regulations & IMT-2020 / Spectrum Management Portal**. URL: https://www.itu.int/ (Erişim tarihi: 16 Aralık 2026).
10. Pozar, D. M., *Microwave Engineering* (4. Baskı), Wiley, 2011; Sklar, B., *Digital Communications: Fundamentals and Applications* (3. Baskı), Pearson, 2021. (S-parametreleri, VNA, Friis gürültü zinciri ve uydu link bütçesi temel referansları).

---

### 11.4 "Derinleşme" Paneli Notları (Bölüm 11)

Bir telekomünikasyon sistemini gerçekten "uçtan uca" mühendislik gözüyle okuyabilmek, fiziksel katmandaki elektromanyetik dalgalar ile bulut katmanındaki yazılım gözlemlenebilirliği arasındaki görünmez köprüyü kurmayı gerektirir. Çoğu zaman derslerde RF mühendisliği (link bütçesi, VNA, gürültü sıcaklığı) ile ağ mühendisliği (BGP, TCP, Wireshark, OpenTelemetry) ayrı dünyalar gibi öğretilir; oysa gerçek bir üretim arızasında bu iki dünya şiddetle çarpışır. Örneğin 3.5 GHz bir 5G kulesinin anten konnektörüne sızan mikroskobik nem, kule tepesinde VNA ile ölçülen $S_{11}$ geri dönüş kaybını $-20\text{ dB}$'den $-8\text{ dB}$'ye bozar ve **Pasif İntermodülasyon (PIM)** üretir. Bu fiziksel kusur, yukarı katmanlarda alıcı SNR'sini birkaç desibel düşürür; 5G NR uyarlamalı kodlamayı (AMC) 256-QAM'dan 16-QAM'a çeker; radyo kuyruğu uzadığı için paketlerin gidiş-dönüş süresi fırlar; en üstte ise müşterinin tarayıcısındaki Wireshark izinde TCP CUBIC'in sürekli yeniden iletim ve pencere daraltma döngüsüne girdiği görülür. Katmanlar arası nedenselliği görebilen mühendis, saatlerce sunucu yazılımını suçlamak yerine gNMI arayüz hataları ile RAN radyo KPI'larını ilişkilendirip beş dakikada arızanın Katman-1'de olduğunu teşhis eder.

Benzer bir disiplinler arası derinlik, modern **alıcı gürültü sıcaklığı ($T_{\text{sys}}$)** ve **$G/T$** kavramlarında yatar. Karasal mühendislikte genellikle $290\text{ K}$ referans sıcaklığı ve gürültü faktörü (NF) yeterliyken, uydu yer istasyonlarında anten gökyüzüne bakar. Açık gökyüzünün parlaklık sıcaklığı mikrodalga bantlarında yalnızca $20\text{–}50\text{ K}$ civarındadır (Dünya yüzeyi $290\text{ K}$ iken!). Bu yüzden uydu alıcısında sistem gürültü sıcaklığı $T_{\text{sys}} = T_{\text{anten}} + T_{\text{hat}} + T_{\text{LNA}}$ şeklinde doğrudan Kelvin cinsinden toplanır. LNA'nın önüne koyulan basit bir koaksiyel kablonun yalnızca $1\text{ dB}$'lik ekleme kaybı, sinyali $1\text{ dB}$ düşürmekle kalmaz, aynı zamanda oda sıcaklığındaki kablo kendi termal gürültüsünü $T_{\text{hat}} = 290(L - 1) \approx 75\text{ K}$ olarak sisteme enjekte ederek $G/T$'yi toplamda $2\text{ dB}$'den fazla çökertir. İşte bu nedenle uydu çanaklarının odağındaki **LNB (Low-Noise Block downconverter)** ve 5G aktif anten dizileri (AAU), LNA'yı anten elemanından milimetreler uzağa yerleştirir.

Güvenlik cephesinde ise 2024–2026 dönemi kriptografi tarihinin en büyük altyapı göçüne sahne olmaktadır. **NIST FIPS 203 (ML-KEM)** gibi kafes tabanlı algoritmaların şifreli anahtar ve imza boyutları, klasik X25519/ECDSA'nın birkaç on baytlık yapısına kıyasla kilobayt mertebesindedir (ör. ML-KEM-768 açık anahtarı 1184 bayt, şifreli metni 1088 bayttır). Bu artış, ilk bakışta önemsiz gibi görünse de **TLS 1.3 `ClientHello`** mesajının standart 1500 baytlık Ethernet MTU'sunu aşmasına, dolayısıyla el sıkışma sırasında TCP paket parçalanmasına veya QUIC'in ilk UDP paketlerindeki anti-amplifikasyon sınırına takılmasına yol açabilmektedir. Dolayısıyla kriptografik geçiş yalnızca matematikçilerin değil, doğrudan MTU, paket kaybı ve el sıkışma gecikmesini optimize eden ağ mühendislerinin problemidir. Bu süreçte **kripto-çeviklik (crypto-agility)** — algoritmaları donanım veya protokol mimarisini yıkmadan değiştirebilme yeteneği — tüm telekom çekirdekleri için zorunlu tasarım ölçütü olmuştur.

Son olarak, 2026 itibarıyla yapay zekâ eğitim kümelerinin ve 5G/6G şebekelerinin patlayan enerji talebi, telekom mühendisliğinde **Shannon sınırının yanına termodinamik verimlilik sınırını** yerleştirmiştir. Bir veri merkezinin PUE'sini 1.52'den 1.15'e çekmek tek başına yetmemekte; optik anahtarlamada **Eş-Paketli Optik (Co-Packaged Optics, CPO)** ile elektrik izlerini santimetrelerden milimetrelere indirerek 1.6 Tbps arayüzlerin bit başına piko-joule bütçesini korumak ve kablosuz tarafta **yapay zekâ destekli trafik tahminiyle** kullanılmayan 5G taşıyıcılarını mikrosaniye ölçeğinde derin uykuya almak yeni nesil EE mühendislerinin en kritik sorumluluğu haline gelmiştir. Sıfırdan Gigabit'e ve Terabit'e uzanan bu yolculukta gerçek ustalık; tek bir katmanı değil, fotondan pakete, antenden buluta tüm zinciri tek bir fiziksel sistem olarak yönetebilmektir.
