# 12 · Sıfırdan FPGA'e — Kapıdan RISC-V'e

> **Klasör / id:** `courses/fpga` · **Sıra:** 12 · **İz:** `dijital` · **İkon:** `fpga`
> **Renkler:** accent `#8f8cff`, accent2 `#5ad7e8`, grad `["#c0beff", "#6f6bf0"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 56 sahne · ~47 dk anlatım · 6 lab · 26 soru · ~150 terim · 16 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `FPGA'E` · `name`: `Sıfırdan FPGA'e` · `short`: `FPGA'e`
- `fullTitle`: `Sıfırdan FPGA'e — Kapıdan RISC-V'e` · `category`: `Dijital Tasarım & RTL`
- `kicker`: `KAPIDAN RISC-V'E · DİJİTAL TASARIM VE HDL`
- `desc`: "Mantık kapılarından kendi RISC-V işlemcine: Boolean cebri, FSM, zamanlama, sentezlenebilir Verilog, pipeline, bellek ve SoC. Dalga formlarını ve CPU adımlarını canlı izleyerek dijital tasarımı öğren."
- `blurb`: "Kapıdan RISC-V'e: Boolean, FSM, zamanlama, Verilog, pipeline, bellek, AXI ve kendi işlemcin."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "fpga dijital tasarim rtl verilog vhdl lut flip flop fsm zamanlama metastability pipeline risc-v rv32i axi sentez sta"

## Bölüm Haritası (13 bölüm · 56 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Dijital Dünyaya Giriş | 3 | — | Analog-dijital sınırı, lojik seviyeler, neden FPGA? |
| 01 | Boolean Cebri ve Kapılar | 4 | Kapı & Boolean Atölyesi | Boolean, De Morgan, CMOS kapılar, evrensel kapı |
| 02 | Birleşimsel Devreler | 4 | Kapı & Boolean Atölyesi | MUX, decoder, toplayıcı, ALU, PLA |
| 03 | Ardışıl Devreler ve FSM | 5 | FSM Tasarım Tezgâhı | Latch/FF, kurulum-tutma, FSM, Moore/Mealy, vardiya yazmacı |
| 04 | Zamanlama, Metastabilite ve CDC | 5 | Zamanlama & Metastabilite | Setup/hold, skew, metastability, 2-FF senkron, FIFO |
| 05 | FPGA Mimarisi | 4 | — | LUT, FF, BRAM, DSP48, yönlendirme, aileler |
| 06 | HDL: Sentezlenebilir Verilog | 5 | — | Modül, `always_ff/comb`, parametre, testbench |
| 07 | Simülasyon ve Doğrulama | 4 | — | Testbench, dalga formu, self-checking, coverage |
| 08 | Pipeline ve Performans | 4 | Pipeline CPU Adım Simülatörü | Kritik yol, pipeline, gecikme, alan-frekans ödünleşimi |
| 09 | Bellek ve Arayüzler | 4 | FIFO & El Sıkışma | BRAM, FIFO, UART, SPI, AXI-Lite |
| 10 | İşlemci Tasarımı: RV32I | 5 | Pipeline CPU Adım Simülatörü | ISA, veri yolu, kontrol, tek/çok döngü/pipeline |
| 11 | Riskler, Önbellek ve SoC | 5 | — | Hazard/forwarding, stall, branch, cache, soft-core + yazılım |
| 12 | Sentez, STA ve Kart Üzerinde | 4 | — | Sentez, P&R, zamanlama raporu, ILA, Basys3 |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 56 sahne.

## 6 Laboratuvar
1. **Kapı & Boolean Atölyesi** — doğruluk tablosu, Karnaugh sadeleştirme, kapı devresi ve dalga çıkışı.
2. **FSM Tasarım Tezgâhı** — durum geçiş diyagramı çiz; durum tablosu, Moore/Mealy çıkışı ve zaman içinde adım adım izleme.
3. **Zamanlama & Metastabilite** — setup/hold ihlali, metastable çözülme süresi, 2-FF senkronizasyonu, CDC.
4. **Pipeline CPU Adım Simülatörü** — RV32I komutlarını adım adım çalıştır; IF/ID/EX/MEM/WB, register ve bellek değişimleri.
5. **FIFO & El Sıkışma** — yaz/oku sinyalleri, full/empty, neredeyse dolu; göstergeler.
6. **UART/SPI & Zamanlama Raporu** — bit zamanlaması ve örnekleme; sentez sonrası alan/frekans ödünleşimi (LUT, FF, Fmax).

## Gerçek Fotoğraflar ve Tarihçe (≥ 16)
Wikimedia Commons adayları: ilk transistör replikası, entegre devre (Kilby/Noyce), Xilinx XC2064 (ilk ticari FPGA), FPGA die mikroskop görüntüsü, Artix/Spartan geliştirme kartı (Basys3 vb.), mantık kapısı devresi, RISC-V logosu (uygun lisans), PROM/PLA çipi, mantık analizörü, ILAlık? (lab), Xilinx/Altera kartları, Apollo? gerek yok, yeterli aday var.
- Tarihçe 16 durak: röle → vakum tüpü → transistör (1947) → TTL/MSI (1960'lar) → PAL/PLA (1970'ler) → XC2064 (1985) → büyük FPGA'lar → SoC FPGA → açık kaynak RISC-V.
- Sahnelerde fotoğraf: 00, 03, 05, 09, 10, 12 bölümlerinde (≥ 7 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 62 bin karakter; çözümlü örnekler (Karnaugh, kurulum-tutma, kritik yol, pipeline hızlanması, bellek gecikmesi).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 16 durak.
- **Ek sekme önerisi:** "Verilog & RV32I Föyü" (sentetik kalıplar, komut formatları, opcode tablosu).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Boolean cebri, kapılar ve CMOS mantığından birleşimsel devrelere geçmek"
  2. "Ardışıl devreler, FSM, kurulum-tutma ve metastability konularını kavramak"
  3. "Sentezlenebilir Verilog yazmak; testbench ile doğrulamak"
  4. "FPGA kaynaklarını (LUT/FF/BRAM/DSP) ve pipeline performansını kullanmak"
  5. "RV32I işlemcisini tasarlamak; hazard, cache ve SoC entegrasyonunu anlamak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (16 duraklı, görselli) · Anlatım (~47 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 16 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 56, "audioSec": 2820, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Dalga formları (CLK, DATA, valid/ready) gerçek zaman diyagramı gibi clock kenarları ve setup/hold gölgeleriyle çizilmeli.
- RV32I labında komut seti gerçek RV32I encoding'ine uygun olmalı (R/I/S/B/U/J formatları).
- Sahnelerde "canlı dalga" en az bir kaydırılan zaman ekseni içermeli.
