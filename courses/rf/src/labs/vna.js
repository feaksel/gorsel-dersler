// Lab 03 — VNA & S-Parametresi: SOLT/TRL kalibrasyonu, S11/S21, Smith izi, hata düzeltme
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH,
} from './common.js';
import { drawSmithGrid } from '../chapters/rf-common.js';
import { resonatorResponseDb, C0 } from '../data/rf-math.js';

const F_MIN = 2.2, F_MAX = 2.6;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="VNA ve S parametresi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-cal', 'Kalibrasyon durumu', [
        { v: 'ham', l: 'Ham (kalibrasyonsuz)' }, { v: 'solt', l: 'SOLT (konektör düzlemi)' }, { v: 'trl', l: 'TRL / de-embed (DUT düzlemi)' },
      ], 'ham', { wide: true })}
      ${ctlSlider('r-f0', 'Rezonans f₀', 2.2, 2.6, 0.005, 2.4, (v) => `${fmtNum(v, 3)} GHz`)}
      ${ctlSlider('r-q', 'Yüklü Q', 20, 200, 5, 60, (v) => `${fmtNum(v, 0)}`)}
      ${ctlSlider('r-il', 'Bant içi kayıp IL', 0.2, 5, 0.1, 1.2, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSlider('r-cable', 'Test kablosu uzunluğu', 0, 2, 0.05, 0.8, (v) => `${fmtNum(v, 2)} m`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-state', l: 'Kalibrasyon' }, { id: 'ro-s21', l: 'S₂₁ @ f₀' }, { id: 'ro-s11', l: 'S₁₁ @ f₀' },
        { id: 'ro-vswr', l: 'VSWR' }, { id: 'ro-rl', l: 'Dönüş kaybı' }, { id: 'ro-delay', l: 'Kablo gecikmesi (gidiş)' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { cal: 'ham', f0: 2.4, q: 60, il: 1.2, cable: 0.8 };
  bindRange(root, 'r-f0', state, 'f0', (v) => `${fmtNum(v, 3)} GHz`);
  bindRange(root, 'r-q', state, 'q', (v) => `${fmtNum(v, 0)}`);
  bindRange(root, 'r-il', state, 'il', (v) => `${fmtNum(v, 1)} dB`);
  bindRange(root, 'r-cable', state, 'cable', (v) => `${fmtNum(v, 2)} m`);
  bindSeg(root, 'seg-cal', state, 'cal', () => {});

  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };

  // Frekansa göre kalibre edilmiş S11/S21 (DUT düzlemi)
  function idealAt(f) {
    const bw = state.f0 / state.q;
    const s21 = resonatorResponseDb(f, state.f0, state.q, state.il);
    const rl = 16 - 10 * Math.log10(1 + Math.pow((f - state.f0) / bw, 2) * 4);
    const s11 = -Math.max(0.102, rl);
    return { s21, s11, bw };
  }
  function measuredAt(f) {
    const id = idealAt(f);
    const tau = state.cable / (0.66 * C0);
    const theta = -2 * Math.PI * f * 1e9 * tau; // kablo gidiş-dönüş fazı
    const cableLoss = 0.35 * state.cable;
    if (state.cal === 'trl') return { ...id, refl: { re: Math.pow(10, id.s11 / 20) * Math.cos(-2 * Math.atan(state.q * (f - state.f0) / state.f0)), im: Math.pow(10, id.s11 / 20) * Math.sin(-2 * Math.atan(state.q * (f - state.f0) / state.f0)) }, visS21: id.s21, visS11: id.s11 };
    if (state.cal === 'solt') {
      // VNA iç hataları düzeltildi; kablo hâlâ ölçüm düzleminde
      const s21 = id.s21 - cableLoss;
      const s11 = id.s11 + 0.7 * Math.sin(theta * 2);
      const g = Math.pow(10, id.s11 / 20);
      const baseAng = -2 * Math.atan(state.q * (f - state.f0) / state.f0);
      return { ...id, visS21: s21, visS11: s11, refl: { re: g * Math.cos(baseAng + theta), im: g * Math.sin(baseAng + theta) } };
    }
    // Ham: yönlülük, izleme hatası ve kablo
    const s21 = id.s21 - cableLoss + 1.3 * Math.sin((f - F_MIN) * 34) - 0.5;
    // yansıma: doğrusal toplam + yönlülük tabanı
    const gI = Math.pow(10, id.s11 / 20);
    const ph = -2 * Math.atan(state.q * (f - state.f0) / state.f0) + theta;
    const errG = 0.035 * (1 + 0.6 * Math.sin((f - F_MIN) * 47 + 0.8));
    const refl = { re: gI * Math.cos(ph) + errG * Math.cos((f - F_MIN) * 9), im: gI * Math.sin(ph) + errG * Math.sin((f - F_MIN) * 9) };
    const gM = Math.hypot(refl.re, refl.im);
    const s11 = 20 * Math.log10(Math.max(1e-4, gM));
    return { ...id, visS21: s21, visS11: s11, refl };
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#22d3ee', '#a78bfa');
    const a = '#22d3ee', b = '#a78bfa', amber = '#fbbf24', green = '#34e7a8', red = '#fb7185';
    const tau = state.cable / (0.66 * C0);
    const id0 = idealAt(state.f0);
    const m0 = measuredAt(state.f0);
    const gM = Math.pow(10, m0.visS11 / 20);
    const vswr = (1 + Math.min(0.999, gM)) / (1 - Math.min(0.999, gM));
    const calName = state.cal === 'ham' ? 'Ham ölçüm' : state.cal === 'solt' ? 'SOLT (konektör)' : 'TRL / de-embed';
    ro('ro-state', calName);
    ro('ro-s21', `${fmtNum(m0.visS21, 2)} dB`);
    ro('ro-s11', `${fmtNum(m0.visS11, 2)} dB`);
    ro('ro-vswr', vswr > 40 ? '∞' : fmtNum(vswr, 2));
    ro('ro-rl', m0.visS11 < -0.01 ? `${fmtNum(-m0.visS11, 2)} dB` : '—');
    ro('ro-delay', `${fmtNum(tau * 1e9, 2)} ns`);

    const sweepF = F_MIN + D.mod(t * 0.12 + 0.15, 0.85) * (F_MAX - F_MIN);

    // ============ SOL: VNA EKRANI ============
    D.panel(ctx, 24, 18, 790, 484, { fill: 'rgba(5,10,20,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'VEKTÖR AĞ ANALİZÖRÜ  ·  2,2 – 2,6 GHz  ·  IFBW 10 kHz', 44, 44, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.6 });
    D.text(ctx, state.cal === 'ham' ? 'HAM: yönlülük + izleme + kablo' : state.cal === 'solt' ? 'SOLT: VNA içi hatalar düzeltildi, kablo ölçüm düzleminde' : 'TRL: DUT düzlemine taşındı', 794, 44, { size: 10.2, family: 'mono', weight: 600, color: state.cal === 'ham' ? red : state.cal === 'solt' ? amber : green, align: 'right' });

    // S21 grafiği
    const plots = [
      { y: 66, h: 166, label: 'S₂₁ LOG-MAG (dB)', col: green, max: 30, offset: 0, getter: (f) => measuredAt(f).visS21, ideal: (f) => idealAt(f).s21 },
      { y: 268, h: 166, label: 'S₁₁ LOG-MAG (dB)  ·  dönüş kaybı', col: a, max: 40, offset: 0, getter: (f) => measuredAt(f).visS11, ideal: (f) => idealAt(f).s11 },
    ];
    plots.forEach((pl) => {
      const x0 = 92, x1 = 770, y0 = pl.y + 18, y1 = pl.y + pl.h;
      D.line(ctx, x0, y1, x1, y1, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
      D.line(ctx, x0, y0, x0, y1, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
      D.text(ctx, pl.label, x0 + 6, pl.y + 12, { size: 9.8, family: 'mono', weight: 600, color: pl.col });
      for (let db = 0; db >= -pl.max; db -= pl.max / 2) {
        const yy = y0 + (-db / pl.max) * (y1 - y0);
        D.line(ctx, x0, yy, x1, yy, { color: 'rgba(255,255,255,0.06)', lw: 1 });
        D.text(ctx, db === 0 ? '0' : `−${Math.abs(db)}`, x0 - 8, yy + 4, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.52)', align: 'right' });
      }
      for (let k = 0; k <= 4; k++) {
        const ff = D.lerp(F_MIN, F_MAX, k / 4), xx = x0 + (k / 4) * (x1 - x0);
        D.line(ctx, xx, y1, xx, y1 + 5, { color: 'rgba(255,255,255,0.25)', lw: 1 });
        D.text(ctx, fmtNum(ff, 1), xx, y1 + 18, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.52)', align: 'center' });
      }
      // ideal referans (kesikli)
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const ff = D.lerp(F_MIN, F_MAX, i / 140);
        const v = Math.max(-pl.max, pl.ideal(ff));
        const qx = x0 + (i / 140) * (x1 - x0), qy = y0 + (-v / pl.max) * (y1 - y0);
        if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
      // ölçülen
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const ff = D.lerp(F_MIN, F_MAX, i / 160);
        const v = Math.max(-pl.max, pl.getter(ff));
        const qx = x0 + (i / 160) * (x1 - x0), qy = y0 + (-v / pl.max) * (y1 - y0);
        if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
      }
      ctx.strokeStyle = pl.col; ctx.lineWidth = 2.4; ctx.shadowColor = pl.col; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
      // marker f0
      const mx = x0 + ((state.f0 - F_MIN) / (F_MAX - F_MIN)) * (x1 - x0);
      const mv = Math.max(-pl.max, pl.getter(state.f0));
      const my = y0 + (-mv / pl.max) * (y1 - y0);
      D.line(ctx, mx, y0, mx, y1, { color: 'rgba(255,255,255,0.4)', lw: 1.1, dash: [3, 4] });
      D.glowDot(ctx, mx, my, 4.5, '#fff', 8, 1);
      // tarama imleci
      const sx = x0 + ((sweepF - F_MIN) / (F_MAX - F_MIN)) * (x1 - x0);
      D.line(ctx, sx, y0, sx, y1, { color: D.withAlpha(amber, 0.25), lw: 1.2 });
      D.tag(ctx, D.clamp(mx - 62, x0 + 4, x1 - 152), pl.y + 30, `M1 ${fmtNum(state.f0, 3)} GHz · ${fmtNum(mv, 2)} dB`, { color: '#07101a', bg: amber, size: 9.6, weight: 700, upper: false, padX: 7, padY: 3.5 });
    });

    // ============ SAĞ: SMITH İZİ + KALİBRASYON ============
    D.panel(ctx, 834, 18, 422, 484, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'S₁₁ SMITH İZİ', 856, 42, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 0.7 });
    D.tag(ctx, 1236, 42, state.cal === 'ham' ? 'KALİBRASYON YOK' : state.cal === 'solt' ? 'SOLT AKTİF' : 'TRL AKTİF', {
      color: '#07101a', bg: state.cal === 'ham' ? red : state.cal === 'solt' ? amber : green, size: 9.2, weight: 700, upper: true, padX: 7, padY: 3.5, ls: 0.4, align: 'right',
    });
    const sx = 1045, sy = 174, srad = 96;
    drawSmithGrid(ctx, sx, sy, srad, { accent: a, accent2: b, rVals: [0.5, 1, 2], xVals: [0.5, 1], labels: true, rLabelSize: 7.6, showMatch: true, reveal: 1 });
    // iz
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const ff = D.lerp(F_MIN, F_MAX, i / 120);
      const mm = measuredAt(ff);
      const px = sx + mm.refl.re * srad, py = sy - mm.refl.im * srad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = state.cal === 'ham' ? red : state.cal === 'solt' ? amber : green; ctx.lineWidth = 2.4; ctx.shadowColor = a; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
    D.glowDot(ctx, sx + m0.refl.re * srad, sy - m0.refl.im * srad, 5, amber, 10, 1);
    D.text(ctx, `kablo dönüşü: ${fmtNum(D.mod(-360 * state.f0 * 2 * tau * 1e9, 360), 0)}°  ·  SOLT konektör düzleminde, TRL DUT düzleminde`, 856, 294, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.58)', maxWidth: 386 });

    if (state.cal === 'ham') {
      D.panel(ctx, 852, 304, 386, 30, { fill: D.withAlpha(red, 0.08), stroke: D.withAlpha(red, 0.3), r: 8 });
      D.text(ctx, 'Doğru okumak için SOLT veya TRL kalibrasyonu gerekli.', 866, 323, { size: 9.4, family: 'mono', color: '#ffc7ce' });
    } else if (state.cal === 'solt') {
      D.panel(ctx, 852, 304, 386, 30, { fill: D.withAlpha(amber, 0.08), stroke: D.withAlpha(amber, 0.3), r: 8 });
      D.text(ctx, 'Kablo hâlâ ölçüm düzleminde: faz dönüyor, TRL ile de-embed et.', 866, 323, { size: 9.2, family: 'mono', color: '#ffe2a8' });
    } else {
      D.panel(ctx, 852, 304, 386, 30, { fill: D.withAlpha(green, 0.08), stroke: D.withAlpha(green, 0.3), r: 8 });
      D.text(ctx, 'Kalibre ve de-embed edildi: DUT’un gerçek S parametreleri.', 866, 323, { size: 9.2, family: 'mono', color: '#c9f7dc' });
    }
    // kalibrasyon adımları
    const steps = [
      ['OPEN', state.cal !== 'ham'], ['SHORT', state.cal !== 'ham'], ['LOAD', state.cal !== 'ham'], ['THRU', state.cal !== 'ham'], ['DE-EMBED', state.cal === 'trl'],
    ];
    steps.forEach(([l, done], i) => {
      const bx = 852 + (i % 3) * 134, by = 344 + Math.floor(i / 3) * 36;
      D.roundRect(ctx, bx, by, 124, 28, 8); ctx.fillStyle = done ? D.withAlpha(green, 0.13) : 'rgba(255,255,255,0.03)'; ctx.fill();
      ctx.strokeStyle = D.withAlpha(done ? green : 'rgba(255,255,255,0.16)', done ? 0.55 : 0.16); ctx.lineWidth = 1.2; ctx.stroke();
      D.circle(ctx, bx + 14, by + 14, 4, { fill: done ? green : 'rgba(255,255,255,0.18)' });
      D.text(ctx, l, bx + 24, by + 18, { size: 8.6, family: 'mono', weight: 600, color: done ? '#d8f8e6' : 'rgba(204,222,244,0.54)' });
    });
    // karşılaştırma kutusu
    const yy = 420;
    D.panel(ctx, 852, yy, 386, 64, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
    D.text(ctx, 'DUT gerçeği (TRL referansı)', 866, yy + 20, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
    D.text(ctx, `S₂₁ = −${fmtNum(state.il, 1)} dB  ·  S₁₁ @ f₀ = −16,0 dB`, 866, yy + 40, { size: 11.6, family: 'mono', weight: 600, color: '#f6f9fe' });
    D.text(ctx, 'Hatalar: yönlülük · kaynak/yük uyumu · izleme · izolasyon', 866, yy + 56, { size: 8.2, family: 'mono', color: 'rgba(204,222,244,0.5)' });
    void t; void id0; void LW; void LH;
  }

  let raf = 0;
  const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
