// Lab 01 — Osiloskop Tezgâhı: sinyal + gürültü, timebase, trigger, örnekleme, alias, prob yüklemesi
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha, roundRect } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V } = H.C;

const PROBE_C = { '10x': 12e-12, '1x': 100e-12 };

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Osiloskop ekranı ve örnekleme paneli"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-wave', 'Dalga şekli', [{ v: 'sin', l: 'Sinüs' }, { v: 'square', l: 'Kare' }], 'sin')}
      ${ctlSlider('r-freq', 'Frekans', 1, 40, 0.5, 10, (v) => `${fmtNum(v, 1)} MHz`)}
      ${ctlSlider('r-noise', 'Gürültü', 0, 20, 1, 2, (v) => `%${v}`)}
      ${ctlSlider('r-fs', 'Örnekleme hızı', 5, 100, 1, 100, (v) => `${v} MS/s`)}
      ${ctlSlider('r-level', 'Trigger seviyesi', 0, 100, 5, 50, (v) => `%${v}`)}
      ${ctlSeg('seg-probe', 'Prob', [{ v: '10x', l: '10x · 12 pF' }, { v: '1x', l: '1x · 100 pF' }], '10x')}
      ${ctlToggle('t-trig', 'Trigger', true, 'Kapalıyken dalga kayar')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-freq', l: 'Görünen frekans', big: true },
        { id: 'ro-alias', l: 'Alias' },
        { id: 'ro-spc', l: 'Örnek / çevrim' },
        { id: 'ro-tr', l: 'Prob tr (10–90)' },
        { id: 'ro-nyq', l: 'Nyquist durumu' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { wave: 'sin', freq: 10, noise: 2, fs: 100, level: 50, probe: '10x', trig: true };
  bindSeg(root, 'seg-wave', state, 'wave');
  bindRange(root, 'r-freq', state, 'freq', (v) => `${fmtNum(v, 1)} MHz`);
  bindRange(root, 'r-noise', state, 'noise', (v) => `%${v}`);
  bindRange(root, 'r-fs', state, 'fs', (v) => `${v} MS/s`);
  bindRange(root, 'r-level', state, 'level', (v) => `%${v}`);
  bindSeg(root, 'seg-probe', state, 'probe');
  bindToggle(root, 't-trig', state, 'trig');

  const calc = () => {
    const C = PROBE_C[state.probe];
    const tau = 50 * C;
    const fc = 1 / (TAU * tau);
    const tr = 2.2 * tau;
    const f = state.freq * 1e6;
    const fs = state.fs * 1e6;
    const nyq = fs / 2;
    const aliased = f > nyq;
    const k = Math.max(1, Math.round(f / fs));
    const aliasF = aliased ? Math.abs(f - k * fs) : f;
    const spc = state.fs / state.freq;
    const att = state.wave === 'sin' ? 1 / Math.sqrt(1 + (state.freq * 1e6 / fc) ** 2) : 1;
    return { tau, fc, tr, f, fs, nyq, aliased, aliasF, spc, att };
  };

  function draw(t) {
    prepare();
    labBg(ctx, '#ffd166', '#5ad7e8');
    const c = calc();
    const sc = H.screen(ctx, 24, 22, 836, 468, {
      label: `OSİLOSKOP · CH1 · ${state.probe} PROB`,
      sub: `${state.fs} MS/s · ${state.trig ? 'TRIGGER AÇIK' : 'TRIGGER KAPALI'}`,
      color: B, cols: 10, rows: 8,
    });
    const cy = sc.y + sc.h / 2;
    const amp = sc.h * 0.34;
    const phase = state.trig ? 0.18 : mod(t * 2.4, 1);
    // ekran zaman penceresi: 1 µs (10 yatay bölme = 100 ns/div)
    const cycles = state.freq;
    const wrapCycles = Math.max(1, Math.round(cycles));
    const trueVal = (x) => {
      const ph = TAU * (cycles * x - phase);
      if (state.wave === 'sin') return Math.sin(ph) * 0.72 * c.att;
      // kare: prob RC ile yuvarlanmış; steepness = 1/(π f tr)
      const steep = clamp(1 / (Math.PI * state.freq * c.tr * 1e9), 0.55, 70);
      return Math.tanh(Math.sin(ph) * steep) * 0.72;
    };
    const noiseAt = (x) => {
      const a = state.noise / 100;
      if (a <= 0) return 0;
      return a * 0.38 * (Math.sin(TAU * (x * 173 + t * 3.1)) * 0.5 + Math.sin(TAU * (x * 397 - t * 5.2)) * 0.35 + Math.sin(TAU * (x * 71 + t * 1.7)) * 0.25);
    };
    // gerçek sinyal (kesikli, soluk)
    H.trace(ctx, sc, (x) => trueVal(x), { color: withAlpha(B, 0.4), lw: 1.6, amp, glow: 0, dash: [4, 5], samples: 420 });
    // örneklenmiş / görüntülenen iz
    if (c.aliased) {
      // sample points at fs across 1 µs window
      const nS = Math.round(state.fs);
      const pts = [];
      for (let i = 0; i <= nS; i++) {
        const x = i / nS;
        const v = (state.wave === 'sin' ? Math.sin(TAU * (cycles * x - phase)) * 0.72 * c.att : trueVal(x)) + noiseAt(x);
        pts.push([sc.x + x * sc.w, cy - v * amp]);
      }
      // alias trace as line between samples (bold amber)
      ctx.save(); ctx.beginPath(); roundRect(ctx, sc.x, sc.y, sc.w, sc.h, 7); ctx.clip();
      ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
      ctx.strokeStyle = A; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = A; ctx.shadowBlur = 14; ctx.stroke();
      pts.forEach((p) => D.circle(ctx, p[0], p[1], 3, { fill: withAlpha(R, 0.9) }));
      ctx.restore();
    } else {
      H.trace(ctx, sc, (x) => {
        const nS = Math.max(2, Math.round(state.fs));
        const qx = Math.round(x * nS) / nS; // sample-and-hold hissi (interpolasyonda yumuşak)
        const v = state.fs / state.freq < 5 ? trueVal(qx) : trueVal(x);
        return v + noiseAt(x);
      }, { color: A, lw: 2.8, amp, glow: 14, samples: 460 });
      // örnek noktaları
      if (state.fs <= 60) {
        const nS = Math.round(state.fs);
        for (let i = 0; i <= nS; i++) {
          const x = i / nS;
          const v = trueVal(x) + noiseAt(x);
          D.circle(ctx, sc.x + x * sc.w, cy - v * amp, 2.2, { fill: withAlpha(B, 0.75) });
        }
      }
    }
    // trigger seviyesi
    const lvl = ((state.level / 100) * 2 - 1) * 0.72;
    const yTrig = cy - lvl * amp;
    D.line(ctx, sc.x, yTrig, sc.x + sc.w, yTrig, { color: withAlpha(G, 0.55), lw: 1.3, dash: [5, 5] });
    D.text(ctx, `TRIG ${fmtNum(lvl * 3.3, 2)} V`, sc.x + 8, yTrig - 7, { size: 9.6, family: 'mono', weight: 600, color: G });
    // alias uyarı etiketi
    if (c.aliased) {
      H.chip(ctx, sc.x + sc.w - 12, sc.y + 24, `ALIAS!  ${fmtNum(c.aliasF / 1e6, 2)} MHz görünüyor`, { color: R, size: 10.5, align: 'right' });
    } else if (c.spc < 5) {
      H.chip(ctx, sc.x + sc.w - 12, sc.y + 24, `DÜŞÜK ÖRNEKLEME: ${fmtNum(c.spc, 1)} örnek/çevrim`, { color: A, size: 10, align: 'right' });
    } else {
      H.chip(ctx, sc.x + sc.w - 12, sc.y + 24, c.spc < 10 ? 'SINIRDA ÖRNEKLEME (≥5× önerilir)' : 'NYQUIST TAMAM', { color: G, size: 10, align: 'right' });
    }
    // tarama çizgisi
    const bx = sc.x + mod(t * 0.22, 1) * sc.w;
    D.line(ctx, bx, sc.y + 4, bx, sc.y + sc.h - 4, { color: withAlpha(B, 0.28), lw: 1.2 });
    D.text(ctx, '1 µs pencere · 100 ns/bölme', sc.x + 10, sc.y + sc.h - 12, { size: 9.4, family: 'mono', color: 'rgba(206,226,240,0.55)' });

    // Sağ panel: canlı hesaplamalar
    H.readout(ctx, 884, 22, 372, 78, 'GÖRÜNEN FREKANS', `${fmtNum(c.aliasF / 1e6, 2)} MHz`, { color: c.aliased ? R : A, sub: c.aliased ? `gerçek ${fmtNum(state.freq, 1)} MHz · fs=${state.fs} MS/s` : `${state.wave === 'sin' ? 'sinüs' : 'kare'} · ${state.probe} prob`, size: 24 });
    H.readout(ctx, 884, 110, 372, 78, 'ALIAS / NYQUIST', c.aliased ? `ALIAS: ${fmtNum(c.aliasF / 1e6, 2)} MHz` : `Nyquist ${fmtNum(c.nyq / 1e6, 1)} MHz ✓`, { color: c.aliased ? R : G, sub: c.aliased ? `|f − ${Math.max(1, Math.round(c.f / c.fs))}·fs|` : `fs > 2·f  (${state.fs} > ${fmtNum(2 * state.freq, 1)} MS/s)`, size: 18 });
    H.readout(ctx, 884, 198, 180, 78, 'ÖRNEK / ÇEVRİM', fmtNum(c.spc, 1), { color: B, sub: 'hedef ≥ 5–10', size: 22 });
    H.readout(ctx, 1076, 198, 180, 78, 'PROB C', state.probe === '10x' ? '12 pF' : '100 pF', { color: V, sub: state.probe === '10x' ? '10 MΩ ∥ 12 pF' : '1 MΩ ∥ 100 pF', size: 22 });
    H.readout(ctx, 884, 286, 180, 78, 'RC ZAMAN SABİTİ', `${fmtNum(c.tau * 1e9, 0)} ns`, { color: B, sub: '50 Ω × C', size: 22 });
    H.readout(ctx, 1076, 286, 180, 78, 'YÜKSELME SÜRESİ', `${fmtNum(c.tr * 1e9, 2)} ns`, { color: A, sub: 'tr ≈ 2,2·RC', size: 20 });
    H.readout(ctx, 884, 374, 372, 78, 'SİNYAL / YÜKLEME', `${fmtNum(state.wave === 'sin' ? c.att * 100 : 100, 1)}%`, { color: c.att < 0.9 ? R : G, sub: `fc = 1/(2πRC) = ${fmtNum(c.fc / 1e6, 1)} MHz`, size: 22 });
    // sağ alt açıklama çubuğu
    D.panel(ctx, 884, 460, 372, 30, { r: 8, fill: 'rgba(9,15,27,0.82)', stroke: withAlpha(A, 0.25), lw: 1 });
    D.text(ctx, c.aliased ? 'Alias: yetersiz örnekleme sahte frekans üretir' : 'Anti-alias süzgeci + yeterli fs şart', 900, 479, { size: 9.6, family: 'mono', weight: 600, color: c.aliased ? R : 'rgba(214,232,248,0.65)' });

    setRO(root, 'ro-freq', `${fmtNum(c.aliasF / 1e6, 2)} MHz`);
    setRO(root, 'ro-alias', c.aliased ? `VAR · ${fmtNum(c.aliasF / 1e6, 2)} MHz` : 'YOK');
    setRO(root, 'ro-spc', `${fmtNum(c.spc, 1)} örnek/çevrim`);
    setRO(root, 'ro-tr', `${fmtNum(c.tr * 1e9, 2)} ns (RC ${fmtNum(c.tau * 1e9, 0)} ns)`);
    setRO(root, 'ro-nyq', c.aliased ? `ALIAS (fs < 2f)` : `NYQUIST TAMAM (f≤${fmtNum(c.nyq / 1e6, 1)} MHz)`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
