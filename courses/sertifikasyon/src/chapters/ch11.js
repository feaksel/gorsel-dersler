// Bölüm 11 — Araçlar, Otomasyon ve Gelecek (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, checkDot, sweep, biArrow } from './kit.js';

const A = '#b8a5ff', G = '#f6b64e', B = '#6fd6ff', GD = '#6ee7a8', BD = '#ff7a6b', BL = '#7fb8ff', V = '#b8a5ff';

// ===========================================================================
// SAHNE 1 — Otomasyon ve CI/CD
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Otomasyon ve CI/CD', 'Sürekli entegrasyon kanıt üretimini hızlandırır; ancak araç kararı ve sorumluluk devam eder.');
  // Üst: pipeline
  const y0 = 186, h0 = 250;
  D.panel(ctx, 80, y0, 1440, h0, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'CI/CD HATTI · HER COMMIT’TE KANIT ÜRETİMİ', 104, y0 + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const stages = [
    { k: 'COMMIT', s: 'değişiklik + etiket', c: BL },
    { k: 'BUILD', s: 'sabit araç sürümleri', c: B },
    { k: 'TEST', s: 'birim + entegrasyon', c: GD },
    { k: 'COVERAGE', s: 'kapsama raporu', c: G },
    { k: 'TRACE', s: 'izlenebilirlik matrisi', c: A },
    { k: 'EVIDENCE', s: 'arşiv + özet', c: '#ff9f7a' },
  ];
  const active = Math.floor(prog(u, 0.04, 0.86) * stages.length + 0.001) % stages.length;
  stages.forEach((st, i) => {
    const x = 104 + i * 234;
    const on = i <= active, cur = i === active;
    D.panel(ctx, x, y0 + 52, 200, 94, { fill: D.mix('#08101c', st.c, on ? 0.12 : 0.03), stroke: withAlpha(st.c, cur ? 0.8 : on ? 0.36 : 0.15), r: 13, lw: cur ? 2 : 1.1 });
    D.circle(ctx, x + 28, y0 + 78, 11, { fill: on ? withAlpha(st.c, 0.9) : 'rgba(255,255,255,0.05)', stroke: withAlpha(st.c, on ? 0.9 : 0.3), lw: 1.5 });
    if (on) D.text(ctx, '✓', x + 28, y0 + 82.5, { size: 11, family: 'body', weight: 700, color: '#08101a', align: 'center' });
    D.text(ctx, st.k, x + 48, y0 + 84, { size: 12.4, family: 'mono', weight: 700, color: on ? '#f4f9fe' : 'rgba(214,230,248,0.5)' });
    D.text(ctx, st.s, x + 16, y0 + 116, { size: 10.4, family: 'mono', color: 'rgba(206,224,246,0.64)' });
    if (i < stages.length - 1) arrowFlow(ctx, x + 204, y0 + 99, x + 228, y0 + 99, t, { color: st.c, lw: 1.8, count: 1, speed: 0.45, size: 2.4, head: 6, alpha: on ? 0.95 : 0.3 });
    if (cur) {
      const p = mod(t * 0.8, 1);
      D.roundRect(ctx, x + 16, y0 + 134, 168, 5, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, x + 16, y0 + 134, 168 * p, 5, 2.5); ctx.fillStyle = withAlpha(st.c, 0.85); ctx.fill();
    }
  });
  // alt satır: commit akışı
  D.panel(ctx, 104, y0 + 162, 1392, 62, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
  D.text(ctx, 'a1f9c2e  ·  “fix: watchdog zamanlayıcısı”  ·  +3 dosya  ·  hat #482  ·  54 sn önce', 124, y0 + 188, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.86)' });
  D.text(ctx, 'sonuç: ✓ build  ✓ 120 test  ✓ değişmeyen kapsama  →  arşiv hash’i sabitlendi', 124, y0 + 208, { size: 10.4, family: 'mono', color: withAlpha(GD, 0.82) });
  flow(ctx, [[124, y0 + 204], [1470, y0 + 204]], t, { color: B, count: 6, speed: 0.3, size: 2.3, lw: 1.3, base: 0.12 });

  // Sol alt: manuel vs otomatik
  const ly = 462, lh = 236;
  D.panel(ctx, 80, ly, 720, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.28), r: 18 });
  D.text(ctx, 'KAZANÇ VE RİSK', 104, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const rows = [
    ['Manuel regresyon (120 test × 15 dk)', '30 adam-saat / tur', G],
    ['Otomatik koşum + inceleme', '~4,7 adam-saat / tur', GD],
    ['Aylık 4 tur (4 hafta)', '480 → ~75 adam-saat', A],
    ['Risk: yanlış geçen test (false pass)', 'araç nitelendirmesi + örnekleme', BD],
  ];
  rows.forEach(([k, v, c], i) => {
    const y = ly + 52 + i * 42;
    D.panel(ctx, 100, y, 680, 34, { fill: D.mix('rgba(255,255,255,0.026)', c, 0.06), stroke: withAlpha(c, 0.22), r: 9 });
    D.circle(ctx, 118, y + 17, 4, { fill: c });
    D.text(ctx, k, 132, y + 22, { size: 11.4, family: 'body', color: 'rgba(222,236,250,0.82)' });
    D.text(ctx, v, 762, y + 22, { size: 11.2, family: 'mono', weight: 700, color: c, align: 'right' });
  });

  // Sağ alt: araç kararı
  const rx = 826, ry = 462, rw = 694, rh = 236;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'BETİKLER DE ARAÇTIR · DO-330 KARARI', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const dec = [
    ['Derleyici', 'nesne kodu test ediliyorsa nitelendirme gerekmez', GD],
    ['Kapsama analizörü', 'kanıtı üretiyorsa Kriter 3 → TQL-5', G],
    ['Kod üretici', 'çıktı incelenmiyorsa Kriter 1 → TQL-1/2', BD],
    ['İzlenebilirlik betiği', 'incelenmiyorsa Kriter 3 → TQL-5', B],
  ];
  dec.forEach(([k, v, c], i) => {
    const y = ry + 52 + i * 42;
    D.panel(ctx, rx + 20, y, rw - 40, 34, { fill: D.mix('rgba(255,255,255,0.026)', c, 0.06), stroke: withAlpha(c, 0.24), r: 9 });
    D.text(ctx, k, rx + 36, y + 22, { size: 11.4, family: 'display', weight: 600, color: '#f3f9fd' });
    D.text(ctx, v, rx + rw - 36, y + 22, { size: 10.2, family: 'mono', color: withAlpha(c, 0.86), align: 'right' });
    if (Math.floor(mod(t * 1.1, 4)) === i) flow(ctx, [[rx + 36, y + 29], [rx + rw - 36, y + 29]], t, { color: c, count: 3, speed: 0.4, size: 2.2, lw: 1.3, base: 0.12 });
  });
  D.text(ctx, 'Otomasyon, disiplinli sürecin hızlandırıcısıdır; disiplinsizliğin kılıfı değildir.', rx + 22, ry + rh - 14, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.56)' });
}

// ===========================================================================
// SAHNE 2 — Model Tabanlı Geliştirme
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Model Tabanlı Geliştirme', 'DO-331: model bir gereksinim veya tasarım ifadesidir; model-kod-test izlenebilirliği ve simülasyon kanıtı.');
  // Sol: model döngüsü
  const lx = 80, ly = 186, lw = 720, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'MODEL → DOĞRULAMA → KOD → TEST', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  // merkez model kutusu
  const mx = lx + 230, my = ly + 76, mw = 260, mh = 170;
  D.panel(ctx, mx, my, mw, mh, { fill: 'rgba(184,165,255,0.09)', stroke: withAlpha(a, 0.66), r: 16, lw: 2 });
  D.text(ctx, 'MODEL', mx + mw / 2, my + 38, { size: 24, family: 'display', weight: 700, color: '#f6f4ff', align: 'center' });
  D.text(ctx, 'kontrol yasası + durum makinesi', mx + mw / 2, my + 62, { size: 9.8, family: 'mono', color: withAlpha(a, 0.86), align: 'center' });
  // bloklar
  const mb = [['Girdi', 16, 80], ['Yasa', 96, 80], ['Limit', 176, 80], ['Çıktı', 96, 122]];
  mb.forEach(([l, dx, dy], i) => {
    D.roundRect(ctx, mx + dx, my + dy, 68, 30, 7); ctx.fillStyle = withAlpha(BL, 0.1 + 0.07 * Math.sin(t * 2 + i)); ctx.fill(); ctx.strokeStyle = withAlpha(BL, 0.4); ctx.lineWidth = 1.2; ctx.stroke();
    D.text(ctx, l, mx + dx + 34, my + dy + 19, { size: 9.6, family: 'mono', weight: 600, color: '#eaf6ff', align: 'center' });
  });
  flow(ctx, [[mx + 84, my + 95], [mx + 96, my + 95]], t, { color: BL, count: 1, speed: 0.5, size: 2.4, base: 0 });
  flow(ctx, [[mx + 164, my + 95], [mx + 176, my + 95]], t, { color: BL, count: 1, speed: 0.5, size: 2.4, base: 0 });
  flow(ctx, [[mx + 210, my + 110], [mx + 164, my + 122]], t, { color: BL, count: 1, speed: 0.5, size: 2.4, base: 0 });
  // çevresel 4 kutu
  const around = [
    { k: 'SİMÜLASYON', s: 'model doğrulama', x: lx + 24, y: ly + 92, c: G },
    { k: 'TEST VEKTÖRLERİ', s: 'model kapsamı', x: lx + 24, y: ly + 260, c: GD },
    { k: 'KOD ÜRETİCİ', s: 'DO-330 değerlendirmesi', x: lx + 534, y: ly + 92, c: B },
    { k: 'İZLENEBİLİRLİK', s: 'model ↔ kod ↔ test', x: lx + 534, y: ly + 260, c: '#ff9f7a' },
  ];
  around.forEach((c, i) => {
    const on = Math.floor(prog(u, 0.05, 0.86) * 4 + 0.001) % 4 === i;
    nodeBox(ctx, c.x, c.y, 168, 86, c.k, { color: c.c, active: on ? 0.9 : 0.15, sub: c.s, size: 12.2, alpha: on ? 1 : 0.6 });
    const tx = c.x < mx ? c.x + 168 : c.x, ty = c.y + 43;
    const ex = c.x < mx ? mx : mx + mw, ey = c.y + 43;
    flow(ctx, [[tx, ty], [lerp(tx, ex, 0.5), ty], [ex, ey]], t, { color: c.c, count: on ? 4 : 2, speed: 0.36, size: 2.6, base: 0.22, alpha: on ? 1 : 0.45, offset: i * 0.2 });
  });
  // alt: MC/DC test vektörleri
  const by = ly + 390, bh = 100;
  D.panel(ctx, lx + 20, by, lw - 40, bh, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(a, 0.2), r: 12 });
  D.text(ctx, 'MODEL KARARI · 4 BAĞIMSIZ KOŞUL → MC/DC EN AZ 5 VEKTÖR', lx + 40, by + 26, { size: 9.8, family: 'mono', weight: 700, color: a, ls: 0.5 });
  const vecs = ['T T T T', 'F T T T', 'T F T T', 'T T F T', 'T T T F'];
  vecs.forEach((v, i) => {
    const x = lx + 40 + i * 128;
    const on = Math.floor(t * 1.25) % 5 === i;
    D.panel(ctx, x, by + 44, 114, 34, { fill: withAlpha(on ? a : 'rgba(255,255,255,0.3)', on ? 0.16 : 0.04), stroke: withAlpha(on ? a : 'rgba(255,255,255,0.4)', on ? 0.62 : 0.16), r: 8 });
    D.text(ctx, v, x + 57, by + 66, { size: 12, family: 'mono', weight: 600, color: on ? '#fff' : 'rgba(222,236,250,0.72)', align: 'center' });
  });

  // Sağ: model-kod izlenebilirlik şeridi
  const rx = 836, rw = 684, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'MODEL-KOD İZLENEBİLİRLİĞİ', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  // üst: model blokları, alt: üretilen kod blokları, bağlantılar
  const mBlocks = [['Girdi işleme', 0], ['Kontrol yasası', 1], ['Limit / izleme', 2], ['Çıktı sürücü', 3]];
  mBlocks.forEach(([l, i]) => {
    const y = ry + 54 + i * 100;
    const xM = rx + 26, xC = rx + rw - 278;
    D.panel(ctx, xM, y, 224, 62, { fill: 'rgba(184,165,255,0.08)', stroke: withAlpha(a, 0.44), r: 10 });
    D.text(ctx, l, xM + 14, y + 26, { size: 11.8, family: 'display', weight: 600, color: '#f4f2ff' });
    D.text(ctx, `Model bloğu ${i + 1}`, xM + 14, y + 46, { size: 9.2, family: 'mono', color: withAlpha(a, 0.7) });
    D.panel(ctx, xC, y, 252, 62, { fill: 'rgba(111,214,255,0.07)', stroke: withAlpha(b, 0.4), r: 10 });
    D.text(ctx, `kod: ${['input_gate.c', 'pitch_law.c', 'limit_guard.c', 'out_drv.c'][i]}`, xC + 14, y + 26, { size: 10.8, family: 'mono', weight: 600, color: '#eefaff' });
    D.text(ctx, `üretilen C · satır ${18 + i * 12}`, xC + 14, y + 46, { size: 9.2, family: 'mono', color: 'rgba(198,236,252,0.68)' });
    D.line(ctx, xM + 226, y + 31, xC - 2, y + 31, { color: withAlpha(b, 0.3), lw: 1.6, dash: [4, 4] });
    flow(ctx, [[xM + 226, y + 31], [xC - 2, y + 31]], t, { color: b, count: 2, speed: 0.45, size: 2.6, base: 0, offset: i * 0.22 });
    // test etiketi
    D.tag(ctx, rx + rw / 2, y + 31, `T${i + 1}`, { color: GD, bg: 'rgba(110,231,168,0.08)', border: 'rgba(110,231,168,0.3)', size: 9.4, align: 'center', weight: 700, padX: 7, padY: 3 });
  });
  // alt not: model = yaşam döngüsü verisi
  D.panel(ctx, rx + 24, ry + 430, rw - 48, 62, { fill: 'rgba(246,182,78,0.06)', stroke: withAlpha(G, 0.26), r: 11 });
  D.text(ctx, 'Model bir yaşam döngüsü verisidir: sürümlenir, doğrulanır, onaylı konfigürasyona girer.', rx + 40, ry + 456, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(252,238,206,0.92)', maxWidth: rw - 80 });
  D.text(ctx, 'Simülasyon sonuçları, modelin doğruluğu ve ortam temsiliyeti gösterildiğinde kanıt değeri kazanır.', rx + 40, ry + 478, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.56)', maxWidth: rw - 80 });
}

// ===========================================================================
// SAHNE 3 — Yapay Zekâ ve Otonomi
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yapay Zekâ ve Otonomi', 'Öğrenilmiş modeller belirlenimci değil; güvence veri, model, izleme ve sınırlı yetkiyle kurulur.');
  // Sol: ML hattı + runtime monitor
  const lx = 80, ly = 186, lw = 760, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'ÖĞRENİLMİŞ MODEL VE GÜVENCE KATMANLARI', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.6 });
  // katmanlar: veri → eğitim → model → runtime monitor → aktüatör
  const layers = [
    { k: 'VERİ', s: 'eğitim + doğrulama + test kümeleri', c: BL },
    { k: 'EĞİTİM', s: 'süreç + hiperparametre + sürüm', c: B },
    { k: 'MODEL', s: 'öğrenilmiş ağırlıklar', c: a },
    { k: 'ÇALIŞMA ZAMANI İZLEME', s: 'sınır + belirsizlik + yedek mantık', c: G },
    { k: 'AKTÜATÖR', s: 'güvenlik zarfı içinde komut', c: GD },
  ];
  const active = Math.floor(prog(u, 0.04, 0.86) * layers.length + 0.001) % layers.length;
  layers.forEach((l, i) => {
    const y = ly + 54 + i * 82;
    const on = i === active;
    D.panel(ctx, lx + 24, y, lw - 48, 66, { fill: D.mix('#08101c', l.c, on ? 0.14 : 0.035), stroke: withAlpha(l.c, on ? 0.7 : 0.2), r: 12, lw: on ? 1.9 : 1.1 });
    D.circle(ctx, lx + 54, y + 33, 14, { fill: withAlpha(l.c, on ? 0.22 : 0.08), stroke: withAlpha(l.c, 0.6), lw: 1.6 });
    D.text(ctx, String(i + 1), lx + 54, y + 38, { size: 12, family: 'mono', weight: 700, color: l.c, align: 'center' });
    D.text(ctx, l.k, lx + 82, y + 29, { size: 15.6, family: 'display', weight: 600, color: on ? '#fff' : '#e8f3fc' });
    D.text(ctx, l.s, lx + 82, y + 48, { size: 10.6, family: 'mono', color: 'rgba(206,224,246,0.66)' });
    if (i < layers.length - 1) arrowFlow(ctx, lx + 54, y + 68, lx + 54, y + 80, t, { color: l.c, lw: 1.8, count: 1, speed: 0.5, size: 2.4, head: 6, alpha: on ? 1 : 0.3 });
    if (on) flow(ctx, [[lx + 82, y + 58], [lx + lw - 40, y + 58]], t, { color: l.c, count: 4, speed: 0.42, size: 2.3, lw: 1.4, base: 0.14 });
  });

  // Sağ üst: sinir ağı görseli + kalkan
  const rx = 866, rw = 654, ry = 186, rh = 300;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'MODEL + BAĞIMSIZ GÜVENLİK KATMANI', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  // ağ katmanları
  const netX = rx + 34, netY = ry + 72, layerN = [4, 5, 4, 2];
  const nodesPos = [];
  layerN.forEach((n, li) => {
    const x = netX + li * 98;
    for (let k = 0; k < n; k++) {
      const y = netY + 20 + (k - (n - 1) / 2) * 32;
      nodesPos.push({ x, y, li, k });
    }
  });
  // bağlantılar
  nodesPos.forEach((n1, i) => {
    nodesPos.forEach((n2) => {
      if (n2.li === n1.li + 1 && (i + n2.k) % 3 === 0) {
        D.line(ctx, n1.x, n1.y, n2.x, n2.y, { color: withAlpha(a, 0.14), lw: 1 });
        if (Math.floor(mod(t * 0.8 + i * 0.13, 14)) === i % 14) {
          const s = mod(t * 0.6 + i * 0.21, 1);
          D.glowDot(ctx, lerp(n1.x, n2.x, s), lerp(n1.y, n2.y, s), 2.4, a, 10, 0.8 * Math.sin(Math.PI * s));
        }
      }
    });
  });
  nodesPos.forEach((n, i) => {
    const pulse = 0.55 + 0.45 * Math.sin(t * 2.4 + n.li * 1.2 + n.k * 0.8);
    D.circle(ctx, n.x, n.y, 8.5, { fill: withAlpha(a, 0.14 + 0.12 * pulse), stroke: withAlpha(a, 0.7), lw: 1.5 });
  });
  // oklar: veri girişi, çıktı
  D.text(ctx, 'girdi', netX, netY - 12, { size: 9.4, family: 'mono', color: 'rgba(206,222,246,0.58)' });
  D.text(ctx, 'öneri', netX + 294, netY - 12, { size: 9.4, family: 'mono', color: 'rgba(206,222,246,0.58)' });
  // runtime shield
  const shX = rx + 480, shY = ry + 150;
  D.circle(ctx, shX, shY, 56, { fill: 'rgba(246,182,78,0.08)', stroke: withAlpha(G, 0.68), lw: 2.2 });
  D.circle(ctx, shX, shY, 46 + 3 * Math.sin(t * 2.4), { stroke: withAlpha(G, 0.26), lw: 1.4, dash: [4, 5] });
  D.text(ctx, 'İZLEYİCİ', shX, shY - 6, { size: 14, family: 'mono', weight: 700, color: G, align: 'center' });
  D.text(ctx, 'sınır · yedek', shX, shY + 14, { size: 9.4, family: 'mono', color: 'rgba(252,238,206,0.78)', align: 'center' });
  arrowFlow(ctx, netX + 306, netY + 48, shX - 60, shY - 6, t, { color: a, lw: 2, count: 2, speed: 0.45, size: 2.5, head: 6 });
  arrowFlow(ctx, shX + 60, shY, rx + rw - 24, shY, t, { color: G, lw: 2, count: 2, speed: 0.45, size: 2.5, head: 6 });
  D.text(ctx, 'aktüatör', rx + rw - 22, shY - 16, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.58)', align: 'right' });

  // Sağ alt: zorluklar ve güncel durum
  const cy = 506, ch = 192;
  D.panel(ctx, rx, cy, rw, ch, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(G, 0.28), r: 18 });
  D.text(ctx, 'NEDEN ZOR? · GÜNCEL DURUM', rx + 20, cy + 28, { size: 10.4, family: 'mono', weight: 700, color: G, ls: 0.6 });
  const chall = [['Belirlenimcilik', 'Aynı girdi, farklı bağlam'], ['Veri kapsamı', 'Dağılım dışı girdi'], ['Açıklanabilirlik', 'Karar gerekçesi izlenemez'], ['Sürekli öğrenme', 'Model sürümü değişir']];
  chall.forEach(([k, s], i) => {
    const x = rx + 24 + (i % 2) * 304, y = cy + 44 + Math.floor(i / 2) * 46;
    D.panel(ctx, x, y, 288, 38, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(BD, 0.2), r: 9 });
    D.text(ctx, k, x + 12, y + 23, { size: 10.8, family: 'display', weight: 600, color: '#f3f9fd' });
    D.text(ctx, s, x + 122, y + 23, { size: 9.4, family: 'mono', color: 'rgba(206,224,246,0.62)' });
  });
  D.text(ctx, '2026 sonu: kritik seviyeli uçuş fonksiyonları için genel kabul görmüş yeni bir sertifikasyon standardı henüz olgunlaşmadı.', rx + 22, cy + 170, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.56)', maxWidth: rw - 44 });
}

// ===========================================================================
// SAHNE 4 — Açık Kaynak ve Güvenilir Yazılım
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Açık Kaynak ve Güvenilir Yazılım', 'Açık kaynak yasak değil; kaynağı, lisansı, sürümü ve kanıtı yönetilmelidir. Siber güvenlik ayrı bir eksendir.');
  // Sol: bağımlılık grafiği
  const lx = 80, ly = 186, lw = 780, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'TEDARİK ZİNCİRİ · AÇIK KAYNAK BİLEŞENLER', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  // kök ve bağımlılıklar
  const root = { x: lx + 300, y: ly + 70, w: 190, h: 64, l: 'UÇUŞ YAZILIMI', c: G };
  const deps = [
    { x: lx + 36, y: ly + 180, l: 'kütüphane A', s: 'v2.4.1 · MIT', c: BL },
    { x: lx + 248, y: ly + 216, l: 'protokol B', s: 'v1.9.0 · Apache-2.0', c: B },
    { x: lx + 470, y: ly + 180, l: 'test aracı C', s: 'v0.8.3 · GPL-3.0', c: a },
    { x: lx + 460, y: ly + 330, l: 'derleme betiği', s: 'v1.2 · iç proje', c: V },
    { x: lx + 120, y: ly + 342, l: 'şifreleme D', s: 'v3.1.7 · BSD', c: GD },
  ];
  nodeBox(ctx, root.x, root.y, root.w, root.h, root.l, { color: root.c, active: 0.9, sub: 'commit + SBOM', size: 15 });
  deps.forEach((d, i) => {
    const on = Math.floor(prog(u, 0.05, 0.86) * (deps.length + 1) + 0.001) % (deps.length + 1) === i + 1;
    D.panel(ctx, d.x, d.y, 190, 58, { fill: D.mix('#08101c', d.c, on ? 0.14 : 0.04), stroke: withAlpha(d.c, on ? 0.7 : 0.25), r: 11, lw: on ? 1.8 : 1.1 });
    D.text(ctx, d.l, d.x + 12, d.y + 22, { size: 11.8, family: 'display', weight: 600, color: '#f3f9fd' });
    D.text(ctx, d.s, d.x + 12, d.y + 42, { size: 9.4, family: 'mono', color: withAlpha(d.c, 0.85) });
    // bağlantı
    const sx = root.x + root.w / 2, sy = root.y + root.h, ex = d.x + 95, ey = d.y;
    const cx = sx, cy2 = (sy + ey) / 2;
    flow(ctx, [[sx, sy], [sx, cy2], [ex, cy2], [ex, ey]], t, { color: d.c, count: 2, speed: 0.36, size: 2.6, base: 0.24, offset: i * 0.2 });
  });
  // SBOM kutusu
  const sbY = ly + 416;
  D.panel(ctx, lx + 24, sbY, lw - 48, 74, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(b, 0.22), r: 11 });
  D.text(ctx, 'SBOM · bileşen envanteri', lx + 42, sbY + 24, { size: 9.8, family: 'mono', weight: 700, color: b });
  const sbom = ['ad', 'sürüm', 'lisans', 'kaynak URL', 'hash', 'bilinen zafiyet', 'bakım durumu', 'sahip'];
  sbom.forEach((s, i) => {
    const x = lx + 42 + (i % 4) * 178, y = sbY + 38 + Math.floor(i / 4) * 20;
    D.text(ctx, `· ${s}`, x, y + 7, { size: 9.8, family: 'mono', color: 'rgba(210,224,246,0.68)' });
  });
  flow(ctx, [[lx + 42, sbY + 64], [lx + lw - 42, sbY + 64]], t, { color: b, count: 4, speed: 0.35, size: 2.3, lw: 1.3, base: 0.14 });

  // Sağ: güvence soruları + siber güvenlik + gelecek
  const rx = 896, rw = 624, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'AÇIK KAYNAK GÜVENCESİ', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const qs = [
    ['Sürüm sabit mi?', 'lockfile + hash · sürpriz güncelleme yok', GD],
    ['Lisans uyumlu mu?', 'kullanım ve dağıtım koşulları incelendi', G],
    ['Kanıt nerede?', 'önceden geliştirilmiş yazılım değerlendirmesi', a],
    ['Zafiyet izleniyor mu?', 'CVE takibi · yama süreci · SBOM', BD],
  ];
  qs.forEach(([k, s, c], i) => {
    const y = ry + 52 + i * 56;
    D.panel(ctx, rx + 20, y, rw - 40, 46, { fill: D.mix('rgba(255,255,255,0.026)', c, 0.06), stroke: withAlpha(c, 0.24), r: 10 });
    D.text(ctx, k, rx + 36, y + 20, { size: 11.6, family: 'display', weight: 600, color: '#f3f9fd' });
    D.text(ctx, s, rx + 36, y + 37, { size: 9.8, family: 'mono', color: 'rgba(206,224,246,0.64)' });
    checkDot(ctx, rx + rw - 46, y + 23, 8, Math.floor(mod(t * 1.0, 5)) > i, c);
  });
  // siber güvenlik
  const sy2 = ry + 286;
  D.panel(ctx, rx + 20, sy2, rw - 40, 96, { fill: 'rgba(255,122,107,0.055)', stroke: withAlpha(BD, 0.3), r: 12 });
  D.text(ctx, 'SİBER GÜVENLİK AYRI EKSEN', rx + 36, sy2 + 24, { size: 9.8, family: 'mono', weight: 700, color: BD, ls: 0.6 });
  D.text(ctx, 'DO-326A / ED-202A · DO-356A / ED-203A', rx + 36, sy2 + 52, { size: 17, family: 'display', weight: 600, color: '#fff3f1' });
  D.text(ctx, 'Uçuşa elverişliliği tamamlar; DO-178C/DO-254’ün yerine geçmez.', rx + 36, sy2 + 78, { size: 11, family: 'mono', color: 'rgba(255,224,218,0.82)' });
  // gelecek
  const fy = ry + 396;
  D.panel(ctx, rx + 20, fy, rw - 40, 94, { fill: 'rgba(184,165,255,0.055)', stroke: withAlpha(a, 0.26), r: 12 });
  D.text(ctx, 'GELECEK · DEĞİŞMEYEN İLKE', rx + 36, fy + 24, { size: 9.8, family: 'mono', weight: 700, color: a, ls: 0.6 });
  D.text(ctx, 'DO-254A · DO-160H · ARP4754B/4761A · YZ rehberleri', rx + 36, fy + 50, { size: 12.6, family: 'mono', weight: 600, color: '#f2eeff' });
  D.text(ctx, 'Her yeni teknoloji izlenebilir kanıt üretmek zorundadır.', rx + 36, fy + 74, { size: 11, family: 'body', color: 'rgba(224,216,252,0.82)' });
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
