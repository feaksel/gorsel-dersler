// Bölüm 12 — PCB'ye Doğru: Breadboard'dan Ürüne (5 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';

const { TAU, clamp, lerp, withAlpha, mod, ease, prog } = D;
const { panel, roundRect, text, circle, line, glowDot, arrow, paragraph, tag, photoCard } = D;
const wf = X.wire, flow = X.flow;

function pTitle(ctx, x, y, label, color) {
  text(ctx, label, x + 24, y + 34, { size: 11.5, family: 'mono', weight: 600, color, ls: 1.35 });
}

// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Breadboard: Lehimden Önce', 'Aynı sütundaki 5 delik bağlıdır; orta oluk iki yanı ayırır, entegre o oluğa oturur.');

  // Sol: foto + breadboard
  panel(ctx, 80, 186, 760, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'LEHİMSİZ PROTOTİP — BREADBOARD', b);
  photoCard(ctx, 'img/history/breadboard.webp', 104, 212, 310, 196, {
    t, accent: b, badge: 'BREADBOARD', caption: 'Foto: Wikimedia Commons · Toluaj · CC BY-SA 3.0', alignY: 0.45, kenBurns: 0.05, r: 14,
  });
  const tips = [
    ['2,54 mm', 'delik adımı (0,1 inç)'],
    ['A–E / F–J', 'her sütun 5 delik'],
    ['orta oluk', 'DIP entegreyi ayırır'],
    ['kenar raylar', 'Vcc ve GND dağıtımı'],
  ];
  tips.forEach(([l, v], i) => {
    const yy = 238 + i * 44;
    text(ctx, l, 438, yy, { size: 13, family: 'mono', weight: 600, color: b });
    text(ctx, v, 438, yy + 20, { size: 11.5, weight: 500, color: 'rgba(212,226,244,0.64)' });
  });
  // çizim
  const hl = [2 + Math.floor(mod(t * 0.35, 4)), 10 + Math.floor(mod(t * 0.35, 4))];
  X.breadboard(ctx, 112, 438, 700, 294, { t, highlight: hl, accent: a });
  text(ctx, 'vurgulanan sütunlar: içerideki yaylı klipler o 5 deliği birbirine bağlar', 112, 746, { size: 10.5, family: 'mono', color: X.COL.dim });

  // Sağ: zoom — DIP ve oluk
  panel(ctx, 864, 186, 656, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 186, 'YAKINDAN: ENTEGRE VE ORTA OLUK', a);
  // tahta zemini
  roundRect(ctx, 896, 240, 592, 372, 16); ctx.fillStyle = '#e9e6de'; ctx.fill(); ctx.strokeStyle = 'rgba(20,28,44,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  // orta oluk
  roundRect(ctx, 910, 412, 564, 28, 8); ctx.fillStyle = '#b9b4a8'; ctx.fill();
  text(ctx, 'ORTA OLUK (yalıtım kanalı)', 1192, 431, { size: 10.5, family: 'mono', weight: 700, color: '#48505f', align: 'center' });
  // delik grupları: 8 sütun, 2 taraf
  const cols = 8, pitch = 68, x0 = 942;
  const holeYTop = [294, 330, 366, 402];
  const holeYBot = [450, 486, 522, 558];
  ctx.fillStyle = 'rgba(30,38,52,0.62)';
  for (let ci = 0; ci < cols; ci++) {
    const cx = x0 + ci * pitch;
    [...holeYTop, ...holeYBot].forEach((hy) => { ctx.beginPath(); ctx.arc(cx, hy, 6, 0, TAU); ctx.fill(); });
  }
  // vurgulanan sütun bağlantıları
  const hci = 2 + Math.floor(mod(t * 0.35, 4));
  const hx = x0 + hci * pitch;
  const pulse = 0.6 + 0.4 * Math.sin(t * 3);
  ctx.save(); ctx.strokeStyle = withAlpha(a, 0.55 + 0.35 * pulse); ctx.lineWidth = 6; ctx.shadowColor = a; ctx.shadowBlur = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(hx, holeYTop[0]); ctx.lineTo(hx, holeYTop[3]); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx, holeYBot[0]); ctx.lineTo(hx, holeYBot[3]); ctx.stroke(); ctx.restore();
  // DIP entegre
  roundRect(ctx, 1000, 372, 384, 86, 10); ctx.fillStyle = '#141c2c'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'DIP-8 ENTEGRE', 1192, 420, { size: 16, family: 'mono', weight: 700, color: '#eef4fd', align: 'center' });
  // bacaklar
  for (let k = 0; k < 4; k++) {
    const px = 1040 + k * 92;
    ctx.fillStyle = '#c9d6ea';
    ctx.fillRect(px - 5, 372, 10, -50); ctx.fillRect(px - 5, 458, 10, 50);
  }
  // etiketler
  tag(ctx, hx, 268, 'A–E sütunu bağlı', { color: '#0a101c', bg: b, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, align: 'center' });
  tag(ctx, 1360, 486, 'F–J sütunu bağlı', { color: b, bg: withAlpha(b, 0.09), border: withAlpha(b, 0.26), size: 10.5, weight: 600, align: 'center' });
  text(ctx, 'Bacaklar oluk boyunca karşılıklı sıralara girer; iki yandaki sütunlar birbirine temas etmez.', 908, 644, { size: 12.5, weight: 500, color: 'rgba(212,226,244,0.68)', maxWidth: 566 });
  // uyarılar
  X.readoutBox(ctx, 896, 664, 190, 74, 'ADIM', '2,54 mm', { accent: a });
  X.readoutBox(ctx, 1098, 664, 176, 74, 'SÜTUN', '5 delik', { accent: b });
  X.readoutBox(ctx, 1286, 664, 194, 74, 'OLUK', 'izolasyon', { accent: X.COL.i });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Lehim: Metalurji ve Isı', 'Sn63Pb37 183 °C’de, SAC305 217–220 °C’de erir; havya ucu 320–380 °C arasında seçilir.');

  // Sol: foto + lehim türleri + sıcaklıklar
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'LEHİM KALİTESİ VE SICAKLIK', b);
  photoCard(ctx, 'img/history/soldering.webp', 104, 212, 320, 196, {
    t, accent: b, badge: 'HAVYA VE STANDI', caption: 'Foto: Wikimedia Commons · Bgrimer · CC BY-SA 3.0', alignY: 0.45, kenBurns: 0.05, r: 14,
  });
  // sıcaklık kartları (foto sağı)
  const temps = [
    ['Sn63Pb37', '183 °C erime', 'uç 320–350 °C', X.COL.i],
    ['SAC305', '217–220 °C erime', 'uç 350–380 °C', a],
    ['Islatma', 'flux oksidi çözer', 'temiz, parlak yüzey', X.COL.good],
  ];
  temps.forEach(([l, v, s, c], i) => {
    const yy = 214 + i * 68;
    roundRect(ctx, 444, yy, 330, 58, 12); ctx.fillStyle = withAlpha(c, 0.05); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1.1; ctx.stroke();
    text(ctx, l, 460, yy + 22, { size: 12.5, family: 'mono', weight: 700, color: c });
    text(ctx, v, 460, yy + 42, { size: 10.8, family: 'mono', color: 'rgba(226,238,255,0.8)' });
    text(ctx, s, 760, yy + 34, { size: 10.2, family: 'mono', color: X.COL.dim, align: 'right' });
  });
  // üç lehim örneği
  const joints = [
    { x: 104, name: 'İYİ LEHİM', col: X.COL.good, desc: 'parlak, içbükey koni' },
    { x: 324, name: 'SOĞUK LEHİM', col: herp => a, desc: 'mat, grenli, çatlak' },
    { x: 544, name: 'KÖPRÜ', col: herp => X.COL.hot, desc: 'iki pad birleşmiş' },
  ];
  joints.forEach((j, idx) => {
    const yy = 430;
    const c = idx === 0 ? X.COL.good : idx === 1 ? a : X.COL.hot;
    roundRect(ctx, j.x, yy, 204, 184, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1.2; ctx.stroke();
    // pad + bacak
    roundRect(ctx, j.x + 34, yy + 112, 136, 16, 6); ctx.fillStyle = '#2c4a3a'; ctx.fill();
    ctx.fillStyle = '#c9d6ea'; ctx.fillRect(j.x + 96, yy + 34, 12, 84);
    if (idx === 0) {
      ctx.fillStyle = withAlpha(c, 0.85); ctx.beginPath(); ctx.moveTo(j.x + 60, yy + 112); ctx.quadraticCurveTo(j.x + 84, yy + 74, j.x + 96, yy + 60); ctx.lineTo(j.x + 108, yy + 60); ctx.quadraticCurveTo(j.x + 120, yy + 74, j.x + 144, yy + 112); ctx.closePath(); ctx.fill();
    } else if (idx === 1) {
      ctx.fillStyle = withAlpha(c, 0.75); ctx.beginPath(); ctx.arc(j.x + 102, yy + 92, 22, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(20,28,44,0.5)'; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.arc(j.x + 96 + (k % 4) * 5, yy + 84 + Math.floor(k / 4) * 10, 1.6, 0, TAU); ctx.fill(); }
    } else {
      ctx.fillStyle = withAlpha(c, 0.8); ctx.beginPath(); ctx.ellipse(j.x + 102, yy + 102, 66, 18, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#c9d6ea'; ctx.fillRect(j.x + 44, yy + 40, 10, 72); ctx.fillRect(j.x + 150, yy + 40, 10, 72);
    }
    text(ctx, j.name, j.x + 14, yy + 28, { size: 12.5, family: 'mono', weight: 700, color: c });
    text(ctx, j.desc, j.x + 14, yy + 162, { size: 10.8, weight: 500, color: 'rgba(212,226,244,0.64)' });
  });
  text(ctx, 'Önce pad ve bacak birlikte ısıtılır, sonra lehim beslenir; uzun ısıtma pad’i kaldırır.', 108, 652, { size: 12.5, weight: 500, color: 'rgba(212,226,244,0.7)' });
  text(ctx, 'Flux oksidi temizler · dumanı solumayın · koruyucu gözlük · ESD bileklik', 108, 682, { size: 11.5, family: 'mono', color: X.COL.dim });
  text(ctx, 'Kurşunlu lehim kullanılıyorsa el yıkama ve atölye havalandırması şarttır.', 108, 710, { size: 11, color: 'rgba(212,226,244,0.5)' });

  // Sağ: kesit ve ıslatma
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 824, 186, 'KESİT: FİLET OLUŞUMU', a);
  // pad
  roundRect(ctx, 900, 480, 420, 34, 8); ctx.fillStyle = '#b8793e'; ctx.fill(); ctx.strokeStyle = 'rgba(255,220,170,0.4)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'bakır pad', 920, 503, { size: 11, family: 'mono', weight: 600, color: '#3a230d' });
  // bacak
  roundRect(ctx, 1100, 292, 34, 190, 6); ctx.fillStyle = '#b9c8e0'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'bileşen bacağı', 1158, 316, { size: 11, family: 'mono', weight: 600, color: '#cfdcf0' });
  // lehim filetosu (nefes alan)
  const wob = 0.5 + 0.5 * Math.sin(t * 1.6);
  const fil = 0.86 + 0.08 * wob;
  ctx.save(); ctx.shadowColor = '#c9d6ea'; ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.moveTo(1100 - 66 * fil, 480);
  ctx.quadraticCurveTo(1100 - 40, 380 + 30 * (1 - fil), 1100, 388);
  ctx.lineTo(1134, 388);
  ctx.quadraticCurveTo(1134 + 40, 380 + 30 * (1 - fil), 1134 + 66 * fil, 480);
  ctx.closePath();
  const sg = ctx.createLinearGradient(1030, 390, 1200, 480); sg.addColorStop(0, '#eef4ff'); sg.addColorStop(0.5, '#9fb3d1'); sg.addColorStop(1, '#6f84a6');
  ctx.fillStyle = sg; ctx.fill(); ctx.restore();
  // ısı dalgaları
  for (let i = 0; i < 6; i++) {
    const ph = mod(t * 0.55 + i / 6, 1);
    glowDot(ctx, 1040 + (i % 3) * 76, 380 - ph * 70, 3, i % 2 ? b : a, 12, (1 - ph) * 0.6);
  }
  // açı yayı
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(1028, 480, 42, Math.PI * 1.12, Math.PI * 1.5); ctx.stroke(); ctx.restore();
  text(ctx, 'ıslatma açısı < 90°', 900, 430, { size: 11.5, family: 'mono', weight: 600, color: b });
  tag(ctx, 1150, 554, 'parlak içbükey fileto = güvenilir bağlantı', { color: X.COL.good, bg: withAlpha(X.COL.good, 0.08), border: withAlpha(X.COL.good, 0.24), size: 11, weight: 600, align: 'center' });
  // adımlar
  const steps = [['1', 'Isıt', 'pad + bacak birlikte ~1–2 s'], ['2', 'Besle', 'lehim teli eklem noktasına'], ['3', 'Çek', 'önce lehim, sonra havya']];
  steps.forEach(([n, h, d], i) => {
    const x = 856 + i * 210;
    roundRect(ctx, x, 604, 194, 108, 14); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    circle(ctx, x + 30, 632, 15, { fill: withAlpha(a, 0.16), stroke: withAlpha(a, 0.5), lw: 1.4 });
    text(ctx, n, x + 30, 633, { size: 14, family: 'mono', weight: 700, color: a, align: 'center', baseline: 'middle' });
    text(ctx, h, x + 56, 638, { size: 15, family: 'display', weight: 600, color: '#f5f8fd' });
    text(ctx, d, x + 14, 676, { size: 10.5, weight: 500, color: 'rgba(212,226,244,0.66)', maxWidth: 168 });
  });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Decoupling ve Toprak: Sessiz Güç', '100 nF seramik pinin dibinde: 10 MHz’de 0,159 Ω. Küçük döngü = az endüktans.');

  // Sol: entegre + decoupling
  panel(ctx, 80, 186, 760, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'YEREL DECOUPLING — AKIM DÖNGÜSÜ', X.COL.i);
  const vddY = 232, gndY = 560;
  wf(ctx, [[132, vddY], [716, vddY]], { color: X.COL.wire, lw: 3 });
  wf(ctx, [[132, gndY], [716, gndY]], { color: X.COL.wire, lw: 3 });
  text(ctx, 'Vdd', 132, vddY - 14, { size: 12.5, family: 'mono', weight: 600, color: b });
  text(ctx, 'GND', 132, gndY + 26, { size: 12.5, family: 'mono', weight: 600, color: X.COL.dim });
  // çip
  X.chip(ctx, 350, 372, 190, 104, { label: 'IC', sub: 'dijital / analog', pins: 8, accent: X.COL.i, glow: 0.5 + 0.5 * Math.sin(t * 3), color: '#dbe7fb' });
  // besleme bacakları: üst 2. pin (x = 350 - 95 + 1.5*47.5=303.75) ve alt 3. pin
  const pinV = 350 - 95 + 1.5 * (190 / 4), pinG = 350 - 95 + 2.5 * (190 / 4);
  wf(ctx, [[pinV, 320 - 16], [pinV, vddY]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[pinG, 424 + 16], [pinG, gndY]], { color: X.COL.wire, lw: 2.6 });
  X.nodeDot(ctx, pinV, vddY, { r: 5 });
  // 100 nF seramik (hemen yanında)
  const cx1 = 520;
  wf(ctx, [[cx1, vddY], [cx1, 310]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [[cx1, 350], [cx1, gndY]], { color: X.COL.wire, lw: 2.4 });
  X.capacitor(ctx, cx1, 330, 64, { orient: 'v', color: '#dbe7fb', charge: 0.5 + 0.45 * Math.sin(t * 3.2), label: '', value: '' });
  X.nodeDot(ctx, cx1, vddY, { r: 4.5 });
  X.nodeDot(ctx, cx1, gndY, { r: 4.5 });
  text(ctx, '100 nF seramik', cx1 + 30, 314, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc' });
  text(ctx, 'pinin hemen dibinde', cx1 + 30, 334, { size: 10.5, family: 'mono', color: X.COL.dim });
  // 10 µF bulk
  const cx2 = 660;
  wf(ctx, [[cx2, vddY], [cx2, 380]], { color: X.COL.wire, lw: 2.2 });
  wf(ctx, [[cx2, 430], [cx2, gndY]], { color: X.COL.wire, lw: 2.2 });
  X.capacitor(ctx, cx2, 405, 76, { orient: 'v', color: '#dbe7fb', polarized: true, charge: 0.5 + 0.3 * Math.sin(t * 1.2), label: '', value: '' });
  X.nodeDot(ctx, cx2, vddY, { r: 4.5 });
  X.nodeDot(ctx, cx2, gndY, { r: 4.5 });
  text(ctx, '10 µF bulk', cx2 - 28, 392, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  // hızlı darbe döngüsü (küçük loop)
  const fast = mod(t * 1.4, 1);
  const loopFast = [[cx1, 310], [cx1, vddY], [pinV, vddY], [pinV, 304], [pinV, 304]];
  const loopFast2 = [[cx1, vddY], [cx1, 310]];
  for (let i = 0; i < 5; i++) {
    const s = mod(fast + i / 5, 1);
    const [px, py] = X.pointAt([[cx1, 310], [cx1, vddY], [pinV, vddY], [pinV, 304]], s);
    glowDot(ctx, px, py, 3.6, X.COL.i, 12, 0.35 + 0.65 * Math.abs(Math.sin(t * 6.4)));
  }
  for (let i = 0; i < 5; i++) {
    const s = mod(fast + i / 5, 1);
    const [px, py] = X.pointAt([[pinG, 440], [pinG, gndY], [cx1, gndY], [cx1, 350]], s);
    glowDot(ctx, px, py, 3.6, a, 12, 0.35 + 0.65 * Math.abs(Math.sin(t * 6.4 + 1)));
  }
  // bulk yavaş döngü
  flow(ctx, [[cx2, 380], [cx2, vddY], [cx1, vddY]], t, { count: 3, speed: 28, color: b, size: 3.0, alpha: 0.8 });
  // döngü alanı vurgusu
  ctx.save(); ctx.strokeStyle = withAlpha(X.COL.i, 0.35); ctx.lineWidth = 1.4; ctx.setLineDash([5, 5]);
  ctx.strokeRect(pinV - 6, vddY - 4, cx1 - pinV + 24, 310 - vddY + 8); ctx.restore();
  text(ctx, 'küçük döngü alanı', (pinV + cx1) / 2 + 6, vddY + 22, { size: 10, family: 'mono', color: withAlpha(X.COL.i, 0.75), align: 'center' });
  // okumalar
  X.readoutBox(ctx, 106, 616, 220, 92, '100 nF @ 10 MHz', '0,159 Ω', { accent: X.COL.i, big: true });
  X.readoutBox(ctx, 338, 616, 226, 92, '10 µF @ 100 kHz', '0,159 Ω', { accent: b, big: true });
  X.readoutBox(ctx, 576, 616, 238, 92, 'TRANSIENT AKIM', 'yerel kap sağlar', { accent: a });
  text(ctx, 'Dönüş yolu gidiş izinin hemen altında kalırsa endüktans küçülür.', 106, 742, { size: 11, family: 'mono', color: X.COL.dim });

  // Sağ: empedans eğrisi
  panel(ctx, 864, 186, 656, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 186, 'KONDANSATÖR EMPEDANSI |Z(f)|', a);
  const fMin = 1e3, fMax = 1e8, C1 = 100e-9, C2 = 10e-6;
  const zCer = (f) => Math.sqrt(0.02 * 0.02 + Math.pow(1 / (2 * Math.PI * f * C1) - 2 * Math.PI * f * 0.8e-9, 2));
  const zBulk = (f) => Math.sqrt(0.25 * 0.25 + Math.pow(1 / (2 * Math.PI * f * C2) - 2 * Math.PI * f * 3e-9, 2));
  const magBulk = (f) => 20 * Math.log10(zBulk(f));
  const cursorF = Math.pow(10, lerp(3, 8, 0.5 + 0.5 * Math.sin(t * 0.32)));
  X.bodePlot(ctx, 934, 268, 556, 330, {
    fMin, fMax, gainMax: 60, gainMin: -40, magFn: magBulk, color: a, cursorF: null, lw: 2.6, name: '10 µF bulk',
  });
  // seramik eğrisini aynı eksene çiz
  const gx = 934, gy = 268, gw = 556, gh = 330;
  const lx = (f) => gx + ((Math.log10(f) - Math.log10(fMin)) / 5) * gw;
  const gyv = (db) => gy + gh - ((clamp(db, -40, 60) + 40) / 100) * gh;
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  ctx.strokeStyle = X.COL.i; ctx.lineWidth = 3.2; ctx.shadowColor = X.COL.i; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const f = Math.pow(10, 3 + (i / 240) * 5);
    const x = lx(f), y = gyv(20 * Math.log10(zCer(f)));
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.restore();
  // kesişim / rezonans noktaları
  glowDot(ctx, lx(cursorF), gyv(20 * Math.log10(zCer(cursorF))), 4.5, X.COL.i, 12, 1);
  glowDot(ctx, lx(cursorF), gyv(20 * Math.log10(zBulk(cursorF))), 4.5, a, 12, 1);
  D.line(ctx, lx(cursorF), gy, lx(cursorF), gy + gh, { color: 'rgba(255,255,255,0.24)', lw: 1.1 });
  text(ctx, 'f = ' + X.fmtHz(cursorF), gx + gw, 250, { size: 11, family: 'mono', weight: 600, color: X.COL.dim, align: 'right' });
  X.readoutBox(ctx, 890, 626, 200, 80, 'SERAMİK (100 nF)', '10 MHz: 0,159 Ω', { accent: X.COL.i });
  X.readoutBox(ctx, 1102, 626, 200, 80, 'BULK (10 µF)', '100 kHz: 0,159 Ω', { accent: a });
  X.readoutBox(ctx, 1314, 626, 180, 80, 'PARALEL', 'geniş bant', { accent: X.COL.good });
  text(ctx, 'Küçük C yüksek frekansı, büyük C alçak frekansı süzer; ikisi birlikte geniş bant verir.', 890, 736, { size: 11, weight: 500, color: 'rgba(212,226,244,0.62)' });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('PCB Tasarımı ve Termal Yönetim', 'Her milimetre iz ≈ 1 nH; geniş bakır + termal via dizisi ısıyı ve endüktansı yönetir.');

  // Sol: foto + PCB izleri
  panel(ctx, 80, 186, 740, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'PCB — BAKIR, VIA VE DÖNÜŞ YOLU', b);
  photoCard(ctx, 'img/history/pcb.webp', 104, 212, 330, 190, {
    t, accent: b, badge: 'GERÇEK BİR PCB', caption: 'Foto: Wikimedia Commons · Cjp24 · CC BY-SA 3.0', alignY: 0.45, kenBurns: 0.05, r: 14,
  });
  const facts = [
    ['~1 nH / mm', 'iz endüktansı'],
    ['~1 nH', 'tipik via endüktansı'],
    ['Geniş iz', 'yüksek akım + az ısı'],
    ['Toprak düzlemi', 'kesintisiz dönüş yolu'],
  ];
  facts.forEach(([l, v], i) => {
    const yy = 232 + i * 44;
    text(ctx, l, 456, yy, { size: 13, family: 'mono', weight: 600, color: b });
    text(ctx, v, 456, yy + 20, { size: 11.5, weight: 500, color: 'rgba(212,226,244,0.64)' });
  });
  // çizilmiş PCB alanı
  roundRect(ctx, 108, 430, 684, 288, 16); ctx.fillStyle = '#082018'; ctx.fill(); ctx.strokeStyle = 'rgba(120,220,160,0.3)'; ctx.lineWidth = 1.6; ctx.stroke();
  X.pcbTraces(ctx, 122, 444, 656, 260, t, { color: '#7ee0a8', alpha: 0.8, count: 6 });
  // çip ve pad'ler
  X.chip(ctx, 300, 500, 120, 66, { label: 'U1', sub: null, pins: 6, accent: b, glow: 0.4 + 0.4 * Math.sin(t * 2.4), color: '#bfe9d0' });
  X.chip(ctx, 580, 640, 110, 60, { label: 'U2', sub: null, pins: 6, accent: a, glow: 0.4 + 0.4 * Math.sin(t * 2.4 + 1.5), color: '#bfe9d0' });
  // via'lar
  [[420, 500], [470, 560], [520, 610], [680, 500], [220, 660], [360, 650]].forEach(([vx, vy]) => {
    circle(ctx, vx, vy, 8, { fill: '#0a1a14', stroke: '#d6b56a', lw: 2.2 });
    circle(ctx, vx, vy, 3, { fill: '#0a1a14' });
  });
  text(ctx, 'via', 446, 492, { size: 10, family: 'mono', color: '#d6b56a' });
  text(ctx, 'toprak düzlemi (yeşil alan)', 126, 706, { size: 10.5, family: 'mono', color: 'rgba(160,230,190,0.7)' });
  text(ctx, 'güç izi', 620, 690, { size: 10.5, family: 'mono', color: withAlpha(a, 0.8) });

  // Sağ: termal + Kelvin
  panel(ctx, 864, 186, 656, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 186, 'TERMAL VIA DİZİSİ VE KELVIN ÖLÇÜMÜ', a);
  // termal kesit: MOSFET gövdesi üstte, pad + via'lar altta
  const tx = 1192, ty = 320;
  roundRect(ctx, tx - 88, ty - 64, 176, 52, 10); ctx.fillStyle = '#16233a'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'MOSFET', tx, ty - 34, { size: 12, family: 'mono', weight: 700, color: '#eef4fd', align: 'center', verticalAlign: 'middle' });
  // bakır pad ve toprak düzlemi
  roundRect(ctx, tx - 130, ty, 260, 14, 5); ctx.fillStyle = '#b8793e'; ctx.fill();
  roundRect(ctx, tx - 170, ty + 62, 340, 16, 5); ctx.fillStyle = '#7a5326'; ctx.fill();
  // via dizisi
  for (let i = 0; i < 7; i++) {
    const vx = tx - 96 + i * 32;
    roundRect(ctx, vx - 5, ty + 10, 10, 56, 4); ctx.fillStyle = '#d6b56a'; ctx.fill();
    roundRect(ctx, vx - 2, ty + 16, 4, 44, 2); ctx.fillStyle = '#3a2a12'; ctx.fill();
  }
  // ısı akışı
  for (let i = 0; i < 12; i++) {
    const ph = mod(t * 0.55 + i / 12, 1);
    const hx = tx - 80 + (i % 6) * 32 + Math.sin(t * 2 + i) * 2;
    const hy = lerp(ty - 10, ty + 94, ph);
    glowDot(ctx, hx, hy, 2.8, i % 2 ? a : X.COL.hot, 10, (1 - ph) * 0.75);
  }
  text(ctx, 'termal via dizisi: ısıyı alt bakır düzleme taşır', tx, ty + 108, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  // Kelvin şeması
  roundRect(ctx, 890, 466, 604, 280, 16); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'KELVIN BAĞLANTISI — AKIM ÖLÇÜMÜ', 912, 494, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1 });
  // shunt pad
  roundRect(ctx, 1090, 571, 180, 18, 5); ctx.fillStyle = '#b8793e'; ctx.fill();
  // güç yolu kalın
  wf(ctx, [[940, 580], [1090, 580]], { color: X.COL.wire, lw: 5 });
  wf(ctx, [[1270, 580], [1360, 580], [1360, 650]], { color: X.COL.wire, lw: 5 });
  X.nodeDot(ctx, 1360, 650, { r: 6 });
  text(ctx, '1 A', 1015, 562, { size: 12, family: 'mono', weight: 600, color: X.COL.i, align: 'center' });
  flow(ctx, [[940, 580], [1090, 580]], t, { count: 4, speed: 110, color: X.COL.i, size: 3.8 });
  // ince duyum yolları (pad iç kenarlarından)
  wf(ctx, [[1105, 571], [1105, 552], [1040, 552], [1040, 632], [1170, 632]], { color: withAlpha(b, 0.9), lw: 2 });
  wf(ctx, [[1255, 589], [1255, 606]], { color: withAlpha(b, 0.9), lw: 2 });
  roundRect(ctx, 1170, 606, 150, 46, 10); ctx.fillStyle = 'rgba(9,15,27,0.96)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'ADC', 1245, 635, { size: 15, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'Rshunt = 10 mΩ  →  10 mV', 912, 690, { size: 12, family: 'mono', weight: 600, color: b });
  text(ctx, 'Güç yolu ve duyum yolu ayrı: pad üzerindeki IR düşüşü ölçüme karışmaz.', 912, 714, { size: 11.5, weight: 500, color: 'rgba(212,226,244,0.68)' });
  text(ctx, 'Isı: 2 W kayıp, θJA 50 → 25 °C/W ile ΔT 100 → 50 °C.', 912, 736, { size: 11, family: 'mono', color: 'rgba(212,226,244,0.58)' });
}

// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Ölçmek ve Hata Avlamak', '10× prob: 10 MΩ ∥ ~12 pF; 100 MHz osiloskop → en kısa kenar 3,5 ns. Önce güç, sonra sinyal.');

  // Sol: prob + osiloskop
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'ÖLÇÜM EKİPMANI — PROB YÜKLEMESİ', X.COL.i);
  // devre kartı test noktası
  roundRect(ctx, 112, 270, 230, 150, 14); ctx.fillStyle = '#082018'; ctx.fill(); ctx.strokeStyle = 'rgba(120,220,160,0.3)'; ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'DUT (test edilen devre)', 132, 298, { size: 10.5, family: 'mono', weight: 600, color: '#9fe6bd' });
  roundRect(ctx, 144, 330, 80, 46, 6); ctx.fillStyle = '#16233a'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'U1', 184, 358, { size: 12, family: 'mono', weight: 700, color: '#eef4fd', align: 'center' });
  circle(ctx, 290, 352, 10, { fill: '#ffd166', stroke: '#7a5a12', lw: 1.5 });
  glowDot(ctx, 290, 352, 6, b, 12, 0.6 + 0.4 * Math.sin(t * 3));
  text(ctx, 'TP1', 290, 384, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });
  // prob çizimi
  const probX = 400, probY = 352;
  roundRect(ctx, 318, 340, 120, 24, 8); ctx.fillStyle = '#1b2a42'; ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.i, 0.6); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(318, 352); ctx.lineTo(298, 352); ctx.strokeStyle = '#dbe7fb'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke();
  roundRect(ctx, 438, 332, 180, 40, 12); ctx.fillStyle = '#0f1a2b'; ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.i, 0.45); ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, '10× PROB', 528, 357, { size: 14, family: 'mono', weight: 700, color: X.COL.i, align: 'center' });
  text(ctx, '10 MΩ ∥ 12 pF', 460, 404, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  text(ctx, '1×: ~100 pF · daha düşük bant', 460, 428, { size: 10.5, family: 'mono', color: X.COL.dim });
  // kablo → osiloskop
  wf(ctx, [[618, 352], [664, 352], [664, 300]], { color: withAlpha(X.COL.i, 0.8), lw: 3 });
  // osiloskop ekranı
  const sx = 112, sy = 470, sw = 656, sh = 240;
  X.scope(ctx, sx, sy, sw, sh, {
    title: 'TP1 — 10 MHz KARE DALGA · BW 100 MHz', accent: X.COL.i, t,
    traces: [
      { fn: (u) => { const ph = mod(u * 5 - t * 0.9, 1); return Math.tanh(Math.sin(TAU * ph) * 6); }, color: X.COL.i, lw: 2.6, amp: 56, glow: 10 },
      { fn: (u) => Math.tanh(Math.sin(TAU * (u * 5 - t * 0.9)) * 1.2), color: withAlpha(a, 0.55), lw: 1.8, amp: 34, glow: 5, dash: [5, 5] },
    ],
    readouts: [{ l: 'kenar süresi', v: '3,5 ns (teorik min)', color: b }, { l: 'BW', v: '0,35 / tr', color: X.COL.dim }],
  });
  text(ctx, 'tr(min) = 0,35 / BW = 0,35 / 100 MHz = 3,5 ns', 128, 466 - 2, { size: 0, color: 'transparent' });
  X.readoutBox(ctx, 470, 244, 306, 64, 'BANT GENİŞLİĞİ → KENAR SÜRESİ', '100 MHz · 3,5 ns', { accent: a });

  // Sağ: hata avı akışı
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 824, 186, 'HATA AVI — SİSTEMATİK SIRA', a);
  const steps = [
    ['1', 'Güç rayları', 'DC voltajları doğru mu? Kısa devre var mı?'],
    ['2', 'Önyargı', 'Q noktası beklenen yerde mi? Isınan parça var mı?'],
    ['3', 'Sinyal', 'Sinyal enjeksiyonu + osiloskopla kademe kademe izle'],
    ['4', 'Yük', 'Akım, ısı, dalgalanma: yük altında test et'],
  ];
  const active = Math.floor(mod(t * 0.45, 4));
  steps.forEach(([n, h, d], i) => {
    const yy = 246 + i * 78;
    const on = i === active;
    roundRect(ctx, 850, yy, 640, 64, 14); ctx.fillStyle = on ? withAlpha(a, 0.1) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(a, 0.4) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = on ? 1.6 : 1.1; ctx.stroke();
    circle(ctx, 882, yy + 32, 16, { fill: on ? a : 'rgba(255,255,255,0.07)' });
    text(ctx, n, 882, yy + 33, { size: 14, family: 'mono', weight: 700, color: on ? '#0a101c' : '#cfe0f7', align: 'center', baseline: 'middle' });
    text(ctx, h, 912, yy + 26, { size: 14.5, family: 'display', weight: 600, color: '#f5f8fd' });
    text(ctx, d, 912, yy + 47, { size: 11.5, weight: 500, color: 'rgba(212,226,244,0.66)' });
  });
  // belirti → neden
  const syms = [
    ['Isınan parça', 'kısa devre / ters polarite', X.COL.hot],
    ['Soğuk bölge', 'kopuk lehim / açık yol', X.COL.i],
    ['50 Hz hum', 'toprak döngüsü', b],
    ['HF osilasyon', 'decoupling / uzun dönüş', a],
  ];
  syms.forEach(([s, c, col], i) => {
    const x = 850 + (i % 2) * 324, y = 566 + Math.floor(i / 2) * 46;
    roundRect(ctx, x, y, 314, 38, 10); ctx.fillStyle = withAlpha(col, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.2); ctx.lineWidth = 1.1; ctx.stroke();
    text(ctx, s, x + 12, y + 24, { size: 11.5, family: 'mono', weight: 700, color: col });
    text(ctx, '→ ' + c, x + 302, y + 24, { size: 10.5, family: 'mono', color: 'rgba(226,238,255,0.8)', align: 'right' });
  });
  // final banner
  const pulse = 0.6 + 0.4 * Math.sin(t * 1.8);
  roundRect(ctx, 850, 670, 640, 66, 14); ctx.fillStyle = withAlpha(X.COL.good, 0.07 + 0.04 * pulse); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.good, 0.3 + 0.2 * pulse); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'Artık kendi devrenizi kurmaya hazırsınız.', 1170, 698, { size: 19, family: 'display', weight: 600, color: '#f2fbf6', align: 'center' });
  text(ctx, 'Ölç → anla → düzelt → tekrar ölç.', 1170, 722, { size: 11.5, family: 'mono', color: 'rgba(190,240,214,0.75)', align: 'center' });
}

export function renderCh12(E) {
  const fns = [scene1, scene2, scene3, scene4, scene5];
  (fns[E.sceneIndex] || scene1)(E);
}
