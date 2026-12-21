# KAYNAKÇA — Sıfırdan FPGA'e: Kapıdan RISC-V'e

> Bu ansiklopedinin anlatıları, derinleşme notları, laboratuvarları ve tarihçesi; aşağıdaki araştırma notları ve birincil standart/akademik kaynaklara dayanır. Sayısal iddialar `scripts/verify-numbers.mjs` (167 kontrol) ve `tests/smoke.mjs` ile çapraz doğrulanmıştır. Kaynaklara erişim tarihi: **21 Aralık 2026**.

## 1. Araştırma Notları

| Dosya | Kapsam | Bölümler |
|-------|--------|----------|
| [`docs/arastirma/01-boolen-kapilar-cmos-birlesimsel.md`](arastirma/01-boolen-kapilar-cmos-birlesimsel.md) | Boolean cebri, De Morgan, CMOS kapıları, Karnaugh/Quine–McCluskey, birleşimsel devreler, toplayıcılar, ALU/PLA | 00, 01, 02 |
| [`docs/arastirma/02-zamanlama-fsm-fpga-verilog.md`](arastirma/02-zamanlama-fsm-fpga-verilog.md) | Latch/FF, kurulum-tutma, metastabilite, MTBF, CDC, FPGA mimarisi (LUT/FF/BRAM/DSP), sentezlenebilir Verilog, simülasyon ve doğrulama | 03, 04, 05, 06, 07 |
| [`docs/arastirma/03-pipeline-rv32i-bellek-arayuzler.md`](arastirma/03-pipeline-rv32i-bellek-arayuzler.md) | Pipeline performansı, kritik yol, RV32I kodlama ve veri yolu, tehlikeler, önbellek, BRAM/FIFO, UART/SPI, AXI-Lite | 08, 09, 10, 11 |
| [`docs/arastirma/04-sentez-sta-kart-fotograflar.md`](arastirma/04-sentez-sta-kart-fotograflar.md) | Sentez, yerleştirme-yönlendirme, STA (setup/hold/WNS/TNS), ILA, Basys 3 akışı, araç zincirleri, fotoğraf/lisans incelemesi | 12, tarihçe, görseller |

Her not; "doğrulanmış bilgi paketi", "sahne/deney kurgusu", "kaynakça" ve "derinleşme paneli" bölümlerini taşır.

## 2. Bölüm Bazlı Temel Kaynaklar

### Bölüm 00–02 · Dijital Dünyaya Giriş, Boolean Cebri ve Kapılar, Birleşimsel Devreler
- C. E. Shannon, *A Symbolic Analysis of Relay and Switching Circuits* (MIT Yüksek Lisans Tezi, 1937/1938) — <https://dspace.mit.edu/handle/1721.1/11173>
- G. Boole, *An Investigation of the Laws of Thought* (1854) — <https://www.gutenberg.org/ebooks/15114>
- C. E. Shannon, *A Mathematical Theory of Communication*, Bell System Technical Journal 27 (1948) — <https://ieeexplore.ieee.org/document/6773024>
- W. V. Quine, *The Problem of Simplifying Truth Functions*, American Mathematical Monthly 59(8), 1952 — <https://doi.org/10.1080/00029890.1952.11988220>
- E. J. McCluskey, *Minimization of Boolean Functions*, Bell System Technical Journal 35(6), 1956 — <https://doi.org/10.1002/j.1538-7305.1956.tb03851.x>
- M. Karnaugh, *The Map Method for Synthesis of Combinational Logic Circuits*, Bell System Technical Journal 32(5), 1953 — <https://doi.org/10.1002/j.1538-7305.1953.tb01455.x>
- N. Weste & D. Harris, *CMOS VLSI Design: A Circuits and Systems Perspective* (4. baskı, Pearson) — <https://www.pearson.com/en-us/subject-catalog/p/cmos-vlsi-design-a-circuits-and-systems-perspective/P200000003474>
- J. M. Rabaey, A. Chandrakasan, B. Nikolić, *Digital Integrated Circuits: A Design Perspective* (2. baskı, Prentice Hall)
- Texas Instruments, *SN74LS00 Quadruple 2-Input Positive-NAND Gates* datasheet — <https://www.ti.com/lit/ds/symlink/sn74ls00.pdf>
- Texas Instruments, *SN7400 / SN74LS00* ve *CD4001B CMOS* veri sayfaları (TTL ve CMOS giriş/çıkış seviyeleri)
- IEEE Std 1364-2005 *Verilog Hardware Description Language* — <https://standards.ieee.org/ieee/1364/2005/>
- JEDEC, *JESD8* ailesi (LVCMOS giriş/çıkış gerilim seviyeleri) — <https://www.jedec.org/standards-documents/docs/jesd8-5a>

### Bölüm 03–05 · Ardışıl Devreler ve FSM, Zamanlama ve Metastabilite, FPGA Mimarisi
- S. Hauck & A. DeHon (ed.), *Reconfigurable Computing: The Theory and Architecture of FPGA* (Morgan Kaufmann, 2008)
- R. Ginosar, *Metastability and Synchronizers: A Tutorial*, IEEE Design & Test of Computers 28(5), 2011 — <https://doi.org/10.1109/MDT.2011.113>
- C. E. Cummings, *Clock Domain Crossing (CDC) Design & Verification Techniques Using SystemVerilog*, SNUG 2008 — <http://www.sunburst-design.com/papers/CummingsSNUG2008Boston_CDC.pdf>
- C. E. Cummings, *Simulation and Synthesis Techniques for Asynchronous FIFO Design*, SNUG 2002 — <http://www.sunburst-design.com/papers/CummingsSNUG2002SJ_FIFO1.pdf>
- C. E. Cummings, *Synchronous Resets? Asynchronous Resets? I am so confused!*, SNUG 2002 — <http://www.sunburst-design.com/papers/CummingsSNUG2002SJ_Resets.pdf>
- Xilinx (AMD), *UG474 — 7 Series FPGAs Configurable Logic Block User Guide* — <https://docs.amd.com/v/u/en-US/ug474_7Series_CLB>
- C. E. Cummings, P. Alfke, *Xilinx XAPP512: Asynchronous FIFO Design* (uygulama notu, Gray kodlu işaretçiler)
- AMD/Xilinx, *DS180 — 7 Series FPGAs Data Sheet: Overview* — <https://docs.amd.com/v/u/en-US/ds180_7Series_Overview>
- S. Trimberger, *Three Ages of FPGAs: A Retrospective on the First Thirty Years of FPGA Technology*, Proceedings of the IEEE 103(3), 2015 — <https://doi.org/10.1109/JPROC.2015.2392104>
- IEEE Std 1800-2017 *SystemVerilog — Unified Hardware Design, Specification, and Verification Language* — <https://standards.ieee.org/ieee/1800/5763/>

### Bölüm 06–09 · Sentezlenebilir Verilog, Simülasyon ve Doğrulama, Pipeline ve Performans, Bellek ve Arayüzler
- S. Palnitkar, *Verilog HDL: A Guide to Digital Design and Synthesis* (2. baskı, Prentice Hall, 2003)
- S. Sutherland, S. Davidmann, P. Flake, *SystemVerilog for Design* (2. baskı, Springer, 2006) — `always_ff` / `always_comb` ayrımı
- AMD/Xilinx, *UG901 — Vivado Design Suite User Guide: Synthesis* — <https://docs.amd.com/v/u/en-US/ug901-vivado-synthesis>
- AMD/Xilinx, *UG473 — 7 Series FPGAs Memory Resources User Guide* — <https://docs.amd.com/v/u/en-US/ug473_7Series_Memory_Resources>
- AMD/Xilinx, *UG479 — 7 Series DSP48E1 Slice User Guide* — <https://docs.amd.com/v/u/en-US/ug479_7Series_DSP48E1>
- AMD/Xilinx, *UG472 — 7 Series FPGAs Clocking Resources User Guide* — <https://docs.amd.com/v/u/en-US/ug472_7Series_Clocking>
- D. Patterson & J. Hennessy, *Computer Organization and Design: The Hardware/Software Interface, RISC-V Edition* (Morgan Kaufmann, 2017; 2. baskı 2020)
- J. Hennessy & D. Patterson, *Computer Architecture: A Quantitative Approach* (6. baskı, Morgan Kaufmann, 2017)
- IEEE Std 802.3 (Ethernet) ve TI, *PC16550D Universal Asynchronous Receiver/Transmitter with FIFOs* datasheet — <https://www.ti.com/lit/ds/symlink/pc16550d.pdf>
- Motorola/Freescale, *SPI Block Guide V03.06* (SPI mod 0–3 saat fazı/polaritesi)
- ARM, *AMBA AXI and ACE Protocol Specification (IHI 0022)* — <https://developer.arm.com/documentation/ihi0022/latest/>
- OpenCores, *Wishbone B4 System-on-Chip Interconnection Architecture* — <https://opencores.org/howto/wishbone>

### Bölüm 10–12 · RV32I İşlemci Tasarımı, Riskler/Önbellek/SoC, Sentez/STA/Kart Üzerinde
- A. Waterman, K. Asanović (ed.), *The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture* — <https://riscv.org/technical/specifications/> ve <https://github.com/riscv/riscv-isa-manual>
- K. Asanović, D. Patterson, *Instruction Sets Should Be Free: The Case for RISC-V*, UC Berkeley Tech. Report EECS-2014-146 — <https://www2.eecs.berkeley.edu/Pubs/TechRpts/2014/EECS-2014-146.pdf>
- RISC-V International, *History of RISC-V* — <https://riscv.org/about/history/>
- SiFive, *FE310-G000 Manual* (HiFive1) — <https://www.sifive.com/documentation>
- GigaDevice, *GD32VF103 User Manual* (Longan Nano) — <https://www.gigadevice.com/products/microcontrollers/gd32/risc-v/>
- Allwinner, *D1 Datasheet* (LicheeRV / Nezha) — <https://www.allwinnertech.com/>
- AMD/Xilinx, *DS181 — Artix-7 FPGAs Data Sheet* — <https://docs.amd.com/v/u/en-US/ds181_Artix_7_Data_Sheet>
- AMD/Xilinx, *DS190 — Zynq-7000 SoC Data Sheet: Overview* — <https://docs.amd.com/v/u/en-US/ds190-Zynq-7000-Overview>
- AMD/Xilinx, *UG906 — Vivado Design Suite User Guide: Design Analysis and Timing Closure* — <https://docs.amd.com/r/en-US/ug906-vivado-design-analysis>
- AMD/Xilinx, *UG908 — Vivado Design Suite User Guide: Programming and Debugging (ILA)* — <https://docs.amd.com/v/u/en-US/ug908-vivado-programming-debugging>
- AMD/Xilinx, *UG949 — UltraFast Design Methodology Guide for FPGAs and SoCs* — <https://docs.amd.com/v/u/en-US/ug949-vivado-design-methodology>
- Digilent, *Basys 3 Reference Manual* (Artix-7 XC7A35T-1CPG236C, 100 MHz osilatör) — <https://digilent.com/reference/programmable-logic/basys-3/reference-manual>
- IEEE Std 1149.1 *Standard Test Access Port and Boundary-Scan Architecture* (JTAG) — <https://standards.ieee.org/ieee/1149.1/4484/>
- Açık kaynak araç zinciri: Yosys (<https://yosyshq.net/yosys/>), nextpnr (<https://github.com/YosysHQ/nextpnr>), Icarus Verilog (<http://iverilog.icarus.com/>), Verilator (<https://www.verilator.org/>), cocotb (<https://www.cocotb.org/>), OpenSTA (<https://github.com/parallaxsw/OpenSTA>), SkyWater PDK (<https://github.com/google/skywater-pdk>)
- Sipeed, *Tang Nano 9K (Gowin GW1NR-9)* wiki — <https://wiki.sipeed.com/hardware/en/tang/Tang-Nano-9K/Nano-9K.html>

### Bölüm 12 · Özel Notlar
- ILA (Integrated Logic Analyzer) ve MARK_DEBUG: AMD/Xilinx UG908, bölüm "Integrated Logic Analyzer".
- STA işaretleri: WNS (Worst Negative Slack), TNS (Total Negative Slack), WHS/THS; UG906 "Timing Analysis" bölümü.
- Normalize edilmiş güç: $P_{dyn} = \alpha C V^2 f$ (Weste & Harris, bölüm 5); 3,3 V → 1,8 V geçişinde dinamik güç $(1{,}8/3{,}3)^2 \approx 0{,}30$ katsayıya düşer.
- Osilatör bölücü: 50 MHz / 115200 → 434; 100 MHz / 115200 → 868 (TI PC16550D ve standart UART uygulamaları).

## 3. Tarihsel Görseller ve Lisanslar

Tarihçe panelindeki **16 gerçek fotoğraf** Wikimedia Commons API'sinden `scripts/fetch_images.py` ile indirilmiş, WebP'ye küçültülmüştür (`public/img/history/`). Kaynak meta `public/img/history/_downloads.json` içinde tutulur; atıf ve lisans bilgileri uygulamada her kartın altında (`src/data/timeline.js`) ve aşağıda listelenmiştir. Yalnızca **Public domain, CC0, CC BY ve CC BY-SA** lisanslı dosyalar kullanılmıştır.

| Dosya | Commons dosyası (konu) | Yazar / Atıf | Kaynak | Lisans |
|-------|------------------------|--------------|--------|--------|
| `relay.webp` | AZ7 small-signal relay, ca.1985 - bottom.jpg | Retired electrician | [Commons](https://commons.wikimedia.org/wiki/File:AZ7_small-signal_relay,_ca.1985_-_bottom.jpg) | CC0 |
| `vacuum-tube.webp` | Triodes-IMG 6999.jpg | Rama & Musée Bolo | [Commons](https://commons.wikimedia.org/wiki/File:Triodes-IMG_6999.jpg) | CC BY-SA 2.0 fr |
| `eniac.webp` | ENIAC-changing a tube.jpg | M. Weik | [Commons](https://commons.wikimedia.org/wiki/File:ENIAC-changing_a_tube.jpg) | Public domain |
| `transistor.webp` | Replica-of-first-transistor.jpg | Federal employee | [Commons](https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg) | Public domain |
| `ttl.webp` | 74LS00.jpg | Mister rf | [Commons](https://commons.wikimedia.org/wiki/File:74LS00.jpg) | CC BY-SA 4.0 |
| `gal.webp` | AE National Semiconductor B9212 GAL16V8QS-25QNC c AST91237217-001B AD.jpg | Epop | [Commons](https://commons.wikimedia.org/wiki/File:AE_National_Semiconductor_B9212_GAL16V8QS-25QNC_c_AST91237217-001B_AD.jpg) | CC BY-SA 3.0 |
| `intel4004.webp` | Intel 4004 open.jpg | the Science Museum | [Commons](https://commons.wikimedia.org/wiki/File:Intel_4004_open.jpg) | CC BY 4.0 |
| `intel4004-layout.webp` | Chip layout from the development phase of the Intel 4004 from 1971… (cropped and edited image).jpg | Wolfgang Stief / Pittigrilli (derivative) | [Commons](https://commons.wikimedia.org/wiki/File:Chip_layout_from_the_development_phase_of_the_Intel_4004_from_1971,_the_first_microprocessor_of_the_world_(cropped_and_edited_image).jpg) | CC0 |
| `xc2018.webp` | Xilinx XC2018 LCA.jpg | Swtpc6800 / Michael Holley | [Commons](https://commons.wikimedia.org/wiki/File:Xilinx_XC2018_LCA.jpg) | CC0 |
| `altera-fpga.webp` | Cisco Systems 3800 Series Server - Altera ACEX EP1K50FC256-1.jpg | Crazyblocks | [Commons](https://commons.wikimedia.org/wiki/File:Cisco_Systems_3800_Series_Server_-_Altera_ACEX_EP1K50FC256-1.jpg) | CC0 |
| `zedboard.webp` | Embedded World 2014 Xilinx ZedBoard Developer Board.jpg | Ordercrazy | [Commons](https://commons.wikimedia.org/wiki/File:Embedded_World_2014_Xilinx_ZedBoard_Developer_Board.jpg) | CC0 |
| `fpga-module.webp` | Embedded World 2014 Enclustra FPGA.jpg | Ordercrazy | [Commons](https://commons.wikimedia.org/wiki/File:Embedded_World_2014_Enclustra_FPGA.jpg) | CC0 |
| `hifive1.webp` | SiFive HiFive1 (31575892674).png | Gareth Halfacree (Bradford, UK) | [Commons](https://commons.wikimedia.org/wiki/File:SiFive_HiFive1_(31575892674).png) | CC BY-SA 2.0 |
| `nanofront.webp` | Sipeed Nano front.jpg | Popolon | [Commons](https://commons.wikimedia.org/wiki/File:Sipeed_Nano_front.jpg) | CC BY-SA 4.0 |
| `licheerv.webp` | LicheeRV Dock.jpg | Popolon | [Commons](https://commons.wikimedia.org/wiki/File:LicheeRV_Dock.jpg) | CC BY-SA 4.0 |
| `tangnano.webp` | Sipeed Tang Nano 9K FPGA.jpg | Popolon | [Commons](https://commons.wikimedia.org/wiki/File:Sipeed_Tang_Nano_9K_FPGA.jpg) | CC0 |

> Görseller 500–1100 px genişlikte, kalite 82–86 WebP olarak kaydedilmiştir (her biri ≤ 170 KB). `fpga-module.webp` bir FPGA çipi değil, fuar standındaki sistem modülü sergisidir ve tarihçede "FPGA ekosistemi: modüller ve açık kaynak akışlar" başlığıyla doğru bağlamda kullanılır. `xc2018.webp`, 1985'teki ilk ticari FPGA XC2064'ün aynı aileden (XC2018) bir temsilcisidir; kart alt metninde bu açıkça belirtilir.

## 4. Yazılım, Font ve Ses Kaynakları

| Bileşen | Lisans / Not |
|---------|--------------|
| Vite | MIT — geliştirme sunucusu ve üretim derleyicisi |
| KaTeX | MIT — derinleşme paneli formül dizgisi |
| Playwright-core | Apache-2.0 — QA ekran görüntüleri ve smoke testleri |
| Space Grotesk Variable, Manrope Variable, JetBrains Mono Variable (`@fontsource-variable/*`) | SIL Open Font License 1.1 — self-hosted, latin-ext |
| `erkamk/yazgi-tts-1` (`male-01`) + `faster-whisper` + `ffmpeg` | Apache-2.0 — yerel nöral Türkçe erkek seslendirme (56 sahne, 44:08), 96 kbps mono MP3 ve kelime hizalama (`public/audio/`) |
| Wikimedia Commons API | Fotoğraf indirme ve lisans üst verisi (`scripts/fetch_images.py`) |

## 5. Doğrulama Notu

- Tüm sayısal örnekler (`scripts/verify-numbers.mjs`): SQNR = 6,02n + 1,76 dB; 12-bit ADC LSB; dinamik güç $P = \alpha C V^2 f$; Quine–McCluskey sonuçları (çoğunluk BC+AC+AB, eşlik 4 terim/12 literal); RV32I R/I/S/B/U/J gerçek kodlamaları (`addi x1,x0,5 = 0x00500093`, `sw x2,8(x1) = 0x0020a423`, `beq x1,x2,+16 = 0x00208863`, `jal x1,+8 = 0x008000ef`); beş aşamalı pipeline simülatörü (`sum10` x1=55, MEM[0x100]=55, 35 emekli komut, 57 çevrim; `loaduse` 1 stall; `arraysum` 5 stall; `fib` x5=89); kurulum eşitsizliği (8,9 ns → slack +1,1 ns, Fmax 112,4 MHz); pipeline $T=8/k+0,4$ ns (k=16 → 0,9 ns, 9,33× ideal kazanç); STA (−0,312 ns → Fmax 96,97 MHz; +0,188 ns → 101,9 MHz); önbellek AMAT; MTBF ($T_0 f_{clk} f_{data}=1500$; $t_r=0,5$ ns → 1066,9 s; 0,2 ns → 0,202 s; 8 ns → 3,9×10^88 yıl); Gray kodlu işaretçi; BRAM 36 Kb × 50 = 1.800 Kb; DSP 90 × 100 MHz = 9 GMAC/s; UART 50 MHz/115200 → 434 (%0,0064 hata), 100 MHz → 868; SPI 12,5 MHz'de 8 bit = 640 ns.
- Metin korumaları: düzeltilen formül/ifade hatalarının (MTBF paydası 1,5 → 1500, ch12 Fmax 103,4 → 101,9 MHz, ch04 "dengesiz" → "kararsız denge noktası", `kit.gate` endX çift çarpımı) geri dönmediği doğrulanır.
- Birincil kaynaklara erişim tarihi: **21 Aralık 2026**.
