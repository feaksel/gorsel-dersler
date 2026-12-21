# Kaynakça ve Lisanslar — Sıfırdan Kodlamaya

Bu dosya iki bölümden oluşur: (1) dersteki teknik iddiaların, formüllerin ve standart sabitlerinin dayandığı birincil kaynaklar; (2) sahnelerde, tarihçede ve arşivde kullanılan Wikimedia Commons fotoğraflarının lisans/atıf tablosu.

## 1. Teknik kaynaklar ve standartlar

### Klasik makaleler ve kitaplar
- C. E. Shannon, *A Mathematical Theory of Communication*, Bell System Technical Journal 27 (1948) 379–423, 623–656.
- C. E. Shannon, *Communication in the Presence of Noise*, Proc. IRE 37 (1949) 10–21.
- R. W. Hamming, *Error Detecting and Error Correcting Codes*, Bell System Technical Journal 29 (1950) 147–160.
- I. S. Reed, G. Solomon, *Polynomial Codes over Certain Finite Fields*, J. SIAM 8(2) (1960) 300–304.
- R. G. Gallager, *Low-Density Parity-Check Codes*, MIT doktora tezi (1960); IRE Transactions on Information Theory 8(1) (1962) 21–28.
- R. T. Chien, *Cyclic Decoding Procedures for Bose-Chaudhuri-Hocquenghem Codes*, Bell Syst. Tech. J. 43 (1964) 2201–2217.
- D. Forney, *On Decoding BCH Codes*, IEEE Trans. Inf. Theory 11(4) (1965) 549–557.
- A. J. Viterbi, *Error Bounds for Convolutional Codes and an Asymptotically Optimum Decoding Algorithm*, IEEE Trans. Inf. Theory 13(2) (1967) 260–269.
- E. R. Berlekamp, *Algebraic Coding Theory*, McGraw-Hill (1968); J. L. Massey, *Shift-Register Synthesis and BCH Decoding*, IEEE Trans. Inf. Theory 15(1) (1969) 122–127.
- G. D. Forney, *The Viterbi Algorithm*, Proc. IEEE 61(3) (1973) 268–278.
- L. Bahl, J. Cocke, F. Jelinek, J. Raviv, *Optimal Decoding of Linear Codes for Minimizing Symbol Error Rate*, IEEE Trans. Inf. Theory 20(2) (1974) 284–287.
- G. Ungerboeck, *Channel Coding with Multilevel/Phase Signals*, IEEE Trans. Inf. Theory 28(1) (1982) 55–67.
- D. Chase, *Code Combining — A Maximum-Likelihood Decoding Approach for Combining an Arbitrary Number of Noisy Packets*, IEEE Trans. Commun. 33(5) (1985) 385–393.
- E. Zehavi, *8-PSK Trellis Codes for a Rayleigh Channel*, IEEE Trans. Commun. 40(5) (1992) 873–884.
- C. Berrou, A. Glavieux, P. Thitimajshima, *Near Shannon Limit Error-Correcting Coding and Decoding: Turbo-Codes*, IEEE ICC 1993, Cenevre, 1064–1070; C. Berrou, A. Glavieux, IEEE Trans. Commun. 44(10) (1996) 1261–1271.
- D. J. C. MacKay, R. M. Neal, *Near Shannon Limit Performance of Low Density Parity Check Codes*, Electron. Lett. 32(18) (1996) 1645–1646.
- G. Caire, G. Taricco, E. Biglieri, *Bit-Interleaved Coded Modulation*, IEEE Trans. Inf. Theory 44(3) (1998) 927–946.
- T. J. Richardson, R. L. Urbanke, *The Capacity of Low-Density Parity-Check Codes Under Message-Passing Decoding*, IEEE Trans. Inf. Theory 47(2) (2001) 599–618; S.-Y. Chung, T. J. Richardson, R. L. Urbanke, *Analysis of Sum-Product Decoding of Low-Density Parity-Check Codes Using a Gaussian Approximation*, IEEE Trans. Inf. Theory 47(2) (2001) 657–670.
- S. ten Brink, *Convergence Behavior of Iteratively Decoded Parallel Concatenated Codes*, IEEE Trans. Commun. 49(10) (2001) 1727–1737.
- E. Arıkan, *Channel Polarization: A Method for Constructing Capacity-Achieving Codes for Symmetric Binary-Input Memoryless Channels*, IEEE Trans. Inf. Theory 55(7) (2009) 3051–3073.
- I. Tal, A. Vardy, *List Decoding of Polar Codes*, IEEE International Symposium on Information Theory (ISIT) 2011; IEEE Trans. Inf. Theory 61(5) (2015) 2213–2226.
- E. Arıkan, *From Sequential Decoding to Channel Polarization and Back Again*, arXiv:1908.09594 (2019) — PAC kodları.
- S. Lin, D. J. Costello, *Error Control Coding*, 2. baskı, Pearson (2004).
- J. G. Proakis, M. Salehi, *Digital Communications*, 5. baskı, McGraw-Hill (2008).
- T. M. Cover, J. A. Thomas, *Elements of Information Theory*, 2. baskı, Wiley (2006).
- R. G. Gallager, *Principles of Digital Communication*, Cambridge University Press (2008).

### Standartlar ve resmî şartnameler
- **3GPP TS 38.212** — *Multiplexing and channel coding* (NR): §5.1 CRC polinomları (CRC-24A `0x1864CFB`, CRC-24B `0x1800063`, CRC-24C `0x1B2B117`, CRC-16 `0x11021`, CRC-11 `0xE21`, CRC-6 `0x61`); §5.2.2 LDPC taban matrisleri (BG1 46×68, `k_b=22`; BG2 42×52, `k_b=10`); §5.3.2 polar güvenilirlik sırası ve ön-kodlama; §5.4.2.1 oran uydurma ve RV başlangıçları; §7.3 PBCH (Polar N=512, E=864, CRC24C).
- **3GPP TS 38.211** — *Physical channels and modulation*: §5.2.1 Gold dizisi (`N_c=1600`, 31 dereceli iki m-dizisi, `x_1`, `x_2` geri besleme denklemleri); OFDM parametre kümeleri.
- **3GPP TS 38.213 / TS 38.214** — *Physical layer procedures for control / data*: PDCCH adayları, MCS/CQI tabloları, 256-QAM (Rel-16/17 ile 1024-QAM), CBG tabanlı HARQ-ACK.
- **3GPP TS 38.321** — *MAC protocol specification*: HARQ süreçleri ve RV sırası.
- **3GPP TS 36.212** — LTE *Multiplexing and channel coding*: turbo kod (8 durumlu RSC, `g_0=1+D²+D³`, `g_1=1+D+D³`, QPP serpiştirici, K=40…6144), TBCC.
- **IEEE 802.11-2020 / 802.11ax / 802.11be** — Wi-Fi LDPC blok boyları 648/1296/1944, BCC, 4096-QAM (Wi-Fi 7).
- **IEEE 802.3an-2006 (10GBASE-T)** — (2048,1723) LDPC.
- **ETSI EN 302 307-1 (DVB-S2)** — BCH dış kod + LDPC iç kod (64 800 / 16 200 bit), 11 kod oranı, QPSK…32APSK.
- **CCSDS 131.0-B-3** — derin uzay telemetri/telekomut: K=7 (171,133)₈ evrişimli kod, RS(255,223), serpiştirme.
- **ECMA-130 (CD-ROM)** ve **ECMA-267 (DVD-ROM)** — CIRC (RS(32,28) + RS(28,24)) ve RS-PC (208,192)×(182,172).
- **ISO/IEC 18004 (QR Code)** — GF(256) Reed–Solomon hata düzeltme.

### Doğrulama
Tüm sayısal iddialar `scripts/verify-numbers.mjs` ile (≥ 40 kontrol, gerçekte 86 kontrol) ve lab çekirdekleriyle (`src/labs/cores/*.js`: Hamming, GF(256), Reed–Solomon, evrişimli/Viterbi, LDPC BP, Polar SC/SCL, BER) otomatik doğrulanır. 5G NR sabitleri (BG1/BG2 boyutları, CRC polinomları, RV başlangıçları, PBCH/UCI parametreleri) TS 38.212 metinlerindeki değerlerle karşılaştırılmıştır.

## 2. Fotoğraf lisans ve atıf tablosu (Wikimedia Commons)

Tüm fotoğraflar Wikimedia Commons'tan indirilmiş, WebP'ye dönüştürülmüş (genişlik ≤ 1000 px, kalite 84) ve `public/img/history/` altında saklanmıştır; kaynak meta verileri `public/img/history/_downloads.json` dosyasındadır. Lisans türleri: **PD** (kamu malı), **CC BY**, **CC BY-SA**. NC/ND lisanslı içerik kullanılmamıştır.

| # | Dosya (`public/img/history/`) | Konu | Commons dosya sayfası | Yazar | Lisans |
|---|---|---|---|---|---|
| 1 | `shannon.webp` | Claude E. Shannon (1975 dolayları) | [File:ClaudeShannon_MFO3807.jpg](https://commons.wikimedia.org/wiki/File:ClaudeShannon_MFO3807.jpg) | Konrad Jacobs / MFO (Oberwolfach) | CC BY-SA 2.0 DE |
| 2 | `viterbi.webp` | Andrew J. Viterbi (2005) | [File:10-08ViterbiBIG.jpg](https://commons.wikimedia.org/wiki/File:10-08ViterbiBIG.jpg) | Canyigitozen | CC BY-SA 4.0 |
| 3 | `gallager.webp` | Robert G. Gallager (2014) | [File:Robert_Gallager.jpg](https://commons.wikimedia.org/wiki/File:Robert_Gallager.jpg) | Marie Gallager | CC BY-SA 4.0 |
| 4 | `mackay.webp` | David J. C. MacKay (2008 dolayları) | [File:David_John_Cameron_MacKay_by_David_Stern.jpg](https://commons.wikimedia.org/wiki/File:David_John_Cameron_MacKay_by_David_Stern.jpg) | David Stern | CC BY-SA 4.0 |
| 5 | `voyager.webp` | Voyager uzay aracı NASA çizimi | [File:Voyager_spacecraft_model.png](https://commons.wikimedia.org/wiki/File:Voyager_spacecraft_model.png) | NASA | PD (PD-USGov-NASA) |
| 6 | `goldstone.webp` | Goldstone Derin Uzay İletişim Kompleksi (1990) | [File:Goldstone_Deep_Space_Communication_Complex_-_GPN-2000-000506.jpg](https://commons.wikimedia.org/wiki/File:Goldstone_Deep_Space_Communication_Complex_-_GPN-2000-000506.jpg) | NASA / JPL | PD (PD-USGov-NASA) |
| 7 | `dish.webp` | Uydu TV çanakları (2017) | [File:Sat_TV_dishes.jpg](https://commons.wikimedia.org/wiki/File:Sat_TV_dishes.jpg) | Vsatinet | CC BY-SA 4.0 |
| 8 | `tower5g.webp` | o2 5G baz istasyonu antenleri, Münih (2023) | [File:Antennes_5G_o2_Munich.jpg](https://commons.wikimedia.org/wiki/File:Antennes_5G_o2_Munich.jpg) | Yumikember | CC BY-SA 4.0 |
| 9 | `tower5g2.webp` | 5G baz istasyonu kulesi, Denver (2021) | [File:5G_cell_tower.JPG](https://commons.wikimedia.org/wiki/File:5G_cell_tower.JPG) | Jeffrey Beall | CC BY 4.0 |
| 10 | `cd.webp` | Compact Disc | [File:Compact_Disc.jpg](https://commons.wikimedia.org/wiki/File:Compact_Disc.jpg) | Arun Kulshreshtha | CC BY-SA 2.5 |
| 11 | `fiber.webp` | Optik fiber demeti | [File:Optical_fiber.jpg](https://commons.wikimedia.org/wiki/File:Optical_fiber.jpg) | Stalinets | CC BY-SA 4.0 |
| 12 | `ssd.webp` | Kingston NV2 2 TB NVMe SSD (2023) | [File:2023_Dysk_SSD_Kingston_NV2_2TB.jpg](https://commons.wikimedia.org/wiki/File:2023_Dysk_SSD_Kingston_NV2_2TB.jpg) | Jacek Halicki | CC BY-SA 4.0 |
| 13 | `eniac.webp` | Glen Beck ve Betty Snyder ENIAC başında (1940'lar) | [File:Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg](https://commons.wikimedia.org/wiki/File:Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg) | U.S. Army (isimsiz) | PD (PD-USGov-Military-Army) |
| 14 | `transistor.webp` | İlk nokta-temaslı transistörün 50. yıl kopyası (1997) | [File:Replica-of-first-transistor.jpg](https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg) | Federal employee / Lucent (1997 kopyası) | PD (PD-USGov-POTUS) |

**Toplam: 14 gerçek fotoğraf** (hedef 15; aday `Satellite_antenna.JPG` Wikimedia tarafından 429 ile sınırlandığı için indirilemedi, o ihtiyaç için zaten `tower5g.webp` kullanılmakta). Tarihçede 11 durak, 7 bölümde (00, 03, 04, 05, 07, 08, 12) sahne içinde fotoğraf kullanılır.

### Kullanım ve atıf notları
- Fotoğraflar sahne/tarihçe kartlarında kısa atıfla (ör. "Konrad Jacobs / MFO · CC BY-SA 2.0 DE, Wikimedia Commons") ve bu tabloyla atıflanır; CC BY-SA eserlerinin türevleri (WebP kopyaları) aynı lisansla paylaşılır.
- **Richard Hamming**, **Irving Reed**, **Gustave Solomon**, **Claude Berrou** ve **Erdal Arıkan** için Commons'ta güvenilir lisanslı (PD/CC) portre bulunamadığı için bu duraklarda portre kullanılmamıştır:
  - 1950 Hamming durağında dönemin gerçek hesaplama bağlamını gösteren **ENIAC** fotoğrafı (PD, ABD Ordusu) "dönem atmosferi" olarak, Hamming'in portresi olduğu iddia edilmeden kullanılır.
  - 2009 Arıkan/Polar durağında **özgün teknik illüstrasyon** (kutuplaşma ağacı; fotoğraf değil) kullanılır.
  - 1993 Turbo ve 1960 Reed–Solomon durakları özgün teknik illüstrasyonlardır.
- Kaynak kişilerin tamamı gerçek kişilerdir; portrelerin kimlikleri Commons dosya sayfalarındaki açıklamalarla doğrulanmıştır (Shannon: Konrad Jacobs/MFO, 1975; Viterbi: 2005; Gallager: 2014 eşi Marie Gallager çekimi; MacKay: David Stern, 2008 dolayları).
- `transistor.webp` arşivde yer alır (katalog bütünlüğü için); tarihçe/sahnelerde kullanılmaz.
