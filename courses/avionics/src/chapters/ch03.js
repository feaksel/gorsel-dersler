// Bölüm 03 — Konnektörün Anatomisi (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Neden Konnektör?', 'Konnektör yalnızca temas ettirmez: kilitler, kutuplar, sızdırmazlık sağlar, ekranı sürdürür ve bakımda ayrılabilir bir arayüz sunar.');
  // SOL: eşleşme animasyonu
  D.panel(ctx, 78, 204, 860, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'AYRILABİLİR ARAYÜZ · EŞLEŞME', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // döngü: yaklaş -> birleş -> kilitle -> ayır
  const cyc = mod(t * 0.16 + 0.05, 1);
  const close = ease.inOutCubic(clamp(cyc / 0.42, 0, 1));
  const open = ease.inOutCubic(clamp((cyc - 0.78) / 0.22, 0, 1));
  const engage = clamp(close - open, 0, 1);
  const cx = 512, cy = 466;
  const gap = lerp(112, 0, ease.outCubic(engage));

  // panel duvarı (sağ)
  D.roundRect(ctx, 672, 318, 20, 294, 6); ctx.fillStyle = 'rgba(160,178,205,0.22)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.2; ctx.stroke();
  D.line(ctx, 692, 300, 692, 630, { color: 'rgba(255,255,255,0.08)', lw: 1.2, dash: [6, 6] });
  // priz (reseptakl) sağ sabit
  const rx = 692;
  D.roundRect(ctx, rx, 386, 176, 160, 16); ctx.fillStyle = '#1a2334'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 2.2; ctx.stroke();
  D.roundRect(ctx, rx + 26, 408, 126, 116, 10); ctx.fillStyle = '#0a1220'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.2; ctx.stroke();
  // reseptakl pinleri
  [[rx + 54, 438], [rx + 84, 454], [rx + 114, 438], [rx + 54, 486], [rx + 84, 502], [rx + 114, 486]].forEach(([px, py]) => D.circle(ctx, px, py, 6, { fill: withAlpha(b, 0.8) }));
  D.text(ctx, 'RESEPTAKL · panel', rx + 88, 574, { size: 10.5, family: 'mono', color: 'rgba(208,225,247,0.6)', align: 'center' });

  // fiş (plug) hareketli
  const px = 348 + gap * 1.0; // sağa doğru yaklaşır
  // kablo
  K.wire(ctx, [[100, cy], [px - 60, cy]], { color: '#25324a', w: 26 });
  K.wire(ctx, [[100, cy], [px - 60, cy]], { color: withAlpha(b, 0.65), w: 3, dash: [2, 12] });
  // arka kapak
  D.roundRect(ctx, px - 106, cy - 56, 84, 112, 14); ctx.fillStyle = '#263248'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.6; ctx.stroke();
  // gövde / kavrama halkası
  D.roundRect(ctx, px - 28, cy - 72, 136, 144, 18); ctx.fillStyle = '#1e2b40'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2.4; ctx.stroke();
  // tırtıklı kavrama halkası
  for (let i = 0; i < 16; i++) {
    const xx = px - 14 + i * 8;
    D.line(ctx, xx, cy - 68, xx, cy - 56, { color: 'rgba(255,255,255,0.35)', lw: 2 });
    D.line(ctx, xx, cy + 56, xx, cy + 68, { color: 'rgba(255,255,255,0.35)', lw: 2 });
  }
  // fiş pimleri
  [[px + 106, 438 - cy], [px + 106, 454 - cy], [px + 106, 438 - cy + 48], [px + 106, 502 - cy], [px + 136, 438 - cy], [px + 136, 502 - cy]].forEach(([ox, oy]) => {
    D.line(ctx, px + 108, cy + oy, px + 108 + 22 + gap * 0.0, cy + oy, { color: b, lw: 4 });
  });
  // birleşme kıvılcımı
  if (engage > 0.96) {
    const gl = 0.5 + 0.5 * Math.sin(t * 9);
    for (let i = 0; i < 3; i++) D.circle(ctx, rx + 8, cy, 46 + i * 18 + gl * 8, { stroke: withAlpha('#6ee7a8', 0.35 - i * 0.08), lw: 2 });
    D.tag(ctx, 716, 328, 'KİLİTLİ ✓', { color: '#07130d', bg: '#6ee7a8', size: 11, weight: 700, alpha: 0.9 });
  }
  D.text(ctx, 'FİŞ · kablo tarafı', px - 36, 590, { size: 10.5, family: 'mono', color: 'rgba(208,225,247,0.6)', align: 'center' });
  // ok
  D.arrow(ctx, 300, 616, 620, 616, { color: withAlpha(b, 0.55), lw: 1.8, head: 8, alpha: 0.5 + 0.5 * (1 - engage) });
  D.text(ctx, 'yaklaş → kutuplu eşleş → kilitle', 460, 640, { size: 10.5, family: 'mono', color: 'rgba(200,224,248,0.5)', align: 'center' });

  // SAĞ: 5 işlev
  D.panel(ctx, 962, 204, 560, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'BİR KONNEKTÖRÜN BEŞ İŞİ', 986, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const fns = [
    ['01', 'ELEKTRİKSEL TEMAS', 'Düşük, kararlı kontak direnci (tipik mΩ mertebesi)', b],
    ['02', 'MEKANİK KİLİT & KUTUPLAMA', 'Titreşimde açılmaz; yanlış yönde eşleşmez', a],
    ['03', 'ÇEVRESEL SIZDIRMAZLIK', 'Grommet, arayüz contası, kör tıkaçlar', '#6ee7a8'],
    ['04', 'EMI / EKRAN SÜREKLİLİĞİ', 'Metal kabuk + 360° ekran bağlantısı', '#c084fc'],
    ['05', 'BAKIM & HATA GÜVENLİĞİ', 'LRU değişimi, test erişimi, kısa/ısı yolları', '#f472b6'],
  ];
  fns.forEach(([n, ti, su, c], i) => {
    const y = 268 + i * 86;
    const ap = ep(u, 0.05 + i * 0.08, 0.18 + i * 0.08);
    ctx.save(); ctx.globalAlpha = ap;
    D.panel(ctx, 988, y, 508, 72, { r: 14, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.24) });
    D.text(ctx, n, 1008, y + 42, { size: 22, family: 'display', weight: 600, color: c });
    D.text(ctx, ti, 1052, y + 30, { size: 13.5, family: 'display', weight: 600, color: '#f4f8fd', ls: 0.2 });
    D.text(ctx, su, 1052, y + 52, { size: 11.5, color: 'rgba(212,227,247,0.65)' });
    ctx.restore();
  });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('MIL-DTL-38999: Dört Seri', 'Aynı aile, farklı kilit ve titreşim karakteri. Seri III, üç başlangıçlı dişli kendinden kilitlemeli kavraması ve scoop-proof gövdesiyle en yaygın tercihtir.');
  const series = [
    { r: 'I', name: 'SERİ I', lock: 'Süngü (bayonet)', cyc: '500 çevrim', scoop: '—', c: '#94a3b8', notes: ['1/3 tur hızlı kilit', 'Düşük maliyet', 'Hafif titreşim / iç mekân'], key: 0.42 },
    { r: 'II', name: 'SERİ II', lock: 'Süngü (low-profile)', cyc: '500 çevrim', scoop: '—', c: b, notes: ['Daha düşük profil', 'Dar alan / sık eşleşme', 'Hafif titreşim'], key: 0.24 },
    { r: 'III', name: 'SERİ III', lock: 'Üç başlangıçlı dişli', cyc: '500 (yüksek dayanım 1500)', scoop: '✓', c: a, notes: ['Kendinden kilitlemeli kavrama', 'Scoop-proof gövde', 'Yüksek titreşim: standart'], key: 0, hero: true },
    { r: 'IV', name: 'SERİ IV', lock: 'Çeyrek tur sürmeli', cyc: '500 çevrim', scoop: '✓', c: '#c084fc', notes: ['Hızlı, olumlu birleşme', 'Görsel/işitsel geri bildirim', 'Yoğun panel erişimi'], key: -0.28 },
  ];
  const cw = 334, gap = 16, x0 = 94;
  series.forEach((s, i) => {
    const x = x0 + i * (cw + gap), y = 206, h = 436;
    const ap = ep(u, 0.03 + i * 0.1, 0.18 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, x, y, cw, h, { r: 22, fill: s.hero ? 'rgba(26,20,10,0.8)' : 'rgba(8,14,26,0.78)', stroke: withAlpha(s.c, s.hero ? 0.7 : 0.24), lw: s.hero ? 2.2 : 1.4 });
    if (s.hero) {
      D.tag(ctx, x + cw / 2, y + 30, '★ EN YAYGIN TERCİH', { color: '#08111d', bg: a, size: 10.5, align: 'center', weight: 700, ls: 1 });
    }
    // mini konnektör
    K.connectorFace(ctx, x + cw / 2, y + 156, 70, { pins: s.r === 'III' ? 26 : 19, color: s.c, accent: s.c === a ? b : a, t: s.hero ? t * 0.55 : null, keyAngle: -Math.PI / 2 + s.key, knurl: true, alpha: ap });
    D.text(ctx, s.name, x + cw / 2, y + 268, { size: 23, family: 'display', weight: 600, color: '#f6f9fe', align: 'center' });
    // bilgi satırları
    const rows = [['KİLİT', s.lock], ['DAYANIM', s.cyc], ['SCOOP-PROOF', s.scoop]];
    rows.forEach(([key, v], k) => {
      const yy = y + 300 + k * 26;
      D.text(ctx, key, x + 22, yy, { size: 9.5, family: 'mono', weight: 600, color: withAlpha(s.c, 0.8), ls: 0.6 });
      D.text(ctx, v, x + cw - 22, yy, { size: 11, family: 'mono', weight: 600, color: '#e9f2fd', align: 'right' });
    });
    D.line(ctx, x + 22, y + 382, x + cw - 22, y + 382, { color: 'rgba(255,255,255,0.09)', lw: 1 });
    s.notes.forEach((n, k) => {
      D.circle(ctx, x + 28, y + 400 + k * 22, 2.6, { fill: s.c });
      D.text(ctx, n, x + 38, y + 404 + k * 22, { size: 11.6, color: 'rgba(220,233,249,0.82)' });
    });
    ctx.restore();
  });

  // ALT: insert kodu
  D.panel(ctx, 94, 658, 1412, 68, { r: 16, fill: 'rgba(9,15,27,0.84)', stroke: 'rgba(255,255,255,0.09)' });
  D.text(ctx, 'INSERT KODU', 118, 698, { size: 11, family: 'mono', weight: 700, color: b, ls: 1.2 });
  D.text(ctx, '17-26', 262, 702, { size: 26, family: 'display', weight: 600, color: a });
  D.text(ctx, 'kabuk boyu 17', 388, 696, { size: 12.5, color: 'rgba(222,234,249,0.82)' });
  D.text(ctx, '+', 516, 698, { size: 14, family: 'mono', color: 'rgba(255,255,255,0.4)' });
  D.text(ctx, 'insert düzeni 26', 546, 696, { size: 12.5, color: 'rgba(222,234,249,0.82)' });
  D.text(ctx, '+', 688, 698, { size: 14, family: 'mono', color: 'rgba(255,255,255,0.4)' });
  D.text(ctx, '26 × size 20 kontak', 720, 696, { size: 12.5, color: 'rgba(222,234,249,0.82)' });
  D.text(ctx, 'Kontak boyları: 22D · 20 · 16 · 12 · 10 · 8 (+ koaksiyel / twinax / quadrax)', 1482, 696, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'right' });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Anatomiden İçeri', 'Dışarıdan tek bir metal silindir görünen konnektörün içinde insert, kontaklar, tutma tırnakları, contalar ve arka kapak katmanları vardır.');
  const on = ep(u, 0.02, 0.12);
  const cy = 470;

  // zemin paneli
  D.panel(ctx, 76, 204, 1448, 508, { r: 22, fill: 'rgba(8,14,26,0.66)', stroke: 'rgba(255,255,255,0.08)', alpha: 0.4 + 0.6 * on });

  // KABLO (sağdan)
  K.cableSeg(ctx, 1150, cy, 1490, cy, { color: '#25324a', core: '#e0a15e', w: 62, strands: 9, alpha: on });
  ctx.save(); ctx.globalAlpha = on * 0.85; ctx.strokeStyle = '#dfe9fa'; ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) D.line(ctx, 1150, cy - 30 + i * 7.5, 1290, cy - 30 + i * 7.5, { color: withAlpha('#dfe9fa', 0.25 + (i % 2) * 0.25), lw: 1.4, dash: [10, 6] });
  ctx.restore();

  // ARKA KAPAK (1140..1020)
  ctx.save(); ctx.globalAlpha = on;
  D.roundRect(ctx, 1004, cy - 84, 150, 168, 16); ctx.fillStyle = '#263248'; ctx.fill(); ctx.strokeStyle = '#9fb3d0'; ctx.lineWidth = 2; ctx.stroke();
  D.roundRect(ctx, 1024, cy - 66, 40, 132, 8); ctx.fillStyle = 'rgba(10,17,30,0.65)'; ctx.fill();
  for (let i = 0; i < 7; i++) D.line(ctx, 1030, cy - 54 + i * 18, 1060, cy - 54 + i * 18, { color: 'rgba(255,255,255,0.2)', lw: 2 });
  ctx.restore();

  // GROMET / KEÇE (980..1004)
  ctx.save(); ctx.globalAlpha = on;
  D.roundRect(ctx, 962, cy - 74, 44, 148, 10); ctx.fillStyle = '#0f1a2b'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 2; ctx.stroke();
  for (let i = -2; i <= 2; i++) D.circle(ctx, 984, cy + i * 26, 8.5, { fill: '#060b14', stroke: 'rgba(180,210,240,0.25)', lw: 1.2 });
  ctx.restore();

  // INSERT + KONTAKLAR (760..962)
  ctx.save(); ctx.globalAlpha = on;
  const ig = ctx.createLinearGradient(0, cy - 78, 0, cy + 78); ig.addColorStop(0, '#1d2b42'); ig.addColorStop(1, '#0d1626');
  D.roundRect(ctx, 764, cy - 82, 200, 164, 12); ctx.fillStyle = ig; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.55); ctx.lineWidth = 2; ctx.stroke();
  // kontak yuvaları (üst ve alt sıra)
  for (let row = 0; row < 2; row++) for (let col = 0; col < 6; col++) {
    const x = 794 + col * 28, y = cy - 34 + row * 68;
    D.circle(ctx, x, y, 9.5, { fill: '#060b14', stroke: 'rgba(210,228,250,0.35)', lw: 1.4 });
    if (row === 0) { D.roundRect(ctx, x - 4, y - 5, 22, 10, 4); ctx.fillStyle = '#dfb866'; ctx.fill(); D.line(ctx, x - 14, y, x - 6, y, { color: '#e0a15e', lw: 4 }); }
  }
  ctx.restore();

  // ÖN YÜZ / KABUK + KAVRAMA HALKASI (460..764)
  ctx.save(); ctx.globalAlpha = on;
  const sg = ctx.createLinearGradient(0, cy - 92, 0, cy + 92); sg.addColorStop(0, '#3b4a61'); sg.addColorStop(0.45, '#1c2739'); sg.addColorStop(1, '#0f1726');
  D.roundRect(ctx, 556, cy - 94, 214, 188, 14); ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 2.4; ctx.stroke();
  // scoop-proof ön kapak halkası
  D.roundRect(ctx, 520, cy - 106, 54, 212, 14); ctx.fillStyle = '#2a374e'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.9); ctx.lineWidth = 2.6; ctx.stroke();
  // kavrama halkası tırtıkları (460..520)
  D.roundRect(ctx, 454, cy - 106, 66, 212, 14); ctx.fillStyle = '#243149'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 2.4; ctx.stroke();
  for (let i = 0; i < 14; i++) { const x = 462 + (i % 7) * 9, y = cy - 92 + Math.floor(i / 7) * 140; D.line(ctx, x, y, x, y + 44, { color: 'rgba(220,236,255,0.35)', lw: 2.4 }); }
  // pimler (ön yüzden dışarı)
  [cy - 34, cy + 34].forEach((yy, r) => { for (let col = 0; col < 6; col++) { const yy2 = cy - 34 + r * 68; } });
  ctx.restore();

  // soldaki serbest alanda örnek kontak
  K.contact(ctx, 176, 468, { len: 150, h: 22, color: '#dfb866', alpha: on });
  K.wire(ctx, [[140, 468], [176, 468]], { color: '#1e2c44', w: 14, alpha: on });
  D.text(ctx, 'kontak kesiti', 250, 500, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center', alpha: on });

  // calloutlar
  const cals = [
    { x: 488, y: 270, label: 'KAVRAMA HALKASI', sub: 'süngü / dişli / sürmeli kilit', to: [480, cy - 106], c: b, al: 'center' },
    { x: 660, y: 270, label: 'KABUK', sub: 'metal gövde · kutuplama · 360° ekran yolu', to: [660, cy - 94], c: a, al: 'center' },
    { x: 864, y: 270, label: 'INSERT', sub: 'yalıtkan blok · kontak yuvaları', to: [864, cy - 82], c: a, al: 'center' },
    { x: 1132, y: 270, label: 'GROMET & ARKA KAPAK', sub: 'keçe, zorlanma giderme, koruma', to: [1120, cy - 84], c: '#9fb3d0', al: 'center' },
    { x: 184, y: 318, label: 'KONTAK (PİN / SOKET)', sub: 'altın kaplı · krimp yuvası', to: [244, 468], c: '#facc15', al: 'left' },
    { x: 360, y: 648, label: '360° EKRAN', sub: 'pigtail değil, çevresel bağlantı', to: [640, cy + 94], c: '#dfe9fa', al: 'center' },
    { x: 790, y: 648, label: 'TUTMA TIRNAĞI', sub: 'kontak yuvada kilitlenir', to: [846, cy + 50], c: '#f472b6', al: 'center' },
    { x: 1188, y: 648, label: 'ZORLANMA GİDERME', sub: 'yükü kontaklardan uzak tutar', to: [1110, cy + 84], c: '#6ee7a8', al: 'center' },
  ];
  cals.forEach((c, i) => {
    const al = ep(u, 0.08 + i * 0.055, 0.2 + i * 0.055);
    K.callout(ctx, c.x, c.y, c.label, { color: c.c, to: c.to, alpha: al, size: 11.8, align: c.al });
    D.text(ctx, c.sub, c.x, c.y + 22, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)', align: c.al === 'center' ? 'center' : c.al, alpha: al });
  });

  // üstte ayrı kontak ve yerleştirme aleti (sağ üst)
  const ca = ep(u, 0.36, 0.52);
  ctx.save(); ctx.globalAlpha = ca;
  D.panel(ctx, 1042, 318, 446, 128, { r: 16, fill: 'rgba(8,14,26,0.86)', stroke: withAlpha(b, 0.28) });
  D.text(ctx, 'KONTAK + YERLEŞTİRME ALETİ', 1060, 342, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 1 });
  // tool
  D.roundRect(ctx, 1068, 376, 96, 18, 8); ctx.fillStyle = '#6b7d99'; ctx.fill();
  D.roundRect(ctx, 1158, 380, 44, 10, 4); ctx.fillStyle = '#a9bdd9'; ctx.fill();
  // contact
  K.contact(ctx, 1198, 385, { len: 136, h: 24, color: '#dfb866' });
  K.wire(ctx, [[1334, 385], [1456, 385]], { color: '#1e2c44', w: 18 });
  D.arrow(ctx, 1076, 420, 1216, 420, { color: a, lw: 2, head: 8 });
  D.text(ctx, 'yerleştir → tırnak oturur (klik)', 1456, 440, { size: 10.4, family: 'mono', color: 'rgba(222,236,250,0.7)', align: 'right' });
  ctx.restore();
  // hareketli ışık
  if (!E.reduced) K.pulseDot(ctx, [[300, cy], [900, cy], [1140, cy], [1480, cy]], mod(t * 0.22, 1), a, { r: 4, glow: 14, alpha: 0.55 });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kodlama, Kutuplama ve Seçim', 'Aynı boyda iki konnektörü ayırt etmenin yolu anahtar konumudur. İyi seçim; ortam, sinyal, yoğunluk ve bakım dengesini kurar.');
  // SOL: 3 anahtar konumu
  D.panel(ctx, 78, 204, 704, 318, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'ANAHTAR KONUMU · MEKANİK KUTUPLAMA', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const keys = [
    ['N', 'NORMAL', -Math.PI / 2, b], ['A', 'ALTERNATİF A', -Math.PI / 2 - 0.62, a], ['B', 'ALTERNATİF B', -Math.PI / 2 + 0.62, '#c084fc'],
  ];
  keys.forEach(([k, sub, ang, c], i) => {
    const x = 178 + i * 214, y = 374;
    const ap = ep(u, 0.04 + i * 0.08, 0.18 + i * 0.08);
    K.connectorFace(ctx, x, y, 64, { pins: 15, color: c, accent: c, keyAngle: ang, alpha: 0.3 + 0.7 * ap, t: null, knurl: true });
    // anahtar vurgu halkası
    const kx = x + Math.cos(ang) * 58, ky = y + Math.sin(ang) * 58;
    D.circle(ctx, kx, ky, 11, { stroke: c, lw: 2.4, alpha: ap });
    D.text(ctx, `ANAHTAR ${k}`, x, 462, { size: 13, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, sub, x, 480, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center' });
  });
  D.text(ctx, 'Aynı kabuk, farklı anahtar: yanlış takma fiziksel olarak engellenir.', 102, 508, { size: 11.5, color: 'rgba(222,235,250,0.68)', align: 'left' });

  // SAĞ: seçim ağacı
  D.panel(ctx, 806, 204, 716, 316, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KONNEKTÖR SEÇİM AĞACI', 830, 232, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const steps = [
    ['01', 'ORTAM', 'Sızdırmazlık, titreşim, sıcaklık, sıvı', '38999 III · 26482 · 5015', b],
    ['02', 'SİNYAL TÜRÜ', 'Güç · düşük seviye · HF · RF · fiber', 'Kontak boyu · coax/twinax · ARINC 801', '#c084fc'],
    ['03', 'YOĞUNLUK & BOY', 'Kontak sayısı, kabuk boyu, ağırlık', 'D-sub · Micro-D · 38999 kompakt', '#f472b6'],
    ['04', 'KODLAMA & BAKIM', 'Anahtar konumu, eşleşme sıklığı, erişim', 'N/A/B/C · lanyard / kör eşleşme', '#6ee7a8'],
  ];
  steps.forEach(([n, ti, q, res, c], i) => {
    const y = 252 + i * 64;
    const ap = ep(u, 0.08 + i * 0.1, 0.22 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * ap;
    D.panel(ctx, 830, y, 668, 56, { r: 12, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.26) });
    D.text(ctx, n, 846, y + 35, { size: 19, family: 'display', weight: 600, color: c });
    D.text(ctx, ti, 888, y + 24, { size: 12.8, family: 'display', weight: 600, color: '#f4f8fd', ls: 0.3 });
    D.text(ctx, q, 888, y + 43, { size: 10.4, color: 'rgba(212,227,247,0.64)' });
    D.tag(ctx, 1484, y + 28, res, { color: c, bg: withAlpha(c, 0.09), border: withAlpha(c, 0.3), size: 9.2, align: 'right' });
    ctx.restore();
  });

  // ALT: aile özeti
  const fams = [
    ['MIL-DTL-38999', 'aviynik · yüksek titreşim · yoğun', a],
    ['MIL-DTL-26482', 'hızlı süngü eşleşme', b],
    ['MIL-DTL-5015', 'büyük güç · eski platformlar', '#94a3b8'],
    ['D-sub 24308', 'benign ortam · rack/panel', '#c084fc'],
    ['Micro-D 83513', 'hafif · yüksek yoğunluk', '#f472b6'],
    ['ARINC 801', 'fiber optik termini', '#6ee7a8'],
  ];
  const fw = 226;
  fams.forEach(([ti, su, c], i) => {
    const x = 78 + i * (fw + 14), y = 540;
    const ap = ep(u, 0.4 + i * 0.06, 0.52 + i * 0.06);
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * ap;
    D.panel(ctx, x, y, fw, 92, { r: 16, fill: 'rgba(8,14,26,0.8)', stroke: withAlpha(c, 0.28) });
    D.circle(ctx, x + 28, y + 32, 10, { fill: withAlpha(c, 0.22), stroke: c, lw: 2 });
    D.text(ctx, ti, x + 48, y + 36, { size: 14, family: 'display', weight: 600, color: '#f4f8fd' });
    D.text(ctx, su, x + 18, y + 66, { size: 11, color: 'rgba(210,225,246,0.62)' });
    ctx.restore();
  });
  D.tag(ctx, 800, 696, 'Seçim bir “en iyi” değil, göreve en uygun dengedir: en küçük ya da en çok kontaklı olan değil.', { color: 'rgba(228,238,252,0.82)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 11, align: 'center', alpha: ep(u, 0.56, 0.72) });
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
