// Bölüm 05 — DO-178C Ekleri (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, checkDot, sweep } from './kit.js';

const A = '#b8a5ff', G = '#f6b64e', B = '#6fd6ff', GD = '#6ee7a8', BD = '#ff7a6b', BL = '#7fb8ff', V = '#b8a5ff';

// ===========================================================================
// SAHNE 1 — DO-330: Araç Nitelendirme
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('DO-330: Araç Nitelendirme', 'İki soru, üç kriter, beş TQL: araç gerçekten kanıt üretiyorsa nitelendirilir.');
  // Sol: karar ağacı
  const lx = 80, ly = 186, lw = 560, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'NİTELENDİRME GEREKİR Mİ?', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.9 });
  const q1Y = ly + 56;
  nodeBox(ctx, lx + 24, q1Y, lw - 48, 78, '1 · Süreçleri otomatikleştiriyor / azaltıyor mu?', { color: B, active: 0.85, sub: 'DO-178C’nin bir adımını ortadan kaldırıyor veya hızlandırıyor mu?', size: 13.6 });
  arrowFlow(ctx, lx + lw / 2, q1Y + 82, lx + lw / 2, q1Y + 116, t, { color: B, lw: 2, count: 2, speed: 0.4, size: 2.6, head: 7 });
  D.text(ctx, 'EVET / HAYIR: hayırsa nitelendirme gerekmez', lx + lw / 2 + 16, q1Y + 102, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  const q2Y = q1Y + 120;
  nodeBox(ctx, lx + 24, q2Y, lw - 48, 78, '2 · Çıktısı başka yolla doğrulanmıyor mu?', { color: G, active: 0.85, sub: 'İnceleme / test ile kontrol ediliyorsa nitelendirme gerekmez', size: 13.6 });
  // "Hayır → gerekmez" dalı
  nodeBox(ctx, lx + lw - 200, q2Y + 96, 176, 46, 'GEREKMEZ', { color: GD, active: 0.8, size: 12.6, fill: 'rgba(110,231,168,0.08)' });
  arrowFlow(ctx, lx + lw / 2, q2Y + 82, lx + lw / 2, q2Y + 150, t, { color: G, lw: 2, count: 2, speed: 0.42, size: 2.6, head: 7 });
  D.text(ctx, 'EVET → Kriter belirle', lx + lw / 2 + 16, q2Y + 106, { size: 9.6, family: 'mono', color: withAlpha(G, 0.85) });
  // 3 kriter kartları
  const crit = [
    { k: 'K1', t: 'Geliştirme aracı', s: 'Çıktı uçuş yazılımında', c: BD },
    { k: 'K2', t: 'Azaltıcı doğrulama', s: 'Başka doğrulamayı azaltır', c: G },
    { k: 'K3', t: 'Doğrulama aracı', s: 'Hatayı yalnızca kaçırır', c: B },
  ];
  const cy = ly + 322;
  crit.forEach((c, i) => {
    const x = lx + 24 + i * 172, on = Math.floor(prog(u, 0.15, 0.85) * 3 + 0.001) % 3 === i;
    D.panel(ctx, x, cy, 160, 132, { fill: D.mix('#08101c', c.c, on ? 0.13 : 0.03), stroke: withAlpha(c.c, on ? 0.7 : 0.2), r: 13, lw: on ? 1.9 : 1.1 });
    D.text(ctx, c.k, x + 14, cy + 28, { size: 17, family: 'display', weight: 700, color: c.c });
    D.text(ctx, c.t, x + 14, cy + 56, { size: 12.4, family: 'display', weight: 600, color: '#f2f8fd', maxWidth: 136 });
    D.text(ctx, c.s, x + 14, cy + 82, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.62)', maxWidth: 136 });
    flow(ctx, [[x + 14, cy + 108], [x + 146, cy + 108]], t, { color: c.c, count: on ? 3 : 1, speed: 0.4, size: 2.4, lw: 1.6, base: 0.18, alpha: on ? 1 : 0.35 });
  });
  D.text(ctx, 'Araç nitelendirme bir ürün etiketi değil, belirli kullanım için kanıttır.', lx + 24, ly + lh - 24, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ: TQL matrisi
  const rx = 666, rw = 854, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'KRİTER × YAZILIM SEVİYESİ → TQL', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.9 });
  const cols = ['Kriter', 'Seviye A', 'Seviye B', 'Seviye C', 'Seviye D'];
  const xs = [rx + 26, rx + 214, rx + 350, rx + 486, rx + 622];
  cols.forEach((c, i) => D.text(ctx, c, xs[i], ry + 62, { size: 10, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.6)' }));
  D.line(ctx, rx + 22, ry + 74, rx + rw - 22, ry + 74, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const matrix = [
    ['Kriter 1 · geliştirme', 'TQL-1', 'TQL-2', 'TQL-3', 'TQL-4', BD],
    ['Kriter 2 · azaltıcı doğrulama', 'TQL-4', 'TQL-4', 'TQL-5', 'TQL-5', G],
    ['Kriter 3 · doğrulama', 'TQL-5', 'TQL-5', 'TQL-5', 'TQL-5', B],
  ];
  const actRow = Math.floor(prog(u, 0.08, 0.86) * 3 + 0.001) % 3;
  matrix.forEach((r, ri) => {
    const y = ry + 98 + ri * 86;
    const on = ri === actRow;
    D.panel(ctx, rx + 18, y - 12, rw - 36, 66, { fill: withAlpha(r[5], on ? 0.12 : 0.03), stroke: withAlpha(r[5], on ? 0.56 : 0.12), r: 12, lw: on ? 1.8 : 1 });
    D.text(ctx, r[0], xs[0], y + 28, { size: 13, family: 'body', weight: 600, color: on ? '#fff' : 'rgba(222,236,250,0.8)', maxWidth: 180 });
    for (let ci = 1; ci <= 4; ci++) {
      const isT1 = r[ci] === 'TQL-1';
      D.text(ctx, r[ci], xs[ci], y + 30, { size: 18, family: 'display', weight: 600, color: ci === actRow + 1 || on ? r[5] : withAlpha(r[5], 0.58), align: 'center' });
    }
    if (on) flow(ctx, [[rx + 30, y + 48], [rx + rw - 30, y + 48]], t, { color: r[5], count: 5, speed: 0.4, size: 2.5, lw: 1.5, base: 0.12 });
  });
  // örnek kartları
  const exs = [
    { n: 'Kod üretici · Seviye A · çıktı doğrulanmıyor', v: 'TQL-1', c: BD },
    { n: 'Statik analizör · test azaltma · Seviye B', v: 'TQL-4', c: G },
    { n: 'Kapsama analizörü · Seviye A', v: 'TQL-5', c: B },
    { n: 'Derleyici · nesne kodu test ediliyor', v: 'Gerekmez', c: GD },
  ];
  exs.forEach((e, i) => {
    const x = rx + 24 + (i % 2) * ((rw - 48) / 2 + 8), y = ry + 376 + Math.floor(i / 2) * 58;
    const w = (rw - 56) / 2;
    D.panel(ctx, x, y, w, 48, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(e.c, 0.24), r: 10 });
    D.circle(ctx, x + 18, y + 24, 4.4, { fill: withAlpha(e.c, 0.9) });
    D.text(ctx, e.n, x + 32, y + 29, { size: 10.8, family: 'body', color: 'rgba(222,236,250,0.82)', maxWidth: w - 136 });
    D.text(ctx, e.v, x + w - 12, y + 29, { size: 12, family: 'mono', weight: 700, color: e.c, align: 'right' });
  });

  // akan bağlantı sol→sağ
  for (let i = 0; i < 3; i++) {
    arrowFlow(ctx, lx + lw + 2, 232 + i * 36, rx - 4, 232 + i * 36, t, { color: [BD, G, B][i], lw: 1.8, count: 1, speed: 0.4, size: 2.6, head: 6, alpha: 0.75 });
  }
}

// ===========================================================================
// SAHNE 2 — DO-331 ve DO-332: Model ve Nesne
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('DO-331 ve DO-332: Model ve Nesne', 'Model tabanlı geliştirme ve nesne yönelimli teknoloji: yeni serbestlik değil, yeni kanıt yükü.');
  // Sol panel: DO-331
  const lx = 80, ly = 186, lw = 700, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(B, 0.3), r: 18 });
  D.tag(ctx, lx + 20, ly + 30, 'DO-331 · ED-218', { color: B, bg: withAlpha(B, 0.1), border: withAlpha(B, 0.3), size: 10.6, weight: 700 });
  D.text(ctx, 'Model tabanlı geliştirme', lx + 20, ly + 68, { size: 22, family: 'display', weight: 600, color: '#f5f9fe' });
  // model → doğrulama → kod → test döngüsü
  const mx = lx + 36, my = ly + 100, mw = 290, mh = 140;
  // model kutusu with internal blocks
  D.panel(ctx, mx, my, mw, mh, { fill: 'rgba(111,214,255,0.08)', stroke: withAlpha(B, 0.6), r: 14, lw: 1.8 });
  D.text(ctx, 'MODEL · gereksinim / tasarım', mx + 14, my + 24, { size: 10.4, family: 'mono', weight: 700, color: B });
  const bloklar = [['Girdi', 14, 42], ['Kontrol yasası', 118, 42], ['Limit / izleme', 222, 42], ['Çıktı', 14, 92], ['Durum makinesi', 118, 92], ['Parametre', 222, 92]];
  bloklar.forEach(([l, dx, dy], i) => {
    D.roundRect(ctx, mx + dx, my + dy, 96, 34, 8); ctx.fillStyle = withAlpha(B, 0.08 + 0.06 * Math.sin(t * 2 + i)); ctx.fill(); ctx.strokeStyle = withAlpha(B, 0.36); ctx.lineWidth = 1.2; ctx.stroke();
    D.text(ctx, l, mx + dx + 48, my + dy + 21, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(232,246,255,0.86)', align: 'center' });
  });
  // sinyal akışı model içi
  flow(ctx, [[mx + 110, my + 60], [mx + 118, my + 60]], t, { color: B, count: 1, speed: 0.5, size: 2.4, base: 0 });
  flow(ctx, [[mx + 214, my + 60], [mx + 222, my + 60]], t, { color: B, count: 1, speed: 0.5, size: 2.4, base: 0 });
  flow(ctx, [[mx + 260, my + 76], [mx + 260, my + 92]], t, { color: B, count: 1, speed: 0.5, size: 2.4, base: 0 });
  flow(ctx, [[mx + 222, my + 109], [mx + 214, my + 109]], t, { color: B, count: 1, speed: 0.5, size: 2.4, base: 0 });
  flow(ctx, [[mx + 118, my + 109], [mx + 110, my + 109]], t, { color: B, count: 1, speed: 0.5, size: 2.4, base: 0 });
  flow(ctx, [[mx + 62, my + 92], [mx + 62, my + 76]], t, { color: B, count: 1, speed: 0.5, size: 2.4, base: 0 });
  // kod ve test kutuları
  const kx = lx + 382, kc = [
    { t: 'OTOMATİK KOD', s: 'Üretici → araç nitelendirme', c: G, y: my + 12 },
    { t: 'TEST VEKTÖRLERİ', s: 'Model kapsamı · simülasyon', c: GD, y: my + 88 },
    { t: 'İZLENEBİLİRLİK', s: 'Model ↔ kod ↔ test', c: a, y: my + 164 },
  ];
  kc.forEach((k, i) => {
    nodeBox(ctx, kx, k.y, 274, 64, k.t, { color: k.c, active: 0.85, sub: k.s, align: 'left', size: 14 });
    flow(ctx, [[mx + mw + 2, my + 70], [kx - 4, k.y + 32]], t, { color: k.c, count: 2, speed: 0.38, size: 2.6, base: 0.22, offset: i * 0.22 });
  });
  arrowFlow(ctx, kx + 137, my + 76, kx + 137, my + 88, t, { color: G, lw: 1.8, count: 1, speed: 0.5, size: 2.4, head: 6 });
  arrowFlow(ctx, kx + 137, my + 152, kx + 137, my + 164, t, { color: GD, lw: 1.8, count: 1, speed: 0.5, size: 2.4, head: 6 });
  // alt: model kapsaması MC/DC
  const by = ly + 390;
  D.panel(ctx, lx + 20, by, lw - 40, 98, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(B, 0.2), r: 12 });
  D.text(ctx, 'MODEL KAPSAMASI · MC/DC ÖRNEĞİ (SEVİYE A)', lx + 40, by + 24, { size: 9.8, family: 'mono', weight: 700, color: B, ls: 0.6 });
  D.text(ctx, '4 koşullu karar → en az 4 + 1 = 5 test vektörü', lx + 40, by + 54, { size: 15, family: 'display', weight: 600, color: '#f2f8fd' });
  const vecs = ['T T T T', 'F T T T', 'T F T T', 'T T F T', 'T T T F'];
  vecs.forEach((v, i) => {
    const x = lx + 40 + i * 124;
    const on = Math.floor(t * 1.2) % 5 === i;
    D.panel(ctx, x, by + 66, 112, 24, { fill: withAlpha(on ? B : 'rgba(255,255,255,0.3)', on ? 0.18 : 0.04), stroke: withAlpha(on ? B : 'rgba(255,255,255,0.4)', on ? 0.6 : 0.16), r: 6 });
    D.text(ctx, v, x + 56, by + 83, { size: 11, family: 'mono', weight: 600, color: on ? '#fff' : 'rgba(214,230,248,0.7)', align: 'center' });
  });

  // Sağ panel: DO-332
  const rx = 806, rw = 714, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.tag(ctx, rx + 20, ry + 30, 'DO-332 · ED-217', { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.3), size: 10.6, weight: 700 });
  D.text(ctx, 'Nesne yönelimli teknoloji', rx + 20, ry + 68, { size: 22, family: 'display', weight: 600, color: '#f5f9fe' });
  // sınıf diyagramı
  const cls = [
    { n: 'FlightControl', x: rx + 30, y: ry + 100, w: 250, h: 96, m: ['+ update()', '# law: ControlLaw', '+ enterSafeExit()'] },
    { n: 'PitchLaw : ControlLaw', x: rx + 332, y: ry + 100, w: 300, h: 96, m: ['+ computePitch()', '# filter: Filter', '+ validate()'] },
    { n: 'Filter', x: rx + 332, y: ry + 248, w: 300, h: 76, m: ['+ step(x): float', '# state: float'] },
    { n: 'Watchdog', x: rx + 30, y: ry + 248, w: 250, h: 76, m: ['+ kick()', '+ onTimeout()'] },
  ];
  cls.forEach((c, i) => {
    D.panel(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(184,165,255,0.065)', stroke: withAlpha(a, 0.42), r: 10 });
    D.text(ctx, c.n, c.x + 12, c.y + 22, { size: 11.2, family: 'mono', weight: 700, color: '#f2eeff' });
    D.line(ctx, c.x + 4, c.y + 32, c.x + c.w - 4, c.y + 32, { color: withAlpha(a, 0.25), lw: 1 });
    c.m.forEach((m, k) => D.text(ctx, m, c.x + 12, c.y + 50 + k * 18, { size: 10, family: 'mono', color: 'rgba(220,214,248,0.76)' }));
  });
  // kalıtım oku (FlightControl ← PitchLaw)
  arrowFlow(ctx, rx + 284, ry + 136, rx + 328, ry + 136, t, { color: a, lw: 2, count: 2, speed: 0.4, size: 2.6, head: 7 });
  // kompozisyon (PitchLaw → Filter)
  arrowFlow(ctx, rx + 482, ry + 198, rx + 482, ry + 244, t, { color: B, lw: 2, count: 2, speed: 0.4, size: 2.6, head: 7 });
  // sanal çağrı yolu
  flow(ctx, [[rx + 250, ry + 164], [rx + 250, ry + 296], [rx + 34, ry + 296]], t, { color: G, count: 3, speed: 0.35, size: 2.6, base: 0.3, dash: [5, 4] });
  // dinamik bellek havuzu görseli
  const py = ry + 344, pw = rw - 60;
  D.panel(ctx, rx + 30, py, pw, 118, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(a, 0.2), r: 12 });
  D.text(ctx, 'DİNAMİK BELİRLEME VE BELLEK YÖNETİMİ', rx + 44, py + 22, { size: 9.6, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const slots = 12;
  for (let i = 0; i < slots; i++) {
    const sx = rx + 46 + i * 52, on = Math.floor(mod(t * 2.2 + i * 0.37, slots)) === i;
    D.roundRect(ctx, sx, py + 36, 42, 28, 6); ctx.fillStyle = on ? withAlpha(B, 0.28) : 'rgba(255,255,255,0.045)'; ctx.fill();
    ctx.strokeStyle = withAlpha(on ? B : 'rgba(255,255,255,0.4)', on ? 0.7 : 0.14); ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, on ? 'new' : String(i + 1), sx + 21, py + 54, { size: 8.6, family: 'mono', weight: 600, color: on ? '#e9fbff' : 'rgba(206,222,244,0.5)', align: 'center' });
  }
  D.text(ctx, 'Kalıtım, sanal çağrı ve dinamik bellek yasak değil; çağrı grafiği ve bellek davranışı analiz edilmelidir.', rx + 44, py + 92, { size: 10.8, family: 'mono', color: 'rgba(214,228,248,0.66)', maxWidth: pw - 28 });
  // alt uyarı
  D.panel(ctx, rx + 30, ry + 470, pw, 32, { fill: 'rgba(255,122,107,0.06)', stroke: withAlpha(BD, 0.24), r: 8 });
  D.text(ctx, 'Ekler DO-178C hedeflerini değiştirmez; teknolojiye uyarlar.', rx + 44, ry + 491, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(BD, 0.88) });
}

// ===========================================================================
// SAHNE 3 — DO-333: Biçimsel Yöntemler
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('DO-333: Biçimsel Yöntemler', 'Teorem ispatı, model denetleme ve soyut yorumlama: testin yanında matematiksel kanıt.');
  // Sol: özellik belirtimi ve ispat
  const lx = 80, ly = 186, lw = 660, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'ÖZELLİK BELİRTİMİ · MODEL DENETLEME', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.8 });
  D.panel(ctx, lx + 22, ly + 48, lw - 44, 122, { fill: 'rgba(184,165,255,0.055)', stroke: withAlpha(a, 0.24), r: 12 });
  const spec = [
    ['LTL', 'G (timeout → F≤100ms safe_exit)'],
    ['INV', 'safe_exit ⇒ actuator_mask = SAFE'],
    ['ASSUME', 'sensor_frame.crc = valid'],
  ];
  spec.forEach(([k, v], i) => {
    const y = ly + 76 + i * 32;
    D.tag(ctx, lx + 40, y, k, { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.28), size: 9.4, weight: 700, padX: 7, padY: 3 });
    D.text(ctx, v, lx + 116, y + 4, { size: 13, family: 'mono', weight: 500, color: i === 0 ? '#f5f9fe' : 'rgba(220,232,248,0.78)' });
  });
  const scanY = ly + 58 + mod(t * 42, 104);
  D.line(ctx, lx + 30, scanY, lx + lw - 30, scanY, { color: withAlpha(b, 0.4), lw: 1.4 });

  // ispat adımları
  D.text(ctx, 'İSPAT YÜKÜMLÜLÜKLERİ', lx + 20, ly + 198, { size: 10, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const proof = [
    ['Goal 1', 'timeout ⇒ ◇≤100ms safe_exit', 'QED ✓'],
    ['Goal 2', 'safe_exit ⇒ output = 0', 'QED ✓'],
    ['Goal 3', '¬timeout ⇒ ¬safe_exit (normal)', 'QED ✓'],
    ['Goal 4', 'sensor.crc ↔ crc_ok', 'Varsayım'],
  ];
  const step = Math.floor(prog(u, 0.06, 0.83) * 4 + 0.001) % 4;
  proof.forEach(([g, f, r], i) => {
    const y = ly + 216 + i * 56;
    const on = i <= step;
    D.panel(ctx, lx + 22, y, lw - 44, 44, { fill: D.mix('rgba(255,255,255,0.025)', GD, on ? 0.07 : 0), stroke: withAlpha(on ? GD : 'rgba(255,255,255,0.4)', on ? 0.36 : 0.12), r: 9 });
    D.text(ctx, g, lx + 38, y + 27, { size: 10.4, family: 'mono', weight: 700, color: withAlpha(b, 0.9) });
    D.text(ctx, f, lx + 116, y + 27, { size: 12, family: 'mono', color: on ? '#f1fdf7' : 'rgba(214,230,248,0.55)' });
    D.text(ctx, on ? r : '…', lx + lw - 36, y + 27, { size: 10.6, family: 'mono', weight: 700, color: on ? (r === 'Varsayım' ? G : GD) : 'rgba(206,222,244,0.4)', align: 'right' });
    if (on && i === step) flow(ctx, [[lx + 32, y + 36], [lx + lw - 32, y + 36]], t, { color: GD, count: 3, speed: 0.4, size: 2.4, lw: 1.5, base: 0.15 });
  });

  // Sağ: model denetleme durum grafiği
  const rx = 770, rw = 750, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'MODEL DENETLEYİCİ · DURUM UZAYI TARAMASI', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.8 });
  // durum düğümleri
  const states = [
    { x: rx + 70, y: ry + 104, l: 'IDLE', c: BL },
    { x: rx + 236, y: ry + 76, l: 'ARMED', c: B },
    { x: rx + 236, y: ry + 190, l: 'ACTIVE', c: G },
    { x: rx + 420, y: ry + 132, l: 'SAFE_EXIT', c: GD },
    { x: rx + 420, y: ry + 256, l: 'FAULT', c: BD },
    { x: rx + 600, y: ry + 190, l: 'RESET', c: a },
    { x: rx + 606, y: ry + 80, l: 'COUNTEREX.', c: BD },
  ];
  const edges = [[0, 1], [1, 2], [1, 3], [2, 3], [2, 4], [4, 3], [3, 5], [5, 1], [6, 4]];
  const visited = Math.min(states.length, Math.floor(prog(u, 0.08, 0.8) * states.length + 1.001));
  edges.forEach(([a1, b1], i) => {
    const p1 = states[a1], p2 = states[b1];
    const on = a1 < visited && b1 < visited;
    D.line(ctx, p1.x + 22, p1.y + 22, p2.x + 22, p2.y + 22, { color: withAlpha(on ? b : 'rgba(255,255,255,0.4)', on ? 0.45 : 0.16), lw: on ? 2 : 1.3, dash: i === 8 ? [5, 5] : null });
    if (on) {
      const s = mod(t * 0.42 + i * 0.17, 1);
      D.glowDot(ctx, lerp(p1.x + 22, p2.x + 22, s), lerp(p1.y + 22, p2.y + 22, s), 2.8, i === 8 ? BD : b, 10, 0.85 * Math.sin(Math.PI * s));
    }
  });
  states.forEach((s, i) => {
    const vis = i < visited;
    const emit = 0.5 + 0.5 * Math.sin(t * 2.6 + i);
    D.circle(ctx, s.x + 22, s.y + 22, 22, { fill: vis ? withAlpha(s.c, 0.1 + 0.04 * emit) : 'rgba(255,255,255,0.03)', stroke: withAlpha(s.c, vis ? 0.58 + 0.22 * emit : 0.22), lw: vis ? 2 : 1.2 });
    if (i === 0) D.circle(ctx, s.x + 22, s.y + 22, 26, { stroke: withAlpha(s.c, 0.4), lw: 1.4 });
    D.text(ctx, s.l, s.x + 22, s.y + 26, { size: 9.6, family: 'mono', weight: 700, color: vis ? '#f2f8fd' : 'rgba(206,222,244,0.45)', align: 'center' });
  });
  // durum etiketi
  D.panel(ctx, rx + 24, ry + 326, rw - 48, 152, { fill: 'rgba(110,231,168,0.06)', stroke: withAlpha(GD, 0.3), r: 12 });
  D.text(ctx, 'DOĞRULAMA SONUCU', rx + 40, ry + 352, { size: 9.8, family: 'mono', weight: 700, color: GD, ls: 0.7 });
  D.text(ctx, 'Tüm erişilebilir durumlarda güvenlik özelliği sağlanıyor.', rx + 40, ry + 386, { size: 17, family: 'display', weight: 600, color: '#f2fdf8' });
  D.text(ctx, 'Karşı örnek yok · varsayımlar açıkça yazılı · araç DO-330 kapsamında değerlendirilir.', rx + 40, ry + 416, { size: 11, family: 'mono', color: 'rgba(186,244,212,0.78)', maxWidth: rw - 80 });
  D.text(ctx, 'Biçimsel kanıt testin yerini almaz; kritik özellikleri güçlendirir.', rx + 40, ry + 452, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(G, 0.9) });
  flow(ctx, [[rx + 40, ry + 466], [rx + rw - 40, ry + 466]], t, { color: GD, count: 5, speed: 0.35, size: 2.4, lw: 1.5, base: 0.16 });
}

// ===========================================================================
// SAHNE 4 — Ekleri Birlikte Kullanmak
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ekleri Birlikte Kullanmak', 'DO-330, DO-331, DO-332 ve DO-333 aynı projede birleşir: ekler yeni kanıt yükümlülükleridir.');
  // Merkez: DO-178C çekirdeği
  const cx = 800, cy = 430;
  const pulse = 0.5 + 0.5 * Math.sin(t * 2);
  D.circle(ctx, cx, cy, 146 + 8 * pulse, { stroke: withAlpha(a, 0.16 + 0.08 * pulse), lw: 1.6, dash: [6, 10] });
  D.circle(ctx, cx, cy, 118, { fill: 'rgba(10,15,28,0.94)', stroke: withAlpha(a, 0.7), lw: 2.2 });
  D.text(ctx, 'DO-178C', cx, cy - 12, { size: 30, family: 'display', weight: 700, color: '#f7faff', align: 'center' });
  D.text(ctx, 'ED-12C · ÇEKİRDEK', cx, cy + 16, { size: 10, family: 'mono', weight: 700, color: a, align: 'center', ls: 0.8 });
  D.text(ctx, 'hedef tabanlı güvence', cx, cy + 38, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center' });

  // 4 ek kartı köşelerde
  const corners = [
    { k: 'DO-330', t: 'Araç nitelendirme', s: 'TQL-1…5 · kriter 1/2/3', x: 80, y: 186, c: BD },
    { k: 'DO-331', t: 'Model tabanlı geliştirme', s: 'Model ↔ kod ↔ test', x: 1190, y: 186, c: B },
    { k: 'DO-332', t: 'Nesne yönelimli teknoloji', s: 'Kalıtım · sanal çağrı · bellek', x: 80, y: 588, c: a },
    { k: 'DO-333', t: 'Biçimsel yöntemler', s: 'İspat · model denetleme', x: 1190, y: 588, c: GD },
  ];
  const active = Math.floor(prog(u, 0.05, 0.85) * 4 + 0.001) % 4;
  corners.forEach((c, i) => {
    const w = 330, h = 126;
    const on = i === active;
    D.panel(ctx, c.x, c.y, w, h, { fill: D.mix('#08101c', c.c, on ? 0.12 : 0.04), stroke: withAlpha(c.c, on ? 0.72 : 0.26), r: 16, lw: on ? 2 : 1.2 });
    D.tag(ctx, c.x + 18, c.y + 26, c.k, { color: on ? '#08101a' : c.c, bg: on ? c.c : withAlpha(c.c, 0.1), size: 11.2, weight: 700 });
    D.text(ctx, c.t, c.x + 18, c.y + 64, { size: 18, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, c.s, c.x + 18, c.y + 92, { size: 11, family: 'mono', color: 'rgba(214,230,248,0.68)' });
    // merkeze bağlantı
    const tx = c.x < cx ? c.x + w : c.x, ty = c.y < cy ? c.y + h : c.y;
    D.line(ctx, tx, ty, cx + (c.x < cx ? -86 : 86), cy + (c.y < cy ? -54 : 54), { color: withAlpha(c.c, 0.24), lw: 1.8 });
    flow(ctx, [[tx, ty], [cx + (c.x < cx ? -86 : 86), cy + (c.y < cy ? -54 : 54)]], t, { color: c.c, count: on ? 4 : 2, speed: 0.36, size: 3, base: 0, offset: i * 0.17, alpha: on ? 1 : 0.45 });
    if (on) {
      const s = mod(t * 0.4, 1);
      const px = lerp(tx, cx + (c.x < cx ? -86 : 86), s), py = lerp(ty, cy + (c.y < cy ? -54 : 54), s);
      D.glowDot(ctx, px, py, 4, c.c, 14, 0.9);
    }
  });

  // Birleşik hedef sayacı
  const by = 738;
  D.panel(ctx, 80, by, 1440, 54, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 13 });
  D.text(ctx, 'ORTAK HEDEF KÜMESİ: SEVİYE A 71 HEDEF + EKLERİN GETİRDİĞİ EK KANITLAR', 104, by + 22, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  D.text(ctx, 'Araç nitelendirme planı · model-kod izlenebilirliği · nesne analizi · biçimsel kanıt varsayımları', 104, by + 41, { size: 10.8, family: 'body', color: 'rgba(214,230,248,0.66)' });
  for (let i = 0; i < 6; i++) {
    const sx = 1260 + i * 36;
    const on = i <= Math.floor(mod(t * 1.4, 7));
    checkDot(ctx, sx, by + 27, 9, on, a, 0.95);
  }
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
