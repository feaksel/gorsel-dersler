// Bölüm 00 — Bir Tıkın Anatomisi (3 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const between = (u, a, b) => clamp((u - a) / (b - a), 0, 1);

function bez(p0, p1, p2, s) {
  const m = 1 - s;
  return [m * m * p0[0] + 2 * m * s * p1[0] + s * s * p2[0], m * m * p0[1] + 2 * m * s * p1[1] + s * s * p2[1]];
}

// ---------- küçük ikonlar ----------
function drawPhone(ctx, x, y, col, { scale = 1, alpha = 1, tilt = -0.04 } = {}) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(scale, scale);
  D.glowOn(ctx, withAlpha(col, 0.5), 26);
  D.roundRect(ctx, -38, -72, 76, 144, 15); ctx.fillStyle = 'rgba(7,12,22,0.95)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.stroke();
  D.glowOff(ctx);
  const sg = ctx.createLinearGradient(0, -60, 0, 60); sg.addColorStop(0, withAlpha(col, 0.28)); sg.addColorStop(1, withAlpha(col, 0.06));
  D.roundRect(ctx, -31, -58, 62, 114, 8); ctx.fillStyle = sg; ctx.fill();
  D.roundRect(ctx, -10, -66, 20, 4, 2); ctx.fillStyle = withAlpha(col, 0.65); ctx.fill();
  D.line(ctx, -12, 63, 12, 63, { color: withAlpha(col, 0.8), lw: 2.4 });
  ctx.restore();
}
function drawPhoto(ctx, x, y, w, h, { alpha = 1, rot = 0, glow = 0 } = {}) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot);
  if (glow) { ctx.shadowColor = 'rgba(90,215,232,0.6)'; ctx.shadowBlur = glow; }
  D.roundRect(ctx, -w / 2, -h / 2, w, h, w * 0.11); ctx.fillStyle = '#0c1628'; ctx.fill();
  ctx.shadowBlur = 0;
  D.roundRect(ctx, -w / 2 + 3, -h / 2 + 3, w - 6, h - 6, w * 0.09); ctx.save(); ctx.clip();
  const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, '#3a6ea8'); g.addColorStop(0.55, '#f08a5d'); g.addColorStop(1, '#f6b64e'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  // dağlar & güneş
  ctx.fillStyle = 'rgba(16,28,52,0.8)'; ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.lineTo(-w * 0.2, -h * 0.02); ctx.lineTo(0, h * 0.16); ctx.lineTo(w * 0.22, -h * 0.12); ctx.lineTo(w / 2, h / 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,236,190,0.95)'; ctx.beginPath(); ctx.arc(w * 0.18, -h * 0.2, w * 0.11, 0, TAU); ctx.fill();
  ctx.restore();
  D.roundRect(ctx, -w / 2, -h / 2, w, h, w * 0.11); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();
}
function drawTower(ctx, x, y, col, t, alpha = 1) {
  ctx.save(); const baseA = ctx.globalAlpha * alpha; ctx.globalAlpha = baseA; ctx.translate(x, y);
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-20, 52); ctx.lineTo(0, -44); ctx.lineTo(20, 52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, 24); ctx.lineTo(13, 24); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.moveTo(-15, 30); ctx.lineTo(11, 2); ctx.moveTo(15, 30); ctx.lineTo(-11, 2); ctx.stroke();
  D.circle(ctx, 0, -48, 5.5, { fill: col });
  for (let i = 0; i < 3; i++) {
    const pulse = mod(t * 0.62 + i / 3, 1);
    const rr = 18 + pulse * 54;
    ctx.globalAlpha = baseA * (1 - pulse) * 0.62; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, -48, rr, -0.72, 0.72); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -48, rr, Math.PI - 0.72, Math.PI + 0.72); ctx.stroke();
  }
  ctx.restore();
}
function drawDataCenter(ctx, x, y, col, t, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y);
  D.glowOn(ctx, withAlpha(col, 0.45), 24);
  D.roundRect(ctx, -66, -72, 132, 144, 14); ctx.fillStyle = 'rgba(7,12,22,0.95)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke();
  D.glowOff(ctx);
  for (let i = 0; i < 4; i++) {
    const yy = -56 + i * 30;
    D.roundRect(ctx, -52, yy, 104, 22, 5); ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    for (let k = 0; k < 3; k++) {
      const on = Math.sin(t * (3.2 + i * 0.7 + k * 1.3) + i * 2 + k) > 0.1;
      D.circle(ctx, -42 + k * 10, yy + 11, 2.6, { fill: on ? (k === 0 ? col : '#6ee7a8') : 'rgba(255,255,255,0.15)' });
    }
    for (let k = 0; k < 4; k++) D.line(ctx, -8 + k * 13, yy + 7, -8 + k * 13, yy + 15, { color: 'rgba(255,255,255,0.16)', lw: 2.2 });
  }
  ctx.restore();
}

// ===========================================================================
// SAHNE 1 — Yolculuk Başlıyor
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, W } = E;
  E.header('Yolculuk Başlıyor', 'Bir tık: fotoğraf binlerce parçaya bölünür, radyoya biner, fibere atlar ve ekrana döner.');
  const v = '#a78bfa', g = '#6ee7a8';

  const P = [
    { name: 'DOKUN', sub: 'fotoğraf → bitler', x: 148, y: 452 },
    { name: 'RADYO', sub: 'Wi-Fi / 5G · baz istasyonu', x: 520, y: 452 },
    { name: 'FİBER', sub: 'omurga · veri merkezi', x: 990, y: 452 },
    { name: 'EKRAN', sub: 'bitler → fotoğraf', x: 1444, y: 452 },
  ];
  const k1 = ep(u, 0.0, 0.08), k2 = ep(u, 0.12, 0.24), k3 = ep(u, 0.30, 0.44), k4 = ep(u, 0.54, 0.68);

  // Yol: telefon → kule ucu (radyo yayı), kule tabanı → veri merkezi (fiber), veri merkezi → telefon (radyo)
  const p0 = [186, 412], c1 = [342, 272], p1 = [520, 396];
  const f0 = [536, 472], f1 = [748, 578], f2 = [924, 452];
  const q0 = [1054, 404], c3 = [1242, 286], q1 = [1392, 416];

  // Arka plan bağlantı rehber çizgileri (ilk saniyeden itibaren tam mimari okunur)
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 8]);
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(c1[0], c1[1], p1[0], p1[1]); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.quadraticCurveTo(c3[0], c3[1], q1[0], q1[1]); ctx.stroke();
  ctx.restore();

  // Radyo yayları (gönderici telefon anteninden kuleye doğru genişler) + canlı taşıyıcı dalga şeridi
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const pulse = mod(t * 0.7 + i / 3, 1);
    ctx.globalAlpha = (1 - pulse) * (0.28 + 0.32 * k2);
    ctx.strokeStyle = b; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(186, 404, 16 + pulse * 68, -0.95, 0.25);
    ctx.stroke();
  }
  ctx.restore();
  // Sol RF taşıyıcı mini dalga (telefon–kule arasında)
  D.plot(ctx, (uu) => Math.sin(TAU * 7 * uu - t * 6.5) * Math.sin(uu * Math.PI) * (0.55 + 0.45 * Math.sin(TAU * 2 * uu - t * 2)), {
    x: 236, y: 506, w: 214, amp: -20, color: b, lw: 2, samples: 120, alpha: 0.25 + 0.65 * k2, glow: 8,
  });
  D.text(ctx, 'RF taşıyıcı · OFDM / QAM', 343, 542, { size: 10.2, family: 'mono', color: withAlpha(b, 0.35 + 0.5 * k2), align: 'center' });

  // Fiber demeti (orta): üç parlak çok-dalga-boylu eğri + okyanus/omurga etiketi
  const fiberCols = [b, a, v];
  for (let li = 0; li < 3; li++) {
    ctx.save(); ctx.globalAlpha = 0.22 + 0.62 * k3;
    ctx.strokeStyle = fiberCols[li]; ctx.lineWidth = li === 1 ? 3.2 : 2; ctx.lineCap = 'round';
    if (li === 1) { ctx.shadowColor = b; ctx.shadowBlur = 16; }
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const s = i / 50; const q = bez(f0, f1, f2, s);
      const off = (li - 1) * 9 + Math.sin(s * Math.PI) * (li - 1) * 7;
      if (i === 0) ctx.moveTo(q[0], q[1] + off); else ctx.lineTo(q[0], q[1] + off);
    }
    ctx.stroke(); ctx.restore();
  }
  D.text(ctx, 'DWDM ışık darbeleri · 1550 nm', 760, 560, { size: 10.4, family: 'mono', color: withAlpha(v, 0.35 + 0.55 * k3), align: 'center' });

  // Sağ yay + canlı aşağı yön dalgası
  ctx.save(); ctx.strokeStyle = withAlpha(g, 0.14 + 0.42 * k4); ctx.lineWidth = 2.2; ctx.setLineDash([4, 7]);
  ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.quadraticCurveTo(c3[0], c3[1], q1[0], q1[1]); ctx.stroke(); ctx.restore();
  D.plot(ctx, (uu) => Math.sin(TAU * 6 * uu - t * 5.8) * Math.sin(uu * Math.PI), {
    x: 1118, y: 506, w: 214, amp: -18, color: g, lw: 2, samples: 120, alpha: 0.2 + 0.65 * k4, glow: 8,
  });
  D.text(ctx, 'hücresel / Wi-Fi iniş', 1225, 542, { size: 10.2, family: 'mono', color: withAlpha(g, 0.32 + 0.52 * k4), align: 'center' });

  // Paketler — her segmentte yumuşak giriş/çıkış (istasyonlar arası ışınlanma yok!)
  const pktColors = [a, b, v, g];
  const total = 22;
  const segOf = (s) => (s < 0.32 ? 0 : s < 0.68 ? 1 : 2);
  const segLocal = (s) => (s < 0.32 ? s / 0.32 : s < 0.68 ? (s - 0.32) / 0.36 : (s - 0.68) / 0.32);
  const pathAt = (s) => {
    if (s < 0.32) return bez(p0, c1, p1, s / 0.32);
    if (s < 0.68) return bez(f0, f1, f2, (s - 0.32) / 0.36);
    return bez(q0, c3, q1, (s - 0.68) / 0.32);
  };
  for (let i = 0; i < total; i++) {
    const s = mod(t * 0.115 + i / total, 1);
    const seg = segOf(s), loc = segLocal(s);
    const gate = seg === 0 ? Math.max(0.25, k2) : seg === 1 ? Math.max(0.2, k3) : Math.max(0.18, k4);
    const [px, py] = pathAt(s);
    const col = pktColors[i % 4];
    const env = Math.min(1, loc * 7, (1 - loc) * 7);
    for (let k = 1; k <= 3; k++) {
      const s2 = s - k * 0.009;
      if (s2 < 0 || segOf(s2) !== seg) continue;
      const [tx, ty] = pathAt(s2);
      D.circle(ctx, tx, ty, 6.8 - k * 1.4, { fill: col, alpha: gate * env * 0.18 * (1 - k / 4) });
    }
    ctx.save(); ctx.globalAlpha = gate * env; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14;
    ctx.translate(px, py); ctx.rotate(Math.sin(t * 0.9 + i) * 0.28);
    D.roundRect(ctx, -7.5, -7.5, 15, 15, 4); ctx.fill();
    ctx.restore();
  }

  // İstasyonlar
  drawPhone(ctx, P[0].x, P[0].y, a, { scale: 0.94 });
  // Gönderici telefon ekranında fotoğraf en baştan görünür!
  drawPhoto(ctx, P[0].x, P[0].y - 6, 52, 40, { alpha: 0.95, rot: -0.04, glow: 10 });
  // Sürekli hafif dokunma halkaları (başta güçlü, sonra nabız)
  for (let i = 0; i < 3; i++) {
    const rip = mod(t * 0.85 + i / 3, 1);
    const str = u < 0.32 ? 0.55 : 0.22;
    D.circle(ctx, P[0].x + 2, P[0].y + 8, 14 + rip * 66, { stroke: withAlpha(a, (1 - rip) * str), lw: 2 });
  }
  // Telefondan çıkan fotoğraf (uçuş + bitlere parçalanma)
  if (u > 0.04 && u < 0.36) {
    const out = ep(u, 0.04, 0.18);
    const px = lerp(P[0].x + 12, 330, out), py = lerp(P[0].y - 18, 308, out) - Math.sin(out * Math.PI) * 16;
    drawPhoto(ctx, px, py, 114, 84, { alpha: 1 - ep(u, 0.22, 0.34), rot: -0.08 + out * 0.14, glow: 22 });
    D.tag(ctx, px + 8, py - 62, '3 MB ≈ 24 Mbit', { color: '#0a0c12', bg: a, size: 12.5, align: 'center', weight: 700, upper: false, alpha: 1 - ep(u, 0.24, 0.34), family: 'mono' });
  }
  // Uçan bit akışı etiketi (fotoğraf dağılıp kaybolduktan sonra sürekli canlı bit şeridi)
  const bitStr = '1011001011010011';
  const shift = Math.floor(t * 8) % bitStr.length;
  const shownBits = (bitStr + bitStr).slice(shift, shift + 10);
  D.tag(ctx, 328, 286, shownBits, { color: a, bg: 'rgba(8,14,26,0.86)', border: withAlpha(a, 0.32), size: 11, align: 'center', upper: false, ls: 1.6, alpha: ep(u, 0.32, 0.42) });

  drawTower(ctx, P[1].x, P[1].y - 8, b, t, 0.65 + 0.35 * k2);
  drawDataCenter(ctx, P[2].x, P[2].y, v, t, 0.65 + 0.35 * k3);
  drawPhone(ctx, P[3].x, P[3].y, g, { scale: 0.94, tilt: 0.04 });

  // Alıcı telefonda fotoğraf tarama çizgisiyle canlanır (u=0.62'den itibaren)
  const rxProg = ep(u, 0.58, 0.84);
  if (rxProg > 0.01) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(P[3].x - 32, P[3].y - 30, 64, 52 * rxProg);
    ctx.clip();
    drawPhoto(ctx, P[3].x, P[3].y - 6, 56, 42, { alpha: 0.96, rot: 0.04, glow: 16 });
    ctx.restore();
    if (rxProg < 0.98) {
      const scanY = P[3].y - 30 + 52 * rxProg;
      D.line(ctx, P[3].x - 28, scanY, P[3].x + 28, scanY, { color: g, lw: 2.2 });
    } else {
      D.tag(ctx, P[3].x, P[3].y - 94, '✓ ~94 ms · iletildi', { color: '#08120c', bg: g, size: 12, align: 'center', weight: 700, upper: false, alpha: ep(u, 0.8, 0.88) });
    }
  }

  // Adım çipleri (yolun üstünde tek hizada — aktif olan parlar)
  const chips = [
    { l: '01 · DOKUN', x: 148, y: 222, on: k1, c: a },
    { l: '02 · RADYO', x: 520, y: 222, on: k2, c: b },
    { l: '03 · FİBER', x: 755, y: 222, on: k3, c: v },
    { l: '04 · VERİ MERKEZİ', x: 990, y: 222, on: ep(u, 0.42, 0.54), c: v },
    { l: '05 · EKRAN', x: 1444, y: 222, on: k4, c: g },
  ];
  chips.forEach((ch) => {
    D.tag(ctx, ch.x, ch.y, ch.l, {
      color: ch.on > 0.5 ? '#07101a' : withAlpha('#dbe8fb', 0.62),
      bg: ch.on > 0.5 ? ch.c : 'rgba(255,255,255,0.06)',
      border: ch.on > 0.5 ? null : 'rgba(255,255,255,0.14)',
      size: 12.8, align: 'center', upper: true, ls: 0.8, weight: 700, alpha: 0.38 + 0.62 * ch.on,
    });
  });
  // İstasyon adları
  [[P[0].x, 566, 'TELEFON'], [P[1].x, 566, 'BAZ İSTASYONU'], [P[2].x, 566, 'VERİ MERKEZİ'], [P[3].x, 566, 'ALICI TELEFON']].forEach(([x, y, s]) => {
    D.text(ctx, s, x, y, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(210,226,247,0.58)', align: 'center', ls: 1.4 });
  });

  // Alt canlı telemetri kartları — her durakla eşzamanlı açılır (ekran altı asla boş kalmaz!)
  const msNow = Math.round(lerp(0, 94, ep(u, 0.08, 0.82)));
  const info = [
    ['01 · PAKETLEME', '3 MB → ~2 000 paket', 'TCP / QUIC + TLS 1.3', a, ep(u, 0.02, 0.14)],
    ['02 · RADYO HAVA ARAYÜZÜ', 'birkaç ms', 'Wi-Fi / 5G · OFDM + QAM', b, ep(u, 0.16, 0.28)],
    ['03 · FİBER OMURGA', '5 µs / km', 'camda ışık · ~200 000 km/s', v, ep(u, 0.34, 0.46)],
    ['04 · UÇTAN UCA GECİKME', `${msNow} ms`, 'insan göz kırpması ~150 ms', g, ep(u, 0.54, 0.68)],
  ];
  const cardW = 356, gap = 20, sx0 = 60;
  info.forEach(([l, val, sub, col, al], i) => {
    const fx = sx0 + i * (cardW + gap);
    const vis = 0.22 + 0.78 * al;
    D.panel(ctx, fx, 646, cardW, 98, { fill: al > 0.5 ? D.mix('#08101c', col, 0.08) : 'rgba(9,15,27,0.55)', stroke: withAlpha(col, 0.12 + 0.34 * al), r: 16, alpha: vis });
    D.roundRect(ctx, fx + 14, 662, 4, 64, 2); ctx.fillStyle = withAlpha(col, vis); ctx.fill();
    D.text(ctx, l, fx + 28, 674, { size: 10.2, family: 'mono', weight: 600, color: col, ls: 1.0, alpha: vis });
    D.text(ctx, val, fx + 28, 704, { size: 22, family: 'display', weight: 600, color: '#f5f9fe', alpha: vis });
    D.text(ctx, sub, fx + 28, 728, { size: 11.2, family: 'mono', color: 'rgba(208,224,246,0.58)', alpha: vis });
  });
}

// ===========================================================================
// SAHNE 2 — Görünmeyen Katmanlar
// ===========================================================================
const LAYERS = [
  { name: 'FİZİKSEL KATMAN', sub: 'Bakır · Fiber · Radyo dalgası', color: '#f6b64e', terms: ['Bakır çift', 'Fiber', 'Radyo dalgası'],
    desc: 'Bitler burada gerçek fiziksel işarete dönüşür: gerilim, ışık darbesi ya da elektromanyetik dalga. Hızı ve menzili belirleyen fizik buradadır.', mini: 'wave' },
  { name: 'MODÜLASYON (PHY)', sub: 'I/Q · QAM · OFDM · MIMO', color: '#5ad7e8', terms: ['QAM', 'OFDM', 'MIMO'],
    desc: 'Bitler sembollere, semboller taşıyıcı dalganın genliğine, fazına ve frekansına yazılır. Kanal kalitesine göre kademe uyarlanır.', mini: 'qam' },
  { name: 'KODLAMA & HATA KONTROLÜ', sub: 'LDPC · Polar · CRC · FEC', color: '#a78bfa', terms: ['LDPC', 'Polar', 'CRC-32'],
    desc: 'Gürültünün bozduğu bitler ek denetim bitleriyle yakalanır ve düzeltilir; çerçeve bütünlüğü CRC ile sınanır. Güvenilirlik buradan gelir.', mini: 'bits' },
  { name: 'PROTOKOLLER (AĞ & TAŞIMA)', sub: 'IP · TCP / QUIC · TLS', color: '#6ee7a8', terms: ['IP', 'TCP', 'QUIC', 'TLS 1.3'],
    desc: 'Paketler adreslenir, yönlendirilir, sıraya konur; kaybolanlar yeniden gönderilir ve veri uçtan uca şifrelenir. İnternet bu katmanda kurulur.', mini: 'packets' },
  { name: 'UYGULAMA', sub: 'HTTP/3 · Fotoğraf · Video', color: '#f5f8fd', terms: ['HTTP/3', 'Medya', 'API'],
    desc: 'Kullanıcının gördüğü anlam burada yaşar: fotoğraf, mesaj, video, web sayfası. Uygulama, alt katmanların ayrıntılarını bilmek zorunda değildir.', mini: 'photo' },
];

function layerMini(ctx, type, x, y, w, h, col, t) {
  ctx.save();
  D.panel(ctx, x, y, w, h, { fill: 'rgba(4,8,15,0.62)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  ctx.save(); D.roundRect(ctx, x, y, w, h, 12); ctx.clip();
  const cy = y + h / 2;
  if (type === 'wave') {
    const cols = ['#f6b64e', '#5ad7e8', '#a78bfa'];
    cols.forEach((c2, i) => D.plot(ctx, (uu) => Math.sin(TAU * 2.2 * uu * (i + 1) - t * (1.5 + i * 0.4)), { x: x + 12, y: cy + (i - 1) * 10, w: w - 24, amp: 13, color: c2, lw: 2, alpha: i === 0 ? 0.95 : 0.55, samples: 80, glow: i === 0 ? 8 : 0 }));
  } else if (type === 'qam') {
    const cx = x + w / 2, stepY = Math.min(13, h * 0.21), stepX = Math.min(22, w * 0.12);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const px = cx + (i - 1.5) * stepX, py = cy + (j - 1.5) * stepY; D.circle(ctx, px, py, 2.4, { fill: col, alpha: 0.8 }); D.circle(ctx, px + 3.2 * Math.sin(t * 1.7 + i + j * 2), py + 2.4 * Math.cos(t * 1.3 + j), 1.5, { fill: 'rgba(255,255,255,0.6)' }); }
  } else if (type === 'bits') {
    const bits = '101100101'; for (let i = 0; i < 9; i++) { const on = bits[i] === '1'; D.roundRect(ctx, x + 14 + i * ((w - 28) / 9), cy - 10, (w - 28) / 9 - 5, 20, 4); ctx.fillStyle = on ? withAlpha(col, 0.26) : 'rgba(255,255,255,0.05)'; ctx.fill(); D.text(ctx, bits[i], x + 14 + i * ((w - 28) / 9) + ((w - 28) / 9 - 5) / 2, cy + 1, { size: 11.5, family: 'mono', weight: 600, color: on ? col : 'rgba(255,255,255,0.42)', align: 'center', baseline: 'middle' }); }
  } else if (type === 'packets') {
    const cols = ['#6ee7a8', '#5ad7e8', '#f6b64e', '#a78bfa'];
    for (let i = 0; i < 6; i++) { const px = x + 22 + mod(i * 42 + t * 34, w - 44); D.roundRect(ctx, px, cy - 8 + ((i % 3) - 1) * 13, 26, 13, 3); ctx.fillStyle = withAlpha(cols[i % 4], 0.75); ctx.fill(); }
  } else {
    drawPhoto(ctx, x + w / 2, cy, 70, 48, { rot: -0.03, glow: 8 });
  }
  ctx.restore(); ctx.restore();
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Görünmeyen Katmanlar', 'Her katman üsttekine servis verir, alttakinin ayrıntısını saklar. Aşağıdan yukarı: fizikten anlama.');
  const p = ease.inOutCubic(prog(u, 0.03, 0.95));
  const active = clamp(Math.floor(Math.min(4, p * 5 - 0.0001)), 0, 4);
  const frac = clamp(p * 5 - active, 0, 1);
  const yBot = 630, yOf = (i) => yBot - i * 88;
  // Bit kapsülü aktif katmanla tam hizalı şekilde yumuşakça yükselir
  const yBit = active === 0 ? yOf(0) : lerp(yOf(active - 1), yOf(active), ease.outCubic(clamp(frac * 3.8, 0, 1)));
  // Sol dikey ray
  D.line(ctx, 92, 236, 92, 672, { color: 'rgba(255,255,255,0.12)', lw: 2 });
  D.arrow(ctx, 92, 640, 92, 250, { color: 'rgba(255,255,255,0.24)', lw: 1.6, head: 9 });
  ctx.save(); ctx.translate(50, 454); ctx.rotate(-Math.PI / 2);
  D.text(ctx, 'SOYUTLAMA  →  FİZİKTEN ANLAMA', 0, 0, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.42)', align: 'center', ls: 1.8 });
  ctx.restore();
  for (let i = 0; i < 5; i++) {
    const yc = yOf(i), isA = i === active, passed = i < active;
    D.circle(ctx, 92, yc, isA ? 7 : 4, { fill: isA ? LAYERS[i].color : passed ? withAlpha(LAYERS[i].color, 0.55) : 'rgba(255,255,255,0.18)' });
    // Katman levhası
    const xx = 132 + (isA ? 16 : 0), yy = yc - 34, ww = 916, hh = 68;
    const sl = ease.outCubic(frac);
    D.panel(ctx, xx, yy, ww, hh, {
      fill: isA ? D.mix('#0a1220', LAYERS[i].color, 0.15) : 'rgba(9,15,27,0.75)',
      stroke: isA ? withAlpha(LAYERS[i].color, 0.55) : 'rgba(255,255,255,0.085)', r: 18, alpha: isA ? 1 : passed ? 0.82 : 0.58, shadow: isA,
    });
    ctx.save(); ctx.globalAlpha = isA ? 1 : passed ? 0.8 : 0.58;
    if (isA) {
      ctx.save(); ctx.shadowColor = LAYERS[i].color; ctx.shadowBlur = 16; D.roundRect(ctx, xx + 14, yy + 16, 5, hh - 32, 2.5); ctx.fillStyle = LAYERS[i].color; ctx.fill(); ctx.restore();
    } else { D.roundRect(ctx, xx + 14, yy + 16, 4, hh - 32, 2); ctx.fillStyle = withAlpha(LAYERS[i].color, 0.55); ctx.fill(); }
    D.text(ctx, `0${i + 1}`, xx + 34, yc + 2, { size: 19, family: 'display', weight: 600, color: withAlpha(LAYERS[i].color, isA ? 1 : 0.65), baseline: 'middle', ls: -0.5 });
    D.text(ctx, LAYERS[i].name, xx + 84, yc - 6, { size: 23, family: 'display', weight: 600, color: isA ? '#f8fafd' : 'rgba(238,244,253,0.86)', baseline: 'middle', ls: -0.4 });
    D.text(ctx, LAYERS[i].sub, xx + 84, yc + 18, { size: 12.5, family: 'mono', color: withAlpha(LAYERS[i].color, isA ? 0.95 : 0.62) });
    layerMini(ctx, LAYERS[i].mini, xx + ww - 244, yc - 24, 224, 48, LAYERS[i].color, t);
    ctx.restore();
  }
  // Yükselen "bit" kapsülü (ray üzerinde)
  ctx.save();
  ctx.shadowColor = LAYERS[active].color; ctx.shadowBlur = 20;
  D.roundRect(ctx, 74, yBit - 15, 36, 30, 10); ctx.fillStyle = '#0a1120'; ctx.fill(); ctx.strokeStyle = LAYERS[active].color; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
  D.text(ctx, '01', 92, yBit + 1, { size: 11, family: 'mono', weight: 700, color: LAYERS[active].color, align: 'center', baseline: 'middle' });

  // Sağ detay kartı
  const L = LAYERS[active], col = L.color;
  const dx = 1116, dy = 240, dw = 390, dh = 470;
  D.panel(ctx, dx, dy, dw, dh, { fill: 'rgba(7,12,22,0.84)', stroke: withAlpha(col, 0.3), r: 22, shadow: true });
  D.text(ctx, `KATMAN 0${active + 1} / 05`, dx + 26, dy + 36, { size: 11, family: 'mono', weight: 600, color: col, ls: 1.5 });
  // aktif ilerleme noktaları (sağ üst)
  for (let i = 0; i < 5; i++) {
    D.roundRect(ctx, dx + dw - 104 + i * 17, dy + 30, i === active ? 13 : 8, 4, 2);
    ctx.fillStyle = i === active ? col : (i < active ? withAlpha(col, 0.45) : 'rgba(255,255,255,0.16)'); ctx.fill();
  }
  // isim (net okunaklı boyut, sıkışma yok)
  const nm = L.name;
  D.text(ctx, nm, dx + 26, dy + 80, { size: 22.5, family: 'display', weight: 600, color: '#f7f9fd', maxWidth: dw - 52, ls: -0.5 });
  D.text(ctx, L.sub, dx + 26, dy + 108, { size: 13, family: 'mono', color: withAlpha(col, 0.95) });
  D.line(ctx, dx + 26, dy + 128, dx + dw - 26, dy + 128, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.paragraph(ctx, L.desc, dx + 26, dy + 160, dw - 52, { size: 17, weight: 500, color: 'rgba(222,233,247,0.86)', lh: 1.58, maxLines: 6 });
  // terim çipleri (satır taşarsa alt satıra geçer)
  let tx = dx + 26, ty = dy + 322;
  L.terms.forEach((term) => {
    const w = D.measureTag(ctx, term, { size: 12.5, padX: 11, upper: false, ls: 0.3 });
    if (tx + w > dx + dw - 22 && tx > dx + 26) { tx = dx + 26; ty += 28; }
    D.tag(ctx, tx, ty, term, { color: col, bg: withAlpha(col, 0.1), border: withAlpha(col, 0.28), size: 12.5, upper: false, padX: 11, ls: 0.3 });
    tx += w + 8;
  });
  // mini görsel alanı
  layerMini(ctx, L.mini, dx + 26, dy + 356, dw - 52, 62, col, t);
  D.text(ctx, '“Her katman, üstteki için görünmez bir hizmet sunar.”', dx + 26, dy + dh - 20, { size: 11.2, family: 'mono', italic: true, color: 'rgba(208,224,244,0.52)', maxWidth: dw - 52 });
}

// ===========================================================================
// SAHNE 3 — İki Asırlık Zincir (Gerçek Fotoğraflı Sinematik Zaman Tüneli)
// ===========================================================================
const MILE = [
  { y: '1837', t: 'Mors telgrafı', s: 'Elektrikle ilk uzak mesafe', c: '#f6b64e', img: 'img/history/morse-telegraph.webp', ay: 0.45 },
  { y: '1865', t: 'Maxwell denklemleri', s: 'Işığın elektromanyetik doğası', c: '#ffb454', img: 'img/history/maxwell.webp', ay: 0.2 },
  { y: '1876', t: 'Telefon', s: 'Ses, değişken akıma dönüşür', c: '#e9a76b', img: 'img/history/bell-telephone.webp', ay: 0.4 },
  { y: '1887', t: 'Hertz deneyi', s: 'Radyo dalgaları kanıtlanır', c: '#ff6ac1', img: 'img/history/hertz.webp', ay: 0.22 },
  { y: '1901', t: 'Atlantik ötesi radyo', s: 'Marconi: kablosuz kıtalar arası', c: '#ff8a4c', img: 'img/history/marconi-spark.webp', ay: 0.45 },
  { y: '1948', t: 'Shannon teorisi', s: 'Bit, entropi, kanal kapasitesi', c: '#a78bfa', img: 'img/history/shannon.webp', ay: 0.2 },
  { y: '1962', t: 'Telstar uydusu', s: 'İlk canlı uydu rölesi', c: '#62b6ff', img: 'img/history/telstar.webp', ay: 0.42 },
  { y: '1969', t: 'ARPANET', s: 'İlk paket anahtarlamalı ağ', c: '#7dd3fc', img: 'img/history/arpanet.webp', ay: 0.45 },
  { y: '1973', t: 'Ethernet & cep telefonu', s: 'Yerel ağ ve mobilin doğuşu', c: '#7dd3fc', img: 'img/history/dynatac.webp', ay: 0.3 },
  { y: '1988', t: 'TAT-8 fiber', s: 'Atlantik’te ışıkla iletişim', c: '#5fe3ff', img: 'img/history/optical-fiber.webp', ay: 0.45 },
  { y: '1991', t: 'GSM (2G)', s: 'Dijital hücresel çağ ve SMS', c: '#ff8a4c', viz: 'tdma' },
  { y: '1999', t: 'Wi-Fi & 3G', s: 'Kablosuz yerel ve mobil ağ', c: '#62b6ff', viz: 'wifi' },
  { y: '2009', t: '4G LTE', s: 'Tamamen IP OFDMA geniş bant', c: '#ff8a4c', viz: 'ofdma' },
  { y: '2019', t: '5G NR', s: 'mmWave, Massive MIMO, dilimler', c: '#62b6ff', viz: 'mimo' },
  { y: '2026', t: '1,6T Optik & Wi-Fi 7', s: 'Tek fiberde onlarca Tbit/s · 6G yolu', c: '#c4a1ff', viz: 'dwdm' },
];

function drawMileViz(ctx, kind, x, y, w, h, col, t) {
  ctx.save();
  D.roundRect(ctx, x, y, w, h, 10);
  ctx.fillStyle = 'rgba(5,10,20,0.85)'; ctx.fill();
  ctx.save(); D.roundRect(ctx, x, y, w, h, 10); ctx.clip();
  const cx = x + w / 2, cy = y + h / 2;
  if (kind === 'tdma') {
    for (let i = 0; i < 8; i++) {
      const on = i === Math.floor(mod(t * 4, 8));
      D.roundRect(ctx, x + 12 + i * ((w - 24) / 8), cy - 16, (w - 24) / 8 - 4, 32, 4);
      ctx.fillStyle = on ? col : withAlpha(col, 0.2); ctx.fill();
    }
  } else if (kind === 'wifi') {
    for (let i = 0; i < 4; i++) {
      const r = 14 + mod(t * 24 + i * 16, 64);
      ctx.strokeStyle = withAlpha(col, (1 - r / 78) * 0.85); ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(cx, y + h - 14, r, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
    }
    D.glowDot(ctx, cx, y + h - 14, 4.5, col, 12, 1);
  } else if (kind === 'ofdma') {
    const cols = ['#5ad7e8', '#f6b64e', '#a78bfa', '#6ee7a8'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
      const pulse = 0.45 + 0.55 * Math.sin(t * 3.5 + r + c * 0.7);
      D.roundRect(ctx, x + 14 + c * ((w - 28) / 8), y + 12 + r * 16, (w - 28) / 8 - 4, 12, 3);
      ctx.fillStyle = withAlpha(cols[(r + c) % 4], 0.25 + 0.65 * pulse); ctx.fill();
    }
  } else if (kind === 'mimo') {
    for (let k = -2; k <= 2; k++) {
      const ang = k * 0.22 + 0.08 * Math.sin(t * 2 + k);
      ctx.save(); ctx.translate(x + 28, cy); ctx.rotate(ang);
      const gr = ctx.createLinearGradient(0, 0, w - 50, 0);
      gr.addColorStop(0, withAlpha(col, 0.55)); gr.addColorStop(1, withAlpha(col, 0));
      ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(w - 50, -14); ctx.lineTo(w - 50, 14); ctx.lineTo(0, 3); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    D.roundRect(ctx, x + 16, cy - 22, 12, 44, 3); ctx.fillStyle = col; ctx.fill();
  } else {
    const cols = ['#ff7a6b', '#f6b64e', '#6ee7a8', '#5ad7e8', '#a78bfa', '#ff6ac1'];
    for (let i = 0; i < 12; i++) {
      const bh = 22 + 34 * (0.5 + 0.5 * Math.sin(t * 3 + i * 0.8));
      D.roundRect(ctx, x + 14 + i * ((w - 28) / 12), y + h - 10 - bh, (w - 28) / 12 - 3, bh, 3);
      ctx.fillStyle = withAlpha(cols[i % cols.length], 0.82); ctx.fill();
    }
  }
  ctx.restore();
  D.roundRect(ctx, x, y, w, h, 10); ctx.strokeStyle = withAlpha(col, 0.35); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, W } = E;
  E.header('İki Asırlık Zincir', 'Her sıçrama öncekinin üzerine tuğla koydu. Tek soru: bilgiyi en verimli nasıl taşırız?');
  const N = MILE.length, gapX = 278, startX = 260;
  const railY = 478;
  const viewW = W;
  const camStart = startX - 200, camEnd = startX + (N - 1) * gapX - (viewW - 220);
  const pan = ease.inOutSine(prog(u, 0.02, 0.82));
  const cam = lerp(camStart, camEnd, pan);
  const midWorld = cam + viewW * 0.5;

  // Ufuk parıltısı
  const g = ctx.createLinearGradient(0, railY - 170, 0, railY + 170);
  g.addColorStop(0, withAlpha(a, 0)); g.addColorStop(0.5, withAlpha(a, 0.075)); g.addColorStop(1, withAlpha(b, 0));
  ctx.fillStyle = g; ctx.fillRect(60, railY - 170, W - 120, 340);

  // Zaman rayı + akan fotonlar
  const rg = ctx.createLinearGradient(80, 0, W - 80, 0);
  rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(0.08, withAlpha(a, 0.55)); rg.addColorStop(0.5, withAlpha(b, 0.7)); rg.addColorStop(0.92, withAlpha(a, 0.55)); rg.addColorStop(1, 'rgba(255,255,255,0)');
  D.line(ctx, 64, railY, W - 64, railY, { color: rg, lw: 2.2 });
  for (let i = 0; i < 6; i++) {
    const s = mod(t * 0.065 + i / 6, 1);
    const sx = lerp(80, W - 80, s);
    D.glowDot(ctx, sx, railY, 2.8, i % 2 ? a : b, 14, 0.72 * Math.min(1, s * 10, (1 - s) * 10));
  }

  // Kayan fotoğraflı tarihçe kartları
  const fin = ep(u, 0.82, 0.90);
  const bgDim = 1 - fin * 0.65;
  ctx.save(); ctx.globalAlpha = bgDim;
  MILE.forEach((m, i) => {
    const wx = startX + i * gapX;
    const sx = wx - cam;
    if (sx < -260 || sx > W + 260) return;
    const near = 1 - clamp(Math.abs(wx - midWorld) / 360, 0, 1);
    const passed = wx < midWorld + 40;
    const act = clamp(near * 1.4, 0, 1) * (passed ? 1 : 0.6);
    const above = i % 2 === 0;
    // Bağlantı direği
    D.line(ctx, sx, railY, sx, above ? railY - 46 : railY + 46, { color: withAlpha(m.c, passed ? 0.58 : 0.24), lw: 1.8 });
    // Düğüm
    D.circle(ctx, sx, railY, 12 + act * 3.5, { fill: 'rgba(7,12,22,0.96)', stroke: withAlpha(m.c, passed ? 0.9 : 0.35), lw: 2.2 });
    if (passed) D.glowDot(ctx, sx, railY, 4 + act * 1.8, m.c, 18, 0.65 + 0.35 * act);
    else D.circle(ctx, sx, railY, 4, { fill: 'rgba(255,255,255,0.32)' });
    // Yıl etiketi (rayın karşı tarafında — dikey direkle çakışmaz)
    D.text(ctx, m.y, sx, above ? railY + 28 : railY - 19, { size: 12.5, family: 'mono', weight: 700, color: passed ? m.c : 'rgba(208,224,246,0.48)', align: 'center', ls: 0.6 });
    // Fotoğraflı / görselli zengin kart
    const cw = 248, chh = 198;
    const cx = sx - cw / 2, cy = above ? railY - 246 : railY + 48;
    D.panel(ctx, cx, cy, cw, chh, {
      fill: passed ? D.mix('#08101d', m.c, 0.08 + 0.09 * act) : 'rgba(8,13,24,0.72)',
      stroke: passed ? withAlpha(m.c, 0.28 + 0.48 * act) : 'rgba(255,255,255,0.09)', r: 16, alpha: passed ? 1 : 0.68, shadow: act > 0.4,
    });
    // Üst görsel bölmesi (gerçek tarihsel fotoğraf veya canlı mini animasyon)
    if (m.img) {
      D.photoCard(ctx, m.img, cx + 10, cy + 10, cw - 20, 102, {
        r: 10, accent: m.c, stroke: withAlpha(m.c, 0.35), alignY: m.ay ?? 0.35, t: t + i * 1.1,
        kenBurns: 0.045, badge: m.y, shadow: false, alpha: passed ? 0.98 : 0.7,
      });
    } else {
      drawMileViz(ctx, m.viz, cx + 10, cy + 10, cw - 20, 102, m.c, t + i);
      D.tag(ctx, cx + 18, cy + 24, m.y, { color: '#07101a', bg: m.c, size: 9.5, weight: 700, padX: 6, padY: 3, r: 5 });
    }
    D.roundRect(ctx, cx + 12, cy + 122, 3.5, 16, 2); ctx.fillStyle = passed ? m.c : 'rgba(255,255,255,0.28)'; ctx.fill();
    D.text(ctx, m.t, cx + 22, cy + 135, { size: 14.8, family: 'display', weight: 600, color: passed ? '#f6f9fd' : 'rgba(236,244,253,0.78)', maxWidth: cw - 34, ls: -0.2 });
    D.paragraph(ctx, m.s, cx + 12, cy + 158, cw - 24, { size: 11.8, weight: 500, color: passed ? 'rgba(214,229,247,0.76)' : 'rgba(204,220,242,0.52)', lh: 1.42, maxLines: 2 });
    D.text(ctx, `${String(i + 1).padStart(2, '0')}/${N}`, cx + cw - 12, cy + chh - 10, { size: 9.2, family: 'mono', color: withAlpha(m.c, passed ? 0.6 : 0.25), align: 'right' });
  });
  ctx.restore();

  // Kenar yumuşatma
  const fadeL = ctx.createLinearGradient(0, 0, 96, 0); fadeL.addColorStop(0, 'rgba(5,7,13,0.95)'); fadeL.addColorStop(1, 'rgba(5,7,13,0)');
  ctx.fillStyle = fadeL; ctx.fillRect(0, 210, 96, 520);
  const fadeR = ctx.createLinearGradient(W - 96, 0, W, 0); fadeR.addColorStop(0, 'rgba(5,7,13,0)'); fadeR.addColorStop(1, 'rgba(5,7,13,0.95)');
  ctx.fillStyle = fadeR; ctx.fillRect(W - 96, 210, 96, 520);

  // Üst yıl ölçeği + alt ilerleme çubuğu
  D.text(ctx, '1837 · MORS TELGRAFI', 86, 198, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(246,182,78,0.68)' });
  D.text(ctx, '2026 · 64 Tbit/s FİBER & 5G/6G', W - 86, 198, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(143,211,255,0.72)', align: 'right' });
  D.line(ctx, 274, 194, W - 318, 194, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.roundRect(ctx, 86, 756, W - 172, 4, 2); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  ctx.save(); ctx.shadowColor = b; ctx.shadowBlur = 10; const pw = (W - 172) * pan; D.roundRect(ctx, 86, 756, Math.max(4, pw), 4, 2);
  const pg = ctx.createLinearGradient(86, 0, 86 + pw, 0); pg.addColorStop(0, '#f6b64e'); pg.addColorStop(0.5, '#ff8a4c'); pg.addColorStop(1, '#8fd3ff'); ctx.fillStyle = pg; ctx.fill(); ctx.restore();

  // Canlı görsel sentez finali (boş/kararmış ekran yok: 200 yıllık hız patlaması + Bölüm 01 canlı dalga önizlemesi!)
  if (fin > 0.001) {
    ctx.save(); ctx.globalAlpha = fin;
    const fx = 110, fy = 224, fw = 1380, fh = 504;
    D.panel(ctx, fx, fy, fw, fh, { fill: 'rgba(7,12,24,0.92)', stroke: withAlpha(b, 0.36), r: 24, shadow: true });

    // Sol: 200 yıllık logaritmik hız sıçraması (10 bit/s → 64 Tbit/s)
    const gx = fx + 34, gy = fy + 32, gw = 610, gh = 440;
    D.panel(ctx, gx, gy, gw, gh, { fill: 'rgba(4,8,16,0.75)', stroke: 'rgba(255,255,255,0.08)', r: 18 });
    D.text(ctx, 'İKİ ASIRDA 10¹²+ KAT HIZ SIÇRAMASI (LOG ÖLÇEK)', gx + 20, gy + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
    const pts = [
      { yr: 1837, log: 1, lbl: '1837 · Telgraf', v: '~10 bit/s', c: '#f6b64e' },
      { yr: 1962, log: 6, lbl: '1962 · Telstar', v: '~1 Mbit/s', c: '#62b6ff' },
      { yr: 1988, log: 8.45, lbl: '1988 · TAT-8', v: '280 Mbit/s', c: '#5fe3ff' },
      { yr: 2009, log: 9, lbl: '2009 · 4G LTE', v: '1 Gbit/s', c: '#ff8a4c' },
      { yr: 2026, log: 13.8, lbl: '2026 · DWDM', v: '64 Tbit/s', c: '#c4a1ff' },
    ];
    const px0 = gx + 68, px1 = gx + gw - 32, py0 = gy + 66, py1 = gy + gh - 56;
    const xOf = (yr) => px0 + ((yr - 1837) / (2026 - 1837)) * (px1 - px0);
    const yOf = (lg) => py1 - ((lg - 0.5) / 14) * (py1 - py0);
    // Izgara
    [1, 6, 9, 12, 14].forEach((lg, idx) => {
      const yy = yOf(lg);
      D.line(ctx, px0, yy, px1, yy, { color: 'rgba(255,255,255,0.06)', lw: 1 });
      D.text(ctx, ['10 b/s', '1 Mb/s', '1 Gb/s', '1 Tb/s', '100 Tb/s'][idx], px0 - 8, yy, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right', baseline: 'middle' });
    });
    const grow = ep(u, 0.84, 0.96);
    ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 3.2; ctx.shadowColor = b; ctx.shadowBlur = 14;
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const pt = pts[i], prev = i > 0 ? pts[i - 1] : pt;
      const segProg = clamp(grow * (pts.length - 1) - (i - 1), 0, 1);
      if (i === 0) ctx.moveTo(xOf(pt.yr), yOf(pt.log));
      else if (segProg > 0) ctx.lineTo(lerp(xOf(prev.yr), xOf(pt.yr), segProg), lerp(yOf(prev.log), yOf(pt.log), segProg));
    }
    ctx.stroke(); ctx.restore();
    pts.forEach((pt, i) => {
      const show = ep(u, 0.84 + i * 0.02, 0.89 + i * 0.02);
      if (show <= 0.01) return;
      const xx = xOf(pt.yr), yy = yOf(pt.log);
      D.glowDot(ctx, xx, yy, 5.5, pt.c, 14, show);
      const align = i === pts.length - 1 ? 'right' : i === 0 ? 'left' : i === 2 ? 'right' : 'center';
      const dx = i === pts.length - 1 ? -12 : i === 0 ? 10 : i === 2 ? -12 : 0;
      const dy = i === 0 ? -34 : i === 2 ? -30 : i % 2 === 0 ? -26 : 22;
      D.text(ctx, pt.v, xx + dx, yy + dy, { size: 11, family: 'mono', weight: 700, color: pt.c, align, alpha: show });
      D.text(ctx, pt.lbl, xx + dx, yy + dy + 14, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.68)', align, alpha: show });
    });
    D.text(ctx, 'Aynı fizik yasaları, 12+ mertebe daha yüksek kapasite.', gx + 20, gy + gh - 16, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.62)' });

    // Sağ: Ana soru + Bölüm 01 canlı fazör/dalga köprüsü
    const rx = fx + 670, ry = fy + 36, rw = 676;
    D.text(ctx, 'YOLCULUĞUN TEK SORUSU', rx, ry + 22, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.8 });
    D.paragraph(ctx, 'Bilgiyi bozmadan, en hızlı ve en verimli biçimde nasıl taşırız?', rx, ry + 66, rw, { size: 32, weight: 600, family: 'display', color: '#f7f9fd', lh: 1.22, maxLines: 2 });
    D.paragraph(ctx, 'Cevap: elektrik ve manyetizma, Fourier ve Shannon, antenler ve fiberler, hata düzeltme kodları ve internet protokolleri.', rx, ry + 164, rw, { size: 15.5, weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.5, maxLines: 2 });

    // Canlı Bölüm 01 önizleme penceresi (dönen fazör + sinüzoid)
    const bx = rx, by = ry + 236, bw = rw, bh = 152;
    D.panel(ctx, bx, by, bw, bh, { fill: 'rgba(4,9,18,0.8)', stroke: withAlpha(a, 0.3), r: 16 });
    D.text(ctx, 'SIRADAKİ BÖLÜM ÖNİZLEMESİ · 01 SİNYALİN GRAMERİ', bx + 18, by + 24, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
    const pcx = bx + 92, pcy = by + 90, pR = 42, th = t * 2.2;
    D.circle(ctx, pcx, pcy, pR, { stroke: 'rgba(255,255,255,0.22)', lw: 1.5 });
    const tipX = pcx + pR * Math.cos(th), tipY = pcy - pR * Math.sin(th);
    D.line(ctx, pcx, pcy, tipX, tipY, { color: a, lw: 3 });
    D.glowDot(ctx, tipX, tipY, 4.5, '#fff', 12, 1);
    const wx0 = bx + 174, ww = bw - 196;
    D.line(ctx, wx0, pcy, wx0 + ww, pcy, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    D.plot(ctx, (uu) => Math.sin(th - uu * TAU * 2.4), { x: wx0, y: pcy, w: ww, amp: -pR, color: b, lw: 2.8, samples: 180, glow: 12 });
    D.line(ctx, tipX, tipY, wx0, pcy - pR * Math.sin(th), { color: withAlpha(a, 0.48), lw: 1.5, dash: [4, 5] });
    D.glowDot(ctx, wx0, pcy - pR * Math.sin(th), 4.5, b, 12, 1);

    D.tag(ctx, rx, fy + fh - 40, 'YOLCULUK BAŞLIYOR  →  01 · SİNYALİN GRAMERİ', { color: '#07101a', bg: a, size: 12.8, weight: 700, upper: true, ls: 0.9 });
    ctx.restore();
  }
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
