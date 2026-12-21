# QA RAPORU — Sıfırdan Sertifikasyona — DO-178C'den DO-254'e

**Tarih:** 21 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, npm 11.13.0, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4
**Kapsam:** 13 bölüm / 54 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Tarihçe / Standartlar), 6 laboratuvar, bölüm sonu ve final kartları, mobil/tablet yerleşimi, üretim derlemesi ve hub site derlemesi.

> **Kapsam uyarısı:** Ders eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Standart metinleri kopyalanmamış; sürüm ve bölüm/seviye numaraları 2026 sonu itibarıyla kamuya açık otorite kaynaklarıyla doğrulanmıştır. Bağlayıcı kabul için güncel FAA/EASA/RTCA/SAE yayınları esas alınmalıdır.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|------|-------|-------|
| Görsel QA — 54 sahne (`%62` anı) | ✓ 54/54 render, **0 konsol hatası** | `docs/qa/ch00-s1.png` … `ch12-s5.png`; kontak sayfaları `docs/qa/_sheet-scenes-1.jpg` … `_sheet-scenes-6.jpg` |
| Kapak + UI ekran görüntüleri | ✓ 8/8 | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png`, `ui-ency-standards.png` |
| Laboratuvar görüntüleri | ✓ 6/6 | `lab-dal.png`, `lab-traceability.png`, `lab-lifecycle.png`, `lab-do160.png`, `lab-do254.png`, `lab-ewis.png`; `_sheet-labs.jpg` |
| Mobil (390×844) ve tablet (768×1024) | ✓ 7/7 — yatay taşma **0 px**, altyazı çakışması **0 px** | `mobile-cover/scene/drawer/lab.png`, `tablet-scene/drawer/lab.png`; `_sheet-device.jpg` |
| Smoke testleri (`npm test`) | ✓ **112/112** — boş portta `vite preview`, 0 başarısız, 0 konsol/sayfa hatası | `tests/smoke.mjs` |
| Sayısal/veri doğrulama (`npm run verify`) | ✓ **97/97** (78 sayısal/veri + 19 metin koruması) | `scripts/verify-numbers.mjs` |
| Üretim derlemesi (`npm run build`) | ✓ başarılı; JS 827,32 kB (gzip 262,47 kB), CSS 86,49 kB (gzip 23,70 kB) | `dist/` |
| Hub site derlemesi (`node scripts/build-site.mjs --only=sertifikasyon --skip-install`) | ✓ başarılı; 1 ders + hub → `_site/` (37,9 MB) | `_site/courses/sertifikasyon/` |
| Konsol hataları | ✓ sıfır (QA ve smoke testleri boyunca) | `console-errors.log` oluşmadı |
| Kapak görseli | ✓ `hub/cover.webp` 1200×675 WebP, **62.910 bayt** (≤ 120 KB) | `hub/cover.webp` (1600×900 `cover.png`'den Lanczos + kalite 88) |
| Görsel rötüş | ✓ **2 tam tur + 1 final spot-check** (bulgular §5–§7) | Tüm 54 kare yeniden üretildi ve doğrulandı |

> Vite'ın ">500 kB chunk" uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yüklenir; ilk yükleme yerel kaynaktan geldiği için gecikme yaratmaz.

### Ortam / komutlar

```bash
npm run dev                                          # 127.0.0.1:4173
npm run verify                                       # 97 kontrol (78 sayısal/veri + 19 metin koruması)
npm run build && npm test                            # 112 Playwright smoke testi (boş portta dist önizlemesi)
npm run qa:shots -- --all --ui --labs --device       # 54 sahne + kapak + 7 UI + 6 lab + 7 cihaz → docs/qa/
node scripts/build-site.mjs --only=sertifikasyon --skip-install   # depo kökünde hub + ders derlemesi
```

Her iki Playwright betiği de (`tests/smoke.mjs`, `scripts/qa-screenshots.mjs`) sabit port kullanmaz: boş bir port bulur, `vite preview` sunucusunu kendisi başlatır ve `finally` bloğunda kapatır. QA betiği ekran görüntüsünden önce CSS geçişlerini kapatır (`transition/animation: none`); gerçek tarayıcıda geçişler normal çalışır.

## 2. Smoke Testi Kapsamı (112 kontrol)

| # | Bölüm | Kontrol | Öne çıkan doğrulamalar |
|---|-------|--------:|-------------------------|
| 1 | Veri bütünlüğü ve kapak | 12 | 13 bölüm, 54 sahne, 54 manifest kaydı; toplam anlatım 44–55 dk aralığında (47:17); her bölümde 2 quiz; derinleşme içerikleri; kapak açık; kapsam uyarısı görünür |
| 2 | Yolculuğu başlat, oynat / duraklat | 5 | Kapaktan başlatma, otomatik oynatma, `#btn-play`, `Space` ile duraklat/yeniden başlat, sinema görünürlüğü |
| 3 | Sahne gezinme | 5 | İleri/geri düğmeleri, `Shift+←` / `Shift+→`, bölüm sınırları |
| 4 | Zaman çizelgesi tıklama | 2 | Segmente tıklayınca ilgili sahneye atlama ve tıklanan orana yakın zamana konumlanma |
| 5 | Hız, altyazı, ses ve klavye kısayolları | 14 | Hız döngüsü, CC, `C`, `M`, `S`; altyazı kelimelerinin dolu ve görünür olması; `B`, `D`, `L`, `Esc`; odaklı düğmede `Space`'in düğmeyi etkinleştirmesi |
| 6 | Ansiklopedi | 17 | KaTeX'li derinleşme; 2 soruluk mini testte doğru ceplarla 2/2 skor, açıklamalar, `localStorage` kaydı; sözlükte 189 terim + arama; tarihçede 15 durak + görseller + görselin metin sütununa taşmaması; Standartlar sekmesinde 14 belge kartı; `Esc` ile kapatma |
| 7 | Bölümler çekmecesi | 2 | 13 kart, karta tıklayınca bölümü açma + çekmeceyi kapatma, aktif bölüm güncellemesi |
| 8 | 6 laboratuvar + mantık | 39 | Her labın açılışı, canvas ve kontrol sayısı, gezinmede aktiflik, etkileşimler, kapanış; gezinme çubuğuyla lab değiştirme; "İlgili bölümü aç" akışı; **DAL labı**: hedef/olasılık karşılaştırması, ortak neden (CCA) uyarısı ve sınırda `⚠ Sınırda · CCA şart` durumu, DO-254 seviyesi, TQL rehberi; **İzlenebilirlik**: kopuk HLR, yetim kod, başarısız test onarımı ve çizge kapsama/bulgu sayıları; **DO-178C yaşam döngüsü**: seviyeye göre kanıt listesi ve SOI kapıları; **DO-160G**: uçak tipi + bölge + kompozit → Bölüm 4 kategorisi (A1…E2), pin enjeksiyonu dalga değerleri; **DO-254**: FPGA/ASIC/CBA/basit mantık, seviye, araç türü ve bağımsız doğrulama anahtarıyla nitelendirme kararı; **EWIS**: 4×10 madde, ağırlıklı puan, açık kritik madde, risk seviyesi |
| 9 | Bölüm sonu kartı, final kartı ve devam | 9 | Bölüm bitince kapanış kartı, "Sıradaki bölüm" duyurusu, "Sonraki Bölüm" ile 01'i açma; final kartında "Yolculuk Tamamlandı", ders adı, kapsam uyarısı ve yeniden başlat; kapaktan devam; yenileme sonrası "Kaldığın yerden devam et" ve kaldığı bölüm/sahneye dönüş |
| 10 | Mobil ve tablet yerleşimi | 6 | Mobil dikey (390×844), mobil yatay (844×390), tablet dikey (768×1024): yatay taşma yok + altyazı sahneyle ve ekranla çakışmaz |
| 11 | Konsol / sayfa hataları | 1 | Test boyunca 0 konsol veya sayfa hatası |
| | **Toplam** | **112** | **112 geçti, 0 başarısız** |

## 3. Sayısal ve Veri Doğrulaması (`npm run verify` — 97/97)

78 sayısal/veri kontrolü + 19 metin koruması. Başlıca doğrulanan örnekler:

- **Standart atmosfer (ISA):** Troposferde $p = 101{,}325\,(1 - 2{,}25577\times10^{-5}h)^{5{,}25588}$ kPa; 11 km üstünde $p = 22{,}632{,}1\,e^{-(h-11000)/6341{,}62}$ Pa. 15.000 ft = 57,18 → **57,2 kPa**; 25.000 ft = 37,60; 35.000 ft = 23,84; 50.000 ft = 11,60; 55.000 ft = 9,12; 70.000 ft = 4,43 → ders görsellerindeki yuvarlanmış değerlerle (57,2 / 37,6 / 23,8 / 11,6 / 9,1 / 4,4) ±0,08 kPa içinde uyumlu.
- **Sıcaklık çevrimi:** −55 → +70 °C = 125 °C fark; 5 °C/dk → 25 dk, 10 °C/dk → 12,5 dk, 2 °C/dk → 62,5 dk.
- **DO-178C hedef/bağımsızlık:** 30/71 = %42,25; 18/69 = %26,09; 5/62 = %8,06; 2/26 = %7,69; 66/69 = %95,65. MC/DC: $n$ bağımsız koşul için en az $n+1$ test (4 → 5, 3 → 4).
- **DO-160G pin enjeksiyonu:** kaynak empedansı $V_{oc}/I_{sc}$: 600/24 = 25 Ω, 1500/60 = 25 Ω, 750/150 = 5 Ω, 3200/128 = 25 Ω, 1600/320 = 5 Ω; Seviye 3/4/5 dalga tablosu (24 A–1600 A / 128 V) kamuya açık Tablo 22-2 özetleriyle uyumlu.
- **EWIS:** 28 V, 5 A, 20 m gidiş-dönüş, 2,5 mm² bakır ($\rho = 0{,}0175\ \Omega\cdot\text{mm}^2/\text{m}$): $R = 0{,}14\ \Omega$, $\Delta V = 0{,}70\ \text{V}$ (%2,5); 8 A'de 1,12 V (%4); 20 A × 0,6 demet derating = 12 A.
- **Olasılık / CCA:** $10^{-5}\times10^{-5}=10^{-10}$/sa; $\beta=0{,}05$ ile toplam $2\times10^{-5}$ → ortak neden $10^{-6}$/sa (bağımsız çarpıma göre 10.000× baskın); $4\times10^{-10}+5\times10^{-8}=5{,}04\times10^{-8}\le10^{-7}$. 120 uçak × 3.000 sa = $3{,}6\times10^{5}$ sa/yıl; $10^{-9}$ hedefte üst sınır $3{,}6\times10^{-4}$ olay/yıl, 10 yılda $3{,}6\times10^{-3}$.
- **DO-254 / FIT:** 250 FIT = $2{,}5\times10^{-7}$/sa; iki bağımsız kanalın çarpımı $6{,}25\times10^{-14}$/sa. Kapsama örnekleri: 1.140/1.200 = %95, 456/480 = %95, 342/360 = %95, 154/160 = %96,25.
- **Otomasyon karşılaştırması:** Manuel 120 test × 15 dk = 30 adam-saat/tur; ayda 16 tur = 480 adam-saat. Otomatik tur 40 dk koşum + 4 sa inceleme = 4,667 sa; ayda 74,67 sa; kazanç ≈ 405,33 adam-saat/ay. 500 test × 20 dk = 166,67 sa yeniden koşum.
- **Veri bütünlüğü:** 13 bölüm, 54 sahne, 54 manifest kaydı, 26 quiz, 189 sözlük terimi (`t/en/cat/ch/d`), **92.174 karakter** derinleşme (13 dosya; en kısa 5.552, en uzun 8.607), 15 tarihçe durağı (10 fotoğraflı), 17 WebP fotoğraf (tümü ≤ 180 KB), 6 lab, 14 standart kartı.
- **19 metin koruması:** kapsam uyarısının kapak/ch00/ch12/deep00'da kalması; DO-254A/ED-80A ve DO-160H'ın "yayımlanmadı" durumu; 14 CFR 21.601 atfı; TSOA'nın "tasarım + üretim onayı" olarak anlatılması; DO-160G Bölüm 4 içeriği; sürüm kayması kavramı; ARP4754B/2023'ün standartlar haritasında olması; DO-254 tanıma durumu; "Gigabit", "lorem/TODO" ve yanlış "TSO'lu cihaz uçağı onaylar" ifadelerinin bulunmaması; telekom anlatımının kopyalanmamış olması.

## 4. Görsel QA Yöntemi

1. `npm run build` ile üretim paketi alınır; QA betiği boş portta `vite preview` başlatır.
2. `--all` ile her sahneye `t = 0.62` anında gidilir, animasyonlar dondurulur ve 1280×720 kare alınır; aynı anda konsol/sayfa hataları toplanır.
3. `--ui` ile kapak ve 7 UI görüntüsü (sinema, Bölümler, Derinleşme, Mini Test, Sözlük, Tarihçe, Standartlar), `--labs` ile 6 lab, `--device` ile mobil/tablet görüntüleri alınır; cihaz çekimlerinde yatay taşma ve altyazı çakışması piksel cinsinden ölçülür.
4. 54 sahne 3×3 kontak sayfalarına (`_sheet-scenes-1…6.jpg`), UI/lab/cihaz görüntüleri ayrı sayfalara dizilir; her sayfa tek tek incelenir, şüpheli kareler 1280×720 tam çözünürlükte ve gerekirse kırpılarak doğrulanır.
5. Bulgular düzeltildikten sonra **tam tur** yeniden çalıştırılır; düzeltilen kareler ve komşu sahneler yeniden incelenir.

## 5. Görsel Rötüş Turu 1 — Bulgular, Düzeltmeler, Doğrulama

| # | Dosya / sahne | Bulgu | Düzeltme | Doğrulama |
|---|---------------|-------|----------|-----------|
| 1 | `ch04.js`, `ch05.js`, `ch09.js`, `ch11.js` | Tanımsız renk sabitleri (ör. `GD is not defined`, `ReferenceError`) bazı sahnelerde çizimi yarıda kesiyor ve konsola hata düşürüyordu | Kullanılan sabitler dosyalardaki tanımlı palet sabitleriyle değiştirildi | 54/54 sahne 0 konsol hatası; `npm test` konsol kontrolü |
| 2 | `ch08.js` (`bPath`) | Kablo demeti kesişim noktaları için `s` parametresi `[0,1]` dışına çıktığında bağlantı çizgileri demetin dışına ekstrapole ediliyordu | `clamp(s, 0, 1)` eklendi; bağlantı noktaları demet üzerinde kaldı | `ch08-s2.png` |
| 3 | `ch01.js` s2 (FAA ve 14 CFR) | Alt "Uyumluluk nasıl gösterilir?" akış paneli sahnenin alt kenarından kırpılıyor, son kutu görünmüyordu | Dikey yerleşim yeniden düzenlendi; panel ve dört kutu kadraj içine alındı | `ch01-s2.png` |
| 4 | `ch03.js` s1 (Güvenlik Değerlendirme Süreci) | Tehlike/etki kartları bölgesindeki etiket ile akış başlığı çakışıyordu | Şiddet kartları 2 satırlı düzene alındı, etiketler ayrıştırıldı | `ch03-s1.png` |
| 5 | `ch06.js` s4 (IP, COTS ve Araçlar) | Sağ panelde karar akışı ile alt "araç akışı" şeridi üst üste biniyor, açıklama notu kutulara değiyordu | Karar düğümleri ve alt şerit yeniden konumlandırıldı; çakışan not kaldırıldı | `ch06-s4.png` |
| 6 | `ch07.js` s2 (Sıcaklık, Yükseklik, Nem) | Standart atmosfer eğrisinde basınç değerleri iki kez yazılıyor, eksen/etiketler ile kategori rozetleri çakışıyordu | Yinelenen sayısal etiketler kaldırıldı; nokta etiketleri ve eksen yazıları ayrıştırıldı | `ch07-s2.png` |
| 7 | `ch09.js` s1 (TSO Nedir?) | Yetkilendirme akışı sıkışık ve açıklama satırları kutulara taşıyordu | Akış 5 numaralı aşama satırı olarak yeniden çizildi; sol kavram kartları ve alt not panel içine alındı | `ch09-s1.png` |
| 8 | `ch09.js` s4 (Onay Ailesi) | Alt "Hangi onay?" akışındaki `C of A` düğümü metni ve açıklaması komşu kutuya taşıyordu | `C of A` ayrı sağ kutuya alındı; akış okları ve kutu genişlikleri dengelendi | `ch09-s4.png` |
| 9 | `ch10.js` s2 (İzlenebilirlik Matrisi) | Özet kartındaki rozet ile yüzde göstergesi çakışıyor; özet sayıları matristeki bağlantı durumuyla tutarsızdı | Rozet ayrı satıra alındı; kapsama `%87`, bağlantılar `5/6`, yeşil testler `3/5`, bulgular `5/5` matris çizgesinden türetilerek hizalandı | `ch10-s2.png` |
| 10 | `src/engine/draw.js` (`photoCard`) | Uzun Wikimedia Commons atıf/lisans satırları fotoğraf panelinin dışına taşıyor ve iki satır üst üste biniyordu | Lisans/atıf metni ölçülerek en fazla 2 satıra sarılıyor; panel yüksekliği ve alt bilgi şeridi buna göre ayrıldı | Fotoğraf içeren tüm sahneler (`ch00-s1`, `ch01-s2/s3/s4`, `ch02-s4`, `ch04-s1`, `ch06-s4`, `ch07-s1/s3`, `ch08-s1/s3`, `ch09-s1/s2`, `ch12-s1/s4`) |
| 11 | `src/styles.css` (mobil kapak) | 390×844 kapakta büyük başlık "SERTİFİKASYONA" yatayda taşıyor, sağ kenardan kırpılıyordu | `@media` kurallarıyla kapak başlığı ölçeği/harfliği ve istatistik satırı dar ekrana uyarlandı | `mobile-cover.png`: yatay taşma **0 px** |
| 12 | `src/labs/dal.js`, `traceability.js`, `do160.js`, `ewis.js` | Lab yan panellerinde/not satırlarında metinler kontrol satırlarına ve panel alt kenarına biniyordu | Panel içi satır aralıkları, punto ve konumlar yeniden düzenlendi; taşan açıklamalar kısaltıldı | 6 lab görüntüsü (`lab-*.png`), `_sheet-labs.jpg` |
| 13 | `ch11.js` s2 (Model Tabanlı Geliştirme) | Sağ paneldeki sıkıştırılmış kapanış notu panel alt kenarından taşıyordu | Not kısaltıldı ve panel içine hizalandı | `ch11-s2.png` |

## 6. Görsel Rötüş Turu 2 — Bulgular, Düzeltmeler, Doğrulama

İlk tur düzeltmelerinden sonra tüm 54 sahne, kapak, 7 UI sekmesi, 6 lab ve 7 cihaz görüntüsü **yeniden üretilip** tam çözünürlükte incelendi. Kalan bulgular:

| # | Dosya / sahne | Bulgu | Düzeltme | Doğrulama |
|---|---------------|-------|----------|-----------|
| 1 | `ch07.js` s2 | İlk turdan sonra kalan yinelenen rakam etiketi ve alt eksen açıklamasındaki çakışma | Etiketler tekilleştirildi; `A–B–C–D–F–E` açıklaması eksen altına ayrı satıra alındı | `ch07-s2.png` |
| 2 | `ch06.js` s4 | Sağ panel altındaki not, alt akış şeridinin başlığına değiyordu | Çakışan not kaldırıldı; akış şeridi ve TQL satırı arasında nefes payı bırakıldı | `ch06-s4.png` |
| 3 | `ch01.js` s2 | Alt akış şeridinde kutular arası ok/boşluk dengesizliği ve alt notun panel kenarına yaklaşması | Kutu genişlikleri eşitlendi, akış okları ortalandı, alt not içeri alındı | `ch01-s2.png` |
| 4 | `src/labs/dal.js` | Hedef karşılanıyor görünürken ortak neden katkısı (CCA) yüksek olduğunda durum metni `✓ Hedef karşılanıyor` diyor, alttaki açıklama ise CCA şartından söz ediyordu | Durum `⚠ Sınırda · CCA şart` olarak ayrıldı; açıklama metni CCA, fiziksel ayrım ve bağımsızlık kanıtını vurgulayacak şekilde yazıldı | `lab-dal.png`; smoke testinde DAL labı durum/açıklama doğrulaması |
| 5 | `src/labs/traceability.js`, `do160.js`, `ewis.js` | İlk turda düzeltilen panel metinlerinin dar yükseklikte son satırlarının hâlâ kontrol satırlarına yaklaştığı görüldü | Satır yükseklikleri ve punto bir kademe daha düşürüldü; kısaltılan etiketler tek satıra sığdırıldı | `lab-traceability.png`, `lab-do160.png`, `lab-ewis.png` |
| 6 | `tests/smoke.mjs` | "Lab sayısı" kontrolü bölüm başına lab atamasını saydığı için 6 yerine 8 gösteriyordu | Kontrol benzersiz lab kimliklerini sayacak şekilde düzeltildi (`new Set(...)`) | `npm test`: 112/112 |
| 7 | `hub/cover.webp` | Hub kartı için 1200×675 ve ≤ 120 KB kapak gerekiyordu | `docs/qa/cover.png` (1600×900) Lanczos ile 1200×675'e ölçeklenip WebP kalite 88 ile kaydedildi: **62.910 bayt** | Boyut/format kontrolü: 1200×675 WEBP |

### Final spot-check (Tur 2 sonrası)

Tüm kontak sayfaları (`_sheet-scenes-1…6.jpg`, `_sheet-ui.jpg`, `_sheet-labs.jpg`, `_sheet-device.jpg`) yeniden incelendi; `ch09-s1.png` sol alt panelde kalan bir kırpılma yakalandı:

| # | Dosya / sahne | Bulgu | Düzeltme | Doğrulama |
|---|---------------|-------|----------|-----------|
| 1 | `ch09.js` s1 | Sol alt panelde `LODA` kartının alt kenarı, panel altındaki "TSO bir cihaz sınıfının asgari performansını tanımlar." notunun üzerine biniyor ve not panel kenarında kesiliyordu | Kart yüksekliği 52 px, dikey adım 62 px'e çekildi (kartlar 478 / 540 / 602); not baseline 682'ye alındı; kullanılmayan boş metin çağrısı kaldırıldı | `ch09-s1.png` (tam kare + kırpılmış doğrulama); ardından tam QA turu yeniden çalıştırıldı |

## 7. Cihaz ve Responsive Doğrulama

| Görüntü | Boyut | Yatay taşma | Altyazı çakışması | Not |
|---------|-------|------------:|------------------:|-----|
| `mobile-cover.png` | 390×844 | 0 px | — | Başlık, istatistikler ve "Yolculuğu Başlat" kadraj içinde |
| `mobile-scene.png` | 390×844 | 0 px | 0 px | `ch02-s2` sahnesi + altyazı; konsol tek satırda |
| `mobile-drawer.png` | 390×844 | 0 px | 0 px | Sözlük çekmecesi; arama ve terim kartları kaydırılabilir |
| `mobile-lab.png` | 390×844 | 0 px | 0 px | DO-160G labı; kontroller alt alta |
| `tablet-scene.png` | 768×1024 | 0 px | 0 px | `ch02-s2` sahnesi |
| `tablet-drawer.png` | 768×1024 | 0 px | 0 px | Sözlük çekmecesi |
| `tablet-lab.png` | 768×1024 | 0 px | 0 px | DO-160G labı |

`npm test` ayrıca mobil dikey (390×844), mobil yatay (844×390) ve tablet dikey (768×1024) için taşma ve altyazı çakışmasını ayrı kontrol eder (6/6 geçti). QA betiği cihaz çekimlerinde aynı tarayıcı bağlamında ilerleme kaydını korur; bu nedenle `mobile-cover.png` üzerinde "Kaldığın yerden devam et" satırı görülebilir — bu, temiz bağlamda görünmeyen bir devam durumudur, hata değildir.

## 8. Ses ve Altyazı Doğrulaması

| Kalem | Sonuç |
|-------|-------|
| Motor / ses | `yazgi` (`yazgi-tts-1`), `yazgi:male-01` |
| Sahne kapsaması | **54/54** MP3 + `public/audio/manifest.json` |
| Toplam süre | **2.837,1 sn = 47:17** (hedef aralık 40–55 dk) |
| Format | 96 kbps mono MP3; toplam ses klasörü ≈ 32,5 MB |
| Kelime zamanlaması | Tüm sahnelerde mevcut; sahne başına 87–126 kelime kaydı |
| Zamanlama kapsaması | Kelime aralıkları sahne süresinin **%97,2–%100**'ünü kapsar (en düşük `ch04-s2` %97,2) |
| Telaffuz denetimi | `scripts/generate_audio.py --dry-run`: 54 sahne, şüpheli kalıntı 0 (DO-178C, DO-254, DO-160G, ARP4754A/B, ARP4761A, ED-12C, TSO/TSOA/LODA/ETSO, EWIS, TQL, MC/DC, TSO-C153a vb. özel sözlükte) |
| Anlatı metni çıkarımı | `extract-narration.mjs` → `script/narration.json` (54 sahne, 5.685 kelime); canlı `src/data` anlatılarıyla birebir aynı (0 fark); manifestte 5.622 kelime kaydı |
| Altyazı davranışı | `captions.js` eşleşmeyen token'ları monoton biçimde komşu eşleşmelere paylaştırır; smoke testinde altyazı kelimeleri dolu ve görünür doğrulanır |
| Sessiz geri dönüş | Ses dosyası eksik/bozuksa sahne süresi korunarak sessiz zamanlayıcı moduna düşülür |

Ses tek seferde, global TTS kilidi (`node ../../scripts/tts-lock.mjs`) altında üretildi; sonradan anlatı metinleri değiştirilmediği için MP3'ler ile manifest ve ekran metinleri senkrondur.

## 9. İçerik ve Görsel Kaynak Doğrulaması

- **17 Wikimedia Commons fotoğrafı** (`public/img/history/*.webp`): tümü Public Domain, CC0 veya CC BY-SA (2.5 / 3.0 / 3.0 IGO / 4.0) lisanslı; toplam ≈ 2,26 MB, en büyük dosya 182.812 bayt (178,5 KB), en küçük 48.896 bayt; genişlik ≤ 1400 px. Metadata `public/img/history/_downloads.json`, lisans/atıf tablosu `docs/KAYNAKCA.md` içindedir.
- **Kullanım:** 16 fotoğraf bölüm sahnelerinde (köşe atfıyla), `dc3.webp` yalnızca tarihçede; tarihçenin 10 durağında gerçek fotoğraf, 5 durağında tipografik zaman çizelgesi görseli vardır.
- **Standart sürümleri (2026 sonu):** DO-178C (2011) + DO-330/331/332/333; DO-254 (2000; AC 20-152A / AMC 20-152A); DO-160G (2010, Change 1); ARP4754A (2010) → ARP4754B (2023); ARP4761 (1996) → ARP4761A (2023). DO-254A/ED-80A ve DO-160H geliştirilmektedir, yayımlanmamıştır; uygulamada bu durum açıkça belirtilir. ARP4754B/ARP4761A tanıması program bazında teyide tabidir.
- **Standartlar Haritası:** 14 belge kartı (DO-178C, DO-330, DO-331/332/333, DO-254, DO-160G, ARP4754A/B, ARP4761/4761A, DO-326A, DO-278A vb.) sürüm, durum ve kapsam notlarıyla "Standartlar" sekmesinde sunulur.
- **Derinleşme:** 13 dosya, toplam **92.174 karakter**; her dosyada KaTeX'li formüller, en az 3 çözümlü örnek, sık hata ve saha notu bulunur.

## 10. Erişilebilirlik ve UX Notları

- Tüm temel işlevler klavyeyle erişilebilir: `Space`, oklar, `N/S/C/M/B/D/L/F/Esc`; kapakta `Enter`/`Space` ile başlatma; odaklanmış bir düğmede `Space` önce düğmeyi etkinleştirir (global oynat/duraklat çalmaz).
- Çekmeceler ve lab katmanı `role="dialog"`/`aria-modal`, odak tuzağı (`Tab`) ve kapanışta tetikleyici öğeye odak dönüşü uygular; canlı bölge (`#sr-status`) ve `aria-live` altyazı bulunur.
- Zaman çizelgesi `role="slider"` + `aria-valuenow`; ok tuşlarıyla ±2 sn sarma yapılabilir.
- `prefers-reduced-motion` tercihinde dekoratif hareketler azaltılır.
- Sözlük araması büyük/küçük harf ve Türkçe karakter duyarsız çalışır (İ/ı dahil test edildi).
- Bölüm paletleri CSS değişkenleriyle değişir; koyu "gece laboratuvarı" temasında metin/kontrast yüksek tutulur.

## 11. Bilinen Sınırlar / Kalan Notlar

- **Tarayıcı kapsamı:** Test ve QA yalnızca Windows'ta Chrome/Edge (Playwright-core 1.66, headless) ile yapıldı; Firefox ve Safari için ek duman testi yapılmadı.
- **Ekran görüntüleri:** QA betiği CSS geçişlerini dondurarak kare alır; canlı tarayıcıda geçiş/animasyon hızları gerçek zamanlıdır. Görüntüler 1280×720 sinematik tuvalden alınır.
- **Chunk boyutu:** JS tek pakette 827,32 kB (gzip 262,47 kB); Vite uyarısı bilinçli kabul edildi (tek sayfa, tüm çiziciler + KaTeX).
- **Laboratuvarlar:** Tüm lab çıktıları eğitim amaçlı temsilî/sayısal hesaplamalardır; gerçek bir sertifikasyon programının onayı veya resmî uyumluluk beyanı değildir. Kritik güvenlik hedefleri ve kategoriler gerçek projede otorite/onaylı prosesle belirlenir.
- **Standart sürüm kayması:** DO-254A, DO-160H ve ARP4754B/ARP4761A tanıma durumu değiştiğinde `src/data/standards.js`, ilgili bölüm/derinleşme dosyaları, `scripts/verify-numbers.mjs` metin korumaları ve `docs/KAYNAKCA.md` birlikte güncellenmelidir.
- **Fotoğraf lisansları:** CC BY-SA lisanslı görsellerin türev kullanımlarında aynı lisans ve atıf korunmalıdır; ticari kullanım öncesi her dosyanın Commons sayfasından güncel lisansı teyit edilmelidir.
- **Ses:** Anlatım tek sürüm olarak üretilmiştir (47:17); metin değiştirilirse ilgili sahnelerin `generate_audio.py --only <id>` ile yeniden üretilmesi ve manifestin güncellenmesi gerekir.
