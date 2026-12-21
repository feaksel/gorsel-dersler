// Bölüm 07 — Senkronizasyon (4 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: AGC ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'AGC ve Sinyal Seviyesi', 'Giriş 30 dB oynarken çıkışı hedefte tut: hızlı atak, yavaş bırakma.');
  const pin = -68 + 18 * Math.sin(t * 0.55); // −86..−50 dBm
  const lag = 0.35;
  const targetGain = -12 - pin;
  const pinLag = -68 + 18 * Math.sin(t * 0.55 - lag);
  const gain = clamp(-12 - pinLag, 10, 70);
  const pout = pin + gain;
  const colOut = Math.abs(pout + 12) < 2 ? COL.green : COL.amber;

  // Sol üst: kapalı çevrim blok diyagramı
  const L = { x: 60, y: 186, w: 900, h: 300 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: a });
  K.panelHead(ctx, L.x + 22, L.y + 30, 'KAPALI ÇEVRİM AGC — HEDEF ÇIKIŞ −12 dBFS', null, a);
  const by = L.y + 86;
  K.block(ctx, L.x + 24, by, 132, 74, { title: 'GİRİŞ', sub: `${K.fmt(pin, 1)} dBm`, color: COL.amber, t });
  K.block(ctx, L.x + 210, by, 168, 74, { title: 'AYARLI KAZANÇ', sub: `+${K.fmt(gain, 1)} dB`, color: a, t });
  K.block(ctx, L.x + 432, by, 132, 74, { title: 'ÇIKIŞ', sub: `${K.fmt(pout, 1)} dBFS`, color: colOut, t });
  K.block(ctx, L.x + 620, by, 246, 74, { title: 'SEVİYE DEDEKTÖRÜ', sub: 'ortalama güç → hata = hedef − ölçüm', color: b, t });
  K.flowLine(ctx, L.x + 156, by + 37, L.x + 210, by + 37, { color: COL.amber, t, speed: 0.6, dots: 2, size: 2.8 });
  K.flowLine(ctx, L.x + 378, by + 37, L.x + 432, by + 37, { color: a, t, speed: 0.6, dots: 2, size: 2.8 });
  K.flowLine(ctx, L.x + 564, by + 37, L.x + 620, by + 37, { color: colOut, t, speed: 0.6, dots: 2, size: 2.8 });
  // geri besleme yolu
  const fbY = by + 122;
  line(ctx, L.x + 743, by + 74, L.x + 743, fbY, { color: withAlpha(b, 0.5), lw: 1.6 });
  line(ctx, L.x + 743, fbY, L.x + 294, fbY, { color: withAlpha(b, 0.5), lw: 1.6 });
  line(ctx, L.x + 294, fbY, L.x + 294, by + 74, { color: withAlpha(b, 0.5), lw: 1.6 });
  for (let i = 0; i < 4; i++) { const s = mod(t * 0.4 + i / 4, 1); D.glowDot(ctx, lerp(L.x + 743, L.x + 294, s), fbY, 2.8, b, 8, Math.min(1, s * 8, (1 - s) * 8)); }
  tag(ctx, L.x + 520, fbY - 16, 'AGC kontrol: PI döngü · hızlı atak · yavaş bırakma', { color: b, bg: 'rgba(180,140,255,0.14)', border: withAlpha(b, 0.35), size: 10.2, align: 'center', upper: false });
  // alt: giriş/çıkış/karşılaştırma çubukları
  K.meter(ctx, L.x + 24, L.y + 244, 390, 10, clamp((pin + 90) / 50, 0, 1), { color: COL.amber, label: 'GİRİŞ −90…−40 dBm', value: `${K.fmt(pin, 1)} dBm` });
  K.meter(ctx, L.x + 452, L.y + 244, 424, 10, clamp((pout + 30) / 30, 0, 1), { color: colOut, label: 'ÇIKIŞ −30…0 dBFS (hedef −12)', value: `${K.fmt(pout, 1)} dBFS` });
  // hedef işareti
  const tx = L.x + 452 + 424 * (18 / 30);
  line(ctx, tx, L.y + 238, tx, L.y + 260, { color: '#fff', lw: 1.6 });

  // Sol alt: zaman serisi (gerçek simülasyon)
  const T = { x: 60, y: 506, w: 900, h: 220 };
  K.frame(ctx, T.x, T.y, T.w, T.h, { corners: COL.green });
  K.panelHead(ctx, T.x + 22, T.y + 30, 'GİRİŞ vs ÇIKIŞ — 10 SANİYELİK PENCERE', null, COL.green);
  const gx = T.x + 46, gy = T.y + 60, gw = T.w - 76, gh = 118;
  // iki eğri: giriş dBm (amber, −90..−40) ve çıkış dBFS (−30..0)
  const tspan = 10;
  line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  K.tracePlot(ctx, gx, gy, gw, gh, (uu) => { const tt = t - tspan + uu * tspan; return (( -68 + 18 * Math.sin(tt * 0.55) ) + 90) / 50 - 1 + 0.0; }, { color: COL.amber, lw: 2.1, fill: false, samples: 200, axes: false });
  K.tracePlot(ctx, gx, gy, gw, gh, (uu) => { const tt = t - tspan + uu * tspan; const g = clamp(-12 - (-68 + 18 * Math.sin(tt * 0.55 - lag)), 10, 70); const po = (-68 + 18 * Math.sin(tt * 0.55)) + g; return (po + 15) / 3.2 - 1; }, { color: COL.green, lw: 2.5, fill: false, samples: 200, axes: false, glow: 8 });
  text(ctx, 'giriş (üst-alt: −90…−40 dBm)', T.x + 24, T.y + T.h - 14, { size: 10.6, family: 'mono', color: COL.amber });
  text(ctx, 'çıkış −12 dBFS hedefinde sabit', T.x + T.w - 24, T.y + T.h - 14, { size: 10.6, family: 'mono', weight: 700, color: COL.green, align: 'right' });

  // Sağ: kazanç dağılımı + RTL-SDR notu
  const R = { x: 984, y: 186, w: 556, h: 540 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'GÜRÜLTÜ FIGÜRÜ ve KAZANÇ DAĞILIMI', null, b);
  text(ctx, 'F_toplam = F1 + (F2−1)/G1 + …', R.x + 22, R.y + 74, { size: 14, family: 'mono', weight: 600, color: '#f4f8fd' });
  const rows = [
    ['LNA kazancı yeterli', 'ilk kademe gürültüyü bastırır', COL.green],
    ['ADC doymuyor', 'giriş −10 dBFS altında kalmalı', a],
    ['Aşırı kazanç', 'bozulma (IMD) ve hayalet büyür', COL.coral],
    ['Eksik kazanç', 'kuantizasyon tabanı sinyali yer', COL.amber],
  ];
  rows.forEach(([tt, ss, c], i) => {
    const y = R.y + 98 + i * 58;
    roundRect(ctx, R.x + 22, y, R.w - 44, 46, 11); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.2); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, tt, R.x + 36, y + 20, { size: 12.8, family: 'display', weight: 600, color: c });
    text(ctx, ss, R.x + 36, y + 37, { size: 10.8, family: 'mono', color: 'rgba(220,232,247,0.68)' });
  });
  // adım animasyonu (manuel kazanç)
  text(ctx, 'RTL-SDR: otomatik yerine elle kazanç adımı', R.x + 22, R.y + 354, { size: 11.4, family: 'mono', weight: 700, color: COL.amber });
  const steps = 12;
  const active = Math.floor(mod(t * 1.2, steps * 1.0));
  for (let i = 0; i < steps; i++) {
    const x = R.x + 24 + i * 42;
    roundRect(ctx, x, R.y + 368, 34, 22, 6);
    ctx.fillStyle = i === active ? COL.amber : 'rgba(255,255,255,0.05)'; ctx.fill();
    text(ctx, `${(-10 + i * 4.9).toFixed(0)}`, x + 17, R.y + 383, { size: 9.2, family: 'mono', weight: 700, color: i === active ? '#06101c' : 'rgba(208,224,246,0.55)', align: 'center' });
  }
  text(ctx, 'dB adımları (temsili): sinyali 6–12 dB tabanın üstüne çıkar', R.x + 22, R.y + 408, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  D.paragraph(ctx, 'AGC çıkış seviyesini sabitler; ama girişteki düşük SNR’ı iyileştirmez. Gürültü figürünü ve kazancı değiştirmek için ön uçtaki LNA ile oynamak gerekir.', R.x + 22, R.y + 438, R.w - 44, { size: 11.8, color: 'rgba(220,232,247,0.72)', lh: 1.45, maxLines: 4 });
}

// ---------- Sahne 2: CFO ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Taşıyıcı Frekans Ofseti (CFO)', 'Osilatörler farklıdır: takımyıldız döner, döngü frekansı çeker.');
  const f0 = 2500, fc = 100; // 2.5 kHz @ 100 MHz = 25 ppm
  const ppm = (f0 / (fc * 1e6)) * 1e6;
  const rot = TAU * 0.3 * t;
  const drawCloud = (cx, cy, size, angle, col, locked, alpha = 1) => {
    const plane = K.iqPlane(ctx, cx, cy, size, { span: 1.55, color: col, alpha });
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const pts = [[0.707, 0.707], [-0.707, 0.707], [-0.707, -0.707], [0.707, -0.707]];
    for (let n = 0; n < 190; n++) {
      const p = pts[n % 4];
      const seed = 100 + n * 11.3 + Math.floor(t * 6) * 0.31;
      const rr = locked ? 0.075 : 0.09;
      const xi = p[0] + DSP.gauss(seed) * rr, xq = p[1] + DSP.gauss(seed + 31.7) * rr;
      const ri = xi * ca - xq * sa, rq = xi * sa + xq * ca;
      circle(ctx, plane.mx(ri), plane.my(rq), 2.3, { fill: withAlpha(col, locked ? 0.55 : 0.6) });
    }
    pts.forEach((p) => {
      const ri = p[0] * ca - p[1] * sa, rq = p[0] * sa + p[1] * ca;
      const x = plane.mx(ri), y = plane.my(rq);
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4 + angle); ctx.fillStyle = '#f8fbff'; ctx.fillRect(-4, -4, 8, 8); ctx.restore();
    });
    return plane;
  };
  // Sol: CFO öncesi — dönen
  const L = { x: 60, y: 186, w: 760, h: 330 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.coral });
  K.panelHead(ctx, L.x + 22, L.y + 30, 'CFO ÖNCESİ — TAKIMYILDIZ DÖNÜYOR', `Δf = ${K.fmt(f0 / 1000, 1)} kHz  ·  ${K.fmt(ppm, 0)} ppm @ 100 MHz`, COL.coral);
  const p1 = drawCloud(L.x + 40, L.y + 70, 236, rot, COL.coral, false);
  // dönüş yayı
  ctx.save(); ctx.strokeStyle = withAlpha(COL.coral, 0.6); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(p1.cx, p1.cy, 94, rot, rot + 1.1); ctx.stroke(); ctx.restore();
  const arrowAng = rot + 1.1;
  arrow(ctx, p1.cx + 94 * Math.cos(arrowAng - 0.06), p1.cy + 94 * Math.sin(arrowAng - 0.06), p1.cx + 94 * Math.cos(arrowAng + 0.06), p1.cy + 94 * Math.sin(arrowAng + 0.06), { color: COL.coral, lw: 2.4, head: 12 });
  const rr = [
    ['CFO', `${K.fmt(f0, 0)} Hz`, COL.coral],
    ['KARARLAR', 'sürekli kayıyor', COL.coral],
    ['FAZ HATASI', 'dönüyor', COL.coral],
  ];
  rr.forEach(([l, v, c], i) => K.readout(ctx, L.x + 316, L.y + 86 + i * 70, 190, 58, l, v, { color: c }));
  text(ctx, 'Her sembol bir öncekinden farklı açıyla gelir; karar sınırları anlamını yitirir.', L.x + 316, L.y + L.h - 24, { size: 11.4, family: 'body', color: 'rgba(220,232,247,0.7)', maxWidth: 420 });

  // Sağ: CFO sonrası — kilitli
  const R = { x: 844, y: 186, w: 696, h: 330 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.green });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'CFO SONRASI — COSTAS İLE KİLİTLİ', 'Kaba arama + ince döngü: artık dönüş yok', COL.green);
  const p2 = drawCloud(R.x + 32, R.y + 70, 236, Math.PI / 4 * 0 + 0.06 * Math.sin(t * 1.4), COL.green, true);
  K.readout(ctx, R.x + 300, R.y + 86, 178, 58, 'KALINTI OFSET', '< 1 Hz', { color: COL.green });
  K.readout(ctx, R.x + 492, R.y + 86, 178, 58, 'FAZ RMS', '≈ 1,8°', { color: a });
  K.readout(ctx, R.x + 300, R.y + 156, 178, 58, 'KİLİT DURUMU', 'KİLİTLİ ✓', { color: COL.green });
  K.readout(ctx, R.x + 492, R.y + 156, 178, 58, 'SEMBOL KARARI', 'NET', { color: COL.green });
  text(ctx, 'Döngü hem fazı hem frekansı izler; kalan 90° belirsizliği çerçeve çözer.', R.x + 300, R.y + 250, { size: 11.4, family: 'body', color: 'rgba(220,232,247,0.7)', maxWidth: 372 });
  text(ctx, 'Kaynak: alıcı–verici kristal toleransı', R.x + 300, R.y + 280, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.55)', maxWidth: 372 });

  // Alt sol: kaba + ince düzeltme zinciri
  const B = { x: 60, y: 536, w: 760, h: 190 };
  K.frame(ctx, B.x, B.y, B.w, B.h, { corners: a });
  K.panelHead(ctx, B.x + 22, B.y + 30, 'İKİ AŞAMALI CFO DÜZELTMESİ', null, a);
  K.block(ctx, B.x + 22, B.y + 72, 186, 72, { title: 'KABA ARAMA', sub: 'FFT tepe / pilot → 2,5 kHz', color: COL.amber, t });
  K.flowLine(ctx, B.x + 208, B.y + 108, B.x + 266, B.y + 108, { color: a, t, speed: 0.7, dots: 3, size: 3 });
  K.block(ctx, B.x + 272, B.y + 72, 218, 72, { title: 'NCO × e^(−j2πΔf n)', sub: 'kaba ofset çıkarılır', color: a, t });
  K.flowLine(ctx, B.x + 490, B.y + 108, B.x + 542, B.y + 108, { color: COL.green, t, speed: 0.7, dots: 3, size: 3 });
  K.block(ctx, B.x + 548, B.y + 72, 190, 72, { title: 'COSTAS (İNCE)', sub: 'artan fazı sıfıra çeker', color: COL.green, t });
  text(ctx, 'Kaba arama yakalama aralığını genişletir; Costas döngüsü doğruluğu sağlar.', B.x + 22, B.y + B.h - 16, { size: 11.4, family: 'body', color: 'rgba(220,232,247,0.68)' });

  // Alt sağ: ppm tablosu
  const Q = { x: 844, y: 536, w: 696, h: 190 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: b });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'PPM → HERTZ: Δf = f_c · ε', null, b);
  const rows = [['1 ppm', '100 MHz', '100 Hz'], ['25 ppm', '100 MHz', '2,5 kHz'], ['50 ppm', '1 GHz', '50 kHz'], ['0,5 ppm (TCXO)', '1 GHz', '500 Hz']];
  rows.forEach(([p, f, hz], i) => {
    const yy = Q.y + 62 + i * 30;
    const on = i === (Math.floor(t * 0.6) % rows.length);
    roundRect(ctx, Q.x + 22, yy, Q.w - 44, 25, 7); ctx.fillStyle = on ? withAlpha(b, 0.15) : 'rgba(255,255,255,0.028)'; ctx.fill();
    text(ctx, p, Q.x + 34, yy + 17, { size: 11.4, family: 'mono', weight: 700, color: on ? b : 'rgba(220,232,247,0.72)' });
    text(ctx, f, Q.x + 210, yy + 17, { size: 11.2, family: 'mono', color: 'rgba(208,224,246,0.6)' });
    text(ctx, hz, Q.x + Q.w - 34, yy + 17, { size: 11.8, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(220,232,247,0.72)', align: 'right' });
  });
}

// ---------- Sahne 3: Zamanlama ve Göz Diyagramı ----------
function rcPulse(x, alpha) {
  if (Math.abs(x) < 1e-9) return 1;
  const sinc = Math.sin(Math.PI * x) / (Math.PI * x);
  const den = 1 - Math.pow(2 * alpha * x, 2);
  if (Math.abs(den) < 1e-6) return (Math.PI / 4) * Math.sin(Math.PI / (2 * alpha)) / (Math.PI / (2 * alpha));
  return sinc * Math.cos(Math.PI * alpha * x) / den;
}
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Zamanlama ve Sembol Senkronu', 'Göz diyagramının en açık noktasında örnekle: eşleşen filtre + TED.');
  const alpha = 0.35, sps = 16, nsym = 26, halfSpan = 5;
  const syms = [];
  for (let n = 0; n < nsym; n++) syms.push(DSP.rand(50 + n * 3.77) > 0.5 ? 1 : -1);
  for (let n = 0; n < halfSpan; n++) { syms.unshift(1); syms.push(-1); }
  const off = 0.33 * Math.sin(t * 0.55); // sembol cinsinden zamanlama hatası ±0.33
  const evalAt = (symIdx, frac) => {
    let s = 0;
    for (let m = -halfSpan; m <= halfSpan; m++) s += syms[symIdx + m + halfSpan] * rcPulse(frac - m, alpha);
    return s;
  };
  // göz diyagramı izleri: 2 sembol genişlik
  const traces = 24;
  const U = 2 * sps;
  const traceVals = [];
  for (let s = 0; s < traces; s++) {
    const arr = [];
    for (let q = 0; q <= U; q++) {
      // u: −1..+1 sembol; s dilimi başlangıcı
      const tau = (q - sps) / sps + off;
      let v = 0;
      for (let m = -halfSpan; m <= halfSpan; m++) v += syms[s + m + halfSpan + 1] * rcPulse(tau - m, alpha);
      arr.push(v);
    }
    traceVals.push(arr);
  }
  // örnekleme anındaki değerler
  const sampleVals = [];
  for (let s = 0; s < traces; s++) {
    const idx = sps; // q = sps → tau = off
    sampleVals.push(traceVals[s][idx]);
  }
  const minAbs = Math.min(...sampleVals.map((v) => Math.abs(v)));
  const eyeOpen = clamp(minAbs, 0, 1.2);
  const colSt = eyeOpen > 0.55 ? COL.green : eyeOpen > 0.3 ? COL.amber : COL.coral;

  const P = { x: 60, y: 186, w: 900, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: colSt });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'GÖZ DİYAGRAMI — YÜKSELTİLMİŞ KOSİNÜS (α = 0,35)', `Zamanlama hatası τ = ${K.fmt(off, 2)} sembol  ·  göz açıklığı ${K.fmt(minAbs * 100, 0)}%`, colSt);
  const gx = P.x + 56, gy = P.y + 80, gw = P.w - 100, gh = 300;
  // ızgara
  for (let i = 0; i <= 8; i++) line(ctx, gx + (gw * i) / 8, gy, gx + (gw * i) / 8, gy + gh, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  for (let j = 0; j <= 4; j++) line(ctx, gx, gy + (gh * j) / 4, gx + gw, gy + (gh * j) / 4, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  // izler
  traceVals.forEach((arr, s) => {
    ctx.save(); ctx.beginPath();
    arr.forEach((v, q) => { const xx = gx + (q / U) * gw, yy = gy + gh / 2 - (clamp(v, -1.5, 1.5) / 1.5) * (gh / 2 - 8); if (q === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); });
    ctx.strokeStyle = withAlpha(a, 0.32); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  });
  // ideal örnekleme anı (τ=0) ve mevcut an (τ=off)
  const xIdeal = gx + 0.5 * gw, xCur = gx + (0.5 + off / 2) * gw;
  line(ctx, xIdeal, gy, xIdeal, gy + gh, { color: withAlpha(COL.amber, 0.5), lw: 1.4, dash: [4, 5] });
  text(ctx, 'ideal τ=0', xIdeal, gy - 8, { size: 10.4, family: 'mono', color: COL.amber, align: 'center' });
  line(ctx, xCur, gy, xCur, gy + gh, { color: colSt, lw: 2.4 });
  text(ctx, `şimdiki örnekleme`, xCur, gy + gh + 22, { size: 10.8, family: 'mono', weight: 700, color: colSt, align: 'center' });
  sampleVals.forEach((v) => {
    const yy = gy + gh / 2 - (clamp(v, -1.5, 1.5) / 1.5) * (gh / 2 - 8);
    circle(ctx, xCur, yy, 3.6, { fill: Math.abs(v) > 0.5 ? COL.green : COL.coral, stroke: '#06101c', lw: 1 });
  });
  text(ctx, '2 sembol süresi →', gx + gw, gy + gh + 22, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
  // alt okumalar
  const ros = [['ZAMANLAMA HATASI', `${K.fmt(off, 3)} T`, colSt], ['GÖZ AÇIKLIĞI', `%${K.fmt(clamp(minAbs, 0, 1) * 100, 0)}`, colSt], ['SEMBOL HIZI', '1 MBaud', a], ['FİLTRE', 'RC α = 0,35', b]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, P.x + 24 + i * 204, P.y + 462, 190, 60, l, v, { color: c }));

  // Sağ üst: göz açıklığı eğrisi (gerçek hesap)
  const R = { x: 984, y: 186, w: 556, h: 250 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'GÖZ AÇIKLIĞI vs ZAMANLAMA HATASI', 'En dik noktada hataya duyarlılık artar', a);
  const gx2 = R.x + 52, gy2 = R.y + 68, gw2 = R.w - 80, gh2 = 128;
  line(ctx, gx2, gy2 + gh2, gx2 + gw2, gy2 + gh2, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  line(ctx, gx2, gy2, gx2, gy2 + gh2, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  const curve = [];
  for (let i = 0; i <= 50; i++) {
    const tau = -0.5 + i / 50;
    let mn = 9;
    for (let s = 0; s < traces; s++) {
      let v = 0; for (let m = -halfSpan; m <= halfSpan; m++) v += syms[s + m + halfSpan + 1] * rcPulse(tau - m, alpha);
      mn = Math.min(mn, Math.abs(v));
    }
    curve.push(mn);
  }
  ctx.save(); ctx.beginPath();
  curve.forEach((v, i) => { const xx = gx2 + (i / 50) * gw2, yy = gy2 + gh2 - clamp(v / 1.2, 0, 1) * gh2; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); });
  ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
  const cx2 = gx2 + ((off + 0.5)) * gw2, cy2 = gy2 + gh2 - clamp(minAbs / 1.2, 0, 1) * gh2;
  line(ctx, cx2, gy2, cx2, gy2 + gh2, { color: colSt, lw: 1.6, dash: [4, 4] });
  D.glowDot(ctx, cx2, cy2, 5, colSt, 12, 1);
  text(ctx, '−0,5 T', gx2, gy2 + gh2 + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  text(ctx, '0 (en açık)', gx2 + gw2 / 2, gy2 + gh2 + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  text(ctx, '+0,5 T', gx2 + gw2, gy2 + gh2 + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  text(ctx, eyeOpen > 0.55 ? 'Göz açık: kararlar güvenilir.' : eyeOpen > 0.3 ? 'Göz daralıyor: TED düzeltmeli.' : 'Göz kapandı: örnekleme yanlış yerde!', R.x + 22, R.y + R.h - 14, { size: 11.6, family: 'body', weight: 600, color: colSt });

  // Sağ alt: zamanlama kurtarma döngüsü
  const Q = { x: 984, y: 456, w: 556, h: 270 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: b });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'ZAMANLAMA KURTARMA DÖNGÜSÜ', null, b);
  const bl = [
    ['Eşleşen filtre', 'RRC → maksimum SNR', a],
    ['TED (Gardner)', 'erken − geç örnek farkı', COL.amber],
    ['Kesirli interpolatör', 'Farrow / polinom gecikme', b],
    ['Sembol kararı', 'göz merkezinde örnek', COL.green],
  ];
  bl.forEach(([tt, ss, c], i) => {
    const y = Q.y + 62 + i * 46;
    roundRect(ctx, Q.x + 22, y, 236, 36, 10); ctx.fillStyle = withAlpha(c, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.28); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, tt, Q.x + 34, y + 16, { size: 11.8, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, ss, Q.x + 34, y + 30, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.58)' });
    K.flowLine(ctx, Q.x + 258, y + 18, Q.x + 286, y + 18, { color: c, t, speed: 0.6, dots: 2, size: 2.6 });
  });
  // geri besleme
  line(ctx, Q.x + 300, Q.y + 236, Q.x + 318, Q.y + 236, { color: withAlpha(b, 0.5), lw: 1.6 });
  line(ctx, Q.x + 318, Q.y + 236, Q.x + 318, Q.y + 152, { color: withAlpha(b, 0.5), lw: 1.6 });
  line(ctx, Q.x + 318, Q.y + 152, Q.x + 300, Q.y + 152, { color: withAlpha(b, 0.5), lw: 1.6 });
  text(ctx, 'hata → interpolatör', Q.x + 318, Q.y + 250, { size: 10, family: 'mono', color: b, align: 'center' });
  D.paragraph(ctx, 'Örnekleme anı kayarsa göz kapanır; TED hata işaretini kesirli gecikmeye çevirir. Döngü, örneklemeyi gözün en açık noktasına kilitler.', Q.x + 336, Q.y + 76, 200, { size: 11.4, color: 'rgba(220,232,247,0.7)', lh: 1.45, maxLines: 6 });
}

// ---------- Sahne 4: Costas Döngüsü ----------
function simCostas() {
  const Kp = 0.12, Ki = 0.004, f0 = 0.006, phi0 = 0.9, N = 700;
  let phase = 0, freq = 0;
  const before = [], after = [], errs = [], phaseErr = [];
  for (let n = 0; n < N; n++) {
    const si = (DSP.rand(100 + n * 1.37) > 0.5 ? 1 : -1) / Math.SQRT2;
    const sq = (DSP.rand(200 + n * 2.11) > 0.5 ? 1 : -1) / Math.SQRT2;
    const ang = TAU * f0 * n + phi0;
    const c = Math.cos(ang), sN = Math.sin(ang);
    const yi = si * c - sq * sN + DSP.gauss(700 + n * 1.9) * 0.07;
    const yq = si * sN + sq * c + DSP.gauss(800 + n * 2.3) * 0.07;
    const cp = Math.cos(-phase), sp = Math.sin(-phase);
    const ri = yi * cp - yq * sp, rq = yi * sp + yq * cp;
    const ei = ri >= 0 ? 1 : -1, eq = rq >= 0 ? 1 : -1;
    const err = (ei * rq - eq * ri) / 2;
    freq += Ki * err; phase += freq + Kp * err;
    if (n > 300 && n < 460) before.push({ i: yi, q: yq, err: err });
    if (n >= 500 && n < 660) after.push({ i: ri, q: rq, err });
    errs.push(err);
    const pe = phase - (TAU * f0 * n + phi0);
    const m = ((pe % (Math.PI / 2)) + Math.PI / 2 + Math.PI / 4) % (Math.PI / 2) - Math.PI / 4;
    phaseErr.push(m);
  }
  let se = 0, cnt = 0; for (let n = 500; n < N; n++) { se += phaseErr[n] ** 2; cnt++; }
  return { before, after, errs, phaseErr, rmsDeg: Math.sqrt(se / cnt) * 180 / Math.PI, freqEnd: errs[N - 1] !== undefined ? freq : 0, Kp, Ki };
}
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Costas Döngüsü ve Faz Kilidi', 'Karar yönlü faz dedektörü + PI döngü filtresi + NCO: taşıyıcıyı veriden kurtarmak.');
  const sim = simCostas();
  // Üst: blok diyagramı
  const T = { x: 60, y: 186, w: 1480, h: 150 };
  K.frame(ctx, T.x, T.y, T.w, T.h, { corners: a });
  K.panelHead(ctx, T.x + 22, T.y + 28, 'COSTAS DÖNGÜSÜ — KAPALI ÇEVRİM', `Kp = ${sim.Kp}  ·  Ki = ${sim.Ki}  ·  ζ ≈ 0,707  ·  Bn·T ≈ 0,02`, a);
  const by = T.y + 62, bh = 66;
  const bls = [
    { x: 84, w: 150, t: 'GİRİŞ z[n]', s: 'karma örnek', c: COL.cyan },
    { x: 286, w: 174, t: 'KARMA ÇARPICI', s: '× e^(−jφ̂)', c: a },
    { x: 512, w: 180, t: 'FAZ DEDEKTÖRÜ', s: 'e = sgn(I)·Q − sgn(Q)·I', c: COL.amber },
    { x: 744, w: 190, t: 'DÖNGÜ FİLTRESİ (PI)', s: 'Kp + Ki/(1−z⁻¹)', c: b },
    { x: 986, w: 176, t: 'NCO', s: 'f̂ ve φ̂ üretir', c: COL.green },
    { x: 1218, w: 290, t: 'ÇIKIŞ: I, Q', s: 'kilitli takımyıldız → karar', c: COL.green },
  ];
  bls.forEach((bl) => K.block(ctx, bl.x, by, bl.w, bh, { title: bl.t, sub: bl.s, color: bl.c, t, active: 0.85 }));
  for (let i = 0; i < bls.length - 1; i++) K.flowLine(ctx, bls[i].x + bls[i].w, by + bh / 2, bls[i + 1].x, by + bh / 2, { color: a, t, speed: 0.65, dots: 2, size: 2.8 });
  // geri besleme NCO → karıştırıcı
  const fbY = T.y + 140;
  line(ctx, 1074, by + bh, 1074, fbY, { color: withAlpha(COL.green, 0.55), lw: 1.6 });
  line(ctx, 1074, fbY, 373, fbY, { color: withAlpha(COL.green, 0.55), lw: 1.6 });
  line(ctx, 373, fbY, 373, by + bh, { color: withAlpha(COL.green, 0.55), lw: 1.6 });
  for (let i = 0; i < 4; i++) { const s = mod(t * 0.45 + i / 4, 1); D.glowDot(ctx, lerp(1074, 373, s), fbY, 2.6, COL.green, 8, Math.min(1, s * 9, (1 - s) * 9)); }
  text(ctx, 'geri besleme: faz/frekans düzeltmesi', 720, fbY - 6, { size: 10, family: 'mono', weight: 600, color: COL.green, align: 'center' });

  // Sol alt: önce / sonra takımyıldızları
  const B = { x: 60, y: 356, w: 740, h: 384 };
  K.frame(ctx, B.x, B.y, B.w, B.h, { corners: b });
  K.panelHead(ctx, B.x + 22, B.y + 30, 'DÖNGÜ ÖNCESİ / SONRASI — GERÇEK SİMÜLASYON', 'QPSK · CFO = 6 kHz @ 1 MBaud · φ₀ = 0,9 rad · AWGN', b);
  const pl1 = K.iqPlane(ctx, B.x + 24, B.y + 70, 250, { span: 1.7, color: COL.coral });
  const pl2 = K.iqPlane(ctx, B.x + 300, B.y + 70, 250, { span: 1.7, color: COL.green });
  sim.before.forEach((p) => circle(ctx, pl1.mx(p.i), pl1.my(p.q), 2.5, { fill: withAlpha(COL.coral, 0.6) }));
  sim.after.forEach((p) => circle(ctx, pl2.mx(p.i), pl2.my(p.q), 2.5, { fill: withAlpha(COL.green, 0.62) }));
  [[0.707, 0.707], [-0.707, 0.707], [-0.707, -0.707], [0.707, -0.707]].forEach(([ii, qq]) => {
    for (const pl of [pl1, pl2]) { ctx.fillStyle = '#f8fbff'; ctx.fillRect(pl.mx(ii) - 3, pl.my(qq) - 3, 6, 6); }
  });
  text(ctx, 'ÖNCE: CFO ile dönen bulut', B.x + 24, B.y + 70 + 262, { size: 11.6, family: 'mono', weight: 700, color: COL.coral });
  text(ctx, 'SONRA: kilitli QPSK', B.x + 300, B.y + 70 + 262, { size: 11.6, family: 'mono', weight: 700, color: COL.green });
  K.readout(ctx, B.x + 584, B.y + 84, 136, 62, 'FAZ RMS', `${K.fmt(sim.rmsDeg, 1)}°`, { color: COL.green });
  K.readout(ctx, B.x + 584, B.y + 158, 136, 62, 'ARTIK CFO', '< 0,2 kHz', { color: a });
  K.readout(ctx, B.x + 584, B.y + 232, 136, 62, 'DURUM', 'KİLİTLİ ✓', { color: COL.green });
  K.flowLine(ctx, B.x + 274, B.y + 195, B.x + 300, B.y + 195, { color: b, t, speed: 0.7, dots: 2, size: 2.8 });
  text(ctx, 'Karar yönlü hata: I ve Q işaretleri karar sınırlarını bilir; döngü artık fazı sıfıra çeker.', B.x + 22, B.y + B.h - 16, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.66)' });

  // Sağ alt: faz hatası yakınsaması
  const R = { x: 824, y: 356, w: 716, h: 384 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.green });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'FAZ HATASI YAKINSAMASI — 700 SEMBOL', null, COL.green);
  const gx = R.x + 56, gy = R.y + 66, gw = R.w - 84, gh = 176;
  line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  for (const s of [-1, 1]) text(ctx, s > 0 ? '+45°' : '−45°', gx - 8, gy + gh / 2 + s * (gh / 2) + 4, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
  // eğri: mutlak faz hatası (derece)
  ctx.save(); ctx.beginPath();
  sim.phaseErr.forEach((pe, n) => { const xx = gx + (n / (sim.phaseErr.length - 1)) * gw; const yy = gy + gh / 2 - clamp(pe / (Math.PI / 4), -1, 1) * (gh / 2 - 6); if (n === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); });
  ctx.strokeStyle = COL.green; ctx.lineWidth = 2.2; ctx.shadowColor = COL.green; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
  // kilit bölgesi
  ctx.save(); ctx.fillStyle = withAlpha(COL.green, 0.06); ctx.fillRect(gx + gw * (450 / 700), gy, gw * (250 / 700), gh); ctx.restore();
  line(ctx, gx + gw * (450 / 700), gy, gx + gw * (450 / 700), gy + gh, { color: withAlpha(COL.green, 0.45), lw: 1.2, dash: [4, 4] });
  text(ctx, 'kilit', gx + gw * (450 / 700) + 8, gy + 16, { size: 10, family: 'mono', weight: 700, color: COL.green });
  text(ctx, '0', gx, gy + gh + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  text(ctx, '350', gx + gw / 2, gy + gh + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  text(ctx, '700 sembol', gx + gw, gy + gh + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  text(ctx, 'faz hatası (derece; ±45° mod π/2)', gx, gy - 8, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  const ros = [['KALINTI FAZ RMS', `${K.fmt(sim.rmsDeg, 1)}°`, COL.green], ['KİLİT SÜRESİ', '≈ 250 sembol', a], ['DÖNGÜ TİPİ', '2. derece (PI)', b], ['BELİRSİZLİK', '90° → çerçeve', COL.amber]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, R.x + 22 + i * 171, R.y + R.h - 86, 160, 60, l, v, { color: c }));
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
