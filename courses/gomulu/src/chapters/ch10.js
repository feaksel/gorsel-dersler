// Bölüm 10 — Protokol Tasarımı ve Bootloader (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, progressBar, terminal, hexDump, fsmBox, pulseRings: rings } = X;

void rings;

// ===========================================================================
// SAHNE 1 — Kendi Protokolünü Tasarla: Çerçeveleme
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kendi Protokolünü Tasarla: Çerçeveleme', 'SYNC(AA 55) · VER · TYPE · LEN · SEQ · PAYLOAD · CRC16; uzunluk + eşleme sözcüğüyle güvenli çerçeve.', { leadWidth: 560 });

  // Üst: çerçeve şeması
  panelCard(ctx, 60, 165, 1480, 286, { accent: a });
  pTitle(ctx, 84, 197, 'ÖRNEK ÇERÇEVE · LEN = 12 BAYT · 8N1 @ 115200 → 1,736 ms', a);
  const fields = [
    { l: 'SYNC', n: 2, c: C.sky, hx: ['AA', '55'] },
    { l: 'VER', n: 1, c: b, hx: ['01'] },
    { l: 'TYPE', n: 1, c: b, hx: ['02'] },
    { l: 'LEN', n: 1, c: C.violet, hx: ['0C'] },
    { l: 'SEQ', n: 1, c: C.violet, hx: ['07'] },
    { l: 'PAYLOAD', n: 12, c: a, hx: ['1A', '00', 'F4', '01', 'E8', '03', '00', '00', '64', '00', 'C8', '00'] },
    { l: 'CRC16', n: 2, c: C.green, hx: ['9B', '2E'] },
  ];
  const totalBytes = 20;
  const bx0 = 92, bw = 1416;
  const built = mod(t * 0.11, 1.12) * totalBytes;
  let acc = 0;
  fields.forEach((f, fi) => {
    const fx = bx0 + (acc / totalBytes) * bw, fw = (f.n / totalBytes) * bw;
    const active = built >= acc && built < acc + f.n;
    rr(ctx, fx + 2, 222, fw - 4, 100, 9, active ? withAlpha(f.c, 0.2) : 'rgba(255,255,255,0.03)', withAlpha(f.c, active ? 0.75 : 0.3), active ? 1.6 : 1.1);
    text(ctx, f.l, fx + fw / 2, 246, { size: f.n > 2 ? 12.5 : 10.5, family: 'mono', weight: 700, color: f.c, align: 'center' });
    text(ctx, `${f.n} B`, fx + fw / 2, 264, { size: 9.6, family: 'mono', color: 'rgba(206,222,246,0.52)', align: 'center' });
    // bayt kutuları
    const cellW = f.n > 4 ? Math.min(48, (fw - 16) / f.n - 3) : Math.min(60, (fw - 14) / f.n - 4);
    const gap = 4;
    const rowW = f.n * cellW + (f.n - 1) * gap;
    const startX = fx + (fw - rowW) / 2;
    for (let k = 0; k < f.n; k++) {
      const idx = acc + k;
      const shown = built > idx + 0.1;
      const cx0 = startX + k * (cellW + gap);
      rr(ctx, cx0, 280, cellW, 28, 5, shown ? withAlpha(f.c, 0.16) : 'rgba(255,255,255,0.03)', withAlpha(f.c, shown ? 0.4 : 0.14), 1);
      if (shown) text(ctx, f.hx[k] || '00', cx0 + cellW / 2, 299, { size: cellW > 34 ? 11 : 8.6, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center' });
    }
    acc += f.n;
  });
  // akan bayt vurgusu
  const curX = bx0 + clamp(built / totalBytes, 0, 1) * bw;
  line(ctx, curX, 214, curX, 332, { color: '#fff', lw: 1.5, alpha: 0.6 });
  circle(ctx, curX, 332, 4, { fill: '#fff' });
  text(ctx, 'baytlar sırayla çerçeveyi doldurur; alıcı LEN kadar baytı bekler', 92, 374, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.7)' });
  text(ctx, 'başlık + CRC = 8 bayt sabit yük', 1508, 374, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(b, 0.86), align: 'right' });
  // bit akışı / hex şeridi
  hexDump(ctx, 92, 392, 1416, ['AA', '55', '01', '02', '0C', '07', '1A', '00', 'F4', '01', 'E8', '03', '00', '00', '64', '00', 'C8', '00', '9B', '2E'].map((h) => parseInt(h, 16)), { cellW: 58, cellH: 30, gap: 6, colors: a, t, highlight: [Math.min(19, Math.floor(clamp(built / totalBytes, 0, 0.999) * 20))], fontSize: 12 });

  // Alt sol: hex & verim
  panelCard(ctx, 60, 480, 720, 270, { accent: b });
  pTitle(ctx, 84, 512, 'ALANLARIN ANLAMI & VERİMLİLİK', b);
  const rows = [
    ['SYNC 0xAA55', 'çerçeve başlangıcı · yeniden hizalama'],
    ['VER = 1', 'protokol sürümü · geriye uyum'],
    ['TYPE = 2', 'telemetri (1) · komut (2) · ACK (3)'],
    ['LEN = 12', '0–64 bayt · alıcı bu kadar okur'],
    ['SEQ = 7', 'kayıp / tekrar tespiti'],
    ['CRC16', 'başlık + yük üzerinde CRC-16/CCITT-FALSE'],
  ];
  rows.forEach((r, i) => {
    const yy = 540 + i * 29;
    const on = Math.floor(mod(t * 0.8, 6)) === i;
    text(ctx, r[0], 84, yy, { size: 11.2, family: 'mono', weight: 700, color: on ? b : withAlpha(b, 0.75) });
    text(ctx, r[1], 262, yy, { size: 11.2, family: 'body', color: on ? '#fff' : 'rgba(214,228,248,0.72)' });
  });
  text(ctx, 'verim = 12 / 20 = %60 · süre = 20 × 10 / 115200 = 1,736 ms', 84, 730, { size: 11.2, family: 'mono', weight: 600, color: C.green });

  // Alt sağ: kural kartları
  panelCard(ctx, 800, 480, 740, 270, { accent: C.violet });
  pTitle(ctx, 824, 512, 'İYİ ÇERÇEVE TASARIMININ KURALLARI', C.violet);
  const rules = [
    ['1', 'Eşleme sözcüğü', 'gürültü sonrası yeniden hizalama', C.sky],
    ['2', 'Uzunluk alanı', 'alıcı kaç bayt okuyacağını bilir', C.violet],
    ['3', 'CRC-16/32', 'bozulmayı yakalar; imza değildir', C.green],
    ['4', 'Sürüm + tip', 'ileriye dönük genişletme', b],
    ['5', 'Zaman aşımı', 'yarım çerçeve akışı kilitlemez', a],
  ];
  rules.forEach((r, i) => {
    const yy = 536 + i * 38;
    const on = Math.floor(mod(t * 0.8, 5)) === i;
    rr(ctx, 824, yy, 692, 32, 8, on ? withAlpha(r[3], 0.14) : 'rgba(255,255,255,0.028)', withAlpha(r[3], on ? 0.55 : 0.16), 1.1);
    text(ctx, r[0], 840, yy + 21, { size: 12, family: 'mono', weight: 700, color: r[3] });
    text(ctx, r[1], 872, yy + 21, { size: 11.8, family: 'mono', weight: 700, color: '#f5f8fd' });
    text(ctx, r[2], 1500, yy + 21, { size: 10.8, family: 'body', color: 'rgba(214,228,248,0.7)', align: 'right' });
  });
  text(ctx, 'Büyük yüklerde uzunluk tabanlı ayrıştırma; eşleme dizisi yükte geçebilir (sorun değil).', 824, 734, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.58)' });
}

// ===========================================================================
// SAHNE 2 — Durum Makinesi: Alıcı Ayrıştırıcı
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Durum Makinesi: Alıcı Ayrıştırıcı', 'Her bayt tek bir durumu ilerletir: bekle → başlık → yük → CRC → teslim; hata/zaman aşımı yeniden hizalar.', { leadWidth: 540 });

  // Üst: FSM
  panelCard(ctx, 60, 165, 1480, 340, { accent: a });
  pTitle(ctx, 84, 197, 'SONLU DURUM MAKİNESİ · BAYT BAYT AYRIŞTIRMA', a);
  const states = [
    ['WAIT_SYNC1', '0xAA bekle', 150, 296, C.sky],
    ['WAIT_SYNC2', '0x55 bekle', 380, 296, C.sky],
    ['READ_HDR', 'VER TYPE LEN SEQ', 630, 296, b],
    ['READ_PAYLOAD', 'LEN bayt · CRC güncelle', 880, 296, a],
    ['READ_CRC', '2 bayt · karşılaştır', 1120, 296, C.violet],
    ['DONE', 'kuyruğa teslim', 1370, 296, C.green],
  ];
  const seq = mod(t * 0.22, 1);
  const activeIdx = Math.min(states.length - 1, Math.floor(seq * states.length));
  states.forEach((s, i) => {
    fsmBox(ctx, s[2], s[3], 186, 68, s[0], s[1], { active: i === activeIdx, done: i < activeIdx, color: s[4], t, size: 11.5 });
    if (i < states.length - 1) {
      arrow(ctx, s[2] + 96, s[3], states[i + 1][2] - 96, s[3], { color: withAlpha(s[4], 0.55), lw: 2, head: 8 });
      if (i === activeIdx) flowDots(ctx, (sp) => [lerp(s[2] + 96, states[i + 1][2] - 96, sp), s[3]], t, { count: 2, speed: 0.7, color: s[4], size: 3.4 });
    }
  });
  // Hata yolu (aşağıdan geri)
  const errY = 424;
  line(ctx, 630, 332, 630, errY, { color: withAlpha(C.red, 0.45), lw: 1.8, dash: [5, 5] });
  line(ctx, 630, errY, 1120, errY, { color: withAlpha(C.red, 0.45), lw: 1.8, dash: [5, 5] });
  line(ctx, 1120, errY, 1120, 332, { color: withAlpha(C.red, 0.45), lw: 1.8, dash: [5, 5] });
  text(ctx, 'LEN > 64 · yanlış CRC · 5 ms zaman aşımı → hata sayacı++ → SYNC1’e dön', 900, 448, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(C.red, 0.86), align: 'center' });
  // Gelen bayt akışı
  const stream = ['00', 'AA', '13', 'AA', '55', '01', '02', '03', '02', '34', '12', '00', '9B', '2E', '00'];
  const curByte = Math.floor(mod(t * 0.9, stream.length));
  text(ctx, 'gelen baytlar:', 92, 388, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.6)' });
  stream.forEach((hx, i) => {
    const xx = 200 + i * 56;
    const on = i === curByte;
    rr(ctx, xx, 366, 46, 30, 7, on ? withAlpha(a, 0.85) : 'rgba(255,255,255,0.04)', withAlpha(a, on ? 0.9 : 0.2), 1.1);
    text(ctx, hx, xx + 23, 386, { size: 11.5, family: 'mono', weight: 700, color: on ? C.ink : 'rgba(220,234,250,0.78)', align: 'center' });
  });
  text(ctx, '00: yok sayılır · AA 55: eşleme · 13: yanlış → SYNC1', 1516, 388, { size: 10.2, family: 'mono', color: 'rgba(206,222,246,0.55)', align: 'right' });

  // Alt sol: tablo
  panelCard(ctx, 60, 522, 780, 228, { accent: b });
  pTitle(ctx, 84, 552, 'DURUM GEÇİŞ TABLOSU', b);
  const tbl = [
    ['Durum', 'Bayt', 'Sonraki', 'Eylem'],
    ['WAIT_SYNC1', '0xAA', 'WAIT_SYNC2', '—'],
    ['WAIT_SYNC2', '0x55', 'READ_HDR', 'başlığı sıfırla'],
    ['READ_HDR', '5 bayt', 'READ_PAYLOAD', 'LEN ≤ 64 kontrol'],
    ['READ_PAYLOAD', 'LEN bayt', 'READ_CRC', 'tampon + CRC'],
    ['READ_CRC', '2 bayt', 'DONE / SYNC1', 'CRC karşılaştır'],
  ];
  tbl.forEach((r, i) => {
    const yy = 576 + i * 29;
    const on = i > 0 && i - 1 === activeIdx;
    if (i === 0) { text(ctx, r[0], 84, yy, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(198,216,240,0.5)' }); text(ctx, r[1], 300, yy, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(198,216,240,0.5)' }); text(ctx, r[2], 440, yy, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(198,216,240,0.5)' }); text(ctx, r[3], 640, yy, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(198,216,240,0.5)' }); return; }
    if (on) rr(ctx, 78, yy - 19, 744, 26, 6, withAlpha(b, 0.12));
    text(ctx, r[0], 84, yy, { size: 11, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(224,236,250,0.82)' });
    text(ctx, r[1], 300, yy, { size: 11, family: 'mono', weight: 600, color: on ? b : 'rgba(206,222,246,0.7)' });
    text(ctx, r[2], 440, yy, { size: 11, family: 'mono', color: 'rgba(224,236,250,0.82)' });
    text(ctx, r[3], 640, yy, { size: 10.6, family: 'mono', color: 'rgba(206,222,246,0.64)' });
  });

  // Alt sağ: kod
  panelCard(ctx, 860, 522, 680, 228, { accent: C.green });
  pTitle(ctx, 884, 552, 'switch (state) · BLOKLAMAYAN AYRIŞTIRICI', C.green);
  const code = [
    'case WAIT_SYNC1: if (b == 0xAA) state = WAIT_SYNC2; break;',
    'case WAIT_SYNC2: state = (b == 0x55) ? READ_HDR :',
    '                 (b == 0xAA ? WAIT_SYNC2 : WAIT_SYNC1); break;',
    'case READ_HDR:  hdr[idx++] = b; if (idx == 5) { len = ...; } break;',
    'case READ_PAYLOAD: buf[n++] = b; crc16_update(&crc, b); break;',
    'case READ_CRC:  ... if (crc_ok) xQueueSend(rxq, &msg, 0); break;',
  ];
  code.forEach((c, i) => {
    const on = Math.floor(mod(t * 1.1, 6)) === i;
    text(ctx, c, 884, 584 + i * 26, { size: 10.6, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : 'rgba(218,232,248,0.8)' });
  });
}

// ===========================================================================
// SAHNE 3 — Bootloader: Kendini Güncelleyen Cihaz
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Bootloader: Kendini Güncelleyen Cihaz', 'Flash başı bootloader (32 KB), uygulama 0x08008000’de; VTOR taşınır, KEYR ile kilit açılır, CRC doğrulanır.', { leadWidth: 560 });

  // Sol: Flash haritası
  panelCard(ctx, 60, 165, 420, 410, { accent: a });
  pTitle(ctx, 84, 197, 'FLASH HARİTASI · 512 KB', a);
  const sectors = [
    ['S0–S1', '32 KB', 'Bootloader', '0x0800 0000', a, 0.44],
    ['S2', '16 KB', 'Uygulama vektörleri', '0x0800 8000', b, 0.2],
    ['S3', '16 KB', '.text / .rodata', '', b, 0.2],
    ['S4', '64 KB', 'uygulama kodu', '', C.violet, 0.42],
    ['S5', '128 KB', 'uygulama kodu', '', C.violet, 0.62],
    ['S6', '128 KB', 'boş / yedek', '', 'rgba(180,200,228,0.5)', 0.62],
    ['S7', '128 KB', 'boş / yedek', '', 'rgba(180,200,228,0.5)', 0.62],
  ];
  let sy = 218;
  const writePhase = mod(t * 0.13, 1);
  // flash üzerinde gezinen yazma taraması
  const scanY = 190 + mod(t * 0.23, 1) * 300;
  const sg = ctx.createLinearGradient(0, scanY - 26, 0, scanY + 26);
  sg.addColorStop(0, withAlpha(C.sky, 0)); sg.addColorStop(0.5, withAlpha(C.sky, 0.09)); sg.addColorStop(1, withAlpha(C.sky, 0));
  ctx.save(); roundRect(ctx, 84, 216, 372, 342, 10); ctx.clip(); ctx.fillStyle = sg; ctx.fillRect(84, scanY - 26, 372, 52); ctx.restore();
  sectors.forEach((s, i) => {
    const h = s[5] * 44 + 16;
    const writing = i >= 1 && i <= 4 && writePhase > (i - 1) * 0.2 && writePhase < i * 0.2;
    rr(ctx, 84, sy, 372, h, 9, withAlpha(s[4], writing ? 0.34 : 0.14), withAlpha(s[4], writing ? 0.9 : 0.38), writing ? 1.8 : 1.1);
    text(ctx, s[0], 96, sy + 18, { size: 11, family: 'mono', weight: 700, color: s[4] });
    text(ctx, s[1], 444, sy + 18, { size: 10, family: 'mono', color: 'rgba(206,222,246,0.6)', align: 'right' });
    text(ctx, s[2], 96, sy + 35, { size: 10.2, family: 'mono', color: 'rgba(224,236,250,0.82)' });
    if (s[3]) text(ctx, s[3], 96, sy + 51, { size: 9.6, family: 'mono', color: withAlpha(a, 0.8) });
    if (writing) {
      const wf = mod(t * 2.4, 1);
      rr(ctx, 84 + 6, sy + 6 + wf * (h - 14), 356, 4, 2, withAlpha(b, 0.75));
    }
    sy += h + 4;
  });
  line(ctx, 68, 220 + 0, 68, 220, { color: 'transparent', lw: 1 });

  // Orta: güncelleme akışı
  panelCard(ctx, 500, 165, 580, 410, { accent: b });
  pTitle(ctx, 524, 197, 'GÜNCELLEME AKIŞI · UART ÜZERİNDEN', b);
  const steps = [
    ['1 · Parça al', 'UART / çerçeve protokolü', C.sky],
    ['2 · Kilidi aç', 'FLASH_KEYR = 0x45670123, 0xCDEF89AB', C.amber],
    ['3 · Sektörü sil', 'CR.SER = 1 → CR.STRT = 1', C.red],
    ['4 · Kelime yaz', 'CR.PG = 1 · 32 bit hizalı', a],
    ['5 · Doğrula', 'CRC / SHA-256 tüm görüntü', C.green],
    ['6 · Bayrak & atla', 'VTOR = 0x08008000 → Reset', C.violet],
  ];
  const curStep = Math.floor(writePhase * steps.length);
  steps.forEach((s, i) => {
    const yy = 218 + i * 42;
    const on = i === curStep;
    flowNode(ctx, 650, yy + 18, 234, 36, s[0], s[1], { color: s[2], active: on, t, size: 10.4 });
    if (i < steps.length - 1) flowLine(ctx, 650, yy + 36, 650, yy + 42, s[2], t, { alpha: 0.5, lw: 1.8 });
  });
  const chunkX = 524 + mod(t * 0.32, 1) * 532;
  const cg = ctx.createLinearGradient(chunkX - 26, 0, chunkX + 26, 0);
  cg.addColorStop(0, withAlpha(b, 0)); cg.addColorStop(0.5, withAlpha(b, 0.11)); cg.addColorStop(1, withAlpha(b, 0));
  ctx.fillStyle = cg; ctx.fillRect(chunkX - 26, 216, 52, 316);
  const shownTicker = ['AA', '55', '01', '02', '0C', '07', '1A', '00', 'F4', '01', 'E8', '03'];
  text(ctx, 'gelen yeni görüntü parçaları (UART çerçevesi) →', 524, 474, { size: 9.4, family: 'mono', color: 'rgba(206,222,246,0.58)' });
  shownTicker.forEach((hx, i) => {
    const on = i === Math.floor(mod(t * 2.2, shownTicker.length));
    rr(ctx, 524 + i * 33, 480, 28, 16, 4, on ? withAlpha(C.green, 0.75) : 'rgba(255,255,255,0.05)', withAlpha(C.green, on ? 0.9 : 0.2), 1);
  });
  rr(ctx, 524, 504, 532, 12, 6, 'rgba(255,255,255,0.08)');
  rr(ctx, 524, 504, Math.max(6, 532 * writePhase), 12, 6, withAlpha(b, 0.85));
  text(ctx, `yazılıyor: %${Math.round(writePhase * 100)}`, 524, 536, { size: 10.4, family: 'mono', weight: 700, color: b });
  text(ctx, '120 KB uygulama @ 115200 baud ≈ 13–15 s (çerçeve + Flash yazma payı)', 524, 554, { size: 10.2, family: 'mono', color: 'rgba(206,222,246,0.58)' });

  // Sağ: kayıtlar
  registerBox(ctx, 1100, 165, 440, {
    name: 'FLASH_KEYR', addr: '0x4002 3C04', accent: C.amber, highlight: 'KEY', t, fieldH: 38, titleH: 30,
    fields: [{ name: 'KEY[31:0]', bits: 32, color: C.amber, bitsText: 'önce 0x45670123 sonra 0xCDEF89AB' }],
    note: 'yanlış sıra → kilit açılmaz, yazma yok sayılır',
  });
  registerBox(ctx, 1100, 305, 440, {
    name: 'FLASH_CR', addr: '0x4002 3C10', accent: a, highlight: 'PG', t, fieldH: 38, titleH: 30,
    fields: [
      { name: 'PG', bits: 1, color: a, bitsText: '1' },
      { name: 'SER', bits: 1, color: C.red, bitsText: '0' },
      { name: 'PSIZE', bits: 2, color: C.violet, bitsText: '10' },
      { name: 'STRT', bits: 1, color: C.green, bitsText: '0' },
      { name: 'reserved', bits: 27, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'SER = 1 sektör siler · PG = 1 kelime programlar · STRT işlemi başlatır',
  });
  registerBox(ctx, 1100, 445, 440, {
    name: 'SCB_VTOR', addr: '0xE000 ED08', accent: C.violet, highlight: 'TBLOFF', t, fieldH: 38, titleH: 30,
    fields: [{ name: 'TBLOFF[29:7]', bits: 23, color: C.violet, bitsText: '0x08008000' }, { name: 'reserved', bits: 9, color: 'rgba(150,170,198,0.5)' }],
    note: 'uygulamanın vektör tablosu adresi: 0x0800 8000 (32 KB ofset)',
  });

  // Alt: atlama kodu
  panelCard(ctx, 60, 592, 1480, 158, { accent: C.green });
  pTitle(ctx, 84, 622, 'UYGULAMAYA ATLAMA · BOOTLOADER SON KOMUTLARI', C.green);
  const code = [
    'typedef void (*entry_fn)(void);',
    'uint32_t app_msp = *(volatile uint32_t *)0x08008000;',
    'uint32_t app_reset = *(volatile uint32_t *)0x08008004;',
    '__set_MSP(app_msp);',
    'SCB->VTOR = 0x08008000;',
    '((entry_fn)app_reset)();',
  ];
  code.forEach((c, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    text(ctx, c, 84 + col * 720, 648 + row * 27, { size: 11.8, family: 'mono', weight: 600, color: i === 4 ? C.violet : 'rgba(226,238,252,0.86)' });
  });
  text(ctx, 'atlama öncesi tüm kesmeleri kapat, SysTick’i durdur; uygulama linker script’i 0x08008000’den başlamalı.', 84, 734, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.6)' });
}

// ===========================================================================
// SAHNE 4 — Güvenilir Yükseltme: A/B, İmza ve Geri Alma
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Güvenilir Yükseltme: A/B, İmza ve Geri Alma', 'Çalışan yuva bozulmaz: yeni görüntü diğer yuvaya yazılır, imza doğrulanır; açılmazsa otomatik geri alma.', { leadWidth: 540 });

  // Üst: A/B yuvalar
  panelCard(ctx, 60, 165, 1480, 320, { accent: a });
  pTitle(ctx, 84, 197, 'A/B YUVA ŞEMASI · KESİNTİYE DAYANIKLI GÜNCELLEME', a);
  const ph = mod(t, 12);
  const writing = clamp(ph / 4.2, 0, 1);
  const verifying = ph > 4.2 && ph < 6.2;
  const tryBoot = ph >= 6.2 && ph < 8.4;
  const fail = ph >= 8.4 && ph < 9.6;
  const rollback = ph >= 9.6;
  // Slot A
  const slot = (x, title, sub, activeSlot, color, fill, label) => {
    rr(ctx, x, 224, 640, 236, 16, fill ? withAlpha(color, 0.12) : 'rgba(255,255,255,0.028)', withAlpha(color, 0.6), 1.6);
    rr(ctx, x + 16, 240, 608, 44, 10, fill ? withAlpha(color, 0.16) : 'rgba(255,255,255,0.03)', withAlpha(color, 0.35), 1.1);
    text(ctx, title, x + 32, 268, { size: 14, family: 'mono', weight: 700, color });
    text(ctx, sub, x + 608, 268, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'right' });
    if (activeSlot) {
      const pp = 0.5 + 0.5 * Math.sin(t * 4);
      text(ctx, '● ÇALIŞIYOR', x + 608, 312, { size: 11.5, family: 'mono', weight: 700, color: C.green, align: 'right' });
      pulseRings(ctx, x + 320, 368, 20, t, color, { count: 2, grow: 34, alpha: 0.22, lw: 1.2 });
    }
    text(ctx, label, x + 32, 316, { size: 11.2, family: 'mono', color: 'rgba(214,228,248,0.74)' });
  };
  const activeA = !tryBoot || rollback;
  slot(90, 'YUVA A · v1.4', '0x0800 8000 · 120 KB', activeA, a, activeA, activeA ? 'önyükleme: A seçili · geçerli görüntü' : 'yedekte bekliyor · dokunulmadı');
  slot(870, 'YUVA B · v1.5', '0x0804 0000 · 120 KB', !activeA && !rollback, b, writing > 0, writing < 0.02 ? 'boş yuva' : verifying ? 'imza doğrulanıyor…' : tryBoot && !fail ? 'deneme açılışı · onay bekliyor' : fail ? 'AÇILMADI · yeniden başlatma' : rollback ? 'geri alma: A seçildi' : 'yazılıyor…');
  // Progress
  if (writing > 0 && writing < 1) {
    progressBar(ctx, 902, 400, 576, 12, writing, { color: b, label: 'yeni görüntü B’ye yazılıyor', right: `%${Math.round(writing * 100)}` });
  } else if (verifying) {
    progressBar(ctx, 902, 400, 576, 12, (ph - 4.2) / 2, { color: C.green, label: 'SHA-256 + ECDSA P-256 doğrulama', right: 'imza kontrol' });
  } else if (tryBoot) {
    text(ctx, 'açılış denemesi 1/3 · uygulama kendini onaylamadı', 902, 408, { size: 11.5, family: 'mono', weight: 700, color: fail ? C.red : b });
  } else if (rollback) {
    text(ctx, '✓ rollback tamamlandı · A yeniden çalışıyor · B geçersiz işaretlendi', 902, 408, { size: 11.5, family: 'mono', weight: 700, color: C.green });
  }
  // ok / seçim
  const selX = activeA ? 410 : 1180;
  arrow(ctx, selX, 466, selX, 452, { color: withAlpha(activeA ? a : b, 0.8), lw: 2.4, head: 8 });
  text(ctx, activeA ? 'aktif yuva: A' : 'aktif yuva: B', selX, 478, { size: 10.5, family: 'mono', weight: 700, color: activeA ? a : b, align: 'center' });
  if (fail) {
    line(ctx, 1120, 380, 1250, 440, { color: C.red, lw: 3 });
    line(ctx, 1250, 380, 1120, 440, { color: C.red, lw: 3 });
    pulseRings(ctx, 1180, 410, 80, t, C.red, { count: 2, grow: 50, alpha: 0.4, lw: 2 });
  }
  if (verifying) {
    // kilit animasyonu
    rr(ctx, 890, 228, 78, 38, 9, withAlpha(C.green, 0.22), withAlpha(C.green, 0.6), 1.3);
    text(ctx, '✓ imza', 929, 252, { size: 10.5, family: 'mono', weight: 700, color: C.green, align: 'center' });
  }
  // süreç etiketleri
  text(ctx, '1 yaz → 2 doğrula → 3 dene → 4 onayla / geri al', 84, 466, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.86) });

  // Alt sol: paket başlığı & imza
  panelCard(ctx, 60, 505, 740, 245, { accent: C.violet });
  pTitle(ctx, 84, 537, 'İMZALI PAKET BAŞLIĞI · DOĞRULAMA', C.violet);
  const hdr = [
    ['MAGIC', '4 B', '“FWM1”'],
    ['VERSION', '4 B', '1.5 (anti-rollback)'],
    ['LENGTH', '4 B', '122 880 B'],
    ['SHA-256', '32 B', 'görüntü özeti'],
    ['SIGNATURE', '64 B', 'ECDSA P-256 / Ed25519'],
  ];
  hdr.forEach((r, i) => {
    const yy = 558 + i * 34;
    const on = Math.floor(mod(t * 0.8, 5)) === i;
    rr(ctx, 84, yy, 692, 28, 8, on ? withAlpha(C.violet, 0.14) : 'rgba(255,255,255,0.028)', withAlpha(C.violet, on ? 0.5 : 0.14), 1);
    text(ctx, r[0], 98, yy + 19, { size: 11.2, family: 'mono', weight: 700, color: C.violet });
    text(ctx, r[1], 250, yy + 19, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.58)' });
    text(ctx, r[2], 762, yy + 19, { size: 11, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.82)', align: 'right' });
  });
  text(ctx, 'Cihaz genel anahtarla doğrular: SHA-256(görüntü) == başlık özeti ve imza geçerli mi?', 84, 738, { size: 10.6, family: 'mono', color: 'rgba(206,222,246,0.6)' });

  // Alt sağ: kurallar
  panelCard(ctx, 820, 505, 720, 245, { accent: C.green });
  pTitle(ctx, 844, 537, 'GÜVENİLİR OTA KONTROL LİSTESİ', C.green);
  const checks = [
    ['geçerlilik bayrağı en son yazılır', 'güç kesilirse görüntü geçersiz sayılır'],
    ['kendini onaylama', 'uygulama sağlıklı başladığını bildirene kadar deneme'],
    ['deneme sayacı (3)', 'başarısız açılışta otomatik rollback'],
    ['anti-rollback sayacı', 'eski imzalı sürüme dönüş engellenir'],
    ['fabrika kurtarma pini', 'BOOT0 / komutla her zaman güncelleme kipi'],
  ];
  checks.forEach((c, i) => {
    const yy = 562 + i * 36;
    circle(ctx, 852, yy - 4, 5, { fill: withAlpha(C.green, 0.85) });
    text(ctx, c[0], 868, yy, { size: 11.5, family: 'mono', weight: 700, color: 'rgba(232,241,252,0.88)' });
    text(ctx, c[1], 1524, yy, { size: 10.2, family: 'mono', color: 'rgba(206,222,246,0.56)', align: 'right' });
  });
}

export function renderCh10(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || fns[0])(E);
}
