// Bölüm 10 — İşlemci Tasarımı: RV32I (5 sahne)
import * as K from './kit.js';
import { createCPU, stepCPU, decode, PROGRAMS } from '../data/rv32i.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, polyline, pulsesAlong, clockWave, bitWave, rowLabel, meter, led, statCard, pill, stagePhoto } = K;

// ---------------------------------------------------------------------------
// s1 — RISC-V: Açık Bir Sözleşme
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('RISC-V: Açık Bir Sözleşme', 'Otuz iki yazmaç, kırk temel komut, altı format: RV32I açık bir komut seti mimarisidir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  const fi = Math.floor(clock * 0.55) % 6;
  // format tanımları: [ad, alanlar[{ad,bit,genişlik,renk}]]
  const fmts = [
    ['R', [['funct7', 7, C.violet], ['rs2', 5, C.amber], ['rs1', 5, b], ['funct3', 3, C.mint], ['rd', 5, a], ['opcode', 7, C.red]], 'add x3, x1, x2'],
    ['I', [['imm[11:0]', 12, C.amber], ['rs1', 5, b], ['funct3', 3, C.mint], ['rd', 5, a], ['opcode', 7, C.red]], 'addi x3, x1, 5 · lw · jalr'],
    ['S', [['imm[11:5]', 7, C.amber], ['rs2', 5, C.violet], ['rs1', 5, b], ['funct3', 3, C.mint], ['imm[4:0]', 5, C.amber], ['opcode', 7, C.red]], 'sw x2, 8(x1)'],
    ['B', [['imm[12|10:5]', 7, C.amber], ['rs2', 5, C.violet], ['rs1', 5, b], ['funct3', 3, C.mint], ['imm[4:1|11]', 5, C.amber], ['opcode', 7, C.red]], 'beq x1, x2, +16'],
    ['U', [['imm[31:12]', 20, C.amber], ['rd', 5, a], ['opcode', 7, C.red]], 'lui x5, 0x12345 · auipc'],
    ['J', [['imm[20|10:1|11|19:12]', 20, C.amber], ['rd', 5, a], ['opcode', 7, C.red]], 'jal x1, +8'],
  ];
  const P = { x: 60, y: 200, w: 1480, h: 244 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'RV32I KOMUT FORMATLARI — 32 BİT SABİT UZUNLUK', P.x + 22, P.y + 26, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const gx = P.x + 122, gw = P.w - 380, rh = 31, gy0 = P.y + 40;
  fmts.forEach(([nm, fields, ex], i) => {
    const yy = gy0 + i * rh;
    const on = i === fi;
    T(ctx, nm, P.x + 66, yy + 18, { size: 16, family: 'display', weight: 700, color: on ? '#fff' : C.dim, align: 'center' });
    let x = gx, total = 0; fields.forEach((f) => { total += f[1]; });
    fields.forEach(([fn, wbits, col], j) => {
      const ww = (wbits / 32) * gw;
      D.roundRect(ctx, x + 1, yy + 2, ww - 2, rh - 5, 5);
      ctx.fillStyle = withAlpha(col, on ? 0.3 : 0.1); ctx.fill();
      ctx.strokeStyle = withAlpha(col, on ? 0.85 : 0.28); ctx.lineWidth = on ? 1.4 : 1; ctx.stroke();
      T(ctx, fn, x + ww / 2, yy + rh / 2 + 1, { size: Math.min(11.5, Math.max(8.5, ww / (fn.length * 0.7))), family: 'mono', weight: 600, color: on ? '#fff' : withAlpha(col, 0.7), align: 'center', baseline: 'middle' });
      x += ww;
    });
    T(ctx, ex, P.x + P.w - 24, yy + 19, { size: 11.5, family: 'mono', weight: on ? 600 : 500, color: on ? C.amber : C.faint, align: 'right' });
  });
  // bit cetveli
  T(ctx, 'bit 31', gx, P.y + P.h - 10, { size: 10, family: 'mono', color: C.faint });
  T(ctx, '0', gx + gw, P.y + P.h - 10, { size: 10, family: 'mono', color: C.faint, align: 'right' });

  // Alt sol: yazmaç dosyası
  const L = { x: 60, y: 456, w: 690, h: 168 };
  panel(ctx, L.x, L.y, L.w, L.h);
  T(ctx, 'YAZMAÇ DOSYASI — x0 … x31 (x0 daima 0)', L.x + 20, L.y + 26, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  for (let i = 0; i < 32; i++) {
    const c = i % 16, r = Math.floor(i / 16);
    const cx = L.x + 22 + c * 41, cy = L.y + 40 + r * 52;
    const hot = (Math.floor(clock * 3) % 32) === i;
    D.roundRect(ctx, cx, cy, 36, 44, 7); ctx.fillStyle = i === 0 ? withAlpha(C.amber, 0.18) : hot ? withAlpha(b, 0.24) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = i === 0 ? withAlpha(C.amber, 0.6) : hot ? withAlpha(b, 0.8) : 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
    T(ctx, `x${i}`, cx + 18, cy + 17, { size: 9.5, family: 'mono', weight: 700, color: i === 0 ? C.amber : '#eef4fd', align: 'center' });
    T(ctx, i === 0 ? '0' : `r${i}`, cx + 18, cy + 34, { size: 9, family: 'mono', color: C.faint, align: 'center' });
  }
  // Alt orta: gerçekler
  const M = { x: 766, y: 456, w: 300, h: 168 };
  panel(ctx, M.x, M.y, M.w, M.h);
  T(ctx, 'RV32I · SAYILARLA', M.x + 20, M.y + 26, { size: 11, family: 'mono', weight: 600, color: C.mint, ls: 1.1 });
  [['32', 'yazmaç (x0 sabit 0)'], ['40', 'temel komut'], ['32 bit', 'sabit komut boyu'], ['6', 'format (R/I/S/B/U/J)']].forEach(([v, l], i) => {
    const yy = M.y + 48 + i * 28;
    T(ctx, v, M.x + 20, yy + 12, { size: 15, family: 'mono', weight: 700, color: a });
    T(ctx, l, M.x + 96, yy + 12, { size: 11, family: 'mono', color: C.dim });
  });
  // Alt sağ: foto
  panel(ctx, 1086, 456, 454, 168, { fill: 'rgba(9,15,29,0.5)' });
  stagePhoto(E, 'img/history/hifive1.webp', 1098, 464, 430, 152, { badge: '2016 · SIFIVE HIFIVE1', caption: 'FE310 RISC-V · Gareth Halfacree · CC BY-SA 2.0', alpha: k2, alignY: 0.45 });
  void k1;

  // Alt kartlar
  const cards = [
    ['AÇIK STANDART', 'lisans ücreti yok', 'Herkes kendi işlemcisini tasarlayabilir; belirtim açık', a, ep(u, 0.04, 0.16)],
    ['SADE TABAN', 'RV32I · 40 komut', 'Çarpma, kayan nokta, sıkıştırma isteğe bağlı eklentilerdir', b, ep(u, 0.14, 0.3)],
    ['SABİT FORMAT', '6 biçim · 32 bit', 'rd ve opcode hep aynı yerde: kod çözme ve okuma erken başlar', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — Tek Döngü: Veri Yolu
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Tek Döngü: Veri Yolu', 'PC’den yazmaç dosyasına bütün adımlar tek saat çevriminde tamamlanır; kontrol birimi yolu yönetir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  const modes = [
    { mn: 'addi x1, x0, 5', hex: '0x00500093', kind: 'R/I ALU', path: ['pc', 'imem', 'rf', 'alu', 'wb'], rw: 1 },
    { mn: 'lw x2, 8(x1)', hex: '0x0080a103', kind: 'LOAD', path: ['pc', 'imem', 'rf', 'alu', 'dmem', 'wb'], rw: 1 },
    { mn: 'sw x2, 8(x1)', hex: '0x0020a423', kind: 'STORE', path: ['pc', 'imem', 'rf', 'alu', 'dmem'], rw: 0 },
    { mn: 'beq x1, x2, +16', hex: '0x00208863', kind: 'BRANCH', path: ['pc', 'imem', 'rf', 'alu', 'pc'], rw: 0 },
  ];
  const mi = Math.floor(clock * 0.5) % modes.length;
  const m = modes[mi];
  const active = new Set(m.path);

  // Sol panel: veri yolu
  const P = { x: 60, y: 200, w: 1118, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'TEK DÖNGÜLÜ RV32I VERİ YOLU — AKTİF YOL VURGULU', P.x + 22, P.y + 26, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const node = (id, x, y, w, h, title, sub, color, alwaysOn = false) => {
    const on = alwaysOn || active.has(id);
    D.roundRect(ctx, x, y, w, h, 12);
    ctx.fillStyle = on ? withAlpha(color, 0.2) : 'rgba(10,16,30,0.82)'; ctx.fill();
    ctx.strokeStyle = withAlpha(on ? color : C.dim, on ? 0.9 : 0.25); ctx.lineWidth = on ? 2 : 1.2; ctx.stroke();
    T(ctx, title, x + w / 2, y + h / 2 - (sub ? 7 : -1), { size: 15, family: 'display', weight: 600, color: on ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
    if (sub) T(ctx, sub, x + w / 2, y + h / 2 + 12, { size: 9.5, family: 'mono', weight: 600, color: on ? color : C.faint, align: 'center', baseline: 'middle' });
  };
  // düğümler
  node('pc', P.x + 36, P.y + 64, 104, 58, 'PC', 'adres', C.amber);
  node('imem', P.x + 188, P.y + 64, 150, 58, 'IMEM', 'komut belleği', C.amber);
  node('rf', P.x + 188, P.y + 168, 150, 62, 'RegFile', 'x0..x31', b);
  node('imm', P.x + 188, P.y + 262, 150, 54, 'ImmGen', 'işaret genişlet', C.violet);
  node('alu', P.x + 470, P.y + 168, 150, 70, 'ALU', 'işlem + bayrak', a);
  node('dmem', P.x + 716, P.y + 168, 156, 70, 'DMEM', 'veri belleği', C.mint);
  node('wb', P.x + 922, P.y + 168, 150, 70, 'WB MUX', 'yazılacak sonuç', C.mint);
  node('ctrl', P.x + 470, P.y + 314, 302, 74, 'Kontrol Birimi', 'opcode · funct3 · funct7', C.red, true);
  // bağlantılar
  const link = (id, pts, col, label = null) => {
    const on = active.has(id);
    polyline(ctx, pts, { color: withAlpha(on ? col : C.dim, on ? 0.85 : 0.22), lw: on ? 3 : 1.8, glow: on ? 6 : 0 });
    if (on) pulsesAlong(ctx, pts, clock, { count: 2, speed: 0.6, size: 4, color: col, tail: 0.05 });
    if (label) T(ctx, label, pts[0][0] + 6, pts[0][1] - 8, { size: 10, family: 'mono', weight: 600, color: on ? col : C.faint });
  };
  link('imem', [[P.x + 140, P.y + 93], [P.x + 188, P.y + 93]], C.amber);
  link('rf', [[P.x + 263, P.y + 122], [P.x + 263, P.y + 168]], C.amber);
  link('imm', [[P.x + 263, P.y + 122], [P.x + 263, P.y + 122], [P.x + 263, P.y + 262]], C.violet);
  link('rf', [[P.x + 338, P.y + 190], [P.x + 404, P.y + 190], [P.x + 404, P.y + 190], [P.x + 470, P.y + 190]], b);
  link('imm', [[P.x + 338, P.y + 290], [P.x + 420, P.y + 290], [P.x + 420, P.y + 220], [P.x + 470, P.y + 220]], C.violet);
  link('alu', [[P.x + 620, P.y + 203], [P.x + 716, P.y + 203]], a);
  link('dmem', [[P.x + 872, P.y + 203], [P.x + 922, P.y + 203]], C.mint);
  link('wb', [[P.x + 997, P.y + 168], [P.x + 997, P.y + 128], [P.x + 150, P.y + 128], [P.x + 150, P.y + 200], [P.x + 188, P.y + 200]], C.mint, 'wb');
  link('pc', [[P.x + 88, P.y + 122], [P.x + 88, P.y + 250], [P.x + 470, P.y + 250], [P.x + 470, P.y + 238], [P.x + 545, P.y + 238]], C.amber);
  link('pc', [[P.x + 545, P.y + 170], [P.x + 360, P.y + 170], [P.x + 360, P.y + 54], [P.x + 88, P.y + 54], [P.x + 88, P.y + 64]], C.amber, 'next PC');
  // dallanma hedefi
  T(ctx, 'dal hedefi: PC + imm', P.x + 408, P.y + 266, { size: 10, family: 'mono', weight: 600, color: active.has('pc') ? C.amber : C.faint });
  // kontrol sinyalleri
  for (let i = 0; i < 4; i++) {
    const cx = P.x + 505 + i * 62;
    D.arrow(ctx, cx, P.y + 314, cx + (i - 1.5) * 26, P.y + 280, { color: withAlpha(C.red, 0.55), lw: 1.8, head: 7 });
  }
  T(ctx, 'kontrol sinyalleri: RegWrite · MemRead · MemWrite · ALUSrc · Branch · WB', P.x + 22, P.y + P.h - 12, { size: 11, family: 'mono', color: C.dim });
  // bayrak
  K.pill(ctx, P.x + P.w - 22, P.y + 26, `AKTİF: ${m.kind}`, C.amber, { align: 'right', solid: true, size: 11 });

  // Sağ panel: aktif komut + foto
  const R = { x: 1200, y: 200, w: 340, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'ŞU AN YÜRÜYEN KOMUT', R.x + 20, R.y + 26, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.05 });
  D.roundRect(ctx, R.x + 18, R.y + 42, R.w - 36, 80, 11); ctx.fillStyle = withAlpha(a, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.45); ctx.lineWidth = 1.3; ctx.stroke();
  T(ctx, m.mn, R.x + 32, R.y + 72, { size: 16, family: 'mono', weight: 700, color: '#fff' });
  T(ctx, m.hex, R.x + 32, R.y + 102, { size: 14, family: 'mono', weight: 600, color: C.amber });
  stagePhoto(E, 'img/history/intel4004.webp', R.x + 22, R.y + 138, R.w - 44, 154, { badge: '1971 · INTEL 4004', caption: 'İlk ticari mikroişlemci · Science Museum · CC BY 4.0', alpha: k2, alignY: 0.5 });
  T(ctx, 'Tek döngü: CPI = 1, fakat T = en uzun yol', R.x + 20, R.y + 322, { size: 11.5, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'lw yolu: IMEM + RF + ALU + DMEM + WB', R.x + 20, R.y + 346, { size: 11, family: 'mono', color: C.faint });
  T(ctx, 'T = t_cq + IMEM + RF + ALU + DMEM + mux + t_su', R.x + 20, R.y + 372, { size: 10.8, family: 'mono', color: a });
  T(ctx, 'Örn. 12,5 ns → 80 MHz', R.x + 20, R.y + 394, { size: 11.5, family: 'mono', weight: 600, color: C.mint });
  void k1;

  // Alt kartlar
  const cards = [
    ['PC + IMEM', 'komut getir', 'PC adresinden 32 bit komut okunur; normalde +4 artar', C.amber, ep(u, 0.04, 0.16)],
    ['KONTROL BİRİMİ', 'opcode → sinyaller', 'RegWrite, MemRead, MemWrite, ALUSrc, Branch, WB seçimleri', C.red, ep(u, 0.14, 0.3)],
    ['TEK DÖNGÜ', 'CPI = 1 · uzun T', 'Her komut 1 çevrim; saat en yavaş komut (lw) yoluna göre', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — Komut Formatları ve Kod Çözme
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Komut Formatları ve Kod Çözme', 'Otuz iki tel opcode, işlev ve yazmaç alanlarına ayrılır; hemen değer yeniden birleştirilip işaret genişletilir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  const examples = [
    { word: 0x0020a423, label: 'sw x2, 8(x1)', fmt: 'S', fields: [['imm[11:5]', 7, '0000000', C.amber], ['rs2', 5, '00010', C.violet], ['rs1', 5, '00001', b], ['funct3', 3, '010', C.mint], ['imm[4:0]', 5, '01000', C.amber], ['opcode', 7, '0100011', C.red]], imm: '+8 = 0x00000008', dec: 'rs1=x1 · rs2=x2 · MemWrite=1 · ALUSrc=1 · funct3=010 (SW)' },
    { word: 0x00500093, label: 'addi x1, x0, 5', fmt: 'I', fields: [['imm[11:0]', 12, '000000000101', C.amber], ['rs1', 5, '00000', b], ['funct3', 3, '000', C.mint], ['rd', 5, '00001', a], ['opcode', 7, '0010011', C.red]], imm: '+5 = 0x00000005', dec: 'rs1=x0 · rd=x1 · RegWrite=1 · ALUSrc=1 · funct3=000 (ADDI)' },
    { word: 0x00208863, label: 'beq x1, x2, +16', fmt: 'B', fields: [['imm[12|10:5]', 7, '0000000', C.amber], ['rs2', 5, '00010', C.violet], ['rs1', 5, '00001', b], ['funct3', 3, '000', C.mint], ['imm[4:1|11]', 5, '10000', C.amber], ['opcode', 7, '1100011', C.red]], imm: '+16 = 0x00000010', dec: 'rs1=x1 · rs2=x2 · Branch=1 · funct3=000 (BEQ)' },
  ];
  const ei = Math.floor(clock * 0.5) % examples.length;
  const ex = examples[ei];
  // Sol: bit alanları
  const P = { x: 60, y: 200, w: 980, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, `KOMUT KELİMESİ — ${ex.label}  (${ex.fmt} formatı)`, P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  T(ctx, `0x${ex.word.toString(16).padStart(8, '0').toUpperCase()}`, P.x + P.w - 24, P.y + 30, { size: 17, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  // bit kutuları 32 bit: 32 sütun × 28.5 px
  const bw = 28.6, bx0 = P.x + 24, by0 = P.y + 78;
  let cx = bx0;
  // önce bit numaraları
  for (let i = 0; i < 32; i++) T(ctx, String(31 - i), bx0 + i * bw + bw / 2, by0 - 10, { size: 9.2, family: 'mono', color: (31 - i) % 4 === 0 ? C.dim : C.faint, align: 'center' });
  ex.fields.forEach(([fn, wbits, bitsTxt, col]) => {
    const ww = wbits * bw;
    D.roundRect(ctx, cx + 1, by0, ww - 3, 44, 6); ctx.fillStyle = withAlpha(col, 0.2); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.75); ctx.lineWidth = 1.4; ctx.stroke();
    for (let k = 0; k < wbits; k++) T(ctx, bitsTxt[k], cx + k * bw + bw / 2, by0 + 23, { size: 14, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    T(ctx, `${fn} · ${wbits} bit`, cx + ww / 2, by0 + 64, { size: 11, family: 'mono', weight: 600, color: col, align: 'center' });
    cx += ww;
  });
  // renk açıklamaları
  const leg = [['opcode', C.red], ['rd', a], ['rs1/rs2', b], ['funct3', C.mint], ['imm / funct7', C.amber]];
  leg.forEach(([l, col], i) => {
    const lx = P.x + 24 + i * 150;
    D.roundRect(ctx, lx, P.y + 160, 11, 11, 2.5); ctx.fillStyle = col; ctx.fill();
    T(ctx, l, lx + 18, P.y + 170, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
  });
  // hemen değer kutusu
  const iy = P.y + 196;
  D.roundRect(ctx, P.x + 22, iy, P.w - 44, 86, 12); ctx.fillStyle = 'rgba(251,191,36,0.07)'; ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.35); ctx.lineWidth = 1.3; ctx.stroke();
  T(ctx, 'HEMEN DEĞER ÜRETİMİ + İŞARET GENİŞLETME', P.x + 40, iy + 26, { size: 10.5, family: 'mono', weight: 600, color: C.amber, ls: 1.1 });
  T(ctx, `imm = ${ex.imm}  →  32 bit işaretli`, P.x + 40, iy + 58, { size: 17, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, ex.fmt === 'S' ? 'S: imm = {imm[11:5], imm[4:0]}' : ex.fmt === 'B' ? 'B: imm = {imm[12], imm[11], imm[10:5], imm[4:1], 0}' : 'I: imm = imm[11:0] işaret genişletilir', P.x + P.w - 44, iy + 56, { size: 11.5, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  // kod çözücü özet
  D.roundRect(ctx, P.x + 22, P.y + 300, P.w - 44, 100, 12); ctx.fillStyle = 'rgba(5,10,20,0.7)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  T(ctx, 'KOD ÇÖZÜCÜ ÇIKIŞI', P.x + 40, P.y + 328, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  T(ctx, ex.dec, P.x + 40, P.y + 360, { size: 13, family: 'mono', weight: 600, color: '#f4f8ff' });
  T(ctx, 'Kontrol sinyalleri, alanların bir LUT ağında opcode/funct3/funct7 çözülmesiyle üretilir.', P.x + 40, P.y + 384, { size: 11, color: C.faint });

  // Sağ: komut seti tablosu
  const R = { x: 1064, y: 200, w: 476, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'OPCODE TABLOSU — SEÇİLİ SATIR VURGULU', R.x + 22, R.y + 28, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const tbl = [
    ['0110111', '0x37', 'LUI', 'U'], ['0010111', '0x17', 'AUIPC', 'U'], ['1101111', '0x6F', 'JAL', 'J'], ['1100111', '0x67', 'JALR', 'I'],
    ['1100011', '0x63', 'BRANCH', 'B'], ['0000011', '0x03', 'LOAD', 'I'], ['0100011', '0x23', 'STORE', 'S'], ['0010011', '0x13', 'OP-IMM', 'I'],
    ['0110011', '0x33', 'OP', 'R'], ['1110011', '0x73', 'SYSTEM', 'I'],
  ];
  const opMap = { S: '0100011', I: '0010011', B: '1100011' };
  const hlOp = ei === 0 ? '0100011' : ei === 1 ? '0010011' : '1100011';
  T(ctx, 'opcode', R.x + 28, R.y + 60, { size: 10, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'hex', R.x + 126, R.y + 60, { size: 10, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'grup', R.x + 190, R.y + 60, { size: 10, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'tip', R.x + 340, R.y + 60, { size: 10, family: 'mono', weight: 600, color: C.dim });
  tbl.forEach(([op, hx, grp, tp], i) => {
    const yy = R.y + 72 + i * 33;
    const on = op === hlOp;
    D.roundRect(ctx, R.x + 18, yy - 3, R.w - 36, 29, 7); ctx.fillStyle = on ? withAlpha(C.red, 0.18) : i % 2 ? 'rgba(255,255,255,0.018)' : 'transparent'; ctx.fill();
    if (on) { ctx.strokeStyle = withAlpha(C.red, 0.6); ctx.lineWidth = 1.2; ctx.stroke(); }
    T(ctx, op, R.x + 28, yy + 15, { size: 11, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : C.dim });
    T(ctx, hx, R.x + 126, yy + 15, { size: 11, family: 'mono', weight: 600, color: on ? C.amber : C.faint });
    T(ctx, grp, R.x + 190, yy + 15, { size: 11, family: 'mono', weight: 600, color: on ? '#fff' : C.dim });
    T(ctx, tp, R.x + 344, yy + 15, { size: 11, family: 'mono', weight: 600, color: on ? a : C.faint });
  });
  void k1; void k2; void opMap;

  // Alt kartlar
  const cards = [
    ['SABİT KONUM', 'rd[11:7] · rs1[19:15] · rs2[24:20]', 'Yazmaç alanları hep aynı yerde: okuma, kod çözmeden başlar', a, ep(u, 0.04, 0.16)],
    ['HEMEN DEĞER', 'işaret genişletme', 'I: 12 bit · S: iki parça · B/J: karıştırılmış ofset bitleri', C.amber, ep(u, 0.14, 0.3)],
    ['OPCODE', '7 bit → 10 grup', 'Opcode + funct3 + funct7 kontrol sinyallerini belirler', C.red, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s4 — Çok Döngülü ve Pipeline'lı
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Çok Döngülü ve Pipeline’lı', 'Tek döngü basit ama yavaş; çok döngü kaynakları paylaşır; pipeline ise aşamaları üst üste bindirir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  // Sol: üç mimari zaman çizelgesi
  const P = { x: 60, y: 200, w: 960, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'AYNI 4 KOMUT — ÜÇ MİMARİNİN ZAMAN ÇİZELGESİ (×10 ns)', P.x + 22, P.y + 26, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const tx0 = P.x + 156, tw = P.w - 200, tEnd = 48; // ns ölçeği
  const ux = (ns) => tx0 + (clamp(ns, 0, tEnd) / tEnd) * tw;
  // zaman ekseni
  for (let ns = 0; ns <= 48; ns += 8) {
    D.line(ctx, ux(ns), P.y + 46, ux(ns), P.y + P.h - 36, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    T(ctx, `${ns} ns`, ux(ns), P.y + P.h - 18, { size: 10, family: 'mono', color: C.faint, align: 'center' });
  }
  const exp = [['addi', C.amber], ['lw', b], ['add', a], ['sw', C.mint]];
  // 1) tek döngü: her komut 12,5 ns
  const lanes = [
    { name: 'TEK DÖNGÜ', sub: 'T = 12,5 ns · CPI = 1', y: P.y + 70, segs: exp.map(([n, c], i) => ({ from: i * 12.5, to: (i + 1) * 12.5, label: n, col: c })) },
    { name: 'ÇOK DÖNGÜ', sub: 'T = 3,0 ns · CPI ≈ 4', y: P.y + 160, segs: (() => { const out = []; let t0 = 0; exp.forEach(([n, c]) => { const parts = n === 'lw' ? 5 : n === 'sw' ? 4 : n === 'add' ? 4 : 4; for (let k = 0; k < parts; k++) { out.push({ from: t0, to: t0 + 3, label: k === 0 ? n : '', col: c }); t0 += 3; } }); return out; })() },
    { name: 'PIPELINE (5)', sub: 'T = 2,9 ns · ideal CPI = 1', y: P.y + 250, segs: (() => { const out = []; exp.forEach(([n, c], i) => { const stages = ['F', 'D', 'E', 'M', 'W']; stages.forEach((st, k) => out.push({ from: (i + k) * 2.9, to: (i + k + 1) * 2.9, label: st, col: c })); }); return out; })() },
  ];
  lanes.forEach((ln) => {
    T(ctx, ln.name, tx0 - 14, ln.y + 24, { size: 13, family: 'display', weight: 600, color: '#f5f9fe', align: 'right' });
    T(ctx, ln.sub, tx0 - 14, ln.y + 42, { size: 9.8, family: 'mono', weight: 600, color: C.dim, align: 'right' });
    ln.segs.forEach((s) => {
      const x1 = ux(s.from), x2 = ux(s.to);
      const ww = Math.max(2, x2 - x1 - 2);
      D.roundRect(ctx, x1 + 1, ln.y + 6, ww, 50, 6); ctx.fillStyle = withAlpha(s.col, 0.24); ctx.fill(); ctx.strokeStyle = withAlpha(s.col, 0.7); ctx.lineWidth = 1.1; ctx.stroke();
      if (ww > 26 && s.label) T(ctx, s.label, x1 + 1 + ww / 2, ln.y + 32, { size: 10.5, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    });
  });
  // akan imleç: 0..48 ns döngüsü
  const now = mod(clock * 9, 1) * 44;
  K.cursorLine(ctx, ux(now), P.y + 44, P.y + P.h - 34, { color: '#fff', alpha: 0.6 });
  T(ctx, `t = ${K.fmt(now, 1)} ns`, ux(now) + 6, P.y + 52, { size: 10.5, family: 'mono', weight: 600, color: '#fff' });
  // bant: pipeline'da 4 komut 2.9×? tamamlanma anları
  D.roundRect(ctx, tx0, P.y + 348, tw, 38, 9); ctx.fillStyle = withAlpha(C.mint, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(C.mint, 0.35); ctx.lineWidth = 1.2; ctx.stroke();
  T(ctx, 'Pipeline: ilk komut 14,5 ns’de biter; sonra her 2,9 ns’de bir komut tamamlanır (4 komut ≈ 23,2 ns).', tx0 + 12, P.y + 372, { size: 11.2, family: 'mono', weight: 600, color: C.mint });

  // Sağ: karşılaştırma
  const R = { x: 1044, y: 200, w: 496, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'KOMUT BAŞINA SÜRE — KARŞILAŞTIRMA', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const rows = [
    ['Tek döngü', '12,5 ns', 'CPI 1 · T 12,5 ns', 12.5 / 12.5, a, 'uzun saat, basit kontrol'],
    ['Çok döngü', '12,0 ns', 'CPI 4 · T 3,0 ns', 12.0 / 12.5, C.amber, 'ALU/bellek paylaşılır'],
    ['Pipeline (ideal)', '2,9 ns', 'CPI 1 · T 2,9 ns', 2.9 / 12.5, C.mint, '4,3× hızlanma'],
    ['Pipeline (+%15 stall)', '3,34 ns', 'CPI 1,15 · T 2,9 ns', 3.34 / 12.5, b, 'gerçekçi tehlike payı'],
  ];
  rows.forEach(([nm, v, s, frac, col, note], i) => {
    const yy = R.y + 54 + i * 84;
    D.roundRect(ctx, R.x + 20, yy, R.w - 40, 74, 11); ctx.fillStyle = withAlpha(col, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.28); ctx.lineWidth = 1.1; ctx.stroke();
    T(ctx, nm, R.x + 34, yy + 24, { size: 13, family: 'display', weight: 600, color: col });
    T(ctx, v, R.x + R.w - 34, yy + 26, { size: 18, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right' });
    T(ctx, s, R.x + 34, yy + 44, { size: 10.2, family: 'mono', color: C.dim });
    T(ctx, note, R.x + R.w - 34, yy + 44, { size: 10.2, family: 'mono', color: C.faint, align: 'right' });
    meter(ctx, R.x + 34, yy + 56, R.w - 68, 7, clamp(frac * 2.5, 0.04, 1), { color: col });
  });
  T(ctx, 'Süre = Komut Sayısı × CPI × T_clk', R.x + 22, R.y + 402, { size: 13.5, family: 'mono', weight: 600, color: a });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['TEK DÖNGÜ', 'basit · uzun kritik yol', 'Her komut 1 çevrim ama saat lw yoluna (12,5 ns) mahkûm', a, ep(u, 0.04, 0.16)],
    ['ÇOK DÖNGÜ', 'kaynak paylaşımı', 'ALU ve bellek birden çok çevrimde kullanılır; FSM gerekir', C.amber, ep(u, 0.14, 0.3)],
    ['PIPELINE', '5 aşama · CPI → 1', 'IF/ID/EX/MEM/WB üst üste biner; forwarding ve stall çözer', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s5 — Kendi İşlemcin: Hello RV32I
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kendi İşlemcin: Hello RV32I', '1..10 toplamı: 55 = 0x37. Programı pipeline üzerinde adım adım izleyin.');
  const prog = PROGRAMS.sum10;
  // sahne ilerlemesine bağlı çalıştırma: ilk %60’ta adım adım yürür, sonra sonuç görünür
  const totalCyc = (() => { const c = createCPU('sum10'); let g = 0; while (!c.halted && g++ < 200) stepCPU(c); return c.cycle; })();
  const progU = clamp((u - 0.04) / 0.56, 0, 1);
  const cyc = Math.min(totalCyc, Math.floor(progU * (totalCyc + 1)));
  const cpu = createCPU('sum10');
  let ev = null;
  for (let i = 0; i < cyc && !cpu.halted; i++) ev = stepCPU(cpu);
  const pc = cpu.pc;
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  const code = cpu.program.code;
  const done = cpu.halted;
  const gpio = cpu.mem[0x100] | (cpu.mem[0x101] << 8);

  // Sol: program listesi
  const P = { x: 60, y: 200, w: 860, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'sum10.s — MAKİNE KODU VE ASSEMBLY', P.x + 22, P.y + 26, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  T(ctx, 'PC', P.x + 34, P.y + 56, { size: 10, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'MAKİNE KODU', P.x + 112, P.y + 56, { size: 10, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'ASSEMBLY', P.x + 262, P.y + 56, { size: 10, family: 'mono', weight: 600, color: C.dim });
  const fetchedPc = ev && ev.if ? ev.if.pc : -1;
  code.forEach((c, i) => {
    const yy = P.y + 72 + i * 38;
    const isFetch = c.pc === (ev && ev.if ? ev.if.pc : -1) || c.pc === (cpu.idex && cpu.idex.valid ? cpu.idex.pc : -1) || c.pc === (cpu.exmem && cpu.exmem.valid ? cpu.exmem.pc : -1);
    const isPc = c.pc === (fetchedPc >= 0 ? fetchedPc : pc);
    D.roundRect(ctx, P.x + 22, yy - 4, P.w - 44, 32, 8);
    ctx.fillStyle = isFetch ? withAlpha(C.amber, 0.14) : (i % 2 ? 'rgba(255,255,255,0.02)' : 'transparent'); ctx.fill();
    if (isFetch) { ctx.strokeStyle = withAlpha(C.amber, 0.5); ctx.lineWidth = 1.2; ctx.stroke(); D.roundRect(ctx, P.x + 22, yy - 4, 4, 32, 2); ctx.fillStyle = C.amber; ctx.fill(); }
    T(ctx, `0x${c.pc.toString(16).padStart(4, '0')}`, P.x + 40, yy + 14, { size: 12, family: 'mono', weight: isFetch ? 700 : 500, color: isFetch ? C.amber : C.faint });
    T(ctx, `0x${(c.word >>> 0).toString(16).padStart(8, '0')}`, P.x + 112, yy + 14, { size: 12.5, family: 'mono', weight: 600, color: isFetch ? '#fff' : '#cfdbf0' });
    T(ctx, decode(c.word).asm, P.x + 262, yy + 14, { size: 12.5, family: 'mono', weight: 600, color: isFetch ? a : C.dim });
  });
  T(ctx, 'gerçek RV32I kodlaması: 0x00500093 = addi x1, x0, 0', P.x + 22, P.y + P.h - 12, { size: 11, family: 'mono', color: C.faint });

  // Sağ üst: yazmaçlar
  const R = { x: 944, y: 200, w: 596, h: 236 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'YAZMAÇ DOSYASI — CANLI', R.x + 22, R.y + 26, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.15 });
  for (let i = 0; i < 8; i++) {
    const v = cpu.regs[i];
    const cx = R.x + 22 + (i % 4) * 140, cy = R.y + 44 + Math.floor(i / 4) * 76;
    const wrote = ev && ev.writes && ev.writes.some((w) => w.rd === i);
    D.roundRect(ctx, cx, cy, 132, 64, 10);
    ctx.fillStyle = wrote ? withAlpha(C.mint, 0.2) : v ? withAlpha(a, 0.1) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = wrote ? withAlpha(C.mint, 0.8) : withAlpha(a, 0.3); ctx.lineWidth = wrote ? 1.8 : 1.1; ctx.stroke();
    T(ctx, `x${i}`, cx + 12, cy + 20, { size: 11, family: 'mono', weight: 700, color: C.dim });
    T(ctx, String(v), cx + 12, cy + 46, { size: 21, family: 'mono', weight: 600, color: wrote ? C.mint : '#f5f9fe' });
    T(ctx, `0x${(v >>> 0).toString(16).padStart(2, '0').toUpperCase()}`, cx + 122, cy + 46, { size: 10.5, family: 'mono', color: C.faint, align: 'right' });
  }
  // durum satırı
  T(ctx, `çevrim ${cyc} / ${totalCyc}  ·  emekli komut ${cpu.retired}  ·  durdurma ${cpu.stalls}  ·  ileri besleme ${cpu.forwards}  ·  dal ${cpu.flushes}`, R.x + 22, R.y + R.h - 16, { size: 10.8, family: 'mono', weight: 600, color: C.dim });

  // Sağ alt: GPIO / LED sonucu
  const R2 = { x: 944, y: 452, w: 596, h: 172 };
  panel(ctx, R2.x, R2.y, R2.w, R2.h, { stroke: withAlpha(done ? C.mint : C.amber, 0.4) });
  T(ctx, 'BELLEK EŞLEMELİ ÇIKIŞ — GPIO @ 0x100', R2.x + 22, R2.y + 26, { size: 11, family: 'mono', weight: 600, color: done ? C.mint : C.amber, ls: 1.1 });
  T(ctx, `${gpio}`, R2.x + 22, R2.y + 72, { size: 36, family: 'display', weight: 600, color: done ? C.mint : '#f5f9fe' });
  T(ctx, `= 0x${gpio.toString(16).padStart(2, '0').toUpperCase()}`, R2.x + 130, R2.y + 70, { size: 18, family: 'mono', weight: 600, color: a });
  T(ctx, `1 + 2 + … + 10 = ${gpio || '…'}`, R2.x + 130, R2.y + 94, { size: 11.5, family: 'mono', color: C.dim });
  // LED'ler (8 bit)
  for (let i = 0; i < 8; i++) {
    const bit = (gpio >> i) & 1;
    const lx = R2.x + 30 + i * 38, ly = R2.y + 128;
    led(ctx, lx, ly, 10, bit, i < 6 ? a : C.amber, 1);
    T(ctx, `b${i}`, lx, ly + 24, { size: 9, family: 'mono', color: C.faint, align: 'center' });
  }
  // sağ taraf: yol haritası mini
  T(ctx, done ? '✓ PROGRAM TAMAMLANDI — GPIO = 0x37' : 'CPU çalışıyor…', R2.x + R2.w - 24, R2.y + 64, { size: 14, family: 'mono', weight: 600, color: done ? C.mint : C.amber, align: 'right' });
  T(ctx, 'IMEM + CPU + DMEM + GPIO = küçük SoC', R2.x + R2.w - 24, R2.y + 92, { size: 11, family: 'mono', color: C.dim, align: 'right' });
  T(ctx, 'Aynı programı 4. laboratuvarda kendiniz adımlayın.', R2.x + R2.w - 24, R2.y + 116, { size: 11, family: 'mono', color: C.faint, align: 'right' });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['RV32I PROGRAMI', '1..10 toplamı', 'addi · add · blt · sw: 8 komut, 35 dinamik komut', a, ep(u, 0.04, 0.16)],
    ['SONUÇ', '55 = 0x37', 'x1 = 55; 0x100 adresine yazılır; LED’lerde 0x37 yanar', C.mint, ep(u, 0.14, 0.3)],
    ['KÜÇÜK SoC', 'CPU + IMEM + DMEM + GPIO', 'Bellek eşlemeli çıkış: yazılım donanımı böyle sürer', b, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh10(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else if (s === 3) scene4(E); else scene5(E);
}
