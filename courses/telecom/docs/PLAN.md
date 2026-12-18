# SIFIRDAN GIGABIT'E — Ürün ve Prodüksiyon Planı

> **Elektrikten Işığa, Bir Bitin İki Asırlık Yolculuğu**
> Elektrik-elektronik mühendisliği öğrencileri ve teknik meraklılar için sesli, animasyonlu, etkileşimli Türkçe telekomünikasyon ansiklopedisi.

---

## 1. Vizyon

Bir telefon ekranına dokunduğumuzda görünmeyen bir dünya harekete geçer: Bakır telde yönelen elektronlar, havada ışık hızıyla yayılan elektromanyetik alanlar, cam lifin içinde tam iç yansımayla ilerleyen fotonlar, milyarlarca kez saniyede genlik ve faz değiştiren taşıyıcılar, paketlere bölünüp kıtalar aşan bitler...

**Sıfırdan Gigabit'e**, bu zinciri tek bir sinematik deneyimde, en temel fizikten başlayıp bugünün 800G/1.6T optik omurgasına ve 6G/kuantum ufuklarına kadar anlatır. Amaç konuyu popülerleştirip yüzeyselleştirmek değil; **EE öğrencisinin sezgisini besleyen, matematiği doğru kullanan, mühendislik pratiğini gösteren** bir görsel ders kitabı kurmaktır.

**Tek cümlelik hedef:** İzleyici, 50 dakikalık sesli animasyon sunumunun sonunda "Wi-Fi'dan fibere, FM'den 256-QAM'e, Shannon'dan BGP'ye" her katmanın *neden* ve *nasıl* çalıştığını, kendi kendine basit hesaplar yapabilecek ve doğru sorular sorabilecek düzeyde anlar.

### Hedef kitle
- Elektrik-elektronik, bilgisayar, haberleşme mühendisliği lisans öğrencileri (1.–4. sınıf).
- Teknik lise / meslek yüksekokulu öğrencileri ve haberleşmeye meraklı geliştiriciler.
- Teknik satış, saha, şebeke, ürün yönetimi gibi alanlarda çalışan ve uçtan uca resmi görmek isteyen profesyoneller.

### Pedagojik ilkeler
1. **Önce sezgi, sonra denklem, hemen ardından sayı.** Her kavram önce görsel bir benzetme/animasyonla tanıtılır; ardından doğru denklem ve sembol tanımları verilir; sonunda çözümlü bir sayısal örnekle çivilenir.
2. **Tekrarlayan kahramanlar.** Sinüzoid, Fourier prizması, empedans uyumu, takımyıldız, göz diyagramı, spektrum ve paket gibi motifler bölümler boyunca geri döner; böylece izleyici yeni kavramı tanıdık bir görselin üzerine inşa eder.
3. **"Neden böyle?" sorusu.** Her standart bir *problem → kısıt → tasarım ödünleşmesi* anlatısıyla sunulur: Neden QAM'de yüksek kademe her zaman iyi değil? Neden Wi-Fi ile 5G farklı? Neden fiberde hâlâ DSP var? Neden paket anahtarlama devre anahtarlamayı yendi?
4. **Yanlış anlamaları açıkça düzelt.** "Fiber ışıkla çalışır, o zaman elektrik kullanmaz", "daha yüksek frekans = daha hızlı veri", "5G hızlıysa tek başına yeter", "bps ile Baud aynıdır", "Shannon-Hartley sadece teorik bir süs" gibi yaygın hatalar animasyon içinde kırmızı etiketle işaretlenir.
5. **Aktif öğrenme.** Her bölümün sonunda 2 çoktan seçmeli soru; 6 interaktif laboratuvar; sözlük; zaman tüneli; anlatının tam metni.
6. **Erişilebilirlik.** Altyazı (kelime kelime vurgulu), oynatma hızı, duraklatma, klavye kısayolları, hareket azaltma tercihi (dekoratif parçacıklar sadeleşir), yüksek kontrast, ekran okuyucu için anlamlı başlıklar.

---

## 2. İçerik Haritası (13 Bölüm, 60 Sahne)

Toplam seslendirme hedefi: **~45–55 dakika** Türkçe nöral erkek seslendirme (`erkamk/yazgi-tts-1`, `male-01`, yayın mastering'i -16 LUFS), her sahne 33–67 saniye. Bölüm başına 4–6 sahne; her sahnede tek bir ana fikir ve özel olarak kodlanmış bir canvas animasyonu.

| # | Bölüm | Ana Soru | Sahneler (kısa ad) | Renk paleti | Laboratuvar bağlantısı |
|---|-------|----------|--------------------|-------------|------------------------|
| 00 | **Bir Tıkın Anatomisi** (Açılış) | Parmağımız ekrana değdiğinde arka planda ne oluyor? | Yolculuk başlıyor · Ağın katmanları · iki asırlık zincir | Amber / Cyan | — |
| 01 | **Sinyalin Grameri** | Bilgiyi taşıyan dalga nasıl tarif edilir? | Dalganın anatomisi · Fourier prizması · Bant genişliği & zaman · Desibel, gürültü, filtre | Cyan / Lilac | Harmonik Sentez |
| 02 | **Görünmeyen Kuvvet** | Elektrik ve manyetizma nasıl ışık hızında bilgi taşır? | Yükler ve alanlar · Maxwell'in dört denklemi · Işık hızında dalga · Anten & Friis · Kılavuzlu dalga & empedans | Amber / Magenta | Link Bütçesi |
| 03 | **Analog Çağ** | Ses ve müzik, kabloya ve havaya nasıl bindi? | Telgraf · Telefon · Taşıyıcı & AM · FM & süperheterodin · FDM | Bakır / Krem | Modülasyon Osiloskobu |
| 04 | **Dijitalleşme** | Kesintisiz bir dünya, bitlere nasıl dönüştü? | Örnekleme & Nyquist · Kuantizasyon · PCM & companding · T1, TDM & dijital omurga | Yeşil / Cyan | Örnekleme & PCM |
| 05 | **Enformasyonun Fiziği** | Bilginin ölçüsü, sınırı ve gürültüye karşı zaferi nedir? | Entropi · Kaynak kodlama · Shannon-Hartley · Hata düzeltme & modern kodlar | Violet / Amber | Entropi & Kapasite |
| 06 | **Modülasyonun Sanatı** | Bitler elektromanyetik dalganın neresine yazılır? | I/Q & temel modülasyonlar · QAM · Pulse shaping, eye & BER · OFDM · Spread spectrum & CDMA · MIMO & beamforming | Coral / Cyan | QAM Takımyıldızı |
| 07 | **Bakırın Sınırları** | Sıradan bir çift burgu nasıl gigabit taşır? | Çift burgu & diferansiyel · Ethernet PHY evrimi · DSL & DOCSIS · Koaksiyel, PoE, EMC | Copper / Teal | — |
| 08 | **Işığın Otoyolu** | Cam bir lif, neden bakırın bin katı kapasite taşır? | TIR & sayısal açıklık · Multimode/singlemode & dispersiyon · Lazer, dedektör, coherent · EDFA & WDM · PON & denizaltı kabloları | Cyan / Violet | — |
| 09 | **Paketlerin Yükselişi** | İnternet neden devre değil, paket üzerine kurulu? | Devre mi paket mi? · Katmanlar & encapsulation · Ethernet frame, MAC & switch · IP, ARP, DNS, yönlendirme · TCP, QUIC, TLS · Omurga & veri merkezi | Sky / Amber | — |
| 10 | **Kablosuzun Büyüsü** | Havada, paylaşılan bir ortamda milyarlarca cihaz nasıl haberleşir? | CSMA/CA & gizli terminal · Wi-Fi: 802.11b'den Wi-Fi 7'ye · Hücresel evrim 1G→4G · 5G NR · Kısa menzil, IoT & uydu · Spektrum yönetimi | Orange / Blue | Link Bütçesi |
| 11 | **Uçtan Uca** | Teorik kapasite, sahada güvenilir bir sisteme nasıl dönüşür? | Link bütçesi · Telemetri & gözlemlenebilirlik · TLS, PKI & kuantum tehdidi · Standartlar, EMC & enerji | Emerald / Rose | Link Bütçesi |
| 12 | **Yarının Ağı** (Final) | Bugün neredeyiz, yarın hangi fiziksel ve matematiksel sınırlara dayanacağız? | 800G & coherent ışık · 5G-Advanced & 6G · Kuantum iletişim · Büyük sentez: 10 ilke & yol haritası | Ice / Violet / Gold | — |

Her bölüm ayrıca şu katmanlara sahiptir:
- **Derinleşme paneli:** ~600–800 kelimelik ek metin, KaTeX ile dizilmiş formül kartları, çözümlü örnek, "sık karıştırılanlar" ve pratik mühendislik notları.
- **Mini test:** 2 soru, anında açıklamalı geri bildirim, bölüm başına skor takibi.
- **Sözlük:** 154 terim, İngilizce karşılık, Türkçe tanım, ilgili bölüm.
- **Tarihçe:** Kamu malı / CC lisanslı 13 tarihsel fotoğrafla 18 duraklı zaman tüneli (1837 telgraftan 2026 1,6T Ethernet ve 5G Türkiye'ye).
- **Tam metin:** Altyazılar ve dışa aktarılabilir `docs/SUNUM_METNI.md`.

---

## 3. Deneyim Tasarımı

### 3.1 "Sinematik ders" arayüzü
- **Kapak (Cover):** Tam ekran canvas üzerinde canlı dalga → darbe → ışık demeti morph'u, dev başlık, istatistikler ve "Yolculuğu Başlat" / "Bölümlere Göz At" CTA'ları. İlk yüklemede tarayıcı otomatik oynatma kısıtı nedeniyle kullanıcı hareketiyle başlar.
- **Sahne:** 1600×900 mantıksal dünyada çizilen canvas; üstte ince marka çubuğu; sağ üstte Bölümler / Laboratuvar / Ansiklopedi; altta sinema konsolu.
- **Altyazı:** Sahne metni 9–12 kelimelik cümle parçalarına bölünür; aktif kelime vurgulanır (kelime zamanlamaları TTS `WordBoundary` verisinden). CC düğmesiyle kapatılabilir.
- **Konsol:** Sahne dilimli zaman çizelgesi (tıklanabilir/sürüklenebilir), önceki/oynat/sonraki, bölüm+sahne başlığı, süre, hız (0.75×–1.75×), CC, sessize alma, "Derinleşme" ve tam ekran.
- **Bölüm sonu:** Canvas'ta final kartı; "Sonraki bölüm" ve "Derinleşme / Mini Test" CTA'ları. Otomatik geçiş yoktur; sunum kontrolü izleyicide kalır.
- **Bölüm cam kartı:** Bölüm değişiminde 2,2 saniyelik sinematik başlık animasyonu (bölüm numarası, adı, alt başlık).
- **Klâvye:** `Space` oynat/duraklat, `←/→` 5 sn geri/ileri, `Shift+←/→` önceki/sonraki sahne, `N` sonraki bölüm, `C` altyazı, `M` sessize al, `Esc` panel kapat.

### 3.2 Görsel dil
- **Tema:** "Gece laboratuvarı + bilimsel belgesel" — derin mürekkep (`#05070d`), ince teknik ızgara, yumuşak radial ışımalar, film greni, köşe işaretleri, monospaced HUD etiketleri.
- **Tipografi (self-hosted):** Başlık: Space Grotesk Variable; gövde: Manrope Variable; teknik etiket/formül: JetBrains Mono Variable. Tümü latin-ext (Türkçe karakter) destekli.
- **Renk:** Her bölümün kendi 2 vurgu rengi vardır (yukarıdaki tablo). CSS değişkenleri kapak, başlık, ilerleme çubuğu ve drawer vurgularını bölüme göre yumuşakça değiştirir. Canvas aynı paleti kullanır.
- **Canvas dilbilgisi:** 1600×900 dünya; güvenli içerik alanı x∈[80,1520], y∈[56,760] (alt 140 px altyazıya ayrılır). Başlık bloğu sol üstte: küçük monospace etiket + büyük sahne başlığı + isteğe bağlı tek satır tez. Sağ üstte ince "bölüm ilerleme" noktaları ve dekoratif dalga/ızgara.
- **Hareket:** `u = t / süre` tabanlı sahne zaman çizelgesi; girişler `outCubic`, vurgular nabız, veri akışları sabit hızda döngü. Hareket azaltma tercihinde (`prefers-reduced-motion`) parçacık/gürültü katmanı azaltılır; işlevsel animasyon korunur.
- **Ses:** Tek anlatıcı (`tr-TR-EmelNeural`, sıcak ve net). Sahneler arası 250–400 ms sessizlik. Arka plan müziği yok; odak anlatıda. Ses seviyesi düğmesi + sessize alma.

### 3.3 Tekrar kullanılabilir sahne şablonları
1. Başlık & tez bloğu; 2. Sol/sağ bölünmüş "kavram + canlı simülasyon"; 3. Merkezde büyük fiziksel sahne + etiket çağrıları (callout); 4. Zaman çizelgesi / evrim merdiveni; 5. Blok diyagram + içinden akan sinyal/paket; 6. Spektrum/waterfall + yan panel; 7. Karşılaştırma panelleri (A vs B); 8. Denklem kartı + çözümlü sayısal örnek; 9. Katmanlı kapsülleme / yığın; 10. Harita/topoloji üzerinde paket rotası; 11. Takımyıldız + gürültü bulutu; 12. Zaman-frekans ızgarası (resource grid); 13. Göz diyagramı + BER eğrisi; 14. Bağlantı bütçesi merdiveni; 15. Kapanış ilkeleri ızgarası.

---

## 4. Teknik Mimari

```
telecom-visualization/
├─ docs/                     PLAN, araştırma paketleri, sunum metni, kaynakça, QA
├─ script/                   narration.json (üretilmiş), TTS üretici
├─ public/
│  ├─ audio/                 sahne başına mp3 + manifest.json (kelime zamanlamaları)
│  └─ img/                   tarihsel fotoğraflar (optimize edilmiş) + lisanslar
├─ src/
│  ├─ main.js                uygulama durumu, oynatıcı, klavye, drawer, lab, quiz
│  ├─ styles.css             sinematik arayüz, responsive, erişilebilirlik
│  ├─ data/
│  │  ├─ chapters.js         bölüm/sahne metinleri, derinleşme HTML'leri, testler
│  │  ├─ glossary.js         sözlük
│  │  ├─ timeline.js         tarihçe
│  │  └─ labs.js             laboratuvar açıklamaları
│  ├─ engine/
│  │  ├─ draw.js             canvas primitifleri (metin, ızgara, dalga, eksen, kart, ok, parçacık…)
│  │  ├─ stage.js            sahne orkestrasyonu, geçişler, zamanlama
│  │  ├─ cover.js            kapak canvas animasyonu
│  │  ├─ captions.js         kelime bazlı altyazı
│  │  └─ audio.js            HTMLAudio + manifest + fallback zamanlayıcı
│  ├─ chapters/ch00.js … ch12.js   her bölümün özel canvas sahneleri
│  ├─ labs/                  6 interaktif laboratuvar modülü
│  └─ ui/                    sidebar, encyclopedia, quiz, lab shell, ikonlar
├─ scripts/
│  ├─ extract-narration.mjs  chapters.js → narration.json
│  ├─ generate_audio.py      Edge TTS + WordBoundary → mp3 + manifest
│  ├─ fetch-images.mjs       Wikimedia görsellerini indir/küçült (Python/Pillow)
│  └─ qa-screenshots.mjs     Playwright ile her sahnenin görsel doğrulaması
└─ tests/                    Playwright smoke testleri (oynatma, navigasyon, lab, quiz)
```

### 4.1 Teknoloji seçimi
- **Vite + vanilla ES modülleri:** Hızlı, bağımlılığı az, canvas üzerinde tam kontrol. React'e gerek yok; durum makinesi küçük ve öngörülebilir.
- **Canvas 2D (1600×900, devicePixelRatio ölçekli):** 60 sahnenin tamamı için deterministik, zaman-tabanlı (`t`, `u`) çizim; ekran görüntüsü QA'sı kolay. WebGL yok.
- **KaTeX:** Derinleşme panelindeki formüllerin kaliteli dizgisi.
- **Playwright-core + sistem Chrome:** Otomatik ekran görüntüsü ve smoke testleri.
- **Edge TTS (Python `edge-tts`):** Ücretsiz nöral Türkçe ses; `WordBoundary` ile kelime zamanlaması; mp3 48 kbps mono yeterli (ses için ~3,5 MB/10 dk).
- **Pillow:** Tarihsel fotoğrafları 800 px genişliğe küçültme, WebP/JPEG optimize.

### 4.2 Oynatma durumu
```
state = { chapter, scene, time, duration, playing, speed, cc, muted, completedScenes, quizScores, resume }
```
- `audio.currentTime` görsel zamanın tek kaynağıdır. `requestAnimationFrame` döngüsü: `t = audio.currentTime`; `stage.render(chapter, scene, t, duration)`; altyazı sözcük indeksi ikili arama; zaman çizelgesi güncelleme.
- Sahne bitince: sonraki sahneye otomatik geç (aynı bölüm içinde); bölüm sonunda `ended` durumuna geç, final kartı çiz, CTA göster.
- Ses yüklenemezse/çalınamazsa: `fallback` zamanlayıcı (performance.now) ile görsel ve altyazı yine oynar; kullanıcıya küçük "Ses yüklenemedi — sessiz oynatım" bildirimi.
- Bölüm değişiminde `chapters.js` sırasına göre palet CSS değişkenleri güncellenir; cam kart 2,2 sn gösterilir.
- İlerleme `localStorage`'a yazılır (`sifirdan-gigabite-v1`): son konum, tamamlanan sahneler, quiz skorları, tercih edilen hız/altyazı.

### 4.3 Ses üretim hattı
1. `npm run audio:extract` → `script/narration.json` (sahne id, metin).
2. `py -3.12 scripts/generate_audio.py` → her sahne için `public/audio/<id>.mp3`; `Communicate(text, voice, rate="-4%", boundary="WordBoundary")` akışıyla ses ve kelime olayları; ffprobe ile süre; `manifest.json`:
```json
{ "voice": "tr-TR-EmelNeural", "scenes": { "ch01-s1": { "duration": 52.4, "words": [{"t":0.12,"d":0.34,"w":"Bir"}, ...] } } }
```
3. Eksik/boş ses dosyası kontrolü; toplam süre raporu.
4. `chapters.js`'te ses yoksa bile tahmini süre (`words/2.15` sn) ile çalışır.

### 4.4 İnteraktif laboratuvarlar (6)
| Lab | Bölüm | Kontroller | Göstergeler / Öğretilen |
|-----|-------|-----------|--------------------------|
| **Harmonik Sentez** | 01 | Harmonik sayısı, gürültü, dalga türü (kare/testere/üçgen) | Zaman dalgası + spektrum çubukları; bant genişliği–kenar keskinliği; Gibbs olgusu |
| **Modülasyon Osiloskobu** | 03 | Tür (AM/FM/ASK/FSK/BPSK), mesaj ve taşıyıcı frekansı, modülasyon indeksi/Δf, SNR | Mesaj, taşıyıcı, modüleli dalga + spektrum; AM bant genişliği 2fm, FM Carson, verim/bit oranı |
| **Örnekleme & PCM** | 04 | fm, fs, bit derinliği, kuantizasyon aç/kapa | Örnekler, alias hayalet dalga, kuantizasyon hatası, SQNR = 6,02n+1,76 dB, bit hızı; "Nyquist'i ihlal et" |
| **Entropi & Kapasite** | 05 | 4 sembollü olasılık dağılımı; B (MHz), SNR (dB) | H(X) ≤ log₂4; Shannon-Hartley C = B log₂(1+SNR), spektral verim; düşük/yüksek SNR rejimleri |
| **QAM Takımyıldızı** | 06 | QPSK/16/64/256-QAM, SNR | Gürültülü semboller, karar sınırları, yaklaşık BER/SER, bit/sembol, EVM; yüksek kademe = daha fazla SNR |
| **Kablosuz Link Bütçesi** | 02, 10, 11 | Senaryo (Wi-Fi 6E, 5G mid-band, 28 GHz mmWave, LEO uydu), mesafe, frekans, bant genişliği, EIRP, kazançlar, NF | FSPL, alınan güç, termal gürültü tabanı, SNR, Shannon kapasitesi; dBm merdiveni + canlı bağlantı görseli |

Her laboratuvar: kısa "ne görmeliyim?" yönlendirmesi, sıfırlama, erişilebilir `range` input'ları, sayısal okumalar, mobil uyumlu yerleşim.

### 4.5 Ansiklopedi çekmecesi (sağ panel)
- **Derinleşme:** Aktif bölümün zengin metni; formül kartları KaTeX; "Sık karıştırılanlar" uyarı kutusu; "Sahada not" vurgusu.
- **Mini Test:** 2 soru; seçim sonrası doğru/yanlış renkleri + açıklama; skor kaydı; "Tekrar dene".
- **Sözlük:** Arama kutusu; 154 terim; bölüm çipiyle filtrelenebilir.
- **Tarihçe:** Görselli zaman tüneli; her kartta yıl, başlık, kısa açıklama, fotoğraf ve lisans/atıf satırı.
- Çekmece açıldığında ses duraklatılır; kapatınca kaldığı yerden devam etmek için büyük oynat düğmesi nabız atar.

---

## 5. Prodüksiyon Akışı ve İş Paketleri

| Aşama | İş | Çıktı | Durum |
|-------|----|-------|-------|
| P0 | Keşif, ortam doğrulama, plan | `docs/PLAN.md` | ✅ |
| P1 | Paralel SOTA araştırma (4 ajan: sinyal/EMT/analog/dijital, bilgi/modülasyon/bakır/fiber, ağ/kablosuz/uctan uca, gelecek/görsel/fotoğraf) | `docs/arastirma/*.md` | ✅ |
| P2 | İçerik yazımı: 60 sahne anlatısı, 13 derinleşme, 26 test sorusu, 154 terim sözlük, 18 durak tarihçe | `src/data/*.js`, `docs/SUNUM_METNI.md` | ✅ |
| P3 | TTS üretimi + manifest (60 sahne, 2894,0 sn / 48:14; `yazgi-tts-1` `male-01` erkek ses + yayın mastering + Whisper hizalama) | `public/audio/*` | ✅ |
| P4 | Çekirdek uygulama: kapak, oynatıcı, konsol, altyazı, çekmece, lab kabuğu | `src/main.js`, `src/engine/*`, `src/ui/*` | ✅ |
| P5 | 13 bölüm canvas animasyonu (60 sahne) | `src/chapters/ch00–ch12.js` | ✅ |
| P6 | 6 interaktif laboratuvar | `src/labs/*` | ✅ |
| P7 | Tarihsel fotoğrafların indirilmesi/optimizasyonu, atıflar | `public/img/history/*`, `docs/KAYNAKCA.md` | ✅ |
| P8 | Görsel QA: 60 sahne + kapak + UI + 6 lab ekran görüntüsü, taşma/okunabilirlik/animasyon kontrolü, rötuş turları | `docs/QA-RAPORU.md` | ✅ |
| P9 | Bağımsız inceleme (SOTA ajan): içerik doğruluğu + pedagoji + kod/UX; kritik/orta bulgular kapatıldı, sesler yenilendi | `docs/QA-RAPORU.md` §5 | ✅ |
| P10 | Smoke testleri (89), sayısal doğrulama (37+8), build, preview doğrulaması, README | `dist/`, `README.md` | ✅ |

### Kalite kapıları (definition of done)
- [ ] 13 bölüm, 60 sahne eksiksiz; her sahnenin sesi ve kelime zamanlaması var; toplam süre raporlandı.
- [ ] Her sahnede canvas başlığı, görsel ve anlatı aynı fikri işliyor; metin taşması yok; 1600×900'de güvenli alan içinde.
- [ ] Oynatma, duraklatma, ileri/geri sarma, sahne/bölüm geçişi, hız, altyazı, sessize alma, tam ekran, klavye kısayolları çalışıyor.
- [ ] 6 lab hatasız; formüller ve sayısal çıktılar doğru; konsolda hata yok.
- [ ] 26 test sorusu, 13 derinleşme metni, ~70 sözlük maddesi, 16 tarihçe kartı (atıflı) çalışıyor.
- [ ] Playwright smoke testleri geçiyor; `npm run build` başarılı; `dist/` önizlemesi çalışıyor.
- [ ] Bağımsız içerik + pedagoji + UX incelemesi yapıldı, bulgular kapatıldı.
- [ ] README, sunum kılavuzu, kaynakça ve tam metin güncel.

---

## 6. Riskler ve Önlemler

| Risk | Etki | Önlem |
|------|------|-------|
| 60 sahnenin görsel kalitesini tek tipte tutmak | Orta | Sıkı `draw.js` primitifleri + ortak başlık/ızgara/renk paleti + her sahnede QA ekran görüntüsü |
| Anlatı ile animasyon fazlarının uyumsuzluğu | Yüksek | Sahne metni yazılırken 3–5 vurgu noktasına göre `u` eşikleri tasarlanır; TTS sonrası süre değişse de yüzde tabanlı zamanlama |
| Teknik hata / yanlış sayı | Yüksek | Araştırma paketleri + çözümlü örneklerin Python ile doğrulanması + bağımsız SOTA inceleme turu |
| Edge TTS ağ kesintisi / ses kalitesi | Orta | Tekrar deneme, sahne bazlı üretim (kısmi devam), yedek ses (`AhmetNeural`), ses yoksa sessiz oynatma |
| Wikimedia görsellerinin lisansı/erişimi | Orta | Yalnızca kamu malı/CC kaynaklar; doğrudan URL doğrulama; indirilemeyen için tipografik kart fallback'i; `docs/KAYNAKCA.md` |
| Kapsamın şişmesi / bitirememe | Yüksek | Önce uçtan uca çalışan dikey dilim (kapak + konsol + 1 bölüm + 1 lab), sonra bölümlerin paralel/artımlı eklenmesi; her bölüm eklenince hemen test |
| Otomatik oynatma engeli | Düşük | Kapak CTA'sı ile kullanıcı hareketi; `audio.play()` hata yakalama ve sessiz fallback |
| Türkçe karakter / font sorunları | Orta | `latin-ext` destekli variable fontlar; canvas'ta `document.fonts.ready` bekleme; QA'da Türkçe metin kontrolü |

---

## 7. Doğrulama Planı
1. **Sayısal doğrulama:** Derinleşme ve lab formüllerindeki örnekler (SQNR, T1, 1000BASE-T, 10GBASE-T, FSPL, Shannon kapasitesi, link bütçesi, fiber zayıflama) küçük bir Python/Node betiğiyle hesaplanır; sonuçlar `docs/QA-RAPORU.md`'ye işlenir.
2. **Görsel QA:** Her sahne için `%25`, `%60`, `%90` anlarından ekran görüntüsü; otomatik "kırpılma/taşma" kontrolü + insan gözüyle inceleme; bulgular düzeltilir, tekrar çekilir.
3. **Etkileşim testleri:** Playwright: kapak→başlat, oynat/duraklat, sonraki sahne, bölüm değiştir, zaman çizelgesine tıkla, hız değiştir, CC kapat, çekmece sekmeleri, test çöz, 6 labda kontrolleri oynat, konsol hatalarını topla.
4. **Bağımsız inceleme:** SOTA modelden (Claude Opus 5.5 / GPT-6.3 Astra) içerik doğruluğu, pedagojik akış, Türkçe terminoloji ve UX raporu; kritik bulgular kapatılır.
5. **Final build:** `npm run build`, `dist/` üzerinden smoke test, ekran görüntüleri, README ve sunum kılavuzu.

---

## 8. Sunum Kılavuzu (özet)
- **Bireysel öğrenme:** "Yolculuğu Başlat" → sırayla izle → her bölüm sonunda Derinleşme + Mini Test → Laboratuvarları dene.
- **Sınıf / topluluk sunumu:** Tam ekran → bölüm seç → altyazıları kapat → görseldeki okumalarla 2–3 dakikalık duraklamalarla laboratuvara geç → Mini Test ile kapanış. 60 sahne, 45–55 dk kesintisiz içerik; iki oturumluk (Bölüm 0–6, 7–12) sınıf planına uygundur.
- **Üretim / güncelleme:** Metin değişikliği `src/data/chapters.js` → `npm run audio:extract` → `py -3.12 scripts/generate_audio.py --only chXX-sN` → `npm run build`.

*Son güncelleme: 2026-12-16*
