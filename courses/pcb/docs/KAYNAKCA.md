# Kaynakça — Sıfırdan PCB'ye: Şemadan Üretime

> Teknik içerik, formüller, standart numaraları ve görseller için kaynaklar. Sayısal iddiaların bir kısmı `scripts/verify-numbers.mjs` (143 kontrol) ile otomatik doğrulanır; ayrıntılı doğrulama notları `docs/arastirma/` altındadır.

## 1. Teknik Kaynaklar ve Standartlar

### Empedans, iletim hattı ve malzeme
- **IPC-2141A — Design Guide for High-Speed Controlled Impedance Circuit Boards** (IPC, 2004). Mikroşerit `87/√(εr+1,41)·ln(5,98h/(0,8w+t))`, iki düzlem arası stripline `60/√εr·ln(4b/(0,67π(0,8w+t)))` ve kenardan kuplajlı diferansiyel mikroşerit `Zdiff = 2Z0(1−0,48e^(−0,96s/h))` yaklaşımlarının ders kitabı/endüstri referansı. Ders içinde bu kapanış bağıntıları "IPC-2141 / Wadell yaklaşımı" olarak anılır; geçerlilik aralıkları dışında 2B alan çözücü veya daha ayrıntılı modeller gerekir.
- **Hammerstad, E. O. & Jensen, O. (1980)**, "Accurate Models for Microstrip Computer-Aided Design", *IEEE MTT-S International Microwave Symposium Digest*, s. 407–409. `εeff = (εr+1)/2 + (εr−1)/2·(1+12h/w)^(−1/2)` bağıntısı ve 1980 Hammerstad–Jensen kapalı formu çapraz kontrol olarak kullanılır (`src/engine/em.js`).
- **Bogatin, E., Signal and Power Integrity — Simplified, 3. baskı** (Prentice Hall, 2018). Karakteristik empedans, yansıma katsayısı `Γ=(Z_L−Z_0)/(Z_L+Z_0)`, yayılma gecikmesi `t_pd=√εeff/c`, dönüş akımı ve PDN sezgisi.
- **Johnson, H. & Graham, M., High-Speed Digital Design: A Handbook of Black Magic** (Prentice Hall, 1993). Yansıma, sonlandırma, yükseklik/zaman bütçesi, EMI ve dönüş yolu pratikleri.
- **Ott, H. W., Electromagnetic Compatibility Engineering** (Wiley, 2009). EMC, ekranlama, kablo/PCB kuplajı ve yayılan emisyon yaklaşımları.
- **FR-4 tipik özellikleri:** `Dk ≈ 4,3`, `Df ≈ 0,02`, standart Tg 130–140 °C (yüksek Tg 170–180 °C+). Kaynaklar: [JLCPCB FR-4 sayfası](https://jlcpcb.com/pcb-fabrication/fr4-pcb), [Isola FR408 dielektrik verisi](http://www.isola-group.com/wp-content/uploads/New-Low-Dielectric-Constant-High-Tg-Printed-Circuitry-Substrates.pdf). FR-4 tek bir reçete değil, sınıf adıdır; nihai Dk/Df üreticinin stackup veri sayfasından alınmalıdır.
- **Bakır kalınlığı:** 1 oz/ft² ≈ 34,8 µm (≈35 µm), 2 oz ≈ 70 µm; 1 mil = 25,4 µm. 20 °C'de elektriksel özdirenç `ρ ≈ 1,72×10⁻⁸ Ω·m`; ısı iletkenliği `k ≈ 385 W/(m·K)`. Kaynak: standart mühendislik el kitapları (CRC Handbook; Copper Development Association).
- **Dielektrik zayıflama:** homojen dielektrikte `α_d ≈ (π f √εr tanδ / c)·8,686 dB/m`; Dk 4,3 ve Df 0,02 için 5 GHz'de ≈0,48 dB/inç, 10 GHz'de ≈0,96 dB/inç, 20 GHz'de ≈1,92 dB/inç. (Ders notundaki değerler bu bağıntıyla doğrulanır.)

### Güç bütünlüğü ve iz akımı
- **IPC-2221B — Generic Standard on Printed Board Design** (IPC, 2012), §6.2: `I = k·ΔT^0,44·A^0,725`; dış katman `k=0,048`, iç katman `k=0,024` (A: mil², ΔT: °C). Ders / lab hesapları bu ampirik yaklaşımı kullanır. Kaynak özeti: [AdvancedPCB iz genişliği hesaplayıcı notları](https://www.advancedpcb.com/en-us/tools/trace-width-calculator/).
- **IPC-2152 — Standard for Determining Current-Carrying Capacity in Printed Board Design** (IPC, 2009). IPC-2221 ampirik eğrisine göre daha ayrıntılı termal yöntem; ders ön tasarım için IPC-2221 bağıntısını kullanır, üretim öncesi ayrıntılı termal analiz için IPC-2152 ve üretici verileri gerekir.
- **Gerçek kapasitör modeli:** `Z_C(f) = ESR + j(2πf·ESL − 1/(2πf·C))`; seri rezonans `SRF = 1/(2π√(ESL·C))`. 100 nF + 0,5 nH için SRF ≈ 22,5 MHz, 10 µF + 1 nH için ≈1,59 MHz. Kaynak: Bogatin (2018); üretici SPICE modelleri.

### Termal, izolasyon, ESD ve kalite
- **Termal via:** `θ_via = L/(k·π·d·t_kaplama)`; 1,6 mm kart, 0,3 mm delik, 25 µm kaplama, bakır `k=385 W/(m·K)` için tek via ≈176 K/W; 9 paralel via ≈19,6 K/W. Kaynak: IPC-2152 termal ekleri ve temel ısı transferi (`R_th=L/(kA)`).
- **IEC 60664-1:2020 — Insulation coordination for equipment within low-voltage supply systems.** CTI malzeme grupları: Grup I ≥ 600, Grup II 400–599, Grup IIIa 175–399, Grup IIIb 100–174. Tipik FR-4 çoğunlukla IIIa sınıfında davranır. Ders içindeki 250 V~ / PD2 / IIIb örneği (≈2,5 mm creepage, ≈1,5 mm clearance) örnek tablo değeridir; nihai ürün için tablo ve ürün standardı (ör. IEC 62368-1) teyit edilmelidir. Kaynak: [Aivon FR-4 vs High-CTI FR-4](https://www.aivon.com/blog/pcb-types/fr4-vs-high-cti-fr4-which-material-is-better-for-high-voltage-pcbs/).
- **IEC 61000-4-2:2008 — Electromagnetic compatibility (EMC) — Part 4-2: Testing and measurement techniques — Electrostatic discharge immunity test.** Deşarj ağı 150 pF / 330 Ω; temas deşarjı seviyeleri 2/4/6/8 kV, hava deşarjı 2/4/8/15 kV; 8 kV temas için tepe akımı ≈30 A, yükselme süresi 0,7–1 ns, sönüm ≈60 ns. Kaynak: [ITU'da yayımlanmış IEC 61000-4-2:2008 kopyası](https://www.itu.int/en/ITU-D/Technology/Documents/Events2016/CI_Training_ARB_Tunis_April16/Session8/IEC_61000-4-2_2008.pdf), [TI ESD Fundamentals Part 2](https://www.ti.com/lit/pdf/sszt871).
- **IPC-6012E — Qualification and Performance Specification for Rigid Printed Boards** (IPC, 2020) ve **IPC-A-610H — Acceptability of Electronic Assemblies** (IPC, 2020). Kalite Sınıfı 2 (genel endüstriyel) ve Sınıf 3 (yüksek güvenilirlik: havacılık, tıbbi, askeri) kabul kriterleri.
- **Üretim veri biçimleri:** Gerber RS-274X ve Gerber X2 (Ucamco), Excellon matkap, ODB++ (Siemens/Mentor), IPC-2581 (XML tabanlı açık veri modeli). Kaynak: Ucamco Gerber spesifikasyonu, IPC-2581 standardı.
- **Arayüz empedans hedefleri:** USB 2.0 HS 480 Mbit/s ve 90 Ω diferansiyel (USB-IF USB 2.0 Spesifikasyonu); Ethernet 100 Ω (IEEE 802.3); PCI Express 85 Ω (PCI-SIG PCIe Base Spesifikasyonu). Bu hedefler kart/stackup ve konektör gereksinimlerine göre toleranslandırılır.
- **Tarihçe:** Paul Eisler'in 1943 İngiltere patenti sonrası Ekco radyolarda ticari kullanım; PTH ve çift taraflı kartların 1950–60'lardaki yükselişi; SMD'nin 1980'lerde yaygınlaşması; BGA/HDI, rigid-flex ve yüksek hızlı RF kartlar. Görsel kaynakları aşağıdaki Wikimedia Commons tablosundadır.

## 2. Görsel ve Fotoğraf Lisans Tablosu (23 gerçek fotoğraf)

Tüm fotoğraflar Wikimedia Commons'tan `scripts/fetch_images.py` ile 18.12.2026 tarihinde indirilmiş, WebP'ye (≤1400 px) dönüştürülmüştür. Yalnızca Public Domain, CC0, CC BY ve CC BY-SA lisanslı dosyalar kullanılmıştır; NC/ND lisanslı dosya yoktur. Ayrıntılı metadata `public/img/history/_downloads.json` içindedir.

| Dosya | Konu | Commons URL | Yazar | Lisans |
|---|---|---|---|---|
| `breadboard.webp` | Lehim gerektirmeyen breadboard prototip tahtası | [Commons](https://commons.wikimedia.org/wiki/File%3ABreadboard.png) | Guhuru | CC0 |
| `radio-pcb.webp` | Tek taraflı baskılı devre: Arvin 64R38 radyo kartı | [Commons](https://commons.wikimedia.org/wiki/File%3AArvin_Eight_Transistor_64R38_Radio_printed_circuit_board.jpg) | Mister rf | CC BY-SA 4.0 |
| `pth-cross-section.webp` | Kaplı geçiş deliklerinin (PTH) 50× kesit mikrografı | [Commons](https://commons.wikimedia.org/wiki/File%3ACross-section_of_PCB_pins%2C_magnification_x50.jpg) | Gabriela P. | CC BY 4.0 |
| `pth-holes.webp` | Elektronik kart üzerinde kaplı geçiş delikleri | [Commons](https://commons.wikimedia.org/wiki/File%3APlated-through_holes_on_an_electronic_circuit_board.jpg) | G1MFG | CC BY-SA 4.0 |
| `pcb-cross-section.webp` | Çok katmanlı PCB ve bileşen kesiti mikrografı | [Commons](https://commons.wikimedia.org/wiki/File%3AMicroscopic_observation_of_PCB_component_cross-section.jpg) | Gabriela P. | CC BY 4.0 |
| `multilayer-8l.webp` | 8 katmanlı, altın kaplama (ENIG) çok katmanlı kart | [Commons](https://commons.wikimedia.org/wiki/File%3AMulti_Layer_Baord_8Layers_Immersion_Gold.jpg) | Amirecoy | CC BY-SA 4.0 |
| `arcade-pcb.webp` | Pitfall II oyun kartuşu baskılı devresi | [Commons](https://commons.wikimedia.org/wiki/File%3APitfall_II_printed_circuit_board.jpg) | JoRgE-1987 | CC BY-SA 4.0 |
| `soldering-0805.webp` | 0805 SMD bileşeninin elle lehimlenmesi | [Commons](https://commons.wikimedia.org/wiki/File%3ASoldering_a_0805.jpg) | Aisart | CC BY-SA 3.0 |
| `smt-reels.webp` | Dizgi makinesi için SMD bileşen makaraları | [Commons](https://commons.wikimedia.org/wiki/File%3ASurface_mount_electronic_parts_on_reels.agr.jpg) | ArnoldReinhold | CC BY-SA 4.0 |
| `solder-paste.webp` | Şablonla PCB'ye lehim pastası baskısı | [Commons](https://commons.wikimedia.org/wiki/File%3ASolder_Paste_Printed_on_a_PCB.jpg) | Ossewa | CC BY-SA 3.0 |
| `motherboard.webp` | Modern bilgisayar anakartı | [Commons](https://commons.wikimedia.org/wiki/File%3AComputer_motherboard_2.jpg) | Kurt Kaiser | CC0 |
| `eda-layout.webp` | EDA yazılımında tamamlanmış PCB yerleşimi | [Commons](https://commons.wikimedia.org/wiki/File%3AHorizon_EDA_Finished_PCB_Layout.png) | Kleinesfilmröllchen | CC0 |
| `bga-balls.webp` | BGA kılıfının lehim topu dizisi | [Commons](https://commons.wikimedia.org/wiki/File%3ABGA_%28ball_grid_array%29.jpg) | F5onr | CC BY-SA 4.0 |
| `flex-pcb.webp` | Esnek baskılı devre (FPC) | [Commons](https://commons.wikimedia.org/wiki/File%3ANikon_D90_-_Flexible_circuit_board_with_buttons-1761.jpg) | Raimond Spekking | CC BY-SA 4.0 |
| `rf-board.webp` | RF alıcı kartı | [Commons](https://commons.wikimedia.org/wiki/File%3APanasonic_RF-D10_-_board_2-8583.jpg) | Raimond Spekking | CC BY-SA 4.0 |
| `power-board.webp` | Güç kaynağı kartı | [Commons](https://commons.wikimedia.org/wiki/File%3AMarantz_SD-60_power_supply_board_01.jpg) | Retired electrician | CC0 |
| `factory-1973.webp` | Salora elektronik fabrikası, Salo, Finlandiya (1973) | [Commons](https://commons.wikimedia.org/wiki/File%3ASalora_electronics_factory_in_Salo%2C_in_South-Western_Finland%2C_in_1973_%28JOKAVKH2E09-4%29.tif) | V. K. Hietanen | CC BY 4.0 |
| `oscilloscope.webp` | Kullanım halinde dijital osiloskop | [Commons](https://commons.wikimedia.org/wiki/File%3ADigital_oscilloscope_in_use.jpg) | Radarvector | CC BY-SA 4.0 |
| `soldering-iron.webp` | Havya ve standı | [Commons](https://commons.wikimedia.org/wiki/File%3ASoldering_iron_in_holder.jpg) | Bgrimer | CC BY-SA 3.0 |
| `fab-plating.webp` | PCB bakır katmanı elektrokaplama makinesi | [Commons](https://commons.wikimedia.org/wiki/File%3APCB_copper_layer_electroplating_machine.jpg) | Swoolverton | CC BY-SA 3.0 |
| `milled-pcb.webp` | Masaüstü freze ile üretilmiş prototip PCB | [Commons](https://commons.wikimedia.org/wiki/File%3AMilled_PCB.JPG) | Stephen Pithouse | CC BY-SA 3.0 |
| `eagle-schematic.webp` | Eagle şema yakalama ekranı | [Commons](https://commons.wikimedia.org/wiki/File%3AEagle_schematic_capture.png) | Patrik at English Wikibooks | Public domain |
| `pcb-bare.webp` | Boş (çıplak) baskılı devre kartı | [Commons](https://commons.wikimedia.org/wiki/File%3ARS_42471-12_PCB.jpg) | Mister rf | CC BY-SA 4.0 |

**Kullanım:** 16 fotoğraf "Tarihçe" zaman tünelinde (her durakta bir fotoğraf), ayrıca 00, 02, 04, 06, 08, 09, 10, 11, 12. bölüm sahnelerinde kart üzeri fotoğraf kartı olarak kullanılır. Her görselde kısa atıf ("Yazar, Lisans, Wikimedia Commons") bulunur.

## 3. Yazılım, Font ve Varlıklar
- **KaTeX** (MIT) — derinleşme notlarındaki formüller.
- **@fontsource-variable/space-grotesk**, **manrope**, **jetbrains-mono** (SIL Open Font License 1.1).
- **Tüm sahneler, laboratuvarlar, kapak illüstrasyonu ve diyagramlar** bu ders için özgün olarak kodla çizilmiştir (Canvas 2D). Fotoğraflar dışındaki görsellerin lisansı projeyle birlikte gelir.
- **Ses:** `yazgi-tts-1` Türkçe nöral TTS (`yazgi:male-01`), 54 sahne, toplam 2643,02 s (44:03). Kelime bazlı zaman damgaları `public/audio/manifest.json` içindedir.

## 4. Doğrulama ve Sınırlar
- `npm run verify` → 143 kontrol: birimler, bakır/iz direnci, IPC-2221 akım, stackup, dielektrik zayıflama, mikroşerit/stripline/diferansiyel empedans, yansıma, dönüş yolu, PDN, termal via, DRC ve bring-up senaryoları, veri bütünlüğü, metin korumaları.
- Formüller ön tasarım ve sezgi içindir; üretim öncesi üreticinin stackup/empedans çözücüsü ve numune ölçümü esastır. Standart maddelerinin tam metni için ilgili standart kuruluşundan lisanslı kopya edinilmelidir.
