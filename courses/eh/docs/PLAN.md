# PLAN — Sıfırdan Elektronik Harbe (Karıştırmadan ECCM'e)

**Klasör / id:** `courses/eh` · **Sıra:** 19 · **İz:** `algilama` · **İkon:** `crosshair` · **Renkler:** `#ff5d73` / `#ffb347` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
**Hedef:** 13 bölüm · 53 sahne · ~45 dk Türkçe nöral anlatım · 6 lab · 26 soru · ~150 terim · 15 duraklı görselli tarihçe · ≥15 gerçek fotoğraf.

## 1. Kapsam ve Hedef Kitle

- **Hedef kitle:** Elektrik-elektronik, haberleşme, savunma teknolojileri ve bilgisayar mühendisliği lisans öğrencileri; RF/spektrum/savunma alanına giren teknik meraklılar.
- **Ön koşul:** Temel sinyal/güç kavramları (dB, dBm, oran) ve lise düzeyi matematik; ileri düzey radar teorisi gerekmez (radarın nasıl çalıştığı değil, spektrumun nasıl kullanıldığı ve korunduğu merkeze alınır).
- **Kapsam sınırı (bağlayıcı):** Yalnızca açık literatür, eğitim ve farkındalık. Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi yoktur. Bu sınır; kapak notunda (`#cover-scope`), README'de, 13 bölümün tamamının derinleşme notunda ve RWR laboratuvarı ekranında açıkça belirtilir. RWR kütüphanesi tamamen kurgusal “Eğitim A–E” yayıcılarından oluşur.
- **Öğrenme çıktıları (hub `learn`):**
  1. Elektronik harbin ES/EA/EP dallarını ve spektrum mücadelesini tanımak
  2. Karıştırma denklemi ve J/S oranıyla menzil etkisini hesaplamak
  3. Gürültü, aldatma, DRFM ve chaff/flare gibi tekniklerin mantığını kavramak
  4. ECCM yöntemlerini (frekans atlama, LPI, yan hüzme bastırma) açıklamak
  5. TDOA/FDOA konum bulma, RWR triyajı ve simülasyon temellerini kurmak

## 2. Bölüm Haritası (13 bölüm · 53 sahne)

| # | Bölüm | Sahne | Ses (dk:sn) | Lab | Ana odak |
|---|---|---:|---:|---|---|
| 00 | Elektronik Harp Nedir? | 3 | 02:31 | — | EH/EA/EP ayrımı, tarihçe, spektrumda mücadele, kapsam sınırı |
| 01 | Spektrum ve Sinyal İstihbaratı | 4 | 03:23 | — | Bantlar, ELINT/ESM/COMINT, RWR, PDW, tek yönlü avantaj |
| 02 | Radarın Gözünden | 4 | 03:18 | Karıştırma Denklemi & J/S | Radar denklemi, RCS, J/S, yakma menzili |
| 03 | Karıştırma Teknikleri | 5 | 04:12 | Karıştırma Denklemi & J/S | Baraj/nokta/süpürmeli/darbe, geometri, güç-ısı sınırı |
| 04 | Aldatma ve DRFM | 4 | 03:16 | DRFM Aldatma Sinyali | RGPO/VGPO/AGPO, DRFM zinciri, sahte hedef, ECCM yanıtı |
| 05 | Pasif Karşı Tedbirler | 4 | 03:12 | Chaff Bulutu & Radar İzi | Chaff dipolleri, bulut yaşam döngüsü, flare/decoy/RAM, RCS yönetimi |
| 06 | ECCM: Frekans ve Zaman | 5 | 04:08 | Frekans Atlama vs Takip Edici | Atlama, darbe sıkıştırma, PRF ajilitesi, LPI, EMCON |
| 07 | ECCM: Uzay ve Polarizasyon | 4 | 03:18 | — | SLB/SLC, adaptif null, monopulse, polarizasyon çeşitlemesi |
| 08 | Konum Bulma ve Hedefleme | 4 | 03:19 | TDOA/FDOA Konum Bulma | AOA/interferometri, TDOA, FDOA, GDOP, ESM veri zinciri |
| 09 | Sinyal Tanıma ve Öğrenme | 4 | 03:28 | RWR Tehdit Triyajı | Özellik/deinterleaving, kural vs ML, veri kalitesi, insan denetimi |
| 10 | EH Simülasyonu | 4 | 03:26 | Frekans Atlama vs Takip Edici | Katmanlı model, Monte Carlo, kampanya, doğrulama/geçerlik |
| 11 | Platformlar ve Sistemler | 4 | 03:16 | — | Hava, deniz, kara, uzay; açık kaynak sistem kategorileri |
| 12 | Hukuk, Etik ve Gelecek | 4 | 03:34 | — | Hukuki çerçeve, etik/sorumluluk, otonomi, spektrumu korumak |
| **Toplam** | **13 bölüm** | **53** | **44:27** | **6 lab** | |

Bölüm bazlı paletler: ana renk ailesi `#ff5d73`–`#ff8f6b` arası sıcak kırmızı/turuncu tonları, ikincil renk olarak `#ffb347` ile destekleyici `#7ee0ff` / `#6ee7a8` / `#c4a1ff`. Görsel dil tüm sahnelerde ortak `eh-helpers.js` primitifleriyle (PPI, spektrum, darbe treni, fotoğraf çerçevesi, istatistik kartı, blok diyagram) korunur.

## 3. Altın Standarttan Alınanlar, Bu Derse Özgü Yazılanlar

- **Alınan altyapı (izinli çekirdek):** `src/engine/{draw,stage,captions}.js`, `src/ui/icons.js`, laboratuvar ortak yardımcıları ve denetleyicisi, `main.js` durum makinesi, `styles.css` tasarım sistemi, ses boru hattı (`generate_audio.py`), test/QA deseni. Bunlar `courses/eh` markasına, renklerine, içerik akışına ve derse özgü ihtiyaçlara göre uyarlanmıştır (ör. `localStorage` anahtarı `gorsel-dersler-eh-v1`, kapsam notu, sözlükte Türkçe karaktersiz arama + kategori filtresi, boş portlu test/QA betikleri, yeni kapak animasyonu `cover.js`, yeni `eh-helpers.js`).
- **Sıfırdan yazılanlar:** 13 bölüm anlatımı + 26 quiz, 53 özgün canvas sahnesi (13 dosya, ~260 KB çizim kodu), 13 KaTeX derinleşme notu (70.478 karakter), 6 yeni laboratuvar modülü (jamming, drfm, freqhop, tdoa, chaff, rwr), 150 terimlik sözlük, 15 duraklı tarihçe, 19 fotoğraflık arşiv, araştırma notları, doğrulama/QA/test betikleri ve dokümantasyon.

## 4. Laboratuvarlar (6 — gerçek hesaplama/simülasyon)

| # | id | Ad | Bağlı bölüm | Hesaplama özü | Etkileşimler |
|---|----|----|-----|---------------|--------------|
| 01 | `jamming` | Karıştırma Denklemi & J/S | 02 | Radar denklemi + J/S (kendini koruma/uzak destek), yakma menzili, bant cezası | Geometri, P_t, G, f, σ, P_j, G_j, R_t, R_j, B_r, B_j, eşik (12 kontrol) |
| 02 | `drfm` | DRFM Aldatma Sinyali | 04 | Gecikme→menzil, niceleme SQNR, kapı takip simülasyonu, range-time izi | R₀, τ, PRI, başlangıç ofseti, çekme hızı, süre, genlik, bit (8) |
| 03 | `freqhop` | Frekans Atlama vs Takip Edici | 06 | Dwell, yakalama süresi, bant cezası, BPSK BER (erfc), takipçi/baraj/kısmi bant | Tür, hop, sembol hızı, bant, t_acq, J/S, bant oranı, Eb/N0 (8) |
| 04 | `tdoa` | TDOA/FDOA Konum Bulma | 08 | Hiperbol üretimi, Gauss–Newton çözümü, FIM kovaryansı ve %95 elips, FDOA konturları, sürüklenebilir sensör/yayıcı | Geometri, σ_t, σ_f, f_c, hız, yön, FDOA toggle + sürükleme (7+) |
| 05 | `chaff` | Chaff Bulutu & Radar İzi | 05 | λ/2 rezonans, 0,17λ²·N, bulut hacmi/çözünürlük hücresi, RCS–zaman eğrisi, MTI | N, f, rüzgâr, t, hedef RCS, ΔR, hüzme, menzil, MTI (9) |
| 06 | `rwr` | RWR Tehdit Triyajı | 09 | Kurgusal 5 eğitim yayıcısı, tarama genliği, eşik algılama, politika ağırlıklı öncelik puanı; satır/kadran tıklama | Eşik, politika, takip/kilit filtresi + seçim (3+) |

Her lab canvas + HTML kontrol/readout üretir, `İlgili bölümü aç` düğmesiyle bağlı bölüme döner, mobilde tek sütuna iner. Formüller `scripts/verify-numbers.mjs` içinde doğrulanır; etkileşimli hesaplamalar `tests/smoke.mjs` ile sınanır.

## 5. Fotoğraf ve Lisans Planı

- Kaynak: Wikimedia Commons API; yalnızca Public Domain, CC0, CC BY, CC BY-SA. 19 fotoğraf indirildi (15 tarihçe durağı + sahne kullanımları). Tümü WebP, genişlik ≤1400 px, ≤180 KB.
- Lisans/atıf tablosu: `docs/KAYNAKCA.md` + `public/img/history/_downloads.json`.
- Sahne kullanımı: 00 (Chain Home + Watson-Watt), 01 (SPO-15 RWR + spektrum analizörü), 03 (EA-18G, EA-6B), 05 (Lancaster Window, F-16 flare), 07 (SPY-1, AESA), 11 (E-3 Sentry, Arleigh Burke, DMSP) — 6+ bölümde Ken Burns hareketli çerçeve ve atıf etiketiyle.

## 6. Riskler ve Önlemler

| Risk | Önlem | Durum |
|------|-------|-------|
| Kapsam sınırının aşılması / operasyonel tarif | Tüm içerik açık literatür ve kurgusal eğitim modelleriyle sınırlı; RWR kütüphanesi açıkça kurgusal etiketli; kapak + README + 13 derinleşme notunda kapsam uyarısı | ✅ |
| Sayısal tutarsızlık (J/S, RCS, TDOA, BER, SQNR) | `verify-numbers.mjs` 87 sayısal kontrol; anlatı/derinleşme/canvas/lab değerleri aynı formüllerden türetildi | ✅ |
| Ses süresinin 44–47 dk dışına çıkması | 53 sahne için 5494 kelime hedeflendi; manifest 2666.6 sn = 44.4 dk | ✅ |
| Görsel taşma/çakışma | Tüm 53 sahne %62 karesi + kapak + UI + 6 lab + cihazlar iki rötüş turunda incelendi; bulgular `QA-RAPORU.md`'de | ✅ |
| Sabit port çakışması (paralel thread'ler) | Test/QA betikleri boş port bulur, preview'u kendisi başlatır/kapatır | ✅ |
| Wikimedia rate limit / lisans hatası | Retry'lı fetch; lisanslar API `extmetadata` ile kaydedildi; yalnızca izinli lisanslar | ✅ |
| Mobilde lab kontrollerinin taşması | ≤560 px'te tek sütun + `overflow-x:hidden`; testte `#lab-main.scrollWidth` kontrolü | ✅ |

## 7. Kalite Kapıları

- `npm run verify`: ≥40 sayısal/metin kontrolü → **87 sayısal + 6 metin koruması**
- `npm test`: ≥50 Playwright kontrolü, sıfır konsol hatası, mobil/tablet taşma ve altyazı çakışması yok → **115/115**, 0 hata
- `npm run build`: temiz Vite derlemesi, göreli yollar
- `node scripts/build-site.mjs --only=eh --skip-install`: hub + alt yol `/courses/eh/` derlemesi
- `npm run qa:shots -- --all --ui --labs --devices`: `docs/qa/` görsel seti
- PR yalnızca `courses/eh/` altındaki dosyaları içerir; CI yeşil olmadan merge edilmez.

## 8. Durum

- [x] 13 bölüm / 53 sahne anlatımı + 26 quiz
- [x] 53 özgün canvas sahnesi (13 modül) + kapak animasyonu
- [x] 13 KaTeX derinleşme notu hazır, toplam 70.478 karakter (her biri 3 çözümlü örnek, sık yapılan hata, sahadan not, kapsam uyarısı)
- [x] 150 terimlik sözlük (kategori + bölüm filtresi, Türkçe karaktersiz arama)
- [x] 15 duraklı fotoğraflı tarihçe + 19 lisanslı Wikimedia Commons fotoğrafı
- [x] 53 sahne seslendirme (`yazgi-tts-1` male-01) + kelime zamanlamalı manifest (44:27)
- [x] 6 lab modülü + testleri + doğrulama kontrolleri
- [x] `course.json`, `hub/cover.webp` (1200×675, ≤120 KB)
- [x] Dokümantasyon: README, PLAN, SUNUM_METNI, KAYNAKCA, QA-RAPORU, 2 araştırma notu
- [x] İki görsel rötüş turu, cihaz kontrolleri, `docs/qa/` seti
- [ ] Commit, push, PR, yeşil CI ve squash merge (teslim adımı)
