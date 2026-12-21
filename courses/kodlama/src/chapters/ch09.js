// Bölüm 09 — HARQ, Interleaving ve Rate Matching (4 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';

const { appear } = D;
const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7', PK = '#f472b6';

// ---------- Sahne 1: ARQ'dan HARQ'a ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header("ARQ’dan HARQ’a", 'Hatalı paketi atıp baştan istemek yerine sakla ve birleştir: Chase +3 dB, artımlı artıklıkta oran düşer.');
  const L = { x: 52, y: 170, w: 1010, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ÜÇ YENİDEN GÖNDERİM STRATEJİSİ — AYNI HATALI PAKET', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'kanal: yarı oranlı LDPC blok, ilk deneme BAŞARISIZ (CRC ✗)', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  const lanes = [
    { name: 'ARQ (klasik)', sub: 'bozuk paketi at, aynısını iste', col: RO, mode: 'discard' },
    { name: 'HARQ · Chase', sub: 'aynı kodu sakla, kopyaları MRC ile topla', col: AM, mode: 'chase' },
    { name: 'HARQ · IR', sub: 'her tekrarda yeni parite bitleri (RV++)', col: a, mode: 'ir' },
  ];
  const cyc = t * 0.5;
  lanes.forEach((ln, li) => {
    const y = L.y + 68 + li * 158;
    D.roundRect(ctx, L.x + 26, y, L.w - 52, 142, 16); ctx.fillStyle = withAlpha(ln.col, 0.05); ctx.fill(); ctx.strokeStyle = withAlpha(ln.col, 0.24); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, ln.name, L.x + 44, y + 28, { size: 14.4, family: 'display', weight: 600, color: ln.col });
    text(ctx, ln.sub, L.x + 44, y + 48, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.6)' });
    // paket kutuları
    for (let k = 0; k < 4; k++) {
      const bx = L.x + 48 + k * 150, by = y + 66;
      if (ln.mode === 'discard' && k > 0) {
        D.roundRect(ctx, bx, by, 118, 46, 10); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.setLineDash([4, 5]); ctx.lineWidth = 1.2; ctx.stroke();
        text(ctx, 'boş', bx + 59, by + 28, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.35)', align: 'center' });
      } else {
        const alive = ln.mode !== 'discard' || k === 0;
        const retx = k > 0;
        D.roundRect(ctx, bx, by, 118, 46, 10); ctx.fillStyle = withAlpha(retx ? (ln.mode === 'ir' ? VI : AM) : ln.col, retx ? 0.16 : 0.24); ctx.fill();
        ctx.strokeStyle = withAlpha(retx ? (ln.mode === 'ir' ? VI : AM) : ln.col, 0.6); ctx.lineWidth = 1.4; ctx.stroke();
        text(ctx, k === 0 ? 'ilk gönderim ✗' : (ln.mode === 'chase' ? 'kopya (aynı bit)' : `RV${k} (yeni parite)`), bx + 59, by + 22, { size: 9.8, family: 'mono', weight: 600, color: retx ? (ln.mode === 'ir' ? VI : AM) : ln.col, align: 'center' });
        text(ctx, k === 0 ? 'saklanmaz!' : (ln.mode === 'discard' ? '' : 'tamponda saklanır'), bx + 59, by + 37, { size: 8.8, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'center' });
      }
    }
    // sonuç göstergesi
    const res = ln.mode === 'discard' ? '4 kez baştan: kazanç yok, gecikme 4×' : ln.mode === 'chase' ? '2. kopyada SNR +3 dB → toplam +6 dB' : '2. gönderimde etkin oran 1/2 → 1/3';
    text(ctx, res, L.x + 48, y + 128, { size: 11.2, family: 'mono', weight: 600, color: ln.col });
    // akan paket
    const s = mod(cyc + li * 0.3, 1);
    if (ln.mode !== 'discard' || s < 0.5) {
      const px2 = L.x + 48 + s * 1000, py2 = y + 88 - Math.sin(s * Math.PI * 3) * 10;
      D.glowDot(ctx, px2, py2, 4.2, ln.col, 12, 0.7 * Math.sin(Math.min(1, s) * Math.PI));
    }
  });
  // alt özet
  text(ctx, 'Stop-and-wait + N paralel süreç: kanal boş beklemesin diye N = 8 (LTE) / 16’ya kadar (5G NR) HARQ süreci. 5G NR ilk gönderimde ~%10 BLER hedefler.', L.x + 34, L.y + 548, { size: 11.6, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ: HARQ döngüsü
  const R = { x: 1086, y: 170, w: 462, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '5G NR HARQ DÖNGÜSÜ', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // döngü diyagramı
  const cx = R.x + R.w / 2, cy = R.y + 190, rr = 104;
  D.circle(ctx, cx, cy, rr, { stroke: 'rgba(255,255,255,0.14)', lw: 1.6, dash: [6, 6] });
  const boxes = [
    { ang: -Math.PI / 2, t1: 'TX + LDPC', t2: 'RV = 0, 1, 2, 3', c: a },
    { ang: Math.PI * 0.1, t1: 'KANAL', t2: 'gürültü + sönümleme', c: RO },
    { ang: Math.PI * 0.75, t1: 'RX TAMPON', t2: 'yumuşak LLR birleştir', c: b },
    { ang: Math.PI * 1.32, t1: 'CRC → ACK / NACK', t2: 'NACK: RV++', c: AM },
  ];
  boxes.forEach((bx) => {
    const x = cx + Math.cos(bx.ang) * rr, y = cy + Math.sin(bx.ang) * rr;
    D.circle(ctx, x, y, 42, { fill: 'rgba(8,15,27,0.96)', stroke: withAlpha(bx.c, 0.7), lw: 1.8 });
    text(ctx, bx.t1, x, y - 4, { size: 10.2, family: 'mono', weight: 600, color: bx.c, align: 'center' });
    text(ctx, bx.t2, x, y + 12, { size: 8.2, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
  });
  // döngü paketleri
  flowDots(ctx, (s) => [cx + Math.cos(-Math.PI / 2 + s * TAU) * rr, cy + Math.sin(-Math.PI / 2 + s * TAU) * rr], t, { count: 5, speed: 0.12, color: AM, r: 3 });
  // süreç ızgarası
  text(ctx, 'N PARALEL HARQ SÜRECİ (16’YA KADAR)', R.x + 24, R.y + 344, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.05 });
  for (let k = 0; k < 16; k++) {
    const x = R.x + 28 + (k % 4) * 102, y = R.y + 358 + Math.floor(k / 4) * 38;
    const stage = Math.floor((t * 0.9 + k * 0.37) % 4);
    const c = [a, RO, b, AM][stage];
    D.roundRect(ctx, x, y, 92, 28, 7); ctx.fillStyle = withAlpha(c, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.5); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, `HARQ ${k}`, x + 10, y + 18, { size: 9.4, family: 'mono', weight: 600, color: c });
    text(ctx, ['TX', 'ch', 'RX', 'ACK'][stage], x + 82, y + 18, { size: 8.6, family: 'mono', color: 'rgba(222,234,248,0.72)', align: 'right' });
  }
  D.roundRect(ctx, R.x + 24, R.y + 514, R.w - 48, 40, 10); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Hedef: ilk BLER ≈ %10 → tekrarlarla 10⁻⁵ altı', R.x + 40, R.y + 539, { size: 11.4, family: 'mono', weight: 600, color: a });
}

// ---------- Sahne 2: Serpiştirme ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Serpiştirme: Patlamayı Dağıtmak', 'Satır yaz, sütun oku: art arda 4 bit hatası, çıkışta 6’şar konum arayla dağılır ve FEC’in işi kolaylaşır.');
  const rows = 4, cols = 6, N = rows * cols;
  const data = Array.from({ length: N }, (_, i) => (Math.sin(i * 2.3 + 1) > 0 ? 1 : 0));
  // satır-satır matrise yaz, sütun-sütun oku
  const M = Array.from({ length: rows }, (_, r) => data.slice(r * cols, (r + 1) * cols));
  const burstStart = 7, burstLen = 4;
  const errIn = new Set(); for (let k = 0; k < burstLen; k++) errIn.add(burstStart + k);
  // hatasız serpiştirilmiş çıktı
  const out = [];
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) out.push({ v: M[r][c], r, c });
  const errOutIdx = new Set(); out.forEach((o, idx) => { if (errIn.has(o.r * cols + o.c)) errOutIdx.add(idx); });

  const L = { x: 52, y: 170, w: 980, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'BLOK SERPİŞTİRİCİ — 4 × 6 MATRİS', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  text(ctx, 'verici: satır satır yaz → sütun sütun oku · alıcı aynı işlemin tersini yapar', L.x + L.w - 24, L.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  // giriş dizisi (patlama)
  const cell = 32, gap = 5, sx = L.x + 40;
  text(ctx, 'GİRİŞ — kanalda 4 ardışık bit bozulur', sx, L.y + 72, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  for (let i = 0; i < N; i++) {
    const x = sx + i * (cell + gap), y = L.y + 86;
    bitCell(ctx, x, y, cell, cell, data[i], { color: a, error: errIn.has(i), size: 14, r: 7, glow: errIn.has(i) ? 12 : 3 });
    if (i % cols === 0) text(ctx, `satır ${Math.floor(i / cols) + 1}`, x, y - 8, { size: 9, family: 'mono', color: 'rgba(214,228,246,0.42)' });
  }
  // matris
  const mx = L.x + 60, my = L.y + 180, mcell = 50, mgap = 9;
  text(ctx, 'MATRİS (satır yazımı)', mx, my - 14, { size: 11, family: 'mono', weight: 600, color: b });
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = mx + c * (mcell + mgap), y = my + r * (mcell + mgap);
    const err = errIn.has(r * cols + c);
    bitCell(ctx, x, y, mcell, mcell, M[r][c], { color: err ? RO : b, error: err, size: 20, r: 11, glow: err ? 12 : 3 });
    if (r === 0) text(ctx, `s${c + 1}`, x + mcell / 2, y - 10, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.45)', align: 'center' });
  }
  // ok
  D.arrow(ctx, mx + cols * (mcell + mgap) + 10, my + 110, mx + cols * (mcell + mgap) + 60, my + 110, { color: AM, lw: 2.4, head: 10 });
  text(ctx, 'sütun oku', mx + cols * (mcell + mgap) + 36, my + 100, { size: 9.6, family: 'mono', color: AM, align: 'center' });
  // çıkış dizisi (dağılmış)
  const ox = mx + cols * (mcell + mgap) + 84;
  text(ctx, 'SERİŞTİRİLMİŞ ÇIKIŞ — 4 hata 6’şar arayla (konum 1, 7, 13, 19)', ox, my - 14, { size: 11, family: 'mono', weight: 600, color: AM });
  for (let i = 0; i < N; i++) {
    const row = Math.floor(i / 10), col = i % 10;
    const x = ox + col * (25 + 4), y = my + 8 + row * 48;
    if (i >= N) break;
    const o = out[i];
    bitCell(ctx, x, y, 25, 30, o.v, { color: errOutIdx.has(i) ? RO : AM, error: errOutIdx.has(i), size: 12, r: 6, glow: errOutIdx.has(i) ? 10 : 0 });
    text(ctx, String(i + 1), x + 12, y + 44, { size: 7.8, family: 'mono', color: 'rgba(214,228,246,0.4)', align: 'center' });
  }
  // alt özet
  D.roundRect(ctx, L.x + 30, L.y + 468, L.w - 60, 88, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Okuma sırası sihri: patlama satırda bitişikti; sütun okumada farklı satırlara (bağımsız kod bloklarına) dağıldı.', L.x + 48, L.y + 496, { size: 12.4, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'Bedeli: blok dolmadan çıkış başlamaz → serpiştirici derinliği kadar gecikme. Turbo’da rastgele/QPP, 5G NR’de Qm’e göre bit serpiştirme ve kanal serpiştirme.', L.x + 48, L.y + 520, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ: etkiler
  const R = { x: 1056, y: 170, w: 492, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SERPİŞTİRME HANGİ SORUNU ÇÖZER?', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: PK, ls: 1.15 });
  const items = [
    ['Patlama hataları', 'Çizik, sönümleme, tıklama: art arda bitler → dağıtılır.', a],
    ['Turbo’nun serbest mesafesi', 'İki RSC’nin zayıf kelimeleri çakışmasın diye karıştırır.', b],
    ['Hücreler arası girişim', '5G NR’de Qm’e göre bit serpiştirme bit güvenilirliğini dengeler.', CY],
    ['Ne eklemez?', 'Artıklık eklemez; hata desenini yeniden düzenler.', PK],
  ];
  items.forEach(([k, d, c], i) => {
    const y = R.y + 62 + i * 88;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 74, 12); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, R.x + 40, y + 26, { size: 12.6, family: 'display', weight: 600, color: c });
    text(ctx, d, R.x + 40, y + 49, { size: 11, family: 'body', color: 'rgba(216,229,245,0.72)', maxWidth: R.w - 84 });
  });
  D.roundRect(ctx, R.x + 24, R.y + 438, R.w - 48, 108, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'TASARIM DENKLEMİ', R.x + 40, R.y + 462, { size: 10, family: 'mono', weight: 600, color: AM, ls: 1.05 });
  text(ctx, 'serpiştirme derinliği D ≥ patlama uzunluğu / t', R.x + 40, R.y + 492, { size: 13, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'D büyürse gecikme ve bellek artar; ders kitabı ödünleşimi.', R.x + 40, R.y + 518, { size: 11, family: 'body', color: 'rgba(214,228,246,0.64)' });
  flowDots(ctx, (s) => [R.x + 30 + s * (R.w - 60), R.y + 560], t, { count: 4, speed: 0.15, color: PK, r: 2.2, alpha: 0.5 });
}

// ---------- Sahne 3: Rate Matching ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Rate Matching: Delme, Kısaltma, Tekrar', 'Ana kod bloğundan tam E bit seçilir: delme atar, kısaltma bilinen sıfırları göndermez, tekrar çoğaltır. Dört RV aynı tamponun farklı başıdır.');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8';
  const N = 32, Ebits = 20;
  const buf = Array.from({ length: N }, (_, i) => (Math.sin(i * 1.7 + 0.4) > 0 ? 1 : 0));
  const rvs = [{ id: 'RV0', start: 0, c: CY }, { id: 'RV1', start: 8, c: AM }, { id: 'RV2', start: 16, c: VI }, { id: 'RV3', start: 24, c: '#f472b6' }];
  const L = { x: 52, y: 170, w: 900, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'DAİRESEL TAMPON (ANA KOD BLOĞU N = 32) — E = 20 BİT OKUNUR', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.15 });
  // halka
  const cx = L.x + 280, cy = L.y + 316, rr = 178;
  D.circle(ctx, cx, cy, rr, { stroke: 'rgba(255,255,255,0.12)', lw: 1.6 });
  D.circle(ctx, cx, cy, rr - 48, { stroke: 'rgba(255,255,255,0.06)', lw: 1 });
  const ang = (i) => -Math.PI / 2 + (i / N) * TAU;
  for (let i = 0; i < N; i++) {
    const aa = ang(i);
    const x = cx + Math.cos(aa) * rr, y = cy + Math.sin(aa) * rr;
    const isPunct = i < 2; // ilk 2 sütun delinir (5G: 2Z)
    const isShort = i === 30 || i === 31;
    const col = isPunct ? RO : isShort ? VI : b;
    D.circle(ctx, x, y, 17, { fill: withAlpha(col, isPunct ? 0.2 : 0.14), stroke: withAlpha(col, isPunct ? 0.7 : 0.5), lw: 1.4 });
    text(ctx, isShort ? '0' : String(buf[i]), x, y + 1, { size: 12, family: 'mono', weight: 700, color: isPunct ? withAlpha(RO, 0.8) : '#f4f9fe', align: 'center', baseline: 'middle' });
    if (isPunct) { D.line(ctx, x - 8, y - 8, x + 8, y + 8, { color: RO, lw: 1.8 }); }
  }
  // RV başlangıçları
  rvs.forEach((rv) => {
    const aa = ang(rv.start);
    const x1 = cx + Math.cos(aa) * (rr - 32), y1 = cy + Math.sin(aa) * (rr - 32);
    const x2 = cx + Math.cos(aa) * (rr + 34), y2 = cy + Math.sin(aa) * (rr + 34);
    D.arrow(ctx, x1, y1, x2, y2, { color: rv.c, lw: 2.4, head: 9 });
    text(ctx, rv.id, cx + Math.cos(aa) * (rr + 56), cy + Math.sin(aa) * (rr + 56), { size: 11.4, family: 'mono', weight: 700, color: rv.c, align: 'center' });
  });
  // okuma imleci (RV1 döngüsü)
  const rvNow = Math.floor((t * 0.28) % 4);
  const rv = rvs[rvNow];
  const readPos = mod(rv.start + t * 9, N);
  const ia = ang(readPos);
  D.line(ctx, cx, cy, cx + Math.cos(ia) * (rr - 24), cy + Math.sin(ia) * (rr - 24), { color: withAlpha(rv.c, 0.7), lw: 2.4 });
  D.glowDot(ctx, cx + Math.cos(ia) * rr, cy + Math.sin(ia) * rr, 7, '#fff', 16, 1);
  D.circle(ctx, cx, cy, 52, { fill: 'rgba(8,15,27,0.95)', stroke: withAlpha(rv.c, 0.6), lw: 1.8 });
  text(ctx, rv.id, cx, cy - 2, { size: 22, family: 'display', weight: 600, color: rv.c, align: 'center' });
  text(ctx, `başlangıç ${rv.start}`, cx, cy + 20, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.64)', align: 'center' });
  // çıkış şeridi
  const outBits = [];
  for (let k = 0; k < Ebits; k++) outBits.push(buf[(rv.start + k) % N]);
  const oy = L.y + 492;
  text(ctx, `ÇIKIŞ f₀…f${Ebits - 1} (tampondan ${rv.id} ile ${Ebits} bit; delinen/kısaltılan atlanır)`, L.x + 40, oy - 10, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, L.x + 40, oy + 2, outBits, { cell: 34, gap: 7, color: rv.c, size: 15, r: 8, glow: 6 });
  // Sağ: üç işlem
  const R = { x: 976, y: 170, w: 572, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ÜÇ TEMEL ARAÇ VE 5G NR KARARLARI', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.15 });
  const ops = [
    ['DELME (puncturing)', 'Kod bitlerinin bir kısmı hiç gönderilmez. 5G NR LDPC’de ilk 2Z sistemli sütun daima delinir: N = 68Z → 66Z (BG1), 52Z → 50Z (BG2).', RO],
    ['KISALTMA (shortening)', 'Bilinen sıfır bilgi bitleri kodlanır ama gönderilmez; alıcı onları bilinen kabul eder. Kod oranı yükselir, güvenilirlik düşer.', VI],
    ['TEKRAR (repetition)', 'Kod bitleri birden çok kez gönderilir; alıcı yumuşak değerleri toplar. PBCH’de 512’lik ana koddan E = 864 bit tekrarla çıkar.', a],
  ];
  ops.forEach(([k, d, c], i) => {
    const y = R.y + 62 + i * 110;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 96, 13); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, R.x + 40, y + 26, { size: 12.8, family: 'display', weight: 600, color: c });
    D.paragraph(ctx, d, R.x + 40, y + 46, R.w - 80, { size: 11.2, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.4, maxLines: 3 });
  });
  // RV kartı
  D.roundRect(ctx, R.x + 24, R.y + 396, R.w - 48, 150, 14); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'DÖRT ARTIKLIK SÜRÜMÜ (RV0–RV3)', R.x + 40, R.y + 420, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.05 });
  rvs.forEach((rvx, i) => {
    const x = R.x + 42 + i * 126, y = R.y + 436;
    const on = i === rvNow;
    D.roundRect(ctx, x, y, 112, 44, 9); ctx.fillStyle = withAlpha(rvx.c, on ? 0.22 : 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(rvx.c, on ? 0.8 : 0.3); ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
    text(ctx, rvx.id, x + 12, y + 22, { size: 11.6, family: 'mono', weight: 700, color: rvx.c });
    text(ctx, `s=${rvx.start}`, x + 100, y + 22, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'right' });
  });
  D.paragraph(ctx, 'HARQ IR’de artıklık sürümü değiştikçe tamponun farklı başlangıcından okunur; böylece her tekrar yeni parite bitleri getirir. LTE turbo’da 8 RV ve alt-blok serpiştiricileri vardır; 5G NR LDPC’de dört RV yeterlidir.', R.x + 40, R.y + 494, R.w - 80, { size: 11.2, family: 'body', weight: 500, color: 'rgba(216,229,245,0.7)', lh: 1.42, maxLines: 3 });
}

// ---------- Sahne 4: Gerçek Zincir ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Gerçek Zincir: Kod + HARQ + 5G', 'Taşıma bloğu → parça → LDPC → rate matching → serpiştirme → QAM → kanal → demod → LDPC → CRC. Geri bildirim yeni RV getirir.');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7', PK = '#f472b6';
  const L = { x: 52, y: 170, w: 1496, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '5G NR VERİ ZİNCİRİ — UÇTAN UCA', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  text(ctx, 'TX üst sıra · kanal sağ üst · RX orta sıra · HARQ geri döngüsü', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  const tx = [
    ['TB', 'taşıma bloğu', 'CRC-24A eklenir', a],
    ['SEG', 'kod bloğu parçalama', 'K_cb ≤ 8448 / 3840', b],
    ['LDPC', 'BG1 / BG2', 'K = 22Z veya 10Z', MINT],
    ['RM', 'rate matching', 'döngüsel tampon · RV', AM],
    ['INT', 'bit serpiştirme', 'Qm mertebesine göre', PK],
    ['MOD', 'QAM eşleme', 'QPSK…256QAM', CY],
  ];
  const rx = [
    ['DEMOD', 'yumuşak LLR', 'log-MAP demapper', CY],
    ['DEINT', 'ters serpiştirme', 'LLR geri yayılır', PK],
    ['LDPC', 'BP / min-sum', 'yinelemeli çözüm', MINT],
    ['CRC', 'hata denetimi', 'ACK / NACK', a],
  ];
  const bw = 150, gap = 20, bh = 92;
  const txY = L.y + 54, txX0 = L.x + 40;
  tx.forEach(([k, t1, t2, c], i) => {
    const x = txX0 + i * (bw + gap);
    const on = Math.floor((t * 0.7) % 8) === i;
    D.roundRect(ctx, x, txY, bw, bh, 12); ctx.fillStyle = withAlpha(c, on ? 0.2 : 0.08); ctx.fill();
    ctx.strokeStyle = withAlpha(c, on ? 0.85 : 0.35); ctx.lineWidth = on ? 1.8 : 1.2; ctx.stroke();
    text(ctx, k, x + bw / 2, txY + 31, { size: 17, family: 'display', weight: 600, color: c, align: 'center' });
    text(ctx, t1, x + bw / 2, txY + 54, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.84)', align: 'center' });
    text(ctx, t2, x + bw / 2, txY + 72, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.56)', align: 'center' });
    if (i < tx.length - 1) D.arrow(ctx, x + bw + 2, txY + 46, x + bw + gap - 2, txY + 46, { color: withAlpha(c, 0.55), lw: 1.6, head: 6 });
  });
  // kanal kutusu sağ üst
  const chX = 1172, chY = txY, chW = 284, chH = bh;
  D.arrow(ctx, txX0 + 6 * 170 - 18, txY + 46, chX - 4, txY + 46, { color: CY, lw: 1.8, head: 7 });
  D.roundRect(ctx, chX, chY, chW, chH, 14); ctx.fillStyle = 'rgba(8,15,27,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(RO, 0.45); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'KABLOSUZ KANAL', chX + chW / 2, chY + 24, { size: 10.6, family: 'mono', weight: 600, color: RO, align: 'center' });
  D.plot(ctx, (uu) => Math.sin(TAU * 5 * uu + t * 2.2) * Math.sin(uu * Math.PI), { x: chX + 30, y: chY + 58, w: chW - 60, amp: -19, color: RO, lw: 2, glow: 8, samples: 90 });
  // RX zinciri
  const rxY = L.y + 184, rxX0 = L.x + L.w - 40 - (4 * (bw + gap) - gap);
  rx.forEach(([k, t1, t2, c], i) => {
    const x = rxX0 + i * (bw + gap);
    const on = Math.floor((t * 0.7) % 8) === 4 + i;
    D.roundRect(ctx, x, rxY, bw, bh, 12); ctx.fillStyle = withAlpha(c, on ? 0.2 : 0.08); ctx.fill();
    ctx.strokeStyle = withAlpha(c, on ? 0.85 : 0.35); ctx.lineWidth = on ? 1.8 : 1.2; ctx.stroke();
    text(ctx, k, x + bw / 2, rxY + 31, { size: 17, family: 'display', weight: 600, color: c, align: 'center' });
    text(ctx, t1, x + bw / 2, rxY + 54, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.84)', align: 'center' });
    text(ctx, t2, x + bw / 2, rxY + 72, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.56)', align: 'center' });
    if (i < rx.length - 1) D.arrow(ctx, x + bw + 2, rxY + 46, x + bw + gap - 2, rxY + 46, { color: withAlpha(c, 0.55), lw: 1.6, head: 6 });
  });
  // kanaldan demod'a eğri ok
  ctx.save(); ctx.strokeStyle = withAlpha(CY, 0.6); ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(chX + 40, chY + chH); ctx.bezierCurveTo(chX + 20, rxY - 16, rxX0 + bw + 20, rxY - 24, rxX0 + bw / 2, rxY - 2); ctx.stroke(); ctx.restore();
  D.arrow(ctx, rxX0 + bw / 2 - 6, rxY - 20, rxX0 + bw / 2, rxY - 2, { color: CY, lw: 2, head: 8 });
  text(ctx, 'yumuşak semboller', chX - 120, rxY - 14, { size: 10, family: 'mono', color: withAlpha(CY, 0.8) });
  // HARQ geri besleme: CRC → RM
  const hy = L.y + 326, crcCx = rxX0 + 3 * (bw + gap) + bw / 2, rmCx = txX0 + 3 * (bw + gap) + bw / 2;
  ctx.save(); ctx.strokeStyle = withAlpha(AM, 0.75); ctx.lineWidth = 2.4; ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.moveTo(crcCx, rxY + bh); ctx.lineTo(crcCx, hy - 14); ctx.quadraticCurveTo(crcCx, hy, crcCx - 14, hy); ctx.lineTo(rmCx + 14, hy); ctx.quadraticCurveTo(rmCx, hy, rmCx, hy - 14); ctx.lineTo(rmCx, txY + bh + 2); ctx.stroke(); ctx.restore();
  D.arrow(ctx, rmCx, hy - 20, rmCx, txY + bh + 2, { color: AM, lw: 2.4, head: 9 });
  // akan paketler
  flowDots(ctx, (s) => [txX0 + s * (6 * 170 - 40), txY - 14], t, { count: 7, speed: 0.13, color: AM, color2: a, r: 2.6 });
  flowDots(ctx, (s) => [rxX0 + s * (4 * 170 - 40), rxY + bh + 14], t, { count: 5, speed: 0.15, color: MINT, color2: b, r: 2.4, offset: 0.4 });
  // HARQ açıklama kutusu
  D.roundRect(ctx, 760, hy + 12, 540, 54, 12); ctx.fillStyle = 'rgba(8,15,27,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.45); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'NACK → HARQ: RV değişir, aynı veri CBG bazında yeniden istenir', 778, hy + 34, { size: 12, family: 'mono', weight: 600, color: AM });
  text(ctx, 'Yumuşak LLR tamponu birleştirir · ilk BLER ≈ %10 → tekrarla 10⁻⁵', 778, hy + 54, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.66)' });
  // alt not kartları
  const notes = [
    ['CBG bazlı yeniden gönderim', 'Yalnızca bozuk kod bloğu grubu istenir; tüm TB değil.', PK],
    ['Kod bloğu parçalama', 'TB > K_cb ise 24 bitlik CB-CRC ile parçalanır.', b],
    ['Dört RV + dairesel tampon', 'Her tekrar yeni parite biti; etkin oran düşer.', AM],
  ];
  notes.forEach(([k, d, c], i) => {
    const x = L.x + 40 + i * 490, y = L.y + 420;
    D.roundRect(ctx, x, y, 470, 72, 12); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 16, y + 26, { size: 12.2, family: 'mono', weight: 600, color: c });
    text(ctx, d, x + 16, y + 50, { size: 11, family: 'body', color: 'rgba(214,228,246,0.7)' });
  });
  text(ctx, 'Bu zincir, aynı altı yapı taşıyla (kod · serpiştirme · oran uydurma · HARQ · modülasyon · eşleme) her yeni nesil kablosuz standardın omurgasıdır.', L.x + 40, L.y + 530, { size: 12, family: 'body', color: 'rgba(214,228,246,0.68)' });

}

export function renderCh09(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
