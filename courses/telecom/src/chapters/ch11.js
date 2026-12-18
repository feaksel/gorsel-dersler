// Bölüm 11 — Uçtan Uca (4 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', AM = '#fbbf24', GR = '#4ade80', VI = '#a78bfa', RED = '#fb7185', PK = '#ff6ac1', OR = '#ff8a4c';

// ---------- Sahne 1: Link Bütçesi ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Link Bütçesi: Bir Hattın Anatomisi', 'Vericiden alıcıya gücü dB defterinde izle: EIRP, FSPL, gürültü tabanı, SNR ve Shannon kapasitesi. 3,5 GHz, 500 m, 100 MHz.');
  const pt = 30, gt = 8, gr = 0, eirp = pt + gt, fspl = 32.44 + 20 * Math.log10(0.5) + 20 * Math.log10(3500), prx = eirp - fspl + gr;
  const B = 100, NF = 7, noise = -174 + 10 * Math.log10(B * 1e6) + NF, snr = prx - noise, snrLin = Math.pow(10, snr / 10), cap = B * 1e6 * Math.log2(1 + snrLin);
  // Üst: link sahnesi
  const T = { x: 44, y: 214, w: 1512, h: 146 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  const tx = T.x + 118, rx = T.x + 660, ly = T.y + 84;
  // kule
  ctx.save(); ctx.strokeStyle = AM; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(tx - 18, ly + 32); ctx.lineTo(tx, ly - 26); ctx.lineTo(tx + 18, ly + 32); ctx.moveTo(tx - 11, ly + 12); ctx.lineTo(tx + 11, ly + 12); ctx.stroke();
  D.glowDot(ctx, tx, ly - 30, 4.5, AM, 12, 1); ctx.restore();
  // telefon
  D.roundRect(ctx, rx - 15, ly - 28, 30, 56, 7); ctx.fillStyle = 'rgba(8,13,24,0.9)'; ctx.fill(); ctx.strokeStyle = GR; ctx.lineWidth = 2.2; ctx.stroke();
  D.roundRect(ctx, rx - 10, ly - 20, 20, 36, 3); ctx.fillStyle = withAlpha(GR, 0.25); ctx.fill();
  // yay ve dalgalar
  const a1 = [tx + 34, ly - 26], a2 = [rx - 34, ly - 26], cp = [(tx + rx) / 2, T.y + 10];
  D.curveArrow(ctx, [[a1[0], a1[1]], cp, [a2[0], a2[1]]], { color: withAlpha(GR, 0.4), lw: 2, dash: [5, 6], head: 0 });
  for (let i = 0; i < 7; i++) {
    const s = mod(t * 0.3 + i / 7, 1), m = 1 - s, px = m * m * a1[0] + 2 * m * s * cp[0] + s * s * a2[0], py = m * m * a1[1] + 2 * m * s * cp[1] + s * s * a2[1];
    D.glowDot(ctx, px, py, 3.6, i % 2 ? CY : GR, 10, 0.9 * Math.min(1, s * 7, (1 - s) * 7));
  }
  D.tag(ctx, (tx + rx) / 2, T.y + 26, 'd = 500 m · f = 3,5 GHz · B = 100 MHz · NF = 7 dB', { color: '#e7f6fb', bg: 'rgba(8,13,24,0.94)', border: withAlpha(CY, 0.3), size: 11.5, align: 'center', upper: false, ls: 0.2 });
  // sağ bilgi
  const ix = T.x + 742;
  D.text(ctx, 'LİNK BÜTÇESİ ÖZETİ', ix, T.y + 38, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, `EIRP ${fmt(eirp, 1)} dBm   −   FSPL ${fmt(fspl, 1)} dB   →   P_rx ${fmt(prx, 1)} dBm`, ix, T.y + 72, { size: 18, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, `gürültü tabanı N = ${fmt(noise, 1)} dBm   →   SNR = ${fmt(snr, 1)} dB   →   C = ${fmt(cap / 1e6, 0)} Mbit/s (Shannon)`, ix, T.y + 102, { size: 13.2, family: 'mono', weight: 600, color: GR });
  D.text(ctx, 'Gerçek sistemde kodlama, pilot, kontrol yükü, yağmur/bina payı ve çok kullanıcı ile verim bunun altındadır.', ix, T.y + 128, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.56)' });
  D.text(ctx, 'verici', tx, ly + 50, { size: 10.6, family: 'mono', color: 'rgba(224,236,252,0.62)', align: 'center' });
  D.text(ctx, 'alıcı (cep telefonu)', rx, ly + 50, { size: 10.6, family: 'mono', color: 'rgba(224,236,252,0.62)', align: 'center' });

  // Alt sol: dBm şelalesi
  const L = { x: 44, y: 380, w: 990, h: 380 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'dBm DEFTERİ — GÜÇ NEREDEN GELİR, NEREDE KAYBOLUR?', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const top = L.y + 58, bot = L.y + L.h - 34, dbT = 50, dbB = -115;
  const yDb = (v) => top + ((dbT - clamp(v, dbB, dbT)) / (dbT - dbB)) * (bot - top);
  [-100, -80, -60, -40, -20, 0, 20, 40].forEach((v) => {
    const yy = yDb(v);
    D.line(ctx, L.x + 60, yy, L.x + L.w - 20, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `${v}`, L.x + 52, yy, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'right', baseline: 'middle' });
  });
  const stages = [
    { k: 'P_t', s: 'verici çıkışı', v: pt, c: AM }, { k: 'EIRP', s: 'P_t + G_t', v: eirp, c: OR },
    { k: 'P_rx', s: 'EIRP − FSPL', v: prx, c: b },
  ];
  const sx0 = L.x + 120, slotW = 196;
  // barlar (u ile kademeli yükselir)
  const kBars = [ep(u, 0.03, 0.22), ep(u, 0.14, 0.34), ep(u, 0.26, 0.48)];
  stages.forEach((s, i) => {
    const k = kBars[i];
    const cx = sx0 + i * slotW + 70, targetY = yDb(s.v), valY = lerp(bot, targetY, k), x = cx - 38;
    ctx.save(); const gg = ctx.createLinearGradient(0, valY, 0, bot); gg.addColorStop(0, s.c); gg.addColorStop(1, withAlpha(s.c, 0.18));
    ctx.shadowColor = s.c; ctx.shadowBlur = 12; D.roundRect(ctx, x, valY, 76, Math.max(4, bot - valY), 8); ctx.fillStyle = gg; ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalAlpha *= k;
    D.text(ctx, s.k, cx, targetY - 32, { size: 12.6, family: 'mono', weight: 600, color: s.c, align: 'center' });
    D.text(ctx, fmt(s.v, 1) + ' dBm', cx, targetY - 12, { size: 14.5, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
    D.text(ctx, s.s, cx, bot - 12, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(232,243,255,0.88)', align: 'center', maxWidth: 72 });
    ctx.restore();
  });
  // +G_t oku (P_t → EIRP)
  const yGain = yDb(eirp) + 18;
  ctx.save(); ctx.globalAlpha *= kBars[1];
  D.arrow(ctx, sx0 + 70 + 44, yDb(pt), sx0 + slotW + 70 - 44, yGain, { color: AM, lw: 2.2, head: 8, dash: [5, 4] });
  D.text(ctx, '+8 dB (G_t)', sx0 + slotW / 2 + 70, yGain - 16, { size: 10.4, family: 'mono', weight: 600, color: AM, align: 'center' });
  ctx.restore();
  // FSPL kaybı oku (EIRP tepesinden P_rx tepesine gerçek dikey düşüş!)
  const fx1 = sx0 + slotW + 70 + 42, fy1 = yDb(eirp) + 8;
  const fx2 = sx0 + 2 * slotW + 70 - 42, fy2 = yDb(prx) - 4;
  ctx.save(); ctx.globalAlpha *= kBars[2];
  D.arrow(ctx, fx1, fy1, fx2, fy2, { color: RED, lw: 2.6, head: 9, dash: [6, 5] });
  D.tag(ctx, (fx1 + fx2) / 2 + 8, (fy1 + fy2) / 2 - 14, 'FSPL −97,3 dB', { color: '#ffb1ba', bg: 'rgba(30,8,14,0.92)', border: withAlpha(RED, 0.36), size: 11.2, align: 'center', upper: false, ls: 0.1 });
  ctx.restore();
  // gürültü tabanı
  const ny = yDb(noise);
  D.line(ctx, L.x + 60, ny, L.x + L.w - 20, ny, { color: withAlpha(RED, 0.7), lw: 1.8, dash: [7, 5] });
  D.tag(ctx, L.x + 236, ny + 16, `N = ${fmt(noise, 1)} dBm`, { color: '#ffc1c8', bg: 'rgba(30,8,14,0.94)', border: withAlpha(RED, 0.34), size: 10.8, align: 'left', upper: false, ls: 0.1 });
  D.text(ctx, 'N = −174 dBm/Hz + 10log₁₀(B) + NF', L.x + L.w - 22, ny + 26, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(255,193,200,0.82)', align: 'right' });
  // SNR oku
  const kSnr = ep(u, 0.4, 0.64);
  const snrX = sx0 + 2 * slotW + 70 + 56, yS = yDb(prx);
  ctx.save(); ctx.globalAlpha *= kSnr;
  D.arrow(ctx, snrX, ny, snrX, yS, { color: GR, lw: 3, head: 10, double: true });
  D.panel(ctx, snrX + 12, (ny + yS) / 2 - 22, 132, 44, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(GR, 0.42), r: 10 });
  D.text(ctx, `SNR ${fmt(snr, 1)} dB`, snrX + 78, (ny + yS) / 2 - 5, { size: 13.5, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  D.text(ctx, `doğrusal ≈ ${fmt(snrLin, 0)}`, snrX + 78, (ny + yS) / 2 + 12, { size: 10.4, family: 'mono', color: 'rgba(212,227,246,0.62)', align: 'center' });
  ctx.restore();
  D.text(ctx, 'Yol kaybı mesafeyle 20log d, frekansla 20log f büyür. Bant genişliği 10× artarsa gürültü tabanı +10 dB yükselir.', L.x + 22, L.y + L.h - 12, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Alt sağ: kapasite
  const R = { x: 1054, y: 380, w: 502, h: 380 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: withAlpha(GR, 0.26), r: 20 });
  D.text(ctx, 'SHANNON KAPASİTESİ — HATTI TASARLAMA', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: GR, ls: 0.95 });
  D.panel(ctx, R.x + 22, R.y + 44, R.w - 44, 66, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(GR, 0.24), r: 13 });
  D.text(ctx, 'C = B · log₂(1 + SNR)', R.x + 42, R.y + 84, { size: 21, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, `${fmt(cap / 1e6, 1)} Mbit/s`, R.x + 24, R.y + 164, { size: 52, family: 'display', weight: 600, color: GR, ls: -1.6 });
  D.text(ctx, `= 100 MHz × log₂(1 + ${fmt(snrLin, 0)})  →  η = ${fmt(Math.log2(1 + snrLin), 2)} bit/s/Hz`, R.x + 24, R.y + 194, { size: 12, family: 'mono', color: 'rgba(212,227,246,0.64)' });
  // gerçek verim barı
  D.text(ctx, 'pratik verim (ör. %60)', R.x + 24, R.y + 228, { size: 10.5, family: 'mono', color: 'rgba(206,224,244,0.52)' });
  D.text(ctx, `≈ ${fmt(cap * 0.6 / 1e6, 0)} Mbit/s`, R.x + R.w - 24, R.y + 228, { size: 11.2, family: 'mono', weight: 600, color: GR, align: 'right' });
  D.roundRect(ctx, R.x + 24, R.y + 238, R.w - 48, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, R.x + 24, R.y + 238, (R.w - 48), 12, 6); ctx.fillStyle = withAlpha(GR, 0.24); ctx.fill();
  D.roundRect(ctx, R.x + 24, R.y + 238, (R.w - 48) * 0.6, 12, 6); ctx.fillStyle = GR; ctx.fill();
  const notes = ['marjlar: yağmur, bina, gövde, gölgelenme', 'hedef: SNR ≥ ~20–25 dB (yüksek kademe QAM için)', 'mesafe 2× → FSPL +6 dB; frekans 2× → +6 dB'];
  notes.forEach((n, i) => D.text(ctx, '• ' + n, R.x + 24, R.y + 286 + i * 26, { size: 12.2, family: 'body', color: 'rgba(212,227,246,0.66)' }));
}

// ---------- Sahne 2: Telemetri ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Telemetri: Ağın Sinir Sistemi', 'Ölçemediğiniz şeyi yönetemezsiniz. SNMP yoklamasından gNMI akışına, IPFIX’ten OpenTelemetry izlerine; veri panoyu ve otomatik kararı besler.');
  // Üst: veri hattı
  const T = { x: 44, y: 214, w: 1512, h: 258 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TELEMETRİ HATTI — CİHAZDAN KARARA', T.x + 22, T.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const blocks = [
    ['AĞ CİHAZLARI', 'yönlendirici · switch · baz istasyonu · ONT', CY], ['TOPLAMA', 'gNMI · SNMP · IPFIX/NetFlow · Syslog', GR],
    ['ZAMAN SERİSİ DB', 'metrik + log + iz depoları', VI], ['PANO & ALARM', 'SLO/SLA · eşik · anomali', AM], ['OTOMASYON', 'SDN · trafik yönlendirme', PK],
  ];
  const bw = 266, gap = 26, bx0 = T.x + 28, by = T.y + 56, bh = 92;
  blocks.forEach(([k, s, c], i) => {
    const x = bx0 + i * (bw + gap);
    D.panel(ctx, x, by, bw, bh, { fill: D.mix('#081019', c, 0.1), stroke: withAlpha(c, 0.36 + 0.22 * Math.sin(t * 2 + i)), r: 14, shadow: i === 3 });
    D.text(ctx, k, x + bw / 2, by + 32, { size: 14, family: 'mono', weight: 600, color: c, align: 'center' });
    D.text(ctx, s, x + bw / 2, by + 56, { size: 10.2, family: 'body', color: 'rgba(222,236,252,0.68)', align: 'center', maxWidth: bw - 22 });
    if (i < blocks.length - 1) {
      D.arrow(ctx, x + bw + 2, by + bh / 2, x + bw + gap - 2, by + bh / 2, { color: 'rgba(255,255,255,0.4)', lw: 2, head: 7 });
      for (let kk = 0; kk < 3; kk++) D.glowDot(ctx, lerp(x + bw + 3, x + bw + gap - 3, mod(t * 1.1 + kk * 0.12 + i * 0.2, 1)), by + bh / 2, 3, c, 8, 0.9);
    }
  });
  // geri besleme oku (otomasyon → ağ cihazları)
  const backY = T.y + 200;
  D.curveArrow(ctx, [[bx0 + 4 * (bw + gap) + bw / 2, by + bh + 4], [bx0 + 4 * (bw + gap) + bw / 2, backY + 24], [bx0 + bw / 2, backY + 24], [bx0 + bw / 2, by + bh + 4]], { color: withAlpha(PK, 0.65), lw: 2.2, head: 9, dash: [7, 6] });
  D.tag(ctx, T.x + T.w / 2, backY + 14, 'kapalı döngü: anomali → alarm → trafiği yedek yola yönlendir → doğrula', { color: '#ffe3f0', bg: 'rgba(8,13,24,0.94)', border: withAlpha(PK, 0.32), size: 11.5, align: 'center', upper: false, ls: 0.15 });
  // SNMP vs gNMI mini karşılaştırma (geri besleme dikey bacakları arasında, temiz yerleşim)
  const x1 = T.x + 224, y1 = T.y + 172;
  D.text(ctx, 'SNMP polling (5 dk):', x1, y1 + 6, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(212,227,246,0.64)' });
  for (let k = 0; k < 4; k++) D.glowDot(ctx, x1 + 176 + k * 28, y1 + 1, 3.4, AM, 8, 0.85);
  D.text(ctx, 'gNMI streaming (100 ms):', x1 + 318, y1 + 6, { size: 10.5, family: 'mono', weight: 600, color: GR });
  for (let k = 0; k < 34; k++) D.glowDot(ctx, x1 + 516 + k * 10, y1 + 1, 2.3 + 0.5 * Math.sin(t * 6 + k), GR, 5, 0.85);

  // Alt sol: üç sütun
  const L = { x: 44, y: 492, w: 866, h: 268 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'GÖZLEMLENEBİLİRLİĞİN ÜÇ SÜTUNU', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const pillars = [
    ['METRİKLER', 'sayılar: CPU, sıcaklık, optik güç, gecikme, kayıp, throughput, SNR/MCS, FEC hataları', CY],
    ['LOG’LAR', 'zaman damgalı olaylar: link down, BGP komşu düşmesi, kimlik doğrulama hatası, konfigürasyon değişimi (Syslog)', AM],
    ['İZLER (TRACES)', 'bir isteğin servisler arası yolculuğu: span’ler, OpenTelemetry; gecikmenin hangi atlamada biriktiğini gösterir', VI],
  ];
  pillars.forEach(([k, s, c], i) => {
    const x = L.x + 22 + i * 278, y = L.y + 48, w = 268, h = 130;
    D.panel(ctx, x, y, w, h, { fill: D.mix('#081019', c, 0.07), stroke: withAlpha(c, 0.26), r: 13 });
    D.text(ctx, k, x + 14, y + 28, { size: 13, family: 'mono', weight: 600, color: c });
    D.paragraph(ctx, s, x + 14, y + 52, w - 28, { size: 11.8, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.5, maxLines: 4 });
  });
  // IPFIX akış kayıtları
  D.text(ctx, 'IPFIX / NetFlow / sFlow: 5’li grup (kaynak/hedef IP, portlar, protokol), bayt/paket sayısı, zaman damgası. Örnekleme (1:1000) ile omurgada ölçeklenir.', L.x + 22, L.y + 206, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.6)', maxWidth: L.w - 44 });
  D.tag(ctx, L.x + 22, L.y + 240, 'örnekleme oranı ↑ → maliyet ↓, görünürlük ↓ (ödünleşim)', { color: '#dff4fd', bg: 'rgba(90,215,232,0.07)', border: withAlpha(CY, 0.24), size: 10.8, upper: false, ls: 0.12, align: 'left' });

  // Alt sağ: kapalı döngü
  const R = { x: 928, y: 492, w: 628, h: 268 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KAPALI DÖNGÜ — ANOMALİYİ YAKALA, YENİDEN YÖNLENDİR, DOĞRULA', R.x + 22, R.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.85 });
  // grafik: gecikme spike ve düzelme
  const gx = R.x + 26, gy = R.y + 46, gw = 300, gh = 136;
  D.panel(ctx, gx, gy, gw, gh, { fill: 'rgba(4,8,15,0.66)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
  D.text(ctx, 'p99 gecikme (ms)', gx + 12, gy + 22, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  const danger = R.y + 106;
  D.line(ctx, gx + 12, danger, gx + gw - 14, danger, { color: withAlpha(RED, 0.55), lw: 1.4, dash: [4, 5] });
  D.text(ctx, 'SLO eşiği', gx + gw - 14, danger - 6, { size: 9.6, family: 'mono', color: '#ffb1ba', align: 'right' });
  const traceReveal = clamp(0.18 + 0.82 * ep(u, 0.08, 0.78), 0.18, 1);
  D.plot(ctx, (uu) => {
    const x = uu * 9.2; const spike = 1.35 * Math.exp(-Math.pow((x - 4.1) / 0.38, 2));
    return clamp(0.26 + 0.1 * Math.sin(x * 2.2) + 0.05 * Math.sin(x * 7.1) + spike - 0.11 * (x > 5.4 ? 1 : 0) * (1 - Math.exp(-(x - 5.4) * 1.5)), 0, 2) / 1.9;
  }, { x: gx + 16, y: gy + gh - 24, w: gw - 30, amp: -gh + 56, color: CY, lw: 2.4, samples: 280, glow: 8, to: traceReveal });
  if (traceReveal > 0.44) {
    D.circle(ctx, gx + 16 + (gw - 30) * (4.1 / 9.2), gy + gh - 24 - 1.62 * ((gh - 56) / 1.9), 6, { fill: RED });
    D.tag(ctx, gx + 16 + (gw - 30) * (4.1 / 9.2) + 8, gy + 44, 'anomali', { color: '#ffc1c8', bg: 'rgba(30,8,14,0.92)', border: withAlpha(RED, 0.34), size: 10.2, align: 'left', upper: false, ls: 0.1 });
  }
  if (traceReveal > 0.72) {
    D.tag(ctx, gx + gw - 14, gy + gh - 48, 'yedek yol sonrası', { color: '#c7f7d9', bg: 'rgba(8,22,15,0.92)', border: withAlpha(GR, 0.34), size: 9.4, align: 'right', upper: false, ls: 0.1 });
  }
  // adımlar (u ilerledikçe aktif adım vurgulanır)
  const actStep = clamp(Math.floor(prog(u, 0.06, 0.85) * 5), 0, 4);
  const steps = ['1 · Toplama: gNMI/IPFIX/log akışı', '2 · Tespit: eşik + ML tabanlı anomali', '3 · Karar: etkilenen yolları hesapla', '4 · Eylem: SDN ile trafiği yedek yola al', '5 · Doğrulama: p99 düşer, SLO tutturulur'];
  steps.forEach((s, i) => {
    const y = R.y + 52 + i * 35;
    const isOn = i === actStep;
    D.text(ctx, s, R.x + 340, y, { size: 10.6, family: 'mono', weight: (isOn || i === 4) ? 600 : 500, color: isOn ? (i === 4 ? GR : CY) : i < actStep ? 'rgba(224,236,252,0.82)' : 'rgba(206,222,244,0.48)', maxWidth: R.w - 356 });
  });
  D.text(ctx, 'Dijital ikiz: değişikliği canlı ağa uygulamadan önce sanal kopyada dene.', R.x + 22, R.y + R.h - 14, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.6)' });
}

// ---------- Sahne 3: Güvenlik ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Güven: TLS, PKI ve Kuantum Tehdidi', 'TLS 1.3 el sıkışması, sertifika zinciri ve AEAD. Kuantum bilgisayarlar RSA/ECC’yi kıracak; çözüm hibrit kuantum sonrası kriptografi.');
  const CY = '#5ad7e8', AM = '#fbbf24', GR = '#4ade80', VI = '#a78bfa', OR = '#ff8a4c';
  // Sol: TLS
  const L = { x: 44, y: 214, w: 800, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TLS 1.3 — 1 RTT EL SIKIŞMA, İLERİ GİZLİLİK, AEAD', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const cx1 = L.x + 120, cx2 = L.x + 620;
  D.text(ctx, 'İSTEMCİ (tarayıcı)', cx1, L.y + 62, { size: 11.5, family: 'mono', weight: 600, color: CY, align: 'center' });
  D.text(ctx, 'SUNUCU', cx2, L.y + 62, { size: 11.5, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.line(ctx, cx1, L.y + 78, cx1, L.y + 350, { color: withAlpha(CY, 0.4), lw: 2 }); D.line(ctx, cx2, L.y + 78, cx2, L.y + 350, { color: withAlpha(GR, 0.4), lw: 2 });
  const msgs = [
    { f: 0, y: 122, l: 'ClientHello · şifreler · X25519 anahtar paylaşımı', c: CY },
    { f: 1, y: 184, l: 'ServerHello · anahtar · Certificate · Verify · Finished', c: GR },
    { f: 0, y: 246, l: '[Finished] + şifreli uygulama verisi →', c: CY },
    { f: 1, y: 306, l: '← şifreli yanıt (AEAD)', c: GR },
  ];
  msgs.forEach((m, i) => {
    const dir = m.f === 0 ? 1 : -1;
    const x1 = (m.f === 0 ? cx1 : cx2) + 8 * dir;
    const x2 = (m.f === 0 ? cx2 : cx1) - 8 * dir;
    const yy = L.y + m.y;
    D.arrow(ctx, x1, yy, x2, yy, { color: m.c, lw: 2.3, head: 8 });
    const mx = (cx1 + cx2) / 2;
    D.tag(ctx, mx, yy - 22, m.l, { color: m.c, bg: 'rgba(8,13,24,0.94)', border: withAlpha(m.c, 0.34), size: 10.2, align: 'center', upper: false, ls: 0.12, padX: 9, padY: 4 });
    D.glowDot(ctx, lerp(x1, x2, mod(t * 0.42 + i * 0.24, 1)), yy, 3.8, m.c, 10, 0.92);
  });
  // anahtar türetimi kutusu
  D.panel(ctx, L.x + 22, L.y + 360, L.w - 44, 70, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(CY, 0.24), r: 13 });
  D.text(ctx, 'ECDHE (X25519 geçici anahtarlar) → HKDF → oturum anahtarları (yöne ayrı)', L.x + 40, L.y + 388, { size: 12, family: 'mono', weight: 600, color: '#e3f6fd' });
  D.text(ctx, 'Geçici anahtarlar oturum sonunda silinir → ileri gizlilik. Sunucu özel anahtarı sonradan çalınsa bile eski trafik çözülemez.', L.x + 40, L.y + 412, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.6)' });
  // PKI zinciri
  D.text(ctx, 'PKI — SERTİFİKA ZİNCİRİ', L.x + 24, L.y + 456, { size: 10.2, family: 'mono', weight: 600, color: AM, ls: 0.9 });
  const cas = [['KÖK CA', 'güvenilir kök', AM], ['ARA CA', 'imzalı ara sertifika', OR], ['SUNUCU', 'alan adı + açık anahtar', GR]];
  cas.forEach(([k, s, c], i) => {
    const x = L.x + 24 + i * 250, y = L.y + 470, w = 218, h = 52;
    D.panel(ctx, x, y, w, h, { fill: withAlpha(c, 0.08), stroke: withAlpha(c, 0.34), r: 11 });
    D.text(ctx, k, x + 12, y + 22, { size: 12, family: 'mono', weight: 600, color: c });
    D.text(ctx, s, x + 12, y + 40, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.6)' });
    if (i < 2) D.arrow(ctx, x + w + 2, y + 26, x + w + 28, y + 26, { color: 'rgba(255,255,255,0.4)', lw: 1.8, head: 7 });
  });
  D.text(ctx, 'Tarayıcı zinciri kök CA’ya kadar imza ve geçerlilik tarihiyle doğrular; iptal için CRL/OCSP.', L.x + 24, L.y + L.h - 12, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ: kuantum tehdidi & PQC
  const R = { x: 864, y: 214, w: 692, h: 546 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: withAlpha(VI, 0.24), r: 20 });
  D.text(ctx, 'KUANTUM TEHDİDİ VE KUANTUM SONRASI KRİPTOGRAFİ (PQC)', R.x + 22, R.y + 28, { size: 10.4, family: 'mono', weight: 600, color: VI, ls: 0.85 });
  // 3 görsel eşit dağıtılmış: Shor (sol) → kırılan RSA/ECC kilit (orta) → kafes kalkanı (sağ)
  const qx = R.x + 114, qy = R.y + 106;
  ctx.save(); ctx.strokeStyle = withAlpha(VI, 0.7); ctx.lineWidth = 2.2; ctx.shadowColor = VI; ctx.shadowBlur = 12;
  D.circle(ctx, qx, qy, 28, { fill: 'rgba(167,139,250,0.1)', stroke: withAlpha(VI, 0.7), lw: 2.2 });
  ctx.beginPath(); ctx.ellipse(qx, qy, 44, 15, 0.5, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(qx, qy, 44, 15, -0.5, 0, TAU); ctx.stroke(); ctx.restore();
  D.text(ctx, 'Shor', qx, qy + 46, { size: 11.5, family: 'mono', weight: 600, color: VI, align: 'center' });
  // ışın + kırılan kilit (ortada)
  const lockX = R.x + 346, lockY = R.y + 106;
  D.arrow(ctx, qx + 48, qy, lockX - 32, lockY, { color: withAlpha(RED, 0.88 - 0.3 * Math.sin(t * 4) * 0.5), lw: 3.2, head: 10, dash: [8, 5] });
  D.tag(ctx, (qx + lockX) / 2 + 8, qy - 30, 'RSA / ECC kırılır', { color: '#ffc1c8', bg: 'rgba(34,8,14,0.9)', border: withAlpha(RED, 0.34), size: 10.2, align: 'center', upper: false, ls: 0.12 });
  D.roundRect(ctx, lockX - 23, lockY - 14, 46, 36, 7); ctx.fillStyle = 'rgba(251,113,133,0.16)'; ctx.fill(); ctx.strokeStyle = RED; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(lockX, lockY - 14, 12, Math.PI, 0); ctx.stroke(); ctx.restore();
  D.line(ctx, lockX - 12, lockY - 2, lockX + 12, lockY + 12, { color: RED, lw: 2.4 }); D.line(ctx, lockX + 12, lockY - 2, lockX - 12, lockY + 12, { color: RED, lw: 2.4 });
  D.text(ctx, 'klasik PKI', lockX, lockY + 46, { size: 10.2, family: 'mono', color: 'rgba(255,193,200,0.76)', align: 'center' });
  // kafes kalkanı (sağda)
  const lx = R.x + 560, ly = R.y + 106;
  ctx.save(); ctx.strokeStyle = withAlpha(GR, 0.75); ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const px = lx + i * 14 + j * 6, py = ly + j * 11 - i * 2;
    if (Math.hypot(px - lx, py - ly) > 52) continue;
    D.line(ctx, px, py, px + 14, py - 2, { color: withAlpha(GR, 0.3), lw: 1 });
    D.circle(ctx, px, py, 2, { fill: withAlpha(GR, 0.85) });
  }
  ctx.restore();
  D.text(ctx, 'kafes (lattice)', lx, ly + 64, { size: 10.4, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.tag(ctx, R.x + R.w / 2, R.y + 196, 'FIPS 203 ML-KEM · FIPS 204 ML-DSA · FIPS 205 SLH-DSA', { color: '#c8f7dd', bg: 'rgba(8,22,15,0.9)', border: withAlpha(GR, 0.34), size: 10.2, align: 'center', upper: false, ls: 0.1 });
  D.paragraph(ctx, 'Klasik bilgisayarlarda çalışır; “şimdi kaydet, sonra çöz” saldırısına karşı hibrit anahtar değişimi (X25519 + ML-KEM-768).', R.x + 22, R.y + 222, R.w - 44, { size: 11.4, color: 'rgba(222,236,252,0.78)', lh: 1.4, maxLines: 2 });
  // karşılaştırma kartları
  const cmp = [
    ['TEHDİT', 'Shor algoritması', 'Yeterince büyük, hatasız kuantum bilgisayar RSA ve ECC’yi polinom zamanda çözer. “Harvest now, decrypt later”.', RED],
    ['ÇÖZÜM: PQC', 'NIST FIPS 203/204/205', 'Kafes ve özet tabanlı algoritmalar; yazılım güncellemesiyle mevcut donanımda çalışır. ML-KEM anahtar, ML-DSA imza.', GR],
    ['QKD AYRI BİR ŞEY', 'Fiziksel anahtar dağıtımı', 'Tek foton kuantum durumları; dinleyen bozar. Mesafe, tekrarlayıcı ve cihaz güveni sınırları var; PQC’nin yerine geçmez.', VI],
  ];
  cmp.forEach(([k, v, s, c], i) => {
    const x = R.x + 22 + (i % 2) * 328, y = R.y + 266 + Math.floor(i / 2) * 130, w = (i === 2) ? 656 : 316, h = i === 2 ? 106 : 120;
    D.panel(ctx, x, y, w, h, { fill: D.mix('#081019', c, 0.06), stroke: withAlpha(c, 0.26), r: 13 });
    D.text(ctx, k, x + 14, y + 22, { size: 10, family: 'mono', weight: 600, color: c, ls: 0.8 });
    D.text(ctx, v, x + 14, y + 43, { size: 14.5, family: 'display', weight: 600, color: '#f4f8fd' });
    D.paragraph(ctx, s, x + 14, y + 63, w - 28, { size: 11.2, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.4, maxLines: i === 2 ? 2 : 4 });
  });
  D.text(ctx, 'TLS 1.3’te hibrit anahtar değişimi bugün devrede; QKD ise niş ve deneysel bir tamamlayıcıdır.', R.x + 22, R.y + R.h - 14, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.6)' });
}

// ---------- Sahne 4: Standartlar, EMC, Enerji ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Standartlar, EMC ve Enerji', 'Birlikte çalışabilirlik standartlarla, gürültüsüzlük EMC ile, sürdürülebilirlik bit başına enerjiyle ölçülür.');
  const CY = '#5ad7e8', AM = '#fbbf24', GR = '#4ade80', VI = '#a78bfa', RED = '#fb7185', OR = '#ff8a4c';
  // Sol: standartlar
  const L = { x: 44, y: 214, w: 492, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'STANDARTLAR — ORTAK DİL, ÖLÇEK, GÜVEN', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const orgs = [['IEEE 802.3', 'Ethernet', CY], ['IEEE 802.11', 'Wi-Fi', CY], ['3GPP', 'GSM → 5G-A → 6G', GR], ['IETF', 'IP · TCP · QUIC · TLS · BGP', AM], ['ITU-T / ITU-R', 'telekom & spektrum', VI], ['ETSI', 'Avrupa / 3GPP ortağı', VI], ['CableLabs', 'DOCSIS', OR], ['Wi-Fi Alliance', 'sertifikasyon', PK], ['MEF / ONF', 'Carrier Ethernet · SDN', PK]];
  orgs.forEach(([n, s, c], i) => {
    const x = L.x + 24 + (i % 2) * 226, y = L.y + 50 + Math.floor(i / 2) * 56, w = 216, h = 46;
    D.panel(ctx, x, y, w, h, { fill: D.mix('#081019', c, 0.08), stroke: withAlpha(c, 0.32), r: 11 });
    D.text(ctx, n, x + 12, y + 20, { size: 12, family: 'mono', weight: 600, color: c });
    D.text(ctx, s, x + 12, y + 36, { size: 9.8, family: 'mono', color: 'rgba(212,227,246,0.6)' });
  });
  // bulmaca / birleşme görseli
  const py = L.y + 334;
  D.text(ctx, 'Açık standart + sertifikasyon = farklı üreticiler birlikte çalışır', L.x + 24, py, { size: 11.5, family: 'mono', weight: 600, color: a, maxWidth: L.w - 48 });
  for (let k = 0; k < 4; k++) {
    const x = L.x + 34 + k * 104, y = py + 18;
    D.roundRect(ctx, x, y, 94, 34, 8); ctx.fillStyle = withAlpha([CY, GR, AM, VI][k], 0.22); ctx.fill(); ctx.strokeStyle = withAlpha([CY, GR, AM, VI][k], 0.6); ctx.lineWidth = 2; ctx.stroke();
    D.circle(ctx, x + 12, y + 17, 4, { fill: withAlpha([CY, GR, AM, VI][k], 0.9) });
    D.text(ctx, ['uyum', 'test', 'sertifika', 'ölçek'][k], x + 50, y + 22, { size: 11.5, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  }
  D.paragraph(ctx, 'Standartlar açık ve birlikte çalışabilir olduğunda ağ etkisi doğar: aynı Wi-Fi ya da Ethernet cihazları dünyanın her yerinde çalışır.', L.x + 24, py + 78, L.w - 48, { size: 12.8, weight: 500, color: 'rgba(212,227,246,0.64)', lh: 1.5, maxLines: 3 });
  D.tag(ctx, L.x + 24, L.y + L.h - 20, 'Sertifikasyon: uyum testleri ve pazar denetimi', { color: '#dff4fd', bg: 'rgba(90,215,232,0.07)', border: withAlpha(CY, 0.24), size: 10.6, upper: false, ls: 0.12, align: 'left' });

  // Orta: EMC
  const M = { x: 556, y: 214, w: 492, h: 546 };
  D.panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'EMC / EMI — YAYMAMALI VE BAĞIŞIK OLMALI', M.x + 22, M.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  // yayılan gürültü görseli (sürekli iletken: ferrit ve ekran sonrası kırmızı → amber → yeşil!)
  const cy2 = M.y + 128;
  D.line(ctx, M.x + 30, cy2, M.x + 216, cy2, { color: withAlpha(RED, 0.78), lw: 3 });
  D.line(ctx, M.x + 240, cy2, M.x + 260, cy2, { color: withAlpha(AM, 0.82), lw: 3 });
  D.line(ctx, M.x + 350, cy2, M.x + 448, cy2, { color: withAlpha(GR, 0.86), lw: 3 });
  for (let k = 0; k < 4; k++) { ctx.save(); ctx.globalAlpha = 0.55 - k * 0.11; ctx.strokeStyle = RED; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(M.x + 100, cy2, 12 + k * 8 + mod(t * 12, 9), -0.9, 0.9); ctx.stroke(); ctx.restore(); }
  D.text(ctx, 'filtresiz: yayılan gürültü', M.x + 114, cy2 - 54, { size: 10.5, family: 'mono', weight: 600, color: '#ffb1ba', align: 'center' });
  // ferrit + ekran
  D.roundRect(ctx, M.x + 216, cy2 - 13, 24, 26, 6); ctx.fillStyle = '#26344a'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.5; ctx.stroke();
  D.text(ctx, 'ferrit', M.x + 228, cy2 + 28, { size: 9.2, family: 'mono', color: 'rgba(212,227,246,0.62)', align: 'center' });
  D.roundRect(ctx, M.x + 260, cy2 - 15, 90, 30, 6); ctx.fillStyle = 'rgba(74,222,128,0.16)'; ctx.fill(); ctx.strokeStyle = GR; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'ekran', M.x + 305, cy2 + 1, { size: 10.5, family: 'mono', weight: 600, color: GR, align: 'center', baseline: 'middle' });
  // akan sinyal darbeleri
  for (let k = 0; k < 3; k++) {
    const s = mod(t * 0.5 + k / 3, 1);
    const px = lerp(M.x + 34, M.x + 444, s);
    const col = px < M.x + 216 ? RED : px < M.x + 260 ? AM : GR;
    D.glowDot(ctx, px, cy2, 3.2, col, 8, 0.9);
  }
  D.text(ctx, 'filtreli: temiz', M.x + 402, cy2 - 34, { size: 10.5, family: 'mono', weight: 600, color: GR, align: 'center' });
  // spektrum maskesi grafiği
  const gx = M.x + 34, gy = M.y + 176, gw = M.w - 68, gh = 132;
  D.panel(ctx, gx, gy, gw, gh, { fill: 'rgba(4,8,15,0.64)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
  D.text(ctx, 'SPEKTRUM MASKESİ — emisyon sınırı (şematik)', gx + 12, gy + 20, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  const limY = gy + gh - 42;
  D.line(ctx, gx + 12, limY, gx + gw - 12, limY, { color: withAlpha(RED, 0.6), lw: 1.8, dash: [6, 5] });
  D.text(ctx, 'limit', gx + gw - 12, limY - 6, { size: 9.6, family: 'mono', color: '#ffb1ba', align: 'right' });
  D.plot(ctx, (uu) => clamp((Math.sin(uu * 46 + t * 3) * 0.3 + 0.5) * (1 - uu * 0.35) * (0.65 + 0.4 * Math.sin(uu * 7.2)), 0.04, 1), { x: gx + 16, y: gy + gh - 14, w: gw - 32, amp: -72, color: OR, lw: 1.8, samples: 260, alpha: 0.85 });
  D.plot(ctx, (uu) => clamp((Math.sin(uu * 46 + t * 3) * 0.3 + 0.5) * (1 - uu * 0.35) * (0.65 + 0.4 * Math.sin(uu * 7.2)) * 0.42, 0.02, 1), { x: gx + 16, y: gy + gh - 14, w: gw - 32, amp: -72, color: GR, lw: 1.8, samples: 260, alpha: 0.9 });
  D.text(ctx, 'filtre öncesi', gx + 16, gy + 40, { size: 9.6, family: 'mono', color: OR });
  D.text(ctx, 'sonrası', gx + 112, gy + 40, { size: 9.6, family: 'mono', color: GR });
  // bilgi çipleri
  D.tag(ctx, M.x + 24, M.y + 332, 'CISPR 32 / EN 55032 · FCC Part 15', { color: '#dff4fd', bg: 'rgba(90,215,232,0.07)', border: withAlpha(CY, 0.24), size: 10.4, align: 'left', upper: false, ls: 0.12 });
  const emc2 = ['ortak mod bobini', 'ferrit boncuk', 'doğru topraklama', 'yayılmış spektrum saat', 'SAR: 2,0 W/kg (10 g) AB · 1,6 W/kg (1 g) ABD'];
  let ex = M.x + 24, ey = M.y + 362;
  emc2.forEach((c) => {
    const w = D.measureTag(ctx, c, { size: 10.2, padX: 8, upper: false, ls: 0.1 }) + 8;
    if (ex + w > M.x + M.w - 18) { ex = M.x + 24; ey += 32; }
    D.tag(ctx, ex + 4, ey, c, { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.1)', size: 10.2, upper: false, ls: 0.1, padX: 8, padY: 6 });
    ex += w + 3;
  });
  D.paragraph(ctx, 'Cihaz hem başkalarını bozmamalı (emisyon) hem de dış alanlara dayanıklı olmalı (bağışıklık).', M.x + 24, M.y + M.h - 38, M.w - 48, { size: 11, color: 'rgba(212,227,246,0.58)', lh: 1.38, maxLines: 2 });

  // Sağ: Enerji
  const R = { x: 1068, y: 214, w: 488, h: 546 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ENERJİ — BİT BAŞINA JOULE (E_b = P / R)', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  // log bar grafiği: pJ/bit
  const x0 = R.x + 24, y0 = R.y + 58, w0 = R.w - 48, hbars = 150;
  D.panel(ctx, x0, y0, w0, hbars, { fill: 'rgba(4,8,15,0.62)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
  const bars = [['Optik modül (400G)', 20, GR, '~10–30 pJ/bit'], ['Wi-Fi / küçük hücre', 2e3, CY, '~nJ/bit'], ['Makro 5G baz ist.', 2e6, OR, '~µJ/bit']];
  bars.forEach(([n, pj, c, lab], i) => {
    const y = y0 + 26 + i * 38, wbar = (Math.log10(pj) / 6.6) * 146;
    D.text(ctx, n, x0 + 12, y + 8, { size: 10.2, family: 'mono', weight: 600, color: c });
    D.roundRect(ctx, x0 + 148, y - 2, 152, 15, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, x0 + 148, y - 2, Math.max(4, wbar), 15, 7); ctx.fillStyle = withAlpha(c, 0.82); ctx.fill();
    D.text(ctx, lab, x0 + 308, y + 9, { size: 9.8, family: 'mono', weight: 600, color: c, align: 'left' });
  });
  D.text(ctx, 'log ölçek: pJ → nJ → µJ (10⁶ kat aralık)', x0 + 12, y0 + hbars - 12, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.48)' });
  // PUE
  D.text(ctx, 'VERİ MERKEZİ PUE = P_tesis / P_BT', R.x + 24, R.y + 244, { size: 11.4, family: 'mono', weight: 600, color: CY });
  const pueBars = [['2024 ort.', 1.56, 'rgba(212,227,246,0.5)'], ['2026 ort.', 1.52, AM], ['hiper ölçek', 1.20, GR]];
  const trackW = R.w - 210;
  pueBars.forEach(([n, v, c], i) => {
    const y = R.y + 262 + i * 32, bw = ((v - 1) / 0.6) * trackW;
    D.text(ctx, n, R.x + 24, y + 12, { size: 10.8, family: 'mono', color: 'rgba(226,238,252,0.78)' });
    D.roundRect(ctx, R.x + 132, y, trackW, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, R.x + 132, y, Math.max(4, Math.min(trackW, bw)), 14, 7); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, fmt(v, 2), R.x + R.w - 24, y + 12, { size: 12, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  // formüller ve çıkarımlar
  D.panel(ctx, R.x + 22, R.y + 372, R.w - 44, 62, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(GR, 0.24), r: 12 });
  D.text(ctx, 'E_b = P / R [J/bit]  ·  CUE = kgCO₂e / kWh_BT', R.x + 36, R.y + 400, { size: 13.4, family: 'mono', weight: 600, color: '#e9fdf1', maxWidth: R.w - 72 });
  D.text(ctx, 'PUE 1,0 = ideal; soğutma, kayıplar ve aydınlatma ek yüktür.', R.x + 40, R.y + 421, { size: 10.8, family: 'body', color: 'rgba(212,227,246,0.6)' });
  const tips = ['RAN, mobil şebeke enerjisinin büyük kısmını (~%70–80) tüketir.', '3GPP uyku modları: boş taşıyıcıları kapat, antenleri uyut.', 'Sıvı soğutma + yenilenebilir elektrik → PUE ve CUE düşer.', 'Kablosuzda µJ/bit, fiberde pJ/bit: mimari seçimi enerjiyi belirler.'];
  tips.forEach((tp, i) => D.text(ctx, '• ' + tp, R.x + 24, R.y + 458 + i * 22, { size: 11.3, family: 'body', color: 'rgba(212,227,246,0.64)' }));
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
