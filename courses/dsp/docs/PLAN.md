# PLAN — Sıfırdan Sinyale: Örnekten Spektruma (DSP)

## 1. Kimlik ve hedef kitle
- **Ders:** Sıfırdan Sinyale — Örnekten Spektruma · **Slug:** `dsp` · **Sıra:** 6 · **İz:** temel · **İkon:** activity
- **Renkler:** accent `#3fe0c5`, accent2 `#7cc4ff`, grad `["#9df5e4", "#2bc9ae"]`
- **Hedef kitle:** Elektrik-elektronik, bilgisayar, mekatronik ve haberleşme mühendisliği öğrencileri; DSP’ye sağlam sezgiyle başlamak isteyen geliştiriciler. Ön koşul: temel kalkülüs ve karmaşık sayı aşinalığı; ileri matematik önceden gerekmez, derinleşme notları isteyen için verir.
- **Öğrenme çıktıları:** Örnekleme/aliasing ve anti-alias filtrelemeyi dalga formlarıyla açıklamak; ayrık zaman sistemlerini konvolüsyon ve z-dönüşümüyle çözmek; DFT/FFT, pencereleme ve spektral kestirimi doğru okumak; FIR/IIR filtre tasarlayıp frekans yanıtı ve grup gecikmesini hesaplamak; LMS adaptif filtreleri, çoklu hız işlemeyi ve IQ tabanlı DDC/SDR zincirini kurmak.

## 2. Bölüm haritası (13 bölüm · 53 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|---:|---|---|
| 00 | Sinyal Nedir? Sürekli ve Ayrık Dünya | 3 | — | Sinyal sınıfları, ADC/DAC köprüsü, neden DSP (Fourier fotoğrafı) |
| 01 | Örnekleme ve Nyquist | 5 | sampling | Örnekleme teoremi (Nyquist fotoğrafı), aliasing, anti-alias, yeniden kurma (osiloskop fotoğrafı), sigma-delta |
| 02 | Ayrık Zaman Sistemleri ve Konvolüsyon | 4 | — | x[n], LTI/dürtü yanıtı, kayan pencere konvolüsyonu, nedensellik/kararlılık |
| 03 | Z-Dönüşümü ve Transfer Fonksiyonu | 4 | biquad | z-düzlemi/ROC, kutup-sıfır geometrisi, kararlılık, biquad |
| 04 | DFT ve FFT: Spektrumun Mikroskobu | 5 | spectrum | DFT, radix-2 kelebek, sızıntı/pencere, çözünürlük/zero padding, dB okuma (spektrum analizörü fotoğrafı) |
| 05 | FIR Filtre Tasarımı | 4 | fir | FIR yapısı/doğrusal faz, sinc/Gibbs, 33 katsayılı Hamming örneği, giriş/çıkış |
| 06 | IIR Filtreler ve Analog Prototipler | 4 | biquad | Geri besleme, Butterworth/Chebyshev/Bessel, bilinear + ön-bükülme, biquad/kararlılık üçgeni |
| 07 | Frekans Yanıtı, Bode ve Grup Gecikmesi | 4 | fir | H(e^{jω}), Bode/kutup-sıfır, faz & grup gecikmesi, şartname/seçim |
| 08 | Çoklu Hız İşleme | 4 | — | Desimasyon (CD fotoğrafı), interpolasyon, polifaz/rasyonel oran, filtre bankaları |
| 09 | Adaptif Filtreler ve LMS | 4 | lms | Wiener maliyet kasesi (Kalman fotoğrafı), LMS, NLMS, gürültü giderme/eko iptali |
| 10 | Spektral Kestirim | 4 | spectrum | Periodogram, Welch, AR/Yule-Walker, çözünürlük & ortalama yanlılığı |
| 11 | Haberleşme DSP’sine Köprü | 4 | iq | Karma sinyal/IQ, DDC, eşleşen filtre/RRC/göz diyagramı, zamanlama & SDR (RTL-SDR/FUNcube fotoğrafları) |
| 12 | Donanımda DSP ve Gerçek Zaman | 4 | — | Q1.15/float, MAC/DSP48 (TMS320 fotoğrafları), gecikme bütçesi, SDR zinciri |

Toplam: 13 bölüm, 53 sahne, 6 lab, 26 quiz sorusu, 164 sözlük terimi, 16 duraklı tarihçe, 19 Wikimedia fotoğrafı, 13 KaTeX derinleşme notu (~71 bin karakter), DSP Formül Föyü.

## 3. Altın standarttan uyarlama
- `courses/telecom` engine’i (`draw.js`, `stage.js`, `captions.js`) taban alındı; `cover.js` sıfırdan DSP temasıyla (z-düzlemi + gerçek FFT + örnekleme şeridi) yazıldı.
- `src/engine/dsp.js` eklendi: gerçek radix-2 FFT, doğrudan DFT (2^k olmayan N için), pencere fonksiyonları, FIR tasarımı, `freqz`/`freqResponse`, bilinear Butterworth biquad, Welch PSD, Q1.15. Tüm sahneler ve lablar bu hesapları kullanır; sahte eğri çizilmez.
- `src/engine/scene.js` ortak DSP çizim yardımcıları (panel, ızgara, eğri, stem, spektrum, z-düzlemi, blok akışı, fotoğraf).
- `main.js`: storage anahtarı `gorsel-dersler-dsp-v1`, 5. ansiklopedi sekmesi “Formül Föyü”.

## 4. Laboratuvarlar (6)
1. **Sinyal Karıştırıcı & Örnekleme Osiloskobu** (`sampling`, B01): iki ton + gürültü, fs, anti-alias; alias formülü gerçek zamanlı.
2. **DFT/FFT Spektrum Laboratuvarı** (`spectrum`, B04): pencere, N, N_w, ton frekansı; gerçek FFT’den ana lob, yan lob, sızıntı ölçümü.
3. **FIR Filtre Tasarımcısı** (`fir`, B05): fc, N, pencere; gerçek katsayılar, frekans yanıtı, gecikme, filtre uygulaması.
4. **IIR Biquad & Kararlılık** (`biquad`, B03): r, θ, sıfır yarıçapı; kutuplar, kararlılık üçgeni, frekans ve impuls yanıtı.
5. **LMS Gürültü Temizleyici** (`lms`, B09): μ, LMS/NLMS, gürültü; 8 denemeli gerçek simülasyon, öğrenme eğrisi, ağırlık yakınsaması.
6. **IQ & Dijital Aşağı Çevirme** (`iq`, B11): f₀, f_lo, karma/gerçek karıştırma, desimasyon; iki yanlı spektrum, I/Q düzlemi.

## 5. Riskler ve önlemler
- **GPU/TTS kilidi:** Diğer derslerle paylaşılan global kilit nedeniyle ses üretimi gecikebilir → kilit sarmalayıcısıyla erken başlatıldı, beklerken tüm içerik/lab/test hazırlandı, manifest gelince `verify`/`test` tekrar koşulur.
- **Görsel taşma:** 1600×900 koordinat disiplini; QA’da tüm %62 kareleri kontak sayfalarla iki tur incelenir, düzeltmeler `QA-RAPORU.md`’ye işlenir.
- **Formül/hesap hatası:** `verify-numbers.mjs` 140+ kontrol; sahnelerde kullanılan sabitler (biquad katsayıları, alias frekansları, FIR gecikmesi, LMS, Q1.15) bu kontrollerle çapraz bağlanır.
- **Port çakışması:** `tests/smoke.mjs` ve `scripts/qa-screenshots.mjs` boş port bulur (`net.createServer().listen(0)`), iş bitince preview sürecini kapatır.

## 6. Kalite kapıları
- [ ] `npm run verify` ≥ 140 kontrol yeşil
- [ ] `npm test` ≥ 70 Playwright kontrolü, sıfır konsol hatası
- [ ] `npm run build` temiz
- [ ] `node scripts/build-site.mjs --only=dsp --skip-install` (worktree kökü) başarılı
- [ ] `npm run qa:shots -- --all --ui --labs --mobile` + iki görsel rötüş turu
- [ ] `hub/cover.webp` 1200×675 ≤ 120 KB, `course.json` doğrulandı
- [ ] Yalnızca `courses/dsp/` değişti; PR, CI yeşil, squash merge

## 7. Durum — TAMAMLANDI
- İçerik, 13 bölüm / 53 sahne, 6 lab, veri, KaTeX derinleşme (13 dosya, ~71 bin karakter), 164 terimlik sözlük, 26 quiz, 16 duraklı tarihçe, 19 Wikimedia fotoğrafı, DSP Formül Föyü: **tamam**.
- Ses: 53/53 sahne üretildi; toplam **2522,0 sn = 42:02**, `yazgi-tts-1` / `male-01`, kelime zamanlamalı `manifest.json` (`npm run verify` ve `npm test` ile doğrulandı).
- `npm run verify`: **151/151**; `npm test`: **126/126** (sıfır konsol hatası); `npm run build`: başarılı; `build-site.mjs --only=dsp --skip-install`: başarılı (exit 0).
- Dinamizm: 53/53 sahne iki farklı zaman karesi üretiyor (`scripts/check-motion.mjs`).
- Görsel QA: 2 rötüş turu tamamlandı, bulgular `docs/QA-RAPORU.md` içinde; 75 QA görseli `docs/qa/` altında (kapak, 53 sahne karesi, 7 UI, 6 lab, 8 mobil/tablet; kapak + UI + lablar + mobil kareler repoya dâhil).
- `course.json` gerçek değerlerle üretildi (audioSec 2522, 42:02); `hub/cover.webp` 1200×675, 51 KB.
- Teslim: yalnızca `courses/dsp/` commit + push + PR + yeşil CI + squash merge.
