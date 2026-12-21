# PLAN — Sıfırdan Uyduya: Yörüngeden Yer İstasyonuna

> **Klasör / id:** `courses/uydu` · **Sıra:** 17 · **İz:** `haberlesme` · **İkon:** `orbit`
> **Vurgu renkleri:** `#6c8cff` / `#5ad7e8` · **Rozet:** `SESLİ SUNUM` · **Ses:** var

## 1. Hedef kitle ve amaç

Elektrik–elektronik, haberleşme veya bilgisayar mühendisliği lisans öğrencileri; uydu sistemlerine yeni başlayan mühendisler ve teknoloji meraklıları. Ders, bir cismi yörüngeye koymaktan yer istasyonunda sinyali çözmeye kadar **uydunun tüm zincirini** kavramsal anlatı + gerçek sayısal formüller + etkileşimli laboratuvarlarla öğretir. Ön koşul: lise düzeyi fizik ve logaritma; ileri matematik gerektiren kısımlar KaTeX derinleşme notlarında ayrıca çözülür.

**Öğrenme çıktıları**
1. Kepler yasaları ve yörünge mekaniğiyle irtifa, hız ve periyodu hesaplamak.
2. Uzay ortamını ve uydu alt sistemlerini (güç, AOCS, termal, C&DH) tanımak.
3. Uydu link bütçesini, modülasyon/kodlamayı ve yer istasyonu antenlerini analiz etmek.
4. TT&C, geçiş tahmini, TLE/SGP4 ve Doppler takibini uygulamak.
5. GNSS konumlama, CubeSat tasarımı ve derin uzay haberleşmesini kavramak.

## 2. Bölüm haritası (13 bölüm · 55 sahne)

| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Uydu Neden Düşmez? | 3 | — | Yörünge hızı, merkezcil kuvvet, tarihçe başlangıcı |
| 01 | Yörünge Mekaniği | 5 | Yörünge & Kepler | Kepler yasaları, enerji, hız, periyot, yörünge tipleri, Hohmann |
| 02 | Fırlatma ve Yerleştirme | 4 | — | Roket denklemi, fırlatma penceresi, fairing, ayrılma |
| 03 | Uzay Ortamı | 4 | — | Vakum, ışıma dengesi, radyasyon kuşakları, atomik oksijen, enkaz |
| 04 | Uydu Mimarisi | 4 | CubeSat Güç Bütçesi | Platform/yük, güneş paneli + MPPT, AOCS, termal, C&DH |
| 05 | Uydu Haberleşmesi ve Link Bütçesi | 5 | Link Bütçesi & Yağmur | EIRP, G/T, Friis, FSPL, C/N₀, ITU-R P.838-3 yağmur modeli |
| 06 | Modülasyon ve Kodlama Uyduda | 4 | — | DVB-S2/S2X, LDPC+BCH, ACM, yayılı spektrum/CDMA |
| 07 | Yer İstasyonu ve Antenler | 5 | Geçiş Tahmini & Yer İzi | Parabol anten, LNB/BUC, G/T, RF zinciri, takip, SDR alıcı |
| 08 | TT&C ve Uçuş Yazılımı | 4 | — | Telemetri, telekomut, FDIR, uçuş yazılımı |
| 09 | Yörünge ve Geçiş Tahmini | 4 | Geçiş Tahmini & Yer İzi | TLE, SGP4, AOS/TCA/LOS, Doppler eğrisi, erişim penceresi |
| 10 | GNSS ve Konumlama | 4 | GNSS Trilaterasyon | Sözde menzil, trilaterasyon, kod/faz, DOP, hata kaynakları |
| 11 | CubeSat ve Yeni Uzay | 5 | CubeSat Güç Bütçesi | CDS 1U/3U/6U/12U standartları, bileşenler, P-POD, takımlar, maliyet |
| 12 | Derin Uzay ve Gelecek | 4 | — | Işık süresi, optik haberleşme, Hohmann, yerçekimi desteği, mega takımyıldızlar |

**Yörünge/etiket kuralları:** Tüm yörünge sahneleri ve lablar gerçek ölçekli çizilir (Dünya yarıçapı 6371 km, irtifalar aynı ölçekte); yer izi, gündüz/gece sınırlayıcısı ve etiketler canlıdır.

## 3. Laboratuvarlar (6)

1. **Yörünge & Kepler Simülatörü** (`orbit`) — irtifa, perijee irtifası ve eksantriklik; Newton yinelemeli Kepler denklemi; periyot, hız profil çubukları, kaçış hızı, özgül enerji; LEO/MEO/GEO/Molniya ön ayarları; gerçek ölçekli çizim.
2. **Geçiş Tahmini & Yer İzi** (`pass`) — TLE benzeri dairesel model, yer istasyonu enlem/boylamı, azimut/elevasyon, AOS/TCA/LOS, maksimum elevasyon, eğik menzil, yer izi ve görünürlük dairesi.
3. **Link Bütçesi & Yağmur Zayıflaması** (`linkbudget`) — FSPL, EIRP, G/T, 228,6 dB sabiti, C/N₀, C/N, marj, R_b, Eb/N₀; ITU-R P.838-3 katsayılarıyla yağmur zayıflaması (3 km yağmur katmanı); 4 senaryo, 6 MODCOD.
4. **Doppler Eğrisi & Alıcı** (`doppler`) — dairesel yörünge geçişinde gerçek radyal hız; f_D = −(v_r/c)·f_c; AOS–TCA–LOS eğrisi, taşıyıcı seçimi (UHF…Ka), CFO ön-düzeltmesi ve alıcı spektrumu.
5. **CubeSat Güç Bütçesi** (`cubesat`) — güneş paneli gücü P_sa = S₀·A·η·k_ill, yörünge periyodu ve tutulma oranı (beta açısına bağlı), enerji üretim/tüketim/marj, batarya ihtiyacı, iki yörüngelik şarj–deşarj eğrisi; 1U/3U/6U ön ayarları.
6. **GNSS Trilaterasyon & DOP** (`gnss`) — 4+ uydu sözde menzili, 3B ENU çerçevesinde Gauss–Newton çözümü, iyi/kötü uydu geometrisi, GDOP/PDOP/HDOP/VDOP/TDOP; gerçek 4×4 normal denklem tersi.

## 4. İçerik envanteri

- **Anlatım:** 55 sahne, ~5 750 kelime, hedef ~46 dk; `yazgi-tts-1` `male-01` nöral Türkçe erkek ses, kelime bazlı altyazı zamanlamaları (`manifest.json`), UHF/Ku/Ka gibi terimler için özel okunuş sözlüğü.
- **Ansiklopedi:** 5 sekme — Derinleşme (13 bölüm, KaTeX, ≥ 62 bin karakter; her bölümde 3 çözümlü örnek, 1 sık hata, 1 sahadan not), Mini Test (26 açıklamalı soru), Sözlük (180 terim, 13 kategori), Föy (yörünge tipleri / bantlar / DVB-S2X / anten rejimleri tabloları), Tarihçe (16 durak, 13 fotoğraflı).
- **Fotoğraflar:** Wikimedia Commons'tan 16 gerçek arşiv görseli (PD/CC0/CC BY/CC BY-SA), ≤ 1400 px WebP, lisans + atıf tablosu `docs/KAYNAKCA.md`; 7 bölümde sahne içi fotoğraf.
- **Görsel QA:** `docs/qa/` — kapak, 55 sahnenin %62 kareleri, UI sekmeleri, 6 lab, mobil/tablet cihaz görüntüleri ve kontak sayfaları.

## 5. Riskler ve azaltma

| Risk | Etki | Azaltma |
|---|---|---|
| Sayısal sürüklenme (birden fazla yerde yuvarlanmış sabit) | Yanlış fizik / tutarsız etiket | Tek kaynak `src/engine/orbit.js` + `p838.js`; `scripts/verify-numbers.mjs` 111 sayısal kontrol + 12 metin koruması |
| TTS okunuş hataları (kısaltmalar, semboller) | Yanlış telaffuz | `UYDU_PRONUNCIATIONS` sözlüğü ve `--dry-run` denetimi |
| Node/Canvas'ta gölge çizgi (polygon `closed` varsayılanı) | Grafikte yanıltıcı kiriş | Tüm açık eğrilerde `closed: false`; QA kontak sayfaları ve yakın kırpma incelemesi |
| Slider adım yuvarlaması varsayılanları kaydırır | Lab çıktısının beklenen değerden sapması | Log eşlemeli slider'larda ince adım (0.01) + smoke testleri |
| Sabit port / açık süreç | CI ve yerel çakışma | `qa-screenshots.mjs` ve `tests/smoke.mjs` boş port bulur, `preview` sürecini `taskkill /T /F` ile kapatır |
| Global TTS kilidi kuyruğu | Ses üretim gecikmesi | `scripts/tts-lock.mjs` ile kuyruk; kilit zorla açılmaz, üretim tamamlanmadan PR açılmaz |
| Fotoğraf lisansı | Telif ihlali | Yalnızca PD/CC0/CC BY/CC BY-SA; `_downloads.json` + `KAYNAKCA.md` tablosu ve doğrulama betiği |

## 6. Kalite kapıları

- `npm run verify` ≥ 40 kontrol (gerçekte 111 sayısal + 12 metin koruması) yeşil; ses manifesti 55 sahne, 40–55 dk, `yazgi-tts-1`/`male-01`.
- `npm test` ≥ 50 Playwright kontrolü (gerçekte ~120), sıfır konsol hatası, mobil/tablet taşması yok, altyazı videoya binmiyor.
- `npm run build` yeşil; kökte `node scripts/build-site.mjs --only=uydu --skip-install` yeşil; PR yalnızca `courses/uydu/` değiştirir.
- En az iki görsel rötüş turu (bulgu → düzeltme → doğrulama) ve cihaz turu; bulgular `docs/QA-RAPORU.md`'de.
- `course.json` build doğrulaması; `hub/cover.webp` 1200×675, ≤ 120 KB.

## 7. Durum

- [x] 13 bölüm verisi, 55 sahne anlatısı, 26 quiz, 180 sözlük terimi, 16 duraklı tarihçe, 5 sekmeli ansiklopedi
- [x] 55 sahne renderer'ı + 6 lab + gerçek ölçekli yörünge motoru + kapak animasyonu
- [x] 16 Wikimedia fotoğrafı indirildi, lisansları doğrulandı
- [x] `verify-numbers.mjs`, `smoke.mjs`, `qa-screenshots.mjs` (boş port + süreç temizliği)
- [x] İki görsel rötüş turu + cihaz turu; `docs/qa/` görüntüleri üretildi
- [x] `course.json`, `hub/cover.webp`, `docs/PLAN.md`, `docs/KAYNAKCA.md`, `docs/arastirma/01–02`, `docs/SUNUM_METNI.md`, `docs/QA-RAPORU.md`, `README.md`
- [x] Ses üretimi (`yazgi-tts-1`, `male-01`) ve manifest doğrulaması — 55/55 sahne, 2746,6 sn = 45:47, kelime zamanlamaları tamam
- [x] Son `verify` (118/118 + 12/12), `npm test` (120/120), `npm run build`, alt yol derlemesi (`_site/courses/uydu/` doğrulandı)
- [ ] PR ve merge (CI yeşili sonrası)
