// Lab 04 — Döngü Alanı & Kablo Yerleşimi
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, fmtFreq, logRange } from './common.js';

const ACC = '#ffb347', ACC2 = '#34d399', CYAN = '#38bdf8', RED = '#ff6b6b';
const C_LIGHT = 299792458;
const BUDGET_V = 5e-3; // 5 mV tepe gürültü bütçesi

export function loopEval(st) {
  const f = logRange(st.fLog, 50, 1e6);
  const B = logRange(st.bLog, 1e-7, 1e-4); // T (0.1 µT – 100 µT)
  const d = st.dMm * 1e-3;
  const L = st.len;
  const twist = st.cable === 'burgu' ? 0.1 : 1;
  const A = d * L * twist;
  const V = 2 * Math.PI * f * B * A;
  const lambda = C_LIGHT / f;
  const Iref = 1e-3; // 1 mA döngü akımı
  const r = 3;
  const E = 120 * Math.PI * Math.PI * Iref * A / (lambda * lambda * r);
  const margin = 20 * Math.log10(BUDGET_V / Math.max(1e-15, V));
  const gain = 20 * Math.log10(A / 0.05); // 100 mm düz çift, 0.5 m referansı
  return { f, B, d, L, twist, A, V, lambda, E, margin, gain };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Döngü alanı ve kablo yerleşimi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-d', 'İletkenler arası ayrım', 1, 100, 1, 50, (v) => `${v} mm`)}
      ${ctlSlider('r-l', 'Döngü (paralel koşu) uzunluğu', 0.1, 2, 0.05, 0.5, (v) => `${fmtNum(v, 2)} m`)}
      ${ctlSlider('r-f', 'Gürültü frekansı', 0, 100, 1, 54, (v) => fmtFreq(logRange(v, 50, 1e6)))}
      ${ctlSlider('r-b', 'Dış manyetik alan B', 0, 100, 1, 67, (v) => `${fmtNum(logRange(v, 1e-7, 1e-4) * 1e6, 1)} µT`)}
      ${ctlSeg('s-cable', 'Kablo türü', [{ v: 'duz', l: 'Düz çift' }, { v: 'burgu', l: 'Çift burgu (×0,1)' }], 'duz')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-v', l: 'Endüklenen gürültü (tepe)', big: true },
        { id: 'ro-a', l: 'Etkin halka alanı', big: true },
        { id: 'ro-dbuv', l: 'Gürültü seviyesi' },
        { id: 'ro-rad', l: 'Işıma endeksi (3 m, 1 mA)' },
        { id: 'ro-margin', l: '5 mV bütçesine göre marj' },
        { id: 'ro-gain', l: '100 mm düz referansa göre' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { dMm: 50, len: 0.5, fLog: 54, bLog: 67, cable: 'duz' };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  bindRange(root, 'r-d', state, 'dMm', (v) => `${v} mm`);
  bindRange(root, 'r-l', state, 'len', (v) => `${fmtNum(v, 2)} m`);
  bindRange(root, 'r-f', state, 'fLog', (v) => fmtFreq(logRange(v, 50, 1e6)));
  bindRange(root, 'r-b', state, 'bLog', (v) => `${fmtNum(logRange(v, 1e-7, 1e-4) * 1e6, 1)} µT`);
  bindSeg(root, 's-cable', state, 'cable', () => {}, (v) => v, (v) => (v === 'burgu' ? 'Çift burgu' : 'Düz çift'));

  const fmtV = (v) => {
    if (v >= 1) return `${fmtNum(v, 2)} V`;
    if (v >= 1e-3) return `${fmtNum(v * 1e3, 2)} mV`;
    if (v >= 1e-6) return `${fmtNum(v * 1e6, 1)} µV`;
    return `${fmtNum(v * 1e9, 1)} nV`;
  };
  const fmtArea = (a) => (a * 1e4 >= 1 ? `${fmtNum(a * 1e4, 2)} cm²` : `${fmtNum(a * 1e6, 1)} mm²`);

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const ev = loopEval(state);
    ro('ro-v', fmtV(ev.V));
    ro('ro-a', fmtArea(ev.A));
    ro('ro-dbuv', `${fmtNum(20 * Math.log10(Math.max(1e-12, ev.V) / 1e-6), 1)} dBµV`);
    ro('ro-rad', `${fmtNum(20 * Math.log10(Math.max(1e-15, ev.E) / 1e-6), 1)} dBµV/m`);
    ro('ro-margin', `${ev.margin >= 0 ? '+' : '−'}${fmtNum(Math.abs(ev.margin), 1)} dB`);
    ro('ro-gain', `${ev.gain >= 0 ? '+' : '−'}${fmtNum(Math.abs(ev.gain), 1)} dB`);

    // ================= SOL: DÖNGÜ ŞEMASI =================
    const L = { x: 24, y: 18, w: 600, h: 484 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KABLO DÖNGÜSÜ — GİDİŞ VE DÖNÜŞ YOLU', L.x + 22, L.y + 27, { size: 11, family: 'mono', weight: 600, color: ACC, ls: 1.4 });

    const x0 = L.x + 96, x1 = L.x + L.w - 96;
    const cy = L.y + 180;
    const gap = 9 + state.dMm * 0.92;
    const yA = cy - gap, yB = cy + gap;
    // Kaynak (sensör/devre) ve yük
    D.panel(ctx, L.x + 22, cy - 58, 64, 116, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.13)', r: 12 });
    D.text(ctx, 'SİNYAL', L.x + 54, cy - 20, { size: 9.5, family: 'mono', weight: 600, color: ACC2, align: 'center' });
    D.text(ctx, 'KAYNAĞI', L.x + 54, cy - 5, { size: 9.5, family: 'mono', weight: 600, color: ACC2, align: 'center' });
    D.text(ctx, 'YÜK', L.x + 54, cy + 22, { size: 9.5, family: 'mono', weight: 600, color: 'rgba(210,225,244,0.5)', align: 'center' });
    D.panel(ctx, L.x + L.w - 86, cy - 58, 64, 116, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.13)', r: 12 });
    D.text(ctx, 'ALICI', L.x + L.w - 54, cy - 6, { size: 9.8, family: 'mono', weight: 600, color: CYAN, align: 'center' });
    D.text(ctx, 'GİRİŞ', L.x + L.w - 54, cy + 10, { size: 9.8, family: 'mono', weight: 600, color: CYAN, align: 'center' });

    // Halka alanı dolgusu
    const bx0 = L.x + 90, bx1 = L.x + L.w - 90;
    ctx.save();
    const ag = ctx.createLinearGradient(0, yA, 0, yB);
    ag.addColorStop(0, D.withAlpha(ACC, 0.05)); ag.addColorStop(0.5, D.withAlpha(RED, 0.18 * Math.min(1, 0.25 + ev.V / 0.02))); ag.addColorStop(1, D.withAlpha(ACC, 0.05));
    ctx.fillStyle = ag; ctx.fillRect(bx0, yA, bx1 - bx0, yB - yA);
    ctx.strokeStyle = D.withAlpha(ACC, 0.35); ctx.lineWidth = 1; ctx.setLineDash([4, 5]);
    ctx.strokeRect(bx0, yA, bx1 - bx0, yB - yA);
    ctx.restore();

    // Manyetik alan işaretleri (sayfa düzlemine giren ⊗, salınan)
    const cols = 9;
    for (let i = 0; i < cols; i++) {
      const fx = bx0 + ((i + 0.5) / cols) * (bx1 - bx0);
      for (let r = 0; r < 3; r++) {
        const fy = yA + ((r + 0.5) / 3) * (yB - yA);
        const pulseF = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.4 + i * 0.5 + r * 0.7), 2);
        D.circle(ctx, fx, fy, 5.5, { stroke: D.withAlpha(ACC2, 0.2 + 0.6 * pulseF), lw: 1.5 });
        D.line(ctx, fx - 3.4, fy - 3.4, fx + 3.4, fy + 3.4, { color: D.withAlpha(ACC2, 0.2 + 0.6 * pulseF), lw: 1.5 });
        D.line(ctx, fx - 3.4, fy + 3.4, fx + 3.4, fy - 3.4, { color: D.withAlpha(ACC2, 0.2 + 0.6 * pulseF), lw: 1.5 });
      }
    }
    D.text(ctx, `B = ${fmtNum(ev.B * 1e6, 1)} µT`, bx1 - 6, yA - 10, { size: 10.5, family: 'mono', weight: 600, color: ACC2, align: 'right' });
    D.text(ctx, `A = ${fmtArea(ev.A)}`, bx0 + 6, yA - 10, { size: 10.5, family: 'mono', weight: 600, color: ACC, align: 'left' });

    // İletkenler
    const twistOn = state.cable === 'burgu';
    if (twistOn) {
      for (let pass = 0; pass < 2; pass++) {
        ctx.save(); ctx.strokeStyle = pass === 0 ? ACC : ACC2; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 160; i++) {
          const s = i / 160;
          const x = bx0 - 8 + s * (bx1 - bx0 + 16);
          const y = cy + (pass === 0 ? 1 : -1) * Math.sin(s * Math.PI * 2 * 14) * Math.max(7, gap * 0.45);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke(); ctx.restore();
      }
      D.text(ctx, 'burgu: ardışık halkalar zıt yönlü → etkin alan ≈ ×0,1', (bx0 + bx1) / 2, cy + gap + 52, { size: 10.5, family: 'mono', color: D.withAlpha(ACC2, 0.8), align: 'center' });
    } else {
      D.line(ctx, bx0 - 8, yA, bx1 + 8, yA, { color: ACC, lw: 3 });
      D.line(ctx, bx0 - 8, yB, bx1 + 8, yB, { color: ACC2, lw: 3 });
      // Akım noktaları: üstte sağa, altta sola
      for (let k = 0; k < 7; k++) {
        const s = D.mod(k / 7 + t * 0.22, 1);
        D.glowDot(ctx, bx0 + s * (bx1 - bx0), yA, 3.4, ACC, 10, Math.min(1, s * 8, (1 - s) * 8));
        D.glowDot(ctx, bx1 - s * (bx1 - bx0), yB, 3.4, ACC2, 10, Math.min(1, s * 8, (1 - s) * 8));
      }
      D.polygon(ctx, [[bx0 + (bx1 - bx0) * 0.5 + 8, yA], [bx0 + (bx1 - bx0) * 0.5, yA - 6], [bx0 + (bx1 - bx0) * 0.5, yA + 6]], { fill: ACC });
      D.polygon(ctx, [[bx0 + (bx1 - bx0) * 0.5 - 8, yB], [bx0 + (bx1 - bx0) * 0.5, yB - 6], [bx0 + (bx1 - bx0) * 0.5, yB + 6]], { fill: ACC2 });
    }
    // Ayrım ölçüsü
    const dimX = L.x + 58;
    D.line(ctx, bx0 - 6, yA, bx0 - 6, yB, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
    D.line(ctx, bx0 - 12, yA, bx0, yA, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
    D.line(ctx, bx0 - 12, yB, bx0, yB, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
    D.tag(ctx, bx0 - 6, (yA + yB) / 2, `${state.dMm} mm`, { color: '#f5f8fd', bg: 'rgba(8,13,24,0.92)', border: 'rgba(255,255,255,0.16)', size: 10, align: 'center' });

    // Uzunluk göstergesi
    const ly = L.y + 366;
    D.line(ctx, bx0, ly, bx1, ly, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
    D.line(ctx, bx0, ly - 5, bx0, ly + 5, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
    D.line(ctx, bx1, ly - 5, bx1, ly + 5, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
    D.tag(ctx, (bx0 + bx1) / 2, ly, `L = ${fmtNum(ev.L, 2)} m`, { color: '#f5f8fd', bg: 'rgba(8,13,24,0.92)', border: 'rgba(255,255,255,0.16)', size: 10, align: 'center' });

    // Formül kutusu
    D.panel(ctx, L.x + 22, L.y + 392, L.w - 44, 72, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, 'V = 2π · f · B · A        E(3 m) = 120π² · I · A / (λ² · r)', L.x + 38, L.y + 420, { size: 12.6, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, 'A = d × L (burguda ×0,1) · Işıma endeksi 1 mA döngü akımı içindir', L.x + 38, L.y + 444, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.55)' });

    // ================= SAĞ: GERİLİM – AYRIM GRAFİĞİ + DALGA =================
    const R = { x: 640, y: 18, w: 616, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'ENDÜKLENEN GÜRÜLTÜ — AYRIM 1 … 100 mm', R.x + 22, R.y + 27, { size: 11, family: 'mono', weight: 600, color: ACC2, ls: 1.4 });
    const px0 = R.x + 62, px1 = R.x + R.w - 28, py0 = R.y + 58, py1 = R.y + 296;
    const pw = px1 - px0, ph = py1 - py0;
    const vMin = 1e-7, vMax = 1e2; // 0.1 µV – 100 V
    const mapX = (dmm) => px0 + (Math.log10(dmm) / 2) * pw; // 1..100 mm log
    const mapY = (v) => py1 - (D.clamp((Math.log10(Math.max(v, 1e-15)) - Math.log10(vMin)) / (Math.log10(vMax) - Math.log10(vMin)), 0, 1)) * ph;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (const dm of [1, 3, 10, 30, 100]) { ctx.beginPath(); ctx.moveTo(mapX(dm), py0); ctx.lineTo(mapX(dm), py1); ctx.stroke(); }
    for (const vv of [1e-6, 1e-4, 1e-2, 1, 100]) { ctx.beginPath(); ctx.moveTo(px0, mapY(vv)); ctx.lineTo(px1, mapY(vv)); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, px0, py0 - 6, px0, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.line(ctx, px0, py1, px1 + 8, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    [[1, '1'], [3, '3'], [10, '10'], [30, '30'], [100, '100 mm']].forEach(([dm, l]) => D.text(ctx, l, mapX(dm), py1 + 19, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' }));
    [[1e-6, '1 µV'], [1e-4, '100 µV'], [1e-2, '10 mV'], [1, '1 V'], [100, '100 V']].forEach(([vv, l]) => D.text(ctx, l, px0 - 10, mapY(vv), { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right', baseline: 'middle' }));
    // 5 mV bütçe çizgisi
    D.line(ctx, px0, mapY(BUDGET_V), px1, mapY(BUDGET_V), { color: D.withAlpha(ACC2, 0.5), lw: 1.3, dash: [5, 6] });
    D.text(ctx, 'bütçe 5 mV', px0 + 8, mapY(BUDGET_V) - 8, { size: 10.2, family: 'mono', color: D.withAlpha(ACC2, 0.85), align: 'left' });

    // Eğri: ayrım 1..100 mm
    const N = 120;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const dm = 1 * Math.pow(100, i / N);
      const v = 2 * Math.PI * ev.f * ev.B * (dm * 1e-3) * ev.L * ev.twist;
      pts.push([mapX(dm), mapY(v)]);
    }
    ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0][0], py1);
    pts.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.lineTo(pts[pts.length - 1][0], py1); ctx.closePath();
    const fg = ctx.createLinearGradient(0, py0, 0, py1); fg.addColorStop(0, D.withAlpha(ACC2, 0.2)); fg.addColorStop(1, D.withAlpha(ACC2, 0.01));
    ctx.fillStyle = fg; ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.strokeStyle = ACC2; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = ACC2; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();

    const mx = mapX(state.dMm), my = mapY(ev.V);
    D.line(ctx, mx, py1, mx, my, { color: 'rgba(255,255,255,0.28)', lw: 1.2, dash: [4, 5] });
    D.line(ctx, px0, my, mx, my, { color: 'rgba(255,255,255,0.28)', lw: 1.2, dash: [4, 5] });
    const pulse = 1 + 0.18 * Math.sin(t * 3.2);
    D.glowDot(ctx, mx, my, 6.4 * pulse, '#fff', 22, 1);
    const tipW = 150, tipLeft = mx > px1 - tipW - 12;
    const tipX = tipLeft ? mx - tipW - 10 : mx + 10, tipY = D.clamp(my - 40, py0 + 6, py1 - 36);
    D.panel(ctx, tipX, tipY, tipW, 30, { fill: 'rgba(8,13,24,0.94)', stroke: 'rgba(255,255,255,0.16)', r: 8 });
    D.text(ctx, `${state.dMm} mm → ${fmtV(ev.V)}`, tipX + tipW / 2, tipY + 15.5, { size: 10.6, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center', baseline: 'middle' });

    // Alt: endüklenen sinüzoid + bütçe bandı
    D.line(ctx, R.x + 22, R.y + 332, R.x + R.w - 22, R.y + 332, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'ENDÜKLENEN GÜRÜLTÜ DALGA BİÇİMİ', R.x + 22, R.y + 354, { size: 10.4, family: 'mono', weight: 600, color: ACC2, ls: 1.1 });
    const wx0 = R.x + 26, wx1 = R.x + R.w - 26, wy0 = R.y + 420, wamp = 48;
    const scaleV = Math.max(ev.V, BUDGET_V) * 1.15;
    // Bütçe bandı
    ctx.save(); ctx.fillStyle = D.withAlpha(ACC2, 0.08);
    ctx.fillRect(wx0, wy0 - (BUDGET_V / scaleV) * wamp, wx1 - wx0, (2 * BUDGET_V / scaleV) * wamp); ctx.restore();
    D.line(ctx, wx0, wy0, wx1, wy0, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    D.line(ctx, wx0, wy0 - (BUDGET_V / scaleV) * wamp, wx1, wy0 - (BUDGET_V / scaleV) * wamp, { color: D.withAlpha(ACC2, 0.45), lw: 1, dash: [4, 5] });
    D.plot(ctx, (s) => Math.sin(s * D.TAU * 3 - t * 3.2) * (ev.V / scaleV), { x: wx0, y: wy0, w: wx1 - wx0, amp: -wamp, color: ev.margin >= 0 ? ACC2 : RED, lw: 2.6, samples: 180, glow: 10 });
    D.text(ctx, `${fmtV(ev.V)} tepe`, wx1, wy0 - wamp - 10, { size: 10.4, family: 'mono', weight: 600, color: ev.margin >= 0 ? ACC2 : RED, align: 'right' });
    D.text(ctx, '±5 mV bütçe', wx0, wy0 + wamp + 14, { size: 10.2, family: 'mono', color: D.withAlpha(ACC2, 0.75) });
    D.text(ctx, `marj ${ev.margin >= 0 ? '+' : '−'}${fmtNum(Math.abs(ev.margin), 1)} dB`, wx1, wy0 + wamp + 14, { size: 10.4, family: 'mono', weight: 600, color: ev.margin >= 0 ? ACC2 : RED, align: 'right' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
