// Lab 05 — Friis Link Bütçesi: FSPL, yağmur (ITU-R P.838-3), anten kazançları, gürültü, SNR ve Shannon kapasitesi
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH,
} from './common.js';
import {
  fsplDb, rainSpecificAttenuationDbKm, noiseFloorDbm,
} from '../data/rf-math.js';

const PRESETS = {
  wifi: { name: 'Wi-Fi 6E · 6 GHz', sub: '15 m · 160 MHz · iki duvar', f: 6, d: 15, pt: 20, gt: 3, gr: 3, b: 160, nf: 6, le: 14, rain: 0 },
  '5g': { name: '5G orta bant · 3,5 GHz', sub: '500 m · 100 MHz · açık alan', f: 3.5, d: 500, pt: 30, gt: 8, gr: 0, b: 100, nf: 7, le: 0, rain: 0 },
  mmwave: { name: '28 GHz mmWave', sub: '200 m · 400 MHz · 25 mm/sa yağmur', f: 28, d: 200, pt: 24, gt: 18, gr: 6, b: 400, nf: 8, le: 4, rain: 25 },
  geo: { name: 'Uydu GEO · 12 GHz', sub: '35 786 km · 27 MHz · çanak terminal', f: 12, d: 35786e3, pt: 85, gt: 0, gr: 41.5, b: 27, nf: 1, le: 0, rain: 0 },
};
const dFromLog = (v) => Math.pow(10, -1 + 0.087 * v);
const logFromD = (d) => Math.min(100, Math.max(0, (Math.log10(d) + 1) / 0.087));
const fmtDist = (v) => {
  const d = dFromLog(v);
  if (d < 1) return `${fmtNum(d * 100, 0)} cm`;
  if (d < 1000) return `${fmtNum(d, d < 100 ? 1 : 0)} m`;
  return `${fmtNum(d / 1000, d < 10000 ? 1 : 0)} km`;
};
const fmtDbm = (v) => `${v >= 0 ? '+' : '−'}${fmtNum(Math.abs(v), 1)} dBm`;
const fmtCap = (bps) => {
  if (!Number.isFinite(bps) || bps <= 0) return '0 bit/s';
  if (bps >= 1e12) return `${fmtNum(bps / 1e12, 2)} Tbit/s`;
  if (bps >= 1e9) return `${fmtNum(bps / 1e9, 2)} Gbit/s`;
  if (bps >= 1e6) return `${fmtNum(bps / 1e6, 1)} Mbit/s`;
  if (bps >= 1e3) return `${fmtNum(bps / 1e3, 1)} kbit/s`;
  if (bps >= 1) return `${fmtNum(bps, bps < 10 ? 2 : 1)} bit/s`;
  // 0 < bps < 1: SNR < 0 olsa bile Shannon kapasitesi matematiksel olarak pozitiftir.
  if (bps >= 1e-3) return `${fmtNum(bps, 4)} bit/s`;
  const [m, e] = bps.toExponential(1).split('e');
  const sup = String(Math.abs(Number(e))).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('');
  return `${fmtNum(Number(m), 1)}×10⁻${sup} bit/s`;
};

function activePreset(st) {
  for (const k of Object.keys(PRESETS)) {
    const p = PRESETS[k];
    if (Math.abs(p.f - st.f) < 1e-6 && Math.abs(p.pt - st.pt) < 1e-6 && Math.abs(p.gt - st.gt) < 1e-6 && Math.abs(p.gr - st.gr) < 1e-6 && Math.abs(p.b - st.b) < 1e-6 && Math.abs(p.nf - st.nf) < 1e-6 && Math.abs(p.le - st.le) < 1e-6 && Math.abs(p.rain - st.rain) < 1e-6 && Math.abs(logFromD(p.d) - st.dLog) < 0.05) return k;
  }
  return null;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Friis link bütçesi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'Senaryo', [
        { v: 'wifi', l: 'Wi-Fi 6E' }, { v: '5g', l: '5G 3,5 GHz' }, { v: 'mmwave', l: '28 GHz mmWave' }, { v: 'geo', l: 'Uydu GEO' },
      ], '5g', { wide: true })}
      ${ctlSlider('r-f', 'Frekans f', 0.5, 40, 0.5, 3.5, (v) => `${fmtNum(v, 1)} GHz`)}
      ${ctlSlider('r-d', 'Mesafe d', 0, 100, 0.1, logFromD(500), fmtDist)}
      ${ctlSlider('r-pt', 'Verici gücü P_t', 0, 90, 0.5, 30, (v) => `${fmtNum(v, 1)} dBm`)}
      ${ctlSlider('r-gt', 'Verici kazancı G_t', 0, 50, 0.5, 8, (v) => `${fmtNum(v, 1)} dBi`)}
      ${ctlSlider('r-gr', 'Alıcı kazancı G_r', 0, 50, 0.5, 0, (v) => `${fmtNum(v, 1)} dBi`)}
      ${ctlSlider('r-rain', 'Yağış şiddeti R', 0, 100, 1, 0, (v) => `${fmtNum(v, 0)} mm/sa`)}
      ${ctlSlider('r-b', 'Bant genişliği B', 1, 400, 1, 100, (v) => `${fmtNum(v, 0)} MHz`)}
      ${ctlSlider('r-nf', 'Gürültü sayısı NF', 0, 15, 0.1, 7, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSlider('r-le', 'Ek kayıp (duvar/besleme)', 0, 50, 0.5, 0, (v) => `${fmtNum(v, 1)} dB`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-eirp', l: 'EIRP' }, { id: 'ro-fspl', l: 'FSPL' }, { id: 'ro-rain', l: 'Yağmur kaybı' },
        { id: 'ro-pr', l: 'Alınan güç P_rx' }, { id: 'ro-n', l: 'Gürültü tabanı N' }, { id: 'ro-snr', l: 'SNR' },
        { id: 'ro-margin', l: 'Marj (hedef 10 dB)' }, { id: 'ro-cap', l: 'Kapasite C (Shannon)', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { preset: '5g', f: 3.5, dLog: logFromD(500), pt: 30, gt: 8, gr: 0, rain: 0, b: 100, nf: 7, le: 0 };

  const syncPresetButtons = () => {
    const active = activePreset(state);
    state.preset = active;
    root.querySelectorAll('#seg-preset button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.v === active);
      btn.setAttribute('aria-pressed', btn.dataset.v === active ? 'true' : 'false');
    });
  };
  const setSlider = (id, val) => { const inp = root.querySelector(`#${id}`); if (!inp) return; inp.value = String(val); inp.dispatchEvent(new Event('input', { bubbles: true })); };
  bindRange(root, 'r-f', state, 'f', (v) => `${fmtNum(v, 1)} GHz`, syncPresetButtons);
  bindRange(root, 'r-d', state, 'dLog', fmtDist, syncPresetButtons);
  bindRange(root, 'r-pt', state, 'pt', (v) => `${fmtNum(v, 1)} dBm`, syncPresetButtons);
  bindRange(root, 'r-gt', state, 'gt', (v) => `${fmtNum(v, 1)} dBi`, syncPresetButtons);
  bindRange(root, 'r-gr', state, 'gr', (v) => `${fmtNum(v, 1)} dBi`, syncPresetButtons);
  bindRange(root, 'r-rain', state, 'rain', (v) => `${fmtNum(v, 0)} mm/sa`, syncPresetButtons);
  bindRange(root, 'r-b', state, 'b', (v) => `${fmtNum(v, 0)} MHz`, syncPresetButtons);
  bindRange(root, 'r-nf', state, 'nf', (v) => `${fmtNum(v, 1)} dB`, syncPresetButtons);
  bindRange(root, 'r-le', state, 'le', (v) => `${fmtNum(v, 1)} dB`, syncPresetButtons);
  const applyPreset = (key) => {
    const p = PRESETS[key]; if (!p) return;
    setSlider('r-f', p.f); setSlider('r-d', logFromD(p.d)); setSlider('r-pt', p.pt); setSlider('r-gt', p.gt); setSlider('r-gr', p.gr);
    setSlider('r-rain', p.rain); setSlider('r-b', p.b); setSlider('r-nf', p.nf); setSlider('r-le', p.le);
    syncPresetButtons();
  };
  bindSeg(root, 'seg-preset', state, 'preset', () => applyPreset(state.preset));
  syncPresetButtons();

  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };

  function compute() {
    const d_m = dFromLog(state.dLog), d_km = d_m / 1000;
    const fMHz = state.f * 1000, BHz = state.b * 1e6;
    const fspl = fsplDb(fMHz, d_km);
    const rainSpec = rainSpecificAttenuationDbKm(state.f, state.rain, 'H');
    const dRainKm = Math.min(d_km, 20);
    const rainLoss = rainSpec * dRainKm;
    const eirp = state.pt + state.gt;
    const pr = state.pt + state.gt - fspl - rainLoss - state.le + state.gr;
    const n = noiseFloorDbm(BHz, state.nf);
    const snr = pr - n;
    const snrLin = Math.pow(10, snr / 10);
    const eta = Math.log1p(snrLin) / Math.LN2; // küçük SNR'de log2(1+x) kaybını önler
    const cap = BHz * eta;
    const margin = snr - 10;
    const p = activePreset(state) ? PRESETS[activePreset(state)] : { name: 'Özel yapılandırma', sub: 'kaydırıcılarla serbest tasarım' };
    return { d_m, d_km, fMHz, BHz, fspl, rainSpec, dRainKm, rainLoss, eirp, pr, n, snr, snrLin, eta, cap, margin, p, weak: snr < 0 };
  }

  function drawIconTx(ctx, x, y, color, geo, tt) {
    ctx.save(); ctx.translate(x, y);
    if (geo) {
      // yer istasyonu çanağı
      ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-16, 22); ctx.lineTo(0, 0); ctx.lineTo(16, 22); ctx.moveTo(-10, 14); ctx.lineTo(10, 14); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -6, 18, 22, -0.55, 0, Math.PI * 2); ctx.stroke();
      D.line(ctx, 0, 0, -4, -20, { color, lw: 1.8 });
      D.circle(ctx, 0, 0, 3.4, { fill: color });
    } else {
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-12, 24); ctx.lineTo(0, -22); ctx.lineTo(12, 24); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-7, 10); ctx.lineTo(7, 10); ctx.moveTo(-4, -4); ctx.lineTo(4, -4); ctx.moveTo(-8, 14); ctx.lineTo(6, 0); ctx.moveTo(8, 14); ctx.lineTo(-6, 0); ctx.stroke();
      D.circle(ctx, 0, -25, 4.4, { fill: color });
      for (let k = 0; k < 2; k++) {
        const r = 12 + D.mod(tt * 26 + k * 16, 42);
        ctx.beginPath(); ctx.arc(0, -25, r, -0.7, 0.7); ctx.strokeStyle = D.withAlpha(color, 0.5 * (1 - r / 60)); ctx.lineWidth = 1.8; ctx.stroke();
      }
    }
    ctx.restore();
  }
  function drawIconRx(ctx, x, y, color, geo) {
    ctx.save(); ctx.translate(x, y);
    if (geo) {
      ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-15, 22); ctx.lineTo(0, 0); ctx.lineTo(15, 22); ctx.moveTo(-9, 14); ctx.lineTo(9, 14); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -6, 17, 21, 0.55, 0, Math.PI * 2); ctx.stroke();
      D.line(ctx, 0, 0, 4, -20, { color, lw: 1.8 });
      D.circle(ctx, 0, 0, 3.4, { fill: color });
    } else {
      ctx.rotate(0.06);
      D.roundRect(ctx, -14, -26, 28, 50, 7); ctx.fillStyle = D.withAlpha(color, 0.14); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.stroke();
      D.roundRect(ctx, -10, -20, 20, 34, 4); ctx.fillStyle = D.withAlpha(color, 0.22); ctx.fill();
      D.line(ctx, -5, 18, 5, 18, { color, lw: 2 });
    }
    ctx.restore();
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#34d399', '#7cc4ff');
    const a = '#34d399', b = '#7cc4ff', amber = '#fbbf24', violet = '#a78bfa', red = '#fb7185';
    const c = compute();
    const geo = c.d_km > 2000;

    ro('ro-eirp', fmtDbm(c.eirp));
    ro('ro-fspl', `−${fmtNum(c.fspl, 1)} dB`);
    ro('ro-rain', `−${fmtNum(c.rainLoss, 2)} dB`);
    ro('ro-pr', fmtDbm(c.pr));
    ro('ro-n', fmtDbm(c.n));
    ro('ro-snr', c.weak ? `${fmtNum(c.snr, 1)} dB ⚠` : `${fmtNum(c.snr, 1)} dB`);
    ro('ro-margin', `${c.margin >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.margin), 1)} dB`);
    ro('ro-cap', c.weak ? `${fmtCap(c.cap)} (zayıf; SNR < 0)` : fmtCap(c.cap));

    // ============ ÜST: LİNK SAHNESİ ============
    D.panel(ctx, 24, 18, 1232, 172, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    const txX = 120, rxX = 1144, ty = 112;
    drawIconTx(ctx, txX, ty, amber, geo, t);
    drawIconRx(ctx, rxX, ty, a, geo);
    // yay yolu
    const ay = ty - 10, cpy = 40;
    const bez = (s) => { const m = 1 - s; return [m * m * (txX + 28) + 2 * m * s * ((txX + rxX) / 2) + s * s * (rxX - 30), m * m * ay + 2 * m * s * cpy + s * s * ay]; };
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) { const [px, py] = bez(i / 60); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.strokeStyle = D.withAlpha(b, 0.3); ctx.lineWidth = 1.6; ctx.setLineDash([4, 7]); ctx.stroke(); ctx.setLineDash([]);
    if (!c.weak) {
      for (let i = 0; i < 7; i++) {
        const s = D.mod(t * 0.3 + i / 7, 1), [px, py] = bez(s);
        D.glowDot(ctx, px, py, 3.6, i % 2 ? amber : b, 10, Math.min(1, s * 8, (1 - s) * 8) * 0.9);
      }
    }
    // yağmur bulutu
    if (state.rain > 0) {
      const rcx = 620, rcy = 78;
      for (let k = 0; k < 4; k++) D.circle(ctx, rcx - 36 + k * 24, rcy, 20 + (k % 2) * 6, { fill: 'rgba(120,140,170,0.3)' });
      for (let k = 0; k < 12; k++) {
        const rx = rcx - 50 + (k % 6) * 20 + Math.sin(t * 2 + k) * 4, ry = rcy + 26 + D.mod(t * 90 + k * 23, 46);
        D.line(ctx, rx, ry, rx - 3, ry + 9, { color: D.withAlpha(b, 0.55), lw: 1.6 });
      }
    }
    D.tag(ctx, 330, 172, `${fmtDist(state.dLog)}  ·  FSPL ${fmtNum(c.fspl, 1)} dB  ·  yağmur ${fmtNum(c.rainLoss, 1)} dB`, { color: '#eaf2fc', bg: 'rgba(8,13,24,0.9)', border: 'rgba(255,255,255,0.16)', size: 10.4, upper: false, ls: 0.2 });
    const ix = 790;
    D.text(ctx, c.p.name.toLocaleUpperCase('tr-TR'), ix, 46, { size: 13, family: 'mono', weight: 600, color: amber, ls: 0.8 });
    D.text(ctx, c.p.sub, ix, 68, { size: 11, family: 'body', color: 'rgba(212,226,246,0.64)' });
    D.text(ctx, `EIRP ${fmtDbm(c.eirp)}  →  P_rx ${fmtDbm(c.pr)}`, ix, 98, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, `${fmtNum(state.f, 1)} GHz  ·  ${state.b} MHz  ·  NF ${fmtNum(state.nf, 1)} dB  ·  ek kayıp ${fmtNum(state.le, 1)} dB`, ix, 122, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.58)' });
    D.text(ctx, `λ = ${fmtNum(299792458 / (state.f * 1e9) * 100, state.f > 10 ? 2 : 1)} cm  ·  yağmurda etkin yol ${fmtNum(c.dRainKm, 1)} km`, ix, 144, { size: 10, family: 'mono', color: 'rgba(212,226,246,0.5)' });

    // ============ ALT SOL: GÜÇ BÜTÇESİ ŞELALESİ ============
    D.panel(ctx, 24, 204, 700, 300, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'GÜÇ BÜTÇESİ (dBm)  ·  KAZANÇLAR VE KAYIPLAR', 44, 228, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.7 });
    if (c.weak) D.tag(ctx, 706, 226, '⚠ ZAYIF SİNYAL (SNR < 0 dB)', { color: '#ffd0cb', bg: 'rgba(52,16,18,0.94)', border: 'rgba(255,107,122,0.48)', size: 9.2, align: 'right', ls: 0.2 });
    const top = 252, bottom = 468, dbMin = -140, dbMax = 100;
    const yDb = (v) => bottom - ((D.clamp(v, dbMin, dbMax) - dbMin) / (dbMax - dbMin)) * (bottom - top);
    [60, 0, -60, -120].forEach((v) => {
      const yy = yDb(v);
      D.line(ctx, 74, yy, 700, yy, { color: 'rgba(255,255,255,0.055)', lw: 1 });
      D.text(ctx, `${v > 0 ? '+' : ''}${v}`, 68, yy, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.45)', align: 'right', baseline: 'middle' });
    });
    const stages = [
      { k: 'P_t', v: state.pt, d: 'çıkış', col: amber },
      { k: 'EIRP', v: c.eirp, d: `+${fmtNum(state.gt, 1)} dB`, col: amber },
      { k: 'FSPL sonrası', v: c.eirp - c.fspl, d: `−${fmtNum(c.fspl, 1)} dB`, col: red },
      { k: 'Yağmur sonrası', v: c.eirp - c.fspl - c.rainLoss, d: `−${fmtNum(c.rainLoss, 2)} dB`, col: red },
      { k: 'Ek kayıp sonrası', v: c.eirp - c.fspl - c.rainLoss - state.le, d: `−${fmtNum(state.le, 1)} dB`, col: red },
      { k: 'P_rx', v: c.pr, d: `+${fmtNum(state.gr, 1)} dB`, col: a },
    ];
    const slotL = 86, slotW = (620 - 86) / stages.length, barW = 44;
    const centers = [], tops = [];
    stages.forEach((s, i) => {
      const cx = slotL + slotW * i + slotW / 2; centers.push(cx);
      const valY = yDb(s.v); tops.push(valY);
      const xL = cx - barW / 2;
      const col = s.col;
      ctx.save();
      const grad = ctx.createLinearGradient(0, valY, 0, bottom);
      grad.addColorStop(0, col); grad.addColorStop(1, D.withAlpha(col, 0.16));
      D.roundRect(ctx, xL, valY, barW, Math.max(4, bottom - valY), 7); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
      ctx.shadowColor = col; ctx.shadowBlur = 10;
      D.roundRect(ctx, xL, valY, barW, Math.max(4, bottom - valY), 7); ctx.fillStyle = grad; ctx.fill();
      ctx.restore();
      D.text(ctx, s.k, cx, bottom + 18, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.86)', align: 'center' });
      D.text(ctx, fmtDbm(s.v), cx, Math.max(top - 4, valY - 8), { size: 10.4, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center' });
      if (s.d && bottom - valY > 22) D.text(ctx, s.d, cx, bottom - 7, { size: 8.8, family: 'mono', weight: 600, color: 'rgba(240,248,255,0.86)', align: 'center', maxWidth: barW - 4 });
    });
    for (let i = 0; i < stages.length - 1; i++) {
      D.arrow(ctx, centers[i] + barW / 2 + 4, Math.min(tops[i] + 8, bottom - 4), centers[i + 1] - barW / 2 - 4, Math.min(tops[i + 1] + 8, bottom - 4), { color: 'rgba(230,242,255,0.25)', lw: 1.3, head: 5, dash: [3, 4] });
    }
    // gürültü tabanı + SNR oku
    const ny = yDb(c.n);
    D.line(ctx, 74, ny, 700, ny, { color: D.withAlpha(red, 0.72), lw: 1.5, dash: [6, 5] });
    D.tag(ctx, 696, ny - 14, `N = ${fmtDbm(c.n)}`, { color: '#ffb3ba', bg: 'rgba(26,9,12,0.92)', border: D.withAlpha(red, 0.35), size: 9.2, align: 'right', ls: 0.1 });
    const snrX = 6 * slotW + 86 + 26;
    const yTop = Math.min(yDb(c.pr), ny), yBot = Math.max(yDb(c.pr), ny);
    if (Math.abs(yTop - yBot) > 8) {
      D.arrow(ctx, 678, yBot, 678, yTop, { color: c.weak ? red : (c.snr > 15 ? a : amber), lw: 2.2, head: 7, double: true });
      D.tag(ctx, 632, D.clamp((yTop + yBot) / 2, top + 14, bottom - 16), `SNR ${fmtNum(c.snr, 1)} dB`, { color: c.weak ? '#ffb3ba' : '#f5f9fe', bg: 'rgba(8,13,24,0.94)', border: D.withAlpha(c.weak ? red : a, 0.45), size: 9.2, align: 'right' });
    }

    // ============ ALT SAĞ: SNR → KAPASİTE ============
    D.panel(ctx, 744, 204, 512, 300, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'SNR → SHANNON KAPASİTESİ', 764, 230, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.7 });
    D.text(ctx, 'SNR', 764, 262, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.55)', ls: 0.6 });
    D.text(ctx, `${fmtNum(c.snr, 1)} dB`, 764, 296, { size: 34, family: 'display', weight: 600, color: c.weak ? red : (c.snr > 15 ? a : amber), ls: -0.8 });
    D.text(ctx, `doğrusal SNR = ${c.snrLin >= 1000 ? fmtNum(c.snrLin, 0) : fmtNum(c.snrLin, 2)}`, 764, 316, { size: 11, family: 'mono', color: 'rgba(212,226,246,0.62)' });
    D.text(ctx, `η = log₂(1 + SNR) = ${fmtNum(c.eta, 2)} bit/s/Hz`, 764, 344, { size: 11.6, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.86)' });
    D.roundRect(ctx, 764, 354, 468, 7, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, 764, 354, Math.max(3, D.clamp(c.eta / 12, 0, 1) * 468), 7, 4); ctx.fillStyle = a; ctx.fill();
    D.line(ctx, 764, 376, 1232, 376, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'SHANNON KAPASİTESİ  ·  C = B · log₂(1 + SNR)', 764, 398, { size: 9.6, family: 'mono', color: 'rgba(204,220,242,0.55)', ls: 0.4 });
    D.text(ctx, fmtCap(c.cap), 764, 436, { size: 32, family: 'display', weight: 600, color: c.weak ? amber : '#f7f9fd', ls: -0.7, maxWidth: 470 });
    D.text(ctx, `Marj = SNR − 10 dB = ${c.margin >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.margin), 1)} dB`, 764, 468, { size: 11.4, family: 'mono', weight: 600, color: c.margin >= 0 ? a : amber });
    D.text(ctx, 'Negatif SNR’de bile Shannon kapasitesi pozitiftir; ancak güvenilir bağlantı için marj gerekir.', 764, 490, { size: 9.6, family: 'body', color: 'rgba(204,222,244,0.56)', maxWidth: 470 });
    void LW; void LH; void violet;
  }

  let raf = 0;
  const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
