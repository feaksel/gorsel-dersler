// Bölüm 11 — Bring-up ve Test (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — İlk Enerji: Akım Sınırlı Başlat
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('İlk Enerji: Akım Sınırlı Başlat', 'Kartı ilk kez enerjilendirmek şalter kaldırmak gibidir: önce gözle bak, direnci ölç, akım sınırını koy, rayları sırayla yükselt.');
  const c = clock;
  const powered = ep(u, 0.42, 0.62);
  const volts = lerp(0, 5.0, powered);
  const shorted = false;
  const cur = powered > 0.1 ? (0.11 + 0.004 * Math.sin(c * 2.2)) : 0;

  // Sol: tezgâh güç kaynağı
  D.panel(ctx, 60, 200, 480, 490, { fill: 'rgba(7,13,24,0.86)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'TEZGÂH GÜÇ KAYNAĞI', { color: '#06101a', bg: b, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // ekran
  D.panel(ctx, 96, 260, 408, 160, { fill: '#04121a', stroke: withAlpha(b, 0.4), r: 14 });
  D.text(ctx, 'V', 120, 296, { size: 12, family: 'mono', weight: 700, color: withAlpha(b, 0.7) });
  D.text(ctx, `${volts.toFixed(2).replace('.', ',')} V`, 120, 350, { size: 46, family: 'display', weight: 600, color: b });
  D.text(ctx, 'I', 360, 296, { size: 12, family: 'mono', weight: 700, color: withAlpha(a, 0.7) });
  D.text(ctx, `${cur.toFixed(2).replace('.', ',')} A`, 360, 348, { size: 26, family: 'display', weight: 600, color: a });
  D.text(ctx, 'sınır 0,25 A', 360, 388, { size: 11, family: 'mono', weight: 600, color: '#fbbf24' });
  D.text(ctx, 'V_ayar 5,00 V', 120, 392, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  // düğmeler
  D.circle(ctx, 180, 480, 34, { fill: '#0c1520', stroke: 'rgba(255,255,255,0.18)', lw: 2 });
  D.line(ctx, 180, 480, 180 + 22 * Math.cos(-2.2 + powered * 1.2), 480 + 22 * Math.sin(-2.2 + powered * 1.2), { color: b, lw: 3 });
  D.circle(ctx, 270, 480, 34, { fill: '#0c1520', stroke: 'rgba(255,255,255,0.18)', lw: 2 });
  D.line(ctx, 270, 480, 270 + 22 * Math.cos(-2.0 + powered * 0.7), 480 + 22 * Math.sin(-2.0 + powered * 0.7), { color: '#fbbf24', lw: 3 });
  D.text(ctx, 'gerilim', 180, 534, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
  D.text(ctx, 'akım sınırı', 270, 534, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
  // çıkış terminalleri
  D.circle(ctx, 380, 480, 16, { fill: '#fb7185' }); D.text(ctx, '+', 380, 486, { size: 16, family: 'mono', weight: 700, color: '#2a070a', align: 'center' });
  D.circle(ctx, 432, 480, 16, { fill: '#94a3b8' }); D.text(ctx, '−', 432, 486, { size: 16, family: 'mono', weight: 700, color: '#0a1018', align: 'center' });
  // durum uyarısı
  D.panel(ctx, 96, 572, 408, 92, { fill: 'rgba(163,230,53,0.07)', stroke: 'rgba(163,230,53,0.28)', r: 12 });
  D.text(ctx, 'KONTROL', 114, 598, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 0.9 });
  D.paragraph(ctx, powered > 0.1 ? 'Kart sınır içinde 0,11 A çekiyor — kısa devre yok, raylar yükseliyor.' : 'Çıkış kapalı. Önce kısa devre kontrolü ve akım sınırı ayarı yapılır.', 114, 620, 374, { size: 11.8, color: 'rgba(222,236,250,0.82)', lh: 1.45, maxLines: 2 });

  // Orta: kart ve raylar
  P.board(ctx, 570, 260, 440, 300, { color: a, fill: '#0a1d14', r: 16, lw: 1.8 });
  D.text(ctx, 'HEDEF KART · SN 0007', 590, 290, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
  P.chip(ctx, 790, 410, 130, 110, { color: b, label: 'MCU', pins: 6, font: 13 });
  // giriş konnektörü ve kablo
  D.roundRect(ctx, 576, 360, 38, 100, 6); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, '5V', 595, 416, { size: 10, family: 'mono', weight: 700, color: b, align: 'center' });
  // kablolar
  P.strokePolyline(ctx, [[380, 480], [520, 480], [556, 398], [576, 398]], { color: '#fb7185', lw: 4, progress: ep(u, 0.04, 0.2) });
  P.strokePolyline(ctx, [[432, 480], [530, 520], [556, 430], [576, 430]], { color: '#94a3b8', lw: 4, progress: ep(u, 0.04, 0.2) });
  P.flowAlong(ctx, [[380, 480], [540, 480], [576, 398]], c, { count: 3, speed: 0.4, color: '#fff', size: 3.4, alpha: powered });
  // ray LED'leri
  const rails = [
    { x: 650, y: 330, l: '5V0', on: powered > 0.15, v: '5,00 V', col: '#fb7185' },
    { x: 770, y: 330, l: '3V3', on: powered > 0.35, v: '3,31 V', col: '#fbbf24' },
    { x: 890, y: 330, l: '1V2', on: powered > 0.55, v: '1,19 V', col: a },
  ];
  rails.forEach((r, i) => {
    D.panel(ctx, r.x, r.y, 104, 74, { fill: 'rgba(5,10,18,0.82)', stroke: withAlpha(r.col, r.on ? 0.55 : 0.2), r: 10 });
    D.circle(ctx, r.x + 22, r.y + 22, 7 + (r.on ? 3 * Math.sin(c * 4 + i) : 0), { fill: r.on ? r.col : 'rgba(255,255,255,0.12)' });
    D.text(ctx, r.l, r.x + 38, r.y + 27, { size: 11.5, family: 'mono', weight: 700, color: r.col });
    D.text(ctx, r.on ? r.v : '—', r.x + 14, r.y + 52, { size: 11.5, family: 'mono', weight: 600, color: r.on ? '#f5f9fe' : 'rgba(214,228,246,0.4)' });
    D.text(ctx, `L${i + 1}`, r.x + 88, r.y + 52, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.45)', align: 'right' });
  });
  // sıra rozetleri
  D.tag(ctx, 600, 510, 'ÖNCE: DİRENÇ ÖLÇÜMÜ', { color: '#07120a', bg: a, size: 9.6, weight: 700, padX: 8, padY: 4.5, alpha: ep(u, 0.1, 0.24) });

  // Sağ: adım kartları
  D.panel(ctx, 1042, 200, 498, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'GÜVENLİ İLK ENERJİ SIRASI', 1066, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1 });
  const steps = [
    ['01', 'Gözle muayene', 'Lehim köprüsü, eksik parça, ters polarite, yabancı cisim.', '#94a3b8'],
    ['02', 'Enerjisiz direnç ölçümü', 'Her ray toprağa karşı ölçülür; 0 Ω kısa devre demektir.', b],
    ['03', 'Akım sınırı ve gerilim', '5,00 V ayar; sınır boşta akımın biraz üzerinde (0,25 A).', '#fbbf24'],
    ['04', 'Kademeli enerji', 'Düşük ray önce; gerilim ve akım teyit edilerek yükseltilir.', a],
  ];
  steps.forEach(([no, ttl, d, col], i) => {
    const y = 262 + i * 104;
    const ap = ep(u, 0.04 + i * 0.09, 0.22 + i * 0.09);
    const active = i === 0 ? true : powered >= (i - 0.5) / 3.6;
    D.panel(ctx, 1066, y, 452, 90, { fill: D.mix('#08101c', col, active ? 0.09 : 0.03), stroke: withAlpha(col, active ? 0.45 : 0.18), r: 13, alpha: 0.35 + 0.65 * ap });
    D.circle(ctx, 1094, y + 34, 15, { fill: withAlpha(col, 0.16), stroke: withAlpha(col, 0.6), lw: 1.4 });
    D.text(ctx, no, 1094, y + 39, { size: 11, family: 'mono', weight: 700, color: col, align: 'center' });
    D.text(ctx, ttl, 1120, y + 30, { size: 14, family: 'body', weight: 700, color: '#f5f9fe' });
    D.paragraph(ctx, d, 1120, y + 50, 382, { size: 11.2, color: 'rgba(218,232,248,0.74)', lh: 1.4, maxLines: 2 });
    if (active) D.text(ctx, '✓', 1498, y + 34, { size: 15, family: 'mono', weight: 700, color: col, align: 'right' });
  });
  D.panel(ctx, 1066, 656, 452, 26, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 8 });
  D.text(ctx, 'Kısa devrede sınır devreye girer, gerilim çöker — kart yanmaz.', 1292, 674, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'center' });
}

// ===========================================================================
// SAHNE 2 — Test Noktaları ve Ölçüm
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Test Noktaları ve Ölçüm', 'Kart kendini ölçmeye hazır teslim edilir: TP pedleri, yaylı toprak ucu, doğru kuplaj ve bant genişliği doğru sonucu verir.');
  const c = clock;

  // Sol: kart ve test noktaları
  P.board(ctx, 60, 200, 700, 490, { color: a, fill: '#0a1d14', r: 18, lw: 1.8 });
  D.text(ctx, 'TEST NOKTALARI (TP) — SİLİKSCREEN İLE İŞARETLİ', 84, 232, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  P.chip(ctx, 400, 420, 150, 130, { color: b, label: 'U1 · MCU', pins: 6, font: 13 });
  const tps = [
    { x: 150, y: 330, l: 'TP1 · 3V3', col: '#fbbf24', dy: 40 },
    { x: 280, y: 560, l: 'TP2 · GND', col: '#94a3b8', dy: -24 },
    { x: 620, y: 320, l: 'TP3 · 1V2', col: a, dy: -24 },
    { x: 620, y: 540, l: 'TP4 · CLK', col: b, dy: -24 },
    { x: 260, y: 300, l: 'TP5 · RST', col: '#a78bfa', dy: -24 },
  ];
  // izler
  P.strokePolyline(ctx, [[150, 330], [240, 330], [270, 360], [325, 360]], { color: withAlpha('#fbbf24', 0.5), lw: 3 });
  P.strokePolyline(ctx, [[280, 560], [330, 560], [350, 520], [350, 485]], { color: withAlpha('#94a3b8', 0.5), lw: 3 });
  P.strokePolyline(ctx, [[475, 380], [540, 360], [620, 320]], { color: withAlpha(a, 0.5), lw: 3 });
  P.strokePolyline(ctx, [[475, 470], [550, 510], [620, 540]], { color: withAlpha(b, 0.5), lw: 3 });
  P.strokePolyline(ctx, [[260, 300], [300, 300], [325, 355]], { color: withAlpha('#a78bfa', 0.5), lw: 3 });
  tps.forEach((tp, i) => {
    const pulse = 0.5 + 0.5 * Math.sin(c * 2.2 + i * 1.1);
    D.circle(ctx, tp.x, tp.y, 12, { fill: '#f6d36b', stroke: withAlpha(tp.col, 0.8), lw: 2 });
    D.circle(ctx, tp.x, tp.y, 4, { fill: '#2a1a04' });
    D.circle(ctx, tp.x, tp.y, 18 + 6 * pulse, { stroke: withAlpha(tp.col, 0.35 * (1 - pulse) + 0.08), lw: 1.4 });
    D.text(ctx, tp.l, tp.x, tp.y + tp.dy, { size: 10.5, family: 'mono', weight: 700, color: tp.col, align: 'center' });
  });
  // prob temas eden TP1'e doğru hareket
  const probeX = 150 + 8 * Math.sin(c * 1.6), probeY = 330 - 6 + 2 * Math.sin(c * 2.4);
  // prob ucu (yaylı toprak)
  D.line(ctx, probeX + 24, probeY - 60, probeX, probeY, { color: '#cbd5e1', lw: 5 });
  D.roundRect(ctx, probeX + 20, probeY - 96, 64, 26, 8); ctx.fillStyle = '#182334'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, '10× PROB', probeX + 52, probeY - 79, { size: 9, family: 'mono', weight: 700, color: '#e2e8f0', align: 'center' });
  D.glowDot(ctx, probeX, probeY, 4.2, '#fff', 12, 0.9);
  D.text(ctx, 'yaylı toprak ucu', probeX - 6, probeY + 32, { size: 9.8, family: 'mono', weight: 600, color: b, align: 'center' });

  // Orta: osiloskop ekranı
  P.scopeBox(ctx, 790, 200, 420, 300, { label: 'OSİLOSKOP · TP1 3V3 RIPPLE', accent: b });
  // ızgara
  const ox = 810, oy = 250, ow = 380, oh = 210;
  // ripple izi (büyütülmüş): AC kuplaj, 20 MHz bant
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 8;
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const s = i / 200;
    const v = 0.5 * Math.sin(TAU * 6 * s - c * 3) + 0.25 * Math.sin(TAU * 17 * s + c * 5) + 0.12 * Math.sin(TAU * 37 * s - c * 7);
    const X = ox + s * ow, Y = oy + oh * 0.5 - v * 46;
    if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.restore();
  D.text(ctx, '18 mV_pp', ox + 8, oy + 22, { size: 12, family: 'mono', weight: 700, color: a });
  D.text(ctx, 'AC kuplaj · 20 MHz BW · 10× prob', ox + ow - 6, oy + 22, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  D.text(ctx, 'ölçek: 10 mV/div', ox + 8, oy + oh - 8, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.55)' });

  // Sağ alt: doğru/yanlış prob karşılaştırması
  D.panel(ctx, 790, 516, 420, 174, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'DOĞRU vs YANLIŞ PROB', 812, 546, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.8 });
  // doğru
  D.text(ctx, '✓ yaylı toprak ucu', 812, 576, { size: 11, family: 'mono', weight: 700, color: '#4ade80' });
  D.text(ctx, 'kısa döngü → gerçek 18 mV_pp', 812, 596, { size: 10.6, family: 'body', color: 'rgba(218,232,248,0.76)' });
  // yanlış
  D.text(ctx, '✗ uzun timsah toprak', 1028, 576, { size: 11, family: 'mono', weight: 700, color: '#fb7185' });
  D.text(ctx, 'L ekler → sahte ringing 60 mV_pp', 1028, 596, { size: 10.6, family: 'body', color: 'rgba(218,232,248,0.76)' });
  // mini dalgalar
  ctx.save(); ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 1.8; ctx.strokeStyle = '#4ade80'; ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const s = i / 80; const X = 812 + s * 170, Y = 646 - 8 * Math.sin(TAU * 5 * s - c * 3); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.strokeStyle = '#fb7185'; ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const s = i / 80; const X = 1028 + s * 160, Y = 646 - 16 * Math.sin(TAU * 9 * s - c * 5) - 5 * Math.sin(TAU * 21 * s); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();

  // Sağ üst yan: kurallar
  D.panel(ctx, 1230, 200, 310, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'ÖLÇÜM KURALLARI', 1252, 232, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  const rules = [
    ['Test noktası', 'Ray, saat ve veri hatlarına TP pedi; silkscreen ile etiketle.'],
    ['Toprak ucu', 'Uzun timsah yerine yaylı toprak ucu kullan.'],
    ['Ripple', 'Kondansatör pedine doğrudan temas, AC kuplaj, yeterli bant.'],
    ['Diferansiyel', 'Tek uçlu prob değil, diferansiyel prob kullan.'],
    ['Kayıt', 'Her ölçüm tolerans bandıyla karşılaştırılıp yazılır.'],
  ];
  rules.forEach(([k, d], i) => {
    const y = 260 + i * 84;
    const ap = ep(u, 0.06 + i * 0.06, 0.24 + i * 0.06);
    D.panel(ctx, 1252, y, 266, 72, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 10, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, k, 1266, y + 24, { size: 11.8, family: 'mono', weight: 700, color: b, alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, d, 1266, y + 43, 240, { size: 10.4, color: 'rgba(218,232,248,0.74)', lh: 1.35, maxLines: 2, alpha: 0.3 + 0.65 * ap });
  });
}

// ===========================================================================
// SAHNE 3 — Arıza Avı: Şema, Direnç, Termal
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Arıza Avı: Şema, Direnç, Termal', 'Kart açılmadığında panik yok: göz, diyot modu, termal kamera ve ikiye bölme yöntemiyle kısa devre kısa sürede bulunur.');
  const c = clock;

  // Sol: arıza ağacı
  D.panel(ctx, 60, 200, 560, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'ARIZA AV AĞACI', { color: '#0b0a1f', bg: '#a78bfa', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const nodes = [
    { x: 110, y: 280, w: 180, h: 54, t: 'KART AÇILMADI', col: '#fb7185' },
    { x: 350, y: 280, w: 190, h: 54, t: 'GÖZLE MUAYENE', col: '#94a3b8' },
    { x: 350, y: 380, w: 190, h: 54, t: 'DİYOT MODU', col: b },
    { x: 110, y: 480, w: 190, h: 54, t: 'AKIM SINIRLI ENERJİ', col: '#fbbf24' },
    { x: 350, y: 480, w: 190, h: 54, t: 'TERMAL KAMERA', col: '#fb923c' },
    { x: 230, y: 584, w: 210, h: 54, t: 'KÖK NEDEN + ONARIM', col: a },
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 5]];
  edges.forEach(([i, j], k) => {
    const n1 = nodes[i], n2 = nodes[j];
    const x1 = n1.x + n1.w / 2, y1 = n1.y + n1.h / 2, x2 = n2.x + n2.w / 2, y2 = n2.y + n2.h / 2;
    P.strokePolyline(ctx, [[x1, y1], [x2, y2]], { color: 'rgba(214,228,246,0.28)', lw: 1.8, progress: ep(u, 0.08 + k * 0.05, 0.3 + k * 0.05) });
  });
  const cur = Math.floor((c * 0.45) % nodes.length);
  nodes.forEach((n, i) => {
    const ap = ep(u, 0.05 + i * 0.06, 0.22 + i * 0.06);
    const on = i === cur;
    D.panel(ctx, n.x, n.y, n.w, n.h, { fill: D.mix('#08101c', n.col, on ? 0.18 : 0.07), stroke: withAlpha(n.col, on ? 0.78 : 0.32), r: 12, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, n.t, n.x + n.w / 2, n.y + 32, { size: 11.5, family: 'mono', weight: 700, color: n.col, align: 'center', alpha: 0.3 + 0.7 * ap });
    if (on) D.circle(ctx, n.x + n.w - 12, n.y + 12, 4, { fill: n.col });
  });
  D.text(ctx, 'Sıra: göz → ölçüm → ısı → izolasyon; rastgele parça değiştirme yok.', 100, 668, { size: 11, family: 'body', color: 'rgba(214,228,246,0.64)' });

  // Orta: termal kamera görüntüsü
  D.panel(ctx, 644, 200, 470, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.tag(ctx, 666, 232, 'TERMAL KAMERA — KISA DEVREYİ BULMAK', { color: '#1c0d04', bg: '#fb923c', size: 10.5, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.6 });
  // termal görüntü alanı
  const tx = 668, ty = 258, tw = 422, th = 270;
  ctx.save(); D.roundRect(ctx, tx, ty, tw, th, 12); ctx.clip();
  ctx.fillStyle = '#07101c'; ctx.fillRect(tx, ty, tw, th);
  // kart silüeti
  D.roundRect(ctx, tx + 26, ty + 26, tw - 52, th - 52, 8); ctx.fillStyle = 'rgba(20,40,50,0.8)'; ctx.fill();
  // sıcak nokta (regülatör U2) — yumuşak gradyan
  const hx = tx + 140, hy = ty + 150;
  const pulse = 0.75 + 0.25 * Math.sin(c * 2);
  const hg = ctx.createRadialGradient(hx, hy, 4, hx, hy, 120);
  hg.addColorStop(0, `rgba(255,240,160,${0.95 * pulse})`);
  hg.addColorStop(0.18, `rgba(255,170,60,${0.82 * pulse})`);
  hg.addColorStop(0.45, `rgba(251,90,60,${0.42 * pulse})`);
  hg.addColorStop(1, 'rgba(40,40,90,0)');
  ctx.fillStyle = hg; ctx.fillRect(tx, ty, tw, th);
  // sıcak bileşen
  P.chip(ctx, hx, hy, 62, 44, { color: '#fff3c4', label: 'U2', font: 10, dark: 'rgba(90,20,10,0.85)' });
  // diğer soğuk bileşenler
  P.chip(ctx, tx + 300, ty + 90, 54, 40, { color: '#5ad7e8', label: 'U1', font: 9, dark: 'rgba(10,24,34,0.85)' });
  P.chip(ctx, tx + 300, ty + 190, 40, 26, { color: '#5ad7e8', label: 'C5', font: 8, dark: 'rgba(10,24,34,0.85)' });
  // sıcaklık ölçek çubuğu
  const barX = tx + tw - 26, barY = ty + 40, barH = th - 80;
  const bg = ctx.createLinearGradient(0, barY, 0, barY + barH);
  bg.addColorStop(0, '#fff3c4'); bg.addColorStop(0.35, '#ff9a3c'); bg.addColorStop(0.7, '#b23a6b'); bg.addColorStop(1, '#1b2a66');
  ctx.fillStyle = bg; ctx.fillRect(barX, barY, 10, barH);
  ctx.restore();
  D.text(ctx, '82 °C', hx + 48, hy - 16, { size: 12, family: 'mono', weight: 700, color: '#fff3c4' });
  D.text(ctx, 'U2 · 3V3 LDO — kısa devre ısınıyor', 668, 554, { size: 11.5, family: 'mono', weight: 600, color: '#fdba74' });
  // ölçüm adımları
  const steps = [
    ['1', 'Enerjisiz diyot modu: 3V3 ↔ GND ~0,2 V → kısa devre şüphesi'],
    ['2', 'Akım sınırlı enerji: 0,3 A sınırda U2 anında ısınır'],
    ['3', 'Termal kamera doğrular; U2 sökülür, kısa devre kaybolur'],
    ['4', 'Kök neden: ters lehimli TVS / hatalı kılıf pedi → revizyon notu'],
  ];
  steps.forEach(([no, d], i) => {
    const y = 588 + i * 24;
    D.circle(ctx, 680, y - 4, 8, { fill: withAlpha('#fb923c', 0.18), stroke: withAlpha('#fb923c', 0.55), lw: 1.1 });
    D.text(ctx, no, 680, y, { size: 8.6, family: 'mono', weight: 700, color: '#fdba74', align: 'center' });
    D.text(ctx, d, 696, y, { size: 10.4, family: 'body', color: 'rgba(222,234,248,0.8)' });
  });

  // Sağ: teknikler
  D.panel(ctx, 1134, 200, 406, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'ARIZA AVI TEKNİKLERİ', 1156, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1 });
  const tech = [
    ['Diyot modu', 'Enerjisiz kartta toprak–ray arası gerilim düşümü; 0,1–0,3 V kısa devre işareti.', b],
    ['Isı / termal', 'Kısa devre enerjiyi ısıya çevirir; termal kamera sıcak bileşeni anında gösterir.', '#fb923c'],
    ['Gerilim düşümü', 'Akım sınırlı besleme + multimetre: düşük dirençli yol üzerinden düşüm izlenir.', '#fbbf24'],
    ['İkiye bölme', 'Şüpheli bölümü ayır (kondansatör sök); kısa devre kaybolduysa suçlu o bölümdedir.', a],
    ['Karşılaştırma', 'Sağlam referans kartla direnç ve dalga formlarını yan yana kıyasla.', '#a78bfa'],
  ];
  tech.forEach(([k, d, col], i) => {
    const y = 260 + i * 84;
    const ap = ep(u, 0.06 + i * 0.06, 0.24 + i * 0.06);
    D.panel(ctx, 1156, y, 362, 72, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, 0.3), r: 11, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, k, 1172, y + 24, { size: 12.4, family: 'mono', weight: 700, color: col, alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, d, 1172, y + 44, 332, { size: 10.6, color: 'rgba(218,232,248,0.74)', lh: 1.35, maxLines: 2, alpha: 0.3 + 0.65 * ap });
  });
}

// ===========================================================================
// SAHNE 4 — Hata Kaydı ve Doğrulama
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Hata Kaydı ve Doğrulama', 'Bring-up yalnızca kartı değil tasarım sürecini de olgunlaştırır: her ölçüm, her arıza ve kök nedeni kayda geçer.');
  const c = clock;

  // Sol: bring-up kaydı tablosu
  D.panel(ctx, 60, 200, 800, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'BRING-UP KAYDI · SN 0007 · REV A', { color: '#06101a', bg: b, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.6 });
  const cols = [84, 300, 500, 700, 840];
  ['Ölçüm', 'Beklenen', 'Ölçülen', 'Durum'].forEach((h, i) => D.text(ctx, h, cols[i], 272, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.52)', ls: 0.6 }));
  D.line(ctx, 84, 282, 840, 282, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const rows = [
    ['3V3 rayı', '3,30 V ± %3', '3,31 V', true],
    ['1V2 çekirdek', '1,20 V ± %3', '1,19 V', true],
    ['3V3 ripple', '< 33 mV_pp', '18 mV_pp', true],
    ['1V2 ripple', '< 12 mV_pp', '9 mV_pp', true],
    ['8 MHz saat', '8,000 MHz ± 50 ppm', '8,0001 MHz', true],
    ['USB-C tanıma', 'HS 480 Mbit/s', 'bağlandı · HS', true],
    ['RST gecikmesi', '10–100 ms', '24 ms', true],
    ['U2 sıcaklığı', '< 70 °C', '46 °C', true],
  ];
  rows.forEach((row, i) => {
    const y = 314 + i * 38;
    const ap = ep(u, 0.05 + i * 0.055, 0.22 + i * 0.055);
    const done = ep(u, 0.25 + i * 0.055, 0.36 + i * 0.055) > 0.5;
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * ap;
    D.roundRect(ctx, 76, y - 20, 772, 30, 7); ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.012)'; ctx.fill();
    D.text(ctx, row[0], cols[0], y, { size: 12, family: 'body', weight: 600, color: '#f4f8fd' });
    D.text(ctx, row[1], cols[1], y, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.64)' });
    D.text(ctx, row[2], cols[2], y, { size: 12, family: 'mono', weight: 600, color: done ? a : 'rgba(236,244,254,0.86)' });
    D.text(ctx, done ? '✓ GEÇTİ' : 'ÖLÇÜLÜYOR', cols[3], y - 2, { size: 10.2, family: 'mono', weight: 700, color: done ? '#4ade80' : '#fbbf24' });
    ctx.restore();
  });
  D.text(ctx, 'Tarih: 18.12.2026 · Yazılım: fw 0.3.1 · Tezgâh: 5,00 V / 0,25 A sınır', 84, 666, { size: 10.5, family: 'mono', color: 'rgba(206,224,244,0.56)' });

  // Sağ üst: arıza & düzeltme kartı
  D.panel(ctx, 884, 200, 656, 270, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.tag(ctx, 908, 232, 'BULGU #07 — KAYIT ALTINA ALINDI', { color: '#1c0d04', bg: '#fb923c', size: 10.5, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.6 });
  const bug = [
    ['Belirti', 'İlk enerjide 3V3 rayı çöküyor, U2 aşırı ısınıyor.'],
    ['Kök neden', 'Rev A’da U2 altındaki toprak pedi ile 3V3 pedi arasında maske kayması; dizgide lehim köprüsü.'],
    ['Düzeltme', 'TVS konnektöre 2 mm yaklaştırıldı; U2 ped aralığı 0,1 mm artırıldı; stencil açıklığı küçültüldü.'],
    ['Doğrulama', 'Yeni lotta 3V3 ripple 18 mV_pp, U2 46 °C, USB-C HS tanıma başarılı.'],
  ];
  bug.forEach(([k, v], i) => {
    const y = 270 + i * 48;
    const ap = ep(u, 0.06 + i * 0.07, 0.24 + i * 0.07);
    D.roundRect(ctx, 908, y - 14, 4, 34, 2); ctx.fillStyle = i === 1 ? '#fb923c' : i === 3 ? a : b; ctx.fill();
    D.text(ctx, k, 922, y, { size: 11, family: 'mono', weight: 700, color: i === 1 ? '#fb923c' : i === 3 ? a : b, alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, v, 1010, y, 512, { size: 11.3, color: 'rgba(222,234,248,0.8)', lh: 1.38, maxLines: 2, alpha: 0.3 + 0.65 * ap });
  });

  // Sağ alt: fotoğraf (onarım) + geri besleme döngüsü
  D.photoCard(ctx, 'img/history/soldering-iron.webp', 884, 486, 300, 204, {
    t: c, accent: '#fb923c', badge: 'ONARIM', caption: 'Sıcak hava / havya ile yeniden işleme · Bgrimer, CC BY-SA 3.0', r: 16, alignY: 0.5,
  });
  D.panel(ctx, 1200, 486, 340, 204, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'GERİ BESLEME DÖNGÜSÜ', 1222, 516, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const loop = [
    ['1', 'Bring-up kaydı'],
    ['2', 'Kök neden analizi'],
    ['3', 'Tasarım revizyonu (Rev B)'],
    ['4', 'Yeni lotta doğrulama'],
  ];
  loop.forEach(([n, txt], i) => {
    const y = 542 + i * 32;
    const on = Math.floor((c * 0.5) % 4) === i;
    D.circle(ctx, 1234, y - 4, 10, { fill: on ? a : withAlpha(a, 0.14), stroke: withAlpha(a, 0.55), lw: 1.2 });
    D.text(ctx, n, 1234, y, { size: 9, family: 'mono', weight: 700, color: on ? '#07120a' : a, align: 'center' });
    D.text(ctx, txt, 1252, y, { size: 11.8, family: 'body', weight: on ? 700 : 500, color: on ? '#f5f9fe' : 'rgba(222,234,248,0.76)' });
  });
  D.text(ctx, 'Her kart bir sonraki kartı daha az sürprizle başlatır.', 1222, 672, { size: 10.4, family: 'mono', color: 'rgba(206,224,244,0.58)' });
  // onay mührü
  const stamp = ep(u, 0.58, 0.82);
  if (stamp > 0.01) {
    ctx.save(); ctx.globalAlpha = stamp; ctx.translate(1452, 228); ctx.rotate(-0.05);
    D.roundRect(ctx, -62, -19, 124, 38, 8); ctx.fillStyle = 'rgba(8,14,25,0.88)'; ctx.fill(); ctx.strokeStyle = 'rgba(74,222,128,0.85)'; ctx.lineWidth = 2.2; ctx.stroke();
    D.text(ctx, 'DOĞRULANDI', 0, 5, { size: 12, family: 'mono', weight: 700, color: '#4ade80', align: 'center', ls: 1 });
    ctx.restore();
  }
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
