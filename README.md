# Görsel Dersler — Öğrenim Hub'ı

Sesli, animasyonlu ve etkileşimli dört Türkçe görsel dersi tek kütüphanede buluşturan bağımsız dizin sayfası. Dersler kendi repolarında ve kendi GitHub Pages sitelerinde yaşar; bu hub onlara açılan ortak kapıdır.

**Canlı hub:** https://feaksel.github.io/gorsel-dersler/

![Görsel Dersler kapak](docs/ekran-hero.webp)

## Kütüphanedeki Dersler

| # | Ders | Konu | Canlı site | Kaynak repo |
|---|------|------|-----------|-------------|
| 01 | **Sıfırdan Ağ'a** | IT Networking — temelden pratiğe; 13 bölüm, 12 lab, 104 soru, final sınavı | [feaksel.github.io/networking-tutorial](https://feaksel.github.io/networking-tutorial/) | [feaksel/networking-tutorial](https://github.com/feaksel/networking-tutorial) |
| 02 | **Sıfırdan Gigabit'e** | Telekomünikasyon — elektrikten ışığa; 13 bölüm, 60 sahne, 48:14 sesli anlatım, 6 lab | [feaksel.github.io/telecom-visualization](https://feaksel.github.io/telecom-visualization/) | [feaksel/telecom-visualization](https://github.com/feaksel/telecom-visualization) |
| 03 | **Sıfırdan Radara** | Radar teknolojileri — yankıdan AESA'ya; 12 bölüm, 52 sahne, 43:20 sesli anlatım, 6 lab | [feaksel.github.io/radar-visualization](https://feaksel.github.io/radar-visualization/) | [feaksel/radar-visualization](https://github.com/feaksel/radar-visualization) |
| 04 | **Telden Göreve** | Aviyonik kablaj — iletkenden harness'a; 13 bölüm, 51 sahne, 43:20 sesli anlatım, 6 lab | [feaksel.github.io/aviyonik-kablaj](https://feaksel.github.io/aviyonik-kablaj/) | [feaksel/aviyonik-kablaj](https://github.com/feaksel/aviyonik-kablaj) |

Toplam: **4 ders · 51 bölüm · 163 canvas sahne · 2 sa 15 dk sesli anlatım · 30 interaktif laboratuvar · 180 soru · 706 terim**.

## Hub'da Neler Var?

- **Sinematik kapak + yörünge haritası:** Dört ders, merkezdeki hub etrafında renk kodlu düğümlerle konumlanır; düğümlere tıklayınca ders dosyası açılır. Arka planda çok renkli sinyal dalgaları ve parçacıklı yörünge tuvali çalışır (`prefers-reduced-motion` desteğiyle).
- **Ders kartları:** Kapak görseli, kategori, öne çıkan özellikler, dört ana istatistik, canlı siteye “Derse Başla” bağlantısı, GitHub repo bağlantısı ve “İçeriği Gör” düğmesi.
- **Ders dosyası (modal):** Dersin tanıtımı, altı istatistik, “Neler öğrenilir?” listesi, ansiklopedi/kaynak özeti, laboratuvar listesi ve 12–13 bölümlük içerik haritası. `#ders/<id>` biçiminde paylaşılabilir bağlantı üretir; bağlantı kopyalama düğmesi vardır.
- **Komut paleti (`Ctrl / ⌘ + K` veya `/`):** Dersler, tüm bölümler ve laboratuvarlar arasında Türkçe karakterden bağımsız anlık arama (`ag` → Ağ'a, `goreve` → Göreve). Klavyeyle gezilir; bölüm sonucu seçilince ilgili satır ders dosyasında vurgulanır.
- **Kütüphane araç çubuğu:** Kategori çipleri (Ağ, Telekom, Radar, Aviyonik) ve ders/bölüm/lab içinde canlı arama; boş sonuç durumu ve tek tıkla temizleme.
- **Öğrenim yolu:** Dört ders için önerilen sıra (Temel → Fizik → Sistem → Saha); derslerin bağımsız olduğu açıkça belirtilir.
- **“Kaldığın yer” ve ziyaret işaretleri:** Bir dersin canlı sitesine gidildiğinde kartta “Ziyaret edildi” rozeti ve kapakta “Kaldığın yer” bağlantısı belirir. Bu bilgi yalnızca hub'ın kendi tarayıcı deposunda (`gorsel-dersler-hub-v1`) tutulur; alt bilgideki “Hub geçmişini sıfırla” ile silinir.
- **Erişilebilirlik ve duyarlılık:** Anlamsal başlıklar, `aria-*` etiketleri, belirgin odak halkaları, klavyeyle tam gezinme, `Esc` ile kapanan yerel `dialog` pencereleri, 320 px'e kadar dar ekran, tablet ve masaüstü düzenleri.
- **Bağımsız ve hafif:** Derleme adımı, çerçeve, CDN, harici font veya izleme yoktur. Yazı tipleri (Space Grotesk, Manrope, JetBrains Mono) paket içinde gelir; dört kapak görseli WebP olarak repodadır.

![Kütüphane kartları](docs/ekran-kutuphane.webp)
![Ders dosyası](docs/ekran-dosya.webp)

## Yerel Önizleme

Derleme gerekmez; herhangi bir statik sunucu yeterlidir:

```bash
python -m http.server 4173
# http://127.0.0.1:4173
```

## Proje Yapısı

```
gorsel-dersler/
├─ index.html               Sayfa iskeleti, SVG ikon kütüphanesi, erişilebilir işaretleme
├─ styles.css               Tasarım belirteçleri, bileşenler, duyarlı düzen, hareket azaltma
├─ app.js                   Render, filtre/arama, komut paleti, modal, ziyaret durumu, canvaslar
├─ data.js                  Dersler, bölümler, lablar, öğrenim yolu ve vitrin metinleri
├─ assets/
│  ├─ covers/*.webp         Ders repolarındaki kapak görüntülerinden üretilmiş 16:9 küçük resimler
│  ├─ fonts/*.woff2         Space Grotesk, Manrope, JetBrains Mono (latin + latin-ext)
│  ├─ favicon.svg           Hub işareti (dört renkli düğüm + merkez)
│  └─ og.png                Sosyal paylaşım kartı (1200×630)
├─ docs/                    README ekran görüntüleri
├─ .github/workflows/deploy.yml  GitHub Pages dağıtımı (main'e push)
└─ .nojekyll
```

## Yeni Ders Eklemek

1. Kapak görselini 16:9 oranında `assets/covers/<id>.webp` olarak ekleyin.
2. `data.js` içindeki `HUB.courses` dizisine ders kaydını ekleyin (`id`, başlık satırları, kategori, renkler, istatistikler, `learn`, `labs`, `extras`, `chapters`, `keywords`, canlı `url` ve `repo`). Kartlar, yörünge düğmeleri, komut paleti sonuçları, ders dosyası ve alt bilgi bağlantıları bu kayıttan otomatik üretilir.
3. `HUB.path` dizisine öğrenim yolu adımını ekleyin.
4. Kapaktaki sayı şeridi (`index.html` → `.stats-grid`) ve meta açıklamaları elle güncelleyin.
5. Yeni bir kategori gerekiyorsa `index.html` içindeki `.filter-chips` grubuna ilgili `data-filter` çipini ekleyin.

## Yayın

`main` dalına yapılan her push, `.github/workflows/deploy.yml` ile depoyu olduğu gibi GitHub Pages'e yükler. Ders siteleri bu repodan etkilenmez; her biri kendi reposundan yayınlanmaya devam eder.

## Notlar

- Bu hub ders içeriklerini kopyalamaz; yalnızca dizin görevi görür ve vitrin verilerini `data.js` içinde tutar. Derslerdeki güncellemeler kendi repolarında yapılır; sayılar değişirse `data.js` güncellenmelidir.
- Ders içi ilerleme, quiz skorları ve tercihler ilgili dersin kendi `localStorage` kaydında saklanır; hub bunlara erişemez ve yalnızca kendi ziyaret kaydını tutar.
- Vitrin sayıları 18 Aralık 2026 itibarıyla ders repolarındaki README ve kaynak dosyalarından derlenmiştir.
- Hub kodu ve metinleri eğitim amaçlıdır; ders içeriklerinin lisans ve atıf koşulları ilgili ders repolarında belirtilmiştir.
