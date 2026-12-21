# PLAN — Sıfırdan Sertifikasyona (DO-178C’den DO-254’e)

## 1. Hedef kitle ve amaç
- **Kitle:** Havacılık/aviyonik mühendisliği öğrencileri, aviyonik yazılım-donanım geliştiricileri, kalite/sertifikasyon mühendisliğine geçiş yapanlar ve teknik meraklılar.
- **Amaç:** Uçuşa elverişlilik ve sertifikasyonun “kanıt zinciri” mantığını; ARP4754A/B, ARP4761/4761A, DO-178C ve ekleri, DO-254, DO-160G, EWIS, TSO/ETSO, konfigürasyon yönetimi ve izlenebilirlik üzerinden uçtan uca öğretmek.
- **Kapsam uyarısı (zorunlu):** İçerik eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Standartların telifli tam metinleri kullanılmamıştır; sürüm ve seviye numaraları güncel yayınlarla doğrulanmalıdır. Bu uyarı kapak, bölüm 00, bölüm 12, derinleşme ch00, standartlar sekmesi ve QA dokümanlarında yinelenir.

## 2. Kimlik (brief 21)
- Klasör / id: `courses/sertifikasyon` · sıra: `21` · iz: `donanim` · ikon: `badge-check`
- Başlık: **Sıfırdan Sertifikasyona — DO-178C’den DO-254’e** · kategori: `Havacılık Uyumluluğu`
- Renkler: accent `#d6c7a1`, accent2 `#f6b64e`, grad `["#f0e4c3", "#c9b27a"]`
- localStorage: `gorsel-dersler-sertifikasyon-v1`

## 3. Bölüm haritası (13 bölüm · 54 sahne)

| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Neden Sertifikasyon? | 3 | — | Uçuşa elverişlilik, kanıt zinciri, onay türleri |
| 01 | Havacılık Düzenleyici Çerçeve | 4 | — | ICAO, FAA/EASA/SHGM, 14 CFR, Part-21, CS |
| 02 | Sistem Mühendisliği ve ARP4754A | 4 | DAL Seviyesi Belirleyici | V modeli, validation/verification, FDAL/IDAL |
| 03 | Güvenlik Değerlendirmesi ve ARP4761 | 4 | DAL Seviyesi Belirleyici | FHA/PASA/ASA, FTA, FMEA/FMES, CCA |
| 04 | DO-178C Yazılım | 5 | DO-178C Yaşam Döngüsü Kapıları | Seviyeler, 71/69/62/26/0 hedef, planlar, kapsama, SOI |
| 05 | DO-178C Ekleri | 4 | — | DO-330 TQL, DO-331, DO-332, DO-333 ve birlikte kullanım |
| 06 | DO-254 Donanım | 4 | DO-254 Akışı & Araç Nitelendirme | FPGA/ASIC/CBA, basit-karmaşık, PHAC/HVP/HAS, IP/COTS |
| 07 | DO-160G Çevre Koşulları | 5 | DO-160G Test Profil Seçici | Bölüm 4–26, kategoriler, EMC, yıldırım, profil seçimi |
| 08 | EWIS ve 14 CFR 25.1701 | 4 | EWIS Kontrol Listesi | Tanım, ayrım, tanımlama, bağlama, bakım, 40 madde |
| 09 | TSO, ETSO ve Cihaz Onayı | 4 | — | TSOA/LODA, ETSO/CS-ETSO, kurulum onayı ayrımı |
| 10 | Konfigürasyon ve Veri Yönetimi | 4 | Gereksinim–İzlenebilirlik Matrisi | Baseline, PR, değişiklik, sürüm kayması, yeniden üretilebilirlik |
| 11 | Araçlar, Otomasyon ve Gelecek | 4 | — | CI/CD, MBD, yapay zekâ tartışmaları, açık kaynak, siber güvenlik |
| 12 | Vaka: Bir Kartın Sertifikasyonu | 5 | Gereksinim–İzlenebilirlik Matrisi | Uçtan uca temsilî uçuş kontrol kartı |

## 4. Laboratuvarlar (6)
1. **DAL Seviyesi Belirleyici** (Bölüm 02): arıza etkisi + olasılık sınıfı/mimari → DAL A–E, DO-178C hedef ve bağımsızlık sayıları, yapısal kapsama, DO-254 seviyesi, TQL rehberi; hedef/olasılık karşılaştırması ve CCA uyarısı.
2. **Gereksinim–İzlenebilirlik Matrisi** (Bölüm 10): HLR→LLR→kod→test çizgesi; senaryolarla kopuk HLR, yetim kod, başarısız test; bağlantı tıklayarak onarma; kapsama ve bulgu sayıları gerçek çizge hesabı.
3. **DO-178C Yaşam Döngüsü Kapıları** (Bölüm 04): seviye A–D’ye göre zorunlu kanıt listesi (PSAC, izlenebilirlik, testler, kapsama, bağımsızlık, SAS); SOI#1–4 kapı durumu; eksik kanıt/ hazır durumu.
4. **DO-160G Test Profil Seçici** (Bölüm 07): uçak tipi + kurulum bölgesi + kompozit gövde → Bölüm 4 kategorisi (A1…E2), Bölüm 5/6/8/16/21/22 özeti, pin enjeksiyonu dalga değerleri, uygulanabilir bölüm sayısı (eğitim amaçlı ön değerlendirme).
5. **DO-254 Akışı & Araç Nitelendirme** (Bölüm 06): FPGA/ASIC/CBA/basit mantık, seviye A–E, araç türü (sentez/P&R, simülasyon, zamanlama) ve çıktı bağımsız doğrulandı anahtarı → nitelendirme/değerlendirme kararı, TQL kılavuzu, yaşam döngüsü adımları.
6. **EWIS Kontrol Listesi** (Bölüm 08): 4 kategori × 10 madde (K1–K3 ağırlıklı), ağırlıklı uyum %, basit sayım, açık kritik madde, risk seviyesi (Düşük/Orta/Yüksek), kategori barları.

Her lab canvas + HTML kontroller + anlık sayısal çıktı üretir; “İlgili bölümü aç” düğmesi labı kapatıp bağlı bölüme döner.

## 5. İçerik hedefleri ve gerçekleşen
| Kalem | Hedef | Gerçekleşen |
|---|---|---|
| Bölüm | 13 | 13 |
| Canvas sahne | 54 | 54 |
| Türkçe nöral anlatım | ~45 dk | 47:17 (2.837,1 sn; 54 sahne; `yazgi-tts-1` `male-01`) |
| Manifest kelime zamanlaması | tüm sahneler | 54/54 |
| Derinleşme (KaTeX) | ≥ 60.000 karakter | 92.174 karakter (13 dosya, her biri ≥ 3 çözümlü örnek + hata + saha notu) |
| Mini test | 26 | 26 (13 × 2) |
| Sözlük | ~150 terim | 189 terim (t/en/cat/ch/d) |
| Tarihçe | 15 durak | 15 durak; 10’u gerçek fotoğraflı |
| Fotoğraf | ≥ 15 | 17 WebP (≤ 180 KB, ≤ 1400 px) |
| Lab | 6 | 6 |
| Ek sekme | Standartlar Haritası | 14 belge kartı (“Standartlar” sekmesi) |

## 6. Riskler ve önlemler
- **Standart sürümlerinin değişmesi:** DO-254A/ED-80A ve DO-160H geliştiriliyor; ARP4754B/ARP4761A yayımlandı ancak tanıma farklı. Önlem: her sürüm notu “2026 sonu itibarıyla” tarihlenir; uygulama ve derinleşmede otorite teyidi hatırlatılır; `verify-numbers.mjs` metin korumalarıyla sabitlenir.
- **Telifli standart metni:** Tam metin kopyalanmaz; özet, hedef sayıları ve mühendislik pratiği kullanılır.
- **Kopya içerik riski:** Sahneler, anlatım, lablar ve derinleşme sıfırdan yazılır; `verify` telekom anlatım dizilerinin bulunmadığını denetler.
- **Ses üretim kilidi:** GPU başka thread’lerle paylaşıldığından `tts-lock.mjs` kullanıldı; kilit 2 saatten uzun beklendi ve üretim tek seferde tamamlandı.
- **Sabit port çakışması:** `qa-screenshots.mjs` ve `tests/smoke.mjs` boş port bulup kendi `vite preview` sunucusunu başlatır, iş bitince kapatır.
- **Görsel taşma:** İki rötüş turu; tüm 54 sahnenin %62 karesi, kapak, UI, 6 lab, mobil (390×844) ve tablet (768×1024) kontrolleri; bulgular `QA-RAPORU.md`’de.

## 7. Kalite kapıları ve durum
- [x] `npm run verify` — 97/97 (sayısal + veri + metin korumaları)
- [x] `npm test` — 112/112 Playwright testi, 0 konsol hatası
- [x] `npm run build` — başarılı
- [x] `npm run qa:shots -- --all --ui --labs --device` — 54 sahne + kapak + 8 UI + 6 lab + 7 cihaz görüntüsü; 0 konsol hatası
- [x] `node scripts/build-site.mjs --only=sertifikasyon --skip-install` (worktree kökü) — alt yol derlemesi
- [x] `docs/QA-RAPORU.md` — iki rötüş turu + final spot-check; bulgu → düzeltme → doğrulama tabloları
- [x] PR #16 açıldı — <https://github.com/feaksel/gorsel-dersler/pull/16> (depodaki `Build & Deploy` workflow'u yalnızca `main`'e push'ta çalışır; PR üzerinde kontrol üretmez)
- [ ] Squash merge + `main` CI doğrulaması — PR kapatılırken yapılır (workflow `main`'e push'ta tetiklenir)

## 8. Durum
İçerik, ses (47:17), fotoğraflar, lablar, testler ve dokümantasyon tamamlandı; iki tam görsel rötüş turu ve final spot-check uygulandı. Teslim: PR #16 (squash merge) ve `main` üzerinde Build & Deploy çalışmasının doğrulanması.
