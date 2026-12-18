// Bölüm 03 — Analog Çağ (5 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', VI = '#a78bfa', GR = '#6ee7a8', RED = '#ff7a6b';
const CH_COLS = ['#e9a76b', '#f5d59a', '#5ad7e8', '#a78bfa', '#6ee7a8', '#ff8a4c', '#7dd3fc', '#fbbf24', '#ff6ac1', '#9be7c4', '#f0a6ca', '#c4b5fd'];

// ---------- Sahne 1: Telgraf ----------
const MORSE = [
  { ch: 'M', code: [3, 3] }, { ch: 'E', code: [1] }, { ch: 'R', code: [1, 3, 1] }, { ch: 'H', code: [1, 1, 1, 1] },
  { ch: 'A', code: [1, 3] }, { ch: 'B', code: [3, 1, 1, 1] }, { ch: 'A', code: [1, 3] },
];
const MORSE_TIMELINE = (() => {
  let unit = 0; const marks = []; const letters = [];
  MORSE.forEach((l, li) => {
    const start = unit;
    l.code.forEach((len, si) => { marks.push({ start: unit, end: unit + len, len, letter: li }); unit += len + 1; });
    unit += 2; // harf arası
    letters.push({ ch: l.ch, start, end: unit - 3, li });
  });
  return { marks, letters, total: unit };
})();

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Telgraf: İlk Kıvılcım', '1837’de elektrik akımı uzaktaki bir iğneyi oynattı. Mors, harfleri nokta ve çizgilere çevirdi.');
  const MT = MORSE_TIMELINE;
  const unitT = 0.17, tU = mod(t, MT.total * unitT) / unitT;
  const activeMark = MT.marks.find((m) => tU >= m.start && tU < m.end);
  const keyDown = !!activeMark;
  const activeLetter = activeMark ? activeMark.letter : Math.max(0, MT.letters.findIndex((l) => tU >= l.start && tU <= l.end + 2.5));

  const P = { x: 48, y: 214, w: 1504, h: 372 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ELEKTRİK DEVRESİ — ANAHTAR, BATARYA, HAT, ELEKTROMIKNATIS', P.x + 22, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.15 });
  D.text(ctx, '1837 · Cooke & Wheatstone / Morse', P.x + P.w - 22, P.y + 30, { size: 12, family: 'mono', color: 'rgba(212,228,247,0.6)', align: 'right' });

  // devre geometrisi (bağlantılı batarya → anahtar → hat → bobin → dönüş)
  const batX = 128, batY1 = 382, batY2 = 476;
  const keyPivot = [278, 466], anvilX = 414, anvilY = 478;
  const lineY = 302, lineX0 = 466, lineX1 = 1236;
  const coilX = 1290, coilY = 333, coilW = 112, coilH = 46;
  const retY = 512;
  const wireCol = keyDown ? withAlpha(a, 0.52) : 'rgba(220,230,248,0.32)';
  // batarya (+) → anahtar pivotu (kesintisiz)
  D.line(ctx, batX, batY1, batX, 358, { color: wireCol, lw: 2.4 });
  D.line(ctx, batX, 358, 218, 358, { color: wireCol, lw: 2.4 });
  D.line(ctx, 218, 358, 218, keyPivot[1], { color: wireCol, lw: 2.4 });
  D.line(ctx, 218, keyPivot[1], keyPivot[0], keyPivot[1], { color: wireCol, lw: 2.4 });
  // anahtar örsü (temas noktası) → uzun hat
  D.line(ctx, anvilX, anvilY, 466, anvilY, { color: wireCol, lw: 2.4 });
  D.line(ctx, 466, anvilY, 466, lineY, { color: wireCol, lw: 2.4 });
  // uzun hat
  D.line(ctx, lineX0, lineY, lineX1, lineY, { color: keyDown ? withAlpha(a, 0.88) : 'rgba(220,230,248,0.32)', lw: 3.2 });
  // uzun hat → bobin sol ucu (kesişmeden)
  D.line(ctx, lineX1, lineY, lineX1, 356, { color: wireCol, lw: 2.4 });
  D.line(ctx, lineX1, 356, coilX, 356, { color: wireCol, lw: 2.4 });
  // bobin sağ ucu → dönüş hattı → batarya (−)
  const coilR = coilX + coilW;
  D.line(ctx, coilR, 356, coilR + 24, 356, { color: wireCol, lw: 2.4 });
  D.line(ctx, coilR + 24, 356, coilR + 24, retY, { color: wireCol, lw: 2.4 });
  D.line(ctx, coilR + 24, retY, batX, retY, { color: wireCol, lw: 2.4 });
  D.line(ctx, batX, retY, batX, batY2, { color: wireCol, lw: 2.4 });

  // batarya (2 seri hücre, tüm plakalar bağlı)
  const c1Top = batY1 + 14, c1Bot = c1Top + 14;
  const c2Top = c1Bot + 26, c2Bot = c2Top + 14;
  D.line(ctx, batX, batY1, batX, c1Top, { color: wireCol, lw: 2.4 });
  D.line(ctx, batX, c1Bot, batX, c2Top, { color: wireCol, lw: 2.4 });
  D.line(ctx, batX, c2Bot, batX, batY2, { color: wireCol, lw: 2.4 });
  for (const [yy, yb] of [[c1Top, c1Bot], [c2Top, c2Bot]]) {
    D.line(ctx, batX - 28, yy, batX + 28, yy, { color: a, lw: 3.4 });
    D.line(ctx, batX - 14, yb, batX + 14, yb, { color: a, lw: 5 });
    D.text(ctx, '+', batX + 36, yy + 3, { size: 13.5, family: 'mono', weight: 700, color: a });
    D.text(ctx, '−', batX + 36, yb + 5, { size: 14.5, family: 'mono', weight: 700, color: CY });
  }
  D.text(ctx, 'BATARYA', batX, batY2 + 24, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(212,228,247,0.55)', align: 'center', ls: 0.8 });

  // anahtar (basıldığında fiziksel olarak örs temasına dokunup devreyi kapatır!)
  const dxAnvil = anvilX - keyPivot[0], dyAnvil = anvilY - keyPivot[1];
  const closedAng = Math.atan2(dyAnvil - 4, dxAnvil);
  const keyAng = keyDown ? closedAng : -0.22;
  // alt temas örsü
  D.roundRect(ctx, anvilX - 14, anvilY - 4, 28, 8, 3); ctx.fillStyle = keyDown ? a : 'rgba(255,255,255,0.34)'; ctx.fill();
  ctx.save(); ctx.translate(keyPivot[0], keyPivot[1]); ctx.rotate(keyAng);
  D.line(ctx, 0, 0, 152, 0, { color: a, lw: 5.5 });
  D.circle(ctx, 0, 0, 7.5, { fill: '#0a1322', stroke: a, lw: 2.4 });
  // alt temas pimi (örse değer)
  D.circle(ctx, dxAnvil, 4, 4, { fill: keyDown ? '#fff' : a });
  D.line(ctx, 146, 0, 146, -16, { color: a, lw: 3.4 }); ctx.shadowColor = a; ctx.shadowBlur = keyDown ? 18 : 0;
  D.circle(ctx, 146, -22, 14, { fill: keyDown ? a : '#20140a', stroke: a, lw: 2.6 }); ctx.restore();
  D.text(ctx, 'ANAHTAR (KEY)', 352, 538, { size: 10.8, family: 'mono', weight: 600, color: keyDown ? a : 'rgba(212,228,247,0.55)', align: 'center', ls: 0.8 });
  // temas anında gerçek temas noktasında küçük kıvılcım
  if (keyDown) {
    D.glowDot(ctx, anvilX, anvilY - 3, 5.5, '#fff3cc', 18, 0.95);
    D.glowDot(ctx, lerp(anvilX, 466, mod(t * 2.2, 1)), anvilY, 3, a, 10, 0.85);
  }

  // hattaki akım darbeleri
  if (keyDown) {
    for (let k = 0; k < 6; k++) {
      const px = lerp(lineX0 + 10, lineX1 - 10, mod(t * 0.95 + k / 6, 1));
      D.glowDot(ctx, px, lineY, 4, a, 14, 0.9 * Math.min(1, (px - lineX0) / 40, (lineX1 - px) / 40));
    }
  }
  D.text(ctx, 'UZUN HAT — akım ışık hızına yakın yayılır', (lineX0 + lineX1) / 2, lineY - 18, { size: 12, family: 'mono', color: keyDown ? a : 'rgba(212,228,247,0.5)', align: 'center' });
  // Orta boşlukta gerçek 1837 Morse telgrafı tarihsel fotoğraf çerçevesi + canlı Mors akım osiloskobu
  D.photoCard(ctx, 'img/history/morse-telegraph.webp', 524, 330, 312, 162, {
    r: 14, accent: a, stroke: withAlpha(a, 0.36), alignY: 0.45, t, kenBurns: 0.04,
    badge: '1837 · ARŞİV', caption: 'Samuel Morse telgraf alıcısı (müze örneği)',
  });
  // Yanında canlı hat akımı darbe grafiği (anahtar basıldıkça kare darbeler akar)
  D.panel(ctx, 858, 330, 344, 162, { fill: 'rgba(6,11,22,0.82)', stroke: withAlpha(keyDown ? a : '#ffffff', keyDown ? 0.36 : 0.1), r: 14 });
  D.text(ctx, 'CANLI HAT AKIMI I(t)', 874, 354, { size: 10, family: 'mono', weight: 600, color: a, ls: 0.9 });
  D.tag(ctx, 1188, 352, keyDown ? '● AKIM VAR (1)' : '○ KAPALI (0)', { color: keyDown ? '#07101a' : 'rgba(212,228,247,0.55)', bg: keyDown ? a : 'rgba(255,255,255,0.06)', size: 9.6, align: 'right', weight: 700, padX: 7, padY: 3.5 });
  D.line(ctx, 874, 456, 1186, 456, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const f = i / 120;
    const sampleU = mod(tU - (1 - f) * 14, MT.total);
    const on = MT.marks.some((m) => sampleU >= m.start && sampleU < m.end);
    const xx = 874 + f * 312, yy = on ? 388 : 454;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.stroke(); ctx.restore();
  D.text(ctx, 'ilk ikili elektrik işareti: nokta (1 birim), çizgi (3 birim)', 874, 480, { size: 9.8, family: 'mono', color: 'rgba(212,228,247,0.58)' });
  // elektromıknatıs / sounder (akım gelince çekiç bobine DOĞRU aşağı çekilir!)
  ctx.save();
  if (keyDown) { ctx.shadowColor = a; ctx.shadowBlur = 16; }
  D.roundRect(ctx, coilX, coilY, coilW, coilH, 10); ctx.fillStyle = '#1a120c'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
  for (let i = 0; i < 7; i++) D.line(ctx, coilX + 8 + i * 14, coilY + 4, coilX + 8 + i * 14, coilY + coilH - 4, { color: withAlpha(b, keyDown ? 0.95 : 0.45), lw: 2.2 });
  // çekiç / armatür kolu (keyDown → bobine yaklaşır ve tık sesi üretir)
  const tipY = keyDown ? coilY - 4 : coilY - 22;
  D.line(ctx, coilX + 56, tipY, 1468, 300, { color: b, lw: 4.5 });
  D.roundRect(ctx, coilX + 42, tipY - 3, 28, 7, 3); ctx.fillStyle = keyDown ? a : b; ctx.fill();
  D.circle(ctx, 1470, 300, 6, { fill: '#0a1322', stroke: b, lw: 2.2 });
  if (keyDown) D.text(ctx, 'çıt!', coilX + 56, tipY - 12, { size: 11, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'ELEKTROMIKNATIS + ÇEKİÇ', 1352, 412, { size: 10.8, family: 'mono', weight: 600, color: keyDown ? b : 'rgba(212,228,247,0.55)', align: 'center', ls: 0.8 });

  // KAĞIT ŞERİT
  const T = { x: 48, y: 606, w: 1504, h: 150 };
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; D.roundRect(ctx, T.x, T.y, T.w, T.h, 16); ctx.fillStyle = '#f2e7d0'; ctx.fill(); ctx.restore();
  // şerit delikleri / dokusu
  ctx.save(); ctx.beginPath(); D.roundRect(ctx, T.x, T.y, T.w, T.h, 16); ctx.clip();
  for (let i = 0; i < 70; i++) D.circle(ctx, T.x + 20 + i * 22, T.y + 12, 2.2, { fill: 'rgba(80,62,38,0.16)' });
  ctx.fillStyle = 'rgba(70,50,28,0.055)'; ctx.fillRect(T.x, T.y + 94, T.w, 2);
  ctx.restore();
  D.text(ctx, 'KAĞIT ŞERİT — MORS KODU', T.x + 22, T.y + 28, { size: 10.5, family: 'mono', weight: 700, color: '#6b4a2b', ls: 1.1 });
  D.text(ctx, '1844: “What hath God wrought” · Washington → Baltimore', T.x + T.w - 22, T.y + 28, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(85,60,34,0.72)', align: 'right' });
  // harf ve işaretleri gerçek birim genişlikleriyle yerleştir
  const unitPx = 18, startX = T.x + 116, markY = T.y + 104;
  MT.letters.forEach((l, li) => {
    const lx0 = startX + l.start * unitPx, lx1 = startX + l.end * unitPx;
    const lmid = (lx0 + lx1) / 2, boxW = Math.max(40, lx1 - lx0 + 20);
    const isAct = li === activeLetter;
    if (isAct) { D.roundRect(ctx, lmid - boxW / 2, T.y + 42, boxW, 86, 10); ctx.fillStyle = 'rgba(233,167,107,0.28)'; ctx.fill(); ctx.strokeStyle = 'rgba(130,78,30,0.55)'; ctx.lineWidth = 1.6; ctx.stroke(); }
    D.text(ctx, l.ch, lmid, T.y + 68, { size: 23, family: 'display', weight: 700, color: isAct ? '#3d2410' : 'rgba(60,40,20,0.78)', align: 'center' });
    const lm = MT.marks.filter((m) => m.letter === li);
    lm.forEach((m) => {
      const mx = startX + m.start * unitPx, mw = Math.max(11, m.len * unitPx - 5);
      D.roundRect(ctx, mx, markY, mw, 9, 4); ctx.fillStyle = 'rgba(45,30,15,0.86)'; ctx.fill();
      if (m === activeMark) { D.roundRect(ctx, mx - 3, markY - 4, mw + 6, 17, 6); ctx.strokeStyle = '#b4561e'; ctx.lineWidth = 2.4; ctx.stroke(); }
    });
  });
  // şerit oynatma başlığı (tam anlık işaret konumunda)
  const headX = startX + tU * unitPx;
  if (headX < T.x + T.w - 40) {
    D.line(ctx, headX, T.y + 40, headX, T.y + 128, { color: keyDown ? '#c56a24' : 'rgba(140,90,40,0.45)', lw: 2, dash: [4, 4] });
    D.glowDot(ctx, headX, T.y + 128, 4, keyDown ? '#d9772b' : 'rgba(140,90,40,0.6)', 10, 1);
  }
  D.text(ctx, 'uzun işaret = çizgi (—)  ·  kısa işaret = nokta (·)  ·  değişken uzunluklu kod', T.x + 86, T.y + T.h - 12, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(85,60,34,0.7)' });
}

// ---------- Sahne 2: Telefon ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Telefon: Sesi Elektriğe Çevirmek', '1876: Bell’in telefonu ses basıncını değişken akıma çevirdi; karbon mikrofon ve kulaklık bu ilkeyi olgunlaştırdı.');
  const voice = (uu) => 0.62 * Math.sin(TAU * 1.15 * uu - t * 1.4) + 0.28 * Math.sin(TAU * 2.9 * uu - t * 2.2) + 0.12 * Math.sin(TAU * 5.2 * uu - t * 3.4);
  const stages = [
    { x: 48, w: 320, title: '1 · SES BASINCI', sub: 'Havadaki basınç dalgası', col: a },
    { x: 396, w: 344, title: '2 · VERİCİ (MİKROFON)', sub: 'Basınç → direnç → akım', col: b },
    { x: 768, w: 330, title: '3 · HAT', sub: 'Değişken elektrik akımı', col: CY },
    { x: 1126, w: 426, title: '4 · KULAKLIK', sub: 'Akım → manyetik kuvvet → ses', col: VI },
  ];
  stages.forEach((s, i) => {
    D.panel(ctx, s.x, 216, s.w, 356, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
    D.text(ctx, s.title, s.x + 20, 246, { size: 10.6, family: 'mono', weight: 600, color: s.col, ls: 1.1 });
    D.text(ctx, s.sub, s.x + 20, 267, { size: 12.5, family: 'body', color: 'rgba(212,226,246,0.58)' });
  });
  // oklar
  [[368, 396], [740, 768], [1098, 1126]].forEach(([x1, x2]) => D.arrow(ctx, x1 + 2, 394, x2 - 2, 394, { color: 'rgba(255,255,255,0.35)', lw: 2, head: 8 }));

  // 1. ses dalgası + ağız (+yukarı, arşiv fotoğrafıyla çakışmaz)
  const sx = 68, sw = 280, syc = 358;
  D.line(ctx, sx, syc, sx + sw, syc, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  D.plot(ctx, (uu) => voice(uu), { x: sx, y: syc, w: sw, amp: -52, color: a, lw: 2.8, samples: 220, glow: 10 });
  // ağız / ses yayları
  D.circle(ctx, sx + 28, 496, 16, { fill: 'rgba(255,180,84,0.16)', stroke: a, lw: 2 });
  for (let k = 0; k < 3; k++) { const rr = 24 + mod(t * 22 + k * 16, 48); ctx.save(); ctx.globalAlpha = 0.6 * (1 - rr / 80); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx + 48, 496, rr, -0.6, 0.6); ctx.stroke(); ctx.restore(); }
  D.photoCard(ctx, 'img/history/bell-telephone.webp', sx + 146, 448, 134, 86, {
    r: 10, accent: a, stroke: withAlpha(a, 0.34), alignY: 0.38, t, kenBurns: 0.03, badge: '1876', caption: 'Bell telefonu', shadow: false,
  });
  D.text(ctx, 'Karbon mikrofon 1877–78’de ticari telefona taşındı.', sx, 558, { size: 10.6, family: 'body', color: 'rgba(210,226,246,0.55)', maxWidth: 280 });

  // 2. karbon mikrofon kesiti + dikey diyafram + akım çıkışı (+DC yukarı)
  const mcx = 524, mcy = 394, mr = 56;
  D.circle(ctx, mcx, mcy, mr, { fill: 'rgba(8,14,26,0.9)', stroke: b, lw: 2.8 });
  D.circle(ctx, mcx, mcy, mr - 10, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.14)', lw: 1.4 });
  // tanecikler
  const press = 0.5 + 0.5 * voice(t * 0.35 + 0.2);
  for (let i = 0; i < 46; i++) {
    const ang = D.rand(i * 3.1 + 2) * TAU, rr = (0.22 + 0.7 * D.rand(i * 5.7 + 1)) * (mr - 16);
    const px = mcx + Math.cos(ang + t * 0.25) * rr, py = mcy + Math.sin(ang + t * 0.25) * rr;
    D.circle(ctx, px + (D.rand(i + 9) - 0.5) * press * 6, py + (D.rand(i + 4) - 0.5) * press * 6, 2.5 + D.rand(i) * 1.6, { fill: i % 3 === 0 ? b : a, alpha: 0.85 });
  }
  // dikey titreşen diyafram zarı
  const diaX = mcx - mr - 12 + press * 4;
  D.roundRect(ctx, diaX - 3, mcy - 36, 6, 72, 3); ctx.fillStyle = b; ctx.fill();
  D.arrow(ctx, mcx - mr - 38, mcy, diaX - 6, mcy, { color: a, lw: 2, head: 6 });
  D.text(ctx, 'diyafram', diaX, mcy + 52, { size: 10.5, family: 'mono', color: 'rgba(212,226,246,0.68)', align: 'center' });
  // akım çıkışı (DC + ses, +yukarı)
  D.plot(ctx, (uu) => 0.24 + 0.5 * voice(uu) / 1.02, { x: 594, y: 422, w: 128, amp: -64, color: CY, lw: 2.6, samples: 140, glow: 8 });
  D.text(ctx, 'I(t) = I₀ + k·x(t)', 598, 336, { size: 12.5, family: 'mono', weight: 600, color: CY });
  D.text(ctx, 'DC ön gerilim + ses', 598, 516, { size: 11.5, family: 'body', color: 'rgba(212,226,246,0.56)' });

  // 3. hat: gerçek çaprazlanan çift burgu + sinyal (+yukarı)
  const lx0 = 790, lx1 = 1074, lyc = 398;
  for (let k = 0; k < 2; k++) {
    D.plot(ctx, (uu) => Math.sin(uu * TAU * 8 + k * Math.PI), { x: lx0, y: 492, w: lx1 - lx0, amp: 10, color: k === 0 ? withAlpha(a, 0.88) : withAlpha(CY, 0.88), lw: 2.3, samples: 160 });
  }
  D.text(ctx, 'çift burgu (1880’lerden itibaren standart)', (lx0 + lx1) / 2, 534, { size: 10.8, family: 'mono', color: 'rgba(212,226,246,0.56)', align: 'center' });
  D.line(ctx, lx0, lyc, lx1, lyc, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  D.plot(ctx, (uu) => 0.22 + 0.52 * voice(uu) / 1.02, { x: lx0, y: lyc + 4, w: lx1 - lx0, amp: -64, color: CY, lw: 2.8, samples: 180, glow: 10 });
  for (let k = 0; k < 4; k++) D.glowDot(ctx, lerp(lx0, lx1, mod(t * 0.4 + k / 4, 1)), 326, 3, CY, 10, 0.7);

  // 4. kulaklık: elektromıknatıs + diyafram + ses (etiketler ayrık)
  const ex = 1190, ey = 396;
  D.roundRect(ctx, ex - 4, ey - 26, 64, 52, 10); ctx.fillStyle = '#1a1210'; ctx.fill(); ctx.strokeStyle = VI; ctx.lineWidth = 2.4; ctx.stroke();
  for (let i = 0; i < 5; i++) D.line(ctx, ex + 4 + i * 12, ey - 21, ex + 4 + i * 12, ey + 21, { color: withAlpha(b, 0.8), lw: 2 });
  D.line(ctx, ex + 60, ey, ex + 90, ey, { color: VI, lw: 5 });
  const vib = voice(t * 0.35 + 0.1) * 5;
  D.roundRect(ctx, ex + 90 + vib, ey - 54, 13, 108, 6); ctx.fillStyle = withAlpha(a, 0.5); ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.stroke();
  for (let k = 0; k < 3; k++) { const rr = 22 + mod(t * 24 + k * 18, 56); ctx.save(); ctx.globalAlpha = 0.62 * (1 - rr / 82); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(ex + 112, ey, rr, -0.62, 0.62); ctx.stroke(); ctx.restore(); }
  D.text(ctx, 'elektromıknatıs', ex + 26, ey - 42, { size: 10.5, family: 'mono', color: VI, align: 'center' });
  D.text(ctx, 'diyafram', ex + 96, ey + 72, { size: 10.5, family: 'mono', color: a, align: 'center' });
  D.text(ctx, 'ses geri döndü', ex + 194, 520, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'center' });

  // Alt: telefon ses bandı
  const B = { x: 48, y: 592, w: 1504, h: 162 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,11,21,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TELEFON SES BANDI — NEDEN 300 … 3400 Hz?', B.x + 22, B.y + 28, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.15 });
  D.text(ctx, 'Anlaşılır konuşma için yeterli; 300–3400 Hz bandı, 4 kHz’lik kanal aralığında 600 Hz koruma payı bırakır.', B.x + B.w - 22, B.y + 28, { size: 12.2, family: 'body', color: 'rgba(212,226,246,0.6)', align: 'right' });
  const fx0 = B.x + 90, fx1 = B.x + B.w - 90, fy = B.y + 92, fw = fx1 - fx0, fmax = 4000;
  const fxOf = (hz) => fx0 + (hz / fmax) * fw;
  D.line(ctx, fx0, fy, fx1, fy, { color: 'rgba(255,255,255,0.22)', lw: 2 });
  // bant blokları
  const blk = (a1, a2, col, alpha, lab, sub) => {
    const x1 = fxOf(a1), x2 = fxOf(a2);
    D.roundRect(ctx, x1, fy - 22, x2 - x1, 22, 5); ctx.fillStyle = withAlpha(col, alpha); ctx.fill();
    if (lab) D.text(ctx, lab, (x1 + x2) / 2, fy - 32, { size: 11.5, family: 'mono', weight: 600, color: col, align: 'center' });
    if (sub) D.text(ctx, sub, (x1 + x2) / 2, fy + 36, { size: 11, family: 'mono', color: 'rgba(210,226,246,0.58)', align: 'center' });
  };
  blk(0, 300, '#ffffff', 0.14, 'koruma', '0–300 Hz');
  blk(300, 3400, a, 0.5, 'SES BANDI 300–3400 Hz', 'konuşma anlaşılırlığı');
  blk(3400, 4000, CY, 0.24, 'koruma', '3400–4000 Hz');
  [0, 1000, 2000, 3000, 4000].forEach((hz) => D.text(ctx, hz === 4000 ? '4k' : `${hz}`, fxOf(hz), fy + 18, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'center' }));
  D.text(ctx, 'Dijital çağda f_s = 8 kHz → Nyquist sınırı 4 kHz', fx1, B.y + B.h - 14, { size: 11.5, family: 'mono', weight: 600, color: CY, align: 'right' });
  D.text(ctx, 'İnsan kulağı 20 Hz–20 kHz duyar; telefon bant sınırlıdır ama sesi tanımaya yeter.', fx0, B.y + B.h - 14, { size: 11.5, family: 'body', color: 'rgba(210,226,246,0.52)' });
}

// ---------- Sahne 3: Taşıyıcı ve AM ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Taşıyıcı ve AM: Sesi Havaya Bindirmek', 'Alçak frekanslı ses verimli ışımaz. AM, mesajı yüksek frekanslı taşıyıcının genliğine yazar.');
  const bump = Math.exp(-Math.pow((u - 0.56) / 0.075, 2));
  const m = 0.8 + 0.86 * bump;
  const over = m > 1.001;
  // Sol: üç dalga (+yukarı — mesaj tepeleri AM zarfının en geniş yerleriyle birebir hizalı!)
  const L = { x: 44, y: 214, w: 1004, h: 544 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  const x0 = L.x + 40, x1 = L.x + L.w - 32, w = x1 - x0;
  const rowData = [
    { y: 322, h: 96, title: 'MESAJ  x(t) = cos(2πf_m t)', col: a, cycles: 1.6, amp: 34 },
    { y: 432, h: 96, title: 'TAŞIYICI  cos(2πf_c t)', col: CY, cycles: 11, amp: 34 },
    { y: 562, h: 184, title: 'AM ÇIKIŞI  s(t) = [1 + m·x(t)]·cos(2πf_c t)', col: b, cycles: 11, amp: 66 },
  ];
  rowData.forEach((rd, i) => {
    if (i < 2) { D.line(ctx, x0 - 6, rd.y, x1, rd.y, { color: 'rgba(255,255,255,0.06)', lw: 1 }); }
    D.text(ctx, rd.title, x0, rd.y - rd.amp - 14, { size: 11, family: 'mono', weight: 600, color: rd.col });
    ctx.save();
    if (i === 2) {
      const envTop = (uu) => (1 + m * Math.cos(TAU * 1.6 * uu - t * 0.9)) / (1 + Math.max(1, m));
      D.plot(ctx, envTop, { x: x0, y: rd.y, w, amp: -rd.amp, color: over ? RED : a, lw: 1.8, dash: [6, 5], samples: 220, alpha: 0.9 });
      D.plot(ctx, (uu) => -envTop(uu), { x: x0, y: rd.y, w, amp: -rd.amp, color: over ? RED : a, lw: 1.8, dash: [6, 5], samples: 220, alpha: 0.9 });
    }
    const fn = i === 0 ? (uu) => Math.cos(TAU * 1.6 * uu - t * 0.9)
      : i === 1 ? (uu) => Math.cos(TAU * 11 * uu - t * 0.9)
        : (uu) => ((1 + m * Math.cos(TAU * 1.6 * uu - t * 0.9)) / (1 + Math.max(1, m))) * Math.cos(TAU * 11 * uu - t * 0.9);
    D.plot(ctx, fn, { x: x0, y: rd.y, w, amp: -rd.amp, color: rd.col, lw: i === 2 ? 2.8 : 2.4, samples: i === 2 ? 520 : 300, glow: i === 2 ? 12 : 7 });
    ctx.restore();
  });
  // overmod uyarı kutusu — metin genişliğine tam sığar, sol panel içinde kalır
  const warnTxt = over ? 'm > 1 · AŞIRI MODÜLASYON: zarf kesiliyor, ses bozuluyor' : 'm < 1 · zarf bozulmadan mesajı taşıyor';
  const warnW = over ? 464 : 368;
  const warnX = L.x + L.w - 22 - warnW;
  D.panel(ctx, warnX, L.y + 18, warnW, 44, { fill: over ? 'rgba(40,10,10,0.88)' : 'rgba(8,22,16,0.86)', stroke: withAlpha(over ? RED : GR, 0.5), r: 12 });
  D.circle(ctx, warnX + 18, L.y + 40, 4.5, { fill: over ? RED : GR });
  D.text(ctx, warnTxt, warnX + 32, L.y + 44, { size: 11.6, family: 'mono', weight: 600, color: over ? '#ffc1ba' : '#b8f5d2', maxWidth: warnW - 44 });
  // m göstergesi
  D.panel(ctx, L.x + 22, L.y + 442, 250, 78, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(over ? RED : b, 0.4), r: 14 });
  D.text(ctx, 'MODÜLASYON İNDEKSİ', L.x + 38, L.y + 468, { size: 9.8, family: 'mono', weight: 600, color: over ? '#ffc1ba' : b, ls: 0.7 });
  D.text(ctx, `m = ${fmt(m, 2)}`, L.x + 38, L.y + 500, { size: 25, family: 'mono', weight: 600, color: '#f5f9fe' });
  // bar 0..1.8
  D.roundRect(ctx, L.x + 158, L.y + 486, 96, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill();
  const mw = clamp(m / 1.8, 0, 1) * 96;
  D.roundRect(ctx, L.x + 158, L.y + 486, mw, 8, 4); ctx.fillStyle = over ? RED : b; ctx.fill();
  D.line(ctx, L.x + 158 + 96 / 1.8, L.y + 480, L.x + 158 + 96 / 1.8, L.y + 500, { color: a, lw: 1.6 });
  D.text(ctx, 'm=1', L.x + 158 + 96 / 1.8, L.y + 474, { size: 9.5, family: 'mono', color: a, align: 'center' });

  // Sağ üst: spektrum
  const R = { x: 1068, y: 214, w: 484, h: 306 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'AM SPEKTRUMU — TAŞIYICI + İKİ YAN BANT', R.x + 20, R.y + 28, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const scx = R.x + R.w / 2, sBase = R.y + 216, sTop = R.y + 56;
  D.line(ctx, R.x + 30, sBase, R.x + R.w - 30, sBase, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  const dx = 82, hC = 138, hS = clamp(hC * m / 2, 4, 135);
  const spikes = [{ x: scx - dx, h: hS, c: VI, l: 'f_c − f_m' }, { x: scx, h: hC, c: a, l: 'f_c (taşıyıcı)' }, { x: scx + dx, h: hS, c: VI, l: 'f_c + f_m' }];
  spikes.forEach((s) => {
    ctx.save(); ctx.shadowColor = s.c; ctx.shadowBlur = 16; ctx.strokeStyle = s.c; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(s.x, sBase); ctx.lineTo(s.x, sBase - s.h); ctx.stroke(); ctx.restore();
    D.circle(ctx, s.x, sBase - s.h, 5, { fill: s.c });
    D.text(ctx, s.l, s.x, sBase + 22, { size: 11, family: 'mono', weight: 600, color: 'rgba(222,234,250,0.72)', align: 'center' });
  });
  // bant genişliği oku
  D.arrow(ctx, scx - dx, sBase + 46, scx + dx, sBase + 46, { color: a, lw: 2, head: 8, double: true });
  D.text(ctx, 'B_AM = 2·f_m', scx, sBase + 70, { size: 14.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'bilgi yalnızca yan bantlarda!', scx, R.y + 54, { size: 12, family: 'mono', weight: 600, color: VI, align: 'center' });

  // Sağ alt: güç dağılımı & formüller
  const RB = { x: 1068, y: 540, w: 484, h: 218 };
  D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'GÜÇ BÜTÇESİ — TAŞIYICI NEDEN İSRAF?', RB.x + 20, RB.y + 28, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const pCarrier = 2 / (2 + m * m), pSide = 1 - pCarrier;
  const barX = RB.x + 22, barY = RB.y + 48, barW = RB.w - 44;
  D.roundRect(ctx, barX, barY, barW, 28, 8); ctx.fillStyle = withAlpha(a, 0.72); ctx.fill();
  D.roundRect(ctx, barX + barW * pCarrier, barY, barW * pSide, 28, 8); ctx.fillStyle = withAlpha(VI, 0.82); ctx.fill();
  D.text(ctx, `taşıyıcı %${fmt(pCarrier * 100, 0)}`, barX + 12, barY + 19, { size: 11.5, family: 'mono', weight: 700, color: '#1a1206' });
  D.text(ctx, `yan %${fmt(pSide * 100, 0)}`, barX + barW - 10, barY + 19, { size: 11.5, family: 'mono', weight: 700, color: '#fff', align: 'right' });
  D.text(ctx, 'η = m² / (2 + m²)', barX, barY + 66, { size: 20, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, `η = %${fmt(m * m / (2 + m * m) * 100, 1)}   ·   m = 1’de bile en fazla %33,3`, barX, barY + 90, { size: 12.2, family: 'mono', color: withAlpha(VI, 0.9) });
  D.paragraph(ctx, 'Alıcı basit bir zarf dedektörüyle çalışır; karşılığında gücün çoğu boşa gider.', barX, barY + 114, barW, { size: 12.2, color: 'rgba(210,226,246,0.6)', lh: 1.38, maxLines: 2 });
  D.text(ctx, 'Rezonans: f₀ = 1 / (2π√LC)', barX, barY + 162, { size: 13.5, family: 'mono', weight: 600, color: a });
}

// ---------- Sahne 4: FM & Süperheterodin ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('FM, Gürültü ve Süperheterodin', 'FM bilgiyi frekansta taşır: genlik sabit olduğu için limiter gürültüyü kırpar. Süperheterodin ise her istasyonu aynı ara frekansa indirir.');
  // Gerçek ticari FM değerleri: f_m = 15 kHz, Δf = 75 kHz, β = 5 → B_FM = 180 kHz vs B_AM = 30 kHz
  const fm = 15, df = 75, beta = df / fm, carson = 2 * (df + fm);
  // Sol üst: FM + gürültü + limiter
  const L = { x: 44, y: 214, w: 752, h: 310 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'FM — GENLİK SABİT, BİLGİ FREKANSTA', L.x + 20, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const rows = [
    { y: L.y + 76, label: 'TEMİZ FM', col: a, noise: 0 },
    { y: L.y + 146, label: '+ GENLİK GÜRÜLTÜSÜ', col: '#fbbf24', noise: 0.38 },
    { y: L.y + 216, label: 'LİMİTER ÇIKIŞI', col: CY, noise: 0.38, lim: true },
  ];
  const nx0 = L.x + 214, nw = L.w - 238;
  rows.forEach((r, idx) => {
    D.text(ctx, r.label, L.x + 20, r.y + 4, { size: 10.5, family: 'mono', weight: 600, color: r.col, baseline: 'middle' });
    D.line(ctx, nx0, r.y, nx0 + nw, r.y, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const fn = (uu) => {
      // İlerleyen FM taşıyıcısı: φ(t) = 2πf_c t + β sin(2πf_m t)
      const ph = TAU * (12.3 * uu - t * 0.55) + 0.85 * beta * Math.sin(TAU * 1.8 * uu - t * 0.85);
      const v = Math.cos(ph);
      const nz = r.noise ? r.noise * (Math.sin(uu * 230 + t * 27 + idx) * 0.55 + Math.sin(uu * 97 - t * 19) * 0.45) : 0;
      let out = v + nz;
      if (r.lim) out = Math.tanh(out * 3.2);
      return out;
    };
    D.plot(ctx, fn, { x: nx0, y: r.y, w: nw, amp: -24, color: r.col, lw: 2.2, samples: 380, glow: idx === 2 ? 9 : 5 });
    if (r.lim) D.text(ctx, 'genlik kırpıldı → gürültünün genliği silindi', nx0 + nw, r.y + 36, { size: 10.8, family: 'mono', color: 'rgba(212,226,246,0.56)', align: 'right' });
  });
  // limitör eşik çizgileri
  D.line(ctx, nx0, rows[2].y - 27, nx0 + nw, rows[2].y - 27, { color: withAlpha(CY, 0.28), lw: 1.2, dash: [4, 5] });
  D.line(ctx, nx0, rows[2].y + 27, nx0 + nw, rows[2].y + 27, { color: withAlpha(CY, 0.28), lw: 1.2, dash: [4, 5] });

  // Sol alt: Carson kuralı
  const LB = { x: 44, y: 546, w: 752, h: 212 };
  D.panel(ctx, LB.x, LB.y, LB.w, LB.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'CARSON KURALI — BEDELİ BANT GENİŞLİĞİ', LB.x + 20, LB.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.panel(ctx, LB.x + 20, LB.y + 42, LB.w - 40, 62, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(a, 0.22), r: 13 });
  D.text(ctx, 'B_FM ≈ 2(Δf + f_m) = 2(β + 1)·f_m', LB.x + 40, LB.y + 74, { size: 20.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'f_m=15 kHz · Δf=75 kHz (β=5)', LB.x + LB.w - 36, LB.y + 92, { size: 11.2, family: 'mono', color: 'rgba(210,226,246,0.62)', align: 'right' });
  // karşılaştırma barları
  const bars = [['AM bant genişliği  2f_m', 2 * fm, CY], ['FM bant genişliği  2(Δf + f_m)', carson, a]];
  bars.forEach(([lab, val, c], i) => {
    const y = LB.y + 136 + i * 34, bw = (val / carson) * 330;
    D.text(ctx, lab, LB.x + 22, y - 4, { size: 10.6, family: 'mono', color: 'rgba(212,226,246,0.62)' });
    D.roundRect(ctx, LB.x + 270, y - 14, 330, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, LB.x + 270, y - 14, bw, 12, 6); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, `${fmt(val, 0)} kHz`, LB.x + 614, y - 3, { size: 11.5, family: 'mono', weight: 600, color: c });
  });
  D.text(ctx, `β = ${fmt(beta, 0)} → FM yayın, AM’den ${fmt(carson / (2 * fm), 0)}× daha geniş bant kullanır; karşılığında gürültüye dayanıklıdır.`, LB.x + 22, LB.y + LB.h - 14, { size: 11.8, family: 'body', color: 'rgba(210,226,246,0.58)' });

  // Sağ: süperheterodin blok diyagramı
  const R = { x: 820, y: 214, w: 732, h: 544 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'SÜPERHETERODİN ALICI — HER İSTASYON AYNI IF’YE İNER', R.x + 22, R.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const bw = 126, bh = 88, gap = 12, by = R.y + 112;
  const blocks = [
    { l: 'ANTEN', s: 'RF giriş', c: CY },
    { l: 'RF FİLTRE', s: '+ LNA', c: CY },
    { l: 'KARIŞTIRICI', s: 'Mixer', c: a },
    { l: 'IF FİLTRE', s: '+ kazanç', c: b, hi: true },
    { l: 'DEMOD', s: 'FM/AM çöz', c: VI },
  ];
  const bx0 = R.x + 24;
  blocks.forEach((blk, i) => {
    const x = bx0 + i * (bw + gap), y = by;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 - i * 0.9);
    if (blk.hi) {
      D.panel(ctx, x - 4, y - 4, bw + 8, bh + 8, { fill: D.mix('#081019', blk.c, 0.12), stroke: withAlpha(blk.c, 0.65), r: 15, shadow: true });
    } else {
      D.panel(ctx, x, y, bw, bh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(blk.c, 0.3 + 0.25 * pulse * (i < 3 ? 1 : 0.4)), r: 13 });
    }
    D.text(ctx, blk.l, x + bw / 2, y + 36, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
    D.text(ctx, blk.s, x + bw / 2, y + 58, { size: 11.2, family: 'mono', color: withAlpha(blk.c, 0.9), align: 'center' });
    if (i < blocks.length - 1) {
      const ax1 = x + bw + 2, ax2 = x + bw + gap - 2, ay = y + bh / 2;
      D.arrow(ctx, ax1, ay, ax2, ay, { color: 'rgba(255,255,255,0.36)', lw: 2, head: 7 });
      const dot = mod(t * 0.8 + i * 0.2, 1);
      D.glowDot(ctx, lerp(ax1, ax2, dot), ay, 3, blk.c, 8, 0.9);
    }
  });
  // anten sembolü
  const antX = bx0 + bw / 2, antTop = by - 52;
  D.line(ctx, antX, by, antX, antTop, { color: CY, lw: 2.2 });
  for (const d of [-1, 1]) { D.line(ctx, antX, antTop + 12, antX + d * 18, antTop - 4, { color: CY, lw: 2.4 }); D.line(ctx, antX, antTop + 22, antX + d * 26, antTop + 2, { color: withAlpha(CY, 0.7), lw: 2 }); }
  // LO osilatörü (mixer altında)
  const mixX = bx0 + 2 * (bw + gap) + bw / 2, mixBottom = by + bh;
  D.line(ctx, mixX, mixBottom, mixX, mixBottom + 34, { color: a, lw: 2, dash: [4, 4] });
  D.circle(ctx, mixX, mixBottom + 58, 24, { fill: 'rgba(8,13,24,0.9)', stroke: a, lw: 2.4 });
  D.plot(ctx, (uu) => Math.sin(TAU * 2 * uu - t * 4), { x: mixX - 14, y: mixBottom + 58, w: 28, amp: 9, color: a, lw: 2, samples: 40 });
  D.text(ctx, 'YEREL OSİLATÖR', mixX, mixBottom + 98, { size: 10.2, family: 'mono', weight: 600, color: a, align: 'center', ls: 0.6 });
  D.text(ctx, 'f_LO = f_RF + f_IF', mixX, mixBottom + 114, { size: 11, family: 'mono', color: 'rgba(212,226,246,0.62)', align: 'center' });
  // frekans etiketleri
  const freqLabels = ['88–108 MHz', '88–108 MHz', '', '10,7 MHz (sabit)', 'ses'];
  blocks.forEach((blk, i) => {
    const x = bx0 + i * (bw + gap) + bw / 2;
    if (i === 2) return; // karıştırıcı altında LO osilatörü var; etiket örnek hesapta
    D.text(ctx, freqLabels[i], x, by + bh + 24, { size: 10.8, family: 'mono', weight: i === 3 ? 600 : 500, color: i === 3 ? b : 'rgba(208,224,246,0.58)', align: 'center' });
  });
  // örnek hesap
  D.panel(ctx, R.x + 24, R.y + 330, R.w - 48, 78, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(b, 0.25), r: 14 });
  D.text(ctx, 'ÖRNEK: 100,0 MHz · f_LO = 110,7 MHz → f_IF = |100,0 − 110,7| = 10,7 MHz', R.x + 40, R.y + 362, { size: 12.1, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'f_IF sabit: filtre, kuvvetlendirme ve demodülasyon tek frekansta yapılır.', R.x + 40, R.y + 388, { size: 12.2, family: 'body', color: 'rgba(212,226,246,0.6)' });
  // mini spektrum: RF → IF (üst kutudan temiz ayrık)
  const smY = R.y + 498, smX0 = R.x + 46, smX1 = R.x + R.w - 46, smW = smX1 - smX0;
  D.text(ctx, 'RF SPEKTRUMU', smX0, smY - 62, { size: 10.2, family: 'mono', weight: 600, color: CY });
  D.line(ctx, smX0, smY - 20, smX0 + smW * 0.44, smY - 20, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  for (let i = 0; i < 7; i++) { const xx = smX0 + 14 + i * 34; const hh = 12 + D.rand(i * 3.4) * 26; D.roundRect(ctx, xx, smY - 20 - hh, 8, hh, 3); ctx.fillStyle = i === 3 ? a : withAlpha(CY, 0.4); ctx.fill(); }
  D.text(ctx, 'istenen istasyon', smX0 + 14 + 3 * 34 + 4, smY - 62, { size: 10, family: 'mono', color: a, align: 'center' });
  D.arrow(ctx, smX0 + smW * 0.45, smY - 42, smX0 + smW * 0.53, smY - 42, { color: a, lw: 2, head: 8 });
  D.text(ctx, '↓ IF’te tek kanal', smX0 + smW * 0.49, smY - 54, { size: 10, family: 'mono', color: 'rgba(212,226,246,0.6)', align: 'center' });
  D.text(ctx, 'IF SPEKTRUMU — SABİT 10,7 MHz', smX1, smY - 58, { size: 10.2, family: 'mono', weight: 600, color: b, align: 'right' });
  D.line(ctx, smX0 + smW * 0.56, smY - 20, smX1, smY - 20, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  for (let i = 0; i < 6; i++) { const xx = smX0 + smW * 0.6 + i * 19; const hh = i === 0 ? 54 : 6; D.roundRect(ctx, xx, smY - 20 - hh, 10, hh, 3); ctx.fillStyle = i === 0 ? b : 'rgba(255,255,255,0.1)'; ctx.fill(); }
  D.text(ctx, '10,7 MHz', smX0 + smW * 0.6 + 5, smY + 2, { size: 10.5, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'Seçicilik ve kazanç tek frekansta ustalaşır.', smX1, R.y + R.h - 22, { size: 12.5, family: 'body', weight: 500, color: 'rgba(212,226,246,0.62)', align: 'right' });
}

// ---------- Sahne 5: FDM ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('FDM: Kabloyu Paylaşmak', '12 konuşma kanalı, 4 kHz’lik dilimlere yerleşip tek hatta yan yana dizilir: 48 kHz’lik grup.');
  const P = { x: 44, y: 214, w: 1512, h: 544 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'FDM ÇOKLAYICI — 12 SES KANALI → 48 kHz GRUP', P.x + 22, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.15 });
  D.tag(ctx, P.x + P.w - 22, P.y + 32, 'her kanal 4 kHz: 300–3400 Hz ses + 600 Hz koruma', { color: 'rgba(228,238,252,0.8)', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.12)', size: 11.2, align: 'right', upper: false, ls: 0.2 });

  // 12 giriş dalgası
  const inX = 90, inW = 252, inTop = 272, rowH = 27;
  D.text(ctx, 'GİRİŞLER — 12 ANALOG SES KANALI', inX, 256, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  for (let i = 0; i < 12; i++) {
    const cy = inTop + i * rowH, col = CH_COLS[i];
    D.line(ctx, inX, cy + 23, inX + inW, cy + 23, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    D.text(ctx, `K${i + 1}`, inX, cy + 14, { size: 10.2, family: 'mono', weight: 600, color: col });
    D.plot(ctx, (uu) => Math.sin(TAU * (2.1 + i * 0.13) * uu - t * (1.6 + i * 0.05)) * (0.7 + 0.3 * Math.sin(uu * 9 + i)), { x: inX + 36, y: cy + 4, w: inW - 36, amp: 10, color: col, lw: 2, samples: 100, alpha: 0.9 });
  }
  // MUX bloğu
  const mx = 410, my = 356, mw = 148, mh = 180;
  ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 20;
  D.roundRect(ctx, mx, my, mw, mh, 18); ctx.fillStyle = D.mix('#081019', a, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
  D.text(ctx, 'FDM', mx + mw / 2, my + 56, { size: 30, family: 'display', weight: 600, color: '#f6f9fd', align: 'center' });
  D.text(ctx, 'ÇOKLAYICI', mx + mw / 2, my + 82, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center', ls: 1.1 });
  for (let k = 0; k < 5; k++) {
    const s = mod(t * 0.5 + k / 5, 1);
    D.line(ctx, mx + 22, my + 110 + k * 12, mx + mw - 22, my + 110 + k * 12, { color: withAlpha(a, 0.3 + 0.35 * Math.sin(s * Math.PI)), lw: 2.2 });
  }
  D.text(ctx, 'her kanal farklı taşıyıcıya', mx + mw / 2, my + mh + 20, { size: 10.2, family: 'mono', color: 'rgba(212,226,246,0.58)', align: 'center' });
  // giriş bağlantı çizgileri (noktalar tam kübik Bezier eğrisi üstünde kayar!)
  ctx.save();
  const xStart = inX + inW + 6;
  for (let i = 0; i < 12; i++) {
    const y1 = inTop + i * rowH + 4, y2 = my + 22 + i * 12;
    ctx.strokeStyle = withAlpha(CH_COLS[i], 0.34); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(xStart, y1); ctx.bezierCurveTo(378, y1, 378, y2, mx, y2); ctx.stroke();
    const s = mod(t * 0.5 + i / 12, 1), om = 1 - s;
    const xx = om * om * om * xStart + 3 * om * om * s * 378 + 3 * om * s * s * 378 + s * s * s * mx;
    const yy = om * om * om * y1 + 3 * om * om * s * y1 + 3 * om * s * s * y2 + s * s * s * y2;
    D.glowDot(ctx, xx, yy, 2.4, CH_COLS[i], 8, 0.85);
  }
  ctx.restore();

  // Çıkış: 48 kHz grup spektrumu
  const gx0 = 640, gx1 = 1480, gy = 432, gw = gx1 - gx0, nCh = 12, chW = gw / nCh;
  D.text(ctx, 'ÇIKIŞ — FREKANS EKSENİNDE GRUP (48 kHz)', gx0, 260, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // bağlantı oku mux → grup
  D.arrow(ctx, mx + mw + 14, 412, gx0 - 14, 412, { color: a, lw: 3.4, head: 12 });
  for (let k = 0; k < 3; k++) D.glowDot(ctx, lerp(mx + mw + 18, gx0 - 18, mod(t * 0.7 + k / 3, 1)), 412, 4, CH_COLS[(k * 4) % 12], 12, 0.9);
  // bloklar
  for (let i = 0; i < nCh; i++) {
    const bx = gx0 + i * chW + 2, cw = chW - 4;
    const grow = ep(u, 0.05 + (i / nCh) * 0.25, 0.3 + (i / nCh) * 0.25);
    const bh = 112 * grow;
    const gg = ctx.createLinearGradient(0, gy - bh, 0, gy); gg.addColorStop(0, withAlpha(CH_COLS[i], 0.88)); gg.addColorStop(1, withAlpha(CH_COLS[i], 0.28));
    D.roundRect(ctx, bx, gy - bh, cw, bh, 7); ctx.fillStyle = gg; ctx.fill();
    if (grow > 0.7) {
      D.text(ctx, `${i + 1}`, bx + cw / 2, gy - bh + 22, { size: 12.5, family: 'mono', weight: 700, color: '#081019', align: 'center' });
      D.text(ctx, '4 kHz', bx + cw / 2, gy + 22, { size: 10.2, family: 'mono', color: 'rgba(214,230,248,0.62)', align: 'center' });
    }
    // koruma bandı (bloklar arası boşluk)
    D.line(ctx, bx + cw + 2, gy - 118, bx + cw + 2, gy + 4, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  }
  // eksen
  D.line(ctx, gx0 - 10, gy, gx1 + 10, gy, { color: 'rgba(255,255,255,0.24)', lw: 1.8 });
  [['0', 0], ['12 kHz', 0.25], ['24 kHz', 0.5], ['36 kHz', 0.75], ['48 kHz', 1]].forEach(([l, p]) => {
    const x = gx0 + gw * p; D.line(ctx, x, gy, x, gy + 6, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.text(ctx, l, x, gy + 40, { size: 10.5, family: 'mono', color: 'rgba(210,226,246,0.55)', align: p === 0 ? 'left' : p === 1 ? 'right' : 'center' });
  });
  // grup genişliği oku
  D.arrow(ctx, gx0, gy - 128, gx1, gy - 128, { color: b, lw: 2, head: 9, double: true });
  D.text(ctx, 'GRUP B = 12 × 4 kHz = 48 kHz', (gx0 + gx1) / 2, gy - 140, { size: 15, family: 'mono', weight: 600, color: b, align: 'center' });

  // Hat / taşıyıcı görseli: koaksiyel hat kesintisiz sağdaki DEMUX/BPF bloğuna bağlanır
  const cableY = gy + 66, demuxX = gx1 - 122;
  D.line(ctx, gx0, cableY, demuxX, cableY, { color: withAlpha(a, 0.58), lw: 4 });
  for (let k = 0; k < 6; k++) { const px = gx0 + mod(t * 130 + k * 116, demuxX - gx0 - 6); const ci = Math.floor(px / 38) % 12; D.circle(ctx, px, cableY, 5.5, { fill: CH_COLS[ci] }); }
  D.panel(ctx, demuxX, cableY - 17, 122, 34, { fill: 'rgba(8,14,26,0.92)', stroke: withAlpha(CY, 0.42), r: 8 });
  D.text(ctx, 'DEMUX / BPF', demuxX + 61, cableY + 1, { size: 10.5, family: 'mono', weight: 600, color: CY, align: 'center', baseline: 'middle' });
  D.text(ctx, 'koaksiyel / radyo röle — tüm grup tek hatta', gx0, cableY + 28, { size: 11.8, family: 'mono', color: 'rgba(212,228,247,0.62)' });
  D.text(ctx, 'alıcıda bant geçiren filtreler kanalları ayırır', gx1, cableY + 28, { size: 11.8, family: 'mono', color: 'rgba(212,228,247,0.62)', align: 'right' });

  // Alt: hiyerarşi & TDM karşılaştırması
  const cards = [
    ['12 kanal × 4 kHz', '48 kHz GRUP', a],
    ['5 grup = 60 kanal', 'SÜPERGRUP 240 kHz (312–552 kHz)', b],
    ['FDM: frekansı dilimle', 'TDM ise zamanı dilimler → Bölüm 4', CY],
  ];
  cards.forEach(([l1, l2, c], i) => {
    const x = 80 + i * 490, y = 612, w = 468, h = 112;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(c, 0.24), r: 16 });
    D.roundRect(ctx, x + 18, y + 20, 5, 72, 2.5); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, l1, x + 38, y + 50, { size: 21, family: 'display', weight: 600, color: '#f4f8fd', ls: -0.3 });
    D.text(ctx, l2, x + 38, y + 82, { size: 13.5, family: 'mono', weight: 600, color: c });
    if (i === 1) { for (let k = 0; k < 5; k++) { D.roundRect(ctx, x + w - 142 + k * 22, y + 26, 16, 54, 4); ctx.fillStyle = withAlpha(CH_COLS[k], 0.75); ctx.fill(); } }
    if (i === 2) D.text(ctx, '→', x + w - 34, y + 64, { size: 28, family: 'display', weight: 600, color: c, align: 'center' });
  });
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
