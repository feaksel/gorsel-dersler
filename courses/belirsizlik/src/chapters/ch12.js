// Bölüm 12 — Gerçek Mühendislik Uygulamaları ve Sentez (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, drawEllipse, hBar, metricCard } from './helpers.js';

// SAHNE 1 — Uçtan Uca Bir Hata Bütçesi Zinciri
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Uçtan Uca Bir Hata Bütçesi Zinciri', 'Tespit → Kararlı İz (60 m) → Veri Bağı (35 m) → INS (45 m) → RSS 1σ = 82,8 m → 10 km’de 3σ = 1,42°!');

  const stages = [
    { n: '01', t: 'RADAR İZİ', v: '60 m', s: '40 km · 1,5 mrad · kararlı', col: a },
    { n: '02', t: 'VERİ YAŞI', v: '35 m', s: 'τ = 0,4 s + hız/manevra', col: b },
    { n: '03', t: 'INS DRİFT', v: '45 m', s: '60 s serbest sürüklenme', col: C.violet },
    { n: '04', t: 'RSS TOPLAM', v: '82,8 m', s: '3σ = 248,3 m (çapraz)', col: C.mint },
    { n: '05', t: 'DEVİR-TESLİM', v: '1,42°', s: 'R=10 km · FOV 2,5° ✓', col: C.mint },
  ];
  const flow = reduced ? 4 : mod(t * 0.65, 5);
  stages.forEach((st, i) => {
    const sx = 80 + i * 294, sy = 196, sw = 264, sh = 246;
    const active = Math.abs(flow - i) < 0.7;
    D.panel(ctx, sx, sy, sw, sh, {
      fill: active ? D.mix('#081224', st.col, 0.16) : C.card,
      stroke: withAlpha(st.col, active ? 0.9 : 0.38), r: 18, shadow: active,
    });
    D.tag(ctx, sx + 18, sy + 30, `ADIM ${st.n}`, { color: '#07101a', bg: st.col, size: 10.5, weight: 700 });
    D.text(ctx, st.t, sx + 18, sy + 72, { size: 16, family: 'mono', weight: 700, color: C.soft });
    D.text(ctx, st.v, sx + 18, sy + 132, { size: 36, family: 'display', weight: 700, color: st.col });
    D.paragraph(ctx, st.s, sx + 18, sy + 168, sw - 36, { size: 13.5, color: C.soft, maxLines: 2 });
    if (i < 4) D.arrow(ctx, sx + sw + 4, sy + sh / 2, sx + sw + 26, sy + sh / 2, { color: st.col, lw: 2.8, head: 9 });
  });

  // Alt: Varyans dağılımı ve odak düzlemi kilit özeti
  D.panel(ctx, 80, 476, 910, 266, { fill: C.card, stroke: withAlpha(a, 0.28), r: 20 });
  D.text(ctx, 'TOPLAM VARYANS PAYLARI (σ_top² = 3600 + 1225 + 2025 = 6850 m²)', 114, 514, { size: 12, family: 'mono', weight: 600, color: a });
  hBar(ctx, 114, 560, 840, 22, 3600 / 6850, a, 'Radar İzi (60 m)', '%52,6 varyans', 1);
  hBar(ctx, 114, 622, 840, 22, 2025 / 6850, C.violet, 'INS Sürüklenmesi (45 m)', '%29,6 varyans', 1);
  hBar(ctx, 114, 684, 840, 22, 1225 / 6850, b, 'Veri Yaşı + Manevra (35 m)', '%17,9 varyans', 1);

  // Sağ-alt: Odak düzlemi doğrulama çemberi
  D.panel(ctx, 1018, 476, 502, 266, { fill: C.card, stroke: withAlpha(C.mint, 0.42), r: 20 });
  const cx = 1152, cy = 610;
  D.circle(ctx, cx, cy, 94, { fill: withAlpha(a, 0.08), stroke: a, lw: 2.2, dash: [6, 4] });
  drawEllipse(ctx, cx, cy, 54, 44, 0.2, { stroke: C.mint, fill: withAlpha(C.mint, 0.22), lw: 2.8, glow: 14 });
  D.glowDot(ctx, cx, cy, 4.5, C.white, 12, 1);
  D.text(ctx, 'MARJ: +1,08°', 1378, 578, { size: 22, family: 'display', weight: 700, color: C.mint, align: 'center' });
  D.text(ctx, '3σ = 1,42°', 1378, 616, { size: 15, family: 'mono', color: C.white, align: 'center' });
  D.text(ctx, 'FOV = ±2,50°', 1378, 644, { size: 14, family: 'mono', color: a, align: 'center' });
  D.text(ctx, 'P_lock > %99,9 ✓', 1378, 684, { size: 15, family: 'mono', weight: 700, color: C.mint, align: 'center' });
}

// SAHNE 2 — Havacılık, Uzay ve Otonomide Evrensel 3σ Dili (Gerçek Fotoğraflar: Navstar + Waymo)
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Havacılık, Uzay ve Otonomide Evrensel 3σ Dili', 'Alan değişir ama aynı kovaryans, RSS ve 3σ koridor matematiği bütün güvenlik kritik sistemleri yönetir.');

  // 3 büyük sütun: Havacılık RNP, Uzay Yörünge, Otonom Araç
  const cols = [
    {
      title: 'SİVİL HAVACILIK · RNP',
      img: 'img/history/navstar.webp',
      badge: 'GNSS / INS · ICAO',
      cap: 'Navstar GPS · NASA PD',
      eq: 'TSE = √(NSE² + FTE² + PDE²)',
      desc: 'RNP 0.3 koridorunda toplam sistem hatası zamanın en az %95’inde ±556 m içinde kalır; ihlalde uyarı verir.',
      col: a,
    },
    {
      title: 'UZAY · YÖRÜNGE ÇARPIŞMA',
      img: 'img/history/dsn.webp',
      badge: '3B RTN ELİPSOİDİ',
      cap: 'Derin uzay izleme · NASA PD',
      eq: 'P_c = ∬ f_RTN(x,y) dx dy',
      desc: 'İki uydunun birleşik 3B kovaryans elipsoidinden çarpışma olasılığı hesaplanır; P_c > 10⁻⁴ ise manevra yapılır.',
      col: C.violet,
    },
    {
      title: 'OTONOM ARAÇ · FÜZYON',
      img: 'img/history/waymo.webp',
      badge: 'LIDAR + RADAR + KAMERA',
      cap: 'Otonom araç · CC BY-SA 4.0',
      eq: 'P_füzyon⁻¹ = P_L⁻¹ + P_R⁻¹',
      desc: 'Çoklu sensör füzyonu şerit ve engel belirsizliğini küçültür; frenleme kararları anlık 3σ güvenlik zarfıyla alınır.',
      col: C.mint,
    },
  ];

  cols.forEach((c, i) => {
    const x = 80 + i * 492, y = 182, w = 456, h = 560;
    D.panel(ctx, x, y, w, h, { fill: C.card, stroke: withAlpha(c.col, 0.38), r: 22 });
    D.photoCard(ctx, c.img, x + 20, y + 20, w - 40, 224, {
      accent: c.col, t: t + i * 1.1, alignY: 0.42, badge: c.badge, caption: c.cap,
    });
    D.text(ctx, c.title, x + 24, y + 286, { size: 19, family: 'display', weight: 700, color: c.col });
    D.panel(ctx, x + 20, y + 306, w - 40, 48, { fill: 'rgba(5,10,20,0.85)', stroke: withAlpha(c.col, 0.32), r: 10 });
    D.text(ctx, c.eq, x + w / 2, y + 336, { size: 13.5, family: 'mono', weight: 700, color: C.white, align: 'center' });
    D.paragraph(ctx, c.desc, x + 24, y + 382, w - 48, { size: 15, color: C.soft, lh: 1.55, maxLines: 5 });
    // Alt canlı durum ışığı
    const pulse = reduced ? 1 : 0.55 + 0.45 * Math.sin(t * 2.4 + i);
    D.glowDot(ctx, x + 32, y + h - 28, 4.5, c.col, 12, pulse);
    D.text(ctx, 'AYNI 3σ HATA BÜTÇESİ DİLİ', x + 48, y + h - 23, { size: 11, family: 'mono', weight: 600, color: C.dim });
  });
}

// SAHNE 3 — Saha Testi, Kabul ve Bias–Sigma Ayrımı (Gerçek Fotoğraflar: Flight Test + RTK)
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Saha Testi, Kabul ve Bias–Sigma Ayrımı', 'Yüksek hassasiyetli referans (TUR ≥ 4:1) ile ölçülen artıklardan bias ve rastgele 1σ ayrıştırılır.');

  D.photoCard(ctx, 'img/history/flight-test.webp', 80, 182, 330, 266, {
    accent: a, t, alignY: 0.45, badge: 'SAHA UÇUŞ TESTİ', caption: 'NASA uçuş testi · PD',
  });
  D.photoCard(ctx, 'img/history/rtk-receiver.webp', 80, 472, 330, 270, {
    accent: C.mint, t: t + 1.2, alignY: 0.35, badge: 'RTK-GNSS REFERANS', caption: 'Santimetre referans · CC0',
  });

  // Sağ-üst: Ölçülen artık zaman serisi (Bias = +18 m, σ = 4 m)
  D.panel(ctx, 438, 182, 1082, 338, { fill: C.card, stroke: withAlpha(b, 0.3), r: 22 });
  D.text(ctx, 'SAHA KABUL TESTİ ARTIKLARI:  e_i = z_sensör − x_RTK   (BİAS = +18 m,  s = 4 m)', 470, 220, { size: 12.2, family: 'mono', weight: 600, color: b });

  const gx = 508, gy = 256, gw = 955, gh = 216;
  D.axes(ctx, gx, gy, gw, gh, {
    xLabel: 'BAĞIMSIZ TEST ÖRNEĞİ (i = 1 … 50)', yLabel: 'HATA e_i (m)', gridX: 5, gridY: 3, zeroY: 0.8,
    yTicks: [{ p: 0.2, l: '0 m' }, { p: 0.65, l: '+18 m' }, { p: 1, l: '+32 m' }],
  });
  const yBias = gy + gh * 0.35;
  D.line(ctx, gx, yBias, gx + gw, yBias, { color: b, lw: 2.2, dash: [6, 5] });
  D.text(ctx, 'Ortalama Bias b̂ = +18 m (Kalibre edilebilir!)', gx + gw - 10, yBias - 12, { size: 12, family: 'mono', weight: 700, color: b, align: 'right' });

  // ±s bandı
  D.panel(ctx, gx, yBias - 24, gw, 48, { fill: withAlpha(a, 0.14), stroke: 'none', r: 0 });
  const shift = reduced ? 0 : Math.floor(t * 2);
  for (let i = 0; i < 48; i++) {
    const px = gx + ((i + 0.5) / 48) * gw;
    const py = yBias + (D.rand((i + shift) * 17.7) - 0.5) * 44;
    D.glowDot(ctx, px, py, 3.8, a, 10, 0.9);
  }

  // Sağ-alt 3 kabul kartı
  metricCard(ctx, 438, 546, 344, 196, 'ÖLÇÜLEN TOPLAM RMS', '18,44 m', '√(18² + 4²) → %95’i bias kaynaklı!', b, 1);
  metricCard(ctx, 806, 546, 344, 196, 'KALİBRASYON SONRASI', '1σ = 4,0 m ✓', 'Donanıma dokunmadan 4,6× iyileşme', C.mint, 1);
  metricCard(ctx, 1174, 546, 346, 196, 'REFERANS KURALI (TUR)', 'σ_ref ≤ σ_test / 4', 'σ_gerçek = √(s_ölç² − σ_ref²)', a, 1);
}

// SAHNE 4 — Belirsizliği Yöneten Mühendisin 7 Altın Kuralı
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Belirsizliği Yöneten Mühendisin 7 Altın Kuralı', 'Tek bir σ’dan 3σ sistem hata bütçesine — her projede başucunda tutulacak 7 temel ilke.');

  const rules = [
    ['01', 'Çıplak sayı verme', 'Her zaman 1σ mı, 3σ mı, CEP mi yoksa R95 mi olduğunu açıkça belirt.', a],
    ['02', 'Biası kalibre et, sigmayı filtrele', 'Sistematik kayma ofsetle giderilir; rastgele gürültü SNR ve filtreyle küçülür.', b],
    ['03', 'Boyut arttıkça olasılık düşer', '3σ: 1B’de %99,73 · 2B’de %98,89 · 3B’de %97,07 (χ² yasası).', C.violet],
    ['04', 'RSS ile baskın varyansı avla', 'Küçük hatayı sıfırlamak boşa masraftır; farkta ortak hata iptalini kullan.', C.mint],
    ['05', 'Uzak menzilde açı + AESA + τ izle', 'R·σ_θ, 1/cos(θ) tarama kaybı ve ½aτ² bütçeyi hızla ele geçirir.', C.amber],
    ['06', 'Analitik 3σ + Monte Carlo V&V', 'İkisini üst üste çakıştır; Wilson güven aralığıyla yeterli N seç.', C.cyan],
    ['07', 'Kara kutu ve test edilebilir TİD', 'İç tasarımı gizle; kararlı hâl, eksen takımı, veri yaşı ve TUR tanımla.', C.mint],
  ];

  const hi = reduced ? 6 : Math.floor(mod(t * 0.55, 7));
  rules.forEach(([no, ttl, sub, col], i) => {
    const colIdx = i < 4 ? 0 : 1;
    const rowIdx = i < 4 ? i : i - 4;
    const x = colIdx === 0 ? 80 : 816;
    const y = 186 + rowIdx * 140;
    const w = 704, h = 122;
    const isH = i === hi;
    D.panel(ctx, x, y, w, h, {
      fill: isH ? D.mix('#081224', col, 0.16) : C.card,
      stroke: withAlpha(col, isH ? 0.9 : 0.34), r: 18, shadow: isH,
    });
    D.tag(ctx, x + 22, y + 36, no, { color: '#07101a', bg: col, size: 13, weight: 700, padX: 10 });
    D.text(ctx, ttl, x + 76, y + 41, { size: 20, family: 'display', weight: 700, color: C.white });
    D.paragraph(ctx, sub, x + 76, y + 72, w - 98, { size: 14, color: C.soft, maxLines: 2 });
  });

  // Sağ alt 8. kutu: Sentez rozeti
  D.panel(ctx, 816, 606, 704, 122, { fill: D.mix('#071224', a, 0.14), stroke: withAlpha(a, 0.55), r: 18 });
  D.text(ctx, 'BELİRSİZLİK KORKULACAK DEĞİL, TASARLANACAK BİR BÜYÜKLÜKTÜR.', 1168, 656, { size: 15, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, '6 Etkileşimli Laboratuvar ile tüm formülleri canlı deneyin →', 1168, 694, { size: 15, family: 'body', weight: 600, color: C.white, align: 'center' });
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
