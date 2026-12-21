# Araştırma Notu 01 — Smith Chart, Empedans Uyumlama ve Sayısal Doğrulama

**Kapsam:** Bölüm 02 (Smith Chart) ve Bölüm 03 (Empedans Uyumlama) sahneleri, `smith` laboratuvarı ve `scripts/verify-numbers.mjs` sayısal kontrolleri.

## 1. Smith chart dönüşümü ve daireler

Normalize empedans `z = Z/Z₀ = r + jx` için yansıma katsayısı

```
Γ = (z − 1)/(z + 1) = (r² + x² − 1 + j2x) / ((r + 1)² + x²)
```

Möbius (bilineer) dönüşümüdür; sağ yarı `r ≥ 0` düzlemini birim daireye eşler. Ters dönüşüm `z = (1 + Γ)/(1 − Γ)`.

- **Sabit r çemberi:** merkez `(r/(r+1), 0)`, yarıçap `1/(r+1)`. Örn. `r = 1` → merkez `(0,5; 0)`, yarıçap `0,5`. `r = 0` çevre dairesi, `r → ∞` tek nokta `(1, 0)` (açık devre).
- **Sabit x yayı:** merkez `(1, 1/x)`, yarıçap `|1/x|`. Üst yarı `x > 0` (endüktif), alt yarı `x < 0` (kapasitif).

Doğrulama (`verify-numbers.mjs`): `z = 2 + j1` için `Γ = 0,4 + j0,2` (|Γ| = 0,4472, ∠26,57°), `VSWR = (1+0,4472)/(1−0,4472) = 2,618`, dönüş kaybı `RL = −20 log₁₀(0,4472) = 6,99 dB`. `|Γ| → 1` çevre dairesi kayıpsız reaktif yükü, `Γ = 0` merkez `50 Ω` uyumlu yükü gösterir.

Sahnelerde (`src/chapters/rf-common.js` → `drawSmithGrid`, `smithPoint`, `smithPath`) ızgara gerçek koordinat dönüşümüyle çizilir: her sabit-r çemberi ve sabit-x yayı, yukarıdaki merkez/yarıçap bağıntısıyla hesaplanır; yollar (stub, L-network, admitans) karmaşık aritmetikle (`cAdd`, `cMul`, `cDiv`) adım adım üretilir. Ekran görüntüsüyle karşılaştırma `docs/qa/ch02-*.png`, `ch03-*.png` ve `lab-smith.png` dosyalarındadır.

## 2. Uyumlama devreleri — hesaplar

### L-network (50 Ω → 200 Ω, 100 MHz)
Yüksek direnç `R_y = 200 Ω`, düşük `R_d = 50 Ω`:
- `Q = √(R_y/R_d − 1) = √3 = 1,732`
- Seri reaktans (düşük direnç tarafında): `X_s = Q·R_d = 86,6 Ω` → `L = X_s/ω = 86,6/(2π·10⁸) = 137,8 nH`
- Paralel reaktans (yüksek direnç tarafında): `X_p = R_y/Q = 115,47 Ω` → `C = 1/(ω X_p) = 13,78 pF`
- Bant genişliği yaklaşık `FBW ≈ 1/Q = %57,7`.

### Çeyrek dalga trafosu
`Z₀' = √(Z₀·Z_L) = √(50·100) = 70,71 Ω`; `λ/4 = 4,95 cm` (VF = 0,66, 1 GHz).

### Tek stub (z_L = 2 + j2, Z₀ = 50 Ω)
1. Yüke `l₁ = 0,21955λ` uzaklıkta normalize admitans `y = 1 + j1,5811` (normalize empedans `z = 0,303 − j0,480`).
2. Stub süseptansı `b_stub = −1,5811`.
3. Kısa devre stub: `l₂ = 0,08975λ`; açık devre stub: `l₂ = 0,33975λ` (aralarında `λ/4 = 0,25λ` fark).

### Admitans chart'a geçiş
`y = g + jb = 1/z`; Smith chart'ta `Γ → −Γ` (180° döndürme). Paralel eleman eklemek sabit `g` çemberi üzerinde hareket ettirir; paralel **C** eklemek `b`'yi artırır → sabit `g` çemberinde **saat yönünde** (aşağı) kaydırır. Dersin ilk taslağındaki "yukarı doğru hareket ettirir" ifadesi bu araştırma notuyla tespit edilmiş; `src/data/chapters/ch02.js` anlatımı ve `scripts/verify-numbers.mjs` metin koruması buna göre düzeltilmiştir.

## 3. Dayanaklar
- D. M. Pozar, *Microwave Engineering*, 4. baskı — Böl. 2 (iletim hatları), Böl. 5 (empedans uyumlama ve Smith chart), Böl. 6 (tek/çift stub, çeyrek dalga).
- P. H. Smith, “Transmission Line Calculator”, *Electronics* (1939).
- R. E. Collin, *Foundations for Microwave Engineering* — Smith chart ve eşleme devreleri.

## 4. Sonuç
Bu nottaki tüm sayısal değerler `npm run verify` ile 95/95 geçmiştir; `lab-smith.png` ekran görüntüsünde L-network çözümü (`L = 79,577 nH`, `C = 15,915 pF` 50→100 Ω) ve tek stub eşleme noktası aynı motorla doğrulanmıştır.
