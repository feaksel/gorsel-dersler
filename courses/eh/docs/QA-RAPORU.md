# QA RAPORU — Sıfırdan Elektronik Harbe

**Tarih:** 21 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4, `yazgi-tts-1` (CUDA), ffmpeg 8.0.1
**Kapsam:** 13 bölüm / 53 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Tarihçe), 6 laboratuvar, bölüm sonu ve final kartları, üretim derlemesi, hub alt yol derlemesi, mobil/tablet düzeni.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|------|-------|-------|
| Görsel QA — 53 sahne (`%62` anı) | ✅ 53/53 render, **0 konsol hatası** | `docs/qa/ch00-s1.png` … `ch12-s4.png` |
| Kapak + UI ekran görüntüleri | ✅ kapak + 6 UI karesi | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png` |
| Laboratuvar görüntüleri | ✅ 6/6 | `lab-jamming.png`, `lab-drfm.png`, `lab-freqhop.png`, `lab-tdoa.png`, `lab-chaff.png`, `lab-rwr.png` |
| Cihaz görüntüleri | ✅ mobil + tablet | `mobile-cover/cinema/sidebar/ency/lab.png`, `tablet-cover/cinema/sidebar/ency/lab.png` |
| Smoke testleri (`npm test`) | ✅ **115/115**, 0 konsol hatası (boş portta `vite preview`, kendi kendine build + kapatma) | `tests/smoke.mjs` |
| Sayısal doğrulama (`npm run verify`) | ✅ **87/87** sayısal kontrol + **6/6** metin koruması | `scripts/verify-numbers.mjs` |
| Üretim derlemesi (`npm run build`) | ✅ başarılı (Vite, `base: './'`) | `dist/` |
| Hub alt yol derlemesi | ✅ `node scripts/build-site.mjs --only=eh --skip-install` → `_site/courses/eh/` + `courses.generated.js` | `_site/` (commit dışı) |
| Kapsam sınırı | ✅ kapak notu + README + 13/13 derinleşme notu + RWR “KURGUSAL” etiketi | `verify-numbers` metin korumaları |
| Ses | ✅ 53 sahne, 44:27 (2666.6 sn), 5542 kelime zamanlaması, `yazgi:male-01` | `public/audio/manifest.json` |

> Vite’ın “>500 kB chunk” uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yükleniyor; yerel yüklemede gecikme yaratmıyor.

### Komutlar

```bash
npm install
npm run audio:extract
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
npm run verify          # 87 sayısal + 6 metin koruması
npm test                # build + boş port preview + 115 Playwright kontrolü
npm run build           # dist/
npm run qa:shots -- --all --ui --labs --devices   # docs/qa/
node ../../scripts/build-site.mjs --only=eh --skip-install   # worktree kökünden
```

## 2. İki Görsel Rötüş Turu — Bulgu → Düzeltme → Doğrulama

### Tur 1 — İçerik/doğruluk ve ilk tam kare taraması

Tüm 53 sahnenin `%62` kareleri 7 kontak sayfasında (8’erli) incelendi; kapak, UI çekmeceleri ve 6 lab tek tek gözden geçirildi. Bulunan sorunlar kapatıldı:

| # | Dosya / öğe | Bulgu | Düzeltme | Doğrulama |
|---|-------------|-------|----------|-----------|
| 1 | Kapak (`styles.css`) | “ELEKTRONİK HARBE” başlığının sonu (`BE`) `.cover-inner` genişliğinde kırpılıyordu (102 px başlık, 840 px kapsayıcı) | `.cover-title` `clamp(44px, 5.1vw, 82px)`, `line-height: 0.88`, `letter-spacing: -0.045em` | `cover.png` (tam başlık), mobil `titleRight=328.1 ≤ 390`, tablet `423.6 ≤ 768` |
| 2 | `ch00.js` s1 | “NEDEN ÖNEMLİ” bilgi kartı 62% karesinde henüz görünmüyordu (`appear` eşiği 0.66) | Kart girişleri `0.34 + i·0.06` yapıldı | `ch00-s1.png` (3 kart görünür) |
| 3 | `ch02.js` s3 | J/S sayıları çelişkiliydi: sağ panelde +37,5 dB (kayıpsız) ancak alt barlarda S −111,4 / J −74,9 dBm ve “36,5 dB daha güçlü” yazıyordu | Örnek L=3 dB kayıpla tutarlı hale getirildi: S −102,5 dBm, J −62,0 dBm, J/S **+40,5 dB**; adım satırlarında ideal ara toplam +37,5 dB korundu, etiket “L = 3 dB kayıp dahil” yapıldı | `ch02-s3.png`; `verify-numbers`: ideal 37,524 dB ve kayıplı 40,524 dB |
| 4 | `ch02.js` s1/s3 + `eh-helpers.js` | `panelTitle` etiketi `align:'right'` ile panelin sol x’ine hizalanıp panel dışına taşıyordu (“· Pj 10 W” kesik) | `panelTitle(..., panelW)` eklendi; etiketler panelin sağ kenarına (`x+w-16`) hizalandı | `ch02-s1.png`, `ch02-s3.png` |
| 5 | `ch06.js` s2 | Kart başlığı yazım hatası: “SESLİ KAZANÇ” | “İŞLEME KAZANCI” olarak düzeltildi | `ch06-s2.png` |
| 6 | `ch07.js` s1/s2 | Uzun açıklamalar `fillText(..., maxWidth)` ile tek satıra sıkıştırılıyordu (SLB/SLC satırları, AESA paragrafı) | `D.paragraph` ile 2/4 satırlık düzgün sarma | `ch07-s1.png` (rötüş sonrası), `ch07-s2.png` |
| 7 | `ch09.js` s4 | Bilişsel döngüdeki sol aşama kutusu sol panele, alt aşama kutusu alt kartlara taşıyordu | Yeni düzen: sol panel 70–570, merkez `(800, 378)` R=150, sağ panel 1040–1530, kartlar y=600, alt şerit y=726 | `ch09-s4.png` |
| 8 | `ch12.js` s2 | Paydaş kutuları sol kapsam kartları ve alt kartlarla üst üste biniyordu | İki sütunlu düzen: sol 400 px (kapsam notu + 4 ilke kartı), sağ 1040 px paydaş halkası (6 kutu, merkez `(1010, 455)`) | `ch12-s2.png` |
| 9 | `labs/chaff.js` | Radar PPI’si tamamen camgöbeği doluyordu: `arc(pcx,pcy,pr,a0,a1)` çağrısında `a1<a0` olması neredeyse tam çember çiziyordu (16 dilim üst üste) | Dilimler artan açı aralığıyla (`sweepAng-(k+1)*0.045` → `sweepAng-k*0.045`) çizildi | `lab-chaff.png` (koyu PPI + tarama dilimi) |
| 10 | `labs/tdoa.js` | “Ölçüm hatası σ_d = c·σ_t = 29.979.245,8 m” (1000× birim hatası; `C_KMS*1e9*sigT`) | `C_MS * sigT` → **30,0 m**; “YAYICI” ve “KESTİRİM” etiketleri dikey ayrıldı | `lab-tdoa.png` |
| 11 | `labs/freqhop.js` | “sembol süresi 50.000,0 µs” (1000× hata) | `1e6 / (symRate*1000)` → **50,0 µs** | `lab-freqhop.png` |
| 12 | `labs/rwr.js` | TRN-02 (48°) ve TRN-03 (52°) kadranda üst üste biniyordu (E02/E03 etiketleri çakışık) | AOA’lar 74° / 34° / 232° olarak ayrıldı | `lab-rwr.png` |
| 13 | `labs/drfm.js` | Range–time grafiği 10 s sabit ekseninde 2,5 s’lik veriyi küçük gösteriyordu; “kapı hatası” metni darbe tepesine biniyordu | `tMax = max(0.5, state.t)`, eksen etiketleri uyarlanır; hata etiketi sağ üstte etiketsiz/tag olarak taşındı | `lab-drfm.png` |
| 14 | Mobil lab (`styles.css`) | 390×844’te lab kontrolleri 2 sütun sıkışıyor, sağ sütunun değerleri kesiliyordu (`#lab-main` içi yatay taşma) | ≤560 px: `.lab-controls { grid-template-columns: 1fr }`, `.ctl.wide { grid-column: auto }`, `.lab-main { overflow-x: hidden }`, başlık kısıtları; smoke testine `#lab-main.scrollWidth ≤ clientWidth` kontrolü eklendi | `mobile-lab.png`; `npm test` mobil/tablet lab taşma kontrolleri |

### Tur 2 — Düzeltme sonrası hedefli yeniden çekim ve cihaz rötüşü

- Düzeltilen sahneler/lablar yeniden çekildi ve tek tek açıldı: `ch02-s3`, `ch07-s2`, `ch08-s3`, `ch09-s4`, `ch12-s2`, `lab-chaff`, `lab-drfm`, `lab-tdoa`, `lab-rwr`, `cover`; ardından tüm 53 sahne, UI, 6 lab ve cihaz görüntüleri tek seferde yeniden üretildi (`--all --ui --labs --devices`, 0 konsol hatası).
- **Sözlük kategori filtresi:** Sözlük çekmecesine bölüm çipleri altına kategori çipleri eklendi (Temel, ESM/ELINT, Radar, ECM, Aldatma/DRFM, Pasif Önlemler, ECCM, Konumlandırma, Tanıma/ML, Simülasyon, Platform, Hukuk & Etik); Türkçe karaktersiz arama (`karistirma` → Karıştırma) smoke testiyle doğrulandı; `ui-ency-glossary.png` yenilendi.
- **Cihaz rötüşü:** 390×844, 844×390 ve 768×1024’te kapak, sinema sahnesi, bölümler çekmecesi, ansiklopedi ve laboratuvar kontrol edildi.
- **Dinamizm rötüşü:** Her sahnede en az bir sürekli hareket (PPI taraması, dalga, darbe akışı, parçacık, sayaç, tarama çizgisi) bulunduğu farklı zaman karelerinde doğrulandı; `prefers-reduced-motion` kapak/parçacık hareketini azaltır.

## 3. Cihaz Kontrolleri

| Cihaz | Kapak taşması | Sinema taşması | Altyazı çakışması | Lab taşması | Çekmece taşması |
|-------|---------------|-----------------|-------------------|-------------|-----------------|
| Mobil dikey 390×844 | `390/390`, başlık sağ 328,1 ≤ 390 ✅ | `390/390` ✅ | `overlap=0`, `capBottom=556 ≤ 844` ✅ | `390/390`, `#lab-main` içi taşma yok ✅ | `390/390` ✅ |
| Mobil yatay 844×390 | ✅ | ✅ | ✅ | ✅ | — |
| Tablet dikey 768×1024 | `768/768`, başlık sağ 423,6 ≤ 768 ✅ | `768/768` ✅ | `overlap=0`, `capBottom=750 ≤ 1024` ✅ | `768/768`, iç taşma yok ✅ | `768/768` ✅ |

Görüntüler: `docs/qa/mobile-*.png`, `docs/qa/tablet-*.png`. Mobil dikeyde çekmeceler tam genişlik (`100vw`), laboratuvar kontrolleri tek sütun, altyazılar sahnenin altında ayrı bantta.

## 4. Smoke Testi Kapsamı (115 kontrol)

1. **Veri & kapak (11):** 13 bölüm, 53 sahne, manifest 53 kaydı, toplam süre 2666.6 sn, 26 quiz, derinleşme ≥60.000 karakter, kapak açık, kapsam uyarısı görünür, kapak taşması yok, arşiv görselleri alt yoldan erişilebilir.
2. **Başlat / oynat / duraklat (5):** kapaktan başlatma, otomatik oynatma, `#btn-play`, `Space`, sinema görünürlüğü.
3. **Sahne gezinme (5):** ileri/geri düğmeleri, `Shift+→` / `Shift+←`, `N`.
4. **Zaman çizelgesi (2):** 3. segmente tıklama ve konumlanma.
5. **Konsol & kısayollar (13):** hız döngüsü, odaklı düğmede Space davranışı, CC, `C`, `M`, `S`, karaoke altyazı doluluğu, `B`/`D`/`L`/`Esc`.
6. **Ansiklopedi (15):** KaTeX render, derinleşme, ≥3 çözümlü örnek, kapsam/saha notu kutuları, 2×4 quiz, 2/2 skor, açıklamalar, `gorsel-dersler-eh-v1` localStorage kaydı, 150 terim, “karistirma” araması, kategori filtresi (ECCM), 15 duraklı tarihçe, 15 görselin yüklenmesi, görsel-metin taşma kontrolü, Esc.
7. **Bölümler çekmecesi (3):** 13 kart, karta tıklama + çekmece kapanması, aktif bölüm 04.
8. **6 laboratuvar (31):** her lab için açılış + canvas + kontroller + aktif gezinme + başlık + etkileşim + kapatma; ayrıca hesaplama doğrulamaları: J/S +20 dB (1 W→1 kW), DRFM 12 bit → SQNR 74,0 dB, frekans atlama 2500 hop/s → takipçi payı %0, TDOA+FDOA belirsizlik değişimi, chaff 10→3 GHz → ~35 dBsm, RWR eşik artışı → algılanan yayıcı azalır; lab gezinme, “İlgili bölümü aç” (Bölüm 09), kapatma düğmesi.
9. **Bölüm sonu kartı (4):** bitiş kartı, “Sıradaki durak”, “Sonraki Bölüm” → 01, kartın gizlenmesi.
10. **Final kartı & devam (7):** “YOLCULUK TAMAMLANDI”, kapsam hatırlatması, yeniden başlat, kapağa dönüş, yenileme sonrası “Kaldığınız yerden devam et”, kaldığı bölüm/sahneye (03/2) dönüş.
11. **Mobil/tablet (18):** 3 görünümde kapak taşması, sahne taşması, altyazı çakışması, çekmece taşması, lab taşması kontrolleri.
12. **Konsol hataları (1):** test boyunca 0 hata.

## 5. Sayısal Doğrulama (`npm run verify` — 87/87 + 6/6)

Doğrulanan başlıca örnekler: λ(10 GHz)=0,02998 m; 100 kW=80 dBm; P_r(100 kW, 30 dBi, 2 m², 50 km, L=3 dB)=−111,39 dBm; N(1 MHz, NF 3)=−111,0 dBm; SNR=−0,39 dB; R⁻⁴ 2× menzil=−12,04 dB; FSPL(10 GHz, 10 km)=132,44 dB; küre RCS r=0,5 m=0,785 m²/−1,05 dBsm; RCS 16×→menzil ×0,5; J/S(30 km, Pj 10 W, Gj 10 dBi)=37,52 dB; L=3 dB ile 40,52 dB; R_bt(Pj 10 W, σ 2 m²)=0,5635 km; R_bt(Pj 1 W, Gj 6 dBi, σ 5 m²)=4,4656 km; Pj×4→R_bt×0,5; eşik +3→+10 dB→×√10; uzak destek J/S=R_t 100 km, R_j 150 km→44,47 dB; bant cezası −20 dB; duty %2→200 W; PRF(420 µs)=2380,95 Hz; chaff λ/2=1,499 cm; σ₁=1,5278 cm²; 2M şerit=305,56 m²/24,85 dBsm; 3 GHz=35,31 dBsm (+10,46 dB); çözünürlük hacmi=2,154×10⁶ m³; 60 s hücre oranı 0,1562 / 16,78 dBsm; DRFM Δτ(300 m)=2,0014 µs; menzil çöz. 1 µs=149,90 m, 5 MHz=29,98 m; SQNR 4/8/12 bit=25,84/49,92/74,0 dB; Bτ=200→23,01 dB; dwell 500 hop/s=2,0 ms; jam oranı %80; kritik hop 2500/s; baraj cezası −36,99 dB; kısmi bant 28,75 dB; ESM örnek 46,15 km vs 168,8 km (3,66×); 1 ns=0,2998 m; TDOA 15 km=50.034,6 µs; FDOA 10 GHz 10 m/s=333,56 Hz; %95 elips ölçeği 2,4477σ; standart hata 0,1265 km / %95 GA 0,2479 km; 4000 koşu yarı genişlik ×0,5; ufuk 10 km=412 km, 10 m=13,03 km; BPSK temiz BER ≈3,87×10⁻⁶; güvenlik payı −6,02 dB; içerik: 13 bölüm, 53 sahne, 53 manifest, 44,44 dk, 26 soru, 70.478 karakter derinleşme, her bölümde kapsam + ≥3 çözümlü örnek + hata + saha notu, 150 terim, 15 tarihçe durağı, 19 fotoğraf (≤180 KB). Metin korumaları: kapak kapsam notu, localStorage anahtarı, başlık, yabancı ders adı yok, kurgusal RWR etiketi, anlatımda kapsam vurgusu.

## 6. Kapsam, Erişilebilirlik ve Bilinen Sınırlar

- **Kapsam sınırı:** Kapakta `#cover-scope`, README ve `docs/README.md`, 13 derinleşme notunun tamamında “Kapsam uyarısı” kutusu, RWR laboratuvarında “KURGUSAL EĞİTİM KÜTÜPHANESİ · GERÇEK TEHDİT VERİSİ DEĞİLDİR” etiketi. Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi yoktur.
- **Erişilebilirlik:** `aria-label`/`title`, `aria-live` altyazı, `role="slider"` zaman çizelgesi, sekme `aria-selected`/`role=tabpanel`, çekmece ve laboratuvarda `Tab` tuzağı, kapanınca odak iadesi, quiz geri bildiriminde `role="status"`, `prefers-reduced-motion`.
- **Bilinen sınırlar:** Görsel QA Chrome/Edge (Chromium) ile sınırlıdır; Firefox/Safari için ek duman testi yapılmadı. Vite chunk boyutu uyarısı kabul edildi. Sahne canvas'ı mobilde ölçeklenir; en iyi deneyim masaüstü/tablet yataydır. Rapor sonundaki testler tüm son düzeltmeleri içeren derleme üzerinde çalıştırılmıştır.

*Bu rapor `docs/qa/` çıktıları, `tests/smoke.mjs`, `scripts/verify-numbers.mjs`, `npm run build` ve `node scripts/build-site.mjs --only=eh --skip-install` sonuçlarına dayanır.*
