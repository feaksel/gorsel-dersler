// Bölüm 10 — Füze ve Uzay: Yüksek Riskli Kablaj (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Fırlatma Zinciri', 'Fırlatma aracında kablaj; kalkış titreşiminden kademe ayrılmasına, vakum ve radyasyona kadar her aşamada farklı bir çevresel yükle sınanır.');
  D.panel(ctx, 78, 204, 1444, 312, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KAVRAMSAL GÖREV PROFİLİ · ORTAM YÜKLERİ', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  D.tag(ctx, 1498, 234, 'KAVRAMSAL · OPERASYONEL PROSEDÜR DEĞİL', { color: '#ffd9d9', bg: 'rgba(251,113,133,0.12)', border: 'rgba(251,113,133,0.36)', size: 9.4, align: 'right' });
  // yörünge
  const path = [[130, 470], [330, 466], [560, 436], [820, 384], [1080, 318], [1320, 260], [1470, 232]];
  K.wire(ctx, path, { color: withAlpha(a, 0.35), w: 2.4, dash: [8, 8] });
  const at = (s) => { // quad approx via polyline eval
    const pts = [[130, 470], [330, 466], [560, 436], [820, 384], [1080, 318], [1320, 260], [1470, 232]];
    // smooth approximate using cubic bezier from 130,470 to 1470,232
    const p0 = [130, 470], c1 = [580, 486], c2 = [1010, 300], p3 = [1470, 232];
    const m = 1 - s;
    return [m * m * m * p0[0] + 3 * m * m * s * c1[0] + 3 * m * s * s * c2[0] + s * s * s * p3[0], m * m * m * p0[1] + 3 * m * m * s * c1[1] + 3 * m * s * s * c2[1] + s * s * s * p3[1]];
  };
  // 4 aşama
  const phases = [
    { s: 0.03, l: 'YER / KALKIŞ', sub: 'umbilikal bağlı · motor titreşimi · akustik', c: '#f6b64e', boosters: true, flame: true, scale: 78 },
    { s: 0.30, l: 'ATMOSFERİK YÜKSELME', sub: 'basınç ↓ · aerodinamik ısınma · ivme', c: '#fb923c', boosters: true, flame: true, scale: 78 },
    { s: 0.58, l: 'KADEME AYRILMASI', sub: 'şok · ayrılma kuvveti · konnektör açılması', c: '#f472b6', boosters: false, flame: false, scale: 70 },
    { s: 0.86, l: 'ÜST KADEME / UZAY', sub: 'vakum · radyasyon · aşırı sıcaklık döngüsü', c: '#c084fc', boosters: false, flame: false, scale: 64 },
  ];
  phases.forEach((ph, i) => {
    const [x, y] = at(ph.s);
    const ap = ep(u, 0.04 + i * 0.14, 0.2 + i * 0.14);
    ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * ap;
    K.rocketSide(ctx, x, y - 34, ph.scale, { color: ph.c, accent: b, fill: withAlpha(ph.c, 0.06), lw: 1.8, boosters: ph.boosters, flame: ph.flame && !E.reduced, t });
    D.circle(ctx, x, y + 44, 4, { fill: ph.c });
    ctx.restore();
    D.tag(ctx, x, 288 + (i % 2) * 30, `${i + 1} · ${ph.l}`, { color: '#07101b', bg: ph.c, size: 9.8, weight: 700, align: 'center', alpha: 0.35 + 0.65 * ap });
    if (i === 2) {
      // ayrılan booster parçası
      D.roundRect(ctx, x - 92, y + 36, 12, 62, 6); ctx.fillStyle = withAlpha(b, 0.35); ctx.fill();
    }
  });
  D.text(ctx, 'İrtifa / zaman →', 1470, 494, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });

  // ALT: 4 aşama kartı
  phases.forEach((ph, i) => {
    const x = 78 + i * 364, y = 534, w = 348, h = 188;
    const ap = ep(u, 0.08 + i * 0.1, 0.24 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, x, y, w, h, { r: 18, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(ph.c, 0.28) });
    D.text(ctx, `0${i + 1}`, x + 20, y + 42, { size: 26, family: 'display', weight: 600, color: ph.c });
    D.text(ctx, ph.l, x + 66, y + 38, { size: 15, family: 'display', weight: 600, color: '#f5f9fe' });
    D.line(ctx, x + 20, y + 58, x + w - 20, y + 58, { color: withAlpha(ph.c, 0.24), lw: 1 });
    D.paragraph(ctx, ph.sub, x + 20, y + 86, w - 40, { size: 12.4, color: 'rgba(222,235,250,0.82)', lh: 1.55, maxLines: 3 });
    D.tag(ctx, x + 20, y + 150, i === 0 ? 'UMBİLİKAL' : i === 1 ? 'TİTREŞİM + ISI' : i === 2 ? 'ŞOK + AYRILMA' : 'VAKUM + RADYASYON', { color: ph.c, bg: withAlpha(ph.c, 0.1), border: withAlpha(ph.c, 0.3), size: 9.6 });
    ctx.restore();
  });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('MIL-STD-1760 ve Ayrılma Konnektörleri', 'Uçak-yük arayüzü standarttır: 25-20 hibrit insert, iki yedekli 1553, koaksiyel ve fiber hatlar, güç ve diskretler; ayrılmada lanyard veya kör eşleşmeli tampon konnektör devreye girer.');
  // SOL: 25-20 hibrit insert
  D.panel(ctx, 78, 204, 752, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'MIL-STD-1760 · 25-20 HİBRİT INSERT (KAVRAMSAL)', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  K.connectorFace(ctx, 288, 446, 142, { pins: 26, color: a, accent: b, t: E.reduced ? null : t * 0.45, keyAngle: -Math.PI / 2, label: 'KABUK 25 · ANAHTAR N', subLabel: 'konumlar temsilidir' });
  // gösterge
  const legend = [
    ['1553 Mux A/B', 'twinax · 78 Ω', a],
    ['HB1 / HB3', '50 Ω koaksiyel', '#fb923c'],
    ['HB2 / HB4', '75 Ω koaksiyel', '#f59e0b'],
    ['LB (düşük bant)', 'twinax', b],
    ['Fiber optik 1/2', 'yalnızca sınıf I/IA', '#c084fc'],
    ['Serbest bırakma / interlok', 'diskret', '#f472b6'],
    ['28 V DC güç', '2 hat + dönüş', '#6ee7a8'],
    ['115/200 V AC · 400 Hz', '3 faz + nötr', '#34d399'],
    ['270 V DC', 'sınıf I/IA', '#fb7185'],
    ['Yapı toprağı', 'güvenlik toprağı', '#dfe9fa'],
  ];
  legend.forEach(([l, s, c], i) => {
    const y = 306 + i * 36;
    const ap = ep(u, 0.06 + i * 0.04, 0.2 + i * 0.04);
    D.circle(ctx, 482, y - 4, 6, { fill: withAlpha(c, 0.3), stroke: c, lw: 2, alpha: ap });
    D.text(ctx, l, 498, y, { size: 11.5, weight: 600, color: '#eef5ff', alpha: ap });
    D.text(ctx, s, 802, y, { size: 10, family: 'mono', color: 'rgba(206,226,246,0.6)', align: 'right', alpha: ap });
  });
  D.tag(ctx, 102, 684, 'Sınıflar: I · IA · II · IIA (yükün kullandığı yetenek alt kümesi)', { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.3 });

  // SAĞ ÜST: Tip 1 lanyard
  D.panel(ctx, 848, 204, 674, 276, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'TİP 1 · LANYARD BIRAKMALI (MIL-DTL-38999/31 TARZI)', 872, 236, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1 });
  const sep = 0.5 - 0.5 * Math.cos(t * 1.1); // 0..1
  const gap = sep * 66;
  // pylon
  D.roundRect(ctx, 900, 272, 560, 20, 6); ctx.fillStyle = '#28364e'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, 'UÇAK / PYLON', 914, 266, { size: 9.4, family: 'mono', weight: 600, color: b });
  // lanyard ankrajı
  D.circle(ctx, 982, 292, 5, { fill: a });
  // reseptakl
  D.roundRect(ctx, 1010, 342, 84, 48, 8); ctx.fillStyle = '#1c2a40'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'RESEPTAKL', 1052, 412, { size: 9, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.55)', align: 'center' });
  // plug + store + lanyard
  const px = 1136 + gap;
  D.roundRect(ctx, px, 336, 104, 60, 10); ctx.fillStyle = '#26344b'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.stroke();
  // lanyard teli (gergin)
  const taut = clamp(sep * 2.2, 0, 1);
  ctx.save(); ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(982, 296); ctx.quadraticCurveTo((982 + px + 46) / 2, 310 + (1 - taut) * 46, px + 46, 336); ctx.stroke(); ctx.restore();
  D.text(ctx, 'lanyard', 1040, 328, { size: 9, family: 'mono', weight: 600, color: a });
  // yük gövdesi
  D.roundRect(ctx, px + 110, 300, 26, 150, 8); ctx.fillStyle = 'rgba(60,80,110,0.55)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, 'YÜK', px + 123, 474, { size: 9.5, family: 'mono', weight: 600, color: 'rgba(216,232,250,0.65)', align: 'center' });
  D.tag(ctx, 1280, 448, sep < 0.2 ? '1 · elle takılı' : sep < 0.75 ? '2 · lanyard gerilir' : '3 · kontrollü ayrılma', { color: '#07101b', bg: sep < 0.2 ? b : sep < 0.75 ? a : '#6ee7a8', size: 9.8, weight: 700, align: 'center' });

  // SAĞ ALT: Tip 2 kör eşleşme + sınıflar
  D.panel(ctx, 848, 494, 674, 218, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'TİP 2 · KÖR EŞLEŞME · MIL-DTL-83538', 872, 524, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1 });
  const blocks = [
    ['LAUNCHER', 'RESEPTAKL', '#5ad7e8'], ['TAMPON FİŞ', 'buffer plug', a], ['YÜK', 'RESEPTAKL', '#c084fc'],
  ];
  blocks.forEach(([ti, su, c], i) => {
    const x = 878 + i * 202;
    D.panel(ctx, x, 540, 184, 76, { r: 14, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.4) });
    D.text(ctx, ti, x + 92, 572, { size: 13.5, family: 'display', weight: 600, color: c, align: 'center' });
    D.text(ctx, su, x + 92, 594, { size: 9.8, family: 'mono', color: 'rgba(214,230,248,0.65)', align: 'center' });
    if (i < 2) D.arrow(ctx, x + 186, 578, x + 200, 578, { color: 'rgba(255,255,255,0.45)', lw: 2, head: 6 });
  });
  ['I', 'IA', 'II', 'IIA'].forEach((cl, i) => {
    D.tag(ctx, 884 + i * 152, 660, `SINIF ${cl}`, { color: i < 2 ? a : b, bg: withAlpha(i < 2 ? a : b, 0.09), border: withAlpha(i < 2 ? a : b, 0.3), size: 10 });
  });
  D.text(ctx, 'Kılavuz pimler + yüzer montaj; elle erişim olmadan eşleşme. İhracat kontrolü ve program güvenliği rejimlerine tabidir.', 872, 694, { size: 10.2, color: 'rgba(208,224,246,0.58)' });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Piroteknik Hatlar ve Emniyet', 'Elektrikle ateşlenen cihazlar küçük enerjiyle tetiklenir. Bu yüzden hat bir güvenlik sistemidir: iki bağımsız kesme, kalkanlama, kısa devre, test akımı sınırı ve yetkili prosedür.');
  // SOL: kavramsal emniyet zinciri
  D.panel(ctx, 78, 204, 804, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KAVRAMSAL EMNİYET ZİNCİRİ', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const blocks = [
    ['GÜÇ', 'yüksek riskli hat', '#fb923c'], ['SAFE / ARM', 'iki bağımsız kesme', a], ['360° EKRAN', 'kesintisiz kalkan', '#6ee7a8'], ['EED', 'kalkanlı kapak', '#c084fc'],
  ];
  blocks.forEach(([ti, su, c], i) => {
    const x = 100 + i * 190;
    D.panel(ctx, x, 300, 160, 86, { r: 14, fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(c, 0.45) });
    D.text(ctx, ti, x + 80, 336, { size: 14.5, family: 'display', weight: 600, color: c, align: 'center' });
    D.text(ctx, su, x + 80, 358, { size: 9.6, family: 'mono', color: 'rgba(214,230,248,0.65)', align: 'center' });
    if (i < 3) { D.line(ctx, x + 162, 343, x + 186, 343, { color: withAlpha(c, 0.65), lw: 3.2 }); if (i === 1) { D.line(ctx, x + 174, 326, x + 174, 360, { color: '#fb7185', lw: 3.4 }); D.line(ctx, x + 182, 332, x + 168, 354, { color: '#fb7185', lw: 3 }); } }
  });
  // ekran kalkanı (3. ve 4. blok arasında) + sıçrayan kıvılcım
  ctx.save(); ctx.strokeStyle = 'rgba(110,231,168,0.5)'; ctx.lineWidth = 2; ctx.setLineDash([3, 4]); ctx.strokeRect(590, 286, 268, 114); ctx.restore();
  D.text(ctx, 'FARADAY KALKANI · 360°', 724, 418, { size: 9.6, family: 'mono', weight: 600, color: '#a7f3d0', align: 'center' });
  // RF kıvılcımı kalkana çarpıp sekiyor
  const ph = (t * 0.9) % 1;
  D.glowDot(ctx, 560 + ph * 92, 276, 4.2, '#fde047', 14, 0.85);
  D.arrow(ctx, 650, 280, 704, 264, { color: '#fde047', lw: 2, head: 7, alpha: 0.65 });
  D.tag(ctx, 102, 470, 'EED’ye: yalnızca no-fire değerinin çok altında enerjiye izin verilir.', { color: '#f3e8ff', bg: 'rgba(192,132,252,0.1)', border: 'rgba(192,132,252,0.3)', size: 10.5 });
  // eşik şeması
  D.text(ctx, 'AKIM / GÜÇ EŞİĞİ · NO-FIRE ↔ ALL-FIRE', 102, 524, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const bx = 110, bw = 740, by = 552, bh = 42;
  D.roundRect(ctx, bx, by, bw, bh, 10); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.2; ctx.stroke();
  // no-fire bölgesi (sol) & all-fire bölgesi (sağ)
  const nfW = bw * 0.28, afW = bw * 0.2;
  D.roundRect(ctx, bx + 2, by + 2, nfW, bh - 4, 8); ctx.fillStyle = 'rgba(110,231,168,0.18)'; ctx.fill();
  D.roundRect(ctx, bx + bw - afW - 2, by + 2, afW, bh - 4, 8); ctx.fillStyle = 'rgba(251,113,133,0.24)'; ctx.fill();
  D.text(ctx, 'NO-FIRE (güvenli)', bx + nfW / 2, by + 27, { size: 11, family: 'mono', weight: 700, color: '#a7f3d0', align: 'center' });
  D.text(ctx, 'ALL-FIRE', bx + bw - afW / 2, by + 27, { size: 11, family: 'mono', weight: 700, color: '#fecdd3', align: 'center' });
  D.text(ctx, 'GENİŞ GÜVENLİK MARJI', bx + (nfW + (bw - afW)) / 2, by + 27, { size: 11, family: 'mono', weight: 700, color: 'rgba(226,238,252,0.65)', align: 'center', ls: 1 });
  // test limiti işareti
  const tx = bx + nfW * 0.42;
  D.line(ctx, tx, by - 10, tx, by + bh + 10, { color: a, lw: 2.4 });
  D.tag(ctx, tx + 8, by - 26, 'TEST SINIRI: ≤ no-fire/10 veya 50 mA (range-safety pratiği)', { color: '#07101b', bg: a, size: 9.2, weight: 700 });
  D.text(ctx, 'Tasarım, normal ve arıza koşullarında no-fire sınırına yaklaşmayacak kadar marj bırakır.', 102, 676, { size: 11.4, color: 'rgba(222,235,250,0.76)' });
  D.tag(ctx, 102, 700, 'Bu görsel kavramsal farkındalık içindir; fiili işlemler yalnızca yetkili personel + onaylı prosedürle yapılır.', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.1)', border: 'rgba(251,113,133,0.34)', size: 9.8 });

  // SAĞ ÜST: RF marjı + kapaklar
  D.panel(ctx, 902, 204, 622, 256, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'RF / HERO MARJI · KALKANLAMA', 926, 234, { size: 10.8, family: 'mono', weight: 600, color: '#fb923c', ls: 1 });
  // marj barı
  D.text(ctx, 'EED no-fire gücü', 926, 270, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(222,236,252,0.72)' });
  D.roundRect(ctx, 926, 282, 330, 20, 6); ctx.fillStyle = 'rgba(251,113,133,0.24)'; ctx.fill(); ctx.strokeStyle = 'rgba(251,113,133,0.6)'; ctx.stroke();
  D.text(ctx, 'İZİN VERİLEN RF ORTAMI', 1091, 296, { size: 9.6, family: 'mono', weight: 700, color: '#d1fae5', align: 'center' });
  D.roundRect(ctx, 926, 282, 330 * 0.18, 20, 6); ctx.fillStyle = 'rgba(110,231,168,0.32)'; ctx.fill();
  K.dimension(ctx, 985, 1256, 314, '≥ 16,5 dB güvenlik marjı (bazı metinlerde 20 dB)', { color: '#6ee7a8', size: 9.2, above: false });
  // kapak vs tapa kartları
  D.panel(ctx, 926, 344, 274, 96, { r: 14, fill: 'rgba(110,231,168,0.07)', stroke: 'rgba(110,231,168,0.34)' });
  D.roundRect(ctx, 946, 366, 56, 42, 8); ctx.fillStyle = '#31425f'; ctx.fill(); ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'KALKANLI KAPAK', 1016, 378, { size: 11.2, family: 'display', weight: 700, color: '#dcfce7' });
  D.text(ctx, '360° metal gövde · RF kalkanı', 1016, 398, { size: 9.8, color: 'rgba(206,246,229,0.75)' });
  D.text(ctx, 'cihaz bağlanana kadar takılı', 1016, 416, { size: 9.6, family: 'mono', color: 'rgba(206,246,229,0.55)' });
  D.panel(ctx, 1214, 344, 286, 96, { r: 14, fill: 'rgba(251,146,60,0.06)', stroke: 'rgba(251,146,60,0.28)' });
  D.circle(ctx, 1250, 388, 18, { fill: 'rgba(251,146,60,0.15)', stroke: '#fb923c', lw: 2 }); D.line(ctx, 1238, 400, 1262, 376, { color: '#fb923c', lw: 3 });
  D.text(ctx, 'KISA DEVRE TAPASI', 1280, 378, { size: 11.2, family: 'display', weight: 700, color: '#ffe4c4' });
  D.text(ctx, 'pinleri birbirine kısa devre eder', 1280, 398, { size: 9.8, color: 'rgba(255,226,196,0.75)' });
  D.text(ctx, 'RF kalkanı DEĞİLDİR · yeri ayrıdır', 1280, 416, { size: 9.6, family: 'mono', color: 'rgba(255,206,168,0.6)' });

  // SAĞ ALT: kurallar
  D.panel(ctx, 902, 476, 622, 236, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'STRAY ENERJİ KONTROLÜ · TEMEL KURALLAR', 926, 506, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1 });
  const rules = [
    ['Test akımı sınırı', 'No-fire akımının 1/10’u veya 50 mA’den küçüğü (range-safety pratiği)'],
    ['Stray current monitor', 'Firing line’da sürekli izleme; cihaz bağlanana kadar devrede'],
    ['İki bağımsız kesme', 'Güç ve dönüş yolları ayrı; izin/ateşleme mantığı koşullu'],
    ['ESD + HERO analizi', 'Kalkanlı kapak, topraklama, 16,5 dB RF marjı, sertifikalı personel'],
  ];
  rules.forEach(([ti, su], i) => {
    const y = 540 + i * 40;
    const ap = ep(u, 0.12 + i * 0.08, 0.26 + i * 0.08);
    D.circle(ctx, 936, y - 4, 9, { fill: withAlpha(a, 0.16), stroke: a, lw: 1.6, alpha: ap });
    D.text(ctx, '!', 936, y, { size: 10, weight: 800, color: a, align: 'center', alpha: ap });
    D.text(ctx, ti, 956, y, { size: 12.4, weight: 600, color: '#f2f7ff', alpha: ap });
    D.text(ctx, su, 1112, y, { size: 10.6, color: 'rgba(214,230,248,0.68)', alpha: ap });
  });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Uzayda: Vakum, Oksijen, Radyasyon', 'Atmosfer yoktur: malzemeler gaz salar, ısı atma zorlaşır, atomik oksijen ve radyasyon yüzeyleri değiştirir. Uzay kablajı bu gerçekliğe göre seçilir.');
  // SOL: uzay sahnesi
  D.panel(ctx, 78, 204, 740, 508, { r: 22, fill: 'rgba(4,8,18,0.88)', stroke: 'rgba(255,255,255,0.08)' });
  ctx.save(); ctx.beginPath(); ctx.roundRect(80, 206, 736, 504, 20); ctx.clip();
  // yıldızlar
  for (let i = 0; i < 70; i++) {
    const x = 90 + D.rand(i * 4.3) * 720, y = 216 + D.rand(i * 7.1 + 2) * 360;
    D.circle(ctx, x, y, 0.8 + D.rand(i * 2.7) * 1.4, { fill: withAlpha('#e6f0ff', 0.25 + 0.5 * D.rand(i * 9.1)) });
  }
  // Dünya yayı
  const eg = ctx.createRadialGradient(260, 780, 60, 300, 760, 360); eg.addColorStop(0, '#1e5a8a'); eg.addColorStop(0.55, '#0f3559'); eg.addColorStop(1, '#07172b');
  ctx.beginPath(); ctx.arc(300, 790, 280, 0, TAU); ctx.fillStyle = eg; ctx.fill();
  ctx.strokeStyle = 'rgba(90,215,232,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(300, 790, 284, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  // güneş (sol üst)
  D.glowDot(ctx, 128, 240, 14, '#fde047', 40, 0.9);
  for (let i = 0; i < 8; i++) { const ang = 0.3 + i * 0.38; D.line(ctx, 128 + Math.cos(ang) * 26, 240 + Math.sin(ang) * 26, 128 + Math.cos(ang) * 54, 240 + Math.sin(ang) * 54, { color: withAlpha('#fde047', 0.45), lw: 2 }); }
  // uzay aracı / üst kademe
  const sx = 500, sy = 388;
  D.roundRect(ctx, sx - 42, sy - 56, 84, 112, 12); ctx.fillStyle = '#26344b'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2.4; ctx.stroke();
  // güneş panelleri
  [-1, 1].forEach((dir) => {
    D.roundRect(ctx, sx + dir * 52 - (dir < 0 ? 116 : 0), sy - 26, 116, 52, 6); ctx.fillStyle = 'rgba(20,52,95,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.75); ctx.lineWidth = 1.8; ctx.stroke();
    for (let k = 1; k < 4; k++) D.line(ctx, sx + dir * 52 - (dir < 0 ? 116 : 0) + k * 29, sy - 24, sx + dir * 52 - (dir < 0 ? 116 : 0) + k * 29, sy + 24, { color: 'rgba(90,215,232,0.28)', lw: 1 });
  });
  D.text(ctx, 'ÜST KADEME / UZAY ARACI', sx, sy + 78, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(216,232,250,0.68)', align: 'center' });
  // atomik oksijen & UV okları
  const oa = ep(u, 0.16, 0.34);
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.35 + i / 4) % 1;
    K.pulseDot(ctx, [[sx + 120, sy - 70], [sx + 30, sy - 30]], ph, '#38bdf8', { r: 3.4, glow: 10, alpha: oa * 0.8 });
  }
  D.tag(ctx, 668, 300, 'ATOMİK OKSİJEN', { color: '#bae6fd', bg: 'rgba(8,18,34,0.9)', border: 'rgba(56,189,248,0.35)', size: 9.4, align: 'center', alpha: oa });
  D.tag(ctx, 116, 330, 'UV + İYONLAŞTIRICI RADYASYON', { color: '#fde68a', bg: 'rgba(30,20,6,0.85)', border: 'rgba(253,224,71,0.32)', size: 9.4, alpha: oa });
  D.tag(ctx, 640, 520, 'VAKUM · ISI ATMA SINIRLI', { color: '#f3e8ff', bg: 'rgba(26,14,40,0.9)', border: 'rgba(192,132,252,0.4)', size: 9.6, align: 'center', alpha: ep(u, 0.3, 0.44) });
  D.tag(ctx, 108, 566, '±150 °C termal döngü', { color: '#ffd9d9', bg: 'rgba(36,12,18,0.88)', border: 'rgba(251,113,133,0.36)', size: 9.6, alpha: ep(u, 0.4, 0.54) });
  // outgassing bulutu
  for (let i = 0; i < 9; i++) {
    const ph = (t * 0.22 + i / 9) % 1;
    D.circle(ctx, sx - 20 + (i % 3) * 18 - ph * 80, sy - 40 - ph * 60 + Math.sin(i) * 16, 2.8 + (i % 3), { fill: withAlpha('#fbbf24', 0.55 * Math.sin(ph * Math.PI)) });
  }
  ctx.restore();
  D.tag(ctx, 96, 692, 'Vakumda gaz çıkışı: plastik, yapıştırıcı, etiket ve bağlar test edilmiş malzemeden seçilir.', { color: 'rgba(255,232,208,0.84)', bg: 'rgba(8,14,26,0.86)', border: 'rgba(251,146,60,0.28)', size: 10 });

  // SAĞ: 4 ortam kartı
  const envs = [
    ['OUTGASSING', 'ASTM E595 · TML ≤ %1,0 (WVR düşülmüş) · CVCM ≤ %0,10 · NASA-STD-6016C / ECSS-Q-ST-70-02', '#fbbf24'],
    ['TERMAL VAKUM', 'Konveksiyon yok → akım derating’i; malzeme ve kablolar geniş sıcaklık döngüsünde işlevsel kalmalı', '#fb923c'],
    ['RADYASYON · UV · AO', 'İyonlaştırıcı radyasyon, UV ve atomik oksijen yalıtım/kılıf özelliklerini değiştirebilir; görev süresi ve yörüngeye göre seçim', '#c084fc'],
    ['TEMİZLİK · ESD · İZ', 'Temiz oda disiplini, ESD kontrolü, düşük gaz çıkışlı etiket/bağ, saf kalay fısı riskine karşı kaplama kontrolü', '#6ee7a8'],
  ];
  envs.forEach(([ti, tx, c], i) => {
    const y = 236 + i * 116;
    const ap = ep(u, 0.06 + i * 0.1, 0.2 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, 844, y, 680, 104, { r: 18, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(c, 0.28) });
    D.circle(ctx, 880, y + 52, 22, { fill: withAlpha(c, 0.14), stroke: c, lw: 1.8 });
    D.text(ctx, `0${i + 1}`, 880, y + 57, { size: 12, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, ti, 918, y + 38, { size: 16.5, family: 'display', weight: 600, color: c, ls: 0.2 });
    D.paragraph(ctx, tx, 918, y + 60, 584, { size: 11.9, color: 'rgba(222,235,250,0.82)', lh: 1.5, maxLines: 2 });
    ctx.restore();
  });
  D.tag(ctx, 1184, 704, 'Malzeme seçimi = elektriksel + termal + vakum + radyasyon uyumluluğu', { color: 'rgba(232,242,255,0.85)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10, align: 'center', alpha: ep(u, 0.56, 0.7) });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
