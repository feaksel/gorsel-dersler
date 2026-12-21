# Araştırma Notu 01 — Mevzuat ve Standart Sürümlerinin Doğrulanması

**Tarih:** Aralık 2026 · **Kapsam:** Bu dersteki tüm standart adları, sürümleri, bölüm/seviye numaraları ve otorite tanımaları.

## 1. Yöntem
- Birincil kaynak olarak otorite/standart kuruluşlarının kamuya açık sayfaları (FAA, EASA, RTCA, SAE, eCFR), ikincil kaynak olarak hakemli/mühendislik özetleri kullanıldı.
- Telifli standart metinleri indirilip kopyalanmadı; yalnızca sürüm tarihi, kapsam, seviye/hedef sayıları ve kabul yöntemleri teyit edildi.
- Her iddia için “2026 sonu itibarıyla güncel durum” notu düşüldü; geliştirme aşamasındaki belgeler (DO-254A, DO-160H) yayımlanmış gibi sunulmadı.

## 2. Doğrulanan temel bilgiler

### DO-178C / ED-12C
- RTCA tarafından Aralık 2011’de onaylandı; Ocak 2012’de kullanıma sunuldu. Avrupa karşılığı EUROCAE ED-12C.
- FAA, 21 Temmuz 2017’de AC 20-115D; EASA AMC 20-115D ile kabul edilebilir uyumluluk yöntemi olarak tanır.
- Ek A hedefleri: Seviye A 71 hedef (30 bağımsız), B 69 (18), C 62 (5), D 26 (2), E 0. Yapısal kapsama: A deyim+karar+MC/DC, B deyim+karar, C deyim, D hedef yok.
- Ekler: DO-330/ED-215 (araç nitelendirme), DO-331/ED-218 (model tabanlı geliştirme ve doğrulama), DO-332/ED-217 (nesne yönelimli teknoloji), DO-333/ED-216 (biçimsel yöntemler). Destekleyici: DO-248C/ED-94C.

### DO-330 ve araç nitelendirme
- Karar iki soru: (1) araç bir DO-178C sürecini ortadan kaldırıyor/azaltıyor/otomatikleştiriyor mu? (2) çıktısı başka yolla doğrulanmıyor mu?
- Kriter 1 (geliştirme aracı): TQL-1/2/3/4 (A/B/C/D). Kriter 2 (başka doğrulamayı azaltan doğrulama aracı): TQL-4/4/5/5. Kriter 3 (yalnızca hatayı kaçırabilen doğrulama aracı): TQL-5. Seviye E: gerekmez.
- Derleyici, nesne kodu gereksinim tabanlı testlerle doğrulandığı için genellikle nitelendirilmez; kapsama analizörü tipik olarak Kriter 3 / TQL-5’tir.

### DO-254 / ED-80
- 19 Nisan 2000’de yayımlandı. FAA AC 20-152 (2005) ile tanındı; güncel tanıma **AC 20-152A (7 Ekim 2022)**, EASA karşılığı **AMC 20-152A (Temmuz 2020)**.
- Kapsam: FPGA/PLD/ASIC gibi özel mikro kodlanmış bileşenler, devre kartı montajları (CBA), LRU, hibrit/MCM ve COTS kullanımı. Basit/karmaşık sınıflandırması ve PHAC/HVP/HCI/HAS verileri esastır.
- **DO-254A / ED-80A** RTCA SC-243 ve EUROCAE WG-128 bünyesinde geliştirilmektedir; 2026 sonu itibarıyla yayımlanmış güncel sürüm DO-254/ED-80’dir. Araç nitelendirmesi, aracın çıktısının bağımsız değerlendirilip değerlendirilmediğine bağlıdır; seviye A/B/C’de bağımsız değerlendirme yoksa nitelendirme, doğrulama araçlarında A/B’de değerlendirme gerekir.

### ARP4754A / ARP4754B ve ARP4761 / ARP4761A
- ARP4754A Aralık 2010’da yayımlandı; FAA AC 20-174 (Kasım 2011) ile tanınır. ARP4754B, ARP4761A ile birlikte **Aralık 2023**’te yayımlandı (SAE sayfasında ARP4761A için revizyon tarihi 19 Aralık 2023).
- ARP4761 (1996) ve ARP4761A (2023; ED-135) FHA, PASA, ASA, FTA, FMEA/FMES ve CCA (ZSA/PRA/CMA) yöntemlerini kapsar. ARP4754B ile ayrıntılı güvenlik değerlendirme faaliyetleri ARP4761A’da toplanmıştır.
- AC 20-174 hâlâ ARP4754A’yı tanıdığından, ARP4754B tanıması ve geçiş program bazında otoriteyle teyit edilmelidir. Bu nedenle derste “ARP4754A (2010) → ARP4754B (2023)” ayrımı açıkça verilir.

### DO-160G / ED-14G
- 8 Aralık 2010’da yayımlandı; Change 1 (2014; ED-14G Change 1 Ocak 2015) kullanıcı rehberi bölümlerini DO-357’ye taşıdı. FAA AC 21-16G ile tanınır.
- **DO-160H** RTCA SC-135 çalışmaları kapsamında hazırlanıyor; 2026 sonu itibarıyla yayımlanmamıştır.
- Bölüm 4 kategori harfleri: A basınçlandırılmış (≥15.000 ft eşdeğeri), B 25.000 ft, C 35.000 ft, D 50.000 ft, F 55.000 ft, E 70.000 ft; rakam sıcaklık kontrolü (1 kontrollü, 2 kontrolsüz/kısmen, 3 motor bölmesi, 4 üretici beyanı).
- Bölüm 8 titreşim: S standart, R sağlam, U/U2 helikopter, H/Z yüksek seviyeli kısa süreli. Kategori; uçak tipi + kategori + bölge birlikte seçilir.
- Bölüm 22 pin enjeksiyonu 1–5 seviye; seviye 3/4/5 için Dalga 3/4/5A değerleri kamuya açık teknik kaynaklarla çapraz doğrulandı: Seviye 3: 600/24, 300/60, 300/300; Seviye 4: 1500/60, 750/150, 750/750; Seviye 5: 3200/128, 1600/320, 1600/1600 (V/A).
- “X” işareti testin yapılmadığını gösterir; düşük seviyede geçildiği anlamına gelmez. Kategorileri standart değil, ekipman şartnamesi ve uçak üreticisi seçer.

### EWIS — 14 CFR Part 25 Subpart H
- 2007 EAPAS düzenlemesiyle yürürlüğe giren 25.1701–25.1733 maddeleri. 25.1701 tanımı tel, kablaj cihazı, konnektör, terminal, ek, kelepçe, koruma ve bağlantıları kapsar.
- 25.1703 işlev/kurulum; 25.1705 sistem ve işlevler; 25.1707 sistem ayrımı; 25.1709 sistem emniyeti; 25.1711 tanımlama; 25.1713 yangın koruması; 25.1715 bağlama/yıldırım-statik; 25.1717 devre koruma; 25.1719 erişilebilirlik; 25.1721 kargo; 25.1723 yanıcı sıvı; 25.1729 ICA; 25.1731/1733 güç/yangın algılama.
- Sayısal örnekler (gerilim düşümü, akım taşıma derating, ağırlıklı denetim puanı) mühendislik formülleriyle `verify-numbers.mjs`’de doğrulanır; kesin ayrım mesafeleri uçak tipi/şartnameye bağlı olduğu için sabit sayı olarak verilmez.

### TSO / ETSO
- 14 CFR 21.601: TSO asgari performans standardı; **TSO yetkilendirmesi (TSOA) tasarım ve üretim onayıdır**; **LODA tasarım onayıdır, üretim onayı değildir**.
- EASA Part-21 Subpart O ETSO yetkilendirmesini düzenler; şartnameler CS-ETSO içindedir.
- Örnekler: Mode S transponder için TSO-C112 / ETSO-C112 (ETSO-C112e; güncel listelerde C112f’ye kadar revizyon), IMA platform ve modülleri için TSO-C153a / ETSO-C153a.
- TSO/ETSO cihaz performansını onaylar; uçağa kurulum (güç, soğutma, arayüz, RF, EWIS, kokpit yerleşimi) STC veya tip değişikliği kapsamında ayrıca değerlendirilir.

## 3. Açık kalan / izlenmesi gereken konular
- DO-254A/ED-80A ve DO-160H yayımlandığında ilgili bölüm, deep notlar ve standartlar haritası güncellenmelidir.
- ARP4754B/ARP4761A’nın FAA/EASA tarafından tanınma durumu yeni AC/AMC güncellemeleriyle takip edilmelidir.
- Yapay zekâ/otonomi için yeni güvence rehberleri gelişmektedir; bu ders yalnızca kavramsal çerçeve sunar, resmî uyumluluk iddiası taşımaz.
