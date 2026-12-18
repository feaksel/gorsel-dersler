# QA RAPORU — Telden Göreve

**Tarih:** 18 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, npm 11.13.0, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4
**Kapsam:** 13 bölüm / 51 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Saha / Tarihçe), 6 laboratuvar, bölüm sonu ve final kartları, mobil/tablet yerleşimi, üretim derlemesi, canlı GitHub Pages.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|------|-------|-------|
| Görsel QA — 51 sahne (`%62` anı) | ✅ 51/51 render, **0 konsol hatası** | `docs/qa/c00s1.png` … `docs/qa/c12s4.png`, kontak sayfaları `docs/qa/_sheets/ch00…ch12.jpg` |
| Kapak + UI ekran görüntüleri | ✅ 7/7 | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-field.png`, `ui-ency-timeline.png` |
| Laboratuvar görüntüleri | ✅ 6/6 | `lab-wire.png`, `lab-connector.png`, `lab-crimp.png`, `lab-harness.png`, `lab-bus.png`, `lab-acceptance.png` |
| Smoke testleri (`npm test`) | ✅ **120/120** — geliştirme sunucusu (redirect ile 4175) ve `dist/` önizlemesi (port 4185) üzerinde ayrı ayrı | `tests/smoke.mjs` |
| Sayısal doğrulama (`npm run verify`) | ✅ **62/62** kontrol | `scripts/verify-numbers.mjs` |
| Üretim derlemesi (`npm run build`) | ✅ başarılı; JS 771,67 kB (gzip 251,51 kB), CSS 87,95 kB (gzip 23,62 kB) | `dist/` |
| Konsol hataları | ✅ sıfır (tüm QA ve smoke turları boyunca) | `docs/qa/console-errors.log` oluşmadı |
| Canlı site (GitHub Pages) | ✅ HTTPS 200 + **120/120** smoke testi, 0 konsol hatası | https://feaksel.github.io/aviyonik-kablaj/ (bkz. §7) |

> Vite'ın “>500 kB chunk” uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yükleniyor; ileride bölüm bazlı kod ayırma planlanabilir (`docs/PLAN.md` §8).

### Ortam / komutlar

```bash
npm ci
npm run dev                                # 127.0.0.1:4173
npm run qa:shots -- --chapters 0,1,2,3,4,5,6,7,8,9,10,11,12   # 51 sahne → docs/qa/ ; APP_URL ile hedef seçilir
npm run qa:shots -- --ui --cover --labs    # UI + kapak + 6 lab
npm test                                   # build + 120 Playwright smoke testi (dist, 4185)
npm run verify                             # 62 sayısal/içerik kontrolü
npm run docs:sunum                         # docs/SUNUM_METNI.md üretimi
```

QA betiği headless Chrome'un CSS geçişlerini dondurması nedeniyle ekran görüntüsü öncesi `transition/animation: none` enjekte eder; gerçek tarayıcıda geçişler normal çalışır. Kontak sayfaları `py -3.12 scripts/contact-sheet.py` ile üretilir (Pillow gerekir).

## 2. Smoke Testi Kapsamı (120 kontrol)

1. **Veri bütünlüğü & kapak (9):** 13 bölüm, 51 sahne, 51 manifest kaydı, toplam anlatım 2600,1 sn (43:20; `yazgi-tts-1` `male-01` yerel erkek ses), her bölümde ≥2 quiz ve derinleşme içeriği, kapak açık, kapak başlığı görünür, kapak yeni markayı taşır (eski proje adı geçmez).
2. **Başlat / oynat / duraklat (5):** kapaktan başlatma (Bölüm 00 Sahne 1), otomatik oynatma, `#btn-play`, `Space` ile yeniden başlatma, sinema görünürlüğü.
3. **Sahne gezinme (4):** ileri/geri düğmeleri, `Shift+→` / `Shift+←`.
4. **Zaman çizelgesi (2):** segmente tıklayınca ilgili sahneye atlama ve tıklanan orana yakın zamana konumlanma.
5. **Konsol & kısayollar (13):** hız döngüsü, odaklı düğmede `Space`’in düğmenin kendi işini yapması ve global oynatmayı tetiklememesi, CC, `C`, `M`, `S`; altyazı kelimelerinin dolu ve görünür olması; `B`, `D`, `L` ve `Esc` kısayolları.
6. **Ansiklopedi (23):**
   - Derinleşme: KaTeX formülleri işlenir, içerik yüklenir.
   - Mini Test: tüm sorular listelenir, doğru cevaplarla **2/2**, açıklamalar, doğru seçenek işaretleri, `localStorage` (`telden-goreve-v1`) kaydı.
   - Sözlük: 150 terim, “krimp” araması listeyi daraltır.
   - **Saha Rehberi:** 5 kapı, ilk kapı 10 madde, 18 standart satırı, özet başlığı; madde işaretlenince `fieldChecks`’e yazılır, ilerleme (1/10 ve 1/40) güncellenir; “Sıfırla” temizler; başka kapıya geçiş (Montaj) 10 maddeyi yükler.
   - Tarihçe: 16 durak, kartlar taşmadan yerleşir (yatay taşma yok), `Esc` çekmeceyi kapatır.
7. **Bölümler çekmecesi (3):** 13 kart, karta tıklayınca bölümü açma + çekmeceyi kapatma, aktif bölüm güncellemesi (04).
8. **6 laboratuvar (43):**
   - Her lab için açılış + canvas + kontrol sayısı, gezinmede aktiflik, slider/segment etkileşimi, kapanış.
   - **Kablo:** varsayılan 16 AWG · 4 A · 15 m → 1,80 V drop ile **KALIR**; 10 AWG’ye geçince **GEÇER**.
   - **Konnektör:** varsayılan senaryoda **MIL-DTL-38999 Seri III** önerilir; fiber sinyalde **ARINC 801** öne çıkar.
   - **Krimp:** Numune A kabul → 1/6 ilerleme; Çekme Testi’nde 20 AWG minimumu **92 N**; 50 N → YETERSİZ, 120 N → SINIR AŞILDI.
   - **Demet:** varsayılan 3×/10×OD; koaksiyel eklenince 6×/10×OD (`6×OD` min); poliimid eklenince 10×/15×OD (`15×OD` opt).
   - **Veri yolu:** doğru sonlandırmada TEMİZ (Γ=0,00); sonlandırma yoksa BOZULMUŞ (Γ=+1,00, VSWR=∞); 100 Ω yanlış sonlandırmada Γ≈0,12, VSWR≈1,28; 25 ft stub (sınır 20 ft) bozulma yaratır.
   - **Kabul testi:** 4 test → günlük 4/4; yanlış teşhis uyarı verir; Vaka 1’de “kesintili kontak” doğru teşhis olarak onaylanır; vaka değişince testler/teşhis sıfırlanır.
   - **Gezinme:** lab çubuğuyla Veri Yolu labına geçiş; “İlgili bölümü aç” → Bölüm 08 Sahne 1; `#lab-close` kapatır.
9. **Bölüm sonu kartı (4):** bitişte kart, “Sıradaki durak” metni, “Sonraki Bölüm” ile 01’e geçiş, kartın gizlenmesi.
10. **Final kartı & devam (5):** Bölüm 12 sonunda “YOLCULUK TAMAMLANDI”, yeniden başlat düğmesi, kapağa dönüş, sayfa yenileme sonrası “Kaldığınız yerden devam et” ve kaldığı bölüm/sahneye (03/1) dönüş.
11. **Mobil ve tablet (6):** 390×844, 844×390, 768×1024: altyazı video çerçevesinin üstüne binmez, yatay sayfa taşması yok.
12. **Konsol / sayfa hataları (1):** test boyunca 0 hata.

## 3. QA Sürecinde Bulunan ve Kapatılan Bulgular

### İçerik / ses
| # | Bulgu | Düzeltme | Doğrulama |
|---|-------|----------|-----------|
| 1 | “hava elverişliliği” ifadesinin TTS telaffuzu hatalıydı (ch06-s4, ch12-s4) | `generate_audio.py` sözlüğüne okunuş girdisi eklendi; iki sahne CUDA TTS + whisper hizalama + ffmpeg mastering ile yeniden üretildi, manifest güncellendi | Manifest süreleri/hizalamaları (min %98,6 kapsama), `verify-numbers` toplam 2600,1 sn |
| 2 | Derinleşme notlarında yazım/imla düzeltmeleri (ör. ch10 metinleri) | `src/data/deep/*.js` gözden geçirildi, düzeltildi | `verify` metin korumaları, 62/62 |
| 3 | Tarihçe sıralamasında “1970–80’ler” Kapton kaydı 1978’den sonra geliyordu (kronolojik görünüm bozuktu) | Kayıt “1980’lar — Kapton dersi: ark izi uyarıları” olarak netleştirildi; metin 1970’lerde yükseliş + 1980’lerde uyarılar biçiminde düzeltildi | `timeline.js` 16 durak; sıra 1967 → 1973 → 1978 → 1980’lar → 1996… |
| 4 | Sayısal doğrulama betiğinde AWG kesit oranı beklentisi yanlıştı (3 adım “1,995”, 10 adım “10,0”) | Gerçek değerler 2,005 ve 10,164 olarak düzeltildi (formül `92^(2n/39)`) | `npm run verify` 62/62 |

### Görsel taşma / çakışma düzeltmeleri (51 sahne kontak sayfası incelemesi)
| Dosya / sahne | Bulgu | Düzeltme |
|---------------|-------|----------|
| `cover.js` | Uçak panelindeki kırmızı etiket “İNİŞ TAKIMI” etiketiyle çakışıyordu; harness kablolarından biri alt etikete değiyordu | Etiket konumu ve tel güzergâhları/alt yazı yeniden konumlandırıldı |
| `ch00.js` s1 | Kırmızı uyarı rozeti “İNİŞ TAKIMI” etiketinin üstüne biniyordu | Rozet boş alana taşındı |
| `ch01.js` s1 | AWG bar grafiğinde ilk sahne fazında değerler erken görünüyordu | Barlar animasyon sırasına göre kapılandı (`ep`) |
| `ch01.js` s2 | Osilokop yansıma darbesi küçük amplitüdlüydü, `%62` anında zor görünüyordu | Genlik `amp: 98` ile belirginleştirildi |
| `ch02.js` s2 | Formül ve sağ panel metni taşıyordu | Formül puntosu küçültüldü |
| `ch02.js` s3 | Yalıtım aileleri kartları panel genişliğini aşıyordu | Kart genişliği 266 px, boşluk 14 px, başlangıç x=112 ile 5 kart sığdırıldı |
| `ch03.js` s3 | Callout için ayrı kontak çizimi yoktu, etiket boşluğa bakıyordu | Kesitten bağımsız kontak görseli eklendi |
| `ch03.js` s4 | Sağ panel ile 6 aile kartı ve başlık üst üste biniyordu | Sağ panel kısaltıldı; aile kartları alt sıraya (y=540–632) alındı; etiket y=696’ya taşındı |
| `ch04.js` s3 | Sağ kartlar/başlık ve alttaki boyuna kesit şeridi taşıyordu | Kart yükseklikleri ve alt şerit (y=558, h=170) yeniden yerleştirildi |
| `ch04.js` s4 | Çekme testi sahnesinde sonuç kartları ve bar/notlar iç içe geçiyordu | Sahne yeniden düzenlendi: sonuç kartları sol panele, barlar/notlar sağ panele alındı |
| `ch05.js` s2 | Grafik altındaki açıklama notu panel dışına taşıyordu | Taşan not kaldırıldı |
| `ch05.js` s4 | Isıyla büzüşme kartları/lejant taşıyordu | Kartlar ve konumlar düzeltildi |
| `ch05.js` s1 | “KONTROLLÜ SIYIRMA” ve katman açıklama etiketi 01/02/03 kesme rozetlerinin üstüne biniyordu | Açıklama panel başlığının altına (x=102, y=262), “KONTROLLÜ SIYIRMA” sağa hizalı (x=1498) taşındı; kontak hattı serbest kaldı |
| `ch06.js` s1 | Alt kablo listesi paneli tabloyu kesiyordu | Panel yüksekliği ve kolon genişlikleri artırıldı |
| `ch06.js` s2 | Örnek etiketi (“22 tel · 20–22 AWG”) panel sınırına değiyordu | Etiket y=494’e alındı |
| `ch07.js` s1 | Fretting korozyonu açıklaması kartı taşıyordu | Metin 3 satıra sınırlandı, çözüm satırı kısaltıldı |
| `ch08.js` s1 | Alt açıklama satırları üst üste biniyordu; dalga başlığı yanlış yerdeydi | Alt metinler yeniden yerleştirildi, dalga açıklaması başlığa alındı |
| `ch08.js` s3 | Sol panel koordinatları sıkışıktı, etiketler panel dışına taşıyordu | Koordinatlar sıkılaştırıldı, etiketler panel içine alındı |
| `ch10.js`, `ch11.js`, `ch12.js` | Yazım/dizgi hataları (EED ifadeleri, AFDX kaynağı vb.) | Metinler gözden geçirilip düzeltildi |
| Lab `harness` | İlk ekran görüntüsünde demet kesiti aşırı küçük çiziliyordu (px/mm ölçeği 4’te sıkışıyordu) | Ölçek `140 / max(3,5, OD/2)` ve 4–28 px/mm aralığı ile yeniden hesaplandı; kesit ve ölçü çizgisi dengelendi |
| Lab `wire` | Sıcaklık barı etiketi/barı alt panele sıkışıyordu | Etiket ve bar 8 px yukarı alındı |
| Lab `connector` | Uzun toggle etiketleri taşabiliyordu | `.toggle-row` / `.ctl` için taşma ve satır kırma kuralları eklendi |

### Test altyapısı düzeltmeleri
| Bulgu | Düzeltme |
|-------|----------|
| Saha Rehberi özeti `.field-intro` içinde değil `.deep-lead` içindeydi; smoke testi yanlış seçiciyi okuyordu | Test `.deep-lead` okuyacak şekilde güncellendi |
| Özel tasarım checkbox (`field-check`) görsel kutunun altında kaldığından Playwright `.check()` pointer interception hatası veriyordu | Test gerçek kullanıcı davranışını taklit ederek `.field-item` etiketine tıklıyor |
| `npm test` 4173’te çalışan başka bir projenin sunucusuna bağlanabiliyordu | Test artık `APP_URL` verilmedikçe önce `npm run build` alıp `dist/` önizlemesini 4185 portunda başlatıyor; `preview` komutuyla çakışma yok |
| **Canlı sitede 15 adet 404**: `draw.js` içindeki `HISTORY_IMAGES` listesi önceki projenin `img/history/*.webp` görsellerini ön belleğe almaya çalışıyordu. Vite dev sunucusu bilinmeyen yollara `index.html` (HTTP 200) döndürdüğü için hatayı gizlemişti; GitHub Pages 404 döndürünce canlı smoke testi 119/120 ile yakaladı | Liste boşaltıldı (`const HISTORY_IMAGES = []`); tarihçe zaten görsel kullanmıyor. Commit `555f1fb` | Yeni dağıtım sonrası canlı site: HTTP 200, **120/120**, 0 konsol hatası |

## 4. Sayısal Doğrulama (`npm run verify` — 62/62)

Doğrulanan başlıca değerler: 22 AWG 2 A 40 m döngü ΔV=4,237 V; 16 AWG aynı koşulda 1,054 V; 12 AWG 0,417 V (%1,49); 28 V’ta %2 sınırı 0,56 V; 12 AWG kayıp gücü 0,834 W; 100 °C sıcaklık düzeltmesi 0,274 Ω; 24 AWG çap 0,511 mm; 12 AWG çap 2,053 mm; AWG kesit oranları 3 adım 2,005×, 10 adım 10,164×; Γ(150 Ω, 78 Ω)=0,316 / VSWR=1,923; Γ(100 Ω, 78 Ω)=0,124 / VSWR=1,282; pigtail 25 nH @100 MHz = 15,708 Ω; NASA çekme 22/57, 20/92, 16/183, 12/459 N ve monotonluk; OD=12,4 mm için 6×OD 74,4 mm, 3×OD 37,2 mm, 10×OD 124 mm, 15×OD 186 mm; 50.000 ft 11,6 kPa, 60.000 ft 7,2 kPa; ASTM E595 TML %1,0 / CVCM %0,10; MIL-STD-464 faying 2,5 mΩ / ekran–gövde 15 mΩ; HERO RF marjı 16,5 dB; 1553 1 Mbps; ARINC 429 100/12,5 kbps. Veri bütünlüğü: 13 bölüm, 51 sahne, ≥2 quiz/bölüm, derinleşme, 150 terim, 16 zaman durağı, 5 kapı/40 madde, 18 standart, 6 lab, 51 manifest + mp3 + kelime zamanlaması, toplam 43,33 dk, eski proje kalıntısı yok, standart başlıkları derinleşmede mevcut, piroteknik güvenlik uyarıları mevcut, tüm lab modülleri gerçek uygulama (>4 kB).

## 5. Görsel ve İşlevsel Kalite Notları

- **Sahne okunabilirliği:** 1600×900 tasarım dünyası, 1280×720 ekran görüntüsü ölçeğinde tüm kritik metinler seçilebilir; kontak sayfaları (`docs/qa/_sheets/chXX.jpg`) her bölüm için 2×2 düzeninde üretildi ve tek tek incelendi.
- **Altyazı:** kelime vurgulu karaoke; `p=0.62` karelerinde cümle ortası vurgusu doğru; mobil dikey/yatay/tablet görünümlerinde video çerçevesi ile çakışma yok.
- **Saha Rehberi:** `fieldChecks` anahtarları `${clId}:${idx}` biçiminde; sekme değiştirme ve sıfırlama durumu koruyor; 18 standart bağlantısı dış sekmelerde açılıyor (`rel="noopener noreferrer"`).
- **Erişilebilirlik:** tüm etkileşimli öğelerde `aria-label`/`role`, `aria-hidden` durumları ve klavye kısayolları test edildi.

## 6. Bilinen Sınırlar

- Lab modelleri (gerilim düşümü/termal, demet çapı, veri yolu yansıması, konnektör puanlaması) **öğretici yaklaşımlardır**; sertifikasyon veya seçim onayı için SAE AS50881 / AIR6540, üretici veri sayfaları ve program gereksinimleri esas alınmalıdır. Bu durum her labın altında ve ilgili bölümlerde açıkça yazılıdır.
- Tarihçe kartları bu projede görsel kullanmaz (yıl rozeti + metin); görsel yükü azdır.
- Tek sayfa paketi ~772 kB JS; ilk yükleme yerel/statik olduğundan hızlıdır, ancak gelecekte kod ayırma düşünülebilir.

## 7. Yayın Doğrulaması

- Depo: https://github.com/feaksel/aviyonik-kablaj (branch `main`)
- Canlı site: https://feaksel.github.io/aviyonik-kablaj/
- GitHub Actions `.github/workflows/deploy.yml`: `npm ci` → `npm run build` → `.nojekyll` → Pages artifact → deploy.
  - İlk çalıştırma (50183173652) Pages kaynağı henüz etkin değilken `configure-pages` adımında düştü; `POST /repos/feaksel/aviyonik-kablaj/pages` (`build_type=workflow`) ile Pages etkinleştirildi ve çalıştırma yeniden tetiklendi → ✅.
  - İkinci dağıtım (50184578303, `555f1fb`): build + deploy ✅ (yalnızca Actions'ın Node 20 kullanım uyarısı var; işlevsel etkisi yok).
- Yayın sonrası doğrulama:
  - `GET https://feaksel.github.io/aviyonik-kablaj/` → **HTTP 200** (12.570 bayt, `<title>Telden Göreve — Aviyonik Kablaj, Konnektör ve Harness Mühendisliği</title>`).
  - `HEAD https://feaksel.github.io/aviyonik-kablaj/audio/ch00-s1.mp3` → **HTTP 200** (449.872 bayt).
  - `APP_URL=https://feaksel.github.io/aviyonik-kablaj/ node tests/smoke.mjs` → **120 geçti, 0 başarısız**, konsol hatası yok.
  - İlk canlı koşu 119/120 idi; tek hata §3’teki eski tarihçe görselleri 404’üydü. Düzeltme (`555f1fb`) dağıtıldıktan sonra tüm testler geçti.
  - Ek canlı ağ kontrolü (başlat → sonraki sahne → Ansiklopedi sekmeleri → laboratuvar): 0 adet 4xx/5xx yanıtı, 0 konsol hatası; `audio.readyState = 4` ve `audioSrc` `audio/ch00-s2.mp3`.
