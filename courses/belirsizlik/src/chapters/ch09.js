// Bölüm 09 — Arayıcı Başlık Devir-Teslimi (Handover) ve 3σ Koni Kriteri (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, drawEllipse, hBar, metricCard } from './helpers.js';

// SAHNE 1 — Orta Safhadan Terminal Arayıcıya Geçiş
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Orta Safhadan Terminal Arayıcıya Geçiş', 'Devir-teslim anında belirleyici olan mutlak koordinat değil, platform–hedef arasındaki göreli hata elipsoididir.');

  D.panel(ctx, 80, 182, 1440, 380, { fill: C.card, stroke: withAlpha(a, 0.28), r: 22 });
  D.text(ctx, 'ORTA SAFHA (DIŞ RADAR + INS)  →  DEVİR-TESLİM (HANDOVER)  →  TERMİNAL ARAYICI KİLİDİ', 114, 222, { size: 12.2, family: 'mono', weight: 600, color: a });

  // Dış gözetleme radarı (sol alt)
  const radX = 165, radY = 490;
  D.circle(ctx, radX, radY, 22, { fill: '#0a1628', stroke: b, lw: 2.4 });
  D.text(ctx, 'DIŞ RADAR', radX, radY + 38, { size: 11, family: 'mono', weight: 700, color: b, align: 'center' });

  // Platform yörüngesi (sol → orta devir-teslim noktası)
  const hoX = 780, hoY = 365;
  const tgtX = 1350, tgtY = 340;
  D.curveArrow(ctx, [[220, 465], [490, 392], [hoX, hoY]], { color: b, lw: 2.8, head: 10 });
  // Veri bağı dalgası (radar → platform)
  const dlPos = reduced ? 0.5 : mod(t * 0.65, 1);
  D.line(ctx, radX + 18, radY - 10, hoX - 18, hoY + 12, { color: withAlpha(b, 0.3), lw: 1.5, dash: [5, 5] });
  D.glowDot(ctx, lerp(radX + 18, hoX - 18, dlPos), lerp(radY - 10, hoY + 12, dlPos), 5, b, 14, 1);
  D.text(ctx, 'Veri Bağı (τ)', 470, 456, { size: 11.5, family: 'mono', color: b });

  // Devir-teslim noktası + arayıcı konisi
  ctx.save();
  ctx.beginPath(); ctx.moveTo(hoX, hoY); ctx.lineTo(tgtX + 40, tgtY - 115); ctx.lineTo(tgtX + 40, tgtY + 115); ctx.closePath();
  const cg = ctx.createLinearGradient(hoX, 0, tgtX, 0);
  cg.addColorStop(0, withAlpha(a, 0.34)); cg.addColorStop(1, withAlpha(a, 0.05));
  ctx.fillStyle = cg; ctx.fill();
  ctx.restore();
  D.line(ctx, hoX, hoY, tgtX + 40, tgtY - 115, { color: a, lw: 1.8, dash: [5, 5] });
  D.line(ctx, hoX, hoY, tgtX + 40, tgtY + 115, { color: a, lw: 1.8, dash: [5, 5] });
  D.glowDot(ctx, hoX, hoY, 7.5, C.white, 18, 1);
  D.tag(ctx, hoX, hoY - 38, 'DEVİR-TESLİM (ARAYICI AÇILIR)', { color: '#07101a', bg: a, size: 11, weight: 700, align: 'center' });

  // Hedef etrafında göreli 3σ elipsoidi
  const breath = reduced ? 1 : 0.9 + 0.1 * Math.sin(t * 2.2);
  drawEllipse(ctx, tgtX, tgtY, 44 * breath, 84 * breath, 0.12, { stroke: C.amber, fill: withAlpha(C.amber, 0.18), lw: 2.6, glow: 14 });
  D.glowDot(ctx, tgtX, tgtY, 6, C.mint, 16, 1);
  D.text(ctx, 'GÖRELİ 3σ ELİPSOİDİ', tgtX, tgtY + 106, { size: 11.5, family: 'mono', weight: 700, color: C.amber, align: 'center' });
  D.brace(ctx, hoX, tgtX, 498, { color: C.soft, depth: 8, label: 'Kalan Menzil R_kalan', labelDy: 24, labelSize: 12.5 });

  // Alt 4 göreli hata bileşeni
  metricCard(ctx, 80, 588, 340, 154, 'DIŞ RADAR İZİ', 'σ_radar', 'Kararlı hâl çapraz menzil', b, 1);
  metricCard(ctx, 446, 588, 340, 154, 'VERİ YAŞI & MANEVRA', 'σ_v·τ + ½aτ²', 'İletim + güncelleme gecikmesi', C.amber, 1);
  metricCard(ctx, 812, 588, 340, 154, 'PLATFORM INS + TUTUM', 'σ_INS & σ_tutum', 'Orta safha sürüklenmesi + yönelim', C.violet, 1);
  metricCard(ctx, 1178, 588, 342, 154, 'ORTAK HATA İPTALİ', '−2ρ σ_ortak²', 'Öz-platform da aynı radarla izlenirse!', C.mint, 1);
}

// SAHNE 2 — Metreden Dereceye: Odak Düzlemine İzdüşüm
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Metreden Dereceye: Odak Düzlemine İzdüşüm', '3B metre belirsizliği kalan mesafeye bölünerek odak düzleminde derece cinsinden 3σ elipsine dönüşür.');

  const rKm = reduced ? 10 : lerp(5, 14, 0.5 + 0.5 * Math.sin(t * 0.55));
  const sigM = 100; // 1σ çapraz = 100 m
  const sigDeg = (sigM / (rKm * 1000)) * (180 / Math.PI);
  const s3Deg = 3 * sigDeg;

  // Sol: 3B uzayda metre elipsoidi → kalan mesafe bölmesi
  D.panel(ctx, 80, 182, 720, 560, { fill: C.card, stroke: withAlpha(b, 0.3), r: 22 });
  D.text(ctx, 'METRE UZAYI: σ_çapraz = 100 m (SABİT)', 114, 222, { size: 12.5, family: 'mono', weight: 600, color: b });

  const ax = 150, ay = 468, tx = lerp(370, 690, (rKm - 5) / 9);
  D.line(ctx, ax, ay, tx, ay - 96, { color: withAlpha(a, 0.6), lw: 2 });
  D.line(ctx, ax, ay, tx, ay + 96, { color: withAlpha(a, 0.6), lw: 2 });
  D.line(ctx, ax, ay, tx + 30, ay, { color: 'rgba(255,255,255,0.2)', lw: 1.4, dash: [4, 5] });
  drawEllipse(ctx, tx, ay, 24, 96, 0, { stroke: C.amber, fill: withAlpha(C.amber, 0.16), lw: 2.8 });
  D.glowDot(ctx, ax, ay, 7, a, 16, 1);
  D.glowDot(ctx, tx, ay, 5.5, C.white, 12, 1);
  D.text(ctx, `R_kalan = ${rKm.toFixed(1)} km`, (ax + tx) / 2, ay + 128, { size: 15, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, '3σ = ±300 m', tx, ay - 110, { size: 13, family: 'mono', weight: 700, color: C.amber, align: 'center' });
  D.tag(ctx, 440, 684, 'σ_açı (rad) ≈ σ_çapraz / R_kalan   ·   × 57,3 → derece', { color: C.white, bg: 'rgba(255,255,255,0.08)', border: withAlpha(b, 0.35), size: 12, align: 'center' });

  // Geçiş oku
  D.arrow(ctx, 816, 462, 878, 462, { color: a, lw: 3.4, head: 12 });

  // Sağ: Odak düzlemi (Yanca ° vs Yükseliş °)
  D.panel(ctx, 896, 182, 624, 560, { fill: C.card, stroke: withAlpha(a, 0.35), r: 22 });
  D.text(ctx, 'ODAK DÜZLEMİ (YANCA ° × YÜKSELİŞ °)', 930, 222, { size: 12.5, family: 'mono', weight: 600, color: a });

  const fx = 1208, fy = 456, pxPerDeg = 52;
  // Izgara çemberleri (1°, 2°, 3°)
  [1, 2, 3].forEach((deg) => {
    D.circle(ctx, fx, fy, deg * pxPerDeg, { stroke: 'rgba(255,255,255,0.12)', lw: 1.2, dash: [4, 5] });
    D.text(ctx, `${deg}°`, fx + deg * pxPerDeg + 6, fy - 4, { size: 10.5, family: 'mono', color: C.dim });
  });
  D.line(ctx, fx - 180, fy, fx + 180, fy, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
  D.line(ctx, fx, fy - 180, fx, fy + 180, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });

  // Dinamik 1σ ve 3σ açısal elips
  const r3 = Math.min(185, s3Deg * pxPerDeg);
  const col = s3Deg <= 2.5 ? C.mint : C.rose;
  drawEllipse(ctx, fx, fy, r3, r3 * 0.78, 0.15, { stroke: col, fill: withAlpha(col, 0.18), lw: 3, glow: 14 });
  drawEllipse(ctx, fx, fy, r3 / 3, (r3 / 3) * 0.78, 0.15, { stroke: b, lw: 1.8, dash: [4, 4] });
  D.glowDot(ctx, fx, fy, 4.5, C.white, 12, 1);

  D.tag(ctx, fx, 684, `1σ = ${sigDeg.toFixed(2)}°   ·   3σ KONİ YARIÇAPI = ${s3Deg.toFixed(2)}°`, { color: '#07101a', bg: col, size: 13, weight: 700, align: 'center' });
}

// SAHNE 3 — Görüş Alanı (FOV) ve Kilitlenme Marjı
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Görüş Alanı (FOV) ve Kilitlenme Marjı', 'Kilitlenme marjı = θ_FOV,yarı − 3σ_açı. Marj pozitifse ilk bakışta kilit olasılığı %99’a yaklaşır.');

  const cases = [
    { ttl: 'POZİTİF MARJ (+0,49°)', fov: 2.5, s3: 2.01, plock: '%99,90', col: C.mint, sub: '3σ elipsi FOV içine rahatça sığar' },
    { ttl: 'SINIRDA MARJ (0,00°)', fov: 2.5, s3: 2.50, plock: '%98,89', col: C.amber, sub: '2B dairesel 3σ = 1 − e^(−4,5)' },
    { ttl: 'NEGATİF MARJ (−1,10°)', fov: 2.5, s3: 3.60, plock: '%88,6', col: C.rose, sub: 'Elips taşar → arama/kaçırma riski!' },
  ];
  const sc = 36;
  cases.forEach((cs, i) => {
    const gx = 80 + i * 492, gy = 186, gw = 456, gh = 556;
    const al = ep(u, 0.05 + i * 0.14, 0.25 + i * 0.14);
    D.panel(ctx, gx, gy, gw, gh, { fill: C.card, stroke: withAlpha(cs.col, 0.42), r: 22, alpha: 0.35 + 0.65 * al });
    D.tag(ctx, gx + gw / 2, gy + 36, cs.ttl, { color: '#07101a', bg: cs.col, size: 12, weight: 700, align: 'center' });

    const cx = gx + gw / 2, cy = gy + 224;
    // FOV çemberi (2.5°)
    D.circle(ctx, cx, cy, cs.fov * sc, { fill: 'rgba(56,189,248,0.06)', stroke: b, lw: 2.6, dash: [7, 5] });
    D.text(ctx, 'FOV (±2,5°)', cx, cy - cs.fov * sc - 12, { size: 11.5, family: 'mono', weight: 700, color: b, align: 'center' });

    // 3σ elipsi (hafif nabız)
    const pulse = reduced ? 1 : 0.97 + 0.03 * Math.sin(t * 2.4 + i);
    drawEllipse(ctx, cx, cy, cs.s3 * sc * pulse, cs.s3 * sc * 0.82 * pulse, 0.2, {
      stroke: cs.col, fill: withAlpha(cs.col, 0.18), lw: 2.8, glow: 12,
    });
    D.glowDot(ctx, cx, cy, 4.5, C.white, 12, 1);

    D.text(ctx, `P_lock = ${cs.plock}`, cx, gy + 448, { size: 32, family: 'display', weight: 700, color: cs.col, align: 'center' });
    D.text(ctx, `3σ = ${cs.s3.toFixed(2)}°  vs  FOV = ${cs.fov.toFixed(1)}°`, cx, gy + 482, { size: 13, family: 'mono', color: C.white, align: 'center' });
    D.text(ctx, cs.sub, cx, gy + 518, { size: 12.5, family: 'body', color: C.soft, align: 'center' });
  });
}

// SAHNE 4 — Erken Açma vs. Geç Açma Ödünleşimi
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Erken Açma mı, Geç Açma mı?', 'Uzakta açısal hata küçük ama SNR düşer (1/R⁴); yakında SNR yüksek ama açısal 3σ elipsi FOV’u aşabilir!');

  D.panel(ctx, 80, 182, 1020, 560, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  D.text(ctx, 'DEVİR-TESLİM MESAFESİ (R_kalan) — İKİ KARŞIT SINIRIN KESİŞİM PENCERESİ', 114, 222, { size: 12.2, family: 'mono', weight: 600, color: a });

  const gx = 154, gy = 264, gw = 885, gh = 380;
  // Optimal açma penceresi (7–13 km)
  const xOpt0 = gx + ((7 - 2) / 18) * gw, xOpt1 = gx + ((13 - 2) / 18) * gw;
  D.panel(ctx, xOpt0, gy + 6, xOpt1 - xOpt0, gh - 6, { fill: withAlpha(C.mint, 0.11), stroke: withAlpha(C.mint, 0.45), dash: [5, 5], r: 8 });
  D.tag(ctx, (xOpt0 + xOpt1) / 2, gy + 28, 'İDEAL AÇMA PENCERESİ (7–13 km)', { color: '#07101a', bg: C.mint, size: 11, weight: 700, align: 'center' });

  D.axes(ctx, gx, gy, gw, gh, {
    xLabel: 'KALAN MENZİL R_kalan (km)', yLabel: 'OLASILIK', gridX: 5, gridY: 4,
    xTicks: [{ p: 0, l: '2' }, { p: 0.22, l: '6' }, { p: 0.44, l: '10' }, { p: 0.67, l: '14' }, { p: 1, l: '20 km' }],
    yTicks: [{ p: 0.25, l: '%25' }, { p: 0.5, l: '%50' }, { p: 0.75, l: '%75' }, { p: 1, l: '%100' }],
  });

  const xs = [], yFov = [], ySnr = [], yTot = [];
  for (let i = 0; i <= 90; i++) {
    const r = lerp(2, 20, i / 90);
    const sigDeg = (110 / (r * 1000)) * (180 / Math.PI);
    const pFov = 1 - Math.exp(-(2.5 * 2.5) / (2 * sigDeg * sigDeg));
    const pSnr = 1 / (1 + Math.exp((r - 15.2) / 1.15)); // 1/R^4 tespit sınırı
    xs.push(r); yFov.push(pFov); ySnr.push(pSnr); yTot.push(pFov * pSnr);
  }
  const lc = D.lineChart(ctx, gx, gy, gw, gh, xs, yFov, { xMin: 2, xMax: 20, yMin: 0, yMax: 1.05, color: b, lw: 2.6, dash: [5, 4] });
  D.lineChart(ctx, gx, gy, gw, gh, xs, ySnr, { xMin: 2, xMax: 20, yMin: 0, yMax: 1.05, color: C.amber, lw: 2.6, dash: [5, 4] });
  D.lineChart(ctx, gx, gy, gw, gh, xs, yTot, { xMin: 2, xMax: 20, yMin: 0, yMax: 1.05, color: C.mint, lw: 3.6, glow: 14 });

  const curR = reduced ? 10 : lerp(3, 18.5, 0.5 + 0.5 * Math.sin(t * 0.55));
  const cSig = (110 / (curR * 1000)) * (180 / Math.PI);
  const cPFov = 1 - Math.exp(-(2.5 * 2.5) / (2 * cSig * cSig));
  const cPSnr = 1 / (1 + Math.exp((curR - 15.2) / 1.15));
  const cPTot = cPFov * cPSnr;
  D.line(ctx, lc.px(curR), gy, lc.px(curR), gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.5, dash: [3, 4] });
  D.glowDot(ctx, lc.px(curR), lc.py(cPTot), 7, C.mint, 18, 1);

  D.tag(ctx, 160, 692, '-- P_FOV (geometri: uzakta yüksek)', { color: b, bg: withAlpha(b, 0.14), size: 11.2 });
  D.tag(ctx, 470, 692, '-- P_det (SNR: yakında yüksek)', { color: C.amber, bg: withAlpha(C.amber, 0.14), size: 11.2 });
  D.tag(ctx, 760, 692, '— P_lock = P_FOV · P_det', { color: C.mint, bg: withAlpha(C.mint, 0.14), size: 11.2 });

  metricCard(ctx, 1130, 182, 390, 170, 'ÇOK GEÇ AÇMA (< 5 km)', 'FOV Taşması!', 'Açısal 3σ elipsi görüş alanından taşar', C.rose, 1);
  metricCard(ctx, 1130, 376, 390, 170, 'ÇOK ERKEN AÇMA (> 16 km)', 'SNR Yetersiz!', '1/R⁴ kaybı nedeniyle yankı eşiği aşamaz', C.amber, 1);
  metricCard(ctx, 1130, 570, 390, 172, `CANLI R = ${curR.toFixed(1)} km`, `P_lock = %${(cPTot * 100).toFixed(1)}`, `P_FOV=%${(cPFov * 100).toFixed(0)} · P_det=%${(cPSnr * 100).toFixed(0)}`, C.mint, 1);
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
