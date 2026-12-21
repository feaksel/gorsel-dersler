# Araştırma Notu 02 — Link Bütçesi, Modülasyon, Geçiş, GNSS, Derin Uzay ve Fotoğraflar

Bu not, **Sıfırdan Uyduya** dersinin 05–10 ve 12. bölümlerindeki sayısal örneklerin, laboratuvar formüllerinin ve fotoğraf lisanslarının kaynak özetidir.

## 1. Link bütçesi ve yağmur zayıflaması

Temel bağıntılar (dB birimleriyle):

$$\text{EIRP}=P_t+G_t-L_t,\qquad \text{FSPL}=92{,}4478+20\log_{10}d_{\text{km}}+20\log_{10}f_{\text{GHz}}$$

$$C/N_0=\text{EIRP}-\text{FSPL}+G/T+228{,}6\ \text{[dB-Hz]}$$

Buradaki 228,6 = −10 log₁₀(k) ve k = 1,380649×10⁻²³ J/K = −228,6 dBW/K/Hz; 290 K’de N₀ = −174 dBm/Hz. C/N = C/N₀ − 10 log₁₀(R_s(1+α)); R_b = R_s log₂M R_c; marj = C/N − (E_s/N₀)_gerekli.

Doğrulanmış örnekler:
- LEO 12 GHz, d = 700 km: FSPL = 170,93 dB; EIRP 10 dBW + G/T 8 dB/K → C/N₀ = 75,67 dB-Hz; R_s = 10 Msym/s, α = 0,20 → C/N = 4,87 dB; QPSK 3/4 (eşik 4,0 dB) marjı +0,87 dB; R_b = 15 Mbit/s.
- GEO 12 GHz, d = 38 000 km: FSPL = 205,63 dB; EIRP 50 dBW + G/T 22 dB/K → C/N₀ = 94,97 dB-Hz; 27,5 Msym/s → C/N = 19,78 dB; 16APSK 3/4 eşiği 10,2 dB, bol marj.
- Parabol anten: G = η(πD/λ)²; 12 GHz’de λ = 2,498 cm; D = 2,4 m, η = 0,65 → G = 47,7 dBi; θ₃dB ≈ 70°λ/D = 0,73°. G/T = G_dBi − 10log₁₀(T_sys); T_sys = 40 (anten) + 60 (LNB) + 35 (0,5 dB kablo) = 135 K → G/T = 26,4 dB/K. LNB öncesi 1,5 dB kayıp T_sys’yi ~219 K’e çıkarır (G/T ≈ 24,3 dB/K).

Yağmur modeli: ITU-R P.838-3 (03/2005) Tablo 5, yatay polarizasyon:
- 12 GHz: k = 0,02386, α = 1,1825; R = 25 mm/sa → γ = 1,0733 dB/km. 3 km yağmur katmanı, θ = 40° → L = 3/sin40° = 4,667 km → A = 5,009 dB.
- 20 GHz: k = 0,09164, α = 1,0568; γ = 2,7506 dB/km → A = 12,84 dB (12 GHz’in ~2,56 katı).
- Ders laboratuvarı bu basitleştirilmiş modeli açıkça etiketler; gerçek sistem tasarımında ITU-R P.618-14 etkin yol indirgemesi ve yılın %0,01–%1 aşılma istatistikleri uygulanır.

## 2. DVB-S2/S2X ve kodlama

DVB-S2 (ETSI EN 302 307-1) BCH dış kodu + LDPC iç kodu, QPSK/8PSK/16APSK/32APSK takımyıldızları ve α = 0,35/0,25/0,20 darbe şekillendirmesi kullanır; DVB-S2X (EN 302 307-2) 64/128/256APSK ve daha ince kod oranları ekler. Ders içindeki eşikler AWGN’de QEF için yaygın referans değerlerdir: QPSK 1/2 ≈ 1,0 dB; QPSK 3/4 ≈ 4,0 dB; 8PSK 2/3 ≈ 6,6 dB; 16APSK 3/4 ≈ 10,2 dB; 32APSK 3/4 ≈ 13,0 dB. R_s = 27,5 Msym/s için R_b = 27,5 × log₂M × R_c: 16APSK 3/4 = 82,5 Mbit/s; 8PSK 2/3 ≈ 55,0; QPSK 3/4 = 41,25; QPSK 1/2 = 27,5 Mbit/s.

LDPC (Gallager 1962), seyrek çizge üzerinde yinelemeli mesaj geçirimiyle Shannon sınırına ~0,5–1 dB yaklaşır; Shannon sınırı E_b/N₀ > ln 2 ≈ 0,693 (−1,59 dB). Yayılı spektrumda işleme kazancı G_p = 10log₁₀(R_çip/R_bit); 256 kat yayma ≈ 24,1 dB; GPS C/A 1,023 Mchip/s ve 50 bit/s için 43,1 dB.

## 3. Doppler ve geçiş geometrisi

Dairesel yörünge (550 km, azami elevasyon 45°, maske 5°): geçiş ~9,53 dk; TCA’da eğik menzil 749,1 km ve radyal hız 0; ufuk üstü tep e radyal hız 6,85 km/s. f_D = −(v_r/c)f_c: 437 MHz’de 7 km/s için 10,2 kHz; 12 GHz’de 280,2 kHz; 550 km/45° geçişinde tepe kaymalar ±9,84 kHz (UHF) ve ±270,3 kHz (Ku). Ufuk merkez açısı ψ = arccos(R⊕/r) ≈ 23,0°; ufuk eğik menzili 2 704 km.

Geçiş formülleri: ρ = √(r² − R⊕²cos²θ) − R⊕sinθ; ψ = arccos((R⊕/r)cosθ) − θ. TLE ortalama elemanlarıdır; SGP4 ile yayılır ve zamanla (özellikle yüksek güneş etkinliğinde) hata büyür.

## 4. GNSS

- GPS L1 = 1 575,42 MHz → λ = 0,1903 m; C/A çip hızı 1,023 Mchip/s → çip süresi 977,52 ns, çip uzunluğu 293,05 m (IS-GPS-200).
- Sözde menzil ρ_i = ‖r_i − r‖ + c·δt + ε_i; 4 bilinmeyen (x, y, z, δt) için en az 4 uydu gerekir.
- Geometri matrisi G = [−û_iᵀ 1]; Q = (GᵀG)⁻¹; GDOP = √tr(Q), PDOP/HDOP/VDOP/TDOP köşegen terimlerden. Ders laboratuvarı 3B ENU çerçevesinde Gauss–Newton ile gerçek çözüm yapar.
- İyi geometri örneği (az/el): (40°,15°), (130°,45°), (220°,15°), (310°,55°) → GDOP = 2,62; PDOP = 2,37; HDOP = 1,33; VDOP = 1,97. Kötü (kümelenmiş güney): (170°,16°), (184°,21°), (198°,15°), (212°,19°) → GDOP = 29,35; HDOP = 18,33. 5 ve 6 uyduyla DOP iyileşir (5 uydu GDOP 2,28; 6 uydu PDOP 1,93).
- Hata kaynakları: iyonosfer (∝1/f², çift frekansla giderilir), troposfer, çoklu yol, uydu saati/yörüngesi; SBAS (~1 m), PPP (~10 cm), RTK (~2 cm) merdiveni yaygın literatür değerleridir.

## 5. Derin uzay

- Dünya–Mars uzaklığı 55–400 milyon km → tek yönlü ışık süresi 3,1–22,2 dk, gidiş-dönüş 6,2–44,5 dk.
- NASA DSOC (Psyche): 11 Aralık 2023’te 19 milyon mil (31 milyon km) uzaklıktan 267 Mbit/s’lik optik video aktarımı (NASA/JPL basın bülteni). 2024’te 140 milyon mil (226 milyon km) mesafeden optik veri aktarımı gösterildi. 1 550 nm’de 20 cm açıklık için hüzme sapması θ ≈ λ/D ≈ 7,75 µrad.
- Dünya–Mars Hohmann transferi ≈ 259 gün; kavuşum dönemi ≈ 780 gün (26 ay).
- Yerçekimi desteği: Δv ≈ 2v∞ sin(Δθ/2); v∞ = 6 km/s, Δθ = 60° → 6 km/s örnek kazanç.

## 6. Wikimedia Commons fotoğrafları — doğrulama notları

16 fotoğrafın tamamı Commons API `imageinfo`/`extmetadata` alanlarıyla doğrulandı; lisanslar PD, CC0, CC BY 2.0/4.0 veya CC BY-SA 3.0’dır. Dosya adları, yazarlar ve URL’ler `docs/KAYNAKCA.md` tablosunda ve `public/img/history/_downloads.json` içinde kayıtlıdır. Öne çıkan doğrulamalar:
- **Telstar 1 replica** — Science Museum Group, CC BY 4.0; Telstar 1’in 1962’de canlı transatlantik TV aktardığı tarihsel bağlamıyla kullanıldı.
- **Arthur C. Clarke 1965** — ITU Pictures, CC BY 2.0; 1945 jeostasyoner yörünge makalesiyle ilişkilendirildi.
- **Navstar-2F** — USAF, Public domain; 1978’de fırlatılan ilk GPS Block I uydusu ile aynı program ailesindendir; tarihçe metni 1978 Navstar 1’i anlatırken görsel olarak modern Navstar-2F fotoğrafı “GPS uydusu” başlığıyla kullanıldı ve atıf açıkça yazıldı.
- **AAUSAT3-FM** — Jensdalsgaard, CC BY-SA 3.0; Aalborg Üniversitesi’nin 1U CubeSat’i.
- **Earthrise** — NASA / Apollo 8 (Bill Anders), Public domain; 24 Aralık 1968 Ay yörüngesinden çekilen kare.
- **Goldstone DSN** ve **Apollo 11 Launch** — NASA, Public domain.
- **Uydu TV çanağı + LNB** — Unuplusunu, CC0.

Lisansı belirsiz veya NC/ND olan hiçbir dosya kullanılmadı; her fotoğraf 1400 px altına küçültülüp ≤180 KB WebP olarak kaydedildi.
