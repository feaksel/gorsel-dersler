// Lab 06 — GNSS Trilaterasyon & DOP (4+ uydu, Gauss-Newton çözümü, gerçek geometri matrisi)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const DEG = Math.PI / 180;
const GEOM = {
  good: { name: 'İyi · 4 uydu', sats: [{ az: 40, el: 15 }, { az: 130, el: 45 }, { az: 220, el: 15 }, { az: 310, el: 55 }] },
  bad: { name: 'Kötü · kümelenmiş', sats: [{ az: 170, el: 16 }, { az: 184, el: 21 }, { az: 198, el: 15 }, { az: 212, el: 19 }] },
  five: { name: 'İyi · 5 uydu', sats: [{ az: 40, el: 15 }, { az: 130, el: 45 }, { az: 220, el: 15 }, { az: 310, el: 55 }, { az: 90, el: 72 }] },
  six: { name: 'İyi · 6 uydu', sats: [{ az: 40, el: 15 }, { az: 130, el: 45 }, { az: 220, el: 15 }, { az: 310, el: 55 }, { az: 90, el: 70 }, { az: 270, el: 48 }] },
};

function gaussRand(seed) {
  const u1 = Math.max(1e-9, D.rand(seed * 1.731 + 3.17));
  const u2 = D.rand(seed * 2.317 + 9.41);
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
/** Uydu ENU birim vektörü ve gerçek eğik menzil (km). */
function satGeometry(s, rSatKm = O.RE + 20200) {
  const az = s.az * DEG, el = s.el * DEG;
  const u = [Math.cos(el) * Math.sin(az), Math.cos(el) * Math.cos(az), Math.sin(el)];
  const rho = Math.sqrt(rSatKm * rSatKm - O.RE * O.RE * Math.cos(el) * Math.cos(el)) - O.RE * Math.sin(el);
  return { u, rho };
}
function solve4(A, b) {
  const n = b.length;
  const M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    if (Math.abs(M[piv][c]) < 1e-14) return null;
    [M[c], M[piv]] = [M[piv], M[c]];
    const d = M[c][c];
    for (let k = c; k <= n; k++) M[c][k] /= d;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = M[r][c];
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  return M.map((r) => r[n]);
}
export function invMatrix(A) {
  const n = A.length;
  const M = A.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    if (Math.abs(M[piv][c]) < 1e-14) return null;
    [M[c], M[piv]] = [M[piv], M[c]];
    const d = M[c][c];
    for (let k = 0; k < 2 * n; k++) M[c][k] /= d;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = M[r][c];
      for (let k = 0; k < 2 * n; k++) M[r][k] -= f * M[c][k];
    }
  }
  return M.map((r) => r.slice(n));
}
function dopFromH(H) {
  const n = 4;
  const N = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const row of H) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) N[i][j] += row[i] * row[j];
  const Q = invMatrix(N);
  if (!Q) return { GDOP: Infinity, PDOP: Infinity, HDOP: Infinity, VDOP: Infinity, TDOP: Infinity, Q: null };
  return {
    GDOP: Math.sqrt(Math.max(0, Q[0][0] + Q[1][1] + Q[2][2] + Q[3][3])),
    PDOP: Math.sqrt(Math.max(0, Q[0][0] + Q[1][1] + Q[2][2])),
    HDOP: Math.sqrt(Math.max(0, Q[0][0] + Q[1][1])),
    VDOP: Math.sqrt(Math.max(0, Q[2][2])),
    TDOP: Math.sqrt(Math.max(0, Q[3][3])),
    Q,
  };
}

export function solveGNSS(geomSats, pseudoranges, init = null, iters = 12) {
  const sats = geomSats.map((s) => {
    const g = satGeometry(s);
    return { u: g.u, rhoKm: g.rho, pos: g.u.map((v) => v * g.rho * 1000) };
  });
  let x = init ? [...init.pos] : [60, -45, 35], b = init ? init.b : 0;
  let converged = false;
  for (let it = 0; it < iters; it++) {
    const H = [], y = [];
    sats.forEach((s, i) => {
      const dx = s.pos[0] - x[0], dy = s.pos[1] - x[1], dz = s.pos[2] - x[2];
      const r = Math.sqrt(dx * dx + dy * dy + dz * dz);
      H.push([-dx / r, -dy / r, -dz / r, 1]);
      y.push(pseudoranges[i] - (r + b));
    });
    const HtH = Array.from({ length: 4 }, () => new Array(4).fill(0));
    const Hty = new Array(4).fill(0);
    for (let k = 0; k < H.length; k++) {
      for (let i = 0; i < 4; i++) {
        Hty[i] += H[k][i] * y[k];
        for (let j = 0; j < 4; j++) HtH[i][j] += H[k][i] * H[k][j];
      }
    }
    const delta = solve4(HtH, Hty);
    if (!delta) break;
    x = [x[0] + delta[0], x[1] + delta[1], x[2] + delta[2]];
    b += delta[3];
    if (Math.hypot(...delta) < 1e-4) { converged = true; break; }
  }
  // Son geometri ve DOP
  const Hsol = [];
  const residuals = [];
  sats.forEach((s, i) => {
    const dx = s.pos[0] - x[0], dy = s.pos[1] - x[1], dz = s.pos[2] - x[2];
    const r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    Hsol.push([-dx / r, -dy / r, -dz / r, 1]);
    residuals.push(pseudoranges[i] - (r + b));
  });
  const dop = dopFromH(Hsol);
  return { pos: x, b, dop, residuals, converged, sats };
}

function solveCase(geomKey, sigma, clockBias, seed, countCloud = 0) {
  const geom = GEOM[geomKey];
  const sats = geom.sats;
  const geo = sats.map((s) => satGeometry(s));
  const noise = (i) => sigma * gaussRand(seed * 13.7 + i * 5.3 + 1.1);
  const pr = geo.map((g, i) => g.rho * 1000 + clockBias + noise(i));
  const sol = solveGNSS(sats, pr);
  const hErr = Math.hypot(sol.pos[0], sol.pos[1]);
  const vErr = Math.abs(sol.pos[2]);
  const cloud = [];
  if (countCloud > 0) {
    for (let k = 0; k < countCloud; k++) {
      const prk = geo.map((g, i) => g.rho * 1000 + clockBias + sigma * gaussRand((seed + k + 1) * 17.3 + i * 7.9 + 2.3));
      const s2 = solveGNSS(sats, prk, { pos: sol.pos, b: sol.b }, 6);
      cloud.push({ e: s2.pos[0], n: s2.pos[1], u: s2.pos[2] });
    }
  }
  return { geom, sats, geo, pr, sol, hErr, vErr, cloud, clockErr: sol.b - clockBias };
}

const fmtM = (m) => Math.abs(m) < 10 ? `${fmtNum(m, 2)} m` : Math.abs(m) < 100 ? `${fmtNum(m, 1)} m` : `${fmtNum(m, 0)} m`;
const fmtDop = (v) => Number.isFinite(v) ? fmtNum(v, 2) : '∞';

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="GNSS trilaterasyon ve DOP laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-geom', 'Uydu geometrisi', Object.entries(GEOM).map(([k, v]) => ({ v: k, l: v.name })), 'good', { wide: true })}
      ${ctlSlider('r-noise', 'Ölçüm gürültüsü σ', 0.5, 15, 0.5, 5, (v) => `${fmtNum(v, 1)} m`)}
      ${ctlSlider('r-clock', 'Saat sapması c·δt', 0, 5000, 100, 1500, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('r-seed', 'Ölçüm tohumu', 1, 30, 1, 7, (v) => `#${v}`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-h', l: 'Yatay hata' },
        { id: 'ro-v', l: 'Dikey hata' },
        { id: 'ro-clk', l: 'Saat sapması kestirimi' },
        { id: 'ro-pdop', l: 'PDOP' },
        { id: 'ro-hdop', l: 'HDOP' },
        { id: 'ro-vdop', l: 'VDOP' },
        { id: 'ro-gdop', l: 'GDOP', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { geom: 'good', sigma: 5, clock: 1500, seed: 7 };
  bindSeg(root, 'seg-geom', state, 'geom');
  bindRange(root, 'r-noise', state, 'sigma', (v) => `${fmtNum(v, 1)} m`);
  bindRange(root, 'r-clock', state, 'clock', (v) => `${fmtNum(v, 0)} m`);
  bindRange(root, 'r-seed', state, 'seed', (v) => `#${v}`);
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  let cacheKey = '', cached = null;

  function draw(t) {
    prepare();
    labBg(ctx, '#6c8cff', '#5ad7e8');
    const accent = '#6c8cff', accent2 = '#5ad7e8', amber = '#f6b64e', green = '#6ee7a8', red = '#ff6b7a', violet = '#c4b5fd';
    const key = `${state.geom}|${state.sigma}|${state.clock}|${state.seed}`;
    if (key !== cacheKey) { cached = solveCase(state.geom, state.sigma, state.clock, state.seed, 26); cacheKey = key; }
    const c = cached;
    const d = c.sol.dop;

    ro('ro-h', fmtM(c.hErr));
    ro('ro-v', fmtM(c.vErr));
    ro('ro-clk', `${fmtM(c.sol.b)} (${fmtNum(c.sol.b / O.C_LIGHT * 1e3, 2)} µs)`);
    ro('ro-pdop', fmtDop(d.PDOP));
    ro('ro-hdop', fmtDop(d.HDOP));
    ro('ro-vdop', fmtDop(d.VDOP));
    ro('ro-gdop', fmtDop(d.GDOP));

    // ============ SOL: GÖKYÜZÜ GRAFİĞİ ============
    const L = { x: 14, y: 14, w: 606, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'UYDU GEOMETRİSİ · AZİMUT / ELEVASYON', L.x + 20, L.y + 26, { size: 10.6, family: 'mono', weight: 600, color: accent2, ls: 1.0 });
    const cx = L.x + 263, cy = L.y + 250, Rmax = 158;
    const polar = (az, el) => { const r = D.clamp((90 - el) / 90, 0, 1) * Rmax; const ar = az * DEG; return [cx + Math.sin(ar) * r, cy - Math.cos(ar) * r]; };
    [0, 30, 60].forEach((el) => {
      const rr = ((90 - el) / 90) * Rmax;
      D.circle(ctx, cx, cy, rr, { stroke: el === 0 ? 'rgba(226,238,252,0.36)' : 'rgba(255,255,255,0.1)', lw: el === 0 ? 1.7 : 1 });
      D.text(ctx, `${el}°`, cx + 6, cy - rr - 5, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.48)' });
    });
    ['K', 'D', 'G', 'B'].forEach((dir, i) => {
      const ang = i * Math.PI / 2;
      D.line(ctx, cx, cy, cx + Math.sin(ang) * Rmax, cy - Math.cos(ang) * Rmax, { color: 'rgba(255,255,255,0.09)', lw: 1 });
      D.text(ctx, dir, cx + Math.sin(ang) * (Rmax + 16), cy - Math.cos(ang) * (Rmax + 16) + 4, { size: 11, family: 'mono', weight: 700, color: 'rgba(232,242,255,0.72)', align: 'center' });
    });
    const satCols = [accent2, '#8fb4ff', green, amber, violet, '#ff9b6a'];
    c.sats.forEach((s, i) => {
      const az = s.az + 3 * Math.sin(t * 0.4 + i * 1.1);
      const [px, py] = polar(az, s.el);
      const col = satCols[i % satCols.length];
      D.line(ctx, cx, cy, px, py, { color: D.withAlpha(col, 0.28), lw: 1.2, dash: [3, 4] });
      D.circle(ctx, px, py, 8 + 2 * Math.sin(t * 3 + i), { fill: D.withAlpha(col, 0.22), stroke: D.withAlpha(col, 0.7), lw: 1.4 });
      D.glowDot(ctx, px, py, 3.6, col, 10, 0.95);
      D.text(ctx, `S${i + 1}`, px + 9, py - 6, { size: 9.4, family: 'mono', weight: 700, color: col });
    });
    D.glowDot(ctx, cx, cy, 4, '#fff', 12, 1);
    D.text(ctx, 'alıcı', cx, cy + 20, { size: 9, family: 'mono', color: 'rgba(226,238,252,0.7)', align: 'center' });
    // DOP özet kutusu
    const gdopCol = d.GDOP < 3 ? green : d.GDOP < 6 ? amber : red;
    D.panel(ctx, L.x + L.w - 168, L.y + 54, 152, 174, { fill: 'rgba(4,8,16,0.55)', stroke: D.withAlpha(gdopCol, 0.3), r: 12 });
    D.text(ctx, 'DOP', L.x + L.w - 154, L.y + 78, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.8 });
    D.text(ctx, fmtDop(d.GDOP), L.x + L.w - 30, L.y + 78, { size: 12, family: 'mono', weight: 700, color: gdopCol, align: 'right' });
    D.text(ctx, 'GDOP', L.x + L.w - 154, L.y + 102, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.45)' });
    [['PDOP', d.PDOP], ['HDOP', d.HDOP], ['VDOP', d.VDOP], ['TDOP', d.TDOP]].forEach((r, i) => {
      const yy = L.y + 130 + i * 24;
      D.text(ctx, r[0], L.x + L.w - 154, yy, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.7)' });
      D.text(ctx, fmtDop(r[1]), L.x + L.w - 30, yy, { size: 10.8, family: 'mono', weight: 600, color: r[1] < 3 ? green : r[1] < 6 ? amber : red, align: 'right' });
    });
    // Sol alt formül
    D.panel(ctx, L.x + 16, L.y + 396, L.w - 32, 80, { fill: 'rgba(4,8,16,0.55)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, 'ρᵢ = ‖rᵢ − r‖ + c·δt + εᵢ   ·   bilinmeyenler: x, y, z, δt', L.x + 30, L.y + 422, { size: 11.6, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, 'G = [−ûᵢᵀ  1]  ·  Q = (GᵀG)⁻¹  ·  GDOP = √tr(Q)', L.x + 30, L.y + 446, { size: 10.8, family: 'mono', color: accent2 });
    D.text(ctx, `ölçüm: ${state.sigma} m gürültü · ${c.sats.length} uydu · Gauss-Newton ${c.sol.converged ? 'yakınsadı' : 'yakınsamadı'}`, L.x + 30, L.y + 466, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });

    // ============ SAĞ: HATA SAÇILIMI + DOP ÇUBUKLARI ============
    const R = { x: 622, y: 14, w: 644, h: 492 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'KONUM ÇÖZÜMÜ VE HATA SAÇILIMI (Doğu–Kuzey)', R.x + 20, R.y + 26, { size: 10.6, family: 'mono', weight: 600, color: accent, ls: 0.9 });
    const px0 = R.x + 26, py0 = R.y + 46, pw = 330, ph = 260;
    D.panel(ctx, px0, py0, pw, ph, { fill: 'rgba(4,8,16,0.55)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    const pcx = px0 + pw / 2, pcy = py0 + ph / 2;
    // ölçek: bulut + 3σ*HDOP çemberi sığsın
    let ext = Math.max(4, 3 * state.sigma * D.clamp(d.HDOP || 10, 0.1, 80), c.hErr * 1.4);
    for (const pt of c.cloud) ext = Math.max(ext, Math.abs(pt.e) * 1.15, Math.abs(pt.n) * 1.15);
    ext = Math.min(ext, 2000);
    const pscale = (pw / 2 - 18) / ext;
    D.line(ctx, px0 + 12, pcy, px0 + pw - 12, pcy, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    D.line(ctx, pcx, py0 + 12, pcx, py0 + ph - 12, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    D.text(ctx, 'Doğu (m)', px0 + pw - 12, pcy - 8, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
    D.text(ctx, 'Kuzey', pcx + 6, py0 + 18, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.5)' });
    // 1σ / 3σ çemberleri
    [1, 3].forEach((k) => {
      const rr = Math.max(3, k * state.sigma * D.clamp(d.HDOP || 10, 0.1, 80) * pscale);
      D.circle(ctx, pcx, pcy, rr, { stroke: D.withAlpha(k === 1 ? green : amber, 0.55), lw: 1.3, dash: k === 1 ? [] : [5, 5] });
      D.text(ctx, `${k}σ`, D.clamp(pcx + rr + 4, px0 + 20, px0 + pw - 20), pcy - 4, { size: 8.2, family: 'mono', color: D.withAlpha(k === 1 ? green : amber, 0.8) });
    });
    // Monte Carlo bulutu
    c.cloud.forEach((pt, i) => {
      const x = pcx + D.clamp(pt.e, -ext * 1.2, ext * 1.2) * pscale, y = pcy - D.clamp(pt.n, -ext * 1.2, ext * 1.2) * pscale;
      D.circle(ctx, x, y, 2.3, { fill: accent2, alpha: 0.55 + 0.25 * Math.sin(t * 2 + i) });
    });
    // gerçek konum ve kestirim
    D.line(ctx, pcx - 7, pcy, pcx + 7, pcy, { color: '#fff', lw: 2 });
    D.line(ctx, pcx, pcy - 7, pcx, pcy + 7, { color: '#fff', lw: 2 });
    const ex = pcx + D.clamp(c.sol.pos[0], -ext * 1.2, ext * 1.2) * pscale, ey = pcy - D.clamp(c.sol.pos[1], -ext * 1.2, ext * 1.2) * pscale;
    D.glowDot(ctx, ex, ey, 5, amber, 12, 1);
    D.text(ctx, 'gerçek (0,0)', pcx + 10, pcy + 18, { size: 8.6, family: 'mono', color: 'rgba(230,240,252,0.75)' });
    D.text(ctx, `kestirim: D ${fmtM(c.sol.pos[0])}, K ${fmtM(c.sol.pos[1])}, U ${fmtM(c.sol.pos[2])}`, px0 + 14, py0 + ph - 16, { size: 9.2, family: 'mono', weight: 600, color: '#f4f8fd', maxWidth: pw - 28 });
    // ölçek çubuğu
    const nice = ext > 1000 ? 500 : ext > 200 ? 100 : ext > 60 ? 50 : ext > 20 ? 20 : ext > 8 ? 5 : 1;
    const barPx = nice * pscale;
    D.line(ctx, px0 + 14, py0 + 20, px0 + 14 + barPx, py0 + 20, { color: 'rgba(232,242,255,0.6)', lw: 2 });
    D.text(ctx, `${nice} m`, px0 + 18 + barPx, py0 + 23, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });

    // Sağ taraf: hata ve DOP çubukları + artıklar
    const bx = R.x + 376, bw = 244;
    D.text(ctx, 'HATA (gerçekleşen ölçüm)', bx, R.y + 58, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.5 });
    const errs = [
      { l: 'Yatay', v: c.hErr, ref: state.sigma * d.HDOP, c: accent2 },
      { l: 'Dikey', v: c.vErr, ref: state.sigma * d.VDOP, c: violet },
      { l: '|Saat|', v: Math.abs(c.clockErr), ref: state.sigma * d.TDOP, c: amber },
    ];
    const eMax = Math.max(1, ...errs.map((e) => Math.max(e.v, e.ref))) * 1.05;
    errs.forEach((e, i) => {
      const yy = R.y + 74 + i * 46;
      D.text(ctx, e.l, bx, yy + 12, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.82)' });
      D.text(ctx, `${fmtM(e.v)} (σ·DOP ${fmtM(e.ref)})`, bx + bw, yy + 12, { size: 8.8, family: 'mono', color: e.c, align: 'right' });
      D.roundRect(ctx, bx, yy + 20, bw, 11, 5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
      D.roundRect(ctx, bx, yy + 20, Math.max(2, bw * D.clamp(e.v / eMax, 0, 1)), 11, 5); ctx.fillStyle = D.withAlpha(e.c, 0.82); ctx.fill();
      // beklenen σ·DOP işareti
      const mx = bx + bw * D.clamp(e.ref / eMax, 0, 1);
      D.line(ctx, mx, yy + 17, mx, yy + 34, { color: D.withAlpha('#fff', 0.55), lw: 1.2 });
    });
    // DOP çubukları
    const dy0 = R.y + 222;
    D.text(ctx, 'DOP KATSAYILARI (log ölçek 1–50)', bx, dy0, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.5 });
    [['GDOP', d.GDOP], ['PDOP', d.PDOP], ['HDOP', d.HDOP], ['VDOP', d.VDOP]].forEach((r, i) => {
      const yy = dy0 + 16 + i * 26;
      const col = r[1] < 3 ? green : r[1] < 6 ? amber : red;
      D.text(ctx, r[0], bx, yy + 11, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.8)' });
      D.roundRect(ctx, bx + 52, yy + 2, bw - 110, 11, 5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
      const w = (bw - 110) * D.clamp((Math.log10(Math.max(1, r[1])) / Math.log10(50)), 0.02, 1) * (0.96 + 0.04 * Math.sin(t * 2 + i));
      D.roundRect(ctx, bx + 52, yy + 2, w, 11, 5); ctx.fillStyle = D.withAlpha(col, 0.82); ctx.fill();
      D.text(ctx, fmtDop(r[1]), bx + bw, yy + 11, { size: 10.4, family: 'mono', weight: 600, color: col, align: 'right' });
    });
    // Artıklar
    const ry0 = R.y + 348;
    D.text(ctx, 'SÖZDE MENZİL ARTIKLARI (m)', bx, ry0, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.5 });
    const resMax = Math.max(1, ...c.sol.residuals.map(Math.abs)) * 1.2;
    const zero = bx + bw / 2;
    c.sol.residuals.forEach((r, i) => {
      const yy = ry0 + 16 + i * 23;
      D.text(ctx, `S${i + 1}`, bx, yy + 9, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });
      const w = (bw - 44) / 2 * (r / resMax);
      D.roundRect(ctx, zero, yy, Math.max(2, Math.abs(w)), 10, 4); ctx.fillStyle = D.withAlpha(r >= 0 ? accent2 : amber, 0.78); ctx.fill();
      D.line(ctx, zero, yy - 2, zero, yy + 12, { color: 'rgba(255,255,255,0.2)', lw: 1 });
      D.text(ctx, `${r >= 0 ? '+' : ''}${fmtNum(r, 1)} m`, bx + bw, yy + 9, { size: 8.8, family: 'mono', color: 'rgba(226,238,252,0.8)', align: 'right' });
    });
    // alt not
    D.text(ctx, `gürültü katkısı: ${c.sats.length} uydu → çözüm 4 bilinmeyenli Gauss–Newton; bulut ${c.cloud.length} Monte Carlo örneği.`, R.x + 20, R.y + R.h - 12, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}

export const _test = { solveGNSS, GEOM, satGeometry, solveCase };
