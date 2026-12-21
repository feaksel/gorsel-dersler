// Bölüm 11 — CubeSat ve Yeni Uzay (5 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// Basit izometrik kutu
function isoBox(ctx, x, y, w, h, depth, col, fillAlpha = 0.18, lw = 2) {
  const dx = depth * 0.5, dy = depth * 0.34;
  // ön yüz
  D.roundRect(ctx, x - w / 2, y - h / 2, w, h, 6);
  ctx.fillStyle = withAlpha(col, fillAlpha); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.85); ctx.lineWidth = lw; ctx.stroke();
  // üst yüzey
  D.polygon(ctx, [[x - w / 2, y - h / 2], [x - w / 2 + dx, y - h / 2 - dy], [x + w / 2 + dx, y - h / 2 - dy], [x + w / 2, y - h / 2]], {
    fill: withAlpha(col, fillAlpha * 0.7), stroke: withAlpha(col, 0.6), lw: lw * 0.8,
  });
  // yan yüzey
  D.polygon(ctx, [[x + w / 2, y - h / 2], [x + w / 2 + dx, y - h / 2 - dy], [x + w / 2 + dx, y + h / 2 - dy], [x + w / 2, y + h / 2]], {
    fill: withAlpha(col, fillAlpha * 0.45), stroke: withAlpha(col, 0.55), lw: lw * 0.8,
  });
  return { x, y, w, h, dx, dy };
}

// --- s1 CubeSat standardı ----------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('CubeSat Standardı: 1U, 3U, 6U, 12U', '10 cm’lik birim küpler: 1U 1,33 kg, 3U 10×10×34 cm ve 4 kg; ortak raylar ortak fırlatıcı sağlar.');
  const L = { x: 70, y: 186, w: 830, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'CUBESAT BİRİMLERİ · ÖLÇÜLER (CDS)', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const boxes = [
    { cx: L.x + 150, cy: L.y + 296, w: 78, h: 78, d: 30, c: '#5ad7e8', n: '1U', s: '10×10×10 cm', kg: '≤ 1,33 kg' },
    { cx: L.x + 430, cy: L.y + 252, w: 78, h: 248, d: 30, c: '#6c8cff', n: '3U', s: '10×10×34 cm', kg: '≤ 4,00 kg' },
    { cx: L.x + 690, cy: L.y + 286, w: 140, h: 208, d: 30, c: '#a78bfa', n: '6U', s: '10×20×30 cm', kg: '≤ 12 kg' },
  ];
  boxes.forEach((bx, i) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 + i);
    // hafif salınım (dinamizm)
    ctx.save();
    ctx.translate(bx.cx, bx.cy); ctx.rotate(Math.sin(t * 0.5 + i) * 0.025); ctx.translate(-bx.cx, -bx.cy);
    // raylar
    const dx = bx.d * 0.5, dy = bx.d * 0.34;
    for (const off of [-1, 1]) {
      D.line(ctx, bx.cx + off * bx.w / 2, bx.cy - bx.h / 2, bx.cx + off * bx.w / 2, bx.cy + bx.h / 2, { color: withAlpha('#ffffff', 0.55), lw: 3 });
    }
    isoBox(ctx, bx.cx, bx.cy, bx.w, bx.h, bx.d, bx.c, 0.14 + 0.05 * pulse, 2);
    // güneş hücreleri (ön yüzde ızgara)
    ctx.save();
    ctx.beginPath(); ctx.rect(bx.cx - bx.w / 2 + 4, bx.cy - bx.h / 2 + 4, bx.w - 8, bx.h - 8); ctx.clip();
    ctx.strokeStyle = withAlpha(bx.c, 0.28); ctx.lineWidth = 1;
    for (let y = bx.cy - bx.h / 2 + 6; y < bx.cy + bx.h / 2; y += 26) { ctx.beginPath(); ctx.moveTo(bx.cx - bx.w / 2, y); ctx.lineTo(bx.cx + bx.w / 2, y); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(bx.cx, bx.cy - bx.h / 2); ctx.lineTo(bx.cx, bx.cy + bx.h / 2); ctx.stroke();
    ctx.restore();
    // etiketler
    D.text(ctx, bx.n, bx.cx, bx.cy + bx.h / 2 + 46, { size: 26, family: 'display', weight: 600, color: bx.c, align: 'center', ls: -0.5 });
    D.text(ctx, bx.s, bx.cx, bx.cy + bx.h / 2 + 68, { size: 11.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
    D.text(ctx, bx.kg, bx.cx, bx.cy + bx.h / 2 + 86, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.62)', align: 'center' });
    // ölçü okları
    const topX = bx.cx - bx.w / 2 - 18;
    D.arrow(ctx, topX, bx.cy - bx.h / 2, topX, bx.cy + bx.h / 2, { color: 'rgba(232,242,254,0.5)', lw: 1.3, head: 5, double: true });
  });
  // 12U not
  D.panel(ctx, L.x + 24, L.y + 466, L.w - 48, 58, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, '12U · 20×20×30 cm sınıfı (≈24 kg) · 6U/12U: daha büyük yük, daha çok güç ve itki', L.x + 40, L.y + 492, { size: 11.2, family: 'mono', color: 'rgba(226,238,252,0.8)' });
  D.text(ctx, 'CDS: ray kesiti, kütle merkezi, çıkış anahtarı, anten kısıtı ve yüzey kuralları', L.x + 40, L.y + 512, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });

  // Sağ: fotoğraf + standart notları
  const R = { x: 930, y: 178, w: 610, h: 562 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/cubesat.webp', R.x + 16, R.y + 16, R.w - 32, 292, {
    r: 14, accent: a, stroke: withAlpha(b, 0.35), alignY: 0.45, t, kenBurns: 0.055,
    badge: 'AAUSAT3 · 1U', caption: 'AAUSAT3 uçuş modeli CubeSat · Aalborg Üniversitesi', shadow: false,
  });
  D.text(ctx, 'Foto: Jensdalsgaard · CC BY-SA 3.0, Wikimedia Commons', R.x + 20, R.y + 328, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  const notes = [
    ['1999', 'Cal Poly & Stanford ortak tanımı'],
    ['2003', 'İlk CubeSat’ler yörüngede: DTUsat-1, CUTE-I, XI-IV'],
    ['2022', 'CDS Rev. 14: güncel kütle, ray ve elektriksel kurallar'],
  ];
  notes.forEach((n, i) => {
    const yy = R.y + 356 + i * 58;
    D.panel(ctx, R.x + 16, yy, R.w - 32, 48, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
    D.text(ctx, n[0], R.x + 30, yy + 30, { size: 14, family: 'display', weight: 600, color: b });
    D.text(ctx, n[1], R.x + 96, yy + 29, { size: 11.2, family: 'mono', color: 'rgba(226,238,252,0.82)', maxWidth: R.w - 130 });
  });
  D.text(ctx, 'Standart, farklı ülkelerin uydularını aynı tüpe ve aynı test düzenegine sığdırır.', R.x + 20, R.y + 544, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.6)' });
}

// --- s2 CubeSat içi ----------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('CubeSat’in İçi: Yığın, Kart, Anten', '3U gövdede kart yığını: EPS, OBC, radyo, ADCS ve yük; gövde yüzeyinde güneş hücreleri.');
  // Sol: patlatılmış yığın
  const L = { x: 70, y: 186, w: 830, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, '3U CUBESAT · PATLATILMIŞ KART YIĞINI', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const layers = [
    { l: 'YÜK', s: 'kamera / sensör', c: '#a78bfa' },
    { l: 'ADCS', s: 'manyetometre · çark', c: '#8fb4ff' },
    { l: 'RADYO', s: 'UHF/VHF alıcı-verici', c: '#5ad7e8' },
    { l: 'OBC', s: 'uçuş bilgisayarı', c: '#6c8cff' },
    { l: 'EPS', s: 'güç düzenleme + batarya', c: '#6ee7a8' },
  ];
  const bx = L.x + 110, by = L.y + 108;
  // gövde taslağı
  ctx.save();
  ctx.strokeStyle = 'rgba(226,238,252,0.22)'; ctx.lineWidth = 1.6; ctx.setLineDash([6, 6]);
  D.roundRect(ctx, bx - 24, by - 20, 150, 420, 10); ctx.stroke();
  ctx.restore();
  // yığın kartları
  layers.forEach((ly, i) => {
    const bob = Math.sin(t * 1.1 + i * 0.7) * 4;
    const y = by + 40 + i * 78 + bob;
    const x0 = bx + i * 26;
    ctx.save();
    ctx.transform(1, -0.24, 0.55, 0.5, x0, y);
    D.roundRect(ctx, 0, 0, 164, 60, 7); ctx.fillStyle = 'rgba(10,18,32,0.95)'; ctx.fill();
    ctx.strokeStyle = withAlpha(ly.c, 0.75); ctx.lineWidth = 1.8; ctx.stroke();
    // devre izleri
    ctx.strokeStyle = withAlpha(ly.c, 0.32); ctx.lineWidth = 1;
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(14 + k * 34, 12); ctx.lineTo(14 + k * 34, 48); ctx.stroke(); }
    // LED
    D.circle(ctx, 146, 12, 3.4, { fill: ly.c, alpha: 0.45 + 0.5 * Math.sin(t * 4 + i) });
    ctx.restore();
    // etiket
    const lx = L.x + 560, lyY = y + 30;
    D.line(ctx, x0 + 154, y + 6, lx - 16, lyY, { color: withAlpha(ly.c, 0.32), lw: 1.1, dash: [3, 4] });
    D.panel(ctx, lx - 10, lyY - 26, 250, 54, { fill: 'rgba(10,18,32,0.88)', stroke: withAlpha(ly.c, 0.34), r: 10 });
    D.text(ctx, ly.l, lx + 6, lyY - 4, { size: 13, family: 'mono', weight: 700, color: ly.c });
    D.text(ctx, ly.s, lx + 6, lyY + 16, { size: 10.2, family: 'mono', color: 'rgba(220,232,247,0.74)' });
  });
  // Anten açılma
  const ant = clamp(0.5 + 0.5 * Math.sin(t * 0.55), 0, 1);
  D.line(ctx, bx + 106, by + 400, bx + 106 + ant * 96, by + 360 - ant * 20, { color: '#f6b64e', lw: 2.4 });
  D.line(ctx, bx + 106, by + 400, bx + 106 - ant * 96, by + 360 - ant * 20, { color: '#f6b64e', lw: 2.4 });
  D.text(ctx, 'katlanan antenler', bx + 106, by + 436, { size: 9.8, family: 'mono', color: '#f6b64e', align: 'center' });
  D.text(ctx, 'güneş hücreleri gövde yüzeylerinde · ısı, güç ve veri yolları 10 cm kesite sığar', L.x + 24, L.y + 512, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ panel: bütçeler
  const P = { x: 930, y: 178, w: 610, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'MİNİ BÜTÇELER · 3U ÖRNEĞİ', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const mass = [
    { l: 'Yapı + raylar', v: 0.85, c: '#8fb4ff' }, { l: 'EPS + batarya', v: 0.72, c: '#6ee7a8' },
    { l: 'OBC + radyo', v: 0.34, c: '#5ad7e8' }, { l: 'ADCS', v: 0.42, c: '#6c8cff' }, { l: 'Yük', v: 0.55, c: '#a78bfa' },
  ];
  const mTot = mass.reduce((s, m) => s + m.v, 0); // 2.88 kg
  D.text(ctx, `KÜTLE BÜTÇESİ · toplam ${mTot.toFixed(2)} kg (sınır 4,00 kg)`, P.x + 26, P.y + 62, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.5 });
  mass.forEach((m, i) => {
    const yy = P.y + 78 + i * 34;
    D.text(ctx, m.l, P.x + 28, yy + 14, { size: 11.2, family: 'mono', color: 'rgba(226,238,252,0.82)' });
    D.roundRect(ctx, P.x + 190, yy + 2, 240, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, P.x + 190, yy + 2, 240 * (m.v / 1.0) * (0.97 + 0.03 * Math.sin(t * 2 + i)), 12, 6); ctx.fillStyle = withAlpha(m.c, 0.82); ctx.fill();
    D.text(ctx, `${m.v.toFixed(2)} kg`, P.x + P.w - 28, yy + 14, { size: 11.4, family: 'mono', weight: 600, color: m.c, align: 'right' });
  });
  // Güç bütçesi
  const py = P.y + 264;
  D.text(ctx, 'GÜÇ BÜTÇESİ · güneşli / tutulma', P.x + 26, py, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.5 });
  const power = [
    { l: 'Panel üretimi (güneşli)', v: 17.96, c: '#f6b64e' },
    { l: 'Ortalama yük', v: 6.0, c: '#5ad7e8' },
    { l: 'Tepe yük (görev modu)', v: 11.5, c: '#ff9b6a' },
  ];
  power.forEach((p2, i) => {
    const yy = py + 18 + i * 40;
    D.text(ctx, p2.l, P.x + 28, yy + 16, { size: 11, family: 'mono', color: 'rgba(226,238,252,0.8)' });
    D.roundRect(ctx, P.x + 250, yy + 4, 190, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, P.x + 250, yy + 4, 190 * (p2.v / 20) * (0.97 + 0.03 * Math.sin(t * 2 + i)), 14, 7); ctx.fillStyle = withAlpha(p2.c, 0.82); ctx.fill();
    D.text(ctx, `${p2.v.toFixed(2)} W`, P.x + P.w - 28, yy + 17, { size: 11.4, family: 'mono', weight: 600, color: p2.c, align: 'right' });
  });
  // Kartlar
  const cards = [
    ['EPS', 'MTTP + batarya şarj/deşarj'],
    ['OBC', 'watchdog + görev zamanlayıcı'],
    ['RADYO', 'UHF/VHF · 9 600 baud'],
    ['ADCS', 'manyetometre + manyetotorquer'],
  ];
  cards.forEach((c, i) => {
    const xx = P.x + 24 + (i % 2) * 284, yy = P.y + 412 + Math.floor(i / 2) * 66;
    D.panel(ctx, xx, yy, 272, 54, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 11 });
    D.text(ctx, c[0], xx + 14, yy + 21, { size: 11, family: 'mono', weight: 700, color: b });
    D.text(ctx, c[1], xx + 14, yy + 42, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.7)' });
  });
  D.text(ctx, 'COTS bileşenler maliyeti düşürür; seçim, test ve yedeklilik disiplini şarttır.', P.x + 26, P.y + 548, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
}

// --- s3 Fırlatma / P-POD -----------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Fırlatmaya Nasıl Biner? P-POD ve Ride-Share', 'CubeSat tüp fırlatıcıya dizilir; kapak açılınca yay onu saniyede birkaç metre hızla serbest bırakır.');
  // Sol: P-POD kesiti ve fırlatma
  const L = { x: 70, y: 186, w: 820, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'P-POD / CSD FIRLATICI · YAYLA AYRILMA', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const cyc = mod(t / 9, 1);
  const open = clamp((cyc - 0.15) / 0.18, 0, 1);
  // tüp gövdesi
  const tx = L.x + 100, ty = L.y + 280, tw = 380, th = 172;
  D.roundRect(ctx, tx, ty, tw, th, 14); ctx.fillStyle = 'rgba(18,32,54,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 2.4; ctx.stroke();
  // raylar
  D.line(ctx, tx + 8, ty + 18, tx + tw - 24, ty + 18, { color: 'rgba(234,244,255,0.45)', lw: 3 });
  D.line(ctx, tx + 8, ty + th - 18, tx + tw - 24, ty + th - 18, { color: 'rgba(234,244,255,0.45)', lw: 3 });
  D.text(ctx, 'P-POD / CSD tüpü · 3× 1U veya 3U', tx + tw / 2, ty - 16, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.7)', align: 'center' });
  // kapak (menteşeli)
  ctx.save();
  ctx.translate(tx + tw, ty + 22); ctx.rotate(open * 1.25);
  D.roundRect(ctx, 0, 0, tx + tw + 8 - tx - tw, th - 44, 5); // no-op to keep style
  D.roundRect(ctx, 0, 0, 16, th - 44, 5); ctx.fillStyle = withAlpha('#f6b64e', 0.45); ctx.fill(); ctx.strokeStyle = '#f6b64e'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  D.text(ctx, open > 0.1 ? 'kapak açık' : 'kapak kapalı', tx + tw + 22, ty + 22, { size: 10.2, family: 'mono', weight: 600, color: open > 0.1 ? '#6ee7a8' : '#f6b64e' });
  // içindeki 3 CubeSat; yay itmesiyle sağa çıkar
  const cubes = [0, 1, 2];
  cubes.forEach((i) => {
    let cx = tx + 76 + i * 96;
    let reveal = true;
    if (open > 0.02) {
      const launch = clamp((cyc - 0.33 - i * 0.12) / 0.4, 0, 1);
      cx += ease.inCubic(launch) * 420;
      if (launch >= 0.98) reveal = false;
    }
    if (!reveal) return;
    ctx.save();
    ctx.translate(cx, ty + th / 2 + 4);
    ctx.rotate(open * 0.1 * (i + 1) * Math.sin(t * 0.5 + i));
    isoBox(ctx, 0, 0, 68, 76, 22, i === 0 ? '#6c8cff' : i === 1 ? '#5ad7e8' : '#a78bfa', 0.2, 1.8);
    ctx.restore();
  });
  // yay
  const springComp = open > 0.05 ? 0 : 1;
  D.plot(ctx, (uu) => Math.sin(uu * TAU * 5) * 8, { x: tx + 22, y: ty + th / 2, w: 46 * (0.5 + 0.5 * springComp), amp: 1, color: '#f6b64e', lw: 2, samples: 60 });
  D.text(ctx, 'yay', tx + 36, ty + th / 2 + 34, { size: 10, family: 'mono', color: '#f6b64e', align: 'center' });
  // hız etiketi
  D.tag(ctx, L.x + 530, L.y + 118, 'v_ayrılma ≈ 1–2 m/s', { color: '#07101a', bg: b, size: 11.2, weight: 700, upper: false });
  D.tag(ctx, L.x + 530, L.y + 154, 'tumble hızı ≈ 1–3 °/s', { color: '#eef5ff', bg: 'rgba(8,13,24,0.9)', border: withAlpha(a, 0.35), size: 10.4, upper: false });
  D.tag(ctx, L.x + 530, L.y + 190, 'anten açılımı: T+45 dk – 2 sa', { color: '#eef5ff', bg: 'rgba(8,13,24,0.9)', border: withAlpha('#f6b64e', 0.35), size: 10.4, upper: false });
  // Rocket ride-share görseli (sağ alt)
  const sx = L.x + 610, sy = L.y + 390;
  D.roundRect(ctx, sx - 44, sy - 150, 88, 300, 18); ctx.fillStyle = 'rgba(14,24,44,0.92)'; ctx.fill(); ctx.strokeStyle = 'rgba(220,232,250,0.4)'; ctx.lineWidth = 2; ctx.stroke();
  D.polygon(ctx, [[sx - 30, sy - 150], [sx, sy - 206], [sx + 30, sy - 150]], { fill: 'rgba(24,40,68,0.9)', stroke: 'rgba(220,232,250,0.45)', lw: 1.6 });
  D.polygon(ctx, [[sx - 44, sy + 74], [sx - 84, sy + 150], [sx - 44, sy + 130]], { fill: 'rgba(246,182,78,0.3)', stroke: 'rgba(246,182,78,0.6)', lw: 1.4 });
  D.polygon(ctx, [[sx + 44, sy + 74], [sx + 84, sy + 150], [sx + 44, sy + 130]], { fill: 'rgba(246,182,78,0.3)', stroke: 'rgba(246,182,78,0.6)', lw: 1.4 });
  // adaptör ve dispenserler
  D.circle(ctx, sx, sy + 10, 44, { stroke: 'rgba(226,238,252,0.35)', lw: 1.4, dash: [4, 4] });
  for (let k = 0; k < 6; k++) {
    const ang = (k / 6) * TAU + t * 0.15;
    const dx = Math.cos(ang) * 60, dy = Math.sin(ang) * 60;
    D.roundRect(ctx, sx + dx - 9, sy + 10 + dy - 16, 18, 32, 3); ctx.fillStyle = withAlpha(b, 0.4); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1; ctx.stroke();
  }
  D.text(ctx, 'ride-share adaptörü', sx, sy + 190, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'center' });
  D.text(ctx, 'fırlatma şirketi birden çok müşterinin uydusunu aynı tüpe yerleştirir; yörünge ana göreve bağlıdır.', L.x + 24, L.y + 512, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ panel: sıra ve okumalar
  const P = { x: 920, y: 178, w: 620, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'YERLEŞTİRME SIRASI', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const steps = [
    { t: 'Roket üst kademe ile yörüngeye çıkar', s: 'ana yük ayrıldıktan sonra sıra ikincil yüklere gelir' },
    { t: 'P-POD kapağı açılır', s: 'yay mekanizması uyduyu raylar boyunca iter' },
    { t: 'Uydu serbest kalır ve takla atar', s: 'detumble: manyetotorquer dönmeyi yavaşlatır' },
    { t: 'Paneller/antenler açılır, güvenli mod', s: 'güneşe yönelir, bataryayı korur' },
    { t: 'İlk telemetri ve TLE yayını', s: 'yer istasyonu taşıyıcıyı yakalar, katalog güncellenir' },
  ];
  const active = Math.floor(mod(cyc * 5, 5));
  steps.forEach((st, i) => {
    const y = P.y + 58 + i * 82, on = i <= active;
    D.panel(ctx, P.x + 24, y, P.w - 48, 70, { fill: on ? D.mix('#0a1222', b, 0.08) : 'rgba(255,255,255,0.026)', stroke: on ? withAlpha(b, 0.32) : 'rgba(255,255,255,0.06)', r: 12 });
    D.circle(ctx, P.x + 50, y + 35, 14, { fill: i === active ? withAlpha(b, 0.3) : 'rgba(255,255,255,0.06)', stroke: withAlpha(b, on ? 0.65 : 0.2), lw: 1.5 });
    D.text(ctx, `0${i + 1}`, P.x + 50, y + 40, { size: 10, family: 'mono', weight: 700, color: i === active ? '#fff' : on ? b : 'rgba(206,222,244,0.5)', align: 'center' });
    D.text(ctx, st.t, P.x + 76, y + 28, { size: 13.4, family: 'display', weight: 600, color: on ? '#f6f9fd' : 'rgba(232,242,254,0.6)' });
    D.text(ctx, st.s, P.x + 76, y + 50, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  });
  D.text(ctx, 'ISS’ten fırlatma: küçük hava kilidi / robot kol ile daha düşük ayrılma hızı ve düzenli zamanlama.', P.x + 26, P.y + 516, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  D.text(ctx, 'Fırlatma şirketi güvenlik ve arayüz kurallarını (CDS uyumu) denetler.', P.x + 26, P.y + 538, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.5)' });
}

// --- s4 Üniversite takımları -------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Üniversite Takımları ve Yeni Uzay Ekosistemi', '2003’te ilk öğrenci CubeSat’lerinden bugün yüzlerce üniversite görevine: uzay artık sınıfta öğreniliyor.');
  // Sol: mini Dünya ve görev yörüngeleri
  const L = { x: 70, y: 186, w: 830, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'ÜNİVERSİTE VE YENİ UZAY GÖREVLERİ · ŞEMATİK', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const cx = L.x + 410, cy = L.y + 286, R = 74;
  for (let k = 0; k < 3; k++) {
    const rr = R * (1.55 + k * 0.55);
    D.circle(ctx, cx, cy, rr, { stroke: withAlpha(k === 0 ? '#f6b64e' : k === 1 ? b : a, 0.28), lw: 1.4, dash: [4, 6] });
  }
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.08, tilt: -0.22, sunAngle: -0.5 + 0.15 * Math.sin(t * 0.1), accent: a, accent2: b });
  // Görev noktaları
  const missions = [
    { n: 'DTUsat-1', y: '2003', c: '#5ad7e8', r: 1.55, sp: 0.55, ph: 0.2 },
    { n: 'CUTE-I', y: '2003', c: '#8fb4ff', r: 1.55, sp: 0.55, ph: 2.3 },
    { n: 'COMPASS-1', y: '2008', c: '#6ee7a8', r: 2.1, sp: 0.4, ph: 4.1 },
    { n: 'ITUpSAT1', y: '2009', c: '#f6b64e', r: 2.1, sp: 0.4, ph: 0.9 },
    { n: 'AAUSAT3', y: '2013', c: '#6c8cff', r: 2.65, sp: 0.3, ph: 3.0 },
    { n: 'Grizu-263A', y: '2022', c: '#c4b5fd', r: 2.65, sp: 0.3, ph: 5.4 },
  ];
  const markers = [];
  missions.forEach((m, i) => {
    const ang = t * m.sp + m.ph;
    const rr = R * m.r;
    const x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr * 0.55;
    markers.push({ x, y, m });
    D.circle(ctx, x, y, 8 + 2 * Math.sin(t * 3 + i), { fill: withAlpha(m.c, 0.22), stroke: withAlpha(m.c, 0.6), lw: 1.2 });
    D.glowDot(ctx, x, y, 3.4, m.c, 10, 0.95);
  });
  // Etiketler (sabit konumda, scheduled highlight)
  const active = Math.floor(mod(t * 0.25, missions.length));
  markers.forEach((mk, i) => {
    if (i !== active && i % 2 !== active % 2) return;
    D.tag(ctx, mk.x, mk.y - 22, `${mk.m.n} · ${mk.m.y}`, { color: '#07101a', bg: mk.m.c, size: 9.4, weight: 700, upper: false, align: 'center', alpha: i === active ? 1 : 0.72 });
  });
  // Yer istasyonu bağlantısı
  D.line(ctx, L.x + 110, L.y + 448, markers[active].x, markers[active].y, { color: withAlpha(b, 0.35), lw: 1.5, dash: [4, 6] });
  O.drawDish(ctx, L.x + 110, L.y + 448, 1.1, { color: b, color2: a, rot: -0.75 });
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.6 + k / 3, 1); D.circle(ctx, L.x + 118, L.y + 412, 12 + ph * 36, { stroke: withAlpha(b, (1 - ph) * 0.35), lw: 1.4 }); }
  D.text(ctx, 'üniversite yer istasyonu', L.x + 110, L.y + 496, { size: 10.2, family: 'mono', weight: 600, color: b, align: 'center' });
  D.text(ctx, 'öğrenciler tasarım, test, fırlatma, yer istasyonu ve veri analizinin tamamını yaşar', L.x + 24, L.y + 528, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ panel: zaman çizelgesi
  const P = { x: 930, y: 178, w: 610, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'KİLOMETRE TAŞLARI', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const tl = [
    { y: '2003', t: 'DTUsat-1 & CUTE-I', s: 'ilk öğrenci CubeSat’leri (Rokot)' },
    { y: '2008', t: 'COMPASS-1', s: 'Almanya · FH Aachen 1U' },
    { y: '2009', t: 'ITUpSAT1', s: 'Türkiye’nin ilk üniversite uydusu (İTÜ)' },
    { y: '2013', t: 'AAUSAT3', s: 'Aalborg · AIS yükü ile 1U' },
    { y: '2019+', t: 'Yeni Uzay takımyıldızları', s: 'Planet Labs, Starlink, OneWeb' },
    { y: '2022', t: 'Grizu-263A', s: 'Zonguldak BEÜ · PocketQube 5 cm' },
  ];
  tl.forEach((it, i) => {
    const yy = P.y + 62 + i * 78, on = i === active || (i === 4 && active === 5);
    D.panel(ctx, P.x + 24, yy, P.w - 48, 68, { fill: on ? D.mix('#0a1222', b, 0.09) : 'rgba(255,255,255,0.026)', stroke: on ? withAlpha(b, 0.34) : 'rgba(255,255,255,0.06)', r: 12 });
    D.line(ctx, P.x + 50, yy + 12, P.x + 50, yy + 56, { color: withAlpha(b, 0.4), lw: 2 });
    D.circle(ctx, P.x + 50, yy + 34, 5, { fill: on ? b : 'rgba(206,222,244,0.35)' });
    D.text(ctx, it.y, P.x + 70, yy + 30, { size: 12.4, family: 'mono', weight: 700, color: b });
    D.text(ctx, it.t, P.x + 142, yy + 30, { size: 14, family: 'display', weight: 600, color: on ? '#f6f9fd' : 'rgba(236,244,253,0.82)' });
    D.text(ctx, it.s, P.x + 142, yy + 52, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  });
  D.text(ctx, 'Açık kaynak tasarımlar ve üniversite istasyonları bilgiyi kuşaklar arasında hızla yayar.', P.x + 26, P.y + 548, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
}

// --- s5 Maliyet ve deorbit ---------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Maliyet, Erişim ve Yörünge Sorumluluğu', 'Küçük uydu maliyeti düşürdü; karşılığında alçak yörüngede 5 yıl içinde yörüngeden çıkma sorumluluğu geldi.');
  // Sol: maliyet ve süre karşılaştırması
  const L = { x: 70, y: 186, w: 730, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'MALİYET VE SÜRE · BÜYÜKLÜK MERKEBİ (MERCEBE)', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.0 });
  const bars = [
    { l: 'Üniversite 3U', v: 0.3, txt: '≈ $0,1–0,5 M', c: '#6ee7a8' },
    { l: 'Ticari 3U / 6U takım', v: 15, txt: '≈ $5–30 M', c: '#5ad7e8' },
    { l: 'Büyük GEO uydu', v: 250, txt: '≈ $100–400 M', c: '#f6b64e' },
  ];
  bars.forEach((bar, i) => {
    const yy = L.y + 82 + i * 86;
    D.text(ctx, bar.l, L.x + 28, yy + 16, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.86)' });
    D.text(ctx, bar.txt, L.x + L.w - 28, yy + 16, { size: 12.8, family: 'mono', weight: 700, color: bar.c, align: 'right' });
    D.roundRect(ctx, L.x + 28, yy + 30, L.w - 56, 18, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const w = (L.w - 56) * clamp((Math.log10(bar.v + 0.3) - Math.log10(0.15)) / 3.3, 0.05, 1) * (0.97 + 0.03 * Math.sin(t * 2 + i));
    const grad = ctx.createLinearGradient(L.x + 28, 0, L.x + 28 + w, 0); grad.addColorStop(0, withAlpha(bar.c, 0.5)); grad.addColorStop(1, withAlpha(bar.c, 0.9));
    D.roundRect(ctx, L.x + 28, yy + 30, w, 18, 8); ctx.fillStyle = grad; ctx.fill();
  });
  // Süre karşılaştırması
  const ty = L.y + 348;
  D.text(ctx, 'FİKİRDEN YÖRÜNGEYE SÜRE', L.x + 28, ty, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.6 });
  const times = [
    { l: 'Üniversite CubeSat', v: 2.5, c: '#6ee7a8', txt: '2–4 yıl' },
    { l: 'Büyük haberleşme uydusu', v: 10, c: '#f6b64e', txt: '8–12 yıl' },
  ];
  times.forEach((it, i) => {
    const yy = ty + 22 + i * 44;
    D.text(ctx, it.l, L.x + 28, yy + 16, { size: 11.6, family: 'mono', color: 'rgba(226,238,252,0.8)' });
    D.roundRect(ctx, L.x + 220, yy + 4, 300, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, L.x + 220, yy + 4, 300 * (it.v / 12) * (0.97 + 0.03 * Math.sin(t * 2 + i)), 14, 7); ctx.fillStyle = withAlpha(it.c, 0.82); ctx.fill();
    D.text(ctx, it.txt, L.x + L.w - 28, yy + 16, { size: 11.8, family: 'mono', weight: 600, color: it.c, align: 'right' });
  });
  D.panel(ctx, L.x + 24, L.y + 458, L.w - 48, 64, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'Hazır ticari bileşenler (COTS), ortak fırlatma ve standart arayüzler maliyeti birkaç mertebe düşürdü.', L.x + 40, L.y + 482, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.72)' });
  D.text(ctx, 'Ancak binlerce küçük uydu enkaz riskini büyüttü: sorumluluk artık tasarımın parçası.', L.x + 40, L.y + 504, { size: 10.8, family: 'mono', color: 'rgba(255,180,150,0.8)' });

  // Sağ: deorbit sarmalı
  const P = { x: 840, y: 178, w: 700, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'YÖRÜNGEDEN ÇIKMA: SPİRAL ALÇALMA VE YANMA', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const cx = P.x + 350, cy = P.y + 310, R = 62;
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.06, tilt: -0.22, sunAngle: -0.4 + 0.15 * Math.sin(t * 0.1), accent: a, accent2: b });
  // Sarmal yörünge (alçalma)
  const cyc = mod(t / 14, 1);
  const pts = [];
  const turns = 3.2;
  for (let i = 0; i <= 200; i++) {
    const s = i / 200;
    const rr = R * (1.72 - s * 0.66); // 1.72R → 1.06R
    const ang = s * TAU * turns - t * 0.1;
    pts.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr]);
  }
  D.polygon(ctx, pts, { fill: null, closed: false, stroke: withAlpha(b, 0.44), lw: 1.8, dash: [5, 5] });
  const si = Math.floor(cyc * 199);
  const [sx, sy] = pts[si];
  O.drawSat(ctx, sx, sy, 0.42, { color: '#f6b64e', color2: b, rot: si * 0.08, t });
  if (cyc > 0.9) {
    const burn = (cyc - 0.9) / 0.1;
    D.glowDot(ctx, pts[199][0], pts[199][1], 8 * (1 - burn) + 3, '#ffb454', 26, 1 - burn * 0.5);
    for (let i = 0; i < 8; i++) D.circle(ctx, pts[199][0] + (rand(i) - 0.5) * 60 * burn, pts[199][1] + (rand(i * 2) - 0.5) * 50 * burn, 2.6 * (1 - burn), { fill: '#ff9b6a', alpha: 0.8 * (1 - burn) });
  }
  D.text(ctx, '550 km LEO → atmosferde yanma', cx, cy + R * 2.02, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.78)', align: 'center' });
  // Kurallar
  const rules = [
    { t: 'FCC (2022) · LEO', s: 'Görev sonu 5 yıl içinde yörüngeden çıkma zorunluluğu', c: '#6ee7a8' },
    { t: 'IADC · 25 yıl kılavuzu', s: 'Pasif deorbit veya güvenli mezarlık yörüngesi', c: b },
    { t: 'ISO 24113', s: 'Enkaz azaltma tasarım ve işletme gereklilikleri', c: a },
  ];
  rules.forEach((r, i) => {
    const yy = P.y + 70 + i * 66;
    D.panel(ctx, P.x + 22, yy, 248, 56, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(r.c, 0.24), r: 10 });
    D.text(ctx, r.t, P.x + 36, yy + 21, { size: 10.4, family: 'mono', weight: 700, color: r.c });
    D.text(ctx, r.s, P.x + 36, yy + 41, { size: 9.4, family: 'mono', color: 'rgba(212,226,246,0.68)', maxWidth: 222 });
  });
  D.text(ctx, 'Tasarımın ilk gününden itibaren sürükleme ömrü, drag sail veya itki düşünülmelidir.', P.x + 26, P.y + 538, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
