// Lab 01 — Radar Denklemi: güç bütçesi, SNR, R⁴ ve azami menzil
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, fmtSigned } from './common.js';

const logToKm = (v) => Math.pow(10, (v / 100) * Math.log10(300));
const kmToLog = (km) => (Math.log10(km) / Math.log10(300)) * 100;
const PRESETS = {
  s: { name: 'S-bandı arama', f: 3.0, pt: 60, g: 34, rcsDb: 7, rLog: kmToLog(100), b: 2, nf: 3, loss: 8, snrMin: 13 },
  x: { name: 'X-bandı takip', f: 9.5, pt: 50, g: 40, rcsDb: 7, rLog: kmToLog(50), b: 10, nf: 3, loss: 8, snrMin: 13 },
  l: { name: 'L-bandı erken ihbar', f: 1.3, pt: 70, g: 33, rcsDb: 10, rLog: kmToLog(200), b: 1, nf: 2.5, loss: 7, snrMin: 13 },
};
const fmtKm = (km) => (km >= 100 ? `${fmtNum(km, 0)} km` : km >= 10 ? `${fmtNum(km, 1)} km` : `${fmtNum(km, 2)} km`);
const fmtDbm = (v) => `${v >= 0 ? '+' : '−'}${fmtNum(Math.abs(v), 1)} dBm`;

function compute(st) {
  const fHz = st.f * 1e9;
  const lambda = 299792458 / fHz;
  const rcs = Math.pow(10, st.rcsDb / 10);
  const Rkm = logToKm(st.rLog);
  const Rm = Rkm * 1000;
  const BHz = st.b * 1e6;
  const ptDbm = st.pt + 30; // dBW → dBm
  // Pr = Pt G² λ² σ / ((4π)³ R⁴ L)  (kayıp L, SNR'de uygulanır)
  const prDbm = ptDbm + 2 * st.g + 20 * Math.log10(lambda) + 10 * Math.log10(rcs) - 10 * Math.log10(Math.pow(4 * Math.PI, 3)) - 40 * Math.log10(Rm);
  const noiseDbm = -174 + 10 * Math.log10(BHz) + st.nf;
  const snrDb = prDbm - st.loss - noiseDbm;
  const rmaxKm = Rkm * Math.pow(10, (snrDb - st.snrMin) / 40);
  const terms = [
    { l: 'P_t', v: st.pt + 30, c: '#f6b64e', note: `${fmtNum(st.pt, 0)} dBW` },
    { l: '2G', v: 2 * st.g, c: '#5ad7e8', note: `${fmtNum(st.g, 1)} dBi × 2` },
    { l: 'λ²', v: 20 * Math.log10(lambda), c: '#a78bfa', note: `${fmtNum(lambda * 100, 1)} cm` },
    { l: 'σ', v: 10 * Math.log10(rcs), c: '#6ee7a8', note: `${fmtNum(rcs, rcs < 10 ? 2 : 0)} m²` },
    { l: '(4π)³', v: -10 * Math.log10(Math.pow(4 * Math.PI, 3)), c: '#94a3b8', note: 'geometri' },
    { l: 'R⁴', v: -40 * Math.log10(Rm), c: '#f472b6', note: fmtKm(Rkm) },
    { l: 'N+L', v: -(noiseDbm + st.loss), c: '#fca5a5', note: `${fmtNum(noiseDbm, 1)} dBm + ${fmtNum(st.loss, 1)} dB` },
  ];
  const sum = terms.reduce((a, t) => a + t.v, 0); // = SNR (dB) çünkü N terimi L ve noise'u içerir
  return { lambda, rcs, Rkm, BHz, ptDbm, prDbm, noiseDbm, snrDb, rmaxKm, terms, sum };
}

function activePreset(st) {
  return Object.keys(PRESETS).find((k) => {
    const p = PRESETS[k];
    return ['f', 'pt', 'g', 'rcsDb', 'rLog', 'b', 'nf', 'loss', 'snrMin'].every((key) => Math.abs(p[key] - st[key]) < 0.02);
  }) || null;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Radar denklemi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'Ön ayar', [{ v: 's', l: 'S-bandı arama' }, { v: 'x', l: 'X-bandı takip' }, { v: 'l', l: 'L-bandı erken ihbar' }], 'x', { wide: true })}
      ${ctlSlider('r-f', 'Frekans f', 1, 18, 0.1, 9.5, (v) => `${fmtNum(v, 1)} GHz`)}
      ${ctlSlider('r-pt', 'Tepe güç P_t', 10, 80, 1, 50, (v) => `${fmtNum(v, 0)} dBW (${v >= 30 ? fmtNum(Math.pow(10, (v - 30) / 10), 1) + ' kW' : fmtNum(Math.pow(10, v - 3), 0) + ' W'})`)}
      ${ctlSlider('r-g', 'Anten kazancı G', 20, 50, 0.5, 40, (v) => `${fmtNum(v, 1)} dBi`)}
      ${ctlSlider('r-rcs', 'Hedef RKA σ', -10, 30, 0.5, 7, (v) => `${fmtNum(Math.pow(10, v / 10), Math.pow(10, v / 10) < 10 ? 2 : 0)} m² (${fmtNum(v, 1)} dBsm)`)}
      ${ctlSlider('r-range', 'Menzil R', 0, 100, 0.01, kmToLog(50), (v) => fmtKm(logToKm(v)))}
      ${ctlSlider('r-b', 'Gürültü bandı B', 0.2, 50, 0.2, 10, (v) => `${fmtNum(v, 1)} MHz`)}
      ${ctlSlider('r-nf', 'Gürültü figürü F', 0, 10, 0.5, 3, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSlider('r-loss', 'Sistem kaybı L', 0, 20, 0.5, 8, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSlider('r-min', 'Gerekli SNR eşiği', 8, 22, 0.5, 13, (v) => `${fmtNum(v, 1)} dB`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-lam', l: 'Dalga boyu λ' }, { id: 'ro-pr', l: 'Alınan yankı (kayıplı)' }, { id: 'ro-n', l: 'Gürültü tabanı' }, { id: 'ro-snr', l: 'SNR' }, { id: 'ro-rmax', l: 'Azami menzil R_max (eşikte)', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { preset: 'x', ...PRESETS.x };
  const syncPreset = () => {
    const a = activePreset(state);
    root.querySelectorAll('#seg-preset button').forEach((b) => { b.classList.toggle('active', b.dataset.v === a); b.setAttribute('aria-pressed', b.dataset.v === a ? 'true' : 'false'); });
  };
  bindRange(root, 'r-f', state, 'f', (v) => `${fmtNum(v, 1)} GHz`, syncPreset);
  bindRange(root, 'r-pt', state, 'pt', (v) => `${fmtNum(v, 0)} dBW (${v >= 30 ? fmtNum(Math.pow(10, (v - 30) / 10), 1) + ' kW' : fmtNum(Math.pow(10, v - 3), 0) + ' W'})`, syncPreset);
  bindRange(root, 'r-g', state, 'g', (v) => `${fmtNum(v, 1)} dBi`, syncPreset);
  bindRange(root, 'r-rcs', state, 'rcsDb', (v) => `${fmtNum(Math.pow(10, v / 10), Math.pow(10, v / 10) < 10 ? 2 : 0)} m² (${fmtNum(v, 1)} dBsm)`, syncPreset);
  bindRange(root, 'r-range', state, 'rLog', (v) => fmtKm(logToKm(v)), syncPreset);
  bindRange(root, 'r-b', state, 'b', (v) => `${fmtNum(v, 1)} MHz`, syncPreset);
  bindRange(root, 'r-nf', state, 'nf', (v) => `${fmtNum(v, 1)} dB`, syncPreset);
  bindRange(root, 'r-loss', state, 'loss', (v) => `${fmtNum(v, 1)} dB`, syncPreset);
  bindRange(root, 'r-min', state, 'snrMin', (v) => `${fmtNum(v, 1)} dB`, syncPreset);
  function applyPreset(key) {
    const p = PRESETS[key]; if (!p) return;
    const ids = { f: 'r-f', pt: 'r-pt', g: 'r-g', rcsDb: 'r-rcs', rLog: 'r-range', b: 'r-b', nf: 'r-nf', loss: 'r-loss', snrMin: 'r-min' };
    Object.entries(ids).forEach(([k, id]) => { const el = root.querySelector(`#${id}`); if (el) { el.value = String(p[k]); el.dispatchEvent(new Event('input', { bubbles: true })); } });
    syncPreset();
  }
  bindSeg(root, 'seg-preset', state, 'preset', () => applyPreset(state.preset));

  const roCache = {};
  const ro = (id, txt) => { if (roCache[id] !== txt) { roCache[id] = txt; setRO(root, id, txt); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#f59e5b', '#6ee7a8');
    const A = '#f59e5b', B = '#6ee7a8', cy = '#5ad7e8', vi = '#a78bfa', red = '#f87171', dim = 'rgba(212,226,246,0.62)';
    const c = compute(state);
    const good = c.snrDb >= state.snrMin;
    const col = good ? B : red;
    ro('ro-lam', `${fmtNum(c.lambda * 100, 2)} cm`);
    ro('ro-pr', `${fmtDbm(c.prDbm - state.loss)} (ham ${fmtDbm(c.prDbm)})`);
    ro('ro-n', fmtDbm(c.noiseDbm));
    ro('ro-snr', `${fmtSigned(c.snrDb, 2)} dB ${good ? '✓' : '⚠ eşik altı'}`);
    ro('ro-rmax', `${fmtKm(c.rmaxKm)} ${c.rmaxKm < 0.05 ? '(< 50 m)' : ''}`);

    // ---- Sol üst: sahne ----
    const S = { x: 24, y: 18, w: 606, h: 252 };
    D.panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'YAYILMA & YANKI', S.x + 18, S.y + 24, { size: 10.6, family: 'mono', weight: 600, color: A, ls: 1.2 });
    const shipX = S.x + 82, shipY = S.y + 168, tgtX = S.x + 170 + (Math.log10(c.Rkm + 0.01) - Math.log10(1)) / Math.log10(300) * 400 + 20, tgtY = S.y + 92;
    // Deniz
    const wg = ctx.createLinearGradient(0, S.y + 190, 0, S.y + S.h);
    wg.addColorStop(0, 'rgba(90,215,232,0.02)'); wg.addColorStop(1, 'rgba(90,215,232,0.14)');
    ctx.fillStyle = wg; ctx.fillRect(S.x + 1, S.y + 192, S.w - 2, S.h - 193);
    for (let i = 0; i < 4; i++) D.plot(ctx, (u) => Math.sin(u * 30 + t * 1.4 + i) * 2.2, { x: S.x + 16, y: S.y + 212 + i * 9, w: S.w - 32, amp: -1.5, color: D.withAlpha(cy, 0.22 - i * 0.04), lw: 1.2, samples: 120 });
    ctx.save(); ctx.translate(shipX, shipY); ctx.scale(0.42, 0.42); ctx.translate(0, -20);
    // basit gemi (radar.js yerine hafif çizim)
    ctx.restore();
    // Gemi çizimi
    ctx.save(); ctx.translate(shipX, shipY); ctx.scale(0.55, 0.55);
    ctx.beginPath(); ctx.moveTo(-70, 18); ctx.lineTo(66, 18); ctx.lineTo(86, 2); ctx.lineTo(-62, 2); ctx.closePath(); ctx.fillStyle = 'rgba(9,16,30,0.95)'; ctx.fill(); ctx.strokeStyle = A; ctx.lineWidth = 2.2; ctx.stroke();
    D.roundRect(ctx, -26, -22, 52, 26, 4); ctx.fillStyle = 'rgba(11,20,36,0.96)'; ctx.fill(); ctx.strokeStyle = A; ctx.globalAlpha = 1; ctx.lineWidth = 1.8; ctx.stroke();
    D.line(ctx, 0, -22, 0, -56, { color: A, lw: 2.4 }); D.roundRect(ctx, -16, -68, 32, 10, 3); ctx.fillStyle = A; ctx.fill();
    ctx.restore();
    // Radar dalgaları (giden) ve yankı (dönen)
    for (let i = 0; i < 3; i++) {
      const ph = D.mod(t * 0.42 + i / 3, 1);
      const r = 16 + ph * (tgtX - shipX);
      ctx.save(); ctx.globalAlpha = (1 - ph) * 0.5; ctx.strokeStyle = cy; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(shipX + 2, shipY - 42, r, -1.25, -0.12); ctx.stroke(); ctx.restore();
    }
    for (let i = 0; i < 2; i++) {
      const ph = D.mod(t * 0.42 + 0.15 + i / 2, 1);
      const r = 14 + ph * (tgtX - shipX) * 0.9;
      ctx.save(); ctx.globalAlpha = (1 - ph) * 0.42; ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.arc(tgtX, tgtY + 6, r, Math.PI * 0.88, Math.PI * 1.84); ctx.stroke(); ctx.restore();
    }
    // Hedef (uçak ikonu)
    ctx.save(); ctx.translate(tgtX, tgtY); ctx.scale(0.62, 0.62); ctx.rotate(-0.18);
    ctx.beginPath(); ctx.moveTo(36, 0); ctx.lineTo(12, -7); ctx.lineTo(-4, -8); ctx.lineTo(-20, -30); ctx.lineTo(-29, -30); ctx.lineTo(-20, -8); ctx.lineTo(-38, -8); ctx.lineTo(-42, 0); ctx.lineTo(-38, 8); ctx.lineTo(-20, 8); ctx.lineTo(-29, 30); ctx.lineTo(-20, 30); ctx.lineTo(-4, 8); ctx.lineTo(12, 7); ctx.closePath();
    ctx.fillStyle = 'rgba(10,18,33,0.96)'; ctx.fill(); ctx.strokeStyle = B; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    D.circle(ctx, tgtX, tgtY, 24, { stroke: D.withAlpha(B, 0.35), lw: 1.4, dash: [4, 5] });
    D.text(ctx, `σ = ${fmtNum(c.rcs, c.rcs < 10 ? 2 : 0)} m²`, tgtX, tgtY - 36, { size: 11.5, family: 'mono', weight: 600, color: B, align: 'center' });
    // Menzil ölçüsü
    D.line(ctx, shipX, shipY + 46, tgtX, shipY + 46, { color: 'rgba(255,255,255,0.25)', lw: 1.4, dash: [5, 5] });
    D.line(ctx, shipX, shipY + 40, shipX, shipY + 52, { color: 'rgba(255,255,255,0.35)', lw: 1.4 }); D.line(ctx, tgtX, shipY + 40, tgtX, shipY + 52, { color: 'rgba(255,255,255,0.35)', lw: 1.4 });
    D.tag(ctx, (shipX + tgtX) / 2, shipY + 46, `R = ${fmtKm(c.Rkm)}`, { color: '#f3f8fd', bg: 'rgba(7,13,24,0.9)', border: 'rgba(255,255,255,0.18)', size: 11.5, align: 'center', family: 'mono' });
    D.tag(ctx, S.x + 206, S.y + 34, `f = ${fmtNum(state.f, 1)} GHz · λ = ${fmtNum(c.lambda * 100, 2)} cm`, { color: cy, bg: D.withAlpha('#07101c', 0.85), border: D.withAlpha(cy, 0.3), size: 14, family: 'mono' });
    D.text(ctx, `Giden: 1/R²  ·  Dönen: 1/R²  →  paydada R⁴`, S.x + S.w - 18, S.y + S.h - 16, { size: 10.5, family: 'mono', color: 'rgba(205,220,242,0.5)', align: 'right' });

    // ---- Sağ üst: SNR – menzil grafiği ----
    const G = { x: 650, y: 18, w: 606, h: 252 };
    D.panel(ctx, G.x, G.y, G.w, G.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'SNR – MENZİL (R⁻⁴)', G.x + 18, G.y + 24, { size: 10.6, family: 'mono', weight: 600, color: B, ls: 1.2 });
    const gx = G.x + 56, gy = G.y + 44, gw = G.w - 86, gh = G.h - 84;
    // ızgara + eksenler
    const yMin = -10, yMax = 40;
    const mapY = (db) => gy + gh - D.clamp((db - yMin) / (yMax - yMin), 0, 1) * gh;
    const mapX = (km) => gx + D.clamp((Math.log10(km) / Math.log10(300)), 0, 1) * gw;
    for (let db = -10; db <= 40; db += 10) { const yy = mapY(db); D.line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.06)', lw: 1 }); D.text(ctx, `${db} dB`, gx - 8, yy + 4, { size: 10, family: 'mono', color: 'rgba(200,216,238,0.5)', align: 'right' }); }
    [1, 3, 10, 30, 100, 300].forEach((km) => { const xx = mapX(km); D.line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.055)', lw: 1 }); D.text(ctx, `${km}`, xx, gy + gh + 18, { size: 10, family: 'mono', color: 'rgba(200,216,238,0.5)', align: 'center' }); });
    D.text(ctx, 'menzil (km, log)', gx + gw, gy + gh + 34, { size: 10, family: 'mono', color: 'rgba(200,216,238,0.48)', align: 'right' });
    // eşik çizgisi
    const thY = mapY(state.snrMin > yMax ? yMax : state.snrMin < yMin ? yMin : state.snrMin);
    D.line(ctx, gx, thY, gx + gw, thY, { color: D.withAlpha(A, 0.65), lw: 1.6, dash: [6, 5] });
    D.text(ctx, `eşik ${fmtNum(state.snrMin, 0)} dB`, gx + gw - 4, thY - 7, { size: 10, family: 'mono', color: A, align: 'right' });
    // SNR eğrisi (mevcut menzildeki SNR referans alınarak)
    const snrAt = (km) => c.snrDb - 40 * Math.log10(km / c.Rkm);
    const pts = [];
    for (let i = 0; i <= 160; i++) { const km = Math.pow(10, (i / 160) * Math.log10(300)); pts.push([mapX(km), mapY(D.clamp(snrAt(km), yMin - 5, yMax + 5))]); }
    ctx.save(); ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]))); ctx.strokeStyle = good ? B : red; ctx.lineWidth = 2.8; ctx.shadowColor = good ? B : red; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
    // çalışma noktası ve Rmax
    const cx0 = mapX(c.Rkm), cy0 = mapY(D.clamp(c.snrDb, yMin, yMax));
    D.circle(ctx, cx0, cy0, 16, { stroke: D.withAlpha(col, 0.4), lw: 1.5 });
    D.glowDot(ctx, cx0, cy0, 5, col, 14, 1);
    D.text(ctx, `R=${fmtKm(c.Rkm)}`, cx0 + 12, cy0 - 14, { size: 11, family: 'mono', weight: 600, color: col });
    D.text(ctx, `SNR ${fmtSigned(c.snrDb, 1)} dB`, cx0 + 12, cy0 + 2, { size: 10.5, family: 'mono', color: 'rgba(220,234,250,0.72)' });
    if (c.rmaxKm > 1 && c.rmaxKm < 300) {
      const rx = mapX(c.rmaxKm);
      D.line(ctx, rx, gy, rx, gy + gh, { color: D.withAlpha(vi, 0.5), lw: 1.4, dash: [3, 5] });
      D.glowDot(ctx, rx, mapY(state.snrMin), 4.5, vi, 10, 1);
      D.text(ctx, `R_max ${fmtKm(c.rmaxKm)}`, rx + 8, gy + 16, { size: 10.5, family: 'mono', weight: 600, color: vi });
    } else if (c.rmaxKm >= 300) D.text(ctx, `R_max > 300 km`, gx + gw - 8, gy + 18, { size: 10.5, family: 'mono', weight: 600, color: vi, align: 'right' });
    else D.text(ctx, `R_max ${fmtKm(c.rmaxKm)}`, gx + 8, gy + 18, { size: 10.5, family: 'mono', weight: 600, color: vi });

    // ---- Alt: dB bütçe merdiveni ----
    const Bd = { x: 24, y: 284, w: 1232, h: 218 };
    D.panel(ctx, Bd.x, Bd.y, Bd.w, Bd.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'GÜÇ BÜTÇESİ — dBm MERDİVENİ', Bd.x + 18, Bd.y + 24, { size: 10.6, family: 'mono', weight: 600, color: cy, ls: 1.2 });
    // Sol: denklem kartı
    D.panel(ctx, Bd.x + 16, Bd.y + 38, 372, Bd.h - 54, { fill: 'rgba(7,13,24,0.7)', stroke: D.withAlpha(cy, 0.22), r: 13 });
    D.text(ctx, 'RADAR DENKLEMİ', Bd.x + 32, Bd.y + 62, { size: 10.5, family: 'mono', weight: 600, color: cy, ls: 1.1 });
    D.text(ctx, 'P_r = P_t·G²·λ²·σ / ((4π)³·R⁴·L)', Bd.x + 202, Bd.y + 96, { size: 15.5, family: 'mono', weight: 600, color: '#f7f9fd', align: 'center' });
    D.text(ctx, 'SNR = P_r − (kTB·F)', Bd.x + 202, Bd.y + 124, { size: 13.5, family: 'mono', color: 'rgba(220,234,250,0.78)', align: 'center' });
    D.line(ctx, Bd.x + 32, Bd.y + 144, Bd.x + 372, Bd.y + 144, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, `λ = ${fmtNum(c.lambda * 100, 2)} cm · N = ${fmtDbm(c.noiseDbm)}`, Bd.x + 32, Bd.y + 166, { size: 11, family: 'mono', color: 'rgba(212,226,246,0.62)' });
    D.text(ctx, `R_max ∝ (P_t·G²·λ²·σ)^(1/4)`, Bd.x + 32, Bd.y + 190, { size: 12, family: 'mono', weight: 600, color: vi });
    // Sağ: satırlar
    const rows = c.terms; const rowX = Bd.x + 410, rowW = Bd.w - 434; let acc = 0;
    const maxAbs = 240;
    rows.forEach((tm, i) => {
      const yy = Bd.y + 46 + i * 20.5;
      const v = tm.v; const w = (Math.abs(v) / maxAbs) * 260;
      const cxr = rowX + rowW - 300;
      D.text(ctx, tm.l, rowX, yy + 4, { size: 11, family: 'mono', weight: 600, color: tm.c });
      D.text(ctx, tm.note, rowX + 58, yy + 4, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.5)' });
      // sıfır çizgisi
      D.line(ctx, cxr, yy - 6, cxr, yy + 6, { color: 'rgba(255,255,255,0.16)', lw: 1 });
      if (v >= 0) { D.roundRect(ctx, cxr, yy - 5, Math.max(2, w * 0.62), 10, 4); ctx.fillStyle = D.withAlpha(tm.c, 0.8); ctx.fill(); }
      else { D.roundRect(ctx, cxr - Math.max(2, w * 0.62), yy - 5, Math.max(2, w * 0.62), 10, 4); ctx.fillStyle = D.withAlpha(tm.c, 0.56); ctx.fill(); }
      D.text(ctx, `${v >= 0 ? '+' : '−'}${fmtNum(Math.abs(v), 1)} dB`, rowX + rowW, yy + 4, { size: 11, family: 'mono', weight: 600, color: tm.c, align: 'right' });
      acc += v;
    });
    D.line(ctx, rowX, Bd.y + Bd.h - 32, rowX + rowW, Bd.y + Bd.h - 32, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, 'TOPLAM → SNR', rowX, Bd.y + Bd.h - 13, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.8)' });
    D.text(ctx, `${fmtSigned(acc, 2)} dB`, rowX + rowW, Bd.y + Bd.h - 13, { size: 15, family: 'mono', weight: 700, color: good ? B : red, align: 'right' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
