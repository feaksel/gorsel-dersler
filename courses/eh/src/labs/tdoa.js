// Lab 04 — TDOA/FDOA Konum Bulma: 4 sensör, hiperboller, hata elipsi, sürüklenebilir geometri
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const LW = 1280, LH = 520;
const C_KMS = 299792.458;
const C_MS = 299792458;
const MAP = { x: 22, y: 16, w: 850, h: 488 };
const WX0 = 0, WX1 = 100, WY0 = 0, WY1 = 70; // km dünyası (x sağa, y yukarı)
const DEFAULT_SENSORS = [{ x: 18, y: 14 }, { x: 82, y: 12 }, { x: 78, y: 58 }, { x: 20, y: 56 }];
const LINE_SENSORS = [{ x: 10, y: 35 }, { x: 36, y: 35 }, { x: 62, y: 35 }, { x: 88, y: 35 }];
// Deterministik ölçüm gürültüsü katsayıları (standart normal benzeri)
const GT = [-0.62, 0.41, 0.85];
const GF = [0.55, -0.74, 0.32];

function measure(sensors, em, vel, fcGHz) {
  const d = sensors.map((s) => Math.hypot(em.x - s.x, em.y - s.y));
  const tdoa = [1, 2, 3].map((i) => (d[i] - d[0]) / C_KMS); // saniye
  const lam = C_MS / (fcGHz * 1e9); // metre
  const fd = sensors.map((s) => {
    const dx = (em.x - s.x) * 1000, dy = (em.y - s.y) * 1000;
    const r = Math.max(1, Math.hypot(dx, dy));
    const vr = (dx * vel.x + dy * vel.y) / r; // radyal hız (m/s), sensörden yayıcıya doğru pozitif
    return -(vr / lam); // Hz
  });
  const fdoa = [1, 2, 3].map((i) => fd[i] - fd[0]);
  const tauMeas = tdoa.map((v, i) => v + GT[i] * 0.0 + 0); // gerçek (gürültü aşağıda eklenir)
  return { d, tdoa, fdoa, tauMeas, fd };
}

function predict(sensors, p, vel, fcGHz) {
  const d = sensors.map((s) => Math.hypot(p.x - s.x, p.y - s.y));
  const tdoa = [1, 2, 3].map((i) => (d[i] - d[0]) / C_KMS);
  const lam = C_MS / (fcGHz * 1e9);
  const fd = sensors.map((s) => {
    const dx = (p.x - s.x) * 1000, dy = (p.y - s.y) * 1000;
    const r = Math.max(1, Math.hypot(dx, dy));
    return -((dx * vel.x + dy * vel.y) / r) / lam;
  });
  const fdoa = [1, 2, 3].map((i) => fd[i] - fd[0]);
  return { d, tdoa, fdoa };
}

function solveGN(sensors, measured, vel, fcGHz, useFdoa, sigT, sigF) {
  const sigD = C_KMS * sigT; // km
  let px = 50 - 7, py = 34 + 8;
  for (let it = 0; it < 28; it++) {
    const pred = predict(sensors, { x: px, y: py }, vel, fcGHz);
    const res = [], J = [];
    for (let i = 0; i < 3; i++) {
      const h = (pred.d[i + 1] - pred.d[0] - (measured.tdoa[i] * C_KMS)) / sigD;
      res.push(h);
      // sayısal türev
      const eps = 0.02;
      const p2 = predict(sensors, { x: px + eps, y: py }, vel, fcGHz);
      const p3 = predict(sensors, { x: px, y: py + eps }, vel, fcGHz);
      J.push([((p2.d[i + 1] - p2.d[0]) - (pred.d[i + 1] - pred.d[0])) / (eps * sigD),
              ((p3.d[i + 1] - p3.d[0]) - (pred.d[i + 1] - pred.d[0])) / (eps * sigD)]);
    }
    if (useFdoa) {
      for (let i = 0; i < 3; i++) {
        res.push((pred.fdoa[i] - measured.fdoa[i]) / sigF);
        const eps = 0.02;
        const p2 = predict(sensors, { x: px + eps, y: py }, vel, fcGHz);
        const p3 = predict(sensors, { x: px, y: py + eps }, vel, fcGHz);
        J.push([(p2.fdoa[i] - pred.fdoa[i]) / (eps * sigF), (p3.fdoa[i] - pred.fdoa[i]) / (eps * sigF)]);
      }
    }
    let a = 1e-9, b = 0, d = 1e-9, g1 = 0, g2 = 0;
    for (let k = 0; k < J.length; k++) {
      a += J[k][0] * J[k][0]; b += J[k][0] * J[k][1]; d += J[k][1] * J[k][1];
      g1 += J[k][0] * res[k]; g2 += J[k][1] * res[k];
    }
    const det = a * d - b * b;
    if (Math.abs(det) < 1e-18) break;
    const sx = -(d * g1 - b * g2) / det;
    const sy = -(-b * g1 + a * g2) / det;
    const damp = 0.8;
    px = D.clamp(px + sx * damp, WX0 + 1, WX1 - 1);
    py = D.clamp(py + sy * damp, WY0 + 1, WY1 - 1);
    if (Math.hypot(sx, sy) < 1e-4) break;
  }
  return { x: px, y: py };
}

function covariance(sensors, em, vel, fcGHz, useFdoa, sigT, sigF) {
  const eps = 0.02;
  const sigD = C_KMS * sigT;
  const rows = [];
  const base = predict(sensors, em, vel, fcGHz);
  const px = predict(sensors, { x: em.x + eps, y: em.y }, vel, fcGHz);
  const py = predict(sensors, { x: em.x, y: em.y + eps }, vel, fcGHz);
  for (let i = 0; i < 3; i++) {
    rows.push([
      (((px.d[i + 1] - px.d[0]) - (base.d[i + 1] - base.d[0])) / eps) / sigD,
      (((py.d[i + 1] - py.d[0]) - (base.d[i + 1] - base.d[0])) / eps) / sigD,
    ]);
  }
  if (useFdoa) {
    for (let i = 0; i < 3; i++) {
      rows.push([(px.fdoa[i] - base.fdoa[i]) / eps / sigF, (py.fdoa[i] - base.fdoa[i]) / eps / sigF]);
    }
  }
  let a = 0, b = 0, d = 0;
  rows.forEach(([j0, j1]) => { a += j0 * j0; b += j0 * j1; d += j1 * j1; });
  const det = a * d - b * b;
  if (Math.abs(det) < 1e-16) return { a: 0, b: 0, d: 0, valid: false };
  const cxx = d / det, cxy = -b / det, cyy = a / det;
  const tr = cxx + cyy, diff = cxx - cyy, disc = Math.sqrt(diff * diff + 4 * cxy * cxy);
  const l1 = Math.max(0, (tr + disc) / 2), l2 = Math.max(0, (tr - disc) / 2);
  const ang = 0.5 * Math.atan2(2 * cxy, diff);
  return { cxx, cxy, cyy, l1, l2, ang, valid: true, sigmaMajorM: Math.sqrt(l1) * 1000, sigmaMinorM: Math.sqrt(l2) * 1000 };
}

// Marching squares: fn(x,y) = level eğrisinin segmentleri
function contourSegments(fn, level, nx, ny) {
  const segs = [];
  const val = (i, j) => fn(WX0 + (i / nx) * (WX1 - WX0), WY0 + (j / ny) * (WY1 - WY0));
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      const x0 = WX0 + (i / nx) * (WX1 - WX0), x1 = WX0 + ((i + 1) / nx) * (WX1 - WX0);
      const y0 = WY0 + (j / ny) * (WY1 - WY0), y1 = WY0 + ((j + 1) / ny) * (WY1 - WY0);
      const v00 = val(i, j) - level, v10 = val(i + 1, j) - level, v11 = val(i + 1, j + 1) - level, v01 = val(i, j + 1) - level;
      const pts = [];
      const lerp = (a, b) => a / (a - b);
      if ((v00 < 0) !== (v10 < 0)) pts.push([x0 + (x1 - x0) * lerp(v00, v10), y0]);
      if ((v10 < 0) !== (v11 < 0)) pts.push([x1, y0 + (y1 - y0) * lerp(v10, v11)]);
      if ((v11 < 0) !== (v01 < 0)) pts.push([x0 + (x1 - x0) * lerp(v01, v11), y1]);
      if ((v01 < 0) !== (v00 < 0)) pts.push([x0, y0 + (y1 - y0) * lerp(v00, v01)]);
      if (pts.length >= 2) segs.push([pts[0], pts[1]]);
    }
  }
  return segs;
}

function drawSensor(ctx, sx, sy, label, col, active) {
  ctx.save();
  D.circle(ctx, sx, sy, 12, { fill: 'rgba(8,14,26,0.92)', stroke: D.withAlpha(col, active ? 0.95 : 0.65), lw: active ? 2.4 : 1.6 });
  D.line(ctx, sx, sy + 7, sx, sy - 9, { color: col, lw: 2 });
  // anten yayları
  for (let i = 0; i < 2; i++) {
    ctx.strokeStyle = D.withAlpha(col, 0.6 - i * 0.18); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(sx, sy - 8, 5 + i * 4, -Math.PI * 0.78, -Math.PI * 0.22); ctx.stroke();
  }
  D.circle(ctx, sx, sy - 10, 2.2, { fill: col });
  D.text(ctx, label, sx, sy + 26, { size: 10, family: 'mono', weight: 600, color: col, align: 'center' });
  ctx.restore();
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="TDOA ve FDOA konum bulma laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-geom', 'Sensör geometrisi', [{ v: 'quad', l: 'Dörtgen (iyi)' }, { v: 'line', l: 'Tek hat (kötü)' }], 'quad', { wide: false })}
      ${ctlSlider('r-st', 'TDOA zaman hatası σ_t', 10, 600, 10, 100, (v) => `${fmtNum(v, 0)} ns`)}
      ${ctlSlider('r-sf', 'FDOA frekans hatası σ_f', 0.2, 20, 0.2, 2, (v) => `${fmtNum(v, 1)} Hz`)}
      ${ctlSlider('r-fc', 'Taşıyıcı frekans f_c', 1, 18, 0.5, 10, (v) => `${fmtNum(v, 1)} GHz`)}
      ${ctlSlider('r-speed', 'Yayıcı hızı v', 0, 300, 10, 120, (v) => `${fmtNum(v, 0)} m/s`)}
      ${ctlSlider('r-heading', 'Yayıcı yönü θ', 0, 360, 5, 35, (v) => `${fmtNum(v, 0)}°`)}
      ${ctlToggle('t-fdoa', 'FDOA ölçümü kullan', false, 'Sensörler arası Doppler farkı')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-tdoa', l: 'TDOA S1−S0' }, { id: 'ro-fdoa', l: 'FDOA S1−S0' },
        { id: 'ro-est', l: 'Kestirilen konum', big: true }, { id: 'ro-err', l: 'Konum hatası' },
        { id: 'ro-ell', l: '95% belirsizlik (büyük eksen)', big: true }, { id: 'ro-geom', l: 'Geometri' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare, canvas } = setupCanvas(root);
  const state = {
    geom: 'quad', sensors: DEFAULT_SENSORS.map((s) => ({ ...s })), emitter: { x: 52, y: 34 },
    sigTns: 100, sigFhz: 2, fc: 10, speed: 120, heading: 35, fdoa: false,
    drag: null, hover: null,
  };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  bindSeg(root, 'seg-geom', state, 'geom', () => {
    const src = state.geom === 'line' ? LINE_SENSORS : DEFAULT_SENSORS;
    state.sensors = src.map((s) => ({ ...s }));
  });
  bindRange(root, 'r-st', state, 'sigTns', (v) => `${fmtNum(v, 0)} ns`);
  bindRange(root, 'r-sf', state, 'sigFhz', (v) => `${fmtNum(v, 1)} Hz`);
  bindRange(root, 'r-fc', state, 'fc', (v) => `${fmtNum(v, 1)} GHz`);
  bindRange(root, 'r-speed', state, 'speed', (v) => `${fmtNum(v, 0)} m/s`);
  bindRange(root, 'r-heading', state, 'heading', (v) => `${fmtNum(v, 0)}°`);
  bindToggle(root, 't-fdoa', state, 'fdoa');

  // --- fare etkileşimi: sensör ve yayıcı sürükleme ---
  const toWorld = (ev) => {
    const r = canvas.getBoundingClientRect();
    const cx = ((ev.clientX - r.left) / r.width) * LW;
    const cy = ((ev.clientY - r.top) / r.height) * LH;
    const wx = WX0 + ((cx - MAP.x) / MAP.w) * (WX1 - WX0);
    const wy = WY0 + (1 - (cy - MAP.y) / MAP.h) * (WY1 - WY0);
    return { wx, wy, cx, cy };
  };
  const toScreen = (wx, wy) => ({
    x: MAP.x + ((wx - WX0) / (WX1 - WX0)) * MAP.w,
    y: MAP.y + (1 - (wy - WY0) / (WY1 - WY0)) * MAP.h,
  });
  canvas.style.cursor = 'grab';
  canvas.addEventListener('pointerdown', (ev) => {
    const q = toWorld(ev);
    if (q.cx < MAP.x || q.cx > MAP.x + MAP.w || q.cy < MAP.y || q.cy > MAP.y + MAP.h) return;
    let pick = null;
    state.sensors.forEach((s, i) => {
      const p = toScreen(s.x, s.y);
      if (Math.hypot(p.x - q.cx, p.y - q.cy) < 22) pick = { type: 'sensor', i };
    });
    const pe = toScreen(state.emitter.x, state.emitter.y);
    if (!pick && Math.hypot(pe.x - q.cx, pe.y - q.cy) < 22) pick = { type: 'emitter' };
    if (pick) { state.drag = pick; canvas.setPointerCapture?.(ev.pointerId); ev.preventDefault(); }
  });
  canvas.addEventListener('pointermove', (ev) => {
    const q = toWorld(ev);
    if (state.drag) {
      const clampW = { x: D.clamp(q.wx, 2, 98), y: D.clamp(q.wy, 2, 68) };
      if (state.drag.type === 'sensor') { state.sensors[state.drag.i].x = clampW.x; state.sensors[state.drag.i].y = clampW.y; }
      else { state.emitter.x = clampW.x; state.emitter.y = clampW.y; }
    }
  });
  const endDrag = () => { state.drag = null; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => { if (!state.drag) state.hover = null; });

  function draw(t) {
    prepare();
    labBg(ctx, '#ff5d73', '#6ee7a8');
    const accent = '#ff5d73', accent2 = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff', red = '#ff7a8a';
    const sigT = state.sigTns * 1e-9, sigF = state.sigFhz;
    const rad = (state.heading * Math.PI) / 180;
    const vel = { x: state.speed * Math.cos(rad), y: state.speed * Math.sin(rad) };
    const em = state.emitter, sensors = state.sensors;
    const trueM = measure(sensors, em, vel, state.fc);
    const meas = {
      tdoa: trueM.tdoa.map((v, i) => v + GT[i] * sigT),
      fdoa: trueM.fdoa.map((v, i) => v + GF[i] * sigF),
    };
    const est = solveGN(sensors, meas, vel, state.fc, state.fdoa, sigT, sigF);
    const cov = covariance(sensors, em, vel, state.fc, state.fdoa, sigT, sigF);
    const errM = Math.hypot(est.x - em.x, est.y - em.y) * 1000;
    const ell95 = cov.valid ? cov.sigmaMajorM * 2.4477 : Infinity;
    ro('ro-tdoa', `${fmtNum(meas.tdoa[0] * 1e6, 2)} µs`);
    ro('ro-fdoa', state.fdoa ? `${fmtNum(meas.fdoa[0], 1)} Hz` : 'kapalı');
    ro('ro-est', `${fmtNum(est.x, 1)}, ${fmtNum(est.y, 1)} km`);
    ro('ro-err', `${fmtNum(errM, 0)} m`);
    ro('ro-ell', cov.valid && isFinite(ell95) && ell95 < 1e6 ? `${fmtNum(ell95, 0)} m` : 'çok büyük');
    ro('ro-geom', state.geom === 'line' ? 'Tek hat · kötü GDOP' : (state.fdoa ? 'TDOA+FDOA' : 'TDOA (yetersiz)'));

    // ============ HARİTA PANELİ ============
    D.panel(ctx, MAP.x, MAP.y, MAP.w, MAP.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'KONUM HARİTASI · SENSÖRLERİ VE YAYICIYI SÜRÜKLEYİN', MAP.x + 18, MAP.y + 24, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    const mx0 = MAP.x + 42, my0 = MAP.y + 44, mw = MAP.w - 62, mh = MAP.h - 76;
    const SX = (wx) => mx0 + ((wx - WX0) / (WX1 - WX0)) * mw;
    const SY = (wy) => my0 + (1 - (wy - WY0) / (WY1 - WY0)) * mh;
    // arka ızgara
    ctx.save();
    ctx.beginPath(); ctx.rect(mx0, my0, mw, mh); ctx.clip();
    for (let x = 0; x <= 100; x += 10) {
      D.line(ctx, SX(x), my0, SX(x), my0 + mh, { color: x % 50 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.04)', lw: 1 });
      D.text(ctx, `${x}`, SX(x), my0 + mh + 15, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'center' });
    }
    for (let y = 0; y <= 70; y += 10) {
      D.line(ctx, mx0, SY(y), mx0 + mw, SY(y), { color: y % 50 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.04)', lw: 1 });
      if (y % 20 === 0) D.text(ctx, `${y}`, mx0 - 8, SY(y), { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'right', baseline: 'middle' });
    }
    D.text(ctx, 'km', mx0 + mw, my0 + mh + 26, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.4)', align: 'right' });

    // TDOA hiperbolleri (ölçülen değerlere göre)
    const hyperCols = [cyan, violet, accent2];
    for (let i = 0; i < 3; i++) {
      const S0 = sensors[0], Si = sensors[i + 1];
      const dx = Si.x - S0.x, dy = Si.y - S0.y;
      const base = Math.hypot(dx, dy);
      const dSigned = meas.tdoa[i] * C_KMS; // r_i - r_0
      const a = Math.abs(dSigned) / 2;
      const c = base / 2;
      if (a >= c * 0.999 || base < 1) continue;
      const b = Math.sqrt(Math.max(0, c * c - a * a));
      const mx = (S0.x + Si.x) / 2, my = (S0.y + Si.y) / 2;
      const ux = dx / base, uy = dy / base;
      const sign = -Math.sign(dSigned || 1);
      ctx.save();
      ctx.beginPath();
      let started = false;
      for (let k = -60; k <= 60; k++) {
        const u = k * 0.06;
        const lx = sign * a * Math.cosh(u), ly = b * Math.sinh(u);
        const wx = mx + lx * ux - ly * uy, wy = my + lx * uy + ly * ux;
        const px = SX(wx), py = SY(wy);
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = D.withAlpha(hyperCols[i], 0.55); ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 4]); ctx.stroke();
      ctx.restore();
    }
    // FDOA eş-frekans konturu (S1-S0)
    if (state.fdoa) {
      const fn = (x, y) => {
        const pred = predict(sensors, { x, y }, vel, state.fc);
        return pred.fdoa[0];
      };
      const segs = contourSegments(fn, meas.fdoa[0], 70, 46);
      ctx.save();
      ctx.strokeStyle = D.withAlpha(accent2, 0.58); ctx.lineWidth = 1.5;
      segs.forEach(([a, b]) => {
        ctx.beginPath(); ctx.moveTo(SX(a[0]), SY(a[1])); ctx.lineTo(SX(b[0]), SY(b[1])); ctx.stroke();
      });
      ctx.restore();
    }
    // hata elipsi (kestirim merkezli)
    if (cov.valid) {
      const cxp = SX(est.x), cyp = SY(est.y);
      const scaleX = mw / (WX1 - WX0) * 1000, scaleY = mh / (WY1 - WY0) * 1000; // metre→px (km→m)
      const semiMajPx = Math.sqrt(cov.l1) * 1000 * ((scaleX + scaleY) / 2);
      const semiMinPx = Math.sqrt(cov.l2) * 1000 * ((scaleX + scaleY) / 2);
      const ang = Math.atan2(-cov.ang, 1); // y ekseni ters
      const drawEll = (k, dash, fill) => {
        ctx.save();
        ctx.translate(cxp, cyp); ctx.rotate(-cov.ang);
        ctx.beginPath(); ctx.ellipse(0, 0, Math.min(semiMajPx * k, 3000), Math.min(semiMinPx * k, 3000), 0, 0, Math.PI * 2);
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        ctx.strokeStyle = D.withAlpha(cyan, dash ? 0.6 : 0.9); ctx.lineWidth = dash ? 1.4 : 1.8;
        if (dash) ctx.setLineDash([5, 4]);
        ctx.stroke(); ctx.restore();
      };
      drawEll(1, false, D.withAlpha(cyan, 0.08));
      drawEll(2.4477, true, null);
      void ang;
    }
    // sensörler
    sensors.forEach((s, i) => drawSensor(ctx, SX(s.x), SY(s.y), `S${i}`, i === 0 ? accent2 : cyan, state.drag?.type === 'sensor' && state.drag.i === i));
    // yayıcı hız oku + gerçek konum
    const ex = SX(em.x), ey = SY(em.y);
    const vLen = 34;
    const vx = Math.cos(rad) * vLen, vy = -Math.sin(rad) * vLen;
    D.arrow(ctx, ex, ey, ex + vx, ey + vy, { color: accent2, lw: 2, head: 7 });
    // yıldız işareti
    ctx.save(); ctx.translate(ex, ey);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const rr = i % 2 ? 4.5 : 10; const a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    ctx.closePath(); ctx.fillStyle = accent2; ctx.shadowColor = accent2; ctx.shadowBlur = 12; ctx.fill(); ctx.restore();
    D.text(ctx, 'YAYICI (gerçek)', ex + 14, ey - 14, { size: 9.2, family: 'mono', weight: 600, color: accent2 });
    // kestirim işareti
    const pxp = SX(est.x), pyp = SY(est.y);
    D.circle(ctx, pxp, pyp, 9, { stroke: accent, lw: 2.2 });
    D.line(ctx, pxp - 13, pyp, pxp - 5, pyp, { color: accent, lw: 1.8 });
    D.line(ctx, pxp + 5, pyp, pxp + 13, pyp, { color: accent, lw: 1.8 });
    D.line(ctx, pxp, pyp - 13, pxp, pyp - 5, { color: accent, lw: 1.8 });
    D.line(ctx, pxp, pyp + 5, pxp, pyp + 13, { color: accent, lw: 1.8 });
    D.line(ctx, ex, ey, pxp, pyp, { color: D.withAlpha(red, 0.65), lw: 1.4, dash: [3, 3] });
    D.text(ctx, 'KESTİRİM', pxp + 16, pyp + 30, { size: 9.2, family: 'mono', weight: 600, color: accent });
    // canlı tarama noktası
    const sweep = D.mod(t * 0.12, 1);
    D.circle(ctx, mx0 + sweep * mw, my0 + mh / 2, 42, { stroke: D.withAlpha(cyan, 0.06), lw: 1 });
    ctx.restore();
    // çizim çerçevesi
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.2; ctx.strokeRect(mx0, my0, mw, mh);
    // efsane
    const legY = MAP.y + MAP.h - 16;
    D.line(ctx, mx0, legY - 4, mx0 + 20, legY - 4, { color: cyan, lw: 2, dash: [5, 3] });
    D.text(ctx, 'TDOA hiperbolü', mx0 + 26, legY, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.7)' });
    D.line(ctx, mx0 + 128, legY - 4, mx0 + 148, legY - 4, { color: accent2, lw: 2 });
    D.text(ctx, state.fdoa ? 'FDOA konturu' : 'FDOA kapalı', mx0 + 154, legY, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.7)' });
    D.circle(ctx, mx0 + 268, legY - 4, 6, { stroke: cyan, lw: 1.4 });
    D.text(ctx, 'belirsizlik elipsi (1σ / %95)', mx0 + 280, legY, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.7)' });

    // ============ SAĞ ÜST: ÖZET ============
    const Rx = 892, Ry = 14, Rw = 370, Rh = 262;
    D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'KESTİRİM ÖZETİ', Rx + 18, Ry + 24, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    D.text(ctx, 'KONUM HATASI', Rx + 18, Ry + 52, { size: 9.4, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.8 });
    D.text(ctx, `${fmtNum(errM, 0)} m`, Rx + 18, Ry + 84, { size: 30, family: 'display', weight: 600, color: errM > ell95 && cov.valid ? red : '#f7f9fd', ls: -0.7 });
    D.text(ctx, cov.valid ? `95% elips büyük ekseni ${fmtNum(ell95, 0)} m` : 'geometri dejenere', Rx + 18, Ry + 106, { size: 10.6, family: 'mono', color: cov.valid ? cyan : red });
    D.line(ctx, Rx + 18, Ry + 122, Rx + Rw - 18, Ry + 122, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const rows = [
      ['Gerçek yayıcı', `${fmtNum(em.x, 1)}, ${fmtNum(em.y, 1)} km`, accent2],
      ['Kestirim', `${fmtNum(est.x, 1)}, ${fmtNum(est.y, 1)} km`, accent],
      ['TDOA S1−S0', `${fmtNum(meas.tdoa[0] * 1e6, 2)} µs`, cyan],
      ['FDOA S1−S0', state.fdoa ? `${fmtNum(meas.fdoa[0], 1)} Hz` : 'kapalı', violet],
    ];
    rows.forEach(([l, v, c], i) => {
      const yy = Ry + 148 + i * 25;
      D.text(ctx, l, Rx + 18, yy, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.62)' });
      D.text(ctx, v, Rx + Rw - 18, yy, { size: 11.2, family: 'mono', weight: 600, color: c, align: 'right' });
    });

    // ============ SAĞ ALT: DENKLEMLER ============
    const Fx = 892, Fy = 290, Fw = 370, Fh = 214;
    D.panel(ctx, Fx, Fy, Fw, Fh, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'DENKLEMLER & ÖLÇEK', Fx + 18, Fy + 24, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    const eq = [
      ['TDOA', 'Δd = c·(t_i − t_0)'],
      ['FDOA', 'Δf = f_d,i − f_d,0'],
      ['Doppler', 'f_d = −(v_r/λ),  λ = c/f_c'],
      ['Ölçüm hatası', `σ_d = c·σ_t = ${fmtNum(C_MS * sigT, 1)} m`],
    ];
    eq.forEach(([l, v], i) => {
      const yy = Fy + 56 + i * 34;
      D.text(ctx, l, Fx + 18, yy, { size: 9.4, family: 'mono', color: 'rgba(204,220,242,0.48)', ls: 0.5 });
      D.text(ctx, v, Fx + 18, yy + 15, { size: 11.4, family: 'mono', weight: 500, color: '#eef5fe' });
    });
    D.line(ctx, Fx + 18, Fy + 186, Fx + Fw - 18, Fy + 186, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, `Varyans: 1σ büyük=${cov.valid ? fmtNum(cov.sigmaMajorM, 0) : '—'} m · küçük=${cov.valid ? fmtNum(cov.sigmaMinorM, 0) : '—'} m`, Fx + 18, Fy + 203, { size: 9.4, family: 'mono', color: 'rgba(212,226,246,0.62)' });
    // geometrik seyreltme uyarısı
    if (state.geom === 'line') {
      D.tag(ctx, Fx + Fw - 14, Fy + 24, 'GDOP KÖTÜ', { color: '#2a0a0f', bg: red, size: 8.8, align: 'right', weight: 700 });
    } else if (!state.fdoa) {
      D.tag(ctx, Fx + Fw - 14, Fy + 24, 'FDOA KAPALI', { color: '#2a1c05', bg: accent2, size: 8.8, align: 'right', weight: 700 });
    }
    // sürükleme ipucu
    if (!state.drag) D.text(ctx, 'ipucu: sensörleri veya yıldızı sürükleyin', MAP.x + 18, MAP.y + 42, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.5)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
