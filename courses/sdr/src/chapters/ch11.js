// Bölüm 11 — Spektrum İzleme, Yön Bulma, Test (5 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: Enerji Tespiti ve Eşik ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Enerji Tespiti ve Eşik', 'Gürültü tabanının üstüne pay koy: yanlış alarm ile kaçırma arasındaki ödünleşim.');
  const N = 128, FS = 2.4e6, minDb = -78, maxDb = 6;
  const tf = Math.floor(t * 14);
  const margin = 8.5 + 5.5 * Math.sin(t * 0.36); // 3..14 dB
  const iq = new Array(N);
  for (let k = 0; k < N; k++) {
    let re = 0.24 * Math.cos(TAU * (-0.2) * k + 0.4 + t * 0.4); // zayıf ton
    let im = 0.24 * Math.sin(TAU * (-0.2) * k + 0.4 + t * 0.4);
    re += 0.9 * Math.cos(TAU * 0.14 * k + 0.7); im += 0.9 * Math.sin(TAU * 0.14 * k + 0.7);
    const burst = mod(t * 0.4, 1) < 0.4 ? 0.7 : 0;
    if (burst) { re += burst * Math.cos(TAU * 0.34 * k + t * 3); im += burst * Math.sin(TAU * 0.34 * k + t * 3); }
    re += DSP.gauss(400 + tf * 1.7 + k * 2.3) * 0.11; im += DSP.gauss(800 + tf * 1.7 + k * 1.9) * 0.11;
    iq[k] = [re, im];
  }
  const spec = DSP.spectrumDb(iq, { fftSize: N, window: 'hann' });
  const noiseBins = [];
  for (let k = 0; k < N; k++) { const f = k - N / 2; if (Math.abs(f) > 8 && Math.abs(Math.abs(f) - 26) > 3 && Math.abs(f - 18) > 4 && Math.abs(f - 44) > 4) noiseBins.push(spec[k]); }
  const meanPower = noiseBins.reduce((s, d) => s + Math.pow(10, d / 10), 0) / noiseBins.length;
  const meanDb = 10 * Math.log10(meanPower);
  const thrDb = meanDb + margin;
  const pfa = Math.exp(-Math.pow(10, margin / 10));
  // tespitler: eşiği aşan yerel tepeler
  const dets = [];
  for (let i = 2; i < N - 2; i++) if (spec[i] > thrDb && spec[i] >= spec[i - 1] && spec[i] > spec[i + 1]) dets.push(i);
  // zayıf ton bin = −0.2*128 = −25.6 → merkezli 64−25.6 ≈ 38.4 → kutular 38–39
  const weakMax = Math.max(spec[37], spec[38], spec[39], spec[40]);
  const weakDet = weakMax > thrDb;
  const falseAlarms = dets.filter((i) => Math.abs(i - 64 + 26) > 4 && Math.abs(i - 64 - 18) > 4 && Math.abs(i - 64 - 44) > 4).length;

  const P = { x: 60, y: 186, w: 880, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'SPEKTRUM + EŞİK — GERÇEK FFT', `Gürültü ort. ${K.fmt(meanDb, 1)} dB · eşik = taban + ${K.fmt(margin, 1)} dB`, a);
  const px = P.x + 58, py = P.y + 68, pw = P.w - 88, ph = 330;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb, maxDb, dbStep: 20, color: a, fLabels: ['−1,2 MHz', '0', '+1,2 MHz'], yLabel: 'dB' });
  K.spectrumPlot(ctx, px, py, pw, ph, spec, { minDb, maxDb, color: a, lw: 2.2, glow: 10, fillAlpha: 0.18 });
  const yThr = K.hLine(ctx, px, py, pw, ph, thrDb, { minDb, maxDb, color: COL.amber, lw: 1.8, label: `eşik ${K.fmt(thrDb, 1)} dB`, labelSide: 'right' });
  K.hLine(ctx, px, py, pw, ph, meanDb, { minDb, maxDb, color: 'rgba(208,224,246,0.5)', lw: 1.2, dash: [4, 5], label: null });
  // tespit işaretleri
  dets.forEach((i) => {
    const x = px + (i / (N - 1)) * pw, y = py + ph - clamp((spec[i] - minDb) / (maxDb - minDb), 0, 1) * ph;
    ctx.save(); ctx.translate(x, y - 10); ctx.rotate(Math.PI / 4); ctx.fillStyle = COL.amber; ctx.fillRect(-3.6, -3.6, 7.2, 7.2); ctx.restore();
  });
  // zayıf ton işareti
  const wx = px + (38.4 / (N - 1)) * pw;
  circle(ctx, wx, py + ph - clamp((weakMax - minDb) / (maxDb - minDb), 0, 1) * ph, 14 + 3 * Math.sin(t * 6), { stroke: weakDet ? COL.green : COL.coral, lw: 2 });
  tag(ctx, wx, py + 26, weakDet ? 'zayıf ton yakalandı ✓' : 'zayıf ton eşik altında', { color: weakDet ? COL.green : COL.coral, bg: 'rgba(6,11,22,0.88)', border: withAlpha(weakDet ? COL.green : COL.coral, 0.5), size: 10, align: 'center', upper: false });
  tag(ctx, px + (18 + 64) / (N - 1) * pw, py + 50, 'güçlü ton', { color: a, bg: 'rgba(6,11,22,0.88)', border: withAlpha(a, 0.4), size: 10, align: 'center', upper: false });
  const ros = [['EŞİK PAYI', `${K.fmt(margin, 1)} dB`, COL.amber], ['TEORİK Pfa', `${K.fmt(pfa * 100, 2)}%`, pfa > 0.02 ? COL.coral : COL.green], ['TESPİT', `${dets.length} tepe`, a], ['SAHTE ALARM', `${falseAlarms}`, falseAlarms ? COL.coral : COL.green]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, P.x + 24 + i * 212, P.y + 446, 198, 62, l, v, { color: c }));
  text(ctx, 'Gürültü gücü üstel dağılır: Pfa = exp(−eşik / ortalama güç). Eşik düşerse sahte alarm artar.', P.x + 24, P.y + P.h - 14, { size: 11.2, family: 'mono', color: 'rgba(208,224,246,0.58)' });

  // Sağ üst: gürültü gücü histogramı (log ölçek) + eşik
  const R = { x: 964, y: 186, w: 576, h: 260 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'GÜRÜLTÜ GÜCÜ DAĞILIMI — EŞİK ve Pfa', 'Yatay: güç / ortalama (log) · dikey: gözlenen sıklık', b);
  const gx = R.x + 48, gy = R.y + 70, gw = R.w - 76, gh = 130;
  // histogram: dB değerleri meanDb−12 .. thrDb+8
  const hMin = meanDb - 10, hMax = meanDb + 22, nH = 28;
  const hist = new Array(nH).fill(0);
  noiseBins.forEach((d) => { const i = Math.floor(((d - hMin) / (hMax - hMin)) * nH); if (i >= 0 && i < nH) hist[i]++; });
  const maxH = Math.max(1, ...hist);
  const hx = (i) => gx + (i / nH) * gw;
  for (let i = 0; i < nH; i++) {
    const db = hMin + ((i + 0.5) / nH) * (hMax - hMin);
    const hh = (hist[i] / maxH) * gh;
    const above = db > thrDb;
    ctx.fillStyle = above ? withAlpha(COL.coral, 0.55) : withAlpha(b, 0.5);
    ctx.fillRect(hx(i) + 2, gy + gh - hh, gw / nH - 4, Math.max(2, hh));
  }
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  const thrX = gx + ((thrDb - hMin) / (hMax - hMin)) * gw;
  line(ctx, thrX, gy, thrX, gy + gh, { color: COL.amber, lw: 2, dash: [5, 4] });
  text(ctx, `eşik +${K.fmt(margin, 1)} dB`, thrX + 8, gy + 16, { size: 10.4, family: 'mono', weight: 700, color: COL.amber });
  text(ctx, 'Pfa alanı', Math.min(gx + gw - 50, thrX + 50), gy + gh - 12, { size: 10.2, family: 'mono', weight: 700, color: COL.coral, align: 'center' });
  text(ctx, `ort. taban ${K.fmt(meanDb, 1)} dB`, gx, gy + gh + 20, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  text(ctx, `+${K.fmt(margin, 1)} dB → Pfa ≈ %${K.fmt(pfa * 100, 2)}`, gx + gw, gy + gh + 20, { size: 10.8, family: 'mono', weight: 700, color: COL.amber, align: 'right' });
  text(ctx, 'Eşik yükseldikçe kuyruk kısalır: sahte alarm düşer, ama zayıf ton kaybolur.', R.x + 22, R.y + R.h - 14, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.6)' });

  // Sağ alt: CFAR ve kavramlar
  const Q = { x: 964, y: 466, w: 576, h: 260 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'CFAR ve DAHA İYİ TESPİT', null, COL.green);
  // CFAR görseli: test kutusu + komşu referans kutuları
  const cx0 = Q.x + 30, cy0 = Q.y + 62;
  for (let i = 0; i < 13; i++) {
    const x = cx0 + i * 24, y = cy0, hh = 18 + 26 * Math.abs(Math.sin(i * 1.3 + t)) * (i === 6 ? 1.8 : 0.6);
    roundRect(ctx, x, y + 46 - hh, 18, hh, 3);
    ctx.fillStyle = i === 6 ? withAlpha(COL.amber, 0.85) : (i < 4 || i > 8) ? withAlpha(b, 0.42) : withAlpha(a, 0.32); ctx.fill();
  }
  circle(ctx, cx0 + 6 * 24 + 9, cy0 + 20, 22, { stroke: COL.amber, lw: 1.8 });
  text(ctx, 'test', cx0 + 6 * 24 + 9, cy0 + 68, { size: 9.4, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
  text(ctx, 'komşu hücreler → gürültü kestirimi → uyarlanır eşik', cx0 + 13 * 24 + 14, cy0 + 20, { size: 10.8, family: 'body', color: 'rgba(220,232,247,0.72)', maxWidth: Q.x + Q.w - (cx0 + 13 * 24) - 36 });
  text(ctx, 'CFAR: eşik = ortam gürültüsü × çarpan', cx0 + 13 * 24 + 14, cy0 + 44, { size: 10.6, family: 'mono', weight: 600, color: COL.green, maxWidth: Q.x + Q.w - (cx0 + 13 * 24) - 36 });
  const pros = [['Enerji dedektörü', 'hızlı, modülasyon bilgisi gerektirmez'], ['Eşleşen filtre', 'bilinen preamble/şablonla korelasyon'], ['Döngüsel özellik', 'modülasyon imzasını sezgisel ayırır']];
  pros.forEach(([k, v], i) => {
    const yy = Q.y + 144 + i * 34;
    text(ctx, k, Q.x + 24, yy, { size: 11.4, family: 'mono', weight: 700, color: i === 0 ? COL.green : a });
    text(ctx, v, Q.x + 164, yy, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.62)' });
  });
}

// ---------- Sahne 2: Spektrum İzleme ve Tarama ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Spektrum İzleme ve Tarama', 'Dwell, RBW ve adım sayısı tarama süresini belirler; waterfall geçmişi gösterir.');
  const chCount = 8, chW = 2.5, fStart = 88.0; // MHz, 88–108
  const stations = [true, false, true, true, false, true, false, false];
  const levels = [0.9, 0, 0.55, 0.75, 0, 0.4, 0, 0];
  const active = Math.floor(t * 0.95) % chCount;
  const dwell = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.4)); // 0.55..1.0 (keyfi birim, görsel)
  const occupancy = [0.78, 0.12, 0.52, 0.66, 0.18, 0.44, 0.1, 0.08];

  // Üst: 88–108 MHz genel bakış
  const P = { x: 60, y: 186, w: 1480, h: 148 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 22, P.y + 28, 'GENİŞ BANT GENEL BAKIŞ — 88–108 MHz (20 MHz)', `Tarama penceresi: 2,4 MS/s · kanal ${chW} MHz`, a);
  const gx = P.x + 36, gy = P.y + 66, gw = P.w - 72, gh = 50;
  for (let i = 0; i < chCount; i++) {
    const x = gx + (i / chCount) * gw, w = gw / chCount;
    const on = i === active;
    D.roundRect(ctx, x + 2, gy, w - 4, gh, 8);
    ctx.fillStyle = on ? withAlpha(COL.amber, 0.22) : stations[i] ? withAlpha(a, 0.15) : 'rgba(255,255,255,0.035)'; ctx.fill();
    ctx.strokeStyle = on ? COL.amber : 'rgba(255,255,255,0.1)'; ctx.lineWidth = on ? 2 : 1; ctx.stroke();
    // sinyal seviyesi
    if (stations[i]) {
      const hh = 10 + 28 * levels[i] * (0.9 + 0.1 * Math.sin(t * 4 + i));
      ctx.fillStyle = withAlpha(on ? COL.amber : a, 0.8); ctx.fillRect(x + w / 2 - 8, gy + gh - hh - 3, 16, hh);
    }
    text(ctx, `${K.fmt(fStart + i * chW, 1)}`, x + w / 2, gy + gh + 18, { size: 9.8, family: 'mono', color: on ? COL.amber : 'rgba(208,224,246,0.5)', align: 'center' });
    if (on) {
      // tarama penceresi
      const span = (2.4 / 20) * gw;
      const cxw = x + w / 2;
      ctx.save(); ctx.strokeStyle = COL.amber; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.strokeRect(clamp(cxw - span / 2, gx, gx + gw - span), gy - 8, span, gh + 16); ctx.restore();
      text(ctx, 'tarama penceresi', clamp(cxw, gx + 60, gx + gw - 60), gy - 12, { size: 9.4, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
    }
  }
  // akış oku
  const scanPos = mod(t * 0.095, 1);
  D.glowDot(ctx, gx + scanPos * gw, gy + gh + 32, 4, COL.amber, 10, 0.9);

  // Sol alt: aktif kanalın yakın plan spektrumu (gerçek FFT)
  const L = { x: 60, y: 352, w: 790, h: 374 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: b });
  K.panelHead(ctx, L.x + 22, L.y + 30, `YAKIN PLAN — KANAL ${active + 1} (${K.fmt(fStart + active * chW, 1)} MHz)`, stations[active] ? 'Sinyal var: taşıyıcı + yan bantlar' : 'Yalnızca gürültü tabanı', stations[active] ? b : 'rgba(208,224,246,0.6)');
  const N = 256, minDb = -86, maxDb = 6;
  const tf = Math.floor(t * 16);
  const iq = new Array(N);
  for (let k = 0; k < N; k++) {
    let re = 0, im = 0;
    if (stations[active]) {
      const lv = levels[active];
      re += lv * Math.cos(TAU * 0.04 * k + 0.3 + t * 0.4) + lv * 0.65 * Math.cos(TAU * 0.1 * k + t * 1.2) + lv * 0.45 * Math.cos(TAU * -0.12 * k + 0.8);
      im += lv * Math.sin(TAU * 0.04 * k + 0.3 + t * 0.4) + lv * 0.65 * Math.sin(TAU * 0.1 * k + t * 1.2) + lv * 0.45 * Math.sin(TAU * -0.12 * k + 0.8);
    }
    re += DSP.gauss(100 + tf * 1.3 + k * 2.1) * 0.1; im += DSP.gauss(200 + tf * 1.3 + k * 1.7) * 0.1;
    iq[k] = [re, im];
  }
  const spec = DSP.spectrumDb(iq, { fftSize: N, window: 'hann' });
  const px = L.x + 56, py = L.y + 68, pw = L.w - 84, ph = 208;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb, maxDb, dbStep: 20, color: b, fLabels: ['−1,2 MHz', '0', '+1,2 MHz'], yLabel: 'dB' });
  K.spectrumPlot(ctx, px, py, pw, ph, spec, { minDb, maxDb, color: stations[active] ? b : 'rgba(180,200,230,0.65)', lw: 2.2, glow: stations[active] ? 9 : 0, fillAlpha: 0.16 });
  // eşik
  const sorted = Array.from(spec).sort((x2, y2) => x2 - y2);
  const medDb = sorted[Math.floor(N * 0.5)];
  K.hLine(ctx, px, py, pw, ph, medDb + 10, { minDb, maxDb, color: COL.amber, lw: 1.4, label: 'tespit eşiği', labelSide: 'right' });
  const top = Math.max(...spec);
  text(ctx, stations[active] ? `SNR ≈ ${K.fmt(top - medDb, 1)} dB → güçlü tespit` : 'Eşik altında: bu kanal boş (şimdilik)', L.x + 24, L.y + L.h - 54, { size: 12, family: 'mono', weight: 700, color: stations[active] ? COL.green : 'rgba(208,224,246,0.58)' });
  text(ctx, 'Yakın plan spektrumu, taranan pencerenin anlık FFT’sidir (N=256, RBW ≈ 9,4 kHz).', L.x + 24, L.y + L.h - 28, { size: 11, family: 'body', color: 'rgba(208,224,246,0.58)' });

  // Sağ üst: tarama bütçesi
  const R = { x: 874, y: 352, w: 666, h: 188 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.amber });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'TARAMA BÜTÇESİ — dwell, RBW, adım sayısı', null, COL.amber);
  const steps = chCount, dwellMs = 18 + 42 * (0.5 + 0.5 * Math.sin(t * 0.4)); // 18..60 ms (örnek)
  const sweepMs = steps * dwellMs;
  const rows = [['Adım sayısı', `${steps} kanal`, a], ['Dwell süresi', `${K.fmt(dwellMs, 0)} ms`, COL.amber], ['Toplam tarama süresi', `${K.fmt(sweepMs, 0)} ms`, COL.green]];
  rows.forEach(([l, v, c], i) => {
    const yy = R.y + 62 + i * 30;
    text(ctx, l, R.x + 24, yy, { size: 11.4, family: 'body', color: 'rgba(208,224,246,0.66)' });
    text(ctx, v, R.x + R.w - 24, yy, { size: 12.2, family: 'mono', weight: 700, color: c, align: 'right' });
  });
  K.meter(ctx, R.x + 24, R.y + 158, R.w - 48, 7, clamp(dwellMs / 60, 0, 1), { color: COL.amber });
  text(ctx, 'dwell ↑ → duyarlılık ↑ ama tarama yavaşlar; RBW ↓ → süre uzar', R.x + 24, R.y + R.h - 12, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });

  // Sağ alt: kanal doluluk istatistikleri
  const Q = { x: 874, y: 556, w: 666, h: 170 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: b });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'KANAL DOLULUK İSTATİSTİĞİ — son 60 sn', null, b);
  const bx = Q.x + 38, by = Q.y + 62, bw = Q.w - 70, bh = 66;
  for (let i = 0; i < chCount; i++) {
    const x = bx + (i / chCount) * bw, w = bw / chCount;
    const hh = occupancy[i] * bh;
    D.roundRect(ctx, x + 4, by + bh - hh, w - 8, Math.max(4, hh), 5);
    ctx.fillStyle = withAlpha(i === active ? COL.amber : occupancy[i] > 0.3 ? b : 'rgba(208,224,246,0.25)', 0.8); ctx.fill();
    text(ctx, `${Math.round(occupancy[i] * 100)}%`, x + w / 2, by + bh - hh - 5, { size: 9.4, family: 'mono', weight: 600, color: i === active ? COL.amber : 'rgba(208,224,246,0.55)', align: 'center' });
    text(ctx, `${i + 1}`, x + w / 2, by + bh + 16, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  }
  text(ctx, 'Doluluk, kanalın zaman içinde ne sıklıkla meşgul olduğunu gösterir; kısa darbeler için tetiklemeli kayıt kullanın.', Q.x + 22, Q.y + Q.h - 12, { size: 10.4, family: 'body', color: 'rgba(208,224,246,0.58)', maxWidth: Q.w - 44 });
}

// ---------- Sahne 3: Yön Bulma ----------
function gainPattern(delta) {
  // yönlü anten (Yagi benzeri) güç deseni: ana hüzme 0°'de, arka sıfır 180°'de
  return Math.pow((1 + Math.cos(delta)) / 2, 3) * 0.96 + 0.04;
}
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Yön Bulma: RSSI ve Anten Deseni', 'Yönlü anteni döndür, gücü açıya göre kaydet: ana hüzme kaynağı bulur.');
  const srcDeg = 42;
  const antDeg = mod(t * 52, 360); // derece/sn
  const dAng = ((srcDeg - antDeg) * Math.PI) / 180;
  const g = gainPattern(dAng);
  const rssi = 10 * Math.log10(g + 1e-4); // 0 dB tepe, −dB yanlar
  const near = g > 0.82;

  const P = { x: 60, y: 186, w: 760, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: near ? COL.green : a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'POLAR ANTEN DESENİ — DÖNEN ANTEN', `Anten açısı ${K.fmt(antDeg, 0)}°  ·  kaynak ${srcDeg}°`, near ? COL.green : a);
  K.photoPanel(ctx, 'img/history/yagi.webp', P.x + 574, P.y + 76, 162, 192, { accent: a, t, badge: 'YAGI ANTEN', caption: 'Yönlü Yagi anten', credit: 'Foto: H. Kotowski · CC BY 2.5', alignY: 0.5, kenBurns: 0.025 });
  const cx = P.x + 330, cy = P.y + 304, R0 = 190;
  // polar ızgara
  for (const rr of [0.33, 0.66, 1]) circle(ctx, cx, cy, R0 * rr, { stroke: 'rgba(255,255,255,0.08)', lw: 1, dash: rr < 1 ? [3, 5] : null });
  for (let k = 0; k < 12; k++) {
    const ang = (k / 12) * TAU;
    line(ctx, cx, cy, cx + R0 * Math.cos(ang), cy + R0 * Math.sin(ang), { color: 'rgba(255,255,255,0.07)', lw: 1 });
    if (k % 3 === 0) text(ctx, `${(90 - k * 30 + 360) % 360}°`, cx + (R0 + 18) * Math.cos(ang), cy + (R0 + 18) * Math.sin(ang) + 4, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  }
  // desen eğrisi (anten döndükçe döner)
  const a0 = (-antDeg * Math.PI) / 180; // ekran açısı (0° sağ eksen; matematik yukarı = -sin)
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const th = (i / 180) * TAU;
    const rel = th - a0; // antenden açı farkı
    const rr = (gainPattern(rel) * 0.92 + 0.06) * R0;
    const xx = cx + rr * Math.cos(th), yy = cy + rr * Math.sin(th);
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.closePath();
  ctx.fillStyle = withAlpha(a, 0.1); ctx.fill();
  ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  // kaynak yönü
  const sa = (-srcDeg * Math.PI) / 180;
  const sx = cx + (R0 + 34) * Math.cos(sa), sy = cy + (R0 + 34) * Math.sin(sa);
  line(ctx, cx, cy, sx, sy, { color: COL.amber, lw: 1.8, dash: [5, 5] });
  D.glowDot(ctx, cx + (R0 + 34) * Math.cos(sa), cy + (R0 + 34) * Math.sin(sa), 6, COL.amber, 14, 1);
  text(ctx, 'KAYNAK', sx + 8, sy - 6, { size: 10.8, family: 'mono', weight: 700, color: COL.amber });
  // anten hüzme çizgisi
  ctx.save(); ctx.strokeStyle = near ? COL.green : b; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R0 * 0.95 * Math.cos(a0), cy + R0 * 0.95 * Math.sin(a0)); ctx.stroke(); ctx.restore();
  D.glowDot(ctx, cx + R0 * 0.95 * Math.cos(a0), cy + R0 * 0.95 * Math.sin(a0), 5, near ? COL.green : b, 12, 1);
  // RSSI noktası (kaynak yönünde ölçülen güç yarıçapı)
  const rrRssi = (0.06 + 0.92 * clamp((rssi + 36) / 36, 0, 1)) * R0;
  const rx = cx + rrRssi * Math.cos(sa), ry = cy + rrRssi * Math.sin(sa);
  circle(ctx, rx, ry, 6, { fill: '#fff', stroke: near ? COL.green : b, lw: 2 });
  text(ctx, 'RSSI', rx + 9, ry + 16, { size: 10, family: 'mono', weight: 700, color: '#fff' });
  // alt okumalar
  const ros = [['ANTEN AÇISI', `${K.fmt(antDeg, 0)}°`, b], ['RSSI', `${K.fmt(rssi, 1)} dB`, rssi > -2 ? COL.green : COL.amber], ['AÇI FARKI', `${K.fmt(Math.abs(((srcDeg - antDeg + 540) % 360) - 180), 0)}°`, a], ['DURUM', near ? 'ANA HÜZME ✓' : 'tarıyor…', near ? COL.green : 'rgba(208,224,246,0.6)']];
  ros.forEach(([l, v, c], i) => K.readout(ctx, P.x + 24 + i * 180, P.y + P.h - 84, 168, 58, l, v, { color: c }));

  // Sağ üst: RSSI(θ) eğrisi (gerçek hesap)
  const R = { x: 844, y: 186, w: 696, h: 258 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'RSSI — ANTEN AÇISINA GÖRE', 'Ana hüzme 0 dB; arka sıfır ≈ −dB', b);
  const gx = R.x + 52, gy = R.y + 66, gw = R.w - 80, gh = 142;
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  for (const d of [0, -10, -20, -30, -40]) { const yy = gy + gh - ((d + 40) / 40) * gh; line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 }); text(ctx, `${d}`, gx - 8, yy + 3.5, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' }); }
  const pairs = [];
  ctx.save(); ctx.beginPath();
  for (let deg = 0; deg <= 360; deg += 2) {
    const delta = ((srcDeg - deg) * Math.PI) / 180;
    const db = clamp(10 * Math.log10(gainPattern(delta) + 1e-4), -40, 0);
    const xx = gx + (deg / 360) * gw, yy = gy + gh - ((db + 40) / 40) * gh;
    if (deg === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = b; ctx.lineWidth = 2.4; ctx.shadowColor = b; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
  const curX = gx + (antDeg / 360) * gw, curY = gy + gh - ((clamp(rssi, -40, 0) + 40) / 40) * gh;
  line(ctx, curX, gy, curX, gy + gh, { color: near ? COL.green : COL.amber, lw: 1.6, dash: [4, 4] });
  D.glowDot(ctx, curX, curY, 5, near ? COL.green : COL.amber, 12, 1);
  for (const deg of [0, 90, 180, 270, 360]) text(ctx, `${deg}°`, gx + (deg / 360) * gw, gy + gh + 18, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.5)', align: deg === 0 ? 'left' : deg === 360 ? 'right' : 'center' });
  text(ctx, 'İki farklı noktadan alınan yön çizgilerinin kesişimi konumu verir.', R.x + 22, R.y + R.h - 14, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.6)' });

  // Sağ alt: iki istasyonlu konum kestirimi
  const Q = { x: 844, y: 462, w: 696, h: 264 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'İKİ YÖN ÇİZGİSİ — KONUM KESTİRİMİ', 'Yansımalar yönü saptırabilir: üçüncü ölçüm doğrular', COL.green);
  const S1 = [Q.x + 110, Q.y + 196], S2 = [Q.x + 590, Q.y + 202], Ep = [Q.x + 372, Q.y + 104];
  // yön çizgileri (animasyonlu akış)
  const lock = near ? 1 : 0.55 + 0.25 * Math.sin(t * 3);
  K.flowLine(ctx, S1[0], S1[1], Ep[0], Ep[1], { color: COL.green, t, speed: 0.45, dots: 3, size: 3, alpha: 0.85 * lock });
  K.flowLine(ctx, S2[0], S2[1], Ep[0], Ep[1], { color: a, t: t + 1.3, speed: 0.45, dots: 3, size: 3, alpha: 0.85 * lock });
  // istasyonlar
  [[S1, 'İSTASYON A', a], [S2, 'İSTASYON B', b]].forEach(([S, l, c]) => {
    circle(ctx, S[0], S[1], 16, { fill: 'rgba(8,14,27,0.9)', stroke: c, lw: 2 });
    circle(ctx, S[0], S[1], 5, { fill: c });
    line(ctx, S[0] - 12, S[1] + 24, S[0], S[1], { color: withAlpha(c, 0.7), lw: 2 });
    text(ctx, l, S[0], S[1] + 42, { size: 10.4, family: 'mono', weight: 700, color: c, align: 'center' });
  });
  // kesişim / hedef
  circle(ctx, Ep[0], Ep[1], 20 + 4 * Math.sin(t * 5), { stroke: COL.amber, lw: 2 });
  D.glowDot(ctx, Ep[0], Ep[1], 6, COL.amber, 14, 1);
  text(ctx, 'HEDEF', Ep[0], Ep[1] - 30, { size: 10.8, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
  text(ctx, `A → ${K.fmt(32 + 3 * Math.sin(t), 0)}°  ·  B → ${K.fmt(318 + 3 * Math.cos(t * 0.8), 0)}°  ·  konum hatası ±${K.fmt(8 + 4 * Math.sin(t * 0.7), 0)} m`, Q.x + 22, Q.y + Q.h - 16, { size: 11, family: 'mono', color: 'rgba(220,232,247,0.72)' });
}

// ---------- Sahne 4: TDOA ve İnterferometri ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'TDOA ve İnterferometri', 'Varış zamanı farkı hiperbol, anten arası faz farkı yön verir.');
  // Sol: harita + hiperboller (gerçek geometri)
  const P = { x: 60, y: 186, w: 780, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'TDOA — ÜÇ İSTASYON, HİPERBOL KESİŞİMİ', 'Δd = c·Δt = sabit noktalar kümesi hiperboldür', a);
  const map = { x: P.x + 36, y: P.y + 72, w: P.w - 72, h: 400 };
  roundRect(ctx, map.x, map.y, map.w, map.h, 14); ctx.fillStyle = 'rgba(3,7,14,0.62)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.2; ctx.stroke();
  // ızgara
  ctx.save(); ctx.beginPath(); ctx.roundRect(map.x, map.y, map.w, map.h, 14); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1;
  for (let x = map.x + 40; x < map.x + map.w; x += 40) { ctx.beginPath(); ctx.moveTo(x, map.y); ctx.lineTo(x, map.y + map.h); ctx.stroke(); }
  for (let y = map.y + 40; y < map.y + map.h; y += 40) { ctx.beginPath(); ctx.moveTo(map.x, y); ctx.lineTo(map.x + map.w, y); ctx.stroke(); }
  ctx.restore();
  const A = [map.x + 110, map.y + 100], B = [map.x + 560, map.y + 100], C = [map.x + 340, map.y + 330];
  const Ex = map.x + 390 + 22 * Math.sin(t * 0.3), Ey = map.y + 178 + 12 * Math.cos(t * 0.37);
  const Ep = [Ex, Ey];
  const km = 0.1; // 1 px = 0.1 km (ölçek)
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) * km;
  const dA = dist(E, A), dB = dist(E, B), dC = dist(E, C);
  const dtAB = ((dA - dB) / 299792.458) * 1e9; // km / (km/s) = s → ns (c ≈ 299792.458 km/s)
  const dtAC = ((dA - dC) / 299792.458) * 1e9;
  // hiperbol çizici
  const drawHyperbola = (F1, F2, diff, col, alpha = 1) => {
    const f1 = [F1[0], F1[1]], f2 = [F2[0], F2[1]];
    const mx = (f1[0] + f2[0]) / 2, my = (f1[1] + f2[1]) / 2;
    const cdist = Math.hypot(f2[0] - f1[0], f2[1] - f1[1]) / 2;
    const aLen = Math.abs(diff) / km / 2;
    if (aLen >= cdist - 0.5) return;
    const bLen = Math.sqrt(cdist * cdist - aLen * aLen);
    const rot = Math.atan2(f2[1] - f1[1], f2[0] - f1[0]);
    const sgn = diff >= 0 ? -1 : 1; // E, F1'e daha yakınsa (diff<0) F1 tarafındaki kolda
    ctx.save(); ctx.beginPath();
    for (let q = -80; q <= 80; q++) {
      const u = (q / 80) * 2.4;
      const xl = sgn * aLen * Math.cosh(u), yl = bLen * Math.sinh(u);
      const xx = mx + xl * Math.cos(rot) - yl * Math.sin(rot), yy = my + xl * Math.sin(rot) + yl * Math.cos(rot);
      if (q === -80) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = col; ctx.globalAlpha *= alpha; ctx.lineWidth = 2.2; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore();
  };
  drawHyperbola(A, B, dA - dB, a);
  drawHyperbola(A, C, dA - dC, b);
  drawHyperbola(B, C, dB - dC, COL.green, 0.7);
  // yayılan dalga halkaları
  for (let k = 0; k < 3; k++) {
    const rr = mod(t * 46 + k * 60, 180);
    circle(ctx, Ep[0], Ep[1], rr, { stroke: withAlpha(COL.amber, 0.26 * (1 - rr / 180)), lw: 1.4 });
  }
  // istasyonlar
  [[A, 'A', a], [B, 'B', a], [C, 'C', b]].forEach(([S, l, c]) => {
    line(ctx, S[0], S[1], Ep[0], Ep[1], { color: withAlpha(c, 0.25), lw: 1.1 });
    circle(ctx, S[0], S[1], 15, { fill: 'rgba(8,14,27,0.92)', stroke: c, lw: 2 });
    text(ctx, l, S[0], S[1] + 5, { size: 12, family: 'mono', weight: 700, color: c, align: 'center' });
    // saat darbesi
    circle(ctx, S[0], S[1], 22 + 5 * Math.sin(t * 4 + S[0]), { stroke: withAlpha(c, 0.25), lw: 1.1 });
  });
  D.glowDot(ctx, Ep[0], Ep[1], 7, COL.amber, 14, 1);
  text(ctx, 'E (verici)', Ep[0], Ep[1] - 18, { size: 10.6, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
  text(ctx, 'Ölçek: 1 px ≈ 0,1 km · ışık hızı 299.792 km/s', map.x + 12, map.y + map.h - 12, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.45)' });
  // alt okumalar
  const ros = [['Δt (A−B)', `${K.fmtSigned(dtAB, 0)} ns`, a], ['YOL FARKI |Δd|', `${K.fmt(Math.abs(dA - dB), 2)} km`, COL.amber], ['Δt (A−C)', `${K.fmtSigned(dtAC, 0)} ns`, b], ['1 ns KARŞILIĞI', '≈ 30 cm', COL.green]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, P.x + 24 + i * 186, P.y + P.h - 56, 176, 44, l, v, { color: c }));

  // Sağ üst: interferometri
  const R = { x: 864, y: 186, w: 676, h: 260 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.amber });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'İNTERFEROMETRİ — FAZ FARKI YÖN VERİR', 'Δφ = 2π · (d / λ) · sin θ', COL.amber);
  const theta = (30 + 8 * Math.sin(t * 0.5)) * Math.PI / 180;
  const dOverLam = 0.5 + 1.0 * (0.5 + 0.5 * Math.sin(t * 0.32)); // 0.5..1.5 λ
  const dphase = TAU * dOverLam * Math.sin(theta);
  const dphaseWrap = Math.atan2(Math.sin(dphase), Math.cos(dphase));
  // anten çizimi
  const ax0 = R.x + 74, ay0 = R.y + 168, base = 190; // piksel
  const ax1 = ax0 + base * Math.cos(theta + Math.PI / 2) * 0.92, ay1 = ay0 + base * Math.sin(theta + Math.PI / 2) * 0.0; // yatay taban
  // yatay anten dizilimi
  const A1 = [R.x + 110, R.y + 190], A2 = [R.x + 110 + 70 + 150 * (dOverLam - 0.5) * (1 / 1.0), R.y + 190];
  // gelen dalga cepheleri (θ yönünden geliyor; cephe çizgileri eğik)
  const nx = Math.cos(theta), ny = -Math.sin(theta); // yayılım yönü (sağdan yukarıdan gelir)
  for (let k = 0; k < 7; k++) {
    const off = mod(t * 26 + k * 26, 170);
    const wx = R.x + R.w - 60 - off * nx, wy = R.y + 78 - off * ny;
    line(ctx, wx - 42 * ny, wy + 42 * nx, wx + 42 * ny, wy - 42 * nx, { color: withAlpha(COL.amber, 0.28), lw: 1.6 });
  }
  arrow(ctx, R.x + R.w - 34, R.y + 86, R.x + R.w - 34 - 62 * nx, R.y + 86 - 62 * ny, { color: COL.amber, lw: 2.6, head: 11 });
  text(ctx, 'gelen dalga', R.x + R.w - 84, R.y + 62, { size: 10, family: 'mono', weight: 700, color: COL.amber, align: 'right' });
  // antenler
  [A1, A2].forEach((S, i) => { line(ctx, S[0], S[1] - 16, S[0], S[1] + 10, { color: a, lw: 3 }); circle(ctx, S[0], S[1] - 18, 6, { fill: a }); text(ctx, i ? 'B' : 'A', S[0], S[1] + 30, { size: 12, family: 'mono', weight: 700, color: a, align: 'center' }); });
  // taban ölçüsü
  line(ctx, A1[0], R.y + 166, A2[0], R.y + 166, { color: 'rgba(255,255,255,0.4)', lw: 1.2 });
  text(ctx, `d = ${K.fmt(dOverLam, 2)} λ`, (A1[0] + A2[0]) / 2, R.y + 156, { size: 10.6, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
  // açı yayı
  const readouts = [['θ', `${K.fmt(theta * 180 / Math.PI, 1)}°`, COL.amber], ['Δφ (sarım)', `${K.fmt(dphaseWrap * 180 / Math.PI, 0)}°`, a], ['d / λ', K.fmt(dOverLam, 2), b], ['BELİRSİZLİK', dOverLam <= 0.5 ? 'YOK (tek anlamlı)' : 'VAR (2π katları)', dOverLam <= 0.5 ? COL.green : COL.coral]];
  readouts.forEach(([l, v, c], i) => {
    const x = R.x + 360 + (i % 2) * 152, y = R.y + 74 + Math.floor(i / 2) * 66;
    K.readout(ctx, x, y, 140, 56, l, v, { color: c });
  });
  text(ctx, 'd ≤ λ/2 → tek anlamlı faz; daha geniş aralıkta 2π belirsizliği çok antenle çözülür.', R.x + 22, R.y + R.h - 30, { size: 10.6, family: 'body', color: 'rgba(208,224,246,0.62)' });
  // faz çemberi mini (alt köşe)
  const pcx = R.x + 128, pcy = R.y + 216, pr = 20;
  circle(ctx, pcx, pcy, pr, { stroke: 'rgba(255,255,255,0.16)', lw: 1.2 });
  line(ctx, pcx, pcy, pcx + pr * Math.cos(dphaseWrap), pcy - pr * Math.sin(dphaseWrap), { color: a, lw: 2.4 });
  text(ctx, 'faz vektörü', pcx + 30, pcy + 4, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.55)' });

  // Sağ alt: karşılaştırma kartları
  const Q = { x: 864, y: 464, w: 676, h: 262 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'TDOA vs İNTERFEROMETRİ — NE ZAMAN HANGİSİ?', null, COL.green);
  const rows = [
    ['TDOA', 'Geniş aralıklı, zaman senkron istasyonlar', 'Uydu/saat senkronu; şehir ölçeği', a],
    ['İNTERFEROMETRİ', 'Yakın anten dizisi, faz ölçümü', 'Yön bulma; yüksek açısal çözünürlük', b],
    ['ORTAK YÖN', 'Pasif dinleme: hedef rahatsız olmaz', 'Yalnızca yetkili kurumlar kullanır', COL.amber],
  ];
  rows.forEach(([k, v1, v2, c], i) => {
    const y = Q.y + 60 + i * 62;
    D.roundRect(ctx, Q.x + 22, y, Q.w - 44, 52, 12); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, Q.x + 36, y + 22, { size: 12.5, family: 'mono', weight: 700, color: c });
    text(ctx, v1, Q.x + 36, y + 41, { size: 10.4, family: 'body', color: 'rgba(220,232,247,0.72)' });
    text(ctx, v2, Q.x + Q.w - 36, y + 31, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'right' });
  });
}

// ---------- Sahne 5: Loopback Testi ----------
function scene5(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Loopback ve Verici Testi', 'TX → zayıflatıcı → RX: havadan yayın yapmadan güvenli, yinelenebilir ölçüm.');
  // Üst: kablolu döngü diyagramı
  const P = { x: 60, y: 186, w: 1480, h: 220 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: COL.green });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'KABLOLU DÖNGÜ — ANTEN YOK, HAVA YOK, YAYIN YOK', 'Yalnızca koaksiyel kablo + yeterli zayıflatıcı', COL.green);
  const by = P.y + 78, bh = 84;
  const blocks = [
    { x: P.x + 36, w: 210, t: 'SDR VERİCİ (TX)', s: '0 dBm örnek çıkış · lisanssız test yok', c: COL.amber },
    { x: P.x + 328, w: 230, t: 'ZAYIFLATICI', s: '30 dB · güç 1000× azalır', c: COL.coral },
    { x: P.x + 640, w: 220, t: 'KOAKSİYEL KABLO', s: '50 Ω · kısa tut, kayıp düşük', c: b },
    { x: P.x + 942, w: 230, t: 'SDR ALICI (RX)', s: 'giriş −30 dBm · güvenli', c: a },
    { x: P.x + 1254, w: 190, t: 'ÖLÇÜM / KAYIT', s: 'IQ kaydı + analiz', c: COL.green },
  ];
  blocks.forEach((bl, i) => {
    K.block(ctx, bl.x, by, bl.w, bh, { title: bl.t, sub: bl.s, color: bl.c, t, active: 0.85 });
    if (i < blocks.length - 1) K.flowLine(ctx, bl.x + bl.w, by + bh / 2, blocks[i + 1].x, by + bh / 2, { color: bl.c, t, speed: 0.65, dots: 2, size: 3 });
  });
  // uyarı şeridi
  tag(ctx, P.x + 36, P.y + 190, 'ASLA ANTENE BAĞLAMAYIN — lisanssız yayın yasaktır', { color: '#2a070d', bg: COL.coral, size: 11, weight: 700, upper: false, ls: 0.4, padX: 12, padY: 6 });
  text(ctx, 'TX çıkışı −30 dBm’ye iner: tipik alıcı LNA’sı için güvenli; yine de cihaz sınırını kontrol edin.', P.x + 700, P.y + 194, { size: 11, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Alt sol: döngü ölçüm spektrumu (gerçek FFT) + metrikler
  const L = { x: 60, y: 426, w: 760, h: 300 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: a });
  K.panelHead(ctx, L.x + 22, L.y + 30, 'DÖNGÜ ÇIKIŞI — GERÇEK FFT ve ÖLÇÜMLER', 'İstenen ton + görüntü hayaleti + gürültü', a);
  const N = 256, f0 = 0.12, imgAmp = 0.0045, noise = 0.002;
  const tf = Math.floor(t * 14);
  const iq = new Array(N);
  for (let k = 0; k < N; k++) {
    const ph = TAU * f0 * k + 0.2;
    const re = 1.0 * Math.cos(ph) + imgAmp * Math.cos(TAU * (-f0) * k + 0.5) + DSP.gauss(100 + tf * 1.3 + k * 2.1) * noise;
    const im = 1.0 * Math.sin(ph) + imgAmp * Math.sin(TAU * (-f0) * k + 0.5) + DSP.gauss(200 + tf * 1.3 + k * 1.7) * noise;
    iq[k] = [re, im];
  }
  const spec = DSP.spectrumDb(iq, { fftSize: N, window: 'hann' });
  const px = L.x + 54, py = L.y + 64, pw = L.w - 80, ph = 138;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb: -86, maxDb: 4, dbStep: 30, color: a, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, px, py, pw, ph, spec, { minDb: -86, maxDb: 4, color: a, lw: 2.1, glow: 8, fillAlpha: 0.15 });
  tag(ctx, px + (f0 + 0.5) * pw, py + 16, 'istenen ton', { color: a, bg: 'rgba(6,11,22,0.86)', border: withAlpha(a, 0.4), size: 9.6, align: 'center' });
  tag(ctx, px + (-f0 + 0.5) * pw, py + 36, 'görüntü', { color: COL.pink, bg: 'rgba(6,11,22,0.86)', border: withAlpha(COL.pink, 0.4), size: 9.6, align: 'center' });
  const irr = 20 * Math.log10(1 / imgAmp);
  const ros = [['IRR (görüntü bastırma)', `${K.fmt(irr, 1)} dB`, COL.green], ['EVM (RMS)', '%0,45', COL.green], ['FREKANS HATASI', '+12 Hz', COL.amber], ['RX GÜCÜ', '−30,0 dBm', a]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, L.x + 22 + i * 180, L.y + L.h - 82, 170, 62, l, v, { color: c }));
  text(ctx, 'Görüntü bastırma oranı: istenen bileşenin ayna hayaletine oranı; 50 dB üzeri hedeflenir.', L.x + 22, L.y + L.h - 8, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });

  // Alt sağ: kontrol listesi
  const R = { x: 844, y: 426, w: 696, h: 300 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'TEST KONTROL LİSTESİ — HER ÖLÇÜMDEN ÖNCE', null, b);
  const items = [
    ['Zayıflatıcı bağlı (≥ 30 dB)', 'RX girişi güvenli seviyede mi?'],
    ['Anten söküldü / hava yok', 'Radyasyon yok, lisans gerekmez'],
    ['Frekans ve güç mevzuata uygun', 'Kablolu düşük güç; cihaz sınırları içinde'],
    ['Ölçüm kaydedildi', 'IRR, EVM, spektral maske, güç'],
  ];
  items.forEach(([tt, ss], i) => {
    const y = R.y + 60 + i * 52;
    const ph2 = mod(t * 0.8 - i * 0.18, 1);
    const ok = ph2 > 0.25;
    D.roundRect(ctx, R.x + 22, y, R.w - 44, 42, 11); ctx.fillStyle = ok ? withAlpha(COL.green, 0.08) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(COL.green, ok ? 0.3 : 0.12); ctx.lineWidth = 1; ctx.stroke();
    circle(ctx, R.x + 46, y + 21, 11, { fill: ok ? withAlpha(COL.green, 0.7) : 'rgba(255,255,255,0.08)', stroke: COL.green, lw: 1.2 });
    if (ok) text(ctx, '✓', R.x + 46, y + 26, { size: 12, family: 'mono', weight: 700, color: '#04170e', align: 'center' });
    text(ctx, tt, R.x + 68, y + 18, { size: 12.6, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, ss, R.x + 68, y + 33, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.56)' });
  });
  text(ctx, 'Loopback, SDR geliştiricisinin masasındaki ilk araçtır: yayın yapmadan doğrula, ölç ve karşılaştır.', R.x + 22, R.y + R.h - 14, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.6)' });
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
