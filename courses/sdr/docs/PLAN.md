# PLAN — Sıfırdan SDR'a — Antenden Demodülasyona

## 1. Amaç ve hedef kitle
Mühendislik öğrencileri, radyo amatörleri ve yazılım tanımlı radyoya (SDR) sıfırdan başlamak isteyen meraklılar için Türkçe, sesli, animasyonlu ve etkileşimli bir öğrenme deneyimi. Ders; antenden gelen analog sinyalin sayısallaştırılmasından başlayıp IQ düzleminde demodülasyona, senkronizasyona, hata düzeltmeye ve ADS-B / NOAA APT gibi gerçek açık sinyallerin çözümüne kadar tüm zinciri kurar.

## 2. İçerik hedefleri (brief: `docs/KURS-BRIEFLERI/16-sdr.md`)
- **13 bölüm · 57 sahne** (00–12), bölüm başına 3–5 sahne, toplam 5.739 kelime Türkçe anlatım; **44:39 (2.679 sn)** (`yazgi-tts-1`, `male-01`, kelime bazlı manifest).
- **6 interaktif laboratuvar**: IQ Karıştırıcı & Negatif Frekans; DDC & Desimasyon; AM/FM Demodülatör Osiloskobu; Takımyıldız & Sembol Senkronu; ADS-B / NOAA APT Paket Çözücü; Spektrum İzleyici & Waterfall.
- **Derinleşme notları**: 13 bölüm, KaTeX formüllü, bölüm başına ≥ 3 çözümlü örnek + sık yapılan hata + sahadan not; toplam ≥ 62 bin karakter (gerçekleşen 74.952 karakter, bölüm min. 4.451).
- **Mini test**: 26 açıklamalı soru (13 × 2). **Sözlük**: 152 terim. **Tarihçe**: 15 durak, 12 gerçek fotoğraflı. **Ek sekme**: "SDR Frekans ve Modülasyon Föyü".
- **Gerçek fotoğraflar**: Wikimedia Commons'tan 17 doğrulanmış lisanslı (PD / CC0 / CC BY / CC BY-SA) fotoğraf; 6 bölümde (00, 01, 09, 10, 11, 12) sahne içi kullanım.
- **Yasal çerçeve**: Yalnızca açık ve yasal yayınlar (yayın FM'i, ADS-B, AIS, şifresiz meteoroloji / arşiv APT, amatör bantlar); şifreli/özel haberleşme, izinsiz yayın ve jamming yasakları ders içinde ve lablarda açıkça vurgulanır.

## 3. Bölüm haritası ve süreler
Süreler `public/audio/manifest.json` oluştuktan sonra `node scripts/make-course-json.mjs` ile `course.json` ve kapak meta verisine işlenir. Bölüm/sahne dağılımı:

| # | Bölüm | Sahne | Lab | Odak |
|---|---|---:|---|---|
| 00 | Radyoyu Yazılımla Yapmak | 3 | — | SDR nedir, geleneksel alıcı farkı, tarihçe |
| 01 | Sinyal Zinciri ve SDR Donanımı | 4 | — | RF ön uç, mixer/LO, ADC, veri yolu, kartlar |
| 02 | IQ Örnekleme ve Karma Sinyaller | 5 | Lab 1 | I/Q, karma üstel, negatif frekans, DC/IQ dengesizliği |
| 03 | Örnekleme ve Dijital Aşağı Çevirme | 5 | Lab 2 | Nyquist, bant geçiren örnekleme, NCO, CIC/FIR, desimasyon |
| 04 | Spektrum ve Waterfall | 4 | Lab 6 | FFT, pencere, güç/ortalama, waterfall, tespit |
| 05 | Analog Demodülasyon | 4 | Lab 3 | AM zarf, FM/PM diskriminatör, Carson, SSB, dedektör seçimi |
| 06 | Dijital Modülasyon | 5 | Lab 4 | Sembol/takımyıldız, ASK/FSK/GFSK, BPSK/QPSK, QAM, OFDM |
| 07 | Senkronizasyon | 4 | Lab 4 | AGC, CFO, zamanlama/göz diyagramı, Costas |
| 08 | Kanal Kodlama ve Çerçeveleme | 4 | — | FEC/Hamming, interleaving, CRC, çerçeve anatomisi |
| 09 | Yazılım Tanımlı Alıcı | 5 | Lab 2 | GNU Radio akış grafiği, bloklar, IQ kaydı, Python, performans |
| 10 | Gerçek Sinyaller | 5 | Lab 5 | Yayın FM, ADS-B, NOAA APT, AIS/amatör, yasal sınırlar |
| 11 | Spektrum İzleme, Yön Bulma, Test | 5 | Lab 6 | Enerji tespiti/CFAR, tarama, RSSI/DF, TDOA/interferometri, loopback |
| 12 | Sınırlar ve Gelecek | 4 | — | FFT yükü, GPU/FPGA/RFSoC, yapay zekâ, gelecek |

## 4. Teknik mimari
- **Altın standart iskeleti** (`courses/telecom`): Vite + saf ESM, `src/engine/` (draw, stage, cover, captions, **yeni: dsp.js, sdr-kit.js**), `src/chapters/ch00–ch12.js`, `src/labs/`, `src/data/`.
- **Gerçek hesaplama**: `src/engine/dsp.js` radix-2 FFT, pencere fonksiyonları, FIR/CIC, FM diskriminatör, AM zarf, Q-fonksiyonu/SER, Mode S CRC-24 + PPM kodlayıcı/çözücü, APT satır kodlayıcı/çözücü içerir. Sahnelerdeki spektrum ve waterfall'lar (04, 10, 11, kapak) ve lablar (01, 02, 06) gerçek FFT ile çalışır.
- **Lab 05 sentetik kayıt**: `scripts/make-capture.mjs` → `public/data/sdr-capture.iq` (200 KB, int16 IQ) + `.json`. İçinde 4 geçerli + 1 bozuk ADS-B DF17 çerçevesi ve 2 satırlık FM+AM APT kaydı vardır; lab bunları tarayıcıda preamble korelasyonu, PPM dilimleme, CRC-24, FM demod + AM zarf + Sync A korelasyonuyla çözer.
- **Portlar**: `qa-screenshots.mjs` ve `tests/smoke.mjs` boş port bulur (`net.createServer().listen(0)`), `vite preview --strictPort` başlatır ve iş bitince süreci kapatır.

## 5. Riskler ve önlemler
- **TTS kilidi yoğunluğu**: Üretim global `tts-lock.mjs` ile yapıldı; kilit başka derslerce uzun süre tutulduğu için bölüm başına `--only ... --force` bekleyicileri ve mevcut sahneleri atlayan tamamlayıcı bekleyiciler kullanıldı (manifest birleşmeli güncellenir). Toplam 57/57 sahne, 44:39.
- **Gerçek fotoğraf lisansı**: Yalnızca PD/CC0/CC BY/CC BY-SA; kaynak, yazar ve Commons URL `_downloads.json` ve `KAYNAKCA.md`'ye işlenir.
- **Güncellik**: NOAA-15'in 19 Ağustos 2025'te emekliye ayrılması nedeniyle APT anlatımı "arşiv + sentetik kayıt" olarak güncellendi.
- **Görsel taşma**: Tüm sahnelerin %62 kareleri + kapak + UI + 6 lab + mobil/tablet kontak sayfalarıyla iki rötüş turu; bulgular `docs/QA-RAPORU.md`'de.

## 6. Kalite kapıları
1. `npm run verify` ≥ 40 kontrol (gerçekleşen **185/185**; sayısal + veri + lisans + manifest + altyazı hizalama).
2. `npm test` ≥ 50 Playwright kontrolü (gerçekleşen **151/151**), sıfır konsol hatası, mobil/tablet taşma yok.
3. `npm run build` temiz; `node scripts/build-site.mjs --only=sdr --skip-install` alt yol derlemesi.
4. İki görsel rötüş turu ve `docs/qa/` kareleri.

## 7. Durum
- [x] 13 bölüm, 57 sahne, 26 quiz, 152 terim sözlük, 15 durak tarihçe, 17 Wikimedia fotoğrafı
- [x] 13 KaTeX derinleşme dosyası (74.952 karakter)
- [x] 6 lab + sentetik IQ kaydı + gerçek FFT spektrum/waterfall
- [x] `course.json`, `hub/cover.webp` (1200×675, 59,1 KB)
- [x] Ses üretimi (global kilit altında bölüm bölüm üretim) + manifest doğrulaması: 57/57 mp3, 44:39
- [x] Rötüş turu 2 + `docs/QA-RAPORU.md` final + PR/CI/merge
