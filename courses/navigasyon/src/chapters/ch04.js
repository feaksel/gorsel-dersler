// Bölüm 04 — IMU Hataları ve Kalibrasyon (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, blockArrow, readoutBox } from './kit.js';

// ---------- Sahne 1: Hata Bütçesi ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Hata Bütçesi: Sistematik mi, Rastgele mi?', 'Bias, ölçek, eksen kaçıklığı ve gürültü farklı hızlarda büyür. Hata bütçesi, hangi kaynağın konumu ne kadar bozduğunu sayısal olarak gösterir.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'HATA KAYNAKLARI — KONUMA ETKİSİ (60 s)', a);
  const rows = [
    ['İvme biası 1 mg', 17.7, C.AM, '½·b_a·t²', 'sistematik · kalibre edilebilir'],
    ['Gyro biası 5 °/h', 14.2, C.VI, 'tilt → yatay ivme', 'sistematik · kalibre edilebilir'],
    ['Ölçek hatası %0,1', 6.4, C.GR, '(1+s)ω', 'dönüşte görünür'],
    ['Eksen kaçıklığı 0,2°', 4.1, C.CY, 'M matrisi', 'kalibrasyonla azalır'],
    ['Gürültü (ARW 0,5)', 2.0, C.PK, 'ARW·√t', 'rastgele · azaltılamaz'],
    ['Sıcaklık kayması', 3.2, C.RED, 'b(T)', 'telafi edilebilir'],
  ];
  const bx = L.x + 200, bw = 390, by = L.y + 66;
  rows.forEach(([lb, val, col, formula, kind], i) => {
    const y = by + i * 58;
    const live = val * (1 + 0.06 * Math.sin(t * 1.2 + i));
    D.text(ctx, lb, L.x + 24, y + 14, { size: 11.6, family: 'mono', weight: 600, color: col });
    D.text(ctx, kind, L.x + 24, y + 31, { size: 9.2, family: 'mono', color: C.FAINT });
    D.roundRect(ctx, bx, y, bw, 18, 9); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, bx, y, Math.max(4, bw * D.clamp(live / 20, 0, 1)), 18, 9); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, `${fmt(live, 1)} m`, bx + bw + 12, y + 14, { size: 12.4, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, formula, bx + bw + 80, y + 14, { size: 9.4, family: 'mono', color: C.DIM });
    D.text(ctx, kind.split(' · ')[0], bx + bw + 80, y + 31, { size: 8.8, family: 'mono', color: col });
  });
  D.text(ctx, 'Toplam RMS ≈ 23,8 m / 60 s (kaynaklar bağımsızsa kareler toplamının kökü)', L.x + 24, L.y + 486, { size: 10.2, family: 'mono', color: C.FAINT });

  // Sağ: hata büyüme eğrileri
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'KONUM HATASI ZAMANLA NASIL BÜYÜR?', b);
  const gx = R.x + 62, gy = R.y + 66, gw = R.w - 96, gh = 260;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const px = (tt) => gx + (tt / 60) * gw;
  const py = (m) => gy + gh - (D.clamp(m / 70, 0, 1)) * gh;
  // eğriler
  const curves = [
    (tt) => 0.5 * 0.00981 * tt * tt,           // 1 mg accel bias → 17.7 m @60s
    (tt) => 0.5 * (9.81 * Math.sin(5 / 3600 * Math.PI / 180 * tt)) * tt * tt * 0.05, // gyro bias görsel benzeri
    (tt) => 0.03 * Math.sqrt(tt) * 8,          // ARW benzeri
  ];
  // 1 mg ve gyro 5°/h için: 5°/h=0.001389°/s → t saniyede açı=0.001389 t derece; yatay ivme=g sin; p=½∫∫...
  const gyroPos = (tt) => {
    const bDegS = 5 / 3600; // °/s
    // θ(t)=b t; a_h(t)=g sin(θ) ≈ g·b_rad·t; p=½·(g·b_rad/3)·t³? ∫∫ t dt = t³/6? p = g*b_rad*t³/6
    const bRad = bDegS * Math.PI / 180;
    return 9.80665 * bRad * Math.pow(tt, 3) / 6;
  };
  const list = [
    { fn: (tt) => 0.5 * 0.00981 * tt * tt, col: C.AM, lb: 'ivme biası 1 mg: ∝ t²' },
    { fn: gyroPos, col: C.VI, lb: 'gyro biası 5 °/h: ∝ t³' },
    { fn: (tt) => 0.5 * Math.sqrt(tt) * 0.35, col: C.PK, lb: 'gürültü: ∝ √t' },
  ];
  list.forEach((cv, i) => {
    const pts = [];
    for (let tt = 0; tt <= 60; tt += 1) { const v = cv.fn(tt); if (v > 75) break; pts.push([px(tt), py(v)]); }
    if (pts.length > 1) D.polygon(ctx, pts, { stroke: cv.col, lw: 2.8, closed: false });
    const tt = 60; const vv = Math.min(70, cv.fn(tt));
    D.glowDot(ctx, px(tt), py(vv), 4, cv.col, 12, 1);
    D.text(ctx, cv.lb, R.x + 60, R.y + 354 + i * 22, { size: 10.4, family: 'mono', weight: 600, color: cv.col });
  });
  [0, 15, 30, 45, 60].forEach((s) => D.text(ctx, `${s}s`, px(s), gy + gh + 16, { size: 9.6, family: 'mono', color: C.DIM, align: 'center' }));
  [0, 20, 40, 60].forEach((m) => D.text(ctx, `${m} m`, gx - 8, py(m) + 3, { size: 9.6, family: 'mono', color: C.DIM, align: 'right' }));
  D.panel(ctx, R.x + 22, R.y + 420, R.w - 44, 66, { fill: withAlpha(b, 0.06), stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, '1 mg ivme biası → 60 s’de 17,7 m, 1 saatte 63,6 km.', R.x + 38, R.y + 446, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, '5 °/h gyro biası tilti bozar; yerçekimi yatay ivmeye dönüşür ve hata t³ gibi hızlanır (Schuler dönüşü hariç).', R.x + 38, R.y + 470, { size: 10, family: 'body', color: 'rgba(220,232,247,.7)' });
}

// ---------- Sahne 2: Allan Varyansı ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Gürültü ve Rastgele Yürüyüş: Allan Varyansı', 'Log-log Allan grafiğinin eğimleri gürültünün türünü söyler: −½ beyaz gürültü (ARW), 0 bias kararsızlığı, +½ oran rastgele yürüyüşü.');

  const L = { x: 44, y: 196, w: 820, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ALLAN SAPMASI σ_A(τ) — ÖLÇÜLEN VERİ VE MODEL', a);
  const gx = L.x + 82, gy = L.y + 66, gw = L.w - 122, gh = 320;
  const tMin = 0.1, tMax = 2000;
  const px = (tau) => gx + (Math.log10(tau / tMin) / Math.log10(tMax / tMin)) * gw;
  const py = (v) => gy + gh - ((Math.log10(v) + 4.5) / 7) * gh;
  // ızgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.055)'; ctx.lineWidth = 1;
  for (let k = -4; k <= 2; k++) { const yy = py(Math.pow(10, k)); ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); D.text(ctx, `10^${k}`, gx - 10, yy + 3, { size: 9.2, family: 'mono', color: C.FAINT, align: 'right' }); }
  for (let k = -1; k <= 3; k++) { const xx = px(Math.pow(10, k)); ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); D.text(ctx, `${Math.pow(10, k)} s`, xx, gy + gh + 18, { size: 9.2, family: 'mono', color: C.FAINT, align: 'center' }); }
  ctx.restore();
  D.line(ctx, gx, gy + gh, gx + gw + 6, gy + gh, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
  D.line(ctx, gx, gy - 4, gx, gy + gh, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
  // model eğrisi: ARW 0.5°/√h → τ=1s'de σ=... rad/s cinsinden; görsel olarak 3 bölge
  const model = (tau) => {
    const arw = 0.09 * Math.pow(tau, -0.5); // τ küçük
    const bi = 0.012; // taban
    const rrw = 0.012 * Math.pow(Math.max(tau, 60) / 60, 0.5);
    return Math.max(arw, bi) + (tau > 60 ? rrw - bi : 0);
  };
  const modelPts = [];
  for (let i = 0; i <= 120; i++) {
    const tau = Math.pow(10, Math.log10(tMin) + (i / 120) * Math.log10(tMax / tMin));
    modelPts.push([px(tau), py(model(tau))]);
  }
  D.polygon(ctx, modelPts, { stroke: withAlpha(a, 0.9), lw: 2.6, closed: false });
  // ölçülen gürültülü noktalar (animasyonlu will tilt)
  for (let i = 0; i <= 46; i++) {
    const tau = Math.pow(10, Math.log10(0.12) + (i / 46) * Math.log10(1200 / 0.12));
    const scatter = Math.exp((rand(i * 7.7) - 0.5) * 0.34 + 0.03 * Math.sin(t * 1.4 + i));
    D.circle(ctx, px(tau), py(model(tau) * scatter), 2.6, { fill: withAlpha(b, 0.85) });
  }
  // taranan tau işaretçisi
  const sweep = Math.pow(10, Math.log10(0.12) + mod(t * 0.07, 1) * Math.log10(1200 / 0.12));
  D.line(ctx, px(sweep), gy, px(sweep), gy + gh, { color: withAlpha(C.AM, 0.45), lw: 1.4, dash: [4, 5] });
  D.glowDot(ctx, px(sweep), py(model(sweep)), 4.8, '#fff', 12, 1);
  // bölge etiketleri
  D.tag(ctx, gx + 86, gy + 36, '−½ eğim: ARW (beyaz gürültü)', { color: C.CY, bg: 'rgba(8,13,24,.85)', border: withAlpha(C.CY, 0.35), size: 10, upper: false, padX: 9, padY: 5 });
  D.tag(ctx, px(30), gy + 74, '0 eğim: bias kararsızlığı', { color: C.GR, bg: 'rgba(8,13,24,.85)', border: withAlpha(C.GR, 0.35), size: 10, upper: false, padX: 9, padY: 5 });
  D.tag(ctx, px(420), gy + 96, '+½ eğim: oran rastgele yürüyüşü', { color: C.AM, bg: 'rgba(8,13,24,.85)', border: withAlpha(C.AM, 0.35), size: 10, upper: false, padX: 9, padY: 5 });
  D.text(ctx, `σ_A²(τ) = ½ ⟨(ȳ(k+1) − ȳ(k))²⟩   ·   τ = ${fmt(sweep, 1)} s`, L.x + 22, L.y + 462, { size: 11.6, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Blok ortalamalarının ardışık farkı: uzun bloklar rastgele yürüyüşü, kısa bloklar beyaz gürültüyü ortaya çıkarır.', L.x + 22, L.y + 486, { size: 10.4, family: 'mono', color: C.FAINT });

  // Sağ: formüller ve sonuçlar
  const R = { x: 880, y: 196, w: 676, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ÜÇ GÜRÜLTÜ TÜRÜ VE ARW BÜYÜMESİ', b);
  const cards = [
    ['ARKA PLAN: BEYAZ GÜRÜLTÜ', 'Eğim −½', 'σ(τ) = N / √τ', 'ARW = eğrinin τ = 1 s’deki değeri (rad/√s veya °/√h)', C.CY],
    ['BIAS KARARSIZLIĞI', 'Eğim 0', 'σ_min = B', 'Biasın en iyi kararlılığı; eğrinin en düşük noktası', C.GR],
    ['ORAN RASTGELE YÜRÜYÜŞÜ', 'Eğim +½', 'σ(τ) = K √τ', 'Biasın yavaş kayması; uzun süreli entegrasyonu sınırlar', C.AM],
  ];
  cards.forEach(([t1, t2, t3, t4, col], i) => {
    const y = R.y + 50 + i * 86;
    D.panel(ctx, R.x + 22, y, R.w - 44, 76, { fill: withAlpha(col, 0.05), stroke: withAlpha(col, 0.22), r: 12 });
    D.text(ctx, t1, R.x + 38, y + 24, { size: 10.2, family: 'mono', weight: 600, color: col, ls: 0.6 });
    D.text(ctx, t2, R.x + R.w - 38, y + 24, { size: 10.6, family: 'mono', weight: 600, color: col, align: 'right' });
    D.text(ctx, t3, R.x + 38, y + 47, { size: 13, family: 'mono', weight: 600, color: '#eef4fd' });
    D.text(ctx, t4, R.x + 180, y + 47, { size: 9.8, family: 'mono', color: C.DIM });
  });
  // ARW büyüme grafiği
  D.panel(ctx, R.x + 22, R.y + 318, R.w - 44, 168, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'ARW = 0,5 °/√h → σ_θ(t) = 0,5·√t derece', R.x + 38, R.y + 344, { size: 11.4, family: 'mono', weight: 600, color: C.CY });
  const cx0 = R.x + 60, cy0 = R.y + 450, cw = 400, ch = 76;
  D.line(ctx, cx0, cy0, cx0 + cw + 4, cy0, { color: 'rgba(255,255,255,.25)', lw: 1.2 });
  D.line(ctx, cx0, cy0 - ch, cx0, cy0, { color: 'rgba(255,255,255,.25)', lw: 1.2 });
  const arwPts = [];
  for (let i = 0; i <= 50; i++) { const hr = (i / 50) * 4; arwPts.push([cx0 + (i / 50) * cw, cy0 - (0.5 * Math.sqrt(hr) / 1.2) * ch]); }
  D.polygon(ctx, arwPts, { stroke: C.CY, lw: 2.6, closed: false });
  const curH = mod(t * 0.15, 4);
  D.glowDot(ctx, cx0 + (curH / 4) * cw, cy0 - (0.5 * Math.sqrt(curH) / 1.2) * ch, 4.4, '#fff', 10, 1);
  D.text(ctx, `${fmt(curH, 1)} saat → σ = ${fmt(0.5 * Math.sqrt(curH), 2)}°`, cx0 + 12, cy0 - ch - 10, { size: 10.4, family: 'mono', weight: 600, color: '#f6f9fd' });
  [0, 1, 2, 3, 4].forEach((h) => D.text(ctx, `${h} sa`, cx0 + (h / 4) * cw, cy0 + 16, { size: 9.2, family: 'mono', color: C.FAINT, align: 'center' }));
  D.text(ctx, '1 saat: 0,50°', R.x + R.w - 38, R.y + 356, { size: 10, family: 'mono', color: C.DIM, align: 'right' });
  D.text(ctx, '4 saat: 1,00°', R.x + R.w - 38, R.y + 376, { size: 10, family: 'mono', color: C.DIM, align: 'right' });
}

// ---------- Sahne 3: Sıcaklık ve Ölçek Faktörü ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Sıcaklık, Ölçek Faktörü ve Açılış Kararlılığı', 'Bias sıcaklıkla kayar, açılışta dakikalar süren bir oturma geçirir. Ölçek faktörü hatası ise yalnızca dönüş sırasında kendini gösterir.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'SICAKLIK → BIAS KAYMASI VE HİSTEREZİS', a);
  const gx = L.x + 66, gy = L.y + 72, gw = L.w - 108, gh = 270;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const tempMin = -20, tempMax = 70;
  const tpx = (tmp) => gx + ((tmp - tempMin) / (tempMax - tempMin)) * gw;
  const tpy = (bias) => gy + gh - ((bias + 2.4) / 4.8) * gh;
  // ısınma eğrisi (zamanla sıcaklık artar) — turuncu arka plan
  const heat = 0.5 - 0.5 * Math.cos(t * 0.22);
  const curTemp = -10 + heat * 75;
  const heatGrad = ctx.createLinearGradient(0, gy, 0, gy + gh);
  heatGrad.addColorStop(0, 'rgba(251,146,60,.16)'); heatGrad.addColorStop(1, 'rgba(251,146,60,0)');
  ctx.fillStyle = heatGrad; ctx.fillRect(tpx(-10), gy, tpx(curTemp) - tpx(-10), gh);
  D.line(ctx, tpx(curTemp), gy, tpx(curTemp), gy + gh, { color: withAlpha(C.OR, 0.6), lw: 1.6, dash: [5, 5] });
  // bias eğrisi (polinom) — histerezis çift kol
  const biasFn = (tmp) => 0.028 * (tmp - 20) + 0.00035 * Math.pow(tmp - 20, 2) - 0.9;
  const pts = [];
  for (let i = 0; i <= 90; i++) { const tmp = tempMin + (i / 90) * (tempMax - tempMin); pts.push([tpx(tmp), tpy(biasFn(tmp))]); }
  D.polygon(ctx, pts, { stroke: a, lw: 2.8, closed: false });
  const ptsH = pts.map(([x, y], i) => [x, y + (i < 60 && i > 10 ? 9 * Math.sin(((i - 10) / 50) * Math.PI) : 0)]);
  D.polygon(ctx, ptsH, { stroke: withAlpha(C.AM, 0.62), lw: 1.8, closed: false, dash: [5, 5] });
  // mevcut nokta
  const curB = biasFn(curTemp);
  D.glowDot(ctx, tpx(curTemp), tpy(curB), 5.2, a, 14, 1);
  D.line(ctx, tpx(curTemp), tpy(curB), gx, tpy(curB), { color: withAlpha(a, 0.3), lw: 1, dash: [3, 5] });
  D.text(ctx, `T = ${fmt(curTemp, 1)} °C  ·  bias = ${fmtSigned(curB, 2)} °/h`, gx + 12, gy + 26, { size: 13, family: 'mono', weight: 600, color: '#f6f9fd' });
  [-20, 0, 20, 40, 60].forEach((tmp) => D.text(ctx, `${tmp}°C`, tpx(tmp), gy + gh + 18, { size: 9.8, family: 'mono', color: C.DIM, align: 'center' }));
  [-2, 0, 2].forEach((bb) => D.text(ctx, `${bb >= 0 ? '+' : ''}${bb}`, gx - 10, tpy(bb) + 3, { size: 9.8, family: 'mono', color: C.DIM, align: 'right' }));
  D.text(ctx, 'bias (°/h)', gx - 8, gy - 10, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'mavi: ısınma eğrisi (fit)   ·   kesikli turuncu: soğuma (histerezis)', gx, gy + gh + 38, { size: 10, family: 'mono', color: C.FAINT });
  // alt: açılış oturması mini grafik
  D.panel(ctx, L.x + 22, L.y + 420, L.w - 44, 68, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'AÇILIŞ OTURMASI (turn-on bias): ilk 3–5 dk boyunca bias exponential yaklaşır, ısı dengesi kurulur.', L.x + 38, L.y + 444, { size: 10.4, family: 'mono', color: C.DIM });
  const sx0 = L.x + 38, sy0 = L.y + 474;
  for (let i = 0; i <= 80; i++) { const sd = i / 80; const y = sy0 - 10 * (1 - Math.exp(-sd * 4)) - 2 * Math.sin(sd * 18 + t * 2) * Math.exp(-sd * 3); D.circle(ctx, sx0 + sd * 280, y, 1.8, { fill: withAlpha(b, 0.8) }); }
  D.text(ctx, 'polinom düzeltme: b(T) = c₀ + c₁T + c₂T²', L.x + 380, L.y + 472, { size: 10.6, family: 'mono', weight: 600, color: b });

  // Sağ: ölçek faktörü ve sayısal örnek
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ÖLÇEK FAKTÖRÜ HATASI — YALNIZCA DÖNÜŞTE GÖRÜNÜR', b);
  const ex = R.x + 28, ey = R.y + 58, ew = R.w - 56;
  const omega = 200;
  const s = 0.001;
  D.panel(ctx, ex, ey, ew, 146, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 13 });
  D.text(ctx, 'Yüzde 0,1 ölçek hatası (s = 0,001), 200 °/s dönüş:', ex + 18, ey + 28, { size: 10.6, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'ω_ölçülen = (1 + s)·ω = 200,2 °/s', ex + 18, ey + 58, { size: 16, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'hata = s·ω = 0,2 °/s → 30 s’lik dönüşte 6° entegre hata', ex + 18, ey + 86, { size: 12, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'Durgun hâlde (ω = 0) bu hata görünmez; bu yüzden kalibrasyon dönüşlü testlerle yapılır.', ex + 18, ey + 112, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.7)' });
  // oran karşılaştırma barları
  D.panel(ctx, ex, R.y + 220, ew, 168, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'SICAKLIK KATSAYISI ÖRNEĞİ', ex + 18, R.y + 246, { size: 9.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const coeffs = [['Tüketici MEMS', '±0,05–0,15 °/h/°C', 0.9, C.RED], ['Taktik (telafi edilmiş)', '±0,005–0,02 °/h/°C', 0.36, C.AM], ['Sıcaklık kontrollü', '±0,001 °/h/°C', 0.12, C.GR]];
  coeffs.forEach(([lb, v, frac, col], i) => {
    const y = R.y + 266 + i * 38;
    D.text(ctx, lb, ex + 18, y + 12, { size: 10.6, family: 'mono', color: C.DIM });
    D.roundRect(ctx, ex + 220, y, 250, 14, 7); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, ex + 220, y, 250 * D.clamp(frac, 0.06, 1), 14, 7); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, v, ex + 486, y + 12, { size: 10.2, family: 'mono', weight: 600, color: col });
  });
  // kalibrasyon eğrisi özeti
  D.panel(ctx, ex, R.y + 402, ew, 82, { fill: withAlpha(C.GR, 0.05), stroke: withAlpha(C.GR, 0.22), r: 13 });
  D.text(ctx, 'KALİBRASYON ÇIKTISI: y = K·ω + b(T)   ·   s ve K eksen başına ayrı', ex + 18, R.y + 428, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Sabitleri çalışma anında sıcaklıkla uygula; ölçüm modeli filtrenin Q matrisini doğru besler.', ex + 18, R.y + 456, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.7)' });
}

// ---------- Sahne 4: Altı Konum Kalibrasyonu ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Altı Konum Kalibrasyonu ve Allan Analizi', 'İvmeölçeri altı yüzü üzerine koyup ±g referanslarıyla kıyaslamak bias ve ölçeği çözer. Jiroskop için durgun Allan analizi gürültü parametrelerini verir.');

  const L = { x: 44, y: 196, w: 620, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ALTI KONUM: +X, −X, +Y, −Y, +Z, −Z', a);
  const poses = [
    { n: '+X yukarı', axis: 'x', sign: 1 }, { n: '−X yukarı', axis: 'x', sign: -1 },
    { n: '+Y yukarı', axis: 'y', sign: 1 }, { n: '−Y yukarı', axis: 'y', sign: -1 },
    { n: '+Z yukarı', axis: 'z', sign: 1 }, { n: '−Z yukarı', axis: 'z', sign: -1 },
  ];
  const pi = Math.floor(mod(t / 1.9, 6));
  const p = poses[pi];
  const cx = L.x + 300, cy = L.y + 250;
  // 3B küp (basit izdüşüm)
  const iso = (x, y, z) => [cx + (x - y) * 62, cy - z * 72 + (x + y) * 28];
  const faces = [
    { key: '+x', pts: [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], col: C.PK, axis: 'x', sign: 1 },
    { key: '-x', pts: [[-1, -1, -1], [-1, 1, -1], [-1, 1, 1], [-1, -1, 1]], col: C.PK, axis: 'x', sign: -1 },
    { key: '+y', pts: [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], col: C.GR, axis: 'y', sign: 1 },
    { key: '-y', pts: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], col: C.GR, axis: 'y', sign: -1 },
    { key: '+z', pts: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], col: C.AM, axis: 'z', sign: 1 },
    { key: '-z', pts: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]], col: C.AM, axis: 'z', sign: -1 },
  ];
  const isOn = (f) => f.axis === p.axis && f.sign === p.sign;
  faces.sort((f1, f2) => (f1.pts.reduce((s, q) => s + q[0] + q[1] + q[2], 0) - f2.pts.reduce((s, q) => s + q[0] + q[1] + q[2], 0)));
  faces.forEach((f) => {
    const pts = f.pts.map(([x, y, z]) => iso(x, y, z));
    const on = isOn(f);
    D.polygon(ctx, pts, { fill: on ? withAlpha(f.col, 0.42) : withAlpha(f.col, 0.07), stroke: on ? f.col : withAlpha(f.col, 0.3), lw: on ? 2.4 : 1.3 });
  });
  // yukarı bakan yüz etiketi
  D.tag(ctx, L.x + 300, L.y + 58, `${p.n}`, { color: a, bg: withAlpha(a, 0.12), border: withAlpha(a, 0.4), size: 11.5, align: 'center', upper: false, padX: 12, padY: 6 });
  // yerçekimi oku
  blockArrow(ctx, cx, cy - 170, cx, cy - 118, { col: b, lw: 2.4, head: 9, dash: [4, 4] });
  D.text(ctx, 'g yukarı', cx + 14, cy - 148, { size: 10.4, family: 'mono', color: b });
  // ölçümler: gerçek ölçüm = ±g + bias + scale
  const bias = [0.06, -0.04, 0.05], sc = [0.012, -0.008, 0.015];
  const readVal = (axis, sign) => {
    const idx = { x: 0, y: 1, z: 2 }[axis];
    const trueA = (axis === p.axis ? (p.sign === sign ? 1 : 0) : 0) + (sign === 1 && axis === p.axis ? 0 : 0);
    // sensör ölçümü: kendi ekseninde yerçekimi projeksiyonu
    const proj = (axis === p.axis) ? p.sign * sign : 0;
    return proj * 9.80665 * (1 + sc[idx]) + bias[idx] + 0.008 * Math.sin(t * 7 + idx);
  };
  ['x', 'y', 'z'].forEach((ax, i) => {
    readoutBox(ctx, L.x + 22 + i * 194, L.y + 396, 182, 66, `f_${ax} ölçümü`, `${fmtSigned(readVal(ax, 1), 3)} m/s²`, [C.PK, C.GR, C.AM][i], { size: 14 });
  });
  D.text(ctx, 'Her konumda f_axis = ±g·(1+s) + b olur; +g ve −g çiftlerinin farkı ölçeği, toplamı biası verir.', L.x + 22, L.y + 484, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.68)' });

  // Sağ: çözüm + Allan
  const R = { x: 680, y: 196, w: 876, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'KALİBRASYON ÇÖZÜMÜ VE JİROSKOP ALLAN ANALİZİ', b);
  // formüller
  D.panel(ctx, R.x + 22, R.y + 48, R.w - 44, 96, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.2), r: 13 });
  D.text(ctx, 'b_axis = (y(+g) + y(−g)) / 2        s_axis = (y(+g) − y(−g)) / (2g) − 1', R.x + 38, R.y + 82, { size: 14, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, 'Altı yüz ölçümü 3 eksen için bias ve ölçeği ayrı ayrı çözer; eksen kaçıklığı için ek dönüşler gerekir.', R.x + 38, R.y + 112, { size: 10.6, family: 'body', color: 'rgba(220,232,247,.7)' });
  // tablo
  const rows = [
    ['EKSEN', 'bias (m/s²)', 'ölçek hatası', 'durum'],
    ['x', '+0,060', '+%1,20', '✓ çözüldü'],
    ['y', '−0,040', '−%0,80', '✓ çözüldü'],
    ['z', '+0,050', '+%1,50', '✓ çözüldü'],
  ];
  const tx = R.x + 30, ty = R.y + 178, cw = [100, 160, 160, 200];
  rows.forEach((row, ri) => {
    let xx = tx;
    row.forEach((cell, ci) => {
      D.text(ctx, cell, xx, ty + ri * 34, { size: ri === 0 ? 9.4 : 11.6, family: 'mono', weight: ri === 0 ? 600 : ci === 0 ? 600 : 500, color: ri === 0 ? C.DIM : ci === 3 ? C.GR : ci === 0 ? '#f4f8fd' : 'rgba(222,234,248,.8)' });
      xx += cw[ci];
    });
    if (ri < rows.length - 1) D.line(ctx, tx, ty + ri * 34 + 13, tx + 620, ty + ri * 34 + 13, { color: 'rgba(255,255,255,.06)', lw: 1 });
  });
  // Allan mini grafiği
  D.panel(ctx, R.x + 22, R.y + 328, 430, 150, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'JİROSKOP DURGUN ALLAN ANALİZİ', R.x + 38, R.y + 352, { size: 9.8, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const gx = R.x + 60, gy = R.y + 370, gw = 350, gh = 78;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.25)', lw: 1.2 }); D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.25)', lw: 1.2 });
  const av = [];
  for (let i = 0; i <= 50; i++) { const x = i / 50; const y = Math.max(0.22, 0.82 * Math.exp(-x * 4.4) + 0.12 * Math.exp(-Math.pow((x - 0.5) / 0.18, 2)) + 0.25 * Math.pow(Math.max(0, x - 0.55), 1.3)); av.push([gx + x * gw, gy + gh - y * gh]); }
  D.polygon(ctx, av, { stroke: C.AM, lw: 2.2, closed: false });
  for (let i = 0; i <= 30; i++) { const x = i / 30; const y = 0.82 * Math.exp(-x * 4.4) + 0.12 * Math.exp(-Math.pow((x - 0.5) / 0.18, 2)) + 0.25 * Math.pow(Math.max(0, x - 0.55), 1.3) + 0.03 * (rand(i * 3.3) - 0.5) + 0.01 * Math.sin(t * 2 + i); D.circle(ctx, gx + x * gw, gy + gh - y * gh, 2.2, { fill: withAlpha(b, 0.85) }); }
  D.text(ctx, 'ARW: 0,42 °/√h', gx + 6, gy + 14, { size: 9.6, family: 'mono', weight: 600, color: C.CY });
  D.text(ctx, 'bias instab.: 2,1 °/h', gx + gw - 4, gy + gh - 24, { size: 9.6, family: 'mono', weight: 600, color: C.GR, align: 'right' });
  // sağ özet kutusu
  D.panel(ctx, R.x + 468, R.y + 328, R.w - 490, 150, { fill: withAlpha(C.GR, 0.05), stroke: withAlpha(C.GR, 0.22), r: 13 });
  D.text(ctx, 'KALİBRASYON AKIŞI', R.x + 484, R.y + 352, { size: 9.8, family: 'mono', weight: 600, color: C.GR, ls: 0.6 });
  const steps = ['1 · 6 konum statik ölçüm (ivme)', '2 · ±g çiftleriyle b, s çözümü', '3 · Durgun Allan analizi (jiro)', '4 · Sabitleri sıcaklık tablolu uygula'];
  steps.forEach((s, i) => {
    const on = Math.floor(mod(t / 1.4, 4)) === i;
    D.circle(ctx, R.x + 492, R.y + 376 + i * 24, 3.6, { fill: on ? C.GR : 'rgba(255,255,255,.18)' });
    D.text(ctx, s, R.x + 504, R.y + 380 + i * 24, { size: 10, family: 'mono', weight: on ? 600 : 500, color: on ? '#f4f8fd' : 'rgba(214,228,246,.58)' });
  });
  D.text(ctx, 'Kalibrasyon sabitleri uygulanmazsa Kalman filtresinin Q/R varsayımları gerçek sensörle uyuşmaz.', R.x + 22, R.y + 496, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.66)' });
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
