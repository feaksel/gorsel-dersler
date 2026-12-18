# Sıfırdan Ağ'a — IT Networking: Temelden Pratiğe

**Sıfırdan Ağ'a**, IT networking alanını hiç bilmeyen birinden sahadaki pratik reflekslere götürmeyi hedefleyen, tamamen Türkçe, etkileşimli bir öğrenme atölyesidir. 13 bölüm, 12 tarayıcı içi laboratuvar, 104 soru, 276 terimlik sözlük, 66 komutluk saha föyü ve 50 kaynaklık araştırma altyapısı tek bir statik sitede toplanır.

**Canlı site:** https://feaksel.github.io/networking-tutorial/

![Kapak](docs/qa/cover.png)

## Öne Çıkanlar

- **13 bölüm · 66 alt bölüm · ~35.000 kelime özgün Türkçe içerik** — ağın büyük resminden kablo/fiber ve Ethernet'e, IPv4/IPv6 subnetting'den VLAN/STP'ye, yönlendirmeden TCP/TLS'e, DHCP/DNS/NAT'tan Wi-Fi 6E/7/8'e, firewall/ACL'den NOC operasyonlarına, bulut ağlarından saha arızalarına ve 12 haftalık kariyer planına kadar kesintisiz bir yol.
- **12 interaktif laboratuvar (kurulum gerektirmez):**
  1. Paket Yolculuğu — kapsülleme, MAC/IP davranışı, TTL
  2. Kablo & Standart Seçici — Cat6A/fiber/PoE kararları + T568A/B pinout
  3. IP & Alt Ağ Laboratuvarı — hesaplayıcı, "aynı ağda mı?", tıklanabilir ikili dönüştürücü, çözümlü alıştırma üretici
  4. Switch & VLAN Laboratuvarı — MAC öğrenme/flood/forward, 802.1Q trunk, VLAN izolasyonu
  5. Yönlendirme Masası — LPM, AD/metrik, rota tablosu; hop-by-hop TTL ve rota yok senaryosu
  6. TCP El Sıkışma & Portlar — SYN/ACK/FIN adımları, 33 kayıtlık port defteri, TCP/UDP eşleştirmesi
  7. DHCP & DNS Laboratuvarı — DORA + kiralama + APIPA arızaları; kökten yetkiliye DNS zinciri
  8. Wi-Fi Planlayıcı — 2,4 GHz kanal planı bulmacası; RSSI/SNR/sinyal bütçesi
  9. ACL & Firewall Atölyesi — kural ekle/sil/sırala, ilk-eşleşme, gölgelenen kurallar, 3 senaryo + özel paket izi
  10. NOC Panosu — 5 alarmda öncelik / kök neden / ilk aksiyon triyajı
  11. Saha Terminali — iki vakada `ip`, `ping`, `nslookup`, `curl`, `ss`, `systemctl`, `journalctl` ile teşhis
  12. Vaka Dosyaları — 8 gerçekçi arıza biletinde kök neden ve ilk doğru aksiyon
- **104 soru:** 80 bölüm mini testi + 24 ek soru; final sınavı alan ağırlıklı 40 soruyu 104 soruluk havuzdan rastgele seçer (45 dk, %70 baraj, alan analizi, yanlış incelemesi, tekrar deneme, en iyi skor kaydı).
- **Başvuru kaynakları:** 276 terimlik aranabilir sözlük (Türkçe karaktersiz aramayı da destekler), 66 komutluk Windows / Linux-macOS / Cisco IOS föyü, 50 kaynaklık gruplanmış kaynakça ve Aralık 2026 sürüm/tarih notları.
- **Ciddi araştırma:** CompTIA Network+ N10-009 (ve N10-010 taslağı), Cisco CCNA 200-301 v1.1 → v2.0 geçişi, IETF RFC'leri, IEEE 802 standartları, Wi-Fi Alliance 6 GHz/WPA3 belgeleri, NIST çerçeveleri, 2026 Türkiye ağ iş ilanları ve Cisco/Omdia Agentic AI araştırması temel alındı.
- **Duyarlı, erişilebilir ve kalıcı:** masaüstü + tablet + mobil düzenler, açılır mobil menü, sayfa içi arama (`Ctrl/⌘ + K`), `localStorage` ile ilerleme/quiz/lab/sınav kaydı ve sıfırlama, `prefers-reduced-motion` desteği. Tüm ilerleme tarayıcıda kalır; sunucu veya hesap gerekmez.

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), test/QA için Chrome veya Edge.

```bash
npm install
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi ve önizleme:

```bash
npm run build      # dist/
npm run preview    # http://127.0.0.1:4173
```

> Port 4173 doluysa Vite bir sonraki boş portu (ör. 4174) önerir; `APP_URL` ile test ve QA betiklerine farklı bir adres verebilirsiniz.

Doğrulama, test ve görsel QA:

```bash
npm run verify     # içerik bütünlüğü (bölümler, lablar, sınav havuzu, sözlük, komutlar, kaynaklar)
npm test           # build + 256 uçtan uca Playwright kontrolü (masaüstü + mobil + tablet)
npm run qa:shots   # build + 46 ekran görüntüsü → docs/qa/
```

`npm test` ve `npm run qa:shots`, çalışan bir sunucu yoksa `dist/` üzerinden kendi Vite preview sürecini başlatır (`APP_URL` verilmişse onu kullanır).

## İçerik Haritası

| # | Bölüm | Alt bölüm | Lab | Soru | Süre |
|---|-------|----------:|-----|-----:|-----:|
| 00 | Ağın Büyük Resmi | 6 | Paket Yolculuğu | 6 | 30 dk |
| 01 | Katmanlar ve Kapsülleme | 5 | Paket Yolculuğu | 6 | 38 dk |
| 02 | Kablolar, Işık ve Ethernet | 5 | Kablo & Standart Seçici | 6 | 40 dk |
| 03 | IP Adresleme ve Alt Ağlar | 5 | IP & Alt Ağ Laboratuvarı | 8 | 55 dk |
| 04 | Switch, MAC ve VLAN | 5 | Switch & VLAN Laboratuvarı | 6 | 42 dk |
| 05 | Yönlendirme ve Yönlendirme Tabloları | 5 | Yönlendirme Masası | 6 | 46 dk |
| 06 | TCP, UDP ve Portlar | 5 | TCP El Sıkışma & Portlar | 6 | 44 dk |
| 07 | Ağ Servisleri: DHCP, DNS, NAT ve Zaman | 5 | DHCP & DNS Laboratuvarı | 6 | 44 dk |
| 08 | Kablosuz Ağlar ve Saha | 5 | Wi-Fi Planlayıcı | 6 | 42 dk |
| 09 | Ağ Güvenliği ve Segmentasyon | 5 | ACL & Firewall Atölyesi | 6 | 48 dk |
| 10 | Ağ İşletimi, İzleme ve Bulut | 5 | NOC Panosu | 6 | 44 dk |
| 11 | Arıza Giderme ve Saha Vakaları | 5 | Saha Terminali + Vaka Dosyaları | 6 | 42 dk |
| 12 | Kariyer, Sertifikasyon ve 12 Haftalık Plan | 5 | — (Final Sınavı) | 6 | 32 dk |
| **Toplam** | **13 bölüm** | **66** | **12 lab** | **80 + 24 = 104** | |

Her bölümde öğrenme hedefleri, SVG diyagramlar, karşılaştırma tabloları, kod/komut blokları (kopyalama düğmeli), gerçek saha uyarıları, laboratuvar bağlantısı, açıklamalı mini test ve "Aklında kalsın" özeti bulunur.

## Ekran Görüntüleri

| Ana Sayfa | Bölüm 03 — IP Adresleme |
|---|---|
| ![Ana sayfa](docs/qa/cover.png) | ![Bölüm 03](docs/qa/chapter-ch03.png) |

| IP & Alt Ağ Laboratuvarı | ACL & Firewall Atölyesi |
|---|---|
| ![IP lab](docs/qa/lab-ikili-ip.png) | ![ACL lab](docs/qa/lab-acl-atolye.png) |

| Saha Terminali | Mobil |
|---|---|
| ![Terminal](docs/qa/lab-terminal.png) | ![Mobil ana sayfa](docs/qa/mobile-home.png) |

Tüm ekran görüntüleri: [`docs/qa/`](docs/qa/) (46 adet: kapak, tam ana sayfa, 11 bölüm, 12 lab, sözlük, komut föyü, kaynakça, sınav tanıtım/çalışma/sonuç, mobil ve tablet).

## Proje Yapısı

```
networking-tutorial/
├─ index.html                  Uygulama iskeleti (sidebar, topbar, main, footer, arama/modal/toast kökleri)
├─ src/
│  ├─ main.js                  Hash router, sayfa yönlendirme, window.__app test yardımcıları
│  ├─ styles.css               Tasarım sistemi: "gece NOC + sıcak kâğıt" hibrit arayüz, duyarlı düzen
│  ├─ labs.css                 Laboratuvarlar için koyu konsol bileşenleri ve lab'a özel düzenler
│  ├─ core/state.js            localStorage ilerleme, quiz/lab/sınav kaydı, sıfırlama, ilerleme yüzdesi
│  ├─ data/
│  │  ├─ chapters/ch00–ch12.js 13 bölümün içeriği (HTML blokları, hedefler, quizler, çıkarımlar)
│  │  ├─ chapters/index.js     Bölüm dizini ve yardımcılar
│  │  ├─ glossary.js           276 terim (Türkçe + İngilizce + kategori + bölüm)
│  │  ├─ commands.js           66 komut (Windows / Linux-macOS / Cisco IOS)
│  │  ├─ exam-extra.js         24 ek sınav sorusu
│  │  ├─ sources.js            50 kaynak, 5 grupta
│  │  └─ course.js             Fazlar, kazanımlar, hedef kitle
│  ├─ labs/
│  │  ├─ index.js              12 laboratuvar kaydı
│  │  ├─ shared.js             IPv4/CIDR matematiği, lab başlığı, durum yardımcıları
│  │  └─ (12 lab modülü)       paket-yolculugu, kablo-secici, ikili-ip, switch-vlan, yol-bulucu, tcp-port,
│  │                           dhcp-dns, wifi-plan, acl-atolye, noc-panosu, terminal, vaka-dosyalari
│  ├─ ui/
│  │  ├─ shell.js              Sidebar, topbar, footer, mobil menü, sıfırlama modalı
│  │  ├─ search.js             Ctrl/⌘+K komut paleti araması (bölüm, alt bölüm, lab, terim, komut)
│  │  ├─ diagrams.js           12 özgün SVG diyagram (OSI, kapsülleme, topolojiler, çerçeve, NAT, DNS…)
│  │  ├─ quiz.js               Açıklamalı mini test motoru
│  │  ├─ icons.js              SVG ikon kütüphanesi + marka işareti
│  │  └─ utils.js              escapeHtml, kopyalama, toast, modal, biçimlendirme
│  └─ views/                   home, chapter, labs, glossary, commands, sources, exam
├─ scripts/
│  ├─ verify-content.mjs       İçerik bütünlüğü doğrulayıcı
│  ├─ qa-screenshots.mjs       46 ekran görüntüsü + konsol hatası raporu
│  └─ quick-check.mjs          Hızlı rota/console duman testi
├─ tests/smoke.mjs             256 kontrollük Playwright uçtan uca test paketi
├─ public/favicon.svg          Marka ikonu
├─ docs/
│  ├─ ARASTIRMA-NOTLARI.md     Araştırma yöntemi, sürüm tespitleri, kaynak özetleri
│  ├─ QA-RAPORU.md             Test/görsel QA sonuçları ve bulgu-giderme günlüğü
│  └─ qa/                      46 ekran görüntüsü
└─ .github/workflows/deploy.yml  Verify + build + GitHub Pages dağıtımı
```

## Teknik Mimari

- **Bağımlılıksız çalışma:** üretim çıktısı statik HTML/CSS/JS'tir; harici CDN, API, ses/video veya backend yoktur. Yazı tipleri (`Space Grotesk`, `Manrope`, `JetBrains Mono`) `@fontsource-variable` ile paket içine gömülüdür.
- **Hash tabanlı yönlendirme:** `#/`, `#/bolum/:i`, `#/bolum/:i?sec=:j`, `#/lab`, `#/lab/:id`, `#/sozluk`, `#/komutlar`, `#/kaynakca`, `#/sinav`. GitHub Pages'te 404 yönlendirmesine ihtiyaç duymaz.
- **Durum yönetimi:** `localStorage` anahtarı `sifirdan-aga-v1`; bölümler, lablar, quiz en iyi skorları, sınav denemeleri (son 12), en iyi sınav skoru. İlerleme yüzdesi = (tamamlanan bölüm + tamamlanan lab) / 25.
- **Erişilebilirlik:** anlamsal başlık hiyerarşisi, `aria-*` etiketleri, klavye ile gezinilebilir quiz/sınav/palet, `Esc` ile kapanan çekmeceler, `prefers-reduced-motion`, yeterli renk kontrastı, `skip-link`.
- **Görsel dil:** koyu "NOC konsolu" kenar çubuğu ve laboratuvarlar + sıcak kâğıt tonlu okuma alanı; bölüm başına özel vurgu rengi; mono etiketler ve özgün SVG diyagramlar.
- **GitHub Pages:** `.github/workflows/deploy.yml` önce `npm run verify` ve `npm run build` çalıştırır, ardından `dist/` klasörünü Pages'e yayımlar. `vite.config.js` içinde `base: './'` olduğu için proje alt yolu (`/networking-tutorial/`) sorunsuz çalışır.

## Klavye Kısayolları

| Kısayol | İşlev |
|---|---|
| `Ctrl / ⌘ + K` | Sitede ara (bölüm, alt bölüm, lab, terim, komut) |
| `↑` / `↓` | Arama sonuçları arasında gez |
| `Enter` | Seçili arama sonucunu aç |
| `Esc` | Arama / modal / mobil menüyü kapat |
| Terminal labında `↑` / `↓` | Komut geçmişinde gez |

## Kalite ve Test

- `npm run verify` — 13 bölüm, 66 alt bölüm, 12 lab, 104 soruluk sınav havuzu (her grupta yeterli soru), 276 terim, 66 komut, 50 kaynak ve alan bütünlüğü doğrulanır.
- `npm test` — **256 kontrol**: tüm rotalar, arama, bölüm tamamlama/kalıcılık, mini test, 12 laboratuvarın uçtan uca görevleri, sözlük/komut/kaynak filtreleri, final sınavı akışı (cevapsız uyarısı, sonuç, inceleme, tekrar deneme, çıkış), ilerleme sıfırlama, mobil (390×844) ve tablet (768×1024) taşma kontrolleri, mobil menü, konsol hatası yokluğu.
- `npm run qa:shots` — 46 ekran görüntüsü; `docs/qa/console-errors.log` yalnızca hata varsa oluşur.
- Ayrıntılar: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md).

## Araştırma ve Kaynaklar

- Site içi kaynakça: [`#/kaynakca`](https://feaksel.github.io/networking-tutorial/#/kaynakca) — 50 kaynak, 5 grupta, resmî bağlantılarla.
- Araştırma yöntemi ve sürüm notları: [`docs/ARASTIRMA-NOTLARI.md`](docs/ARASTIRMA-NOTLARI.md) ve [`src/data/sources.js`](src/data/sources.js).
- Öne çıkan birincil kaynaklar: CompTIA Network+ N10-009 resmî sayfası/hedefleri ve ürün yol haritası; Cisco CCNA 200-301 v1.1/v2.0 sınav hedef PDF'leri ve CCNA sayfası; IETF RFC'leri (1918, 9293, 8200, 1035, 2131, 6335, 8446, 9000 vb.); IEEE 802.11 zaman çizelgesi; Wi-Fi Alliance 6 GHz ve WPA3 belgeleri; NIST CSF 2.0, SP 800-207, SP 800-61r3; KVKK; Cisco & Omdia 2026 Agentic AI araştırması; 2026 tarihli Türkiye ağ uzmanı ilanları.

## Sürüm ve Sınırlar

- İçerik ve sürüm bilgileri **18 Aralık 2026** itibarıyla doğrulanmıştır. Sertifika sürümleri/tarihleri (CCNA v2.0 → 3 Şubat 2027; Network+ V10 yol haritası Nisan–Haziran 2027), düzenlemeler ve ürün özellikleri değişebilir; sınav kaydı ve üretim değişiklikleri öncesinde birincil kaynakları kontrol edin.
- Sitede anlatılan güvenlik/saldırı bilgileri yalnızca savunma ve yetkili laboratuvar bağlantısıyla eğitim amaçlıdır. Başkalarının sistemlerinde izinsiz test yapmayın.
- Lablardaki RSSI/SNR ve hız sınıfı hesapları temsili log-mesafe modelleridir; gerçek RF ortamı için saha ölçümü gerekir.
- Sesli anlatım, video veya kullanıcı hesabı yoktur; tüm ilerleme yalnızca kullanıldığı tarayıcıda saklanır.

## Lisans

Kod MIT lisansı altındadır (bkz. [`LICENSE`](LICENSE)). Eğitim içeriği ve özgün diyagramlar © 2026 Furkan Emir Aksel; atıf verilerek eğitim amaçlı kullanılabilir. Kaynakça'daki üçüncü taraf belgeler kendi lisanslarına tabidir.
