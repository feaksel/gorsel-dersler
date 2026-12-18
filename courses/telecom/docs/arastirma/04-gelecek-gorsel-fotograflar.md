# Sıfırdan Gigabit'e — Araştırma Paketi 04: Açılış, Yarının Ağı, Görsel Dil ve Tarihsel Görseller (Bölüm 0 + Bölüm 12 + Rehber + Fotoğraf Listesi)

> **Hedef kitle:** EE lisans öğrencileri ve telekom meraklıları · **Format:** Canvas 2D animasyonlu, seslendirmeli Türkçe web ansiklopedisi
> **Kapsam:** (A) Bölüm 0 "Bir Tıkın Anatomisi" + Bölüm 12 "Yarının Ağı" bilgi paketi · (B) Görsel dil ve animasyon storyboard rehberi · (C) Tarihsel görsel listesi (Wikimedia Commons)
> **Erişim / doğrulama tarihi:** 16 Aralık 2026
> **Bölüm haritası (önceki paketlerle uyumlu):** 1 Sinyalin Grameri · 2 Görünmeyen Kuvvet · 3 Analog Çağ · 4 Dijitalleşme · 5 Enformasyonun Fiziği · 6 Modülasyonun Sanatı · 7 Bakırın Sınırları · 8 Işığın Otoyolu · 9 Paketlerin Yükselişi · 10 Kablosuzun Büyüsü · 11 Uçtan Uca · 12 Yarının Ağı

## 0. Güvenilirlik etiketleri ve kullanım notu

Her iddia bir etiket taşır; seslendirme metnine hangi tonla girmesi gerektiğini bu etiket belirler.

| Etiket | Anlamı | Seslendirmede kullanım |
|---|---|---|
| ✔ | Bu oturumda, birincil/ikincil kaynaktan **doğrudan doğrulandı** (kaynak URL'si yanında) | Kesin ifade |
| ◆ | Yerleşik standart/ders kitabı bilgisi ya da **bu dosyada gösterilen hesap**; kaynak adı verilir | Kesin ifade, hesap gösterilebilir |
| ◇ | Duyuru, hedef, şirket iddiası ya da hızlı değişen durum | "…hedefliyor", "…duyurdu", tarih ver |
| ⚠ | Kaynaklar arasında çelişki var / doğrulanamadı | Metne **girmesin**; girecekse "yaklaşık" ve sözlü uyarı |

Önemli: Bu paket 16 Aralık 2026 itibarıyla yazılmıştır. 6G takvimi, direct-to-cell kısımları ve 1.6T Ethernet durumu **hızla eskiyen** bilgilerdir; her biri yanında tarih taşır. Hesaplar (◆) yuvarlatılmış; ondalık hassasiyeti ses metninde gösterme.

---

# A1. BÖLÜM 0 — "Bir Tıkın Anatomisi" (Açılış)

## A1.1 Fikir

Açılış tek bir soruyla başlar: **"Bir fotoğrafı 'Gönder'e bastığında, sen göz kırpmadan önce ne olur?"** Cevap, kitabın tamamının özeti olmalı: radyo → bakır/fiber → paket → yönlendirme → veri merkezi → geri dönüş. İzleyici daha hiçbir terimi bilmeden, 10 durakta bir fotoğrafın yolculuğunu görür; her durak sonraki bölümlerden birine "söz verir" (bkz. A1.6).

## A1.2 Yolculuğun 10 durağı

Senaryo: Telefondan 3 MB'lık bir fotoğraf, sosyal medya/mesajlaşma uygulamasıyla başka bir şehirdeki arkadaşa gönderiliyor. Alıcı da mobil.

| # | Durak | Ne olur (EE bakışı) | Bölüm sözü |
|---|---|---|---|
| 1 | **Piksel → bit** | Kamera sensörü (ADC) → JPEG/HEIC sıkıştırma → ~3 MB ≈ 24 Mbit | 4, 5 |
| 2 | **Uygulama/aktarım** | Dosya TLS ile şifrelenir, TCP/QUIC segmentlerine, ~1500 B'lık IP paketlerine bölünür (≈ 2000 paket) | 9 |
| 3 | **Radyo arayüzü** | Wi-Fi (OFDM, 2.4/5/6 GHz) ya da 5G NR (OFDM/OFDMA, mmWave dahil); bitler QAM sembollerine, sembol → dalga | 6, 10 |
| 4 | **Baz istasyonu / AP** | Anten dizisi (MIMO) sinyali alır; kanal kodu çözülür, MAC zamanlaması | 2, 10 |
| 5 | **Backhaul/fronthaul** | Baz istasyonu → toplama düğümü; çoğunlukla **fiber** (bazen mikrodalga) | 8 |
| 6 | **Mobil çekirdek (5GC)** | UPF (User Plane Function) paketi tünelden çıkarıp internete verir | 10, 11 |
| 7 | **Metro/omurga ve IX** | DWDM dalga boylarıyla şehirlerarası fiber; operatörler arası takas noktası (IXP) | 8, 9 |
| 8 | **Veri merkezi** | Servis sağlayıcının sunucusu alır, depolar, işler; 100/400/800G Ethernet kumaşı | 9, 12 |
| 9 | **CDN / önbellek** | Alıcıya yakın bir kenar düğümde önbelleğe alınır; coğrafi mesafe kısalır | 9, 11 |
| 10 | **Alıcı tarafı** | Ters yol: çekirdek → baz istasyonu → radyo → telefon → bit → piksel | hepsi |

Not: Mesajlaşma uygulamalarında fotoğraf genelde uçtan uca şifrelenmiş blob olarak sunucuya yüklenir, alıcı **indirir** (yani yol iki ayrı yükleme/indirme olur). Animasyon bunu iki "kuş bakışı" geçişle gösterebilir; seslendirme basitleştirebilir ama basitleştirdiğini söylemeli.

## A1.3 Sayısal ölçekler (hesaplar ◆)

**Fotoğraf boyutu.** Güncel telefon kameralarında bir JPEG/HEIC fotoğraf tipik olarak **birkaç MB**'tır; bu paket "≈ 3 MB" kabul eder (◆ didaktik varsayım, ölçüm değil). 3 MB × 8 = **24 Mbit** (ondalık MB).

**Aktarım süresi** (yalnızca bit/hız; protokol yükü, yeniden iletim, TLS el sıkışması hariç — ◆):

| Bağlantı | Hız | 24 Mbit için süre |
|---|---|---|
| Eski 3G-sınıfı gerçek hız | ~2 Mbit/s | 12 s |
| Orta 4G gerçek hız | ~10 Mbit/s | 2.4 s |
| İyi 5G/Wi-Fi gerçek hız | ~100 Mbit/s | 0.24 s |
| Gigabit fiber/Wi-Fi 6E iyi koşul | 1 Gbit/s | 24 ms |
| IMT-2020 5G **tepe** DL hedefi | 20 Gbit/s | 1.2 ms |

5G için **20 Gbit/s indirme / 10 Gbit/s yükleme tepe hızı** ITU-R IMT-2020 gereksinimidir (◆, ITU-R M.2410); bu bir *gereksinim/teorik tepe* değer, sahada tipik hız değildir. Animasyonda "tepe" ve "gerçek" iki çubuk olarak gösterilmeli; aradaki fark Bölüm 5 (Shannon) ve Bölüm 10 (link bütçesi) için kanca olur.

**Fiber kapasitesi (hesap ◆).** DWDM C-bandı ≈ 4.8 THz geniş; 400ZR kanal aralığı 75 GHz (OIF 400ZR IA) → 4800/75 = **64 kanal**; 64 × 400 Gbit/s = **25.6 Tbit/s tek fiber çifti yönünde** (tek bantta, ZR sınıfı pasif modüllerle; uzun mesafe sistemleri farklı verimde çalışır). 25.6 Tbit/s ÷ 24 Mbit = **≈ 1.07 milyon fotoğraf/saniye** — "bir ince cam telden saniyede bir milyon fotoğraf" sahnesi için kullanılabilir. Bu bir **hesaplamadır**, bir ürün özelliği iddiası değil; ekranda "yaklaşık" yaz.

**Veri merkezi anahtar kapasitesi.** Tek bir anahtar çipi 51.2 Tbit/s (Broadcom Tomahawk 5, 2022) ve 102.4 Tbit/s (Tomahawk 6, 2025 duyurusu) sınıfına çıktı (◇ üretici duyurusu; ürün sayfası: https://www.broadcom.com/products/ethernet-connectivity/switching/strataxgs/bcm78910-series, HEAD 200, 16.12.2026 — sayfa içeriğinin model eşleşmesi ayrıca doğrulanmalı).

## A1.4 Gecikme bütçesi

**İnsan algısı.** "Anlık" hissi için sınır yaklaşık **0.1 s (100 ms)**; 1 s'de akış kesilmeden düşünce akışı korunur; 10 s'de dikkat dağılır (Nielsen, *Response Times: The 3 Important Limits*; ✔ https://www.nngroup.com/articles/response-times-3-important-limits/ , HEAD 200, 16.12.2026; orijinal kaynaklar Miller 1968, Card ve ark. 1991).

**Işığın fiberdeki hızı (◆).** Fiber grup kırılma indisi n ≈ 1.468 → v ≈ c/n ≈ 2.04 × 10⁸ m/s → **≈ 4.9 µs/km**, yani **≈ 5 ms / 1000 km tek yön** (yaklaşık 10 ms gidiş-dönüş). Boşlukta aynı mesafe 3.34 ms. Gerçek kablo güzergâhları kuş uçuşundan uzundur; yani 5 ms/1000 km bir **alt sınır** hesabıdır.

**Bütçe sahnesi (didaktik örnek ◆ — ölçüm değil, her kutuya "tipik" yaz):**

| Bileşen | Örnek katkı | Gerekçe |
|---|---|---|
| Radyo (zamanlama, HARQ, kuyruk) | birkaç–on ms | 5G NR hedefi kullanıcı düzlemi ~4 ms (eMBB), 1 ms (URLLC) ◆ IMT-2020 |
| Backhaul + çekirdek | ~1–5 ms | birkaç yüz km fiber + yönlendirici |
| Omurga/IX | mesafeye bağlı: 5 ms/1000 km | ışık sınırı |
| Veri merkezi içi | < 1 ms | anahtar kumaşı |
| Uygulama işleme | değişken (10'larca ms) | TLS, kuyruk, disk |

Mesaj: **Fizik değişmez; mühendislik her kutuyu küçültür.** Işık sınırı ışık sınırıdır — CDN'in varoluş sebebi mesafeyi kısaltmaktır (durak 9). İstanbul–Frankfurt gibi somut güzergâh süreleri verme (güzergâh bilgisi doğrulanmadı ⚠); gerekirse "~1000 km → ~5 ms" ölçeğini kullan.

## A1.5 "Bir tık"ın arkasındaki 150 yıllık zincir

Her satır, ilgili bölümde ayrıntılanır. Tarihler yerleşik tarih kaynaklarına dayanır (◆); mevcut Bölüm 1–11 paketleriyle çelişirse onlara uy.

| Yıl | Olay | Zincirdeki halka | Bölüm |
|---|---|---|---|
| 1837–1844 | Morse telgrafı; 24 Mayıs 1844 Washington–Baltimore hattı | Bit'in atası: nokta/çizgi | 3 |
| 1876 | Bell telefon patenti (ABD 174.465, 7 Mart) | Sesi akıma çevirmek | 3 |
| 1865–1888 | Maxwell denklemleri (1865); Hertz deneyi (1887–88) | Dalganın varlığı | 2 |
| 1895–1901 | Marconi; 12 Aralık 1901 Atlantik ötesi "S" sinyali | Kablosuz | 3, 10 |
| 1947 | Transistör (Bell Labs, Aralık) | Anahtar ve kuvvetlendirici | 4 |
| 1948 | Shannon, *A Mathematical Theory of Communication* | Kapasite sınırı | 5 |
| 1957 / 1962 | Sputnik / Telstar 1 | Uzaydan röle | 10 |
| 1966 / 1970 | Kao–Hockham fiber önerisi / Corning ~20 dB/km | Işığın otoyolu | 8 |
| 1969 | ARPANET ilk bağlantılar (29 Ekim) | Paket anahtarlama | 9 |
| 1973 | Motorola/Cooper ilk el telefonu araması (3 Nisan); Metcalfe Ethernet notu (22 Mayıs) | Mobil ve yerel ağ | 9, 10 |
| 1983 | ARPANET TCP/IP geçişi (1 Ocak) | İnternetin dili | 9 |
| 1988 | TAT-8 ilk transatlantik fiber | Fiber kıtalar arası | 8 |
| 1991 | İlk GSM görüşmesi (Finlandiya) | Dijital hücresel | 10 |
| 2019 | İlk 5G ticari ağlar | Bugünün radyosu | 10 |

Bu sayıların tamamı için birincil kaynak taraması bu pakette yapılmamıştır (◆ genel bilgi); yayından önce içerik ekibi Bölüm 3/4/8/9 paketlerinin tarihçe tablolarıyla çapraz kontrol etmeli. 1876 → 2026 = **150 yıl**; açılış başlığı: "150 yılda, bir telgraf vuruşundan saniyede bir milyon fotoğrafa."

## A1.6 Açılış sahne planı (90 sn, 6 sahne)

1. **0–10 s · Karanlık, tek ışık.** Siyah-lacivert ekran, bir parmak "Gönder"e dokunur (yalnızca halka dalgası). Seslendirme: soru cümlesi.
2. **10–25 s · Piksel → bit.** Fotoğraf pikselleri 24 Mbit'lik bir bit nehrine dönüşür; sayaç "24.000.000 bit".
3. **25–45 s · Havadan.** Telefondan baz istasyonuna dalgalar; OFDM alt taşıyıcıları (cyan çubuklar) kısa süre görünür.
4. **45–65 s · Camın içinden.** Kamera dikey inip fibere girer; dalga boyları renkli şeritler; "tek lif = 25.6 Tbit/s (hesap)".
5. **65–80 s · Yoğun harita.** Dünya haritası, şehirler arası fiber ve 5 ms/1000 km "ışık halkaları".
6. **80–90 s · Zincir.** Alt şeritte 1876 → 2026 zaman çizgisi; başlık: **"Sıfırdan Gigabit'e."**

Çizim: Fotoğraf yerine **ürettiğimiz yapay bir görsel** (gradyan + çizgiler) kullan; kişi içeren stok foto yok (gizlilik + lisans).

---

# A2. BÖLÜM 12 — "Yarının Ağı"

## 12.1 Bugünün ölçeği (2026 sonu)

### 12.1.1 Ethernet: 800G'den 1.6T'ye

- **IEEE 802.3df-2024** 400 ve 800 Gb/s Ethernet'i tanımlar; 2024'te onaylandı (✔ proje sayfası HEAD 200: https://standards.ieee.org/ieee/802.3df/10750/ , 16.12.2026). 800GbE tipik olarak **8 × 100G şerit** kullanır.
- **IEEE 802.3dj** (200G/şerit; 200G, 400G, 800G ve **1.6 Tb/s** Ethernet, 8 × 200G): IEEE SA Standartlar Kurulu'nun **9 Aralık 2026**'da IEEE Std 802.3dj-2026 olarak onayladığı bildirilmektedir (✔ iki haber kaynağı: https://www.techrepublic.com/article/news-ieee-1-6-tbps-ethernet-standard/ ve https://techblog.comsoc.org/2026/12/12/what-the-ieee-802-3dj-standard-and-1-6tbe-mean-for-high-speed-lans-and-infiniband/ , HEAD 200, 16.12.2026). Ancak bu **yedi gün öncesine ait** bir haberdir; yayın öncesi IEEE'nin kendi duyurusuyla teyit edilmeli. Standart onaylanmadan önce üreticiler 1.6T uyumlu silikon/anahtar satmıştı (✔ aynı kaynak).
- **Şerit hızı evrimi (◆):** 10G → 25G → 50G → 100G → 200G/şerit; her adımda NRZ → **PAM4** (2 bit/sembol), şimdi 200G'de daha yüksek baud/ileri FEC. Fizik: Bölüm 5 (Shannon) + Bölüm 6 (modülasyon) + Bölüm 7 (bakır kayıp). Bakır kablonun (DAC) erişimi hızla 1–2 m'ye düşer → raf içi kısa, raflar arası fiber/optik.
- **Anahtar silikonu (◇):** 51.2 Tb/s (2022) → 102.4 Tb/s (2025 duyurusu), yani her ~3 yılda 2×.

### 12.1.2 Uzun mesafe ve veri merkezi arası: coherent optik

- **Coherent algılama (◆):** Faz ve polarizasyonu taşıyan, **çift polarizasyon (DP) QPSK/16QAM/64QAM**; alıcı yerel osilatör (LO) ile karıştırır, dört kanal ADC'ler, **DSP**: renk dağılımı (CD) telafisi → saat geri kazanımı → polarizasyon ayrımı (2×2 MIMO) → taşıyıcı frekans/faz kurtarma → karar → **soft-decision FEC**. İşte "telekomun DSP'si": Bölüm 1, 4, 6'nın hepsi tek çipte.
- **400ZR (◆):** OIF Implementation Agreement; ~400G, DP-16QAM, ~60 GBd, 75 GHz kanal, **DCI** (veri merkezi arası ~80–120 km, yükseltilmiş tek aralık), **QSFP-DD / OSFP takılabilir** modül. Ana fikir: *coherent optiği takılabilir modüle sığdırmak* → yönlendirici/anahtar doğrudan DWDM konuşur.
- **ZR+ / OpenZR+ (◆):** ZR'ın daha güçlü FEC (oFEC) ve çok oranlı (100–400G) varyantları; daha uzun erişim (yüzlerce km, bölgesel). ZR ile ZR+ **aynı şey değildir**; ZR tek-aralık DCI'ya, ZR+ daha uzun mesafeye optimize edilmiştir.
- **800ZR (✔):** OIF **800ZR Implementation Agreement (OIF-800ZR-01.0)**, Ekim 2024'te yayımlandı; tek aralık yükseltilmiş DWDM DCI bağlantıları için, Ethernet istemci eşleme, çerçeve, FEC, modülasyon ve optik özellikleri tanımlar (https://oiforum.com/wp-content/uploads/OIF-800ZR-01.0.pdf , HEAD 200; basın: https://www.businesswire.com/news/home/20241030270894/en , 16.12.2026).
- **Tek dalga boyunda 1.6 Tb/s (◇):** Ciena vb. üreticiler 2024'ten itibaren 1.6 Tb/s/λ sınıfı coherent motorlar duyurdu; şirket duyurusu olarak belirt, model adı/tarih ayrıca doğrulanmalı (⚠ bu oturumda doğrulanmadı).
- **Denizaltı kablolar (◇):** Uzaysal çoklama (SDM) ile **birkaç düzine fiber çifti**; "yüzlerce Tb/s" toplam kapasite sınıfı (Facebook/Microsoft MAREA, Google Dunant gibi sistemlerin duyuruları). Kesin sayıyı (Tb/s, çift sayısı) ses metnine koymadan önce operatör basın bültenlerinden doğrula (⚠).

### 12.1.3 Veri merkezi ölçeği

- Hiper-ölçekli veri merkezi: **on–yüz MW** sınıfı güç; yapay zekâ kümeleri için raf yoğunluğu ve ağ talebi (GPU'lar arası "scale-up/scale-out" ağları) önemli hâle geldi (◇ genel durum; sayısal iddia vermiyoruz). Ağ bakışı: Clos/leaf-spine, ECMP, RoCE/InfiniBand, **kuyruk ve tıkanıklık yönetimi** (Bölüm 9–11'e geri bağlantı).
- Ölçek bilincini veren tek sağlam sayı: **bir anahtar çipi 100 Tb/s sınıfında** (◇ yukarıda). "Bir çip, 1990'lardaki tüm internet omurgasından fazla bant genişliğini anahtarlar" tarzı karşılaştırmalar **kullanma** (doğrulanmamış, ⚠).
- Enerji: Veri merkezi enerjisinde optik/elektrik arayüzün payı büyür; **CPO (Co-Packaged Optics)** ve **LPO (Linear Pluggable Optics)** enerji/bit düşürmeyi hedefler (◇ endüstri yönü).

## 12.2 5G-Advanced (3GPP Release 18, 19, 20)

Zaman çizgisi ve kaynaklar:

- **Release 18 = 5G-Advanced'ın ilk sürümü** (2024'te donduruldu, ◆). 3GPP sürüm sayfası: https://www.3gpp.org/specifications-technologies/releases/release-18 (✔ HEAD 200).
- **Release 19:** 2025'te tamamlanan ikinci 5G-Advanced sürümü (◆).
- **Release 20:** Hem son 5G-Advanced geliştirmeleri hem de **6G çalışma (study)** programı; 6G'nin normatif çalışması bir sonraki sürümde (✔ https://www.3gpp.org/news-events/3gpp-news/sa-rel20 , HEAD 200; Qualcomm özeti: https://www.qualcomm.com/news/onq/2025/06/3gpp-release-20-completing-5g-advanced-evolution-preparing-for-global-6g-standardization , 16.12.2026).

Temel konular (◆, yerleşik 3GPP gündemi):

1. **Yapay zekâ/ML hava arayüzü:** CSI geri bildirimi sıkıştırma (autoencoder), ışın yönetimi tahmini, konumlandırma doğruluğu. Sinyal işlemeyi "öğrenilmiş alıcı"ya taşıma — Bölüm 6'nın "karar masası" fikrinin evrimi. Standartlaşma yaklaşımı: modelin kendisi değil, **arayüz ve yaşam döngüsü (eğitim/çıkarım/izleme)**.
2. **RedCap / eRedCap (Reduced Capability):** Release 17'de IoT/giyilebilir için sadeleştirilmiş 5G (FR1'de 20 MHz bant, azaltılmış anten/MIMO); Release 18'de **eRedCap** daha da düşük karmaşıklık (≈ 5 MHz, çok daha düşük hız). Mesaj: 5G sadece "hızlı" değil, **ölçeklenebilir**: kapasiteyi aşağı çekmek de mühendislik.
3. **NTN (Non-Terrestrial Networks):** Release 17'de uydu erişimi ilk kez 5G NR'ye dahil; 18/19'da kapsam, mobilite, Ka-bandı ve yeniden üretici (regenerative) yük gibi geliştirmeler (◆). Doğrudan telefon–uydu bağlantısı için standart zemin (12.4).
4. **Diğer:** Enerji tasarrufu, XR/oyun trafiği için hizmet kalitesi, L1/L2 tetiklemeli mobilite, aşağı-yukarı bağlantı iyileştirmeleri, ISAC için kanal modelleri (6G'ye köprü).

Seslendirme ilkesi: "5G'nin bittiği yer 6G değil; 5G-Advanced ile 6G **aynı 3GPP yolunun** iki ucu."

## 12.3 6G vizyonu

### 12.3.1 Çerçeve: ITU-R IMT-2030 (✔)

- **Tavsiye ITU-R M.2160-0 (Kasım 2023):** "Framework and overall objectives of the future development of IMT for 2030 and beyond" (✔ https://www.itu.int/dms_pubrec/itu-r/rec/m/R-REC-M.2160-0-202311-I!!PDF-E.pdf , HEAD 200, 16.12.2026).
- **Altı kullanım senaryosu (◆ M.2160):** (1) Sürükleyici iletişim, (2) Hiper güvenilir ve düşük gecikmeli iletişim (HRLLC), (3) Masif iletişim, (4) Her yerde bağlantı (ubiquitous), (5) **Yapay zekâ ve iletişim**, (6) **Bütünleşik algılama ve iletişim (ISAC)**.
- **Yetenekler:** 15 yetenek (◆); IMT-2020'nin dokuzunun geliştirilmişi + coverage, sustainability, interoperability, positioning, sensing, AI ve security/resilience gibi yeniler. **Tepe veri hızı için örnek değerler 50, 100, 200 Gbit/s** (✔ ITU metni: "ideal koşullarda cihaz başına azami hız"; bunlar **örnek**, sabit hedef değil). Gecikme ve diğer sayısal hedefler için **M.2160 tablosuna doğrudan bak** (0.1–1 ms gibi rakamlar bu oturumda doğrulanmadı ⚠). Not: Asgari teknik performans gereksinimleri ayrı bir ITU-R sürecinde geliştirilmektedir (✔ ComSoc özeti: https://techblog.comsoc.org/2024/07/06/itu-r-imt-2030-6g-backgrounder-and-envisioned-capabilities/).

### 12.3.2 Takvim (⚠ kaynaklar kısmen çelişkili)

- **3GPP Release 20:** 6G çalışma (study) sürümü; çalışma grupları için ~21 ay (✔ 3GPP/Qualcomm özetleri).
- **Release 21:** İlk **normatif 6G şartnameleri** ve IMT-2030 gönderimi beklenir (✔). Kesin donma tarihleri kaynaklar arasında **farklı**: bir kaynak ASN.1 donmasını 2029 başı gösterirken bir 3GPP bülteni işlevsel donmayı Aralık 2028'e yerleştiriyor (⚠ → 3GPP çalışma planına bak; metinde "2028–2029 civarı" de, kesin ay yazma).
- **ITU tarafı:** Teknoloji önerileri ~2029 başı (✔ ITU takvimi, arama özeti).
- **Ticari 6G:** "2030 civarı" yaygın hedef (◇).
- **WRC-27 gündem 1.7 (◆):** IMT için aday bantlar ~4.4–4.8 GHz, 7.125–8.4 GHz, 14.8–15.35 GHz (orta bant/"upper mid-band"). Kesin aralıkları ITU WRC-27 gündemiyle çapraz kontrol et (⚠ bu oturumda doğrulanmadı).

### 12.3.3 Teknoloji sütunları (◆ literatür)

1. **Sub-THz / THz (100–300 GHz) — büyük bant, zor fizik.** Aşağıdaki serbest uzay kaybı (FSPL = 20·log₁₀(4πdf/c); d = 1 m) hesabı (◆, bu dosyada türetildi):

   | Frekans | 1 m'de FSPL | Fark (28 GHz'e göre) |
   |---|---|---|
   | 28 GHz | ≈ 61.4 dB | — |
   | 140 GHz | ≈ 75.4 dB | +14 dB |
   | 300 GHz | ≈ 82.0 dB | +20.6 dB |

   Fark 20·log₁₀(f₂/f₁)'den gelir. Telafi: dalga boyu küçüldükçe **aynı fiziksel boyuta daha çok anten elemanı** sığar → yüksek dizi kazancı (Bölüm 2 Friis + Bölüm 10 link bütçesi). Ayrıca moleküler soğurma (O₂ ~60 GHz, H₂O ~183 GHz hatları), yağmur, engellenme; güç yükselteç verimi ve faz gürültüsü kötüleşir; ADC/DAC güç tüketimi bant genişliğiyle artar. **Mesaj:** THz "ileri" değil, **kısa menzilli ve yönlü** bir araçtır.
2. **Shannon üstüne hesap (◆):** 10 GHz kanal, 20 dB SNR → C = B·log₂(1+SNR) = 10×10⁹ × log₂(101) ≈ **66.6 Gbit/s** (tek akış, tek alıcı). Daha fazlası için MIMO ile paralel akışlar. "200 Gbit/s tepe" = geniş bant × çok akış × yüksek SNR, ancak ideal koşulda.
3. **RIS (Reconfigurable Intelligent Surfaces):** Pasif, ayarlanabilir yüzey; yansıyan dalgayı yönlendirir; engellenmeyi aşar. Araştırma ve ETSI ISG RIS çalışmaları (◆); ticari yaygınlık henüz belirsiz (◇). Fiziksel gerçek: **ayna gibi değil, faz kaydıran eleman dizisi**.
4. **ISAC:** Aynı dalga biçimi/donanım hem haberleşme hem radar/algılama (konum, hız, ortam haritalama). Ses dalgası–radar–sönüm iç içe; Bölüm 2 (EM) ve Bölüm 1 (korelasyon) bağlantısı. İki hedef **çelişir** (iyi iletişim dalga biçimi ≠ iyi radar dalga biçimi) → tasarım ödünleşimi.
5. **AI-native hava arayüzü:** 5G-A'da AI "eklenti"; 6G'de başlangıçtan **veri-güdümlü fiziksel katman**, öğrenilmiş kodlayıcı/alıcı, orkestrasyon. Tehlike: genelleme, açıklanabilirlik, enerji maliyeti.
6. **NTN ve ultra-HAPS:** LEO uyduları + yüksek irtifa platformları (HAPS) terrestrial ağla tek mimaride; "her yerde bağlantı" (ubiquitous connectivity) senaryosunun omurgası (12.4).
7. **Enerji ve sürdürülebilirlik:** IMT-2030'da sürdürülebilirlik **ayrı bir yetenek** (✔ M.2160). Kural: her nesil tepe hızı artırırken **bit başına enerjiyi** düşürmek zorunda; aksi hâlde ağ enerjisi taşar. Sleep modları, ağ yapılandırması, verimli güç yükselteçler.
8. **Güvenlik:** Post-kuantum geçiş (12.5), AI modelinin kendisi saldırı yüzeyi.

**Yaygın yanlış anlama:** "6G = 1 Tbit/s telefon." Hayır: tepe hız ideal koşul yetenek *listesinden bir madde*; ITU değerleri 50–200 Gbit/s örnekleridir ve birçok senaryoda öncelik gecikme, güvenilirlik, algılama, kapsama, enerji, AI'dir.

## 12.4 Uydudan doğrudan cep telefonuna (D2C / D2D)

### 12.4.1 Neden zor? (◆ fizik)

- **Serbest uzay kaybı (hesap ◆):** LEO ~550 km, f = 2 GHz → FSPL ≈ **153 dB** (20·log₁₀(4π·550 000·2×10⁹/3×10⁸) ≈ 153.3 dB). Telefon tarafı EIRP ~23 dBm sınıfı ve küçük anten → uydu tarafında **çok büyük anten dizisi** gerekir.
- **Doppler:** LEO hızı ~7.6 km/s; 2 GHz'de en kötü durumda **~50 kHz mertebesinde** Doppler kayması (hesap f·v/c ≈ 51 kHz, ufukta radyal bileşen azalır; ◆). Standart NTN çözümleri: uydu efemeris + GNSS tabanlı ön-telafi (Release 17).
- **Gecikme:** 550 km düşey ≈ 1.8 ms tek yön (≈ 3.7 ms gidiş-dönüş yalnızca uydu bacağı; ◆ hesap).
- **Spektrum ve ülke düzenlemesi:** Operatör bantları ve uydu bantları ayrı düzenlenir; MSS (mobil uydu hizmeti) bantları kullanımı ve sınır-ötesi etki kritik (◇).

### 12.4.2 AST SpaceMobile (◇ şirket + haberler)

- **BlueWalker 3** deney uydusu (2022) ~64 m² (693 ft²) anten dizisiyle; 2023'te standart bir telefonla uydu üzerinden ilk sesli arama (◆ şirket duyurusu; bu oturumda ayrıca doğrulanmadı).
- **BlueBird** uyduları: 2026 Ağustos başı itibarıyla **13 BlueBird** fırlatıldı (✔ https://gcn.com/ast-spacemobile-bluebird-satellites-orbit/20491/ ; HEAD 200; ayrıca https://aiaa.org/2026/06/17/spacex-launches-first-block-2-bluebird-satellites-for-ast-spacemobile/ — bot koruması nedeniyle HEAD 403, tarayıcıda açılır). **BlueBird 7**, Nisan 2026'da New Glenn fırlatıcısı yanlış yörüngeye bıraktığı için kaybedildi (✔ arama özeti). Sürekli kapsama için **~45–60 uydu** gerektiği, hedef tarihin 2027 başına kaydığı bildirilmektedir (✔ arama özeti, ◇ şirket beyanı).
- Servis: AT&T ve Verizon ile ilk beta; başta **kesintili** kapsama (✔ arama özeti).
- Mühendislik fikri: **Ağ operatörünün spektrumunu ve telefonu değiştirmeden**, çok büyük faz dizili anten (phased array) ile "uzayda baz istasyonu".

### 12.4.3 Starlink Direct to Cell → "Starlink Mobile" (◇)

- İlk metin mesajları Ocak 2024 fırlatmalarıyla başladı (◆ SpaceX duyurusu; bu oturumda ayrıca doğrulanmadı).
- **T-Mobile T-Satellite**: Temmuz 2025'te ticari başladı; V1 uyduları üzerinde; aylık 10 USD eklenti veya üst planlara dahil (✔ arama özeti: https://5gstore.com/blog/2026/03/07/t-mobile-tsatellite-starlink-v2/ — bu kaynağın doğruluğu ikincil, ◇).
- **Mart 2026 MWC:** SpaceX hizmeti **Starlink Mobile** olarak yeniden adlandırdı; **V2** uydu kuşağı planı: ~100× veri yoğunluğu, kullanıcı başına ~150 Mbit/s'a varan hedef (✔ https://www.fierce-network.com/wireless/mwc-starlink-mobile-unveils-plans-v2-satellites-and-more — bot koruması HEAD 403, tarayıcıda açılır; **şirket hedefleri**, ölçülmüş sonuç değil ◇). V2 için 2027 takvimi ve FCC onayı tarihi kaynaklar arasında farklı (⚠).
- Telefon tarafı: standart telefon + yazılım/modem uyumu; Release 17 NTN ile **standartlaşma** yönü.

**Seslendirme ilkesi:** İki yaklaşım (az sayıda dev anten vs çok sayıda küçük uydu) da "serbest uzay kaybı + telefon EIRP" kısıtının farklı çözümleridir. Hızı tek rakamla söyleme; "mesaj/ses/veri" hizmet katmanlarını ayır.

## 12.5 Kuantum iletişim

### 12.5.1 Neden kuantum? İki ayrı hikâye (◆)

1. **Kuantum anahtar dağıtımı (QKD):** Fizik yasasına dayalı anahtar paylaşımı; **bilgi-kuramsal güvenlik** (hesaplama gücünden bağımsız), ama iletim kanalı ve cihaz kusurları (yan kanallar) hâlâ saldırı yüzeyi.
2. **Post-kuantum kriptografi (PQC):** Kuantum bilgisayar (Shor algoritması, 1994) RSA/ECC'yi kırdığında klasik ağlarda çalışacak yeni matematiksel problemler (kafes tabanlı vb.). **Bugünün ağında geçişi gereken şey budur**; QKD değil.

### 12.5.2 QKD / BB84 (◆)

- **BB84 (Bennett & Brassard, 1984):** Gönderici fotonu rastgele bir **bazda** (örn. rektilineer/diyagonal) kodlar; alıcı rastgele bir baz seçip ölçer; sonra bazlar klasik kanaldan açıklanır; **uyuşan bazlar** → ham anahtar. Dinleyici (Eve) bazı bilmediği için ölçerken durumu bozar → **kuantum bit hata oranı (QBER)** artar; hata oranı eşik üstündeyse anahtar atılır. Ardından hata düzeltme + gizlilik güçlendirme (privacy amplification). Temel dayanak: **No-cloning teoremi** (Wootters–Zurek, 1982).
- **E91 / dolaşıklık tabanlı (Ekert, 1991):** Dolaşık foton çiftlerinin korelasyonları; **Bell eşitsizliği ihlali** güvenliğin testi.
- **Pratik sınır:** Fiber kaybı ≈ 0.2 dB/km → 100 km'de 20 dB (foton başına geçirgenlik %1). Klasik kuvvetlendirici kuantum durumunu **klonlayamaz** (no-cloning) → yükselteç yok. Pure-loss kanalın anahtar kapasite üst sınırı (PLOB sınırı, Pirandola ve ark. 2017): R ≤ −log₂(1−η) ≈ 1.44·η (η geçirgenlik). Yani **mesafe arttıkça üstel düşüş**.
- **Rekorlar (◆ literatür):** Twin-field QKD fiberde yaklaşık **1000 km** (Liu ve ark., *PRL*, 2023; çok düşük anahtar hızı); uydu üzerinden **Micius** (2016 fırlatma; 2017'de ~1200 km dolaşıklık dağıtımı, Yin ve ark., *Science*). Sayıları yayımlamadan önce orijinal makalelerden teyit et (⚠ bu oturumda doğrulanmadı).

### 12.5.3 Dolaşıklık, kuantum tekrarlayıcılar, kuantum internet (◆)

- **Kuantum tekrarlayıcı (Briegel–Dür–Cirac–Zoller, 1998):** Mesafeyi küçük **bağlantılara** böler; her bağlantıda dolaşıklık üretir, **dolaşıklık takası (entanglement swapping)** ve **arıtma (purification)** ile uç uca dolaşıklık kurar. Kuantum belleği ve yüksek doğruluklu kapılar gerekir — **asıl zorluk**.
- **Kuantum internet vizyonu (Wehner, Elkouss, Hanson, *Science*, 2018):** Altı gelişim aşaması: güvenilir düğümler → hazırla-ve-ölç ağı → dolaşıklık dağıtımı → kuantum bellek → hata-toleranslı → kuantum hesaplama ağı. Delft'te 2021'de **üç düğümlü** deneysel ağ gösterildi (Pompili ve ark., *Science*, 2021; ◆).
- **Zorluklar:** Dekoherans, kuantum bellek ömrü, foton–madde arayüzü, dönüşüm (telekom 1550 nm ↔ madde geçişleri), kalibrasyon ve ölçeklenebilir kontrol, standartlaşma. **Ticari, yaygın "kuantum internet" yok**; 2026'da hâlâ araştırma/prototip (◇).
- **QKD vs PQC politikası:** ABD NSA ve birçok Avrupa güvenlik kurumu, genel amaçlı için QKD yerine **PQC**'yi tercih ettiklerini açıkladı (◆ NSA/ANSSI/BSI/NCSC açıklamaları; metne alırsan kaynağı ayrı doğrula ⚠).

### 12.5.4 PQC — NIST standartları (✔)

- **Ağustos 2024:** NIST ilk üç PQC standardını yayımladı (✔ https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards , HEAD 200):
  - **FIPS 203 — ML-KEM** (anahtar kapsülleme; CRYSTALS-Kyber'den): https://csrc.nist.gov/pubs/fips/203/final (✔ HEAD 200)
  - **FIPS 204 — ML-DSA** (dijital imza; CRYSTALS-Dilithium'dan): https://csrc.nist.gov/pubs/fips/204/final (✔ HEAD 200)
  - **FIPS 205 — SLH-DSA** (durumsuz hash tabanlı imza; SPHINCS+'tan): https://csrc.nist.gov/pubs/fips/205/final (✔ HEAD 200)
- Devamı (◆, doğrulama önerilir ⚠): FN-DSA (Falcon) için FIPS 206 taslağı; HQC'nin 2025'te yedek KEM olarak seçilmesi; NIST'in RSA/ECC'yi 2030 civarı kullanımdan kaldırma, 2035'te yasaklama yönündeki geçiş planı taslağı (NIST IR 8547).
- **"Şimdi topla, sonra çöz" (harvest now, decrypt later):** Bugün kaydedilen şifreli trafik gelecekte çözülebilir → uzun ömürlü gizli veriler için **hibrit** (klasik + PQC) anahtar anlaşması şimdiden gerekli (◆). TLS'te X25519 + ML-KEM hibrit grupları büyük tarayıcılarda kullanıma girdi (◆ 2024–2025; sürüm/tarih ayrıca doğrula ⚠).
- **Ağ mühendisliği etkisi (◆):** ML-KEM açık anahtarı/şifreli metni **~1 KB mertebesinde** (ML-KEM-768 için 1184 B / 1088 B — FIPS 203 tablolarında gör), ML-DSA imzaları birkaç KB → TLS el sıkışması paketleri büyür, MTU/parçalama, UDP tabanlı protokoller (DNSSEC, QUIC) etkilenir. **Bölüm 9 ile köprü:** paket boyutu bir "kuantum sorunu" olarak geri döner.

## 12.6 Sonuç — 10 evrensel ilke

(Bölüm 12'nin kapanış sahnesi; her ilke ≤ 8 saniyelik tek bir görsel ve tek cümle. Tamamı ◆.)

1. **Her bilgi bir fiziksel şeydir.** Bit, bir dalga, bir foton, bir gerilimdir; fiziği bilmeden bit anlaşılmaz. (Bölüm 2, 5)
2. **Kapasite sınırlıdır: C = B·log₂(1+SNR).** Tüm tasarım bu sınırı kovalamak ve ödünleşimleri (bant, güç, karmaşıklık) yönetmektir. (Bölüm 5, 6)
3. **Örnekleme ve niceleme bilgiyi sayıya çevirir; Nyquist'e uy.** (Bölüm 4)
4. **Frekans uzayı doğal dildir.** Fourier ile sistem, gürültü ve kanal sade görünür. (Bölüm 1)
5. **Gürültü ve bozulma eksik değil, kaçınılmazdır; kod ve eşitleme onları yönetir.** Kayıp, dağılım, çapraz karışma ve termal gürültü her ortamın karakteridir. (Bölüm 7, 8)
6. **Çoklama (zaman/frekans/dalga boyu/uzay/kod) kaynağın paylaşıldığı her yerde karşımıza çıkar.** (Bölüm 4, 8, 10)
7. **Katmanlar ve soyutlama ölçeklenmeyi sağlar; ama sızıntılar bedeldir.** Fiziksel gerçek üst katmanda gecikme ve kayıp olarak görünür. (Bölüm 9, 11)
8. **Işık hızı değişmez; gecikme ve mesafe fizikle sınırlı.** Önbellek, kenar ve uydu bu sınırın etrafında mühendisliktir. (Bölüm 0, 8, 11)
9. **Enerji, bit başına maliyettir.** Her nesil hız artırırken bit başına enerjiyi düşürmek zorundadır. (Bölüm 10, 12)
10. **Güvenlik, ağın "ölçek" gibi tasarım ekseni; kriptografi de zamanla eskir.** Kuantum, geçişi planlamayı zorunlu kılar. (Bölüm 12)

## 12.7 Öğrenme yol haritası

Aşağıdaki kitap bilgileri yerleşik literatürdür (◆); basım yılları değişebilir, kütüphane kataloğundan teyit et. URL'li olanlar HEAD ile doğrulanmıştır (16.12.2026).

**Seviye 1 — Temel (1–2 dönem)**
- A. V. Oppenheim, A. S. Willsky, *Signals and Systems* — LTI, Fourier, örnekleme (Bölüm 1, 4).
- A. V. Oppenheim, R. W. Schafer, *Discrete-Time Signal Processing* — DSP (Bölüm 4, 6, coherent DSP anlayışı).
- MIT OCW **6.02 Digital Communication Systems** (✔ https://ocw.mit.edu/courses/6-02-introduction-to-eecs-ii-digital-communication-systems-fall-2012/): giriş seviyesi, kodlama + kanal + modülasyon.

**Seviye 2 — Haberleşme**
- J. Proakis, M. Salehi, *Digital Communications* — modülasyon, optimum alıcı, kanal kodlama (Bölüm 5, 6).
- A. Goldsmith, *Wireless Communications* — kanal modeli, MIMO, çok kullanıcılı sistemler (Bölüm 10, 12).
- B. Razavi, *RF Microelectronics* — RF devre tasarımı (Bölüm 10, 12).
- MIT OCW **6.450 Principles of Digital Communications I** (✔ https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/): Gallager'in kuramsal bakışı.
- C. E. Shannon, "A Mathematical Theory of Communication" (1948) (✔ https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf).

**Seviye 3 — Ağ ve sistem**
- A. Tanenbaum, D. Wetherall, *Computer Networks* — katman mantığı (Bölüm 9, 11).
- J. Kurose, K. Ross, *Computer Networking: A Top-Down Approach* — uygulama katmanından aşağıya.
- G. Agrawal, *Fiber-Optic Communication Systems* ve *Nonlinear Fiber Optics* — fiber, dağılım, doğrusal olmayan etkiler, coherent sistemler (Bölüm 8, 12).
- M. Nielsen, I. Chuang, *Quantum Computation and Quantum Information* — kuantum iletişim temelleri (Bölüm 12).

**Standartlar ve birincil kaynaklar**
- ITU-R M.2160 (IMT-2030) ✔; ITU-R M.2410 (IMT-2020 gereksinimleri) ◆.
- 3GPP sürüm sayfaları (Release 18 ✔ https://www.3gpp.org/specifications-technologies/releases/release-18).
- IEEE 802.3 Ethernet ve 802.11 Wi-Fi; OIF Implementation Agreement'ları (✔ 800ZR).
- NIST FIPS 203/204/205 ✔.

**Pratik öneri:** Her bölüm için (i) ders kitabından 1 bölüm, (ii) 1 standart sayfası, (iii) notebook/MATLAB/Python ile 1 simülasyon (BER eğrisi, OFDM, FSPL/link bütçesi) — uygulamalı yol haritası.

---

# B. GÖRSEL DİL VE ANİMASYON STORYBOARD REHBERİ

Bu bölüm mevcut proje stilini (src/engine içindeki koyu zemin, cyan `#58d6e8`, amber `#f5b74f`) esas alır; yeni kod yazmaz, **ortak dil** önerir.

## B1. "Bilimsel belgesel" estetiği

- **Zemin:** Lacivert/ink: `#050810` – `#070c18` (derinlik için hafif radyal gradyan; merkez biraz açık). Düz siyah kullanma (OLED'de yanıp söner, "ucuz" durur).
- **Vurgu iki renk:** **Cyan `#58d6e8`** = *sinyal/veri/akış*; **Amber `#f5b74f`** = *dikkat/sınır/enerji/insan*. Üçüncü yardımcı: soluk mor-mavi (ikincil dalga), kırmızı-turuncu sadece *hata/kayıp*.
- **Metin:** `#f5f8fd` (başlık), `#dfe6f2` (gövde); gri tonlar için ikincil metin ≥ 4.5:1 kontrast.
- **Grid:** İnce (0.5–1 px) %6–10 opaklıkta ızgara; ana eksenler %20; "kâğıt" hissi için çok hafif gürültü dokusu (canvas'a önceden çizip önbelleğe al).
- **Tipografi:** Başlıklar büyük, hafif; sayılar **tabular figures** (sabit genişlik). Başlıklar için serif/humanist bir hat (belgesel altyazı hissi); sayı ve birimler monospace. Birim her zaman sayıdan ince bir boşlukla ayrılır ("25,6 Tbit/s"). Türkçe ondalık virgül (ses metniyle uyumlu).
- **Işık:** "Glow" yalnızca sinyal çizgisinde (2 katman: geniş düşük-opaklık + ince parlak); fazla bloom yok.
- **Hareket:** Ease-in-out (kübik); fizik animasyonlarında **fiziksel zaman** (ör. faz hızı) lineer.

## B2. Başlık / kapanış sistemi

- **Bölüm başlığı (4 sn):** Karanlık → ince yatay çizgi soldan çizilir → bölüm numarası ("12") büyük, soluk; başlık harf harf (30 ms) belirir → alt başlık (cyan, küçük) → 0.5 s tut → kamera "içeri" kayar (B3).
- **Bölüm kapanışı (5 sn):** Bölümün bir cümlelik **ilkesi** ekrana yazılır (Bölüm 12 için 12.6'daki 10 ilke); yanında "Sonraki: …" ipucu; çizgi sağdan çıkış.
- **Alt şerit (lower third):** Sahne başına en fazla 1; kavram adı + 1 satır.
- **Sahne içi sayı rozeti:** Tek bir büyük sayı + birim + 1 satır açıklama (ör. "≈ 153 dB — 550 km'de 2 GHz serbest uzay kaybı"). Tek sahnede en fazla 1 büyük sayı.

## B3. Geçişler ve "kamera" hissi (2D canvas)

2D canvas'ta kamera = **dönüşüm matrisi** (ölçek + öteleme + hafif dönme yok, çoğunlukla).

| Efekt | Tarif | Kullan |
|---|---|---|
| **Push-in / zoom** | Ölçek 1 → 1.15, 1.2 s, ease-out | Vurgulanan nesneye yaklaşma |
| **Dolly (yatay kayma)** | Dünya x-ekseninde öteleme, paralaks katmanlar farklı hızda (arka plan 0.3×) | Yolculuk (Bölüm 0, 11) |
| **Rack focus (odak)** | Hedef dışı katman opaklığı 1 → 0.25 + hafif blur (`filter: blur`) yerine **bayat çizim** (önceden bulanık sprite) | Birden fazla nesne |
| **Match cut** | İki sahnede aynı şekil (halka → dalga cephesi → hücre sınırı) | Konsept geçişi |
| **Wipe-grid** | Izgara hücreleri yanıp söner | Bölüm sonu |
| **Zoom-through** | İçe girerken ölçek 1 → 20, bitişte yeni sahne ölçeği ters | Kablo → fiber → çekirdek |
| **Çizgi ile kesme** | İnce beyaz çizgi ekranı süpürür | Önce/sonra karşılaştırma |

Kurallar: kesme yerine **şekil devamlılığı**; her geçiş ≤ 1.2 s; geçişte ses (seslendirme) kesilmez. Kamera titremesi (shake) yok.

## B4. Veri görselleştirme motifleri

1. **Nokta-akış:** Bit/paket = parçacıklar; yoğunluk = hız. Parçacık sayısını sınırla (≤ 400).
2. **Renk = fiziksel nicelik:** Cyan = sinyal gücü, amber = gürültü/sınır; pozitif/negatif gerilim: cyan/amber (+/−).
3. **Log eksenler etiketli:** dB ve Hz eksenleri doğrudan "−3 dB", "10 kHz" etiketli; ölçek değişiminde animasyonla geçiş.
4. **Önce/sonra ayna:** Aynı eksende "ideal (kesikli) / gerçek (düz)".
5. **Sınır çizgisi:** Shannon sınırı, Nyquist, link bütçesi eşiği = amber yatay çizgi + "sınır" etiketi.
6. **Küçük çoklular (small multiples):** 3–4 küçük aynı eksenli panel: SNR farkları vb.
7. **Birim merdiveni:** kb → Mb → Gb → Tb olan sahnede her basamak 1000×; "yığın oranı" sembolüyle (örn. 1 foto = 24 Mbit).
8. **İzleyici kontrolü:** Her ana animasyon 1–2 parametre (kaydırıcı); varsayılan değer iyi bir hikâye anlatmalı.

## B5. Erişilebilirlik

- **Kontrast:** Metin/zemin ≥ 4.5:1 (büyük metin ≥ 3:1); sadece renkle anlam taşıma — cyan/amber ayrımı **şekil/çizgi tipi** ile de desteklenmeli (kesikli vs düz; kare vs daire).
- **Renk körlüğü:** Cyan–amber çifti protanopi/deuteranopide ayırt edilebilir (mavi–sarı ekseni) — iyi seçim; yine de kırmızı–yeşil çifti kullanma. Test: Chrome DevTools "Emulate vision deficiencies".
- **Altyazı:** Tüm seslendirme için `.vtt` (projede `public/audio/_test.vtt` var); renkli konuşmacı gerekmez; en fazla 2 satır, ≤ 42 karakter/satır; **sayı ve birimler seslendirmeyle aynı** yazılmalı. Altyazı varsayılan **açık** önerilir; kullanıcı kapatabilsin.
- **Hareket azaltma:** `prefers-reduced-motion: reduce` → otomatik oynatma yok, kamera hareketi yok, parçacıklar durağan çizim; animasyon bir "oynat" düğmesiyle; geçişler 150 ms çapraz solma. Ayrıca site içi "Hareketi azalt" anahtarı (OS ayarından bağımsız).
- **Yanıp sönme:** Saniyede 3'ten fazla parlak flaş yok (WCAG 2.3.1).
- **Klavye:** Oynat/duraklat, sahne ileri/geri, hız; odak halkası amber 2 px.
- **Metin eşdeğeri:** Her canvas için `aria-label` + yakınında gizli ama okunabilir **özet paragraf** ("Bu sahnede …"); canvas içi dinamik sayılar için `aria-live="polite"` (yoğun güncellemede kapat).
- **Seslendirme:** Konuşma hızı 150–165 kelime/dk, jargon ilk geçtiğinde açıkla; müzik/efekt seslendirmeden ≥ 15 dB aşağıda.
- **Dokunmatik:** Hedefler ≥ 44×44 CSS px.

## B6. 15 yeniden kullanılabilir 2D canvas animasyon şablonu

Her şablon: **girdi parametreleri → çizim → hangi bölümde**. Şablonlar bir `engine/template` kaydına konarak veriyle çalıştırılabilir.

| # | Şablon | Ne çizer / parametreler | Bölümler |
|---|---|---|---|
| 1 | **Sinyal osiloskobu** | Tarama çizgisi, tetikleme, ızgara; parametre: f, genlik, gürültü, zaman/div | 1, 3, 4, 6 |
| 2 | **Fourier epicycle / fazör** | Dönen oklar zinciri → sinyal; parametre: harmonik sayısı | 1, 6, 12 (OFDM) |
| 3 | **EM dalga ızgarası** | E–B alan okları ızgarada yayılan dalga; kutuplanma; parametre: λ, polarizasyon | 2, 10, 12 |
| 4 | **Link bütçesi merdiveni** | Basamak basamak kazanç/kayıp (dBm) çubuk grafiği; parametre: mesafe, f, anten kazancı | 2, 8, 10, 12 (THz/uydu) |
| 5 | **Paket yolculuğu** | Düğümler arasında paket sprite'ı, TTL/gecikme, kuyruk; parametre: hız, kayıp | 0, 9, 11 |
| 6 | **Hücre planı (hex grid)** | Baz istasyonları, kapsama, frekans yeniden kullanımı renkleri, el değiştirme | 10, 12 (NTN) |
| 7 | **Spektrum waterfall** | Zaman–frekans–güç ısı haritası; parametre: sinyal listesi, gürültü tabanı | 1, 6, 10, 12 (ISAC, THz) |
| 8 | **Konstelasyon + gürültü bulutu** | I/Q düzlemi, QAM noktaları, Gauss bulutu, karar bölgeleri | 6, 12 (coherent) |
| 9 | **Göz diyagramı** | PAM sembolleri üst üste, göz açıklığı; parametre: bant, ISI | 6, 7, 12 (PAM4 800G) |
| 10 | **Dalga boyu şeritleri (WDM)** | Fiber içinde renkli kanal paketleri, ayrıştırma | 8, 12 (400ZR) |
| 11 | **Fiber ışın izi** | Çekirdek/kılıf, toplam iç yansıma, dağılım; parametre: açı, n | 8, 12 |
| 12 | **Zaman çizelgesi şeridi** | Yatay tarih ekseni, olay kartları, zoom; parametre: aralık | 0, 3, 12 |
| 13 | **Kapasite eğrisi (Shannon)** | C = B log₂(1+SNR) 2B eğri, çalışma noktası | 5, 6, 12 |
| 14 | **Küre/yörünge haritası** | Basit ortografik küre, uydu yörünge izi, kapsama konisi | 10, 12 (D2C), 0 |
| 15 | **Sayı sayaçları ve birim merdiveni** | Büyük sayı, birim, karşılaştırma çubuğu (log) | 0, 5, 12 |

Çekirdek yardımcılar (hepsinde ortak): `dB↔lineer`, `toPx(x,y)`, `glowLine()`, `reducedMotion` bayrağı, `seedRandom()` (tekrarlanabilir gürültü), `drawGrid()`.

### B6.1 Bölüm 12 sahneleri için şablon kullanımı

| Sahne | Başlık | Şablon |
|---|---|---|
| 12.1 | "Bir Çip, Yüz Terabit" | #15 sayaç, #10 WDM, #8 konstelasyon |
| 12.2 | "Beşin Gelişmişi" | #6 hücre, #7 waterfall |
| 12.3 | "Terahertzin Bedeli" | #4 merdiven, #7, #3 |
| 12.4 | "Gökten Çağrı" | #14 yörünge, #4 uydu link bütçesi |
| 12.5 | "Ölçülünce Bozulan" | #8 (BB84 baz eşleşmesi), #5 |
| 12.6 | "On İlke" | #12 zaman çizelgesi + #15 |

### B6.2 Açılış (Bölüm 0) için şablon kullanımı

#5 paket yolculuğu (tüm yolculuk), #6 hücre (radyo durağı), #10 (fiber durağı), #14 küçük harita, #15 sayaçlar (24 Mbit, 25,6 Tbit/s, 5 ms/1000 km), #12 zaman şeridi (150 yıl).

## B7. Performans notu

- Canvas boyutu: `devicePixelRatio` ≤ 2; arka plan gradyan/grid **ofscreen canvas'a bir kez** çiz.
- Parçacık: ≤ 400; waterfall için tek `ImageData` kaydırma.
- `requestAnimationFrame` + sabit zaman adımı; sekme gizlendiğinde duraklat.
- Düşük güçlü cihazda otomatik sadeleştirme: kare süresi > 24 ms olursa parçacık yarıya.

---

# C. TARİHSEL GÖRSEL LİSTESİ (Wikimedia Commons)

**Yöntem:** Wikimedia Commons MediaWiki API'si (`action=query&prop=imageinfo&iiprop=url|extmetadata`) ile dosya URL'si, lisans ve yazar alındı; ardından her `upload.wikimedia.org` adresine **HTTP HEAD** isteği atıldı (erişim: 16.12.2026). Dosyalar **indirilmedi**; listeleniyor. Durum sütununda "HEAD 200" doğrulanmış demektir.

**Lisans ve atıf notları:**
- **Public domain (PD):** Atıf yasal zorunlu değil; yine de kaynak göstermek iyi pratiktir. Commons'ın etiketi bazı ülkelerde (ör. yaşam+70) farklı olabilir; PD etiketli dosyalar yayın öncesi sayfada tekrar kontrol edilmeli.
- **CC BY-SA:** Atıf **zorunlu**; türev çalışmalar aynı lisansla paylaşılmalı (görseli değiştirirsen/gömersen lisansı ve değişikliği belirt). Mümkünse PD seçeneğini tercih et; BY-SA gerekirse ekranda küçük atıf metni + "Kaynaklar" sayfası.
- **Atıf metni formatı:** *Yazar / Kaynak — Lisans — Wikimedia Commons.* Ekranda "Görsel: …" şeklinde 8–10 pt altyazı.
- Hesaplanmış "doğru" yazar adı için dosya sayfasına bak (aşağıda "Kaynak sayfası").
- Doğrudan dosya URL'si orijinal çözünürlük içindir; web için Commons **thumb** URL'si (`/thumb/…/1280px-…`) kullanmayı düşün (daha hafif; yine upload.wikimedia.org'da).
- **Görsel içeriğini gözle doğrulama:** Açıklamalar Commons başlık/açıklama alanlarından alınmıştır; yayından önce her görsel bir kez açılıp konuyla örtüştüğü ve kadrajın uygun olduğu görülmelidir (bu oturumda dosyalar indirilmedi).

## C1. Doğrulanmış görseller

| # | Konu | Bölüm | Doğrudan dosya URL'si | Kaynak sayfası | Lisans | Atıf metni |
|---|---|---|---|---|---|---|
| 1 | **James Clerk Maxwell** (gravür, 1882) | 2 | https://upload.wikimedia.org/wikipedia/commons/1/1e/James_Clerk_Maxwell_big.jpg | https://commons.wikimedia.org/wiki/File:James_Clerk_Maxwell_big.jpg | Public domain | "G. J. Stodart gravürü, Fergus (Greenock) fotoğrafından, 1882 — Public domain — Wikimedia Commons" |
| 2 | **Heinrich Hertz** (portre; en geç 1894) | 2, 3 | https://upload.wikimedia.org/wikipedia/commons/5/50/Heinrich_Rudolf_Hertz.jpg | https://commons.wikimedia.org/wiki/File:Heinrich_Rudolf_Hertz.jpg | Public domain | "Robert Krewaldt — Public domain — Wikimedia Commons" |
| 3 | **Guglielmo Marconi** (portre, 1908) | 3, 10 | https://upload.wikimedia.org/wikipedia/commons/0/0d/Guglielmo_Marconi.jpg | https://commons.wikimedia.org/wiki/File:Guglielmo_Marconi.jpg | Public domain | "Pach Brothers, 1908 — Public domain — Wikimedia Commons" |
| 4 | **Marconi kıvılcım vericisi** (SS Minnetonka telsiz odası, 1902) | 3, 10 | https://upload.wikimedia.org/wikipedia/commons/4/49/Marconi_spark_transmitter_on_SS_Minnetonka_1902.jpg | https://commons.wikimedia.org/wiki/File:Marconi_spark_transmitter_on_SS_Minnetonka_1902.jpg | Public domain | "H. C. Marillier, 1902 — Public domain — Wikimedia Commons" |
| 5 | **Alexander Graham Bell** (portre, ~1914–1919) | 3 | https://upload.wikimedia.org/wikipedia/commons/1/10/Alexander_Graham_Bell.jpg | https://commons.wikimedia.org/wiki/File:Alexander_Graham_Bell.jpg | Public domain | "Moffett Studio — Public domain — Wikimedia Commons" |
| 6 | **Bell'in 1876 deneysel telefonu** (verici ve alıcı, "Centennial" kopyası) | 3 | https://upload.wikimedia.org/wikipedia/commons/f/f6/Bell_Centennial_telephone_receiver_%26_transmitter_1876.png | https://commons.wikimedia.org/wiki/File:Bell_Centennial_telephone_receiver_%26_transmitter_1876.png | Public domain | "Elmer Ellsworth Burns (1910) — Public domain — Wikimedia Commons" |
| 7 | **İlk telgraf** (Morse telgrafı, 1837; müze örneği) | 3 | https://upload.wikimedia.org/wikipedia/commons/6/6c/Morse_Telegraph_1837_cropped.jpg | https://commons.wikimedia.org/wiki/File:Morse_Telegraph_1837_cropped.jpg | **CC BY-SA 3.0** | "Zubro, CC BY-SA 3.0, via Wikimedia Commons" |
| 8 | **Claude Shannon** (portre, Oberwolfach arşivi) | 5 | https://upload.wikimedia.org/wikipedia/commons/9/99/ClaudeShannon_MFO3807.jpg | https://commons.wikimedia.org/wiki/File:ClaudeShannon_MFO3807.jpg | **CC BY-SA 2.0 de** | "Konrad Jacobs, Erlangen / MFO (Mathematisches Forschungsinstitut Oberwolfach), CC BY-SA 2.0 DE, via Wikimedia Commons" |
| 9 | **İlk transistörün (nokta-temaslı) kopyası** (Lucent, 1997) | 4 | https://upload.wikimedia.org/wikipedia/commons/b/bf/Replica-of-first-transistor.jpg | https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg | Public domain (ABD federal çalışanı; Commons etiketi) | "Federal employee, 1997 — Public domain — Wikimedia Commons" |
| 10 | **ENIAC** (Glen Beck ve Betty Snyder programlıyor, Ballistic Research Laboratory) | 4, 9 | https://upload.wikimedia.org/wikipedia/commons/d/d3/Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg | https://commons.wikimedia.org/wiki/File:Eniac.jpg | Public domain | "Yazar bilinmiyor (Commons: Unknown author), ~1947 — Public domain — Wikimedia Commons" |
| 11 | **Motorola DynaTAC 8000X** (1984, erken cep telefonu) | 10 | https://upload.wikimedia.org/wikipedia/commons/7/74/DynaTAC8000X.jpg | https://commons.wikimedia.org/wiki/File:DynaTAC8000X.jpg | **CC BY-SA 3.0** | "Redrum0486, CC BY-SA 3.0, via Wikimedia Commons" |
| 12 | **ARPANET mantıksal haritası** (Mart 1977) | 9 | https://upload.wikimedia.org/wikipedia/commons/b/bf/Arpanet_logical_map%2C_march_1977.png | https://commons.wikimedia.org/wiki/File:Arpanet_logical_map,_march_1977.png | Public domain | "ARPANET, 1977 — Public domain — Wikimedia Commons" |

**Çalışma notları:**
- #10: Dosya sayfası adı `Eniac.jpg`; doğrudan URL'deki gerçek dosya adı farklıdır (Commons yeniden adlandırma/yönlendirme). Kaynak sayfası ya da yönlendirilmiş sayfa kullanılabilir.
- #11: DynaTAC'ın 1973'teki ilk prototipi değil, **1984 tarihli 8000X** modelidir; seslendirmede "ilk ticari model 1983 (8000X)" şeklinde belirt (◆ genel bilgi) ve görsel altyazısında 1984'ü yaz.
- #6: 1876 tarihli orijinal cihaz değil, 1910 tarihli yayın bir görseldir; altyazı "1876 deneysel cihazın temsili" demeli.

## C2. Doğrulanması yarım kalanlar (HEAD isteği 429 ile engellendi; **yayın listesine koyma**, tekrar dene)

Wikimedia sunucusu art arda HEAD isteklerine **HTTP 429 (Too Many Requests)** döndü; aşağıdakilerin API metaverisi (URL, lisans, yazar) alındı ama **HEAD doğrulaması tamamlanamadı**. Talimat gereği çalıştığı doğrulanmayanları listeye katmıyorum; bu bölüm **aday havuzu** olarak bilgilendirme amaçlıdır. Tekrar doğrulama komutu: `curl -sI -A "kimlik/1.0" <URL>` (istekler arası ≥ 10 sn bekle).

| Aday | Bölüm | URL (API'den) | Lisans (API) |
|---|---|---|---|
| Optik fiber ışık yönlendirme şeması | 8 | https://upload.wikimedia.org/wikipedia/commons/4/46/Optical-fibre.svg | Public domain (Gringer) |
| Tek modlu optik fiber fotoğrafı | 8 | https://upload.wikimedia.org/wikipedia/commons/6/6b/Optical_fiber.jpg | CC BY-SA 4.0 (Stalinets) |
| Sputnik 1 (USAF Müzesi) | 10 | https://upload.wikimedia.org/wikipedia/commons/b/b0/Sputnik_1.jpg | Public domain (U.S. Air Force) |
| Telstar 1 kopyası (Science Museum) | 10 | https://upload.wikimedia.org/wikipedia/commons/6/6f/Telstar_1_replica.jpg | CC BY 4.0 (Science Museum Group) |
| Veri merkezi sunucuları (Wikimedia Foundation) | 9, 12 | https://upload.wikimedia.org/wikipedia/commons/6/69/Wikimedia_Foundation_Servers-8055_35.jpg | CC BY-SA 3.0 (Victor Grigas); ~13.8 MB orijinal — thumb kullan |

Ayrıca alternatif/yedek: `Datacenter.jpg` (https://upload.wikimedia.org/wikipedia/commons/d/d5/Datacenter.jpg, HEAD 200, "Public domain" etiketi, ancak yazar belirsiz ve etiket gerekçesi "telif iddiasına göre" olduğundan **önerilmez**).

## C3. Bulunamayanlar / eksik kalan konular

- **İlk fiber optik kablo / Kao'nun deneyi:** Uygun, çalışan, açık lisanslı bir görsel bu oturumda bulunamadı → C2'deki fiber şeması kullanılabilir.
- **İlk Ethernet (Metcalfe çizimi) ve ilk cep telefonu aramasını gösteren görsel (1973 Cooper):** İsimle denenen dosya adları Commons'ta bulunamadı; arama API'si yoğunluk nedeniyle (HTTP 429) tamamlanamadı. Elle arama önerilir: Commons'ta "Metcalfe Ethernet sketch" ve "Martin Cooper 1973 DynaTAC".
- **Bell patent çizimi (US 174465):** Bulunamadı; aday: Google Patents veya Commons "Category:Bell telephone patent".

---

# D. Kaynakça (16.12.2026'da erişildi)

**Standartlar / kuruluşlar**
1. ITU-R M.2160-0 (11/2023) — https://www.itu.int/dms_pubrec/itu-r/rec/m/R-REC-M.2160-0-202311-I!!PDF-E.pdf (HEAD 200)
2. 3GPP Release 20 / 6G çalışma — https://www.3gpp.org/news-events/3gpp-news/sa-rel20 (HEAD 200)
3. 3GPP Release 18 — https://www.3gpp.org/specifications-technologies/releases/release-18 (HEAD 200)
4. IEEE 802.3df — https://standards.ieee.org/ieee/802.3df/10750/ (HEAD 200)
5. IEEE 802.3dj haberleri — https://www.techrepublic.com/article/news-ieee-1-6-tbps-ethernet-standard/ ; https://techblog.comsoc.org/2026/12/12/what-the-ieee-802-3dj-standard-and-1-6tbe-mean-for-high-speed-lans-and-infiniband/ (HEAD 200)
6. OIF 800ZR IA — https://oiforum.com/wp-content/uploads/OIF-800ZR-01.0.pdf (HEAD 200); basın bülteni https://www.businesswire.com/news/home/20241030270894/en
7. NIST FIPS 203/204/205 — https://csrc.nist.gov/pubs/fips/203/final · /204/final · /205/final (HEAD 200); duyuru https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards
8. Nielsen Norman Group — https://www.nngroup.com/articles/response-times-3-important-limits/
9. ComSoc IMT-2030 özeti — https://techblog.comsoc.org/2024/07/06/itu-r-imt-2030-6g-backgrounder-and-envisioned-capabilities/
10. Qualcomm Release 20 özeti — https://www.qualcomm.com/news/onq/2025/06/3gpp-release-20-completing-5g-advanced-evolution-preparing-for-global-6g-standardization

**Uydu / D2C haberleri (◇ hızlı eskir)**
11. AST SpaceMobile BlueBird durumu — https://gcn.com/ast-spacemobile-bluebird-satellites-orbit/20491/ (HEAD 200); AIAA haberi (bot koruması 403) https://aiaa.org/2026/06/17/spacex-launches-first-block-2-bluebird-satellites-for-ast-spacemobile/
12. Starlink Mobile / V2 — https://www.fierce-network.com/wireless/mwc-starlink-mobile-unveils-plans-v2-satellites-and-more (403, bot koruması) ; https://5gstore.com/blog/2026/03/07/t-mobile-tsatellite-starlink-v2/ (ikincil)

**Kitaplar ve ders (◆; URL'li olanlar HEAD 200)**
13. Shannon (1948) — https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf
14. MIT OCW 6.450 — https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/
15. MIT OCW 6.02 — https://ocw.mit.edu/courses/6-02-introduction-to-eecs-ii-digital-communication-systems-fall-2012/
16. Oppenheim–Willsky; Oppenheim–Schafer; Proakis–Salehi; Goldsmith; Razavi; Tanenbaum–Wetherall; Kurose–Ross; Agrawal; Nielsen–Chuang (yukarıdaki yol haritasında).

**Birincil makaleler (◆; yayından önce DOI doğrulaması yapılacak ⚠)**
17. Bennett & Brassard (1984), BB84; Ekert (1991), E91; Wootters & Zurek (1982), No-cloning; Briegel, Dür, Cirac, Zoller (1998), kuantum tekrarlayıcılar; Pirandola ve ark. (2017), PLOB sınırı; Wehner, Elkouss, Hanson (2018), *Science*, kuantum internet; Pompili ve ark. (2021), *Science*; Liu ve ark. (2023), *PRL*, 1000 km TF-QKD; Yin ve ark. (2017), *Science*, 1200 km dolaşıklık dağıtımı.

**Görsel kaynaklar:** Wikimedia Commons (https://commons.wikimedia.org/), her görselin dosya sayfası C1 tablosunda.

---

# E. Doğrulama günlüğü (içerik ekibi için)

| Konu | Durum |
|---|---|
| Wikimedia görsel URL'leri C1 (12 adet) | HEAD 200, 16.12.2026 ✔ |
| Wikimedia görsel URL'leri C2 (5 adet) | Metaveri alındı; HEAD 429 ⚠ → yayın listesine **alınmadı** |
| IEEE 802.3dj onayı (9.12.2026) | İki haber kaynağı; IEEE birincil duyurusu teyit edilecek ⚠ |
| 6G Release 21 donma tarihi | Kaynaklar çelişkili ⚠ |
| Tomahawk 6 (102.4 Tb/s), Ciena 1.6T/λ, denizaltı kablo kapasiteleri | Doğrulanmadı ⚠ (◇ duyuru) |
| WRC-27 gündem 1.7 bantları, M.2160 gecikme/yoğunluk hedefleri | Doğrulanmadı ⚠ |
| Starlink D2C 2024 başlangıcı, AST BlueWalker 3 ölçüsü/ilk arama | Şirket duyurusu; ayrıca doğrulanmadı ◇ |
| Kuantum rekorları (1000 km TF-QKD, 1200 km Micius) | Literatür bilgisi; DOI teyidi bekliyor ⚠ |
| Hesaplar (FSPL, Doppler, fiber gecikmesi, 25,6 Tbit/s, 66,6 Gbit/s) | Bu dosyada türetildi ◆ |
| "Tarih tablosu" (A1.5) | Bölüm 3/4/8/9 paketleriyle çapraz kontrol |
