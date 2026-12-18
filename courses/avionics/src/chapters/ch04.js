// Bölüm 04 — Krimp: Görünmeyen Kusursuz Bağ (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Krimp mi, Lehim mi?', 'Lehim özel durumların, krimp ise modern aviyonik harness üretiminin standardıdır. Fark; ısı yerine kontrollü plastik deformasyonla kurulan gaz geçirmez bağdır.');
  const onL = ep(u, 0.02, 0.14), onR = ep(u, 0.34, 0.48);

  // SOL: LEHİM
  D.panel(ctx, 78, 204, 700, 446, { r: 22, fill: 'rgba(24,14,10,0.55)', stroke: 'rgba(251,146,60,0.26)', alpha: 0.42 + 0.58 * onL });
  D.text(ctx, 'LEHİM · ÖZEL DURUM', 102, 236, { size: 11.5, family: 'mono', weight: 700, color: '#fb923c', ls: 1.2 });
  D.text(ctx, 'hermetik geçiş · onaylı onarım · ekran kovanı', 102, 258, { size: 11, color: 'rgba(255,220,196,0.62)' });
  // havya
  ctx.save(); ctx.globalAlpha = onL;
  ctx.translate(168, 320); ctx.rotate(0.52);
  D.roundRect(ctx, -10, -14, 120, 28, 8); ctx.fillStyle = '#2c3b54'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.roundRect(ctx, 118, -6, 52, 12, 4); ctx.fillStyle = '#b7c4d8'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(170, -6); ctx.lineTo(224, -2); ctx.lineTo(224, 2); ctx.lineTo(170, 6); ctx.closePath(); ctx.fillStyle = '#ffb45e'; ctx.fill();
  ctx.restore();
  // ısı dalgaları
  ctx.save(); ctx.globalAlpha = onL * 0.75; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i / 3) % 1;
    ctx.globalAlpha = onL * (1 - ph) * 0.8;
    ctx.beginPath(); ctx.moveTo(382 + i * 18, 430 - ph * 34);
    ctx.quadraticCurveTo(374 + i * 18, 416 - ph * 34, 384 + i * 18, 402 - ph * 34); ctx.stroke();
  }
  ctx.restore();
  // lehimli bağlantı (solder cup)
  K.cableSeg(ctx, 130, 462, 322, 462, { color: '#1e2c44', core: '#e0a15e', w: 34, strands: 7, alpha: onL });
  // yalıtım içine yürüyen lehim (wicking)
  ctx.save(); ctx.globalAlpha = onL;
  D.roundRect(ctx, 290, 444, 46, 36, 6); ctx.fillStyle = 'rgba(251,146,60,0.35)'; ctx.fill();
  D.roundRect(ctx, 352, 436, 96, 52, 8); ctx.fillStyle = '#2a364c'; ctx.fill(); ctx.strokeStyle = '#c9d6ea'; ctx.lineWidth = 1.8; ctx.stroke();
  D.circle(ctx, 408, 462, 18, { fill: '#aab7cc' });
  D.circle(ctx, 408, 462, 11, { fill: '#e9eef5' });
  D.text(ctx, 'lehim yalıtıma yürüdü', 320, 418, { size: 10.5, family: 'mono', weight: 600, color: '#fdba74', align: 'center' });
  ctx.restore();
  D.arrow(ctx, 370, 404, 318, 440, { color: '#fb923c', lw: 2, head: 7, alpha: onL });
  const risks = ['Isı yalıtımı geriye büzer', 'İletken sertleşir, titreşimde kırılır', 'Flux kalıntısı korozyon yapar', 'Operatör becerisine çok duyarlı'];
  risks.forEach((r, i) => {
    const ap = ep(u, 0.1 + i * 0.05, 0.2 + i * 0.05);
    D.circle(ctx, 122, 532 + i * 26, 7, { fill: 'rgba(251,146,60,0.16)', stroke: '#fb923c', lw: 1.6, alpha: ap });
    D.text(ctx, '!', 122, 536 + i * 26, { size: 10, weight: 800, color: '#fb923c', align: 'center', alpha: ap });
    D.text(ctx, r, 140, 537 + i * 26, { size: 13, color: 'rgba(255,226,206,0.82)', alpha: ap });
  });

  // SAĞ: KRİMP
  D.panel(ctx, 810, 204, 712, 446, { r: 22, fill: 'rgba(8,22,18,0.55)', stroke: 'rgba(52,211,153,0.26)', alpha: 0.42 + 0.58 * onR });
  D.text(ctx, 'KRİMP · STANDART', 834, 236, { size: 11.5, family: 'mono', weight: 700, color: '#34d399', ls: 1.2 });
  D.text(ctx, 'kontrollü plastik deformasyon → gaz geçirmez metal-metal bağ', 834, 258, { size: 11, color: 'rgba(196,244,226,0.62)' });
  ctx.save(); ctx.globalAlpha = onR;
  // tel + kontak
  K.cableSeg(ctx, 850, 362, 1040, 362, { color: '#1e2c44', core: '#e0a15e', w: 38, strands: 7 });
  K.contact(ctx, 1084, 362, { len: 236, h: 40, color: '#dfb866' });
  // sıkıştırma okları
  const sq = 0.5 + 0.5 * Math.sin(t * 3.4);
  [[1228, 304], [1262, 304], [1296, 304]].forEach(([x, y], i) => {
    D.arrow(ctx, x, y - 18 - sq * 8, x, y + 16, { color: '#34d399', lw: 3.4, head: 9 });
  });
  D.tag(ctx, 1262, 286, 'KRİMP KUVVETİ', { color: '#d1fae5', bg: 'rgba(8,22,18,0.9)', border: 'rgba(52,211,153,0.4)', size: 10, align: 'center' });
  D.tag(ctx, 1132, 420, 'gaz geçirmez bağ · düşük direnç', { color: '#d1fae5', bg: 'rgba(52,211,153,0.11)', border: 'rgba(52,211,153,0.35)', size: 10.5, align: 'center' });
  ctx.restore();
  const pros = ['Tekrarlanabilir: alet + pozisyoner + seçici ayar', 'Hızlı ve sahada denetlenebilir', 'Kesit ve çekme testiyle kanıtlanabilir', 'Soğuk kaynak benzeri kararlı temas'];
  pros.forEach((r, i) => {
    const ap = ep(u, 0.4 + i * 0.05, 0.52 + i * 0.05);
    D.circle(ctx, 854, 522 + i * 26, 8, { fill: 'rgba(52,211,153,0.16)', stroke: '#34d399', lw: 1.6, alpha: ap });
    D.text(ctx, '✓', 854, 526 + i * 26, { size: 10, weight: 800, color: '#34d399', align: 'center', alpha: ap });
    D.text(ctx, r, 872, 527 + i * 26, { size: 13, color: 'rgba(214,248,236,0.86)', alpha: ap });
  });

  // ALT şerit
  D.panel(ctx, 78, 666, 1444, 60, { r: 16, fill: 'rgba(9,15,27,0.84)', stroke: 'rgba(255,255,255,0.09)' });
  D.text(ctx, 'SONUÇ', 102, 703, { size: 10.5, family: 'mono', weight: 700, color: b, ls: 1.2 });
  D.text(ctx, 'Modern aviyonik harness üretiminde krimp standarttır; lehim yalnızca onaylı özel durumlarda ve ayrı işlem standardıyla (J-STD-001 / ECSS-Q-ST-70-08) uygulanır.', 178, 703, { size: 12.6, color: 'rgba(226,238,251,0.82)' });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Aletin Anatomisi', 'Krimp aleti sıradan bir pense değildir: mandal tam çevrimi zorlar, pozisyoner kontağı ortalar, seçici ayar krimp derinliğini belirler.');
  D.panel(ctx, 78, 204, 826, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KALİBRE EDİLMİŞ KRİMP ALETİ (ŞEMATİK)', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });

  ctx.save();
  // gövde
  const bodyG = ctx.createLinearGradient(0, 286, 0, 440); bodyG.addColorStop(0, '#3d4c64'); bodyG.addColorStop(0.5, '#1d293c'); bodyG.addColorStop(1, '#121b2b');
  D.roundRect(ctx, 330, 292, 314, 148, 22); ctx.fillStyle = bodyG; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.6); ctx.lineWidth = 2.2; ctx.stroke();
  D.roundRect(ctx, 350, 312, 150, 42, 10); ctx.fillStyle = 'rgba(5,10,18,0.5)'; ctx.fill();
  D.text(ctx, 'ÇERÇEVE', 372, 339, { size: 13, family: 'mono', weight: 700, color: '#dbe8fa', ls: 0.8 });
  // kafa / indentör bölgesi
  D.circle(ctx, 546, 366, 54, { fill: '#0b1322', stroke: withAlpha(a, 0.65), lw: 2.2 });
  // indentörler
  [[0, -1], [0, 1], [-1, 0]].forEach(([dx, dy]) => {
    const xx = 546 + dx * 27, yy = 366 + dy * 27;
    ctx.fillStyle = '#facc15';
    if (dy !== 0) { ctx.beginPath(); ctx.moveTo(xx - 9, yy - dy * 12); ctx.lineTo(xx + 9, yy - dy * 12); ctx.lineTo(xx, yy + dy * 2); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(xx - dx * 12, yy - 9); ctx.lineTo(xx - dx * 12, yy + 9); ctx.lineTo(xx + dx * 2, yy); ctx.closePath(); ctx.fill(); }
  });
  // pozisyoner
  D.roundRect(ctx, 596, 326, 116, 82, 12); ctx.fillStyle = '#243248'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.85); ctx.lineWidth = 2.2; ctx.stroke();
  D.text(ctx, 'POZİSYONER', 654, 346, { size: 9.2, family: 'mono', weight: 700, color: b, align: 'center', ls: 0.6 });
  // kontak + tel
  K.contact(ctx, 648, 376, { len: 132, h: 24, color: '#dfb866' });
  K.wire(ctx, [[780, 376], [876, 376]], { color: '#25324a', w: 16 });
  // seçici ayar kadranı
  D.circle(ctx, 400, 430, 38, { fill: '#0b1322', stroke: withAlpha(a, 0.85), lw: 2.4 });
  for (let i = 0; i < 8; i++) {
    const ang = -Math.PI * 0.75 + i * (Math.PI * 1.5 / 7);
    const xx = 400 + Math.cos(ang) * 26, yy = 430 + Math.sin(ang) * 26;
    D.text(ctx, String(i + 1), xx, yy + 3.5, { size: 9.5, family: 'mono', weight: 700, color: i === 3 ? a : 'rgba(210,226,246,0.6)', align: 'center' });
  }
  // seçici ibre
  const sa = -Math.PI * 0.75 + 3 * (Math.PI * 1.5 / 7);
  D.arrow(ctx, 400, 430, 400 + Math.cos(sa) * 24, 430 + Math.sin(sa) * 24, { color: a, lw: 2.4, head: 7 });
  D.circle(ctx, 400, 430, 5, { fill: a });
  // mandal dişlisi
  ctx.fillStyle = '#9fb3d0';
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(500, 492 + i * 0, 0, 0, TAU); }
  D.circle(ctx, 512, 468, 24, { fill: '#101a2b', stroke: '#9fb3d0', lw: 2 });
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * TAU;
    D.line(ctx, 512 + Math.cos(ang) * 24, 468 + Math.sin(ang) * 24, 512 + Math.cos(ang) * 31, 468 + Math.sin(ang) * 31, { color: '#9fb3d0', lw: 3 });
  }
  // kollar
  D.line(ctx, 466, 470, 286, 684, { color: '#22314a', lw: 34, cap: 'round' });
  D.line(ctx, 616, 440, 760, 684, { color: '#22314a', lw: 34, cap: 'round' });
  D.line(ctx, 466, 470, 286, 684, { color: withAlpha(b, 0.55), lw: 3, cap: 'round' });
  D.line(ctx, 616, 440, 760, 684, { color: withAlpha(a, 0.55), lw: 3, cap: 'round' });
  // yay
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(394, 590);
  for (let i = 0; i < 8; i++) ctx.lineTo(399 + i * 4.5, 590 + (i % 2 ? 9 : -9));
  ctx.lineTo(450, 590); ctx.stroke();
  ctx.restore();

  // calloutlar
  const cals = [
    { x: 104, y: 304, label: 'MANDAL (RATCHET)', sub: 'tam çevrim tamamlanmadan açılmaz', to: [498, 462], c: a },
    { x: 104, y: 608, label: 'KAVRAMA KOLU', sub: 'ergonomik kuvvet aktarımı', to: [310, 662], c: '#9fb3d0' },
    { x: 836, y: 292, label: 'POZİSYONER', sub: 'kontağa özgü · krimp bölgesini ortalar', to: [708, 338], c: b, align: 'right' },
    { x: 704, y: 476, label: 'SEÇİCİ AYAR 1–8', sub: 'tel kesiti + kontak yuvası → krimp derinliği', to: [444, 438], c: a },
  ];
  cals.forEach((c, i) => {
    const ap = ep(u, 0.06 + i * 0.08, 0.2 + i * 0.08);
    K.callout(ctx, c.x, c.y, c.label, { color: c.c, to: c.to, alpha: ap, size: 11.4 });
    const tw = D.measureText(ctx, c.sub, { size: 10.2, family: 'mono' });
    D.text(ctx, c.sub, c.align === 'right' ? c.x : c.x, c.y + 21, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.55)', align: c.align === 'right' ? 'right' : 'left', alpha: ap });
  });

  // SAĞ: kontrol noktaları
  D.panel(ctx, 928, 204, 594, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'DOĞRULANMIŞ PROSESİN DÖRT ŞARTI', 952, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const reqs = [
    ['01', 'DOĞRU KONTAK + TEL', 'Kontak krimp yuvası, kablo AWG’si ve iletken sınıfıyla eşleşir.', b],
    ['02', 'DOĞRU POZİSYONER', 'Kontak tipine özgü; krimp yuvası indentörlerin tam ortasında.', a],
    ['03', 'DOĞRU SEÇİCİ AYAR', 'Pozisyoner plakasındaki tabloya göre; kilitlenir ve kayıt altına alınır.', '#c084fc'],
    ['04', 'KALİBRE ALET + MASTAR', 'Go/No-Go mastarıyla periyodik doğrulama; mandal hasarsız olmalı.', '#6ee7a8'],
  ];
  reqs.forEach(([n, ti, su, c], i) => {
    const y = 268 + i * 86;
    const ap = ep(u, 0.12 + i * 0.08, 0.26 + i * 0.08);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, 954, y, 542, 72, { r: 14, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.26) });
    D.text(ctx, n, 972, y + 42, { size: 20, family: 'display', weight: 600, color: c });
    D.text(ctx, ti, 1012, y + 30, { size: 13.2, family: 'display', weight: 600, color: '#f4f8fd', ls: 0.3 });
    D.text(ctx, su, 1012, y + 52, { size: 11, color: 'rgba(212,227,247,0.64)', maxWidth: 468 });
    ctx.restore();
  });
  // alt bilgi
  const indents = [
    ['4 OYUK', 'AFM8 / M22520/2-01 · 32–20 AWG', b],
    ['8 OYUK', 'AF8 / M22520/1-01 · 12–26 AWG', a],
    ['ALTIGEN', 'koaksiyel ekran · büyük kontak', '#c084fc'],
  ];
  indents.forEach(([ti, su, c], i) => {
    const x = 954 + i * 184, y = 636;
    D.panel(ctx, x, y, 174, 58, { r: 12, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.28) });
    D.text(ctx, ti, x + 12, 662, { size: 12, family: 'mono', weight: 700, color: c });
    D.text(ctx, su, x + 12, 680, { size: 8.9, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dört Oluk ve Bir Kesit', 'İyi krimpin sırrı kesittedir: teller boşluksuz, hiçbir tel dışarıda değil, yalıtım yuvanın hemen gerisinde ve yuvada hafif bir çan ağzı var.');
  const on = ep(u, 0.02, 0.14);
  // SOL: büyük kesit
  D.panel(ctx, 78, 204, 640, 344, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KRİMP KESİTİ · BÜYÜTÜLMÜŞ', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const cx = 366, cy = 382, R1 = 140, R2 = 106, Rc = 92;
  // dış kontak gövdesi
  ctx.save(); ctx.globalAlpha = on;
  const bg = ctx.createRadialGradient(cx - 50, cy - 60, 10, cx, cy, R1);
  bg.addColorStop(0, '#f4d58d'); bg.addColorStop(0.45, '#c99b42'); bg.addColorStop(1, '#7a5a1e');
  D.circle(ctx, cx, cy, R1, { fill: bg, stroke: '#ffe7ad', lw: 2.6 });
  D.circle(ctx, cx, cy, R2, { fill: '#0c1320', stroke: 'rgba(255,231,173,0.4)', lw: 1.6 });
  // bakır demet
  D.circle(ctx, cx, cy, Rc, { fill: '#2a1b0e', stroke: '#e0a15e', lw: 2 });
  // teller (sıkı paket)
  const strands = [[0, 0, 14]];
  for (let ring = 0; ring < 2; ring++) {
    const n = ring === 0 ? 6 : 11, rr = ring === 0 ? Rc * 0.35 : Rc * 0.67, pr = ring === 0 ? 10 : 9;
    for (let i = 0; i < n; i++) { const ang = (i / n) * TAU + ring * 0.25; strands.push([Math.cos(ang) * rr, Math.sin(ang) * rr, pr]); }
  }
  strands.forEach(([dx, dy, r]) => {
    const x = cx + dx, y = cy + dy;
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
    g.addColorStop(0, '#fff0d4'); g.addColorStop(0.55, '#e8ac6b'); g.addColorStop(1, '#965a28');
    D.circle(ctx, x, y, r, { fill: g, stroke: 'rgba(255,225,182,0.7)', lw: 1.2 });
  });
  // 4 indentör baskısı (kontak cidarına 4 çentik)
  const press = 0.5 + 0.5 * Math.sin(t * 2.2);
  for (let k = 0; k < 4; k++) {
    const ang = k * (Math.PI / 2);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
    // indent izi
    D.roundRect(ctx, R2 - 6, -13, 26 + press * 3, 26, 7); ctx.fillStyle = 'rgba(13,20,33,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 2; ctx.stroke();
    // ok
    D.arrow(ctx, R1 + 22, 0, R1 + 4, 0, { color: a, lw: 2.4, head: 8, alpha: 0.6 + 0.4 * press });
    ctx.restore();
  }
  ctx.restore();
  // etiketler
  K.callout(ctx, 96, 286, 'KONTAK GÖVDESİ', { color: a, to: [cx - R1 * 0.72, cy - R1 * 0.68], alpha: on, size: 10.6 });
  K.callout(ctx, 608, 286, '4 İNDENTÖR İZİ', { color: a, to: [cx + 96, cy - 54], alpha: on, size: 10.6, align: 'right' });
  K.callout(ctx, 96, 516, 'SIKI PAKETLENMİŞ BAKIR TELLER', { color: '#e0a15e', to: [cx - 64, cy + 64], alpha: on, size: 10.6 });
  K.callout(ctx, 608, 516, 'TEL DIŞARIDA DEĞİL', { color: '#6ee7a8', to: [cx + 96, cy + 66], alpha: on, size: 10.6, align: 'right' });

  // SAĞ: 3 sonuç kartı
  const outcomes = [
    { ti: 'İYİ KRİMP', c: '#6ee7a8', ok: true, lines: ['Simetrik 4/8 oyuk, çatlak yok', 'Teller boşluksuz; tel dışarıda değil', 'Bellmouth ve doğru yalıtım boşluğu'], icon: 'good' },
    { ti: 'AŞIRI KRİMP', c: '#fbbf24', ok: false, lines: ['Kontak cidarı aşırı incelmiş', 'Tel kesiti daralmış, çentik/kesilme', 'Kopma dayanımı düşer'], icon: 'over' },
    { ti: 'YETERSİZ KRİMP', c: '#fb7185', ok: false, lines: ['Teller arasında boşluk, gevşek temas', 'Yüksek direnç ve ısınma', 'Titreşimde zamanla açılma'], icon: 'under' },
  ];
  outcomes.forEach((o, i) => {
    const x = 742, y = 204 + i * 112, w = 780, h = 104;
    const ap = ep(u, 0.1 + i * 0.11, 0.24 + i * 0.11);
    ctx.save(); ctx.globalAlpha = 0.34 + 0.66 * ap;
    D.panel(ctx, x, y, w, h, { r: 18, fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(o.c, 0.26 + (o.ok ? 0.22 : 0)) });
    // mini kesit ikonu
    const mx = x + 58, my = y + h / 2;
    D.circle(ctx, mx, my, 34, { fill: '#c99b42', stroke: '#ffe7ad', lw: 1.6 });
    D.circle(ctx, mx, my, 24, { fill: '#2a1b0e' });
    if (o.icon === 'good') {
      for (let k = 0; k < 3; k++) { const an = k * TAU / 3; D.circle(ctx, mx + Math.cos(an) * 10, my + Math.sin(an) * 10, 8, { fill: '#e0a15e' }); }
    } else if (o.icon === 'over') {
      D.roundRect(ctx, mx - 25, my - 8, 50, 16, 4); ctx.fillStyle = '#c99b42'; ctx.fill();
      D.circle(ctx, mx, my, 8, { fill: '#e0a15e' });
      D.text(ctx, '!', mx + 26, my - 20, { size: 16, weight: 800, color: o.c, align: 'center' });
    } else {
      D.circle(ctx, mx - 9, my - 6, 8, { fill: '#e0a15e' });
      D.circle(ctx, mx + 10, my + 7, 8, { fill: '#e0a15e' });
      D.circle(ctx, mx - 4, my + 12, 6, { fill: 'rgba(251,113,133,0.65)' });
    }
    D.text(ctx, o.ti, x + 116, y + 32, { size: 17.5, family: 'display', weight: 600, color: o.c });
    D.circle(ctx, x + w - 32, y + 26, 12, { fill: withAlpha(o.c, 0.18), stroke: o.c, lw: 1.6 });
    D.text(ctx, o.ok ? '✓' : '✕', x + w - 32, y + 31, { size: 12, weight: 800, color: o.c, align: 'center' });
    o.lines.forEach((ln, k) => D.text(ctx, '•  ' + ln, x + 116, y + 54 + k * 19, { size: 11.8, color: 'rgba(220,233,249,0.82)' }));
    ctx.restore();
  });

  // ALT: boyuna kesit + etiketler
  D.panel(ctx, 78, 558, 1444, 170, { r: 18, fill: 'rgba(8,14,26,0.74)', stroke: 'rgba(255,255,255,0.08)' });
  const y = 662;
  K.cableSeg(ctx, 136, y, 462, y, { color: '#1e2c44', core: '#e0a15e', w: 38, strands: 7 });
  // yalıtımdan çıplak iletken
  K.cableSeg(ctx, 462, y, 586, y, { color: '#1e2c44', core: '#e0a15e', w: 28, strands: 7, insulation: false });
  // kontak
  K.contact(ctx, 586, y, { len: 330, h: 42, color: '#dfb866' });
  // bellmouth görünümü
  ctx.save(); ctx.strokeStyle = '#dfb866'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(596, y - 20); ctx.quadraticCurveTo(586, y - 18, 584, y - 28); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(596, y + 20); ctx.quadraticCurveTo(586, y + 18, 584, y + 28); ctx.stroke();
  ctx.restore();
  D.tag(ctx, 524, 606, 'YALITIM BOŞLUĞU', { color: b, bg: 'rgba(8,13,24,0.9)', border: withAlpha(b, 0.3), size: 10, align: 'center' });
  D.tag(ctx, 632, 606, 'BELLMOUTH', { color: a, bg: 'rgba(8,13,24,0.9)', border: withAlpha(a, 0.3), size: 10, align: 'center' });
  D.tag(ctx, 760, 704, 'KRİMP YUVASI', { color: a, bg: 'rgba(8,13,24,0.9)', border: withAlpha(a, 0.3), size: 10, align: 'center' });
  D.tag(ctx, 986, 606, 'DOLGU / GEÇİŞ', { color: '#94a3b8', bg: 'rgba(8,13,24,0.9)', border: 'rgba(148,163,184,0.3)', size: 10, align: 'center' });
  D.text(ctx, 'Soyulma boyu ve krimp yuvası kontak çizimine göre ölçülendirilir.', 116, 716, { size: 11.5, color: 'rgba(212,227,247,0.6)', alpha: ep(u, 0.2, 0.36) });
  D.text(ctx, 'Hiçbir tel dışarıda kalmamalı, kıvrılmamalı, kesilmemelidir.', 1484, 716, { size: 11.5, color: 'rgba(212,227,247,0.6)', align: 'right', alpha: ep(u, 0.2, 0.36) });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Çekme Testi ve Denetim', 'Çekme testi krimpin mekanik kanıtıdır. NASA-STD-8739.4 Tablo 12-1; 22 AWG için 57 N’dan 12 AWG için 459 N’a yükselen minimum dayanımlar tanımlar.');
  const data = [['22 AWG', 57], ['20 AWG', 92], ['18 AWG', 142], ['16 AWG', 183], ['14 AWG', 290], ['12 AWG', 459]];
  const idx = Math.min(data.length - 1, Math.floor(clamp(u / 0.82, 0, 0.999) * data.length));
  const [awg, minF] = data[idx];
  const applied = minF * (0.55 + 0.55 * clamp((u * 4) % 1, 0, 1));

  // SOL: çekme testi düzeneği + kabul/ret
  D.panel(ctx, 78, 204, 682, 520, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'ÇEKME TESTİ · YIKICI ÖRNEK', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  D.tag(ctx, 736, 236, `AKTİF: ${awg} · min ${minF} N`, { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.32), size: 9.8, align: 'right' });
  // üst sabit tutucu
  D.roundRect(ctx, 222, 268, 200, 42, 12); ctx.fillStyle = '#243248'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'SABİT TUTUCU', 322, 294, { size: 10.5, family: 'mono', weight: 700, color: '#dbe8fa', align: 'center' });
  D.line(ctx, 322, 310, 322, 332, { color: '#8ea3c2', lw: 4 });
  // kontak
  ctx.save(); ctx.translate(322, 366); ctx.rotate(Math.PI / 2); K.contact(ctx, -54, 0, { len: 108, h: 24, color: '#dfb866' }); ctx.restore();
  // tel aşağı doğru
  K.wire(ctx, [[322, 420], [322, 500]], { color: '#e0a15e', w: 7 });
  // hareketli tutucu
  D.roundRect(ctx, 222, 498, 200, 42, 12); ctx.fillStyle = '#243248'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'HAREKETLİ TUTUCU', 322, 524, { size: 10.5, family: 'mono', weight: 700, color: '#fff3dc', align: 'center' });
  D.arrow(ctx, 322, 550, 322, 574, { color: a, lw: 3.6, head: 10 });
  D.text(ctx, 'F', 342, 568, { size: 12, family: 'mono', weight: 700, color: a });
  // gösterge paneli
  D.panel(ctx, 478, 296, 256, 200, { r: 16, fill: 'rgba(3,8,15,0.92)', stroke: withAlpha(b, 0.35) });
  D.text(ctx, 'DİJİTAL GÖSTERGE', 496, 324, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 1 });
  D.text(ctx, `${Math.round(applied)} N`, 606, 380, { size: 40, family: 'display', weight: 600, color: '#f8fbff', align: 'center' });
  D.text(ctx, `uygulanan  /  min ${minF} N`, 606, 406, { size: 10.8, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  D.tag(ctx, 606, 440, applied >= minF ? 'GEÇER · bağ dayandı' : 'YÜKLENİYOR…', { color: applied >= minF ? '#07130d' : '#fff3dc', bg: applied >= minF ? '#6ee7a8' : 'rgba(255,255,255,0.08)', border: applied >= minF ? null : 'rgba(255,255,255,0.18)', size: 10.5, align: 'center', weight: 700 });
  D.text(ctx, 'Test hızı: 25,4 ± 6,3 mm/dak', 606, 476, { size: 9.6, family: 'mono', color: 'rgba(200,220,244,0.48)', align: 'center' });
  // kabul / ret kartları (sol panel içinde)
  const out = [
    ['KABUL', 'Kopma iletkenden veya krimp dışından olur; dayanım sınırı aşılır.', '#6ee7a8', '✓'],
    ['RET', 'Tel kontaktan sıyrılıp çıkar (pull-out) ya da dayanım sınırın altında kalır.', '#fb7185', '✕'],
  ];
  out.forEach(([ti, tx, c, ic], i) => {
    const y = 550 + i * 84, x = 102, w = 634, h = 74;
    D.panel(ctx, x, y, w, h, { r: 16, fill: 'rgba(8,14,26,0.84)', stroke: withAlpha(c, 0.34) });
    D.circle(ctx, x + 34, y + 37, 14, { fill: withAlpha(c, 0.18), stroke: c, lw: 1.8 });
    D.text(ctx, ic, x + 34, y + 43, { size: 14, weight: 800, color: c, align: 'center' });
    D.text(ctx, ti, x + 62, y + 28, { size: 13, family: 'display', weight: 700, color: c });
    D.text(ctx, tx, x + 62, y + 50, { size: 11.6, color: 'rgba(220,233,249,0.82)', maxWidth: w - 82 });
  });

  // SAĞ: min çekme kuvveti grafiği
  D.panel(ctx, 782, 204, 740, 520, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'NASA-STD-8739.4A TABLO 12-1 · MİNİMUM ÇEKME', 806, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const bx = 904, bwMax = 430, ry = 272, rh = 32, gap = 10;
  data.forEach(([lab, val], i) => {
    const y = ry + i * (rh + gap);
    const active = i === idx;
    const frac = val / 500;
    D.text(ctx, lab, 806, y + 22, { size: 12.5, family: 'mono', weight: 700, color: active ? a : 'rgba(222,234,249,0.72)' });
    D.roundRect(ctx, bx, y + 3, bwMax, rh - 6, 9); ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fill();
    const c = active ? a : (i >= 4 ? '#fb923c' : i >= 2 ? '#facc15' : b);
    D.roundRect(ctx, bx, y + 3, bwMax * frac, rh - 6, 9); ctx.fillStyle = withAlpha(c, active ? 0.92 : 0.38); ctx.fill();
    if (active) { ctx.save(); D.roundRect(ctx, bx, y + 3, bwMax * frac, rh - 6, 9); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); }
    D.text(ctx, `${val} N`, bx + bwMax * frac - 12, y + 23, { size: 12.5, family: 'mono', weight: 700, color: active && frac > 0.3 ? '#07101b' : '#f0f6ff', align: 'right' });
  });
  D.text(ctx, 'Tabloda olmayan kontak-iletken eşleşmelerinde minimum, iletkenin kopma dayanımının en az %60’ıdır.', 806, 570, { size: 10.8, color: 'rgba(208,224,246,0.62)', maxWidth: 692 });
  // denetim notları
  D.panel(ctx, 806, 598, 692, 104, { r: 14, fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'DENETİM · GÖRSEL + ÖLÇÜM', 826, 624, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.8 });
  const audit = ['Bellmouth var, yalıtım boşluğu doğru; yalıtım krimp yuvasına girmemiş', 'Tel telleri dışarıda değil, kesilmemiş; kontak yuvada kilitli', 'Çekme testi: kopma krimp dışından; kontak içinden sıyrılma yok'];
  audit.forEach((s, i) => { D.circle(ctx, 830, 644 + i * 19, 2.8, { fill: '#6ee7a8' }); D.text(ctx, s, 840, 648 + i * 19, { size: 10.4, color: 'rgba(218,242,232,0.82)' }); });
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
