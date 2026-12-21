// Ansiklopedi "Yörünge & Bant Föyü" sekmesi için hızlı başvuru tabloları
export const orbitTypes = [
  { name: 'LEO', tr: 'Alçak Dünya Yörüngesi', alt: '160 – 2.000 km', period: '84 – 127 dk', vel: '7,8 – 6,9 km/s', gecikme: '≈ 4 – 15 ms', kullanim: 'Gözlem, ISS, Starlink/OneWeb, CubeSat', not: 'Düşük gecikme, küçük anten; sürükleme ve enkaz yoğunluğu yüksek.' },
  { name: 'SSO', tr: 'Güneş Eşzamanlı Yörünge', alt: '600 – 800 km (tipik)', period: '≈ 96 – 101 dk', vel: '≈ 7,5 km/s', gecikme: '≈ 5 – 12 ms', kullanim: 'Yer gözlem, meteoroloji, haritalama', not: 'Eğim ≈ 98°; düğüm her gün aynı yerel saatte güneşe göre sabit kalır.' },
  { name: 'MEO', tr: 'Orta Dünya Yörüngesi', alt: '2.000 – 35.786 km', period: '127 dk – 24 sa', vel: '≈ 6,9 – 3,1 km/s', gecikme: '≈ 50 – 130 ms', kullanim: 'GNSS (GPS 20.200 km), bazı takımyıldızlar', not: 'GNSS için 6 yörünge düzlemi, 55° eğim, ~24+ uydu.' },
  { name: 'GEO', tr: 'Jeostasyoner Yörünge', alt: '35.786 km', period: '23 sa 56 dk 4 s', vel: '3,07 km/s', gecikme: '≈ 239 ms (RTT)', kullanim: 'TV yayını, sabit internet, meteoroloji (MSG)', not: 'Ekvator düzlemi, eğim 0°; yerden sabit görünür, kutup kapsamı zayıf.' },
  { name: 'GTO', tr: 'Jeostasyoner Transfer Yörüngesi', alt: 'Perijee ~200–600 km, apojee ~35.786 km', period: '≈ 10,5 sa', vel: 'Perijede ≈ 10,2 km/s', gecikme: '—', kullanim: 'GEO fırlatmalarının ara yörüngesi', not: 'Perijede Δv₁ ≈ 2,46 km/s, apojede Δv₂ ≈ 1,48 km/s (eğim ihmal).' },
  { name: 'HEO / Molniya', tr: 'Yüksek Eksantrik Eliptik Yörünge', alt: 'Tipik olarak 500 × 39.700 km', period: '≈ 12 sa', vel: 'Perijede ≈ 10 km/s', gecikme: 'Değişken', kullanim: 'Kutup bölgeleri haberleşmesi (Rusya Molniya)', not: 'Eğim ≈ 63,4°; apojede uzun süre yavaş hareket eder, yüksek enlemleri iyi kapsar.' },
];

export const bands = [
  { band: 'L', range: '1 – 2 GHz', tr: 'L bandı', kullanim: 'GNSS (1,575 GHz), mobil uydu, Inmarsat, TT&C', not: 'Yağmura dayanıklı; küçük antenle düşük hız.' },
  { band: 'S', range: '2 – 4 GHz', tr: 'S bandı', kullanim: 'TT&C, uzay araçları telemetrisi, bazı mobil uydu', not: 'Görev komut/telemetri için yaygın.' },
  { band: 'C', range: '4 – 8 GHz', tr: 'C bandı', kullanim: 'Klasik sabit uydu servisi (FSS), TV dağıtımı', not: 'Yağmur zayıflaması çok düşük; büyük çanak gerekir.' },
  { band: 'X', range: '8 – 12 GHz', tr: 'X bandı', kullanim: 'Askeri uydu haberleşmesi, yer gözlem indirme, derin uzay', not: 'Hükümet/askeri spektrum; yağmura orta dayanıklılık.' },
  { band: 'Ku', range: '12 – 18 GHz', tr: 'Ku bandı', kullanim: 'DVB-S2 TV, VSAT, LEO geniş bant (12–14 GHz)', not: 'Orta yağmur zayıflaması; 0,6–2,4 m çanak yaygın.' },
  { band: 'Ka', range: '26 – 40 GHz', tr: 'Ka bandı', kullanim: 'Yüksek hızlı HTS, VHTS, Starlink (Ku/Ka), DSN Ka', not: 'Yüksek bant genişliği, güçlü yağmur zayıflaması; küçük hüzme.' },
  { band: 'V', range: '40 – 75 GHz', tr: 'V bandı', kullanim: 'Yeni nesil geniş bant, deneysel Q/V feeder', not: 'Çok yüksek atmosferik zayıflama.' },
];

export const modcods = [
  { mod: 'BPSK', bits: 1, kmod: '1,0', esn0: '≈ 0–3 dB', kullanim: 'Yayılı spektrum, düşük hızlı telekomut, uzak görevler' },
  { mod: 'QPSK', bits: 2, kmod: '2,0', esn0: '≈ 1,0 dB (1/2) – 6,2 dB (8/9)', kullanim: 'DVB-S2 temel kademesi, yağmura dayanıklı' },
  { mod: '8PSK', bits: 3, kmod: '3,0', esn0: '≈ 5,5 dB (3/5) – 10,2 dB (8/9)', kullanim: 'DVB-S2 orta kademe' },
  { mod: '16APSK', bits: 4, kmod: '4,0', esn0: '≈ 9,0 dB (2/3) – 12,6 dB (5/6)', kullanim: 'DVB-S2 yüksek verim, iyi hava' },
  { mod: '32APSK', bits: 5, kmod: '5,0', esn0: '≈ 13,0 dB (3/4) – 16,0 dB (5/6)', kullanim: 'DVB-S2 en yüksek kademe, berrak gökyüzü' },
  { mod: 'LDPC + BCH', bits: 0, kmod: '—', esn0: 'Shannon sınırına ≈ 0,5–1 dB', kullanim: 'DVB-S2/S2X, 5G, Wi-Fi FEC çözümü' },
];

export const constants = [
  { k: 'Dünya kütleçekim parametresi μ', v: '398 600,4418 km³/s²' },
  { k: 'Dünya ortalama yarıçapı R⊕', v: '6 371,0 km' },
  { k: 'Işık hızı c', v: '299 792,458 km/s' },
  { k: 'Standart yerçekimi g₀', v: '9,80665 m/s²' },
  { k: 'Boltzmann sabiti k', v: '1,380649 × 10⁻²³ J/K (−228,6 dBW/K/Hz)' },
  { k: 'Güneş sabiti S₀', v: '1 361 W/m²' },
  { k: 'GEO irtifası', v: '35 786 km (r = 42 157 km)' },
  { k: 'Yıldız günü', v: '86 164,09 s (23 sa 56 dk 4 s)' },
  { k: 'GPS yörünge yarıçapı', v: '26 560 km (20 200 km irtifa)' },
  { k: 'GPS L1 taşıyıcı', v: '1 575,42 MHz · C/A çip 1,023 Mchip/s' },
  { k: 'Mars–Dünya ışık süresi', v: '≈ 3 – 22 dk (55–400 milyon km)' },
];

export const formulas = [
  { name: 'Dairesel yörünge hızı', f: 'v = √(μ / r)' },
  { name: 'Yörünge periyodu', f: 'T = 2π √(a³ / μ)' },
  { name: 'Vis-viva', f: 'v² = μ (2/r − 1/a)' },
  { name: 'Özgül yörünge enerjisi', f: 'ε = −μ / (2a)' },
  { name: 'Serbest uzay kaybı', f: 'FSPL = 92,45 + 20 log₁₀ d[km] + 20 log₁₀ f[GHz]' },
  { name: 'Taşıyıcı-gürültü yoğunluğu', f: 'C/N₀ = EIRP − FSPL + G/T + 228,6  [dB·Hz]' },
  { name: 'Parabol anten kazancı', f: 'G = η (π D / λ)² ; θ₃dB ≈ 70° λ / D' },
  { name: 'Doppler kayması', f: 'f_D = −(v_r / c) f_c' },
  { name: 'Tutulma oranı (silindirik gölge)', f: 'f_e = (1/π) arccos( √(r²−R⊕²) / (r cos β) )' },
  { name: 'Roket denklemi', f: 'Δv = Isp · g₀ · ln(m₀ / m_son)' },
  { name: 'Stefan-Boltzmann ışıma', f: 'P = ε σ A T⁴' },
  { name: 'İşleme kazancı (DSSS)', f: 'G_p = 10 log₁₀ (R_chip / R_bit)' },
];
