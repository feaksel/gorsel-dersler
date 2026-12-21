// Bölüm 00 — Radyoyu Yazılımla Yapmak (3 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: Antenden Bit'e ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, "Antenden Bit'e: Yeni Bir Radyo", 'Sinyal antene yakın sayısallaşır; gerisi kod olur.');
  const y = 300, h = 92;
  const blocks = [
    { x: 60, w: 168, title: 'ANTEN', sub: 'RF dalga → µV', c: COL.cyan },
    { x: 246, w: 196, title: 'FİLTRE + LNA', sub: 'bant seçimi, kazanç', c: COL.cyan },
    { x: 460, w: 176, title: 'ADC', sub: 'analog → IQ örnek', c: COL.amber },
  ];
  const sw = [
    { x: 700, w: 182, title: 'DDC', sub: 'NCO + FIR + ↓M', c: COL.violet },
    { x: 900, w: 190, title: 'DEMODÜLATÖR', sub: 'AM · FM · PSK · QAM', c: COL.violet },
    { x: 1108, w: 176, title: 'ÇIKTI', sub: 'ses · bit · paket', c: COL.green },
  ];
  // Yazılım bölgesi (kapsayıcı)
  const softA = ep(u, 0.16, 0.30);
  roundRect(ctx, 666, y - 34, 646, h + 68, 22);
  ctx.fillStyle = withAlpha(b, 0.055 + 0.025 * Math.sin(t * 1.6)); ctx.fill();
  ctx.strokeStyle = withAlpha(b, 0.4 * softA); ctx.lineWidth = 1.6; ctx.setLineDash([7, 7]); ctx.lineDashOffset = -t * 18; ctx.stroke(); ctx.setLineDash([]);
  text(ctx, 'YAZILIM — tekrar programlanabilir', 684, y - 46, { size: 11.5, family: 'mono', weight: 700, color: withAlpha(b, 0.9 * softA), ls: 1.3 });
  // bloklar
  blocks.forEach((bl, i) => K.block(ctx, bl.x, y, bl.w, h, { title: bl.title, sub: bl.sub, color: bl.c, t, active: ep(u, 0.02 + i * 0.07, 0.16 + i * 0.07), icon: null }));
  sw.forEach((bl, i) => K.block(ctx, bl.x, y, bl.w, h, { title: bl.title, sub: bl.sub, color: bl.c, t, active: ep(u, 0.2 + i * 0.07, 0.34 + i * 0.07) }));
  // akış çizgileri
  const flows = [[228, 246], [442, 460], [636, 700], [882, 900], [1090, 1108]];
  flows.forEach(([x1, x2], i) => K.flowLine(ctx, x1, y + h / 2, x2, y + h / 2, { color: i < 2 ? a : i === 2 ? COL.amber : i < 4 ? b : COL.green, t, speed: 0.55, dots: 2, size: 3.0 }));
  K.flowLine(ctx, 1284, y + h / 2, 1540, y + h / 2, { color: COL.green, t, speed: 0.45, dots: 3, size: 3 });

  // Sol alt: tek donanım, çok görev — modülasyon uygulamaları döngüsü
  const P = { x: 60, y: 448, w: 720, h: 252 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'TEK DONANIM · ÇOK GÖREV', null, a);
  const apps = [
    { name: 'YAYIN FM', f: '100.0 MHz', span: '2.4 MHz', bw: '200 kHz', col: COL.cyan, tones: [[-0.03, 0.35, 0.8], [0.0, 0.28, 1.0], [0.11, 0.26, 0.9], [0.3, 0.22, 0.55], [0.36, 0.2, 0.45]] },
    { name: 'ADS-B', f: '1090 MHz', span: '2.4 MHz', bw: '2 MHz', col: COL.amber, tones: [[-0.05, 0.1, 0.35], [-0.06, 0.08, 0.4], [0.12, 0.1, 0.4], [0.13, 0.08, 0.42], [0.14, 0.1, 0.38], [0.15, 0.08, 0.4], [0.16, 0.1, 0.36], [0.17, 0.08, 0.4]] },
    { name: 'NOAA APT', f: '137.1 MHz', span: '192 kHz', bw: '34 kHz', col: COL.violet, tones: [[-0.14, 0.3, 0.7], [-0.07, 0.25, 0.85], [0.05, 0.25, 0.75], [0.14, 0.3, 0.65]] },
  ];
  const idx = Math.floor(t / 4.2) % apps.length;
  const cyc = mod(t / 4.2, 1);
  const app = apps[idx];
  // mod çipleri
  apps.forEach((ap, i) => {
    const cw = 150, cx = P.x + 22 + i * (cw + 10);
    const on = i === idx;
    roundRect(ctx, cx, P.y + 46, cw, 34, 10);
    ctx.fillStyle = on ? withAlpha(ap.col, 0.2) : 'rgba(255,255,255,0.04)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(ap.col, 0.7) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, ap.name, cx + cw / 2, P.y + 68, { size: 12.5, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(208,224,246,0.55)', align: 'center', ls: 0.6 });
  });
  // sağ üst uygulama bilgisi
  text(ctx, app.f, P.x + P.w - 22, P.y + 66, { size: 22, family: 'display', weight: 600, color: app.col, align: 'right' });
  // canlı FFT
  const sx = P.x + 54, sy = P.y + 112, sw2 = P.w - 84, sh = 96;
  const N = 256;
  const iq = new Array(N);
  for (let k = 0; k < N; k++) {
    let re = 0, im = 0;
    for (const [f, amp, rate] of app.tones) {
      const ph = TAU * f * k + t * rate * 1.6 + Math.sin(t * 0.7 + k * 0.03) * 0.5;
      re += amp * Math.cos(ph); im += amp * Math.sin(ph);
    }
    re += DSP.gauss(200 + Math.floor(t * 24) * 1.3 + k * 2.1) * 0.08;
    im += DSP.gauss(900 + Math.floor(t * 24) * 1.3 + k * 1.7) * 0.08;
    iq[k] = [re, im];
  }
  const bins = DSP.spectrumDb(iq, { fftSize: N, window: 'hann' });
  K.spectrumAxes(ctx, sx, sy, sw2, sh, { minDb: -80, maxDb: 0, dbStep: 40, color: app.col, fLabels: null, yLabel: 'dB', alpha: 0.9 });
  K.spectrumPlot(ctx, sx, sy, sw2, sh, bins, { minDb: -80, maxDb: 0, color: app.col, lw: 2.2, glow: 12, fillAlpha: 0.22 });
  text(ctx, `Span ${app.span}  ·  kanal ${app.bw}  ·  aynı anten, aynı ADC`, P.x + 22, P.y + P.h - 18, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.55)' });
  // döngü çubuğu
  K.meter(ctx, P.x + 22, P.y + P.h - 12, P.w - 44, 3, cyc, { color: app.col });

  // Sağ alt: gerçek fotoğraf
  K.photoPanel(ctx, 'img/history/rtl-sdr.webp', 804, 448, 360, 252, {
    accent: a, t, badge: 'DONANIM · RTL-SDR', caption: 'RTL-SDR alıcı', credit: 'Foto: Joeceads · CC BY-SA 4.0', alignY: 0.35,
  });
  // Sağ alt yanındaki bilgi kartı
  const Q = { x: 1180, y: 448, w: 360, h: 252 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, {});
  K.panelHead(ctx, Q.x + 20, Q.y + 30, 'NEDEN "YAZILIM TANIMLI"?', null, b);
  const items = [
    ['01', 'Filtre ve demod kodda', 'tek güncellemeyle yeni kip'],
    ['02', 'Aynı IQ kaydı yeniden işlenir', 'deney tekrar edilebilir'],
    ['03', 'Sınır hâlâ fizikte', 'LNA, filtre, ADC ve saat'],
  ];
  items.forEach(([no, tt, ss], i) => {
    const yy = Q.y + 74 + i * 56;
    circle(ctx, Q.x + 32, yy - 5, 13, { fill: withAlpha(i === 2 ? COL.amber : b, 0.16), stroke: withAlpha(i === 2 ? COL.amber : b, 0.5), lw: 1.2 });
    text(ctx, no, Q.x + 32, yy - 1, { size: 10, family: 'mono', weight: 700, color: i === 2 ? COL.amber : b, align: 'center' });
    text(ctx, tt, Q.x + 56, yy - 2, { size: 15, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, ss, Q.x + 56, yy + 17, { size: 11.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  });
}

// ---------- Sahne 2: Kara Kutudan Açık Kaynağa ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Kara Kutudan Açık Kaynağa', 'Sabit donanım zinciri ile yazılımla yeniden kurulan zincir.');
  const L = { x: 60, y: 186, w: 716, h: 470 };
  const R = { x: 824, y: 186, w: 716, h: 470 };
  // Sol: geleneksel
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.amber });
  K.panelHead(ctx, L.x + 24, L.y + 34, 'GELENEKSEL SÜPERHETERODİN', 'Her modülasyon ve kanal için ayrı donanım', COL.amber);
  const hw = [
    ['ANTEN', 'geniş bant'], ['RF FİLTRE', 'sabit bant'], ['MİXER + LO', 'sabit frekans'], ['KRİSTAL IF', 'dar geçiş'], ['DEMOD', 'sabit devre'], ['SES', 'çıkış'],
  ];
  const hwY = L.y + 108, bw = 100, gap = 8;
  hw.forEach(([tt, ss], i) => {
    const x = L.x + 24 + i * (bw + gap);
    const on = mod(t * 0.35 + i * 0.06, 1) < 0.6;
    roundRect(ctx, x, hwY, bw, 78, 12);
    ctx.fillStyle = 'rgba(11,15,25,0.9)'; ctx.fill();
    ctx.strokeStyle = withAlpha(COL.amber, 0.26 + 0.2 * Math.sin(t * 1.4 - i * 0.6)); ctx.lineWidth = 1.3; ctx.stroke();
    text(ctx, tt, x + bw / 2, hwY + 30, { size: 11.5, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
    text(ctx, ss, x + bw / 2, hwY + 50, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'center' });
    if (i < hw.length - 1) K.flowLine(ctx, x + bw, hwY + 39, x + bw + gap, hwY + 39, { color: COL.amber, t, speed: 0.4, dots: 1, size: 2.4, dashed: false, alpha: 0.8 });
  });
  // kilitli kartlar
  const locks = [
    ['Frekans bandı', 'fiziksel kristal filtrenin içinde'],
    ['Demodülatör', 'lehimli devre: AM mi FM mi?'],
    ['Yeni kip', 'yeni kart ya da yeni cihaz'],
  ];
  locks.forEach(([tt, ss], i) => {
    const yy = L.y + 224 + i * 62;
    roundRect(ctx, L.x + 24, yy, L.w - 48, 48, 12);
    ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
    // kilit ikonu
    roundRect(ctx, L.x + 40, yy + 18, 13, 11, 2); ctx.fillStyle = withAlpha(COL.amber, 0.8); ctx.fill();
    ctx.strokeStyle = withAlpha(COL.amber, 0.8); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(L.x + 46.5, yy + 17, 4.5, Math.PI, 0); ctx.stroke();
    text(ctx, tt, L.x + 68, yy + 22, { size: 14.5, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, ss, L.x + 68, yy + 39, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  });
  // Spektrum: sabit kristal filtre
  const fx = L.x + 24, fy = L.y + 408, fw = L.w - 48, fh = 46;
  text(ctx, 'Kristal filtre — yalnızca biri geçer', fx, fy - 4, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  for (let i = 0; i < 9; i++) {
    const bx = fx + i * (fw / 9) + 4, bh = 14 + 22 * Math.exp(-((i - 4) ** 2) / 0.7) * (0.9 + 0.1 * Math.sin(t * 2 + i));
    roundRect(ctx, bx, fy + 52 - bh, fw / 9 - 8, bh, 4);
    ctx.fillStyle = withAlpha(i === 4 ? COL.amber : 'rgba(255,180,80,0.35)', i === 4 ? 0.85 : 0.3); ctx.fill();
  }

  // Sağ: SDR
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 24, R.y + 34, 'YAZILIM TANIMLI RADYO', 'Donanım sabit, işlevler yazılımla değişir', a);
  const rfw = [['ANTEN', 'geniş bant', COL.cyan], ['BPF + LNA', 'ön uç', COL.cyan], ['ADC', 'IQ örnek', COL.amber]];
  const ry = R.y + 104, rbw = 196, rgap = 32;
  rfw.forEach(([tt, ss, c], i) => {
    const x = R.x + 28 + i * (rbw + rgap);
    K.block(ctx, x, ry, rbw, 74, { title: tt, sub: ss, color: c, t });
    if (i < 2) K.flowLine(ctx, x + rbw, ry + 37, x + rbw + rgap, ry + 37, { color: c, t, speed: 0.5, dots: 2, size: 2.8 });
  });
  // yazılım kutusu (ön uç bloğunun altında, tam genişlik)
  const sx0 = R.x + 28, sy0 = ry + 98, sw0 = R.w - 56, sh0 = 254;
  K.flowLine(ctx, R.x + 28 + 2 * (rbw + rgap) + rbw / 2, ry + 74, R.x + 28 + 2 * (rbw + rgap) + rbw / 2, sy0, { color: COL.amber, t, speed: 0.5, dots: 2, size: 2.8 });
  roundRect(ctx, sx0, sy0, sw0, sh0, 18);
  ctx.fillStyle = withAlpha(b, 0.07); ctx.fill();
  ctx.strokeStyle = withAlpha(b, 0.45); ctx.lineWidth = 1.5; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 16; ctx.stroke(); ctx.setLineDash([]);
  text(ctx, 'YAZILIM — DEĞİŞTİRİLEBİLİR BLOKLAR', sx0 + 18, sy0 + 26, { size: 10.5, family: 'mono', weight: 700, color: b, ls: 1.2 });
  const roles = [
    { name: 'FM YAYINI', f: '100.0 MHz', bw: '200 kHz', demod: 'WBFM + stereo', color: COL.cyan },
    { name: 'ADS-B', f: '1090 MHz', bw: '2.4 MHz', demod: 'PPM + CRC-24', color: COL.amber },
    { name: 'APT', f: '137.1 MHz', bw: '48 kHz', demod: 'FM + AM zarf', color: COL.violet },
  ];
  const ri = Math.floor(t / 3.4) % roles.length;
  const role = roles[ri];
  const sub = ['NCO + karıştırıcı', 'FIR alçak geçiren', '↓ M desimasyon', role.demod];
  sub.forEach((ss, i) => {
    const yy = sy0 + 44 + i * 50;
    const jig = Math.sin(t * 2.2 + i * 1.3) * 1.2;
    roundRect(ctx, sx0 + 18, yy + jig, 368, 42, 11);
    ctx.fillStyle = withAlpha(role.color, 0.14); ctx.fill();
    ctx.strokeStyle = withAlpha(role.color, 0.5); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, ss, sx0 + 32, yy + 26 + jig, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd', maxWidth: 270 });
    text(ctx, tt_short(i), sx0 + 372, yy + 26 + jig, { size: 10.5, family: 'mono', weight: 700, color: role.color, align: 'right' });
  });
  // bilgi kartı (yazılım kutusunun sağında)
  const ix = sx0 + 404, iy = sy0 + 42, iw = sw0 - 420, ih = 196;
  roundRect(ctx, ix, iy, iw, ih, 14);
  ctx.fillStyle = 'rgba(8,14,27,0.8)'; ctx.fill();
  ctx.strokeStyle = withAlpha(role.color, 0.35); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'AKTİF GÖREV', ix + 14, iy + 24, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.5)', ls: 1.2 });
  text(ctx, role.name, ix + 14, iy + 52, { size: 23, family: 'display', weight: 600, color: role.color, maxWidth: iw - 28 });
  const rows = [['Merkez', role.f], ['Örnek hızı', '2.4 MS/s'], ['Bant', role.bw], ['Demod', role.demod]];
  rows.forEach(([l, v], i) => {
    const yy = iy + 80 + i * 25;
    text(ctx, l, ix + 14, yy, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.52)' });
    text(ctx, v, ix + iw - 14, yy, { size: 9.8, family: 'mono', weight: 700, color: '#f4f8fd', align: 'right', maxWidth: iw - 88 });
  });
  // alt şerit: değişmeyen ve değişen
  const stripY = 684;
  roundRect(ctx, 60, stripY, 1480, 62, 16);
  ctx.fillStyle = 'rgba(9,15,27,0.78)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'DEĞİŞMEYEN', 84, stripY + 25, { size: 10, family: 'mono', weight: 700, color: COL.amber, ls: 1.3 });
  text(ctx, 'Anten · bant filtresi · LNA · ADC · saat', 84, stripY + 45, { size: 14, family: 'display', weight: 600, color: '#f4f8fd' });
  line(ctx, 760, stripY + 14, 760, stripY + 48, { color: 'rgba(255,255,255,0.14)', lw: 1 });
  text(ctx, 'DEĞİŞEN', 786, stripY + 25, { size: 10, family: 'mono', weight: 700, color: a, ls: 1.3 });
  text(ctx, 'Merkez frekans · bant genişliği · demodülasyon · çoklu kanal', 786, stripY + 45, { size: 14, family: 'display', weight: 600, color: '#f4f8fd' });
  text(ctx, 'FİZİKSEL TAVAN', 1516, stripY + 25, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.5)', align: 'right', ls: 1.2 });

  function tt_short(i) { return ['NCO', 'FIR', '↓ M', 'DEMOD'][i]; }
}

// ---------- Sahne 3: Fikrin Tarihi ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, "Lamarr'dan USRP'ye: Fikrin Tarihi", 'Frekans atlamadan açık kaynak SDR ekosistemine.');
  // Fotoğraf kartları (gerçek Wikimedia arşivi)
  K.photoPanel(ctx, 'img/history/lamarr.webp', 60, 178, 250, 250, {
    accent: a, t, badge: '1942 · PATENT', caption: 'Hedy Lamarr', credit: 'Foto: Wikimedia Commons · PD', alignY: 0.22,
  });
  K.photoPanel(ctx, 'img/history/tesla.webp', 326, 178, 214, 250, {
    accent: b, t: t + 1.7, badge: 'RADYO · ÖNCÜ', caption: 'Nikola Tesla', credit: 'Foto: Wikimedia Commons · PD', alignY: 0.25,
  });
  K.photoPanel(ctx, 'img/history/marconi.webp', 326 + 214 + 16, 178, 214, 250, {
    accent: COL.amber, t: t + 3.1, badge: '1901 · ATLANTİK', caption: 'Guglielmo Marconi', credit: 'Foto: Wikimedia Commons · PD', alignY: 0.25,
  });
  // Sağ: frekans atlama görseli
  const F = { x: 860, y: 178, w: 680, h: 250 };
  K.frame(ctx, F.x, F.y, F.w, F.h, { corners: b });
  K.panelHead(ctx, F.x + 22, F.y + 30, 'FREKANS ATLAMA (1942 FİKRİ)', 'Verici ve alıcı aynı sırayla kanal değiştirir', b);
  const nCh = 10;
  const hop = Math.floor(t * 2.2) % nCh;
  const hopNext = (hop + 3) % nCh;
  for (let i = 0; i < nCh; i++) {
    const cx = F.x + 26 + i * ((F.w - 52) / nCh), cw = (F.w - 52) / nCh - 8;
    const on = i === hop;
    roundRect(ctx, cx, F.y + 82, cw, 120, 10);
    ctx.fillStyle = on ? withAlpha(a, 0.26 + 0.1 * Math.sin(t * 12)) : 'rgba(255,255,255,0.04)'; ctx.fill();
    ctx.strokeStyle = on ? a : 'rgba(255,255,255,0.1)'; ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    text(ctx, `f${i + 1}`, cx + cw / 2, F.y + 100, { size: 10.5, family: 'mono', weight: 600, color: on ? '#fff' : 'rgba(208,224,246,0.45)', align: 'center' });
    // sinyal çizgisi
    if (on) {
      const yy = 140 + 22 * Math.sin(i * 1.1 + t * 3);
      K.flowLine(ctx, cx + 8, yy, cx + cw - 8, yy, { color: a, t, speed: 0.9, dots: 2, size: 2.6, dashed: false });
    }
    if (i === hopNext) text(ctx, 'sıradaki', cx + cw / 2, F.y + 218, { size: 9.2, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  }
  // geçmiş noktaları
  for (let k = 0; k < 7; k++) {
    const hk = (hop - k + nCh * 10) % nCh;
    if (hk === hop) continue;
    const cx = F.x + 26 + hk * ((F.w - 52) / nCh) + ((F.w - 52) / nCh - 8) / 2;
    circle(ctx, cx, F.y + 185 - k * 4, 2.4, { fill: withAlpha(a, Math.max(0.08, 0.4 - k * 0.05)) });
  }
  // Zaman çizelgesi
  const stops = [
    ['1887', 'Hertz dalgaları kanıtlar'],
    ['1901', 'Marconi: Atlantik ötesi'],
    ['1942', 'Lamarr–Antheil patenti'],
    ['1992', 'SPEAKeasy (DARPA)'],
    ['2001', 'GNU Radio'],
    ['2005', 'Ettus USRP1'],
    ['2012', 'RTL-SDR keşfi'],
    ['2014', 'HackRF One'],
    ['2020+', 'Açık yer istasyonları'],
  ];
  const ty = 612;
  line(ctx, 80, ty, 1520, ty, { color: 'rgba(255,255,255,0.16)', lw: 2 });
  K.flowLine(ctx, 80, ty, 1520, ty, { color: a, t, speed: 0.12, dots: 4, size: 4, dashed: false, alpha: 0.95 });
  const active = Math.floor(mod(t * 0.65, 1) * stops.length);
  const stopGap = (1520 - 80) / (stops.length - 1);
  stops.forEach(([yr, tt], i) => {
    const x = 80 + i * stopGap;
    const on = i === active, past = i < active;
    circle(ctx, x, ty, on ? 11 : 7, { fill: on ? a : past ? withAlpha(a, 0.5) : '#1a2438', stroke: withAlpha(a, on ? 0.9 : 0.4), lw: 2 });
    if (on) circle(ctx, x, ty, 18 + 5 * Math.sin(t * 5), { stroke: withAlpha(a, 0.35), lw: 1.2 });
    text(ctx, yr, x, ty - 24, { size: 15, family: 'mono', weight: 700, color: on ? '#fff' : past ? withAlpha(a, 0.85) : 'rgba(208,224,246,0.5)', align: 'center' });
    const last = i === stops.length - 1;
    text(ctx, tt, last ? 1540 : i === 0 ? 60 : x, ty + 32, { size: 11.2, family: 'body', weight: on ? 700 : 500, color: on ? '#fff' : 'rgba(208,224,246,0.58)', align: last ? 'right' : i === 0 ? 'left' : 'center', maxWidth: last || i === 0 ? 170 : stopGap - 8 });
  });
  K.legalStrip(ctx, 60, 730, 620, 'Yalnızca açık ve yasal yayınlar · dinleme ve eğitim amaçlı');
  text(ctx, '1942 patenti: US 2.292.387 — günümüz yayma spektrum sistemlerinin öncüsü', 1540, 746, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.46)', align: 'right' });
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
