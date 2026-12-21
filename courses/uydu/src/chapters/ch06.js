// Bölüm 06 — Modülasyon ve Kodlama Uyduda (4 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- s1 DVB-S2 / MODCOD ------------------------------------------------------
const CONSTS = [
  { n: 'QPSK', bits: 2, pts: [[-1, -1], [-1, 1], [1, -1], [1, 1]], c: '#5ad7e8', eff: '1,5 bit/s/Hz (3/4, α=.2)', es: '≈ 4,0 dB' },
  { n: '8PSK', bits: 3, pts: Array.from({ length: 8 }, (_, i) => [Math.cos(i * TAU / 8 + 0.2), Math.sin(i * TAU / 8 + 0.2)]), c: '#6ee7a8', eff: '2,2 bit/s/Hz (2/3)', es: '≈ 6,6 dB' },
  { n: '16APSK', bits: 4, pts: [[...Array.from({ length: 4 }, (_, i) => [1.45 * Math.cos(i * TAU / 4 + 0.3), 1.45 * Math.sin(i * TAU / 4 + 0.3)]), ...Array.from({ length: 12 }, (_, i) => [0.78 * Math.cos(i * TAU / 12), 0.78 * Math.sin(i * TAU / 12)])]].flat(), c: '#f6b64e', eff: '2,9 bit/s/Hz (3/4)', es: '≈ 10,2 dB' },
  { n: '32APSK', bits: 5, pts: [[...Array.from({ length: 4 }, (_, i) => [1.62 * Math.cos(i * TAU / 4 + 0.4), 1.62 * Math.sin(i * TAU / 4 + 0.4)]), ...Array.from({ length: 12 }, (_, i) => [1.06 * Math.cos(i * TAU / 12 + 0.1), 1.06 * Math.sin(i * TAU / 12 + 0.1)]), ...Array.from({ length: 16 }, (_, i) => [0.56 * Math.cos(i * TAU / 16), 0.56 * Math.sin(i * TAU / 16)])]].flat(), c: '#c4b5fd', eff: '3,7 bit/s/Hz (3/4)', es: '≈ 13,0 dB' },
];

function drawConstellation(ctx, cx, cy, rad, c, t, active, idx) {
  D.circle(ctx, cx, cy, rad, { fill: 'rgba(4,8,16,0.6)', stroke: withAlpha(c.c, active ? 0.5 : 0.18), lw: active ? 1.8 : 1.2 });
  D.line(ctx, cx - rad, cy, cx + rad, cy, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.line(ctx, cx, cy - rad, cx, cy + rad, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  c.pts.forEach((p, i) => {
    const x = cx + p[0] * rad * 0.72, y = cy - p[1] * rad * 0.72;
    D.circle(ctx, x, y, active ? 3.2 : 2.5, { fill: c.c, alpha: active ? 0.95 : 0.5 });
    if (active) {
      // gürültü bulutu
      for (let k = 0; k < 4; k++) {
        const nx = x + Math.sin(t * (2.1 + k * 0.7) + i * 1.7 + k) * 7.5;
        const ny = y + Math.cos(t * (1.7 + k * 0.5) + i * 2.3 + k) * 7.5;
        D.circle(ctx, nx, ny, 1.3, { fill: '#fff', alpha: 0.28 });
      }
    }
  });
  if (active) {
    // örneklenen sembol
    const p = c.pts[Math.floor(mod(t * 1.4 + idx, c.pts.length))];
    const sx = cx + p[0] * rad * 0.72 + Math.sin(t * 4.2 + idx) * 5, sy = cy - p[1] * rad * 0.72 + Math.cos(t * 3.6 + idx) * 5;
    D.glowDot(ctx, sx, sy, 4, '#fff', 12, 0.95);
    D.circle(ctx, cx + p[0] * rad * 0.72, cy - p[1] * rad * 0.72, 9, { stroke: withAlpha('#fff', 0.45), lw: 1.2 });
  }
}

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('DVB-S2: Uydunun Ortak Dili', 'QPSK → 32APSK, BCH + LDPC: her MODCOD veri hızı ile dayanıklılık arasında seçim sunar.');
  // Sol: 4 takımyıldız
  const L = { x: 70, y: 186, w: 780, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'DVB-S2 TAKIMYILDIZ KADEMELERİ (I/Q DÜZLEMİ)', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const active = Math.floor(mod(t * 0.28, 4));
  CONSTS.forEach((c, i) => {
    const cx = L.x + 32 + (i % 2) * 360 + 148, cy = L.y + 94 + Math.floor(i / 2) * 224 + 130;
    D.panel(ctx, L.x + 24 + (i % 2) * 360, L.y + 64 + Math.floor(i / 2) * 224, 344, 200, {
      fill: i === active ? D.mix('#0a1222', c.c, 0.12) : 'rgba(255,255,255,0.024)',
      stroke: withAlpha(c.c, i === active ? 0.5 : 0.14), r: 16,
    });
    drawConstellation(ctx, cx, cy, 74, c, t, i === active, i);
    D.text(ctx, c.n, L.x + 44 + (i % 2) * 360, L.y + 92 + Math.floor(i / 2) * 224, { size: 16, family: 'display', weight: 600, color: i === active ? c.c : 'rgba(232,242,254,0.8)' });
    D.text(ctx, `${c.bits} bit/sembol`, L.x + 44 + (i % 2) * 360, L.y + 112 + Math.floor(i / 2) * 224, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    D.text(ctx, `eşik ${c.es}`, L.x + 350 + (i % 2) * 360, L.y + 112 + Math.floor(i / 2) * 224, { size: 10, family: 'mono', weight: 600, color: withAlpha(c.c, 0.8), align: 'right' });
  });
  D.text(ctx, 'Küçük kademe (QPSK) yağmurda sağlam; büyük kademe (32APSK) berrak havada yüksek hız.', L.x + 24, L.y + 526, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ panel
  const P = { x: 884, y: 178, w: 646, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'MODCOD: VERİ HIZI ↔ DAYANIKLILIK', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'R_b = R_s · log₂ M · R_c', P.x + 26, P.y + 76, { size: 29, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
  D.text(ctx, 'B = R_s (1 + α)  ·  α = 0,20 / 0,25 / 0,35', P.x + 26, P.y + 114, { size: 14, family: 'mono', weight: 600, color: b });
  D.line(ctx, P.x + 26, P.y + 136, P.x + P.w - 26, P.y + 136, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.text(ctx, 'SPEKTRAL VERİM ve GEREKEN Es/N₀ (QEF, AWGN)', P.x + 26, P.y + 162, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.7 });
  const rows = [
    { l: 'QPSK 1/2', eff: 0.8, es: 1.0, c: '#5ad7e8' },
    { l: 'QPSK 3/4', eff: 1.2, es: 4.0, c: '#5ad7e8' },
    { l: '8PSK 2/3', eff: 1.6, es: 6.6, c: '#6ee7a8' },
    { l: '16APSK 3/4', eff: 2.4, es: 10.2, c: '#f6b64e' },
    { l: '32APSK 3/4', eff: 3.0, es: 13.0, c: '#c4b5fd' },
  ];
  rows.forEach((r, i) => {
    const y = P.y + 186 + i * 54;
    D.text(ctx, r.l, P.x + 28, y + 18, { size: 12, family: 'mono', weight: 600, color: r.c });
    D.roundRect(ctx, P.x + 140, y + 6, 240, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, P.x + 140, y + 6, 240 * (r.eff / 3.2) * (0.96 + 0.04 * Math.sin(t * 2 + i)), 14, 7); ctx.fillStyle = withAlpha(r.c, 0.82); ctx.fill();
    D.text(ctx, `${r.eff.toFixed(1)} bit/s/Hz`, P.x + 394, y + 18, { size: 10.4, family: 'mono', color: 'rgba(232,242,254,0.8)' });
    D.text(ctx, `Es/N₀ ≥ ${r.es.toFixed(1)} dB`, P.x + P.w - 28, y + 18, { size: 10.8, family: 'mono', weight: 600, color: r.c, align: 'right' });
  });
  // Canlı örnek hesap
  const cur = CONSTS[active];
  const rs = 27.5; // Msym/s
  const log2M = cur.bits;
  const rc = active === 0 ? 0.75 : active === 1 ? 0.6667 : active === 2 ? 0.75 : 0.75;
  const rb = rs * log2M * rc;
  D.panel(ctx, P.x + 24, P.y + 460, P.w - 48, 86, { fill: D.mix('#0a1222', cur.c, 0.1), stroke: withAlpha(cur.c, 0.34), r: 14 });
  D.text(ctx, `AKTİF KADEME · ${cur.n} · R_s = 27,5 Msym/s · R_c = ${rc.toFixed(2)}`, P.x + 42, P.y + 486, { size: 10.2, family: 'mono', weight: 600, color: cur.c });
  D.text(ctx, `R_b = 27,5 × ${log2M} × ${rc.toFixed(2)} = ${rb.toFixed(1)} Mbit/s`, P.x + 42, P.y + 524, { size: 21, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.3 });
}

// --- s2 LDPC ----------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('LDPC: Shannon Sınırına Yarım Desibel', 'Seyrek çizge üzerinde mesaj geçirimi: denetim düğümleri pariteyi, bit düğümleri güveni günceller.');
  // Sol: Tanner çizgesi
  const L = { x: 70, y: 186, w: 700, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'LDPC TANNER ÇİZGESİ · YİNELEMELİ MESAJ GEÇİRİMİ', L.x + 24, L.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1 });
  const checks = Array.from({ length: 4 }, (_, i) => ({ x: L.x + 110 + i * 160, y: L.y + 132 }));
  const vars = Array.from({ length: 8 }, (_, i) => ({ x: L.x + 64 + i * 82, y: L.y + 408 }));
  const edges = [[0, 0], [0, 2], [0, 5], [1, 1], [1, 2], [1, 5], [1, 7], [2, 0], [2, 3], [2, 4], [2, 6], [3, 1], [3, 3], [3, 4], [3, 6], [3, 7]];
  // Kenarlar
  edges.forEach(([ci, vi]) => D.line(ctx, checks[ci].x, checks[ci].y + 20, vars[vi].x, vars[vi].y - 18, { color: 'rgba(160,200,255,0.18)', lw: 1.4 }));
  // Mesaj paketleri (çift yönlü, farklı zamanlarda)
  const iter = Math.floor(t * 0.9) % 40 + 1;
  edges.forEach(([ci, vi], e) => {
    const c = checks[ci], v = vars[vi];
    for (let dir = 0; dir < 2; dir++) {
      const ph = mod(t * 0.55 + e * 0.07 + dir * 0.5, 1);
      const p = dir === 0 ? ph : 1 - ph;
      const px = lerp(c.x, v.x, p), py = lerp(c.y + 20, v.y - 18, p);
      D.circle(ctx, px, py, 2.8, { fill: dir === 0 ? b : '#f6b64e', alpha: Math.min(1, ph * 6, (1 - ph) * 6) * 0.86 });
    }
  });
  // Denetim düğümleri
  checks.forEach((c, i) => {
    D.roundRect(ctx, c.x - 22, c.y - 20, 44, 40, 8); ctx.fillStyle = 'rgba(12,24,44,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, '⊕', c.x, c.y + 7, { size: 22, family: 'mono', weight: 600, color: b, align: 'center' });
    D.text(ctx, `c${i + 1}`, c.x, c.y - 30, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  });
  // Bit düğümleri
  vars.forEach((v, i) => {
    const conf = 0.35 + 0.65 * clamp(t * 0.12 - i * 0.08, 0, 1);
    D.circle(ctx, v.x, v.y, 17, { fill: 'rgba(12,24,44,0.95)', stroke: withAlpha(conf > 0.8 ? '#6ee7a8' : '#f6b64e', 0.75), lw: 2 });
    D.text(ctx, i % 2 === 0 ? '0' : '1', v.x, v.y + 5, { size: 13, family: 'mono', weight: 700, color: conf > 0.8 ? '#6ee7a8' : '#ffd166', align: 'center' });
    D.text(ctx, `${Math.round(conf * 100)}%`, v.x, v.y + 34, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  });
  D.text(ctx, '⊕ = çift parite denetimi (XOR = 0)', L.x + 24, L.y + 92, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  D.text(ctx, `yineleme turu: ${iter} · yumuşak karar LLᵣ mesajları`, L.x + 24, L.y + 506, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'BCH dış kodu kalan seyrek hataları yakalar (error floor).', L.x + 24, L.y + 526, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });

  // Sağ: BER waterfall
  const P = { x: 800, y: 178, w: 730, h: 356 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'BER ŞELALESİ · AWGN (ŞEMATİK)', P.x + 24, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const gx = P.x + 78, gy = P.y + 54, gw = P.w - 114, gh = 214;
  const xOf = (db) => gx + (db / 6) * gw;
  const yOf = (ber) => gy + (clamp((Math.log10(Math.max(1e-7, ber)) + 7), 0, 7) / 7) * gh;
  for (let e = -1; e >= -7; e--) {
    const yy = yOf(Math.pow(10, e));
    D.line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `1e${e}`, gx - 8, yy, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right', baseline: 'middle' });
  }
  for (let d = 0; d <= 6; d++) {
    const xx = xOf(d);
    D.line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.04)', lw: 1 });
    D.text(ctx, `${d}`, xx, gy + gh + 20, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  }
  D.text(ctx, 'Eb/N₀ (dB)', gx + gw, gy + gh + 38, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right' });
  // Kodlanmamış QPSK/BPSK eğrisi (erfc yaklaşımı) ve LDPC waterfall (şematik)
  const erfc = (x) => {
    const t = 1 / (1 + 0.3275911 * x);
    const poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
    return poly * Math.exp(-x * x);
  };
  const berUncoded = (db) => 0.5 * erfc(Math.sqrt(Math.pow(10, db / 10)));
  const berLdpc = (db) => { const sig = 1 / (1 + Math.exp(-(db - 1.05) / 0.085)); return Math.max(1e-7, Math.pow(10, -1.2 - 5.8 * sig)); };
  const ptsUn = [], ptsLdpc = [];
  for (let i = 0; i <= 100; i++) {
    const db = (i / 100) * 6;
    ptsUn.push([xOf(db), yOf(berUncoded(db))]);
    ptsLdpc.push([xOf(db), yOf(berLdpc(db))]);
  }
  D.polygon(ctx, ptsUn, { fill: null, closed: false, stroke: 'rgba(255,155,106,0.7)', lw: 2, dash: [6, 5] });
  D.polygon(ctx, ptsLdpc, { fill: null, closed: false, stroke: b, lw: 3 });
  D.text(ctx, 'kodlanmamış QPSK', xOf(4.9), yOf(0.0008), { size: 10.4, family: 'mono', weight: 600, color: '#ffb18c', align: 'right' });
  D.text(ctx, 'LDPC 1/2', xOf(2.8), yOf(0.00002), { size: 10.8, family: 'mono', weight: 700, color: b });
  // Dikey eşik
  D.line(ctx, xOf(1.0), gy, xOf(1.0), gy + gh, { color: withAlpha('#6ee7a8', 0.55), lw: 1.4, dash: [4, 5] });
  D.text(ctx, 'eşik ≈ 1,0 dB', xOf(1.05), gy + 14, { size: 9.8, family: 'mono', weight: 600, color: '#6ee7a8' });
  // Canlı nokta
  const dbNow = 0.8 + 1.9 * (0.5 + 0.5 * Math.sin(t * 0.5));
  const xNow = xOf(dbNow);
  const berNow = berLdpc(dbNow);
  D.line(ctx, xNow, gy, xNow, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1 });
  D.glowDot(ctx, xNow, yOf(berNow), 5, b, 14, 1);

  // Sağ alt: kartlar
  const cards = [
    ['KOD ORANI', '1/2 → 3/4', 'Düşük oran daha çok düzeltme, daha az faydalı veri'],
    ['SHANNON SINIRI', 'Eb/N₀ > ln 2 ≈ 0,693 (−1,59 dB)', 'Sonsuz bant genişliğinde teorik alt sınır'],
    ['LDPC + BCH', '≈ 0,5–1 dB açıklık', 'DVB-S2, 5G NR, Wi-Fi 6/7 FEC zinciri'],
  ];
  cards.forEach((c, i) => {
    const xx2 = P.x + 24 + i * 232, yy = 550;
    D.panel(ctx, xx2, yy, 220, 88, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, c[0], xx2 + 14, yy + 22, { size: 9.4, family: 'mono', weight: 600, color: b, ls: 0.7 });
    D.text(ctx, c[1], xx2 + 14, yy + 44, { size: 12.6, family: 'mono', weight: 600, color: '#f4f8fd', maxWidth: 192 });
    D.paragraph(ctx, c[2], xx2 + 14, yy + 62, 192, { size: 9.6, weight: 500, color: 'rgba(206,222,244,0.62)', lh: 1.35, maxLines: 2 });
  });
}

// --- s3 Yayılı spektrum ------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yayılı Spektrum ve CDMA: Gürültünün Altında', 'Veri hızlı çip dizisiyle çarpılır: güç geniş banda yayılır, alıcı korelasyonla 24 dB kazanır.');
  // Sol: zaman alanı dalga formları
  const L = { x: 70, y: 186, w: 740, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'ZAMAN ALANI: VERİ → ÇİP → YAYILMIŞ SİNYAL', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const wx = L.x + 36, ww = L.w - 72;
  const dataBits = [1, 0, 1, 1, 0, 1, 0, 0];
  const chipRate = 16; // çip / bit
  const chips = Array.from({ length: 64 }, (_, i) => ((i * 7 + Math.floor(i / 3) * 3) % 5) < 2 ? 1 : -1);
  // Veri dalgası
  const y1 = L.y + 110;
  D.text(ctx, 'veri (50 bit/s)', wx, y1 - 34, { size: 10.4, family: 'mono', weight: 600, color: a });
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.beginPath();
  for (let i = 0; i <= 320; i++) {
    const uu = i / 320, bitIdx = Math.min(7, Math.floor(uu * 8)), val = dataBits[bitIdx];
    const x = wx + uu * ww, y = y1 - (val ? 26 : -26);
    if (i === 0) ctx.moveTo(x, y); else if (Math.floor((i - 1) / 40) !== Math.floor(i / 40)) { ctx.lineTo(x, y1 - ((dataBits[Math.max(0, bitIdx - 1)] ? 26 : -26))); ctx.lineTo(x, y); } else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.restore();
  // Çip dizisi
  const y2 = L.y + 222;
  D.text(ctx, 'çip dizisi (800 çip/s · 16 çip/bit)', wx, y2 - 34, { size: 10.4, family: 'mono', weight: 600, color: b });
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 1.8; ctx.beginPath();
  const shift = Math.floor(mod(t * 8, 64));
  for (let i = 0; i <= 128; i++) {
    const uu = i / 128, ci = (Math.floor(uu * 64) + shift) % 64;
    const x = wx + uu * ww, y = y2 - (chips[ci] > 0 ? 20 : -20);
    if (i === 0) ctx.moveTo(x, y); else if (Math.floor((i - 1) / 2) !== Math.floor(i / 2)) { const prev = (Math.floor((i - 1) / 128 * 64) + shift) % 64; ctx.lineTo(x, y2 - (chips[prev] > 0 ? 20 : -20)); ctx.lineTo(x, y); } else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.restore();
  // Yayılmış sinyal
  const y3 = L.y + 356;
  D.text(ctx, 'yayılmış sinyal = veri × çip (gürültü altında)', wx, y3 - 34, { size: 10.4, family: 'mono', weight: 600, color: '#f6b64e' });
  ctx.save(); ctx.strokeStyle = '#f6b64e'; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 256; i++) {
    const uu = i / 256, bit = dataBits[Math.min(7, Math.floor(uu * 8))];
    const ci = (Math.floor(uu * 64) + shift) % 64;
    const val = (bit ? 1 : -1) * chips[ci];
    const x = wx + uu * ww, y = y3 - val * 26;
    if (i === 0) ctx.moveTo(x, y); else if (Math.floor((i - 1) / 4) !== Math.floor(i / 4)) { const pb = dataBits[Math.min(7, Math.floor(((i - 1) / 256) * 8))]; const pc = (Math.floor(((i - 1) / 256) * 64) + shift) % 64; ctx.lineTo(x, y3 - (pb ? 1 : -1) * chips[pc] * 26); ctx.lineTo(x, y); } else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.restore();
  D.text(ctx, 'korelasyon: alıcı aynı kodla çarpar → dar tepe + gürültü geniş bantta kalır', L.x + 24, L.y + 506, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.68)' });
  D.text(ctx, 'GPS C/A: 1,023 Mchip/s · veri 50 bit/s → Gp = 43,1 dB', L.x + 24, L.y + 528, { size: 10.6, family: 'mono', weight: 600, color: b });

  // Sağ üst: spektrum
  const R = { x: 834, y: 178, w: 696, h: 286 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'SPEKTRUM: YAYMADAN ÖNCE / SONRA', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const gx = R.x + 40, gy = R.y + 52, gw = R.w - 80, gh = 174;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.3 });
  D.line(ctx, gx, gy + gh, gx, gy + 8, { color: 'rgba(255,255,255,0.25)', lw: 1.3 });
  // Gürültü tabanı
  const nf = gy + gh - 36;
  D.line(ctx, gx, nf, gx + gw, nf, { color: 'rgba(255,155,106,0.55)', lw: 1.4, dash: [6, 5] });
  D.text(ctx, 'gürültü tabanı', gx + gw, nf - 8, { size: 9.8, family: 'mono', color: '#ffb18c', align: 'right' });
  // Dar bant (önce)
  const bx = gx + gw * 0.5, taper = mod(t * 0.4, 1);
  ctx.save();
  ctx.fillStyle = withAlpha(a, 0.34); ctx.strokeStyle = a; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(bx - 24, gy + gh); ctx.lineTo(bx - 9, gy + 46); ctx.lineTo(bx + 9, gy + 46); ctx.lineTo(bx + 24, gy + gh); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'yaymadan önce: dar + yüksek', bx, gy + 30, { size: 10, family: 'mono', weight: 600, color: a, align: 'center' });
  // Geniş bant (sonra) gürültü altında
  const wideTop = nf - 22;
  ctx.save();
  ctx.fillStyle = withAlpha(b, 0.16); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(gx + gw * 0.18, gy + gh); ctx.lineTo(gx + gw * 0.24, wideTop); ctx.lineTo(gx + gw * 0.76, wideTop); ctx.lineTo(gx + gw * 0.82, gy + gh); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'yayıldıktan sonra: geniş + alçak (gürültünün altında)', bx, wideTop - 10, { size: 10, family: 'mono', weight: 600, color: b, align: 'center' });
  // Hareketli yayılma oku
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.4 + k / 3, 1); D.circle(ctx, bx + (ph - 0.5) * 260, gy + gh - ph * 110, 2.6, { fill: '#fff', alpha: 0.5 * (1 - ph) }); }

  // Sağ alt: korelasyon ve kazanç
  const B = { x: 834, y: 480, w: 696, h: 260 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'KORELASYON TEPESİ VE İŞLEME KAZANCI', B.x + 24, B.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const cx0 = B.x + 34, cw = 360, cy0 = B.y + 148, chh = 64;
  D.line(ctx, cx0, cy0, cx0 + cw, cy0, { color: 'rgba(255,255,255,0.16)', lw: 1 });
  // tepe + yan loblar
  const lock = 0.5 + 0.5 * Math.sin(t * 0.9);
  D.plot(ctx, (uu) => {
    const d = Math.abs(uu - 0.5) * 22;
    const peak = Math.exp(-d * d);
    return -(peak * (0.35 + 0.65 * lock) + 0.1 * Math.sin(uu * 180) * Math.exp(-d * 0.6));
  }, { x: cx0, y: cy0, w: cw, amp: chh, color: b, lw: 2.6, samples: 220, glow: 10 });
  D.text(ctx, 'kod kaydırma (çip)', cx0 + cw, cy0 + 26, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  D.line(ctx, cx0 + cw * 0.5, cy0 + 8, cx0 + cw * 0.5, cy0 + 8 - chh * (0.35 + 0.65 * lock), { color: 'rgba(255,255,255,0.2)', lw: 1, dash: [3, 4] });
  D.glowDot(ctx, cx0 + cw * 0.5, cy0 + 8 - chh * (0.35 + 0.65 * lock), 4, '#fff', 10, 0.9);
  // Formül kartı
  const fx = B.x + 424;
  D.panel(ctx, fx, B.y + 52, B.w - 448, 182, { fill: 'rgba(90,215,232,0.06)', stroke: withAlpha(b, 0.28), r: 14 });
  D.text(ctx, 'G_p = 10 · log₁₀ ( R_çip / R_bit )', fx + 16, B.y + 84, { size: 15.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, '256× yayma → 24,1 dB', fx + 16, B.y + 118, { size: 19, family: 'display', weight: 600, color: b, ls: -0.3 });
  D.text(ctx, 'CDMA: Gold / Walsh kodları', fx + 16, B.y + 146, { size: 11.2, family: 'mono', color: 'rgba(226,238,252,0.8)' });
  D.text(ctx, 'kullanıcılar aynı bandı paylaşır;', fx + 16, B.y + 168, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  D.text(ctx, 'güç kontrolü yakın-uzak sorununu çözer.', fx + 16, B.y + 188, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  D.text(ctx, 'GPS, Galileo ve bazı telekomut/kurtarma linkleri DSSS kullanır.', B.x + 24, B.y + 240, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });
}

// --- s4 Adaptif kodlama ------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Adaptif Kodlama: Yağmura Uyum Sağlamak', 'ACM, ölçülen C/N₀’a göre MODCOD’u düşürür; bağlantı kopmaz, yalnızca yavaşlar.');
  // Sol: kapalı çevrim şeması
  const L = { x: 70, y: 186, w: 730, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'ACM GERİ BESLEME DÖNGÜSÜ', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // Yağış döngüsü (0..1) 18 saniyelik döngü
  const rain = clamp(Math.pow(Math.max(0, Math.sin(t * 0.32)), 2) * 1.1, 0, 1);
  const fade = rain * 12; // dB
  const cnClear = 19.8; // dB
  const cnNow = cnClear - fade;
  // Dört kutu
  const tb = { x: L.x + 46, y: L.y + 120, w: 190, h: 104 };
  const ch = { x: L.x + 272, y: L.y + 120, w: 190, h: 104 };
  const rx = { x: L.x + 498, y: L.y + 120, w: 190, h: 104 };
  const ct = { x: L.x + 160, y: L.y + 304, w: 420, h: 116 };
  // Verici
  D.panel(ctx, tb.x, tb.y, tb.w, tb.h, { fill: 'rgba(10,18,32,0.92)', stroke: withAlpha(a, 0.45), r: 14 });
  D.text(ctx, 'VERİCİ (UYDU)', tb.x + 16, tb.y + 26, { size: 10.4, family: 'mono', weight: 700, color: a });
  D.text(ctx, 'MODCOD seçer', tb.x + 16, tb.y + 54, { size: 15, family: 'display', weight: 600, color: '#f5f9fe' });
  D.text(ctx, 'Tx gücü sabit', tb.x + 16, tb.y + 80, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  // Kanal + yağmur
  D.panel(ctx, ch.x, ch.y, ch.w, ch.h, { fill: 'rgba(10,18,32,0.92)', stroke: withAlpha('#ff9b6a', 0.45), r: 14 });
  D.text(ctx, 'KANAL · YAĞMUR', ch.x + 16, ch.y + 26, { size: 10.4, family: 'mono', weight: 700, color: '#ff9b6a' });
  D.text(ctx, `zayıflama ${fade.toFixed(1)} dB`, ch.x + 16, ch.y + 56, { size: 16, family: 'display', weight: 600, color: '#f5f9fe' });
  // yağmur damlaları
  for (let i = 0; i < 10; i++) { const ph = mod(t * 1.6 + i * 0.1, 1); const xx = ch.x + 16 + i * 17; D.line(ctx, xx, ch.y + 74 + ph * 20, xx - 2, ch.y + 82 + ph * 20, { color: withAlpha('#9fc6ff', rain * 0.8), lw: 1.2 }); }
  // Alıcı
  D.panel(ctx, rx.x, rx.y, rx.w, rx.h, { fill: 'rgba(10,18,32,0.92)', stroke: withAlpha(b, 0.45), r: 14 });
  D.text(ctx, 'ALICI (YER)', rx.x + 16, rx.y + 26, { size: 10.4, family: 'mono', weight: 700, color: b });
  D.text(ctx, `C/N₀ ${ (cnNow + 55.9).toFixed(1) } dB-Hz`, rx.x + 16, rx.y + 54, { size: 14.5, family: 'display', weight: 600, color: '#f5f9fe' });
  D.text(ctx, `C/N ${cnNow.toFixed(1)} dB`, rx.x + 16, rx.y + 80, { size: 10.4, family: 'mono', color: cnNow > 9 ? '#6ee7a8' : cnNow > 4.5 ? '#f6b64e' : '#ff9b6a' });
  // Bağlantı okları
  D.arrow(ctx, tb.x + tb.w + 6, tb.y + 52, ch.x - 6, ch.y + 52, { color: withAlpha(a, 0.6), lw: 2, head: 7 });
  D.arrow(ctx, ch.x + ch.w + 6, ch.y + 52, rx.x - 6, rx.y + 52, { color: withAlpha('#ff9b6a', 0.6), lw: 2, head: 7 });
  const phPkt = mod(t * 0.7, 1);
  D.glowDot(ctx, lerp(tb.x + tb.w, rx.x, phPkt * 0.5), ch.y + 52, 3.4, a, 10, 0.9);
  D.glowDot(ctx, lerp(ch.x + ch.w, rx.x - 6, Math.max(0, (phPkt - 0.5) * 2)), rx.y + 52, 3.4, b, 10, 0.9);
  // Controller
  D.panel(ctx, ct.x, ct.y, ct.w, ct.h, { fill: 'rgba(10,18,32,0.94)', stroke: withAlpha(b, 0.45), r: 16 });
  D.text(ctx, 'ACM DENETLEYİCİ', ct.x + 18, ct.y + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.8 });
  // Seçilen MODCOD
  const modcod = cnNow > 14 ? { n: '16APSK 3/4', rb: 82.5, req: 10.2, c: '#f6b64e' } : cnNow > 8.5 ? { n: '8PSK 2/3', rb: 55.0, req: 6.6, c: '#6ee7a8' } : cnNow > 4.8 ? { n: 'QPSK 3/4', rb: 41.25, req: 4.0, c: '#5ad7e8' } : { n: 'QPSK 1/2', rb: 27.5, req: 1.0, c: '#8fb4ff' };
  const margin = cnNow - modcod.req;
  D.text(ctx, modcod.n, ct.x + 18, ct.y + 68, { size: 26, family: 'display', weight: 600, color: modcod.c, ls: -0.5 });
  D.text(ctx, `R_b = ${modcod.rb.toFixed(1)} Mbit/s`, ct.x + 18, ct.y + 96, { size: 12, family: 'mono', weight: 600, color: '#f3f8fd' });
  D.text(ctx, `eşik ${modcod.req.toFixed(1)} dB · marj ${margin >= 0 ? '+' : ''}${margin.toFixed(1)} dB`, ct.x + ct.w - 18, ct.y + 68, { size: 11.4, family: 'mono', weight: 600, color: margin >= 0 ? '#6ee7a8' : '#ff9b6a', align: 'right' });
  D.text(ctx, 'geri dönüş kanalıyla rapor (DVB-RCS2)', ct.x + ct.w - 18, ct.y + 96, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  // Geri besleme hattı
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(rx.x + rx.w / 2, rx.y + rx.h + 4); ctx.lineTo(rx.x + rx.w / 2, ct.y + ct.h / 2); ctx.lineTo(rx.x + 34, ct.y + ct.h / 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tb.x + tb.w / 2, ct.y + 4); ctx.lineTo(tb.x + tb.w / 2, tb.y + tb.h + 8); ctx.stroke();
  ctx.restore();
  // "durum" etiketi
  D.tag(ctx, L.x + 24, L.y + 506, cnNow < 4.5 ? '⚠ yağmur zirvesi · en düşük kademe' : rain > 0.35 ? 'yağmur geçiyor · kademe düşüyor' : 'berrak hava · yüksek kademe', { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: withAlpha(modcod.c, 0.4), size: 10.6, upper: false });

  // Sağ panel: zaman grafiği
  const P = { x: 830, y: 178, w: 700, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'YAĞMUR ZAYIFLAMASI ve VERİ HIZI (ACM)', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const gx = P.x + 70, gy = P.y + 70, gw = P.w - 106, gh = 230;
  D.panel(ctx, gx - 44, gy - 16, gw + 64, gh + 60, { fill: 'rgba(4,8,16,0.52)', stroke: 'rgba(255,255,255,0.06)', r: 14 });
  [0, 20, 40, 60, 80, 100].forEach((p) => {
    const yy = gy + gh - (p / 100) * gh;
    D.line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    D.text(ctx, `${p}`, gx - 8, yy, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right', baseline: 'middle' });
  });
  // 0..600 s pencere
  const xOfT = (tau) => gx + (tau / 600) * gw;
  const fadeAt = (tau) => clamp(Math.pow(Math.max(0, Math.sin(tau * 0.0105)), 2) * 1.1, 0, 1) * 12;
  const rbAt = (tau) => { const f = fadeAt(tau); const cn = 19.8 - f; return cn > 14 ? 82.5 : cn > 8.5 ? 55.0 : cn > 4.8 ? 41.25 : 27.5; };
  // Zayıflama eğrisi
  const ptsF = [];
  for (let k = 0; k <= 120; k++) { const tau = (k / 120) * 600; ptsF.push([xOfT(tau), gy + gh - (fadeAt(tau) / 14) * gh]); }
  D.polygon(ctx, ptsF, { fill: null, closed: false, stroke: '#ff9b6a', lw: 2.4 });
  D.text(ctx, 'yağmur zayıflaması (dB)', xOfT(596), gy + 16, { size: 9.8, family: 'mono', weight: 600, color: '#ffb18c', align: 'right' });
  // Veri hızı basamakları
  const ptsR = [];
  for (let k = 0; k <= 120; k++) { const tau = (k / 120) * 600; ptsR.push([xOfT(tau), gy + gh - (rbAt(tau) / 90) * gh]); }
  D.polygon(ctx, ptsR, { fill: null, closed: false, stroke: b, lw: 2.8 });
  D.text(ctx, 'veri hızı R_b (Mbit/s)', xOfT(596), gy + 34, { size: 9.8, family: 'mono', weight: 600, color: b, align: 'right' });
  // Canlı playhead
  const tauNow = mod(t * 40, 600);
  const px2 = xOfT(tauNow);
  D.line(ctx, px2, gy, px2, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
  D.glowDot(ctx, px2, gy + gh - (fadeAt(tauNow) / 14) * gh, 4.4, '#ff9b6a', 12, 1);
  D.glowDot(ctx, px2, gy + gh - (rbAt(tauNow) / 90) * gh, 4.4, b, 12, 1);
  [0, 150, 300, 450, 600].forEach((tau) => D.text(ctx, `${tau}`, xOfT(tau), gy + gh + 22, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'center' }));
  D.text(ctx, 'geçen süre (s)', xOfT(600), gy + gh + 40, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
  // Alt not kartları
  const notes = [
    ['Neden çalışır?', 'C/N₀ düşerken daha dayanıklı MODCOD seçilir; eşik altına inilmeden hız düşer.'],
    ['DVB-S2X', 'Daha ince kod oranları, 64/128/256APSK ve dar roll-off ile daha yüksek verim.'],
    ['5G NTN', '3GPP Release 17+ uydu erişimini yer ağına entegre eder; Doppler ve gecikme telafisi içerir.'],
  ];
  notes.forEach((n, i) => {
    const xx = P.x + 24 + i * 220, yy = P.y + 380;
    D.panel(ctx, xx, yy, 210, 150, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, n[0], xx + 14, yy + 24, { size: 11.4, family: 'mono', weight: 700, color: i === 0 ? b : i === 1 ? a : '#6ee7a8' });
    D.paragraph(ctx, n[1], xx + 14, yy + 48, 182, { size: 11, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.48, maxLines: 5 });
  });
  D.text(ctx, 'Sabit modülasyonla yağmurda bağlantı kesilirdi; ACM kesinti yerine yavaşlamayı seçer.', P.x + 26, P.y + 556, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.6)' });
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
