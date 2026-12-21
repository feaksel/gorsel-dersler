# PLAN — Sıfırdan Ölçüme: Osiloskoptan VNA'ya

**Klasör / id:** `courses/olcum` · **Sıra:** 10 · **İz:** `donanim` · **İkon:** `gauge`
**Renkler:** accent `#ffd166`, accent2 `#5ad7e8`, grad `["#ffe9a8", "#f4b63f"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
**Durum:** Tamamlandı — içerik, ses, fotoğraf, 6 lab, test, QA ve PR teslimine hazır (2026-12-18)

## 1. Hedef kitle ve konumlandırma

Elektrik-elektronik mühendisliği öğrencileri, laboratuvar teknisyenleri ve test–ölçüm alanına giren mühendisler için **sesli, animasyonlu ve etkileşimli Türkçe test ve ölçüm ansiklopedisi**. Dersin omurgası tek bir cümledir: *“Bir ölçümün neden yanlış olabileceğini bilmek, doğru ölçmekten daha değerlidir.”*

Altın standart `courses/telecom` (Sıfırdan Gigabit'e) iskeleti ve kalite çıtası örnek alınmış; motor (stage/draw/captions/cover), oynatıcı, altyazı senkronu, ansiklopedi çekmeceleri ve lab denetleyicisi bu derse özgü içerikle yeniden yazılmıştır. İçerik, anlatım, görseller, lab hesapları ve sorular sıfırdan ve yalnızca ölçüm konusuna özgü üretilmiştir.

## 2. Bölüm haritası (13 bölüm · 54 sahne · 45:19)

| # | Bölüm | Sahne | Ses | Lab | Ana odak |
|---|---|---:|---|---|---|
| 00 | Ölçmenin Felsefesi | 3 | 02:16 | — | Birimler, doğruluk/kesinlik, hata, kalibrasyon, izlenebilirlik |
| 01 | Sinyal Kaynakları ve Yük | 4 | 02:56 | — | VG/AWG, 50 Ω, dBm, yükleme etkisi, tampon, yansıma, sonlandırma |
| 02 | Osiloskop | 5 | 03:52 | Osiloskop Tezgâhı | Bant genişliği–yükselme süresi, örnekleme/alias, trigger, hafıza, ENOB |
| 03 | Probe'lar ve Bağlantı | 4 | 03:09 | Osiloskop Tezgâhı | 1x/10x, telafi, toprak yayı endüktansı, aktif/diferansiyel/akım probu |
| 04 | Spektrum Analizörü | 5 | 04:09 | Spektrum Analizörü | RBW/VBW, tarama süresi, DANL, iz ortalaması, harmonik/THD, faz gürültüsü |
| 05 | Ağ Analizörü (VNA) | 5 | 04:16 | VNA Kalibrasyon & S11 | S-parametreleri, Smith diyagramı, SOLT, port uzatma, TDR/de-embed |
| 06 | Güç ve Enerji Ölçümü | 4 | 03:17 | — | Termal/diyot sensör, wattmetre, PF, şönt/Kelvin, akım probu, izolasyon, verim |
| 07 | Dijital Sinyaller ve Sinyal Bütünlüğü | 5 | 04:26 | Göz Diyagramı & Jitter | Göz diyagramı, maske, jitter/bathtub, kenar hızı, crosstalk, seri sonlandırma |
| 08 | Frekans, Zaman ve Sayaçlar | 3 | 02:39 | — | Kapı süresi, ±1 sayım, karşılıklı sayıcı, Allan varyansı, PLL |
| 09 | EMC Ön Ölçüm ve Saha Testi | 4 | 03:34 | — | LISN, CISPR 32 Sınıf B, alan denklemi, anten faktörü, saha RMS, belirsizlik |
| 10 | Kalibrasyon, İzlenebilirlik, Belirsizlik | 4 | 03:43 | Belirsizlik Bütçesi Kurucu | ISO/IEC 17025, GUM bütçesi, DMM hata bütçesi, karar kuralı (ILAC-G8) |
| 11 | Otomasyon: SCPI, PyVISA ve Test Dizileri | 4 | 03:30 | SCPI Komut Konsolu | SCPI ağacı, VISA/PyVISA, durum makinesi, *OPC?, Cpk, rapor |
| 12 | Bir Test Sisteminin Doğuşu | 4 | 03:33 | — | Gereksinim → test planı, fixture, ATE, rapor ve karar |
| **Toplam** | **13 bölüm** | **54** | **45:19** | **6 lab** | |

Ses toplamı `manifest.json` üzerinden 2718,8 sn = **45:19** (hedef 40–55 dk, brief ~45 dk). Tüm sahneler `yazgi-tts-1` (`male-01`, 96 kbps mono MP3) ile üretilmiş, `faster-whisper` kelime zamanlamaları manifeste yazılmıştır.

## 3. Ansiklopedi ve ek içerikler

- **Derinleşme notları:** 13 bölüm, KaTeX formüllü; toplam **74.107 karakter** (hedef ≥ 62.000). Her bölümde en az 3 çözümlü örnek, 1 “sık yapılan hata”, 1 “sahadan not”, formül kartları ve karşılaştırma tabloları.
- **Mini test:** 26 açıklamalı soru (bölüm başına 2, 4 seçenek, anında değerlendirme + `localStorage`).
- **Sözlük:** 150 terim (Türkçe + İngilizce + kategori/bölüm + tanım); Türkçe karakterden bağımsız arama ve bölüm filtresi.
- **Tarihçe:** 16 duraklı görselli zaman çizelgesi; tüm duraklarda Wikimedia Commons'tan gerçek fotoğraf, kısa atıf ve lisans.
- **Kontrol Listesi (ek sekme):** 24 maddelik saha/laboratuvar ölçüm kontrol listesi (güç açmadan önce, probe seçimi, kalibrasyon/belirsizlik, ölçüm sırasında, rapor); işaretler tarayıcıda saklanır.
- **Arşiv fotoğrafları:** 16 gerçek WebP fotoğraf (`public/img/history/`, 800–1200 px, tümü ≤ 180 KB; lisanslar PD/CC0/CC BY/CC BY-SA). 11 bölümde sahnelerin içinde kullanılır; ayrıca 16 tarihçe durağının tamamında yer alır.

## 4. Laboratuvarlar (6)

| # | Lab | Bölüm | Gerçek hesaplama / simülasyon | Doğrulanan etkileşimler |
|---|---|---|---|---|
| 01 | Osiloskop Tezgâhı | 02, 03 | `fs`, Nyquist/alias `|f−N·fs|`, örnek/çevrim, `RC`, `tr≈2.2RC`, `fc`, sinyal yükleme | Dalga şekli, frekans, gürültü, örnekleme hızı, trigger seviyesi/kipi, prob 10x/1x; 10 MHz @ 12 MS/s → 2,00 MHz alias |
| 02 | Spektrum Analizörü | 04 | `DANL=−174+NF+10log(RBW)`, `ST≈2,5·span/RBW²`, Gauss RBW tepe çözünürlüğü, `±5,2/√N` dalgalanma, ön yükselteç | Δf, RBW 1–100 kHz, VBW, ortalama N, referans seviye, ön yükselteç; RBW 1 kHz → −134 dBm, 25 s |
| 03 | VNA Kalibrasyon & S11 | 05 | `Γ=(Z−50)/(Z+50)`, VSWR, RL, 2 terimli ham hata modeli (`d+t·Γ` frekans bağımlı), SOLT 4 adım, Smith ve `|S11|(f)` | R/X/f slider, OPEN-SHORT-LOAD-THRU; 4/4 sonrası 75 Ω’da `|S11|=0,200`, RL 13,98 dB |
| 04 | Belirsizlik Bütçesi Kurucu | 10 | GUM: `a/√3`, `a/√6`, `u_c=√Σu_i²`, `U=k·u_c`, baskın katkı; 5 katkı | Dağılım, k, 5 katkı slider’ı, 4 aç/kapa; varsayılan `u_c=31,62 mV`, `U=63,25 mV` |
| 05 | Göz Diyagramı & Jitter | 07 | `UI=1000/rate`, `eyeH=800−8σ`, `eyeW=UI−tr−6RJ−DJ`, `TJ=14RJ+DJ`, Q, TIE histogramı, Gauss RJ bathtub | Bit hızı 1/2,5/5 Gbps, gürültü, RJ, DJ, kenar süresi; varsayılan 600 mV / 790 ps / 230 ps; aşırı gürültüde maske ihlali |
| 06 | SCPI Komut Konsolu | 11 | Sanal DMM/Osiloskop/AWG, komut ağacı, `*IDN?`, `:MEAS:VOLT:DC?`, `:MEAS:CURR:DC?`, `*OPC?`, `SYST:ERR?`, hata kuyruğu, 10 DUT’luk test dizisi | Metin girişi + Enter, hızlı komut düğmeleri, cihaz seçimi, test dizisi, kaydı temizle; IDN yanıtı, ölçüm, geçti/kaldı tablosu |

Her lab `labHeader` + `canvas` (1280×520) + slider/segment/toggle + HTML okuma kartları + “Nasıl deneyeyim?” ipucu ve “Sıfırla” içerir; “İlgili bölümü aç” düğmesi labı kapatıp bağlı bölüme gider.

## 5. Teknik mimari ve kalite kararları

- **Kendi kendine yeterli Vite projesi:** `base: './'`, göreli varlık yolları (`assetUrl`), CDN yok; bağımlılıklar `katex`, `@fontsource-variable/*`; dev `vite`, `playwright-core`. `package-lock.json` commit edilir.
- **Motor:** `src/engine/draw.js` (primitifler, `photoCard`, geometri/spektrum/Smith yardımcıları), `src/engine/hud.js` (enstrüman ekranları, HUD okumaları, blok diyagramı, spektrum izi, Smith diyagramı, atıf damgalı fotoğraf), `src/engine/stage.js`, `captions.js`, `cover.js` (kapak: canlı osiloskop + spektrum + Smith + alt sinyal şeridi).
- **Sahneler:** `src/chapters/ch00.js…ch12.js`; her sahne `t` ve `clock` ile deterministik animasyon üretir. Enstrüman panelleri mono HUD tipografisi, ızgara, eksen, birim ve imleç okumalarıyla çizilir; tüm sayısal değerler formüllerden hesaplanır (LSB, tr, alias, DANL, Γ, VSWR, RL, gecikme, faz, belirsizlik, Cpk, alan şiddeti…).
- **Erişilebilirlik:** `aria-label`, `aria-live`, klavye kısayolları (`Boşluk`, `←/→`, `Shift+←/→`, `N`, `S`, `C`, `M`, `B`, `D`, `L`, `F`, `Esc`), odak görünürlüğü, `prefers-reduced-motion` desteği (kapak/sahnelerde hareket azaltma).
- **LocalStorage:** `gorsel-dersler-olcum-v1` (ilerleme, quiz, tercihler, kontrol listesi, son lab).
- **Test/QA altyapısı:** `tests/smoke.mjs` ve `scripts/qa-screenshots.mjs` sabit port kullanmaz; `net.createServer().listen(0)` ile boş port bulur, `vite preview`ı `--strictPort` ile başlatır ve iş bitince süreci kapatır.

## 6. Riskler ve azaltma önlemleri

| Risk | Etki | Önlem |
|---|---|---|
| TTS kuyruğu/GPU kilidi | Ses üretimi gecikebilir | `node ../../scripts/tts-lock.mjs` ile global kilit altında üretim; kilit doluysa bekleme; 54 sahne tek partide tamamlandı |
| Whisper hizalama kapsaması düşük sahneler | Altyazıda kayma | `generate_audio.py` kapsama eşiği ve 3 deneme; düşük kapsamlı sahnelerde (ör. ch05-s1 %63, ch09-s2 %64, ch10-s3 %67) `captions.js` eşleşmeyen token’ları komşu eşleşmeler arasında doğrusal paylaştırır; karaoke vurgusu tüm sahnelerde çalışır |
| Formül/sayı tutarsızlığı | Teknik güven kaybı | `scripts/verify-numbers.mjs` 144 sayısal/veri kontrolü + 6 metin koruması; lab formülleri aynı sabitlerle kilitli |
| Görsel taşma/kesişme | Okunurluk | İki rötüş turu: tüm 54 sahne + kapak + UI + 6 lab + mobil/tablet kareleri incelendi; bulgular `docs/QA-RAPORU.md`’de |
| Kaynak fotoğraf lisansı | Hukuki risk | Commons API `extmetadata` doğrulaması; yalnızca PD/CC0/CC BY/CC BY-SA; atıf tablosu `docs/KAYNAKCA.md` |
| Sabit port çakışması | Paralel thread testleri kırılır | Tüm test/QA betikleri dinamik boş port kullanır ve süreci kapatır |

## 7. Kalite kapıları ve sonuç

| Kapı | Hedef | Sonuç |
|---|---|---|
| `npm run verify` | ≥ 40 kontrol | ✅ 144 sayısal/veri kontrolü + 6/6 metin koruması |
| `npm test` | ≥ 50 Playwright kontrolü, 0 konsol hatası | ✅ 125/125 geçti, 0 hata |
| `npm run build` | Temiz üretim derlemesi | ✅ başarılı (tek sayfa chunk uyarısı kabul edildi) |
| `node scripts/build-site.mjs --only=olcum --skip-install` | Alt yol derlemesi + hub kaydı | ✅ `_site/courses/olcum/` + `courses.generated.js` üretildi |
| Ses | 40–55 dk, 54 sahne, manifest | ✅ 54 MP3, 45:19 (2718,8 sn), `yazgi:male-01`, kelime zamanlamaları tam |
| Fotoğraf | ≥ 14 gerçek, ≥ 6 bölümde sahnede | ✅ 16 fotoğraf, 11 bölümde sahnede, 16 tarihçe durağında |
| Derinleşme | ≥ 60–62 bin karakter, KaTeX | ✅ 74.107 karakter, 13 dosya, 3+ çözümlü örnek / bölüm |
| Rötüş | ≥ 2 tur | ✅ 3 doğrulama turu (bkz. QA-RAPORU.md) |
| Kapsam | Yalnızca `courses/olcum/` | ✅ PR yalnızca bu klasörü içerir |

## 8. Üretim sırası (özet)

1. Brief ve standart okundu; `courses/telecom` iskeleti ve QA alışkanlıkları incelendi.
2. Bölüm verileri (13 bölüm, 54 anlatım, 26 quiz) yazıldı; `audio:extract` ve `generate_audio.py --dry-run` ile telaffuz sözlüğü doğrulandı.
3. TTS üretimi global kilit altında başlatıldı (GPU kuyruğu ~14 dk bekledi, üretim 1329 s sürdü; 54/54 sahne tamamlandı).
4. Paralelde Wikimedia fotoğrafları API lisans doğrulamasıyla indirildi, WebP’ye çevrildi; kapak, motor/HUD yardımcıları, 54 sahne, 6 lab, derinleşme notları, sözlük, tarihçe, kontrol listesi yazıldı.
5. `verify-numbers.mjs` ve `smoke.mjs` yazıldı; QA ekran görüntüleri alındı; 3 tur rötüş ile tüm bulgular kapatıldı.
6. `course.json`, `hub/cover.webp`, dokümantasyon ve `docs/arastirma/` tamamlandı; `build-site --only=olcum` ile hub entegrasyonu doğrulandı.
