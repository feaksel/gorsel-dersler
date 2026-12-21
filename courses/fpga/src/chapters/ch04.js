// Bölüm 04 — Zamanlama, Metastabilite ve CDC (5 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, polyline, pulsesAlong, clockWave, bitWave, busWave, shadeWindow, vLine, cursorLine, rowLabel, meter, led, statCard, pill, chip } = K;

const TAU_T = 35e-12, T0_T = 15e-12;
const mtbfCalc = (tr, fclk, fdata = 1e6) => Math.exp(tr / TAU_T) / (T0_T * fclk * fdata);
function fmtBig(sec) {
  if (!isFinite(sec)) return '∞';
  if (sec < 60) return `${K.fmt(sec, 1)} s`;
  if (sec < 3600) return `${K.fmt(sec / 60, 1)} dk`;
  if (sec < 86400) return `${K.fmt(sec / 3600, 1)} sa`;
  const yr = sec / (86400 * 365.25);
  if (yr < 1e4) return `${K.fmt(yr, 1)} yıl`;
  const ex = Math.floor(Math.log10(yr)), man = yr / 10 ** ex;
  return `${man.toFixed(1)}×10^${ex} yıl`;
}
function fmtMTBF(sec) {
  if (sec < 1e4) return fmtBig(sec);
  const ex = Math.floor(Math.log10(sec)), man = sec / 10 ** ex;
  if (ex < 8) return `${man.toFixed(1)}×10^${ex} s`;
  return `${man.toFixed(1)}×10^${ex} s`;
}

function ffBox(ctx, x, y, w, h, label, opts = {}) {
  const { color = C.accent, q = 0, clock = true, alpha = 1, sub = '' } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  D.roundRect(ctx, x, y, w, h, 10); ctx.fillStyle = D.mix('#0a1222', color, 0.12 + 0.14 * q); ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.75); ctx.lineWidth = 1.8; ctx.stroke();
  // saat üçgeni
  if (clock) {
    ctx.beginPath(); ctx.moveTo(x + 2, y + h - 26); ctx.lineTo(x + 15, y + h - 18); ctx.lineTo(x + 2, y + h - 10);
    ctx.strokeStyle = withAlpha(color, 0.9); ctx.lineWidth = 1.8; ctx.stroke();
  }
  T(ctx, label, x + w / 2 + 4, y + h / 2 + 1, { size: Math.min(20, h * 0.34), family: 'display', weight: 600, color: '#f4f8ff', align: 'center', baseline: 'middle' });
  if (sub) T(ctx, sub, x + w / 2, y + h - 10, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(color, 0.9), align: 'center' });
  ctx.restore();
}

// ---------------------------------------------------------------------------
// s1 — Kurulum-Tutma Bütçesi
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kurulum-Tutma Bütçesi', 'Veri, bir kenarda fırlar ve bir sonraki kenarda yakalanır; aradaki her nanosaniye bütçededir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.16, 0.32);
  const tcq = 1.2, tcomb = 6.5, tsu = 0.8, tskew = 0.4, Tper = 10;
  const total = tcq + tcomb + tsu + tskew, slack = Tper - total, fmax = 1000 / total;

  // Üst: veri yolu + zaman bütçesi
  const P = { x: 60, y: 200, w: 1480, h: 236 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'YAZMAÇTAN YAZMACA VERİ YOLU — BÜTÇE PARÇALARI', P.x + 24, P.y + 26, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.25 });
  const ff1x = P.x + 54, ff2x = P.x + 590, fy = P.y + 64, fw = 92, fh = 74;
  ffBox(ctx, ff1x, fy, fw, fh, 'FF', { color: b, q: 1 }); T(ctx, 'fırlatan', ff1x + fw / 2, fy + fh + 18, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  const clx = P.x + 222, cly = fy - 4, clw = 262, clh = fh + 8;
  ctx.save(); D.roundRect(ctx, clx, cly, clw, clh, 24); ctx.fillStyle = 'rgba(143,140,255,0.07)'; ctx.fill(); ctx.setLineDash([6, 6]); ctx.strokeStyle = withAlpha(a, 0.55); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  T(ctx, 'birleşimsel mantık + yönlendirme', clx + clw / 2, cly + 22, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  [0, 1, 2].forEach((i) => {
    const lx = clx + 30 + i * 80, ly = cly + 38;
    D.roundRect(ctx, lx, ly, 52, 28, 6); ctx.fillStyle = withAlpha(b, 0.12 + 0.1 * Math.sin(clock * 3 + i)); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.6); ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, 'LUT', lx + 26, ly + 15, { size: 10, family: 'mono', weight: 600, color: b, align: 'center', baseline: 'middle' });
    if (i < 2) D.arrow(ctx, lx + 54, ly + 14, lx + 78, ly + 14, { color: withAlpha(b, 0.6), lw: 1.8, head: 6 });
  });
  ffBox(ctx, ff2x, fy, fw, fh, 'FF', { color: a, q: 0 }); T(ctx, 'yakalayan', ff2x + fw / 2, fy + fh + 18, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  T(ctx, 'D', ff2x - 14, fy + 30, { size: 12, family: 'mono', weight: 600, color: a, align: 'right' });
  T(ctx, 'Q', ff1x + fw + 12, fy + 28, { size: 12, family: 'mono', weight: 600, color: b });
  const dpts = [[ff1x + fw + 24, fy + 30], [clx, fy + 30], [clx + clw, fy + 30], [ff2x - 24, fy + 30]];
  polyline(ctx, dpts, { color: withAlpha(a, 0.5), lw: 2.4 });
  pulsesAlong(ctx, dpts, clock, { count: 3, speed: 0.25, size: 4.6, color: '#ffffff', tail: 0.08 });
  // parça etiketleri
  T(ctx, 't_cq = 1,2 ns', ff1x + fw + 20, fy - 12, { size: 11.5, family: 'mono', weight: 600, color: b });
  T(ctx, 't_comb = 6,5 ns', clx + clw / 2, fy - 16, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
  T(ctx, 't_setup = 0,8 ns', ff2x - 6, fy - 12, { size: 11.5, family: 'mono', weight: 600, color: C.mint, align: 'right' });
  // saat ağacı ve skew
  const ckY = fy + fh + 42;
  D.line(ctx, ff1x + fw / 2, fy + fh + 8, ff1x + fw / 2, ckY, { color: withAlpha(b, 0.7), lw: 2 });
  D.line(ctx, ff2x + fw / 2, fy + fh + 8, ff2x + fw / 2, ckY, { color: withAlpha(a, 0.7), lw: 2 });
  D.line(ctx, ff1x + fw / 2, ckY, ff2x + fw / 2, ckY, { color: withAlpha(b, 0.55), lw: 2.2 });
  T(ctx, 'ortak saat + skew', (ff1x + ff2x) / 2 + fw / 2, ckY + 2, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  const skX = ff2x + fw / 2 + 26;
  D.arrow(ctx, skX, ckY + 16, skX + 52, ckY + 16, { color: C.amber, lw: 2.2, head: 8 });
  T(ctx, 't_skew = 0,4 ns', skX + 60, ckY + 17, { size: 11, family: 'mono', weight: 600, color: C.amber });

  // Sağ: bütçe çubuğu
  const B = { x: P.x + 806, y: P.y + 44, w: P.w - 840, h: 170 };
  T(ctx, '10 ns’lik saat periyodu nasıl paylaşılıyor?', B.x, B.y + 0, { size: 13, family: 'mono', weight: 600, color: '#f4f8fc' });
  const parts = [['t_cq', tcq, b], ['t_comb', tcomb, a], ['t_su', tsu, C.mint], ['skew', tskew, C.amber], ['slack', slack, 'rgba(255,255,255,0.22)']];
  let px = B.x;
  parts.forEach(([l, v, col], i) => {
    const ww = (v / Tper) * B.w * (0.55 + 0.45 * k2);
    D.roundRect(ctx, px, B.y + 18, Math.max(2, ww - 3), 40, 7);
    ctx.fillStyle = i === 4 ? 'rgba(255,255,255,0.09)' : withAlpha(col, 0.42 + 0.22 * Math.sin(clock * 4 + i)); ctx.fill();
    ctx.strokeStyle = withAlpha(col, 0.9); ctx.lineWidth = 1.4; ctx.stroke();
    if (ww > 46) T(ctx, l, px + ww / 2, B.y + 39, { size: 10.5, family: 'mono', weight: 700, color: i === 4 ? '#e9f8ee' : '#fff', align: 'center', baseline: 'middle' });
    if (i < 2) T(ctx, `${K.fmt(v, 1)} ns`, px + ww / 2, B.y + 78, { size: 11.5, family: 'mono', weight: 600, color: col, align: 'center' });
    px += ww;
  });
  // dar parçalar için açıklama satırı
  T(ctx, 't_su 0,8 · skew 0,4 · slack +1,1 ns', B.x, B.y + 100, { size: 11.2, family: 'mono', weight: 600, color: C.dim });
  T(ctx, `T = 10 ns  ·  gereken = ${K.fmt(total, 1)} ns  ·  Fmax = ${K.fmt(fmax, 1)} MHz`, B.x, B.y + 124, { size: 12.5, family: 'mono', weight: 600, color: C.mint });
  T(ctx, 'T_clk ≥ t_cq + t_comb + t_setup + t_skew', B.x, B.y + 148, { size: 12, family: 'mono', color: C.dim });

  // Alt sol: 12 ns zaman diyagramı
  const Q = { x: 60, y: 452, w: 980, h: 172 };
  panel(ctx, Q.x, Q.y, Q.w, Q.h);
  T(ctx, 'LAUNCH (t=0) → CAPTURE (t=10 ns) — VERİ 7,7 ns’DE HAZIR, 8,8 ns’YE KADAR SÜRE VAR', Q.x + 20, Q.y + 24, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const x0 = Q.x + 104, x1 = Q.x + Q.w - 24, w = x1 - x0, NS = 12;
  const tx = (ns) => x0 + (clamp(ns, 0, NS) / NS) * w;
  for (let ns = 0; ns <= NS; ns += 2) {
    D.line(ctx, tx(ns), Q.y + 40, tx(ns), Q.y + 152, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    T(ctx, `${ns}`, tx(ns), Q.y + Q.h - 9, { size: 10, family: 'mono', color: C.faint, align: 'center' });
  }
  T(ctx, 'ns', x1, Q.y + Q.h - 9, { size: 10, family: 'mono', color: C.faint, align: 'right' });
  // CLK: t=0 yükselen kenar, t=5 düşen, t=10 yükselen
  rowLabel(ctx, 'CLK', x0 - 14, Q.y + 60, { color: b, size: 11 });
  const hi = Q.y + 50, lo = Q.y + 70;
  polyline(ctx, [[tx(0), lo], [tx(0), hi], [tx(5), hi], [tx(5), lo], [tx(10), lo], [tx(10), hi], [tx(12), hi]], { color: b, lw: 2.4, glow: 6 });
  // D: 7,7 ns'de yükselir
  rowLabel(ctx, 'D (varış)', x0 - 14, Q.y + 106, { color: C.amber, size: 11 });
  const dHi = Q.y + 96, dLo = Q.y + 116;
  polyline(ctx, [[tx(0), dLo], [tx(7.7), dLo], [tx(7.7), dHi], [tx(12), dHi]], { color: C.amber, lw: 2.6, glow: 8 });
  D.glowDot(ctx, tx(7.7), dHi, 4.6, C.amber, 12, 1);
  // pencereler
  shadeWindow(ctx, tx(8.8), tx(10), hi - 12, dLo + 14, C.amber, { alpha: 0.14 });
  T(ctx, 't_su + t_skew = 1,2 ns', tx(9.4), hi - 16, { size: 10, family: 'mono', weight: 600, color: C.amber, align: 'center' });
  shadeWindow(ctx, tx(7.7), tx(8.8), dHi - 10, dLo + 8, C.mint, { alpha: 0.22 });
  T(ctx, '+1,1 ns slack', tx(8.25), dLo + 22, { size: 10.5, family: 'mono', weight: 700, color: C.mint, align: 'center' });
  vLine(ctx, tx(7.7), Q.y + 36, Q.y + 140, { color: C.amber, lw: 1.6, dash: [4, 4], label: 'varış 7,7', labelY: Q.y + 42, labelSide: 'right' });
  vLine(ctx, tx(8.8), Q.y + 36, Q.y + 140, { color: C.mint, lw: 1.4, dash: [3, 4], label: 'son güvenli 8,8', labelY: Q.y + 146, labelSide: 'right' });
  vLine(ctx, tx(10), Q.y + 36, Q.y + 140, { color: '#ffffff', lw: 1.6, dash: [5, 4], label: 'capture 10,0', labelY: Q.y + 58, labelSide: 'right' });
  T(ctx, 'launch 0', tx(0) + 5, Q.y + 42, { size: 10.5, family: 'mono', weight: 600, color: b });
  void k1;

  // Alt sağ: formül kartı
  const F = { x: 1060, y: 452, w: 480, h: 172 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: D.mix('#0a1122', a, 0.08), stroke: withAlpha(a, 0.34) });
  T(ctx, 'KURULUM EŞİTSİZLİĞİ', F.x + 22, F.y + 28, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  T(ctx, 'T_clk ≥ t_cq + t_comb + t_setup + t_skew', F.x + 22, F.y + 62, { size: 16.5, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, '10 ≥ 1,2 + 6,5 + 0,8 + 0,4 = 8,9 ns  ✓', F.x + 22, F.y + 94, { size: 14, family: 'mono', weight: 600, color: C.mint });
  T(ctx, 'slack = 10 − 8,9 = +1,1 ns', F.x + 22, F.y + 122, { size: 13, family: 'mono', color: C.dim });
  T(ctx, 'Fmax = 1 / 8,9 ns = 112,4 MHz', F.x + 22, F.y + 148, { size: 13, family: 'mono', color: C.dim });
  void k2;

  // Alt kartlar
  const cards = [
    ['KURULUM BÜTÇESİ', '8,9 ns / 10 ns', 't_cq + t_comb + t_setup + t_skew ≤ T_clk', a, ep(u, 0.28, 0.44)],
    ['ARTI ZAMAN (SLACK)', '+1,1 ns', 'Pozitif slack zamanlamanın sağlandığını gösterir', C.mint, ep(u, 0.4, 0.56)],
    ['ULAŞILABİLİR SAAT', '112,4 MHz', 'Fmax = 1 / T_min; kristal değil kritik yol belirler', b, ep(u, 0.52, 0.68)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — Kritik Yol ve Saat Kayması
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kritik Yol ve Saat Kayması', 'En yavaş yol Fmax’i belirler; kayma kurulumu ya da tutmayı bozabilir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  // Canlı skew: 0 → +0.6 → -0.3 ns döngüsü
  const skCycle = mod(clock * 0.16, 1);
  const skew = skCycle < 0.45 ? (skCycle / 0.45) * 0.6 : skCycle < 0.7 ? lerp(0.6, -0.3, (skCycle - 0.45) / 0.25) : -0.3;
  const tcq = 1.2, tcomb = 3.4, tsu = 0.8, Tper = 10;
  const slackSetup = Tper - (tcq + tcomb + tsu + skew);
  // kısa yol (hold): t_cq,min 0.6 + t_comb,min 0.2 ; t_hold 0.5
  const shortArr = 0.8, holdReq = 0.5 + skew;
  const slackHold = shortArr - holdReq;

  // Sol: ayar diyagramı (kayma okı)
  const P = { x: 60, y: 200, w: 760, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'KRİTİK YOL VE SAAT KAYMASI', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // İki FF arası uzun yol
  const fx1 = P.x + 56, fx2 = P.x + 566, fy = P.y + 94, fw = 92, fh = 72;
  ffBox(ctx, fx1, fy, fw, fh, 'FF1', { color: b }); ffBox(ctx, fx2, fy, fw, fh, 'FF2', { color: a });
  D.roundRect(ctx, fx1 + fw + 44, fy - 4, 292, fh + 8, 22); ctx.fillStyle = withAlpha(a, 0.07); ctx.fill(); ctx.setLineDash([6, 6]); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
  T(ctx, 'kritik yol: t_comb = 3,4 ns', fx1 + fw + 190, fy + 38, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'center' });
  const pathPts = [[fx1 + fw, fy + 34], [fx1 + fw + 44, fy + 34], [fx2, fy + 34]];
  polyline(ctx, pathPts, { color: withAlpha(a, 0.5), lw: 2.4 });
  pulsesAlong(ctx, pathPts, clock, { count: 3, speed: 0.34, size: 4.4, color: '#fff', tail: 0.07 });
  // saat hatları: launch ve capture, kayma kadar kaymış
  const ckY = fy + fh + 42;
  D.line(ctx, fx1 + fw / 2, fy + fh, fx1 + fw / 2, ckY, { color: b, lw: 2 });
  D.line(ctx, fx2 + fw / 2, fy + fh, fx2 + fw / 2, ckY, { color: a, lw: 2 });
  // skew görseli: iki dikey kenar
  const skPx = clamp(skew * 110, -60, 70);
  D.line(ctx, P.x + 84, ckY, fx1 + fw / 2, ckY, { color: withAlpha(b, 0.7), lw: 2 });
  D.line(ctx, fx2 + fw / 2, ckY, P.x + P.w - 70, ckY, { color: withAlpha(a, 0.7), lw: 2 });
  D.glowDot(ctx, fx1 + fw / 2, ckY, 4.5, b, 10, 1);
  D.glowDot(ctx, fx2 + fw / 2, ckY, 4.5, a, 10, 1);
  // skew ölçer
  const gx0 = P.x + 150, gx1 = P.x + P.w - 96, gy = P.y + 270;
  T(ctx, 'Saat kayması (skew)', P.x + 24, gy - 44, { size: 12, family: 'mono', weight: 600, color: C.dim });
  D.line(ctx, gx0, gy, gx1, gy, { color: 'rgba(255,255,255,0.16)', lw: 3 });
  T(ctx, '0', (gx0 + gx1) / 2, gy + 26, { size: 11, family: 'mono', color: C.faint, align: 'center' });
  T(ctx, '−', gx0 + 4, gy + 26, { size: 12, family: 'mono', color: C.faint });
  T(ctx, '+', gx1 - 4, gy + 26, { size: 12, family: 'mono', color: C.faint, align: 'right' });
  T(ctx, 'hedef saat geç → kurulum zorlaşır', gx1 + 4, gy - 14, { size: 10.5, family: 'mono', color: C.amber, align: 'right' });
  T(ctx, 'hedef saat erken → tutma zorlaşır', gx0 - 4, gy - 14, { size: 10.5, family: 'mono', color: C.amber });
  const kx = clamp((gx0 + gx1) / 2 + skew * 120, gx0, gx1);
  D.line(ctx, kx, gy - 16, kx, gy + 16, { color: '#fff', lw: 2.6 });
  D.glowDot(ctx, kx, gy, 6, C.amber, 14, 1);
  T(ctx, `${skew >= 0 ? '+' : '−'}${K.fmt(Math.abs(skew), 2)} ns`, kx, gy - 28, { size: 14, family: 'mono', weight: 600, color: C.amber, align: 'center' });

  // Slack metrikleri
  const met = (x, y, label, val, ok, colOn) => {
    D.roundRect(ctx, x, y, 340, 54, 11); ctx.fillStyle = withAlpha(ok ? C.mint : C.red, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(ok ? C.mint : C.red, 0.45); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, label, x + 14, y + 22, { size: 11.5, family: 'mono', weight: 600, color: C.dim });
    T(ctx, `${val >= 0 ? '+' : '−'}${K.fmt(Math.abs(val), 2)} ns`, x + 326, y + 34, { size: 19, family: 'mono', weight: 600, color: ok ? C.mint : C.red, align: 'right' });
    T(ctx, ok ? '✓ güvenli' : '✗ ihlal', x + 14, y + 42, { size: 10.5, family: 'mono', weight: 600, color: ok ? C.mint : C.red });
  };
  met(P.x + 24, P.y + 326, 'Kurulum slack (setup)', slackSetup, slackSetup >= 0);
  met(P.x + 396, P.y + 326, 'Tutma slack (hold, kısa yol)', slackHold, slackHold >= 0);

  // Sağ üst: hold zaman diyagramı (kısa yol)
  const R = { x: 844, y: 200, w: 696, h: 250 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'TUTMA DENETİMİ — KISA YOL AYNI KENARDA YAKALANIR', R.x + 22, R.y + 28, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const x0 = R.x + 110, x1 = R.x + R.w - 22, w = x1 - x0;
  // 1 periyotluk pencere: 0..10 ns
  const tx = (ns) => x0 + (clamp(ns, 0, 10) / 10) * w;
  rowLabel(ctx, 'CLK', x0 - 12, R.y + 66, { color: b, size: 12 });
  clockWave(ctx, x0, R.y + 66, w, 20, 1, { phase: 0.3, color: b, lw: 2.4, glow: 6 });
  rowLabel(ctx, 'hedef CLK', x0 - 12, R.y + 104, { color: a, size: 11.5 });
  clockWave(ctx, x0, R.y + 104, w, 20, 1, { phase: 0.3 + skew / 10, color: a, lw: 2.4, glow: 6 });
  // D (kısa yol) darbe: kenardan 0.8 ns sonra 0→1; hold penceresi: edge..edge+0.5+skew
  const edge = 3.0;
  rowLabel(ctx, 'Q (kısa yol)', x0 - 12, R.y + 162, { color: C.amber, size: 11.5 });
  bitWave(ctx, x0, R.y + 162, w, 22, [{ from: 0, to: (edge + shortArr) / 10, v: 0 }, { from: (edge + shortArr) / 10, to: 1, v: 1 }], 1, { color: C.amber, lw: 2.6, glow: 8 });
  // hedef kenar ve tutma penceresi
  const eX = tx(edge + skew), hReq = 0.5 + Math.max(0, skew);
  shadeWindow(ctx, eX, tx(edge + skew + hReq), R.y + 88, R.y + 186, slackHold >= 0 ? C.mint : C.red, { alpha: slackHold >= 0 ? 0.14 : 0.24, label: 'tutma penceresi', labelY: R.y + 84, labelSize: 10.5 });
  vLine(ctx, eX, R.y + 46, R.y + 188, { color: a, lw: 1.6, dash: [4, 4] });
  const arrX = tx(edge + skew + shortArr);
  D.glowDot(ctx, arrX, R.y + 162, 4.5, slackHold >= 0 ? C.mint : C.red, 12, 1);
  T(ctx, `varış ${K.fmt(shortArr, 1)} ns`, x0 + 4, R.y + 208, { size: 11, family: 'mono', weight: 600, color: C.amber });
  T(ctx, `gereken ${K.fmt(holdReq, 2)} ns`, x1, R.y + 208, { size: 11, family: 'mono', weight: 600, color: slackHold >= 0 ? C.mint : C.red, align: 'right' });
  T(ctx, 't_hold + skew ≤ t_cq,min + t_comb,min', R.x + 22, R.y + 234, { size: 12, family: 'mono', color: C.dim });
  T(ctx, 'bu denetim saat periyodundan bağımsızdır', R.x + R.w - 22, R.y + 234, { size: 11, family: 'mono', color: C.faint, align: 'right' });

  // Sağ alt: Fmax ve özet
  const R2 = { x: 844, y: 466, w: 696, h: 158 };
  panel(ctx, R2.x, R2.y, R2.w, R2.h);
  T(ctx, 'KRİTİK YOL ÖZETİ', R2.x + 22, R2.y + 28, { size: 11, family: 'mono', weight: 600, color: C.mint, ls: 1.1 });
  T(ctx, 'T_min = 1,2 + 3,4 + 0,8 + skew', R2.x + 22, R2.y + 62, { size: 17, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, `T_min = ${K.fmt(5.4 + Math.max(-2, skew), 2)} ns  →  Fmax = ${K.fmt(1000 / (5.4 + skew), 1)} MHz`, R2.x + 22, R2.y + 94, { size: 15, family: 'mono', weight: 600, color: a });
  T(ctx, 'skew büyüdükçe Fmax düşer; negatif skew hold’u bozar', R2.x + 22, R2.y + 126, { size: 11.5, color: C.dim });
  T(ctx, 'Kritik yol = en büyük (t_cq + t_comb + t_setup) toplamı', R2.x + R2.w - 22, R2.y + 146, { size: 11, family: 'mono', color: C.faint, align: 'right' });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['KURULUM KONTROLÜ', 'T ≥ yol + skew', 'Pozitif skew kurulum slack’ini azaltır', a, ep(u, 0.04, 0.16)],
    ['TUTMA KONTROLÜ', 'T’den bağımsız', 'Kısa yol + pozitif skew tutma penceresini ihlal edebilir', C.amber, ep(u, 0.14, 0.3)],
    ['ÇÖZÜM', 'Tampon · denge', 'Hold: yola tampon ekle · Setup: mantığı kısalt / pipeline', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — Metastabilite: İki Dünya Arasında
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Metastabilite: İki Dünya Arasında', 'İhlal edilen yazmaç karar veremez; çıkış üstel bir kuyrukla rastgele çözülür.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.16, 0.32);
  const tr = 35 + 55 * (0.5 + 0.5 * Math.sin(clock * 0.7)); // 35..90 ps canlı

  // Sol: metastabil çıkış dalga formu
  const P = { x: 60, y: 200, w: 900, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'TEHLİKELİ PENCERE VE ÇÖZÜLME (τ = 35 ps)', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const x0 = P.x + 96, x1 = P.x + P.w - 36, w = x1 - x0, yHi = P.y + 112, yLo = P.y + 312, midY = (yHi + yLo) / 2;
  // bantlar
  ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(x0, yHi, w, yLo - yHi);
  D.line(ctx, x0, yHi, x1, yHi, { color: withAlpha(a, 0.4), lw: 1.2, dash: [5, 5] });
  D.line(ctx, x0, yLo, x1, yLo, { color: withAlpha(b, 0.4), lw: 1.2, dash: [5, 5] });
  T(ctx, 'mantıksal 1', x0 - 14, yHi + 2, { size: 11, family: 'mono', weight: 600, color: a, align: 'right' });
  T(ctx, 'mantıksal 0', x0 - 14, yLo + 2, { size: 11, family: 'mono', weight: 600, color: b, align: 'right' });
  T(ctx, 'karar eşiği', x1 - 6, midY - 8, { size: 10.5, family: 'mono', color: C.faint, align: 'right' });
  D.line(ctx, x0, midY, x1, midY, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [3, 4] });
  // zaman ekseni 0..300 ps
  const tx = (ps) => x0 + (ps / 300) * w;
  const ty = (v) => lerp(yLo, yHi, clamp(v, 0, 1));
  // giriş darbesi (D) küçük gösterim
  T(ctx, 'D', x0 - 26, P.y + 72, { size: 12, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  clockWave(ctx, x0, P.y + 72, w, 16, 3, { phase: 0.34, color: b, lw: 2, glow: 4 });
  // yasak pencere (CLK kenarı ±)
  const ePs = 102;
  // Q eğrileri: üç hayalet + bir parlak (yukarı çözülme), bir aşağı
  const t0 = ePs + 4;
  const env = (ps) => expDecay(ps, t0, 46);
  function expDecay(ps, tStart, tau) { return ps < tStart ? 1 : Math.exp(-(ps - tStart) / tau); }
  const trace = (dest, phase, amp) => (ps) => {
    if (ps < t0 - 6) return 0;
    if (ps < t0) return 0.02;
    const e = expDecay(ps, t0, 46);
    const ring = Math.cos((ps - t0) * 0.19 + phase) * e;
    return 0.5 + (dest === 1 ? 0.5 : -0.5) * (1 - e) + ring * amp * 0.42;
  };
  const ghosts = [[1, 0.3, 0.8], [0, 1.4, 0.7], [1, 2.1, 0.55], [0, 0.9, 0.5]];
  // hayalet eğriler (farklı çözülme yönleri ve fazları)
  ghosts.forEach(([dest, ph, amp]) => {
    ctx.save(); ctx.beginPath();
    for (let ps = 0; ps <= 300; ps += 2) {
      const px = tx(ps), py = ty(trace(dest, ph, amp)(ps));
      if (ps === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = withAlpha(dest ? a : b, 0.32); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  });
  for (let ps = 0; ps <= 300; ps += 50) T(ctx, `${ps} ps`, tx(ps), yLo + 22, { size: 10.5, family: 'mono', color: C.faint, align: 'center' });
  shadeWindow(ctx, tx(ePs - 25), tx(ePs + 20), yHi - 28, yLo + 30, C.red, { alpha: 0.13, label: 't_su + t_h', labelY: yHi - 34, labelSize: 10.5 });
  vLine(ctx, tx(ePs), yHi - 28, yLo + 34, { color: C.red, lw: 1.8, dash: [4, 4] });
  // parlak ana eğri: yukarı çözülür (turuncu→yeşil)
  ctx.save(); ctx.beginPath();
  for (let ps = 0; ps <= 300; ps += 2) {
    const px = tx(ps), py = ty(trace(1, 0.7, 1.0)(ps) + Math.sin(ps * 0.7 + clock * 8) * expDecay(ps, t0, 55) * 0.05);
    if (ps === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = C.amber; ctx.lineWidth = 3; ctx.shadowColor = C.amber; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
  T(ctx, 'belirsiz gerilim', tx(t0 + 22), ty(0.5) - 16, { size: 11, family: 'mono', weight: 600, color: C.amber, align: 'center' });
  T(ctx, 'rastgele 0 ya da 1’e çözülür', tx(232), ty(1) + 4, { size: 11.5, family: 'mono', weight: 600, color: a });
  T(ctx, 'τ = 35 ps', x1 - 6, P.y + 58, { size: 12, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  T(ctx, 'Metastabilite dijital bir hata değil, analog bir yarıştır.', P.x + 24, P.y + P.h - 20, { size: 12.5, color: C.dim });

  // Sağ: çözülmeme olasılığı + MTBF
  const R = { x: 984, y: 200, w: 556, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'ÇÖZÜLMEME OLASILIĞI ∝ e^(−t/τ)', R.x + 22, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.15 });
  const gx0 = R.x + 66, gx1 = R.x + R.w - 36, gy0 = R.y + 68, gy1 = R.y + 236, gw = gx1 - gx0, gh = gy1 - gy0;
  D.axes(ctx, gx0, gy0, gw, gh, { gridX: 4, gridY: 3, xLabel: '', yLabel: 'P(çözülmemiş)', labelColor: C.faint });
  T(ctx, 'çözülme süresi t_r (ps)', gx1, gy1 + 40, { size: 10.5, family: 'mono', color: C.faint, align: 'right' });
  [0, 50, 100, 150, 200].forEach((ps, i) => T(ctx, String(ps), gx0 + (ps / 200) * gw, gy1 + 22, { size: 10, family: 'mono', color: C.faint, align: 'center' }));
  D.plot(ctx, (s) => -(Math.exp(-(s * 200) / 35) * 2 - 1), { x: gx0, y: gy0 + gh / 2, w: gw, amp: gh / 2, color: a, lw: 2.8, samples: 160, glow: 10 });
  // çalışma noktası
  const px = gx0 + (clamp(tr, 0, 200) / 200) * gw;
  const pyv = Math.exp(-tr / 35);
  const py = gy1 - pyv * gh;
  D.line(ctx, px, py, px, gy1, { color: withAlpha(C.amber, 0.6), lw: 1.4, dash: [4, 4] });
  D.line(ctx, gx0, py, px, py, { color: withAlpha(C.amber, 0.6), lw: 1.4, dash: [4, 4] });
  D.glowDot(ctx, px, py, 5, C.amber, 12, 1);
  T(ctx, `t_r = ${K.fmt(tr, 0)} ps → P = ${pyv.toExponential(1).replace('e-', '×10^−')}`, px > gx0 + gw / 2 ? px - 10 : px + 10, py - 14, { size: 11, family: 'mono', weight: 600, color: '#fff', align: px > gx0 + gw / 2 ? 'right' : 'left' });
  // MTBF formülü
  D.line(ctx, R.x + 22, R.y + 294, R.x + R.w - 22, R.y + 294, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  T(ctx, 'MTBF = e^(t_r/τ) / (T₀ · f_clk · f_data)', R.x + 22, R.y + 326, { size: 16.5, family: 'mono', weight: 600, color: '#f5f9fe' });
  const mShort = mtbfCalc(tr * 1e-12, 100e6, 1e6);
  const mFull = mtbfCalc((1000 / 100 - 1.2 - 0.8) * 1e-9, 100e6, 1e6);
  T(ctx, 'τ = 35 ps · T₀ = 15 ps · 100 MHz · f_data = 1 MHz', R.x + 22, R.y + 352, { size: 10.6, family: 'mono', color: C.dim });
  T(ctx, `kısa pencere t_r = ${K.fmt(tr, 0)} ps → MTBF ≈ ${K.fmt(mShort * 1000, 1)} ms`, R.x + 22, R.y + 376, { size: 12.2, family: 'mono', weight: 600, color: C.red });
  T(ctx, `tam çevrim t_r = 8,0 ns → ${fmtBig(mFull)}`, R.x + 22, R.y + 400, { size: 12.2, family: 'mono', weight: 600, color: C.mint });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['KARARSIZ DENGE', 'Vout ≈ VDD/2', 'Pencere ihlalinde yazmaç 0 ile 1 arasında asılı kalır', C.red, ep(u, 0.04, 0.16)],
    ['ÇÖZÜLME SABİTİ τ', '35 ps (tipik 28 nm)', 'Olasılık üstel azalır: P(t) = e^(−t/τ)', C.amber, ep(u, 0.14, 0.3)],
    ['MTBF', 'üstel kazanç', 'Çözülme süresine birkaç yüz ps eklemek güvenilirliği katlar', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s4 — İki FF Senkronizasyonu
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('İki FF Senkronizasyonu', 'İlk flop riski üstlenir, ikinci flop bir tam periyot çözülme süresi verir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.16, 0.32);

  // Sol: senkronizatör şeması
  const P = { x: 60, y: 200, w: 960, h: 250 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'ASENKRON SİNYAL → 2-FF SENKRONİZATÖR → TEMİZ ÇIKIŞ', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const fy = P.y + 70, fw = 96, fh = 78;
  // async source
  D.roundRect(ctx, P.x + 24, fy + 8, 116, 62, 12); ctx.fillStyle = 'rgba(251,191,36,0.08)'; ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.5); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'domain A', P.x + 82, fy + 34, { size: 12.5, family: 'mono', weight: 600, color: C.amber, align: 'center' });
  T(ctx, 'serbest sinyal', P.x + 82, fy + 54, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  const f1x = P.x + 220, f2x = P.x + 420, f3x = P.x + 620;
  ffBox(ctx, f1x, fy, fw, fh, 'FF1', { color: C.amber, sub: 'örnekle' });
  ffBox(ctx, f2x, fy, fw, fh, 'FF2', { color: b, sub: 'çöz' });
  ffBox(ctx, f3x, fy, fw, fh, 'FF3?', { color: C.dim, sub: 'opsiyonel', alpha: 0.55 });
  // kablolar
  polyline(ctx, [[P.x + 140, fy + 38], [f1x, fy + 38]], { color: withAlpha(C.amber, 0.7), lw: 2.4 });
  polyline(ctx, [[f1x + fw, fy + 38], [f2x, fy + 38]], { color: withAlpha(C.amber, 0.85), lw: 2.4 });
  pulsesAlong(ctx, [[f1x + fw, fy + 38], [f2x, fy + 38]], clock, { count: 2, speed: 0.55, size: 4, color: C.red, tail: 0.06 });
  polyline(ctx, [[f2x + fw, fy + 38], [f3x, fy + 38]], { color: withAlpha(b, 0.7), lw: 2.4 });
  polyline(ctx, [[f3x + fw, fy + 38], [P.x + P.w - 118, fy + 38]], { color: withAlpha(C.mint, 0.7), lw: 2.4 });
  pulsesAlong(ctx, [[f3x + fw, fy + 38], [P.x + P.w - 118, fy + 38]], clock, { count: 2, speed: 0.55, size: 4, color: C.mint, tail: 0.06 });
  led(ctx, P.x + P.w - 88, fy + 38, 13, true, C.mint, 1);
  T(ctx, 'Q_sync', P.x + P.w - 88, fy + 68, { size: 10.5, family: 'mono', weight: 600, color: C.mint, align: 'center' });
  T(ctx, 'clk A (asenkron)', P.x + 82, fy + 102, { size: 10, family: 'mono', color: C.amber, align: 'center' });
  // saat B
  D.line(ctx, f1x + fw / 2, fy + fh, f1x + fw / 2, fy + fh + 24, { color: b, lw: 2 });
  D.line(ctx, f2x + fw / 2, fy + fh, f2x + fw / 2, fy + fh + 24, { color: b, lw: 2 });
  D.line(ctx, f3x + fw / 2, fy + fh, f3x + fw / 2, fy + fh + 24, { color: withAlpha(b, 0.5), lw: 2 });
  D.line(ctx, f1x + fw / 2, fy + fh + 24, f3x + fw / 2, fy + fh + 24, { color: withAlpha(b, 0.65), lw: 2.2 });
  T(ctx, 'clk B (100 MHz) — aynı saat, aralarında mantık yok', (f1x + f2x) / 2 + fw / 2, fy + fh + 44, { size: 11, family: 'mono', weight: 600, color: b, align: 'center' });
  // uyarı etiketi
  K.pill(ctx, P.x + P.w - 22, P.y + 26, 'metastabil olabilir', C.red, { align: 'right', size: 10.5 });
  tag(ctx, f1x + fw + 42, fy - 6, 't_r ≈ T_clk', { color: C.red, bg: withAlpha(C.red, 0.14), border: withAlpha(C.red, 0.4), size: 10.5, align: 'center', upper: false });

  // Sol alt: dalga formu
  const Q = { x: 60, y: 466, w: 960, h: 158 };
  panel(ctx, Q.x, Q.y, Q.w, Q.h);
  T(ctx, 'KENAR YARIŞI — BİRİNCİ FLOP METASTABİL, İKİNCİSİ TEMİZ ÖRNEKLER', Q.x + 20, Q.y + 24, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const x0 = Q.x + 108, x1 = Q.x + Q.w - 20, w = x1 - x0, NC = 6;
  const ux = (c) => x0 + (c / NC) * w;
  // async veri: 3. kenara yakın yükselir (yarış)
  const rises = [0.55, 2.18, 4.2];
  const asyncSegs = [{ from: 0, to: rises[0], v: 0 }, { from: rises[0], to: rises[1], v: 1 }, { from: rises[1], to: rises[2], v: 0 }, { from: rises[2], to: NC, v: 1 }];
  rowLabel(ctx, 'async D_A', x0 - 14, Q.y + 52, { color: C.amber, size: 11.5 });
  bitWave(ctx, x0, Q.y + 52, w, 16, asyncSegs, NC, { color: C.amber, lw: 2.2, glow: 4 });
  rowLabel(ctx, 'CLK B', x0 - 14, Q.y + 82, { color: b, size: 11.5 });
  clockWave(ctx, x0, Q.y + 82, w, 16, NC, { phase: 0.1, color: b, lw: 2.2, glow: 4 });
  rowLabel(ctx, 'FF1 (örnek)', x0 - 14, Q.y + 112, { color: C.red, size: 11.5 });
  const f1Segs = [{ from: 0, to: 1.08, v: 0 }, { from: 1.08, to: 2.1, v: 1 }, { from: 2.1, to: 3.08, v: 0 }, { from: 3.08, to: 5.1, v: 1 }];
  bitWave(ctx, x0, Q.y + 112, w, 14, f1Segs, NC, { color: C.red, lw: 2, glow: 4 });
  // 2. kenarda (2.1) async 2.42'de yükseldi → setup ihlali; FF1 3.1'de metastabil, 4.1'de FF2 kararlı örnekler
  ctx.fillStyle = withAlpha(C.red, 0.2); ctx.fillRect(ux(2.1), Q.y + 98, ux(3.1) - ux(2.1), 28);
  D.line(ctx, ux(2.1), Q.y + 118, ux(3.1), Q.y + 102, { color: C.red, lw: 1.6, dash: [3, 3] });
  T(ctx, 'metastabil', (ux(2.1) + ux(3.1)) / 2, Q.y + 94, { size: 9.5, family: 'mono', weight: 700, color: C.red, align: 'center' });
  rowLabel(ctx, 'FF2 (çıkış)', x0 - 14, Q.y + 138, { color: C.mint, size: 11.5 });
  bitWave(ctx, x0, Q.y + 136, w, 12, [{ from: 0, to: 2.1, v: 0 }, { from: 2.1, to: 3.1, v: 1 }, { from: 3.1, to: 6, v: 0 }], NC, { color: C.mint, lw: 2.2, glow: 4 });
  vLine(ctx, ux(2.18), Q.y + 36, Q.y + 150, { color: C.red, lw: 1.4, dash: [3, 4] });
  T(ctx, 'D_A kenarı', ux(2.18) + 6, Q.y + 44, { size: 10, family: 'mono', weight: 600, color: C.red });
  T(ctx, 't_r = T_clk − t_su − t_cq', ux(3.5), Q.y + 150, { size: 10.5, family: 'mono', weight: 600, color: C.red, align: 'center' });

  // Sağ: MTBF ve frekans taraması
  const R = { x: 1044, y: 200, w: 496, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'MTBF — 2 FF vs 3 FF (τ=35 ps, T₀=15 ps, f_data=1 MHz)', R.x + 20, R.y + 28, { size: 10.5, family: 'mono', weight: 600, color: C.green || C.mint, ls: 0.7 });
  const fclk = 300e6 + 300e6 * (0.5 + 0.5 * Math.sin(clock * 0.55)); // 300..600 MHz canlı
  const Tclk = 1 / fclk;
  const tr2 = Tclk - 0.2e-9, tr3 = 2 * Tclk - 0.2e-9;
  const m2 = mtbfCalc(tr2, fclk), m3 = mtbfCalc(tr3, fclk);
  T(ctx, `f_clk = ${K.fmt(fclk / 1e6, 0)} MHz  ·  T_clk = ${K.fmt(Tclk * 1e9, 2)} ns`, R.x + 20, R.y + 62, { size: 14, family: 'mono', weight: 600, color: '#f5f9fe' });
  const rows = [
    ['2-FF', `t_r = ${K.fmt(tr2 * 1e9, 2)} ns`, m2, C.amber],
    ['3-FF', `t_r = ${K.fmt(tr3 * 1e9, 2)} ns`, m3, C.mint],
  ];
  rows.forEach(([nm, trs, val, col], i) => {
    const bx = R.x + 22, by = R.y + 88 + i * 122;
    D.roundRect(ctx, bx, by, R.w - 44, 106, 13); ctx.fillStyle = withAlpha(col, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.4); ctx.lineWidth = 1.4; ctx.stroke();
    T(ctx, nm, bx + 16, by + 30, { size: 20, family: 'display', weight: 600, color: col });
    T(ctx, trs, bx + R.w - 60, by + 30, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'right' });
    T(ctx, 'MTBF ≈', bx + 16, by + 60, { size: 11, family: 'mono', weight: 600, color: C.dim });
    T(ctx, fmtMTBF(val), bx + 16, by + 88, { size: 20, family: 'mono', weight: 600, color: '#f5f9fe' });
    // log ölçekli bar (10^0..10^50 s)
    const lf = clamp(Math.log10(val) / 80, 0.02, 1);
    meter(ctx, bx + 16, by + 96, 0, 0, 0, { color: col });
    meter(ctx, bx + 180, by + 82, R.w - 44 - 196, 8, lf, { color: col, bg: 'rgba(255,255,255,0.07)' });
  });
  T(ctx, 'Log ölçek: 10⁰ → 10⁸⁰ s', R.x + 20, R.y + 344, { size: 10.5, family: 'mono', color: C.faint });
  T(ctx, '3. FF, çözülme süresini bir T_clk daha uzatır;', R.x + 20, R.y + 372, { size: 12, color: C.dim });
  T(ctx, 'MTBF e^(T_clk/τ) çarpanıyla patlar.', R.x + 20, R.y + 394, { size: 12, color: C.dim });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['2-FF SENKRONİZATÖR', '1 tam periyot çözülme', 'İlk flop riski alır; ikinci flop temiz değeri örnekler', a, ep(u, 0.04, 0.16)],
    ['3-FF', 'yüksek hızda ek güvenlik', 'Bir T_clk daha kazandırır; MTBF üstel artar', C.mint, ep(u, 0.14, 0.3)],
    ['ALTIN KURAL', 'Aralarında mantık yok', 'Floplar yan yana yerleştirilir; ASYNC_REG / false path', C.amber, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s5 — CDC Desenleri: Handshake ve Async FIFO
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('CDC Desenleri: Handshake ve Async FIFO', 'Çok bitli veri bit bit senkronize edilmez; el sıkışma, Gray kod veya asenkron FIFO kullanılır.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);

  // Sol: 4 fazlı el sıkışma zamanlaması
  const P = { x: 60, y: 200, w: 960, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'DÖRT FAZLI EL SIKIŞMA — HIZLI SAATTEN YAVAŞ SAATE', P.x + 22, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const x0 = P.x + 134, x1 = P.x + P.w - 30, w = x1 - x0, NC = 10;
  const ux = (c) => x0 + (c / NC) * w;
  // zaman çizelgesi
  const segsInfo = [
    { l: 'KAYNAK clk', y: P.y + 68, type: 'clk', color: C.amber, phase: 0.15 },
    { l: 'HEDEF clk', y: P.y + 110, type: 'clk', color: b, phase: 0.35 },
    { l: 'req', y: P.y + 156, type: 'bits', segs: [{ from: 0.6, to: 7.4, v: 1 }], color: a },
    { l: 'ack (senk. sonrası)', y: P.y + 204, type: 'bits', segs: [{ from: 3.2, to: 8.4, v: 1 }], color: C.mint },
    { l: 'VERİ (8 bit)', y: P.y + 254, type: 'bus', segs: [{ from: 0.6, to: 7.4, label: 'veri sabit · D0..D7' }], color: C.amber },
  ];
  for (let i = 0; i <= NC; i++) D.line(ctx, ux(i), P.y + 44, ux(i), P.y + 300, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  segsInfo.forEach((s) => {
    rowLabel(ctx, s.l, x0 - 14, s.y, { color: s.color, size: 11 });
    if (s.type === 'clk') clockWave(ctx, x0, s.y, w, 18, NC, { phase: s.phase, color: s.color, lw: 2, glow: 4 });
    else if (s.type === 'bits') bitWave(ctx, x0, s.y, w, 20, s.segs, NC, { color: s.color, lw: 2.4, glow: 6, fillHi: withAlpha(s.color, 0.08) });
    else busWave(ctx, x0, s.y, w, 26, s.segs, NC, { color: s.color, size: 11 });
  });
  // faz işaretleri
  const phases = [[0.6, 3.2, '1 · istek'], [3.2, 5.4, '2 · alıcı senkronize eder'], [5.4, 7.4, '3 · veri alındı'], [7.4, 8.4, '4 · dönüş']];
  phases.forEach(([f0, f1, l], i) => {
    const xa = ux(f0), xb = ux(f1);
    D.line(ctx, xa, P.y + 300, xb, P.y + 300, { color: withAlpha([C.amber, b, C.mint, a][i], 0.8), lw: 3 });
    T(ctx, l, (xa + xb) / 2, P.y + 318, { size: 10.5, family: 'mono', weight: 600, color: [C.amber, b, C.mint, a][i], align: 'center' });
  });
  // açıklama
  T(ctx, 'req seviyesi, alıcı saatinde iki flop ile senkronize edilir;', P.x + 22, P.y + 362, { size: 12.5, color: C.dim });
  T(ctx, 'veri hattı req boyunca sabit kalır → ack gelince güvenle okunur.', P.x + 22, P.y + 384, { size: 12.5, color: C.dim });
  // akan imleç
  const cur = mod(clock * 0.55, 1) * NC;
  cursorLine(ctx, ux(cur), P.y + 44, P.y + 302, { color: '#fff', alpha: 0.5 });

  // Sağ: Gray kod ve async FIFO
  const R = { x: 1044, y: 200, w: 496, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'GRAY KOD — HER ADIMDA TEK BİT', R.x + 20, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const gCount = Math.floor(clock * 1.1) % 8;
  for (let i = 0; i < 8; i++) {
    const g = i ^ (i >> 1);
    const on = i === gCount;
    const bx = R.x + 22 + (i % 4) * 115, by = R.y + 48 + Math.floor(i / 4) * 48;
    D.roundRect(ctx, bx, by, 106, 38, 8);
    ctx.fillStyle = on ? withAlpha(b, 0.24) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(b, 0.8) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    T(ctx, `${i}: ${i.toString(2).padStart(3, '0')}`, bx + 9, by + 16, { size: 10.5, family: 'mono', weight: 500, color: C.faint });
    T(ctx, `→ ${g.toString(2).padStart(3, '0')}`, bx + 9, by + 31, { size: 12, family: 'mono', weight: 700, color: on ? '#fff' : b });
  }
  T(ctx, 'g = b ⊕ (b ≫ 1)', R.x + 22, R.y + 154, { size: 13, family: 'mono', weight: 600, color: b });
  T(ctx, '3 bit: 000 → 001 → 011 → 010 → 110 → 111 → 101 → 100', R.x + 22, R.y + 176, { size: 10.2, family: 'mono', color: C.dim });

  // Async FIFO blok diyagramı
  D.line(ctx, R.x + 20, R.y + 196, R.x + R.w - 20, R.y + 196, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  T(ctx, 'ASENKRON FIFO — İKİ SAAT ALANI, ORTAK RAM', R.x + 20, R.y + 222, { size: 11, family: 'mono', weight: 600, color: C.mint, ls: 1.05 });
  const bx = R.x + 196, by = R.y + 244, bw = 104, bh = 96;
  D.roundRect(ctx, bx, by, bw, bh, 12); ctx.fillStyle = D.mix('#0a1222', C.mint, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(C.mint, 0.65); ctx.lineWidth = 1.6; ctx.stroke();
  T(ctx, 'DUAL-PORT', bx + bw / 2, by + 36, { size: 12.5, family: 'mono', weight: 700, color: C.mint, align: 'center' });
  T(ctx, 'BRAM', bx + bw / 2, by + 58, { size: 16, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, 'veri', bx + bw / 2, by + 80, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  // yazma tarafı
  D.roundRect(ctx, R.x + 20, by + 4, 146, 88, 11); ctx.fillStyle = 'rgba(251,191,36,0.07)'; ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.5); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'YAZMA (clk A)', R.x + 30, by + 26, { size: 11.5, family: 'mono', weight: 600, color: C.amber });
  T(ctx, 'wptr (Gray)', R.x + 30, by + 48, { size: 11.5, family: 'mono', color: C.dim });
  T(ctx, 'full ← 2FF senk.', R.x + 30, by + 70, { size: 11, family: 'mono', color: C.dim });
  // okuma tarafı
  D.roundRect(ctx, R.x + R.w - 166, by + 4, 146, 88, 11); ctx.fillStyle = 'rgba(90,215,232,0.07)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'OKUMA (clk B)', R.x + R.w - 156, by + 26, { size: 11.5, family: 'mono', weight: 600, color: b });
  T(ctx, 'rptr (Gray)', R.x + R.w - 156, by + 48, { size: 11.5, family: 'mono', color: C.dim });
  T(ctx, 'empty ← 2FF senk.', R.x + R.w - 156, by + 70, { size: 11, family: 'mono', color: C.dim });
  // bağlantılar
  D.arrow(ctx, R.x + 168, by + 34, bx, by + 34, { color: C.amber, lw: 2.2, head: 8 });
  D.arrow(ctx, R.x + 168, by + 62, bx, by + 62, { color: C.amber, lw: 2.2, head: 8 });
  D.arrow(ctx, bx + bw, by + 34, R.x + R.w - 168, by + 34, { color: b, lw: 2.2, head: 8 });
  D.arrow(ctx, bx + bw, by + 62, R.x + R.w - 168, by + 62, { color: b, lw: 2.2, head: 8 });
  T(ctx, 'wdata', R.x + 178, by + 24, { size: 9.5, family: 'mono', color: C.amber, align: 'center' });
  T(ctx, 'wptr', R.x + 178, by + 82, { size: 9.5, family: 'mono', color: C.amber, align: 'center' });
  T(ctx, 'rdata', R.x + R.w - 178, by + 24, { size: 9.5, family: 'mono', color: b, align: 'center' });
  T(ctx, 'rptr', R.x + R.w - 178, by + 82, { size: 9.5, family: 'mono', color: b, align: 'center' });
  // alt açıklama
  D.line(ctx, R.x + 20, R.y + 354, R.x + R.w - 20, R.y + 354, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  T(ctx, 'Yazma ve okuma işaretçileri Gray kodlu olarak karşı saat alanına geçer.', R.x + 20, R.y + 378, { size: 11.5, color: C.dim });
  T(ctx, 'Tutarlılık: tek bit değişir → 2-FF senkronizatör güvenli örnekler.', R.x + 20, R.y + 398, { size: 11.5, color: C.dim });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['HANDSHAKE', '4 fazlı · yavaş ama güvenli', 'req/ack 2-FF ile senkronlanır; veri sabit kalır', a, ep(u, 0.04, 0.16)],
    ['GRAY KOD', 'Tek bit değişir', 'Çok bitli işaretçi için tutarsız ara değer oluşmaz', b, ep(u, 0.14, 0.3)],
    ['ASYNC FIFO', 'Yüksek hızlı sürekli akış', 'Çift kapılı RAM + Gray işaretçi + 2-FF senkronizatör', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh04(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else if (s === 3) scene4(E); else scene5(E);
}
