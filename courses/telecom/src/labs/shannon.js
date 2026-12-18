// Lab 04 — Entropi & Kapasite: 4 sembollü kaynak entropisi + Shannon-Hartley kapasitesi
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';

const SYMS = ['A', 'B', 'C', 'D'];
const symColor = ['#a78bfa', '#8b9cff', '#5ad7e8', '#fbbf24'];
const bwFromLog = (v) => Math.pow(10, (3 * v) / 100); // MHz, 1..1000
const fmtBw = (v) => {
  const mhz = bwFromLog(v);
  if (mhz >= 1000) return '1 GHz';
  return `${fmtNum(mhz, 1)} MHz`;
};
const fmtCap = (bps) => {
  if (bps >= 1e9) return `${fmtNum(bps / 1e9, 2)} Gbit/s`;
  if (bps >= 1e6) return `${fmtNum(bps / 1e6, 1)} Mbit/s`;
  if (bps >= 1e3) return `${fmtNum(bps / 1e3, 1)} kbit/s`;
  return `${fmtNum(bps, 0)} bit/s`;
};

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Entropi ve Shannon kapasitesi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-w1', 'Sembol A ağırlığı', 0, 100, 5, 25, (v) => `${v}`)}
      ${ctlSlider('r-w2', 'Sembol B ağırlığı', 0, 100, 5, 25, (v) => `${v}`)}
      ${ctlSlider('r-w3', 'Sembol C ağırlığı', 0, 100, 5, 25, (v) => `${v}`)}
      ${ctlSlider('r-w4', 'Sembol D ağırlığı', 0, 100, 5, 25, (v) => `${v}`)}
      ${ctlSlider('r-bw', 'Kanal bant genişliği B', 0, 100, 1, 70, fmtBw)}
      ${ctlSlider('r-snr', 'Kanal SNR', -10, 50, 1, 20, (v) => `${v} dB`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-h', l: 'Entropi H(X)', big: true }, { id: 'ro-imax', l: 'Sembol sürprizi (max)' }, { id: 'ro-bw', l: 'Bant genişliği' }, { id: 'ro-eta', l: 'Spektral verim η' }, { id: 'ro-c', l: 'Kapasite C', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { w1: 25, w2: 25, w3: 25, w4: 25, bwLog: 70, snr: 20 };
  bindRange(root, 'r-w1', state, 'w1', (v) => `${v}`);
  bindRange(root, 'r-w2', state, 'w2', (v) => `${v}`);
  bindRange(root, 'r-w3', state, 'w3', (v) => `${v}`);
  bindRange(root, 'r-w4', state, 'w4', (v) => `${v}`);
  bindRange(root, 'r-bw', state, 'bwLog', fmtBw);
  bindRange(root, 'r-snr', state, 'snr', (v) => `${v} dB`);

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#a78bfa', '#fbbf24');
    const accent = '#a78bfa', accent2 = '#fbbf24', cyan = '#5ad7e8', green = '#6ee7a8';
    // --- Hesaplar ---
    const raw = [state.w1, state.w2, state.w3, state.w4].map((w) => Math.max(0, w));
    const sumRaw = raw.reduce((a, b) => a + b, 0);
    const empty = sumRaw <= 0;
    const ps = raw.map((w) => (empty ? 0 : w / sumRaw));
    const surprises = ps.map((p) => (p > 0 ? -Math.log2(p) : 0));
    const H = ps.reduce((s, p, i) => s + (p > 0 ? p * surprises[i] : 0), 0);
    const imax = Math.max(0, ...ps.filter((p) => p > 0).map((p) => -Math.log2(p)));
    const B_MHz = bwFromLog(state.bwLog), B_Hz = B_MHz * 1e6;
    const snrLin = Math.pow(10, state.snr / 10);
    const eta = Math.log2(1 + snrLin);
    const C = B_Hz * eta;

    ro('ro-h', `${fmtNum(H, 3)} bit/sembol`);
    ro('ro-imax', ps.some((p) => p > 0) ? `${fmtNum(imax, 2)} bit` : '—');
    ro('ro-bw', fmtBw(state.bwLog));
    ro('ro-eta', `${fmtNum(eta, 2)} bit/s/Hz`);
    ro('ro-c', fmtCap(C));

    // ================= SOL PANEL: ENTROPİ =================
    const L = { x: 24, y: 18, w: 606, h: 484 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KAYNAK BELİRSİZLİĞİ — ENTROPİ', L.x + 22, L.y + 27, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.5 });
    D.text(ctx, 'H(X) = −Σ p_i · log₂ p_i  =  Σ p_i · log₂(1/p_i)', L.x + 22, L.y + 54, { size: 15.5, family: 'mono', weight: 500, color: 'rgba(240,245,252,0.9)' });
    // Büyük H
    D.text(ctx, fmtNum(H, 3), L.x + 24, L.y + 118, { size: 54, family: 'display', weight: 600, color: '#f7f9fd', ls: -1.5 });
    const hw = D.measureText(ctx, fmtNum(H, 3), { size: 54, family: 'display', weight: 600 });
    D.text(ctx, 'bit / sembol', L.x + 34 + hw, L.y + 114, { size: 15, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    // Maksimum 2 bit göstergesi (H değerinin altında, tam genişlik)
    const gx = L.x + 24, gx1 = L.x + L.w - 26, gy = L.y + 146, gw = gx1 - gx;
    D.text(ctx, 'MAKSİMUM log₂4 = 2 bit', gx, gy - 12, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)', ls: 0.8 });
    D.roundRect(ctx, gx, gy, gw, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    ctx.save(); ctx.shadowColor = accent; ctx.shadowBlur = 12;
    const gg = ctx.createLinearGradient(gx, 0, gx + gw, 0); gg.addColorStop(0, accent); gg.addColorStop(1, '#e9d5ff');
    D.roundRect(ctx, gx, gy, Math.max(4, gw * (H / 2)), 10, 5); ctx.fillStyle = gg; ctx.fill(); ctx.restore();
    D.circle(ctx, gx + gw * (H / 2), gy + 5, 6, { fill: '#fff', stroke: accent, lw: 2.5 });
    D.text(ctx, empty ? '⚠ Tüm ağırlıklar 0 — en az bir sembole ağırlık verin' : '%' + fmtNum((H / 2) * 100, 0) + ' azami entropi', gx, gy + 25, { size: 11.5, family: 'mono', color: empty ? '#fbbf24' : 'rgba(214,228,246,0.56)' });
    D.text(ctx, 'Σw = ' + fmtNum(raw.reduce((a, b) => a + b, 0), 0), gx1, gy + 25, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.46)', align: 'right' });
    // Sembol kartları
    const cardsX = L.x + 22, cardsY = L.y + 186, cardsW = L.w - 44, cardsH = 202, gap = 10;
    const cw = (cardsW - gap * 3) / 4;
    for (let i = 0; i < 4; i++) {
      const cx = cardsX + i * (cw + gap), cy = cardsY;
      D.panel(ctx, cx, cy, cw, cardsH, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.075)', r: 13 });
      D.text(ctx, SYMS[i], cx + 13, cy + 30, { size: 24, family: 'display', weight: 600, color: symColor[i] });
      D.text(ctx, `p=${fmtNum(ps[i], 2)}`, cx + cw - 11, cy + 30, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(234,242,252,0.82)', align: 'right' });
      // Çubuk (yükseklik p'ye orantılı; arka plan 0..1)
      const bx = cx + 18, bw = cw - 36, bTop = cy + 50, bBot = cy + 142;
      D.roundRect(ctx, bx, bTop, bw, bBot - bTop, 8); ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.fill();
      const bh = (bBot - bTop) * ps[i];
      ctx.save(); ctx.shadowColor = symColor[i]; ctx.shadowBlur = 14;
      const bg = ctx.createLinearGradient(0, bBot - bh, 0, bBot); bg.addColorStop(0, symColor[i]); bg.addColorStop(1, D.withAlpha(symColor[i], 0.35));
      D.roundRect(ctx, bx, bBot - bh, bw, Math.max(0, bh), 8); ctx.fillStyle = bg; ctx.fill(); ctx.restore();
      D.text(ctx, 'p', bx + bw / 2, bTop - 5, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.38)', align: 'center' });
      D.text(ctx, 'sürpriz', cx + 14, cy + 168, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.48)', ls: 0.6 });
      D.text(ctx, ps[i] === 0 ? '— (imkânsız)' : `${fmtNum(surprises[i], 2)} bit`, cx + 14, cy + 188, { size: 13, family: 'mono', weight: 600, color: ps[i] === 0 ? 'rgba(210,224,244,0.4)' : accent2 });
    }
    D.paragraph(ctx, 'Nadir olay çok sürpriz taşır (yüksek −log₂p); sık olay az. Eşit olasılıkta belirsizlik maksimumdur (2 bit). Bir sembol kesinleşirse entropi sıfıra düşer — sıkıştırılabilecek hiçbir şey kalmaz.', L.x + 24, L.y + 424, L.w - 48, { size: 12.8, weight: 500, color: 'rgba(210,225,244,0.66)', lh: 1.52, maxLines: 4 });

    // ================= SAĞ PANEL: KAPASİTE =================
    const R = { x: 650, y: 18, w: 606, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KANAL KAPASİTESİ — SHANNON–HARTLEY', R.x + 22, R.y + 27, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.5 });
    D.text(ctx, 'C = B · log₂(1 + SNR)   [bit/s]', R.x + 22, R.y + 54, { size: 18, family: 'mono', weight: 600, color: '#f7f9fd' });
    // Eğri alanı
    const px0 = R.x + 64, px1 = R.x + R.w - 28, py0 = R.y + 88, py1 = R.y + 310;
    const pw = px1 - px0, ph = py1 - py0;
    const snrMin = -10, snrMax = 50, etaMax = 18;
    const mapX = (db) => px0 + ((db - snrMin) / (snrMax - snrMin)) * pw;
    const mapY = (v) => py1 - (Math.min(etaMax, v) / etaMax) * ph;
    // Izgara
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let db = 0; db <= 50; db += 10) { ctx.beginPath(); ctx.moveTo(mapX(db), py0); ctx.lineTo(mapX(db), py1); ctx.stroke(); }
    for (let v = 0; v <= 18; v += 3) { ctx.beginPath(); ctx.moveTo(px0, mapY(v)); ctx.lineTo(px1, mapY(v)); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, px0, py0 - 6, px0, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.line(ctx, px0, py1, px1 + 8, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    // Eksen etiketleri
    [-10, 0, 10, 20, 30, 40, 50].forEach((db) => D.text(ctx, `${db}`, mapX(db), py1 + 19, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' }));
    [0, 6, 12, 18].forEach((v) => D.text(ctx, `${v}`, px0 - 12, mapY(v), { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right', baseline: 'middle' }));
    D.text(ctx, 'SNR (dB)', px1, py1 + 36, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
    D.text(ctx, 'η (bit/s/Hz)', px0 - 8, py0 - 12, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.5)' });
    // Eğri altı dolgu + eğri
    const N = 180;
    ctx.save(); ctx.beginPath(); ctx.moveTo(mapX(snrMin), py1);
    for (let i = 0; i <= N; i++) { const db = snrMin + ((snrMax - snrMin) * i) / N; const v = Math.log2(1 + Math.pow(10, db / 10)); ctx.lineTo(mapX(db), mapY(v)); }
    ctx.lineTo(mapX(snrMax), py1); ctx.closePath();
    const fg = ctx.createLinearGradient(0, py0, 0, py1); fg.addColorStop(0, 'rgba(251,191,36,0.22)'); fg.addColorStop(1, 'rgba(251,191,36,0.02)'); ctx.fillStyle = fg; ctx.fill(); ctx.restore();
    D.plot(ctx, (db) => Math.log2(1 + Math.pow(10, db / 10)) / etaMax, { x: px0, y: py1, w: pw, amp: -ph, color: accent2, lw: 3, glow: 12, samples: 260, from: 0, to: 1, fnArg: (u) => snrMin + u * (snrMax - snrMin) });
    // Çalışma noktası
    const mx = mapX(state.snr), my = mapY(eta);
    D.line(ctx, mx, py1, mx, my, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 5] });
    D.line(ctx, px0, my, mx, my, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 5] });
    D.glowDot(ctx, mx, my, 6.2, '#fff', 20, 1);
    const tipW = 166;
    const tipLeft = mx > px1 - tipW - 14;
    const tipX = tipLeft ? mx - tipW - 10 : mx + 10;
    const tipY = D.clamp(my - 34, py0 + 4, py1 - 34);
    D.panel(ctx, tipX, tipY, tipW, 28, { fill: 'rgba(8,13,24,0.92)', stroke: 'rgba(255,255,255,0.16)', r: 8 });
    D.text(ctx, `SNR ${state.snr} dB → η ${fmtNum(eta, 2)}`, tipX + tipW / 2, tipY + 14.5, { size: 10.6, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center', baseline: 'middle' });
    // Rejim notları (eğrinin üstündeki boş alanlara)
    D.text(ctx, 'düşük SNR: η ≈ SNR / ln 2', px0 + 8, py0 + 13, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    D.text(ctx, 'yüksek SNR: her +3 dB ≈ +1 bit/s/Hz', px1 - 8, py1 - 12, { size: 10.6, family: 'mono', color: 'rgba(236,243,252,0.74)', align: 'right' });
    // Alt büyük kapasite
    D.line(ctx, R.x + 22, R.y + 364, R.x + R.w - 22, R.y + 364, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'C =', R.x + 24, R.y + 404, { size: 18, family: 'mono', color: 'rgba(214,228,246,0.6)' });
    D.text(ctx, fmtCap(C), R.x + 64, R.y + 406, { size: 34, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.8 });
    D.text(ctx, `= ${fmtBw(state.bwLog)} × log₂(1 + ${fmtNum(snrLin, 1)})`, R.x + R.w - 24, R.y + 384, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
    D.paragraph(ctx, 'Bant genişliği B, C’yi doğrudan çarpar: B iki katına → kapasite iki katına. SNR ise logaritmik kazandırır; yüksek hızlarda güç pahalıdır. Formül bir sınırdır; kodlama ve modülasyon bu sınıra yaklaşmaya çalışır.', R.x + 24, R.y + 438, R.w - 48, { size: 12.6, weight: 500, color: 'rgba(210,225,244,0.66)', lh: 1.5, maxLines: 3 });
  }

  let raf = 0; const t0 = performance.now();
  // Animasyon sadece çalışma noktası ve gradyanlar için hafif; yine de sürekli çiz
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
