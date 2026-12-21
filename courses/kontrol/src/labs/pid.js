// Lab 01 — PID Tezgâhı: DC motor hız modeli (FOPDT + yük bozucusu), gerçek zaman simülasyonu
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';
import { plotFrame, drawSeries, cursorLine, refLine } from './plotkit.js';
import { stepMetrics } from './calc.js';

// Motor modeli: G(s) = K/(T s + 1) · e^(−L s)  (hız çıkışı), yük bozucusu girişe eklenir
export const PID_PLANT = { K: 2.4, T: 0.42, L: 0.11, UMAX: 2.5, DIST_AT: 2.6 };
export const PID_DEFAULT = { kp: 1.2, ki: 2.0, kd: 0.1, n: 10, dist: 0.3 };

// Ziegler–Nichols basamak yanıtı önerisi (FOPDT: K, T, L)
export function znPid(plant = PID_PLANT) {
  const kp = (1.2 * plant.T) / (plant.K * plant.L);
  const ti = 2 * plant.L;
  const td = 0.5 * plant.L;
  return { kp, ki: kp / ti, kd: kp * td, ti, td };
}

/** Gerçek zaman simülasyonu: RK4 + gecikme tamponu + anti-windup geri hesaplama */
export function simulatePid(p, plant = PID_PLANT) {
  const { kp, ki, kd, n = 10, dist = 0, tEnd = 7, h = 0.0025, distAt = plant.DIST_AT } = p;
  const { K, T, L, UMAX } = plant;
  const delayN = Math.max(1, Math.round(L / h));
  const buf = new Array(delayN).fill(0);
  let bi = 0;
  const Tf = 0.25 / Math.max(1, n);
  const Tt = 0.2;
  let x = [0, 0, 0]; // y (hız), I (integral), fd (filtreli türev ölçümü)
  const ts = [], ys = [], us = [];
  const deriv = (t, s, ud) => {
    const [y, I, fd] = s;
    const e = 1 - y;
    const raw = kp * e + I - kd * fd;
    const sat = Math.max(-UMAX, Math.min(UMAX, raw));
    const d = t >= distAt ? dist : 0;
    const dy = (-y + K * (ud - d)) / T;
    const dI = ki * e + (sat - raw) / Tt;
    const dfd = (y - fd) / Tf;
    return [dy, dI, dfd];
  };
  const steps = Math.round(tEnd / h);
  for (let i = 0; i <= steps; i++) {
    const t = i * h;
    ts.push(t);
    ys.push(x[0]);
    // gecikmeli kontrol işareti
    const ud = buf[bi];
    const [y, I, fd] = x;
    const e = 1 - y;
    const raw = kp * e + I - kd * fd;
    const usat = Math.max(-UMAX, Math.min(UMAX, raw));
    us.push(usat);
    buf[bi] = usat; bi = (bi + 1) % delayN;
    // RK4
    const k1 = deriv(t, x, ud);
    const x2 = x.map((v, q) => v + (h / 2) * k1[q]);
    const k2 = deriv(t + h / 2, x2, ud);
    const x3 = x.map((v, q) => v + (h / 2) * k2[q]);
    const k3 = deriv(t + h / 2, x3, ud);
    const x4 = x.map((v, q) => v + h * k3[q]);
    const k4 = deriv(t + h, x4, ud);
    x = x.map((v, q) => v + (h / 6) * (k1[q] + 2 * k2[q] + 2 * k3[q] + k4[q]));
  }
  const m = stepMetrics(ts, ys, 1);
  const uAbsMax = Math.max(...us.map((v) => Math.abs(v)));
  // Bozucu sonrası toparlanma: |y−1| > %2 olduğu son an
  return {
    ts, ys, us, tEnd,
    overshoot: m.overshoot, settling: m.settling, rise: m.rise ?? 0,
    ess: Math.abs(1 - ys[ys.length - 1]),
    peak: m.peak, tPeak: m.tPeak, uMax: uAbsMax,
    saturated: uAbsMax >= UMAX - 1e-6,
  };
}

export function render(root, meta) {
  const zn = znPid();
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="PID Tezgâhı zaman cevabı laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-kp', 'Oransal kazanç Kp', 0, 5, 0.05, PID_DEFAULT.kp, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-ki', 'İntegral kazancı Ki', 0, 15, 0.1, PID_DEFAULT.ki, (v) => fmtNum(v, 1))}
      ${ctlSlider('r-kd', 'Türev kazancı Kd', 0, 1.5, 0.01, PID_DEFAULT.kd, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-n', 'Türev filtre N', 4, 20, 1, PID_DEFAULT.n, (v) => `${v}`)}
      ${ctlSlider('r-dist', 'Bozucu yük torku', 0, 1.2, 0.05, PID_DEFAULT.dist, (v) => fmtNum(v, 2))}
      <div class="ctl"><div class="ctl-label">Hazır ayarlar</div>
        <div class="seg lab-quick" role="group" aria-label="Hazır PID ayarları">
          <button type="button" data-pid="p">Yalnız P</button>
          <button type="button" data-pid="pi">PI</button>
          <button type="button" data-pid="zn">Z-N PID</button>
        </div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-overshoot', l: 'Aşma', big: true }, { id: 'ro-settle', l: 'Yerleşme (2%)', big: true }, { id: 'ro-rise', l: 'Yükselme %10–90' },
        { id: 'ro-ess', l: 'Kalıcı hata' }, { id: 'ro-umax', l: 'Tepe |u|' }, { id: 'ro-zn', l: 'Z-N önerisi' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { ...PID_DEFAULT };
  bindRange(root, 'r-kp', state, 'kp', (v) => fmtNum(v, 2));
  bindRange(root, 'r-ki', state, 'ki', (v) => fmtNum(v, 1));
  bindRange(root, 'r-kd', state, 'kd', (v) => fmtNum(v, 2));
  bindRange(root, 'r-n', state, 'n', (v) => `${v}`);
  bindRange(root, 'r-dist', state, 'dist', (v) => fmtNum(v, 2));

  const syncSliders = () => {
    const set = (id, v) => {
      const el = root.querySelector(`#${id}`); if (!el) return;
      el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    set('r-kp', state.kp); set('r-ki', state.ki); set('r-kd', state.kd);
  };
  root.querySelectorAll('.lab-quick button').forEach((btn) => btn.addEventListener('click', () => {
    const kind = btn.dataset.pid;
    if (kind === 'p') { Object.assign(state, { kp: 2.2, ki: 0, kd: 0 }); }
    else if (kind === 'pi') { Object.assign(state, { kp: 1.5, ki: 2.5, kd: 0 }); }
    else { Object.assign(state, { kp: Math.round(zn.kp * 100) / 100, ki: Math.round(zn.ki * 10) / 10, kd: Math.round(zn.kd * 100) / 100 }); }
    syncSliders();
  }));

  let cacheKey = '', sim = null;
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#b48cff', '#5ad7e8');
    const key = `${state.kp}|${state.ki}|${state.kd}|${state.n}|${state.dist}`;
    if (key !== cacheKey) { cacheKey = key; sim = simulatePid(state); }
    const S = sim;
    const accent = '#b48cff', accent2 = '#5ad7e8', good = '#6ee7a8', warn = '#fbbf24', bad = '#ff7a8a';

    ro('ro-overshoot', `${fmtNum(S.overshoot, 1)} %`);
    ro('ro-settle', S.settling > 0.01 ? `${fmtNum(S.settling, 2)} sn` : '—');
    ro('ro-rise', S.rise > 0.001 ? `${fmtNum(S.rise, 2)} sn` : '—');
    ro('ro-ess', fmtNum(S.ess, 3));
    ro('ro-umax', `${fmtNum(S.uMax, 2)}${S.saturated ? ' ⚠' : ''}`);
    ro('ro-zn', `Kp ${fmtNum(zn.kp, 2)} · Ki ${fmtNum(zn.ki, 1)} · Kd ${fmtNum(zn.kd, 2)}`);

    // ============ SOL: ZAMAN CEVABI ============
    const L = { x: 14, y: 12, w: 806, h: 400 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'MOTOR HIZ CEVABI  ω(t) — hedef 1,00', L.x + 18, L.y + 24, { size: 11.5, family: 'mono', weight: 600, color: accent, ls: 1.2 });
    D.text(ctx, `K = ${PID_PLANT.K} · T = ${PID_PLANT.T} sn · L = ${PID_PLANT.L} sn · Tf = ${fmtNum(0.25 / state.n, 3)} sn`, L.x + L.w - 18, L.y + 24, { size: 10.5, family: 'mono', color: 'rgba(208,224,244,0.5)', align: 'right' });
    const map = plotFrame(ctx, {
      x: L.x + 6, y: L.y + 36, w: L.w - 12, h: L.h - 42, tMin: 0, tMax: S.tEnd, yMin: -0.12, yMax: 1.55,
      xTicks: 7, yTicks: 5, xLabel: 'zaman (sn)', yLabel: 'hız ω', accent,
      yTickVals: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5], xTickVals: [0, 1, 2, 3, 4, 5, 6, 7], fmtY: (v) => fmtNum(v, 2), fmtX: (v) => `${v}`,
    });
    // ±%2 bant
    ctx.save(); ctx.fillStyle = D.withAlpha(good, 0.07); ctx.fillRect(map.mx(0), map.my(1.02), map.mx(7) - map.mx(0), map.my(0.98) - map.my(1.02)); ctx.restore();
    refLine(ctx, map, 1, 'rgba(255,255,255,0.5)', 'hedef 1,0', { dash: [6, 6] });
    // Yük bozucusu anı
    if (state.dist > 0.001) {
      D.line(ctx, map.mx(PID_PLANT.DIST_AT), map.py0, map.mx(PID_PLANT.DIST_AT), map.py1, { color: D.withAlpha(warn, 0.5), lw: 1.3, dash: [3, 5] });
      D.tag(ctx, map.mx(PID_PLANT.DIST_AT) + 6, map.py0 + 16, `bozucu −${fmtNum(state.dist, 2)}`, { color: warn, bg: 'rgba(8,13,24,0.86)', border: D.withAlpha(warn, 0.35), size: 10, padX: 6, padY: 3.5, r: 6 });
    }
    // Cevap eğrisi
    const pts = S.ts.map((tt, i) => [tt, S.ys[i]]);
    drawSeries(ctx, pts, map, accent, 2.8, { glow: 14 });
    // Tepe işareti
    if (S.overshoot > 1 && S.tPeak < 6.9) {
      D.circle(ctx, map.mx(S.tPeak), map.my(S.peak), 5, { fill: bad, stroke: '#fff', lw: 1.2 });
      D.text(ctx, `tepe ${fmtNum(S.peak, 3)}`, map.mx(S.tPeak) + 8, map.my(S.peak) - 8, { size: 10.5, family: 'mono', weight: 600, color: bad });
    }
    // Canlı tarama imleci
    const tc = D.mod(t * 0.16, 1.12) * S.tEnd;
    const ii = Math.min(S.ts.length - 1, Math.max(0, Math.round(tc / 0.0025)));
    const yy = Math.max(-0.12, Math.min(1.55, S.ys[ii]));
    cursorLine(ctx, map, tc, { color: accent2, label: `t=${fmtNum(tc, 2)} · ω=${fmtNum(S.ys[ii], 2)}` });
    D.glowDot(ctx, map.mx(tc), map.my(yy), 5.2, '#ffffff', 18, 1);
    D.glowDot(ctx, map.mx(tc), map.my(yy), 2.4, accent2, 10, 1);

    // ============ SAĞ ÜST: KONTROL İŞARETİ ============
    const R = { x: 832, y: 12, w: 434, h: 206 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'KONTROL İŞARETİ u(t) · doyum ±2,5', R.x + 16, R.y + 22, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.1 });
    const um = plotFrame(ctx, {
      x: R.x + 4, y: R.y + 30, w: R.w - 8, h: R.h - 34, tMin: 0, tMax: S.tEnd, yMin: -3.2, yMax: 3.2,
      xTicks: 7, yTicks: 2, accent: accent2, padLeft: 40, padBottom: 22, fmtX: (v) => `${v}`, fmtY: (v) => fmtNum(v, 0),
      yTickVals: [-2.5, 0, 2.5], xTickVals: [0, 1, 2, 3, 4, 5, 6, 7],
    });
    D.line(ctx, um.px0, um.my(2.5), um.px1, um.my(2.5), { color: D.withAlpha(bad, 0.5), lw: 1.2, dash: [4, 4] });
    D.line(ctx, um.px0, um.my(-2.5), um.px1, um.my(-2.5), { color: D.withAlpha(bad, 0.5), lw: 1.2, dash: [4, 4] });
    drawSeries(ctx, S.ts.map((tt, i) => [tt, S.us[i]]), um, accent2, 2.2, { glow: 8 });
    D.line(ctx, um.mx(tc), um.py0, um.mx(tc), um.py1, { color: D.withAlpha(accent2, 0.5), lw: 1.2, dash: [3, 5] });

    // ============ SAĞ ALT: TANI KARTI ============
    const C = { x: 832, y: 228, w: 434, h: 184 };
    D.panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'DENETLEYİCİ TANISI', C.x + 16, C.y + 23, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.2 });
    const rows = [
      ['Kp', fmtNum(state.kp, 2), accent, state.kp > 2.5 ? 'yüksek — salınım riski' : state.kp < 0.4 ? 'düşük — yavaş' : 'ölçülü'],
      ['Ki', fmtNum(state.ki, 1), accent2, state.ki > 6 ? 'yüksek — integral salınımı' : state.ki < 0.2 ? 'yok — kalıcı hata' : 'kalıcı hatayı kapatır'],
      ['Kd', fmtNum(state.kd, 2), good, state.kd > 0.7 ? 'yüksek — gürültü' : state.kd < 0.02 ? 'yok — az sönüm' : 'sönüm ekler'],
    ];
    rows.forEach((r, i) => {
      const y = C.y + 46 + i * 30;
      D.text(ctx, r[0], C.x + 18, y, { size: 12.5, family: 'mono', weight: 600, color: r[2] });
      D.text(ctx, r[1], C.x + 56, y, { size: 13, family: 'mono', weight: 600, color: '#f4f8ff' });
      D.text(ctx, r[3], C.x + C.w - 18, y, { size: 11.5, family: 'body', weight: 500, color: 'rgba(214,228,246,0.7)', align: 'right' });
    });
    const verdict = S.saturated ? { t: '⚠ Doyum devrede: tepe |u| 2,5 sınırında — anti-windup yükü paylaşıyor', c: warn }
      : S.overshoot > 45 ? { t: 'Aşma yüksek: Kp/Ki fazla ya da Kd yetersiz', c: bad }
      : S.ess > 0.02 ? { t: 'Kalıcı hata var: integral etkisi yetersiz', c: warn }
      : { t: 'Kararlı ve ölçülü cevap: hedefe ±%2 içinde oturuyor', c: good };
    D.text(ctx, verdict.t, C.x + 16, C.y + C.h - 16, { size: 11.5, weight: 600, color: verdict.c, maxWidth: C.w - 32 });

    // ============ ALT BİLGİ ŞERİDİ ============
    const y0 = 422;
    D.panel(ctx, 14, y0, 1252, 86, { fill: 'rgba(8,14,26,0.6)', stroke: 'rgba(255,255,255,0.075)', r: 14 });
    const notes = [
      ['Kp ↑', 'hızlanır, kalıcı hata küçülür; aşma ve salınım artar', accent],
      ['Ki ↑', 'kalıcı hatayı sıfırlar; faz gecikmesi ekler, windup riski', accent2],
      ['Kd ↑', 'sönüm ve faz marjı artar; gürültü ve doyum riski', good],
    ];
    notes.forEach((n, i) => {
      const x = 30 + i * 412;
      D.text(ctx, n[0], x, y0 + 31, { size: 16, family: 'display', weight: 600, color: n[2] });
      D.paragraph(ctx, n[1], x + 62, y0 + 25, 330, { size: 12, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.45, maxLines: 2 });
    });
    D.text(ctx, 'Bitirme projesi: Z-N önerisini yükleyip aşmayı ölçün; sonra Kp, Ki, Kd’yi tek tek ayarlayarak daha az aşma ve daha hızlı yerleşme elde edin.', 30, y0 + 72, { size: 11.5, family: 'mono', color: 'rgba(200,218,242,0.55)', maxWidth: 1210 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
