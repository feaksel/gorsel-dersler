// Bölüm 04 — Spektrum ve Waterfall (4 sahne) — tüm spektrumlar gerçek FFT ile hesaplanır
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

const FS = 2.4e6; // sahne örnek hızı
const FFT_N = 256;
const RBW = FS / FFT_N; // 9375 Hz

function toneFrame(time, N, tones, noise = 0.05, seedBase = 1) {
  const iq = new Array(N);
  const tq = Math.floor(time * 16);
  for (let k = 0; k < N; k++) {
    let re = 0, im = 0;
    for (const [f, amp, ph0, rate] of tones) {
      const ph = TAU * f * k + ph0 + time * rate;
      re += amp * Math.cos(ph); im += amp * Math.sin(ph);
    }
    re += DSP.gauss(seedBase + tq * 1.37 + k * 2.11) * noise;
    im += DSP.gauss(seedBase + 500 + tq * 1.37 + k * 1.73) * noise;
    iq[k] = [re, im];
  }
  return iq;
}

// ---------- Sahne 1: FFT ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'FFT: Zamanı Frekansa Katlamak', 'N örneği N frekans kutusuna ayırmak: böl ve yönet.');
  const tones = [[-0.27, 0.85, 0.2, 0.9], [0.06, 1.0, 1.1, 0.6], [0.21, 0.55, 2.0, 1.2], [0.34, 0.32, 0.4, 0.8]];
  const iq = toneFrame(t, FFT_N, tones, 0.045, 100);
  const bins = DSP.spectrumDb(iq, { fftSize: FFT_N, window: 'hann' });
  const minDb = -80, maxDb = 4;
  const P = { x: 60, y: 186, w: 864, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'CANLI SPEKTRUM — GERÇEK 256 NOKTA FFT', null, a);
  const px = P.x + 58, py = P.y + 66, pw = P.w - 88, ph = 330;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb, maxDb, dbStep: 20, color: a, fLabels: ['−1,2 MHz', '0', '+1,2 MHz'], yLabel: 'dB' });
  K.spectrumPlot(ctx, px, py, pw, ph, bins, { minDb, maxDb, color: a, lw: 2.4, glow: 12, fillAlpha: 0.2 });
  // tepe işaretçileri
  const peaks = [];
  for (let i = 4; i < FFT_N - 4; i++) if (bins[i] > bins[i - 1] && bins[i] >= bins[i + 1] && bins[i] > -42) peaks.push({ i, v: bins[i] });
  peaks.slice(0, 6).forEach((pk, j) => {
    const x = px + (pk.i / (FFT_N - 1)) * pw, y = py + ph - clamp((pk.v - minDb) / (maxDb - minDb), 0, 1) * ph;
    const f = (pk.i - FFT_N / 2) * RBW;
    circle(ctx, x, y, 7, { stroke: COL.amber, lw: 1.6 });
    line(ctx, x, y, x, y - 24, { color: withAlpha(COL.amber, 0.6), lw: 1.2 });
    text(ctx, `${f >= 0 ? '+' : ''}${K.fmt(f / 1000, 1)} kHz`, x, y - 30, { size: 10.4, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
  });
  // okuma çipleri
  const chips = [
    ['ÖRNEK SAYISI N', '256', a],
    ['KUTU ARALIĞI Δf', `${K.fmt(RBW / 1000, 3)} kHz`, b],
    ['f_s', '2,4 MS/s', COL.amber],
    ['PENCERE', 'Hann', COL.green],
  ];
  chips.forEach(([l, v, c], i) => K.readout(ctx, P.x + 24 + i * 204, P.y + 436, 190, 64, l, v, { color: c }));
  text(ctx, 'Δf = f_s / N = 2.400.000 / 256 = 9375 Hz = 9,375 kHz. Her kutu 9,375 kHz genişliğindedir.', P.x + 24, P.y + P.h - 16, { size: 11.6, family: 'body', color: 'rgba(220,232,247,0.66)' });

  // Sağ üst: kelebek diyagramı (N=8 → 3 aşama)
  const Bp = { x: 948, y: 186, w: 592, h: 264 };
  K.frame(ctx, Bp.x, Bp.y, Bp.w, Bp.h, { corners: b });
  K.panelHead(ctx, Bp.x + 22, Bp.y + 30, 'KELEBEK — RADİX-2 FFT (N = 8)', 'Her aşama ikiliyi birleştirir: 3 aşama · 12 kelebek', b);
  const cols = 4, rows = 8;
  const nx0 = Bp.x + 46, nx1 = Bp.x + Bp.w - 44, ny0 = Bp.y + 84, nyGap = 19;
  const nodePos = (c, r) => [lerp(nx0, nx1, c / (cols - 1)), ny0 + r * nyGap];
  // bağlantı çizgileri: her aşama için çiftleri birleştir
  const stageOffsets = [1, 2, 4];
  for (let st = 0; st < 3; st++) {
    const d = stageOffsets[st];
    for (let r = 0; r < rows; r++) {
      for (const rr of [r, r ^ d]) {
        if (rr <= r) continue;
        const [x1, y1] = nodePos(st, r), [x2, y2] = nodePos(st + 1, rr);
        const [x3, y3] = nodePos(st, rr), [x4, y4] = nodePos(st + 1, r);
        line(ctx, x1, y1, x2, y2, { color: withAlpha(st % 2 ? a : b, 0.25), lw: 1.2 });
        line(ctx, x3, y3, x4, y4, { color: withAlpha(st % 2 ? a : b, 0.25), lw: 1.2 });
      }
    }
    // hareketli veri noktaları
    for (let r = 0; r < rows; r++) {
      const s = mod(t * 0.55 + r * 0.11 + st * 0.27, 1);
      const [x1, y1] = nodePos(st, r), [x2, y2] = nodePos(st + 1, r);
      const col = st % 2 ? a : b;
      D.glowDot(ctx, lerp(x1, x2, s), lerp(y1, y2, s), 2.2, col, 8, Math.sin(Math.PI * s));
    }
  }
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const [x, y] = nodePos(c, r);
    circle(ctx, x, y, c === 0 || c === cols - 1 ? 5 : 3.6, { fill: c === 0 ? '#0c1526' : c === cols - 1 ? withAlpha(COL.green, 0.85) : '#0c1526', stroke: withAlpha(c === cols - 1 ? COL.green : '#cfe3ff', 0.55), lw: 1.2 });
  }
  stageOffsets.forEach((d, st) => text(ctx, `aşama ${st + 1}`, (nodePos(st, 0)[0] + nodePos(st + 1, 0)[0]) / 2, ny0 + 7 * nyGap + 28, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center' }));
  text(ctx, 'X[k] = Σ x[n]·e^(−j2πkn/N)', Bp.x + 22, Bp.y + Bp.h - 14, { size: 12.5, family: 'mono', weight: 600, color: a });

  // Sağ alt: karmaşıklık karşılaştırması (gerçek sayılar)
  const Cp = { x: 948, y: 466, w: 592, h: 260 };
  K.frame(ctx, Cp.x, Cp.y, Cp.w, Cp.h, { corners: COL.amber });
  K.panelHead(ctx, Cp.x + 22, Cp.y + 30, 'İŞLEM YÜKÜ — N² vs (N/2)·log₂N', null, COL.amber);
  const Ns = [64, 256, 1024, 4096];
  const hi = Math.floor(t / 2.4) % Ns.length;
  const bx = Cp.x + 74, by = Cp.y + 58, bw = Cp.w - 110, bh = 134;
  const maxV = Ns[Ns.length - 1] ** 2;
  text(ctx, 'DFT: N²', bx + 8, by + 12, { size: 10.5, family: 'mono', weight: 700, color: COL.coral });
  text(ctx, 'FFT: (N/2)·log₂N', bx + 104, by + 12, { size: 10.5, family: 'mono', weight: 700, color: COL.green });
  Ns.forEach((N, i) => {
    const x = bx + i * (bw / Ns.length) + 14, cw = bw / Ns.length - 34;
    const vDirect = N * N, vFft = (N / 2) * Math.log2(N);
    const hD = Math.max(3, Math.sqrt(vDirect / maxV) * bh * 0.86);
    const hF = Math.max(3, Math.sqrt(vFft / maxV) * bh * 0.86);
    const on = i === hi;
    ctx.fillStyle = withAlpha(on ? COL.coral : 'rgba(255,122,107,0.5)', on ? 0.9 : 0.5);
    ctx.fillRect(x, by + bh - hD, cw / 2 - 2, hD);
    ctx.fillStyle = withAlpha(on ? COL.green : 'rgba(94,230,168,0.5)', on ? 0.9 : 0.5);
    ctx.fillRect(x + cw / 2 + 2, by + bh - hF, cw / 2 - 2, hF);
    text(ctx, `${N}`, x + cw / 2, by + bh + 20, { size: 11, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : 'rgba(208,224,246,0.55)', align: 'center' });
    if (on) {
      const xr = Math.round(vDirect).toLocaleString('tr-TR'), xf = Math.round(vFft).toLocaleString('tr-TR');
      text(ctx, `N=${N}: DFT ${xr} işlem · FFT ${xf} işlem → ${Math.round(vDirect / vFft)}× daha az`, Cp.x + Cp.w - 22, Cp.y + 64, { size: 10.4, family: 'mono', weight: 700, color: '#f4f8fd', align: 'right' });
    }
  });
  line(ctx, bx, by + bh, bx + bw, by + bh, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
  text(ctx, 'Yükseklik karekök ölçekli gösterilmiştir.', Cp.x + 22, Cp.y + Cp.h - 14, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.45)' });
}

// ---------- Sahne 2: Pencere Fonksiyonları ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Pencere Fonksiyonları ve Sızıntı', 'Keskin kenar yan lob üretir; pencere seçimi çözünürlük ile dinamik aralık takasıdır.');
  const N = 256;
  const fTone = (28.2 + 0.45 * Math.sin(t * 0.5)) / N; // kutu arası
  const fWeak = 49.0 / N;
  const tq = Math.floor(t * 16);
  const iq = new Array(N);
  for (let k = 0; k < N; k++) {
    const ph = TAU * fTone * k + t * 0.8;
    const re = 1.0 * Math.cos(ph) + 0.012 * Math.cos(TAU * fWeak * k + 0.4);
    const im = 1.0 * Math.sin(ph) + 0.012 * Math.sin(TAU * fWeak * k + 0.4);
    iq[k] = [re + DSP.gauss(300 + tq * 1.1 + k * 2.3) * 0.0005, im + DSP.gauss(800 + tq * 1.1 + k * 1.7) * 0.0005];
  }
  const wins = [
    { id: 'rect', name: 'DİKDÖRTGEN', col: COL.coral, note: 'En dar ana lob, en yüksek yan lob — zayıf komşuyu gizler!' },
    { id: 'hann', name: 'HANN', col: a, note: 'Dengeli seçim: yan loblar hızla düşer, ana lob iki katına çıkar.' },
    { id: 'blackmanHarris', name: 'BLACKMAN-HARRIS', col: b, note: 'Çok derin bastırma; ana lob daha geniş, yakın tonlar zor ayrılır.' },
  ];
  const minDb = -120, maxDb = 6;
  wins.forEach((w, i) => {
    const y = 186 + i * 160, h = 148;
    const P = { x: 60, y, w: 900, h };
    K.frame(ctx, P.x, P.y, P.w, P.h, { corners: w.col });
    const spec = DSP.spectrumDb(iq, { fftSize: N, window: w.id, centered: false });
    const half = N / 2;
    const bins = new Float64Array(half + 1);
    for (let k = 0; k <= half; k++) bins[k] = spec[k];
    const px = P.x + 58, py = P.y + 42, pw = P.w - 196, ph = h - 56;
    K.spectrumAxes(ctx, px, py, pw, ph, { minDb, maxDb, dbStep: 40, color: w.col, fLabels: null, yLabel: '', alpha: 0.95, centerLine: false });
    ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
    K.spectrumPlot(ctx, px, py, pw, ph, bins, { minDb, maxDb, color: w.col, lw: 2.2, glow: 8, fillAlpha: 0.14 });
    ctx.restore();
    // kutu eksen etiketleri (0..128 kutu)
    text(ctx, '0', px, py + ph + 14, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'left' });
    text(ctx, '64 kutu', px + pw / 2, py + ph + 14, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'center' });
    text(ctx, '128', px + pw, py + ph + 14, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
    // panel başlığı (solda)
    text(ctx, w.name, P.x + 18, P.y + 28, { size: 13, family: 'mono', weight: 700, color: w.col, ls: 0.8 });
    const info = DSP.WINDOWS[w.id];
    const envbw = (info.enbw * RBW) / 1000;
    const rows = [['ana lob', w.id === 'rect' ? '2 kutu' : w.id === 'hann' ? '4 kutu' : '8 kutu'], ['yan lob', `${K.fmt(info.sidelobeDb, 1)} dB`], ['ENBW', `${K.fmt(envbw, 2)} kHz`]];
    rows.forEach(([l, v], j) => {
      text(ctx, l, P.x + P.w - 124, P.y + 40 + j * 24, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)' });
      text(ctx, v, P.x + P.w - 16, P.y + 40 + j * 24, { size: 11.4, family: 'mono', weight: 700, color: '#f4f8fd', align: 'right' });
    });
    text(ctx, w.note, P.x + 18, P.y + h - 10, { size: 10.8, family: 'body', color: 'rgba(220,232,247,0.66)' });
  });
  // Sağ: çit etkisi kaybı ve karşılaştırma
  const R = { x: 980, y: 186, w: 560, h: 468 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'ÇİT ETKİSİ KAYBI (SCALLOPING)', 'Sinyal iki kutu arasına düşünce tepe okuması düşer', a);
  const offsets = []; // 0..0.5 kutu ofsetine göre tepe dB
  const scallop = {};
  wins.forEach((w) => {
    const curve = [];
    for (let o = 0; o <= 10; o++) {
      const off = (o / 10) * 0.5;
      const tmp = new Array(N);
      for (let k = 0; k < N; k++) { const ph = TAU * ((28 + off) / N) * k; tmp[k] = [Math.cos(ph), Math.sin(ph)]; }
      const sp = DSP.spectrumDb(tmp, { fftSize: N, window: w.id, centered: false });
      let mx = -999; for (let k = 20; k < 40; k++) if (sp[k] > mx) mx = sp[k];
      curve.push(mx);
    }
    scallop[w.id] = curve;
  });
  const gx = R.x + 58, gy = R.y + 68, gw = R.w - 90, gh = 150;
  // eksen
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  for (const d of [0, -1, -2, -3, -4]) text(ctx, `${d}`, gx - 8, gy + (d / -4) * gh + 4, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
  wins.forEach((w) => {
    const curve = scallop[w.id];
    ctx.save(); ctx.beginPath();
    curve.forEach((v, i) => { const xx = gx + (i / 10) * gw, yy = gy + gh - ((clamp(v, -4, 0) + 4) / 4) * gh; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); });
    ctx.strokeStyle = w.col; ctx.lineWidth = 2.3; ctx.stroke(); ctx.restore();
    const loss = curve[5];
    text(ctx, `${K.fmt(loss, 2)} dB`, gx + gw * 0.5, gy + gh - ((clamp(loss, -4, 0) + 4) / 4) * gh - 8, { size: 10.2, family: 'mono', weight: 700, color: w.col, align: 'center' });
  });
  text(ctx, '0 kutu', gx, gy + gh + 16, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  text(ctx, '0,5 kutu (en kötü)', gx + gw, gy + gh + 16, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  text(ctx, 'Δf pikseli 0,5 kutu kaydığında tepe kaybı (dB)', gx, gy - 8, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  // alt karşılaştırma satırları
  const rows = [
    ['Dikdörtgen', 'En iyi çözünürlük · yüksek sızıntı', COL.coral],
    ['Hann', 'Genel amaçlı spektrum izleme', a],
    ['Blackman-Harris', 'Zayıf sinyal avı · düşük sızıntı', b],
  ];
  rows.forEach(([n, d, c], i) => {
    const yy = R.y + 300 + i * 50;
    roundRect(ctx, R.x + 22, yy, R.w - 44, 40, 10); ctx.fillStyle = withAlpha(c, 0.075); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    D.roundRect(ctx, R.x + 32, yy + 12, 3, 16, 1.5); ctx.fillStyle = c; ctx.fill();
    text(ctx, n, R.x + 44, yy + 25, { size: 13, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, d, R.x + R.w - 34, yy + 25, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.62)', align: 'right' });
  });
  text(ctx, 'Pencere, FFT’den önce örneklere çarpılan yumuşak bir zarftır.', R.x + 22, R.y + R.h - 14, { size: 11, family: 'body', color: 'rgba(208,224,246,0.6)' });
}

// ---------- Sahne 3: Güç, Desibel ve Ortalama ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Güç, Desibel ve Ortalama', 'Logaritmik ölçek, RBW ve ortalama: gürültüyü tanımak ve yumuşatmak.');
  const N = 128, minDb = -88, maxDb = -8;
  const baseFrames = Math.floor(t * 10);
  const avgK = 1 + Math.floor((0.5 - 0.5 * Math.cos(t * 0.38)) * 36); // 1..37
  const makeSpec = (frameIdx) => {
    const iq = new Array(N);
    for (let k = 0; k < N; k++) {
      const tone = 0.72 * Math.cos(TAU * 0.18 * k + 0.3 + frameIdx * 0.02) + 0.28 * Math.cos(TAU * (-0.3) * k + 1.1);
      const re = tone + DSP.gauss(1000 + frameIdx * 7.3 + k * 2.1) * 0.26;
      const im = DSP.gauss(3000 + frameIdx * 7.3 + k * 1.7) * 0.26;
      iq[k] = [re, im];
    }
    return DSP.spectrumDb(iq, { fftSize: N, window: 'hann' });
  };
  const raw = makeSpec(baseFrames);
  // güç ortalaması (dB değil lineer güç)
  const acc = new Float64Array(N);
  for (let j = 0; j < avgK; j++) {
    const sp = j === 0 ? raw : makeSpec(baseFrames - j);
    for (let k = 0; k < N; k++) acc[k] += Math.pow(10, sp[k] / 10);
  }
  const avg = new Float64Array(N);
  for (let k = 0; k < N; k++) avg[k] = 10 * Math.log10(acc[k] / avgK);
  // gürültü bölgesi istatistikleri (sinyal bölgeleri dışındaki kutular)
  const isNoiseBin = (k) => { const f = Math.abs(k - N / 2); return f > 12 && f < 58; };
  const stats = (sp) => {
    const vals = []; for (let k = 0; k < N; k++) if (isNoiseBin(k)) vals.push(sp[k]);
    const mean = vals.reduce((x, y) => x + y, 0) / vals.length;
    const sd = Math.sqrt(vals.reduce((x, y) => x + (y - mean) ** 2, 0) / vals.length);
    return { mean, sd };
  };
  const stRaw = stats(raw), stAvg = stats(avg);

  const P = { x: 60, y: 186, w: 900, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'GÜRÜLTÜLÜ SPEKTRUM — TEK KARE vs ORTALAMA', 'Ortalama gürültüyü yok etmez; dalgalanmasını azaltır.', a);
  const px = P.x + 58, py = P.y + 68, pw = P.w - 88, ph = 300;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb, maxDb, dbStep: 20, color: a, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, px, py, pw, ph, raw, { minDb, maxDb, color: COL.coral, lw: 1.2, glow: 0, fill: false, alpha: 0.5 });
  K.spectrumPlot(ctx, px, py, pw, ph, avg, { minDb, maxDb, color: a, lw: 2.5, glow: 12, fillAlpha: 0.16 });
  // gürültü tabanı çizgileri
  const yRaw = py + ph - ((clamp(stRaw.mean, minDb, maxDb) - minDb) / (maxDb - minDb)) * ph;
  const yAvg = py + ph - ((clamp(stAvg.mean, minDb, maxDb) - minDb) / (maxDb - minDb)) * ph;
  line(ctx, px, yRaw, px + pw, yRaw, { color: withAlpha(COL.coral, 0.65), lw: 1.2, dash: [4, 5] });
  line(ctx, px, yAvg, px + pw, yAvg, { color: withAlpha(a, 0.8), lw: 1.3, dash: [6, 5] });
  text(ctx, `tek kare: ort. ${K.fmt(stRaw.mean, 1)} dB · σ ${K.fmt(stRaw.sd, 2)} dB`, px + pw - 8, py + 16, { size: 10.2, family: 'mono', weight: 600, color: COL.coral, align: 'right' });
  text(ctx, `ortalama (K=${avgK}): ort. ${K.fmt(stAvg.mean, 1)} dB · σ ${K.fmt(stAvg.sd, 2)} dB`, px + pw - 8, py + 33, { size: 10.2, family: 'mono', weight: 700, color: a, align: 'right' });
  // lejant
  line(ctx, P.x + 24, P.y + P.h - 76, P.x + 54, P.y + P.h - 76, { color: COL.coral, lw: 2, alpha: 0.8 });
  text(ctx, 'tek FFT karesi', P.x + 62, P.y + P.h - 72, { size: 11.4, family: 'mono', color: 'rgba(220,232,247,0.75)' });
  line(ctx, P.x + 190, P.y + P.h - 76, P.x + 220, P.y + P.h - 76, { color: a, lw: 2.6 });
  text(ctx, `üstel ortalama (K = ${avgK})`, P.x + 228, P.y + P.h - 72, { size: 11.4, family: 'mono', color: 'rgba(220,232,247,0.75)' });
  text(ctx, 'y[n] = α·x[n] + (1 − α)·y[n−1],  α = 1/K', P.x + 24, P.y + P.h - 38, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Güç ortalaması lineer güçte yapılır; dB üzerinden ortalama almak yanlış sonuç verir.', P.x + 24, P.y + P.h - 14, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.6)' });

  // Sağ üst: ısıl gürültü tabanı
  const R1 = { x: 984, y: 186, w: 556, h: 258 };
  K.frame(ctx, R1.x, R1.y, R1.w, R1.h, { corners: COL.amber });
  K.panelHead(ctx, R1.x + 22, R1.y + 30, 'GÜRÜLTÜ TABANI — kTB + NF', 'N = −174 dBm/Hz + 10·log₁₀(B) + NF', COL.amber);
  const bwExp = 2.3 * (0.5 + 0.5 * Math.sin(t * 0.42)); // kHz 1..200 (10^0 .. 10^2.3)
  const bwKHz = Math.pow(10, bwExp);
  const NF = 7;
  const floor = -174 + 10 * Math.log10(bwKHz * 1000) + NF;
  K.bigStat(ctx, R1.x + 24, R1.y + 72, 'ÇÖZÜNÜRLÜK BANDI (RBW)', bwKHz < 10 ? K.fmt(bwKHz, 2) : K.fmt(bwKHz, 0), 'kHz', { color: a, size: 28 });
  K.bigStat(ctx, R1.x + 300, R1.y + 72, 'GÜRÜLTÜ TABANI', K.fmt(floor, 1), 'dBm', { color: COL.amber, size: 28 });
  K.meter(ctx, R1.x + 24, R1.y + 154, R1.w - 48, 8, bwExp / 2.3, { color: COL.amber });
  text(ctx, '10 kHz → −174 + 40 + 7 = −127,0 dBm', R1.x + 24, R1.y + 190, { size: 11.2, family: 'mono', color: 'rgba(208,224,246,0.62)' });
  text(ctx, '200 kHz → −174 + 53 + 7 = −114,0 dBm', R1.x + 24, R1.y + 212, { size: 11.2, family: 'mono', color: 'rgba(208,224,246,0.62)' });
  text(ctx, 'Bant 10 kat genişlerse taban +10 dB yükselir.', R1.x + 24, R1.y + R1.h - 16, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.6)' });

  // Sağ alt: ortalama sayısı ve dalgalanma
  const R2 = { x: 984, y: 462, w: 556, h: 264 };
  K.frame(ctx, R2.x, R2.y, R2.w, R2.h, { corners: b });
  K.panelHead(ctx, R2.x + 22, R2.y + 30, 'ORTALAMA SAYISI K — DALGALANMA', null, b);
  K.bigStat(ctx, R2.x + 24, R2.y + 68, 'AKTİF ORTALAMA', `K = ${avgK}`, '', { color: b, size: 30 });
  const mcx = R2.x + R2.w - 110, mcy = R2.y + 138, mr = 62;
  K.ring(ctx, mcx, mcy, mr, clamp(avgK / 37, 0.02, 1), { color: b, lw: 9 });
  text(ctx, 'α = 1/K', mcx, mcy - 2, { size: 12, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center' });
  text(ctx, K.fmt(1 / avgK, 3), mcx, mcy + 18, { size: 12, family: 'mono', color: b, align: 'center' });
  // std karşılaştırma çubukları
  const barsX = R2.x + 24, barsY = R2.y + 148;
  text(ctx, 'dB dalgalanması σ', barsX, barsY, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  text(ctx, `tek kare ${K.fmt(stRaw.sd, 2)} dB`, barsX, barsY + 24, { size: 11.2, family: 'mono', color: COL.coral });
  K.meter(ctx, barsX + 116, barsY + 16, 150, 8, clamp(stRaw.sd / 5, 0.03, 1), { color: COL.coral });
  text(ctx, `ort. K=${avgK} → ${K.fmt(stAvg.sd, 2)} dB`, barsX, barsY + 50, { size: 11.2, family: 'mono', color: a });
  K.meter(ctx, barsX + 140, barsY + 42, 126, 8, clamp(stAvg.sd / 5, 0.02, 1), { color: a });
  text(ctx, 'K büyüdükçe taban aynı kalır, tırtık azalır.', R2.x + 24, R2.y + R2.h - 16, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.6)' });
}

// ---------- Sahne 4: Waterfall ve Sinyal Tespiti ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Waterfall ve Sinyal Tespiti', 'Zamanı renk satırlarına yaz; eşiği aşanı otomatik işaretle.');
  const N = 128;
  const hopF = (time) => { const seg = Math.floor(time * 0.55) % 4; return [-0.44, -0.37, -0.3, -0.42][seg]; };
  const makeBand = (time) => {
    const iq = new Array(N);
    const tq = Math.floor(time * 18);
    const burstOn = mod(time * 0.36, 1) < 0.32;
    const burstEnv = burstOn ? Math.min(1, mod(time * 0.36, 1) * 14, (0.32 - mod(time * 0.36, 1)) * 14) : 0;
    const fHop = hopF(time);
    const fChirp = 0.33 - 0.045 + 0.045 * Math.sin(time * 0.75);
    for (let k = 0; k < N; k++) {
      let re = 0.78 * Math.cos(TAU * 0.14 * k + 0.3 + time * 0.5);
      let im = 0.78 * Math.sin(TAU * 0.14 * k + 0.3 + time * 0.5);
      if (burstEnv > 0.01) { const p = TAU * fHop * k + time * 4.1; re += 0.95 * burstEnv * Math.cos(p); im += 0.95 * burstEnv * Math.sin(p); }
      const pc = TAU * fChirp * k + 0.9 * Math.sin(time * 1.3);
      re += 0.42 * Math.cos(pc); im += 0.42 * Math.sin(pc);
      re += DSP.gauss(500 + tq * 1.7 + k * 2.3) * 0.1; im += DSP.gauss(900 + tq * 1.7 + k * 1.9) * 0.1;
      iq[k] = [re, im];
    }
    return iq;
  };
  const spec = DSP.spectrumDb(makeBand(t), { fftSize: N, window: 'hann' });
  const rows = K.waterfallRows(t, { nBins: N, nRows: 42, dt: 0.065, window: 'hann', makeFrame: makeBand });
  // gürültü tabanı = medyan; eşik = medyan + 9 dB
  const sorted = Array.from(spec).sort((x, y) => x - y);
  const median = sorted[Math.floor(N * 0.5)];
  const threshold = median + 9.5;
  const dets = [];
  for (let i = 2; i < N - 2; i++) if (spec[i] > threshold && spec[i] >= spec[i - 1] && spec[i] > spec[i + 1]) dets.push({ i, db: spec[i] });
  const minDb = -88, maxDb = -18;

  // Sol: spektrum + waterfall hizalı
  const P = { x: 60, y: 186, w: 900, h: 160 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 22, P.y + 28, 'SPEKTRUM — ANLIK FOTOĞRAF', 'fs 2,4 MS/s · N 128 · RBW 18,75 kHz', a, 1);
  const px = P.x + 58, py = P.y + 50, pw = P.w - 112, ph = 92;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb, maxDb, dbStep: 20, color: a, fLabels: null, yLabel: '' });
  K.spectrumPlot(ctx, px, py, pw, ph, spec, { minDb, maxDb, color: a, lw: 2.2, glow: 9, fillAlpha: 0.18 });
  const yTh = K.hLine(ctx, px, py, pw, ph, threshold, { minDb, maxDb, color: COL.amber, lw: 1.5, label: `eşik ${K.fmt(threshold, 1)} dB`, labelSide: 'right' });
  const yMed = K.hLine(ctx, px, py, pw, ph, median, { minDb, maxDb, color: 'rgba(208,224,246,0.45)', lw: 1.1, label: null, dash: [3, 5] });
  // tespit işaretleri
  dets.forEach((d) => {
    const x = px + (d.i / (N - 1)) * pw, y = py + ph - clamp((d.db - minDb) / (maxDb - minDb), 0, 1) * ph;
    line(ctx, x, py, x, py + ph, { color: withAlpha(COL.amber, 0.3), lw: 1, dash: [2, 4] });
    ctx.save(); ctx.translate(x, y - 10); ctx.rotate(Math.PI / 4); ctx.fillStyle = COL.amber; ctx.fillRect(-3.6, -3.6, 7.2, 7.2); ctx.restore();
  });

  const W = { x: 60, y: 360, w: 900, h: 366 };
  K.frame(ctx, W.x, W.y, W.w, W.h, { corners: b });
  K.panelHead(ctx, W.x + 22, W.y + 28, 'WATERFALL — ZAMANIN FİLMİ', 'Yeni satır üstte · zaman aşağı akar', b, 1);
  const wx = W.x + 58, wy = W.y + 62, ww = W.w - 112, wh = 268;
  const wfMin = -46, wfMax = -10;
  K.drawWaterfall(ctx, wx, wy, ww, wh, rows, { minDb: wfMin, maxDb: wfMax, border: 'rgba(255,255,255,0.12)' });
  // eşik çizgisi waterfall üstünde (aynı ölçek)
  const thY = wy + wh * (1 - clamp((threshold - wfMin) / (wfMax - wfMin), 0, 1));
  line(ctx, wx, thY, wx + ww, thY, { color: withAlpha(COL.amber, 0.45), lw: 1, dash: [5, 6] });
  text(ctx, '−1,2 MHz', wx, wy + wh + 17, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  text(ctx, '0', wx + ww / 2, wy + wh + 17, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  text(ctx, '+1,2 MHz', wx + ww, wy + wh + 17, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  text(ctx, 'yeni', wx + ww + 2, wy + 10, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  text(ctx, 'eski', wx + ww + 2, wy + wh - 4, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)' });

  // Sağ: gürültü tabanı, eşik, tespit günlüğü
  const R = { x: 984, y: 186, w: 556, h: 540 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.amber });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'ENERJİ TESPİTİ — EŞİK KARARI', null, COL.amber);
  const ros = [
    ['Tahmini gürültü tabanı (medyan)', `${K.fmt(median, 1)} dB`],
    ['Eşik = taban + 9,5 dB', `${K.fmt(threshold, 1)} dB`],
    ['Şu anki tespit sayısı', `${dets.length}`],
    ['Sahte alarm olasılığı (teorik)', `${K.fmt(Math.exp(-Math.pow(10, 9.5 / 10)) * 100, 2)}%`],
  ];
  ros.forEach(([l, v], i) => {
    const yy = R.y + 62 + i * 42;
    roundRect(ctx, R.x + 22, yy, R.w - 44, 34, 9); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
    text(ctx, l, R.x + 34, yy + 22, { size: 11.4, family: 'body', color: 'rgba(208,224,246,0.66)' });
    text(ctx, v, R.x + R.w - 34, yy + 22, { size: 12.2, family: 'mono', weight: 700, color: i === 2 ? COL.amber : '#f4f8fd', align: 'right' });
  });
  // tespit listesi
  text(ctx, 'ANLIK TESPİTLER', R.x + 24, R.y + 252, { size: 10.5, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.5)', ls: 1.1 });
  if (dets.length === 0) {
    text(ctx, 'Eşiği aşan tepe yok — yalnızca gürültü.', R.x + 24, R.y + 280, { size: 12, family: 'body', color: COL.green });
  } else {
    dets.slice(0, 5).forEach((d, i) => {
      const f = (d.i - N / 2) * (FS / N);
      const yy = R.y + 266 + i * 34;
      roundRect(ctx, R.x + 22, yy, R.w - 44, 28, 8); ctx.fillStyle = 'rgba(251,191,36,0.08)'; ctx.fill(); ctx.strokeStyle = withAlpha(COL.amber, 0.25); ctx.lineWidth = 1; ctx.stroke();
      ctx.save(); ctx.translate(R.x + 40, yy + 14); ctx.rotate(Math.PI / 4); ctx.fillStyle = COL.amber; ctx.fillRect(-3.4, -3.4, 6.8, 6.8); ctx.restore();
      text(ctx, `${f >= 0 ? '+' : ''}${K.fmt(f / 1000, 2)} kHz`, R.x + 56, yy + 19, { size: 12, family: 'mono', weight: 700, color: '#f4f8fd' });
      text(ctx, `${K.fmt(d.db, 1)} dB  (+${K.fmt(d.db - median, 1)} dB)`, R.x + R.w - 34, yy + 19, { size: 11.2, family: 'mono', color: 'rgba(220,232,247,0.72)', align: 'right' });
    });
  }
  // lejant / öğretici not
  const notes = [
    [a, 'Sabit taşıyıcı: waterfall’da düz dikey çizgi'],
    [b, 'Atlamalı paket: kesikli, yanıp sönen izler'],
    [COL.green, 'Yavaş chirp: dalgalanan eğri'],
  ];
  notes.forEach(([c, txt2], i) => {
    const yy = R.y + 436 + i * 26;
    line(ctx, R.x + 24, yy - 4, R.x + 46, yy - 4, { color: c, lw: 3 });
    text(ctx, txt2, R.x + 54, yy, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.7)' });
  });
  text(ctx, 'Eşik düşerse sahte alarm, yükselirse kaçırma artar.', R.x + 24, R.y + R.h - 14, { size: 11.2, family: 'body', weight: 600, color: 'rgba(208,224,246,0.62)' });
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
