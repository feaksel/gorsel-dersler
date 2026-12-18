// Bölüm 00 — Telden Göreve (3 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function pulses(ctx, pts, t, color, n = 2, speed = 0.2, alpha = 1) {
  for (let k = 0; k < n; k++) {
    const s = mod(t * speed + k / n, 1);
    K.pulseDot(ctx, pts, s, color, { r: 4.5, glow: 16, alpha: alpha * Math.min(1, s * 8, (1 - s) * 8) });
  }
}

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Görevin Sinir Sistemi', 'Bir uçakta yüzlerce kilometre kablo; bir fırlatma aracında ise kısa ama acımasız bir güzergâh. Kablaj, elektronik sistemin sinir sistemidir.');
  const on1 = ep(u, 0.02, 0.16), on2 = ep(u, 0.34, 0.50);

  // SOL: Uçak platformu
  ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * on1;
  K.chip(ctx, 80, 204, 700, 506, '', '', { color: b, alpha: 0.22, active: 0 });
  D.text(ctx, 'AVİYONİK PLATFORM', 104, 236, { size: 12, family: 'mono', weight: 600, color: b, ls: 1.6 });
  D.text(ctx, 'UÇAK · GÖVDE İÇİ HARNESS', 756, 236, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.44)', align: 'right' });
  ctx.restore();

  K.aircraftTop(ctx, 420, 478, 195, { color: b, fill: withAlpha(b, 0.035), alpha: 0.35 + 0.5 * on1, lw: 2, rot: -0.06 });
  // uçak içi düğümler ve güzergâhlar
  const nodes = [
    { x: 420, y: 342, l: 'KOKPİT', c: a, r: 12 },
    { x: 276, y: 492, l: 'MOTOR KONTROL', c: '#f472b6', r: 10 },
    { x: 566, y: 492, l: 'MOTOR KONTROL', c: '#f472b6', r: 10 },
    { x: 430, y: 590, l: 'YAKIT SENSÖRÜ', c: '#c084fc', r: 9 },
    { x: 420, y: 462, l: 'AVİYONİK RAF', c: b, r: 14 },
    { x: 420, y: 672, l: 'İNİŞ TAKIMI', c: '#6ee7a8', r: 9 },
  ];
  const hub = { x: 420, y: 462 };
  ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * on1;
  nodes.forEach((n, i) => {
    if (i === 4) return;
    const pts = [[hub.x, hub.y], [(hub.x + n.x) / 2 + (i % 2 ? 22 : -22), (hub.y + n.y) / 2], [n.x, n.y]];
    K.wire(ctx, pts, { color: withAlpha(n.c, 0.5), w: 3.2, glow: 8 });
    pulses(ctx, pts, t, n.c, 2, 0.22 + i * 0.03);
    D.circle(ctx, n.x, n.y, n.r + 5, { fill: 'rgba(7,12,22,0.9)', stroke: withAlpha(n.c, 0.7), lw: 1.6 });
    D.circle(ctx, n.x, n.y, 3.2, { fill: n.c });
    const left = n.x < 430;
    D.tag(ctx, left ? n.x - n.r - 12 : n.x + n.r + 12, n.y, n.l, { color: '#eef5ff', bg: 'rgba(8,13,24,0.86)', border: withAlpha(n.c, 0.35), size: 10.5, align: left ? 'right' : 'left', ls: 0.6 });
  });
  // merkez aviyonik hub
  D.circle(ctx, hub.x, hub.y, 30, { fill: 'rgba(9,16,29,0.95)', stroke: withAlpha(a, 0.8), lw: 2.2 });
  D.text(ctx, 'HARNESS', hub.x, hub.y - 2, { size: 10.5, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'ANA OMURGA', hub.x, hub.y + 13, { size: 8, family: 'mono', color: 'rgba(220,232,247,0.55)', align: 'center' });
  ctx.restore();
  // uçak içi sıcak hat vurgusu
  D.tag(ctx, 104, 274, 'TEK GEVŞEK KONTAK = SESSİZ ÜNİTE', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.14)', border: 'rgba(251,113,133,0.45)', size: 10.5, alpha: 0.45 + 0.55 * ep(u, 0.2, 0.36), padX: 10, padY: 6 });

  // SAĞ: Fırlatma aracı
  ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * on2;
  K.chip(ctx, 820, 204, 700, 506, '', '', { color: a, alpha: 0.22, active: 0 });
  D.text(ctx, 'FIRLATMA ARACI', 844, 236, { size: 12, family: 'mono', weight: 600, color: a, ls: 1.6 });
  D.text(ctx, 'KISA GÜZERGÂH · YÜKSEK BAHİS', 1496, 236, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.44)', align: 'right' });
  ctx.restore();

  K.rocketSide(ctx, 1040, 482, 150, { color: a, accent: b, fill: withAlpha(a, 0.05), alpha: 0.35 + 0.6 * on2, lw: 2, flame: u > 0.40, t });
  // kablo güzergâhı ve bölgeler
  const bodyPts = [[965, 640], [1020, 600], [1032, 470], [1032, 330], [1034, 270]];
  ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * on2;
  K.wire(ctx, bodyPts, { color: withAlpha(b, 0.55), w: 4, glow: 10, dash: [1, 0] });
  pulses(ctx, bodyPts, t, b, 3, 0.26, 0.9);
  const zones = [
    { y: 632, l: 'UMBİLİKAL / AYRILMA', c: b, to: [1006, 628] },
    { y: 548, l: 'İTKİ KONTROL AKTÜATÖRLERİ', c: '#f472b6', to: [1046, 548] },
    { y: 410, l: 'TELEMETRİ · FTS', c: '#c084fc', to: [1050, 410] },
    { y: 290, l: 'FAYDALI YÜK / AVİYONİK', c: a, to: [1056, 292] },
  ];
  zones.forEach((z, i) => {
    D.line(ctx, 1082, z.y - 4, z.to[0], z.to[1], { color: withAlpha(z.c, 0.55), lw: 1.3, dash: [3, 5] });
    D.circle(ctx, z.to[0], z.to[1], 4, { fill: z.c });
    D.tag(ctx, 1094, z.y - 4, z.l, { color: '#f2f7ff', bg: 'rgba(8,13,24,0.86)', border: withAlpha(z.c, 0.35), size: 10.5, ls: 0.6 });
  });
  ctx.restore();
  // fırlatma profili mini okları
  ctx.save(); ctx.globalAlpha = ep(u, 0.42, 0.6);
  const phases = [['YER', 1230], ['KALKIŞ', 1320], ['AYRILMA', 1410], ['UZAY', 1496]];
  phases.forEach(([l, x], i) => {
    D.circle(ctx, x, 682, 5, { fill: i === 0 ? b : i === 3 ? a : 'rgba(255,255,255,0.3)' });
    D.text(ctx, l, x, 704, { size: 9.5, family: 'mono', weight: 600, color: 'rgba(216,230,248,0.6)', align: 'center' });
    if (i < phases.length - 1) D.line(ctx, x + 10, 682, phases[i + 1][1] - 10, 682, { color: 'rgba(255,255,255,0.18)', lw: 1.4, dash: [3, 4] });
  });
  ctx.restore();

  // Alt merkez tez
  const ba = ep(u, 0.6, 0.76);
  if (ba > 0.01) {
    ctx.save(); ctx.globalAlpha = ba;
    D.tag(ctx, 800, 734, 'GÜVENİLİRLİK = DOĞRU MALZEME × DOĞRU İŞÇİLİK × DOĞRULANMIŞ KAYIT', { color: '#08111d', bg: a, size: 12.5, align: 'center', weight: 700, ls: 0.8 });
    ctx.restore();
  }
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Bir Telin Anatomisi', 'İletken, yalıtım, ekran ve kılıf; uçta ise krimp yuvası, kontak, tutma tırnağı, conta ve arka kapak. Güvenilirlik en görünmeyen katmanda saklıdır.');
  const cx = 372, cy = 468, R = 188;
  const onL = ep(u, 0.0, 0.12), onR = ep(u, 0.34, 0.5);

  // Sol panel: kablo kesiti
  D.panel(ctx, 74, 206, 600, 512, { r: 22, fill: 'rgba(8,14,26,0.62)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KABLO KESİTİ · KORUMALİ YAPI', 98, 238, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.3 });
  K.concentric(ctx, cx, cy, [
    { r: R, fill: 'rgba(20,28,44,0.96)', stroke: a, lw: 3, alpha: onL },
    { r: R - 18, fill: '#141d2e', stroke: withAlpha(b, 0.35), lw: 1.4, alpha: onL },
    { r: R - 44, fill: 'rgba(120,132,152,0.20)', stroke: 'rgba(210,224,244,0.5)', lw: 1.4, alpha: onL },
    { r: R - 76, fill: '#0b1322', stroke: withAlpha(b, 0.6), lw: 2, alpha: onL },
  ]);
  K.braidRing(ctx, cx, cy, R - 44, withAlpha('#dfe9fa', 0.55), { alpha: onL, teeth: 64 });
  // iç iletken teller
  ctx.save(); ctx.globalAlpha = onL;
  const coreR = R - 88;
  D.circle(ctx, cx, cy, coreR, { fill: '#2a1b10', stroke: '#c98a4b', lw: 2.4 });
  const strands = [];
  for (let ring = 0; ring < 2; ring++) {
    const n = ring === 0 ? 1 : 6;
    const rr = ring === 0 ? 0 : coreR * 0.55;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * TAU + 0.3;
      strands.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, ring === 0 ? coreR * 0.36 : coreR * 0.3]);
    }
  }
  strands.forEach(([x, y, r], i) => {
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
    g.addColorStop(0, '#ffe1b8'); g.addColorStop(0.55, '#e0a15e'); g.addColorStop(1, '#8f5526');
    D.circle(ctx, x, y, r, { fill: g, stroke: withAlpha('#ffd9a8', 0.7), lw: 1.5 });
    D.line(ctx, x - r * 0.5, y + r * 0.1, x + r * 0.5, y - r * 0.1, { color: 'rgba(98,52,18,0.5)', lw: 2 });
  });
  ctx.restore();
  // kesit etiketleri
  const labs = [
    ['İLETKEN (bakır teller)', a, [cx + 34, cy - 6], [cx + 160, 272]],
    ['YALITIM (PTFE / ETFE)', b, [cx + 128, cy + 44], [cx + 232, 352]],
    ['ÖRGÜ EKRAN', '#dfe9fa', [cx + 146, cy + 96], [cx + 232, 498]],
    ['DIŞ KILIF', a, [cx + 164, cy + 128], [cx + 232, 646]],
  ];
  labs.forEach(([l, c, to, pos], i) => {
    const al = ep(u, 0.1 + i * 0.07, 0.2 + i * 0.07);
    K.callout(ctx, pos[0], pos[1], l, { color: c, to, alpha: al, size: 11.5 });
  });

  // Sağ panel: sonlandırma kesiti
  D.panel(ctx, 706, 206, 820, 512, { r: 22, fill: 'rgba(8,14,26,0.62)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'SONLANDIRMA · KABLODAN KONTAĞA', 730, 238, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.3 });
  ctx.save(); ctx.globalAlpha = 0.22 + 0.78 * onR;

  // 1) Kablo gövdesi (sol): kılıf, ekran, yalıtım, iletken
  const yMid = 462;
  K.cableSeg(ctx, 742, yMid, 996, yMid, { color: '#25324a', core: '#e0a15e', w: 74, strands: 9 });
  // kılıf üst etiketi
  D.text(ctx, 'KILIF', 866, yMid - 52, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  // 2) Ekranın 360° arka kapağa yayılması
  ctx.save();
  ctx.strokeStyle = withAlpha('#dfe9fa', 0.75); ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const sy = yMid - 26 + i * 6.5;
    ctx.beginPath(); ctx.moveTo(990, sy); ctx.quadraticCurveTo(1052, sy - 8 + i * 2.3, 1104, yMid - 48 + i * 12); ctx.stroke();
  }
  ctx.restore();
  // 3) Arka kapak / ekran kelepçesi
  K.chip(ctx, 1076, yMid - 78, 132, 156, '', '', { color: '#dfe9fa', alpha: 0.55, active: 0.6 });
  D.text(ctx, '360°', 1142, yMid - 6, { size: 22, family: 'display', weight: 600, color: '#eef6ff', align: 'center' });
  D.text(ctx, 'EKRAN', 1142, yMid + 16, { size: 10.5, family: 'mono', weight: 600, color: '#dfe9fa', align: 'center', ls: 1.4 });
  D.text(ctx, 'KLEMP', 1142, yMid + 36, { size: 10.5, family: 'mono', weight: 600, color: '#dfe9fa', align: 'center', ls: 1.4 });
  // 4) Yalıtım ve iletken krimp bölgesine girer
  K.cableSeg(ctx, 1200, yMid, 1272, yMid, { color: '#1a2740', core: '#e0a15e', w: 44, strands: 7 });
  // 5) Kontak gövdesi
  K.contact(ctx, 1270, yMid, { len: 178, h: 34, color: '#dfb866' });
  // krimp oyukları
  [1324, 1342, 1360, 1378].forEach((x) => D.line(ctx, x, yMid - 12, x + 6, yMid + 12, { color: 'rgba(96,62,14,0.7)', lw: 3 }));
  // uç etiketleri
  D.tag(ctx, 758, yMid - 92, 'İLETKEN', { color: '#e0a15e', bg: 'rgba(8,13,24,0.86)', border: withAlpha('#e0a15e', 0.3), size: 10.5 });
  D.tag(ctx, 862, yMid + 62, 'YALITIM', { color: b, bg: 'rgba(8,13,24,0.86)', border: withAlpha(b, 0.3), size: 10.5 });
  D.tag(ctx, 1336, yMid - 66, 'KRİMP YUVASI', { color: a, bg: 'rgba(8,13,24,0.86)', border: withAlpha(a, 0.3), size: 10.5, align: 'center' });
  D.tag(ctx, 1228, yMid + 66, 'TUTMA TIRNAĞI · YUVA', { color: '#f472b6', bg: 'rgba(8,13,24,0.86)', border: 'rgba(251,113,133,0.35)', size: 10.5, align: 'center' });
  D.tag(ctx, 1456, yMid - 42, 'PİM UCU', { color: b, bg: 'rgba(8,13,24,0.86)', border: withAlpha(b, 0.3), size: 10.5, align: 'center' });
  // hareketli krimp vurgusu
  const kp = (t * 0.5) % 1;
  D.glowDot(ctx, 1256 + kp * 120, yMid, 4, a, 18, Math.min(1, kp * 7, (1 - kp) * 7));
  ctx.restore();

  // Alt adım şeridi
  const steps = [
    ['01', 'İLETKEN', 'AWG + kaplama', '#e0a15e'],
    ['02', 'YALITIM', 'PTFE / ETFE / XL-ETFE', b],
    ['03', 'EKRAN', '360° gövdeye', '#dfe9fa'],
    ['04', 'KORUMA', 'Arka kapak + kılıf', a],
  ];
  steps.forEach(([n, ti, su, c], i) => {
    const x = 86 + i * 358, on = u > 0.08 + i * 0.16;
    ctx.save(); ctx.globalAlpha = on ? 1 : 0.38;
    K.chip(ctx, x, 668, 340, 58, `${n} · ${ti}`, su, { color: c, active: on ? 0.9 : 0.15, center: false });
    ctx.restore();
  });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yolculuk Haritası', 'On iki durak, dört ana aşama, altı laboratuvar. Temel fizikten uçuşa hazırlık kapısına kadar bütün zincir tek bir haritada.');
  const stages = [
    { no: '01', title: 'FİZİK & MALZEME', range: '00 – 02', c: b, items: ['Telden Göreve', 'Elektriğin Fiziği', 'İletkenler & Yalıtım'], tag: 'Neden?' },
    { no: '02', title: 'BİLEŞEN & MONTAJ', range: '03 – 05', c: '#f472b6', items: ['Konnektörün Anatomisi', 'Krimp: Kusursuz Bağ', 'Ekran Sonlandırma'], tag: 'Nasıl?' },
    { no: '03', title: 'SİSTEM & SİNYAL', range: '06 – 08', c: '#c084fc', items: ['Harness: Demetten Sisteme', 'Kötü Ortam', 'Haberleşme Omurgası'], tag: 'Nerede?' },
    { no: '04', title: 'EMNİYET, GÖREV & KALİTE', range: '09 – 12', c: a, items: ['EWIS & Emniyet', 'Füze ve Uzay', 'Üretim, Test, Uçuşa Hazırlık', 'Saha Dersleri & Ustalık'], tag: 'Kanıt?' },
  ];
  // güzergâh çizgisi
  const yLine = 260;
  const x0 = 96, x1 = 1504, sw = (x1 - x0) / stages.length;
  const lp = ep(u, 0.02, 0.6);
  ctx.save();
  D.line(ctx, x0, yLine, x0 + (x1 - x0) * lp, yLine, { color: withAlpha(b, 0.35), lw: 2, dash: [6, 8] });
  ctx.restore();
  // hareketli darbe
  const p = mod(t * 0.12, 1);
  K.pulseDot(ctx, [[x0, yLine], [x1, yLine]], p, a, { r: 5, glow: 16, alpha: 0.85 });

  stages.forEach((s, i) => {
    const x = x0 + i * sw + 8, w = sw - 16;
    const on = ep(u, 0.04 + i * 0.13, 0.16 + i * 0.13);
    // durak düğümü
    D.circle(ctx, x + 24, yLine, 13, { fill: '#08101d', stroke: withAlpha(s.c, 0.8), lw: 2.2 });
    D.circle(ctx, x + 24, yLine, 5, { fill: s.c, alpha: 0.4 + 0.6 * on });
    D.text(ctx, s.range, x + w - 8, yLine + 4, { size: 12, family: 'mono', weight: 600, color: withAlpha(s.c, 0.6 + 0.4 * on), align: 'right', ls: 1.2 });
    // kart
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * on;
    D.panel(ctx, x, 292, w, 330, { r: 18, fill: 'rgba(8,14,26,0.82)', stroke: withAlpha(s.c, 0.12 + 0.4 * on), lw: 1.5 });
    D.tag(ctx, x + 18, 324, `AŞAMA ${s.no}`, { color: '#07101b', bg: s.c, size: 10.5, weight: 700, ls: 1 });
    D.text(ctx, s.tag, x + w - 18, 328, { size: 11, family: 'mono', color: 'rgba(212,227,246,0.48)', align: 'right' });
    D.text(ctx, s.title, x + 18, 370, { size: 19.5, family: 'display', weight: 600, color: '#f5f9fe', ls: -0.3, maxWidth: w - 36 });
    D.line(ctx, x + 18, 386, x + w - 18, 386, { color: withAlpha(s.c, 0.25), lw: 1.2 });
    s.items.forEach((it, k) => {
      const yy = 420 + k * 36;
      D.circle(ctx, x + 26, yy - 4, 4, { fill: withAlpha(s.c, 0.85) });
      D.text(ctx, it, x + 40, yy, { size: 14.2, family: 'body', weight: 600, color: 'rgba(228,238,251,0.88)' });
      D.text(ctx, String(i === 0 ? k : i === 1 ? k + 3 : i === 2 ? k + 6 : k + 9).padStart(2, '0'), x + w - 18, yy, { size: 10.5, family: 'mono', color: withAlpha(s.c, 0.65), align: 'right' });
    });
    ctx.restore();
  });

  // Alt: kazanımlar + laboratuvarlar
  const ga = ep(u, 0.56, 0.72);
  ctx.save(); ctx.globalAlpha = ga;
  D.panel(ctx, 96, 640, 900, 88, { r: 16, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'YOLCULUĞUN SONUNDA', 118, 668, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
  D.text(ctx, 'Teli seçer, konnektörü okur, krimpi denetler, ekranı bağlar, demeti tasarlar, testi planlar ve uçuşa hazırlık kapısını savunursunuz.', 118, 696, { size: 14, weight: 500, color: 'rgba(224,235,248,0.82)', maxWidth: 860 });
  ctx.restore();
  const la = ep(u, 0.66, 0.82);
  ctx.save(); ctx.globalAlpha = la;
  D.panel(ctx, 1014, 640, 490, 88, { r: 16, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, '6 İNTERAKTİF LABORATUVAR', 1036, 668, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.4 });
  const labs = ['Kablo Seçici', 'Konnektör Seçici', 'Krimp', 'Harness', 'Veri Yolu', 'Kabul Testi'];
  labs.forEach((l, i) => {
    const xx = 1036 + (i % 3) * 152, yy = 690 + Math.floor(i / 3) * 22;
    D.tag(ctx, xx, yy, l, { color: '#e8f2ff', bg: 'rgba(255,255,255,0.055)', border: 'rgba(255,255,255,0.14)', size: 9.6, padX: 8, padY: 4 });
  });
  ctx.restore();
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else scene3(E);
}
