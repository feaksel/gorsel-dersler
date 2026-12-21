# Araştırma Notu 2 — Tarihçe, Standartlar ve Fotoğraf Lisansı Doğrulaması

**Tarih:** 18 Aralık 2026 · **Kapsam:** `src/data/timeline.js` (15 durak), `public/img/history/_downloads.json` (14 fotoğraf) ve `docs/KAYNAKCA.md`.

## 1. Tarihçe duraklarının doğrulaması

| Yıl | Durak | Doğrulanan çekirdek gerçek | Kaynak |
|---|---|---|---|
| 1948 | Shannon: Enformasyon Teorisi | *A Mathematical Theory of Communication*, Bell Syst. Tech. J. 27, 379–423 ve 623–656 | IEEE Xplore / Bell Labs arşivi |
| 1950 | Hamming: İlk Hata Düzelten Kod | *Error Detecting and Error Correcting Codes*, BSTJ 29, 147–160; Hamming(7,4), d_min=3, kusursuz kod | BSTJ arşivi; `verify-numbers` d_min=3 + küre paketleme 16·8=128=2⁷ |
| 1960 | Reed–Solomon | *Polynomial Codes over Certain Finite Fields*, J. SIAM 8(2), 300–304 (Reed & Solomon) | SIAM arşivi; MDS d_min = n−k+1 = 33 |
| 1962 | Gallager: LDPC | MIT doktora tezi 1960; IRE Trans. IT 8(1), 21–28 (1962); düzenli (dv, dc) yapı | IEEE Xplore |
| 1967 | Viterbi Algoritması | *Error Bounds for Convolutional Codes…*, IEEE Trans. IT 13(2), 260–269 | IEEE Xplore; lab `freeDistance(7, 171, 133) = 10` |
| 1968–69 | Berlekamp–Massey, Chien, Forney | Massey, IEEE Trans. IT 15(1), 122–127 (1969); Chien, BSTJ 43 (1964); Forney, IEEE Trans. IT 11 (1965) | IEEE Xplore; BM/Chien/Forney labda gerçek RS(255,223) üzerinde çalışır |
| 1977 | Voyager | Voyager 2: 20 Ağustos 1977, Voyager 1: 5 Eylül 1977; iç kod K=7 (171,133)₈ oran 1/2 + Viterbi; Uranüs (1986) ve Neptün (1989) karşılaşmalarında dış RS(255,223) | NASA/JPL Voyager arşivi; CCSDS 131.0-B |
| 1982 | CD ve CIRC | Compact Disc (Red Book 1980, oynatıcılar 1982); CIRC: C1 = RS(32,28), C2 = RS(28,24), her biri d_min=5, t=2; çapraz serpiştirme | ECMA-130; Sony/Philips tarihçesi |
| 1993 | Turbo kodlar | Berrou, Glavieux, Thitimajshima, ICC 1993 Cenevre; 65536 bit serpiştirici, 18 yineleme, 10⁻⁵ BER'de ≈0,7 dB | IEEE ICC 1993 bildirisi; IEEE Trans. Commun. 44 (1996) |
| 1996 | LDPC'nin yeniden keşfi | MacKay & Neal, Electron. Lett. 32(18), 1645–1646; Sipser & Spielman 1996; Richardson & Urbanke yoğunluk evrimi 2001 | IEEE Xplore; Electron. Lett. |
| 2003 | DVB-S2 | ETSI EN 302 307; BCH dış + LDPC iç (64800/16200 bit), 11 kod oranı (1/4…9/10), QPSK…32APSK | ETSI standart metni |
| 2009 | Arıkan: Polar kodlar | IEEE Trans. IT 55(7), 3051–3073; 2010 Paper Award, 2018 Hamming Medal, 2019 Shannon Award | IEEE Xplore; IEEE ödül duyuruları |
| 2016 | 3GPP RAN1 kararı | 2016 sonbaharında RAN1'de eMBB veri için LDPC, kontrol için Polar seçimi; Release 15 çalışmaları | 3GPP RAN1 toplantı raporları |
| 2018 | 5G NR ilk tam sürüm | Release 15 (TS 38.212 vb.); veri LDPC BG1/BG2 + HARQ IR; kontrol Polar + CA-SCL | 3GPP TS 38.212 |
| 2020'ler | Wi-Fi 7, SSD, 6G | IEEE 802.11be (4096-QAM, LDPC), SSD'lerde yumuşak LDPC, PAC kodları ve 6G araştırmaları | IEEE 802.11be; Arıkan arXiv:1908.09594 |

**Chronology kontrolü:** `verify-numbers.mjs` tarihçenin kronolojik sıralı olduğunu ve 8 kritik durağın (Shannon 1948, Hamming 1950, Gallager 1962, Viterbi 1967, Turbo 1993, Arıkan 2009, 5G 2018) doğru eşleştiğini doğrular. 15 durak hedeflenmiş, tamamlanmıştır.

## 2. Fotoğraf lisansı doğrulaması (Wikimedia Commons)

Her aday için Commons dosya sayfasının ham vikimetni (`https://commons.wikimedia.org/w/index.php?title=File:...&action=raw`) çekilerek `Information` şablonundaki `author`, `source` ve lisans şablonu (`PD-USGov-NASA`, `PD-USGov-Military-Army`, `PD-USGov-POTUS`, `self|cc-by-sa-4.0`, `cc-by-sa-2.5`, `cc-by-sa-2.0-de`, `cc-by-4.0`) doğrulandı.

| Slug | Commons dosyası | Lisans şablonu (ham vikimetin) | Yazar |
|---|---|---|---|
| `shannon` | `ClaudeShannon_MFO3807.jpg` | `cc-by-sa-2.0-de` (Konrad Jacobs, MFO) | Konrad Jacobs / Oberwolfach |
| `viterbi` | `10-08ViterbiBIG.jpg` | `cc-by-sa-4.0` | Canyigitozen |
| `gallager` | `Robert_Gallager.jpg` | `cc-by-sa-4.0` | Marie Gallager (2014) |
| `mackay` | `David_John_Cameron_MacKay_by_David_Stern.jpg` | `cc-by-sa-4.0` (VRT izin 2021050910006974) | David Stern |
| `voyager` | `Voyager_spacecraft_model.png` | `PD-USGov-NASA` | NASA |
| `goldstone` | `Goldstone_Deep_Space_Communication_Complex_-_GPN-2000-000506.jpg` | `PD-USGov-NASA` | NASA / JPL |
| `dish` | `Sat_TV_dishes.jpg` | `self|cc-by-sa-4.0` | Vsatinet |
| `tower5g` | `Antennes_5G_o2_Munich.jpg` | `self|cc-by-sa-4.0` | Yumikember |
| `tower5g2` | `5G_cell_tower.JPG` | `self|cc-by-4.0` | Jeffrey Beall |
| `cd` | `Compact_Disc.jpg` | `cc-by-sa-2.5` | Arun Kulshreshtha |
| `fiber` | `Optical_fiber.jpg` | `cc-by-sa-4.0` | Stalinets |
| `ssd` | `2023_Dysk_SSD_Kingston_NV2_2TB.jpg` | `self|cc-by-sa-4.0` | Jacek Halicki |
| `eniac` | `Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg` | `PD-USGov-Military-Army` | U.S. Army |
| `transistor` | `Replica-of-first-transistor.jpg` | `PD-USGov-POTUS` | Federal employee / Lucent 1997 kopyası |

**Elik kontrol:** Hiçbir dosyada NC (NonCommercial) veya ND (NoDerivatives) lisansı yoktur. CC BY-SA lisanslı eserlerin WebP türevleri aynı lisansla paylaşılır, atıflar sahne/tarihçe kartlarında ve `KAYNAKCA.md` tablosunda verilir.

**Kullanılmayan / elenen adaylar:**
- `Satellite_antenna.JPG` (`3/39`, CC BY-SA 4.0, Coekon): Wikimedia 429 + bağlantı kopmaları nedeniyle indirilemedi; ihtiyaç `tower5g.webp` ile karşılandı.
- Richard Hamming, Irving Reed, Gustave Solomon, Claude Berrou, Erdal Arıkan için Commons'ta PD/CC lisanslı güvenilir portre bulunamadı. Bu duraklarda portre kullanılmadı:
  - 1950 Hamming durağı → dönem bağlamı olarak ENIAC fotoğrafı (PD, ABD Ordusu),
  - 2009 Arıkan durağı → özgün teknik illüstrasyon (kutuplaşma ağacı).
- `transistor.webp` indirildi ve `_downloads.json`'a kaydedildi; tarihçe/sahnede kullanılmıyor (lisansı uygun ek arşiv fotoğrafı).

## 3. Ders içi yansıma

- `src/data/timeline.js`: 15 durak, 11 fotoğraflı durak (tarihçe minimumu ≥ 10 fotoğraf), her durakta `year/title/ch/img/text/credit`.
- `src/chapters/ch00,03,04,05,07,08,12.js`: 7 bölümde sahne içi fotoğraf (00 shannon + tower5g; 03 eniac; 04 cd + voyager; 05 voyager; 07 gallager + dish; 08 tower5g; 12 goldstone + fiber).
- `public/img/history/_downloads.json`: 14 kayıt; `verify-numbers.mjs` lisansların yalnız PD/CC0/CC BY/CC BY-SA olduğunu ve tüm dosyaların var olduğunu doğrular.

## 4. Not

- Wikimedia API'si yoğun thread kullanımı nedeniyle sık sık HTTP 429 döndürdü; indirme betiği (`scripts/fetch_images.py`) her dosya için 4 denemeye kadar bekleyip yeniden denedi. Bu yüzden bazı fotoğraflar 300–500 px genişlikte indi (Shannon 284×400, Viterbi 300×450); sahne ve tarihçe kartlarında bu çözünürlük yeterlidir.
