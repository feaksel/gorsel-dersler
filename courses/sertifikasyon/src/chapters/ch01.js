// Bölüm 01 — Havacılık Düzenleyici Çerçeve (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, flow, arrowFlow, hudCard, nodeBox, photoPanel, checkDot, sweep, biArrow } from './kit.js';

const A = '#c9b27a', G = '#f6b64e', B = '#7fb8ff', GD = '#6ee7a8', BD = '#ff7a6b', V = '#b8a5ff';

// ===========================================================================
// SAHNE 1 — ICAO ve Chicago Sözleşmesi
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('ICAO ve Chicago Sözleşmesi', '1944 Chicago Sözleşmesi, ICAO ve Ek 8: standartlar uluslararası, onaylar ulusal.');
  // Sol: ICAO amblemi — 193 üye noktası dönen yörüngede
  const cx = 280, cy = 420, R = 168;
  const halo = ctx.createRadialGradient(cx, cy, 20, cx, cy, R * 1.6);
  halo.addColorStop(0, withAlpha(b, 0.18)); halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo; ctx.fillRect(cx - R * 1.7, cy - R * 1.7, R * 3.4, R * 3.4);
  D.circle(ctx, cx, cy, R, { fill: 'rgba(7,12,22,0.86)', stroke: withAlpha(a, 0.55), lw: 2.2 });
  D.circle(ctx, cx, cy, R * 0.82, { stroke: withAlpha(b, 0.28), lw: 1.3, dash: [4, 7] });
  D.circle(ctx, cx, cy, R * 0.6, { stroke: withAlpha(a, 0.18), lw: 1.2 });
  // dönen üye noktaları
  for (let i = 0; i < 193; i++) {
    const layer = i < 120 ? 1 : 2;
    const ang = (i / (layer === 1 ? 120 : 73)) * TAU + (layer === 1 ? t * 0.09 : -t * 0.05);
    const rr = R * (layer === 1 ? 0.92 : 0.73);
    const x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr * 0.86;
    const pulse = 0.45 + 0.55 * Math.abs(Math.sin(ang * 3 + t * 1.4 + i));
    D.circle(ctx, x, y, layer === 1 ? 1.7 : 1.4, { fill: withAlpha(i % 9 === 0 ? b : a, pulse) });
  }
  // tarama yayı
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.7);
  ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.shadowColor = b; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.arc(0, 0, R * 0.92, 0, 0.7); ctx.stroke();
  ctx.restore();
  // merkez: Ek 8 rozeti
  D.circle(ctx, cx, cy, 64, { fill: 'rgba(10,16,28,0.96)', stroke: withAlpha(b, 0.7), lw: 2.4 });
  D.text(ctx, 'EK 8', cx, cy - 4, { size: 30, family: 'display', weight: 700, color: '#f5f9fe', align: 'center' });
  D.text(ctx, 'UÇUŞA ELVERİŞLİLİK', cx, cy + 22, { size: 9.6, family: 'mono', weight: 700, color: b, align: 'center', ls: 0.9 });
  D.text(ctx, 'ICAO · 1944', cx + 40, cy - 44, { size: 10.6, family: 'mono', weight: 700, color: a, align: 'center' });

  // Sağ: hiyerarşi akışı
  const steps = [
    { t: 'CHICAGO SÖZLEŞMESİ', s: '7 Aralık 1944 · 52 imzacı → bugün 193 üye', c: a, v: '1944' },
    { t: 'ICAO EKLERİ', s: '19 Ek · standartlar ve önerilen uygulamalar (SARPs)', c: G, v: '1947' },
    { t: 'EK 8 · UÇUŞA ELVERİŞLİLİK', s: 'Asgari standartlar; ülkeler ulusal mevzuatına aktarır', c: B, v: '193 üye' },
    { t: 'ULUSAL OTORİTELER', s: 'FAA · EASA · SHGM — sertifikayı veren ve denetleyen kurumlar', c: GD, v: '3 örnek' },
  ];
  const sx = 590, sw = 880, sy0 = 196, sh = 86, sg = 28;
  const active = Math.floor(prog(u, 0.06, 0.78) * 4);
  steps.forEach((st, i) => {
    const y = sy0 + i * (sh + sg);
    const on = i <= active;
    nodeBox(ctx, sx, y, sw, sh, st.t, { color: st.c, active: on ? 0.85 : 0.1, align: 'left', size: 17.5, sub: st.s, alpha: on ? 1 : 0.55, fill: D.mix('#08101c', st.c, on ? 0.07 : 0.02) });
    D.tag(ctx, sx + sw - 16, y + sh / 2, st.v, { color: st.c, bg: withAlpha(st.c, 0.12), border: withAlpha(st.c, 0.32), size: 11.5, align: 'right', weight: 700 });
    if (i < 3) {
      arrowFlow(ctx, sx + sw / 2, y + sh + 3, sx + sw / 2, y + sh + sg - 3, t, { color: st.c, lw: 2, count: 2, speed: 0.4, size: 2.8, head: 8, alpha: on ? 1 : 0.35 });
      D.text(ctx, ['standart üretir', 'standart aktarılır', 'onay verilir'][i], sx + sw / 2 + 16, y + sh + sg / 2 + 4, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.5)' });
    }
  });

  // Alt: ICAO'nun sınırı
  const ny = 660;
  D.panel(ctx, 80, ny, 1400, 104, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.24), r: 18 });
  D.text(ctx, 'ICAO NE YAPAR, NE YAPMAZ?', 104, ny + 28, { size: 10.8, family: 'mono', weight: 700, color: a, ls: 1 });
  const yes = ['Asgari standartları ve Ekleri yayımlar', 'Üye ülkeler arasında ortak güvenlik dili kurar', 'Denetim ve farklılık bildirimlerini izler'];
  const no = ['Doğrudan tip sertifikası vermez', 'Ulusal otoritenin yerine geçmez', 'Uçağı tek başına uçuşa elverişli ilan etmez'];
  yes.forEach((s, i) => { checkDot(ctx, 112, ny + 52 + i * 18, 6, true, GD); D.text(ctx, s, 126, ny + 56 + i * 18, { size: 11.4, family: 'body', color: 'rgba(218,234,250,0.82)' }); });
  no.forEach((s, i) => { checkDot(ctx, 772, ny + 52 + i * 18, 6, true, BD); D.text(ctx, '✕', 767, ny + 56 + i * 18, { size: 10.5, family: 'body', weight: 700, color: '#1a0709', align: 'center' }); D.text(ctx, s, 786, ny + 56 + i * 18, { size: 11.4, family: 'body', color: 'rgba(218,234,250,0.82)' }); });
}

// ===========================================================================
// SAHNE 2 — FAA ve 14 CFR
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('FAA ve 14 CFR', '14 CFR’nin kırk yıllık kuralları: Part 21 onay kapısı, Part 25 hava değerlik standardı.');
  photoPanel(ctx, 'img/history/faa-hq.webp', 80, 188, 330, 250, t, {
    accent: b, badge: 'FAA · 1958', caption: 'FAA merkez binası ve tabela · Wikimedia Commons · CC BY-SA 4.0', alpha: ep(u, 0.02, 0.12), alignY: 0.32,
  });
  sweep(ctx, 80, 188, 330, 250, t, b, 0.1);
  // sol alt: 1958 → bugün zaman şeridi
  D.panel(ctx, 80, 458, 330, 150, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.24), r: 16 });
  D.text(ctx, 'FAA’NIN KURULUŞU', 100, 484, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.9 });
  D.text(ctx, '1958', 100, 528, { size: 38, family: 'display', weight: 600, color: '#f5f9fe' });
  D.text(ctx, 'Federal Havacılık Kanunu', 100, 554, { size: 12.4, family: 'body', color: 'rgba(214,230,248,0.72)' });
  const yrs = [1958, 1965, 1980, 2007, 2026];
  yrs.forEach((y, i) => {
    const x = 104 + i * 62;
    D.line(ctx, 104, 586, 382, 586, { color: 'rgba(255,255,255,0.14)', lw: 1.4 });
    D.circle(ctx, x, 586, 4.4, { fill: i === 0 ? b : 'rgba(255,255,255,0.24)' });
    D.text(ctx, String(y), x, 604, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  });
  const p = mod(t * 0.12, 1);
  D.glowDot(ctx, lerp(104, 382, p), 586, 3, b, 10, 0.9);

  // Sağ: Part şeması
  const parts = [
    { p: 'Part 21', t: 'Sertifikasyon prosedürleri', s: 'TC · STC · TSOA · PC · PMA', c: G, big: true },
    { p: 'Part 23', t: 'Küçük uçaklar', s: 'Hava değerlik standardı', c: B },
    { p: 'Part 25', t: 'Nakliye uçağı', s: 'Hava değerlik + EWIS', c: B, big: true },
    { p: 'Part 27 / 29', t: 'Helikopterler', s: 'Normal / nakliye', c: '#9ed36a' },
    { p: 'Part 33 / 35', t: 'Motor / pervane', s: 'Tasarım standartları', c: V },
    { p: 'Part 43 / 145', t: 'Bakım', s: 'Sürekli uçuşa elverişlilik', c: '#ff9f7a' },
  ];
  const gx0 = 452, gw = 486, gh = 104, gg = 22, gy0 = 186;
  const focus = Math.floor(prog(u, 0.06, 0.8) * parts.length);
  parts.forEach((pt, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = gx0 + col * (gw + gg), y = gy0 + row * (gh + gg);
    const on = i === focus || i === 0;
    D.panel(ctx, x, y, gw, gh, { fill: D.mix('#08101c', pt.c, on ? 0.09 : 0.025), stroke: withAlpha(pt.c, on ? 0.58 : 0.16), r: 15, lw: on ? 1.9 : 1.1 });
    D.text(ctx, pt.p, x + 18, y + 34, { size: 11.4, family: 'mono', weight: 700, color: pt.c, ls: 0.8 });
    D.text(ctx, pt.t, x + 18, y + 63, { size: 20, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, pt.s, x + 18, y + 86, { size: 11.6, family: 'mono', color: 'rgba(206,222,244,0.6)' });
    if (pt.big) D.tag(ctx, x + gw - 14, y + 26, 'ODAK', { color: pt.c, bg: withAlpha(pt.c, 0.1), border: withAlpha(pt.c, 0.3), size: 8.8, align: 'right', weight: 700 });
  });

  // Alt: kural → AC → yetkili → onay akışı (tam genişlik)
  const fy = 614, fw = 1440;
  D.panel(ctx, 80, fy, fw, 138, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.24), r: 18 });
  D.text(ctx, 'UYUMLULUK NASIL GÖSTERİLİR?', 104, fy + 26, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 1 });
  const fSteps = [
    ['KURAL', '14 CFR Part 25', G],
    ['REHBER', 'AC 20-115D · AC 20-152A', B],
    ['İNCELEME', 'DER / ODA / otorite', V],
    ['ONAY', 'TC · STC · TSOA', GD],
  ];
  fSteps.forEach(([k, v, c], i) => {
    const x = 104 + i * 348;
    const on = prog(u, 0.04 + i * 0.08, 0.14 + i * 0.08) > 0;
    nodeBox(ctx, x, fy + 38, 326, 64, k, { color: c, active: on ? 0.9 : 0.15, sub: v, size: 16, alpha: on ? 1 : 0.55 });
    if (i < 3) arrowFlow(ctx, x + 330, fy + 70, x + 344, fy + 70, t, { color: c, lw: 1.8, count: 1, speed: 0.45, size: 2.4, head: 6, alpha: on ? 1 : 0.35 });
  });
  D.text(ctx, 'Danışma genelgesi (AC): kural değil, kuralı karşılamanın kabul edilmiş bir yolu.', 104, fy + 118, { size: 11.4, family: 'body', color: 'rgba(214,230,248,0.7)' });
  flow(ctx, [[104, fy + 128], [1496, fy + 128]], t, { color: b, count: 7, speed: 0.3, size: 2.4, lw: 1.5, base: 0.16 });
}

// ===========================================================================
// SAHNE 3 — EASA, CS ve Part-21
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('EASA, CS ve Part-21', 'Köln’den Avrupa’ya: Part-21 onay süreçleri, CS-23/25 ve karşılıklı tanıma.');
  photoPanel(ctx, 'img/history/easa-hq.webp', 80, 188, 330, 250, t, {
    accent: b, badge: 'EASA · KÖLN', caption: 'EASA binası, Köln · Wikimedia Commons · CC BY-SA 3.0', alpha: ep(u, 0.02, 0.12), alignY: 0.42,
  });
  sweep(ctx, 80, 188, 330, 250, t, b, 0.1);
  // Sol alt: EASA zaman çizelgesi
  D.panel(ctx, 80, 458, 330, 292, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.24), r: 16 });
  D.text(ctx, 'EASA’NIN DOĞUŞU', 100, 486, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.9 });
  const tl = [['2002', 'Kuruluş tüzüğü (1592/2002)'], ['2003', 'Görevleri devraldı'], ['2008', 'JAA fonksiyonları tamamlandı'], ['2018', 'Temel Tüzük 2018/1139']];
  tl.forEach(([y, txt], i) => {
    const yy = 518 + i * 54;
    D.circle(ctx, 108, yy, 5, { fill: withAlpha(b, 0.85) });
    if (i < tl.length - 1) D.line(ctx, 108, yy + 7, 108, yy + 46, { color: withAlpha(b, 0.28), lw: 1.4 });
    D.text(ctx, y, 126, yy + 4, { size: 13, family: 'display', weight: 600, color: b });
    D.text(ctx, txt, 176, yy + 4, { size: 12.2, family: 'body', color: 'rgba(220,232,248,0.82)', maxWidth: 214 });
  });

  // Sağ: Part-21 alt bölümleri ve CS
  const sx = 452, sy = 186;
  D.text(ctx, 'PART-21 · TASARIM VE ÜRETİM ONAYLARI', sx, sy + 10, { size: 10.6, family: 'mono', weight: 700, color: G, ls: 1 });
  const subs = [
    { k: 'Subpart B', t: 'Tip sertifikaları', c: G },
    { k: 'Subpart D', t: 'Değişiklikler / STC', c: B },
    { k: 'Subpart G', t: 'Üretim kuruluşu (POA)', c: GD },
    { k: 'Subpart J', t: 'Tasarım kuruluşu (DOA)', c: V },
    { k: 'Subpart O', t: 'ETSO yetkilendirmesi', c: '#ff9f7a' },
  ];
  const active = Math.floor(prog(u, 0.08, 0.78) * 5);
  subs.forEach((s, i) => {
    const x = sx + (i % 3) * 316, y = sy + 34 + Math.floor(i / 3) * 106;
    const on = i <= active;
    D.panel(ctx, x, y, 296, 88, { fill: D.mix('#08101c', s.c, on ? 0.09 : 0.02), stroke: withAlpha(s.c, on ? 0.55 : 0.16), r: 14, lw: on ? 1.8 : 1.1 });
    D.text(ctx, s.k, x + 16, y + 28, { size: 10.8, family: 'mono', weight: 700, color: s.c, ls: 0.6 });
    D.text(ctx, s.t, x + 16, y + 58, { size: 18, family: 'display', weight: 600, color: '#f5f9fe', maxWidth: 262 });
    if (on) flow(ctx, [[x + 16, y + 74], [x + 280, y + 74]], t, { color: s.c, count: 2, speed: 0.35, size: 2.4, lw: 1.6, offset: i * 0.17 });
  });

  // CS ve AMC şeridi
  const cy = 470;
  D.panel(ctx, 754, cy, 618, 100, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(B, 0.28), r: 16 });
  D.text(ctx, 'ŞARTNAME + KABUL EDİLEBİLİR YOL', 774, cy + 26, { size: 10, family: 'mono', weight: 700, color: B, ls: 0.9 });
  D.text(ctx, 'CS-23 · CS-25 · CS-27 · CS-29', 774, cy + 56, { size: 19, family: 'display', weight: 600, color: '#f5f9fe' });
  D.text(ctx, 'AMC / GM → uyumluluğun kabul edilebilir yolları', 774, cy + 82, { size: 11.8, family: 'mono', color: 'rgba(214,230,248,0.68)' });

  // Alt: FAA ↔ EASA köprüsü
  const by = 598, bh = 152;
  D.panel(ctx, 452, by, 920, bh, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.24), r: 18 });
  const f1 = { x: 490, y: by + 34, w: 230, h: 84 }, f2 = { x: 1104, y: by + 34, w: 230, h: 84 };
  nodeBox(ctx, f1.x, f1.y, f1.w, f1.h, 'FAA', { color: G, active: 0.9, sub: '14 CFR · AC · TSOA', size: 24 });
  nodeBox(ctx, f2.x, f2.y, f2.w, f2.h, 'EASA', { color: B, active: 0.9, sub: 'Part-21 · AMC · ETSOA', size: 24 });
  biArrow(ctx, f1.x + f1.w + 12, by + 76, f2.x - 12, by + 76, t, { color: GD, lw: 2.4, label: 'BASA · karşılıklı tanıma', size: 11.5 });
  D.text(ctx, 'İkili Havacılık Güvenliği Anlaşmaları: bir tarafın onayının diğerinde kabulünü kolaylaştırır.', 490, by + 136, { size: 11.6, family: 'body', color: 'rgba(214,230,248,0.66)' });
}

// ===========================================================================
// SAHNE 4 — SHGM ve Onay Türleri
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('SHGM ve Onay Türleri', 'TC, STC, TSO/ETSO ve C of A: hangi belge neyi onaylar?');
  // Sol: SHGM kartı
  D.panel(ctx, 80, 186, 330, 300, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(G, 0.32), r: 18 });
  D.tag(ctx, 100, 212, 'ULUSAL OTORİTE', { color: G, bg: 'rgba(246,182,78,0.1)', border: 'rgba(246,182,78,0.3)', size: 10, weight: 700 });
  D.text(ctx, 'SHGM', 100, 262, { size: 40, family: 'display', weight: 700, color: '#f5f9fe' });
  D.text(ctx, 'Sivil Havacılık Genel Müdürlüğü', 100, 288, { size: 12.6, family: 'body', color: 'rgba(220,232,248,0.78)' });
  D.text(ctx, 'Ulaştırma ve Altyapı Bakanlığı’na bağlı', 100, 310, { size: 11.4, family: 'mono', color: 'rgba(206,222,244,0.56)' });
  // kontrol listesi
  const items = [['ICAO Ekleri ile uyum', GD], ['AB mevzuatıyla harmonizasyon', GD], ['SHY-21 tasarım/sertifikasyon', G], ['SHY-145 bakım · SHY-147 eğitim', B]];
  items.forEach(([txt, c], i) => {
    const yy = 348 + i * 30;
    checkDot(ctx, 108, yy, 7.5, true, c);
    D.text(ctx, txt, 126, yy + 4, { size: 12.2, family: 'body', color: 'rgba(222,234,248,0.84)' });
  });
  // dönen mühür
  const sx2 = 348, sy2 = 238;
  ctx.save(); ctx.translate(sx2, sy2); ctx.rotate(t * 0.35);
  ctx.strokeStyle = withAlpha(G, 0.45); ctx.lineWidth = 1.6; ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.arc(0, 0, 28, 0, TAU); ctx.stroke(); ctx.restore();
  D.circle(ctx, sx2, sy2, 20, { fill: 'rgba(246,182,78,0.14)', stroke: withAlpha(G, 0.7), lw: 1.8 });
  D.text(ctx, '✓', sx2, sy2 + 6, { size: 16, family: 'body', weight: 700, color: G, align: 'center' });

  // Kapsam uyarısı (sol alt)
  D.panel(ctx, 80, 504, 330, 244, { fill: 'rgba(246,182,78,0.06)', stroke: withAlpha(G, 0.26), r: 16 });
  D.text(ctx, 'KAPSAM UYARISI', 100, 532, { size: 10.2, family: 'mono', weight: 700, color: G, ls: 1 });
  D.paragraph(ctx, 'Bu ders eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Onay yolları ve sürümler otoriteyle doğrulanmalıdır.', 100, 556, 290, { size: 12.2, color: 'rgba(230,238,248,0.8)', lh: 1.5, maxLines: 5 });
  D.text(ctx, 'Harmonize düzenleme, ulusal uygulamayı kolaylaştırır.', 100, 714, { size: 11.4, family: 'mono', color: 'rgba(206,222,244,0.58)', maxWidth: 288 });

  // Sağ: onay kartları
  const cards = [
    { k: 'TC', t: 'Tip sertifikası', d: 'Uçak modelinin tasarımının tamamı', c: G, ex: 'Yeni uçak modeli' },
    { k: 'STC', t: 'Ek tip sertifikası', d: 'Onaylı tasarımda büyük değişiklik', c: B, ex: 'Cam kokpit yenileme' },
    { k: 'TSO / ETSO', t: 'Cihaz asgari performansı', d: 'Belirli cihazın performans standardı', c: V, ex: 'Mode S transponder' },
    { k: 'C of A', t: 'Uçuşa elverişlilik belgesi', d: 'Tek bir uçağın uçabilecek durumu', c: GD, ex: 'Her uçağa ayrı düzenlenir' },
  ];
  const cx0 = 446, cw = 512, ch = 118, cg = 20, cy0 = 186;
  const active = Math.floor(prog(u, 0.08, 0.8) * 4);
  cards.forEach((c, i) => {
    const x = cx0 + (i % 2) * (cw + cg), y = cy0 + Math.floor(i / 2) * (ch + cg);
    const on = i <= active;
    D.panel(ctx, x, y, cw, ch, { fill: D.mix('#08101c', c.c, on ? 0.09 : 0.02), stroke: withAlpha(c.c, on ? 0.58 : 0.16), r: 16, lw: on ? 1.8 : 1.1 });
    D.tag(ctx, x + 18, y + 30, c.k, { color: '#08101a', bg: withAlpha(c.c, on ? 0.95 : 0.4), size: 12, weight: 700 });
    D.text(ctx, c.t, x + 18, y + 66, { size: 20, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, c.d, x + 18, y + 90, { size: 12.4, family: 'body', color: 'rgba(216,230,248,0.74)' });
    D.text(ctx, c.ex, x + cw - 18, y + 30, { size: 10.4, family: 'mono', color: withAlpha(c.c, 0.85), align: 'right' });
    if (on) {
      const fw = (cw - 36) * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i)));
      D.roundRect(ctx, x + 18, y + ch - 10, cw - 36, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, x + 18, y + ch - 10, fw, 3, 1.5); ctx.fillStyle = withAlpha(c.c, 0.8); ctx.fill();
      flow(ctx, [[x + 18, y + ch - 6], [x + cw - 18, y + ch - 6]], t, { color: c.c, count: 2, speed: 0.35, size: 2.4, base: 0, offset: i * 0.2 });
    }
  });

  // Sağ alt: fotoğraf + "onay yolu" mini
  photoPanel(ctx, 'img/history/maintenance-hangar.webp', 1220, 470, 300, 180, t, {
    accent: GD, badge: 'BAKIM HANGARI', caption: 'Teuge Havalimanı bakım hangarı · Wikimedia Commons · CC BY-SA 4.0', alpha: ep(u, 0.1, 0.2), alignY: 0.5,
  });
  sweep(ctx, 1220, 470, 300, 180, t, GD, 0.09);
  D.text(ctx, 'Onaylar birbirinin yerine geçmez:', 446, 670, { size: 13, family: 'display', weight: 600, color: G });
  D.paragraph(ctx, 'TSO’lu cihaz takmak uçağı onaylı yapmaz. Kurulum; güç, soğutma, arayüz, kablaj ve yerleşim açısından STC veya tip değişikliği kapsamında ayrıca değerlendirilir.', 446, 696, 730, { size: 12.6, color: 'rgba(218,232,248,0.76)', lh: 1.5, maxLines: 3 });
  flow(ctx, [[446, 756], [1176, 756]], t, { color: G, count: 5, speed: 0.28, size: 2.8, lw: 2, base: 0.2 });
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
