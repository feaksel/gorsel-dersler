// Lab 02 — Gyro Entegrasyonu & Drift: sabit bias + ARW gürültüsüyle açı entegrasyonu ve bias tahmini
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip, bindRange, bindToggle, setRO, fmtNum, makeGauss } from './common.js';

const MAX_T = 3600;
const NOISE = (() => {
  const g = makeGauss(20261218);
  const arr = new Float64Array(MAX_T + 1);
  for (let i = 0; i <= MAX_T; i++) arr[i] = g(0, 1);
  return arr;
})();

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Jiroskop entegrasyonu ve sürüklenme laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-omega', 'Gerçek dönüş hızı ω', -2, 2, 0.05, 0.05, (v) => `${fmtNum(v, 2)} °/s`)}
      ${ctlSlider('r-bias', 'Jiroskop bias', 0, 20, 0.5, 5, (v) => `${fmtNum(v, 1)} °/h`)}
      ${ctlSlider('r-arw', 'Açısal rastgele yürüyüş (ARW)', 0.05, 1, 0.05, 0.2, (v) => `${fmtNum(v, 2)} °/√h`)}
      ${ctlSlider('r-dur', 'Toplam süre', 10, 60, 5, 60, (v) => `${v} dk`)}
      ${ctlToggle('t-est', 'Bias tahmini + düzeltme', false, 'İlk 120 s durgun kalibrasyon')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-phase', l: 'Faz' }, { id: 'ro-time', l: 'Süre' }, { id: 'ro-true', l: 'Gerçek açı' },
        { id: 'ro-int', l: 'Entegre açı', big: true }, { id: 'ro-err', l: 'Açı hatası', big: true }, { id: 'ro-bias', l: 'Bias tahmini' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { omega: 0.05, bias: 5, arw: 0.2, duration: 60, estimate: false };
  bindRange(root, 'r-omega', state, 'omega', (v) => `${fmtNum(v, 2)} °/s`);
  bindRange(root, 'r-bias', state, 'bias', (v) => `${fmtNum(v, 1)} °/h`);
  bindRange(root, 'r-arw', state, 'arw', (v) => `${fmtNum(v, 2)} °/√h`);
  bindRange(root, 'r-dur', state, 'duration', (v) => `${v} dk`);
  bindToggle(root, 't-est', state, 'estimate');

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function simulate() {
    const T = state.duration * 60;
    const calN = Math.min(120, T);
    const sigSample = state.arw / 60; // °/s (1 s örnek)
    const bRate = state.bias / 3600;  // °/s
    const trueArr = new Float64Array(T + 1);
    const intArr = new Float64Array(T + 1);
    const bEstArr = new Float64Array(T + 1);
    const noiseArr = new Float64Array(T + 1);
    let thetaTrue = 0, thetaInt = 0, bEst = 0, sumMeas = 0;
    const calNuse = state.estimate ? calN : 0;
    for (let i = 1; i <= T; i++) {
      const inCal = i <= calN;
      const trueOmega = inCal ? 0 : state.omega;
      const noise = NOISE[i] * sigSample;
      const meas = trueOmega + bRate + noise;
      noiseArr[i] = noise;
      if (state.estimate && inCal) {
        sumMeas += meas;
        bEst = sumMeas / i;
      }
      const usedRate = meas - (state.estimate ? bEst : 0);
      thetaTrue += trueOmega;
      thetaInt += usedRate;
      trueArr[i] = thetaTrue;
      intArr[i] = thetaInt;
      bEstArr[i] = bEst * 3600;
    }
    return { T, calNuse, trueArr, intArr, bEstArr, noiseArr };
  }

  let sim = simulate();
  for (const id of ['r-omega', 'r-bias', 'r-arw', 'r-dur', 't-est']) {
    const el = root.querySelector(`#${id}`);
    if (el) el.addEventListener(el.type === 'range' ? 'input' : 'click', () => { sim = simulate(); });
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#c084fc', '#5ad7e8');
    const accent = '#c084fc', accent2 = '#5ad7e8', gold = '#fbbf24', green = '#34d399', red = '#fb7185', dim = 'rgba(206,222,244,.52)';
    const T = sim.T;
    const cursorT = Math.min(T, Math.floor(((t * 0.055 + 0.38) % 1) * T));
    const idx = Math.max(1, cursorT);
    const trueA = sim.trueArr[idx];
    const intA = sim.intArr[idx];
    const errA = intA - trueA;
    const bEst = sim.bEstArr[idx];
    const inCal = state.estimate && idx <= sim.calNuse;
    const tHours = idx / 3600;
    const arwBand = state.arw * Math.sqrt(tHours);

    ro('ro-phase', inCal ? 'Durgun kalibrasyon' : state.estimate ? 'Düzeltilmiş entegrasyon' : 'Ham entegrasyon');
    ro('ro-time', `${fmtNum(idx / 60, 1)} / ${state.duration} dk`);
    ro('ro-true', `${fmtNum(trueA, 2)}°`);
    ro('ro-int', `${fmtNum(intA, 2)}°`);
    ro('ro-err', `${errA >= 0 ? '+' : ''}${fmtNum(errA, 2)}°`);
    ro('ro-bias', state.estimate ? `${fmtNum(Math.max(0, bEst), 2)} °/h` : 'kapalı (0)');

    // ================= SOL PANEL: KADAN =================
    const L = { x: 18, y: 14, w: 600, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'JİROSKOP ENTEGRASYONU — AÇI DİYALİ', L.x + 22, L.y + 28, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.3 });
    const phaseTxt = inCal ? 'DURGUN KALİBRASYON (ω = 0)' : state.estimate ? 'BIAS DÜZELTMESİ AKTİF' : 'HAM ENTEGRASYON';
    D.tag(ctx, L.x + L.w - 22, L.y + 26, phaseTxt, { color: inCal ? '#fde68a' : state.estimate ? '#b7f7d8' : '#e9d5ff', bg: inCal ? 'rgba(251,191,36,.12)' : state.estimate ? 'rgba(52,211,153,.1)' : 'rgba(192,132,252,.12)', border: inCal ? 'rgba(251,191,36,.32)' : state.estimate ? 'rgba(52,211,153,.3)' : 'rgba(192,132,252,.32)', size: 9.6, align: 'right', upper: true, ls: 0.6, padX: 9, padY: 5, r: 7 });
    const cx = L.x + 300, cy = L.y + 232, R = 128;
    ctx.save();
    // halkalar
    ctx.strokeStyle = D.withAlpha(accent2, 0.28); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = D.withAlpha(accent2, 0.12); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.68, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.36, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const major = i % 6 === 0;
      const l = major ? 13 : 6;
      ctx.strokeStyle = D.withAlpha('#e8f0fc', major ? 0.65 : 0.24); ctx.lineWidth = major ? 1.6 : 1;
      ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * (R - l), cy - Math.cos(a) * (R - l)); ctx.lineTo(cx + Math.sin(a) * R, cy - Math.cos(a) * R); ctx.stroke();
    }
    [['0°', 0], ['90°', 90], ['180°', 180], ['270°', 270]].forEach(([lb, d]) => {
      const a = (d * Math.PI) / 180;
      D.text(ctx, lb, cx + Math.sin(a) * (R + 22), cy - Math.cos(a) * (R + 22), { size: 10.5, family: 'mono', weight: 600, color: d === 0 ? accent : 'rgba(214,228,246,.58)', align: 'center', baseline: 'middle' });
    });
    // GRW gürültü bulutu (küçük yay)
    const aTrue = (trueA * Math.PI) / 180;
    const aInt = (intA * Math.PI) / 180;
    ctx.strokeStyle = D.withAlpha(gold, 0.55); ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.9, -Math.PI / 2 + Math.min(aTrue, aInt), -Math.PI / 2 + Math.max(aTrue, aInt)); ctx.stroke();
    ctx.setLineDash([]);
    // gerçek açı iğnesi
    const needle = (a, len, col, lw, glow = 0) => {
      ctx.save();
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
      if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; }
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(a) * len, cy - Math.cos(a) * len); ctx.stroke();
      ctx.restore();
      D.circle(ctx, cx + Math.sin(a) * len, cy - Math.cos(a) * len, 6, { fill: col, stroke: 'rgba(5,10,20,.9)', lw: 2 });
    };
    needle(aTrue, R * 0.92, accent2, 3, 8);
    needle(aInt, R * 0.82, accent, 3.2, 10);
    D.circle(ctx, cx, cy, 8, { fill: '#0a1322', stroke: accent2, lw: 2 });
    D.circle(ctx, cx, cy, 2.6, { fill: '#fff' });
    ctx.restore();
    // efsane
    D.line(ctx, L.x + 34, L.y + 78, L.x + 58, L.y + 78, { color: accent2, lw: 3 });
    D.text(ctx, 'gerçek açı', L.x + 66, L.y + 82, { size: 11, family: 'mono', color: 'rgba(226,238,252,.76)' });
    D.line(ctx, L.x + 34, L.y + 102, L.x + 58, L.y + 102, { color: accent, lw: 3 });
    D.text(ctx, 'entegre açı (gyro)', L.x + 66, L.y + 106, { size: 11, family: 'mono', color: 'rgba(226,238,252,.76)' });
    // merkez kutusu
    D.text(ctx, `${fmtNum(trueA, 1)}°`, cx - 66, cy + R + 44, { size: 16, family: 'mono', weight: 600, color: accent2, align: 'center' });
    D.text(ctx, `${fmtNum(intA, 1)}°`, cx + 66, cy + R + 44, { size: 16, family: 'mono', weight: 600, color: accent, align: 'center' });
    D.text(ctx, 'gerçek', cx - 66, cy + R + 64, { size: 10, family: 'mono', color: dim, align: 'center' });
    D.text(ctx, 'entegre', cx + 66, cy + R + 64, { size: 10, family: 'mono', color: dim, align: 'center' });
    // üst okumalar
    D.text(ctx, `ω = ${fmtNum(state.omega, 2)} °/s  ·  bias = ${fmtNum(state.bias, 1)} °/h  ·  ARW = ${fmtNum(state.arw, 2)} °/√h`, L.x + 22, L.y + 486, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,.6)' });

    // ================= SAĞ PANEL: HATA GRAFİĞİ =================
    const R2 = { x: 630, y: 14, w: 632, h: 492 };
    D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'AÇI HATASI (ENTEGRE − GERÇEK) VE BELİRSİZLİK', R2.x + 22, R2.y + 28, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.1 });
    const gx = R2.x + 64, gy = R2.y + 76, gw = R2.w - 96, gh = 240;
    // ölçek
    let maxErr = 0.5;
    for (let i = 1; i <= T; i += Math.max(1, Math.floor(T / 200))) maxErr = Math.max(maxErr, Math.abs(sim.intArr[i] - sim.trueArr[i]));
    maxErr = Math.max(maxErr, state.arw * Math.sqrt(T / 3600) * 1.4, 0.5);
    const yMax = Math.ceil(maxErr * 1.18 * 2) / 2;
    const px = (sec) => gx + (sec / T) * gw;
    const py = (val) => gy + gh / 2 - (val / yMax) * (gh / 2);
    // ızgara
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1;
    for (let k = 1; k <= 4; k++) { const yy = gy + (gh * k) / 5; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); }
    for (let k = 1; k < 4; k++) { const xx = gx + (gw * k) / 4; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, gx, py(0), gx + gw, py(0), { color: 'rgba(255,255,255,.28)', lw: 1.3 });
    D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.26)', lw: 1.3 });
    // kalibrasyon bölgesi
    if (state.estimate) {
      const calX = px(sim.calNuse);
      ctx.save(); ctx.fillStyle = 'rgba(251,191,36,.06)'; ctx.fillRect(gx, gy, calX - gx, gh);
      ctx.strokeStyle = 'rgba(251,191,36,.35)'; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(calX, gy); ctx.lineTo(calX, gy + gh); ctx.stroke(); ctx.restore();
      D.text(ctx, 'kalibrasyon', (gx + calX) / 2, gy + 14, { size: 9.6, family: 'mono', color: 'rgba(251,191,36,.72)', align: 'center' });
    }
    // ±ARW zarfı
    const envPtsU = [], envPtsL = [];
    for (let i = 0; i <= T; i += Math.max(1, Math.floor(T / 120))) {
      const band = state.arw * Math.sqrt(i / 3600);
      envPtsU.push([px(i), py(Math.min(yMax, band))]);
      envPtsL.push([px(i), py(-Math.min(yMax, band))]);
    }
    D.polygon(ctx, envPtsU, { stroke: D.withAlpha(accent2, 0.55), lw: 1.5, closed: false, dash: [5, 5] });
    D.polygon(ctx, envPtsL, { stroke: D.withAlpha(accent2, 0.55), lw: 1.5, closed: false, dash: [5, 5] });
    // bias-only referans çizgisi (düzeltmesiz sürüklenme)
    if (state.estimate) {
      const refPts = [];
      for (let i = 0; i <= T; i += Math.max(1, Math.floor(T / 120))) {
        const drift = (state.bias / 3600) * Math.max(0, i - sim.calNuse);
        refPts.push([px(i), py(Math.max(-yMax, Math.min(yMax, drift)))]);
      }
      D.polygon(ctx, refPts, { stroke: D.withAlpha(gold, 0.5), lw: 1.6, closed: false, dash: [3, 4] });
    }
    // hata eğrisi (cursor'a kadar)
    const errPts = [];
    const step = Math.max(1, Math.floor(T / 400));
    for (let i = 1; i <= idx; i += step) errPts.push([px(i), py(Math.max(-yMax, Math.min(yMax, sim.intArr[i] - sim.trueArr[i])))]);
    errPts.push([px(idx), py(Math.max(-yMax, Math.min(yMax, errA)))]);
    if (errPts.length > 1) D.polygon(ctx, errPts, { stroke: state.estimate ? green : accent, lw: 2.6, closed: false });
    D.glowDot(ctx, px(idx), py(Math.max(-yMax, Math.min(yMax, errA))), 4.6, state.estimate ? green : accent, 14, 1);
    // eksen etiketleri
    D.text(ctx, `+${fmtNum(yMax, 1)}°`, gx - 10, gy + 4, { size: 10, family: 'mono', color: dim, align: 'right' });
    D.text(ctx, '0°', gx - 10, py(0) + 3, { size: 10, family: 'mono', color: dim, align: 'right' });
    D.text(ctx, `−${fmtNum(yMax, 1)}°`, gx - 10, gy + gh - 2, { size: 10, family: 'mono', color: dim, align: 'right' });
    [0, 0.25, 0.5, 0.75, 1].forEach((u) => {
      D.text(ctx, `${Math.round((T * u) / 60)} dk`, gx + gw * u, gy + gh + 20, { size: 10, family: 'mono', color: dim, align: u === 0 ? 'left' : u === 1 ? 'right' : 'center' });
    });
    D.text(ctx, '±ARW·√t zarfı', gx + gw - 8, gy + 16, { size: 10.2, family: 'mono', color: D.withAlpha(accent2, 0.85), align: 'right' });
    // efsane satırı
    D.line(ctx, R2.x + 24, R2.y + 348, R2.x + 42, R2.y + 348, { color: state.estimate ? green : accent, lw: 2.6 });
    D.text(ctx, state.estimate ? 'bias düzeltmeli hata' : 'ham entegrasyon hatası', R2.x + 48, R2.y + 352, { size: 10.4, family: 'mono', color: 'rgba(220,232,247,.72)' });
    if (state.estimate) {
      D.line(ctx, R2.x + 210, R2.y + 348, R2.x + 228, R2.y + 348, { color: gold, lw: 1.8, dash: [3, 4] });
      D.text(ctx, 'düzeltmesiz bias sürüklenmesi', R2.x + 234, R2.y + 352, { size: 10.4, family: 'mono', color: 'rgba(220,232,247,.66)' });
    }
    // alt kutular: bias karşılaştırma + anlık değerler
    const by = R2.y + 372;
    D.panel(ctx, R2.x + 20, by, 280, 102, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
    D.text(ctx, 'BIAS KESTİRİMİ', R2.x + 34, by + 20, { size: 9.6, family: 'mono', weight: 600, color: accent, ls: 0.9 });
    const bmax = Math.max(1, state.bias * 1.3);
    D.text(ctx, 'gerçek', R2.x + 34, by + 42, { size: 10, family: 'mono', color: dim });
    D.roundRect(ctx, R2.x + 78, by + 33, 150, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, R2.x + 78, by + 33, 150 * D.clamp(state.bias / bmax, 0, 1), 9, 4.5); ctx.fillStyle = gold; ctx.fill();
    D.text(ctx, `${fmtNum(state.bias, 1)}`, R2.x + 236, by + 42, { size: 10.4, family: 'mono', weight: 600, color: gold });
    D.text(ctx, 'tahmin', R2.x + 34, by + 66, { size: 10, family: 'mono', color: dim });
    D.roundRect(ctx, R2.x + 78, by + 57, 150, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, R2.x + 78, by + 57, 150 * D.clamp(Math.max(0, bEst) / bmax, 0, 1), 9, 4.5); ctx.fillStyle = state.estimate ? green : 'rgba(255,255,255,.22)'; ctx.fill();
    D.text(ctx, state.estimate ? `${fmtNum(Math.max(0, bEst), 2)} °/h` : 'kapalı', R2.x + 236, by + 66, { size: 10.4, family: 'mono', weight: 600, color: state.estimate ? green : dim });
    D.text(ctx, state.estimate ? 'ortalama ilk 120 s durgun örnekten' : 'tahmin kapalı — bias tamamen sürüklenir', R2.x + 34, by + 90, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,.48)' });

    D.panel(ctx, R2.x + 316, by, 296, 102, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
    D.text(ctx, 'ANLIK DEĞERLER', R2.x + 330, by + 20, { size: 9.6, family: 'mono', weight: 600, color: accent2, ls: 0.9 });
    D.text(ctx, `süre: ${fmtNum(idx / 60, 1)} dk  ·  hata: ${errA >= 0 ? '+' : ''}${fmtNum(errA, 2)}°`, R2.x + 330, by + 46, { size: 11.4, family: 'mono', weight: 600, color: '#f6f9fd' });
    D.text(ctx, `ARW zarfı (±1σ): ±${fmtNum(arwBand, 2)}°`, R2.x + 330, by + 68, { size: 10.4, family: 'mono', color: D.withAlpha(accent2, 0.9) });
    D.text(ctx, `θ(t) = ∫(ω + b + n) dt → hata = b·t`, R2.x + 330, by + 90, { size: 10, family: 'mono', color: 'rgba(206,222,244,.52)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
