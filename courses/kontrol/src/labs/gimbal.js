// Lab 06 — Gimbal Stabilizasyon: iki eksenli gimbal, gövde hareketi bozucusu, PID + hız ileri beslemesi
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';
import { plotFrame, drawSeries, cursorLine, fmtTick } from './plotkit.js';

export const GIMBAL = { J: 0.012, b: 0.018, Kt: 0.5, UMAX: 24, TEND: 6, H: 0.002 };
export const GIMBAL_DEFAULT = { kp: 25, ki: 150, kd: 1.0, ff: 0.6, dist: 0.02, amp: 1.0 };

// Gövde (taşıyıcı) açı hareketi: az ve el için ikişer harmonik (rad)
export function baseMotion(t, amp = 1) {
  const az = amp * 0.030 * (Math.sin(2 * Math.PI * 0.7 * t) + 0.4 * Math.sin(2 * Math.PI * 1.9 * t + 0.6));
  const da = (w) => 2 * Math.PI * w * amp * 0.030;
  const azD = da(0.7) * Math.cos(2 * Math.PI * 0.7 * t) + 0.4 * da(1.9) * Math.cos(2 * Math.PI * 1.9 * t + 0.6);
  const azDD = -da(0.7) * 2 * Math.PI * 0.7 * Math.sin(2 * Math.PI * 0.7 * t) - 0.4 * da(1.9) * 2 * Math.PI * 1.9 * Math.sin(2 * Math.PI * 1.9 * t + 0.6);
  const el = amp * 0.022 * (Math.sin(2 * Math.PI * 0.55 * t + 0.4) + 0.5 * Math.sin(2 * Math.PI * 2.3 * t));
  const de = (w) => 2 * Math.PI * w * amp * 0.022;
  const elD = de(0.55) * Math.cos(2 * Math.PI * 0.55 * t + 0.4) + 0.5 * de(2.3) * Math.cos(2 * Math.PI * 2.3 * t);
  const elDD = -de(0.55) * 2 * Math.PI * 0.55 * Math.sin(2 * Math.PI * 0.55 * t + 0.4) - 0.5 * de(2.3) * 2 * Math.PI * 2.3 * Math.sin(2 * Math.PI * 2.3 * t);
  return { az, azD, azDD, el, elD, elDD };
}

function simAxis(params, axis) {
  const { kp, ki, kd, ff, dist, amp } = params;
  const { J, b, Kt, UMAX, TEND, H } = GIMBAL;
  const axisSign = axis === 'az' ? 1 : 0.8;
  // durum: [θ_in (rad), ω_in (rad/s), I (V)]
  let x = [0, 0, 0];
  const deriv = (t, s) => {
    const bm = baseMotion(t, amp);
    const qdd = axis === 'az' ? bm.azDD : bm.elDD, qd = axis === 'az' ? bm.azD : bm.elD;
    const dTorque = FFdist(t, dist, axisSign);
    const [th, w, I] = s;
    const e = -th;
    const uff = -ff * (J * qdd + b * qd) / Kt;
    const raw = kp * e + I - kd * w + uff;
    const sat = Math.max(-UMAX, Math.min(UMAX, raw));
    const dth = w;
    const dw = (-b * w + Kt * sat + dTorque + (J * qdd + b * qd)) / J;
    const dI = ki * e + (sat - raw) / 0.25;
    return [dth, dw, dI];
  };
  const ts = [], err = [], uu = [], base = [];
  const steps = Math.round(TEND / H);
  for (let i = 0; i <= steps; i++) {
    const t = i * H;
    ts.push(t); err.push(x[0]); base.push(axis === 'az' ? baseMotion(t, amp).az : baseMotion(t, amp).el);
    const bm = baseMotion(t, amp);
    const qdd = axis === 'az' ? bm.azDD : bm.elDD, qd = axis === 'az' ? bm.azD : bm.elD;
    const raw = kp * (-x[0]) + x[2] - kd * x[1] - ff * (J * qdd + b * qd) / Kt;
    const sat = Math.max(-UMAX, Math.min(UMAX, raw));
    uu.push(sat);
    const k1 = deriv(t, x);
    const x2 = x.map((v, q) => v + (H / 2) * k1[q]);
    const k2 = deriv(t + H / 2, x2);
    const x3 = x.map((v, q) => v + (H / 2) * k2[q]);
    const k3 = deriv(t + H / 2, x3);
    const x4 = x.map((v, q) => v + H * k3[q]);
    const k4 = deriv(t + H, x4);
    x = x.map((v, q) => v + (H / 6) * (k1[q] + 2 * k2[q] + 2 * k3[q] + k4[q]));
    if (Math.abs(x[0]) > 10 || !Number.isFinite(x[0])) break;
  }
  // 1.5 sn sonrası (geçici rejim sonrası) ölçüler
  const from = ts.findIndex((t) => t >= 1.5);
  let s2 = 0, peak = 0, n = 0;
  for (let i = from; i < err.length; i++) { s2 += err[i] * err[i]; peak = Math.max(peak, Math.abs(err[i])); n++; }
  return { ts, err, uu, base, rms: Math.sqrt(s2 / Math.max(1, n)) * 1000, peak: peak * 1000, uMax: Math.max(...uu.map(Math.abs)), sat: uu.some((u) => Math.abs(u) >= UMAX - 1e-6) };
}
function FFdist(t, dist, sign) {
  // sabit rüzgâr/kablo torku + 2.5 sn'de basamak yük
  return sign * (dist * (t >= 1.0 ? 1 : 0) + dist * 0.5 * (t >= 3.2 ? 1 : 0));
}

/** İki eksen simülasyonu; tüm ölçüler mrad */
export function simulateGimbal(p = GIMBAL_DEFAULT) {
  const az = simAxis(p, 'az');
  const el = simAxis(p, 'el');
  const rms = Math.sqrt((az.rms * az.rms + el.rms * el.rms) / 2);
  const peak = Math.max(az.peak, el.peak);
  return { az, el, ts: az.ts, rms, peak, sat: az.sat || el.sat, rmsAz: az.rms, rmsEl: el.rms, peakAz: az.peak, peakEl: el.peak };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Gimbal stabilizasyon laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-kp', 'Oransal kazanç Kp', 0, 250, 1, GIMBAL_DEFAULT.kp, (v) => fmtNum(v, 0))}
      ${ctlSlider('r-ki', 'İntegral kazancı Ki', 0, 2000, 10, GIMBAL_DEFAULT.ki, (v) => fmtNum(v, 0))}
      ${ctlSlider('r-kd', 'Türev kazancı Kd', 0, 30, 0.2, GIMBAL_DEFAULT.kd, (v) => fmtNum(v, 1))}
      ${ctlSlider('r-ff', 'İleri besleme (gövde hızı)', 0, 1.05, 0.01, GIMBAL_DEFAULT.ff, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-dist', 'Sabit bozucu tork (N·m)', 0, 0.06, 0.002, GIMBAL_DEFAULT.dist, (v) => fmtNum(v, 3))}
      ${ctlSlider('r-amp', 'Gövde sarsıntı genliği', 0, 1.5, 0.05, GIMBAL_DEFAULT.amp, (v) => `${fmtNum(v, 2)}×`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-rms', l: 'Bileşik RMS hata', big: true }, { id: 'ro-az', l: 'Az RMS / tepe (mrad)' }, { id: 'ro-el', l: 'El RMS / tepe (mrad)' },
        { id: 'ro-peak', l: 'Tepe |hata| (mrad)', big: true }, { id: 'ro-u', l: 'Tepe |u| (V) · doyum ±24' }, { id: 'ro-ff', l: 'İleri besleme' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { ...GIMBAL_DEFAULT };
  bindRange(root, 'r-kp', state, 'kp', (v) => fmtNum(v, 0));
  bindRange(root, 'r-ki', state, 'ki', (v) => fmtNum(v, 0));
  bindRange(root, 'r-kd', state, 'kd', (v) => fmtNum(v, 1));
  bindRange(root, 'r-ff', state, 'ff', (v) => fmtNum(v, 2));
  bindRange(root, 'r-dist', state, 'dist', (v) => fmtNum(v, 3));
  bindRange(root, 'r-amp', state, 'amp', (v) => `${fmtNum(v, 2)}×`);

  let cacheKey = '', sim = null;
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#e879f9', '#5ad7e8');
    const accent = '#e879f9', accent2 = '#5ad7e8', accent3 = '#b48cff', good = '#6ee7a8', warn = '#fbbf24', bad = '#ff7a8a';
    const key = `${state.kp}|${state.ki}|${state.kd}|${state.ff}|${state.dist}|${state.amp}`;
    if (key !== cacheKey) { cacheKey = key; sim = simulateGimbal(state); }
    const S = sim, TEND = GIMBAL.TEND;
    const errAz = S.az.err.map((v) => v * 1000), errEl = S.el.err.map((v) => v * 1000);

    // ============ SOL: NİŞANGAH (SPOT) ============
    const L = { x: 14, y: 12, w: 530, h: 494 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'NİŞANGAH — BAKIŞ HATASI (mrad)', L.x + 18, L.y + 25, { size: 11.5, family: 'mono', weight: 600, color: accent, ls: 1.1 });
    D.text(ctx, 'az yatay · el dikey', L.x + L.w - 18, L.y + 25, { size: 10.5, family: 'mono', color: 'rgba(208,224,244,0.52)', align: 'right' });
    const cx = L.x + L.w / 2, cy = L.y + 250;
    const R = 196; const spanMrad = Math.max(0.6, Math.min(40, Math.ceil(Math.max(S.peak * 1.25, 0.8) * 2) / 2));
    const pxPer = R / spanMrad;
    // retikül
    ctx.save();
    ctx.fillStyle = 'rgba(4,8,16,0.6)'; D.circle(ctx, cx, cy, R + 14, { fill: 'rgba(4,8,16,0.55)', stroke: 'rgba(255,255,255,0.1)', lw: 1.2 });
    [0.25, 0.5, 0.75, 1].forEach((f) => D.circle(ctx, cx, cy, R * f, { stroke: D.withAlpha(accent2, 0.2), lw: 1.1, dash: f === 0.5 ? [4, 6] : null }));
    D.line(ctx, cx - R - 8, cy, cx + R + 8, cy, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    D.line(ctx, cx, cy - R - 8, cx, cy + R + 8, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    D.circle(ctx, cx, cy, 4, { stroke: '#fff', lw: 1.6 });
    D.text(ctx, `retikül yarıçapı ±${fmtNum(spanMrad, 1)} mrad`, L.x + L.w - 22, L.y + 58, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(208,224,244,0.62)', align: 'right' });
    D.text(ctx, 'hedef (0,0)', cx + 10, cy - 10, { size: 10.5, family: 'mono', color: 'rgba(208,224,244,0.55)' });
    ctx.restore();
    // zamanla ilerleyen hüzme izi + canlı nokta (simülasyon üzerinde döngü)
    const tc = D.mod(t * 0.16, 1.08) * TEND;
    const idxC = Math.min(errAz.length - 1, Math.max(0, Math.round(tc / GIMBAL.H)));
    // iz (son 0.6 sn)
    const trailPts = [];
    for (let k = Math.max(0, idxC - 300); k <= idxC; k += 6) trailPts.push([cx + errAz[k] * pxPer, cy - errEl[k] * pxPer]);
    ctx.save();
    ctx.beginPath();
    trailPts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.strokeStyle = D.withAlpha(accent, 0.75); ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10; ctx.stroke();
    ctx.restore();
    const hx = cx + Math.max(-R - 8, Math.min(R + 8, errAz[idxC] * pxPer));
    const hy = cy - Math.max(-R - 8, Math.min(R + 8, errEl[idxC] * pxPer));
    // hüzme: alttan hedefe
    D.line(ctx, cx, cy + R + 44, hx, hy, { color: D.withAlpha(accent2, 0.35), lw: 1.6, dash: [6, 6] });
    D.glowDot(ctx, hx, hy, 5.5, '#ffffff', 18, 1);
    D.glowDot(ctx, hx, hy, 2.6, errAz[idxC] > 0 ? warn : accent2, 12, 1);
    // alt bilgi
    D.text(ctx, `t = ${fmtNum(tc, 2)} sn`, L.x + 22, L.y + L.h - 22, { size: 12, family: 'mono', weight: 600, color: '#f4f8ff' });
    D.text(ctx, `az ${fmtNum(errAz[idxC], 2)} mrad  ·  el ${fmtNum(errEl[idxC], 2)} mrad`, L.x + L.w - 22, L.y + L.h - 22, { size: 12, family: 'mono', weight: 600, color: accent2, align: 'right' });
    D.text(ctx, 'SİMÜLASYON: J = 0,012 kg·m² · b = 0,018 N·m·s/rad · Kt = 0,5 N·m/V', L.x + 22, L.y + L.h - 42, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.5)' });

    // ============ SAĞ ÜST: HATA ZAMAN SERİSİ ============
    const R1 = { x: 558, y: 12, w: 708, h: 268 };
    D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'BAKIŞ HATASI θ_in(t) — gövde hareketi + bozucu tork altında', R1.x + 18, R1.y + 24, { size: 11.2, family: 'mono', weight: 600, color: accent2, ls: 1.05 });
    const yL = Math.max(2, Math.ceil(Math.max(S.peakAz, S.peakEl, 1) * 1.1));
    const map = plotFrame(ctx, {
      x: R1.x + 6, y: R1.y + 32, w: R1.w - 12, h: 226, tMin: 0, tMax: TEND, yMin: -yL, yMax: yL,
      xTicks: 6, yTicks: 4, xLabel: 'zaman (sn)', yLabel: 'hata (mrad)', accent: accent2,
      padLeft: 48, padBottom: 22, fmtX: (v) => `${v}`, fmtY: (v) => fmtTick(v),
    });
    D.line(ctx, map.px0, map.my(0), map.px1, map.my(0), { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    const stride = 5;
    drawSeries(ctx, S.ts.filter((_, i) => i % stride === 0).map((tt, j) => [tt, errAz[j * stride]]), map, accent, 2.2, { glow: 8, maxPts: 700 });
    drawSeries(ctx, S.ts.filter((_, i) => i % stride === 0).map((tt, j) => [tt, errEl[j * stride]]), map, accent2, 2.2, { glow: 8, maxPts: 700 });
    D.text(ctx, 'az', map.px1 - 44, map.py0 + 16, { size: 12, family: 'mono', weight: 600, color: accent, align: 'right' });
    D.text(ctx, 'el', map.px1 - 10, map.py0 + 16, { size: 12, family: 'mono', weight: 600, color: accent2, align: 'right' });
    // t=1.0 ve 3.2 bozucu anları
    [[1.0, 'bozucu 1'], [3.2, 'bozucu 2']].forEach(([tt, lb]) => {
      if (state.dist > 0.0005) {
        D.line(ctx, map.mx(tt), map.py0, map.mx(tt), map.py1, { color: D.withAlpha(warn, 0.4), lw: 1.1, dash: [3, 5] });
        D.text(ctx, lb, map.mx(tt) + 5, map.py0 + 14, { size: 9.6, family: 'mono', color: D.withAlpha(warn, 0.8) });
      }
    });
    cursorLine(ctx, map, tc, { color: '#ffffff', label: `t=${fmtNum(tc, 2)}` });
    D.glowDot(ctx, map.mx(tc), map.my(Math.max(-yL, Math.min(yL, errAz[idxC]))), 4.4, '#ffffff', 14, 1);
    D.glowDot(ctx, map.mx(tc), map.my(Math.max(-yL, Math.min(yL, errEl[idxC]))), 4.4, accent2, 12, 1);

    // ============ SAĞ ALT: ÖLÇÜLER ============
    const R2 = { x: 558, y: 290, w: 708, h: 216 };
    D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'STABİLİZASYON BAŞARIMI  (1,5–6 sn arası)', R2.x + 18, R2.y + 25, { size: 11.2, family: 'mono', weight: 600, color: accent3, ls: 1.1 });
    const cards = [
      ['BİLEŞİK RMS', `${fmtNum(S.rms, 2)} mrad`, S.rms < 1 ? good : S.rms < 4 ? warn : bad],
      ['TEPE HATA', `${fmtNum(S.peak, 2)} mrad`, S.peak < 4 ? good : S.peak < 15 ? warn : bad],
      ['İLERİ BESLEME', `${fmtNum(state.ff, 2)}×`, state.ff > 0.9 ? good : accent2],
    ];
    cards.forEach((c, i) => {
      const x = R2.x + 18 + i * 232, y = R2.y + 40;
      D.panel(ctx, x, y, 218, 70, { fill: 'rgba(255,255,255,0.032)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
      D.text(ctx, c[0], x + 12, y + 20, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.56)', ls: 0.6 });
      D.text(ctx, c[1], x + 12, y + 50, { size: 24, family: 'display', weight: 600, color: c[2] });
    });
    // Eksen çubukları (log ölçek: 0.1 → 100 mrad)
    const bx = R2.x + 118, bw = R2.w - 118 - 96;
    const xlog = (v) => bx + (Math.max(0.05, Math.min(100, v)) / 100) ** 0.5 * bw;
    ['az', 'el'].forEach((ax, i) => {
      const y = R2.y + 128 + i * 34;
      const rmsV = i === 0 ? S.rmsAz : S.rmsEl, peakV = i === 0 ? S.peakAz : S.peakEl;
      D.text(ctx, `${ax.toUpperCase()} ekseni`, R2.x + 18, y + 16, { size: 11.5, family: 'mono', weight: 600, color: i === 0 ? accent : accent2 });
      D.roundRect(ctx, bx, y + 6, bw, 14, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      const col = i === 0 ? accent : accent2;
      ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 8;
      D.roundRect(ctx, bx, y + 6, Math.max(3, xlog(rmsV) - bx), 14, 5); ctx.fillStyle = D.withAlpha(col, 0.8); ctx.fill(); ctx.restore();
      D.line(ctx, xlog(peakV), y + 2, xlog(peakV), y + 24, { color: '#fff', lw: 2 });
      D.text(ctx, `RMS ${fmtNum(rmsV, 2)} · tepe ${fmtNum(peakV, 2)} mrad`, bx + bw, y + 16, { size: 10.8, family: 'mono', weight: 600, color: '#e8f1fc', align: 'right' });
    });
    D.text(ctx, `Profil: J = ${GIMBAL.J} kg·m² · b = ${GIMBAL.b} · Kt = ${GIMBAL.Kt} N·m/V · τ_f = 1/5 sn · doyum ±${GIMBAL.UMAX} V${S.sat ? ' · ⚠ DOYUM' : ''}`, R2.x + 18, R2.y + R2.h - 14, { size: 10, family: 'mono', color: S.sat ? warn : 'rgba(204,220,242,0.52)' });

    ro('ro-rms', `${fmtNum(S.rms, 2)} mrad`);
    ro('ro-az', `${fmtNum(S.rmsAz, 2)} / ${fmtNum(S.peakAz, 2)} mrad`);
    ro('ro-el', `${fmtNum(S.rmsEl, 2)} / ${fmtNum(S.peakEl, 2)} mrad`);
    ro('ro-peak', `${fmtNum(S.peak, 2)} mrad`);
    ro('ro-u', `${fmtNum(Math.max(S.az.uMax, S.el.uMax), 1)} V${S.sat ? ' ⚠' : ''}`);
    ro('ro-ff', `${fmtNum(state.ff, 2)}×`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
