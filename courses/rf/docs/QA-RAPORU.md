# QA RAPORU — Sıfırdan RF'e: Antenden Smith Chart'a

**Tarih:** 18–21 Aralık 2026 · **Slug:** `rf` · **Dal:** `t3/rf-course-smith-chart`

Bu rapor doğrulama komutlarının sonuçlarını, iki tam görsel rötüş turunu (bulgu → düzeltme → doğrulama), cihaz kontrollerini ve ses yeniden üretim sürecini kayda geçirir.

---

## 1. Otomatik test ve derleme sonuçları

| Komut | Sonuç | Ayrıntı |
|---|---|---|
| `npm run verify` (`scripts/verify-numbers.mjs`) | ✅ **95/95** sayısal · **26/26** içerik · **8/8** metin koruması | Aşağıdaki tablo 1 |
| `npm test` (`tests/smoke.mjs`) | ✅ **129/129** | Sıfır konsol hatası, sıfır sayfa hatası, sıfır 4xx/5xx; boş port ile preview, çıkışta sunucu kapatılır |
| `npm run build` | ✅ temiz | `dist/index.html` + `assets/index-*.js` (≈896 kB, gzip ≈284 kB), `built in 809ms` |
| `node scripts/build-site.mjs --only=rf --skip-install` | ✅ | Bkz. bölüm 5 (alt yol derlemesi) |
| `node scripts/qa-screenshots.mjs --all --ui --labs --device --cover` | ✅ | 56 sahne + kapak + 7 UI + 6 lab + 30 cihaz karesi; **“Konsol hatası yok.”** |
| `node scripts/qa-screenshots.mjs --ch 9 --sc 1 --name ch09-s2.png --labs --device` | ✅ | Düzeltme sonrası hedefli yeniden çekim; konsol hatası yok |

### Tablo 1 — `verify-numbers.mjs` kapsamı
- **95 sayısal kontrol:** dalga boyu, yarım dalga dipol, Γ/VSWR/RL/uyumsuzluk kaybı, `Z_in(l)`, çeyrek dalga trafo, deri derinliği, RG-58 zayıflaması, Smith dönüşümü ve VSWR, L-network (50→200 ve 50→100 Ω), tek stub (2+j2), S₁₁/VSWR/geçen güç, LC rezonans/Q/BW, Cohn kaybı, Butterworth, dizi HPBW/faktörü/ızgara lobu/kazancı, çanak kazancı ve HPBW, uzak alan sınırı, polarizasyon kaybı, yama boyutları, FSPL/Friis (2,4 GHz; 3,5 GHz; 28 GHz; 140/300 GHz; GEO/LEO 12 GHz), Fresnel ve dünya kabartısı, ITU-R P.838-3 katsayıları ve 28 GHz yağmur (25 ve 100 mm/sa), RTT, termal gürültü, NF→F/Te, gürültü tabanı, kaskad NF (kablo öncesi/sonrası), SFDR, duyarlılık, OIP3, RBW tabanı, mikroşerit `Z₀` ve `w/h`, WR-90 `f_c`/`λ_g`/`v_g`, LEO Doppler, GEO indirme SNR.
- **26 içerik kontrolü:** 13 bölüm, 56 sahne, brief sahne dağılımı, 26 quiz, 6 lab, 174 benzersiz sözlük terimi, 16 tarihçe durağı (≥14 fotoğraflı), her bölümde derinleşme (>1500 karakter), toplam ≥65.000 karakter, her bölümde ≥3 çözümlü örnek + uyarı + saha notu, her bölümde KaTeX, formül föyü, anlatım 70–112 kelime, benzersiz sahne id, 20 fotoğraf dosyası ve ≤180 KB, izin verilen lisanslar, ≥6 bölümde fotoğraf sahnesi, 56 sahnelik ses manifesti, kelime zamanlamaları, toplam süre, tüm MP3'ler.
- **8 metin koruması:** ch08 yağmur değerleri (iki cümle), ch02 paralel C yönü, deep ch08 eski değer yok, deep ch12 “kW?” temizliği, `gorsel-dersler-rf-v1` anahtarı, final kart metni, kapak markası.

### Tablo 2 — `smoke.mjs` kontrol grupları (129 kontrol)

| Grup | Kontrol # | Kapsam |
|---|---|---|
| A. Veri bütünlüğü | 01–13 | 13 bölüm, 56 sahne, dağılım, benzersiz id, 26 quiz, derinleşme, 70–112 kelime, manifest, **ses 44,61 dk**, lab denetleyicisi, eski anahtar yok |
| B. Kapak | 14–20 | Başlık, kicker, meta (13 · 56 · ≈45 dk · 6), canvas boyama, yatay taşma 0, başlat düğmesi görünür |
| C. Başlatma | 21–24 | Kapak kapanır, ilk sahne/sayaç, canvas 2400×1350 (16:9), `ch00-s1.mp3` |
| D. Oynat/duraklat | 25–27 | Oynat, ses/zaman ilerlemesi, duraklat |
| E. Altyazı & kontroller | 28–35 | 104/104 kelime, `cur=1 done=35`, altyazı–konsol çakışması yok, CC, sessiz, hız döngüsü |
| F. Zaman çizelgesi | 36–39 | 3 segment, tıklama ile sahne geçişi, sonraki/önceki düğmeleri |
| G. Klavye kısayolları | 40–55 | N, Shift+←/→, ←/→ ±5 sn, Boşluk, C, M, S, B (13 kart), D (26 KaTeX, 2 blok), L, Escape |
| H. Bölüm & derinleşme | 56–58 | Çekmeceden Bölüm 06, 13 bölümün tamamı KaTeX hatasız (26,60,80,68,40,45,59,30,52,62,55,17,31 formül), 3+ örnek/uyarı/saha notu |
| I. Mini test & localStorage | 59–64 | 2 soru/8 seçenek, yanlış cevap → doğru + açıklama, `gorsel-dersler-rf-v1`, 0/2 + “Tekrar dene”, sıfırlama, doğru cevaplar 2/2 |
| J. Sözlük | 65–68 | 174 terim, 14 çip, “vswr” araması 2 terim, bölüm 02 filtresi 11 terim, boş durum |
| K. Tarihçe | 69–71 | 16 durak (1865 → 2020'ler–2026), 14/14 fotoğraf yüklendi, 16 künye, taşma 0 px |
| L. Formül föyü | 72–74 | 21 kart, 100 KaTeX formülü, taşma 0 px, Escape |
| M. 6 laboratuvar | 75–98 | Her lab: açılış/başlık/6 sekme, canvas + ≥3 kaydırıcı + ≥4 kontrol + ≥5 okuma, etkileşimle okuma değişimi, kapatma |
| N. Friis & lab→bölüm | 99–102 | SNR −530,2 dB ⚠ iken kapasite **1,4×10⁻⁴⁶ bit/s (zayıf; SNR < 0)**; 5G senaryosu 27,7 dB · 920,5 Mbit/s; VNA lab → Bölüm 04 |
| O. Bölüm sonu & final | 103–107 | “BÖLÜM 00 TAMAMLANDI / Sıradaki durak”, Sonraki Bölüm → 01; final kartı “YOLCULUK TAMAMLANDI”, 13 bölüm/56 sahne/6 lab; kapağa dönüş; süre etiketi “≈ 45 dk” |
| P. Kalıcılık & devam | 108–111 | Yeniden yükleme sonrası “Bölüm 03 · L-Network…”, yalnız `gorsel-dersler-rf-v1`, completed=2, resume={chapterIndex:3, sceneIndex:1, time:17.3}; devam 18,3/43,2 sn; 109 kelime altyazı |
| R. Mobil 390×844 | 112–120 | Kapak taşma 0, başlat 24–236 px, sinema taşma 0, altyazı 478–556 px vs konsol 760–844 px, sahne 374×210, çekmece 390 px/0 taşma, ansiklopedi 60 formül/0 taşma, **13 bölüm derinleşme 0 px taşma**, lab canvas 360×145/0 taşma |
| S. Tablet 768×1024 | 121–126 | Kapak 0, sinema 0 (5 segment, aktif 2), altyazı alt 750,4 px vs konsol üst 938,0 px, çekmece 13 kart (aktif “Anten Teorisi”), quiz 2 soru/0 taşma, smith lab 729×295/0 taşma |
| T. Temizlik | 127–129 | pageerror yok, konsol hatası yok, başarısız ağ isteği yok |

### Ses üretimi ve süre
1. İlk tam üretim: 56 sahne, **2602,2 sn = 43,37 dk** (brief alt sınırı 44 dk'nın altında).
2. Anlatım 8 sahnede genişletilip düzeltildi: `ch00-s1`, `ch00-s2`, `ch00-s3`, `ch02-s4` (paralel C yönü), `ch04-s3`, `ch04-s4`, `ch05-s2`, `ch08-s3` (28 GHz yağmur: 25 mm/sa → 4,62 dB/km, 100 mm/sa → 17,69 dB/km). Toplam anlatım 5770 kelime.
3. Küresel GPU kilidi (`scripts/tts-lock.mjs`) yoğun kuyruk nedeniyle birkaç kez el değiştirdi; resmî sarmalayıcı ile kilit boşalır boşalmaz 13:00:34'te alındı ve `--only ... --force` ile yalnız 8 sahne 4 dk 50 sn'de yeniden üretildi (`13:05:24`, çıkış kodu 0). Kilidi tutan başka ders/oturum süreçlerine müdahale edilmedi; yalnız kendi bekleyen sarmalayıcımız kapatıldı.
4. Son manifest: **56 sahne, 2676,88 sn = 44:37 (44,61 dk)**; 8 sahnenin yeni süreleri: ch00-s1 53,33 · ch00-s2 56,61 · ch00-s3 52,77 · ch02-s4 51,25 · ch04-s3 52,45 · ch04-s4 53,97 · ch05-s2 54,45 · ch08-s3 51,73 sn. Kapak/end-card etiketi “≈ 45 dk”; `course.json` `audioSec: 2677`.
5. `tests/smoke.mjs` 11. kontrolü: **44,61 dk (2677 sn)** — 44–47 dk aralığında ✅.

---

## 2. Görsel rötüş turu 1 — ilk tam QA (56 sahne, kapak, UI, lablar)

Yöntem: `qa-screenshots.mjs --all --ui --labs` → 56 sahne karesi 1284×722, kontak sayfaları (`_sheet-all-1..5.jpg`), tam çözünürlükte inceleme. Bulgular ve düzeltmeler:

| # | Bulgu (kanıt) | Düzeltme | Doğrulama |
|---|---|---|---|
| V1.1 | `ch06-s4` ve `ch12-s4` hata ekranı gösteriyordu (“Bu sahnenin görseli yüklenirken bir sorun oluştu”): sırasıyla `TypeError: D.paragraph is not a function` (yerel `const D = 1` ad alanını gölgeliyordu) ve `ReferenceError: c is not defined` (iç içe döngüde blok parantezi eksik) | `ch06-s4`: mesafe değişkeni `Dm` yapıldı; `ch12-s4`: iç döngü gövdesi blok içine alındı | Temiz derleme sonrası `test-ch06-s4.png`, `test-ch12-s4.png` yeniden çekildi; iki sahne de tam çiziliyor, konsol hatası yok |
| V1.2 | `ch03-s1`: sağ üstte “yansıyan %…” ve “kayıp … dB” etiketleri sol panelden taşıp sağdaki VSWR tablosunun altında kalıyordu; alt soldaki “min. kayıp” etiketi 75 Ω çizgisinin üstünden geçiyor, 75/77 sayıları sıkışıyordu | Etiketler antenin altına, panel içine (sağ üst) taşındı; 77 Ω etiketi sağa kaydırıldı (“77 Ω · min. kayıp”); sıkışan 75/77 sayı etiketleri kaldırıldı (77 etiketi etikette) | `ch03-s1.png` yeniden çekildi: etiketler panel içinde, çizgi kesişimi yok |
| V1.3 | `ch08-s4`: polarizasyon panelinde `θ = 0°` açı etiketi panelin altındaki “MARJ: …” paragrafının üstüne biniyor (paragrafta bozuk sarı harf artığı gibi görünüyordu); ayrıca `PL = -0,00 dB` görünüyordu | Daire küçültülüp yukarı alındı (`prad 56`, `pcy Q.y+126`), açı etiketi temiz alana indi; `|PL| < 0,005` iken 0'a sabitlendi | `test-ch08-s4.png`: “PL = 0,00 dB”, açı etiketi ayrık; MARJ satırı okunaklı |
| V1.4 | `ch09-s2`: alt yığın çubukta IF dilimi (%1,7) çok ince olduğundan “IF” etiketi kenarda kırpılıyordu | Çubuk içi etiket yalnız `w ≥ 90 px` dilimlerde; ince dilimler başlık satırının sağında lejant olarak (`IF yükselteç %1,7`) | Yeni `_crop-ch09-s2b.png`: lejant sağ üstte, pembe dilim temiz |
| V1.5 | `ch10-s1`: PTFE için `w/h` etiketi “2,2 → 2,94” yazıyordu; hesap motoru ve çubuk 3,11 gösteriyordu; derinleşme notunda da 2,94 vardı | Etiket ve derinleşme notu **3,11**'e çekildi (Hammerstad–Jensen ile doğrulandı) | `_crop-ch10-right.png`: “2,2 → 3,11”; deep ch10 güncel |
| V1.6 | `ch10-s3`: kodda işlevsiz `rect:` etiketi (etiket sözdizimi) kalmıştı | Kaldırıldı | Derleme temiz |
| V1.7 | Derinleşme notlarında 12 kapanmamış satır içi formül vardı (`$(1,1/x)`, `$+274^\circ`, `phi_0`, `$k=4/3`, `TE_{10}`, `f<f_c`, `\sin(\pi x/a)` vb.) ve `ch12` örneğinde “kW?” taslak ifadesi vardı | Tüm satır içi `$…$` çiftleri kapatıldı; ch12 örneği “1 dBW = 30 dBm” olarak yeniden yazıldı; ch09/ch10/ch12'ye üçüncü çözümlü örnek eklendi (duyarlılık bütçesi, WR-28 kılavuzu, LEO yükseliş linki) | `deep_check.py` 13 dosyada 0 hatalı inline math; verify: her bölümde ≥3 worked, toplam 116.858 karakter; tarayıcıda 13 bölüm KaTeX hatasız (26…17…31 formül) |
| V1.8 | `ch02-s4` anlatımındaki “paralel C yukarı doğru hareket ettirir” ifadesi yanlıştı; `ch08-s3` yağmur değerleri ITU-R P.838-3 ile uyuşmuyordu | Anlatım ve görsel metinler düzeltildi (paralel C sabit g ⇒ saat yönünde; 28 GHz: 4,62 / 17,69 dB/km); ses ve manifest yeniden üretildi | `verify` metin korumaları 8/8; `ch08-s3.mp3` 51,73 sn (yeni), `ch02-s4.mp3` 51,25 sn |
| V1.9 | `verify-numbers.mjs` ilk çalıştırmada 3 sayısal + 1 içerik hatası verdi: `Zin(50+j50, λ/8)` beklentisi yanlış yazılmıştı (doğrusu `100 − j50 Ω`), WR-90 `λ_g` beklentisi 39,76 yazılmıştı (doğrusu 39,71 mm), ch09/ch10/ch12'de 2'şer çözümlü örnek vardı | Test beklentileri düzeltildi (matematik doğruydu, beklenti hatalıydı); deep örnekleri eklendi; ch10 deep “39,8” → “39,7 mm” | `verify`: 95/95, 26/26, 8/8 |

**Tur 1 sonu:** build temiz, verify yeşil; kalan görsel riskler ikinci tam turda arandı.

---

## 3. Görsel rötüş turu 2 — tam yeniden çekim + cihazlar

Yöntem: son derleme sonrası `qa-screenshots.mjs --all --ui --labs --device --cover`; 56 sahnenin tamamı 7 kontak sayfasında (`_sheet-scenes-1..7.jpg`, 800×450 hücre) yeniden incelendi; kapak (`cover.png`), 7 UI karesi (`_sheet-ui-2.jpg`), 6 lab (`_sheet-labs-2.jpg`), mobil/tablet (`_sheet-mobile.jpg`, `_sheet-tablet.jpg`) tek tek ve kontak sayfasından kontrol edildi. Simülasyon/oynatma sırasında konsol hatası yok.

| # | Bulgu (kanıt) | Düzeltme | Doğrulama |
|---|---|---|---|
| V2.1 | **Mobil 390×844 derinleşme yatay taşması:** `#ency-body` `scrollWidth` 13 bölümde 425–599 px (clientWidth 389); neden: `white-space: nowrap` satır içi KaTeX formülleri ve ch07'deki 4 sütunlu anten tablosu. İçerik `overflow-x: hidden` ile kırpılıyordu | `@media (max-width:760px)`: `.inline-math { display:inline-block; max-width:100%; overflow-x:auto; overflow-y:hidden; vertical-align:bottom }`, `.ency-body table { display:block; width:100%; overflow-x:auto }` | Smoke #118: “taşma 0/0 px, 60 formül”; #119: **13 bölümün tamamı 0 px** (`0:0px … 12:0px`); bağımsız probe tüm bölümlerde `sw=cw=389` |
| V2.2 | **Mobil lab üst çubuğu:** “İletim Hattı & VSWR Hesaplayıcı” başlığı sağdaki “İlgili bölümü aç” düğmesinin altında kalıyor, “Hesaplayıcı” kesiliyordu. Mobil için var olan “etiketi gizle” kuralı işlemiyordu çünkü düğme metni `<span>` içinde değildi | `index.html`: düğme metni `<span>İlgili bölümü aç</span>` içine alındı, `aria-label` ve `title` eklendi; CSS: `.lab-brand { min-width:0; overflow:hidden }` | `dev-mobile-lab-line.png` (yeni): başlık tam görünür, düğme mobilde ikon; `_crop-mob-labtop-b.png`; masaüstü `lab-*.png` düğmeyle birlikte tam |
| V2.3 | **Friis lab negatif SNR'de kapasite “0 bit/s”:** `Math.log2(1+SNR_lin)` çok küçük SNR_lin'de 1'e yuvarlanıp 0 veriyordu; aşırı kayıpta SNR −530 dB iken Shannon kapasitesi matematiksel olarak pozitif olmasına rağmen 0 görünüyordu | `eta = Math.log1p(snrLin)/Math.LN2`; `fmtCap` 0 < C < 1 bit/s için bilimsel gösterim (`1,4×10⁻⁴⁶ bit/s`), 1–1000 bit/s arası ondalıklı | Smoke #99–101: SNR −530,2 dB ⚠ · marj −540,2 dB · kapasite **1,4×10⁻⁴⁶ bit/s (zayıf; SNR < 0)**; 5G: 27,7 dB · 920,5 Mbit/s |
| V2.4 | **Test kaynaklı yanlış alarmlar (uygulama hatası değil):** (a) lab okumaları `#ro-*` id'siyle aranıyordu, oysa `data-ro="ro-*"` ile render ediliyor — 0 okuma; (b) smith/vna/array lablarında 3–4 kaydırıcı + segment düğmeleri var, test ≥5 kaydırıcı bekliyordu; (c) bölüm sonu kartında “Sonraki durak” aranıyordu, gerçek metin “Sıradaki durak”; (d) bir `evaluate` promise'i null `textContent` yüzünden hiç resolve olmadı (test asılı kaldı) | Testler düzeltildi: `[data-ro]` seçicisi, kontrol sayımı (kaydırıcı + segment + anahtar ≥4, kaydırıcı ≥3), “Sıradaki durak”, null korumalı promise'ler | `npm test`: **129/129**, çalışma süresi ≈ 100 sn, asılı kalan süreç yok |
| V2.5 | Kapak `cover.png` (1600×900) kontrolü: başlık, kicker, “≈ 45 dk”, “Yolculuğu Başlat” net; Smith chart üzerinde canlı empedans kutusu; duran dalga etiketleri (`Vmax`/`Vmin`) grafik altında | Düzeltme gerekmedi (önceki turda etiket kaydırma yapılmıştı); `hub/cover.webp` bu kareden üretildi | `hub/cover.webp`: **1200×675, 42.322 bayt (41,3 KB) ≤ 120 KB**; kapakta kesilen öğe yok |
| V2.6 | 56 sahnenin tamamı %62 karesinde tarandı: ch03-s1, ch08-s4, ch09-s2, ch10-s1 düzeltmeleri yerinde; ch01-s3 alt formül satırı, ch02-s2 etiketleri, ch04-s3 SOLT blokları, ch05-s3 filtre eğrileri, ch07-s3 çanak paneli, ch08-s2 Fresnel çizimi, ch09-s3 IP3 grafiği, ch11-s2 spektrum, ch12-s3 GEO/LEO kartları okunaklı; taşan etiket/yazı görülmedi | Ek düzeltme gerekmedi | `_sheet-scenes-1..7.jpg` (56/56), `ch*-s*.png` güncel |

### Cihaz kontrolleri (smoke + QA ekran görüntüleri)

| Cihaz | Kontrol | Sonuç |
|---|---|---|
| **Mobil 390×844** | Kapak | Yatay taşma **0 px**; başlık 204 px; başlat düğmesi 24–236 px; kapak CTA ve meta görünür |
| | Sinema (Bölüm 01, sahne 3, %50) | Yatay taşma **0 px**; sahne 374×210 (16:9); altyazı üst/alt **478–556 px**, konsol **760–844 px** → çakışma yok; `cur=1` kelime vurgulu |
| | Bölüm çekmecesi | 390 px genişlik, 13 kart, taşma **0/0 px** |
| | Ansiklopedi (derinleşme) | 60 formül, taşma **0/0 px**; 13 bölümde derinleşme taşması **0 px** |
| | Lab (line / smith / friis) | `line`: canvas 360×145, taşma **0/0 px**; smith & friis kareleri `dev-mobile-lab-*.png`; sıfır konsol hatası |
| **Tablet 768×1024** | Kapak | Taşma **0 px**, başlat düğmesi görünür |
| | Sinema (Bölüm 06, sahne 3) | Taşma **0 px**; 5 segment, aktif segment 2; altyazı alt **750,4 px** vs konsol üst **938,0 px** → çakışma yok |
| | Bölüm çekmecesi | 13 kart, taşma **0/0 px**, aktif bölüm “Anten Teorisi” |
| | Ansiklopedi (test) | 2 soru, taşma **0/0 px** |
| | Lab (line / smith) | `smith`: canvas 729×295, taşma **0/0 px** |
| **Masaüstü 1600×900** | Tüm 56 sahne + UI + 6 lab | Masaüstü altyazı alt 781,4 px vs konsol üst 814,0 px; sıfır konsol hatası; sıfır 4xx/5xx; yatay taşma yok |

---

## 4. Ekran görüntüsü envanteri

**Depoda kalan (git takibi):**
- `docs/qa/cover.png` — kapak 1600×900 (56 sahne dışı tam sayfa)
- `docs/qa/ui-cinema.png`, `docs/qa/ui-sidebar.png`, `docs/qa/ui-ency-deep.png` — sinema, bölüm çekmecesi, derinleşme paneli
- `docs/qa/lab-line.png`, `lab-smith.png`, `lab-vna.png`, `lab-array.png`, `lab-friis.png`, `lab-noise.png` — 6 laboratuvar
- `docs/arastirma/fotograf-contact-sheet.jpg` — 20 fotoğraflık lisans/arşiv kontak sayfası
- `hub/cover.webp` — 1200×675 kapak

**Yerel QA çıktıları (`.gitignore` ile depo dışı):**
- `docs/qa/ch00-s1.png` … `ch12-s4.png` — 56 sahnenin %62 kareleri (1284×722)
- `docs/qa/ui-ency-{quiz,glossary,timeline,formulas}.png`
- `docs/qa/dev-mobile-*.png`, `docs/qa/dev-tablet-*.png` — 30 cihaz karesi
- `docs/qa/_sheet-scenes-1..7.jpg`, `_sheet-labs-2.jpg`, `_sheet-ui-2.jpg`, `_sheet-mobile.jpg`, `_sheet-tablet.jpg` — inceleme kontak sayfaları

---

## 5. Alt yol (hub) derlemesi ve kapsam

- `cd ../.. && node scripts/build-site.mjs --only=rf --skip-install` → `_site/courses/rf/` altında `index.html`, `assets/*`, `audio/*.mp3`, `audio/manifest.json`, `img/history/*.webp` ve `_site/assets/covers/rf.webp` oluşur; `course.json` hub doğrulamasından geçer (order 7, `haberleşme`, `antenna`, 13 bölüm, 56 sahne, 2677 sn, 6 lab, 26 soru, 174 terim).
- Değişiklik kapsamı: yalnız `courses/rf/` (hub dosyaları, kök `scripts/`, `docs/`, diğer dersler değişmedi).
- Sabit port kullanılmadı: QA ve smoke testleri boş port bulup `vite preview` başlatır, `finally`/`server.kill()` ile kapatır; test sonrası açık `vite`/tarayıcı süreci bırakılmadı.
- Geçici yardımcı dosyalar (TTS kuyruk gözlemcisi `scripts/grab_tts.mjs`, `_probe*.mjs`, `_crop*.png`, `script/*.log`, `_photos_table.md`) commit öncesi temizlendi.

## 6. Kalan riskler / notlar

- `ch03-s5` ve bazı sahnelerde 3B perspektif diyagramlar statik çizimdir; animasyon sadeleştirilmiştir (içerik doğruluğu etkilenmez).
- `marconi.webp` ve `horn.webp` arşivde lisanslı olarak durur ve ön yüklenir; tarihçe/sahnelerde karşılıkları `marconi-spark.webp` ve çanak/horn diyagramlarıdır.
- Gelecekte içerik değişirse `scripts/generate_audio.py --only <id> --force` ile yalnız ilgili sahne yeniden üretilmeli; `manifest.json` ve `course.json` `audioSec` güncellenmelidir.
