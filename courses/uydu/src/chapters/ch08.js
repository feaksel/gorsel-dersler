// Bölüm 08 — TT&C ve Uçuş Yazılımı (4 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- s1 Telemetri ------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Telemetri: Uydunun Nabzı', 'Sıcaklık, gerilim, akım, tutum ve arıza sayaçları CCSDS paketleriyle yer istasyonuna akar.');
  // Sol: paket akışı
  const L = { x: 70, y: 186, w: 720, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'TELEMETRİ PAKETLERİ · UYDU → YER', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const sx = 170, sy = 286;
  O.drawSat(ctx, sx, sy, 0.96, { color: a, color2: b, rot: -0.3, t });
  D.tag(ctx, sx, sy - 62, 'UYDU · OBC', { color: '#07101a', bg: a, size: 10.6, weight: 700, upper: false });
  const gx = 584, gy = 512;
  O.drawDish(ctx, gx, gy, 1.22, { color: b, color2: a, rot: -0.8 });
  D.tag(ctx, gx - 4, gy + 58, 'YER İSTASYONU', { color: '#06131c', bg: b, size: 10.6, weight: 700, upper: false });
  // Eğri link
  const bez = (s) => { const m = 1 - s; return [m * m * (sx + 28) + 2 * m * s * 420 + s * s * (gx - 22), m * m * (sy + 22) + 2 * m * s * 378 + s * s * (gy - 48)]; };
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.26); ctx.lineWidth = 1.6; ctx.setLineDash([4, 7]); ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const p = bez(i / 40); if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
  ctx.stroke(); ctx.restore();
  // Paketler (renkli başlık + veri bloğu)
  for (let k = 0; k < 5; k++) {
    const s = mod(t * 0.24 + k / 5, 1);
    const p = bez(s);
    const fade = Math.min(1, s * 8, (1 - s) * 8);
    ctx.save(); ctx.globalAlpha = fade;
    ctx.translate(p[0], p[1]); ctx.rotate(-0.05 - s * 0.32);
    D.roundRect(ctx, -24, -8, 16, 16, 4); ctx.fillStyle = b; ctx.fill();
    D.roundRect(ctx, -7, -8, 32, 16, 4); ctx.fillStyle = withAlpha(a, 0.75); ctx.fill();
    ctx.restore();
  }
  // Sinyal yayları
  for (let i = 0; i < 3; i++) {
    const ph = mod(t * 0.8 + i / 3, 1);
    D.circle(ctx, gx - 4, gy - 40, 10 + ph * 34, { stroke: withAlpha(b, (1 - ph) * 0.35), lw: 1.5 });
  }
  D.text(ctx, 'taşıyıcı + alt taşıyıcı · 9 600 baud · BPSK', L.x + L.w - 24, L.y + 58, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'right' });
  D.text(ctx, 'her paket: 6 bayt başlık + veri + CRC', L.x + L.w - 24, L.y + 78, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  // Alt: paket yapısı görseli
  D.panel(ctx, L.x + 24, L.y + 408, L.w - 48, 112, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  D.text(ctx, 'CCSDS UZAY PAKETİ · 6 BAYT BAŞLIK', L.x + 40, L.y + 432, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const segs = [
    { l: 'versiyon + tip', w: 64, c: '#8fb4ff' }, { l: 'APID', w: 92, c: '#5ad7e8' },
    { l: 'sekans', w: 92, c: '#6c8cff' }, { l: 'uzunluk', w: 82, c: '#a78bfa' },
    { l: 'veri alanı (0–65 535 B)', w: 244, c: '#f6b64e' }, { l: 'CRC', w: 58, c: '#6ee7a8' },
  ];
  let sxp = L.x + 40;
  segs.forEach((sg, i) => {
    D.roundRect(ctx, sxp, L.y + 448, sg.w - 3, 32, 7); ctx.fillStyle = withAlpha(sg.c, 0.24 + 0.1 * Math.sin(t * 2 + i)); ctx.fill();
    ctx.strokeStyle = withAlpha(sg.c, 0.5); ctx.lineWidth = 1.2; ctx.stroke();
    D.text(ctx, sg.l, sxp + (sg.w - 3) / 2, L.y + 468, { size: 8.4, family: 'mono', weight: 600, color: sg.c, align: 'center', maxWidth: sg.w - 8 });
    sxp += sg.w;
  });
  D.text(ctx, 'APID her alt sistemi ayırt eder (EPS, AOCS, OBC, yük…) · sekans sayacı kayıp paketi yakalar', L.x + 40, L.y + 502, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.6)' });

  // Sağ panel: canlı telemetri panosu
  const P = { x: 820, y: 178, w: 720, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'CANLI TELEMETRİ PANOSU', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const tiles = [
    { l: 'BATARYA', v: `${(7.42 + 0.03 * Math.sin(t * 0.7)).toFixed(2)} V`, s: 'şarj %86 · 3S Li-iyon', c: '#6ee7a8', ph: 0.62 },
    { l: 'SICAKLIK', v: `${(23.4 + 1.3 * Math.sin(t * 0.5)).toFixed(1)} °C`, s: 'yük kartı · sınır −20…+60', c: '#f6b64e', ph: 0.46 },
    { l: 'GÜNEŞ GÜCÜ', v: `${(17.8 + 0.5 * Math.sin(t * 0.8)).toFixed(1)} W`, s: 'panel akımı 2,85 A', c: '#ffb454', ph: 0.72 },
    { l: 'TUTUM HATASI', v: `${(0.12 + 0.05 * Math.sin(t * 0.6)).toFixed(2)}°`, s: 'yıldız izleyici kilitli', c: b, ph: 0.2 },
    { l: 'MOD', v: 'NOMINAL', s: 'görev modu 3', c: '#6c8cff', ph: 0.9 },
    { l: 'BELLEK', v: '%41', s: 'yedekli depolama', c: '#a78bfa', ph: 0.41 },
  ];
  tiles.forEach((tl, i) => {
    const xx = P.x + 24 + (i % 2) * 340, yy = P.y + 58 + Math.floor(i / 2) * 108;
    D.panel(ctx, xx, yy, 326, 94, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(tl.c, 0.22), r: 13 });
    D.text(ctx, tl.l, xx + 16, yy + 22, { size: 9.4, family: 'mono', weight: 600, color: withAlpha(tl.c, 0.86), ls: 0.7 });
    D.text(ctx, tl.v, xx + 16, yy + 56, { size: 25, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.5 });
    D.text(ctx, tl.s, xx + 16, yy + 78, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    // sparkline
    const spW = 106, spX = xx + 204, spY = yy + 30;
    D.plot(ctx, (uu) => Math.sin(uu * 9 + t * (1.2 + i * 0.2)) * 0.5 * (0.6 + 0.4 * Math.sin(uu * 3 + i)), { x: spX, y: spY + 16, w: spW, amp: 14, color: tl.c, lw: 1.7, samples: 70 });
    D.roundRect(ctx, spX, yy + 64, spW, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, spX, yy + 64, spW * tl.ph, 6, 3); ctx.fillStyle = withAlpha(tl.c, 0.8); ctx.fill();
  });
  // Alt not
  const noteY = P.y + 396;
  const logLines = [
    '00:14:22  EPS   V_bat=7,42 V  I_sa=2,85 A  T_bat=12,1 °C',
    '00:14:23  AOCS  q=[0,12° 0,04° −0,02°]  star=OK',
    '00:14:24  OBC   mode=NOMINAL  mem=41%  wdg=OK',
    '00:14:25  RADIO RSSI=−112 dBm  lock=YES  ber=0',
  ];
  D.panel(ctx, P.x + 24, noteY, P.w - 48, 132, { fill: 'rgba(4,8,16,0.6)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'ÇÖZÜLMÜŞ PAKET AKIŞI', P.x + 40, noteY + 24, { size: 9.4, family: 'mono', weight: 600, color: b, ls: 0.8 });
  logLines.forEach((ln, i) => {
    const active = Math.floor(t * 0.8) % 4 === i;
    D.text(ctx, ln, P.x + 40, noteY + 50 + i * 22, { size: 10.6, family: 'mono', color: active ? '#f6f9fd' : 'rgba(206,222,244,0.52)' });
  });
  D.text(ctx, 'Beklenmedik sıçrama = arızanın erken uyarısı', P.x + 26, P.y + 548, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.6)' });
}

// --- s2 Telekomut ------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Telekomut: Doğru İşaret, Doğru Yetki', 'Her komut çerçeve, CRC, kimlik ve aralık denetiminden geçer; geçersiz olan reddedilir.');
  // Sol: doğrulama kapıları
  const L = { x: 70, y: 186, w: 760, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'TELEKOMUT DOĞRULAMA ZİNCİRİ', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const gates = [
    { t: 'ÇERÇEVE + CRC', s: 'bit hataları?', c: '#8fb4ff' },
    { t: 'KİMLİK DOĞRULAMA', s: 'yetkili kaynak?', c: '#5ad7e8' },
    { t: 'ARALIK / İŞLEM', s: 'değer güvenli mi?', c: '#6c8cff' },
    { t: 'UYGULA', s: 'AC/NACK + günlük', c: '#6ee7a8' },
  ];
  const cyc = mod(t / 8, 1);
  // Gelen paketler (3 tür: geçerli, bozuk CRC, yetkisiz)
  const kinds = [
    { ok: true, failAt: -1, l: 'ARM_SAFE_MODE' },
    { ok: false, failAt: 0, l: 'CRC HATASI' },
    { ok: false, failAt: 1, l: 'YETKİSİZ' },
  ];
  const pass = ease.inOutCubic(clamp((cyc - 0.05) / 0.8, 0, 1));
  gates.forEach((g, i) => {
    const y = L.y + 74 + i * 108;
    const reached = pass * 4 >= i - 0.35;
    D.panel(ctx, L.x + 44, y, L.w - 88, 78, { fill: reached ? D.mix('#0a1222', g.c, 0.1) : 'rgba(255,255,255,0.026)', stroke: withAlpha(g.c, reached ? 0.45 : 0.14), r: 14 });
    D.circle(ctx, L.x + 82, y + 39, 17, { fill: withAlpha(g.c, 0.18), stroke: withAlpha(g.c, 0.6), lw: 1.6 });
    D.text(ctx, `0${i + 1}`, L.x + 82, y + 44, { size: 11, family: 'mono', weight: 700, color: g.c, align: 'center' });
    D.text(ctx, g.t, L.x + 112, y + 34, { size: 15, family: 'display', weight: 600, color: reached ? '#f6f9fd' : 'rgba(232,242,254,0.66)' });
    D.text(ctx, g.s, L.x + 112, y + 56, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    if (i < gates.length - 1) D.arrow(ctx, L.x + 82, y + 82, L.x + 82, y + 102, { color: withAlpha(g.c, 0.45), lw: 1.8, head: 6 });
  });
  // Geçerli paket (yeşil) ve red paketleri
  const pktY = lerp(L.y + 54, L.y + 74 + 3 * 108 + 20, pass);
  const mainOk = cyc < 0.88;
  D.glowDot(ctx, L.x + 82, pktY, 6, mainOk ? '#6ee7a8' : '#ff9b6a', 14, 1);
  D.tag(ctx, L.x + 112, pktY, mainOk ? 'CMD: SET_HEATER(ON) · doğrulandı' : 'REDDEDİLDİ → olay günlüğü', {
    color: mainOk ? '#062014' : '#2a0c0c', bg: mainOk ? '#6ee7a8' : '#ff9b6a', size: 10.4, weight: 700, upper: false,
  });
  // Red yolları
  D.panel(ctx, L.x + 510, L.y + 342, 208, 72, { fill: 'rgba(255,107,122,0.07)', stroke: 'rgba(255,107,122,0.35)', r: 12 });
  D.text(ctx, '✕ RED', L.x + 526, L.y + 368, { size: 15, family: 'mono', weight: 700, color: '#ff8f9e' });
  D.text(ctx, 'CRC / yetki hatası', L.x + 526, L.y + 392, { size: 10, family: 'mono', color: 'rgba(255,190,198,0.8)' });
  D.arrow(ctx, L.x + 300, L.y + 392, L.x + 506, L.y + 378, { color: 'rgba(255,143,158,0.5)', lw: 1.6, head: 7, dash: [4, 5] });
  // Alt not
  D.text(ctx, 'Komut paketi: başlık + komut kodu + parametre + sayaç + CRC / MAC', L.x + 24, L.y + 508, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ panel
  const P = { x: 860, y: 178, w: 680, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'İKİ ADIMLI KRİTİK KOMUT (ARM → EXECUTE)', P.x + 26, P.y + 34, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const stepOn = cyc < 0.45 ? 0 : 1;
  const steps = [
    { t: 'ARM · komut kilidi aç', s: 'hedef seçilir, yetki doğrulanır, zaman penceresi açılır', c: '#5ad7e8' },
    { t: 'EXECUTE · komutu uygula', s: 'sayaç + hedef eşleşirse yürütülür; ACK döner', c: '#6ee7a8' },
  ];
  steps.forEach((st, i) => {
    const y = P.y + 58 + i * 86, on = i <= stepOn;
    D.panel(ctx, P.x + 24, y, P.w - 48, 72, { fill: on ? D.mix('#0a1222', st.c, 0.1) : 'rgba(255,255,255,0.026)', stroke: withAlpha(st.c, on ? 0.45 : 0.15), r: 13 });
    D.circle(ctx, P.x + 52, y + 36, 12, { fill: on ? withAlpha(st.c, 0.3) : 'rgba(255,255,255,0.07)', stroke: withAlpha(st.c, 0.6), lw: 1.4 });
    if (on) D.text(ctx, '✓', P.x + 52, y + 41, { size: 12, family: 'mono', weight: 700, color: st.c, align: 'center' });
    D.text(ctx, st.t, P.x + 76, y + 30, { size: 14, family: 'display', weight: 600, color: on ? '#f6f9fd' : 'rgba(232,242,254,0.6)' });
    D.text(ctx, st.s, P.x + 76, y + 52, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.56)', maxWidth: P.w - 140 });
  });
  // Komut günlüğü
  const logY = P.y + 246;
  D.panel(ctx, P.x + 24, logY, P.w - 48, 184, { fill: 'rgba(4,8,16,0.6)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'OLAY GÜNLÜĞÜ (UYDU)', P.x + 40, logY + 24, { size: 9.4, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const logs = [
    ['14:02:10', 'TC 0x41 SET_HEATER(ON)', 'KABUL', '#6ee7a8'],
    ['14:02:11', 'TC 0x41 ACK', 'GÖNDERİLDİ', b],
    ['14:03:02', 'TC 0x77 (bozuk CRC)', 'RED', '#ff8f9e'],
    ['14:03:44', 'TC 0x52 (yetkisiz kaynak)', 'RED', '#ff8f9e'],
    ['14:04:15', 'TC 0x42 ARM_SAFE_MODE', 'KABUL', '#6ee7a8'],
  ];
  logs.forEach((lg, i) => {
    const yy = logY + 50 + i * 25;
    const hl = Math.floor(mod(t * 0.5, 5)) === i;
    D.text(ctx, lg[0], P.x + 40, yy, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.45)' });
    D.text(ctx, lg[1], P.x + 112, yy, { size: 10.4, family: 'mono', color: hl ? '#f6f9fd' : 'rgba(226,238,252,0.72)' });
    D.text(ctx, lg[2], P.x + P.w - 40, yy, { size: 10.2, family: 'mono', weight: 700, color: lg[3], align: 'right' });
  });
  // Alt açıklama
  D.panel(ctx, P.x + 24, P.y + 448, P.w - 48, 88, { fill: 'rgba(108,140,255,0.07)', stroke: withAlpha(a, 0.26), r: 13 });
  D.text(ctx, 'NEDEN BU KADAR SIKI?', P.x + 42, P.y + 476, { size: 9.8, family: 'mono', weight: 600, color: a, ls: 0.8 });
  D.paragraph(ctx, 'Yanlış veya yetkisiz bir komut yükü kapatabilir, ısıtıcıyı yakabilir ya da uyduyu kaybettirebilir. Uydu yalnızca beklediği, biçimi ve yetkisi doğrulanmış komutları yürütür.', P.x + 42, P.y + 498, P.w - 84, { size: 11.4, weight: 500, color: 'rgba(220,232,247,0.8)', lh: 1.45, maxLines: 3 });
}

// --- s3 FDIR -----------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('FDIR: Arızayı Fark Et, Güvenli Moda Geç', 'Algıla → yalıt → kurtar: bellek hatası veya sensör arızası uyduyu kaybettirmeden yönetilir.');
  const cyc = mod(t / 16, 1);
  // Aşama: 0-0.28 NOMINAL, 0.28-0.36 GEÇİŞ, 0.36-0.62 SAFE, 0.62-0.82 RECOVERY, 0.82-1 NOMINAL
  const phase = cyc < 0.28 ? 'NOMINAL' : cyc < 0.36 ? 'FAULT' : cyc < 0.62 ? 'SAFE' : cyc < 0.82 ? 'RECOVERY' : 'NOMINAL';
  const faultOn = cyc >= 0.24 && cyc < 0.4;

  // Sol: durum makinesi + bellek
  const L = { x: 70, y: 186, w: 750, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'FDIR DURUM MAKİNESİ', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const states = [
    { id: 'NOMINAL', x: L.x + 110, y: L.y + 92, w: 220, c: '#6ee7a8', sub: 'görev normal' },
    { id: 'SAFE', x: L.x + 420, y: L.y + 92, w: 220, c: '#f6b64e', sub: 'yükler kapalı · güneşe dönük' },
    { id: 'RECOVERY', x: L.x + 265, y: L.y + 300, w: 220, c: '#5ad7e8', sub: 'yer komutuyla adım adım' },
  ];
  // Oklar
  D.arrow(ctx, states[0].x + 226, states[0].y + 42, states[1].x - 6, states[1].y + 42, { color: 'rgba(255,155,106,0.65)', lw: 2, head: 8 });
  D.text(ctx, 'arıza eşiği', (states[0].x + 226 + states[1].x) / 2, states[0].y + 26, { size: 9.6, family: 'mono', color: '#ffb18c', align: 'center' });
  D.arrow(ctx, states[1].x + 70, states[1].y + 96, states[2].x + 170, states[2].y - 4, { color: 'rgba(90,215,232,0.65)', lw: 2, head: 8, curve: 0.1 });
  D.arrow(ctx, states[2].x + 30, states[2].y - 4, states[0].x + 150, states[0].y + 96, { color: 'rgba(110,231,168,0.65)', lw: 2, head: 8, curve: -0.1 });
  states.forEach((st) => {
    const active = phase === st.id || (phase === 'FAULT' && st.id === 'NOMINAL');
    D.panel(ctx, st.x, st.y, st.w, 84, {
      fill: active ? D.mix('#0a1222', st.c, 0.16 + 0.05 * Math.sin(t * 5)) : 'rgba(255,255,255,0.028)',
      stroke: withAlpha(st.c, active ? 0.75 : 0.22), r: 14, shadow: active,
    });
    D.text(ctx, st.id, st.x + 18, st.y + 32, { size: 17, family: 'mono', weight: 700, color: active ? st.c : 'rgba(232,242,254,0.7)' });
    D.text(ctx, st.sub, st.x + 18, st.y + 58, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)', maxWidth: st.w - 32 });
    if (active) D.circle(ctx, st.x + st.w - 20, st.y + 20, 5, { fill: st.c, alpha: 0.5 + 0.5 * Math.sin(t * 6) });
  });
  // Bellek ızgarası (SEU)
  const mx = L.x + 44, my = L.y + 412;
  D.text(ctx, 'BELLEK: ECC + DENETİM TARAMASI', mx, my - 12, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.7 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 18; c++) {
    const xx = mx + c * 34, yy = my + r * 30;
    const flip = faultOn && r === 1 && c === 9;
    D.roundRect(ctx, xx, yy, 28, 22, 4);
    ctx.fillStyle = flip ? 'rgba(255,107,122,0.8)' : ((r * 18 + c) % 7 === 0 ? 'rgba(90,215,232,0.28)' : 'rgba(255,255,255,0.055)');
    ctx.fill();
    if (flip) D.text(ctx, '✕', xx + 14, yy + 16, { size: 12, family: 'mono', weight: 700, color: '#fff', align: 'center' });
  }
  D.text(ctx, faultOn ? 'SEU: 1 bit çevrildi → ECC düzeltmeye çalışıyor' : 'bellek taraması: 0 hata', mx + 600, my + 82, { size: 10.2, family: 'mono', weight: 600, color: faultOn ? '#ff9c9c' : 'rgba(110,231,168,0.8)', align: 'right' });

  // Sağ panel: telemetri + günlük
  const P = { x: 850, y: 178, w: 690, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'TELEMETRİ: BATARYA GERİLİMİ ve SICAKLIK', P.x + 26, P.y + 34, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const gx = P.x + 66, gy = P.y + 62, gw = P.w - 100, gh = 190;
  D.panel(ctx, gx - 36, gy - 12, gw + 52, gh + 48, { fill: 'rgba(4,8,16,0.5)', stroke: 'rgba(255,255,255,0.06)', r: 14 });
  D.line(ctx, gx, gy + gh * 0.36, gx + gw, gy + gh * 0.36, { color: 'rgba(255,107,122,0.5)', lw: 1.2, dash: [5, 5] });
  D.text(ctx, 'eşik 3,10 V', gx + gw, gy + gh * 0.36 - 7, { size: 9.2, family: 'mono', color: '#ff9c9c', align: 'right' });
  const curve = (uu) => {
    const ph = mod(uu - 0.02, 1);
    if (ph < 0.24) return 0.18 + 0.03 * Math.sin(uu * 40);
    if (ph < 0.36) return lerp(0.18, 0.66, (ph - 0.24) / 0.12);
    if (ph < 0.62) return 0.66 + 0.03 * Math.sin(uu * 30);
    if (ph < 0.82) return lerp(0.66, 0.2, (ph - 0.62) / 0.2);
    return 0.18 + 0.02 * Math.sin(uu * 20);
  };
  const pts = [];
  for (let i = 0; i <= 120; i++) pts.push([gx + (i / 120) * gw, gy + gh - curve(i / 120) * gh]);
  D.polygon(ctx, pts, { fill: null, closed: false, stroke: b, lw: 2.6 });
  const cNow = curve(mod(cyc, 1));
  D.glowDot(ctx, gx + mod(cyc, 1) * gw, gy + gh - cNow * gh, 4.6, '#fff', 12, 1);
  D.text(ctx, 'voltaj düşüşü → FDIR güvenli moda geçirir, yük azaltınca toparlanır', P.x + 26, P.y + 318, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  // Durum özeti ve log
  const badge = {
    NOMINAL: { l: 'NOMINAL · görev normal', c: '#6ee7a8' }, FAULT: { l: 'ARIZA ALGILANDI · yalıtılıyor', c: '#ff9b6a' },
    SAFE: { l: 'SAFE MODE · güneşe dönük, yük kapalı', c: '#f6b64e' }, RECOVERY: { l: 'RECOVERY · yer komutuyla geri dönüş', c: '#5ad7e8' },
  }[phase];
  D.panel(ctx, P.x + 24, P.y + 350, P.w - 48, 68, { fill: D.mix('#0a1222', badge.c, 0.12), stroke: withAlpha(badge.c, 0.45), r: 14 });
  D.text(ctx, 'AKTİF DURUM', P.x + 42, P.y + 374, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.8 });
  D.text(ctx, badge.l, P.x + 42, P.y + 402, { size: 18, family: 'display', weight: 600, color: badge.c });
  D.circle(ctx, P.x + P.w - 58, P.y + 384, 7, { fill: badge.c, alpha: 0.5 + 0.5 * Math.sin(t * 6) });
  // Olay günlüğü (aşamaya göre satırlar)
  const events = cyc < 0.26 ? [['sistem başlatıldı', '#6ee7a8'], ['tüm sensörler OK', '#6ee7a8']]
    : cyc < 0.4 ? [['SEU: bellek bit 1→0 (ECC düzeltemedi)', '#ff9b6a'], ['eşik aşıldı → yalıtım başladı', '#ffb18c']]
    : cyc < 0.62 ? [['güvenli moda geçildi', '#f6b64e'], ['yükler kapatıldı · paneller güneşe döndü', '#ffd166'], ['telemetri bekleniyor', 'rgba(226,238,252,0.8)']]
    : cyc < 0.82 ? [['yer ekibi komutu doğruladı', '#5ad7e8'], ['yedek hat devrede · yük kademeli açılıyor', '#8fd3ff']]
    : [['RECOVERY tamamlandı', '#6ee7a8'], ['mod NOMINAL · günlük kaydedildi', '#6ee7a8']];
  D.text(ctx, 'FDIR OLAY GÜNLÜĞÜ', P.x + 28, P.y + 448, { size: 9.4, family: 'mono', weight: 600, color: b, ls: 0.8 });
  events.forEach((ev, i) => {
    D.circle(ctx, P.x + 36, P.y + 472 + i * 26, 3.2, { fill: ev[1] });
    D.text(ctx, ev[0], P.x + 50, P.y + 476 + i * 26, { size: 11.4, family: 'mono', color: ev[1] });
  });
}

// --- s4 Uçuş yazılımı --------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Uçuş Yazılımı: Zamanlayıcı, Watchdog, Yedeklilik', 'Görevler belirli periyotlarla çalışır; watchdog beslenmezse sistemi sıfırlar, A/B kopya güncellemeyi güvenli kılar.');
  // Sol: RTOS zaman çizelgesi
  const L = { x: 70, y: 186, w: 770, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'RTOS GÖREV ZAMANLAMASI · 1000 ms PENCERE', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const gx = L.x + 150, gw = L.w - 196, gy = L.y + 84, rowH = 62;
  const tasks = [
    { l: 'AOCS', per: 100, dur: 28, c: '#6c8cff', pr: 'öncelik 3' },
    { l: 'TELEMETRİ', per: 500, dur: 46, c: '#5ad7e8', pr: 'öncelik 2' },
    { l: 'YÜK İŞLEME', per: 1000, dur: 120, c: '#f6b64e', pr: 'öncelik 1' },
    { l: 'WATCHDOG', per: 100, dur: 8, c: '#6ee7a8', pr: 'besleme' },
    { l: 'FDIR', per: 100, dur: 14, c: '#ff9b6a', pr: 'izleme' },
  ];
  // zaman ekseni
  [0, 250, 500, 750, 1000].forEach((ms) => {
    const xx = gx + (ms / 1000) * gw;
    D.line(ctx, xx, gy - 18, xx, gy + tasks.length * rowH + 6, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    D.text(ctx, `${ms}`, xx, gy - 26, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'center' });
  });
  tasks.forEach((tk, r) => {
    const y = gy + r * rowH;
    D.text(ctx, tk.l, L.x + 24, y + 24, { size: 11.4, family: 'mono', weight: 700, color: tk.c });
    D.text(ctx, tk.pr, L.x + 24, y + 42, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.48)' });
    D.line(ctx, gx, y + 52, gx + gw, y + 52, { color: 'rgba(255,255,255,0.04)', lw: 1 });
    const offset = tk.l === 'TELEMETRİ' ? 0 : tk.l === 'YÜK İŞLEME' ? 0 : 0;
    for (let ms = offset; ms < 1000; ms += tk.per) {
      const x = gx + ((ms + 4) / 1000) * gw, w = Math.max(5, (tk.dur / 1000) * gw);
      D.roundRect(ctx, x, y + 10, w, 26, 5);
      ctx.fillStyle = withAlpha(tk.c, 0.3 + 0.65 * (tk.l === 'AOCS' ? 0.9 : 0.62) * (0.85 + 0.15 * Math.sin(t * 2 + ms)));
      ctx.fill();
      ctx.strokeStyle = withAlpha(tk.c, 0.5); ctx.lineWidth = 1; ctx.stroke();
    }
  });
  // Canlı tarama çizgisi
  const pos = mod(t * 0.35, 1);
  const px = gx + pos * gw;
  D.line(ctx, px, gy - 18, px, gy + tasks.length * rowH, { color: 'rgba(255,255,255,0.55)', lw: 1.4 });
  D.glowDot(ctx, px, gy - 18, 4, '#fff', 10, 0.9);
  // CPU yükü
  const cpu = 38 + 4 * Math.sin(t * 1.3);
  const by = L.y + 428;
  D.panel(ctx, L.x + 24, by, L.w - 48, 90, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 13 });
  D.text(ctx, 'İŞLEMCİ YÜKÜ', L.x + 42, by + 26, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.8 });
  D.text(ctx, `%${cpu.toFixed(0)}`, L.x + 42, by + 62, { size: 26, family: 'display', weight: 600, color: '#f5f9fe' });
  D.roundRect(ctx, L.x + 128, by + 44, L.w - 190, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  D.roundRect(ctx, L.x + 128, by + 44, (L.w - 190) * (cpu / 100), 14, 7); ctx.fillStyle = b; ctx.fill();
  D.text(ctx, 'deterministik periyotlar · öncelikli zamanlayıcı · sabit bellek tamponları', L.x + 128, by + 76, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)' });

  // Sağ üst: A/B bank
  const R = { x: 866, y: 178, w: 674, h: 274 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'YÖRÜNGEDE YAZILIM GÜNCELLEME · A/B KOPYA', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const prog = mod(t / 12, 1);
  const banks = [
    { l: 'BANK A · AKTİF', s: 'v2.4.1 çalışıyor', fill: 1, c: '#6ee7a8', x: R.x + 26 },
    { l: 'BANK B · PASİF', s: prog < 0.65 ? `yeni imaj yükleniyor %${Math.round(prog / 0.65 * 100)}` : prog < 0.85 ? 'sağlama toplamı doğrulanıyor' : 'açılış için hazır', fill: clamp(prog / 0.65, 0, 1), c: prog > 0.85 ? '#5ad7e8' : '#f6b64e', x: R.x + 344 },
  ];
  banks.forEach((bk) => {
    D.panel(ctx, bk.x, R.y + 54, 304, 108, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(bk.c, 0.32), r: 13 });
    D.text(ctx, bk.l, bk.x + 16, R.y + 82, { size: 11.4, family: 'mono', weight: 700, color: bk.c });
    D.text(ctx, bk.s, bk.x + 16, R.y + 106, { size: 11, family: 'mono', color: 'rgba(226,238,252,0.8)' });
    D.roundRect(ctx, bk.x + 16, R.y + 128, 272, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, bk.x + 16, R.y + 128, Math.max(4, 272 * bk.fill), 12, 6); ctx.fillStyle = withAlpha(bk.c, 0.85); ctx.fill();
    D.text(ctx, bk.fill >= 1 ? (bk.l.includes('AKTİF') ? 'imzalı · çalışıyor' : 'hazır') : 'yazılıyor…', bk.x + 288, R.y + 150, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  });
  D.arrow(ctx, R.x + 334, R.y + 108, R.x + 342, R.y + 108, { color: 'rgba(255,255,255,0.35)', lw: 1.6, head: 6 });
  D.text(ctx, 'yeni imaj doğrulanmadan aktif bankaya dokunulmaz; açılış başarısızsa watchdog eski banka döner.', R.x + 26, R.y + 196, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.64)' });
  D.text(ctx, `imza: Ed25519 · paket boyutu 48 kB · deneme 2/3`, R.x + 26, R.y + 226, { size: 10.4, family: 'mono', color: b });
  D.text(ctx, 'Uçuş yazılımı yer benzeri donanımda (HIL) milyonlarca döngü test edilir.', R.x + 26, R.y + 252, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.52)' });

  // Sağ alt: watchdog + heartbeat
  const B = { x: 866, y: 474, w: 674, h: 266 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'WATCHDOG ve KALP ATIŞI', B.x + 24, B.y + 30, { size: 10.6, family: 'mono', weight: 600, color: '#6ee7a8', ls: 1.1 });
  const wcx = B.x + 104, wcy = B.y + 146, wr = 62;
  const wd = mod(t, 3) / 3;
  D.circle(ctx, wcx, wcy, wr, { stroke: 'rgba(255,255,255,0.12)', lw: 8 });
  ctx.save();
  ctx.strokeStyle = wd > 0.78 ? '#ff9b6a' : '#6ee7a8'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(wcx, wcy, wr, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - wd)); ctx.stroke();
  ctx.restore();
  D.text(ctx, wd > 0.78 ? 'BESLE!' : 'BESLENDİ', wcx, wcy + 4, { size: 12, family: 'mono', weight: 700, color: wd > 0.78 ? '#ffb18c' : '#6ee7a8', align: 'center' });
  D.text(ctx, '500 ms', wcx, wcy + 24, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  // Heartbeat trace
  const hx = B.x + 202, hw = B.w - 232, hy = B.y + 130;
  D.panel(ctx, hx - 10, hy - 60, hw + 20, 118, { fill: 'rgba(4,8,16,0.6)', stroke: 'rgba(255,255,255,0.06)', r: 12 });
  D.text(ctx, 'ANA DÖNGÜ NABZI', hx + 4, hy - 36, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.7 });
  D.plot(ctx, (uu) => {
    const ph = mod(uu * 3 + t * 0.9, 1);
    if (ph < 0.08) return -0.8 * Math.sin(ph / 0.08 * Math.PI);
    if (ph < 0.16) return 0.9 * Math.sin((ph - 0.08) / 0.08 * Math.PI);
    return 0.04 * Math.sin(uu * 40 + t * 3);
  }, { x: hx + 12, y: hy + 8, w: hw - 24, amp: 30, color: '#6ee7a8', lw: 2.2, samples: 200, glow: 10 });
  D.text(ctx, 'her 500 ms içinde en az bir kez beslenmezse donanım watchdog işlemciyi sıfırlar.', B.x + 24, B.y + 240, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
