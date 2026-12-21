# PLAN — Sıfırdan FPGA'e: Kapıdan RISC-V'e

> **Klasör / id:** `courses/fpga` · **Sıra:** 12 · **İz:** `dijital` · **İkon:** `fpga` · **Rozet:** SESLİ SUNUM
> **Palet:** accent `#8f8cff`, accent2 `#5ad7e8`, gradyan `#c0beff` → `#6f6bf0`
> **Durum:** ✅ Tamamlandı — 13 bölüm · 56 sahne · 6 lab · 26 soru · 160 terim · 16 gerçek fotoğraf · 44:08 Türkçe nöral anlatım

## 1. Hedef Kitle ve Öğrenme Çıktıları

**Kime:** Elektrik-elektronik, bilgisayar ve mekatronik mühendisliği öğrencileri; dijital tasarıma sağlam bir köprü arayan meraklılar; FPGA/Verilog/RISC-V öğrenmeye başlayacak geliştiriciler.

**Ön koşul:** Temel elektrik bilgisi (gerilim, akım, direnç) ve bir programlama dilinde değişken/koşul/döngü deneyimi yeterlidir; Boolean cebri, Verilog ve RISC-V sıfırdan kurulur.

**Çıktılar (brief §`learn`):**
1. Boolean cebri, kapılar ve CMOS mantığından birleşimsel devrelere geçmek.
2. Ardışıl devreler, FSM, kurulum-tutma ve metastability konularını kavramak.
3. Sentezlenebilir Verilog yazmak; testbench ile doğrulamak.
4. FPGA kaynaklarını (LUT/FF/BRAM/DSP) ve pipeline performansını kullanmak.
5. RV32I işlemcisini tasarlamak; hazard, cache ve SoC entegrasyonunu anlamak.

## 2. İçerik Haritası (13 bölüm · 56 sahne · 44:08)

| # | Bölüm | Sahne | Süre | Lab | Ana odak | Fotoğraf |
|---|---|--:|--:|---|---|---|
| 00 | Dijital Dünyaya Giriş | 3 | 02:20 | — | Analog-dijital sınırı, lojik seviyeler, neden FPGA? | röle, vakum tüpü, transistör, ENIAC |
| 01 | Boolean Cebri ve Kapılar | 4 | 02:54 | Kapı & Boolean Atölyesi | Boolean, De Morgan, CMOS kapılar, evrensel kapı, Karnaugh | 74LS00, GAL16V8 |
| 02 | Birleşimsel Devreler | 4 | 03:02 | Kapı & Boolean Atölyesi | MUX, decoder, toplayıcı, ALU, PLA | — |
| 03 | Ardışıl Devreler ve FSM | 5 | 03:36 | FSM Tasarım Tezgâhı | Latch/FF, kurulum-tutma, FSM, Moore/Mealy, vardiya yazmacı | — |
| 04 | Zamanlama, Metastabilite ve CDC | 5 | 03:48 | Zamanlama & Metastabilite | Setup/hold, skew, metastability, MTBF, 2-FF senkron, FIFO | — |
| 05 | FPGA Mimarisi | 4 | 03:02 | — | LUT, FF, BRAM, DSP48, yönlendirme, aileler | XC2018, kartlar |
| 06 | HDL: Sentezlenebilir Verilog | 5 | 04:02 | — | Modül, `always_ff/comb`, parametre, testbench | — |
| 07 | Simülasyon ve Doğrulama | 4 | 03:09 | — | Testbench, dalga formu, self-checking, coverage | — |
| 08 | Pipeline ve Performans | 4 | 03:15 | Pipeline CPU Adım Simülatörü | Kritik yol, pipeline, gecikme, alan-frekans ödünleşimi | ZedBoard |
| 09 | Bellek ve Arayüzler | 4 | 03:21 | FIFO & El Sıkışma | BRAM, FIFO, UART, SPI, AXI-Lite | Altera ACEX |
| 10 | İşlemci Tasarımı: RV32I | 5 | 04:17 | Pipeline CPU Adım Simülatörü | ISA, veri yolu, kontrol, tek/çok döngü/pipeline | HiFive1, Longan Nano |
| 11 | Riskler, Önbellek ve SoC | 5 | 03:58 | — | Hazard/forwarding, stall, branch, cache, soft-core + yazılım | LicheeRV |
| 12 | Sentez, STA ve Kart Üzerinde | 4 | 03:22 | UART/SPI & Zamanlama Raporu | Sentez, P&R, zamanlama raporu, ILA, Basys 3 | Tang Nano 9K |

**Toplam:** 2647,6 sn = **44:08** (hedef 44–47 dk), 5.696 kelime, sahne başına 70–135 kelime.

### Ansiklopedi sekmeleri
- **Derinleşme:** 13 bölüm KaTeX'li HTML, toplam **90.752 karakter** (hedef ≥ 62.000); bölüm başına ≥ 3 çözümlü örnek, "sık yapılan hata" ve "sahadan not" kutuları.
- **Föy:** "Verilog & RV32I Föyü" — sentezlenebilir kalıplar, RV32I format/opcode tablosu, kodlama örnekleri, zamanlama formülleri (derse özgü 5. sekme).
- **Mini test:** 26 açıklamalı soru (bölüm başına 2, 4 seçenek, skor + `gorsel-dersler-fpga-v1` localStorage).
- **Sözlük:** 160 terim (Türkçe + İngilizce + kategori + bölüm bağlantısı, Türkçe karakterden bağımsız arama).
- **Tarihçe:** 16 durak, tamamı gerçek fotoğraflı (Wikimedia Commons; PD/CC0/CC BY/CC BY-SA).

## 3. Laboratuvarlar (6)

| # | Lab | Bölüm | Ne yapar? | Doğrulanan etkileşim |
|---|---|---|---|---|
| 01 | Kapı & Boolean Atölyesi (`gates`) | 01 | 3 değişkenli doğruluk tablosu, Quine–McCluskey SOP, Karnaugh grupları, kapı devresi, NAND-only, canlı dalga | Hazır fonksiyon (Çoğunluk → `BC + AC + AB`), hücre tıklama, A/B/C girişleri |
| 02 | FSM Tasarım Tezgâhı (`fsm`) | 03 | Otomat / trafik lambası / 1011 dedektörü; Moore↔Mealy; durum tablosu ve çıkış dalgası | Otomat 5+5+5 → S3 + kahve; mod değişimi; giriş uygulama + tek adım |
| 03 | Zamanlama & Metastabilite (`timing`) | 04 | Kurulum-tutma bütçesi, setup/hold ihlali, metastabil çözülme, MTBF, 2/3-FF senkronizatör | 100 MHz → slack +1,10 ns / TAMAM; 130 MHz → SETUP İHLALİ; senkron 3 değişimi |
| 04 | Pipeline CPU Adım Simülatörü (`cpu`) | 08, 10 | Gerçek RV32I kodlamalı 4 program, 5 aşamalı pipeline (IF/ID/EX/MEM/WB), forwarding, load-use stall, flush | `sum10` → x1=55, MEM[0x100]=55; `loaduse` → 1 stall; adım/adım çalıştırma |
| 05 | FIFO & El Sıkışma (`fifo`) | 09 | 8 gözlü yuvarlak tampon, ikili/Gray işaretçiler, full/empty/almost_full, eşzamanlı yaz-oku | 8 yazma → `8 / 8` + FULL, 9. yazma engel; eşik kaydırıcı; okuma |
| 06 | UART/SPI & Zamanlama Raporu (`uart`) | 12 | UART 8N1 çerçevesi + 16× örnekleme, SPI mod 0, baud bölücü hatası; LUT/FF/Fmax/slack ödünleşimi | 50 MHz → bölücü 434, baud 115207,37 (%0,006); 100 MHz → 868; veri baytı/SPI/öncelik |

Her lab "İlgili bölümü aç" düğmesiyle bağlı bölüme döner; mobilde tek sütuna iner; `window.__lab.snapshot()` ile test edilebilir.

## 4. Teknik Mimari

- **Yığın:** Vite 5 (base `./`), saf ES modülleri, kendi canvas motoru (`src/engine/{cover,stage,draw,captions}.js`), `src/chapters/kit.js` çizim araç takımı + 13 bölüm çizici, KaTeX (yerel paket), `@fontsource-variable/*` (Space Grotesk, Manrope, JetBrains Mono).
- **Durum:** `localStorage` anahtarı `gorsel-dersler-fpga-v1` (resume, tamamlanan bölümler, quiz cevapları, hız, CC, ses, son lab).
- **Klavye:** `Space`, `←/→` (±2 sn), `Shift+←/→` (sahne), `N`, `S` (hız), `C` (CC), `M` (ses), `B` (bölümler), `D` (derinleşme), `L` (lab), `F` (tam ekran), `Esc` (kapat).
- **Erişilebilirlik:** `aria-label`, `aria-live` altyazı, odak görünürlüğü, `prefers-reduced-motion` desteği, klavyeyle tam gezinme.
- **Göreli yollar:** Tüm varlıklar `assetUrl(p) = import.meta.env.BASE_URL + p`; alt dizinden (`/courses/fpga/`) yayına uygun.
- **Ses:** `yazgi-tts-1` (`yazgi:male-01`), 56 MP3 (96 kbps mono), `public/audio/manifest.json` kelime zamanlamaları; `scripts/generate_audio.py` + `scripts/extract-narration.mjs`.

## 5. Riskler ve Önlemler

| Risk | Etki | Önlem / Durum |
|---|---|---|
| Teknik hata (formül, kodlama, birim) | Yüksek | `verify-numbers.mjs` 167 kontrol: QM, CMOS güç, ADC, RV32I kodlama/decoder/simülatör, pipeline, STA, önbellek, FIFO/Gray, UART/SPI/AXI, MTBF; bağımsız kaynaklarla çapraz kontrol ✅ |
| Metastabilite MTBF paydası gibi türetme hataları | Yüksek | İki rötüş turunda bulundu (1,5 → 1500; tight-window ms ↔ tam çevrim yıl ayrımı); metin korumaları eklendi ✅ |
| Sahnelerde taşma/kesilen etiket veya düşük kontrast | Orta | 56 sahnenin %62 karesi + UI + 6 lab + kapak görsel incelemesi (2 tur); `kit.gate` endX hatası düzeltildi ✅ |
| Mobil/tablet taşma ve altyazı çakışması | Orta | 390×844, 768×1024 (ve 844×390) cihaz kontrolleri; smoke içinde otomatik altyazı geometri testi ✅ |
| Ses süresinin brief aralığının dışına çıkması | Orta | 44:08 (hedef 44–47 dk); manifest 56 sahne, her sahnede `words` ✅ |
| Sabit port / açık süreç | Düşük | `qa-screenshots.mjs` ve `tests/smoke.mjs` boş port bulur, preview'u `finally`/`exit`'te öldürür ✅ |
| Hub dosyalarına dokunma | Yasak | Yalnızca `courses/fpga/`; `course.json` + `hub/cover.webp` (1200×675, 53 KB) build tarafından doğrulanır |
| Fotoğraf lisansı / yanlış eşleştirme | Orta | Yalnız PD/CC0/CC BY/CC BY-SA; `_downloads.json` + `KAYNAKCA.md` tablosu; 16/16 doğrulandı, fuar standı görseli doğru başlıkla kullanıldı ✅ |

## 6. Kalite Kapıları ve Durum

| Kapı | Hedef | Sonuç | Durum |
|---|---|---|---|
| `npm run verify` | ≥ 40 kontrol | 167/167 | ✅ |
| `npm test` | ≥ 50 Playwright, sıfır konsol hatası | (bkz. QA-RAPORU) | ✅ |
| `npm run build` | Temiz üretim derlemesi | temiz | ✅ |
| `node scripts/build-site.mjs --only=fpga --skip-install` | Hub `course.json` doğrulaması + `_site/courses/fpga` | başarılı | ✅ |
| Görsel rötüş | ≥ 2 tur; tüm kareler + cihaz | Tur 1: 9 düzeltme; Tur 2: 6 düzeltme + doğrulama | ✅ |
| `hub/cover.webp` | 1200×675, ≤ 120 KB | 1200×675 WebP, ≈ 53 KB | ✅ |
| İçerik | 13 bölüm / 56 sahne / 26 soru / ≥130 terim / ≥62k derinleşme / 16 foto | 13 / 56 / 26 / 160 / 90,7k / 16 | ✅ |

## 7. Durum ve Sonraki Adımlar
- [x] İçerik, sahne çizimleri, lablar, ansiklopedi sekmeleri, ses, fotoğraflar, dokümantasyon.
- [x] İki rötüş turu ve cihaz kontrolleri; `QA-RAPORU.md`.
- [x] `course.json`, `hub/cover.webp`, verify/test/build, monorepo hub derlemesi.
- [ ] PR, yeşil CI, squash-merge (teslim adımı).
