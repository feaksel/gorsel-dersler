// Bölüm 09 — Bellek ve Arayüzler (4 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, polyline, pulsesAlong, clockWave, bitWave, busWave, shadeWindow, vLine, cursorLine, rowLabel, meter, led, chip, statCard, pill, stagePhoto } = K;

// ---------------------------------------------------------------------------
// s1 — Bellek Hiyerarşisi ve BRAM
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Bellek Hiyerarşisi ve BRAM', 'Yazmaçtan DDR’a hız ve kapasite ters orantılıdır; blok RAM, kumaşın içindeki gerçek bellektir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);

  // Sol: hiyerarşi
  const P = { x: 60, y: 200, w: 900, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'BELLEK HİYERARŞİSİ — HIZ ↔ KAPASİTE', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const lv = [
    { n: 'Yazmaçlar (FF)', lat: '0 çevrim', cap: 'onlarca bit', frac: 0.14, col: C.pink, hv: 'en hızlı' },
    { n: 'Dağınık RAM (LUTRAM)', lat: '1 çevrim', cap: 'birkaç Kb', frac: 0.34, col: C.amber, hv: 'küçük tampon' },
    { n: 'Blok RAM (BRAM)', lat: '1–2 çevrim', cap: '1,8 Mb (50 blok)', frac: 0.62, col: a, hv: 'kumaşın belleği' },
    { n: 'DDR / Flash', lat: '100+ çevrim', cap: 'Gb mertebesi', frac: 0.92, col: b, hv: 'kapasite' },
  ];
  lv.forEach((l, i) => {
    const yy = P.y + 64 + i * 78;
    const on = i === 2;
    const bw = (P.w - 70) * l.frac;
    D.roundRect(ctx, P.x + 30, yy, P.w - 60, 62, 12); ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(a, 0.65) : 'rgba(255,255,255,0.075)'; ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    // kapasite çubuğu
    D.roundRect(ctx, P.x + 30, yy, bw, 62, 12); ctx.fillStyle = withAlpha(l.col, on ? 0.26 : 0.12 + 0.04 * Math.sin(clock * 2 + i)); ctx.fill();
    D.roundRect(ctx, P.x + 30, yy, 5, 62, 2.5); ctx.fillStyle = l.col; ctx.fill();
    T(ctx, l.n, P.x + 50, yy + 26, { size: 15.5, family: 'display', weight: 600, color: '#f5f9fe' });
    T(ctx, l.hv, P.x + 50, yy + 46, { size: 10.8, family: 'mono', weight: 600, color: l.col });
    T(ctx, l.lat, P.x + P.w - 44, yy + 24, { size: 12.5, family: 'mono', weight: 600, color: l.col, align: 'right' });
    T(ctx, l.cap, P.x + P.w - 44, yy + 44, { size: 11, family: 'mono', color: C.dim, align: 'right' });
  });
  // erişim isteği yukarı/aşağı hareket eden nokta
  const lvIdx = Math.floor(mod(clock * 0.45, 1) * 4);
  const ry = P.y + 64 + lvIdx * 78 + 31;
  D.glowDot(ctx, P.x + 30, ry, 5.5, '#ffffff', 14, 0.9);
  T(ctx, `erişim: ${lv[lvIdx].n}`, P.x + 30, P.y + P.h - 12, { size: 11.5, family: 'mono', weight: 600, color: lv[lvIdx].col });
  T(ctx, 'hit → üst katman', P.x + P.w - 30, P.y + P.h - 12, { size: 10.5, family: 'mono', color: C.faint, align: 'right' });

  // Sağ: BRAM + fotoğraf
  const R = { x: 984, y: 200, w: 556, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'BLOK RAM — ÇİFT KAPILI, SENKRON, YAPILANDIRILABİLİR', R.x + 22, R.y + 28, { size: 11, family: 'mono', weight: 600, color: b, ls: 0.95 });
  stagePhoto(E, 'img/history/altera-fpga.webp', R.x + 22, R.y + 46, 214, 156, { badge: 'ALTERA ACEX', caption: 'EP1K50 · Crazyblocks · CC0', alpha: k1, alignY: 0.5 });
  T(ctx, '36 Kb blok', R.x + 256, R.y + 72, { size: 19, family: 'display', weight: 600, color: '#f5f9fe' });
  T(ctx, '36.864 bit', R.x + 256, R.y + 98, { size: 13, family: 'mono', weight: 600, color: a });
  T(ctx, 'Port A: yaz', R.x + 256, R.y + 126, { size: 11.5, family: 'mono', weight: 600, color: C.amber });
  T(ctx, 'Port B: oku', R.x + 256, R.y + 148, { size: 11.5, family: 'mono', weight: 600, color: C.mint });
  T(ctx, 'iki port bağımsız', R.x + 256, R.y + 172, { size: 10.5, family: 'mono', color: C.dim });
  T(ctx, 'Genişlik × derinlik:', R.x + 22, R.y + 226, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
  const cfgs = ['32K×1', '16K×2', '8K×4', '4K×9', '2K×18', '1K×36'];
  const ci = Math.floor(clock * 0.9) % cfgs.length;
  cfgs.forEach((c, i) => {
    const cx = R.x + 22 + (i % 3) * 172, cy = R.y + 238 + Math.floor(i / 3) * 36;
    const on = i === ci;
    D.roundRect(ctx, cx, cy, 160, 28, 7); ctx.fillStyle = on ? withAlpha(a, 0.26) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(a, 0.8) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.1; ctx.stroke();
    T(ctx, c, cx + 80, cy + 15, { size: 11.5, family: 'mono', weight: 600, color: on ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
  });
  // mini okuma diyagramı
  const dy = R.y + 330;
  T(ctx, 'adres → veri: 1 çevrim gecikme (kayıtlı çıkış)', R.x + 22, dy + 14, { size: 11.5, color: C.dim });
  for (let i = 0; i < 12; i++) {
    const on = i === Math.floor(mod(clock * 1.6, 1) * 12);
    D.roundRect(ctx, R.x + 22 + i * 42, dy + 28, 34, 26, 5); ctx.fillStyle = on ? withAlpha(b, 0.3) : 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(b, 0.85) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1; ctx.stroke();
    T(ctx, `D${i}`, R.x + 39 + i * 42, dy + 42, { size: 9.5, family: 'mono', weight: 600, color: on ? '#fff' : C.faint, align: 'center', baseline: 'middle' });
  }
  T(ctx, '50 blok × 36 Kb = 1.800 Kb (XC7A35T)', R.x + 22, R.y + R.h - 16, { size: 12.5, family: 'mono', weight: 600, color: a });
  void k2;

  // Alt kartlar
  const cards = [
    ['YAZMAÇLAR', '0 çevrim · en hızlı', 'Çok küçük; sık kullanılan ara değerler için', C.pink, ep(u, 0.04, 0.16)],
    ['BLOK RAM', '36 Kb · çift kapılı', '1–2 çevrim; 1, 2, 4, 9, 18, 36 bit genişlik; 1.800 Kb toplam', a, ep(u, 0.14, 0.3)],
    ['DDR / FLASH', '100+ çevrim · Gb', 'Kapasite büyük, gecikme yüksek; önbellek ve FIFO gizler', b, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — FIFO: Yuvarlak Tampon
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('FIFO: Yuvarlak Tampon', 'Yazma ve okuma işaretçileri bir halkada döner; sarma biti dolu ile boşu ayırır.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);
  // Adım adım senaryo: 8 yaz → dolu → oku-yaz dengesi → boşalt → boş
  const ops = ['w', 'w', 'w', 'r', 'w', 'w', 'w', 'w', 'r', 'w', 'r', 'r', 'r', 'w', 'w', 'w', 'w', 'r', 'r', 'w', 'r', 'r', 'r', 'r'];
  const stepRaw = clock * 1.05;
  const step = Math.floor(stepRaw) % ops.length;
  const depth = 8;
  let wptr = 0, rptr = 0, cnt = 0, overflow = 0, underflow = 0;
  const mem = new Array(depth).fill(null);
  let wdata = 0;
  const history = [];
  for (let k = 0; k <= step; k++) {
    const op = ops[k];
    const full = cnt === depth, empty = cnt === 0;
    if (op === 'w') { if (!full) { mem[wptr % depth] = `D${wdata++}`; wptr++; cnt++; } else overflow++; }
    else { if (!empty) { rptr++; cnt--; } else underflow++; }
  }
  const full = cnt === depth, empty = cnt === 0, almost = cnt >= 6 && !full;
  const curOp = ops[step];

  // Sol: halka
  const P = { x: 60, y: 200, w: 780, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'YUVARLAK TAMPON — 8 GÖZ, İKİ İŞARETÇİ', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const cx = P.x + 390, cy = P.y + 226, R = 128;
  D.circle(ctx, cx, cy, R + 34, { stroke: 'rgba(255,255,255,0.08)', lw: 1.4 });
  for (let i = 0; i < depth; i++) {
    const ang = -Math.PI / 2 + (i / depth) * TAU;
    const sx = cx + Math.cos(ang) * R, sy = cy + Math.sin(ang) * R;
    const filled = mem[i] !== null && i >= (rptr % depth) && ((i - (rptr % depth) + depth) % depth) < (cnt === depth ? depth : cnt) && cnt > 0;
    // doğrudan doluluk: i, rptr..rptr+cnt-1 (mod depth) arasında mı?
    const inQueue = cnt > 0 && ((i - (rptr % depth) + depth) % depth) < cnt;
    const isW = (wptr % depth) === i, isR = (rptr % depth) === i;
    D.circle(ctx, sx, sy, 36, { fill: inQueue ? withAlpha(a, 0.26) : 'rgba(10,16,30,0.88)', stroke: inQueue ? withAlpha(a, 0.75) : 'rgba(255,255,255,0.14)', lw: inQueue ? 2 : 1.2 });
    T(ctx, inQueue ? mem[i] : `g${i}`, sx, sy - 2, { size: 13.5, family: 'mono', weight: 700, color: inQueue ? '#fff' : C.faint, align: 'center', baseline: 'middle' });
    T(ctx, `#${i}`, sx, sy + 16, { size: 9.5, family: 'mono', color: C.faint, align: 'center', baseline: 'middle' });
    if (isW) { D.circle(ctx, sx, sy, 44 + 2 * Math.sin(clock * 5), { stroke: withAlpha(C.amber, 0.85), lw: 2 }); T(ctx, 'W', sx + 32, sy - 30, { size: 11, family: 'mono', weight: 700, color: C.amber }); }
    if (isR) { D.circle(ctx, sx, sy, 49, { stroke: withAlpha(C.mint, 0.75), lw: 1.8 }); T(ctx, 'R', sx - 32, sy + 30, { size: 11, family: 'mono', weight: 700, color: C.mint }); }
  }
  // merkez okuma
  T(ctx, String(cnt), cx, cy - 8, { size: 46, family: 'display', weight: 600, color: full ? C.amber : '#f5f9fe', align: 'center' });
  T(ctx, '/ 8 dolu', cx, cy + 22, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, `işlem: ${curOp === 'w' ? 'YAZ (wr_en)' : 'OKU (rd_en)'}`, cx, cy + 58, { size: 12.5, family: 'mono', weight: 600, color: curOp === 'w' ? C.amber : C.mint, align: 'center' });
  // bayraklar
  const flags = [['EMPTY', empty, C.mint], ['ALMOST_FULL', almost, C.amber], ['FULL', full, C.red]];
  flags.forEach(([nm, on, col], i) => {
    const fx = P.x + 26 + i * 158, fy = P.y + 334;
    D.roundRect(ctx, fx, fy, 146, 44, 10); ctx.fillStyle = on ? withAlpha(col, 0.24) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(col, 0.85) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.4; ctx.stroke();
    led(ctx, fx + 24, fy + 22, 8, on, col, 1);
    T(ctx, nm, fx + 44, fy + 23, { size: 11, family: 'mono', weight: 700, color: on ? '#fff' : C.dim, baseline: 'middle' });
  });
  T(ctx, `wptr = ${wptr % 16} (${(wptr % 16).toString(2).padStart(4, '0')}₂)   rptr = ${rptr % 16} (${(rptr % 16).toString(2).padStart(4, '0')}₂)   taşma: ${overflow} · boşalma: ${underflow}`, P.x + 26, P.y + P.h - 18, { size: 11.5, family: 'mono', weight: 600, color: C.dim });

  // Sağ: kurallar + dalga
  const R2 = { x: 864, y: 200, w: 676, h: 424 };
  panel(ctx, R2.x, R2.y, R2.w, R2.h);
  T(ctx, 'İŞARETÇİ KURALLARI — n + 1 BİT', R2.x + 22, R2.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  T(ctx, 'empty: wptr == rptr', R2.x + 22, R2.y + 64, { size: 15, family: 'mono', weight: 600, color: C.mint });
  T(ctx, 'full: wptr[3] ≠ rptr[3] ve wptr[2:0] == rptr[2:0]', R2.x + 22, R2.y + 94, { size: 13, family: 'mono', weight: 600, color: C.red });
  T(ctx, 'Gray kodu (CDC için): 3 bit → 000, 001, 011, 010, 110, 111, 101, 100', R2.x + 22, R2.y + 120, { size: 10.8, family: 'mono', color: C.amber });
  // sinyal dalgası (8 çevrim) wr_en/rd_en/full/empty
  const wx = R2.x + 110, wy = R2.y + 170, ww = R2.w - 140, NC = 10;
  const ux = (c) => wx + (c / NC) * ww;
  const wSegs = [], rSegs = [], fSegs = [], eSegs = [];
  let cw = 0, cr = 0, cc = 0;
  for (let c = 0; c < NC; c++) {
    const opc = ops[c % ops.length];
    const fl = cc === depth, em = cc === 0;
    fSegs.push({ from: c, to: c + 1, v: fl ? 1 : 0 });
    eSegs.push({ from: c, to: c + 1, v: em ? 1 : 0 });
    let doW = 0, doR = 0;
    if (opc === 'w' && !fl) { doW = 1; cw++; cc++; }
    if (opc === 'r' && !em) { doR = 1; cr++; cc--; }
    wSegs.push({ from: c, to: c + 1, v: doW });
    rSegs.push({ from: c, to: c + 1, v: doR });
  }
  const rows = [
    ['CLK', 'clk', null, b], ['wr_en', 'bits', wSegs, C.amber], ['rd_en', 'bits', rSegs, C.mint], ['full', 'bits', fSegs, C.red], ['empty', 'bits', eSegs, C.mint],
  ];
  rows.forEach((r, i) => {
    const yy = wy + i * 40;
    rowLabel(ctx, r[0], wx - 14, yy, { color: r[3], size: 11 });
    if (r[1] === 'clk') clockWave(ctx, wx, yy, ww, 16, NC, { phase: 0.15, color: r[3], lw: 2.2, glow: 5 });
    else bitWave(ctx, wx, yy, ww, 14, r[2], NC, { color: r[3], lw: 2.2, glow: 5 });
  });
  const curC = mod(clock * 1.05, ops.length) % NC;
  cursorLine(ctx, ux(curC), wy - 24, wy + 186, { color: '#fff', alpha: 0.55 });
  T(ctx, 'Dolu iken yazma engellenir; boş iken okuma engellenir (taşma/boşalma koruması).', R2.x + 22, R2.y + 390, { size: 11.5, color: C.dim });
  T(ctx, 'Aynı çevrimde okuma + yazma mümkün: doluluk sabit kalır.', R2.x + 22, R2.y + 410, { size: 11.5, color: C.faint });
  void k1; void k2; void history;

  // Alt kartlar
  const cards = [
    ['FIFO', 'ilk giren ilk çıkar', 'Yazma ve okuma hızlarını eşler; veri kaybını önler', a, ep(u, 0.04, 0.16)],
    ['YUVARLAK TAMPON', 'n + 1 bit işaretçi', 'Sarma biti dolu/boş ayrımını tek karşılaştırmayla sağlar', b, ep(u, 0.14, 0.3)],
    ['NEREDEYSE DOLU', 'erken geri basınç', 'Göndericiye dolmadan önce sinyal verilir; akış güvenli kalır', C.amber, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — UART ve SPI
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('UART ve SPI', 'UART asenkron çerçevede bit ortasını örnekler; SPI dört telle, ortak saatle tam çift yönlü çalışır.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);

  // Üst: UART 8N1 çerçevesi (0xA5)
  const P = { x: 60, y: 200, w: 1480, h: 218 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'UART 8N1 — 0xA5 (1010 0101₂) LSB ÖNCE · 10 BİT · 115200 BAUD', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const byte = 0xA5;
  const bits = [0, ...Array.from({ length: 8 }, (_, i) => (byte >> i) & 1), 1]; // start, d0..d7, stop
  const labels = ['START', 'D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'STOP'];
  const x0 = P.x + 104, x1 = P.x + P.w - 30, w = x1 - x0, cell = w / 10;
  const yHi = P.y + 78, yLo = P.y + 142;
  // bit hücreleri
  for (let i = 0; i < 10; i++) {
    const cx0 = x0 + i * cell;
    D.roundRect(ctx, cx0 + 2, P.y + 54, cell - 4, 128, 7); ctx.fillStyle = i === 0 || i === 9 ? 'rgba(255,255,255,0.03)' : withAlpha(a, 0.045); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.075)'; ctx.lineWidth = 1; ctx.stroke();
    T(ctx, labels[i], cx0 + cell / 2, P.y + 70, { size: 10.5, family: 'mono', weight: 600, color: i === 0 ? C.amber : i === 9 ? C.mint : C.dim, align: 'center' });
    T(ctx, String(bits[i]), cx0 + cell / 2, P.y + 170, { size: 12, family: 'mono', weight: 700, color: bits[i] ? a : C.faint, align: 'center' });
  }
  // hat dalgası
  ctx.save(); ctx.strokeStyle = C.amber; ctx.lineWidth = 3; ctx.lineJoin = 'miter'; ctx.shadowColor = C.amber; ctx.shadowBlur = 8;
  ctx.beginPath();
  let prev = 1; // boşta yüksek
  ctx.moveTo(x0, yHi);
  for (let i = 0; i < 10; i++) {
    const yy = bits[i] ? yHi : yLo, xa = x0 + i * cell, xb = xa + cell;
    if (bits[i] !== prev) ctx.lineTo(xa, yy); else ctx.lineTo(xa, yy);
    ctx.lineTo(xb, yy);
    prev = bits[i];
  }
  ctx.lineTo(x1, yHi);
  ctx.stroke(); ctx.restore();
  // 16× örnekleme noktaları (bit ortası)
  for (let i = 0; i < 10; i++) {
    const sx = x0 + (i + 0.5) * cell;
    const sy = bits[i] ? yHi : yLo;
    D.glowDot(ctx, sx, sy, 5, C.mint, 12, 0.95);
    T(ctx, '8', sx, sy - 14, { size: 8.5, family: 'mono', weight: 600, color: C.mint, align: 'center' });
  }
  // zaman imleci
  const cur = mod(clock * 0.34, 1) * 10;
  cursorLine(ctx, x0 + cur * cell, P.y + 46, P.y + 184, { color: '#fff', alpha: 0.5 });
  T(ctx, 'her bit 8,68 µs · çerçeve 86,8 µs · alıcı 16× saatle ortayı örnekler', x1, P.y + 202, { size: 11, family: 'mono', weight: 600, color: C.dim, align: 'right' });
  T(ctx, 'boş = 1', x0 - 12, yHi + 4, { size: 10.5, family: 'mono', weight: 600, color: C.dim, align: 'right' });
  T(ctx, '0', x0 - 12, yLo + 4, { size: 10.5, family: 'mono', weight: 600, color: C.dim, align: 'right' });

  // Alt: SPI mode 0 + bilgi kutusu
  const Q = { x: 60, y: 432, w: 980, h: 192 };
  panel(ctx, Q.x, Q.y, Q.w, Q.h);
  T(ctx, 'SPI MOD 0 (CPOL=0, CPHA=0) — 0xA5 MSB ÖNCE · 8 BİT', Q.x + 22, Q.y + 26, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const sx0 = Q.x + 98, sx1 = Q.x + Q.w - 26, sw = sx1 - sx0, NC = 8;
  const ux = (c) => sx0 + (c / NC) * sw;
  rowLabel(ctx, 'CS_N', sx0 - 12, Q.y + 56, { color: C.amber, size: 10.8 });
  bitWave(ctx, sx0, Q.y + 56, sw, 14, [{ from: 0, to: 8, v: 0 }], NC, { color: C.amber, lw: 2 });
  rowLabel(ctx, 'SCLK', sx0 - 12, Q.y + 92, { color: b, size: 10.8 });
  clockWave(ctx, sx0, Q.y + 92, sw, 18, NC, { phase: 0, color: b, lw: 2.2, glow: 5 });
  rowLabel(ctx, 'MOSI', sx0 - 12, Q.y + 130, { color: a, size: 10.8 });
  const mosi = []; for (let i = 0; i < 8; i++) mosi.push({ from: i, to: i + 1, v: (byte >> (7 - i)) & 1 });
  bitWave(ctx, sx0, Q.y + 130, sw, 18, mosi, NC, { color: a, lw: 2.4, glow: 6 });
  for (let i = 0; i < 8; i++) {
    D.glowDot(ctx, ux(i + 0.5), Q.y + 130 - (((byte >> (7 - i)) & 1) ? 9 : -9), 3.4, C.mint, 10, 0.9);
    T(ctx, String((byte >> (7 - i)) & 1), ux(i + 0.5), Q.y + 158, { size: 10.5, family: 'mono', weight: 700, color: (byte >> (7 - i)) & 1 ? a : C.faint, align: 'center' });
  }
  T(ctx, 'yükselen kenarda örnekle (yeşil nokta), düşen kenarda kaydır', sx1, Q.y + 180, { size: 10.5, family: 'mono', weight: 600, color: C.mint, align: 'right' });

  // Sağ: protokol karşılaştırma
  const R = { x: 1064, y: 432, w: 476, h: 192 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'İKİ PROTOKOLÜN KİMLİĞİ', R.x + 22, R.y + 26, { size: 11, family: 'mono', weight: 600, color: C.mint, ls: 1.1 });
  const rows = [
    ['UART', '2 tel · asenkron · 8N1', 'ortak saat yok; baud ±%2–3 tolerans', C.amber],
    ['SPI', '4 tel · senkron · mod 0–3', 'SCLK 12,5 MHz → 8 bit 640 ns', b],
    ['SEÇİM', 'mesafe/kablo ↔ hız', 'UART uzun kablo ve terminal; SPI kısa, hızlı, tam çift yönlü', C.mint],
  ];
  rows.forEach(([h, v, s, col], i) => {
    const yy = R.y + 42 + i * 48;
    D.roundRect(ctx, R.x + 18, yy, R.w - 36, 42, 9); ctx.fillStyle = withAlpha(col, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.28); ctx.lineWidth = 1; ctx.stroke();
    T(ctx, h, R.x + 30, yy + 17, { size: 11.5, family: 'mono', weight: 700, color: col });
    T(ctx, v, R.x + 96, yy + 17, { size: 11.2, family: 'mono', weight: 600, color: '#f4f8ff' });
    T(ctx, s, R.x + 30, yy + 34, { size: 10, family: 'mono', color: C.dim });
  });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['UART 8N1', '10 bit · 115200 baud', 'Bit 8,68 µs · çerçeve 86,8 µs · 16× örnekleme ortayı bulur', C.amber, ep(u, 0.04, 0.16)],
    ['BAUD BÖLÜCÜSÜ', '50 MHz ÷ 115200 = 434', 'Gerçek baud 115.207 (%0,006 hata); 16× tik bölücüsü 27', a, ep(u, 0.14, 0.3)],
    ['SPI', '4 tel · 4 mod', 'CPOL/CPHA: boş seviye ve örnekleme kenarı; tam çift yönlü', b, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s4 — AXI-Lite ve El Sıkışma
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('AXI-Lite ve El Sıkışma', 'Beş bağımsız kanal, tek kural: VALID ve READY aynı kenarda 1 ise transfer tamamlanır.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);

  // Sol: beş kanal
  const P = { x: 60, y: 200, w: 760, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'AXI-LITE — BEŞ KANAL, ORTAK EL SIKIŞMA', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // master / slave kutuları
  D.roundRect(ctx, P.x + 30, P.y + 120, 132, 196, 15); ctx.fillStyle = D.mix('#0a1222', a, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'MASTER', P.x + 96, P.y + 206, { size: 19, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, 'işlemci / DMA', P.x + 96, P.y + 230, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.roundRect(ctx, P.x + P.w - 162, P.y + 120, 132, 196, 15); ctx.fillStyle = D.mix('#0a1222', b, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'SLAVE', P.x + P.w - 96, P.y + 206, { size: 19, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, 'çevre birimi', P.x + P.w - 96, P.y + 230, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });
  // kanallar
  const chans = [
    { nm: 'AW', dir: 1, y: 0, col: C.amber, txt: 'yazma adresi' },
    { nm: 'W', dir: 1, y: 1, col: C.amber, txt: 'yazma verisi (32 bit)' },
    { nm: 'B', dir: -1, y: 2, col: C.mint, txt: 'yazma cevabı' },
    { nm: 'AR', dir: 1, y: 3, col: b, txt: 'okuma adresi' },
    { nm: 'R', dir: -1, y: 4, col: b, txt: 'okuma verisi (32 bit)' },
  ];
  chans.forEach((c, i) => {
    const yy = P.y + 72 + i * 54;
    const xa = P.x + 204, xb = P.x + P.w - 166;
    const col = c.col;
    D.line(ctx, xa, yy, xb, yy, { color: withAlpha(col, 0.35), lw: 2.4 });
    const dirX1 = c.dir > 0 ? xa : xb, dirX2 = c.dir > 0 ? xb : xa;
    D.arrow(ctx, dirX1, yy, dirX2, yy, { color: withAlpha(col, 0.8), lw: 2.4, head: 9 });
    // paket darbeleri (iki yönlü: VALID + READY)
    const ph = mod(clock * 0.45 + i * 0.17, 1);
    const px = lerp(xa, xb, c.dir > 0 ? ph : 1 - ph);
    D.glowDot(ctx, px, yy, 4.4, col, 12, Math.min(1, ph * 8, (1 - ph) * 8));
    // kanal etiketi
    D.roundRect(ctx, xa - 34, yy - 14, 34, 28, 7); ctx.fillStyle = withAlpha(col, 0.2); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.55); ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, c.nm, xa - 17, yy + 1, { size: 11, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    T(ctx, c.txt, (xa + xb) / 2, yy - 12, { size: 10.5, family: 'mono', weight: 500, color: withAlpha(col, 0.75), align: 'center' });
  });
  // alt not
  T(ctx, 'her kanalda: gönderici VALID + veri/adres, alıcı READY sürer', P.x + 22, P.y + 352, { size: 12.5, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'okuma ve yazma kanalları bağımsız → eşzamanlı işlem mümkün', P.x + 22, P.y + 376, { size: 11.5, color: C.faint });
  // mini durum
  const acts = [['AW', 'adres'], ['W', 'veri'], ['B', 'cevap'], ['AR', 'adres'], ['R', 'veri']];
  const act = Math.floor(clock * 0.7) % 5;
  acts.forEach(([nm, d], i) => {
    const on = i === act;
    D.roundRect(ctx, P.x + 22 + i * 144, P.y + 392, 134, 22, 6); ctx.fillStyle = on ? withAlpha(C.amber, 0.24) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(C.amber, 0.7) : 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
    T(ctx, `${nm} ${d}`, P.x + 89 + i * 144, P.y + 403, { size: 9.8, family: 'mono', weight: 600, color: on ? '#fff' : C.faint, align: 'center', baseline: 'middle' });
  });
  void k1;

  // Sağ: AW kanalı dalga formu
  const R = { x: 844, y: 200, w: 696, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'YAZMA ADRESİ (AW) — VALID / READY EL SIKIŞMASI', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const x0 = R.x + 116, x1 = R.x + R.w - 24, w = x1 - x0, NC = 8;
  const ux = (c) => x0 + (c / NC) * w;
  const rows = { clk: R.y + 64, av: R.y + 104, ar: R.y + 140, ad: R.y + 186 };
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let i = 0; i <= NC; i++) { ctx.beginPath(); ctx.moveTo(ux(i), R.y + 44); ctx.lineTo(ux(i), R.y + 206); ctx.stroke(); }
  ctx.restore();
  rowLabel(ctx, 'clk', x0 - 14, rows.clk, { color: b, size: 11.5 });
  clockWave(ctx, x0, rows.clk, w, 18, NC, { phase: 0.15, color: b, lw: 2.2, glow: 5 });
  rowLabel(ctx, 'AWVALID', x0 - 14, rows.av, { color: a, size: 11.5 });
  bitWave(ctx, x0, rows.av, w, 18, [{ from: 0, to: 1, v: 0 }, { from: 1, to: 4.2, v: 1 }, { from: 4.2, to: NC, v: 0 }], NC, { color: a, lw: 2.4, glow: 6 });
  rowLabel(ctx, 'AWREADY', x0 - 14, rows.ar, { color: C.mint, size: 11.5 });
  bitWave(ctx, x0, rows.ar, w, 18, [{ from: 0, to: 3.15, v: 0 }, { from: 3.15, to: 4.15, v: 1 }, { from: 4.15, to: NC, v: 0 }], NC, { color: C.mint, lw: 2.4, glow: 6 });
  rowLabel(ctx, 'AWADDR', x0 - 14, rows.ad, { color: C.amber, size: 11.5 });
  busWave(ctx, x0, rows.ad, w, 26, [{ from: 1, to: 4.2, label: '0x1000_0010 (sabit)' }], NC, { color: C.amber, size: 10.5 });
  // transfer anı: 4.15 (iki sinyal de 1) → transfer
  const tx = 4.15;
  vLine(ctx, ux(tx), R.y + 44, R.y + 208, { color: C.mint, lw: 2, dash: [5, 4] });
  D.glowDot(ctx, ux(tx), rows.av, 5, C.mint, 12, 1);
  T(ctx, 'TRANSFER', ux(tx) + 8, R.y + 48, { size: 11, family: 'mono', weight: 700, color: C.mint });
  // bekleme bölgesi (READY=0 iken VALID ve adres sabit)
  shadeWindow(ctx, ux(1), ux(3.15), rows.av - 18, rows.ad + 18, C.amber, { alpha: 0.1 });
  T(ctx, 'READY=0 → bekle: VALID ve adres sabit', ux(2.05), rows.av - 24, { size: 10.5, family: 'mono', weight: 600, color: C.amber, align: 'center' });
  // kural kutuları
  D.roundRect(ctx, R.x + 22, R.y + 232, R.w - 44, 70, 12); ctx.fillStyle = withAlpha(C.mint, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(C.mint, 0.4); ctx.lineWidth = 1.3; ctx.stroke();
  T(ctx, 'TEK KURAL', R.x + 38, R.y + 258, { size: 10.5, family: 'mono', weight: 700, color: C.mint, ls: 1.3 });
  T(ctx, 'VALID ∧ READY = 1  →  saat kenarında aktarım tamamlanır', R.x + 38, R.y + 284, { size: 15, family: 'mono', weight: 600, color: '#f5f9fe' });
  const rules = [
    ['VALID = 1, READY = 0', 'Gönderici bekler; adres/veri değişmez', C.amber],
    ['VALID = 0', 'Adres/veri önemsizdir; alıcı READY bekleyebilir', C.dim],
    ['Cevap (B) / veri (R)', 'Tek çevrimlik el sıkışma; OKAY / SLVERR', b],
  ];
  rules.forEach(([h, s, col], i) => {
    const yy = R.y + 316 + i * 28;
    T(ctx, h, R.x + 24, yy + 10, { size: 11, family: 'mono', weight: 700, color: col });
    T(ctx, s, R.x + 232, yy + 10, { size: 11, color: C.dim });
  });
  void k2;

  // Alt kartlar
  const cards = [
    ['AXI-LITE', '5 kanal · bellek eşlemeli', 'AW, W, B, AR, R bağımsız el sıkışır; 32 bit veri', a, ep(u, 0.04, 0.16)],
    ['EL SIKIŞMA', 'VALID ∧ READY', 'İkisi de 1 olana kadar gönderici sinyalleri sabit tutar', C.mint, ep(u, 0.14, 0.3)],
    ['GERİ BASINÇ', 'READY = 0 → bekle', 'Alıcı meşgulken hazır sinyalini düşürür; veri kaybolmaz', C.amber, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh09(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else scene4(E);
}
