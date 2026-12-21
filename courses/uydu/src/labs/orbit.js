// Lab 01 — Yörünge & Kepler Simülatörü (gerçek ölçekli, Kepler denklemi çözümlü)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const PRESETS = {
  leo: { name: 'LEO 400 km · dairesel', alt: 400, e: 0 },
  meo: { name: 'MEO 20 200 km · GPS', alt: 20200, e: 0 },
  geo: { name: 'GEO 35 786 km · dairesel', alt: 35786, e: 0 },
  molniya: { name: 'Molniya · yüksek eksantrik', alt: 1000, e: 0.74 },
};
// log-mapped h_p slider (0..100 → 200..36000 km)
const ALT_MIN = 200, ALT_MAX = 36000;
const altToSlider = (h) => 100 * Math.log(h / ALT_MIN) / Math.log(ALT_MAX / ALT_MIN);
const sliderToAlt = (v) => ALT_MIN * Math.pow(ALT_MAX / ALT_MIN, v / 100);
const fmtAlt = (v) => { const h = sliderToAlt(v); return `${fmtNum(h, h < 2000 ? 0 : 0)} km`; };
const fmtDur = (sec) => {
  const m = sec / 60;
  if (m < 120) return `${fmtNum(m, 1)} dk`;
  const h = Math.floor(m / 60), mm = (m - h * 60);
  return `${h} sa ${fmtNum(mm, 0)} dk`;
};

function orbitClass(alt, e, rp, ra) {
  const hp = rp - O.RE, ha = ra - O.RE;
  if (e >= 0.25) return { n: 'HEO', l: 'Yüksek eksantrik yörünge', c: '#c4b5fd' };
  if (Math.abs(alt - 35786) < 400 && e < 0.02) return { n: 'GEO', l: 'Jeostasyoner yörünge', c: '#6ee7a8' };
  if (ha <= 2000) return { n: 'LEO', l: 'Alçak Dünya yörüngesi', c: '#f6b64e' };
  if (ha < 35786) return { n: 'MEO', l: 'Orta Dünya yörüngesi', c: '#8fb4ff' };
  return { n: 'HEO', l: 'Yüksek Dünya yörüngesi', c: '#c4b5fd' };
}

function compute(st) {
  const rp = O.RE + sliderToAlt(st.hp);
  const e = st.e;
  const a = rp / (1 - e);
  const ra = a * (1 + e);
  const T = O.orbitPeriod(a);
  const vp = O.visViva(rp, a), va = O.visViva(ra, a);
  const cls = orbitClass(sliderToAlt(st.hp), e, rp, ra);
  return { rp, ra, a, e, T, vp, va, cls, hP: sliderToAlt(st.hp), hA: ra - O.RE };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Yörünge ve Kepler simülatörü"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'Yörünge ön ayarı', Object.entries(PRESETS).map(([k, v]) => ({ v: k, l: v.name.split(' ')[0] })), 'leo', { wide: true })}
      ${ctlSlider('r-hp', 'Perijee irtifası h_p', 0, 100, 0.01, altToSlider(400), fmtAlt)}
      ${ctlSlider('r-e', 'Eksantriklik e', 0, 0.75, 0.01, 0, (v) => fmtNum(v, 2))}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-class', l: 'Yörünge sınıfı' },
        { id: 'ro-period', l: 'Periyot' },
        { id: 'ro-a', l: 'Yarı büyük eksen a' },
        { id: 'ro-rp', l: 'Perije r_p' },
        { id: 'ro-ra', l: 'Apoje r_a' },
        { id: 'ro-vp', l: 'v_perijee' },
        { id: 'ro-va', l: 'v_apoje' },
        { id: 'ro-vnow', l: 'Anlık hız', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { hp: altToSlider(400), e: 0, preset: 'leo' };
  const syncPreset = () => {
    let active = null;
    for (const [k, p] of Object.entries(PRESETS)) {
      if (Math.abs(sliderToAlt(state.hp) - p.alt) < 2 && Math.abs(state.e - p.e) < 0.005) { active = k; break; }
    }
    root.querySelectorAll('#seg-preset button').forEach((b) => {
      b.classList.toggle('active', b.dataset.v === active);
      b.setAttribute('aria-pressed', b.dataset.v === active ? 'true' : 'false');
    });
  };
  bindRange(root, 'r-hp', state, 'hp', fmtAlt, syncPreset);
  bindRange(root, 'r-e', state, 'e', (v) => fmtNum(v, 2), syncPreset);
  bindSeg(root, 'seg-preset', state, 'preset', () => {
    const p = PRESETS[state.preset];
    if (!p) return;
    const set = (id, val) => { const inp = root.querySelector(`#${id}`); if (!inp) return; inp.value = String(val); inp.dispatchEvent(new Event('input', { bubbles: true })); };
    set('r-hp', altToSlider(p.alt)); set('r-e', p.e);
    syncPreset();
  });

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  let phase = 0, lastNow = 0;

  // Yörünge üzerindeki noktayı perifokal düzlemden ekrana eşle (gerçek ölçek)
  function draw(t) {
    prepare();
    labBg(ctx, '#6c8cff', '#5ad7e8');
    const accent = '#6c8cff', accent2 = '#5ad7e8', amber = '#f6b64e', red = '#ff6b7a', green = '#6ee7a8';
    const c = compute(state);

    ro('ro-class', `${c.cls.n} · ${c.cls.l}`);
    ro('ro-period', fmtDur(c.T));
    ro('ro-a', `${c.a.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} km`);
    ro('ro-rp', `${c.rp.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} km (h=${c.hP.toFixed(0)})`);
    ro('ro-ra', `${c.ra.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} km (h=${c.hA.toFixed(0)})`);
    ro('ro-vp', `${fmtNum(c.vp, 2)} km/s`);
    ro('ro-va', `${fmtNum(c.va, 2)} km/s`);

    // ============ SOL: GERÇEK ÖLÇEKLİ YÖRÜNGE ============
    const L = { x: 14, y: 14, w: 668, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, `GERÇEK ÖLÇEKLİ YÖRÜNGE · ${c.cls.n}`, L.x + 20, L.y + 28, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.1 });
    const cx = L.x + 290, cy = L.y + 252, fitR = 178; // px yarıçapı (apoje)
    const scale = fitR / c.ra; // px / km (tek ölçek: Dünya ve yörünge aynı)
    const RePx = O.RE * scale;
    // Yıldız arka planı
    for (let i = 0; i < 30; i++) D.circle(ctx, L.x + 20 + D.rand(i * 3.7) * (L.w - 40), L.y + 40 + D.rand(i * 5.3) * (L.h - 80), 0.8 + D.rand(i * 2.1), { fill: '#dfe9ff', alpha: 0.14 + 0.1 * Math.sin(t * 1.4 + i) });
    // Yörünge elipsi (odak Dünya'da; merkez x = cx − a·e·scale)
    const aPx = c.a * scale, bPx = c.a * Math.sqrt(1 - c.e * c.e) * scale, ctrX = cx - aPx * c.e;
    ctx.save();
    ctx.beginPath(); ctx.ellipse(ctrX, cy, aPx, bPx, 0, 0, D.TAU);
    ctx.strokeStyle = D.withAlpha(accent, 0.8); ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = D.withAlpha(accent, 0.04); ctx.fill();
    ctx.restore();
    // 400 km referans dairesi (görsel kıyas)
    const leoR = (O.RE + 400) * scale;
    if (c.e > 0.05 || c.hP > 600) D.circle(ctx, cx, cy, leoR, { stroke: D.withAlpha(amber, 0.28), lw: 1.1, dash: [3, 5] });
    O.drawEarth(ctx, cx, cy, Math.max(4, RePx), { spin: t * 0.1, tilt: -0.22, sunAngle: -0.5 + 0.2 * Math.sin(t * 0.12), accent, accent2, grid: RePx > 40 });
    // Odak işareti (Dünya merkezi)
    D.circle(ctx, cx, cy, 2.4, { fill: '#fff', alpha: 0.6 });
    // Perijee / apoje işaretleri
    const periX = cx + c.rp * scale, apoX = cx - c.ra * scale;
    D.circle(ctx, periX, cy, 5, { fill: amber, stroke: '#07101a', lw: 1.2 });
    D.circle(ctx, apoX, cy, 5, { fill: green, stroke: '#07101a', lw: 1.2 });
    D.text(ctx, 'perijee', periX, cy - 16, { size: 10, family: 'mono', weight: 600, color: amber, align: 'center' });
    D.text(ctx, 'apoje', apoX, cy - 16, { size: 10, family: 'mono', weight: 600, color: green, align: 'center' });

    // Kepler denklemi ile uydu konumu (zaman = gerçek zaman; 1 sn = T/18 sn simüle)
    const M = D.mod(phase * D.TAU, D.TAU);
    const st = O.keplerState(c.a, c.e, M);
    const sx = cx + st.x * scale, sy = cy - st.y * scale;
    // Süpürülen alan (perijeden bugüne): Kepler'in 2. yasası
    const sectorPts = [[cx, cy]];
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const m = (i / steps) * M;
      const q = O.keplerState(c.a, c.e, m);
      sectorPts.push([cx + q.x * scale, cy - q.y * scale]);
    }
    if (M > 0.02) D.polygon(ctx, sectorPts, { fill: D.withAlpha(accent2, 0.12), stroke: D.withAlpha(accent2, 0.28), lw: 1 });
    // Yarıçap vektörü
    D.line(ctx, cx, cy, sx, sy, { color: D.withAlpha(amber, 0.65), lw: 1.6, dash: [4, 4] });
    // Hız vektörü (yönü ekranda)
    const vx = st.vx, vy = -st.vy; const vl = Math.hypot(vx, vy) || 1;
    const vLen = 40 + (st.speed / 11) * 36;
    D.arrow(ctx, sx, sy, sx + (vx / vl) * vLen, sy + (vy / vl) * vLen, { color: accent2, lw: 2.6, head: 8 });
    D.text(ctx, 'v', sx + (vx / vl) * (vLen + 14), sy + (vy / vl) * (vLen + 14), { size: 12, family: 'mono', weight: 700, color: accent2, align: 'center' });
    O.drawSat(ctx, sx, sy, 0.7, { color: '#fff', color2: accent2, rot: Math.atan2(vy, vx), t });
    // 400 km ölçek çubuğu (sabit km değil, oransal 10 000 km)
    const barKm = c.ra > 30000 ? 10000 : 2000;
    const barPx = barKm * scale;
    D.line(ctx, L.x + 24, L.y + L.h - 30, L.x + 24 + barPx, L.y + L.h - 30, { color: 'rgba(232,242,254,0.6)', lw: 2 });
    D.line(ctx, L.x + 24, L.y + L.h - 36, L.x + 24, L.y + L.h - 24, { color: 'rgba(232,242,254,0.6)', lw: 2 });
    D.line(ctx, L.x + 24 + barPx, L.y + L.h - 36, L.x + 24 + barPx, L.y + L.h - 24, { color: 'rgba(232,242,254,0.6)', lw: 2 });
    D.text(ctx, `${barKm.toLocaleString('tr-TR')} km · gerçek ölçek (Dünya R=${RePx.toFixed(0)} px)`, L.x + 24, L.y + L.h - 46, { size: 9.8, family: 'mono', color: 'rgba(212,226,246,0.58)' });
    // Sağ üst bilgi kutusu (sahne içi)
    D.panel(ctx, L.x + L.w - 232, L.y + 48, 214, 96, { fill: 'rgba(8,13,24,0.82)', stroke: D.withAlpha(amber, 0.26), r: 12 });
    D.text(ctx, 'KEPLER DENKLEMİ', L.x + L.w - 216, L.y + 70, { size: 9.2, family: 'mono', weight: 600, color: amber, ls: 0.7 });
    D.text(ctx, 'M = E − e·sinE', L.x + L.w - 216, L.y + 96, { size: 15, family: 'display', weight: 600, color: '#f6f9fd' });
    D.text(ctx, `M = ${(M * 180 / Math.PI).toFixed(0)}°  E = ${(st.E * 180 / Math.PI).toFixed(0)}°`, L.x + L.w - 216, L.y + 120, { size: 10.4, family: 'mono', color: accent2 });
    D.text(ctx, `r = a(1 − e·cosE) = ${Math.round(st.r).toLocaleString('tr-TR')} km`, L.x + L.w - 216, L.y + 136, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.72)' });
    // Canlı hız readout
    ro('ro-vnow', `${fmtNum(st.speed, 2)} km/s`);

    // ============ SAĞ: PARAMETRELER VE KIYAS ============
    const R = { x: 696, y: 14, w: 570, h: 492 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'YÖRÜNGE PARAMETRELERİ', R.x + 20, R.y + 28, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.1 });
    // Sınıf rozeti
    D.tag(ctx, R.x + 20, R.y + 58, `${c.cls.n} · ${c.cls.l}`, { color: '#07101a', bg: c.cls.c, size: 11.6, weight: 700, upper: false });
    // Periyot büyük
    D.text(ctx, fmtDur(c.T), R.x + R.w - 20, R.y + 68, { size: 27, family: 'display', weight: 600, color: '#f7f9fd', align: 'right', ls: -0.4 });
    // Apsis ve hız kartları
    const cards = [
      ['Yarı büyük eksen a', `${Math.round(c.a).toLocaleString('tr-TR')} km`],
      ['Perijee r_p', `${Math.round(c.rp).toLocaleString('tr-TR')} km`],
      ['Apoje r_a', `${Math.round(c.ra).toLocaleString('tr-TR')} km`],
      ['Özgül enerji ε = −μ/2a', `${fmtNum(-O.MU / (2 * c.a), 2)} km²/s²`],
      ['Perijee hızı v_p', `${fmtNum(c.vp, 2)} km/s`],
      ['Apoje hızı v_a', `${fmtNum(c.va, 2)} km/s`],
    ];
    cards.forEach((cd, i) => {
      const xx = R.x + 20 + (i % 2) * 270, yy = R.y + 86 + Math.floor(i / 2) * 52;
      D.panel(ctx, xx, yy, 260, 42, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
      D.text(ctx, cd[0], xx + 12, yy + 17, { size: 9.4, family: 'mono', color: 'rgba(202,220,244,0.55)' });
      D.text(ctx, cd[1], xx + 248, yy + 32, { size: 13.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
    });
    // Hız karşılaştırma (perijee ↔ apoje)
    const barY = R.y + 252;
    D.text(ctx, 'HIZ PROFİLİ: PERİJEE ↔ APOJE', R.x + 20, barY, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.6 });
    const vmax = Math.max(c.vp, 9.5) * 1.05, bw = R.w - 148;
    [['v_p', c.vp, amber], ['v_a', c.va, green], ['v(t)', st.speed, accent2]].forEach((row, i) => {
      const yy = barY + 18 + i * 28;
      D.text(ctx, row[0], R.x + 20, yy + 14, { size: 11, family: 'mono', weight: 600, color: row[2] });
      D.roundRect(ctx, R.x + 72, yy + 2, bw, 15, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      const w = bw * (row[1] / vmax) * (i === 2 ? 0.4 + 0.6 * Math.min(1, st.speed / Math.max(0.1, c.vp)) : 0.96 + 0.04 * Math.sin(t * 2 + i));
      D.roundRect(ctx, R.x + 72, yy + 2, Math.max(3, w), 15, 7); ctx.fillStyle = D.withAlpha(row[2], 0.82); ctx.fill();
      D.text(ctx, `${fmtNum(row[1], 2)} km/s`, R.x + R.w - 20, yy + 14, { size: 11.4, family: 'mono', weight: 600, color: row[2], align: 'right' });
    });
    // Formül kartı
    D.panel(ctx, R.x + 20, R.y + 356, R.w - 40, 116, { fill: 'rgba(108,140,255,0.07)', stroke: D.withAlpha(accent, 0.26), r: 14 });
    D.text(ctx, 'VIS-VIVA  ·  KEPLER', R.x + 36, R.y + 380, { size: 9.2, family: 'mono', weight: 600, color: accent, ls: 0.7 });
    D.text(ctx, 'v² = μ (2/r − 1/a)', R.x + 36, R.y + 408, { size: 19, family: 'display', weight: 600, color: '#f7f9fd' });
    D.text(ctx, 'T = 2π √(a³ / μ)   ·   ε = −μ / (2a)', R.x + 36, R.y + 434, { size: 12.6, family: 'mono', color: accent2 });
    D.text(ctx, 'Süpürülen alan hızı sabittir (Kepler 2): perijede hızlı, apojede yavaş.', R.x + 36, R.y + 458, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  }

  let raf = 0;
  const loop = (now) => {
    const dt = Math.min(0.05, (now - (lastNow || now)) / 1000);
    lastNow = now;
    phase += dt / 18;
    draw(now / 1000);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
