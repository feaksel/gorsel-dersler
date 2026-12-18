// Bölüm 10 — Kablosuzun Büyüsü (6 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', AM = '#fbbf24', GR = '#6ee7a8', VI = '#a78bfa', RED = '#ff7a6b', PK = '#ff6ac1', BL = '#62b6ff';

// ---------- Sahne 1: CSMA/CA ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Paylaşılan Hava: CSMA/CA', 'Kablosuzda çarpışmayı fark edemezsin; önlemeye çalışırsın: dinle, rastgele bekle, gönder, ACK al. Gizli terminal için RTS/CTS.');
  // Sol: gizli terminal topolojisi (üçgen düzen: A ve C arası duvarlı, ikisi de üstteki AP B'yi görür)
  const L = { x: 44, y: 214, w: 846, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'GİZLİ TERMİNAL — A VE C BİRBİRİNİ DUYMAZ, İKİSİ DE B’YE ULAŞIR', L.x + 22, L.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.85 });
  const phFrac = mod(t * 0.06, 1);
  const inColl = phFrac >= 0.10 && phFrac <= 0.24;
  const inRts = phFrac >= 0.64 && phFrac <= 0.99;
  const inCtsNav = phFrac >= 0.69 && phFrac <= 0.99;
  const ax = L.x + 150, Ay = L.y + 230;
  const bx = L.x + 423, By = L.y + 112;
  const cx = L.x + 696, Cy = L.y + 230;
  ctx.save();
  D.roundRect(ctx, L.x + 12, L.y + 42, L.w - 24, 272, 12);
  ctx.clip();
  // kapsama alanları (A ve C'nin menzili B'ye ulaşır, birbirine ulaşmaz)
  D.circle(ctx, ax, Ay, 308, { fill: 'rgba(98,182,255,0.04)', stroke: withAlpha(b, 0.3), lw: 1.5, dash: [6, 6] });
  D.circle(ctx, cx, Cy, 308, { fill: 'rgba(255,138,76,0.04)', stroke: withAlpha(a, 0.3), lw: 1.5, dash: [6, 6] });
  D.circle(ctx, bx, By, 316, { fill: 'rgba(110,231,168,0.03)', stroke: withAlpha(GR, 0.22), lw: 1.4, dash: [5, 7] });
  // duvar (A ile C arasında, B'nin altında!)
  ctx.fillStyle = 'rgba(255,255,255,0.09)'; ctx.fillRect(bx - 9, L.y + 188, 18, 114);
  D.hatch(ctx, bx - 9, L.y + 188, 18, 114, { color: 'rgba(255,255,255,0.16)', step: 8 });
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.2; ctx.strokeRect(bx - 9, L.y + 188, 18, 114);
  D.text(ctx, 'A ↔ C duvar engeli', bx, L.y + 180, { size: 9.8, family: 'mono', color: 'rgba(212,227,246,0.58)', align: 'center' });
  // A → B ve C → B yönlü RF dalgaları (sağ zaman çizelgesiyle senkron!)
  const angAB = Math.atan2(By - Ay, bx - ax), angCB = Math.atan2(By - Cy, bx - cx);
  const aSending = inColl || (phFrac >= 0.33 && phFrac <= 0.50) || (phFrac >= 0.64 && phFrac <= 0.68) || (phFrac >= 0.76 && phFrac <= 0.94);
  const cSending = inColl;
  if (aSending) {
    for (let k = 0; k < 4; k++) { const rr = 38 + mod(t * 58 + k * 42, 168); ctx.save(); ctx.globalAlpha = 0.65 * (1 - rr / 206); ctx.strokeStyle = b; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(ax, Ay, rr, angAB - 0.36, angAB + 0.36); ctx.stroke(); ctx.restore(); }
  }
  if (cSending) {
    for (let k = 0; k < 4; k++) { const rr = 38 + mod(t * 58 + k * 42 + 18, 168); ctx.save(); ctx.globalAlpha = 0.65 * (1 - rr / 206); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(cx, Cy, rr, angCB - 0.36, angCB + 0.36); ctx.stroke(); ctx.restore(); }
  }
  if (phFrac >= 0.69 && phFrac <= 0.75) {
    // AP B CTS yayını (hem A hem C duyar!)
    for (let k = 0; k < 3; k++) { const rr = 36 + mod(t * 80 + k * 55, 220); ctx.save(); ctx.globalAlpha = 0.6 * (1 - rr / 256); ctx.strokeStyle = GR; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(bx, By, rr, 0.15, Math.PI - 0.15); ctx.stroke(); ctx.restore(); }
  }
  // cihazlar
  const dev = (x, y, lab, sub, col) => {
    D.roundRect(ctx, x - 30, y - 34, 60, 68, 12); ctx.fillStyle = 'rgba(8,13,24,0.95)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke();
    D.roundRect(ctx, x - 22, y - 26, 44, 52, 6); ctx.fillStyle = withAlpha(col, 0.16); ctx.fill();
    D.text(ctx, lab, x, y + 1, { size: 19, family: 'display', weight: 600, color: col, align: 'center', baseline: 'middle' });
    D.text(ctx, sub, x, y + 49, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(224,236,251,0.78)', align: 'center' });
  };
  dev(ax, Ay, 'A', 'istasyon', b);
  dev(bx, By, 'B', 'AP', GR);
  dev(cx, Cy, 'C', 'istasyon', a);
  if (inColl) {
    D.arrow(ctx, ax + 34, Ay - 18, bx - 38, By + 10, { color: withAlpha(b, 0.85), lw: 2.5, head: 9, dash: [6, 5] });
    D.arrow(ctx, cx - 34, Cy - 18, bx + 38, By + 10, { color: withAlpha(a, 0.85), lw: 2.5, head: 9, dash: [6, 5] });
    const pulse = 0.7 + 0.3 * Math.sin(t * 14);
    D.circle(ctx, bx, By - 46, 14 + pulse * 6, { stroke: RED, lw: 2.4, alpha: pulse });
    D.tag(ctx, bx, By - 52, 'ÇARPIŞMA!', { color: '#ffd0cb', bg: 'rgba(40,10,10,0.94)', border: withAlpha(RED, 0.45), size: 11.2, align: 'center', weight: 700, upper: true, ls: 0.5 });
  } else if (inRts) {
    D.arrow(ctx, ax + 34, Ay - 18, bx - 38, By + 10, { color: withAlpha(b, 0.85), lw: 2.4, head: 8 });
    D.tag(ctx, bx, By - 52, inCtsNav ? 'CTS → C susar (NAV) · A güvenle iletir' : 'A → B: RTS isteği', { color: '#c9f8de', bg: 'rgba(8,22,15,0.94)', border: withAlpha(GR, 0.4), size: 10.5, align: 'center', upper: false, ls: 0.15 });
    if (inCtsNav) D.tag(ctx, cx, Cy - 48, 'NAV: sus', { color: '#ffe3b5', bg: 'rgba(30,18,6,0.94)', border: withAlpha(AM, 0.45), size: 10.2, align: 'center', upper: false });
  } else if (phFrac >= 0.33 && phFrac <= 0.60) {
    D.arrow(ctx, ax + 34, Ay - 18, bx - 38, By + 10, { color: withAlpha(b, 0.85), lw: 2.4, head: 8 });
    D.tag(ctx, bx, By - 52, 'A kazandı · C geri çekildi', { color: '#dff4fd', bg: 'rgba(8,13,24,0.92)', border: withAlpha(b, 0.36), size: 10.4, align: 'center', upper: false });
  }
  ctx.restore();
  D.text(ctx, 'A’nın sinyali C’ye ulaşmaz (duvar); C, kanalı boş sanıp gönderir → B’de çarpışma.', L.x + 22, L.y + 332, { size: 12.2, family: 'body', color: 'rgba(222,236,252,0.78)' });
  // süreç adımları
  const steps = [['1 · DİNLE (CS)', 'Kanal meşgul mü? Enerji / taşıyıcı (CCA) tespiti.'], ['2 · DIFS + GERİ ÇEKİLME', 'Rastgele sayaç; kanal boşsa say, doluysa dondur.'], ['3 · GÖNDER + ACK', 'ACK gelmezse CW ikiye katlanır, yeniden denenir.'], ['4 · RTS / CTS + NAV', 'Kısa çerçevelerle ortam sanal rezerve edilir; C, CTS’i duyunca NAV ile susar.']];
  steps.forEach(([k, s], i) => {
    const y = L.y + 358 + i * 44;
    D.text(ctx, k, L.x + 24, y + 16, { size: 11.2, family: 'mono', weight: 600, color: [b, AM, GR, a][i] });
    D.text(ctx, s, L.x + 24, y + 34, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.62)' });
  });

  // Sağ: zaman çizelgesi
  const R = { x: 910, y: 214, w: 646, h: 546 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ZAMAN ÇİZELGESİ — ÖNCE ÇARPIŞMA, SONRA RTS/CTS İLE DÜZEN', R.x + 22, R.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.85 });
  const tx0 = R.x + 92, tx1 = R.x + R.w - 28, tw = tx1 - tx0, ty0 = R.y + 74, rowH = 118;
  const rows = ['A', 'C', 'AP (B)'];
  rows.forEach((rn, i) => { D.text(ctx, rn, tx0 - 12, ty0 + i * rowH + 49, { size: 13.2, family: 'mono', weight: 600, color: [b, a, GR][i], align: 'right', baseline: 'middle' }); D.line(ctx, tx0, ty0 + i * rowH + 64, tx1, ty0 + i * rowH + 64, { color: 'rgba(255,255,255,0.08)', lw: 1, dash: [3, 5] }); });
  const block = (row, s0, s1, label, col, style = 'fill') => {
    const x1 = tx0 + s0 * tw, x2 = tx0 + s1 * tw, y = ty0 + row * rowH + 24, h = 50;
    if (style === 'hatch') {
      D.roundRect(ctx, x1, y, x2 - x1, h, 7); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
      ctx.save(); D.roundRect(ctx, x1, y, x2 - x1, h, 7); ctx.clip();
      D.hatch(ctx, x1, y, x2 - x1, h, { color: withAlpha(col, 0.35), step: 9 });
      ctx.restore();
      D.roundRect(ctx, x1, y, x2 - x1, h, 7); ctx.strokeStyle = withAlpha(col, 0.55); ctx.lineWidth = 1.4; ctx.stroke();
    }
    else if (style === 'fill') { D.roundRect(ctx, x1, y, x2 - x1, h, 7); ctx.fillStyle = withAlpha(col, 0.62); ctx.fill(); }
    else { D.roundRect(ctx, x1, y, x2 - x1, h, 7); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); }
    if (label) D.text(ctx, label, (x1 + x2) / 2, y + 25, { size: 10.4, family: 'mono', weight: 600, color: style === 'fill' ? '#07101a' : '#eef5fd', align: 'center', baseline: 'middle', maxWidth: Math.max(20, x2 - x1 - 6) });
  };
  // 1. çekişme
  block(0, 0.02, 0.1, 'dinle', 'rgba(255,255,255,0.16)', 'outline'); block(1, 0.02, 0.1, 'dinle', 'rgba(255,255,255,0.16)', 'outline');
  block(0, 0.11, 0.23, 'DATA', b); block(1, 0.11, 0.23, 'DATA', a);
  block(2, 0.11, 0.23, '✕ çarpışma', RED);
  // 2. yeniden deneme (C daha uzun backoff çeker)
  block(0, 0.26, 0.32, 'backoff', 'rgba(255,255,255,0.16)', 'outline');
  block(1, 0.26, 0.44, 'uzun backoff', 'rgba(255,255,255,0.16)', 'outline');
  block(0, 0.33, 0.50, 'DATA', b); block(2, 0.52, 0.60, 'ACK', GR);
  block(1, 0.45, 0.61, 'bekle (meşgul)', 'rgba(255,255,255,0.28)', 'hatch');
  // 3. RTS/CTS (C, B'nin CTS'ini duyduktan sonra ACK bitimine dek susar)
  block(0, 0.64, 0.68, 'RTS', b); block(2, 0.69, 0.74, 'CTS', GR);
  block(1, 0.74, 0.99, 'NAV: sus', a, 'hatch');
  block(0, 0.76, 0.94, 'DATA', b); block(2, 0.95, 0.99, 'ACK', GR);
  // başlıklar
  D.text(ctx, 'çekişme', tx0 + 0.02 * tw, ty0 + 10, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.52)' });
  D.text(ctx, 'yeniden dene (CW×2)', tx0 + 0.26 * tw, ty0 + 10, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.52)' });
  D.text(ctx, 'RTS/CTS rezervasyonu', tx0 + 0.64 * tw, ty0 + 10, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.52)' });
  // playhead
  const ph = tx0 + phFrac * tw;
  D.line(ctx, ph, ty0, ph, ty0 + 3 * rowH - 8, { color: withAlpha(AM, 0.65), lw: 1.8 });
  D.glowDot(ctx, ph, ty0, 4, AM, 10, 0.9);

  D.panel(ctx, R.x + 22, R.y + 442, R.w - 44, 82, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(a, 0.22), r: 14 });
  D.text(ctx, 'Neden çarpışma algılanamaz?', R.x + 40, R.y + 466, { size: 11.4, family: 'mono', weight: 600, color: a });
  D.paragraph(ctx, 'Cihaz gönderirken kendi sinyali alıcıyı sağır eder (yarı çift yönlü). Bu yüzden CSMA/CD değil, CSMA/CA kullanılır.', R.x + 40, R.y + 488, R.w - 80, { size: 11.6, color: 'rgba(212,227,246,0.68)', lh: 1.4, maxLines: 2 });
}

// ---------- Sahne 2: Wi-Fi Evrimi ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Wi-Fi: 802.11b'den Wi-Fi 7'ye", 'Lisanssız bantlarda 11 Mbit’ten 46 Gbit’e: daha geniş kanal, daha yüksek QAM, MIMO, OFDMA ve çoklu bağlantı.');
  const gens = [
    { y: '1999', n: '802.11b', sp: '11 Mbit/s', band: '2,4 GHz', ch: '20 MHz', phy: 'DSSS / CCK', bit: '—', col: 'rgba(212,227,246,0.6)', log: 0.05 },
    { y: '1999/03', n: '802.11a/g', sp: '54 Mbit/s', band: '5 / 2,4 GHz', ch: '20 MHz', phy: 'OFDM', bit: '64-QAM', col: CY, log: 0.2 },
    { y: '2009', n: 'Wi-Fi 4 (n)', sp: '600 Mbit/s', band: '2,4 / 5 GHz', ch: '40 MHz', phy: 'MIMO 4 akış', bit: '64-QAM', col: GR, log: 0.42 },
    { y: '2013', n: 'Wi-Fi 5 (ac)', sp: '6,9 Gbit/s', band: '5 GHz', ch: '80/160 MHz', phy: 'DL MU-MIMO', bit: '256-QAM', col: AM, log: 0.66 },
    { y: '2019/20', n: 'Wi-Fi 6 / 6E (ax)', sp: '9,6 Gbit/s', band: '2,4/5/6 GHz', ch: '160 MHz', phy: 'OFDMA · MU-MIMO', bit: '1024-QAM', col: a, log: 0.76 },
    { y: '2024/25', n: 'Wi-Fi 7 (be)', sp: '46 Gbit/s*', band: '2,4/5/6 GHz', ch: '320 MHz', phy: 'MLO · 16 akış', bit: '4096-QAM', col: PK, log: 1.0 },
  ];
  // Üst: 6 nesil kartı (anlatımla sırayla vurgulanır)
  const cw = 240, gap = 10, x0 = 44, cy = 214, chh = 244;
  const activeGen = clamp(Math.floor(prog(u, 0.04, 0.84) * 6), 0, 5);
  gens.forEach((g, i) => {
    const x = x0 + i * (cw + gap), on = i === activeGen;
    D.panel(ctx, x, cy, cw, chh, { fill: on ? D.mix('#081019', g.col, 0.11) : 'rgba(6,11,21,0.58)', stroke: on ? withAlpha(g.col, 0.6) : 'rgba(255,255,255,0.08)', r: 17, shadow: on });
    D.text(ctx, g.y, x + 16, cy + 26, { size: 10.4, family: 'mono', weight: 600, color: g.col });
    D.text(ctx, g.n, x + 16, cy + 52, { size: 17, family: 'display', weight: 600, color: '#f4f8fd', maxWidth: cw - 28, ls: -0.3 });
    D.text(ctx, g.sp, x + 16, cy + 82, { size: 19, family: 'mono', weight: 600, color: g.col });
    D.line(ctx, x + 16, cy + 96, x + cw - 16, cy + 96, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    [['BANT', g.band], ['KANAL', g.ch], ['PHY', g.phy], ['QAM', g.bit]].forEach(([k, v], r) => {
      const yy = cy + 118 + r * 23;
      D.text(ctx, k, x + 16, yy, { size: 9.2, family: 'mono', color: 'rgba(206,224,244,0.45)' });
      D.text(ctx, v, x + cw - 16, yy, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(228,239,252,0.82)', align: 'right', maxWidth: cw - 84 });
    });
    // log hız barı
    D.roundRect(ctx, x + 16, cy + chh - 22, cw - 32, 7, 3.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, x + 16, cy + chh - 22, Math.max(8, (cw - 32) * (0.1 + 0.9 * g.log)), 7, 3.5); ctx.fillStyle = g.col; ctx.fill();
  });
  D.text(ctx, '* 46 Gbit/s: 320 MHz + 4096-QAM + 16 akışla teorik PHY üst sınırı. Telefonlar genelde 2×2 MIMO (≈5,8 Gbit/s PHY); gerçek TCP verimi bunun altındadır.', 44, 478, { size: 11.8, family: 'body', weight: 500, color: 'rgba(212,227,246,0.6)' });

  // Alt sol: OFDMA (2B Zaman × Frekans karşılaştırması)
  const L = { x: 44, y: 500, w: 872, h: 260 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'OFDM vs OFDMA — ZAMAN × FREKANS KAYNAK IZGARASI (RU)', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const uCols = [CY, AM, VI, GR];
  // Sol kutu: OFDM (her zaman diliminde 1 kullanıcı tüm frekans bandını alır)
  const ox = L.x + 28, oy = L.y + 62, ow = 384, oh = 136;
  D.text(ctx, 'OFDM (Wi-Fi 5): 1 zaman dilimi = 1 kullanıcı', ox, oy - 8, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(222,236,252,0.74)' });
  D.text(ctx, 'f ↑', ox - 14, oy + 14, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)' });
  for (let s = 0; s < 4; s++) {
    const x = ox + 10 + s * 92, w = 86;
    D.roundRect(ctx, x, oy, w, oh - 16, 7); ctx.fillStyle = withAlpha(uCols[s], 0.56); ctx.fill();
    D.text(ctx, `K${s + 1}`, x + w / 2, oy + (oh - 16) / 2 - 7, { size: 13.5, family: 'mono', weight: 700, color: '#07101a', align: 'center', baseline: 'middle' });
    D.text(ctx, 'tüm bant', x + w / 2, oy + (oh - 16) / 2 + 11, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(7,16,26,0.8)', align: 'center', baseline: 'middle' });
  }
  D.text(ctx, 'zaman →', ox + ow - 6, oy + oh - 2, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
  // Sağ kutu: OFDMA (her zaman diliminde frekans farklı RU'lara bölünür)
  const fx0 = L.x + 454;
  D.text(ctx, 'OFDMA (Wi-Fi 6+): aynı anda çoklu kullanıcı (RU)', fx0, oy - 8, { size: 10.6, family: 'mono', weight: 600, color: GR });
  D.text(ctx, 'f ↑', fx0 - 14, oy + 14, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)' });
  const ofdmaCols = [
    [[0, 0.5], [1, 0.25], [2, 0.25]],
    [[3, 0.35], [0, 0.35], [1, 0.30]],
    [[2, 0.5], [3, 0.25], [0, 0.25]],
    [[1, 0.4], [2, 0.3], [3, 0.3]],
  ];
  const gridH = oh - 16;
  ofdmaCols.forEach((slices, s) => {
    const x = fx0 + 10 + s * 92, w = 86;
    let yy = oy;
    slices.forEach(([usr, frac]) => {
      const hh = gridH * frac - 3;
      D.roundRect(ctx, x, yy, w, hh, 5); ctx.fillStyle = withAlpha(uCols[usr], 0.68); ctx.fill();
      D.text(ctx, `K${usr + 1}`, x + w / 2, yy + hh / 2 + 1, { size: 10.8, family: 'mono', weight: 700, color: '#07101a', align: 'center', baseline: 'middle' });
      yy += gridH * frac;
    });
  });
  D.text(ctx, 'zaman →', fx0 + ow - 6, oy + oh - 2, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
  D.text(ctx, 'Küçük IoT paketi artık tüm kanalı işgal etmez: AP, RU’ları (26–996 alt taşıyıcı) aynı anda paylaştırır.', L.x + 22, L.y + 226, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.66)' });
  D.text(ctx, 'Aynı renk = aynı kullanıcı (K1–K4); OFDMA’da gecikme ve kanal verimi belirgin iyileşir.', L.x + 22, L.y + L.h - 12, { size: 10.8, family: 'mono', color: 'rgba(206,224,244,0.52)' });

  // Alt sağ: MLO (kanal genişliğine orantılı boru yüksekliği ve paket yoğunluğu)
  const R = { x: 932, y: 500, w: 624, h: 260 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: withAlpha(PK, 0.24), r: 20 });
  D.text(ctx, 'Wi-Fi 7 · MLO — ÜÇ BANDI AYNI ANDA KULLAN', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: PK, ls: 0.95 });
  const bands = [['2,4 GHz', 20, CY, 16, 2], ['5 GHz', 80, AM, 24, 4], ['6 GHz', 320, GR, 34, 7]];
  const bandY = [R.y + 62, R.y + 102, R.y + 150];
  bands.forEach(([n, bw, c, bh, nPkt], i) => {
    const yc = bandY[i];
    D.text(ctx, n, R.x + 22, yc + 4, { size: 12, family: 'mono', weight: 600, color: c });
    D.text(ctx, `${bw} MHz`, R.x + 102, yc + 4, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.58)' });
    D.roundRect(ctx, R.x + 166, yc - bh / 2, 424, bh, bh / 2); ctx.fillStyle = withAlpha(c, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.38); ctx.lineWidth = 1.4; ctx.stroke();
    for (let k = 0; k < nPkt; k++) {
      const s = mod(t * (0.38 + i * 0.14) + k / nPkt + i * 0.19, 1), px = R.x + 178 + s * 400;
      const ph2 = Math.max(9, bh - 10);
      D.roundRect(ctx, px - 10, yc - ph2 / 2, 20, ph2, 4); ctx.fillStyle = withAlpha(ulColor(k), 0.9); ctx.fill();
    }
  });
  D.text(ctx, '↑ geniş kanalda (320 MHz) daha yoğun akış; paketler üç banda dinamik dağıtılır', R.x + R.w / 2, R.y + 194, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.58)', align: 'center' });
  D.paragraph(ctx, 'MLO: toplam verim ↑, gecikme ~ms seviyesine ↓; bir banttaki parazit anında diğerine kaydırılır. Wi-Fi 7 ayrıca 320 MHz, 4096-QAM ve ön-ek delme getirir.', R.x + 22, R.y + 216, R.w - 44, { size: 11.4, color: 'rgba(212,227,246,0.62)', lh: 1.4, maxLines: 2 });
}
function ulColor(k) { return [CY, AM, VI, GR][k % 4]; }

// ---------- Sahne 3: Hücresel Evrim ----------
function hexPath(ctx, cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) { const ang = Math.PI / 6 + i * Math.PI / 3; const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.closePath();
}
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Hücresel Evrim: 1G'den 4G'ye", 'Aynı frekansları uzak hücrelerde yeniden kullan. 1G analog FDMA’dan 4G all-IP OFDMA’ya: ses değil, veri merkezli bir evrim.');
  // Sol üst: hücre planı & handover
  const L = { x: 44, y: 214, w: 656, h: 350 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'HÜCRE PLANLAMASI — FREKANS YENİDEN KULLANIMI (N=3)', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const R = 41, hx = Math.sqrt(3) * R, hy = 1.5 * R;
  const ccx = L.x + 328, ccy = L.y + 152;
  const cols3 = [withAlpha(CY, 0.28), withAlpha(AM, 0.28), withAlpha(VI, 0.28)];
  const strokes = [CY, AM, VI];
  const towers = [];
  for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) {
    const x = ccx + hx * (q + r / 2), y = ccy + hy * r;
    if (Math.hypot(x - ccx, y - ccy) > 158 || Math.abs(y - ccy) > 76) continue;
    const ci = ((q - r) % 3 + 3) % 3;
    hexPath(ctx, x, y, R - 2.5); ctx.fillStyle = cols3[ci]; ctx.fill(); ctx.strokeStyle = withAlpha(strokes[ci], 0.65); ctx.lineWidth = 1.7; ctx.stroke();
    D.text(ctx, `${['A', 'B', 'C'][ci]} · f${ci + 1}`, x, y + 20, { size: 9.8, family: 'mono', weight: 600, color: strokes[ci], align: 'center' });
    if (Math.hypot(x - ccx, y - ccy) < 100) towers.push([x, y]);
  }
  // baz istasyonları (7 merkez hücrenin tamamında!) + UE hareketi + canlı handover
  const ang = mod(t * 0.1, 1) * TAU;
  const ux = ccx + Math.cos(ang) * 76, uy = ccy + Math.sin(ang) * 44;
  let nearest = 0, bestD = 1e9;
  towers.forEach(([tx, ty], i) => { const d = Math.hypot(ux - tx, uy - ty); if (d < bestD) { bestD = d; nearest = i; } });
  towers.forEach(([x, y], i) => {
    const serving = i === nearest;
    D.line(ctx, x, y + 4, x, y - 14, { color: serving ? a : 'rgba(255,255,255,0.58)', lw: serving ? 2.6 : 1.9 });
    D.circle(ctx, x, y - 16, serving ? 4.2 : 3, { fill: serving ? a : '#fff' });
    for (let k = 0; k < 2; k++) { ctx.save(); ctx.globalAlpha = (serving ? 0.65 : 0.28) - k * 0.14; ctx.strokeStyle = serving ? a : '#fff'; ctx.lineWidth = serving ? 1.8 : 1.3; ctx.beginPath(); ctx.arc(x, y - 16, 10 + k * 8 + (serving ? mod(t * 14, 8) : 0), -0.7, 0.7); ctx.stroke(); ctx.restore(); }
  });
  // Aktif hizmet veren kuleden UE'ye canlı bağlantı ışını
  const [stx, sty] = towers[nearest];
  D.line(ctx, stx, sty - 16, ux, uy, { color: withAlpha(a, 0.72), lw: 2.2, dash: [5, 5] });
  const hp = mod(t * 1.4, 1);
  D.glowDot(ctx, lerp(stx, ux, hp), lerp(sty - 16, uy, hp), 3.2, a, 10, 0.95);
  D.glowDot(ctx, ux, uy, 6, '#fff', 16, 1);
  D.circle(ctx, ux, uy, 10, { stroke: a, lw: 2.2 });
  D.text(ctx, 'UE', ux + 16, uy + 4, { size: 10.6, family: 'mono', weight: 600, color: '#fff' });
  D.tag(ctx, L.x + 20, L.y + 278, 'f1 uzak hücrede tekrar → kapasite ↑', { color: '#dff4fd', bg: 'rgba(8,13,24,0.88)', border: withAlpha(CY, 0.28), size: 10.1, upper: false, ls: 0.08 });
  D.tag(ctx, L.x + L.w - 20, L.y + 278, 'handover: kesintisiz devir', { color: '#ffe9c9', bg: 'rgba(8,13,24,0.88)', border: withAlpha(AM, 0.28), size: 10.1, upper: false, ls: 0.08, align: 'right' });
  D.line(ctx, L.x + 20, L.y + 300, L.x + L.w - 20, L.y + 300, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.paragraph(ctx, 'Kenar hücrelerde girişim planlama ister; kullanıcı gezerken ağ bağlantıyı devreder, SIM/AKA kimlik doğrular.', L.x + 22, L.y + 314, L.w - 44, { size: 10.8, color: 'rgba(212,227,246,0.58)', lh: 1.38, maxLines: 2 });

  // Sağ üst: nesil kartları
  const R2 = { x: 720, y: 214, w: 836, h: 350 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DÖRT NESİL — ÇOKLAMA, ÇEKİRDEK VE HIZ', R2.x + 22, R2.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const gen = [
    { n: '1G', y: '1983', t: 'AMPS / NMT', m: 'FDMA · analog FM', s: 'Ses', sp: '—', k: 'Hücresel kapsama, handover', c: 'rgba(212,227,246,0.62)' },
    { n: '2G', y: '1991', t: 'GSM', m: 'TDMA + FDMA (8 dilim)', s: 'Dijital ses + SMS', sp: '9,6–14,4 kbit/s', k: 'SIM, şifreleme; GPRS/EDGE ile paket veri', c: GR },
    { n: '3G', y: '2001', t: 'UMTS / WCDMA', m: 'Geniş bant CDMA (5 MHz)', s: 'Ses + veri aynı taşıyıcıda', sp: '384 kbit/s → 42 Mbit/s', k: 'Mobil internet, HSPA', c: CY },
    { n: '4G', y: '2009', t: 'LTE', m: 'OFDMA ↓ / SC-FDMA ↑ + MIMO', s: 'Tamamen IP (EPC)', sp: '100 Mbit/s → 1 Gbit/s', k: 'VoLTE, düşük gecikme, küçük hücre', c: AM },
  ];
  gen.forEach((g, i) => {
    const x = R2.x + 22 + i * 197, y = R2.y + 50, w = 186, h = 282;
    D.panel(ctx, x, y, w, h, { fill: D.mix('#081019', g.c, 0.06), stroke: withAlpha(g.c, 0.3), r: 14 });
    D.text(ctx, g.n, x + 14, y + 42, { size: 32, family: 'display', weight: 600, color: g.c, ls: -1 });
    D.text(ctx, g.y, x + w - 14, y + 40, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(212,227,246,0.56)', align: 'right' });
    D.text(ctx, g.t, x + 14, y + 66, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.line(ctx, x + 14, y + 78, x + w - 14, y + 78, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const rows = [['ÇOKLAMA', g.m], ['HİZMET', g.s], ['TEPE HIZ', g.sp], ['KİLİT', g.k]];
    rows.forEach(([k, v], r) => {
      const yy = y + 100 + r * 44;
      D.text(ctx, k, x + 14, yy, { size: 9.0, family: 'mono', color: 'rgba(206,224,244,0.45)', ls: 0.4 });
      D.paragraph(ctx, v, x + 14, yy + 16, w - 28, { size: 10.8, weight: 600, color: 'rgba(230,241,253,0.82)', lh: 1.35, maxLines: 2 });
    });
    if (i < gen.length - 1) D.arrow(ctx, x + w + 1, y + h / 2, x + w + 9, y + h / 2, { color: 'rgba(255,255,255,0.35)', lw: 1.6, head: 5 });
  });

  // Alt: çoklama karşılaştırması
  const B = { x: 44, y: 586, w: 1512, h: 176 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ÇOKLAMA AİLESİ — KULLANICILAR ORTAMI NASIL PAYLAŞIR?', B.x + 22, B.y + 26, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const uCols = [CY, AM, VI, GR];
  const cells = [['FDMA', 'her kullanıcıya ayrı frekans bandı', 'frekans ↑', 0], ['TDMA', 'her kullanıcıya ayrı zaman dilimi', 'zaman →', 1], ['CDMA', 'her kullanıcıya ayrı dik kod', 'aynı f & t · kod', 2], ['OFDMA', 'alt taşıyıcı + zaman kaynak ızgarası', 'f ↑ × t →', 3]];
  cells.forEach(([k, s, ax, mode], i) => {
    const x = B.x + 24 + i * 371, y = B.y + 44, w = 356, h = 116;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.66)', stroke: withAlpha(a, 0.18), r: 12 });
    D.text(ctx, k, x + 14, y + 22, { size: 14, family: 'display', weight: 600, color: '#f4f8fd' });
    D.text(ctx, ax, x + w - 14, y + 22, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right' });
    D.text(ctx, s, x + 14, y + 39, { size: 10.5, family: 'body', color: 'rgba(212,227,246,0.58)' });
    if (mode === 0) {
      // FDMA: 4 yatay sürekli frekans şeridi (üst üste yığılmış bantlar)
      for (let c = 0; c < 4; c++) {
        D.roundRect(ctx, x + 14, y + 50 + c * 15, w - 28, 11, 4); ctx.fillStyle = withAlpha(uCols[c], 0.65); ctx.fill();
        D.text(ctx, `K${c + 1} · f${c + 1}`, x + 22, y + 56 + c * 15, { size: 8.8, family: 'mono', weight: 700, color: '#07101a', baseline: 'middle' });
      }
    } else if (mode === 1) {
      // TDMA: tek döngüde 4 zaman dilimi + canlı aktif dilim vurgusu
      const actSlot = Math.floor(mod(t * 1.4, 4));
      for (let tslot = 0; tslot < 4; tslot++) {
        const on = tslot === actSlot;
        D.roundRect(ctx, x + 14 + tslot * 82, y + 58, 76, 36, 6);
        ctx.fillStyle = withAlpha(uCols[tslot], on ? 0.92 : 0.45); ctx.fill();
        if (on) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.stroke(); }
        D.text(ctx, `K${tslot + 1}`, x + 52 + tslot * 82, y + 73, { size: 11.2, family: 'mono', weight: 700, color: '#07101a', align: 'center', baseline: 'middle' });
        D.text(ctx, `t${tslot + 1}`, x + 52 + tslot * 82, y + 86, { size: 8.5, family: 'mono', weight: 600, color: 'rgba(7,16,26,0.78)', align: 'center', baseline: 'middle' });
      }
    } else if (mode === 2) {
      for (let c = 0; c < 4; c++) { for (let kk = 0; kk < 16; kk++) { D.circle(ctx, x + 20 + kk * 18.2, y + 58 + c * 13.5, 4.1, { fill: uCols[c], alpha: ((kk * 7 + c * 3) % 5 < 2.5) ? 0.85 : 0.18 + 0.05 * Math.sin(t * 3 + kk) }); } D.text(ctx, `K${c + 1}`, x + w - 16, y + 59 + c * 13.5, { size: 9.5, family: 'mono', weight: 600, color: uCols[c], align: 'right', baseline: 'middle' }); }
    } else {
      for (let rr2 = 0; rr2 < 4; rr2++) for (let cc = 0; cc < 12; cc++) { const usr = (rr2 + Math.floor(cc / 3)) % 4; D.roundRect(ctx, x + 14 + cc * 27, y + 54 + rr2 * 13.5, 24, 10, 2.5); ctx.fillStyle = withAlpha(uCols[usr], 0.72); ctx.fill(); }
    }
  });
}

// ---------- Sahne 4: 5G NR ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('5G NR: mmWave, Massive MIMO, Dilimler', 'Tek bir hız hedefi değil: eMBB, URLLC ve mMTC. mmWave kapasite, massive MIMO hüzme, esnek nümeroloji ve ağ dilimleme bir arada.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa';
  // Sol üst: üç senaryo
  const L1 = { x: 44, y: 214, w: 700, h: 158 };
  D.panel(ctx, L1.x, L1.y, L1.w, L1.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ÜÇ KULLANIM SENARYOSU (ITU IMT-2020)', L1.x + 22, L1.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const scen = [
    ['eMBB', 'yüksek hız', 'Gbit/s tepe, geniş kapasite', CY, '↓↑ video, AR/VR'],
    ['URLLC', '< 1 ms hava arayüzü', '%99,999 güvenilirlik', AM, 'fabrika, cerrahi, otonom'],
    ['mMTC', '10⁶ cihaz / km²', 'düşük güç, düşük hız', GR, 'sensör ağı, sayaç'],
  ];
  scen.forEach(([n, v, s, c, k], i) => {
    const x = L1.x + 22 + i * 220, y = L1.y + 44, w = 210, h = 100;
    D.panel(ctx, x, y, w, h, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.28), r: 12 });
    D.text(ctx, n, x + 14, y + 28, { size: 19, family: 'display', weight: 600, color: c });
    D.text(ctx, v, x + 14, y + 49, { size: 11.2, family: 'mono', weight: 600, color: '#f3f8fd' });
    D.text(ctx, s, x + 14, y + 66, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.58)' });
    D.text(ctx, k, x + 14, y + 86, { size: 10.2, family: 'body', color: withAlpha(c, 0.86) });
  });

  // Sol alt: kapsama karşılaştırması
  const L2 = { x: 44, y: 386, w: 700, h: 374 };
  D.panel(ctx, L2.x, L2.y, L2.w, L2.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KAPSAMA vs KAPASİTE — 700 MHz / 3,5 GHz / 28 GHz', L2.x + 22, L2.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const cx = L2.x + 190, cy = L2.y + 206;
  // kapsama daireleri
  D.circle(ctx, cx, cy, 140, { fill: 'rgba(255,170,90,0.04)', stroke: withAlpha('#ffb454', 0.35), lw: 1.6, dash: [6, 6] });
  D.circle(ctx, cx, cy, 96, { fill: 'rgba(98,182,255,0.06)', stroke: withAlpha(b, 0.5), lw: 2 });
  D.circle(ctx, cx, cy, 50, { fill: 'rgba(255,106,193,0.08)', stroke: withAlpha(PK, 0.6), lw: 2 });
  D.glowDot(ctx, cx, cy, 7, '#fff', 14, 1); D.line(ctx, cx, cy, cx, cy - 28, { color: '#fff', lw: 2.4 });
  D.text(ctx, '700 MHz · kapsama', cx + 94, cy - 122, { size: 10.4, family: 'mono', weight: 600, color: '#ffb454' });
  D.text(ctx, '3,5 GHz · denge', cx + 70, cy - 74, { size: 10.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, '28 GHz · kapasite', cx + 34, cy - 42, { size: 10.4, family: 'mono', weight: 600, color: PK });
  // özellik kartları
  D.panel(ctx, L2.x + 396, L2.y + 54, 282, 138, { fill: 'rgba(8,13,24,0.7)', stroke: 'rgba(255,255,255,0.075)', r: 13 });
  D.text(ctx, 'Orta bant (FR1)', L2.x + 414, L2.y + 80, { size: 13, family: 'mono', weight: 600, color: b });
  D.text(ctx, '3,5 GHz: 100 MHz kanal', L2.x + 414, L2.y + 104, { size: 11.2, family: 'mono', color: 'rgba(226,238,252,0.82)' });
  D.text(ctx, '5G’nin omurgası: kapsama + kapasite', L2.x + 414, L2.y + 126, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.6)' });
  D.text(ctx, 'Türkiye: 700 MHz + 3,5 GHz', L2.x + 414, L2.y + 150, { size: 11, family: 'mono', weight: 600, color: '#ffcf8f' });
  D.text(ctx, 'ihalesi (Eki 2025), hizmet 2026', L2.x + 414, L2.y + 168, { size: 10.5, family: 'mono', color: 'rgba(212,227,246,0.56)' });
  D.panel(ctx, L2.x + 396, L2.y + 204, 282, 138, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(PK, 0.22), r: 13 });
  D.text(ctx, 'mmWave (FR2, 24–71 GHz)', L2.x + 414, L2.y + 230, { size: 13, family: 'mono', weight: 600, color: PK });
  D.text(ctx, '100–400 MHz taşıyıcı → yüksek kapasite', L2.x + 414, L2.y + 254, { size: 10.2, family: 'mono', color: 'rgba(226,238,252,0.82)', maxWidth: 246 });
  D.text(ctx, 'Yol kaybı 3,5 GHz’e göre ~+18 dB (28 GHz);', L2.x + 414, L2.y + 278, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.62)', maxWidth: 246 });
  D.text(ctx, 'hüzme kazancı ve yoğun küçük hücre şart.', L2.x + 414, L2.y + 296, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.62)', maxWidth: 246 });
  D.text(ctx, 'FR2 kısa menzilli, LOS’a yakın; FR1 yaygın kapsama sağlar.', L2.x + 22, L2.y + L2.h - 16, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ üst: massive MIMO & hüzme izleme
  const R1 = { x: 764, y: 214, w: 792, h: 254 };
  D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'MASSIVE MIMO — 64T64R ANTEN PANELİ VE HÜZME İZLEME', R1.x + 22, R1.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const px0 = R1.x + 42, py0 = R1.y + 58, gw = 28, gh = 15;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const on = Math.sin(r * 0.9 + c * 0.5 + t * 2.4) > 0.3;
    D.roundRect(ctx, px0 + c * gw, py0 + r * gh, gw - 5, gh - 5, 2.5); ctx.fillStyle = on ? withAlpha(CY, 0.8) : 'rgba(255,255,255,0.09)'; ctx.fill();
  }
  D.text(ctx, '64T64R (64 TRX anten dizisi)', px0 + 110, py0 + 142, { size: 10.4, family: 'mono', weight: 600, color: CY, align: 'center' });
  // kullanıcılar & hüzmeler (panel içine klipli, hareket eden kullanıcıyı hassas izler)
  const ox = px0 + 230, oy = py0 + 60;
  const users = [
    [R1.x + 540, R1.y + 72, 0.0, CY, 'eMBB'],
    [R1.x + 634, R1.y + 132, 1.5, AM, 'URLLC'],
    [R1.x + 504, R1.y + 178, 3.1, GR, 'mMTC'],
    [R1.x + 716, R1.y + 98, 4.6, VI, 'mmWave'],
  ];
  ctx.save();
  D.roundRect(ctx, R1.x + 12, R1.y + 38, R1.w - 24, R1.h - 68, 12);
  ctx.clip();
  users.forEach(([bx2, by2, ph2, c, lab]) => {
    const ux = bx2 + Math.sin(t * 0.85 + ph2) * 18;
    const uy = by2 + Math.cos(t * 0.68 + ph2) * 14;
    const angT = Math.atan2(uy - oy, ux - ox);
    const dist = Math.hypot(ux - ox, uy - oy);
    const halfW = clamp(dist * 0.1, 20, 34);
    ctx.save(); ctx.translate(ox, oy); ctx.rotate(angT);
    const g = ctx.createLinearGradient(0, 0, dist, 0); g.addColorStop(0, withAlpha(c, 0.44)); g.addColorStop(1, withAlpha(c, 0.05));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(dist, -halfW); ctx.lineTo(dist, halfW); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = withAlpha(c, 0.36); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(dist, -halfW); ctx.moveTo(0, 5); ctx.lineTo(dist, halfW); ctx.stroke();
    ctx.restore();
    D.line(ctx, ox, oy, ux, uy, { color: withAlpha(c, 0.3), lw: 1.2, dash: [4, 5] });
    D.glowDot(ctx, ux, uy, 6, c, 14, 1);
    D.roundRect(ctx, ux - 10, uy - 16, 20, 32, 5); ctx.fillStyle = 'rgba(8,13,24,0.92)'; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, lab, ux, uy + 28, { size: 10, family: 'mono', weight: 600, color: c, align: 'center' });
  });
  ctx.restore();
  D.text(ctx, 'Aynı anda birden çok kullanıcıya dar hüzme (MU-MIMO); kullanıcı hareket ettikçe hüzme izler.', R1.x + 22, R1.y + R1.h - 14, { size: 11.6, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ alt: esnek nümeroloji + dilimleme
  const R2 = { x: 764, y: 484, w: 792, h: 276 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ESNEK NÜMEROLOJİ — Δf = 2^μ · 15 kHz (1 ms ÇERÇEVE)', R2.x + 22, R2.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.85 });
  // üç nümeroloji satırı: TEK ortak 1 ms süpürme (120 kHz gerçekten 8× hızlı ilerler!)
  const numFrac = mod(t * 0.45, 1);
  const nrows = [['15 kHz', '1 ms / slot', 1, CY, 'geniş kapsama, hareketlilik (FR1)'], ['30 kHz', '0,5 ms / slot', 2, GR, 'TDD, 3,5 GHz (FR1)'], ['120 kHz', '0,125 ms / slot', 8, PK, 'mmWave, düşük gecikme (FR2)']];
  nrows.forEach(([sc, slotL, nslot, c, note], i) => {
    const y = R2.y + 44 + i * 47;
    D.text(ctx, sc, R2.x + 22, y + 19, { size: 12, family: 'mono', weight: 600, color: c });
    D.text(ctx, slotL, R2.x + 84, y + 19, { size: 9.4, family: 'mono', color: 'rgba(212,227,246,0.56)' });
    D.roundRect(ctx, R2.x + 186, y + 3, 290, 26, 5); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.2; ctx.stroke();
    const actIdx = Math.min(nslot - 1, Math.floor(numFrac * nslot));
    for (let k = 0; k < nslot; k++) {
      const w = 290 / nslot;
      D.roundRect(ctx, R2.x + 188 + k * w, y + 5, w - 3, 22, 4); ctx.fillStyle = withAlpha(c, k === actIdx ? 0.88 : 0.28); ctx.fill();
    }
    D.text(ctx, note, R2.x + 486, y + 20, { size: 9.8, family: 'mono', color: 'rgba(212,227,246,0.58)' });
  });
  // ortak 1 ms zaman çizgisi
  const scanX = R2.x + 186 + numFrac * 290;
  D.line(ctx, scanX, R2.y + 42, scanX, R2.y + 178, { color: withAlpha(AM, 0.72), lw: 1.6 });
  // dilimleme (rahat 20 px satır aralığı)
  D.line(ctx, R2.x + 22, R2.y + 190, R2.x + R2.w - 22, R2.y + 190, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, 'AĞ DİLİMLEME — AYNI ALTYAPI ÜZERİNDE SANAL AĞLAR', R2.x + 22, R2.y + 210, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const slices = [['eMBB dilimi', CY, 'yüksek hız'], ['URLLC dilimi', AM, 'düşük gecikme'], ['mMTC dilimi', GR, 'çok cihaz']];
  slices.forEach(([n, c, note], i) => {
    const y = R2.y + 226 + i * 20;
    D.line(ctx, R2.x + 30, y, R2.x + 424, y, { color: withAlpha(c, 0.72), lw: 5, lc: 'round' });
    D.text(ctx, n, R2.x + 442, y + 4, { size: 10.4, family: 'mono', weight: 600, color: c });
    D.text(ctx, note, R2.x + 546, y + 4, { size: 10.4, family: 'body', color: 'rgba(212,227,246,0.58)' });
  });
  D.text(ctx, 'çekirdek: UPF + MEC (kenarda hesaplama)', R2.x + R2.w - 22, R2.y + 28, { size: 10, family: 'mono', color: 'rgba(212,227,246,0.56)', align: 'right' });
}

// ---------- Sahne 5: Kısa Menzil, IoT, Uydu ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kısa Menzil, IoT ve Uydu', 'NFC’den LoRa’ya, GNSS’ten LEO takımyıldızlarına: her uygulama menzil, hız, güç ve gecikme arasında farklı bir noktada durur.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', PK = '#ff6ac1';
  // Sol: menzil merdiveni
  const L = { x: 44, y: 214, w: 680, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KABLOSUZ MENZİL MERDİVENİ — LOGARİTMİK ÖLÇEK', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const cx = L.x + 340, cy = L.y + 232;
  const rings = [
    { r: 38, l: 'NFC / RFID', ang: Math.PI * 0.24, c: PK },
    { r: 72, l: 'BLE · Zigbee', ang: -Math.PI * 0.78, c: VI },
    { r: 108, l: 'Wi-Fi', ang: -Math.PI * 0.24, c: CY },
    { r: 144, l: 'LoRa / LoRaWAN', ang: -Math.PI * 0.70, c: GR },
    { r: 178, l: 'Hücresel (4G/5G)', ang: -Math.PI * 0.42, c: AM },
  ];
  ctx.save();
  D.roundRect(ctx, L.x + 8, L.y + 40, L.w - 16, 366, 12);
  ctx.clip();
  rings.forEach((rg, i) => {
    const k = ep(u, 0.04 + i * 0.1, 0.28 + i * 0.1);
    D.circle(ctx, cx, cy, rg.r * k, { stroke: withAlpha(rg.c, 0.34 + 0.14 * Math.sin(t * 1.4 + i)), lw: 1.8, dash: i % 2 ? [6, 6] : null });
    const tagR = i === 0 ? rg.r + 38 : rg.r;
    const tx = cx + Math.cos(rg.ang) * tagR, ty = cy + Math.sin(rg.ang) * tagR;
    if (k > 0.95) {
      D.tag(ctx, tx, ty, rg.l, { color: rg.c, bg: 'rgba(8,13,24,0.92)', border: withAlpha(rg.c, 0.42), size: 10.4, align: 'center', upper: false, ls: 0.1 });
    }
  });
  // merkez cihaz
  D.roundRect(ctx, cx - 14, cy - 22, 28, 44, 6); ctx.fillStyle = 'rgba(8,13,24,0.95)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
  D.glowDot(ctx, cx, cy, 3.6, '#fff', 10, 1);
  for (let k = 0; k < 3; k++) { ctx.save(); ctx.globalAlpha = 0.28 - k * 0.08; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, cy, 18 + k * 12 + mod(t * 12, 12), 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  D.line(ctx, L.x + 20, L.y + 408, L.x + L.w - 20, L.y + 408, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  // açıklama listesi (6 teknoloji eksiksiz)
  const legend = [
    ['NFC / RFID', '13,56 MHz endüktif kuplaj · kart, ödeme · cm', PK],
    ['BLE / Zigbee', '2,4 GHz düşük güç · kulaklık, örgü (mesh), Matter', VI],
    ['Wi-Fi', '2,4/5/6 GHz · yüksek hız, ev ve ofis yerel ağı', CY],
    ['LoRaWAN', 'chirp spread spectrum · 0,3–50 kbit/s · yıllarca pil', GR],
    ['Hücresel', 'lisanslı bant · hücre el değiştirme · geniş kapsama', AM],
  ];
  legend.forEach(([k, v, c], i) => { const y = L.y + 430 + i * 22; D.circle(ctx, L.x + 30, y - 4, 4, { fill: c }); D.text(ctx, k, L.x + 44, y, { size: 10.5, family: 'mono', weight: 600, color: c }); D.text(ctx, v, L.x + 158, y, { size: 10.8, family: 'body', color: 'rgba(212,227,246,0.62)' }); });

  // Sağ üst: yörüngeler
  const R1 = { x: 744, y: 214, w: 812, h: 300 };
  D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'YÖRÜNGELER — YÜKSEKLİK GECİKMEYİ VE KAPSAMAYI BELİRLER', R1.x + 22, R1.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  // Dünya ve yörünge yaylarını R1 paneli içine kliple
  ctx.save();
  D.roundRect(ctx, R1.x + 8, R1.y + 38, R1.w - 16, R1.h - 68, 12);
  ctx.clip();
  const ex = R1.x + 258, ey = R1.y + 422, er = 188;
  const eg = ctx.createRadialGradient(ex, ey, 30, ex, ey, er); eg.addColorStop(0, 'rgba(90,215,232,0.28)'); eg.addColorStop(1, 'rgba(90,215,232,0.06)');
  ctx.beginPath(); ctx.arc(ex, ey, er, -Math.PI * 0.78, -Math.PI * 0.22); ctx.lineTo(ex, ey); ctx.closePath(); ctx.fillStyle = eg; ctx.fill(); ctx.strokeStyle = withAlpha(CY, 0.65); ctx.lineWidth = 2.4; ctx.stroke();
  D.text(ctx, 'Dünya', ex, R1.y + 258, { size: 12, family: 'mono', weight: 600, color: CY, align: 'center' });
  const orbits = [
    { r: 228, n: 'LEO · ~550 km', c: GR, sats: 7, sp: 0.085, note: 'LEO: RTT ~20–40 ms (uçtan uca)' },
    { r: 280, n: 'MEO · ~20 200 km (GNSS)', c: VI, sats: 4, sp: 0.032, note: 'MEO: GPS 4+ uydu, pseudorange' },
    { r: 334, n: 'GEO · 35 786 km (sabit)', c: AM, sats: 2, sp: 0, note: 'GEO: yer↔uydu ~119 ms · RTT ≥ 480 ms' },
  ];
  orbits.forEach((o) => {
    const a0 = -Math.PI * 0.76, a1 = -Math.PI * 0.24;
    ctx.save(); ctx.strokeStyle = withAlpha(o.c, 0.36); ctx.lineWidth = 1.6; ctx.setLineDash([5, 7]); ctx.beginPath(); ctx.arc(ex, ey, o.r, a0, a1); ctx.stroke(); ctx.restore();
    for (let k = 0; k < o.sats; k++) {
      const f = o.sp > 0 ? mod((k + 0.5) / o.sats + t * o.sp, 1) : (k + 0.5) / o.sats;
      const ang = lerp(a0, a1, f);
      const fade = o.sp > 0 ? Math.min(1, f * 8, (1 - f) * 8) : 1;
      const sx = ex + Math.cos(ang) * o.r, sy = ey + Math.sin(ang) * o.r;
      ctx.save(); ctx.globalAlpha *= fade;
      // En tepeye yakın uydudan Dünya'ya canlı iniş bağı darbesi
      if (Math.abs(f - 0.5) < 0.5 / o.sats) {
        const gx = ex + Math.cos(ang) * er, gy = ey + Math.sin(ang) * er;
        D.line(ctx, sx, sy, gx, gy, { color: withAlpha(o.c, 0.32), lw: 1.4, dash: [4, 5] });
        const bp = mod(t * 0.8 + o.r * 0.01, 1);
        D.glowDot(ctx, lerp(sx, gx, bp), lerp(sy, gy, bp), 3.2, o.c, 10, 0.9);
      }
      D.circle(ctx, sx, sy, 7.5, { fill: D.mix('#081019', o.c, 0.3), stroke: o.c, lw: 1.8 });
      D.line(ctx, sx - 13, sy, sx + 13, sy, { color: withAlpha(o.c, 0.7), lw: 1.8 });
      ctx.restore();
    }
    D.text(ctx, o.n, ex, ey - o.r - 12, { size: 10.2, family: 'mono', weight: 600, color: o.c, align: 'center' });
  });
  ctx.restore();
  orbits.forEach((o, oi) => {
    D.text(ctx, o.note, R1.x + R1.w - 22, R1.y + 68 + oi * 26, { size: 10.6, family: 'mono', weight: 600, color: o.c, align: 'right' });
  });
  // Telstar 1 (1962) tarihsel uydu fotoğrafı (sağ alt açık alanda)
  D.photoCard(ctx, 'img/history/telstar.webp', R1.x + R1.w - 226, R1.y + 138, 204, 118, {
    r: 12, accent: CY, stroke: withAlpha(CY, 0.36), alignY: 0.42, t, kenBurns: 0.035,
    badge: '1962 · TELSTAR 1', caption: 'İlk canlı uydu rölesi', shadow: false,
  });
  D.line(ctx, R1.x + 20, R1.y + R1.h - 32, R1.x + R1.w - 20, R1.y + R1.h - 32, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, 'Alçak yörünge: küçük hücre, düşük gecikme, binlerce uydu gerekir. Yüksek yörünge: geniş kapsama, uzun gecikme.', R1.x + 22, R1.y + R1.h - 14, { size: 11.4, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ alt bilgi kartları
  const cards = [
    ['LoRa / LoRaWAN', 'Chirp Spread Spectrum · 868/915 MHz', 'SF7→SF12: duyarlılık ~+12 dB, sembol hızı 32× (bit hızı ~19×) düşer. 2–15 km, yıllarca pil, düşük hızlı telemetri.', GR],
    ['GNSS (GPS) — 20 200 km', 'En az 4 uydu: pseudorange + saat hatası', 'Görelilik düzeltmesi olmadan günde ~10 km hata birikir; uydu saatleri günde +38,7 µs ayarlanır.', VI],
    ['NTN / Direct-to-Cell', '3GPP Rel-17/18 · standart telefon → uydu', 'LEO uydusu baz istasyonu taşır (~340–550 km); kapsanmayan bölge, deniz ve afet için tamamlayıcı.', AM],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 744 + i * 272, y = 532, w = 260, h = 228;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    D.roundRect(ctx, x + 16, y + 18, 4, 38, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, k, x + 30, y + 30, { size: 10.4, family: 'mono', weight: 600, color: c, maxWidth: w - 44, ls: 0.4 });
    D.text(ctx, v, x + 30, y + 48, { size: 10.4, family: 'mono', color: 'rgba(224,236,252,0.74)', maxWidth: w - 44 });
    D.paragraph(ctx, s, x + 18, y + 84, w - 36, { size: 12.4, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.5, maxLines: 6 });
  });
}

// ---------- Sahne 6: Spektrum ----------
function scene6(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Spektrum: Görünmez Anayasa', 'Spektrum kıt bir doğal kaynaktır. Lisanslı, lisanssız ve paylaşımlı bantlar; regülatörler, ihaleler ve verimlilik yarışı.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', RED = '#ff7a6b', PK = '#ff6ac1';
  // Üst: spektrum tahsis şeridi (log frekans)
  const T = { x: 44, y: 214, w: 1512, h: 218 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'SPEKTRUM TAHSİSİ — 10 kHz … 100 GHz (LOG ÖLÇEK, ŞEMATİK)', T.x + 22, T.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  D.tag(ctx, T.x + T.w - 22, T.y + 28, 'lisanslı: mavi · lisanssız: yeşil · paylaşımlı: mor', { color: 'rgba(224,236,252,0.72)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.4, align: 'right', upper: false, ls: 0.1 });
  const x0 = T.x + 54, x1 = T.x + T.w - 34, yBase = T.y + 148, w = x1 - x0;
  const fMin = 1e4, fMax = 1e11;
  const fx = (f) => x0 + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * w;
  D.line(ctx, x0, yBase, x1 + 6, yBase, { color: 'rgba(255,255,255,0.24)', lw: 1.6 });
  // Doğru ITU frekans bantları: [f1, f2, etiket, tür, not]
  const bands = [
    [1e4, 3e5, 'VLF/LF', 'lic', 'denizaltı, seyrüsefer'],
    [3e5, 3e6, 'MF', 'lic', 'AM radyo'],
    [3e6, 3e7, 'HF', 'lic', 'kısa dalga'],
    [3e7, 3e8, 'VHF', 'lic', 'FM radyo, TV'],
    [3e8, 9.6e8, 'UHF', 'lic', 'TV, 700/800/900'],
    [9.6e8, 2.4e9, 'L/S', 'lic', '1800/2100/GNSS'],
    [2.4e9, 2.4835e9, 'ISM', 'unlic', '2,4G'],
    [2.4835e9, 3.3e9, 'S+', 'lic', '4G/5G'],
    [3.3e9, 4.2e9, 'C', 'shared', '5G/CBRS'],
    [5.15e9, 5.925e9, '5G', 'unlic', 'Wi-Fi'],
    [5.925e9, 7.125e9, '6G', 'unlic', 'Wi-Fi 6E/7'],
    [7.125e9, 2.4e10, 'X/Ku', 'lic', 'uydu, radar'],
    [2.4e10, 4e10, 'Ka', 'lic', '5G mmWave 28'],
    [4e10, 5.7e10, 'Q/V', 'lic', 'uydu'],
    [5.7e10, 7.1e10, 'V', 'unlic', '60G WiGig'],
    [7.1e10, 1e11, 'W', 'lic', '77G radar, 6G?'],
  ];
  const colOf = (k) => (k === 'lic' ? '#62b6ff' : k === 'unlic' ? GR : VI);
  const scanX = x0 + mod(t * 0.08, 1) * w;
  bands.forEach(([f1, f2, lab, kind, note], i) => {
    const bx1 = fx(f1), bx2 = fx(f2), bw2 = bx2 - bx1, col = colOf(kind);
    if (bw2 < 3) return;
    const rev = ep(u, 0.02 + i * 0.025, 0.16 + i * 0.025);
    const hh = (42 + (i % 3) * 16) * rev;
    const hit = scanX >= bx1 && scanX <= bx2;
    D.roundRect(ctx, bx1 + 1, yBase - hh, bw2 - 2, hh, 3);
    ctx.fillStyle = withAlpha(col, (kind === 'unlic' ? 0.55 : 0.38) + (hit ? 0.22 : 0)); ctx.fill();
    ctx.strokeStyle = withAlpha(col, hit ? 0.95 : 0.7); ctx.lineWidth = hit ? 1.6 : 1; ctx.stroke();
    if (bw2 > 22 && rev > 0.7) D.text(ctx, lab, (bx1 + bx2) / 2, yBase - hh - 7, { size: bw2 > 36 ? 9.4 : 8.2, family: 'mono', weight: 600, color: col, align: 'center' });
    if (bw2 > 58 && rev > 0.7) D.text(ctx, note, (bx1 + bx2) / 2, yBase + 18, { size: 8.8, family: 'mono', color: 'rgba(212,227,246,0.55)', align: 'center', maxWidth: bw2 - 4 });
  });
  D.line(ctx, scanX, yBase - 86, scanX, yBase + 4, { color: withAlpha(AM, 0.5), lw: 1.5, dash: [4, 4] });
  D.glowDot(ctx, scanX, yBase, 3.2, AM, 8, 0.9);
  // eksen etiketleri
  [1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11].forEach((f) => {
    const xx = fx(f);
    D.line(ctx, xx, yBase, xx, yBase + 5, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
    D.text(ctx, f === 1e4 ? '10 kHz' : f === 1e5 ? '100 kHz' : f === 1e6 ? '1 MHz' : f === 1e7 ? '10 MHz' : f === 1e8 ? '100 MHz' : f === 1e9 ? '1 GHz' : f === 1e10 ? '10 GHz' : '100 GHz', xx, yBase + 38, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'center' });
  });
  D.text(ctx, 'frekans →', x1, T.y + T.h - 10, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
  D.text(ctx, 'Aynı bantta farklı sistemler yalnızca kurallarla (güç, maske, zamanlama, coğrafi koruma) yan yana yaşayabilir.', T.x + 54, T.y + T.h - 10, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Alt sol: üç rejim kartı
  const cards = [
    ['LİSANSLI', 'Münhasır hak · ihale', 'Operatör kendi bandında girişimden korunur; kapsama/yatırım yükümlülükleri vardır. BTK 16 Ekim 2025 ihalesi: 700 MHz + 3,5 GHz’de 400 MHz; 5G 1 Nisan 2026’da kademeli hizmete girdi.', '#62b6ff'],
    ['LİSANSSIZ', 'Kurallara uyan herkes', '2,4 GHz ISM, 5 GHz U-NII, 6 GHz (Wi-Fi 6E/7). Güç, bant genişliği ve spektrum maskesi sınırları vardır; “lisanssız” kural dışı değildir.', GR],
    ['PAYLAŞIMLI', 'Katmanlı erişim', 'CBRS 3,5 GHz: SAS veritabanı öncelikli/ikincil kullanıcıları koordine eder. 6 GHz’de AFC, mevcut mikrodalga linklerini korur.', VI],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 44 + i * 276, y = 450, w = 264, h = 310;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.26), r: 18 });
    D.text(ctx, k, x + 18, y + 30, { size: 10.8, family: 'mono', weight: 600, color: c, ls: 0.9 });
    D.text(ctx, v, x + 18, y + 58, { size: 20, family: 'display', weight: 600, color: '#f4f8fd', ls: -0.3, maxWidth: w - 36 });
    D.line(ctx, x + 18, y + 74, x + w - 18, y + 74, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.paragraph(ctx, s, x + 18, y + 100, w - 36, { size: 12.4, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.55, maxLines: 9 });
  });

  // Alt sağ: alan kapasitesi
  const R = { x: 888, y: 450, w: 668, h: 310 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KAPASİTE NEREDEN GELİR? — ALAN KAPASİTESİ DENKLEMİ', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  D.panel(ctx, R.x + 22, R.y + 42, R.w - 44, 64, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(a, 0.26), r: 13 });
  D.text(ctx, 'C_alan ≈ N_hücre × B_kanal × η_tek akış × N_akış', R.x + 40, R.y + 80, { size: 18, family: 'mono', weight: 600, color: '#f4f8fd' });
  const levers = [['DAHA ÇOK HÜCRE', 'küçük hücre, mmWave yoğunlaştırma', CY], ['DAHA ÇOK SPEKTRUM', 'yeni bantlar, paylaşım, geniş kanal', GR], ['DAHA YÜKSEK VERİM', 'QAM, kodlama, OFDMA, hüzme', AM], ['DAHA ÇOK AKIŞ', 'MIMO, MU-MIMO, massive MIMO', VI]];
  levers.forEach(([k, s, c], i) => {
    const x = R.x + 24 + (i % 2) * 314, y = R.y + 118 + Math.floor(i / 2) * 52;
    D.panel(ctx, x, y, 302, 44, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 10 });
    D.circle(ctx, x + 16, y + 22, 4, { fill: c });
    D.text(ctx, k, x + 28, y + 18, { size: 10.4, family: 'mono', weight: 600, color: c });
    D.text(ctx, s, x + 28, y + 34, { size: 10.6, family: 'body', color: 'rgba(212,227,246,0.6)' });
  });
  // spektral verim mini barlar (göreli; 1G = 1×, sistem geneli)
  D.text(ctx, 'Spektral verim (göreli; 1G = 1×, sistem geneli)', R.x + 24, R.y + 224, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.56)' });
  const eff = [['1G', 1.0, '#9aa8bd'], ['2G', 2.5, CY], ['3G', 7.5, GR], ['4G', 27.5, AM], ['5G', 55.0, a]];
  eff.forEach(([n, v, c], i) => {
    const k = ep(u, 0.25 + i * 0.08, 0.45 + i * 0.08);
    const bx = R.x + 28 + i * 124, bw = 100, bh = (8 + (v / 55) * 38) * k;
    D.roundRect(ctx, bx, R.y + 280 - bh, bw, bh, 4); ctx.fillStyle = withAlpha(c, 0.72); ctx.fill();
    D.text(ctx, n, bx + 4, R.y + 294, { size: 9.8, family: 'mono', weight: 600, color: c });
    D.text(ctx, `${fmt(v, v < 10 ? 1 : 0)}×`, bx + bw, R.y + 294, { size: 9.4, family: 'mono', color: 'rgba(212,227,246,0.55)', align: 'right' });
  });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else if (E.sc === 4) scene5(E);
  else scene6(E);
}
