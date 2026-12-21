// Bölüm 02 — Sistem Mühendisliği ve ARP4754A (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, photoPanel, checkDot, sweep, biArrow, planeSilhouette } from './kit.js';

const A = '#e8b86d', G = '#f6b64e', B = '#8ad6c8', GD = '#6ee7a8', BD = '#ff7a6b', V = '#b8a5ff', BL = '#7fb8ff';

// ===========================================================================
// SAHNE 1 — V Modeli ve Yaşam Döngüsü
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('V Modeli ve Yaşam Döngüsü', 'ARP4754A/B: solda gereksinim ve mimari, sağda doğrulama ve entegrasyon.');
  // V köşe noktaları
  const vL = 300, vR = 1100, vTop = 214, vMid = 576;
  const left = ['Uçak seviyesi gereksinim', 'Sistem gereksinimleri', 'Mimari tahsis', 'Kalem gereksinimleri'];
  const right = ['Uçak seviyesi doğrulama', 'Sistem doğrulama', 'Entegrasyon testi', 'Kalem doğrulama'];
  // V çizgileri
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.34); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(vL - 60, vTop - 26); ctx.lineTo((vL + vR) / 2, vMid + 28); ctx.lineTo(vR + 60, vTop - 26); ctx.stroke();
  ctx.restore();
  const vPath = (s) => s < 0.5 ? [lerp(vL - 60, (vL + vR) / 2, s / 0.5), lerp(vTop - 26, vMid + 28, s / 0.5)] : [lerp((vL + vR) / 2, vR + 60, (s - 0.5) / 0.5), lerp(vMid + 28, vTop - 26, (s - 0.5) / 0.5)];
  const vp = []; for (let i = 0; i <= 40; i++) vp.push(vPath(i / 40));
  flow(ctx, vp, t, { color: b, count: 6, speed: 0.12, size: 3.6, base: 0, tail: 3 });

  // sol ve sağ kutular
  const rows = 4, y0 = 190, step = 86, bw = 300, bh = 56;
  const active = Math.floor(prog(u, 0.06, 0.85) * 4);
  for (let i = 0; i < rows; i++) {
    const y = y0 + i * step;
    const lx = 52 + i * 48, rx = 1548 - bw - i * 48;
    const onL = i <= active, onR = active >= 3 - i;
    nodeBox(ctx, lx, y, bw, bh, left[i], { color: B, active: onL ? 0.85 : 0.1, align: 'left', size: 14.4, alpha: onL ? 1 : 0.55, sub: ['Hedefler · görev profili', 'Fonksiyonlar · performans', 'FDAL/IDAL · arayüzler', 'HLR · LLR · ICD'][i] });
    nodeBox(ctx, rx, y, bw, bh, right[i], { color: GD, active: onR ? 0.85 : 0.1, align: 'left', size: 14.4, alpha: onR ? 1 : 0.55, sub: ['Uçuş testi · analiz', 'Sistem testi · simülasyon', 'Donanım/yazılım döngüsü', 'Birim testi · inceleme'][i] });
    // yatay doğrulama bağlantıları (kesikli)
    if (onL && onR) {
      const yy = y + bh / 2;
      D.line(ctx, lx + bw + 6, yy, rx - 6, yy, { color: withAlpha(a, 0.18), lw: 1.4, dash: [4, 7] });
      const s = mod(t * 0.25 + i * 0.25, 1);
      D.glowDot(ctx, lerp(lx + bw + 6, rx - 6, s), yy, 2.8, a, 10, 0.75 * Math.sin(Math.PI * s));
    }
  }
  // V tabanı: tasarım & üretim
  nodeBox(ctx, (vL + vR) / 2 - 190, vMid - 8, 380, 76, 'TASARIM & ÜRETİM', { color: G, active: 0.9, sub: 'Gerçekleştirme · entegrasyon', size: 20, fill: 'rgba(246,182,78,0.09)' });

  // Alt: ARP4754A/B kartı ve doğrulama
  const by = 648;
  D.panel(ctx, 80, by, 700, 116, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.26), r: 16 });
  D.text(ctx, 'ARP4754A (2010) → ARP4754B (2023)', 102, by + 30, { size: 17, family: 'display', weight: 600, color: '#f5f9fa' });
  D.paragraph(ctx, 'Sistem geliştirmeyi tek yaşam döngüsü altında birleştirir. FAA AC 20-174 hâlâ ARP4754A’yı tanır; sürüm seçimi program bazında otoriteyle netleştirilir.', 102, by + 56, 656, { size: 12.2, color: 'rgba(216,232,248,0.74)', lh: 1.45, maxLines: 2 });
  // sağ: geri bildirim döngüsü
  D.panel(ctx, 800, by, 720, 116, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(B, 0.26), r: 16 });
  D.text(ctx, 'V MODELİNİN ÖZÜ: GERİ BİLDİRİM', 822, by + 28, { size: 10.2, family: 'mono', weight: 700, color: B, ls: 0.9 });
  const loopPts = [[840, by + 74], [1010, by + 86], [1220, by + 50], [1480, by + 74]];
  flow(ctx, loopPts, t, { color: B, count: 4, speed: 0.3, size: 3, lw: 2, base: 0.3 });
  ['Gereksinim hatası', 'Tasarım geri bildirimi', 'Test bulgusu', 'Uçak seviyesine dönüş'].forEach((s, i) => D.text(ctx, s, 842 + i * 162, by + 106, { size: 9.8, family: 'mono', color: 'rgba(208,224,244,0.6)', align: 'center' }));
}

// ===========================================================================
// SAHNE 2 — Gereksinimler: Doğru Şeyi mi?
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Gereksinimler: Doğru Şeyi mi?', 'Validation “doğru gereksinimi mi?”, verification “gereksinimi doğru mu?” sorusudur.');
  // Sol: gereksinim nitelikleri
  const attrs = ['Gerekli', 'Belirsizlikten uzak', 'Doğrulanabilir', 'Tutarlı', 'Tam', 'İzlenebilir'];
  D.panel(ctx, 80, 186, 400, 420, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(B, 0.3), r: 18 });
  D.text(ctx, 'İYİ GEREKSİNİMİN NİTELİKLERİ', 102, 216, { size: 10.4, family: 'mono', weight: 700, color: B, ls: 1 });
  attrs.forEach((s, i) => {
    const y = 254 + i * 54;
    const on = ep(u, 0.05 + i * 0.04, 0.12 + i * 0.04) > 0.4;
    checkDot(ctx, 118, y, 12, on, B, 1);
    D.text(ctx, s, 142, y + 5, { size: 16.5, family: 'display', weight: 500, color: on ? '#f3f8fd' : 'rgba(228,238,252,0.5)' });
    const w = 280 * (on ? 0.72 + 0.2 * Math.sin(t * 1.4 + i) : 0.25);
    D.roundRect(ctx, 142, y + 16, 280, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, 142, y + 16, w, 3, 1.5); ctx.fillStyle = withAlpha(B, on ? 0.7 : 0.2); ctx.fill();
  });

  // Orta: kötü vs iyi gereksinim
  const cx = 520, cw = 540;
  D.panel(ctx, cx, 186, cw, 162, { fill: 'rgba(255,122,107,0.07)', stroke: withAlpha(BD, 0.38), r: 16 });
  D.tag(ctx, cx + 20, 212, 'KÖTÜ GEREKSİNİM', { color: BD, bg: 'rgba(255,122,107,0.12)', border: 'rgba(255,122,107,0.34)', size: 10, weight: 700 });
  D.text(ctx, '“Sistem güvenilir ve hızlı çalışacaktır.”', cx + 20, 256, { size: 20, family: 'display', weight: 500, color: '#ffe4df', italic: true });
  D.text(ctx, 'Ölçülemez · doğrulanamaz · sınır belirsiz', cx + 20, 292, { size: 12.2, family: 'mono', color: 'rgba(255,206,198,0.78)' });
  D.text(ctx, 'Test: nasıl geçtiğini kimse söyleyemez.', cx + 20, 322, { size: 12.2, family: 'body', color: 'rgba(255,220,214,0.68)' });

  D.panel(ctx, cx, 366, cw, 190, { fill: 'rgba(110,231,168,0.07)', stroke: withAlpha(GD, 0.38), r: 16 });
  D.tag(ctx, cx + 20, 392, 'İYİ GEREKSİNİM', { color: GD, bg: 'rgba(110,231,168,0.11)', border: 'rgba(110,231,168,0.34)', size: 10, weight: 700 });
  D.paragraph(ctx, '“Sensör hatası tespit edildiğinde sistem 100 ms içinde güvenli çıkış moduna geçecektir.”', cx + 20, 438, cw - 40, { size: 21, family: 'display', weight: 500, color: '#f2fbf6', lh: 1.36, maxLines: 2 });
  D.text(ctx, 'Ölçülebilir süre · net tetikleyici · doğrulanabilir çıktı', cx + 20, 516, { size: 12.2, family: 'mono', color: 'rgba(160,240,196,0.86)' });
  // tarayıcı
  const sp = mod(t * 0.3, 1);
  D.line(ctx, cx + 14, 470 + sp * 56, cx + cw - 14, 470 + sp * 56, { color: withAlpha(GD, 0.35 * Math.sin(Math.PI * sp)), lw: 1.6 });

  // Sağ: validation vs verification
  const rx = 1096, rw = 424;
  D.panel(ctx, rx, 186, rw, 190, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(G, 0.34), r: 16 });
  D.text(ctx, 'VALIDATION', rx + 20, 216, { size: 20, family: 'display', weight: 700, color: G });
  D.text(ctx, 'Doğru gereksinimleri mi tanımladık?', rx + 20, 244, { size: 12.6, family: 'body', color: 'rgba(222,234,248,0.8)' });
  D.text(ctx, 'Hedef ↔ gereksinim', rx + 20, 274, { size: 13, family: 'mono', weight: 600, color: G });
  D.text(ctx, 'FHA · operasyon analizi · pilot değerlendirmesi', rx + 20, 302, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  flow(ctx, [[rx + 20, 344], [rx + rw - 20, 344]], t, { color: G, count: 3, speed: 0.32, size: 2.8, lw: 2, base: 0.24 });

  D.panel(ctx, rx, 400, rw, 190, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(B, 0.34), r: 16 });
  D.text(ctx, 'VERIFICATION', rx + 20, 430, { size: 20, family: 'display', weight: 700, color: B });
  D.text(ctx, 'Gereksinimleri doğru uyguladık mı?', rx + 20, 458, { size: 12.6, family: 'body', color: 'rgba(222,234,248,0.8)' });
  D.text(ctx, 'Gereksinim ↔ uygulama', rx + 20, 488, { size: 13, family: 'mono', weight: 600, color: B });
  D.text(ctx, 'İnceleme · analiz · test · kapsama', rx + 20, 516, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  flow(ctx, [[rx + 20, 558], [rx + rw - 20, 558]], t, { color: B, count: 3, speed: 0.32, size: 2.8, lw: 2, base: 0.24 });

  // Alt: türetilmiş gereksinim geri bildirimi
  const by = 636;
  D.panel(ctx, 80, by, 1440, 128, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(V, 0.3), r: 18 });
  D.text(ctx, 'TÜRETİLMİŞ GEREKSİNİM GERİ BİLDİRİMİ', 106, by + 28, { size: 10.4, family: 'mono', weight: 700, color: V, ls: 1 });
  const chain = [
    ['UÇAK HEDEFİ', G], ['SİSTEM GEREKSİNİMİ', BL], ['KALEM GEREKSİNİMİ', B], ['TÜRETİLMİŞ GEREKSİNİM', V],
  ];
  chain.forEach(([l, c], i) => {
    const x = 106 + i * 250;
    nodeBox(ctx, x, by + 48, 208, 54, l, { color: c, active: 0.85, size: 12.8 });
    if (i < 3) arrowFlow(ctx, x + 212, by + 75, x + 244, by + 75, t, { color: c, lw: 1.8, count: 2, speed: 0.4, size: 2.5, head: 7 });
  });
  // geri dönüş oku (alt yay)
  const back = [];
  for (let i = 0; i <= 30; i++) { const s = i / 30; back.push([lerp(1006, 160, s), by + 102 - Math.sin(s * Math.PI) * 26 + 22]); }
  flow(ctx, back, t, { color: V, count: 4, speed: 0.26, size: 3, lw: 2, base: 0.4, dash: [6, 5], reverse: true });
  D.text(ctx, 'sistem seviyesinde doğrulanır', 584, by + 116, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(V, 0.85), align: 'center' });
  // sağda çalışma örneği
  D.text(ctx, 'Örnek: filtre katsayısı', 1116, by + 58, { size: 10.4, family: 'mono', weight: 700, color: G });
  D.text(ctx, 'tasarımda türetildi → sistem ekibine bildirildi', 1116, by + 80, { size: 11.2, family: 'body', color: 'rgba(214,230,248,0.74)' });
  D.text(ctx, '→ uçak seviyesi validation kaydına eklendi', 1116, by + 102, { size: 11.2, family: 'body', color: 'rgba(214,230,248,0.74)' });
}

// ===========================================================================
// SAHNE 3 — Geliştirme Güvencesi ve DAL
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Geliştirme Güvencesi ve DAL', 'FDAL uçak seviyesinde başlar; IDAL kalemlere iner. Seviye A–E arıza etkisinin ciddiyetidir.');
  // Sol: FDAL → IDAL akışı
  const fx = 80, fy = 186, fw = 660, fh = 438;
  D.panel(ctx, fx, fy, fw, fh, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'FDAL → IDAL TAHSİSİ', fx + 20, fy + 28, { size: 10.6, family: 'mono', weight: 700, color: a, ls: 1 });
  nodeBox(ctx, fx + 30, fy + 50, 250, 66, 'FONKSİYON · FDAL B', { color: G, active: 0.9, sub: 'Yunuslama tutum koruma · tehlikeli', size: 13.6 });
  D.text(ctx, 'Yedeklilik + bağımsızlık + CCA', fx + 320, fy + 78, { size: 11.6, family: 'mono', color: 'rgba(214,230,248,0.66)' });
  D.text(ctx, 'ile kalemlere dağıtılır', fx + 320, fy + 96, { size: 11.6, family: 'mono', color: 'rgba(214,230,248,0.66)' });
  // iki kanal
  const chY = fy + 170;
  arrowFlow(ctx, fx + 155, fy + 120, fx + 155, chY - 6, t, { color: G, lw: 2, count: 3, speed: 0.35, size: 3, head: 8 });
  const chs = [
    { l: 'KANAL A', s: 'Yazılım DAL B · FPGA Level B', x: fx + 34, c: BL },
    { l: 'KANAL B', s: 'Yazılım DAL B · FPGA Level B', x: fx + 344, c: B },
  ];
  chs.forEach((c) => {
    nodeBox(ctx, c.x, chY, 282, 86, c.l, { color: c.c, active: 0.85, sub: c.s, align: 'left', size: 18 });
    flow(ctx, [[c.x + 12, chY + 74], [c.x + 270, chY + 74]], t, { color: c.c, count: 3, speed: 0.35, size: 2.6, lw: 1.6, base: 0.2 });
  });
  // ortak kaynak uyarı kutusu
  D.panel(ctx, fx + 34, chY + 116, 592, 106, { fill: 'rgba(255,122,107,0.07)', stroke: withAlpha(BD, 0.36), r: 14 });
  D.text(ctx, 'ORTAK KAYNAK RİSKİ', fx + 52, chY + 142, { size: 10.2, family: 'mono', weight: 700, color: BD, ls: 0.9 });
  D.paragraph(ctx, 'İki kanal aynı güç kaynağını, aynı bölgeyi veya aynı yazılımı paylaşıyorsa bağımsızlık zayıflar. Ortak neden analizi (CCA) yapılmadan DAL indirgemesi yapılamaz.', fx + 52, chY + 164, 560, { size: 11.8, color: 'rgba(255,220,214,0.84)', lh: 1.42, maxLines: 3 });
  flow(ctx, [[fx + 52, chY + 214], [fx + 610, chY + 214]], t, { color: BD, count: 4, speed: 0.3, size: 2.8, lw: 1.8, base: 0.2, dash: [5, 5] });

  // Sağ: seviye tablosu + hedef olasılık
  const rx = 770, rw = 750;
  const rows = [
    { k: 'A', n: 'Felaket', p: '≤ 10⁻⁹', obj: 71, ind: 30, c: BD, sel: true },
    { k: 'B', n: 'Tehlikeli', p: '≤ 10⁻⁷', obj: 69, ind: 18, c: G },
    { k: 'C', n: 'Büyük', p: '≤ 10⁻⁵', obj: 62, ind: 5, c: BL },
    { k: 'D', n: 'Küçük', p: '≤ 10⁻³', obj: 26, ind: 2, c: GD },
    { k: 'E', n: 'Etkisiz', p: 'hedef yok', obj: 0, ind: 0, c: V },
  ];
  D.panel(ctx, rx, 186, rw, 438, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(b, 0.28), r: 18 });
  D.text(ctx, 'SEVİYE · HEDEF · DO-178C HEDEFLERİ', rx + 20, 214, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.9 });
  const selIdx = Math.floor(prog(u, 0.06, 0.84) * 5 + 0.0001) % 5;
  rows.forEach((r, i) => {
    const y = 232 + i * 62;
    const on = i === selIdx;
    D.panel(ctx, rx + 18, y, rw - 36, 52, { fill: withAlpha(r.c, on ? 0.14 : 0.035), stroke: withAlpha(r.c, on ? 0.68 : 0.12), r: 11, lw: on ? 1.9 : 1 });
    D.text(ctx, r.k, rx + 40, y + 34, { size: 24, family: 'display', weight: 700, color: r.c });
    D.text(ctx, r.n, rx + 78, y + 32, { size: 14.6, family: 'display', weight: 600, color: '#f4f9fe' });
    D.text(ctx, r.p, rx + 268, y + 32, { size: 13, family: 'mono', weight: 600, color: withAlpha(r.c, 0.92) });
    D.text(ctx, `${r.obj} hedef`, rx + 448, y + 32, { size: 12.4, family: 'mono', color: 'rgba(222,234,248,0.78)' });
    D.text(ctx, `${r.ind} bağımsız`, rx + 566, y + 32, { size: 12.4, family: 'mono', color: withAlpha(r.c, 0.9) });
    if (on) {
      flow(ctx, [[rx + 34, y + 46], [rx + rw - 34, y + 46]], t, { color: r.c, count: 3, speed: 0.35, size: 2.4, lw: 1.6, base: 0, offset: i * 0.15 });
    }
  });
  // alt bilgi
  D.panel(ctx, rx, 644, rw, 120, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(G, 0.26), r: 16 });
  D.text(ctx, 'DAL BİR KOD KALİTE NOTU DEĞİLDİR', rx + 20, 672, { size: 10.4, family: 'mono', weight: 700, color: G, ls: 0.8 });
  D.paragraph(ctx, 'DAL, arıza etkisinin güvenlik ciddiyetine karşılık gelen geliştirme güvencesi düzeyidir. Aynı kavram yazılımda DO-178C’nin, donanımda DO-254’ün omurgasıdır.', rx + 20, 698, rw - 40, { size: 12.6, color: 'rgba(218,232,248,0.78)', lh: 1.48, maxLines: 2 });
  flow(ctx, [[rx + 20, 750], [rx + rw - 20, 750]], t, { color: G, count: 4, speed: 0.3, size: 2.6, lw: 1.8, base: 0.2 });
}

// ===========================================================================
// SAHNE 4 — İzlenebilirlik ve Arayüzler
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('İzlenebilirlik ve Arayüzler', 'Her gereksinim bir üst hedefe ve bir alt kanıta bağlıdır; arayüzler sözleşmeyle sabitlenir.');
  photoPanel(ctx, 'img/history/wind-tunnel.webp', 1196, 166, 324, 188, t, {
    accent: b, badge: 'DOĞRULAMA ORTAMI', caption: 'X-59 ölçek modeli, süpersonik rüzgâr tüneli · NASA/JAXA · Public domain', alpha: ep(u, 0.03, 0.13), alignY: 0.5,
  });
  sweep(ctx, 1196, 166, 324, 188, t, b, 0.1);

  // Orta: izlenebilirlik sütunları
  const cols = [
    { t: 'UÇAK HEDEFİ', c: G, items: ['Yunuslama tutumu güvenli kalmalı'] },
    { t: 'SİSTEM GEREKSİNİMİ', c: BL, items: ['Tutum ±0,5° izlenir', 'Arızada güvenli çıkış'] },
    { t: 'KALEM GEREKSİNİMİ', c: B, items: ['HLR: kontrol yasası', 'LLR: filtre katsayısı', 'Donanım: G/Ç zamanlaması'] },
    { t: 'DOĞRULAMA', c: GD, items: ['Uçuş testi', 'Sistem simülasyonu', 'Birim + entegrasyon testi'] },
  ];
  const x0 = 80, top = 190, colW = 262, gap = 22, colH = 390;
  const active = Math.floor(prog(u, 0.06, 0.82) * 4);
  cols.forEach((c, i) => {
    const x = x0 + i * (colW + gap);
    const on = i <= active;
    D.panel(ctx, x, top, colW, colH, { fill: D.mix('#08101c', c.c, on ? 0.07 : 0.02), stroke: withAlpha(c.c, on ? 0.46 : 0.14), r: 16 });
    D.text(ctx, c.t, x + 16, top + 28, { size: 10.4, family: 'mono', weight: 700, color: c.c, ls: 0.8 });
    c.items.forEach((it, k) => {
      const iy = top + 46 + k * 66;
      D.panel(ctx, x + 12, iy, colW - 24, 54, { fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(c.c, 0.24), r: 10 });
      D.paragraph(ctx, it, x + 24, iy + 22, colW - 46, { size: 11.6, color: 'rgba(228,239,252,0.86)', lh: 1.35, maxLines: 2 });
      // mini iz noktası
      D.circle(ctx, x + 20, iy + 46, 2.6, { fill: withAlpha(c.c, 0.85) });
      D.line(ctx, x + 26, iy + 46, x + colW - 24, iy + 46, { color: withAlpha(c.c, 0.3), lw: 1.4 });
    });
    // ileri/geri akan bağlantı
    if (i < 3) {
      const ax1 = x + colW + 2, ax2 = x + colW + gap - 2, ay = top + 120;
      arrowFlow(ctx, ax1, ay, ax2, ay, t, { color: c.c, lw: 2, count: 2, speed: 0.45, size: 2.6, head: 6 });
      D.text(ctx, '→', ax1 + gap / 2, ay + 24, { size: 11, family: 'mono', color: withAlpha(c.c, 0.6), align: 'center' });
      D.text(ctx, '←', ax1 + gap / 2, ay + 40, { size: 11, family: 'mono', color: withAlpha(c.c, 0.45), align: 'center' });
    }
  });
  // aktif sütun taraması
  const scanCol = 80 + active * (colW + gap);
  sweep(ctx, scanCol, top, colW, colH, t, b, 0.08, 0.12);

  // Sol alt: ICD kartı
  const icdY = 604, icdW = 770, icdH = 160;
  D.panel(ctx, 80, icdY, icdW, icdH, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(B, 0.32), r: 16 });
  D.text(ctx, 'ARAYÜZ KONTROL DOKÜMANI (ICD) · SİNYAL SÖZLEŞMESİ', 100, icdY + 27, { size: 10.2, family: 'mono', weight: 700, color: B, ls: 0.8 });
  const sig = [
    ['SİNYAL', 'YÖN', 'BİRİM / ARALIK', 'HATA DAVRANIŞI'],
    ['PITCH_CMD', 'FCC → ACT', 'derece · ±15°', 'son değeri tut'],
    ['ARINC 429', 'SENSÖR → FCC', '32-bit etiket', 'CRC hatası → reddet'],
    ['28V DC BUS', 'GÜÇ → KART', '22–32 V', 'kesintide güvenli çıkış'],
  ];
  const cw = [168, 160, 210, 196];
  sig.forEach((r, ri) => {
    const y = icdY + 48 + ri * 27;
    let x = 100;
    r.forEach((cell, ci) => {
      const isH = ri === 0;
      D.text(ctx, cell, x, y, { size: isH ? 9.4 : 11.2, family: isH ? 'mono' : 'body', weight: isH ? 700 : (ci === 0 ? 600 : 500), color: isH ? withAlpha(B, 0.8) : (ci === 0 ? '#f1f7fe' : 'rgba(216,230,248,0.76)'), ls: isH ? 0.6 : 0 });
      x += cw[ci];
    });
    if (ri === 0) D.line(ctx, 100, y + 8, 830, y + 8, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  });
  const rowP = mod(t * 0.22, sig.length - 1);
  D.roundRect(ctx, 94, icdY + 44 + Math.floor(rowP) * 27, icdW - 28, 24, 6); ctx.fillStyle = withAlpha(B, 0.06); ctx.fill();

  // Sağ alt: doğrulama ortamları
  const rY = 380, rX = 1196, rW = 324;
  D.panel(ctx, rX, rY, rW, 384, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(GD, 0.28), r: 16 });
  D.text(ctx, 'KANIT ORTAMLARI', rX + 18, rY + 28, { size: 10.2, family: 'mono', weight: 700, color: GD, ls: 0.8 });
  const envs = [['RÜZGÂR TÜNELİ', 'Aerodinamik veri'], ['DONANIM DÖNGÜSÜ', 'HIL / kart testi'], ['UÇUŞ TESTİ', 'Gerçek ortam'], ['ANALİZ', 'Sınırlar ve kapsam']];
  envs.forEach(([k, v], i) => {
    const y = rY + 48 + i * 62;
    D.panel(ctx, rX + 16, y, rW - 32, 50, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(GD, 0.2 + 0.18 * (0.5 + 0.5 * Math.sin(t * 2 + i))), r: 10 });
    D.text(ctx, k, rX + 28, y + 22, { size: 11.8, family: 'mono', weight: 700, color: '#f2f9fd' });
    D.text(ctx, v, rX + 28, y + 39, { size: 10.6, family: 'body', color: 'rgba(206,224,246,0.62)' });
    D.circle(ctx, rX + rW - 30, y + 25, 6, { fill: withAlpha(GD, 0.18 + 0.2 * Math.abs(Math.sin(t * 2.2 + i))), stroke: GD, lw: 1.6 });
  });
  const rp = mod(t * 0.3, 1);
  D.glowDot(ctx, rX + rW - 30, rY + 73 + rp * 186, 2.6, GD, 10, 0.6);
  D.text(ctx, 'Her ortamın sınırı ayrıca değerlendirilir.', rX + 18, rY + 362, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.52)' });
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
