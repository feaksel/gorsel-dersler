// Bölüm 02 — 1 Boyutlu Hatalar ve Menzil Kapısı (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, drawBell, metricCard } from './helpers.js';

// SAHNE 1 — Radyal Menzil Hatası ve Görüş Hattı (Gerçek Fotoğraf: Deep Space Anten)
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Radyal Menzil Hatası ve Görüş Hattı', 'Gidiş-dönüş süresindeki her 1 ns zamanlama hatası, görüş hattı (LOS) boyunca 15 cm kayma üretir.');

  D.photoCard(ctx, 'img/history/dsn.webp', 80, 182, 310, 310, {
    accent: a, t, alignY: 0.45, badge: 'RADAR / ANTEN', caption: 'Hassas menzil anteni · NASA PD',
  });

  // Sağ: LOS boyunca 1B ileri-geri kayan hayalet hedefler
  D.panel(ctx, 418, 182, 1102, 310, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  D.text(ctx, 'GÖRÜŞ HATTI (LOS) — 1 BOYUTLU RADYAL EKSEN:  R = c · t_r / 2', 450, 220, { size: 12.5, family: 'mono', weight: 600, color: a });

  const x0 = 470, x1 = 1460, cy = 342;
  D.line(ctx, x0, cy, x1, cy, { color: 'rgba(255,255,255,0.22)', lw: 2, dash: [6, 6] });
  D.circle(ctx, x0, cy, 18, { fill: '#0b1829', stroke: a, lw: 2.5 });
  D.text(ctx, 'RADAR', x0, cy + 38, { size: 11.5, family: 'mono', weight: 700, color: a, align: 'center' });

  // Gidip dönen darbe dalgası
  const pPos = reduced ? 0.4 : mod(t * 0.65, 1);
  const pulseX = lerp(x0 + 20, 1155, pPos < 0.5 ? pPos * 2 : (1 - pPos) * 2);
  D.plot(ctx, (uu) => Math.sin(TAU * 4 * uu) * Math.sin(Math.PI * uu), {
    x: pulseX - 35, y: cy, w: 70, amp: -26, color: pPos < 0.5 ? a : C.mint, lw: 2.8, glow: 14,
  });

  // Gerçek hedef ve 1B Gauss kayma aralığı
  const trueX = 1185;
  const jitterX = reduced ? 28 : Math.sin(t * 2.4) * 58 + Math.cos(t * 5.1) * 18;
  // ±3σ 1B bant
  D.roundRect(ctx, trueX - 115, cy - 28, 230, 56, 12);
  ctx.fillStyle = withAlpha(b, 0.14); ctx.fill();
  ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 1.6; ctx.stroke();
  D.glowDot(ctx, trueX, cy, 6, C.mint, 16, 1);
  D.text(ctx, 'GERÇEK R', trueX, cy - 42, { size: 11.5, family: 'mono', weight: 700, color: C.mint, align: 'center' });
  D.glowDot(ctx, trueX + jitterX, cy, 5.5, b, 16, 1);
  D.text(ctx, 'ÖLÇÜLEN R̂(t)', trueX + jitterX, cy + 52, { size: 11.5, family: 'mono', weight: 700, color: b, align: 'center' });
  D.brace(ctx, trueX - 115, trueX + 115, cy + 62, { color: b, depth: 8, label: 'Yalnızca LOS boyunca ±3σ_R (1B)', labelDy: 24, labelSize: 12 });

  // Alt formül ve dönüşüm kartları
  metricCard(ctx, 80, 526, 456, 212, 'ZAMANLAMA → MENZİL', '1 ns → 15 cm', 'σ_R = (c / 2) · σ_t  (c ≈ 3×10⁸ m/s)', a, 1);
  metricCard(ctx, 572, 526, 456, 212, 'ÖRNEK: σ_t = 20 ns', 'σ_R = 3,0 m', '3σ radyal zarf = ±9,0 m (LOS içi)', b, 1);
  metricCard(ctx, 1064, 526, 456, 212, '1 BOYUTLU SİSTEMLER', 'Altimetre · Telemetre', 'Tek eksende hata: 68–95–99,7 kuralı birebir', C.mint, 1);
}

// SAHNE 2 — Bant Genişliği, Çözünürlük ve SNR Etkisi
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Bant Genişliği, Çözünürlük ve SNR', 'Çözünürlük ΔR = c/(2B) iki hedefi ayırır; tek hedefin doğruluğu σ_R = ΔR / √(2·SNR) ile çok daha incedir.');

  // Sol panel: Geniş bant (dar darbe) vs Dar bant (geniş darbe) + SNR ile küçülen σ_R
  D.panel(ctx, 80, 182, 740, 560, { fill: C.card, stroke: withAlpha(a, 0.28), r: 22 });
  D.text(ctx, 'DARBE HÜCRESİ ΔR = 15 m (B = 10 MHz) İÇİNDE SNR ETKİSİ', 112, 220, { size: 12, family: 'mono', weight: 600, color: a });

  const gx = 128, gy = 262, gw = 640, gh = 260;
  D.axes(ctx, gx, gy, gw, gh, { xLabel: 'MENZİL HATASI (m)', yLabel: 'GENLİK / PDF', gridX: 4, gridY: 3 });

  // Çözünürlük hücresi kutusu (−7.5 .. +7.5 m)
  const cellL = gx + gw * 0.25, cellW = gw * 0.5;
  D.panel(ctx, cellL, gy + 14, cellW, gh - 14, { fill: 'rgba(255,255,255,0.04)', stroke: 'rgba(255,255,255,0.22)', dash: [5, 5], r: 6 });
  D.text(ctx, '1 MENZİL HÜCRESİ: ΔR = 15 m', gx + gw * 0.5, gy + 36, { size: 12, family: 'mono', weight: 700, color: C.soft, align: 'center' });

  // Canlı değişen SNR (6 dB → 22 dB)
  const snrDb = reduced ? 20 : lerp(8, 22, 0.5 + 0.5 * Math.sin(t * 0.7));
  const snrLin = Math.pow(10, snrDb / 10);
  const sigR = 15 / Math.sqrt(2 * snrLin);
  drawBell(ctx, gx, gy, gw, gh, { xMin: -15, xMax: 15, mu: 0, sig: sigR, color: C.mint, fillAlpha: 0.22, lw: 3.2, glow: 14, peakScale: 0.85 });
  D.text(ctx, `Canlı SNR = ${snrDb.toFixed(1)} dB`, gx + 18, gy + 70, { size: 14, family: 'mono', weight: 700, color: b });
  D.text(ctx, `σ_R = ${sigR.toFixed(2)} m`, gx + 18, gy + 94, { size: 18, family: 'mono', weight: 700, color: C.mint });

  metricCard(ctx, 112, 578, 326, 134, 'MENZİL ÇÖZÜNÜRLÜĞÜ', 'ΔR = 15,0 m', 'B = 10 MHz → c / (2B)', a, 1);
  metricCard(ctx, 462, 578, 326, 134, '20 dB SNR DOĞRULUĞU', 'σ_R ≈ 1,06 m', '15 / √200 (hücrenin 1/14’ü!)', C.mint, 1);

  // Sağ panel: σ_R vs SNR (dB) eğrisi
  D.panel(ctx, 850, 182, 670, 560, { fill: C.card, stroke: withAlpha(b, 0.28), r: 22 });
  D.text(ctx, 'σ_R(SNR) EĞRİSİ VE DONANIM TABANI (σ_R0 = 0,8 m)', 882, 220, { size: 12, family: 'mono', weight: 600, color: b });
  const cx = 918, cy = 266, cw = 556, ch = 310;
  D.axes(ctx, cx, cy, cw, ch, {
    xLabel: 'SNR (dB)', yLabel: 'σ_R (m)', gridX: 4, gridY: 4,
    xTicks: [{ p: 0, l: '5' }, { p: 0.25, l: '10' }, { p: 0.5, l: '15' }, { p: 0.75, l: '20' }, { p: 1, l: '25 dB' }],
    yTicks: [{ p: 0.25, l: '2 m' }, { p: 0.5, l: '4 m' }, { p: 0.75, l: '6 m' }, { p: 1, l: '8 m' }],
  });
  const xs = [], ys = [], ysFloor = [];
  for (let i = 0; i <= 60; i++) {
    const db = lerp(5, 25, i / 60);
    const s = 15 / Math.sqrt(2 * Math.pow(10, db / 10));
    xs.push(db); ys.push(s); ysFloor.push(Math.hypot(s, 0.8));
  }
  D.lineChart(ctx, cx, cy, cw, ch, xs, ys, { xMin: 5, xMax: 25, yMin: 0, yMax: 8, color: a, lw: 2.2, dash: [5, 5] });
  const chInfo = D.lineChart(ctx, cx, cy, cw, ch, xs, ysFloor, { xMin: 5, xMax: 25, yMin: 0, yMax: 8, color: b, lw: 3.2, glow: 12 });
  // Donanım tabanı çizgisi
  const fy = chInfo.py(0.8);
  D.line(ctx, cx, fy, cx + cw, fy, { color: C.rose, lw: 1.6, dash: [4, 4] });
  D.text(ctx, 'Donanım tabanı σ_R0 = 0,8 m', cx + cw - 8, fy - 10, { size: 11.5, family: 'mono', color: C.rose, align: 'right' });
  // Canlı nokta
  const dotY = chInfo.py(Math.hypot(sigR, 0.8));
  D.glowDot(ctx, chInfo.px(snrDb), dotY, 6.5, C.mint, 18, 1);

  D.paragraph(ctx, 'SNR arttıkça termal hata 1/√SNR hızıyla düşer; ancak saat jiteri ve kalibrasyon artığı (σ_R0) aşılamayan bir alt taban çizer.', 884, 646, 600, { size: 15, color: C.soft });
}

// SAHNE 3 — Menzil Kapısı Tasarımı: ±1σ, ±2σ, ±3σ
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Menzil Kapısı Tasarımı: ±1σ, ±2σ, ±3σ', 'Arama penceresi yarı genişliği hedefin içeride yakalanma olasılığını doğrudan belirler.');

  const gates = [
    { k: 1, pct: '%68,27', miss: '%31,73', cells: '8 hücre', col: C.rose, verdict: 'ÇOK DAR · TAKİP KOPAR' },
    { k: 2, pct: '%95,45', miss: '%4,55', cells: '16 hücre', col: b, verdict: 'ORTA · %4,6 KAÇIRMA' },
    { k: 3, pct: '%99,73', miss: '%0,27', cells: '24 hücre', col: C.mint, verdict: 'TASARIM STANDARDI' },
  ];
  gates.forEach((g, i) => {
    const gx = 80 + i * 492, gy = 186, gw = 456, gh = 556;
    const al = ep(u, 0.05 + i * 0.14, 0.25 + i * 0.14);
    D.panel(ctx, gx, gy, gw, gh, { fill: C.card, stroke: withAlpha(g.col, 0.42), r: 22, alpha: 0.35 + 0.65 * al });
    D.tag(ctx, gx + 24, gy + 34, `KAPI: ±${g.k}σ`, { color: '#07101a', bg: g.col, size: 12, weight: 700 });
    D.text(ctx, g.cells, gx + gw - 24, gy + 38, { size: 12, family: 'mono', color: C.dim, align: 'right' });

    const px0 = gx + 28, py0 = gy + 74, pw = gw - 56, ph = 210;
    const { px } = drawBell(ctx, px0, py0, pw, ph, {
      xMin: -4, xMax: 4, shade: [-g.k, g.k], shadeColor: g.col, shadeAlpha: 0.28, color: C.white, lw: 2.5,
    });
    // Kapı duvarları
    D.line(ctx, px(-g.k), py0, px(-g.k), py0 + ph, { color: g.col, lw: 2.6 });
    D.line(ctx, px(g.k), py0, px(g.k), py0 + ph, { color: g.col, lw: 2.6 });
    D.line(ctx, px0, py0 + ph, px0 + pw, py0 + ph, { color: 'rgba(255,255,255,0.28)', lw: 1.5 });

    // Hareketli hedef yankısı (bazen dar kapıdan dışarı taşar!)
    const err = reduced ? (i === 0 ? 1.55 : 0.7) : Math.sin(t * 1.45 + i * 1.3) * 2.3;
    const inside = Math.abs(err) <= g.k;
    D.glowDot(ctx, px(clamp(err, -3.8, 3.8)), py0 + ph - 16, 6, inside ? C.mint : C.rose, 16, 1);

    D.text(ctx, g.pct, gx + gw / 2, gy + 356, { size: 46, family: 'display', weight: 700, color: g.col, align: 'center' });
    D.text(ctx, 'KAPI İÇİ YAKALAMA', gx + gw / 2, gy + 384, { size: 11, family: 'mono', color: C.dim, align: 'center', ls: 1.2 });
    D.line(ctx, gx + 30, gy + 412, gx + gw - 30, gy + 412, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, `Kaçırma (Miss): ${g.miss}`, gx + gw / 2, gy + 448, { size: 15, family: 'mono', weight: 600, color: C.white, align: 'center' });
    D.tag(ctx, gx + gw / 2, gy + 504, g.verdict, { color: g.col, bg: withAlpha(g.col, 0.14), border: withAlpha(g.col, 0.4), size: 11.5, align: 'center' });
  });
}

// SAHNE 4 — Kaçırma (Miss) vs. Yanlış Alarm (False Alarm) Ödünleşimi
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Kaçırma ve Yanlış Alarm Ödünleşimi', 'Dar kapı hedefi kaçırır; aşırı geniş kapı ise gürültü ve kargaşayı içeri davet eder.');

  D.panel(ctx, 80, 182, 1020, 560, { fill: C.card, stroke: withAlpha(a, 0.28), r: 22 });
  D.text(ctx, 'KAPI YARI GENİŞLİĞİ (k·σ) — İKİ KARŞIT RİSK EĞRİSİ', 112, 222, { size: 12.5, family: 'mono', weight: 600, color: a });

  const gx = 152, gy = 264, gw = 885, gh = 380;
  D.axes(ctx, gx, gy, gw, gh, {
    xLabel: 'KAPI GENİŞLİĞİ (kσ)', yLabel: 'RİSK (GÖRELİ)', gridX: 5, gridY: 4,
    xTicks: [{ p: 0.1, l: '1σ' }, { p: 0.3, l: '2σ' }, { p: 0.5, l: '3σ' }, { p: 0.7, l: '4σ' }, { p: 0.9, l: '5σ' }],
  });

  const xs = [], yMiss = [], yFA = [], yTot = [];
  for (let i = 0; i <= 80; i++) {
    const k = lerp(0.6, 5.4, i / 80);
    const miss = Math.exp(-0.5 * k * k); // hızlı düşen kuyruk
    const fa = 0.04 + 0.16 * (k / 5.4);  // kapı hücre sayısıyla doğrusal artan yanlış alarm + kargaşa
    xs.push(k); yMiss.push(miss); yFA.push(fa); yTot.push(miss + fa);
  }
  const lc = D.lineChart(ctx, gx, gy, gw, gh, xs, yMiss, { xMin: 0.6, xMax: 5.4, yMin: 0, yMax: 1.05, color: C.rose, lw: 3, glow: 10 });
  D.lineChart(ctx, gx, gy, gw, gh, xs, yFA, { xMin: 0.6, xMax: 5.4, yMin: 0, yMax: 1.05, color: b, lw: 3, glow: 10 });
  D.lineChart(ctx, gx, gy, gw, gh, xs, yTot, { xMin: 0.6, xMax: 5.4, yMin: 0, yMax: 1.05, color: C.mint, lw: 2.4, dash: [6, 5] });

  // 3σ tatlı nokta bölgesi
  const sx3 = lc.px(3.0);
  D.panel(ctx, sx3 - 48, gy + 10, 96, gh - 10, { fill: withAlpha(C.mint, 0.12), stroke: withAlpha(C.mint, 0.45), dash: [4, 4], r: 8 });
  D.tag(ctx, sx3, gy + 32, 'TATLI NOKTA: 3σ', { color: '#07101a', bg: C.mint, size: 10.5, weight: 700, align: 'center' });

  // Canlı tarama noktası
  const curK = reduced ? 3.0 : lerp(1.0, 4.8, 0.5 + 0.5 * Math.sin(t * 0.65));
  const cMiss = Math.exp(-0.5 * curK * curK), cFA = 0.04 + 0.16 * (curK / 5.4);
  D.line(ctx, lc.px(curK), gy + 10, lc.px(curK), gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.4, dash: [3, 4] });
  D.glowDot(ctx, lc.px(curK), lc.py(cMiss), 5.5, C.rose, 14, 1);
  D.glowDot(ctx, lc.px(curK), lc.py(cFA), 5.5, b, 14, 1);

  // Lejant
  D.tag(ctx, 180, 692, '— P_miss (hedefi kaçırma)', { color: C.rose, bg: withAlpha(C.rose, 0.12), size: 11.5 });
  D.tag(ctx, 430, 692, '— P_FA (kargaşa / yanlış kilit)', { color: b, bg: withAlpha(b, 0.12), size: 11.5 });
  D.tag(ctx, 720, 692, '-- Toplam maliyet', { color: C.mint, bg: withAlpha(C.mint, 0.12), size: 11.5 });

  // Sağ özet kartları
  metricCard(ctx, 1126, 182, 394, 170, 'DAR KAPI (< 2σ)', 'Hedef Kaçırma', 'Sert manevra veya düşük SNR’da iz kopar', C.rose, 1);
  metricCard(ctx, 1126, 376, 394, 170, 'AŞIRI GENİŞ KAPI (> 5σ)', 'Yanlış Alarm & Swap', 'Kargaşa veya komşu hedef kapıya girer', b, 1);
  metricCard(ctx, 1126, 570, 394, 172, 'DENGELİ TASARIM (±3σ)', '%99,73 Yakalama', `Canlı k = ${curK.toFixed(1)}σ · P_FA ≈ M·p_fa`, C.mint, 1);
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
