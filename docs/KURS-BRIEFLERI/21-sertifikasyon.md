# 21 · Sıfırdan Sertifikasyona — DO-178C'den DO-254'e

> **Klasör / id:** `courses/sertifikasyon` · **Sıra:** 21 · **İz:** `donanim` · **İkon:** `badge-check`
> **Renkler:** accent `#d6c7a1`, accent2 `#f6b64e`, grad `["#f0e4c3", "#c9b27a"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 54 sahne · ~45 dk anlatım · 6 lab · 26 soru · ~150 terim · 15 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `SERTİFİKASYONA` · `name`: `Sıfırdan Sertifikasyona` · `short`: `Sertifikasyona`
- `fullTitle`: `Sıfırdan Sertifikasyona — DO-178C'den DO-254'e` · `category`: `Havacılık Uyumluluğu`
- `kicker`: `DO-178C'DEN DO-254'E · HAVACILIK SERTİFİKASYONU`
- `desc`: "Bir uçağın uçuşa elverişli olması için yazılımın, donanımın ve kablajın geçtiği yollar: ARP4754A, ARP4761, DO-178C, DO-254, DO-160G, EWIS, TSO/STC ve izlenebilirlik. Sertifikasyonun mühendislik dilini adım adım öğren."
- `blurb`: "DO-178C'den DO-254'e: ARP4754A/4761, DO-160G, EWIS, TSO/STC, DAL ve izlenebilirlik."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "sertifikasyon havacilik do-178c do-254 do-160g arp4754a arp4761 ewis tso stc dal ucus elverisliligi izlenebilirlik"

## Bölüm Haritası (13 bölüm · 54 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Neden Sertifikasyon? | 3 | — | Uçuşa elverişlilik, güvenlik, otorite, tarihçe |
| 01 | Havacılık Düzenleyici Çerçeve | 4 | — | ICAO, FAA, EASA, SHGM, TSO/STC, kural yapısı |
| 02 | Sistem Mühendisliği ve ARP4754A | 4 | DAL Seviyesi Belirleyici | Gereksinim, doğrulama, izlenebilirlik, DAL |
| 03 | Güvenlik Değerlendirmesi ve ARP4761 | 4 | DAL Seviyesi Belirleyici | FHA, FTA, CCA, FMEA, güvenlik hedefleri |
| 04 | DO-178C Yazılım | 5 | DO-178C Yaşam Döngüsü | Seviyeler A-E, planlar, geliştirme, doğrulama, yaşam döngüsü |
| 05 | DO-178C Ekleri | 3 | — | DO-330 araç, DO-331 model, DO-332 OOT, DO-333 formal |
| 06 | DO-254 Donanım | 4 | DO-254 Akış & Araç | ASIC/FPGA, seviyeler, akış, IP, doğrulama |
| 07 | DO-160G Çevre Koşulları | 5 | DO-160G Profil Seçici | Bölüm 4-26: sıcaklık, titreşim, EMI, yıldırım, buz |
| 08 | EWIS ve 14 CFR 25.1701 | 4 | EWIS Kontrol Listesi | Tasarım, ayrım, tanımlama, bakım |
| 09 | TSO, ETSO ve Cihaz Onayı | 4 | — | TSO/ETSO, cihaz kalifikasyonu, kullanım |
| 10 | Konfigürasyon ve Veri Yönetimi | 4 | İzlenebilirlik Matrisi | Baseline, değişiklik, SCI, problem raporu |
| 11 | Araçlar, Otomasyon ve Gelecek | 4 | — | DO-330, model tabanlı geliştirme, yapay zekâ, açık kaynak |
| 12 | Vaka: Bir Kartın Sertifikasyonu | 5 | İzlenebilirlik Matrisi | Gereksinimden onaya uçtan uca örnek akış |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 54 sahne.

## 6 Laboratuvar
1. **DAL Seviyesi Belirleyici** — arıza etkisi ve olasılık sınıfı seç; yazılım/donanım DAL (A-E) ve gereken kanıt düzeyi.
2. **Gereksinim-İzlenebilirlik Matrisi** — üst seviye → alt seviye → kod → test bağlantıları; kopuk halka tespiti.
3. **DO-178C Yaşam Döngüsü Kapıları** — planlama, geliştirme, doğrulama, konfigürasyon, kalite güvencesi; seviyeye göre hedef tablosu.
4. **DO-160G Test Profili Seçici** — uçak tipi/bölgesi; ilgili bölümler, kategori/seviye özet kartı (eğitim amaçlı).
5. **DO-254 Akışı & Araç Nitelendirme (DO-330 TQL)** — donanım yaşam döngüsü adımları ve araç güven düzeyi seçimi.
6. **EWIS Kontrol Listesi** — fiziksel ayrım, tanımlama, bağlantı, bakım; 40 maddelik listenin kritik bölümü üzerinden denetim.

## Gerçek Fotoğraflar ve Tarihçe (≥ 15)
Wikimedia Commons adayları: Wright Flyer, ilk ticari uçak (Boeing 247 / DC-3), FAA binası, EASA binası, kokpit (modern cam kokpit), aviyonik rack, uçuş testi uçağı, rüzgâr tüneli, titreşim test düzeneği, yıldırım testi (laboratuvar), EWIS/kablo demeti, TSO etiketi, sertifikasyon belgesi, Airbus/Boeing montaj hattı, uçak bakım hangarı.
- Tarihçe 15 durak: Wright kardeşler → ilk hava değerlik kuralları → DO-178 (1980'ler) → DO-178B (1992) → DO-254 (2000) → DO-178C (2011) → ARP4754A/4761 → EWIS kuralları (2007) → modern otonom/YZ tartışmaları.
- Sahnelerde fotoğraf: 00, 01, 04, 07, 08, 12 bölümlerinde (≥ 7 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li/sade dilli; ≥ 60 bin karakter; örnekler (DAL tablosu, FTA olasılık hesabı, DO-178C hedef-seviye matrisi, DO-160 kategori seçimi).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 15 durak.
- **Ek sekme önerisi:** "Standartlar Haritası" (ARP4754A, ARP4761, DO-178C, DO-254, DO-160G, DO-330/331/332/333, TSO).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Havacılık sertifikasyon ekosistemini (ICAO/FAA/EASA/SHGM, TSO/STC) tanımak"
  2. "ARP4754A ve ARP4761 ile gereksinim, güvenlik ve DAL belirlemek"
  3. "DO-178C yazılım seviyelerini, planları ve doğrulama hedeflerini açıklamak"
  4. "DO-254 donanım akışı ile DO-160G çevre testlerini eşleştirmek"
  5. "EWIS kuralları, konfigürasyon yönetimi ve izlenebilirlik pratiğini uygulamak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (15 duraklı, görselli) · Anlatım (~45 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 15 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 54, "audioSec": 2700, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- **Kapsam uyarısı:** içerik eğitim/farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Standart metinleri telifli olduğundan özet ve kamuya açık bilgi kullanılmalı; bölüm/seviye numaraları güncel sürümlerle doğrulanmalı.
- Sahnelerde süreç akışları, izlenebilirlik okları ve seviye tabloları canlı animasyonla işlenmeli.
- "Telden Göreve" dersiyle bağlantı kurulabilir (EWIS + saha rehberi) ama içerik tekrarı olmamalı.
