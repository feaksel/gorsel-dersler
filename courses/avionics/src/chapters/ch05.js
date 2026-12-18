// Bölüm 05 — Kablo Hazırlığı ve Ekran Sonlandırma (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kablo Katmanlarını Açmak', 'Koaksiyel ve korumalı kablolar soğan gibi katman katman açılır. İç iletkene çentik atmak, ilk bakışta görünmeyen bir kopma davetiye çıkarır.');
  D.panel(ctx, 78, 204, 1444, 332, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KADEMELİ SIYIRMA · KOAKSİYEL / KORUMALI KABLO', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const y = 430;
  // kılıf
  const ap1 = ep(u, 0.02, 0.12), ap2 = ep(u, 0.14, 0.24), ap3 = ep(u, 0.26, 0.36), ap4 = ep(u, 0.38, 0.48);
  D.roundRect(ctx, 122, y - 42, 998, 84, 18); ctx.fillStyle = '#1a2740'; ctx.fill(); ctx.strokeStyle = withAlpha('#94a3b8', 0.5); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'DIŞ KILIF', 260, y + 5, { size: 12, family: 'mono', weight: 700, color: 'rgba(222,234,249,0.72)', align: 'center', ls: 1.2 });
  // örgü ekran
  ctx.save(); ctx.globalAlpha = ap2;
  D.roundRect(ctx, 1120, y - 35, 140, 70, 8); ctx.fillStyle = '#2a354a'; ctx.fill(); ctx.strokeStyle = '#dfe9fa'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.strokeStyle = 'rgba(223,233,250,0.55)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 18; i++) { const xx = 1122 + i * 8; ctx.beginPath(); ctx.moveTo(xx, y - 33); ctx.lineTo(xx + 16, y + 33); ctx.moveTo(xx + 16, y - 33); ctx.lineTo(xx, y + 33); ctx.stroke(); }
  ctx.restore();
  // dielektrik
  D.roundRect(ctx, 1260, y - 28, 120, 56, 8); ctx.fillStyle = '#e8eefc'; ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2; ctx.stroke();
  D.text(ctx, 'PTFE', 1320, y + 5, { size: 11, family: 'mono', weight: 700, color: '#1a2740', align: 'center' });
  // iç iletken
  ctx.save(); ctx.globalAlpha = ap4;
  D.roundRect(ctx, 1380, y - 9, 112, 18, 8); ctx.fillStyle = '#e0a15e'; ctx.fill();
  D.line(ctx, 1390, y, 1480, y, { color: 'rgba(255,236,200,0.6)', lw: 3, dash: [14, 8] });
  ctx.restore();
  // kesme noktaları
  [[1120, '01'], [1260, '02'], [1380, '03']].forEach(([x, n], i) => {
    D.line(ctx, x, y - 64, x, y + 64, { color: withAlpha(a, 0.6), lw: 1.4, dash: [4, 5] });
    D.circle(ctx, x, y - 64, 11, { fill: '#08111e', stroke: a, lw: 1.8 });
    D.text(ctx, n, x, y - 60, { size: 9.5, family: 'mono', weight: 700, color: a, align: 'center' });
  });
  // etiketler
  const labs = [
    ['DIŞ KILIF', 'aşınma · sıvı · alev', '#94a3b8', 560, 310],
    ['ÖRGÜ EKRAN', '360° gövdeye', '#dfe9fa', 1170, 310],
    ['DİELEKTRİK', 'empedans + yalıtım', b, 1288, 500],
    ['İÇ İLETKEN', 'çentik yok!', '#e0a15e', 1424, 500],
  ];
  labs.forEach(([ti, su, c, x, yy]) => {
    const ap = ep(u, 0.06 + (x > 1000 ? 0.2 : 0), 0.2 + (x > 1000 ? 0.2 : 0));
    D.text(ctx, ti, x, yy, { size: 12, family: 'mono', weight: 700, color: c, align: 'center', alpha: ap });
    D.text(ctx, su, x, yy + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center', alpha: ap });
  });
  // uyarı
  D.tag(ctx, 1498, 388, 'KONTROLLÜ SIYIRMA', { color: '#07101b', bg: a, size: 10.5, weight: 700, ls: 0.8, align: 'right' });
  D.tag(ctx, 102, 262, 'soyulan her katmanın boyu kontak + arka kapak çiziminden gelir', { color: 'rgba(226,238,252,0.78)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.2 });

  // ALT: 3 adım + riskler
  const steps = [
    ['01', 'KILIFI KES', 'Bıçak derinliği kılıfta kalır; örgüye ve dielektriğe dokunmaz.', b],
    ['02', 'EKRANI TOPLA', 'Örgü dağıtılmadan, telleri kesilmeden 360° klemp altına hazırlanır.', a],
    ['03', 'DİELEKTRİK + İLETKEN', 'Lazer veya kontrollü sıyırma; iç iletkende çentik, tel kesilmesi yok.', '#6ee7a8'],
  ];
  steps.forEach(([n, ti, su, c], i) => {
    const x = 78 + i * 360, y2 = 556, w = 336;
    const ap = ep(u, 0.34 + i * 0.08, 0.48 + i * 0.08);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, x, y2, w, 168, { r: 18, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(c, 0.28) });
    D.text(ctx, n, x + 20, y2 + 40, { size: 24, family: 'display', weight: 600, color: c });
    D.text(ctx, ti, x + 64, y2 + 36, { size: 15, family: 'display', weight: 600, color: '#f5f9fe' });
    D.paragraph(ctx, su, x + 20, y2 + 76, w - 40, { size: 12.4, color: 'rgba(220,233,249,0.78)', lh: 1.55, maxLines: 4 });
    ctx.restore();
  });
  D.panel(ctx, 1166, 556, 356, 168, { r: 18, fill: 'rgba(24,12,16,0.6)', stroke: 'rgba(251,113,133,0.3)', alpha: 0.34 + 0.66 * ep(u, 0.46, 0.6) });
  D.text(ctx, 'RİSKLER', 1188, 590, { size: 11, family: 'mono', weight: 700, color: '#fb7185', ls: 1.1 });
  ['İç iletkende çentik → yorulma çatlağı', 'Örgü tellerinin bir kısmının kesilmesi', 'PTFE soğuk akma / dielektrik ezilmesi', 'Sıyırma boyu yanlış → yalıtım krimpe girer'].forEach((r, i) => {
    D.text(ctx, '•  ' + r, 1188, 620 + i * 24, { size: 11.6, color: 'rgba(255,214,220,0.84)', alpha: ep(u, 0.5 + i * 0.04, 0.62 + i * 0.04) });
  });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('360 Derece Ekran Bağlantısı', 'Ekran akımı konnektör gövdesine düşük empedansla akmalıdır. Pigtail DC’de 0 Ω görünür; 100 MHz’de 25 mm’lik tel yaklaşık 16 Ω’luk endüktans demektir.');
  const onL = ep(u, 0.02, 0.14), onR = ep(u, 0.3, 0.44);
  // SOL: 360°
  D.panel(ctx, 78, 204, 704, 360, { r: 22, fill: 'rgba(8,22,20,0.55)', stroke: 'rgba(110,231,168,0.26)', alpha: 0.42 + 0.58 * onR });
  D.text(ctx, '360° ARKA KAPAK · DOĞRU', 102, 236, { size: 12, family: 'mono', weight: 700, color: '#6ee7a8', ls: 1.2 });
  // kablo
  K.cableSeg(ctx, 112, 388, 382, 388, { color: '#25324a', core: '#e0a15e', w: 86, strands: 7, alpha: onR });
  // iç iletkenler devam
  D.line(ctx, 382, 372, 710, 372, { color: '#e0a15e', lw: 5, alpha: onR });
  D.line(ctx, 382, 400, 710, 400, { color: '#5ad7e8', lw: 4, alpha: onR });
  // yayılan örgü
  ctx.save(); ctx.globalAlpha = onR;
  for (let i = 0; i < 13; i++) {
    const oy = -37 + i * 6.2;
    ctx.strokeStyle = i % 2 ? '#dfe9fa' : 'rgba(190,208,236,0.8)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(380, 388 + oy); ctx.bezierCurveTo(444, 388 + oy, 470, 334 + i * 9, 534, 334 + i * 9); ctx.stroke();
  }
  D.roundRect(ctx, 520, 316, 64, 144, 10); ctx.fillStyle = '#101b2d'; ctx.fill(); ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 2.4; ctx.stroke();
  D.roundRect(ctx, 536, 330, 32, 116, 6); ctx.strokeStyle = 'rgba(223,233,250,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  D.text(ctx, '360°', 552, 384, { size: 21, family: 'display', weight: 600, color: '#eefbf4', align: 'center' });
  D.text(ctx, 'KLEMP', 552, 406, { size: 9, family: 'mono', weight: 700, color: '#bfe9d4', align: 'center' });
  // gürültü akımı gövdeye
  ctx.save(); ctx.globalAlpha = onR;
  [[650, 300], [676, 322], [684, 350]].forEach(([ex, ey], k) => {
    ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(588, 388); ctx.quadraticCurveTo(632, 388 - k * 10, ex, ey); ctx.stroke();
  });
  ctx.restore();
  [[[590, 388], [640, 366], [678, 320]], [[590, 388], [644, 388], [684, 350]]].forEach((pts, k) => {
    K.pulseDot(ctx, pts, mod(t * 0.5 + k * 0.45, 1), '#6ee7a8', { r: 4, glow: 14, alpha: onR });
  });
  D.tag(ctx, 104, 478, 'HF gürültü akımı gövdeye akar · iç iletkenler korunur', { color: '#d8ffe9', bg: 'rgba(110,231,168,0.1)', border: 'rgba(110,231,168,0.34)', size: 11, alpha: onR });
  D.tag(ctx, 104, 514, 'MIL-STD-464C: ekran → gövde ≤ 15 mΩ hedefi', { color: 'rgba(206,246,229,0.8)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.5, alpha: onR });

  // SAĞ: pigtail (yanlış)
  D.panel(ctx, 818, 204, 704, 360, { r: 22, fill: 'rgba(24,10,16,0.55)', stroke: 'rgba(251,113,133,0.26)', alpha: 0.42 + 0.58 * onL });
  D.text(ctx, 'PIGTAIL · YANLIŞ', 842, 236, { size: 12, family: 'mono', weight: 700, color: '#fb7185', ls: 1.2 });
  K.cableSeg(ctx, 850, 388, 1010, 388, { color: '#25324a', core: '#e0a15e', w: 86, strands: 7, alpha: onL });
  D.line(ctx, 1010, 372, 1370, 372, { color: '#e0a15e', lw: 5, alpha: onL });
  D.line(ctx, 1010, 400, 1370, 400, { color: '#5ad7e8', lw: 4, alpha: onL });
  // örgü -> tek tel
  ctx.save(); ctx.globalAlpha = onL; ctx.strokeStyle = '#dfe9fa'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = '#fb7185'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(1008, 388); ctx.bezierCurveTo(1078, 388, 1060, 286, 1146, 286); ctx.stroke(); ctx.restore();
  D.circle(ctx, 1154, 286, 11, { fill: '#1a2234', stroke: '#dfe9fa', lw: 2.4 });
  // bobin + etiket
  ctx.save(); ctx.globalAlpha = onL; ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 3.2;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(1066 + i * 16, 270, 10, Math.PI, 0); ctx.stroke(); }
  ctx.restore();
  D.tag(ctx, 1118, 246, 'L ≈ 25 nH → |Z| ≈ 16 Ω @ 100 MHz', { color: '#fecdd3', bg: 'rgba(20,8,12,0.94)', border: 'rgba(251,113,133,0.45)', size: 10.2, align: 'center', alpha: onL });
  // gürültü sızıyor
  ctx.save(); ctx.globalAlpha = onL; ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.4;
  for (let k = 0; k < 3; k++) { const yy = 340 + k * 18; ctx.beginPath(); ctx.moveTo(1240, yy); ctx.quadraticCurveTo(1206, yy - 12, 1182, yy + 4); ctx.stroke(); }
  ctx.restore();
  D.tag(ctx, 844, 478, 'DC’de 0 Ω görünür · HF’de ekran etkisiz', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.12)', border: 'rgba(251,113,133,0.38)', size: 11, alpha: onL });
  D.tag(ctx, 844, 514, 'Yüksek frekansta 30–40 dB’ye varan kayıp', { color: 'rgba(255,214,220,0.8)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.5, alpha: onL });

  // ALT: empedans–frekans
  D.panel(ctx, 78, 582, 1444, 148, { r: 18, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)', alpha: 0.4 + 0.6 * ep(u, 0.46, 0.6) });
  const gx = 300, gy = 608, gw = 1000, gh = 82;
  D.text(ctx, 'BAĞLANTI EMPEDANSI |Z| — FREKANS', 102, 628, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  D.text(ctx, '1 kHz', gx, gy + gh + 18, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.45)', align: 'center' });
  D.text(ctx, '100 MHz', gx + gw, gy + gh + 18, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.45)', align: 'right' });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  D.plot(ctx, (uu) => -(0.08 + uu * uu * 0.86), { x: gx, y: gy + gh, w: gw, amp: gh, color: '#fb7185', lw: 2.4, samples: 160, glow: 7 });
  D.plot(ctx, (uu) => -(0.05 + uu * 0.022), { x: gx, y: gy + gh, w: gw, amp: gh, color: '#6ee7a8', lw: 2.8, samples: 80, glow: 7 });
  D.tag(ctx, gx + gw - 8, gy + 18, 'pigtail: |Z| = 2πfL', { color: '#fecdd3', bg: 'rgba(20,8,12,0.92)', border: 'rgba(251,113,133,0.4)', size: 10, align: 'right' });
  D.tag(ctx, gx + gw - 8, gy + gh - 10, '360° arka kapak: mΩ mertebesi', { color: '#d8ffe9', bg: 'rgba(8,22,20,0.92)', border: 'rgba(110,231,168,0.4)', size: 10, align: 'right' });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Arka Kapak, Keçe, Zorlanma Giderme', 'Arıza çoğu zaman konnektörün arkasında başlar. Arka kapak; kabloyu mekanik olarak kavrar, yükü kontaklardan uzak tutar ve sızdırmazlığı tamamlar.');
  const on = ep(u, 0.02, 0.14);
  D.panel(ctx, 78, 204, 1444, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  const cy = 470;
  const wig = Math.sin(t * 9) * (E.reduced ? 0 : 1);

  // konnektör gövdesi (sol)
  ctx.save(); ctx.globalAlpha = on;
  D.roundRect(ctx, 112, cy - 104, 60, 208, 14); ctx.fillStyle = '#243149'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 2.4; ctx.stroke();
  D.roundRect(ctx, 172, cy - 92, 180, 184, 12); ctx.fillStyle = '#1a2639'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 2.2; ctx.stroke();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const x = 204 + c * 30, y = cy - 54 + r * 54;
    D.circle(ctx, x, y, 7, { fill: r === 0 ? '#1e2c44' : '#dfb866' });
    if (r > 0) D.line(ctx, x + 8, y, 352, y, { color: '#e0a15e', lw: 4.5 });
  }
  // grommet
  D.roundRect(ctx, 352, cy - 84, 52, 168, 10); ctx.fillStyle = '#0f1a2b'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 2; ctx.stroke();
  for (let r = 0; r < 3; r++) D.circle(ctx, 378, cy - 54 + r * 54, 9.5, { fill: '#060b14', stroke: 'rgba(180,210,240,0.3)', lw: 1.2 });
  // teller grommetten çıkıp arka kapağa
  for (let r = 0; r < 3; r++) K.wire(ctx, [[392, cy - 54 + r * 54], [720, cy - 40 + r * 36]], { color: r === 1 ? '#5ad7e8' : '#e0a15e', w: 5 });
  // arka kapak / adaptör
  D.roundRect(ctx, 520, cy - 112, 138, 224, 16); ctx.fillStyle = '#253248'; ctx.fill(); ctx.strokeStyle = '#9fb3d0'; ctx.lineWidth = 2.2; ctx.stroke();
  // sıkma kelepçesi (saddle clamp)
  D.roundRect(ctx, 658, cy - 88, 150, 176, 10); ctx.fillStyle = '#2f3d56'; ctx.fill(); ctx.strokeStyle = withAlpha('#6ee7a8', 0.8); ctx.lineWidth = 2.2; ctx.stroke();
  for (let i = 0; i < 4; i++) D.line(ctx, 682 + i * 32, cy - 94, 682 + i * 32, cy - 72, { color: '#9fb3d0', lw: 4 });
  // pul / conta halkası
  D.roundRect(ctx, 808, cy - 78, 26, 156, 8); ctx.fillStyle = '#3c2b1b'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 2; ctx.stroke();
  // bot
  ctx.beginPath(); ctx.moveTo(834, cy - 82); ctx.quadraticCurveTo(952, cy - 70, 960, cy - 46); ctx.lineTo(960, cy + 46); ctx.quadraticCurveTo(952, cy + 70, 834, cy + 82); ctx.closePath(); ctx.fillStyle = '#1b2639'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.8; ctx.stroke();
  // çıkış demeti
  const outPts = [[960, cy], [1064, cy + 4 + wig * 2], [1170, cy + 46 + wig * 14], [1300, cy + 82 + wig * 26], [1450, cy + 118 + wig * 32]];
  K.wire(ctx, outPts, { color: '#e0a15e', w: 7, alpha: on });
  K.wire(ctx, outPts.map(([x, y]) => [x, y + 18]), { color: '#5ad7e8', w: 6, alpha: on });
  // servis kavisi
  D.circle(ctx, 1278, cy + 78, 78, { stroke: 'rgba(246,182,78,0.35)', lw: 1.6, dash: [5, 6] });
  ctx.restore();
  // titreşim okları (öncesi/sonrası)
  const va = ep(u, 0.3, 0.45);
  for (let i = 0; i < 2; i++) {
    D.arrow(ctx, 1108, cy + 28 + i * 26, 1108, cy - 2 + i * 26 + wig * 10, { color: '#fb7185', lw: 2, head: 6, alpha: va * 0.9, double: true });
  }
  D.text(ctx, 'titreşim', 1108, cy - 16, { size: 10, family: 'mono', color: withAlpha('#fb7185', 0.85), align: 'center', alpha: va });
  D.text(ctx, 'yük kelepçede kalır', 1316, cy - 6, { size: 10.5, family: 'mono', weight: 600, color: '#a7f3d0', align: 'center', alpha: va });
  // calloutlar
  const cals = [
    { x: 192, y: 266, label: 'KONNEKTÖR', sub: 'kontaklar · insert', to: [260, cy - 92], c: b },
    { x: 374, y: 266, label: 'GROMET / KEÇE', sub: 'tel sızdırmazlığı', to: [378, cy - 84], c: b },
    { x: 640, y: 266, label: 'ARKA KAPAK', sub: 'adapte eder · korur · 360° ekran', to: [590, cy - 112], c: a },
    { x: 1040, y: 266, label: 'BOT & KELEPÇE', sub: 'yükü gövdeye aktarır', to: [900, cy - 60], c: '#6ee7a8' },
    { x: 192, y: 646, label: 'KULLANILMAYAN YUVALAR', sub: 'kör tıkaç + sızdırmazlık tapası', to: [214, cy + 54], c: '#f472b6' },
    { x: 760, y: 646, label: 'TORK & EMNİYET', sub: 'belirtilen torkta sık · gerekirse lockwire', to: [742, cy + 92], c: '#facc15' },
    { x: 1180, y: 686, label: 'SERVİS KAVİSİ', sub: 'sert dirsek değil, yumuşak yay', to: [1232, cy + 128], c: a },
  ];
  cals.forEach((c, i) => {
    const al = ep(u, 0.08 + i * 0.055, 0.22 + i * 0.055);
    K.callout(ctx, c.x, c.y, c.label, { color: c.c, to: c.to, alpha: al, size: 11.2 });
    D.text(ctx, c.sub, c.x, c.y + 20, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.55)', alpha: al });
  });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Isı ile Büzüşme ve Koruma', 'Isı ile büzüşen borular, lehim kovanları ve koruyucu kılıflar; doğru yerde, doğru malzemeyle ve doğru sıcaklıkta uygulandığında sessiz kahramanlardır.');
  // SOL: büzülme öncesi/sonrası
  D.panel(ctx, 78, 204, 690, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'ISI İLE BÜZÜŞEN BORU · ÖNCESİ / SONRASI', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // önce
  D.text(ctx, 'ÖNCE', 118, 296, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.55)' });
  K.cableSeg(ctx, 122, 340, 700, 340, { color: '#1e2c44', core: '#e0a15e', w: 28, strands: 7 });
  // dikiş / ek
  D.roundRect(ctx, 360, 326, 96, 28, 8); ctx.fillStyle = '#dfb866'; ctx.fill(); ctx.strokeStyle = '#fff1c9'; ctx.lineWidth = 1.4; ctx.stroke();
  // gevşek boru (dashed)
  ctx.save(); ctx.setLineDash([8, 6]); D.roundRect(ctx, 300, 304, 220, 72, 14); ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
  D.text(ctx, '2:1 veya 3:1 boru', 410, 294, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  // ısı dalgaları + tabanca
  ctx.save(); ctx.globalAlpha = 0.8; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.8 + i / 4) % 1;
    const yy = 470 - ph * 50; ctx.globalAlpha = (1 - ph) * 0.85;
    ctx.beginPath(); ctx.moveTo(344 + i * 44, yy); ctx.quadraticCurveTo(334 + i * 44, yy - 14, 346 + i * 44, yy - 28); ctx.stroke();
  }
  ctx.restore();
  // sonrası
  D.arrow(ctx, 410, 500, 410, 542, { color: a, lw: 3, head: 10 });
  D.text(ctx, 'SONRA', 118, 594, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.55)' });
  K.cableSeg(ctx, 122, 640, 700, 640, { color: '#1e2c44', core: '#e0a15e', w: 32, strands: 7 });
  ctx.save(); D.roundRect(ctx, 300, 614, 220, 52, 14); ctx.fillStyle = 'rgba(246,182,78,0.26)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
  D.tag(ctx, 410, 678, 'sızdırmaz oturdu · hava boşluğu kalmadı', { color: '#fff3dc', bg: 'rgba(8,13,24,0.9)', border: withAlpha(a, 0.3), size: 10, align: 'center' });

  // SAĞ: oran kartları + koruma haritası
  const cards = [
    ['2:1 BORU', 'Genel yalıtım, işaret koruma', '~2× çap küçülür', b],
    ['3:1 BORU', 'Geniş geçiş, konnektör arkası', '~3× çap küçülür', a],
    ['LEHİM KOVANI', 'Ekran sonlandırma, ek', 'lehim + yalıtım contası', '#f472b6'],
  ];
  cards.forEach(([ti, su, sub2, c], i) => {
    const x = 800 + i * 242, y = 204, w = 224, h = 148;
    const ap = ep(u, 0.06 + i * 0.08, 0.2 + i * 0.08);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, x, y, w, h, { r: 18, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(c, 0.3) });
    D.roundRect(ctx, x + 24, y + 24, 60, 30, 8); ctx.fillStyle = withAlpha(c, 0.2); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, ti, x + 20, y + 86, { size: 15.5, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, su, x + 20, y + 112, { size: 11.2, color: 'rgba(214,229,248,0.7)' });
    D.text(ctx, sub2, x + 20, y + 133, { size: 9.5, family: 'mono', weight: 600, color: c });
    ctx.restore();
  });
  // koruma haritası
  D.panel(ctx, 800, 372, 722, 340, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'AŞINMA NOKTALARI VE KORUMA', 824, 404, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // güzergâh çizgisi üzerinde 3 risk + koruma
  const path = [[854, 560], [960, 560], [1050, 500], [1160, 500], [1260, 548], [1440, 548]];
  ctx.save(); ctx.strokeStyle = '#7d90ad'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...path[0]); path.slice(1).forEach((p) => ctx.lineTo(...p)); ctx.stroke();
  ctx.strokeStyle = '#e0a15e'; ctx.lineWidth = 3.2; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(...path[0]); path.slice(1).forEach((p) => ctx.lineTo(...p)); ctx.stroke(); ctx.restore();
  // risk 1: keskin kenar
  ctx.save(); ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.moveTo(1010, 524); ctx.lineTo(1080, 462); ctx.lineTo(1088, 478); ctx.lineTo(1040, 528); ctx.closePath(); ctx.fill(); ctx.restore();
  D.roundRect(ctx, 1004, 480, 64, 64, 10); ctx.fillStyle = 'rgba(52,211,153,0.25)'; ctx.fill(); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'kenar koruması', 1036, 464, { size: 9.5, family: 'mono', weight: 600, color: '#a7f3d0', align: 'center' });
  // risk 2: sıcak yüzey
  D.roundRect(ctx, 1216, 548, 102, 42, 10); ctx.fillStyle = 'rgba(251,146,60,0.25)'; ctx.fill(); ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'sıcak yüzey', 1267, 614, { size: 9.5, family: 'mono', weight: 600, color: '#fdba74', align: 'center' });
  // risk 3: kenet
  D.roundRect(ctx, 872, 534, 34, 52, 8); ctx.fillStyle = '#33435e'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'yumuşak tampon', 892, 614, { size: 9.5, family: 'mono', weight: 600, color: b, align: 'center' });
  D.text(ctx, 'Kabloyu keskin kenardan, sıcaktan ve titreşimli kenetten koruyun;', 824, 664, { size: 11.8, color: 'rgba(214,228,247,0.76)' });
  D.text(ctx, 'ama gereksiz kalınlık ve sertlik eklemeyin — esneklik doğru yerde kalsın.', 824, 686, { size: 11.8, color: 'rgba(214,228,247,0.6)' });
  D.tag(ctx, 800, 732, 'Isı tabancası sıcaklığı ve süresi malzemeye göre ayarlanır; komşu kablolar korunur.', { color: 'rgba(224,238,252,0.8)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.8, align: 'center', alpha: ep(u, 0.56, 0.7) });
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
