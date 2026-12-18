// Lab 02 — Modülasyon Osiloskobu: AM, FM, ASK, FSK, BPSK karşılaştırması
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const BITS = [1, 0, 1, 1];
const Rb = 4; // bit/s (görsel normalize zaman)
// Box-Muller Gauss gürültü tablosu (birim varyans, σ = 1)
const NOISE = Array.from({ length: 1024 }, (_, i) => {
  const u1 = Math.max(1e-7, D.rand(i * 2.13 + 9.4)), u2 = D.rand(i * 5.71 + 3.17);
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(D.TAU * u2);
});
const noiseAt = (x) => {
  const i = Math.floor(x), f = x - i;
  const a = NOISE[((i % 1024) + 1024) % 1024], b = NOISE[(((i + 1) % 1024) + 1024) % 1024];
  return (a * (1 - f) + b * f) / Math.sqrt((1 - f) * (1 - f) + f * f);
};
// FSK için s = 0'dan itibaren analitik sürekli faz integrali (sol kenarda faz sıçraması olmaz!)
const BIT_PREFIX = [0, 1, 0, 1]; // BITS = [1,0,1,1] → [+1,-1,+1,+1] kümülatif toplamları; periyot toplamı = +2
function fskPhase(s, fc, df) {
  const k = Math.floor(s * Rb);
  const rem = s - k / Rb;
  const q = Math.floor(k / 4);
  const r = ((k % 4) + 4) % 4;
  const integSign = (q * 2 + BIT_PREFIX[r]) / Rb + (BITS[r] ? 1 : -1) * rem;
  return D.TAU * (fc * s + 0.5 * df * integSign);
}
const bitAt = (s) => BITS[((Math.floor(s * Rb) % BITS.length) + BITS.length) % BITS.length];
const sinc = (x) => (Math.abs(x) < 1e-8 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));
const besselJ = (n, x) => {
  // J_n(x) = Σ (-1)^m (x/2)^(2m+n) / (m! (m+n)!), kararlı terim özyinelemesiyle
  let term = Math.pow(x / 2, n);
  for (let k = 2; k <= n; k++) term /= k;
  let sum = term;
  for (let m = 0; m < 90; m++) {
    term *= -(x * x / 4) / ((m + 1) * (m + n + 1));
    sum += term;
    if (Math.abs(term) < 1e-13) break;
  }
  return sum;
};

const TYPE = {
  am: { name: 'AM — Genlik Modülasyonu', sub: 'Bilgi taşıyıcının genliğinde (zarfında)' },
  fm: { name: 'FM — Frekans Modülasyonu', sub: 'Bilgi taşıyıcının anlık frekansında; genlik sabit' },
  ask: { name: 'ASK / OOK — Genlik Kaydırmalı Anahtarlama', sub: 'Bit 1 → taşıyıcı var, bit 0 → taşıyıcı yok' },
  fsk: { name: 'FSK — Frekans Kaydırmalı Anahtarlama', sub: 'Bit 1 → f_c + Δf/2, bit 0 → f_c − Δf/2' },
  bpsk: { name: 'BPSK — İkili Faz Kaydırmalı Anahtarlama', sub: 'Bit 1 → 0° faz, bit 0 → 180° faz' },
};

function model(type, st) {
  const { fm, fc, idx } = st;
  const info = { ...TYPE[type], spec: type, bw: 0, bwNote: '', idxText: '', formula: '', note: '', char: '', mod: 'sürekli dalga' };
  if (type === 'am') {
    const m = idx;
    info.m = m; info.scale = 1 / (1 + Math.max(0.05, m));
    info.over = m > 1.0001;
    info.eta = (m * m / (2 + m * m)) * 100;
    info.bw = 2 * fm; info.bwNote = '2·f_m (taşıyıcı + iki yan bant)';
    info.idxText = `m = ${m.toFixed(2)}${info.over ? '  ⚠ aşırı modülasyon' : ''}`;
    info.formula = 's(t) = A_c · [1 + m·x(t)] · cos(2π f_c t)';
    info.note = info.over
      ? 'm > 1: zarf sıfırı geçip işaret değiştiriyor; zarf dedektörü bozulur, yan bantlar taşar. Bilgi artık zarfta kayıpsız okunamaz.'
      : 'Zarf mesajın kopyasıdır. Alıcı tek diyot + RC ile çözebilir; ama gücün büyük kısmı bilgi taşımayan taşıyıcıya gider.';
    info.char = `η = %${fmtNum(info.eta, 1)}`;
  } else if (type === 'fm') {
    const beta = idx; // β doğrudan modülasyon indeksi (0–2); Δf = β·f_m
    info.beta = beta; info.df = beta * fm;
    info.bw = 2 * (beta + 1) * fm; info.bwNote = 'Carson: 2(β + 1)·f_m';
    info.idxText = `β = ${beta.toFixed(2)} · Δf = ${fmtNum(info.df, 1)} Hz`;
    info.formula = 's(t) = A_c · cos(2π f_c t + β·sin(2π f_m t))';
    info.note = 'Genlik sabit kaldığı için alıcı limiter ile genlik gürültüsünü kırpar. Bedeli: β büyüdükçe Carson kuralına göre bant genişler.';
    info.char = 'sabit zarf';
  } else if (type === 'ask') {
    info.bw = 2 * Rb; info.bwNote = '≈ 2·R_b (null-to-null, NRZ dikdörtgen)';
    info.idxText = `${Rb} bit/s · 1 bit/sembol`;
    info.formula = 's(t) = b_k · A · cos(2π f_c t),   b_k ∈ {0, 1}';
    info.note = 'En basit dijital modülasyon; zarf dedektörüyle çözülür. Ancak genlik gürültüsüne ve sönümlenmeye (fading) en açık yöntemdir.';
    info.char = 'OOK · basit';
    info.mod = '1 bit/sembol';
  } else if (type === 'fsk') {
    info.df = 1 + idx * 3;
    info.bw = 2 * info.df + 2 * Rb; info.bwNote = '≈ 2Δf + 2R_b (Δf tepe sapma)';
    info.idxText = `Δf = ${fmtNum(info.df, 1)} Hz (tonlar f_c ± ${fmtNum(info.df / 2, 1)} Hz)`;
    info.formula = 'f_i(t) = f_c ± Δf/2,   b_k’ye göre';
    info.note = 'Sabit zarf, genlik gürültüsüne ve bazı sönümlenmelere dayanıklıdır. Yan bantlar iki ton çevresinde genişler; bant verimi düşer.';
    info.char = 'sabit zarf';
    info.mod = '1 bit/sembol';
  } else {
    info.bw = 2 * Rb; info.bwNote = '≈ 2·R_b (null-to-null, NRZ)';
    info.idxText = `${Rb} bit/s · 1 bit/sembol`;
    info.formula = 's(t) = ±A · cos(2π f_c t),   b_k = 1 → +, 0 → −';
    info.note = 'Faz 180° kayar; genlik sabittir ve iki sembol I/Q düzleminde zıt kutupludur. Bu yüzden AWGN’de en dayanıklı temel düzenlerden biridir.';
    info.char = '2 faz · 1 bit';
    info.mod = '1 bit/sembol';
  }
  return info;
}

function baseband(type, s, st) {
  if (type === 'am' || type === 'fm') return Math.cos(D.TAU * st.fm * s);
  return bitAt(s) ? 0.82 : -0.82;
}
function modulated(type, s, st, info, integ = null) {
  const { fc } = st;
  if (type === 'am') return info.scale * (1 + info.m * Math.cos(D.TAU * st.fm * s)) * Math.cos(D.TAU * fc * s);
  if (type === 'fm') return Math.cos(D.TAU * fc * s + info.beta * Math.sin(D.TAU * st.fm * s));
  if (type === 'ask') return bitAt(s) * Math.cos(D.TAU * fc * s) * 0.92;
  if (type === 'fsk') {
    // integ: birikimli faz (rad) dışarıdan hesaplanır
    return Math.cos(integ != null ? integ : D.TAU * fc * s);
  }
  return (bitAt(s) ? 1 : -1) * Math.cos(D.TAU * fc * s) * 0.9;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Modülasyon osiloskobu"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-type', 'Modülasyon türü', [{ v: 'am', l: 'AM' }, { v: 'fm', l: 'FM' }, { v: 'ask', l: 'ASK' }, { v: 'fsk', l: 'FSK' }, { v: 'bpsk', l: 'BPSK' }], 'am', { wide: true })}
      ${ctlSlider('r-fm', 'Mesaj frekansı f_m', 1, 4, 0.1, 2.0, (v) => `${fmtNum(v, 1)} Hz`)}
      ${ctlSlider('r-fc', 'Taşıyıcı frekansı f_c', 8, 24, 0.5, 14, (v) => `${fmtNum(v, 1)} Hz`)}
      ${ctlSlider('r-idx', 'İndeks (m) / β', 0, 2, 0.05, 0.8, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-snr', 'Kanal SNR (AWGN)', 0, 30, 1, 18, (v) => `${v} dB`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-mod', l: 'Sembol yapısı' }, { id: 'ro-bw', l: 'Bant genişliği' }, { id: 'ro-char', l: 'Karakter / verim' }, { id: 'ro-idx', l: 'Parametre' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { type: 'am', fm: 2.0, fc: 14, idx: 0.8, snr: 18 };
  bindSeg(root, 'seg-type', state, 'type');
  bindRange(root, 'r-fm', state, 'fm', (v) => `${fmtNum(v, 1)} Hz`);
  bindRange(root, 'r-fc', state, 'fc', (v) => `${fmtNum(v, 1)} Hz`);
  bindRange(root, 'r-idx', state, 'idx', (v) => fmtNum(v, 2));
  bindRange(root, 'r-snr', state, 'snr', (v) => `${v} dB`);

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function drawSpectrum(type, info, st, cx, baseY, halfW, topY) {
    const accent = '#4fd1e3', accent2 = '#9a8cff', amber = '#fbbf24';
    // Eksen
    D.line(ctx, cx - halfW, baseY, cx + halfW, baseY, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
    for (let i = -2; i <= 2; i++) {
      const x = cx + (halfW * i) / 3;
      D.line(ctx, x, baseY, x, baseY + 4, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    }
    D.text(ctx, 'f_c', cx, baseY + 20, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
    const maxH = baseY - topY;
    let specSpan = 6;
    if (type === 'am' || type === 'fm') {
      let lines = [];
      if (type === 'am') {
        specSpan = Math.max(st.fm * 3.2, 5);
        const scale = halfW / specSpan;
        const hC = maxH * 0.78;
        const hS = hC * Math.min(1.1, info.m / 2);
        lines = [
          { dx: -st.fm, p: hS, c: accent2, l: 'f_c − f_m', a: 0.9 },
          { dx: 0, p: hC, c: amber, l: 'taşıyıcı', a: 1 },
          { dx: st.fm, p: hS, c: accent2, l: 'f_c + f_m', a: 0.9 },
        ].map((o) => ({ ...o, x: cx + o.dx * scale }));
      } else {
        const K = Math.min(9, Math.ceil(info.beta + 2.5));
        specSpan = Math.max(st.fm * (K + 0.8), 7);
        const scale = halfW / specSpan;
        let raw = [];
        let maxAbs = 0;
        for (let k = -K; k <= K; k++) { const v = Math.abs(besselJ(Math.abs(k), info.beta)); raw.push({ k, v }); maxAbs = Math.max(maxAbs, v); }
        maxAbs = Math.max(maxAbs, 1e-6);
        lines = raw.map(({ k, v }) => ({
          x: cx + k * st.fm * scale, p: (v / maxAbs) * maxH * 0.84, c: k === 0 ? amber : accent, a: 0.35 + 0.65 * (v / maxAbs), l: k === 0 ? 'f_c' : '',
        }));
      }
      lines.forEach((o) => {
        ctx.save();
        ctx.globalAlpha = o.a;
        ctx.strokeStyle = o.c; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
        ctx.shadowColor = o.c; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.moveTo(o.x, baseY); ctx.lineTo(o.x, baseY - Math.max(3, o.p)); ctx.stroke();
        ctx.restore();
        D.circle(ctx, o.x, baseY - Math.max(3, o.p), 3.2, { fill: o.c });
      });
    } else {
      specSpan = type === 'fsk' ? info.df / 2 + Rb * 2.2 : Rb * 2.8;
      const centers = type === 'fsk' ? [{ f: -info.df / 2, c: accent }, { f: info.df / 2, c: accent2 }] : [{ f: 0, c: accent2 }];
      centers.forEach((ctr) => {
        D.plot(ctx, (u) => {
          const df = (u * 2 - 1) * specSpan;
          const rel = (df - ctr.f) / Rb;
          const mag = Math.abs(sinc(rel)) * 0.84;
          return -mag;
        }, { x: cx - halfW, y: baseY - 4, w: halfW * 2, amp: maxH * 0.8, color: ctr.c, lw: 2.2, alpha: type === 'fsk' ? 0.9 : 1, samples: 180, glow: 8 });
      });
      // ASK / OOK: DC bileşen nedeniyle f_c'de ayrık taşıyıcı çizgisi bulunur
      if (type === 'ask') {
        D.line(ctx, cx, baseY, cx, baseY - maxH * 0.86, { color: amber, lw: 2.8 });
        D.circle(ctx, cx, baseY - maxH * 0.86, 3.2, { fill: amber });
      } else {
        D.line(ctx, cx, baseY, cx, baseY - 8, { color: 'rgba(255,255,255,0.4)', lw: 1.2, dash: [3, 4] });
      }
    }
    // Bant genişliği oku (gerçek spektrum ölçeğine bağlı!)
    const arrowW = D.clamp((info.bw / (2 * specSpan)) * (halfW * 2), 28, halfW * 1.92);
    D.line(ctx, cx - arrowW / 2, baseY + 40, cx + arrowW / 2, baseY + 40, { color: amber, lw: 1.6 });
    D.line(ctx, cx - arrowW / 2, baseY + 35, cx - arrowW / 2, baseY + 45, { color: amber, lw: 1.6 });
    D.line(ctx, cx + arrowW / 2, baseY + 35, cx + arrowW / 2, baseY + 45, { color: amber, lw: 1.6 });
    D.text(ctx, `B ≈ ${fmtNum(info.bw, 1)} Hz`, cx, baseY + 62, { size: 13, family: 'mono', weight: 600, color: amber, align: 'center' });
  }

  function draw(t) {
    prepare();
    const st = state, type = st.type, info = model(type, st);
    labBg(ctx, '#4fd1e3', '#9a8cff');
    const accent = '#4fd1e3', accent2 = '#9a8cff', amber = '#fbbf24';
    const sStart = -t * 0.34;
    const NS = 520;
    const noiseSigma = Math.SQRT1_2 * Math.pow(10, -st.snr / 20);

    // Readout'lar
    ro('ro-mod', info.mod);
    ro('ro-bw', `≈ ${fmtNum(info.bw, 1)} Hz`);
    ro('ro-char', info.char);
    ro('ro-idx', info.idxText);

    // ---------- Panel A: Mesaj ----------
    const A = { x: 26, y: 22, w: 804, h: 152 };
    D.panel(ctx, A.x, A.y, A.w, A.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'MESAJ (BASEBAND)', A.x + 18, A.y + 25, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.5 });
    D.text(ctx, type === 'am' || type === 'fm' ? `x(t) = cos(2π·${fmtNum(st.fm, 1)}·t)` : 'bit dizisi:  1  0  1  1   (4 bit/s)', A.x + A.w - 18, A.y + 25, { size: 12, family: 'mono', color: 'rgba(212,227,247,0.62)', align: 'right' });
    const ax0 = A.x + 26, ax1 = A.x + A.w - 26, aw = ax1 - ax0, amc = A.y + 88, amAmp = 38;
    D.line(ctx, ax0, amc, ax1, amc, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.plot(ctx, (u) => baseband(type, sStart + u, st), { x: ax0, y: amc, w: aw, amp: -amAmp, color: amber, lw: 2.6, samples: NS, glow: 8 });
    if (type !== 'am' && type !== 'fm') {
      // bit sınırları ve etiketleri
      const first = Math.floor(sStart * Rb), last = Math.floor((sStart + 1) * Rb);
      for (let b = first; b <= last; b++) {
        const sb = b / Rb, xb = ax0 + (sb - sStart) * aw;
        if (xb > ax0 + 4 && xb < ax1 - 4) D.line(ctx, xb, amc - 44, xb, amc + 44, { color: 'rgba(255,255,255,0.13)', lw: 1, dash: [4, 5] });
        const xm = ax0 + (sb + 0.5 / Rb - sStart) * aw;
        if (xm > ax0 + 12 && xm < ax1 - 12) D.text(ctx, String(BITS[((b % BITS.length) + BITS.length) % BITS.length]), xm, A.y + A.h - 15, { size: 11, family: 'mono', weight: 600, color: 'rgba(232,242,255,0.55)', align: 'center' });
      }
    } else {
      D.text(ctx, 'analog mesaj — sürekli zaman', A.x + A.w - 18, A.y + A.h - 14, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
    }

    // ---------- Panel B: Modüleli sinyal ----------
    const B = { x: 26, y: 186, w: 804, h: 304 };
    D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'MODÜLELİ SİNYAL — KANAL ÇIKIŞI', B.x + 18, B.y + 26, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.5 });
    D.tag(ctx, B.x + B.w - 18, B.y + 26, `SNR ${st.snr} dB`, { color: st.snr >= 15 ? accent : st.snr >= 8 ? amber : '#ff7a6b', bg: 'rgba(255,255,255,0.055)', border: 'rgba(255,255,255,0.11)', size: 11.5, align: 'right', upper: true, ls: 0.5 });
    D.text(ctx, info.name, B.x + 18, B.y + 54, { size: 16.5, family: 'display', weight: 600, color: '#f4f8fd' });
    D.text(ctx, info.idxText, B.x + 18, B.y + 76, { size: 12.5, family: 'mono', color: info.over ? '#ff8d80' : 'rgba(216,230,248,0.62)' });
    const bx0 = B.x + 24, bx1 = B.x + B.w - 24, bw = bx1 - bx0, byc = B.y + 186, bAmp = 86;
    // Increment lines
    D.line(ctx, bx0, byc, bx1, byc, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    // Sembol sınırları (dijital)
    if (type !== 'am' && type !== 'fm') {
      const first = Math.floor(sStart * Rb), last = Math.floor((sStart + 1) * Rb);
      for (let b = first; b <= last; b++) {
        const xb = bx0 + (b / Rb - sStart) * bw;
        if (xb > bx0 + 3 && xb < bx1 - 3) D.line(ctx, xb, byc - 96, xb, byc + 96, { color: 'rgba(255,255,255,0.09)', lw: 1, dash: [4, 6] });
      }
    }
    // Zarf (AM) veya sabit zarf (FM) kılavuzları (amp negatif: +1 yukarı)
    if (type === 'am') {
      const plotEnv = (sign) => D.plot(ctx, (u) => sign * info.scale * (1 + info.m * Math.cos(D.TAU * st.fm * (sStart + u))), { x: bx0, y: byc, w: bw, amp: -bAmp, color: info.over ? '#ff7a6b' : amber, lw: 1.7, dash: [5, 5], alpha: 0.8, samples: 260 });
      plotEnv(1); plotEnv(-1);
    } else if (type === 'fm' || type === 'fsk') {
      D.line(ctx, bx0, byc - bAmp * 0.96, bx1, byc - bAmp * 0.96, { color: 'rgba(154,140,255,0.42)', lw: 1.4, dash: [5, 6] });
      D.line(ctx, bx0, byc + bAmp * 0.96, bx1, byc + bAmp * 0.96, { color: 'rgba(154,140,255,0.42)', lw: 1.4, dash: [5, 6] });
      D.text(ctx, 'sabit zarf', bx1 - 8, byc - bAmp * 0.96 - 8, { size: 11.5, family: 'mono', color: 'rgba(184,174,255,0.76)', align: 'right' });
    } else if (type === 'bpsk') {
      D.line(ctx, bx0, byc - bAmp * 0.94, bx1, byc - bAmp * 0.94, { color: 'rgba(154,140,255,0.32)', lw: 1.3, dash: [5, 6] });
      D.line(ctx, bx0, byc + bAmp * 0.94, bx1, byc + bAmp * 0.94, { color: 'rgba(154,140,255,0.32)', lw: 1.3, dash: [5, 6] });
    }
    // Sinyal (FSK'da analitik sürekli faz; AWGN gerçek RMS σ ile kalibre)
    const plotWave = (fn) => {
      ctx.save();
      ctx.strokeStyle = accent; ctx.lineWidth = 2.7; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.shadowColor = accent; ctx.shadowBlur = 14;
      ctx.beginPath();
      let px = 0, py = 0;
      for (let i = 0; i <= NS; i++) {
        const u = i / NS;
        const v = fn(u);
        px = bx0 + u * bw; py = byc - bAmp * v;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };
    plotWave((u) => {
      const s = sStart + u;
      const integ = type === 'fsk' ? fskPhase(s, st.fc, info.df) : null;
      const v = modulated(type, s, st, info, integ);
      const nz = noiseSigma * noiseAt(u * 900 + t * 180);
      return D.clamp(v + nz, -1.18, 1.18);
    });
    if (info.over) {
      D.tag(ctx, bx0 + 4, B.y + B.h - 20, '⚠ AŞIRI MODÜLASYON: zarf kesiliyor, bilgi bozuluyor', { color: '#ff9d91', bg: 'rgba(255,122,107,0.12)', border: 'rgba(255,122,107,0.35)', size: 11.5, ls: 0.4 });
    } else {
      D.text(ctx, type === 'am' ? 'kesikli çizgi: zarf = A_c(1 + m·x(t))' : (type === 'fm' ? 'frekans sapması mesajla değişiyor; tepe değer sabit' : 'dikey çizgiler: sembol sınırları'), bx0 + 4, B.y + B.h - 18, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.46)' });
    }

    // ---------- Panel C: Spektrum + not ----------
    const C = { x: 844, y: 22, w: 410, h: 468 };
    D.panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'SPEKTRUM (ŞEMATİK)', C.x + 18, C.y + 26, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.5 });
    D.text(ctx, info.sub, C.x + 18, C.y + 50, { size: 12.8, family: 'body', color: 'rgba(212,226,246,0.62)' });
    drawSpectrum(type, info, st, C.x + C.w / 2, C.y + 218, C.w / 2 - 36, C.y + 86);
    D.line(ctx, C.x + 20, C.y + 308, C.x + C.w - 20, C.y + 308, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, info.formula, C.x + 20, C.y + 336, { size: 14.5, family: 'mono', weight: 500, color: '#f2f7fd', maxWidth: C.w - 40 });
    D.paragraph(ctx, info.note, C.x + 20, C.y + 362, C.w - 40, { size: 13, weight: 500, color: 'rgba(214,228,246,0.7)', lh: 1.52, maxLines: 5 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
