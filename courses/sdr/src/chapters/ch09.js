// Bölüm 09 — Yazılım Tanımlı Alıcı (5 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: GNU Radio ve Akış Grafiği ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'GNU Radio ve Akış Grafiği', 'Bloklar örnek akışını dönüştürür; teller örnek tipini ve hızını taşır.');
  // Sol: GNU Radio Companion fotoğrafı
  K.photoPanel(ctx, 'img/history/gnurdio.webp', 60, 186, 430, 280, {
    accent: a, t, badge: 'GNU RADIO COMPANION', caption: 'GNU Radio Companion', credit: 'Foto: Marcusmueller ettus · CC BY-SA 4.0', alignY: 0.2,
  });
  const C = { x: 60, y: 482, w: 430, h: 244 };
  K.frame(ctx, C.x, C.y, C.w, C.h, { corners: COL.green });
  K.panelHead(ctx, C.x + 20, C.y + 28, 'AÇIK KAYNAK EKOSİSTEM', null, COL.green);
  const rows = [['GNU Radio', 'blok kütüphanesi + GRC'], ['UHD', 'Ettus USRP sürücüsü'], ['librtlsdr', 'RTL-SDR kaynağı'], ['SoapySDR', 'ortak donanım katmanı']];
  rows.forEach(([l, v], i) => {
    const yy = C.y + 64 + i * 30;
    text(ctx, l, C.x + 20, yy, { size: 12.6, family: 'mono', weight: 700, color: a });
    text(ctx, v, C.x + C.w - 20, yy, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'right' });
  });
  text(ctx, 'Akış grafiği = çalıştırılabilir sinyal işleme şeması', C.x + 20, C.y + C.h - 18, { size: 11, family: 'body', color: 'rgba(220,232,247,0.66)' });

  // Sağ: FM alıcısı akış grafiği
  const F = { x: 514, y: 186, w: 1026, h: 540 };
  K.frame(ctx, F.x, F.y, F.w, F.h, { corners: a });
  K.panelHead(ctx, F.x + 22, F.y + 32, 'ÖRNEK AKIŞ GRAFİĞİ — YAYIN FM ALICISI', 'Teller üzerinde akan şey örneklerdir; her blok bir dönüşüm uygular', a);
  const blocks = [
    { x: 544, w: 176, title: 'RTL-SDR', sub: 'Source', rate: '2,4 MS/s', type: 'complex', c: COL.amber },
    { x: 754, w: 190, title: 'RESAMPLER', sub: '1 / 10', rate: '240 kS/s', type: 'complex', c: b },
    { x: 978, w: 182, title: 'LOW PASS', sub: 'FIR · kesim 100 kHz', rate: '240 kS/s', type: 'complex', c: a },
    { x: 1194, w: 166, title: 'WBFM RX', sub: 'kuadratür demod', rate: '48 kS/s', type: 'float', c: COL.green },
    { x: 1382, w: 136, title: 'AUDIO', sub: 'Sink', rate: '48 kHz', type: 'float', c: COL.violet },
  ];
  const by = F.y + 150, bh = 96;
  const active = Math.floor(mod(t * 0.35, 1) * blocks.length) % blocks.length;
  blocks.forEach((bl, i) => {
    const on = i === active;
    // blok
    D.roundRect(ctx, bl.x, by, bl.w, bh, 16);
    const g = ctx.createLinearGradient(0, by, 0, by + bh);
    g.addColorStop(0, withAlpha(bl.c, on ? 0.26 : 0.1)); g.addColorStop(1, 'rgba(8,14,27,0.92)');
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = withAlpha(bl.c, on ? 0.95 : 0.36); ctx.lineWidth = on ? 2 : 1.3; ctx.stroke();
    if (on) { ctx.save(); ctx.shadowColor = withAlpha(bl.c, 0.5); ctx.shadowBlur = 18; ctx.stroke(); ctx.restore(); }
    D.roundRect(ctx, bl.x + 12, by + 9, 38, 3, 1.5); ctx.fillStyle = bl.c; ctx.fill();
    text(ctx, bl.title, bl.x + 12, by + 34, { size: 14.5, family: 'mono', weight: 700, color: '#f4f8fd' });
    text(ctx, bl.sub, bl.x + 12, by + 54, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.58)', maxWidth: bl.w - 24 });
    text(ctx, bl.rate, bl.x + 12, by + 78, { size: 12.2, family: 'mono', weight: 700, color: bl.c });
    // giriş/çıkış portları
    circle(ctx, bl.x, by + bh / 2, 6, { fill: bl.c, stroke: '#06101c', lw: 1.5 });
    circle(ctx, bl.x + bl.w, by + bh / 2, 6, { fill: bl.type === 'float' ? COL.green : bl.c, stroke: '#06101c', lw: 1.5 });
    if (i < blocks.length - 1) {
      const x1 = bl.x + bl.w, x2 = blocks[i + 1].x;
      K.flowLine(ctx, x1, by + bh / 2, x2, by + bh / 2, { color: bl.type === 'float' ? COL.green : bl.c, t, speed: 0.55, dots: 3, size: 3.2 });
      text(ctx, bl.rate, (x1 + x2) / 2, by + bh / 2 - 14, { size: 9.4, family: 'mono', weight: 700, color: 'rgba(220,232,247,0.72)', align: 'center' });
      text(ctx, bl.type === 'float' ? 'float' : 'complex', (x1 + x2) / 2, by + bh / 2 + 20, { size: 9.2, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
    }
  });
  // aktif blok açıklaması
  const descs = [
    ['RTL-SDR Source', 'Donanımdan karma IQ örnekleri okur. Örnek hızı, merkez frekans ve kazanç ayarları blok parametreleridir.'],
    ['Rational Resampler', '1/10 oranıyla 2,4 MS/s → 240 kS/s. İnterpolasyon ve desimasyon çarpanları tamsayıdır; içeride FIR filtre çalışır.'],
    ['Low Pass Filter', 'Kanal bandını (ör. 100 kHz) korur, komşu istasyonları ve gürültüyü keser. Taps sayısı ve kesim frekansı seçilir.'],
    ['WBFM Receive', 'Karma taban banttan FM demodülasyonu yapar; örnek tipini complex → float’a çevirir ve 48 kS/s ses üretir.'],
    ['Audio Sink', '48 kHz gerçek ses örneklerini ses kartına yollar. Tampon taşarsa duyulur bir cızırtı (underrun) oluşur.'],
  ];
  const [dn, dd] = descs[active];
  const IY = F.y + 292;
  roundRect(ctx, F.x + 22, IY, F.w - 44, 118, 16); ctx.fillStyle = 'rgba(8,14,27,0.82)'; ctx.fill(); ctx.strokeStyle = withAlpha(blocks[active].c, 0.4); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, `AKTİF BLOK · ${dn}`, F.x + 40, IY + 30, { size: 12.5, family: 'mono', weight: 700, color: blocks[active].c, ls: 0.7 });
  D.paragraph(ctx, dd, F.x + 40, IY + 58, F.w - 80, { size: 13.2, color: 'rgba(224,234,248,0.8)', lh: 1.45, maxLines: 3 });
  // alt şerit: örnek tipi şeridi
  const SY = F.y + 432;
  const chips = [['GİRİŞ', 'complex64 · 2,4 MS/s', COL.amber], ['ARA', 'complex64 · 240 kS/s', b], ['ÇIKIŞ', 'float32 · 48 kS/s', COL.green]];
  chips.forEach(([l, v, c], i) => {
    const x = F.x + 22 + i * 330, y = SY;
    roundRect(ctx, x, y, 314, 58, 12); ctx.fillStyle = withAlpha(c, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.26); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, l, x + 16, y + 22, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.55)', ls: 0.9 });
    text(ctx, v, x + 16, y + 44, { size: 13.5, family: 'mono', weight: 700, color: c });
  });
  text(ctx, 'Kurulum: GNU Radio bloklarıyla dakikalar içinde prototip; Python ile her adımı anlama.', F.x + 22, F.y + F.h - 18, { size: 11.6, family: 'body', color: 'rgba(208,224,246,0.62)' });
}

// ---------- Sahne 2: Bloklar ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Bloklar: Kaynak, Filtre, Dönüştürücü', 'Az sayıda blok ailesi bütün akış grafiklerini kurmaya yeter.');
  const blocks = [
    { name: 'RTL-SDR SOURCE', type: 'çıkış: complex', desc: 'Donanımdan ham IQ akışı', c: COL.amber, tag: 'KAYNAK' },
    { name: 'SIGNAL SOURCE', type: 'çıkış: complex', desc: 'Kosünüs/sinüs üreteci, test için', c: COL.cyan, tag: 'KAYNAK' },
    { name: 'LOW PASS FILTER', type: 'complex → complex', desc: 'FIR ile spektrumu şekillendirir', c: a, tag: 'FİLTRE' },
    { name: 'FREQ XLATING FIR', type: 'complex → complex', desc: 'NCO ile kaydırır + filtreler + seyreltir', c: b, tag: 'DÖNÜŞTÜRÜCÜ' },
    { name: 'RATIONAL RESAMPLER', type: 'complex → complex', desc: 'Örnek hızını oranlı değiştirir', c: COL.green, tag: 'HIZ' },
    { name: 'QUADRATURE DEMOD', type: 'complex → float', desc: 'Ardışık faz farkı = FM ses', c: COL.pink, tag: 'DEMOD' },
  ];
  const sel = Math.floor(t / 1.5) % blocks.length;
  const local = mod(t, 1.5);
  blocks.forEach((bl, i) => {
    const x = 60 + (i % 3) * 500, y = 186 + Math.floor(i / 3) * 250, w = 476, h = 236;
    const on = i === sel;
    D.roundRect(ctx, x, y, w, h, 20);
    ctx.fillStyle = on ? withAlpha(bl.c, 0.13) : 'rgba(8,14,27,0.74)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(bl.c, 0.85) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = on ? 2 : 1.1; ctx.stroke();
    if (on) { ctx.save(); ctx.shadowColor = withAlpha(bl.c, 0.45); ctx.shadowBlur = 20; ctx.stroke(); ctx.restore(); }
    tag(ctx, x + 20, y + 28, bl.tag, { color: bl.c, bg: withAlpha(bl.c, 0.12), border: withAlpha(bl.c, 0.3), size: 9.4, upper: true, padX: 8, padY: 4 });
    text(ctx, bl.name, x + 20, y + 64, { size: 19, family: 'display', weight: 600, color: on ? bl.c : '#f4f8fd' });
    text(ctx, bl.type, x + 20, y + 86, { size: 11, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.6)' });
    text(ctx, bl.desc, x + 20, y + 108, { size: 11.6, family: 'body', color: 'rgba(220,232,247,0.7)', maxWidth: w - 40 });
    // mini görsel alanı
    const mx = x + 20, my = y + 124, mw = w - 40, mh = 96;
    roundRect(ctx, mx, my, mw, mh, 12); ctx.fillStyle = 'rgba(3,7,14,0.62)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 12); ctx.clip();
    if (i === 0) {
      // canlı mini spektrum
      const iq = new Array(128);
      for (let k = 0; k < 128; k++) { const ph = TAU * 0.14 * k + t; iq[k] = [0.8 * Math.cos(ph) + 0.4 * Math.cos(TAU * -0.22 * k) + DSP.gauss(5 + k * 1.3 + Math.floor(t * 10)) * 0.12, 0.8 * Math.sin(ph) + DSP.gauss(9 + k * 1.7 + Math.floor(t * 10)) * 0.12]; }
      K.spectrumPlot(ctx, mx + 8, my + 12, mw - 16, mh - 24, DSP.spectrumDb(iq, { fftSize: 128, window: 'hann' }), { minDb: -70, maxDb: 4, color: bl.c, lw: 2, glow: 8, fillAlpha: 0.16 });
    } else if (i === 1) {
      // dönen fazör + sinüs
      const cx = mx + 70, cy = my + mh / 2; circle(ctx, cx, cy, 32, { stroke: 'rgba(255,255,255,0.16)', lw: 1.2 });
      const ang = TAU * 0.3 * t; line(ctx, cx, cy, cx + 32 * Math.cos(ang), cy - 32 * Math.sin(ang), { color: bl.c, lw: 2.4 }); D.glowDot(ctx, cx + 32 * Math.cos(ang), cy - 32 * Math.sin(ang), 3.4, '#fff', 8, 1);
      K.tracePlot(ctx, mx + 130, my + 16, mw - 150, mh - 32, (uu) => Math.cos(TAU * 2.4 * uu + t * 2), { color: bl.c, lw: 2, fill: false, samples: 100, axes: false });
    } else if (i === 2) {
      const h = DSP.firLowpass(0.16, 33, 'hamming');
      ctx.beginPath();
      for (let q = 0; q <= 120; q++) { const f = q / 120 * 0.5; const db = 20 * Math.log10(Math.max(1e-4, DSP.firResponse(h, f))); const xx = mx + 10 + (q / 120) * (mw - 20), yy = my + 10 + (clamp(-db, 0, 70) / 70) * (mh - 20); if (q === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      ctx.strokeStyle = bl.c; ctx.lineWidth = 2.2; ctx.shadowColor = bl.c; ctx.shadowBlur = 8; ctx.stroke();
      text(ctx, '|H(f)|', mx + 12, my + 18, { size: 9.6, family: 'mono', color: withAlpha(bl.c, 0.8) });
    } else if (i === 3) {
      // spektrum kayması
      const shift = 0.12 * Math.sin(t * 1.2);
      const iq = new Array(128);
      for (let k = 0; k < 128; k++) { const ph = TAU * (0.18 - shift) * k + 0.3; iq[k] = [Math.cos(ph), Math.sin(ph)]; }
      K.spectrumPlot(ctx, mx + 8, my + 12, mw - 16, mh - 24, DSP.spectrumDb(iq, { fftSize: 128, window: 'hann' }), { minDb: -50, maxDb: 4, color: bl.c, lw: 2.2, glow: 8, fillAlpha: 0.16 });
      const nx = mx + mw / 2; line(ctx, nx, my + 6, nx, my + mh - 6, { color: 'rgba(255,255,255,0.2)', lw: 1, dash: [3, 4] });
    } else if (i === 4) {
      // örnek noktaları: 24 giriş → 12 çıkış (2/1 oran)
      for (let k = 0; k < 26; k++) {
        const xx = mx + 12 + k * ((mw - 24) / 26);
        const keep = k % 2 === 0;
        const y1 = my + 34 + Math.sin(k * 0.7 + t * 2) * 12;
        circle(ctx, xx, y1, keep ? 4 : 2.4, { fill: keep ? bl.c : 'rgba(255,255,255,0.2)' });
        if (keep) { line(ctx, xx, y1 + 6, xx, my + 66, { color: withAlpha(bl.c, 0.3), lw: 1, dash: [2, 3] }); D.glowDot(ctx, xx, my + 70 + Math.sin(k * 0.7) * 8, 3, bl.c, 6, 0.9); }
      }
      text(ctx, 'giriş → seyrelt → çıkış', mx + 12, my + mh - 10, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)' });
    } else {
      // kuadratür demod: FM izi
      const ph = (uu) => TAU * 2.2 * uu + 3.2 * Math.sin(TAU * 1.1 * uu + t) + 0.6 * Math.sin(TAU * 3 * uu);
      K.tracePlot(ctx, mx + 10, my + 14, mw - 20, mh - 28, (uu) => Math.cos(ph(uu)) * 0.75, { color: 'rgba(255,255,255,0.24)', lw: 1.4, fill: false, samples: 100, axes: false });
      K.tracePlot(ctx, mx + 10, my + 14, mw - 20, mh - 28, (uu) => Math.sin(TAU * 1.1 * uu + t) * 0.72, { color: bl.c, lw: 2.2, glow: 6, fill: false, samples: 100, axes: false });
    }
    ctx.restore();
    // alt ilerleme
    K.meter(ctx, x + 20, y + h - 10, w - 40, 3, on ? 1 : 0.0, { color: bl.c });
    if (on) K.meter(ctx, x + 20, y + h - 10, w - 40, 3, local / 1.5, { color: '#fff' });
  });
  // alt şerit
  const sb = blocks[sel];
  roundRect(ctx, 60, 690, 1480, 58, 16); ctx.fillStyle = 'rgba(9,15,27,0.82)'; ctx.fill(); ctx.strokeStyle = withAlpha(sb.c, 0.35); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, `SEÇİLİ: ${sb.name}`, 86, 724, { size: 14, family: 'mono', weight: 700, color: sb.c });
  text(ctx, `${sb.type}  ·  ${sb.desc}  ·  her bloğun bir gecikmesi ve işlem maliyeti vardır`, 400, 724, { size: 12.5, family: 'body', color: 'rgba(224,234,248,0.76)' });
}

// ---------- Sahne 3: Kayıt, Oynatma ve IQ Dosyaları ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Kayıt, Oynatma ve IQ Dosyaları', 'Ham IQ + meta veri = yeniden oynatılabilir radyo bandı.');
  const elapsed = 10 + (t % 12); // dosya büyüklüğü sayacı (sn)
  const fs = 2.4e6;
  const formats = [
    { name: 'uint8 (ham)', b: 2, c: COL.green },
    { name: 'int16 (ham)', b: 4, c: COL.cyan },
    { name: 'complex float32', b: 8, c: COL.violet },
  ];
  const P = { x: 60, y: 186, w: 790, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'DİSK YAZMA — ÖRNEK AKIŞI DOSYAYA', `2,4 MS/s · süre ${K.fmt(elapsed, 1)} sn`, a);
  // dosya blokları görseli: 12 blok, dolarak canlı
  const nBlk = 14, filled = Math.min(nBlk, Math.floor(mod(t * 0.18, 1) * (nBlk + 4)));
  const gx = P.x + 30, gy = P.y + 64, gw = P.w - 60;
  const bw = gw / nBlk;
  for (let i = 0; i < nBlk; i++) {
    const x = gx + i * bw;
    D.roundRect(ctx, x + 2, gy, bw - 4, 44, 8);
    const on = i < filled;
    ctx.fillStyle = on ? withAlpha(a, 0.3) : 'rgba(255,255,255,0.04)'; ctx.fill();
    ctx.strokeStyle = withAlpha(on ? a : 'rgba(255,255,255,0.12)', on ? 0.65 : 1); ctx.lineWidth = 1; ctx.stroke();
    if (on) {
      for (let q = 0; q < 3; q++) { const wv = Math.sin((i * 7 + q * 3) * 1.3) * 9; line(ctx, x + 8, gy + 22 + wv * 0.4, x + bw - 8, gy + 22 - wv * 0.4, { color: withAlpha('#fff', 0.34), lw: 1.2 }); }
    }
  }
  text(ctx, 'dosya: fm_100MHz_2M4.iq', gx, gy + 66, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.6)' });
  text(ctx, `${K.fmt(fs * elapsed / 1e6, 1)} M örnek yazıldı`, gx + gw, gy + 66, { size: 11, family: 'mono', weight: 700, color: a, align: 'right' });
  // format tablosu
  const ty = P.y + 152;
  text(ctx, 'FORMAT', P.x + 32, ty, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.5)', ls: 0.9 });
  text(ctx, 'BAYT/ÖRNEK', P.x + 300, ty, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.5)', align: 'right' });
  text(ctx, 'VERİ HIZI', P.x + 500, ty, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.5)', align: 'right' });
  text(ctx, '10 sn DOSYA', P.x + P.w - 32, ty, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.5)', align: 'right' });
  formats.forEach((fm, i) => {
    const y = ty + 14 + i * 66;
    const on = Math.floor(t * 0.45) % 3 === i;
    D.roundRect(ctx, P.x + 22, y, P.w - 44, 54, 12); ctx.fillStyle = on ? withAlpha(fm.c, 0.11) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(fm.c, on ? 0.5 : 0.14); ctx.lineWidth = 1; ctx.stroke();
    D.roundRect(ctx, P.x + 32, y + 14, 3, 26, 1.5); ctx.fillStyle = fm.c; ctx.fill();
    text(ctx, fm.name, P.x + 46, y + 33, { size: 14.5, family: 'mono', weight: 700, color: '#f4f8fd' });
    text(ctx, String(fm.b), P.x + 300, y + 33, { size: 13.5, family: 'mono', weight: 700, color: fm.c, align: 'right' });
    text(ctx, `${K.fmt(fs * fm.b / 1e6, 1)} MB/s`, P.x + 500, y + 33, { size: 13, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.78)', align: 'right' });
    text(ctx, `${K.fmt(fs * fm.b * 10 / 1e6, 0)} MB`, P.x + P.w - 32, y + 33, { size: 13.5, family: 'mono', weight: 700, color: '#f4f8fd', align: 'right' });
  });
  // sıkıştırma & disk notu
  const ny = P.y + 390;
  text(ctx, 'Sıkıştırma denemesi (gzip benzeri):', P.x + 32, ny, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.58)' });
  K.meter(ctx, P.x + 260, ny - 10, 220, 10, 0.035, { color: COL.coral });
  text(ctx, '≈ %1–5 — gürültüye benzeyen IQ sıkışmaz', P.x + 494, ny, { size: 10.8, family: 'mono', color: COL.coral });
  D.paragraph(ctx, 'Örnek: 8 bit ham IQ, 2,4 MS/s’de 4,8 MB/s yazar; 10 saniyede 48 MB. Karma float32 ise aynı kayıt için 192 MB ister. Disk yazma hızı ve depolama planı, format seçimini belirler.', P.x + 32, ny + 38, P.w - 64, { size: 12.6, color: 'rgba(220,232,247,0.74)', lh: 1.5, maxLines: 4 });

  // Sağ üst: meta veri + canlı spektrum
  const R = { x: 874, y: 186, w: 666, h: 250 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'KAYIT METADATASI — DOSYANIN ANLAMI', null, b);
  const meta = [['Merkez frekans', '100,000 MHz'], ['Örnek hızı', '2,400 MS/s'], ['Kazanç', '32,8 dB'], ['Format', 'complex float32'], ['Zaman', '2026-12-18 20:14:03']];
  meta.forEach(([l, v], i) => {
    const y = R.y + 58 + i * 25;
    text(ctx, l, R.x + 24, y, { size: 11, family: 'body', color: 'rgba(208,224,246,0.62)' });
    text(ctx, v, R.x + 230, y, { size: 11.4, family: 'mono', weight: 700, color: '#f4f8fd' });
  });
  // mini spectrum
  const iq = new Array(128);
  for (let k = 0; k < 128; k++) { const ph = TAU * 0.12 * k + t * 0.5; iq[k] = [0.8 * Math.cos(ph) + 0.4 * Math.cos(TAU * -0.28 * k) + DSP.gauss(10 + k * 1.3 + Math.floor(t * 12)) * 0.12, 0.8 * Math.sin(ph) + 0.4 * Math.sin(TAU * -0.28 * k) + DSP.gauss(20 + k * 1.1 + Math.floor(t * 12)) * 0.12]; }
  K.spectrumPlot(ctx, R.x + 320, R.y + 58, R.w - 344, 130, DSP.spectrumDb(iq, { fftSize: 128, window: 'hann' }), { minDb: -76, maxDb: 4, color: b, lw: 2, glow: 8, fillAlpha: 0.16 });
  text(ctx, 'kayıtlı bandın spektrumu (gerçek FFT)', R.x + R.w - 24, R.y + 206, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });

  // Sağ alt: oynatma döngüsü
  const Q = { x: 874, y: 456, w: 666, h: 270 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'OYNAT → AYNI ALGORİTMA, AYNI SONUÇ', null, COL.green);
  // döngü diyagramı
  const cx = Q.x + 118, cy = Q.y + 162;
  circle(ctx, cx, cy, 62, { stroke: withAlpha(COL.green, 0.35), lw: 10 });
  ctx.save(); ctx.strokeStyle = COL.green; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = COL.green; ctx.shadowBlur = 12;
  const a0 = -Math.PI / 2, a1 = a0 + mod(t * 0.9, TAU);
  ctx.beginPath(); ctx.arc(cx, cy, 62, a0, a1); ctx.stroke(); ctx.restore();
  text(ctx, 'IQ', cx, cy - 2, { size: 22, family: 'display', weight: 600, color: '#f4f8fd', align: 'center' });
  text(ctx, 'DOSYA', cx, cy + 18, { size: 9.6, family: 'mono', weight: 700, color: COL.green, align: 'center', ls: 1 });
  const loopTxt = ['YAZ (kaydet)', 'OKU (replay)', 'AYNI ÇIKTI ✓'];
  const li = Math.floor(mod(t * 0.9, 1) * 3);
  text(ctx, loopTxt[li], cx, cy + 92, { size: 11.4, family: 'mono', weight: 700, color: COL.green, align: 'center' });
  const notes = [['+', 'Birebir tekrarlanabilirlik', 'aynı IQ → aynı bitler, aynı EVM'], ['+', 'Algoritma yarışı', 'filtre, demod ve senkron karşılaştırması'], ['!', 'Meta veri şart', 'fc ve fs olmadan dosya anlamsız sayı yığınıdır']];
  notes.forEach(([sg, tt, ss], i) => {
    const y = Q.y + 70 + i * 62;
    D.roundRect(ctx, Q.x + 224, y, Q.w - 248, 52, 12); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = withAlpha(i === 2 ? COL.amber : COL.green, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, sg, Q.x + 242, y + 33, { size: 17, family: 'mono', weight: 700, color: i === 2 ? COL.amber : COL.green });
    text(ctx, tt, Q.x + 264, y + 22, { size: 12.8, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, ss, Q.x + 264, y + 40, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.58)' });
  });
}

// ---------- Sahne 4: GRC'den Python'a ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'GRC’den Python’a: Bir FM Alıcısı', 'Aynı zinciri kodla kur: her satırda sinyal ne oluyor?');
  const code = [
    ['import numpy as np, scipy.signal as sig', ''],
    ['iq = np.fromfile("fm.iq", dtype=np.complex64)', '# 2,4 MS/s karma'],
    ['iq *= np.exp(-2j*np.pi*f_off*np.arange(len(iq))/fs)', '# NCO: kanalı tabana taşı'],
    ['h = sig.firwin(65, 0.2, fs=fs)', '# FIR alçak geçiren'],
    ['bp = sig.lfilter(h, 1.0, iq)', '# kanal seçimi'],
    ['bb = bp[::10]', '# ↓10 → 240 kS/s'],
    ['d = np.angle(bb[1:]*np.conj(bb[:-1]))', '# kuadratür demod'],
    ['d = sig.lfilter([1-a], [1, -a], d)', '# de-emphasis'],
    ['np.save("fm_audio.npy", d.astype("float32"))', '# 48 kHz? 24 kHz'],
  ];
  const cyc = mod(t, 14) / 14;
  const lineIdx = Math.min(code.length - 1, Math.floor(cyc * code.length));
  const P = { x: 60, y: 186, w: 760, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'PYTHON — FM ALICISI (9 SATIR)', null, a);
  code.forEach(([ln, cm], i) => {
    const y = P.y + 76 + i * 50;
    const on = i === lineIdx;
    D.roundRect(ctx, P.x + 18, y, P.w - 36, 40, 9);
    ctx.fillStyle = on ? withAlpha(a, 0.14) : 'rgba(255,255,255,0.025)'; ctx.fill();
    if (on) { ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.2; ctx.stroke(); }
    text(ctx, String(i + 1).padStart(2, ' '), P.x + 32, y + 25, { size: 11, family: 'mono', color: on ? a : 'rgba(208,224,246,0.35)' });
    text(ctx, ln, P.x + 62, y + 25, { size: 12.4, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : 'rgba(220,232,247,0.78)', maxWidth: 480 });
    if (cm) text(ctx, cm, P.x + P.w - 28, y + 25, { size: 10.4, family: 'mono', color: on ? COL.amber : 'rgba(208,224,246,0.42)', align: 'right' });
  });
  text(ctx, 'NumPy: her adım açık ve ölçülebilir. GNU Radio: bloklarla hızlı prototip. İkisi birlikte öğrenilir.', P.x + 22, P.y + P.h - 16, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Sağ üst: gerçek zincir çıktıları
  const R = { x: 844, y: 186, w: 696, h: 330 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'ZİNCİRİN CANLI ÇIKTILARI — GERÇEK ÖRNEKLER', null, b);
  const N = 256, fsSim = 240e3, fOff = 30e3, fMod = 3e3;
  const z = new Array(N);
  for (let k = 0; k < N; k++) {
    const tt = k / fsSim;
    const ph = TAU * fOff * tt + 3.2 * Math.sin(TAU * fMod * tt + t * 0.6) + 0.6 * Math.sin(TAU * 2 * fMod * tt);
    z[k] = [Math.cos(ph) + DSP.gauss(10 + k * 1.3) * 0.02, Math.sin(ph) + DSP.gauss(20 + k * 2.1) * 0.02];
  }
  const mixed = DSP.mixFrequency(z, fOff / fsSim);
  const h = DSP.firLowpass(0.24, 31, 'hamming');
  const filt = DSP.applyFirComplex(mixed, h).slice(15, 15 + N);
  const dem = DSP.fmDiscriminate(filt);
  // normalize demod
  let demMax = 1e-9; for (let k = 20; k < N; k++) demMax = Math.max(demMax, Math.abs(dem[k]));
  const demN = Array.from(dem, (v) => v / demMax);
  // tek kutuplu de-emphasis
  const deemph = new Float64Array(N); let yPrev = 0;
  for (let k = 0; k < N; k++) { yPrev = 0.14 * demN[k] + 0.86 * yPrev; deemph[k] = yPrev; }
  let dMax = 1e-9; for (const v of deemph) dMax = Math.max(dMax, Math.abs(v));
  const stage = lineIdx < 2 ? 0 : lineIdx < 5 ? 1 : lineIdx < 7 ? 2 : 3;
  const stages = [
    { title: '1 · HAM IQ SPEKTRUMU', sub: 'kaynak: 240 kS/s, +30 kHz ofsetli FM', color: COL.amber },
    { title: '2 · NCO + FIR SONRASI', sub: 'taban bantta dar bantlı kanal', color: b },
    { title: '3 · KUADRATÜR DEMOD', sub: 'argüman farkı → normalize ses', color: COL.cyan },
    { title: '4 · DE-EMPHASIS SONRASI', sub: 'yüksek frekans gürültüsü bastırıldı', color: COL.green },
  ];
  stages.forEach((st, i) => {
    const x = R.x + 22 + (i % 2) * 330, y = R.y + 58 + Math.floor(i / 2) * 126, w = 316, h = 112;
    const on = i === stage;
    D.roundRect(ctx, x, y, w, h, 12); ctx.fillStyle = on ? withAlpha(st.color, 0.1) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(st.color, on ? 0.65 : 0.16); ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
    text(ctx, st.title, x + 12, y + 20, { size: 10.2, family: 'mono', weight: 700, color: st.color });
    text(ctx, st.sub, x + 12, y + 35, { size: 8.8, family: 'mono', color: 'rgba(208,224,246,0.5)' });
    const px = x + 10, py = y + 42, pw = w - 20, ph = h - 50;
    if (i === 0) K.spectrumPlot(ctx, px, py, pw, ph, DSP.spectrumDb(z, { fftSize: N, window: 'hann' }), { minDb: -70, maxDb: 4, color: st.color, lw: 2, glow: 6, fillAlpha: 0.14 });
    else if (i === 1) K.spectrumPlot(ctx, px, py, pw, ph, DSP.spectrumDb(filt, { fftSize: N, window: 'hann' }), { minDb: -70, maxDb: 4, color: st.color, lw: 2, glow: 6, fillAlpha: 0.14 });
    else if (i === 2) K.tracePlot(ctx, px, py, pw, ph, (uu) => clamp(demN[20 + Math.floor(uu * (N - 30))] * 0.85, -1, 1), { color: st.color, lw: 2, glow: 6, fillAlpha: 0.1, axes: false, samples: 140 });
    else K.tracePlot(ctx, px, py, pw, ph, (uu) => clamp(deemph[20 + Math.floor(uu * (N - 30))] / dMax * 0.85, -1, 1), { color: st.color, lw: 2, glow: 6, fillAlpha: 0.1, axes: false, samples: 140 });
  });

  // Sağ alt: fotoğraf + not
  K.photoPanel(ctx, 'img/history/usrp.webp', 844, 534, 312, 192, {
    accent: a, t, badge: 'DONANIM', caption: 'Ettus USRP1', credit: 'Foto: Wikimedia Commons · PD', alignY: 0.35,
  });
  const Q = { x: 1172, y: 534, w: 368, h: 192 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 18, Q.y + 28, 'ÖRNEK HIZI ZİNCİRİ', null, COL.green);
  const chain = [['2,4 MS/s', 'kaynak IQ'], ['240 kS/s', '↓10 sonrası'], ['24 kS/s?', 'demod çıkışı']];
  chain.forEach(([v, l], i) => {
    const yy = Q.y + 62 + i * 34;
    text(ctx, v, Q.x + 20, yy, { size: 13, family: 'mono', weight: 700, color: i === 0 ? COL.amber : i === 1 ? b : a });
    text(ctx, l, Q.x + Q.w - 20, yy, { size: 10.6, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'right' });
  });
  text(ctx, 'Kodda hız = fs / desimasyon oranı', Q.x + 18, Q.y + Q.h - 14, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
}

// ---------- Sahne 5: Gerçek Zamanlılık ----------
function scene5(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Gerçek Zamanlılık ve Performans', 'Örnek başına işlem bütçesi: seyreltmeyi erken yap, tamponu doğru boyutla.');
  // işlem yükü simülasyonu: toplam yük zamanla dalgalanır
  const load = 0.9 * (1 + 0.17 * Math.sin(t * 0.6) + 0.05 * Math.sin(t * 1.9));
  const over = load > 1;
  // üst panel: yük dağılımı
  const P = { x: 60, y: 186, w: 1480, h: 232 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: over ? COL.coral : COL.green });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'İŞLEMCİ YÜKÜ — 2,4 MS/s GERÇEK ZAMANLI AKIŞ', over ? 'BÜTÇE AŞILDI: underrun (O) — örnek kayboluyor!' : 'Bütçe içinde: akış kararlı', over ? COL.coral : COL.green);
  const blocks = [['USB + kaynak', 0.1, COL.amber], ['NCO + DDC', 0.22, b], ['FIR filtre', 0.3, a], ['Demod', 0.18, COL.cyan], ['GUI / FFT', 0.1, COL.green]];
  const totalW = P.w - 340;
  let acc = 0;
  const barX = P.x + 24, barY = P.y + 86, barH = 34;
  ctx.save(); ctx.beginPath(); ctx.roundRect(barX, barY, totalW, barH, 12); ctx.clip();
  blocks.forEach(([n, base, c]) => {
    const w = base * load * totalW;
    ctx.fillStyle = withAlpha(c, 0.78); ctx.fillRect(barX + acc * totalW, barY, w, barH);
    acc += base * load;
  });
  // %100 sınır çizgisi
  ctx.restore();
  line(ctx, barX, barY - 8, barX, barY + barH + 8, { color: 'rgba(255,255,255,0.25)', lw: 1 });
  const limX = barX + totalW * (1 / 1.15);
  // ölçek: 0..%115
  const scW = totalW / 1.15;
  line(ctx, barX + scW, barY - 12, barX + scW, barY + barH + 12, { color: over ? COL.coral : COL.amber, lw: 2, dash: [5, 4] });
  text(ctx, '%100 bütçe', barX + scW, barY - 16, { size: 10.4, family: 'mono', weight: 700, color: over ? COL.coral : COL.amber, align: 'center' });
  // lejant
  blocks.forEach(([n, , c], i) => {
    const lx = P.x + 24 + i * 230, ly = P.y + 154;
    D.roundRect(ctx, lx, ly - 8, 10, 10, 2); ctx.fillStyle = c; ctx.fill();
    text(ctx, n, lx + 18, ly + 2, { size: 11.2, family: 'mono', color: 'rgba(220,232,247,0.78)' });
  });
  // büyük yük yüzdesi
  K.bigStat(ctx, P.x + P.w - 260, P.y + 74, 'TOPLAM YÜK', `%${Math.round(load * 100)}`, '', { color: over ? COL.coral : COL.green, size: 46 });
  K.bigStat(ctx, P.x + P.w - 260, P.y + 166, 'DURUM', over ? 'UNDERRUN' : 'KARARLI', '', { color: over ? COL.coral : COL.green, size: 20 });
  // arabellek göstergesi
  const bufLevel = clamp(0.62 - (over ? 0.32 * Math.sin(t * 6) ** 2 : 0.08 * Math.sin(t * 3)), 0.05, 1);
  K.meter(ctx, P.x + 24, P.y + 194, 760, 10, bufLevel, { color: over ? COL.coral : COL.green, label: 'ÇIKTI ARABELLEĞİ — boşalırsa O (underrun)', value: `%${Math.round(bufLevel * 100)}` });

  // Alt sol: underrun zaman çizelgesi
  const L = { x: 60, y: 438, w: 760, h: 288 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.amber });
  K.panelHead(ctx, L.x + 22, L.y + 30, 'UNDERRUN GÜNLÜĞÜ — SON 10 SANİYE', 'O = çıktı tamponu boşaldı; örnek atlandı', COL.amber);
  const nSlots = 36;
  const gx = L.x + 26, gy = L.y + 72, gw = L.w - 52;
  let oCount = 0;
  const nowSlot = Math.floor(t * 3.6);
  for (let i = 0; i < nSlots; i++) {
    const tt = t - (nSlots - 1 - i) / 3.6;
    const ld = 0.9 * (1 + 0.17 * Math.sin(tt * 0.6) + 0.05 * Math.sin(tt * 1.9));
    const bad = ld > 1;
    if (bad) oCount++;
    const x = gx + i * (gw / nSlots), y = gy;
    const hh = 26 + clamp(ld, 0.4, 1.2) * 64;
    D.roundRect(ctx, x + 2, gy + 96 - hh, gw / nSlots - 4, hh, 5);
    ctx.fillStyle = bad ? withAlpha(COL.coral, 0.85) : withAlpha(a, 0.45); ctx.fill();
    if (bad) text(ctx, 'O', x + gw / nSlots / 2, gy + 92, { size: 12, family: 'mono', weight: 700, color: '#2a070d', align: 'center' });
  }
  line(ctx, gx, gy + 96, gx + gw, gy + 96, { color: 'rgba(255,255,255,0.18)', lw: 1.1 });
  text(ctx, `Bu pencerede O sayısı: ${oCount}`, L.x + 22, L.y + L.h - 54, { size: 13, family: 'mono', weight: 700, color: oCount ? COL.coral : COL.green });
  text(ctx, 'Çözüm: daha küçük FFT / daha erken seyreltme / daha büyük tampon / daha hızlı donanım.', L.x + 22, L.y + L.h - 26, { size: 11.6, family: 'body', color: 'rgba(220,232,247,0.72)' });

  // Alt sağ: optimizasyon hesabı (gerçek sayılar)
  const R = { x: 844, y: 438, w: 696, h: 288 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'NEDEN ERKEN SEYRELTME YAPMALI?', 'Örnek başına 120 işlem varsayımıyla', b);
  const baseOps = 2.4e6 * 120; // 288 MFLOP/s
  const ddcOps = 2.4e6 * 8; // 19.2 M
  const chOps = 0.24e6 * 120; // 28.8 M
  const earlyOps = ddcOps + chOps; // 48 M
  const rows = [
    ['NAİF: her şeyi 2,4 MS/s’de işle', baseOps, COL.coral, `${K.fmt(baseOps / 1e6, 0)} MFLOP/s`],
    ['ERKEN ↓10: DDC 2,4M’de, demod 240k’da', earlyOps, COL.green, `${K.fmt(earlyOps / 1e6, 1)} MFLOP/s`],
  ];
  rows.forEach(([l, v, c, vs], i) => {
    const y = R.y + 64 + i * 64;
    text(ctx, l, R.x + 24, y + 14, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.78)' });
    K.meter(ctx, R.x + 24, y + 26, R.w - 190, 12, v / baseOps, { color: c });
    text(ctx, vs, R.x + R.w - 24, y + 38, { size: 13, family: 'mono', weight: 700, color: c, align: 'right' });
  });
  text(ctx, `Kazanç: ${K.fmt(baseOps / earlyOps, 1)}× daha az işlem yükü`, R.x + 24, R.y + 190, { size: 14, family: 'mono', weight: 700, color: COL.amber });
  const tips = [['Tampon', 'gecikme ↔ dayanıklılık dengesi'], ['SIMD', 'vektörel komutlar 2–8× hız'], ['FPGA / GPU', 'mikro saniye gecikme, yüksek hız']];
  tips.forEach(([k, v], i) => {
    const yy = R.y + 214 + i * 21;
    text(ctx, k, R.x + 24, yy, { size: 10.8, family: 'mono', weight: 700, color: a });
    text(ctx, v, R.x + 128, yy, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.62)' });
  });
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
