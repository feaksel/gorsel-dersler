// Bölüm 06 — Modülasyonun Sanatı (6 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 2) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#55d6e8', AM = '#fbbf24', VI = '#a78bfa', GR = '#6ee7a8', RED = '#ff7a6b', CO = '#ff7a6b';
const BITS4 = [1, 0, 1, 1, 0, 0, 1, 0];

function qf(x) {
  const z = Math.abs(x) / Math.SQRT2, tt = 1 / (1 + 0.3275911 * z);
  const erfc = tt * (0.254829592 + tt * (-0.284496736 + tt * (1.421413741 + tt * (-1.453152027 + tt * 1.061405429)))) * Math.exp(-z * z);
  return x >= 0 ? 0.5 * erfc : 1 - 0.5 * erfc;
}

// ---------- Sahne 1: I/Q ve Temel Modülasyonlar ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('I/Q ve Temel Modülasyonlar', 'Taşıyıcının genliği, frekansı ve fazı I/Q düzleminde tek bir vektördür. ASK, FSK, PSK hep bu düzlemin farklı kullanımlarıdır.');
  // Sol: I/Q fazörü
  const L = { x: 44, y: 214, w: 632, h: 544 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'I/Q DÜZLEMİ — DÖNEN TAŞIYICI', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const cx = L.x + 316, cy = L.y + 300, R = 168;
  D.circle(ctx, cx, cy, R, { stroke: 'rgba(255,255,255,0.14)', lw: 1.6 });
  D.line(ctx, cx - R - 26, cy, cx + R + 26, cy, { color: 'rgba(255,255,255,0.2)', lw: 1.5 });
  D.line(ctx, cx, cy - R - 24, cx, cy + R + 24, { color: 'rgba(255,255,255,0.2)', lw: 1.5 });
  D.text(ctx, 'I (cos)', cx + R + 22, cy - 10, { size: 11.5, family: 'mono', weight: 600, color: b, align: 'right' });
  D.text(ctx, 'Q (sin)', cx + 10, cy - R - 10, { size: 11.5, family: 'mono', weight: 600, color: VI });
  const ang = -0.62 + 0.34 * Math.sin(t * 0.7); // üst-sağ 1. bölge (kanvasta -y yukarı)
  const amp = 0.74 + 0.2 * Math.sin(t * 0.55 + 1);
  const vx = cx + Math.cos(ang) * R * amp, vy = cy + Math.sin(ang) * R * amp;
  // gerçek dinamik I ve Q izdüşümleri (fazör ucundan eksenlere dik)
  D.line(ctx, vx, cy, vx, vy, { color: withAlpha(VI, 0.55), lw: 1.6, dash: [4, 4] });
  D.line(ctx, cx, vy, vx, vy, { color: withAlpha(b, 0.55), lw: 1.6, dash: [4, 4] });
  D.line(ctx, cx, cy, vx, cy, { color: withAlpha(b, 0.85), lw: 3 });
  D.line(ctx, cx, cy, cx, vy, { color: withAlpha(VI, 0.85), lw: 3 });
  D.text(ctx, 'I', (cx + vx) / 2, cy + 20, { size: 14, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, 'Q', cx - 18, (cy + vy) / 2, { size: 14, family: 'mono', weight: 700, color: VI, align: 'center', baseline: 'middle' });
  ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 22; ctx.strokeStyle = a; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(vx, vy); ctx.stroke(); ctx.restore();
  D.glowDot(ctx, vx, vy, 7, '#fff', 18, 1);
  // dar açı faz yayı φ (saat yönü tersine 0 → ang)
  ctx.save(); ctx.strokeStyle = withAlpha(AM, 0.88); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(cx, cy, 46, 0, ang, true); ctx.stroke(); ctx.restore();
  D.text(ctx, 'φ', cx + Math.cos(ang * 0.5) * 62, cy + Math.sin(ang * 0.5) * 62, { size: 16, family: 'mono', weight: 700, color: AM, align: 'center', baseline: 'middle' });
  // dönme yayı (saat yönü tersi: e^{+j2πf_c t})
  const rotStart = -mod(t * 0.35, TAU);
  ctx.save(); ctx.strokeStyle = withAlpha(b, 0.45); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R + 14, rotStart, rotStart - 1.0, true); ctx.stroke(); ctx.restore();
  // formül kutusu
  D.panel(ctx, L.x + 22, L.y + 454, L.w - 44, 70, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(a, 0.22), r: 13 });
  D.text(ctx, 's(t) = I·cos(2πf_c t) − Q·sin(2πf_c t)', L.x + 40, L.y + 486, { size: 16.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'Genlik = √(I²+Q²)   ·   Faz = atan2(Q, I)', L.x + 40, L.y + 510, { size: 11.8, family: 'mono', color: 'rgba(212,227,246,0.6)' });
  D.text(ctx, 'Herhangi bir bant geçiren sinyal = yavaş değişen I/Q vektörü', L.x + 22, L.y + L.h - 8, { size: 11.8, family: 'body', color: 'rgba(208,224,246,0.5)' });

  // Sağ: 4 modülasyon kartı
  const cards = [
    { k: 'ASK / OOK', sub: 'Genlikte bilgi', bits: '1 bit/sembol', col: AM, x: 700, y: 214, on: u < 0.31 },
    { k: 'FSK', sub: 'Frekansta bilgi · sabit zarf', bits: '1 bit/sembol', col: VI, x: 1136, y: 214, on: u >= 0.31 && u < 0.49 },
    { k: 'BPSK', sub: 'Fazda bilgi: 0° / 180°', bits: '1 bit/sembol', col: CY, x: 700, y: 478, on: u >= 0.49 && u < 0.67 },
    { k: 'QPSK', sub: '4 faz: 45°, 135°, 225°, 315°', bits: '2 bit/sembol', col: '#6ee7a8', x: 1136, y: 478, on: u >= 0.67 },
  ];
  cards.forEach((c, ci) => {
    const cw = 416, chh = 248;
    D.panel(ctx, c.x, c.y, cw, chh, { fill: c.on ? D.mix('#081019', c.col, 0.09) : 'rgba(6,11,21,0.58)', stroke: c.on ? withAlpha(c.col, 0.6) : 'rgba(255,255,255,0.08)', r: 20, shadow: c.on });
    ctx.save(); ctx.globalAlpha *= c.on ? 1 : 0.62;
    D.text(ctx, c.k, c.x + 22, c.y + 34, { size: 18, family: 'display', weight: 600, color: c.col });
    D.tag(ctx, c.x + cw - 20, c.y + 32, c.bits, { color: c.col, bg: withAlpha(c.col, 0.1), border: withAlpha(c.col, 0.3), size: 11, align: 'right', upper: false, ls: 0.2 });
    D.text(ctx, c.sub, c.x + 22, c.y + 56, { size: 12.2, family: 'body', color: 'rgba(212,227,246,0.6)' });
    const x0 = c.x + 24, x1 = c.x + cw - 24, ww = x1 - x0, yc = c.y + 152;
    if (ci === 0) {
      D.line(ctx, x0, yc, x1, yc, { color: 'rgba(255,255,255,0.1)', lw: 1 });
      D.plot(ctx, (uu) => { const bit = BITS4[Math.floor(mod(uu * 4 + t * 0.4, BITS4.length))]; return (bit ? 0.92 : 0.24) * Math.cos(TAU * 9 * uu - t * 3.4); }, { x: x0, y: yc, w: ww, amp: -54, color: c.col, lw: 2.4, samples: 300, glow: 8 });
      D.line(ctx, x0, yc - 50, x1, yc - 50, { color: withAlpha(c.col, 0.25), lw: 1.2, dash: [4, 5] });
      D.text(ctx, '1 → yüksek genlik   ·   0 → düşük / yok', x0, c.y + chh - 16, { size: 11.5, family: 'mono', color: 'rgba(212,227,246,0.55)' });
    } else if (ci === 1) {
      // Sürekli fazlı FSK (CPFSK — bit sınırında faz sıçraması yok!)
      D.line(ctx, x0, yc, x1, yc, { color: 'rgba(255,255,255,0.1)', lw: 1 });
      const fskPhase = (s) => {
        const sPos = s + 1000;
        const whole = Math.floor(sPos), frac = sPos - whole;
        const cyc = Math.floor(whole / BITS4.length), rem = whole % BITS4.length;
        let acc = cyc * BITS4.reduce((a2, b2) => a2 + (b2 ? 3.2 : 1.4), 0);
        for (let k = 0; k < rem; k++) acc += BITS4[k] ? 3.2 : 1.4;
        acc += frac * (BITS4[rem] ? 3.2 : 1.4);
        return TAU * acc;
      };
      D.plot(ctx, (uu) => Math.cos(fskPhase(uu * 4 + t * 0.35)), { x: x0, y: yc, w: ww, amp: -48, color: c.col, lw: 2.4, samples: 340, glow: 8 });
      D.text(ctx, '1 → f_c + Δf/2   ·   0 → f_c − Δf/2   (zarf sabit)', x0, c.y + chh - 16, { size: 11.5, family: 'mono', color: 'rgba(212,227,246,0.55)' });
    } else if (ci === 2) {
      // BPSK takımyıldızı + dalga (1 → 0° = +cos, 0 → 180° = -cos)
      const pcx = c.x + 88, pcy = c.y + 146;
      D.line(ctx, pcx - 62, pcy, pcx + 62, pcy, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
      D.circle(ctx, pcx - 36, pcy, 10, { fill: withAlpha(c.col, 0.8), stroke: '#fff', lw: 1.6 }); D.circle(ctx, pcx + 36, pcy, 10, { fill: withAlpha(a, 0.8), stroke: '#fff', lw: 1.6 });
      for (let k = 0; k < 10; k++) { const sgn = k % 2 ? 1 : -1; D.circle(ctx, pcx + sgn * 36 + (rand(k * 3.1 + Math.floor(t * 3)) - 0.5) * 22, pcy + (rand(k * 7.3 + Math.floor(t * 3)) - 0.5) * 26, 2.4, { fill: '#fff', alpha: 0.5 }); }
      D.text(ctx, '0', pcx - 36, pcy + 27, { size: 11, family: 'mono', color: c.col, align: 'center' });
      D.text(ctx, '1', pcx + 36, pcy + 27, { size: 11, family: 'mono', color: a, align: 'center' });
      D.line(ctx, c.x + 176, yc, x1, yc, { color: 'rgba(255,255,255,0.1)', lw: 1 });
      D.plot(ctx, (uu) => { const bit = BITS4[Math.floor(mod(uu * 4 + t * 0.35, BITS4.length))]; return (bit ? 1 : -1) * Math.cos(TAU * 8 * uu - t * 3); }, { x: c.x + 182, y: yc + 6, w: x1 - c.x - 196, amp: -40, color: c.col, lw: 2.2, samples: 240, glow: 7 });
      D.text(ctx, '1 → 0°   ·   0 → 180° (zıt faz)', x0, c.y + chh - 16, { size: 11.5, family: 'mono', color: 'rgba(212,227,246,0.55)' });
    } else {
      const pcx = c.x + 96, pcy = c.y + 148;
      D.line(ctx, pcx - 64, pcy, pcx + 64, pcy, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
      D.line(ctx, pcx, pcy - 58, pcx, pcy + 58, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
      [[-1, -1, '00'], [1, -1, '01'], [-1, 1, '10'], [1, 1, '11']].forEach(([sx2, sy2, lab]) => {
        const px = pcx + sx2 * 36, py = pcy + sy2 * 34;
        D.glowDot(ctx, px, py, 6, c.col, 12, 0.95);
        D.text(ctx, lab, px + sx2 * 24, py + sy2 * 6 + (sy2 > 0 ? 4 : 0), { size: 10.5, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.72)', align: 'center' });
      });
      const qPhases = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
      D.plot(ctx, (uu) => Math.cos(TAU * 7 * uu - t * 3 + qPhases[Math.floor(mod(uu * 4 + t * 0.3, 4))]), { x: c.x + 208, y: yc + 4, w: x1 - c.x - 224, amp: -42, color: c.col, lw: 2.2, samples: 240, glow: 7 });
      D.text(ctx, 'Sembol başına 2 bit → aynı sürede 2× bit hızı', x0, c.y + chh - 16, { size: 11.5, family: 'mono', color: 'rgba(212,227,246,0.55)' });
    }
    ctx.restore();
  });
  D.text(ctx, 'Sembol süresi kısaldıkça saniyede daha çok sembol → daha yüksek bit hızı; ama daha geniş bant ve daha yüksek SNR gerekir.', 700, 750, { size: 13, family: 'body', weight: 500, color: 'rgba(212,227,246,0.6)' });
}

// ---------- Sahne 2: QAM ----------
const QAM_STEPS = [{ M: 16, b: 4 }, { M: 64, b: 6 }, { M: 256, b: 8 }, { M: 1024, b: 10 }, { M: 4096, b: 12 }];
function drawConstellation(ctx, cx, cy, half, M, col, t, noisePx) {
  const k = Math.sqrt(M), step = (2 * half) / k;
  const dotR = M <= 64 ? 3.2 : M <= 512 ? 2.1 : M <= 2048 ? 1.45 : 1.0;
  ctx.save();
  ctx.fillStyle = col;
  ctx.globalAlpha = M <= 256 ? 0.92 : 0.78;
  ctx.beginPath();
  for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) {
    const px = cx - half + (i + 0.5) * step, py = cy - half + (j + 0.5) * step;
    if (M >= 1024) { ctx.rect(px - dotR, py - dotR, dotR * 2, dotR * 2); }
    else { ctx.moveTo(px + dotR, py); ctx.arc(px, py, dotR, 0, TAU); }
  }
  ctx.fill();
  // Gürültü bulutu (256-QAM'e kadar her noktada; 1024/4096'da seçili aktif bölge etrafında sınır aşımını gösterir!)
  if (M <= 256 && noisePx > 0.5) {
    ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.32;
    ctx.beginPath();
    const tick = Math.floor(t * 6);
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) {
      const px = cx - half + (i + 0.5) * step, py = cy - half + (j + 0.5) * step;
      for (let n = 0; n < 2; n++) {
        const nx = px + (rand(M * 3.1 + i * 13 + j * 7 + n * 5 + tick) - 0.5) * noisePx * 2;
        const ny = py + (rand(M * 7.7 + i * 5 + j * 11 + n * 3 + tick) - 0.5) * noisePx * 2;
        if (nx > cx - half && nx < cx + half && ny > cy - half && ny < cy + half) {
          ctx.moveTo(nx + dotR * 0.55, ny); ctx.arc(nx, ny, dotR * 0.55, 0, TAU);
        }
      }
    }
    ctx.fill();
  }
  ctx.restore();
}
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('QAM: Genlik ve Fazın Dansı', 'I/Q düzlemine bir ızgara yerleştir: her nokta bir sembol. Kademe arttıkça sembol başına bit artar, noktalar sıkışır, SNR ihtiyacı büyür.');
  const idx = clamp(Math.floor(prog(u, 0.04, 0.94) * 5), 0, 4);
  const cur = QAM_STEPS[idx];
  const L = { x: 44, y: 214, w: 704, h: 544 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TAKIMYILDIZI — I/Q DÜZLEMİ', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.tag(ctx, L.x + L.w - 22, L.y + 30, `${cur.M}-QAM`, { color: '#1a0c0a', bg: a, size: 14, align: 'right', weight: 700, upper: false, ls: 0.3 });
  const cx = L.x + 342, cy = L.y + 300, half = 194;
  D.panel(ctx, cx - half - 16, cy - half - 16, half * 2 + 32, half * 2 + 32, { fill: 'rgba(4,8,15,0.64)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
  // ızgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.045)'; ctx.lineWidth = 1;
  for (let i = 1; i < 8; i++) { const d = -half + (i * half * 2) / 8; ctx.beginPath(); ctx.moveTo(cx + d, cy - half); ctx.lineTo(cx + d, cy + half); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx - half, cy + d); ctx.lineTo(cx + half, cy + d); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, cx - half - 6, cy, cx + half + 6, cy, { color: 'rgba(255,255,255,0.2)', lw: 1.3 });
  D.line(ctx, cx, cy - half - 6, cx, cy + half + 6, { color: 'rgba(255,255,255,0.2)', lw: 1.3 });
  D.text(ctx, 'I', cx + half + 10, cy + 16, { size: 13, family: 'mono', weight: 600, color: b, align: 'right' });
  D.text(ctx, 'Q', cx + 10, cy - half - 4, { size: 13, family: 'mono', weight: 600, color: VI });
  // karar sınırları (16/64 için)
  if (cur.M <= 64) {
    const k = Math.sqrt(cur.M), step = (2 * half) / k;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.setLineDash([3, 5]);
    for (let i = 1; i < k; i++) { const v = -half + i * step; ctx.beginPath(); ctx.moveTo(cx + v, cy - half - 12); ctx.lineTo(cx + v, cy + half + 12); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx - half - 12, cy + v); ctx.lineTo(cx + half + 12, cy + v); ctx.stroke(); }
    ctx.restore();
  }
  drawConstellation(ctx, cx, cy, half, cur.M, cur.M <= 64 ? a : (cur.M <= 1024 ? a : b), t, 8);
  // Canlı atlayan aktif sembol vektörü (genlik A ve faz φ'nin gerçek zamanlı dansı!)
  {
    const kGrid = Math.sqrt(cur.M), stepG = (2 * half) / kGrid;
    const hop = Math.floor(t * 1.45);
    const si = Math.floor(rand(hop * 3.17 + cur.M) * kGrid);
    const sj = Math.floor(rand(hop * 7.91 + cur.M * 2) * kGrid);
    const sx = cx - half + (si + 0.5) * stepG, sy = cy - half + (sj + 0.5) * stepG;
    // Sabit yarıçaplı gürültü diski: yüksek kademede komşu karar sınırlarını açıkça aşar!
    D.circle(ctx, sx, sy, 11, { fill: cur.M >= 1024 ? 'rgba(255,122,107,0.22)' : 'rgba(251,191,36,0.14)', stroke: withAlpha(cur.M >= 1024 ? RED : AM, 0.72), lw: 1.6, dash: [3, 3] });
    D.arrow(ctx, cx, cy, sx, sy, { color: withAlpha(AM, 0.78), lw: 2.2, head: 8 });
    D.glowDot(ctx, sx, sy, 4.2, AM, 16, 1);
  }
  // Gray etiketleri 16-QAM'de
  if (cur.M === 16) {
    const k = 4, step = (2 * half) / k;
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) {
      const gI = (i ^ (i >> 1)).toString(2).padStart(2, '0'), gQ = (j ^ (j >> 1)).toString(2).padStart(2, '0');
      D.text(ctx, gQ + gI, cx - half + (i + 0.5) * step, cy - half + (j + 0.5) * step - 15, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(234,242,253,0.74)', align: 'center' });
    }
  }
  // yorum
  D.text(ctx, cur.M <= 256 ? 'Noktalar arası uzaklık: gürültü bulutu sınırı aşarsa sembol hatası.' : 'Noktalar birbirine çok yakın: küçük bir gürültü bile karar sınırını aşar.', L.x + 22, L.y + L.h - 12, { size: 12.2, family: 'body', color: 'rgba(212,227,246,0.6)' });
  D.text(ctx, 'Gray eşleme: komşu noktalar arasında yalnızca 1 bit fark', L.x + 22, L.y + 60, { size: 11.8, family: 'mono', color: 'rgba(212,227,246,0.58)' });

  // Sağ: kademe, bit, SNR eşiği
  const R = { x: 768, y: 214, w: 784, h: 544 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KADEME MERDİVENİ — BIT VE SNR TAKASI', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, `${cur.M}-QAM`, R.x + 24, R.y + 86, { size: 48, family: 'display', weight: 600, color: '#f5f9fe', ls: -1.5 });
  D.text(ctx, `${cur.b} bit / sembol`, R.x + 26, R.y + 118, { size: 19, family: 'mono', weight: 600, color: b });
  D.text(ctx, `${cur.M} nokta = ${Math.sqrt(cur.M)} × ${Math.sqrt(cur.M)} ızgara`, R.x + 26, R.y + 142, { size: 12.5, family: 'mono', color: 'rgba(212,227,246,0.58)' });
  // seviye çipleri
  QAM_STEPS.forEach((s, i) => {
    const x = R.x + 24 + i * 146, y = R.y + 166, w = 136, h = 54;
    const act = i === idx;
    D.panel(ctx, x, y, w, h, { fill: act ? withAlpha(i === 4 ? b : a, 0.16) : 'rgba(255,255,255,0.03)', stroke: act ? withAlpha(i === 4 ? b : a, 0.6) : 'rgba(255,255,255,0.07)', r: 11 });
    D.text(ctx, `${s.M}-QAM`, x + 11, y + 21, { size: 12.2, family: 'mono', weight: 600, color: act ? '#f5f9fe' : 'rgba(218,232,249,0.66)' });
    D.text(ctx, `${s.b} bit`, x + 11, y + 42, { size: 13.5, family: 'mono', weight: 600, color: act ? (i === 4 ? b : a) : 'rgba(212,227,246,0.5)' });
  });
  // SNR eşiği (Shannon limiti: SNR_min = 2^b - 1)
  const sx0 = R.x + 34, sx1 = R.x + R.w - 34, sy = R.y + 296, sw = sx1 - sx0;
  D.text(ctx, 'TEORİK MİNİMUM SNR — ideal kodlamayla (Shannon: SNR = 2ᵇ − 1)', R.x + 24, R.y + 260, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)', ls: 0.5 });
  D.line(ctx, sx0, sy, sx1, sy, { color: 'rgba(255,255,255,0.22)', lw: 1.5 });
  const minDb = (m) => 10 * Math.log10(m - 1);
  QAM_STEPS.forEach((s, i) => {
    const db = minDb(s.M), x = sx0 + (db / 42) * sw, act = i === idx;
    D.line(ctx, x, sy - 8, x, sy + 8, { color: act ? (i === 4 ? b : a) : 'rgba(255,255,255,0.35)', lw: act ? 3 : 1.6 });
    D.circle(ctx, x, sy, act ? 8 : 4.5, { fill: act ? (i === 4 ? b : a) : '#0b1424', stroke: act ? '#fff' : 'rgba(255,255,255,0.4)', lw: 1.6 });
    D.text(ctx, `${fmt(db, 1)} dB`, x, sy - 20, { size: 11.5, family: 'mono', weight: 600, color: act ? '#f5f9fe' : 'rgba(212,227,246,0.55)', align: 'center' });
    D.text(ctx, `${s.M}`, x, sy + 27, { size: 10.5, family: 'mono', color: act ? (i === 4 ? b : a) : 'rgba(212,227,246,0.45)', align: 'center' });
  });
  [0, 10, 20, 30, 40].forEach((db) => D.text(ctx, `${db}`, sx0 + (db / 42) * sw, sy + 48, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.42)', align: 'center' }));
  // mevcut eşik
  const curDb = minDb(cur.M);
  D.panel(ctx, R.x + 24, R.y + 360, R.w - 48, 56, { fill: withAlpha(b, 0.08), stroke: withAlpha(b, 0.3), r: 13 });
  D.text(ctx, `→ ${cur.M}-QAM için ideal sınır ${fmt(curDb, 1)} dB; gerçek sistemlerde kodlama + eşitleme payıyla daha fazlası gerekir.`, R.x + 42, R.y + 393, { size: 13.2, family: 'body', weight: 500, color: 'rgba(226,238,252,0.84)' });
  // EVM & AMC notları
  D.panel(ctx, R.x + 24, R.y + 430, 358, 92, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.075)', r: 13 });
  D.text(ctx, 'EVM — HATA VEKTÖRÜ BÜYÜKLÜĞÜ', R.x + 42, R.y + 456, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.6 });
  D.paragraph(ctx, 'Alınan sembolün ideal noktadan sapmasının RMS’i. Kademe yükseldikçe izin verilen EVM küçülür; ölçüm cihazları bunu yüzde olarak raporlar.', R.x + 42, R.y + 476, 322, { size: 11.8, weight: 500, color: 'rgba(212,227,246,0.62)', lh: 1.45, maxLines: 3 });
  D.panel(ctx, R.x + 400, R.y + 430, R.w - 424, 92, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.075)', r: 13 });
  D.text(ctx, 'AMC — UYARLAMALI KADEME', R.x + 418, R.y + 456, { size: 10.2, family: 'mono', weight: 600, color: GR, ls: 0.6 });
  D.paragraph(ctx, 'Kanal iyiyken 1024/4096-QAM, zayıflarken 64/16-QAM, kopmak üzereyken QPSK. Hız değil, önce bağlantı korunur.', R.x + 418, R.y + 476, R.w - 466, { size: 11.8, weight: 500, color: 'rgba(212,227,246,0.62)', lh: 1.45, maxLines: 3 });
}

// ---------- Sahne 3: Pulse Shaping, Göz Diyagramı, BER ----------
const BSEQ = Array.from({ length: 46 }, (_, i) => (rand(i * 3.317 + 1.7) > 0.5 ? 1 : -1));
function rcPulse(tt, alpha) {
  if (Math.abs(tt) < 1e-8) return 1;
  const s = Math.sin(Math.PI * tt) / (Math.PI * tt);
  const d = 1 - Math.pow(2 * alpha * tt, 2);
  if (Math.abs(d) < 1e-7) return (Math.PI / 4) * (Math.sin(Math.PI / (2 * alpha)) / (Math.PI / (2 * alpha)));
  return s * (Math.cos(Math.PI * alpha * tt) / d);
}
function drawEye(ctx, x, y, w, h, opts = {}) {
  const { alpha = 0.35, ch = [1], noise = 0.02, col = '#6ee7a8' } = opts;
  const n0 = 6, n1 = BSEQ.length - 8;
  const normCh = ch.reduce((s, c) => s + Math.abs(c), 0) || 1;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.86;
  for (let n = n0; n <= n1; n++) {
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const tt = n + (-0.75 + 1.5 * i / 100);
      let v = 0;
      for (let k = 0; k < ch.length; k++) {
        const tk = tt - k;
        for (let m = n - 7; m <= n + 8; m++) v += ch[k] * BSEQ[((m % BSEQ.length) + BSEQ.length) % BSEQ.length] * rcPulse(tk - m, alpha);
      }
      v = v / normCh;
      v += noise * (rand(n * 3.1 + i * 0.37) - 0.5) * 2;
      const px = x + (i / 100) * w, py = y + h * 0.5 - v * h * 0.34;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Pulse Shaping, Göz Diyagramı ve BER', 'Darbeleri Nyquist biçiminde şekillendir: örnekleme anında komşular sıfır olsun. Göz açıklığı gürültüye ne kadar yer kaldığını söyler.');
  const GR = '#6ee7a8', AM = '#fbbf24', VI = '#a78bfa';
  // Sol üst: göz diyagramı
  const L = { x: 44, y: 214, w: 720, h: 274 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'GÖZ DİYAGRAMI — YÜKSELTİLMİŞ KOSİNÜS (α = 0,35)', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const ex = L.x + 48, ey = L.y + 48, ew = L.w - 96, eh = L.h - 86, eyc = ey + eh / 2;
  D.line(ctx, ex, eyc, ex + ew, eyc, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  drawEye(ctx, ex, ey, ew, eh, { alpha: 0.35, ch: [1], noise: 0.035, col: a });
  // örnekleme anı
  const sxm = ex + ew * 0.5;
  D.line(ctx, sxm, ey, sxm, ey + eh, { color: withAlpha(AM, 0.75), lw: 1.6, dash: [5, 4] });
  D.arrow(ctx, sxm + 40, ey + eh * 0.5 - eh * 0.28, sxm + 40, ey + eh * 0.5 + eh * 0.28, { color: AM, lw: 2, head: 8, double: true });
  D.text(ctx, 'göz açıklığı = gürültü payı', sxm + 52, ey + eh * 0.5 + 4, { size: 12, family: 'mono', weight: 600, color: AM });
  D.text(ctx, 'örnekleme anı', sxm - 10, ey + 12, { size: 11, family: 'mono', weight: 600, color: AM, align: 'right' });
  D.text(ctx, 'Her iz bir sembol geçişi; gözün dikey açıklığı gürültüye, yatay açıklığı zamanlama hatasına pay bırakır.', L.x + 22, L.y + L.h - 12, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.56)' });

  // Sağ üst: Nyquist darbeleri ve sıfır geçişleri
  const R = { x: 786, y: 214, w: 766, h: 274 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'NYQUIST KOŞULU — DİĞER DARBELER ÖRNEKLEME ANINDA SIFIR', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const nx0 = R.x + 54, nyc = R.y + 146, nAmp = 78, Tb = 1, span = 3.1;
  const npx = (tt) => nx0 + ((tt + span) / (2 * span)) * (R.w - 90);
  D.line(ctx, nx0 - 8, nyc, R.x + R.w - 26, nyc, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  const pcols = [CY, AM, VI, GR, '#ff8a5c'];
  for (let k = -2; k <= 2; k++) {
    const col = pcols[(k + 2) % 5];
    const ampK = nAmp * (0.68 + 0.08 * (k + 2));
    // örnekleme anı çizgisi
    const xk = npx(k);
    D.line(ctx, xk, nyc - nAmp - 12, xk, nyc + 34, { color: 'rgba(255,255,255,0.14)', lw: 1, dash: [4, 5] });
    D.plot(ctx, (uu) => rcPulse((uu * 2 * span - span) - k, 0.35), { x: nx0, y: nyc, w: R.w - 90, amp: -ampK, color: col, lw: 2.4, samples: 300, alpha: k === 0 ? 1 : 0.72, glow: k === 0 ? 9 : 0 });
    // sıfır geçişi noktaları (kendi tepesi tam eğrinin üstünde, diğer tam sayı anlarda tam sıfır)
    for (let m = -3; m <= 3; m++) {
      if (m === k) { D.circle(ctx, npx(m), nyc - rcPulse(0, 0.35) * ampK, 4.4, { fill: col, stroke: '#fff', lw: 1 }); }
      else if (m >= -2 && m <= 2) D.circle(ctx, npx(m), nyc, 3.4, { fill: '#0b1424', stroke: col, lw: 1.6 });
    }
  }
  [-2, -1, 0, 1, 2].forEach((m) => D.text(ctx, `t=${m === 0 ? '0' : (m > 0 ? '+' : '−') + Math.abs(m) + 'T'}`, npx(m), nyc + 52, { size: 10.2, family: 'mono', color: m === 0 ? AM : 'rgba(206,222,244,0.46)', align: 'center' }));
  D.text(ctx, 'Dolu nokta: kendi örneği (tepe). Boş halka: diğer darbelerin burada tam sıfır olması → ISI yok.', R.x + 22, R.y + R.h - 12, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.56)' });

  // Alt sol: BER eğrileri (gerçek logaritmik [1e-7..1e0] ekseni, kırpılmış — eksen yapışması yok!)
  const BL = { x: 44, y: 504, w: 960, h: 260 };
  D.panel(ctx, BL.x, BL.y, BL.w, BL.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'BER — Eb/N₀ EĞRİLERİ (AWGN, teorik yaklaşım)', BL.x + 22, BL.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const gx0 = BL.x + 70, gx1 = BL.x + BL.w - 156, gy0 = BL.y + 48, gy1 = BL.y + BL.h - 42, gw = gx1 - gx0, gh = gy1 - gy0;
  const bx = (db) => gx0 + (db / 26) * gw, by = (ber) => gy1 - ((Math.log10(Math.max(1e-12, ber)) + 7) / 7) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let e = -7; e <= 0; e++) { const yy = gy1 - ((e + 7) / 7) * gh; ctx.beginPath(); ctx.moveTo(gx0, yy); ctx.lineTo(gx1, yy); ctx.stroke(); }
  for (let db = 0; db <= 26; db += 4) { ctx.beginPath(); ctx.moveTo(bx(db), gy0); ctx.lineTo(bx(db), gy1); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, gx0, gy0 - 4, gx0, gy1, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  D.line(ctx, gx0, gy1, gx1 + 6, gy1, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  [0, 4, 8, 12, 16, 20, 24].forEach((db) => D.text(ctx, `${db}`, bx(db), gy1 + 18, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' }));
  ['1e0', '1e-2', '1e-4', '1e-6'].forEach((l, i) => D.text(ctx, l, gx0 - 10, by(Math.pow(10, -2 * i)), { size: 10, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right', baseline: 'middle' }));
  D.text(ctx, 'Eb/N₀ (dB)', gx1 + 14, gy1 + 18, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'left' });
  const mods = [
    { n: 'BPSK / QPSK', M: 4, dbit: 1, col: GR },
    { n: '16-QAM', M: 16, dbit: 2, col: CY },
    { n: '64-QAM', M: 64, dbit: 3, col: AM },
    { n: '256-QAM', M: 256, dbit: 4, col: a },
  ];
  const berOf = (M, ebDb) => {
    if (M === 4) return qf(Math.sqrt(2 * Math.pow(10, ebDb / 10)));
    const k = Math.log2(M), esn0 = Math.pow(10, ebDb / 10) * k;
    const p1 = 2 * (1 - 1 / Math.sqrt(M)) * qf(Math.sqrt((3 * esn0) / (M - 1)));
    const ps = 1 - (1 - p1) * (1 - p1);
    return Math.min(0.5, ps / k);
  };
  ctx.save(); ctx.beginPath(); ctx.rect(gx0, gy0, gw, gh); ctx.clip();
  mods.forEach((md, i) => {
    const k = ep(u, 0.16 + i * 0.08, 0.55 + i * 0.08);
    if (k <= 0.02) return;
    ctx.save(); ctx.strokeStyle = md.col; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = md.col; ctx.shadowBlur = 8;
    ctx.beginPath();
    let started = false;
    for (let j = 0; j <= 260 * k; j++) {
      const db = (j / 260) * 26;
      const yy = by(berOf(md.M, db));
      if (!started) { ctx.moveTo(bx(db), yy); started = true; } else ctx.lineTo(bx(db), yy);
      if (yy > gy1 + 4) break;
    }
    ctx.stroke(); ctx.restore();
  });
  ctx.restore();
  mods.forEach((md, i) => {
    const k = ep(u, 0.16 + i * 0.08, 0.55 + i * 0.08);
    if (k <= 0.02) return;
    D.line(ctx, gx1 + 16, gy0 + 14 + i * 30, gx1 + 40, gy0 + 14 + i * 30, { color: md.col, lw: 3 });
    D.text(ctx, md.n, gx1 + 48, gy0 + 18 + i * 30, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(228,238,252,0.84)' });
  });
  D.text(ctx, 'aynı BER için', gx1 + 18, gy0 + 140, { size: 10.8, family: 'mono', weight: 600, color: AM });
  D.text(ctx, 'yüksek kademe', gx1 + 18, gy0 + 156, { size: 10.8, family: 'mono', weight: 600, color: AM });
  D.text(ctx, '= daha çok SNR', gx1 + 18, gy0 + 172, { size: 10.8, family: 'mono', weight: 600, color: AM });

  // Alt sağ: eşitleyici öncesi/sonrası
  const BR = { x: 1024, y: 504, w: 528, h: 260 };
  D.panel(ctx, BR.x, BR.y, BR.w, BR.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'EŞİTLEYİCİ — ÇOK YOLLU KANALI TERSİNE ÇEVİR', BR.x + 20, BR.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const e1 = { x: BR.x + 24, y: BR.y + 46, w: 204, h: 138 }, e2 = { x: BR.x + 300, y: BR.y + 46, w: 204, h: 138 };
  D.panel(ctx, e1.x, e1.y, e1.w, e1.h, { fill: 'rgba(4,8,15,0.6)', stroke: withAlpha(RED, 0.26), r: 12 });
  drawEye(ctx, e1.x + 8, e1.y + 8, e1.w - 16, e1.h - 16, { alpha: 0.25, ch: [1, 0.82], noise: 0.04, col: RED });
  D.panel(ctx, e2.x, e2.y, e2.w, e2.h, { fill: 'rgba(4,8,15,0.6)', stroke: withAlpha(GR, 0.26), r: 12 });
  drawEye(ctx, e2.x + 8, e2.y + 8, e2.w - 16, e2.h - 16, { alpha: 0.35, ch: [1], noise: 0.03, col: GR });
  D.arrow(ctx, e1.x + e1.w + 8, e1.y + e1.h / 2, e2.x - 8, e2.y + e2.h / 2, { color: AM, lw: 2.6, head: 10 });
  D.text(ctx, 'eşitleyici', (e1.x + e1.w + e2.x) / 2, e1.y + e1.h / 2 - 12, { size: 11, family: 'mono', weight: 600, color: AM, align: 'center' });
  D.text(ctx, 'KAPALI GÖZ — ISI var', e1.x + e1.w / 2, e1.y + e1.h + 20, { size: 11.2, family: 'mono', weight: 600, color: '#ffb1a8', align: 'center' });
  D.text(ctx, 'AÇIK GÖZ — sonra', e2.x + e2.w / 2, e2.y + e2.h + 20, { size: 11.2, family: 'mono', weight: 600, color: '#bdf5d6', align: 'center' });
  D.text(ctx, 'Kanal yanıtının tersi uygulanır (FFE/DFE, Viterbi; OFDM’de alt taşıyıcı başına tek katsayı).', BR.x + 20, BR.y + BR.h - 14, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.56)' });
}

// ---------- Sahne 4: OFDM ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('OFDM: Binlerce Küçük Taşıyıcı', 'Frekans seçici kanalı binlerce dar, dik alt taşıyıcıya böl. Her biri düz bir kanal görür; IFFT/FFT ve döngüsel önek işi bitirir.');
  const GR = '#6ee7a8', AM = '#fbbf24', VI = '#a78bfa';
  // Üst: kanal + alt taşıyıcılar
  const T = { x: 44, y: 214, w: 1512, h: 246 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'FREKANS SEÇİCİ KANAL — HER ALT TAŞIYICI KENDİ DÜZ KANALINI GÖRÜR', T.x + 22, T.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const x0 = T.x + 52, x1 = T.x + T.w - 34, w = x1 - x0, baseY = T.y + T.h - 48, topY = T.y + 70;
  const nSC = 15, scW = w / nSC;
  // kanal yanıtı
  const gainAt = (uu) => 0.34 + 0.28 * Math.sin(uu * 9.2 + 0.6) + 0.26 * Math.cos(uu * 17.3 - 0.4) + 0.12 * Math.sin(uu * 31 + t * 0.3);
  D.line(ctx, x0, baseY, x1, baseY, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  // Gerçek dik sinc alt taşıyıcıları: her sinc'in sıfırları komşu alt taşıyıcı merkezlerine (±scW, ±2·scW, ±3·scW) tam oturur!
  const lobeCols = [CY, VI, GR, AM, '#ff8a5c'];
  ctx.save();
  ctx.beginPath(); ctx.rect(T.x + 12, T.y + 42, T.w - 24, baseY - (T.y + 42) + 22); ctx.clip();
  for (let i = 0; i < nSC; i++) {
    const cxp = x0 + (i + 0.5) * scW, col = lobeCols[i % 5];
    D.plot(ctx, (uu) => { const rel = (uu - 0.5) * 6; return Math.abs(rel) < 1e-5 ? 1 : Math.sin(Math.PI * rel) / (Math.PI * rel); }, { x: cxp - scW * 3, y: baseY, w: scW * 6, amp: -92, color: col, lw: 1.4, alpha: 0.42, samples: 120 });
  }
  ctx.restore();
  // kanal eğrisi (kalın amber)
  D.plot(ctx, (uu) => gainAt(uu), { x: x0, y: baseY, w, amp: -96, color: AM, lw: 3.2, samples: 260, glow: 10 });
  // bit yükleme çubukları
  for (let i = 0; i < nSC; i++) {
    const uu = (i + 0.5) / nSC, g = gainAt(uu), loaded = clamp(Math.round(g * 11), 1, 8);
    const cxp = x0 + (i + 0.5) * scW, col = lobeCols[i % 5];
    // istiflenmiş bit blokları
    for (let k = 0; k < loaded; k++) {
      D.roundRect(ctx, cxp - 16, baseY - 22 - k * 11, 32, 8, 2.5); ctx.fillStyle = withAlpha(col, 0.86 - k * 0.07); ctx.fill();
    }
    D.text(ctx, `${loaded}`, cxp, baseY - 22 - 8 * 11 - 4, { size: 10.2, family: 'mono', weight: 600, color: col, align: 'center' });
  }
  D.text(ctx, 'bit yükleme (alt taşıyıcı başına bit)', x0 + 6, topY - 24, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(222,236,251,0.64)', ls: 0.4 });
  D.tag(ctx, x1, T.y + 30, 'kanal kazancı |H(f)| — çukur ve tepeler', { color: AM, bg: 'rgba(251,191,36,0.08)', border: withAlpha(AM, 0.25), size: 11, align: 'right', upper: false, ls: 0.2 });
  D.text(ctx, 'Kanalın iyi olduğu yere çok bit (1024-QAM), çukurda az bit veya sıfır (su doldurma).', x1, T.y + T.h - 10, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.58)', align: 'right' });

  // Alt sol: IFFT → CP → FFT zinciri
  const BL = { x: 44, y: 476, w: 868, h: 288 };
  D.panel(ctx, BL.x, BL.y, BL.w, BL.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'OFDM SEMBOLÜ — IFFT / FFT VE DÖNGÜSEL ÖNEK', BL.x + 20, BL.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const blocks = [{ l: 'PARALEL SEMBOL', s: 'X[0…N−1]' }, { l: 'IFFT', s: 'frekans → zaman' }, { l: '+ DÖNGÜSEL ÖNEK', s: 'CP = son kopya' }, { l: 'KANAL', s: 'çok yollu gecikme' }, { l: 'FFT', s: 'zaman → frekans' }, { l: 'TEK KATSAYI', s: 'eşitleme' }];
  const bw = 124, gap = 12, bx0 = BL.x + 20, by = BL.y + 52;
  blocks.forEach((blk, i) => {
    const x = bx0 + i * (bw + gap);
    D.panel(ctx, x, by, bw, 66, { fill: i === 1 || i === 4 ? D.mix('#081019', VI, 0.14) : 'rgba(8,13,24,0.76)', stroke: i === 1 || i === 4 ? withAlpha(VI, 0.5) : 'rgba(255,255,255,0.085)', r: 12 });
    D.text(ctx, blk.l, x + bw / 2, by + 26, { size: 10.4, family: 'mono', weight: 600, color: i === 1 || i === 4 ? VI : '#eaf2fc', align: 'center' });
    D.text(ctx, blk.s, x + bw / 2, by + 45, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center' });
    if (i < blocks.length - 1) {
      D.arrow(ctx, x + bw + 1, by + 33, x + bw + gap - 1, by + 33, { color: 'rgba(255,255,255,0.36)', lw: 1.6, head: 6 });
      D.glowDot(ctx, lerp(x + bw + 2, x + bw + gap - 2, mod(t * 0.9 + i * 0.2, 1)), by + 33, 2.4, i % 2 ? CY : VI, 8, 0.9);
    }
  });
  // Sembol görseli: gerçek Döngüsel Önek (CP = sembolün SON çeyreğinin [0.75..1.0] birebir kopyası — sıfır kesinti!)
  const sy0 = BL.y + 154, sx0 = BL.x + 36, sw = BL.w - 72, sh = 104, syc = sy0 + sh / 2;
  D.panel(ctx, sx0, sy0, sw, sh, { fill: 'rgba(4,8,15,0.62)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
  const cpW = sw * 0.2, bodyW = sw - cpW;
  // CP kutusu (sol) ve kopyalanan kuyruk kutusu (sağ son %20)
  ctx.fillStyle = withAlpha(GR, 0.14); ctx.fillRect(sx0 + 2, sy0 + 2, cpW - 2, sh - 4);
  ctx.fillStyle = withAlpha(GR, 0.09); ctx.fillRect(sx0 + sw - cpW, sy0 + 2, cpW - 2, sh - 4);
  D.line(ctx, sx0 + cpW, sy0, sx0 + cpW, sy0 + sh, { color: withAlpha(GR, 0.65), lw: 1.6, dash: [4, 4] });
  D.line(ctx, sx0 + sw - cpW, sy0, sx0 + sw - cpW, sy0 + sh, { color: withAlpha(GR, 0.45), lw: 1.4, dash: [4, 4] });
  // Kuyruktan öneke kopyalama yayı
  D.arrow(ctx, sx0 + sw - cpW * 0.5, sy0 - 4, sx0 + cpW * 0.5, sy0 - 4, { color: withAlpha(GR, 0.65), lw: 1.5, head: 6, curve: -0.07 });
  // dalga: 3 tam periyotlu alt taşıyıcı toplamı → k=1 ve k=0'da pürüzsüz birleşim!
  const baseSym = (k) => 0.55 * Math.sin(TAU * 3 * k) + 0.3 * Math.sin(TAU * 7 * k + 0.5) + 0.25 * Math.sin(TAU * 11 * k + 1.3);
  const symFn = (uu) => (uu < 0.2 ? baseSym(0.75 + uu / 0.8) : baseSym((uu - 0.2) / 0.8));
  D.plot(ctx, (uu) => symFn(uu) * 0.8, { x: sx0 + 8, y: syc, w: sw - 16, amp: -42, color: b, lw: 2.2, samples: 380, glow: 8 });
  D.text(ctx, 'döngüsel önek (CP)', sx0 + cpW / 2, sy0 - 8, { size: 11, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.text(ctx, 'OFDM sembolü (T_u)', sx0 + cpW + bodyW / 2, sy0 - 8, { size: 11, family: 'mono', weight: 600, color: b, align: 'center' });
  D.text(ctx, 'son kısım kopyalanır', sx0 + sw - cpW / 2, sy0 + sh - 10, { size: 9.5, family: 'mono', color: withAlpha(GR, 0.82), align: 'center' });
  D.text(ctx, 'CP, kanal gecikmesi CP’den kısaysa ISI’yi önler ve dairesel konvolüsyonu korur; bedeli verim kaybıdır.', BL.x + 20, BL.y + BL.h - 14, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.56)' });

  // Alt sağ: kaynak ızgarası & PAPR
  const BR = { x: 932, y: 476, w: 624, h: 288 };
  D.panel(ctx, BR.x, BR.y, BR.w, BR.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KAYNAK IZGARASI — ZAMAN × FREKANS', BR.x + 20, BR.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const rgX = BR.x + 42, rgY = BR.y + 64, cols = 10, rows = 8, cw = 26, chh = 20;
  const userCols = [CY, AM, VI, GR];
  D.text(ctx, 'frekans (alt taşıyıcı) ↑', rgX, rgY - 10, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.52)' });
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const cellX = rgX + c * cw, cellY = rgY + (rows - 1 - r) * chh;
    const user = (Math.floor(r / 3) + Math.floor((c + Math.floor(t * 0.8)) / 3)) % 4;
    const empty = rand(r * 9.1 + c * 3.3 + r * c) > 0.82;
    D.roundRect(ctx, cellX + 1, cellY + 1, cw - 2, chh - 2, 3);
    ctx.fillStyle = empty ? 'rgba(255,255,255,0.035)' : withAlpha(userCols[user], 0.62); ctx.fill();
  }
  D.text(ctx, 'zaman →', rgX + cols * cw, rgY + rows * chh + 16, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
  // lejant — PAPR kutusundan tamamen ayrı
  ['Kullanıcı 1', 'Kullanıcı 2', 'Kullanıcı 3', 'Kullanıcı 4'].forEach((l, i) => {
    const yy = rgY + 8 + i * 24;
    D.roundRect(ctx, BR.x + 332, yy - 7, 15, 11, 3); ctx.fillStyle = userCols[i]; ctx.fill();
    D.text(ctx, l, BR.x + 356, yy + 2, { size: 11.2, family: 'mono', color: 'rgba(218,232,249,0.74)' });
  });
  D.text(ctx, 'LTE / 5G / Wi-Fi kaynak blokları', BR.x + 332, rgY + 106, { size: 10.6, family: 'mono', weight: 600, color: a });
  // PAPR notu
  D.panel(ctx, BR.x + 324, BR.y + 184, BR.w - 344, 68, { fill: 'rgba(255,122,107,0.07)', stroke: withAlpha(RED, 0.28), r: 11 });
  D.text(ctx, 'PAPR ↑', BR.x + 338, BR.y + 204, { size: 11, family: 'mono', weight: 600, color: '#ffb1a8' });
  D.paragraph(ctx, 'Çok taşıyıcı aynı fazda toplanınca tepe/ortalama güç yükselir; PA doğrusallık payı ister.', BR.x + 338, BR.y + 220, BR.w - 372, { size: 10.2, weight: 500, color: 'rgba(255,210,204,0.74)', lh: 1.38, maxLines: 2 });
  D.text(ctx, 'OFDM: Wi-Fi, LTE/5G, DVB, DSL’in ortak omurgası.', BR.x + 20, BR.y + BR.h - 12, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(212,227,246,0.56)' });
}

// ---------- Sahne 5: Spread Spectrum & CDMA ----------
function walsh(n, len) {
  const row = [];
  for (let i = 0; i < len; i++) { let v = 1, x = i & n; while (x) { v = -v; x &= x - 1; } row.push(v); }
  return row;
}
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Spread Spectrum & CDMA', 'Sinyali gürültünün altına yay, alıcıda aynı kodla geri topla. CDMA’de kullanıcılar aynı bandı dik kodlarla paylaşır.');
  const GR = '#6ee7a8', AM = '#fbbf24', VI = '#a78bfa';
  // Sol üst: DSSS
  const L = { x: 44, y: 214, w: 854, h: 310 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DSSS — DOĞRUDAN DİZİLİ YAYILI SPEKTRUM', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const x0 = L.x + 24, x1 = L.x + L.w - 24, ww = x1 - x0;
  // satır 1: veri (yavaş: 1 0 1) + çip (hızlı) → aynı çip hızıyla gerçek çarpım b(t)·c(t)
  const dsssBits = [1, -1, 1];
  const dataAt = (uu) => dsssBits[Math.min(2, Math.floor(uu * 3))];
  const chipRate = 18;
  const chipAt = (uu) => { const i = Math.floor(uu * chipRate + t * 1.4); return ((i * 2654435761) >>> 0) % 2 ? 1 : -1; };
  D.text(ctx, 'veri  b(t)  (yavaş)', x0, L.y + 62, { size: 11, family: 'mono', weight: 600, color: GR });
  D.plot(ctx, dataAt, { x: x0 + 150, y: L.y + 58, w: ww - 150, amp: -14, color: GR, lw: 2.2, samples: 180 });
  D.text(ctx, 'çip  c(t)  (hızlı)', x0, L.y + 94, { size: 11, family: 'mono', weight: 600, color: CY });
  D.plot(ctx, chipAt, { x: x0 + 150, y: L.y + 90, w: ww - 150, amp: -14, color: CY, lw: 1.8, samples: 420 });
  // satır 2: yayılmış sinyal b(t)·c(t) + jammer
  D.panel(ctx, x0, L.y + 118, ww, 118, { fill: 'rgba(4,8,15,0.62)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'HAVADA: b(t)·c(t) yayılmış sinyal + güçlü dar bant girişimi (jammer)', x0 + 14, L.y + 140, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(218,232,249,0.62)' });
  const syc = L.y + 190;
  D.plot(ctx, (uu) => dataAt(uu) * chipAt(uu) * 0.52, { x: x0 + 16, y: syc, w: ww - 32, amp: -28, color: withAlpha(CY, 0.78), lw: 1.6, samples: 480 });
  D.plot(ctx, (uu) => 0.9 * Math.sin(TAU * 18 * uu - t * 3) * (0.5 + 0.5 * Math.max(0, Math.sin(TAU * 0.7 * uu + t * 0.6))), { x: x0 + 16, y: syc, w: ww - 32, amp: -30, color: AM, lw: 2.4, samples: 300, glow: 7 });
  D.text(ctx, 'jammer', x1 - 26, syc - 34, { size: 11, family: 'mono', weight: 600, color: AM, align: 'right' });
  D.text(ctx, 'yayılmış sinyal', x0 + 26, syc + 34, { size: 11, family: 'mono', weight: 600, color: CY });
  // alt: korelasyon sonucu — gerçek b(t) bitleriyle (1 0 1) birebir uyumlu!
  D.text(ctx, 'ALICI: aynı çiple korelasyon → enerji dar tepeye toplanır', x0, L.y + 258, { size: 10.6, family: 'mono', weight: 600, color: GR });
  dsssBits.forEach((bv, k) => {
    D.roundRect(ctx, x0 + k * 42, L.y + 268, 34, 18, 4); ctx.fillStyle = withAlpha(GR, bv > 0 ? 0.78 : 0.34); ctx.fill();
    D.text(ctx, bv > 0 ? '1' : '0', x0 + 17 + k * 42, L.y + 278, { size: 10.6, family: 'mono', weight: 700, color: bv > 0 ? '#06110c' : GR, align: 'center', baseline: 'middle' });
  });
  D.text(ctx, 'G_p = çip hızı / bit hızı → ör. 31 çip/bit = 14,9 dB', x1, L.y + 279, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(232,242,253,0.84)', align: 'right' });
  D.text(ctx, 'İşleme kazancı kadar girişim bastırılır; sinyal gürültünün altında saklanabilir. GPS, IS-95, eski 802.11b, LoRa (CSS) bu ailededir.', x0, L.y + 301, { size: 11, family: 'body', color: 'rgba(212,227,246,0.56)', maxWidth: ww });

  // Sağ üst: FHSS zaman-frekans ızgarası
  const R = { x: 920, y: 214, w: 636, h: 310 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'FHSS — TAŞIYICI DESENLE FREKANSLAR ARASINDA ATLAR', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const hx = R.x + 76, hy = R.y + 72, hw = R.w - 100, hh = 188, chN = 9, hopN = 14, cw = hw / hopN, chh = hh / chN;
  // jammer bantları
  const jammed = new Set([2, 6]);
  [2, 6].forEach((ch) => { ctx.fillStyle = 'rgba(255,122,107,0.16)'; ctx.fillRect(hx, hy + (chN - 1 - ch) * chh, hw, chh); });
  for (let r = 0; r < chN; r++) for (let c = 0; c < hopN; c++) {
    D.roundRect(ctx, hx + c * cw + 1.5, hy + (chN - 1 - r) * chh + 1.5, cw - 3, chh - 3, 4);
    ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
  }
  // atlama deseni (jammer bandına denk gelen nadir atlamalar kırmızıyla işaretlenir!)
  let prev = null;
  for (let c = 0; c < hopN; c++) {
    const ch = Math.floor(rand(c * 4.71 + 2.3) * chN);
    const hit = jammed.has(ch);
    const px = hx + (c + 0.5) * cw, py = hy + (chN - 1 - ch + 0.5) * chh;
    if (prev) { D.line(ctx, prev[0], prev[1], px, py, { color: withAlpha(CY, 0.45), lw: 1.5, dash: [3, 3] }); }
    const now = mod(t * 0.32, hopN);
    const pulse = Math.max(0, 1 - Math.abs(now - c - 0.5) / 0.8);
    const hCol = hit ? RED : (pulse > 0.3 ? AM : CY);
    D.roundRect(ctx, px - cw * 0.36, py - chh * 0.32, cw * 0.72, chh * 0.64, 4); ctx.fillStyle = withAlpha(hCol, 0.52 + 0.44 * pulse); ctx.fill();
    prev = [px, py];
  }
  D.text(ctx, 'frekans ↑', R.x + 14, hy + 14, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.52)' });
  D.text(ctx, 'zaman →', hx + hw, hy + hh + 16, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
  D.tag(ctx, hx + hw, R.y + 52, 'kırmızı: girişimli kanallar — çoğu atlama temiz geçer', { color: '#ffb7b0', bg: 'rgba(8,13,24,0.86)', border: withAlpha(RED, 0.3), size: 9.8, align: 'right', upper: false, ls: 0.15 });
  D.text(ctx, 'Bluetooth ve askeri telsizler atlamalı spektrum kullanır; dar bantlı girişim yalnızca nadir atlamaları etkiler.', R.x + 22, R.y + R.h - 12, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.56)', maxWidth: R.w - 44 });

  // Alt: CDMA
  const B = { x: 44, y: 540, w: 1512, h: 224 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'CDMA — AYNI BANT, AYNI ZAMAN, DİK KODLAR', B.x + 22, B.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const users = [{ n: 'A', bits: [1, -1, 1], col: CY }, { n: 'B', bits: [-1, 1, 1], col: AM }, { n: 'C', bits: [1, 1, -1], col: VI }];
  const codes = [walsh(0, 4), walsh(1, 4), walsh(2, 4)]; // ortogonal 4-çipli kodlar
  const ux = B.x + 26, uy = B.y + 52, rowH = 38, chipW = 21;
  // kompozit Kod uzayı
  const sumChips = [];
  for (let s = 0; s < 3; s++) for (let ci = 0; ci < 4; ci++) sumChips.push(users.reduce((sum, usr, k) => sum + usr.bits[s] * codes[k][ci], 0));
  users.forEach((usr, k) => {
    const yy = uy + k * rowH;
    D.text(ctx, `${usr.n}`, ux, yy + 18, { size: 14, family: 'mono', weight: 700, color: usr.col });
    D.text(ctx, `veri: ${usr.bits.map((v) => (v > 0 ? '1' : '0')).join(' ')}`, ux + 22, yy + 18, { size: 10.8, family: 'mono', color: 'rgba(214,229,248,0.62)' });
    for (let s = 0; s < 3; s++) for (let ci = 0; ci < 4; ci++) {
      const val = usr.bits[s] * codes[k][ci], bx0 = ux + 108 + (s * 4 + ci) * chipW;
      D.roundRect(ctx, bx0, yy, chipW - 2, 26, 3); ctx.fillStyle = withAlpha(usr.col, val > 0 ? 0.78 : 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(usr.col, 0.48); ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, val > 0 ? '+' : '−', bx0 + (chipW - 2) / 2, yy + 14, { size: 11.5, family: 'mono', weight: 700, color: val > 0 ? '#07101a' : usr.col, align: 'center', baseline: 'middle' });
    }
  });
  // kod etiketleri
  D.text(ctx, 'Her kullanıcı 4 çipli dik kodla çarpılır: A=++++, B=+−+−, C=++−−', ux + 108, B.y + 176, { size: 10.8, family: 'mono', color: 'rgba(212,227,246,0.58)' });
  // kompozit
  const mx = ux + 440;
  D.line(ctx, mx - 16, uy - 12, mx - 16, uy + 100, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.text(ctx, 'TOPLAM (havada)', mx, uy - 2, { size: 10.4, family: 'mono', weight: 600, color: GR });
  sumChips.forEach((v, i) => {
    const yy = uy + 44, xx = mx + (i % 12) * 20, ro = Math.floor(i / 12);
    D.roundRect(ctx, xx, yy + ro * 34, 17, 26, 3); ctx.fillStyle = v === 0 ? 'rgba(255,255,255,0.06)' : withAlpha(GR, 0.2 + 0.18 * Math.abs(v)); ctx.fill();
    D.text(ctx, v === 0 ? '0' : (v > 0 ? `+${v}` : `${v}`), xx + 8.5, yy + ro * 34 + 14, { size: 9.5, family: 'mono', weight: 600, color: v === 0 ? 'rgba(255,255,255,0.36)' : '#dff8e9', align: 'center', baseline: 'middle' });
  });
  // alıcı korelasyon
  const rx = B.x + 1008;
  D.line(ctx, rx - 26, uy - 12, rx - 26, uy + 104, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.text(ctx, 'ALICI: her kullanıcı kendi koduyla korele eder', rx - 10, uy - 2, { size: 10.4, family: 'mono', weight: 600, color: GR });
  users.forEach((usr, k) => {
    const yy = uy + 26 + k * 34;
    D.text(ctx, `kullanıcı ${usr.n}`, rx - 8, yy + 13, { size: 11, family: 'mono', weight: 600, color: usr.col });
    // çubuk: korelasyon sonucu
    const bitsOut = usr.bits.map((bt, s) => { let acc = 0; for (let ci = 0; ci < 4; ci++) acc += sumChips[s * 4 + ci] * codes[k][ci]; return acc / 4; });
    bitsOut.forEach((v, s) => {
      const xx = rx + 84 + s * 44;
      D.roundRect(ctx, xx, yy, 36, 26, 5); ctx.fillStyle = withAlpha(usr.col, v > 0.5 ? 0.8 : 0.24); ctx.fill();
      D.text(ctx, v > 0.5 ? '1' : '0', xx + 18, yy + 14, { size: 13, family: 'mono', weight: 700, color: v > 0.5 ? '#07101a' : usr.col, align: 'center', baseline: 'middle' });
    });
    D.text(ctx, `→ ${bitsOut.map((v) => (v > 0.5 ? '1' : '0')).join(' ')}`, rx + 224, yy + 15, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(224,237,252,0.76)' });
  });
  D.text(ctx, 'UMTS/WCDMA (3G) bu ilkeyi geniş bant CDMA ile kullandı. Sorun: yakın-uzak etkisi → hızlı güç kontrolü şart.', B.x + B.w - 22, B.y + B.h - 12, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(212,227,246,0.56)', align: 'right' });
}

// ---------- Sahne 6: MIMO & Hüzmeleme ----------
function scene6(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('MIMO ve Hüzmeleme: Mekânı Da Kullanmak', 'Çok yollu dağınıklık lanet değil, kaynaktır. Çoklu antenler paralel akışlar, çeşitleme veya yönlü hüzme sağlar.');
  const GR = '#6ee7a8', AM = '#fbbf24', VI = '#a78bfa';
  // Sol: 4x4 MIMO
  const L = { x: 44, y: 214, w: 724, h: 318 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, '4×4 MIMO — AYNI FREKANS VE ZAMANDA 4 PARALEL AKIŞ', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const txX = L.x + 90, rxX = L.x + 622, rowY = [L.y + 96, L.y + 140, L.y + 184, L.y + 228];
  const cols = [CY, AM, VI, GR];
  for (let i = 0; i < 4; i++) {
    D.roundRect(ctx, txX - 26, rowY[i] - 10, 26, 20, 6); ctx.fillStyle = withAlpha(cols[i], 0.55); ctx.fill();
    D.text(ctx, `Tx${i + 1}`, txX - 13, rowY[i] + 28, { size: 10.5, family: 'mono', weight: 600, color: cols[i], align: 'center' });
    D.roundRect(ctx, rxX, rowY[i] - 10, 26, 20, 6); ctx.fillStyle = withAlpha(cols[i], 0.2); ctx.fill(); ctx.strokeStyle = cols[i]; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, `Rx${i + 1}`, rxX + 13, rowY[i] + 28, { size: 10.5, family: 'mono', weight: 600, color: cols[i], align: 'center' });
  }
  // çok yollu akışlar
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const x1 = txX, x2 = rxX, y1 = rowY[i], y2 = rowY[j];
      const bend = (j - i) * 34 + (i - 1.5) * 10;
      ctx.save(); ctx.globalAlpha = 0.25 + 0.3 * Math.abs(Math.sin(i * 2.1 + j));
      ctx.strokeStyle = cols[i]; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(lerp(x1, x2, 1 / 3), y1 + bend, lerp(x1, x2, 2 / 3), y2 - bend, x2, y2); ctx.stroke(); ctx.restore();
      const s = mod(t * 0.25 + i * 0.21 + j * 0.13, 1);
      const px = lerp(x1, x2, s), py = (1 - s) ** 3 * y1 + 3 * (1 - s) ** 2 * s * (y1 + bend) + 3 * (1 - s) * s * s * (y2 - bend) + s ** 3 * y2;
      D.glowDot(ctx, px, py, 3.2, cols[i], 10, Math.min(1, s * 8, (1 - s) * 8) * 0.9);
    }
  }
  D.text(ctx, 'Her alıcı anten tüm vericilerden gelen karışımı duyar; kanal matrisi H çözülerek 4 akış ayrılır.', L.x + 22, L.y + L.h - 16, { size: 12, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ: hüzmeleme (gerçek dizi merkezinden doğan ULA dizi faktörü + faz yönlendirmeli dalga cepheleri!)
  const R = { x: 790, y: 214, w: 762, h: 318 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'HÜZMELEME — FAZ KAYDIRMA İLE YÖNLÜ KAZANÇ', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const ax = R.x + 86, ay = R.y + 174, arrX = ax + 28, N = 8, sep = 16;
  const phi0 = 0.28 * Math.sin(t * 0.55); // hedef yön (rad)
  const targetDist = 330;
  // gerçek N=8, d=λ/2 doğrusal dizi faktörü (ana lob + gerçek yan loblar ve sıfırlar!)
  const kd = Math.PI;
  const af = (ph) => { const psi = kd * (Math.sin(ph) - Math.sin(phi0)); if (Math.abs(Math.sin(psi / 2)) < 1e-8) return 1; return Math.abs(Math.sin(N * psi / 2) / (N * Math.sin(psi / 2))); };
  ctx.save();
  D.roundRect(ctx, R.x + 2, R.y + 38, R.w - 4, R.h - 66, 16); ctx.clip();
  ctx.translate(arrX, ay);
  ctx.beginPath(); ctx.moveTo(0, 0);
  for (let i = 0; i <= 200; i++) {
    const ph = -Math.PI * 0.48 + (i / 200) * Math.PI * 0.96;
    const rr = af(ph) * (targetDist - 12);
    ctx.lineTo(Math.cos(ph) * rr, Math.sin(ph) * rr);
  }
  ctx.closePath();
  const pg = ctx.createRadialGradient(0, 0, 8, 0, 0, targetDist);
  pg.addColorStop(0, withAlpha(a, 0.34)); pg.addColorStop(0.65, withAlpha(a, 0.14)); pg.addColorStop(1, withAlpha(a, 0.03));
  ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.72); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // anten dizisi (dikey) + faz kaydırmalı yapıcı dalga cepheleri
  for (let n = 0; n < N; n++) {
    const yy = ay - (N - 1) * sep / 2 + n * sep;
    D.line(ctx, ax, yy, arrX, yy, { color: 'rgba(220,232,248,0.5)', lw: 2 });
    D.glowDot(ctx, arrX, yy, 4.2, AM, 10, 0.9);
    for (let k = 0; k < 2; k++) {
      const rr = 12 + k * 20 + mod(t * 28 - n * Math.sin(phi0) * 14, 24);
      ctx.save(); ctx.globalAlpha = clamp(0.38 * (1 - rr / 64), 0.04, 0.38); ctx.strokeStyle = AM; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(arrX, yy, rr, phi0 - 0.52, phi0 + 0.52); ctx.stroke(); ctx.restore();
    }
  }
  D.text(ctx, `${N} elemanlı dizi`, ax + 18, ay - (N - 1) * sep / 2 - 18, { size: 11, family: 'mono', weight: 600, color: AM, align: 'center' });
  // hedef telefon (tam hüzme ekseninde)
  const phx = arrX + Math.cos(phi0) * targetDist, phy = ay + Math.sin(phi0) * targetDist;
  D.line(ctx, arrX, ay, phx, phy, { color: withAlpha(AM, 0.38), lw: 1.4, dash: [5, 5] });
  D.glowDot(ctx, phx, phy, 6, CY, 16, 1);
  D.roundRect(ctx, phx - 9, phy - 16, 18, 30, 4); ctx.fillStyle = D.mix('#081019', CY, 0.3); ctx.fill(); ctx.strokeStyle = CY; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'kullanıcı', phx, phy + 28, { size: 11, family: 'mono', weight: 600, color: CY, align: 'center' });
  D.text(ctx, `hüzme yönü θ ≈ ${fmt(-phi0 * 180 / Math.PI, 0)}°`, phx + 18, phy - 18, { size: 12, family: 'mono', weight: 600, color: AM });
  D.text(ctx, 'Dizi kazancı ≈ N = 8 → +9 dB (64 eleman → +18 dB)', R.x + R.w - 22, R.y + 52, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(232,242,253,0.78)', align: 'right' });
  D.text(ctx, 'Her elemanın fazı kaydırılarak dalgalar hedef yönde yapıcı, diğer yönlerde yıkıcı girişim yapar. Kullanıcı hareket ettikçe hüzme izler.', R.x + 22, R.y + R.h - 14, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Alt: üç ilke + bedel
  const cards = [
    ['ÇEŞİTLEME', 'Aynı veri, farklı yollar', 'Sönümlenmeye karşı güvenilirlik; kazanç N_t·N_r. Hata olasılığı düşer, hız artmaz.', GR],
    ['UZAYSAL ÇOĞULLAMA', 'Paralel veri akışları', 'Kapasite ≈ min(N_t, N_r) kat (yüksek SNR): 4×4 → 4×, 64T64R massive MIMO → onlarca kat.', a],
    ['HÜZMELEME', 'Enerjiyi hedefe odakla', 'Dizi kazancı N, dar hüzme; mmWave’de yol kaybını telafi eder, çok kullanıcılı MIMO’yu mümkün kılar.', AM],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 44 + i * 508, y = 548, w = 492, h = 152;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    D.roundRect(ctx, x + 18, y + 20, 4, 40, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, k, x + 34, y + 30, { size: 10.5, family: 'mono', weight: 600, color: c, ls: 1.05 });
    D.text(ctx, v, x + 34, y + 62, { size: 21, family: 'display', weight: 600, color: '#f4f8fd', ls: -0.2 });
    D.paragraph(ctx, s, x + 34, y + 92, w - 68, { size: 12.8, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.48, maxLines: 2 });
  });
  D.text(ctx, 'Bedeli: kanal kestirme (pilotlar), anten/RF zinciri maliyeti, işlem gücü ve tüketim. MIMO sihir değil, mühendislik takasıdır.', 44, 742, { size: 13, family: 'body', weight: 500, color: 'rgba(212,227,246,0.6)' });
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else if (E.sc === 4) scene5(E);
  else scene6(E);
}
