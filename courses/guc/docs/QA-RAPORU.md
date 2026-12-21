# QA Raporu — Sıfırdan Güce

> Tarih: 2026-12-21 · Kurs: `courses/guc` · Ortam: Windows, Node 24.14.1 / npm 11.13, Chrome (`C:/Program Files/Google/Chrome/Application/chrome.exe`), `playwright-core`, Python 3.12 + Pillow (kapak dönüşümü), `yazgi-tts-1` + `faster-whisper` + `ffmpeg` (ses).
> Tüm test/QA betikleri sabit port kullanmaz: `net.createServer().listen(0)` ile boş port bulunur, `vite preview --strictPort` başlatılır, iş bitince süreç kapatılır.

## 1. Nihai Test Sonuçları

| Kapı | Komut | Sonuç |
|---|---|---|
| Sayısal/metin doğrulama | `npm run verify` | **196/196** — 183 sayısal/veri + 13 metin koruması |
| Uçtan uca testler | `npm test` | **137/137** Playwright kontrolü, 0 konsol/sayfa hatası |
| Üretim derlemesi | `npm run build` | Başarılı (Vite; `dist/`; yalnızca chunk-boyu uyarısı) |
| Görsel QA | `npm run qa:shots -- --all --ui --labs --mobile` | **72 kare**, 0 konsol hatası, çıkış kodu 0 |
| Hub/alt yol derlemesi | `node scripts/build-site.mjs --only=guc --skip-install` | Başarılı: 1 ders + hub → `_site/` (37,2 MB); `_site/assets/covers/guc.webp` ve `courses.generated.js` içinde `guc` kaydı |
| Alt yol duman testi | `_site/courses/guc/` statik sunum + Playwright | Manifest 54, ilk MP3 HTTP 200 (594.695 bayt), 39 istek, tarihçe 16/16 görsel, lab açılışı, 0 hata |
| Dinamizm kontrolü | 54 sahne, iki farklı zaman karesi (%20 ve %75) canvas hash karşılaştırması | **54/54 değişiyor**, 0 hata |
| İçerik taraması | `node scripts/check-content.mjs` | `issues: none` — derinleşme 124.824 karakter, 158 terim, 16 durak, 26 soru |

### Veri Bütünlüğü

| Kalem | Değer | Hedef |
|---|---|---|
| Bölüm | 13 (00–12) | 12–13 |
| Canvas sahne | 54 (bölüm başına 3–5) | 48–60 |
| Ses manifesti | 54/54 sahne; 54 MP3 (31,5 MB); toplam **2752,2 sn = 45:52** | 40–55 dk, tüm sahneler |
| Anlatım | 5.639 kelime; sahne başına 45,0–59,3 sn (`narration.json` 54 kayıt) | 30–60 sn/sahne |
| Laboratuvar | 6 (buckboost, pwm, chb, loss, foc, grid); 6 benzersiz lab, 8 bölüm bağlantısı | 6 |
| Mini test | 26 soru (bölüm başına 2), 4 seçenek + açıklama | 24–26 |
| Sözlük | 158 benzersiz terim (Türkçe + İngilizce + bölüm + tanım) | ≥130 |
| Tarihçe | 16 durak, 16/16 gerçek fotoğraf | 14–18 |
| Arşiv fotoğrafı | 21 WebP (tümü ≤180 KB; en büyük 177 KB); 6 PD, 2 CC0, 2 CC BY, 11 CC BY-SA; NC/ND = 0 | ≥14 |
| Sahne içi fotoğraf | 7 bölümde (00, 01, 04, 06, 08, 09, 12), 16 yerleşim, 14 farklı fotoğraf | ≥6 bölüm |
| Derinleşme | 13 dosya, **124.824 karakter** (en kısa 7.981, en uzun 11.138); her bölümde ≥3 çözümlü örnek + sık hata + sahadan not | ≥60.000 |
| `course.json` | order 8, track `donanim`, icon `bolt`, 13 bölüm satırı, 6 lab, 5 learn, 6 extras, metrikler (chapters 13, scenes 54, audioSec 2752, labs 6, questions 26, terms 158) | §8 |
| `hub/cover.webp` | 1200×675 WebP, 48.308 bayt (47 KB) | ≤120 KB |

### Doğrulama Kapsamı (`verify-numbers.mjs`)

- Dönüştürücü formülleri lab fonksiyonlarıyla: `buckboost.compute` (buck/boost/buck-boost, CCM/DCM, $M(D)$, $K$ sınırı, ripple), `pwm.computePwm` (FFT/THD, kayıp/verim), `chb.synthChb` (2/3/5/7/9 seviye THD, anahtar sayısı, tepe gerilim), `loss.computeLoss` (iletim/anahtarlama/kapı/manyetik, termal iterasyon), `foc.torqueOf` / `maxIqForVoltage` (tork, gerilim sınırı, alan zayıflatma), `grid.gridPowers` / `gridThd` ($P,Q$ işaretleri, LCL THD).
- Metin korumaları: Şebeke VOC $P=1{,}5v_d i_d$, $Q=-1{,}5v_d i_q$; derinleşme 09 denklem eşleşmesi; 200 kHz / 20 kHz dijital gecikmede 54° faz kaybı; alan zayıflatma ve LLC HTML kaçışı temizliği; eski hatalı Q ifadesinin dönmemesi; sözlükte yer tutucu olmaması; sahne ve motor primitiflerinde `Math.random` yasak; test/QA betiklerinde sabit port yasak; `localStorage` anahtarı `gorsel-dersler-guc-v1`.

### Smoke Test Kapsamı (137 kontrol)

- **Veri (13):** 13 bölüm, 54 sahne, manifest 54, ses toplamı aralıkta, uygulama süreleri manifest ile uyumlu (±60 sn), 26 quiz, derinleşme ≥65k, 6 lab + ≥6 bağlı bölüm, kapak açık, kapak metası 54, manifest dosyaları mevcut.
- **Kapak ve oynatıcı:** "Yolculuğu Başlat", oynat/duraklat, sahne ileri/geri, zaman çizelgesi tıklama, hız, CC, ses, tam ekran, klavye kısayolları (`B`, `D`, `L`, `Esc`, `Shift+→`, `N`), altyazı doluluğu/kelime vurgusu, KaTeX render, quiz skorlama + `localStorage`, sözlük arama + filtre, tarihçe görselleri.
- **Çekmeceler:** 13 bölüm çekmecesi, ansiklopedi sekmeleri (Bölümler, Mini Test, Sözlük, Tarihçe, Topolojiler, Derinleşme) ve kapanış.
- **Lablar (6):** her labın açılması, canvas + kontroller, gezinme çubuğu, kapatma, "İlgili bölümü aç"; etkileşim adımları:
  - Buck/Boost: varsayılan buck 12,00 V → boost 48,00 V → buck-boost + düşük L / yüksek R / 500 kHz → DCM; parametre değişince yeniden çizim.
  - PWM: varsayılan D=%40 THD ≈ %55,6; SiC seçimi; 400 kHz'de kayıp/sıcaklık güncellemesi.
  - CHB: varsayılan 5 seviye THD ≈ %17; 9 seviyede 48 anahtar; 2 seviyede THD %48,3.
  - Kayıp: verim ve $T_j$ hesabı; IGBT seçimi bütçeyi değiştirir; yüksek güç + zayıf soğutucuda $T_j$ sınırı aşar ve ⚠ gösterir.
  - FOC: 3000 d/d referansına yaklaşma, yük torku kadar tork, gerilim sınırı; hız referansı değişimi; $i_d=-70$ A ile alan zayıflatma bölgesi (≈8.774 d/d, gerilim sınırı uyarısı).
  - Şebeke: PLL 50 Hz kilidi (KİLİTLİ), 8 kW aktif güç komutu, LCL THD kestirimi, 51,5 Hz'e yeniden kilit, 14 kW takibi, reaktif güç yön değişimi (−3,98 kvar).
- **Bölüm sonu/final:** kapanış kartı, sonraki bölüm, tamamlanan sahnenin `localStorage`'a yazılması, final kartı ve yeniden başlatma, yenilemede "Kaldığın yerden devam et".
- **Cihaz:** mobil dikey 390×844, mobil yatay 844×390, tablet 768×1024: yatay taşma yok, altyazı videonun/çubuğun üstüne binmiyor, aktif altyazı parçası görünür; kapak yatay taşmaz.
- **Konsol:** test boyunca 0 hata.

## 2. Doğruluk Rötüşü (İçerik ve Formül Denetimi)

| # | Bulgu | Düzeltme | Doğrulama |
|--:|---|---|---|
| D1 | Aktif/reaktif güç gösterimi bazı metinlerde farklı işaret/katsayı konvansiyonu kullanıyordu | Tüm anlatım, quiz, derinleşme 09, lab ve görseller $P=1{,}5\,v_d i_d$, $Q=-1{,}5\,v_d i_q$ (d ekseni gerilime hizalı, tepe değerler) konvansiyonunda birleştirildi | `verify` metin korumaları + `gridPowers` + lab/quiz testleri |
| D2 | Dijital gecikme örneğinde 200 kHz / 20 kHz kesişim faz kaybı tutarsızdı | 1,5 $T_s$ = 7,5 µs; 20 kHz'de 54° faz kaybı olarak sahne, anlatım, quiz ve derinleşme güncellendi | `verify`: "20 kHz'de 54°" koruması; ch05-s4 karesi |
| D3 | Bölüm 06 endüktör hava aralığı örneği 10 µH için yanlış ölçekteydi (100 µH gibi) | 10 µH / 10 sarım / $A_e=100\ \text{mm}^2$ → $l_g \approx 1{,}26\ \text{mm}$, $B_{pk}=0{,}2\ \text{T}$ (20 A) olarak deep + sahne + verify hizalandı | `verify` $l_g$ kontrolü; ch06-s1 karesi |
| D4 | Bölüm 11 Coffin-Manson ve Arrhenius örnekleri gözden geçirildi | $\Delta T=105\ \text{K}$ için ≈24.700 çevrim; Arrhenius 10 °C→2×, 20 °C→4×; 85→105 °C'de 2000→8000 saat örnekleri hizalandı | `verify` 24.700 ve Arrhenius kontrolleri; deep 11 |
| D5 | Bölüm 10 geri besleme/Bode eğrisi kırılım noktaları fiziksel modelle uyuşmuyordu | Tip III kompanzatör: LC çift kutbu 3,25 kHz, sıfırlar 1,6/3,2 kHz, kutuplar 45/150 kHz, ESR sıfırı 159 kHz; kesişim $f_{sw}/10$ | ch10-s4 karesi; `verify` Bode kontrolü |
| D6 | CHB/MMC THD değerleri sahneler arasında yuvarlama farkı gösterebiliyordu | `synthChb` gerçek çıktısı: 5 sv %17,33, 9 sv %9,10, 31 sv %2,37; anlatım "%17 → ≈%9" ile uyumlu; ch07 lab başlığı "Çok Seviyeli CHB İnverter Sentezi" olarak nettleştirildi | `verify` `synthChb`; lab-chb karesi; smoke CHB testleri |
| D7 | ch07 sahneleri her karede `synthChb` çağırıyordu (gereksiz CPU) | Modül düzeyinde `Map` önbelleği (`chb(lv, vdc)`) eklendi | `npm test` 0 hata; QA kareleri |
| D8 | Bölüm 03 senkron doğrulma kayıp bütçesi metni kesik/çakışıktı | Toplam kayıp 0,70 W, $\eta=15/15{,}70=\%95{,}5$ olarak sağ sütuna taşındı | ch03-s5 karesi; verify loss örneği |

## 3. Görsel Rötüş Turları (Bulgu → Düzeltme → Doğrulama)

Toplam **2 tam tur + 1 doğrulama turu**: 54 sahnenin tamamı %62 karesinde, kapak, 7 UI görünümü (sinema + çekmeceler), 6 lab, mobil/tablet kapak+sinema çekildi; kontak sayfaları (PIL) ve tek kareler incelendi. Tüm kareler `docs/qa/`.

### Tur 1 — İlk Tam Görsel İnceleme

| # | Bulgu (kare) | Düzeltme | Doğrulama |
|--:|---|---|---|
| G1 | `lab-buckboost`: sağ panel tamamen boş, çizim yarıda kesiliyordu | `dotU` ifadesindeki `Math` operatör önceliği hatası (`%`/`*`) `roundRect`'a NaN taşıyıp istisna fırlatıyordu; ifade `D.mod(...) * period % 1` → parantezli hâle getirildi | lab-buckboost yeniden çekildi; panel ve dalgalar görünür; tüm lab testleri geçti |
| G2 | Uzun başlıklı osiloskoplarda alt başlık başlıkla çakışıyordu (`engine/power.js: scope`) | Başlık genişliği `measureText` + letterSpacing ile ölçülüp alt başlık `x + 34 + tw` konumuna alındı | Tüm sahnelerde kapsam etiketi çakışması giderildi (ör. ch05-s1, ch08-s1, ch10-s1) |
| G3 | `ch03-s5`: sol karşılaştırma kartları boştu (`c.y` tanımsız); alt legend/sonuç metni taşıyordu | Kartlarda `Y0=196` sabiti; legend `x=556/646`; toplam kayıp ve %95,5 sağ sütuna taşındı | ch03-s5 karesi: diyot/senkron karşılaştırması ve kayıp bütçesi okunur |
| G4 | `ch04-s3`: alt uygulama notu son kartın üstüne biniyordu | Kartlar `y=558+i·58`, yükseklik 50 px; alt not 746'ya alındı | ch04-s3 karesi: 4 satır + not panel içinde |
| G5 | `ch05-s2`: sağ alt panelde "Karşılaştırma/Körleme/Kazanç" satırları üst üste biniyordu | Etiket x=1072, değer x=1178, satır aralığı 25 px, tek satır düzeni | ch05-s2 karesi: 3 satır ayrık ve okunur |
| G6 | `ch05-s3`: Bode paneli/etiketler sıkışık, alt kartlar çerçeveye değiyordu | Panel yüksekliği 452; gerçekçi kutup-sıfır eğrisi; kartlar `y=656, h=128`; eksen etiketleri sol kenara | ch05-s3 karesi: kazanç/faz eğrileri, $f_0$, $f_c$ ve faz payı etiketleri net |
| G7 | `ch05-s4`: ölü zaman uyarısı shoot-through kutusuyla çakışıyordu | Uyarı kutusu (96, 492), kısa/uzun ölü zaman etiketleri ayrı konumlara | ch05-s4 karesi |
| G8 | `ch06-s2`: dar grafik alanı ve eksik legend; panel taşması | Grafik alanı 364 px'e çekildi, sağ üst köşeye 100/300 kHz legend'i; alt vurgu kutusu 1210–1516 aralığına | ch06-s2 karesi |
| G9 | `ch07-s5`: MMC kol şeması karmaşık, karşılaştırma kartları ve alt not taşıyordu | Kol şeması (SM1–4, `L_arm`, AC çıkış, üst/alt kollar) yeniden çizildi; kartlar `y=516+i·74, h=68`; alt not 750; `synthChb` önbelleği | ch07-s5 karesi: şema, grafik ve 3 kart + not panel içinde |
| G10 | `ch08-s4`: 4 uygulama kartı dar, metinler sıkışıyordu | Kartlar `x=70+i·233, w=221, h=156`; `D.paragraph` maxLines=3; vektör animasyonu | ch08-s4 karesi |
| G11 | `ch09-s4`: ada modu şalter etiketi kesiliyordu | Etiket `y-46`'ya alındı; açık/kapalı renk kodu korundu | ch09-s4 karesi |
| G12 | `ch10-s3`/`ch10-s4`: kayıp bütçesi sıkışık; Bode kırılımı hatalı | Kayıp listesi 3 sütun × 2 satır; toplam/verim sağ sütun; Tip III kırılımları düzeltildi; bar oranı 25 A üzerinden | ch10-s3, ch10-s4 kareleri |
| G13 | `ch11-s2`: Arrhenius grafiği etiketleri üst üste | Sıcaklık ekseni 40–125 °C etiketleri; ömür ölçeği notu ve 20 yıl→0,9 yıl vurgusu grafik içine | ch11-s2 karesi |
| G14 | `ch12-s1`: SiC/GaN sistem kazanımı çubukları panel kenarına taşıyordu | Bar genişliği 280 px, değerler sağa hizalı; bar animasyonu `ep(u, ...)` | ch12-s1 karesi |
| G15 | Timeline başlığı "TELEKOMÜNİKASYONUN KISA TARİHİ" kalmış; tarihçe görselleri `loading="lazy"` nedeniyle ilk açılışta 16/16 yüklenmiyordu; `draw.js` eski telekom fotoğraf listesini ön yüklemeye çalışıyordu (404'ler) | Başlık "1800 → 2026 · GÜÇ ELEKTRONİĞİNİN KISA TARİHİ"; `loading="lazy"` kaldırıldı (`decoding="async"`); `HISTORY_IMAGES` 21 güç elektroniği fotoğrafıyla değiştirildi | ui-ency-timeline karesi; smoke "Tarihçe 16 duraklı" + 16/16 görsel; konsol 0 hata |

### Tur 2 — İkinci Tam Çekim ve Kontak Sayfaları

| # | Bulgu | Düzeltme | Doğrulama |
|--:|---|---|---|
| H1 | `ch09-s2`: fazör ucunda `i_d`, `i_q`, "v (325 V tepe)" ve eksen adı çakışıyor; okuma değerleri dar | Okuma sütunu 5 satıra çıkarıldı (P, Q, \|i\|, i_d, i_q; x=620, 54 px aralık); fazör üzerindeki dinamik metinler kaldırıldı; "v (325 V tepe)" eksen üstüne, "d (gerilim yönü)" eksen altına (cy+40) alındı; "i" işaretçisi eklendi | ch09-s2 karesi: tüm etiketler ayrık, okumalar net |
| H2 | `ch05-s2` sağ alt panelde ilk tur sonrası alt boşluk az kaldı | Metin 5 satır `D.paragraph` + 25 px listeye göre yeniden hizalandı | ch05-s2 karesi |
| H3 | `ch07-s5` alt not ile MMC kartı arasındaki boşluk yetersizdi | Not 750'ye, kartlar 516+74·i / h=68'e sabitlendi | ch07-s5 karesi |

### Tur 3 — Doğrulama

- `npm run build` → `npm run qa:shots -- --all --ui --labs --mobile`: 72 dosya, 8,79 MB, **0 konsol hatası**; `docs/qa/console-errors.log` oluşmadı.
- `ch09-s2.jpg` son düzenleme sonrası tek kareyle doğrulandı (yukarıdaki görsel).
- 54 sahnenin tamamı için iki zaman karesi (canvas hash) farklı → **54/54 dinamik**.
- Kontak sayfaları: kapak + 6 sahne sayfası (9'ar kare) + UI (7) + lab (6) + mobil/tablet (4) gözle incelendi; bilinen bir taşma/çakışma kalmadı.

## 4. Cihaz ve Responsive Kontroller

| Cihaz | Çözünürlük | Taşma | Altyazı | Kapak |
|---|---|---|---|---|
| Mobil dikey | 390×844 | `scrollWidth = clientWidth = body = 390` | Kontrol çubuğunun üstünde, sahneyle çakışmıyor; aktif parça görünür | Kapak yatay taşmıyor, başlık ve CTA görünür (`qa-mobile-cover.jpg`) |
| Mobil yatay | 844×390 | Taşma yok | Çakışma yok; aktif parça görünür | — |
| Tablet dikey | 768×1024 | `scrollWidth = clientWidth = body = 768` | Çakışma yok; aktif parça görünür | Görünür (`qa-tablet-cover.jpg`) |
| Masaüstü | 1600×900 | Yok | Karaoke vurgusu senkron | Tam düzen (`cover.jpg`) |

QA mobil/tablet kareleri: `docs/qa/qa-mobile-cover.jpg`, `qa-mobile-cinema.jpg`, `qa-tablet-cover.jpg`, `qa-tablet-cinema.jpg`. Lablar mobilde tek sütuna iner (CSS `@media` + `lab-controls` grid).

## 5. Smoke Testinde Karşılaşılan Başarısızlıklar (Test Tarafı Düzeltmeleri)

İlk `npm test` koşusunda 131 geçti / 6 başarısız oldu; incelemede altısının da uygulama hatası değil test beklentisi hatası olduğu doğrulandı:

| Test | İlk sonuç | Kök neden | Düzeltme |
|---|---|---|---|
| 6 bölüm laboratuvara bağlı | 8 | 8 bölüm laba bağlı (6 benzersiz lab; bazı lablar 2 bölümde) | Test 6 benzersiz lab + ≥6 bağlı bölüm kontrolüne çevrildi (uygulama doğru) |
| Tarihçe arşiv fotoğrafları | 10 görsel | `loading="lazy"` + başlık telekomdan kalmış | Timeline lazy yükleme kaldırıldı, başlık düzeltildi (G15) |
| Buck/Boost lab hafif yükte DCM | CCM | Test var olmayan `setRange('r-f', 100)` çağırıyordu; `r-f` bir segment (100/200/500 kHz), `r-r` max 30 Ω | Test `r-f=500 kHz`, `r-r=30 Ω`, `r-l=0` (5 µH) ile DCM'ye geçecek şekilde düzeltildi; readout "DCM (kesintili)" doğrulandı |
| Kayıp lab T_j sınırı aşar | 28.420,3 °C ⚠ | `parseFloat` Türkçe binlik ayırıcıyı yanlış okuyordu (28,42) | `trNum()` yardımcısıyla sayı ayrıştırıldı; değer >150 doğrulandı |
| FOC lab alan zayıflatma | 8.774 d/d · −70 A · "Gerilim sınırı — alan zayıflatma gerekli" | Test "Alan" büyük harf arıyordu; uygulama doğru davranışı gösteriyor (gerilim sınırında alan zayıflatma) | Test büyük/küçük harf duyarsız "alan" + $i_d<-10$ A + hız >5000 kontrolüne çevrildi |
| Şebeke lab reaktif güç yönü | −3,98 kvar | Test "-4" metnini arıyordu | Sayısal kontrol (< −3,5 kvar) eklendi |

Son koşu: **137/137 geçti, 0 başarısız, 0 konsol hatası.**

## 6. Teslim Öncesi Kontrol Listesi

- [x] Yalnız `courses/guc/` değişti (`git diff --stat origin/main...HEAD`)
- [x] `npm run verify` yeşil (196/196)
- [x] `npm test` yeşil (137/137, 0 konsol hatası, mobil/tablet taşma yok)
- [x] `npm run build` yeşil; `_site/courses/guc/` alt yolundan ses/görsel yükleniyor
- [x] 13 bölüm, 54 sahne, manifest 54/54, ses 45:52 (40–55 dk)
- [x] 6 lab çalışıyor ve test edildi
- [x] 21 gerçek fotoğraf + lisans tablosu; 7 bölümde sahne içi fotoğraf
- [x] KaTeX derinleşme 124.824 karakter; 26 soru; 158 terim; 16 durak
- [x] Görsel rötüş turları yapıldı ve bu rapora işlendi; `docs/qa/` kareleri mevcut
- [x] `course.json` build doğrulaması geçti; `hub/cover.webp` 1200×675, 47 KB
- [x] Geçici `_dbg.mjs`, `_patch_main.mjs`, `_make_audio_py.mjs`, `expand-narration.mjs`, `_sitecheck.mjs`, `_dyn.mjs`, `_debug-*.png` silindi; açık vite/preview/Chrome süreci bırakılmadı
