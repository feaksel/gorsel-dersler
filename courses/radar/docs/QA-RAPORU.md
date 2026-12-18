# QA RAPORU — Sıfırdan Radara

**Tarih:** 18 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, npm 11.13.0, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4, Python 3.12 + `yazgi-tts-1` (RTX 2060 CUDA) + `faster-whisper` + `ffmpeg`
**Kapsam:** 12 bölüm / 52 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Tarihçe), 6 laboratuvar, bölüm sonu ve final kartları, üretim derlemesi, GitHub Pages canlı yayını.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|------|-------|-------|
| Görsel QA — 52 sahne (`%62` anı) | ✅ 52/52 render, **0 konsol hatası** | `docs/qa/chXX-sY.png` (çalışma ortamında; depo dışında bırakıldı), kontak sayfaları |
| Kapak + UI ekran görüntüleri | ✅ 7/7 | `docs/qa/cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png` |
| Laboratuvar görüntüleri | ✅ 6/6 | `lab-radareq.png`, `lab-pulse.png`, `lab-doppler.png`, `lab-phased.png`, `lab-cfar.png`, `lab-naval.png` |
| Smoke testleri (`npm test`) | ✅ **104/104** — geliştirme sunucusu, `dist/` önizlemesi ve **canlı GitHub Pages** üzerinde ayrı ayrı | `tests/smoke.mjs` |
| Sayısal doğrulama (`npm run verify`) | ✅ **64/64** sayısal kontrol + **20/20** metin koruması | `scripts/verify-numbers.mjs` |
| Üretim derlemesi (`npm run build`) | ✅ başarılı (JS 793,81 kB / gzip 256,22 kB; CSS 82,60 kB / gzip 22,98 kB) | `dist/` |
| Ses üretimi | ✅ **52/52 sahne**, toplam **2599,8 sn = 43:20**, 96 kbps MP3, ortalama dosya ~0,5 MB | `public/audio/*.mp3`, `manifest.json` |
| Konsol hataları | ✅ sıfır (QA ve smoke testleri boyunca; tüm ortamlarda) | `console-errors.log` oluşmadı |
| Canlı yayın | ✅ https://feaksel.github.io/radar-visualization/ (`index.html` ve `audio/manifest.json` HTTP 200; 104/104 smoke testi canlı URL’de geçti) | GitHub Actions run `50173219133` (commit `5bf6e20`) |

> Vite’ın “>500 kB chunk” uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yükleniyor.

### Komutlar

```bash
npm run dev                                # 127.0.0.1:4173
npm run build                              # dist/
npm run qa:shots -- --all --ui             # 52 sahne + kapak + UI + 6 lab → docs/qa/
npm test                                   # 104 Playwright smoke testi
npm run verify                             # 64 sayısal kontrol + 20 metin koruması
APP_URL=https://feaksel.github.io/radar-visualization/ npm test   # canlı doğrulama
```

## 2. Smoke Testi Kapsamı (104 kontrol)

1. **Veri bütünlüğü & kapak (9):** 12 bölüm, 52 sahne, 52 manifest kaydı, toplam anlatım 2599,8 sn (43:20), her bölümde 2 quiz ve derinleşme, kapak açık, kapakta “Sıfırdan Radara” ve CENK/ÇAFRAD/AKREP tanıtımı.
2. **Başlat / oynat / duraklat (5):** kapaktan başlatma, otomatik oynatma, `#btn-play`, `Space` ile yeniden başlatma, sinema görünürlüğü.
3. **Sahne gezinme (4):** ileri/geri düğmeleri, `Shift+→` / `Shift+←`.
4. **Zaman çizelgesi (2):** segmente tıklayınca ilgili sahneye atlama ve tıklanan orana yakın zamana konumlanma.
5. **Konsol & kısayollar (13):** hız döngüsü, CC, `C`, `M`, `S`, odaklı düğmede `Space` davranışı, altyazı kelimelerinin dolu ve görünür olması, `B`, `D`, `L`, `Esc` kısayolları.
6. **Ansiklopedi (14):** KaTeX’li derinleşme, 2 soruluk mini test, doğru cevaplarla **2/2** skor, açıklamalar, doğru seçenek işaretleri, `localStorage` kaydı (`sifirdan-radara-v1`), sözlük 126 terim + “CENK” araması, tarihçe 14 durak + görseller + görselin metin sütununa taşmadığı yerleşim kontrolü, `Esc` ile kapatma.
7. **Bölümler çekmecesi (3):** 12 kart, karta tıklayınca bölümü açma + çekmeceyi kapatma, aktif bölüm güncellemesi.
8. **6 laboratuvar (48):** her biri için açılış + canvas + kontroller + göstergelerin dolu olması, laboratuvara özgü doğrulamalar (Radar Denklemi’nde SNR/R_max; Darbe’de 10 MHz → 15 m ve “Ayrı görünür”; Doppler’de kHz mertebesinde kayma; CFAR’da 2/2 tespit ve sabit eşik + clutter’da yanlış alarm > 0; Deniz Ufku’nda 35,6 km ufuk ve 36 km hedefin ufkun altında kalması), slider/segment etkileşimi, kapanış, gezinme çubuğuyla geçiş, “İlgili bölümü aç” (CFAR → Bölüm 04), kapat düğmesi.
9. **Bölüm sonu kartı (4):** bitişte kart, “Sıradaki durak”, “Sonraki Bölüm” ile 01’e geçiş, kartın gizlenmesi.
10. **Final kartı & devam (7):** Bölüm 11 sonunda “YOLCULUK TAMAMLANDI” + “Sıfırdan Radara” başlığı, yeniden başlat, kapağa dönüş, sayfa yenileme sonrası “Kaldığınız yerden devam et” ve kaldığı bölüm/sahneye (03/2) dönüş.
11. **Mobil/tablet altyazı yerleşimi (3):** Mobil dikey (390×844), mobil yatay (844×390), tablet dikey (768×1024) — `0 px` çakışma.
12. **Konsol/sayfa hataları (1):** test boyunca 0 hata.

## 3. Bulunan ve Kapatılan Önemli Bulgular

### Görsel / yerleşim
| # | Bulgu | Düzeltme | Doğrulama |
|---|-------|----------|-----------|
| 1 | `ch03-s1` (Çözünürlük): alt KPI kartları ikinci panelin ve açıklama metninin üstüne biniyordu | İki A-ölçeği paneli 196–632 aralığına sıkıştırıldı, kartlar 642–720’ye alındı | Görsel QA karesi |
| 2 | `ch06-s1` (T/R modülü): alt kartlarda etiket + uzun değer taşıyordu | Kartlar kısa etiket / değer / açıklama düzenine geçirildi | Görsel QA karesi |
| 3 | `ch07-s1` (Ufuk): alt kartlarda değer ve açıklama aynı satırda çakışıyordu | İki satırlı düzen (başlık · değer / açıklama) | Görsel QA karesi |
| 4 | `ch07-s3` (Multipath): X-bandı (λ=3,16 cm) lob deseni 0–8° aralığında binlerce çizgiye sıkışıp okunamaz hâle geliyordu | Şematik S-bandı (3 GHz, λ=10 cm) ve 0–0,9° yakınlaştırması; X-bandında lobların daha sık olduğu notu | Görsel QA karesi |
| 5 | `ch10-s4` (AESA boyutlandırma): 20×20 dizi ızgarası panel altına taşıp açıklama metnini örtüyordu | Hücre boyutu 13+2 px’e, ızgara 300×300 px’e ölçeklendi | Görsel QA karesi |
| 6 | `ch08-s5` karşılaştırma satırı ifadesi belirsizdi | “Fırkateyn ölçeği · düşük maliyet/güç” olarak netleştirildi | Görsel QA karesi |
| 7 | `ch02-s2` “√N?” etiketi kafa karıştırıcıydı | “N darbe → +10log N” olarak düzeltildi | Görsel QA karesi |
| 8 | `ch09-s1` alt açıklama satırı panel sınırına değiyordu | 10 px yukarı alındı | Görsel QA karesi |
| 9 | Tarihçe görselleri yokken `<img onerror>` içindeki `this.remove(); this.parentElement.classList.add(...)` null hatası üretiyordu | Sıra düzeltildi (`parentElement?.classList...` sonra `remove()`), Wikimedia görselleri indirildi | Smoke testleri + UI QA |

### Bilimsel / sayısal / terminoloji
| # | Bulgu | Düzeltme | Doğrulama |
|---|-------|----------|-----------|
| 10 | Köşe reflektör örneği (a=0,5 m, λ=3 cm) için 470 m² yazıyordu | Gerçek değer `4πa⁴/(3λ²) ≈ 291 m²` olarak sahnede ve derinleşmede düzeltildi | `verify-numbers` + metin koruması |
| 11 | X-bandı örnek bütçede R_max 39,7 km yazıyordu (SNR 9,04 dB → 50·10^(−3,96/40)) | 39,8 km olarak standartlaştırıldı (sahne, derinleşme, lab varsayılanı 50 km) | `verify-numbers`: 39,8 km |
| 12 | S-bandı 30 m/s Doppler örneği doğrulama listesinde 200 Hz yazıyordu | Doğru değer 600 Hz (f_D=2·30/0,1) olarak düzeltildi | `verify-numbers` |
| 13 | Anlatıda “2018” ve “2025” yılları iki yerde yanlış okunuşla (“bin dokuz yüz on sekiz / yirmi beş”) yazılmıştı | “İki bin on sekiz / iki bin yirmi beş” olarak düzeltildi; TTS bu haliyle üretildi | Metin koruması + dry-run 0 kalıntı |
| 14 | “wata / miliwata / dörmeyen / MenziI” gibi yazım/TTS sorunları | “vata / milivata” (ekran metni korunarak okunuş sözlüğü), “dönmeyen”, “Menzil” düzeltildi | Dry-run + metin koruması |

### Laboratuvarlar
| # | Bulgu | Düzeltme | Doğrulama |
|---|-------|----------|-----------|
| 15 | Radar Denklemi labı: menzil kaydırıcısı log ölçeğine yanlış değerle başlıyordu (65,3 → ~41,5 km; SNR 12,3 dB) | `kmToLog(50)` ile preset ve başlangıç değeri 50 km’ye sabitlendi; X-bandı ön ayarı artık **50 km’de +9,04 dB, R_max 39,8 km** veriyor | Smoke testi + ekran görüntüsü |
| 16 | Darbe labı: sıkıştırılmış çözünürlük hesabında `max` kullanıldığı için LFM hiç iyileşme göstermiyordu | `min(drSimple, c/(2B))` ile düzeltildi (10 MHz → 15 m) | Smoke testi |
| 17 | Darbe labı A-ölçeği tüm 0–60 km’yi gösterdiğinden 200 m arayla iki hedef görsel olarak üst üste biniyordu | Hedef çevresine otomatik yakınlaştırma (min–max pencere, tik etiketleri) | Ekran görüntüsü |
| 18 | CFAR labında `bindSeg` çağrılarına `null` callback verilmesi segmente tıklayınca `cb is not a function` hatası üretiyordu | Boş callback ile düzeltildi; etkileşim testi eklendi | Smoke testi 0 hata |
| 19 | Doppler labı `f_D` değerini “+3.803 Hz” gibi binlik ayraçla gösteriyordu | ≥1000 Hz değerler “+3,80 kHz” olarak biçimlendirildi | Smoke testi |
| 20 | Deniz Ufku labı durum metninde “MenziI” yazım hatası | “Ufuk sınırına kalan” olarak düzeltildi | Görsel QA |

### Ses üretimi
- Telaffuz sözlüğü (`scripts/radar_pronunciations.py`) ile 52 sahne `--dry-run` denetiminde **0 şüpheli kalıntı** (X-bandı → iks bandı, S-bandı → es bandı, dBm → de be em, GaN → gan, ÇAFRAD → çafrad, CENK → cenk, AKREP → akrep, ALP 300-G → alp üç yüz g vb.).
- Üretim: 52/52 sahne, **2599,8 sn (43:20)**, `yazgi:male-01`, 96 kbps mono MP3 (~26,8 MB). Whisper kelime hizalama kapsaması 67–100% aralığında; düşük kapsamalı sahnelerde (ch10-s2 sayı yoğun bütçe anlatımı, ch01-s2 desibel tanımları) eşleşmeyen sayı/birim token’ları komşu eşleşmeler arasında doğrusal paylaştırılarak kelime vurgusu kesintisiz tutuldu.

## 4. Sayısal Doğrulama (`npm run verify` — 64/64 + 20/20)

Doğrulanan başlıca örnekler: veri bütünlüğü (12/52/6/126/14); λ(9,5 GHz)=3,156 cm; kTB(10 MHz)=−104 dBm; gürültü (NF 3 dB)=−101 dBm; D=2 m çanak G=33,74 dBi, θ=3,5°, uzak alan 253,5 m (X) / 80 m (S); radar denklemi örneği P_r=−83,963 dBm, SNR=+9,037 dB, R_max=39,8 km; 2× menzil=16× güç; köşe reflektör 290,9 m²; ΔR(10 MHz)=14,99 m; R_belirsiz(10/4/1 kHz)=14,99/37,47/149,9 km; f_D(30/60/300 m/s X-bandı)=1901/3803/19010 Hz; S-bandı 30 m/s=600 Hz; v_unamb=78,9 m/s; kör hız=126,3 m/s; CA-CFAR α=21,94 (13,41 dB); dizi kazancı N=16=12,04 dB; AESA 400 eleman/5,08°/4 kW/400 W/1,143 kW/743 W; zarif bozulma −0,223/−0,458/−1,549 dB; tarama kaybı 60°=−3,01 dB; radar ufku 35,59/22,57/434,6/63,77 km; geometrik ufuk 30,84 km; SAR çözünürlükleri 0,5 m / 1,499 m.
Metin korumaları (20): 470 m² hatası, “√N?”, yanlış yıl okunuşları, “MenziI”, “dörmeyen/Hacim/suüstü”, 39,7 km ifadesi, CENK menzil ifadesi; ayrıca bağımsız incelemede yakalanan sabit açıklıkta frekans–kazanç hatası, “yüz kat sıkışır / 100× sıkışır”, “kör hızları seyreltir”, “hedef İHA”, “monotonda”, eski SAR görsel formülü ve “daha dar kazançlı” ifadesi geri dönmüyor.

## 5. Bağımsız İnceleme (ayrı inceleme oturumu) ve Kapatılan Bulgular

İçerik doğruluğu, Türkiye’ye özel sistem bilgileri (CENK, ÇAFRAD, AKREP, ALPER, MURAD, ALP, KALKAN), pedagoji ve terim tutarlılığı için bağımsız bir inceleme oturumu yürütüldü. Kapatılan başlıca bulgular:

| Bulgu | Yapılan düzeltme | Doğrulama |
|-------|-------------------|-----------|
| **Sabit açıklıkta frekans–menzil ilişkisi ters yazılmıştı** (ch02 anlatı/derinleşme/görsel ve ch01 derinleşme: “düşük frekansta kazanç artar, R_max ∝ √λ”) | Fizik düzeltildi: sabit fiziksel açıklıkta `G = 4πA_e/λ²` nedeniyle düşük frekans kazancı ve serbest uzay menzilini azaltır; `R_max ∝ √λ` yalnız kazanç sabitken (A_e ∝ λ²) geçerlidir. L/S avantajı büyük açıklık + yüksek güç + düşük yağmur/atmosfer kaybı olarak açıklandı; `ch02-s2` sesi yeniden üretildi | `verify-numbers` metin korumaları + yeni ses |
| **Bistatik radar denkleminde payda eksik 4π** | `P_r = P_t G_t G_r λ² σ_b / ((4π)³ R_t² R_r² L)` olarak düzeltildi; `R_t=R_r` limitinde monostatiğe indirgeniyor | İçerik incelemesi |
| **Faz dizisi hüzme formülünde cosθ₀ paydada değildi** | `θ_3dB ≈ 0,886 λ/(Nd cosθ₀)` olarak düzeltildi | İçerik incelemesi |
| **SAR yan açı çözünürlüğünde R çarpanı eksikti** (açısal/salınımsal birim karışıklığı) | Doğrusal çözünürlük `δ_az ≈ R·λ/(2L_s)`, açısal `λ/(2L_s) rad`, ideal stripmap `D/2` olarak ayrıştırıldı; görsel formüller güncellendi | `verify-numbers` + metin koruması |
| **Darbe sıkıştırma oranı 100× yazılmıştı** (BT = 100 µs × 10 MHz = 1000) | Anlatı “bin kat”, sahnede “1000×” yapıldı; `ch03-s4` sesi yeniden üretildi | Metin koruması + yeni ses |
| **Çift/üçlü MTI canceller’ın kör hızları seyrelttiği iddiası** | Sıfırların yine `f_D = n·PRF`’de kaldığı, çentiklerin derinleştiği; kör hızları PRF staggering/çoklu PRF’nin çözdüğü şeklinde düzeltildi; `ch04-s3` sesi yeniden üretildi | Metin koruması + yeni ses |
| **Çok yollu girişim deseninde faktör 2** (`cos²(π h sinθ/λ)` → lob aralığı 2× geniş) | `cos²(2π h sinθ/λ)` kullanıldı; S-bandı 30 m için lob aralığı ~0,1° ve 540 örnekleme | Görsel QA |
| **Phased lab/karşılaştırma hüzme değerleri** (N=16, 18°: 5,0°/6,8° yazılmıştı) | Düzgün ≈ 6,7°, Hamming ≈ 10,1° olarak düzeltildi | Lab canlı hesabı ile uyumlu |
| **MURAD’da SAR/ISAR atfı** | SAR, üreticinin Türkçe MURAD broşürü ve 2025 faaliyet raporuyla teyit edilip kaynak nüansıyla korundu; ISAR atfı kaldırıldı, SAR görüntüleme FULMAR ve hava radarlarıyla sınırlandı; `ch11-s3/s4` sesleri yeni ifadelerle yeniden üretildi | Metin koruması + yeni ses |
| **CENK 400-N “±100° elektronik sapma” ifadesi** | Resmî broşürdeki “100° electronical” toplam tarama sektörü olarak düzeltildi: “100° elektronik tarama sektörü (±50°)” | Görsel QA + derinleşme |
| **Menzil terimleri karışıklığı** (etkin/enstrümantasyon) | CENK 200-N, AKREP 100-N, ALPER 100/210-N için kaynak sürümüne göre “web: etkin / broşür: enstrümantasyon” dipnotu; altyazı anlatısı ALPER 100-N için “enstrümantasyon” olarak netleştirildi; `ch09-s2` sesi yeniden üretildi | Derinleşme + yeni ses |
| **AKREP-NI platformu** | İnceleme “ürün broşürü platform vermiyor” dedi; ASELSAN Dergi 120’deki “ilk olarak MİLGEM-5 kapsamında TCG İstanbul’a entegre edildi” ifadesi kaynak gösterilerek korundu, 2026 broşürünün platform adı vermediği not edildi | Kaynak kontrolü |
| **ALP 100-G / ALP 300-G sınıflandırması ve balistik iddiası** | ALP 100-G “alçak/orta irtifa hava gözetlemesi”; ALP 300-G “uzun menzilli erken ihbar; hava soluyan, ARM ve düşük RKA’lı hedefler” olarak netleştirildi; balistik tespit ifadesinin sayfa sürümüne göre değiştiği not edildi, SEİRS yazımı birleştirildi | Derinleşme + görsel |
| **ÇAFRAD 2018 canlı atış hedefi** | “hedef İHA” → “TUSAŞ ŞİMŞEK yüksek hızlı hedef uçağı” olarak düzeltildi (anlatı, derinleşme, tarihçe) | Metin koruması |
| **Terim düzeltmeleri** | “monotonda (monopulse)” → “monopulse (tek darbe)”; “gizli hüzme yayılımı” → “atmosferik kırılma ve çok yollu yayılım”; RKA örnek modeli ile metin tutarlı hâle getirildi; ch01 X-bandı 2 m anten ≈ 1° hüzme bilgisi düzeltildi | Görsel QA + metin koruması |
| **Deniz laboratuvarı** | 8 km ufkunun 391 km olduğu, 10 km’de 435 km’ye çıktığı prompt’a yazıldı; ALPER 100-N yüzey radarı hava hedefi değerlendirmesinden çıkarıldı; durum metni “ufuk + menzil ✓” yapıldı | Smoke testi + görsel QA |
| **Darbe laboratuvarı varsayılanı** | Varsayılan 1. hedef 30 km → 10 km (belirsiz olmayan menzil 14,9 km içinde); hedef belirsiz aralık dışına çıkarsa durum “Belirsiz aralık dışı: katlanmış ⚠” uyarısı veriyor | Smoke testi + görsel QA |

**Not edilen ancak değiştirilmeyen nokta:** MURAD 100-A için İngilizce broşürün bazı sürümlerinde SAR görüntüleme modu listelenmezken ASELSAN’ın Türkçe MURAD broşürü (09.2026) “Yüksek Çözünürlüklü Şerit Haritası ve Spot Işınlı SAR Görüntüleri”ni, 2025 Faaliyet Raporu ise “SAR imaging”i açıkça belirtir; bu nedenle SAR korunmuş, kaynak nüansı derinleşmeye eklenmiştir.

## 6. Bilinen Sınırlar / Notlar

- Görsel QA tek çözünürlükte (1600×900 sahne) ve 1440×900/1280×720 tarayıcıda yapıldı; mobilde arayüz uyarlanır, altyazılar videonun üstüne binmez; en iyi deneyim masaüstü/tam ekrandır.
- Tarayıcı kapsamı Chrome/Edge (Chromium) ile sınırlıdır; Firefox/Safari için ek duman testi önerilir.
- Askerî sistem değerleri üretici/basın beyanıdır; broşür sürümleri arasında farklar olabilir (uygulamada ve `KAYNAKCA.md`’de açıkça belirtilmiştir).
- Vite chunk boyutu uyarısı bilinçli kabul edildi.

*Bu rapor `docs/qa/` çıktıları, `tests/smoke.mjs`, `scripts/verify-numbers.mjs`, `npm run build` ve canlı GitHub Pages testine dayanır.*
