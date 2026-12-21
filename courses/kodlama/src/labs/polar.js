// Lab 06 — Polar Kod & SC/SCL: kutuplaşma, SC, liste ve CRC yardımlı liste çözümleme
import * as D from '../engine/draw.js';
import { bitRow, bitCell, clamp, withAlpha, roundRect, text, TAU, pulse, flowDots } from '../engine/code-vis.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';
import * as P from './cores/polar.js';

const CONFIG = {
  8: { K: 4, crcW: 2, crcPoly: 0x7 },
  16: { K: 8, crcW: 4, crcPoly: 0x13 },
  32: { K: 16, crcW: 4, crcPoly: 0x13 },
};

function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Polar kod ve SC SCL çözümleme laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-n', 'Blok uzunluğu N (K = N/2)', [{ v: '8', l: 'N = 8' }, { v: '16', l: 'N = 16' }, { v: '32', l: 'N = 32' }], '16')}
      ${ctlSeg('seg-ch', 'Kanal modeli', [{ v: 'bec', l: 'BEC (silinme)' }, { v: 'bsc', l: 'BSC (bit çevirme)' }], 'bsc')}
      ${ctlSeg('seg-list', 'Liste boyutu L', [{ v: '1', l: 'L = 1 (SC)' }, { v: '2', l: 'L = 2' }, { v: '4', l: 'L = 4' }, { v: '8', l: 'L = 8' }], '4')}
      ${ctlSeg('seg-crc', 'CRC yardımı', [{ v: '1', l: 'Açık (CA-SCL)' }, { v: '0', l: 'Kapalı (SCL)' }], '1')}
      ${ctlSlider('r-p', 'Kanal hata / silinme olasılığı', 0.01, 0.3, 0.01, 0.05, (v) => fmtNum(v, 2))}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-chan', l: 'Kanal / blok' },
        { id: 'ro-cap', l: 'Kutuplaşma (bilgi / dondurulmuş)' },
        { id: 'ro-sc', l: 'SC çerçeve hatası', big: true },
        { id: 'ro-scl', l: 'SCL çerçeve hatası' },
        { id: 'ro-casc', l: 'CA-SCL çerçeve hatası', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { N: 16, ch: 'bsc', list: 4, crc: 1, p: 0.05 };
  let cache = { key: '', data: null };
  const onChange = () => { /* cache key değişir, çizimde hesaplanır */ };
  bindSeg(root, 'seg-n', state, 'N', onChange, Number);
  bindSeg(root, 'seg-ch', state, 'ch', onChange);
  bindSeg(root, 'seg-list', state, 'list', onChange, Number);
  bindSeg(root, 'seg-crc', state, 'crc', onChange, Number);
  bindRange(root, 'r-p', state, 'p', (v) => fmtNum(v, 2), onChange);

  function compute() {
    const key = `${state.N}|${state.ch}|${state.list}|${state.crc}|${state.p.toFixed(2)}`;
    if (cache.key === key) return cache.data;
    const cfg = CONFIG[state.N];
    const useCrc = !!state.crc;
    const crcW = cfg.crcW, crcPoly = cfg.crcPoly;
    const trials = 160;
    const sim = P.polarSimulate({
      N: state.N, K: cfg.K, eps: state.p, channel: state.ch, trials, listSize: state.list,
      useCrc, crcWidth: crcW, crcPoly, seed: 700 + state.N + Math.round(state.p * 100) + state.list * 13,
    });
    // görüntülenecek 3 gerçek çerçeve (aynı dondurulmuş küme ve kanal parametreleriyle)
    const rngD = P.makeRng(hash(key) + 17);
    const infoK = cfg.K;
    const dataK = useCrc ? infoK - crcW : infoK;
    const frames = [];
    for (let f = 0; f < 3; f++) {
      const data = rngD.bits(dataK);
      const info = useCrc ? P.crcAppend(data, crcW, crcPoly) : data;
      const { u, x } = P.polarEncode(info, sim.frozenSet, state.N);
      const chn = state.ch === 'bec' ? P.becChannel(x, state.p, rngD) : P.bscChannel(x, state.p, rngD);
      const sc = P.scDecode(chn.llr, sim.frozenSet, state.N);
      const scl = P.sclDecode(chn.llr, sim.frozenSet, state.N, state.list, null);
      const casc = useCrc ? P.sclDecode(chn.llr, sim.frozenSet, state.N, state.list, { width: crcW, poly: crcPoly }) : scl;
      const scInfo = P.infoBitsOf(sc.u, sim.frozenSet);
      const sclInfo = P.infoBitsOf(scl.u, sim.frozenSet);
      const cascInfo = P.infoBitsOf(casc.u, sim.frozenSet);
      frames.push({ data, info, u, x, chn, sc, scl, casc, scInfo, sclInfo, cascInfo,
        scOk: scInfo.join('') === info.join(''), sclOk: sclInfo.join('') === info.join(''), cascOk: cascInfo.join('') === info.join('') });
    }
    const data = { sim, frames, cfg, crcW, useCrc, dataK, infoK };
    cache = { key, data };
    return data;
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#5ad7e8', '#a78bfa');
    const d = compute();
    const acc = '#5ad7e8', vi = '#a78bfa', mint = '#6ee7b7', am = '#fbbf24', ro = '#fb7185';
    const { sim, frames } = d;
    const N = state.N, n = Math.log2(N), Z = sim.Z, K = d.infoK;
    const dataK = d.dataK;
    const errRate = (e) => `${e} / ${sim.trials} (%${fmtNum((e / sim.trials) * 100, 1)})`;
    setRO(root, 'ro-chan', `${state.ch === 'bec' ? 'BEC ε' : 'BSC p'} = ${fmtNum(state.p, 2)} · ${d.cfg.K === 4 ? 'CRC-2' : 'CRC-4'} ${d.useCrc ? 'açık' : 'kapalı'}`);
    setRO(root, 'ro-cap', `${K} bilgi (${d.useCrc ? `${dataK} veri + ${d.crcW} CRC` : 'CRC yok'}) / ${N - K} dondurulmuş`);
    setRO(root, 'ro-sc', errRate(sim.scErr));
    setRO(root, 'ro-scl', errRate(sim.sclErr));
    setRO(root, 'ro-casc', d.useCrc ? errRate(sim.cascErr) : 'CRC kapalı');

    // ================= SOL: KUTUPLAŞMA =================
    const L = { x: 18, y: 14, w: 640, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'KANAL KUTUPLAŞMASI — Z PARAMETRELERİ', L.x + 22, L.y + 28, { size: 11.5, family: 'mono', weight: 600, color: acc, ls: 1.3 });
    text(ctx, state.ch === 'bec' ? 'Z⁻ = 2Z − Z² (kötü) · Z⁺ = Z² (iyi) — tam' : 'Bhattacharyya üst sınırı: Z₀ = 2√p(1−p)', L.x + L.w - 22, L.y + 28, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
    // seviyeler (kutuplaşma ağacı satırları)
    const lvX = L.x + 30, lvY = L.y + 50;
    text(ctx, 'BİRLEŞTİRME SEVİYELERİ (Z → renk: yeşil iyi, kırmızı kötü)', lvX, lvY + 6, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.5)', ls: 0.8 });
    let levelArr = [state.ch === 'bec' ? state.p : P.bscBhattacharyya(state.p)];
    const levelRows = [levelArr];
    for (let lv = 0; lv < n; lv++) {
      const next = [];
      for (const z of levelArr) next.push(Math.min(1, 2 * z - z * z), z * z);
      levelArr = next; levelRows.push(levelArr);
    }
    levelRows.forEach((arr, lv) => {
      const y = lvY + 28 + lv * 20;
      text(ctx, lv === 0 ? 'W' : `N=${1 << lv}`, lvX, y + 8, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.5)' });
      const avail = L.w - 110;
      const step = avail / Math.max(N, 8);
      const off = (avail - step * arr.length) / 2;
      arr.forEach((z, i) => {
        const x = lvX + 50 + off + i * step;
        const good = 1 - z; // kapasite ~ 1 - Z
        const col = good > 0.62 ? mint : good > 0.38 ? am : ro;
        D.roundRect(ctx, x, y, Math.max(5, step - 3), 12, 3);
        ctx.fillStyle = withAlpha(col, 0.25 + 0.6 * good); ctx.fill();
        if (lv === n) { ctx.strokeStyle = sim.frozenSet[i] ? 'rgba(255,255,255,0.18)' : withAlpha(am, 0.95); ctx.lineWidth = sim.frozenSet[i] ? 0.8 : 1.8; ctx.stroke(); }
      });
    });
    // Z çubuk grafiği (son seviye)
    const gx0 = L.x + 54, gx1 = L.x + L.w - 24, gy0 = L.y + 220, gy1 = L.y + 392;
    const bw = (gx1 - gx0) / N;
    D.line(ctx, gx0 - 10, gy0, gx1 + 4, gy0, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    D.line(ctx, gx0 - 10, (gy0 + gy1) / 2, gx1 + 4, (gy0 + gy1) / 2, { color: 'rgba(255,255,255,0.07)', lw: 1, dash: [3, 5] });
    text(ctx, 'Z = 1 (tamamen gürültülü)', gx0 - 10, gy0 - 6, { size: 8.8, family: 'mono', color: 'rgba(214,228,246,0.45)' });
    text(ctx, 'Z = 0 (kusursuz)', gx0 - 10, gy1 + 10, { size: 8.8, family: 'mono', color: 'rgba(214,228,246,0.45)' });
    const scanI = Math.floor((t * 6) % N);
    for (let i = 0; i < N; i++) {
      const z = Z[i];
      const hh = (gy1 - gy0) * z;
      const x = gx0 + i * bw;
      const frozen = sim.frozenSet[i];
      const col = frozen ? vi : mint;
      if (i === scanI) { D.roundRect(ctx, x - 1, gy0 - 2, bw + 2, gy1 - gy0 + 4, 4); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill(); }
      D.roundRect(ctx, x + bw * 0.14, gy1 - hh, bw * 0.72, Math.max(2, hh), 3);
      ctx.fillStyle = withAlpha(col, frozen ? 0.38 : 0.88); ctx.fill();
      if (!frozen) { ctx.strokeStyle = withAlpha(am, 0.8); ctx.lineWidth = 1; ctx.stroke(); }
      text(ctx, String(i), x + bw / 2, gy1 + 21, { size: N > 16 ? 8.2 : 9.4, family: 'mono', weight: 600, color: frozen ? withAlpha(vi, 0.75) : mint, align: 'center' });
    }
    text(ctx, 'İNDEKS (u vektörü) — altın çerçeve: bilgi kanalı · mor: dondurulmuş (0)', gx0 - 4, gy1 + 40, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.55)' });
    const zGood = Z.slice().sort((a, b) => a - b);
    text(ctx, `Z aralığı: ${fmtNum(zGood[0], 3)} … ${fmtNum(zGood[N - 1], 3)}`, gx1, gy0 - 6, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
    // alt not
    D.paragraph(ctx, 'Bilgi bitleri Z’si en küçük K kanala yerleştirilir; kalanlar sıfır dondurulur. N büyüdükçe iyi kanalların Z’si 0’a, kötülerinki 1’e yaklaşır: kutuplaşma keskinleşir.', L.x + 28, L.y + 456, L.w - 56, { size: 10.6, family: 'body', weight: 500, color: 'rgba(214,228,246,0.66)', lh: 1.42, maxLines: 2 });

    // ================= SAĞ ÜST: GERÇEK ÇERÇEVE =================
    const R1 = { x: 672, y: 14, w: 590, h: 250 };
    D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    const fi = Math.floor(t * 0.32) % frames.length;
    const fr = frames[fi];
    text(ctx, 'GERÇEK ÇERÇEVE — KODLAMA VE ÇÖZÜMLEME', R1.x + 20, R1.y + 26, { size: 10.8, family: 'mono', weight: 600, color: vi, ls: 1.1 });
    text(ctx, `çerçeve ${fi + 1}/3`, R1.x + R1.w - 20, R1.y + 26, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
    const cellW = N >= 32 ? 10.5 : N >= 16 ? 18 : 26;
    const gapW = N >= 32 ? 2.6 : 4;
    // u vektörü
    text(ctx, `u — bilgi (${d.useCrc ? `${dataK} veri + ${d.crcW} CRC` : `${K} veri`}) + dondurulmuş`, R1.x + 20, R1.y + 50, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.55)' });
    const uCells = bitRow(ctx, R1.x + 20, R1.y + 58, fr.u, { cell: cellW, gap: gapW, color: acc, size: cellW * 0.55, r: 4, dim: true });
    fr.u.forEach((b, i) => { if (!sim.frozenSet[i]) { ctx.save(); ctx.strokeStyle = withAlpha(am, 0.85); ctx.lineWidth = 1.3; D.roundRect(ctx, uCells[i].left - 2, uCells[i].top - 2, cellW + 4, cellW + 4, 5); ctx.stroke(); ctx.restore(); } });
    // x kod kelimesi
    text(ctx, 'x = u·G_N — kod kelimesi (kanala giden N bit)', R1.x + 20, R1.y + 96, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.55)' });
    const xErr = new Set();
    fr.x.forEach((b, i) => {
      const err = state.ch === 'bec' ? fr.chn.erased[i] : (fr.chn.received[i] !== b);
      if (err) xErr.add(i);
    });
    bitRow(ctx, R1.x + 20, R1.y + 104, state.ch === 'bec' ? fr.x.map((b, i) => (fr.chn.erased[i] ? null : b)) : fr.chn.received, {
      cell: cellW, gap: gapW, color: mint, error: xErr, size: cellW * 0.55, r: 4,
    });
    // SC / SCL / CA-SCL sonuç satırları
    const resRows = [
      { name: 'SC', ok: fr.scOk, bits: fr.scInfo, col: acc },
      { name: `SCL L=${state.list}`, ok: fr.sclOk, bits: fr.sclInfo, col: cy2() },
      { name: d.useCrc ? `CA-SCL L=${state.list}` : 'CA-SCL (kapalı)', ok: d.useCrc ? fr.cascOk : fr.sclOk, bits: d.useCrc ? fr.cascInfo : fr.sclInfo, col: mint },
    ];
    resRows.forEach((rr, i) => {
      const y = R1.y + 158 + i * 28;
      const errs = new Set(); rr.bits.forEach((b, k) => { if (b !== fr.info[k]) errs.add(k); });
      text(ctx, rr.name, R1.x + 20, y + 13, { size: 10, family: 'mono', weight: 600, color: rr.col });
      bitRow(ctx, R1.x + 92, y, rr.bits, { cell: 16, gap: 3, color: rr.col, error: errs, size: 9, r: 3.5 });
      text(ctx, rr.ok ? (d.useCrc && i === 2 ? 'CRC ✓ · kusursuz' : 'kusursuz ✓') : 'hata var ✗', R1.x + R1.w - 20, y + 13, { size: 10.2, family: 'mono', weight: 600, color: rr.ok ? mint : ro, align: 'right' });
    });

    // ================= SAĞ ALT: İSTATİSTİK =================
    const R2 = { x: 672, y: 274, w: 590, h: 232 };
    D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, `ÇERÇEVE HATASI — ${sim.trials} GERÇEK ÇERÇEVE`, R2.x + 20, R2.y + 26, { size: 10.8, family: 'mono', weight: 600, color: mint, ls: 1.1 });
    const bars = [
      { l: 'SC (L=1)', e: sim.scErr, c: acc },
      { l: `SCL (L=${state.list})`, e: sim.sclErr, c: vi },
      { l: d.useCrc ? `CA-SCL (L=${state.list})` : 'CA-SCL (CRC kapalı)', e: d.useCrc ? sim.cascErr : sim.sclErr, c: mint },
    ];
    const bx0 = R2.x + 26, bwMax = R2.w - 190, by0 = R2.y + 54;
    bars.forEach((b, i) => {
      const y = by0 + i * 44;
      const rate = b.e / sim.trials;
      const w = Math.max(3, rate * bwMax);
      text(ctx, b.l, bx0, y + 14, { size: 10.6, family: 'mono', weight: 600, color: b.c });
      D.roundRect(ctx, bx0, y + 20, bwMax, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fill();
      const pul = i === 2 && d.useCrc ? pulse(t, 2.2) : 0;
      ctx.save(); if (i === 2 && d.useCrc) { ctx.shadowColor = b.c; ctx.shadowBlur = 8 + 6 * pul; }
      D.roundRect(ctx, bx0, y + 20, w, 12, 6); ctx.fillStyle = withAlpha(b.c, 0.9); ctx.fill(); ctx.restore();
      text(ctx, `${b.e}/${sim.trials} · %${fmtNum(rate * 100, 1)}`, bx0 + bwMax + 12, y + 31, { size: 10.4, family: 'mono', weight: 600, color: b.c });
    });
    D.line(ctx, R2.x + 20, R2.y + 190, R2.x + R2.w - 20, R2.y + 190, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.paragraph(ctx, d.useCrc
      ? 'SC tek yol izler; erken yanlış karar kuyruğu bozar. Liste L yol yaşatır, CRC ise en iyi CRC’yi geçen yolu seçer. 5G NR kontrol kanalları CA-SCL (L≈8) kullanır.'
      : 'SC tek yol izler. SCL L yol yaşatır fakat son yolu yalnızca ölçütle seçer; CRC kapalıyken yanlış yol en iyi ölçüte sahip olabilir. CRC’yi açıp farkı görün.',
      R2.x + 22, R2.y + 205, R2.w - 44, { size: 10.2, family: 'body', weight: 500, color: 'rgba(214,228,246,0.66)', lh: 1.38, maxLines: 2 });
  }
  function cy2() { return '#fbbf24'; }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw(Math.max(0, (now - t0) / 1000)); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
