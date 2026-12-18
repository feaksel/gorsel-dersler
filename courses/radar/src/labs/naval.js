// Lab 06 — Deniz Ufku & Radar Süiti: görüş geometrisi ve millî radar menzilleri
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const C = 299792458;
const altLog = (v) => 5 * Math.pow(15000 / 5, v / 100);
const invAlt = (a) => (Math.log(a / 5) / Math.log(15000 / 5)) * 100;
const fmtAlt = (a) => (a >= 1000 ? `${fmtNum(a / 1000, a >= 10000 ? 0 : 1)} km` : `${fmtNum(a, a < 100 ? 0 : 0)} m`);
const PRESETS = {
  sea: { alt: 10, range: 36 },
  uav: { alt: 300, range: 90 },
  jet: { alt: 8000, range: 250 },
  high: { alt: 12000, range: 420 },
};
const RADARS = [
  { name: 'ALPER 100-N', max: 67, band: 'X · LPI yüzey · 36 NM', color: '#f97316', surface: true },
  { name: 'AKREP 300-N', max: 120, band: 'X+Ka atış kontrol', color: '#fdba74' },
  { name: 'ÇAFRAD ÇFR', max: 150, band: 'X çok fonksiyonlu', color: '#fbbf24' },
  { name: 'CENK 400-N', max: 400, band: 'S arama (GaN AESA)', color: '#ef4444' },
  { name: 'ÇAFRAD UMR', max: 450, band: 'S uzun menzil', color: '#f43f5e' },
];

function compute(st) {
  const alt = altLog(st.altLog);
  const factor = st.k === 'std' ? 4.12 : 3.57;
  const shipOnly = factor * Math.sqrt(st.mastH);
  const horizon = factor * (Math.sqrt(st.mastH) + Math.sqrt(alt));
  const visible = st.range <= horizon;
  const limit = Math.min(horizon, 450);
  return { alt, factor, shipOnly, horizon, visible, range: st.range };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Deniz ufku ve radar süiti laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-type', 'Hedef senaryosu', [{ v: 'sea', l: 'Seyir füzesi · 10 m' }, { v: 'uav', l: 'İHA · 300 m' }, { v: 'jet', l: 'Avcı uçağı · 8 km' }, { v: 'high', l: 'Yüksek irtifa · 12 km' }], 'sea', { wide: true })}
      ${ctlSeg('seg-k', 'Kırılma modeli', [{ v: 'std', l: 'Standart (k ≈ 4/3)' }, { v: 'geo', l: 'Geometrik (kırılmasız)' }], 'std', { wide: true })}
      ${ctlSlider('r-mast', 'Gemi direk yüksekliği h_r', 5, 60, 1, 30, (v) => `${v} m`)}
      ${ctlSlider('r-alt', 'Hedef irtifası h_t', 0, 100, 0.5, invAlt(10), (v) => fmtAlt(altLog(v)))}
      ${ctlSlider('r-range', 'Hedef mesafesi R', 5, 450, 1, 36, (v) => `${v} km`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-ship', l: 'Geminin kendi ufku' }, { id: 'ro-hor', l: 'Hedefle toplam radar ufku' }, { id: 'ro-alt', l: 'Hedef irtifası' }, { id: 'ro-vis', l: 'Hedef görünürlüğü' }, { id: 'ro-who', l: 'Ufuk içinde görebilen radarlar', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { type: 'sea', k: 'std', mastH: 30, altLog: invAlt(10), range: 36 };
  const syncType = () => {
    const active = Object.keys(PRESETS).find((k) => Math.abs(PRESETS[k].alt - altLog(state.altLog)) < 0.5 && Math.abs(PRESETS[k].range - state.range) < 0.5) || null;
    root.querySelectorAll('#seg-type button').forEach((b) => { b.classList.toggle('active', b.dataset.v === active); b.setAttribute('aria-pressed', b.dataset.v === active ? 'true' : 'false'); });
  };
  bindRange(root, 'r-mast', state, 'mastH', (v) => `${v} m`);
  bindRange(root, 'r-alt', state, 'altLog', (v) => fmtAlt(altLog(v)), syncType);
  bindRange(root, 'r-range', state, 'range', (v) => `${v} km`, syncType);
  bindSeg(root, 'seg-k', state, 'k');
  bindSeg(root, 'seg-type', state, 'type', () => {
    const p = PRESETS[state.type]; if (!p) return;
    const setVal = (id, val) => { const el = root.querySelector(`#${id}`); if (el) { el.value = String(val); el.dispatchEvent(new Event('input', { bubbles: true })); } };
    setVal('r-alt', invAlt(p.alt)); setVal('r-range', p.range); syncType();
  });
  syncType();

  const roCache = {};
  const ro = (id, txt) => { if (roCache[id] !== txt) { roCache[id] = txt; setRO(root, id, txt); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#2dd4bf', '#60a5fa');
    const A = '#2dd4bf', B = '#60a5fa', amber = '#fbbf24', red = '#f87171', green = '#6ee7a8', dim = 'rgba(212,226,246,0.6)';
    const c = compute(state);
    const airTarget = c.alt > 300; // yüzey radarı ALPER 100-N hava hedefleri için değerlendirilmez
    const visibleRadars = RADARS.filter((r) => !(r.surface && airTarget) && c.visible && c.range <= r.max);
    const best = visibleRadars[0];
    ro('ro-ship', `${fmtNum(c.shipOnly, 1)} km`);
    ro('ro-hor', `${fmtNum(c.horizon, 1)} km (${fmtNum(c.horizon / 1.852, 0)} NM)`);
    ro('ro-alt', fmtAlt(c.alt));
    ro('ro-vis', c.visible ? 'Görüş hattında ✓' : 'Ufkun altında ✗');
    ro('ro-who', c.visible ? (best ? (visibleRadars.length > 1 ? `${visibleRadars.length} radar (en yakın menzil: ${best.name})` : best.name) : 'Ufuk içinde ama hiçbir radar menzilinde değil') : 'Hiçbiri — ufuk engeli');

    // ================= SOL: menzil–irtifa kapsama grafiği =================
    const P = { x: 24, y: 18, w: 832, h: 484 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'GÖRÜŞ GEOMETRİSİ — menzil (km) × irtifa (√ ölçekli)', P.x + 18, P.y + 24, { size: 10.6, family: 'mono', weight: 600, color: A, ls: 1.1 });
    D.text(ctx, 'Dikey eksen √h ile ölçeklendiği için ufuk sınırı düz bir çizgi olur.', P.x + P.w - 18, P.y + 24, { size: 10.2, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
    const ax = P.x + 70, ay = P.y + 56, aw = P.w - 106, ah = P.h - 114;
    const maxR = 450, maxSqrt = Math.sqrt(15000);
    const xPix = (km) => ax + D.clamp(km / maxR, 0, 1) * aw;
    const yPix = (alt) => ay + ah - (Math.sqrt(Math.max(alt, 0)) / maxSqrt) * ah;
    // zemin / deniz
    ctx.save(); const sg = ctx.createLinearGradient(0, ay + ah - 24, 0, ay + ah + 6); sg.addColorStop(0, 'rgba(45,212,191,0)'); sg.addColorStop(1, 'rgba(45,212,191,0.16)'); ctx.fillStyle = sg; ctx.fillRect(ax, ay + ah - 24, aw, 30); ctx.restore();
    // ızgara x
    for (let km = 0; km <= 450; km += 50) {
      const xx = xPix(km); D.line(ctx, xx, ay, xx, ay + ah, { color: 'rgba(255,255,255,0.055)', lw: 1 });
      D.line(ctx, xx, ay + ah, xx, ay + ah + 5, { color: 'rgba(255,255,255,0.24)', lw: 1 });
      D.text(ctx, `${km}`, xx, ay + ah + 20, { size: 10, family: 'mono', color: dim, align: 'center' });
    }
    D.text(ctx, 'menzil (km)', ax + aw, ay + ah + 38, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
    // ızgara y (irtifa lerp)
    [0, 10, 100, 300, 1000, 3000, 8000, 15000].forEach((h) => {
      const yy = yPix(h); D.line(ctx, ax, yy, ax + aw, yy, { color: 'rgba(255,255,255,0.055)', lw: 1 });
      D.text(ctx, h === 0 ? '0' : fmtAlt(h), ax - 10, yy + 4, { size: 10, family: 'mono', color: dim, align: 'right' });
    });
    D.text(ctx, 'irtifa', ax - 10, ay - 8, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
    // ufuk çizgisi: R(h) = factor(√mast + √h)
    const rAt = (alt) => c.factor * (Math.sqrt(state.mastH) + Math.sqrt(alt));
    const linePts = [];
    for (let i = 0; i <= 160; i++) { const alt = Math.pow((i / 160) * maxSqrt, 2); linePts.push([xPix(Math.min(maxR, rAt(alt))), yPix(alt)]); }
    // görünür alan (solunda)
    ctx.save(); ctx.beginPath(); ctx.moveTo(ax, ay + ah); ctx.lineTo(ax, yPix(15000));
    for (let i = 0; i <= 160; i++) { const alt = Math.pow((i / 160) * maxSqrt, 2); ctx.lineTo(xPix(Math.min(maxR, rAt(alt))), yPix(alt)); }
    ctx.lineTo(xPix(Math.min(maxR, rAt(15000))), ay + ah); ctx.closePath();
    const vg = ctx.createLinearGradient(ax, ay, ax + aw, ay + ah); vg.addColorStop(0, D.withAlpha(green, 0.12)); vg.addColorStop(1, D.withAlpha(green, 0.025)); ctx.fillStyle = vg; ctx.fill(); ctx.restore();
    // ufuk eğrisi
    ctx.save(); ctx.beginPath(); linePts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.strokeStyle = green; ctx.lineWidth = 2.6; ctx.shadowColor = green; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
    D.text(ctx, 'GÖRÜŞ HATTI İÇİ', xPix(60), ay + 26, { size: 10.5, family: 'mono', weight: 600, color: green, ls: 0.8 });
    D.text(ctx, 'UFUK ENGELİ', xPix(Math.min(maxR - 8, rAt(15000) + 40)), ay + 26, { size: 10.5, family: 'mono', weight: 600, color: D.withAlpha(red, 0.85), ls: 0.8 });
    // menzil sınırları (radarlar) dikey çizgiler
    RADARS.forEach((r, i) => {
      const xx = xPix(r.max);
      D.line(ctx, xx, ay, xx, ay + ah, { color: D.withAlpha(r.color, 0.3), lw: 1.2, dash: [4, 6] });
      if (i % 1 === 0) D.text(ctx, r.name.replace('ÇAFRAD ', ''), xx, ay + ah - 8 - (i % 2) * 14, { size: 9.2, family: 'mono', color: D.withAlpha(r.color, 0.85), align: 'center', weight: 600 });
    });
    // gemi
    ctx.save(); ctx.translate(ax + 2, ay + ah + 2); ctx.scale(0.36, 0.36);
    ctx.beginPath(); ctx.moveTo(-70, 6); ctx.lineTo(66, 6); ctx.lineTo(84, -8); ctx.lineTo(-60, -10); ctx.closePath(); ctx.fillStyle = 'rgba(9,17,31,0.95)'; ctx.fill(); ctx.strokeStyle = A; ctx.lineWidth = 2.4; ctx.stroke();
    D.roundRect(ctx, -24, -34, 46, 24, 4); ctx.fillStyle = 'rgba(11,20,36,0.95)'; ctx.fill(); ctx.strokeStyle = A; ctx.lineWidth = 2; ctx.stroke(); D.line(ctx, 0, -34, 0, -60, { color: A, lw: 2.6 }); ctx.restore();
    D.text(ctx, `direk ${state.mastH} m`, ax + 6, ay + ah - 6, { size: 10, family: 'mono', color: A });
    // hedef
    const tx = xPix(c.range), ty = yPix(c.alt);
    const tcol = c.visible ? green : red;
    D.line(ctx, tx, ty, tx, ay + ah, { color: D.withAlpha(tcol, 0.35), lw: 1.3, dash: [4, 5] });
    D.line(ctx, ax, ty, tx, ty, { color: D.withAlpha(tcol, 0.25), lw: 1.2, dash: [4, 5] });
    // görüş hattı
    D.line(ctx, ax + 6, ay + ah - 18, tx, ty, { color: D.withAlpha(tcol, c.visible ? 0.7 : 0.45), lw: 1.8, dash: c.visible ? null : [5, 5] });
    D.circle(ctx, tx, ty, 20 + Math.sin(t * 3) * 3, { stroke: D.withAlpha(tcol, 0.35), lw: 1.4 });
    D.glowDot(ctx, tx, ty, 5.5, tcol, 16, 1);
    const lbl = c.visible ? 'GÖRÜNÜR' : 'UFKUN ALTINDA';
    D.tag(ctx, tx, ty - 34, `${fmtAlt(c.alt)} · ${state.range} km · ${lbl}`, { color: c.visible ? '#052015' : '#1b0808', bg: tcol, size: 10.5, align: 'center', weight: 700, upper: true });
    // yatay ölçek notu
    D.text(ctx, `k = ${state.k === 'std' ? '4/3 (standart kırılma)' : '1 (geometrik)'} · d = ${state.k === 'std' ? '4,12' : '3,57'}·(√h_r + √h_t) km`, ax, P.y + P.h - 12, { size: 10.8, family: 'mono', color: 'rgba(205,222,244,0.6)' });

    // ================= SAĞ: formül + radar durumu =================
    const R = { x: 876, y: 18, w: 380, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'RADAR UFKU', R.x + 18, R.y + 24, { size: 10.6, family: 'mono', weight: 600, color: A, ls: 1.1 });
    D.text(ctx, 'd = 4,12·(√h_r + √h_t) km', R.x + 18, R.y + 52, { size: 16, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `√${state.mastH} = ${fmtNum(Math.sqrt(state.mastH), 2)}  ·  √${fmtAlt(c.alt)} = ${fmtNum(Math.sqrt(c.alt), 1)}`, R.x + 18, R.y + 74, { size: 11, family: 'mono', color: 'rgba(215,230,248,0.68)' });
    D.text(ctx, `${state.k === 'std' ? '4,12' : '3,57'} × (${fmtNum(Math.sqrt(state.mastH), 2)} + ${fmtNum(Math.sqrt(c.alt), 1)}) = ${fmtNum(c.horizon, 1)} km`, R.x + 18, R.y + 94, { size: 11.5, family: 'mono', weight: 600, color: green });
    // durum çipi
    D.panel(ctx, R.x + 16, R.y + 108, R.w - 32, 46, { fill: D.withAlpha(c.visible ? green : red, 0.12), stroke: D.withAlpha(c.visible ? green : red, 0.45), r: 12 });
    D.text(ctx, c.visible ? 'Hedef ufkun üzerinde' : 'Hedef ufkun altında', R.x + 30, R.y + 128, { size: 13.5, family: 'display', weight: 600, color: c.visible ? green : red });
    D.text(ctx, c.visible ? `Ufuk sınırına kalan: ${fmtNum(Math.max(0, c.horizon - c.range), 1)} km` : `Ufka ulaşmak için ${fmtNum(c.horizon - c.range, 0)} km daha yakın olmalı`, R.x + 30, R.y + 145, { size: 10.5, family: 'mono', color: 'rgba(212,226,246,0.62)' });
    // radar listesi
    D.text(ctx, 'MİLLÎ RADAR MENZİLLERİ', R.x + 18, R.y + 180, { size: 10.2, family: 'mono', weight: 600, color: B, ls: 1.0 });
    RADARS.slice().sort((a, b) => a.max - b.max).forEach((r, i) => {
      const yy = R.y + 196 + i * 50;
      const inRange = c.range <= r.max;
      const notApplicable = r.surface && airTarget;
      const ok = c.visible && inRange && !notApplicable;
      const stTxt = notApplicable ? 'yüzey radarı' : !inRange ? 'menzil dışı' : !c.visible ? 'ufuk engeli' : 'ufuk + menzil ✓';
      const stCol = notApplicable ? dim : ok ? green : !inRange ? dim : red;
      const x = R.x + 16, w = R.w - 32;
      D.panel(ctx, x, yy, w, 42, { fill: 'rgba(7,13,24,0.64)', stroke: D.withAlpha(r.color, ok ? 0.5 : 0.16), r: 10 });
      D.text(ctx, r.name, x + 12, yy + 18, { size: 12.5, family: 'display', weight: 600, color: '#f2f7fd' });
      D.text(ctx, r.band, x + 12, yy + 33, { size: 9.5, family: 'mono', color: 'rgba(205,222,244,0.52)' });
      D.text(ctx, `${r.max} km`, x + w - 82, yy + 27, { size: 11, family: 'mono', color: r.color, align: 'right', weight: 600 });
      D.text(ctx, stTxt, x + w - 10, yy + 27, { size: 10, family: 'mono', color: stCol, align: 'right', weight: 600 });
    });
    D.text(ctx, 'Menzil değerleri üretici beyanıdır; ALPER 100-N yüzey radarıdır, hava hedefleri için sayılmaz.', R.x + 18, R.y + R.h - 26, { size: 9.8, family: 'body', color: 'rgba(205,222,244,0.52)', maxWidth: R.w - 36 });
    D.text(ctx, 'Ufuk, aynı direk yüksekliğindeki tüm radarlar için ortak fiziksel sınırdır.', R.x + 18, R.y + R.h - 11, { size: 9.8, family: 'body', color: 'rgba(205,222,244,0.52)', maxWidth: R.w - 36 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
