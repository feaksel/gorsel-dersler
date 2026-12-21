# QA Raporu — Sıfırdan PCB'ye: Şemadan Üretime

**Tarih:** 21.12.2026 · **Dal:** `t3/pcb-kursu-semadan-uretime` · **Kapsam:** `courses/pcb/`

Bu rapor üç rötüş eksenini belgeler: (1) doğruluk rötüşü — formüller, sabitler, standartlar, veri tutarlılığı; (2) görsel rötüş — kapak, 54 sahnenin %62 kareleri, kullanıcı arayüzü (UI), 6 laboratuvar, kontak sayfaları; (3) cihaz rötüşü — mobil 390×844 ve tablet 768×1024. İki tam görsel tur yapılmış, ikinci turda yeni bulgular da yakalanıp düzeltilmiştir.

## 1. Özet Sonuçlar

| Kapı / komut | Sonuç | Kapsam |
|---|---|---|
| `npm run verify` | **143 / 143 geçti** | Birimler, bakır/iz, IPC-2221 akım, stackup, dielektrik kayıp, mikroşerit/stripline/diferansiyel empedans, yansıma, dönüş yolu, PDN, kapasitör SRF, termal via, DRC, bring-up, veri bütünlüğü, metin korumaları |
| `npm test` | **119 / 119 geçti**, 0 başarısız | `dist/` derleme + boş portta `vite preview`; kapak→oynatma, sahne geçişi, zaman çizelgesi, hız/CC/ses, kısayollar, altyazı doluluğu, KaTeX, quiz + `localStorage`, sözlük, tarihçe, 13 bölüm çekmecesi, 6 lab (açma, etkileşim, kapatma, “İlgili bölümü aç”), kapanış/final kartları, yenilemede devam, mobil/tablet taşma, sıfır konsol hatası |
| `npm run qa:devices` | **90 / 90 geçti** | Cihaz başına 45 kontrol: kapak (3), sinema (3), bölümler çekmecesi (1), ansiklopedi çekmecesi (1), 6 lab × 6 (taşma, sahne konumu, tuval boyutu, kaydırılabilirlik, ipucu, kaydırma sonrası sayfa taşması), konsol (1) |
| `npm run qa:shots -- --all --ui --labs` | **54 sahne + kapak + 7 UI + 6 lab karesi**, konsol hatası yok | `docs/qa/` |
| `npm run qa:devices` görselleri | **20 cihaz karesi** (10 mobil + 10 tablet) + 4 kontak sayfası | `docs/qa/mobil-*.png`, `tablet-*.png`, `_sheet-*.jpg` |
| Dinamizm kontrolü | **54 / 54 sahne** iki farklı zaman noktasında (28% ve 72%) farklı kare üretti | Hareket/animasyon her sahnede görünür |
| `npm run build` | Temiz | Uyarı yok (`chunkSizeWarningLimit: 1000`); `index.js` 899,07 kB (gzip 285,39 kB), CSS 85,10 kB (gzip 23,44 kB) |
| `node scripts/build-site.mjs --only=pcb --skip-install` (worktree kökü) | Başarılı | `[build] courses/pcb: hazır (2.0 sn)` · `1 ders + hub → _site/ (36.4 MB)`; `course.json` + `hub/cover.webp` kabul edildi |
| Görsel QA arşivi | **106 dosya, ~34 MB** | `docs/qa/` (kapak, 54 sahne, 7 UI, 6 lab, 20 cihaz, 18 kontak/iletişim sayfası) |

**Veri özeti:** 13 bölüm · 54 sahne · 44:03 ses (2643,02 s; 54 MP3 + `manifest.json`, `yazgi-tts-1` / `yazgi:male-01`) · 123.643 karakter KaTeX'li derinleşme (her bölümde ≥ 3 çözümlü örnek + “sık yapılan hata” + “sahadan not”) · 26 açıklamalı soru · 159 terim · 16 duraklı tarihçe (16 fotoğraf) · toplam 23 Wikimedia fotoğrafı (PD/CC0/CC BY/CC BY-SA) · 6 lab · 5 ansiklopedi sekmesi (Kontrol Listesi dahil) · `hub/cover.webp` 1200×675, 52,2 KB (≤120 KB).

---

## 2. Doğruluk Rötüşü (bulgu → düzeltme → doğrulama)

Kaynaklar `docs/KAYNAKCA.md` ve `docs/arastirma/` altındadır. Tüm sayısal örnekler `src/engine/em.js` ve `src/labs/*.js` içindeki saf fonksiyonlardan gelir; `scripts/verify-numbers.mjs` aynı fonksiyonları çağırır.

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| D1 | 06. bölüm derinleşme Örnek 3'te ara adım `ln(5,621)` yazılıydı; gerçek oran `1,196/0,235 = 5,089` ve `36,408×ln(5,089) = 59,2 Ω` | Ara adım `ln(1,196/0,235) = ln(5,089) = 1,627 → 59,2 Ω` olarak düzeltildi | `verify` metin koruması `5{,}621` yasaklandı; `em.js` `microstripZ0(w=0,25,h=0,2,t=0,035,er=4,3) = 59,24 Ω`; 90 Ω diferansiyel örnek `verify`te 90,8 Ω |
| D2 | 05. bölüm derinleşmede 100 nF / 10 µF empedans örneğinin ilk taslak değerleri (0,314 Ω · 0,21 Ω · 0,126 Ω) ESL/ESR modeliyle uyuşmuyordu | Değerler `X = 0,3142 − 0,0159 = 0,298 Ω`, paralel bank `≈ 0,202 Ω`, düşük ESL'de `≈ 0,110 Ω` olarak yeniden hesaplandı | `verify` eski değerleri yasaklıyor; `EM.capImpedance(100 nF, 0,5 nH, 10 mΩ, 100 MHz) = 0,2984 Ω` |
| D3 | 02. bölüm derinleşmede 6 katman stripline genişliği `w ≈ 0,19 mm`, 02-s3 kartında `0,17 mm` yazıyordu; 6 katman lab hesabıyla tutarsızdı | Derinleşme ve kart `0,20 mm (stripline)` olarak hizalandı; gerekçe: `b ≈ 0,58 mm`, `w ≈ 0,20 mm` | `verify` `0{,}19` yasaklı; `computeStackup(6 katman)` 50 Ω stripline genişliği 0,201 mm (`st6.wStripline = 0,201 mm` tolerans 0,003) |
| D4 | 03. bölüm derinleşmede diferansiyel örnekte eski `0,075` ara değeri kalmıştı | Örnek `Zdiff = 2×59,2×(1−0,48e^(−0,72)) = 90,7 Ω` (s=0,15 mm) ve 100 Ω için `s ≈ 0,24 mm` olarak temizlendi | `verify` `0{,}075` yasaklı; `diffMicrostripZdiff` 90,8 Ω / 100,5 Ω |
| D5 | 08-s2'de 9 termal via çizimi üst üste biniyordu; `θ_ja`/`Tj` okuması 9 via direnciyle tutarsız görünüyordu | 9 via tek sıra (x = 290 + i×37) çizildi; `θ_ja = r9 + 4,5 + 8 ≈ 32 K/W`, `Tj = 50 + 2×32 = 114 °C` (sınır 125 °C altında); 08-s1 örneği `Tj = 100 °C` ayrı model olarak korundu | `verify` termal via testleri: tek via 176,4 K/W, 9 via 19,6 K/W; sahne metni ve deep ch08 formülleriyle uyumlu |
| D6 | `ch00-s1` fotoğraf atfı “M. Amirecoy” iken Commons metadata yazarı “Amirecoy” | Alt metin `Amirecoy, CC BY-SA 4.0` olarak düzeltildi | `_downloads.json` ile karşılaştırıldı; `ch00-s1.png` yeniden üretildi |
| D7 | Standart numaraları, tipik değerler ve formül geçerlilik aralıkları bağımsız kaynaklarla karşılaştırıldı | IPC-2141A/Wadell, Hammerstad–Jensen 1980, IPC-2221B, IPC-2152, IPC-6012E, IPC-A-610H, IEC 61000-4-2:2008, IEC 60664-1:2020 ve FR-4/bakır kaynakları `KAYNAKCA.md` + 2 araştırma notuna işlendi; tablo/örnek değerler “örnek” olarak etiketlendi | `docs/arastirma/01-empedans-stackup-pdn.md`, `02-esd-izolasyon-termal-standartlar.md`; `verify` 143 kontrol (dielektrik kayıp 0,479/0,959 dB/inç, PDN 5 mΩ, SRF 22,51 MHz, vb.) |
| D8 | 02-s2 etiketleri önce panel içi sağ kenara taşındığında alt etiket pres plakası/ısı noktalarına biniyordu | Etiketler plakaların sağ dışına sabit sütuna alındı (`x = cx+cw+52`, üst `topY−11`, alt `botY+23`) | 02-s2 karesi yeniden çekildi; taşma/çakışma yok |

---

## 3. Görsel Rötüş — Tur 1 (tüm sahneler, kapak, UI, lablar)

Yöntem: `qa-screenshots.mjs --all --ui --labs` ile 54 sahnenin %62 karesi, kapak, UI sekmeleri ve 6 lab çekildi; 13 bölüm kontak sayfası (`_sheet-ch00..12.jpg`) ve lab kontak sayfası incelendi. 1080p sahnelerde 1284×722 kırpılmış kareler kullanıldı.

| Bulgu | Düzeltme | Durum |
|---|---|---|
| 01-s3: blok bağlantı çizgileri blok başlıklarının üzerinden geçiyordu | Bloklar çizilmeden önce bağlantı çizgileri ve ortalanmış `5V/3V3/D+/D−/I2C` etiketleri çizilecek şekilde sıra değiştirildi | ✓ 01-s3 |
| 02-s3: “6 KATMAN” kartında `w50: 0,17 mm (stripline)` yazıyordu | `0,20 mm (stripline)` (D3 ile uyumlu) | ✓ 02-s3 |
| 03-s2: `h = 0,20 mm` panel dışına taşıyor, `İz (L1)`/`t = 35 µm` üst üste biniyordu | `h` sağa hizalı (x=660); `İz (L1) · t = 35 µm` sağa hizalı (x=292) | ✓ 03-s2 |
| 03-s3: `b = 0,36 mm` kırpılıyor; karşılaştırma tablosu sağdan taşıyordu | `b` içeri alındı (sx+14); tablo değerleri kısaltıldı (`Zayıf`, `Mükemmel`, `Çok düşük` …) ve 11,8 px'e çekildi | ✓ 03-s3 |
| 04-s3: sağ alttaki “Anti-pad…” açıklaması üçüncü not kartına biniyordu | Gereksiz tekrar açıklama kaldırıldı (kavram kartlarda ve derinleşmede mevcut) | ✓ 04-s3 |
| 05-s2: montaj kartlarında “GND düzlemi” ve alt açıklama kart sınırını aşıyordu | Kartlar 232×180'e büyütüldü; pad/via/düzlem ve açıklama içeri alındı | ✓ 05-s2 |
| 06-s2: skew okuması `-0,0 ps` gösterebiliyordu | `Math.max(0, …)` ile negatif değer engellendi; salınım 0–30 ps | ✓ 06-s2 |
| 06-s4: 3. sonlandırma kartı metni taşıyordu | Font 10,2 px, satır yüksekliği 1,32, başlangıç y+63; 2 satır sınırı | ✓ 06-s4 |
| 06-s5: BER “küvet” eğrisi ters kubbe şeklindeydi (fizik yanlış) | Göz ortasında düşük, kenarlarda yükselen gerçek bathtub/valley eğrisi; `10⁻¹² hedef (göz ortası)` / `10⁻² kenar` etiketleri | ✓ 06-s5 |
| 07-s3: izler sağdaki akım etiketlerinin altına uzanıyordu | Hatlar `x1 = 640`'ta bitirildi; etiketler sağ sütunda serbest | ✓ 07-s3 |
| 08-s1: “KILIF · case” çipin üstünde, hesap satırı panel dışındaydı | Etiket kılıf kutusunun sağına (`cx+132`); formül satırı panel içine (x=928, y=426) | ✓ 08-s1 |
| 08-s4: `RC snubber` etiketi panel dışına taşıyordu | Kaldırıldı (kartta ve formülde adı geçiyor) | ✓ 08-s4 |
| 09-s3: “CAM mühendisi…” notu sağ panelin dışında başlıyordu | x=1128, panel içi hizalama | ✓ 09-s3 |
| 09-s4: `ONAYLI` mührü BOM kartı/panel kenarına biniyordu | İlk turda taşındı; Tur 2'de başlık şeridine küçültülüp sabitlendi (D→bkz. Bölüm 4) | ✓ 09-s4 |
| 10-s3: başlıkta yazım hatası `EKİL EKRAN ETKİNLİĞİ` | `EKRAN ETKİNLİĞİ` | ✓ 10-s3 |
| 10-s4: ESD zinciri ve TVS açıklaması panel dışına taşıyordu | Zincir yukarı alındı (yL=314), TVS diyodu ve “konnektörün hemen yanında” etiketi panel içine yerleştirildi | ✓ 10-s4 |
| 11-s1: tezgâh akım göstergesi 0,13 A'a kadar salınırken altyazı 0,11 A diyordu | Salınım ±0,004 A'a indirildi; gösterge 0,11 A; alt not kutusu 674 px'e alındı | ✓ 11-s1 |
| 11-s2: TP1 etiketi probun altında kalıyordu | Test noktası etiketlerine `dy` ofseti eklendi (TP1 +40 px alta) | ✓ 11-s2 |
| 12-s3: dört rozet pad/iz etiketlerine biniyordu; kontrol listesi alt notu son kartı örtüyordu | Rozet konumları yeniden düzenlendi; liste satır aralığı 58→54, not paneli y=644 | ✓ 12-s3 |
| 12-s4: alt not paneli son kartla temas ediyordu | Dikey boşluklar sıkılaştırıldı (yukarıdaki düzeltmeyle birlikte) | ✓ 12-s4 |

### Laboratuvar ve UI bulguları (Tur 1)

| Bulgu | Düzeltme | Durum |
|---|---|---|
| Lab `stackup`: ilk sürümde `computeStackup` `prepreg/core/er/layers` alanlarını döndürmüyordu ve birçok labda NaN gradyanlarına yol açıyordu; ince bakır katman etiketleri slab içinde kırpılıyordu; toplam kalınlık paneli sıkışıktı; karşılaştırma değerleri stale idi | `computeStackup` tüm alanları döndürecek şekilde düzeltildi; bakır etiketleri slab soluna (x = areaX−8), minimum slab yüksekliği 11 px; toplam kalınlık paneli yeniden çizildi; karşılaştırma 1,50 / 0,20 / 0,18 mm'ye göre canlı hesaplanıyor | ✓ `lab-stackup.png` |
| Lab `impedance`: hedef ipucu panelden taşıyordu; sapma `-0,0 %` görünebiliyordu; varsayılan okuma 49,99 Ω | Kısa hedef metni; `|dev|<0,05 → 0` yuvarlaması; `smoke` testi 49,99/50,00 Ω'u birlikte kabul eder (ikiye bölme hassasiyeti) | ✓ `lab-impedance.png` |
| Lab `returnpath`: ilk sürümde `withAlpha` importu yoktu (çizim hatası); split/yarık etiketi sinyal viasının üstündeydi; “çevrim alanı” ve “dönüş akımı” etiketleri via/iz çizgileriyle kesişiyordu | `withAlpha` import edildi; etiketler boş alanlara taşındı; büyük çevrimlerde alan etiketi merkeze, küçüklerde sağa; dönüş akımı etiketi `← dönüş akımı (L3)` sol üstte | ✓ `lab-returnpath.png` |
| Lab `pdn`: “via + ped” etiketi via noktasına biniyordu; 240 örnekli eğri keskin paralel rezonans bölgelerinde kaba kalıyordu; durum metni 10 MHz/100 MHz ayrımını doğru anlatmıyordu | Etiket iki satıra bölündü (`kısa, geniş via` / `+ pad`); grafik 1200 örnekle çiziliyor; durum metni `⚠ bank tek başına yetersiz` olarak netleştirildi | ✓ `lab-pdn.png` |
| Lab `drc`: `G2` etiketi asit tuzağı halkasına değiyordu; mark rozetleri metinlere çok yakındı | `G2` etiketi sağa hizalı (x=588); rozet boşluğu +22 px; asit tuzağı ve halka çizimleri yeniden konumlandı | ✓ `lab-drc.png` |
| Lab `bringup`: tüm adımlar ve kısa devre senaryosu çalışıyor; görsel taşma yok | Ek düzenleme gerekmedi; kontroller `smoke` (adım sırası, kısa devrede CC modu, 0,25 A sınırı, “İlgili bölümü aç”) ile doğrulandı | ✓ `lab-bringup.png` |
| UI: 5 sekme (`Derinleşme`, `Mini Test`, `Sözlük`, `Tarihçe`, `Kontrol Listesi`) 1600×900'de sığıyor; quiz, sözlük arama, tarihçe fotoğrafları ve kontrol listesi renderı temiz | Ek düzenleme gerekmedi; `ui-*.png` ile doğrulandı | ✓ `ui-*.png` |
| Kapak: izometrik 4 katman, etiket sütunu, başlık, istatistikler ve CTA'lar dengeli; kapak görseli 1200×675 WebP 52,2 KB | `cover.js` katman etiketleri sağ sütuna sabitlendi, sinyal nehri y=852'ye alındı; `hub/cover.webp` yeniden üretildi | ✓ `cover.png`, `hub/cover.webp` |

---

## 4. Görsel Rötüş — Tur 2 (düzeltme sonrası yeniden inceleme + cihazlar)

Tur 1 düzeltmelerinden sonra tüm etkilenen kareler, kapak, 6 lab, cihaz görüntüleri ve kontak sayfaları yeniden çekildi. Tur 2'de yakalanan ek bulgular:

| Bulgu | Düzeltme | Doğrulama |
|---|---|---|
| 08-s4: osiloskop başlığı (`V_ds — RINGING VE SNUBBER`) yeni yerleştirilen efsane etiketleriyle üst üste biniyordu | Başlık `V_ds — RINGING` yapıldı; efsane etiketleri `ox+252` ve `ox+502`, y=224'e alındı | `ch08-s4.png` |
| 08-s1: `KILIF · case` kılıf kutusunun kenarına biniyordu | `cx+132` ile kutunun tamamen sağına alındı | `ch08-s1.png` |
| 06-s4: yansıma merdiveni alt açıklaması `kaynak (x=0)` / `yük (x=ℓ)` etiketleriyle çakışıyordu | Açıklama y=683, 10,6 px'e alındı; eksen etiketleri y=660'ta kaldı | `ch06-s4.png` |
| 09-s4: `ONAYLI` mührü dış panel kenarını ve BOM kartı üstünü kesiyordu | Mühür 100×34 px, −0,05 rad, merkez (1456, 228) başlık şeridine alındı | `ch09-s4.png` |
| 10-s4: koruma katmanları listesinde uzun başlıklar açıklamalara giriyordu; başlık “İKİ SAVUNMA HATTI” iken 3 madde vardı | Başlık `SAVUNMA KATMANLARI`; başlıklar kısaltıldı (`1 · TVS diyot`, `2 · Seri R / ferrit`, `3 · Konnektör + GND`); açıklamalar x=1188, max 332 px, 10,3 px | `ch10-s4.png` |
| 11-s4: `DOĞRULANDI` mührü sağ panel kenarından taşıyordu | 124×38 px, −0,05 rad, merkez (1452, 228) başlık şeridine alındı | `ch11-s4.png` |
| Lab `returnpath`: ilk taşıma sonrası “çevrim alanı” küçük çevrimde hâlâ via üzerine biniyordu; `dönüş viası` etiketi sinyal viasıyla kesişiyordu | Alan etiketi: küçük çevrimde `retX+18` hizalı sol; büyük çevrimde merkez; `dönüş viası` etiketi `retX+16`; dönüş akımı etiketi sol üst; viasız senaryoda tek `en yakın bağlantı` etiketi | `lab-returnpath.png` (varsayılan + split + viasız senaryoları kontrol edildi) |
| Lab `drc`: `G2 boşluk` metni asit tuzağı halkasının sonuna değiyordu | Metin sağa hizalı (x=588) | `lab-drc.png` |
| **Cihaz (mobil/tablet):** 390×844'te lab tuvali `360×145 px`'e küçülüyor, 10 px etiketler ~3 px'e inip okunamıyordu; tablette `729×295 px` benzer şekilde küçüktü | ≤1024 px için `.lab-stage` yatay kaydırılabilir yapıldı; `#lab-canvas` 920×374 px (≈%72 ölçek), `.lab-swipe` ipucu (`↔ Laboratuvar görünümünü yatay kaydırarak inceleyin`) eklendi; sayfa taşması oluşmadığı iki cihazda da doğrulandı | `mobil-lab-*.png`, `tablet-lab-*.png`, `_sheet-mobil-labs.jpg`; `qa:devices` 90/90 |
| Cihaz: mobilde kapak, sinema, Bölümler ve Ansiklopedi çekmeceleri; tablette kapak, sinema, çekmeceler | Taşma yok; altyazı sahne çerçevesine binmiyor; başlık ve düğmeler görünüm içinde; mobilde 5 sekmeli ansiklopedi başlığı sığıyor | `mobil-*.png`, `tablet-*.png`, `_sheet-mobil.jpg`, `_sheet-tablet.jpg` |

**Cihaz kontrolleri özeti (qa:devices):**

| Cihaz | Kapak | Sinema + altyazı | Çekmeceler | 6 lab (okunaklı tuval + yatay kaydırma + ipucu + sayfa taşmaz) | Konsol | Toplam |
|---|---|---|---|---|---|---|
| Mobil 390×844 | 3/3 | 3/3 | 2/2 | 36/36 | 1/1 | **45/45** |
| Tablet 768×1024 | 3/3 | 3/3 | 2/2 | 36/36 | 1/1 | **45/45** |

Ek olarak `npm test` içindeki mobil dikey (390×844), mobil yatay (844×390) ve tablet dikey (768×1024) taşma + altyazı çakışması kontrolleri geçti.

**Dinamizm rötüşü:** 54 sahnenin her biri 28% ve 72% zaman noktalarında ayrı ayrı kareye çekildi; 54/54'ünde PNG çıktısı farklı (en küçük boyut farkı 21 bayt, en büyük 30.753 bayt). Böylece boş/statik sahne olmadığı doğrulandı. Ayrıca `smoke` testi 54 sahnenin tamamında altyazı kelime vurgusunun ilerlediğini ve sahnelerin oynatılabilir olduğunu doğrular.

---

## 5. Test Kapsamı Ayrıntısı

### `npm run verify` (143 kontrol)
- **Birimler ve bakır:** 1 oz = 34,8 µm, 1 mil = 25,4 µm, 1,6 mm = 62,99 mil, 1 oz levha 0,491 mΩ/kare, 0,20 mm iz 0,2457 Ω / 122,9 mV, via DC direnci 1,168 mΩ, IPC-2221 dış 2,39 A / iç 1,196 A.
- **Stackup/dielektrik:** 4 katman 1,60 mm, 2 katman 1,61 mm, 6 katman 1,59 mm, 2 oz 1,74 mm; 50 Ω genişlikleri 0,335 / 2,796 / 0,297 / stripline 0,201 mm; dielektrik kayıp 18,875 dB/m = 0,479 dB/inç @5 GHz, 0,959 @10 GHz, 0,12 dB/inç (Df 0,005).
- **Empedans:** mikroşerit 50,0 Ω, εeff 3,227, t_pd 5,99 ps/mm; Hammerstad çapraz kontrol 54,84 Ω / εeff 3,227; stripline 0,1082 mm ↔ 50 Ω, t_pd 6,917 ps/mm; diferansiyel 90,8 / 100,5 Ω; Γ 55 Ω→0,0476, 75 Ω→0,20; R_s = 28 Ω.
- **Dönüş yolu:** d=2 mm → 1,658 nH / 3,2 mm² / 0,365 V; viasız 3,391 nH / 48 mm²; en kötü 76,8 mm²; ideal d=1 mm 1,214 nH; 50 mm mikroşerit 14,96 nH / 5,99 pF; 5 mm fark 29,96 ps; USB HS UI 2083 ps.
- **PDN:** Z_hedef 5,0 mΩ (1 V/5%/10 A) ve 49,5 mΩ (3,3 V/3%/2 A); SRF 22,51 / 6,016 / 1,592 MHz; 100 nF |Z| 0,2984 Ω @100 MHz; bank 10 MHz 26,5 mΩ / 100 MHz 138,5 mΩ; 1 MHz 16,4 mΩ.
- **Termal/DRC/bring-up:** termal via 176,4 K/W, 9 via 19,6 K/W; DRC 7 kural noktası (başlangıç 5 ihlal, tüm düzeltmeler sonrası 0); bring-up adım sırası, 3V3 3,31 V / 1V2 1,19 V, kısa devrede CC 0,25 A.
- **Veri/metin:** 13 bölüm / 54 sahne / manifest 54 / 54 MP3; quiz 26; sözlük 159; tarihçe 16 (16 foto); 23 fotoğraf + lisans metadata; 6 lab; derinleşme ≥62k (gerçek 123.643); her bölümde ≥3 çözümlü örnek, uyarı ve sahadan not; `course.json` sipariş 13, iz `donanim`, ikon `board`, renkler, metrics uyumu; kapak ≤120 KB (52 KB); metin korumaları (D1–D4).

### `npm test` (119 kontrol, 12 bölüm)
1. Veri bütünlüğü (bölüm/sahne/manifest/lab/quiz/sözlük/tarihçe/fotoğraf/derinleşme)
2. Kapak ve başlatma (ses, animasyon, altyazı, otomatik oynatma)
3. Oynatma/duraklatma, sahne ileri/geri, zaman çizelgesi tıklama, hız, CC, ses, kısayollar (`B`, `D`, `L`, `Esc`, `Shift+→`, `N`, `S`, `C`, `M`)
4. Altyazı doluluğu ve kelime vurgusu
5. KaTeX render ve derinleşme sekmeleri
6. Quiz skorlama + `localStorage` kalıcılığı
7. Sözlük arama (Türkçe karakter duyarsız) ve filtre
8. Tarihçe görselleri
9. 13 bölüm çekmecesi ve bölüm geçişleri
10. 6 lab: açılış, en az 3 etkileşim adımı, çıktı değişimi, kapatma, “İlgili bölümü aç”; lab gezinme çubuğu
11. Bölüm sonu / final kartı / yenilemede devam
12. Mobil (390×844), mobil yatay (844×390), tablet (768×1024): yatay taşma yok, altyazı videoya binmiyor; sıfır konsol/sayfa hatası

### `npm run qa:devices` (90 kontrol)
- Boş portta `vite preview` başlatır, iş bitince süreci kapatır (sabit port yok).
- Her cihaz için: kapak taşması/başlık/düğmeler; sinema taşması/altyazı çakışması/altyazı konumu; Bölümler ve Ansiklopedi çekmeceleri; 6 labın her biri için sayfa taşması, sahne konumu, tuval boyutu (≥900×350), yatay kaydırılabilirlik, ipucu görünürlüğü, kaydırma sonrası sayfa taşmaması; konsol/sayfa hatası.
- Çıktı: `docs/qa/mobil-*.png` (10), `tablet-*.png` (10).

### Derleme ve yayın öncesi
- `npm run build`: Vite 8.4.4, 71 modül; uyarı yok.
- `node scripts/build-site.mjs --only=pcb --skip-install` (worktree kökünden): hub kartı ve `_site/courses/pcb/` üretildi (`36.4 MB`).
- `git diff --stat origin/main...HEAD` yalnızca `courses/pcb/**` dosyalarını içerir (PR oluşturulurken ayrıca doğrulanır).

---

## 6. Arşiv ve Tekrar Üretme

- `docs/qa/` 106 dosya (~34 MB): `cover.png`, 54 adet `chXX-sY.png` (%62 kareleri), `ui-*.png` (7), `lab-*.png` (6), `mobil-*.png` (10), `tablet-*.png` (10), `_sheet-ch00..12.jpg` (13 kontak sayfası), `_sheet-labs.jpg`, `_sheet-mobil.jpg`, `_sheet-mobil-labs.jpg`, `_sheet-tablet.jpg`, `_fotograf-contact-sheet.jpg`.
- Yeniden üretme (sabit port yok; boş port + süreç kapatma):
  - `npm run build`
  - `npm run qa:shots -- --all --ui --labs`
  - `npm run qa:devices`
  - Kontak sayfaları PIL ile (py -3.12) yeniden üretilebilir; `hub/cover.webp` `docs/qa/cover.png`'den 1200×675 WebP kalite 86 ile üretilir (52,2 KB).
- Rapor sonu: tüm zorunlu kalite kapıları yeşil; kalan tek adım teslim akışıdır (commit → push → PR → CI → squash-merge).
