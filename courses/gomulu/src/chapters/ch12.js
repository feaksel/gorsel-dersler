// Bölüm 12 — Saha: Motor, Sensör, Kontrol (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph, photoCard } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, progressBar, battery, miniPlot, motor, drone, led } = X;

// ===========================================================================
// SAHNE 1 — Kapalı Çevrim: Sensörden PWM'e
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Kapalı Çevrim: Sensörden PWM'e", 'Hedef 1000 RPM − ölçülen hız = hata → PID → PWM → H-köprüsü → motor → enkoder → geri besleme.', { leadWidth: 540 });

  // Üst: kapalı çevrim diyagramı
  panelCard(ctx, 60, 165, 1480, 305, { accent: a });
  pTitle(ctx, 84, 197, 'KAPALI ÇEVRİM KONTROL · 1 kHz ÖRNEKLEME', a);
  const nodes = [
    ['HEDEF', 'r = 1000 RPM', 150, 278, b],
    ['Σ', 'hata e = r − y', 350, 278, C.violet],
    ['PID', 'u[k] hesapla', 550, 278, a],
    ['PWM', '% duty · 20 kHz', 750, 278, C.amber],
    ['H-KÖPRÜSÜ', 'MOSFET sürücü', 960, 278, C.sky],
    ['MOTOR', 'DC · redüktörlü', 1170, 278, C.green],
    ['ENKODER', '2000 sayı/tur', 1380, 278, C.violet],
  ];
  nodes.forEach((n, i) => {
    if (n[0] === 'Σ') {
      circle(ctx, n[2], n[3], 42, { fill: 'rgba(8,14,26,0.94)', stroke: withAlpha(n[4], 0.75), lw: 2 });
      text(ctx, 'Σ', n[2], n[3] + 9, { size: 26, family: 'display', weight: 700, color: '#f5f8fd', align: 'center' });
      text(ctx, n[1], n[2], n[3] + 68, { size: 10, family: 'mono', weight: 600, color: withAlpha(n[4], 0.85), align: 'center' });
    } else {
      flowNode(ctx, n[2], n[3], 160, 66, n[0], n[1], { color: n[4], active: Math.floor(mod(t * 1.2, nodes.length)) === i, t, size: 12.5 });
    }
    if (i < nodes.length - 1) {
      const x1 = n[2] + (n[0] === 'Σ' ? 44 : 82), x2 = nodes[i + 1][2] - (nodes[i + 1][0] === 'Σ' ? 44 : 82);
      arrow(ctx, x1, n[3], x2, n[3], { color: 'rgba(210,226,248,0.45)', lw: 2, head: 8 });
      flowDots(ctx, (s) => [lerp(x1, x2, s), n[3]], t, { count: 2, speed: 0.45, color: n[4], size: 3.2, offset: i * 0.13 });
    }
  });
  // Motor üzerinde dönen gösterge
  motor(ctx, 1170, 372, 26, t * 5, { color: C.green, alpha: 0.95 });
  // Geri besleme yolu
  const fbY = 420;
  line(ctx, 1380, 312, 1380, fbY, { color: withAlpha(C.violet, 0.55), lw: 2.2 });
  line(ctx, 1380, fbY, 350, fbY, { color: withAlpha(C.violet, 0.55), lw: 2.2 });
  line(ctx, 350, fbY, 350, 322, { color: withAlpha(C.violet, 0.55), lw: 2.2 });
  flowDots(ctx, (s) => { if (s < 0.25) return [1380, lerp(312, fbY, s / 0.25)]; if (s < 0.8) return [lerp(1380, 350, (s - 0.25) / 0.55), fbY]; return [350, lerp(fbY, 322, (s - 0.8) / 0.2)]; }, t, { count: 4, speed: 0.32, color: C.violet, size: 3.6 });
  text(ctx, 'y (ölçülen hız) geri beslemesi — negatif işaret Σ’de', 860, fbY - 12, { size: 11, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.86), align: 'center' });

  // Alt sol: basamak yanıtı
  panelCard(ctx, 60, 488, 720, 260, { accent: b });
  pTitle(ctx, 84, 520, 'BASAMAK YANITI · HEDEF 1000 RPM', b);
  const chart = { x: 104, y: 546, w: 640, h: 150 };
  rr(ctx, chart.x, chart.y, chart.w, chart.h, 10, 'rgba(255,255,255,0.028)', 'rgba(255,255,255,0.08)', 1);
  line(ctx, chart.x, chart.y + chart.h * 0.22, chart.x + chart.w, chart.y + chart.h * 0.22, { color: withAlpha(b, 0.45), lw: 1.4, dash: [5, 5] });
  miniPlot(ctx, chart.x, chart.y, chart.w, chart.h, (s) => { const y = 1 - Math.exp(-s * 7) * (1 + 0.28 * Math.sin(s * 18) * Math.exp(-s * 3.5)); return clamp((y - 0.5) * 1.62, -0.9, 0.9); }, { color: a, lw: 2.8, glow: 8, grid: 5 });
  text(ctx, '1000 RPM', chart.x + chart.w - 6, chart.y + chart.h * 0.22 - 8, { size: 10, family: 'mono', weight: 600, color: b, align: 'right' });
  const curRpm = Math.round(1000 * (1 - Math.exp(-0.8 * 7) * (1 + 0.28 * Math.sin(0.8 * 18) * Math.exp(-0.8 * 3.5))));
  const cx = chart.x + mod(t * 0.12, 1) * chart.w;
  line(ctx, cx, chart.y, cx, chart.y + chart.h, { color: 'rgba(255,255,255,0.45)', lw: 1.3 });
  text(ctx, `ölçülen: ${curRpm} RPM`, 104, 730, { size: 14, family: 'mono', weight: 700, color: C.green });
  text(ctx, 'aşma ~%12 · oturma ~0,25 s · kararlı hâl hatası 0', 756, 730, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'right' });

  // Alt sağ: foto + kartlar
  photoCard(ctx, 'img/history/drone.webp', 800, 488, 300, 260, {
    accent: C.sky, t, badge: 'SAHA · KONTROL', caption: 'Quadcopter gövdesi — Ryan Decker, CC BY-SA 3.0', alignY: 0.45, tint: 0.15,
  });
  panelCard(ctx, 1120, 488, 420, 260, { accent: C.green });
  pTitle(ctx, 1144, 520, 'KONTROL DÖNGÜSÜ BÜTÇESİ', C.green);
  const items = [
    ['Örnekleme', '1 kHz · 1 ms periyot', a],
    ['PWM', '20 kHz · %0–100 duty', C.amber],
    ['Enkoder', '2000 sayı/tur (4×)', C.violet],
    ['Akım sensörü', 'aşırı yük koruması', C.red],
    ['Sıcaklık', 'motor ısınma izleme', C.sky],
  ];
  items.forEach((r, i) => {
    const yy = 546 + i * 34;
    text(ctx, r[0], 1144, yy, { size: 11.2, family: 'mono', weight: 700, color: r[2] });
    text(ctx, r[1], 1520, yy, { size: 10.8, family: 'mono', color: 'rgba(214,228,248,0.74)', align: 'right' });
    if (i < 4) line(ctx, 1144, yy + 12, 1520, yy + 12, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
}

// ===========================================================================
// SAHNE 2 — PID Ayrık Zamanlı: P, I, D ve Anti-Windup
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('PID Ayrık Zamanlı: P, I, D ve Anti-Windup', 'u[k] = Kp·e + Ki·Σe·Δt + Kd·(e−e_prev)/Δt; P hızlandırır, I kalıcı hatayı siler, D aşmayı frenler.', { leadWidth: 560 });

  // Üst: yanıt eğrileri
  panelCard(ctx, 60, 165, 1480, 310, { accent: a });
  pTitle(ctx, 84, 197, 'BASAMAK YANITI KARŞILAŞTIRMASI · P / PI / PID', a);
  const gx = 110, gy = 228, gw = 1380, gh = 176;
  const sp = 1 + 0.14 * Math.sin(t * 0.5);
  const spY = gy + gh - ((clamp(sp, 0.3, 1.3) - 0.3) / 1.0) * gh;
  rr(ctx, gx, gy, gw, gh, 10, 'rgba(255,255,255,0.026)', 'rgba(255,255,255,0.08)', 1);
  line(ctx, gx, spY, gx + gw, spY, { color: withAlpha(C.green, 0.45), lw: 1.5, dash: [5, 5] });
  text(ctx, `hedef (setpoint = ${sp.toFixed(2).replace('.', ',')}) · canlı hedef değişimi`, gx + 10, spY - 8, { size: 10.5, family: 'mono', weight: 600, color: C.green, align: 'left' });
  const curves = [
    { name: 'P (yalnız oransal)', color: C.amber, fn: (s) => 0.76 * (1 - Math.exp(-s * 9)) },
    { name: 'PI (integral eklendi)', color: b, fn: (s) => (1 - Math.exp(-s * 7) * (1 + 0.45 * Math.sin(s * 14))) * 1.08 },
    { name: 'PID (türev frenler)', color: a, fn: (s) => (1 - Math.exp(-s * 11) * (1 + 0.16 * Math.sin(s * 16) * Math.exp(-s * 4))) * 1.01 },
  ];
  // koordinat eşlemesi: y = 0.3..1.3 → gy+gh..gy
  curves.forEach((c, ci) => {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const s = i / 200;
      const v = c.fn(s) * sp;
      const px = gx + gw * s, py = gy + gh - ((clamp(v, 0.3, 1.3) - 0.3) / 1.0) * gh;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = c.color; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.shadowColor = c.color; ctx.shadowBlur = 8;
    ctx.stroke(); ctx.restore();
  });
  // efsane
  curves.forEach((c, i) => {
    const xx = 120 + i * 300;
    line(ctx, xx, 436, xx + 26, 436, { color: c.color, lw: 3.2 });
    text(ctx, c.name, xx + 34, 440, { size: 11.5, family: 'mono', weight: 700, color: c.color });
  });
  text(ctx, 'P: kalıcı hata 0,24 kalır', 1500, 440, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(C.amber, 0.9), align: 'right' });
  const curS = mod(t * 0.13, 1);
  const curX = gx + curS * gw;
  line(ctx, curX, gy, curX, gy + gh, { color: 'rgba(255,255,255,0.5)', lw: 1.4 });
  curves.forEach((c, ci) => {
    const vv = c.fn(curS) * sp;
    const py = gy + gh - ((clamp(vv, 0.3, 1.3) - 0.3) / 1.0) * gh;
    D.glowDot(ctx, curX, py, 5.5, c.color, 14, 0.95);
    pulseRings(ctx, curX, py, 6, t + ci * 0.3, c.color, { count: 2, grow: 20, alpha: 0.35, lw: 1.4 });
  });

  // Alt sol: formül & terimler
  panelCard(ctx, 60, 495, 720, 255, { accent: b });
  pTitle(ctx, 84, 527, 'AYRIK ZAMANLI PID & CANLI TERİMLER', b);
  text(ctx, 'u[k] = Kp·e[k] + Ki·Σe[j]·Δt + Kd·(e[k]−e[k−1])/Δt', 84, 564, { size: 15.5, family: 'mono', weight: 700, color: '#f5f8fd' });
  const err = 1 - 0.72 * (1 - Math.exp(-mod(t * 0.4, 1) * 4));
  const terms = [
    ['P · Kp=0,002', 2 * err * 0.9, a, '4,0 %'],
    ['I · Ki=2', 1.6 * (1 - Math.exp(-mod(t * 0.4, 1) * 3)) + 0.5, b, 'birikim'],
    ['D · Kd=2e-5', -0.6 * Math.exp(-mod(t * 0.4, 1) * 5), C.violet, 'fren'],
  ];
  terms.forEach((tr, i) => {
    const yy = 598 + i * 42;
    text(ctx, tr[0], 84, yy + 10, { size: 11.2, family: 'mono', weight: 700, color: tr[2] });
    rr(ctx, 270, yy - 4, 360, 14, 7, 'rgba(255,255,255,0.07)');
    rr(ctx, 270, yy - 4, Math.max(4, 360 * clamp(tr[1] / 5, 0.04, 1)), 14, 7, withAlpha(tr[2], 0.85));
    text(ctx, tr[3], 750, yy + 10, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(tr[2], 0.85), align: 'right' });
  });
  text(ctx, 'anti-windup: çıkış doygunluğunda integrali durdur (clamp) veya geri hesapla', 84, 734, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.86) });

  // Alt sağ: örnek hesap & ayar
  panelCard(ctx, 800, 495, 740, 255, { accent: C.green });
  pTitle(ctx, 824, 527, 'ÖRNEK HESAP · Δt = 1 ms · r = 1000 RPM', C.green);
  const calc = [
    ['k = 0', 'y = 0 · e = 1000', 'u0 = 2 + 2 + 0 = %4,00'],
    ['k = 1', 'y = 120 · e = 880', 'u1 = 1,76 + 3,76 − 2,40 = %3,12'],
    ['k = 2', 'y = 250 · e = 750', 'u2 = 1,50 + 4,82 − 1,04 = %5,28'],
  ];
  calc.forEach((r, i) => {
    const yy = 548 + i * 36;
    const on = Math.floor(mod(t * 0.8, 3)) === i;
    rr(ctx, 824, yy, 692, 30, 8, on ? withAlpha(C.green, 0.13) : 'rgba(255,255,255,0.028)', withAlpha(C.green, on ? 0.5 : 0.14), 1);
    text(ctx, r[0], 838, yy + 20, { size: 11.2, family: 'mono', weight: 700, color: C.green });
    text(ctx, r[1], 920, yy + 20, { size: 10.8, family: 'mono', color: 'rgba(214,228,248,0.76)' });
    text(ctx, r[2], 1502, yy + 20, { size: 10.8, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right' });
  });
  const tune = [
    ['Kp ↑', 'yanıt hızlanır', 'aşma ve salınım artar', a],
    ['Ki ↑', 'kalıcı hata kapanır', 'aşma ve windup riski', b],
    ['Kd ↑', 'aşma azalır, sönümleme', 'gürültüye duyarlılık', C.violet],
  ];
  tune.forEach((r, i) => {
    const xx = 824 + i * 234;
    rr(ctx, xx, 668, 218, 62, 10, withAlpha(r[3], 0.09), withAlpha(r[3], 0.3), 1.1);
    text(ctx, r[0], xx + 12, 692, { size: 12.5, family: 'mono', weight: 700, color: r[3] });
    text(ctx, r[1], xx + 12, 712, { size: 9.8, family: 'mono', color: 'rgba(224,236,250,0.8)' });
    text(ctx, r[2], xx + 12, 726, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.55)' });
  });
}

// ===========================================================================
// SAHNE 3 — Sensör Füzyonu ve Kalibrasyon
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Sensör Füzyonu ve Kalibrasyon', 'Jiroskop kısa vadede hassas ama sürüklenir; ivmeölçer uzun vadede kararlı ama gürültülü. α = 0,98 tamamlayıcı süzgeç.', { leadWidth: 540 });

  // Üst: açı kestirimi
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'AÇI KESTİRİMİ · HAM JİROSKOP vs İVMEÖLÇER vs TAMAMLAYICI SÜZGEÇ', a);
  const gx = 100, gy = 232, gw = 1400, gh = 164;
  rr(ctx, gx, gy, gw, gh, 10, 'rgba(255,255,255,0.026)', 'rgba(255,255,255,0.08)', 1);
  for (let i = 1; i < 10; i++) line(ctx, gx + (gw * i) / 10, gy, gx + (gw * i) / 10, gy + gh, { color: 'rgba(255,255,255,0.045)', lw: 1 });
  const trueA = (s) => Math.sin(s * TAU * 1.5 + t * 0.15) * 0.4;
  // jiroskop: sürüklenme
  miniPlot(ctx, gx, gy, gw, gh, (s) => trueA(s) + 0.42 * s, { color: withAlpha(C.amber, 0.85), lw: 2, samples: 160, grid: 0 });
  // ivmeölçer: gürültülü
  miniPlot(ctx, gx, gy, gw, gh, (s, tt) => trueA(s) + 0.05 * Math.sin(s * 190 + tt * 8) + 0.03 * Math.sin(s * 83 - tt * 5), { color: withAlpha(C.sky, 0.55), lw: 1.3, samples: 420, grid: 0, t });
  // tamamlayıcı: yumuşak takip
  miniPlot(ctx, gx, gy, gw, gh, (s) => trueA(s - 0.015) + 0.004 * Math.sin(s * 40), { color: C.green, lw: 2.8, samples: 200, grid: 0, glow: 8 });
  const cx = gx + mod(t * 0.1, 1) * gw;
  line(ctx, cx, gy, cx, gy + gh, { color: 'rgba(255,255,255,0.45)', lw: 1.3 });
  // efsane & okumalar
  const leg = [
    ['gerçek açı', withAlpha('#ffffff', 0.7)],
    ['jiroskop (sürüklenme)', C.amber],
    ['ivmeölçer (gürültü)', C.sky],
    ['tamamlayıcı süzgeç', C.green],
  ];
  leg.forEach((l, i) => {
    const xx = 104 + i * 244;
    line(ctx, xx, 432, xx + 22, 432, { color: l[1], lw: 3 });
    text(ctx, l[0], xx + 30, 436, { size: 11, family: 'mono', weight: 600, color: l[1] });
  });
  text(ctx, 'açı (derece) →', 1500, 436, { size: 10, family: 'mono', color: 'rgba(196,214,240,0.45)', align: 'right' });

  // Alt sol: formül & IMU
  panelCard(ctx, 60, 485, 720, 265, { accent: b });
  pTitle(ctx, 84, 517, 'TAMAMLAYICI SÜZGEÇ & ADIM HESABI', b);
  text(ctx, 'θ̂[k] = α (θ̂[k−1] + ω[k]·Δt) + (1 − α) · θ_acc', 84, 556, { size: 16.5, family: 'mono', weight: 700, color: '#f6f9fe' });
  text(ctx, 'θ_acc = atan2(a_y, a_z) · α = 0,98 · τ ≈ 50 ms @ 1 kHz', 84, 586, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(b, 0.88) });
  const steps = [
    ['1', 'Jiroskopla ilerlet', '10,0° + 20°/s × 0,001 s = 10,02°', a],
    ['2', 'İvmeölçer referansı', 'θ_acc = 10,6° (gürültülü olabilir)', C.sky],
    ['3', 'Birleştir', '0,98 × 10,02 + 0,02 × 10,6 = 10,0316°', C.green],
  ];
  steps.forEach((s, i) => {
    const yy = 614 + i * 40;
    const on = Math.floor(mod(t * 0.8, 3)) === i;
    rr(ctx, 84, yy, 672, 32, 8, on ? withAlpha(s[3], 0.13) : 'rgba(255,255,255,0.028)', withAlpha(s[3], on ? 0.5 : 0.14), 1);
    text(ctx, s[0], 98, yy + 21, { size: 11.5, family: 'mono', weight: 700, color: s[3] });
    text(ctx, s[1], 122, yy + 21, { size: 11, family: 'mono', weight: 700, color: 'rgba(232,241,252,0.88)' });
    text(ctx, s[2], 742, yy + 21, { size: 10.5, family: 'mono', color: 'rgba(214,228,248,0.76)', align: 'right' });
  });
  // IMU çizimi
  chip(ctx, 648, 538, 56, 56, 'IMU', { color: b, sub: null, pins: 4, t, labelSize: 11, glow: 12 });
  text(ctx, 'a_x a_y a_z · ω_x ω_y ω_z', 648, 596, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.55)', align: 'center' });

  // Alt sağ: barometre & kalibrasyon
  panelCard(ctx, 800, 485, 740, 265, { accent: C.green });
  pTitle(ctx, 824, 517, 'BAROMETRİK YÜKSEKLİK & KALİBRASYON', C.green);
  text(ctx, 'h = 44330 × (1 − (p / p0)^(1/5,255))', 824, 556, { size: 16, family: 'mono', weight: 700, color: '#f6f9fe' });
  text(ctx, 'p = 900 hPa, p0 = 1013,25 hPa → h ≈ 988,6 m', 824, 588, { size: 12.5, family: 'mono', weight: 600, color: C.green });
  const cards = [
    ['İVMEÖLÇER', 'kısa vadede gürültülü', 'yerçekimi referansı · ±1 g kalibrasyon', C.sky],
    ['JİROSKOP', 'kısa vadede hassas', 'sıfır kayması · sıcaklık telafisi', a],
    ['BAROMETRE', 'yavaş ama kararlı', 'hava basıncına bağlı p0 · göreli fark', C.green],
  ];
  cards.forEach((c, i) => {
    const xx = 824 + i * 234;
    rr(ctx, xx, 620, 218, 92, 11, withAlpha(c[3], 0.09), withAlpha(c[3], 0.3), 1.1);
    text(ctx, c[0], xx + 12, 646, { size: 11, family: 'mono', weight: 700, color: c[3] });
    text(ctx, c[1], xx + 12, 670, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(232,241,252,0.86)' });
    text(ctx, c[2], xx + 12, 692, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.58)', maxWidth: 196 });
  });
  text(ctx, 'Kalibrasyon: altı yüzey ölçümü → her eksen için ofset (b) ve kazanç (k) düzeltmesi.', 824, 736, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.58)' });
}

// ===========================================================================
// SAHNE 4 — Gerçek Proje: İnsansız Hava Aracı Uçuş Kontrolcüsü
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Gerçek Proje: İnsansız Hava Aracı Uçuş Kontrolcüsü', 'IMU → füzyon → PID → 4 motor ESC; 250 µs döngü bütçesi, telemetri, blackbox, watchdog ve güvenlik katmanları.', { leadWidth: 540 });

  // Sol: sistem entegrasyonu
  panelCard(ctx, 60, 165, 900, 582, { accent: a });
  pTitle(ctx, 84, 197, 'UÇUŞ KONTROLCÜSÜ · SİSTEM MİMARİSİ', a);
  const bob = Math.sin(t * 1.6) * 10;
  const tilt = Math.sin(t * 1.1) * 0.06;
  const dx = 510, dy = 430 + bob;
  // ışık halkaları
  pulseRings(ctx, dx, dy, 70, t, a, { count: 3, grow: 120, alpha: 0.2, lw: 1.4 });
  drone(ctx, dx, dy, 1.55, t, { color: a, tilt });
  text(ctx, 'STABİLİZASYON · AÇI KONTROLÜ', dx, 590, { size: 12, family: 'mono', weight: 700, color: withAlpha(a, 0.88), align: 'center' });
  // callout'lar
  const calls = [
    ['IMU · SPI1', '1 kHz · DMA', 180, 250, C.sky, dx - 120, dy - 110],
    ['PID · 2 döngü', 'açı + açısal hız', 180, 396, a, dx - 130, dy - 20],
    ['PWM / DShot ×4', 'TIM1 · 4 motor ESC', 810, 250, C.amber, dx + 130, dy - 115],
    ['Telemetri', 'USART · 20 Hz', 810, 396, C.green, dx + 135, dy - 20],
    ['Blackbox', 'SPI Flash · 100 Hz', 180, 620, C.violet, dx - 110, dy + 100],
    ['Watchdog', 'IWDG 50 ms · failsafe', 810, 620, C.red, dx + 105, dy + 100],
  ];
  calls.forEach((c, i) => {
    const on = Math.floor(mod(t * 1.1, calls.length)) === i;
    flowNode(ctx, c[2], c[3], 210, 58, c[0], c[1], { color: c[4], active: on, t, size: 11.5 });
    line(ctx, c[2] + 105, c[3], c[5], c[6], { color: withAlpha(c[4], on ? 0.75 : 0.28), lw: 1.8, dash: [4, 6] });
    flowDots(ctx, (s) => [lerp(c[2] + 105, c[5], s), lerp(c[3], c[6], s)], t, { count: 2, speed: 0.4, color: c[4], size: 3, offset: i * 0.17 });
  });
  // güvenlik katmanı
  rr(ctx, 300, 690, 420, 36, 9, withAlpha(C.green, 0.1), withAlpha(C.green, 0.36), 1.1);
  text(ctx, 'güvenlik: düşük pil alarmı · motor kesme · watchdog', 510, 713, { size: 11, family: 'mono', weight: 600, color: withAlpha(C.green, 0.88), align: 'center' });

  // Sağ üst: döngü bütçesi
  panelCard(ctx, 980, 165, 560, 300, { accent: b });
  pTitle(ctx, 1004, 197, 'DÖNGÜ BÜTÇESİ · 4 kHz = 250 µs', b);
  const segs = [
    ['IMU oku', 40, C.sky],
    ['füzyon', 20, C.violet],
    ['PID', 30, a],
    ['motor', 10, C.amber],
    ['pay', 150, 'rgba(110,231,183,0.5)'],
  ];
  let sx = 1004;
  const tw = 512;
  segs.forEach((s, i) => {
    const sw = (s[1] / 250) * tw;
    const on = Math.floor(mod(t * 0.8, 5)) === i;
    rr(ctx, sx, 224, sw - 2, 44, 8, withAlpha(s[2], on ? 0.85 : 0.35), withAlpha(s[2], 0.8), 1.1);
    if (sw > 32) text(ctx, `${s[1]}`, sx + (sw - 2) / 2, 252, { size: sw > 48 ? 10.5 : 8.8, family: 'mono', weight: 700, color: on ? C.ink : '#f5f8fd', align: 'center' });
    sx += sw;
  });
  text(ctx, '0', 1004, 286, { size: 9.5, family: 'mono', color: 'rgba(196,214,240,0.45)' });
  text(ctx, '250 µs', 1516, 286, { size: 9.5, family: 'mono', color: 'rgba(196,214,240,0.45)', align: 'right' });
  const budget = [
    ['IMU okuma', '40 µs', 'SPI + DMA', C.sky],
    ['Füzyon', '20 µs', 'tamamlayıcı · FPU', C.violet],
    ['PID', '30 µs', 'açı + açısal hız', a],
    ['Motor güncelle', '10 µs', 'PWM / DShot', C.amber],
    ['Pay', '150 µs', '%60 boşluk', C.green],
  ];
  budget.forEach((r, i) => {
    const yy = 310 + i * 29;
    const on = Math.floor(mod(t * 0.8, 5)) === i;
    rr(ctx, 1004, yy - 6, 512, 24, 6, on ? withAlpha(r[3], 0.13) : 'rgba(255,255,255,0.025)');
    text(ctx, r[0], 1016, yy + 10, { size: 10.5, family: 'mono', weight: 700, color: r[3] });
    text(ctx, r[1], 1360, yy + 10, { size: 10.5, family: 'mono', weight: 600, color: '#f5f8fd' });
    text(ctx, r[2], 1504, yy + 10, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.58)', align: 'right' });
  });
  text(ctx, 'jitter hedefi < 5 µs · aşılırsa araç salınır', 1004, 448, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(b, 0.86) });

  // Sağ alt: foto + telemetri
  photoCard(ctx, 'img/history/drone.webp', 980, 485, 270, 262, {
    accent: b, t, badge: 'GERÇEK PROJE', caption: 'Quadcopter — Ryan Decker, CC BY-SA 3.0', alignY: 0.45, tint: 0.15,
  });
  panelCard(ctx, 1270, 485, 270, 262, { accent: C.green });
  pTitle(ctx, 1290, 517, 'CANLI TELEMETRİ', C.green);
  const tel = [
    ['ROLL', `${(1.8 * Math.sin(t * 1.1)).toFixed(1)}°`, a],
    ['PITCH', `${(1.2 * Math.cos(t * 0.9)).toFixed(1)}°`, b],
    ['ALT', `${(12.4 + 0.1 * Math.sin(t * 1.6)).toFixed(1)} m`, C.sky],
    ['PİL', `${(12.4 - 0.05 * mod(t, 20)).toFixed(2)} V`, C.green],
    ['DÖNGÜ', `${(236 + 5 * Math.sin(t * 2.3)).toFixed(0)} µs`, C.violet],
  ];
  tel.forEach((r, i) => {
    const yy = 544 + i * 38;
    text(ctx, r[0], 1290, yy, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(204,222,246,0.6)' });
    text(ctx, r[1], 1522, yy + 1, { size: 14, family: 'mono', weight: 700, color: r[2], align: 'right' });
    if (i < 4) line(ctx, 1290, yy + 12, 1522, yy + 12, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
}

export function renderCh12(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || fns[0])(E);
}
