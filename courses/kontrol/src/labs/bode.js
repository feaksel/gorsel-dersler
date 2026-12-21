// Lab 03 — Bode & Kararlılık Marjı Okuyucu: açık çevrim kutup yapısı + kazanç → Bode, marjlar, kapalı çevrim cevap
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';
import { plotFrame, drawSeries, cursorLine, fmtTick } from './plotkit.js';
import { polyFromRoots, tfStep, stepMetrics, criticalGain } from './calc.js';

const PRESETS = {
  p3: { poles: [1, 2, 5], k: 35, kMax: 160, label: '3 kutup: (s+1)(s+2)(s+5)' },
  p4: { poles: [1, 2, 4, 8], k: 70, kMax: 800, label: '4 kutup: (s+1)(s+2)(s+4)(s+8)' },
  integ: { poles: [0, 1, 2], k: 1.5, kMax: 12, label: 'İntegratörlü: s(s+1)(s+2)' },
  slow: { poles: [0, 0.5, 2, 5], k: 4, kMax: 60, label: 'Yavaş + integratör: s(s+0,5)(s+2)(s+5)' },
};
const W_MIN = 0.01, W_MAX = 100;
const LW = 1280, LH = 520;

/** Açık çevrim G(s) = K / ∏(s+p_i) için frekans yanıtı, marjlar ve kapalı çevrim özeti */
export function analyzeBode(poles, K, samples = 1200) {
  const Dp = polyFromRoots(poles.map((p) => ({ re: -p, im: 0 })));
  const n = poles.length;
  const ws = [], mags = [], phs = [];
  for (let i = 0; i <= samples; i++) {
    const w = W_MIN * Math.pow(W_MAX / W_MIN, i / samples);
    let mag = K, ph = 0;
    for (const p of poles) {
      // (jw + p)
      mag /= Math.hypot(w, p);
      ph -= Math.atan2(w, p);
    }
    ws.push(w); mags.push(20 * Math.log10(Math.max(1e-12, mag))); phs.push((ph * 180) / Math.PI);
  }
  // kazanç kesim frekansı (ilk 0 dB geçişi, aşağı yönlü)
  let wgc = null, pm = null, magAtGc = null;
  for (let i = 1; i <= samples; i++) {
    if (mags[i - 1] >= 0 && mags[i] < 0) {
      const f = mags[i - 1] / (mags[i - 1] - mags[i]);
      const lw = Math.log(ws[i - 1]) + f * (Math.log(ws[i]) - Math.log(ws[i - 1]));
      wgc = Math.exp(lw);
      const ph = phs[i - 1] + f * (phs[i] - phs[i - 1]);
      pm = 180 + ph;
      break;
    }
  }
  // faz kesim frekansı (-180° geçişi)
  let wpc = null, gm = null;
  for (let i = 1; i <= samples; i++) {
    if (phs[i - 1] > -180 && phs[i] <= -180) {
      const f = (phs[i - 1] + 180) / (phs[i - 1] - phs[i]);
      const lw = Math.log(ws[i - 1]) + f * (Math.log(ws[i]) - Math.log(ws[i - 1]));
      wpc = Math.exp(lw);
      const m = mags[i - 1] + f * (mags[i] - mags[i - 1]);
      gm = -m;
      break;
    }
  }
  const kg = 10 ** (gm / 20);
  const kc = criticalGain([1], Dp, 5000, 1000).K;
  // kapalı çevrim basamak cevabı
  const clDen = Dp.slice(); clDen[clDen.length - 1] += K;
  const step = tfStep([K], clDen, 8, 0.005);
  const yEnd = K / clDen[clDen.length - 1];
  const sm = stepMetrics(step.ts, step.ys, yEnd);
  const stable = step.ys.every((v) => Math.abs(v) < 1e4) && Number.isFinite(yEnd);
  return {
    poles: poles.slice(), K, ws, mags, phs, wgc, pm, wpc, gm, kg, kc,
    kgainMargin: wpc !== null && gm !== null ? gm : null,
    step, yEnd: yEnd, overshoot: sm.overshoot, settling: sm.settling, rise: sm.rise ?? 0, stable,
    zetaEst: pm !== null ? pm / 100 : 0,
  };
}

function fmtFreq(w) {
  if (w === null || w === undefined) return '—';
  return w >= 10 ? `${fmtNum(w, 1)} rad/s` : w >= 1 ? `${fmtNum(w, 2)} rad/s` : `${fmtNum(w, 3)} rad/s`;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Bode ve kararlılık marjı laboratuvarı"></canvas></div>
    <div class="lab-controls">
      <div class="ctl wide"><div class="ctl-label">Açık çevrim sistem</div>
        <div class="seg lab-quick" role="group" aria-label="Hazır açık çevrim sistemler">
          <button type="button" data-preset="p3" class="active">3 kutup</button>
          <button type="button" data-preset="p4">4 kutup (daha gecikmeli)</button>
          <button type="button" data-preset="integ">İntegratörlü</button>
          <button type="button" data-preset="slow">Yavaş + integratör</button>
        </div>
      </div>
      ${ctlSlider('r-k', 'Kazanç K', 0.05, 160, 0.05, 35, (v) => fmtNum(v, 2))}
      <div class="ctl"><div class="ctl-label">Kazancı marja göre ayarla</div>
        <div class="seg lab-quick" role="group" aria-label="Faz marjına göre otomatik ayar">
          <button type="button" data-pm="45">PM = 45°</button>
          <button type="button" data-pm="60">PM = 60°</button>
        </div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-gc', l: 'Kazanç kesimi ω_gc' }, { id: 'ro-pc', l: 'Faz kesimi ω_pc' }, { id: 'ro-pm', l: 'Faz marjı', big: true },
        { id: 'ro-gm', l: 'Kazanç marjı', big: true }, { id: 'ro-os', l: 'Kapalı çevrim aşma' }, { id: 'ro-ess', l: 'Kararlılık' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { key: 'p3', poles: PRESETS.p3.poles.slice(), k: PRESETS.p3.k, kMax: PRESETS.p3.kMax };
  let cacheKey = '', data = null;
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  const kInput = root.querySelector('#r-k');
  const kVal = root.querySelector('[data-val="r-k"]');
  const applyK = (v, updateSlider = true) => {
    state.k = Math.max(0.05, Math.min(state.kMax, v));
    if (updateSlider) {
      kInput.value = String(state.k);
      kInput.style.setProperty('--fill', `${((state.k - Number(kInput.min)) / (Number(kInput.max) - Number(kInput.min))) * 100}%`);
    }
    if (kVal) kVal.textContent = fmtNum(state.k, 2);
  };
  kInput.addEventListener('input', () => applyK(Number(kInput.value), false));
  // hazır sistemler
  const setPreset = (key) => {
    const p = PRESETS[key];
    state.key = key; state.poles = p.poles.slice(); state.kMax = p.kMax;
    kInput.min = '0.05'; kInput.max = String(p.kMax);
    root.querySelectorAll('[data-preset]').forEach((x) => x.classList.toggle('active', x.dataset.preset === key));
    applyK(p.k);
    cacheKey = '';
  };
  root.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => setPreset(b.dataset.preset)));
  // PM hedefine göre K'yı ikili aramayla bul
  root.querySelectorAll('[data-pm]').forEach((b) => b.addEventListener('click', () => {
    const target = Number(b.dataset.pm);
    const Dp = polyFromRoots(state.poles.map((p) => ({ re: -p, im: 0 })));
    const kc = criticalGain([1], Dp, 20000, 1200).K;
    let lo = 1e-3, hi = Number.isFinite(kc) ? kc * 0.999 : 1000;
    for (let i = 0; i < 40; i++) {
      const mid = Math.sqrt(lo * hi);
      const a = analyzeBode(state.poles, mid, 500);
      if (a.pm !== null && a.pm > target) lo = mid; else hi = mid;
    }
    applyK(Math.sqrt(lo * hi));
    cacheKey = '';
  }));
  applyK(state.k);

  function draw(t) {
    prepare();
    labBg(ctx, '#34d399', '#5ad7e8');
    const accent = '#34d399', accent2 = '#5ad7e8', accent3 = '#b48cff', good = '#6ee7a8', warn = '#fbbf24', bad = '#ff7a8a';
    const key = state.key + '|' + state.poles.join(',') + '|' + state.k;
    if (key !== cacheKey) { cacheKey = key; data = analyzeBode(state.poles, state.k); }
    const A = data;
    const stable = A.stable && A.kg !== null ? A.kg > 1 : A.stable;
    const L = { x: 14, w: 742 };
    const dec = (v) => Math.log10(v);
    // ---- MAGNİTÜD ----
    D.panel(ctx, L.x, 12, L.w, 238, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'BODE — BÜYÜKLÜK  |G(jω)|  [dB]', L.x + 18, 34, { size: 11.5, family: 'mono', weight: 600, color: accent, ls: 1.2 });
    D.text(ctx, PRESETS[state.key].label, L.x + L.w - 18, 34, { size: 10.5, family: 'mono', color: 'rgba(208,224,244,0.54)', align: 'right' });
    const mMag = plotFrame(ctx, {
      x: L.x + 6, y: 42, w: L.w - 12, h: 204, tMin: dec(W_MIN), tMax: dec(W_MAX), yMin: -100, yMax: 50,
      xTicks: 0, yTicks: 0, xLabel: 'frekans ω (rad/s, log)', yLabel: 'dB', accent, padLeft: 46, padBottom: 24,
      xTickVals: [-2, -1, 0, 1, 2], fmtX: (v) => (v === -2 ? '0,01' : v === -1 ? '0,1' : v === 0 ? '1' : v === 1 ? '10' : '100'),
      yTickVals: [-80, -60, -40, -20, 0, 20, 40], fmtY: (v) => (v === 0 ? '0' : fmtTick(v)),
    });
    D.line(ctx, mMag.px0, mMag.my(0), mMag.px1, mMag.my(0), { color: 'rgba(255,255,255,0.35)', lw: 1.4, dash: [5, 5] });
    const magPts = A.ws.map((w, i) => [dec(w), A.mags[i]]);
    drawSeries(ctx, magPts, mMag, accent, 2.8, { glow: 12 });
    // K = Kcrit sınır eğrisi (soluk kesikli): |G|/K · Kcrit
    if (Number.isFinite(A.kc) && A.kc > 0) {
      const kcPts = A.ws.map((w, i) => [dec(w), A.mags[i] + 20 * Math.log10(A.kc / A.K)]);
      drawSeries(ctx, kcPts, mMag, D.withAlpha(warn, 0.55), 1.6, { dash: [5, 5], tMin: -2, tMax: 2, maxPts: 400 });
    }
    // Kazanç marjı oku (ω_pc)
    if (A.wpc !== null && A.gm !== null) {
      const X = mMag.mx(dec(A.wpc));
      const Y0 = mMag.my(0), Y1 = mMag.my(-A.gm);
      D.line(ctx, X, Math.max(mMag.py0, Y1), X, Y0, { color: warn, lw: 2.4 });
      D.circle(ctx, X, Y0, 4.5, { fill: warn, stroke: '#0a101c', lw: 1.5 });
      D.circle(ctx, X, Y1, 4.5, { fill: '#0a101c', stroke: warn, lw: 2 });
      const lbl = `GM = ${fmtNum(A.gm, 1)} dB`;
      const tw = D.measureText(ctx, lbl, { size: 11, family: 'mono', weight: 600 }) + 16;
      D.panel(ctx, Math.min(mMag.px1 - tw - 2, X + 10), Math.max(mMag.py0 + 2, (Y0 + Y1) / 2 - 12), tw, 24, { fill: 'rgba(8,13,24,0.9)', stroke: D.withAlpha(warn, 0.4), r: 7 });
      D.text(ctx, lbl, Math.min(mMag.px1 - tw - 2, X + 10) + 8, Math.max(mMag.py0 + 2, (Y0 + Y1) / 2 - 12) + 16, { size: 11, family: 'mono', weight: 600, color: warn });
    }

    // ---- FAZ ----
    D.panel(ctx, L.x, 258, L.w, 250, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'BODE — FAZ  ∠G(jω)  [derece]', L.x + 18, 280, { size: 11.5, family: 'mono', weight: 600, color: accent2, ls: 1.2 });
    const pmax = Math.min(-90, ...A.phs); const pMin = Math.max(-180, Math.min(-270, ...A.phs));
    const yMinPh = Math.max(-360, Math.floor((pmax - 10) / 45) * 45);
    const phBot = Math.min(-270, yMinPh), phTop = 0;
    const mPh = plotFrame(ctx, {
      x: L.x + 6, y: 288, w: L.w - 12, h: 214, tMin: dec(W_MIN), tMax: dec(W_MAX), yMin: phBot, yMax: phTop,
      xTicks: 0, yTicks: 0, xLabel: 'frekans ω (rad/s, log)', yLabel: 'derece', accent: accent2, padLeft: 46, padBottom: 24,
      xTickVals: [-2, -1, 0, 1, 2], fmtX: (v) => (v === -2 ? '0,01' : v === -1 ? '0,1' : v === 0 ? '1' : v === 1 ? '10' : '100'),
      yTickVals: [phTop, -90, -180, -270].filter((v) => v >= phBot), fmtY: (v) => `${v}°`,
    });
    D.line(ctx, mPh.px0, mPh.my(-180), mPh.px1, mPh.my(-180), { color: D.withAlpha(warn, 0.55), lw: 1.4, dash: [5, 5] });
    D.text(ctx, '−180°', mPh.px1 - 4, mPh.my(-180) - 6, { size: 10, family: 'mono', color: warn, align: 'right' });
    const phPts = A.ws.map((w, i) => [dec(w), Math.max(phBot, A.phs[i])]);
    drawSeries(ctx, phPts, mPh, accent2, 2.8, { glow: 12 });
    // Faz marjı oku (ω_gc)
    if (A.wgc !== null && A.pm !== null) {
      const X = mPh.mx(dec(A.wgc));
      const Y0 = mPh.my(-180), Y1 = mPh.my(-180 + A.pm);
      D.line(ctx, X, Math.min(mPh.py1, Y1), X, Y0, { color: accent, lw: 2.6 });
      D.circle(ctx, X, Y0, 4.5, { fill: '#0a101c', stroke: accent, lw: 2 });
      D.circle(ctx, X, Y1, 4.5, { fill: accent, stroke: '#0a101c', lw: 1.5 });
      const lbl = `PM = ${fmtNum(A.pm, 1)}°`;
      const tw = D.measureText(ctx, lbl, { size: 11, family: 'mono', weight: 600 }) + 16;
      const bx = Math.min(mPh.px1 - tw - 2, Math.max(mPh.px0 + 2, X - tw / 2));
      D.panel(ctx, bx, Math.max(mPh.py0 + 2, Y0 - 26), tw, 22, { fill: 'rgba(8,13,24,0.9)', stroke: D.withAlpha(accent, 0.4), r: 7 });
      D.text(ctx, lbl, bx + tw / 2, Math.max(mPh.py0 + 2, Y0 - 26) + 15, { size: 11, family: 'mono', weight: 600, color: accent, align: 'center' });
    }
    if (A.wpc !== null) {
      const X = mPh.mx(dec(A.wpc));
      D.line(ctx, X, mPh.my(-180) - 10, X, mPh.my(-180) + 10, { color: warn, lw: 2.4 });
    }
    // Canlı frekans imleci (her iki grafikte senkron)
    const wCur = W_MIN * Math.pow(W_MAX / W_MIN, D.mod(t * 0.045, 1));
    const idx = Math.min(A.ws.length - 1, Math.round((Math.log(wCur / W_MIN) / Math.log(W_MAX / W_MIN)) * (A.ws.length - 1)));
    cursorLine(ctx, mMag, dec(wCur), { color: '#ffffff', label: `ω=${fmtNum(wCur, 2)} → ${fmtNum(A.mags[idx], 1)} dB` });
    D.glowDot(ctx, mMag.mx(dec(wCur)), mMag.my(Math.max(-100, Math.min(50, A.mags[idx]))), 4.6, '#ffffff', 14, 1);
    cursorLine(ctx, mPh, dec(wCur), { color: '#ffffff', label: `∠ ${fmtNum(A.phs[idx], 1)}°` });
    D.glowDot(ctx, mPh.mx(dec(wCur)), mPh.my(Math.max(phBot, A.phs[idx])), 4.6, '#ffffff', 14, 1);

    // ---- SAĞ PANEL ----
    const R = { x: 768, y: 12, w: 498, h: 496 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'KARARLILIK PAYI VE KAPALI ÇEVRİM', R.x + 18, R.y + 24, { size: 11.2, family: 'mono', weight: 600, color: accent3, ls: 1.2 });
    D.text(ctx, `K = ${fmtNum(state.k, 2)}`, R.x + R.w - 18, R.y + 32, { size: 22, family: 'display', weight: 600, color: '#f5f8fd', align: 'right' });
    // Marj kartları
    const card = (x, y, w, label, val, sub, col) => {
      D.panel(ctx, x, y, w, 74, { fill: 'rgba(255,255,255,0.032)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
      D.text(ctx, label, x + 12, y + 19, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', ls: 0.6 });
      D.text(ctx, val, x + 12, y + 47, { size: 25, family: 'display', weight: 600, color: col });
      D.text(ctx, sub, x + 12, y + 65, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)' });
    };
    card(R.x + 16, R.y + 42, 150, 'FAZ MARJI', A.pm !== null ? `${fmtNum(A.pm, 1)}°` : '—', A.wgc ? `ω_gc = ${fmtNum(A.wgc, 2)}` : 'kesişim yok', A.pm !== null && A.pm >= 30 ? good : A.pm !== null && A.pm >= 0 ? warn : bad);
    card(R.x + 174, R.y + 42, 150, 'KAZANÇ MARJI', A.gm !== null ? `${fmtNum(A.gm, 1)} dB` : '∞', A.wpc ? `ω_pc = ${fmtNum(A.wpc, 2)}` : '−180° geçişi yok', A.gm === null || A.gm > 3 ? good : A.gm > 0 ? warn : bad);
    card(R.x + 332, R.y + 42, 150, 'KRİTİK KAZANÇ', Number.isFinite(A.kc) ? fmtNum(A.kc, 1) : '∞', `K / Kkritik = ${Number.isFinite(A.kc) && A.kc > 1e-6 ? fmtNum(A.K / A.kc, 2) : '—'}`, accent2);
    // Kararlılık bandı
    D.panel(ctx, R.x + 16, R.y + 126, R.w - 32, 32, { fill: D.withAlpha(stable ? good : bad, 0.1), stroke: D.withAlpha(stable ? good : bad, 0.4), r: 9 });
    D.text(ctx, stable ? `KARARLI — PM ${fmtNum(A.pm, 0)}° ≈ ζ ${fmtNum(A.zetaEst, 2)}` : 'KARARSIZ — faz marjı negatif / kutuplar sağ yarı düzlemde', R.x + 28, R.y + 146, { size: 11.5, family: 'mono', weight: 600, color: stable ? good : bad });
    // Kapalı çevrim basamak cevabı
    D.text(ctx, 'KAPALI ÇEVRİM BASAMAK CEVABI  (birim geri besleme)', R.x + 18, R.y + 184, { size: 10.5, family: 'mono', weight: 600, color: accent2, ls: 1 });
    const yCap = stable ? Math.max(1.5, Math.min(3.2, (1 + A.overshoot / 100) * A.yEnd * 1.15)) : 3;
    const pm = plotFrame(ctx, {
      x: R.x + 8, y: R.y + 190, w: R.w - 16, h: 198, tMin: 0, tMax: 8, yMin: -0.3, yMax: yCap,
      xTicks: 8, yTicks: 3, accent: accent2, padLeft: 42, padBottom: 22, fmtX: (v) => `${v}`, fmtY: (v) => fmtNum(v, 1),
      xTickVals: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    });
    if (stable && A.yEnd > 0 && A.yEnd < yCap) D.line(ctx, pm.px0, pm.my(A.yEnd), pm.px1, pm.my(A.yEnd), { color: 'rgba(255,255,255,0.35)', lw: 1.2, dash: [5, 5] });
    const pts = A.step.ts.map((tt, i) => [tt, Math.max(-0.3, Math.min(yCap * 1.04, A.step.ys[i]))]);
    drawSeries(ctx, pts, pm, stable ? accent2 : bad, 2.5, { glow: 10 });
    // Aşma / yerleşme mini göstergeleri
    const tc = D.mod(t * 0.11, 1.1) * 8;
    cursorLine(ctx, pm, Math.min(8, tc));
    D.text(ctx, `Aşma ≈ %${fmtNum(A.overshoot, 1)}`, R.x + 18, R.y + 420, { size: 12, family: 'mono', weight: 600, color: accent });
    D.text(ctx, `Yerleşme ≈ ${fmtNum(A.settling, 2)} sn`, R.x + 196, R.y + 420, { size: 12, family: 'mono', weight: 600, color: accent2 });
    D.text(ctx, `ζ ≈ ${fmtNum(A.zetaEst, 2)}`, R.x + R.w - 18, R.y + 420, { size: 12, family: 'mono', weight: 600, color: accent3, align: 'right' });
    D.paragraph(ctx, 'Kesikli altın eğri K = Kcrit sınırıdır: kazanç bu eğrinin üstüne çıkarsa 0 dB çizgisi faz eğrisinin −180°’sinin altında kesişir ve sistem kararsızlaşır. Bode’da marjlar, Nyquist’te −1 noktasının çevrelenmesi aynı şeyi anlatır.', R.x + 18, R.y + 442, R.w - 36, { size: 10.8, weight: 500, color: 'rgba(210,225,244,0.62)', lh: 1.45, maxLines: 3 });

    ro('ro-gc', fmtFreq(A.wgc));
    ro('ro-pc', fmtFreq(A.wpc));
    ro('ro-pm', A.pm !== null ? `${fmtNum(A.pm, 1)}°` : '—');
    ro('ro-gm', A.gm !== null ? `${fmtNum(A.gm, 1)} dB` : '∞');
    ro('ro-os', `${fmtNum(A.overshoot, 1)} %`);
    ro('ro-ess', stable ? `Kararlı · ζ≈${fmtNum(A.zetaEst, 2)}` : 'Kararsız');
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
