# QA ve Rötüş Raporu — Sıfırdan Belirsizliğe

**Tarih:** 2026-12-24  
**Kapsam:** `courses/belirsizlik/` (13 bölüm, 52 sahne, 6 laboratuvar, 41:21 Türkçe nöral ses, 19 Wikimedia Commons arşiv fotoğrafı, 92.214 krk KaTeX derinleşme, 26 quiz, 150 sözlük terimi, 16 duraklı tarihçe)

---

## 1. Otomatik Doğrulama Özeti

| Kontrol | Komut | Sonuç |
|---|---|---|
| Sayısal & veri bütünlüğü doğrulaması | `npm run verify` | **59 / 59 geçti** (≥ 40 hedefi) |
| Uçtan uca Playwright smoke testleri | `npm test` | **61 / 61 geçti**, 0 konsol/sayfa hatası (≥ 50 hedefi) |
| Üretim Vite derlemesi | `npm run build` | **Yeşil** (`dist/` temiz, göreli `base: './'`) |
| Monorepo hub & alt-yol derlemesi | `node scripts/build-site.mjs --only=belirsizlik --skip-install` | **Yeşil** (`_site/courses/belirsizlik/` + `courses.generated.js` + `assets/covers/belirsizlik.webp`) |
| Türkçe nöral ses sentezi | `yazgi-tts-1` (`male-01`) + Whisper | **52 / 52 sahne**, toplam **41:21** (2.481 sn), 96 kbps mono MP3 |
| Kapak küçük resmi (`hub/cover.webp`) | Playwright 1600×900 → PIL WebP | **1200×675**, **~53 KB** (≤ 120 KB) |

---

## 2. Rötüş Turu 1 — Matematiksel Doğruluk ve İçerik Denetimi
- **1B vs. 2B vs. 3B Ki-Kare ($\chi^2$) sabitleri:** 1B (`68,27 / 95,45 / 99,73%`), 2B (`39,35 / 86,47 / 98,89%`, %99,73 için `3,439σ`), 3B (`19,87 / 73,85 / 97,07%`) değerleri `verify-numbers.mjs` ile doğrulandı.
- **2B metrik katsayıları:** `CEP50 = 1,1774σ`, `DRMS = 1,4142σ`, `R95 = 2,4477σ`, `2DRMS = 2,8284σ` ve eğik kovaryans özdeğer/dönme açısı (`40 m, 30 m, ρ=0,6 → 45,28 m / 21,20 m, φ=32,04°`) doğrulandı.
- **RSS & Ortak Hata İptali:** Toplamda `+2ρσ₁σ₂`, farkta `−2ρσ₁σ₂` işaretleri hem `ch04` hem `lab-rss` hem `lab-handover` içinde bağımsız doğrulandı.
- **Açısal / AESA / INS / Veri Yaşı / Wilson:** `1 mrad = 1 m/km`, `1° = 17,4533 mrad`, `AESA 60° = 2× hüzme`, `4/3 radyo ufku = 4,12(√h₁+√h₂)`, `½b_a t²`, `½aτ²`, `√2 σ_p / Δt`, `Kalman 1B P⁺`, `Wilson %95 (20/20 → alt sınır %83,9)` kontrol edildi.
- **TTS Telaffuz Denetimi:** `--dry-run` ile 52 sahnenin tamamı normalizasyondan geçirildi; `sigma x`, `Wilson`, `Schuler`, `mrad`, `mdeg`, `AESA`, `DRMS`, `CEP`, `TİD`, `SNR` okunuşları `BELIRSIZLIK_PRONUNCIATIONS` sözlüğüne işlenerek şüpheli kalıntı sayısı sıfırlandı.
- **Derleme Sözdizimi Düzeltmesi:** `src/chapters/ch06.js` içinde `-((uu - 0.5) * 9) ** 2` üs önceliği paranteze alınarak (`-(((uu - 0.5) * 9) ** 2)`) Rolldown/Vite derlemesi temizlendi.

---

## 3. Rötüş Turu 2 — Görsel QA (52 Sahne, 6 Lab, UI, Mobil & Tablet)
`npm run qa:shots -- --all --ui --labs` ile alınan tüm kareler ve 2 kontak sayfası (`contact-sheet-1.jpg`, `contact-sheet-2.jpg`) gözle incelendi:

| # | Konum | Bulgu (Tur 1 Çekimi) | Uygulanan Düzeltme | Doğrulama (Tur 2) |
|---|---|---|---|---|
| 1 | `ch00-s3` | `40 GÜNLÜK GÜRÜLTÜLÜ GÖZLEM (PİAZZİ)` etiketi, yörünge üst noktasındaki `CERES` etiketiyle çakışıyordu. | Etiket sol alt yörünge boşluğuna `(555, 492)` taşındı. | Temiz, sıfır çakışma ✓ |
| 2 | `ch00-s4` | 1. basamak kartı (`y=590..738`) alt özet bandı (`y=678`) üzerine biniyordu. | 6 basamak yukarı çekildi (`sy = 500 - i*56`, `sh = 140`). | Alt bantla 44 px net boşluk ✓ |
| 3 | `ch06-s2` | Yüksek tarama açısında AESA hüzmesi üst telemetri satırına yaklaşıyor; sağ grafikte `60°` tick'i eksen etiketine değiyordu. | Anten merkezi `ay=542`, `beamLen=318` yapıldı; eksen etiketi tick'lerin altına ortalandı. | Hüzme ve grafik ekseni temiz ✓ |
| 4 | `ch09-s3` | Negatif marj kartındaki 3σ elipsi alt `P_lock` yazısına yaklaşıyordu. | Ölçek `42 → 36`, merkez `gy+224` yapılarak nefes alanı artırıldı. | Dengeli kompozisyon ✓ |
| 5 | `ch11-s4` | Tuzak satırlarında kırmızı metin ile yeşil ok arası dardı. | Ok `x=672`, doğru metin `x=742` ve `maxWidth` eklendi. | Tüm satırlar net ve ferah ✓ |
| 6 | `lab-covariance` | Üst lejantta `-- CEP (%50)` etiketi `+Y (m)` eksen etiketiyle çakışıyordu. | 4 lejant etiketi sol alt banda (`y=484`) taşındı. | Eksen ve lejant tamamen ayrık ✓ |
| 7 | `lab-rss` | Mini grafikte `ρ` eksen etiketi `+1` tick'ine; `Bileşke` yazısı dikey vektöre değiyordu. | Grafik üst başlığı eklendi (`ρ ∈ [−1, +1]`), `Bileşke` sola kaydırıldı. | Okunaklı ve temiz ✓ |
| 8 | `lab-crossrange` | `0° Boresight` etiketi sol panel sağ kenarına yaklaşıyordu. | Boresight hattı `490 → 422 px` kısaltıldı. | Panel içinde güvenli marj ✓ |
| 9 | `lab-handover` | Alt sağ `P_lock` grafiğinde `P_lock` ve `R_kalan (km)` eksen etiketleri `%100` / `18 km` tick'leriyle çakışıyordu. | Tekrarlı eksen etiketleri kaldırılıp başlığa taşındı, tick birimleri eklendi. | Sıfır çakışma ✓ |

---

## 4. Cihaz, Erişilebilirlik ve Dinamizm Kontrolleri
- **Mobil dikey (390×844):** Kapak ve sinemada yatay taşma yok (`scrollWidth <= innerWidth`); altyazı bandı sahne çerçevesinin altında ayrık durur, kontrol çubuğuna binmez.
- **Tablet dikey (768×1024):** Kapak, sinema ve altyazı yerleşimi taşmasız ve yüksek kontrastlı.
- **Dinamizm:** Tüm 52 sahne ve kapak `t` / `clock` ile sürekli hareketli; `prefers-reduced-motion` destekli; `tests/smoke.mjs` §11'de iki farklı zaman karesinin piksel farkı otomatik doğrulanır.
- **Fotoğraf entegrasyonu:** 19 Wikimedia Commons fotoğrafı (`PD / CC0 / CC BY / CC BY-SA`, ≤ 1100 px, ≤ 169 KB) 9 ayrı bölümde (`ch00`, `ch01`, `ch02`, `ch05`, `ch06`, `ch07`, `ch08`, `ch10`, `ch12`) sahne içinde ve 15 tarihçe durağında kullanıldı.
