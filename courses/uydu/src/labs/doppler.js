// Lab 04 — Doppler Eğrisi & Alıcı (dairesel yörünge geçişi, gerçek radyal hız)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const DEG = Math.PI / 180;
const CARRIERS = {
  uhf: { name: 'UHF 437 MHz', fc: 437e6 },
  l1: { name: 'L1 1 575 MHz', fc: 1575.42e6 },
  s: { name: 'S 2,2 GHz', fc: 2200e6 },
  ku: { name: 'Ku 12 GHz', fc: 12e9 },
  ka: { name: 'Ka 20 GHz', fc: 20e9 },
};
function passWindow(alt, elMax, mask) {
  let tA = -2400, tB = 2400, foundA = false, foundB = false;
  for (let tau = -2400; tau <= 2400; tau += 5) {
    const st = O.passState(tau, alt, elMax);
    if (st.el >= mask) { if (!foundA) { tA = tau; foundA = true; } tB = tau; foundB = true; }
  }
  if (!foundA) return { tA: -100, tB: 100 };
  return { tA, tB };
}
const fmtKHz = (hz, digits = 2) => `${Math.abs(hz) >= 1000 ? `${fmtNum(hz / 1000, digits)} kHz` : `${fmtNum(hz, 0)} Hz`}`;
const fmtHz = (hz) => `${hz >= 0 ? '+' : ''}${Math.abs(hz) >= 1000 ? `${fmtNum(hz / 1000, 2)} kHz` : `${fmtNum(hz, 0)} Hz`}`;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Doppler eğrisi ve alıcı laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-carrier', 'Taşıyıcı frekansı', Object.entries(CARRIERS).map(([k, v]) => ({ v: k, l: v.name })), 'uhf', { wide: true })}
      ${ctlSlider('r-alt', 'Yörünge irtifası', 400, 1500, 10, 550, (v) => `${v} km`)}
      ${ctlSlider('r-el', 'Azami elevasyon', 10, 90, 1, 45, (v) => `${v}°`)}
      ${ctlSlider('r-mask', 'Elevasyon maskesi', 0, 20, 1, 5, (v) => `${v}°`)}
      ${ctlSlider('r-cfo', 'Alıcı LO hatası (CFO)', -25, 25, 0.5, 0, (v) => `${fmtNum(v, 1)} kHz`)}
      ${ctlToggle('t-corr', 'Doppler ön-düzeltmesi', true, 'TLE eğrisini uygula')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-max', l: 'Tepe Doppler' },
        { id: 'ro-rate', l: 'TCA Doppler eğimi' },
        { id: 'ro-dur', l: 'Geçiş süresi' },
        { id: 'ro-minrho', l: 'En kısa menzil' },
        { id: 'ro-fd', l: 'Anlık f_D' },
        { id: 'ro-rx', l: 'Alınan frekans' },
        { id: 'ro-res', l: 'Artık kayma', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { carrier: 'uhf', fc: 437e6, alt: 550, elMax: 45, mask: 5, cfoErr: 0, corr: true };
  bindSeg(root, 'seg-carrier', state, 'carrier', () => { state.fc = CARRIERS[state.carrier].fc; });
  bindRange(root, 'r-alt', state, 'alt', (v) => `${v} km`);
  bindRange(root, 'r-el', state, 'elMax', (v) => `${v}°`);
  bindRange(root, 'r-mask', state, 'mask', (v) => `${v}°`);
  bindRange(root, 'r-cfo', state, 'cfoErr', (v) => `${fmtNum(v, 1)} kHz`);
  bindToggle(root, 't-corr', state, 'corr');

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#6c8cff', '#5ad7e8');
    const accent = '#6c8cff', accent2 = '#5ad7e8', amber = '#f6b64e', green = '#6ee7a8', red = '#ff6b7a', violet = '#c4b5fd';
    const { tA, tB } = passWindow(state.alt, state.elMax, state.mask);
    const dur = tB - tA;
    const fdAt = (tau) => { const st = O.passState(tau, state.alt, state.elMax); return -(st.vr / O.C_LIGHT) * state.fc; }; // Hz
    let maxD = 0;
    for (let i = 0; i <= 100; i++) maxD = Math.max(maxD, Math.abs(fdAt(D.lerp(tA, tB, i / 100))));
    const fdPlus = fdAt(1), fdMinus = fdAt(-1);
    const rateTca = Math.abs(fdPlus - fdMinus) / 2; // Hz/s
    const stTca = O.passState(0, state.alt, state.elMax);
    const tauNow = D.lerp(tA, tB, D.mod(t / 12, 1));
    const stNow = O.passState(tauNow, state.alt, state.elMax);
    const fdNow = fdAt(tauNow);
    const cfoHz = state.cfoErr * 1000;
    const residual = (state.corr ? 0 : fdNow) + cfoHz;
    const rxMHz = (state.fc + fdNow) / 1e6;

    ro('ro-max', `±${fmtKHz(maxD)}`);
    ro('ro-rate', `${fmtNum(rateTca, 0)} Hz/s`);
    ro('ro-dur', `${fmtNum(dur / 60, 1)} dk`);
    ro('ro-minrho', `${fmtNum(stTca.rho, 0)} km`);
    ro('ro-fd', fmtHz(fdNow));
    ro('ro-rx', `${fmtNum(rxMHz, 4)} MHz`);
    ro('ro-res', fmtHz(residual));

    // ============ SOL: KUTUP DİYAGRAMI + GEOMETRİ ============
    const L = { x: 14, y: 14, w: 606, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'GEÇİŞ GEOMETRİSİ · AZİMUT / ELEVASYON', L.x + 20, L.y + 26, { size: 10.6, family: 'mono', weight: 600, color: accent2, ls: 1.0 });
    const cx = L.x + 286, cy = L.y + 244, Rmax = 160;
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
    // geçiş yayı
    const arc = [];
    for (let i = 0; i <= 180; i++) {
      const tau = D.lerp(tA, tB, i / 180);
      const st = O.passState(tau, state.alt, state.elMax);
      if (st.el >= state.mask) arc.push(polar(st.az, st.el));
    }
    if (arc.length > 2) D.polygon(ctx, arc, { fill: null, closed: false, stroke: D.withAlpha(amber, 0.85), lw: 2.8 });
    // TCA / uçlar
    const stA = O.passState(tA, state.alt, state.elMax), stB = O.passState(tB, state.alt, state.elMax);
    [[stA, 'AOS'], [stTca, 'TCA'], [stB, 'LOS']].forEach(([st, l]) => {
      const [px, py] = polar(st.az, Math.max(state.mask, st.el));
      D.circle(ctx, px, py, 4.8, { fill: l === 'TCA' ? green : accent2, stroke: '#07101a', lw: 1.3 });
      D.text(ctx, l, px + 8, py - 6, { size: 9.4, family: 'mono', weight: 700, color: l === 'TCA' ? green : accent2 });
    });
    // canlı uydu
    const [lx, ly] = polar(stNow.az, Math.max(0, stNow.el));
    D.circle(ctx, lx, ly, 10 + 3 * Math.sin(t * 4), { stroke: D.withAlpha('#fff', 0.4), lw: 1.4 });
    D.glowDot(ctx, lx, ly, 5, '#fff', 12, 1);
    O.drawDish(ctx, cx, cy + 4, 0.62, { color: amber, color2: accent2, rot: 0 });
    D.text(ctx, `${stNow.az.toFixed(0)}° / ${stNow.el.toFixed(0)}°`, D.clamp(lx + 10, L.x + 24, L.x + L.w - 70), D.clamp(ly + 18, L.y + 60, L.y + 440), { size: 9.6, family: 'mono', weight: 600, color: '#f4f8fd' });
    // sol alt okuma
    const infoY = L.y + 396;
    D.panel(ctx, L.x + 16, infoY, L.w - 32, 80, { fill: 'rgba(4,8,16,0.52)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, 'DAİRESEL YÖRÜNGE GEÇİŞİ · SABİT İSTASYON', L.x + 30, infoY + 20, { size: 8.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.6 });
    D.text(ctx, `v_radyal = ${stNow.vr >= 0 ? '+' : ''}${fmtNum(stNow.vr, 2)} km/s  ·  ρ = ${fmtNum(stNow.rho, 0)} km`, L.x + 30, infoY + 42, { size: 11.6, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, `f_D = −(v_r / c) · f_c   →  ${fmtHz(fdNow)}`, L.x + 30, infoY + 63, { size: 11, family: 'mono', color: accent2 });
    D.text(ctx, 'Yaklaşırken (v_r < 0) frekans artar, uzaklaşırken düşer.', L.x + 20, L.y + L.h - 12, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.52)' });

    // ============ SAĞ ÜST: DOPPLER EĞRİSİ ============
    const R1 = { x: 632, y: 14, w: 634, h: 282 };
    D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, `DOPPLER EĞRİSİ f_D(t) · ${CARRIERS[state.carrier].name}`, R1.x + 20, R1.y + 26, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 0.9 });
    const gx = R1.x + 86, gy = R1.y + 50, gw = R1.w - 120, gh = 184;
    const xOf = (tau) => gx + ((tau - tA) / dur) * gw;
    const yMid = gy + gh / 2;
    const yOf = (hz) => yMid - (hz / (maxD * 1.08)) * (gh / 2 - 8);
    D.panel(ctx, gx - 54, gy - 12, gw + 76, gh + 44, { fill: 'rgba(4,8,16,0.5)', stroke: 'rgba(255,255,255,0.06)', r: 12 });
    D.line(ctx, gx, yMid, gx + gw, yMid, { color: 'rgba(255,255,255,0.16)', lw: 1 });
    D.text(ctx, '0', gx - 10, yMid, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right', baseline: 'middle' });
    D.text(ctx, `+${fmtKHz(maxD, 1)}`, gx - 10, gy + 8, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right' });
    D.text(ctx, `−${fmtKHz(maxD, 1)}`, gx - 10, gy + gh - 8, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right' });
    const pts = [];
    for (let i = 0; i <= 160; i++) { const tau = D.lerp(tA, tB, i / 160); pts.push([xOf(tau), yOf(fdAt(tau))]); }
    D.polygon(ctx, pts, { fill: 'rgba(90,215,232,0.06)', stroke: accent2, lw: 2.8, closed: false });
    D.line(ctx, xOf(0), gy, xOf(0), gy + gh, { color: 'rgba(110,231,168,0.4)', lw: 1.2, dash: [4, 5] });
    D.text(ctx, 'TCA', xOf(0), gy + 14, { size: 9.4, family: 'mono', weight: 600, color: green, align: 'center' });
    D.text(ctx, 'AOS', gx, gy + gh + 20, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.48)' });
    D.text(ctx, 'LOS', gx + gw, gy + gh + 20, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
    D.text(ctx, 'süre (dk)', gx + gw, gy + gh + 34, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.42)', align: 'right' });
    const nx = xOf(tauNow), ny = yOf(fdNow);
    D.line(ctx, nx, gy, nx, gy + gh, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    D.glowDot(ctx, nx, ny, 5.2, '#fff', 14, 1);
    D.tag(ctx, D.clamp(nx, gx + 70, gx + gw - 70), D.clamp(ny + (ny < yMid ? -22 : 22), gy + 16, gy + gh - 12), fmtHz(fdNow), { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: D.withAlpha(accent2, 0.36), size: 9.6, align: 'center', upper: false });
    // tepe işaretleri
    [['+', maxD], ['−', -maxD]].forEach(([s, v]) => {
      let bestT = 0, bestV = 0;
      for (let i = 0; i <= 200; i++) { const tau = D.lerp(tA, tB, i / 200); const f = fdAt(tau); if (s === '+' ? f > bestV : f < bestV) { bestV = f; bestT = tau; } }
      D.circle(ctx, xOf(bestT), yOf(bestV), 4.2, { stroke: amber, lw: 1.6 });
    });

    // ============ SAĞ ALT: ALICI SPEKTRUMU ============
    const R2 = { x: 632, y: 310, w: 634, h: 196 };
    D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'ALICI SPEKTRUMU · TAŞIYICI İZİ ve CFO TELAFİSİ', R2.x + 20, R2.y + 24, { size: 10, family: 'mono', weight: 600, color: green, ls: 0.7 });
    const span = Math.max(maxD * 1.18, Math.abs(cfoHz) * 1.3, 2000);
    const sx0 = R2.x + 40, sy0 = R2.y + 46, sw = R2.w - 80, sh = 94;
    D.panel(ctx, sx0 - 10, sy0 - 8, sw + 20, sh + 38, { fill: 'rgba(4,8,16,0.55)', stroke: 'rgba(255,255,255,0.06)', r: 10 });
    const xOfOff = (off) => sx0 + ((off + span) / (2 * span)) * sw;
    const floorY = sy0 + sh - 22;
    // gürültü tabanı
    ctx.save();
    ctx.beginPath(); ctx.moveTo(sx0, floorY);
    for (let i = 0; i <= 140; i++) {
      const uu = i / 140;
      const yy = floorY - (4 + 5 * D.rand(i * 3.1 + Math.floor(t * 8) * 0.17)) - 2 * Math.sin(uu * 34 + t * 5);
      ctx.lineTo(sx0 + uu * sw, yy);
    }
    ctx.lineTo(sx0 + sw, sy0 + sh); ctx.lineTo(sx0, sy0 + sh); ctx.closePath();
    ctx.fillStyle = 'rgba(90,150,210,0.14)'; ctx.fill();
    ctx.strokeStyle = 'rgba(140,190,230,0.4)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
    D.line(ctx, xOfOff(0), sy0, xOfOff(0), sy0 + sh, { color: 'rgba(255,255,255,0.22)', lw: 1.2, dash: [3, 4] });
    D.text(ctx, 'merkez (1 450 MHz IF)', xOfOff(0), sy0 + sh + 18, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
    // ham konum (düzeltme kapalıysa veya referans için)
    const rawOff = fdNow + cfoHz;
    D.line(ctx, xOfOff(rawOff), sy0, xOfOff(rawOff), sy0 + sh, { color: D.withAlpha(amber, state.corr ? 0.35 : 0.65), lw: 1.2, dash: [3, 4] });
    // alınan taşıyıcı tepesi
    const peakOff = residual;
    const pxp = xOfOff(peakOff);
    const peakH = 62 + 6 * Math.sin(t * 2.4);
    const grad = ctx.createLinearGradient(pxp - 18, 0, pxp + 18, 0);
    grad.addColorStop(0, D.withAlpha(green, 0)); grad.addColorStop(0.5, D.withAlpha(green, 0.9)); grad.addColorStop(1, D.withAlpha(green, 0));
    ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(pxp - 26, sy0 + sh); ctx.lineTo(pxp - 7, sy0 + sh - peakH); ctx.lineTo(pxp, sy0 + sh - peakH - 8); ctx.lineTo(pxp + 7, sy0 + sh - peakH); ctx.lineTo(pxp + 26, sy0 + sh); ctx.closePath(); ctx.fill();
    D.glowDot(ctx, pxp, sy0 + sh - peakH - 8, 4, green, 12, 1);
    D.tag(ctx, D.clamp(pxp, sx0 + 76, sx0 + sw - 76), sy0 + 14, state.corr ? (Math.abs(residual) < 500 ? '✓ CFO kilitli' : `artık ${fmtHz(residual)}`) : `ham Doppler ${fmtHz(rawOff)}`, { color: '#07101a', bg: state.corr ? green : amber, size: 9.2, weight: 700, upper: false, align: 'center' });
    // ölçek uçları
    D.text(ctx, `−${fmtKHz(span, 1)}`, sx0, sy0 + sh + 18, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.45)' });
    D.text(ctx, `+${fmtKHz(span, 1)}`, sx0 + sw, sy0 + sh + 18, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'right' });
    D.text(ctx, state.corr ? 'Doppler ön-düzeltmesi açık: TLE eğrisi yerel osilatöre uygulanıyor; kalan kayma yalnızca LO hatası.' : 'Ön-düzeltme kapalı: taşıyıcı geçiş boyunca S eğrisi çizer, arama döngüsü zorlanır.', R2.x + 20, R2.y + R2.h - 8, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}

export const _test = { passWindow, CARRIERS };
