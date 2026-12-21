// Lab 05 — Chaff Bulutu & Radar İzi: dipol rezonansı, bulut RCS'i, dağılma, MTI
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip, bindRange, bindToggle, setRO, fmtNum } from './common.js';

const C = 299792458;
const V_FALL = 1.0; // m/s (chaff süzülme hızı, eğitim modeli)
const MTI_DB = 24;

const fmtCount = (v) => {
  const n = 10 ** v;
  if (n >= 1e6) return `${fmtNum(n / 1e6, 2)} milyon`;
  return `${fmtNum(n / 1e3, 0)} bin`;
};
const fmtKm = (v) => `${fmtNum(v, 0)} km`;

function compute(st, tVal = st.t) {
  const lambda = C / (st.f * 1e9);
  const sigma1 = 0.17 * lambda * lambda;
  const N = 10 ** st.nLog;
  const sigmaTotal = N * sigma1;
  const cloudR = 12 + (1.8 + 0.06 * st.wind) * tVal;
  const volCloud = (4 / 3) * Math.PI * cloudR ** 3;
  const thetaRad = (st.beamDeg * Math.PI) / 180;
  const omega = (Math.PI * thetaRad * thetaRad) / 4;
  const Rm = st.rangeKm * 1000;
  const volRes = omega * Rm * Rm * st.rangeRes;
  const inCell = D.clamp(volRes / volCloud, 0, 1);
  const sigmaCell = sigmaTotal * inCell;
  const mtiFactor = st.mti ? 10 ** (-MTI_DB / 10) : 1;
  const sigmaEff = sigmaCell * mtiFactor;
  const ratioDb = 10 * Math.log10(sigmaEff / st.targetRcs);
  const driftM = st.wind * tVal;
  const fallM = V_FALL * tVal;
  const dBsm = (v) => 10 * Math.log10(Math.max(v, 1e-9));
  const status = ratioDb > 3 ? 'masked' : ratioDb < -3 ? 'clear' : 'degraded';
  return { lambda, sigma1, N, sigmaTotal, cloudR, volCloud, volRes, inCell, sigmaCell, sigmaEff, ratioDb, driftM, fallM, status, dBsm, totalDbsm: dBsm(sigmaTotal), cellDbsm: dBsm(sigmaEff), targetDbsm: dBsm(st.targetRcs) };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Chaff bulutu ve radar izi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-n', 'Chaff şerit sayısı N', 5, 7.3, 0.05, 6.3, fmtCount)}
      ${ctlSlider('r-f', 'Radar frekansı f', 2, 18, 0.5, 10, (v) => `${fmtNum(v, 1)} GHz`)}
      ${ctlSlider('r-wind', 'Rüzgâr hızı', 0, 30, 1, 8, (v) => `${fmtNum(v, 0)} m/s`)}
      ${ctlSlider('r-t', 'Bırakma sonrası süre t', 1, 60, 1, 8, (v) => `${fmtNum(v, 0)} s`)}
      ${ctlSlider('r-target', 'Hedef RCS σ_hedef', 0.5, 20, 0.5, 5, (v) => `${fmtNum(v, 1)} m²`)}
      ${ctlSlider('r-res', 'Menzil çözünürlüğü ΔR', 3, 50, 1, 10, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('r-beam', 'Anten hüzme genişliği θ', 0.5, 5, 0.1, 1.5, (v) => `${fmtNum(v, 1)}°`)}
      ${ctlSlider('r-range', 'Radar menzili R', 5, 80, 1, 20, fmtKm)}
      ${ctlToggle('t-mti', 'MTI / Doppler süzgeci', false, 'Yavaş chaff yankısını bastırır (ideal −24 dB)')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-total', l: 'Toplam chaff RCS', big: false }, { id: 'ro-cell', l: 'Hücredeki etkin RCS', big: true },
        { id: 'ro-radius', l: 'Bulut yarıçapı' }, { id: 'ro-drift', l: 'Rüzgâr sürüklemesi' },
        { id: 'ro-ratio', l: 'Chaff / hedef oranı', big: true }, { id: 'ro-status', l: 'Radar izi' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { nLog: 6.3, f: 10, wind: 8, t: 8, targetRcs: 5, rangeRes: 10, beamDeg: 1.5, rangeKm: 20, mti: false };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  bindRange(root, 'r-n', state, 'nLog', fmtCount);
  bindRange(root, 'r-f', state, 'f', (v) => `${fmtNum(v, 1)} GHz`);
  bindRange(root, 'r-wind', state, 'wind', (v) => `${fmtNum(v, 0)} m/s`);
  bindRange(root, 'r-t', state, 't', (v) => `${fmtNum(v, 0)} s`);
  bindRange(root, 'r-target', state, 'targetRcs', (v) => `${fmtNum(v, 1)} m²`);
  bindRange(root, 'r-res', state, 'rangeRes', (v) => `${fmtNum(v, 0)} m`);
  bindRange(root, 'r-beam', state, 'beamDeg', (v) => `${fmtNum(v, 1)}°`);
  bindRange(root, 'r-range', state, 'rangeKm', fmtKm);
  bindToggle(root, 't-mti', state, 'mti');

  function draw(t) {
    prepare();
    labBg(ctx, '#ff5d73', '#ffb347');
    const accent = '#ff5d73', accent2 = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff', red = '#ff7a8a';
    const c = compute(state);
    ro('ro-total', `${fmtNum(c.totalDbsm, 1)} dBsm`);
    ro('ro-cell', `${fmtNum(c.cellDbsm, 1)} dBsm`);
    ro('ro-radius', `${fmtNum(c.cloudR, 0)} m`);
    ro('ro-drift', `${fmtNum(c.driftM, 0)} m yatay · ${fmtNum(c.fallM, 0)} m düşüş`);
    ro('ro-ratio', `${c.ratioDb >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.ratioDb), 1)} dB`);
    ro('ro-status', c.status === 'masked' ? 'MASKELİ / KAYIP' : c.status === 'degraded' ? 'BOZULMUŞ' : 'HEDEF İZLENİYOR');
    const stCol = c.status === 'masked' ? red : c.status === 'degraded' ? accent2 : green;

    // ============ SOL ÜST: YANDAN GÖRÜNÜŞ ============
    const Gx = 18, Gy = 14, Gw = 760, Gh = 330;
    D.panel(ctx, Gx, Gy, Gw, Gh, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'YANDAN GÖRÜNÜŞ · RADAR HÜZMESİ, CHAFF BULUTU VE UÇAK', Gx + 18, Gy + 24, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 0.95 });
    const groundY = Gy + Gh - 46;
    const radarX = Gx + 76, radarY = groundY;
    const targetX = Gx + 620, targetY = Gy + 98;
    // zemin ve ızgara
    D.line(ctx, Gx + 24, groundY, Gx + Gw - 24, groundY, { color: 'rgba(255,255,255,0.14)', lw: 1.4 });
    for (let i = 1; i <= 5; i++) {
      const yy = Gy + 42 + i * 42;
      D.line(ctx, Gx + 24, yy, Gx + Gw - 24, yy, { color: 'rgba(255,255,255,0.03)', lw: 1 });
    }
    // radar anteni
    ctx.save(); ctx.translate(radarX, radarY - 4);
    D.line(ctx, 0, 0, 0, -40, { color: cyan, lw: 2.4 });
    D.line(ctx, -12, 0, 0, -40, { color: cyan, lw: 2 });
    D.line(ctx, 12, 0, 0, -40, { color: cyan, lw: 2 });
    ctx.save(); ctx.translate(0, -44); ctx.rotate(-0.14 + Math.sin(t * 1.2) * 0.03);
    D.roundRect(ctx, -18, -10, 36, 18, 5); ctx.fillStyle = D.withAlpha(cyan, 0.22); ctx.fill(); ctx.strokeStyle = cyan; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore(); ctx.restore();
    D.text(ctx, 'RADAR', radarX, groundY + 20, { size: 9.6, family: 'mono', weight: 600, color: cyan, align: 'center' });
    // hüzme konisi (radardan hedef bölgesine)
    const beamHalfPx = 68;
    ctx.save();
    const beamG = ctx.createLinearGradient(radarX + 12, radarY - 50, targetX + 40, targetY);
    beamG.addColorStop(0, D.withAlpha(cyan, 0.24));
    beamG.addColorStop(1, D.withAlpha(cyan, 0.03));
    ctx.beginPath();
    ctx.moveTo(radarX + 14, radarY - 50);
    ctx.lineTo(targetX + 46, targetY - beamHalfPx);
    ctx.lineTo(targetX + 46, targetY + beamHalfPx + 6);
    ctx.closePath();
    ctx.fillStyle = beamG; ctx.fill();
    ctx.strokeStyle = D.withAlpha(cyan, 0.28); ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]); ctx.stroke();
    ctx.restore();
    // menzil kapısı (bulut/çözünürlük hücresi) konumu
    const releaseX = targetX - 92, releaseY = targetY + 8;
    const scalePxPerM = 0.22;
    const cloudCx = releaseX + c.driftM * scalePxPerM * 0.5;
    const cloudCy = releaseY + Math.min(54, c.fallM * scalePxPerM * 1.1);
    const cloudRpx = Math.max(10, 8 + c.cloudR * 0.42);
    // hüzme içi çözünürlük hücresi kutusu
    const cellW = 46, cellH = beamHalfPx * 1.85;
    const cellX = cloudCx + 18, cellY = Math.max(Gy + 48, cloudCy - cellH / 2);
    ctx.save();
    ctx.strokeStyle = D.withAlpha(accent2, 0.5); ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
    D.roundRect(ctx, cellX, cellY, cellW, cellH, 6); ctx.stroke();
    ctx.restore();
    D.text(ctx, 'çözünürlük hücresi', cellX + cellW / 2, cellY - 8, { size: 8.6, family: 'mono', color: D.withAlpha(accent2, 0.8), align: 'center' });
    // chaff bulutu (canlı parçacıklar)
    ctx.save();
    const cloudA = state.t < 2.5 ? state.t / 2.5 : 1;
    const nDots = Math.min(70, Math.round(22 + Math.log10(c.N) * 7));
    for (let i = 0; i < nDots; i++) {
      const ang = D.rand(i * 3.7 + 1.3) * Math.PI * 2 + Math.sin(t * 0.5 + i) * 0.06;
      const rr = cloudRpx * Math.sqrt(D.rand(i * 5.9 + 2.1));
      const px = cloudCx + Math.cos(ang) * rr;
      const py = cloudCy + Math.sin(ang) * rr * 0.62;
      const tw = 0.3 + 0.55 * Math.abs(Math.sin(t * 1.3 + i * 0.7));
      ctx.fillStyle = D.withAlpha(i % 4 === 0 ? accent : accent2, cloudA * tw * (state.mti ? 0.35 : 0.8));
      ctx.beginPath(); ctx.arc(px, py, 1.2 + D.rand(i * 2.7) * 1.3, 0, D.TAU); ctx.fill();
    }
    ctx.restore();
    D.circle(ctx, cloudCx, cloudCy, cloudRpx, { stroke: D.withAlpha(accent2, 0.26), lw: 1.2, dash: [3, 5] });
    D.text(ctx, `CHAFF BULUTU · r = ${fmtNum(c.cloudR, 0)} m`, cloudCx, cloudCy - cloudRpx * 0.62 - 10, { size: 9.2, family: 'mono', weight: 600, color: accent2, align: 'center' });
    // rüzgâr oku
    D.arrow(ctx, cloudCx - 30, cloudCy + cloudRpx * 0.62 + 16, cloudCx - 30 + state.wind * 2.6, cloudCy + cloudRpx * 0.62 + 16, { color: violet, lw: 1.8, head: 6 });
    D.text(ctx, `rüzgâr ${state.wind} m/s`, cloudCx - 28, cloudCy + cloudRpx * 0.62 + 30, { size: 8.8, family: 'mono', color: violet, align: 'center' });
    // uçak
    ctx.save(); ctx.translate(targetX, targetY + Math.sin(t * 1.3) * 2); ctx.rotate(-0.05);
    ctx.beginPath();
    ctx.moveTo(-34, 0); ctx.lineTo(-10, -5); ctx.lineTo(0, -16); ctx.lineTo(8, -16); ctx.lineTo(12, -5); ctx.lineTo(30, -4); ctx.lineTo(38, 0); ctx.lineTo(30, 4); ctx.lineTo(12, 5); ctx.lineTo(8, 16); ctx.lineTo(0, 16); ctx.lineTo(-10, 5); ctx.closePath();
    ctx.fillStyle = D.withAlpha('#eaf3ff', 0.9); ctx.fill();
    ctx.restore();
    D.text(ctx, `HEDEF · σ = ${fmtNum(state.targetRcs, 1)} m²`, targetX + 8, targetY - 26, { size: 9.4, family: 'mono', weight: 600, color: '#eaf3ff', align: 'center' });
    // hedef yankı halkaları
    for (let i = 0; i < 3; i++) {
      const ph = D.mod(t * 0.6 + i / 3, 1);
      D.circle(ctx, targetX, targetY, 16 + ph * 44, { stroke: D.withAlpha(green, (1 - ph) * 0.4), lw: 1.4 });
    }
    // MTI süzgeci göstergesi
    if (state.mti) {
      D.tag(ctx, Gx + Gw - 16, Gy + 24, 'MTI AÇIK · CHAFF −24 dB', { color: '#07130c', bg: green, size: 9.2, align: 'right', weight: 700 });
      D.text(ctx, 'yavaş Doppler bastırılıyor', Gx + Gw - 18, Gy + 44, { size: 8.8, family: 'mono', color: D.withAlpha(green, 0.85), align: 'right' });
    } else {
      D.tag(ctx, Gx + Gw - 16, Gy + 24, 'MTI KAPALI', { color: '#2a1c05', bg: accent2, size: 9.2, align: 'right', weight: 700 });
    }
    D.text(ctx, `λ/2 dipol = ${fmtNum(c.lambda / 2 * 100, 2)} cm  ·  tek dipol σ₁ = 0,17λ² = ${fmtNum(c.sigma1 * 1e4, 2)} cm²`, Gx + 18, Gy + Gh - 16, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.62)' });

    // ============ SAĞ ÜST: PPI ============
    const Px = 794, Py = 14, Pw = 468, Ph = 330;
    D.panel(ctx, Px, Py, Pw, Ph, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'RADAR EKRANI · İZ KALİTESİ', Px + 18, Py + 24, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    const pcx = Px + 150, pcy = Py + 176, pr = 118;
    D.circle(ctx, pcx, pcy, pr, { fill: 'rgba(7,13,24,0.75)', stroke: D.withAlpha(cyan, 0.35), lw: 1.5 });
    for (let i = 1; i <= 3; i++) D.circle(ctx, pcx, pcy, (pr * i) / 3, { stroke: 'rgba(255,255,255,0.06)', lw: 1 });
    D.line(ctx, pcx - pr, pcy, pcx + pr, pcy, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    D.line(ctx, pcx, pcy - pr, pcx, pcy + pr, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    ctx.save();
    ctx.beginPath(); ctx.arc(pcx, pcy, pr, 0, D.TAU); ctx.clip();
    const sweepAng = D.mod(t * 0.9, D.TAU) - Math.PI / 2;
    for (let k = 0; k < 16; k++) {
      const a0 = sweepAng - (k + 1) * 0.045, a1 = sweepAng - k * 0.045;
      ctx.beginPath(); ctx.moveTo(pcx, pcy); ctx.arc(pcx, pcy, pr, a0, a1); ctx.closePath();
      ctx.fillStyle = D.withAlpha(cyan, Math.pow(1 - k / 16, 2) * 0.2); ctx.fill();
    }
    ctx.restore();
    D.line(ctx, pcx, pcy, pcx + Math.cos(sweepAng) * pr, pcy + Math.sin(sweepAng) * pr, { color: D.withAlpha(cyan, 0.8), lw: 1.8 });
    // hedef ve chaff bulutunun PPI konumu
    const blipAng = -0.35;
    const bx = pcx + Math.cos(blipAng) * pr * 0.62, by = pcy + Math.sin(blipAng) * pr * 0.62;
    const cloudPpiX = bx + 8 + c.driftM * 0.04, cloudPpiY = by + 12 + c.fallM * 0.05;
    const cloudPpiR = 8 + c.cloudR * 0.1;
    for (let i = 0; i < 34; i++) {
      const ang = D.rand(i * 2.1 + 4) * D.TAU;
      const rr = cloudPpiR * Math.sqrt(D.rand(i * 4.3 + 1));
      const px = cloudPpiX + Math.cos(ang) * rr, py = cloudPpiY + Math.sin(ang) * rr;
      const lit = 0.35 + 0.55 * Math.abs(Math.sin(t * 1.2 + i));
      ctx.fillStyle = D.withAlpha(accent2, (state.mti ? 0.25 : 0.7) * lit);
      ctx.beginPath(); ctx.arc(px, py, 1.5, 0, D.TAU); ctx.fill();
    }
    D.glowDot(ctx, bx, by, 4, c.status === 'clear' ? green : '#eaf3ff', 12, c.status === 'masked' ? 0.45 : 1);
    // iz çizgisi
    ctx.save();
    ctx.strokeStyle = D.withAlpha(c.status === 'clear' ? green : accent2, 0.7); ctx.lineWidth = 1.6;
    ctx.setLineDash(c.status === 'masked' ? [3, 4] : []);
    ctx.beginPath();
    for (let i = 0; i <= 5; i++) {
      const ang = blipAng - i * 0.035;
      const rr = pr * (0.62 - i * 0.055);
      const xx = pcx + Math.cos(ang) * rr, yy = pcy + Math.sin(ang) * rr;
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke(); ctx.restore();
    D.text(ctx, 'hedef', bx + 10, by - 10, { size: 8.8, family: 'mono', color: '#eaf3ff' });
    // sağ taraf: status ve barlar
    const sx = Px + 292;
    D.text(ctx, 'İZ DURUMU', sx, Py + 74, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.7 });
    const statusLabel = c.status === 'masked' ? 'MASKELİ' : c.status === 'degraded' ? 'BOZULMUŞ' : 'KARARLI';
    D.tag(ctx, sx, Py + 96, statusLabel, { color: c.status === 'clear' ? '#07130c' : '#200b0f', bg: stCol, size: 11, upper: true, weight: 700 });
    D.text(ctx, `chaff / hedef`, sx, Py + 136, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    D.text(ctx, `${c.ratioDb >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.ratioDb), 1)} dB`, sx, Py + 164, { size: 26, family: 'display', weight: 600, color: stCol, ls: -0.6 });
    // oran barı ±30 dB
    const bw = 150, bx0 = sx, by0 = Py + 186;
    D.roundRect(ctx, bx0, by0, bw, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const ratioFrac = D.clamp((c.ratioDb + 30) / 60, 0, 1);
    D.roundRect(ctx, bx0, by0, bw * ratioFrac, 8, 4); ctx.fillStyle = stCol; ctx.fill();
    D.line(ctx, bx0 + bw * 0.5, by0 - 4, bx0 + bw * 0.5, by0 + 12, { color: 'rgba(255,255,255,0.5)', lw: 1.2 });
    D.text(ctx, '−30 dB', bx0, by0 + 24, { size: 8.2, family: 'mono', color: 'rgba(204,220,242,0.42)' });
    D.text(ctx, '+30 dB', bx0 + bw, by0 + 24, { size: 8.2, family: 'mono', color: 'rgba(204,220,242,0.42)', align: 'right' });
    D.text(ctx, `Hücre doluluk oranı: %${fmtNum(c.inCell * 100, 0)}`, sx, Py + 246, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.68)' });
    D.text(ctx, `Hacim: bulut ${ (c.volCloud/1e6).toFixed(2) }×10⁶ m³`, sx, Py + 264, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.48)' });
    D.text(ctx, `hücre ${ (c.volRes/1e6).toFixed(2) }×10⁶ m³`, sx, Py + 280, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.48)' });

    // ============ SOL ALT: RCS – ZAMAN EĞRİSİ ============
    const Cx = 18, Cy = 358, Cw = 760, Ch = 148;
    D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'ETKİN RCS – ZAMAN (dBsm)', Cx + 18, Cy + 22, { size: 10.2, family: 'mono', weight: 600, color: accent, ls: 0.95 });
    const gx0 = Cx + 54, gy0 = Cy + 40, gw = Cw - 84, gh = 78;
    const tMin = 0, tMax = 60, yLo = 0, yMaxDb = 50;
    const GX = (tv) => gx0 + ((tv - tMin) / (tMax - tMin)) * gw;
    const GY = (db) => gy0 + gh - (D.clamp(db, yLo, yMaxDb) / yMaxDb) * gh;
    for (let i = 0; i <= 4; i++) {
      const tv = (i / 4) * tMax;
      D.line(ctx, GX(tv), gy0, GX(tv), gy0 + gh, { color: 'rgba(255,255,255,0.045)', lw: 1 });
      D.text(ctx, `${tv}s`, GX(tv), gy0 + gh + 14, { size: 8.4, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'center' });
    }
    for (let db = 0; db <= 50; db += 10) {
      D.line(ctx, gx0, GY(db), gx0 + gw, GY(db), { color: 'rgba(255,255,255,0.045)', lw: 1 });
      D.text(ctx, `${db}`, gx0 - 8, GY(db), { size: 8.4, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'right', baseline: 'middle' });
    }
    // toplam RCS eğrisi
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 90; i++) {
      const tv = (i / 90) * tMax;
      const cc = compute(state, tv);
      const xx = GX(tv), yy = GY(cc.totalDbsm);
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = D.withAlpha(accent2, 0.85); ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.restore();
    // hücredeki etkin RCS eğrisi
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 90; i++) {
      const tv = (i / 90) * tMax;
      const cc = compute(state, tv);
      const xx = GX(tv), yy = GY(cc.cellDbsm);
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = accent; ctx.lineWidth = 2.6; ctx.shadowColor = accent; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
    // hedef seviyesi
    const ty = GY(c.targetDbsm);
    D.line(ctx, gx0, ty, gx0 + gw, ty, { color: D.withAlpha(green, 0.65), lw: 1.4, dash: [3, 4] });
    D.text(ctx, `hedef ${fmtNum(c.targetDbsm, 1)} dBsm`, gx0 + gw - 2, ty - 5, { size: 8.6, family: 'mono', color: green, align: 'right' });
    // anlık işaretçi
    D.line(ctx, GX(state.t), gy0, GX(state.t), gy0 + gh, { color: D.withAlpha(cyan, 0.5), lw: 1.2, dash: [3, 3] });
    D.glowDot(ctx, GX(state.t), GY(c.totalDbsm), 3, accent2, 10, 1);
    D.glowDot(ctx, GX(state.t), GY(c.cellDbsm), 3.6, accent, 12, 1);
    // canlı tarama
    const scanT = D.mod(t * 0.1, 1) * tMax;
    D.circle(ctx, GX(scanT), GY(compute(state, scanT).totalDbsm), 5, { stroke: D.withAlpha(accent2, 0.35), lw: 1.2 });
    // lejant
    D.line(ctx, gx0, Cy + Ch - 14, gx0 + 18, Cy + Ch - 14, { color: accent2, lw: 2, dash: [4, 3] });
    D.text(ctx, 'toplam chaff RCS', gx0 + 24, Cy + Ch - 10, { size: 8.6, family: 'mono', color: 'rgba(214,228,247,0.66)' });
    D.line(ctx, gx0 + 140, Cy + Ch - 14, gx0 + 158, Cy + Ch - 14, { color: accent, lw: 2.4 });
    D.text(ctx, 'hücredeki etkin RCS (MTI dahil)', gx0 + 164, Cy + Ch - 10, { size: 8.6, family: 'mono', color: 'rgba(214,228,247,0.66)' });

    // ============ SAĞ ALT: RCS KARŞILAŞTIRMA ============
    const Dx = 794, Dy = 358, Dw = 468, Dh = 148;
    D.panel(ctx, Dx, Dy, Dw, Dh, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'RCS KARŞILAŞTIRMASI', Dx + 18, Dy + 22, { size: 10.2, family: 'mono', weight: 600, color: accent, ls: 0.95 });
    const bars = [
      { l: 'Hedef', v: c.targetDbsm, col: green },
      { l: 'Chaff (toplam)', v: c.totalDbsm, col: accent2 },
      { l: 'Chaff (etkin)', v: c.cellDbsm, col: accent },
    ];
    const minDb = -10, maxDb = 40;
    bars.forEach((b, i) => {
      const yy = Dy + 46 + i * 28;
      D.text(ctx, b.l, Dx + 18, yy + 4, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.7)' });
      const bx = Dx + 114, bw2 = Dw - 214;
      D.roundRect(ctx, bx, yy - 5, bw2, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      const frac = D.clamp((b.v - minDb) / (maxDb - minDb), 0, 1);
      D.roundRect(ctx, bx, yy - 5, Math.max(3, bw2 * frac), 9, 4.5); ctx.fillStyle = b.col; ctx.fill();
      D.text(ctx, `${fmtNum(b.v, 1)} dBsm`, Dx + Dw - 18, yy + 4, { size: 9.6, family: 'mono', weight: 600, color: b.col, align: 'right' });
    });
    D.text(ctx, 'σ_toplam = N · 0,17λ²   ·   σ_etkin = σ_toplam · min(1, V_hücre/V_bulut)', Dx + 18, Dy + 132, { size: 8.9, family: 'mono', color: 'rgba(204,220,242,0.56)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
