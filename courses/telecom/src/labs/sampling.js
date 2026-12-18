// Lab 03 — Örnekleme & PCM: Nyquist, aliasing, kuantizasyon, SQNR
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip, bindRange, bindToggle, setRO, fmtNum } from './common.js';

const PHI = 0.55;
const quantize = (x, bits) => {
  const L = Math.pow(2, bits);
  const step = 2 / (L - 1);
  const q = Math.round((x + 1) / step) * step - 1;
  return D.clamp(q, -1, 1);
};
const stepOf = (bits) => 2 / (Math.pow(2, bits) - 1);

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Örnekleme ve PCM laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-fm', 'Mesaj frekansı f_m', 0.5, 2.5, 0.05, 1.2, (v) => `${fmtNum(v, 2)} Hz`)}
      ${ctlSlider('r-fs', 'Örnekleme hızı f_s', 1, 10, 0.1, 6, (v) => `${fmtNum(v, 1)} Hz`)}
      ${ctlSlider('r-bits', 'Bit derinliği (n)', 2, 8, 1, 4, (v) => `${v} bit`)}
      ${ctlToggle('t-quant', 'Kuantizasyon', true, 'Kapatınca yalnız örnekleme etkisini görün')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-fs', l: 'Örnekleme' }, { id: 'ro-nyq', l: 'Nyquist sınırı 2f_m' }, { id: 'ro-state', l: 'Durum' }, { id: 'ro-q', l: 'Kuantizasyon' }, { id: 'ro-rate', l: 'Bit hızı' }, { id: 'ro-sqnr', l: 'SQNR (teorik)' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { fm: 1.2, fs: 6.0, bits: 4, quant: true };
  bindRange(root, 'r-fm', state, 'fm', (v) => `${fmtNum(v, 2)} Hz`);
  bindRange(root, 'r-fs', state, 'fs', (v) => `${fmtNum(v, 1)} Hz`);
  bindRange(root, 'r-bits', state, 'bits', (v) => `${v} bit`);
  bindToggle(root, 't-quant', state, 'quant');

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#6ee7a8', '#5ad7e8');
    const accent = '#6ee7a8', accent2 = '#5ad7e8', amber = '#fbbf24', red = '#ff7a6b', violet = '#a78bfa';
    const { fm, fs, bits, quant } = state;
    const twoFm = 2 * fm;
    const alias = fs < twoFm - 1e-9;
    const critical = Math.abs(fs - twoFm) <= 0.051;
    const kShift = Math.max(1, Math.round(fm / fs));
    const fAlias = alias ? fm - kShift * fs : 0;
    const L = Math.pow(2, bits);
    const delta = stepOf(bits);
    const sqnr = 6.02 * bits + 1.76;
    const bitrate = fs * bits;
    const xfn = (tt) => Math.sin(D.TAU * fm * tt + PHI);
    const aliasFn = (tt) => Math.sin(D.TAU * fAlias * tt + PHI);
    const yOf = (v) => (quant ? quantize(v, bits) : v);

    ro('ro-fs', `${fmtNum(fs, 1)} Hz`);
    ro('ro-nyq', `${fmtNum(twoFm, 2)} Hz`);
    ro('ro-state', alias ? '⚠ ALIASING' : critical ? 'Kritik sınır' : 'Nyquist ✓');
    ro('ro-q', quant ? `${bits} bit · ${L} seviye` : 'Kapalı (ideal)');
    ro('ro-rate', `${fmtNum(bitrate, 1)} bit/s`);
    ro('ro-sqnr', `${fmtNum(sqnr, 1)} dB`);

    // ---------- Ana panel ----------
    const P = { x: 26, y: 20, w: 900, h: 356 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'ZAMAN ALANI — x(t), örnekler ve tutulan çıkış', P.x + 18, P.y + 26, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.4 });
    D.tag(ctx, P.x + P.w - 18, P.y + 26, alias ? '⚠ Nyquist ihlali: aliasing' : critical ? 'Kritik sınır: f_s = 2f_m' : 'Nyquist koşulu sağlanıyor', {
      color: alias ? '#ffaaa0' : critical ? amber : accent, bg: alias ? 'rgba(255,122,107,0.12)' : critical ? 'rgba(251,191,36,0.1)' : 'rgba(110,231,168,0.1)',
      border: alias ? 'rgba(255,122,107,0.35)' : critical ? 'rgba(251,191,36,0.3)' : 'rgba(110,231,168,0.28)', size: 11.5, align: 'right', upper: true, ls: 0.5,
    });
    const x0 = P.x + 34, x1 = P.x + P.w - 30, pw = x1 - x0, yc = P.y + 186, amp = 112;
    // Izgara
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) { const xx = x0 + (pw * i) / 10; ctx.beginPath(); ctx.moveTo(xx, P.y + 46); ctx.lineTo(xx, yc + amp + 26); ctx.stroke(); }
    for (let j = -2; j <= 2; j++) { const yy = yc - (amp * 1.02 * j) / 2; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, x0, yc, x1, yc, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
    const tx = (tt) => x0 + tt * pw, vy = (v) => yc - v * amp;

    // Giriş sinyali ve (varsa) alias hayaleti (amp negatif: +1 yukarı, vy ile uyumlu)
    D.plot(ctx, (u) => xfn(u), { x: x0, y: yc, w: pw, amp: -amp, color: accent2, lw: 2.5, samples: 360, glow: 10, alpha: alias ? 0.85 : 1 });
    if (alias) {
      D.plot(ctx, (u) => aliasFn(u), { x: x0, y: yc, w: pw, amp: -amp, color: red, lw: 2.4, samples: 360, dash: [8, 6], glow: 8, alpha: 0.95 });
    }

    // Örnekler ve tutulan (ZOH) çıkış
    const samples = [];
    const Ns = Math.floor(fs * 1.0001);
    for (let k = 0; k <= Ns; k++) { const ts = k / fs; const v = xfn(ts); samples.push({ ts, v, q: yOf(v) }); }
    // ZOH basamakları
    ctx.save();
    ctx.strokeStyle = quant ? accent : amber; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.shadowColor = quant ? accent : amber; ctx.shadowBlur = 8;
    ctx.beginPath();
    let started = false;
    for (let k = 0; k < samples.length; k++) {
      const s = samples[k];
      const tEnd = k + 1 < samples.length ? samples[k + 1].ts : 1;
      const xx0 = tx(s.ts), xx1 = tx(Math.min(1, tEnd)), yy = vy(s.q);
      if (!started) { ctx.moveTo(xx0, yy); started = true; } else { ctx.lineTo(xx0, yy); }
      ctx.lineTo(xx1, yy);
      if (yy !== vy(samples[k + 1]?.q ?? s.q) && k + 1 < samples.length) { /* dikey geçiş sonraki adımda çizilir */ }
    }
    ctx.stroke(); ctx.restore();
    // Örnek direkleri + noktalar
    samples.forEach((s) => {
      const sx = tx(s.ts);
      if (sx > x1 + 1) return;
      D.line(ctx, sx, yc, sx, vy(s.q), { color: 'rgba(251,191,36,0.32)', lw: 1.2 });
      D.circle(ctx, sx, vy(s.v), 4.8, { fill: '#0a1220', stroke: amber, lw: 2.0 });
      D.circle(ctx, sx, vy(s.q), 2.8, { fill: amber });
    });
    // Efsane
    const ly = P.y + P.h - 15, lx = P.x + 20;
    const leg = [['giriş x(t)', accent2, false], ['tutulan çıkış (ZOH)', quant ? accent : amber, false], ['örnekler', amber, true]];
    let lxx = lx;
    leg.forEach(([lab, col, dot]) => {
      if (dot) D.circle(ctx, lxx + 7, ly, 4.2, { fill: '#0a1220', stroke: col, lw: 2 }); else D.line(ctx, lxx, ly, lxx + 18, ly, { color: col, lw: 2.5 });
      const w = D.text(ctx, lab, lxx + 24, ly + 1, { size: 11.5, family: 'mono', color: 'rgba(212,226,246,0.6)', baseline: 'middle' });
      lxx += 24 + w + 22;
    });
    if (alias) {
      D.line(ctx, lxx, ly, lxx + 18, ly, { color: red, lw: 2.2, dash: [5, 4] });
      D.text(ctx, `alias: ${fmtNum(Math.abs(fAlias), 2)} Hz`, lxx + 24, ly + 1, { size: 11.5, family: 'mono', weight: 600, color: red, baseline: 'middle' });
    } else {
      D.text(ctx, `f_s = ${fmtNum(fs, 1)} Hz ≥ 2f_m = ${fmtNum(twoFm, 2)} Hz`, x1, ly + 1, { size: 11.5, family: 'mono', color: 'rgba(212,226,246,0.67)', align: 'right', baseline: 'middle' });
    }
    // Alias uyarı kutusu (sol üstte kompakt, dalga merkezini kapatmaz)
    if (alias) {
      const bx = P.x + 18, by = P.y + 42;
      D.panel(ctx, bx, by, 266, 62, { fill: 'rgba(24,8,10,0.9)', stroke: 'rgba(255,122,107,0.4)', r: 11 });
      D.text(ctx, `ALIASING · f_alias = ${fmtNum(Math.abs(fAlias), 2)} Hz`, bx + 12, by + 22, { size: 11, family: 'mono', weight: 600, color: red, ls: 0.4 });
      D.text(ctx, `|f_m − ${kShift}·f_s| · kesikli kırmızı dalga`, bx + 12, by + 44, { size: 11.2, family: 'body', color: 'rgba(255,214,208,0.76)' });
    }

    // ---------- Sağ panel: kuantizasyon transferi + hata ----------
    const Q = { x: 940, y: 20, w: 314, h: 356 };
    D.panel(ctx, Q.x, Q.y, Q.w, Q.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'KUANTİZASYON TRANSFERİ', Q.x + 16, Q.y + 24, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.3 });
    D.text(ctx, quant ? `${L} seviye · Δ = ${fmtNum(delta, 3)}` : 'Kapalı — e(t) = 0', Q.x + 16, Q.y + 42, { size: 11.2, family: 'mono', color: 'rgba(214,229,248,0.62)' });
    const sq = 166, qx = Q.x + (Q.w - sq) / 2, qy = Q.y + 74;
    // kutu & eksenler
    D.panel(ctx, qx - 20, qy - 16, sq + 40, sq + 42, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(qx + (sq * i) / 4, qy); ctx.lineTo(qx + (sq * i) / 4, qy + sq); ctx.stroke(); ctx.beginPath(); ctx.moveTo(qx, qy + (sq * i) / 4); ctx.lineTo(qx + sq, qy + (sq * i) / 4); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, qx, qy + sq, qx + sq + 8, qy + sq, { color: 'rgba(255,255,255,0.3)', lw: 1.3 });
    D.line(ctx, qx, qy + sq, qx, qy - 6, { color: 'rgba(255,255,255,0.3)', lw: 1.3 });
    D.text(ctx, 'giriş x', qx + sq, qy + sq + 18, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right' });
    D.text(ctx, 'çıkış q(x)', qx + 6, qy - 4, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.52)' });
    const mx = (v) => qx + ((v + 1) / 2) * sq, my = (v) => qy + sq - ((v + 1) / 2) * sq;
    D.line(ctx, mx(-1), my(-1), mx(1), my(1), { color: 'rgba(255,255,255,0.22)', lw: 1.4, dash: [4, 4] });
    // Basamak eğrisi
    ctx.save(); ctx.strokeStyle = quant ? accent : amber; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.shadowColor = quant ? accent : amber; ctx.shadowBlur = 8;
    if (quant) {
      const levels = Math.min(L, 128);
      const stp = 2 / (L - 1);
      ctx.beginPath(); let first = true;
      for (let i = 0; i < L; i++) {
        const lv = -1 + i * stp;
        const lo = lv - stp / 2, hi = lv + stp / 2;
        const a = mx(D.clamp(lo, -1, 1)), b = mx(D.clamp(hi, -1, 1)), yy = my(lv);
        if (first) { ctx.moveTo(a, yy); first = false; } else { ctx.lineTo(a, yy); }
        ctx.lineTo(b, yy);
        if (i < L - 1) ctx.lineTo(b, my(-1 + (i + 1) * stp));
      }
      ctx.stroke();
    } else { ctx.beginPath(); ctx.moveTo(mx(-1), my(-1)); ctx.lineTo(mx(1), my(1)); ctx.stroke(); }
    ctx.restore();
    // Anlık çalışma noktası (x(t) geziniyor)
    const xNow = xfn(t * 0.16 + 0.13);
    const qNow = yOf(xNow);
    const pDot = (fx, fy, text, col, align = 'left') => { D.glowDot(ctx, mx(fx), my(fy), 4.2, col, 14, 1); D.text(ctx, text, mx(fx) + (align === 'left' ? 10 : -10), my(fy) - 9, { size: 10.5, family: 'mono', weight: 600, color: col, align }); };
    D.line(ctx, mx(xNow), my(xNow), mx(xNow), my(qNow), { color: 'rgba(251,191,36,0.75)', lw: 1.5, dash: [3, 3] });
    D.circle(ctx, mx(xNow), my(xNow), 4, { fill: amber });
    pDot(xNow, qNow, 'q(x)', '#eaf3ff', xNow < -0.25 ? 'left' : 'right');
    // Hata şeridi (sabit tam ölçek ±0,25 üzerinde çizilir → n arttıkça hata gözle görülür biçimde küçülür!)
    D.text(ctx, 'hata e(t) = q(x) − x', Q.x + 20, Q.y + 286, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.1 });
    const ex0 = Q.x + 26, ex1 = Q.x + Q.w - 26, eyc = Q.y + 320, ew = ex1 - ex0, eAmp = 18;
    const errScale = 0.34; // 2 bit (Δ/2 = 0.333) tam genliği doldurur; 8 bit neredeyse düz çizgi olur!
    const boundY = eAmp * D.clamp((delta / 2) / errScale, 0.04, 1);
    D.line(ctx, ex0, eyc, ex1, eyc, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    if (quant) {
      D.line(ctx, ex0, eyc - boundY, ex1, eyc - boundY, { color: 'rgba(167,139,250,0.34)', lw: 1, dash: [3, 4] });
      D.line(ctx, ex0, eyc + boundY, ex1, eyc + boundY, { color: 'rgba(167,139,250,0.34)', lw: 1, dash: [3, 4] });
    }
    D.plot(ctx, (u) => quant ? D.clamp((quantize(xfn(u), bits) - xfn(u)) / errScale, -1, 1) : 0, { x: ex0, y: eyc, w: ew, amp: -eAmp, color: violet, lw: 2.1, samples: 360, glow: 6 });
    D.text(ctx, quant ? `hata sınırı ±Δ/2 = ±${fmtNum(delta / 2, 3)}` : 'kuantizasyon kapalı: yalnızca örnekleme hatası', ex1, Q.y + Q.h - 6, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right' });

    // ---------- Alt panel: spektrum kopyaları + formül ----------
    const B = { x: 26, y: 388, w: 1228, h: 116 };
    D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'SPEKTRUM KOPYALARI', B.x + 18, B.y + 22, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.4 });
    D.paragraph(ctx, 'Örnekleme, spektrumu f_s’nin katları etrafında kopyalar. Kopyalar çakışırsa yüksek frekanslar düşük frekans gibi görünür.', B.x + 18, B.y + 42, 594, { size: 12, color: 'rgba(212,226,246,0.64)', lh: 1.36, maxLines: 2 });
    D.text(ctx, `SQNR ≈ 6,02·n + 1,76 dB = ${fmtNum(sqnr, 1)} dB`, B.x + 18, B.y + 88, { size: 18.5, family: 'mono', weight: 600, color: '#f3f8fd' });
    D.text(ctx, `${bits} bit → ${L} seviye · ${fmtNum(fs, 1)} Hz × ${bits} bit = ${fmtNum(bitrate, 1)} bit/s`, B.x + 18, B.y + 106, { size: 11, family: 'mono', color: 'rgba(212,226,246,0.54)' });

    // Kopya diyagramı (dinamik ölçekli, panel içine klipli, ±f_s/2 etiketleri üstte çakışmasız)
    const sx0 = B.x + 638, sx1 = B.x + B.w - 22, sw = sx1 - sx0, sBase = B.y + B.h - 22, sTop = B.y + 48;
    const fMax = Math.max(4.5, fs * 2.15);
    const fx = (f) => sx0 + ((f + fMax) / (2 * fMax)) * sw;
    D.line(ctx, sx0, sBase, sx1, sBase, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, fx(0), sBase, fx(0), sTop, { color: 'rgba(255,255,255,0.10)', lw: 1 });
    D.line(ctx, fx(fs / 2), sBase, fx(fs / 2), sTop, { color: 'rgba(251,191,36,0.48)', lw: 1.2, dash: [4, 4] });
    D.line(ctx, fx(-fs / 2), sBase, fx(-fs / 2), sTop, { color: 'rgba(251,191,36,0.48)', lw: 1.2, dash: [4, 4] });
    ctx.save(); ctx.beginPath(); ctx.rect(sx0, sTop, sw, sBase - sTop); ctx.clip();
    // Çakışma bölgeleri
    if (alias) {
      for (let k = -6; k <= 6; k++) {
        const c1 = k * fs, c2 = (k + 1) * fs;
        const a = c2 - fm, b = c1 + fm;
        if (a < b && a < fMax && b > -fMax) {
          const ax = fx(Math.max(-fMax, a)), bx = fx(Math.min(fMax, b));
          if (bx > sx0 && ax < sx1) { ctx.fillStyle = 'rgba(255,122,107,0.22)'; ctx.fillRect(Math.max(sx0, ax), sTop, Math.max(0, Math.min(sx1, bx) - Math.max(sx0, ax)), sBase - sTop); }
        }
      }
    }
    // Üçgen kopyalar
    for (let k = -8; k <= 8; k++) {
      const c = k * fs;
      const a = c - fm, b = c + fm;
      if (b < -fMax - 0.5 || a > fMax + 0.5) continue;
      const pa = fx(a), pb = fx(b), pc = fx(c);
      if (pb < sx0 - 4 || pa > sx1 + 4) continue;
      const isBase = k === 0;
      ctx.save();
      ctx.beginPath(); ctx.moveTo(pa, sBase); ctx.lineTo(pc, sTop + (isBase ? 4 : 10)); ctx.lineTo(pb, sBase); ctx.closePath();
      ctx.fillStyle = isBase ? 'rgba(110,231,168,0.28)' : (alias ? 'rgba(90,215,232,0.18)' : 'rgba(90,215,232,0.2)');
      ctx.fill();
      ctx.strokeStyle = isBase ? accent : (alias ? 'rgba(255,122,107,0.72)' : 'rgba(90,215,232,0.7)'); ctx.lineWidth = isBase ? 2 : 1.5;
      ctx.stroke(); ctx.restore();
    }
    ctx.restore();
    D.text(ctx, '0', fx(0), sBase + 14, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'center' });
    D.text(ctx, 'f_s/2', fx(fs / 2), sTop - 5, { size: 9.8, family: 'mono', weight: 600, color: amber, align: 'center' });
    D.text(ctx, '−f_s/2', fx(-fs / 2), sTop - 5, { size: 9.8, family: 'mono', weight: 600, color: amber, align: 'center' });
    D.text(ctx, 'f_s', fx(fs), sBase + 14, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'center' });
    D.text(ctx, '−f_s', fx(-fs), sBase + 14, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'center' });
    D.text(ctx, alias ? 'kopyalar çakışıyor → alias' : 'kopyalar ayrık → kayıpsız geri kazanım', sx1, B.y + 22, { size: 11.2, family: 'mono', weight: 600, color: alias ? red : accent, align: 'right' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
