// Lab 01 — Kablo Seçici & Gerilim Düşümü (öğretici yaklaşık model)
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH } from './common.js';

const AWGS = [22, 20, 18, 16, 14, 12, 10, 8];
const R20 = { 22: 0.05296, 20: 0.03331, 18: 0.02095, 16: 0.01317, 14: 0.008284, 12: 0.005211, 10: 0.003277, 8: 0.002061 };
// Serbest hava, 200 °C tel, 70 °C ortam, tek tel referans akımları (CASA AC 21-99 / AS50881 tablo özeti)
const IBASE = { 22: 16, 20: 21, 18: 28, 16: 33, 14: 44, 12: 60, 10: 78, 8: 125 };
const K_ALT = { 0: 1.0, 20000: 0.90, 40000: 0.78, 60000: 0.62 };
const K_BUNDLE_SAFE = 1;

function compute(st) {
  const r20 = R20[st.awg];
  const rLoop = 2 * st.len * r20 * (1 + 0.00393 * (st.tAmb - 20));
  const dropV = st.cur * rLoop;
  const limitV = 0.02 * st.vsys;
  const dropPct = (dropV / st.vsys) * 100;
  const vLoad = st.vsys - dropV;
  const kAlt = K_ALT[st.alt] || 1;
  const share = st.share / 100;
  const kBundle = 1 / Math.sqrt(1 + 0.03 * (st.n - 1) * (0.3 + 0.7 * share));
  const iCoolBase = IBASE[st.awg] * kBundle * kAlt;
  const dT = Math.max(0, st.tRating - st.tAmb);
  const iAllow = iCoolBase * Math.sqrt(dT / (200 - 70));
  const tCond = st.tAmb + (200 - 70) * Math.pow(st.cur / iCoolBase, 2);
  const passAmp = tCond <= st.tRating + 0.5;
  const passDrop = dropV <= limitV + 1e-9;
  const pass = passAmp && passDrop && vLoad > 0;
  let rec = null;
  for (const awg of AWGS) {
    if (awg === st.awg) continue;
    const rl = 2 * st.len * R20[awg] * (1 + 0.00393 * (st.tAmb - 20));
    const dv = st.cur * rl;
    const ic = IBASE[awg] * kBundle * kAlt;
    const tc = st.tAmb + 130 * Math.pow(st.cur / ic, 2);
    if (dv <= limitV && tc <= st.tRating) { rec = awg; break; }
  }
  return { r20, rLoop, dropV, limitV, dropPct, vLoad, kAlt, kBundle, iCoolBase, iAllow, tCond, passAmp, passDrop, pass, rec };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Kablo kesiti, gerilim düşümü ve sıcaklık görselleştirmesi"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-awg', 'AWG kesiti', AWGS.map((v) => ({ v, l: `${v} AWG` })), 16, { wide: true })}
      ${ctlSlider('r-cur', 'Yük akımı I', 0.5, 25, 0.5, 4, (v) => `${fmtNum(v, 1)} A`)}
      ${ctlSlider('r-len', 'Hat uzunluğu (tek yön)', 1, 50, 1, 15, (v) => `${v} m`)}
      ${ctlSeg('seg-v', 'Sistem gerilimi', [{ v: 28, l: '28 V DC' }, { v: 115, l: '115 V AC' }], 28)}
      ${ctlSeg('seg-tr', 'Yalıtım sıcaklık sınıfı', [{ v: 150, l: '150 °C' }, { v: 200, l: '200 °C' }, { v: 260, l: '260 °C' }], 200)}
      ${ctlSlider('r-amb', 'Ortam sıcaklığı', 20, 90, 5, 55, (v) => `${v} °C`)}
      ${ctlSeg('seg-alt', 'İrtifa', [{ v: 0, l: '0 ft' }, { v: 20000, l: '20k ft' }, { v: 40000, l: '40k ft' }, { v: 60000, l: '60k ft' }], 20000)}
      ${ctlSlider('r-n', 'Demetteki tel sayısı', 1, 60, 1, 20, (v) => `${v} tel`)}
      ${ctlSlider('r-share', 'Aynı anda yüklü oran', 20, 100, 5, 60, (v) => `%${v}`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'r-loop', l: 'R_hat (gidiş-dönüş)' }, { id: 'drop', l: 'ΔV / %' }, { id: 'vload', l: 'Yük gerilimi' }, { id: 'iallow', l: 'İzin verilen akım' }, { id: 'tcond', l: 'Tahmini iletken sıcaklığı' }, { id: 'verdict', l: 'SONUÇ', big: true }])}
    </div>
    <div class="lab-tip" id="wire-note"><strong>Model notu:</strong> Bu laboratuvar öğretici bir yaklaşık model kullanır (serbest hava referans akımı, ΔT tabanlı sıcaklık ölçekleme, demet/irtifa katsayıları). Sertifikasyon için SAE AS50881 / AIR6540 ve onaylı kablo verisi esas alınır.</div>
    ${labTip(meta)}
  `;
  const { ctx } = setupCanvas(root);
  const state = { awg: 16, cur: 4, len: 15, vsys: 28, tRating: 200, tAmb: 55, alt: 20000, n: 20, share: 60 };
  let clock = 0, raf = 0, alive = true;
  const A = '#f6b64e', B = '#5ad7e8';

  function draw() {
    const c = compute(state);
    const { ctx: g } = { ctx };
    g.setTransform(1.5, 0, 0, 1.5, 0, 0); g.clearRect(0, 0, LW, LH);
    labBg(g, A, B);
    // başlık
    D.text(g, 'KABLO SEÇİMİ · GERİLİM DÜŞÜMÜ + TERMAL DERATING', 44, 48, { size: 13, family: 'mono', weight: 700, color: B, ls: 1.2 });
    D.text(g, `${state.awg} AWG · ${state.vsys} V · ${fmtNum(state.cur, 1)} A · ${state.len} m`, 1236, 48, { size: 13, family: 'mono', weight: 600, color: 'rgba(216,232,250,0.65)', align: 'right' });

    // SOL: devre
    const hot = D.clamp((c.tCond - 70) / 150, 0, 1);
    const wireCol = D.mix('#5ad7e8', '#fb7185', hot);
    D.roundRect(g, 56, 84, 612, 270, 18); g.fillStyle = 'rgba(8,14,26,0.72)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 1.4; g.stroke();
    // kaynak & yük
    D.roundRect(g, 82, 130, 140, 100, 16); g.fillStyle = '#101b2d'; g.fill(); g.strokeStyle = B; g.lineWidth = 2; g.stroke();
    D.text(g, `${state.vsys} V`, 152, 174, { size: 23, family: 'display', weight: 600, color: '#eaf8ff', align: 'center' });
    D.text(g, 'KAYNAK', 152, 198, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,230,248,0.6)', align: 'center', ls: 1 });
    D.roundRect(g, 504, 130, 140, 100, 16); g.fillStyle = '#101b2d'; g.fill(); g.strokeStyle = c.pass ? '#6ee7a8' : '#fb7185'; g.lineWidth = 2; g.stroke();
    D.text(g, `${fmtNum(Math.max(0, c.vLoad), 2)} V`, 574, 172, { size: 20, family: 'display', weight: 600, color: c.passDrop ? '#eaf8ff' : '#fecdd3', align: 'center' });
    D.text(g, 'YÜK', 574, 198, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,230,248,0.6)', align: 'center', ls: 1 });
    // kablo
    const topPts = [[222, 158], [504, 158]], botPts = [[504, 204], [222, 204]];
    D.line(g, 222, 158, 504, 158, { color: D.withAlpha(wireCol, 0.35), lw: 12, cap: 'round' });
    D.line(g, 222, 158, 504, 158, { color: wireCol, lw: 5, glow: 10 });
    D.line(g, 504, 204, 222, 204, { color: 'rgba(142,163,194,0.8)', lw: 4 });
    // akım darbeleri
    for (let k = 0; k < 4; k++) {
      const s = D.mod(clock * 0.22 + k / 4, 1);
      const px = D.lerp(222, 504, (s * 2) % 1 < 1 && s < 0.5 ? s * 2 : 2 - (s - 0.5) * 2);
      D.glowDot(g, D.lerp(222, 504, D.mod(clock * 0.3 + k / 4, 1)), 158, 4, wireCol, 12, 0.9);
      D.glowDot(g, D.lerp(504, 222, D.mod(clock * 0.3 + k / 4, 1)), 204, 3.4, '#8ea3c2', 10, 0.8);
    }
    D.text(g, `${fmtNum(state.cur, 1)} A`, 363, 142, { size: 12, family: 'mono', weight: 700, color: wireCol, align: 'center' });
    D.text(g, `${state.len} m (tek yön) · toplam ${2 * state.len} m`, 363, 230, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
    // AWG kesit çemberi
    const radius = 9 + (22 - state.awg) * 2.1;
    D.glowDot(g, 132, 314, radius, '#e0a15e', 18, 0.55);
    D.circle(g, 132, 314, radius, { fill: '#2a1b0e', stroke: '#ffe2bb', lw: 2 });
    D.text(g, `${state.awg} AWG`, 166, 320, { size: 14, family: 'mono', weight: 700, color: '#ffe4c4' });
    D.text(g, `R₂₀ = ${fmtNum(c.r20 * 1000, 2)} Ω/km`, 270, 318, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)' });

    // göstergeler (alt sol)
    const gx = 56, gw = 612;
    // gerilim düşümü barı
    D.text(g, 'GERİLİM DÜŞÜMÜ', 72, 376, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.6)', ls: 0.8 });
    D.text(g, `${fmtNum(c.dropV, 2)} V  (%${fmtNum(c.dropPct, 2)})  /  sınır %2 = ${fmtNum(c.limitV, 2)} V`, 668, 376, { size: 11.5, family: 'mono', weight: 700, color: c.passDrop ? '#6ee7a8' : '#fb7185', align: 'right' });
    D.roundRect(g, 72, 386, 580, 13, 6); g.fillStyle = 'rgba(255,255,255,0.07)'; g.fill();
    const fracD = D.clamp(c.dropV / (c.limitV * 2.5), 0, 1);
    D.roundRect(g, 72, 386, 580 * fracD, 13, 6); g.fillStyle = c.passDrop ? '#6ee7a8' : '#fb7185'; g.fill();
    D.line(g, 72 + 580 * (1 / 2.5), 380, 72 + 580 * (1 / 2.5), 405, { color: '#fde047', lw: 2 });
    D.text(g, '%2 sınır', 72 + 580 * (1 / 2.5) + 7, 409, { size: 9.2, family: 'mono', color: '#fde047' });
    // akım kullanımı barı
    D.text(g, 'AKIM TAŞIMA (İZİN VERİLEN)', 72, 440, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.6)', ls: 0.8 });
    D.text(g, `${fmtNum(state.cur, 1)} A  /  ${fmtNum(c.iAllow, 1)} A`, 668, 440, { size: 11.5, family: 'mono', weight: 700, color: c.passAmp ? '#6ee7a8' : '#fb7185', align: 'right' });
    D.roundRect(g, 72, 450, 580, 13, 6); g.fillStyle = 'rgba(255,255,255,0.07)'; g.fill();
    const fracI = D.clamp(state.cur / Math.max(0.1, c.iAllow), 0, 1.15);
    D.roundRect(g, 72, 450, 580 * Math.min(1, fracI), 13, 6); g.fillStyle = c.passAmp ? B : '#fb7185'; g.fill();
    if (fracI > 1) D.roundRect(g, 72 + 580, 446, 26, 21, 6); g.fillStyle = '#fb7185'; g.fill();
    // sıcaklık barı
    const tmax = Math.max(state.tRating + 30, c.tCond + 10, 280);
    D.text(g, 'İLETKEN SICAKLIĞI (TAHMİN)', 72, 494, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.6)', ls: 0.8 });
    D.text(g, `${Math.round(c.tCond)} °C  /  sınıf ${state.tRating} °C`, 668, 494, { size: 11.5, family: 'mono', weight: 700, color: c.passAmp ? '#6ee7a8' : '#fb7185', align: 'right' });
    D.roundRect(g, 72, 502, 580, 6, 3); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fill();
    D.roundRect(g, 72, 502, 580 * D.clamp(c.tCond / tmax, 0, 1), 6, 3); g.fillStyle = c.passAmp ? A : '#fb7185'; g.fill();

    // SAĞ: sonuç paneli
    D.roundRect(g, 694, 84, 530, 378, 18); g.fillStyle = 'rgba(8,14,26,0.78)'; g.fill(); g.strokeStyle = c.pass ? 'rgba(110,231,168,0.35)' : 'rgba(251,113,133,0.35)'; g.lineWidth = 1.6; g.stroke();
    D.tag(g, 718, 118, c.pass ? 'GEÇER · TASARIM AKIMI VE DÜŞÜMÜ UYGUN' : 'KALIR · SINIR AŞILIYOR', { color: c.pass ? '#07130d' : '#fff1f2', bg: c.pass ? '#6ee7a8' : '#fb7185', size: 11.5, weight: 700, ls: 0.6 });
    const rows = [
      ['R_hat (gidiş-dönüş)', `${fmtNum(c.rLoop, 3)} Ω`],
      ['ΔV', `${fmtNum(c.dropV, 2)} V  (%${fmtNum(c.dropPct, 2)})`],
      ['Yük gerilimi', `${fmtNum(Math.max(0, c.vLoad), 2)} V`],
      ['İzin verilen akım', `${fmtNum(c.iAllow, 1)} A   (k_demet ${fmtNum(c.kBundle, 2)} · k_irtifa ${fmtNum(c.kAlt, 2)})`],
      ['Tahmini iletken sıcaklığı', `${Math.round(c.tCond)} °C`],
      ['Öneri (bu koşullar)', c.pass ? 'Mevcut kesit uygun' : c.rec ? `En az ${c.rec} AWG seçin` : 'Daha büyük kesit / daha kısa hat gerekli'],
    ];
    rows.forEach(([k, v], i) => {
      const y = 158 + i * 42;
      D.text(g, k, 720, y, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.58)' });
      D.text(g, v, 720, y + 21, { size: 15.5, family: 'mono', weight: 700, color: i === 5 ? (c.pass ? '#6ee7a8' : A) : '#f2f8ff' });
      if (i < rows.length - 1) D.line(g, 720, y + 30, 1198, y + 30, { color: 'rgba(255,255,255,0.07)', lw: 1 });
    });
    D.text(g, 'Yaklaşık öğretici model — sertifikasyon için AS50881 / AIR6540 ve onaylı veri esastır.', 720, 444, { size: 9.8, family: 'mono', color: 'rgba(206,224,246,0.42)' });
  }

  function update() {
    const c = compute(state);
    setRO(root, 'r-loop', `${fmtNum(c.rLoop, 3)} Ω`);
    setRO(root, 'drop', `${fmtNum(c.dropV, 2)} V (%${fmtNum(c.dropPct, 2)})`);
    setRO(root, 'vload', `${fmtNum(Math.max(0, c.vLoad), 2)} V`);
    setRO(root, 'iallow', `${fmtNum(c.iAllow, 1)} A`);
    setRO(root, 'tcond', `${Math.round(c.tCond)} °C`);
    setRO(root, 'verdict', c.pass ? 'GEÇER ✓' : 'KALIR ✕');
    const vEl = root.querySelector('[data-ro="verdict"]');
    if (vEl) vEl.style.color = c.pass ? '#6ee7a8' : '#fb7185';
  }
  bindSeg(root, 'seg-awg', state, 'awg', update, Number);
  bindRange(root, 'r-cur', state, 'cur', (v) => `${fmtNum(v, 1)} A`, update);
  bindRange(root, 'r-len', state, 'len', (v) => `${v} m`, update);
  bindSeg(root, 'seg-v', state, 'vsys', update, Number);
  bindSeg(root, 'seg-tr', state, 'tRating', update, Number);
  bindRange(root, 'r-amb', state, 'tAmb', (v) => `${v} °C`, update);
  bindSeg(root, 'seg-alt', state, 'alt', update, Number);
  bindRange(root, 'r-n', state, 'n', (v) => `${v} tel`, update);
  bindRange(root, 'r-share', state, 'share', (v) => `%${v}`, update);
  update();
  const loop = () => { if (!alive) return; clock += 0.016; draw(); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { alive = false; cancelAnimationFrame(raf); } };
}
