// Lab 03 — Doppler & MTI: Doppler kayması, katlanma, clutter, kör hızlar
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum, fmtSigned } from './common.js';

const logMap = (v, a, b) => a * Math.pow(b / a, v / 100);
const invLog = (val, a, b) => (Math.log(val / a) / Math.log(b / a)) * 100;

function compute(st) {
  const f0 = st.band === 'S' ? 3.0e9 : 9.5e9;
  const lambda = 299792458 / f0;
  const prf = logMap(st.prfLog, 1, 30) * 1000; // Hz
  const vr = st.vr; // m/s (radyal, + yaklaşan)
  const fd = (2 * vr) / lambda; // Hz
  const vUnamb = (lambda * prf) / 4;
  const fdFolded = ((fd + prf / 2) % prf + prf) % prf - prf / 2;
  const vFold = (lambda * fdFolded) / 2;
  const folded = Math.abs(fd) > prf / 2 + 1e-6;
  const mtiGain = 4 * Math.pow(Math.sin(Math.PI * fd / prf), 2); // |H|² (0..4)
  const mtiDb = 10 * Math.log10(Math.max(mtiGain, 1e-4));
  const blinds = [1, 2, 3, 4].map((n) => (n * lambda * prf) / 2);
  const blindNear = blinds.some((b) => Math.abs(Math.abs(vr) - b) < Math.max(2, vUnamb * 0.035));
  return { f0, lambda, prf, vr, fd, vUnamb, fdFolded, vFold, folded, mtiGain, mtiDb, blinds, blindNear, mtiOff: !st.mti };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Doppler ve MTI laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-band', 'Radar bandı', [{ v: 'S', l: 'S-bandı · 3 GHz' }, { v: 'X', l: 'X-bandı · 9,5 GHz' }], 'X', { wide: true })}
      ${ctlSlider('r-vr', 'Hedef radyal hızı v_r', -250, 250, 5, 60, (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 0)} m/s (${v > 0 ? 'yaklaşıyor' : v < 0 ? 'uzaklaşıyor' : 'sabit'})`)}
      ${ctlSlider('r-prf', 'PRF', 0, 100, 0.5, invLog(8000, 1000, 30000), (v) => `${fmtNum(logMap(v, 1000, 30000) / 1000, 2)} kHz`)}
      ${ctlToggle('tg-clutter', 'Deniz clutter’ı', true, 'Geniş, düşük hızlı yansıma tümsekleri')}
      ${ctlToggle('tg-mti', 'MTI (gecikmeli çıkarma) açık', true, 'Clutter’ı bastırır; kör hızlarda hedefi de siler')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-fd', l: 'Doppler kayması f_D' }, { id: 'ro-vunamb', l: 'Belirsizsiz hız aralığı' }, { id: 'ro-blind', l: 'İlk kör hız' }, { id: 'ro-mtigain', l: 'MTI kazancı (hedefte)' }, { id: 'ro-note', l: 'Yorum', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { band: 'X', vr: 60, prfLog: invLog(8000, 1000, 30000), clutter: true, mti: true };
  bindSeg(root, 'seg-band', state, 'band');
  bindRange(root, 'r-vr', state, 'vr', (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 0)} m/s (${v > 0 ? 'yaklaşıyor' : v < 0 ? 'uzaklaşıyor' : 'sabit'})`);
  bindRange(root, 'r-prf', state, 'prfLog', (v) => `${fmtNum(logMap(v, 1000, 30000) / 1000, 2)} kHz`);
  bindToggle(root, 'tg-clutter', state, 'clutter');
  bindToggle(root, 'tg-mti', state, 'mti');

  const roCache = {};
  const ro = (id, txt) => { if (roCache[id] !== txt) { roCache[id] = txt; setRO(root, id, txt); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#a78bfa', '#f472b6');
    const A = '#a78bfa', B = '#f472b6', cy = '#5ad7e8', amber = '#fbbf24', red = '#f87171', green = '#6ee7a8', dim = 'rgba(212,226,246,0.6)';
    const c = compute(state);
    const note = c.blindNear ? 'Kör hıza çok yakın — MTI hedefi siliyor!' : c.folded ? 'Doppler katlandı — hız belirsiz' : 'Hedef güvenle ayrışıyor';
    ro('ro-fd', Math.abs(c.fd) >= 1000 ? `${fmtSigned(c.fd / 1000, 2)} kHz` : `${fmtSigned(c.fd, 0)} Hz`);
    ro('ro-vunamb', `±${fmtNum(c.vUnamb, 1)} m/s (λ·PRF/4)`);
    ro('ro-blind', `${fmtNum(c.blinds[0], 1)} m/s (n·λ·PRF/2)`);
    ro('ro-mtigain', state.mti ? `${fmtSigned(c.mtiDb, 1)} dB` : '0 dB (kapalı)');
    ro('ro-note', note);

    // ================= SOL ÜST: Doppler spektrumu =================
    const L = { x: 24, y: 18, w: 626, h: 240 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'DOPPLER SPEKTRUMU (PRF İÇİNE KATLANMIŞ)', L.x + 18, L.y + 24, { size: 10.6, family: 'mono', weight: 600, color: A, ls: 1.1 });
    const px0 = L.x + 42, pw = L.w - 70, py0 = L.y + 54, ph = 126;
    const vSpan = c.vUnamb; // x ekseni ±vUnamb
    const vx = (v) => px0 + ((D.clamp(v, -vSpan, vSpan) + vSpan) / (2 * vSpan)) * pw;
    // çerçeve & ızgara
    D.line(ctx, px0, py0 + ph, px0 + pw, py0 + ph, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
    [-1, -0.5, 0, 0.5, 1].forEach((f) => {
      const xx = vx(f * vSpan);
      D.line(ctx, xx, py0, xx, py0 + ph, { color: f === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.055)', lw: 1 });
      D.text(ctx, `${fmtNum(f * vSpan, 0)}`, xx, py0 + ph + 18, { size: 10, family: 'mono', color: dim, align: 'center' });
    });
    D.text(ctx, 'radyal hız (m/s) — belirsizsiz pencere', px0 + pw, py0 + ph + 34, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.48)', align: 'right' });
    D.text(ctx, 'güç', px0 - 8, py0 + 10, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.48)', align: 'right' });
    // Clutter tümseği (0 civarı, geniş)
    const clutterSuppress = state.mti ? 0.06 : 1;
    if (state.clutter) {
      ctx.save(); ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const v = -vSpan + (2 * vSpan * i) / 100;
        const g = Math.exp(-Math.pow(v / (0.16 * vSpan + 8), 2)) * 0.72 * clutterSuppress + 0.03;
        const xx = px0 + (i / 100) * pw, yy = py0 + ph - g * ph;
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.lineTo(px0 + pw, py0 + ph); ctx.lineTo(px0, py0 + ph); ctx.closePath();
      ctx.fillStyle = D.withAlpha(amber, state.mti ? 0.14 : 0.32); ctx.fill();
      ctx.strokeStyle = D.withAlpha(amber, state.mti ? 0.45 : 0.95); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      D.text(ctx, state.mti ? 'clutter bastırıldı' : 'deniz clutter’ı', vx(0), py0 + ph - 90 * clutterSuppress - 10, { size: 10.5, family: 'mono', color: amber, align: 'center', weight: 600 });
    }
    // Hedef tümseği (ölçülen = katlanmış hız)
    const targetGain = state.mti ? Math.min(1, c.mtiGain / 4) : 1;
    const tv = c.vFold;
    const targetAmp = 0.62 * targetGain + 0.05 * (state.mti ? 0 : 1);
    ctx.save();
    const tx = vx(tv);
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const v = tv + ((i / 80) - 0.5) * Math.max(6, vSpan * 0.09);
      const g = targetAmp * Math.exp(-Math.pow((v - tv) / Math.max(3, vSpan * 0.018), 2)) + 0.025;
      const xx = vx(v), yy = py0 + ph - g * ph;
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = green; ctx.lineWidth = 2.6; ctx.shadowColor = green; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
    D.glowDot(ctx, tx, py0 + ph - targetAmp * ph, 4.5, green, 14, 1);
    D.text(ctx, `hedef (${fmtNum(c.vFold, 1)} m/s görünüyor)`, tx, py0 + ph - targetAmp * ph - 12, { size: 10.5, family: 'mono', color: green, align: 'center', weight: 600 });
    // Gerçek hız katlanmışsa dışarıda işaret
    if (c.folded) {
      const trueMapped = D.clamp(c.vr, -vSpan, vSpan);
      D.line(ctx, vx(trueMapped), py0 + 8, vx(trueMapped), py0 + ph, { color: D.withAlpha(red, 0.5), lw: 1.4, dash: [3, 4] });
      D.tag(ctx, L.x + L.w - 18, L.y + 26, `KATLANMA: gerçek ${fmtNum(c.vr, 0)} m/s → ölçülen ${fmtNum(c.vFold, 0)} m/s`, { color: '#1b0808', bg: red, size: 9.8, align: 'right', weight: 700, upper: true });
    }
    if (state.mti && c.blindNear) D.tag(ctx, L.x + 18, L.y + L.h - 18, 'KÖR HIZ: MTI hedefi de bastırıyor', { color: '#1b0808', bg: amber, size: 10.5, weight: 700, upper: true });
    D.text(ctx, `PRF = ${fmtNum(c.prf / 1000, 2)} kHz · λ = ${fmtNum(c.lambda * 100, 2)} cm · Clutter ${state.clutter ? 'açık' : 'kapalı'} · MTI ${state.mti ? 'açık' : 'kapalı'}`, L.x + 18, L.y + L.h - 14, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });

    // ================= SOL ALT: fazör / darbe fazı =================
    const F = { x: 24, y: 272, w: 626, h: 230 };
    D.panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'DARBE BAŞINA FAZ DÖNÜŞÜ', F.x + 18, F.y + 24, { size: 10.6, family: 'mono', weight: 600, color: B, ls: 1.1 });
    const ccx = F.x + 100, ccy = F.y + 128, cr = 62;
    D.circle(ctx, ccx, ccy, cr, { stroke: 'rgba(255,255,255,0.18)', lw: 1.4 });
    D.line(ctx, ccx - cr - 10, ccy, ccx + cr + 10, ccy, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.line(ctx, ccx, ccy - cr - 10, ccx, ccy + cr + 10, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    // clutter fazörü sabit
    D.arrow(ctx, ccx, ccy, ccx + 44, ccy - 10, { color: amber, lw: 2.4, head: 8, alpha: 0.85 });
    D.text(ctx, 'clutter', ccx + 48, ccy - 18, { size: 10.5, family: 'mono', color: amber });
    // hedef fazörü: her darbede φ = 2π fD/PRF döner
    const dphi = 2 * Math.PI * (c.fd / c.prf);
    for (let k = 0; k < 8; k++) {
      const ang = -Math.PI / 2 + k * dphi * 0.25;
      const r = 56 * (state.mti ? Math.sqrt(Math.max(0.05, c.mtiGain / 4)) : 1);
      const ex = ccx + Math.cos(ang) * r, ey = ccy + Math.sin(ang) * r;
      ctx.save(); ctx.globalAlpha = 0.16 + 0.1 * k; ctx.strokeStyle = green; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(ccx, ccy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore();
      if (k === 7) D.arrow(ctx, ccx, ccy, ex, ey, { color: green, lw: 2.6, head: 9 });
    }
    // Sağda darbe dizisi şeritleri
    const sx0 = F.x + 220, sy0 = F.y + 66, sw = F.w - 252;
    for (let k = 0; k < 8; k++) {
      const yy = sy0 + k * 18.5;
      const ph = k * dphi * 0.25;
      const on = k < 8;
      D.text(ctx, `P${k + 1}`, sx0 - 10, yy + 4, { size: 9.5, family: 'mono', color: dim, align: 'right' });
      D.line(ctx, sx0, yy, sx0 + sw, yy, { color: 'rgba(255,255,255,0.06)', lw: 1 });
      const vv = Math.cos(ph);
      D.circle(ctx, sx0 + sw * 0.5, yy, 5.5, { fill: D.withAlpha(green, 0.28 + 0.3 * (vv * 0.5 + 0.5)), stroke: D.withAlpha(green, 0.6), lw: 1.2 });
      D.line(ctx, sx0 + sw * 0.5, yy, sx0 + sw * 0.5 + vv * 26, yy, { color: green, lw: 2 });
    }
    D.text(ctx, 'Hedefin fazı her darbede 2π·f_D/PRF kadar döner;', F.x + 220, F.y + F.h - 40, { size: 10.8, family: 'body', color: 'rgba(212,226,246,0.65)' });
    D.text(ctx, 'MTI ardışık iki yankıyı çıkararak sabit clutter’ı siler.', F.x + 220, F.y + F.h - 22, { size: 10.8, family: 'body', color: 'rgba(212,226,246,0.65)' });

    // ================= SAĞ: MTI yanıtı + kartlar =================
    const R = { x: 670, y: 18, w: 586, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'MTI SÜZGEÇ YANITI |H(f)|² = 4·sin²(π·f_D/PRF)', R.x + 18, R.y + 24, { size: 10.6, family: 'mono', weight: 600, color: cy, ls: 1.0 });
    const mx = R.x + 62, my = R.y + 58, mw = R.w - 96, mh = 196;
    // x: 0..2·vUnamb (bir PRF periyodu), y: -40..+9 dB (4 = +6 dB)
    const mMax = 2 * c.vUnamb;
    const mMapX = (v) => mx + D.clamp(v / mMax, 0, 1) * mw;
    const mMapY = (db) => my + mh - D.clamp((db + 40) / 48, 0, 1) * mh;
    [0, -10, -20, -30, -40].forEach((db) => { const yy = mMapY(db); D.line(ctx, mx, yy, mx + mw, yy, { color: 'rgba(255,255,255,0.055)', lw: 1 }); D.text(ctx, `${db}`, mx - 8, yy + 4, { size: 10, family: 'mono', color: dim, align: 'right' }); });
    D.text(ctx, 'dB', mx - 8, my - 8, { size: 10, family: 'mono', color: dim, align: 'right' });
    [0, 0.5, 1, 1.5, 2].forEach((f) => { const xx = mMapX(f * c.vUnamb); D.line(ctx, xx, my, xx, my + mh, { color: 'rgba(255,255,255,0.05)', lw: 1 }); D.text(ctx, `${fmtNum(f * c.vUnamb, 0)}`, xx, my + mh + 18, { size: 10, family: 'mono', color: dim, align: 'center' }); });
    D.text(ctx, 'hız (m/s) — + ve − yön birlikte iki PRF periyodu', mx + mw, my + mh + 34, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.46)', align: 'right' });
    // eğri: 0..2 vUnamb üzerinde |H|² (f = 2v/λ)
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const v = (i / 300) * mMax;
      const db = 10 * Math.log10(Math.max(1e-4, 4 * Math.pow(Math.sin(Math.PI * (2 * v / c.lambda) / c.prf), 2)));
      const xx = mMapX(v), yy = mMapY(db);
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = state.mti ? cy : 'rgba(120,150,180,0.4)'; ctx.lineWidth = 2.4; ctx.setLineDash(state.mti ? [] : [5, 5]); if (state.mti) { ctx.shadowColor = cy; ctx.shadowBlur = 10; } ctx.stroke(); ctx.restore();
    // hedefin eşdeğer hızı (0..2 vUnamb aralığında katlanmış mutlak konum)
    const vFoldPos = ((c.vFold % (2 * c.vUnamb)) + 2 * c.vUnamb) % (2 * c.vUnamb);
    const txx = mMapX(Math.abs(vFoldPos));
    const tdb = Math.max(-40, c.mtiDb);
    D.line(ctx, txx, my, txx, my + mh, { color: D.withAlpha(green, 0.55), lw: 1.4, dash: [3, 4] });
    D.glowDot(ctx, txx, mMapY(tdb), 5, green, 14, 1);
    D.text(ctx, `hedef: ${fmtNum(tdb, 1)} dB`, txx + 8, mMapY(tdb) - 8, { size: 10.5, family: 'mono', color: green, weight: 600 });
    // kör hız dikmeleri
    c.blinds.slice(0, 4).forEach((b, i) => {
      if (b > mMax) return;
      const xx = mMapX(b);
      D.circle(ctx, xx, mMapY(-40), 3, { fill: amber });
      if (i < 2) D.text(ctx, `kör ${fmtNum(b, 0)}`, xx + 5, my + 14 + i * 14, { size: 9.5, family: 'mono', color: amber });
    });
    // Alt bilgi kartları
    const cards = [
      { l: 'DALGA BOYU', v: `${fmtNum(c.lambda * 100, 2)} cm`, s: `${fmtNum(c.f0 / 1e9, 1)} GHz`, c: A },
      { l: 'DOPPLER KAYMASI', v: `${fmtSigned(c.fd / 1000, 2)} kHz`, s: `f_D = 2v_r/λ`, c: green },
      { l: 'BELİRSİZ HIZ', v: `±${fmtNum(c.vUnamb, 1)} m/s`, s: `λ·PRF/4 = 2. sınır`, c: B },
      { l: 'MTI BASTIRMA', v: state.mti ? `${fmtSigned(c.mtiDb, 1)} dB` : 'kapalı', s: state.mti ? 'hedefte |H|²' : 'clutter serbest', c: amber },
    ];
    cards.forEach((cd, i) => {
      const cw = (R.w - 36 - 12) / 2, ch = 74;
      const x = R.x + 18 + (i % 2) * (cw + 12), y = R.y + 300 + Math.floor(i / 2) * (ch + 10);
      D.panel(ctx, x, y, cw, ch, { fill: 'rgba(7,13,24,0.7)', stroke: D.withAlpha(cd.c, 0.25), r: 12 });
      D.text(ctx, cd.l, x + 12, y + 19, { size: 9.6, family: 'mono', weight: 600, color: cd.c, ls: 0.8 });
      D.text(ctx, cd.v, x + 12, y + 44, { size: 19, family: 'display', weight: 600, color: '#f5f8fd' });
      D.text(ctx, cd.s, x + cw - 12, y + ch - 12, { size: 9.2, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
    });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
