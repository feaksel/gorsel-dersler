# SIFIRDAN ELEKTRONİĞE — Ürün ve Prodüksiyon Planı

> **Dirençten Yükseltece** · Analog elektroniğin temellerini sesli, animasyonlu ve etkileşimli bir Türkçe ansiklopediyle anlatmak.
> **Sürüm:** 1.0 · **Tarih:** 21 Aralık 2026 · **Klasör:** `courses/elektronik/` · **Hub sırası:** 5

---

## 1. Vizyon

Bir pilin iki ucundaki gerilimden başlayıp diyot, transistör, op-amp, filtre ve gürültü üzerinden breadboard'dan PCB'ye uzanan analog elektronik zincirini tek bir sinematik deneyimde anlatmak. Amaç konuyu popülerleştirip yüzeyselleştirmek değil; **mühendislik öğrencisinin sezgisini besleyen, matematiği doğru kullanan, her formülü sayısal örnekle çivileyen** bir görsel ders kitabı kurmaktır.

**Tek cümlelik hedef:** İzleyici, 46 dakikalık sesli sunumun sonunda bir devre şemasına baktığında akımın nereden aktığını, hangi elemanın neden orada olduğunu, kazancın ve bant genişliğinin nasıl hesaplandığını ve gerçek dünyada neyin ters gidebileceğini kendi kendine açıklayabilecek düzeyde anlar.

### Hedef kitle
- Elektrik-elektronik, mekatronik, bilgisayar mühendisliği lisans öğrencileri (1.–3. sınıf).
- Teknik lise / meslek yüksekokulu öğrencileri ve elektroniğe meraklı geliştiriciler.
- Arduino, gömülü sistemler ve donanım girişimciliğiyle uğraşıp analog temellerini düzenli olarak tekrar etmek isteyen profesyoneller.

### Pedagojik ilkeler
1. **Önce sezgi, sonra denklem, hemen ardından sayı.** Her kavram önce görsel bir benzetme/animasyonla (akan yük noktaları, dolan kondansatör, yükselen Q noktası) tanıtılır; ardından doğru bağıntı ve semboller verilir; sonunda çözümlü sayısal örnekle pekiştirilir.
2. **Devre şemaları gerçek sembollerle ve ölçekli çizilir.** Her sahnede akım yolları hareketli noktalarla akar, canlı okumalar anlık değer gösterir; etiketler kesilmez, çakışmaz.
3. **Yanlış fizik yasaktır.** Her sayısal iddia `scripts/verify-numbers.mjs` içindeki kontrollerden geçer; kaynaklar `docs/KAYNAKCA.md`'de listelenir.
4. **Görerek öğrenme laboratuvarla tamamlanır.** 6 laboratuvar gerçek formüllerle çalışır; kullanıcı bir kaydırıcıyı oynattığında devre, grafik ve sayısal okumalar eşzamanlı değişir.
5. **Erişilebilirlik ve sakinlik.** `prefers-reduced-motion` desteklenir, altyazılar kelime bazlıdır, klavyeyle tam gezinme vardır, mobil/tablette taşma olmaz.

---

## 2. Ürün Özeti

| Öğe | Değer |
|-----|-------|
| Bölüm | 13 (00–12) |
| Özgün canvas sahnesi | 54 (bölüm başına 4–5) |
| Sesli anlatım | 46:16 (2776,1 s) · `erkamk/yazgi-tts-1`, `yazgi:male-01` · 54 MP3 + kelime zamanlamalı `manifest.json` |
| İnteraktif laboratuvar | 6 (gerçek formül ve canlı canvas) |
| Ansiklopedi | 13 KaTeX derinleşme notu (98.876 karakter) · 26 açıklamalı soru · 174 terimlik sözlük · 16 duraklı tarihçe (14 fotoğraf) · Formül Föyü |
| Gerçek fotoğraf | 21 Wikimedia Commons görseli (WebP, ≤180 KB); 11'i sahnelerde, 14'ü tarihçede |
| Tema | Koyu laboratuvar zemini; accent `#ff8f6b` (mercan), accent2 `#ffd166` (amber) |
| Depolama anahtarı | `sifirdan-elektronik-v1` |

### Teknik mimari
- **Tek sayfa Vite uygulaması** (`index.html` + `src/main.js`): kapak → sinema tuvali → konsol → çekmeceler (Bölümler, Ansiklopedi) → laboratuvar katmanı.
- **Canvas motoru** (`src/engine/draw.js`, `stage.js`, `captions.js`, `cover.js`) ve derse özgü ortak çizim dili `src/engine/elec.js`: tel, akış noktaları, direnç, pil, kondansatör, indüktör, diyot, BJT, MOSFET, op-amp, toprak, osiloskop, Bode, breadboard, PCB izi, Kelvin şöntü.
- **13 bölüm veri dosyası** (`src/data/chapters/ch00–ch12.js`): sahne anlatıları, başlıklar, quiz; **13 çizici** (`src/chapters/ch00–ch12.js`): 54 sahne.
- **6 laboratuvar** (`src/labs/`): `circuit`, `rc`, `diode`, `transistor`, `opamp`, `filter`.
- **Ansiklopedi**: `src/data/deep/` (KaTeX HTML), `glossary.js`, `timeline.js`, `formulas.js`.
- **Varlıklar**: `public/audio/` (54 MP3 + manifest), `public/img/history/` (21 WebP + `_downloads.json`), `public/favicon.svg`.
- **Altyazı**: `manifest.json` kelime zamanlamaları → sahne içi karaoke vurgusu; CC aç/kapat.

---

## 3. Bölüm Haritası

| # | Bölüm | Etiket | Sahne | Ses | Laboratuvar | Ana odak |
|---|-------|--------|------:|-----|-------------|----------|
| 00 | Elektriğin ABC'si | TEMELLER | 4 | 3:05 | — | Yük, gerilim, akım, direnç, Ohm ve güç; multimetre |
| 01 | Devre Yasaları ve Ağ Teoremleri | DEVRE YASALARI | 4 | 3:06 | Devre Çözücü & Thevenin | KCL/KVL, seri-paralel, bölücü, Thevenin/Norton, süperpozisyon |
| 02 | Kapasitör ve İndüktör: Enerjinin Geçici Hâli | GEÇİCİ HAL | 4 | 3:17 | RC Zaman Sabiti Osiloskobu | Enerji deposu, RC/RL zaman sabitleri, empedans |
| 03 | Yarı İletkenin Doğuşu: Diyot | YARI İLETKEN | 4 | 3:20 | Diyot Doğrultucu Tezgâhı | PN eklem, I-V, doğrultma, zener ve LED |
| 04 | BJT: Akımla Kontrol | BJT | 4 | 3:12 | Transistör Karakteristik & Q Noktası | Yapı, β, bölgeler, Q noktası, sıcaklık |
| 05 | MOSFET: Gerilimle Kontrol | MOSFET | 4 | 3:33 | Transistör Karakteristik & Q Noktası | NMOS/PMOS, eşik, kare yasası, CMOS |
| 06 | Küçük Sinyal ve Yükselteçler | YÜKSELTEÇLER | 4 | 3:34 | — | Hibrit-π, kazanç, bant genişliği, kaskat, A/AB/B/D |
| 07 | Geri Besleme ve Kararlılık | GERİ BESLEME | 4 | 3:28 | Op-Amp Laboratuvarı | Negatif geri besleme, dört topoloji, faz marjı, Barkhausen |
| 08 | Op-Amp: Analogun İsviçre Çakısı | OP-AMP | 5 | 4:10 | Op-Amp Laboratuvarı | İdeal op-amp, eviren/evirmeyen, toplayıcı, integral, Schmitt |
| 09 | Filtreler ve Frekans Dünyası | FİLTRELER | 4 | 3:43 | Aktif Filtre Tasarımcısı | RC/LC, rezonans, Sallen-Key, Butterworth/Chebyshev, Bode |
| 10 | Gürültü, Bozulma ve Gerçek Dünya | GÜRÜLTÜ | 4 | 3:42 | — | Termal gürültü, SNR, THD/ENOB, CMRR/PSRR, toprak döngüsü |
| 11 | Güç Kaynağı ve Regülasyon | GÜÇ KAYNAĞI | 4 | 3:40 | — | Trafo, doğrultucu + kapasitör, 7805, LDO, buck/boost |
| 12 | PCB'ye Doğru: Breadboard'dan Ürüne | PCB & ÜRETİM | 5 | 4:26 | — | Breadboard, lehim, decoupling, PCB, termal, ölçüm, hata avı |
| **Toplam** | **13 bölüm** | | **54** | **46:16** | **6 lab** | |

Sahne dağılımı: 00–07 ve 09–11 bölümlerinde 4'er, 08 ve 12'de 5'er sahne. Brief'teki tabloya göre 00 ve 12 bölümlerine birer sahne eklendi (00: ölçüm/multimetre; 12: hata avı) ve toplam 54'e ulaşıldı. Anlatı metinleri 13 sahnede genişletilerek toplam süre 38,1 dakikadan 46:16'ya çıkarıldı.

### Sahnelerin fotoğraf kullanımı
- ch00-s1 Volta yığını (PD) · ch00-s4 ve ch11-s1 tezgâh güç kaynağı (CC0)
- ch02-s1 elektrolitik kondansatörler (CC BY-SA 3.0) · ch03-s2 Fleming valfi (PD)
- ch04-s1 Bardeen–Brattain–Shockley (PD) + ilk transistör replikası (PD) · ch06-s2 Tektronix 465 (CC BY 3.0)
- ch08-s1 μA741 (CC BY 3.0) · ch12-s1 breadboard (CC BY-SA 3.0) · ch12-s2 havya (CC BY-SA 3.0) · ch12-s4 PCB (CC BY-SA 3.0)

---

## 4. 6 Laboratuvar

| # | Lab | Ne yapar? | Gerçek formüller / çıktılar |
|---|-----|-----------|------------------------------|
| 1 | **Devre Çözücü & Thevenin** | Direnç ağı ve kaynak değerlerini değiştir; devre yeniden çizilir, düğüm gerilimleri, Thevenin eşdeğeri ve yük akımı canlı hesaplanır. | Gerilim bölücü + yükleme, $V_{th}$, $R_{th}$, $I_L=V_{th}/(R_{th}+R_L)$, $P_L$, $P_{max}=V_{th}^2/(4R_{th})$ |
| 2 | **RC Zaman Sabiti Osiloskobu** | R ve C'yi değiştir; şarj/deşarj eğrisi ve osiloskop imleçleri güncellenir. | $\tau=RC$, %63,2 / %99,3 süreleri, $v(t)=V_s(1-e^{-t/\tau})$, tepe akımı, $\tfrac12CV^2$ |
| 3 | **Diyot Doğrultucu Tezgâhı** | Yarım dalga / köprü ve kapasitör filtresi; çıkış gerilimi, ripple, diyot akımı, zener regülasyonu. | $V_p=\sqrt2V_{rms}-n_dV_D$, $V_{dc}\approx V_p/(1+1/(2R_Lf_rC))$, $V_r\approx V_{dc}/(R_Lf_rC)$, zener $I_{Rs}, I_Z, P_Z$ |
| 4 | **Transistör Karakteristik & Q Noktası** | BJT/MOSFET seçimi; çıkış karakteristik eğrileri, yük doğrusu, β ve sıcaklıkla Q kayması; ortak emetör kazancı. | $I_B=(V_{CC}-V_{BE})/R_B$, $I_C=\beta I_B$, $V_{CE}=V_{CC}-I_CR_C$, $g_m=I_C/V_T$, $A_v=-g_m(R_C\parallel R_L)$, MOSFET kare yasası ve kaynak dejenerasyonu |
| 5 | **Op-Amp Laboratuvarı** | Eviren, evirmeyen, toplayıcı ve integral topolojileri; kazanç, bant genişliği, doyum ve CMRR göstergesi. | $A_v=-R_f/R_{in}$, $A_v=1+R_f/R_g$, toplayıcı, $GBW$ sınırı, doyum kırpması, CMRR |
| 6 | **Aktif Filtre Tasarımcısı** | Alçak/yüksek geçiren Butterworth/Chebyshev; R-C seçimi, kesim frekansı, Q ve Bode eğrisi. | $f_0=1/(2\pi RC)$, $Q=1/(3-K)$, Butterworth/Chebyshev katsayıları, $|H(j\omega)|$ ve faz |

Her lab canvas üzerinde gerçek zamanlı çizer, "İlgili bölümü aç" düğmesiyle bağlı bölüme döner ve mobilde tek sütuna iner. Tüm varsayılan okumalar `tests/smoke.mjs` içindeki lab assert'leriyle doğrulanır.

---

## 5. Üretim Aşamaları ve Kalite Kapıları

| Kapı | Ölçüt | Araç | Durum |
|------|-------|------|-------|
| K1 — İskelet | Vite build temiz, kapak → sinema → çekmeceler → lab katmanı çalışıyor | `npm run build` | ✅ |
| K2 — İçerik | 13 bölüm, 54 sahne, 26 quiz, 174 terim, 16 tarihçe durağı, 13 derinleşme ≥65k karakter | `scripts/verify-numbers.mjs` | ✅ 173/173 sayısal + 14/14 metin koruması |
| K3 — Ses | 54 MP3, manifest tüm sahneler, 40–55 dk, kelime zamanlaması | `audio:extract`, `tts-lock` + `generate_audio.py`, smoke | ✅ 54/54, 46:16, hizalama tüm sahnelerde |
| K4 — Lablar | 6 lab açılır, kontroller çalışır, gerçek formül çıktısı verir, kapanır | `npm test` | ✅ 6/6 |
| K5 — Görsel rötüş | 54 sahne %62 karesi + kapak + UI + 6 lab + mobil/tablet gözle incelenir; bulgular düzeltilip yeniden çekilir | `npm run qa:shots -- --all --ui --labs` | ✅ 2 tur + doğrulama |
| K6 — Cihaz | 390×844 ve 768×1024: kapak, sahneler, çekmeceler, lablar, altyazı taşma/çakışma yok | smoke + QA görüntüleri | ✅ |
| K7 — Paketleme | `hub/cover.webp` 1200×675 ≤120 KB; `course.json` build doğrulaması; README + docs tamam | `node scripts/build-site.mjs --only=elektronik --skip-install` | ✅ |
| K8 — Teslim | Yalnız `courses/elektronik/` değişir; PR, CI yeşil, squash merge, canlı URL | git + `gh` | ⏳ teslim adımında |

---

## 6. Riskler ve Önlemler

| Risk | Etki | Önlem / gerçekleşme |
|------|------|----------------------|
| Formül veya sabit hatası (ör. PSU dalgalanması) | Güven kaybı, yanlış öğrenme | 173 otomatik sayısal kontrol; bağımsız türetme; bulunan hata (0,346 V → 0,692 V tepe-tepe) veri, anlatı, görsel, lab, derinleşme ve testte düzeltildi, ses yeniden üretildi. |
| Canvas `save/restore` dengesizliği | Sonraki sahnelerde bozulmuş çizim | `elec.js` direnç çizicisindeki dengesizlik giderildi; 54 sahne + 6 lab üzerinde save-stack sızıntısı ve konsol hatası taraması yapıldı (0). |
| Etiket çakışması / taşan çizim | Okunabilirlik kaybı | İki tam görsel rötüş turu; 54 sahne + UI + 6 lab + mobil/tablet kareleri gözle incelendi; `docs/QA-RAPORU.md` bulgu → düzeltme → doğrulama tablosu. |
| MOSFET lab `NaN` gradyanı | Lab döngüsünün donması | `transistor` labında `qx = b.vds` düzeltildi; smoke lab assert'leri eklendi. |
| TTS kilidi / uzun üretim | Zaman kaybı | `tts-lock.mjs` ile parçalı üretim (`--only`); metin değişikliklerinde yalnız ilgili sahneler yeniden üretildi. |
| Sabit port çakışması | Paralel thread'lerde test kırılması | QA ve smoke betikleri boş portu `net.createServer().listen(0)` ile bulur, iş bitince süreci öldürür. |
| Fotoğraf lisansı belirsizliği | Hukuki risk | Yalnız PD/CC0/CC BY/CC BY-SA; her dosya `_downloads.json` + `docs/KAYNAKCA.md` tablosunda; NC/ND yok. |
| Mobil/tablet taşması | Kullanım engeli | 390×844 ve 768×1024 smoke kontrolleri + QA görüntüleri; CSS `overflow-x` ve esnek yerleşim. |

---

## 7. Durum

- **Tamamlanan:** iskelet, motor, 54 sahne, 13 derinleşme, 6 lab, 26 quiz, 174 terim, 16 duraklı tarihçe, Formül Föyü, 21 fotoğraf, 54 MP3 + manifest (46:16), `course.json`, `hub/cover.webp` (1200×675, 54 KB), 2 tur görsel rötüş, dokümantasyon ve araştırma notları.
- **Doğrulama:** `npm run verify` 173/173 + 14/14; `npm test` 138/138, 0 konsol hatası; `npm run build` temiz (JS 849,70 kB / gzip 259,39 kB; CSS 83,31 kB / gzip 23,10 kB).
- **Sıradaki:** worktree kökünden hub build doğrulaması, commit, push, PR, CI yeşili, squash merge ve canlı URL kontrolü.
