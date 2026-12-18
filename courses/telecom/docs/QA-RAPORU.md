# QA RAPORU — Sıfırdan Gigabit'e

**Tarih:** 16 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, npm 11.13.0, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4
**Kapsam:** 13 bölüm / 60 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Tarihçe), 6 laboratuvar, bölüm sonu ve final kartları, üretim derlemesi.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|------|-------|-------|
| Görsel QA — 60 sahne (`%62` anı) | ✅ 60/60 render, **0 konsol hatası** | `docs/qa/ch00-s1.png` … `ch12-s4.png`, kontak sayfaları `docs/qa/_sheet-all-c00…c12.jpg` |
| Kapak + UI ekran görüntüleri | ✅ 6/6 | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png` |
| Laboratuvar görüntüleri | ✅ 6/6 | `lab-fourier.png`, `lab-modulation.png`, `lab-sampling.png`, `lab-shannon.png`, `lab-qam.png`, `lab-linkbudget.png` |
| Smoke testleri (`npm test`) | ✅ **89/89** — geliştirme sunucusu ve `dist/` önizlemesi (port 4174) üzerinde ayrı ayrı | `tests/smoke.mjs` |
| Sayısal doğrulama (`npm run verify`) | ✅ **37/37** sayısal kontrol + **8/8** metin koruması | `scripts/verify-numbers.mjs` |
| Üretim derlemesi (`npm run build`) | ✅ başarılı; JS 946,81 kB (gzip 317,52 kB), CSS 80,68 kB (gzip 22,63 kB) | `dist/` |
| Konsol hataları | ✅ sıfır (QA ve smoke testleri boyunca) | `docs/qa/console-errors.log` oluşmadı |

> Vite'ın “>500 kB chunk” uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yükleniyor; ilk yükleme yerel olduğundan gecikme yaratmıyor.

### Ortam / komutlar

```bash
npm run dev                                # 127.0.0.1:4173
npm run qa:shots -- --all --ui             # 60 sahne + kapak + UI + 6 lab → docs/qa/ ; konsol hatalarını toplar
npm test                                   # 89 Playwright smoke testi (dev sunucu ya da dist önizlemesi)
npm run verify                             # 37 sayısal kontrol + 8 içerik metni koruması
npm run build && npm run preview           # üretim paketi doğrulaması
```

QA betiği headless Chrome'un CSS geçişlerini dondurması nedeniyle ekran görüntüsü öncesi `transition/animation: none` enjekte eder; gerçek tarayıcıda geçişler normal çalışır.

## 2. Smoke Testi Kapsamı (89 kontrol)

1. **Veri bütünlüğü & kapak (8):** 13 bölüm, 60 sahne, 60 manifest kaydı, toplam anlatım 2894,0 sn (48:14; `erkamk/yazgi-tts-1` `male-01` yerel erkek ses + yayın mastering'i), her bölümde ≥2 quiz ve derinleşme içeriği, kapak açık.
2. **Başlat / oynat / duraklat (5):** kapaktan başlatma, otomatik oynatma, `#btn-play`, `Space` ile yeniden başlatma, sinema görünürlüğü.
3. **Sahne gezinme (4):** ileri/geri düğmeleri, `Shift+→` / `Shift+←`.
4. **Zaman çizelgesi (2):** segmente tıklayınca ilgili sahneye atlama ve tıklanan orana yakın zamana konumlanma.
5. **Konsol & kısayollar (13):** hız döngüsü, CC, `C`, `M`, `S`; altyazı kelimelerinin dolu ve görünür olması; `B` (Bölümler), `D` (Derinleşme), `L` (Laboratuvar) ve `Esc` kısayolları; odaklı bir düğmede `Space`’in global oynatmayı değil düğmenin kendi işini etkinleştirmesi.
6. **Ansiklopedi (14):** KaTeX'li derinleşme, 2 soruluk mini test, doğru cevaplarla **2/2** skor, açıklamalar, doğru seçenek işaretleri, `localStorage` kaydı, sözlük 154 terim + arama (“Shannon”), tarihçe 18 durak + görseller + görselin metin sütununa taşmadığı yerleşim kontrolü, `Esc` ile kapatma.
7. **Bölümler çekmecesi (3):** 13 kart, karta tıklayınca bölümü açma + çekmeceyi kapatma, aktif bölüm güncellemesi.
8. **6 laboratuvar (33):** her biri için açılış + canvas + kontrol sayısı, gezinmede aktiflik, slider/segment etkileşimi, kapanış; ayrıca gezinme çubuğuyla lab değiştirme, başlık güncellemesi, “İlgili bölümü aç” ile QAM bölümüne geçiş ve link bütçesi labında negatif SNR’de Shannon kapasitesinin pozitif kalması.
9. **Bölüm sonu kartı (4):** bitişte kart, “Sıradaki durak” metni, “Sonraki Bölüm” ile 01'e geçiş, kartın gizlenmesi.
10. **Final kartı & devam (5+):** Bölüm 12 sonunda “YOLCULUK TAMAMLANDI”, yeniden başlat düğmesi, kapağa dönüş, sayfa yenileme sonrası “Kaldığınız yerden devam et” ve kaldığı bölüm/sahneye (03/2) dönüş.
11. **Konsol / sayfa hataları:** test boyunca 0 hata.

## 3. QA Sürecinde Bulunan ve Kapatılan Önemli Bulgular

### İşlevsel / kod hataları
| # | Bulgu | Düzeltme | Doğrulama |
|---|-------|----------|-----------|
| 1 | `play()` yarışı: hızlı sahne değişiminde eski `audio.play()` reddi `AbortError` üretiyordu | `state.playAttempt` guard'ı; eskimiş isteklerin hata/başarıları yok sayılıyor | Smoke testleri + QA'da 0 hata |
| 2 | **Zaman çizelgesi ilk açılışta boş kalıyordu**: `buildTimeline()` yalnızca bölüm değişince çağrılıyordu; uygulama ilk kez Bölüm 00 ile açıldığı için segment yoktu (kullanıcı bölüm değiştirmeden tıklayamıyordu) | `loadScene` içinde segment sayısı uyuşmuyorsa da `buildTimeline()` çağrılıyor | Smoke testi “Zaman çizelgesinde 3. segmente tıklama” yakaladı ve doğruladı |
| 3 | **Shannon lab eğrisi yatay çiziliyordu**: `D.plot` geri çağrısı `(değer, t)` verirken kod `(u, db)` sanıp ikinci parametreyi dB olarak kullanıyordu; kapasite eğrisi ~0’da kalıyordu | `D.plot((db) => log2(1+10^(db/10))/ηMax, { fnArg })` | `lab-shannon.png`: eğri doğru, çalışma noktası ve gölgeli alan uyumlu |
| 4 | `D.bracket` çağrısı (ch09 s5) çalışma anında `TypeError` üretiyordu | `D.brace` ile değiştirildi | ch09 6/6 sahne, 0 hata |
| 5 | Shannon lab bant genişliği “126 MHz” yuvarlanmış gösterilirken formül 125,89 MHz ile 838,2 Mbit/s hesaplıyordu (görünen değerle çarpım 838,9 tutmuyordu) | Gösterim 1 ondalığa çevrildi: “125,9 MHz” | `verify-numbers.mjs`: 125,8925 MHz × log₂(101) = 838,2 Mbit/s |
| 6 | Lab link bütçesi üst sahnesindeki `P_t … G_t` ve “Alıcı telefon / terminal” etiketleri panel kenarının dışına taşıyordu | Etiketler panel içine (y+105) alındı, sol etiket sola hizalandı | `lab-linkbudget.png` |
| 7 | **Başlık lead metinleri kırpılıyordu**: 60 lead’in 38’i 18,5 px / 455 px / 2 satır sınırına sığmıyor, cümle ortasında virgülle kesiliyordu | `stage.js` header: 480 px genişlik, 17 px, 1,45 satır aralığı, **3 satır** (4 satır gerektiren tek lead dahil tümü sığdı) | Tüm 60 görüntüde başlık lead’leri tam cümle |
| 8 | Tarihçe sıralamasında 1970 fiber, 1969 ARPANET’ten önce listeleniyordu | İki durak kronolojik sıraya alındı | `timeline.js` (1962 → 1969 → 1970 → 1973) |
| 9 | “150 yıllık” ifadesi 1837–2026 (189 yıl) için tutarsızdı; kapak/başlık/veri/meta/plan’da kalmıştı | Uygulama, veri (`ch00` alt başlık ve sahne adı), `index.html`, `package.json`, `PLAN.md` “iki asırlık” olarak güncellendi (araştırma arşivi tarihsel kayıt olarak korundu) | `cover.png`, `ch00-s3.png`, sidebar |
| 10 | **Tarihçe çekmecesinde fotoğraflar metnin üstüne biniyordu**: `figure` tarayıcı varsayılanı `margin-inline: 40px` sıfırlanmadığı için 112 px’lik görsel sütununda sağa kayıp başlık/açıklamaların üzerine taşıyordu | `.tl-figure { margin: 0; }` | `ui-ency-timeline.png`; smoke testine “görsel metin sütununa taşmaz” yerleşim kontrolü eklendi |

### Görsel taşma / çakışma düzeltmeleri
| Dosya / sahne | Bulgu | Düzeltme |
|---------------|-------|----------|
| `ch00.js` s3 (İki Asırlık Zincir) | Kayan zaman çizelgesinde kartlar kadraj kenarlarında sert kesiliyordu | Kenarlara 110 px yumuşak koyu gradyan (kart bölgesi y 268–692) eklendi; kesilme “kamera çıkışı” gibi okunuyor |
| `ch03.js` s4 (FM / süperheterodin) | Karıştırıcı altındaki `f_RF` / “karıştır” etiketleri LO osilatör çizgisi ve dairesiyle çakışıyordu | Gereksiz etiket kaldırıldı (örnek hesap ve RF/IF etiketleri bilgiyi zaten veriyor) |
| `ch07.js` s2 (Ethernet PHY) | “PAM-5 · 5 seviye” başlığı panel başlığının üstüne biniyordu; alt açıklama metni PAM-5 çizgilerine değiyordu | Diyagram aşağı alındı (`p5h=54`), başlıklar 14 px yukarı çekildi, ok ve etiketler ortalandı |
| `ch08.js` s3 (Eşevreli optik) | “I/Q × 2 polarizasyon” ve “DSP çıktısı…” satırları alt açıklama ve LO kutusuyla çakışıyordu | Polarizasyon kutuları 14 px yukarı, etiketi ayrı satıra; zincir 12 px yukarı alındı |
| `ch09.js` s6 (Omurga & veri merkezi) | “Denizaltı fiber” düğüm etiketi 31 px yarıçaplı dairenin dışına taşıyordu; “ÖLÇEK” alt metni panelden taşıyordu | Yarıçap 34 px, etiket “Denizaltı / fiber · Tbit/s”; alt kutu `D.paragraph` ile 3 satır | 
| `ch10.js` s4 (5G NR) | mmWave küçük hücre daireleri sağdaki FR1/mmWave kartlarının üstüne çiziliyordu; `mMTC` kullanıcı etiketi alt açıklamayla çakışıyordu; sağ alt başlık ile çekirdek notu birbirine giriyordu | Hücre daireleri ve taşan açıklama kaldırıldı, kapsama halkaları 140/96/50’ye çekildi; kullanıcılar yeniden konumlandı; başlık kısaltıldı, not sağa hizalandı |
| `ch10.js` s6 (Spektrum) | Frekans işaretçisi etiketleri bant adlarıyla üst üste biniyordu | İşaretçi katmanı kaldırıldı, bant yükseklikleri artırıldı (42 + 16·(i%3)) |
| `ch11.js` s1 (Link bütçesi) | dBm şelalesinde aşama adları ve açıklamalar üst üste biniyordu; ok/eğri biçimsizdi; gürültü etiketi ilk barın üstündeydi; “pratik verim” yazısı koyu renkle koyu zemindeydi; “verici/alıcı” etiketleri alt kenara değiyordu | Bar içi etiket düzeni (ad + değer üstte, açıklama bar içinde), düz +8 dB ve FSPL okları, gürültü etiketi bar arasına + sağa formül, verim değeri satır üstüne yeşil, üst etiketler içeri alındı |
| `ch11.js` s2 (Telemetri) | Sağ alttaki numaralı adımlar panelin sağ kenarından taşıyordu | Grafik `gw=300`, adımlar `R.x+342`, yazı 10,8 px; “yeniden yönlendirme sonrası” etiketi 9,2 px |
| `ch11.js` s4 (EMC / Enerji) | “filtresiz: yayılan gürültü” panel başlığına biniyordu; “filtre öncesi / sonrası” üst üste biniyordu; enerji bar grafiğinde değer etiketleri bar üstüne biniyordu | Kaynak sahnesi aşağı alındı (cy2=128), açıklama ortalandı; açıklama etiketleri ayrıldı; bar alanı 3 sütuna bölündü (ad / bar / değer) |
| `ch12.js` s1 (800G) | Sağ açıklama metni panel dışına taşıyordu; dalga boyu çubukları büyük “64 Tbit/s” yazısının altına sarkıyordu; PAM4 dalga şekli kesikli ve etiket sırası tersdi | Açıklamalar kısa başlık + satır düzenine geçti; çubuklar kısaltıldı (34–64 px); PAM4 sürekli yumuşak geçişli dalga + doğru Gray seviye etiketleri (10, 11, 01, 00) |
| `ch12.js` s2 (5G-A / 6G) | Sol kartlarda başlık/alt başlık/açıklama üst üste biniyordu, alt not kartların altına taşıyordu; sağ sahnede kullanıcı “GERÇEKLİK PAYI” panelinin altında kalıyordu | Zaman çizelgesi 56 px adıma sıkıştırıldı, kartlar 68 px yüksekliğinde 3 satırlı düzene geçti; kullanıcı ve panel yeniden konumlandı, RIS ışını cubic Bezier ile kullanıcıya bağlandı |
| `ch12.js` s3 (Kuantum) | `|1⟩` etiketi kübit açıklama listesiyle çakışıyordu; alt bilgi satırı panelden taşıyordu | Bloch küresi küçültülüp yukarı alındı (RB=108, cy=+192); alt metin kısaltıldı |
| `ch06.js` s1–s6, `ch04.js`, `ch05.js`, `ch02.js`, `ch09.js` diğer | Önceki turlarda düzeltilen taşmalar (ch04 s4 `R` çakışması, ch05 s4 `idx`, ch02 s4 dipole rengi, ch08 s3 DSP metni, ch12 `R` yeniden adlandırma) | Yeni tam `--all` çalıştırmasında doğrulandı |

## 4. Sayısal Doğrulama (`npm run verify` — 37/37 + 8/8 metin koruması)

Doğrulanan başlıca örnekler: FSPL(3,5 GHz, 500 m)=97,30 dB; EIRP=38 dBm; P_rx=−59,30 dBm; N(100 MHz, NF 7)=−87,0 dBm; SNR=27,70 dB (doğrusal 588,7); Shannon C=920,4 Mbit/s ve η=9,20 bit/s/Hz; Friis(2,4 GHz, 200 m)=−54,07 dBm; SQNR(8 bit)=49,92 dB; SQNR(16 bit)=98,08 dB; T1=1,544 Mbit/s, E1=2,048 Mbit/s; H(¼×4)=2 bit; Huffman örneği H=1,75 bit; Shannon-Hartley (125,89 MHz, 20 dB)=838,2 Mbit/s; 1000BASE-T=1 000 Mbit/s; 10GBASE-T=10 000 Mbit/s ve çift başına 2 500 Mbit/s; fiber bütçe marjı=9,2 dB; 800G=8×100G; 1,6T=8×200G; 80λ×800G=64 Tbit/s; GEO RTT=238,7 ms; 1550 nm foton enerjisi≈0,80 eV; 100BASE-TX=125 MBd×4/5=100 Mbit/s. Metin korumaları, bağımsız incelemede yakalanan hatalı ifadelerin (3,25 Gbit/s, %1 güç çelişkisi, ln 2 birimi, “mikrodalga servisler”, “~20 kat” LoRa vb.) kaynağa geri dönmediğini her çalıştırmada denetler.

## 5. Bağımsız İnceleme (SOTA ajan) ve Kapatılan Bulgular

Bağımsız bir inceleme ajanı; içerik doğruluğu, pedagoji, Türkçe terminoloji ve UX/kod başlıklarında 13 bölümün verisini, derinleşme metinlerini, lab mantığını ve `main.js`/`index.html` akışını taradı. Kritik ve orta öncelikli bulgular kapatıldı:

| Bulgu | Yapılan düzeltme | Doğrulama |
|-------|-------------------|-----------|
| `ch05` anlatısı “ln 2 = 0,69 dB” diyordu (birim hatası; ln 2 ≈ 0,693 doğrusal, 10log₁₀(ln2) ≈ −1,59 dB) | Anlatı, `deep/ch05.js` ve sözlük “ln 2 ≈ 0,693 (−1,59 dB)” olarak düzeltildi; `ch05-s3` sesi yeniden üretildi | `verify-numbers` metin koruması |
| `ch07-s2` “çift başına 3,25 Gbit/s” yazıyordu (10 Gbit/s ÷ 4 = 2,5 Gbit/s) | 2,5 Gbit/s olarak düzeltildi; `ch07-s2` sesi yeniden üretildi | Sayısal kontrol + metin koruması |
| `ch08-s2` “100 km’de gücün hâlâ %1’inin çok üzerinde” çelişkisi (0,2 dB/km × 100 km = 20 dB → %1) | “gücünün yaklaşık yüzde birine iner” olarak düzeltildi; `ch08-s2` sesi yeniden üretildi | Metin koruması |
| `ch08-s5` PON aşağı yönü “farklı dalga boylarında” diyordu (GPON/XGS-PON aşağı yönü 1490 nm tek dalga boyu TDM) | “tek dalga boyunda, tüm abonelere zaman bölmeli” olarak düzeltildi; `ch08-s5` sesi yeniden üretildi | QA + metin |
| `timeline.js` Telstar 1’in jeosenkron fikri “ticari gerçeğe dönüştürdüğü” iddiası (Telstar LEO/MEO’daydı) | Metin “Telstar 1’in ilk canlı transatlantik yayını gösterdiği; jeosenkron fikrin 1963–65’te Syncom/Intelsat ile gerçekleştiği” biçiminde düzeltildi | Tarihçe paneli |
| `deep/ch06.js` “büyük alt taşıyıcı aralığı Doppler’e duyarlılığı artırır” (tersi doğru) | “Doppler kaymasına tolerans artar (f_D/Δf küçülür), bedeli döngüsel önek yüküdür” olarak düzeltildi | İçerik incelemesi |
| `ch09` TCP sekans örneği bayt numaralandırmasıyla tutarsızdı (“Mer” sonrası ACK 2 vb.) | Bayt tabanlı tutarlı akış: seq=1 “Mer” → ACK 4; seq=4 “ha” kayıp; seq=6 “ba” → yinelenen ACK 4; yeniden gönderim seq=4 → ACK 8 | `ch09-s5.png` |
| `ch11` enerji grafiğinde “pJ → µJ (10¹⁸ kat aralık)” yazıyordu (1 µJ / 1 pJ = 10⁶) | “10⁶ kat aralık” yapıldı; anlatı ve derinleşme “yüz binlerce kat” olarak hizalandı (`ch11-s4` sesi yeniden üretildi) | `ch11-s4.png` + metin koruması |
| Link bütçesi labı SNR < 0 dB’de “Bağlantı yok / kapasite 0” diyordu (Shannon kapasitesi negatif dB’de de pozitiftir) | `down` yerine `weak` uyarısı; kapasite her zaman hesaplanır, “zayıf sinyal” etiketi gösterilir; lab başlığı artık kaydırıcı değişince “Özel yapılandırma”ya döner | Smoke testi (negatif SNR) + `lab-linkbudget.png` |
| Global `Space` yakalayıcısı odaklı düğmelerin `Space` ile etkinleşmesini engelliyordu | `button, a, input, [role=tab/slider]` gibi kontrollerde global kısayol atlanır; düğme kendi tıklamasını alır | Smoke testi (odaklı hız düğmesi + Space) |
| `ch03-s2` 1876 telefonu karbon mikrofon/8 kHz örneklemeyle anlatıyordu (tarihsel anakronizm), `ch03` s5 “SÜPERGRUP 312 kHz” | Karbon mikrofon “kısa süre sonra (1877–78)” olarak ayrıldı, 8 kHz dijital çağa atıfla verildi; `ch03-s2` sesi yeniden üretildi; süpergrup “240 kHz (312–552 kHz)” yapıldı | `ch03-s2.png` |
| `ch04` “16 bit ≈ 96 dB” (doğrusu 98,1 dB) ve companding “13–14 bit” | 98 dB ve “12–13 bit” olarak düzeltildi; `ch04-s2`, `ch04-s3` sesleri yeniden üretildi; E1 “1 çerçeveleme + 1 sinyalleşme” olarak netleştirildi | `ch04` QA + metin |
| `deep/ch10` 28 GHz’de 400–800 MHz tek kanal, 240 kHz veri nümerolojisi, LoRa “~20 kat” hız düşüşü, alan kapasitesinde MIMO’nun iki kez sayılması | 100–400 MHz tek taşıyıcı (birleştirme notu), 240 kHz’in yalnızca SSB için olduğu, LoRa 32× (2⁵), `η_tek akış × N_akış` formülü; `ch10` canvas ve derinleşme güncellendi | `ch10-s4/s5/s6.png` + metin koruması |
| `ch12-s1` “C+L bandı 80+ λ” karışıklığı | “C bandı 80 λ (50 GHz) → 64 Tbit/s; C+L ~160 λ → ~128 Tbit/s (teorik)” olarak ayrıştırıldı; `deep/ch12` aynı yönde düzeltildi | `ch12-s1.png` |
| Terim düzeltmeleri: “mikrodalga servisler”, “sendrom biti”, “yuvarlanma faktörü”, “Γ kadar enerji geri döner” | “mikroservisler” (`ch11-s2` sesi yeniden üretildi), “denetim (parite) biti”, “roll-off (fazlalık bant) faktörü”, “yansıyan güç oranı |Γ|²” | Metin + `deep` QA |
| Laboratuvar mantığı: FM’de β’nın 2× alınması, 256-QAM’de karar sınırlarının gizlenmesi ve örnek tohumunun her karede değişmesi, Shannon labında sıfır ağırlıkta `Σw=0` iken H=2 gösterilmesi, `p=0` için “max sürpriz ∞” | FM β = kaydırıcı değeri; QAM’de tüm kademelerde karar sınırları + sabit tohum (hata sayımı titremez); Shannon’da sıfır ağırlık uyarısı ve H=0, max sürpriz yalnızca p>0 üzerinden | `lab-modulation.png`, `lab-qam.png`, `lab-shannon.png` |
| `ch09-s5` cwnd etiketi grafiğe, TLS etiketi kart altına biniyordu | Grafik yukarı alındı, TLS kartları 172 px’e kısaltıldı, adım satırları sıkılaştırıldı | `ch09-s5.png` |
| Erişilebilirlik: sekme `aria-selected`, `role=tabpanel`, focus trap/geri dönüş, quiz geri bildiriminde `role=status` | `index.html` + `main.js`: sekmelerde `aria-selected/controls`, çekmece ve lab katmanlarında Tab tuzağı, kapanınca odak tetikleyiciye döner, quiz açıklamaları `role=status` | Smoke testleri (kısayollar + odak) |

**Kapsam dışı bırakılan / not edilenler:** 2024–2026 tarihli standart ve PUE verileri (IEEE 802.3dj, 3GPP Rel-18+, BTK ihalesi, Uptime 2026) araştırma paketlerindeki kaynaklarla tutarlı tutuldu; hareket azaltma tercihi kapak/arka planla sınırlı olup bölüm çizicilerinin tamamına uygulanmadı; Firefox/Safari için ek duman testi yapılmadı.

## 6. Erişilebilirlik ve UX Notları

- Tüm temel işlevler klavyeyle erişilebilir (`Space`, oklar, `N/S/C/M/B/D/L/F/Esc`), butonlarda `aria-label`/`title`, canlı bölge `#sr-status`, `aria-live`’lı altyazı.
- Zaman çizelgesi `role="slider"` + `aria-valuenow`; ok tuşlarıyla ±2 sn sarma.
- `prefers-reduced-motion` tercihinde kapak/sahne dekoratif hareketi azaltılır.
- Sözlük araması büyük/küçük harf ve Türkçe karakter duyarsız çalışır (mevcut `glossary` verisi üzerinde test edildi).
- Renk paletleri bölüm başına CSS değişkenleriyle değişir; metin/kontrast “gece laboratuvarı” temasında yüksek tutulur.

## 7. Bilinen Sınırlar / Kalan Notlar

- Görsel QA tek çözünürlükte (1600×900 sahne, 1440×900 ve 1280×720 tarayıcı) yapıldı; dar mobil ekranlarda arayüz uyarlanır ancak sahne canvas'ı ölçeklenerek gösterilir, bu nedenle en iyi deneyim masaüstü/tam ekrandır.
- Tarayıcı kapsamı Chrome/Edge (Chromium) ile sınırlı test edildi; Firefox/Safari için ek duman testi önerilir.
- Vite chunk boyutu uyarısı (JS 944 KB) kabul edildi; ileride bölüm çizicileri dinamik `import()` ile ayrılabilir.
- `dist/` derlemesi test edildikten sonra kaynak değişikliği yapılırsa `npm run build` tekrarlanmalıdır (bu raporun sonundaki derleme, tüm düzeltmeleri içerir).

*Bu rapor `docs/qa/` çıktıları, `tests/smoke.mjs`, `scripts/verify-numbers.mjs` ve `npm run build` çıktısına dayanır.*
