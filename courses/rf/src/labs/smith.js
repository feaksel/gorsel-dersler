// Lab 02 — Smith Chart Eşleme Laboratuvarı (sürüklenebilir yük noktası, L-network / λ/4 / stub)
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH,
} from './common.js';
import { drawSmithGrid, smithPoint, gammaOfZ } from '../chapters/rf-common.js';
import {
  gammaLoad, vswrOfGamma, lNetwork, singleStubSolutions, gammaOfZ as gOfZ, cDiv,
} from '../data/rf-math.js';

const CX = 360, CY = 262, RAD = 200;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Smith chart eşleme laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-mode', 'Eşleme yöntemi', [
        { v: 'l', l: 'L-network' }, { v: 'q', l: 'Çeyrek dalga' }, { v: 'stub', l: 'Tek stub' },
      ], 'l', { wide: true })}
      ${ctlSlider('r-rl', 'Yük direnci R_L', 10, 300, 1, 100, (v) => `${fmtNum(v, 0)} Ω`)}
      ${ctlSlider('r-xl', 'Yük reaktansı X_L', -150, 150, 5, 0, (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 0)} Ω`)}
      ${ctlSlider('r-f', 'Frekans f', 10, 1000, 10, 100, (v) => `${fmtNum(v, 0)} MHz`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-g', l: 'Yük |Γ|' }, { id: 'ro-vswr', l: 'Yük VSWR' }, { id: 'ro-a', l: 'Q / Z₀′' },
        { id: 'ro-b', l: '1. Eleman' }, { id: 'ro-c', l: '2. Eleman' }, { id: 'ro-d', l: '3. Eleman' },
        { id: 'ro-match', l: 'Eşleme sonucu', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { canvas, ctx, prepare } = setupCanvas(root);
  canvas.style.touchAction = 'none';
  canvas.style.cursor = 'crosshair';
  const state = { mode: 'l', rl: 100, xl: 0, f: 100 };

  const setROLabel = (id, label) => {
    const el = root.querySelector(`[data-ro="${id}"]`);
    if (el && el.previousElementSibling) el.previousElementSibling.textContent = label;
  };
  const fmtLen = (lam) => (lam >= 0.001 ? `${fmtNum(lam, 4)} λ` : `${fmtNum(lam * 1000, 1)} mλ`);
  const fmtC = (c) => (c >= 1e-9 ? `${fmtNum(c * 1e12, c * 1e12 < 10 ? 2 : 1)} pF` : `${fmtNum(c * 1e15, 1)} fF`);
  const fmtL = (l) => (l >= 1e-6 ? `${fmtNum(l * 1e9, l * 1e9 < 10 ? 2 : 1)} nH` : `${fmtNum(l * 1e12, 1)} pH`);

  function setSlider(id, val) {
    const inp = root.querySelector(`#${id}`);
    if (!inp) return;
    inp.value = String(val);
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  }
  bindRange(root, 'r-rl', state, 'rl', (v) => `${fmtNum(v, 0)} Ω`);
  bindRange(root, 'r-xl', state, 'xl', (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 0)} Ω`);
  bindRange(root, 'r-f', state, 'f', (v) => `${fmtNum(v, 0)} MHz`);
  bindSeg(root, 'seg-mode', state, 'mode', () => {});

  // Sürükleme: Smith chart üzerinde yük noktası
  let dragging = false;
  const toWorld = (e) => {
    const rect = canvas.getBoundingClientRect();
    return [((e.clientX - rect.left) / rect.width) * LW, ((e.clientY - rect.top) / rect.height) * LH];
  };
  const applyPointer = (e) => {
    const [wx, wy] = toWorld(e);
    let gx = (wx - CX) / RAD, gy = (CY - wy) / RAD;
    const mag = Math.hypot(gx, gy);
    if (mag > 0.95) { gx = (gx / mag) * 0.95; gy = (gy / mag) * 0.95; }
    // Γ → z = (1+Γ)/(1−Γ)
    const z = cDiv({ re: 1 + gx, im: gy }, { re: 1 - gx, im: -gy });
    const rl = Math.min(300, Math.max(10, z.re * 50));
    const xl = Math.min(150, Math.max(-150, z.im * 50));
    setSlider('r-rl', Math.round(rl));
    setSlider('r-xl', Math.round(xl / 5) * 5);
  };
  canvas.addEventListener('pointerdown', (e) => {
    const [wx, wy] = toWorld(e);
    const d = Math.hypot(wx - CX, wy - CY);
    if (d <= RAD + 18) {
      dragging = true;
      try { canvas.setPointerCapture(e.pointerId); } catch { /* */ }
      applyPointer(e);
    }
  });
  canvas.addEventListener('pointermove', (e) => { if (dragging) applyPointer(e); });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };

  function compute() {
    const fHz = state.f * 1e6, w = 2 * Math.PI * fHz;
    const zl = { re: state.rl, im: state.xl };
    const gL = gammaLoad(zl.re, zl.im, 50);
    const mag = Math.hypot(gL.re, gL.im);
    const vswr = vswrOfGamma(gL.re, gL.im);
    const res = { gL, mag, vswr, mode: state.mode, paths: [], notes: [], ok: true };
    // Reaktans iptali
    const cancel = Math.abs(state.xl) > 0.01 ? { X: -state.xl, type: state.xl > 0 ? 'C' : 'L' } : null;
    res.cancel = cancel;
    if (state.mode === 'l') {
      const RL = state.rl;
      if (RL >= 50) {
        const { Q, Xs, Xp } = lNetwork(50, RL);
        res.Q = Q; res.aLabel = 'Q'; res.aVal = fmtNum(Q, 3);
        res.bLabel = 'Seri eleman (kaynak tarafı)'; res.bVal = `L = ${fmtL(Xs / w)}  (X = +${fmtNum(Xs, 1)} Ω)`;
        res.cLabel = 'Paralel eleman (yüke paralel)'; res.cVal = `C = ${fmtC(1 / (w * Xp))}  (X = ${fmtNum(Xp, 1)} Ω)`;
        res.dLabel = cancel ? 'Yük reaktansı iptali' : 'Topoloji';
        res.dVal = cancel ? `Seri ${cancel.type} (${fmtNum(Math.abs(cancel.X), 1)} Ω)` : 'Alçak geçiren L-network (seri L + paralel C)';
        res.matchVal = '50,0 Ω (teorik uyum)';
        // chart path: yük → (iptal) → paralel C → seri L → merkez
        const z0 = { re: RL / 50, im: 0 };
        if (cancel) res.paths.push([[RL / 50, state.xl / 50], [RL / 50, 0]]);
        // paralel C: y = 1/z0 + j b, b: 0→Q/RL_norm? normalized yL=1/z0; b from 0 to Q/(RL/50)? wait normalized: y = 50/RL + j b; final y = (1+jQ)/(RL/50) = (1+jQ)/(1+Q²)*... let's derive: RL/50 = 1+Q² → yL=1/(1+Q²); add jb with b=Q/(1+Q²) → y=(1+jQ)/(1+Q²)=1/(1−jQ)? z=1/y=1−jQ. Good.
        const rn = RL / 50, bEnd = Q / rn;
        const pts1 = [];
        for (let k = 0; k <= 30; k++) { const bb = (bEnd * k) / 30; const z = cDiv({ re: 1, im: 0 }, { re: 1 / rn, im: bb }); pts1.push([z.re, z.im]); }
        res.paths.push(pts1);
        const pts2 = []; for (let k = 1; k <= 24; k++) pts2.push([1, -Q * (1 - k / 24)]);
        res.paths.push(pts2);
        res.midPoint = [1, -Q];
      } else {
        const { Q, Xs, Xp } = lNetwork(RL, 50);
        res.Q = Q; res.aLabel = 'Q'; res.aVal = fmtNum(Q, 3);
        res.bLabel = 'Seri eleman (yüke seri)'; res.bVal = `L = ${fmtL(Xs / w)}  (X = +${fmtNum(Xs, 1)} Ω)`;
        res.cLabel = 'Paralel eleman (kaynak tarafı)'; res.cVal = `C = ${fmtC(1 / (w * Xp))}  (X = ${fmtNum(Xp, 1)} Ω)`;
        res.dLabel = cancel ? 'Yük reaktansı iptali' : 'Topoloji';
        res.dVal = cancel ? `Seri ${cancel.type} (${fmtNum(Math.abs(cancel.X), 1)} Ω)` : 'Yüksek direnç kaynak tarafında: seri L + paralel C';
        res.matchVal = '50,0 Ω (teorik uyum)';
        res.paths.push([[RL / 50, state.xl / 50], [RL / 50, 0]]);
        const rn = RL / 50;
        const pts1 = []; for (let k = 0; k <= 24; k++) pts1.push([rn, (Q * rn * k) / 24]);
        res.paths.push(pts1);
        const zAfterSeries = { re: rn, im: Q * rn };
        const yStart = cDiv({ re: 1, im: 0 }, zAfterSeries); // ≈ 1 - jQ
        const pts2 = [];
        for (let k = 1; k <= 30; k++) { const bb = -yStart.im * (1 - k / 30); const z = cDiv({ re: 1, im: 0 }, { re: yStart.re, im: bb }); pts2.push([z.re, z.im]); }
        res.paths.push(pts2);
      }
      res.notes = [`Q = √(R_yüksek/R_düşük − 1) = ${fmtNum(res.Q, 3)}`, `Bant genişliği ≈ 1/Q = %${fmtNum(100 / res.Q, 0)} (fraksiyonel)`];
    } else if (state.mode === 'q') {
      const z0p = Math.sqrt(50 * state.rl);
      const lam0 = 299792458 / fHz;
      const lamG = lam0 * 0.66;
      const lq = lamG / 4;
      res.aLabel = 'Trafo Z₀′ = √(50·RL)'; res.aVal = `${fmtNum(z0p, 1)} Ω`;
      res.bLabel = 'Bölüm uzunluğu'; res.bVal = `λg/4 = ${fmtNum(lq * 100, 2)} cm`;
      res.cLabel = 'λg (VF 0,66)'; res.cVal = `${fmtNum(lamG * 100, 1)} cm @ ${fmtNum(state.f, 0)} MHz`;
      res.dLabel = 'Yük reaktansı iptali'; res.dVal = cancel ? `Seri ${cancel.type} (${fmtNum(Math.abs(cancel.X), 1)} Ω)` : 'Gerekmez (yük dirençli)';
      res.matchVal = '50,0 Ω (tasarım frekansında)';
      res.Q = null;
      res.notes = ['Dar bant: elektriksel uzunluk frekansla kayar.', `λ₀ = ${fmtNum(lam0 * 100, 1)} cm → λg = 0,66·λ₀ = ${fmtNum(lamG * 100, 1)} cm`];
      res.paths.push([[state.rl / 50, 0], [1, 0]]);
    } else {
      const zNorm = { re: state.rl / 50, im: state.xl / 50 };
      const sols = singleStubSolutions(zNorm, 50);
      if (!sols.length) {
        res.ok = false;
        res.aLabel = 'Stub'; res.aVal = 'gerekmez';
        res.bLabel = '—'; res.bVal = 'yük zaten 50 Ω’a yakın';
        res.cLabel = '—'; res.cVal = '—'; res.dLabel = '—'; res.dVal = '—';
        res.matchVal = '50,0 Ω (zaten uyumlu)';
        res.notes = ['Yük normalize edildiğinde merkezde; stub gerekmez.'];
      } else {
        const s = sols[0];
        const l1 = s.l1, lShort = s.lShort, lOpen = s.lOpen;
        res.bNeed = s.bNeed;
        const lam0 = 299792458 / fHz;
        res.aLabel = 'Hattaki konum l₁'; res.aVal = fmtLen(l1);
        res.bLabel = 'Kısa devre stub'; res.bVal = `${fmtLen(lShort)}  (${fmtNum(lShort * lam0 * 100, 2)} cm)`;
        res.cLabel = 'Açık devre stub'; res.cVal = `${fmtLen(lOpen)}  (${fmtNum(lOpen * lam0 * 100, 2)} cm)`;
        res.dLabel = 'İkinci çözüm'; res.dVal = sols[1] ? `l₁ = ${fmtLen(sols[1].l1)} · açık stub ${fmtLen(sols[1].lOpen)}` : '—';
        res.matchVal = '50,0 Ω (teorik uyum)';
        res.Q = null;
        res.notes = [`Gerekli normalize süseptans: b_stub = −j${fmtNum(Math.abs(s.bNeed), 3)}`, 'λ/2 periyodiklik: aynı stub birçok yükle çalışır.'];
        // Chart path: döngü + g=1 üzerinde stub
        const gL2 = gOfZ(zNorm.re, zNorm.im);
        const gm = Math.hypot(gL2.re, gL2.im);
        const angL = Math.atan2(gL2.im, gL2.re), angX = Math.atan2(s.gamma.im, s.gamma.re);
        let dAng = angL - angX; while (dAng < 0) dAng += 2 * Math.PI;
        const leafPts = [];
        for (let k = 0; k <= 36; k++) {
          const ang = angL - (dAng * k) / 36;
          const g = { re: gm * Math.cos(ang), im: gm * Math.sin(ang) };
          const z = cDiv({ re: 1 + g.re, im: g.im }, { re: 1 - g.re, im: -g.im });
          leafPts.push([z.re, z.im]);
        }
        res.paths.push(leafPts);
        const leaf2 = [];
        for (let k = 1; k <= 24; k++) {
          const bb = s.yNorm.im * (1 - k / 24);
          const den = 1 + bb * bb;
          leaf2.push([1 / den, -bb / den]);
        }
        res.paths.push(leaf2);
        res.midPoint = [s.gamma.re, s.gamma.im];
      }
    }
    if (res.mode === 'l') res.aVal = fmtNum(res.Q, 3);
    return res;
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#a78bfa', '#7cc4ff');
    const a = '#a78bfa', b = '#7cc4ff', amber = '#fbbf24', green = '#34e7a8', red = '#fb7185';
    const r = compute();
    const { gL, mag, vswr, mode } = r;

    ro('ro-g', fmtNum(mag, 3));
    ro('ro-vswr', vswr > 60 ? '∞' : fmtNum(vswr, 2));
    setROLabel('ro-a', r.aLabel); ro('ro-a', r.aVal);
    setROLabel('ro-b', r.bLabel); ro('ro-b', r.bVal);
    setROLabel('ro-c', r.cLabel); ro('ro-c', r.cVal);
    setROLabel('ro-d', r.dLabel); ro('ro-d', r.dVal);
    ro('ro-match', r.matchVal);

    // Sol: Smith chart panel
    D.panel(ctx, 24, 18, 680, 484, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'SMITH CHART  ·  GERÇEK Γ DÖNÜŞÜMÜ  ·  YÜK NOKTASINI SÜRÜKLEYİN', 44, 44, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.6 });
    const tx = 360, ty = 266, rad = 194;
    drawSmithGrid(ctx, tx, ty, rad, { accent: a, accent2: b, rVals: [0.2, 0.5, 1, 2, 5], xVals: [0.5, 1, 2], labels: true, rLabelSize: 9.4, showMatch: true, reveal: 1 });
    // yük |Γ| dairesi
    D.circle(ctx, tx, ty, Math.min(0.98, mag) * rad, { stroke: D.withAlpha(amber, 0.35), lw: 1.4, dash: [5, 5] });
    // eşleme yolları
    r.paths.forEach((pts, i) => {
      if (!pts.length) return;
      ctx.beginPath();
      pts.forEach(([rz, xz], k) => { const g = gammaOfZ(rz, xz); const px = tx + g.re * rad, py = ty - g.im * rad; if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
      ctx.strokeStyle = i === 0 && r.cancel ? amber : D.withAlpha(green, 0.9);
      ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = green; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
      const [lr, lx] = pts[pts.length - 1]; const ge = gammaOfZ(lr, lx);
      D.glowDot(ctx, tx + ge.re * rad, ty - ge.im * rad, 4.2, green, 8, 0.95);
    });
    if (r.midPoint) {
      const mp = gammaOfZ(r.midPoint[0], r.midPoint[1]);
      D.glowDot(ctx, tx + mp.re * rad, ty - mp.im * rad, 4.4, amber, 8, 1);
    }
    // yük noktası (sürüklenebilir)
    const pxL = tx + gL.re * rad, pyL = ty - gL.im * rad;
    D.circle(ctx, pxL, pyL, 13 + 3 * Math.sin(t * 3), { stroke: D.withAlpha(red, 0.7), lw: 2 });
    smithPoint(ctx, tx, ty, rad, state.rl / 50, state.xl / 50, { color: red, label: `ZL = ${fmtNum(state.rl, 0)} ${state.xl >= 0 ? '+' : '−'} j${fmtNum(Math.abs(state.xl), 0)} Ω`, labelOff: [14, -18], radius: 6 });
    D.text(ctx, 'sürükle: yük empedansı değişir', tx, 492, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center' });

    // Sağ: hesap paneli
    D.panel(ctx, 720, 18, 536, 484, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, mode === 'l' ? 'L-NETWORK TASARIMI' : mode === 'q' ? 'ÇEYREK DALGA TRAFO' : 'TEK STUB EŞLEME', 742, 44, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
    D.text(ctx, `f = ${fmtNum(state.f, 0)} MHz  ·  ω = ${fmtNum(2 * Math.PI * state.f / 1000, 3)} rad/ns  ·  Z₀ = 50 Ω`, 1236, 44, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.7)', align: 'right' });

    if (mode === 'l') {
      D.text(ctx, 'Q = √(R_yüksek / R_düşük − 1)', 744, 82, { size: 16, family: 'mono', weight: 600, color: '#f5f9fe' });
      D.text(ctx, `Q = ${fmtNum(r.Q, 3)}   ·   X_seri = Q·R_düşük   ·   X_paralel = R_yüksek / Q`, 744, 108, { size: 11.4, family: 'mono', color: 'rgba(214,228,247,0.78)' });
      // eleman kartları
      const cards = [
        ['1', r.bLabel, r.bVal, green],
        ['2', r.cLabel, r.cVal, b],
        ['3', r.dLabel, r.dVal, amber],
      ];
      cards.forEach(([n, lab, val, col], i) => {
        const yy = 132 + i * 74;
        D.panel(ctx, 742, yy, 492, 62, { fill: D.mix('#08101d', col, 0.07), stroke: D.withAlpha(col, 0.3), r: 12 });
        D.circle(ctx, 768, yy + 31, 15, { fill: D.withAlpha(col, 0.2), stroke: D.withAlpha(col, 0.6), lw: 1.4 });
        D.text(ctx, n, 768, yy + 35, { size: 12, family: 'mono', weight: 700, color: col, align: 'center' });
        D.text(ctx, lab, 794, yy + 24, { size: 10.2, family: 'mono', color: col });
        D.text(ctx, val, 794, yy + 46, { size: 13.2, family: 'mono', weight: 600, color: '#f6f9fe', maxWidth: 426 });
      });
      // tasarım kontrolü
      D.panel(ctx, 742, 362, 492, 64, { fill: D.withAlpha(green, 0.08), stroke: D.withAlpha(green, 0.35), r: 12 });
      D.text(ctx, 'EŞLEME KONTROLÜ', 758, 384, { size: 10, family: 'mono', weight: 700, color: green, ls: 0.5 });
      D.text(ctx, 'ZL → (seri reaktans) → (paralel sıseptans) → Zin = 50,0 Ω', 758, 408, { size: 11, family: 'mono', color: 'rgba(218,236,250,0.86)', maxWidth: 460 });
      D.text(ctx, r.notes[0], 744, 452, { size: 11, family: 'mono', color: 'rgba(214,228,247,0.75)' });
      D.text(ctx, r.notes[1], 744, 474, { size: 11, family: 'mono', color: 'rgba(214,228,247,0.75)' });
    } else if (mode === 'q') {
      D.text(ctx, "Z₀′ = √(Z₀ · ZL)", 744, 84, { size: 18, family: 'mono', weight: 600, color: '#f5f9fe' });
      D.text(ctx, `Z₀′ = √(50 · ${fmtNum(state.rl, 0)}) = ${fmtNum(Math.sqrt(50 * state.rl), 2)} Ω`, 744, 116, { size: 14.5, family: 'mono', weight: 600, color: green });
      // çeyrek dalga şeması
      const bx0 = 770, by = 196, bw = 400, bh = 44;
      D.roundRect(ctx, bx0, by, bw, bh, 9); ctx.fillStyle = D.mix('#0f1e35', green, 0.25); ctx.fill(); ctx.strokeStyle = green; ctx.lineWidth = 2; ctx.stroke();
      D.text(ctx, 'λ/4  ·  Z₀′', bx0 + bw / 2, by + 27, { size: 13, family: 'mono', weight: 700, color: '#f7fafe', align: 'center' });
      D.line(ctx, bx0 - 60, by + bh / 2, bx0, by + bh / 2, { color: 'rgba(226,238,254,0.5)', lw: 3 });
      D.line(ctx, bx0 + bw, by + bh / 2, bx0 + bw + 60, by + bh / 2, { color: 'rgba(226,238,254,0.5)', lw: 3 });
      D.text(ctx, '50 Ω', bx0 - 60, by + bh / 2 - 14, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });
      D.text(ctx, `${fmtNum(state.rl, 0)} Ω`, bx0 + bw + 60, by + bh / 2 - 14, { size: 10.5, family: 'mono', weight: 600, color: red, align: 'center' });
      D.text(ctx, `l = λg/4 = ${fmtNum((299792458 / (state.f * 1e6)) * 0.66 / 4 * 100, 2)} cm @ VF 0,66`, 744, 278, { size: 12.2, family: 'mono', weight: 600, color: amber });
      r.notes.forEach((n, i) => D.text(ctx, n, 744, 320 + i * 26, { size: 11.4, family: 'mono', color: 'rgba(214,228,247,0.78)' }));
      D.panel(ctx, 742, 376, 492, 80, { fill: D.withAlpha(green, 0.08), stroke: D.withAlpha(green, 0.35), r: 12 });
      D.text(ctx, 'Zin(λ/4) = Z₀′² / ZL = 50²·RL / RL = 50 Ω', 758, 408, { size: 11.6, family: 'mono', weight: 600, color: '#e9f6ee', maxWidth: 460 });
      D.text(ctx, 'Tasarım frekansında ideal uyum; bant dışında hızla bozulur. Çok kademeli trafo bant genişletir.', 758, 432, { size: 10.2, family: 'body', color: 'rgba(214,228,247,0.72)', maxWidth: 460 });
    } else {
      D.text(ctx, 'Hattı jeneratöre doğru g = 1’e ilerlet, kalan süseptansı stub iptal etsin.', 744, 82, { size: 12, family: 'body', weight: 500, color: 'rgba(214,228,247,0.82)', maxWidth: 490 });
      const rows = [
        ['l₁ (yükten stub’a)', r.aVal, amber],
        ['Kısa devre stub', r.bVal, green],
        ['Açık devre stub', r.cVal, b],
        [r.dLabel, r.dVal, a],
      ];
      rows.forEach(([k, v, col], i) => {
        const yy = 112 + i * 66;
        D.panel(ctx, 742, yy, 492, 56, { fill: D.mix('#08101d', col, 0.06), stroke: D.withAlpha(col, 0.26), r: 11 });
        D.text(ctx, k, 758, yy + 22, { size: 10, family: 'mono', color: col });
        D.text(ctx, v, 758, yy + 43, { size: 13, family: 'mono', weight: 600, color: '#f6f9fe', maxWidth: 460 });
      });
      r.notes.forEach((n, i) => D.text(ctx, n, 744, 394 + i * 24, { size: 11, family: 'mono', color: 'rgba(214,228,247,0.75)' }));
      D.panel(ctx, 742, 434, 492, 52, { fill: D.withAlpha(green, 0.08), stroke: D.withAlpha(green, 0.35), r: 12 });
      D.text(ctx, `Stub, y = 1 + j${fmtNum(Math.abs(r.bNeed || 0), 3)} süseptansını −j${fmtNum(Math.abs(r.bNeed || 0), 3)} ile iptal eder → 50 Ω`, 758, 464, { size: 10.6, family: 'mono', weight: 600, color: '#e9f6ee', maxWidth: 460 });
    }
    void t;
  }

  let raf = 0;
  const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
