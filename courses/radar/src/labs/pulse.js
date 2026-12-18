// Lab 02 — Darbe & Sıkıştırma: çözünürlük, PRF belirsizliği, LFM
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const C = 299792458;
const logMap = (v, a, b) => a * Math.pow(b / a, v / 100);
const invLog = (val, a, b) => (Math.log(val / a) / Math.log(b / a)) * 100;
const fmtKm = (km) => (km >= 100 ? `${fmtNum(km, 0)} km` : km >= 10 ? `${fmtNum(km, 1)} km` : km >= 1 ? `${fmtNum(km, 2)} km` : `${fmtNum(km * 1000, 0)} m`);

function compute(st) {
  const tau = st.tauLog ? logMap(st.tauLog, 0.1, 60) : st.tau;
  const B = logMap(st.bLog, 0.5, 40); // MHz
  const prf = logMap(st.prfLog, 1, 40); // kHz
  const R1 = logMap(st.r1Log, 3, 140);
  const R2 = R1 + logMap(st.sepLog, 0.03, 25);
  const drSimple = (C * tau * 1e-6) / 2; // m
  const tb = B * 1e6 * tau * 1e-6; // B*T
  const drChirp = C / (2 * Math.max(B * 1e6, 1 / (tau * 1e-6))) / 2 * 2 / 2; // = C/(2*max(B,1/tau))
  const drChirpTrue = C / (2 * B * 1e6);
  const effectiveChirp = st.chirp ? Math.min(drSimple, drChirpTrue) : drSimple;
  const runamb = C / (2 * prf * 1e3) / 1000; // km
  const duty = tau * 1e-6 * prf * 1e3;
  const fold = (km) => { const m = km % runamb; return m < 0.001 ? m + runamb : m; };
  const sep = R2 - R1;
  const resolveSimple = sep * 1000 >= drSimple;
  const resolveChirp = sep * 1000 >= effectiveChirp;
  return { tau, B, prf, R1, R2, sep, drSimple, drChirp: effectiveChirp, drChirpTrue, tb, runamb, duty, fold, resolveSimple, resolveChirp, ambiguous1: R1 > runamb, ambiguous2: R2 > runamb, folded1: fold(R1), folded2: fold(R2) };
}

function activePreset() { return null; }

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Darbe ve darbe sıkıştırma laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-tau', 'Darbe süresi τ', 0, 100, 0.5, invLog(10, 0.1, 60), (v) => `${fmtNum(logMap(v, 0.1, 60), 2)} µs`)}
      ${ctlSlider('r-b', 'Chirp bant genişliği B', 0, 100, 0.5, invLog(10, 0.5, 40), (v) => `${fmtNum(logMap(v, 0.5, 40), 1)} MHz`)}
      ${ctlSlider('r-prf', 'PRF', 0, 100, 0.5, invLog(10, 1, 40), (v) => `${fmtNum(logMap(v, 1, 40), 1)} kHz`)}
      ${ctlSlider('r-r1', '1. hedef menzili', 0, 100, 0.5, invLog(10, 3, 140), (v) => fmtKm(logMap(v, 3, 140)))}
      ${ctlSlider('r-sep', 'Hedefler arası mesafe', 0, 100, 0.5, invLog(0.2, 0.03, 25), (v) => fmtKm(logMap(v, 0.03, 25)))}
      ${ctlToggle('tg-chirp', 'LFM darbe sıkıştırma', true, 'Kapalıyken sıkıştırmasız darbe çözünürlüğü kullanılır')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-res', l: 'Menzil çözünürlüğü ΔR' }, { id: 'ro-unamb', l: 'Belirsiz olmayan menzil' }, { id: 'ro-tb', l: 'Sıkıştırma oranı BT' }, { id: 'ro-duty', l: 'Görev döngüsü' }, { id: 'ro-state', l: 'İki hedef durumu', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { tauLog: invLog(10, 0.1, 60), bLog: invLog(10, 0.5, 40), prfLog: invLog(10, 1, 40), r1Log: invLog(10, 3, 140), sepLog: invLog(0.2, 0.03, 25), chirp: true };
  bindRange(root, 'r-tau', state, 'tauLog', (v) => `${fmtNum(logMap(v, 0.1, 60), 2)} µs`);
  bindRange(root, 'r-b', state, 'bLog', (v) => `${fmtNum(logMap(v, 0.5, 40), 1)} MHz`);
  bindRange(root, 'r-prf', state, 'prfLog', (v) => `${fmtNum(logMap(v, 1, 40), 1)} kHz`);
  bindRange(root, 'r-r1', state, 'r1Log', (v) => fmtKm(logMap(v, 3, 140)));
  bindRange(root, 'r-sep', state, 'sepLog', (v) => fmtKm(logMap(v, 0.03, 25)));
  bindToggle(root, 'tg-chirp', state, 'chirp');

  const roCache = {};
  const ro = (id, txt) => { if (roCache[id] !== txt) { roCache[id] = txt; setRO(root, id, txt); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#6ee7a8', '#5ad7e8');
    const A = '#6ee7a8', B = '#5ad7e8', amber = '#fbbf24', red = '#f87171', vi = '#a78bfa', dim = 'rgba(212,226,246,0.6)';
    const c = compute(state);
    const res = c.drChirp;
    const ok = state.chirp ? c.resolveChirp : c.resolveSimple;
    ro('ro-res', `${fmtNum(res, res < 10 ? 1 : 0)} m (sıkıştırmasız ${fmtNum(c.drSimple, 0)} m)`);
    ro('ro-unamb', fmtKm(c.runamb));
    ro('ro-tb', `${c.tb >= 100 ? fmtNum(c.tb, 0) : fmtNum(c.tb, 1)} (${fmtNum(10 * Math.log10(Math.max(1, c.tb)), 1)} dB)`);
    ro('ro-duty', `${fmtNum(c.duty * 100, 2)} %`);
    const ambig = c.ambiguous1 || c.ambiguous2;
    ro('ro-state', ambig ? 'Belirsiz aralık dışı: katlanmış ⚠' : ok ? (state.chirp ? 'Ayrı görünür ✓' : 'Ayrı (ham) ✓') : 'Tek tepede birleşir ⚠');

    // ================= ÜST SOL: PRI / darbe zaman çizelgesi =================
    const T = { x: 24, y: 18, w: 760, h: 232 };
    D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'ZAMAN EKSENİ — DARBELER, YANKILAR, TUTULMA', T.x + 18, T.y + 24, { size: 10.6, family: 'mono', weight: 600, color: A, ls: 1.1 });
    const tx0 = T.x + 42, tw = T.w - 82, ty = T.y + 86;
    // 2 PRI boyunca zaman ekseni
    const priUs = 1e6 / (c.prf * 1e3); // µs
    const totalUs = priUs * 2;
    const tToX = (us) => tx0 + (us / totalUs) * tw;
    D.line(ctx, tx0, ty + 26, tx0 + tw, ty + 26, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
    for (let k = 0; k <= 8; k++) { const xx = tx0 + (tw * k) / 8; D.line(ctx, xx, ty + 22, xx, ty + 30, { color: 'rgba(255,255,255,0.24)', lw: 1 }); }
    D.text(ctx, '0', tx0, ty + 48, { size: 10, family: 'mono', color: dim, align: 'center' });
    D.text(ctx, `PRI = ${fmtNum(priUs, priUs > 100 ? 0 : 2)} µs (${fmtNum(c.prf, 1)} kHz)`, tx0 + tw / 2, ty + 48, { size: 10, family: 'mono', color: dim, align: 'center' });
    D.text(ctx, '2·PRI', tx0 + tw, ty + 48, { size: 10, family: 'mono', color: dim, align: 'center' });
    // Darbeler
    for (let k = 0; k < 3; k++) {
      const px = tToX(k * priUs); if (px > tx0 + tw + 2) continue;
      const pwPx = Math.max(3, (c.tau / priUs) * tw);
      D.roundRect(ctx, px, ty - 26, Math.min(pwPx, 54), 16, 3); ctx.fillStyle = amber; ctx.fill();
      if (k < 2) D.text(ctx, `TX`, px + Math.min(pwPx, 54) / 2, ty - 14, { size: 9, family: 'mono', weight: 700, color: '#1a1303', align: 'center' });
      // Tutulma penceresi (giden darbe süresince alıcı kör)
      if (k < 2) { ctx.save(); ctx.fillStyle = D.withAlpha(red, 0.1); ctx.fillRect(px, ty - 4, Math.max(5, pwPx), 64); ctx.restore(); }
    }
    // Yankılar: varış zamanı = 2R/c. 2 PRI penceresine sığanları çiz
    const echoDraw = (Rkm, color, label) => {
      const arrivalUs = (2 * Rkm * 1000 / C) * 1e6;
      const ambiguous = Rkm > c.runamb;
      for (let k = 0; k < 3; k++) {
        const us = arrivalUs + k * priUs * 0; // ilk PRI'da varış; katlanmışsa birden çok tekrar
        const runambUs = priUs;
        const times = [];
        if (!ambiguous) times.push(arrivalUs);
        else { const foldedUs = (arrivalUs % runambUs); times.push(foldedUs, foldedUs + runambUs); }
        for (const tu of times) {
          if (tu < 0 || tu > totalUs) continue;
          const ex = tToX(tu);
          const wpx = Math.max(4, Math.min(60, ((state.chirp ? Math.sqrt(c.drChirpTrue / 1000) : c.tau) / 1000) / priUs * 0 + 10));
          const base = state.chirp ? 16 : Math.max(7, Math.min(46, (c.drSimple / 1000) / (C * priUs * 1e-6 / 2000) * 0 + 10 + (c.drSimple / 1000) * 0.2));
          ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.globalAlpha = ambiguous ? 0.45 : 0.95; ctx.setLineDash(ambiguous ? [3, 4] : []);
          ctx.beginPath(); ctx.moveTo(ex, ty + 22); ctx.lineTo(ex, ty + 2); ctx.stroke(); ctx.restore();
          D.glowDot(ctx, ex, ty + 2, 3.6, color, 10, ambiguous ? 0.55 : 1);
          D.text(ctx, label, ex + 6, ty + 2 - 2, { size: 9.5, family: 'mono', weight: 600, color, alpha: ambiguous ? 0.65 : 1 });
        }
      }
    };
    echoDraw(c.R1, B, 'H1'); echoDraw(c.R2, vi, 'H2');
    if (c.ambiguous1 || c.ambiguous2) D.tag(ctx, T.x + T.w - 16, T.y + 26, 'MENZİL BELİRSİZ — katlanmış yankı', { color: '#1b0a0a', bg: red, size: 10.5, align: 'right', weight: 700, upper: true });
    D.text(ctx, 'Alıcının kör olduğu kırmızı bantlar: tutulma (eclipsing). Kesikli yankı: bir sonraki PRF’e katlanmış hedef.', T.x + 18, T.y + T.h - 14, { size: 10.5, family: 'body', color: 'rgba(205,222,244,0.55)' });

    // ================= ÜST SAĞ: formüller / metrikler =================
    const M = { x: 804, y: 18, w: 452, h: 232 };
    D.panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'ÇÖZÜNÜRLÜK & SIKIŞTIRMA', M.x + 18, M.y + 24, { size: 10.6, family: 'mono', weight: 600, color: B, ls: 1.1 });
    const rows = [
      ['τ (darbe)', `${fmtNum(c.tau, 2)} µs → ΔR_ham = cτ/2 = ${fmtNum(c.drSimple, 0)} m`, amber],
      ['B (bant)', `${fmtNum(c.B, 1)} MHz → ΔR_sıkıştırma = c/2B = ${fmtNum(c.drChirpTrue, 1)} m`, B],
      ['BT', `${fmtNum(c.B, 1)} MHz × ${fmtNum(c.tau, 1)} µs = ${fmtNum(c.tb, 1)} (${fmtNum(10 * Math.log10(Math.max(1, c.tb)), 1)} dB kazanç)`, A],
      ['PRF', `${fmtNum(c.prf, 1)} kHz → R_belirsiz = c/(2·PRF) = ${fmtKm(c.runamb)}`, vi],
      ['R1 / R2', `${fmtKm(c.R1)} / ${fmtKm(c.R2)} (Δ=${fmtKm(c.sep)})`, dim],
    ];
    rows.forEach((r, i) => {
      const yy = M.y + 56 + i * 33;
      D.text(ctx, r[0], M.x + 18, yy, { size: 11.5, family: 'mono', weight: 600, color: r[2] });
      D.text(ctx, r[1], M.x + 84, yy, { size: 11.2, family: 'mono', color: 'rgba(222,235,250,0.82)' });
      if (i < rows.length - 1) D.line(ctx, M.x + 18, yy + 12, M.x + M.w - 18, yy + 12, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    });
    // Çözünürlük karşılaştırma barı
    const sepBarY = M.y + M.h - 26;
    D.text(ctx, 'Hedef ayrımı', M.x + 18, sepBarY - 14, { size: 10.5, family: 'mono', color: dim });
    // durum çipi
    const stCol = ok ? A : red;
    D.tag(ctx, M.x + M.w - 16, sepBarY - 12, ok ? 'AYRILIYOR' : 'BİRLEŞİYOR', { color: ok ? '#052015' : '#1b0808', bg: stCol, size: 10.5, align: 'right', weight: 700, upper: true });
    const barX = M.x + 18, barW = M.w - 36;
    D.roundRect(ctx, barX, sepBarY, barW, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const frac = D.clamp(c.sep * 1000 / Math.max(res, 0.1) / 6, 0, 1);
    D.roundRect(ctx, barX, sepBarY, Math.max(4, barW * frac), 8, 4); ctx.fillStyle = stCol; ctx.fill();
    D.line(ctx, barX + barW / 6, sepBarY - 4, barX + barW / 6, sepBarY + 12, { color: A, lw: 1.6 });
    D.text(ctx, 'ΔR', barX + barW / 6, sepBarY + 24, { size: 9.5, family: 'mono', color: A, align: 'center' });

    // ================= ALT: A-ölçeği =================
    const P = { x: 24, y: 264, w: 1232, h: 238 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'A-ÖLÇEĞİ — SIKIŞTIRILMIŞ (açık) ve HAM (soluk) YANKI', P.x + 18, P.y + 24, { size: 10.6, family: 'mono', weight: 600, color: vi, ls: 1.1 });
    // x: hedeflerin çevresine yakınlaştırılmış pencere
    const wSimpleKm = c.drSimple / 1000, wResKm = res / 1000;
    const pad = Math.max(c.sep * 2.0, wSimpleKm * 0.9, 0.12);
    const minKm = Math.max(0, c.R1 - pad), maxKm = c.R2 + pad, spanKm = Math.max(0.01, maxKm - minKm);
    const ax = P.x + 54, ay = P.y + 58, aw = P.w - 96, ah = P.h - 102;
    const xPix = (km) => ax + D.clamp((km - minKm) / spanKm, 0, 1) * aw;
    // ızgara
    for (let k = 1; k <= 2; k++) D.line(ctx, ax, ay + (ah * k) / 3, ax + aw, ay + (ah * k) / 3, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    D.line(ctx, ax, ay + ah, ax + aw, ay + ah, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
    for (let k = 0; k <= 6; k++) { const km = minKm + (spanKm * k) / 6; const xx = xPix(km); D.line(ctx, xx, ay + ah, xx, ay + ah + 5, { color: 'rgba(255,255,255,0.24)', lw: 1 }); D.text(ctx, fmtNum(km, spanKm < 6 ? 2 : 1), xx, ay + ah + 20, { size: 10, family: 'mono', color: dim, align: 'center' }); }
    D.text(ctx, 'menzil (km) — hedef çevresine yakınlaştırılmış', ax + aw, ay + ah + 36, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.45)', align: 'right' });
    D.text(ctx, 'genlik', ax - 10, ay + 12, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.45)', align: 'right' });
    if (c.runamb >= minKm && c.runamb <= maxKm) {
      const xx = xPix(c.runamb);
      D.line(ctx, xx, ay, xx, ay + ah, { color: D.withAlpha(amber, 0.55), lw: 1.4, dash: [5, 5] });
      D.text(ctx, `R_belirsiz = ${fmtKm(c.runamb)}`, xx + 6, ay + 12, { size: 10, family: 'mono', color: amber });
      ctx.save(); ctx.fillStyle = D.withAlpha(amber, 0.045); ctx.fillRect(xx, ay, ax + aw - xx, ah); ctx.restore();
    } else if (c.runamb < minKm) {
      D.text(ctx, `her iki hedef de R_belirsiz = ${fmtKm(c.runamb)} dışında → yanlış PRI’ye katlanır`, ax + aw, ay + 12, { size: 10, family: 'mono', color: amber, align: 'right' });
    }
    // gürültü
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const km = minKm + (i / 300) * spanKm; const v = 0.035 + 0.03 * (D.rand(i * 1.7 + 3) - 0.5) + 0.02 * (D.rand(i * 3.1 + 9) - 0.5);
      const px = xPix(km), py = ay + ah - D.clamp(v, 0, 1) * ah;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = 'rgba(120,150,180,0.35)'; ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore();
    // Yankı fonksiyonu: iki Gaussian; genişlik km cinsinden
    const sigmaKm = (m) => (m / 1000) / 2.355;
    const trace = (widthM, color, alpha, lw) => {
      const sK = sigmaKm(widthM);
      const amp1 = 0.62, amp2 = 0.52;
      ctx.save(); ctx.beginPath();
      for (let i = 0; i <= 600; i++) {
        const km = minKm + (i / 600) * spanKm;
        const g1 = amp1 * Math.exp(-Math.pow((km - c.R1) / (2 * sK), 2));
        const g2 = amp2 * Math.exp(-Math.pow((km - c.R2) / (2 * sK), 2));
        const v = D.clamp(0.035 + g1 + g2, 0, 1);
        const px = xPix(km), py = ay + ah - v * ah * 0.88;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (alpha > 0.5) { ctx.shadowColor = color; ctx.shadowBlur = 10; } ctx.stroke(); ctx.restore();
    };
    // Ham darbe (soluk)
    trace(c.drSimple, amber, 0.42, 1.8);
    // Sıkıştırılmış / etkin darbe
    if (state.chirp) trace(c.drChirp, A, 0.95, 2.6); else trace(c.drSimple, A, 0.95, 2.6);
    // Hedef işaretçileri
    [c.R1, c.R2].forEach((R, i) => {
      const xx = xPix(R);
      D.line(ctx, xx, ay, xx, ay + ah, { color: D.withAlpha(i === 0 ? B : vi, 0.6), lw: 1.3, dash: [3, 5] });
      D.tag(ctx, xx, ay + 10, i === 0 ? 'Hedef 1' : 'Hedef 2', { color: i === 0 ? B : vi, bg: D.withAlpha('#07101c', 0.86), border: D.withAlpha(i === 0 ? B : vi, 0.4), size: 10, align: 'center' });
    });
    // açıklama kutusu
    const info = state.chirp
      ? `LFM açık: ${fmtNum(c.B, 1)} MHz bant → ΔR = ${fmtNum(c.drChirp, 1)} m (sıkıştırma ${fmtNum(c.tb, 0)}×). Hedefler ${fmtKm(c.sep)} arayla ${ok ? 'ayrı görünüyor' : 'hâlâ birleşik'}.`
      : `Sıkıştırma kapalı: yalnızca τ = ${fmtNum(c.tau, 1)} µs → ΔR = ${fmtNum(c.drSimple, 0)} m. Hedefler ${fmtKm(c.sep)} arayla ${ok ? 'ayrı görünüyor' : 'tek tepede birleşiyor'}.`;
    D.tag(ctx, P.x + 18, P.y + P.h - 16, info, { color: ok ? A : red, bg: 'rgba(7,13,24,0.86)', border: D.withAlpha(ok ? A : red, 0.28), size: 10.5, family: 'mono' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
