// Lab 06 — Şebeke Bağlantılı İnverter & PLL Laboratuvarı
// SRF-PLL dinamik simülasyonu, P/Q akım referansları, akım sınırı ve LCL THD kestirimi.
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrapPi = (a) => { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; };
export const GRID = {
  Kp: 0.55, Ki: 42, L1: 2e-3, L2: 2e-3, Cf: 10e-6, Vdc: 400, f0: 50,
};
GRID.fres = (1 / TAU) * Math.sqrt((GRID.L1 + GRID.L2) / (GRID.L1 * GRID.L2 * GRID.Cf));

export function gridPowers(vd, vq, id, iq) {
  return { P: 1.5 * (vd * id + vq * iq), Q: 1.5 * (vq * id - vd * iq) };
}
export function gridThd(Ipeak, fsw) {
  const rippleSingle = GRID.Vdc / (4 * GRID.L1 * fsw);
  const atten = (GRID.fres / fsw) ** 2;
  const rippleGrid = rippleSingle * atten;
  return rippleGrid / (Math.max(1, Ipeak) * Math.sqrt(6));
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Şebeke bağlantılı inverter ve PLL laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-f', 'Şebeke frekansı f_g', 47.5, 52, 0.1, 50, (v) => `${fmtNum(v, 1)} Hz`)}
      ${ctlSlider('r-v', 'Şebeke gerilimi V_g (RMS)', 200, 260, 1, 230, (v) => `${v} V`)}
      ${ctlSlider('r-p', 'Aktif güç komutu P*', 0, 15, 0.5, 8, (v) => `${fmtNum(v, 1)} kW`)}
      ${ctlSlider('r-q', 'Reaktif güç komutu Q*', -5, 5, 0.25, 0, (v) => `${fmtNum(v, 2)} kvar`)}
      ${ctlSlider('r-imax', 'Akım sınırı I_max (tepe)', 15, 50, 1, 35, (v) => `${v} A`)}
      ${ctlSeg('r-fsw', 'Anahtarlama frekansı', [{ v: 5, l: '5 kHz' }, { v: 10, l: '10 kHz' }, { v: 20, l: '20 kHz' }], 10)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-pll', l: 'PLL durumu', big: true }, { id: 'ro-p', l: 'Aktif güç P', big: true },
        { id: 'ro-q', l: 'Reaktif güç Q' }, { id: 'ro-id', l: 'i_d' }, { id: 'ro-iq', l: 'i_q' },
        { id: 'ro-freq', l: 'PLL frekansı' }, { id: 'ro-thd', l: 'Şebeke akımı THD' }, { id: 'ro-fres', l: 'LCL rezonansı' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { f: 50, v: 230, p: 8, q: 0, imax: 35, fsw: 10 };
  bindRange(root, 'r-f', state, 'f', (v) => `${fmtNum(v, 1)} Hz`);
  bindRange(root, 'r-v', state, 'v', (v) => `${v} V`);
  bindRange(root, 'r-p', state, 'p', (v) => `${fmtNum(v, 1)} kW`);
  bindRange(root, 'r-q', state, 'q', (v) => `${fmtNum(v, 2)} kvar`);
  bindRange(root, 'r-imax', state, 'imax', (v) => `${v} A`);
  bindSeg(root, 'r-fsw', state, 'fsw', () => {}, Number);

  const sim = { thetaG: 0.7, thetaP: 0.0, omegaP: TAU * 50, integ: 0, t: 0, err: 0, vq: 0, vd: 0 };
  const hist = [];
  let lastNow = null;
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  const accent = '#ffb347', accent2 = '#38bdf8', cyan = '#38bdf8', green = '#4ade80', pink = '#f472b6';

  function step(dt) {
    const sub = 4, h = dt / sub;
    for (let s = 0; s < sub; s++) {
      const wg = TAU * state.f;
      sim.thetaG += wg * h;
      const Vm = state.v * Math.SQRT2;
      const dth = sim.thetaG - sim.thetaP;
      const vd = Vm * Math.cos(dth), vq = Vm * Math.sin(dth);
      sim.integ += GRID.Ki * vq * h;
      sim.integ = clamp(sim.integ, -400, 400);
      sim.omegaP = TAU * GRID.f0 + GRID.Kp * vq + sim.integ;
      sim.thetaP += sim.omegaP * h;
      sim.error = wrapPi(dth);
      sim.vd = vd; sim.vq = vq;
      sim.Vm = Vm;
      sim.t += h;
    }
    hist.push({ err: (sim.error * 180) / Math.PI, vq: sim.vq });
    if (hist.length > 320) hist.shift();
  }

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const Vm = state.v * Math.SQRT2;
    const idRef0 = (2 * state.p * 1000) / (3 * Vm);
    const iqRef0 = (-2 * state.q * 1000) / (3 * Vm);
    const mag0 = Math.hypot(idRef0, iqRef0);
    let id = idRef0, iq = iqRef0, limited = false;
    if (mag0 > state.imax) {
      // aktif güce öncelik: önce Q kısılır, sonra P
      limited = true;
      id = Math.min(idRef0, state.imax);
      const iqRoom = Math.sqrt(Math.max(0, state.imax * state.imax - id * id));
      iq = clamp(iqRef0, -iqRoom, iqRoom);
    }
    const { P, Q } = gridPowers(sim.vd, sim.vq, id, iq);
    const errDeg = (sim.error * 180) / Math.PI;
    const locked = Math.abs(errDeg) < 3 && Math.abs(sim.omegaP - TAU * state.f) < 3;
    const Ipeak = Math.hypot(id, iq);
    const thd = gridThd(Ipeak, state.fsw * 1e3);
    const freqP = sim.omegaP / TAU;
    ro('ro-pll', locked ? 'KİLİTLİ ✓' : `YAKALIYOR (${fmtNum(errDeg, 1)}°)`);
    ro('ro-p', `${fmtNum(P / 1000, 2)} kW`);
    ro('ro-q', `${fmtNum(Q / 1000, 2)} kvar`);
    ro('ro-id', `${fmtNum(id, 1)} A`);
    ro('ro-iq', `${fmtNum(iq, 1)} A`);
    ro('ro-freq', `${fmtNum(freqP, 2)} Hz`);
    ro('ro-thd', `%${fmtNum(thd * 100, 2)}`);
    ro('ro-fres', `${fmtNum(GRID.fres, 0)} Hz`);

    // ============ SOL: PLL HATA GEÇMİŞİ + DALGA FORMLARI ============
    const lx = 20, ly = 16, lw = 590, lh = 488;
    D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'SRF-PLL · FAZ HATASI (derece)', lx + 18, ly + 26, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
    D.circle(ctx, lx + lw - 96, ly + 22, 4.5, { fill: locked ? green : '#fbbf24' });
    D.text(ctx, locked ? 'KİLİTLİ' : 'GEÇİCİ', lx + lw - 86, ly + 26.5, { size: 10.4, family: 'mono', weight: 700, color: locked ? '#86efac' : '#fcd34d' });
    const hx = lx + 40, hy = ly + 44, hw = lw - 62, hh = 168;
    D.roundRect(ctx, hx, hy, hw, hh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.save(); D.roundRect(ctx, hx, hy, hw, hh, 8); ctx.clip();
    const errMin = -90, errMax = 90;
    const yE = (e) => hy + hh / 2 - (clamp(e, errMin, errMax) / 90) * (hh / 2 - 12);
    [-90, -45, 0, 45, 90].forEach((e) => {
      D.line(ctx, hx, yE(e), hx + hw, yE(e), { color: e === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.07)', lw: e === 0 ? 1.3 : 1, dash: e === 0 ? null : [3, 5] });
      D.text(ctx, `${e}°`, hx + 6, yE(e) - 5, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.45)' });
    });
    for (let i = 1; i < 8; i++) D.line(ctx, hx + (hw * i) / 8, hy, hx + (hw * i) / 8, hy + hh, { color: 'rgba(160,205,220,0.06)', lw: 1 });
    const n = hist.length;
    if (n > 2) {
      ctx.save();
      ctx.strokeStyle = accent; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const X = hx + (i / 319) * hw, Y = yE(hist[i].err);
        if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      }
      ctx.stroke(); ctx.restore();
      D.glowDot(ctx, hx + ((n - 1) / 319) * hw, yE(hist[n - 1].err), 4.4, '#ffffff', 12, 1);
    }
    ctx.restore();
    D.text(ctx, `f_grid=${fmtNum(state.f, 1)} Hz → f_PLL=${fmtNum(freqP, 2)} Hz · v_q=${fmtNum(sim.vq, 1)} V · v_d=${fmtNum(sim.vd, 1)} V`, lx + 38, ly + 232, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.6)' });

    // dalga formları
    D.text(ctx, 'ŞEBEKE GERİLİMİ v_a  ↔  ENJEKTE AKIM i_a', lx + 18, ly + 264, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.2 });
    const wx = lx + 34, wy = ly + 280, ww = lw - 56, wh = 174;
    D.roundRect(ctx, wx, wy, ww, wh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.save(); D.roundRect(ctx, wx, wy, ww, wh, 8); ctx.clip();
    const mid = wy + wh / 2;
    for (let i = 1; i < 10; i++) D.line(ctx, wx + (ww * i) / 10, wy, wx + (ww * i) / 10, wy + wh, { color: 'rgba(160,205,220,0.06)', lw: 1 });
    for (let j = 1; j < 4; j++) D.line(ctx, wx, wy + (wh * j) / 4, wx + ww, wy + (wh * j) / 4, { color: 'rgba(160,205,220,0.06)', lw: 1 });
    D.line(ctx, wx, mid, wx + ww, mid, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    const thElec = sim.thetaG;
    const span = TAU * 2;
    const sinV = (u) => Math.sin(thElec - span * (1 - u)) * 0.8;
    const sinI = (u) => {
      const th = thElec - span * (1 - u);
      const it = id * Math.cos(th) - iq * Math.sin(th); // PLL açısıyla enjekte (kilitliyken ~grid açısı)
      return (it / Math.max(1, state.imax)) * 0.72;
    };
    const sinIgrid = (u) => {
      // grid açısıyla faz farkı göstergesi: id, iq'yu PLL açısında kullan (küçük hata görünür)
      return sinI(u);
    };
    ctx.save();
    ctx.strokeStyle = D.withAlpha('#ffffff', 0.62); ctx.lineWidth = 2.2; ctx.setLineDash([6, 5]);
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) { const u = i / 240; const X = wx + u * ww, Y = mid - sinV(u) * (wh / 2 - 10); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.stroke(); ctx.restore();
    ctx.save();
    ctx.strokeStyle = accent2; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 12;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) { const u = i / 240; const X = wx + u * ww, Y = mid - sinIgrid(u) * (wh / 2 - 10); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.stroke(); ctx.restore();
    D.text(ctx, 'v_a', wx + 10, wy + 18, { size: 10.5, family: 'mono', weight: 700, color: '#ffffff' });
    D.text(ctx, 'i_a', wx + 10, wy + 36, { size: 10.5, family: 'mono', weight: 700, color: accent2 });
    D.text(ctx, `i_a = i_d·cosθ − i_q·sinθ (θ = PLL açısı)`, wx + ww - 10, wy + wh - 10, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
    ctx.restore();
    D.text(ctx, `PLL açısı θ = ${fmtNum(((sim.thetaP * 180 / Math.PI) % 360 + 360) % 360, 1)}° · şebeke açısı = ${fmtNum(((sim.thetaG * 180 / Math.PI) % 360 + 360) % 360, 1)}°`, lx + 34, ly + lh - 14, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.52)' });

    // ============ SAĞ: FAZÖR + GÜÇ + LCL ============
    const rx = 630, ry = 16, rw = 630, rh = 488;
    D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'd−q FAZÖR DÜZLEMİ · GERİLİM VE AKIM', rx + 18, ry + 26, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
    // fazör düzlemi (sol iç panel)
    const pcx = rx + 166, pcy = ry + 238, pR = 122;
    D.circle(ctx, pcx, pcy, pR + 14, { fill: 'rgba(255,255,255,0.018)', stroke: 'rgba(255,255,255,0.07)', lw: 1.2 });
    D.circle(ctx, pcx, pcy, pR, { stroke: D.withAlpha(green, 0.55), lw: 2, dash: [6, 5] });
    D.line(ctx, pcx - pR - 10, pcy, pcx + pR + 10, pcy, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    D.line(ctx, pcx, pcy + pR + 10, pcx, pcy - pR - 10, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    D.text(ctx, 'd', pcx + pR + 18, pcy + 4, { size: 11, family: 'mono', weight: 700, color: 'rgba(220,232,247,0.7)' });
    D.text(ctx, 'q', pcx + 4, pcy - pR - 18, { size: 11, family: 'mono', weight: 700, color: 'rgba(220,232,247,0.7)' });
    D.text(ctx, 'akım sınırı', pcx - pR * 0.72, pcy - pR * 0.76, { size: 9.2, family: 'mono', color: '#86efac' });
    // gerilim vektörü (normalize |v|/Vm)
    const vLen = pR * Math.min(1, Math.hypot(sim.vd, sim.vq) / Math.max(1, Vm));
    const vAng = Math.atan2(sim.vq, sim.vd);
    const vx = pcx + Math.cos(vAng) * vLen, vy = pcy - Math.sin(vAng) * vLen;
    D.arrow(ctx, pcx, pcy, vx, vy, { color: '#fde68a', lw: 3, head: 10 });
    D.text(ctx, 'v', vx + 8, vy - 6, { size: 12, family: 'mono', weight: 700, color: '#fde68a' });
    // akım vektörü (id yatay, iq dikey; ölçek Imax)
    const iLen = pR * Math.min(1, Ipeak / state.imax);
    const iAng = Math.atan2(iq, id);
    const ix = pcx + Math.cos(iAng) * iLen, iy = pcy - Math.sin(iAng) * iLen;
    D.arrow(ctx, pcx, pcy, ix, iy, { color: accent2, lw: 3.4, head: 11 });
    D.text(ctx, 'i', ix + 8, iy - 6, { size: 12, family: 'mono', weight: 700, color: accent2 });
    D.glowDot(ctx, pcx, pcy, 4, '#ffffff', 10, 0.9);
    D.text(ctx, '|v|/V_m', pcx, pcy + pR + 30, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });
    D.text(ctx, '|i|/I_max', pcx, pcy + pR + 46, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });

    // sağ iç sütun: P/Q metreleri + THD + LCL
    const colX = rx + 334, colW = rw - 358;
    D.text(ctx, 'AKTİF GÜÇ P', colX, ry + 62, { size: 10, family: 'mono', weight: 700, color: accent, ls: 1 });
    D.text(ctx, `${fmtNum(P / 1000, 2)} kW`, colX, ry + 90, { size: 24, family: 'display', weight: 600, color: '#f7fafd', ls: -0.6 });
    D.roundRect(ctx, colX, ry + 100, colW, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, colX, ry + 100, Math.max(1, colW * clamp(P / 15000, 0, 1)), 8, 4); ctx.fillStyle = accent; ctx.fill();
    D.text(ctx, `komut ${fmtNum(state.p, 1)} kW${limited ? ' · SINIRLI' : ''}`, colX, ry + 124, { size: 9.6, family: 'mono', color: limited ? '#fca5a5' : 'rgba(204,222,244,0.5)' });

    D.text(ctx, 'REAKTİF GÜÇ Q', colX, ry + 160, { size: 10, family: 'mono', weight: 700, color: pink, ls: 1 });
    D.text(ctx, `${Q >= 0 ? '+' : ''}${fmtNum(Q / 1000, 2)} kvar`, colX, ry + 188, { size: 24, family: 'display', weight: 600, color: '#f7fafd', ls: -0.6 });
    const qMid = colX + colW / 2;
    D.line(ctx, qMid, ry + 198, qMid, ry + 212, { color: 'rgba(255,255,255,0.4)', lw: 1.2 });
    D.roundRect(ctx, colX, ry + 201, colW, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const qFrac = clamp(Q / 5000, -1, 1);
    if (Math.abs(qFrac) > 0.01) {
      const qw = (colW / 2) * Math.abs(qFrac);
      D.roundRect(ctx, qFrac > 0 ? qMid : qMid - qw, ry + 201, Math.max(2, qw), 8, 4); ctx.fillStyle = pink; ctx.fill();
    }
    D.text(ctx, `komut ${fmtNum(state.q, 2)} kvar`, colX, ry + 225, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)' });

    // LCL ve THD bloğu
    D.line(ctx, rx + 22, ry + 300, rx + rw - 22, ry + 300, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'LCL FİLTRE VE HARMONİK BÜTÇESİ', rx + 18, ry + 326, { size: 10.4, family: 'mono', weight: 700, color: accent2, ls: 1.2 });
    const thdPct = thd * 100;
    D.text(ctx, `%${fmtNum(thdPct, 2)}`, rx + 18, ry + 366, { size: 30, family: 'display', weight: 600, color: thdPct < 5 ? '#f7fafd' : '#fca5a5', ls: -0.8 });
    D.text(ctx, 'akım THD (kestirim)', rx + 150, ry + 360, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.52)' });
    D.text(ctx, thdPct < 5 ? '✓ IEEE 519 akım sınırı (< %5) içinde' : '⚠ %5 üzeri: filtre/frekans artırılmalı', rx + 150, ry + 376, { size: 9.8, family: 'mono', weight: 600, color: thdPct < 5 ? '#86efac' : '#fca5a5' });
    D.roundRect(ctx, rx + 22, ry + 380, rw - 44, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, rx + 22, ry + 380, Math.max(2, (rw - 44) * clamp(thdPct / 5, 0, 1)), 8, 4); ctx.fillStyle = thdPct < 5 ? accent2 : '#ef4444'; ctx.fill();
    D.text(ctx, `L1 = 2 mH · L2 = 2 mH · C_f = 10 µF · f_res = ${fmtNum(GRID.fres, 0)} Hz · f_sw = ${state.fsw} kHz · V_dc = 400 V`, rx + 18, ry + 414, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.58)' });
    D.text(ctx, `THD ≈ [V_dc/(4·L1·f_sw)] · (f_res/f_sw)² / (I_tepe·√6)   ·   I_tepe = ${fmtNum(Ipeak, 1)} A`, rx + 18, ry + 434, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.46)' });
    D.text(ctx, `P = 1.5·(v_d i_d + v_q i_q) = ${fmtNum(P, 0)} W  ·  Q = 1.5·(v_q i_d − v_d i_q) = ${fmtNum(Q, 0)} var`, rx + 18, ry + 462, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  }

  let raf = 0;
  const loop = (now) => {
    if (lastNow === null) lastNow = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    step(dt);
    draw(now / 1000);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
