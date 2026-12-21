// Lab 03 — Link Bütçesi & Yağmur Zayıflaması (gerçek formüller + ITU-R P.838-3)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';
import { rainAttenuationDb, p838Coeffs } from '../data/p838.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const MODS = {
  bpsk12: { name: 'BPSK 1/2', bits: 1, rc: 0.5, req: 0.5 },
  qpsk12: { name: 'QPSK 1/2', bits: 2, rc: 0.5, req: 1.0 },
  qpsk34: { name: 'QPSK 3/4', bits: 2, rc: 0.75, req: 4.0 },
  '8psk23': { name: '8PSK 2/3', bits: 3, rc: 2 / 3, req: 6.6 },
  '16apsk34': { name: '16APSK 3/4', bits: 4, rc: 0.75, req: 10.2 },
  '32apsk34': { name: '32APSK 3/4', bits: 5, rc: 0.75, req: 13.0 },
};
const PRESETS = {
  leo: { name: 'LEO Ku · 12 GHz', f: 12, d: 700, eirp: 10, gt: 8, rs: 10, el: 40, rain: 0, mod: 'qpsk34' },
  geo: { name: 'GEO Ku · 12 GHz', f: 12, d: 38000, eirp: 50, gt: 22, rs: 27.5, el: 35, rain: 0, mod: '16apsk34' },
  ka: { name: 'LEO Ka · 20 GHz + yağmur', f: 20, d: 700, eirp: 14, gt: 12, rs: 20, el: 45, rain: 8, mod: 'qpsk34' },
  uhf: { name: 'UHF · 437 MHz', f: 0.437, d: 1200, eirp: 3, gt: -18, rs: 0.0096, el: 30, rain: 0, mod: 'bpsk12' },
};
// log eşlemeli kaydırıcılar
const F_MIN = 0.4, F_MAX = 30, D_MIN = 400, D_MAX = 40000, RS_MIN = 0.01, RS_MAX = 100;
const toS = (val, min, max) => 100 * Math.log(val / min) / Math.log(max / min);
const fromS = (v, min, max) => min * Math.pow(max / min, v / 100);
const fmtF = (v) => { const f = fromS(v, F_MIN, F_MAX); return f < 1 ? `${fmtNum(f * 1000, 0)} MHz` : `${fmtNum(f, f < 10 ? 2 : 1)} GHz`; };
const fmtD = (v) => { const d = fromS(v, D_MIN, D_MAX); return d >= 1000 ? `${fmtNum(d / 1000, d < 10000 ? 2 : 1)} bin km` : `${fmtNum(d, 0)} km`; };
const fmtRS = (v) => { const rs = fromS(v, RS_MIN, RS_MAX); return rs >= 1 ? `${fmtNum(rs, 1)} Msym/s` : `${fmtNum(rs * 1000, 1)} ksym/s`; };
const fmtCap = (bps) => bps >= 1e6 ? `${fmtNum(bps / 1e6, 2)} Mbit/s` : bps >= 1e3 ? `${fmtNum(bps / 1e3, 1)} kbit/s` : `${fmtNum(bps, 0)} bit/s`;

function compute(st) {
  const f = fromS(st.f, F_MIN, F_MAX), d = fromS(st.d, D_MIN, D_MAX), rs = fromS(st.rs, RS_MIN, RS_MAX);
  const fspl = O.fspl(d, f);
  const eirp = st.eirp;
  const cn0Clear = eirp - fspl + st.gt + 228.6;
  const rain = rainAttenuationDb(f, st.rain, st.el);
  const cn0 = cn0Clear - rain.lossDb;
  const mod = MODS[st.mod];
  const noiseBw = rs * 1e6 * (1 + 0.2);
  const cn = cn0 - 10 * Math.log10(noiseBw);
  const margin = cn - mod.req;
  const rb = rs * 1e6 * mod.bits * mod.rc;
  const ebno = cn0 - 10 * Math.log10(rb);
  let status, statusCol;
  if (margin >= 3) { status = 'GÜÇLÜ MARJ'; statusCol = '#6ee7a8'; }
  else if (margin >= 0) { status = 'DAR MARJ · çalışır'; statusCol = '#f6b64e'; }
  else if (margin >= -4) { status = 'MARJ YETERSİZ · daha düşük kademe gerek'; statusCol = '#ff9b6a'; }
  else { status = 'BAĞLANTI KOPAR'; statusCol = '#ff6b7a'; }
  return { f, d, rs, fspl, eirp, cn0Clear, rain, cn0, mod, noiseBw, cn, margin, rb, ebno, status, statusCol };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Link bütçesi ve yağmur zayıflaması laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'Senaryo', Object.entries(PRESETS).map(([k, v]) => ({ v: k, l: v.name.split(' · ')[0] })), 'leo', { wide: true })}
      ${ctlSlider('r-f', 'Frekans f', 0, 100, 0.01, toS(12, F_MIN, F_MAX), fmtF)}
      ${ctlSlider('r-d', 'Eğik mesafe d', 0, 100, 0.01, toS(700, D_MIN, D_MAX), fmtD)}
      ${ctlSlider('r-eirp', 'EIRP', 0, 60, 0.5, 10, (v) => `${fmtNum(v, 1)} dBW`)}
      ${ctlSlider('r-gt', 'G/T (yer istasyonu)', -25, 35, 0.5, 8, (v) => `${fmtNum(v, 1)} dB/K`)}
      ${ctlSlider('r-rs', 'Sembol hızı R_s', 0, 100, 0.01, toS(10, RS_MIN, RS_MAX), fmtRS)}
      ${ctlSlider('r-el', 'Elevasyon açısı θ', 10, 90, 1, 40, (v) => `${v}°`)}
      ${ctlSlider('r-rain', 'Yağış şiddeti R', 0, 100, 1, 0, (v) => `${v} mm/sa`)}
      ${ctlSeg('seg-mod', 'Modülasyon / kod', Object.entries(MODS).map(([k, v]) => ({ v: k, l: v.name })), 'qpsk34', { wide: true })}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-fspl', l: 'FSPL' },
        { id: 'ro-cn0c', l: 'C/N₀ (berrak)' },
        { id: 'ro-rain', l: 'Yağmur kaybı A' },
        { id: 'ro-cn', l: 'C/N (yağmurlu)' },
        { id: 'ro-margin', l: 'Marj' },
        { id: 'ro-status', l: 'Durum' },
        { id: 'ro-rb', l: 'Veri hızı R_b', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { preset: 'leo', f: toS(12, F_MIN, F_MAX), d: toS(700, D_MIN, D_MAX), eirp: 10, gt: 8, rs: toS(10, RS_MIN, RS_MAX), el: 40, rain: 0, mod: 'qpsk34' };
  const syncPreset = () => {
    let active = null;
    for (const [k, p] of Object.entries(PRESETS)) {
      if (Math.abs(fromS(state.f, F_MIN, F_MAX) - p.f) < 0.02 && Math.abs(fromS(state.d, D_MIN, D_MAX) - p.d) < 5 && Math.abs(state.eirp - p.eirp) < 0.1 && Math.abs(state.gt - p.gt) < 0.1 && Math.abs(fromS(state.rs, RS_MIN, RS_MAX) - p.rs) < 0.05 && state.el === p.el && state.rain === p.rain && state.mod === p.mod) active = k;
    }
    root.querySelectorAll('#seg-preset button').forEach((b) => {
      b.classList.toggle('active', b.dataset.v === active);
      b.setAttribute('aria-pressed', b.dataset.v === active ? 'true' : 'false');
    });
  };
  bindRange(root, 'r-f', state, 'f', fmtF, syncPreset);
  bindRange(root, 'r-d', state, 'd', fmtD, syncPreset);
  bindRange(root, 'r-eirp', state, 'eirp', (v) => `${fmtNum(v, 1)} dBW`, syncPreset);
  bindRange(root, 'r-gt', state, 'gt', (v) => `${fmtNum(v, 1)} dB/K`, syncPreset);
  bindRange(root, 'r-rs', state, 'rs', fmtRS, syncPreset);
  bindRange(root, 'r-el', state, 'el', (v) => `${v}°`, syncPreset);
  bindRange(root, 'r-rain', state, 'rain', (v) => `${v} mm/sa`, syncPreset);
  bindSeg(root, 'seg-mod', state, 'mod', syncPreset);
  bindSeg(root, 'seg-preset', state, 'preset', () => {
    const p = PRESETS[state.preset]; if (!p) return;
    const set = (id, val) => { const inp = root.querySelector(`#${id}`); if (!inp) return; inp.value = String(val); inp.dispatchEvent(new Event('input', { bubbles: true })); };
    set('r-f', toS(p.f, F_MIN, F_MAX)); set('r-d', toS(p.d, D_MIN, D_MAX)); set('r-eirp', p.eirp); set('r-gt', p.gt); set('r-rs', toS(p.rs, RS_MIN, RS_MAX)); set('r-el', p.el); set('r-rain', p.rain);
    state.mod = p.mod;
    root.querySelectorAll('#seg-mod button').forEach((b) => b.classList.toggle('active', b.dataset.v === p.mod));
    syncPreset();
  });

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#6c8cff', '#5ad7e8');
    const accent = '#6c8cff', accent2 = '#5ad7e8', amber = '#f6b64e', red = '#ff6b7a', green = '#6ee7a8', violet = '#a78bfa';
    const c = compute(state);

    ro('ro-fspl', `−${fmtNum(c.fspl, 1)} dB`);
    ro('ro-cn0c', `${fmtNum(c.cn0Clear, 1)} dB-Hz`);
    ro('ro-rain', c.rain.lossDb > 0.005 ? `−${fmtNum(c.rain.lossDb, 2)} dB` : '0 dB');
    ro('ro-cn', `${fmtNum(c.cn, 1)} dB`);
    ro('ro-margin', `${c.margin >= 0 ? '+' : ''}${fmtNum(c.margin, 1)} dB`);
    ro('ro-status', c.status);
    ro('ro-rb', fmtCap(c.rb));

    // ============ ÜST: LİNK SAHNESİ ============
    const T = { x: 14, y: 12, w: 1252, h: 120 };
    D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    const sx = T.x + 76, sy = T.y + 58, dsx = T.x + 1080, dsy = T.y + 90;
    O.drawSat(ctx, sx, sy, 0.72, { color: accent, color2: accent2, rot: -0.3, t });
    // yağmur bulutu
    if (state.rain > 0) {
      const cx0 = dsx - 60, cy0 = dsy - 88;
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(cx0 + i * 26, cy0 + (i % 2) * 6, 22, 0, D.TAU); ctx.fillStyle = 'rgba(130,165,215,0.36)'; ctx.fill(); }
      for (let i = 0; i < 16; i++) { const ph = D.mod(t * 1.8 + i * 0.13, 1); const rx = cx0 - 14 + ((i * 37) % 120); D.line(ctx, rx, cy0 + 20 + ph * 46, rx - 2, cy0 + 30 + ph * 46, { color: D.withAlpha('#9fc6ff', 0.6 * (1 - ph * 0.4)), lw: 1.2 }); }
    }
    O.drawDish(ctx, dsx, dsy, 0.9, { color: accent2, color2: accent, rot: -0.75 });
    const bez = (s) => { const m = 1 - s; return [m * m * (sx + 26) + 2 * m * s * 600 + s * s * (dsx - 26), m * m * (sy + 6) + 2 * m * s * T.y + s * s * (dsy - 66)]; };
    D.line(ctx, sx + 26, sy + 6, dsx - 26, dsy - 66, { color: D.withAlpha(c.margin >= 0 ? accent2 : red, 0.35), lw: 1.6, dash: [4, 6] });
    for (let i = 0; i < 6; i++) { if (c.margin < -4) break; const s = D.mod(t * 0.35 + i / 6, 1), p = bez(s); D.glowDot(ctx, p[0], p[1], 3.2, i % 2 ? accent : accent2, 10, Math.min(1, s * 8, (1 - s) * 8) * 0.9); }
    D.tag(ctx, T.x + 330, T.y + 28, `${c.f < 1 ? fmtNum(c.f * 1000, 0) + ' MHz' : fmtNum(c.f, 1) + ' GHz'} · d = ${c.d >= 1000 ? fmtNum(c.d / 1000, 1) + ' bin km' : fmtNum(c.d, 0) + ' km'} · θ = ${state.el}°`, { color: '#eaf2fc', bg: 'rgba(8,13,24,0.9)', border: 'rgba(255,255,255,0.16)', size: 11, align: 'center', upper: false });
    D.text(ctx, `MODCOD ${c.mod.name} · R_s ${fmtRS(state.rs)} · α = 0,20`, T.x + 330, T.y + 56, { size: 10.4, family: 'mono', color: accent2, align: 'center' });
    // Sağ özet
    const ix = T.x + 770;
    D.text(ctx, `EIRP ${fmtNum(c.eirp, 1)} dBW  →  C/N₀ ${fmtNum(c.cn0, 1)} dB-Hz`, ix, T.y + 34, { size: 14, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, `C/N ${fmtNum(c.cn, 1)} dB  ·  eşik ${fmtNum(c.mod.req, 1)} dB  ·  marj ${c.margin >= 0 ? '+' : ''}${fmtNum(c.margin, 1)} dB`, ix, T.y + 58, { size: 11.6, family: 'mono', weight: 600, color: c.statusCol });
    D.text(ctx, `R_b = ${fmtCap(c.rb)}  ·  Eb/N₀ ${fmtNum(c.ebno, 1)} dB`, ix, T.y + 82, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.72)' });
    D.tag(ctx, T.x + T.w - 16, T.y + 30, c.status, { color: '#07101a', bg: c.statusCol, size: 10.4, weight: 700, align: 'right', upper: true });

    // ============ ORTA SOL: C/N₀ ŞELALESİ ============
    const M = { x: 14, y: 142, w: 600, h: 216 };
    D.panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'C/N₀ BÜTÇESİ (dB-Hz) · EIRP − FSPL + G/T + 228,6 − A_yağmur', M.x + 18, M.y + 24, { size: 9.8, family: 'mono', weight: 600, color: accent, ls: 0.8 });
    const rows = [
      { l: 'EIRP', v: `+${fmtNum(c.eirp, 1)}`, c: amber },
      { l: '− FSPL', v: `−${fmtNum(c.fspl, 1)}`, c: '#ff9b6a' },
      { l: '+ G/T', v: `+${fmtNum(state.gt, 1)}`, c: accent2 },
      { l: '+ 228,6 (k_B)', v: '+228,6', c: violet },
      { l: '− Yağmur A', v: c.rain.lossDb > 0.005 ? `−${fmtNum(c.rain.lossDb, 2)}` : '0,00', c: '#8fd3ff' },
    ];
    const zeroX = M.x + 380, maxAbs = 128;
    rows.forEach((r, i) => {
      const yy = M.y + 42 + i * 26;
      D.text(ctx, r.l, M.x + 20, yy + 14, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(228,240,253,0.86)' });
      D.line(ctx, zeroX, yy, zeroX, yy + 20, { color: 'rgba(255,255,255,0.18)', lw: 1 });
      const raw = parseFloat(r.v.replace('−', '-').replace('+', '').replace(',', '.'));
      const w = Math.min(maxAbs, Math.abs(raw) / 170 * maxAbs);
      if (raw >= 0) { D.roundRect(ctx, zeroX + 2, yy + 3, w, 14, 5); ctx.fillStyle = D.withAlpha(r.c, 0.28); ctx.fill(); D.roundRect(ctx, zeroX + 2, yy + 3, Math.max(3, w * (i === 0 ? 0.28 : 0.92)), 14, 5); ctx.fillStyle = D.withAlpha(r.c, 0.82); ctx.fill(); }
      else { D.roundRect(ctx, zeroX - 2 - w, yy + 3, w, 14, 5); ctx.fillStyle = D.withAlpha(r.c, 0.26); ctx.fill(); D.roundRect(ctx, zeroX - 2 - Math.max(3, w * 0.92), yy + 3, Math.max(3, w * 0.92), 14, 5); ctx.fillStyle = D.withAlpha(r.c, 0.82); ctx.fill(); }
      D.text(ctx, r.v, M.x + M.w - 18, yy + 15, { size: 11.4, family: 'mono', weight: 600, color: r.c, align: 'right' });
      D.text(ctx, r.l === '+ 228,6 (k_B)' ? '' : '', M.x, yy, { size: 1, family: 'mono', color: '#000', alpha: 0 });
    });
    D.line(ctx, M.x + 18, M.y + 178, M.x + M.w - 18, M.y + 178, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'SONUÇ  C/N₀ =', M.x + 20, M.y + 200, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.6)' });
    D.text(ctx, `${fmtNum(c.cn0, 2)} dB-Hz`, M.x + M.w - 18, M.y + 201, { size: 18, family: 'display', weight: 600, color: c.margin >= 0 ? green : red, align: 'right' });

    // ============ ORTA SAĞ: C/N – YAĞIŞ EĞRİSİ ============
    const K = { x: 628, y: 142, w: 638, h: 216 };
    D.panel(ctx, K.x, K.y, K.w, K.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'C/N — YAĞIŞ ŞİDDETİ (mevcut ayarlar)', K.x + 18, K.y + 24, { size: 9.8, family: 'mono', weight: 600, color: accent2, ls: 0.8 });
    const gx = K.x + 62, gy = K.y + 40, gw = K.w - 92, gh = 140;
    D.panel(ctx, gx - 40, gy - 8, gw + 54, gh + 44, { fill: 'rgba(4,8,16,0.5)', stroke: 'rgba(255,255,255,0.06)', r: 10 });
    const cnAt = (R) => {
      const ra = rainAttenuationDb(c.f, R, state.el);
      return (c.cn0Clear - ra.lossDb) - 10 * Math.log10(c.noiseBw);
    };
    const vals = [];
    for (let R = 0; R <= 100; R += 2) vals.push(cnAt(R));
    const yMin = Math.floor(Math.min(...vals, c.mod.req - 3) / 5) * 5 - 2;
    const yMax = Math.ceil(Math.max(...vals, c.mod.req + 3) / 5) * 5 + 2;
    const xOfR = (R) => gx + (R / 100) * gw;
    const yOfCN = (v) => gy + gh - D.clamp((v - yMin) / (yMax - yMin), 0, 1) * gh;
    for (let k = 0; k <= 4; k++) {
      const vv = D.lerp(yMin, yMax, k / 4);
      const yy = yOfCN(vv);
      D.line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
      D.text(ctx, `${Math.round(vv)}`, gx - 8, yy, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'right', baseline: 'middle' });
    }
    [0, 25, 50, 75, 100].forEach((R) => D.text(ctx, `${R}`, xOfR(R), gy + gh + 18, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'center' }));
    D.text(ctx, 'yağış şiddeti R (mm/sa)', gx + gw, gy + gh + 34, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
    const pts = vals.map((v, i) => [xOfR(i * 2), yOfCN(v)]);
    D.polygon(ctx, pts, { fill: null, closed: false, stroke: c.margin >= 0 ? accent2 : '#ff9b6a', lw: 2.4 });
    // eşik çizgisi
    const reqY = yOfCN(c.mod.req);
    D.line(ctx, gx, reqY, gx + gw, reqY, { color: D.withAlpha(c.margin >= 0 ? green : red, 0.7), lw: 1.5, dash: [5, 5] });
    D.text(ctx, `${c.mod.name} eşiği ${fmtNum(c.mod.req, 1)} dB`, gx + gw, reqY - 6, { size: 8.8, family: 'mono', weight: 600, color: c.margin >= 0 ? green : red, align: 'right' });
    // çalışma noktası
    const ox = xOfR(state.rain), oy = yOfCN(c.cn);
    D.line(ctx, ox, gy + 6, ox, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1, dash: [3, 4] });
    D.glowDot(ctx, ox, oy, 5 + Math.sin(t * 3), c.statusCol, 14, 1);
    D.tag(ctx, D.clamp(ox, gx + 56, gx + gw - 56), gy + 16, `R=${state.rain} → C/N ${fmtNum(c.cn, 1)} dB`, { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: D.withAlpha(c.statusCol, 0.4), size: 9.2, align: 'center', upper: false });

    // ============ ALT: FORMÜL KARTLARI ============
    const cards = [
      {
        t: '1 · SERBEST UZAY YOL KAYBI', eq: 'FSPL = 92,45 + 20log d_km + 20log f_GHz',
        num: `= 92,45 + 20log(${fmtNum(c.d, 0)}) + 20log(${fmtNum(c.f, 2)})`, res: `= ${fmtNum(c.fspl, 2)} dB`, col: accent2,
      },
      {
        t: `2 · YAĞMUR · ITU-R P.838-3 (γ = k·R^α, L = 3/sinθ)`,
        eq: c.rain.lossDb > 0.005 ? `k=${c.rain.k.toFixed(4)} · α=${c.rain.alpha.toFixed(3)} · γ=${c.rain.gamma.toFixed(3)} dB/km` : 'R = 0 → yağmur kaybı yok',
        num: c.rain.lossDb > 0.005 ? `L = 3 / sin(${state.el}°) = ${c.rain.lengthKm.toFixed(2)} km` : 'yağış şiddetini artırın',
        res: c.rain.lossDb > 0.005 ? `= ${fmtNum(c.rain.lossDb, 2)} dB` : '= 0 dB', col: '#8fd3ff',
      },
      {
        t: '3 · C/N, Eb/N₀ ve VERİ HIZI',
        eq: 'C/N = C/N₀ − 10log(R_s(1+α)) · R_b = R_s·log₂M·R_c',
        num: `= ${fmtNum(c.cn0, 1)} − 10log(${fmtNum(c.noiseBw / 1e6, 3)}×10⁶) · Eb/N₀ ${fmtNum(c.ebno, 1)} dB`,
        res: `${fmtNum(c.cn, 2)} dB → ${fmtCap(c.rb)}`, col: c.margin >= 0 ? green : red,
      },
    ];
    cards.forEach((cd, i) => {
      const x = 14 + i * 420, y = 368, w = 412, h = 140;
      D.panel(ctx, x, y, w, h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 14 });
      D.text(ctx, cd.t, x + 16, y + 22, { size: 8.8, family: 'mono', weight: 600, color: cd.col, ls: 0.7 });
      D.text(ctx, cd.eq, x + 16, y + 48, { size: 11, family: 'mono', weight: 500, color: '#f3f8fd', maxWidth: w - 32 });
      D.text(ctx, cd.num, x + 16, y + 74, { size: 10, family: 'mono', color: 'rgba(212,226,246,0.68)', maxWidth: w - 32 });
      D.text(ctx, cd.res, x + w - 16, y + 120, { size: 17, family: 'mono', weight: 600, color: cd.col, align: 'right', maxWidth: w - 32 });
    });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}

export const _test = { compute, MODS, PRESETS };
