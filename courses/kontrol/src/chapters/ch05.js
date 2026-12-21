// Bölüm 05 — Frekans Yanıtı: Bode ve Nyquist (5 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, head, freqEval, polyFromRoots, tfStep, stepMetrics } = K;

const WMIN = 0.01, WMAX = 200;
// G(jw) = K / (jw+p1)(jw+p2)(jw+p3) için temel (K=1) Bode örnekleri
function bodeBase(poles, n = 500) {
  const ws = [], mag1 = [], ph = [];
  for (let i = 0; i <= n; i++) {
    const w = WMIN * Math.pow(WMAX / WMIN, i / n);
    let m = 1, p = 0;
    for (const pole of poles) { m /= Math.hypot(w, pole); p -= Math.atan2(w, pole); }
    ws.push(w); mag1.push(20 * Math.log10(Math.max(1e-12, m))); ph.push((p * 180) / Math.PI);
  }
  return { ws, mag1, ph, n };
}
function margins(base, K) {
  const shift = 20 * Math.log10(K);
  let wgc = null, pm = null, wpc = null, gm = null;
  for (let i = 1; i <= base.n; i++) {
    const m0 = base.mag1[i - 1] + shift, m1 = base.mag1[i] + shift;
    if (wgc === null && m0 >= 0 && m1 < 0) {
      const f = m0 / (m0 - m1);
      wgc = Math.exp(lerp(Math.log(base.ws[i - 1]), Math.log(base.ws[i]), f));
      pm = 180 + lerp(base.ph[i - 1], base.ph[i], f);
    }
    const p0 = base.ph[i - 1], p1 = base.ph[i];
    if (wpc === null && p0 > -180 && p1 <= -180) {
      const f = (p0 + 180) / (p0 - p1);
      wpc = Math.exp(lerp(Math.log(base.ws[i - 1]), Math.log(base.ws[i]), f));
      gm = -(lerp(base.mag1[i - 1], base.mag1[i], f) + shift);
    }
  }
  return { wgc, pm, wpc, gm, shift };
}

// ---------------------------------------------------------------------------
function sinusIn(E) {
  head(E, 'Sinüs Girer, Sinüs Çıkar', 'LTI sisteme sinüzoid verin: çıkış aynı frekansta, farklı genlik ve fazda sinüzoiddir. Oran ve kayma frekansın fonksiyonudur.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b';
  const tau = 0.5;
  const w = 0.5 + 5.5 * (0.5 + 0.5 * Math.sin(E.clock * 0.32 - 1.2)); // canlı frekans
  const gain = 1 / Math.sqrt(1 + (w * tau) * (w * tau));
  const phase = -Math.atan(w * tau); // rad
  // ---- SOL: giriş ve çıkış sinüzoidleri (iki zaman grafiği)
  const x0 = 80, wPanel = 800;
  const gIn = chart(E, { x: x0, y: 180, w: wPanel, h: 232, xMin: 0, xMax: 10, yMin: -1.35, yMax: 1.35, xTicks: 10, yTicks: 4, title: 'GİRİŞ  u(t) = sin(ωt)', accent: a2, padT: 44, padB: 46, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  const gOut = chart(E, { x: x0, y: 424, w: wPanel, h: 232, xMin: 0, xMax: 10, yMin: -1.35, yMax: 1.35, xTicks: 10, yTicks: 4, title: 'ÇIKIŞ  y(t) = |G(jω)| · sin(ωt + φ)', accent: a, padT: 44, padB: 46, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  [gIn, gOut].forEach((g) => refY(E, g, 0, 'rgba(255,255,255,0.24)', null, { dash: [4, 6] }));
  const tc = mod(E.clock * 0.5, 1) * 10;
  const mkPts = (fn) => { const pts = []; for (let t = 0; t <= 10; t += 0.02) pts.push([t, fn(t)]); return pts; };
  series(E, gIn, mkPts((t) => Math.sin(w * (t - tc))), a2, { lw: 3.2, glow: 10 }); // zaman ekseni kayar (osilograf)
  series(E, gOut, mkPts((t) => gain * Math.sin(w * (t - tc) + phase)), a, { lw: 3.6, glow: 12 });
  // imleç orta noktada sabit (osilograf)
  D.line(c, gIn.mx(5), gIn.py0, gIn.mx(5), gIn.py1, { color: withAlpha(a2, 0.5), lw: 1.6, dash: [4, 5] });
  D.line(c, gOut.mx(5), gOut.py0, gOut.mx(5), gOut.py1, { color: withAlpha(a, 0.5), lw: 1.6, dash: [4, 5] });
  // genlik ve faz okları (çıkış grafiği)
  const yPk = gOut.my(gain);
  D.arrow(c, gOut.mx(5.6), gOut.my(0), gOut.mx(5.6), yPk, { color: good, lw: 2.6, head: 10 });
  D.text(c, `genlik ${fmt(gain, 3)}`, gOut.mx(5.7), (gOut.my(0) + yPk) / 2 + 4, { size: 14.5, family: 'mono', weight: 600, color: good });
  // faz gecikmesi (iki eğri arasında sıfır geçişleri)
  const zc = (5.0) + (Math.PI - 0) / w * 0; // sadece etiket
  D.text(c, `faz kayması φ = ${fmt((phase * 180) / Math.PI, 1)}°  (gecikme ${fmt((-phase / w) * 1000, 0)} ms)`, x0 + 24, 690, { size: 17, family: 'mono', weight: 600, color: warn });

  // ---- SAĞ ÜST: fazör diyagramı (dönen vektörler)
  const rx = 908, rw = 612;
  panel(E, rx, 180, rw, 332);
  pTitle(E, rx + 22, 212, 'FAZÖR GÖRÜNÜMÜ — dönen vektörler', a);
  const cx = rx + 190, cy = 364, R = 118;
  D.circle(c, cx, cy, R, { stroke: 'rgba(255,255,255,0.16)', lw: 1.6 });
  D.line(c, cx - R - 18, cy, cx + R + 18, cy, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  D.line(c, cx, cy - R - 18, cx, cy + R + 18, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  D.text(c, 'Re', cx + R + 20, cy - 8, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.7)' });
  D.text(c, 'Im', cx + 10, cy - R - 12, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.7)' });
  const rot = E.clock * 2.2;
  const ux = cx + Math.cos(rot) * R, uy = cy - Math.sin(rot) * R;
  D.arrow(c, cx, cy, ux, uy, { color: a2, lw: 4, head: 14 });
  D.glowDot(c, ux, uy, 5, a2, 14, 1);
  const ox = cx + Math.cos(rot + phase) * R * gain, oy = cy - Math.sin(rot + phase) * R * gain;
  D.arrow(c, cx, cy, ox, oy, { color: a, lw: 4.4, head: 15 });
  D.glowDot(c, ox, oy, 5.5, a, 16, 1);
  // faz yayı
  c.save(); c.strokeStyle = withAlpha(warn, 0.85); c.lineWidth = 2.6;
  c.beginPath(); c.arc(cx, cy, 62, -(rot + phase), -rot, false); c.stroke(); c.restore();
  D.text(c, `φ`, cx + 66 * Math.cos(rot + phase / 2) + 8, cy - 66 * Math.sin(rot + phase / 2) - 4, { size: 19, family: 'display', weight: 600, color: warn });
  // sağ bilgi sütunu
  const tx = rx + 356;
  D.text(c, `ω = ${fmt(w, 2)} rad/s`, tx, 280, { size: 27, family: 'display', weight: 600, color: '#f6f9fe' });
  D.text(c, '|G(jω)|', tx, 326, { size: 15, family: 'mono', weight: 600, color: good, ls: 1.1 });
  D.text(c, `${fmt(gain, 3)}  (${fmt(20 * Math.log10(gain), 1)} dB)`, tx, 356, { size: 24, family: 'display', weight: 600, color: good });
  D.text(c, '∠G(jω)', tx, 402, { size: 15, family: 'mono', weight: 600, color: warn, ls: 1.1 });
  D.text(c, `${fmt((phase * 180) / Math.PI, 1)}°`, tx, 432, { size: 24, family: 'display', weight: 600, color: warn });
  D.text(c, 'G(s) = 1 / (1 + 0,5 s)', tx, 478, { size: 16, family: 'mono', weight: 600, color: withAlpha(a2, 0.82) });

  // ---- SAĞ ALT: formüller
  panel(E, rx, 528, rw, 220);
  pTitle(E, rx + 22, 560, 'FREKANS YANITI = s YERİNE jω', a2);
  formula(E, 'G(jω) = |G(jω)| · e^(j∠G(jω))', rx + 24, 616, { size: 31, color: '#f6f9fe' });
  formula(E, '|G| = 1/√(1 + (ωτ)²)   ·   ∠G = −arctan(ωτ)', rx + 24, 664, { size: 23, color: good });
  D.paragraph(c, 'ω → 0: kazanç 1, faz 0°. ω = 1/τ: kazanç 1/√2 (−3 dB), faz −45°. ω → ∞: kazanç 0’a, faz −90°’ye gider. Frekans yükseldikçe sistem “yetememeye” başlar.', rx + 24, 696, rw - 48, { size: 15, weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.45, maxLines: 2 });
}

// ---------------------------------------------------------------------------
function bodeChar(E) {
  head(E, 'Bode: İki Grafik, Bir Karakter', 'Desibel ve logaritmik frekans çarpmayı toplamaya çevirir: integrator −20 dB/dekad eğim, kutup köşede −3 dB ve −45° demektir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b';
  // G(s) = 5 / [s(1 + 0,5 s)] = 10 / [s(s+2)]
  const base = bodeBase([0, 2], 600);
  const K0 = 10;
  const shift = 20 * Math.log10(K0);
  const mag = base.mag1.map((v) => v + shift);
  // ---- SOL: Bode paneli (iki grafik)
  const px = 80, pw = 880;
  // MAG
  const gm = chart(E, { x: px, y: 180, w: pw, h: 282, xMin: Math.log10(WMIN), xMax: Math.log10(WMAX), yMin: -70, yMax: 50, xTicks: 0, yTicks: 0, title: 'BODE — BÜYÜKLÜK  |G(jω)| [dB]   G(s) = 10 / [s(s+2)]', accent: a, padT: 46, padB: 44, padL: 68 });
  // log ızgara
  [-2, -1, 0, 1, 2].forEach((e) => {
    const x = gm.px0 + ((e - Math.log10(WMIN)) / (Math.log10(WMAX) - Math.log10(WMIN))) * gm.pw;
    D.line(c, x, gm.py0, x, gm.py1, { color: 'rgba(255,255,255,0.07)', lw: 1 });
    D.text(c, ['0,01', '0,1', '1', '10', '100'][e + 2], x, gm.py1 + 22, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'center' });
  });
  [-60, -40, -20, 0, 20, 40].forEach((db) => {
    const y = gm.my(db);
    D.line(c, gm.px0, y, gm.px1, y, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    D.text(c, String(db).replace('-', '−'), gm.px0 - 12, y + 5, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'right' });
  });
  D.line(c, gm.px0, gm.my(0), gm.px1, gm.my(0), { color: 'rgba(255,255,255,0.34)', lw: 1.8, dash: [6, 6] });
  // asimptot: ω<2: 14 dB − 20 dB/dek; ω>2: ... K=10 → G=10/(s(s+2))≈5/s at low freq: 20log(5)=14 dB at ω=1 → line: 14 - 20log10(w) for w<2; for w>2: 20log(10/(2w²)) = 14 - 6 - 40log10(w)?? at w=2: 14-6.02=7.96 dB; use corner 2.
  const asy1 = [[-2, 14 + 40], [Math.log10(2), 14 - 20 * Math.log10(2)]];
  const asy2 = [[Math.log10(2), 14 - 20 * Math.log10(2)], [Math.log10(WMAX), 14 - 20 * Math.log10(2) - 40 * (Math.log10(WMAX) - Math.log10(2))]];
  const toPx = (g, arr) => arr.map(([lw, db]) => [lw, db]);
  // asimptotları lw ekseninde çiz (chart x ekseni log10(w))
  series(E, gm, asy1, withAlpha(warn, 0.65), { lw: 2.4, dash: [10, 7] });
  series(E, gm, asy2, withAlpha(warn, 0.65), { lw: 2.4, dash: [10, 7] });
  series(E, gm, base.ws.map((w, i) => [Math.log10(w), mag[i]]), a, { lw: 4, glow: 14 });
  D.line(c, gm.px0 + ((Math.log10(2) - Math.log10(WMIN)) / (Math.log10(WMAX) - Math.log10(WMIN))) * gm.pw, gm.py0, gm.px0 + ((Math.log10(2) - Math.log10(WMIN)) / (Math.log10(WMAX) - Math.log10(WMIN))) * gm.pw, gm.py1, { color: withAlpha(warn, 0.45), lw: 1.6, dash: [4, 5] });
  D.text(c, 'köşe ω = 2', gm.mx(Math.log10(2)) + 8, gm.py0 + 20, { size: 14, family: 'mono', weight: 600, color: warn });
  // PHASE
  const gp = chart(E, { x: px, y: 466, w: pw, h: 282, xMin: Math.log10(WMIN), xMax: Math.log10(WMAX), yMin: -200, yMax: 0, xTicks: 0, yTicks: 0, title: 'BODE — FAZ  ∠G(jω) [derece]', accent: a2, padT: 46, padB: 48, padL: 68 });
  [-2, -1, 0, 1, 2].forEach((e) => {
    const x = gp.px0 + ((e - Math.log10(WMIN)) / (Math.log10(WMAX) - Math.log10(WMIN))) * gp.pw;
    D.line(c, x, gp.py0, x, gp.py1, { color: 'rgba(255,255,255,0.07)', lw: 1 });
    D.text(c, ['0,01', '0,1', '1', '10', '100'][e + 2], x, gp.py1 + 22, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'center' });
  });
  [-180, -135, -90, -45, 0].forEach((d) => {
    const y = gp.my(d);
    D.line(c, gp.px0, y, gp.px1, y, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    D.text(c, String(d).replace('-', '−') + '°', gp.px0 - 12, y + 5, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'right' });
  });
  D.line(c, gp.px0, gp.my(-180), gp.px1, gp.my(-180), { color: withAlpha(warn, 0.5), lw: 1.8, dash: [6, 6] });
  // faz asimptotları: -90 (ω<2), sonra -180
  const c2 = Math.log10(2);
  series(E, gp, [[-2, -90], [c2, -90 + 45 * 0 + 0]], withAlpha(warn, 0.6), { lw: 2.4, dash: [10, 7] });
  series(E, gp, [[c2, -135], [Math.log10(WMAX), -180]], withAlpha(warn, 0.6), { lw: 2.4, dash: [10, 7] });
  series(E, gp, base.ws.map((w, i) => [Math.log10(w), base.ph[i]]), a2, { lw: 4, glow: 14 });
  // canlı frekans imleci (iki grafikte senkron)
  const lwCur = lerp(Math.log10(WMIN), Math.log10(WMAX), mod(E.clock * 0.035, 1));
  const wCur = Math.pow(10, lwCur);
  let mi = 0, pd = 0, mm = 0;
  for (let i = 0; i < base.ws.length; i++) if (base.ws[i] <= wCur) { mi = i; pd = base.ph[i]; mm = mag[i]; }
  D.line(c, gm.mx(lwCur), gm.py0, gm.mx(lwCur), gm.py1, { color: withAlpha('#ffffff', 0.5), lw: 1.6, dash: [5, 6] });
  D.line(c, gp.mx(lwCur), gp.py0, gp.mx(lwCur), gp.py1, { color: withAlpha('#ffffff', 0.5), lw: 1.6, dash: [5, 6] });
  D.glowDot(c, gm.mx(lwCur), gm.my(clamp(mm, -70, 50)), 6, '#fff', 16, 1);
  D.glowDot(c, gp.mx(lwCur), gp.my(pd), 6, '#fff', 16, 1);
  D.panel(c, gm.px0 + 12, gm.py0 + 8, 270, 34, { fill: 'rgba(8,13,24,0.9)', stroke: withAlpha(a2, 0.4), r: 9 });
  D.text(c, `ω = ${fmt(wCur, 2)} rad/s → ${fmt(mm, 1)} dB · ${fmt(pd, 0)}°`, gm.px0 + 24, gm.py0 + 31, { size: 14.5, family: 'mono', weight: 600, color: '#f2f7fe' });

  // ---- SAĞ: kurallar
  const rx = 988, rw = 532;
  panel(E, rx, 180, rw, 282);
  pTitle(E, rx + 22, 212, 'ASİMPTOT KURALLARI', a);
  const rules = [
    ['∫', 'İntegratör (1/s)', '−20 dB/dek · −90°', a2],
    ['×', 'Kazanç K', '20 log K dB kaydırır', good],
    ['∩', 'Basit kutup (1+T s)', 'köşede −3 dB, −45°; sonra −20 dB/dek, −90°', warn],
  ];
  rules.forEach((r, i) => {
    const y = 250 + i * 64;
    D.circle(c, rx + 40, y, 17, { fill: withAlpha(r[3], 0.14), stroke: withAlpha(r[3], 0.55), lw: 1.8 });
    D.text(c, r[0], rx + 40, y + 7, { size: 20, family: 'display', weight: 600, color: r[3], align: 'center' });
    D.text(c, r[1], rx + 68, y + 1, { size: 18, family: 'display', weight: 600, color: '#f2f7fe' });
    D.text(c, r[2], rx + 68, y + 22, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(r[3], 0.9), maxWidth: rw - 96 });
  });
  panel(E, rx, 478, rw, 270);
  pTitle(E, rx + 22, 510, 'ÖRNEK:  G(s) = 10 / [s(s+2)]', a2);
  formula(E, '= 5 / [s(1 + 0,5s)]', rx + 24, 560, { size: 30, color: '#f6f9fe' });
  D.text(c, '• ω < 2: integratör eğimi −20 dB/dek, kazanç 14 dB', rx + 24, 604, { size: 15, family: 'mono', color: 'rgba(218,231,247,0.8)' });
  D.text(c, '• ω = 2: köşe; faz −90°’den −135°’ye, eğim −40 dB/dek', rx + 24, 634, { size: 15, family: 'mono', color: 'rgba(218,231,247,0.8)' });
  D.text(c, '• ω → ∞: faz −180°’ye yaklaşır', rx + 24, 664, { size: 15, family: 'mono', color: 'rgba(218,231,247,0.8)' });
  D.text(c, 'Kesikli altın eğri asimptotik çizim; düz eğri gerçek yanıt.', rx + 24, 704, { size: 14, family: 'mono', color: withAlpha(warn, 0.85) });
}

// ---------------------------------------------------------------------------
function marginsScene(E) {
  head(E, 'Kazanç ve Faz Marjı', 'Kazanç marjı: |G|=1’de kazanç ne kadar artabilir? Faz marjı: ∠G=−180°’ye ne kadar faz kaldı? Kararlılığın güvenlik payı.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  const base = bodeBase([1, 2, 5], 500);
  const Kc = 35 * Math.pow(1.9, Math.sin(E.clock * 0.3)); // ~18..66 canlı
  const m = margins(base, Kc);
  const shift = m.shift;
  const stable = m.gm === null || m.gm > 0;
  // ---- SOL: Bode
  const px = 80, pw = 880;
  const gm = chart(E, { x: px, y: 180, w: pw, h: 282, xMin: Math.log10(WMIN), xMax: Math.log10(WMAX), yMin: -70, yMax: 45, xTicks: 0, yTicks: 0, title: 'BODE — BÜYÜKLÜK [dB]  ·  G(s) = K / [(s+1)(s+2)(s+5)]', accent: a, padT: 46, padB: 44, padL: 68 });
  const gp = chart(E, { x: px, y: 466, w: pw, h: 282, xMin: Math.log10(WMIN), xMax: Math.log10(WMAX), yMin: -280, yMax: 0, xTicks: 0, yTicks: 0, title: 'BODE — FAZ [derece]', accent: a2, padT: 46, padB: 48, padL: 68 });
  const lx = (w) => (Math.log10(w) - Math.log10(WMIN)) / (Math.log10(WMAX) - Math.log10(WMIN));
  [gm, gp].forEach((g) => {
    [-2, -1, 0, 1, 2].forEach((e) => { const x = g.px0 + lx(Math.pow(10, e)) * g.pw; D.line(c, x, g.py0, x, g.py1, { color: 'rgba(255,255,255,0.07)', lw: 1 }); D.text(c, ['0,01', '0,1', '1', '10', '100'][e + 2], x, g.py1 + 22, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'center' }); });
  });
  [-60, -40, -20, 0, 20, 40].forEach((db) => { const y = gm.my(db); D.line(c, gm.px0, y, gm.px1, y, { color: 'rgba(255,255,255,0.055)', lw: 1 }); D.text(c, String(db).replace('-', '−'), gm.px0 - 12, y + 5, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'right' }); });
  [-270, -225, -180, -135, -90, -45, 0].forEach((d) => { const y = gp.my(d); D.line(c, gp.px0, y, gp.px1, y, { color: 'rgba(255,255,255,0.055)', lw: 1 }); D.text(c, String(d).replace('-', '−') + '°', gp.px0 - 12, y + 5, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'right' }); });
  D.line(c, gm.px0, gm.my(0), gm.px1, gm.my(0), { color: 'rgba(255,255,255,0.36)', lw: 1.8, dash: [6, 6] });
  D.line(c, gp.px0, gp.my(-180), gp.px1, gp.my(-180), { color: withAlpha(warn, 0.55), lw: 1.8, dash: [6, 6] });
  series(E, gm, base.ws.map((w, i) => [Math.log10(w), base.mag1[i] + shift]), stable ? a : bad, { lw: 4, glow: 12 });
  series(E, gp, base.ws.map((w, i) => [Math.log10(w), base.ph[i]]), a2, { lw: 4, glow: 12 });
  // K_crit eğrisi (gm=0 sınırı): 20log10(K/Kcrit)
  const kc = 126;
  series(E, gm, base.ws.map((w, i) => [Math.log10(w), base.mag1[i] + 20 * Math.log10(kc)]), withAlpha(warn, 0.4), { lw: 2, dash: [7, 7] });
  // faz marjı oku (ωgc)
  if (m.wgc !== null) {
    const X = gm.mx(Math.log10(m.wgc)), Xp = gp.mx(Math.log10(m.wgc));
    const Y0 = gp.my(-180), Y1 = gp.my(-180 + m.pm);
    D.line(c, Xp, Math.min(gp.py1, Y1), Xp, Y0, { color: good, lw: 3.4 });
    D.circle(c, Xp, Y0, 7, { fill: '#0a1220', stroke: good, lw: 2.8 }); D.circle(c, Xp, Y1, 7, { fill: good, stroke: '#fff', lw: 1.6 });
    D.line(c, X, gm.py0, X, gm.py1, { color: withAlpha(good, 0.4), lw: 1.6, dash: [5, 6] });
    D.circle(c, X, gm.my(0), 7, { fill: '#0a1220', stroke: good, lw: 2.8 });
    const bx = clamp(Xp - 70, gp.px0 + 6, gp.px1 - 150);
    D.panel(c, bx, Math.max(gp.py0 + 4, Y0 - 34), 150, 32, { fill: 'rgba(8,13,24,0.92)', stroke: withAlpha(good, 0.45), r: 9 });
    D.text(c, `PM = ${fmt(m.pm, 1)}°`, bx + 75, Math.max(gp.py0 + 4, Y0 - 34) + 21, { size: 15.5, family: 'mono', weight: 600, color: good, align: 'center' });
  }
  // kazanç marjı oku (ωpc)
  if (m.wpc !== null && m.gm !== null) {
    const X = gm.mx(Math.log10(m.wpc));
    const Y0 = gm.my(0), Y1 = Math.max(gm.py0 + 2, gm.my(-m.gm));
    D.line(c, X, Y1, X, Y0, { color: warn, lw: 3.4 });
    D.circle(c, X, Y0, 7, { fill: '#0a1220', stroke: warn, lw: 2.8 }); D.circle(c, X, Y1, 7, { fill: warn, stroke: '#fff', lw: 1.6 });
    D.line(c, X, gp.py0, X, gp.py1, { color: withAlpha(warn, 0.35), lw: 1.6, dash: [5, 6] });
    D.line(c, X, gp.my(-180) - 12, X, gp.my(-180) + 12, { color: warn, lw: 3 });
    const bx = clamp(X + 12, gm.px0 + 6, gm.px1 - 170);
    D.panel(c, bx, Math.max(gm.py0 + 4, (Y0 + Y1) / 2 - 16), 158, 32, { fill: 'rgba(8,13,24,0.92)', stroke: withAlpha(warn, 0.45), r: 9 });
    D.text(c, `GM = ${fmt(m.gm, 1)} dB`, bx + 79, Math.max(gm.py0 + 4, (Y0 + Y1) / 2 - 16) + 21, { size: 15.5, family: 'mono', weight: 600, color: warn, align: 'center' });
  }
  // ---- SAĞ ÜST: marj kartları
  const rx = 988, rw = 532;
  panel(E, rx, 180, rw, 272);
  pTitle(E, rx + 22, 212, 'CANLI MARJLAR', a2);
  D.text(c, `K = ${fmt(Kc, 1)}`, rx + 22, 268, { size: 40, family: 'display', weight: 600, color: '#f6f9fe' });
  D.text(c, stable ? 'KARARLI' : 'KARARSIZ', rx + rw - 22, 268, { size: 27, family: 'display', weight: 600, color: stable ? good : bad, align: 'right' });
  D.panel(c, rx + 20, 290, 238, 132, { fill: withAlpha(good, 0.07), stroke: withAlpha(good, 0.3), r: 14 });
  D.text(c, 'FAZ MARJI', rx + 36, 320, { size: 14, family: 'mono', weight: 600, color: good, ls: 1.1 });
  D.text(c, `${fmt(m.pm, 1)}°`, rx + 36, 370, { size: 42, family: 'display', weight: 600, color: m.pm >= 30 ? good : m.pm >= 0 ? warn : bad });
  D.text(c, `ω_gc = ${fmt(m.wgc, 2)} rad/s`, rx + 36, 402, { size: 14.5, family: 'mono', color: 'rgba(214,228,246,0.65)' });
  D.panel(c, rx + 274, 290, 238, 132, { fill: withAlpha(warn, 0.07), stroke: withAlpha(warn, 0.3), r: 14 });
  D.text(c, 'KAZANÇ MARJI', rx + 290, 320, { size: 14, family: 'mono', weight: 600, color: warn, ls: 1.1 });
  D.text(c, m.gm === null ? '∞' : `${fmt(m.gm, 1)} dB`, rx + 290, 370, { size: 42, family: 'display', weight: 600, color: m.gm === null || m.gm > 6 ? good : m.gm > 0 ? warn : bad });
  D.text(c, `ω_pc = ${fmt(m.wpc, 2)} rad/s`, rx + 290, 402, { size: 14.5, family: 'mono', color: 'rgba(214,228,246,0.65)' });
  // hedef bandı
  D.text(c, 'Sağlam tasarım hedefi: PM 45°–60°  ·  GM ≥ 6 dB', rx + 22, 436, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });

  // ---- SAĞ ALT: kapalı çevrim basamak cevabı
  const clP = [1, 2, 5];
  const den = [1, 8, 17, 10 + Kc];
  const st = tfStep([Kc], den, 8, 0.008);
  const yEnd = Kc / (10 + Kc);
  const gs = chart(E, { x: rx, y: 466, w: rw, h: 258, xMin: 0, xMax: 8, yMin: -0.2, yMax: 1.6, xTicks: 8, yTicks: 3, title: 'KAPALI ÇEVRİM BASAMAK CEVABI', accent: good, padT: 42, padB: 46, padL: 58, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, gs, 1 / 1, 'rgba(255,255,255,0.25)', null, { dash: [4, 6] });
  series(E, gs, st.ts.map((t, i) => [t, clamp(st.ys[i], -0.2, 1.6)]), stable ? good : bad, { lw: 3.4, glow: 10 });
  const tc = mod(E.clock * 0.36, 1) * 8;
  cursor(E, gs, tc, [{ fn: (x) => { const i = clamp(Math.round(x / 8 * st.ys.length), 0, st.ys.length - 1); return clamp(st.ys[i], -0.2, 1.6); }, color: good, clamp: [-0.2, 1.6] }], { color: a2 });
  D.text(c, 'Marjlar küçüldükçe aşma büyür; sıfırı geçince sistem kararsızlaşır.', rx + 20, 741, { size: 13.5, weight: 500, color: 'rgba(214,228,246,0.68)' });
}

// ---------------------------------------------------------------------------
function nyquist(E) {
  head(E, 'Nyquist Eğrisi ve −1 Noktası', 'Sağ yarı düzlemi saran konturun frekans yanıtındaki görüntüsü: kararlılık, eğrinin −1 noktasını sarmasıyla anlaşılır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // G(s) = K/(s+1)^3 ; K canlı 3,6..9,4 ; K_kritik = 8 (Routh: s³+3s²+3s+(1+K))
  const Kx = 3.6 + 5.8 * (0.5 + 0.5 * Math.sin(E.clock * 0.34 - 1.0));
  const G = (w) => { const d = Math.pow(1 + w * w, 1.5); return { re: Kx * Math.cos(-3 * Math.atan(w)) / d, im: Kx * Math.sin(-3 * Math.atan(w)) / d }; };
  const stable = Kx < 8;
  // ---- SOL: karmaşık düzlem (konturun tamamı: ω<0 ayna)
  const sp = K.complexPlane(E, { x: 80, y: 180, w: 760, h: 568, reMin: -3.2, reMax: 10.6, imMin: -7.2, imMax: 7.2, title: 'G(jω) KONTURU — ω: −∞ → +∞', accent: a, accent2: a2, reTicks: [-2, 2, 6, 10], imTicks: [-6, -3, 3, 6], padL: 64, padB: 48, regionLabel: false });
  const branch = []; for (let i = 0; i <= 360; i++) { const w = Math.pow(10, -1.2 + (i / 360) * 4); branch.push(G(w)); }
  const pts = branch.map((z) => [z.re, z.im]);
  series(E, sp, pts.map(([x, y]) => [x, -y]), withAlpha(a2, 0.55), { lw: 2.8, dash: [9, 6] });
  series(E, sp, pts, a, { lw: 4, glow: 14 });
  // ω>0 işaretleri (tümü aralık içinde)
  [[1, '1'], [1.5, '1,5'], [2, '2'], [3, '3'], [5, '5']].forEach(([w, lb]) => {
    const z = G(w);
    D.circle(c, sp.mx(z.re), sp.my(z.im), 6, { fill: '#fff', stroke: a, lw: 2 });
    D.text(c, lb, sp.mx(z.re) + 12, sp.my(z.im) - 10, { size: 14, family: 'mono', weight: 600, color: withAlpha(a, 0.95) });
  });
  // ω = 0⁺ başlangıcı: (K, 0)
  const z0 = G(0.0001);
  D.glowDot(c, sp.mx(z0.re), sp.my(0), 7, '#fff', 16, 1);
  D.text(c, 'ω=0⁺', sp.mx(z0.re) - 12, sp.my(0) - 12, { size: 14, family: 'mono', weight: 600, color: '#f2f7fe', align: 'right' });
  // negatif ekseni kesişimi: G = −K/8
  const xcr = sp.mx(-Kx / 8), ycr = sp.my(0);
  D.circle(c, xcr, ycr, 5, { fill: warn, stroke: '#1a1206', lw: 1.5 });
  D.text(c, '−K/8', xcr, ycr + 32, { size: 14, family: 'mono', weight: 600, color: warn, align: 'center' });
  // kritik nokta −1
  const cx = sp.mx(-1), cy = sp.my(0);
  const pul = 16 + 6 * Math.sin(E.clock * 3.4);
  c.save(); c.shadowColor = bad; c.shadowBlur = 18; D.circle(c, cx, cy, 8, { fill: bad, stroke: '#fff', lw: 2 }); c.restore();
  D.circle(c, cx, cy, pul, { stroke: withAlpha(bad, 0.65), lw: 2.6 });
  D.text(c, '−1', cx, cy - 24, { size: 17, family: 'mono', weight: 600, color: bad, align: 'center' });
  // hareketli ω noktası (0,66..4,7 rad/s)
  const wA = Math.pow(10, -0.18 + mod(E.clock * 0.16, 1) * 0.85);
  const zA = G(wA);
  D.glowDot(c, sp.mx(zA.re), sp.my(zA.im), 8, '#ffffff', 18, 1);
  D.text(c, `ω = ${fmt(wA, 2)}`, sp.mx(zA.re) + 14, sp.my(zA.im) + 4, { size: 14, family: 'mono', weight: 600, color: '#fff', maxWidth: 150 });
  // eksen açıklaması
  D.text(c, 'düz: ω > 0   kesikli: ω < 0 (ayna)', sp.px0 + 16, sp.py1 - 14, { size: 13.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });

  // ---- SAĞ ÜST: karar
  const rx = 868, rw = 652;
  panel(E, rx, 180, rw, 248, { fill: withAlpha(stable ? good : bad, 0.07), stroke: withAlpha(stable ? good : bad, 0.36) });
  pTitle(E, rx + 22, 212, 'NYQUIST ÖLÇÜTÜ  N = Z − P', a2);
  formula(E, '1 + G(s) = 0  →  G(jω) = −1', rx + 22, 268, { size: 30, color: '#f6f9fe' });
  D.text(c, `K = ${fmt(Kx, 2)}   (K_kritik = 8)`, rx + 22, 314, { size: 22, family: 'mono', weight: 600, color: '#f2f7fe' });
  D.text(c, stable ? 'KARARLI' : 'KARARSIZ', rx + 22, 378, { size: 46, family: 'display', weight: 600, color: stable ? good : bad });
  D.text(c, stable ? '−1 noktası dışarıda: 0 sarım' : '−1 noktası içeride: 2 sarım', rx + 252, 368, { size: 18, family: 'mono', weight: 600, color: stable ? good : bad, maxWidth: 384 });

  // ---- SAĞ ORTA: kural kartları
  panel(E, rx, 444, rw, 164);
  pTitle(E, rx + 22, 476, 'SAYIM KURALI', a);
  const k1 = ['Z', 'kapalı çevrim sağ yarı düzlem kutup sayısı', bad];
  const k2 = ['P', 'açık çevrim sağ yarı düzlem kutup sayısı (burada 0)', warn];
  const k3 = ['N', 'eğrinin −1’i saat yönünde sarma sayısı (0 ya da 2)', a2];
  [k1, k2, k3].forEach((r, i) => {
    const x = rx + 22 + i * 208;
    D.text(c, r[0], x, 524, { size: 36, family: 'display', weight: 600, color: r[2] });
    D.paragraph(c, r[1], x + 34, 510, 166, { size: 13, weight: 500, color: 'rgba(218,231,247,0.78)', lh: 1.4, maxLines: 3 });
  });
  D.text(c, 'Kararlılık için Z = 0 → N = −P. Açık çevrim kararsızsa (P > 0) −1’in sarılması gerekir!', rx + 22, 590, { size: 14, family: 'mono', weight: 600, color: '#f2f7fe', maxWidth: rw - 44 });

  // ---- SAĞ ALT: neden önemli
  panel(E, rx, 622, rw, 126);
  pTitle(E, rx + 22, 652, 'NEDEN VAZGEÇİLMEZ?', good);
  D.paragraph(c, 'Açık çevrim kararsız olsa bile çalışır; gecikmenin fazı nasıl döndürdüğünü doğrudan gösterir. Bode’daki kazanç ve faz marjları, −1 noktası çevresindeki bu geometrinin iki sayıya indirgenmiş hâlidir.', rx + 22, 678, rw - 44, { size: 14.5, weight: 500, color: 'rgba(220,232,248,0.8)', lh: 1.48, maxLines: 3 });
}

// ---------------------------------------------------------------------------
function pmZeta(E) {
  head(E, 'Tasarım Reçeteleri: PM ↔ ζ', 'Faz marjı sönüm oranına çevrilir: ζ ≈ PM/100. Daha yüksek PM daha az aşma, daha yavaş cevap ve daha dar bant genişliği demektir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: PM → aşma grafiği
  const g = chart(E, { x: 80, y: 180, w: 800, h: 522, xMin: 10, xMax: 75, yMin: 0, yMax: 85, xTicks: 0, yTicks: 0, title: 'FAZ MARJI → AŞMA  (ζ ≈ PM/100)', xLabel: 'faz marjı PM (°)', yLabel: 'aşma %', padT: 48, padB: 54, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 0) });
  [20, 30, 40, 50, 60, 70].forEach((pm) => { const x = g.mx(pm); D.line(c, x, g.py0, x, g.py1, { color: 'rgba(255,255,255,0.055)', lw: 1 }); D.text(c, String(pm), x, g.py1 + 22, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'center' }); });
  [0, 20, 40, 60, 80].forEach((ov) => { const y = g.my(ov); D.line(c, g.px0, y, g.px1, y, { color: 'rgba(255,255,255,0.055)', lw: 1 }); D.text(c, String(ov), g.px0 - 12, y + 5, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'right' }); });
  // band: 45-60° hedef
  c.save(); c.fillStyle = withAlpha(good, 0.09); c.fillRect(g.mx(45), g.py0, g.mx(60) - g.mx(45), g.ph); c.restore();
  D.text(c, 'hedef bölge 45°–60°', g.mx(52.5), g.py0 + 24, { size: 15, family: 'mono', weight: 600, color: good, align: 'center' });
  const mp = (pm) => { const z = clamp(pm / 100, 0.02, 1); return 100 * Math.exp(-Math.PI * z / Math.sqrt(1 - z * z)); };
  const curve = []; for (let pm = 10; pm <= 75; pm += 0.5) curve.push([pm, mp(pm)]);
  area(E, g, curve, a, { alpha: 0.12 });
  series(E, g, curve, a, { lw: 4, glow: 14 });
  // ikinci eğri: Mp = 1/sin(PM) yaklaşımı
  const curve2 = []; for (let pm = 10; pm <= 75; pm += 0.5) curve2.push([pm, Math.min(85, 100 / Math.sin(pm * Math.PI / 180) - 100)]);
  series(E, g, curve2, withAlpha(a2, 0.6), { lw: 2.6, dash: [9, 6] });
  D.text(c, 'ζ = PM/100', g.mx(24), g.my(mp(24)) - 22, { size: 15, family: 'mono', weight: 600, color: a });
  D.text(c, 'Mp ≈ 1/sin(PM) − 1', g.mx(61), g.my(mp(61)) - 200, { size: 15, family: 'mono', weight: 600, color: a2 });
  // canlı PM
  const PMc = 22 + 46 * (0.5 + 0.5 * Math.sin(E.clock * 0.34));
  const ovc = mp(PMc);
  cursor(E, g, PMc, [{ y: ovc, color: a }], { color: good, label: `PM = ${fmt(PMc, 1)}° → aşma ≈ %${fmt(ovc, 1)}` });
  D.text(c, 'PM 20° → aşma %45  ·  PM 45° → %16  ·  PM 60° → %9  ·  PM 70° → %4', 84, 738, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.78)' });

  // ---- SAĞ ÜST: canlı basamak cevabı
  const rx = 908, rw = 612;
  const gs = chart(E, { x: rx, y: 180, w: rw, h: 322, xMin: 0, xMax: 8, yMin: 0, yMax: 1.7, xTicks: 8, yTicks: 4, title: 'CANLI BASAMAK CEVABI  ζ = PM/100', accent: good, padT: 46, padB: 48, padL: 58, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, gs, 1.0, 'rgba(255,255,255,0.32)', '1,0', { dash: [5, 7], right: true });
  const stepPts = (z, col, lw, glow) => { const pts = []; for (let t = 0; t <= 8; t += 0.025) { const wd = Math.sqrt(Math.max(1e-6, 1 - z * z)); pts.push([t, 1 - Math.exp(-z * t) * (Math.cos(wd * t) + (z / wd) * Math.sin(wd * t))]); } series(E, gs, pts, col, { lw, glow, alpha: glow ? 1 : 0.5 }); };
  stepPts(0.25, bad, 2.4, 0); stepPts(0.707, good, 2.4, 0);
  const zc = clamp(PMc / 100, 0, 0.95);
  stepPts(zc, '#ffffff', 3.8, 14);
  const tc = mod(E.clock * 0.36, 1) * 8;
  cursor(E, gs, tc, [{ fn: (x) => { const wd = Math.sqrt(Math.max(1e-6, 1 - zc * zc)); return 1 - Math.exp(-zc * x) * (Math.cos(wd * x) + (zc / wd) * Math.sin(wd * x)); }, color: '#ffffff', clamp: [0, 1.7] }], { color: a2 });
  D.text(c, 'ζ = 0,25 (PM 25°)', rx + 20, 238, { size: 14, family: 'mono', weight: 600, color: bad });
  D.text(c, 'ζ = 0,707 (PM 70°)', rx + 182, 238, { size: 14, family: 'mono', weight: 600, color: good });
  D.text(c, `canlı ζ = ${fmt(zc, 2)}`, rx + rw - 20, 238, { size: 14, family: 'mono', weight: 600, color: '#fff', align: 'right' });

  // ---- SAĞ ALT: formüller ve ödünleşim
  panel(E, rx, 518, rw, 230);
  pTitle(E, rx + 22, 550, 'ÜÇ PRATİK BAĞINTI', a2);
  formula(E, 'ζ ≈ PM / 100        Mp ≈ 1 / sin(PM)', rx + 24, 602, { size: 27, color: '#f6f9fe' });
  formula(E, 'ω_BW / ωn = √(1 − 2ζ² + √(4ζ⁴ − 4ζ² + 2))', rx + 24, 650, { size: 23, color: good });
  D.paragraph(c, 'PM büyüdükçe aşma azalır ve gecikmeye dayanıklılık artar; ancak bant genişliği ve hız düşer. İyi tasarım “en hızlı” değil, belirsizliğe yeterli pay bırakan tasarımdır.', rx + 24, 686, rw - 48, { size: 14.5, weight: 500, color: 'rgba(218,231,247,0.78)', lh: 1.48, maxLines: 3 });
}

export function renderCh05(E) {
  if (E.sc === 0) sinusIn(E);
  else if (E.sc === 1) bodeChar(E);
  else if (E.sc === 2) marginsScene(E);
  else if (E.sc === 3) nyquist(E);
  else pmZeta(E);
}
