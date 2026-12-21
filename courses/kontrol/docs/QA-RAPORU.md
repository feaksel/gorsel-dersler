# QA RAPORU — Sıfırdan Kontrole

**Tarih:** 21 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, npm 11.13.0, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4
**Kapsam:** 13 bölüm / 55 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Tarihçe / Ayar Kartı), 6 laboratuvar, bölüm sonu ve final kartları, mobil/tablet yerleşimi, üretim derlemesi, hub kaydı.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|------|-------|-------|
| Görsel QA — 55 sahne (`%62` anı) | ✅ 55/55 render, **0 konsol hatası** | `docs/qa/ch00-s1.png` … `ch12-s4.png`, kontak sayfaları `docs/qa/sheets/sheet-ch00…12.jpg` |
| Kapak + UI ekran görüntüleri | ✅ 8/8 | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png`, `ui-ency-cheat.png` |
| Laboratuvar görüntüleri | ✅ 6/6 | `lab-pid.png`, `lab-rootlocus.png`, `lab-bode.png`, `lab-poleplace.png`, `lab-observer.png`, `lab-gimbal.png` |
| Cihaz rötuşu (390×844, 844×390, 768×1024, 1440×900) | ✅ Yatay taşma yok; mobil/tablet altyazı çakışması **0 px** | `docs/qa/device-metrics.json`, `dev-*.png` |
| Smoke testleri (`npm test`) | ✅ **144/144** — boş portta otomatik `vite build` + `vite preview` | `tests/smoke.mjs` |
| Sayısal doğrulama (`npm run verify`) | ✅ **184/184** (175 sayısal/veri + 9 metin koruması) | `scripts/verify-numbers.mjs` |
| Üretim derlemesi (`npm run build`) | ✅ Başarılı; JS 850,44 kB (gzip 271,31 kB), CSS 82,60 kB (gzip 22,98 kB) | `dist/` |
| Hub kaydı (`build-site.mjs --only=kontrol --skip-install`) | ✅ Başarılı; `course.json` + `hub/cover.webp` | `_site/courses/kontrol/` |
| `hub/cover.webp` | ✅ 1200×675 WebP, **36,3 KB** (≤ 120 KB) | `hub/cover.webp` |
| Konsol hataları | ✅ Sıfır (QA ve smoke testleri boyunca) | `docs/qa/console-errors.log` oluşmadı |

> Vite'ın ">500 kB chunk" uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yükleniyor; tamamı yerel varlıklardan geliyor (CDN yok).

### Ortam / komutlar

```bash
npm run verify                                   # 184 kontrol (sayısal/veri + metin korumaları)
npm test                                         # 144 Playwright smoke testi (build + boş portta preview)
npm run qa:shots -- --all --ui --labs --devices  # 55 sahne + kapak + UI + 6 lab + cihazlar → docs/qa/
npm run build                                    # üretim paketi
node ../../scripts/build-site.mjs --only=kontrol --skip-install   # hub kaydı doğrulaması
```

QA ve smoke betikleri **sabit port kullanmaz**: `net.createServer().listen(0)` ile boş port bulunur, `vite preview --host 127.0.0.1 --port <boş> --strictPort` başlatılır, iş bitince süreç öldürülür.

---

## 2. Görsel Rötuş Tur 1 — Bulgular, Düzeltmeler, Doğrulama

Tüm 55 sahnenin `%62` kareleri kontak sayfaları hâlinde tek tek incelendi; kapak, UI ekranları, 6 lab ve cihaz görüntüleri ayrıca değerlendirildi. Bulgu → düzeltme → doğrulama kaydı:

### Ortak çizim kiti, kapak ve navigasyon
| Alan | Bulgu | Düzeltme | Doğrulama |
|------|-------|----------|-----------|
| `kit.js` grafik | Dikey eksen etiketi (`yLabel`) düşey çizilmiyor, bazı seriler/alanlar çizim dikdörtgeninin dışına taşıyordu | `yLabel` 90° döndürüldü; `series`/`area` çizim dikdörtgenine kırpıldı; x ekseni etiket/çentik aralığı düzeltildi | Tüm grafikli sahnelerin yeni kareleri |
| `kit.js` `complexPlane` | `circle` modunda birim çember elipsleşiyor, bölge etiketi özel alt metinlerle çakışıyordu | Eşit ölçekli `circle` hesabı; `regionLabel` seçeneği (varsayılan açık) eklendi | ch02-s3, ch03-s2, ch04-s4, ch08-s3, ch10-s1 |
| `cover.js` | Basamak şeridi sol içerikle çakışıyor, `jω` etiketi eğrilerin üstünde kalıyor, dallar zayıf; `K = 14.8` / `t = 1.80 sn` ondalık noktası | Şerit sağ alta alındı, `jω` etiketi taşındı, dallar güçlendirildi; Türkçe virgül formatı | `docs/qa/cover.png`, `hub/cover.webp` |
| `hub/cover.webp` | Dosya yoktu; `verify` bu kontrolle kırıktı | `cover.png`'den PIL ile 1200×675 WebP (q86) üretildi | `verify` 184/184; 36,3 KB |

### Bölüm 00–04
| Sahne | Bulgu | Düzeltme | Doğrulama |
|-------|-------|----------|-----------|
| ch00-s3 | "Bugün aynı fikir" kartında `görüş hattını takip et` alt metni kart kenarından taşıyordu | `görüş hattı` olarak kısaltıldı | `ch00-s3.png` |
| ch01-s1…s5 | Yerleşim/legend/eksen çakışmaları (denge denklemi kartları, RC ve motor grafikleri, teğet doğrusu, ters sarkaç fotoğrafı + s-düzlemi) | Tur öncesi düzeltmeler doğrulandı; motor grafiği başlık/legend ve sarkaç fotoğrafı yerleşimi sabitlendi | `ch01-s1…s5.png` |
| ch02-s3 | 3. mini grafik başlığı `(kalıcı salınım)` sağ üstteki `Marjinal: sabit genlik` notuyla üst üste biniyordu | Başlık `SANAL EKSEN p = ±j2 → cos(2t)` olarak kısaltıldı; not sağ üstte korundu | `ch02-s3.png` (yakın kırpma) |
| ch03-s2 | `KARARLI BÖLGE` etiketi alt açıklama satırıyla çakışıyordu | `regionLabel: false`; alt açıklama tek satıra sığdırıldı | `ch03-s2.png` |
| ch03-s3 | `tp` etiketi x ekseni çentiklerinin üstüne biniyordu | Tepe işaretinin altına, `aşma` etiketinin ikinci satırına alındı; alt açıklama genişliği sınırlandı | `ch03-s3.png` |
| ch03-s4 | Routh tablosunda `1,00` / `8,00` sütunları üst üste biniyor, başlıklar hizasız ve `s¹` satırı taşıyordu | Sütun konumları (satır / 1. sütun / 2. sütun / işaret) ve satır aralıkları yeniden yazıldı; karar metinleri kısaltıldı | `ch03-s4.png` |
| ch04-s1 | `p₂ = −2` etiketi ayrılma açıklamasıyla çakışıyordu | Etiket eksenin üstüne alındı | `ch04-s1.png` |
| ch04-s2 | 180° asimptotu ters yöne çiziliyor, 60°/300° ışınları panel dışına taşıyordu; `merkez σa` etiketi kutup etiketlerine biniyordu | Yön düzeltildi; ışınlar çizim dikdörtgenine kırpıldı; merkez etiketi kutup etiketlerinin üstüne alındı | `ch04-s2.png` |
| ch04-s3 | Sağ karar kutusu taşıyor; `s = jω` paneli tek satırda sıkışıyordu; basamak cevabı lejantı grafik içindeydi | Karar metinleri kısaltıldı; `(jω)³ + 6(jω)²` / `+ 8jω + K = 0` iki satıra bölündü; lejant grafik altına alındı, grafik kısaltıldı | `ch04-s3.png` |
| ch04-s4 | Kök yer dalları iki s-düzlemi panelinin de dışına taşıyordu; PD basamak cevabı hatalıydı (aşağıda §3) | `drawBranches` ve `glowAlong` çizim alanına kırpıldı; `tfStep` düzeltildi; iki `complexPlane` çağrısında `regionLabel: false` | `ch04-s4.png` (yeni çekim: kesik dallar, doğru P/PD eğrileri) |

### Bölüm 05–08
| Sahne | Bulgu | Düzeltme | Doğrulama |
|-------|-------|----------|-----------|
| ch05-s2 | Bode canlı okuma kutusu ve asimptot kuralları yoğundu | Okuma kutusu başlık altına sabitlendi; kurallar paneli nefes payıyla yenilendi | `ch05-s2.png` |
| ch05-s3 | Alt yorum satırı x ekseni etiketiyle çakışıyordu | Sağ panel yüksekliği 272 px, alt grafik 258 px, yorum 741 px'e alındı | `ch05-s3.png` |
| ch05-s4 | Nyquist eğrisi ve ω işaretleri çizim aralığının dışına savruluyordu; `ω=0⁺` ve `−K/8` işaretleri okunmuyordu | K aralığı 3,6–9,4'e, eksenler −3,2…10,6 × ±7,2'ye ölçeklendi; işaretler `1 / 1,5 / 2 / 3 / 5`, hareketli ω 0,66–4,7 rad/s; `−K/8` kesişimi ve `−1` noktası ayrı etiketlendi; `regionLabel: false` | `ch05-s4.png` |
| ch05-s5 | PM özet satırı x ekseni çentikleriyle çakışıyordu | Grafik yüksekliği 522 px'e çekildi; özet satırı alta (738 px) alındı | `ch05-s5.png` |
| ch06-s1 | **Bölüm 06'da fotoğraf sahnesi yoktu**; `Kp ↑` eksi sütunu panelden taşıyordu | s1'e Sperry Gyroscope fabrikası fotoğraf kartı + "NEDEN PID?" notu eklendi (grafik 650 px'e daraltıldı); eksi sütun metinleri kısaltılıp 15 px'e çekildi | `ch06-s1.png` |
| ch06-s3 | Gürültü grafiği lejantları eğrilerin üstündeydi; statik `Kd=0` etiketi cursor balonuyla çakışıyordu | Gürültü grafiği 130 px'e kısaltıldı, lejantlar altına (606 px) alındı; statik etiket grafik sol üstüne sabitlendi | `ch06-s3.png` |
| ch06-s4 | Anti-windup geri besleme çizgisi türev bloğu ve metinle iç içeydi | Geri besleme limiter altından (y 500) integral bloğu altına (x 345) temiz bir dikdörtgen yolla çekildi; `u_sat − u_raw` ve formül ayrı satıra alındı | `ch06-s4.png` |
| ch06-s5 | AMIGO sonuç kutusu, grafik lejantları ve "AYAR ARAÇ KUTUSU" 2×2 kartları üst üste biniyordu | Grafik 300 px'e kısaltıldı; lejantlar 508/532; araç kutusu 552–748 aralığına 2×2 genişletildi; AMIGO satırı 13,5 px | `ch06-s5.png` |
| ch07-s1 | Üst diyagramda Gd/Gff blokları başlıkla çakışıyor, lejantlar grafik içinde duruyordu | Diyagram iki satırlı (bozucu y 264, ana yol y 328) yeniden çizildi; lejantlar başlık bandına (y 504) alındı | `ch07-s1.png` |
| ch07-s2 | Kaskad diyagramı sıkışık, iç/dış geri besleme yolları ve bozucu oku karmaşıktı | Dış PI → iç toplam → İç P → Vana+akış → Isı değiştirici; ayrı iç/dış geri besleme yolları, net bozucu oku ve 3 satırlık kural notu | `ch07-s2.png` |
| ch07-s3 | g1 lejantları eğrilerle, g2 lejantı başlıkla çakışıyordu; tablo başlıkları ve alt not taşıyordu | g1 lejantları başlık bandına; g2 başlığı `zamanlanmış vs sabit PI` olarak kısaltılıp lejantlar sağa alındı; tablo 5 sade sütun (Kp, Ki) + 2 satır alt not; anlık kazanç kartları genişletildi | `ch07-s3.png` (yakın kırpma) |
| ch07-s4 | Mod değişimi dikey çizgisi integral diyagramının içinden geçiyor, paragraf kırmızı panelle çakışıyordu | Zaman çizelgesi 330 px'e, diyagram 396 px'e ayrıldı; paragraf 3 satıra sınırlandı; kırmızı panel 646–722 aralığına alındı; sağ grafik lejantları başlık bandına taşındı | `ch07-s4.png` |
| ch08-s2 | Başlıkta `MERtebe` yazım hatası; karar metinleri taşıyordu; kontrol edilemeyen mod bloğu sıkışmıştı | `KARAR — TAM MERTEBE`; karar metinleri 14,2 px; blok `Kontrol edilemeyen kararsız mod` + alt satır `hiçbir kazançla kurtarılamaz` | `ch08-s2.png` |
| ch08-s3 | `KARARLI BÖLGE` alt metinle çakışıyor; `x₂(t)` eğrisi −0,35 sınırında kırpılıyordu | `regionLabel: false`; y aralığı −0,6…0,55 | `ch08-s3.png` |
| ch08-s4 | `k₁/k₂` lejantları ve `R ↑ → …` notu alt grafiğin içindeydi; CANLI DENGE K değeri panel kenarına dayanıyordu | Lejantlar başlık satırına alındı; alt grafik başlığı kısaltıldı; canlı kartlar 156 px alt panellere taşındı (K değeri 18,5 px); Bryson metni 3 satır | `ch08-s4.png` |
| ch08-s5 | AYRILMA İLKESİ diyagramı panel dışına taşıyor ve gözlemci kutusu paragrafla çakışıyordu; kontrol çabası lejantı eğrilerin üstündeydi | Kompakt diyagram: `r → N_bar → Σ → Tesis → y`, `−K` ve `Gözlemci L` alt satırı, `x̂` ve `ölçüm y` yolları; lejant başlık bandına | `ch08-s5.png` |

### Bölüm 09–12 ve laboratuvarlar
| Sahne / lab | Bulgu | Düzeltme | Doğrulama |
|-------------|-------|----------|-----------|
| ch09-s1 | Orta panelde `ω` metinleri türev kutusuyla çakışıyordu; grafik lejantları eğrilerin üstündeydi; "İKİ BÜYÜK AİLE" paneli sıkışıktı | Motor ikonu küçültülüp sola, θ etiketi altına, ω metni sağ üste, türev kutusu altına, gözlemci şeridi en alta yerleştirildi; lejantlar başlık bandına; aile kartları 512–748 aralığına büyütüldü | `ch09-s1.png` |
| ch09-s2 | Üst gözlemci diyagramı sıkışık; L bloğu `y − ŷ` etiketiyle çakışıyordu | İki satırlı diyagram: üstte Tesis + toplam + L, altta Gözlemci; `ŷ = Cx̂` dalı, `x̂` çıkışı ve alttan düzeltme yolu ayrı; not başlık satırına alındı | `ch09-s2.png` |
| ch09-s3 | Şablon lejantları eğrilerle, küçük z-düzlemi paneli sıkışık ve başlıkla çakışıyordu; alt panel metni taşıyordu | Lejantlar başlık bandına (y 240); alt sol panel 492–748 aralığına düzenlendi; minik z-düzlemi yerine özel kompakt çizim (birim çember + üç kutup + renk kodlu açıklamalar) | `ch09-s3.png` |
| ch09-s4 | Grafik lejantları eğrilerin içindeydi | Her iki grafikte lejantlar başlık satırına alındı; alt grafik başlığı kısaltıldı | `ch09-s4.png` |
| ch10-s1 | `KARARLI BÖLGE` / özel alt metin çakışması | `regionLabel: false` + eşit ölçekli birim çember | `ch10-s1.png` |
| ch10-s2 | ZOH şematik döngüsünde geri besleme yolu eksikti; `B_d` formülü panelden taşıyordu | `y(t)` çıkışından `T ile örnekle` etiketiyle D(z) altına dönen ok eklendi; `B_d = (∫₀ᵀ e^(Aτ) dτ)·B` 22 px'e küçültüldü | `ch10-s2.png` |
| ch10-s3 | Tablo denklemleri sıkışıyor, `SAYISAL ÖRNEK` alt satırı taşıyordu | Denklemler `u[k] = … + (Kd/T)Δe[k]` / `Δu[k] = … + (Kd/T)Δ²e[k]` biçiminde kısaltıldı, hücreler 3 satırlık düzene geçti; alt not kısaltıldı | `ch10-s3.png` |
| ch10-s4 | Faz marjı grafiğinde y ekseni 0, 13, 26… gibi tekil çentikler gösteriyordu; alt not yalnız kalıyordu | Aralık 0–60, 4 çentik (15'lik); grafik 480 px'e büyütüldü, başlık altına G(s) notu alındı | `ch10-s4.png` |
| ch11-s1 | Grafik lejantları başlıkla/eğrilerle çakışıyordu; alt not panelden taşıyordu | Lejantlar başlık bandına alındı (doğrusal, A değeri, N(A), PID+windup); alt not `mavi: ideal · kırmızı: windup · yeşil: anti-windup` olarak kısaltıldı | `ch11-s1.png` |
| ch11-s2 | Röle geri besleme şeması karmaşık ve gecikme kutusu çizgilerle iç içeydi; N(A) formülü tek satırda taşıyordu | Şema sadeleştirildi (e → Röle → Tesis, alttan gecikmeli dönüş, `gecikme τ = 0,5 sn`); `N(A)` iki satıra bölündü; simülasyon notu sığdırıldı | `ch11-s2.png` |
| ch11-s3 | `s = 0 (kayan yüzey)` etiketi grafik dışına (başlığın üstüne) çiziliyordu | Grafik içi sağ üst köşeye alındı; alt sağ panel metni 13,6 px / 3 satır | `ch11-s3.png` |
| ch11-s4 | Oran kontrolünde toplam düğümü ve B PI bloğu B debisi bloğunun üstüne biniyordu | Panel yeniden yerleşti: `A → ×k → Σ → B PI → B debisi`, B geri beslemesi alttan Σ'ya; kullanım notları 350/374 px | `ch11-s4.png` |
| ch12-s1 | İnceleme: gimbal fotoğrafı, illüstrasyon ve grafik temiz | Değişiklik gerekmedi (yeni karede doğrulandı) | `ch12-s1.png` |
| ch12-s2 | Quadrotor motorları alt tork formülüyle çakışıyordu; kaskad okları kısa ve geri besleme açıklamasızdı; 6-DOF formülü taşıyordu | İllüstrasyon R=72 ile küçültüldü, tork özeti iki satıra bölündü; kaskad okları blok aralıklarını dolduracak şekilde uzatıldı ve Mikser→Açı geri besleme yolu eklendi; formül `T = b·Σωᵢ² · τ = d·b(fark) · m v̇ = …` olarak kısaltıldı | `ch12-s2.png` |
| ch12-s3 | PN simülasyonu 6 saniyede kesildiği için hedefe ulaşmadan bitiyor, tüm N değerleri yüzlerce metre ıskalama gösteriyordu | Simülasyon kapağı 12 s'ye çıkarıldı; N=1 → 155,8 m, N=3/4/5 → 16,7 / 16,1 / 14,9 m (isabet, ✓ işareti); başlık lejantları eklendi | `ch12-s3.png` |
| ch12-s4 | Özet satırları ve kontrol çabası/otopilot grafiği lejantları taşıyordu; otopilot kapalı eğrisi ±16°'yi aşıp kırpılıyordu | Özet açıklamaları kısaltıldı, soru satırı sığdırıldı; grafik ±20° / 4 çentik; lejantlar başlık bandına alındı | `ch12-s4.png` |
| Lab — PID / Root Locus | Genel yerleşim ve okumalar kontrol edildi | Değişiklik gerekmedi; yeni karelerde okumalar ve grafikler temiz | `lab-pid.png`, `lab-rootlocus.png` |
| Lab — Bode | Kart etiketi `A.K/Kc` belirsizdi | `K_CRITIK` olarak netleştirildi, legend/etiketler hizalandı | `lab-bode.png` |
| Lab — Pole Atama | Kutup haritası lejantı ve K kutusu taşıyordu | Lejant alt satıra alındı; K kutusu genişletildi | `lab-poleplace.png` |
| Lab — Gözlemci & Kalman | `P elipsi` mini paneli `[K₁, K₂]` değer sütununa biniyordu | Değer sütunu 204 px'e, elips paneli 106 px genişlikle sağa kaydırıldı; ölçekleme güncellendi | `lab-observer.png` (yakın kırpma) |
| Lab — Gimbal | Sağ üst başarı kartı ve alt satır yoğundu | Panel/okuma yerleşimi doğrulandı; 6 lab da mobilde tek sütuna indi | `lab-gimbal.png` |

---

## 3. Doğruluk Rötuşu (Kod ve Hesap Bulguları)

| # | Bulgu | Kök neden | Düzeltme | Doğrulama |
|---|-------|-----------|----------|-----------|
| 1 | **`tfStep` PD/D sıfırlı transfer fonksiyonlarında yanlış cevap üretiyordu** (ch04-s4 PD basamak eğrisi 1,7'de doyuyordu; kök yer labındaki sıfır ekli sistemlerin basamak cevabı da etkileniyordu) | Gözlenebilir kanonik gerçeklemede giriş vektörü `q_i = b_i` alınmıştı; payda `s` terimi taşıyan paylar için `q_i = c_i − Σ a_k q_{i−k}` (ve `d0` ayrıştırması) gerekir. Bu eksiklik PD payında `K(s+9)` gibi hatalı bir pay üretiyordu (`K(s+3)` yerine) | `src/labs/calc.js`: `d0` ayrıştırması ve `q` özyinelemesi eklendi | Bağımsız SciPy referansıyla Kc = 2…26 için P ve PD basamak tepe/son değerleri birebir eşleşti (ör. Kc=17,3: P tepe 1,422, PD tepe 1,332, PD son 1,000); `ch04-s4.png` ve kök yer labı yeniden çekildi |
| 2 | Kök yer eğrisi dalları (ch04-s2/s4) ve asimptot ışınları çizim panelinin dışına taşıyordu | `drawBranches` / `glowAlong` ve asimptot çizgileri kırpma uygulamıyordu | `ctx.clip()` ile çizim dikdörtgenine kırpma; `glowAlong` noktaları aralık dışındaysa çizilmiyor; asimptotlar `clipRay` ile kesiliyor | `ch04-s2.png`, `ch04-s4.png` |
| 3 | Nyquist sahnesinde eğri ve işaretler aralık dışına taşıyor, `ω=0⁺`/`−K/8` görünmüyordu | K 3–9,2 için eğri ±7 birime ulaşıyor, eksen ±1,8'de kalıyordu; seçilen ω işaretleri K'ya göre dışarı düşüyordu | K 3,6–9,4; eksen −3,2…10,6 × ±7,2; işaretler 1/1,5/2/3/5; −K/8 kesişimi işaretlendi; panel metni `0 ya da 2 sarım` ile güncellendi | `ch05-s4.png`; `verify` Nyquist K_kritik=8 ve ω=√3 |
| 4 | Tarihçe/arşiv: `inverted-pendulum.webp` bir "BAND STOP FILTER" diyagramı çıktı | Commons dosyası yanlış seçilmişti | `File:Balancer with wine 3.JPG` (ClarkH, CC BY-SA 3.0) ile değiştirildi; `fetch_images.py` ve `_downloads.json` güncellendi | `ch01-s5.png`, `ui-ency-timeline.png`, `verify` fotoğraf sayımı |
| 5 | Bölüm 06'da brief'in istediği fotoğraf sahnesi yoktu (00, 01, 06, 08, 09, 12 → ≥7 sahne) | `ch06` yalnızca diyagram/grafik içeriyordu | `ch06-s1`'e `sperry-factory.webp` (Jim.henderson, CC0) fotoğraf kartı eklendi → 6 bölümde 9 fotoğraflı sahne | `ch06-s1.png`; `verify` |
| 6 | PN güdüm simülasyonu 6 sn'de kesiliyordu | Hedefe varış ~7,6 sn | 12 sn kapağı; N=3/4/5 isabet, N=1 ıskalama 155,8 m | `ch12-s3.png`; `verify` PN kontrolleri |
| 7 | `cover.js` sayı biçimi | `toFixed` ondalık nokta veriyordu | Virgülle değiştirildi (`K = 12,9`, `t = 1,80 sn`) | `cover.png`, `hub/cover.webp` |

---

## 4. Smoke Testi Kapsamı (`tests/smoke.mjs` — 144 kontrol)

`npm test` önce `vite build` çalıştırır, boş portta `vite preview` başlatır ve test bitiminde sunucuyu kapatır; tüm testler tek tarayıcı oturumunda sıfır konsol/page hatasıyla tamamlanır.

1. **Veri bütünlüğü ve kapak (15):** 13 bölüm, 55 sahne, 55 manifest kaydı, toplam anlatım 2747,0 sn (45:47), `yazgi-tts-1` / `male-01`, 6 lab, en az 6 bölüm lab bağlantılı (8), 26 soru (her bölüm ≥2), derinleşme ≥60 bin karakter, 167 terim, 15 tarihçe durağı, ≥10 fotoğraflı durak (12), kapak açık, başlık görünür, kapak sayaçları 13/55, `localStorage` anahtarı `gorsel-dersler-kontrol-v1`.
2. **Başlat / oynat / duraklat (5):** kapaktan başlatma, otomatik oynatma, sinema erişilebilirliği, `#btn-play` ile duraklatma, `Space` ile yeniden başlatma.
3. **Sahne gezinme (7):** ileri/geri düğmeleri, `Shift+→` / `Shift+←`, `N` kısayolu, `→` / `←` ile ±5 sn sarma.
4. **Zaman çizelgesi (3):** 3 dilimli bölüm 00 çizelgesi, 3. segmente tıklayınca sahne 3'e atlama, tıklanan noktaya yakın zamana konumlanma.
5. **Konsol & kısayollar (16):** hız düğmesi, odaklı düğmede `Space`'in düğmeyi etkinleştirip global oynatmayı tetiklememesi, CC, `C`, `M` (iki kez), `S`, hızın 1×'e dönmesi, altyazı kelime doluluğu, karaoke (tek aktif parça + tek güncel kelime), altyazı görünürlüğü, `B`, `D`, `L`, `Esc`.
6. **Ansiklopedi (22):** derinleşme çekmecesi, KaTeX formülleri, `.deep` içeriği, çözümlü örnek/hata kutusu; mini test 2 soru, doğru cevaplarla **2/2**, 2 açıklama, doğru seçenek işaretleri, `localStorage` kaydı; sözlük 167 terim, "Kalman" araması daraltma; tarihçe 15 durak, 12 görsel, ilk görselin gerçekten yüklenmesi (`naturalWidth > 0`), görsel–metin sütunu taşma kontrolü; **Ayar Kartı** sekmesi (PID saha föyü + KaTeX); `Esc` ile kapatma.
7. **Bölümler çekmecesi (3):** 13 kart, karta tıklayınca bölüm 04'ün açılması + çekmece kapanması, aktif bölüm etiketi.
8. **6 laboratuvar (6 × 4 = 24):** her lab için açılış + canvas + kontrol sayısı, gezinmede aktiflik, slider/preset etkileşimi, kapatma.
9. **Lab hesap kontrolleri (14):**
   - PID: `Z-N PID` düğmesi Kp≈1,91 yükler ve `Kp 1,91` önerisi görünür.
   - Kök Yer: `s(s+2)(s+4)` → K_kritik **48,00**; `s(s+2)` → **∞**; K sürgüsü %95 → K ≈ 76.
   - Bode: 4 kutuplu ön ayar ve kazanç artışı PM'yi değiştirir; PM/GM okumaları birimli.
   - Kutup Atama: ζ 0,7→0,3 K ve yerleşmeyi değiştirir; `det Wc = −1,00` korunur.
   - Gözlemci & Kalman: R artışı Kalman kazancı K₁'i küçültür; gözlemci kutbu p, Luenberger RMSE'sini değiştirir.
   - Gimbal: ileri besleme 0→1 RMS hatasını %25'ten fazla azaltır; FF okuması `1,00×`.
   - Lab gezinme çubuğu (PID→Bode), başlık güncellemesi, "İlgili bölümü aç" (Bölüm 04), kapat düğmesi.
10. **Bölüm sonu kartı (4):** bitişte kart, "Sıradaki durak", "Sonraki Bölüm" ile 01'e geçiş, kartın gizlenmesi.
11. **Final kartı & devam (5):** "YOLCULUK TAMAMLANDI", yeniden başlat düğmesi, kapağa dönüş, yenileme sonrası "Kaldığınız yerden devam et", 03/2'ye dönüş.
12. **Cihazlar (3 viewport × 7 + 6 mobil lab = 27):** her viewport için kapak taşması, iki sahnede (`ch00-s2`, `ch12-s4`) yatay taşma + altyazı çakışması, Ansiklopedi çekmecesi iç taşması, PID lab taşması; ayrıca 390×844'te 6 labın tamamı yatay taşmaz.
13. **Konsol / sayfa hataları (1):** test boyunca 0 hata.

---

## 5. Cihaz ve Yerleşim Kontrolleri (`docs/qa/device-metrics.json`)

| Cihaz | Viewport | Yatay taşma | Sahne çerçevesi | Altyazı | Çakışma | Ansiklopedi / Lab |
|-------|----------|-------------|-----------------|---------|---------|-------------------|
| Mobil dikey | 390×844 | Yok (`sw 390 = iw 390`) | 8–382 × 258–468 | 8–382 × 478–556 | **0 px** | Gövde 389/389; lab 390/390 |
| Mobil yatay | 844×390 | Yok (`sw 844 = iw 844`) | 218–626 × 47–277 | 52–792 × 283–319 | **0 px** | Gövde 591/591; lab 844/844 |
| Tablet dikey | 768×1024 | Yok (`sw 768 = iw 768`) | 15–753 × 248–662 | 15–753 × 674–750 | **0 px** | Gövde 591/591; lab 768/768 |
| Masaüstü | 1440×900 | Yok (`sw 1440 = iw 1440`) | 78–1362 × 76–798 | 136–1304 × 730–781 | 51,6 px* | Lab 1194/1194 |

\* Masaüstünde altyazı katmanı, canvas'ın **altyazıya ayrılmış alt bandına** (mantıksal y 760–900; sahne içeriği en fazla y 748'e kadar çizilir) bilinçli olarak yerleşir. Mobil ve tablette altyazı sahne çerçevesinin dışına, konsolun altına taşınır; ölçülen çakışma 0 px'dir. Smoke testi bu iki sınıfı ayrı ayrı doğrular.

Ayrıca 390×844'te 6 laboratuvarın tamamı yatay taşmaz; Ansiklopedi çekmecesinde `body.scrollWidth ≤ clientWidth + 2` sağlanır.

---

## 6. Görsel Rötuş Tur 2 (Son Doğrulama)

Tur 1 düzeltmelerinden sonra tüm bölümler yeniden çekildi (`--all --ui --labs --devices`) ve bulgular tekrar incelendi. İkinci turda kalan/oluşan bulgular:

| Bulgu | Düzeltme | Doğrulama |
|-------|----------|-----------|
| ch02-s3: 3. mini grafik başlığı sağ üst notla çakışıyordu | Başlık kısaltıldı | `ch02-s3.png` yakın kırpma |
| ch04-s2: asimptot ışınları panel dışına taşıyordu | `clipRay` ile çizim dikdörtgenine kırpma | `ch04-s2.png` |
| ch04-s4 / lab-rootlocus: PD eğrisi hatalı ve dallar panel dışına taşıyordu | `tfStep` `q` özyinelemesi; `drawBranches` clipping | `ch04-s4.png`; bağımsız SciPy karşılaştırması |
| ch07-s3: grafik başlığı `(aynı v)` lejantla çakışıyordu | Başlık `zamanlanmış vs sabit PI`, lejantlar 1190/1302 px'e kaydırıldı | `ch07-s3.png` yakın kırpma |
| ch11-s1: `— doğrusal (doyumsuz)` başlıkla birleşiyordu | Lejant x=386'ya alındı | `ch11-s1.png` |
| ch12-s3: isabet satırları küçük değerlerle ayırt edilemiyordu | Değerlere `✓` ve yeşil renk eklendi | `ch12-s3.png` |
| Lab-observer: P elipsi değer sütunuyla çakışıyordu | Panel 106 px'e daraltılıp sağa kaydırıldı | `lab-observer.png` yakın kırpma |
| Kapak sayı biçimi (nokta) | Virgül formatı | `cover.png`, `hub/cover.webp` |
| Smoke testi beklentisi: "6 bölüm lab bağlantılı" | 8 bölüm 6 laba bağlı (PID üç bölümde, Bode iki bölümde) | `npm test` 144/144 |

Tur 2 sonunda tüm 55 sahne, kapak, 7 UI ekranı, 6 lab ve 4 cihaz görünümü **0 konsol hatası**yla yeniden üretildi.

---

## 7. Kapsam Dışı Bırakılanlar / Notlar

- Tarayıcı matrisi: Chrome headless (Playwright-core). Firefox ve Safari için ek duman testi yapılmadı; CSS/JS standart API'lerle sınırlıdır.
- Ses dosyaları QA'da çalınmadı (headless `--mute-audio`); manifest süreleri, dosya varlığı ve MP3 sayımı `verify` ile doğrulanır. Tüm sesler üretimden sonra 0,95× `atempo` ile yeniden zamanlanmış ve manifest buna göre ölçeklenmiştir (55 sahne, 2747,0 sn).
- `prefers-reduced-motion` sahne çizicilerinin tamamında ayrı test edilmedi; dekoratif parçacıklar ve geçişler için korunur.
- Hub kartı `course.json` + `hub/cover.webp` üzerinden otomatik oluşur; `build-site.mjs --only=kontrol --skip-install` ile yerel olarak doğrulandı.
