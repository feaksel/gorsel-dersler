// Lab 05 — QAM Takımyıldızı: gürültülü I/Q düzlemi, SER/BER ve BER eğrileri
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

// Q(x) = 0.5·erfc(x/√2), Abramowitz–Stegun 7.1.26 yaklaşımı
function qfunc(x) {
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const erfc = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z);
  return x >= 0 ? 0.5 * erfc : 1 - 0.5 * erfc;
}
function serTheoretical(M, esn0Db) {
  // Tam kare M-QAM SER: P_s = 1 - (1 - P_√M)², P_√M = 2(1 - 1/√M)·Q(√(3·Es/((M-1)N₀)))
  const esn0 = Math.pow(10, esn0Db / 10);
  const p1 = 2 * (1 - 1 / Math.sqrt(M)) * qfunc(Math.sqrt((3 * esn0) / (M - 1)));
  return D.clamp(1 - (1 - p1) * (1 - p1), 0, 1);
}
function berTheoretical(M, ebn0Db) {
  const k = Math.log2(M), esn0Db = ebn0Db + 10 * Math.log10(k);
  return serTheoretical(M, esn0Db) / k;
}
const supDigits = (n) => String(n).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]);
function fmtSci(x) {
  if (!Number.isFinite(x)) return '—';
  if (x >= 0.01) return fmtNum(x, 4);
  if (x <= 0) return '< 10⁻³⁰';
  const e = Math.floor(Math.log10(x)); const m = x / Math.pow(10, e);
  return `${fmtNum(m, 1)}×10${supDigits(e)}`;
}

const MODS = { 4: { name: 'QPSK', k: 2 }, 16: { name: '16-QAM', k: 4 }, 64: { name: '64-QAM', k: 6 }, 256: { name: '256-QAM', k: 8 } };

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="QAM takımyıldızı ve BER laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-mod', 'Modülasyon', [{ v: '4', l: 'QPSK' }, { v: '16', l: '16-QAM' }, { v: '64', l: '64-QAM' }, { v: '256', l: '256-QAM' }], '16', { wide: true })}
      ${ctlSlider('r-esn0', 'Es/N₀ (sembol SNR)', 0, 40, 0.5, 24, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlToggle('t-bounds', 'Karar sınırları', true, 'I/Q düzleminde karar bölgeleri')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-mod', l: 'Modülasyon' }, { id: 'ro-bps', l: 'Bit / sembol' }, { id: 'ro-esn0', l: 'Es/N₀' }, { id: 'ro-ebn0', l: 'Eb/N₀' }, { id: 'ro-ser', l: 'SER (teorik)' }, { id: 'ro-ber', l: 'BER (teorik)' }, { id: 'ro-evm', l: 'EVM (RMS)' }, { id: 'ro-obs', l: 'Gözlenen örnek hatası' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { mod: 16, esn0: 24, bounds: true };
  bindSeg(root, 'seg-mod', state, 'mod', () => {}, (v) => Number(v));
  bindRange(root, 'r-esn0', state, 'esn0', (v) => `${fmtNum(v, 1)} dB`);
  bindToggle(root, 't-bounds', state, 'bounds');

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#ff7a6b', '#55d6e8');
    const accent = '#ff7a6b', accent2 = '#55d6e8', amber = '#fbbf24', green = '#6ee7a8';
    const M = state.mod, k = Math.log2(M), sq = Math.sqrt(M);
    const m = MODS[M];
    const rawScale = 1 / Math.sqrt((M - 1) / 3); // ortalama sembol enerjisi = 1 olacak şekilde ölçek
    const esn0Db = state.esn0, snrLin = Math.pow(10, esn0Db / 10);
    const ebn0Db = esn0Db - 10 * Math.log10(k);
    const sigma = 1 / Math.sqrt(2 * snrLin);
    const ser = serTheoretical(M, esn0Db), ber = ser / k;
    const evm = 100 * sigma; // iki boyut toplamı: RMS hata vektörü = σ (tek boyut σ, E[|e|²]=2σ² = 1/SNR)
    const evmPct = 100 * Math.sqrt(1 / snrLin);

    ro('ro-mod', m.name);
    ro('ro-bps', `${k} bit/sembol`);
    ro('ro-esn0', `${fmtNum(esn0Db, 1)} dB`);
    ro('ro-ebn0', `${fmtNum(ebn0Db, 2)} dB`);
    ro('ro-ser', fmtSci(ser));
    ro('ro-ber', fmtSci(ber));
    ro('ro-evm', `%${fmtNum(evmPct, 2)}`);

    // ================= SOL: TAKIMYILDIZI =================
    const L = { x: 24, y: 20, w: 700, h: 480 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'I/Q TAKIMYILDIZI — GÜRÜLTÜLÜ ALIM', L.x + 20, L.y + 27, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.45 });
    D.text(ctx, `${m.name} · ${M} nokta · Gray eşleme`, L.x + 20, L.y + 52, { size: 16, family: 'display', weight: 600, color: '#f4f8fd' });
    // Kare alan
    const px = L.x + 26, py = L.y + 68, ps = 386, cx = px + ps / 2, cy = py + ps / 2;
    const span = M === 256 ? 1.82 : 1.64, sc = (ps / 2 - 14) / span;
    const mx = (v) => cx + v * sc, my = (v) => cy - v * sc;
    D.panel(ctx, px, py, ps, ps, { fill: 'rgba(3,7,14,0.62)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
    for (let i = -3; i <= 3; i++) { const gx = cx + (i * ps) / 8, gy = cy + (i * ps) / 8; ctx.beginPath(); ctx.moveTo(gx, py + 8); ctx.lineTo(gx, py + ps - 8); ctx.stroke(); ctx.beginPath(); ctx.moveTo(px + 8, gy); ctx.lineTo(px + ps - 8, gy); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, px + 12, cy, px + ps - 12, cy, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
    D.line(ctx, cx, py + 12, cx, py + ps - 12, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
    D.text(ctx, 'I', px + ps - 18, cy + 17, { size: 12, family: 'mono', weight: 600, color: 'rgba(212,228,248,0.6)', align: 'right' });
    D.text(ctx, 'Q', cx + 12, py + 24, { size: 12, family: 'mono', weight: 600, color: 'rgba(212,228,248,0.6)' });

    const levelRaw = (i) => 2 * i - (sq - 1);
    const norm = (i) => levelRaw(i) * rawScale;
    // Karar sınırları (tüm kademeler; 256-QAM'de 15 dikey + 15 yatay çizgi)
    if (state.bounds) {
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.11)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 5]);
      for (let i = 1; i < sq; i++) {
        // i-1 ve i seviyeleri arasındaki karar sınırı: ham orta nokta = 2i − sq
        const v = (2 * i - sq) * rawScale;
        ctx.beginPath(); ctx.moveTo(mx(v), py + 10); ctx.lineTo(mx(v), py + ps - 10); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px + 10, my(v)); ctx.lineTo(px + ps - 10, my(v)); ctx.stroke();
      }
      ctx.restore();
    }
    // İdeal noktalar ve gürültülü örnekler
    const sampleN = M <= 4 ? 12 : M <= 16 ? 9 : M <= 64 ? 6 : 4;
    let obsErrors = 0, obsTotal = 0;
    const gauss = (seed) => {
      const u1 = Math.max(1e-7, D.rand(seed)), u2 = D.rand(seed + 17.31);
      return Math.sqrt(-2 * Math.log(u1)) * Math.cos(D.TAU * u2);
    };
    ctx.save();
    for (let bi = 0; bi < sq; bi++) {
      for (let bq = 0; bq < sq; bq++) {
        const iv = norm(bi), qv = norm(bq);
        const dotR = M <= 16 ? 2.2 : M <= 64 ? 1.7 : 1.25;
        for (let n = 0; n < sampleN; n++) {
          const seed = 1000 + bi * 137.13 + bq * 71.7 + n * 29.3; // sabit tohum: bulut ve hata sayımı titremez
          const ni = gauss(seed) * sigma, nq = gauss(seed + 53.9) * sigma;
          const rx = iv + ni, rq = qv + nq;
          // En yakın ızgara indeksi → hata sayımı
          const estI = D.clamp(Math.round((rx / rawScale + (sq - 1)) / 2), 0, sq - 1);
          const estQ = D.clamp(Math.round((rq / rawScale + (sq - 1)) / 2), 0, sq - 1);
          const err = estI !== bi || estQ !== bq;
          obsTotal++; if (err) obsErrors++;
          const sx = mx(rx), sy = my(rq);
          if (sx > px + 5 && sx < px + ps - 5 && sy > py + 5 && sy < py + ps - 5) {
            ctx.globalAlpha = err ? 0.95 : 0.55;
            ctx.fillStyle = err ? '#ff3b4f' : accent2;
            ctx.beginPath(); ctx.arc(sx, sy, err ? dotR + 0.9 : dotR, 0, D.TAU); ctx.fill();
          }
        }
        // İdeal nokta (beyaz elmas)
        const ix = mx(iv), iy = my(qv);
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#f8fbff'; ctx.strokeStyle = '#07101c'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(ix, iy - 4.2); ctx.lineTo(ix + 4.2, iy); ctx.lineTo(ix, iy + 4.2); ctx.lineTo(ix - 4.2, iy); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Gray etiketleri (M ≤ 16)
        if (M <= 16) {
          const bitsPerAxis = k / 2;
          const gI = (bi ^ (bi >> 1)).toString(2).padStart(bitsPerAxis, '0');
          const gQ = (bq ^ (bq >> 1)).toString(2).padStart(bitsPerAxis, '0');
          D.text(ctx, gQ + gI, ix, iy - 12, { size: 10, family: 'mono', weight: 500, color: 'rgba(224,236,252,0.58)', align: 'center' });
        }
      }
    }
    ctx.restore();
    ro('ro-obs', `${obsErrors} / ${obsTotal}`);

    // Sağ bilgi sütunu (L paneli içinde)
    const ix0 = px + ps + 20, iw = L.x + L.w - ix0 - 16;
    D.text(ctx, 'Sembol', ix0, L.y + 84, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.48)', ls: 1.1 });
    D.text(ctx, m.name, ix0, L.y + 112, { size: 29, family: 'display', weight: 600, color: '#f6f9fd', ls: -0.8 });
    D.text(ctx, `${k} bit / sembol`, ix0, L.y + 136, { size: 14, family: 'mono', weight: 600, color: accent2 });
    D.line(ctx, ix0, L.y + 152, ix0 + iw, L.y + 152, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const rows = [
      ['Es/N₀', `${fmtNum(esn0Db, 1)} dB`, '#f4f8fd'],
      ['Eb/N₀', `${fmtNum(ebn0Db, 2)} dB`, '#f4f8fd'],
      ['EVM (RMS)', `%${fmtNum(evmPct, 2)}`, evmPct > 12 ? '#ff9d91' : amber],
      ['SER (teorik)', fmtSci(ser), ser > 0.01 ? '#ff9d91' : green],
      ['BER (teorik)', fmtSci(ber), ber > 1e-4 ? '#ff9d91' : green],
    ];
    rows.forEach(([lab, val, col], i) => {
      const yy = L.y + 174 + i * 35;
      D.text(ctx, lab, ix0, yy, { size: 11.2, family: 'mono', color: 'rgba(204,220,242,0.52)' });
      D.text(ctx, val, ix0 + iw, yy + 13, { size: 16, family: 'mono', weight: 600, color: col, align: 'right' });
    });
    // Lejant
    D.circle(ctx, ix0 + 5, L.y + 366, 4, { fill: '#f8fbff' });
    D.text(ctx, 'ideal sembol', ix0 + 16, L.y + 370, { size: 11, family: 'mono', color: 'rgba(212,226,246,0.6)' });
    D.circle(ctx, ix0 + 5, L.y + 385, 4, { fill: accent2, alpha: 0.75 });
    D.text(ctx, 'alınan örnek', ix0 + 16, L.y + 389, { size: 11, family: 'mono', color: 'rgba(212,226,246,0.6)' });
    D.circle(ctx, ix0 + 5, L.y + 404, 4.5, { fill: '#ff3b4f' });
    D.text(ctx, 'karar hatası', ix0 + 16, L.y + 408, { size: 11, family: 'mono', color: 'rgba(212,226,246,0.6)' });
    D.paragraph(ctx, 'Noktalar yaklaştıkça gürültü karar sınırlarını aşar. Gray eşleme hataları tek bite indirger.', ix0, L.y + 428, iw, { size: 11.4, weight: 500, color: 'rgba(208,224,244,0.62)', lh: 1.4, maxLines: 3 });

    // ================= SAĞ ÜST: BER EĞRİLERİ =================
    const RT = { x: 740, y: 20, w: 516, h: 304 };
    D.panel(ctx, RT.x, RT.y, RT.w, RT.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'BER — Eb/N₀ EĞRİLERİ (TEORİK, AWGN)', RT.x + 18, RT.y + 25, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.25 });
    const gx0 = RT.x + 64, gx1 = RT.x + RT.w - 120, gy0 = RT.y + 48, gy1 = RT.y + RT.h - 38;
    const gw = gx1 - gx0, gh = gy1 - gy0;
    const ebMin = 0, ebMax = 36, logMin = -7, logMax = -1;
    const bx = (db) => gx0 + ((db - ebMin) / (ebMax - ebMin)) * gw;
    const by = (berv) => gy1 - ((D.clamp(Math.log10(Math.max(1e-7, Math.min(1, berv))), logMin, logMax) - logMin) / (logMax - logMin)) * gh;
    // Izgara
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let e = -7; e <= -1; e++) { const yy = gy1 - ((e - logMin) / (logMax - logMin)) * gh; ctx.beginPath(); ctx.moveTo(gx0, yy); ctx.lineTo(gx1, yy); ctx.stroke(); }
    for (let db = 0; db <= 36; db += 6) { ctx.beginPath(); ctx.moveTo(bx(db), gy0); ctx.lineTo(bx(db), gy1); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, gx0, gy0 - 4, gx0, gy1, { color: 'rgba(255,255,255,0.3)', lw: 1.3 });
    D.line(ctx, gx0, gy1, gx1 + 6, gy1, { color: 'rgba(255,255,255,0.3)', lw: 1.3 });
    [0, 12, 24, 36].forEach((db) => D.text(ctx, `${db}`, bx(db), gy1 + 18, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' }));
    [-1, -2, -3, -4, -5, -6, -7].forEach((e) => { const yy = gy1 - ((e - logMin) / (logMax - logMin)) * gh; D.text(ctx, `1e${e}`, gx0 - 8, yy, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right', baseline: 'middle' }); });
    D.text(ctx, 'Eb/N₀ (dB)', (gx0 + gx1) / 2, gy1 + 34, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
    // Eğriler (10⁻⁷ tabanının altına indiğinde kesilir — yapay düz çizgi oluşmaz)
    const curveColors = { 4: '#6ee7a8', 16: '#55d6e8', 64: '#fbbf24', 256: '#ff7a6b' };
    const MList = [4, 16, 64, 256];
    ctx.save(); ctx.beginPath(); ctx.rect(gx0, gy0, gw, gh); ctx.clip();
    [...MList].sort((a, b) => (a === M ? 1 : b === M ? -1 : 0)).forEach((Mi) => {
      const active = Mi === M;
      ctx.save();
      ctx.globalAlpha = active ? 1 : 0.34;
      ctx.strokeStyle = curveColors[Mi]; ctx.lineWidth = active ? 2.8 : 1.5; ctx.lineJoin = 'round';
      if (active) { ctx.shadowColor = curveColors[Mi]; ctx.shadowBlur = 12; }
      ctx.beginPath();
      let started = false;
      for (let db = 0; db <= 36; db += 0.2) {
        const v = berTheoretical(Mi, db);
        if (v < 1e-8) break;
        const lv = Math.log10(Math.max(1e-12, v));
        const yy = gy1 - ((lv - logMin) / (logMax - logMin)) * gh;
        if (!started) { ctx.moveTo(bx(db), yy); started = true; } else ctx.lineTo(bx(db), yy);
      }
      ctx.stroke(); ctx.restore();
    });
    ctx.restore();
    // Efsane
    MList.forEach((Mi, li) => {
      const active = Mi === M;
      const lx = gx1 + 14, lyy = gy0 + 10 + li * 25;
      D.line(ctx, lx, lyy, lx + 16, lyy, { color: curveColors[Mi], lw: active ? 3 : 1.6, alpha: active ? 1 : 0.5 });
      D.text(ctx, MODS[Mi].name, lx + 21, lyy + 1, { size: 10.6, family: 'mono', weight: active ? 600 : 500, color: active ? '#f4f8fd' : 'rgba(212,226,246,0.5)', baseline: 'middle' });
    });
    // Çalışma noktası (mevcut Eb/N0 ve BER)
    if (ebn0Db >= ebMin && ebn0Db <= ebMax) {
      const curX = bx(ebn0Db);
      D.line(ctx, curX, gy0, curX, gy1, { color: 'rgba(255,255,255,0.25)', lw: 1.2, dash: [3, 5] });
      if (ber >= 1e-7) {
        const curY = D.clamp(by(ber), gy0, gy1);
        D.line(ctx, gx0, curY, curX, curY, { color: 'rgba(255,255,255,0.2)', lw: 1.2, dash: [3, 5] });
        D.glowDot(ctx, curX, curY, 5, '#fff', 16, 1);
      } else {
        D.tag(ctx, D.clamp(curX, gx0 + 42, gx1 - 42), gy1 - 14, '↓ < 10⁻⁷', { color: green, bg: 'rgba(8,22,15,0.92)', border: D.withAlpha(green, 0.4), size: 9.8, align: 'center', upper: false });
      }
    }
    // ================= SAĞ ALT: FORMÜL & DİNAMİK YORUM =================
    const RB = { x: 740, y: 338, w: 516, h: 162 };
    D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'M-QAM HATA OLASILIĞI (AWGN, KARE DİZİ)', RB.x + 18, RB.y + 25, { size: 10.8, family: 'mono', weight: 600, color: accent, ls: 1.2 });
    D.text(ctx, 'P_s = 1 − (1 − P_√M)²  ≈  4(1 − 1/√M)·Q(√(3·Es/((M−1)N₀)))', RB.x + 18, RB.y + 54, { size: 13.6, family: 'mono', weight: 500, color: '#f4f8fd', maxWidth: RB.w - 36 });
    D.text(ctx, 'P_b ≈ P_s / log₂M  ·  Gray: komşu noktalar arasında 1 bit fark', RB.x + 18, RB.y + 78, { size: 11.4, family: 'mono', color: 'rgba(212,226,246,0.6)' });
    const warn = ser > 0.02;
    D.text(ctx, warn ? '⚠ Bu Es/N₀’da bulut karar sınırlarını aşıyor: kademeyi düşürün.' : '✓ Bulut karar bölgelerinin içinde: bu kademe güvenilir.', RB.x + 18, RB.y + 104, { size: 13.2, family: 'body', weight: 600, color: warn ? '#ff9d91' : green, maxWidth: RB.w - 36 });
    D.paragraph(ctx, 'AMC: kanal iyiyken kademe yükselir, kötüleşince düşer — hız değil, önce bağlantı korunur.', RB.x + 18, RB.y + 126, RB.w - 36, { size: 12, color: 'rgba(208,224,244,0.66)', lh: 1.38, maxLines: 2 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
