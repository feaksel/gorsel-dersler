# QA RAPORU — Sıfırdan FPGA'e: Kapıdan RISC-V'e

> **Tarih:** 21 Aralık 2026 · **Dal:** `t3/fpga-kapidan-riscv-dersi` · **Klasör:** `courses/fpga`
> **Ortam:** Windows 11, Node.js v24.14.1, Vite 8.4.4, headless Chrome (Playwright-core 1.66), Python 3.12 + Pillow (görsel denetim).
> **İlke:** Sabit port kullanılmadı; `qa-screenshots.mjs` ve `tests/smoke.mjs` boş port bulur (`net.createServer(0)`), `vite preview --strictPort` başlatır ve `finally`/`exit`'te süreci öldürür. Test sonunda açık süreç bırakılmadı.

## 1. Özet

| Kapı | Hedef | Sonuç | Durum |
|---|---|---|---|
| `npm run verify` (`scripts/verify-numbers.mjs`) | ≥ 40 sayısal/metin kontrolü | **167 / 167** | ✅ |
| `npm test` (`tests/smoke.mjs`, Playwright) | ≥ 50 kontrol, sıfır konsol hatası | **184 / 184**, 0 konsol/sayfa hatası | ✅ |
| `npm run build` | Temiz üretim derlemesi | Başarılı (`dist/`) | ✅ |
| `node scripts/build-site.mjs --only=fpga --skip-install` (worktree kökü) | Hub `course.json` doğrulaması + `_site/courses/fpga` | Başarılı; `window.HUB_EXTRA` içinde `fpga` kaydı | ✅ |
| Görsel rötüş | ≥ 2 tur (tüm sahnelerin %62 karesi, kapak, UI, 6 lab) | **3 geçiş**: Tur 1 (doğruluk + ilk tarama), Tur 2 (tam görsel rötüş), Tur 3 (doğrulama + kart/cihaz/smoke) | ✅ |
| Cihaz rötüşü | 390×844, 768×1024 (+844×390) taşma/çakışma yok | Taşma 0 px, altyazı çakışması 0 px | ✅ |
| Dinamizm rötüşü | Her sahnede görünür hareket | 56/56 sahnede 3 farklı zaman karesi birbirinden farklı | ✅ |
| `hub/cover.webp` | 1200×675 WebP, ≤ 120 KB | 1200×675, **52,4 KB** (kalite 86) | ✅ |
| `docs/qa/` kareleri | kapak + %62 kareleri + UI + 6 lab | 56 sahne + `cover.png` + 7 UI + 6 lab + 2 cihaz kontak sayfası | ✅ |

**İçerik sayıları (doğrulandı):** 13 bölüm · 56 sahne · 6 lab (8 bölüme bağlı) · 26 quiz sorusu · 160 sözlük terimi · 16 duraklı tarihçe (16/16 gerçek fotoğraf) · derinleşme **90.752 karakter** (hedef ≥ 62.000) · anlatım **56 sahne, 2647,6 sn = 44:08** (hedef 44–47 dk), 5.696 kelime, `yazgi-tts-1` / `yazgi:male-01`, her sahnede kelime zamanlaması · 0 stub/yer tutucu.

## 2. Doğruluk Rötüşü (Tur 1)

Tüm formüller, sabitler ve birimler birincil kaynaklarla (Xilinx UG474/UG473/UG479/UG472/DS180/DS181/UG901/UG906/UG908, RISC-V ISA, IEEE 1800-2017, Cummings CDC/FIFO, Ginosar 2011, Weste & Harris, Patterson & Hennessy, TI PC16550D, ARM AMBA AXI) karşılaştırıldı; `verify-numbers.mjs` 167 kontrolle sabitlendi. Bulgular:

| # | Bulgu (önce) | Etki | Düzeltme | Doğrulama |
|---|---|---|---|---|
| D1 | `deep/ch04`: MTBF paydası $T_0 f_{clk} f_{data}=15\,\text{ps}\times100\,\text{MHz}\times1\,\text{MHz}$ için **1,5** alınmış (doğrusu **1500**); buna bağlı "12,3 gün / 202 s" değerleri 1000× hatalı | Yüksek — nicel güvenilirlik iddiası | Payda $1{,}5\times10^3=1500$; $t_r=0{,}5$ ns → 1066,9 s (17,8 dk); 0,2 ns → 0,202 s; 8 ns → $3{,}9\times10^{88}$ yıl; 3-FF kazancı $e^{T_{clk}/\tau}\approx10^{124}$ | `verify`: payda, 0,5/0,2/8 ns ve yıl kontrolleri; metin koruması (eski ifadeler yasak) |
| D2 | `chapters/ch04.js` s3: MTBF paneli eski/hatalı değerleri gösteriyordu (kısa pencere ile tam çevrim karışıyordu) | Yüksek — sahnedeki sayı | Kısa pencere $t_r=55$ ps → MTBF ≈ 1,1 ms (kırmızı) ile tam çevrim $t_r=8{,}0$ ns → $3{,}9\times10^{88}$ yıl (yeşil) ayrımı; formül ve sabitler panelde | `verify`: `mtbf()` kontrolleri + QA karesi `ch04-s3.png` |
| D3 | `chapters/ch12.js` s2: düzeltme sonrası Fmax **103,4 MHz** yazıyordu; doğrusu $1/(10-0{,}188)=101{,}9$ MHz | Orta — STA örneği | Metin `101,9 MHz`; `deep/ch12` ve `research 04` aynı değerle hizalı | `verify`: `101,9 MHz` içerik koruması, `103,4` yasak; QA karesi `ch12-s2.png` |
| D4 | `chapters/ch01.js` veri: "B forward sadeleşir" ifadesi bozuk; `ch04` "dengesiz bir noktada"; `ch10` "gerçek bir sistem üzerinde çipin" | Düşük — anlatım metni | "B tek başına kalır", "kararsız denge noktası", "gerçek bir çipin minyatür örneği" | `verify` metin korumaları (yasak + içerik) |
| D5 | `verify-numbers.mjs` test tarafı: `srai x1,x2,3` için imm `0x203` verilmişti (funct7=0x20 → imm `0x403`, kod `0x40315093`); "pipeline k=16 ideal kazanç" ifadesi `16/T(16)/(1/T(1))=149,3` hesaplıyordu (doğrusu $T(1)/T(16)=8{,}4/0{,}9=9{,}33$) | Orta — doğrulama betiği yanlış ölçüt | Test ifadeleri düzeltildi; `deep/ch08` tablosu (16 → 1111,1 MHz, 14,4 ns, 9,33×) içerik korumasına eklendi | `verify` 167/167 |
| D6 | `chapters/kit.js` `gate()`: `endX = shape==='and' ? -0.6 * s : -0.34` ve ardından `x + endX * s` → `s` iki kez çarpılıyor, kapı giriş çubukları x=0'a kadar uzuyordu | Yüksek — tüm kapı çizimleri | `endX` ölçekten bağımsız (`-0.6 / -0.34`), tek çarpım; tüm kapılı sahneler yeniden çekildi | `verify` guard'ları (hatalı ve doğru biçim); QA kareleri |
| D7 | RV32I kodlama/decoder/simülatör: 4 programın sonuçları ve ara durumları bağımsız hesap | — | `src/data/rv32i.js` gerçek R/I/S/B/U/J formatları; `sum10` x1=55/MEM=55/35 komut/57 çevrim; `loaduse` 1 stall, x3=80, x4=85; `arraysum` 5 stall; `fib` x5=89 | `verify` 20+ RV32I kontrolü; smoke lab `cpu` etkileşim testleri |
| D8 | Diğer sayısal çekirdekler | — | QM (çoğunluk `BC+AC+AB`, eşlik 4 terim/12 literal), SQNR, CMOS gücü (3,27 mW; 1,8 V oranı 0,2975), kurulum bütçesi (8,9 ns → +1,1 ns; 112,4 MHz), pipeline $T(k)=8/k+0{,}4$, $S(n,k)$, STA WNS/TNS/hold, AMAT/CPI, Gray kod, BRAM/DSP, UART 434/868 + %0,006 / %0,469, SPI 640 ns, AXI-Lite 40 ns | `verify` (tümü yeşil) |

## 3. Görsel Rötüş (Tur 2 — tüm kareler, kapak, UI, 6 lab)

`node scripts/qa-screenshots.mjs --all --ui --labs` ile 1600×900 viewport'ta kapak, 56 sahnenin %62 karesi, 7 UI karesi ve 6 lab karesi alındı; kontak sayfaları (`sheet1..10`, `sheetui`, `sheetlabs`) gözle incelendi. Bulgular ve düzeltmeler:

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| G1 | `ch01` s1, `ch02` s2 (yarım toplayıcı), `ch04` s1, `ch07` s4, `ch11` s3 (tahminci), `ch12` s1/s3: panel/etiket çakışmaları, taşan çizim ve sıkışık yerleşim | Sahneler yeniden yazıldı (kapı yerleşimi, toplayıcı blokları, bütçe çubukları, dal tahmin diyagramı, çip kroki ızgarası, ILA paneli) | Yeniden çekim; `fix1/2/3` kontak sayfalarıyla karşılaştırma |
| G2 | `ch08` s2: pipeline ızgarası hücreleri taşıyor, satır etiketleri sıkışıyordu | Izgara sıkıştırıldı, satır/eksen etiketleri yeniden konumlandı | `ch08-s2.png` |
| G3 | `ch09` s4: AXI-Lite kanal etiketleri `MASTER` kutusuyla çakışıyordu | Kanal çizgileri ve etiketler sağa kaydırıldı | `ch09-s4.png` |
| G4 | `ch10` s4: pipeline lane başlıkları (Fetch/Decode/Execute/Memory/Writeback) hücrelere sığmıyordu | `F / D / E / M / W` kısaltmaları + üst başlıkta açıklama | `ch10-s4.png` |
| G5 | `ch10` s5: ilerleme göstergesi sahne ilerlemesine bağlı değildi; %62'de tamamlanma görünmüyordu | Animasyon `ep(u, …)` üzerinden sahne zamanına bağlandı; %62'de 55 = 0x37 ve "PROGRAM TAMAMLANDI" görünür | `ch10-s5.png`, smoke |
| G6 | `ch11` s5: "işlem:" etiketi veri yolu çizgisiyle üst üste biniyordu | Etiket bus'ın altındaki boşluğa taşındı | `ch11-s5.png` |
| G7 | `ch04` s3: metastabilite panelinde bazı açıklama satırları düşük kontrastlıydı | Metin renkleri/konumları düzenlendi, MTBF satırları netleştirildi | `ch04-s3.png` |
| G8 | Kapak (1600×900): alt bilgi satırındaki "13 çözümlü derinleşme" saat nehri ve "1 BİT AKIŞI" etiketiyle çakışıyordu | `drawClockRiver` başlangıcı x=690 → **x=800**; nehir etiketleri footer'ın sağına kaydı | `cover.png`, `hub/cover.webp`, `dev-covers.png` |
| G9 | Kapak (390×844 ve 768×1024): saat nehri/bit otobüsü footer metninin üzerinden geçiyor, chip zemini metin okunurluğunu azaltıyordu | `cover.js`: en-boy oranı < 1,15 iken nehir çizilmez ve zemin %56 karartılır; `cover.png` mobil/tablet yeniden çekildi | `dev-m-cover.png`, `dev-t-cover.png`, `dev-covers.png` |
| G10 | Tarihçe paneli başlığı hâlâ "1837 → 2026 · TELEKOMÜNİKASYONUN KISA TARİHİ" | "1837 → 2026 · DİJİTAL MANTIKTAN RISC-V'E KISA TARİH" | Smoke içerik kontrolü (`/RISC-V/` ve `!/TELEKOM/`) |
| G11 | `src/engine/draw.js` başlık yorumu "Sıfırdan Gigabit'e" | Ders adına güncellendi | Kod taraması (kalan ders-dışı metin yok) |

## 4. Doğrulama Rötüşü (Tur 3 — kart taşmaları, lab etkileşimi, cihaz, smoke)

Tam kareler yenilendikten sonra tüm 56 sahnenin alt kart bölgesi (y ≈ %70–85,5) tam çözünürlükte 7 şeritte (8 sahne/şerit) yeniden incelendi; ayrıca cihaz görüntüleri ve smoke testleri çalıştırıldı.

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| V1 | `statCard` alt metinleri (mono 11,5 px, 474 px kart) ~62 karakteri aşınca kart kenarından kesiliyordu; `ch12-s1` kart 1'de fark edildi (72 karakter). Sistematik taramada 44 metin fazla uzundu (ch02, ch03, ch04, ch06, ch07, ch08, ch09, ch10, ch11, ch12) | 44 kart alt metni anlamı korunarak ≤ 60 karaktere kısaltıldı (ör. "Mantığı ilkellere eşler; sabitleri yayar, optimize eder" 55; "IF/ID/EX/MEM/WB üst üste biner; forwarding ve stall çözer" 57) | Tüm kart bantları yeniden çekildi ve şerit şerit okundu; kesilen metin kalmadı (`cards1..7` arşiv kareleri) |
| V2 | UART labı: sistem saati kaydırıcısı `min=12, step=4, value=50` geçersiz adım birleşimi; tarayıcı değeri **52**'ye yuvarlıyor, varsayılan 50 MHz'de bölücü **451** (115.299 baud, %0,086 hata) çıkıyordu | `step=2` yapıldı; `r-sysclk` değişimine anlık `refresh()` geri çağrısı eklendi | Smoke: 50 MHz → **434**, 115.207,37 baud, %0,00638; 100 MHz → 868; 100 MHz/9600 → 10417 |
| V3 | FIFO labı: `almost_full` eşiği kaydırıcısı değişince bayrak göstergeleri bir sonraki işleme kadar güncellenmiyordu | `bindRange(..., refreshDom)` geri çağrısı eklendi | Smoke: eşik 2 → 2 kayıtta `ALMOST_FULL` anında görünür |
| V4 | Smoke ilk koşusu: 5 başarısız kontrol (bölüm sonu ileri davranışı beklentisi, FIFO eşiği, UART varsayılanı ve testin bayt alanı beklentisi) | Uygulama düzeltmeleri (V2, V3) + test beklentileri gerçek davranışa göre güncellendi (son sahnede ileri → kapanış kartı; `İlgili bölüm` ve `Sonraki Bölüm` ayrı test edilir) | Yeniden koşu: **184 / 184** |
| V5 | `docs/qa/console-errors.log` eski/boş yardımcı dosya; kontak sayfaları ve `__pycache__` çalışma artıkları | Silindi / `.gitignore`'a `__pycache__/`, `*.pyc` eklendi; yalnızca kalıcı QA görselleri whitelist'te | `git status` denetimi |

## 5. Cihaz ve Yerleşim Kontrolleri

Viewport'lar: **390×844** (mobil dikey), **844×390** (mobil yatay), **768×1024** (tablet dikey), **1440×900** (masaüstü referans). Görüntüler: `docs/qa/dev-mobile.png`, `docs/qa/dev-tablet.png`, `docs/qa/dev-covers.png` (kontak sayfaları); tek tek kareler `dev-m-*.png`, `dev-t-*.png`.

| Kontrol | 390×844 | 844×390 | 768×1024 | Yöntem |
|---|---|---|---|---|
| Kapak: başlık okunur, footer/nehir çakışması yok | ✅ (nehir gizli, zemin karartmalı) | ✅ | ✅ (nehir gizli) | `dev-covers.png` + görsel |
| Sahne (ch02-s2, ch03-s3, ch04-s1, ch10-s4, ch11-s5) taşma yok | ✅ | ✅ | ✅ | `document.documentElement.scrollWidth ≤ innerWidth+1`; görsel |
| Altyazı sahnenin üstüne binmez | ✅ (`cap.top ≥ sf.bottom−1`, overlap 0) | ✅ | ✅ | Smoke §11 (geometri) |
| Altyazı ekran dışına taşmaz, aktif kelime vurgusu görünür | ✅ (`cap.bottom ≤ vh+1`, 1 aktif kelime) | ✅ | ✅ | Smoke §11 |
| Bölümler çekmecesi (13 kart, dikey kaydırma) | ✅ | ✅ | ✅ | `dev-m-sidebar.png`, `dev-t-sidebar.png`; smoke |
| Ansiklopedi 5 sekme (Derinleşme, Föy, Mini Test, Sözlük, Tarihçe) | ✅ (sayfa taşması yok, 390 px'te içerik sarar) | ✅ | ✅ | Smoke §11 + `dev-m-deep/timeline.png` |
| Lab düzeni (tek sütun, kontroller + canvas + okumalar) | ✅ `gates`, `cpu` | ✅ | ✅ | `dev-m-lab-*.png`, `dev-t-lab-*.png`; smoke `mainOverflow ≤ 1` |
| Yatay sayfa taşması | 0 px | 0 px | 0 px | Smoke + cihaz betiği |

## 6. Dinamizm Rötüşü

Her sahne için `stage-canvas` üç farklı zamanda (sahnenin %22'sinde 140 ms ve 420 ms sonra; %62'sinde 240 ms sonra) PNG verisine çevrilip hash karşılaştırıldı: **56/56 sahnede kareler farklı** (0 sabit kare). Bu, sahnelerin `clock` (sürekli akan sinyal/dalga/parçacık) ve `u` (olay ilerlemesi) tabanlı canlı animasyonunu doğrular; `prefers-reduced-motion` CSS kuralları korunur. Konsol hatası: 0.

## 7. Test Kapsamı (Smoke — 184 kontrol)

- **Veri (13 kontrol):** 13 bölüm, 56 sahne, manifest 56, toplam 44:08, 56 sahnede kelime zamanlaması, motor `yazgi-tts-1`/`male-01`, 26 quiz (4 seçenek + açıklama), derinleşme ≥ 62k, 8 lab bağlı bölüm, kapak meta (13 / 56 / ≈ 44 dk / 6), kapak başlığı.
- **Oynatma & gezinme (26):** Başlat → otomatik oynatma, duraklat, Space, ileri/geri düğmeleri, Shift+→/←, N, bölüm sonu kapanış kartı ve "Sonraki Bölüm", ilk sahnede Shift+← → t=0, zaman çizelgesine tıklama + konumlanma, ±5 sn ok tuşları.
- **Konsol & kısayollar (21):** hız düğmesi + odaklı düğmede Space davranışı, CC/C, M, S, 1×'e dönüş, karaoke (`.cur`/`.done`/aktif parça), B/Esc, D, L/Esc.
- **Ansiklopedi (29):** Derinleşme (KaTeX > 3, `.deep`, ≥3 `.worked`, warn + field kutuları), 5 sekme, Föy (RV32I/Verilog, tablo, kod, KaTeX), Mini Test (2 soru, doğru → 2/2, açıklamalar, `.correct`, localStorage `gorsel-dersler-fpga-v1`, yanlış → `.wrong` + 1/2), Sözlük (≥150, "karnaugh" araması daraltır, bulunmayan terim → 0), Tarihçe (16 durak, 16 fotoğraf, ≥14 yüklenen görsel, 16 atıf, taşma yok, başlık RISC-V), Escape.
- **Bölümler & lablar (63):** 13 bölüm kartı, kart → bölüm 04, 5 segment; 6 labın her biri: açılış/canvas/kontrol/`window.__lab`, aktif sekme, taşma yok, kapanış + etkileşimler:
  - `gates`: Çoğunluk → `BC + AC + AB`, hücre değiştirme, eşlik 4 terim/12 literal, giriş C=1 → F=1 (m1), NAND-only.
  - `fsm`: Otomat Moore 5+5+5 → S3/KAHVE, 4. adım → S0 çıkış 1, Mealy 3 durum + aynı çevrim çıkış, 1011 dedektörü + tek adım.
  - `timing`: 100 MHz → 8,9 ns / +1,10 ns / 112,4 MHz / TAMAM, 130 MHz → −1,21 ns / SETUP İHLALİ, 3-FF → MTBF büyür, t_comb 9,5 → T_min 11,9 / ihlal.
  - `cpu`: tek adım, `sum10` (x1=55, MEM=55, 35 komut, 57 çevrim), `loaduse` (1 stall, x3=80, x4=85), `arraysum` (5 stall), `fib` (x5=89, x0=0), okuma kutuları.
  - `fifo`: 8 yazma → 8/8 + FULL, 9. yazma → ovf=1, okuma → 7/8 + ALMOST_FULL, eşik 3, sıfırla → EMPTY, eşik 2 → ALMOST_FULL, eşzamanlı yaz-oku doluluğu sabit.
  - `uart`: 50 MHz/115200 → 434 / 115.207,37 / %0,006 / 27,125 tik, dengeli 3400 LUT/154 MHz/+3,51 ns, Hız 5200 LUT/208 MHz, 100 MHz → 868, 9600 → 10417, bayt 0x55.
  - Lab gezinme çubuğu `uart`'a geçiş, "İlgili bölümü aç" → Bölüm 12 sahne 1, `#lab-close`.
- **Kapanış & devam (12):** kapanış kartı, "Sonraki Bölüm", final "YOLCULUK TAMAMLANDI", yeniden başlat/lab düğmeleri, kapağa dönüş, "Kaldığın yerden devam et", sayfa yenileme sonrası resume + localStorage kalıcılığı (Bölüm 03 · Sahne 2, ~7. sn).
- **Mobil/tablet (17):** 3 viewport × (altyazı sahne üstüne binmez, ekran dışına taşmaz, yatay sayfa taşması yok, altyazı + `.cur` var) + mobil 5 çekmece + Bölümler + lab `gates` taşma kontrolleri.
- **Konsol (1):** tüm test boyunca 0 konsol/sayfa hatası.

## 8. Bilinen Sınırlar / Notlar

- `docs/qa/` içindeki 56 sahne karesi (`chXX-sY.png`), UI ve lab kareleri çalışma ağacında mevcuttur; depoya izlenen kalıcı kareler `cover.png`, `ui-cinema.png`, `ui-*.png`, `lab-*.png`, `dev-mobile.png`, `dev-tablet.png`'dir (boyut dengesi için sahne kareleri `.gitignore` ile dışarıda tutulur; `npm run qa:shots -- --all --ui --labs` ile yeniden üretilir).
- UART labındaki LUT/FF/Fmax değerleri (2100/3400/5200 LUT vb.) öğretici amaçlı sentez önceliği modelleridir; gerçek Vivado raporu değildir ve lab açıklamasında bu belirtilir.
- `fpga-module.webp` bir FPGA çipi değil, Enclustra'nın sistem modülü standıdır ve tarihçede doğru başlıkla ("FPGA ekosistemi") kullanılır; `xc2018.webp` XC2064'ün aynı aileden (XC2018) temsilcisidir.
- Anlatım sesi `yazgi-tts-1` (`male-01`) ile yerel olarak üretilmiştir; `script/tts-log.txt` üretim günlüğü olduğu için depoya eklenmez.

## 9. Son Koşular (kanıt)

```
$ npm run verify
[verify] 167/167 kontrol geçti · derinleşme toplamı 90752 karakter · 160 terim · 56 sahne · 6 lab
[verify] ses: 56 sahne, 2647.6 sn = 44.13 dk (hedef 44–47 dk)

$ npm test
Smoke testleri: 184 geçti, 0 başarısız (toplam 184)

$ npm run build
✓ built in … (dist/ üretildi; hata/uyarı yok)

$ node ../../scripts/build-site.mjs --only=fpga --skip-install
Hub hazır: … ek ders courses.generated.js içine yazıldı

$ node scripts/qa-screenshots.mjs --all --ui --labs
✓ cover.png · ✓ ui-*.png · ✓ lab-gates/fsm/timing/cpu/fifo/uart.png · ✓ bölüm 00…12
Konsol hatası yok.
```
