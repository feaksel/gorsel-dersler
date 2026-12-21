# Sıfırdan FPGA'e — Kapıdan RISC-V'e

> **Sesli, animasyonlu ve etkileşimli Türkçe dijital tasarım ansiklopedisi.** Mantık kapılarından kendi RISC-V işlemcinize: Boolean cebri, CMOS, FSM, zamanlama ve metastabilite, FPGA mimarisi, sentezlenebilir Verilog, doğrulama, pipeline, bellek/arayüzler, RV32I işlemcisi, önbellek, SoC ve kart üzerinde sentez/STA.

![Kapak](docs/qa/cover.png)

| | |
|---|---|
| **Bölüm / sahne** | 13 bölüm · 56 canvas sahne (tamamı bu derse özgü) |
| **Anlatım** | 44:08 Türkçe nöral ses (`yazgi-tts-1`, `male-01`), 96 kbps mono MP3; sahnede kelime kelime karaoke altyazı |
| **Laboratuvar** | 6 etkileşimli lab: Kapı & Boolean, FSM Tezgâhı, Zamanlama & Metastabilite, Pipeline RV32I CPU, FIFO & El Sıkışma, UART/SPI & STA |
| **Ansiklopedi** | Derinleşme (13 bölüm, KaTeX, **90.752 karakter**), **Föy** (Verilog & RV32I), Mini Test (26 açıklamalı soru), Sözlük (160 terim), Tarihçe (16 duraklı, 16 gerçek Wikimedia fotoğrafı) |
| **Doğrulama** | `npm run verify` 167/167 · `npm test` 184/184 Playwright · sıfır konsol hatası · mobil 390×844 ve tablet 768×1024 taşmasız |

## Hızlı Başlangıç

```powershell
cd courses/fpga
npm install
npm run dev        # http://127.0.0.1:4173
# veya üretim:
npm run build
npm run preview
```

| Komut | Ne yapar? |
|---|---|
| `npm run verify` | 167 sayısal/metin kontrolü: Quine–McCluskey, CMOS gücü, RV32I kodlama/decoder/simülatör (4 program), pipeline $T(k)$, STA WNS/TNS, AMAT/CPI, FIFO/Gray, UART/SPI/AXI, MTBF, veri bütünlüğü, ses manifesti, fotoğraf/lisans, metin korumaları (`scripts/verify-numbers.mjs`) |
| `npm test` | Üretim derlemesi + boş portta preview + 184 Playwright kontrolü: veri, kapak, oynatma, gezinme, zaman çizelgesi, hız/CC/ses, altyazı, KaTeX, test, sözlük, tarihçe, 6 lab etkileşimi, kapanış/final kartı, yenilemede devam, mobil/tablet taşma + altyazı yerleşimi, sıfır konsol hatası (`tests/smoke.mjs`) |
| `npm run build` | Vite üretim derlemesi (`dist/`, base `./`) |
| `npm run qa:shots -- --all --ui --labs` | Kapak, 56 sahnenin %62 karesi, UI ve 6 lab ekran görüntüsü (`docs/qa/`); sabit port kullanmaz, preview'u kapatır |
| `npm run audio:extract` | `src/data` → `script/narration.json` (TTS girdisi) |

Ses üretimi (yalnızca içerik değişince, global TTS kilidiyle):

```powershell
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
```

## Ekran Görüntüleri

| Sinema modu | Bölümler çekmecesi |
|---|---|
| ![Sinema](docs/qa/ui-cinema.png) | ![Bölümler](docs/qa/ui-sidebar.png) |

| Pipeline RV32I CPU labı | Zamanlama & Metastabilite labı |
|---|---|
| ![CPU lab](docs/qa/lab-cpu.png) | ![Zamanlama lab](docs/qa/lab-timing.png) |

| Kapı & Boolean labı | UART/SPI & STA labı |
|---|---|
| ![Kapı lab](docs/qa/lab-gates.png) | ![UART lab](docs/qa/lab-uart.png) |

Mobil ve tablet kontak sayfaları: [`docs/qa/dev-mobile.png`](docs/qa/dev-mobile.png), [`docs/qa/dev-tablet.png`](docs/qa/dev-tablet.png). Tüm sahne kareleri `docs/qa/chXX-sY.png` olarak çalışma ağacında üretilir.

## İçerik Haritası (13 bölüm · 56 sahne · 44:08)

| # | Bölüm | Sahne | Süre | Lab | Odak |
|---|---|--:|--:|---|---|
| 00 | Dijital Dünyaya Giriş | 3 | 2:20 | — | Analog-dijital sınırı, lojik seviyeler, neden FPGA? |
| 01 | Boolean Cebri ve Kapılar | 4 | 2:54 | Kapı & Boolean Atölyesi | Boolean, De Morgan, NAND evrenselliği, CMOS, Karnaugh |
| 02 | Birleşimsel Devreler | 4 | 3:02 | Kapı & Boolean Atölyesi | MUX, decoder, yarım/tam toplayıcı, CLA, ALU, PLA |
| 03 | Ardışıl Devreler ve FSM | 5 | 3:36 | FSM Tasarım Tezgâhı | Latch/FF, kurulum-tutma, Moore/Mealy, vardiya yazmacı |
| 04 | Zamanlama, Metastabilite ve CDC | 5 | 3:48 | Zamanlama & Metastabilite | Setup/hold, skew, metastability, MTBF, 2-FF, async FIFO |
| 05 | FPGA Mimarisi | 4 | 3:02 | — | LUT6, FF, BRAM, DSP48, yönlendirme, saat ağacı, aileler |
| 06 | HDL: Sentezlenebilir Verilog | 5 | 4:02 | — | Modül, `always_ff/comb`, parametre, generate, testbench |
| 07 | Simülasyon ve Doğrulama | 4 | 3:09 | — | Testbench, dalga okuma, self-checking, coverage, formal |
| 08 | Pipeline ve Performans | 4 | 3:15 | Pipeline CPU Adım Simülatörü | Kritik yol, $T(k)=8/k+0{,}4$, gecikme–verim, alan–frekans |
| 09 | Bellek ve Arayüzler | 4 | 3:21 | FIFO & El Sıkışma | Bellek hiyerarşisi, BRAM, FIFO, UART, SPI, AXI-Lite |
| 10 | İşlemci Tasarımı: RV32I | 5 | 4:17 | Pipeline CPU Adım Simülatörü | R/I/S/B/U/J kodlama, tek/çok döngü/pipeline, Hello RV32I |
| 11 | Riskler, Önbellek ve SoC | 5 | 3:58 | — | Forwarding, stall, dal tahmini, önbellek, soft-core SoC |
| 12 | Sentez, STA ve Kart Üzerinde | 4 | 3:22 | UART/SPI & Zamanlama Raporu | Sentez, P&R, WNS/TNS, ILA, Basys 3 |

## Laboratuvarlar

1. **Kapı & Boolean Atölyesi** — 3 değişkenli doğruluk tablosu, Quine–McCluskey SOP, Karnaugh grupları, kapı devresi, NAND-only, canlı dalga. Varsayılan "Çoğunluk" → `BC + AC + AB`; "Tek eşlik" → 4 terim / 12 literal.
2. **FSM Tasarım Tezgâhı** — Otomat (5+5+5 → KAHVE), trafik lambası, 1011 dedektörü; Moore ↔ Mealy; durum tablosu, çıkış dalgası, tek adım / otomatik dizi.
3. **Zamanlama & Metastabilite** — 5 kaydırıcı (f_clk, t_cq, t_comb, t_setup, skew) ve 2/3-FF seçimi. Varsayılan 100 MHz → T_min 8,9 ns, slack +1,10 ns, Fmax 112,4 MHz; 130 MHz → SETUP İHLALİ.
4. **Pipeline CPU Adım Simülatörü** — gerçek RV32I kodlamalı `sum10`, `loaduse`, `arraysum`, `fib`; IF/ID/EX/MEM/WB, forwarding, load-use kabarcığı, x0=0.
5. **FIFO & El Sıkışma** — 8 gözlü yuvarlak tampon, ikili + Gray işaretçiler, FULL/EMPTY/ALMOST_FULL, eşik kaydırıcı, eşzamanlı yaz-oku.
6. **UART/SPI & Zamanlama Raporu** — 8N1 çerçeve + 16× örnekleme, SPI mod 0, baud bölücü (50 MHz/115200 → 434, %0,006 hata), alan–frekans önceliği (LUT/FF/Fmax/slack).

## Klavye Kısayolları

`Space` oynat/duraklat · `←/→` ±5 sn · `Shift+←/→` önceki/sonraki sahne · `N` sonraki · `S` hız · `C` altyazı · `M` ses · `B` bölümler · `D` derinleşme · `L` laboratuvar · `F` tam ekran · `Esc` kapat. İlerleme, quiz cevapları ve tercihler `localStorage` (`gorsel-dersler-fpga-v1`) anahtarında saklanır.

## Klasör Yapısı

```
courses/fpga/
├─ index.html · package.json · vite.config.js · course.json
├─ hub/cover.webp                (1200×675 WebP, 52,4 KB)
├─ src/
│  ├─ main.js · styles.css · ui/icons.js
│  ├─ engine/                    cover.js · stage.js · draw.js · captions.js
│  ├─ chapters/                  kit.js + ch00…ch12 (56 sahnenin canvas çizimi)
│  ├─ labs/                      common.js · gates · fsm · timing · cpu · fifo · uart · index.js
│  └─ data/                      chapters/ (metin+quiz) · deep/ (KaTeX) · rv32i.js · cheat.js · glossary.js · timeline.js · labs.js
├─ public/                       audio/ (56 MP3 + manifest.json) · img/history/ (16 WebP + _downloads.json) · favicon.svg
├─ scripts/                      generate_audio.py · extract-narration.mjs · fetch_images.py · verify-numbers.mjs · qa-screenshots.mjs
├─ tests/smoke.mjs
└─ docs/                         PLAN.md · QA-RAPORU.md · SUNUM_METNI.md · KAYNAKCA.md · arastirma/ · qa/
```

## Dokümantasyon

- [`docs/PLAN.md`](docs/PLAN.md) — hedef kitle, bölüm haritası, lablar, riskler, kalite kapıları, durum.
- [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) — üç geçişli rötüş (doğruluk, görsel, doğrulama/cihaz), bulgu → düzeltme → doğrulama tabloları, test sonuçları.
- [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) — bölüm bazlı birincil kaynaklar, 16 fotoğrafın lisans/atıf tablosu, yazılım/font/ses kaynakları.
- [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md) — 56 sahnenin tam anlatım metni ve 26 quiz sorusu (veriden üretilir).
- [`docs/arastirma/`](docs/arastirma/) — dört doğrulanmış araştırma notu (Boolean/CMOS, zamanlama/FPGA/Verilog, pipeline/RV32I/bellek, sentez/STA/kart/fotoğraf).

## QA Özeti

- **`npm run verify`:** 167/167 kontrol (formüller, RV32I kodlama + simülatör, pipeline/STA/önbellek/UART/MTBF, veri bütünlüğü, ses manifesti 56 sahne / 2647,6 sn, 16 fotoğraf ve lisans, metin korumaları).
- **`npm test`:** 184/184 Playwright kontrolü, 0 konsol/sayfa hatası; mobil 390×844, mobil yatay 844×390 ve tablet 768×1024'te yatay taşma yok, altyazı sahnenin üstüne binmiyor.
- **Görsel rötüş:** 56 sahnenin %62 karesi + kapak + 7 UI + 6 lab + cihaz görüntüleri; 3 geçişte 30+ bulgu düzeltildi (ayrıntılar `docs/QA-RAPORU.md`).
- **Dinamizm:** 56/56 sahnede farklı zaman kareleri farklı (sürekli hareket); `prefers-reduced-motion` korunur.
- **Build:** `npm run build` temiz; `node ../../scripts/build-site.mjs --only=fpga --skip-install` hub kaydını (`course.json` + `hub/cover.webp`) doğrular.

## Lisans ve Atıflar

Kod ve özgün içerik bu depo kapsamındadır. Fotoğraflar Wikimedia Commons'tan CC0 / Public domain / CC BY / CC BY-SA lisanslarıyla alınmıştır; dosya bazlı atıf ve lisanslar `docs/KAYNAKCA.md` §3'te, uygulama içinde Tarihçe panelinde ve sahne köşelerinde yer alır. Yazılım bileşenleri: Vite, KaTeX, Playwright-core, `@fontsource-variable/*` (Space Grotesk, Manrope, JetBrains Mono), `yazgi-tts-1` ses üretimi.
