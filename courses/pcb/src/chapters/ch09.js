// Bölüm 09 — DFM, DFA ve Üretim Çıktıları (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — DFM: Üretilebilir Tasarım
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('DFM: Üretilebilir Tasarım', 'Kart ekranda kusursuz görünse de fabrika onu sorunsuz üretemiyorsa tasarım yarımdır: iz, boşluk, halka, maske ve ipek kuralları.');
  const c = clock;

  // Sol: kart üzerinde tarama ve ihlal işaretleri
  P.board(ctx, 60, 200, 860, 490, { color: a, fill: '#0a1e15', r: 20, lw: 2 });
  P.miniGrid(ctx, 88, 228, 804, 434, { step: 28, color: 'rgba(163,230,53,0.06)' });
  // çeşitli yapılar: izler, pedler, via, silkscreen
  const traces = [
    [[110, 290], [330, 290], [370, 330], [560, 330]],
    [[110, 380], [300, 380], [340, 420], [520, 420]],
    [[620, 280], [820, 280], [820, 400]],
  ];
  traces.forEach((pts, i) => {
    P.strokePolyline(ctx, pts, { color: withAlpha(a, 0.24), lw: 14 });
    P.strokePolyline(ctx, pts, { color: a, lw: 4 });
    P.flowAlong(ctx, pts, c, { count: 3, speed: 0.22, color: '#f4ffd9', size: 3.4, offset: i * 0.2 });
  });
  // ihlal 1: ince iz (üst sağ) — kırmızı
  D.line(ctx, 640, 460, 790, 460, { color: '#fb7185', lw: 2.5 });
  D.text(ctx, 'iz 0,10 mm < 0,15 mm', 644, 484, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });
  // ihlal 2: dar boşluk (iki ped arası)
  D.roundRect(ctx, 130, 540, 56, 34, 4); ctx.fillStyle = '#f6d36b'; ctx.fill();
  D.roundRect(ctx, 196, 540, 56, 34, 4); ctx.fillStyle = '#f6d36b'; ctx.fill();
  D.line(ctx, 186, 530, 186, 584, { color: '#fb7185', lw: 2, dash: [3, 3] });
  D.text(ctx, 'boşluk 0,10 mm', 130, 600, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });
  // ihlal 3: küçük halka genişliği
  P.via(ctx, 420, 570, { r: 12, t: c, color: '#f6d36b', pulse: false });
  D.circle(ctx, 420, 570, 26 + 3 * Math.sin(c * 2.4), { stroke: withAlpha('#fb7185', 0.7), lw: 1.8 });
  D.text(ctx, 'halka 0,08 mm < 0,15 mm', 444, 592, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });
  // ihlal 4: silkscreen ped üzerinde
  D.roundRect(ctx, 660, 520, 110, 50, 6); ctx.fillStyle = '#f6d36b'; ctx.fill();
  D.text(ctx, 'R12', 664, 550, { size: 16, family: 'mono', weight: 700, color: '#ffffff' });
  D.circle(ctx, 715, 545, 44 + 4 * Math.sin(c * 1.8), { stroke: withAlpha('#fb7185', 0.65), lw: 1.8 });
  D.text(ctx, 'silkscreen ped üzerinde', 660, 592, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });
  // ihlal 5: asit tuzağı (dar açı) ve dead copper
  ctx.save(); ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(130, 470); ctx.lineTo(240, 470); ctx.lineTo(130, 420); ctx.closePath(); ctx.stroke(); ctx.restore();
  D.text(ctx, 'asit tuzağı (akut açı)', 250, 454, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });
  D.circle(ctx, 760, 620, 12, { fill: 'rgba(251,113,133,0.25)', stroke: '#fb7185', lw: 1.5, dash: [4, 3] });
  D.text(ctx, 'dead copper', 700, 650, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });

  // tarama çizgisi
  const scan = mod(c * 0.16, 1);
  const sy = 220 + scan * 450;
  const sg = ctx.createLinearGradient(0, sy - 40, 0, sy + 40);
  sg.addColorStop(0, withAlpha(b, 0)); sg.addColorStop(0.5, withAlpha(b, 0.14)); sg.addColorStop(1, withAlpha(b, 0));
  ctx.fillStyle = sg; ctx.fillRect(74, sy - 40, 832, 80);
  D.line(ctx, 74, sy, 906, sy, { color: withAlpha(b, 0.45), lw: 1.2 });
  D.tag(ctx, 84, 676, 'DFM TARAYICISI', { color: '#06101a', bg: b, size: 10.5, weight: 700, padX: 9, padY: 4.5, upper: true, ls: 0.6 });

  // Sağ: kural kartları
  D.panel(ctx, 944, 200, 596, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'ÜRETİCİ YETENEK KURALLARI (ÖRNEK)', 968, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1 });
  const rules = [
    ['Min iz genişliği', '0,15 mm', 'İnce iz aşındırmada kopar; direnç ve ısı artar.', '#fb7185'],
    ['Min bakır–bakır boşluk', '0,15 mm', 'Dar boşlukta aşındırma artığı kalır, kısa devre riski.', '#fb7185'],
    ['Min halka genişliği', '0,15 mm', 'Matkap kayması halkayı kırar; delik-katman bağlantısı kopar.', '#fbbf24'],
    ['Maske açıklığı / şerit', '0,05 mm', 'Çok ince maske şeridi pullanır, lehim köprüsü doğurur.', '#fbbf24'],
    ['Silkscreen–pad boşluğu', '0,10 mm', 'İpek mürekkebi pedi kirletir; lehim ıslanmaz.', '#a3e635'],
    ['Dead copper & asit tuzağı', 'temizle', 'Yüzen bakır anten olur; dar açı kimyasal birikir.', '#a78bfa'],
  ];
  rules.forEach(([k, v, d, col], i) => {
    const y = 260 + i * 68;
    const ap = ep(u, 0.06 + i * 0.06, 0.24 + i * 0.06);
    const active = Math.floor((c * 0.6) % 6) === i;
    D.panel(ctx, 968, y, 548, 58, { fill: D.mix('#08101c', col, active ? 0.12 : 0.05), stroke: withAlpha(col, active ? 0.56 : 0.26), r: 11, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, k, 984, y + 23, { size: 12.2, family: 'body', weight: 700, color: '#f5f9fe', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, v, 1500, y + 23, { size: 12.5, family: 'mono', weight: 700, color: col, align: 'right', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, d, 984, y + 43, { size: 10.6, family: 'body', color: 'rgba(214,228,246,0.64)', alpha: 0.3 + 0.7 * ap, maxWidth: 516 });
  });
}

// ===========================================================================
// SAHNE 2 — DFA: Monte Edilebilirlik ve Panel
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('DFA: Monte Edilebilirlik ve Panel', 'Dizgi makinesi kartı fiducial’larla tanır; panel, V-score ve kırılabilir köprülerle tek taşıma altında çok kart işlenir.');
  const c = clock;

  // Sol: panel görünümü (2×2 kart + kenar rayları)
  D.panel(ctx, 60, 200, 900, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'ÜRETİM PANELİ — 2 × 2 KART + KENAR RAYLARI', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.6 });
  const px = 110, py = 264, pw = 800, ph = 372, rail = 30;
  D.roundRect(ctx, px, py, pw, ph, 10); ctx.fillStyle = 'rgba(24,52,38,0.55)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.45); ctx.lineWidth = 1.6; ctx.stroke();
  // kenar rayları
  ctx.save(); ctx.fillStyle = 'rgba(163,230,53,0.09)'; ctx.fillRect(px, py, rail, ph); ctx.fillRect(px + pw - rail, py, rail, ph); ctx.restore();
  // tooling delikleri
  [[px + 15, py + 22], [px + 15, py + ph - 22], [px + pw - 15, py + 22], [px + pw - 15, py + ph - 22]].forEach(([x, y]) => D.circle(ctx, x, y, 8, { fill: '#050b12', stroke: withAlpha(a, 0.5), lw: 1.4 }));
  // 4 kart
  const cw = (pw - rail * 2 - 30) / 2, chh = (ph - 30) / 2;
  for (let i = 0; i < 4; i++) {
    const col = i % 2, row = Math.floor(i / 2);
    const x = px + rail + 8 + col * (cw + 14), y = py + 8 + row * (chh + 14);
    D.roundRect(ctx, x, y, cw, chh, 6); ctx.fillStyle = 'rgba(10,24,17,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.35); ctx.lineWidth = 1.1; ctx.stroke();
    // mini izler ve pedler
    P.strokePolyline(ctx, [[x + 20, y + 34], [x + 120, y + 34], [x + 150, y + 64], [x + cw - 30, y + 64]], { color: withAlpha(a, 0.34), lw: 2.4 });
    P.strokePolyline(ctx, [[x + 20, y + chh - 36], [x + 110, y + chh - 36], [x + 140, y + chh - 62], [x + cw - 40, y + chh - 62]], { color: withAlpha(a, 0.34), lw: 2.4 });
    P.chip(ctx, x + cw * 0.56, y + chh * 0.52, 54, 40, { color: b, label: 'U1', font: 9, pins: 4 });
    // global fiducial (her kartta 2 adet)
    [[x + 14, y + 14], [x + cw - 14, y + chh - 14]].forEach(([fx, fy]) => {
      D.circle(ctx, fx, fy, 6, { fill: '#f6d36b' });
      D.circle(ctx, fx, fy, 8.5 + 2 * Math.sin(c * 3 + i), { stroke: withAlpha('#f6d36b', 0.45), lw: 1.2 });
    });
    D.text(ctx, `KART ${i + 1}`, x + 26, y + 20, { size: 9.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.55)' });
  }
  // V-score çizgileri
  const vx = px + rail + 8 + cw + 7, vy = py + 8 + chh + 7;
  D.line(ctx, vx, py + 2, vx, py + ph - 2, { color: withAlpha('#fbbf24', 0.75), lw: 2, dash: [12, 6] });
  D.line(ctx, px + rail, vy, px + pw - rail, vy, { color: withAlpha('#fbbf24', 0.75), lw: 2, dash: [12, 6] });
  D.text(ctx, 'V-score', vx + 8, py + 24, { size: 10, family: 'mono', weight: 600, color: '#fbbf24' });
  // kırılabilir köprü (köşelerde) işareti
  D.tag(ctx, px + pw - rail + 4, py + ph - 38, 'köprü', { color: '#1a1204', bg: '#fbbf24', size: 8.6, weight: 700, padX: 5, padY: 3 });
  // dizgi kafası animasyonu
  const head = { x: px + rail + 20 + mod(c * 0.14, 1) * (pw - rail * 2 - 60), y: py + 44 + 30 * Math.sin(c * 0.9) };
  D.line(ctx, head.x, py - 4, head.x, head.y - 22, { color: 'rgba(255,255,255,0.22)', lw: 3 });
  ctx.save(); ctx.translate(head.x, head.y); ctx.shadowColor = b; ctx.shadowBlur = 14;
  D.roundRect(ctx, -20, -20, 40, 24, 5); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 1.6; ctx.stroke();
  D.roundRect(ctx, -6, -30, 12, 12, 2); ctx.fillStyle = '#94a3b8'; ctx.fill();
  ctx.restore();
  // nozul ucu ve hedef
  D.circle(ctx, head.x, head.y + 8, 3.4 + 1.4 * Math.sin(c * 4), { fill: b });
  D.text(ctx, 'dizgi kafası', head.x + 28, head.y - 10, { size: 10, family: 'mono', weight: 600, color: b });

  // Sağ: DFA kuralları
  D.panel(ctx, 984, 200, 556, 280, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'DFA KONTROL LİSTESİ', 1008, 232, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1 });
  const cards = [
    ['Fiducial', 'En az 2 global; ince aralıklı BGA/QFN yanına yerel.', '#f6d36b'],
    ['Bileşen aralığı', 'Şablon ve sıcak hava onarımı için yeterli boşluk.', b],
    ['Polarite & pin 1', 'İpek işaretleri okunur; kutupsuz kılıflarda da yön.', a],
    ['Panel & kenar rayı', 'V-score veya kırılabilir köprü; taşıma ve tooling deliği.', '#a78bfa'],
  ];
  cards.forEach(([k, d, col], i) => {
    const x = 1008 + (i % 2) * 254, y = 252 + Math.floor(i / 2) * 106;
    const ap = ep(u, 0.06 + i * 0.06, 0.24 + i * 0.06);
    D.panel(ctx, x, y, 238, 94, { fill: D.mix('#08101c', col, 0.07), stroke: withAlpha(col, 0.32), r: 12, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, k, x + 14, y + 28, { size: 12.5, family: 'mono', weight: 700, color: col, alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, d, x + 14, y + 50, 212, { size: 11.4, color: 'rgba(218,232,248,0.76)', lh: 1.4, maxLines: 3, alpha: 0.3 + 0.65 * ap });
  });
  // fotoğraf: lehim pastası baskısı
  D.photoCard(ctx, 'img/history/solder-paste.webp', 984, 496, 556, 194, {
    t: c, accent: '#a3e635', badge: 'GERÇEK ÜRETİM', caption: 'Şablonla lehim pastası baskısı: DFA’nın ilk adımı · Ossewa, CC BY-SA 3.0', r: 16, alignY: 0.5,
  });
}

// ===========================================================================
// SAHNE 3 — Gerber, ODB++ ve Üretim Dosyaları
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Gerber, ODB++ ve Üretim Dosyaları', 'Fabrika çiziminizi değil dosyalarınızı görür: her katman ayrı Gerber, delikler Excellon, modern akışta hepsi tek ODB++ paketinde.');
  const c = clock;
  const layers = [
    { name: 'ÜST BAKIR', file: 'F_Cu.gbr', col: '#f6b64e', kind: 'copper' },
    { name: 'ALT BAKIR', file: 'B_Cu.gbr', col: '#fb923c', kind: 'copper' },
    { name: 'LEHİM MASKESİ', file: 'F_Mask.gbr', col: a, kind: 'mask' },
    { name: 'SILKSCREEN', file: 'F_SilkS.gbr', col: '#eef4fd', kind: 'silk' },
    { name: 'LEHİM PASTASI', file: 'F_Paste.gbr', col: '#cbd5e1', kind: 'paste' },
    { name: 'DELİKLER', file: 'drill.drl', col: b, kind: 'drill' },
    { name: 'KART KENARI', file: 'Edge_Cuts.gbr', col: '#f472b6', kind: 'edge' },
  ];
  // sol: dosya katmanları (üst üste binen kartlar)
  layers.forEach((L, i) => {
    const y = 236 + i * 58;
    const ap = ep(u, 0.03 + i * 0.05, 0.2 + i * 0.05);
    const active = Math.floor(c / 2.2) % layers.length === i;
    const slide = active ? 14 : 0;
    const x = 84 + slide;
    D.panel(ctx, x, y, 470, 46, { fill: D.mix('#0a111e', L.col, active ? 0.14 : 0.04), stroke: withAlpha(L.col, active ? 0.65 : 0.24), r: 10, alpha: 0.35 + 0.65 * ap });
    D.roundRect(ctx, x + 10, y + 10, 6, 26, 3); ctx.fillStyle = L.col; ctx.fill();
    D.text(ctx, L.name, x + 28, y + 22, { size: 12.5, family: 'mono', weight: 700, color: L.col, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, L.file, x + 28, y + 38, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.58)', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, `0${i + 1}`, x + 448, y + 29, { size: 11, family: 'mono', weight: 700, color: withAlpha(L.col, active ? 0.9 : 0.4), align: 'right' });
  });

  // orta: kart önizlemesi, aktif katmana göre değişir
  const activeIdx = Math.floor(c / 2.2) % layers.length;
  const L = layers[activeIdx];
  D.panel(ctx, 600, 200, 470, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.text(ctx, 'KATMAN ÖNİZLEME', 622, 232, { size: 11, family: 'mono', weight: 600, color: L.col, ls: 1 });
  const vx = 640, vy = 264, vw = 390, vh = 300;
  P.board(ctx, vx, vy, vw, vh, { color: L.col, fill: '#08131c', r: 14, holes: true, lw: 1.5 });
  const clipBoard = () => { D.roundRect(ctx, vx, vy, vw, vh, 14); ctx.clip(); };
  ctx.save(); clipBoard();
  if (L.kind === 'copper' || L.kind === 'mask' || L.kind === 'paste' || L.kind === 'silk' || L.kind === 'drill' || L.kind === 'edge') {
    const top = L.kind === 'copper' && L.name === 'ÜST BAKIR' || L.kind !== 'copper';
    if (L.kind === 'copper' || L.kind === 'mask' || L.kind === 'paste') {
      const col = L.kind === 'mask' ? a : L.kind === 'paste' ? '#cbd5e1' : L.col;
      [[[vx + 24, vy + 70], [vx + 154, vy + 70], [vx + 184, vy + 100], [vx + 300, vy + 100]],
       [[vx + 24, vy + 220], [vx + 130, vy + 220], [vx + 160, vy + 190], [vx + 350, vy + 190]],
       [[vx + 120, vy + 24], [vx + 120, vy + 150]]].forEach((pts, i) => P.strokePolyline(ctx, pts, { color: withAlpha(col, L.kind === 'mask' ? 0.35 : 0.85), lw: L.kind === 'mask' ? 12 : 4 }));
      [[vx + 60, vy + 120], [vx + 90, vy + 120], [vx + 250, vy + 248], [vx + 280, vy + 248], [vx + 310, vy + 130]].forEach(([x, y]) => { D.roundRect(ctx, x - 12, y - 8, 24, 16, 3); ctx.fillStyle = withAlpha(col, 0.9); ctx.fill(); });
    }
    if (L.kind === 'silk') {
      D.roundRect(ctx, vx + 120, vy + 96, 110, 74, 5); ctx.strokeStyle = '#eef4fd'; ctx.lineWidth = 2.6; ctx.stroke();
      D.text(ctx, 'U1', vx + 175, vy + 140, { size: 18, family: 'mono', weight: 700, color: '#eef4fd', align: 'center' });
      D.text(ctx, 'R1  C4  +', vx + 40, vy + 210, { size: 12, family: 'mono', weight: 700, color: '#eef4fd' });
    }
    if (L.kind === 'drill') {
      [[vx + 70, vy + 60], [vx + 180, vy + 150], [vx + 300, vy + 80], [vx + 110, vy + 230], [vx + 270, vy + 220]].forEach(([x, y], i) => {
        D.circle(ctx, x, y, 8, { fill: '#050b12', stroke: b, lw: 2 });
        D.circle(ctx, x, y, 13 + 3 * Math.sin(c * 3 + i), { stroke: withAlpha(b, 0.35), lw: 1.2 });
      });
      D.text(ctx, 'matkap: 0,30 · 0,60 · 0,90 mm', vx + 195, vy + 280, { size: 11, family: 'mono', weight: 600, color: b, align: 'center' });
    }
    if (L.kind === 'edge') {
      D.roundRect(ctx, vx + 14, vy + 14, vw - 28, vh - 28, 8); ctx.strokeStyle = withAlpha('#f472b6', 0.9); ctx.lineWidth = 2.4; ctx.setLineDash([10, 6]); ctx.stroke();
      D.text(ctx, 'kart sınırı 40 × 30 mm', vx + vw / 2, vy + vh / 2 + 4, { size: 12.5, family: 'mono', weight: 600, color: '#f9a8d4', align: 'center' });
    }
  }
  ctx.restore();
  D.text(ctx, `${L.name} · ${L.file}`, vx + vw / 2, 596, { size: 13, family: 'mono', weight: 700, color: L.col, align: 'center' });
  D.text(ctx, 'her katman ayrı dosya → fabrika CAM’de birleştirir', vx + vw / 2, 622, { size: 10.8, family: 'body', color: 'rgba(214,228,246,0.62)', align: 'center' });
  // ilerleme noktaları
  for (let i = 0; i < layers.length; i++) D.circle(ctx, vx + vw / 2 - (layers.length - 1) * 9 + i * 18, 654, 4, { fill: i === activeIdx ? L.col : 'rgba(255,255,255,0.18)' });

  // sağ: ODB++ / X2 / kontrol
  D.panel(ctx, 1094, 200, 446, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'PAKET FORMATLARI', 1116, 232, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1 });
  const fmts = [
    ['Gerber X2', 'RS-274X + katman işlevi, stackup ve net öznitelikleri.', '#f6b64e'],
    ['ODB++', 'Katmanlar, netler, bileşenler, stackup tek akıllı paket.', b],
    ['IPC-2581', 'XML tabanlı açık üretim veri standardı; dijital thread.', '#a78bfa'],
  ];
  fmts.forEach(([k, d, col], i) => {
    const y = 256 + i * 86;
    const ap = ep(u, 0.06 + i * 0.07, 0.24 + i * 0.07);
    D.panel(ctx, 1116, y, 402, 74, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, 0.3), r: 11, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, k, 1132, y + 26, { size: 13, family: 'mono', weight: 700, color: col, alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, d, 1132, y + 46, 372, { size: 11.2, color: 'rgba(218,232,248,0.74)', lh: 1.35, maxLines: 2, alpha: 0.3 + 0.65 * ap });
  });
  // gönderim öncesi kontrol
  D.text(ctx, 'GÖNDERİM ÖNCESİ KONTROL', 1116, 534, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 0.9 });
  const checks = ['Katman hizası ve ayna görüntüsü', 'Eksik maske açıklığı / delik çapı', 'Stackup ve empedans notu eklendi', 'Bağımsız Gerber görüntüleyicide açıldı'];
  checks.forEach((ck, i) => {
    const y = 562 + i * 28;
    D.circle(ctx, 1126, y - 4, 7.5, { fill: withAlpha('#4ade80', 0.18), stroke: withAlpha('#4ade80', 0.6), lw: 1.2 });
    ctx.save(); ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1122, y - 4); ctx.lineTo(1125, y - 1); ctx.lineTo(1130, y - 7); ctx.stroke(); ctx.restore();
    D.text(ctx, ck, 1140, y, { size: 11.3, family: 'body', color: 'rgba(222,234,248,0.8)' });
  });
  D.panel(ctx, 1116, 648, 402, 28, { fill: 'rgba(90,215,232,0.07)', stroke: 'rgba(90,215,232,0.24)', r: 8 });
  D.text(ctx, 'CAM mühendisi dosyalarınızı yorumlar, tasarımınızı tamir etmez.', 1128, 667, { size: 10.2, family: 'mono', color: 'rgba(214,240,248,0.82)' });
}

// ===========================================================================
// SAHNE 4 — BOM, CPL ve Sipariş Paketi
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('BOM, CPL ve Sipariş Paketi', 'Profesyonel üretim siparişi birkaç dosyanın senkronudur: BOM neyi, CPL nereye ve hangi açıyla, Gerber nasıl üretileceğini söyler.');
  const c = clock;

  // Sol üst: BOM tablosu
  D.panel(ctx, 60, 200, 740, 250, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.tag(ctx, 84, 232, 'BOM — MALZEME LİSTESİ', { color: '#06101a', bg: b, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.6 });
  const cols = [84, 200, 320, 450, 650, 778];
  ['Ref', 'Değer', 'Kılıf', 'Üretici P/N', 'Adet'].forEach((h, i) => D.text(ctx, h, cols[i], 268, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.52)', ls: 0.6 }));
  D.line(ctx, 84, 276, 778, 276, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  const bom = [
    ['R1,R2,R3', '4,7 kΩ', '0402', 'RC0402FR-074K7L', '3'],
    ['C1–C4', '100 nF', '0402', 'GRM155R71C104KA88', '4'],
    ['C5,C6', '10 µF', '0805', 'CL21A106KAYNNNE', '2'],
    ['U1', 'MCU', 'LQFP-48', 'STM32F401CCT6', '1'],
    ['U2', 'LDO 3,3 V', 'SOT-23-5', 'AMS1117-3.3', '1'],
    ['D1', 'TVS 5 V', 'SOD-323', 'PESD5V0S1UL', '1'],
  ];
  bom.forEach((row, i) => {
    const y = 302 + i * 23;
    const ap = ep(u, 0.08 + i * 0.05, 0.26 + i * 0.05);
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * ap;
    if (i % 2 === 0) { D.roundRect(ctx, 76, y - 15, 708, 21, 5); ctx.fillStyle = 'rgba(255,255,255,0.028)'; ctx.fill(); }
    row.forEach((cell, k) => D.text(ctx, cell, cols[k], y, { size: 10.8, family: 'mono', weight: k === 0 ? 600 : 500, color: k === 0 ? '#f4f8fd' : 'rgba(218,232,248,0.78)', align: k === 4 ? 'right' : 'left' }));
    ctx.restore();
  });

  // Sol alt: CPL tablosu
  D.panel(ctx, 60, 466, 740, 224, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.tag(ctx, 84, 498, 'CPL — DİZGİ KOORDİNATLARI', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.6 });
  const c2 = [84, 160, 250, 350, 450, 540, 778];
  ['Ref', 'X (mm)', 'Y (mm)', 'Rot', 'Yüz', 'Not'].forEach((h, i) => D.text(ctx, h, c2[i], 534, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.52)', ls: 0.6 }));
  D.line(ctx, 84, 542, 778, 542, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  const cpl = [
    ['U1', '18,40', '14,20', '0°', 'Üst', 'QFP-48 · pin 1 sol üst'],
    ['U2', '6,80', '5,10', '180°', 'Üst', 'SOT-23-5 · polarite'],
    ['C1–C4', '21,2 · 24,6', '12,6', '90°', 'Üst', 'MCU güç pinleri yanı'],
    ['J1', '2,00', '15,00', '0°', 'Üst', 'USB-C · kart kenarı'],
  ];
  cpl.forEach((row, i) => {
    const y = 568 + i * 26;
    const ap = ep(u, 0.14 + i * 0.06, 0.32 + i * 0.06);
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * ap;
    row.forEach((cell, k) => D.text(ctx, cell, c2[k], y, { size: 10.8, family: 'mono', weight: k === 0 ? 700 : 500, color: k === 0 ? a : k === 5 ? 'rgba(214,228,246,0.62)' : 'rgba(222,234,248,0.82)' }));
    ctx.restore();
  });

  // Sağ: sipariş paketi ve akış
  D.panel(ctx, 830, 200, 710, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'SİPARİŞ PAKETİ — TESLİM SETİ', 854, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1 });
  // paket dosyaları
  const files = [
    ['Gerber / ODB++', 'üretim katmanları', b],
    ['Excellon matkap', 'delik çapları + koordinat', '#5ad7e8'],
    ['Stackup + empedans raporu', 'üretici onayı · toleranslar', '#fbbf24'],
    ['BOM', 'parçalar · alternatifler · DNP', '#a3e635'],
    ['CPL', 'x, y, rotasyon, yüz', '#f472b6'],
    ['Kalite sınıfı & test', 'IPC Sınıf 2/3 · ilk ürün onayı', '#fb923c'],
  ];
  files.forEach(([k, d, col], i) => {
    const x = 854 + (i % 2) * 338, y = 256 + Math.floor(i / 2) * 58;
    const ap = ep(u, 0.06 + i * 0.05, 0.24 + i * 0.05);
    const done = ep(u, 0.3 + i * 0.07, 0.42 + i * 0.07) > 0.6;
    D.panel(ctx, x, y, 324, 48, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, done ? 0.42 : 0.22), r: 10, alpha: 0.3 + 0.7 * ap });
    D.roundRect(ctx, x + 10, y + 10, 5, 28, 2.5); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, k, x + 24, y + 21, { size: 11.4, family: 'mono', weight: 700, color: col, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, d, x + 24, y + 38, { size: 10, family: 'body', color: 'rgba(214,228,246,0.64)', alpha: 0.3 + 0.7 * ap });
    // onay işareti
    D.circle(ctx, x + 302, y + 24, 9, { fill: withAlpha('#4ade80', done ? 0.2 : 0.06), stroke: withAlpha('#4ade80', done ? 0.7 : 0.2), lw: 1.3 });
    if (done) { ctx.save(); ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 297, y + 24); ctx.lineTo(x + 301, y + 28); ctx.lineTo(x + 307, y + 20); ctx.stroke(); ctx.restore(); }
  });
  // akış adımları
  D.text(ctx, 'ÜRETİM AKIŞI', 854, 458, { size: 10.5, family: 'mono', weight: 700, color: b, ls: 0.9 });
  const steps = ['Sipariş', 'CAM onayı', 'Üretim', 'Dizgi', 'İlk ürün', 'Onay'];
  const curStep = Math.min(5, Math.floor((c * 0.5) % 6.5));
  steps.forEach((st, i) => {
    const x = 854 + i * 112;
    const on = i <= curStep;
    const active = i === curStep;
    D.circle(ctx, x + 22, 494, 15, { fill: active ? a : on ? withAlpha(a, 0.2) : 'rgba(255,255,255,0.05)', stroke: withAlpha(a, on ? 0.8 : 0.25), lw: 1.6 });
    D.text(ctx, `${i + 1}`, x + 22, 499, { size: 11.5, family: 'mono', weight: 700, color: active ? '#07120a' : on ? a : 'rgba(214,228,246,0.5)', align: 'center' });
    D.text(ctx, st, x + 22, 528, { size: 10, family: 'mono', weight: 600, color: active ? a : 'rgba(214,228,246,0.62)', align: 'center' });
    if (i < steps.length - 1) D.line(ctx, x + 40, 494, x + 96, 494, { color: on ? withAlpha(a, 0.5) : 'rgba(255,255,255,0.1)', lw: 2 });
  });
  // alt: ilk ürün kartı
  D.panel(ctx, 854, 558, 662, 108, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'İLK ÜRÜN (FIRST ARTICLE)', 872, 586, { size: 10.5, family: 'mono', weight: 700, color: '#fbbf24', ls: 0.8 });
  D.paragraph(ctx, 'Seri üretime geçmeden önce ilk kart veya panel; ölçü, montaj, işlev ve empedans kuplonu açısından incelenir. BOM’daki DNP (montaj edilmeyecek) parçalar ve alternatifler sipariş notunda açıkça yazılır.', 872, 608, 626, { size: 11.4, color: 'rgba(218,232,248,0.78)', lh: 1.45, maxLines: 3 });
  // akan onay mühürü
  const stamp = ep(u, 0.55, 0.8);
  if (stamp > 0.01) {
    ctx.save(); ctx.globalAlpha = stamp; ctx.translate(1456, 228); ctx.rotate(-0.05);
    D.roundRect(ctx, -50, -17, 100, 34, 8); ctx.strokeStyle = 'rgba(74,222,128,0.85)'; ctx.lineWidth = 2.2; ctx.stroke();
    D.text(ctx, 'ONAYLI', 0, 5, { size: 12.5, family: 'mono', weight: 700, color: '#4ade80', align: 'center', ls: 1.2 });
    ctx.restore();
  }
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
