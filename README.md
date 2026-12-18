# Görsel Dersler — Öğrenim Hub'ı ve Ders Monoreposu

Sesli, animasyonlu ve etkileşimli Türkçe görsel derslerin **tek repoda** buluştuğu monorepo: kökte öğrenim hub'ı, `courses/` altında her biri kendi klasöründe yaşayan bağımsız ders uygulamaları.

- **Canlı hub:** https://feaksel.github.io/gorsel-dersler/
- **Canlı dersler:** `https://feaksel.github.io/gorsel-dersler/courses/<slug>/`
- **Tek komutla derleme:** `node scripts/build-site.mjs` → `_site/` (hub + tüm dersler)

![Görsel Dersler kapak](docs/ekran-hero.webp)

## Kütüphanedeki Dersler

### Yayında (çekirdek dörtlük)

| # | Ders | Klasör | Canlı site | Öne çıkanlar |
|---|------|--------|-----------|--------------|
| 01 | **Sıfırdan Ağ'a** — IT Networking | `courses/networking` | [courses/networking/](https://feaksel.github.io/gorsel-dersler/courses/networking/) | 13 bölüm, 66 alt bölüm, 12 lab, 104 soru, final sınavı, 66 komut |
| 02 | **Sıfırdan Gigabit'e** — Telekomünikasyon | `courses/telecom` | [courses/telecom/](https://feaksel.github.io/gorsel-dersler/courses/telecom/) | 13 bölüm, 60 sahne, 48:14 sesli anlatım, 6 lab, 154 terim |
| 03 | **Sıfırdan Radara** — Radar Teknolojileri | `courses/radar` | [courses/radar/](https://feaksel.github.io/gorsel-dersler/courses/radar/) | 12 bölüm, 52 sahne, 43:20 sesli anlatım, 6 lab, 126 terim |
| 04 | **Telden Göreve** — Aviyonik Kablaj | `courses/avionics` | [courses/avionics/](https://feaksel.github.io/gorsel-dersler/courses/avionics/) | 13 bölüm, 51 sahne, 43:20 sesli anlatım, 6 lab, 150 terim |

> `courses/telecom`, tüm yeni dersler için **altın standart** ve referans iskelettir.

### Üretim hattı (17 yeni ders — brief'ler hazır)

Her ders kendi worktree/thread'inde, [Kurs Üretim Standardı](docs/KURS-URETIM-STANDARDI.md) ve ilgili brief'e göre üretilir; `courses/<slug>/course.json` + `hub/cover.webp` eklendiği anda hub kartı otomatik oluşur.

| Sıra | Slug | Ders | İz | Brief |
|---:|---|---|---|---|
| 05 | `elektronik` | Sıfırdan Elektroniğe — Dirençten Yükseltece | Temel & Kontrol | [05-elektronik.md](docs/KURS-BRIEFLERI/05-elektronik.md) |
| 06 | `dsp` | Sıfırdan Sinyale — Örnekten Spektruma | Temel & Kontrol | [06-dsp.md](docs/KURS-BRIEFLERI/06-dsp.md) |
| 07 | `rf` | Sıfırdan RF'e — Antenden Smith Chart'a | Haberleşme & Ağ | [07-rf.md](docs/KURS-BRIEFLERI/07-rf.md) |
| 08 | `guc` | Sıfırdan Güce — Anahtardan Şebekeye | Donanım & Saha | [08-guc.md](docs/KURS-BRIEFLERI/08-guc.md) |
| 09 | `kontrol` | Sıfırdan Kontrole — Kök Yer Eğrisinden PID'e | Temel & Kontrol | [09-kontrol.md](docs/KURS-BRIEFLERI/09-kontrol.md) |
| 10 | `olcum` | Sıfırdan Ölçüme — Osiloskoptan VNA'ya | Donanım & Saha | [10-olcum.md](docs/KURS-BRIEFLERI/10-olcum.md) |
| 11 | `gomulu` | Sıfırdan Gömülüye — Kayıttan RTOS'a | Dijital & Gömülü | [11-gomulu.md](docs/KURS-BRIEFLERI/11-gomulu.md) |
| 12 | `fpga` | Sıfırdan FPGA'e — Kapıdan RISC-V'e | Dijital & Gömülü | [12-fpga.md](docs/KURS-BRIEFLERI/12-fpga.md) |
| 13 | `pcb` | Sıfırdan PCB'ye — Şemadan Üretime | Donanım & Saha | [13-pcb.md](docs/KURS-BRIEFLERI/13-pcb.md) |
| 14 | `kodlama` | Sıfırdan Kodlamaya — Hamming'den LDPC'ye | Haberleşme & Ağ | [14-kodlama.md](docs/KURS-BRIEFLERI/14-kodlama.md) |
| 15 | `emc` | Sıfırdan EMC'ye — Gürültüden Uyuma | Donanım & Saha | [15-emc.md](docs/KURS-BRIEFLERI/15-emc.md) |
| 16 | `sdr` | Sıfırdan SDR'a — Antenden Demodülasyona | Haberleşme & Ağ | [16-sdr.md](docs/KURS-BRIEFLERI/16-sdr.md) |
| 17 | `uydu` | Sıfırdan Uyduya — Yörüngeden Yer İstasyonuna | Haberleşme & Ağ | [17-uydu.md](docs/KURS-BRIEFLERI/17-uydu.md) |
| 18 | `navigasyon` | Sıfırdan Navigasyona — Pusuladan Kalman'a | Algılama & Savunma | [18-navigasyon.md](docs/KURS-BRIEFLERI/18-navigasyon.md) |
| 19 | `eh` | Sıfırdan Elektronik Harbe — Karıştırmadan ECCM'e | Algılama & Savunma | [19-elektronik-harp.md](docs/KURS-BRIEFLERI/19-elektronik-harp.md) |
| 20 | `goruntu` | Sıfırdan Görüntüye — Pikselden SAR'a | Algılama & Savunma | [20-goruntu.md](docs/KURS-BRIEFLERI/20-goruntu.md) |
| 21 | `sertifikasyon` | Sıfırdan Sertifikasyona — DO-178C'den DO-254'e | Donanım & Saha | [21-sertifikasyon.md](docs/KURS-BRIEFLERI/21-sertifikasyon.md) |

## Monorepo Yapısı

```
gorsel-dersler/
├─ index.html, styles.css, app.js, data.js   Hub (kök): vitrin, ders dosyaları, komut paleti
├─ courses.generated.js                       Build'in ürettiği ek ders listesi (HUB_EXTRA)
├─ assets/                                    Hub kapakları, fontlar, favicon, og.png
├─ scripts/
│  ├─ build-site.mjs                          Hub + tüm dersler → _site/
│  ├─ serve.mjs                               _site/ yerel sunucu
│  └─ tts-lock.mjs                            Global TTS/GPU kilidi (thread'ler arası)
├─ docs/
│  ├─ KURS-URETIM-STANDARDI.md                Bağlayıcı kalite ve teslim standardı
│  ├─ KURS-BRIEFLERI/*.md                     Her yeni ders için ayrıntılı brief
│  └─ ekran-*.webp                            Hub ekran görüntüleri
├─ courses/
│  ├─ networking/ telecom/ radar/ avionics/   Yayındaki dört ders (tam Vite uygulamaları)
│  └─ <slug>/                                 Yeni dersler: kendi uygulaması + course.json + hub/cover.webp
├─ .github/workflows/deploy.yml               main push → derle → GitHub Pages
├─ _site/                                     Derleme çıktısı (git'e girmez)
└─ .nojekyll
```

## Hub Neler Sunar?

- **Dinamik vitrin:** Ders sayısı, bölüm, sahne, sesli anlatım süresi, lab, soru ve terim toplamları `courses/*/course.json` + `data.js` verisinden otomatik hesaplanır; yeni ders eklendikçe sayı şeridi, başlıklar ve özellik kartları kendini günceller.
- **İzler (filtreler):** Temel & Kontrol, Haberleşme & Ağ, Algılama & Savunma, Donanım & Saha, Dijital & Gömülü. Çipler yalnızca dersi olan izler için görünür.
- **Yörünge haritası:** Kapakta çekirdek dört ders renk kodlu düğümlerle durur; tüm kütüphane kart ızgarasında listelenir.
- **Ders kartları + ders dosyası (modal):** Kapak görseli, özellikler, istatistikler, “Neler öğrenilir?”, ansiklopedi/kaynak özeti, laboratuvarlar, bölüm haritası; `#ders/<id>` paylaşılabilir bağlantı ve bağlantı kopyalama.
- **Komut paleti (`Ctrl/⌘+K` veya `/`):** Tüm dersler, bölümler ve lablar arasında Türkçe karakterden bağımsız arama; seçilen bölüm ders dosyasında vurgulanır.
- **Kütüphane araç çubuğu:** İz çipleri + ders/bölüm/lab içinde canlı arama, boş durum ve tek tıkla temizleme.
- **Öğrenim yolu:** Çekirdek dörtlük için önerilen rota (Ağ'a → Gigabit'e → Radara → Telden Göreve).
- **“Kaldığın yer”:** Canlı derse gidince kartta “Ziyaret edildi” rozeti ve kapakta devam bağlantısı; yalnız hub'ın kendi `localStorage` kaydında (`gorsel-dersler-hub-v1`).
- **Bağımsız ve hafif:** Hub statik; CDN, çerçeve, izleme yok. Dersler kendi Vite projeleridir, tüm varlıklar göreli yolla yüklenir.

## Yerel Geliştirme

```bash
# 1) Hub + tüm dersleri derle → _site/
node scripts/build-site.mjs

# Yalnızca hub'ı derle (dersleri atla, courses.generated.js'i köke de yaz)
node scripts/build-site.mjs --hub-only --emit-root

# Tek ders derle (node_modules zaten kuruluysa --skip-install)
node scripts/build-site.mjs --only=telecom --skip-install

# _site/ klasörünü yerel sun (varsayılan 4300)
node scripts/serve.mjs
```

Hub'ı doğrudan kökte (`index.html`) açmak da çalışır; ancak ders bağlantıları `_site/courses/<slug>/` altına baktığı için tam gezinme `build-site.mjs` + `serve.mjs` ile test edilir.

## Yeni Ders Ekleme (Özet)

1. Worktree/thread'de yalnızca `courses/<slug>/` altında çalış; `docs/KURS-URETIM-STANDARDI.md` ve `docs/KURS-BRIEFLERI/<brief>.md` kurallarına uy.
2. Dersi `courses/telecom` iskeletinden üret: 12–13 bölüm, 48–60 özgün canvas sahne, 40–55 dk `yazgi-tts-1` anlatımı + kelime zamanlamalı `manifest.json`, 6 lab, KaTeX'li derinleşme notları, 24–26 soru, ≥130 terim, 14–18 duraklı tarihçe, ≥14 gerçek Wikimedia fotoğrafı (lisans + atıf), en az iki rötüş turu, Playwright testleri + QA kareleri.
3. `courses/<slug>/course.json` ve `courses/<slug>/hub/cover.webp` (1200×675, ≤120 KB) ekle. Build bunları doğrular; hub kartı, filtre, arama, sayılar otomatik güncellenir.
4. `npm run verify && npm test && npm run build`; worktree kökünde `node scripts/build-site.mjs --only=<slug> --skip-install` ile alt yol derlemesini doğrula.
5. Commit + push + PR + yeşil CI + squash merge. `main`'e giren ders otomatik olarak `https://feaksel.github.io/gorsel-dersler/courses/<slug>/` adresinde ve hub'da yayına girer.

Ses üretimi (GPU) tüm thread'lerde ortak kilit ile yapılır:

```powershell
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
```

## Yayın Akışı

`.github/workflows/deploy.yml` her `main` push'unda:

1. Node 22 kurar, `node scripts/build-site.mjs` çalıştırır → `_site/` (hub + `courses/<slug>/` derlemeleri + `courses.generated.js` + kapaklar).
2. `_site/` klasörünü GitHub Pages'e yükler: hub kökte, dersler `courses/<slug>/` altında.

Eski bireysel repolar (`telecom-visualization`, `networking-tutorial`, `radar-visualization`, `aviyonik-kablaj`) ve GitHub Pages siteleri arşiv olarak erişilebilir kalır; yeni ana kaynak ve yayın bu monorepodur.

## Notlar

- Ders içi ilerleme, quiz skorları ve tercihler ilgili dersin kendi `localStorage` kaydında saklanır; hub yalnızca kendi ziyaret kaydını (`gorsel-dersler-hub-v1`) tutar.
- Ses dosyaları 96 kbps mono MP3'tür; yeni dersler eklendikçe `_site/` boyutu büyür (Pages için ~1 GB sınırına dikkat; gerekirse ses bit hızı veya arşiv politikası gözden geçirilir).
- Vitrin sayıları 18 Aralık 2026 itibarıyla ders kaynaklarından derlenmiştir; her ders kendi `course.json` metriğini güncel tutar.
- Hub kodu ve metinleri eğitim amaçlıdır; ders içeriklerinin lisans ve atıf koşulları ilgili ders klasörlerindeki `docs/KAYNAKCA.md` dosyalarında belirtilir.
