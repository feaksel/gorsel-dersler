# Görsel Dersler — Kurs Üretim Standardı (v2, 2026-12-18)

Bu belge, `courses/<slug>/` altında yeni bir ders üreten her thread'in uyacağı **bağlayıcı kalite ve teslim standardıdır**.
Altın standart: **`courses/telecom` (Sıfırdan Gigabit'e)**. O ders; sesli nöral anlatım, 60 özel canvas sahne, 6 laboratuvar,
KaTeX'li derinleşme notları, 154 terimlik sözlük, 26 soru, 18 duraklı görselli tarihçe, Wikimedia'dan gerçek arşiv fotoğrafları,
canlı dinamizm ve ardı ardına gelen rötüş turlarıyla son hâline ulaştı. Yeni dersler **en az bu kalitede** doğar.

Referanslar (worktree içinde okunabilir): `courses/telecom` (altın standart), `courses/radar`, `courses/avionics`, `courses/networking`.

---

## 0. Mutlak Kurallar (özet)

1. **Yalnızca `courses/<slug>/` klasörüne yaz.** Hub dosyalarına (`index.html`, `app.js`, `data.js`, `styles.css`), kök `scripts/`e, `docs/`a, başka derslere ve `README.md`ye dokunma. Hub kartın `courses/<slug>/course.json` + `courses/<slug>/hub/cover.webp` ile otomatik oluşur.
2. **Gerçek üretim:** yer tutucu, lorem, sahte ekran görüntüsü, uydurma sayı/standart yok. Her teknik değer kaynaklı ve `scripts/verify-numbers.mjs` ile doğrulanır.
3. **Ses zorunlu:** `audio: true`. Tüm sahneler için Türkçe nöral anlatım (`yazgi-tts-1`, `male-01`) üretilir; `public/audio/manifest.json` her sahneyi kelime zamanlamalarıyla içerir.
4. **Gerçek fotoğraf zorunlu:** en az **14 gerçek arşiv fotoğrafı** (Wikimedia Commons; PD/CC0/CC BY/CC BY-SA), `public/img/history/*.webp` + lisans/atıf tablosu `docs/KAYNAKCA.md`. En az 6 bölümde fotoğraf sahnelerin içinde kullanılır.
5. **Dinamizm zorunlu:** kapak dahil her sahnede en az bir sürekli hareket (akış, tarama, parçacık, dalga, sayaç, canlı parametre) vardır; `prefers-reduced-motion` korunur.
6. **Rötüş turları zorunlu:** en az iki geçiş — içerik/doğruluk ve görsel rötüş (tüm sahnelerin %62 kareleri, kapak, UI, 6 lab, mobil/tablet taşma + altyazı kontrolü). Bulgular `docs/QA-RAPORU.md`'ye işlenir.
7. **Ses üretimi global kilit ile yapılır:** `node ../../scripts/tts-lock.mjs "<python>" scripts/generate_audio.py ...` (bkz. §6). Aynı anda başka thread'ler çalışıyor.
8. **Teslim:** worktree'deki kendi dalına commit + push + PR + yeşil CI + `gh pr merge --squash --delete-branch` (bkz. §10).

---

## 1. Hedef Kalite Çıtası (sayısal)

| Kalem | Hedef |
|---|---|
| Bölüm | 12–13 (bölüm 00 giriş, son bölüm sentez/gelecek) |
| Canvas sahne | 48–60 (bölüm başına 3–6; her sahne 30–60 sn anlatım) |
| Sesli anlatım | 40–55 dk toplam, 96 kbps mono MP3, `public/audio/chXX-sY.mp3` |
| Altyazı | `manifest.json` içinde sahne başına `words` kelime zamanlamaları; karaoke vurgu |
| İnteraktif laboratuvar | 6 (gerçek hesaplama/simülasyon; "İlgili bölümü aç" akışı) |
| Derinleşme notları | Her bölüm için KaTeX'li HTML; toplam ≥ 60.000 karakter |
| Mini test | 24–26 açıklamalı soru (bölüm başına 2) |
| Sözlük | ≥ 130 terim (Türkçe + İngilizce + kategori + bölüm) |
| Tarihçe | 14–18 duraklı görselli zaman çizelgesi (gerçek fotoğraflar + kısa atıf) |
| Arşiv fotoğrafı | ≥ 14 gerçek fotoğraf (WebP, ≤ 1400 px, ≤ 180 KB) |
| Test | `npm test`: ≥ 50 Playwright kontrolü, sıfır konsol hatası; `npm run verify`: ≥ 40 sayısal/ metin kontrolü |
| QA görselleri | kapak + tüm sahnelerin %62 karesi + UI + 6 lab → `docs/qa/` |

> Telefon/tablet: 390×844 ve 768×1024'te yatay taşma yok; altyazılar kontrol çubuğuna/sahneye taşmaz.

---

## 2. Monorepo Yerleşimi ve Build

```
gorsel-dersler/
├─ index.html, app.js, data.js, styles.css   ← hub (DOKUNMA)
├─ scripts/build-site.mjs                     ← CI derleyicisi: hub + courses/* → _site/
├─ scripts/tts-lock.mjs                       ← global TTS/GPU kilidi
├─ courses/
│  ├─ networking/ telecom/ radar/ avionics/   ← çekirdek dört ders (referans; dokunma)
│  └─ <slug>/                                 ← SENİN DERSİN
└─ .github/workflows/deploy.yml               ← her main push'unda _site/ yayınlar
```

- Ders uygulaması **kendi kendine yeterli** bir Vite projesidir: `courses/<slug>/package.json`, `vite.config.js` (`base: './'`), `index.html`, `src/`, `public/`, `scripts/`, `tests/`, `docs/`, `course.json`, `hub/cover.webp`.
- Site `https://feaksel.github.io/gorsel-dersler/courses/<slug>/` altında yayınlanır. **Tüm varlık yolları göreli olmalı** (`assetUrl(p) = ${import.meta.env.BASE_URL}${p}`; asla `/audio/...` gibi kök-absolute yol yazma).
- Yerel derleme (worktree kökünden): `node scripts/build-site.mjs --only=<slug>` (gerekirse `--skip-install`). Bu komut `_site/` üretir; `_site/`'yi asla commit'leme (`_site/` .gitignore'da).
- Hub, `courses/*/course.json` dosyalarını derlemede `courses.generated.js` içine katar; kartın, filtre çipin, arama/palet sonucun, ders dosyan ve sayı şeridi otomatik güncellenir.

---

## 3. Teknik İskelet

`courses/telecom` iskeletini temel al (engine'i kopyala, içeriği sıfırdan yaz):

```
courses/<slug>/
├─ index.html                 Kapak, sinema, konsol, çekmeceler, lab katmanı (başlık/meta ders için yenilenir)
├─ package.json               ad: "sifirdan-<slug>"; scripts: dev/build/preview/audio:extract/qa:shots/test/verify
├─ vite.config.js             base: './'
├─ course.json                Hub kaydı (§8) — ZORUNLU
├─ hub/cover.webp             1200×675 WebP kapak küçük resmi (≤120 KB) — ZORUNLU
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, lab denetleyicisi
│  ├─ styles.css              "Gece laboratuvarı" arayüz; derse özgü renk paleti; responsive
│  ├─ engine/                 draw.js, stage.js, cover.js, captions.js, ses/görsel yardımcıları
│  ├─ chapters/ch00.js…       Her sahnenin özgün canvas çizimi (draw(ctx, t, w, h, …))
│  ├─ labs/                   6 lab modülü + index.js/common.js
│  ├─ data/
│  │  ├─ chapters/ch00.js…    Bölüm başlığı, sahneler (id, title, narration, süre), quiz soruları
│  │  ├─ deep/ch00.js…        KaTeX'li derinleşme HTML'leri
│  │  ├─ chapters.js, labs.js, glossary.js, timeline.js
│  └─ ui/icons.js             SVG ikonlar
├─ public/
│  ├─ audio/                  chXX-sY.mp3 + manifest.json
│  ├─ img/history/            Gerçek arşiv fotoğrafları (WebP) + _downloads.json
│  └─ favicon.svg
├─ scripts/
│  ├─ extract-narration.mjs   src/data → script/narration.json
│  ├─ generate_audio.py       yazgi-tts-1 + ffmpeg + faster-whisper → mp3 + manifest.json
│  ├─ fetch_images.py         Wikimedia Commons indirme/küçültme/atıf listesi
│  ├─ verify-numbers.mjs      Formül/sayı/metin doğrulamaları (npm run verify)
│  └─ qa-screenshots.mjs      Playwright görsel QA (--all --ui --labs)
├─ tests/smoke.mjs            Playwright uçtan uca testler (npm test)
└─ docs/
   ├─ PLAN.md, QA-RAPORU.md, SUNUM_METNI.md, KAYNAKCA.md, arastirma/
   └─ qa/                     kapak, sahne kareleri, UI, lab görüntüleri
```

Kurallar:
- Bağımlılıklar: `katex`, `@fontsource-variable/space-grotesk`, `@fontsource-variable/manrope`, `@fontsource-variable/jetbrains-mono`; dev: `vite`, `playwright-core`. CDN/harici istek yok. `npm install` sonrası `package-lock.json` commit edilir.
- `localStorage` anahtarı: `gorsel-dersler-<slug>-v1`.
- Klavye kısayolları ve konsol davranışı altın standarttaki gibi kalır (`Boşluk`, `←/→`, `Shift+←/→`, `N`, `S`, `C`, `M`, `B`, `D`, `L`, `F`, `Esc`).
- Erişilebilirlik: `aria-label`'lar, `aria-live` altyazı, klavye ile tam gezinme, `prefers-reduced-motion`, odak görünürlüğü.
- Mobil/tablet: `index.html` viewport meta, taşma yok, altyazı ve kontrol çubuğu çakışmaz.

---

## 4. İçerik ve Görsel Kalite (altın standart)

### 4.1 Sahneler
- Her sahne **bu derse özel** çizilir: gerçek bir kavramı/cihazı/süreci görselleştirir; başka dersten sahne kopyalanmaz.
- Sahne kompozisyonu: üstte mono HUD etiketi + başlık, merkezde ana görsel (cihaz/şema/grafik), çevrede canlı okumalar (sayısal değerler, birimler, osiloskop benzeri izler), altta anlatımla senkron vurgular.
- **Dinamizm:** en az bir sürekli hareket; ideal olarak 2–3 (akan sinyal/akım, tarama, parçacık, canlı sayaç, geri beslemeli sistem). Durağan slayt yasak.
- **Gerçek fotoğraf entegrasyonu:** en az 6 bölümde arşiv fotoğrafı sahneye gömülür (Ken Burns/parallax, çerçeve, tarih damgası, kaynak atfı köşede). Fotoğraf bulanıklaştırılıp üzerine teknik çizim bindirilebilir.
- Renk paleti: koyu "gece laboratuvarı" zemini (`#05070d` ailesi) + dersin vurgu rengi (`course.json` accent/accent2) + anlamlı renk kodlaması (örn. gerilim/akım, I/Q, hata). Kontrast yeterli, taşma yok.
- `chapters/chXX.js` içindeki her sahne fonksiyonu deterministik olmalı; `t` (saniye) ile sürekli animasyon; `qa-screenshots.mjs --all` saat %62'de kare alır.

### 4.2 Anlatım (narration)
- Türkçe, öğretici, mühendislik diliyle net; her sahne 70–110 kelime (≈ 30–50 sn). Sayılar/terimler doğru telaffuz için sözlüğe eklenir.
- Anlatım metni sahnedeki vurgularla senkron olmalı (görselde görünen değer/etiket, o anda anlatılır).
- Toplam hedef: 40–55 dk. `npm run audio:extract` çıktısındaki kelime sayısı ile `manifest.json` süreleri tutarlı olmalı.

### 4.3 Derinleşme notları (`src/data/deep/`)
- Her bölüm için KaTeX formüllü, başlıklı, örnekli hesaplar içeren HTML; toplam ≥ 60 bin karakter.
- En az 3 çözümlü örnek hesap, 1 "sık yapılan hata", 1 "sahadan not" kutusu bölüm başına.
- Kaynak/standart göndermeleri net (IEEE, ETSI, 3GPP, IEC, MIL-STD, NASA, DO-160, vb. ilgili olanlar).

### 4.4 Test, sözlük, tarihçe
- Quiz: bölüm başına 2 soru, 4 seçenek, açıklamalı çözüm, skor + `localStorage`.
- Sözlük: ≥ 130 terim; Türkçe karaktersiz arama; kategori filtresi; bölüm bağlantısı.
- Tarihçe: 14–18 durak, her durakta gerçek fotoğraf veya özgün çizim + yıl + kısa açıklama + kaynak. En az 10 durakta gerçek fotoğraf.
- Saha rehberi / formül föyü gibi derse özgü ek bir "ansiklopedi" sekmesi eklemek teşvik edilir (örn. komut föyü, kontrol listesi, kart seti).

### 4.5 Laboratuvarlar (6)
- Her lab tarayıcıda gerçek hesaplama/simülasyon yapar; kullanıcı girdisi → anlık görsel + sayısal çıktı; en az 3 etkileşim adımı test edilir.
- Her lab "İlgili bölümü aç" düğmesiyle bağlı bölüme döner; mobilde tek sütuna iner.
- Fikirler brief'te verilmiştir; labların formülleri `verify-numbers.mjs` ile doğrulanır.

### 4.6 Rötüş protokolü (zorunlu)
1. **Doğruluk rötüşü:** tüm formülleri, sabitleri, birimleri, standart numaralarını bağımsız kaynaklarla (resmî dokümanlar, ders kitapları, açık standartlar) doğrula; `verify-numbers.mjs`'e kontrol ekle; `docs/QA-RAPORU.md`'ye kaydet.
2. **Görsel rötüş:** `npm run qa:shots -- --all --ui --labs` çalıştır; tüm sahne karelerini ve kontak sayfalarını **gözle incele**: boş/tekrarlı kompozisyon, kesilen metin/etiket, düşük kontrast, taşan çizim, dengesiz boşluk, yanlış fizik/geometri, okunmayan mono etiket → düzelt → tekrar çek. En az 1 tam rötüş turu yapılmadan PR açılmaz.
3. **Cihaz rötüşü:** 390×844 ve 768×1024'te kapak, 2'şer bölüm/sahne, çekmeceler, her lab ve altyazılar kontrol edilir; taşma/çakışma yok.
4. **Dinamizm rötüşü:** her sahnede hareketin gerçekten görünür olduğunu (en az 2 farklı zaman karesi) doğrula.
5. `docs/QA-RAPORU.md` içine bulgu → düzeltme → doğrulama tablosu işlenir; kapak + `ui-cinema` + en az 4 lab görüntüsü repoda kalır.

---

## 5. Gerçek Fotoğraflar (Wikimedia Commons)

- Kaynak: Wikimedia Commons API (`https://commons.wikimedia.org/w/api.php?action=query&titles=File:...&prop=imageinfo&iiprop=url|extmetadata&format=json`). Yalnızca **Public Domain, CC0, CC BY, CC BY-SA** lisanslı dosyalar; NC/ND lisanslıları kullanma.
- `courses/telecom/scripts/fetch_images.py` şablonunu kopyala; `IMAGES` listesini dersin fotoğraflarıyla doldur; `User-Agent` başlığı koy; indir → WebP (≤1400 px, kalite 82–86) → `public/img/history/<slug>.webp`; kaynak meta `public/img/history/_downloads.json` + `docs/KAYNAKCA.md` tablosu (Dosya, Konu, Commons URL, Yazar, Lisans).
- Lisansı belirsiz/yanlış fotoğraf kullanma; tarihî bir kişiyi yanlış portreyle eşleştirme. Emin değilsen o durak için özgün teknik illüstrasyon kullan.
- Her fotoğraf için `alt`/atıf metni yaz; tarihçe kartlarında ve sahne köşesinde kısa atıf (ör. "Foto: Wikimedia Commons · CC BY-SA") bulunur.
- Fotoğraf indirme betiği `ssl._create_unverified_context()` kullanabilir (telecom'daki gibi); indirme başarısızlıklarını tekrar dene.

---

## 6. Ses Üretim Hattı (yazgi-tts-1 + faster-whisper + ffmpeg)

1. `npm run audio:extract` → `script/narration.json` (sahneler sırayla, id + metin).
2. Telaffuz sözlüğünü `scripts/generate_audio.py` içindeki `PRONUNCIATIONS` benzeri yapıya ekle (kısaltmalar, birimler, özel adlar).
3. Ses üretimi **global kilit** ile:
   ```powershell
   node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
   ```
   - Worktree içinde `../../scripts/tts-lock.mjs` monorepo kökündeki sarmalayıcıdır; kilit dosyası global temp klasöründedir ve tüm thread'lerle paylaşılır. Kilit doluysa bekler (mesaj basar) — sabırla bekle, kilidi zorla kaldırma (`--force-unlock` yalnızca gerçekten bayatsa).
   - Python ortamı: `C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe` (torch CUDA, `yazgi_tts`, `faster_whisper` kurulu). `ffmpeg` PATH'te. GPU varsa `device="cuda"` otomatik seçilir.
   - Uzun süren üretimi parçalara bölmek serbesttir: `--only ch00-s1 ch00-s2 ...` (kalanları sonra `--force` ile tamamla). İlk denemede `--dry-run` ile sahne listesini kontrol et.
   - Çıktı: `public/audio/chXX-sY.mp3` + `public/audio/manifest.json` (her sahne: `file`, `duration`, `words`). Eksik sahne varsa test kırılır.
4. `npm run audio:extract` çıktısındaki toplam süre hedefi (40–55 dk) ile manifest süresi ±%10 içinde olmalı.

---

## 7. Test ve QA Altyapısı

- `scripts/qa-screenshots.mjs` ve `tests/smoke.mjs` şablonlarını `courses/telecom`'dan uyarla. **Sabit port kullanma:** betikte boş port bul (Node `net.createServer().listen(0)` → port), `vite preview --host 127.0.0.1 --port <port> --strictPort` başlat, iş bitince süreci öldür. Aynı makinede birden çok thread çalışıyor.
- Chrome yolu: `C:/Program Files/Google/Chrome/Application/chrome.exe` (yoksa Edge).
- `npm run verify`: en az 40 kontrol (formüller, birim dönüşümleri, sayısal örnekler, veri bütünlüğü, kritik metin korumaları).
- `npm test`: derleme + preview başlatıp en az 50 Playwright kontrolü:
  - veri: bölüm sayısı, sahne sayısı, manifest kaydı = sahne sayısı, lab sayısı 6, quiz ≥ 24, sözlük ≥ 130, tarihçe ≥ 14, fotoğraf ≥ 14
  - kapak → "Yolculuğu Başlat" (ses/animasyon/altyazı), oynat/duraklat, sahne ileri/geri, zaman çizelgesi tıklama, hız, CC, ses, kısayollar (`B`,`D`,`L`,`Esc`, `Shift+→`, `N`)
  - altyazı doluluğu (sahne boyunca kelime vurgusu), KaTeX render, quiz skorlama + `localStorage`, sözlük arama, tarihçe görselleri
  - 12–13 bölüm çekmeceleri, 6 lab açılış + etkileşim + kapanış + "İlgili bölümü aç", bölüm sonu/final kartı, yenilemede devam
  - mobil (390×844) ve tablet (768×1024) yatay taşma yok + altyazı çakışması yok; sıfır konsol hatası
- `npm run qa:shots -- --all --ui --labs` → `docs/qa/`. `npm run build` temiz olmalı.
- Görsel inceleme için kontak sayfası üret (PIL: `py -3.12` mevcut) veya kareleri tek tek oku.

---

## 8. `course.json` ve `hub/cover.webp`

`courses/<slug>/course.json` — build bunu doğrular, eksik alan build'i kırar. Şablon:

```json
{
  "order": 5,
  "title1": "SIFIRDAN",
  "title2": "ELEKTRONİĞE",
  "name": "Sıfırdan Elektroniğe",
  "short": "Elektroniğe",
  "fullTitle": "Sıfırdan Elektroniğe — Dirençten Yükseltece",
  "category": "Analog Elektronik",
  "track": "temel",
  "kicker": "DİRENÇTEN YÜKSELTECE · ANALOG TEMELLER",
  "desc": "2–3 cümlelik modal açıklaması (Türkçe, derse özgü).",
  "blurb": "Kart üstünde görünecek 1–2 cümlelik kısa açıklama.",
  "badge": "SESLİ SUNUM",
  "audio": true,
  "icon": "opamp",
  "accent": "#ff8f6b",
  "accent2": "#ffd166",
  "grad": ["#ffc2a8", "#ff7a52"],
  "coverSource": "hub/cover.webp",
  "coverAlt": "Kapak görselini betimleyen Türkçe alt metin",
  "features": ["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"],
  "cardStats": [
    { "v": "13", "l": "bölüm" }, { "v": "52", "l": "sahne" }, { "v": "45:10", "l": "sesli anlatım" }, { "v": "6", "l": "lab" }
  ],
  "modalStats": [
    { "v": "13", "l": "bölüm" }, { "v": "52", "l": "sahne" }, { "v": "45:10", "l": "sesli anlatım" },
    { "v": "6", "l": "lab" }, { "v": "26", "l": "soru" }, { "v": "150", "l": "terim" }
  ],
  "learn": ["...", "...", "...", "...", "..."],
  "labs": ["Lab adı 1", "... 6 adet"],
  "extras": [
    { "k": "Derinleşme", "v": "13 bölüm · KaTeX'li notlar" },
    { "k": "Mini test", "v": "26 açıklamalı soru" },
    { "k": "Sözlük", "v": "150 terimlik sözlük" },
    { "k": "Tarihçe", "v": "16 duraklı görselli zaman çizelgesi" },
    { "k": "Anlatım", "v": "45:10 Türkçe nöral ses · kelime bazlı altyazı" },
    { "k": "Arşiv", "v": "Wikimedia Commons'tan 16 gerçek fotoğraf" }
  ],
  "chapters": [
    { "n": "00", "t": "Bölüm başlığı", "meta": "3 sahne · 02:10" },
    { "n": "01", "t": "Bölüm başlığı", "meta": "4 sahne · 03:30", "sub": "isteğe bağlı odak cümlesi", "lab": "İlgili lab adı (varsa)" }
  ],
  "keywords": "arama için ek Türkçe/İngilizce anahtar kelimeler",
  "metrics": { "chapters": 13, "scenes": 52, "audioSec": 2710, "labs": 6, "questions": 26, "terms": 150 }
}
```

Kurallar:
- `order`: brief'te verilen sıra numarası (5–21). `id` = klasör adı = slug (brief'te verilir).
- `track` ∈ `temel`, `haberlesme`, `algilama`, `donanim`, `dijital`.
- `icon` ∈ desteklenenler: `opamp`, `activity`, `antenna`, `bolt`, `sliders`, `gauge`, `cpu`, `fpga`, `board`, `binary`, `crosshair`, `radio`, `orbit`, `compass`, `shield`, `image`, `badge-check` (ve çekirdek: `wave`, `network`, `radar`, `connector`).
- `cardStats`: 4 hücre (ilk üçü yol/meta için de kullanılır). `modalStats`: 6 hücre. `learn`: 5 madde. `labs`: 6 ad. `extras`: 6 satır. `chapters`: 12–13 satır (00'dan itibaren), `meta` "N sahne · mm:ss" biçiminde. `metrics` gerçek değerlerle dolu olmalı (toplam istatistikler hub'da otomatik hesaplanır).
- `hub/cover.webp`: 1200×675, ≤ 120 KB. Kapak ekran görüntüsünden üret: Playwright ile kapak sayfasını 1600×900 çek → PIL ile 1200×675'e küçült/kırp → WebP kalite ~84. Kapakta dersin başlığı net okunmalı, kesilmiş öğe olmamalı.
- `course.json` içinde `url`, `repo`, `num`, `cover` alanlarını yazma; build bunları kendisi ekler.

---

## 9. Dokümantasyon (ders içi `docs/`)
- `PLAN.md`: hedef kitle, bölüm haritası, laboratuvarlar, riskler, kalite kapıları, durum.
- `SUNUM_METNI.md`: tüm sahnelerin anlatı metni (sesten üretilebilir) + quizler.
- `KAYNAKCA.md`: teknik kaynaklar/standartlar + fotoğraf lisans tablosu.
- `QA-RAPORU.md`: test sonuçları (verify, smoke, build), görsel rötüş bulgu → düzeltme → doğrulama tablosu, cihaz kontrolleri.
- `arastirma/*.md`: doğrulanmış araştırma notları (en az 2 dosya).
- `README.md`: dersin tanıtımı, hızlı başlangıç, içerik haritası, ekran görüntüleri (kapak + sinema + 1-2 lab), QA özeti. (Hub kartı `course.json`'dan gelir; README dersin kendi klasöründe kalır.)

---

## 10. Teslim Akışı (PR)

Worktree'de (kendi dalın) çalışıyorsun; kök dizin monorepo'nun worktree kopyasıdır.

```powershell
# 0) çalışma dizini: courses/<slug>
# 1) doğrulama
npm run verify
npm test
npm run build
# 2) hub kaydını yerel doğrula (worktree kökünden)
node scripts/build-site.mjs --only=<slug> --skip-install
# 3) commit + push + PR + merge
cd ../..                       # worktree kökü
git add courses/<slug>
git -c user.name="feaksel" -c user.email="feaksel@users.noreply.github.com" commit -m "Kurs: <Ad> — <kısa özet>"
git push -u origin HEAD
gh pr create --title "Kurs: <Ad>" --body "## Özet ... ## Doğrulama ..."
gh pr checks --watch           # CI yeşilini bekle (gerekirse: gh run watch)
gh pr merge --squash --delete-branch
```

- PR yalnızca `courses/<slug>/` altındaki dosyaları içermeli (`git diff --stat origin/main...HEAD`).
- Merge sonrası `main` push'u CI'ı tetikler; `_site/` yeniden kurulur, `https://feaksel.github.io/gorsel-dersler/courses/<slug>/` ve hub kartı otomatik yayına girer.
- CI kırmızıysa logları oku (`gh run view --log-failed`), düzelt, aynı dala push et.
- PR merge izni engellenirse (koruma vb.) dalı push'lamış hâlde PR linkini ve durumu son mesaja yaz.
- Son mesajında: PR linki, dal/commit SHA, canlı URL, test özeti, ekran görüntüsü yolları.

---

## 11. PR Öncesi Kontrol Listesi

- [ ] `courses/<slug>/` dışında hiçbir dosya değişmedi
- [ ] `npm run verify` yeşil (≥ 40 kontrol)
- [ ] `npm test` yeşil (≥ 50 kontrol, sıfır konsol hatası, mobil/tablet taşma yok)
- [ ] `npm run build` yeşil; `_site` alt yolundan (`/courses/<slug>/`) tüm ses/görsel yükleniyor
- [ ] 12–13 bölüm, 48–60 sahne, manifest tüm sahneler, ses 40–55 dk
- [ ] 6 lab çalışıyor ve test edildi
- [ ] ≥ 14 gerçek fotoğraf + lisans tablosu; ≥ 6 bölümde sahnede fotoğraf
- [ ] KaTeX derinleşme ≥ 60k karakter; quiz ≥ 24; sözlük ≥ 130; tarihçe ≥ 14
- [ ] Görsel rötüş turu yapıldı ve `QA-RAPORU.md`'ye işlendi; `docs/qa/` kareleri mevcut
- [ ] `course.json` build doğrulamasından geçti; `hub/cover.webp` 1200×675 ≤ 120 KB
- [ ] Worktree'de açık süreç bırakılmadı (vite/preview/browser)
