// Bölüm 10 — GNSS ve Konumlama (4 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// 4x4 matris tersi (Gauss-Jordan)
function inv4(M) {
  const n = 4;
  const A = M.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
    [A[c], A[piv]] = [A[piv], A[c]];
    const d = A[c][c] || 1e-12;
    for (let k = 0; k < 2 * n; k++) A[c][k] /= d;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = A[r][c];
      for (let k = 0; k < 2 * n; k++) A[r][k] -= f * A[c][k];
    }
  }
  return A.map((r) => r.slice(n));
}
function computeDOP(sats) {
  const GtG = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
  sats.forEach((s) => {
    const az = s.az * Math.PI / 180, el = s.el * Math.PI / 180;
    const e = Math.cos(el) * Math.sin(az), n = Math.cos(el) * Math.cos(az), up = Math.sin(el);
    const row = [-e, -n, -up, 1];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) GtG[i][j] += row[i] * row[j];
  });
  const Q = inv4(GtG);
  const tr = Q[0][0] + Q[1][1] + Q[2][2] + Q[3][3];
  return {
    GDOP: Math.sqrt(Math.max(0, tr)), PDOP: Math.sqrt(Math.max(0, Q[0][0] + Q[1][1] + Q[2][2])),
    HDOP: Math.sqrt(Math.max(0, Q[0][0] + Q[1][1])), VDOP: Math.sqrt(Math.max(0, Q[2][2])), TDOP: Math.sqrt(Math.max(0, Q[3][3])),
  };
}
const GOOD_SATS = [{ az: 40, el: 15 }, { az: 130, el: 45 }, { az: 220, el: 15 }, { az: 310, el: 55 }];
const BAD_SATS = [{ az: 170, el: 16 }, { az: 184, el: 21 }, { az: 198, el: 15 }, { az: 212, el: 19 }];

function skyplot(ctx, cx, cy, R, sats, col, t) {
  D.circle(ctx, cx, cy, R, { fill: 'rgba(4,8,16,0.6)', stroke: 'rgba(255,255,255,0.18)', lw: 1.4 });
  [30, 60].forEach((el) => D.circle(ctx, cx, cy, ((90 - el) / 90) * R, { stroke: 'rgba(255,255,255,0.1)', lw: 1 }));
  D.line(ctx, cx - R, cy, cx + R, cy, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.line(ctx, cx, cy - R, cx, cy + R, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, 'K', cx, cy - R - 8, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  D.text(ctx, 'G', cx + R + 10, cy + 4, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  sats.forEach((s, i) => {
    const az = (s.az + 4 * Math.sin(t * 0.35 + i)) * Math.PI / 180;
    const el = s.el;
    const r = ((90 - el) / 90) * R;
    const x = cx + Math.sin(az) * r, y = cy - Math.cos(az) * r;
    D.line(ctx, cx, cy, x, y, { color: withAlpha(col, 0.22), lw: 1.1, dash: [3, 4] });
    D.glowDot(ctx, x, y, 4.6, col, 12, 0.95);
    D.text(ctx, `S${i + 1}`, x + 9, y - 6, { size: 9.4, family: 'mono', weight: 600, color: col });
  });
  D.glowDot(ctx, cx, cy, 3.4, '#fff', 10, 0.9);
}

// --- s1 Trilaterasyon --------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Trilaterasyon: Dört Küre, Tek Nokta', 'Her uydu bir sözde menzil ölçer; dört bilinmeyen (x, y, z, δt) dört denklemle çözülür.');
  // Sol: 2B kesişim diyagramı
  const L = { x: 70, y: 186, w: 760, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'SÖZDE MENZİL KESİŞİMİ (ŞEMATİK 2B GÖSTERİM)', L.x + 24, L.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.0 });
  const rx = 430, ry = 470;
  const sats = [
    { x: 190, y: 292, c: '#5ad7e8', l: 'S1', rho: '20 812 km' },
    { x: 650, y: 280, c: '#8fb4ff', l: 'S2', rho: '22 065 km' },
    { x: 612, y: 640, c: '#6ee7a8', l: 'S3', rho: '23 401 km' },
    { x: 206, y: 636, c: '#f6b64e', l: 'S4', rho: '21 377 km' },
  ];
  // Yalnızca sol panele kırp (menzil çemberleri panellerin üstüne taşmasın)
  ctx.save();
  D.roundRect(ctx, L.x, L.y, L.w, L.h, 20); ctx.clip();
  sats.forEach((s, i) => {
    const dist = Math.hypot(s.x - rx, s.y - ry);
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.3);
    D.circle(ctx, s.x, s.y, dist + pulse * 2.5, { stroke: withAlpha(s.c, 0.34), lw: 1.8 });
    D.circle(ctx, s.x, s.y, dist, { stroke: withAlpha(s.c, 0.62), lw: 1.8, dash: [6, 5] });
    O_sat(ctx, s.x, s.y, s.c, t + i);
    D.tag(ctx, s.x, s.y - 36, `${s.l} · ${s.rho}`, { color: '#07101a', bg: s.c, size: 9.6, weight: 700, upper: false, align: 'center' });
  });
  ctx.restore();
  // Alıcı
  const lockPulse = 0.5 + 0.5 * Math.sin(t * 4);
  D.circle(ctx, rx, ry, 10 + lockPulse * 4, { stroke: withAlpha('#fff', 0.4 * (1 - lockPulse)), lw: 1.6 });
  D.glowDot(ctx, rx, ry, 6, '#fff', 16, 1);
  D.tag(ctx, rx + 18, ry + 34, 'ALICI · (x, y, z, δt)', { color: '#07101a', bg: '#fff', size: 10.2, weight: 700, upper: false });
  // Yay dalgaları alıcıdan
  for (let i = 0; i < 3; i++) { const ph = mod(t * 0.6 + i / 3, 1); D.circle(ctx, rx, ry, 14 + ph * 34, { stroke: withAlpha(b, (1 - ph) * 0.3), lw: 1.3 }); }
  D.panel(ctx, L.x + 16, L.y + 484, L.w - 32, 50, { fill: 'rgba(5,10,20,0.92)', stroke: 'rgba(255,255,255,0.05)', r: 12 });
  D.text(ctx, 'Üç küre iki noktada kesişir; dördüncü uydu saat sapmasını çözer ve belirsizliği eler.', L.x + 24, L.y + 506, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  D.text(ctx, 'Gerçek çözüm 3B konum + ortak saat hatasıdır (en az 4 uydu).', L.x + 24, L.y + 528, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.52)' });

  // Sağ panel: denklemler ve okumalar
  const P = { x: 860, y: 178, w: 680, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'SÖZDE MENZİL DENKLEMİ', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'ρᵢ = ‖ rᵢ − r ‖ + c · δt + εᵢ', P.x + 26, P.y + 80, { size: 27, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
  D.text(ctx, 'bilinmeyenler: x, y, z ve δt  (4 bilinmeyen → ≥ 4 uydu)', P.x + 26, P.y + 114, { size: 12.4, family: 'mono', color: b });
  // Okuma tablosu
  const rows = [
    ['S1', '20 812 km', '20 812,4 km', '−0,2 km'],
    ['S2', '22 065 km', '22 065,0 km', '−0,1 km'],
    ['S3', '23 401 km', '23 400,9 km', '−0,1 km'],
    ['S4', '21 377 km', '21 377,3 km', '+0,2 km'],
  ];
  D.panel(ctx, P.x + 24, P.y + 136, P.w - 48, 8, { fill: 'rgba(255,255,255,0.06)', r: 4 });
  const hy = P.y + 152;
  ['UYDU', 'GEOMETRİK', 'ÖLÇÜLEN ρ', 'ARTIK'].forEach((h, i) => D.text(ctx, h, P.x + 40 + i * 150, hy, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.5 }));
  rows.forEach((r, i) => {
    const yy = hy + 26 + i * 36;
    D.panel(ctx, P.x + 24, yy - 18, P.w - 48, 30, { fill: i % 2 ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.035)', r: 7 });
    r.forEach((c, k) => D.text(ctx, c, P.x + 40 + k * 150, yy + 2, { size: 11.4, family: 'mono', weight: k === 0 ? 700 : 500, color: k === 0 ? b : k === 3 ? (c.startsWith('+') ? '#ffb18c' : '#8fd3ff') : 'rgba(228,240,253,0.85)' }));
  });
  // Çözüm kutusu
  D.panel(ctx, P.x + 24, P.y + 336, P.w - 48, 116, { fill: 'rgba(110,231,168,0.07)', stroke: 'rgba(110,231,168,0.28)', r: 14 });
  D.text(ctx, 'ÇÖZÜM (GAUSS–NEWTON, 6 YİNELEME)', P.x + 42, P.y + 364, { size: 10, family: 'mono', weight: 600, color: '#6ee7a8', ls: 0.7 });
  D.text(ctx, 'r = (4 451 234, 2 421 887, 4 320 710) m', P.x + 42, P.y + 396, { size: 15.5, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, 'c·δt = +299,8 m  →  δt = +1,00 µs  (saat sapması)', P.x + 42, P.y + 426, { size: 12.2, family: 'mono', color: b });
  // Bilgi kartları
  const notes = [
    ['Neden 3 yetmez?', 'Üç menzil + bilinmeyen saat = 4 bilinmeyen; çözüm belirsiz kalır.'],
    ['Neden 4+?', '4. uydu saat sapmasını çözer; fazla uydular en küçük karelerle doğruluğu artırır.'],
  ];
  notes.forEach((n, i) => {
    const xx = P.x + 24 + i * 320, yy = P.y + 468;
    D.panel(ctx, xx, yy, 300, 72, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, n[0], xx + 14, yy + 24, { size: 11, family: 'mono', weight: 700, color: i === 0 ? '#f6b64e' : b });
    D.paragraph(ctx, n[1], xx + 14, yy + 44, 272, { size: 10.2, weight: 500, color: 'rgba(212,226,246,0.7)', lh: 1.35, maxLines: 2 });
  });
}
// mini uydu ikonu (bağımlılık yaratmadan)
function O_sat(ctx, x, y, col, t) {
  ctx.save();
  ctx.translate(x, y);
  D.roundRect(ctx, -14, -10, 28, 20, 5); ctx.fillStyle = 'rgba(12,24,44,0.95)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.stroke();
  D.roundRect(ctx, -34, -7, 18, 14, 3); ctx.fillStyle = withAlpha(col, 0.3); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.7); ctx.lineWidth = 1.2; ctx.stroke();
  D.roundRect(ctx, 16, -7, 18, 14, 3); ctx.fillStyle = withAlpha(col, 0.3); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.7); ctx.lineWidth = 1.2; ctx.stroke();
  D.glowDot(ctx, 0, 0, 3, '#fff', 8, 0.8);
  ctx.restore();
}

// --- s2 Kod ve taşıyıcı ------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kod ve Taşıyıcı: Zamanı Ölçmek', 'C/A kodu bir çipi 293 m, taşıyıcı fazı 19 cm dalga boyuyla ölçer: kaba koddan milimetrik faza.');
  // Sol üst: korelasyon
  const T = { x: 70, y: 186, w: 750, h: 252 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'C/A KODU: KORELASYON TEPESİ', T.x + 24, T.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const gx = T.x + 50, gy = T.y + 92, gw = T.w - 84, gh = 106;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  D.line(ctx, gx + gw / 2, gy, gx + gw / 2, gy + gh, { color: 'rgba(255,255,255,0.1)', lw: 1, dash: [3, 4] });
  const shift = 0.35 * Math.sin(t * 0.9) + 0.16 * Math.sin(t * 2.1);
  D.plot(ctx, (uu) => {
    const d = (uu - 0.5 - shift) * 14;
    return -(Math.max(0, 1 - Math.abs(d)) * 0.95 + 0.05 * Math.sin(uu * 60));
  }, { x: gx, y: gy + gh, w: gw, amp: gh, color: b, lw: 2.8, samples: 220, glow: 10 });
  D.glowDot(ctx, gx + (0.5 + shift) * gw, gy + gh - gh * 0.95, 4.4, '#fff', 10, 0.9);
  D.text(ctx, '-1 çip', gx, gy + gh + 22, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  D.text(ctx, '0 (kilit)', gx + gw / 2, gy + gh + 22, { size: 9.6, family: 'mono', weight: 600, color: '#6ee7a8', align: 'center' });
  D.text(ctx, '+1 çip', gx + gw, gy + gh + 22, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  D.text(ctx, 'yerel kod kaydırması', gx + gw / 2, gy + 14, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });

  // Sol alt: taşıyıcı faz
  const B = { x: 70, y: 456, w: 750, h: 264 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'L1 TAŞIYICI: FAZ ÖLÇÜMÜ (λ ≈ 19,0 cm)', B.x + 24, B.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const wx = B.x + 40, ww = B.w - 80, wy1 = B.y + 96, wy2 = B.y + 166;
  D.plot(ctx, (uu) => Math.sin(uu * TAU * 6 - t * 2.2), { x: wx, y: wy1, w: ww, amp: 28, color: b, lw: 2.2, samples: 200 });
  D.text(ctx, 'uydu taşıyıcısı', wx, wy1 - 36, { size: 9.6, family: 'mono', color: b });
  const phaseErr = 0.5 + 0.5 * Math.sin(t * 0.8);
  D.plot(ctx, (uu) => Math.sin(uu * TAU * 6 - t * 2.2 + phaseErr * 0.24), { x: wx, y: wy2, w: ww, amp: 28, color: '#f6b64e', lw: 2.2, samples: 200, dash: [6, 4] });
  D.text(ctx, 'alıcı yerel kopyası (küçük faz farkı)', wx, wy2 - 36, { size: 9.6, family: 'mono', color: '#f6b64e' });
  // Faz farkı ölçüsü
  D.line(ctx, wx + ww * 0.72, wy1 - 30, wx + ww * 0.72, wy2 + 34, { color: 'rgba(255,255,255,0.25)', lw: 1, dash: [3, 4] });
  D.tag(ctx, wx + ww * 0.72 + 12, wy2 + 40, `Δφ = ${(phaseErr * 6.3).toFixed(1)}° → mm hassasiyet`, { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: withAlpha(a, 0.36), size: 10.2, upper: false });
  D.text(ctx, 'taşıyıcı fazda tam sayı dalga belirsizliği (ambiguity) RTK ile çözülür', B.x + 24, B.y + 236, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.6)' });

  // Sağ panel: sayısal kartlar
  const P = { x: 850, y: 178, w: 690, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'GPS L1 SİNYAL PARAMETRELERİ', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'f_L1 = 1 575,42 MHz', P.x + 26, P.y + 76, { size: 26, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
  const rows = [
    ['Taşıyıcı dalga boyu λ = c/f', '0,1903 m ≈ 19,0 cm'],
    ['C/A çip hızı', '1,023 Mchip/s'],
    ['Çip süresi', '977,5 ns'],
    ['Çip uzunluğu c·T_chip', '293,1 m'],
    ['Kod ölçüm gürültüsü (≈1/100 çip)', '≈ 3 m'],
    ['Taşıyıcı faz gürültüsü (≈1/100 λ)', '≈ 2 mm'],
  ];
  rows.forEach((r, i) => {
    const yy = P.y + 100 + i * 46;
    D.panel(ctx, P.x + 24, yy, P.w - 48, 38, { fill: i >= 4 ? 'rgba(90,215,232,0.05)' : 'rgba(255,255,255,0.028)', stroke: i >= 4 ? withAlpha(b, 0.2) : 'rgba(255,255,255,0.06)', r: 9 });
    D.text(ctx, r[0], P.x + 40, yy + 24, { size: 11.6, family: 'mono', color: 'rgba(212,226,246,0.68)' });
    D.text(ctx, r[1], P.x + P.w - 40, yy + 24, { size: 12.8, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
  });
  // Doğruluk merdiveni
  D.text(ctx, 'DOĞRULUK: KOD → TAŞIYICI → RTK', P.x + 26, P.y + 402, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.7 });
  const acc = [
    { l: 'Standart kod (C/A)', v: 3, c: '#8fb4ff' },
    { l: 'Taşıyıcı faz (PPP)', v: 0.1, c: '#5ad7e8' },
    { l: 'RTK (ambiguity çözülü)', v: 0.02, c: '#6ee7a8' },
  ];
  acc.forEach((ac, i) => {
    const yy = P.y + 424 + i * 42;
    D.text(ctx, ac.l, P.x + 26, yy + 18, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.86)' });
    const w = 260 * clamp((Math.log10(4) - Math.log10(ac.v)) / 3, 0.05, 1);
    D.roundRect(ctx, P.x + 290, yy + 4, w, 16, 8); ctx.fillStyle = withAlpha(ac.c, 0.8); ctx.fill();
    D.text(ctx, ac.v >= 1 ? `≈ ${ac.v} m` : `≈ ${(ac.v * 100).toFixed(0)} cm`, P.x + P.w - 26, yy + 18, { size: 12, family: 'mono', weight: 600, color: ac.c, align: 'right' });
  });
  D.text(ctx, 'Kod ilk kilidi sağlar; taşıyıcı faz sonradan milimetre mertebesine indirir.', P.x + 26, P.y + 552, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
}

// --- s3 Geometri ve DOP ------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yörünge Geometrisi ve DOP', 'Aynı ölçüm gürültüsü iyi geometride küçük, kümelenmiş uydularda devasa hataya dönüşür.');
  const dopGood = computeDOP(GOOD_SATS.map((s, i) => ({ az: s.az + 4 * Math.sin(t * 0.35 + i), el: s.el })));
  const dopBad = computeDOP(BAD_SATS.map((s, i) => ({ az: s.az + 4 * Math.sin(t * 0.35 + i), el: s.el })));
  // Sol panel: iki gökyüzü grafiği
  const L = { x: 70, y: 186, w: 760, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'İYİ vs KÖTÜ UYDU GEOMETRİSİ (GÖKYÜZÜ)', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  D.text(ctx, 'İYİ GEOMETRİ · ufka yayılmış', L.x + 190, L.y + 60, { size: 11.2, family: 'mono', weight: 600, color: '#6ee7a8', align: 'center' });
  skyplot(ctx, L.x + 190, L.y + 224, 122, GOOD_SATS, '#6ee7a8', t);
  D.text(ctx, 'KÖTÜ GEOMETRİ · güneyde kümelenmiş', L.x + 566, L.y + 60, { size: 11.2, family: 'mono', weight: 600, color: '#ff9b6a', align: 'center' });
  skyplot(ctx, L.x + 566, L.y + 224, 122, BAD_SATS, '#ff9b6a', t);
  // DOP kutuları
  const box = (x, y, title, d, col) => {
    D.panel(ctx, x, y, 320, 172, { fill: D.mix('#0a1222', col, 0.08), stroke: withAlpha(col, 0.32), r: 14 });
    D.text(ctx, title, x + 18, y + 28, { size: 10.6, family: 'mono', weight: 700, color: col, ls: 0.8 });
    const items = [['GDOP', d.GDOP], ['PDOP', d.PDOP], ['HDOP', d.HDOP], ['VDOP', d.VDOP]];
    items.forEach((it, i) => {
      const yy = y + 58 + i * 26;
      D.text(ctx, it[0], x + 18, yy, { size: 10.8, family: 'mono', color: 'rgba(212,226,246,0.68)' });
      D.roundRect(ctx, x + 74, yy - 10, 160, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, x + 74, yy - 10, 160 * clamp(it[1] / 16, 0.03, 1), 8, 4); ctx.fillStyle = withAlpha(col, 0.82); ctx.fill();
      D.text(ctx, it[1].toFixed(1), x + 302, yy, { size: 11.6, family: 'mono', weight: 700, color: col, align: 'right' });
    });
  };
  box(L.x + 26, L.y + 356, 'İYİ GEOMETRİ · 5 m gürültü', dopGood, '#6ee7a8');
  box(L.x + 412, L.y + 356, 'KÖTÜ GEOMETRİ · 5 m gürültü', dopBad, '#ff9b6a');
  D.text(ctx, 'DOP birimsiz katsayıdır: σ_konum ≈ DOP × σ_ölçüm', L.x + 24, L.y + 548 - 2, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ panel: hata elipsi ve formül
  const P = { x: 860, y: 178, w: 680, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'GEOMETRİ MATRİSİ VE HATA BÜYÜMESİ', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'G = [ −ûᵢᵀ   1 ] ,  Q = (GᵀG)⁻¹', P.x + 26, P.y + 78, { size: 22, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.3 });
  D.text(ctx, 'GDOP = √tr(Q) · PDOP = √(Qxx+Qyy+Qzz) · VDOP = √Qzz', P.x + 26, P.y + 112, { size: 11, family: 'mono', color: b });
  // Hata dağılımı görseli (iyi vs kötü)
  const gx = P.x + 40, gy = P.y + 148, gw = P.w - 80, gh = 240;
  D.panel(ctx, gx, gy, gw, gh, { fill: 'rgba(4,8,16,0.55)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  const cx = gx + gw / 2, cy = gy + gh / 2;
  D.line(ctx, gx + 20, cy, gx + gw - 20, cy, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  D.line(ctx, cx, gy + 16, cx, gy + gh - 16, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  D.text(ctx, 'KONUM HATASI (5 m ölçüm gürültüsü)', gx + 14, gy + 22, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.6 });
  // iyi: küçük elips; kötü: büyük dikey elips (kırpılacak kadar büyük olabilir, sınırla)
  const scaleGood = 5 * dopGood.PDOP; // metre ~ yarıçap
  const scaleBad = 5 * dopBad.PDOP;
  const drawEllipse = (col, rx, ry, label, row) => {
    const maxR = Math.min(rx, gw * 0.42), maxRy = Math.min(ry, gh * 0.44);
    ctx.save();
    ctx.strokeStyle = withAlpha(col, 0.75); ctx.fillStyle = withAlpha(col, 0.1); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx + row * gw * 0.24, cy, maxR, maxRy, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 12; i++) {
      const ph = mod(t * 0.25 + i / 12, 1);
      const ang = i * 2.4;
      D.circle(ctx, cx + row * gw * 0.24 + Math.cos(ang) * maxR * ph * 0.85, cy + Math.sin(ang) * maxRy * ph * 0.85, 2.2, { fill: col, alpha: 0.7 * (1 - ph * 0.5) });
    }
    D.text(ctx, label, cx + row * gw * 0.24, cy + gh / 2 - 12, { size: 10, family: 'mono', weight: 600, color: col, align: 'center' });
  };
  drawEllipse('#6ee7a8', scaleGood * 0.35, scaleGood * 0.5, `İyi: ±${scaleGood.toFixed(1)} m`, -1);
  drawEllipse('#ff9b6a', Math.min(gw * 0.2, scaleBad * 0.05), Math.min(gh * 0.38, scaleBad * 0.05), `Kötü: ±${scaleBad.toFixed(0)} m (ölçek dışı)`, 1);
  // Kartlar
  const cards = [
    ['İYİ GDOP', dopGood.GDOP.toFixed(1), 'dört yöne yayılmış uydular', '#6ee7a8'],
    ['KÖTÜ GDOP', dopBad.GDOP.toFixed(1), 'kümelenme → zayıf dikey', '#ff9b6a'],
    ['5 m ölçümle yatay hata', `≈ ${(5 * dopGood.HDOP).toFixed(0)} m vs ${(5 * dopBad.HDOP).toFixed(0)} m`, 'DOP × gürültü', b],
  ];
  cards.forEach((c, i) => {
    const xx = P.x + 26 + i * 214, yy = P.y + 412;
    D.panel(ctx, xx, yy, 202, 86, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(c[3], 0.24), r: 12 });
    D.text(ctx, c[0], xx + 14, yy + 22, { size: 9.2, family: 'mono', weight: 600, color: c[3], ls: 0.4 });
    D.text(ctx, c[1], xx + 14, yy + 50, { size: 19, family: 'display', weight: 600, color: '#f5f9fe', ls: -0.3 });
    D.text(ctx, c[2], xx + 14, yy + 70, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.56)' });
  });
  D.text(ctx, 'GPS: 6 yörünge düzlemi, 55° eğim, 20 200 km irtifa, 24+ uydu → sürekli iyi DOP', P.x + 26, P.y + 538, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
}

// --- s4 Hata kaynakları ------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Hata Kaynakları: İyonosferden Çoklu Yola', 'Tek frekans kod ~6 m; SBAS metre altına, RTK taşıyıcı fazla santimetreye indirir.');
  // Sol: hata bütçesi
  const L = { x: 70, y: 186, w: 760, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'HATA BÜTÇESİ · TEK FREKANS KOD (1σ, metre)', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const errs = [
    { l: 'İyonosferik gecikme (∝ 1/f²)', v: 5.0, c: '#5ad7e8' },
    { l: 'Troposferik gecikme', v: 2.4, c: '#8fb4ff' },
    { l: 'Çoklu yol (yansımalar)', v: 2.0, c: '#f6b64e' },
    { l: 'Uydu saati + yörünge', v: 1.5, c: '#a78bfa' },
    { l: 'Alıcı gürültüsü', v: 0.5, c: '#6ee7a8' },
  ];
  const rss = Math.sqrt(errs.reduce((s, e) => s + e.v * e.v, 0));
  const bx = L.x + 280, bw = 290;
  errs.forEach((e, i) => {
    const yy = L.y + 74 + i * 54;
    D.text(ctx, e.l, L.x + 28, yy + 18, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.86)' });
    D.roundRect(ctx, bx, yy, bw, 22, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const pulse = 0.97 + 0.03 * Math.sin(t * 2 + i);
    D.roundRect(ctx, bx, yy, bw * (e.v / 5.5) * pulse, 22, 7); ctx.fillStyle = withAlpha(e.c, 0.8); ctx.fill();
    D.text(ctx, `${e.v.toFixed(1)} m`, bx + bw + 14, yy + 16, { size: 12, family: 'mono', weight: 600, color: e.c });
  });
  // Toplam RSS
  const ty = L.y + 356;
  D.panel(ctx, L.x + 24, ty, L.w - 48, 86, { fill: D.mix('#0a1222', a, 0.1), stroke: withAlpha(a, 0.32), r: 14 });
  D.text(ctx, 'TOPLAM (RSS) = √(5,0² + 2,4² + 2,0² + 1,5² + 0,5²)', L.x + 42, ty + 30, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.84)' });
  D.text(ctx, `≈ ${rss.toFixed(1)} m  (düzeltmesiz tek frekans kod)`, L.x + 42, ty + 64, { size: 23, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.3 });
  // Çoklu yol görseli
  const my = L.y + 464;
  D.panel(ctx, L.x + 24, my, L.w - 48, 64, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.06)', r: 12 });
  D.text(ctx, 'İyonosfer: gündüz ve güneş etkinliğiyle artar; çift frekans (L1/L2/L5) 1/f² oranıyla büyük ölçüde giderir.', L.x + 40, my + 26, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.68)' });
  D.text(ctx, 'Çoklu yol: bina/zeminden yansıyan sinyal gecikmeli gelir; anten yeri ve ground plane azaltır.', L.x + 40, my + 46, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ panel: doğruluk merdiveni + düzeltme döngüsü
  const P = { x: 860, y: 178, w: 680, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'DÜZELTME MERDİVENİ · YATAY DOĞRULUK', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const tech = [
    { l: 'Standart kod (tek frekans)', v: 6.0, txt: '≈ 5–10 m', c: '#8fb4ff', note: 'Kod + yayımlanmış modeller' },
    { l: 'SBAS / EGNOS · DGPS', v: 1.0, txt: '≈ 1 m', c: '#5ad7e8', note: 'Bölgesel düzeltme yayını' },
    { l: 'PPP (hassas ürünler)', v: 0.1, txt: '≈ 10 cm', c: '#6ee7a8', note: 'Küresel yörünge/saat + faz' },
    { l: 'RTK (baz istasyonu)', v: 0.02, txt: '≈ 2 cm', c: '#f6b64e', note: 'Taşıyıcı faz + kısa baz' },
  ];
  tech.forEach((tc, i) => {
    const yy = P.y + 62 + i * 62;
    D.panel(ctx, P.x + 24, yy, P.w - 48, 52, { fill: i === 3 ? D.mix('#0a1222', tc.c, 0.1) : 'rgba(255,255,255,0.026)', stroke: withAlpha(tc.c, i === 3 ? 0.4 : 0.14), r: 11 });
    D.text(ctx, tc.l, P.x + 40, yy + 22, { size: 12.4, family: 'mono', weight: 600, color: 'rgba(236,244,253,0.9)' });
    D.text(ctx, tc.note, P.x + 40, yy + 41, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.52)' });
    const w = 190 * clamp((Math.log10(10) - Math.log10(tc.v)) / 3.2, 0.08, 1);
    D.roundRect(ctx, P.x + 336, yy + 20, w, 12, 6); ctx.fillStyle = withAlpha(tc.c, 0.82); ctx.fill();
    D.text(ctx, tc.txt, P.x + P.w - 40, yy + 31, { size: 13, family: 'mono', weight: 700, color: tc.c, align: 'right' });
  });
  // Canlı saçılım (düzeltme açıldıkça daralır)
  const cyc = mod(t / 8, 1);
  const spread = lerp(120, 14, ease.inOutCubic(clamp((cyc - 0.35) / 0.4, 0, 1)));
  const gx = P.x + 40, gy = P.y + 326, gw = P.w - 80, gh = 176;
  D.panel(ctx, gx, gy, gw, gh, { fill: 'rgba(4,8,16,0.55)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  D.text(ctx, cyc < 0.35 ? 'DÜZELTMESİZ: saçılım geniş' : cyc < 0.75 ? 'DÜZELTMELER UYGULANIYOR…' : 'SBAS/RTK: saçılım küçüldü', gx + 14, gy + 22, { size: 9.8, family: 'mono', weight: 600, color: cyc < 0.35 ? '#ffb18c' : cyc < 0.75 ? '#ffd166' : '#6ee7a8' });
  const ccx = gx + gw / 2, ccy = gy + gh / 2 + 8;
  D.circle(ctx, ccx, ccy, spread, { stroke: withAlpha(cyc < 0.35 ? '#ff9b6a' : cyc < 0.75 ? '#ffd166' : '#6ee7a8', 0.45), lw: 1.6, dash: [5, 5] });
  D.glowDot(ctx, ccx, ccy, 3.6, '#fff', 10, 0.9);
  for (let i = 0; i < 34; i++) {
    const ang = rand(i * 3.1) * TAU, rr = Math.sqrt(rand(i * 5.7)) * spread;
    const jx = Math.sin(t * 1.3 + i) * 4, jy = Math.cos(t * 1.1 + i * 2) * 4;
    D.circle(ctx, ccx + Math.cos(ang) * rr + jx, ccy + Math.sin(ang) * rr + jy, 2.2, { fill: '#8fd3ff', alpha: 0.7 });
  }
  D.text(ctx, 'Düzeltme verisi uydu tabanlı (SBAS) veya yerel baz istasyonundan (RTK) gelir.', P.x + 26, P.y + 538, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
