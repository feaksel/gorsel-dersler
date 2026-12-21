// Bölüm 04 — DO-178C Yazılım (5 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, photoPanel, checkDot, sweep, biArrow } from './kit.js';

const A = '#f6b64e', G = '#ffd166', B = '#7ee0b8', BD = '#ff7a6b', V = '#b8a5ff', BL = '#7fb8ff', GD = '#6ee7a8';

// ===========================================================================
// SAHNE 1 — DO-178C'nin Yeri ve Tarihi
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('DO-178C’nin Yeri ve Tarihi', '1982’den 2011’e: yazılım güvencesi hedef tabanlı bir standarda dönüştü.');
  photoPanel(ctx, 'img/history/glass-cockpit.webp', 1198, 166, 322, 210, t, {
    accent: b, badge: 'CAM KOKPİT', caption: 'Boeing 787 kokpiti · Wikimedia Commons · Public domain', alpha: ep(u, 0.02, 0.12), alignY: 0.42,
  });
  sweep(ctx, 1198, 166, 322, 210, t, b, 0.1);

  // üst zaman çizelgesi
  const tx0 = 80, tw = 1070, ty = 232;
  D.line(ctx, tx0, ty, tx0 + tw, ty, { color: withAlpha(a, 0.28), lw: 2.2 });
  const stops = [
    { y: '1982', l: 'DO-178', s: 'İlk yazılım rehberi', c: BL },
    { y: '1985', l: 'DO-178A', s: 'Geliştirilmiş rehber', c: '#9fc6ff' },
    { y: '1992', l: 'DO-178B', s: 'A–E seviyeleri · hedefler', c: V },
    { y: '2011', l: 'DO-178C', s: 'ED-12C · modern ekler', c: a, big: true },
  ];
  const active = Math.floor(prog(u, 0.04, 0.7) * stops.length + 0.001) % stops.length;
  stops.forEach((s, i) => {
    const x = tx0 + 40 + i * ((tw - 80) / (stops.length - 1));
    const on = i === active;
    D.circle(ctx, x, ty, on ? 11 : 8, { fill: on ? s.c : 'rgba(8,13,24,0.9)', stroke: withAlpha(s.c, on ? 0.95 : 0.55), lw: on ? 3 : 1.8 });
    D.text(ctx, s.y, x, ty - 30, { size: on ? 23 : 19, family: 'display', weight: 600, color: on ? '#fff' : withAlpha(s.c, 0.86), align: 'center' });
    D.text(ctx, s.l, x, ty + 34, { size: 12.4, family: 'mono', weight: 700, color: withAlpha(s.c, on ? 1 : 0.75), align: 'center' });
    D.text(ctx, s.s, x, ty + 54, { size: 10.6, family: 'body', color: on ? 'rgba(222,236,250,0.8)' : 'rgba(206,222,244,0.5)', align: 'center', maxWidth: 220 });
  });
  const pp = mod(t * 0.11, 1);
  D.glowDot(ctx, tx0 + pp * tw, ty, 3.4, a, 14, 0.85);

  // Orta sol: neden doğdu?
  const ly = 356, lh = 364;
  D.panel(ctx, 80, ly, 380, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(B, 0.28), r: 18 });
  D.text(ctx, 'NEDEN GEREKLİ?', 102, ly + 30, { size: 10.4, family: 'mono', weight: 700, color: B, ls: 0.9 });
  const whys = [['Karmaşık yazılım', 'Uçuş kontrolleri satır satır büyüdü'], ['Öngörülemez arızalar', 'Test tek başına yeterli değil'], ['Yaşam döngüsü kanıtı', 'Plan, standart, veri ve izleme'], ['Seviyeye göre ölçek', 'A’da 71, D’de 26 hedef']];
  whys.forEach(([k, v], i) => {
    const y = ly + 56 + i * 70;
    D.panel(ctx, 96, y, 348, 58, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(B, 0.16 + 0.1 * Math.sin(t * 2 + i)), r: 11 });
    D.text(ctx, k, 112, y + 23, { size: 14.2, family: 'display', weight: 600, color: '#f2f8fd' });
    D.text(ctx, v, 112, y + 43, { size: 11, family: 'mono', color: 'rgba(208,226,246,0.64)' });
  });

  // Orta sağ: hedef tabanlı yaklaşım
  const rx = 490, rw = 1010, ry = 356, rh = 364;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'HEDEF TABANLI YAKLAŞIM: MODEL DAYATMAZ, HEDEFİ TANIMLAR', rx + 22, ry + 30, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.8 });
  const nodes = [
    ['HEDEF', 'Seviyeye göre karşılanacak sonuç', a],
    ['FAALİYET', 'Planla · yap · doğrula · kaydet', B],
    ['VERİ', 'Plan, gereksinim, kod, test, sonuç', BL],
    ['KANIT', 'SAS + konfigürasyon indeksi', V],
  ];
  const nw = 214, ng = 44, nx0 = rx + 26;
  nodes.forEach(([k, v, c], i) => {
    const x = nx0 + i * (nw + ng);
    const on = i <= active;
    nodeBox(ctx, x, ry + 70, nw, 108, k, { color: c, active: on ? 0.9 : 0.1, sub: v, size: 19, alpha: on ? 1 : 0.55 });
    if (i < 3) arrowFlow(ctx, x + nw + 4, ry + 124, x + nw + ng - 4, ry + 124, t, { color: c, lw: 2, count: 2, speed: 0.4, size: 2.8, head: 8, alpha: on ? 1 : 0.3 });
  });
  // yaşam döngüsü modeli serbest
  D.panel(ctx, rx + 26, ry + 202, rw - 52, 136, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'BELİRLİ BİR MODEL DAYATILMAZ', rx + 44, ry + 228, { size: 9.8, family: 'mono', weight: 700, color: withAlpha(a, 0.86), ls: 0.8 });
  const models = ['Şelale', 'Artımlı', 'Çevik', 'Model tabanlı', 'Biçimsel'];
  models.forEach((m, i) => {
    const x = rx + 44 + i * 182, y = ry + 250;
    D.panel(ctx, x, y, 166, 54, { fill: withAlpha(models.length && i === Math.floor(t * 0.7) % models.length ? a : 'rgba(255,255,255,0.2)', i === Math.floor(t * 0.7) % models.length ? 0.12 : 0.03), stroke: withAlpha(i === Math.floor(t * 0.7) % models.length ? a : 'rgba(255,255,255,0.4)', 0.4), r: 10 });
    D.text(ctx, m, x + 83, y + 33, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(236,244,253,0.86)', align: 'center' });
  });
  D.text(ctx, 'Önemli olan modelin adı değil, hedeflerin ve çıkış kriterlerinin karşılanmasıdır.', rx + 44, ry + 330, { size: 11.2, family: 'body', color: 'rgba(214,230,248,0.7)' });

  // Alt: tanıma
  D.panel(ctx, 80, 738, 1440, 46, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(G, 0.24), r: 12 });
  D.text(ctx, 'FAA AC 20-115D (2017) · EASA AMC 20-115D → DO-178C / ED-12C kabul edilebilir uyumluluk yöntemi', 104, 767, { size: 12, family: 'mono', weight: 600, color: 'rgba(236,246,255,0.85)' });
  flow(ctx, [[104, 776], [1496, 776]], t, { color: G, count: 5, speed: 0.3, size: 2.4, lw: 1.4, base: 0.12 });
}

// ===========================================================================
// SAHNE 2 — Beş Seviye ve Hedefler
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Beş Seviye ve Hedefler', 'A’da 71 hedeften 30’u bağımsız; D’de 26 hedeften 2’si. Seviye, kanıtın derinliğini belirler.');
  const rows = [
    { k: 'A', n: 'Felaket', sub: 'Catastrophic', obj: 71, ind: 30, cov: 'Deyim + Karar + MC/DC', c: BD },
    { k: 'B', n: 'Tehlikeli', sub: 'Hazardous', obj: 69, ind: 18, cov: 'Deyim + Karar', c: a },
    { k: 'C', n: 'Büyük', sub: 'Major', obj: 62, ind: 5, cov: 'Deyim', c: BL },
    { k: 'D', n: 'Küçük', sub: 'Minor', obj: 26, ind: 2, cov: 'Yapısal kapsama yok', c: B },
    { k: 'E', n: 'Etkisiz', sub: 'No Safety Effect', obj: 0, ind: 0, cov: 'Hedef yok', c: V },
  ];
  // Sol tablo
  const tx = 80, ty = 186, tw = 900, th = 512;
  D.panel(ctx, tx, ty, tw, th, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'DO-178C EK A · SEVİYE BAŞINA HEDEFLER', tx + 20, ty + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.8 });
  D.text(ctx, 'SEVİYE', tx + 24, ty + 60, { size: 9, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.55)' });
  D.text(ctx, 'ARIZA ETKİSİ', tx + 106, ty + 60, { size: 9, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.55)' });
  D.text(ctx, 'HEDEF', tx + 486, ty + 60, { size: 9, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.55)' });
  D.text(ctx, 'BAĞIMSIZ', tx + 588, ty + 60, { size: 9, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.55)' });
  D.text(ctx, 'YAPISAL KAPSAMA', tx + 690, ty + 60, { size: 9, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.55)' });
  D.line(ctx, tx + 18, ty + 72, tx + tw - 18, ty + 72, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const act = Math.floor(prog(u, 0.06, 0.86) * rows.length + 0.001) % rows.length;
  rows.forEach((r, i) => {
    const y = ty + 90 + i * 80;
    const on = i === act;
    D.panel(ctx, tx + 14, y - 16, tw - 28, 64, { fill: D.mix('rgba(255,255,255,0.025)', r.c, on ? 0.12 : 0.02), stroke: withAlpha(r.c, on ? 0.58 : 0.1), r: 12, lw: on ? 1.8 : 1 });
    D.text(ctx, r.k, tx + 38, y + 26, { size: 28, family: 'display', weight: 700, color: r.c });
    D.text(ctx, r.n, tx + 106, y + 16, { size: 16.4, family: 'display', weight: 600, color: on ? '#fff' : '#e9f2fb' });
    D.text(ctx, r.sub, tx + 106, y + 36, { size: 9.8, family: 'mono', color: withAlpha(r.c, 0.72) });
    // hedef bar
    D.roundRect(ctx, tx + 286, y + 2, 184, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, tx + 286, y + 2, Math.max(2, (r.obj / 71) * 184), 10, 5); ctx.fillStyle = withAlpha(r.c, 0.88); ctx.fill();
    D.text(ctx, r.obj === 0 ? '0' : `${r.obj}`, tx + 486, y + 12, { size: 18, family: 'display', weight: 600, color: r.c });
    D.text(ctx, r.ind === 0 ? '0' : `${r.ind}`, tx + 588, y + 12, { size: 18, family: 'display', weight: 600, color: V });
    D.text(ctx, r.cov, tx + 690, y + 12, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.82)' });
    if (on) flow(ctx, [[tx + 220, y + 48], [tx + tw - 24, y + 48]], t, { color: r.c, count: 4, speed: 0.4, size: 2.6, lw: 1.6, base: 0.15 });
  });
  D.text(ctx, 'Hedef sayıları ve bağımsızlık oranları DO-178C Ek A tablolarına dayanır.', tx + 22, ty + th - 24, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });

  // Sağ: görselleştirme
  const rx = 1006, rw = 514, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.28), r: 18 });
  D.text(ctx, 'HEDEF vs BAĞIMSIZ DOĞRULAMA', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.8 });
  // barlar
  rows.slice(0, 4).forEach((r, i) => {
    const y = ry + 62 + i * 66;
    const on = i === act;
    D.text(ctx, r.k, rx + 24, y + 20, { size: 18, family: 'display', weight: 700, color: r.c });
    D.roundRect(ctx, rx + 58, y + 2, rw - 100, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, rx + 58, y + 2, ((rw - 100) * r.obj) / 71, 12, 6); ctx.fillStyle = withAlpha(r.c, on ? 0.9 : 0.55); ctx.fill();
    D.roundRect(ctx, rx + 58, y + 19, rw - 100, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, rx + 58, y + 19, Math.max(3, ((rw - 100) * r.ind) / 71), 9, 4.5); ctx.fillStyle = withAlpha(V, on ? 0.95 : 0.6); ctx.fill();
    D.text(ctx, `${r.obj} hedef · ${r.ind} bağımsız`, rx + rw - 28, y + 42, { size: 10, family: 'mono', weight: 600, color: withAlpha(r.c, 0.82), align: 'right' });
  });
  // halka: bağımsızlık oranı A
  const cx = rx + 146, cy = ry + 362, R = 70;
  const ratio = rows[0].ind / rows[0].obj;
  D.circle(ctx, cx, cy, R, { stroke: 'rgba(255,255,255,0.08)', lw: 14 });
  ctx.save(); ctx.strokeStyle = BD; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + ratio * TAU * (0.93 + 0.07 * Math.sin(t * 1.3))); ctx.stroke(); ctx.restore();
  D.text(ctx, '%42,3', cx, cy + 4, { size: 25, family: 'display', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });
  D.text(ctx, 'Seviye A bağımsız', cx, cy + 26, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  D.text(ctx, '30 / 71', cx, cy - 28, { size: 11, family: 'mono', weight: 700, color: BD, align: 'center' });
  // sağ notlar
  D.text(ctx, 'Bağımsızlık', rx + 250, ry + 334, { size: 13, family: 'display', weight: 600, color: '#f3f8fd' });
  D.paragraph(ctx, 'Doğrulayan kişi, doğrulanan çıktıyı geliştiren kişiden ayrıdır. Seviye E’de hedef yoktur; yazılımın uçuştan çıkmayı engellememesi beklenir.', rx + 250, ry + 356, 236, { size: 11, color: 'rgba(214,230,248,0.7)', lh: 1.45, maxLines: 5 });
  // alt mühür
  D.text(ctx, 'SEVİYE = GELİŞTİRME GÜVENCESİ DÜZEYİ', rx + 22, ry + rh - 20, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.6 });
}

// ===========================================================================
// SAHNE 3 — Planlama: PSAC ve Plan Ailesi
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Planlama: PSAC ve Plan Ailesi', 'PSAC otoriteyle uzlaşılan çatıdır; SDP, SVP, SCMP, SQAP onun altındadır.');
  // Merkez PSAC hub
  const cx = 800, cy = 402;
  D.panel(ctx, cx - 170, cy - 96, 340, 192, { fill: 'rgba(246,182,78,0.1)', stroke: withAlpha(a, 0.74), r: 20, lw: 2.2 });
  D.tag(ctx, cx, cy - 68, 'ANA PLAN', { color: '#08101a', bg: a, size: 10, align: 'center', weight: 700 });
  D.text(ctx, 'PSAC', cx, cy + 10, { size: 46, family: 'display', weight: 700, color: '#f8fbfe', align: 'center', baseline: 'middle' });
  D.text(ctx, 'Yazılım Yönleri Sertifikasyon Planı', cx, cy + 46, { size: 11.6, family: 'body', color: 'rgba(226,238,252,0.82)', align: 'center' });
  D.text(ctx, 'seviye · yaşam döngüsü · araçlar · tedarikçi', cx, cy + 68, { size: 9.8, family: 'mono', color: withAlpha(a, 0.88), align: 'center' });
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.1);
  D.circle(ctx, cx, cy, 118 + 6 * pulse, { stroke: withAlpha(a, 0.16 + 0.1 * pulse), lw: 1.5, dash: [5, 8] });

  // 5 plan kartı
  const plans = [
    { k: 'SDP', t: 'Geliştirme Planı', s: 'Gereksinim · tasarım · kod · entegrasyon', x: 112, y: 206, c: BL },
    { k: 'SVP', t: 'Doğrulama Planı', s: 'İnceleme · analiz · test · kapsama', x: 112, y: 386, c: B },
    { k: 'SCMP', t: 'Konfigürasyon Yönetimi Planı', s: 'Baseline · değişiklik · PR', x: 112, y: 566, c: V },
    { k: 'SQAP', t: 'Kalite Güvence Planı', s: 'Denetim · bulgu · kapanış', x: 1090, y: 250, c: G },
    { k: 'SRM / PRS', t: 'Gereksinim & Problem Yönetimi', s: 'Kullanılırsa ayrıca planlanır', x: 1090, y: 486, c: GD },
  ];
  plans.forEach((p, i) => {
    const cw = 328, ch = 108;
    const on = prog(u, 0.05 + i * 0.1, 0.15 + i * 0.1) > 0.3;
    D.panel(ctx, p.x, p.y, cw, ch, { fill: D.mix('#08101c', p.c, on ? 0.09 : 0.02), stroke: withAlpha(p.c, on ? 0.58 : 0.16), r: 15, lw: on ? 1.8 : 1.1 });
    D.tag(ctx, p.x + 16, p.y + 26, p.k, { color: on ? '#08101a' : p.c, bg: on ? p.c : withAlpha(p.c, 0.1), size: 10.6, weight: 700 });
    D.text(ctx, p.t, p.x + 16, p.y + 62, { size: 16.6, family: 'display', weight: 600, color: '#f4f9fe', maxWidth: cw - 32 });
    D.text(ctx, p.s, p.x + 16, p.y + 86, { size: 10.6, family: 'mono', color: 'rgba(210,226,246,0.64)', maxWidth: cw - 30 });
    // hub'a bağlantı
    const sx = p.x < cx ? p.x + cw : p.x, sy = p.y + ch / 2;
    D.line(ctx, sx, sy, cx, cy, { color: withAlpha(p.c, 0.22), lw: 1.8 });
    flow(ctx, [[sx, sy], [cx, cy]], t, { color: p.c, count: on ? 3 : 1, speed: 0.35, size: 2.8, base: 0, offset: i * 0.18, alpha: on ? 0.95 : 0.3, reverse: p.x > cx });
  });

  // Alt: SOI kapıları
  const gy = 716, gh = 66;
  D.panel(ctx, 112, gy, 1376, gh, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(b, 0.24), r: 14 });
  D.text(ctx, 'OTORİTE İNCELEME NOKTALARI', 132, gy + 26, { size: 9.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const sois = [['SOI#1', 'Planlama'], ['SOI#2', 'Geliştirme'], ['SOI#3', 'Doğrulama'], ['SOI#4', 'Nihai uygunluk']];
  const actSoi = Math.floor(prog(u, 0.2, 0.9) * 4 + 0.001) % 4;
  sois.forEach(([k, v], i) => {
    const x = 400 + i * 262;
    const on = i <= actSoi;
    D.circle(ctx, x, gy + 34, 11, { fill: on ? withAlpha(b, 0.9) : 'rgba(255,255,255,0.05)', stroke: withAlpha(b, on ? 0.85 : 0.3), lw: 1.6 });
    if (on) D.text(ctx, '✓', x, gy + 38.5, { size: 11, family: 'body', weight: 700, color: '#06110b', align: 'center' });
    D.text(ctx, k, x + 20, gy + 31, { size: 11.4, family: 'mono', weight: 700, color: on ? '#f3f8fd' : 'rgba(214,230,248,0.55)' });
    D.text(ctx, v, x + 20, gy + 48, { size: 10.2, family: 'body', color: 'rgba(206,222,244,0.58)' });
    if (i < 3) flow(ctx, [[x + 118, gy + 34], [x + 244, gy + 34]], t, { color: b, count: 2, speed: 0.4, size: 2.4, lw: 1.6, base: 0.2, alpha: on ? 0.9 : 0.3 });
  });
}

// ===========================================================================
// SAHNE 4 — Geliştirme ve Doğrulama
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Geliştirme ve Doğrulama', 'HLR → LLR → kod → testler; normal ve sağlamlık testleri, deyim/karar/MC/DC kapsaması.');
  // Sol: geliştirme hattı
  const lx = 80, ly = 186, lw = 540, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(B, 0.28), r: 18 });
  D.text(ctx, 'GELİŞTİRME · YUKARIDAN AŞAĞI', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: B, ls: 0.8 });
  const flowItems = [
    ['HLR', 'Yüksek seviye gereksinim', 'İşlev · performans · güvenlik', a],
    ['LLR', 'Düşük seviye gereksinim', 'Algoritma · veri akışı · zamanlama', BL],
    ['KOD', 'Kaynak + standartlar', 'MISRA C benzeri kurallar · izlenebilir', V],
    ['NESNE KODU', 'Yüklenebilir yazılım', 'Derleyici sürümü sabit', B],
  ];
  const af = Math.floor(prog(u, 0.06, 0.8) * 4 + 0.001) % 4;
  flowItems.forEach(([k, tt, s, c], i) => {
    const y = ly + 54 + i * 104;
    const on = i <= af;
    nodeBox(ctx, lx + 28, y, lw - 56, 80, k, { color: c, active: on ? 0.9 : 0.1, align: 'left', sub: `${tt} · ${s}`, size: 19, alpha: on ? 1 : 0.55 });
    if (i < 3) arrowFlow(ctx, lx + lw / 2, y + 84, lx + lw / 2, y + 98, t, { color: c, lw: 2, count: 1, speed: 0.5, size: 2.6, head: 6, alpha: on ? 0.95 : 0.3 });
  });
  D.text(ctx, 'İzlenebilirlik: HLR ↔ LLR ↔ kod ↔ test', lx + 24, ly + lh - 23, { size: 11, family: 'mono', weight: 600, color: withAlpha(a, 0.82) });

  // Sağ üst: doğrulama test ailesi
  const rx = 646, rw = 420, ry = 186, rh = 250;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'DOĞRULAMA TEST AİLELERİ', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.8 });
  // normal test
  D.panel(ctx, rx + 18, ry + 48, rw - 36, 82, { fill: 'rgba(110,231,168,0.06)', stroke: withAlpha(GD, 0.28), r: 12 });
  D.text(ctx, 'NORMAL TESTLER', rx + 32, ry + 72, { size: 10, family: 'mono', weight: 700, color: GD });
  D.text(ctx, 'Beklenen girdi aralıkları ve tipik senaryolar', rx + 32, ry + 96, { size: 11.4, family: 'body', color: 'rgba(218,238,248,0.8)' });
  flow(ctx, [[rx + 32, ry + 114], [rx + rw - 32, ry + 114]], t, { color: GD, count: 3, speed: 0.4, size: 2.6, lw: 1.6, base: 0.18 });
  // sağlamlık test
  D.panel(ctx, rx + 18, ry + 144, rw - 36, 86, { fill: 'rgba(255,122,107,0.06)', stroke: withAlpha(BD, 0.3), r: 12 });
  D.text(ctx, 'SAĞLAMLIK (ROBUSTNESS) TESTLERİ', rx + 32, ry + 168, { size: 10, family: 'mono', weight: 700, color: BD });
  D.paragraph(ctx, 'Geçersiz girdi · aşırı değer · bozuk veri · zamanlama hatası', rx + 32, ry + 190, rw - 64, { size: 11.2, color: 'rgba(255,224,218,0.84)', lh: 1.4, maxLines: 2 });
  // hata enjeksiyonu dalgası
  const wv = []; for (let i = 0; i <= 20; i++) wv.push([rx + 30 + i * 18, ry + 236 + Math.sin(i * 0.9 + t * 4) * (i > 14 ? 10 : 3)]);
  flow(ctx, wv, t, { color: BD, count: 2, speed: 0.3, size: 2.2, base: 0.22 });

  // Sağ alt: yapısal kapsama
  const cx = 1090, cy = 186, cw = 430, ch = 512;
  D.panel(ctx, cx, cy, cw, ch, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(V, 0.28), r: 18 });
  D.text(ctx, 'YAPISAL KAPSAMA · SEVİYEYE GÖRE', cx + 20, cy + 28, { size: 10.4, family: 'mono', weight: 700, color: V, ls: 0.8 });
  const covs = [
    { l: 'Deyim', d: 'Her deyim çalıştırıldı', lv: 'A · B · C', c: GD, p: 1 },
    { l: 'Karar', d: 'Her kararın iki sonucu', lv: 'A · B', c: BL, p: 1 },
    { l: 'MC/DC', d: 'Her koşul tek başına etkili', lv: 'A', c: a, p: 1 },
  ];
  covs.forEach((c, i) => {
    const y = cy + 58 + i * 126;
    D.panel(ctx, cx + 18, y, cw - 36, 106, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c.c, 0.28), r: 12 });
    D.text(ctx, c.l, cx + 34, y + 32, { size: 20, family: 'display', weight: 600, color: '#f5f9fe' });
    D.tag(ctx, cx + cw - 34, y + 26, c.lv, { color: c.c, bg: withAlpha(c.c, 0.1), border: withAlpha(c.c, 0.3), size: 10, align: 'right', weight: 700 });
    D.text(ctx, c.d, cx + 34, y + 54, { size: 11, family: 'body', color: 'rgba(214,230,248,0.68)' });
    // animasyonlu bar
    const fill = (0.78 + 0.2 * ep(u, 0.1 + i * 0.14, 0.3 + i * 0.14)) * (0.97 + 0.03 * Math.sin(t * 2.2 + i));
    D.roundRect(ctx, cx + 34, y + 72, cw - 68, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, cx + 34, y + 72, (cw - 68) * fill, 12, 6); ctx.fillStyle = withAlpha(c.c, 0.88); ctx.fill();
    D.text(ctx, `%${Math.round(fill * 100)}`, cx + cw - 34, y + 98, { size: 9.4, family: 'mono', weight: 600, color: withAlpha(c.c, 0.82), align: 'right' });
  });
  // alt uyarı
  D.panel(ctx, cx + 18, cy + 438, cw - 36, 56, { fill: 'rgba(246,182,78,0.06)', stroke: withAlpha(a, 0.24), r: 11 });
  D.text(ctx, 'Kapsama = testin kodu çalıştırdığının kanıtı; doğruluğun değil.', cx + 32, cy + 462, { size: 11, family: 'mono', weight: 600, color: withAlpha(a, 0.9), maxWidth: cw - 64 });
  D.text(ctx, 'D seviyesinde yapısal kapsama hedefi yoktur.', cx + 32, cy + 480, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });
}

// ===========================================================================
// SAHNE 5 — CM, QA ve Sertifikasyon İrtibatı
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('CM, QA ve Sertifikasyon İrtibatı', 'Konfigürasyon yönetimi, kalite güvence ve SAS: kanıt dosyasının kapanışı.');
  const cols = [
    { k: 'KONFİGÜRASYON', s: 'SCMP', c: BL, items: ['Baseline ve kimliklendirme', 'Değişiklik kontrolü', 'Problem raporları', 'Konfigürasyon indeksi'] },
    { k: 'KALİTE GÜVENCE', s: 'SQAP', c: V, items: ['Plan uygunluk denetimi', 'Ürün uygunluk denetimi', 'Bulgu takibi', 'Bağımsız kapanış'] },
    { k: 'SERT. İRTİBATI', s: 'SAS', c: G, items: ['Dört SOI aşaması', 'Otorite teknik diyaloğu', 'Sapmalar ve gerekçeler', 'Uygunluk özeti'] },
  ];
  const cw = 452, cg = 42, cy = 186, ch = 370;
  const active = Math.floor(prog(u, 0.04, 0.82) * 3 + 0.001) % 3;
  cols.forEach((c, i) => {
    const x = 80 + i * (cw + cg);
    const on = i === active;
    D.panel(ctx, x, cy, cw, ch, { fill: D.mix('#08101c', c.c, on ? 0.1 : 0.03), stroke: withAlpha(c.c, on ? 0.64 : 0.18), r: 18, lw: on ? 2 : 1.1 });
    D.tag(ctx, x + 20, cy + 32, c.s, { color: on ? '#08101a' : c.c, bg: on ? c.c : withAlpha(c.c, 0.12), size: 11.6, weight: 700 });
    D.text(ctx, c.k, x + 20, cy + 76, { size: 23, family: 'display', weight: 600, color: '#f5f9fe' });
    c.items.forEach((it, k) => {
      const y = cy + 108 + k * 58;
      const done = ep(u, 0.08 + i * 0.08 + k * 0.05, 0.16 + i * 0.08 + k * 0.05) > 0.35;
      D.panel(ctx, x + 18, y, cw - 36, 46, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c.c, 0.16), r: 10 });
      checkDot(ctx, x + 42, y + 23, 9, done, c.c, 1);
      D.text(ctx, it, x + 62, y + 27, { size: 13.2, family: 'body', weight: 500, color: done ? '#f2f8fd' : 'rgba(214,230,248,0.6)' });
      if (done) flow(ctx, [[x + 20, y + 42], [x + cw - 20, y + 42]], t, { color: c.c, count: 2, speed: 0.42, size: 2.2, lw: 1.4, base: 0.14, offset: k * 0.2 });
    });
    if (i < 2) arrowFlow(ctx, x + cw + 4, cy + 150, x + cw + cg - 4, cy + 150, t, { color: c.c, lw: 2.2, count: 2, speed: 0.4, size: 2.8, head: 8 });
  });

  // Alt: SAS belgesi + nihai kapı
  const dy = 584, dh = 144;
  D.panel(ctx, 80, dy, 900, dh, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.36), r: 18 });
  D.text(ctx, 'SOFTWARE ACCOMPLISHMENT SUMMARY (SAS)', 104, dy + 30, { size: 10.6, family: 'mono', weight: 700, color: a, ls: 0.9 });
  const sasLines = ['Hedeflerin nasıl karşılandığı (71 / 69 / 62 / 26)', 'Seviye, yaşam döngüsü ve araç nitelendirme kararları', 'Sapmalar, alternatif yöntemler ve kalan konular', 'Konfigürasyon indeksi + uygunluk beyanı'];
  sasLines.forEach((l, i) => {
    const y = dy + 52 + i * 22;
    D.circle(ctx, 114, y, 2.8, { fill: withAlpha(a, 0.85) });
    D.text(ctx, l, 128, y + 4, { size: 11.6, family: 'body', color: 'rgba(222,236,250,0.82)' });
  });
  sweep(ctx, 80, dy + 6, 900, dh - 12, t, a, 0.08);
  // sağ: mühürlü onay kartı
  const ox = 1010, ow = 510;
  D.panel(ctx, ox, dy, ow, dh, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(b, 0.36), r: 18 });
  D.text(ctx, 'SOI#4 · NİHAİ UYGUNLUK', ox + 22, dy + 30, { size: 10.6, family: 'mono', weight: 700, color: b, ls: 0.9 });
  D.text(ctx, 'Kanıt dosyası kapanır', ox + 22, dy + 68, { size: 22, family: 'display', weight: 600, color: '#f5f9fe' });
  D.text(ctx, 'Eksik yoksa SAS onaylanır; bulgular kapatılır.', ox + 22, dy + 94, { size: 11.4, family: 'body', color: 'rgba(214,230,248,0.7)' });
  // dönen mühür
  const sx = ox + ow - 74, sy = dy + 70;
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 0.4);
  ctx.strokeStyle = withAlpha(b, 0.55); ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.stroke(); ctx.restore();
  D.circle(ctx, sx, sy, 22, { fill: withAlpha(b, 0.12), stroke: withAlpha(b, 0.8), lw: 2 });
  D.text(ctx, '✓', sx, sy + 7, { size: 20, family: 'body', weight: 700, color: b, align: 'center' });
  flow(ctx, [[ox + 22, dy + 122], [ox + ow - 22, dy + 122]], t, { color: b, count: 4, speed: 0.32, size: 2.6, lw: 1.8, base: 0.2 });
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
