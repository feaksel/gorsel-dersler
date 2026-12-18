// Bölüm 09 — Paketlerin Yükselişi (6 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', AM = '#fbbf24', GR = '#6ee7a8', VI = '#a78bfa', RED = '#ff7a6b', PK = '#ff6ac1', SK = '#7dd3fc';

function pathPoint(pts, s) {
  // pts: [[x,y],...] düz çoklu çizgi; s∈[0,1]
  let total = 0; const segs = [];
  for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segs.push(d); total += d; }
  let target = clamp(s, 0, 1) * total;
  for (let i = 0; i < segs.length; i++) {
    if (target <= segs[i] || i === segs.length - 1) { const f = clamp(target / Math.max(1e-6, segs[i]), 0, 1); return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; }
    target -= segs[i];
  }
  return pts[pts.length - 1];
}
function nodeBox(ctx, x, y, w, h, title, sub, col, active = 0) {
  D.panel(ctx, x, y, w, h, { fill: D.mix('#081019', col, 0.08 + 0.08 * active), stroke: withAlpha(col, 0.32 + 0.4 * active), r: 13, shadow: active > 0.5 });
  D.text(ctx, title, x + w / 2, y + 26, { size: 13, family: 'mono', weight: 600, color: col, align: 'center' });
  if (sub) D.text(ctx, sub, x + w / 2, y + 46, { size: 10.6, family: 'mono', color: 'rgba(212,227,246,0.6)', align: 'center' });
}

// ---------- Sahne 1: Devre mi, Paket mi? ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Devre mi, Paket mi?', 'Telefon hattı çağrı boyunca özel bir yol ayırır. İnternet ise veriyi paketlere bölüp aynı yolları herkesle paylaşır.');
  // Sol: devre anahtarlama
  const L = { x: 44, y: 214, w: 742, h: 376 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DEVRE ANAHTARLAMA — ÇAĞRI BOYUNCA ÖZEL YOL', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: AM, ls: 0.95 });
  const nodesX = [L.x + 86, L.x + 256, L.x + 426, L.x + 596], ny = L.y + 160;
  nodesX.forEach((x, i) => {
    ctx.save(); ctx.strokeStyle = withAlpha(AM, 0.85); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = AM; ctx.shadowBlur = 10;
    if (i < 3) { ctx.beginPath(); ctx.moveTo(x + 26, ny); ctx.lineTo(nodesX[i + 1] - 26, ny); ctx.stroke(); }
    ctx.restore();
    D.circle(ctx, x, ny, 24, { fill: '#0a1322', stroke: AM, lw: 2.4 });
    D.text(ctx, ['A', 'B', 'C', 'D'][i], x, ny + 1, { size: 17, family: 'display', weight: 600, color: '#ffe3b8', align: 'center', baseline: 'middle' });
  });
  D.tag(ctx, (nodesX[0] + nodesX[3]) / 2, ny + 56, 'ayrılmış devre: B ve C bu çağrıya kapalı', { color: '#ffe0b5', bg: 'rgba(28,18,6,0.86)', border: withAlpha(AM, 0.3), size: 11.2, align: 'center', upper: false, ls: 0.15 });
  // konuşma patlamaları ve boşluklar
  for (let i = 0; i < 9; i++) {
    const active = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (k % 3 !== 2)).at(i);
    const xx = nodesX[0] + 34 + i * 50, yy = ny - 56;
    D.roundRect(ctx, xx, yy - 10, 36, 20, 5); ctx.fillStyle = active ? withAlpha(AM, 0.55 + 0.3 * Math.sin(t * 2 + i)) : 'rgba(255,255,255,0.05)'; ctx.fill();
    if (active) D.plot(ctx, (uu) => Math.sin(TAU * 3 * uu - t * 4 + i), { x: xx + 3, y: yy, w: 30, amp: 6, color: '#1a1206', lw: 1.6, samples: 30, alpha: 0.8 });
  }
  D.text(ctx, 'konuşma patlamaları', nodesX[0], ny - 80, { size: 10.5, family: 'mono', color: 'rgba(212,227,246,0.52)' });
  D.text(ctx, 'sessizlikte hat boşa gider', L.x + 22, L.y + L.h - 86, { size: 12.2, family: 'body', color: 'rgba(212,227,246,0.6)' });
  const devUse = 0.28 + 0.08 * Math.sin(t * 0.8);
  D.roundRect(ctx, L.x + 22, L.y + L.h - 54, L.w - 44, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  D.roundRect(ctx, L.x + 22, L.y + L.h - 54, (L.w - 44) * devUse, 14, 7); ctx.fillStyle = AM; ctx.fill();
  D.text(ctx, `hat kullanımı ≈ %${fmt(devUse * 100, 0)}`, L.x + L.w - 22, L.y + L.h - 66, { size: 11.5, family: 'mono', weight: 600, color: AM, align: 'right' });

  // Sağ: paket anahtarlama
  const R = { x: 810, y: 214, w: 746, h: 376 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: withAlpha(GR, 0.24), r: 20 });
  D.text(ctx, 'PAKET ANAHTARLAMA — YOLLAR PAYLAŞILIR, VERİ PARÇALANIR', R.x + 22, R.y + 28, { size: 10.5, family: 'mono', weight: 600, color: GR, ls: 0.9 });
  const rnx = [R.x + 92, R.x + 288, R.x + 484, R.x + 648], rny = R.y + 164;
  rnx.forEach((x, i) => { D.circle(ctx, x, rny, 23, { fill: '#0a1322', stroke: GR, lw: 2.2 }); D.text(ctx, ['A', 'B', 'C', 'D'][i], x, rny + 1, { size: 16, family: 'display', weight: 600, color: '#c9f7de', align: 'center', baseline: 'middle' }); });
  // bağlantılar
  [[0, 1], [1, 2], [2, 3]].forEach(([i, j]) => D.line(ctx, rnx[i] + 23, rny, rnx[j] - 23, rny, { color: 'rgba(255,255,255,0.22)', lw: 2.2 }));
  // çoklu kullanıcı paketleri (hat boyunca akar, B kuyruğunda kısaca birikir)
  const pcols = [CY, AM, PK, GR, VI];
  for (let k = 0; k < 11; k++) {
    const s = mod(t * 0.16 + k / 11, 1);
    const laneY = rny + ((k % 3) - 1) * 7;
    const pt = pathPoint(rnx.map((x) => [x, laneY]), s);
    const col = pcols[k % 5];
    const pAlpha = 0.92 * Math.min(1, s * 9, (1 - s) * 9);
    ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.globalAlpha = pAlpha;
    D.roundRect(ctx, pt[0] - 12, pt[1] - 7, 24, 14, 4); ctx.fill();
    ctx.shadowBlur = 0;
    D.line(ctx, pt[0] - 11, pt[1], pt[0] - 5, pt[1], { color: 'rgba(7,12,22,0.85)', lw: 1.5 });
    ctx.restore();
  }
  // B yönlendiricisinde canlı kuyruk tamponu
  D.panel(ctx, rnx[1] - 40, rny - 62, 80, 32, { fill: 'rgba(8,13,24,0.9)', stroke: withAlpha(CY, 0.34), r: 8 });
  D.text(ctx, 'kuyruk', rnx[1], rny - 49, { size: 9.6, family: 'mono', weight: 600, color: CY, align: 'center' });
  const qCount = 2 + Math.floor(1.5 + 1.4 * Math.sin(t * 2.1));
  for (let qi = 0; qi < 4; qi++) {
    D.roundRect(ctx, rnx[1] - 32 + qi * 16, rny - 42, 13, 8, 2);
    ctx.fillStyle = qi < qCount ? withAlpha(pcols[(qi + Math.floor(t * 2)) % 5], 0.85) : 'rgba(255,255,255,0.08)';
    ctx.fill();
  }
  D.text(ctx, 'Her paket hedef adresiyle yola çıkar; aynı hat farklı kullanıcıların paketlerini sırayla taşır.', R.x + 22, R.y + 84, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.6)' });
  const pkUse = 0.78 + 0.08 * Math.sin(t * 1.1);
  D.text(ctx, 'Aynı anda milyonlarca akış hattı paylaşır; kısa beklemeler kuyruklarda oluşur.', R.x + 22, R.y + R.h - 90, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.6)' });
  D.text(ctx, `hat kullanımı ≈ %${fmt(pkUse * 100, 0)} — istatistiksel çoklama`, R.x + R.w - 22, R.y + R.h - 66, { size: 11.5, family: 'mono', weight: 600, color: GR, align: 'right' });
  D.roundRect(ctx, R.x + 22, R.y + R.h - 54, R.w - 44, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  ctx.save(); ctx.shadowColor = GR; ctx.shadowBlur = 12; D.roundRect(ctx, R.x + 22, R.y + R.h - 54, (R.w - 44) * pkUse, 14, 7); ctx.fillStyle = GR; ctx.fill(); ctx.restore();

  // Alt: tarihçe + ödünleşim
  const cards = [
    ['1960’lar', 'Baran (RAND) & Davies (NPL)', 'Dağıtık paket ağları: tek merkez olmadan, parça parça iletim.', CY],
    ['29 Ekim 1969', 'ARPANET ilk mesaj', 'UCLA → SRI: “LO” harfleri iletilebildi, sistem çöktü. İnternet’in ilk paketi.', b],
    ['1 Ocak 1983', 'TCP/IP “bayrak günü”', 'ARPANET yeni protokol yığınına geçti: farklı ağlar birbirine bağlanabildi.', GR],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 44 + i * 508, y = 608, w = 492, h = 152;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    const hasImg = i === 1;
    if (hasImg) {
      D.photoCard(ctx, 'img/history/arpanet.webp', x + w - 168, y + 12, 156, 128, {
        r: 12, accent: c, stroke: withAlpha(c, 0.35), alignY: 0.45, t, kenBurns: 0.035, badge: 'ARPANET 1977', shadow: false,
      });
    }
    const tw = hasImg ? w - 196 : w - 44;
    D.text(ctx, k, x + 22, y + 28, { size: 10.8, family: 'mono', weight: 600, color: c, ls: 0.9 });
    D.text(ctx, v, x + 22, y + 58, { size: hasImg ? 18.5 : 21, family: 'display', weight: 600, color: '#f4f8fd', ls: -0.2, maxWidth: tw });
    D.paragraph(ctx, s, x + 22, y + 86, tw, { size: 12.2, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.46, maxLines: 3 });
  });
}

// ---------- Sahne 2: Katmanlar & Encapsulation ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Katmanlar & Encapsulation', 'Her katman üsttekinin verisini kendi başlığıyla sarar. Alıcıda zarflar dıştan içe sırayla açılır.');
  const GR = '#6ee7a8', VI = '#a78bfa';
  const layers = [
    { n: 'UYGULAMA', s: 'HTTP · DNS · fotoğraf', c: VI, d: 'Veri ve anlam: fotoğraf, istek, mesaj.', u0: 0.0, u1: 0.17 },
    { n: 'TAŞIMA', s: 'TCP / UDP / QUIC', c: CY, d: 'Portlar, sıra numarası, güvenilirlik. Segment.', u0: 0.17, u1: 0.35 },
    { n: 'AĞ', s: 'IP · yönlendirme', c: AM, d: 'Kaynak/hedef IP, TTL. Paket.', u0: 0.35, u1: 0.53 },
    { n: 'VERİ BAĞLANTISI', s: 'Ethernet · Wi-Fi · MAC', c: GR, d: 'MAC adresleri, EtherType, FCS. Çerçeve.', u0: 0.53, u1: 0.71 },
    { n: 'FİZİKSEL', s: 'bakır · fiber · radyo', c: '#ff8a5c', d: 'Bitler ve elektromanyetik işaretler.', u0: 0.71, u1: 1.01 },
  ];
  const cur = layers.findIndex((l) => u >= l.u0 && u < l.u1);
  const active = cur < 0 ? 4 : cur;
  // Sol: katman yığını
  const L = { x: 44, y: 214, w: 446, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TCP/IP KATMANLARI — OSI 7’NİN ÖZÜ', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  layers.forEach((l, i) => {
    const y = L.y + 52 + i * 84, on = i === active;
    D.panel(ctx, L.x + 22, y, L.w - 44, 72, { fill: on ? D.mix('#081019', l.c, 0.15) : 'rgba(8,13,24,0.6)', stroke: on ? withAlpha(l.c, 0.62) : 'rgba(255,255,255,0.075)', r: 14, shadow: on });
    D.roundRect(ctx, L.x + 36, y + 15, 5, 42, 2.5); ctx.fillStyle = l.c; ctx.fill();
    D.text(ctx, `L${5 - i} · ${l.n}`, L.x + 54, y + 29, { size: 15, family: 'display', weight: 600, color: on ? '#f6f9fd' : 'rgba(226,238,252,0.74)' });
    D.text(ctx, l.s, L.x + 54, y + 51, { size: 11.2, family: 'mono', color: withAlpha(l.c, on ? 0.95 : 0.6) });
    if (on) D.tag(ctx, L.x + L.w - 34, y + 25, 'AKTİF', { color: '#06110c', bg: l.c, size: 9.5, align: 'right', weight: 700, upper: true, ls: 0.6 });
  });
  D.paragraph(ctx, 'OSI: Fiziksel, Veri Bağlantısı, Ağ, Taşıma, Oturum, Sunum, Uygulama. TCP/IP’de üst üç katman uygulamada birleşir.', L.x + 22, L.y + L.h - 40, L.w - 44, { size: 10.6, color: 'rgba(212,227,246,0.54)', lh: 1.4, maxLines: 2 });

  // Sağ: kapsülleme animasyonu
  const R = { x: 510, y: 214, w: 1046, h: 546 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ENCAPSULATION — VERİYE BAŞLIK EKLEMEK', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  // aşama göstergesi
  layers.forEach((l, i) => {
    const x = R.x + 22 + i * 200, on = i === active, done = i < active;
    D.roundRect(ctx, x, R.y + 48, 186, 5, 2.5); ctx.fillStyle = on ? l.c : done ? withAlpha(l.c, 0.5) : 'rgba(255,255,255,0.09)'; ctx.fill();
    D.text(ctx, `${i + 1} ${l.n}`, x, R.y + 72, { size: 9.8, family: 'mono', weight: 600, color: on ? l.c : 'rgba(206,222,244,0.42)' });
  });
  // aktif açıklama
  D.text(ctx, layers[active].d, R.x + 22, R.y + 106, { size: 15.5, family: 'display', weight: 600, color: withAlpha(layers[active].c, 0.98) });

  // paketleme animasyonu (gerçek hat sırası: [ETH][IP][TCP][UYGULAMA VERİSİ][FCS])
  const cy = R.y + 224;
  const pTCP = ep(u, 0.18, 0.3), pIP = ep(u, 0.36, 0.48), pEth = ep(u, 0.54, 0.66), pBits = ep(u, 0.72, 0.84);
  const payloadW = 310, tcpW = 148, ipW = 166, ethW = 136, fcsW = 68;
  const totalW = ethW * pEth + ipW * pIP + tcpW * pTCP + payloadW + fcsW * pEth;
  let px = R.x + (R.w - totalW) / 2;
  const by = cy - 60, bh = 120;
  // başlık blokları (sola ön-ek olarak eklenir)
  const hdr = (w, k, col, title, sub) => {
    if (k <= 0.01) return;
    const bw2 = w * k;
    ctx.save(); ctx.globalAlpha *= k;
    const x = px, y = by;
    D.panel(ctx, x + 3, y - 6 * (1 - k), Math.max(8, bw2 - 6), bh, { fill: D.mix('#081019', col, 0.24), stroke: withAlpha(col, 0.75), r: 14, shadow: true });
    if (bw2 > 42) {
      D.text(ctx, title, x + bw2 / 2, y + 44, { size: 12.5, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center', maxWidth: bw2 - 10 });
      D.text(ctx, sub, x + bw2 / 2, y + 66, { size: 10, family: 'mono', color: withAlpha(col, 0.95), align: 'center', maxWidth: bw2 - 10 });
    }
    ctx.restore();
    px += bw2;
  };
  hdr(ethW, pEth, GR, 'ETH', 'MAC · tip');
  hdr(ipW, pIP, AM, 'IP', 'kaynak → hedef');
  hdr(tcpW, pTCP, CY, 'TCP', 'port · sıra · ACK');
  // uygulama verisi
  D.panel(ctx, px + 2, by, payloadW - 4, bh, { fill: D.mix('#081019', VI, 0.2), stroke: withAlpha(VI, 0.7), r: 16, shadow: true });
  D.roundRect(ctx, px + 18, by + 22, 50, 50, 10); ctx.fillStyle = 'rgba(167,139,250,0.35)'; ctx.fill(); ctx.strokeStyle = withAlpha(VI, 0.8); ctx.lineWidth = 2; ctx.stroke();
  // fotoğraf ikonu
  ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.beginPath(); ctx.moveTo(px + 26, by + 62); ctx.lineTo(px + 41, by + 43); ctx.lineTo(px + 52, by + 54); ctx.lineTo(px + 60, by + 48); ctx.lineTo(px + 62, by + 62); ctx.closePath(); ctx.fill();
  D.text(ctx, 'UYGULAMA VERİSİ', px + 82, by + 42, { size: 13.8, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'fotoğraf / HTTP isteği', px + 82, by + 64, { size: 11.2, family: 'mono', color: 'rgba(220,232,250,0.7)' });
  D.text(ctx, 'yük (payload)', px + 82, by + 88, { size: 10.8, family: 'mono', color: withAlpha(VI, 0.85) });
  px += payloadW;
  hdr(fcsW, pEth, '#ff8a5c', 'FCS', 'CRC-32');
  // kapsül etiketi (üstte — aktif en dış birim)
  if (pEth > 0.6) D.tag(ctx, R.x + R.w / 2, by - 24, 'ÇERÇEVE (FRAME): [ETH][IP][TCP][VERİ][FCS]', { color: GR, bg: 'rgba(8,13,24,0.9)', border: withAlpha(GR, 0.35), size: 10.4, align: 'center', upper: false, ls: 0.3 });
  else if (pIP > 0.6) D.tag(ctx, R.x + R.w / 2, by - 24, 'PAKET (PACKET): [IP][TCP][VERİ]', { color: AM, bg: 'rgba(8,13,24,0.9)', border: withAlpha(AM, 0.35), size: 10.4, align: 'center', upper: false, ls: 0.3 });
  else if (pTCP > 0.6) D.tag(ctx, R.x + R.w / 2, by - 24, 'SEGMENT: [TCP][VERİ]', { color: CY, bg: 'rgba(8,13,24,0.9)', border: withAlpha(CY, 0.35), size: 10.4, align: 'center', upper: false, ls: 0.3 });
  // bit akışı
  if (pBits > 0.02) {
    const bx0 = R.x + 36, bw = R.w - 72, byy = cy + 120;
    ctx.save(); ctx.globalAlpha *= pBits;
    D.panel(ctx, bx0, byy - 26, bw, 76, { fill: 'rgba(4,8,15,0.74)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
    D.text(ctx, 'FİZİKSEL KATMAN — HATTA AKAN BİTLER (SOLDAN SAĞA)', bx0 + 16, byy - 8, { size: 10.2, family: 'mono', weight: 600, color: '#ff9d70', ls: 0.8 });
    const cellW = 28;
    for (let i = 0; i < 32; i++) {
      const bit = ['1', '0'][Math.floor(rand(i * 3.7 + Math.floor(t * 3)) * 2)];
      const xx = bx0 + 38 + i * cellW, on = bit === '1';
      D.roundRect(ctx, xx, byy + 6, cellW - 5, 30, 5); ctx.fillStyle = on ? withAlpha('#ff8a5c', 0.52) : 'rgba(255,255,255,0.045)'; ctx.fill();
      D.text(ctx, bit, xx + (cellW - 5) / 2, byy + 22, { size: 14, family: 'mono', weight: 700, color: on ? '#1a0c06' : 'rgba(230,240,252,0.45)', align: 'center', baseline: 'middle' });
    }
    ctx.restore();
  }
  // alıcı tarafı geri açma notu
  D.panel(ctx, R.x + 22, R.y + 426, R.w - 44, 92, { fill: 'rgba(8,13,24,0.66)', stroke: 'rgba(255,255,255,0.075)', r: 14 });
  D.text(ctx, 'ALICI: DIŞTAN İÇE AÇAR', R.x + 42, R.y + 454, { size: 10.8, family: 'mono', weight: 600, color: GR, ls: 0.9 });
  D.text(ctx, 'Fiziksel bitler → çerçeve (FCS doğrula, MAC’e bak) → paket (IP’ye bak, TTL azalt) → segment (sıraya koy, ACK) → uygulama verisi.', R.x + 42, R.y + 480, { size: 13.2, family: 'body', weight: 500, color: 'rgba(224,236,251,0.8)' });
  D.text(ctx, 'Her katman yalnızca karşı taraftaki aynı katmanla konuşur gibi davranır: soyutlama, farklı teknolojileri birbirine bağlar.', R.x + 42, R.y + 502, { size: 12.2, family: 'body', color: 'rgba(208,224,246,0.58)' });
}

// ---------- Sahne 3: Ethernet Frame, MAC, Switch ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ethernet Frame, MAC & Switch', 'Çerçeve iki MAC adresi, tip, yük ve CRC ile çerçevelenir. Switch kaynak MAC’i öğrenir, yalnızca hedef porta iletir.');
  const fields = [
    { l: 'HEDEF MAC', b: '6 B', w: 184, c: CY, s: 'ör. AA:BB:CC:11:22:33' },
    { l: 'KAYNAK MAC', b: '6 B', w: 176, c: AM, s: 'gönderen arayüz' },
    { l: 'TİP', b: '2 B', w: 118, c: VI, s: '0x0800 IPv4' },
    { l: 'YÜK (PAYLOAD)', b: '46–1500 B', w: 496, c: GR, s: 'IP paketi · MTU 1500' },
    { l: 'FCS', b: '4 B', w: 118, c: '#ff8a5c', s: 'CRC-32' },
  ];
  // Üst: çerçeve şeridi
  const P = { x: 44, y: 214, w: 1512, h: 198 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ETHERNET II ÇERÇEVESİ — HAT ÜZERİNDE 1518 BAYTA KADAR', P.x + 22, P.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  D.tag(ctx, P.x + P.w - 22, P.y + 28, 'Preamble 7 B + SFD 1 B + IFG 12 B = hat ek yükü', { color: 'rgba(222,236,252,0.72)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.1)', size: 11, align: 'right', upper: false, ls: 0.15 });
  const totalW = fields.reduce((s, f) => s + f.w, 0), gap = 8, availW = P.w - 52 - gap * (fields.length - 1), sx0 = P.x + 26, scale = availW / totalW;
  let fx = sx0;
  const fy = P.y + 64, fh = 86;
  fields.forEach((f, i) => {
    const w = f.w * scale, k = ep(u, 0.03 + i * 0.04, 0.14 + i * 0.04);
    ctx.save(); ctx.globalAlpha *= k;
    D.panel(ctx, fx, fy, w, fh, { fill: D.mix('#081019', f.c, 0.16), stroke: withAlpha(f.c, 0.6), r: 12 });
    D.text(ctx, f.l, fx + 12, fy + 28, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, f.s, fx + 12, fy + 56, { size: 10.6, family: 'mono', color: 'rgba(222,236,252,0.68)', maxWidth: w - 24 });
    D.text(ctx, f.b, fx + w - 12, fy + 28, { size: 12.5, family: 'mono', weight: 600, color: f.c, align: 'right' });
    ctx.restore();
    fx += w + gap;
  });
  D.text(ctx, 'Çerçeve boyu 64–1518 B (802.1Q etiketiyle 1522 B). CRC-32 bozulmayı yakalar, düzeltmez; bozuk çerçeve sessizce atılır.', P.x + 26, P.y + P.h - 18, { size: 12.2, family: 'body', color: 'rgba(212,227,246,0.6)' });

  // Alt sol: MAC & CRC kontrol
  const L = { x: 44, y: 432, w: 648, h: 328 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'MAC ADRESİ — 48 BİT', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const macBytes = ['AA', 'BB', 'CC', '11', '22', '33'];
  let mx = L.x + 24;
  macBytes.forEach((bt, i) => {
    const w = 60, c = i < 3 ? CY : AM;
    D.panel(ctx, mx, L.y + 46, w, 54, { fill: withAlpha(c, 0.1), stroke: withAlpha(c, 0.4), r: 10 });
    D.text(ctx, bt, mx + w / 2, L.y + 72, { size: 20, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center', baseline: 'middle' });
    D.text(ctx, `${i * 8}–${i * 8 + 7}`, mx + w / 2, L.y + 91, { size: 8.2, family: 'mono', color: 'rgba(206,222,244,0.4)', align: 'center' });
    mx += w + 4;
  });
  D.tag(ctx, L.x + 560, L.y + 68, 'OUI (üretici) — 24 bit', { color: CY, bg: 'rgba(90,215,232,0.08)', border: withAlpha(CY, 0.25), size: 10.6, align: 'center', upper: false, ls: 0.15 });
  D.tag(ctx, L.x + 560, L.y + 96, 'arayüz no — 24 bit', { color: AM, bg: 'rgba(251,191,36,0.08)', border: withAlpha(AM, 0.25), size: 10.6, align: 'center', upper: false, ls: 0.15 });
  D.text(ctx, '48 bit: ilk 24 bit üretici (OUI), kalan 24 bit arayüz numarası. Yayın: FF:FF:FF:FF:FF:FF.', L.x + 24, L.y + 124, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.58)' });
  // CRC kontrol paneli
  D.line(ctx, L.x + 22, L.y + 146, L.x + L.w - 22, L.y + 146, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, 'CRC-32 / FCS — BOZULMA TESPİTİ', L.x + 22, L.y + 174, { size: 10.6, family: 'mono', weight: 600, color: '#ff9d70', ls: 0.95 });
  const ck = ep(u, 0.28, 0.44);
  const frames = [{ l: 'Gelen çerçeve', bits: '10110010 01101100 …', ok: true }, { l: 'Bozuk çerçeve (1 bit ters)', bits: '10110010 01101110 …', ok: false }];
  frames.forEach((fr, i) => {
    const y = L.y + 194 + i * 58;
    D.panel(ctx, L.x + 22, y, L.w - 44, 48, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(fr.ok ? GR : RED, 0.26), r: 11, alpha: 0.5 + 0.5 * ck });
    D.text(ctx, fr.l, L.x + 36, y + 29, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.82)' });
    D.text(ctx, fr.bits, L.x + 244, y + 29, { size: 11.2, family: 'mono', color: fr.ok ? '#c7f7e0' : '#ffb7b0' });
    D.tag(ctx, L.x + L.w - 36, y + 24, fr.ok ? 'CRC ✓ → ilet' : 'CRC ✗ → at', { color: fr.ok ? GR : '#ffb7b0', bg: withAlpha(fr.ok ? GR : RED, 0.1), border: withAlpha(fr.ok ? GR : RED, 0.32), size: 10.6, align: 'right', upper: false, ls: 0.15 });
  });
  D.text(ctx, 'CRC hata tespit eder, düzeltmez. Kayıp/bozuk çerçeveyi üst katman (TCP/QUIC) yeniden ister.', L.x + 22, L.y + L.h - 14, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.56)' });

  // Alt sağ: switch öğrenme & yönlendirme
  const R = { x: 712, y: 432, w: 844, h: 328 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'SWITCH — KAYNAK MAC’İ ÖĞREN, HEDEFE İLET', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const sw = { x: R.x + 264, y: R.y + 120, w: 164, h: 128 };
  D.panel(ctx, sw.x, sw.y, sw.w, sw.h, { fill: D.mix('#081019', a, 0.1), stroke: withAlpha(a, 0.55), r: 16 });
  D.text(ctx, 'SWITCH', sw.x + sw.w / 2, sw.y + 38, { size: 17, family: 'display', weight: 600, color: '#f4f8fd', align: 'center' });
  D.text(ctx, 'her port ayrı çarpışma alanı', sw.x + sw.w / 2, sw.y + 62, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.56)', align: 'center' });
  D.text(ctx, 'tam çift yönlü', sw.x + sw.w / 2, sw.y + 82, { size: 11.4, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'öğren · sakla · ilet', sw.x + sw.w / 2, sw.y + 104, { size: 10.8, family: 'mono', color: 'rgba(212,227,246,0.6)', align: 'center' });
  // host'lar (düzgün dikey sütun — kablolar birbirini kesmez)
  const hosts = [
    { n: 'A', mac: '…:0A', x: R.x + 86, y: R.y + 76, c: CY },
    { n: 'B', mac: '…:0B', x: R.x + 86, y: R.y + 138, c: AM },
    { n: 'C', mac: '…:0C', x: R.x + 86, y: R.y + 200, c: VI },
    { n: 'D', mac: '…:0D', x: R.x + 86, y: R.y + 262, c: GR },
  ];
  hosts.forEach((h, i) => {
    D.panel(ctx, h.x - 38, h.y - 21, 76, 42, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(h.c, 0.55), r: 10 });
    D.text(ctx, h.n, h.x, h.y - 3, { size: 14.5, family: 'display', weight: 600, color: h.c, align: 'center' });
    D.text(ctx, h.mac, h.x, h.y + 13, { size: 8.8, family: 'mono', color: 'rgba(212,227,246,0.6)', align: 'center' });
    const pyPort = sw.y + 22 + i * 28;
    D.line(ctx, h.x + 38, h.y, sw.x, pyPort, { color: withAlpha(h.c, 0.36), lw: 1.8 });
    D.circle(ctx, sw.x, pyPort, 3.2, { fill: h.c });
  });
  // MAC tablosu
  const tx = R.x + 516, ty = R.y + 62, tw2 = R.w - 538;
  D.panel(ctx, tx, ty, tw2, 216, { fill: 'rgba(8,13,24,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  D.text(ctx, 'MAC TABLOSU', tx + 16, ty + 26, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  D.text(ctx, 'MAC', tx + 16, ty + 50, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.46)' });
  D.text(ctx, 'PORT', tx + tw2 - 34, ty + 50, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right' });
  hosts.forEach((h, i) => {
    const learned = u > 0.16 + i * 0.13;
    const yy = ty + 78 + i * 34;
    D.line(ctx, tx + 16, yy + 12, tx + tw2 - 16, yy + 12, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    D.text(ctx, `${h.n} · ${h.mac}`, tx + 16, yy, { size: 11.5, family: 'mono', weight: 600, color: learned ? h.c : 'rgba(255,255,255,0.2)' });
    D.text(ctx, learned ? `P${i + 1}` : '—', tx + tw2 - 34, yy, { size: 12.4, family: 'mono', weight: 600, color: learned ? '#f4f8fd' : 'rgba(255,255,255,0.2)', align: 'right' });
    if (learned) D.circle(ctx, tx + tw2 - 18, yy - 4, 3.5, { fill: GR });
  });
  // akan çerçeveler: kaynak host → port → switch içi → hedef port → hedef host
  for (let k = 0; k < 3; k++) {
    const s = mod(t * 0.34 + k / 3, 1);
    const hi = k % 4, dst = (hi + 2) % 4;
    const p = pathPoint([
      [hosts[hi].x + 38, hosts[hi].y],
      [sw.x, sw.y + 22 + hi * 28],
      [sw.x + sw.w / 2, sw.y + sw.h / 2],
      [sw.x, sw.y + 22 + dst * 28],
      [hosts[dst].x + 38, hosts[dst].y],
    ], s);
    D.glowDot(ctx, p[0], p[1], 4.6, hosts[hi].c, 12, 0.9 * Math.min(1, s * 8, (1 - s) * 8));
  }
  D.text(ctx, 'Bilinmeyen hedef → tüm portlara flood; öğrenilince yalnızca hedef porta iletilir. VLAN (802.1Q) tek altyapıda mantıksal ağlar ayırır.', R.x + 22, R.y + R.h - 14, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.56)' });
}

// ---------- Sahne 4: IP, ARP, DNS, Yönlendirme ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('IP, ARP, DNS ve Yönlendirme', 'IP adresi uçtan uca kalır; her yönlendirici çerçeveyi yeniden yazar. ARP MAC’i, DNS adı, BGP ise ağlar arası yolu bulur.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa';
  // Üst: yolculuk
  const T = { x: 44, y: 214, w: 1512, h: 252 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'UÇTAN UCA YOLCULUK — IP SABİT, L2 ÇERÇEVESİ HER HOP’TA YENİDEN YAZILIR', T.x + 22, T.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const hops = [
    { n: 'Dizüstü', s: '192.168.1.5', c: CY, ip: true }, { n: 'Ev yönlendiricisi', s: '192.168.1.1 (NAT)', c: AM, ip: true },
    { n: 'ISS kenar', s: 'AS64500', c: VI, ip: true }, { n: 'IXP / omurga', s: 'AS3356', c: GR, ip: true }, { n: 'Sunucu', s: '93.184.216.34', c: '#ff8a5c', ip: true },
  ];
  const hw = 190, gap = 90, hx0 = T.x + 46, hy = T.y + 144;
  // paket animasyonu
  const totalTrip = (u * 0.9 + t * 0.05) % 1;
  hops.forEach((h, i) => {
    const x = hx0 + i * (hw + gap);
    const activeHop = Math.min(4, Math.floor(totalTrip * 4.999));
    nodeBox(ctx, x, hy - 36, hw, 86, h.n, h.s, h.c, i === activeHop ? 1 : i < activeHop ? 0.35 : 0);
    if (i < hops.length - 1) {
      D.line(ctx, x + hw, hy + 8, x + hw + gap, hy + 8, { color: 'rgba(255,255,255,0.2)', lw: 2 });
      D.arrow(ctx, x + hw + gap - 22, hy + 8, x + hw + gap - 4, hy + 8, { color: 'rgba(255,255,255,0.34)', lw: 1.8, head: 7 });
    }
  });
  // uçan paket (hop kutularına taşmadan aralık içinde akar)
  const seg = totalTrip * 4, si = Math.min(3, Math.floor(seg)), frac = seg - si;
  const segStart = hx0 + si * (hw + gap) + hw + 10;
  const segEnd = hx0 + (si + 1) * (hw + gap) - 10;
  const px = lerp(segStart, segEnd, frac), py = hy + 8;
  D.panel(ctx, px - 34, py - 14, 68, 28, { fill: D.mix('#081019', AM, 0.28), stroke: AM, r: 8, shadow: true });
  D.text(ctx, 'IP', px, py, { size: 11.2, family: 'mono', weight: 700, color: '#fff3db', align: 'center', baseline: 'middle' });
  D.text(ctx, `TTL ${64 - si}`, px, py + 30, { size: 10, family: 'mono', weight: 600, color: AM, align: 'center' });
  // üst bilgi: TTL & MAC yenileme (eşit dağılmış 3 çip — çakışma yok)
  D.tag(ctx, T.x + 24, T.y + 72, 'kaynak 192.168.1.5 → hedef 93.184.216.34 (hedef IP sabit)', { color: '#d8f3fb', bg: 'rgba(90,215,232,0.08)', border: withAlpha(CY, 0.26), size: 11, upper: false, ls: 0.12 });
  D.tag(ctx, T.x + 770, T.y + 72, 'TTL her yönlendiricide −1', { color: AM, bg: 'rgba(251,191,36,0.08)', border: withAlpha(AM, 0.25), size: 11, upper: false, ls: 0.12, align: 'center' });
  D.tag(ctx, T.x + T.w - 24, T.y + 72, 'MAC başlığı her hop’ta yeniden yazılır', { color: '#c8f7dd', bg: 'rgba(110,231,168,0.08)', border: withAlpha(GR, 0.25), size: 11, upper: false, ls: 0.12, align: 'right' });
  // alt bilgi şeridi: CIDR
  D.text(ctx, 'IPv4: 32 bit (noktalı dörtlü) · IPv6: 128 bit (sekiz hex grup) · CIDR: /24 → 256 adres, /16 → 65 536 adres · yönlendirici en uzun önek eşleşmesini seçer.', T.x + 26, T.y + T.h - 18, { size: 12, family: 'mono', color: 'rgba(212,227,246,0.6)' });

  // Alt 3 panel
  // ARP
  const A = { x: 44, y: 486, w: 492, h: 274 };
  D.panel(ctx, A.x, A.y, A.w, A.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ARP — AYNI AĞDA IP → MAC', A.x + 20, A.y + 28, { size: 10.6, family: 'mono', weight: 600, color: CY, ls: 0.95 });
  D.text(ctx, 'Soru (yayın): “192.168.1.1 kimde?”', A.x + 20, A.y + 62, { size: 12.8, family: 'mono', weight: 600, color: 'rgba(230,241,253,0.86)' });
  D.text(ctx, '→ tüm cihazlar duyar, yalnız hedef yanıtlar', A.x + 20, A.y + 84, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.6)' });
  D.panel(ctx, A.x + 20, A.y + 100, A.w - 40, 54, { fill: 'rgba(90,215,232,0.07)', stroke: withAlpha(CY, 0.26), r: 11 });
  D.text(ctx, 'Yanıt (tek yön): 192.168.1.1 → aa:bb:cc:dd:ee:ff', A.x + 34, A.y + 132, { size: 12, family: 'mono', weight: 600, color: '#dff6fc' });
  D.paragraph(ctx, 'Sonuç ARP önbelleğine yazılır (TTL’li). IPv6’da aynı işi NDP yapar: komşu keşfi ve yönlendirici keşfi.', A.x + 20, A.y + 178, A.w - 40, { size: 11.8, color: 'rgba(212,227,246,0.62)', lh: 1.48, maxLines: 3 });
  D.text(ctx, 'Komşu katmanı: aynı LAN’da çerçeve teslimi MAC ile olur.', A.x + 20, A.y + A.h - 16, { size: 12, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)' });

  // DNS
  const Dp = { x: 554, y: 486, w: 492, h: 274 };
  D.panel(ctx, Dp.x, Dp.y, Dp.w, Dp.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DNS — İNSAN ADI → IP ADRESİ', Dp.x + 20, Dp.y + 28, { size: 10.6, family: 'mono', weight: 600, color: AM, ls: 0.95 });
  const steps = [['Uygulama', 'www.site.com?'], ['Özyinelemeli çözücü', 'önbellek / sorgu'], ['Kök → .com → yetkili', 'NS kayıtları'], ['Yanıt', '93.184.216.34 · TTL']];
  steps.forEach(([l, v], i) => {
    const y = Dp.y + 52 + i * 43;
    D.circle(ctx, Dp.x + 34, y + 11, 12, { fill: withAlpha(AM, 0.14), stroke: withAlpha(AM, 0.5), lw: 1.5 });
    D.text(ctx, `${i + 1}`, Dp.x + 34, y + 12, { size: 10.5, family: 'mono', weight: 600, color: AM, align: 'center', baseline: 'middle' });
    D.text(ctx, l, Dp.x + 56, y + 8, { size: 12.4, font: 'body', family: 'body', weight: 600, color: 'rgba(232,242,253,0.86)' });
    D.text(ctx, v, Dp.x + 56, y + 25, { size: 10.8, family: 'mono', color: 'rgba(212,227,246,0.56)' });
    if (i < 3) D.line(ctx, Dp.x + 34, y + 23, Dp.x + 34, y + 43, { color: withAlpha(AM, 0.3), lw: 1.4 });
  });
  D.text(ctx, 'Hiyerarşik, dağıtık, önbellekli. DNSSEC yanıtları imzalarla doğrular.', Dp.x + 20, Dp.y + Dp.h - 14, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.6)' });

  // BGP
  const B = { x: 1064, y: 486, w: 492, h: 274 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'YÖNLENDİRME — AS İÇİ OSPF, AS’LER ARASI BGP', B.x + 20, B.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  // AS düğümleri
  const asNodes = [['AS 64500', 'ev ISS', B.x + 78, B.y + 124, CY], ['AS 3356', 'transit', B.x + 206, B.y + 166, AM], ['AS 15169', 'hedef içerik', B.x + 350, B.y + 126, GR], ['AS 1299', 'alternatif', B.x + 214, B.y + 78, VI]];
  [[0, 3], [3, 2], [0, 1], [1, 2], [3, 1]].forEach(([i, j]) => D.line(ctx, asNodes[i][2], asNodes[i][3], asNodes[j][2], asNodes[j][3], { color: 'rgba(255,255,255,0.16)', lw: 1.6 }));
  // en iyi yol
  const best = [[asNodes[0], asNodes[3]], [asNodes[3], asNodes[2]]];
  best.forEach(([p1, p2]) => D.line(ctx, p1[2], p1[3], p2[2], p2[3], { color: withAlpha(GR, 0.8), lw: 3.2, dash: [7, 4] }));
  asNodes.forEach(([n, s, x, y, c], idx) => {
    D.circle(ctx, x, y, 24, { fill: D.mix('#081019', c, 0.24), stroke: c, lw: 2.2 });
    D.text(ctx, n.replace('AS ', ''), x, y + 1, { size: 10.6, family: 'mono', weight: 600, color: '#f3f8fd', align: 'center', baseline: 'middle' });
    D.text(ctx, s, x, idx === 3 ? y - 34 : y + 34, { size: 9.8, family: 'mono', color: 'rgba(212,227,246,0.62)', align: 'center' });
  });
  D.paragraph(ctx, 'BGP yol-vektör: AS_PATH + politika + yerel tercih. En kısa değil, en iyi anlaşma yolu seçilir.', B.x + 20, B.y + B.h - 48, B.w - 40, { size: 11.2, color: 'rgba(212,227,246,0.62)', lh: 1.38, maxLines: 2 });
  D.text(ctx, 'İnternet = “ağların ağı”, teknik olduğu kadar ekonomik bir yapı.', B.x + 20, B.y + B.h - 12, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)' });
}

// ---------- Sahne 5: TCP, QUIC, TLS ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('TCP, QUIC ve TLS: Güvenilirlik ve Güven', 'TCP kayıp segmenti yeniden gönderir, sırayı korur. QUIC bağımsız akışlar ve 1 RTT el sıkışmayla beklemeyi azaltır. TLS 1.3 uçtan uca şifreler.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', RED = '#ff7a6b', PK = '#ff6ac1';
  // Sol: TCP zaman çizelgesi + tıkanıklık
  const L = { x: 44, y: 214, w: 744, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TCP — EL SIKIŞMA, GÜVENİLİR AKIŞ, TIKANIKLIK KONTROLÜ', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const cx1 = L.x + 150, cx2 = L.x + 560;
  D.text(ctx, 'İSTEMCİ', cx1, L.y + 62, { size: 11.5, family: 'mono', weight: 600, color: CY, align: 'center' });
  D.text(ctx, 'SUNUCU', cx2, L.y + 62, { size: 11.5, family: 'mono', weight: 600, color: AM, align: 'center' });
  D.line(ctx, cx1, L.y + 78, cx1, L.y + 382, { color: withAlpha(CY, 0.4), lw: 2 }); D.line(ctx, cx2, L.y + 78, cx2, L.y + 382, { color: withAlpha(AM, 0.4), lw: 2 });
  const msgs = [
    { from: 0, y: 96, l: 'SYN  seq=x', c: CY }, { from: 1, y: 122, l: 'SYN-ACK  seq=y, ack=x+1', c: AM }, { from: 0, y: 148, l: 'ACK  ack=y+1', c: CY },
    { from: 0, y: 186, l: 'DATA  seq=1 “Mer” (3 B)', c: CY }, { from: 1, y: 212, l: 'ACK 4  (4 bekleniyor)', c: AM },
    { from: 0, y: 238, l: 'DATA  seq=4 “ha” (kayboldu)', c: RED, lost: true }, { from: 0, y: 272, l: 'DATA  seq=6 “ba” (2 B)', c: CY },
    { from: 1, y: 298, l: 'ACK 4  (yinelenen; 4 bekleniyor)', c: AM }, { from: 0, y: 326, l: 'RETRANSMIT seq=4 “ha”', c: GR }, { from: 1, y: 354, l: 'ACK 8  ✓ sıra tamam', c: AM },
  ];
  msgs.forEach((m) => {
    const dir = m.from === 0 ? 1 : -1;
    const x1 = (m.from === 0 ? cx1 : cx2) + 6 * dir;
    const x2 = (m.from === 0 ? cx2 : cx1) - 6 * dir;
    const yy = L.y + m.y;
    const mx = (cx1 + cx2) / 2, w = D.measureTag(ctx, m.l, { size: 10.4, padX: 9, upper: false, ls: 0.15 }) + 4;
    const endX = m.lost ? mx + w / 2 + 2 : x2;
    D.arrow(ctx, x1, yy, endX, yy, { color: m.c, lw: m.lost ? 2 : 2.2, head: m.lost ? 0 : 8, dash: m.lost ? [6, 6] : null, alpha: m.lost ? 0.85 : 1 });
    D.tag(ctx, mx, yy - 1, m.l, { color: m.c, bg: 'rgba(8,13,24,0.94)', border: withAlpha(m.c, 0.34), size: 10.4, align: 'center', upper: false, ls: 0.15, padX: 9, padY: 5 });
    if (m.lost) { D.circle(ctx, mx + w / 2 + 12, yy - 1, 9, { fill: 'rgba(255,122,107,0.2)', stroke: RED, lw: 1.5 }); D.text(ctx, '✕', mx + w / 2 + 12, yy, { size: 11, family: 'mono', weight: 700, color: RED, align: 'center', baseline: 'middle' }); }
  });
  // alt: kayan pencere & cwnd
  const by = L.y + 404, bw = L.w - 44, bx0 = L.x + 22;
  D.panel(ctx, bx0, by, bw, 122, { fill: 'rgba(8,13,24,0.66)', stroke: 'rgba(255,255,255,0.075)', r: 14 });
  D.text(ctx, 'KAYAN PENCERE & TIKANIKLIK PENCERESİ', bx0 + 16, by + 24, { size: 10.2, family: 'mono', weight: 600, color: CY, ls: 0.7 });
  // window boxes (yeşil: ACK alındı, camgöbeği: aktif pencere, gri: sırada)
  for (let i = 0; i < 16; i++) {
    const x = bx0 + 16 + i * 25, acked = i < 2, win = i >= 2 && i < 9;
    D.roundRect(ctx, x, by + 36, 21, 22, 4);
    ctx.fillStyle = acked ? withAlpha(GR, 0.32) : win ? withAlpha(CY, 0.24) : 'rgba(255,255,255,0.045)'; ctx.fill();
    ctx.strokeStyle = acked ? withAlpha(GR, 0.72) : win ? withAlpha(CY, 0.72) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = (acked || win) ? 1.6 : 1; ctx.stroke();
    if (acked) D.text(ctx, '✓', x + 10.5, by + 48, { size: 10.5, family: 'mono', weight: 700, color: GR, align: 'center', baseline: 'middle' });
  }
  D.brace(ctx, bx0 + 16 + 2 * 25, bx0 + 16 + 9 * 25 - 4, by + 62, { color: CY, depth: 4, lw: 1.4 });
  D.text(ctx, 'ACK ✓', bx0 + 38, by + 84, { size: 9.6, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.text(ctx, 'aktif pencere (rwnd & cwnd)', bx0 + 16 + 5.5 * 25, by + 84, { size: 10, family: 'mono', color: 'rgba(212,227,246,0.62)', align: 'center' });
  // cwnd sawtooth mini (+yukarı: yavaş artış, kayıpta yarıya sert düşüş)
  const gx = bx0 + 444, gy = by + 92, gw = bw - 462, gh = 48;
  D.text(ctx, 'cwnd: AIMD / CUBIC / BBR', gx, by + 24, { size: 10, family: 'mono', weight: 600, color: 'rgba(212,227,246,0.62)', ls: 0.2 });
  D.line(ctx, gx, gy, gx + gw, gy, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  D.plot(ctx, (uu) => { const c = (uu * 4.5) % 1; return 0.35 + 0.62 * c; }, { x: gx, y: gy, w: gw, amp: -gh, color: a, lw: 2.1, samples: 260, glow: 6 });
  D.text(ctx, 'kayıpta yarıya in, sonra yavaşça artır', gx, by + 112, { size: 10, family: 'mono', color: 'rgba(212,227,246,0.52)' });

  // Sağ üst: TLS 1.3 & QUIC
  const RT = { x: 808, y: 214, w: 748, h: 256 };
  D.panel(ctx, RT.x, RT.y, RT.w, RT.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TLS 1.3 & QUIC — DAHA AZ GİDİŞ-DÖNÜŞ, DAHA ÇOK GİZLİLİK', RT.x + 22, RT.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const tls = [
    ['TCP + TLS 1.3', 'TCP el sıkışma (1 RTT) + TLS 1.3 (1 RTT) = 2 RTT', CY, ['SYN', 'SYN-ACK', 'ACK', 'ClientHello + key', 'ServerHello + cert + finished', 'şifreli veri']],
    ['QUIC + TLS 1.3 (HTTP/3)', 'Taşıma + şifreleme tek el sıkışmada: 1 RTT (tekrarda 0-RTT)', GR, ['Initial (ClientHello + key)', 'Handshake (cert + finished)', '1-RTT şifreli veri']],
  ];
  tls.forEach(([n, s, c, steps], ci) => {
    const x = RT.x + 24 + ci * 358, y = RT.y + 50;
    D.panel(ctx, x, y, 340, 172, { fill: withAlpha(c, 0.05), stroke: withAlpha(c, 0.24), r: 14 });
    D.text(ctx, n, x + 16, y + 26, { size: 12.5, family: 'mono', weight: 600, color: c });
    D.text(ctx, s, x + 16, y + 45, { size: 10.6, family: 'mono', color: 'rgba(212,227,246,0.6)', maxWidth: 308 });
    steps.forEach((st, i) => {
      const yy = y + 65 + i * 17;
      D.circle(ctx, x + 24, yy - 4, 3.2, { fill: c });
      D.text(ctx, st, x + 34, yy, { size: 10.6, family: 'mono', color: 'rgba(226,238,252,0.82)' });
    });
  });
  D.tag(ctx, RT.x + 24, RT.y + RT.h - 16, 'TLS 1.3: ECDHE (X25519) · AEAD (AES-GCM / ChaCha20) · sertifika zinciri · ileri gizlilik', { color: '#dff8ea', bg: 'rgba(110,231,168,0.07)', border: withAlpha(GR, 0.25), size: 10.6, upper: false, ls: 0.12, align: 'left' });

  // Sağ alt: HOL blocking
  const RB = { x: 808, y: 488, w: 748, h: 272 };
  D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'NEDEN QUIC? — TCP’DE “BAŞTAKİ ENGEL” (HOL BLOCKING)', RB.x + 22, RB.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const drawLane = (x, y, w, title, sub, blocked, col) => {
    D.panel(ctx, x, y, w, 186, { fill: 'rgba(8,13,24,0.68)', stroke: withAlpha(col, 0.25), r: 14 });
    D.text(ctx, title, x + 16, y + 26, { size: 12.2, family: 'mono', weight: 600, color: col });
    D.text(ctx, sub, x + 16, y + 44, { size: 10.4, family: 'mono', color: 'rgba(212,227,246,0.56)' });
    const cs = [CY, AM, VI, GR];
    for (let s2 = 0; s2 < 4; s2++) {
      const sy = y + 58 + s2 * 27;
      for (let k = 0; k < 6; k++) {
        const xx = x + 16 + k * 54;
        const lost = s2 === 0 && k === 2;
        const stalled = blocked ? (k > 2) : (s2 === 0 && k > 2);
        let cc = cs[s2];
        if (lost) cc = RED;
        D.roundRect(ctx, xx, sy, 48, 20, 5);
        ctx.fillStyle = lost ? 'rgba(255,122,107,0.34)' : stalled ? 'rgba(255,255,255,0.05)' : withAlpha(cc, 0.65); ctx.fill();
        if (lost) { ctx.strokeStyle = RED; ctx.lineWidth = 1.4; ctx.stroke(); D.text(ctx, '✕', xx + 24, sy + 10.5, { size: 11, family: 'mono', weight: 700, color: '#ffb8b0', align: 'center', baseline: 'middle' }); }
        if (stalled) D.hatch(ctx, xx, sy, 48, 20, { color: 'rgba(255,255,255,0.08)', step: 6, lw: 1 });
        if (!stalled && !lost && k === (Math.floor(t * 3 + s2) % 6)) D.glowDot(ctx, xx + 24, sy + 10, 2.4, '#fff', 8, 0.85);
      }
    }
  };
  drawLane(RB.x + 22, RB.y + 44, 340, 'TCP: TEK BAYT AKIŞI', 'segment kaybolunca sonraki tüm akışlar bekler', true, RED);
  drawLane(RB.x + 384, RB.y + 44, 340, 'QUIC: BAĞIMSIZ AKIŞLAR', 'kayıp yalnız kendi akışını etkiler', false, GR);
  // ok
  D.arrow(ctx, RB.x + 366, RB.y + 132, RB.x + 382, RB.y + 132, { color: 'rgba(255,255,255,0.4)', lw: 2, head: 6 });
  D.text(ctx, 'HTTP/3 = HTTP + QUIC (UDP üzerinde, TLS 1.3 gömülü); bağlantı kimliği sayesinde Wi-Fi’dan 5G’ye geçişte oturum kopmaz.', RB.x + 22, RB.y + RB.h - 14, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.6)' });
}

// ---------- Sahne 6: Omurga & Veri Merkezi ----------
function scene6(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("İnternet'in Omurgası & Veri Merkezi", 'Erişim ağından IXP’ye, omurgadan veri merkezine. İçeride sunucular yaprak-omurga ağında 400/800G optiklerle konuşur.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', PK = '#ff6ac1';
  // Sol: internet topolojisi
  const L = { x: 44, y: 214, w: 824, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'İNTERNETİN OMURGASI — AĞLARIN AĞI', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  // topoloji düğümleri
  const G = {
    ev: [L.x + 96, L.y + 104, 'Ev / 5G', 'erişim', CY], isp: [L.x + 210, L.y + 188, 'ISS', 'AS 64500', GR], ixp: [L.x + 376, L.y + 156, 'IXP', 'peering', AM],
    tr: [L.x + 372, L.y + 310, 'Transit', 'AS 3356', VI], cdn: [L.x + 562, L.y + 98, 'CDN kenarı', 'önbellek', PK], org: [L.x + 690, L.y + 252, 'Origin DC', 'içerik', a],
    isp2: [L.x + 204, L.y + 372, 'Diğer ISS', 'AS 9121', '#ff8a5c'], sub: [L.x + 556, L.y + 366, 'Denizaltı', 'fiber · Tbit/s', b],
  };
  const edges = [['ev', 'isp', CY], ['isp', 'ixp', GR], ['ixp', 'tr', AM], ['ixp', 'cdn', PK], ['cdn', 'org', PK], ['tr', 'sub', VI], ['sub', 'org', b], ['isp2', 'ixp', '#ff8a5c'], ['isp', 'tr', GR]];
  edges.forEach(([n1, n2, c]) => {
    const p1 = G[n1], p2 = G[n2];
    D.line(ctx, p1[0], p1[1], p2[0], p2[1], { color: withAlpha(c, 0.3), lw: 2.4 });
    for (let k = 0; k < 2; k++) {
      const s = mod(t * 0.22 + k / 2 + n1.length * 0.11, 1);
      D.glowDot(ctx, lerp(p1[0], p2[0], s), lerp(p1[1], p2[1], s), 3.2, c, 10, 0.85 * Math.min(1, s * 8, (1 - s) * 8));
    }
  });
  Object.values(G).forEach(([x, y, n, s, c]) => {
    D.circle(ctx, x, y, 34, { fill: D.mix('#081019', c, 0.24), stroke: c, lw: 2.4 });
    D.text(ctx, n, x, y - 3, { size: 10.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
    D.text(ctx, s, x, y + 14, { size: 8.9, family: 'mono', color: withAlpha(c, 0.9), align: 'center' });
  });
  // açıklama çipleri
  const notes = [['IXP', 'operatörler trafiği doğrudan değişir'], ['Peering', 'ücretsiz/karşılıklı anlaşma; transit ise satın alınır'], ['CDN', 'içeriği kullanıcıya yakın önbelleğe kopyalar'], ['Omurga', 'DWDM fiber + 400/800G yönlendiriciler']];
  notes.forEach(([k, v], i) => {
    const yy = L.y + 414 + i * 28;
    D.text(ctx, k, L.x + 24, yy + 8, { size: 10.5, family: 'mono', weight: 600, color: [AM, GR, PK, CY][i] });
    D.text(ctx, v, L.x + 100, yy + 8, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.62)' });
  });
  D.text(ctx, 'İstanbul’dan bir istek: ev → ISS → IXP → CDN kenarı; içerik yakındaysa origin’e hiç gitmeden yanıt döner.', L.x + 22, L.y + L.h - 12, { size: 11.3, family: 'mono', color: 'rgba(206,224,244,0.54)' });

  // Sağ: veri merkezi leaf-spine
  const R = { x: 888, y: 214, w: 668, h: 546 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'VERİ MERKEZİ — LEAF-SPINE (CLOS) VE SDN', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  // SDN kontrolcü
  D.panel(ctx, R.x + 190, R.y + 46, 286, 44, { fill: D.mix('#081019', AM, 0.18), stroke: withAlpha(AM, 0.6), r: 12 });
  D.text(ctx, 'SDN KONTROLCÜSÜ (kontrol düzlemi)', R.x + 333, R.y + 73, { size: 11.2, family: 'mono', weight: 600, color: AM, align: 'center' });
  const spineX = [R.x + 160, R.x + 334, R.x + 508], spineY = R.y + 142, leafX = [R.x + 96, R.x + 258, R.x + 420, R.x + 582], leafY = R.y + 250;
  spineX.forEach((sx) => {
    D.line(ctx, R.x + 333, R.y + 90, sx, spineY - 24, { color: withAlpha(AM, 0.3), lw: 1.4, dash: [3, 5] });
    D.panel(ctx, sx - 54, spineY - 24, 108, 48, { fill: D.mix('#081019', AM, 0.2), stroke: withAlpha(AM, 0.62), r: 10 });
    D.text(ctx, 'SPINE', sx, spineY - 3, { size: 10.5, family: 'mono', weight: 600, color: '#fff0d0', align: 'center' });
    D.text(ctx, '400/800G', sx, spineY + 13, { size: 9.4, family: 'mono', color: AM, align: 'center' });
  });
  leafX.forEach((lx2, li) => {
    spineX.forEach((sx, si) => D.line(ctx, sx, spineY + 24, lx2, leafY - 22, { color: 'rgba(255,255,255,0.14)', lw: 1.5 }));
    D.line(ctx, R.x + 333, R.y + 90, lx2, leafY - 24, { color: withAlpha(AM, 0.14), lw: 1.2, dash: [3, 5] });
    D.panel(ctx, lx2 - 46, leafY - 22, 92, 44, { fill: D.mix('#081019', CY, 0.18), stroke: withAlpha(CY, 0.55), r: 10 });
    D.text(ctx, `LEAF ${li + 1}`, lx2, leafY - 3, { size: 10.5, family: 'mono', weight: 600, color: '#e5f8fe', align: 'center' });
    D.text(ctx, 'ToR', lx2, leafY + 12, { size: 9.2, family: 'mono', color: CY, align: 'center' });
    // sunucular
    for (let s2 = 0; s2 < 3; s2++) {
      const sx2 = lx2 - 28 + s2 * 28, sy2 = leafY + 86;
      D.line(ctx, lx2, leafY + 22, sx2, sy2 - 18, { color: withAlpha(CY, 0.34), lw: 1.5 });
      D.roundRect(ctx, sx2 - 10, sy2 - 18, 20, 36, 4); ctx.fillStyle = 'rgba(8,13,24,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(GR, 0.55); ctx.lineWidth = 1.6; ctx.stroke();
      D.circle(ctx, sx2, sy2 - 9, 2.1, { fill: Math.sin(t * 4 + s2 + li) > 0 ? GR : 'rgba(255,255,255,0.2)' });
      D.line(ctx, sx2 - 5, sy2 + 4, sx2 + 5, sy2 + 4, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
    }
  });
  // doğu-batı trafiği: gerçek Clos 2-hop (Leaf A → tek ECMP Spine → Leaf B, Spine-Spine linki yok!)
  for (let k = 0; k < 5; k++) {
    const a1 = leafX[k % 4], a2 = leafX[(k + 2) % 4], spX = spineX[k % 3], col = [CY, GR, PK, AM][k % 4];
    const s = mod(t * 0.42 + k * 0.2, 1);
    let px2, py2;
    if (s < 0.5) { const f = s / 0.5; px2 = lerp(a1, spX, f); py2 = lerp(leafY - 22, spineY + 24, f); }
    else { const f = (s - 0.5) / 0.5; px2 = lerp(spX, a2, f); py2 = lerp(spineY + 24, leafY - 22, f); }
    D.glowDot(ctx, px2, py2, 4, col, 10, 0.9 * Math.min(1, s * 8, (1 - s) * 8));
  }
  D.tag(ctx, R.x + 24, R.y + 392, 'her leaf her spine’a bağlı → 2-hop ECMP çoklu yol', { color: '#dff8ea', bg: 'rgba(8,13,24,0.88)', border: withAlpha(GR, 0.28), size: 10.4, upper: false, ls: 0.1 });
  D.tag(ctx, R.x + R.w - 24, R.y + 392, 'doğu-batı trafiği', { color: '#ffe6ee', bg: 'rgba(8,13,24,0.88)', border: withAlpha(PK, 0.3), size: 10.4, align: 'right', upper: false, ls: 0.1 });
  // alt bilgi
  D.panel(ctx, R.x + 24, R.y + 424, R.w - 48, 106, { fill: 'rgba(8,13,24,0.68)', stroke: 'rgba(255,255,255,0.075)', r: 14 });
  D.text(ctx, 'ÖLÇEK · SDN · NFV', R.x + 40, R.y + 446, { size: 10, family: 'mono', weight: 600, color: AM, ls: 0.9 });
  D.paragraph(ctx, 'raf üstü switch (ToR) → leaf → spine; 51,2 Tbit/s switch ASIC’leri, P4/TCAM ile nanosaniyelerde yönlendirme. SDN kontrol düzlemini ayırır; NFV güvenlik duvarı/NAT/yük dengeleyiciyi yazılımda çalıştırır. Bulut = ölçekli veri merkezi + programlanabilir ağ.', R.x + 40, R.y + 464, R.w - 80, { size: 11.2, weight: 500, color: 'rgba(222,236,252,0.8)', lh: 1.42, maxLines: 3 });
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else if (E.sc === 4) scene5(E);
  else scene6(E);
}
