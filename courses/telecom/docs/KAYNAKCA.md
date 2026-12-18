# KAYNAKÇA — Sıfırdan Gigabit'e

> Bu ansiklopedinin anlatıları, derinleşme notları, laboratuvarları ve tarihçesi dört araştırma paketi ile birincil standart/akademik kaynaklara dayanır. Araştırma paketleri 16 Aralık 2026'da erişilen kaynaklarla, SOTA modeller kullanılarak paralel üretilmiş ve her bölüm yazılırken anlatı/derinleşme/lab sayıları bu paketlerle çapraz kontrol edilmiştir.

## 1. Araştırma Paketleri

| Dosya | Kapsam | Bölümler |
|-------|--------|----------|
| [`docs/arastirma/01-sinyal-emt-analog-dijital.md`](arastirma/01-sinyal-emt-analog-dijital.md) | Sinyal & sistemler, elektromanyetik, analog haberleşme, sayısallaştırma | 01, 02, 03, 04 |
| [`docs/arastirma/02-bilgi-modulasyon-bakir-fiber.md`](arastirma/02-bilgi-modulasyon-bakir-fiber.md) | Enformasyon teorisi, modülasyon, bakır PHY, fiber optik | 05, 06, 07, 08 |
| [`docs/arastirma/03-ag-kablosuz-uctan-uca.md`](arastirma/03-ag-kablosuz-uctan-uca.md) | Paket ağları, internet omurgası, kablosuz, uçtan uca sistemler | 09, 10, 11 |
| [`docs/arastirma/04-gelecek-gorsel-fotograflar.md`](arastirma/04-gelecek-gorsel-fotograflar.md) | 800G/1,6T, 5G-Advanced & 6G, kuantum, görsel dil, fotoğraf listesi | 12, 00, görsel yönergeler |

Her paket kendi içinde "doğrulanmış bilgi paketi", "storyboard", "kaynakça" ve "derinleşme paneli" bölümlerini taşır. Sayısal iddialar ilgili paketteki kaynakla eşleştirilmiştir; ◆ ile işaretli genel kültür bilgileri birincil kaynakla doğrulanmamış olarak kalır.

## 2. Bölüm Bazlı Temel Kaynaklar

### Bölüm 00–02 · Açılış, Sinyalin Grameri, Görünmeyen Kuvvet
- MIT OCW 6.003 *Signals and Systems* — <https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/>
- MIT OCW 6.013 *Electromagnetics and Applications* — <https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/>
- OpenStax *University Physics Vol. 2*, Maxwell denklemleri — <https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves>
- NIST CODATA fiziksel sabitler — <https://physics.nist.gov/cuu/Constants/>
- ITU-R P.525 (serbest uzay yol kaybı) — <https://www.itu.int/rec/R-REC-P.525>
- Library of Congress, Morse telgrafı — <https://www.loc.gov/collections/samuel-morse-papers/articles-and-essays/invention-of-the-telegraph>
- Bell'in 1876 telefon patenti (US174465A) — <https://patents.google.com/patent/US174465A>
- ETHW, Atlantik ötesi radyo (1901) — <https://ethw.org/Milestones:Reception_of_Transatlantic_Radio_Signals,_1901>
- Columbia University, Armstrong ve süperheterodin — <https://blogs.library.columbia.edu/armstrongpapers/2010/05/17/the-superheterodyne/>

### Bölüm 03–05 · Analog Çağ, Dijitalleşme, Enformasyonun Fiziği
- ITU-T G.711 (PCM / A-law / μ-law), G.704, G.703, G.707 (PDH/SDH) — <https://www.itu.int/rec/T-REC-G.711>
- ETHW, Pulse Code Modulation — <https://ethw.org/Pulse_Code_PCM>
- Shannon, *A Mathematical Theory of Communication* (1948) — <https://web.mit.edu/6.441/spring05/reading/shannon1948.pdf>
- MIT OCW 6.441 *Information Theory* ders notları — <https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/>
- MIT OCW 6.450 *Principles of Digital Communications I* — <https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/>
- D. Tse & P. Viswanath, *Fundamentals of Wireless Communication* — <https://web.stanford.edu/~dntse/wireless_book/>

### Bölüm 06–08 · Modülasyonun Sanatı, Bakırın Sınırları, Işığın Otoyolu
- IEEE 802.3 Ethernet standartları — <https://www.ieee802.org/3/>
- IEEE 802.3an (10GBASE-T) ve 802.3df (800G) çalışma belgeleri — <https://www.ieee802.org/3/df/>
- Ethernet Alliance 2024 Ethernet Roadmap — <https://ethernetalliance.org/>
- Fluke Networks, Cat 8 ve bant genişliği notları — <https://www.flukenetworks.com/knowledge-base/applicationstandards-articles-copper/category-8-cabling-fact-sheet>
- ITU-T G.992.5 (ADSL2+), G.993.2 (VDSL2), G.9701 (G.fast), G.9807.1 (XGS-PON) — <https://www.itu.int/rec/T-REC-G.9807.1/en>
- CableLabs DOCSIS spesifikasyonları — <https://account.cablelabs.com/>
- ITU-T G.652/G.655/G.694.2 (fiber ve WDM ızgarası) — <https://www.itu.int/rec/t-rec-g.655/en>
- Corning SMF-28 ürün spesifikasyonları — <https://www.corning.com/catalog/coc/documents/generic-specifications/PGS098.pdf>
- OIF 800ZR / 800ZR+ implementasyon anlaşmaları — <https://oiforum.com/wp-content/uploads/OIF-800ZR-01.0.pdf>

### Bölüm 09–11 · Paketlerin Yükselişi, Kablosuzun Büyüsü, Uçtan Uca
- IETF RFC'leri: IPv4 (791), IPv6 (8200), TCP (9293), QUIC (9000), HTTP/3 (9114), TLS 1.3 (8446), BGP-4 (4271), OSPFv2 (2328), IPFIX (7011), Syslog (5424) — <https://www.rfc-editor.org/>
- IEEE 802.1 TSN, 802.11be (Wi-Fi 7) — <https://standards.ieee.org/ieee/802.11be/7516/>
- 3GPP Releases 18/19/20 ve TS 38.211 (NR fiziksel kanallar) — <https://www.3gpp.org/specifications-technologies/releases/release-18>
- LoRa Semtech SX1262 ürün ailesi — <https://www.semtech.com/products/wireless-rf/lora-connect/sx1262>
- NIST FIPS 203 (ML-KEM), 204 (ML-DSA), 205 (SLH-DSA) — <https://csrc.nist.gov/pubs/fips/203/final>
- OpenConfig gNMI ve OpenTelemetry dokümantasyonu — <https://www.openconfig.net/>, <https://opentelemetry.io/docs/>
- BTK (Türkiye 5G ihalesi ve spektrum duyuruları) — <https://www.btk.gov.tr/>
- Uptime Institute Küresel Veri Merkezi Anketi (PUE) — <https://uptimeinstitute.com/>

### Bölüm 12 · Yarının Ağı
- IEEE 802.3dj (200G/şerit, 1,6T Ethernet) haberleri — <https://standards.ieee.org/ieee/802.3df/10750/>
- Broadcom StrataXGS switch ASIC aileleri — <https://www.broadcom.com/products/ethernet-connectivity/switching/strataxgs/bcm78910-series>
- ITU-R IMT-2030 (6G) çerçeve önerisi — <https://www.itu.int/dms_pubrec/itu-r/rec/m/R-REC-M.2160-0-202311-I!!PDF-E.pdf>
- 3GPP Release 18 / Release 20 duyuruları — <https://www.3gpp.org/specifications-technologies/releases/release-18>
- NIST kuantum sonrası kriptografi duyurusu (2024) — <https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards>

## 3. Tarihsel Görseller ve Lisanslar

Tarihçe panelindeki 13 fotoğraf Wikimedia Commons'tan indirilmiş, WebP'ye küçültülmüştür (`public/img/history/`). Atıf ve lisans bilgileri uygulamada her kartın altında (`src/data/timeline.js`) ve aşağıda listelenmiştir:

| Dosya | Konu | Yıl | Kaynak / Atıf | Lisans |
|-------|------|-----|---------------|--------|
| `morse-telegraph.webp` | Mors telgrafı | 1837 | Zubro, Wikimedia Commons | CC BY-SA 3.0 |
| `maxwell.webp` | James Clerk Maxwell gravürü (G. J. Stodart, 1882) | 1865 | Wikimedia Commons | Public domain |
| `bell-telephone.webp` | Bell'in 1876 deneysel telefonu | 1876 | Wikimedia Commons | Public domain |
| `hertz.webp` | Heinrich Hertz portresi (Robert Krewaldt) | 1887 | Wikimedia Commons | Public domain |
| `marconi-spark.webp` | Marconi kıvılcım vericisi (SS Minnetonka, 1902) | 1901 | Wikimedia Commons | Public domain |
| `eniac.webp` | Glen Beck ve Betty Snyder ENIAC başında | 1946 | Wikimedia Commons | Public domain |
| `transistor.webp` | İlk transistörün kopyası (Lucent, 1997) | 1947 | Wikimedia Commons | Public domain |
| `shannon.webp` | Claude Shannon (Oberwolfach arşivi) | 1948 | Konrad Jacobs / MFO, Wikimedia Commons | CC BY-SA 2.0 DE |
| `sputnik.webp` | Sputnik 1 modeli (USAF Müzesi) | 1957 | Wikimedia Commons | Public domain |
| `telstar.webp` | Telstar 1 kopyası (Science Museum Group) | 1962 | Wikimedia Commons | CC BY 4.0 |
| `arpanet.webp` | ARPANET mantıksal haritası (Mart 1977) | 1969 | Wikimedia Commons | Public domain |
| `optical-fiber.webp` | Optik fiber | 1970 | Stalinets, Wikimedia Commons | CC BY-SA 4.0 |
| `dynatac.webp` | Motorola DynaTAC 8000X (1984) | 1973 | Redrum0486, Wikimedia Commons | CC BY-SA 3.0 |
| `bell.webp` | Alexander Graham Bell portresi (yedek) | — | Wikimedia Commons | Public domain |
| `marconi.webp` | Guglielmo Marconi portresi (yedek) | — | Wikimedia Commons | Public domain |

> Görseller `scripts/fetch_images.py` ile indirilmiş ve Pillow ile 800 px genişliğe küçültülmüştür. Tarihçe kartlarında görseli olmayan 5 durak (1983 TCP/IP, 1988 TAT-8, 1991 GSM, 2024 800G/PQC, 2026 1,6T/5G TR) tipografik yıl kartıyla gösterilir.

## 4. Yazılım, Font ve Ses Kaynakları

| Bileşen | Lisans / Not |
|---------|--------------|
| Vite | MIT — geliştirme sunucusu ve üretim derleyicisi |
| KaTeX | MIT — derinleşme paneli formül dizgisi |
| Playwright-core | Apache-2.0 — QA ekran görüntüleri ve smoke testleri |
| Space Grotesk Variable, Manrope Variable, JetBrains Mono Variable (`@fontsource-variable/*`) | SIL Open Font License 1.1 — self-hosted, latin-ext |
| `erkamk/yazgi-tts-1` (`male-01`) + `faster-whisper` + `ffmpeg` | Apache-2.0 — yerel nöral Türkçe erkek seslendirme, yayın mastering'i (-16 LUFS, 96 kbps mp3) ve kelime hizalama (`public/audio/`) |

## 5. Doğrulama Notu

- Tüm sayısal örnekler (SQNR = 6,02n + 1,76 dB, Shannon-Hartley kapasitesi, link bütçesi, FSPL, T1 = 1,544 Mbit/s, 1000BASE-T / 10GBASE-T hesapları, fiber zayıflama bütçesi, 800G/1,6T şerit matematiği) uygulama içinde ve `tests/smoke.mjs` / `scripts/qa-screenshots.mjs` ile doğrulanmıştır.
- 2024–2026 standart tarihleri (IEEE 802.3df/dj, 3GPP Rel-18/19/20, NIST FIPS 203/204/205, BTK 5G ihalesi) araştırma paketlerinde birincil duyurulara bağlanmıştır; tarihsel belirsizlikler ilgili bölümlerde "≈" ile yumuşatılmıştır.
- Birincil kaynaklara erişim tarihi: **16 Aralık 2026**.
