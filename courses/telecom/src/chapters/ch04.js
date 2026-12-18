// Bölüm 04 — Dijitalleşme (4 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', VI = '#a78bfa', AM = '#fbbf24', RED = '#ff7a6b', CO = '#ff9d5c';
const CH24 = ['#6ee7a8', '#5ad7e8', '#7dd3fc', '#a78bfa', '#fbbf24', '#ff8a4c', '#ff6ac1', '#9be7c4', '#ffb454', '#62b6ff', '#c4b1ff', '#4ade80'];

// ---------- Sahne 1: Örnekleme & Nyquist ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Örnekleme & Nyquist', 'Sinyali eşit aralıklarla oku. f_s > 2f_m ise kayıpsız; değilse yüksek frekanslar sahte bir hayalete katlanır.');
  const fm = 1.6, nyq = 2 * fm;
  const drop = ease.inOutCubic(prog(u, 0.5, 0.64));
  const fs = lerp(7.2, 2.4, drop);
  const alias = fs < nyq - 0.02;
  const kShift = Math.max(1, Math.round(fm / fs));
  const fA = fm - kShift * fs;
  const phi = 0.55 + t * 0.42;
  const xfn = (tt) => Math.sin(TAU * fm * tt + phi);

  const L = { x: 44, y: 214, w: 980, h: 350 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ZAMAN ALANI — ÖRNEKLER VE HAYALET', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.15 });
  D.tag(ctx, L.x + L.w - 22, L.y + 30, alias ? '⚠ ALIASING: f_s < 2f_m' : '✓ Nyquist koşulu: f_s > 2f_m', { color: alias ? '#ffc1ba' : '#bff7d6', bg: alias ? 'rgba(255,122,107,0.12)' : 'rgba(110,231,168,0.1)', border: withAlpha(alias ? RED : a, 0.35), size: 12, align: 'right', upper: false, ls: 0.2 });
  const x0 = L.x + 44, x1 = L.x + L.w - 34, w = x1 - x0, yc = L.y + 188, amp = 96;
  D.line(ctx, x0, yc, x1, yc, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let i = 1; i < 10; i++) { const xx = x0 + (w * i) / 10; ctx.beginPath(); ctx.moveTo(xx, L.y + 54); ctx.lineTo(xx, yc + amp + 20); ctx.stroke(); }
  ctx.restore();
  // giriş sinyali (amp negatif: +sin yukarı → örnek noktalarıyla birebir çakışır!)
  D.plot(ctx, xfn, { x: x0, y: yc, w, amp: -amp, color: b, lw: 2.8, samples: 340, glow: 10 });
  // alias hayalet (örnek noktalarının tamamından tam geçer!)
  if (alias) {
    D.plot(ctx, (tt) => Math.sin(TAU * fA * tt + phi), { x: x0, y: yc, w, amp: -amp, color: RED, lw: 2.6, dash: [9, 7], samples: 320, glow: 10, alpha: 0.95 });
  }
  // örnekler
  const Ns = Math.floor(fs);
  for (let k = 0; k <= Ns; k++) {
    const tk = k / fs; if (tk > 1) break;
    const v = xfn(tk), sx = x0 + tk * w, sy = yc - v * amp;
    D.line(ctx, sx, yc, sx, sy, { color: withAlpha(AM, 0.45), lw: 1.4 });
    D.circle(ctx, sx, sy, 7.5, { fill: '#0a1322', stroke: AM, lw: 2.6 });
    D.glowDot(ctx, sx, sy, 3, AM, 8, 1);
  }
  // efsane
  const ly = L.y + L.h - 18;
  D.line(ctx, L.x + 24, ly, L.x + 44, ly, { color: b, lw: 2.8 }); D.text(ctx, 'giriş x(t)', L.x + 52, ly + 1, { size: 11.5, family: 'mono', color: 'rgba(214,228,247,0.66)', baseline: 'middle' });
  if (alias) { D.line(ctx, L.x + 148, ly, L.x + 168, ly, { color: RED, lw: 2.6, dash: [6, 5] }); D.text(ctx, `alias hayaleti ≈ ${fmt(Math.abs(fA), 2)} Hz`, L.x + 176, ly + 1, { size: 11.5, family: 'mono', weight: 600, color: '#ffb5ad', baseline: 'middle' }); }
  D.circle(ctx, L.x + 436, ly, 5.5, { fill: '#0a1322', stroke: AM, lw: 2.4 }); D.text(ctx, 'örnekler  f_s = ' + fmt(fs, 1) + ' Hz', L.x + 448, ly + 1, { size: 11.5, family: 'mono', color: 'rgba(214,228,247,0.66)', baseline: 'middle' });
  // üst küçük bilgi
  D.tag(ctx, L.x + 22, L.y + 58, `f_m = ${fmt(fm, 1)} Hz  ·  2f_m = ${fmt(nyq, 1)} Hz`, { color: 'rgba(230,240,252,0.82)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.1)', size: 11.5, upper: false, ls: 0.2 });

  // Sağ: spektrum kopyaları
  const R = { x: 1044, y: 214, w: 508, h: 350 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'SPEKTRUM KOPYALARI — f_s’NİN KATLARI', R.x + 22, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const fx0 = R.x + 28, fx1 = R.x + R.w - 28, fy = R.y + 248, fw = fx1 - fx0, fMax = 10.5;
  const fx = (f) => fx0 + ((f + fMax) / (2 * fMax)) * fw;
  D.line(ctx, fx0, fy, fx1, fy, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  D.line(ctx, fx(0), R.y + 56, fx(0), fy + 8, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  // Nyquist sınırları (±f_s/2 etiketleri üstte — sayısal eksenle çakışmaz)
  D.line(ctx, fx(fs / 2), R.y + 62, fx(fs / 2), fy, { color: withAlpha(AM, 0.55), lw: 1.4, dash: [4, 5] });
  D.line(ctx, fx(-fs / 2), R.y + 62, fx(-fs / 2), fy, { color: withAlpha(AM, 0.55), lw: 1.4, dash: [4, 5] });
  D.text(ctx, '+f_s/2', fx(fs / 2), R.y + 56, { size: 10.2, family: 'mono', weight: 600, color: AM, align: 'center' });
  D.text(ctx, '−f_s/2', fx(-fs / 2), R.y + 56, { size: 10.2, family: 'mono', weight: 600, color: AM, align: 'center' });
  // spektrum bölgesi kırpılmış (üçgenler panel dışına taşmaz!)
  ctx.save(); ctx.beginPath(); ctx.rect(fx0, R.y + 60, fw, fy - R.y - 58); ctx.clip();
  // çakışma bölgeleri
  if (alias) {
    for (let k = -5; k <= 5; k++) {
      const a1 = (k + 1) * fs - fm, b1 = k * fs + fm;
      if (a1 < b1) {
        const xa = Math.max(fx0, fx(Math.max(-fMax, a1))), xb = Math.min(fx1, fx(Math.min(fMax, b1)));
        if (xb > xa) { ctx.fillStyle = 'rgba(255,122,107,0.2)'; ctx.fillRect(xa, R.y + 62, xb - xa, fy - R.y - 62); }
      }
    }
  }
  // kopya üçgenleri
  for (let k = -6; k <= 6; k++) {
    const c = k * fs, a1 = c - fm, b1 = c + fm;
    if (b1 < -fMax || a1 > fMax) continue;
    const pa = fx(a1), pb = fx(b1), pc = fx(c);
    const topY = R.y + 92 + (k === 0 ? 0 : 8);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(pa, fy); ctx.lineTo(pc, topY); ctx.lineTo(pb, fy); ctx.closePath();
    ctx.fillStyle = k === 0 ? 'rgba(110,231,168,0.26)' : (alias ? 'rgba(255,122,107,0.22)' : 'rgba(90,215,232,0.2)'); ctx.fill();
    ctx.strokeStyle = k === 0 ? a : (alias ? withAlpha(RED, 0.8) : withAlpha(b, 0.8)); ctx.lineWidth = k === 0 ? 2.2 : 1.7; ctx.stroke(); ctx.restore();
  }
  ctx.restore();
  [-10, -5, 0, 5, 10].forEach((f) => D.text(ctx, `${f}`, fx(f), fy + 20, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'center' }));
  D.text(ctx, 'frekans (Hz)', fx1, fy + 40, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right' });
  D.text(ctx, alias ? 'Kopyalar üst üste biniyor: ayırmak imkânsız.' : 'Kopyalar ayrık: alçak geçiren filtre orijinali seçer.', R.x + R.w / 2, R.y + R.h - 22, { size: 12.5, family: 'body', weight: 600, color: alias ? '#ffb5ad' : 'rgba(190,245,215,0.86)', align: 'center' });

  // Alt bilgi kartları
  const cards = [
    ['NYQUIST KOŞULU', 'f_s > 2·f_m', alias ? `Şu an: ${fmt(fs, 1)} Hz < ${fmt(nyq, 1)} Hz → ihlal` : `Şu an: ${fmt(fs, 1)} Hz > ${fmt(nyq, 1)} Hz → güvenli`, alias ? RED : a],
    ['TELEFON SESİ', '8 000 örnek/s', 'f_m = 3 400 Hz · 2f_m = 6 800 Hz → 4 000 Hz’e kadar yer var', b],
    ['ANTI-ALIASING FİLTRE', 'Örneklemeden ÖNCE', 'Bant dışı yüksek frekansları analog alçak geçiren filtreyle kes', VI],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 44 + i * 508, y = 584, w = 492, h = 164;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    D.roundRect(ctx, x + 18, y + 20, 4, 36, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, k, x + 34, y + 30, { size: 10.5, family: 'mono', weight: 600, color: c, ls: 1.1 });
    D.text(ctx, v, x + 34, y + 62, { size: 24, family: 'display', weight: 600, color: '#f4f8fd', ls: -0.3 });
    D.paragraph(ctx, s, x + 34, y + 94, w - 68, { size: 13, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.5, maxLines: 2 });
  });
}

// ---------- Sahne 2: Kuantizasyon ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kuantizasyon: Basamakların Bedeli', 'Genlik sonlu sayıda basamağa yuvarlanır. n bit → 2ⁿ seviye; her ek bit yaklaşık 6 dB daha az gürültü.');
  const bits = Math.round(lerp(2, 8, ease.inOutCubic(prog(u, 0.08, 0.76))));
  const L = 1 << bits, delta = 2 / (L - 1), sqnr = 6.02 * bits + 1.76;
  const xfn = (tt) => Math.sin(TAU * 1.15 * tt + 0.45 + t * 0.35) * 0.92;
  const qfn = (v) => clamp(Math.round((v + 1) / delta) * delta - 1, -1, 1);

  const P = { x: 44, y: 214, w: 1020, h: 350 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'SÜREKLİ SİNYAL → BASAMAKLI SİNYAL', P.x + 22, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.15 });
  D.tag(ctx, P.x + P.w - 22, P.y + 30, `${bits} bit · ${L} seviye · Δ = ${fmt(delta, 3)}`, { color: a, bg: 'rgba(110,231,168,0.1)', border: 'rgba(110,231,168,0.3)', size: 12, align: 'right', upper: false, ls: 0.2 });
  const x0 = P.x + 48, x1 = P.x + P.w - 34, w = x1 - x0, yc = P.y + 148, amp = 78;
  // basamak yatay çizgileri (çok değilse)
  if (L <= 32) for (let i = 0; i < L; i++) { const lv = -1 + i * delta; const yy = yc - lv * amp; D.line(ctx, x0, yy, x1, yy, { color: 'rgba(255,255,255,0.045)', lw: 1 }); }
  D.line(ctx, x0, yc, x1, yc, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.plot(ctx, xfn, { x: x0, y: yc, w, amp: -amp, color: AM, lw: 2.8, samples: 340, glow: 10 });
  // kuantize basamak (sürekli x(t) ile aynı faz ve yönde!)
  const Nq = 64, dx = w / Nq;
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = a; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i < Nq; i++) {
    const tt = (i + 0.5) / Nq, q = qfn(xfn(tt));
    const xx = x0 + i * dx, yy = yc - q * amp;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    ctx.lineTo(xx + dx, yy);
  }
  ctx.stroke(); ctx.restore();
  // efsane
  D.line(ctx, P.x + 24, P.y + P.h - 16, P.x + 44, P.y + P.h - 16, { color: AM, lw: 2.8 });
  D.text(ctx, 'sürekli x(t)', P.x + 52, P.y + P.h - 15, { size: 11.5, family: 'mono', color: 'rgba(214,228,247,0.66)', baseline: 'middle' });
  D.line(ctx, P.x + 166, P.y + P.h - 16, P.x + 186, P.y + P.h - 16, { color: a, lw: 2.8 });
  D.text(ctx, 'kuantize q(x) — merdiven', P.x + 194, P.y + P.h - 15, { size: 11.5, family: 'mono', color: 'rgba(214,228,247,0.66)', baseline: 'middle' });
  // hata şeridi (sürekli dalgayla yatayda birebir hizalı, ±Δ/2 sınırları içinde!)
  const ex0 = x0, ex1 = x1, eyc = P.y + P.h - 56, eAmp = 24;
  D.text(ctx, 'hata / Δ', ex0, eyc - eAmp * 0.5 - 7, { size: 10.2, family: 'mono', weight: 600, color: VI });
  D.line(ctx, ex0, eyc - eAmp * 0.5, ex1, eyc - eAmp * 0.5, { color: withAlpha(VI, 0.38), lw: 1.2, dash: [4, 5] });
  D.line(ctx, ex0, eyc + eAmp * 0.5, ex1, eyc + eAmp * 0.5, { color: withAlpha(VI, 0.38), lw: 1.2, dash: [4, 5] });
  D.line(ctx, ex0, eyc, ex1, eyc, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  D.plot(ctx, (uu) => clamp((qfn(xfn(uu)) - xfn(uu)) / delta, -0.5, 0.5), { x: ex0, y: eyc, w: ex1 - ex0, amp: -eAmp, color: VI, lw: 1.9, samples: 420 });
  D.text(ctx, 'sınır ±Δ/2', ex1, eyc - eAmp * 0.5 - 7, { size: 10.2, family: 'mono', color: withAlpha(VI, 0.78), align: 'right' });

  // Sağ: SQNR
  const R = { x: 1084, y: 214, w: 468, h: 350 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'SİNYAL-KUANTİZASYON GÜRÜLTÜ ORANI', R.x + 22, R.y + 30, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 1.0 });
  D.text(ctx, 'SQNR ≈ 6,02·n + 1,76 dB', R.x + 22, R.y + 60, { size: 18, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, `${fmt(sqnr, 1)} dB`, R.x + 22, R.y + 122, { size: 54, family: 'display', weight: 600, color: a, ls: -1.5 });
  D.text(ctx, `n = ${bits} bit`, R.x + R.w - 22, R.y + 118, { size: 15, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
  // metre 0..150 dB
  const mx = R.x + 24, mw = R.w - 48, my = R.y + 158, mh = 16;
  D.roundRect(ctx, mx, my, mw, mh, 8); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  const fillW = clamp(sqnr / 150, 0, 1) * mw;
  const mg = ctx.createLinearGradient(mx, 0, mx + mw, 0); mg.addColorStop(0, VI); mg.addColorStop(0.45, b); mg.addColorStop(0.75, a); mg.addColorStop(1, AM);
  ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 12; D.roundRect(ctx, mx, my, Math.max(6, fillW), mh, 8); ctx.fillStyle = mg; ctx.fill(); ctx.restore();
  [[8, 49.9, '8 bit'], [16, 98.1, '16 bit'], [24, 146.3, '24 bit']].forEach(([bb, db, lab]) => {
    const xx = mx + (db / 150) * mw;
    D.line(ctx, xx, my - 5, xx, my + mh + 5, { color: 'rgba(255,255,255,0.42)', lw: 1.3, dash: [3, 3] });
    D.text(ctx, `${lab} · ${fmt(db, 0)} dB`, bb === 24 ? mx + mw : xx, my + mh + 22, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(216,232,250,0.66)', align: bb === 24 ? 'right' : 'center' });
  });
  D.circle(ctx, mx + fillW, my + mh / 2, 7.5, { fill: '#fff', stroke: a, lw: 2.6 });
  // seviye ızgarası
  const lvls = [['2 bit', '4'], ['4 bit', '16'], ['8 bit', '256'], ['16 bit', '65 536']];
  D.text(ctx, 'SEVİYE SAYISI 2ⁿ', R.x + 24, R.y + 238, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.5)', ls: 0.8 });
  lvls.forEach(([k, v], i) => {
    const x = R.x + 24 + i * 106, y = R.y + 250, w = 98, h = 64;
    const isCur = (bits === 2 && i === 0) || (bits === 4 && i === 1) || (bits === 8 && i === 2);
    D.panel(ctx, x, y, w, h, { fill: isCur ? withAlpha(a, 0.1) : 'rgba(255,255,255,0.03)', stroke: isCur ? withAlpha(a, 0.4) : 'rgba(255,255,255,0.07)', r: 11 });
    D.text(ctx, k, x + 11, y + 22, { size: 10.5, family: 'mono', weight: 600, color: isCur ? a : 'rgba(212,226,246,0.56)' });
    D.text(ctx, v, x + 11, y + 47, { size: 16.5, family: 'display', weight: 600, color: '#f3f8fd' });
  });
  D.text(ctx, '+1 bit → +6,02 dB SQNR', R.x + 24, R.y + 336, { size: 12, family: 'mono', weight: 600, color: a });

  // Alt: 3 bilgi kartı
  const cards = [
    ['HER EK BİT', '+6,02 dB', 'Dinamik aralık iki katına (×2) çıkar; 8 bit ≈ 50 dB, 16 bit ≈ 98 dB konuşma/müzik için rahat.', a],
    ['BASAMAK BOYUTU', 'Δ = 2 / (2ⁿ − 1)', 'Hata en fazla ±Δ/2 olur. Kuantizasyon gürültüsü hemen hemen beyaz ve sinyalden bağımsızdır.', VI],
    ['GERİ DÖNÜŞÜ YOK', 'Kuantizasyon = kayıplı', 'Basamağa yuvarlanan bilgi geri gelmez. Çözüm: daha çok bit veya daha akıllı kuantizasyon (companding).', AM],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 44 + i * 508, y = 584, w = 492, h = 164;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    D.text(ctx, k, x + 22, y + 30, { size: 10.5, family: 'mono', weight: 600, color: c, ls: 1.05 });
    D.text(ctx, v, x + 22, y + 64, { size: 24, family: 'display', weight: 600, color: '#f4f8fd', ls: -0.3 });
    D.paragraph(ctx, s, x + 22, y + 94, w - 44, { size: 13, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.5, maxLines: 2 });
  });
}

// ---------- Sahne 3: PCM & Companding ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('PCM & Companding', 'Örnekle, kuantize et, koda yaz: 8 kHz × 8 bit = 64 kbit/s. Companding küçük seslere daha çok basamak ayırır.');
  const xf = (tt) => Math.sin(TAU * 1.2 * tt + 0.3) * (0.4 + 0.5 * Math.sin(TAU * 0.25 * tt + 1.2) ** 2);
  // Üst: PCM hattı
  const P = { x: 44, y: 214, w: 1512, h: 286 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'PCM HATTI — SÜREKLİ SES → 8 BİTLİK KELİMELER → SERİ BİT AKIŞI', P.x + 22, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const stages = [{ x: 74, w: 300, l: '1 · ANALOG SES', s: '300–3400 Hz' }, { x: 416, w: 320, l: '2 · ÖRNEKLE & TUT', s: '8 000 örnek/s' }, { x: 778, w: 340, l: '3 · KUANTİZE & KODLA', s: '8 bit = 256 seviye' }, { x: 1160, w: 360, l: '4 · SERİ PCM AKIŞI', s: '64 kbit/s' }];
  stages.forEach((st, i) => {
    const isLast = i === stages.length - 1;
    D.panel(ctx, st.x, P.y + 52, st.w, 208, { fill: isLast ? D.mix('#081019', CY, 0.07) : 'rgba(8,13,24,0.6)', stroke: isLast ? withAlpha(CY, 0.36) : 'rgba(255,255,255,0.075)', r: 16 });
    D.text(ctx, st.l, st.x + 16, P.y + 78, { size: 10.5, family: 'mono', weight: 600, color: isLast ? CY : a, ls: 0.9 });
    D.text(ctx, st.s, st.x + 16, P.y + 98, { size: 12, family: 'body', color: 'rgba(212,226,246,0.58)' });
    if (i < stages.length - 1) {
      const ax = st.x + st.w + 4, bx2 = stages[i + 1].x - 4;
      D.arrow(ctx, ax, P.y + 156, bx2, P.y + 156, { color: 'rgba(255,255,255,0.4)', lw: 2.2, head: 8 });
      D.glowDot(ctx, lerp(ax, bx2, mod(t * 0.8 + i * 0.3, 1)), P.y + 156, 3.4, a, 10, 0.9);
    }
  });
  // 1 analog dalga (amp negatif → +x(t) yukarı, adım 2 ile aynı yön)
  D.line(ctx, 94, P.y + 170, 354, P.y + 170, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.plot(ctx, xf, { x: 94, y: P.y + 166, w: 260, amp: -40, color: AM, lw: 2.8, samples: 160, glow: 8 });
  D.text(ctx, 'x(t)', 94, P.y + 126, { size: 12, family: 'mono', weight: 600, color: AM });
  // 2 örnekler (24 örnek) — sarı noktalar kesikli eğrinin tam üzerinde
  const sxp = 436, swp = 280, syc = P.y + 164;
  D.line(ctx, sxp, syc, sxp + swp, syc, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.plot(ctx, xf, { x: sxp, y: syc, w: swp, amp: -36, color: withAlpha(b, 0.45), lw: 1.6, samples: 140, dash: [4, 5] });
  for (let k = 0; k < 24; k++) {
    const tt = k / 24, v = xf(tt), px = sxp + tt * swp, py = syc - v * 36;
    D.line(ctx, px, syc, px, py, { color: withAlpha(AM, 0.35), lw: 1.2 }); D.circle(ctx, px, py, 3.2, { fill: AM });
  }
  D.text(ctx, '24 örnek / 3 ms (temsilî)', sxp + swp, P.y + 232, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right' });
  // 3 kod tablosu: örnek değerler → 8 bit
  const codeY = P.y + 120;
  for (let r = 0; r < 3; r++) {
    const tt = r / 3 + 0.08, v = clamp(xf(tt), -1, 1);
    const q = Math.round((v + 1) / 2 * 255);
    const bin = q.toString(2).padStart(8, '0');
    const yy = codeY + r * 38;
    D.text(ctx, `x=${fmt(v, 2)}`, 792, yy + 16, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.6)' });
    let bx = 862;
    for (let bit = 0; bit < 8; bit++) {
      const on = bin[bit] === '1';
      D.roundRect(ctx, bx, yy, 17, 24, 4); ctx.fillStyle = on ? a : 'rgba(110,231,168,0.1)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, on ? 0 : 0.4); ctx.lineWidth = 1.2; ctx.stroke();
      D.text(ctx, bin[bit], bx + 8.5, yy + 13, { size: 12.5, family: 'mono', weight: 700, color: on ? '#07101a' : a, align: 'center', baseline: 'middle' });
      bx += 21.5;
    }
    D.text(ctx, `= ${q}`, 1052, yy + 16, { size: 10.6, family: 'mono', color: 'rgba(212,226,246,0.6)' });
  }
  // 4 seri bit akışı (akıcı kaydırma)
  const bits = Array.from({ length: 40 }, (_, i) => (i * 7 + Math.floor(i / 3) * 3 + (i % 5 === 0 ? 1 : 0)) % 3 !== 0 ? '1' : '0');
  const streamX = 1180, streamY = P.y + 128, cell = 30;
  const scrollShift = mod(t * 4, 1) * cell;
  ctx.save(); ctx.beginPath(); ctx.rect(streamX, streamY - 8, 320, 70); ctx.clip();
  for (let i = 0; i < 14; i++) {
    const idx = (i + Math.floor(t * 4)) % bits.length, bit = bits[idx];
    const xx = streamX + i * cell - scrollShift, on = bit === '1';
    D.roundRect(ctx, xx + 2, streamY, cell - 4, 40, 6); ctx.fillStyle = on ? withAlpha(CY, 0.28) : 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = withAlpha(CY, on ? 0.65 : 0.16); ctx.lineWidth = 1.4; ctx.stroke();
    D.text(ctx, bit, xx + cell / 2, streamY + 21, { size: 17, family: 'mono', weight: 700, color: on ? '#e9fbff' : 'rgba(206,228,248,0.45)', align: 'center', baseline: 'middle' });
  }
  ctx.restore();
  D.text(ctx, 'seri iletim — 8 bit = 1 örnek (bayt)', streamX + 160, P.y + 200, { size: 11, family: 'mono', color: 'rgba(206,228,248,0.6)', align: 'center' });
  D.text(ctx, '→ 64 000 bit/s', streamX + 160, P.y + 230, { size: 18, family: 'mono', weight: 600, color: CY, align: 'center' });

  // Alt sol: companding eğrisi
  const CL = { x: 44, y: 518, w: 900, h: 244 };
  D.panel(ctx, CL.x, CL.y, CL.w, CL.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'COMPANDING — KÜÇÜK SESLERE İNCE BASAMAK', CL.x + 20, CL.y + 28, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const gx = CL.x + 64, gyb = CL.y + CL.h - 46, gs = 140;
  D.roundRect(ctx, gx, gyb - gs, gs, gs, 8); ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.3; ctx.stroke();
  D.line(ctx, gx - 8, gyb, gx + gs + 8, gyb, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  D.line(ctx, gx, gyb, gx, gyb - gs - 8, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  D.line(ctx, gx, gyb - gs / 2, gx + gs, gyb - gs / 2, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.line(ctx, gx + gs / 2, gyb - gs, gx + gs / 2, gyb, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.line(ctx, gx, gyb, gx + gs, gyb - gs, { color: 'rgba(255,255,255,0.22)', lw: 1.4, dash: [4, 5] });
  // A-law benzeri S eğrisi — kutu sınırları [gx..gx+gs, gyb-gs..gyb] içinde tam oturur
  const A = 87.6;
  const comp = (xx) => { const sgn = Math.sign(xx), ax = Math.abs(xx); return sgn * (ax < 1 / A ? (A * ax) / (1 + Math.log(A)) : (1 + Math.log(A * ax)) / (1 + Math.log(A))); };
  D.plot(ctx, (uu) => comp(uu * 2 - 1), { x: gx, y: gyb - gs / 2, w: gs, amp: -gs / 2, color: b, lw: 3, samples: 220, glow: 10 });
  D.text(ctx, 'giriş genliği', gx + gs / 2, gyb + 24, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  D.text(ctx, 'çıkış kodu', gx - 12, gyb - gs - 4, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  // açıklama — sağdaki basamak kutularıyla birebir üst/alt eşleşir
  const tx = CL.x + 248;
  D.text(ctx, 'Doğrusal kuantizasyon', tx, CL.y + 70, { size: 14.5, family: 'display', weight: 600, color: 'rgba(226,238,252,0.82)' });
  D.paragraph(ctx, 'Basamaklar eşit aralıklı. Sessiz konuşmalar kaba basamaklara düşer; yüksek sesler gereğinden fazla basamak harcar.', tx, CL.y + 94, 434, { size: 12.2, weight: 500, color: 'rgba(212,227,246,0.62)', lh: 1.45, maxLines: 2 });
  D.text(ctx, 'A-law (Avrupa/TR) · μ-law (K. Amerika) — logaritmik', tx, CL.y + 148, { size: 14.5, family: 'display', weight: 600, color: b });
  D.paragraph(ctx, 'Küçük genliklerde basamaklar sıklaşır, büyüklerde seyrelir. 8 bitlik kod, 12–14 bit doğrusal dinamik aralık kazanır.', tx, CL.y + 172, 434, { size: 12.2, weight: 500, color: 'rgba(212,227,246,0.62)', lh: 1.45, maxLines: 2 });
  // küçük ölçekli basamak yoğunluğu görseli (üst: doğrusal, alt: logaritmik)
  const sx = CL.x + CL.w - 176, sy = CL.y + 56;
  for (let i = 0; i < 2; i++) {
    const yy = sy + i * 74;
    D.roundRect(ctx, sx, yy, 154, 42, 8); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
    for (let k = 0; k <= 12; k++) { const p = k / 12; const x2 = sx + 8 + (i === 0 ? p * 138 : Math.pow(p, 2.2) * 138); D.line(ctx, x2, yy + 7, x2, yy + 35, { color: withAlpha(i === 0 ? '#dbe8fb' : b, 0.35 + (1 - p) * 0.55), lw: 1.4 }); }
    D.text(ctx, i === 0 ? 'doğrusal: eşit aralık' : 'log: küçük seste sık', sx + 77, yy + 56, { size: 10.2, family: 'mono', color: i === 0 ? 'rgba(206,222,244,0.58)' : b, align: 'center' });
  }

  // Alt sağ: bit hızı
  const CR = { x: 968, y: 518, w: 588, h: 244 };
  D.panel(ctx, CR.x, CR.y, CR.w, CR.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DS0 — TEK SAYISAL SES KANALI', CR.x + 22, CR.y + 28, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.panel(ctx, CR.x + 22, CR.y + 44, CR.w - 44, 100, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(a, 0.24), r: 14 });
  D.text(ctx, 'R_b = f_s × n', CR.x + 42, CR.y + 74, { size: 14, family: 'mono', color: 'rgba(212,227,246,0.62)' });
  D.text(ctx, '8 000 × 8 = 64 000 bit/s', CR.x + 42, CR.y + 114, { size: 22.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, '= 64 kbit/s', CR.x + CR.w - 42, CR.y + 114, { size: 18, family: 'mono', weight: 600, color: a, align: 'right' });
  D.text(ctx, '24 kanal → 1,544 Mbit/s (T1)  ·  30 kanal → 2,048 Mbit/s (E1)', CR.x + 22, CR.y + 174, { size: 13.6, family: 'mono', weight: 600, color: CY });
  D.paragraph(ctx, 'Her konuşma 64 kbit/s’lik bir DS0 kanalıdır; bir sonraki sahne bu kanalları zamanla çoklar.', CR.x + 22, CR.y + 200, CR.w - 44, { size: 12.2, color: 'rgba(212,227,246,0.6)', lh: 1.4, maxLines: 2 });
}

// ---------- Sahne 4: T1, TDM & Omurga ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('T1, TDM & Dijital Omurga', '24 kanal, 125 µs’lik çerçevelerde sırayla konuşur: saniyede 8 000 çerçeve × 193 bit = 1,544 Mbit/s.');
  // Sol: 24 kanal çarkı
  const L = { x: 44, y: 214, w: 720, h: 350 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TDM — 24 KANAL SIRAYLA KONUŞUR', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const ccx = L.x + 240, ccy = L.y + 188, RR = 108;
  const ptr = mod(t * 0.12, 1);
  for (let i = 0; i < 24; i++) {
    const a0 = (i / 24) * TAU - Math.PI / 2, a1 = ((i + 1) / 24) * TAU - Math.PI / 2;
    const active = Math.floor(ptr * 24) === i;
    ctx.save(); ctx.beginPath(); ctx.arc(ccx, ccy, RR, a0 + 0.025, a1 - 0.025); ctx.arc(ccx, ccy, RR - 28, a1 - 0.025, a0 + 0.025, true); ctx.closePath();
    ctx.fillStyle = withAlpha(CH24[i % CH24.length], active ? 0.85 : 0.24); ctx.fill();
    ctx.strokeStyle = withAlpha(CH24[i % CH24.length], active ? 1 : 0.35); ctx.lineWidth = active ? 2 : 1; ctx.stroke(); ctx.restore();
    const mid = (a0 + a1) / 2, tx = ccx + Math.cos(mid) * (RR + 16), ty = ccy + Math.sin(mid) * (RR + 16);
    D.text(ctx, `${i + 1}`, tx, ty + 3.5, { size: 9.5, family: 'mono', weight: 600, color: active ? '#fff' : 'rgba(206,224,245,0.5)', align: 'center', baseline: 'middle' });
  }
  // dönen tarayıcı işaretçi (göbek kenarında — merkez TDM yazısını asla kesmez!)
  const ang = ptr * TAU - Math.PI / 2;
  D.circle(ctx, ccx, ccy, RR - 34, { fill: 'rgba(8,14,26,0.92)', stroke: 'rgba(255,255,255,0.12)', lw: 1.4 });
  ctx.save(); ctx.translate(ccx, ccy); ctx.rotate(ang); ctx.shadowColor = AM; ctx.shadowBlur = 14; ctx.fillStyle = AM;
  ctx.beginPath(); ctx.moveTo(RR - 26, 0); ctx.lineTo(RR - 39, -6.5); ctx.lineTo(RR - 39, 6.5); ctx.closePath(); ctx.fill(); ctx.restore();
  D.text(ctx, 'TDM', ccx, ccy - 4, { size: 26, family: 'display', weight: 600, color: '#f4f8fd', align: 'center' });
  D.text(ctx, '24 × 64 kbit/s', ccx, ccy + 20, { size: 11, family: 'mono', color: a, align: 'center' });
  // sağ açıklama
  const nx = L.x + 446;
  D.text(ctx, 'ZAMAN DİLİMİ = 8 bit', nx, L.y + 82, { size: 11, family: 'mono', weight: 600, color: AM });
  D.text(ctx, 'Her kanal kendi örneğini', nx, L.y + 118, { size: 18, family: 'display', weight: 600, color: '#f3f8fd' });
  D.text(ctx, 'kısa bir zaman diliminde', nx, L.y + 142, { size: 18, family: 'display', weight: 600, color: '#f3f8fd' });
  D.text(ctx, 'yazar, sonra sıra devredilir.', nx, L.y + 166, { size: 18, family: 'display', weight: 600, color: '#f3f8fd' });
  D.text(ctx, 'Çerçeve süresi: 125 µs', nx, L.y + 210, { size: 15, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'Saniyede 8 000 çerçeve', nx, L.y + 236, { size: 13, family: 'mono', color: 'rgba(212,227,246,0.62)' });
  D.text(ctx, 'Her dilim 8 bit = 1 örnek', nx, L.y + 262, { size: 13, family: 'mono', color: 'rgba(212,227,246,0.62)' });
  D.text(ctx, '24 dilim + 1 çerçeveleme biti', nx, L.y + 288, { size: 13, family: 'mono', color: 'rgba(212,227,246,0.62)' });
  D.tag(ctx, nx, L.y + 318, 'T1 / DS1: 1,544 Mbit/s', { color: '#07101a', bg: a, size: 12.5, align: 'left', weight: 700, upper: false, ls: 0.3 });

  // Sağ: T1 çerçeve yapısı (1 bitlik F dilimi ince, 8 bitlik 24 ses dilimi geniş!)
  const R = { x: 784, y: 214, w: 772, h: 350 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'T1 ÇERÇEVESİ — 193 BİT / 125 µs', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const fx0 = R.x + 84, fw = R.w - 108, fBitW = 16, slotW = (fw - fBitW - 4) / 24;
  for (let fr = 0; fr < 3; fr++) {
    const fy = R.y + 66 + fr * 66;
    for (let i = 0; i < 24; i++) {
      const active = fr === 0 && i === Math.floor(ptr * 24);
      D.roundRect(ctx, fx0 + i * slotW + 1.5, fy, slotW - 3, 38, 5);
      ctx.fillStyle = withAlpha(CH24[i % CH24.length], active ? 0.85 : fr === 0 ? 0.34 : 0.16); ctx.fill();
      ctx.strokeStyle = withAlpha(CH24[i % CH24.length], active ? 1 : 0.35); ctx.lineWidth = active ? 1.8 : 1; ctx.stroke();
      if (fr === 0) D.text(ctx, `${i + 1}`, fx0 + i * slotW + slotW / 2, fy + 20, { size: 9.2, family: 'mono', weight: 700, color: active ? '#07101a' : 'rgba(235,244,254,0.84)', align: 'center', baseline: 'middle' });
    }
    // 1 bitlik ince framing biti (8 bitlik kanallardan görsel olarak açıkça dar!)
    const fbx = fx0 + 24 * slotW + 3;
    D.roundRect(ctx, fbx, fy, fBitW, 38, 4); ctx.fillStyle = withAlpha(AM, 0.88); ctx.fill();
    D.text(ctx, 'F', fbx + fBitW / 2, fy + 20, { size: 10, family: 'mono', weight: 700, color: '#1a1206', align: 'center', baseline: 'middle' });
    D.text(ctx, `çerçeve ${fr + 1}`, fx0 - 10, fy + 20, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right', baseline: 'middle' });
  }
  // 1 bit kılavuz çizgileri — sol ve sağa hizalanmış, sıfır çakışma
  D.text(ctx, '24 zaman dilimi × 8 bit = 192 bit', R.x + 22, R.y + 274, { size: 12.2, family: 'mono', color: 'rgba(220,234,250,0.74)' });
  D.text(ctx, '+ 1 F çerçeveleme biti → 193 bit', R.x + R.w - 22, R.y + 274, { size: 12.2, family: 'mono', weight: 600, color: AM, align: 'right' });
  D.panel(ctx, R.x + 22, R.y + 288, R.w - 44, 46, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(b, 0.25), r: 12 });
  D.text(ctx, '193 bit × 8 000 çerçeve/s = 1 544 000 bit/s', R.x + 40, R.y + 318, { size: 18, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'T1 = 1,544 Mbit/s', R.x + R.w - 40, R.y + 318, { size: 17, family: 'mono', weight: 600, color: a, align: 'right' });

  // Alt sol: T1 vs E1
  const BL = { x: 44, y: 584, w: 700, h: 178 };
  D.panel(ctx, BL.x, BL.y, BL.w, BL.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'T1 (K. Amerika / Japonya)  ·  E1 (Avrupa / Türkiye)', BL.x + 22, BL.y + 28, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const cols = [
    ['T1 / DS1', '24 ses + 1 F biti', '193 bit × 8 000', '1,544 Mbit/s', b],
    ['E1', '30 ses + 1 çerçeveleme + 1 sinyalleşme', '256 bit × 8 000 (32 × 8)', '2,048 Mbit/s', a],
  ];
  cols.forEach(([n, l2, l3, l4, c], i) => {
    const x = BL.x + 22 + i * 334, y = BL.y + 44, w = 318, h = 102;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.24), r: 13 });
    D.text(ctx, n, x + 14, y + 24, { size: 16.5, family: 'display', weight: 600, color: c });
    D.text(ctx, l2, x + 14, y + 45, { size: 11.2, family: 'mono', color: 'rgba(212,227,246,0.62)' });
    D.text(ctx, l3, x + 14, y + 64, { size: 11.2, family: 'mono', color: 'rgba(212,227,246,0.62)' });
    D.text(ctx, l4, x + w - 14, y + 90, { size: 15.5, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  D.text(ctx, 'Her iki sistemde de tek ses kanalı 64 kbit/s’dir; fark çerçeve ve sinyalleşme düzenidir.', BL.x + 22, BL.y + BL.h - 14, { size: 11.6, family: 'body', color: 'rgba(212,227,246,0.56)' });

  // Alt sağ: hiyerarşi merdiveni
  const BR = { x: 764, y: 584, w: 792, h: 178 };
  D.panel(ctx, BR.x, BR.y, BR.w, BR.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'PDH → SDH / SONET → OPTİK OMURGA', BR.x + 22, BR.y + 28, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const steps = [['DS0', '64 k'], ['T1 / E1', '1,5 / 2 M'], ['T3 / E3', '45 / 34 M'], ['STM-1', '155 M'], ['STM-16', '2,5 G'], ['STM-64', '10 G']];
  const sw = (BR.w - 44) / steps.length;
  steps.forEach(([n, v], i) => {
    const x = BR.x + 22 + i * sw, h = 34 + i * 9, yb = BR.y + BR.h - 32;
    D.roundRect(ctx, x + 7, yb - h, sw - 14, h, 8);
    const gg = ctx.createLinearGradient(0, yb - h, 0, yb); gg.addColorStop(0, withAlpha([b, a, b, a, b, VI][i], 0.8)); gg.addColorStop(1, withAlpha([b, a, b, a, b, VI][i], 0.2)); ctx.fillStyle = gg; ctx.fill();
    D.text(ctx, n, x + sw / 2, yb - h - 14, { size: 11.5, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
    D.text(ctx, v, x + sw / 2, yb - h / 2 + 4, { size: 12.2, family: 'mono', weight: 600, color: '#07101a', align: 'center' });
    if (i < steps.length - 1) D.arrow(ctx, x + sw - 5, yb - h / 2, x + sw + 5, yb - h / 2, { color: 'rgba(255,255,255,0.45)', lw: 1.4, head: 5 });
  });
  D.text(ctx, 'TDM hiyerarşisi kanalları gruplar; SDH/SONET senkron çerçevelerle optik omurgaya taşır.', BR.x + 22, BR.y + BR.h - 12, { size: 11.4, family: 'body', color: 'rgba(212,227,246,0.56)' });
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
