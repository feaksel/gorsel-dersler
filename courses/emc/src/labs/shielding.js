// Lab 03 — Ekranlama Etkinliği & Açıklık Rezonansı
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, fmtFreq, logRange } from './common.js';

const ACC = '#e879f9', ACC2 = '#ffb347', CYAN = '#38bdf8', GREEN = '#6ee7a8', AMBER = '#fbbf24';

const MATS = {
  cu: { l: 'Bakır', sigma: 5.8e7, mur: 1 },
  al: { l: 'Alüminyum', sigma: 3.5e7, mur: 1 },
  steel: { l: 'Çelik', sigma: 1e7, mur: 200 },
};
const MU0 = 4 * Math.PI * 1e-7;

export function shieldEval(st) {
  const f = logRange(st.fLog, 1e6, 6e9);
  const m = MATS[st.mat];
  const t = st.tUm * 1e-6;
  const d = st.dMm * 1e-3;
  const lambda = 299792458 / f;
  const delta = Math.sqrt(1 / (Math.PI * f * MU0 * m.mur * m.sigma));
  const A = 8.686 * t / delta;
  const Rs = Math.sqrt(Math.PI * f * MU0 * m.mur / m.sigma);
  const Zs = Math.SQRT2 * Rs;
  const r = 0.3;
  let Zw;
  if (st.field === 'e') Zw = 377 * (lambda / (2 * Math.PI * r));
  else if (st.field === 'h') Zw = 377 * (2 * Math.PI * r / lambda);
  else Zw = 377;
  const R = 20 * Math.log10(Math.abs(Zw / (4 * Zs)));
  const body = Math.max(0, A + R);
  let ap = null, resF = null;
  if (d > 0) {
    const kShape = st.shape === 'slot' ? 2 : 1.706;
    const dRes = lambda / 2; // yarık için; delik için aşağıda ölçeklenir
    resF = st.shape === 'slot' ? 299792458 / (2 * d) : 299792458 / (1.706 * d);
    if (f >= resF) ap = 0;
    else ap = Math.max(0, 20 * Math.log10(lambda / (kShape * d)));
  }
  const total = ap === null ? body : Math.min(body, ap);
  return { f, lambda, delta, A, R, body, ap, total, resF, d };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Ekranlama etkinliği ve açıklık rezonansı laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-freq', 'Frekans', 0, 100, 1, 79, (v) => fmtFreq(logRange(v, 1e6, 6e9)))}
      ${ctlSlider('r-t', 'Ekran kalınlığı', 10, 300, 5, 50, (v) => `${v} µm`)}
      ${ctlSlider('r-d', 'Açıklık en büyük boyutu', 0, 160, 2, 25, (v) => (v === 0 ? 'Açıklık yok' : `${v} mm`))}
      ${ctlSeg('s-mat', 'Malzeme', [{ v: 'cu', l: 'Bakır' }, { v: 'al', l: 'Alüminyum' }, { v: 'steel', l: 'Çelik' }], 'cu')}
      ${ctlSeg('s-shape', 'Açıklık şekli', [{ v: 'slot', l: 'Yarık' }, { v: 'hole', l: 'Yuvarlak delik' }], 'slot')}
      ${ctlSeg('s-field', 'Alan türü', [{ v: 'far', l: 'Uzak alan' }, { v: 'e', l: 'Elektrik alan' }, { v: 'h', l: 'Manyetik alan' }], 'far')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-se', l: 'Toplam ekranlama SE', big: true },
        { id: 'ro-delta', l: 'Deri derinliği δ' },
        { id: 'ro-a', l: 'Soğurma A' },
        { id: 'ro-r', l: 'Yansıma R' },
        { id: 'ro-ap', l: 'Açıklık kaybı SE_ap' },
        { id: 'ro-res', l: 'Açıklık rezonansı' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { fLog: 79, tUm: 50, dMm: 25, mat: 'cu', shape: 'slot', field: 'far' };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  bindRange(root, 'r-freq', state, 'fLog', (v) => fmtFreq(logRange(v, 1e6, 6e9)));
  bindRange(root, 'r-t', state, 'tUm', (v) => `${v} µm`);
  bindRange(root, 'r-d', state, 'dMm', (v) => (v === 0 ? 'Açıklık yok' : `${v} mm`));
  bindSeg(root, 's-mat', state, 'mat', () => {}, (v) => v, (v) => (MATS[v] || {}).l || '');
  bindSeg(root, 's-shape', state, 'shape', () => {}, (v) => v, (v) => (v === 'slot' ? 'Yarık' : 'Yuvarlak delik'));
  bindSeg(root, 's-field', state, 'field', () => {}, (v) => v, (v) => ({ far: 'Uzak alan (377 Ω)', e: 'Elektrik alan (yüksek Z)', h: 'Manyetik alan (düşük Z)' }[v] || ''));

  const fmtDb = (v) => `${fmtNum(v, 1)} dB`;

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const ev = shieldEval(state);
    const se = ev.total;

    ro('ro-se', fmtDb(se));
    ro('ro-delta', ev.delta * 1e6 >= 1000 ? `${fmtNum(ev.delta * 1e3, 2)} mm` : `${fmtNum(ev.delta * 1e6, ev.delta * 1e6 < 10 ? 2 : 1)} µm`);
    ro('ro-a', fmtDb(ev.A));
    ro('ro-r', fmtDb(ev.R));
    ro('ro-ap', ev.ap === null ? '— (açıklık yok)' : fmtDb(ev.ap));
    ro('ro-res', ev.resF === null ? '—' : fmtFreq(ev.resF));

    // ================= SOL PANEL: KESİT + SIZINTI =================
    const L = { x: 24, y: 18, w: 520, h: 484 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'GÖVDE KESİTİ — GELEN DALGA VE SIZINTI', L.x + 22, L.y + 27, { size: 11, family: 'mono', weight: 600, color: ACC, ls: 1.4 });

    // Gelen dalga (soldan)
    const wy = L.y + 156, wx = L.x + 40, wallX = L.x + 188, wallW = 64 + state.tUm * 0.16;
    for (let k = 0; k < 4; k++) {
      const ph = D.mod(t * 0.5 + k / 4, 1);
      const x = wallX - 18 - ph * 110;
      ctx.save(); ctx.globalAlpha = (1 - ph) * 0.75 * Math.min(1, ph * 5);
      ctx.strokeStyle = ACC2; ctx.lineWidth = 2.2; ctx.shadowColor = ACC2; ctx.shadowBlur = 12;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const s = i / 40;
        const yy = wy + (s - 0.5) * 104;
        const xx = x + Math.sin(s * D.TAU * 2.5 + t * 6 + k) * 8 * Math.sin(Math.PI * s);
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.stroke(); ctx.restore();
    }
    D.text(ctx, 'gelen alan', wx + 16, wy - 68, { size: 10.5, family: 'mono', color: D.withAlpha(ACC2, 0.75) });

    // Metal duvar (içinde üstel sönüm)
    const wallH = 178;
    const grad = ctx.createLinearGradient(wallX, 0, wallX + wallW, 0);
    grad.addColorStop(0, D.withAlpha(ACC, 0.55)); grad.addColorStop(0.25, 'rgba(90,100,130,0.72)'); grad.addColorStop(1, 'rgba(38,46,68,0.85)');
    D.roundRect(ctx, wallX, wy - wallH / 2, wallW, wallH, 8); ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = D.withAlpha(ACC, 0.6); ctx.lineWidth = 1.6; ctx.stroke();
    // İçeride sönümlenen dalga profili
    ctx.save(); ctx.beginPath(); ctx.rect(wallX, wy - wallH / 2, wallW, wallH); ctx.clip();
    for (let k = 0; k < 5; k++) {
      D.plot(ctx, (s) => Math.sin(s * 8 - t * 4 + k) * Math.exp(-s * Math.max(0.6, Math.min(7, ev.A / 10))), {
        x: wallX + 2, y: wy, w: wallW - 4, amp: -40, color: D.withAlpha(ACC2, 0.5), lw: 1.4, samples: 80, alpha: 0.75,
      });
    }
    ctx.restore();
    D.text(ctx, `${state.tUm} µm`, wallX + wallW / 2, wy + wallH / 2 + 18, { size: 10.5, family: 'mono', weight: 600, color: D.withAlpha(ACC, 0.9), align: 'center' });
    D.text(ctx, `${(ev.delta * 1e6).toFixed(ev.delta * 1e6 < 10 ? 2 : 1)} µm deri`, wallX + wallW / 2, wy + wallH / 2 + 34, { size: 9.6, family: 'mono', color: 'rgba(210,225,244,0.5)', align: 'center' });

    // Açıklık (duvarın üst kısmında) ve sızan dalga
    const slotX = wallX - 2, slotW = wallW + 4;
    const dRel = state.dMm / 160;
    const slotH = 6 + dRel * 86;
    if (state.dMm > 0) {
      const sy = wy - wallH / 2 - 2;
      ctx.save();
      ctx.fillStyle = '#070b15';
      D.roundRect(ctx, slotX, sy, slotW, slotH, 3); ctx.fill();
      ctx.strokeStyle = D.withAlpha(AMBER, 0.8); ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
      D.roundRect(ctx, slotX, sy, slotW, slotH, 3); ctx.stroke();
      ctx.restore();
      // Sızan dalga (şiddet: 1 - se/60)
      const leak = D.clamp(1 - se / 60, 0.04, 1);
      for (let k = 0; k < 3; k++) {
        const ph = D.mod(t * 0.6 + k / 3, 1);
        const x = wallX + wallW + 14 + ph * 150;
        ctx.save(); ctx.globalAlpha = (1 - ph) * 0.85 * leak;
        ctx.strokeStyle = AMBER; ctx.lineWidth = 2.2; ctx.shadowColor = AMBER; ctx.shadowBlur = 12;
        ctx.beginPath();
        for (let i = 0; i <= 32; i++) {
          const s = i / 32;
          const yy = sy + slotH / 2 + (s - 0.5) * (slotH + 34 + ph * 70);
          const xx = x + Math.sin(s * D.TAU * 2 + t * 5 + k) * (5 + 8 * ph) * Math.sin(Math.PI * s);
          if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
        }
        ctx.stroke(); ctx.restore();
      }
      D.text(ctx, state.shape === 'slot' ? `yarık ${state.dMm} mm` : `delik Ø${state.dMm} mm`, slotX + slotW / 2, sy - 10, { size: 10.2, family: 'mono', weight: 600, color: AMBER, align: 'center' });
    } else {
      D.text(ctx, 'açıklık yok', wallX + wallW / 2, wy - wallH / 2 - 12, { size: 10.5, family: 'mono', color: 'rgba(210,225,244,0.6)', align: 'center' });
    }

    // İçeride kalan alan göstergesi
    const ix = wallX + wallW + 180;
    D.panel(ctx, L.x + 22, L.y + 282, L.w - 44, 86, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, 'TOPLAM EKRANLAMA ETKİNLİĞİ', L.x + 38, L.y + 306, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.5)', ls: 1.2 });
    D.text(ctx, state.dMm === 0 ? fmtDb(se) : `${fmtDb(se)}`, L.x + 38, L.y + 340, { size: 30, family: 'display', weight: 600, color: se >= 40 ? GREEN : se >= 20 ? AMBER : ACC, ls: -0.6 });
    const seWord = se >= 40 ? 'iyi ekranlama' : se >= 20 ? 'orta — iyileştir' : 'zayıf — açıklık sızdırıyor';
    D.text(ctx, seWord, L.x + L.w - 38, L.y + 334, { size: 12, family: 'mono', weight: 600, color: se >= 40 ? GREEN : se >= 20 ? AMBER : ACC, align: 'right' });
    D.text(ctx, state.dMm === 0 ? 'gövde malzemesi belirler' : 'en zayıf halka: açıklık', L.x + L.w - 38, L.y + 352, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
    D.paragraph(ctx, 'Toplam SE, gövde emilim+yansıması ile açıklık kaybından küçük olanıdır. Açıklık yarım dalga boyuna yaklaşınca (λ/2) kayıp sıfıra düşer ve yuva anten gibi ışır.', L.x + 24, L.y + 398, L.w - 48, { size: 12.5, weight: 500, color: 'rgba(214,228,246,0.7)', lh: 1.52, maxLines: 3 });
    D.paragraph(ctx, 'Malzeme, kalınlık ve alan türü gövde SE’sini (A+R); açıklığın boyu, şekli ve frekans ise açıklık kaybını belirler.', L.x + 24, L.y + 448, L.w - 48, { size: 11.2, weight: 500, color: 'rgba(206,222,244,0.5)', lh: 1.45, maxLines: 2 });

    // ================= SAĞ PANEL: SE – FREKANS EĞRİSİ =================
    const R = { x: 560, y: 18, w: 696, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'EKRANLAMA ETKİNLİĞİ — 1 MHz … 6 GHz', R.x + 22, R.y + 27, { size: 11, family: 'mono', weight: 600, color: ACC2, ls: 1.4 });
    const px0 = R.x + 58, px1 = R.x + R.w - 26, py0 = R.y + 56, py1 = R.y + 372;
    const pw = px1 - px0, ph = py1 - py0;
    const fMin = 1e6, fMax = 6e9, seMax = 140;
    const mapX = (ff) => px0 + (Math.log10(ff / fMin) / Math.log10(fMax / fMin)) * pw;
    const mapY = (db) => py1 - (D.clamp(db, 0, seMax) / seMax) * ph;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (const ff of [1e6, 1e7, 1e8, 1e9]) { ctx.beginPath(); ctx.moveTo(mapX(ff), py0); ctx.lineTo(mapX(ff), py1); ctx.stroke(); }
    for (let db = 0; db <= seMax; db += 20) { ctx.beginPath(); ctx.moveTo(px0, mapY(db)); ctx.lineTo(px1, mapY(db)); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, px0, py0 - 6, px0, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.line(ctx, px0, py1, px1 + 8, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    [[1e6, '1 MHz'], [1e7, '10 MHz'], [1e8, '100 MHz'], [1e9, '1 GHz'], [6e9, '6 GHz']].forEach(([ff, l]) => {
      D.text(ctx, l, mapX(ff), py1 + 20, { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.55)', align: ff === 6e9 ? 'right' : 'center' });
    });
    [0, 20, 40, 60, 80, 100, 120, 140].forEach((db) => D.text(ctx, `${db}`, px0 - 10, mapY(db), { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right', baseline: 'middle' }));
    D.text(ctx, 'dB', px0 - 12, py0 - 10, { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    // 30 dB hedef
    D.line(ctx, px0, mapY(30), px1, mapY(30), { color: D.withAlpha(GREEN, 0.42), lw: 1.3, dash: [5, 6] });
    D.text(ctx, 'hedef 30 dB', px1, mapY(30) - 8, { size: 10.3, family: 'mono', color: D.withAlpha(GREEN, 0.8), align: 'right' });

    const N = 180;
    const evalAt = (ff) => shieldEval({ ...state, fLog: (100 * Math.log(ff / 1e6)) / Math.log(6e9 / 1e6) });
    // Gövde eğrisi
    const bodyPts = [], apPts = [], totPts = [];
    for (let i = 0; i <= N; i++) {
      const ff = fMin * Math.pow(fMax / fMin, i / N);
      const e = evalAt(ff);
      bodyPts.push([mapX(ff), mapY(e.body)]);
      if (e.ap !== null) apPts.push([mapX(ff), mapY(e.ap)]);
      totPts.push([mapX(ff), mapY(e.total)]);
    }
    const strokePts = (pts, col, lw, dash = null, alpha = 1) => {
      if (pts.length < 2) return;
      ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round';
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]))); ctx.stroke(); ctx.restore();
    };
    strokePts(bodyPts, D.withAlpha(CYAN, 0.85), 2, [6, 5]);
    strokePts(apPts, D.withAlpha(AMBER, 0.9), 2, [3, 5]);
    // Toplam eğri (parlak)
    if (totPts.length > 1) {
      ctx.save(); ctx.beginPath();
      totPts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
      ctx.strokeStyle = ACC; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = ACC; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
    }
    // Rezonans işaretçisi
    if (ev.resF && ev.resF >= fMin && ev.resF <= fMax) {
      const rx = mapX(ev.resF);
      D.line(ctx, rx, py0, rx, py1, { color: D.withAlpha(AMBER, 0.35), lw: 1.2, dash: [3, 4] });
      D.glowDot(ctx, rx, mapY(0), 4.5, AMBER, 14, 0.9);
      const nearRight = rx > px1 - 160;
      D.text(ctx, `λ/2 rezonansı ${fmtFreq(ev.resF)}`, nearRight ? rx - 8 : rx, nearRight ? py0 + 16 : py1 - 10, { size: 10.2, family: 'mono', weight: 600, color: AMBER, align: nearRight ? 'right' : 'center' });
    }
    // Çalışma noktası
    const mx = mapX(ev.f), my = mapY(se);
    D.line(ctx, mx, py1, mx, my, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 5] });
    D.line(ctx, px0, my, mx, my, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 5] });
    const pulse = 1 + 0.18 * Math.sin(t * 3.2);
    D.glowDot(ctx, mx, my, 6.4 * pulse, '#fff', 22, 1);
    const tipW = 170, tipLeft = mx > px1 - tipW - 12;
    const tipX = tipLeft ? mx - tipW - 10 : mx + 10, tipY = D.clamp(my - 40, py0 + 6, py1 - 36);
    D.panel(ctx, tipX, tipY, tipW, 30, { fill: 'rgba(8,13,24,0.94)', stroke: 'rgba(255,255,255,0.16)', r: 8 });
    D.text(ctx, `${fmtFreq(ev.f)} → SE ${fmtDb(se)}`, tipX + tipW / 2, tipY + 15.5, { size: 10.6, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center', baseline: 'middle' });

    // Lejant
    const lgY = R.y + 412;
    const leg = [
      { c: ACC, l: 'Toplam SE', d: false },
      { c: CYAN, l: 'Gövde (A+R)', d: true },
      { c: AMBER, l: 'Açıklık SE', d: true },
    ];
    leg.forEach((it, i) => {
      const lx = R.x + 24 + i * 148;
      D.line(ctx, lx, lgY, lx + 22, lgY, { color: it.c, lw: 2.4, dash: it.d ? [5, 4] : null });
      D.text(ctx, it.l, lx + 29, lgY + 4, { size: 10.6, family: 'mono', color: 'rgba(226,236,250,0.8)' });
    });
    const noteCol = ev.ap !== null && ev.ap < 10 ? ACC : se >= 40 ? GREEN : AMBER;
    const noteTxt = ev.ap === null
      ? 'Açıklık yok: toplam SE gövdenin emilim ve yansımasına eşit (teorik düz metal).'
      : ev.ap < 10
        ? 'Açıklık rezonansa çok yakın: SE çöktü, yuva anten gibi davranıyor. Açıklığı küçültün veya iletken conta/petek kullanın.'
        : 'Açıklık kaybı toplam SE’yi sınırlıyor: en büyük boyut dalga boyuna göre ne kadar küçükse o kadar iyi.';
    D.paragraph(ctx, noteTxt, R.x + 24, R.y + 440, R.w - 48, { size: 12.3, weight: 500, color: D.withAlpha(noteCol, 0.95), lh: 1.48, maxLines: 2 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
