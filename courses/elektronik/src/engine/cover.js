// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı: canlı analog laboratuvar (eviren op-amp + sinyal nehri)
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, withAlpha, mod, rand } = D;

const DOTS = (() => {
  const pts = [];
  for (let i = 0; i < 90; i++) {
    pts.push({ x: rand(i * 2.7 + 1) * W, y: rand(i * 4.1 + 7) * H, r: 0.7 + rand(i * 5.3) * 1.7, sp: 5 + rand(i * 6.1) * 11, ph: rand(i * 7.7) * TAU });
  }
  return pts;
})();

function wire(ctx, pts, color, lw = 2.2, alpha = 0.85, dash = null) {
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha *= alpha;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1], cur = pts[i], next = pts[i + 1];
    const d1 = Math.hypot(cur[0] - prev[0], cur[1] - prev[1]), d2 = Math.hypot(next[0] - cur[0], next[1] - cur[1]);
    const r = Math.min(10, d1 / 2, d2 / 2);
    const a = [cur[0] + (prev[0] - cur[0]) * (r / d1), cur[1] + (prev[1] - cur[1]) * (r / d1)];
    const b = [cur[0] + (next[0] - cur[0]) * (r / d2), cur[1] + (next[1] - cur[1]) * (r / d2)];
    ctx.lineTo(a[0], a[1]); ctx.quadraticCurveTo(cur[0], cur[1], b[0], b[1]);
  }
  ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  ctx.stroke(); ctx.restore();
}

function flowDots(ctx, pts, t, color, { count = 6, speed = 75, size = 3.2, alpha = 0.9 } = {}) {
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const at = (s) => {
    let d = clamp(s, 0, 1) * total;
    for (let i = 1; i < pts.length; i++) {
      const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (d <= l || i === pts.length - 1) {
        const k = l > 0 ? clamp(d / l, 0, 1) : 0;
        return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)];
      }
      d -= l;
    }
    return pts[pts.length - 1];
  };
  for (let i = 0; i < count; i++) {
    const s = mod((t * speed) / total + i / count, 1);
    const [x, y] = at(s);
    const fade = Math.min(1, s * 12, (1 - s) * 12);
    D.glowDot(ctx, x, y, size, color, 14, alpha * fade);
  }
}

function resBox(ctx, x, y, w, h, rot = 0, color = '#ffd166') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  D.roundRect(ctx, -w / 2, -h / 2, w, h, 5);
  ctx.fillStyle = '#0c1526'; ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.85); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

function capacitorSym(ctx, x, y, gap = 12, plateH = 38, color = '#ffd166') {
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - gap / 2, y - plateH / 2); ctx.lineTo(x - gap / 2, y + plateH / 2); ctx.stroke();
  ctx.strokeStyle = withAlpha('#e4eefc', 0.85);
  ctx.beginPath(); ctx.moveTo(x + gap / 2, y - plateH / 2); ctx.lineTo(x + gap / 2, y + plateH / 2); ctx.stroke();
  ctx.restore();
}

function groundSym(ctx, x, y) {
  ctx.save(); ctx.strokeStyle = 'rgba(226,238,255,0.8)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  [22, 14, 7].forEach((hw, i) => { ctx.beginPath(); ctx.moveTo(x - hw, y + i * 6); ctx.lineTo(x + hw, y + i * 6); ctx.stroke(); });
  ctx.restore();
}

function drawHero(ctx, t, accent, accent2, reduced) {
  const cx = 1215, cy = 405;
  // Arka ışıma ve halkalar
  const halo = ctx.createRadialGradient(cx, cy, 20, cx, cy, 420);
  halo.addColorStop(0, withAlpha(accent2, 0.17));
  halo.addColorStop(0.45, withAlpha(accent, 0.07));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo; ctx.fillRect(cx - 460, cy - 440, 920, 880);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(reduced ? 0 : t * 0.01);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.arc(0, 0, 255 + i * 44, 0.2, Math.PI * 0.72);
    ctx.strokeStyle = withAlpha(i % 2 ? accent : accent2, 0.12 - i * 0.018); ctx.lineWidth = 1.3; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 255 + i * 44, Math.PI * 1.05, Math.PI * 1.62);
    ctx.strokeStyle = withAlpha(i % 2 ? accent2 : accent, 0.09 - i * 0.014); ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();

  // Soluk devre ızgarası (sağ bölge)
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.045)'; ctx.lineWidth = 1;
  for (let x = 860; x <= 1600; x += 46) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 46) { ctx.beginPath(); ctx.moveTo(860, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Op-amp geometrisi
  const opX = 1210, opY = 400, opW = 236, opH = 250;
  const xL = opX - opW * 0.42, xR = opX + opW * 0.5;
  const inPy = opY - opH * 0.23, inMy = opY + opH * 0.23;
  const yT = opY - opH / 2, yB = opY + opH / 2;
  const inP = [xL - 58, inPy], inM = [xL - 58, inMy], outP = [xR + 58, opY];

  // kablolar
  const wcol = 'rgba(226,238,255,0.78)';
  const inputPath = [[852, inMy], [inP[0], inMy]];
  const fbPath = [inM, [988, inMy], [988, 214], [1300, 214], [1300, 214]];
  const fbWire = [[inP[0] - 10, inMy], [988, inMy], [988, 214], [1268, 214]];
  const outTop = [[1344, 214], [1492, 214], [1492, opY], [outP[0], opY]];
  const fbAll = [[inP[0] - 60, inMy], [988, inMy], [988, 214], [1180, 214], [1300, 214], [1492, 214], [1492, opY], [outP[0] + 30, opY]];
  const plusPath = [[inP[0], inPy], [1016, inPy], [1016, 568]];
  const rInC = [926, inMy];
  const rFbC = [1180, 214];
  const rGc = [1016, 612];

  wire(ctx, inputPath, wcol, 2.2, 0.85);
  wire(ctx, [[inP[0], inMy], [inP[0] - 40, inMy]], wcol, 2.2, 0.85);
  wire(ctx, fbAll, wcol, 2.2, 0.82);
  wire(ctx, plusPath, wcol, 2.2, 0.85);
  wire(ctx, [outP, [outP[0] + 70, opY]], wcol, 2.2, 0.85);

  // giriş kaynağı (canlı sinüs)
  const srcX = 852, srcY = inMy;
  D.circle(ctx, srcX, srcY, 26, { fill: 'rgba(9,15,27,0.92)', stroke: accent, lw: 2.2 });
  ctx.save(); ctx.beginPath(); ctx.arc(srcX, srcY, 21, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.4), { x: srcX - 26, y: srcY, w: 52, amp: 13, color: accent, lw: 2.2, samples: 70, glow: 8 });
  ctx.restore();
  D.text(ctx, 'Vin', srcX - 4, srcY - 40, { size: 12, family: 'mono', weight: 600, color: withAlpha(accent, 0.9), align: 'center' });

  // dirençler
  // Rin yatay (giriş hattı üzerinde) -> hat üzerinde boşluk bırakmak için üstüne çiz
  ctx.save();
  ctx.fillStyle = '#070c17'; ctx.fillRect(rInC[0] - 46, inMy - 16, 92, 32);
  resBox(ctx, rInC[0], inMy, 86, 28, 0, accent2);
  D.text(ctx, 'Rin', rInC[0], inMy - 26, { size: 11, family: 'mono', weight: 600, color: withAlpha('#e9f1fc', 0.78), align: 'center' });
  ctx.restore();
  // Rf üst geri besleme hattı
  ctx.save();
  ctx.fillStyle = '#070c17'; ctx.fillRect(rFbC[0] - 56, 214 - 16, 112, 32);
  resBox(ctx, rFbC[0], 214, 104, 28, 0, accent);
  D.text(ctx, 'Rf', rFbC[0], 214 - 26, { size: 11, family: 'mono', weight: 600, color: withAlpha('#e9f1fc', 0.78), align: 'center' });
  ctx.restore();
  // Rg dikey (artı girişten toprağa)
  ctx.save();
  ctx.fillStyle = '#070c17'; ctx.fillRect(1016 - 18, rGc[1] - 46, 36, 92);
  resBox(ctx, rGc[1], 612, 90, 28, Math.PI / 2, accent2);
  D.text(ctx, 'Rg', 1052, 612, { size: 11, family: 'mono', weight: 600, color: withAlpha('#e9f1fc', 0.78) });
  ctx.restore();
  wire(ctx, [[1016, 568], [1016, 657]], wcol, 2.2, 0.85);
  groundSym(ctx, 1016, 662);

  // düğüm noktaları
  [[988, inMy], [1016, inPy], [1492, opY]].forEach(([x, y]) => D.circle(ctx, x, y, 5, { fill: '#f4f8ff' }));

  // op-amp gövdesi
  ctx.save();
  ctx.shadowColor = accent; ctx.shadowBlur = 34;
  ctx.beginPath(); ctx.moveTo(xL, yT); ctx.lineTo(xL, yB); ctx.lineTo(xR, opY); ctx.closePath();
  const og = ctx.createLinearGradient(xL, yT, xR, yB);
  og.addColorStop(0, 'rgba(18,30,52,0.96)'); og.addColorStop(1, 'rgba(8,14,26,0.96)');
  ctx.fillStyle = og; ctx.fill();
  ctx.strokeStyle = accent; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
  D.text(ctx, '+', xL + 24, inPy + 1, { size: 24, family: 'mono', weight: 700, color: accent2, align: 'center', baseline: 'middle' });
  D.text(ctx, '−', xL + 24, inMy + 1, { size: 26, family: 'mono', weight: 700, color: '#e9f1fc', align: 'center', baseline: 'middle' });
  D.text(ctx, 'OP-AMP', opX - 6, opY + 1, { size: 13, family: 'mono', weight: 600, color: 'rgba(226,238,255,0.6)', align: 'center', baseline: 'middle', ls: 1.4 });

  // akış noktaları
  if (!reduced) {
    flowDots(ctx, [inputPath[0], [rInC[0] - 43, inMy]], t, accent2, { count: 3, speed: 52, size: 3.0, alpha: 0.85 });
    flowDots(ctx, [[988, inMy], [988, 214], [1180, 214]], t, accent, { count: 4, speed: 78, size: 3.0, alpha: 0.85 });
    flowDots(ctx, [[1232, 214], [1492, 214], [1492, opY], [outP[0] + 46, opY]], t, accent2, { count: 5, speed: 86, size: 3.1, alpha: 0.85 });
  }

  // çıkış sinyali (büyütülmüş, ters faz)
  const ox = 1368, oy = opY - 62;
  ctx.save();
  ctx.beginPath(); ctx.rect(ox, oy - 30, 92, 60); ctx.clip();
  D.plot(ctx, (u) => -Math.sin(TAU * 1.5 * u - t * 2.4) * Math.sin(Math.PI * u), { x: ox, y: oy, w: 92, amp: 24, color: accent2, lw: 2.2, samples: 80, glow: 10 });
  ctx.restore();
  D.text(ctx, 'Vout', ox + 46, oy - 38, { size: 11, family: 'mono', weight: 600, color: withAlpha(accent2, 0.82), align: 'center' });

  // sağ üst canlı osiloskop paneli
  const sx = 1294, sy = 92, sw = 246, sh = 112;
  D.panel(ctx, sx, sy, sw, sh, { fill: 'rgba(6,12,22,0.86)', stroke: withAlpha(accent, 0.24), r: 13 });
  ctx.save(); D.roundRect(ctx, sx + 10, sy + 10, sw - 20, sh - 20, 8); ctx.clip();
  ctx.strokeStyle = 'rgba(125,211,252,0.1)'; ctx.lineWidth = 1;
  for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(sx + 10 + i * (sw - 20) / 6, sy + 10); ctx.lineTo(sx + 10 + i * (sw - 20) / 6, sy + sh - 10); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(sx + 10, sy + sh / 2); ctx.lineTo(sx + sw - 10, sy + sh / 2); ctx.stroke();
  D.plot(ctx, (u) => Math.sin(TAU * 2.5 * u - t * 2.4) * (0.55 + 0.35 * Math.cos(t * 0.6)), { x: sx + 10, y: sy + sh / 2, w: sw - 20, amp: 36, color: accent2, lw: 2.4, samples: 160, glow: 12 });
  D.plot(ctx, (u) => -Math.sin(TAU * 2.5 * u - t * 2.4) * 0.5, { x: sx + 10, y: sy + sh / 2, w: sw - 20, amp: 36, color: withAlpha(accent, 0.62), lw: 1.8, samples: 160 });
  ctx.restore();
  D.text(ctx, 'CH1 0.5 V/div · CH2 1 V/div', sx + 14, sy + 8, { size: 9, family: 'mono', weight: 600, color: withAlpha(accent2, 0.9) });
  D.tag(ctx, sx + sw - 12, sy + sh + 12, 'Av = −Rf / Rin = −10', { color: '#0a101c', bg: accent2, size: 9.6, weight: 700, padX: 8, padY: 4, r: 6, align: 'right', upper: false });

  // hesaplama baloncukları (formül etiketleri)
  const chips = [
    { x: 900, y: 300, txt: 'V = I · R', col: accent2, a: 0.9 },
    { x: 1392, y: 330, txt: 'τ = R · C', col: accent },
    { x: 1438, y: 520, txt: 'f_c = 1 / 2πRC', col: accent2 },
    { x: 890, y: 610, txt: 'P = V · I', col: accent },
  ];
  chips.forEach((c, i) => {
    const dy = Math.sin(t * 0.6 + i * 1.7) * 4;
    D.tag(ctx, c.x, c.y + dy, c.txt, {
      color: withAlpha(c.col, 0.95), bg: withAlpha(c.col, 0.07), border: withAlpha(c.col, 0.24),
      size: 11, family: 'mono', weight: 600, padX: 10, padY: 5.5, r: 8, align: 'center',
    });
  });
}

function drawSignalRiver(ctx, t, accent, accent2, reduced) {
  const yBase = 792;
  const x0 = 820, x1 = W - 50;
  ctx.save();
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)');
  lg.addColorStop(0.14, withAlpha(accent, 0.35));
  lg.addColorStop(0.5, withAlpha(accent2, 0.6));
  lg.addColorStop(0.9, withAlpha(accent, 0.35));
  lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(x0, yBase); ctx.lineTo(x1, yBase); ctx.stroke();
  const cycle = mod(t / 18, 1);
  const ampMod = 1 + 0.25 * Math.sin(t * 0.9);
  for (let layer = 0; layer < 3; layer++) {
    const alpha = layer === 0 ? 0.9 : layer === 1 ? 0.22 : 0.11;
    const amp = (layer === 0 ? 46 : layer === 1 ? 70 : 92) * ampMod;
    const lw = layer === 0 ? 2.5 : 1.3;
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const u = i / 240;
      const env = Math.pow(Math.sin(Math.PI * u), 0.7);
      const s = Math.sin(u * 9 * TAU - t * 1.25);
      const sat = Math.tanh(s * (1.1 + 1.9 * (0.5 + 0.5 * Math.sin(cycle * TAU))));
      const y = yBase - 4 + amp * env * lerp(s, sat, 0.45);
      if (i === 0) ctx.moveTo(lerp(x0, x1, u), y); else ctx.lineTo(lerp(x0, x1, u), y);
    }
    const sg = ctx.createLinearGradient(x0, 0, x1, 0);
    sg.addColorStop(0, withAlpha(accent, 0));
    sg.addColorStop(0.16, withAlpha(accent, alpha));
    sg.addColorStop(0.52, withAlpha(accent2, alpha));
    sg.addColorStop(0.86, withAlpha(accent, alpha));
    sg.addColorStop(1, withAlpha(accent, 0));
    ctx.strokeStyle = sg; ctx.lineWidth = lw;
    if (layer === 0) { ctx.shadowColor = accent2; ctx.shadowBlur = 16; }
    ctx.stroke(); ctx.restore();
  }
  if (!reduced) {
    for (let i = 0; i < 6; i++) {
      const u = mod(i / 6 + t * 0.034, 1);
      const env = Math.pow(Math.sin(Math.PI * clamp(u)), 0.8);
      const s = Math.sin(u * 9 * TAU - t * 1.25);
      const sat = Math.tanh(s * 1.8);
      const px = lerp(x0, x1, u), py = yBase - 4 + 46 * env * lerp(s, sat, 0.45);
      D.glowDot(ctx, px, py, 3, i % 2 ? accent : accent2, 14, 0.8 * Math.min(1, u * 9, (1 - u) * 9));
    }
  }
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#ff8f6b', accent2 = '#ffd166', reduced = false } = opts;
  const ctx = canvas.getContext('2d');
  const cw = canvas.clientWidth || 1440, ch = canvas.clientHeight || 900;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const scale = Math.max(cw / W, ch / H);
  const ox = (cw - W * scale) / 2, oy = (ch - H * scale) / 2;
  ctx.fillStyle = '#050810'; ctx.fillRect(0, 0, cw, ch);
  ctx.save();
  ctx.translate(ox, oy); ctx.scale(scale, scale);

  // Arka plan
  const g = ctx.createLinearGradient(0, 0, W * 0.4, H);
  g.addColorStop(0, '#080d19'); g.addColorStop(0.55, '#060a14'); g.addColorStop(1, '#04070e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.77, H * 0.44, 0, W * 0.77, H * 0.44, 720);
  rg.addColorStop(0, withAlpha(accent, 0.12)); rg.addColorStop(0.5, withAlpha(accent, 0.035)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent, 0.15)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.04)'; ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Sürüklenen yük parçacıkları
  if (!reduced) {
    ctx.save();
    for (const p of DOTS) {
      const y = mod(p.y - t * p.sp, H + 30) - 15;
      const x = p.x + Math.sin(t * 0.16 + p.ph) * 14;
      ctx.fillStyle = withAlpha(p.r > 1.6 ? accent2 : accent, 0.2);
      ctx.beginPath(); ctx.arc(x, y, p.r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // Sol okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.64, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.9)'); lg.addColorStop(0.55, 'rgba(4,7,13,0.52)'); lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  drawHero(ctx, t, accent, accent2, reduced);
  drawSignalRiver(ctx, t, accent, accent2, reduced);

  // İnce çerçeve & köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
  ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();
  ctx.restore();
}
