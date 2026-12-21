// Bölüm 05 — Uydu Haberleşmesi ve Link Bütçesi (5 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- s1 Link bütçesi şelalesi -----------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Link Bütçesi: Güç Nereye Gidiyor?', 'EIRP − FSPL + G/T + 228,6 = C/N₀: 10 dBW’luk sinyal −160 dBW’a düşse de duyulur.');
  // Sol: link sahnesi
  const L = { x: 70, y: 186, w: 730, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'LEO AŞAĞI YÖN LİNKİ · 12 GHz', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // Uydu
  const sx = 218, sy = 300;
  O.drawSat(ctx, sx, sy, 1.1, { color: a, color2: b, rot: -0.35, t });
  D.tag(ctx, sx, sy - 68, 'UYDU · EIRP 10 dBW', { color: '#07101a', bg: a, size: 10.8, weight: 700, upper: false });
  // Yer istasyonu
  const gx = 610, gy = 628;
  // Dünya yüzeyi eğrisi
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(400, 860, 420, 250, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.restore();
  O.drawDish(ctx, gx, gy, 1.5, { color: b, color2: a, rot: -0.8 });
  D.tag(ctx, gx - 6, gy + 62, 'YER İSTASYONU · G/T 8 dB/K', { color: '#06131c', bg: b, size: 10.6, weight: 700, upper: false });
  // Işın demeti
  const bez = (s) => { const m = 1 - s; return [m * m * (sx + 34) + 2 * m * s * 380 + s * s * (gx - 20), m * m * (sy + 20) + 2 * m * s * 380 + s * s * (gy - 40)]; };
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.32); ctx.lineWidth = 1.6; ctx.setLineDash([4, 7]);
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const p = bez(i / 40); if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
  ctx.stroke(); ctx.restore();
  for (let i = 0; i < 8; i++) {
    const s = mod(t * 0.34 + i / 8, 1), p = bez(s);
    D.glowDot(ctx, p[0], p[1], 3.4, i % 2 ? a : b, 12, Math.min(1, s * 8, (1 - s) * 8) * 0.9);
  }
  D.tag(ctx, 400, 428, 'd = 700 km eğik mesafe  ·  FSPL = 170,9 dB', { color: '#eaf2fc', bg: 'rgba(8,13,24,0.92)', border: 'rgba(255,255,255,0.18)', size: 11.2, align: 'center', upper: false });
  // Anten kazancı görseli
  D.text(ctx, 'P_t 10 dBW? → EIRP 10 dBW', L.x + 24, L.y + 88, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.68)' });
  D.text(ctx, 'f = 12 GHz · λ = 2,50 cm', L.x + 24, L.y + 110, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  D.text(ctx, 'R_s = 10 Msym/s · QPSK 3/4', L.x + 24, L.y + 132, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  // Sinyal seviyesi diyagramı
  D.panel(ctx, L.x + 24, L.y + 430, L.w - 48, 92, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'NEDEN DUYULUR?', L.x + 40, L.y + 456, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.9 });
  D.text(ctx, 'Güç milyarlarca kat azalır; ama alıcı gürültüsü de çok düşüktür ve sinyal dar bantta toplanır.', L.x + 40, L.y + 482, { size: 12.2, family: 'body', color: 'rgba(220,232,247,0.78)' });
  D.text(ctx, 'Alınan güç ≈ −160,9 dBW = 8×10⁻¹⁷ W mertebesinde.', L.x + 40, L.y + 504, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ panel: dB şelalesi
  const P = { x: 840, y: 178, w: 690, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'DESİBEL ŞELALESİ · LEO 12 GHz', P.x + 28, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const steps = [
    { l: 'EIRP', v: '+10,0 dBW', s: 'verici gücü + anten kazancı', c: '#f6b64e', w: 0.2 },
    { l: '− FSPL (700 km, 12 GHz)', v: '−170,9 dB', s: 'serbest uzay yol kaybı', c: '#ff9b6a', w: 0.9 },
    { l: '+ G/T (yer istasyonu)', v: '+8,0 dB/K', s: 'anten kazancı / gürültü sıcaklığı', c: b, w: 0.36 },
    { l: '− 10log k  (kB sabiti)', v: '+228,6', s: 'k = 1,38×10⁻²³ J/K', c: '#a78bfa', w: 0.72 },
  ];
  steps.forEach((st, i) => {
    const y = P.y + 58 + i * 84;
    D.panel(ctx, P.x + 24, y, P.w - 48, 72, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(st.c, 0.22), r: 13 });
    D.roundRect(ctx, P.x + 38, y + 14, 4, 44, 2); ctx.fillStyle = st.c; ctx.fill();
    D.text(ctx, st.l, P.x + 54, y + 29, { size: 12.6, family: 'mono', weight: 600, color: 'rgba(236,244,253,0.9)' });
    D.text(ctx, st.s, P.x + 54, y + 52, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    D.text(ctx, st.v, P.x + P.w - 38, y + 40, { size: 17, family: 'mono', weight: 700, color: st.c, align: 'right' });
    // mini bar
    D.roundRect(ctx, P.x + P.w - 190, y + 56, 136, 5, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, P.x + P.w - 190, y + 56, 136 * st.w * (0.94 + 0.06 * Math.sin(t * 2 + i)), 5, 2.5); ctx.fillStyle = withAlpha(st.c, 0.8); ctx.fill();
    if (i < steps.length - 1) D.arrow(ctx, P.x + P.w / 2, y + 74, P.x + P.w / 2, y + 82, { color: 'rgba(255,255,255,0.3)', lw: 1.6, head: 6 });
  });
  // Sonuç kartı
  const fy = P.y + 404;
  D.panel(ctx, P.x + 24, fy, P.w - 48, 104, { fill: D.mix('#0a1222', a, 0.14), stroke: withAlpha(a, 0.5), r: 16 });
  D.text(ctx, 'TAŞIYICI / GÜRÜLTÜ YOĞUNLUĞU', P.x + 44, fy + 28, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(212,226,246,0.62)', ls: 1 });
  D.text(ctx, 'C/N₀ = 75,7 dB-Hz', P.x + 44, fy + 74, { size: 34, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.6 });
  D.text(ctx, 'C/N = 75,7 − 70,8 = 4,9 dB', P.x + P.w - 44, fy + 56, { size: 15, family: 'mono', weight: 600, color: b, align: 'right' });
  D.text(ctx, 'QPSK 3/4 eşiği 4,0 dB → marj +0,9 dB', P.x + P.w - 44, fy + 82, { size: 11.6, family: 'mono', color: 'rgba(110,231,168,0.85)', align: 'right' });
  D.text(ctx, 'C/N = C/N₀ − 10log₁₀( R_s (1+α) )  →  Es/N₀ karşılaştırması', P.x + 28, P.y + 540, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.6)' });
}

// --- s2 Parabol anten --------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Parabol Anten: Kazanç, EIRP ve G/T', 'G = η(πD/λ)²: çap iki katına çıkınca kazanç 4 kat (+6 dB), hüzme yarıya iner.');
  // Sol: parabol kesiti ve ışınlar
  const L = { x: 70, y: 186, w: 750, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'PARABOL YANSITICI · ODAK GEOMETRİSİ', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const vx = L.x + 240, vy = L.y + 290, f = 48; // px odak uzaklığı
  // Parabol: x = vx + y²/(4f), y ∈ [-140, 140]
  const xOfY = (yy) => vx + (yy * yy) / (4 * f);
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const yy = lerp(-140, 140, i / 60); const xx = xOfY(yy); if (i === 0) ctx.moveTo(xx, vy + yy); else ctx.lineTo(xx, vy + yy); }
  ctx.strokeStyle = withAlpha(a, 0.95); ctx.lineWidth = 4; ctx.shadowColor = a; ctx.shadowBlur = 14; ctx.stroke();
  ctx.restore();
  // Çanak gövdesi
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const yy = lerp(-140, 140, i / 60); const xx = xOfY(yy); if (i === 0) ctx.moveTo(xx, vy + yy); else ctx.lineTo(xx, vy + yy); }
  for (let i = 60; i >= 0; i--) { const yy = lerp(-140, 140, i / 60); const xx = xOfY(yy) + 12; ctx.lineTo(xx, vy + yy); }
  ctx.closePath(); ctx.fillStyle = 'rgba(108,140,255,0.16)'; ctx.fill();
  ctx.restore();
  // Odak ve besleme
  const fx = vx + f, fy = vy;
  D.line(ctx, fx, fy, vx, fy, { color: 'rgba(255,255,255,0.28)', lw: 1.2, dash: [4, 4] });
  D.text(ctx, 'f', (vx + fx) / 2, fy - 12, { size: 12, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.75)', align: 'center' });
  D.roundRect(ctx, fx - 9, fy - 14, 18, 28, 5); ctx.fillStyle = '#f6b64e'; ctx.fill();
  D.text(ctx, 'besleme (feed)', fx, fy + 36, { size: 10.6, family: 'mono', weight: 600, color: '#f6b64e', align: 'center' });
  // Gelen paralel ışınlar (sağdan) → odak
  const rayYs = [-110, -66, -22, 22, 66, 110];
  rayYs.forEach((yy, i) => {
    const sx = L.x + L.w - 30, sy = vy + yy;
    const hitX = xOfY(yy), hitY = vy + yy;
    const ph = mod(t * 0.4 + i * 0.09, 1);
    D.line(ctx, sx, sy, hitX + 4, hitY, { color: withAlpha(b, 0.3), lw: 1.4, dash: [6, 7] });
    D.line(ctx, hitX + 4, hitY, fx, fy, { color: withAlpha('#f6b64e', 0.32), lw: 1.4 });
    // hareketli foton
    const seg = ph < 0.62 ? lerp(sx, hitX + 4, ph / 0.62) : lerp(hitX + 4, fx, (ph - 0.62) / 0.38);
    const py = ph < 0.62 ? sy : lerp(hitY, fy, (ph - 0.62) / 0.38);
    D.glowDot(ctx, seg, py, 3.2, ph < 0.62 ? b : '#f6b64e', 10, 0.9);
  });
  // D çap ölçüsü
  D.arrow(ctx, L.x + 560, vy - 140, L.x + 560, vy + 140, { color: 'rgba(232,242,254,0.6)', lw: 1.6, head: 8, double: true });
  D.tag(ctx, L.x + 560, vy - 158, 'D = 2,4 m', { color: '#07101a', bg: '#e9f2ff', size: 10.6, weight: 700, upper: false, align: 'center' });
  D.text(ctx, 'gelen düzlem dalga', L.x + L.w - 30, vy - 150, { size: 10.4, family: 'mono', color: withAlpha(b, 0.78), align: 'right' });
  // Hüzme deseni (küçük polar)
  const px = L.x + 620, py = L.y + 404, pr = 78;
  D.text(ctx, 'HÜZME DESENİ (yan loblar)', px, py - pr - 18, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', align: 'center' });
  for (let k = 0; k <= 3; k++) {
    ctx.save(); ctx.translate(px, py); ctx.rotate(k * Math.PI / 2);
    D.plot(ctx, (uu) => {
      const th = uu * Math.PI;
      const main = Math.exp(-Math.pow(th / 0.16, 2));
      const side = 0.16 * Math.abs(Math.sin(th * 7)) * Math.exp(-th * 1.3);
      return -(main + side);
    }, { x: 0, y: 0, w: pr, amp: 1, from: 0, to: 1, color: withAlpha(k === 0 || k === 2 ? b : a, 0.6), lw: 1.6, samples: 80 });
    ctx.restore();
  }
  D.glowDot(ctx, px, py, 3.6, b, 12, 0.9);
  // Sağ panel
  const P = { x: 854, y: 178, w: 676, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'KAZANÇ VE HÜZME', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'G = η · ( π D / λ )²', P.x + 26, P.y + 80, { size: 34, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.5 });
  D.text(ctx, 'θ₃dB ≈ 70° · λ / D        EIRP = P_t + G_t − L_t        G/T = G_r − 10log T_sys', P.x + 26, P.y + 118, { size: 12.2, family: 'mono', color: b });
  D.line(ctx, P.x + 26, P.y + 140, P.x + P.w - 26, P.y + 140, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.text(ctx, '12 GHz’de ÇAP → KAZANÇ (η = 0,65)', P.x + 26, P.y + 166, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.8 });
  const dishes = [{ D: 0.6, c: '#8fb4ff' }, { D: 1.2, c: '#6c8cff' }, { D: 2.4, c: '#5ad7e8' }];
  dishes.forEach((d, i) => {
    const lambdaM = (O.C_LIGHT * 1000) / 12e9; // m
    const G = 0.65 * Math.pow(Math.PI * d.D / lambdaM, 2);
    const GdBi = 10 * Math.log10(G);
    const beam = 70 * lambdaM / d.D;
    const y = P.y + 190 + i * 72;
    D.panel(ctx, P.x + 22, y, P.w - 44, 62, { fill: i === 2 ? D.mix('#0a1222', d.c, 0.12) : 'rgba(255,255,255,0.026)', stroke: withAlpha(d.c, i === 2 ? 0.45 : 0.16), r: 12 });
    D.text(ctx, `D = ${d.D.toFixed(1)} m`, P.x + 40, y + 36, { size: 17, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, `${GdBi.toFixed(1)} dBi`, P.x + 190, y + 36, { size: 18, family: 'mono', weight: 700, color: d.c });
    D.text(ctx, `θ₃dB = ${beam.toFixed(2)}°`, P.x + P.w - 40, y + 36, { size: 13, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.82)', align: 'right' });
    D.roundRect(ctx, P.x + 300, y + 28, 150, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, P.x + 300, y + 28, 150 * (GdBi / 55) * (0.97 + 0.03 * Math.sin(t * 2 + i)), 8, 4); ctx.fillStyle = withAlpha(d.c, 0.82); ctx.fill();
  });
  // Örnek hesap
  D.panel(ctx, P.x + 22, P.y + 410, P.w - 44, 124, { fill: 'rgba(108,140,255,0.07)', stroke: withAlpha(a, 0.26), r: 14 });
  D.text(ctx, 'ÖRNEK: 2,4 m · 12 GHz · η = 0,65', P.x + 40, P.y + 438, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.8 });
  D.text(ctx, 'λ = 2,50 cm → πD/λ = 301,9', P.x + 40, P.y + 466, { size: 12.6, family: 'mono', color: 'rgba(232,242,254,0.86)' });
  D.text(ctx, 'G = 0,65 × 301,9² = 59 241 → 47,7 dBi', P.x + 40, P.y + 490, { size: 12.6, family: 'mono', color: 'rgba(232,242,254,0.86)' });
  D.text(ctx, 'η, D, λ sabitken çanak 2× büyürse G 4× (+6 dB) olur.', P.x + 40, P.y + 516, { size: 11.2, family: 'mono', color: b });
}

// --- s3 FSPL ve gürültü -----------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Serbest Uzay Kaybı ve Gürültü Tabanı', 'Işıma küre yüzeyine yayılır: FSPL d² ve f² ile artar; gürültü N = kTB’dir.');
  // Sol: küresel yayılma
  const L = { x: 70, y: 186, w: 720, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'KÜRESEL YAYILMA · GÜÇ / ALAN = 1 / (4πd²)', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const tx = L.x + 110, ty = L.y + 300;
  O.drawSat(ctx, tx, ty, 0.82, { color: a, color2: b, rot: 0.2, t });
  D.circle(ctx, tx, ty, 14, { fill: '#f6b64e', alpha: 0.8 });
  D.text(ctx, 'P_t', tx, ty + 26, { size: 10.4, family: 'mono', weight: 600, color: '#f6b64e', align: 'center' });
  for (let k = 0; k < 4; k++) {
    const r = 70 + k * 72 + mod(t * 22, 72);
    ctx.save();
    ctx.beginPath(); ctx.arc(tx, ty, r, -0.7, 0.7);
    ctx.strokeStyle = withAlpha(b, 0.32 * (1 - ((r - 70) % 288) / 360)); ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  // Üç mesafe düzlemi
  const planes = [
    { x: L.x + 260, l: 'd₁', w: 120, h: 250, c: '#f6b64e' },
    { x: L.x + 440, l: '2d₁', w: 180, h: 360, c: '#5ad7e8' },
    { x: L.x + 630, l: '4d₁', w: 230, h: 470, c: '#a78bfa' },
  ];
  planes.forEach((pl, i) => {
    const top = ty - pl.h / 2, bot = ty + pl.h / 2;
    ctx.save();
    ctx.strokeStyle = withAlpha(pl.c, 0.5); ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(pl.x, ty, 14, pl.h / 2, 0, 0, TAU); ctx.stroke();
    ctx.fillStyle = withAlpha(pl.c, 0.06); ctx.fill();
    ctx.restore();
    D.line(ctx, pl.x, top - 12, pl.x, bot + 12, { color: withAlpha(pl.c, 0.3), lw: 1, dash: [3, 5] });
    D.text(ctx, pl.l, pl.x, ty - pl.h / 2 - 20, { size: 12, family: 'mono', weight: 700, color: pl.c, align: 'center' });
    D.text(ctx, i === 0 ? '1× alan' : i === 1 ? '4× alan' : '16× alan', pl.x, ty + pl.h / 2 + 26, { size: 10.4, family: 'mono', color: withAlpha(pl.c, 0.85), align: 'center' });
    D.text(ctx, i === 0 ? '1× güç' : i === 1 ? '¼ güç' : '1/16 güç', pl.x, ty + pl.h / 2 + 44, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
  });
  // Sağ üst: FSPL eğrileri
  const R = { x: 824, y: 178, w: 706, h: 320 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'FSPL = 92,45 + 20log d_km + 20log f_GHz', R.x + 24, R.y + 30, { size: 11, family: 'mono', weight: 600, color: a });
  const gx = R.x + 74, gy = R.y + 58, gw = R.w - 110, gh = 214;
  const xOf = (dkm) => gx + ((Math.log10(dkm) - Math.log10(400)) / (Math.log10(40000) - Math.log10(400))) * gw;
  const yOf = (db) => gy + gh - ((db - 130) / (220 - 130)) * gh;
  [140, 160, 180, 200, 220].forEach((db) => {
    const yy = yOf(db);
    D.line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `${db}`, gx - 10, yy, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right', baseline: 'middle' });
  });
  [400, 700, 2000, 10000, 35786].forEach((dkm) => {
    const xx = xOf(dkm);
    D.line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.04)', lw: 1 });
    D.text(ctx, dkm >= 1000 ? `${(dkm / 1000).toFixed(dkm >= 10000 ? 1 : 0)}k` : `${dkm}`, xx, gy + gh + 20, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'center' });
  });
  const curves = [
    { f: 2, c: '#6ee7a8', l: '2 GHz' },
    { f: 12, c: '#5ad7e8', l: '12 GHz' },
    { f: 20, c: '#ff9b6a', l: '20 GHz' },
  ];
  curves.forEach((c, i) => {
    const pts = [];
    for (let k = 0; k <= 80; k++) { const dkm = Math.pow(10, lerp(Math.log10(400), Math.log10(40000), k / 80)); pts.push([xOf(dkm), yOf(O.fspl(dkm, c.f))]); }
    D.polygon(ctx, pts, { fill: null, closed: false, stroke: c.c, lw: 2.4 });
    D.text(ctx, `${c.l} · 550 km: ${O.fspl(550, c.f).toFixed(1)} dB`, gx + gw - 4, gy + 18 + i * 22, { size: 10.4, family: 'mono', weight: 600, color: c.c, align: 'right' });
  });
  // Canlı nokta
  const dNow = 700, fNow = 12;
  const nx = xOf(dNow), ny = yOf(O.fspl(dNow, fNow));
  D.line(ctx, nx, gy, nx, gy + gh, { color: withAlpha(b, 0.35), lw: 1.1, dash: [3, 4] });
  D.glowDot(ctx, nx, ny, 5, b, 14, 1);
  D.tag(ctx, nx + 14, ny + 26, '700 km · 12 GHz → 170,93 dB', { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: withAlpha(b, 0.34), size: 10, upper: false });
  D.text(ctx, 'mesafe d (km, log)', gx + gw, gy + gh + 38, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });

  // Sağ alt: gürültü
  const B = { x: 824, y: 514, w: 706, h: 226 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'TERMAL GÜRÜLTÜ TABANI · N = kTB', B.x + 24, B.y + 32, { size: 10.8, family: 'mono', weight: 600, color: '#ff9b6a', ls: 1.1 });
  D.text(ctx, '290 K’de N₀ = −174 dBm/Hz', B.x + 24, B.y + 64, { size: 17, family: 'display', weight: 600, color: '#f6f9fd' });
  const bws = [{ l: '1 MHz', b: 1 }, { l: '10 MHz', b: 10 }, { l: '36 MHz', b: 36 }];
  bws.forEach((bw, i) => {
    const n = -174 + 10 * Math.log10(bw.b * 1e6);
    const y = B.y + 92 + i * 40;
    D.text(ctx, bw.l, B.x + 28, y + 14, { size: 12, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.84)' });
    D.roundRect(ctx, B.x + 110, y, B.w - 250, 18, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const w = (B.w - 250) * ((n + 130) / 40) * 0.86;
    D.roundRect(ctx, B.x + 110, y, Math.max(4, w), 18, 7); ctx.fillStyle = withAlpha('#ff9b6a', 0.78); ctx.fill();
    D.text(ctx, `${n.toFixed(1)} dBm`, B.x + B.w - 28, y + 14, { size: 12.4, family: 'mono', weight: 600, color: '#ffd0b8', align: 'right' });
  });
  D.text(ctx, 'Bant genişliği 10× artarsa gürültü +10 dB; 3,6× (36 MHz) artarsa +15,6 dB.', B.x + 24, B.y + 212, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });
}

// --- s4 Yağmur --------------------------------------------------------------
const RAIN_COEF = { 12: { k: 0.02386, al: 1.1825 }, 20: { k: 0.09164, al: 1.0568 } };
function rainAtt(f, R, elDeg) {
  const c = RAIN_COEF[f];
  const gamma = c.k * Math.pow(R, c.al);
  const L = 3 / Math.sin(elDeg * Math.PI / 180);
  return { gamma, L, A: gamma * L };
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yağmur, Bulut ve Atmosfer', '10 GHz üstünde özgül zayıflama γ_R = k·R^α; 20 GHz’de kayıp 12 GHz’in katlarına çıkar.');
  // Sol: yağmur sahnesi
  const L = { x: 70, y: 186, w: 720, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'YAĞMUR KATMANI VE EĞİK YOL', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // Yağmur katmanı bandı (3 km)
  const bandY = 360, bandH = 120;
  ctx.save();
  ctx.fillStyle = 'rgba(90,160,255,0.09)'; ctx.fillRect(L.x + 20, L.y + 120, L.w - 40, bandH + 46);
  ctx.strokeStyle = 'rgba(120,180,255,0.3)'; ctx.setLineDash([5, 6]); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(L.x + 20, L.y + 120); ctx.lineTo(L.x + L.w - 20, L.y + 120); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'yağmur katmanı h ≈ 3 km', L.x + 28, L.y + 144, { size: 10.4, family: 'mono', weight: 600, color: '#9fc6ff' });
  // Bulut
  const cloudX = L.x + 270, cloudY = L.y + 150;
  ctx.save();
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(cloudX - 80 + i * 40, cloudY + (i % 2) * 8, 36, 0, TAU); ctx.fillStyle = 'rgba(130,160,210,0.42)'; ctx.fill(); }
  ctx.restore();
  // Yağmur damlaları
  for (let i = 0; i < 56; i++) {
    const ph = mod(t * (1.6 + rand(i * 2.3)) + rand(i * 3.7), 1);
    const xx = cloudX - 110 + rand(i * 5.1) * 230;
    const yy = cloudY + 26 + ph * 170;
    D.line(ctx, xx, yy, xx - 3, yy + 12, { color: withAlpha('#9fc6ff', 0.55 * (1 - ph * 0.5)), lw: 1.4 });
  }
  // Yer istasyonu çanağı
  const gx = L.x + 220, gy = L.y + 448;
  O.drawDish(ctx, gx, gy, 1.35, { color: b, color2: a, rot: -0.86 });
  // Uydu
  const sx = L.x + 566, sy = L.y + 188;
  O.drawSat(ctx, sx, sy, 0.92, { color: a, color2: b, rot: 0.35, t });
  // Eğik yol
  D.line(ctx, gx + 10, gy - 56, sx - 16, sy + 18, { color: withAlpha('#ffd166', 0.55), lw: 2.4, dash: [7, 6] });
  // Elevasyon yayı
  D.line(ctx, gx, gy - 20, gx + 150, gy - 20, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 4] });
  ctx.save(); ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(gx, gy - 20, 74, -0.78, 0, false); ctx.stroke(); ctx.restore();
  D.text(ctx, 'θ = 40°', gx + 78, gy - 40, { size: 11, family: 'mono', weight: 600, color: '#ffd166' });
  // Yağmur içindeki yolun kalın kısmı
  const y0 = sy + 18, y1 = gy - 56;
  D.line(ctx, lerp(gx + 10, sx - 16, 0.55), lerp(gy - 56, y0, 0.55), lerp(gx + 10, sx - 16, 0.85), lerp(gy - 56, y0, 0.85), { color: 'rgba(255,155,106,0.88)', lw: 4 });
  D.tag(ctx, L.x + 520, L.y + 392, 'L = h / sin θ', { color: '#1a0c08', bg: '#ffb18c', size: 10.4, weight: 700, upper: false });
  // Sönümlenen sinyal paketleri
  for (let i = 0; i < 5; i++) {
    const ph = mod(t * 0.35 + i / 5, 1);
    const px = lerp(sx - 16, gx + 10, ph), py = lerp(sy + 18, gy - 56, ph);
    D.circle(ctx, px, py, 3.2 * (1 - ph * 0.5), { fill: '#ffd166', alpha: 0.86 * (1 - ph * 0.55) });
  }
  D.text(ctx, 'şiddetli yağışta sinyal zayıflar', L.x + 24, L.y + 520, { size: 11, family: 'mono', color: 'rgba(255,196,170,0.78)' });

  // Sağ panel: gamma(R) eğrisi
  const P = { x: 824, y: 178, w: 706, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'ÖZGÜL ZAYIFLAMA · ITU-R P.838-3 (YATAY POL.)', P.x + 26, P.y + 34, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'γ_R = k · R^α   (dB/km)', P.x + 26, P.y + 72, { size: 25, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
  const gx2 = P.x + 76, gy2 = P.y + 100, gw = P.w - 116, gh = 230;
  const xOfR = (R) => gx2 + ((Math.log10(R) - Math.log10(1)) / 2) * gw;
  const yOfG = (g) => gy2 + gh - (Math.log10(Math.max(0.005, g)) + 2.4) / 3.2 * gh;
  D.panel(ctx, gx2 - 46, gy2 - 18, gw + 70, gh + 58, { fill: 'rgba(4,8,16,0.5)', stroke: 'rgba(255,255,255,0.06)', r: 14 });
  [1, 5, 10, 25, 50, 100].forEach((R) => {
    const xx = xOfR(R);
    D.line(ctx, xx, gy2, xx, gy2 + gh, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    D.text(ctx, `${R}`, xx, gy2 + gh + 20, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  });
  [0.01, 0.1, 1, 10, 100].forEach((g) => {
    const yy = yOfG(g);
    D.line(ctx, gx2, yy, gx2 + gw, yy, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    D.text(ctx, `${g}`, gx2 - 8, yy, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right', baseline: 'middle' });
  });
  D.text(ctx, 'yağış şiddeti R (mm/sa, log)', gx2 + gw, gy2 + gh + 40, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  [12, 20].forEach((f, i) => {
    const c = RAIN_COEF[f];
    const pts = [];
    for (let k = 0; k <= 80; k++) { const R = Math.pow(10, k / 40); pts.push([xOfR(R), yOfG(c.k * Math.pow(R, c.al))]); }
    const col = i === 0 ? '#5ad7e8' : '#ff9b6a';
    D.polygon(ctx, pts, { fill: null, closed: false, stroke: col, lw: 2.8 });
    D.text(ctx, `${f} GHz`, xOfR(100) - 6, yOfG(c.k * Math.pow(100, c.al)) - 12, { size: 11.4, family: 'mono', weight: 700, color: col, align: 'right' });
  });
  // Canlı R noktası (25 mm/sa)
  const RNow = 25 + 8 * Math.sin(t * 0.4);
  [12, 20].forEach((f, i) => {
    const c = RAIN_COEF[f];
    const g = c.k * Math.pow(RNow, c.al);
    D.line(ctx, xOfR(RNow), gy2, xOfR(RNow), gy2 + gh, { color: 'rgba(255,255,255,0.2)', lw: 1, dash: [3, 4] });
    D.glowDot(ctx, xOfR(RNow), yOfG(g), 5, i === 0 ? '#5ad7e8' : '#ff9b6a', 14, 1);
  });
  D.tag(ctx, xOfR(RNow) + 12, gy2 + 14, `R = ${RNow.toFixed(0)} mm/sa`, { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: 'rgba(255,255,255,0.2)', size: 10, upper: false });
  // Sayısal kartlar
  const r12 = rainAtt(12, 25, 40), r20 = rainAtt(20, 25, 40);
  const cards = [
    { t: '12 GHz · R = 25 mm/sa · θ = 40°', g: `${r12.gamma.toFixed(2)} dB/km`, A: `A = ${r12.A.toFixed(2)} dB`, L: `L = 3/sin40° = ${r12.L.toFixed(2)} km`, c: '#5ad7e8', v: r12.A },
    { t: '20 GHz · R = 25 mm/sa · θ = 40°', g: `${r20.gamma.toFixed(2)} dB/km`, A: `A = ${r20.A.toFixed(2)} dB`, L: `L = 3/sin40° = ${r20.L.toFixed(2)} km`, c: '#ff9b6a', v: r20.A },
  ];
  cards.forEach((c, i) => {
    const xx = P.x + 26 + i * 332, yy = P.y + 418;
    D.panel(ctx, xx, yy, 316, 118, { fill: D.mix('#0a1222', c.c, 0.08), stroke: withAlpha(c.c, 0.3), r: 14 });
    D.text(ctx, c.t, xx + 16, yy + 24, { size: 9.8, family: 'mono', weight: 600, color: c.c });
    D.text(ctx, c.A, xx + 16, yy + 58, { size: 24, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
    D.text(ctx, `γ_R = ${c.g}  ·  ${c.L}`, xx + 16, yy + 84, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.72)' });
    D.roundRect(ctx, xx + 16, yy + 96, 284, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, xx + 16, yy + 96, 284 * clamp(c.v / 15, 0.03, 1), 6, 3); ctx.fillStyle = c.c; ctx.fill();
  });
  D.text(ctx, 'Basitleştirilmiş model: 3 km yağmur katmanı, etkin yol indirgemesi yok. Gerçek tasarımda ITU-R P.618 uygulanır.', P.x + 26, P.y + 552, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.5)' });
}

// --- s5 LEO vs GEO ----------------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('LEO mu GEO mu? Gecikme ve Kapsama', 'LEO 550 km düşük gecikme ve güçlü sinyal; GEO 35 786 km sabit bakış ve geniş kapsama sunar.');
  const cx = 422, cy = 472, R = 44;
  const scale = R / O.RE;
  const rLEO = (O.RE + 550) * scale, rMEO = (O.RE + 20200) * scale, rGEO = (O.RE + 35786) * scale;
  D.circle(ctx, cx, cy, rLEO, { stroke: withAlpha('#f6b64e', 0.55), lw: 1.6 });
  D.circle(ctx, cx, cy, rMEO, { stroke: withAlpha('#c4b5fd', 0.3), lw: 1.4, dash: [5, 6] });
  D.circle(ctx, cx, cy, rGEO, { stroke: withAlpha('#6ee7a8', 0.5), lw: 1.8 });
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.05, tilt: -0.24, sunAngle: -0.45 + 0.15 * Math.sin(t * 0.1), accent: a, accent2: b });
  // LEO takımyıldızı (hızlı)
  for (let i = 0; i < 16; i++) {
    const ang = t * 0.85 + i * (TAU / 16);
    const x = cx + Math.cos(ang) * rLEO, y = cy + Math.sin(ang) * rLEO;
    D.circle(ctx, x, y, 1.9, { fill: '#f6b64e', alpha: 0.9 });
    if (i < 3) D.glowDot(ctx, x, y, 3.2, '#f6b64e', 10, 0.8);
  }
  // MEO GPS
  for (let i = 0; i < 6; i++) { const ang = -t * 0.25 + i * (TAU / 6); D.circle(ctx, cx + Math.cos(ang) * rMEO, cy + Math.sin(ang) * rMEO, 2.8, { fill: '#c4b5fd', alpha: 0.75 }); }
  // GEO uydusu (sabit görünür)
  const gx = cx + rGEO, gy = cy;
  // Kapsama hüzmesi
  ctx.save();
  const beamPulse = 0.5 + 0.5 * Math.sin(t * 1.8);
  ctx.beginPath();
  ctx.moveTo(gx - 20, gy);
  ctx.lineTo(cx + R * 0.68, cy - R * 0.74);
  ctx.lineTo(cx + R * 0.68, cy + R * 0.74);
  ctx.closePath();
  ctx.fillStyle = withAlpha('#6ee7a8', 0.1 + 0.05 * beamPulse); ctx.fill();
  ctx.restore();
  O.drawSat(ctx, gx, gy, 0.6, { color: '#6ee7a8', color2: b, rot: 1.2, t });
  D.tag(ctx, gx, gy - 42, 'GEO 35 786 km', { color: '#062014', bg: '#6ee7a8', size: 10.2, weight: 700, upper: false, align: 'center' });
  D.tag(ctx, cx + 76, cy - 56, 'LEO 550 km', { color: '#1a0f04', bg: '#f6b64e', size: 10, weight: 700, upper: false, align: 'center' });
  D.text(ctx, 'gerçek ölçek · Dünya R = 44 px', 84, 714, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  D.text(ctx, 'LEO: dakikalar içinde geçer → takımyıldız gerekir', cx - 150, 704, { size: 10.8, family: 'mono', color: 'rgba(246,182,78,0.8)' });

  // Sağ panel
  const P = { x: 850, y: 178, w: 680, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'GECİKME: SAF YAYILIM GİDİŞ-DÖNÜŞ SÜRESİ', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'RTT = 2 · h / c', P.x + 26, P.y + 74, { size: 27, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
  const orbits = [
    { l: 'LEO · 550 km', h: 550, c: '#f6b64e', note: '≈ 3,7 ms + işleme' },
    { l: 'MEO · GPS 20 200 km', h: 20200, c: '#c4b5fd', note: '≈ 135 ms RTT' },
    { l: 'GEO · 35 786 km', h: 35786, c: '#6ee7a8', note: '≈ 238,7 ms RTT' },
  ];
  orbits.forEach((o, i) => {
    const rtt = (2 * o.h * 1000 / (O.C_LIGHT * 1000)) * 1000;
    const y = P.y + 112 + i * 78;
    D.panel(ctx, P.x + 24, y, P.w - 48, 66, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(o.c, 0.24), r: 12 });
    D.text(ctx, o.l, P.x + 42, y + 26, { size: 12.8, family: 'mono', weight: 600, color: 'rgba(236,244,253,0.9)' });
    D.text(ctx, o.note, P.x + 42, y + 48, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    D.text(ctx, `${rtt < 10 ? rtt.toFixed(1) : rtt.toFixed(0)} ms`, P.x + P.w - 42, y + 38, { size: 21, family: 'mono', weight: 700, color: o.c, align: 'right' });
    // log-ish bar
    const bw = (P.w - 300) * clamp(Math.log10(rtt + 1) / Math.log10(300), 0.04, 1);
    D.roundRect(ctx, P.x + 280, y + 30, bw, 9, 4.5); ctx.fillStyle = withAlpha(o.c, 0.82); ctx.fill();
  });
  // Karşılaştırma kartları
  const cmp = [
    { t: 'LEO TAKIMYILDIZI', s: 'Starlink / OneWeb', p: ['Gecikme: 10–40 ms', 'Kapsama: yüzlerce uydu', 'Anten: küçük fazlı dizi', 'Zorluk: geçiş & takip'], c: '#f6b64e' },
    { t: 'JEOSTASYONER', s: 'TV / VSAT / meteoroloji', p: ['Gecikme: ≥ 239 ms', 'Kapsama: 3 uydu (~kutuplar hariç)', 'Anten: sabit çanak', 'Zorluk: 35 786 km yol kaybı'], c: '#6ee7a8' },
  ];
  cmp.forEach((c, i) => {
    const xx = P.x + 24 + i * 322, yy = P.y + 360;
    D.panel(ctx, xx, yy, 306, 176, { fill: D.mix('#0a1222', c.c, 0.08), stroke: withAlpha(c.c, 0.3), r: 14 });
    D.text(ctx, c.t, xx + 16, yy + 26, { size: 11.4, family: 'mono', weight: 700, color: c.c, ls: 0.7 });
    D.text(ctx, c.s, xx + 16, yy + 46, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    c.p.forEach((line, k) => D.text(ctx, line, xx + 16, yy + 74 + k * 24, { size: 11.4, family: 'mono', color: 'rgba(226,238,252,0.82)' }));
  });
  D.text(ctx, 'Seçim görevin ihtiyacına bağlı: düşük gecikme mi, sabit bakış ve geniş kapsama mı?', P.x + 26, P.y + 558 - 4, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.68)' });
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
