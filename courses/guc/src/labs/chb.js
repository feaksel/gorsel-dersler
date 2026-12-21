// Lab 03 — Çok Seviyeli CHB İnverter Sentezi
// Hücre sayısı / seviye seçimi, NLC basamak sentezi, Fourier harmonikleri ve THD.
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH } from './common.js';

const TAU = Math.PI * 2;
const mod = (v, m) => ((v % m) + m) % m;

export function synthChb(levels, Vdc) {
  if (levels === 2) {
    const h1 = (4 * Vdc) / Math.PI;
    const thd = Math.sqrt((Math.PI * Math.PI) / 8 - 1);
    const harm = [];
    for (let n = 1; n <= 19; n += 2) harm.push({ n, b: (4 * Vdc) / (n * Math.PI) });
    return {
      levels: 2, N: 1, angles: [Math.PI / 2], Vdc, Vpk: Vdc, h1, thd, harm, swPerPhase: 4, swTotal: 12,
      wave: (phi) => (Math.sin(phi) >= 0 ? Vdc : -Vdc),
      cellOut: (k, phi) => (Math.sin(phi) >= 0 ? Vdc : -Vdc),
    };
  }
  const N = (levels - 1) / 2;
  const angles = Array.from({ length: N }, (_, k) => Math.asin((2 * (k + 1) - 1) / (2 * N)));
  let h1 = 0, sumSq = 0;
  const harm = [];
  for (let n = 1; n <= 199; n += 2) {
    let s = 0;
    for (const th of angles) s += Math.cos(n * th);
    const bn = (4 * Vdc / (n * Math.PI)) * s;
    if (n === 1) h1 = bn; else sumSq += bn * bn;
    if (n <= 19) harm.push({ n, b: bn });
  }
  const thd = Math.sqrt(sumSq) / Math.abs(h1);
  const wave = (phi) => {
    const p = mod(phi, TAU);
    let v = 0;
    for (const th of angles) {
      if (p >= th && p <= Math.PI - th) v += Vdc;
      else if (p >= Math.PI + th && p <= TAU - th) v -= Vdc;
    }
    return v;
  };
  const cellOut = (k, phi) => {
    const p = mod(phi, TAU), th = angles[k];
    if (p >= th && p <= Math.PI - th) return Vdc;
    if (p >= Math.PI + th && p <= TAU - th) return -Vdc;
    return 0;
  };
  return { levels, N, angles, Vdc, Vpk: N * Vdc, h1, thd, harm, swPerPhase: 4 * N, swTotal: 12 * N, wave, cellOut };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Çok seviyeli kaskad H-köprü inverter sentezi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('r-lev', 'Çıkış seviyesi', [{ v: 2, l: '2 (kare)' }, { v: 3, l: '3' }, { v: 5, l: '5' }, { v: 7, l: '7' }, { v: 9, l: '9' }], 5)}
      ${ctlSlider('r-vdc', 'Hücre DC gerilimi V_dc', 100, 1000, 10, 400, (v) => `${v} V`)}
      ${ctlSeg('r-mode', 'Sentez', [{ v: 'nlc', l: 'NLC (basamak)' }, { v: 'sq', l: 'Kare referans' }], 'nlc')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-levels', l: 'Çıkış seviyesi', big: true }, { id: 'ro-thd', l: 'THD (ilk 199 harmonik)', big: true },
        { id: 'ro-cells', l: 'Faz başına hücre' }, { id: 'ro-vpk', l: 'Tepe faz gerilimi' },
        { id: 'ro-v1', l: 'Temel bileşen (RMS)' }, { id: 'ro-vll', l: 'Hat gerilimi (RMS, temel)' },
        { id: 'ro-swphase', l: 'Anahtar / faz' }, { id: 'ro-swtot', l: '3 faz toplam anahtar' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { lev: 5, vdc: 400, mode: 'nlc' };
  bindSeg(root, 'r-lev', state, 'lev', () => {}, Number);
  bindRange(root, 'r-vdc', state, 'vdc', (v) => `${v} V`);
  bindSeg(root, 'r-mode', state, 'mode');

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  const accent = '#c084fc', accent2 = '#ffb347', cyan = '#5ad7e8';
  const palette = ['#ffb347', '#5ad7e8', '#4ade80', '#f472b6'];

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    // "Kare referans" modu: seçilen seviyeden bağımsız 2 seviyeli bipolar kare dalga
    const levels = state.mode === 'sq' ? 2 : state.lev;
    const s = synthChb(levels, state.vdc);
    const v1rms = s.h1 / Math.SQRT2;
    const vll = Math.sqrt(3) * v1rms;
    ro('ro-levels', `${s.levels} seviye${levels === 2 && state.mode === 'sq' ? ' (kare)' : ''}`);
    ro('ro-thd', `%${fmtNum(s.thd * 100, s.thd < 0.1 ? 2 : 1)}`);
    ro('ro-cells', levels === 2 ? '1 köprü (bipolar)' : `${s.N} hücre (2N+1 kuralı)`);
    ro('ro-vpk', `${fmtNum(s.Vpk, 0)} V`);
    ro('ro-v1', `${fmtNum(v1rms, 1)} V`);
    ro('ro-vll', `${fmtNum(vll, 1)} V`);
    ro('ro-swphase', `${s.swPerPhase} anahtar`);
    ro('ro-swtot', `${s.swTotal} anahtar`);

    // ============ SOL ÜST: BASAMAKLI DALGA ============
    const px = 20, py = 16, pw = 736, ph = 270;
    D.panel(ctx, px, py, pw, ph, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'FAZ GERİLİMİ · BASAMAK SENTEZİ', px + 18, py + 25, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.3 });
    D.text(ctx, `${s.levels} seviye · tepe ±${fmtNum(s.Vpk, 0)} V · ${levels === 2 ? 'kare dalga' : `NLC açıları: ${s.angles.map((a) => fmtNum((a * 180) / Math.PI, 1) + '°').join(', ')}`}`, px + pw - 18, py + 25, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)', align: 'right' });
    const gx = px + 44, gy = py + 44, gw = pw - 66, gh = ph - 72;
    D.roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.save(); D.roundRect(ctx, gx, gy, gw, gh, 8); ctx.clip();
    const midY = gy + gh / 2;
    const vScale = Math.min(gh / 2 - 12, (s.Vpk || 1) * 1.08 + 10) / Math.max(1, s.Vpk);
    const yOf = (v) => midY - v * vScale;
    // yatay seviye çizgileri
    for (let k = -s.N; k <= s.N; k++) {
      if (levels === 2 && Math.abs(k) !== 1) continue;
      const yy = yOf(k * state.vdc);
      if (yy < gy + 2 || yy > gy + gh - 2) continue;
      D.line(ctx, gx, yy, gx + gw, yy, { color: k === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.075)', lw: k === 0 ? 1.3 : 1, dash: k === 0 ? null : [3, 5] });
      D.text(ctx, `${k > 0 ? '+' : ''}${k === 0 ? '0' : k + 'V' + (k === 1 || k === -1 ? '' : '')}`, gx + 6, yy - 5, { size: 9.2, family: 'mono', color: 'rgba(200,218,240,0.42)' });
    }
    for (let i = 1; i < 8; i++) D.line(ctx, gx + (gw * i) / 8, gy, gx + (gw * i) / 8, gy + gh, { color: 'rgba(160,205,220,0.06)', lw: 1 });
    // referans sinüs (temel genlikte, kesikli)
    ctx.save();
    ctx.strokeStyle = D.withAlpha('#ffffff', 0.28); ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]);
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const u = i / 300; const phi = u * 2 * TAU - Math.PI / 2;
      const x = gx + u * gw, y = yOf(Math.sin(phi) * s.h1);
      if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
    // basamaklı dalga: 2 periyot, x ekseni φ = 0..4π
    const waveY = (u) => s.wave(u * 2 * TAU);
    ctx.save();
    ctx.strokeStyle = accent2; ctx.lineWidth = 3.2; ctx.lineJoin = 'miter'; ctx.lineCap = 'round';
    ctx.shadowColor = accent2; ctx.shadowBlur = 14;
    ctx.beginPath();
    const steps = 800;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = gx + u * gw, y = yOf(waveY(u));
      if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
    // canlı örnekleme çizgisi + nokta
    const cu = (t * 0.12) % 1;
    const cxp = gx + cu * gw, cyp = yOf(waveY(cu));
    D.line(ctx, cxp, gy, cxp, gy + gh, { color: D.withAlpha(accent, 0.45), lw: 1.3, dash: [4, 4] });
    D.glowDot(ctx, cxp, cyp, 5.2, '#ffffff', 16, 1);
    // hücre geçiş işaretleri (ilk periyot)
    if (levels > 2) {
      for (let k = 0; k < s.N; k++) {
        const th = s.angles[k];
        const x1 = gx + ((th / TAU) / 2) * gw;
        const x2 = gx + (((TAU - th) / TAU) / 2) * gw;
        D.line(ctx, x1, yOf(k * state.vdc), x1, yOf((k + 1) * state.vdc), { color: palette[k % 4], lw: 2 });
        D.line(ctx, x2, yOf(k * state.vdc), x2, yOf((k + 1) * state.vdc), { color: palette[k % 4], lw: 2 });
      }
    }
    ctx.restore();
    D.text(ctx, `${s.levels} seviye`, gx + 10, gy + 18, { size: 10.2, family: 'mono', weight: 700, color: accent2 });
    D.text(ctx, `v(t) = Σ v_Hk(t)   ·   kesikli çizgi: temel bileşen (${fmtNum(s.h1, 0)} V tepe)`, gx + gw - 10, gy + gh - 10, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.52)', align: 'right' });

    // ============ SOL ALT: HÜCRE DİZİSİ ============
    const cx0 = 20, cy0 = 298, cw0 = 736, ch0 = 206;
    D.panel(ctx, cx0, cy0, cw0, ch0, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'CHB HÜCRE DİZİSİ · SERİ TOPLAM', cx0 + 18, cy0 + 25, { size: 11, family: 'mono', weight: 700, color: cyan, ls: 1.3 });
    const livePhi = mod(t * 0.12, 1) * 2 * TAU; // dalga üzerindeki canlı örnekle aynı faz
    if (levels === 2) {
      // tek H-köprü bipolar
      D.roundRect(ctx, cx0 + 24, cy0 + 48, 250, 118, 12); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = D.withAlpha(accent2, 0.4); ctx.lineWidth = 1.5; ctx.stroke();
      D.text(ctx, 'H-KÖPRÜ (bipolar)', cx0 + 36, cy0 + 70, { size: 10.6, family: 'mono', weight: 700, color: accent2 });
      D.text(ctx, '+V_dc', cx0 + 150, cy0 + 100, { size: 26, family: 'display', weight: 600, color: '#f7fafd', align: 'center' });
      D.text(ctx, '↔ −V_dc', cx0 + 150, cy0 + 132, { size: 15, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.6)', align: 'center' });
      D.text(ctx, `v_faz = ${s.wave(livePhi) > 0 ? '+' : '−'}${fmtNum(state.vdc, 0)} V`, cx0 + 300, cy0 + 112, { size: 20, family: 'display', weight: 600, color: accent2 });
      D.text(ctx, '2 seviye · 1 köprü · 4 anahtar/faz', cx0 + 300, cy0 + 140, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    } else {
      const N = s.N;
      const cellW = Math.min(158, (cw0 - 40 - (N - 1) * 14) / N);
      const totalW = N * cellW + (N - 1) * 14;
      const startX = cx0 + (cw0 - totalW) / 2;
      let sum = 0;
      for (let k = 0; k < N; k++) {
        const x = startX + k * (cellW + 14);
        const y = cy0 + 46;
        const out = s.cellOut(k, livePhi);
        sum += out;
        const col = palette[k % 4];
        D.roundRect(ctx, x, y, cellW, 96, 12);
        ctx.fillStyle = out !== 0 ? D.withAlpha(col, 0.16) : 'rgba(255,255,255,0.032)'; ctx.fill();
        ctx.strokeStyle = D.withAlpha(col, out !== 0 ? 0.85 : 0.3); ctx.lineWidth = 1.7; ctx.stroke();
        D.text(ctx, `HÜCRE ${k + 1}`, x + 12, y + 20, { size: 10, family: 'mono', weight: 700, color: col });
        D.text(ctx, `DC ${fmtNum(state.vdc, 0)} V`, x + 12, y + 38, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)' });
        // çıkış durumu
        const label = out > 0 ? '+V_dc' : out < 0 ? '−V_dc' : '0';
        D.text(ctx, label, x + cellW / 2, y + 70, { size: 21, family: 'display', weight: 600, color: out !== 0 ? '#ffffff' : 'rgba(204,222,244,0.42)', align: 'center' });
        D.text(ctx, `θ${k + 1}=${fmtNum((s.angles[k] * 180) / Math.PI, 1)}°`, x + cellW - 10, y + 90, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
        if (k < N - 1) D.text(ctx, '+', x + cellW + 7, y + 58, { size: 17, family: 'mono', weight: 700, color: 'rgba(255,255,255,0.55)', align: 'center' });
      }
      D.text(ctx, `v_faz = ${sum > 0 ? '+' : ''}${fmtNum(sum, 0)} V   (${N} × hücre, ${2 * N + 1} seviye)`, cx0 + cw0 / 2, cy0 + 172, { size: 15, family: 'display', weight: 600, color: accent2, align: 'center' });
      D.text(ctx, `seri bağlı izole DC kaynaklar · faz başına ${4 * N} anahtar`, cx0 + cw0 / 2, cy0 + 193, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'center' });
    }

    // ============ SAĞ: HARMONİK SPEKTRUMU + THD ============
    const rx = 780, ry = 16, rw = 480, rh = 488;
    D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'FOURIER SPEKTRUMU · TEK HARMONİKLER', rx + 20, ry + 26, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
    const bx0 = rx + 52, bx1 = rx + rw - 24, by0 = ry + 54, by1 = ry + 250;
    const bw = bx1 - bx0, bh = by1 - by0;
    D.line(ctx, bx0, by1, bx1, by1, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
    D.line(ctx, bx0, by0, bx0, by1, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
    const maxB = Math.max(...s.harm.map((h) => Math.abs(h.b)), 1);
    const slot = bw / s.harm.length;
    s.harm.forEach((h, i) => {
      const cx = bx0 + i * slot + slot / 2;
      const val = Math.abs(h.b) / maxB;
      const hgt = Math.max(2, val * (bh - 16));
      const isF = h.n === 1;
      const pulse = 0.8 + 0.2 * Math.sin(t * 2.4 + i * 0.5);
      ctx.save();
      if (isF) { ctx.shadowColor = accent; ctx.shadowBlur = 14; }
      const grd = ctx.createLinearGradient(0, by1 - hgt, 0, by1);
      if (isF) { grd.addColorStop(0, '#f3e8ff'); grd.addColorStop(1, accent); }
      else { grd.addColorStop(0, D.withAlpha(accent2, 0.85 * pulse)); grd.addColorStop(1, D.withAlpha(accent2, 0.25)); }
      ctx.fillStyle = grd;
      D.roundRect(ctx, cx - slot * 0.3, by1 - hgt, slot * 0.6, hgt, 3); ctx.fill();
      ctx.restore();
      D.text(ctx, `${h.n}`, cx, by1 + 17, { size: 10, family: 'mono', color: isF ? accent : 'rgba(204,222,244,0.55)', align: 'center' });
      if (isF || Math.abs(h.b) / Math.abs(s.h1) > 0.08) {
        D.text(ctx, `${fmtNum((h.b / s.h1) * 100, 0)}%`, cx, by1 - hgt - 6, { size: 8.8, family: 'mono', color: 'rgba(220,232,247,0.66)', align: 'center' });
      }
    });
    D.text(ctx, 'harmonik mertebesi n (faz gerilimi)', (bx0 + bx1) / 2, by1 + 36, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.44)', align: 'center' });
    D.text(ctx, '%100', bx0 - 8, by0 + 4, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.44)', align: 'right' });

    // THD göstergesi
    const gy0 = ry + 318;
    D.line(ctx, rx + 24, gy0 - 8, rx + rw - 24, gy0 - 8, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'TOPLAM HARMONİK BOZULMA', rx + 24, gy0 + 14, { size: 10.2, family: 'mono', weight: 700, color: accent, ls: 1.2 });
    D.text(ctx, `%${fmtNum(s.thd * 100, s.thd < 0.1 ? 2 : 1)}`, rx + 24, gy0 + 72, { size: 46, family: 'display', weight: 600, color: '#f8fafd', ls: -1 });
    // kıyas çubukları: 2, 3, 5, 7, 9 seviye THD'leri
    const refs = [2, 3, 5, 7, 9].map((lv) => ({ lv, thd: synthChb(lv, 1).thd }));
    const barX = rx + 24, barY = gy0 + 102, barW = rw - 48;
    refs.forEach((ref, i) => {
      const yy = barY + i * 25;
      const active = ref.lv === levels;
      const ratio = Math.min(1, ref.thd / 0.55);
      D.text(ctx, `${ref.lv} sv`, barX, yy + 10, { size: 10, family: 'mono', weight: 600, color: active ? '#ffffff' : 'rgba(204,222,244,0.52)' });
      D.roundRect(ctx, barX + 42, yy + 2, barW - 110, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, barX + 42, yy + 2, Math.max(3, (barW - 110) * ratio), 9, 4.5); ctx.fillStyle = active ? accent2 : D.withAlpha(accent, 0.45); ctx.fill();
      D.text(ctx, `%${fmtNum(ref.thd * 100, 1)}`, barX + barW, yy + 10, { size: 10, family: 'mono', weight: 600, color: active ? accent2 : 'rgba(204,222,244,0.52)', align: 'right' });
    });
    D.text(ctx, `Temel tepe ${fmtNum(s.h1, 0)} V · V1,rms ${fmtNum(v1rms, 0)} V · hat (temel) ${fmtNum(vll, 0)} V rms`, rx + 24, ry + rh - 14, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.52)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
