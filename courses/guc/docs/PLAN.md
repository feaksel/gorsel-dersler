# Sıfırdan Güce — Üretim Planı

> **Kurs:** Sıfırdan Güce — Anahtardan Şebekeye · **Slug:** `courses/guc` · **Sıra:** 08 · **Track:** `donanim`
> **Biçim:** Slayt değil, sesli ve animasyonlu canvas dersleri + 6 interaktif laboratuvar + KaTeX'li ansiklopedi.
> **Durum:** Tamamlandı — 13 bölüm / 54 sahne / 6 lab / 26 soru / 158 terim / 16 duraklı tarihçe / 21 arşiv fotoğrafı.

## 1. Hedef Kitle ve Öğrenme Çıktıları

Elektrik-elektronik mühendisliği lisans öğrencileri, güç elektroniği projelerine yeni başlayan donanım mühendisleri ve anahtarlamalı güç kaynağı / motor sürücüsü / şebeke bağlantılı inverter geliştiren teknik ekipler. Ders, tek bir MOSFET'in anahtarlamasından başlayıp şebeke ölçeğindeki dönüştürücülere kadar tüm katmanları aynı fiziksel çerçevede (anahtar + enerji deposu + kontrol + koruma) kurar.

Mezuniyet çıktıları:
1. Lineer ve anahtarlamalı dönüşümü kayıp/verim üzerinden karşılaştırmak; diyot, MOSFET, IGBT, SiC ve GaN anahtarların iletim/anahtarlama fiziğini açıklamak.
2. Yarım/tam dalga ve köprü doğrultucularda güç faktörü, tepe akım faktörü, THD ve PFC gereksinimini hesaplamak.
3. Buck, boost ve buck-boost dönüştürücülerde gerilim dönüşüm oranı, endüktör dalgası, CCM/DCM sınırı ve çıkış dalgalanmasını çözmek.
4. Flyback, forward, push-pull, yarım/köprü ve LLC rezonans topolojilerini izolasyon ve ZVS/ZCS açısından karşılaştırmak.
5. PWM üretimi, gerilim/akım modu kontrol, Tip II/III kompanzasyon, ölü zaman ve dijital gecikmenin kararlılığa etkisini çözmek.
6. Endüktör/transformatör tasarımı, çekirdek ve bakır kayıpları (Steinmetz), deri etkisi, termal direnç ve verim bütçesi yapmak.
7. Harmonikleri FFT/THD ile ölçmek; NPC, CHB ve MMC gibi çok seviyeli inverterleri sentezlemek ve karşılaştırmak.
8. DC/AC motor modelleri, V/f kontrolü, alan zayıflatma, Clarke/Park dönüşümleri ve FOC döngüsünü kurmak.
9. SRF-PLL, aktif/reaktif güç kontrolü, LCL filtre, ada modu ve şebeke kodlarını uygulamak.
10. DC-DC tasarımını spesifikasyondan şemaya, snubber'a, geri beslemeye ve Bode analizine kadar yürütmek.
11. EMC/EMI kaynakları, koruma, arıza modları, güvenilirlik (Arrhenius, Coffin-Manson) ve güvenlik (SELV, yalıtım koordinasyonu) konularında bilinçli karar vermek.
12. SiC/GaN, kablosuz güç transferi, V2G, veri merkezi gücü ve HVDC gibi güncel yönelimleri değerlendirmek.

## 2. Bölüm Haritası (13 bölüm · 54 sahne · 45:52)

| # | Bölüm | Sahne | Ses | Lab | Ana odak |
|---|---|--:|--:|---|---|
| 00 | Güç Elektroniğine Giriş | 3 | 02:35 | — | Neden anahtarlamalı? Lineer vs anahtarlamalı, dört dönüşüm, dört yapı taşı |
| 01 | Yarı İletken Anahtarlar | 5 | 03:58 | PWM Harmonik & Kayıp | Diyot, MOSFET, IGBT/tristör, SiC/GaN, sürme ve ölü zaman |
| 02 | Doğrultucular ve Güç Faktörü | 4 | 03:23 | — | Yarım/tam dalga, köprü + kapasitör filtresi, PF/THD, aktif PFC |
| 03 | Buck, Boost, Buck-Boost | 5 | 04:03 | Buck/Boost Dalga Formu | Volt-saniye dengesi, dört dönüşüm oranı, CCM/DCM, senkron doğrultma |
| 04 | İzoleli Topolojiler | 4 | 03:29 | — | Flyback, forward, push-pull, yarım/köprü, LLC rezonans, yalıtım |
| 05 | PWM, Kontrol ve Döngü | 4 | 03:23 | PWM Harmonik & Kayıp | PWM grameri, gerilim/akım modu, Tip III kompanzasyon, dijital gecikme |
| 06 | Manyetikler ve Termal | 4 | 03:28 | Kayıp & Verim Bütçesi | Endüktör doygunluğu, transformatör/Steinmetz, deri etkisi, termal yönetim |
| 07 | Harmonikler ve Çok Seviyeli İnverterler | 5 | 04:21 | Çok Seviyeli CHB Sentezi | Tam köprü/SPWM, 3 faz harmonikleri, NPC, CHB sentezi, MMC |
| 08 | AC Motor Sürücüleri ve FOC | 4 | 03:15 | FOC Vektör Kontrol | DC/AC motor, V/f, alan zayıflatma, Clarke/Park, FOC döngüsü |
| 09 | Şebeke Bağlantılı İnverterler | 4 | 03:26 | Şebeke Bağlantılı Inverter & PLL | SRF-PLL, P/Q kontrolü, LCL/THD, ada modu ve depolama |
| 10 | DC-DC Dönüştürücü Tasarımı | 4 | 03:36 | Buck/Boost Dalga Formu | 48 V → 12 V / 10 A spesifikasyon, endüktör, anahtar/snubber, Bode |
| 11 | EMC, Koruma ve Güvenilirlik | 4 | 03:24 | — | dv/dt gürültüsü, EMI filtre/topraklama, koruma, arıza modları, Arrhenius |
| 12 | Gücün Geleceği | 4 | 03:31 | — | SiC/GaN, kablosuz güç, EV/V2G/batarya, veri merkezi/HVDC/uzay |

Toplam seslendirme: **2752,2 sn = 45:52** (hedef 40–55 dk). Sahne başına 45,0–59,3 sn.

## 3. Deneyim Tasarımı

- **Görsel dil:** "Gece laboratuvarı" zemini (`#05070d`), ders vurgu rengi amber `#ffb347` / mercan `#ff7a4d`, anlamlı ikincil renkler (gerilim sarı, akım camgöbeği, hata/gerilim sınırı pembe, başarı yeşil). Tüm sahnelerde osiloskop estetiği (ızgara, zaman/gerilim ölçeği, CH etiketleri, imleç, RUN göstergesi) ve sürekli hareket (akan yük, tarama, canlı dalga, sayaç) bulunur; `prefers-reduced-motion` desteklenir.
- **Anlatım:** Türkçe nöral ses (`yazgi-tts-1`, `male-01`), 54 MP3 (96 kbps mono), kelime bazlı manifest; karaoke altyazı ve hız kontrolü. Toplam 45:52, 5.639 kelime.
- **Kapak:** Özgün osiloskop + yarım köprü güç katı + toroid animasyonu (`src/engine/cover.js`).
- **Çekmeceler (Ansiklopedi):**
  - *Bölümler* — 13 bölüm kartı, tamamlanma, quiz skoru, süre.
  - *Mini Test* — 26 açıklamalı çoktan seçmeli soru (bölüm başına 2), skor ve `localStorage`.
  - *Sözlük* — 158 terim, Türkçe/İngilizce, kategori ve bölüm filtresi, Türkçe karakterden bağımsız arama.
  - *Tarihçe* — 1800 → 2026, 16 duraklı görselli zaman tüneli; tamamı gerçek Wikimedia fotoğrafı ve kısa atıflı.
  - *Topolojiler* — derse özgü 5. sekme: lineer regülatörden MMC'ye 12 topolojinin güç, verim, yoğunluk, uygulama, artı/eksi ve seçim ölçütü karşılaştırması.
  - *Derinleşme* — her bölüm için KaTeX'li HTML notlar; toplam **124.824 karakter**, her bölümde ≥3 çözümlü örnek, "Sık yapılan hata" ve "Sahadan not" kutuları (yüksek gerilim güvenliği uyarıları dâhil).

## 4. Laboratuvarlar (6)

| # | Lab | Bölüm bağlantısı | Gerçek hesap / etkileşim |
|---|---|---|---|
| 01 | Buck/Boost Dalga Formu Laboratuvarı | Bölüm 03 (ayrıca 10) | `compute()`: buck/boost/buck-boost CCM/DCM, K sınırı, M(D), ΔI_L, ripple; V_in, D, L (log), R, C, f_sw (100/200/500 kHz) |
| 02 | PWM Harmonik & Kayıp Laboratuvarı | Bölüm 01 (ayrıca 05) | Gerçek örnekleme + FFT ile harmonik spektrumu/THD; cihaz seçimi (Si/SiC/IGBT), f_sw, D, sıcaklık; iletim/anahtarlama/kapı kaybı ve verim |
| 03 | Çok Seviyeli CHB İnverter Sentezi | Bölüm 07 | `synthChb()`: hücre sayısı 1–4 → 3/5/7/9 seviye, NLC anahtarlama açıları, dalga formu, FFT, THD ve anahtar sayısı |
| 04 | Kayıp & Verim Bütçesi Laboratuvarı | Bölüm 06 | `computeLoss()`: MOSFET/IGBT/SiC, R_DS(on) sıcaklık katsayısı, anahtarlama, kapı, manyetik, diğer; termal iterasyon T_j, izin verilen R_θ, verim eğrisi |
| 05 | FOC Vektör Kontrol Tezgâhı | Bölüm 08 | Diferansiyel motor modeli (J, B, p, λ, L_d, L_q), PI hız + akım halkası, `torqueOf()`/`maxIqForVoltage()`: tork, alan zayıflatma, gerilim/akım sınırı, Clarke-Park |
| 06 | Şebeke Bağlantılı Inverter & PLL Laboratuvarı | Bölüm 09 | SRF-PLL kilitlenmesi (f_şebeke, faz), `gridPowers()` ile P/Q, i_d/i_q, akım sınırı, LCL `gridThd()`, dalga formları |

Her lab "İlgili bölümü aç" düğmesiyle bağlı bölüme döner; formüller `scripts/verify-numbers.mjs` içinde labların gerçek fonksiyonlarıyla doğrulanır.

## 5. Riskler ve Önlemler

| Risk | Önlem |
|---|---|
| Formül/sabit hatası (işaret, birim, katsayı) | `verify-numbers.mjs` (196 kontrol) lab fonksiyonlarını doğrudan çağırır; metin korumaları hatalı ifadelerin geri dönüşünü engeller |
| Ses üretimi global GPU kilidi nedeniyle gecikmesi | `node ../../scripts/tts-lock.mjs` ile kuyruğa girildi, kilit zorlanmadı; 54/54 sahne manifest ile doğrulandı |
| Görsel taşma / etiket çakışması | Tüm 54 sahne, kapak, 5 çekmece, 6 lab, mobil/tablet için kontak sayfası + tek kare incelemesi; 2 tam rötüş turu + doğrulama turu (`docs/QA-RAPORU.md`) |
| Wikimedia lisans ihlali / yanlış eşleştirme | Yalnız PD/CC0/CC BY/CC BY-SA; 21 fotoğrafın metadata'sı `_downloads.json` ve `docs/KAYNAKCA.md`'de; atıflar sahne/tarihçe kartlarında |
| Hub dosyalarına yanlışlıkla yazma | Tüm üretim yalnız `courses/guc/` altında; `git diff --stat origin/main...HEAD` PR öncesi denetlendi |
| Build/alt yol kırılması | `base: './'`, `assetUrl()`; `node scripts/build-site.mjs --only=guc` ve `_site/courses/guc/` altından smoke testleri |
| Testlerde sabit port çakışması | QA ve smoke betikleri `net.createServer().listen(0)` ile boş port bulur, `finally` bloğunda sunucuyu kapatır |

## 6. Kalite Kapıları

- [x] `npm run verify` — 196/196 (183 sayısal/veri + 13 metin koruması)
- [x] `npm test` — 137/137 Playwright kontrolü, 0 konsol hatası
- [x] `npm run build` — temiz
- [x] `npm run qa:shots -- --all --ui --labs --mobile` — tüm kareler `docs/qa/`
- [x] `node scripts/build-site.mjs --only=guc --skip-install` — hub kartı ve alt yol derlemesi
- [x] 13 bölüm / 54 sahne / 54 ses / 06 lab / 26 soru / 158 terim / 16 durak / 21 fotoğraf
- [x] Derinleşme ≥ 60k (124.824 karakter), quiz ≥ 24, sözlük ≥ 130, tarihçe ≥ 14, fotoğraf ≥ 14
- [x] `course.json` + `hub/cover.webp` (1200×675, ≤120 KB)
- [x] Yalnız `courses/guc/` değişti; commit + push + PR + yeşil CI + squash merge

## 7. Durum

Üretim tamamlandı. Teslim akışı: commit → push → PR → CI → squash merge. Yayın adresi: `https://feaksel.github.io/gorsel-dersler/courses/guc/`.
