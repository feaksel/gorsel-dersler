// Lab 04 — Belirsizlik Bütçesi Kurucu: GUM bütçesi, dikdörtgen/üçgen, duyarlılık, k=2
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V } = H.C;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Belirsizlik bütçesi çubukları ve sonuç"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-dist', 'B tipi dağılım', [{ v: 'rect', l: 'Dikdörtgen ÷√3' }, { v: 'tri', l: 'Üçgen ÷√6' }], 'rect')}
      ${ctlSlider('r-gain', 'Kazanç hatası ±a', 0, 100, 5, 50, (v) => `${v} mV`)}
      ${ctlSlider('r-lin', 'Doğrusallık ±a', 0, 50, 1, 20, (v) => `${v} mV`)}
      ${ctlSlider('r-temp', 'Sıcaklık ±a', 0, 30, 1, 10, (v) => `${v} mV`)}
      ${ctlSlider('r-res', 'Çözünürlük ±a', 0, 5, 0.1, 0.5, (v) => `${fmtNum(v, 1)} mV`)}
      ${ctlSlider('r-cal', 'Kalibrasyon U (k=2)', 0, 2, 0.05, 0.2, (v) => `${fmtNum(v, 2)} mV`)}
      ${ctlSlider('r-k', 'Kapsama katsayısı k', 1, 3, 0.5, 2, (v) => `k = ${fmtNum(v, 1)}`)}
      ${ctlToggle('t-gain', 'Kazanç katkısı', true)}
      ${ctlToggle('t-lin', 'Doğrusallık katkısı', true)}
      ${ctlToggle('t-temp', 'Sıcaklık katkısı', true)}
      ${ctlToggle('t-res', 'Çözünürlük katkısı', true)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-uc', l: 'Birleşik u_c', big: true },
        { id: 'ro-U', l: 'Genişletilmiş U = k·u_c' },
        { id: 'ro-dom', l: 'Baskın katkı' },
        { id: 'ro-pct', l: '10 V’a oranı' },
        { id: 'ro-n', l: 'Etkin katkı' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { dist: 'rect', gain: 50, lin: 20, temp: 10, res: 0.5, cal: 0.2, k: 2, onGain: true, onLin: true, onTemp: true, onRes: true };
  bindSeg(root, 'seg-dist', state, 'dist');
  bindRange(root, 'r-gain', state, 'gain', (v) => `${v} mV`);
  bindRange(root, 'r-lin', state, 'lin', (v) => `${v} mV`);
  bindRange(root, 'r-temp', state, 'temp', (v) => `${v} mV`);
  bindRange(root, 'r-res', state, 'res', (v) => `${fmtNum(v, 1)} mV`);
  bindRange(root, 'r-cal', state, 'cal', (v) => `${fmtNum(v, 2)} mV`);
  bindRange(root, 'r-k', state, 'k', (v) => `k = ${fmtNum(v, 1)}`);
  bindToggle(root, 't-gain', state, 'onGain');
  bindToggle(root, 't-lin', state, 'onLin');
  bindToggle(root, 't-temp', state, 'onTemp');
  bindToggle(root, 't-res', state, 'onRes');

  const calc = () => {
    const div = state.dist === 'rect' ? Math.sqrt(3) : Math.sqrt(6);
    const distLabel = state.dist === 'rect' ? 'dikdörtgen (÷√3)' : 'üçgen (÷√6)';
    const items = [
      { l: 'Kazanç', a: state.gain, on: state.onGain, c: A },
      { l: 'Doğrusallık', a: state.lin, on: state.onLin, c: B },
      { l: 'Sıcaklık', a: state.temp, on: state.onTemp, c: V },
      { l: 'Çözünürlük', a: state.res, on: state.onRes, c: G },
    ].map((it) => ({ ...it, u: it.on ? it.a / div : 0 }));
    // kalibrasyon: U_cal verildi (k=2) → standart katkı U/2
    const uCal = state.cal / 2;
    items.push({ l: 'Kalibrasyon', a: state.cal, on: true, u: uCal, c: R, normal: true });
    const uc = Math.sqrt(items.reduce((s, it) => s + it.u * it.u, 0));
    const U = state.k * uc;
    const dom = items.reduce((m, it) => (it.u > m.u ? it : m), items[0]);
    const active = items.filter((it) => it.u > 0).length;
    return { div, distLabel, items, uc, U, dom, active, uCal };
  };

  function draw(t) {
    prepare();
    labBg(ctx, '#ffd166', '#5ad7e8');
    const c = calc();
    // Sol panel: katkılar
    D.panel(ctx, 24, 22, 740, 476, { r: 18, fill: 'rgba(8,14,26,0.82)', stroke: 'rgba(255,255,255,0.09)', lw: 1.2 });
    D.text(ctx, 'BELİRSİZLİK BÜTÇESİ · 10 V ÖLÇÜMÜ', 48, 52, { size: 10.8, family: 'mono', weight: 700, color: A, ls: 1 });
    D.text(ctx, c.distLabel, 740, 52, { size: 10.2, family: 'mono', color: 'rgba(214,232,248,0.62)', align: 'right' });
    const maxU = Math.max(10, ...c.items.map((it) => it.u)) * 1.08;
    c.items.forEach((it, i) => {
      const y = 98 + i * 62;
      const off = !it.on;
      D.text(ctx, it.l, 50, y + 4, { size: 12.5, family: 'body', weight: 600, color: off ? 'rgba(206,226,246,0.38)' : 'rgba(228,240,252,0.86)' });
      D.text(ctx, it.normal ? `U=${fmtNum(it.a, 2)} mV → u=${fmtNum(it.u, 3)} mV` : off ? 'kapalı' : `a=${fmtNum(it.a, 1)} mV → u=${fmtNum(it.u, it.u < 1 ? 2 : 1)} mV`, 50, y + 23, { size: 9.2, family: 'mono', color: off ? 'rgba(206,226,246,0.3)' : 'rgba(206,226,246,0.55)' });
      const bx = 294, bw = 330;
      D.roundRect(ctx, bx, y - 8, bw, 20, 9); ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fill();
      const frac = clamp(it.u / maxU, 0, 1) * (0.95 + 0.05 * Math.sin(t * 2 + i * 1.1));
      if (frac > 0) {
        const g = ctx.createLinearGradient(bx, 0, bx + bw, 0);
        g.addColorStop(0, withAlpha(it.c, 0.48)); g.addColorStop(1, withAlpha(it.c, 0.95));
        D.roundRect(ctx, bx, y - 8, Math.max(4, bw * frac), 20, 9); ctx.fillStyle = g; ctx.fill();
      }
      D.text(ctx, off ? '0' : `${fmtNum(it.u, it.u < 1 ? 3 : 2)} mV`, 740, y + 6, { size: 12.5, family: 'mono', weight: 700, color: off ? 'rgba(206,226,246,0.35)' : it.c, align: 'right' });
    });
    // toplam çubukları
    D.line(ctx, 48, 408, 740, 408, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, 'Birleşik standart belirsizlik u_c', 50, 436, { size: 11.5, family: 'body', weight: 600, color: 'rgba(228,240,252,0.82)' });
    D.roundRect(ctx, 294, 422, 330, 18, 9); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, 294, 422, Math.max(4, 330 * clamp(c.uc / maxU, 0, 1) * (0.97 + 0.03 * Math.sin(t * 2.3))), 18, 9); ctx.fillStyle = withAlpha(B, 0.85); ctx.fill();
    D.text(ctx, `${fmtNum(c.uc, 2)} mV`, 740, 438, { size: 13, family: 'mono', weight: 700, color: B, align: 'right' });
    D.text(ctx, `Genişletilmiş belirsizlik U = k·u_c  (k=${fmtNum(state.k, 1)})`, 50, 474, { size: 11.5, family: 'body', weight: 600, color: 'rgba(228,240,252,0.82)' });
    D.roundRect(ctx, 294, 460, 330, 18, 9); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, 294, 460, Math.max(4, 330 * clamp(c.U / (state.k * maxU), 0, 1) * 1.0), 18, 9); ctx.fillStyle = withAlpha(A, 0.88); ctx.fill();
    D.text(ctx, `${fmtNum(c.U, 2)} mV`, 740, 476, { size: 13, family: 'mono', weight: 700, color: A, align: 'right' });

    // Sağ panel: sonuç
    D.panel(ctx, 788, 22, 468, 476, { r: 18, fill: 'rgba(8,14,26,0.86)', stroke: withAlpha(A, 0.28), lw: 1.3 });
    D.text(ctx, 'SONUÇ · 10,00000 V ± U', 812, 54, { size: 10.6, family: 'mono', weight: 700, color: A, ls: 1 });
    // büyük halka
    const cx = 1022, cy = 176, rad = 76;
    D.circle(ctx, cx, cy, rad, { stroke: 'rgba(255,255,255,0.08)', lw: 14 });
    ctx.save(); ctx.strokeStyle = A; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.shadowColor = A; ctx.shadowBlur = 16;
    const fracK = clamp((c.U / Math.max(1e-9, c.uc * 3)) * 0.75 + 0.08, 0.08, 1);
    ctx.beginPath(); ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + TAU * fracK); ctx.stroke(); ctx.restore();
    D.text(ctx, `U = ${fmtNum(c.U, 2)}`, cx, cy - 4, { size: 21, family: 'mono', weight: 700, color: A, align: 'center' });
    D.text(ctx, 'mV', cx, cy + 18, { size: 11, family: 'mono', weight: 600, color: withAlpha(A, 0.75), align: 'center' });
    D.text(ctx, `k = ${fmtNum(state.k, 1)} · u_c = ${fmtNum(c.uc, 2)} mV`, cx, cy + 38, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.6)', align: 'center' });
    H.readout(ctx, 812, 266, 420, 62, 'BASKIN KATKI', `${c.dom.l} · ${fmtNum(c.dom.u, 2)} mV`, { color: c.dom.c, sub: `u_c içindeki payı %${fmtNum((c.dom.u * c.dom.u) / Math.max(1e-12, c.uc * c.uc) * 100, 1)}`, size: 17 });
    H.readout(ctx, 812, 338, 204, 78, 'u_c', `${fmtNum(c.uc, 2)} mV`, { color: B, sub: 'kapsama öncesi', size: 20 });
    H.readout(ctx, 1028, 338, 204, 78, 'U (k ile)', `${fmtNum(c.U, 2)} mV`, { color: A, sub: `%${fmtNum(c.U / 10000 * 100, 3)} · 10 V’a oran`, size: 19 });
    D.text(ctx, `u_c = √(Σ u_i²) = √(${c.items.map((it) => fmtNum(it.u * it.u, 2)).join(' + ')})`, 812, 444, { size: 8.8, family: 'mono', color: 'rgba(214,232,248,0.62)' });
    D.text(ctx, 'Normal dağılım varsayımı: U = k·u_c, k=2 ≈ %95', 812, 468, { size: 9.2, family: 'mono', color: 'rgba(206,226,246,0.5)' });

    setRO(root, 'ro-uc', `${fmtNum(c.uc, 2)} mV`);
    setRO(root, 'ro-U', `${fmtNum(c.U, 2)} mV (k=${fmtNum(state.k, 1)})`);
    setRO(root, 'ro-dom', `${c.dom.l} (${fmtNum(c.dom.u, 2)} mV)`);
    setRO(root, 'ro-pct', `%${fmtNum(c.U / 10000 * 100, 3)} (10 V’a göre)`);
    setRO(root, 'ro-n', `${c.active} etkin katkı · ${c.distLabel}`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
