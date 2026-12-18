// Lab 06 — Kablosuz Link Bütçesi: EIRP → FSPL → Prx → gürültü → SNR → Shannon kapasitesi
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const PRESETS = {
  wifi: { name: 'Wi-Fi 6E · 6 GHz', sub: '15 m · 160 MHz · iki duvar', f: 6.0, b: 160, dLog: 28.26, pt: 20, gt: 3, gr: 3, nf: 6, le: 14 },
  '5g': { name: '5G orta bant · 3,5 GHz', sub: '500 m · 100 MHz · açık alan', f: 3.5, b: 100, dLog: 48.04, pt: 30, gt: 8, gr: 0, nf: 7, le: 0 },
  mmwave: { name: '28 GHz mmWave', sub: '200 m · 400 MHz · dizi kazancı', f: 28.0, b: 400, dLog: 42.88, pt: 24, gt: 18, gr: 6, nf: 8, le: 10 },
  leo: { name: 'LEO uydu · 12 GHz', sub: '550 km · 250 MHz · terminal', f: 12.0, b: 250, dLog: 87.54, pt: 34, gt: 36, gr: 34, nf: 2, le: 3 },
};
const dFromLog = (v) => Math.pow(10, -1 + 0.077 * v);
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
  return `${fmtNum(bps, 0)} bit/s`;
};

function compute(st) {
  const d_m = dFromLog(st.dLog), d_km = d_m / 1000;
  const f_MHz = st.f * 1000;
  const B_Hz = st.b * 1e6;
  const fspl = 32.44 + 20 * Math.log10(d_km) + 20 * Math.log10(f_MHz);
  const eirp = st.pt + st.gt;
  const prx = st.pt + st.gt + st.gr - fspl - st.le;
  const noise = -174 + 10 * Math.log10(B_Hz) + st.nf;
  const snrDb = prx - noise;
  const snrLin = Math.pow(10, snrDb / 10);
  const eta = Math.log2(1 + snrLin); // SNR < 1 (negatif dB) olsa da Shannon kapasitesi pozitiftir
  const cap = B_Hz * eta;
  const presetKey = activePreset(st);
  const p = presetKey ? PRESETS[presetKey] : { name: 'Özel yapılandırma', sub: 'kaydırıcılarla serbest tasarım' };
  return { p, presetKey, d_m, d_km, f_MHz, B_Hz, fspl, eirp, prx, noise, snrDb, snrLin, eta, cap, weak: snrDb < 0 };
}
function activePreset(st) {
  for (const k of Object.keys(PRESETS)) {
    const p = PRESETS[k];
    if (Math.abs(p.f - st.f) < 1e-6 && Math.abs(p.b - st.b) < 1e-6 && Math.abs(p.dLog - st.dLog) < 1e-6 && Math.abs(p.pt - st.pt) < 1e-6 && Math.abs(p.gt - st.gt) < 1e-6 && Math.abs(p.gr - st.gr) < 1e-6 && Math.abs(p.nf - st.nf) < 1e-6 && Math.abs(p.le - st.le) < 1e-6) return k;
  }
  return null;
}

function drawTower(ctx, x, y, color, isSat = false) {
  if (isSat) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = D.withAlpha(color, 0.16); ctx.strokeStyle = color; ctx.lineWidth = 2.2;
    D.roundRect(ctx, -18, -14, 36, 30, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-18, 0); ctx.moveTo(18, 0); ctx.lineTo(26, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, -24); ctx.stroke();
    D.circle(ctx, 0, -27, 3, { fill: color });
    ctx.fillStyle = D.withAlpha(color, 0.75);
    ctx.fillRect(-26, -8, 9, 16); ctx.fillRect(17, -8, 9, 16);
    D.line(ctx, -22, -8, -22, 8, { color: 'rgba(6,10,19,0.8)', lw: 1.5 }); D.line(ctx, -19, -8, -19, 8, { color: 'rgba(6,10,19,0.8)', lw: 1.5 });
    D.line(ctx, 19, -8, 19, 8, { color: 'rgba(6,10,19,0.8)', lw: 1.5 }); D.line(ctx, 22, -8, 22, 8, { color: 'rgba(6,10,19,0.8)', lw: 1.5 });
    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    // Kafes direk
    ctx.beginPath(); ctx.moveTo(-11, 24); ctx.lineTo(0, -22); ctx.lineTo(11, 24); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-7, 10); ctx.lineTo(7, 10); ctx.moveTo(-4, -4); ctx.lineTo(4, -4); ctx.moveTo(-8, 14); ctx.lineTo(6, 0); ctx.moveTo(8, 14); ctx.lineTo(-6, 0); ctx.stroke();
    D.circle(ctx, 0, -24, 4, { fill: color });
    // Simetrik sinyal yayları
    ctx.globalAlpha = 0.55; ctx.lineWidth = 1.8;
    [12, 20].forEach((r) => {
      ctx.beginPath(); ctx.arc(0, -24, r, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -24, r, -Math.PI * 0.28, Math.PI * 0.28); ctx.stroke();
    });
    ctx.restore();
  }
}
function drawPhone(ctx, x, y, color, isDish = false) {
  if (isDish) {
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-14, 20); ctx.lineTo(0, 0); ctx.lineTo(14, 20); ctx.moveTo(-9, 12); ctx.lineTo(9, 12); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -6, 15, 19, -0.55, 0, D.TAU); ctx.stroke();
    D.line(ctx, 0, 0, -3, -18, { color, lw: 1.8 });
    D.circle(ctx, 0, 0, 3, { fill: color });
    ctx.restore();
  } else {
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.08);
    D.roundRect(ctx, -13, -24, 26, 46, 6); ctx.fillStyle = D.withAlpha(color, 0.14); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.stroke();
    D.roundRect(ctx, -10, -18, 20, 31, 3); ctx.fillStyle = D.withAlpha(color, 0.2); ctx.fill();
    D.line(ctx, -4, 17, 4, 17, { color, lw: 2 });
    ctx.restore();
  }
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Kablosuz link bütçesi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'Senaryo', [{ v: 'wifi', l: 'Wi-Fi 6E' }, { v: '5g', l: '5G' }, { v: 'mmwave', l: '28 GHz' }, { v: 'leo', l: 'LEO' }], 'wifi', { wide: true })}
      ${ctlSlider('r-f', 'Frekans f', 0.5, 40, 0.5, 6.0, (v) => `${fmtNum(v, 1)} GHz`)}
      ${ctlSlider('r-b', 'Bant genişliği B', 20, 500, 10, 160, (v) => `${v} MHz`)}
      ${ctlSlider('r-d', 'Mesafe d', 0, 100, 0.02, 28.26, fmtDist)}
      ${ctlSlider('r-pt', 'Verici gücü P_t', 0, 40, 0.5, 20, (v) => `${fmtNum(v, 1)} dBm`)}
      ${ctlSlider('r-gt', 'Verici kazancı G_t', 0, 60, 0.5, 3, (v) => `${fmtNum(v, 1)} dBi`)}
      ${ctlSlider('r-gr', 'Alıcı kazancı G_r', 0, 40, 0.5, 3, (v) => `${fmtNum(v, 1)} dBi`)}
      ${ctlSlider('r-nf', 'Gürültü sayısı NF', 0, 12, 0.5, 6, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSlider('r-le', 'Ek kayıp L_ek', 0, 40, 0.5, 14, (v) => `${fmtNum(v, 1)} dB`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-eirp', l: 'EIRP' }, { id: 'ro-fspl', l: 'FSPL' }, { id: 'ro-prx', l: 'Alınan güç P_rx' }, { id: 'ro-n', l: 'Gürültü tabanı N' }, { id: 'ro-snr', l: 'SNR' }, { id: 'ro-cap', l: 'Kapasite C (Shannon)', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { preset: 'wifi', f: 6.0, b: 160, dLog: 28.26, pt: 20, gt: 3, gr: 3, nf: 6, le: 14 };
  const syncPresetButtons = () => {
    const active = activePreset(state);
    root.querySelectorAll('#seg-preset button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.v === active);
      btn.setAttribute('aria-pressed', btn.dataset.v === active ? 'true' : 'false');
    });
  };
  bindRange(root, 'r-f', state, 'f', (v) => `${fmtNum(v, 1)} GHz`, syncPresetButtons);
  bindRange(root, 'r-b', state, 'b', (v) => `${v} MHz`, syncPresetButtons);
  bindRange(root, 'r-d', state, 'dLog', fmtDist, syncPresetButtons);
  bindRange(root, 'r-pt', state, 'pt', (v) => `${fmtNum(v, 1)} dBm`, syncPresetButtons);
  bindRange(root, 'r-gt', state, 'gt', (v) => `${fmtNum(v, 1)} dBi`, syncPresetButtons);
  bindRange(root, 'r-gr', state, 'gr', (v) => `${fmtNum(v, 1)} dBi`, syncPresetButtons);
  bindRange(root, 'r-nf', state, 'nf', (v) => `${fmtNum(v, 1)} dB`, syncPresetButtons);
  bindRange(root, 'r-le', state, 'le', (v) => `${fmtNum(v, 1)} dB`, syncPresetButtons);

  function applyPreset(key) {
    const p = PRESETS[key]; if (!p) return;
    const setVal = (id, val) => { const inp = root.querySelector(`#${id}`); if (!inp) return; inp.value = String(val); inp.dispatchEvent(new Event('input', { bubbles: true })); };
    setVal('r-f', p.f); setVal('r-b', p.b); setVal('r-d', p.dLog);
    setVal('r-pt', p.pt); setVal('r-gt', p.gt); setVal('r-gr', p.gr); setVal('r-nf', p.nf); setVal('r-le', p.le);
    syncPresetButtons();
  }
  bindSeg(root, 'seg-preset', state, 'preset', () => applyPreset(state.preset));

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#49c6b8', '#ff9d5c');
    const accent = '#49c6b8', accent2 = '#ff9d5c', amber = '#fbbf24', red = '#ff6b7a', green = '#6ee7a8', violet = '#a78bfa';
    const c = compute(state);
    const isLeo = c.presetKey === 'leo';
    const color = c.weak ? red : accent;

    ro('ro-eirp', fmtDbm(c.eirp));
    ro('ro-fspl', `−${fmtNum(c.fspl, 1)} dB`);
    ro('ro-prx', fmtDbm(c.prx));
    ro('ro-n', fmtDbm(c.noise));
    ro('ro-snr', c.weak ? `${fmtNum(c.snrDb, 1)} dB ⚠` : `${fmtNum(c.snrDb, 1)} dB`);
    ro('ro-cap', c.weak ? `${fmtCap(c.cap)} (zayıf; SNR < 0 dB)` : fmtCap(c.cap));

    // ================= ÜST: LİNK SAHNESİ =================
    const T = { x: 24, y: 18, w: 1232, h: 112 };
    D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    // Sol: Tx → Rx sahnesi (ölçekli ikonlar)
    const txX = T.x + 66, rxX = T.x + 648, ty = T.y + 72;
    ctx.save(); ctx.translate(txX, ty); ctx.scale(0.44, 0.44); drawTower(ctx, 0, 0, accent2, isLeo); ctx.restore();
    ctx.save(); ctx.translate(rxX, ty); ctx.scale(0.44, 0.44); drawPhone(ctx, 0, 0, color, isLeo); ctx.restore();
    D.text(ctx, isLeo ? 'Uydu' : `P_t ${fmtNum(state.pt, 1)} dBm + G_t ${fmtNum(state.gt, 1)} dBi`, T.x + 22, T.y + 105, { size: 10.2, family: 'mono', color: 'rgba(212,226,246,0.6)', align: 'left' });
    D.text(ctx, isLeo ? `G_r ${fmtNum(state.gr, 1)} dBi` : 'Alıcı telefon / terminal', rxX, T.y + 105, { size: 10.2, family: 'mono', color: 'rgba(212,226,246,0.6)', align: 'center' });
    // Yay yolu ve hareketli dalga paketleri
    const ax = txX + 22, bx = rxX - 20, ay = ty - 6, by = ty - 6, cpx = (ax + bx) / 2, cpy = T.y + 32;
    const bez = (s) => { const m = 1 - s; return [m * m * ax + 2 * m * s * cpx + s * s * bx, m * m * ay + 2 * m * s * cpy + s * s * by]; };
    // cp ile eğri tepe noktası: y = .25*ay + .5*cpy + .25*by
    ctx.save();
    ctx.strokeStyle = D.withAlpha(color, 0.3); ctx.lineWidth = 1.6; ctx.setLineDash([3, 7]);
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const q = bez(i / 40); if (i === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]); }
    ctx.stroke(); ctx.restore();
    if (!c.weak) {
      for (let i = 0; i < 7; i++) {
        const s = D.mod(t * 0.32 + i / 7, 1), q = bez(s);
        D.glowDot(ctx, q[0], q[1], 3.4, i % 2 ? accent2 : accent, 12, Math.min(1, s * 8, (1 - s) * 8) * 0.92);
      }
    }
    D.tag(ctx, cpx, T.y + 19, `${fmtDist(state.dLog)}  ·  FSPL ${fmtNum(c.fspl, 1)} dB`, { color: '#eaf2fc', bg: 'rgba(8,13,24,0.9)', border: 'rgba(255,255,255,0.16)', size: 11.5, align: 'center', upper: false, ls: 0.3 });
    // Sağ: başlık, alt bilgi ve özet
    const ix = T.x + 740;
    D.text(ctx, c.p.name.toLocaleUpperCase('tr-TR'), ix, T.y + 30, { size: 14.5, family: 'mono', weight: 600, color: accent, ls: 1.2 });
    D.text(ctx, c.p.sub, ix, T.y + 52, { size: 12.5, family: 'body', color: 'rgba(212,226,246,0.62)' });
    D.text(ctx, `EIRP ${fmtDbm(c.eirp)}  →  P_rx ${fmtDbm(c.prx)}`, ix, T.y + 77, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, `${fmtDist(state.dLog)} · ${fmtNum(state.f, 1)} GHz · ${state.b} MHz · L_ek ${fmtNum(state.le, 1)} dB`, ix, T.y + 98, { size: 11.5, family: 'mono', color: 'rgba(212,226,246,0.58)' });

    // ================= ORTA SOL: dBm ŞELALESİ =================
    const M = { x: 24, y: 142, w: 842, h: 228 };
    D.panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'GÜÇ BÜTÇESİ ŞELALESİ (dBm)', M.x + 20, M.y + 24, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.3 });
    if (c.weak) {
      D.tag(ctx, M.x + M.w - 16, M.y + 22, '⚠ ZAYIF SİNYAL (SNR < 0 dB)', { color: '#ffd0cb', bg: 'rgba(52,16,18,0.94)', border: 'rgba(255,107,122,0.48)', size: 10.2, align: 'right', ls: 0.25 });
    }
    const top = M.y + 62, bottom = M.y + M.h - 32, dbMin = -150, dbMax = 95;
    const yDb = (v) => bottom - ((D.clamp(v, dbMin, dbMax) - dbMin) / (dbMax - dbMin)) * (bottom - top);
    // yatay referans çizgileri
    [60, 0, -60, -120].forEach((v) => {
      const yy = yDb(v);
      D.line(ctx, M.x + 48, yy, M.x + M.w - 14, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
      D.text(ctx, `${v > 0 ? '+' : ''}${v}`, M.x + 42, yy, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.4)', align: 'right', baseline: 'middle' });
    });
    const stages = [
      { k: 'P_t', v: state.pt, d: 'çıkış' },
      { k: 'EIRP', v: c.eirp, d: `+${fmtNum(state.gt, 1)} dB` },
      { k: 'FSPL sonrası', v: c.eirp - c.fspl, d: `−${fmtNum(c.fspl, 1)} dB` },
      { k: 'Ek kayıp', v: c.eirp - c.fspl - state.le, d: state.le ? `−${fmtNum(state.le, 1)} dB` : '0 dB' },
      { k: 'P_rx', v: c.prx, d: `+${fmtNum(state.gr, 1)} dB` },
    ];
    const slotL = M.x + 46, slotW = (M.w - 178) / 5, barW = 72;
    const centers = [], tops = [];
    stages.forEach((s, i) => {
      const cx = slotL + slotW * i + slotW / 2; centers.push(cx);
      const valY = yDb(s.v); tops.push(valY);
      const xL = cx - barW / 2;
      ctx.save();
      const grad = ctx.createLinearGradient(0, valY, 0, bottom);
      grad.addColorStop(0, i === 4 ? color : i === 2 ? red : (i === 1 ? amber : accent));
      grad.addColorStop(1, D.withAlpha(i === 4 ? color : i === 2 ? red : (i === 1 ? amber : accent), 0.18));
      D.roundRect(ctx, xL, valY, barW, Math.max(4, bottom - valY), 8); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
      ctx.shadowColor = i === 4 ? color : accent; ctx.shadowBlur = 12;
      D.roundRect(ctx, xL, valY, barW, Math.max(4, bottom - valY), 8); ctx.fillStyle = grad; ctx.fill();
      ctx.restore();
      // Aşama adı altta (yüksek barlarla asla çakışmaz!)
      D.text(ctx, s.k, cx, bottom + 17, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.86)', align: 'center' });
      // Değer etiketi (bar üstünde, başlık alanına taşmadan)
      D.text(ctx, fmtDbm(s.v), cx, Math.max(M.y + 46, valY - 9), { size: 12.6, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center' });
      // Delta etiketi bar içinde alt kısımda (yeterli yükseklik varsa)
      if (s.d && (bottom - valY) > 18) D.text(ctx, s.d, cx, bottom - 7, { size: 10.2, family: 'mono', weight: 600, color: i === 2 ? '#ffe1e4' : 'rgba(236,246,255,0.88)', align: 'center', maxWidth: barW - 6 });
    });
    // Adım okları (bar tepeleri arasında)
    for (let i = 0; i < 4; i++) {
      const x1 = centers[i] + barW / 2 + 4, x2 = centers[i + 1] - barW / 2 - 4;
      const y1 = tops[i], y2 = tops[i + 1];
      D.arrow(ctx, x1, Math.min(y1 + 8, bottom - 4), x2, Math.min(y2 + 8, bottom - 4), { color: 'rgba(230,242,255,0.28)', lw: 1.4, head: 6, dash: [3, 4] });
    }
    // Gürültü tabanı çizgisi + sağa hizalı etiket (barların üzerine binmez!)
    const ny = yDb(c.noise);
    D.line(ctx, M.x + 48, ny, M.x + M.w - 14, ny, { color: D.withAlpha(red, 0.72), lw: 1.6, dash: [7, 5] });
    const nTagY = ny + 14 < bottom - 4 ? ny + 14 : ny - 13;
    D.tag(ctx, M.x + M.w - 16, nTagY, `N = ${fmtDbm(c.noise)}`, { color: '#ffb3ba', bg: 'rgba(26,9,12,0.92)', border: D.withAlpha(red, 0.35), size: 10.2, align: 'right', upper: false, ls: 0.15 });
    // SNR oku (son barın sağında, panel içinde, dikey ortalanmış etiket)
    const snrX = centers[4] + barW / 2 + 12;
    const yTop = Math.min(yDb(c.prx), ny), yBot = Math.max(yDb(c.prx), ny);
    D.arrow(ctx, snrX, yBot, snrX, yTop, { color: c.weak ? red : (c.snrDb > 15 ? green : amber), lw: 2.2, head: 7, double: true });
    const snrMidY = D.clamp((yTop + yBot) / 2, top + 14, Math.min(bottom - 16, nTagY - 22));
    D.panel(ctx, snrX + 8, snrMidY - 13, 98, 26, { fill: 'rgba(8,13,24,0.94)', stroke: D.withAlpha(c.weak ? red : accent, 0.42), r: 8 });
    D.text(ctx, `SNR ${fmtNum(c.snrDb, 1)} dB`, snrX + 57, snrMidY + 0.5, { size: 10.2, family: 'mono', weight: 600, color: c.weak ? '#ffb3ba' : '#f5f9fe', align: 'center', baseline: 'middle' });

    // ================= ORTA SAĞ: SNR & KAPASİTE =================
    const K = { x: 882, y: 142, w: 374, h: 228 };
    D.panel(ctx, K.x, K.y, K.w, K.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'SNR → KAPASİTE', K.x + 20, K.y + 25, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.3 });
    D.text(ctx, 'SNR', K.x + 20, K.y + 52, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.6 });
    D.text(ctx, `${fmtNum(c.snrDb, 1)} dB`, K.x + 20, K.y + 84, { size: 34, family: 'display', weight: 600, color: c.weak ? red : (c.snrDb > 15 ? green : amber), ls: -0.8 });
    D.text(ctx, `doğrusal SNR = ${c.snrLin >= 1000 ? fmtNum(c.snrLin, 0) : fmtNum(c.snrLin, 2)}`, K.x + 20, K.y + 104, { size: 11.5, family: 'mono', color: 'rgba(212,226,246,0.6)' });
    // η barı
    D.text(ctx, `η = log₂(1+SNR) = ${fmtNum(c.eta, 2)} bit/s/Hz`, K.x + 20, K.y + 130, { size: 12, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.86)' });
    D.roundRect(ctx, K.x + 20, K.y + 140, K.w - 40, 7, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const etaW = D.clamp(c.eta / 12, 0, 1) * (K.w - 40);
    ctx.save(); ctx.shadowColor = accent; ctx.shadowBlur = 10; D.roundRect(ctx, K.x + 20, K.y + 140, Math.max(2, etaW), 7, 4); ctx.fillStyle = accent; ctx.fill(); ctx.restore();
    D.line(ctx, K.x + 20, K.y + 160, K.x + K.w - 20, K.y + 160, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'SHANNON KAPASİTESİ', K.x + 20, K.y + 178, { size: 9.6, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.9 });
    D.text(ctx, `B × η = ${state.b} MHz × ${fmtNum(c.eta, 2)}`, K.x + K.w - 20, K.y + 178, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.58)', align: 'right' });
    if (c.cap >= 1e6) D.text(ctx, fmtCap(c.cap), K.x + 20, K.y + 212, { size: 31, family: 'display', weight: 600, color: c.weak ? amber : '#f7f9fd', ls: -0.7 });
    else D.text(ctx, fmtCap(c.cap), K.x + 20, K.y + 210, { size: 24, family: 'display', weight: 600, color: c.weak ? amber : '#f7f9fd', ls: -0.7 });

    // ================= ALT: FORMÜL KARTLARI =================
    const cards = [
      { t: '1 · SERBEST UZAY YOL KAYBI', eq: 'FSPL = 32,44 + 20log d_km + 20log f_MHz', num: `= 32,44 + 20log(${fmtNum(c.d_km, c.d_km < 1 ? 4 : 2)}) + 20log(${fmtNum(c.f_MHz, 0)})`, res: `= ${fmtNum(c.fspl, 2)} dB`, col: accent2 },
      { t: '2 · TERMAL GÜRÜLTÜ TABANI', eq: 'N = −174 + 10log B_Hz + NF', num: `= −174 + 10log(${state.b}×10⁶) + ${fmtNum(state.nf, 1)}`, res: `= ${fmtNum(c.noise, 2)} dBm`, col: violet },
      { t: '3 · KAPASİTE (SHANNON–HARTLEY)', eq: 'C = B · log₂(1 + SNR_doğrusal)', num: `= ${state.b} MHz × log₂(1 + ${c.snrLin >= 1000 ? fmtNum(c.snrLin, 0) : fmtNum(c.snrLin, 2)})`, res: `= ${fmtCap(c.cap)}`, col: green },
    ];
    cards.forEach((cd, i) => {
      const x = 24 + i * 414, y = 384, w = 404, h = 120;
      D.panel(ctx, x, y, w, h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
      D.text(ctx, cd.t, x + 18, y + 24, { size: 10.3, family: 'mono', weight: 600, color: cd.col, ls: 1.05 });
      D.text(ctx, cd.eq, x + 18, y + 50, { size: 14.6, family: 'mono', weight: 500, color: '#f3f8fd' });
      D.text(ctx, cd.num, x + 18, y + 75, { size: 11.8, family: 'mono', color: 'rgba(212,226,246,0.62)' });
      D.text(ctx, cd.res, x + w - 18, y + 104, { size: 18, family: 'mono', weight: 600, color: cd.col, align: 'right' });
    });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
