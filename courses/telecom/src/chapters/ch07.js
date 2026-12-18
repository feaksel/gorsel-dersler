// Bölüm 07 — Bakırın Sınırları (4 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#49c6b8', AM = '#fbbf24', VI = '#a78bfa', GR = '#6ee7a8', RED = '#ff7a6b', CO = '#ff9d5c';

// ---------- Sahne 1: Çift Burgu ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Çift Burgu: Gürültüyü Kandırmak', 'Bilgiyi tek telin toprağa göre geriliminde değil, iki tel arasındaki farkta taşı: ortak mod gürültü alıcıda silinir.');
  const noise = (xx) => Math.exp(-Math.pow((xx - 0.5) / 0.12, 2)) * (Math.sin(xx * 190 + t * 12) * 0.8 + Math.sin(xx * 420 - t * 7) * 0.4);
  // A: düz çift / tek uçlu
  const A = { x: 44, y: 214, w: 900, h: 166 };
  D.panel(ctx, A.x, A.y, A.w, A.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'A · DÜZ ÇİFT (TEK UÇLU): GÜRÜLTÜ SİNYALE BİNER', A.x + 20, A.y + 28, { size: 10.6, family: 'mono', weight: 600, color: RED, ls: 1.0 });
  const wy = A.y + 102;
  // gürültü kaynağı (üstten kabloya doğru yayılan girişim dalgaları)
  for (let k = 0; k < 3; k++) { ctx.save(); ctx.globalAlpha = 0.52 - k * 0.14; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(336, A.y + 58, 12 + k * 10 + mod(t * 14 + k * 6, 10), 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke(); ctx.restore(); }
  D.text(ctx, 'gürültü kaynağı', 336, A.y + 48, { size: 10.2, family: 'mono', color: RED, align: 'center' });
  D.line(ctx, A.x + 34, wy, A.x + 370, wy, { color: 'rgba(230,240,252,0.55)', lw: 2.4 });
  D.line(ctx, A.x + 34, wy + 36, A.x + 370, wy + 36, { color: 'rgba(230,240,252,0.22)', lw: 2 });
  D.arrow(ctx, A.x + 380, wy + 12, A.x + 418, wy + 12, { color: 'rgba(255,255,255,0.42)', lw: 2, head: 7 });
  D.text(ctx, 'V+', A.x + 40, wy - 12, { size: 11, family: 'mono', weight: 600, color: AM });
  D.text(ctx, 'toprak', A.x + 40, wy + 54, { size: 10, family: 'mono', color: 'rgba(206,222,246,0.5)' });
  // sinyal + gürültü grafiği
  const gx0 = A.x + 430, gw = A.w - 470, gyc = A.y + 96;
  D.line(ctx, gx0, gyc, gx0 + gw, gyc, { color: 'rgba(255,255,255,0.1)', lw: 1.2 });
  D.plot(ctx, (uu) => clamp(Math.sin(TAU * 4.2 * uu - t * 2.4) + 0.95 * noise(uu), -1.3, 1.3), { x: gx0, y: gyc, w: gw, amp: -34, color: RED, lw: 2.4, samples: 300, glow: 8 });
  D.text(ctx, 'alınan: sinyal + gürültü', gx0 + gw, A.y + A.h - 14, { size: 11.5, family: 'mono', weight: 600, color: '#ffb1a8', align: 'right' });

  // B: burgulu çift + diferansiyel alıcı (uçlar op-amp girişlerine tam bağlanır!)
  const B = { x: 44, y: 396, w: 900, h: 166 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.56)', stroke: withAlpha(GR, 0.24), r: 20 });
  D.text(ctx, 'B · BURGULU ÇİFT + DİFERANSİYEL ALICI: ORTAK MOD GÜRÜLTÜ SİLİNİR', B.x + 20, B.y + 28, { size: 10.6, family: 'mono', weight: 600, color: GR, ls: 0.9 });
  const by = B.y + 102, lx0 = B.x + 30, lx1 = B.x + 356;
  // iki burgulu tel (6.25 tam tur → sağ uçta tam by - 13 ve by + 13'te biter!)
  for (let k = 0; k < 2; k++) {
    D.plot(ctx, (uu) => Math.sin(uu * TAU * 6.25 + k * Math.PI), { x: lx0, y: by, w: lx1 - lx0, amp: -13, color: k === 0 ? AM : CY, lw: 2.6, samples: 220, glow: 5 });
  }
  // gürültü okları (iki tele eşit ve ayrık)
  const nMid = (lx0 + lx1) / 2;
  D.arrow(ctx, nMid - 14, by - 36, nMid - 14, by - 14, { color: RED, lw: 2, head: 6.5 });
  D.arrow(ctx, nMid + 14, by - 36, nMid + 14, by + 14, { color: RED, lw: 2, head: 6.5 });
  D.text(ctx, 'gürültü ikisine de eşit biner', nMid, B.y + 52, { size: 10.2, family: 'mono', weight: 600, color: RED, align: 'center' });
  // diferansiyel yükselteç
  const dx = B.x + 384;
  ctx.save(); ctx.strokeStyle = CY; ctx.fillStyle = 'rgba(73,198,184,0.12)'; ctx.lineWidth = 2.4; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(dx, by - 30); ctx.lineTo(dx + 52, by); ctx.lineTo(dx, by + 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  D.text(ctx, '+', dx + 10, by - 8, { size: 14, family: 'mono', weight: 700, color: AM });
  D.text(ctx, '−', dx + 10, by + 20, { size: 15, family: 'mono', weight: 700, color: CY });
  D.line(ctx, lx1, by - 13, dx, by - 13, { color: withAlpha(AM, 0.78), lw: 2.2 });
  D.line(ctx, lx1, by + 13, dx, by + 13, { color: withAlpha(CY, 0.78), lw: 2.2 });
  D.arrow(ctx, dx + 54, by, dx + 76, by, { color: 'rgba(255,255,255,0.45)', lw: 2, head: 7 });
  // temiz çıkış
  const ox0 = B.x + 500, ow = B.w - 540, oyc = by;
  D.line(ctx, ox0, oyc, ox0 + ow, oyc, { color: 'rgba(255,255,255,0.1)', lw: 1.2 });
  D.plot(ctx, (uu) => Math.sin(TAU * 4.2 * uu - t * 2.4), { x: ox0, y: oyc, w: ow, amp: -30, color: GR, lw: 2.8, samples: 240, glow: 10 });
  D.tag(ctx, dx + 26, by - 52, 'V+ − V−', { color: '#c7f7e0', bg: 'rgba(110,231,168,0.1)', border: withAlpha(GR, 0.3), size: 11.5, upper: false, ls: 0.2, align: 'center' });
  D.text(ctx, 'temiz çıkış', ox0 + ow, B.y + B.h - 14, { size: 11.5, family: 'mono', weight: 600, color: GR, align: 'right' });
  D.text(ctx, 'Burgu: gürültü iki tele eşit ve aynı yönde kuple eder → ortak mod.', B.x + 20, B.y + B.h - 14, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.56)' });

  // Alt: diferansiyel formül kartları
  const cards = [
    ['DİFERANSİYEL SİNYAL', 'V_diff = V+ − V−', 'Bilgi iki tel arasındaki farkta taşınır.', AM],
    ['ORTAK MOD GÜRÜLTÜ', 'V_cm = (V+ + V−) / 2', 'İki tele aynı yönde binen gürültü; alıcı çıkarır (CMRR).', RED],
    ['BURGU NEDEN?', 'eşit kuplaj + denge', 'Tel çifti burgulamak, gürültünün iki tele eşit binmesini ve yayılan alanın komşu çiftlerde dengelenmesini sağlar.', GR],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 44 + i * 304, y = 580, w = 288, h = 180;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    D.text(ctx, k, x + 18, y + 28, { size: 10.2, family: 'mono', weight: 600, color: c, ls: 0.9 });
    D.text(ctx, v, x + 18, y + 62, { size: 17, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.paragraph(ctx, s, x + 18, y + 94, w - 36, { size: 12.2, weight: 500, color: 'rgba(212,227,246,0.64)', lh: 1.48, maxLines: 4 });
  });

  // Sağ: 4 çiftli kablo kesiti + kategoriler
  const R = { x: 964, y: 214, w: 592, h: 546 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, '4 ÇİFTLİ KABLO — KATEGORİ MERDİVENİ', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  // kesit
  const ccx = R.x + 114, ccy = R.y + 172;
  D.circle(ctx, ccx, ccy, 92, { fill: '#0e1828', stroke: 'rgba(255,255,255,0.22)', lw: 2.5 });
  D.line(ctx, ccx - 52, ccy, ccx + 52, ccy, { color: 'rgba(255,255,255,0.12)', lw: 3 });
  D.line(ctx, ccx, ccy - 52, ccx, ccy + 52, { color: 'rgba(255,255,255,0.12)', lw: 3 });
  const pairPos = [[-36, -36, '#ff8a4c', '#f5d59a'], [36, -36, '#6ee7a8', '#49c6b8'], [-36, 36, '#62b6ff', '#a78bfa'], [36, 36, '#c084fc', '#ff9d5c']];
  pairPos.forEach(([dx, dy, c1, c2]) => {
    D.circle(ctx, ccx + dx, ccy + dy, 27, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.12)', lw: 1.5 });
    D.circle(ctx, ccx + dx - 8, ccy + dy + 4, 8, { fill: c1, stroke: '#0a1322', lw: 1.5 });
    D.circle(ctx, ccx + dx + 8, ccy + dy - 4, 8, { fill: c2, stroke: '#0a1322', lw: 1.5 });
    D.circle(ctx, ccx + dx - 8, ccy + dy + 4, 2.5, { fill: '#e8b07a' }); D.circle(ctx, ccx + dx + 8, ccy + dy - 4, 2.5, { fill: '#e8b07a' });
  });
  D.circle(ctx, ccx, ccy, 92, { stroke: withAlpha(a, 0.55), lw: 2.2 });
  D.text(ctx, '4 çift = 8 tel', ccx, R.y + 292, { size: 13, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'her çift 100 Ω', ccx, R.y + 312, { size: 11.5, family: 'mono', color: 'rgba(212,227,246,0.58)', align: 'center' });
  // kategori barları
  const cats = [
    ['Cat 5e', 100, '1G / 100 m · 2,5G kısa', 'rgba(255,255,255,0.34)'],
    ['Cat 6', 250, '1G / 100 m · 10G / 55 m', CY],
    ['Cat 6A', 500, '10G / 100 m · yabancı karışma azaltılmış', a],
    ['Cat 7 / 7A', 600, '600/1000 MHz · özel konnektör', VI],
    ['Cat 8', 2000, '25G/40G / 30 m · veri merkezi', '#ff6ac1'],
  ];
  const bx0 = R.x + 234, by0 = R.y + 56, bwMax = 300;
  cats.forEach(([n, mhz, note, c], i) => {
    const y = by0 + i * 86;
    D.text(ctx, n, bx0, y + 16, { size: 15, family: 'display', weight: 600, color: '#f4f8fd' });
    D.text(ctx, `${mhz} MHz`, bx0 + bwMax + 12, y + 16, { size: 13.5, family: 'mono', weight: 600, color: c, align: 'right' });
    const w = Math.sqrt(mhz / 2000) * bwMax;
    D.roundRect(ctx, bx0, y + 26, bwMax, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = i === 2 ? 14 : 6; D.roundRect(ctx, bx0, y + 26, Math.max(8, w), 10, 5); ctx.fillStyle = c; ctx.fill(); ctx.restore();
    D.text(ctx, note, bx0, y + 56, { size: 11, family: 'mono', color: 'rgba(212,227,246,0.56)' });
  });
  D.text(ctx, 'Kategori, çiftin taşıyabildiği frekans bandını (MHz) ve ekranlama kalitesini tanımlar.', R.x + 22, R.y + R.h - 16, { size: 11.6, family: 'body', color: 'rgba(212,227,246,0.58)', maxWidth: R.w - 44 });
}

// ---------- Sahne 2: Ethernet PHY Evrimi ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Ethernet PHY Evrimi: 10M'den 10G'ye", 'Aynı sekiz tel, her nesilde daha zeki bir analog haberleşme problemi: daha çok seviye, daha çok işlem gücü.');
  const phases = [
    { y: '1990', n: '10BASE-T', pairs: '2 çift (ayrı yön)', sym: 'Manchester', baud: '20 MBd (10 Mb/s)', bits: '1 bit/2 yarı-darbe', speed: '10 Mbit/s', col: 'rgba(212,227,246,0.6)', note: 'Basit, gürültüye dayanıklı; her bit iki yarıda zıt seviye (20 MBd hat hızı).' },
    { y: '1995', n: '100BASE-TX', pairs: '2 çift (ayrı yön)', sym: '4B5B + MLT-3', baud: '125 MBd', bits: '4B5B (4 bit → 5 bit)', speed: '100 Mbit/s', col: CY, note: 'MLT-3 üç seviye (−1, 0, +1); spektrumu 31,25 MHz’e indirir.' },
    { y: '1999', n: '1000BASE-T', pairs: '4 çift, çift yönlü', sym: 'PAM-5', baud: '125 MBd', bits: '2 bit/sembol/çift', speed: '1 Gbit/s', col: a, note: '5 seviyeden 1’i trellis kodu için; 4×125×2 = 1000 Mbit/s.' },
    { y: '2006', n: '10GBASE-T', pairs: '4 çift, çift yönlü', sym: 'PAM-16 + 128-DSQ + LDPC', baud: '800 MBd', bits: '3,125 bit/sembol/çift', speed: '10 Gbit/s', col: '#ff6ac1', note: 'Hat kodlama + LDPC sonrası bilgi oranı; DSP’li analog modem.' },
  ];
  const active = u < 0.27 ? 0 : u < 0.44 ? 1 : u < 0.62 ? 2 : 3;
  // Üst: 4 evrim kartı
  phases.forEach((p, i) => {
    const x = 44 + i * 380, y = 214, w = 360, h = 246, on = i === active;
    D.panel(ctx, x, y, w, h, { fill: on ? D.mix('#081019', p.col, 0.1) : 'rgba(6,11,21,0.58)', stroke: on ? withAlpha(p.col, 0.62) : 'rgba(255,255,255,0.08)', r: 20, shadow: on });
    ctx.save(); ctx.globalAlpha *= on ? 1 : 0.62;
    D.text(ctx, p.y, x + 20, y + 30, { size: 11.5, family: 'mono', weight: 600, color: p.col });
    D.text(ctx, p.n, x + 20, y + 66, { size: 25, family: 'display', weight: 600, color: '#f5f9fe', ls: -0.5 });
    D.text(ctx, p.speed, x + w - 20, y + 64, { size: 17, family: 'mono', weight: 600, color: p.col, align: 'right' });
    D.line(ctx, x + 20, y + 84, x + w - 20, y + 84, { color: 'rgba(255,255,255,0.09)', lw: 1 });
    const rows = [['ÇİFT', p.pairs], ['KODLAMA', p.sym], ['SEMBOL HIZI', p.baud], ['VERİM', p.bits]];
    rows.forEach(([k, v], r) => {
      const yy = y + 108 + r * 25;
      D.text(ctx, k, x + 20, yy, { size: 9.6, family: 'mono', color: 'rgba(206,224,244,0.48)', ls: 0.5 });
      D.text(ctx, v, x + w - 20, yy, { size: 12, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.86)', align: 'right' });
    });
    // hız barı (log)
    const frac = [Math.log10(10), Math.log10(100), Math.log10(1000), Math.log10(10000)].map((v) => (v - 1) / 3)[i];
    D.roundRect(ctx, x + 20, y + h - 28, w - 40, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, x + 20, y + h - 28, Math.max(8, (w - 40) * (0.12 + 0.88 * frac)), 8, 4); ctx.fillStyle = p.col; ctx.fill();
    ctx.restore();
  });
  // aktif not + sağında aktif PHY özet rozeti (tam 1512 px genişlik — boşluk yok!)
  D.panel(ctx, 44, 476, 1512, 64, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(phases[active].col, 0.34), r: 14 });
  D.tag(ctx, 64, 508, `${phases[active].n} · ${phases[active].sym}`, { color: '#07101a', bg: phases[active].col, size: 11.5, weight: 700, upper: false });
  D.text(ctx, phases[active].note, 340, 513, { size: 14.8, family: 'body', weight: 500, color: 'rgba(228,239,252,0.88)' });
  D.text(ctx, `${phases[active].speed}  ·  ${phases[active].pairs}`, 1534, 513, { size: 12.2, family: 'mono', weight: 600, color: phases[active].col, align: 'right' });

  // Alt sol: PAM seviyeleri
  const L = { x: 44, y: 556, w: 880, h: 204 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'PAM — SEVİYE SAYISI VE GÖZ ARALIĞI', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  // PAM-5 (seviye çizgileri + canlı akan 5-seviyeli sembol dalgası)
  const p5x = L.x + 42, p5y = L.y + 118, p5h = 48, p5w = 196;
  [-1, -0.5, 0, 0.5, 1].forEach((lv, i) => {
    D.line(ctx, p5x, p5y - lv * p5h, p5x + p5w, p5y - lv * p5h, { color: withAlpha(a, 0.22 + (i % 2) * 0.14), lw: 1.4 });
  });
  {
    const syms = 10, sw = p5w / syms, shift = Math.floor(t * 4.5);
    ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.shadowColor = a; ctx.shadowBlur = 8; ctx.beginPath();
    for (let s = 0; s < syms; s++) {
      const lv = (Math.floor(D.rand((s + shift) * 2.71 + 1) * 5) - 2) * 0.5;
      const xx = p5x + s * sw, yy = p5y - lv * p5h;
      if (s === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      ctx.lineTo(xx + sw, yy);
    }
    ctx.stroke(); ctx.restore();
  }
  D.text(ctx, 'PAM-5 · 5 seviye', p5x, p5y - p5h - 14, { size: 12.2, family: 'mono', weight: 600, color: a });
  D.text(ctx, '4 bilgi + 1 trellis', p5x, p5y + p5h + 20, { size: 10.6, family: 'mono', color: 'rgba(212,227,246,0.56)' });
  // PAM-16 (seviye çizgileri + canlı akan 16-seviyeli sembol dalgası)
  const p16x = L.x + 482, p16y = L.y + 118, p16w = 224;
  for (let i = 0; i < 16; i++) {
    const lv = -1 + i * (2 / 15), yy = p16y - lv * p5h;
    D.line(ctx, p16x, yy, p16x + p16w, yy, { color: withAlpha('#ff6ac1', 0.12 + (i % 2) * 0.12), lw: 1.1 });
  }
  {
    const syms = 14, sw = p16w / syms, shift = Math.floor(t * 7);
    ctx.save(); ctx.strokeStyle = '#ff6ac1'; ctx.lineWidth = 2.2; ctx.shadowColor = '#ff6ac1'; ctx.shadowBlur = 8; ctx.beginPath();
    for (let s = 0; s < syms; s++) {
      const lv = -1 + Math.floor(D.rand((s + shift) * 4.13 + 7) * 16) * (2 / 15);
      const xx = p16x + s * sw, yy = p16y - lv * p5h;
      if (s === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      ctx.lineTo(xx + sw, yy);
    }
    ctx.stroke(); ctx.restore();
  }
  D.text(ctx, 'PAM-16 · 16 seviye', p16x, p16y - p5h - 14, { size: 12.2, family: 'mono', weight: 600, color: '#ff9ad6' });
  D.text(ctx, 'Seviyeler sıkışır → DSP ve LDPC şart', p16x, p16y + p5h + 20, { size: 10.6, family: 'mono', color: 'rgba(212,227,246,0.56)' });
  // araya ok
  D.arrow(ctx, L.x + 266, p5y, L.x + 454, p5y, { color: 'rgba(255,255,255,0.36)', lw: 2.4, head: 9 });
  D.text(ctx, 'daha çok bit/sembol', L.x + 360, p5y - 14, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(222,236,251,0.72)', align: 'center' });
  D.text(ctx, 'yüksek SNR + DSP', L.x + 360, p5y + 24, { size: 11, family: 'mono', color: 'rgba(222,236,251,0.56)', align: 'center' });

  // Alt sağ: 1G / 10G hesap + DSP
  const R = { x: 944, y: 556, w: 612, h: 204 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'HESAP — 1G ve 10G AYNI 100 m KABLODA', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  D.panel(ctx, R.x + 22, R.y + 42, R.w - 44, 46, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(a, 0.25), r: 11 });
  D.text(ctx, '4 çift × 125 MBd × 2 bit = 1 000 Mbit/s', R.x + 40, R.y + 71, { size: 16, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.panel(ctx, R.x + 22, R.y + 96, R.w - 44, 46, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha('#ff6ac1', 0.3), r: 11 });
  D.text(ctx, '4 çift × 800 MBd × 3,125 bit = 10 000 Mbit/s', R.x + 40, R.y + 125, { size: 15.5, family: 'mono', weight: 600, color: '#ffd7ef' });
  const chips = ['yankı iptali', 'NEXT / FEXT iptali', 'eğitim dizileri', '128-DSQ eşleme', 'LDPC', 'DSP eşitleme'];
  let cx = R.x + 22, cy = R.y + 156;
  chips.forEach((c) => {
    const w = D.measureTag(ctx, c, { size: 10.6, padX: 8, upper: false, ls: 0.1 }) + 8;
    if (cx + w > R.x + R.w - 14) { cx = R.x + 22; cy += 30; }
    D.tag(ctx, cx + 4, cy, c, { color: '#ffd7ef', bg: 'rgba(255,106,193,0.08)', border: 'rgba(255,106,193,0.26)', size: 10.6, upper: false, ls: 0.1, padX: 8, padY: 5 });
    cx += w + 2;
  });
}

// ---------- Sahne 3: DSL & DOCSIS ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('DSL & DOCSIS: Mevcut Kabloyu Zorlamak', 'Telefon çifti ve koaksiyel zaten evdeydi. DMT ve OFDM, zayıflayan hattı tonlara bölüp her tona kaldırabileceği kadar bit yükler.');
  const GR = '#6ee7a8', AM = '#fbbf24', VI = '#a78bfa';
  // Sol: DSL DMT
  const L = { x: 44, y: 214, w: 892, h: 342 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DSL — DMT: TON BAŞINA UYARLAMALI QAM (BİT YÜKLEME)', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const x0 = L.x + 48, x1 = L.x + L.w - 36, w = x1 - x0, baseY = L.y + L.h - 52, topY = L.y + 76, h = baseY - topY;
  D.line(ctx, x0, baseY, x1 + 6, baseY, { color: 'rgba(255,255,255,0.22)', lw: 1.5 });
  D.line(ctx, x0, baseY, x0, topY - 8, { color: 'rgba(255,255,255,0.22)', lw: 1.5 });
  const nT = 28, slot = w / nT;
  // zayıflama eğrisi (yüksek frekansta artan dB kaybı)
  const loss = (uu) => 0.18 + 0.74 * Math.pow(uu, 1.55);
  D.plot(ctx, loss, { x: x0, y: topY, w, amp: h * 0.86, color: '#ff7a6b', lw: 2.6, samples: 160, glow: 8, alpha: 0.8 });
  // tonlar
  for (let i = 0; i < nT; i++) {
    const uu = (i + 0.5) / nT;
    const snr = clamp(1.08 - loss(uu), 0.05, 0.92);
    const bitsN = Math.round(clamp(snr * 11.5, 0, 12));
    const bx = x0 + i * slot + slot * 0.18, bw = slot * 0.64;
    const bh = Math.max(5, (bitsN / 12) * (h * 0.62));
    if (bitsN > 0) {
      const col = [CY, a, VI, GR][Math.min(3, Math.floor(bitsN / 3.2))];
      ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 6;
      D.roundRect(ctx, bx, baseY - bh, bw, bh, 3); ctx.fillStyle = withAlpha(col, 0.78); ctx.fill(); ctx.restore();
      D.text(ctx, `${bitsN}`, bx + bw / 2, baseY - bh - 7, { size: 9.2, family: 'mono', weight: 600, color: col, align: 'center' });
      // küçük QAM noktaları (tam sayı ızgara — çubuk sınırları içinde kalır!)
      const cols = Math.min(4, Math.max(1, Math.ceil(bitsN / 2)));
      const rows = Math.min(4, Math.max(1, Math.floor((bh - 8) / 6)));
      const dotAreaH = Math.min(bh - 8, rows * 5.5);
      for (let a1 = 0; a1 < cols; a1++) for (let a2 = 0; a2 < rows; a2++) {
        D.circle(ctx, bx + bw * (a1 + 0.5) / cols, baseY - 4 - dotAreaH * (a2 + 0.5) / rows, 0.9, { fill: 'rgba(7,12,22,0.62)' });
      }
    } else D.roundRect(ctx, bx, baseY - 5, bw, 5, 2.5), ctx.fillStyle = 'rgba(255,255,255,0.14)', ctx.fill();
  }
  // bant sınırları
  [[0.31, 'ADSL2+ 2,2 MHz'], [0.55, 'VDSL2 17,7 / 35,3 MHz'], [0.86, 'G.fast 106 / 212 MHz']].forEach(([frac, lab], i) => {
    const xx = x0 + frac * w;
    D.line(ctx, xx, topY - 6, xx, baseY, { color: 'rgba(255,255,255,0.2)', lw: 1.3, dash: [4, 5] });
    D.text(ctx, lab, xx, topY - 14, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(222,236,252,0.62)', align: 'center' });
  });
  D.text(ctx, 'frekans →', x1, baseY + 22, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  D.text(ctx, 'SNR / bit ↑', x0 - 8, topY - 14, { size: 10.5, family: 'mono', color: '#ffb1a8' });
  D.text(ctx, 'kırmızı: düşen kanal kazancı', x1 - 4, topY + 28, { size: 9.8, family: 'mono', color: '#ffb1a8', align: 'right' });
  D.text(ctx, 'Yüksek frekans daha çok zayıflar → SNR düşer → az bit yüklenir; çok zayıf tonlar kapatılır. Kısa hat = yüksek hız.', L.x + 22, L.y + L.h - 12, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ: DOCSIS ağı
  const R = { x: 956, y: 214, w: 600, h: 342 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DOCSIS — KABLO TV KOAKSİYELİNDE GENİŞ BANT', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  // CMTS → fiber node → coax tree → evler
  const cmX = R.x + 56, cmY = R.y + 110;
  D.panel(ctx, cmX - 36, cmY - 30, 96, 60, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.4), r: 10 });
  D.text(ctx, 'CMTS', cmX + 12, cmY + 4, { size: 13, family: 'mono', weight: 600, color: a, align: 'center' });
  const fnX = R.x + 242, fnY = cmY;
  D.line(ctx, cmX + 62, cmY, fnX - 28, fnY, { color: b, lw: 3 });
  for (let k = 0; k < 3; k++) D.glowDot(ctx, lerp(cmX + 62, fnX - 28, mod(t * 0.5 + k / 3, 1)), cmY, 3.2, b, 10, 0.9);
  D.circle(ctx, fnX, fnY, 22, { fill: D.mix('#081019', a, 0.25), stroke: a, lw: 2.4 });
  D.text(ctx, 'Fiber', fnX, fnY + 36, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'düğüm', fnX, fnY + 51, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.56)', align: 'center' });
  // koaksiyel ağaç (dikey gövde tam dallara oturur, paketler evlere kadar dallanır!)
  const treeX = R.x + 410, homes = [[R.x + 520, R.y + 74], [R.x + 534, R.y + 152], [R.x + 510, R.y + 232]];
  D.line(ctx, fnX + 24, fnY, treeX, fnY, { color: a, lw: 3.2 });
  D.line(ctx, treeX, homes[0][1], treeX, homes[2][1], { color: a, lw: 3 });
  homes.forEach(([hx, hy], hi) => {
    D.line(ctx, treeX, hy, hx - 14, hy, { color: a, lw: 2.2 });
    const sb = mod(t * 0.75 + hi * 0.33, 1);
    D.glowDot(ctx, lerp(treeX, hx - 14, sb), hy, 2.8, AM, 8, 0.85 * Math.min(1, sb * 6, (1 - sb) * 6));
    D.circle(ctx, treeX, hy, 5, { fill: a });
    D.roundRect(ctx, hx - 12, hy - 14, 28, 28, 5); ctx.fillStyle = 'rgba(8,13,24,0.9)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, '⌂', hx + 2, hy + 1, { size: 15, color: '#ffd6aa', align: 'center', baseline: 'middle' });
    D.text(ctx, 'modem', hx + 2, hy + 28, { size: 9.5, family: 'mono', color: 'rgba(212,227,246,0.56)', align: 'center' });
  });
  for (let k = 0; k < 3; k++) D.glowDot(ctx, lerp(fnX + 24, treeX, mod(t * 0.8 + k / 3, 1)), fnY, 3, AM, 8, 0.85);
  // OFDM/DOCSIS spektrum şeridi
  const dx0 = R.x + 40, dx1 = R.x + R.w - 36, dy = R.y + 290, dw = dx1 - dx0;
  D.text(ctx, 'AŞAĞI YÖN: OFDM (geniş kanal) · YUKARI YÖN: OFDMA · 4096-QAM’e kadar', dx0, dy - 12, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(222,236,251,0.66)' });
  for (let i = 0; i < 24; i++) {
    const on = i < 15, col = [CY, VI, GR, AM][i % 4];
    D.roundRect(ctx, dx0 + i * (dw / 24) + 1.5, dy, dw / 24 - 3, 22, 3); ctx.fillStyle = on ? withAlpha(col, 0.6) : 'rgba(255,255,255,0.06)'; ctx.fill();
  }
  D.text(ctx, 'Paylaşımlı koaksiyel: komşu yoğunluğu ve saat zirvesi hızı etkiler.', R.x + 22, R.y + R.h - 10, { size: 11.4, family: 'body', color: 'rgba(212,227,246,0.56)' });

  // Alt: karşılaştırma kartları
  const cards = [
    ['ADSL / VDSL / G.fast', 'DMT · telefon çifti', 'ADSL2+ ~2,2 MHz; VDSL2 17,7/35,3 MHz; G.fast 106/212 MHz (TDD). Hız mesafeyle sert düşer; kısa hatta Gbit/s.', CY],
    ['DOCSIS 3.1', 'OFDM + OFDMA · koaksiyel', 'Aşağı yönde geniş OFDM kanalı, yukarıda OFDMA; 4096-QAM’e kadar yoğun düzenler. Ortam paylaşımlı; yönetim CMTS’te.', a],
    ['ORTAK FİKİR', 'Su doldurma / bit yükleme', 'Kanal iyi olan frekanslara çok bit, zayıf olanlara az bit. DSL ve DOCSIS, OFDM ailesinin kablodaki iki büyük uygulamasıdır.', VI],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 44 + i * 508, y = 578, w = 492, h = 182;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    D.text(ctx, k, x + 22, y + 30, { size: 11, family: 'mono', weight: 600, color: c, ls: 0.9 });
    D.text(ctx, v, x + 22, y + 62, { size: 21, family: 'display', weight: 600, color: '#f4f8fd', ls: -0.3 });
    D.paragraph(ctx, s, x + 22, y + 92, w - 44, { size: 12.8, weight: 500, color: 'rgba(212,227,246,0.64)', lh: 1.5, maxLines: 4 });
  });
}

// ---------- Sahne 4: Koaksiyel, PoE, EMC, TDR ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Koaksiyel, PoE ve Saha', 'Koaksiyel alanı içeride hapseder. PoE aynı çiftlerden veriyle birlikte DC güç taşır; TDR yansıyan darbeyle arızayı bulur.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', RED = '#ff7a6b';
  // Sol: koaksiyel kesit (yatay kablo görünümü + kesit)
  const L = { x: 44, y: 214, w: 600, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KOAKSİYEL KABLO — ALAN İÇERİDE HAPSOLUR', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  // kesit (üstte büyük — etiketler panel içinde kalır)
  const ccx = L.x + 286, ccy = L.y + 186;
  // dış kılıf
  D.circle(ctx, ccx, ccy, 124, { fill: '#0c1626', stroke: '#4b5a70', lw: 9 });
  // örgü ekran
  D.circle(ctx, ccx, ccy, 106, { stroke: withAlpha(a, 0.75), lw: 10, dash: [4, 4] });
  // dielektrik (iç iletken ile ekran arası kesintisiz yalıtkan)
  D.circle(ctx, ccx, ccy, 94, { fill: '#0c1628', stroke: 'rgba(255,255,255,0.14)', lw: 1.4 });
  D.circle(ctx, ccx, ccy, 14, { fill: '#e0a35a', stroke: '#ffe0b5', lw: 2.4 });
  // E radyal, B halkasal
  for (let i = 0; i < 12; i++) { const ang = (i / 12) * TAU; D.arrow(ctx, ccx + Math.cos(ang) * 18, ccy + Math.sin(ang) * 18, ccx + Math.cos(ang) * 86, ccy + Math.sin(ang) * 86, { color: withAlpha(AM, 0.5), lw: 1.5, head: 6 }); }
  for (let k = 0; k < 3; k++) { ctx.save(); ctx.strokeStyle = withAlpha(VI, 0.6); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 22; ctx.beginPath(); ctx.arc(ccx, ccy, 34 + k * 19, 0, TAU); ctx.stroke(); ctx.restore(); }
  // etiket çizgileri
  const lab = (tx, ty, lx, ly, s, c) => { D.line(ctx, tx, ty, lx, ly, { color: withAlpha(c, 0.6), lw: 1.3 }); D.circle(ctx, tx, ty, 3.5, { fill: c }); D.text(ctx, s, lx + (lx > ccx ? 6 : -6), ly + 4, { size: 11, family: 'mono', weight: 600, color: c, align: lx > ccx ? 'left' : 'right' }); };
  lab(ccx + 84, ccy - 65, ccx + 146, ccy - 92, 'ekran (örgü+folyo)', a);
  lab(ccx + 48, ccy + 60, ccx + 146, ccy + 96, 'dielektrik (PE)', '#d7e3f5');
  lab(ccx, ccy, ccx - 154, ccy - 78, 'iç iletken', '#ffd9a8');
  lab(ccx - 88, ccy - 86, ccx - 154, ccy - 110, 'dış kılıf', '#9db0c8');
  // alt bilgi kartları
  const info = [['EMPEDANS', '50 Ω (RF test) · 75 Ω (video/kablo)'], ['ALAN', 'E radyal + B halkasal → TEM modu, dışarı sızıntı az'], ['DERİ ETKİSİ', 'Yüksek frekansta akım yüzeyde akar → zayıflama ∝ √f']];
  info.forEach(([k, v], i) => {
    const y = L.y + 358 + i * 58;
    D.panel(ctx, L.x + 22, y, L.w - 44, 48, { fill: 'rgba(8,13,24,0.72)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
    D.text(ctx, k, L.x + 38, y + 29, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 0.8 });
    D.text(ctx, v, L.x + 154, y + 29, { size: 12.2, family: 'body', weight: 500, color: 'rgba(222,236,252,0.8)' });
  });

  // Sağ üst: PoE
  const R = { x: 664, y: 214, w: 892, h: 292 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'PoE — VERİ + DC GÜÇ AYNI ÇİFTLERDE', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  // PSE & PD — alttaki 802.3 kartlarından tamamen bağımsız
  const pse = { x: R.x + 30, y: R.y + 56, w: 130, h: 158 }, pd = { x: R.x + 700, y: R.y + 56, w: 152, h: 158 };
  D.panel(ctx, pse.x, pse.y, pse.w, pse.h, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.42), r: 14 });
  D.text(ctx, 'PSE', pse.x + 65, pse.y + 24, { size: 15, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'switch / enjektör', pse.x + 65, pse.y + 42, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.58)', align: 'center' });
  D.text(ctx, 'DC', pse.x + 65, pse.y + 96, { size: 22, family: 'mono', weight: 600, color: AM, align: 'center' });
  D.text(ctx, '54 V', pse.x + 65, pse.y + 118, { size: 12.2, family: 'mono', weight: 600, color: AM, align: 'center' });
  D.text(ctx, 'veri', pse.x + 65, pse.y + 146, { size: 12, family: 'mono', weight: 600, color: CY, align: 'center' });
  // PD
  D.panel(ctx, pd.x, pd.y, pd.w, pd.h, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(GR, 0.42), r: 14 });
  D.text(ctx, 'PD', pd.x + 76, pd.y + 24, { size: 15, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.text(ctx, 'AP / kamera / telefon', pd.x + 76, pd.y + 42, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.58)', align: 'center' });
  D.text(ctx, 'DC/DC', pd.x + 76, pd.y + 92, { size: 16, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.text(ctx, 'yük →', pd.x + 76, pd.y + 116, { size: 12, family: 'mono', color: 'rgba(222,238,252,0.8)', align: 'center' });
  D.text(ctx, 'veri', pd.x + 76, pd.y + 146, { size: 12, family: 'mono', weight: 600, color: CY, align: 'center' });
  // kablo çiftleri ve merkez kademeli trafolar: AYNI çiftlerde hem DC 54V (PSE→PD) hem çift yönlü AC veri (↔)!
  const wireY = [R.y + 96, R.y + 118, R.y + 144, R.y + 166];
  const txL = pse.x + pse.w + 18, txR = pd.x - 18;
  // PSE/PD iç bağlantıları → trafo merkez kademe → hat telleri (kopukluk yok!)
  [R.y + 107, R.y + 155].forEach((ty) => {
    D.line(ctx, pse.x + pse.w, ty, txL - 10, ty, { color: withAlpha(AM, 0.65), lw: 2 });
    D.line(ctx, txR + 10, ty, pd.x, ty, { color: withAlpha(AM, 0.65), lw: 2 });
    D.circle(ctx, txL, ty, 11, { fill: '#0b1424', stroke: withAlpha(AM, 0.72), lw: 2 });
    D.circle(ctx, txR, ty, 11, { fill: '#0b1424', stroke: withAlpha(AM, 0.72), lw: 2 });
  });
  wireY.forEach((yy) => D.line(ctx, txL + 10, yy, txR - 10, yy, { color: 'rgba(180,224,242,0.36)', lw: 2.2 }));
  D.text(ctx, 'merkez kademe trafoları: aynı çiftte ortak mod DC + diferansiyel AC', R.x + R.w / 2, R.y + 216, { size: 10.4, family: 'mono', color: 'rgba(212,227,246,0.62)', align: 'center', maxWidth: 480 });
  // AYNI çiftlerde hem DC güç (PSE→PD, amber) hem çift yönlü AC veri (↔, cyan)
  for (let k = 0; k < 4; k++) {
    const sF = mod(t * 0.44 + k / 4, 1);
    const dir = k % 2 === 0 ? sF : 1 - sF;
    D.glowDot(ctx, lerp(txL + 12, txR - 12, dir), wireY[k], 3.1, CY, 10, Math.min(1, sF * 8, (1 - sF) * 8) * 0.92);
    const sP = mod(t * 0.24 + k / 4, 1);
    D.glowDot(ctx, lerp(txL + 12, txR - 12, sP), wireY[k], 4.2, AM, 12, Math.min(1, sP * 6, (1 - sP) * 6) * 0.85);
  }
  D.text(ctx, 'DC 54 V (ortak mod) →', txL + 14, wireY[0] - 16, { size: 10.5, family: 'mono', weight: 600, color: AM });
  D.text(ctx, 'AC veri (diferansiyel) ↔', txR - 14, wireY[3] + 20, { size: 10.5, family: 'mono', weight: 600, color: CY, align: 'right' });
  // PoE tablosu
  const poe = [['802.3af', '15,4 W', '12,95 W'], ['802.3at', '30 W', '25,5 W'], ['802.3bt Tip 3', '60 W', '51 W'], ['802.3bt Tip 4', '90 W', '71,3 W']];
  poe.forEach(([n, pseW, pdW], i) => {
    const x = R.x + 28 + i * 212, y = R.y + 238, w = 200, h = 42;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.72)', stroke: 'rgba(255,255,255,0.075)', r: 10 });
    D.text(ctx, n, x + 10, y + 17, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.8)' });
    D.text(ctx, `PSE ${pseW} → PD ${pdW}`, x + 10, y + 34, { size: 10.2, family: 'mono', color: a });
  });

  // Sağ alt sol: TDR
  const T = { x: 664, y: 524, w: 524, h: 236 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TDR — YANSIMANIN DÖNÜŞ SÜRESİYLE ARIZA YERİ', T.x + 22, T.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const tx0 = T.x + 44, tx1 = T.x + T.w - 30, tyb = T.y + T.h - 44, tyc = T.y + 150, tw = tx1 - tx0;
  D.line(ctx, tx0, tyc, tx1, tyc, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  D.line(ctx, tx0, tyb, tx1, tyb, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  // canlı giden darbe + arızadan yansıma animasyonu
  const rX = tx0 + 50 + tw * 0.52;
  const sweep = mod(t * 0.35, 1);
  const bump = (cx2, amp2, w2, col, al = 1) => { ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.beginPath(); for (let i = -40; i <= 40; i++) { const xx = cx2 + i * 1.4; const yy = tyc - amp2 * Math.exp(-(i * i) / (w2 * w2 * 0.35)); if (i === -40) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); ctx.restore(); };
  bump(tx0 + 50, 46, 20, CY);
  D.text(ctx, 'giden darbe', tx0 + 50, tyc - 56, { size: 11, family: 'mono', weight: 600, color: CY, align: 'center' });
  bump(rX, 26, 24, AM);
  D.text(ctx, 'yansıma (açık devre: +)', rX, tyc - 36, { size: 11, family: 'mono', weight: 600, color: AM, align: 'center' });
  // tarama noktası (giden ve dönen darbe üzerinde canlı nabız)
  const scanX = lerp(tx0, tx1, sweep);
  const scanAmp = 46 * Math.exp(-Math.pow((scanX - (tx0 + 50)) / 18, 2)) + 26 * Math.exp(-Math.pow((scanX - rX) / 21, 2));
  D.glowDot(ctx, scanX, tyc - scanAmp, 4, sweep < 0.38 ? CY : AM, 12, 0.92);
  D.line(ctx, rX, tyc + 8, rX, tyb, { color: withAlpha(AM, 0.45), lw: 1.4, dash: [4, 4] });
  D.text(ctx, 't = 1,0 µs', rX + 8, tyb - 8, { size: 11, family: 'mono', weight: 600, color: AM });
  D.text(ctx, 'zaman →', tx1, tyb + 18, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  D.text(ctx, 'd = v·t / 2 = (2×10⁸ m/s × 1×10⁻⁶ s) / 2 = 100 m', tx0, T.y + T.h - 12, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(232,242,253,0.86)' });
  D.panel(ctx, T.x + T.w - 216, T.y + 44, 196, 30, { fill: 'rgba(8,13,24,0.82)', stroke: 'rgba(255,255,255,0.08)', r: 9 });
  D.text(ctx, 'polarite: açık + / kısa −', T.x + T.w - 118, T.y + 63, { size: 10.2, family: 'mono', color: 'rgba(222,236,252,0.74)', align: 'center' });

  // Sağ alt sağ: EMC/EMI (ferrit ve ekran sonrası kablo temiz yeşile döner!)
  const M = { x: 1208, y: 524, w: 348, h: 236 };
  D.panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'EMC / EMI — GÜRÜLTÜYÜ DİZGİNLEMEK', M.x + 20, M.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.85 });
  const my = M.y + 88, mx0 = M.x + 24, mx1 = M.x + M.w - 24;
  // gürültülü bölüm (sol) → ferrit → ekran → temiz bölüm (sağ)
  D.line(ctx, mx0, my, mx0 + 132, my, { color: withAlpha(RED, 0.78), lw: 2.6 });
  D.line(ctx, mx0 + 150, my, mx0 + 178, my, { color: withAlpha(AM, 0.72), lw: 2.4 });
  D.line(ctx, mx0 + 252, my, mx1, my, { color: withAlpha(GR, 0.85), lw: 2.6 });
  D.glowDot(ctx, lerp(mx0 + 254, mx1, mod(t * 0.7, 1)), my, 3, GR, 8, 0.9);
  for (let k = 0; k < 3; k++) {
    ctx.save(); ctx.globalAlpha = 0.52 - k * 0.14; ctx.strokeStyle = RED; ctx.lineWidth = 1.7;
    const rr = 10 + k * 8 + mod(t * 10, 8);
    ctx.beginPath(); ctx.arc(mx0 + 58, my, rr, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke();
    ctx.beginPath(); ctx.arc(mx0 + 58, my, rr, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    ctx.restore();
  }
  D.text(ctx, 'emisyon', mx0 + 58, M.y + 52, { size: 9.8, family: 'mono', weight: 600, color: '#ffb1a8', align: 'center' });
  D.text(ctx, 'temiz', mx1 - 14, M.y + 72, { size: 9.6, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.roundRect(ctx, mx0 + 128, my - 12, 22, 24, 6); ctx.fillStyle = '#27344a'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.5; ctx.stroke();
  D.roundRect(ctx, mx0 + 176, my - 13, 76, 26, 5); ctx.fillStyle = 'rgba(73,198,184,0.2)'; ctx.fill(); ctx.strokeStyle = CY; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'ekran', mx0 + 214, my + 1, { size: 10.8, family: 'mono', weight: 600, color: CY, align: 'center', baseline: 'middle' });
  D.text(ctx, 'ferrit', mx0 + 139, my + 28, { size: 9.8, family: 'mono', color: 'rgba(212,227,246,0.6)', align: 'center' });
  const emc = ['ortak mod bobini', 'doğru topraklama', 'filtre + sonlandırma', 'CISPR 32 / FCC 15'];
  let ex = M.x + 18, ey = M.y + 144;
  emc.forEach((c) => {
    const w = D.measureTag(ctx, c, { size: 9.8, padX: 7, upper: false, ls: 0.1 }) + 10;
    if (ex + w > M.x + M.w - 14) { ex = M.x + 18; ey += 30; }
    D.tag(ctx, ex + 4, ey, c, { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.1)', size: 9.8, upper: false, ls: 0.1, padX: 7, padY: 5 });
    ex += w + 3;
  });
  D.text(ctx, 'Cihaz hem yaymamalı hem de bağışık olmalı.', M.x + 20, M.y + M.h - 12, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.56)' });
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
