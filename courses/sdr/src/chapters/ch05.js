// Bölüm 05 — Analog Demodülasyon (4 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: AM ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'AM: Zarftan Sese', 'Taşıyıcının genliği mesajı taşır; zarf dedektörü yarıçapı izler.');
  const m = 0.3 + 1.0 * (0.5 - 0.5 * Math.cos(t * 0.42)); // 0.30 .. 1.30
  const over = m > 1.0;
  const colM = over ? COL.coral : COL.green;
  // Sol üst: AM dalga formu
  const P = { x: 60, y: 186, w: 724, h: 256 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: colM });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'AM DALGA FORMU — TAŞIYICI + MESAJ', `m = ${K.fmt(m, 2)}  ${over ? '· AŞIRI MODÜLASYON: zarf kırpılıyor!' : '· normal zarf'}`, colM);
  const gx = P.x + 34, gy = P.y + 62, gw = P.w - 68, gh = 176;
  K.tracePlot(ctx, gx, gy, gw, gh, (uu) => (1 + m * Math.cos(TAU * 2 * uu)) * Math.cos(TAU * 17 * uu) * 0.4, { color: a, lw: 2.0, glow: 7, samples: 520, fillAlpha: 0.08 });
  // zarf eğrileri
  ctx.save(); ctx.strokeStyle = COL.amber; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]);
  for (const s of [1, -1]) {
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) { const uu = i / 160; const env = 1 + m * Math.cos(TAU * 2 * uu); const xx = gx + gw * uu, yy = gy + gh / 2 - s * env * 0.4 * (gh / 1.15) * 0.5; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.stroke();
  }
  ctx.restore();
  // aşırı modülasyon bölgeleri
  if (over) {
    for (let i = 0; i <= 160; i++) {
      const uu = i / 160; const env = 1 + m * Math.cos(TAU * 2 * uu);
      if (env < 0) { const x = gx + gw * uu; line(ctx, x, gy + gh / 2, x, gy + gh / 2 + 36, { color: withAlpha(COL.coral, 0.65), lw: 2.4 }); }
    }
    tag(ctx, gx + gw - 6, gy + 18, 'zarf negatif → kırpılma', { color: '#2a070d', bg: COL.coral, size: 10.2, weight: 700, align: 'right', upper: false });
  }
  text(ctx, 's(t) = A_c·[1 + m·cos(2πf_m t)]·cos(2πf_c t)', gx, P.y + P.h - 12, { size: 13.6, family: 'mono', weight: 600, color: '#f4f8fd' });

  // Sol alt: zarf detektörü çıkışı (gerçek |z|)
  const E2 = { x: 60, y: 456, w: 724, h: 268 };
  K.frame(ctx, E2.x, E2.y, E2.w, E2.h, { corners: a });
  K.panelHead(ctx, E2.x + 22, E2.y + 30, 'ZARF DEDEKTÖRÜ ÇIKIŞI — |z| − DC', 'Karma örneklerden genlik: √(I² + Q²), sonra DC engelle', a);
  const gx2 = E2.x + 34, gy2 = E2.y + 64, gw2 = E2.w - 68, gh2 = 140;
  // mesaj (referans) ve zarf
  const outFn = (uu) => {
    const raw = Math.abs(1 + m * Math.cos(TAU * 2 * uu)) - 1; // zarf ±, negatif kısım mutlak değerle kırpılır
    return (raw / Math.max(1, m)) * 0.78;
  };
  K.tracePlot(ctx, gx2, gy2, gw2, gh2, (uu) => Math.cos(TAU * 2 * uu) * 0.72, { color: 'rgba(244,248,253,0.28)', lw: 1.6, fill: false, samples: 200, dash: [4, 4] });
  K.tracePlot(ctx, gx2, gy2, gw2, gh2, outFn, { color: over ? COL.coral : a, lw: 2.6, glow: 9, fillAlpha: 0.14, samples: 240 });
  text(ctx, 'kesikli: özgün mesaj', gx2, gy2 - 8, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  text(ctx, 'çıkış: zarf − DC', gx2 + gw2, gy2 - 8, { size: 10.4, family: 'mono', weight: 700, color: over ? COL.coral : a, align: 'right' });
  const ros = [['MODÜLASYON İNDEKSİ m', K.fmt(m, 2), colM], ['ZARF DURUMU', over ? 'KIRPIK' : 'SAĞLAM', colM], ['GÜÇ VERİMİ η', `%${K.fmt(100 * m * m / (2 + m * m), 1)}`, COL.amber]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, E2.x + 24 + i * 228, E2.y + E2.h - 74, 214, 58, l, v, { color: c }));
  text(ctx, over ? 'm > 1: zarf sıfırı geçer, mutlak değer kırpar → bozulma ve yan bant taşması.' : 'm ≤ 1: zarf bozulmadan izlenir; taşıyıcı gücün büyük kısmını boşa harcar.', E2.x + 24, E2.y + E2.h - 90, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Sağ üst: gerçek FFT spektrumu (DSB-LC)
  const R = { x: 804, y: 186, w: 736, h: 256 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'AM SPEKTRUMU — TAŞIYICI + İKİ YAN BANT', 'Bant genişliği B = 2·f_m', b);
  const N = 256, nfm = 0.06, nfc = 0.0; // taban bant gösterimi (taşıyıcı 0'da)
  const iq = new Array(N);
  const tf = Math.floor(t * 14);
  for (let k = 0; k < N; k++) {
    let re = 1.0 * Math.cos(TAU * nfc * k + 0.1) + 0.5 * m * Math.cos(TAU * nfm * k + t * 0.5) + 0.5 * m * Math.cos(TAU * (-nfm) * k - t * 0.5);
    let im = 0.0;
    re += DSP.gauss(100 + tf * 1.3 + k * 2.1) * 0.02;
    iq[k] = [re, im];
  }
  const bins = DSP.spectrumDb(iq, { fftSize: N, window: 'hann', scale: 2 });
  const px = R.x + 52, py = R.y + 64, pw = R.w - 80, ph = 124;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb: -70, maxDb: 8, dbStep: 40, color: b, fLabels: ['−fs/2', '0 (taşıyıcı)', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, px, py, pw, ph, bins, { minDb: -70, maxDb: 8, color: b, lw: 2.2, glow: 10, fillAlpha: 0.16 });
  const fxl = (f) => px + (f + 0.5) * pw;
  tag(ctx, fxl(-nfm), py + 18, 'alt yan bant', { color: COL.cyan, bg: 'rgba(76,201,240,0.12)', border: withAlpha(COL.cyan, 0.4), size: 9.8, align: 'center' });
  tag(ctx, fxl(0), py + 18, 'taşıyıcı', { color: COL.amber, bg: 'rgba(251,191,36,0.12)', border: withAlpha(COL.amber, 0.4), size: 9.8, align: 'center' });
  tag(ctx, fxl(nfm), py + 18, 'üst yan bant', { color: COL.cyan, bg: 'rgba(76,201,240,0.12)', border: withAlpha(COL.cyan, 0.4), size: 9.8, align: 'center' });
  // bant genişliği göstergesi
  D.brace(ctx, fxl(-nfm), fxl(nfm), py + ph + 24, { color: COL.amber, label: 'B = 2·f_m  (örnek: 2 × 5 kHz = 10 kHz)', labelDy: 16, depth: 7 });
  text(ctx, 'Taşıyıcı gücü bilgi taşımaz; DSB-LC bu yüzden verimsizdir.', R.x + 22, R.y + R.h - 12, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Sağ alt: verim ve kullanım notları
  const Q = { x: 804, y: 456, w: 736, h: 268 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.amber });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'VERİM VE TASARIM NOTLARI', null, COL.amber);
  text(ctx, 'η = m² / (2 + m²)', Q.x + 22, Q.y + 80, { size: 18, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, `m = ${K.fmt(m, 2)} → yan bantlardaki güç oranı %${K.fmt(100 * m * m / (2 + m * m), 1)}`, Q.x + 22, Q.y + 106, { size: 11.8, family: 'mono', color: a });
  K.meter(ctx, Q.x + 22, Q.y + 126, Q.w - 44, 9, m * m / (2 + m * m), { color: m > 1 ? COL.coral : COL.amber });
  text(ctx, 'm = 1.0 → en yüksek verim: %33,3 (kalan %66,7 taşıyıcı)', Q.x + 22, Q.y + 158, { size: 11.4, family: 'mono', color: 'rgba(208,224,246,0.62)' });
  text(ctx, 'm = 0.5 → %11,1', Q.x + 22, Q.y + 180, { size: 11.4, family: 'mono', color: 'rgba(208,224,246,0.62)' });
  const tips = [['Kullanım', 'Orta dalga, kısa dalga yayını, havacılık VHF AM'], ['Dedektör', 'Zarf (|z|) — ucuz, taşıyıcı gerektirir'], ['Zayıflık', 'Gürültü genliğe biner; verim düşük']];
  tips.forEach(([l, v], i) => {
    const yy = Q.y + 204 + i * 21;
    text(ctx, l, Q.x + 22, yy, { size: 10.6, family: 'mono', weight: 700, color: COL.amber });
    text(ctx, v, Q.x + 98, yy, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.72)' });
  });
}

// ---------- Sahne 2: FM ve PM ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'FM ve PM: Frekansı Bilgiye Çevirmek', 'Zarf sabit, bilgi fazın türevinde: çapraz çarpım diskriminatörü.');
  const fm = 15; // kHz
  const df = 20 + 55 * (0.5 - 0.5 * Math.cos(t * 0.38)); // 20..75 kHz
  const beta = df / fm;
  const carson = 2 * (df + fm);
  const fc = 39; // kHz görsel taşıyıcı (normalize değil, sadece çizim)
  // gerçek IQ üretimi (örnek hızı 120 kHz, 512 örnek) — fm=3 kHz mesaj, df orantılı
  const fs = 120e3, N = 512, fmSim = 3e3, dfSim = (df / 15) * 3e3; // aynı beta oranı korunur
  const iq = new Array(N);
  const msgAt = (tt) => Math.cos(TAU * fmSim * tt) + 0.35 * Math.cos(TAU * 2 * fmSim * tt + 0.4);
  const phaseAt = (tt) => TAU * 18e3 * tt + (dfSim / fmSim) * Math.sin(TAU * fmSim * tt) + (dfSim / (2 * fmSim)) * 0.35 * Math.sin(TAU * 2 * fmSim * tt + 0.4);
  for (let k = 0; k < N; k++) {
    const tt = k / fs;
    iq[k] = [Math.cos(phaseAt(tt)) + 0.01 * DSP.gauss(100 + k * 1.7), Math.sin(phaseAt(tt)) + 0.01 * DSP.gauss(200 + k * 2.3)];
  }
  const disc = DSP.fmDiscriminate(iq);
  // normalizasyon: tepe |fark| ≈ dfSim/fs*2π
  const normScale = fs / (TAU * dfSim * 1.35);
  const U = { x: 60, y: 186, w: 620, h: 250 };
  K.frame(ctx, U.x, U.y, U.w, U.h, { corners: a });
  K.panelHead(ctx, U.x + 22, U.y + 30, 'FM DALGA FORMU — SABİT ZARF', `Δf = ${K.fmt(df, 0)} kHz · f_m = ${fm} kHz`, a);
  const gx = U.x + 30, gy = U.y + 60, gw = U.w - 60, gh = 150;
  K.tracePlot(ctx, gx, gy, gw, gh, (uu) => Math.cos(TAU * 14 * uu + beta * 0.55 * Math.sin(TAU * 1.15 * uu)) * 0.8, { color: a, lw: 1.8, glow: 7, samples: 420, fillAlpha: 0.08 });
  line(ctx, gx, gy + 12, gx + gw, gy + 12, { color: withAlpha(COL.amber, 0.5), lw: 1.4, dash: [5, 5] });
  line(ctx, gx, gy + gh - 12, gx + gw, gy + gh - 12, { color: withAlpha(COL.amber, 0.5), lw: 1.4, dash: [5, 5] });
  text(ctx, 'sabit genlik — limiter gürültüyü kırpar', gx + gw, gy - 8, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'right' });

  const L = { x: 60, y: 450, w: 620, h: 274 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.green });
  K.panelHead(ctx, L.x + 22, L.y + 30, 'DİSKRİMİNATÖR ÇIKIŞI — GERÇEK ÇAPRAZ ÇARPIM', null, COL.green);
  const lx = L.x + 30, ly = L.y + 62, lw = L.w - 60, lh = 132;
  const segStart = 64, segLen = 240;
  K.tracePlot(ctx, lx, ly, lw, lh, (uu) => { const k = segStart + Math.round(uu * segLen); const out = disc[k] * normScale; return clamp(out, -1, 1) * 0.72; }, { color: COL.green, lw: 2.4, glow: 8, fillAlpha: 0.12, samples: 240 });
  K.tracePlot(ctx, lx, ly, lw, lh, (uu) => { const tt = (segStart + uu * segLen) / fs; return msgAt(tt) * 0.3; }, { color: 'rgba(244,248,253,0.35)', lw: 1.6, fill: false, samples: 200, dash: [4, 4] });
  text(ctx, 'yeşil: demodüle mesaj · kesikli: özgün mesaj', lx, ly - 8, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  text(ctx, 'Δφ[n] = arg( z[n]·z*[n−1] )  ≈  Im{ z[n]·z*[n−1] } / |z|²', lx, L.y + L.h - 42, { size: 13.2, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Anlık frekans = faz farkı / örnekleme periyodu → mesaj geri gelir.', lx, L.y + L.h - 18, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Sağ üst: FM spektrumu (gerçek FFT) + Carson bandı
  const R = { x: 700, y: 186, w: 840, h: 250 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'FM SPEKTRUMU — CARSON BANDI', `B ≈ 2(Δf + f_m) = ${K.fmt(carson, 0)} kHz`, b);
  const NF = 256;
  const iqF = new Array(NF);
  for (let k = 0; k < NF; k++) { const tt = k / fs; iqF[k] = [Math.cos(phaseAt(tt)) + 0.004 * DSP.gauss(400 + k * 1.3), Math.sin(phaseAt(tt)) + 0.004 * DSP.gauss(500 + k * 1.9)]; }
  const bins = DSP.spectrumDb(iqF, { fftSize: NF, window: 'hann' });
  const px = R.x + 52, py = R.y + 62, pw = R.w - 80, ph = 140;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb: -90, maxDb: 6, dbStep: 30, color: b, fLabels: ['−60 kHz', '0 (taşıyıcı)', '+60 kHz'], yLabel: 'dB' });
  // Carson bandı ±carson/2 → ±(df+fm) kHz; fs 120k → ±fs/2=60k; normalize: (df+fm)/120k*...
  const halfB = (df + fm); // kHz
  const fB = clamp(halfB / 60, 0, 1); // 60 kHz yarı span
  ctx.save(); ctx.fillStyle = withAlpha(COL.green, 0.1); ctx.fillRect(px + pw / 2 - (fB / 1) * (pw / 2), py, fB * pw, ph);
  ctx.strokeStyle = withAlpha(COL.green, 0.6); ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]);
  for (const s of [-1, 1]) { const x = px + pw / 2 + s * fB * (pw / 2); ctx.beginPath(); ctx.moveTo(x, py); ctx.lineTo(x, py + ph); ctx.stroke(); }
  ctx.restore(); ctx.setLineDash([]);
  K.spectrumPlot(ctx, px, py, pw, ph, bins, { minDb: -90, maxDb: 6, color: b, lw: 2.0, glow: 8, fillAlpha: 0.14 });
  text(ctx, `Carson bandı ±${K.fmt(carson / 2, 0)} kHz`, px + pw / 2, py + 18, { size: 10.6, family: 'mono', weight: 700, color: COL.green, align: 'center' });
  text(ctx, `β = Δf / f_m = ${K.fmt(beta, 2)} — büyüdükçe yan bant sayısı artar`, R.x + 22, R.y + R.h - 12, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Sağ alt: S-eğrisi (gerçek diskriminatör yanıtı) + okumalar
  const Q = { x: 700, y: 450, w: 840, h: 274 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.amber });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'DİSKRİMİNATÖR S-EĞRİSİ — ÇIKIŞ vs FREKANS KAYMASI', 'Doğrusal bölge ± belirli aralıkta kalır', COL.amber);
  const sx = Q.x + 56, sy = Q.y + 66, sw = 420, sh = 150;
  // her kayma için gerçek örneklerden diskriminatör çıkışı
  const pts = [];
  for (let i = 0; i <= 80; i++) {
    const off = (i / 80 - 0.5) * 2.4; // ±1.2 * fs?? ofset normalize: ±36 kHz → ±0.3 çevrim/örnek; kullanım: ±30 kHz (fs=120k → ±0.25)
    const fOff = off * 15e3; // ±18 kHz? genişlet: off*30kHz ±36k
    const fTone = fOff / fs;
    const ii = new Array(64);
    for (let k = 0; k < 64; k++) { const ph = TAU * fTone * k; ii[k] = [Math.cos(ph), Math.sin(ph)]; }
    const d = DSP.fmDiscriminate(ii);
    pts.push({ off: fOff / 1e3, val: d[10] / (TAU * 30e3 / fs) }); // normalize: 30 kHz tam ölçek
  }
  // eksen
  line(ctx, sx, sy + sh / 2, sx + sw, sy + sh / 2, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  line(ctx, sx + sw / 2, sy, sx + sw / 2, sy + sh, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  // doğrusal bölge vurgusu
  ctx.save(); ctx.fillStyle = withAlpha(COL.green, 0.09); ctx.fillRect(sx, sy, sw, sh); ctx.restore();
  ctx.save(); ctx.beginPath();
  pts.forEach((p, i) => { const xx = sx + (i / 80) * sw; const yy = sy + sh / 2 - clamp(p.val, -1.3, 1.3) * (sh / 2.6); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); });
  ctx.strokeStyle = COL.amber; ctx.lineWidth = 2.6; ctx.shadowColor = COL.amber; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  text(ctx, '−36', sx, sy + sh + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  text(ctx, '0', sx + sw / 2, sy + sh + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  text(ctx, '+36 kHz', sx + sw, sy + sh + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  text(ctx, 'S-eğrisi: sıfırda en dik, kenarlarda doygun', sx + sw / 2, sy - 8, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.56)', align: 'center' });
  // sağ taraf okumalar
  const ax = Q.x + 500;
  K.bigStat(ctx, ax, Q.y + 74, 'SAPMA Δf', K.fmt(df, 0), 'kHz', { color: a, size: 26 });
  K.bigStat(ctx, ax + 180, Q.y + 74, 'CARSON B', K.fmt(carson, 0), 'kHz', { color: b, size: 26 });
  text(ctx, 'Faz modülasyonu (PM) = FM’in türevi gibi davranır: φ(t) değişir, frekans onun türevidir.', ax, Q.y + 146, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.7)', maxWidth: 320 });
  text(ctx, 'Yayın FM’i: Δf = 75 kHz, f_m = 15 kHz → B ≈ 180 kHz, kanal 200 kHz.', ax, Q.y + 178, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.7)', maxWidth: 320 });
  text(ctx, 'De-emphasis: Avrupa’da 50 µs, Amerika’da 75 µs.', ax, Q.y + 208, { size: 11.2, family: 'mono', color: COL.amber, maxWidth: 320 });
}

// ---------- Sahne 3: SSB ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'SSB: Tek Yan Bant Yeter', 'Taşıyıcıyı ve bir yan bandı at: bant genişliği yarıya, verim tavana.');
  const N = 256, fmN = 0.075, minDb = -82, maxDb = 10;
  const sel = Math.floor(t / 3.6) % 3;
  const modes = [
    { name: 'DSB-LC (AM)', sub: 'taşıyıcı + iki yan bant', bw: 6, col: COL.amber, note: 'Bant 2f_m = 6 kHz · taşıyıcı gücü boşa gider' },
    { name: 'USB (üst yan bant)', sub: 'taşıyıcı + alt bant bastırıldı', bw: 3, col: a, note: 'Bant f_m = 3 kHz · BFO ile çarpım dedektörü gerekir' },
    { name: 'LSB (alt yan bant)', sub: 'taşıyıcı + üst bant bastırıldı', bw: 3, col: b, note: 'Bant f_m = 3 kHz · amatör telsizde alt bant geleneği' },
  ];
  const makeSpec = (mode, time) => {
    const tf = Math.floor(time * 12);
    const iq = new Array(N);
    for (let k = 0; k < N; k++) {
      let re = 0, im = 0;
      if (mode === 0) { re = 1.0 + 0.55 * Math.cos(TAU * fmN * k + 0.3); }
      else if (mode === 1) { const ph = TAU * fmN * k + 0.3; re = 1.0 * Math.cos(ph); im = 1.0 * Math.sin(ph); }
      else { const ph = TAU * (-fmN) * k - 0.3; re = 1.0 * Math.cos(ph); im = 1.0 * Math.sin(ph); }
      re += DSP.gauss(100 + tf * 1.7 + k * 2.1 + mode * 100) * 0.012; im += DSP.gauss(900 + tf * 1.7 + k * 1.3 + mode * 100) * 0.012;
      iq[k] = [re, im];
    }
    return DSP.spectrumDb(iq, { fftSize: N, window: 'hann', scale: 2 });
  };
  // Sol: üç spektrum paneli
  const L = { x: 60, y: 186, w: 760, h: 540 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: modes[sel].col });
  K.panelHead(ctx, L.x + 22, L.y + 30, 'YAN BANT ANATOMİSİ — GERÇEK FFT', null, a);
  modes.forEach((md, i) => {
    const on = i === sel;
    const y = L.y + 58 + i * 148;
    roundRect(ctx, L.x + 18, y, L.w - 36, 136, 14);
    ctx.fillStyle = on ? withAlpha(md.col, 0.09) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(md.col, 0.55) : 'rgba(255,255,255,0.08)'; ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
    text(ctx, md.name, L.x + 34, y + 24, { size: 14, family: 'mono', weight: 700, color: on ? md.col : 'rgba(220,232,247,0.65)' });
    text(ctx, md.sub, L.x + 34, y + 44, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.58)' });
    const bins = makeSpec(i, t);
    const px = L.x + 34, py = y + 54, pw = L.w - 68, ph = 70;
    // yalnızca merkez bölgeyi göster (−0.35..+0.35)
    const sub = new Float64Array(141);
    for (let k = 0; k < 141; k++) sub[k] = bins[Math.round(N / 2 - 70 + k * (140 / 140))] ?? -90;
    K.spectrumPlot(ctx, px, py, pw, ph, sub, { minDb, maxDb, color: md.col, lw: 2.2, glow: on ? 10 : 4, fillAlpha: on ? 0.18 : 0.08, alpha: on ? 1 : 0.72 });
    line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.14)', lw: 1 });
    // etiketler: orta = taşıyıcı; ± fm = ±0.075 → 141 kutu üzerinden 0.075*256 = 19.2 kutu → 70±19.2
    const fxx = (binOffset) => px + ((70 + binOffset) / 140) * pw;
    if (i === 0) {
      tag(ctx, fxx(0), py + 8, 'taşıyıcı', { color: COL.amber, bg: 'rgba(251,191,36,0.12)', size: 9.2, align: 'center', upper: false });
      tag(ctx, fxx(-19), py + 8, 'alt yan bant', { color: COL.cyan, bg: 'rgba(76,201,240,0.12)', size: 9.2, align: 'center', upper: false });
      tag(ctx, fxx(19), py + 8, 'üst yan bant', { color: COL.cyan, bg: 'rgba(76,201,240,0.12)', size: 9.2, align: 'center', upper: false });
    } else if (i === 1) {
      tag(ctx, fxx(19), py + 8, 'USB: yalnız +f_m', { color: a, bg: 'rgba(76,201,240,0.14)', size: 9.4, align: 'center', upper: false });
      // bastırılan yer
      line(ctx, fxx(-19), py + 8, fxx(-19), py + ph - 4, { color: withAlpha(COL.coral, 0.5), lw: 1.2, dash: [4, 4] });
      text(ctx, 'bastırıldı', fxx(-19), py + ph - 10, { size: 9.2, family: 'mono', color: withAlpha(COL.coral, 0.85), align: 'center' });
    } else {
      tag(ctx, fxx(-19), py + 8, 'LSB: yalnız −f_m', { color: b, bg: 'rgba(180,140,255,0.14)', size: 9.4, align: 'center', upper: false });
      line(ctx, fxx(19), py + 8, fxx(19), py + ph - 4, { color: withAlpha(COL.coral, 0.5), lw: 1.2, dash: [4, 4] });
      text(ctx, 'bastırıldı', fxx(19), py + ph - 10, { size: 9.2, family: 'mono', color: withAlpha(COL.coral, 0.85), align: 'center' });
    }
  });
  text(ctx, 'Eksen: taşıyıcı 0 · yan bantlar ±f_m (örnek f_m = 3 kHz)', L.x + 22, L.y + L.h - 12, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.56)' });

  // Sağ üst: fazlama yöntemi blok şeması
  const R = { x: 844, y: 186, w: 696, h: 286 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'SSB ÜRETİMİ — FAZLAMA YÖNTEMİ', 'm(t) iki yola ayrılır; biri 90° faz kaydırılır', b);
  // bloklar
  K.block(ctx, R.x + 24, R.y + 76, 118, 62, { title: 'm(t)', sub: 'mesaj', color: COL.amber, t });
  K.block(ctx, R.x + 196, R.y + 56, 130, 54, { title: 'I yolu', sub: 'cos(2πf_c t)', color: a, t });
  K.block(ctx, R.x + 196, R.y + 126, 130, 54, { title: 'Q yolu', sub: 'Hilbert + sin', color: b, t });
  K.block(ctx, R.x + 384, R.y + 86, 104, 62, { title: 'Σ', sub: 'USB / LSB', color: COL.green, t });
  K.block(ctx, R.x + 540, R.y + 86, 132, 62, { title: 'SSB', sub: 'tek yan bant', color: COL.green, t });
  K.flowLine(ctx, R.x + 142, R.y + 100, R.x + 196, R.y + 84, { color: COL.amber, t, speed: 0.6, dots: 2, size: 2.8 });
  K.flowLine(ctx, R.x + 142, R.y + 116, R.x + 196, R.y + 152, { color: b, t, speed: 0.6, dots: 2, size: 2.8 });
  K.flowLine(ctx, R.x + 326, R.y + 84, R.x + 384, R.y + 110, { color: a, t, speed: 0.6, dots: 2, size: 2.8 });
  K.flowLine(ctx, R.x + 326, R.y + 152, R.x + 384, R.y + 126, { color: b, t, speed: 0.6, dots: 2, size: 2.8 });
  K.flowLine(ctx, R.x + 488, R.y + 116, R.x + 540, R.y + 116, { color: COL.green, t, speed: 0.6, dots: 2, size: 2.8 });
  // iki küçük dalga: m(t) ve Hilbert
  K.tracePlot(ctx, R.x + 24, R.y + 196, 180, 56, (uu) => Math.cos(TAU * 2 * uu + t), { color: COL.amber, lw: 2, fill: false, samples: 80, axes: false });
  K.tracePlot(ctx, R.x + 226, R.y + 196, 180, 56, (uu) => Math.sin(TAU * 2 * uu + t), { color: b, lw: 2, fill: false, samples: 80, axes: false });
  text(ctx, 'm(t)', R.x + 24, R.y + 190, { size: 10, family: 'mono', color: COL.amber });
  text(ctx, 'Hilbert{m(t)} — 90° kaymış', R.x + 226, R.y + 190, { size: 10, family: 'mono', color: b });

  // Sağ alt: karşılaştırma + BFO
  const Q = { x: 844, y: 486, w: 696, h: 240 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.amber });
  K.panelHead(ctx, Q.x + 22, Q.y + 28, 'SSB vs AM — BANT VE GÜÇ', null, COL.amber);
  const rows = [['Bant genişliği', 'AM: 6 kHz', 'SSB: 3 kHz', COL.green], ['Güç verimi', 'AM: düşük (taşıyıcı)', 'SSB: neredeyse tamamı bilgi', a], ['Alıcı', 'AM: zarf dedektörü', 'SSB: BFO / çarpım dedektörü', b]];
  rows.forEach(([l, v1, v2, c], i) => {
    const yy = Q.y + 62 + i * 38;
    text(ctx, l, Q.x + 22, yy, { size: 11, family: 'mono', weight: 700, color: c });
    text(ctx, v1, Q.x + 132, yy, { size: 11.4, family: 'body', color: 'rgba(220,232,247,0.7)' });
    text(ctx, v2, Q.x + 350, yy, { size: 11.4, family: 'body', color: '#f4f8fd' });
  });
  // BFO görseli
  const bx = Q.x + 24, by = Q.y + 182;
  K.flowLine(ctx, bx, by, bx + 90, by, { color: b, t, speed: 0.6, dots: 2, size: 2.8 });
  text(ctx, 'SSB', bx, by - 10, { size: 10.5, family: 'mono', weight: 700, color: b });
  circle(ctx, bx + 112, by, 18, { fill: 'rgba(8,14,27,0.9)', stroke: a, lw: 1.6 });
  text(ctx, '×', bx + 112, by + 7, { size: 19, family: 'display', weight: 600, color: a, align: 'center' });
  K.flowLine(ctx, bx + 130, by, bx + 220, by, { color: COL.green, t, speed: 0.6, dots: 2, size: 2.8 });
  text(ctx, 'BFO e^(−j2πf_c t)', bx + 175, by + 22, { size: 10, family: 'mono', weight: 700, color: a, align: 'center' });
  text(ctx, 'çarpım dedektörü → ses', bx + 232, by + 4, { size: 11.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Taşıyıcı yoksa zarf yoktur: taşıyıcıyı yazılımda BFO üretir.', Q.x + 22, Q.y + Q.h - 12, { size: 11, family: 'body', color: 'rgba(208,224,246,0.6)' });
}

// ---------- Sahne 4: Doğru Dedektörü Seçmek ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Zarf mı Faz mı? Doğru Dedektörü Seçmek', 'Bilgi genlikte mi, fazda mı, frekansta mı? Dedektör buna göre seçilir.');
  const cards = [
    { name: 'ZARF DEDEKTÖRÜ', use: 'AM (DSB-LC)', col: COL.amber, pros: 'Basit, taşıyıcı yeterli', cons: 'Gürültü genliğe biner; SSB’yi çözemez', mini: (uu) => Math.abs(1 + 0.7 * Math.cos(TAU * 2 * uu)) * 0.6 },
    { name: 'ÇARPIM DEDEKTÖRÜ (BFO)', use: 'SSB · CW · dar bant', col: b, pros: 'Taşıyıcı kurtarınca yüksek SNR', cons: 'Faz/frekans hatasına çok hassas', mini: (uu) => Math.cos(TAU * 2 * uu + t) * Math.cos(TAU * 2 * uu) * 0.8 },
    { name: 'KUADRATÜR DİSKRİMİNATÖR', use: 'FM · PM · FSK', col: a, pros: 'Genlik değişimine bağışık; capture etkisi', cons: 'Düşük SNR’da eşik etkisi (click gürültüsü)', mini: (uu) => Math.cos(TAU * 1.5 * uu) * 0.72 },
    { name: 'FAZ KİLİTLİ DÖNGÜ (PLL)', use: 'FM demod · taşıyıcı kurtarma', col: COL.green, pros: 'Temiz demod + taşıyıcı takibi', cons: 'Döngü ayarı ve kilitlenme süresi gerekir', mini: (uu) => Math.cos(TAU * 1.5 * uu + Math.PI * Math.exp(-4 * uu) * (1 - uu)) * 0.72 },
  ];
  const sel = Math.floor(t / 3.4) % cards.length;
  const local = mod(t, 3.4);
  cards.forEach((c, i) => {
    const x = 60 + (i % 2) * 746, y = 186 + Math.floor(i / 2) * 250, w = 734, h = 236;
    const on = i === sel;
    roundRect(ctx, x, y, w, h, 20);
    ctx.fillStyle = on ? withAlpha(c.col, 0.12) : 'rgba(8,14,27,0.74)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(c.col, 0.8) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = on ? 2 : 1.1; ctx.stroke();
    if (on) { ctx.save(); ctx.shadowColor = withAlpha(c.col, 0.45); ctx.shadowBlur = 20; ctx.stroke(); ctx.restore(); }
    text(ctx, c.name, x + 24, y + 38, { size: 19, family: 'display', weight: 600, color: on ? c.col : '#f4f8fd' });
    tag(ctx, x + w - 22, y + 31, c.use, { color: c.col, bg: withAlpha(c.col, 0.11), border: withAlpha(c.col, 0.3), size: 10.4, align: 'right', upper: true });
    // mini osiloskop
    const mx = x + 24, my = y + 58, mw = 300, mh = 104;
    roundRect(ctx, mx, my, mw, mh, 12); ctx.fillStyle = 'rgba(3,7,14,0.65)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1; ctx.stroke();
    K.tracePlot(ctx, mx + 8, my + 10, mw - 16, mh - 20, c.mini, { color: on ? c.col : withAlpha(c.col, 0.7), lw: 2.1, glow: on ? 8 : 0, fillAlpha: 0.12, samples: 160 });
    // artı / eksi
    text(ctx, '+', x + 350, y + 82, { size: 17, family: 'mono', weight: 700, color: COL.green });
    D.paragraph(ctx, c.pros, x + 370, y + 80, w - 394, { size: 12.2, color: 'rgba(220,232,247,0.78)', lh: 1.4, maxLines: 2 });
    text(ctx, '−', x + 350, y + 136, { size: 17, family: 'mono', weight: 700, color: COL.coral });
    D.paragraph(ctx, c.cons, x + 370, y + 134, w - 394, { size: 12.2, color: 'rgba(220,232,247,0.66)', lh: 1.4, maxLines: 2 });
    // alt not
    text(ctx, c.detail || '', x + 24, y + h - 18, { size: 11, family: 'mono', color: withAlpha(c.col, on ? 0.85 : 0.5) });
    if (on) K.meter(ctx, x + 24, y + h - 10, w - 48, 3, local / 3.4, { color: c.col });
  });
  const extras = [
    'AM: |z| — zarf yeterli, taşıyıcı güçlü olmalı',
    'SSB/CW: BFO fazı kilitli olmalı; küçük faz hatası sesi bozar',
    'FM: Δφ/Δt — genlik kırpılabilir (limiter)',
    'PLL: hem FM demodülasyonu hem taşıyıcı kurtarma',
  ];
  cards.forEach((c, i) => {
    const x = 60 + (i % 2) * 746, y = 186 + Math.floor(i / 2) * 250;
    text(ctx, extras[i], x + 24, y + 176, { size: 11.4, family: 'body', color: 'rgba(208,224,246,0.6)', maxWidth: 690 });
  });
  // alt şerit
  roundRect(ctx, 60, 692, 1480, 56, 16); ctx.fillStyle = 'rgba(9,15,27,0.78)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'AM → |z|', 86, 726, { size: 14, family: 'mono', weight: 700, color: COL.amber });
  text(ctx, 'FM → Δφ/Δt', 236, 726, { size: 14, family: 'mono', weight: 700, color: a });
  text(ctx, 'SSB → z · e^(−j2πf_c t)', 420, 726, { size: 14, family: 'mono', weight: 700, color: b });
  text(ctx, 'Seçim, bilginin hangi fiziksel nicelikte taşındığına bakar.', 1516, 726, { size: 12.4, family: 'body', color: 'rgba(220,232,247,0.7)', align: 'right' });
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
