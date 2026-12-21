// Bölüm 10 — Konfigürasyon ve Veri Yönetimi (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, checkDot, sweep } from './kit.js';

const A = '#d6c7a1', G = '#f6b64e', B = '#8ab4ff', GD = '#6ee7a8', BD = '#ff7a6b', V = '#b8a5ff';

// ===========================================================================
// SAHNE 1 — Baseline ve Konfigürasyon Kimliği
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Baseline ve Konfigürasyon Kimliği', 'Sertifikasyonun ilk sorusu: “Hangi sürümden bahsediyoruz?” Baseline, CI ve değişiklik kontrolü.');
  // Sol: baseline katmanları
  const lx = 80, ly = 186, lw = 720, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'BASELINE KATMANLARI', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const bases = [
    { k: 'FONKSİYONEL BASELINE', s: 'Uçak/sistem gereksinimleri · onaylı hedef', y: 58, c: G, items: ['Gereksinimler', 'Güvenlik hedefleri'] },
    { k: 'TAHSİS EDİLMİŞ BASELINE', s: 'Sistem → kalem tahsisi · arayüzler', y: 204, c: B, items: ['HLR / LLR', 'ICD'] },
    { k: 'ÜRÜN BASELINE', s: 'Kod, donanım, test ve sonuçlar', y: 350, c: GD, items: ['Kod + nesne', 'Test + sonuç'] },
  ];
  const act = Math.floor(prog(u, 0.05, 0.86) * 3 + 0.001) % 3;
  bases.forEach((bs, i) => {
    const y = ly + bs.y;
    const on = i === act;
    D.panel(ctx, lx + 24, y, lw - 48, 118, { fill: D.mix('#08101c', bs.c, on ? 0.12 : 0.035), stroke: withAlpha(bs.c, on ? 0.64 : 0.2), r: 14, lw: on ? 2 : 1.1 });
    D.tag(ctx, lx + 42, y + 28, `B${i + 1}`, { color: '#08101a', bg: bs.c, size: 10.4, weight: 700 });
    D.text(ctx, bs.k, lx + 84, y + 34, { size: 16.4, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, bs.s, lx + 42, y + 62, { size: 11.6, family: 'mono', color: 'rgba(212,228,248,0.7)' });
    bs.items.forEach((it, k) => {
      const x = lx + 42 + k * 190;
      D.roundRect(ctx, x, y + 78, 176, 26, 7); ctx.fillStyle = withAlpha(bs.c, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(bs.c, 0.26); ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, it, x + 88, y + 95, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,244,255,0.86)', align: 'center' });
    });
    // sürüm damgası
    const stamp = `v${i + 1}.${2 + i}.0 · ${['CI-001..', 'CI-100..', 'CI-300..'][i]}`;
    D.text(ctx, stamp, lx + lw - 44, y + 34, { size: 9.8, family: 'mono', color: withAlpha(bs.c, 0.85), align: 'right' });
    if (on) flow(ctx, [[lx + 42, y + 106], [lx + lw - 42, y + 106]], t, { color: bs.c, count: 5, speed: 0.4, size: 2.4, lw: 1.4, base: 0.14 });
    if (i < 2) arrowFlow(ctx, lx + lw / 2, y + 120, lx + lw / 2, y + 140, t, { color: bs.c, lw: 1.8, count: 1, speed: 0.5, size: 2.6, head: 6 });
  });
  D.text(ctx, 'Baseline = onaylanmış referans küme; sonraki değişiklik kontrollü onaya tabidir.', lx + 24, ly + lh - 22, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ: değişiklik kontrolü döngüsü
  const rx = 836, rw = 684, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'DEĞİŞİKLİK KONTROLÜ', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const cx = rx + rw / 2, cy = ry + 250, R = 148;
  // halka yolu
  D.circle(ctx, cx, cy, R, { stroke: 'rgba(255,255,255,0.09)', lw: 2, dash: [5, 6] });
  const loop = ['Talep', 'Etki analizi', 'Onay (CCB)', 'Uygulama', 'Doğrulama', 'Baseline güncelle'];
  const cols = [b, G, V, B, GD, a];
  loop.forEach((l, i) => {
    const ang = -Math.PI / 2 + (i / loop.length) * TAU;
    const x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R;
    const on = Math.floor(prog(u, 0.05, 0.86) * loop.length + 0.001) % loop.length === i;
    D.panel(ctx, x - 74, y - 22, 148, 44, { fill: D.mix('#08101c', cols[i], on ? 0.2 : 0.06), stroke: withAlpha(cols[i], on ? 0.8 : 0.3), r: 10, lw: on ? 1.8 : 1.1 });
    D.text(ctx, l, x, y + 5, { size: 10.8, family: 'mono', weight: 700, color: '#f3f9fd', align: 'center' });
  });
  // dönen paket
  const pp = mod(t * 0.14, 1);
  const pa = -Math.PI / 2 + pp * TAU;
  D.glowDot(ctx, cx + Math.cos(pa) * R, cy + Math.sin(pa) * R, 4.4, b, 16, 0.95);
  const pa2 = -Math.PI / 2 + mod(pp + 0.5, 1) * TAU;
  D.glowDot(ctx, cx + Math.cos(pa2) * R, cy + Math.sin(pa2) * R, 3.8, G, 14, 0.8);
  D.circle(ctx, cx, cy, 72, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(b, 0.5), lw: 1.8 });
  D.text(ctx, 'CCB', cx, cy - 4, { size: 24, family: 'display', weight: 700, color: '#f5f9fe', align: 'center' });
  D.text(ctx, 'değişiklik kontrol', cx, cy + 20, { size: 9.4, family: 'mono', color: withAlpha(b, 0.8), align: 'center' });
  D.text(ctx, 'Her CI: kimlik · sürüm · durum · sahip', rx + 22, ry + rh - 20, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.56)' });
}

// ===========================================================================
// SAHNE 2 — İzlenebilirlik Matrisi
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('İzlenebilirlik Matrisi', 'İleri izleme her gereksinimin karşılığını, geri izleme her kodun kaynağını gösterir.');
  // Sol: matris görseli
  const lx = 80, ly = 186, lw = 960, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'HLR → LLR → KOD → TEST MATRİSİ', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const cols = [
    { t: 'HLR', sub: 'gereksinim', x: lx + 34, w: 196, c: G },
    { t: 'LLR', sub: 'tasarım', x: lx + 274, w: 196, c: B },
    { t: 'KOD', sub: 'birim', x: lx + 514, w: 180, c: V },
    { t: 'TEST', sub: 'kanıt', x: lx + 738, w: 186, c: GD },
  ];
  cols.forEach((c, i) => D.text(ctx, `${c.t} · ${c.sub}`, c.x, ly + 62, { size: 9.4, family: 'mono', weight: 700, color: c.c, ls: 0.5 }));
  const rows = 5, y0 = ly + 82, rh = 68, gap = 12;
  const samples = [
    ['Açı izleme', 'PID', 'pitch.c', 'Adım testi'],
    ['Geçersiz veri', 'CRC', 'valid.c', 'Bozuk çerçeve'],
    ['Güvenli çıkış', 'Watchdog', 'safe.c', 'Arıza enjeksiyonu'],
    ['Limit koruma', 'Kırpma', 'limit.c', 'Sınır testi'],
    ['BIT kaydı', 'POST', 'bit.c', 'Açılış testi'],
  ];
  const act = Math.floor(prog(u, 0.04, 0.86) * rows + 0.001) % rows;
  // bağlantı çizgileri
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * (rh + gap) + rh / 2;
    for (let c = 0; c < 3; c++) {
      const x1 = cols[c].x + cols[c].w, x2 = cols[c + 1].x;
      const broken = (r === 1 && c === 2) || (r === 4 && c === 1);
      if (broken) {
        D.line(ctx, x1 + 2, y, x2 - 2, y, { color: withAlpha(BD, 0.7), lw: 2, dash: [5, 5] });
        D.circle(ctx, (x1 + x2) / 2, y, 10, { fill: 'rgba(24,8,10,0.92)', stroke: BD, lw: 1.6 });
        D.text(ctx, '✕', (x1 + x2) / 2, y + 5, { size: 11, family: 'body', weight: 700, color: BD, align: 'center' });
      } else {
        D.line(ctx, x1 + 2, y, x2 - 2, y, { color: withAlpha(GD, 0.36), lw: 1.8 });
        const s = mod(t * 0.42 + r * 0.17 + c * 0.21, 1);
        D.glowDot(ctx, lerp(x1 + 2, x2 - 2, s), y, 2.8, r === act ? G : GD, 10, 0.85 * Math.sin(Math.PI * s));
      }
    }
  }
  // düğümler
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * (rh + gap);
    const on = r === act;
    for (let c = 0; c < 4; c++) {
      const col = cols[c];
      const broken = (r === 1 && c === 3) || (r === 4 && c === 2);
      const fail = (r === 2 && c === 3);
      const colC = broken ? BD : fail ? BD : col.c;
      D.panel(ctx, col.x, y, col.w, rh, { fill: D.mix('rgba(255,255,255,0.026)', col.c, on ? 0.13 : 0.03), stroke: withAlpha(colC, on || broken ? 0.62 : 0.2), r: 10, lw: broken ? 1.8 : (on ? 1.7 : 1) });
      D.text(ctx, samples[r][c], col.x + 14, y + 28, { size: 12.6, family: 'display', weight: 600, color: on || broken ? '#f5f9fe' : 'rgba(226,240,252,0.8)', maxWidth: col.w - 26 });
      D.text(ctx, `R${r + 1} · ${['HLR', 'LLR', 'kod', 'T'][c]}${r + 1}`, col.x + 14, y + 50, { size: 9.2, family: 'mono', color: broken ? withAlpha(BD, 0.85) : withAlpha(col.c, 0.7) });
      if (c === 3) {
        const badge = fail ? '✗ BAŞARISIZ' : broken ? 'YETİM TEST' : '✓ GEÇTİ';
        D.tag(ctx, col.x + col.w - 10, y + 48, badge, { color: fail || broken ? BD : GD, bg: fail || broken ? 'rgba(255,122,107,0.11)' : 'rgba(110,231,168,0.1)', border: fail || broken ? 'rgba(255,122,107,0.36)' : 'rgba(110,231,168,0.3)', size: 8.2, align: 'right', weight: 700, padX: 5, padY: 3 });
      }
      if (c === 2 && r === 4) D.tag(ctx, col.x + col.w - 10, y + 48, 'YETİM KOD', { color: BD, bg: 'rgba(255,122,107,0.11)', border: 'rgba(255,122,107,0.36)', size: 8.2, align: 'right', weight: 700, padX: 5, padY: 3 });
    }
  }
  D.text(ctx, 'Her bağlantı iki yönlüdür: ileri (gereksinim → kanıt) ve geri (kod → gereksinim).', lx + 20, ly + lh - 20, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ: özet bulgular
  const rx = 1072, rw = 448, ry = 186, rh2 = 512;
  D.panel(ctx, rx, ry, rw, rh2, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'MATRİS ÖZETİ · KAPI KARARI', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  // skor
  const pct = 13 / 15;
  const cx = rx + 110, cy = ry + 122, R = 58;
  D.circle(ctx, cx, cy, R, { stroke: 'rgba(255,255,255,0.08)', lw: 13 });
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + pct * TAU * (0.96 + 0.04 * Math.sin(t * 1.8))); ctx.stroke(); ctx.restore();
  D.text(ctx, '%87', cx, cy + 5, { size: 26, family: 'display', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });
  D.text(ctx, 'sağlam bağlantı', cx, cy + R + 18, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  D.text(ctx, 'Yayına hazır değil', rx + 194, ry + 110, { size: 16, family: 'display', weight: 600, color: BD });
  D.paragraph(ctx, 'Tüm halkalar kapanmadan SAS onaylanamaz. Kopuk halka, yetim kod ve başarısız test kapatılmalıdır.', rx + 194, ry + 134, rw - 216, { size: 11.2, color: 'rgba(255,224,218,0.82)', lh: 1.45, maxLines: 4 });
  const findings = [
    ['R2 → T2 bağlantısı kopuk', 'Geçersiz veri testi bağlanmamış', BD],
    ['Kod C5 yetim (LLR yok)', 'POST kodu bir gereksinime bağlanmalı', BD],
    ['T3 başarısız', 'Arıza enjeksiyonu 100 ms sınırını aşıyor', BD],
    ['R1 · R4 tam', 'Gereksinim → test zinciri sağlam', GD],
  ];
  findings.forEach(([k, s, c], i) => {
    const y = ry + 228 + i * 58;
    D.panel(ctx, rx + 18, y, rw - 36, 48, { fill: D.mix('rgba(255,255,255,0.026)', c, 0.06), stroke: withAlpha(c, 0.28), r: 10 });
    D.circle(ctx, rx + 36, y + 24, 4.4, { fill: c });
    D.text(ctx, k, rx + 50, y + 20, { size: 11.4, family: 'display', weight: 600, color: '#f3f9fd' });
    D.text(ctx, s, rx + 50, y + 37, { size: 9.8, family: 'mono', color: 'rgba(206,224,246,0.64)', maxWidth: rw - 86 });
  });
  D.text(ctx, 'Laboratuvarda bu matrisi kendiniz onaracaksınız.', rx + 20, ry + rh2 - 20, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(b, 0.85) });
}

// ===========================================================================
// SAHNE 3 — Problem Raporları ve Değişiklik
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Problem Raporları ve Değişiklik', 'PR yaşam döngüsü, etki analizi ve regresyon testleri; sürüm kayması kanıtı geçersiz kılabilir.');
  // Üst: PR yaşam döngüsü
  const y0 = 186, h0 = 210;
  D.panel(ctx, 80, y0, 1440, h0, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'PROBLEM RAPORU YAŞAM DÖNGÜSÜ', 104, y0 + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const stages = ['Açıldı', 'Sınıflandırma', 'Kök neden', 'Düzeltme', 'Doğrulama', 'Kapatma'];
  const cols = [b, G, V, B, GD, a];
  const active = Math.floor(prog(u, 0.04, 0.86) * stages.length + 0.001) % stages.length;
  stages.forEach((s, i) => {
    const x = 104 + i * 228;
    const on = i <= active, cur = i === active;
    D.panel(ctx, x, y0 + 52, 190, 72, { fill: on ? withAlpha(cols[i], cur ? 0.16 : 0.07) : 'rgba(255,255,255,0.026)', stroke: withAlpha(cols[i], cur ? 0.74 : on ? 0.34 : 0.14), r: 12, lw: cur ? 1.9 : 1 });
    D.text(ctx, String(i + 1), x + 16, y0 + 76, { size: 11, family: 'mono', weight: 700, color: withAlpha(cols[i], on ? 0.95 : 0.45) });
    D.text(ctx, s, x + 16, y0 + 106, { size: 15.4, family: 'display', weight: 600, color: on ? '#f5f9fe' : 'rgba(214,230,248,0.55)' });
    if (i < stages.length - 1) {
      arrowFlow(ctx, x + 194, y0 + 88, x + 224, y0 + 88, t, { color: cols[i], lw: 2, count: 2, speed: 0.42, size: 2.5, head: 7, alpha: on ? 1 : 0.3 });
    }
    if (cur) {
      const p = mod(t * 0.7, 1);
      D.circle(ctx, x + 95, y0 + 88, 40 + p * 16, { stroke: withAlpha(cols[i], (1 - p) * 0.4), lw: 1.6 });
    }
  });
  // örnek PR kartı
  D.panel(ctx, 104, y0 + 144, 1390, 44, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.08)', r: 9 });
  D.text(ctx, 'PR-0142 · Arıza enjeksiyonunda çıkış 118 ms sürüyor (hedef ≤ 100 ms) · Seviye B · yüksek öncelik · kök neden: zamanlayıcı görevi', 122, y0 + 171, { size: 11.2, family: 'mono', color: 'rgba(222,236,250,0.84)', maxWidth: 1340 });

  // Sol alt: etki analizi yayılımı
  const lx = 80, ly = 420, lw = 780, lh = 278;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.28), r: 18 });
  D.text(ctx, 'DEĞİŞİKLİK ETKİ ANALİZİ', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const nodes = [
    { k: '1 HLR', s: 'gereksinim değişti', x: lx + 26, y: ly + 62, c: G },
    { k: '3 LLR', s: 'tasarım etkilendi', x: lx + 206, y: ly + 62, c: B },
    { k: '9 KOD BİRİMİ', s: 'değişiklik', x: lx + 386, y: ly + 62, c: V },
    { k: '24 TEST', s: 'regresyon + 4 yeni', x: lx + 566, y: ly + 62, c: GD },
  ];
  nodes.forEach((n, i) => {
    const on = ep(u, 0.06 + i * 0.12, 0.16 + i * 0.12) > 0.3;
    nodeBox(ctx, n.x, n.y, 174, 82, n.k, { color: n.c, active: on ? 0.9 : 0.1, sub: n.s, size: 15, alpha: on ? 1 : 0.45 });
    if (i < 3) {
      arrowFlow(ctx, n.x + 178, n.y + 41, n.x + 202, n.y + 41, t, { color: n.c, lw: 2, count: 2, speed: 0.45, size: 2.6, head: 7, alpha: on ? 1 : 0.3 });
    }
  });
  // geri besleme: türetilmiş gereksinim / ICD
  const fbY = ly + 168;
  D.panel(ctx, lx + 26, fbY, lw - 52, 78, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
  D.text(ctx, 'Etkilenen diğer öğeler', lx + 42, fbY + 24, { size: 9.6, family: 'mono', weight: 700, color: a });
  const affect = ['Arayüz dokümanı (ICD)', '2 sistem gereksinimi', 'Kapsama raporları', 'SAS / konfigürasyon indeksi', 'Regresyon test sonuçları'];
  affect.forEach((s, i) => {
    const x = lx + 42 + (i % 3) * 238, y = fbY + 48 + Math.floor(i / 3) * 20;
    D.circle(ctx, x + 4, y - 3, 2.6, { fill: withAlpha(a, 0.82) });
    D.text(ctx, s, x + 12, y + 1, { size: 10.2, family: 'body', color: 'rgba(220,234,250,0.78)' });
  });
  flow(ctx, [[lx + 26, ly + lh - 20], [lx + lw - 26, ly + lh - 20]], t, { color: b, count: 5, speed: 0.32, size: 2.4, lw: 1.4, base: 0.16 });
  D.text(ctx, 'Etki analizi olmadan yalnızca derleme = kanıtlanmamış değişiklik.', lx + 26, ly + lh - 18, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.54)' });

  // Sağ alt: sürüm kayması
  const rx = 892, rw = 628, ry = 420, rh = 278;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'SÜRÜM KAYMASI · KANIT GEÇERSİZLİĞİ', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const rows = [
    ['Derleyici', 'v11.2 → v12.0', 'Nesne kodu değişebilir', BD],
    ['Kütüphane', 'libXYZ 2.3 → 2.4', 'Davranış etkilenebilir', G],
    ['FPGA IP', 'core 1.0 → 1.1', 'Yeniden simülasyon gerekir', V],
    ['Test ortamı', 'işletim sistemi güncellendi', 'Sonuçlar karşılaştırılamaz', B],
  ];
  rows.forEach(([k, ch, s, c], i) => {
    const y = ry + 48 + i * 48;
    D.panel(ctx, rx + 18, y, rw - 36, 40, { fill: D.mix('rgba(255,255,255,0.026)', c, 0.06), stroke: withAlpha(c, 0.24), r: 9 });
    D.text(ctx, k, rx + 34, y + 25, { size: 11.4, family: 'display', weight: 600, color: '#f3f9fd' });
    D.text(ctx, ch, rx + 170, y + 25, { size: 10.4, family: 'mono', weight: 600, color: c });
    D.text(ctx, s, rx + rw - 34, y + 25, { size: 9.6, family: 'mono', color: 'rgba(206,224,246,0.62)', align: 'right' });
  });
  D.panel(ctx, rx + 18, ry + 246, rw - 36, 22, { fill: withAlpha(b, 0.07), stroke: withAlpha(b, 0.2), r: 6 });
  D.text(ctx, 'Araç sürümleri, ayarlar ve ortam konfigürasyon kaydına girer.', rx + 32, ry + 261, { size: 10, family: 'mono', weight: 600, color: 'rgba(214,236,254,0.86)' });
}

// ===========================================================================
// SAHNE 4 — Yeniden Üretilebilirlik ve Kanıt
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yeniden Üretilebilirlik ve Kanıt', 'Aynı kaynak, araç ve ayarlar aynı yapıyı üretir; yaşam döngüsü verileri yıllar sonra da anlamlı olmalıdır.');
  // Sol: yapı hattı
  const lx = 80, ly = 186, lw = 900, lh = 400;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'YENİDEN ÜRETİLEBİLİR YAPI · BASELINE’DAN ÇIKTIYA', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const stages = [
    { k: 'KAYNAK', s: 'commit · tag', c: G, x: lx + 26, y: ly + 66 },
    { k: 'ARAÇ ZİNCİRİ', s: 'derleyici · betikler · sabit sürüm', c: B, x: lx + 246, y: ly + 66 },
    { k: 'YAPI', s: 'deterministik çıktı', c: V, x: lx + 498, y: ly + 66 },
    { k: 'HASH + KAYIT', s: 'SHA-256 · konfigürasyon indeksi', c: GD, x: lx + 718, y: ly + 66 },
  ];
  const act = Math.floor(prog(u, 0.05, 0.86) * 4 + 0.001) % 4;
  stages.forEach((s2, i) => {
    const on = i <= act;
    nodeBox(ctx, s2.x, s2.y, 176, 100, s2.k, { color: s2.c, active: on ? 0.9 : 0.1, sub: s2.s, size: 13.6, alpha: on ? 1 : 0.5 });
    if (i < 3) {
      const gapStart = s2.x + 176, gapEnd = stages[i + 1].x;
      arrowFlow(ctx, gapStart + 2, s2.y + 50, gapEnd - 2, s2.y + 50, t, { color: s2.c, lw: 2, count: 2, speed: 0.45, size: 2.6, head: 7, alpha: on ? 1 : 0.3 });
    }
  });
  // aşağı akan çıktı ve saklama
  const lineY = ly + 210;
  const art = ['Ürün imajı', 'Test sonuçları', 'Kapsama raporu', 'SAS / HAS / HCI', 'Konfigürasyon indeksi'];
  D.line(ctx, lx + 36, lineY, lx + lw - 36, lineY, { color: 'rgba(255,255,255,0.14)', lw: 1.6 });
  art.forEach((s, i) => {
    const x = lx + 58 + i * 168;
    D.line(ctx, x + 70, lineY, x + 70, lineY + 30, { color: withAlpha(GD, 0.3), lw: 1.6 });
    D.panel(ctx, x, lineY + 30, 144, 62, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(GD, 0.22 + 0.12 * Math.sin(t * 2 + i)), r: 10 });
    D.text(ctx, s, x + 72, lineY + 54, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(222,240,250,0.82)', align: 'center', maxWidth: 128 });
    checkDot(ctx, x + 72, lineY + 76, 7, true, GD);
  });
  flow(ctx, [[lx + 36, lineY], [lx + lw - 36, lineY]], t, { color: GD, count: 7, speed: 0.26, size: 2.8, lw: 1.8, base: 0 });
  D.text(ctx, 'Kanıt, bir klasörde duran kâğıt değil; yaşayan ve izlenebilir bir kayıttır.', lx + 22, ly + lh - 20, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ: dijital iplik
  const rx = 1004, rw = 516, ry = 186, rh = 402;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'DİJİTAL İPLİK · UÇTAN UCA İZ', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const thread = ['Sahadaki arıza', 'Hangi uçak/serî?', 'Hangi yazılım/donanım sürümü?', 'Hangi testler yapılmıştı?', 'Hangi gereksinim/test kapsar?'];
  thread.forEach((s, i) => {
    const y = ry + 58 + i * 62;
    const on = i <= Math.floor(prog(u, 0.1, 0.86) * thread.length);
    D.circle(ctx, rx + 44, y + 16, 9, { fill: on ? withAlpha(b, 0.9) : 'rgba(255,255,255,0.05)', stroke: withAlpha(b, on ? 0.9 : 0.3), lw: 1.5 });
    if (on) D.text(ctx, String(i + 1), rx + 44, y + 20.5, { size: 10, family: 'mono', weight: 700, color: '#08101a', align: 'center' });
    if (i < thread.length - 1) D.line(ctx, rx + 44, y + 26, rx + 44, y + 54, { color: withAlpha(b, on ? 0.5 : 0.2), lw: 1.8 });
    D.text(ctx, s, rx + 64, y + 21, { size: 12.4, family: 'body', weight: on ? 600 : 500, color: on ? '#f2f8fd' : 'rgba(214,230,248,0.55)' });
  });
  flow(ctx, [[rx + 44, ry + 44], [rx + 44, ry + 58 + 4 * 62 + 24]], t, { color: b, count: 4, speed: 0.35, size: 2.8, base: 0.18 });

  // Alt: yaşam döngüsü verisi
  const by = 608, bh = 90;
  D.panel(ctx, 80, by, 1440, bh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.26), r: 16 });
  D.text(ctx, 'YAŞAM DÖNGÜSÜ VERİLERİ · SAKLAMA VE DENETİM', 104, by + 26, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const lc = ['Planlar', 'Gereksinimler', 'Tasarım', 'Kod / nesne', 'Test prosedürleri', 'Test sonuçları', 'Kapsama', 'Problem raporları', 'SAS / HAS', 'Konfigürasyon indeksi'];
  lc.forEach((s, i) => {
    const x = 104 + i * 140;
    const on = i <= Math.floor(mod(t * 1.1, lc.length + 1));
    D.panel(ctx, x, by + 42, 130, 34, { fill: on ? withAlpha(a, 0.1) : 'rgba(255,255,255,0.028)', stroke: withAlpha(a, on ? 0.42 : 0.14), r: 8 });
    D.text(ctx, s, x + 65, by + 63, { size: 8.8, family: 'mono', weight: 600, color: on ? '#f3f9fd' : 'rgba(214,230,248,0.55)', align: 'center', maxWidth: 122 });
  });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
