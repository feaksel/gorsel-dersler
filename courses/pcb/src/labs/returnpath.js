// Lab 03 — Dönüş Yolu & Via Görselleştirici: katman geçişi, dönüş viası, split plane → çevrim alanı ve gürültü
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip, bindRange, bindToggle, setRO, fmtNum, withAlpha, LW, LH } from './common.js';

const DEFAULTS = { withReturn: true, split: false, d: 2, didt: 0.22 };

/** Saf model: 1,6 mm kartta L1→L4 sinyal viası ve dönüş yolu. */
export function computeReturnPath({ withReturn, split, d, didt }) {
  const tBoard = 1.6; // mm
  const r = 0.15; // mm via yarıçapı
  const farDist = 30; // mm — dönüş viası yoksa en yakın bağlantıya mesafe
  const slotPenalty = 18; // mm — yarık etrafından dolaşma eki
  const sep = (withReturn ? Math.max(0.6, d) : farDist) + (split ? slotPenalty : 0);
  const area = sep * tBoard; // mm² (kesitte çevrim alanı)
  const L = 4e-7 * (tBoard * 1e-3) * Math.log(sep / r) * 1e9; // nH
  const vNoise = L * didt; // nH × A/ns = V
  const risk = area < 8 ? 'düşük' : area < 45 ? 'orta' : 'yüksek';
  return { sep, area, L, vNoise, risk };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Dönüş yolu ve via görselleştirici"></canvas></div>
    <div class="lab-controls">
      ${ctlToggle('t-ret', 'Dönüş viası (sinyal viasının yanında)', true, 'Kapatınca akım en yakın bağlantıya dolaşır')}
      ${ctlToggle('t-split', 'Yarık üzerinden geçiş (split plane)', false, 'Referans düzlemde yarık varsa dönüş yolu uzar')}
      ${ctlSlider('r-d', 'Sinyal–dönüş viası uzaklığı d', 1, 20, 0.5, 2, (v) => `${fmtNum(v, 1)} mm`)}
      ${ctlSlider('r-didt', 'Akım değişim hızı di/dt', 0.10, 0.50, 0.01, 0.22, (v) => `${fmtNum(v, 2)} A/ns`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-area', l: 'Çevrim alanı', big: true },
        { id: 'ro-l', l: 'Çevrim endüktansı', big: true },
        { id: 'ro-v', l: 'Endüklenen gürültü' },
        { id: 'ro-sep', l: 'Etkin ayrılma' },
        { id: 'ro-risk', l: 'Risk durumu' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { ...DEFAULTS };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  bindToggle(root, 't-ret', state, 'withReturn');
  bindToggle(root, 't-split', state, 'split');
  bindRange(root, 'r-d', state, 'd', (v) => `${fmtNum(v, 1)} mm`);
  bindRange(root, 'r-didt', state, 'didt', (v) => `${fmtNum(v, 2)} A/ns`);
  // dönüş viası kapalıyken d kaydırıcısını soluklaştır
  const syncDim = () => {
    const ctl = root.querySelector('#r-d')?.closest('.ctl');
    if (ctl) ctl.style.opacity = state.withReturn ? '1' : '0.45';
  };
  root.querySelector('#t-ret')?.addEventListener('click', syncDim);
  syncDim();

  function draw(t) {
    prepare();
    labBg(ctx, '#34d399', '#a3e635');
    const cur = computeReturnPath(state);
    const ideal = computeReturnPath({ withReturn: true, split: false, d: 1, didt: state.didt });
    const worst = computeReturnPath({ withReturn: false, split: true, d: 20, didt: state.didt });
    ro('ro-area', `${fmtNum(cur.area, 1)} mm²`);
    ro('ro-l', `${fmtNum(cur.L, 2)} nH`);
    ro('ro-v', `${fmtNum(cur.vNoise, 2)} V`);
    ro('ro-sep', `${fmtNum(cur.sep, 1)} mm`);
    ro('ro-risk', cur.risk === 'düşük' ? '✓ düşük risk' : cur.risk === 'orta' ? '⚠ orta risk' : '✗ yüksek risk');
    const riskCol = cur.risk === 'düşük' ? '#4ade80' : cur.risk === 'orta' ? '#fbbf24' : '#fb7185';

    // ===== SOL: kesit görselleştirmesi =====
    D.panel(ctx, 18, 16, 826, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KATMAN GEÇİŞİ — SİNYAL VİASI VE DÖNÜŞ YOLU', 38, 44, { size: 11, family: 'mono', weight: 600, color: '#34d399', ls: 1.1 });
    const lx = 70, lw = 730;
    const yL1 = 118, yL2 = 214, yL3 = 330, yL4 = 430;
    // dielektrik arka plan
    ctx.fillStyle = 'rgba(72,52,24,0.35)'; ctx.fillRect(lx, yL1, lw, yL4 - yL1);
    // katman etiketleri ve çizgileri
    const planes = [
      { y: yL1, name: 'L1 · SİNYAL', col: '#a3e635', plane: false },
      { y: yL2, name: 'L2 · GND', col: '#5ad7e8', plane: true },
      { y: yL3, name: 'L3 · GND', col: '#5ad7e8', plane: true },
      { y: yL4, name: 'L4 · SİNYAL', col: '#a3e635', plane: false },
    ];
    const sigX = 250;
    // düzlemler (split varsa sinyal viası çevresinde yarık)
    planes.forEach((pl) => {
      if (pl.plane) {
        ctx.fillStyle = D.withAlpha(pl.col, 0.55);
        if (state.split) {
          // yarık: sinyal viasının çevresinde boşluk (bağlantı noktası düzlem dışında kalır)
          const g0 = sigX - 24, g1 = sigX + 34;
          ctx.fillRect(lx, pl.y - 4, g0 - lx, 8);
          ctx.fillRect(g1, pl.y - 4, lx + lw - g1, 8);
          // yarık kenar vurgusu
          D.line(ctx, g0, pl.y - 10, g0, pl.y + 10, { color: '#fb7185', lw: 2 });
          D.line(ctx, g1, pl.y - 10, g1, pl.y + 10, { color: '#fb7185', lw: 2 });
        } else {
          ctx.fillRect(lx, pl.y - 4, lw, 8);
        }
      }
    });
    planes.forEach((pl) => D.text(ctx, pl.name, lx, pl.name.startsWith('L3') ? pl.y + 24 : pl.y - 16, { size: 10, family: 'mono', weight: 700, color: pl.col }));
    if (state.split) D.text(ctx, 'YARIK (split)', sigX + 42, yL2 - 34, { size: 10, family: 'mono', weight: 700, color: '#fb7185' });
    // anti-pad boşlukları
    [yL2, yL3].forEach((yy) => D.circle(ctx, sigX, yy, 14, { fill: '#07101a', stroke: 'rgba(255,255,255,0.25)', lw: 1.2 }));
    // üst ve alt izler
    D.line(ctx, lx, yL1, sigX, yL1, { color: '#f6b64e', lw: 7 });
    D.line(ctx, sigX, yL4, lx + lw, yL4, { color: '#f6b64e', lw: 7 });
    D.text(ctx, 'sinyal girişi', sigX - 10, yL1 - 14, { size: 10, family: 'mono', weight: 600, color: '#f6d36b', align: 'right' });
    D.text(ctx, 'sinyal çıkışı', lx + lw - 6, yL4 + 22, { size: 10, family: 'mono', weight: 600, color: '#f6d36b', align: 'right' });
    // sinyal viası
    D.line(ctx, sigX, yL1, sigX, yL4, { color: '#f6b64e', lw: 11 });
    D.line(ctx, sigX, yL1, sigX, yL4, { color: '#ffe2a1', lw: 2.8 });
    D.text(ctx, 'sinyal viası (L1→L4)', sigX + 18, yL1 - 14, { size: 10.2, family: 'mono', weight: 700, color: '#f6d36b' });
    // ölçek: mm → px (yarık eki 18 mm görsel olarak eklenir)
    const pxPerMm = 11;
    const sepPx = ((state.withReturn ? Math.max(0.6, state.d) : 30) + (state.split ? 18 : 0)) * pxPerMm;
    const retX = Math.min(sigX + sepPx, lx + lw - 12);
    // çevrim alanı gölgesi: sigX ↔ retX, L2 ↔ L3 arasında
    const loopW = retX - sigX;
    ctx.save();
    ctx.fillStyle = D.withAlpha(riskCol, 0.12 + 0.05 * Math.sin(t * 2));
    ctx.fillRect(sigX, yL2, loopW, yL3 - yL2);
    ctx.restore();
    const bigLoop = loopW >= 190;
    const areaLblX = bigLoop ? sigX + loopW / 2 : retX + 18;
    const areaLblY = yL2 + 52;
    D.text(ctx, `çevrim alanı ≈ ${fmtNum(cur.area, 1)} mm²`, areaLblX, areaLblY, { size: 11.2, family: 'mono', weight: 700, color: riskCol, align: bigLoop ? 'center' : 'left' });
    // sinyal akımı (yukarıdan aşağı, sonra sağa)
    const sProg = (t * 0.34) % 1;
    D.glowDot(ctx, sigX, D.lerp(yL1, yL4, Math.min(1, sProg * 1.6)), 4.2, '#fff3c8', 14, 0.95);
    ctx.save(); ctx.strokeStyle = 'rgba(255,243,200,0.85)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    const ax = lx + 20 + ((t * 70) % (sigX - lx - 30));
    ctx.beginPath(); ctx.moveTo(ax, yL1); ctx.lineTo(ax + 8, yL1); ctx.stroke(); ctx.restore();
    // dönüş yolu: L2'de sigX → retX, dönüş viası (veya uzak bağlantı), L3'te retX → sol
    if (state.withReturn) {
      // dönüş viası L2 ↔ L3
      D.line(ctx, retX, yL2, retX, yL3, { color: '#34d399', lw: 9 });
      D.line(ctx, retX, yL2, retX, yL3, { color: '#eaffd0', lw: 2.4 });
      D.circle(ctx, retX, yL2, 11, { fill: '#07101a', stroke: 'rgba(163,230,53,0.6)', lw: 1.2 });
      D.circle(ctx, retX, yL3, 11, { fill: '#07101a', stroke: 'rgba(163,230,53,0.6)', lw: 1.2 });
      D.text(ctx, 'dönüş viası', retX + 16, yL3 + 26, { size: 10, family: 'mono', weight: 700, color: '#34d399' });
    } else {
      // dönüş viası yok: en yakın bağlantı sağ kenarda (stitching cap)
      D.roundRect(ctx, retX - 12, yL2 - 26, 24, 50, 5); ctx.fillStyle = 'rgba(8,14,25,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha('#fb7185', 0.8); ctx.lineWidth = 1.6; ctx.stroke();
      D.text(ctx, 'en yakın bağlantı', retX, yL2 - 36, { size: 9.5, family: 'mono', weight: 700, color: '#fb7185', align: 'center' });
      D.line(ctx, retX, yL2, retX, yL3, { color: '#fb7185', lw: 3, dash: [5, 4] });
    }
    // dönüş akımı akış noktaları: L2'de sağa doğru (dönüş yolu), dönüş viasından L3'e, L3'te sola doğru
    const retCol = state.withReturn ? '#34d399' : '#fb7185';
    const retSpeed = state.withReturn ? 0.5 : 0.34;
    for (let k = 0; k < 3; k++) {
      const s = (t * retSpeed + k / 3) % 1;
      D.glowDot(ctx, D.lerp(sigX, retX, s), yL2 + 14, 3.2, retCol, 10, 0.9);
      const sv = (t * retSpeed * 1.4 + k / 3) % 1;
      D.glowDot(ctx, retX, D.lerp(yL2 + 14, yL3 - 14, sv), 3.2, retCol, 10, 0.9);
      const sx3 = (t * retSpeed + k / 3) % 1;
      D.glowDot(ctx, D.lerp(retX, lx, sx3), yL3 - 14, 3.2, retCol, 10, 0.9);
    }
    D.text(ctx, '← dönüş akımı (L3)', lx + 8, yL3 - 22, { size: 10, family: 'mono', weight: 600, color: '#34d399' });
    // uzaklık ölçüsü
    D.line(ctx, sigX, yL4 + 36, retX, yL4 + 36, { color: 'rgba(214,228,246,0.55)', lw: 1.3 });
    D.line(ctx, sigX, yL4 + 30, sigX, yL4 + 42, { color: 'rgba(214,228,246,0.55)', lw: 1.3 });
    D.line(ctx, retX, yL4 + 30, retX, yL4 + 42, { color: 'rgba(214,228,246,0.55)', lw: 1.3 });
    D.text(ctx, state.withReturn ? `d = ${fmtNum(state.d, 1)} mm${state.split ? ' + yarık eki' : ''}` : `d_etkin ≈ ${fmtNum(cur.sep, 0)} mm (uzak bağlantı)`, (sigX + retX) / 2, yL4 + 58, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.82)', align: 'center' });
    // formül notu (üst sağ)
    D.text(ctx, 'L_çevrim ≈ (μ₀·t/π)·ln(d/r) · V_gürültü = L·di/dt', 824, 76, { size: 9.8, family: 'mono', color: 'rgba(206,224,244,0.62)', align: 'right' });

    // ===== SAĞ: karşılaştırma + özet =====
    const rx = 862, rw = 400;
    D.panel(ctx, rx, 16, rw, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'SENARYO KARŞILAŞTIRMASI', rx + 20, 44, { size: 11, family: 'mono', weight: 600, color: '#a3e635', ls: 1.1 });
    const rows = [
      { k: 'İdeal: dönüş viası d = 1 mm', v: ideal, col: '#4ade80' },
      { k: 'Şu anki ayar', v: cur, col: riskCol, cur: true },
      { k: 'En kötü: viasız + yarık', v: worst, col: '#fb7185' },
    ];
    const maxArea = Math.max(ideal.area, cur.area, worst.area);
    rows.forEach((r, i) => {
      const y = 70 + i * 104;
      D.panel(ctx, rx + 16, y, rw - 32, 92, { fill: D.mix('#08101c', r.col, r.cur ? 0.1 : 0.05), stroke: D.withAlpha(r.col, r.cur ? 0.5 : 0.24), r: 12 });
      D.circle(ctx, rx + 34, y + 24, 4.5, { fill: r.col });
      D.text(ctx, r.k, rx + 46, y + 28, { size: 11, family: 'mono', weight: 700, color: r.col, maxWidth: rw - 70 });
      // bar
      D.roundRect(ctx, rx + 30, y + 42, rw - 150, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, rx + 30, y + 42, Math.max(5, (r.v.area / maxArea) * (rw - 150)), 10, 5); ctx.fillStyle = D.withAlpha(r.col, 0.9); ctx.fill();
      D.text(ctx, `${fmtNum(r.v.area, 1)} mm²`, rx + rw - 30, y + 52, { size: 10.5, family: 'mono', weight: 700, color: r.col, align: 'right' });
      D.text(ctx, `${fmtNum(r.v.L, 2)} nH`, rx + 30, y + 76, { size: 11, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.86)' });
      D.text(ctx, `${fmtNum(r.v.vNoise, 2)} V gürültü`, rx + rw - 30, y + 76, { size: 11, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.86)', align: 'right' });
    });
    // büyük gürültü göstergesi
    D.panel(ctx, rx + 16, 388, rw - 32, 98, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    D.text(ctx, 'ENDÜKLENEN GÜRÜLTÜ', rx + 32, 414, { size: 10, family: 'mono', weight: 700, color: 'rgba(206,224,244,0.6)', ls: 0.8 });
    D.text(ctx, `${fmtNum(cur.vNoise, 2)} V`, rx + 32, 452, { size: 34, family: 'display', weight: 600, color: riskCol });
    D.text(ctx, `di/dt = ${fmtNum(state.didt, 2)} A/ns`, rx + 32, 474, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    D.text(ctx, `alan ${fmtNum(cur.area, 1)} mm²`, rx + rw - 32, 442, { size: 11, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.78)', align: 'right' });
    D.text(ctx, `L ${fmtNum(cur.L, 2)} nH`, rx + rw - 32, 462, { size: 11, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.78)', align: 'right' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
