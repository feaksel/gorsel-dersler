# Araştırma Notu 03 — Bağışıklık, Havacılık/Savunma, Ön Uyumluluk ve Saha

> Kapsam: Bölüm 08, 09, 11, 12 · Amaç: Standart bölüm/seviye bilgilerini açık kaynaklardan doğrulamak ve eğitim diliyle sınırlarını belirtmek.

## 1. Bağışıklık (IEC 61000-4 serisi)

| Test | Standart | Dalga biçimi / bant | Tipik seviyeler |
|---|---|---|---|
| ESD | IEC 61000-4-2 | 150 pF / 330 Ω HBM; 0,7–1 ns yükselme | Temas ±2/4/6/8 kV; hava ±2/4/8/15 kV |
| Işınan RF alan | IEC 61000-4-3 | 80 MHz–1 GHz (2–6 GHz’e kadar) | Tipik 10 V/m (seviyeler 1–4) |
| EFT / burst | IEC 61000-4-4 | 5/50 ns darbe, 2,5–100 kHz tekrar | ±0,5/1/2/4 kV |
| Surge | IEC 61000-4-5 | 1,2/50 µs gerilim, 8/20 µs akım (2 Ω) | ±0,5/1/2/4 kV |
| İletim RF | IEC 61000-4-6 | 150 kHz–80 MHz, CDN/kelepçe | Tipik 3–10 V |

- **Performans kriterleri:** A normal çalışma; B geçici bozulma ve kendiliğinden düzelme; C kullanıcı müdahalesiyle düzelme, kalıcı hasar yok.
- **ESD enerjisi:** $E = \tfrac12 CV^2$. 8 kV, 150 pF → 4,8 mJ; 15 kV → 16,875 mJ. Tepe akımı ≈ 3,75 A/kV → 8 kV’ta 30 A, 15 kV’ta 56,25 A. Devre zaman sabiti 330 Ω × 150 pF = 49,5 ns.
- **EFT enerjisi (yaklaşık):** 2 kV, 50 Ω → 40 A tepe; $E \approx \tfrac12 VIt_p$ (50 ns) ≈ 2 mJ.
- **Surge enerjisi (yaklaşık):** 2 kV, 2 Ω → 1000 A tepe; $E \approx \tfrac12 VIt$ (20 µs) ≈ 20 J.
- **Koruma zinciri:** GDT (kaba) → seri empedans → varistör → TVS (hassas) → seri R/ferrit → şönt C. TVS konektöre yakın, kısa-geniş toprak dönüşü.
- **Lab modeli (ESD):** $I_{\text{eff}} = V_0/(R_{\text{kaynak}}+R_s)$, kaynak empedansı $V_0/I_{\text{tepe}}$ (8 kV’ta 266,7 Ω); $V_{\text{clamp}} = V_{\text{TVS}} + 0{,}5\,I_{\text{eff}}$; $V_{\text{aşma}} = L\,I_{\text{eff}}/t_r$; $k_f = 1/(1+R_s C/t_r)$; $V_{IC} = V_{\text{clamp}} + V_{\text{aşma}} k_f$.
  - 8 kV, Rs=33 Ω, L=10 nH, C=10 nF, V_TVS=12 V → I_eff ≈ 26,70 A, V_clamp ≈ 25,35 V, V_aşma ≈ 267 V, kf ≈ 1/331, V_IC ≈ 26,16 V.
  - Varsayılan (Rs=10 Ω, L=50 nH, C=1 nF) → V_IC ≈ 157,9 V (riskli).
- **RF demodülasyonu:** Yarı iletken eklemde doğrultma; 100 MHz taşıyıcı düşük frekanslı gürültü/DC kayma üretir.

## 2. RTCA DO-160G (Aralık 2010; Change 1: Aralık 2014)

- İlk sürüm: 28 Şubat 1975. 26 bölüm. Avrupa eşdeğeri EUROCAE ED-14G.
- İlgili bölümler: 15 manyetik etki; 16 güç girişi; 17 gerilim darbesi; 18 ses frekansı iletim bağışıklığı; 19 endüklenen sinyal bağışıklığı; 20 RF bağışıklığı; 21 RF emisyonu; 22 yıldırım endüklenen geçici reaksiyonlar; 23 doğrudan yıldırım; 25 ESD.
- **Bölüm 21 kategorileri:** B (genel/tolere edilebilir), L (antenlerden uzak; elektronik bölme), M (açıklıklar önemli, anten görüşünde değil; kokpit/kabin), H (antenin doğrudan görüşü; dış gövde), P/Q (HF/VHF/GPS antenine yakın). İletim 150 kHz’den başlar; ışıma 100 MHz–6 GHz; alıcı bantlarında çentikler.
- **Bölüm 20:** Işıma bağışıklığı kategorileri B, D, F, G, L, R, S, T, W, Y; iletim seviyeleri M, O, R, S, T, W, Y. Kategori B ışıma (Tablo 20-3): 20 V/m (100 MHz–1 GHz), 25 V/m (1–8 GHz), 38 V/m (8–12 GHz), 25 V/m (12–18 GHz). Diğer kategoriler daha yüksek seviyeler içerir.
- **Bölüm 22:** Pin enjeksiyonu (hasar) + kablo demeti tek darbe / çoklu darbe / çoklu patlama (işlevsel bozulma). Kategori kodu 6 karakter (ör. B3G4L3). Doğrulanmış örnekler: Pin 3/3 Seviye 3 = 600 V / 24 A; kablo tek darbe 3/3 Seviye 3 = 600 V / 120 A; çoklu patlama L (dalga 3) Seviye 3 = 360 V / 6 A.
- **Bölüm 25:** 15 kV hava deşarjı; tek kategori A.

## 3. MIL-STD-461G (11 Aralık 2015)

- İlk sürüm 1967; 461A 1968; 461F 2007; 461G 2015; 461H 17 Nisan 2026 (güncel). Sözleşmede hangi sürüm belirtilmişse o esas alınır.
- **19 test (Tablo IV):**
  - CE101 (30 Hz–10 kHz), CE102 (10 kHz–10 MHz), CE106 (10 kHz–40 GHz)
  - CS101 (30 Hz–150 kHz), CS103 (15 kHz–10 GHz), CS104 (30 Hz–20 GHz), CS105 (30 Hz–20 GHz), CS109 (60 Hz–100 kHz), CS114 (10 kHz–200 MHz), CS115 (impuls), CS116 (10 kHz–100 MHz), CS117 (yıldırım), CS118 (personel ESD)
  - RE101 (30 Hz–100 kHz), RE102 (10 kHz–18 GHz), RE103 (10 kHz–40 GHz)
  - RS101 (30 Hz–100 kHz), RS103 (10 kHz–40 GHz), RS105 (geçici EM alan)
- G sürümü CS106’yı kaldırdı; CS117 ve CS118’i ekledi.
- **Tablo V platform matrisi:** A = uygulanır, L = sınırlı, S = tedarik şartnamesinde belirtilir, boş = uygulanmaz. Örnek Hava Kuvvetleri uçak satırı: 8 A (CE102, CS101, CS114, CS115, CS116, CS118, RE102, RS103), 3 L (CE106, CS117, RE103), 3 S (CS103, CS104, CS105); 5 test uygulanmaz.
- Test düzeneği: topraklama düzlemi, LISN (50 µH), EMI alıcısı, frekansa göre anten (çubuk, bikonik, log-periyodik, boynuz), RS103 için kalibre düzgün alan; standart kablolaj ve bağlantı.

## 4. Ön uyumluluk ve saha pratiği

- Araçlar: spektrum analizörü/EMI alıcısı, LISN, yakın alan probları, akım pensi, opsiyonel TEM/GTEM hücresi ve ön yükselteç.
- Spektrum: RBW 9 kHz (iletim), 120 kHz (<1 GHz), 1 MHz (>1 GHz); RBW 120→9 kHz düşüşü tabanı ≈ 11,25 dB indirir. Dedektörler: tepe, QP, AV.
- Dar bant (keskin harmonikler, ör. 25 MHz × 4 = 100 MHz) vs geniş bant (yuvarlak şişkinlik).
- Teşhis sırası: frekans → kablo deneyi/ferrit → akım pensi → yakın alan taraması → düzeltme ve aynı ayarlarla doğrulama.
- 6 dB emniyet payı: gerilimde ≈ 2× tampon; ön uyumluluk sertifikasyon değildir.
- Saha vakaları (öğretici kurgular): SMPS ortak mod gürültüsü (snubber, ekran sargısı, CM şok + Y kapasite, yerleşim); motor sürücüsü uzun kablo (360° ekran, CM şok/dv/dt filtresi, kablaj ayrımı); ESD/surge (TVS konektöre yakın, kısa-geniş toprak, seri R/C; koordinasyon GDT→varistör→TVS).

## 5. Kaynaklar
- RTCA DO-160G (2010) + Change 1 (2014); EUROCAE ED-14G.
- MIL-STD-461G (11 Aralık 2015); MIL-STD-461H (17 Nisan 2026) duyurusu.
- IEC 61000-4-2/-3/-4/-5/-6; EMC Direktifi 2014/30/EU.
- Henry W. Ott, *Electromagnetic Compatibility Engineering*; Michel Mardiguian, *EMI Troubleshooting Techniques*.
