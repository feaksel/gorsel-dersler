// Bölüm 12 — Sınırlar ve Gelecek (4 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: FFT İşlem Yükü ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'FFT İşlem Yükü ve Hesaplama', 'N log₂N hızlıdır ama bedava değildir: saniyede milyarlarca işlem.');
  // Sol: büyük kelebek diyagramı (N=8, 3 aşama)
  const P = { x: 60, y: 186, w: 840, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'KELEBEK AĞI — N = 8, 3 AŞAMA, 12 KELEBEK', 'Her kelebek: 1 karma çarpma + 2 karma toplama', a);
  const cols = 4, rows = 8;
  const nx0 = P.x + 130, nx1 = P.x + 700, ny0 = P.y + 120, nyGap = 44;
  const pos = (c, r) => [lerp(nx0, nx1, c / (cols - 1)), ny0 + r * nyGap];
  const offs = [1, 2, 4];
  for (let st = 0; st < 3; st++) {
    const d = offs[st];
    for (let r = 0; r < rows; r++) {
      for (const rr of [r ^ d]) {
        if (rr <= r) continue;
        const [x1, y1] = pos(st, r), [x2, y2] = pos(st + 1, rr);
        const [x3, y3] = pos(st, rr), [x4, y4] = pos(st + 1, r);
        line(ctx, x1, y1, x2, y2, { color: withAlpha(st === 1 ? b : a, 0.26), lw: 1.3 });
        line(ctx, x3, y3, x4, y4, { color: withAlpha(st === 1 ? b : a, 0.26), lw: 1.3 });
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let k = 0; k < 2; k++) {
        const s = mod(t * 0.5 + r * 0.09 + st * 0.31 + k * 0.2, 1);
        const [x1, y1] = pos(st, r), [x2, y2] = pos(st + 1, r ^ (k ? d : 0));
        const fade = Math.sin(Math.PI * s);
        D.glowDot(ctx, lerp(x1, x2, s), lerp(y1, y2, s), 3.2, k ? COL.amber : (st % 2 ? b : a), 10, fade);
      }
    }
  }
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const [x, y] = pos(c, r);
    circle(ctx, x, y, c === 0 || c === cols - 1 ? 8 : 6, { fill: c === 0 ? '#0b1424' : c === cols - 1 ? withAlpha(COL.green, 0.18) : '#0b1424', stroke: c === cols - 1 ? COL.green : withAlpha('#cfe3ff', 0.55), lw: 1.5 });
    if (c === 0) text(ctx, `x[${r}]`, x - 22, y + 4, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.62)', align: 'right' });
    if (c === cols - 1) text(ctx, `X[${r}]`, x + 22, y + 4, { size: 10.5, family: 'mono', weight: 600, color: COL.green });
  }
  offs.forEach((d, st) => {
    const [x1] = pos(st, 0), [x2] = pos(st + 1, 0);
    text(ctx, `aşama ${st + 1} · N/2 = 4 kelebek`, (x1 + x2) / 2, ny0 + 7 * nyGap + 46, { size: 10.2, family: 'mono', weight: 600, color: st === 1 ? b : a, align: 'center' });
  });
  text(ctx, 'Toplam kelebek = (N/2)·log₂N = 4 × 3 = 12', P.x + 24, P.y + P.h - 54, { size: 14, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, 'Her kelebek bir karma çarpma (4 gerçek çarpma + 2 toplama) ve iki karma toplama içerir.', P.x + 24, P.y + P.h - 28, { size: 11.4, family: 'body', color: 'rgba(208,224,246,0.6)' });

  // Sağ üst: karmaşıklık eğrisi (gerçek hesap)
  const R = { x: 924, y: 186, w: 616, h: 268 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'N² vs (N/2)·log₂N — LOG ÖLÇEK', 'N = 16…4096 arası gerçek işlem sayıları', b);
  const gx = R.x + 58, gy = R.y + 64, gw = R.w - 86, gh = 146;
  const Ns = [16, 64, 256, 1024, 4096];
  const xOf = (i) => gx + (i / (Ns.length - 1)) * gw;
  const yOf = (ops) => gy + gh - (clamp(Math.log10(ops), 0, 8) / 8) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let e = 0; e <= 8; e += 2) { const yy = gy + gh - (e / 8) * gh; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); text(ctx, `1e${e}`, gx - 8, yy + 3.5, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' }); }
  ctx.restore();
  Ns.forEach((N, i) => text(ctx, String(N), xOf(i), gy + gh + 18, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' }));
  const drawCurve = (fn, col, lw) => {
    ctx.save(); ctx.beginPath();
    for (let i = 0; i < (Ns.length - 1) * 12 + 1; i++) {
      const fi = (i / ((Ns.length - 1) * 12)) * (Ns.length - 1);
      const lo = Math.floor(fi), hi = Math.min(Ns.length - 1, lo + 1); const N = Math.exp(lerp(Math.log(Ns[lo]), Math.log(Ns[hi]), fi - lo));
      const xx = gx + (fi / (Ns.length - 1)) * gw, yy = yOf(fn(N));
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
  };
  drawCurve((N) => N * N, COL.coral, 2.4);
  drawCurve((N) => (N / 2) * Math.log2(N), COL.green, 2.6);
  const hi = Math.floor(mod(t * 0.3, 1) * Ns.length) % Ns.length;
  const Ncur = Ns[hi];
  const opsD = Ncur * Ncur, opsF = (Ncur / 2) * Math.log2(Ncur);
  line(ctx, xOf(hi), gy, xOf(hi), gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.2, dash: [4, 4] });
  circle(ctx, xOf(hi), yOf(opsD), 5, { fill: COL.coral }); circle(ctx, xOf(hi), yOf(opsF), 5, { fill: COL.green });
  text(ctx, `N = ${Ncur}: DFT ${Math.round(opsD).toLocaleString('tr-TR')} · FFT ${Math.round(opsF).toLocaleString('tr-TR')} → ${Math.round(opsD / opsF)}×`, R.x + R.w - 22, R.y + 64, { size: 10.6, family: 'mono', weight: 700, color: '#f4f8fd', align: 'right' });

  // Sağ alt: sürekli spektrum bütçesi (gerçek sayılar)
  const Q = { x: 924, y: 470, w: 616, h: 256 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.amber });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'SÜREKLİ SPEKTRUM BÜTÇESİ — 2,4 MS/s', null, COL.amber);
  const fs = 2.4e6, hop = 256, Nfft = 1024;
  const fftRate = fs / hop, butterflies = fftRate * (Nfft / 2) * Math.log2(Nfft), gflops = butterflies * 10 / 1e9;
  const ros = [['FFT / saniye', fftRate >= 1000 ? `${K.fmt(fftRate / 1000, 2)} k` : String(fftRate), COL.amber], ['Kelebek / saniye', `${K.fmt(butterflies / 1e6, 1)} M`, a], ['Yaklaşık yük', `${K.fmt(gflops, 2)} GFLOP/s`, COL.green]];
  ros.forEach(([l, v, c], i) => {
    const y = Q.y + 62 + i * 42;
    D.roundRect(ctx, Q.x + 22, y, Q.w - 44, 34, 9); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
    text(ctx, l, Q.x + 36, y + 22, { size: 11.4, family: 'body', color: 'rgba(208,224,246,0.66)' });
    text(ctx, v, Q.x + Q.w - 36, y + 22, { size: 12.6, family: 'mono', weight: 700, color: c, align: 'right' });
  });
  text(ctx, '2,4 MS/s’de her 256 örnekte 1024 noktalık FFT ≈ 0,48 GFLOP/s (kelebek başına ~10 FLOP).', Q.x + 22, Q.y + 196, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.62)', maxWidth: Q.w - 44 });
  text(ctx, 'FFT boyu ↑ → çözünürlük ↑ ama işlem yükü ↑; hop ↓ → güncelleme ↑ ama yük ↑.', Q.x + 22, Q.y + Q.h - 14, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.58)' });
}

// ---------- Sahne 2: GPU, FPGA ve Gömülü SDR ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'GPU, FPGA ve Gömülü SDR', 'CPU esnek, GPU paralel, FPGA boru hattı: iş yükünü doğru donanıma ver.');
  const cards = [
    { name: 'CPU', sub: 'genel amaçlı · esnek', c: COL.amber, lat: 'gecikme ~ms', detail: 'Karmaşık kontrol, prototip, düşük hız' },
    { name: 'GPU', sub: 'binlerce çekirdek · toplu iş', c: b, lat: 'yüksek hız + aktarım', detail: 'FFT, matris, öğrenme; PCIe gecikmesi' },
    { name: 'FPGA', sub: 'boru hattı · deterministik', c: COL.green, lat: 'gecikme ~µs', detail: 'DDC, FIR, FFT; düşük güç, kararlı zaman' },
  ];
  cards.forEach((c, i) => {
    const x = 60 + i * 500, y = 186, w = 480, h = 350;
    K.frame(ctx, x, y, w, h, { corners: c.c });
    K.panelHead(ctx, x + 22, y + 30, c.name, c.sub, c.c);
    const vx = x + 24, vy = y + 76, vw = w - 48, vh = 162;
    roundRect(ctx, vx, vy, vw, vh, 14); ctx.fillStyle = 'rgba(3,7,14,0.66)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
    if (i === 0) {
      // CPU: 2 satır × 4 büyük çekirdek
      for (let r = 0; r < 2; r++) for (let q = 0; q < 4; q++) {
        const cx = vx + 24 + q * 106, cy = vy + 22 + r * 66, cw = 92, ch = 54;
        const load = 0.35 + 0.55 * Math.abs(Math.sin(t * 1.4 + r * 1.3 + q * 0.9));
        D.roundRect(ctx, cx, cy, cw, ch, 9); ctx.fillStyle = withAlpha(c.c, 0.1 + 0.25 * load); ctx.fill(); ctx.strokeStyle = withAlpha(c.c, 0.45); ctx.lineWidth = 1; ctx.stroke();
        text(ctx, `Ç${r * 4 + q + 1}`, cx + cw / 2, cy + 23, { size: 10.4, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center' });
        K.meter(ctx, cx + 12, cy + 36, cw - 24, 5, load, { color: c.c });
      }
    } else if (i === 1) {
      // GPU: 8×10 küçük çekirdek ızgarası
      for (let r = 0; r < 8; r++) for (let q = 0; q < 10; q++) {
        const active = mod(t * 2.2 + r * 0.13 + q * 0.09, 1) < 0.55;
        const cx = vx + 28 + q * 42.4, cy = vy + 20 + r * 15.5;
        D.roundRect(ctx, cx, cy, 34, 9, 3); ctx.fillStyle = withAlpha(c.c, active ? 0.75 : 0.14); ctx.fill();
      }
      // veri paketleri PCIe üzerinden
      for (let k = 0; k < 4; k++) { const s = mod(t * 0.6 + k * 0.25, 1); D.glowDot(ctx, lerp(vx + 10, vx + vw - 10, s), vy + vh - 12, 3, COL.amber, 8, Math.sin(Math.PI * s)); }
    } else {
      // FPGA: 5 aşamalı boru hattı, paketler soldan sağa
      const stages = ['ADC', 'NCO', 'FIR', 'FFT', '↓M'];
      stages.forEach((st, k) => {
        const sx = vx + 16 + k * ((vw - 32) / 5), sw = (vw - 32) / 5 - 8;
        D.roundRect(ctx, sx, vy + 44, sw, 60, 9); ctx.fillStyle = withAlpha(c.c, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(c.c, 0.4); ctx.lineWidth = 1; ctx.stroke();
        text(ctx, st, sx + sw / 2, vy + 79, { size: 11.5, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center' });
        if (k < 4) line(ctx, sx + sw, vy + 74, sx + (vw - 32) / 5, vy + 74, { color: withAlpha(c.c, 0.4), lw: 1.5 });
      });
      for (let k = 0; k < 6; k++) {
        const s = mod(t * 0.75 + k / 6, 1);
        const px = vx + 20 + s * (vw - 40);
        const onStage = Math.floor(s * 5);
        D.glowDot(ctx, px, vy + 124 + (onStage % 2) * 8, 3.4, k % 2 ? COL.amber : c.c, 10, Math.sin(Math.PI * s));
      }
      text(ctx, 'her saat çevriminde yeni örnek girer', vx + vw / 2, vy + 148, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
    }
    // alt metrikler
    text(ctx, c.lat, x + 24, y + 268, { size: 15, family: 'mono', weight: 700, color: c.c });
    text(ctx, c.detail, x + 24, y + 294, { size: 11.4, family: 'body', color: 'rgba(220,232,247,0.7)', maxWidth: w - 48 });
    K.meter(ctx, x + 24, y + 322, w - 48, 7, i === 0 ? 0.3 : i === 1 ? 0.85 : 0.72, { color: c.c });
  });

  // Alt: fotoğraf + RFSoC birleşimi
  K.photoPanel(ctx, 'img/history/fpga.webp', 60, 556, 350, 170, {
    accent: COL.green, t, badge: 'FPGA', caption: 'Altera Cyclone 10 LP geliştirme kartı', credit: 'Foto: Antti Lukats · CC0', alignY: 0.35,
  });
  const R = { x: 430, y: 556, w: 1110, h: 170 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 28, 'RFSoC — TEK ÇİPTE ANALOG + DİJİTAL', null, b);
  const bl = [['RF ADC/DAC', 'doğrudan örnekleme', COL.amber], ['FPGA DOKUSU', 'DDC · FIR · FFT', COL.green], ['ARM İŞLEMCİ', 'demod · protokol · ağ', a], ['AĞ / DEPOLAMA', 'Ethernet · PCIe', b]];
  bl.forEach(([tt, ss, c], i) => {
    const x = R.x + 24 + i * 266, y = R.y + 62, w = 246, h = 62;
    K.block(ctx, x, y, w, h, { title: tt, sub: ss, color: c, t, active: 0.8 });
    if (i < 3) K.flowLine(ctx, x + w, y + h / 2, x + 266, y + h / 2, { color: c, t, speed: 0.7, dots: 2, size: 2.8 });
  });
  text(ctx, 'RFSoC: ADC/DAC + FPGA + işlemci tek pakette → daha az gecikme, daha küçük kart, daha az güç.', R.x + 22, R.y + R.h - 14, { size: 11, family: 'body', color: 'rgba(208,224,246,0.62)' });
}

// ---------- Sahne 3: Yapay Zekâ ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Yapay Zekâ ile Sinyal Anlama', 'Öğrenme bir katman daha ekler: veri, genelleme ve yanlış alarm maliyeti şart.');
  const classes = ['FM', 'FSK', 'AM', 'Gürültü'];
  const cls = Math.floor(t / 3.2) % 3; // FM, FSK, AM
  const local = mod(t, 3.2);
  // Sol üst: spektrogram (gerçek FFT) sınıfa göre sentetik sinyal
  const N = 64;
  const makeFrame = (time) => {
    const iq = new Array(N);
    const tq = Math.floor(time * 22);
    for (let k = 0; k < N; k++) {
      let re = DSP.gauss(100 + tq * 1.3 + k * 2.1) * 0.09, im = DSP.gauss(200 + tq * 1.3 + k * 1.7) * 0.09;
      if (cls === 0) { // FM: geniş bantlı sabit zarf, faz salınımlı
        const ph = TAU * 0.06 * k + 1.6 * Math.sin(TAU * 0.02 * k + time * 2.4);
        re += 0.85 * Math.cos(k * 0.12 + 1.6 * Math.sin(k * 0.31 + time * 2.4)); im += 0.85 * Math.sin(k * 0.12 + 1.6 * Math.sin(k * 0.31 + time * 2.4));
      } else if (cls === 1) { // FSK: iki ayrık ton
        const bit = Math.floor((k + time * 14) / 8) % 2;
        const ph = TAU * (bit ? 0.16 : -0.16) * k + 0.2;
        re += 0.85 * Math.cos(ph); im += 0.85 * Math.sin(ph);
      } else { // AM: merkez taşıyıcı + genlik modülasyonu
        const env = 0.55 + 0.35 * Math.cos(TAU * 0.025 * k + time * 1.8);
        re += env * Math.cos(TAU * 0.015 * k); im += env * Math.sin(TAU * 0.015 * k);
      }
      iq[k] = [re, im];
    }
    return iq;
  };
  const rows = K.waterfallRows(t, { nBins: N, nRows: 34, dt: 0.06, makeFrame });
  const P = { x: 60, y: 186, w: 780, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: b });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'GİRDİ — SPEKTROGRAM PARÇASI (GERÇEK FFT)', `sınıf: ${classes[cls]} · 64 kutu × 34 satır`, b);
  K.drawWaterfall(ctx, P.x + 24, P.y + 56, 330, 220, rows, { minDb: -72, maxDb: -14, border: 'rgba(255,255,255,0.12)' });
  text(ctx, 'spektrogram →', P.x + 24, P.y + 292, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  // ağ diyagramı (sağ yarı)
  const layers = [4, 6, 6, 4];
  const netX = P.x + 392, netY = P.y + 66, netW = 350, netH = 200;
  const nodePos = (l, i) => [netX + (l / 3) * netW, netY + ((i + 0.5) / layers[l]) * netH];
  for (let l = 0; l < 3; l++) for (let i = 0; i < layers[l]; i++) for (let j = 0; j < layers[l + 1]; j++) {
    const [x1, y1] = nodePos(l, i), [x2, y2] = nodePos(l + 1, j);
    const act = mod(t * 1.4 + l * 0.3 + i * 0.11 + j * 0.07, 1);
    line(ctx, x1, y1, x2, y2, { color: withAlpha(b, 0.1 + 0.12 * Math.max(0, 1 - Math.abs(act - 0.5) * 3)), lw: 1 });
    if (act < 0.25) D.glowDot(ctx, lerp(x1, x2, act * 4), lerp(y1, y2, act * 4), 2.2, a, 8, (1 - act * 4) * 0.9);
  }
  for (let l = 0; l < 4; l++) for (let i = 0; i < layers[l]; i++) {
    const [x, y] = nodePos(l, i);
    const pulse = 0.5 + 0.5 * Math.sin(t * 3 + l + i);
    circle(ctx, x, y, l === 3 ? 9 : 8, { fill: l === 3 ? withAlpha(cls === i ? COL.amber : b, 0.2 + 0.4 * (cls === i ? pulse : 0)) : 'rgba(8,14,27,0.9)', stroke: l === 3 ? (cls === i ? COL.amber : 'rgba(208,224,246,0.3)') : withAlpha(a, 0.6), lw: 1.6 });
  }
  for (let i = 0; i < 4; i++) { const [x, y] = nodePos(3, i); text(ctx, classes[i], x + 18, y + 4, { size: 9.6, family: 'mono', weight: 600, color: cls === i ? COL.amber : 'rgba(208,224,246,0.52)' }); }
  // olasılık dağılımı (deterministik, sınıfa göre)
  const base = cls === 0 ? [0.86, 0.07, 0.05, 0.02] : cls === 1 ? [0.06, 0.84, 0.06, 0.04] : [0.05, 0.08, 0.83, 0.04];
  const probs = base.map((p, i) => clamp(p + 0.035 * Math.sin(t * 2.1 + i * 1.7), 0.01, 0.97));
  const sum = probs.reduce((x, y) => x + y, 0);
  // alt: sınıf olasılık çubukları
  const py0 = P.y + 336;
  text(ctx, 'ÇIKTI — SINIF OLASILIKLARI', P.x + 24, py0, { size: 10.6, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.55)', ls: 0.9 });
  classes.forEach((c, i) => {
    const y = py0 + 18 + i * 42;
    const p = probs[i] / sum;
    text(ctx, c, P.x + 24, y + 22, { size: 13, family: 'mono', weight: 700, color: cls === i ? COL.amber : 'rgba(220,232,247,0.7)' });
    roundRect(ctx, P.x + 116, y + 6, P.w - 220, 22, 11); ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fill();
    roundRect(ctx, P.x + 116, y + 6, Math.max(22, (P.w - 220) * p), 22, 11); ctx.fillStyle = withAlpha(cls === i ? COL.amber : b, cls === i ? 0.85 : 0.4); ctx.fill();
    text(ctx, `%${K.fmt(p * 100, 1)}`, P.x + P.w - 24, y + 22, { size: 12.4, family: 'mono', weight: 700, color: cls === i ? COL.amber : 'rgba(220,232,247,0.7)', align: 'right' });
  });
  text(ctx, 'sinir ağı: giriş katmanı → gizli katmanlar → sınıf skorları → softmax', P.x + 24, P.y + P.h - 14, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.55)' });

  // Sağ: uygulamalar ve dikkat edilmesi gerekenler
  const R = { x: 864, y: 186, w: 676, h: 540 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'NEREDE İŞE YARAR, NEREDE DİKKAT?', null, a);
  const uses = [
    ['Otomatik modülasyon sınıflandırma', 'spektrogramdan AM/FM/FSK/QAM ayrımı'],
    ['Gürültü azaltma (denoising)', 'öğrenilmiş filtreler, düşük SNR'],
    ['Tespit ve çakışma ayırma', 'darbe/radar/paket ayrıştırma'],
    ['RF parmak izi', 'verici kimliği, anomali tespiti'],
  ];
  uses.forEach(([tt, ss], i) => {
    const y = R.y + 60 + i * 58;
    const on = Math.floor(t * 0.8) % uses.length === i;
    D.roundRect(ctx, R.x + 22, y, R.w - 44, 46, 11); ctx.fillStyle = on ? withAlpha(a, 0.11) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, on ? 0.45 : 0.14); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, tt, R.x + 36, y + 20, { size: 12.8, family: 'display', weight: 600, color: on ? a : '#f4f8fd' });
    text(ctx, ss, R.x + 36, y + 37, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.58)' });
  });
  // uyarılar
  const wY = R.y + 314;
  roundRect(ctx, R.x + 22, wY, R.w - 44, 118, 14); ctx.fillStyle = 'rgba(255,122,107,0.06)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,122,107,0.22)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'DİKKAT — YAPAY ZEKÂ SİHİR DEĞİLDİR', R.x + 38, wY + 26, { size: 11, family: 'mono', weight: 700, color: COL.coral, ls: 0.7 });
  const warns = ['Temiz, dengeli ve doğru etiketli veri şart', 'Dağılım kayması: eğitim dışı sinyalde çökebilir', 'Yanlış alarmın maliyeti hesaba katılmalı', 'Kararın nedenini açıklamak (XAI) kritik sistemlerde zorunlu'];
  warns.forEach((w, i) => text(ctx, `– ${w}`, R.x + 38, wY + 48 + i * 18, { size: 10.8, family: 'body', color: 'rgba(224,234,248,0.76)' }));
  // kapanış formülü
  roundRect(ctx, R.x + 22, R.y + 446, R.w - 44, 70, 14); ctx.fillStyle = withAlpha(COL.green, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(COL.green, 0.28); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Klasik DSP + öğrenme = melez sistem', R.x + R.w / 2, R.y + 476, { size: 16, family: 'display', weight: 600, color: COL.green, align: 'center' });
  text(ctx, 'Ön işleme, senkron ve FEC klasikten; sınıflandırma ve keşif öğrenmeden.', R.x + R.w / 2, R.y + 500, { size: 10.8, family: 'body', color: 'rgba(220,232,247,0.72)', align: 'center' });
}

// ---------- Sahne 4: Gelecek ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Geniş Bant, Yörünge ve Yarının Radyosu', 'Doğrudan RF örnekleme, açık kaynak yer istasyonları ve dağıtık alıcı dizileri.');
  K.photoPanel(ctx, 'img/history/ground-station.webp', 60, 186, 410, 272, {
    accent: a, t, badge: 'AÇIK KAYNAK YER İSTASYONU', caption: 'Aalto-1 yer istasyonu', credit: 'Foto: Aalto-yliopisto · CC BY-SA 4.0', alignY: 0.5,
  });
  const C = { x: 60, y: 478, w: 410, h: 248 };
  K.frame(ctx, C.x, C.y, C.w, C.h, { corners: b });
  K.panelHead(ctx, C.x + 22, C.y + 30, 'KAPANIŞ — TEMEL SENİNLE', null, b);
  D.paragraph(ctx, 'Antenden demodülasyona kurduğunuz zincir değişmiyor: örnekle, kaydır, süz, senkronla, çöz. Yeni çipler ve modeller yalnızca araçları değiştirir.', C.x + 22, C.y + 66, C.w - 44, { size: 12.8, color: 'rgba(224,234,248,0.8)', lh: 1.5, maxLines: 5 });
  const steps = ['Lab 01 · IQ Karıştırıcı', 'Lab 02 · DDC & Desimasyon', 'Lab 03 · Demodülatör', 'Lab 04 · Takımyıldız & Costas', 'Lab 05 · ADS-B / APT', 'Lab 06 · Spektrum & Waterfall'];
  steps.forEach((s, i) => text(ctx, s, C.x + 22 + (i % 2) * 196, C.y + 158 + Math.floor(i / 2) * 24, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.62)' }));
  text(ctx, 'Yalnızca açık ve yasal yayınları inceleyin.', C.x + 22, C.y + C.h - 14, { size: 10.6, family: 'mono', weight: 700, color: COL.green });

  // Sağ üst: yörünge sahnesi
  const O = { x: 496, y: 186, w: 1044, h: 302 };
  K.frame(ctx, O.x, O.y, O.w, O.h, { corners: a });
  K.panelHead(ctx, O.x + 22, O.y + 30, 'LEO KÜÇÜK UYDULAR + AÇIK KAYNAK YER İSTASYONLARI', 'SDR donanımı + yazılım demodülasyon = erişilebilir uzay haberleşmesi', a);
  // dünya ufku (panel altında, kırpılmış)
  const ex = O.x + O.w / 2 + 30, ey = O.y + O.h + 176, er = 236;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(O.x + 2, O.y + 48, O.w - 4, O.h - 50, 14); ctx.clip();
  const g = ctx.createRadialGradient(ex, ey, er * 0.72, ex, ey, er);
  g.addColorStop(0, '#071426'); g.addColorStop(0.92, '#0c2740'); g.addColorStop(1, '#164a70');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, er, Math.PI, TAU); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = withAlpha(a, 0.65); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(ex, ey, er, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke();
  ctx.strokeStyle = withAlpha(a, 0.16); ctx.lineWidth = 1.1;
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.ellipse(ex, ey, er * (1 - k * 0.1), 74 - k * 14, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); }
  for (let k = 0; k < 28; k++) { const sx = O.x + 30 + DSP.rand(k * 7.3 + 2) * (O.w - 60), sy = O.y + 62 + DSP.rand(k * 3.1 + 9) * 140; ctx.fillStyle = `rgba(220,236,255,${0.15 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.3 + k))})`; ctx.fillRect(sx, sy, 1.6, 1.6); }
  const ocy = O.y + 232;
  const sats = [
    { rx: 250, ry: 50, sp: 0.34, off: 0.05, c: a },
    { rx: 330, ry: 68, sp: 0.27, off: 0.30, c: b },
    { rx: 400, ry: 80, sp: 0.21, off: 0.62, c: COL.amber },
    { rx: 455, ry: 90, sp: 0.17, off: 0.86, c: COL.green },
  ];
  const station = [O.x + 112, O.y + 236];
  sats.forEach((sat, i) => {
    ctx.save(); ctx.strokeStyle = withAlpha(sat.c, 0.22); ctx.lineWidth = 1.2; ctx.setLineDash([3, 7]);
    ctx.beginPath(); ctx.ellipse(ex, ocy, sat.rx, sat.ry, 0, Math.PI, TAU); ctx.stroke(); ctx.restore();
    const frac = mod(t * sat.sp + sat.off, 1);
    const ang = Math.PI * 1.06 + frac * Math.PI * 0.88;
    const sx = ex + sat.rx * Math.cos(ang), sy = ocy + sat.ry * Math.sin(ang);
    const midX = (station[0] + sx) / 2, midY = Math.min(station[1], sy) - 54;
    const active = i === (Math.floor(mod(t * 0.25, 1) * 4) % 4);
    ctx.save(); ctx.strokeStyle = withAlpha(sat.c, active ? 0.5 : 0.22); ctx.lineWidth = active ? 1.7 : 1.2; ctx.setLineDash(active ? [] : [4, 6]);
    ctx.beginPath(); ctx.moveTo(station[0] + 8, station[1] - 28); ctx.quadraticCurveTo(midX, midY, sx, sy); ctx.stroke(); ctx.restore();
    for (let k = 0; k < (active ? 3 : 1); k++) {
      const s = mod(t * 0.5 + k / 3 + i * 0.21, 1), m = 1 - s;
      const px = m * m * (station[0] + 8) + 2 * m * s * midX + s * s * sx, py = m * m * (station[1] - 28) + 2 * m * s * midY + s * s * sy;
      D.glowDot(ctx, px, py, 2.8, sat.c, 10, Math.min(1, s * 7, (1 - s) * 7));
    }
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.cos(ang) * 0.4);
    ctx.fillStyle = withAlpha(sat.c, 0.34); ctx.strokeStyle = sat.c; ctx.lineWidth = 1.4;
    roundRect(ctx, -7, -7, 14, 14, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = withAlpha(sat.c, 0.22); [-30, 12].forEach((ox) => { roundRect(ctx, ox, -5, 18, 10, 2); ctx.fill(); ctx.stroke(); });
    ctx.restore();
    text(ctx, `LEO-${i + 1}`, sx, sy - 18, { size: 8.8, family: 'mono', weight: 600, color: withAlpha(sat.c, 0.82), align: 'center' });
  });
  ctx.restore();
  // yer istasyonu (sol)
  K.frame(ctx, station[0] - 82, station[1] - 60, 168, 92, { fill: 'rgba(6,12,22,0.8)', stroke: withAlpha(COL.green, 0.32), r: 12 });
  line(ctx, station[0], station[1] + 8, station[0], station[1] - 30, { color: COL.green, lw: 3 });
  ctx.save(); ctx.strokeStyle = COL.green; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(station[0] + 5, station[1] - 34, 19, Math.PI * 0.9, Math.PI * 1.78); ctx.stroke(); ctx.restore();
  D.glowDot(ctx, station[0] + 7, station[1] - 42, 4, COL.green, 12, 1);
  text(ctx, 'YER İSTASYONU', station[0] - 4, station[1] - 2, { size: 10.6, family: 'mono', weight: 700, color: COL.green, align: 'center' });
  text(ctx, 'SDR + yazılım demod', station[0] - 4, station[1] + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.6)', align: 'center' });
  tag(ctx, ex + 120, O.y + 84, 'açık kaynak demod · LEO geçişi', { color: a, bg: 'rgba(6,11,22,0.82)', border: withAlpha(a, 0.35), size: 9.8, align: 'center', upper: false });

  // Sağ alt: dört trend kartı
  const trends = [
    { t: 'DOĞRUDAN RF ÖRNEKLEME', s: 'RFSoC ADC → analog ön uç sadeleşir', c: COL.amber },
    { t: 'GHz GENİŞ BANT', s: 'anlık bant ↑ → daha çok kanal, daha çok veri', c: a },
    { t: 'DAĞITIK ALICI DİZİLERİ', s: 'çok alıcı → zayıf sinyal, TDOA, interferometri', c: b },
    { t: 'HABERLEŞME + ALGILAMA', s: 'aynı dalga hem taşır hem görür (ISAC)', c: COL.green },
  ];
  trends.forEach((tr, i) => {
    const x = 496 + i * 265, y = 506, w = 249, h = 220;
    D.roundRect(ctx, x, y, w, h, 18); ctx.fillStyle = 'rgba(8,14,27,0.76)'; ctx.fill(); ctx.strokeStyle = withAlpha(tr.c, 0.28); ctx.lineWidth = 1.2; ctx.stroke();
    // mini animasyon
    const mx = x + 18, my = y + 18, mw = w - 36, mh = 76;
    D.roundRect(ctx, mx, my, mw, mh, 10); ctx.fillStyle = 'rgba(3,7,14,0.6)'; ctx.fill();
    if (i === 0) {
      // örneklenmiş sinüs
      ctx.save(); ctx.beginPath();
      for (let k = 0; k <= 48; k++) { const xx = mx + 8 + (k / 48) * (mw - 16), yy = my + mh / 2 - Math.sin(k * 0.33 - t * 3) * 22; if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      ctx.strokeStyle = tr.c; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
      for (let k = 0; k <= 9; k++) { const kk = Math.floor(mod(k - t * 4, 10)); const xx = mx + 10 + (kk / 10) * (mw - 20), yy = my + mh / 2 - Math.sin(kk * 0.63 - t * 3) * 22; D.glowDot(ctx, xx, yy, 2.6, tr.c, 8, 0.9); }
    } else if (i === 1) {
      // geniş bant çubukları
      for (let k = 0; k < 16; k++) { const hh = 12 + 36 * Math.abs(Math.sin(t * 1.6 + k * 0.5)); ctx.fillStyle = withAlpha(tr.c, 0.3 + 0.4 * Math.abs(Math.sin(k * 0.9 + t))); ctx.fillRect(mx + 10 + k * ((mw - 20) / 16), my + mh - 8 - hh, (mw - 20) / 16 - 3, hh); }
    } else if (i === 2) {
      // alıcı dizisi + gelen dalgalar
      for (let k = 0; k < 6; k++) { const px = mx + 22 + k * ((mw - 44) / 5); line(ctx, px, my + mh - 14, px, my + mh - 36, { color: tr.c, lw: 2 }); circle(ctx, px, my + mh - 38, 3.4, { fill: tr.c }); }
      for (let k = 0; k < 3; k++) { const rr = mod(t * 26 + k * 18, 54); ctx.save(); ctx.strokeStyle = withAlpha(tr.c, 0.4 * (1 - rr / 54)); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(mx + mw / 2, my + 6, rr, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.restore(); }
    } else {
      // dalga + radar halkası
      K.tracePlot(ctx, mx + 8, my + 18, mw - 16, mh - 36, (uu) => Math.sin(TAU * 2.5 * uu + t * 4) * 0.7, { color: tr.c, lw: 1.8, fill: false, samples: 80, axes: false });
      circle(ctx, mx + mw / 2, my + mh / 2, 16 + 8 * Math.sin(t * 3), { stroke: withAlpha(tr.c, 0.5), lw: 1.4 });
    }
    text(ctx, tr.t, x + 18, y + 124, { size: 12.2, family: 'mono', weight: 700, color: tr.c, maxWidth: w - 36 });
    text(ctx, tr.s, x + 18, y + 150, { size: 11, family: 'body', color: 'rgba(220,232,247,0.72)', maxWidth: w - 36 });
    K.meter(ctx, x + 18, y + h - 24, w - 36, 4, 0.45 + 0.3 * Math.sin(t * 0.9 + i * 1.2) ** 2, { color: tr.c });
  });
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
