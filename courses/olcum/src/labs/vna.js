// Lab 03 — VNA Kalibrasyon & S11: SOLT adımları, hata modeli, Smith chart, |S11| eğrisi
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V } = H.C;

const STEPS = [
  { key: 'open', l: 'OPEN' }, { key: 'short', l: 'SHORT' }, { key: 'load', l: 'LOAD' }, { key: 'thru', l: 'THRU' },
];

function rot(g, ph) {
  const cx = Math.cos(ph), sx = Math.sin(ph);
  return [g[0] * cx - g[1] * sx, g[0] * sx + g[1] * cx];
}
function rawGamma(gamma, fMHz) {
  const df = fMHz - 1000;
  const gr = rot(gamma, -TAU * (df * 1e6) * 1.2e-9);
  const dPh = 1.309 + 0.0016 * df;
  const d = [0.26 * Math.cos(dPh), 0.26 * Math.sin(dPh)];
  const t = [0.78 * Math.cos(0.18), 0.78 * Math.sin(0.18)];
  return [d[0] + t[0] * gr[0] - t[1] * gr[1], d[1] + t[0] * gr[1] + t[1] * gr[0]];
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="VNA Smith chart ve S11 eğrisi"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-r', 'Yük direnci R', 10, 200, 1, 75, (v) => `${v} Ω`)}
      ${ctlSlider('r-x', 'Yük reaktansı X', -100, 100, 1, 0, (v) => `${v >= 0 ? '+' : ''}${v} Ω`)}
      ${ctlSlider('r-f', 'Frekans', 100, 3000, 50, 1000, (v) => `${v} MHz`)}
      <div class="ctl wide">
        <div class="ctl-top"><span class="ctl-label">SOLT kalibrasyon adımları</span><span class="ctl-val" data-val="solt-state">0 / 4</span></div>
        <div class="seg" id="seg-solt" role="group" aria-label="SOLT adımları">
          ${STEPS.map((s) => `<button type="button" data-v="${s.key}">${s.l}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-cal', l: 'Kalibrasyon', big: true },
        { id: 'ro-before', l: 'Önce |S11|' },
        { id: 'ro-after', l: 'Sonra |S11|' },
        { id: 'ro-rl', l: 'Geri dönüş kaybı' },
        { id: 'ro-vswr', l: 'VSWR' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { R: 75, X: 0, f: 1000, cal: { open: false, short: false, load: false, thru: false } };
  bindRange(root, 'r-r', state, 'R', (v) => `${v} Ω`);
  bindRange(root, 'r-x', state, 'X', (v) => `${v >= 0 ? '+' : ''}${v} Ω`);
  bindRange(root, 'r-f', state, 'f', (v) => `${v} MHz`);

  const calCount = () => STEPS.filter((s) => state.cal[s.key]).length;
  const seg = root.querySelector('#seg-solt');
  seg.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-v]');
    if (!btn) return;
    state.cal[btn.dataset.v] = true;
    btn.classList.add('active');
    setValLocal();
  });
  const setValLocal = () => {
    const n = calCount();
    const el = root.querySelector('[data-val="solt-state"]');
    if (el) el.textContent = `${n} / 4`;
  };
  setValLocal();

  const calc = () => {
    const gamma = H.gammaOf([state.R, state.X]);
    const raw = rawGamma(gamma, state.f);
    const calibrated = calCount() === 4;
    return {
      gamma, raw, calibrated,
      rawMag: H.cAbs(raw), trueMag: H.cAbs(gamma),
      rawRl: -20 * Math.log10(Math.max(1e-9, H.cAbs(raw))),
      trueRl: H.rlOf(gamma),
      rawVswr: (1 + H.cAbs(raw)) / Math.max(1e-6, 1 - H.cAbs(raw)),
      trueVswr: H.vswrOf(gamma),
      phase: Math.atan2(gamma[1], gamma[0]) * 180 / Math.PI,
    };
  };

  function draw(t) {
    prepare();
    labBg(ctx, '#ffd166', '#5ad7e8');
    const c = calc();
    // Sol: Smith chart
    const cx = 282, cy = 268, R0 = 192;
    D.panel(ctx, 24, 22, 532, 476, { r: 18, fill: 'rgba(7,13,24,0.82)', stroke: 'rgba(255,255,255,0.09)', lw: 1.2 });
    D.text(ctx, 'SMITH DİYAGRAMI · S11', 46, 50, { size: 10.6, family: 'mono', weight: 700, color: A, ls: 1 });
    D.text(ctx, `Z_L = ${state.R} ${state.X >= 0 ? '+' : '−'} j${Math.abs(state.X)} Ω`, 534, 50, { size: 10.2, family: 'mono', color: 'rgba(214,232,248,0.66)', align: 'right' });
    H.smith(ctx, cx, cy, R0, { color: B, labels: true });
    // ham nokta
    H.smithPoint(ctx, cx, cy, R0, c.raw, { color: R, label: `ham |Γ| ${fmtNum(c.rawMag, 3)}`, r: 6 });
    // kalibre nokta
    if (c.calibrated) {
      H.smithPoint(ctx, cx, cy, R0, c.gamma, { color: G, label: `kalibre |Γ| ${fmtNum(c.trueMag, 3)}`, r: 6 });
      // VSWR dairesi
      D.circle(ctx, cx, cy, R0 * c.trueMag, { stroke: withAlpha(G, 0.45), lw: 1.4, dash: [5, 5] });
      // eşleme yolu (merkeze)
      const p0 = [cx + c.gamma[0] * R0, cy - c.gamma[1] * R0];
      D.arrow(ctx, p0[0] - 12, p0[1], cx + 12, cy, { color: withAlpha(G, 0.5), lw: 1.6, head: 8 });
      D.glowDot(ctx, cx, cy, 4.5, B, 12, 1);
      H.chip(ctx, 46, 442, 'KALİBRE · hata düzeltildi', { color: G, size: 10 });
    } else {
      // hedef nokta soluk işaret? (gizli)
      D.circle(ctx, cx + c.gamma[0] * R0, cy - c.gamma[1] * R0, 9, { stroke: withAlpha(G, 0.35), lw: 1.4, dash: [3, 4] });
      D.text(ctx, '?', cx + c.gamma[0] * R0 + 12, cy - c.gamma[1] * R0 - 10, { size: 13, family: 'mono', weight: 700, color: withAlpha(G, 0.6) });
      H.chip(ctx, 46, 442, `KALİBRASYON EKSİK · ${calCount()} / 4 adım`, { color: R, size: 10 });
    }
    D.text(ctx, 'merkez = 50 Ω · dış çember = tam yansıma', 46, 474, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.5)' });

    // Sağ üst: |S11| (dB) – frekans eğrisi
    const sc = H.screen(ctx, 580, 24, 676, 262, { label: '|S11| · 100 MHz – 3 GHz', sub: `f = ${state.f} MHz · önce / sonra`, color: B, cols: 10, rows: 6 });
    const minDb = -40, maxDb = 0;
    const mapY = (db) => sc.y + sc.h - ((clamp(db, minDb, maxDb) - minDb) / (maxDb - minDb)) * sc.h;
    for (let i = 0; i <= 4; i++) {
      const y = sc.y + (sc.h * i) / 4;
      const dbv = maxDb - (i / 4) * 40;
      D.line(ctx, sc.x, y, sc.x + sc.w, y, { color: 'rgba(255,255,255,0.055)', lw: 1 });
      D.text(ctx, `${dbv} dB`, sc.x + 5, y + 11, { size: 8.4, family: 'mono', color: 'rgba(190,215,240,0.42)' });
    }
    [100, 1000, 2000, 3000].forEach((fm, i) => {
      const x = sc.x + ((fm - 100) / 2900) * sc.w;
      D.line(ctx, x, sc.y, x, sc.y + sc.h, { color: 'rgba(255,255,255,0.06)', lw: 1 });
      const align = i === 0 ? 'left' : i === 3 ? 'right' : 'center';
      const tx = i === 0 ? sc.x + 3 : i === 3 ? sc.x + sc.w - 3 : x;
      D.text(ctx, `${fm}`, tx, sc.y + sc.h - 10, { size: 8.4, family: 'mono', color: 'rgba(206,226,246,0.5)', align });
    });
    const curve = (fn, color, lw, dash = null) => {
      ctx.save(); ctx.beginPath(); D.roundRect(ctx, sc.x, sc.y, sc.w, sc.h, 7); ctx.clip();
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const fm = 100 + (i / 120) * 2900;
        const db = fn(fm);
        const px = sc.x + ((fm - 100) / 2900) * sc.w, py = mapY(db);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.setLineDash(dash || []);
      ctx.shadowColor = color; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    };
    curve((fm) => 20 * Math.log10(Math.max(1e-6, H.cAbs(rawGamma(c.gamma, fm)))), withAlpha(R, 0.9), 2.2);
    if (c.calibrated) {
      const trueDb = 20 * Math.log10(Math.max(1e-6, c.trueMag));
      curve(() => trueDb, G, 2.6, [8, 5]);
      D.text(ctx, `düzeltilmiş |S11| = ${fmtNum(c.trueMag, 3)} → ${fmtNum(c.trueRl, 2)} dB RL`, sc.x + sc.w - 10, sc.y + 20, { size: 9.6, family: 'mono', weight: 700, color: G, align: 'right' });
      D.glowDot(ctx, sc.x + ((state.f - 100) / 2900) * sc.w, mapY(trueDb), 4.2, G, 12, 1);
    }
    D.text(ctx, 'ham |S11| (kalibrasyon öncesi)', sc.x + 10, sc.y + 20, { size: 9.6, family: 'mono', weight: 600, color: R });
    const rawDb = 20 * Math.log10(Math.max(1e-6, c.rawMag));
    D.line(ctx, sc.x + ((state.f - 100) / 2900) * sc.w, sc.y, sc.x + ((state.f - 100) / 2900) * sc.w, sc.y + sc.h, { color: withAlpha(A, 0.5), lw: 1.2, dash: [4, 4] });
    D.glowDot(ctx, sc.x + ((state.f - 100) / 2900) * sc.w, mapY(rawDb), 4, R, 10, 1);

    // Sağ alt: okumalar
    H.readout(ctx, 580, 298, 322, 86, `HAM |S11| · ${state.f} MHz`, `${fmtNum(c.rawMag, 3)} · ${fmtNum(c.rawRl, 2)} dB`, { color: R, sub: `VSWR ${fmtNum(c.rawVswr, 2)} · yönlülük + izleme hatası`, size: 17 });
    H.readout(ctx, 912, 298, 344, 86, 'KALİBRE |S11|', c.calibrated ? `${fmtNum(c.trueMag, 3)} · ${fmtNum(c.trueRl, 2)} dB` : '— (SOLT tamamla)', { color: c.calibrated ? G : 'rgba(206,226,246,0.55)', sub: c.calibrated ? `VSWR ${fmtNum(c.trueVswr, 2)} · ∠${fmtNum(c.phase, 1)}°` : 'açık · kısa · yük · iletim', size: 18 });
    // adım durumu kartları
    STEPS.forEach((s, i) => {
      const x = 580 + i * 170, y = 394;
      const done = state.cal[s.key];
      D.panel(ctx, x, y, 158, 52, { r: 11, fill: done ? withAlpha(G, 0.12) : 'rgba(9,15,27,0.82)', stroke: done ? withAlpha(G, 0.55) : 'rgba(255,255,255,0.1)', lw: done ? 1.4 : 1 });
      D.text(ctx, `${i + 1} · ${s.l}`, x + 12, y + 22, { size: 10.6, family: 'mono', weight: 700, color: done ? G : 'rgba(214,232,248,0.7)' });
      D.text(ctx, done ? '✓ tamamlandı' : 'bekliyor', x + 12, y + 40, { size: 9, family: 'mono', color: done ? withAlpha(G, 0.8) : 'rgba(206,226,246,0.45)' });
    });
    // formül şeridi
    D.panel(ctx, 580, 456, 676, 42, { r: 10, fill: 'rgba(9,15,27,0.82)', stroke: withAlpha(A, 0.25), lw: 1 });
    D.text(ctx, 'Γ = (Z_L − 50)/(Z_L + 50)   ·   SOLT sonrası: Γ_ham → Γ_DUT', 598, 476, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.72)' });
    // canlı tarama
    const sweep = mod(t * 0.2, 1);
    D.glowDot(ctx, 600 + sweep * 636, 442, 2.4, withAlpha(B, 0.7), 8, Math.sin(sweep * Math.PI) * 0.6);

    setRO(root, 'ro-cal', c.calibrated ? 'TAMAM (4/4)' : `${calCount()} / 4 adım`);
    setRO(root, 'ro-before', `${fmtNum(c.rawMag, 3)} (${fmtNum(c.rawRl, 2)} dB RL)`);
    setRO(root, 'ro-after', c.calibrated ? `${fmtNum(c.trueMag, 3)} (${fmtNum(c.trueRl, 2)} dB RL)` : '—');
    setRO(root, 'ro-rl', c.calibrated ? `${fmtNum(c.trueRl, 2)} dB` : `${fmtNum(c.rawRl, 2)} dB (ham)`);
    setRO(root, 'ro-vswr', c.calibrated ? fmtNum(c.trueVswr, 2) : `${fmtNum(c.rawVswr, 2)} (ham)`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
