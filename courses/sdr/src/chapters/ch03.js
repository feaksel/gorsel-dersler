// Bölüm 03 — Örnekleme ve Dijital Aşağı Çevirme (5 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: Nyquist ve Örnekleme Teorisi ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Nyquist ve Örnekleme Teorisi', 'Kopyalar çakışmazsa sinyal kusursuz geri kazanılır.');
  const fM = 7.0; // kHz
  const fs = 14.5 + 5.5 * Math.sin(t * 0.48); // 9..20 kHz
  const ok = fs > 2 * fM;
  const aliasF = ok ? fM : Math.abs(fM - Math.round(fM / fs) * fs);
  const band = 0.8; // kHz tek taraflı bant genişliği (~7 kHz taşıyıcı çevresi)
  const colState = ok ? COL.green : COL.coral;

  // Üst panel: spektrum kopyaları (folding diyagramı)
  const P = { x: 60, y: 186, w: 1480, h: 292 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: colState });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'ÖRNEKLEME SPEKTRUMU — KOPYALAR HER f_s’DE TEKRARLANIR', null, a);
  const fx0 = P.x + 44, fx1 = P.x + P.w - 44, fMax = 46; // kHz

  // iki yarım: negatif ve pozitif — yakınlaştırılmış [−24, +24] kHz
  const fLo = -24, fHi = 24;
  const px = (f) => fx0 + ((f - fLo) / (fHi - fLo)) * (fx1 - fx0);
  const cy = P.y + 196;
  line(ctx, fx0, cy, (fx0 + fx1) / 2 - 14, cy, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
  line(ctx, (fx0 + fx1) / 2 + 14, cy, fx1, cy, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
  // eksen etiketleri
  for (let f = -20; f <= 20; f += 10) {
    const x = px(f);
    line(ctx, x, cy - 5, x, cy + 5, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
    text(ctx, `${f === 0 ? '0' : (f > 0 ? '+' : '') + f + ' kHz'}`, x, cy + 26, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  }
  // kopya bantları: merkezler k·fs (k = −2..2)
  const drawBand = (center, col, alpha, label = null, dashed = false) => {
    const x1 = px(center - fM - band), x2 = px(center + fM + band);
    const xx1 = Math.max(fx0, x1), xx2 = Math.min(fx1, x2);
    if (xx2 <= xx1) return;
    ctx.save(); ctx.globalAlpha *= alpha;
    const g = ctx.createLinearGradient(0, cy - 84, 0, cy);
    g.addColorStop(0, withAlpha(col, 0.35)); g.addColorStop(1, withAlpha(col, 0.04));
    ctx.beginPath(); ctx.moveTo(xx1, cy);
    for (let i = 0; i <= 40; i++) {
      const f = lerp(Math.max(fLo, center - fM - band), Math.min(fHi, center + fM + band), i / 40);
      const uu = (f - center) / (fM + band);
      const env = Math.exp(-((Math.abs(uu) - fM / (fM + band)) ** 2) / 0.02) * 0.9 + 0.1;
      ctx.lineTo(px(f), cy - env * 78);
    }
    ctx.lineTo(xx2, cy); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 2.2; if (dashed) ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
    if (label) text(ctx, label, (xx1 + xx2) / 2, cy - 92, { size: 10.6, family: 'mono', weight: 700, color: col, align: 'center' });
    ctx.restore();
  };
  // çakışma bölgesi (fs < 2fM ise ±fs/2 sınırında kopyalar üst üste biner)
  if (!ok) {
    const ovA = px(fs / 2 - band * 2), ovB = px(fs / 2 + band * 2);
    ctx.save(); ctx.fillStyle = 'rgba(255,122,107,0.16)';
    ctx.fillRect(ovA, cy - 84, ovB - ovA, 84);
    ctx.fillRect(px(-fs / 2 - band * 2), cy - 84, px(-fs / 2 + band * 2) - px(-fs / 2 - band * 2), 84);
    ctx.restore();
  }
  for (let k = -2; k <= 2; k++) {
    const c = k * fs;
    if (Math.abs(c) > fHi + 10) continue;
    drawBand(c, k === 0 ? a : k % 2 === 0 ? b : a, k === 0 ? 1 : 0.72, k === 0 ? 'taban bant (kopya 0)' : `kopya ${k > 0 ? '+' : ''}${k} (${k > 0 ? '+' : ''}${k}·f_s)`, k !== 0);
  }
  // fs/2 sınır çizgileri
  for (const s of [-1, 1]) {
    const x = px(s * fs / 2);
    line(ctx, x, cy - 96, x, cy + 8, { color: colState, lw: 1.6, dash: [4, 4], alpha: 0.85 });
    text(ctx, `${s > 0 ? '+' : '−'}f_s/2 = ${K.fmt(s * fs / 2, 1)} kHz`, x, cy - 104, { size: 10.4, family: 'mono', weight: 700, color: colState, align: s > 0 ? 'right' : 'left' });
  }
  // durum çipi
  tag(ctx, P.x + P.w - 24, P.y + 34, ok ? 'NYQUIST SAĞLANIYOR · fs > 2f_m' : 'ALIASING · fs < 2f_m', {
    color: ok ? '#062016' : '#2a070d', bg: colState, size: 11, weight: 700, align: 'right', upper: false, ls: 0.6, padX: 12, padY: 6,
  });

  // Sol alt: zaman örnekleri ve hayalet
  const L = { x: 60, y: 498, w: 720, h: 258 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: colState });
  K.panelHead(ctx, L.x + 22, L.y + 30, 'ZAMAN EKSENİ — ÖRNEKLER VE GERİ KURULAN DALGA', null, a);
  const gx = L.x + 34, gy = L.y + 64, gw = L.w - 68, gh = 120;
  const tWin = 0.0032; // 3.2 ms pencere
  const xOf = (tt) => gx + (tt / tWin) * gw;
  line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.14)', lw: 1 });
  // orijinal sinüs
  ctx.save(); ctx.strokeStyle = 'rgba(244,248,253,0.34)'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) { const tt = (i / 200) * tWin; const yy = gy + gh / 2 - 0.42 * gh * Math.sin(TAU * fM * 1e3 * tt); if (i === 0) ctx.moveTo(xOf(tt), yy); else ctx.lineTo(xOf(tt), yy); }
  ctx.stroke(); ctx.restore();
  // örnekler (gerçek örnekleme anları)
  const sampT = [];
  for (let k = 0; k * (1 / (fs * 1e3)) <= tWin; k++) sampT.push(k / (fs * 1e3));
  // geri kurulan dalga: örneklerden geçen alias sinüsü
  ctx.save(); ctx.strokeStyle = ok ? COL.green : COL.coral; ctx.lineWidth = 2.6; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const tt = (i / 200) * tWin;
    const ph = ok ? Math.sin(TAU * fM * 1e3 * tt) : Math.sin(TAU * aliasF * 1e3 * tt + (aliasF < fM && Math.round(fM / fs) % 2 === 1 ? Math.PI : 0));
    const yy = gy + gh / 2 - 0.42 * gh * ph;
    if (i === 0) ctx.moveTo(xOf(tt), yy); else ctx.lineTo(xOf(tt), yy);
  }
  ctx.stroke(); ctx.restore();
  sampT.forEach((tt) => {
    const yy = gy + gh / 2 - 0.42 * gh * Math.sin(TAU * fM * 1e3 * tt);
    circle(ctx, xOf(tt), yy, 3.4, { fill: ok ? COL.green : COL.coral, stroke: '#06101c', lw: 1.2 });
  });
  text(ctx, 'kesikli: 7 kHz giriş', gx, gy - 8, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  text(ctx, ok ? 'örneklerden geçen dalga: 7 kHz — doğru' : `örneklerden geçen dalga: ${K.fmt(aliasF, 1)} kHz hayalet!`, gx + gw, gy - 8, { size: 10.8, family: 'mono', weight: 700, color: colState, align: 'right' });
  // alt okumalar
  const ros = [['GİRİŞ f_m', '7,0 kHz', COL.amber], ['ÖRNEKLEME f_s', `${K.fmt(fs, 1)} kHz`, a], ['NYQUIST 2f_m', '14,0 kHz', b], ['OKUNAN FREKANS', `${K.fmt(aliasF, 1)} kHz`, colState]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, L.x + 22 + i * 170, L.y + 196, 158, 50, l, v, { color: c }));

  // Sağ alt: örneklenmiş dizinin gerçek DFT'si (0..fs/2)
  const R = { x: 800, y: 498, w: 740, h: 258 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'ÖRNEKLENEN DİZİNİN SPEKTRUMU (GERÇEK FFT)', `64 örnek · yatay eksen 0…f_s/2 = ${K.fmt(fs / 2, 1)} kHz`, a);
  const N = 64;
  const iq = new Array(N);
  for (let k = 0; k < N; k++) iq[k] = [Math.sin(TAU * fM * k / fs), 0];
  const spec = DSP.spectrumDb(iq, { fftSize: N, window: 'hann', centered: false, scale: 2 });
  const half = N / 2;
  const binsHalf = new Float64Array(half);
  for (let k = 0; k < half; k++) binsHalf[k] = spec[k];
  const sx = R.x + 54, sy = R.y + 70, sw = R.w - 84, sh = 130;
  K.spectrumAxes(ctx, sx, sy, sw, sh, { minDb: -70, maxDb: 6, dbStep: 40, color: COL.amber, fLabels: ['0', `${K.fmt(fs / 4, 1)} kHz`, `${K.fmt(fs / 2, 1)} kHz`], yLabel: 'dB' });
  K.spectrumPlot(ctx, sx, sy, sw, sh, binsHalf, { minDb: -70, maxDb: 6, color: COL.amber, lw: 2.4, glow: 10, fillAlpha: 0.2 });
  const aFrac = clamp(aliasF / (fs / 2), 0, 1);
  K.vLine(ctx, sx, sy, sw, sh, aFrac, { color: colState, label: `${K.fmt(aliasF, 1)} kHz`, labelDy: 0 });
  text(ctx, ok ? 'Beklenen tepe 7 kHz’de: bilgi bozulmadı.' : 'Tepe 7 kHz yerine hayalette: bilgi bozuldu.', R.x + 22, R.y + R.h - 14, { size: 12, family: 'body', weight: 600, color: colState });
}

// ---------- Sahne 2: Bant Geçiren Örnekleme ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Bant Geçiren Örnekleme', 'Dar bandı bilinçli katla: yüksek frekans, düşük örnek hızıyla tabana insin.');
  const fC = 70.0, fL = 69.9, fH = 70.1; // MHz
  const fs = 25.5 + 4.3 * Math.sin(t * 0.42); // 21.2..29.8 MHz
  const zL = Math.floor((2 * fL) / fs), zH = Math.floor((2 * fH) / fs);
  const valid = zL === zH;
  const kRound = Math.max(1, Math.round(fC / fs));
  const alias = Math.abs(fC - kRound * fs);
  const zone = zL + 1;
  const colState = valid ? COL.green : COL.coral;

  // Sol: katlama diyagramı (frekans ekseni 0..110 MHz)
  const P = { x: 60, y: 186, w: 900, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: colState });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'KATLAMA DİYAGRAMI — 70 MHz BANDI NEREDE?', `f_s = ${K.fmt(fs, 2)} MHz  ·  Nyquist bölgesi #${zone}`, a);
  const gx = P.x + 70, gy = P.y + 250, gw = P.w - 110, fSpan = 110;
  const fx = (f) => gx + (f / fSpan) * gw;
  // eksen
  line(ctx, gx, gy, gx + gw, gy, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  for (let f = 0; f <= 110; f += 10) {
    line(ctx, fx(f), gy, fx(f), gy + 6, { color: 'rgba(255,255,255,0.24)', lw: 1.1 });
    text(ctx, `${f}`, fx(f), gy + 24, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  }
  text(ctx, 'MHz', fx(110) + 12, gy + 24, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.45)' });
  // Nyquist bölge sınırları: k·fs/2
  const nMax = Math.floor(110 / (fs / 2));
  for (let k = 1; k <= nMax; k++) {
    const f = (k * fs) / 2, x = fx(f);
    line(ctx, x, gy - 104, x, gy + 4, { color: withAlpha(b, 0.32), lw: 1.1, dash: [3, 5] });
    if (k % 2 === 0) text(ctx, `${K.fmt(f, 1)}`, x, gy - 112, { size: 9.6, family: 'mono', color: withAlpha(b, 0.7), align: 'center' });
  }
  // bandın bulunduğu bölgeyi vurgula
  const zStart = (zL * fs) / 2, zEnd = ((zL + 1) * fs) / 2;
  ctx.save();
  ctx.fillStyle = withAlpha(valid ? COL.green : COL.coral, 0.12);
  ctx.fillRect(fx(Math.max(0, zStart)), gy - 100, fx(Math.min(fSpan, zEnd)) - fx(Math.max(0, zStart)), 100);
  ctx.strokeStyle = withAlpha(colState, 0.6); ctx.lineWidth = 1.4; ctx.strokeRect(fx(Math.max(0, zStart)), gy - 100, fx(Math.min(fSpan, zEnd)) - fx(Math.max(0, zStart)), 100);
  ctx.restore();
  // bantlar: her k·fs çevresinde kopya
  for (let m = 0; m <= Math.floor(110 / fs); m++) {
    const center = m * fs;
    const mirrored = (zL % 2 === 1) !== (m % 2 === 1) ? -1 : 1; // bölge ters mi?
    for (const s of [-1, 1]) {
      const f1 = center + s * fL, f2 = center + s * fH;
      if (f2 < 0 || f1 > fSpan) continue;
      const xx1 = fx(Math.max(0, f1)), xx2 = fx(Math.min(fSpan, f2));
      ctx.fillStyle = withAlpha(m === 0 || Math.abs(center - fC) < fs ? a : b, m === 0 || Math.abs(center - fC) < fs ? 0.9 : 0.55);
      ctx.fillRect(xx1, gy - 64, Math.max(4, xx2 - xx1), 26);
    }
    if (center > 0 && center < 108) {
      text(ctx, `k·fs = ${K.fmt(center, 1)}`, fx(center), gy - 86, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(a, 0.78), align: 'center' });
    }
  }
  // orijinal 70 MHz bandı
  ctx.fillStyle = COL.cyan;
  ctx.fillRect(fx(fL), gy - 92, Math.max(6, fx(fH) - fx(fL)), 42);
  tag(ctx, fx(70), gy - 68, '70 MHz ± 100 kHz', { color: '#04101c', bg: a, size: 10, weight: 700, align: 'center', upper: false, padX: 8, padY: 4 });
  // katlanan hedef: tabana yakın kopya
  const aliasPos = Math.min(19, alias);
  const ax = fx(aliasPos);
  ctx.save(); ctx.strokeStyle = COL.amber; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(fx(70), gy - 48); ctx.bezierCurveTo(fx(70) - 60, gy + 70, ax + 80, gy + 80, ax, gy + 34); ctx.stroke(); ctx.restore();
  D.glowDot(ctx, ax, gy + 34, 5, COL.amber, 12, 1);
  text(ctx, valid ? `katlanan kopya: ${K.fmt(alias, 2)} MHz` : 'kopya bölge sınırında çakışıyor!', ax + 12, gy + 44, { size: 11.4, family: 'mono', weight: 700, color: colState });

  // Alt bilgi çipleri
  const chips = [
    ['BANT GENİŞLİĞİ', '200 kHz', a],
    ['MERKEZ', '70,0 MHz', COL.amber],
    ['f_s', `${K.fmt(fs, 2)} MHz`, colState],
    ['KATLANAN f', valid ? `${K.fmt(alias, 2)} MHz` : 'GEÇERSİZ', colState],
  ];
  chips.forEach(([l, v, c], i) => K.readout(ctx, P.x + 24 + i * 212, P.y + P.h - 112, 198, 62, l, v, { color: c }));
  text(ctx, valid ? 'Bandın tamamı tek bir Nyquist bölgesinde: örtüşme yok.' : 'Bant iki bölge arasında bölünüyor: kopyalar üst üste biner — bu f_s seçilemez.', P.x + 24, P.y + P.h - 28, { size: 12.3, family: 'body', weight: 600, color: colState });

  // Sağ: koşul ve örnekler
  const R = { x: 980, y: 186, w: 560, h: 540 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 32, 'BANT GEÇİREN ÖRNEKLEME KOŞULU', null, b);
  roundRect(ctx, R.x + 22, R.y + 58, R.w - 44, 80, 14); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, '2·f_H / n  <  f_s  <  2·f_L / (n − 1)', R.x + R.w / 2, R.y + 94, { size: 17, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center' });
  text(ctx, 'n: bandın düştüğü Nyquist bölge numarası', R.x + R.w / 2, R.y + 120, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center' });
  // geçerli aralıklar (bu örnek için sayısal): n=6 → 23.37–27.96; n=7 → 20.03–23.30; n=5? 2f_H/5=28.04 .. 2f_L/4=34.95 (fs 28.04..34.95) — gösterilen aralık 21..30
  const rows = [
    ['f_L', '69,9 MHz', a],
    ['f_H', '70,1 MHz', a],
    ['n (bölge)', `${zone}`, b],
    ['n = 6 aralığı', '23,37 – 27,96 MHz', COL.green],
    ['n = 7 aralığı', '20,03 – 23,30 MHz', COL.green],
    ['n = 5 aralığı', '28,04 – 34,95 MHz', COL.green],
  ];
  rows.forEach(([l, v, c], i) => {
    const yy = R.y + 162 + i * 32;
    roundRect(ctx, R.x + 22, yy, R.w - 44, 26, 8); ctx.fillStyle = 'rgba(255,255,255,0.028)'; ctx.fill();
    text(ctx, l, R.x + 34, yy + 17, { size: 11.4, family: 'body', color: 'rgba(208,224,246,0.65)' });
    text(ctx, v, R.x + R.w - 34, yy + 17, { size: 11.8, family: 'mono', weight: 700, color: c, align: 'right' });
  });
  // animasyonlu eksen: fs'in geçerli bölgeleri
  const barY = R.y + 386, bx0 = R.x + 34, bw = R.w - 68;
  text(ctx, 'f_s süpürmesi — yeşil: geçerli, kırmızı: örtüşme', bx0, barY - 10, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  for (let i = 0; i < 260; i++) {
    const f = 21.2 + (i / 259) * 8.6;
    const v = Math.floor((2 * fL) / f) === Math.floor((2 * fH) / f);
    ctx.fillStyle = v ? withAlpha(COL.green, 0.55) : withAlpha(COL.coral, 0.4);
    ctx.fillRect(bx0 + (i / 260) * bw, barY, bw / 260 + 0.6, 14);
  }
  const curX = bx0 + ((fs - 21.2) / 8.6) * bw;
  line(ctx, curX, barY - 6, curX, barY + 22, { color: '#fff', lw: 2.2 });
  text(ctx, `${K.fmt(fs, 2)} MHz`, curX, barY + 38, { size: 11.2, family: 'mono', weight: 700, color: '#fff', align: 'center' });
  D.paragraph(ctx, 'RTL-SDR gibi kartlar yüksek frekansları önce iç karıştırıcıyla ara frekansa indirir, sonra örnekler. Bazı kartlarda doğrudan örnekleme kipi de vardır.', R.x + 24, R.y + 458, R.w - 48, { size: 11.6, color: 'rgba(220,232,247,0.68)', lh: 1.45, maxLines: 3 });
}

// ---------- Sahne 3: Dijital Aşağı Çevirme ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Dijital Aşağı Çevirme: NCO ve Karıştırıcı', 'Seçilen kanalı karma çarpmayla sıfır frekansa taşımak.');
  const fs = 240e3, N = 256;
  const fDes = 30e3, fA = -60e3, fB = 100e3; // Hz
  const nDes = fDes / fs, nA = fA / fs, nB = fB / fs;
  const iq = new Array(N);
  for (let k = 0; k < N; k++) {
    let re = 0.55 * Math.cos(TAU * nA * k + 0.4) + 1.0 * Math.cos(TAU * nDes * k + t * 0.5) + 0.6 * Math.cos(TAU * nB * k + 1.1);
    let im = 0.55 * Math.sin(TAU * nA * k + 0.4) + 1.0 * Math.sin(TAU * nDes * k + t * 0.5) + 0.6 * Math.sin(TAU * nB * k + 1.1);
    re += DSP.gauss(310 + Math.floor(t * 18) * 1.3 + k * 1.9) * 0.02;
    im += DSP.gauss(610 + Math.floor(t * 18) * 1.3 + k * 2.3) * 0.02;
    iq[k] = [re, im];
  }
  const mixPhase = 0.0;
  const mixed = DSP.mixFrequency(iq, nDes, mixPhase);
  const binsIn = DSP.spectrumDb(iq, { fftSize: N, window: 'hann' });
  const binsMix = DSP.spectrumDb(mixed, { fftSize: N, window: 'hann' });
  // FIR |H(f)| uygulanmış spektrum (frekans alanında)
  const h = DSP.firLowpass(0.25, 65, 'hamming'); // kesim 60 kHz (normalize 0.25 çevrim/örnek)
  const binsFil = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const f = (i - N / 2) / N;
    binsFil[i] = binsMix[i] + 20 * Math.log10(Math.max(1e-4, DSP.firResponse(h, f)));
  }
  const minDb = -80, maxDb = 6;
  const mkPanel = (x, y, w, hh, title, sub, bins, col, labels) => {
    K.frame(ctx, x, y, w, hh, { corners: col });
    K.panelHead(ctx, x + 18, y + 26, title, sub, col, 1);
    const px = x + 46, py = y + 58, pw = w - 72, ph = hh - 84;
    K.spectrumAxes(ctx, px, py, pw, ph, { minDb, maxDb, dbStep: 40, color: col, fLabels: ['−120 kHz', '0', '+120 kHz'], yLabel: 'dB' });
    K.spectrumPlot(ctx, px, py, pw, ph, bins, { minDb, maxDb, color: col, lw: 2.1, glow: 9, fillAlpha: 0.15 });
    return { px, py, pw, ph };
  };
  const A1 = mkPanel(60, 186, 464, 250, 'GİRİŞ — 2,4 MHz? Hayır: 240 kS/s', 'Üç karma ton: −60, +30, +100 kHz', binsIn, a);
  tag(ctx, A1.px + (nA + 0.5) * A1.pw, A1.py + 16, '−60 kHz', { color: 'rgba(220,232,247,0.85)', bg: 'rgba(255,255,255,0.08)', size: 9.6, border: 'rgba(255,255,255,0.18)', align: 'center' });
  tag(ctx, A1.px + (nDes + 0.5) * A1.pw, A1.py + 16, 'istenen +30 kHz', { color: a, bg: 'rgba(76,201,240,0.14)', border: withAlpha(a, 0.45), size: 9.6, align: 'center' });
  tag(ctx, A1.px + (nB + 0.5) * A1.pw, A1.py + 40, 'komşu +100 kHz', { color: COL.amber, bg: 'rgba(251,191,36,0.1)', border: withAlpha(COL.amber, 0.35), size: 9.6, align: 'center' });

  // Orta: NCO + karma çarpıcı kutusu
  const M = { x: 548, y: 186, w: 468, h: 250 };
  K.frame(ctx, M.x, M.y, M.w, M.h, { corners: b });
  K.panelHead(ctx, M.x + 20, M.y + 28, 'NCO × KARMA ÇARPICI', 'f_NCO = +30 kHz (0,125 çevrim/örnek)', b);
  const mcx = M.x + 102, mcy = M.y + 150, mr = 52;
  circle(ctx, mcx, mcy, mr, { fill: 'rgba(8,14,27,0.9)', stroke: withAlpha(b, 0.5), lw: 1.8 });
  circle(ctx, mcx, mcy, mr * 0.6, { stroke: 'rgba(255,255,255,0.08)', lw: 1 });
  const ncoAng = -TAU * nDes * t * 60; // hızlı görsel dönüş (görünür olsun diye hızlandırılmış)
  const tipX = mcx + mr * 0.86 * Math.cos(ncoAng), tipY = mcy - mr * 0.86 * Math.sin(ncoAng);
  line(ctx, mcx - mr - 10, mcy, mcx + mr + 10, mcy, { color: 'rgba(255,255,255,0.13)', lw: 1 });
  line(ctx, mcx, mcy - mr - 10, mcx, mcy + mr + 10, { color: 'rgba(255,255,255,0.13)', lw: 1 });
  line(ctx, mcx, mcy, tipX, tipY, { color: b, lw: 3.2 });
  D.glowDot(ctx, tipX, tipY, 5, '#fff', 12, 1);
  text(ctx, 'NCO', mcx, mcy + mr + 26, { size: 12, family: 'mono', weight: 700, color: b, align: 'center', ls: 1.2 });
  text(ctx, 'e^(−j2π·0,125·n)', mcx, mcy - mr - 16, { size: 11.2, family: 'mono', weight: 600, color: b, align: 'center' });
  // karma çarpma denklemi
  text(ctx, '(I + jQ) · (c + js)', M.x + 194, M.y + 102, { size: 15.5, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, '= (I·c − Q·s) + j(I·s + Q·c)', M.x + 194, M.y + 128, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.75)' });
  text(ctx, '4 gerçek çarpma + 2 toplama', M.x + 194, M.y + 162, { size: 11.8, family: 'mono', color: COL.amber });
  text(ctx, 'Çıktı: istenen 0’a, −60 → −90 kHz’e, +100 → +70 kHz’e kayar.', M.x + 20, M.y + M.h - 16, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.66)' });

  // Sağ: karıştırma çıkışı spektrumu
  const A2 = mkPanel(1036, 186, 504, 250, 'NCO SONRASI — HEDEF 0 Hz’DE', 'Kanal seçildi; komşular yana savruldu', binsMix, b);
  const fMixA = mod(nA - nDes + 0.5, 1) - 0.5, fMixDes = 0, fMixB = mod(nB - nDes + 0.5, 1) - 0.5;
  tag(ctx, A2.px + (fMixDes + 0.5) * A2.pw, A2.py + 16, '0 Hz · istenen', { color: a, bg: 'rgba(76,201,240,0.14)', border: withAlpha(a, 0.45), size: 9.6, align: 'center' });
  tag(ctx, A2.px + (fMixA + 0.5) * A2.pw, A2.py + 16, '−90 kHz', { color: 'rgba(220,232,247,0.85)', bg: 'rgba(255,255,255,0.08)', size: 9.6, border: 'rgba(255,255,255,0.18)', align: 'center' });
  tag(ctx, A2.px + (fMixB + 0.5) * A2.pw, A2.py + 40, '+70 kHz', { color: COL.amber, bg: 'rgba(251,191,36,0.1)', border: withAlpha(COL.amber, 0.35), size: 9.6, align: 'center' });
  // akış okları
  K.flowLine(ctx, 524, 310, 548, 310, { color: a, t, speed: 0.7, dots: 2, size: 3 });
  K.flowLine(ctx, 1016, 310, 1036, 310, { color: b, t, speed: 0.7, dots: 2, size: 3 });

  // Alt sol: NCO akümülatörü
  const B = { x: 60, y: 456, w: 720, h: 240 };
  K.frame(ctx, B.x, B.y, B.w, B.h, { corners: a });
  K.panelHead(ctx, B.x + 22, B.y + 30, 'NCO — FAZ AKÜMÜLATÖRÜ', 'Her örnekte sabit açı adımı Δφ eklenir', a);
  const stepBits = Math.floor(mod(t * 0.35, 1) * 16);
  const acc = (0x20000000 * (stepBits + 1)) >>> 0;
  const accHex = acc.toString(16).toUpperCase().padStart(8, '0');
  const box = (x, w, l, v, c) => {
    roundRect(ctx, x, B.y + 68, w, 64, 12); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.35); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, l, x + 12, B.y + 86, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.5)', ls: 0.7 });
    text(ctx, v, x + 12, B.y + 114, { size: 16.5, family: 'mono', weight: 700, color: '#f4f8fd' });
  };
  box(B.x + 22, 190, 'FAZ REGİSTRESİ (32 bit)', `0x${accHex}`, a);
  K.flowLine(ctx, B.x + 218, B.y + 100, B.x + 256, B.y + 100, { color: a, t, speed: 0.8, dots: 2, size: 3 });
  box(B.x + 264, 200, 'AÇI ADIMI Δφ', '0x20000000', b);
  K.flowLine(ctx, B.x + 470, B.y + 100, B.x + 508, B.y + 100, { color: b, t, speed: 0.8, dots: 2, size: 3 });
  box(B.x + 516, 180, 'e^(−j2πφ) LUT', 'cos + j·sin', COL.green);
  const fAcc = 30e3 / 240e3;
  text(ctx, `Δφ = (f₀ / f_s) · 2³² = ${K.fmt(fAcc, 3)} · 4.294.967.296 = 536.870.912`, B.x + 22, B.y + 164, { size: 12, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.8)' });
  text(ctx, 'Faz taşması 2π’ye eşittir: akümülatör kendiliğinden mod 2π çalışır.', B.x + 22, B.y + 190, { size: 11.8, family: 'body', color: 'rgba(208,224,246,0.62)' });
  text(ctx, 'Karma örnekte kuantizasyon gürültüsü Δφ seçimiyle de belirlenir; faz gürültüsü düşük olsun diye geniş akümülatör kullanılır.', B.x + 22, B.y + 214, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.5)' });

  // Alt sağ: FIR filtre yanıtı + filtrelenmiş spektrum
  const C = { x: 800, y: 456, w: 740, h: 240 };
  K.frame(ctx, C.x, C.y, C.w, C.h, { corners: COL.green });
  K.panelHead(ctx, C.x + 22, C.y + 30, 'ALÇAK GEÇİREN FIR — KANALI SEÇER', 'Kesim 60 kHz · 65 katsayı · Hamming pencere', COL.green);
  const px0 = C.x + 46, py0 = C.y + 58, pw0 = C.w - 76, ph0 = 140;
  // |H(f)| eğrisi (0..120 kHz)
  const hdB = (f) => 20 * Math.log10(Math.max(1e-5, DSP.firResponse(h, f * 0.125))); // f: kHz → normalize (120 kHz = 0.5 * fs? fs=240k → 120k = 0.5 çevrim/örnek; h cutoff 0.25)
  K.spectrumAxes(ctx, px0, py0, pw0, ph0, { minDb: -90, maxDb: 6, dbStep: 30, color: COL.green, fLabels: ['0', '60 kHz', '120 kHz'], yLabel: 'dB' });
  // geçiş bandı vurgusu
  ctx.save(); ctx.fillStyle = withAlpha(COL.green, 0.08); ctx.fillRect(px0, py0, (60 / 120) * pw0, ph0); ctx.restore();
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 200; i++) { const f = (i / 200) * 120; const xx = px0 + (f / 120) * pw0; const yy = py0 + ph0 - ((clamp(hdB(f), -90, 6) + 90) / 96) * ph0; if (i === 45 || i === 0) { if (i === 0) ctx.moveTo(xx, yy); } if (i >= 0) { if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } }
  ctx.strokeStyle = COL.green; ctx.lineWidth = 2.4; ctx.shadowColor = COL.green; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
  // bileşen işaretleri: 0, −90 (alias +150 → −90), +70 kHz
  const fxr = (f) => px0 + (f / 120) * pw0;
  [[0, 'istenen', a], [70, 'komşu', COL.amber], [90, 'görüntü', COL.coral]].forEach(([f, l, c]) => {
    line(ctx, fxr(f), py0 + 8, fxr(f), py0 + ph0, { color: withAlpha(c, 0.5), lw: 1.3, dash: [3, 4] });
    text(ctx, l, fxr(f), py0 + ph0 + 34, { size: 9.8, family: 'mono', weight: 600, color: c, align: 'center' });
  });
  const att70 = -hdB(70);
  text(ctx, `+70 kHz’te bastırma ≈ ${K.fmt(att70, 1)} dB`, C.x + C.w - 22, C.y + 80, { size: 10.8, family: 'mono', weight: 700, color: COL.green, align: 'right' });
  text(ctx, 'Filtre sonrası: istenen 0 Hz geçer; ±60 kHz dışı komşular söner.', C.x + 22, C.y + C.h - 16, { size: 11.6, family: 'body', color: 'rgba(220,232,247,0.7)' });
}

// ---------- Sahne 4: CIC, FIR ve Desimasyon ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'CIC, FIR ve Desimasyon', 'Önce alçak geçiren filtre, sonra her M örnekten biri.');
  // Üst zincir
  const y = 186, h = 86;
  const blocks = [
    { x: 60, w: 220, title: 'GENİŞ BANT IQ', sub: '2,4 MS/s · 8 bit', c: COL.cyan },
    { x: 316, w: 230, title: 'NCO + KARIŞTIRICI', sub: 'kanalı tabana taşı', c: COL.violet },
    { x: 582, w: 250, title: 'CIC (R=4, N=3)', sub: 'çarpmasız toplayıcı + gecikme', c: COL.amber },
    { x: 868, w: 230, title: 'FIR EŞİTLEYİCİ', sub: 'CIC düşüşünü düzeltir', c: COL.green },
    { x: 1134, w: 220, title: '↓ 4 DESİMASYON', sub: '600 kS/s · yeni Nyquist 300 kHz', c: a },
    { x: 1390, w: 150, title: 'KANAL', sub: 'dar bant', c: b },
  ];
  blocks.forEach((bl, i) => {
    K.block(ctx, bl.x, y, bl.w, h, { title: bl.title, sub: bl.sub, color: bl.c, t, active: 0.55 + 0.35 * Math.sin(t * 1.8 - i * 0.7) });
    if (i < blocks.length - 1) K.flowLine(ctx, bl.x + bl.w, y + h / 2, blocks[i + 1].x, y + h / 2, { color: bl.c, t, speed: 0.55, dots: 2, size: 2.8 });
  });
  // Desimasyon örnek noktaları: 24 nokta, her 4.'sü tutulur
  const dropY = y + h + 32;
  for (let i = 0; i < 26; i++) {
    const xx = 60 + i * 48;
    const keep = i % 4 === 0;
    const ph = mod(t * 0.9 - i * 0.09, 1);
    circle(ctx, xx, dropY, keep ? 5 : 3, { fill: keep ? withAlpha(COL.green, 0.9) : 'rgba(255,255,255,0.16)' });
    if (keep) D.glowDot(ctx, xx, dropY, 2.8, COL.green, 8, 0.8 + 0.2 * Math.sin(t * 4 + i));
  }
  text(ctx, 'ÖRNEKLER: her 4 örnekten 1’i tutulur (↓4) — önce filtre şart', 60, dropY + 24, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.56)' });

  // Sol panel: CIC + FIR yanıtı
  const L = { x: 60, y: 336, w: 730, h: 352 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.amber });
  K.panelHead(ctx, L.x + 22, L.y + 30, 'FİLTRE YANITLARI — CIC DÜŞÜŞÜ VE FIR DÜZELTMESİ', null, COL.amber);
  const R = 4, Nc = 3, fMaxN = 0.146; // 350 kHz / 2.4 MHz ≈ 0.146 çevrim/örnek
  const hComp = DSP.firLowpass(0.112, 49, 'hamming'); // ~270 kHz kesim (input fs'e göre)
  const gx = L.x + 58, gy = L.y + 66, gw = L.w - 88, gh = 200;
  const fToX = (f) => gx + (f / fMaxN) * gw;
  const dbToY = (db) => gy + gh - ((clamp(db, -60, 6) + 60) / 66) * gh;
  // grid
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (const d of [0, -15, -30, -45, -60]) { const yy = dbToY(d); ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); text(ctx, `${d}`, gx - 8, yy + 3.5, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' }); }
  for (const fk of [0, 100, 200, 300, 350]) { const xx = fToX(fk / 2400); ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); text(ctx, `${fk}`, xx, gy + gh + 18, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' }); }
  ctx.restore();
  // geçiş / alias bölgesi
  ctx.fillStyle = withAlpha(COL.coral, 0.08); ctx.fillRect(fToX(300 / 2400), gy, gw - (fToX(300 / 2400) - gx), gh);
  ctx.fillStyle = withAlpha(COL.green, 0.065); ctx.fillRect(gx, gy, fToX(200 / 2400) - gx, gh);
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  // CIC eğrisi
  const plotCurve = (fn, col, lw, dash = null) => {
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 220; i++) { const f = (i / 220) * fMaxN; const xx = gx + (i / 220) * gw, yy = dbToY(fn(f)); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.shadowColor = col; ctx.shadowBlur = 8; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  };
  plotCurve((f) => 20 * Math.log10(Math.max(1e-4, DSP.cicResponse(f, R, Nc))), COL.violet, 2.2, [6, 5]);
  plotCurve((f) => 20 * Math.log10(Math.max(1e-4, DSP.firResponse(hComp, f))), COL.green, 2.0, [3, 4]);
  plotCurve((f) => 20 * Math.log10(Math.max(1e-4, DSP.cicResponse(f, R, Nc) * DSP.firResponse(hComp, f))), a, 2.8);
  // alias sınırı & 100 kHz işaretçi
  const x300 = fToX(300 / 2400);
  line(ctx, x300, gy, x300, gy + gh, { color: COL.coral, lw: 1.6, dash: [5, 4] });
  text(ctx, '300 kHz — katlanma sınırı', x300 - 8, gy + 16, { size: 10.4, family: 'mono', weight: 700, color: COL.coral, align: 'right' });
  const droop100 = 20 * Math.log10(DSP.cicResponse(100 / 2400, R, Nc));
  const y100 = fToX(100 / 2400);
  line(ctx, y100, gy, y100, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1, dash: [3, 4] });
  text(ctx, '100 kHz', y100, gy + gh - 8, { size: 10, family: 'mono', color: 'rgba(220,232,247,0.65)', align: 'center' });
  // lejant
  const legs = [['CIC (R=4, N=3)', COL.violet, [6, 5]], ['FIR eşitleyici', COL.green, [3, 4]], ['Toplam yanıt', a, null]];
  legs.forEach(([l, c, d], i) => {
    const lx = L.x + 58 + i * 210, ly = L.y + L.h - 46;
    line(ctx, lx, ly, lx + 24, ly, { color: c, lw: 2.4, dash: d });
    text(ctx, l, lx + 32, ly + 4, { size: 11, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.78)' });
  });
  text(ctx, `CIC düşüşü @100 kHz: ${K.fmt(droop100, 2)} dB → FIR eşitleyici düzeltir.`, L.x + 24, L.y + L.h - 14, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.6)' });

  // Sağ panel: ↓4 öncesi/sonrası spektrum + alias karşılaştırması (gerçek FIR & desimasyon)
  const Rp = { x: 814, y: 336, w: 726, h: 352 };
  K.frame(ctx, Rp.x, Rp.y, Rp.w, Rp.h, { corners: a });
  K.panelHead(ctx, Rp.x + 22, Rp.y + 30, '↓4 ÖNCESİ / SONRASI — GERÇEK FIR + DESİMASYON', null, a);
  const Nin = 1024;
  const iqIn = new Array(Nin);
  const f1 = 80e3 / 2.4e6, f2 = 420e3 / 2.4e6; // istenen 80 kHz, bloklayıcı 420 kHz
  for (let k = 0; k < Nin; k++) {
    let re = 1.0 * Math.cos(TAU * f1 * k + 0.3) + 0.8 * Math.cos(TAU * f2 * k + 0.7);
    let im = 1.0 * Math.sin(TAU * f1 * k + 0.3) + 0.8 * Math.sin(TAU * f2 * k + 0.7);
    re += DSP.gauss(900 + Math.floor(t * 15) * 1.1 + k * 1.7) * 0.02; im += DSP.gauss(400 + Math.floor(t * 15) * 1.1 + k * 2.1) * 0.02;
    iqIn[k] = [re, im];
  }
  const filtered = DSP.applyFirComplex(iqIn, hComp);
  const dec = DSP.decimate(filtered.slice(24, 24 + 512), 4); // 128 örnek, 600 kS/s
  const decNoFilt = DSP.decimate(iqIn.slice(0, 512), 4); // filtresiz alias
  const specBefore = DSP.spectrumDb(filtered.slice(40, 40 + 512), { fftSize: 512, window: 'hann' });
  const specAfter = DSP.spectrumDb(dec, { fftSize: 128, window: 'hann' });
  const specAlias = DSP.spectrumDb(decNoFilt, { fftSize: 128, window: 'hann' });
  const md = -82, xd = 4;
  // önce
  const bx = Rp.x + 56, b1y = Rp.y + 62, bw = Rp.w - 86, bh = 104;
  text(ctx, '↓4 ÖNCESİ — 2,4 MS/s (span ±1,2 MHz)', bx, b1y - 6, { size: 10.6, family: 'mono', weight: 700, color: a });
  K.spectrumAxes(ctx, bx, b1y, bw, bh, { minDb: md, maxDb: xd, dbStep: 40, color: a, fLabels: ['−1,2 MHz', '0', '+1,2 MHz'], yLabel: '' });
  K.spectrumPlot(ctx, bx, b1y, bw, bh, specBefore, { minDb: md, maxDb: xd, color: a, lw: 2.0, glow: 8, fillAlpha: 0.14 });
  // sonra
  const b2y = Rp.y + 204;
  text(ctx, '↓4 SONRASI — 600 kS/s (span ±300 kHz)', bx, b2y - 6, { size: 10.6, family: 'mono', weight: 700, color: b });
  K.spectrumAxes(ctx, bx, b2y, bw, bh, { minDb: md, maxDb: xd, dbStep: 40, color: b, fLabels: ['−300 kHz', '0', '+300 kHz'], yLabel: '' });
  // filtresiz alias hayaleti (kesikli kırmızı) ve filtreli çıkış
  ctx.save(); ctx.globalAlpha = 0.6; K.spectrumPlot(ctx, bx, b2y, bw, bh, specAlias, { minDb: md, maxDb: xd, color: COL.coral, lw: 1.6, glow: 0, fill: false }); ctx.restore();
  K.spectrumPlot(ctx, bx, b2y, bw, bh, specAfter, { minDb: md, maxDb: xd, color: b, lw: 2.2, glow: 9, fillAlpha: 0.16 });
  // 80 kHz ve alias −180 kHz işaretleri (x ekseni ±300 kHz)
  const px2 = (f) => bx + (f + 300e3) / 600e3 * bw;
  tag(ctx, px2(80e3), b2y + 16, 'istenen +80 kHz', { color: b, bg: 'rgba(180,140,255,0.14)', border: withAlpha(b, 0.45), size: 9.6, align: 'center' });
  tag(ctx, px2(-180e3), b2y + 40, 'filtresiz: alias −180 kHz', { color: COL.coral, bg: 'rgba(255,122,107,0.12)', border: withAlpha(COL.coral, 0.4), size: 9.6, align: 'center' });
  K.meter(ctx, Rp.x + 22, Rp.y + Rp.h - 22, Rp.w - 44, 4, clamp(t * 0.08 % 1, 0, 1), { color: a, alpha: 0.5 });
}

// ---------- Sahne 5: Desimasyon Oranı ve Bütçe ----------
function scene5(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Desimasyon Oranı ve Örnek Hızı Bütçesi', 'Bant genişliğinin biraz üzerinde bir örnek hızı seç: ne eksik ne israf.');
  const presets = [
    { name: 'YAYIN FM', f: '88–108 MHz', B: 200, fsOut: 240, chain: [2, 5], desc: '200 kHz kanal + pay; stereo ve RDS dahil', col: COL.cyan, demod: 'WBFM + stereo' },
    { name: 'AMATÖR SSB', f: 'HF / 2 m / 70 cm', B: 3, fsOut: 48, chain: [10, 5], desc: '3 kHz ses bandı; 48 kS/s rahat bir taban', col: COL.violet, demod: 'SSB / CW (BFO)' },
    { name: 'NOAA APT', f: '137 MHz', B: 34, fsOut: 48, chain: [10, 5], desc: '34 kHz RF bant; 48 kS/s örnekleme', col: COL.amber, demod: 'FM + AM zarf' },
    { name: 'ADS-B 1090', f: '1090 MHz', B: 2000, fsOut: 2400, chain: [], desc: '1 Mbit/s PPM: 2 MHz bant, 2,4 MS/s', col: COL.green, demod: 'PPM + CRC-24' },
  ];
  const dur = 5.2;
  const idx = Math.floor(t / dur) % presets.length;
  const local = mod(t, dur);
  const p = presets[idx];
  const fsIn = 2400;
  const minFs = 2 * p.B;
  // üst preset seçici
  presets.forEach((pr, i) => {
    const x = 60 + i * 376, y = 186, w = 360, h = 92;
    const on = i === idx;
    roundRect(ctx, x, y, w, h, 16);
    ctx.fillStyle = on ? withAlpha(pr.col, 0.15) : 'rgba(8,14,27,0.72)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(pr.col, 0.8) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = on ? 1.8 : 1.1; ctx.stroke();
    text(ctx, pr.name, x + 18, y + 34, { size: 18, family: 'display', weight: 600, color: on ? pr.col : 'rgba(220,232,247,0.72)' });
    text(ctx, pr.f, x + w - 16, y + 32, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'right' });
    text(ctx, `B ≈ ${p.B < 10 ? K.fmt(pr.B, 0) : K.fmt(pr.B, 0)} kHz  ·  seçilen f_s = ${pr.fsOut >= 1000 ? K.fmt(pr.fsOut / 1000, 1) + ' MS/s' : pr.fsOut + ' kS/s'}`, x + 18, y + 62, { size: 11.6, family: 'mono', weight: 600, color: on ? '#f4f8fd' : 'rgba(208,224,246,0.55)' });
    if (on) K.meter(ctx, x + 18, y + h - 12, w - 36, 3, local / dur, { color: pr.col });
  });

  // Sol büyük panel: bant genişliği ve örnekleme hızı karşılaştırması
  const L = { x: 60, y: 300, w: 720, h: 388 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: p.col });
  K.panelHead(ctx, L.x + 24, L.y + 32, `${p.name} — BANT VE ÖRNEKLEME BÜTÇESİ`, null, p.col);
  // ölçekli çubuklar (logaritmik değil; kHz ekseninde 0..2400)
  const bx = L.x + 150, bw = L.w - 190;
  const bars = [
    ['Kanal bandı B', p.B, p.col, `${K.fmt(p.B, 0)} kHz`],
    ['Nyquist minimum 2B', minFs, COL.amber, `${minFs >= 1000 ? K.fmt(minFs / 1000, 1) + ' MS/s' : K.fmt(minFs, 0) + ' kS/s'}`],
    ['Seçilen f_s', p.fsOut, COL.green, p.fsOut >= 1000 ? `${K.fmt(p.fsOut / 1000, 1)} MS/s` : `${p.fsOut} kS/s`],
    ['Giriş 2,4 MS/s', 2400, 'rgba(208,224,246,0.45)', '2,4 MS/s'],
  ];
  bars.forEach(([l, v, c, vs], i) => {
    const yy = L.y + 78 + i * 58;
    text(ctx, l, bx - 14, yy + 18, { size: 11.6, family: 'body', weight: 600, color: 'rgba(208,224,246,0.72)', align: 'right' });
    roundRect(ctx, bx, yy, bw, 24, 12); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
    const frac = clamp(v / 2400, 0.012, 1);
    roundRect(ctx, bx, yy, Math.max(18, bw * frac), 24, 12); ctx.fillStyle = withAlpha(c, i === 3 ? 0.45 : 0.8); ctx.fill();
    text(ctx, vs, bx + bw + 12, yy + 17, { size: 11.8, family: 'mono', weight: 700, color: c });
  });
  // güvenlik payı göstergesi
  const margin = p.fsOut / Math.max(1e-9, p.B);
  text(ctx, 'f_s / B oranı', bx, L.y + 318, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  text(ctx, `${K.fmt(margin, 2)}×  ${margin < 2 ? '✗ Nyquist altı!' : margin < 2.4 ? '⚠ çok dar pay' : '✓ güvenli pay'}`, bx + 120, L.y + 318, { size: 12.4, family: 'mono', weight: 700, color: margin < 2 ? COL.coral : margin < 2.4 ? COL.amber : COL.green });
  D.paragraph(ctx, 'Karma örneklemede bant genişliği B ise kuramsal alt sınır f_s > B’dir; pratikte filtrenin geçiş bandı için en az 2B civarı bir pay bırakılır. Aşırı yüksek f_s boşa işlem yükü, aşırı düşük f_s kanal kenarında kırpılma demektir.', L.x + 24, L.y + 342, L.w - 48, { size: 11.8, color: 'rgba(208,224,246,0.64)', lh: 1.42, maxLines: 3 });

  // Sağ: desimasyon zinciri
  const R = { x: 804, y: 300, w: 736, h: 388 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 24, R.y + 32, 'DESİMASYON ZİNCİRİ — 2,4 MS/s → HEDEF', null, a);
  // zincir düğümleri: 2400 → [÷a] → [÷b] → fsOut
  const steps = [fsIn, ...p.chain.map((c) => Math.round(fsIn / (p.chain.slice(0, p.chain.indexOf(c) + 1).reduce((x, y) => x * y, 1))))];
  const nodes = [];
  let cur = fsIn; nodes.push(cur);
  p.chain.forEach((c) => { cur = cur / c; nodes.push(cur); });
  const n = nodes.length;
  const nx0 = R.x + 40, ny0 = R.y + 108, availW = R.w - 80, gap = (availW - n * 136) / Math.max(1, n - 1);
  nodes.forEach((v, i) => {
    const x = nx0 + i * (136 + gap);
    const on = mod(local / dur * 2.2, 1) > i / Math.max(1, n);
    K.block(ctx, x, ny0, 136, 74, { title: v >= 1000 ? `${K.fmt(v / 1000, 1)}M` : `${Math.round(v)}k`, sub: i === 0 ? 'giriş IQ' : i === n - 1 ? 'hedef f_s' : 'ara kademe', color: i === 0 ? 'rgba(208,224,246,0.65)' : i === n - 1 ? COL.green : a, t, active: on ? 0.9 : 0.35 });
    if (i < n - 1) {
      K.flowLine(ctx, x + 136, ny0 + 37, x + 136 + gap, ny0 + 37, { color: p.col, t, speed: 0.7, dots: 2, size: 2.8 });
      tag(ctx, x + 136 + gap / 2, ny0 - 22, `÷ ${p.chain[i]}`, { color: '#06101c', bg: p.col, size: 11, weight: 700, align: 'center', upper: false, padX: 8, padY: 4 });
    }
    if (i > 0) {
      // örnek seyreltme gösterimi: noktalar
      const kept = i === 1 ? p.chain[0] : p.chain[0] * p.chain[1];
      for (let k = 0; k < Math.min(14, kept * 4); k++) {
        const px = x + 10 + (k * 8.6);
        circle(ctx, px, ny0 + 92, 2.2, { fill: withAlpha(COL.green, k % 4 === 0 ? 0.8 : 0.16) });
      }
    }
  });
  // sağ panel alt: canlı "işlem yükü" ve örnekleme penceresi
  const infoY = R.y + 228;
  K.bigStat(ctx, R.x + 34, infoY, 'ÇIKIŞ ÖRNEK HIZI', p.fsOut >= 1000 ? K.fmt(p.fsOut / 1000, 1) : String(p.fsOut), p.fsOut >= 1000 ? 'MS/s' : 'kS/s', { color: COL.green, size: 34 });
  K.bigStat(ctx, R.x + 310, infoY, 'İŞLEM YÜKÜ (GÖRECELİ)', `%${Math.round((p.fsOut / 2400) * 100)}`, '', { color: a, size: 34 });
  K.bigStat(ctx, R.x + 540, infoY, 'DEMODÜLASYON', p.demod.split(' ')[0], '', { color: p.col, size: 24 });
  // spektrum pencere görseli
  const py = infoY + 86, pxw = R.w - 68;
  text(ctx, 'Yazılımın gördüğü bant (şematik)', R.x + 34, py - 6, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  roundRect(ctx, R.x + 34, py + 4, pxw, 38, 10); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.stroke();
  const wFrac = clamp(p.fsOut / 2400, 0.03, 1);
  const ww = pxw * wFrac;
  roundRect(ctx, R.x + 34 + (pxw - ww) / 2, py + 8, ww, 30, 8);
  const g = ctx.createLinearGradient(R.x + 34, 0, R.x + 34 + pxw, 0);
  g.addColorStop(0, withAlpha(p.col, 0.18)); g.addColorStop(0.5, withAlpha(p.col, 0.6)); g.addColorStop(1, withAlpha(p.col, 0.18));
  ctx.fillStyle = g; ctx.fill();
  text(ctx, `${p.fsOut >= 1000 ? K.fmt(p.fsOut / 1000, 1) + ' MHz' : p.fsOut + ' kHz'} pencere`, R.x + R.w / 2, py + 28, { size: 11.2, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center' });
  text(ctx, p.desc, R.x + 34, R.y + R.h - 16, { size: 11.6, family: 'body', color: 'rgba(220,232,247,0.68)' });
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
