// Lab 01 — Karıştırma Denklemi & J/S: kendini koruma / uzak destek, yakma menzili
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const VL = 520, VW = 1280;
const C = 299792458;
const fmtPower = (w) => {
  if (w >= 1000) return `${fmtNum(w / 1000, w >= 10000 ? 0 : 2)} kW`;
  if (w >= 1) return `${fmtNum(w, w >= 10 ? 1 : 2)} W`;
  if (w >= 1e-3) return `${fmtNum(w * 1000, 1)} mW`;
  return `${fmtNum(w * 1e6, 1)} µW`;
};
const fmtDistKm = (km) => (km < 1 ? `${fmtNum(km * 1000, 0)} m` : km < 10 ? `${fmtNum(km, 2)} km` : `${fmtNum(km, km < 100 ? 1 : 0)} km`);
const fmtDbm = (v) => `${v >= 0 ? '+' : '−'}${fmtNum(Math.abs(v), 1)} dBm`;
const logFmt = (v) => `${fmtNum(10 ** v, 10 ** v < 10 ? 2 : 1)} MHz`;
const kmFmt = (v) => fmtDistKm(10 ** v);
const pjFmt = (v) => fmtPower(10 ** v);

function compute(st) {
  const Pt = st.pt * 1000;                 // W
  const Gt = 10 ** (st.g / 10);            // lineer
  const lambda = C / (st.f * 1e9);
  const sigma = st.sigma;
  const Pj = 10 ** st.pjLog;
  const Gj = 10 ** (st.gj / 10);
  const Br = st.br * 1e6;
  const Bj = 10 ** st.bjLog * 1e6;
  const Rt = 10 ** st.rtLog * 1000;        // m
  const Rj = st.mode === 'self' ? Rt : 10 ** st.rjLog * 1000;
  const K = 10 ** (st.req / 10);
  const S = (Pt * Gt * Gt * lambda * lambda * sigma) / ((4 * Math.PI) ** 3 * Rt ** 4);
  const J = (Pj * Gj * Gt * lambda * lambda * (Br / Bj)) / ((4 * Math.PI) ** 2 * Rj ** 2);
  const js = J / S;
  const jsDb = 10 * Math.log10(js);
  const bwLoss = 10 * Math.log10(Br / Bj);
  const Rbt = st.mode === 'self'
    ? Math.sqrt((K * sigma * Pt * Gt * Bj) / (4 * Math.PI * Pj * Gj * Br))
    : ((K * sigma * Pt * Gt * Rj * Rj * Bj) / (4 * Math.PI * Pj * Gj * Br)) ** 0.25;
  const Sdbm = 10 * Math.log10(S * 1000);
  const Jdbm = 10 * Math.log10(J * 1000);
  return { Pt, Gt, lambda, Pj, Gj, Br, Bj, Rt, Rj, K, S, J, js, jsDb, bwLoss, Rbt, Sdbm, Jdbm };
}

function drawRadarIcon(ctx, x, y, col, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.lineCap = 'round';
  // kafes direk + dönen anten
  D.line(ctx, -12, 36, 0, -14, { color: col, lw: 2.2 });
  D.line(ctx, 12, 36, 0, -14, { color: col, lw: 2.2 });
  D.line(ctx, -8, 20, 8, 20, { color: col, lw: 1.6 });
  D.line(ctx, -5, 6, 5, 6, { color: col, lw: 1.6 });
  D.line(ctx, -9, 26, 6, 12, { color: col, lw: 1.4 });
  D.line(ctx, 9, 26, -6, 12, { color: col, lw: 1.4 });
  D.roundRect(ctx, -13, -28, 26, 15, 4); ctx.fillStyle = D.withAlpha(col, 0.22); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
  D.line(ctx, 0, -13, 0, -8, { color: col, lw: 2 });
  D.circle(ctx, 0, -30, 3, { fill: col });
  ctx.restore();
}

function drawTargetIcon(ctx, x, y, col, t, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); ctx.rotate(-0.09 + Math.sin(t * 1.1) * 0.03);
  ctx.beginPath();
  ctx.moveTo(-26, 0); ctx.lineTo(-6, -5); ctx.lineTo(4, -5); ctx.lineTo(10, -14); ctx.lineTo(15, -14);
  ctx.lineTo(14, -4); ctx.lineTo(25, -3); ctx.lineTo(30, 0); ctx.lineTo(25, 3); ctx.lineTo(14, 4);
  ctx.lineTo(15, 14); ctx.lineTo(10, 14); ctx.lineTo(4, 5); ctx.lineTo(-6, 5); ctx.closePath();
  ctx.fillStyle = D.withAlpha(col, 0.22); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

function drawJammerIcon(ctx, x, y, col, t, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  D.roundRect(ctx, -15, -11, 30, 22, 5); ctx.fillStyle = D.withAlpha(col, 0.16); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const ph = D.mod(t * 1.2 + i / 3, 1);
    ctx.globalAlpha = (1 - ph) * 0.75;
    ctx.beginPath(); ctx.arc(-18, 0, 8 + ph * 26, Math.PI * 0.62, Math.PI * 1.38); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  D.circle(ctx, 0, 0, 3, { fill: col });
  ctx.restore();
}

function drawNoiseBurst(ctx, x1, y1, x2, y2, t, col, strength) {
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const s = D.mod(i / 8 + t * 0.55, 1);
    const x = D.lerp(x1, x2, s), y = D.lerp(y1, y2, s);
    const j = Math.sin(t * 13 + i * 2.1) * 5;
    D.glowDot(ctx, x, y + j, 2.2, col, 10, 0.65 * D.clamp(strength) * Math.min(1, s * 8, (1 - s) * 5));
  }
  ctx.restore();
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Karıştırma denklemi ve J/S laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-mode', 'Geometri', [{ v: 'self', l: 'Kendini koruma' }, { v: 'standoff', l: 'Uzak destek' }], 'self', { wide: true })}
      ${ctlSlider('r-pt', 'Radar tepe gücü P_t', 10, 1000, 5, 100, (v) => `${fmtNum(v, 0)} kW`)}
      ${ctlSlider('r-g', 'Radar anten kazancı G', 20, 40, 0.5, 30, (v) => `${fmtNum(v, 1)} dBi`)}
      ${ctlSlider('r-f', 'Frekans f', 2, 18, 0.5, 10, (v) => `${fmtNum(v, 1)} GHz`)}
      ${ctlSlider('r-sigma', 'Hedef RCS σ', 0.1, 20, 0.1, 2, (v) => `${fmtNum(v, 1)} m²`)}
      ${ctlSlider('r-pj', 'Karıştırıcı gücü P_j', -2, 3, 0.05, 0, pjFmt)}
      ${ctlSlider('r-gj', 'Karıştırıcı kazancı G_j', 0, 25, 0.5, 10, (v) => `${fmtNum(v, 1)} dBi`)}
      ${ctlSlider('r-rt', 'Hedef mesafesi R_t', -0.3, 2.477, 0.01, 1.477, kmFmt)}
      <div id="wrap-rj">${ctlSlider('r-rj', 'Karıştırıcı mesafesi R_j', -0.3, 2.477, 0.01, 2.0, kmFmt)}</div>
      ${ctlSlider('r-br', 'Radar alıcı bandı B_r', 0.2, 20, 0.2, 1, (v) => `${fmtNum(v, 1)} MHz`)}
      ${ctlSlider('r-bj', 'Karıştırıcı bandı B_j', -0.3, 2.7, 0.05, 0, logFmt)}
      ${ctlSlider('r-req', 'Gerekli J/S eşiği', 0, 20, 0.5, 3, (v) => `+${fmtNum(v, 1)} dB`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-js', l: 'J/S @ R_t', big: true }, { id: 'ro-rbt', l: 'Yakma menzili R_bt', big: true },
        { id: 'ro-s', l: 'Yankı S' }, { id: 'ro-j', l: 'Karıştırma J' },
        { id: 'ro-bw', l: 'Bant kaybı B_r/B_j' }, { id: 'ro-eirp', l: 'Jammer EIRP' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { mode: 'self', pt: 100, g: 30, f: 10, sigma: 2, pjLog: 0, gj: 10, rtLog: 1.477, rjLog: 2.0, br: 1, bjLog: 0, req: 3 };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  const wrapRj = root.querySelector('#wrap-rj');
  const syncMode = () => {
    const self = state.mode === 'self';
    wrapRj.style.opacity = self ? '0.38' : '1';
    wrapRj.style.pointerEvents = self ? 'none' : 'auto';
  };
  bindSeg(root, 'seg-mode', state, 'mode', syncMode);
  bindRange(root, 'r-pt', state, 'pt', (v) => `${fmtNum(v, 0)} kW`);
  bindRange(root, 'r-g', state, 'g', (v) => `${fmtNum(v, 1)} dBi`);
  bindRange(root, 'r-f', state, 'f', (v) => `${fmtNum(v, 1)} GHz`);
  bindRange(root, 'r-sigma', state, 'sigma', (v) => `${fmtNum(v, 1)} m²`);
  bindRange(root, 'r-pj', state, 'pjLog', pjFmt);
  bindRange(root, 'r-gj', state, 'gj', (v) => `${fmtNum(v, 1)} dBi`);
  bindRange(root, 'r-rt', state, 'rtLog', kmFmt);
  bindRange(root, 'r-rj', state, 'rjLog', kmFmt);
  bindRange(root, 'r-br', state, 'br', (v) => `${fmtNum(v, 1)} MHz`);
  bindRange(root, 'r-bj', state, 'bjLog', logFmt);
  bindRange(root, 'r-req', state, 'req', (v) => `+${fmtNum(v, 1)} dB`);
  syncMode();

  function draw(t) {
    prepare();
    labBg(ctx, '#ff5d73', '#ffb347');
    const accent = '#ff5d73', accent2 = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', red = '#ff7a8a', violet = '#c4a1ff';
    const c = compute(state);
    const masked = c.jsDb >= state.req;

    ro('ro-js', `${c.jsDb >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.jsDb), 1)} dB${masked ? '' : ' · yakma'}`);
    ro('ro-rbt', fmtDistKm(c.Rbt / 1000));
    ro('ro-s', fmtDbm(c.Sdbm));
    ro('ro-j', fmtDbm(c.Jdbm));
    ro('ro-bw', `${fmtNum(c.bwLoss, 1)} dB (${fmtNum(c.Br / 1e6, 1)}/${fmtNum(c.Bj / 1e6, 1)} MHz)`);
    ro('ro-eirp', `${fmtDbm(10 * Math.log10(c.Pj * c.Gj * 1000))}`);

    // ================= SOL ÜST: GEOMETRİ =================
    const Gx = 18, Gy = 14, Gw = 592, Gh = 228;
    D.panel(ctx, Gx, Gy, Gw, Gh, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, state.mode === 'self' ? 'GEOMETRİ · KENDİNİ KORUMA (R_j = R_t)' : 'GEOMETRİ · UZAK DESTEK KARŞITI', Gx + 18, Gy + 23, { size: 10.8, family: 'mono', weight: 600, color: accent, ls: 1.15 });
    const rx = Gx + 86, ry = Gy + 130;
    const maxRange = Math.max(10, c.Rt / 1000, (state.mode === 'standoff' ? c.Rj / 1000 : 0)) * 1.12;
    const distToX = (km) => rx + 60 + (km / maxRange) * (Gw - 170);
    const tx = distToX(c.Rt / 1000);
    const jx = distToX(state.mode === 'self' ? c.Rt / 1000 : c.Rj / 1000);
    const jy = state.mode === 'self' ? ry - 4 : Gy + 176;
    const ty = ry - 6;
    // zemin çizgisi
    D.line(ctx, Gx + 24, ry + 34, Gx + Gw - 24, ry + 34, { color: 'rgba(255,255,255,0.10)', lw: 1.2 });
    // menzil çizgisi
    D.line(ctx, rx + 22, ty, tx, ty, { color: D.withAlpha(cyan, 0.28), lw: 1.4, dash: [4, 5] });
    // giden-dönen yankı paketleri
    const echoStrength = D.clamp(c.jsDb < state.req ? 1 : 0.35 + 0.25 * Math.sin(t * 2));
    for (let i = 0; i < 6; i++) {
      const s = D.mod(t * 0.28 + i / 6, 1);
      const ex = D.lerp(rx + 20, tx, s);
      D.glowDot(ctx, ex, ty - 12 * Math.sin(s * Math.PI), 2.8, cyan, 12, 0.8 * Math.min(1, s * 7, (1 - s) * 7));
      const s2 = D.mod(t * 0.28 + i / 6 + 0.5, 1);
      if (s2 > 0.5) {
        const bx = D.lerp(tx, rx + 20, (s2 - 0.5) * 2);
        D.glowDot(ctx, bx, ty + 10 * Math.sin((s2 - 0.5) * Math.PI), 2.3, D.withAlpha(cyan, 0.7), 10, 0.55 * echoStrength);
      }
    }
    if (state.mode === 'standoff') {
      D.line(ctx, jx, jy, rx + 20, ry - 36, { color: D.withAlpha(accent2, 0.28), lw: 1.4, dash: [3, 6] });
    }
    drawNoiseBurst(ctx, jx - 16, jy - 4, rx + 16, ry - 18, t, accent2, masked ? 1 : 0.55);
    drawRadarIcon(ctx, rx, ry, cyan, 0.95);
    drawTargetIcon(ctx, tx, ty, masked ? D.withAlpha('#ffd8de', 0.6) : '#ffffff', t, 0.95);
    if (state.mode === 'standoff') drawJammerIcon(ctx, jx, jy, accent2, t, 0.9);
    else drawJammerIcon(ctx, tx, ty - 44, accent2, t, 0.72);
    // etiketler
    D.tag(ctx, rx, Gy + Gh - 18, 'RADAR', { color: cyan, bg: 'rgba(8,14,26,0.85)', border: D.withAlpha(cyan, 0.35), size: 9.8, align: 'center' });
    D.text(ctx, `R_t = ${fmtDistKm(c.Rt / 1000)}`, (rx + tx) / 2, ty - 20, { size: 11.5, family: 'mono', weight: 600, color: '#e9f2fd', align: 'center' });
    D.tag(ctx, Math.min(tx, Gx + Gw - 58), Gy + Gh - 18, masked ? 'HEDEF MASKELİ' : 'HEDEF GÖRÜNÜR', { color: masked ? '#ffd0d6' : '#07130c', bg: masked ? 'rgba(56,12,18,0.9)' : green, border: masked ? D.withAlpha(red, 0.4) : null, size: 9.6, align: 'center', weight: 700 });
    if (state.mode === 'standoff') {
      D.text(ctx, `R_j = ${fmtDistKm(c.Rj / 1000)}`, (rx + jx) / 2 + 10, ry + 26, { size: 10.6, family: 'mono', color: accent2, align: 'center' });
    }
    // yakma menzili işareti
    const btX = distToX(c.Rbt / 1000);
    if (btX <= Gx + Gw - 30) {
      D.line(ctx, btX, Gy + 42, btX, ry + 30, { color: D.withAlpha(green, 0.65), lw: 1.6, dash: [5, 4] });
      D.text(ctx, `R_bt ${fmtDistKm(c.Rbt / 1000)}`, Math.min(btX + 6, Gx + Gw - 132), Gy + 58, { size: 10, family: 'mono', weight: 600, color: green });
    }

    // ================= SOL ALT: FORMÜL KARTI =================
    const Fx = 18, Fy = 254, Fw = 592, Fh = 248;
    D.panel(ctx, Fx, Fy, Fw, Fh, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'HESAP ADIMLARI', Fx + 18, Fy + 24, { size: 10.8, family: 'mono', weight: 600, color: accent, ls: 1.15 });
    const lines = [
      { k: '1 · YANKI S = P_t G² λ² σ / ((4π)³ R_t⁴)', v: fmtDbm(c.Sdbm), c: cyan },
      { k: '2 · KARIŞTIRMA J = P_j G_j G λ² (B_r/B_j) / ((4π)² R_j²)', v: fmtDbm(c.Jdbm), c: accent2 },
      { k: '3 · J/S = 4π·(P_j G_j / P_t G)·R_t²/σ · (B_r/B_j)'.replace('R_t²', state.mode === 'self' ? 'R_t²' : 'R_t⁴/R_j²'), v: `${c.jsDb >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.jsDb), 2)} dB`, c: masked ? accent : green },
    ];
    lines.forEach((ln, i) => {
      const yy = Fy + 58 + i * 42;
      D.text(ctx, ln.k, Fx + 18, yy, { size: 11.2, family: 'mono', color: 'rgba(214,228,247,0.7)' });
      D.text(ctx, ln.v, Fx + Fw - 18, yy, { size: 13.2, family: 'mono', weight: 600, color: ln.c, align: 'right' });
    });
    D.line(ctx, Fx + 18, Fy + 174, Fx + Fw - 18, Fy + 174, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const eqBt = state.mode === 'self' ? 'R_bt = √[ K·σ·P_t G·B_j / (4π·P_j G_j·B_r) ]' : 'R_bt = ⁴√[ K·σ·P_t G·R_j²·B_j / (4π·P_j G_j·B_r) ]';
    D.text(ctx, eqBt, Fx + 18, Fy + 199, { size: 11.6, family: 'mono', color: 'rgba(214,228,247,0.76)' });
    D.text(ctx, `K = ${fmtNum(c.K, 2)} (${fmtNum(state.req, 1)} dB)   →   R_bt = ${fmtDistKm(c.Rbt / 1000)}`, Fx + 18, Fy + 226, { size: 12.4, family: 'mono', weight: 600, color: green });

    // ================= SAĞ ÜST: J/S – MENZİL EĞRİSİ =================
    const Cx = 624, Cy = 14, Cw = 638, Ch = 350;
    D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'J/S – MENZİL EĞRİSİ (log ölçek)', Cx + 18, Cy + 23, { size: 10.8, family: 'mono', weight: 600, color: accent, ls: 1.15 });
    const px0 = Cx + 64, py0 = Cy + 50, pw = Cw - 94, ph = Ch - 102;
    const xLo = -0.3, xHi = 2.477; // log10 km
    const yLo = -20, yHi = 90;
    const X = (logKm) => px0 + ((D.clamp(logKm, xLo, xHi) - xLo) / (xHi - xLo)) * pw;
    const Y = (db) => py0 + ph - ((D.clamp(db, yLo, yHi) - yLo) / (yHi - yLo)) * ph;
    // ızgara + etiketler
    for (let k = 0; k <= 5; k++) {
      const db = yLo + (k * (yHi - yLo)) / 5;
      D.line(ctx, px0, Y(db), px0 + pw, Y(db), { color: 'rgba(255,255,255,0.055)', lw: 1 });
      D.text(ctx, `${db}`, px0 - 10, Y(db), { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.48)', align: 'right', baseline: 'middle' });
    }
    [0, 1, 2].forEach((lk) => {
      const xx = X(lk);
      D.line(ctx, xx, py0, xx, py0 + ph, { color: 'rgba(255,255,255,0.055)', lw: 1 });
      D.text(ctx, lk === 0 ? '1 km' : lk === 1 ? '10 km' : '100 km', xx, py0 + ph + 17, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.48)', align: 'center' });
    });
    D.text(ctx, 'J/S (dB)', px0, Cy + 44, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    D.text(ctx, 'R_t', px0 + pw, py0 + ph + 32, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    // eşik ve bölge dolgusu
    const yReq = Y(state.req);
    ctx.save();
    ctx.fillStyle = D.withAlpha(accent, 0.07);
    ctx.fillRect(px0, py0, pw, D.clamp(yReq - py0, 0, ph));
    ctx.restore();
    D.line(ctx, px0, yReq, px0 + pw, yReq, { color: D.withAlpha(accent2, 0.8), lw: 1.5, dash: [6, 5] });
    D.tag(ctx, px0 + pw - 8, yReq - 14, `Eşik +${fmtNum(state.req, 1)} dB`, { color: '#ffe4c2', bg: 'rgba(40,24,8,0.9)', border: D.withAlpha(accent2, 0.4), size: 9.4, align: 'right' });
    // J/S eğrisi: Rt değişkeni üzerinden sabit parametrelerle (jammer Rj sabit)
    const sample = (rtKm) => {
      const Rt = rtKm * 1000;
      const Gt = c.Gt, lambda = c.lambda;
      const S = (c.Pt * Gt * Gt * lambda * lambda * state.sigma) / ((4 * Math.PI) ** 3 * Rt ** 4);
      const Rj = state.mode === 'self' ? Rt : c.Rj;
      const J = (c.Pj * c.Gj * Gt * lambda * lambda * (c.Br / c.Bj)) / ((4 * Math.PI) ** 2 * Rj ** 2);
      return 10 * Math.log10(J / S);
    };
    ctx.save();
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 220; i++) {
      const lk = xLo + (i / 220) * (xHi - xLo);
      const db = sample(10 ** lk);
      const xx = X(lk), yy = Y(db);
      if (!started) { ctx.moveTo(xx, yy); started = true; } else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = accent; ctx.lineWidth = 2.8; ctx.lineJoin = 'round';
    ctx.shadowColor = accent; ctx.shadowBlur = 12; ctx.stroke();
    ctx.restore();
    // çalışma noktası
    const cx = X(state.rtLog), cy = Y(c.jsDb);
    D.line(ctx, cx, py0, cx, py0 + ph, { color: D.withAlpha(cyan, 0.45), lw: 1.3, dash: [4, 4] });
    D.line(ctx, px0, cy, px0 + pw, cy, { color: D.withAlpha(cyan, 0.28), lw: 1.2, dash: [3, 5] });
    const pulse = 0.6 + 0.4 * Math.sin(t * 3.2);
    D.circle(ctx, cx, cy, 7 + pulse * 4, { stroke: D.withAlpha(cyan, 0.45 * (1.2 - pulse)), lw: 1.4 });
    D.glowDot(ctx, cx, cy, 4.5, masked ? accent : green, 16, 1);
    D.tag(ctx, Math.min(cx + 12, px0 + pw - 62), Math.max(py0 + 12, cy - 16), `J/S ${fmtNum(c.jsDb, 1)} dB`, { color: '#eaf4ff', bg: 'rgba(8,14,26,0.92)', border: D.withAlpha(cyan, 0.35), size: 9.8, upper: false, ls: 0.1 });
    // yakma noktası
    const rbtLog = Math.log10(c.Rbt / 1000);
    if (rbtLog >= xLo && rbtLog <= xHi) {
      const bx = X(rbtLog), by = Y(state.req);
      D.glowDot(ctx, bx, by, 3.4, green, 12, 0.95);
      D.text(ctx, 'R_bt', bx, by + 20, { size: 9.6, family: 'mono', weight: 600, color: green, align: 'center' });
    }
    // dalga animasyonlu tarama noktası
    const scanLk = xLo + D.mod(t * 0.12, 1) * (xHi - xLo);
    const scanDb = sample(10 ** scanLk);
    D.glowDot(ctx, X(scanLk), Y(scanDb), 2.4, '#ffffff', 10, 0.45);

    // ================= SAĞ ALT: YAKMA KARTI =================
    const Bx = 624, By = 376, Bw = 638, Bh = 126;
    D.panel(ctx, Bx, By, Bw, Bh, { fill: 'rgba(5,10,20,0.66)', stroke: D.withAlpha(masked ? accent : green, 0.28), r: 16 });
    D.text(ctx, 'YAKMA MENZİLİ (BURN-THROUGH)', Bx + 18, By + 24, { size: 10.4, family: 'mono', weight: 600, color: accent2, ls: 1.05 });
    D.text(ctx, fmtDistKm(c.Rbt / 1000), Bx + 18, By + 68, { size: 31, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.7 });
    D.text(ctx, `içinde hedef görünür · dışında J/S eşiği aşıyor`, Bx + 18, By + 96, { size: 10.8, family: 'mono', color: 'rgba(212,226,246,0.58)' });
    // gauge: mevcut Rt ve Rbt konumu log eksende
    const gx0 = Bx + 330, gw = Bw - 360, gy = By + 54;
    D.text(ctx, `R_t = ${fmtDistKm(c.Rt / 1000)}`, gx0 + gw, By + 26, { size: 10.4, family: 'mono', weight: 600, color: masked ? accent : green, align: 'right' });
    D.roundRect(ctx, gx0, gy, gw, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.09)'; ctx.fill();
    const gFrac = (v) => D.clamp((Math.log10(v / 1000) - xLo) / (xHi - xLo), 0, 1);
    D.roundRect(ctx, gx0, gy, Math.max(3, gw * gFrac(c.Rbt / 1000)), 8, 4); ctx.fillStyle = D.withAlpha(green, 0.65); ctx.fill();
    D.line(ctx, gx0 + gw * gFrac(c.Rbt / 1000), gy - 7, gx0 + gw * gFrac(c.Rbt / 1000), gy + 15, { color: green, lw: 2 });
    D.circle(ctx, gx0 + gw * gFrac(c.Rt / 1000), gy + 4, 5.5, { fill: masked ? accent : green, stroke: '#0a0f1a', lw: 1.5 });
    D.text(ctx, '0,5 km', gx0, gy + 24, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.42)' });
    D.text(ctx, '300 km', gx0 + gw, gy + 24, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.42)', align: 'right' });
    const statusTxt = masked ? 'KARIŞTIRMA BASKIN' : 'RADAR YAKMA MENZİLİNDE';
    D.tag(ctx, gx0 + gw, By + 92, statusTxt, { color: masked ? '#ffd6dc' : '#07130c', bg: masked ? 'rgba(60,14,22,0.92)' : green, border: masked ? D.withAlpha(accent, 0.45) : null, size: 9.8, align: 'right', weight: 700 });
    // amaç: VW/VL kullanılmasın diye sessiz referans
    void VL; void VW;
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
