// Bölüm 03 — Güvenlik Değerlendirmesi ve ARP4761 (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, checkDot, sweep } from './kit.js';

const A = '#f6b64e', G = '#ffd166', B = '#ff8f6b', GD = '#6ee7a8', BD = '#ff7a6b', V = '#b8a5ff', BL = '#7fb8ff';

// ===========================================================================
// SAHNE 1 — Güvenlik Değerlendirme Süreci
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Güvenlik Değerlendirme Süreci', 'ARP4761/ARP4761A: FHA → PASA → ASA; etki sınıfı ve hedef olasılık tasarımı yönlendirir.');
  // Üst akış: FHA → PASA → ASA
  const stages = [
    { k: 'FHA', t: 'Fonksiyonel Tehlike Değerlendirmesi', s: 'Arıza durumları + etki sınıfı', c: a },
    { k: 'PASA', t: 'Ön Uçak Güvenlik Değerlendirmesi', s: 'Taslak mimari hedefleri karşılar mı?', c: B },
    { k: 'ASA', t: 'Uçak Güvenlik Değerlendirmesi', s: 'Olgun tasarımın doğrulaması', c: GD },
  ];
  const sw = 426, sgap = 51, sy = 186, sh = 116;
  const active = Math.floor(prog(u, 0.04, 0.86) * 3 + 0.001) % 3;
  stages.forEach((s, i) => {
    const x = 80 + i * (sw + sgap);
    const on = i === active;
    D.panel(ctx, x, sy, sw, sh, { fill: D.mix('#08101c', s.c, on ? 0.13 : 0.04), stroke: withAlpha(s.c, on ? 0.72 : 0.2), r: 16, lw: on ? 2 : 1.1 });
    D.tag(ctx, x + 18, sy + 28, s.k, { color: on ? '#08101a' : s.c, bg: on ? s.c : withAlpha(s.c, 0.12), size: 12, weight: 700 });
    D.text(ctx, s.t, x + 18, sy + 68, { size: 16.6, family: 'display', weight: 600, color: '#f5f9fe', maxWidth: sw - 36 });
    D.text(ctx, s.s, x + 18, sy + 94, { size: 11.4, family: 'mono', color: 'rgba(214,230,248,0.68)', maxWidth: sw - 30 });
    if (i < 2) {
      arrowFlow(ctx, x + sw + 6, sy + sh / 2, x + sw + sgap - 6, sy + sh / 2, t, { color: s.c, lw: 2.2, count: 2, speed: 0.4, size: 3, head: 8 });
    }
    flow(ctx, [[x + 24, sy + sh - 10], [x + sw - 24, sy + sh - 10]], t, { color: s.c, count: on ? 4 : 1, speed: 0.35, size: 2.6, lw: 1.6, base: 0.2, alpha: on ? 1 : 0.35 });
  });

  // Orta: etki sınıfları ve hedef olasılıklar
  const classes = [
    { n: 'Felaket', en: 'Catastrophic', p: '10⁻⁹', dal: 'A', c: BD, d: 'Ölümler · uçağın kaybı' },
    { n: 'Tehlikeli', en: 'Hazardous', p: '10⁻⁷', dal: 'B', c: B, d: 'Büyük güvenlik kaybı' },
    { n: 'Büyük', en: 'Major', p: '10⁻⁵', dal: 'C', c: G, d: 'Belirgin iş yükü / marj' },
    { n: 'Küçük', en: 'Minor', p: '10⁻³', dal: 'D', c: GD, d: 'Hafif rahatsızlık' },
    { n: 'Etkisiz', en: 'No Safety Effect', p: '—', dal: 'E', c: V, d: 'Güvenlik etkisi yok' },
  ];
  const cw = 272, cg = 20, cy = 336, ch = 196;
  const actC = Math.floor(prog(u, 0.1, 0.9) * 5 + 0.001) % 5;
  classes.forEach((c, i) => {
    const x = 80 + i * (cw + cg);
    const on = i === actC;
    D.panel(ctx, x, cy, cw, ch, { fill: D.mix('#08101c', c.c, on ? 0.13 : 0.03), stroke: withAlpha(c.c, on ? 0.64 : 0.16), r: 15, lw: on ? 1.9 : 1 });
    D.text(ctx, c.en, x + 16, cy + 24, { size: 9.2, family: 'mono', weight: 600, color: withAlpha(c.c, 0.8), ls: 0.5 });
    D.text(ctx, c.n, x + 16, cy + 54, { size: 22, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, c.d, x + 16, cy + 76, { size: 10.8, family: 'body', color: 'rgba(214,230,248,0.64)', maxWidth: cw - 30 });
    D.line(ctx, x + 16, cy + 90, x + cw - 16, cy + 90, { color: withAlpha(c.c, 0.22), lw: 1 });
    D.text(ctx, 'HEDEF / UÇUŞ SAATİ', x + 16, cy + 110, { size: 8.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.5)', ls: 0.7 });
    D.text(ctx, c.p, x + 16, cy + 142, { size: 28, family: 'display', weight: 700, color: c.c });
    D.tag(ctx, x + cw - 14, cy + 132, `DAL ${c.dal}`, { color: '#08101a', bg: withAlpha(c.c, on ? 0.95 : 0.6), size: 11, align: 'right', weight: 700 });
    D.text(ctx, c.dal === 'E' ? 'hedef yok' : 'olasılık hedefi', x + 16, cy + 172, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.5)' });
    if (on) {
      const pulse = 0.55 + 0.45 * Math.sin(t * 3.2);
      D.circle(ctx, x + cw - 26, cy + 24, 4.5 + pulse * 1.6, { fill: withAlpha(c.c, 0.4 + 0.4 * pulse) });
    }
  });

  // Alt: uçak silueti + tehlike noktaları
  const ay = 572;
  D.panel(ctx, 80, ay, 1400, 176, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.24), r: 18 });
  D.text(ctx, 'UÇAK SEVİYESİNDEN SİSTEME İNEN GÜVENLİK HEDEFLERİ', 104, ay + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.9 });
  // basit gövde kesiti / sistem düğümleri
  const hazards = [
    { x: 248, y: ay + 96, l: 'Uçuş kontrolü', c: B },
    { x: 540, y: ay + 104, l: 'Hidrolik / güç', c: G },
    { x: 832, y: ay + 96, l: 'Aviyonik / yazılım', c: BL },
    { x: 1124, y: ay + 102, l: 'Kablaj / yakıt', c: GD },
    { x: 1396, y: ay + 88, l: 'Motor', c: V },
  ];
  D.line(ctx, 170, ay + 102, 1480, ay + 102, { color: 'rgba(255,255,255,0.12)', lw: 2 });
  hazards.forEach((h, i) => {
    const on = i === actC % hazards.length;
    D.line(ctx, h.x, ay + 102, h.x, h.y, { color: withAlpha(h.c, 0.4), lw: 1.8 });
    D.circle(ctx, h.x, h.y, 18, { fill: 'rgba(8,13,24,0.92)', stroke: withAlpha(h.c, 0.7), lw: 2 });
    D.text(ctx, '!', h.x, h.y + 6, { size: 16, family: 'body', weight: 700, color: h.c, align: 'center' });
    if (on) { const p = mod(t * 0.8, 1); D.circle(ctx, h.x, h.y, 18 + p * 30, { stroke: withAlpha(h.c, (1 - p) * 0.6), lw: 2 }); }
    D.text(ctx, h.l, h.x, ay + 142, { size: 11, family: 'mono', weight: 600, color: on ? '#f3f8fd' : 'rgba(214,230,248,0.72)', align: 'center' });
    flow(ctx, [[h.x, ay + 102], [h.x, h.y + 22]], t, { color: h.c, count: 2, speed: 0.5, size: 2.4, base: 0.2, offset: i * 0.18 });
  });
  D.line(ctx, 104, ay + 154, 1496, ay + 154, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, 'ARP4761 / ARP4761A · ED-135', 104, ay + 170, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(a, 0.7) });
  D.text(ctx, 'Hedefler garanti değil, tasarımın ulaşması gereken güvenlik düzeyidir.', 1496, ay + 170, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.56)', align: 'right' });
}

// ===========================================================================
// SAHNE 2 — FHA ve FTA: Tehlikeden Ağaca
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('FHA ve FTA: Tehlikeden Ağaca', 'Fonksiyonel tehlike tablosu tepe olayı tanımlar; hata ağacı VE/VEYA kapılarıyla olasılığı çözer.');
  // Sol: FHA tablosu
  const tx = 80, ty = 186, tw = 720, th = 430;
  D.panel(ctx, tx, ty, tw, th, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'FHA · FONKSİYONEL TEHLİKE TABLOSU', tx + 20, ty + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.9 });
  const cols = [['FONKSİYON', 160], ['ARIZA DURUMU', 216], ['ETKİ', 210], ['SINIF', 94]];
  let cx = tx + 20;
  cols.forEach(([h, w]) => { D.text(ctx, h, cx, ty + 62, { size: 9.2, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.58)', ls: 0.5 }); cx += w; });
  D.line(ctx, tx + 20, ty + 74, tx + tw - 20, ty + 74, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const rows = [
    ['Yunuslama tutumu', 'Kontrol yasasının kaybı', 'Uçuş zarfı dışına çıkma', 'Tehlikeli', B],
    ['Sensör verisi', 'Bozuk veri kabulü', 'Yanlış eksen komutu', 'Büyük', G],
    ['Aktüatör komutu', 'Limit aşımı', 'Yapısal yük / marj kaybı', 'Büyük', G],
    ['Bakım kaydı', 'Yanlış yedek parça', 'Gecikmeli tespit', 'Küçük', GD],
    ['Seyir bilgisi', 'Ekran kaybı', 'Mürettebat iş yükü artışı', 'Küçük', GD],
  ];
  const actR = Math.floor(prog(u, 0.06, 0.86) * rows.length + 0.001) % rows.length;
  rows.forEach((r, i) => {
    const y = ty + 88 + i * 62;
    const on = i === actR;
    if (on) { D.roundRect(ctx, tx + 14, y - 16, tw - 28, 48, 10); ctx.fillStyle = withAlpha(r[4], 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(r[4], 0.4); ctx.lineWidth = 1.2; ctx.stroke(); }
    let x = tx + 20;
    r.slice(0, 4).forEach((cell, ci) => {
      const w = cols[ci][1];
      D.text(ctx, cell, x, y + 10, { size: ci === 3 ? 11.2 : 12.2, family: ci === 3 ? 'mono' : 'body', weight: ci === 3 ? 700 : (ci === 0 ? 600 : 500), color: ci === 3 ? r[4] : (on || ci === 0 ? '#f2f8fd' : 'rgba(214,230,248,0.68)'), maxWidth: w - 12 });
      x += w;
    });
    D.text(ctx, String(i + 1), tx + tw - 18, y + 10, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.42)', align: 'right' });
  });
  D.text(ctx, 'Her fonksiyonun her arıza durumu etki sınıfına bağlanır → güvenlik hedefi.', tx + 20, ty + th - 22, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.56)' });

  // Sağ: hata ağacı
  const fx = 840, fy = 186, fw = 680, fh = 520;
  D.panel(ctx, fx, fy, fw, fh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'FTA · TEPE OLAY: KONTROL KAYBI', fx + 20, fy + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.9 });
  const rootX = fx + fw / 2;
  nodeBox(ctx, rootX - 160, fy + 52, 320, 58, 'KONTROL KAYBI', { color: BD, active: 0.9, sub: 'Tehlikeli · hedef ≤ 10⁻⁷ /sa', size: 16 });
  // VE kapısı
  const gateX = rootX, gateY = fy + 168;
  arrowFlow(ctx, rootX, fy + 110, gateX, gateY - 22, t, { color: BD, lw: 2, count: 2, speed: 0.4, size: 2.6, head: 7 });
  D.panel(ctx, gateX - 46, gateY - 22, 92, 46, { fill: 'rgba(246,182,78,0.12)', stroke: withAlpha(a, 0.7), r: 23, lw: 2 });
  D.text(ctx, 'VE', gateX, gateY + 5, { size: 16, family: 'mono', weight: 700, color: a, align: 'center' });
  // iki kanal
  const chY = fy + 250;
  const chA = { x: fx + 60, y: chY, w: 228, h: 76, l: 'KANAL A ARİZASI', s: 'λ = 1×10⁻⁵ /sa', c: BL };
  const chB = { x: fx + fw - 288, y: chY, w: 228, h: 76, l: 'KANAL B ARİZASI', s: 'λ = 1×10⁻⁵ /sa', c: GD };
  [chA, chB].forEach((c, i) => {
    nodeBox(ctx, c.x, c.y, c.w, c.h, c.l, { color: c.c, active: 0.85, sub: c.s, size: 14 });
    arrowFlow(ctx, c.x + c.w / 2, c.y - 2, gateX + (i === 0 ? -28 : 28), gateY + 26, t, { color: c.c, lw: 2, count: 2, speed: 0.38, size: 2.6, head: 7, dash: null });
    // alt olaylar
    for (let k = 0; k < 2; k++) {
      const bx = c.x + 20 + k * 108;
      nodeBox(ctx, bx, chY + 122, 92, 42, k ? 'İkinci arıza' : 'Birincil arıza', { color: c.c, active: 0.5, size: 10.2 });
      flow(ctx, [[bx + 46, chY + 120], [c.x + c.w / 2, c.y + c.h + 4]], t, { color: c.c, count: 1, speed: 0.4, size: 2.4, base: 0.25, offset: k * 0.3 + i * 0.2 });
    }
  });
  // sonuç formülü
  const ry = fy + 430;
  D.panel(ctx, fx + 24, ry, fw - 48, 70, { fill: 'rgba(110,231,168,0.07)', stroke: withAlpha(GD, 0.32), r: 13 });
  D.text(ctx, 'P(tepe) = P(A) × P(B) = (10⁻⁵)² = 10⁻¹⁰ /sa', fx + 44, ry + 30, { size: 15.2, family: 'mono', weight: 600, color: '#eefdf6' });
  D.text(ctx, 'Hedef ≤ 10⁻⁷: bağımsızlık kanıtlanırsa karşılanır. Ortak neden varsa VE kapısı çöker.', fx + 44, ry + 54, { size: 10.8, family: 'mono', color: 'rgba(178,244,206,0.78)', maxWidth: fw - 80 });
  const gp = 0.5 + 0.5 * Math.sin(t * 2.4);
  D.circle(ctx, fx + fw - 52, ry + 34, 16 + 3 * gp, { stroke: withAlpha(BD, 0.6 * gp), lw: 1.6 });
  D.text(ctx, '!', fx + fw - 52, ry + 40, { size: 18, family: 'body', weight: 700, color: BD, align: 'center' });
}

// ===========================================================================
// SAHNE 3 — FMEA, FMES ve CCA
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('FMEA, FMES ve CCA', 'Bileşenden yukarı FMEA; bağımsızlığı sorgulayan CCA: ZSA, PRA, CMA.');
  // Sol: FMEA tablosu
  const tx = 80, ty = 186, tw = 760, th = 516;
  D.panel(ctx, tx, ty, tw, th, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'FMEA → FMES · HATA MODU VE ETKİ ANALİZİ', tx + 20, ty + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.9 });
  const heads = [['BİLEŞEN', 140], ['ARIZA MODU', 176], ['YEREL ETKİ', 160], ['SİSTEM ETKİSİ', 174], ['TESPİT', 90]];
  let hx = tx + 20;
  heads.forEach(([h, w]) => { D.text(ctx, h, hx, ty + 58, { size: 8.8, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.56)', ls: 0.4 }); hx += w; });
  D.line(ctx, tx + 20, ty + 70, tx + tw - 20, ty + 70, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const rows = [
    ['Sensör arayüzü', 'Açık devre', 'Veri kaybı', 'Yedeğe geçiş', 'BIT', a],
    ['İşlemci', 'Watchdog durması', 'Görev gecikmesi', 'Güvenli çıkış', 'Test', BL],
    ['FPGA G/Ç', 'Bit hatası', 'Yanlış çerçeve', 'CRC reddi', 'CRC', V],
    ['Güç kartı', 'Kısa devre', 'Kanal kaybı', 'İkinci kanal aktif', 'Akım izleme', GD],
    ['Konnektör', 'Gevşeme / sürtünme', 'Titreşimde kesinti', 'Aralıklı hata', 'Görsel + ölçüm', B],
  ];
  const act = Math.floor(prog(u, 0.06, 0.86) * rows.length + 0.001) % rows.length;
  rows.forEach((r, i) => {
    const y = ty + 88 + i * 68;
    const on = i === act;
    if (on) { D.roundRect(ctx, tx + 14, y - 18, tw - 28, 54, 10); ctx.fillStyle = withAlpha(r[5], 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(r[5], 0.38); ctx.lineWidth = 1.2; ctx.stroke(); }
    let x = tx + 20;
    r.slice(0, 5).forEach((cell, ci) => {
      D.text(ctx, cell, x, y + 12, { size: 11.4, family: 'body', weight: ci === 4 ? 600 : (ci === 0 ? 600 : 500), color: on || ci === 0 ? '#f1f7fd' : 'rgba(214,230,248,0.68)', maxWidth: heads[ci][1] - 10 });
      x += heads[ci][1];
    });
    D.circle(ctx, tx + tw - 24, y + 7, 4, { fill: withAlpha(r[5], on ? 0.9 : 0.4) });
    if (on) flow(ctx, [[tx + 20, y + 40], [tx + tw - 26, y + 40]], t, { color: r[5], count: 3, speed: 0.4, size: 2.4, lw: 1.6, base: 0.15 });
  });
  D.text(ctx, 'FMES: modların sistem seviyesinde özeti ve güvenlik etkisi.', tx + 20, ty + th - 36, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.56)' });
  D.text(ctx, 'Tespit yöntemi, arızanın fark edilme süresini ve dolaylı riskini değiştirir.', tx + 20, ty + th - 16, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.46)' });

  // Sağ: CCA üçlüsü + kalkan
  const rx = 876, rw = 644, ry = 186, rh = 516;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'CCA · BAĞIMSIZLIK SORGUSU', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.9 });
  const cx = rx + rw / 2, cy = ry + 286;
  // kalkan
  const shp = 1 + 0.025 * Math.sin(t * 2.2);
  ctx.save(); ctx.translate(cx, cy); ctx.scale(shp, shp);
  ctx.beginPath();
  ctx.moveTo(0, -98); ctx.lineTo(72, -74); ctx.lineTo(72, -8); ctx.quadraticCurveTo(66, 58, 0, 96); ctx.quadraticCurveTo(-66, 58, -72, -8); ctx.lineTo(-72, -74); ctx.closePath();
  ctx.fillStyle = 'rgba(246,182,78,0.1)'; ctx.fill();
  ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();
  D.text(ctx, 'BAĞIMSIZLIK', cx, cy - 22, { size: 20, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  D.text(ctx, 'ortak neden yok', cx, cy + 4, { size: 10.8, family: 'mono', color: withAlpha(a, 0.9), align: 'center' });
  D.text(ctx, '✓', cx, cy + 42, { size: 32, family: 'body', weight: 700, color: GD, align: 'center' });

  const cca = [
    { k: 'ZSA', t: 'Bölgesel güvenlik', s: 'Yangın, sıvı, sıcaklık, titreşim', x: rx + 30, y: ry + 62, c: BL },
    { k: 'PRA', t: 'Özel riskler', s: 'Yıldırım, kuş, lastik, HIRF', x: rx + rw - 262, y: ry + 62, c: V },
    { k: 'CMA', t: 'Ortak mod', s: 'Aynı tasarım, yazılım, üretim', x: rx + 30, y: ry + 376, c: GD },
  ];
  cca.forEach((c, i) => {
    nodeBox(ctx, c.x, c.y, 232, 78, c.k, { color: c.c, active: 0.85, sub: c.s, align: 'left', size: 16 });
    D.text(ctx, c.t, c.x + 232, c.y + 24, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(c.c, 0.82), align: 'right' });
  });
  // tehdit okları ve kalkanın engellemesi
  const threats = [
    { x1: rx + 120, y1: ry + 148, x2: cx - 56, y2: cy - 44, c: BL },
    { x1: rx + rw - 120, y1: ry + 148, x2: cx + 56, y2: cy - 44, c: V },
    { x1: rx + 150, y1: ry + 370, x2: cx - 44, y2: cy + 54, c: GD },
  ];
  threats.forEach((th, i) => {
    D.line(ctx, th.x1, th.y1, th.x2, th.y2, { color: withAlpha(th.c, 0.3), lw: 2, dash: [6, 5] });
    const s = mod(t * 0.4 + i * 0.28, 1);
    const px = lerp(th.x1, th.x2, s), py = lerp(th.y1, th.y2, s);
    D.glowDot(ctx, px, py, 3.2, th.c, 12, 0.9);
    // kalkan dalgası
    const p = mod(t * 0.55 + i * 0.3, 1);
    D.circle(ctx, th.x2, th.y2, 6 + p * 26, { stroke: withAlpha(th.c, (1 - p) * 0.45), lw: 1.8 });
  });
  // alt not
  D.text(ctx, 'ZSA + PRA + CMA birlikte: yedekliliğin gerçekten bağımsız olduğunu gösterir.', rx + 30, ry + rh - 64, { size: 11.4, family: 'mono', color: 'rgba(206,222,244,0.68)', maxWidth: rw - 60 });
  D.text(ctx, 'DO-160G kalifikasyonu da bölgesel bütünlüğün kanıtıdır.', rx + 30, ry + rh - 42, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  D.text(ctx, 'FMEA/FMES: bileşen → etki  ·  CCA: mimari → bağımsızlık', rx + 30, ry + rh - 18, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(a, 0.75) });
}

// ===========================================================================
// SAHNE 4 — Güvenlik Hedefinden DAL'a
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Güvenlik Hedefinden DAL’a', 'FTA kesim kümeleri güvenlik gereksinimlerine, onlar da FDAL/IDAL ve kanıt düzeyine dönüşür.');
  // İlk satır: 4 dönüşüm düğümü
  const chain = [
    { k: 'TEHLİKE', t: 'FTA kesim kümeleri', s: 'Kabul edilemez birleşimler', c: BD },
    { k: 'GÜVENLİK HEDEFİ', t: 'Gereksinim + olasılık', s: '≤ 10⁻⁷ /sa', c: a },
    { k: 'DAL TAHSİSİ', t: 'FDAL B → IDAL B', s: 'Mimari + CCA', c: B },
    { k: 'KANIT', t: 'DO-178C · DO-254', s: '69 hedef · 18 bağımsız', c: GD },
  ];
  const cw = 320, cg = 36, cy = 190, ch = 108;
  const active = Math.floor(prog(u, 0.05, 0.86) * 4 + 0.001) % 4;
  chain.forEach((c, i) => {
    const x = 80 + i * (cw + cg);
    const on = i <= active;
    nodeBox(ctx, x, cy, cw, ch, c.k, { color: c.c, active: on ? 0.9 : 0.1, sub: c.t, size: 16, align: 'left', alpha: on ? 1 : 0.55 });
    D.text(ctx, c.s, x + 16, cy + ch - 14, { size: 10.6, family: 'mono', color: withAlpha(c.c, on ? 0.85 : 0.4) });
    if (i < 3) arrowFlow(ctx, x + cw + 4, cy + ch / 2, x + cw + cg - 4, cy + ch / 2, t, { color: c.c, lw: 2, count: 2, speed: 0.4, size: 2.8, head: 8, alpha: on ? 1 : 0.3 });
  });

  // Sol: olasılık bütçesi (log ölçek)
  const lx = 80, ly = 338, lw = 720, lh = 250;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'OLASILIK BÜTÇESİ · LOG ÖLÇEK (uçuş saati başına)', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.8 });
  const x0 = lx + 54, x1 = lx + lw - 36, baseY = ly + 156;
  const lo = -16, hi = -2;
  const xOf = (e) => lerp(x0, x1, clamp((e - lo) / (hi - lo), 0, 1));
  D.line(ctx, x0, baseY, x1, baseY, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  for (let e = lo; e <= hi; e += 1) {
    const x = xOf(e);
    D.line(ctx, x, baseY - (e % 2 === 0 ? 7 : 4), x, baseY + 4, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    if (e % 2 === 0) D.text(ctx, `10${String(e).split('').map((ch) => ({ '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }[ch] || ch)).join('')}`, x, baseY + 20, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  }
  // hedef bölgeleri
  const marks = [
    { e: Math.log10(1e-9), l: 'Felaket hedefi', c: BD },
    { e: Math.log10(1e-7), l: 'Tehlikeli hedef', c: a },
    { e: Math.log10(1e-5), l: 'Büyük hedef', c: B },
  ];
  marks.forEach((m, i) => {
    const x = xOf(m.e);
    D.line(ctx, x, baseY - 46, x, baseY + 2, { color: withAlpha(m.c, 0.65), lw: 1.8, dash: [4, 4] });
    D.text(ctx, m.l, x, baseY - 54 - (i % 2) * 16, { size: 9.4, family: 'mono', weight: 600, color: m.c, align: 'center' });
  });
  // mimari olasılık noktası (animasyonlu)
  const pArch = 1e-10;
  const ax = xOf(Math.log10(pArch));
  const pul = 0.6 + 0.4 * Math.sin(t * 3.2);
  D.glowDot(ctx, ax, baseY - 16, 5.5, GD, 18, pul);
  D.text(ctx, 'İki bağımsız kanal: 10⁻¹⁰', ax + 14, baseY - 38, { size: 10.6, family: 'mono', weight: 600, color: GD });
  // CCF noktası
  const ccfX = xOf(Math.log10(5e-8));
  D.glowDot(ctx, ccfX, baseY - 4, 4.4, BD, 14, 0.75 + 0.25 * Math.sin(t * 2.8));
  D.text(ctx, 'ortak neden 5×10⁻⁸', ccfX + 10, baseY + 36, { size: 10.2, family: 'mono', color: BD });
  D.text(ctx, 'Ortak neden devreye girerse bütçe hedefin çok yakınına gelir.', lx + 20, ly + lh - 16, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.54)' });

  // Sağ: güvenlik gereksinimi → test örneği
  const rx = 836, rw = 684, ry = 338, rh = 250;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(B, 0.28), r: 18 });
  D.text(ctx, 'HEDEFİN SOMUT KARŞILIĞI', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: B, ls: 0.8 });
  const steps = [
    ['GÜVENLİK GEREKSİNİMİ', 'Arızada 100 ms içinde güvenli çıkış'],
    ['YAZILIM GEREKSİNİMİ (HLR)', 'Watchdog kesintisi → güvenli çıkış rutini'],
    ['TASARIM / KOD', 'Zamanlayıcı + çıkış maskesi + bağımsız izleyici'],
    ['DOĞRULAMA', 'Arıza enjeksiyonu testi: ölçülen ≤ 100 ms'],
  ];
  steps.forEach(([k, v], i) => {
    const y = ry + 56 + i * 40;
    D.circle(ctx, rx + 34, y + 10, 5.4, { fill: withAlpha(B, 0.9) });
    if (i < 3) D.line(ctx, rx + 34, y + 16, rx + 34, y + 38, { color: withAlpha(B, 0.3), lw: 1.6 });
    D.text(ctx, k, rx + 52, y + 4, { size: 9.6, family: 'mono', weight: 700, color: B });
    D.text(ctx, v, rx + 52, y + 22, { size: 13.4, family: 'display', weight: 500, color: '#f3f8fd', maxWidth: rw - 76 });
  });
  D.text(ctx, 'İyi güvenlik mühendisi: “gerçekten bağımsız mı?” diye sorar.', rx + 20, ry + rh - 18, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Alt bant
  D.panel(ctx, 80, 612, 1440, 104, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.22), r: 16 });
  D.text(ctx, 'DAL BİR KALİTE NOTU DEĞİL, GEREKLİ KANITIN DERİNLİĞİDİR', 104, 642, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.8 });
  D.paragraph(ctx, 'FHA/FTA çıktısı; güvenlik gereksinimlerine, tasarım kısıtlarına (ayrım, bağımsızlık, koruma) ve DAL tahsisine dönüşür. Bu çıktılar ARP4754A süreciyle DO-178C ve DO-254 planlarına akar.', 104, 668, 1360, { size: 12.6, color: 'rgba(218,232,248,0.78)', lh: 1.48, maxLines: 2 });
  flow(ctx, [[104, 706], [1496, 706]], t, { color: a, count: 7, speed: 0.26, size: 2.8, lw: 2, base: 0.2 });
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
