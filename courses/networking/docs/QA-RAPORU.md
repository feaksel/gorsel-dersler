# QA Raporu — Sıfırdan Ağ'a

**Tarih:** 18 Aralık 2026
**Ortam:** Windows, Node.js v24.14.1, Vite 8.4.4, `playwright-core` 1.66, Chrome (headless)
**Test hedefleri:** Masaüstü 1440×900, mobil 390×844, tablet 768×1024
**Üretim paketi:** `dist/` — tek JS paketi ~859 KB (gzip ~275 KB), CSS ~123 KB (gzip ~28 KB), yerel yazı tipleri

---

## 1. Özet

| Alan | Sonuç |
|---|---|
| İçerik doğrulama (`npm run verify`) | **Geçti** — 13 bölüm, 66 alt bölüm, 80 bölüm sorusu + 24 ek = 104 soru, 12 lab, 276 terim, 66 komut, 50 kaynak |
| Uçtan uca test (`npm test`) | **256 / 256 kontrol geçti**, 0 konsol/sayfa hatası |
| Görsel QA (`npm run qa:shots`) | **46 ekran görüntüsü** alındı, konsol hatası yok |
| Üretim derlemesi (`npm run build`) | Başarılı (56 modül); yalnızca Vite'ın 500 KB chunk bilgilendirmesi var |
| Mobil / tablet taşma | Test edilen tüm kritik sayfalarda `0 px` yatay taşma |

---

## 2. İçerik doğrulama kapsamı

`scripts/verify-content.mjs` şunları denetler:

- Her bölümde `id`, `num`, `slug`, `title`, `shortTitle`, `lead`, `objectives` (≥5), `sections` (≥4, her biri anlamlı uzunlukta), `takeaways` (≥5), `quiz` (≥6, benzersiz seçenekler, geçerli cevap indeksi, anlamlı açıklama), lab referansı.
- 12 laboratuvarın benzersiz kimliği, meta alanları, `mount` fonksiyonu ve geçerli bölüm eşleşmeleri; her bölümün lab referansının gerçekten o bölüme bağlı olması.
- Final sınavı havuzunun her grupta yeterli soruyu içermesi (`temeller 23/8`, `adresleme 35/14`, `servisler 24/10`, `operasyon 22/8`) ve toplam 40 soruluk seçimin mümkün olması.
- Sözlükte tekrar eden terim olmaması, kategorilerin ve bölüm bağlantılarının geçerli olması.
- Komut föyünde platform/kategori tutarlılığı ve tekrar olmaması; kaynakçada grup, https URL ve açıklama alanları.
- Placeholder (`TODO`, `lorem ipsum`, `placeholder`) metni bulunmaması.

**Sayısal içerik envanteri:** 34.958 kelime (HTML etiketleri çıkarılmış), 66 alt bölüm, 12 özgün SVG diyagram, 276 sözlük terimi, 66 komut, 50 kaynak.

---

## 3. Uçtan uca test kapsamı (`tests/smoke.mjs` — 256 kontrol)

1. **Veri ve ana sayfa (16 kontrol):** bölüm/lab/soru/sözlük/komut/kaynak sayıları, hero başlığı, yol haritası kartları, öne çıkan lablar, fazlar, SVG yüklemesi.
2. **Arama (5 kontrol):** `Ctrl/⌘+K` paneli, "subnet" ve "arp" sonuçları, `Esc` ile kapanma.
3. **Bölüm akışı (36+ kontrol):** başlık, hedefler, alt bölümler, diyagram ve kod bloğu hidrasyonu, içindekiler tıklama ve aktif başlık, bölüm tamamlama, kenar çubuğu/üst çubuk ilerlemesi, 6 soruluk mini testte tüm doğru cevaplar, sonuç ve inceleme, `localStorage` kaydı, sayfa yenileme sonrası kalıcılık, "Kaldığın yerden devam et" CTA'sı.
4. **Tüm bölümler:** 13 bölümün tamamında başlık, alt bölüm sayısı, quiz başlığı ve yatay taşma kontrolü; Bölüm 03'te diyagram, kod bloğu, tablo ve `?sec=` derin bağlantı kaydırması.
5. **Lab merkezi:** 12 kart ve açıklama.
6. **12 laboratuvarın işlevsel testleri (yaklaşık 150 kontrol):**
   - **Paket Yolculuğu:** aynı ağ ve farklı ağ senaryolarının tüm adımları; MAC değişimi, TTL 62, IP korunumu, 2/2 görev.
   - **Kablo Seçici:** 8 senaryonun tamamı, T568A/B pinout geçişi.
   - **IP & Alt Ağ Lab:** /26 ve /20 hesapları, geçersiz IP uyarısı, aynı/farklı alt ağ ve maske uyuşmazlığı, bit tıklama, onluk→ikili dönüşüm, rastgele alıştırmada doğru cevap, 4/4 görev.
   - **Switch & VLAN:** boş MAC tablosu, flood + öğrenme, bilinen unicast iletimi, tablo temizleme, aynı VLAN trunk teslimi + 802.1Q etiketi, farklı VLAN düşürme, 4/4 görev.
   - **Yönlendirme Masası:** LPM'de /25 vs /24 ve /0 kazananları, geçersiz hedef, hop-by-hop yol (TTL 61), ulaşılamayan hedefte R2'de düşme.
   - **TCP & Portlar:** SYN → SYN-ACK → ACK → FIN-ACK, ESTABLISHED, port arama/filtre, 8/8 TCP-UDP eşleştirmesi, 3/3 görev.
   - **DHCP & DNS:** DORA → ACK, kiralama bilgileri, DHCP arıza senaryoları (APIPA, kapsam dolu), DNS zinciri 6 adım, NXDOMAIN arızası, 2/2 görev.
   - **Wi-Fi Planlayıcı:** 7 başlangıç çakışması, çakışmasız kanal planı, RSSI/SNR hesabı, bant değişiminin sonucu değiştirmesi, beton duvar senaryosunda "Kritik", 2/2 görev.
   - **ACL & Firewall:** gölgelenen kural testi, kural taşıma ile misafir senaryosu, DMZ'de geniş kuralın 5. testi yakalaması ve hedef daraltmayla çözüm, özel paket ALLOW/DENY izleri, yönetim senaryosunda kural silme/ekleme, 3/3 senaryo.
   - **NOC Panosu:** yanlış öncelik geri bildirimi, 5 alarmın doğru öncelik/kök neden/aksiyonla kapatılması.
   - **Saha Terminali:** ofis vakasında `help`, `ip addr`, iki `ping`, `nslookup`, `curl` (IP ve isim), bilinmeyen komut, teşhis; sunucu vakasında `ip addr`, `ss -tulpn`, `systemctl status`, `curl` (başarısız), `systemctl restart`, `curl` (200), teşhis; `↑` geçmişi ve `clear`.
   - **Vaka Dosyaları:** yanlış seçim geri bildirimi ve 8/8 vakanın doğru kök neden + ilk aksiyonla çözülmesi.
   - **Lab kalıcılığı:** 12 labın `localStorage`'a yazılması ve lab merkezinde 12/12 tamamlandı görünmesi.
7. **Sözlük, Komut Föyü, Kaynakça:** tüm kayıtların listelenmesi, Türkçe karaktersiz arama, kategori/harf/platform filtreleri, boş sonuç durumu, kaynak grupları, araştırma tarihi.
8. **Final sınavı:** tanıtım, 40 soru ve 4 alan, geri sayım, cevaplama/boşaltma, soru haritası, cevapsız uyarısı modalı, sonuç skoru ve yüzde/baraj tutarlılığı, 4 alan analizi, yanlış incelemesi, tekrar başlatma, çıkış modalı, en iyi skor/deneme sayısı, sınav ortasında sayfa değişiminde hata olmaması.
9. **İlerleme sıfırlama:** onay modalı, bölüm/lab/sınav kayıtlarının temizlenmesi, %0 ilerleme ve ana sayfaya dönüş.
10. **Mobil & tablet:** 390×844 ve 768×1024'te yatay taşma yokluğu; mobil menü açma/kapatma, karartma, hero CTA, bölüm içi açılır içindekiler, yatay kaydırılabilir diyagram, 6 lab + sözlük + sınav ekranları; tablette ana sayfa, bölüm ve ACL labı.
11. **Konsol:** tüm oturum boyunca 0 `console.error` / `pageerror`.

---

## 4. Görsel QA ve bulgu-giderme günlüğü

46 ekran görüntüsü (`docs/qa/`) tek tek incelendi; masaüstü, mobil ve tablet görünümlerinde tespit edilen sorunlar giderildi:

| # | Bulgu | Etki | Düzeltme |
|---|---|---|---|
| 1 | Sözlük sayfasında 38 px yatay taşma | Masaüstünde sayfa yatay kayıyordu | `.term-card` `min-width:0` + `overflow-wrap:anywhere`; `.term-head` satır sarma; `.term-en` nowrap kaldırıldı |
| 2 | Kenar çubuğu ilerleme paneli 900 px yüksekliğinde görünmüyor, `sticky` denemede kısa ekranlarda menü öğelerini örtüyordu | İlerleme/sıfırlama erişimi ve menü okunurluğu sorunluydu | Kenar çubuğu üç bölüme ayrıldı: sabit marka (`.side-top`), kendi içinde kaydırılan menü (`.side-scroll`) ve sabit alt panel (`.side-bottom` içinde ilerleme + alt bilgi). Panel artık her yükseklikte görünür ve hiçbir menü öğesini örtmez |
| 3 | IP lab ön ek seçimi dar kalıp "/26 · 255." diye kesiliyordu | Maske okunamıyordu | Ön ek alanı 208 px'e genişletildi; tam maske görünür |
| 4 | ACL lab başlığında "Protokol" sütunu sıkışıyordu | Başlık okunurluğu düşüktü | Sütun genişlikleri 86/78/64 px'e çıkarıldı, başlık harf aralığı azaltıldı |
| 5 | Mobilde laboratuvar/bölüm breadcrumb'larında ayraç kayboluyor, üst çubukta baştaki "/" kalıyordu | Gezinme bağlamı belirsizdi | Mobil gizleme yalnızca `.topbar .crumbs` kapsamına alındı; sayfa içi breadcrumb'lar yatay kaydırılabilir yapıldı |
| 6 | CSS `text-transform: uppercase` + `lang="tr"` İngilizce marka terimlerini "NETWORKİNG", "Wİ-Fİ", "CİSCO" yapıyordu | Marka yazımı bozuluyordu | Hero, sidebar alt başlığı, footer, kod dili etiketleri ve breadcrumb'lar için dönüştürme kaldırıldı; metinler doğru büyük harfle yazıldı; Wi-Fi lab başlığı "Kablosuz Planlayıcı" olarak Türkçeleştirildi |
| 7 | Wi-Fi kanal planında komşuluk çizgileri yarı saydam kartların içinden geçiyordu | Görsel karmaşa | `.ap-card` opak arka plan + `z-index:1`; çizgiler yalnızca kart aralarında görünür |
| 8 | Paket Yolculuğu'nda zone etiketi ile paket noktası PC-A üzerinde çakışıyordu | İlk adımda okunurluk düşüktü | Zone etiketleri sağa hizalı (`text-anchor="end"`) yapıldı |
| 9 | Ana sayfa topoloji görselinde "İnternet" etiketi bulut ikonuna taşıyordu | Görsel düzen bozuluyordu | Bulut düğümü genişletildi (160 px), ikon sola alındı, metin ve paket yolları yeniden konumlandırıldı |
| 10 | Tablet/mobil genişlikte hero yüzen çipleri "Sunucu" kutusunun üstüne biniyordu | Tablet görünümünde kırpma/örtüşme | Çip konumları yüzde tabanlı hale getirildi (12%/7%/2.5% vb.) |
| 11 | Mobilde diyagramlar 600 px'in altına küçülüp okunamaz hale geliyordu | Öğrenme içeriği zor okunuyordu | Mobilde diyagram kapsayıcısı yatay kaydırılabilir, SVG'ye `min-width:600px` verildi (sayfa gövdesi taşmıyor) |
| 12 | Komut föyü arama yer tutucusu kesiliyordu | Küçük kullanılabilirlik detayı | Placeholder kısaltıldı |
| 13 | İçerik doğrulama betiği "metodoloji" kelimesini `TODO` sanıyordu | Yanlış pozitif | Kelime sınırı (`\bTODO\b`) kullanıldı |

**Test betiği kaynaklı (ürün hatası olmayan) düzeltmeler:** CSS uppercase nedeniyle `innerText` karşılaştırmaları, T568 renklerinin iki satıra bölünmesi, `.pj-side` yerine TTL panelinin sol sütunda olması, komut filtresinde arama sorgusunun temizlenmemesi, sınav testinde cevapsız soruda "Boşalt" düğmesine basılması. Bu düzeltmeler testlerin ürün davranışını doğru ölçmesini sağladı.

---

## 5. Ekran görüntüsü envanteri (`docs/qa/`)

- **Masaüstü (1440×900):** `cover`, `home-full`, `chapter-ch00/01/03/05/06/07/08/09/10/11/12`, `chapter-ch03-full`, `labs-hub`, 12 × `lab-*`, `glossary`, `commands`, `sources`, `exam-intro`, `exam-run`, `exam-result`
- **Mobil (390×844):** `mobile-home`, `mobile-menu`, `mobile-ch03`, `mobile-ch03-content`, `mobile-lab-ip`, `mobile-lab-paket`, `mobile-lab-acl`, `mobile-lab-terminal`, `mobile-glossary`, `mobile-exam`, `mobile-exam-run`
- **Tablet (768×1024):** `tablet-home`, `tablet-ch03`

Konsol hatası oluşmadığı için `docs/qa/console-errors.log` oluşturulmadı.

---

## 6. Bilinen sınırlar ve öneriler

- **Paket boyutu:** Tek JS paketi ~859 KB'dir (gzip ~275 KB; Vite 500 KB eşiği uyarısı verir). Site tek sayfa uygulaması olduğu ve tüm içerik/lablar çevrimdışı çalıştığı için bilinçli kabul edildi; ileride rota bazlı `import()` ile bölünebilir.
- **Ekran okuyucu denetimi:** Anlamsal başlıklar, `aria-*` etiketleri ve klavye akışları uygulandı; bağımsız bir ekran okuyucu (NVDA/VoiceOver) ile manuel denetim bu QA kapsamında yapılmadı.
- **Harici bağlantılar:** 50 kaynağın URL biçimi ve https kullanımı doğrulandı; yayın sonrası üçüncü taraf sitelerin erişilebilirliği zamanla değişebilir.
- **Sınav rastgeleliği:** Final sınavı her denemede 104 soruluk havuzdan 40 soru seçer ve seçenekleri karıştırır; testler tek bir rastgele setle akışı doğrular. Yüzde/baraj hesabı tüm skorlar için deterministiktir.
- **Tarayıcı kapsamı:** Testler Chrome (headless) ile yapıldı. Modern standartlara (ES2022, CSS `color-mix`, `100dvh`) dayandığından güncel Chrome, Edge, Firefox ve Safari hedeflenir; eski tarayıcılar desteklenmez.
- **Üretim değişiklikleri:** Sitedeki komutlar eğitim amaçlıdır; canlı ağ cihazlarında uygulanmadan önce yedek alınmalı ve değişiklik yönetimine uyulmalıdır.
