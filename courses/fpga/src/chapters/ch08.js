// Bölüm 08 — Pipeline ve Performans (4 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, polyline, pulsesAlong, clockWave, bitWave, busWave, rowLabel, meter, led, statCard, pill, shadeWindow } = K;

// ---------------------------------------------------------------------------
// s1 — Kritik Yol: Saatin Hızını Belirleyen
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kritik Yol: Saatin Hızını Belirleyen', 'En yavaş yazmaçtan yazmaca yol, saatin periyodunu ve Fmax’i belirler.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  const tcq = 1.2, tcomb = 3.4, tsu = 0.8, tskew = 0.4, Tmin = tcq + tcomb + tsu + tskew, Tt = 10;
  const fmax = 1000 / Tmin;

  // Üst: veri yolu
  const P = { x: 60, y: 200, w: 1480, h: 232 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'KRİTİK YOL — t_cq + t_comb + t_setup + t_skew', P.x + 24, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const fy = P.y + 96, fw = 86, fh = 66;
  // FF1
  const x1 = P.x + 54;
  D.roundRect(ctx, x1, fy, fw, fh, 10); ctx.fillStyle = withAlpha(b, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.75); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'FF1', x1 + fw / 2, fy + 34, { size: 18, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, 'launch', x1 + fw / 2, fy + 54, { size: 9.8, family: 'mono', weight: 600, color: b, align: 'center' });
  // LUT zinciri
  const lx0 = P.x + 214, lutN = 4, lwL = 96, gapL = 42;
  const route = [[x1 + fw, fy + 33]];
  for (let i = 0; i < lutN; i++) {
    const x = lx0 + i * (lwL + gapL), y = fy + 12;
    const act = 0.5 + 0.5 * Math.sin(clock * 2.6 - i * 1.1);
    D.roundRect(ctx, x, y, lwL, fh - 24, 9); ctx.fillStyle = D.mix('#0a1222', a, 0.12 + 0.12 * act); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.65); ctx.lineWidth = 1.5; ctx.stroke();
    T(ctx, `LUT${i}`, x + lwL / 2, y + 23, { size: 13, family: 'mono', weight: 700, color: '#f4f8ff', align: 'center' });
    T(ctx, '0,15 ns', x + lwL / 2, y + 40, { size: 9.5, family: 'mono', color: C.dim, align: 'center' });
    route.push([x, fy + 33], [x + lwL, fy + 33]);
  }
  // FF2
  const x2 = P.x + 214 + lutN * (lwL + gapL) + 34;
  route.push([x2, fy + 33]);
  D.roundRect(ctx, x2, fy, fw, fh, 10); ctx.fillStyle = withAlpha(a, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'FF2', x2 + fw / 2, fy + 34, { size: 18, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, 'capture', x2 + fw / 2, fy + 54, { size: 9.8, family: 'mono', weight: 600, color: a, align: 'center' });
  polyline(ctx, route, { color: withAlpha(a, 0.42), lw: 2.4 });
  pulsesAlong(ctx, route, clock, { count: 3, speed: 0.34, size: 4.4, color: '#ffffff', tail: 0.05 });
  // etiketler
  T(ctx, 't_cq = 1,2 ns', x1 + fw + 6, fy - 14, { size: 11, family: 'mono', weight: 600, color: b });
  T(ctx, 't_comb = yönlendirme + 4 LUT = 3,4 ns', lx0 + 190, fy - 16, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  T(ctx, 't_setup = 0,8 ns', x2 - 44, fy - 14, { size: 11, family: 'mono', weight: 600, color: C.mint });
  T(ctx, '+ skew 0,4 ns', x2 + fw / 2, fy + fh + 22, { size: 11, family: 'mono', weight: 600, color: C.amber, align: 'center' });
  // sağ: bütçe ve hedef
  const bx = P.x + 960, bw = 490;
  T(ctx, 'T_min = 1,2 + 3,4 + 0,8 + 0,4 = 5,8 ns', bx, P.y + 78, { size: 14, family: 'mono', weight: 600, color: '#f5f9fe' });
  // stacked bar: T_min vs 10 ns period
  const parts = [['t_cq', tcq, b], ['t_comb', tcomb, a], ['t_su', tsu, C.mint], ['skew', tskew, C.amber]];
  let px = bx;
  parts.forEach(([l, v, col], i) => {
    const ww = (v / Tt) * bw * (0.6 + 0.4 * k2);
    D.roundRect(ctx, px, P.y + 94, Math.max(3, ww - 3), 32, 6); ctx.fillStyle = withAlpha(col, 0.4 + 0.2 * Math.sin(clock * 3 + i)); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.stroke();
    if (ww > 58) T(ctx, l, px + ww / 2, P.y + 114, { size: 10, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    px += ww;
  });
  const slackW = ((Tt - Tmin) / Tt) * bw * (0.6 + 0.4 * k2);
  D.roundRect(ctx, bx + ((Tmin / Tt) * bw), P.y + 94, Math.max(4, slackW - 3), 32, 6); ctx.fillStyle = 'rgba(110,231,168,0.16)'; ctx.fill(); ctx.setLineDash([4, 4]); ctx.strokeStyle = withAlpha(C.mint, 0.8); ctx.lineWidth = 1.4; ctx.stroke(); ctx.setLineDash([]);
  T(ctx, 'slack +4,2 ns', bx + ((Tmin / Tt) * bw) + slackW / 2, P.y + 114, { size: 11.5, family: 'mono', weight: 700, color: C.mint, align: 'center', baseline: 'middle' });
  T(ctx, '100 MHz periyodu = 10 ns', bx + bw, P.y + 148, { size: 11, family: 'mono', color: C.dim, align: 'right' });
  T(ctx, `Fmax = 1 / 5,8 ns = ${K.fmt(fmax, 1)} MHz`, bx, P.y + 180, { size: 17, family: 'mono', weight: 600, color: C.mint });
  T(ctx, 'hedef 250 MHz (4,0 ns) → kurulum ihlali', bx, P.y + 206, { size: 11.5, family: 'mono', weight: 600, color: C.red });

  // Alt sol: periyot karşılaştırma zaman diyagramı
  const Q = { x: 60, y: 448, w: 980, h: 176 };
  panel(ctx, Q.x, Q.y, Q.w, Q.h);
  T(ctx, '100 MHz’de varış 5,8 ns’de tamamlanır; 250 MHz’de (4 ns) yetişmez', Q.x + 20, Q.y + 26, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const x0 = Q.x + 120, qx1 = Q.x + Q.w - 24, w = qx1 - x0;
  const tx = (ns) => x0 + (clamp(ns, 0, 10) / 10) * w;
  // 100 MHz saat: 1 periyot 0..10
  rowLabel(ctx, 'CLK 100 MHz', x0 - 14, Q.y + 64, { color: b, size: 11 });
  clockWave(ctx, x0, Q.y + 64, w, 18, 1, { phase: 0.0, color: b, lw: 2.2, glow: 5 });
  // varış oku
  const arrX = tx(Tmin);
  D.line(ctx, arrX, Q.y + 46, arrX, Q.y + 148, { color: C.mint, lw: 2, dash: [5, 4] });
  T(ctx, `varış ${K.fmt(Tmin, 1)} ns`, arrX - 8, Q.y + 102, { size: 11.5, family: 'mono', weight: 600, color: C.mint, align: 'right' });
  // 250 MHz periyodu (4 ns) kırmızı bölge
  shadeWindow(ctx, x0, tx(4), Q.y + 92, Q.y + 128, C.red, { alpha: 0.16 });
  T(ctx, '250 MHz: 4,0 ns', x0 + 6, Q.y + 146, { size: 11, family: 'mono', weight: 600, color: C.red });
  D.arrow(ctx, tx(10), Q.y + 64, tx(10), Q.y + 64, { color: b, lw: 1 });
  T(ctx, 'T = 10 ns', tx(10) - 4, Q.y + 88, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // slack bölgesi 5.8..10
  shadeWindow(ctx, arrX, tx(10), Q.y + 112, Q.y + 126, C.mint, { alpha: 0.2, label: 'slack +4,2 ns', labelY: Q.y + 112, labelSize: 10.5 });
  void k1;

  // Alt sağ: formül
  const F = { x: 1060, y: 448, w: 480, h: 176 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: D.mix('#0a1122', a, 0.08), stroke: withAlpha(a, 0.34) });
  T(ctx, 'KRİTİK YOL DENKLEMİ', F.x + 22, F.y + 28, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  T(ctx, 'T_min = t_cq + t_comb + t_setup + t_skew', F.x + 22, F.y + 62, { size: 15.5, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, 'Fmax = 1 / T_min', F.x + 22, F.y + 94, { size: 15.5, family: 'mono', weight: 600, color: C.mint });
  T(ctx, 'Kritik yol = tüm yazmaç çiftleri arasındaki en büyük gecikme', F.x + 22, F.y + 126, { size: 11.5, color: C.dim });
  T(ctx, 'Çözüm: mantığı sadeleştir ya da yolu pipeline ile böl.', F.x + 22, F.y + 150, { size: 11.5, color: C.faint });
  void k2;

  // Alt kartlar
  const cards = [
    ['t_cq + t_comb + t_setup + t_skew', '5,8 ns', 'en yavaş yolun toplam gecikmesi', a, ep(u, 0.04, 0.16)],
    ['100 MHz’de SLACK', '+4,2 ns', '10 ns periyot − 5,8 ns varış; bol zaman payı', C.mint, ep(u, 0.14, 0.3)],
    ['ULAŞILABİLİR Fmax', '172,4 MHz', 'kristal değil kritik yol belirler', b, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — Pipeline: İşi Bölmek
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Pipeline: İşi Bölmek', 'Aşamalar üst üste biner: gecikme aynı kalırken verim aşama sayısına yaklaşır.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  // Sol: uzay-zaman diyagramı
  const P = { x: 60, y: 200, w: 980, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'UZAY-ZAMAN DİYAGRAMI — 5 AŞAMA, 6 KOMUT', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const stages = ['IF', 'ID', 'EX', 'MEM', 'WB'];
  const nInstr = 6, nCyc = 10;
  const gx = P.x + 84, gy = P.y + 66, cw = 176, ch = 34;
  stages.forEach((st, c) => {
    T(ctx, st, gx + c * cw + cw / 2, gy - 14, { size: 12, family: 'mono', weight: 700, color: b, align: 'center' });
    D.line(ctx, gx + c * cw + cw, gy - 32, gx + c * cw + cw, gy + nCyc * ch, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
  const cycleNow = mod(clock * 1.1, nCyc + 2);
  for (let r = 0; r < nCyc; r++) {
    T(ctx, `T${r + 1}`, gx - 18, gy + r * ch + ch / 2 + 1, { size: 10.5, family: 'mono', color: r === Math.floor(cycleNow) ? C.amber : C.faint, align: 'right', baseline: 'middle' });
    D.line(ctx, gx - 6, gy + r * ch + ch, gx + 5 * cw, gy + r * ch + ch, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    if (r === Math.floor(cycleNow)) {
      D.roundRect(ctx, gx - 4, gy + r * ch + 2, 5 * cw + 2, ch - 4, 6); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
    }
    for (let i = 0; i < nInstr; i++) {
      const c = r - i;
      if (c < 0 || c >= 5) continue;
      const done = r < cycleNow;
      const x = gx + c * cw + 6, y = gy + r * ch + 5;
      const hue = [C.amber, a, b, C.mint, C.pink, C.violet][i];
      D.roundRect(ctx, x, y, cw - 12, ch - 10, 7);
      ctx.fillStyle = withAlpha(hue, done ? 0.08 : 0.2 + 0.1 * Math.sin(clock * 4 + i)); ctx.fill();
      ctx.strokeStyle = withAlpha(hue, done ? 0.3 : 0.85); ctx.lineWidth = 1.4; ctx.stroke();
      T(ctx, `I${i + 1}`, x + 16, y + (ch - 10) / 2 + 1, { size: 11.5, family: 'mono', weight: 700, color: done ? C.dim : '#fff', align: 'center', baseline: 'middle' });
      if (!done) {
        const prog = clamp(1 - (cycleNow - Math.floor(cycleNow)), 0.02, 1);
        D.line(ctx, x + 38, y + (ch - 10) / 2, x + 38 + (cw - 74) * (0.3 + 0.6 * (1 - Math.abs(cycleNow - r) / 1.2)), y + (ch - 10) / 2, { color: withAlpha(hue, 0.5), lw: 4 });
      }
    }
  }
  // dolum / kararlı durum işaretleri
  T(ctx, 'T1–T5: dolum (4 çevrim)', gx + 6, gy + nCyc * ch + 14, { size: 10.5, family: 'mono', color: C.amber });
  T(ctx, 'T6’dan sonra her çevrimde 1 komut tamamlanır (kararlı durum)', gx + 5 * cw, gy + nCyc * ch + 14, { size: 10.5, family: 'mono', weight: 600, color: C.mint, align: 'right' });

  // Sağ: formül ve metrikler
  const R = { x: 1068, y: 200, w: 472, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'HIZLANMA VE VERİM', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.15 });
  T(ctx, 'S(n, k) = n·k / (n + k − 1)', R.x + 22, R.y + 66, { size: 18, family: 'mono', weight: 600, color: '#f5f9fe' });
  // örnek hesap: n=10, k=5
  const n = 10, k = 5, S5 = (n * k) / (n + k - 1);
  const tbl = [
    ['n = 10, k = 5', `${S5.toFixed(2)}×`, k, S5 / k],
    ['n = 100, k = 5', `${(500 / 104).toFixed(2)}×`, k, 500 / 104 / k],
    ['n → ∞, k = 5', '5,00×', k, 1],
  ];
  tbl.forEach(([lab, val, ideal, eff], i) => {
    const yy = R.y + 94 + i * 54;
    D.roundRect(ctx, R.x + 22, yy, R.w - 44, 44, 10); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.075)'; ctx.lineWidth = 1; ctx.stroke();
    T(ctx, lab, R.x + 36, yy + 27, { size: 12, family: 'mono', weight: 600, color: C.dim });
    T(ctx, val, R.x + R.w - 36, yy + 27, { size: 15, family: 'mono', weight: 700, color: i === 0 ? C.amber : '#f5f9fe', align: 'right' });
  });
  T(ctx, `10 komutta hızlanma ${S5.toFixed(2)}× (ideal 5×’in %${Math.round(S5 / k * 100)}’i)`, R.x + 22, R.y + 276, { size: 12, family: 'mono', weight: 600, color: a });
  // iki metrik
  const metric = (yy, label, val, frac, col, note) => {
    T(ctx, label, R.x + 22, yy, { size: 11.5, family: 'mono', weight: 600, color: col });
    T(ctx, val, R.x + R.w - 22, yy, { size: 12, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right' });
    meter(ctx, R.x + 22, yy + 10, R.w - 44, 12, frac, { color: col });
    T(ctx, note, R.x + 22, yy + 38, { size: 10.8, color: C.faint });
  };
  metric(R.y + 306, 'VERİM (throughput)', '1 komut / çevrim', 0.95, C.mint, 'kararlı durumda her çevrim bir komut emekli olur');
  metric(R.y + 366, 'GECİKME (tek komut)', '5 çevrim', 0.55, C.amber, 'tek komut yine 5 aşamadan geçer');
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['PIPELINE', 'aşamalar üst üste', 'Her aşama bir çevrim; komutlar aynı anda farklı aşamalarda', a, ep(u, 0.04, 0.16)],
    ['DOLUM', 'k − 1 çevrim', 'İlk komut çıkmadan hat dolar; kısa iş yükünde kazanç düşer', C.amber, ep(u, 0.14, 0.3)],
    ['İDEAL HIZLANMA', 'k kat (n → ∞)', 'Bedeli: fazladan yazmaç, gecikme artışı ve tehlike yönetimi', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — Gecikme mi, Verim mi?
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Gecikme mi, Verim mi?', 'Her ek aşama saati kısaltır ama yazmaç gecikmesi ve dengesizlik kazancı doyarır.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);
  const ks = [1, 2, 4, 8, 16];
  const tReg = 0.4, tComb = 8.0;
  const data = ks.map((k) => { const T2 = tComb / k + tReg; return { k, T: T2, F: 1000 / T2, L: k * T2 }; });
  const ki = Math.floor(clock * 0.42) % ks.length;
  const cur = data[ki];

  // Sol: grafik
  const P = { x: 60, y: 200, w: 980, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'AŞAMA SAYISI k → SAAT PERİYODU, Fmax VE GECİKME', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const gx0 = P.x + 78, gx1 = P.x + P.w - 92, gy0 = P.y + 82, gy1 = P.y + 340, gw = gx1 - gx0, gh = gy1 - gy0;
  // eksenler
  D.axes(ctx, gx0, gy0, gw, gh, { gridX: 4, gridY: 4, xLabel: 'pipeline aşama sayısı k', yLabel: 'Fmax (MHz)', labelColor: C.faint });
  T(ctx, 'gecikme (ns)', gx1 + 10, gy0 - 6, { size: 11, family: 'mono', color: C.amber });
  // barlar: Fmax
  const barW = 68, gap = (gw - ks.length * barW) / (ks.length + 1);
  data.forEach((d, i) => {
    const bx = gx0 + gap + i * (barW + gap), bh = (d.F / 1200) * gh;
    const on = i === ki;
    D.roundRect(ctx, bx, gy1 - bh, barW, bh, 8);
    ctx.fillStyle = withAlpha(on ? b : a, on ? 0.42 : 0.16 + 0.08 * k2); ctx.fill();
    ctx.strokeStyle = withAlpha(on ? b : a, on ? 0.95 : 0.4); ctx.lineWidth = on ? 2 : 1.2; ctx.stroke();
    T(ctx, `${Math.round(d.F)}`, bx + barW / 2, gy1 - bh - 10, { size: 11.5, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : C.dim, align: 'center' });
    T(ctx, `k=${d.k}`, bx + barW / 2, gy1 + 22, { size: 11.5, family: 'mono', weight: 600, color: on ? b : C.dim, align: 'center' });
    T(ctx, `${K.fmt(d.T, 1)} ns`, bx + barW / 2, gy1 + 40, { size: 10, family: 'mono', color: C.faint, align: 'center' });
  });
  // çizgi: gecikme (ns), sağ eksen 0..15 ns
  const lx = (i) => gx0 + gap + i * (barW + gap) + barW / 2;
  const ly = (v) => gy1 - (v / 15) * gh;
  const lpts = data.map((d, i) => [lx(i), ly(d.L)]);
  polyline(ctx, lpts, { color: C.amber, lw: 2.8, glow: 8 });
  lpts.forEach(([x, y], i) => { D.circle(ctx, x, y, i === ki ? 7 : 4.5, { fill: i === ki ? C.amber : '#0a1220', stroke: C.amber, lw: 2 }); });
  lpts.forEach(([x, y], i) => T(ctx, `${K.fmt(data[i].L, 1)} ns`, x, y - 14, { size: 10.5, family: 'mono', weight: i === ki ? 700 : 500, color: i === ki ? C.amber : C.dim, align: 'center' }));
  // lejant
  D.roundRect(ctx, P.x + 26, P.y + 50, 12, 12, 3); ctx.fillStyle = b; ctx.fill();
  T(ctx, 'Fmax (MHz)', P.x + 46, P.y + 61, { size: 11, family: 'mono', weight: 600, color: b });
  D.line(ctx, P.x + 168, P.y + 56, P.x + 196, P.y + 56, { color: C.amber, lw: 2.8 });
  T(ctx, 'tek iş gecikmesi k·T (ns)', P.x + 204, P.y + 61, { size: 11, family: 'mono', weight: 600, color: C.amber });
  T(ctx, 'T(k) = 8/k + 0,4 ns', P.x + P.w - 24, P.y + 61, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'right' });

  // Sağ: seçili k kartı
  const R = { x: 1068, y: 200, w: 472, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, `SEÇİLİ DERİNLİK: k = ${cur.k}`, R.x + 22, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const rows = [
    ['Saat periyodu T', `${K.fmt(cur.T, 2)} ns`, b, cur.T / 8.4],
    ['Fmax', `${K.fmt(cur.F, 1)} MHz`, a, cur.F / 1200],
    ['Tek iş gecikmesi', `${K.fmt(cur.L, 2)} ns`, C.amber, cur.L / 15],
    ['Gecikme artışı', `${K.fmt((cur.L / 8.4 - 1) * 100, 0)}%`, C.red, clamp((cur.L / 8.4 - 1) / 1.2, 0, 1)],
  ];
  rows.forEach(([l, v, col, frac], i) => {
    const yy = R.y + 62 + i * 70;
    T(ctx, l, R.x + 22, yy + 14, { size: 11.5, family: 'mono', weight: 600, color: C.dim });
    T(ctx, v, R.x + R.w - 22, yy + 16, { size: 20, family: 'mono', weight: 600, color: col, align: 'right' });
    meter(ctx, R.x + 22, yy + 28, R.w - 44, 10, frac, { color: col });
  });
  T(ctx, 'Her iki katı aşama ~1,55× kazandırır;', R.x + 22, R.y + 352, { size: 12, color: C.dim });
  T(ctx, '16 aşamada ideal 16× yerine 9,33× (T: 0,9 ns).', R.x + 22, R.y + 374, { size: 12, family: 'mono', weight: 600, color: C.amber });
  T(ctx, 'Dengesiz aşamalar en yavaş aşamaya takılır.', R.x + 22, R.y + 398, { size: 11.5, color: C.faint });
  void k1;

  // Alt kartlar
  const cards = [
    ['DERİNLEŞTİRME', 'Fmax ↑ · gecikme ↑', '8 ns mantık: k=1 → 119 MHz, k=4 → 417 MHz, k=16 → 1111 MHz', a, ep(u, 0.04, 0.16)],
    ['DOYUM', 'her kat ~1,55×', '0,4 ns yazmaç tabanı ve aşama dengesizliği kazancı sınırlar', C.amber, ep(u, 0.14, 0.3)],
    ['TATLI NOKTA', '4–8 aşama', 'Kontrol karmaşıklığı ve gecikme ile verim arasında denge', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
  void k2;
}

// ---------------------------------------------------------------------------
// s4 — Alan–Frekans Ödünleşimi
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Alan–Frekans Ödünleşimi', 'Paralellik ve pipeline hız kazandırır ama LUT, FF ve güç harcar; dengeyi raporlar söyler.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  const variants = [
    { name: 'A · Kaynak paylaşımı', lut: 1900, ff: 640, dsp: 1, fmax: 92, note: 'tek çarpıcı, zaman paylaşımlı' },
    { name: 'B · Dengeli', lut: 3400, ff: 1250, dsp: 2, fmax: 168, note: '2 paralel birim + 1 pipeline' },
    { name: 'C · Pipeline', lut: 5200, ff: 2400, dsp: 3, fmax: 262, note: '4 aşamalı, 3 DSP' },
    { name: 'D · Tam paralel', lut: 8400, ff: 3600, dsp: 5, fmax: 305, note: 'unroll: 5 DSP, yüksek güç' },
  ];
  const vi = Math.floor(clock * 0.4) % variants.length;
  const v = variants[vi];
  const MAX_LUT = 20800, MAX_FF = 41600, MAX_DSP = 90;

  // Sol: Pareto
  const P = { x: 60, y: 200, w: 920, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'PARETO EĞRİSİ — ALAN (LUT) ↔ Fmax', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const gx0 = P.x + 86, gx1 = P.x + P.w - 44, gy0 = P.y + 76, gy1 = P.y + 340, gw = gx1 - gx0, gh = gy1 - gy0;
  D.axes(ctx, gx0, gy0, gw, gh, { gridX: 4, gridY: 4, xLabel: 'LUT kullanımı', yLabel: 'Fmax (MHz)', labelColor: C.faint });
  const X = (lut) => gx0 + (lut / 10000) * gw, Y = (f) => gy1 - (f / 360) * gh;
  for (let f = 0; f <= 300; f += 100) T(ctx, String(f), gx0 - 10, Y(f) + 4, { size: 10, family: 'mono', color: C.faint, align: 'right' });
  for (let l = 0; l <= 8000; l += 2000) T(ctx, `${l / 1000}K`, X(l), gy1 + 22, { size: 10, family: 'mono', color: C.faint, align: 'center' });
  // eğri
  const curve = variants.map((d) => [X(d.lut), Y(d.fmax)]);
  ctx.save(); ctx.beginPath(); ctx.moveTo(curve[0][0], curve[0][1]);
  for (let i = 1; i < curve.length; i++) { const p = curve[i - 1], q2 = curve[i]; ctx.quadraticCurveTo((p[0] + q2[0]) / 2, p[1], q2[0], q2[1]); }
  ctx.strokeStyle = withAlpha(a, 0.55); ctx.lineWidth = 2.6; ctx.setLineDash([6, 6]); ctx.stroke(); ctx.restore();
  // noktalar
  variants.forEach((d, i) => {
    const x = X(d.lut), y = Y(d.fmax), on = i === vi;
    if (on) {
      D.circle(ctx, x, y, 26 + 4 * Math.sin(clock * 5), { stroke: withAlpha(C.amber, 0.55), lw: 1.6 });
      D.circle(ctx, x, y, 13, { fill: withAlpha(C.amber, 0.3), stroke: C.amber, lw: 2.4 });
      T(ctx, `${d.fmax} MHz`, x + 20, y - 8, { size: 14, family: 'mono', weight: 700, color: '#fff' });
      T(ctx, d.name.split(' · ')[0], x + 20, y + 12, { size: 12, family: 'mono', weight: 600, color: C.amber });
    } else {
      D.circle(ctx, x, y, 8, { fill: '#0b1222', stroke: withAlpha(a, 0.7), lw: 2 });
      T(ctx, d.name.split(' · ')[0], x, y - 16, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    }
  });
  // hedef çizgisi
  D.line(ctx, gx0, Y(150), gx1, Y(150), { color: withAlpha(C.mint, 0.4), lw: 1.4, dash: [4, 5] });
  T(ctx, 'hedef 150 MHz', gx1 - 4, Y(150) - 6, { size: 10.5, family: 'mono', weight: 600, color: C.mint, align: 'right' });
  T(ctx, 'Aynı işlev, farklı mimari: noktalar Pareto sınırını oluşturur.', P.x + 22, P.y + P.h - 18, { size: 11.5, color: C.dim });

  // Sağ: kaynak kullanımı ve direktifler
  const R = { x: 1008, y: 200, w: 532, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, `SEÇİLİ TASARIM: ${v.name.toUpperCase()}`, R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  T(ctx, v.note, R.x + 22, R.y + 54, { size: 12.5, color: C.dim });
  const res = [
    ['LUT', v.lut, MAX_LUT, a, 'adet'], ['FF', v.ff, MAX_FF, b, 'adet'], ['DSP48E1', v.dsp, MAX_DSP, C.mint, 'dilim'],
  ];
  res.forEach(([nm, val, max, col, unit], i) => {
    const yy = R.y + 84 + i * 70;
    T(ctx, nm, R.x + 22, yy + 14, { size: 12, family: 'mono', weight: 600, color: col });
    T(ctx, `${K.fmtInt(val)} ${unit}  ·  %${K.fmt(val / max * 100, 1)}`, R.x + R.w - 22, yy + 14, { size: 12.5, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right' });
    meter(ctx, R.x + 22, yy + 26, R.w - 44, 13, (val / max) * (0.6 + 0.4 * k2), { color: col });
    D.line(ctx, R.x + 22 + (R.w - 44) * 0.8, yy + 23, R.x + 22 + (R.w - 44) * 0.8, yy + 42, { color: 'rgba(255,255,255,0.35)', lw: 1.2, dash: [3, 3] });
  });
  T(ctx, 'kesikli çizgi: %80 pratik rahatlık sınırı', R.x + 22, R.y + 288, { size: 10.5, family: 'mono', color: C.faint });
  // Fmax + güç
  const mf = R.x + 22, my = R.y + 304;
  D.roundRect(ctx, mf, my, 234, 78, 12); ctx.fillStyle = withAlpha(C.amber, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.45); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'Fmax', mf + 16, my + 24, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
  T(ctx, `${v.fmax} MHz`, mf + 16, my + 56, { size: 24, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.roundRect(ctx, mf + 252, my, 234, 78, 12); ctx.fillStyle = withAlpha(C.red, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(C.red, 0.4); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'Tahmini güç', mf + 268, my + 24, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
  T(ctx, `${K.fmt(0.12 + v.lut * 0.000045 + v.ff * 0.00002 + v.dsp * 0.08, 2)} W`, mf + 268, my + 56, { size: 24, family: 'mono', weight: 600, color: '#f5f9fe' });
  // direktifler
  T(ctx, 'Sentez önceliği:', R.x + 22, R.y + 404, { size: 11, family: 'mono', color: C.dim });
  ['Alan', 'Dengeli', 'Hız'].forEach((d, i) => K.pill(ctx, R.x + 128 + i * 76, R.y + 404, d, i === (vi === 0 ? 0 : vi === 3 ? 2 : 1) ? C.amber : C.dim, { align: 'center', solid: i === (vi === 0 ? 0 : vi === 3 ? 2 : 1), size: 10.5 }));
  void k1;

  // Alt kartlar
  const cards = [
    ['PARALELLİK', 'alan ↑ · gecikme ↓', 'Bağımsız işleri kopyalamak verimi artırır, LUT/FF/DSP tüketir', a, ep(u, 0.04, 0.16)],
    ['PIPELINE', 'FF ↑ · Fmax ↑', 'Aşama eklemek saati kısaltır; gecikmeyi ve gücü artırır', b, ep(u, 0.14, 0.3)],
    ['KAYNAK PAYLAŞIMI', 'alan ↓ · gecikme ↑', 'Tek birimi zaman içinde paylaşmak MUX ekler, saati düşürür', C.amber, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v2, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v2, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh08(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else scene4(E);
}
