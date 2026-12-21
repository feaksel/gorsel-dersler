// Lab 02 — DRFM Aldatma Sinyali: RGPO, sahte hedefler, niceleme
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';

const C_M_US = 299.792458; // ışık hızı, m/µs

function simulateGate(st, R0km, rangeResM, offsetAt) {
  let gate = R0km;
  const dt = 0.02;
  const steps = Math.max(1, Math.round(st.t / dt));
  for (let i = 1; i <= steps; i++) {
    const tnow = (i / steps) * st.t;
    const offKm = offsetAt(tnow) / 1000;
    const rf = R0km + offKm;
    const half = Math.max(rangeResM / 1000 * 1.25, 0.04);
    const trueIn = Math.abs(R0km - gate) <= half;
    const falseIn = Math.abs(rf - gate) <= half;
    if (falseIn && st.amp >= 0.55) {
      const wf = st.amp, wt = trueIn ? 1 : 0;
      const centroid = ((trueIn ? R0km * wt : 0) + rf * wf) / (wt + wf);
      const maxStep = (st.rate * dt / 1000) * 1.6 + 0.006;
      const step = (centroid - gate) * Math.min(0.9, dt * 7.5);
      gate += D.clamp(step, -maxStep, maxStep);
    } else if (trueIn) {
      gate += (R0km - gate) * Math.min(0.9, dt * 5);
    }
  }
  return gate;
}

function compute(st) {
  const R0 = st.range;                                 // km
  const offsetM = st.base + st.rate * st.t;            // m
  const offsetAt = (tt) => st.base + st.rate * tt;
  const delayUs = (2 * offsetM) / C_M_US;
  const rangeResM = (C_M_US * st.pw) / 2;
  const gate = simulateGate(st, R0, rangeResM, offsetAt);
  const gateErrorM = (gate - R0) * 1000;
  const falseRangeKm = R0 + offsetM / 1000;
  const captured = Math.abs(gateErrorM - offsetM) < Math.max(rangeResM, 30) && offsetM > rangeResM * 0.7;
  const sqnr = 6.02 * st.bits + 1.76;
  const echoDelayUs = (2 * R0 * 1000) / C_M_US;
  const priKm = (C_M_US * st.pri) / 2000;               // PRI başına maks. menzil (km)
  const unambiguous = R0 + offsetM / 1000 < priKm;
  return { R0, offsetM, delayUs, rangeResM, gate, gateErrorM, falseRangeKm, captured, sqnr, echoDelayUs, priKm, unambiguous, offsetAt };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="DRFM aldatma sinyali laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-range', 'Gerçek hedef menzili R₀', 20, 150, 1, 60, (v) => `${fmtNum(v, 0)} km`)}
      ${ctlSlider('r-pw', 'Radar darbe genişliği τ', 0.2, 5, 0.1, 1.0, (v) => `${fmtNum(v, 1)} µs`)}
      ${ctlSlider('r-pri', 'Darbe tekrarlama aralığı PRI', 100, 1000, 10, 300, (v) => `${fmtNum(v, 0)} µs`)}
      ${ctlSlider('r-base', 'Başlangıç ofseti', 0, 120, 5, 0, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('r-rate', 'RGPO çekme hızı', 0, 400, 5, 120, (v) => `${fmtNum(v, 0)} m/s`)}
      ${ctlSlider('r-t', 'RGPO süresi t', 0, 10, 0.1, 2.5, (v) => `${fmtNum(v, 1)} s`)}
      ${ctlSlider('r-amp', 'Kopya / gerçek genlik', 0.3, 2.0, 0.05, 1.3, (v) => `${fmtNum(v, 2)}×`)}
      ${ctlSlider('r-bits', 'DRFM niceleme biti N', 4, 12, 1, 8, (v) => `${fmtNum(v, 0)} bit`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-delay', l: 'DRFM gecikmesi Δτ', big: true }, { id: 'ro-false', l: 'Sahte hedef menzili', big: true },
        { id: 'ro-gate', l: 'Radar kapı ölçümü' }, { id: 'ro-err', l: 'Kapı hatası' },
        { id: 'ro-res', l: 'Menzil çözünürlüğü' }, { id: 'ro-sqnr', l: 'İdeal SQNR' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { range: 60, pw: 1, pri: 300, base: 0, rate: 120, t: 2.5, amp: 1.3, bits: 8 };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  bindRange(root, 'r-range', state, 'range', (v) => `${fmtNum(v, 0)} km`);
  bindRange(root, 'r-pw', state, 'pw', (v) => `${fmtNum(v, 1)} µs`);
  bindRange(root, 'r-pri', state, 'pri', (v) => `${fmtNum(v, 0)} µs`);
  bindRange(root, 'r-base', state, 'base', (v) => `${fmtNum(v, 0)} m`);
  bindRange(root, 'r-rate', state, 'rate', (v) => `${fmtNum(v, 0)} m/s`);
  bindRange(root, 'r-t', state, 't', (v) => `${fmtNum(v, 1)} s`);
  bindRange(root, 'r-amp', state, 'amp', (v) => `${fmtNum(v, 2)}×`);
  bindRange(root, 'r-bits', state, 'bits', (v) => `${fmtNum(v, 0)} bit`);

  function draw(t) {
    prepare();
    labBg(ctx, '#ff5d73', '#c4a1ff');
    const accent = '#ff5d73', accent2 = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff', red = '#ff7a8a';
    const c = compute(state);
    ro('ro-delay', `${fmtNum(c.delayUs, 2)} µs`);
    ro('ro-false', `${fmtNum(c.falseRangeKm, 2)} km`);
    ro('ro-gate', `${fmtNum(c.gate, 2)} km`);
    ro('ro-err', `${c.gateErrorM >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.gateErrorM), 0)} m${c.captured ? ' · kilitli' : ''}`);
    ro('ro-res', `${fmtNum(c.rangeResM, 1)} m`);
    ro('ro-sqnr', `${fmtNum(c.sqnr, 1)} dB`);

    // ============ SOL ÜST: A-SCOPE ============
    const Ax = 18, Ay = 14, Aw = 634, Ah = 246;
    D.panel(ctx, Ax, Ay, Aw, Ah, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'RADAR A-SCOPE · MENZİL PENCERESİ (zoom)', Ax + 18, Ay + 23, { size: 10.6, family: 'mono', weight: 600, color: accent, ls: 1.08 });
    const spanKm = Math.max(2.2, c.offsetM / 1000 + 1.6);
    const rMin = c.R0 - 0.7, rMax = c.R0 + spanKm;
    const ax0 = Ax + 30, ay0 = Ay + 54, aw = Aw - 56, ah = 132;
    const X = (km) => ax0 + D.clamp((km - rMin) / (rMax - rMin), 0, 1) * aw;
    const Y = (v) => ay0 + ah - D.clamp(v, 0, 1) * ah;
    for (let i = 0; i <= 4; i++) {
      const yy = ay0 + (i * ah) / 4;
      D.line(ctx, ax0, yy, ax0 + aw, yy, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    }
    D.line(ctx, ax0, ay0 + ah, ax0 + aw, ay0 + ah, { color: 'rgba(255,255,255,0.2)', lw: 1.3 });
    for (let i = 0; i <= 4; i++) {
      const km = rMin + (i / 4) * (rMax - rMin);
      const xx = X(km);
      D.text(ctx, `${fmtNum(km, 2)}`, xx, ay0 + ah + 17, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'center' });
    }
    D.text(ctx, 'menzil (km)', ax0 + aw, ay0 + ah + 32, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.42)', align: 'right' });
    // gürültü tabanı + darbeler
    const wTrueKm = Math.max(c.rangeResM / 1000, (rMax - rMin) * 0.018);
    const wFalseKm = wTrueKm;
    const drawPulseEnv = (centerKm, widthKm, amp, col, dashed = false) => {
      ctx.save();
      ctx.beginPath();
      const N = 80;
      for (let i = 0; i <= N; i++) {
        const km = rMin + (i / N) * (rMax - rMin);
        const d = Math.abs(km - centerKm) / (widthKm / 2);
        const env = d <= 1 ? 1 : Math.exp(-Math.pow((d - 1) * 3.2, 2)) * 0.35;
        const noise = 0.025 + 0.018 * Math.sin(i * 1.7 + t * 7) + 0.012 * Math.sin(i * 0.9 - t * 5);
        const v = D.clamp(noise + env * amp, 0, 1);
        const xx = X(km), yy = Y(v);
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.strokeStyle = col; ctx.lineWidth = dashed ? 2 : 2.6; ctx.lineJoin = 'round';
      if (dashed) ctx.setLineDash([5, 4]);
      if (!dashed) { ctx.shadowColor = col; ctx.shadowBlur = 12; }
      ctx.stroke();
      ctx.restore();
    };
    // kapı bandı
    const halfKm = Math.max(c.rangeResM / 1000 * 1.25, 0.04);
    const gateX1 = X(c.gate - halfKm), gateX2 = X(c.gate + halfKm);
    ctx.save(); ctx.fillStyle = D.withAlpha(cyan, 0.11); ctx.fillRect(gateX1, ay0, Math.max(3, gateX2 - gateX1), ah); ctx.restore();
    D.line(ctx, X(c.gate), ay0, X(c.gate), ay0 + ah, { color: cyan, lw: 1.6, dash: [4, 4] });
    D.text(ctx, 'MENZİL KAPISI', X(c.gate), ay0 - 8, { size: 9.2, family: 'mono', weight: 600, color: cyan, align: 'center' });
    // gerçek + sahte darbeler
    drawPulseEnv(c.R0, wTrueKm, 0.62, green);
    const ghost1 = c.R0 + (c.offsetM / 1000) * 0.55;
    if (c.offsetM > 30) drawPulseEnv(ghost1, wFalseKm, 0.22 * state.amp, D.withAlpha(violet, 0.55), true);
    drawPulseEnv(c.falseRangeKm, wFalseKm, 0.62 * Math.min(1.15, state.amp), accent2);
    D.tag(ctx, X(c.R0), ay0 + 16, 'GERÇEK YANKI', { color: '#07130c', bg: green, size: 8.8, align: 'center', weight: 700 });
    D.tag(ctx, Math.min(X(c.falseRangeKm), ax0 + aw - 46), ay0 + 38, c.amp > 1 ? 'DRFM KOPYASI' : 'SAHTE', { color: '#1d1203', bg: accent2, size: 8.8, align: 'center', weight: 700 });
    // kapı hatası oku
    const errPx = X(c.gate) - X(c.R0);
    if (Math.abs(errPx) > 4) {
      D.arrow(ctx, X(c.R0), ay0 + ah - 10, X(c.gate), ay0 + ah - 10, { color: cyan, lw: 1.8, head: 6, double: true });
      D.tag(ctx, ax0 + aw - 6, ay0 + 16, `kapı hatası ${c.gateErrorM >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.gateErrorM), 0)} m`, { color: '#06131a', bg: cyan, border: null, size: 8.8, align: 'right', weight: 700 });
    }
    // alt bilgi çubuğu
    D.text(ctx, `Δτ = 2·ΔR / c = ${fmtNum(c.delayUs, 2)} µs   ·   ΔR = ${fmtNum(c.offsetM, 0)} m   ·   R₀ = ${fmtNum(c.R0, 0)} km`, Ax + 20, Ay + Ah - 16, { size: 10.4, family: 'mono', weight: 500, color: 'rgba(214,228,247,0.72)' });
    D.tag(ctx, Ax + Aw - 16, Ay + Ah - 22, c.unambiguous ? 'PRI içinde' : 'PRI belirsizliği!', { color: c.unambiguous ? '#07130c' : '#2a0a0f', bg: c.unambiguous ? green : red, size: 8.8, align: 'right', weight: 700 });

    // ============ SAĞ ÜST: RANGE-TIME İZ ============
    const Bx = 666, By = 14, Bw = 596, Bh = 246;
    D.panel(ctx, Bx, By, Bw, Bh, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'RANGE–TIME İZİ · RGPO ÇEKİLİŞİ', Bx + 18, By + 23, { size: 10.6, family: 'mono', weight: 600, color: accent, ls: 1.08 });
    const mx0 = Bx + 42, my0 = By + 52, mw = Bw - 66, mh = 144;
    const tMax = Math.max(0.5, state.t + 0.001);
    const X2 = (km) => mx0 + D.clamp((km - rMin) / (rMax - rMin), 0, 1) * mw;
    const Y2 = (tt) => my0 + mh - (tt / tMax) * mh;
    for (let i = 0; i <= 4; i++) {
      const tt = (i / 4) * tMax;
      D.line(ctx, mx0, Y2(tt), mx0 + mw, Y2(tt), { color: 'rgba(255,255,255,0.05)', lw: 1 });
      D.text(ctx, `${fmtNum(tt, tMax < 3 ? 1 : 0)} s`, mx0 - 8, Y2(tt), { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right', baseline: 'middle' });
    }
    // gerçek hedef çizgisi
    D.line(ctx, X2(c.R0), my0, X2(c.R0), my0 + mh, { color: D.withAlpha(green, 0.75), lw: 2 });
    // sahte hedef eğrisi (t' boyunca)
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const tt = (i / 120) * state.t;
      const km = c.R0 + (state.base + state.rate * tt) / 1000;
      const xx = X2(km), yy = Y2(tt);
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = accent2; ctx.lineWidth = 2.4; ctx.shadowColor = accent2; ctx.shadowBlur = 10; ctx.stroke();
    ctx.restore();
    // kapı izi (simülasyonu adım adım)
    ctx.save();
    ctx.beginPath();
    let gateTmp = c.R0;
    for (let i = 0; i <= 90; i++) {
      const tt = (i / 90) * state.t;
      const g = simulateGate({ ...state, t: tt }, c.R0, c.rangeResM, (x) => state.base + state.rate * x);
      const xx = X2(g), yy = Y2(tt);
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = cyan; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.stroke();
    ctx.restore();
    // anlık noktalar
    const yNow = Y2(state.t);
    D.line(ctx, mx0, yNow, mx0 + mw, yNow, { color: D.withAlpha('#ffffff', 0.35), lw: 1.2 });
    D.glowDot(ctx, X2(c.R0), Y2(state.t), 3.8, green, 12, 1);
    D.glowDot(ctx, X2(c.falseRangeKm), Y2(state.t), 4.2, accent2, 14, 1);
    D.glowDot(ctx, X2(c.gate), Y2(state.t), 3.4, cyan, 12, 1);
    // animasyonlu tarama noktası
    const sweepT = D.mod(t * 0.25, 1) * state.t;
    const sweepKm = c.R0 + (state.base + state.rate * sweepT) / 1000;
    D.circle(ctx, X2(sweepKm), Y2(sweepT), 5, { stroke: D.withAlpha(accent2, 0.5), lw: 1.3 });
    // lejant
    D.line(ctx, mx0 + 10, By + Bh - 18, mx0 + 24, By + Bh - 18, { color: green, lw: 2 });
    D.text(ctx, 'gerçek echo', mx0 + 29, By + Bh - 14.5, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.7)' });
    D.line(ctx, mx0 + 106, By + Bh - 18, mx0 + 120, By + Bh - 18, { color: accent2, lw: 2 });
    D.text(ctx, 'DRFM kopyası', mx0 + 125, By + Bh - 14.5, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.7)' });
    D.line(ctx, mx0 + 220, By + Bh - 18, mx0 + 234, By + Bh - 18, { color: cyan, lw: 2, dash: [4, 3] });
    D.text(ctx, 'radar kapısı', mx0 + 239, By + Bh - 14.5, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.7)' });
    D.tag(ctx, Bx + Bw - 16, By + Bh - 22, c.captured ? 'KAPI ÇEKİLDİ' : 'KAPI GERÇEKTE', { color: c.captured ? '#1d1203' : '#07130c', bg: c.captured ? accent2 : green, size: 9, align: 'right', weight: 700 });

    // ============ SOL ALT: DRFM BLOK ŞEMASI ============
    const Cx = 18, Cy = 270, Cw = 634, Ch = 232;
    D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'DRFM ZİNCİRİ · ÖRNEKLE → SAKLA → GECİKTİR → YENİDEN YAY', Cx + 18, Cy + 23, { size: 10.2, family: 'mono', weight: 600, color: accent, ls: 0.95 });
    const blocks = [
      { t: 'RF ALICI', s: 'aşağı çevir', c: cyan },
      { t: 'ADC', s: `${state.bits} bit · ≥2B`, c: violet },
      { t: 'BELLEK', s: 'darbe kopyası', c: accent2 },
      { t: 'DSP', s: 'Δτ · Δf', c: accent },
      { t: 'DAC + RF', s: 'geri yayın', c: green },
    ];
    const bw = 102, gap = 19, startX = Cx + 24, by = Cy + 78, bh = 66;
    blocks.forEach((b, i) => {
      const bx = startX + i * (bw + gap);
      D.roundRect(ctx, bx, by, bw, bh, 11);
      ctx.fillStyle = D.withAlpha(b.c, 0.11); ctx.fill();
      ctx.strokeStyle = D.withAlpha(b.c, 0.55); ctx.lineWidth = 1.5; ctx.stroke();
      D.text(ctx, b.t, bx + bw / 2, by + 28, { size: 11.4, family: 'mono', weight: 600, color: b.c, align: 'center' });
      D.text(ctx, b.s, bx + bw / 2, by + 48, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center' });
      if (i < blocks.length - 1) {
        const x1 = bx + bw + 2, x2 = bx + bw + gap - 3;
        D.arrow(ctx, x1, by + bh / 2, x2, by + bh / 2, { color: 'rgba(220,232,247,0.4)', lw: 1.5, head: 5 });
      }
      // akan darbe paketçikleri
      const s = D.mod(t * 0.55 - i * 0.18, 1);
      D.glowDot(ctx, bx + D.clamp(s, 0, 1) * bw, by - 14, 2.2, b.c, 8, 0.7 * Math.min(1, s * 8, (1 - s) * 8));
    });
    // alt açıklama satırları
    D.text(ctx, `Niceleme: ${state.bits} bit → ideal SQNR = 6,02·N + 1,76 = ${fmtNum(c.sqnr, 1)} dB`, Cx + 22, Cy + 177, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.86)' });
    D.text(ctx, `Menzil çözünürlüğü: c·τ/2 = ${fmtNum(c.rangeResM, 1)} m   ·   gecikme adımı Δτ = ${fmtNum(c.delayUs, 2)} µs`, Cx + 22, Cy + 200, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.62)' });

    // ============ SAĞ ALT: NİCELEME & DURUM ============
    const Dx = 666, Dy = 270, Dw = 596, Dh = 232;
    D.panel(ctx, Dx, Dy, Dw, Dh, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'NİCELEME GÜRÜLTÜSÜ & İDEAL SQNR', Dx + 18, Dy + 23, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    const qx = Dx + 48, qy = Dy + 56, qw = Dw - 78, qh = 104;
    const bitsMin = 4, bitsMax = 12, sqMin = 20, sqMax = 78;
    const QX = (b) => qx + ((b - bitsMin) / (bitsMax - bitsMin)) * qw;
    const QY = (v) => qy + qh - ((D.clamp(v, sqMin, sqMax) - sqMin) / (sqMax - sqMin)) * qh;
    for (let i = 0; i <= 4; i++) {
      const v = sqMin + (i / 4) * (sqMax - sqMin);
      D.line(ctx, qx, QY(v), qx + qw, QY(v), { color: 'rgba(255,255,255,0.055)', lw: 1 });
      D.text(ctx, `${fmtNum(v, 0)}`, qx - 8, QY(v), { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right', baseline: 'middle' });
    }
    for (let b = 4; b <= 12; b += 2) {
      D.text(ctx, `${b}b`, QX(b), qy + qh + 16, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.48)', align: 'center' });
    }
    D.text(ctx, 'SQNR (dB)', qx, qy - 8, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)' });
    D.line(ctx, QX(bitsMin), QY(6.02 * bitsMin + 1.76), QX(bitsMax), QY(6.02 * bitsMax + 1.76), { color: violet, lw: 2.2 });
    D.glowDot(ctx, QX(state.bits), QY(c.sqnr), 4.2, accent2, 14, 1);
    D.line(ctx, QX(state.bits), qy, QX(state.bits), qy + qh, { color: D.withAlpha(accent2, 0.35), lw: 1.2, dash: [3, 4] });
    D.tag(ctx, QX(state.bits), Math.max(qy + 10, QY(c.sqnr) - 18), `${fmtNum(c.sqnr, 1)} dB`, { color: '#1d1203', bg: accent2, size: 9.6, align: 'center', weight: 700 });
    // durum kutusu
    const statusCol = c.captured ? accent2 : green;
    D.roundRect(ctx, Dx + 18, Dy + 172, Dw - 36, 46, 10);
    ctx.fillStyle = D.withAlpha(statusCol, 0.10); ctx.fill();
    ctx.strokeStyle = D.withAlpha(statusCol, 0.34); ctx.lineWidth = 1.2; ctx.stroke();
    D.text(ctx, c.captured ? 'KAPI SAHTE HEDEFE KİLİTLİ' : 'KAPI GERÇEK YANKIYI İZLİYOR', Dx + 30, Dy + 193, { size: 10.8, family: 'mono', weight: 600, color: statusCol });
    D.text(ctx, `Ölçülen menzil ${fmtNum(c.gate, 2)} km · gerçek ${fmtNum(c.R0, 2)} km · hata ${c.gateErrorM >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.gateErrorM), 0)} m`, Dx + 30, Dy + 210, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.66)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
