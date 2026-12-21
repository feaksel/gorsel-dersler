# Sıfırdan Güce — Anahtardan Şebekeye

**Güç Elektroniği · 13 bölüm · 54 sahne · 45:52 sesli anlatım · 6 laboratuvar · 26 soru · 158 terim**

Bir MOSFET'in anahtarlamasından şebekeye bağlı invertere: buck/boost, izoleli topolojiler, PWM kontrolü, harmonikler, çok seviyeli inverterler, motor sürücüleri ve SiC/GaN çağı. Tüm ders, canvas üzerinde çizilen özgün osiloskop sahneleri, Türkçe nöral seslendirme, kelime bazlı karaoke altyazı, KaTeX'li derinleşme notları ve gerçek hesaplama yapan 6 interaktif laboratuvardan oluşur.

![Kapak](docs/qa/cover.jpg)

## Hızlı Başlangıç

```powershell
cd courses/guc
npm install
npm run dev        # geliştirme sunucusu (vite)
npm run build      # dist/ üretir
npm run verify     # 196 sayısal/metin kontrolü
npm test           # 137 Playwright uçtan uca kontrolü
npm run qa:shots -- --all --ui --labs --mobile   # docs/qa/ kareleri
npm run audio:extract   # script/narration.json üretir
```

Ses üretimi (global GPU kilidiyle, başka thread'lerle paylaşımlı):

```powershell
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
```

Yerel hub derlemesi (worktree kökünden): `node scripts/build-site.mjs --only=guc --skip-install` → `_site/courses/guc/`.
Yayın adresi: `https://feaksel.github.io/gorsel-dersler/courses/guc/`

## Ekran Görüntüleri

| Sinema (Bölüm 04 · sahnede gerçek fotoğraf) | Ansiklopedi · Derinleşme (KaTeX) |
|---|---|
| ![Sinema](docs/qa/ui-cinema.jpg) | ![Derinleşme](docs/qa/ui-ency-deep.jpg) |

| Lab 01 · Buck/Boost Dalga Formu | Lab 05 · FOC Vektör Kontrol |
|---|---|
| ![Buck/Boost Lab](docs/qa/lab-buckboost.jpg) | ![FOC Lab](docs/qa/lab-foc.jpg) |

| Lab 02 · PWM Harmonik & Kayıp | Lab 03 · Çok Seviyeli CHB Sentezi |
|---|---|
| ![PWM Lab](docs/qa/lab-pwm.jpg) | ![CHB Lab](docs/qa/lab-chb.jpg) |

| Lab 04 · Kayıp & Verim Bütçesi | Lab 06 · Şebeke Bağlantılı Inverter & PLL |
|---|---|
| ![Kayıp Lab](docs/qa/lab-loss.jpg) | ![Şebeke Lab](docs/qa/lab-grid.jpg) |

Mobil kapak ve tüm 54 sahne karesi: `docs/qa/qa-mobile-cover.jpg`, `docs/qa/ch00-s1.jpg` … `docs/qa/ch12-s4.jpg`.

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Lab | Odak |
|---|---|--:|--:|---|---|
| 00 | Güç Elektroniğine Giriş | 3 | 02:35 | — | Neden anahtarlamalı? Dönüşüm haritası ve dört yapı taşı |
| 01 | Yarı İletken Anahtarlar | 5 | 03:58 | PWM Harmonik & Kayıp | Diyot, MOSFET, IGBT/tristör, SiC/GaN, sürme |
| 02 | Doğrultucular ve Güç Faktörü | 4 | 03:23 | — | Yarım/tam dalga, köprü + kapasitör, PF/THD, PFC |
| 03 | Buck, Boost, Buck-Boost | 5 | 04:03 | Buck/Boost Dalga Formu | Volt-saniye dengesi, dört oran, CCM/DCM, senkron doğrultma |
| 04 | İzoleli Topolojiler | 4 | 03:29 | — | Flyback, forward, push-pull, LLC rezonans, yalıtım |
| 05 | PWM, Kontrol ve Döngü | 4 | 03:23 | PWM Harmonik & Kayıp | PWM, gerilim/akım modu, Tip III, ölü zaman, dijital gecikme |
| 06 | Manyetikler ve Termal | 4 | 03:28 | Kayıp & Verim Bütçesi | Endüktör doygunluğu, transformatör/Steinmetz, deri etkisi, ısı |
| 07 | Harmonikler ve Çok Seviyeli İnverterler | 5 | 04:21 | Çok Seviyeli CHB Sentezi | THD, NPC, CHB basamak sentezi, MMC |
| 08 | AC Motor Sürücüleri ve FOC | 4 | 03:15 | FOC Vektör Kontrol | DC/AC motor, V/f, alan zayıflatma, Clarke/Park, FOC |
| 09 | Şebeke Bağlantılı İnverterler | 4 | 03:26 | Şebeke Bağlantılı Inverter & PLL | SRF-PLL, P/Q, LCL, ada modu, depolama |
| 10 | DC-DC Dönüştürücü Tasarımı | 4 | 03:36 | Buck/Boost Dalga Formu | 48 V → 12 V / 10 A: endüktör, snubber, geri besleme, Bode |
| 11 | EMC, Koruma ve Güvenilirlik | 4 | 03:24 | — | dv/dt, EMI filtre/topraklama, koruma, arıza modları |
| 12 | Gücün Geleceği | 4 | 03:31 | — | SiC/GaN, kablosuz güç, EV/V2G, veri merkezi/HVDC/uzay |

## Ansiklopedi Sekmeleri

- **Bölümler:** 13 bölüm, tamamlanma durumu, quiz skoru ve süreler; kapaktan "Bölümlere Göz At" veya `B` kısayolu.
- **Mini Test:** 26 açıklamalı çoktan seçmeli soru; skor ve yanıtlar `localStorage` (`gorsel-dersler-guc-v1`) içinde saklanır.
- **Sözlük:** 158 terim; Türkçe/İngilizce, bölüm ve kategori etiketli; Türkçe karakterden bağımsız arama.
- **Tarihçe:** 1800 → 2026, 16 duraklı görselli zaman tüneli; tamamı Wikimedia Commons fotoğrafı ve atıflı.
- **Topolojiler:** Lineer regülatörden MMC'ye 12 topolojinin güç, verim, yoğunluk, uygulama ve seçim ölçütü tablosu.
- **Derinleşme:** 13 bölüm için KaTeX'li HTML notlar (toplam 124.824 karakter; her bölümde en az 3 çözümlü örnek, "Sık yapılan hata" ve "Sahadan not" kutuları).

## 6 Laboratuvar

1. **Buck/Boost Dalga Formu Laboratuvarı** — buck/boost/buck-boost; CCM/DCM sınırı, $M(D)$, endüktör dalgası, çıkış dalgalanması; $V_{in}$, $D$, $L$, $R$, $C$, $f_{sw}$ (100/200/500 kHz).
2. **PWM Harmonik & Kayıp Laboratuvarı** — PWM üretimi, gerçek FFT ile harmonik spektrumu ve THD; Si/SiC/IGBT cihaz seçimi, $f_{sw}$, $D$, sıcaklık; iletim, anahtarlama, kapı kayıpları ve verim.
3. **Çok Seviyeli CHB İnverter Sentezi** — 1–4 hücre → 3/5/7/9 seviye; NLC anahtarlama açıları, dalga formu, FFT, THD ve anahtar sayısı.
4. **Kayıp & Verim Bütçesi Laboratuvarı** — MOSFET/IGBT/SiC; sıcaklığa bağlı $R_{DS(on)}$ ve termal iterasyon; $T_j$, izin verilen $R_\theta$, verim eğrisi.
5. **FOC Vektör Kontrol Tezgâhı** — diferansiyel motor modeli, PI hız ve akım halkaları, Clarke/Park, tork, alan zayıflatma, gerilim/akım sınırları.
6. **Şebeke Bağlantılı Inverter & PLL Laboratuvarı** — SRF-PLL kilitlenmesi, $P/Q$ komutları, akım sınırı dairesi, LCL THD kestirimi.

Her laboratuvar gerçek formüllerle canlı hesaplama yapar ve "İlgili bölümü aç" düğmesiyle bağlı bölüme döner.

## Teknik Yapı

```
courses/guc/
├─ index.html, src/main.js, src/styles.css   uygulama kabuğu, durum makinesi, oynatıcı, çekmeceler
├─ src/engine/         draw.js, power.js, cover.js, stage.js, captions.js
├─ src/chapters/       ch00.js … ch12.js (54 özgün canvas sahnesi)
├─ src/labs/           buckboost.js, pwm.js, chb.js, loss.js, foc.js, grid.js + common.js
├─ src/data/           chapters/, deep/, chapters.js, labs.js, glossary.js, timeline.js
├─ public/audio/       54 MP3 + manifest.json (kelime zamanlamaları)
├─ public/img/history/ 21 WebP arşiv fotoğrafı + _downloads.json (lisans/atıf)
├─ scripts/            extract-narration, generate_audio.py, fetch_images.py, verify-numbers, qa-screenshots, check-content
├─ tests/smoke.mjs     Playwright uçtan uca testler
├─ docs/               PLAN, SUNUM_METNI, KAYNAKCA, QA-RAPORU, arastirma/, qa/, README
├─ course.json         hub kaydı
└─ hub/cover.webp      1200×675 kapak (48 KB)
```

## Kalite Özeti

| Kontrol | Sonuç |
|---|---|
| `npm run verify` | **196/196** (183 sayısal/veri + 13 metin koruması) |
| `npm test` | **137/137** Playwright kontrolü, 0 konsol hatası |
| `npm run build` | Başarılı (Vite, `base: './'`, göreli varlık yolları) |
| `npm run qa:shots -- --all --ui --labs --mobile` | 72 kare (`docs/qa/`), 0 konsol hatası, mobil/tablet taşma yok |
| Hub derlemesi | `node scripts/build-site.mjs --only=guc --skip-install` → `_site/courses/guc/` |
| Alt yol testi | `_site/courses/guc/` altından 54 manifest, ses (HTTP 200), 16/16 tarihçe görseli, lab, 0 hata |
| İçerik | 13 bölüm · 54 sahne · 45:52 ses · 6 lab · 26 soru · 158 terim · 16 durak · 21 fotoğraf (7 bölümde sahne içi) · 124.824 karakter derinleşme |

Ayrıntılı rötüş kayıtları: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) · Plan: [`docs/PLAN.md`](docs/PLAN.md) · Kaynaklar ve lisanslar: [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) · Tüm anlatım metinleri: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

## Klavye Kısayolları

`Boşluk` oynat/duraklat · `←/→` ±5 sn · `Shift+←/→` önceki/sonraki sahne · `N` sonraki sahne · `B` bölümler · `D` derinleşme (ansiklopedi) · `L` laboratuvarlar · `C` altyazı · `M` ses · `S` hız · `F` tam ekran · `Esc` çekmece/lab kapat.

## Lisans ve Atıf

Kod ve özgün içerik bu depo kapsamındadır. Wikimedia Commons'tan alınan fotoğraflar kendi lisanslarına tabidir (Public domain, CC0, CC BY, CC BY-SA); dosya bazında yazar, lisans ve bağlantı bilgisi [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) ve `public/img/history/_downloads.json` içinde yer alır. Eğitim amaçlı içerik olup yüksek gerilimli güç elektroniği donanımı üzerinde çalışırken yetkili personel, izole ölçüm ve yerel güvenlik kuralları geçerlidir.
