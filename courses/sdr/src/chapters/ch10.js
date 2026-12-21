// Bölüm 10 — Gerçek Sinyaller (5 sahne) — yalnızca açık ve yasal yayınlar
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);
const ADSB_FRAME = '8D4840D6202CC371C32CE0576098';

// ---------- Sahne 1: Yayın FM'i ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Yayın FM’i: 88–108 MHz', 'Stereo MPX: mono ses, 19 kHz pilot, 38 kHz fark sinyali, 57 kHz RDS.');
  // Sol: fotoğraf + parametre kartı
  K.photoPanel(ctx, 'img/history/spectrum-analyzer.webp', 60, 186, 276, 226, {
    accent: a, t, badge: 'SPEKTRUM ANALİZÖRÜ', caption: 'NEC 440A analizör', credit: 'Foto: Jeff Keyzer · CC BY-SA 2.0', alignY: 0.42,
  });
  const L = { x: 60, y: 428, w: 276, h: 300 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: a });
  K.panelHead(ctx, L.x + 16, L.y + 26, 'YAYIN FM’İ — SAYILAR', null, a);
  const rows = [['Bant', '88–108 MHz'], ['Kanal aralığı', '200 kHz'], ['Ses bandı', '15 kHz'], ['Sapma Δf', '75 kHz'], ['Carson B', '180 kHz'], ['Pilot', '19 kHz'], ['Stereo alt taşıyıcı', '38 kHz'], ['RDS', '57 kHz']];
  rows.forEach(([l, v], i) => {
    const yy = L.y + 54 + i * 29;
    text(ctx, l, L.x + 16, yy, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.62)' });
    text(ctx, v, L.x + L.w - 16, yy, { size: 11.4, family: 'mono', weight: 700, color: i === 3 || i === 4 ? COL.amber : '#f4f8fd', align: 'right' });
  });
  K.legalStrip(ctx, 60, 738, 630, 'Yayın FM’i açık yayındır · dinlemek serbesttir');

  // Sağ üst: MPX taban bant spektrumu (gerçek FFT)
  const P = { x: 364, y: 186, w: 1176, h: 300 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: b });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'STEREO MPX TABAN BANT SPEKTRUMU — GERÇEK FFT', '228 kHz örnekleme · 1024 nokta · 0–66 kHz', b);
  const fs = 228e3, N = 1024;
  const iq = new Array(N);
  const tf = Math.floor(t * 12);
  for (let k = 0; k < N; k++) {
    const tt = k / fs; const ph = t * 0.6;
    // L+R: 1,2 kHz ton; pilot 19 kHz (%10); L-R: 2,4 kHz DSB-SC @38 kHz; RDS: 57 kHz dar bant
    const mono = 0.62 * Math.cos(TAU * 1200 * tt + ph);
    const pilot = 0.11 * Math.cos(TAU * 19000 * tt);
    const diff = 0.24 * Math.cos(TAU * 2400 * tt + 0.7) * Math.cos(TAU * 38000 * tt + ph * 0.4);
    const rds = 0.055 * Math.cos(TAU * (57000 + 1200 * Math.sin(t * 1.4)) * tt);
    let re = mono + pilot + diff + rds;
    re += DSP.gauss(100 + tf * 1.3 + k * 0.71) * 0.008;
    iq[k] = [re, 0];
  }
  const spec = DSP.spectrumDb(iq, { fftSize: N, window: 'hann', centered: false, scale: 2 });
  // 0..66 kHz → bin 0..296 (bin = 222.66 Hz)
  const bins = new Float64Array(297);
  for (let k = 0; k < 297; k++) bins[k] = spec[k];
  const px = P.x + 58, py = P.y + 66, pw = P.w - 84, ph = 168;
  const minDb = -84, maxDb = 2;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb, maxDb, dbStep: 20, color: b, fLabels: null, yLabel: 'dB' });
  // bölge vurguları
  const fx = (khz) => px + (khz / 66) * pw;
  ctx.save();
  ctx.fillStyle = withAlpha(COL.cyan, 0.08); ctx.fillRect(fx(0), py, fx(15) - fx(0), ph);
  ctx.fillStyle = withAlpha(b, 0.08); ctx.fillRect(fx(23), py, fx(53) - fx(23), ph);
  ctx.fillStyle = withAlpha(COL.amber, 0.07); ctx.fillRect(fx(55), py, fx(59) - fx(55), ph);
  ctx.restore();
  K.spectrumPlot(ctx, px, py, pw, ph, bins, { minDb, maxDb, color: b, lw: 1.9, glow: 8, fillAlpha: 0.14 });
  // işaretçiler
  for (const [k, l, c] of [[1.2, 'L+R (mono)', COL.cyan], [19, 'pilot', COL.amber], [38, 'L−R alt taşıyıcı', COL.cyan], [57, 'RDS', COL.amber]]) {
    line(ctx, fx(k), py, fx(k), py + ph, { color: withAlpha(c, 0.32), lw: 1.1, dash: [3, 5] });
    tag(ctx, clamp(fx(k), px + 52, px + pw - 52), py + 18 + (k === 38 ? 22 : 0), `${l} · ${k} kHz`, { color: c, bg: 'rgba(6,11,22,0.86)', border: withAlpha(c, 0.4), size: 9.6, align: 'center', upper: false });
  }
  for (const khz of [0, 15, 19, 30, 38, 45, 57, 66]) text(ctx, khz === 66 ? '66 kHz' : `${khz}`, fx(khz), py + ph + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  // bant etiketleri
  text(ctx, 'MONO 0–15 kHz', fx(7.5), py + ph - 12, { size: 9.8, family: 'mono', weight: 700, color: COL.cyan, align: 'center' });
  text(ctx, 'STEREO L−R (DSB-SC)', fx(38), py + ph - 12, { size: 9.8, family: 'mono', weight: 700, color: b, align: 'center' });

  // Sağ alt: stereo çözücü akışı
  const Q = { x: 364, y: 506, w: 1176, h: 222 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'STEREO ÇÖZÜCÜ — PILOT 19 kHz’İ 38 kHz’E İKİLER', null, COL.green);
  const bl = [
    { x: Q.x + 26, w: 150, t: 'MPX', s: 'taban bant', c: COL.amber },
    { x: Q.x + 232, w: 186, t: '0–15 kHz LPF', s: 'L + R', c: COL.cyan },
    { x: Q.x + 232, w: 186, t: '× 2·cos(2π·19k·t)', s: '38 kHz taşıyıcı → L − R', c: b, y2: 1 },
    { x: Q.x + 488, w: 196, t: 'L = (L+R)+(L−R)', s: 'sol kanal sesi', c: COL.green },
    { x: Q.x + 488, w: 196, t: 'R = (L+R)−(L−R)', s: 'sağ kanal sesi', c: COL.green, y2: 1 },
    { x: Q.x + 744, w: 190, t: 'SES ÇIKIŞI', s: '48 kHz ses', c: a },
  ];
  const yA = Q.y + 56, yB = Q.y + 128;
  K.block(ctx, bl[0].x, yA + 20, bl[0].w, 64, { title: bl[0].t, sub: bl[0].s, color: bl[0].c, t });
  K.block(ctx, bl[1].x, yA, bl[1].w, 58, { title: bl[1].t, sub: bl[1].s, color: bl[1].c, t });
  K.block(ctx, bl[2].x, yB, bl[2].w, 58, { title: bl[2].t, sub: bl[2].s, color: bl[2].c, t });
  K.block(ctx, bl[3].x, yA, bl[3].w, 58, { title: bl[3].t, sub: bl[3].s, color: bl[3].c, t });
  K.block(ctx, bl[4].x, yB, bl[4].w, 58, { title: bl[4].t, sub: bl[4].s, color: bl[4].c, t });
  K.block(ctx, bl[5].x, yA + 18, bl[5].w, 64, { title: bl[5].t, sub: bl[5].s, color: bl[5].c, t });
  K.flowLine(ctx, bl[0].x + bl[0].w, yA + 52, bl[1].x, yA + 29, { color: COL.cyan, t, speed: 0.6, dots: 2, size: 2.6 });
  K.flowLine(ctx, bl[0].x + bl[0].w, yA + 52, bl[2].x - 4, yB + 29, { color: b, t, speed: 0.6, dots: 2, size: 2.6, curve: -0.15 });
  K.flowLine(ctx, bl[1].x + bl[1].w, yA + 29, bl[3].x, yA + 29, { color: COL.cyan, t, speed: 0.6, dots: 2, size: 2.6 });
  K.flowLine(ctx, bl[1].x + bl[1].w, yA + 29, bl[4].x, yB + 29, { color: COL.cyan, t, speed: 0.6, dots: 2, size: 2.6, curve: 0.1 });
  K.flowLine(ctx, bl[2].x + bl[2].w, yB + 29, bl[3].x, yA + 29, { color: b, t, speed: 0.6, dots: 2, size: 2.6, curve: 0.1 });
  K.flowLine(ctx, bl[2].x + bl[2].w, yB + 29, bl[4].x, yB + 29, { color: b, t, speed: 0.6, dots: 2, size: 2.6 });
  K.flowLine(ctx, bl[3].x + bl[3].w, yA + 29, bl[5].x, yA + 50, { color: COL.green, t, speed: 0.6, dots: 2, size: 2.6 });
  K.flowLine(ctx, bl[4].x + bl[4].w, yB + 29, bl[5].x, yA + 50, { color: COL.green, t, speed: 0.6, dots: 2, size: 2.6 });
  // de-emphasis ve demodülatör notu (sağ sütun)
  D.line(ctx, Q.x + 954, Q.y + 60, Q.x + 954, Q.y + Q.h - 20, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.paragraph(ctx, 'De-emphasis: Avrupa 50 µs · ABD 75 µs — yüksek frekans gürültüsünü bastırır.', Q.x + 970, Q.y + 70, 188, { size: 10.8, family: 'mono', weight: 600, color: COL.amber, lh: 1.42, maxLines: 4 });
  D.paragraph(ctx, 'Kuadratür demodülatör MPX’i çıkarır; pilot tonu faz kilidiyle 38 kHz’e iki katlanır.', Q.x + 970, Q.y + 132, 188, { size: 10.8, color: 'rgba(220,232,247,0.7)', lh: 1.42, maxLines: 5 });
}

// ---------- Sahne 2: ADS-B ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'ADS-B: 1090 MHz’de Uçakları Anlamak', '112 bit, 1 Mbit/s PPM ve CRC-24: açık havacılık yayını.');
  const info = DSP.decodeModeS(ADSB_FRAME);
  // Sol: uçak fotoğrafı + bilgi
  K.photoPanel(ctx, 'img/history/aircraft.webp', 60, 186, 310, 212, {
    accent: a, t, badge: '1090 MHz · AÇIK YAYIN', caption: 'Sivil hava taşıtı ADS-B yayını yapar', credit: 'Foto: Pedro Aragão · CC BY-SA 3.0', alignY: 0.45,
  });
  const L = { x: 60, y: 414, w: 310, h: 270 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: a });
  K.panelHead(ctx, L.x + 18, L.y + 28, 'MODE S GENİŞLETİLMİŞ SQUITTER', null, a);
  const rows = [['Taşıyıcı', '1090 MHz'], ['Hız', '1 Mbit/s'], ['Modülasyon', 'PPM (darbe konum)'], ['Preamble', '8 µs (4 darbe)'], ['Mesaj', '112 bit'], ['CRC', '24 bit'], ['Kapsam', 'yaklaşık 200–400 km (LOS)']];
  rows.forEach(([l, v], i) => {
    const yy = L.y + 56 + i * 26;
    text(ctx, l, L.x + 18, yy, { size: 10.6, family: 'body', color: 'rgba(208,224,246,0.62)' });
    text(ctx, v, L.x + L.w - 18, yy, { size: 10.8, family: 'mono', weight: 700, color: i >= 4 && i <= 5 ? COL.amber : '#f4f8fd', align: 'right' });
  });
  K.legalStrip(ctx, 60, 738, 640, 'Açık havacılık yayını · yalnızca dinleme ve eğitim');

  // Sağ üst: IQ burst (gerçek kodlanmış çerçeve)
  const P = { x: 398, y: 186, w: 1142, h: 262 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: b });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'IQ DARBE ZARFI — 480 ÖRNEK @ 4 MS/s (120 µs)', '8 µs preamble + 112 bit × 1 µs PPM · gerçek kodlanmış KLM1023 çerçevesi', b);
  const iq = DSP.encodeAdsbIQ(ADSB_FRAME, 0.82);
  const N = iq.length;
  const gx = P.x + 52, gy = P.y + 72, gw = P.w - 250, gh = 128;
  // ızgara
  for (let us = 0; us <= 120; us += 20) { const x = gx + (us / 120) * gw; line(ctx, x, gy, x, gy + gh, { color: 'rgba(255,255,255,0.055)', lw: 1 }); text(ctx, `${us} µs`, x, gy + gh + 18, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' }); }
  // preamble vurgusu
  ctx.save(); ctx.fillStyle = withAlpha(COL.amber, 0.12); ctx.fillRect(gx, gy, (8 / 120) * gw, gh); ctx.restore();
  text(ctx, 'preamble 8 µs', gx + (8 / 120) * gw + 6, gy + 16, { size: 10, family: 'mono', weight: 700, color: COL.amber });
  // darbe zarfı
  ctx.save(); ctx.beginPath();
  const envAt = (idx) => Math.hypot(iq[idx][0], iq[idx][1]);
  // her örnek çubuk olarak çiz
  const sampleW = gw / N;
  for (let k = 0; k < N; k++) {
    const e = envAt(k);
    if (e > 0.01) { ctx.fillStyle = withAlpha(k < 32 ? COL.amber : a, 0.86); ctx.fillRect(gx + k * sampleW, gy + gh - e * gh * 0.9, Math.max(1.2, sampleW * 0.9), e * gh * 0.9); }
  }
  ctx.restore();
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  // tarama imleci
  const scanX = gx + mod(t * 0.16, 1) * gw;
  line(ctx, scanX, gy - 4, scanX, gy + gh + 4, { color: '#fff', lw: 1.8, alpha: 0.8 });
  // sağ mini radar: uçak hareketi
  const rcx = P.x + P.w - 118, rcy = P.y + 156, rr = 84;
  circle(ctx, rcx, rcy, rr, { fill: 'rgba(3,7,14,0.6)', stroke: withAlpha(a, 0.3), lw: 1.3 });
  circle(ctx, rcx, rcy, rr * 0.62, { stroke: withAlpha(a, 0.18), lw: 1 });
  circle(ctx, rcx, rcy, rr * 0.3, { stroke: withAlpha(a, 0.16), lw: 1 });
  // dönen tarama
  const sw = mod(t * 0.35, 1) * TAU;
  ctx.save(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rcx, rcy); ctx.lineTo(rcx + rr * Math.cos(sw), rcy + rr * Math.sin(sw)); ctx.stroke(); ctx.restore();
  // uçak
  const ap = TAU * 0.07 * t + 0.4, ar = rr * 0.72;
  const pxp = rcx + ar * Math.cos(ap), pyp = rcy + ar * Math.sin(ap) * 0.62;
  ctx.save(); ctx.translate(pxp, pyp); ctx.rotate(ap + Math.PI / 2);
  ctx.fillStyle = COL.amber; ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(3, -1); ctx.lineTo(10, 4); ctx.lineTo(2, 3); ctx.lineTo(1, 9); ctx.lineTo(-1, 9); ctx.lineTo(-2, 3); ctx.lineTo(-10, 4); ctx.lineTo(-3, -1); ctx.closePath(); ctx.fill(); ctx.restore();
  for (let k = 0; k < 2; k++) circle(ctx, pxp, pyp, 12 + mod(t * 22 + k * 12, 24), { stroke: withAlpha(COL.amber, 0.24), lw: 1.1 });
  text(ctx, '1090 MHz', rcx, rcy + rr + 18, { size: 10, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
  // örnek hex
  text(ctx, `ham: 8D 4840D6 202CC371C32CE057 6098`, gx, gy + gh + 22, { size: 10.6, family: 'mono', color: 'rgba(208,224,246,0.56)' });

  // Sağ alt: çözülen alanlar
  const Q = { x: 398, y: 468, w: 1142, h: 262 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'ÇÖZÜLEN MESAJ — GERÇEK CRC-24 DOĞRULAMASI', null, COL.green);
  const fields = [
    ['DF', `${info.df}`, 'Downlink Format', a],
    ['ICAO', info.icao, 'uçak adresi (24 bit)', COL.cyan],
    ['TC', `${info.tc}`, 'tanımlama mesajı', b],
    ['ÇAĞRI İŞARETİ', info.callsign, '8 karakter × 6 bit', COL.amber],
    ['CRC-24', info.crcOk ? '✓ 0x000000' : '✗', 'kalan sıfır → sağlam', COL.green],
  ];
  fields.forEach(([l, v, s, c], i) => {
    const x = Q.x + 24 + i * 220, w = 208, y = Q.y + 58;
    const on = Math.floor(mod(t * 0.55, 1) * 5) % 5 === i;
    D.roundRect(ctx, x, y, w, 124, 14);
    ctx.fillStyle = on ? withAlpha(c, 0.16) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = withAlpha(c, on ? 0.8 : 0.24); ctx.lineWidth = on ? 1.8 : 1.1; ctx.stroke();
    text(ctx, l, x + 14, y + 26, { size: 10, family: 'mono', weight: 700, color: withAlpha(c, 0.9), ls: 0.8 });
    text(ctx, v, x + 14, y + 68, { size: String(v).length > 7 ? 25 : 30, family: 'display', weight: 600, color: '#f4f8fd', maxWidth: w - 28 });
    text(ctx, s, x + 14, y + 100, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.55)', maxWidth: w - 24 });
  });
  // alt açıklama: bit alanları
  const bx = Q.x + 24, by = Q.y + 202, bw = Q.w - 48, bh = 26;
  const segs = [['DF+CA 8', 8, COL.amber], ['ICAO 24', 24, COL.cyan], ['ME 56 (TC+CAT+çağrı)', 56, b], ['CRC-24 24', 24, COL.green]];
  let xx = bx;
  segs.forEach(([l, n, c]) => { const w = (n / 112) * bw; D.roundRect(ctx, xx, by, w - 2, bh, 6); ctx.fillStyle = withAlpha(c, 0.28); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.5); ctx.lineWidth = 1; ctx.stroke(); text(ctx, l, xx + w / 2, by + 18, { size: 10, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center', maxWidth: w - 8 }); xx += w; });
  text(ctx, 'Mesaj alanları: 112 bit = 8 + 24 + 56 + 24. CRC ilk 88 bitten hesaplanır, alıcı tüm 112 bitte kalanın sıfır olmasını bekler.', Q.x + 24, Q.y + Q.h - 12, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.62)' });
}

// ---------- Sahne 3: NOAA APT ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'NOAA APT: Satır Satır Görüntü', '2400 Hz AM alt taşıyıcı, 2080 piksellik satır, 1040 Hz Sync A ve 832 darbe Sync B.');
  // Sol: fotoğraf + parametre + güncel durum
  K.photoPanel(ctx, 'img/history/noaa-sat.webp', 60, 186, 242, 232, {
    accent: a, t, badge: 'NOAA-19 · APT', caption: 'NOAA-19 uydusu', credit: 'Foto: NASA / Vandenberg AFB · PD', alignY: 0.28,
  });
  const L = { x: 60, y: 434, w: 242, h: 306 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: a });
  K.panelHead(ctx, L.x + 16, L.y + 26, 'APT — TEKNİK ÖZET', null, a);
  const rows = [['RF bant', '137 MHz'], ['Alt taşıyıcı', '2400 Hz AM'], ['Modülasyon', 'FM (34 kHz bant)'], ['Satır hızı', '2 satır/sn'], ['Piksel hızı', '4160 px/sn'], ['Satır', '2080 piksel'], ['Kanal A/B', '909 px + telemetri'], ['Sync A/B', '1040 Hz · 832 pps']];
  rows.forEach(([l, v], i) => {
    const yy = L.y + 54 + i * 24;
    text(ctx, l, L.x + 16, yy, { size: 9.8, family: 'body', color: 'rgba(208,224,246,0.6)' });
    text(ctx, v, L.x + L.w - 16, yy, { size: 10.2, family: 'mono', weight: 700, color: i >= 7 ? COL.amber : '#f4f8fd', align: 'right' });
  });
  const caseY = L.y + L.h - 64;
  D.roundRect(ctx, L.x + 12, caseY, L.w - 24, 52, 10); ctx.fillStyle = 'rgba(251,191,36,0.09)'; ctx.fill(); ctx.strokeStyle = 'rgba(251,191,36,0.32)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, '2026 DURUMU', L.x + 22, caseY + 16, { size: 8.8, family: 'mono', weight: 700, color: COL.amber, ls: 0.8 });
  text(ctx, 'NOAA-15: 19 Ağu 2025’te emekli.', L.x + 22, caseY + 31, { size: 9.6, family: 'body', color: 'rgba(224,234,248,0.82)' });
  text(ctx, 'Aktif APT yayını yok; arşiv + sentetik.', L.x + 22, caseY + 44, { size: 9.6, family: 'body', color: 'rgba(224,234,248,0.82)' });

  // Sağ üst: sentetik APT satırı ve tarayıcı
  const P = { x: 330, y: 186, w: 1210, h: 258 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: b });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'APT SATIRI — 2080 PİKSEL (0,5 sn) · SENTETİK ÖRNEK', 'Sync A 39 · Space A 47 · Video A 909 · Telem A 45 · Sync B 39 · Space B 47 · Video B 909 · Telem B 45', b);
  // sentetik satır üret (her iki kanal)
  const imgA = new Array(909), imgB = new Array(909);
  for (let i = 0; i < 909; i++) {
    const x = i / 908;
    const cloud = Math.exp(-((x - 0.3) ** 2) / 0.02) * 0.65 + Math.exp(-((x - 0.65) ** 2) / 0.035) * 0.5 + 0.1 * Math.sin(i * 0.2);
    const limb = 0.18 + 0.55 * Math.sin(Math.PI * clamp((x - 0.1) / 0.8, 0, 1)) ** 0.5;
    imgA[i] = Math.round(255 * clamp(0.06 + limb * 0.55 + cloud * 0.55, 0, 1));
    imgB[i] = Math.round(255 * clamp(0.08 + limb * 0.75 + cloud * 0.25, 0, 1));
  }
  const tele = new Array(45); for (let i = 0; i < 45; i++) tele[i] = 0.15 + 0.65 * ((Math.floor(i / 5) % 8) / 8);
  const linePx = DSP.buildAptLine(imgA, imgB, tele, tele);
  const gx = P.x + 30, gy = P.y + 74, gw = P.w - 60, gh = 122;
  // dalga formu (2080 px → 520 örnek özet)
  ctx.save(); ctx.beginPath();
  const cols = 1040;
  for (let i = 0; i < cols; i++) {
    const v = linePx[Math.floor((i / cols) * 2080)];
    const xx = gx + (i / cols) * gw, yy = gy + gh - clamp(v, 0, 1) * (gh - 6);
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  // sync vurguları
  for (const [pxStart, lab] of [[0, 'Sync A'], [1040, 'Sync B']]) {
    const x = gx + (pxStart / 2080) * gw;
    ctx.fillStyle = withAlpha(COL.amber, 0.16); ctx.fillRect(x, gy, (39 / 2080) * gw, gh);
    line(ctx, x, gy, x, gy + gh, { color: withAlpha(COL.amber, 0.5), lw: 1, dash: [3, 4] });
    text(ctx, lab, x + (39 / 2080) * gw + 6, gy + 14, { size: 9.8, family: 'mono', weight: 700, color: COL.amber });
  }
  // alan sınırları
  const bounds = [[0, 'Sync A'], [39, 'Space A'], [86, 'Video A'], [995, 'Telem A'], [1040, 'Sync B'], [1079, 'Space B'], [1126, 'Video B'], [2035, 'Telem B'], [2080, '']];
  bounds.slice(0, -1).forEach(([p0, lab], i) => {
    const p1 = bounds[i + 1][0];
    const x = gx + (p0 / 2080) * gw;
    line(ctx, x, gy + gh, x, gy + gh + 6, { color: 'rgba(255,255,255,0.2)', lw: 1 });
    if (p1 - p0 > 60) text(ctx, lab, x + ((p1 - p0) / 2080) * gw / 2, gy + gh + 22, { size: 10, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.72)', align: 'center' });
  });
  const scan = mod(t * 0.42, 1);
  line(ctx, gx + scan * gw, gy - 6, gx + scan * gw, gy + gh + 6, { color: '#fff', lw: 2 });
  // alt açıklama
  text(ctx, 'Sync A: 1040 Hz kare dalga, 7 çevrim', gx, P.y + P.h - 14, { size: 10.8, family: 'mono', weight: 700, color: COL.amber });
  text(ctx, 'Sync B: 832 darbe/sn, 7 darbe', gx + 320, P.y + P.h - 14, { size: 10.8, family: 'mono', weight: 700, color: COL.amber });
  text(ctx, 'Alıcı: FM demod → 2400 Hz AM zarf → 4160 px/sn örnekleme → Sync korelasyonu', gx + gw, P.y + P.h - 14, { size: 10.6, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'right' });

  // Sağ alt: Sync korelasyonu (gerçek) + sentetik görüntü
  const Q = { x: 330, y: 462, w: 590, h: 278 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 20, Q.y + 28, 'SYNC A KORELASYONU — GERÇEK HESAP', null, COL.green);
  // 2080 + 3 satırlık zarf üzerinde korelasyon
  const env = new Float64Array(2080 + 2080 * 2);
  for (let rep = 0; rep < 3; rep++) for (let i = 0; i < 2080; i++) env[rep * 2080 + i] = linePx[i];
  const tmpl = new Float64Array(39); const sa = DSP.aptSyncA(); for (let i = 0; i < 39; i++) tmpl[i] = sa[i] ? 1 : -1;
  // yalnızca ilk 2200 örnek üzerinde korelasyon (hız için)
  const corr = DSP.correlateNormalized(env.slice(0, 2100), tmpl);
  const gx2 = Q.x + 40, gy2 = Q.y + 62, gw2 = Q.w - 66, gh2 = 110;
  line(ctx, gx2, gy2 + gh2 / 2, gx2 + gw2, gy2 + gh2 / 2, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i < corr.length; i += 4) { const xx = gx2 + (i / 2100) * gw2, yy = gy2 + gh2 / 2 - clamp(corr[i], -0.4, 1) * (gh2 / 2 - 6); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = COL.green; ctx.lineWidth = 2; ctx.shadowColor = COL.green; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
  // eşik çizgisi
  const thrY = gy2 + gh2 / 2 - 0.5 * (gh2 / 2 - 6);
  D.line(ctx, gx2, thrY, gx2 + gw2, thrY, { color: withAlpha(COL.amber, 0.55), lw: 1.2, dash: [4, 5] });
  D.text(ctx, 'eşik 0,5', gx2 + gw2, thrY - 5, { size: 9.2, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  // tepe işaretleri
  for (const px0 of [0, 2080]) {
    if (px0 >= 2100 - 39) continue;
    const peak = corr[px0 + 5] ?? corr[px0];
    const xx = gx2 + ((px0 + 5) / 2100) * gw2, yy = gy2 + gh2 / 2 - clamp(peak, -0.4, 1) * (gh2 / 2 - 6);
    D.glowDot(ctx, xx, yy, 4.5, COL.amber, 12, 1);
    text(ctx, `satır başı +${px0}`, xx + 10, yy - 8, { size: 9.8, family: 'mono', weight: 700, color: COL.amber });
  }
  text(ctx, 'normalize korelasyon eşiği 0,5 → satır hizası bulunur', gx2, Q.y + Q.h - 16, { size: 10.6, family: 'mono', color: 'rgba(208,224,246,0.6)' });

  const V = { x: 940, y: 462, w: 600, h: 278 };
  K.frame(ctx, V.x, V.y, V.w, V.h, { corners: a });
  K.panelHead(ctx, V.x + 20, V.y + 28, 'ÇÖZÜLEN SENTETİK GÖRÜNTÜ — KANAL A / B', '909 piksel × 2 satır (sentetik; gerçek yayın değildir)', a);
  // görüntüyü çubuklarla çiz: 180 sütun × 2 kanal
  const iw = V.w - 56, ih = 118, ix = V.x + 28, iy = V.y + 92;
  for (let ch = 0; ch < 2; ch++) {
    const rows = 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < 180; c++) {
        const idx = Math.floor((c / 180) * 909);
        const x = c / 180;
        const cloud = Math.exp(-((x - 0.3 - 0.05 * r) ** 2) / 0.02) * 0.65 + Math.exp(-((x - 0.65 + 0.04 * r) ** 2) / 0.035) * 0.5 + 0.1 * Math.sin(idx * 0.2 + r * 1.4 + ch);
        const limb = 0.18 + 0.55 * Math.sin(Math.PI * clamp((x - 0.1) / 0.8, 0, 1)) ** 0.5;
        const v = clamp(0.06 + limb * (ch ? 0.75 : 0.55) + cloud * (ch ? 0.25 : 0.55), 0, 1);
        const g = Math.round(255 * Math.pow(v, 0.85));
        ctx.fillStyle = ch === 0 ? `rgb(${Math.round(g * 0.78)},${g},${Math.min(255, Math.round(g * 1.08))})` : `rgb(${g},${Math.round(g * 0.96)},${Math.round(g * 0.86)})`;
        ctx.fillRect(ix + ch * (iw / 2 + 6) + (c / 180) * (iw / 2 - 6), iy + r * 58, (iw / 2 - 6) / 180 + 1, 58);
      }
    }
    text(ctx, ch === 0 ? 'KANAL A (ör. görünür / IR)' : 'KANAL B (ör. kızılötesi)', ix + ch * (iw / 2 + 6) + 8, iy - 8, { size: 9.8, family: 'mono', weight: 700, color: ch === 0 ? COL.cyan : COL.amber });
  }
  // tarama satırı
  const lineY = iy + 58;
  line(ctx, ix, lineY, ix + iw, lineY, { color: 'rgba(255,255,255,0.35)', lw: 1, dash: [4, 4] });
  text(ctx, 'Her satır: Sync A → A video → Sync B → B video. Telemetri takozları kontrast kalibrasyonu sağlar.', V.x + 22, V.y + V.h - 16, { size: 10.6, family: 'body', color: 'rgba(208,224,246,0.62)', maxWidth: V.w - 44 });
}

// ---------- Sahne 4: AIS, Amatör Telsiz ve Açık Protokoller ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'AIS, Amatör Telsiz ve Açık Protokoller', 'Denizde 9600 baud GMSK, amatörde SSB/APRS/FT8: açık protokollerin zenginliği.');
  K.photoPanel(ctx, 'img/history/ham-radio.webp', 60, 186, 300, 226, {
    accent: a, t, badge: 'AMATÖR TELSİZ İSTASYONU', caption: 'SSB · FM · sayısal kipler', credit: 'Foto: Emil Neuerer, DJ4PI · CC BY-SA 3.0', alignY: 0.45,
  });
  const L = { x: 60, y: 428, w: 300, h: 312 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.green });
  K.panelHead(ctx, L.x + 18, L.y + 28, 'AÇIK PROTOKOLLER', null, COL.green);
  const items = [
    ['AIS', '161,975 / 162,025 MHz', '9600 baud GMSK · gemiler'],
    ['APRS', '144,800 MHz (Avrupa)', '1200 baud AFSK · paket'],
    ['FT8', 'HF / 6m / 2m', '8-FSK · 50 Hz · 15 sn'],
    ['Yayın FM', '88–108 MHz', 'WBFM + stereo + RDS'],
  ];
  items.forEach(([k, f, s], i) => {
    const yy = L.y + 62 + i * 58;
    D.roundRect(ctx, L.x + 16, yy, L.w - 32, 48, 11); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(COL.green, 0.18); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, L.x + 28, yy + 20, { size: 13.5, family: 'mono', weight: 700, color: a });
    text(ctx, f, L.x + L.w - 28, yy + 20, { size: 10.6, family: 'mono', color: 'rgba(220,232,247,0.72)', align: 'right' });
    text(ctx, s, L.x + 28, yy + 38, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  });
  K.legalStrip(ctx, 60, 748, 660, 'Dinlemek serbest · yayın yapmak için amatör lisansı gerekir');

  // Sağ üst: VHF/UHF bant planı
  const P = { x: 384, y: 186, w: 1156, h: 244 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'VHF / UHF BANT HARİTASI — AÇIK VE LİSANSLI BANTLAR', null, a);
  const gx = P.x + 40, gy = P.y + 126, gw = P.w - 80;
  // eksen 130..450 MHz log değil ama parçalı: 130–180 ve 420–450
  const segs = [
    { l: '137', n: 'NOAA APT', f: '137 MHz', c: COL.amber, pos: 0.03 },
    { l: '2 m amatör', n: '144–146 MHz', f: '', c: a, pos: 0.1, w: 0.1 },
    { l: '2 m amatör', n: '144–146 MHz', f: '', c: a, pos: 0.09, w: 0.09 },
    { l: 'APRS', n: '144,800 MHz', f: '', c: b, pos: 0.12 },
    { l: 'AIS A', n: '161,975 MHz', f: '', c: COL.green, pos: 0.26 },
    { l: 'AIS B', n: '162,025 MHz', f: '', c: COL.green, pos: 0.3 },
    { l: '70 cm amatör', n: '430–440 MHz', f: '', c: COL.cyan, pos: 0.62, w: 0.16 },
    { l: 'FT8 (HF)', n: 'ör. 7,074 MHz', f: '', c: COL.pink, pos: 0.86 },
  ];
  line(ctx, gx, gy + 34, gx + gw, gy + 34, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  for (let i = 0; i <= 10; i++) { const x = gx + (i / 10) * gw; line(ctx, x, gy + 34, x, gy + 40, { color: 'rgba(255,255,255,0.2)', lw: 1 }); }
  const hop = Math.floor(t * 0.7) % 6;
  const marks = [
    { x: 0.03, l: '137', c: COL.amber, top: 'NOAA APT (arşiv)' },
    { x: 0.1, l: '144–146', c: a, top: '2 m amatör' },
    { x: 0.13, l: '144,8', c: b, top: 'APRS' },
    { x: 0.3, l: '161,975', c: COL.green, top: 'AIS A' },
    { x: 0.33, l: '162,025', c: COL.green, top: 'AIS B' },
    { x: 0.68, l: '430–440', c: COL.cyan, top: '70 cm amatör' },
  ];
  marks.forEach((m, i) => {
    const x = gx + m.x * gw;
    const on = i === hop;
    line(ctx, x, gy - 8, x, gy + 44, { color: withAlpha(m.c, on ? 0.95 : 0.4), lw: on ? 3 : 1.6 });
    circle(ctx, x, gy + 34, on ? 8 : 5, { fill: m.c, stroke: '#06101c', lw: 1.5 });
    text(ctx, m.l, x, gy + 62, { size: 10.2, family: 'mono', weight: 700, color: m.c, align: 'center' });
    if (on) {
      tag(ctx, clamp(x, gx + 70, gx + gw - 70), gy - 22, m.top, { color: '#06101c', bg: m.c, size: 10.6, weight: 700, align: 'center', upper: false });
      circle(ctx, x, gy + 34, 14 + 6 * Math.sin(t * 5), { stroke: withAlpha(m.c, 0.5), lw: 1.4 });
    }
  });
  // bant isimleri
  const bands = [[0.01, 0.22, 'VHF · 137–174 MHz'], [0.6, 0.16, 'UHF · 430–440 MHz'], [0.82, 0.16, 'HF (ayrı ölçek)']];
  bands.forEach(([s, w, l]) => { const x = gx + s * gw; D.roundRect(ctx, x, gy - 52, w * gw, 18, 9); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill(); text(ctx, l, x + (w * gw) / 2, gy - 39, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.6)', align: 'center' }); });
  text(ctx, 'Ölçek şematiktir; her bandın kendi kanal planı ve düzenlemeleri vardır.', P.x + 22, P.y + P.h - 12, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.45)' });

  // Alt sol: AIS GMSK + HDLC paket
  const A = { x: 60, y: 458, w: 724, h: 282 };
  K.frame(ctx, A.x, A.y, A.w, A.h, { corners: COL.green });
  K.panelHead(ctx, A.x + 22, A.y + 30, 'AIS — 9600 BAUD GMSK + HDLC ÇERÇEVE', 'Geminin kimliği, konumu, hızı ve rotası', COL.green);
  const gx2 = A.x + 28, gy2 = A.y + 66, gw2 = A.w - 56, gh2 = 70;
  K.tracePlot(ctx, gx2, gy2, gw2, gh2, (uu) => Math.cos(TAU * 39 * uu + Math.sin(TAU * 3.1 * uu + t * 1.5) * 1.2) * 0.75, { color: COL.green, lw: 1.8, fill: false, samples: 320, axes: false });
  text(ctx, 'sabit zarf · GMSK (faz sürekli)', gx2, gy2 - 6, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  // HDLC çerçeve: bayrak 01111110, training, payload, FCS, bayrak
  const fields = [['BAYRAK', '01111110', COL.amber], ['EĞİTİM', '24 bit', b], ['YÜK', 'MMSI · konum · SOG/COG', a], ['FCS', '16 bit CRC', COL.green], ['BAYRAK', '01111110', COL.amber]];
  let fx2 = gx2; const fw2 = gw2;
  const ws = [0.11, 0.15, 0.44, 0.18, 0.12];
  fields.forEach(([l, s2, c], i) => {
    const w = ws[i] * fw2;
    D.roundRect(ctx, fx2, A.y + 154, w - 3, 50, 9); ctx.fillStyle = withAlpha(c, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.42); ctx.lineWidth = 1.1; ctx.stroke();
    text(ctx, l, fx2 + w / 2, A.y + 175, { size: 10.4, family: 'mono', weight: 700, color: c, align: 'center' });
    text(ctx, s2, fx2 + w / 2, A.y + 192, { size: 9.2, family: 'mono', color: 'rgba(220,232,247,0.68)', align: 'center', maxWidth: w - 10 });
    fx2 += w;
  });
  const aisScan = mod(t * 0.35, 1);
  line(ctx, gx2 + aisScan * fw2, A.y + 148, gx2 + aisScan * fw2, A.y + 210, { color: '#fff', lw: 1.8 });
  text(ctx, 'Örnek çözüm: MMSI 271041815 · 12,4 kn · rota 087° · 41,02°K 29,01°D', A.x + 22, A.y + A.h - 34, { size: 11.4, family: 'mono', weight: 700, color: COL.green });
  text(ctx, 'AIS yayınları açıktır; gemilerin güvenliği için tasarlanmıştır. Türkiye sularında erişim ücretsizdir.', A.x + 22, A.y + A.h - 14, { size: 10.4, family: 'body', color: 'rgba(208,224,246,0.55)' });

  // Alt sağ: FT8 + APRS
  const F = { x: 804, y: 458, w: 736, h: 282 };
  K.frame(ctx, F.x, F.y, F.w, F.h, { corners: b });
  K.panelHead(ctx, F.x + 22, F.y + 30, 'FT8 — 8-FSK · 50 Hz BANT · 15 saniye DİLİM', 'Zayıf sinyalde bile kodlanmış kısa mesajlar', b);
  // 15 saniyelik slot ızgarası: 4 slot, mini waterfall
  const gx3 = F.x + 30, gy3 = F.y + 66, gw3 = F.w - 60, gh3 = 86;
  const cols = 120, rows = 16;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const tx = (c / cols) * 4; // 4 slot
    const inSlot = (tx % 1) < 0.79;
    const tone = Math.floor(((tx % 1) / 0.79) * 8);
    const row = 3 + Math.floor(tone * 1.4);
    let v = 0.12 * DSP.rand(100 + c * 3.1 + r * 7.7 + Math.floor(t * 6) * 0.13);
    if (inSlot && r === row + (Math.floor(tx) % 2)) v += 0.7 + 0.25 * Math.sin(t * 3 + c);
    if (inSlot && r === row + 1 + (Math.floor(tx) % 2)) v += 0.28;
    const g = clamp(v, 0, 1);
    ctx.fillStyle = `rgba(${Math.round(76 + 150 * g)},${Math.round(120 + 110 * g)},${Math.round(180 + 60 * g)},${0.25 + 0.7 * g})`;
    ctx.fillRect(gx3 + (c / cols) * gw3, gy3 + (r / rows) * gh3, gw3 / cols + 1, gh3 / rows + 0.5);
  }
  text(ctx, 'slot 0', gx3, gy3 + gh3 + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  text(ctx, '15 s', gx3 + gw3 / 4, gy3 + gh3 + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  text(ctx, '30 s', gx3 + gw3 / 2, gy3 + gh3 + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  text(ctx, '45 s', gx3 + 3 * gw3 / 4, gy3 + gh3 + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  text(ctx, '60 s', gx3 + gw3, gy3 + gh3 + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  const notes = [['FT8', '8 ton · 79 sembol · Costas dizisi senkron için · 15 sn’lik dilimlerde çalışır'], ['APRS', '144,800 MHz (Avrupa) · 1200 baud AFSK · konum ve kısa mesaj paketleri'], ['Lisans', 'Amatör bandında yayın yapmak için sınav ve çağrı işareti gerekir']];
  notes.forEach(([k, v], i) => {
    const yy = F.y + 194 + i * 28;
    text(ctx, k, F.x + 24, yy, { size: 11, family: 'mono', weight: 700, color: i === 2 ? COL.amber : b });
    text(ctx, v, F.x + 96, yy, { size: 10.8, family: 'body', color: 'rgba(220,232,247,0.72)', maxWidth: F.w - 120 });
  });
}

// ---------- Sahne 5: Yasal Sınırlar ----------
function scene5(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Yasal Sınırlar ve Etik Dinleme', 'Güçlü bir alıcı, doğru kullanıldığında değerlidir: açık yayınları dinle, sınırları bil.');
  const allowed = [
    ['Yayın FM’i', '88–108 MHz · herkese açık yayın'],
    ['ADS-B', '1090 MHz · açık havacılık telemetrisi'],
    ['NOAA APT', '137 MHz · şifresiz meteoroloji (arşiv/sentetik)'],
    ['AIS', '161,975 / 162,025 MHz · açık denizcilik yayını'],
    ['Amatör bantlar', 'dinleme serbest · yayın lisansla'],
  ];
  const banned = [
    ['Şifreli / özel haberleşmeyi çözme', 'İzin verilmeyen dinleme ve mahremiyet ihlali'],
    ['İzinsiz verici çalıştırmak', 'Lisanssız yayın ve parazit ciddi yaptırım doğurur'],
    ['Yayın bastırmak (jamming)', 'Başka bir yayını bozmak açıkça yasaktır'],
    ['Lisanssız yüksek güç TX', 'Antene bağlı testler yalnızca lisanslı bantlarda'],
  ];
  const L = { x: 60, y: 186, w: 736, h: 420 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.green });
  K.panelHead(ctx, L.x + 24, L.y + 32, 'AÇIK VE YASAL — DİNLE, ÖLÇ, ANLA', null, COL.green);
  // kalkan
  const shx = L.x + L.w - 92, shy = L.y + 96;
  ctx.save(); ctx.fillStyle = withAlpha(COL.green, 0.12); ctx.strokeStyle = COL.green; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(shx, shy - 48); ctx.lineTo(shx + 38, shy - 32); ctx.lineTo(shx + 38, shy + 4); ctx.quadraticCurveTo(shx + 38, shy + 38, shx, shy + 54); ctx.quadraticCurveTo(shx - 38, shy + 38, shx - 38, shy + 4); ctx.lineTo(shx - 38, shy - 32); ctx.closePath(); ctx.fill(); ctx.stroke();
  const sw = mod(t * 0.5, 1);
  line(ctx, shx - 22, shy + 2, shx - 6, shy + 18, { color: COL.green, lw: 4.5 });
  line(ctx, shx - 6, shy + 18, shx + 24, shy - 16, { color: COL.green, lw: 4.5 });
  ctx.restore();
  allowed.forEach(([tt, ss], i) => {
    const y = L.y + 66 + i * 66;
    const on = Math.floor(t * 0.8) % allowed.length === i;
    D.roundRect(ctx, L.x + 22, y, L.w - 176, 54, 12); ctx.fillStyle = on ? withAlpha(COL.green, 0.14) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(COL.green, on ? 0.65 : 0.2); ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
    circle(ctx, L.x + 48, y + 27, 13, { fill: withAlpha(COL.green, on ? 0.6 : 0.2), stroke: COL.green, lw: 1.4 });
    text(ctx, '✓', L.x + 48, y + 32, { size: 14, family: 'mono', weight: 700, color: on ? '#04170e' : COL.green, align: 'center' });
    text(ctx, tt, L.x + 72, y + 23, { size: 14.5, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, ss, L.x + 72, y + 41, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.6)' });
  });

  const R = { x: 820, y: 186, w: 720, h: 420 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.coral });
  K.panelHead(ctx, R.x + 24, R.y + 32, 'YASADIŞI / İZİNSİZ — YAPMA', null, COL.coral);
  banned.forEach(([tt, ss], i) => {
    const y = R.y + 64 + i * 82;
    const on = Math.floor(t * 0.7 + 1) % banned.length === i;
    D.roundRect(ctx, R.x + 22, y, R.w - 44, 68, 14); ctx.fillStyle = on ? withAlpha(COL.coral, 0.14) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(COL.coral, on ? 0.7 : 0.22); ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
    circle(ctx, R.x + 50, y + 34, 15, { fill: withAlpha(COL.coral, on ? 0.6 : 0.18), stroke: COL.coral, lw: 1.4 });
    text(ctx, '✕', R.x + 50, y + 40, { size: 15, family: 'mono', weight: 700, color: on ? '#24060a' : COL.coral, align: 'center' });
    text(ctx, tt, R.x + 78, y + 29, { size: 15, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, ss, R.x + 78, y + 50, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.64)' });
  });
  // alt: fotoğraf + yasal not
  K.photoPanel(ctx, 'img/history/yagi.webp', 60, 622, 250, 126, {
    accent: COL.green, t, badge: 'ANTEN', caption: 'Yagi anten', credit: 'Foto: Henryk Kotowski · CC BY 2.5', alignY: 0.5, kenBurns: 0.02,
  });
  const N = { x: 326, y: 622, w: 1214, h: 126 };
  roundRect(ctx, N.x, N.y, N.w, N.h, 16); ctx.fillStyle = 'rgba(94,230,168,0.06)'; ctx.fill(); ctx.strokeStyle = 'rgba(94,230,168,0.28)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'HUKUKİ ÇERÇEVE — Bu ders hukuki tavsiye değildir', N.x + 22, N.y + 30, { size: 10.8, family: 'mono', weight: 700, color: COL.green, ls: 0.6 });
  D.paragraph(ctx, 'Türkiye’de frekans kullanımı, haberleşme cihazları ve amatör telsizcilik Bilgi Teknolojileri ve İletişim Kurumu (BTK) mevzuatına tabidir; amatör lisans sınavları yetkili kurumlarca düzenlenir. Yayın yapmadan önce lisansınızın kapsamını, güç sınırlarını ve bant planını doğrulayın. Laboratuvarda kablolu döngü ve zayıflatıcı kullanın; asla antene bağlı izinsiz test yapmayın.', N.x + 22, N.y + 54, N.w - 44, { size: 11.8, color: 'rgba(224,238,247,0.8)', lh: 1.42, maxLines: 4 });
  text(ctx, 'Ölç, dinle, anla — ama başkasının haberleşmesine dokunma.', N.x + N.w - 22, N.y + N.h - 14, { size: 11.6, family: 'display', weight: 600, color: COL.green, align: 'right' });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
