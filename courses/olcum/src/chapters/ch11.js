// Bölüm 11 — Otomasyon: SCPI, PyVISA ve Test Dizileri (4 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow, rand } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function terminalLine(ctx, x, y, prompt, cmd, resp, colCmd, colResp, alpha = 1, size = 12.5) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  let px = x;
  if (prompt) px += text(ctx, prompt, px, y, { size, family: 'mono', weight: 700, color: withAlpha(G, 0.85) }) + 8;
  if (cmd) px += text(ctx, cmd, px, y, { size, family: 'mono', weight: 600, color: colCmd }) + 12;
  if (resp) text(ctx, resp, px, y, { size, family: 'mono', weight: 600, color: colResp });
  ctx.restore();
}

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('SCPI: Enstrümanın Dili', 'SCPI komut ağacı enstrümanı ortak bir dille sürer: *IDN? kimliği, :MEAS:VOLT:DC? ölçümü, *OPC? işlem bitimini bildirir. İyi test yazılımı önce cihazın kimliğini sorar.');

  // Sol: arşiv test tezgâhı + komut ağacı
  H.photo(ctx, 'img/history/bench1967.webp', 90, 222, 380, 210, {
    badge: '1967 · TEST TEZGÂHI', caption: 'AN-APQ-120 test tezgâhı', credit: 'Daderot · CC0', t, accent: A,
  });
  H.readout(ctx, 90, 448, 380, 82, 'KOMUT AĞACI', 'MEASure:VOLTage[:DC]?', { color: B, sub: 'kök : düğüm : alt düğüm ?', size: 17 });
  H.readout(ctx, 90, 542, 380, 82, 'ORTak KOMUTLAR', '*IDN? · *RST · *OPC?', { color: G, sub: 'IEEE 488.2 zorunlu komutları', size: 17 });
  H.chip(ctx, 90, 646, 'GERÇEK FOTOĞRAF · WIKIMEDIA COMMONS · CC0', { color: B, size: 8.8 });

  // Sağ: SCPI terminali
  const sc = H.screen(ctx, 500, 218, 1010, 372, { label: 'SCPI TERMİNALİ · TCPIP0::192.168.1.50::5025::SOCKET', sub: 'bağlı · 10 ms sorgu', color: B, cols: 0, rows: 0, grid: false });
  let ly = sc.y + 34;
  const lines = [
    { p: '> ', c: '*IDN?', r: 'ACME,DMM-6500,SN0421,1.2.3', cc: A, rc: G, at: 0.0 },
    { p: '> ', c: '*RST', r: '*RST tamamlandı', cc: A, rc: 'rgba(206,226,246,0.6)', at: 0.14 },
    { p: '> ', c: 'CONF:VOLT:DC 10', r: '', cc: A, rc: '', at: 0.27 },
    { p: '> ', c: ':MEAS:VOLT:DC?', r: '+9.99812', cc: A, rc: G, at: 0.4 },
    { p: '> ', c: '*OPC?', r: '1', cc: A, rc: G, at: 0.54 },
    { p: '> ', c: 'SYST:ERR?', r: '+0,"No error"', cc: A, rc: 'rgba(206,226,246,0.7)', at: 0.67 },
    { p: '> ', c: ':MEAS:VOLT:DC?', r: '+10.00034', cc: A, rc: G, at: 0.8 },
    { p: '> ', c: '*IDN?', r: 'ACME,DMM-6500,SN0421,1.2.3', cc: A, rc: G, at: 0.9 },
  ];
  const cycle = mod(t * 0.16, 1.35);
  lines.forEach((l, i) => {
    const appearP = clamp((cycle - l.at) / 0.04, 0, 1);
    if (appearP <= 0) return;
    const yy = ly + i * 34;
    text(ctx, `${String(i + 1).padStart(2, '0')}`, sc.x + 12, yy, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.35)' });
    terminalLine(ctx, sc.x + 44, yy, l.p, l.c, l.r, l.cc, l.rc, appearP);
    if (i === lines.length - 1 && appearP > 0.6 && mod(t * 2, 1) > 0.45) {
      const lastW = 420;
      ctx.fillStyle = A; ctx.fillRect(sc.x + 44 + lastW, yy - 12, 8, 14);
    }
  });
  // zaman damgası / canlı durum
  text(ctx, `t = ${H.num(mod(t, 60), 2)} s · gecikme 9,8 ms`, sc.x + sc.w - 12, sc.y + sc.h - 12, { size: 9.4, family: 'mono', weight: 500, color: 'rgba(206,226,246,0.55)', align: 'right' });
  // sağ alt açıklama
  text(ctx, 'Soru işareti yanıt bekler; yıldızlı komutlar cihazdan bağımsızdır.', sc.x + 12, sc.y + sc.h - 12, { size: 10.2, family: 'mono', color: 'rgba(214,232,248,0.6)' });

  // Alt kartlar
  const cards = [
    { l: '*IDN?', v: 'kimlik sorgusu', s: 'üretici, model, seri no, sürüm', c: A },
    { l: ':MEAS:VOLT:DC?', v: 'ölçüm sorgusu', s: 'ölçüm düğümü · gerilim · DC', c: B },
    { l: '*OPC?', v: 'işlem tamam mı?', s: '1 dönene kadar bekle', c: G },
    { l: 'SYST:ERR?', v: 'hata kuyruğu', s: '+0,"No error" · akış kontrolü', c: V },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 608, 340, 74, c.l, c.v, { color: c.c, sub: c.s, size: 19 }));
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('VISA, PyVISA ve Bağlantılar', 'VISA; GPIB, USB-TMC, LAN ve VXI-11’i tek arayüzde birleştirir. PyVISA kaynak adını açar, zaman aşımı koyar ve komut gönderip yanıt okur. TCPIP soket portu 5025’tir.');

  // Sol üst: PXI fotoğrafı
  H.photo(ctx, 'img/history/pxi-chassis.webp', 90, 222, 370, 196, {
    badge: 'PXI · MODÜLER', caption: 'NI PXI-1033 şasi', credit: 'Infestor · CC BY 3.0', t, accent: A,
  });
  H.readout(ctx, 90, 432, 180, 74, 'GPIB', '≈ 1 ms', { color: A, sub: 'paralel veri yolu', size: 18 });
  H.readout(ctx, 280, 432, 180, 74, 'LAN / SOKET', '≈ birkaç ms', { color: B, sub: 'TCPIP · port 5025', size: 16 });
  H.chip(ctx, 90, 522, 'FOTO: WIKIMEDIA COMMONS · CC BY 3.0', { color: B, size: 8.6 });

  // Sağ üst: PyVISA kodu
  panel(ctx, 500, 222, 1010, 250, { r: 16, fill: 'rgba(6,11,20,0.94)', stroke: 'rgba(255,255,255,0.12)', lw: 1.2 });
  text(ctx, 'PYTHON · PYVISA', 522, 250, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 1 });
  const code = [
    ['1', 'import pyvisa', B],
    ['2', 'rm = pyvisa.ResourceManager()', V],
    ['3', "inst = rm.open_resource('TCPIP0::192.168.1.50::5025::SOCKET')", '#f4f8fd'],
    ['4', 'inst.timeout = 2000          # ms', 'rgba(206,226,246,0.62)'],
    ['5', "inst.write('CONF:VOLT:DC 10')", G],
    ['6', "print(inst.query('*IDN?'))", A],
    ['7', "v = float(inst.query(':MEAS:VOLT:DC?'))", G],
    ['8', "print(f'{v:.5f} V')    # 9.99812 V", 'rgba(206,226,246,0.62)'],
  ];
  const activeLine = Math.floor(mod(t * 0.55, code.length));
  code.forEach((ln, i) => {
    const y = 282 + i * 22;
    if (i === activeLine) { roundRect(ctx, 512, y - 14, 986, 22, 4); ctx.fillStyle = withAlpha(A, 0.08); ctx.fill(); }
    text(ctx, ln[0], 524, y, { size: 10, family: 'mono', color: 'rgba(206,226,246,0.32)' });
    text(ctx, ln[1], 552, y, { size: 11, family: 'mono', weight: i === activeLine ? 700 : 500, color: withAlpha(ln[2], i === activeLine ? 1 : 0.78) });
  });

  // Sağ alt: kaynak adları
  panel(ctx, 500, 490, 1010, 190, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.11)', lw: 1.2 });
  text(ctx, 'VISA KAYNAK ADLARI', 522, 518, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 0.9 });
  const res = [
    { l: 'GPIB', v: 'GPIB0::22::INSTR', c: A },
    { l: 'USB-TMC', v: 'USB0::0x2A8D::0x1301::MY12345678::INSTR', c: G },
    { l: 'LAN / SOCKET', v: 'TCPIP0::192.168.1.50::5025::SOCKET', c: B },
    { l: 'VXI-11', v: 'TCPIP0::192.168.1.50::inst0::INSTR', c: V },
  ];
  res.forEach((r, i) => {
    const x = 522 + (i % 2) * 488, y = 540 + Math.floor(i / 2) * 60;
    panel(ctx, x, y, 474, 50, { r: 10, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(r.c, 0.24), lw: 1 });
    text(ctx, r.l, x + 12, y + 20, { size: 8.8, family: 'mono', weight: 700, color: r.c, ls: 0.6 });
    text(ctx, r.v, x + 12, y + 40, { size: 10.4, family: 'mono', weight: 500, color: 'rgba(228,240,252,0.86)' });
  });

  // Sol alt: bağlantı ağı
  panel(ctx, 90, 548, 380, 132, { r: 14, fill: 'rgba(9,15,27,0.84)', stroke: 'rgba(255,255,255,0.1)', lw: 1.1 });
  text(ctx, 'TEK ARAYÜZ · FARKLI FİZİKSEL KATMANLAR', 110, 574, { size: 9.2, family: 'mono', weight: 700, color: A, ls: 0.6 });
  const labels = ['GPIB', 'USB', 'LAN', 'VXI'];
  labels.forEach((lb, i) => {
    const y = 592 + Math.floor(i / 2) * 34;
    const x = 110 + (i % 2) * 180;
    const on = Math.floor(mod(t * 0.4, 4)) === i;
    roundRect(ctx, x, y, 154, 26, 7); ctx.fillStyle = on ? withAlpha(B, 0.2) : 'rgba(255,255,255,0.04)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(B, 0.6) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, lb, x + 77, y + 17, { size: 10, family: 'mono', weight: 600, color: on ? B : 'rgba(214,230,248,0.62)', align: 'center' });
  });
  // akan bağlantı noktaları
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.3 + i / 4, 1);
    glowDot(ctx, 110 + s * 340, 654, 2.2, withAlpha(A, 0.7), 8, Math.sin(s * Math.PI) * 0.6);
  }
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Test Dizisi ve Akış Kontrolü', 'Test bir durum makinesidir: sıfırla → yapılandır → tetiklemeye hazırla → *TRG → *OPC? bekle → oku → sınırla karşılaştır → kaydet. Hata kuyruğu her adımda denetlenir; cihaz başına 350 ms.');

  // Sol: durum makinesi
  panel(ctx, 90, 222, 760, 440, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'TEST AKIŞI · DURUM MAKİNESİ', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const steps = [
    { t: 'BAŞLAT', s: '*RST · *IDN?', c: A },
    { t: 'YAPILANDIR', s: 'CONF:VOLT:DC 10', c: B },
    { t: 'TETİK HAZIR', s: ':TRIG:SOUR BUS', c: V },
    { t: 'TETİKLE', s: '*TRG', c: G },
    { t: 'BEKLE', s: '*OPC? → 1', c: A },
    { t: 'OKU', s: ':MEAS:VOLT:DC?', c: B },
    { t: 'SINIRLA', s: '|hata| ≤ tolerans', c: V },
    { t: 'KAYDET', s: 'CSV + PASS/FAIL', c: G },
  ];
  const activeI = Math.floor(mod(t * 0.4, steps.length));
  const coords = [];
  steps.forEach((st, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 118 + col * 178, y = 150 + row * 188; // panel-relative absolute y 372? adjust below
    const ax = 114 + col * 180, ay = 286 + row * 170;
    coords.push([ax + 82, ay + 52]);
    const on = i === activeI;
    const done = i < activeI;
    roundRect(ctx, ax, ay, 164, 104, 13); ctx.fillStyle = on ? withAlpha(st.c, 0.16) : 'rgba(255,255,255,0.035)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(st.c, 0.8) : done ? withAlpha(G, 0.35) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    text(ctx, `${i + 1}`, ax + 12, ay + 20, { size: 9.2, family: 'mono', weight: 700, color: on ? st.c : 'rgba(206,226,246,0.45)' });
    if (done) text(ctx, '✓', ax + 144, ay + 22, { size: 12, family: 'mono', weight: 700, color: G });
    text(ctx, st.t, ax + 12, ay + 50, { size: 13, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, st.s, ax + 12, ay + 74, { size: 9.2, family: 'mono', color: on ? withAlpha(st.c, 0.95) : 'rgba(206,226,246,0.55)' });
    // bağlantı oku
    if (col < 3) arrow(ctx, ax + 166, ay + 52, ax + 176, ay + 52, { color: 'rgba(206,226,246,0.32)', lw: 1.6, head: 6 });
    if (col === 3 && row === 0) { arrow(ctx, ax + 82, ay + 106, ax + 82, ay + 162, { color: 'rgba(206,226,246,0.28)', lw: 1.6, head: 6 }); }
  });
  // row 2 (i=4..7) should flow right-to-left or left-to-right; arrows drawn col<3 fine; connect row transition from step4 (col0,row1) to step5 (col1,row1) yes.
  // akan jeton
  const moveTok = mod(t * 0.5, 8);
  const si = Math.floor(moveTok), sf = moveTok - si;
  const p0 = coords[si], p1 = coords[Math.min(7, si + 1)];
  glowDot(ctx, lerp(p0[0], p1[0], sf), lerp(p0[1], p1[1], sf), 4.4, A, 14, 0.95);
  // alt not
  text(ctx, 'Her adımda SYST:ERR? denetlenir; beklenmeyen yanıt akışı durdurur.', 114, 636, { size: 10.4, family: 'body', color: 'rgba(214,230,248,0.66)' });

  // Sağ: test sonuç ekranı
  const sc = H.screen(ctx, 880, 222, 630, 402, { label: 'OTOMATİK TEST · PARTİ #A17', sub: 'çevrim 350 ms · 1000 DUT ≈ 5,8 dk', color: B, cols: 0, rows: 0, grid: false });
  // tablo başlıkları
  text(ctx, 'DUT', sc.x + 12, sc.y + 22, { size: 9.4, family: 'mono', weight: 700, color: A });
  text(ctx, 'ÖLÇÜM (V)', sc.x + 150, sc.y + 22, { size: 9.4, family: 'mono', weight: 700, color: A });
  text(ctx, 'SONUÇ', sc.x + sc.w - 12, sc.y + 22, { size: 9.4, family: 'mono', weight: 700, color: A, align: 'right' });
  line(ctx, sc.x + 10, sc.y + 30, sc.x + sc.w - 10, sc.y + 30, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  // canlı satırlar
  const rowsVisible = 9;
  for (let r = 0; r < rowsVisible; r++) {
    const idx = r + Math.floor(t * 2.2);
    const v = 5.0 + (rand(idx * 2.7 + 3) - 0.5) * 0.014;
    const pass = Math.abs(v - 5.0) <= 0.03;
    const y = sc.y + 54 + r * 34;
    const fresh = r === 0 ? 1 - mod(t * 2.2, 1) : 0;
    if (fresh > 0.01) { roundRect(ctx, sc.x + 6, y - 18, sc.w - 12, 28, 5); ctx.fillStyle = withAlpha(A, 0.09 * fresh); ctx.fill(); }
    text(ctx, `#${String(idx + 1).padStart(4, '0')}`, sc.x + 12, y, { size: 10.4, family: 'mono', weight: 500, color: 'rgba(214,230,248,0.7)' });
    text(ctx, `${H.num(v, 4)} V`, sc.x + 150, y, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
    H.chip(ctx, sc.x + sc.w - 12, y - 4, pass ? 'GEÇTİ' : 'KALDI', { color: pass ? G : R, size: 9.2, align: 'right' });
  }
  // hata kuyruğu satırı
  text(ctx, 'SYST:ERR? → +0,"No error"   *OPC? → 1', sc.x + 12, sc.y + sc.h - 12, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.55)' });

  // Alt kartlar
  const cards = [
    { l: 'TETİKLEME', v: ':TRIG:SOUR BUS', s: '*TRG ile tek ölçüm başlat', c: A },
    { l: 'SENKRONİZASYON', v: '*OPC? → 1', s: 'işlem bitmeden sonuç okunmaz', c: B },
    { l: 'ÇEVRİM SÜRESİ', v: '350 ms / DUT', s: '1000 DUT ≈ 5,8 dakika', c: G },
    { l: 'HATA YÖNETİMİ', v: 'SYST:ERR?', s: 'her adımda kuyruk okunur', c: V },
  ];
  // Alt kompakt şerit
  cards.forEach((c, i) => {
    const x = 90 + i * 358;
    panel(ctx, x, 676, 340, 64, { r: 10, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(c.c, 0.28), lw: 1 });
    text(ctx, c.l, x + 12, 698, { size: 8.8, family: 'mono', weight: 700, color: withAlpha(c.c, 0.9), ls: 0.5 });
    text(ctx, `${c.v}`, x + 12, 724, { size: 13, family: 'mono', weight: 700, color: '#f4f8fd' });
    text(ctx, c.s, x + 340 - 10, 698, { size: 8.4, family: 'mono', color: 'rgba(206,226,246,0.52)', align: 'right', maxWidth: 200 });
  });
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Kayıt, Rapor ve Tekrarlanabilirlik', 'Ölçülen her değer zaman damgası ve cihaz kimliğiyle kaydedilir. 5,00 V ±50 mV ve σ = 10 mV için Cpk = 0,05/0,03 ≈ 1,67; süreç toleranslara göre güvenli ve merkezidir.');

  // Sol: histogram ve spesifikasyon sınırları
  panel(ctx, 90, 222, 790, 360, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'ÖLÇÜM DAĞILIMI · 5,00 V ÇIKIŞ', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const gx = 150, gy = 280, gw = 690, gh = 240;
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  // x: 4.94 .. 5.06 V ; LSL 4.95 USL 5.05
  const mapX = (v) => gx + ((v - 4.94) / 0.12) * gw;
  const mu = 5.0, sig = 0.01;
  // histogram barları (normal dağılım)
  const bins = 40;
  for (let i = 0; i < bins; i++) {
    const v = 4.94 + ((i + 0.5) / bins) * 0.12;
    const p = Math.exp(-0.5 * ((v - mu) / sig) ** 2) * (0.94 + 0.06 * Math.sin(t * 3 + i * 1.9));
    const bh = p * gh * 0.86;
    const bw = gw / bins - 2.2;
    const bx = gx + (i / bins) * gw;
    const out = v < 4.95 || v > 5.05;
    ctx.fillStyle = out ? withAlpha(R, 0.65) : (Math.abs(v - mu) < sig ? withAlpha(G, 0.82) : withAlpha(B, 0.72));
    roundRect(ctx, bx, gy + gh - bh, bw, bh, 2.2); ctx.fill();
  }
  // LSL / USL çizgileri
  [4.95, 5.05].forEach((v, i) => {
    const x = mapX(v);
    line(ctx, x, gy, x, gy + gh, { color: withAlpha(R, 0.85), lw: 1.8, dash: [6, 4] });
    text(ctx, i === 0 ? 'LSL 4,95 V' : 'USL 5,05 V', x + (i === 0 ? -8 : 8), gy + 18, { size: 9.6, family: 'mono', weight: 700, color: R, align: i === 0 ? 'right' : 'left' });
  });
  // ortalama
  const mx = mapX(mu);
  line(ctx, mx, gy, mx, gy + gh, { color: G, lw: 2 });
  text(ctx, 'μ = 5,000 V', mx, gy + 42, { size: 10.2, family: 'mono', weight: 700, color: G, align: 'center' });
  // ±3σ ok
  const x3l = mapX(mu - 3 * sig), x3r = mapX(mu + 3 * sig);
  arrow(ctx, x3l, gy + gh - 14, x3r, gy + gh - 14, { color: B, lw: 1.6, head: 7, double: true });
  text(ctx, '±3σ = ±0,030 V', (x3l + x3r) / 2, gy + gh - 22, { size: 9.2, family: 'mono', weight: 600, color: B, align: 'center' });
  // x ekseni etiketleri
  [4.95, 5.0, 5.05].forEach((v) => text(ctx, v.toFixed(2), mapX(v), gy + gh + 20, { size: 9.2, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' }));
  // canlı örnek noktası
  const vv = mu + sig * 2.2 * Math.sin(t * 1.2);
  glowDot(ctx, mapX(vv), gy + gh - 4, 4, A, 12, 0.95);

  // Sağ: Cpk kartı ve rapor
  H.resultBox(ctx, 910, 222, 600, 116, 'SÜREÇ YETERLİLİK İNDEKSİ', 'Cpk = 1,67', { color: G, accent: A, sub: 'min(USL−μ, μ−LSL)/(3σ) = 0,05 / 0,03 = 1,667' });
  H.readout(ctx, 910, 352, 190, 84, 'USL', '5,05 V', { color: R, sub: 'üst sınır', size: 19 });
  H.readout(ctx, 1112, 352, 190, 84, 'LSL', '4,95 V', { color: R, sub: 'alt sınır', size: 19 });
  H.readout(ctx, 1314, 352, 196, 84, 'σ', '10 mV', { color: B, sub: 'standart sapma', size: 19 });

  // Rapor / CSV paneli
  const sc = H.screen(ctx, 910, 452, 600, 174, { label: 'RAPOR · PARTİ ÖZETİ', sub: 'CSV + veri tabanı', color: G, cols: 0, rows: 0, grid: false });
  const rws = [
    ['Parti', 'A17 · 1000 adet'],
    ['Verim', '%99,73 (±3σ)'],
    ['Cpk', '1,67 · hedef ≥ 1,33'],
    ['Altın cihaz', '✓ doğrulandı'],
  ];
  rws.forEach((r, i) => {
    const y = sc.y + 26 + i * 30;
    text(ctx, r[0], sc.x + 12, y, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,226,246,0.58)' });
    text(ctx, r[1], sc.x + sc.w - 12, y, { size: 10.5, family: 'mono', weight: 700, color: i === 3 ? G : '#f4f8fd', align: 'right' });
    line(ctx, sc.x + 10, y + 10, sc.x + sc.w - 10, y + 10, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  });
  // akan log satırları
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.2 + i / 4, 1);
    glowDot(ctx, 100 + s * 770, 606, 2.4, withAlpha(G, 0.65), 8, Math.sin(s * Math.PI) * 0.6);
  }
  text(ctx, 'zaman damgası · cihaz kimliği · ayar · yazılım sürümü kayda eklenir', 114, 636, { size: 10.4, family: 'mono', color: 'rgba(214,232,248,0.64)' });
  // alt kartlar
  const cards = [
    { l: 'KAYIT', v: 'CSV + zaman damgası', s: 'her ölçüm izlenebilir', c: B },
    { l: 'Cpk YORUMU', v: '≥ 1,33 yeterli · 1,67 mükemmel', s: 'süreç merkezde ve dar', c: G },
    { l: 'ALTIN CİHAZ', v: 'günlük doğrulama', s: 'sistemin kalibre kaldığını kanıtlar', c: A },
  ];
  cards.forEach((c, i) => {
    const x = 90 + i * 358;
    panel(ctx, x, 606, 340, 74, { r: 12, fill: 'rgba(9,15,27,0.82)', stroke: withAlpha(c.c, 0.26), lw: 1 });
    text(ctx, c.l, x + 14, 628, { size: 9.6, family: 'mono', weight: 700, color: withAlpha(c.c, 0.9), ls: 0.6 });
    text(ctx, c.v, x + 14, 652, { size: 15, family: 'mono', weight: 700, color: '#f4f8fd' });
    text(ctx, c.s, x + 14, 670, { size: 9.2, family: 'body', color: 'rgba(206,226,246,0.55)' });
  });
}

export function renderCh11(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
