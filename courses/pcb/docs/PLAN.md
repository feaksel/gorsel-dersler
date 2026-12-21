# PLAN — Sıfırdan PCB'ye: Şemadan Üretime

## 1. Hedef Kitle ve Amaç

- **Birincil kitle:** Elektrik-elektronik mühendisliği öğrencileri, gömülü sistem geliştiricileri, PCB tasarımına yeni başlayan donanım mühendisleri ve teknik meraklılar.
- **Ön koşul:** Temel devre bilgisi (direnç/kondansatör/Ohm yasası); PCB üretim deneyimi aranmaz.
- **Amaç:** Bir şemadan fabrikadan çıkmış karta giden zinciri sesli, animasyonlu ve etkileşimli Türkçe içerikle öğretmek:
  1. Katman yığını ve malzeme seçimini empedans ve üretim gereksinimlerine göre yapmak
  2. Mikroşerit/stripline ve diferansiyel çift empedanslarını hesaplamak
  3. Dönüş akımı yolları, split plane ve via geçişlerinin gürültü etkisini görmek
  4. PDN ve decoupling tasarımıyla güç bütünlüğünü sağlamak
  5. DFM kuralları, üretim çıktıları ve güvenli bring-up sırasını uygulamak

## 2. Ürün Kapsamı

| Özellik | Hedef | Gerçekleşen |
|---|---|---|
| Bölüm | 13 | 13 (00–12) |
| Sahne | 48–60 | 54 |
| Sesli anlatım | 40–55 dk Türkçe nöral + kelime zamanlamalı altyazı | 44:03 (2643,02 s), `yazgi-tts-1`, `yazgi:male-01`, 54 MP3 + `manifest.json` |
| Laboratuvar | 6 etkileşimli | 6 (stackup, impedance, returnpath, pdn, drc, bringup) |
| Derinleşme | ≥ 62 bin karakter, bölüm başına ≥ 3 çözümlü örnek + sık hata + sahadan not | 123.643 karakter, 13 dosya, KaTeX formülleri |
| Mini test | ≥ 24 açıklamalı soru | 26 soru (bölüm başına 2, 4 seçenek, açıklama) |
| Sözlük | ≥ 150 terim | 159 terim, Türkçe karakter duyarsız arama, bölüm filtresi |
| Tarihçe | 14–18 durak, ≥ 10 gerçek fotoğraf | 16 durak, 16 fotoğraf |
| Gerçek fotoğraf | ≥ 14 Wikimedia (PD/CC0/CC BY/CC BY-SA) | 23 fotoğraf + lisans tablosu |
| Ek ansiklopedi sekmesi | Önerilen | "Kontrol Listesi" (4 bölüm × ≥ 6 madde) |
| Görsel QA | Kapak + 54 sahne %62 + UI + 6 lab + mobil/tablet | 105 dosya `docs/qa/` (~34 MB), 2 rötüş turu |
| Doğrulama | ≥ 40 kontrol | 143 kontrol (`npm run verify`) |
| Smoke test | ≥ 50 Playwright kontrolü | 119 kontrol (`npm test`) |
| Cihaz QA | 390×844 ve 768×1024 | 90 kontrol (`npm run qa:devices`) |

## 3. Bölüm Haritası

| # | Bölüm | Sahne | Ses | Lab | Ana odak |
|---|---|---|---:|---|---|
| 00 | Kartın Anatomisi | 3 | 02:28 | — | Katmanlar, iz/via/pad, milimetre–mikron–mil |
| 01 | Şemadan Netlist'e | 4 | 03:12 | — | Sembol, hiyerarşi, net, ERC, BOM |
| 02 | Katman Yığını ve Malzemeler | 5 | 03:56 | Stackup Kurucu | FR-4, prepreg/core, 2/4/6 katman, Dk/Df, kalınlık |
| 03 | Empedans Kontrollü Yollar | 5 | 04:26 | 50 Ω Mikroşerit & Diferansiyel | Mikroşerit, stripline, 50 Ω, 90/100 Ω diferansiyel, tolerans |
| 04 | Dönüş Yolları ve Toprak | 4 | 03:03 | Dönüş Yolu & Via | Dönüş akımı, split plane, via, stitching, ground loop |
| 05 | Güç Bütünlüğü | 4 | 03:19 | Decoupling & PDN Seçici | PDN, decoupling, ferrit, LDO, hedef empedans |
| 06 | Diferansiyel Çiftler ve Yüksek Hız | 5 | 03:55 | — | Diferansiyel/ortak mod, uzunluk eşleme, skew, stub, sonlandırma, eye |
| 07 | Yerleşim ve Yönlendirme | 4 | 03:24 | — | Yerleşim sırası, katman ataması, net sınıfları, uzunluk ayarı |
| 08 | Isı ve Güç Elektroniği Yerleşimi | 4 | 03:17 | — | Termal direnç, termal via, creepage/clearance, snubber |
| 09 | DFM, DFA ve Üretim Çıktıları | 4 | 03:18 | DRC/DFM Kural Denetçisi | DRC/DFM, panel, Gerber/ODB++/IPC-2581, BOM/CPL |
| 10 | EMC ve Sinyal Temizliği | 4 | 03:16 | — | Kenar yayılımı, filtre/ferrit, ekranlama, ESD |
| 11 | Bring-up ve Test | 4 | 03:12 | Bring-up Test Sırası | İlk enerji, akım sınırı, test noktaları, arıza kaydı |
| 12 | Vaka: Bir Kartın Doğuşu | 4 | 03:16 | — | Gereksinim → stackup → yerleşim → üretim/bring-up uçtan uca |

## 4. Laboratuvarlar

Tüm laboratuvarlar saf hesaplama fonksiyonlarını (`computeStackup`, `computeImpedance`, `computeReturnPath`, `computePdn`, `evaluateDrc`, `simulateBringup`) dışa açar; `scripts/verify-numbers.mjs` aynı fonksiyonları çağırarak sahne/lab/doğrulama tutarlılığını garanti eder.

1. **Stackup Kurucu:** 2/4/6 katman, 1/2 oz bakır, prepreg/core kalınlığı, Dk (4,0–4,8); toplam kalınlık 1,60 mm ± %10 hedefi, 50 Ω mikroşerit genişliği, 4/6 katmanda stripline karşılaştırması.
2. **50 Ω Mikroşerit & Diferansiyel:** tek uçlu/diferansiyel mod; h, t, εr, w, s; Z₀, εeff, t_pd, Zdiff; 50/90/100/85 Ω hedefleri; canlı kesit, empedans–genişlik eğrisi, hedef sapması.
3. **Dönüş Yolu & Via:** dönüş viası aç/kapa, split plane, d ve di/dt; çevrim alanı, L, V = L·di/dt, risk; iyi/şu anki/en kötü senaryo karşılaştırması.
4. **Decoupling & PDN Seçici:** V, ripple %, ΔI, bank (100 nF / +1 µF / +10 µF / +47 µF), 100 nF ESR/ESL; Z_hedef, |Z| @ 1/10/100 MHz, SRF, |Z(f)| grafiği, yerleşim önerisi.
5. **DRC/DFM Kural Denetçisi:** 7 kural noktası (iz genişliği, iki boşluk, iki halka, silkscreen-ped, asit tuzağı); kural eşikleri (0,10–0,25 mm) ayarlanabilir; düzeltmeler tek tek veya toplu uygulanır.
6. **Bring-up Test Sırası:** gözle muayene → enerjisiz direnç → akım sınırlı ilk enerji → raylar ve saat doğrulaması; kısa devre arıza senaryosu (CC modu, 0,25 A sınırı); osiloskop dalga formları.

## 5. İçerik ve Üretim Hattı

1. **Veri:** Bölüm anlatıları/sahneler/quiz `src/data/chapters/ch00–12.js`, derinleşme `src/data/deep/ch00–12.js`, sözlük/tarihçe/kontrol listesi/lab meta ayrı dosyalarda.
2. **Sahneler:** Her bölümün `src/chapters/chXX.js` dosyası 1600×900 mantıksal tuvalde özel çizim yapar; ortak `src/engine/em.js`, `pcb.js`, `draw.js`, `stage.js`, `captions.js` kullanılır.
3. **Anlatı:** `npm run audio:extract` → `script/narration.json` (54 sahne); `scripts/generate_audio.py` telaffuz sözlüğü + `yazgi-tts-1` + ffmpeg (-16 LUFS) + faster-whisper kelime zamanlaması → `public/audio/*.mp3` + `manifest.json`. Üretim global kilit (`scripts/tts-lock.mjs`) ile yapıldı.
4. **Görseller:** `scripts/fetch_images.py` Wikimedia Commons API'den 23 fotoğrafı indirdi, WebP'ye (≤1400 px, ≤180 KB) dönüştürdü ve `_downloads.json` lisans metadata'sını yazdı.
5. **Ansiklopedi:** 5 sekme: Derinleşme (KaTeX), Mini Test, Sözlük (arama/filtre), Tarihçe (fotoğraflı 16 durak), Kontrol Listesi (4 bölüm, işaretlenebilir).
6. **Kapak:** `src/engine/cover.js` izometrik 4 katmanlı yığın + sinyal nehri; 1600×900 ekran görüntüsünden 1200×675 WebP (≈52 KB).
7. **Hub:** `course.json` alanları brief'e uygun; `node scripts/build-site.mjs --only=pcb --skip-install` doğrulaması.

## 6. Riskler ve Azaltmalar

| Risk | Etki | Azaltma |
|---|---|---|
| Yaklaşık empedans formüllerinin kesin sanılması | Yanlış tasarım beklentisi | Her formülde geçerlilik aralığı, Hammerstad çapraz kontrolü, "üretici stackup/kuplon ölçümü esastır" uyarısı; `verify-numbers` ve `KAYNAKCA` |
| Standart değerlerin sürüm/içerik farkı | Yanlış standart iddiası | IEC/IEC ve IPC numaraları sürüm yılıyla anıldı; tablo değerleri "örnek" olarak etiketlendi; araştırma notlarında kaynak URL'leri |
| TTS üretimi uzun sürer, global kilit paylaşılır | Zaman kaybı / çakışma | Ses bir kez üretildi (54/54); metin değişmedikçe yeniden üretim yok; `tts-lock.mjs` zorlanmadı |
| 54 sahnede metin taşması/çakışma | Görsel kalite | Tüm sahnelerde %62 karesi + kontak sayfaları; iki rötüş turu; `docs/QA-RAPORU.md` tablosu |
| Mobilde lab tuvalinin okunamaz küçülmesi | Kullanılabilirlik | ≤1024 px'te 920×374 px yatay kaydırılabilir tuval + ipucu; 90 cihaz kontrolü |
| Sabit port çakışması (paralel thread'ler) | Test/QA kararsızlığı | QA ve smoke betikleri `net.createServer().listen(0)` ile boş port bulur, preview'ı iş bitince kapatır |
| Fotoğraf lisansı hatası | Telif riski | Yalnızca PD/CC0/CC BY/CC BY-SA; `_downloads.json` + `KAYNAKCA.md` tablosu; atıf eşleşmesi düzeltildi |
| Hub/kök dosyalarına yanlış dokunuş | Monorepo kirliliği | Yalnızca `courses/pcb/**` değiştirildi; PR diff denetimi |
| Büyük QA klasörü | Repo boyutu | 105 dosya ~34 MB; `.gitignore` seçici istisnalarla QA kanıtlarını izler |

## 7. Kalite Kapıları

- [x] `npm run verify` ≥ 40 kontrol (143/143)
- [x] `npm test` ≥ 50 Playwright kontrolü (119/119), sıfır konsol hatası
- [x] `npm run qa:devices` (90/90): 390×844 ve 768×1024 taşma yok, altyazı sahneye binmiyor, lab tuvali okunaklı + kaydırılabilir
- [x] `npm run qa:shots -- --all --ui --labs`: 54 sahne + kapak + UI + 6 lab, konsol hatası yok
- [x] `npm run build` temiz
- [x] `node scripts/build-site.mjs --only=pcb --skip-install` (worktree kökünden) hub kaydı doğrulandı
- [x] `course.json` metrics gerçek değerlerle uyumlu (13/54/2643 s/6/26/159)
- [x] 6 lab etkileşimli, "İlgili bölümü aç" ve kapanış çalışıyor
- [x] 23 fotoğraf, lisans tablosu ve atıflar; 16 durak; ≥6 bölümde sahnede fotoğraf
- [x] Derinleşme 123.643 karakter; her bölümde ≥3 çözümlü örnek + sık yapılan hata + sahadan not
- [x] `hub/cover.webp` 1200×675, 52 KB (≤120 KB)
- [x] 2 görsel rötüş turu + doğruluk rötüşü `docs/QA-RAPORU.md`'de

## 8. Durum

- **İçerik:** tamamlandı (13 bölüm, 54 sahne, 6 lab, 159 terim, 26 soru, 16 durak, 23 fotoğraf, 123,6k karakter derinleşme, kontrol listesi).
- **Ses:** tamamlandı (54 MP3 + manifest, 44:03, `yazgi-tts-1`).
- **Görsel/cihaz QA:** tamamlandı; 2 rötüş turu; tüm kapılar yeşil.
- **Teslim:** commit + push + PR + CI yeşili + squash-merge adımları teslim akışında uygulanır; yayın adresi `https://feaksel.github.io/gorsel-dersler/courses/pcb/`.
