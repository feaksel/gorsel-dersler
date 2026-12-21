// Bölüm 03 — Yarı İletkenin Doğuşu: Diyot (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';

const { TAU, clamp, lerp, withAlpha, mod, ease, prog } = D;
const { panel, roundRect, text, circle, line, glowDot, arrow, paragraph, tag, photoCard } = D;
const wf = X.wire, flow = X.flow;

function pTitle(ctx, x, y, label, color) {
  text(ctx, label, x + 24, y + 34, { size: 11.5, family: 'mono', weight: 600, color, ls: 1.35 });
}
function diodeAt(ctx, x, y, deg, opts = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(deg);
  X.diode(ctx, 0, 0, opts.len || 78, { color: opts.color || '#dbe7fb', lw: opts.lw || 2.6, lit: opts.lit || 0, alpha: opts.alpha || 1 });
  ctx.restore();
}

// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('PN Eklemi ve Band Diyagramı', 'Doping N ve P bölgeleri doğurur; eklemde 0,7 V’luk bir bariyer yükselir.');

  // Sol: PN eklem
  panel(ctx, 80, 186, 730, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'PN EKLEM — YÜK TAŞIYICILARI', X.COL.i);
  const cx = 445, cy = 470;
  // N bölge (sol), P bölge (sağ)
  roundRect(ctx, 120, 296, 325, 350, 18); ctx.fillStyle = withAlpha(X.COL.blue, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.blue, 0.3); ctx.lineWidth = 1.6; ctx.stroke();
  roundRect(ctx, 445, 296, 325, 350, 18); ctx.fillStyle = withAlpha(X.COL.p, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.p, 0.3); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'N BÖLGESİ', 250, 332, { size: 14, family: 'mono', weight: 700, color: X.COL.blue, align: 'center', ls: 1.2 });
  text(ctx, 'fosfor katkılı · çoğunluk: elektron', 250, 356, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  text(ctx, 'P BÖLGESİ', 610, 332, { size: 14, family: 'mono', weight: 700, color: a, align: 'center', ls: 1.2 });
  text(ctx, 'bor katkılı · çoğunluk: boşluk', 610, 356, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  // tükenim bölgesi
  const depW = 54 + 8 * Math.sin(t * 1.2);
  const dg = ctx.createLinearGradient(cx - depW / 2, 0, cx + depW / 2, 0);
  dg.addColorStop(0, withAlpha(X.COL.blue, 0.16)); dg.addColorStop(0.5, 'rgba(255,255,255,0.07)'); dg.addColorStop(1, withAlpha(a, 0.16));
  ctx.fillStyle = dg; ctx.fillRect(cx - depW / 2, 300, depW, 342);
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.setLineDash([5, 6]); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(cx, 300); ctx.lineTo(cx, 642); ctx.setLineDash([]); ctx.stroke();
  // sabit iyonlar
  for (let i = 0; i < 4; i++) {
    const yy = 390 + i * 58;
    text(ctx, '+', cx - 16, yy + 5, { size: 15, family: 'mono', weight: 700, color: withAlpha(X.COL.blue, 0.75), align: 'center' });
    text(ctx, '−', cx + 16, yy + 5, { size: 17, family: 'mono', weight: 700, color: withAlpha(a, 0.75), align: 'center' });
  }
  // hareketli taşıyıcılar
  for (let i = 0; i < 14; i++) {
    const side = i < 7 ? 1 : 0;
    const ph = mod(t * (0.18 + (i % 3) * 0.05) + i * 0.13, 1);
    if (side) {
      const x = lerp(150, cx - depW / 2 - 16, ph);
      const y = 404 + (i % 5) * 44 + Math.sin(t * 1.6 + i) * 4;
      circle(ctx, x, y, 9, { fill: withAlpha(X.COL.blue, 0.85) });
      text(ctx, '−', x, y + 1, { size: 13, family: 'mono', weight: 700, color: '#06131a', align: 'center', baseline: 'middle' });
    } else {
      const x = lerp(680, cx + depW / 2 + 16, ph);
      const y = 404 + ((i - 7) % 5) * 44 + Math.sin(t * 1.6 + i) * 4;
      circle(ctx, x, y, 9, { stroke: a, lw: 2.4, fill: 'rgba(255,143,107,0.1)' });
      text(ctx, '+', x, y + 1, { size: 11, family: 'mono', weight: 700, color: a, align: 'center', baseline: 'middle' });
    }
  }
  // bariyer etiketi
  D.arrow(ctx, cx - depW / 2 - 74, 682, cx + depW / 2 + 74, 682, { color: b, lw: 2.2, head: 9, double: true, alpha: 0.85 });
  text(ctx, 'tükenim bölgesi · iç bariyer ≈ 0,7 V', cx, 712, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'center' });
  tag(ctx, cx, 274, 'diffüzyon → tükenim', { color: withAlpha('#e9f1fc', 0.8), bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.12)', size: 10.5, weight: 600, align: 'center' });

  // Sağ: band diyagramı
  panel(ctx, 836, 186, 684, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 836, 186, 'ENERJİ BANTLARI', b);
  const bx0 = 890, bx1 = 1460, yc = 390;
  const ecY = (x) => {
    const u = (x - bx0) / (bx1 - bx0);
    const bend = 1 / (1 + Math.exp(-(u - 0.5) * 16)); // P tarafı (sağ) yukarı bükülür
    return 250 - bend * 54;
  };
  const evY = (x) => ecY(x) + 186;
  // iletim ve valans bantları arası bölge
  ctx.save();
  ctx.beginPath(); ctx.moveTo(bx0, ecY(bx0)); for (let x = bx0; x <= bx1; x += 8) ctx.lineTo(x, ecY(x));
  for (let x = bx1; x >= bx0; x -= 8) ctx.lineTo(x, evY(x)); ctx.closePath();
  const bg = ctx.createLinearGradient(0, 220, 0, 560); bg.addColorStop(0, withAlpha(X.COL.blue, 0.07)); bg.addColorStop(1, withAlpha(a, 0.05));
  ctx.fillStyle = bg; ctx.fill();
  ctx.restore();
  // Ec ve Ev eğrileri
  ctx.save(); ctx.strokeStyle = X.COL.blue; ctx.lineWidth = 3.2; ctx.shadowColor = X.COL.blue; ctx.shadowBlur = 12;
  ctx.beginPath(); for (let x = bx0; x <= bx1; x += 8) { if (x === bx0) ctx.moveTo(x, ecY(x)); else ctx.lineTo(x, ecY(x)); } ctx.stroke();
  ctx.strokeStyle = a; ctx.shadowColor = a;
  ctx.beginPath(); for (let x = bx0; x <= bx1; x += 8) { if (x === bx0) ctx.moveTo(x, evY(x)); else ctx.lineTo(x, evY(x)); } ctx.stroke();
  ctx.restore();
  text(ctx, 'E_c (iletim bandı)', bx0 + 6, ecY(bx0) - 12, { size: 12.5, family: 'mono', weight: 600, color: X.COL.blue });
  text(ctx, 'E_v (valans bandı)', bx0 + 6, evY(bx0) + 22, { size: 12.5, family: 'mono', weight: 600, color: a });
  // Eg oku (sol / N tarafı)
  D.arrow(ctx, bx0 + 126, evY(bx0 + 126) - 8, bx0 + 126, ecY(bx0 + 126) + 8, { color: b, lw: 2.2, head: 9, double: true });
  text(ctx, 'E_g ≈ 1,12 eV', bx0 + 140, 416, { size: 13.5, family: 'mono', weight: 700, color: b });
  text(ctx, '(silisyum, 300 K)', bx0 + 140, 436, { size: 11, family: 'mono', color: X.COL.dim });
  // donor / akseptör seviyeleri
  D.line(ctx, bx0 + 20, ecY(bx0 + 20) + 18, bx0 + 160, ecY(bx0 + 20) + 18, { color: withAlpha(X.COL.blue, 0.75), lw: 2, dash: [4, 4] });
  text(ctx, 'donör +0,045 eV', bx0 + 92, ecY(bx0) + 42, { size: 10.5, family: 'mono', color: withAlpha(X.COL.blue, 0.85), align: 'center' });
  D.line(ctx, bx1 - 160, evY(bx1) - 18, bx1 - 20, evY(bx1) - 18, { color: withAlpha(a, 0.75), lw: 2, dash: [4, 4] });
  text(ctx, 'akseptör −0,045 eV', bx1 - 92, evY(bx1) - 30, { size: 10.5, family: 'mono', color: withAlpha(a, 0.85), align: 'center' });
  // elektron-boşluk çifti animasyonu
  for (let i = 0; i < 3; i++) {
    const ph = mod(t * 0.4 + i / 3, 1);
    const ex = lerp(1150 + i * 66, 1150 + i * 66, 0);
    circle(ctx, ex + Math.sin(t * 2 + i) * 8, lerp(evY(1200) - 12, ecY(1200) + 12, ph), 5, { fill: withAlpha(X.COL.blue, Math.sin(Math.PI * ph) * 0.9) });
    circle(ctx, ex + Math.sin(t * 2 + i) * 8, lerp(ecY(1200) + 12, evY(1200) - 12, ph), 5, { stroke: withAlpha(a, Math.sin(Math.PI * ph) * 0.9), lw: 2 });
  }
  text(ctx, 'N (donör)', 990, 600, { size: 12.5, family: 'mono', weight: 600, color: X.COL.blue, align: 'center' });
  text(ctx, 'P (akseptör)', 1340, 600, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.line(ctx, 1164, 250, 1164, 610, { color: 'rgba(255,255,255,0.14)', lw: 1.2, dash: [5, 6] });
  text(ctx, 'eklem', 1178, 620, { size: 11, family: 'mono', color: X.COL.dim });
  // alt not
  roundRect(ctx, 864, 650, 628, 84, 14); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'İleri besleme: bariyer alçalır, akım patlar.', 884, 682, { size: 13, weight: 600, color: 'rgba(232,241,253,0.88)' });
  text(ctx, 'Ters besleme: bariyer yükselir, yalnızca kaçak akım kalır.', 884, 710, { size: 13, weight: 500, color: 'rgba(212,226,244,0.62)' });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Diyodun I-V Eğrisi: Tek Yönlü Kapı', '0,6–0,7 V’a kadar sessizlik; sonra üstel patlama. Ters yönde ise yalnızca kaçak.');

  // Sol panel
  panel(ctx, 80, 186, 580, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'DİYOT — SEMBOL VE TARİH', a);
  const lit = 0.5 + 0.45 * Math.sin(t * 2.0 - 0.4);
  X.diode(ctx, 250, 440, 156, { type: 'diode', color: '#dbe7fb', lit: 0, label: '', value: '' });
  const g = ctx.createRadialGradient(250, 440, 4, 250, 440, 84);
  g.addColorStop(0, withAlpha(b, 0.22 + 0.14 * lit)); g.addColorStop(1, withAlpha(b, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(250, 440, 84, 0, TAU); ctx.fill();
  text(ctx, 'anot', 152, 486, { size: 11.5, family: 'mono', color: X.COL.dim });
  text(ctx, 'katot', 330, 486, { size: 11.5, family: 'mono', color: X.COL.dim });
  flow(ctx, [[110, 440], [328, 440]], t, { count: 5, speed: 105, color: X.COL.i, size: 3.8 });
  photoCard(ctx, 'img/history/fleming-valve.webp', 396, 214, 236, 196, {
    t, accent: b, badge: '1904 · FLEMING VALFİ', caption: 'Foto: Wikimedia Commons · G. F. J. Tyne · PD', alignY: 0.5, kenBurns: 0.04, r: 12,
  });
  text(ctx, 'Shockley denklemi', 112, 560, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  text(ctx, 'I = I_s · (e^(V / nV_T) − 1)', 112, 590, { size: 19, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, 'V_T = kT/q ≈ 25,85 mV (300 K)', 112, 622, { size: 13, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.66)' });
  D.line(ctx, 112, 642, 628, 642, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  const rows = [['İleri düşüş', '0,6 – 0,7 V'], ['Ters kaçak', 'nA mertebesi'], ['Kırılma', 'tasarıma bağlı (V_BR)']];
  rows.forEach(([l, v], i) => {
    text(ctx, l, 112, 676 + i * 26, { size: 12.5, color: 'rgba(212,226,244,0.62)' });
    text(ctx, v, 628, 676 + i * 26, { size: 12.5, family: 'mono', weight: 600, color: i === 0 ? b : i === 2 ? a : X.COL.i, align: 'right' });
  });

  // Sağ: I-V grafiği
  panel(ctx, 688, 186, 832, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 688, 186, 'İLERİ YÖN I-V EĞRİSİ', b);
  const Is = 6e-14, VT = 0.025852;
  const Vf = (I) => VT * Math.log(I / Is + 1);
  const If = (V) => Is * (Math.exp(V / VT) - 1);
  const gx = 760, gy = 258, gw = 700, gh = 384;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'V (volt)', yLabel: 'I (mA)', gridX: 8, gridY: 4,
    xTicks: [0, 0.2, 0.4, 0.6, 0.8].map((v) => ({ p: v / 0.8, l: X.fmtTr(v, 1) })),
    yTicks: [0, 10, 20, 30, 40].map((v) => ({ p: v / 40, l: `${v}` })),
  });
  const px = (V) => gx + (V / 0.8) * gw;
  const py = (mA) => gy + gh - (clamp(mA, 0, 40) / 40) * gh;
  X.plotXY(ctx, gx, gy, gw, gh, (V) => If(V) * 1000, { xMin: 0, xMax: 0.8, yMin: 0, yMax: 40, color: a, lw: 3.4, glow: 14, samples: 400 });
  // dirsek bölgesi vurgusu
  [[0.608, '1 mA'], [0.667, '10 mA'], [0.7, '≈ 35 mA']].forEach(([v, lbl]) => {
    const I = If(v) * 1000;
    D.line(ctx, px(0.5), py(I), px(v), py(I), { color: 'rgba(255,255,255,0.1)', lw: 1, dash: [4, 5] });
    glowDot(ctx, px(v), py(I), 4.5, b, 12, 0.9);
    text(ctx, lbl, px(v) + 8, py(I) - 9, { size: 11, family: 'mono', weight: 600, color: b });
  });
  tag(ctx, px(0.6) - 8, gy + 40, 'dirsek ≈ 0,6–0,7 V', { color: '#0a101c', bg: b, size: 11, weight: 700, padX: 8, padY: 4.5, r: 6, align: 'right' });
  // canlı çalışma noktası
  const Vop = 0.735 * (0.5 + 0.5 * Math.sin(t * 0.62 - 1.1));
  const Iop = If(Vop) * 1000;
  D.line(ctx, px(Vop), gy + gh, px(Vop), py(Iop), { color: withAlpha(X.COL.i, 0.45), lw: 1.2, dash: [4, 5] });
  D.line(ctx, gx, py(Iop), px(Vop), py(Iop), { color: withAlpha(X.COL.i, 0.45), lw: 1.2, dash: [4, 5] });
  glowDot(ctx, px(Vop), py(Iop), 6.5, '#ffffff', 18, 1);
  circle(ctx, px(Vop), py(Iop), 14 + 3 * Math.sin(t * 3), { stroke: withAlpha(a, 0.4), lw: 1.5 });
  // ters yön minyatür çubuk
  roundRect(ctx, 760, 668, 700, 74, 14); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'TERS YÖN', 782, 696, { size: 10.5, family: 'mono', weight: 600, color: X.COL.i, ls: 1.2 });
  text(ctx, '−V: yalnızca nanoamper kaçak; kırılma gerilimine dek blokaj', 782, 722, { size: 12.5, weight: 500, color: 'rgba(214,228,246,0.72)' });
  X.readoutBox(ctx, 1190, 660, 264, 80, 'CANLI ÇALIŞMA NOKTASI', `${X.fmtTr(Vop, 3)} V · ${X.fmtTr(Iop, 2)} mA`, { accent: X.COL.i });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Doğrultma: AC’den DC’ye', '12 V rms → 16,97 V tepe; köprü iki diyot düşüşüyle 15,57 V tepe verir.');

  // Sol: köprü + yük
  panel(ctx, 80, 186, 700, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'KÖPRÜ DOĞRULTUCU + KAPASİTÖR', a);
  const Lp = [348, 404], Tp = [478, 292], Rp = [608, 404], Bp = [478, 516];
  // AC kaynak
  const srcX = 150, srcY = 404, srcR = 28;
  circle(ctx, srcX, srcY, srcR, { fill: 'rgba(9,15,27,0.95)', stroke: b, lw: 2.4 });
  ctx.save(); ctx.beginPath(); ctx.arc(srcX, srcY, srcR - 4, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.2), { x: srcX - srcR, y: srcY, w: srcR * 2, amp: 12, color: b, lw: 2.2, samples: 60 });
  ctx.restore();
  text(ctx, '12 V rms', srcX, srcY - 44, { size: 13, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, '50 Hz', srcX, srcY + 50, { size: 11.5, family: 'mono', color: X.COL.dim, align: 'center' });
  // giriş hatları
  wf(ctx, [[178, 404], [Lp[0], Lp[1]]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[122, 404], [92, 404], [92, 612], [608, 612], [608, 404]], { color: X.COL.wire, lw: 2.6, alpha: 0.7 });
  // köprü kenarları (diyotlar)
  const edges = [
    { a: Lp, b: Tp, ang: Math.atan2(Tp[1] - Lp[1], Tp[0] - Lp[0]), mid: [(Lp[0] + Tp[0]) / 2, (Lp[1] + Tp[1]) / 2] },
    { a: Rp, b: Tp, ang: Math.atan2(Tp[1] - Rp[1], Tp[0] - Rp[0]), mid: [(Rp[0] + Tp[0]) / 2, (Rp[1] + Tp[1]) / 2] },
    { a: Bp, b: Rp, ang: Math.atan2(Rp[1] - Bp[1], Rp[0] - Bp[0]), mid: [(Bp[0] + Rp[0]) / 2, (Bp[1] + Rp[1]) / 2] },
    { a: Bp, b: Lp, ang: Math.atan2(Lp[1] - Bp[1], Lp[0] - Bp[0]), mid: [(Bp[0] + Lp[0]) / 2, (Bp[1] + Lp[1]) / 2] },
  ];
  edges.forEach((e, i) => {
    // tel parçaları diyot ucuna kadar
    const dx = Math.cos(e.ang), dy = Math.sin(e.ang);
    wf(ctx, [e.a, [e.mid[0] - dx * 42, e.mid[1] - dy * 42]], { color: X.COL.wire, lw: 2.6 });
    wf(ctx, [[e.mid[0] + dx * 42, e.mid[1] + dy * 42], e.b], { color: X.COL.wire, lw: 2.6 });
    // diyot yönü: katot çıkışa doğru (T'ye veya B'den...) — görsel amaçlı tümü saat yönünde
    diodeAt(ctx, e.mid[0], e.mid[1], e.ang, { len: 76, color: '#dbe7fb' });
  });
  // top (+) ve bottom (−) çıkışı
  wf(ctx, [Tp, [720, Tp[1]], [720, 300]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [Bp, [478, 556], [720, 556]], { color: X.COL.wire, lw: 2.6 });
  // kondansatör (paralel) x=650, yük x=720
  wf(ctx, [[650, Tp[1]], [650, 330]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[650, 374], [650, 556]], { color: X.COL.wire, lw: 2.6 });
  X.nodeDot(ctx, 650, Tp[1], { r: 4.5 });
  const charge = 0.5 + 0.3 * Math.sin(t * 2.2);
  X.capacitor(ctx, 650, 352, 90, { orient: 'v', color: '#dbe7fb', polarized: true, charge, label: '', value: '' });
  text(ctx, 'C = 1000 µF', 650, 430, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[720, 300], [720, 350]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[720, 450], [720, 556]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 720, 400, 96, { orient: 'v', color: '#dbe7fb', active: 0.55 });
  X.nodeDot(ctx, 720, 300, { r: 4.5 });
  text(ctx, 'RL = 1 kΩ', 720, 478, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  text(ctx, 'Vçıkış', 720, 278, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  // akış animasyonu (çıkış yönüne)
  flow(ctx, [Tp, [650, Tp[1]], [720, Tp[1]], [720, 352]], t, { count: 5, speed: 95, color: X.COL.i, size: 3.6 });
  flow(ctx, [[720, 448], [720, 556], [478, 556], [478, 516]], t, { count: 5, speed: 95, color: X.COL.i, size: 3.6 });
  // oluk (100 Hz) parlaması
  const rip = 0.5 + 0.5 * Math.sin(t * 6.2);
  glowDot(ctx, 720, 300, 4.5, b, 14, 0.4 + 0.6 * rip);
  // okumalar
  X.readoutBox(ctx, 106, 636, 196, 70, 'TEPE GİRİŞİ Vp', '16,97 V', { accent: b });
  X.readoutBox(ctx, 314, 636, 204, 70, 'KÖPRÜ TEPE ÇIKIŞI', '15,57 V', { accent: a });
  text(ctx, '2 diyot × 0,7 V = 1,4 V düşüş', 106, 734, { size: 11.5, family: 'mono', color: X.COL.dim });

  // Sağ: dalga şekilleri
  panel(ctx, 804, 186, 716, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 804, 186, 'GİRİŞ VE ÇIKIŞ DALGASI', X.COL.i);
  // üst grafik: giriş AC
  const gx = 862, gw = 620;
  X.graphFrame(ctx, gx, 262, gw, 120, { gridX: 8, gridY: 2, xLabel: '', yLabel: 'giriş (V)', zeroY: 0.5, yTicks: [{ p: 0.92, l: '+17' }, { p: 0.08, l: '−17' }] });
  X.plotXY(ctx, gx, 262, gw, 120, (u) => Math.sin(TAU * 2 * u - t * 2.2), { xMin: 0, xMax: 1, yMin: -1, yMax: 1, color: b, lw: 2.4, glow: 8 });
  // alt grafik: çıkış (kapasitörlü + ideal doğrultulmuş)
  X.graphFrame(ctx, gx, 440, gw, 150, { gridX: 8, gridY: 3, xLabel: 'zaman (50 Hz periyodu)', yLabel: 'çıkış (V)', yTicks: [{ p: 1, l: '16' }, { p: 0.6, l: '15,5' }, { p: 0.2, l: '15' }] });
  const vTop = 15.57, vDc = 15.493, vRip = 0.1549;
  // ideal köprü (dalgalı) soluk
  X.plotXY(ctx, gx, 440, gw, 150, (u) => Math.abs(Math.sin(TAU * 2 * u - t * 2.2)) * 15.57, { xMin: 0, xMax: 1, yMin: 14.8, yMax: 16.2, color: withAlpha(a, 0.3), lw: 1.8, dash: [5, 5] });
  // kapasitörlü çıkış: testere benzeri deşarj + kısa şarj
  X.plotXY(ctx, gx, 440, gw, 150, (u) => {
    const ph = mod(u * 2 - t / (TAU * 2) * 0 + 0, 1);
    const saw = (xx) => vTop - vRip * xx;
    const loc = mod(u * 4 + t * 0.16, 1);
    // 4 yarım dalga penceresi: 0..1 içinde; yükselen şarj çok kısa → deşarj doğrusu
    return loc < 0.16 ? vTop : vTop - vRip * ((loc - 0.16) / 0.84);
  }, { xMin: 0, xMax: 1, yMin: 14.8, yMax: 16.2, color: X.COL.i, lw: 2.8, glow: 12, samples: 600 });
  // canlı iz
  const s = mod(t * 0.22, 1);
  D.line(ctx, gx + gw * s, 440, gx + gw * s, 590, { color: 'rgba(255,255,255,0.24)', lw: 1.1 });
  glowDot(ctx, gx + gw * s, 262 + 60 + Math.sin(TAU * 2 * s - t * 2.2) * 54, 4.5, b, 12, 0.9);
  glowDot(ctx, gx + gw * s, 440 + 150 - ((vDc - 14.8) / 1.4) * 150, 4.5, X.COL.i, 12, 0.9);
  // okumalar
  X.readoutBox(ctx, 836, 640, 212, 80, 'ORTALAMA ÇIKIŞ Vdc', '15,49 V', { accent: X.COL.i, big: true });
  X.readoutBox(ctx, 1060, 640, 200, 80, 'DALGALANMA Vr (pp)', '0,155 V', { accent: b });
  X.readoutBox(ctx, 1272, 640, 222, 80, 'DALGALANMA FREKANSI', '100 Hz', { accent: a });
  text(ctx, 'Köprü: her iki yarım dalga → 2× frekans, yarı dalgaya göre daha küçük ripple', 836, 746, { size: 11, family: 'mono', color: X.COL.dim });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Zener, LED ve Gerçek Diyotlar', 'Ters kırılma regüle eder, ileri birleşme ışık verir: diyot ailesi iş başında.');

  // Sol: zener regülatör
  panel(ctx, 80, 186, 700, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'ZENER REGÜLATÖRÜ — 5,1 V', b);
  const T = 320, B = 580, L = 150, R = 690;
  // pil sol dikey, Rs üst, zener orta, RL sağ
  wf(ctx, [[L, T], [272, T]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[388, T], [540, T]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[L, 490], [L, B], [500, B]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[540, T], [640, T], [640, 400]], { color: X.COL.wire, lw: 2.8 });
  X.battery(ctx, L, 410, { orient: 'v', value: null, label: null, color: b, size: 0.78 });
  text(ctx, '12 V', L + 34, 400, { size: 14, family: 'mono', weight: 600, color: b });
  X.resistor(ctx, 330, T, 116, { color: '#dbe7fb', active: 0.55 });
  text(ctx, 'Rs = 220 Ω', 330, T - 34, { size: 13.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  // zener (katodu üstte)
  wf(ctx, [[540, T], [540, 420]], { color: X.COL.wire, lw: 2.8 });
  X.diode(ctx, 540, 480, 118, { orient: 'v', flip: true, type: 'zener', color: '#dbe7fb', lit: 0.4 + 0.2 * Math.sin(t * 2) });
  wf(ctx, [[540, 540], [540, B], [500, B]], { color: X.COL.wire, lw: 2.8 });
  text(ctx, 'Dz: 5,1 V', 504, 470, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'right' });
  circle(ctx, 540, T, 6, { fill: '#f4f8ff' }); circle(ctx, 640, T, 6, { fill: '#f4f8ff' });
  // yük
  wf(ctx, [[640, T], [640, 420]], { color: X.COL.wire, lw: 2.8 });
  X.resistor(ctx, 640, 470, 96, { orient: 'v', color: '#dbe7fb', active: 0.3 });
  wf(ctx, [[640, 470], [640, B], [540, B]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[540, B], [540, 548]], { color: X.COL.wire, lw: 2.8 });
  text(ctx, 'RL = 1 kΩ', 668, 470, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc' });
  // akışlar: toplam 31,4 mA, zener 26,3 mA, yük 5,1 mA
  flow(ctx, [[L, 490], [L, T], [540, T]], t, { count: 10, speed: 150, color: X.COL.i, size: 3.8, fadeEnds: false });
  flow(ctx, [[540, 420], [540, 540]], t, { count: 8, speed: 130, color: b, size: 3.6, offset: 0.1 });
  flow(ctx, [[640, T], [640, 420]], t, { count: 3, speed: 48, color: X.COL.p, size: 3.4 });
  flow(ctx, [[640, 520], [640, B], [540, B]], t, { count: 3, speed: 48, color: X.COL.p, size: 3.4 });
  // akım etiketleri
  tag(ctx, 330, T + 38, 'I_Rs = 31,4 mA', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.08), border: withAlpha(X.COL.i, 0.24), size: 11, weight: 600, align: 'center' });
  tag(ctx, 480, 500, 'Iz = 26,3 mA', { color: b, bg: withAlpha(b, 0.08), border: withAlpha(b, 0.24), size: 11, weight: 600, align: 'right' });
  tag(ctx, 668, 530, 'IL = 5,1 mA', { color: X.COL.p, bg: withAlpha(X.COL.p, 0.08), border: withAlpha(X.COL.p, 0.24), size: 11, weight: 600 });
  // okumalar
  X.readoutBox(ctx, 108, 650, 200, 78, 'ÇIKIŞ GERİLİMİ', '5,10 V', { accent: b });
  X.readoutBox(ctx, 320, 650, 204, 78, 'ZENER AKIMI', '26,3 mA', { accent: b });
  X.readoutBox(ctx, 536, 650, 220, 78, 'ZENER GÜCÜ', '134 mW', { accent: a });
  text(ctx, 'I_Rs = (12 − 5,1) / 220 Ω = 31,4 mA', 108, 752, { size: 11, family: 'mono', color: X.COL.dim });

  // Sağ: LED sürücüsü
  panel(ctx, 804, 186, 716, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 804, 186, 'LED SÜRÜCÜ — AKIM SINIRLAMA', a);
  const lT = 360, lB = 548, lL = 870, lR = 1190;
  wf(ctx, [[lL, lT], [1090, lT]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[1196, lT], [lR, lT], [lR, 470]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[lR, 526], [lR, lB], [lL, lB], [lL, 480]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[lL, 430], [lL, lT]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[lL, lB], [1000, lB]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[1060, lB], [lR, lB]], { color: X.COL.wire, lw: 2.8 });
  // 5V pil sol dikey (küçük)
  wf(ctx, [[lL, lB], [lL, 510]], { color: X.COL.wire, lw: 2.8 });
  X.battery(ctx, lL, 455, { orient: 'v', value: null, label: null, color: b, size: 0.56 });
  text(ctx, '5 V', lL + 26, 448, { size: 13, family: 'mono', weight: 600, color: b });
  X.resistor(ctx, 1030, lB, 104, { color: '#dbe7fb', active: 0.5 });
  text(ctx, 'R = 200 Ω', 1030, lB + 38, { size: 13.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  const lgr = 0.62 + 0.3 * Math.sin(t * 2.6);
  X.diode(ctx, lR, 498, 56, { orient: 'v', color: '#dbe7fb', type: 'led', lit: lgr });
  text(ctx, 'Vf = 2,0 V', lR + 34, 486, { size: 12.5, family: 'mono', weight: 600, color: b });
  text(ctx, 'If = 15 mA', lR + 34, 510, { size: 12.5, family: 'mono', weight: 600, color: X.COL.i });
  flow(ctx, [[lL, 430], [lL, lT], [lR, lT], [lR, lB], [lL, lB]], t, { count: 9, speed: 120, color: X.COL.i, size: 3.6 });
  // fotonlar
  for (let i = 0; i < 10; i++) {
    const ph = mod(t * 0.55 + i / 10, 1);
    const ang = -0.9 + (i % 5) * 0.36 + Math.sin(t + i) * 0.1;
    const rr = 34 + ph * 130;
    const fx = lR + Math.cos(ang) * rr + 14, fy = 498 + Math.sin(ang) * rr;
    const al = (1 - ph) * 0.85;
    glowDot(ctx, fx, fy, 3.2, i % 2 ? b : a, 12, al);
    circle(ctx, fx, fy, 6, { stroke: withAlpha(b, al * 0.5), lw: 1.2 });
  }
  // hesaplama kutusu
  roundRect(ctx, 836, 624, 652, 106, 16); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'R = (Vs − Vf) / If = (5 − 2) / 0,015 = 200 Ω', 860, 662, { size: 18, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, 'Direnç gücü: 3 V × 15 mA = 45 mW  →  ¼ W direnç güvenli', 860, 694, { size: 12.5, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.68)' });
  text(ctx, 'Kırmızı ~1,8–2,0 V · mavi ~2,8–3,2 V · Schottky ~0,2–0,3 V · TVS: aşırı gerilim kıskaçı', 860, 716, { size: 11.5, family: 'mono', color: X.COL.dim });
}

export function renderCh03(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
