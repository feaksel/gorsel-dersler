// Lab 02 — Ferrit & Filtre Seçici
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, fmtFreq, logRange } from './common.js';

const ACC = '#fb7185', ACC2 = '#38bdf8', GREEN = '#6ee7a8', AMBER = '#ffb347';

const FILTERS = [
  { v: 'bead', l: 'Ferrit boncuk' },
  { v: 'cmchoke', l: 'CM şok' },
  { v: 'lc', l: 'LC' },
  { v: 'pi', l: 'Pi' },
];

function evalFilter(state, f) {
  const Rl = state.rl;
  const type = state.ftype;
  const mode = state.mode;
  const out = { il: 0, compat: true, note: '' };
  if (type === 'bead') {
    const Rpk = 600, fpk = 100e6;
    const R = 2 * Rpk * (f / fpk) / (1 + Math.pow(f / fpk, 2));
    const X = 0.45 * Rpk * (1 - f / fpk) / (1 + Math.pow(f / fpk, 2));
    const Z = Math.hypot(R, X);
    out.il = 20 * Math.log10(1 + Z / Rl);
    out.compat = true;
    out.note = mode === 'cm' ? 'Ortak mod için kabloya klipslenir; hedef frekansta R baskın.' : 'Diferansiyel hatta seri eleman olarak etkilidir.';
  } else if (type === 'cmchoke') {
    const Lcm = 1e-3, Lleak = Lcm / 100;
    if (mode === 'cm') {
      const Z = 2 * Math.PI * f * Lcm;
      out.il = 20 * Math.log10(1 + Z / Rl);
      out.compat = true;
      out.note = 'Ortak mod akıları toplanır: yüksek empedans, 1 mH CM endüktans.';
    } else {
      const Z = 2 * Math.PI * f * Lleak;
      out.il = 20 * Math.log10(1 + Z / Rl);
      out.compat = false;
      out.note = 'Mod uyuşmazlığı: DM’de yalnızca kaçak endüktans (~%1) çalışır.';
    }
  } else if (type === 'lc') {
    const fc = 50.3e3, Q = 1.5;
    const r = f / fc;
    const H = 1 / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(r / Q, 2));
    let il = Math.min(80, -20 * Math.log10(Math.max(1e-6, H)));
    if (mode === 'cm') { il *= 0.2; out.compat = false; out.note = 'LC hat arası (DM) filtresidir; CM için Y kapasiteleri gerekir.'; }
    else { out.compat = true; out.note = 'İkinci mertebe alçak geçiren: fc ≈ 50 kHz, −40 dB/dekad.'; }
    out.il = il;
  } else {
    const fc = 80e3;
    const r = f / fc;
    let il = Math.min(90, 10 * Math.log10(1 + Math.pow(r, 6)));
    if (mode === 'cm') { il *= 0.2; out.compat = false; out.note = 'Pi filtre hat arası (DM) içindir; CM’de Y kapasiteleriyle desteklenmeli.'; }
    else { out.compat = true; out.note = 'Üçüncü mertebe Pi: fc ≈ 80 kHz, −60 dB/dekad.'; }
    out.il = il;
  }
  return out;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Ferrit ve filtre seçici laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-freq', 'Hedef gürültü frekansı', 0, 100, 1, 67, (v) => fmtFreq(logRange(v, 1e6, 1e9)))}
      ${ctlSlider('r-rl', 'Kaynak / yük empedansı', 25, 200, 5, 50, (v) => `${v} Ω`)}
      ${ctlSeg('s-mode', 'Gürültü türü', [{ v: 'cm', l: 'Ortak mod' }, { v: 'dm', l: 'Diferansiyel' }], 'cm')}
      ${ctlSeg('s-ftype', 'Filtre türü', FILTERS, 'bead')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-il', l: 'Ekleme kaybı @ hedef', big: true },
        { id: 'ro-rem', l: 'Kalan gürültü (1 mV’dan)' },
        { id: 'ro-z', l: 'Seri empedans / Z(f)' },
        { id: 'ro-fc', l: 'Köşe / tepe frekansı' },
        { id: 'ro-compat', l: 'Mod uyumu' },
        { id: 'ro-tip', l: 'Seçim notu' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { fLog: 67, rl: 50, mode: 'cm', ftype: 'bead' };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  bindRange(root, 'r-freq', state, 'fLog', (v) => fmtFreq(logRange(v, 1e6, 1e9)));
  bindRange(root, 'r-rl', state, 'rl', (v) => `${v} Ω`);
  bindSeg(root, 's-mode', state, 'mode', () => {}, (v) => v, (v) => (v === 'cm' ? 'Ortak mod' : 'Diferansiyel mod'));
  bindSeg(root, 's-ftype', state, 'ftype', () => {}, (v) => v, (v) => (FILTERS.find((f) => f.v === v) || {}).l || '');

  const fmtIL = (db) => (db >= 60 ? `${fmtNum(db, 0)} dB` : `${fmtNum(db, 1)} dB`);

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const f = logRange(state.fLog, 1e6, 1e9);
    const res = evalFilter(state, f);
    const il = res.il;
    const remUv = 1000 / Math.pow(10, il / 20);

    // Empedans göstergesi
    let zTxt = '—', fcTxt = '—';
    if (state.ftype === 'bead') {
      const R = 2 * 600 * (f / 100e6) / (1 + Math.pow(f / 100e6, 2));
      const X = 0.45 * 600 * (1 - f / 100e6) / (1 + Math.pow(f / 100e6, 2));
      zTxt = `${fmtNum(Math.hypot(R, X), 0)} Ω (R=${fmtNum(R, 0)} · X=${fmtNum(X, 0)})`;
      fcTxt = 'tepe 100 MHz';
    } else if (state.ftype === 'cmchoke') {
      const L = state.mode === 'cm' ? 1e-3 : 1e-5;
      zTxt = `${fmtNum(2 * Math.PI * f * L, 1)} Ω`;
      fcTxt = 'L_cm = 1 mH';
    } else if (state.ftype === 'lc') {
      zTxt = 'L=100 µH · C=100 nF';
      fcTxt = 'fc ≈ 50,3 kHz';
    } else {
      zTxt = 'C–L–C';
      fcTxt = 'fc ≈ 80 kHz';
    }
    ro('ro-il', fmtIL(il));
    ro('ro-rem', remUv >= 1 ? `${fmtNum(remUv, remUv >= 100 ? 0 : 1)} µV` : `${fmtNum(remUv * 1000, 1)} nV`);
    ro('ro-z', zTxt);
    ro('ro-fc', fcTxt);
    ro('ro-compat', res.compat ? 'Uygun' : 'Uyarı');
    ro('ro-tip', res.note);

    // ================= SOL: DEVRE ŞEMASI =================
    const L = { x: 24, y: 18, w: 560, h: 484 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'FİLTRE ZİNCİRİ — KUTU GİRİŞİ', L.x + 22, L.y + 27, { size: 11, family: 'mono', weight: 600, color: ACC, ls: 1.4 });

    // Kaynak ve yük
    const sy = L.y + 158, x0 = L.x + 42, x1 = L.x + L.w - 42;
    D.panel(ctx, x0, sy - 44, 92, 88, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.13)', r: 12 });
    D.text(ctx, 'GÜRÜLTÜ', x0 + 46, sy - 16, { size: 10, family: 'mono', weight: 600, color: ACC, align: 'center', ls: 0.6 });
    D.text(ctx, '1 mV', x0 + 46, sy + 4, { size: 15, family: 'display', weight: 600, color: '#f5f8fd', align: 'center' });
    D.text(ctx, state.mode === 'cm' ? 'ortak mod' : 'diferansiyel', x0 + 46, sy + 24, { size: 9.8, family: 'mono', color: 'rgba(210,225,244,0.55)', align: 'center' });
    D.panel(ctx, x1 - 92, sy - 44, 92, 88, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.13)', r: 12 });
    D.text(ctx, 'YÜK', x1 - 46, sy - 16, { size: 10, family: 'mono', weight: 600, color: GREEN, align: 'center', ls: 0.6 });
    D.text(ctx, `${state.rl} Ω`, x1 - 46, sy + 5, { size: 18, family: 'display', weight: 600, color: '#f5f8fd', align: 'center' });
    D.text(ctx, remUv >= 1 ? `${fmtNum(remUv, 1)} µV` : `${fmtNum(remUv * 1000, 0)} nV`, x1 - 46, sy + 25, { size: 10.5, family: 'mono', weight: 600, color: il > 20 ? GREEN : AMBER, align: 'center' });

    // Kaynak → filtre → yük iletkenleri
    const fx0 = x0 + 100, fx1 = x1 - 100;
    D.line(ctx, x0 + 92, sy - 16, fx0, sy - 16, { color: D.withAlpha(ACC, 0.6), lw: 2.6 });
    D.line(ctx, x0 + 92, sy + 16, fx0, sy + 16, { color: D.withAlpha(ACC, 0.6), lw: 2.6 });
    D.line(ctx, fx1, sy - 16, x1 - 92, sy - 16, { color: D.withAlpha(GREEN, 0.6), lw: 2.6 });
    D.line(ctx, fx1, sy + 16, x1 - 92, sy + 16, { color: D.withAlpha(GREEN, 0.6), lw: 2.6 });
    // Filtre kutusu
    D.panel(ctx, fx0, sy - 62, fx1 - fx0, 124, { fill: 'rgba(255,255,255,0.03)', stroke: D.withAlpha(ACC2, 0.32), r: 14 });

    const midX = (fx0 + fx1) / 2;
    if (state.ftype === 'bead') {
      // Ferrit boncuk: duran dalga sembolü + ferrit gövdesi
      D.roundRect(ctx, midX - 44, sy - 30, 88, 26, 10); ctx.fillStyle = 'rgba(70,80,100,0.85)'; ctx.fill();
      ctx.strokeStyle = D.withAlpha(ACC2, 0.9); ctx.lineWidth = 2.4;
      ctx.beginPath(); for (let i = 0; i <= 24; i++) { const x = midX - 40 + i * 3.3; const y = sy - 17 + Math.sin(i * 0.9 - t * 4) * 5; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
      D.text(ctx, 'R(f) + jX', midX, sy + 18, { size: 11, family: 'mono', weight: 600, color: ACC2, align: 'center' });
      D.text(ctx, 'ferrit boncuk', midX, sy + 40, { size: 10, family: 'mono', color: 'rgba(210,225,244,0.5)', align: 'center' });
    } else if (state.ftype === 'cmchoke') {
      // Ortak mod şok: iki sargı halkası
      D.circle(ctx, midX, sy, 34, { stroke: D.withAlpha(ACC2, 0.85), lw: 5 });
      D.circle(ctx, midX, sy, 22, { stroke: 'rgba(255,255,255,0.16)', lw: 1.4 });
      D.text(ctx, 'L_cm', midX, sy - 4, { size: 12, family: 'mono', weight: 600, color: ACC2, align: 'center' });
      D.text(ctx, state.mode === 'cm' ? 'CM: akılar toplanır' : 'DM: akılar söner', midX, sy + 58, { size: 10, family: 'mono', color: state.mode === 'cm' ? GREEN : AMBER, align: 'center' });
    } else if (state.ftype === 'lc') {
      // Seri L (üst tel) + şönt C
      const cxm = midX + 6;
      ctx.strokeStyle = D.withAlpha(ACC2, 0.9); ctx.lineWidth = 2.6;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(cxm - 36 + i * 16, sy - 16, 8, Math.PI, 0); ctx.stroke(); }
      D.line(ctx, midX + 30, sy - 16, midX + 42, sy - 16, { color: D.withAlpha(ACC2, 0.9), lw: 2.6 });
      D.line(ctx, midX + 42, sy - 16, midX + 42, sy - 4, { color: D.withAlpha(ACC2, 0.9), lw: 2.6 });
      D.line(ctx, midX + 28, sy - 4, midX + 56, sy - 4, { color: D.withAlpha(ACC2, 0.9), lw: 3 });
      D.line(ctx, midX + 28, sy + 4, midX + 56, sy + 4, { color: D.withAlpha(ACC2, 0.9), lw: 3 });
      D.line(ctx, midX + 42, sy + 4, midX + 42, sy + 16, { color: D.withAlpha(ACC2, 0.9), lw: 2.6 });
      D.text(ctx, 'L', cxm - 12, sy - 34, { size: 11, family: 'mono', weight: 600, color: ACC2, align: 'center' });
      D.text(ctx, 'C', midX + 68, sy + 2, { size: 11, family: 'mono', weight: 600, color: ACC2 });
      D.text(ctx, 'LC alçak geçiren', midX, sy + 58, { size: 10, family: 'mono', color: 'rgba(210,225,244,0.5)', align: 'center' });
    } else {
      // Pi: C1 - L - C2
      D.line(ctx, midX - 44, sy - 16, midX - 44, sy - 8, { color: D.withAlpha(ACC2, 0.9), lw: 2.4 });
      D.line(ctx, midX - 58, sy - 8, midX - 30, sy - 8, { color: D.withAlpha(ACC2, 0.9), lw: 3 });
      D.line(ctx, midX - 58, sy, midX - 30, sy, { color: D.withAlpha(ACC2, 0.9), lw: 3 });
      D.line(ctx, midX - 44, sy, midX - 44, sy + 16, { color: D.withAlpha(ACC2, 0.9), lw: 2.4 });
      ctx.strokeStyle = D.withAlpha(ACC2, 0.9); ctx.lineWidth = 2.4;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(midX - 14 + i * 14, sy - 16, 7, Math.PI, 0); ctx.stroke(); }
      D.line(ctx, midX + 28, sy - 16, midX + 44, sy - 16, { color: D.withAlpha(ACC2, 0.9), lw: 2.4 });
      D.line(ctx, midX + 44, sy - 16, midX + 44, sy - 8, { color: D.withAlpha(ACC2, 0.9), lw: 2.4 });
      D.line(ctx, midX + 30, sy - 8, midX + 58, sy - 8, { color: D.withAlpha(ACC2, 0.9), lw: 3 });
      D.line(ctx, midX + 30, sy, midX + 58, sy, { color: D.withAlpha(ACC2, 0.9), lw: 3 });
      D.line(ctx, midX + 44, sy, midX + 44, sy + 16, { color: D.withAlpha(ACC2, 0.9), lw: 2.4 });
      D.text(ctx, 'C1', midX - 66, sy - 8, { size: 11, family: 'mono', weight: 600, color: ACC2 });
      D.text(ctx, 'C2', midX + 62, sy - 8, { size: 11, family: 'mono', weight: 600, color: ACC2 });
      D.text(ctx, 'Pi filtre', midX, sy + 58, { size: 10, family: 'mono', color: 'rgba(210,225,244,0.5)', align: 'center' });
    }

    // Akan gürültü paketçikleri: filtre öncesi yoğun, sonrası seyrek
    const atten = Math.min(0.98, 1 - 1 / Math.pow(10, il / 20));
    for (let k = 0; k < 12; k++) {
      const s = D.mod(k / 12 + t * 0.22, 1);
      const x = fx0 - 34 + s * (fx1 - fx0 + 64);
      const after = x > midX;
      if (after) {
        // filtre sonrası: yalnızca bastırılamayan kısım görünür hale gelir (deterministik seçim)
        if (k % 12 >= Math.max(1, Math.round((1 - atten) * 12))) continue;
      }
      D.glowDot(ctx, x, sy + (k % 2 ? 16 : -16), 3, after ? GREEN : ACC, 10, after ? 0.5 : 0.85);
    }

    // Alt bilgi: hedef frekans ve mod
    D.panel(ctx, L.x + 22, L.y + 268, L.w - 44, 92, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, 'HEDEF FREKANS', L.x + 38, L.y + 292, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.5)', ls: 1.2 });
    D.text(ctx, fmtFreq(f), L.x + 38, L.y + 322, { size: 26, family: 'display', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `${state.mode === 'cm' ? 'Ortak mod' : 'Diferansiyel mod'} gürültü`, L.x + 38, L.y + 344, { size: 11.5, family: 'mono', color: state.mode === 'cm' ? ACC : ACC2 });
    D.tag(ctx, L.x + L.w - 38, L.y + 300, res.compat ? 'MOD UYUMLU' : 'MOD UYUMSUZ', {
      color: res.compat ? GREEN : AMBER, bg: D.withAlpha(res.compat ? GREEN : AMBER, 0.1), border: D.withAlpha(res.compat ? GREEN : AMBER, 0.35), size: 10.5, align: 'right', ls: 0.8,
    });
    D.paragraph(ctx, res.note, L.x + 24, L.y + 390, L.w - 48, { size: 12.6, weight: 500, color: 'rgba(214,228,246,0.7)', lh: 1.52, maxLines: 3 });
    D.paragraph(ctx, 'Ekleme kaybı, 1 mV giriş gürültüsünün yükte kaç kat azaldığını desibel cinsinden gösterir: 20 dB = 10 kat, 40 dB = 100 kat.', L.x + 24, L.y + 444, L.w - 48, { size: 11.4, weight: 500, color: 'rgba(206,222,244,0.5)', lh: 1.45, maxLines: 2 });

    // ================= SAĞ: EKLEME KAYBI EĞRİSİ =================
    const R = { x: 600, y: 18, w: 656, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'EKLEME KAYBI — 100 kHz … 1 GHz', R.x + 22, R.y + 27, { size: 11, family: 'mono', weight: 600, color: ACC2, ls: 1.4 });
    const px0 = R.x + 62, px1 = R.x + R.w - 30, py0 = R.y + 56, py1 = R.y + 372;
    const pw = px1 - px0, ph = py1 - py0;
    const fMin = 1e5, fMax = 1e9, ilMax = 80;
    const mapX = (ff) => px0 + (Math.log10(ff / fMin) / Math.log10(fMax / fMin)) * pw;
    const mapY = (db) => py1 - (Math.min(ilMax, Math.max(0, db)) / ilMax) * ph;
    // Izgara
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (const ff of [1e5, 1e6, 1e7, 1e8, 1e9]) { ctx.beginPath(); ctx.moveTo(mapX(ff), py0); ctx.lineTo(mapX(ff), py1); ctx.stroke(); }
    for (let db = 0; db <= ilMax; db += 20) { ctx.beginPath(); ctx.moveTo(px0, mapY(db)); ctx.lineTo(px1, mapY(db)); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, px0, py0 - 6, px0, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.line(ctx, px0, py1, px1 + 8, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    [[1e5, '0,1 MHz'], [1e6, '1 MHz'], [1e7, '10 MHz'], [1e8, '100 MHz'], [1e9, '1 GHz']].forEach(([ff, l]) => {
      D.text(ctx, l, mapX(ff), py1 + 20, { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
    });
    [0, 20, 40, 60, 80].forEach((db) => D.text(ctx, `${db}`, px0 - 10, mapY(db), { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right', baseline: 'middle' }));
    D.text(ctx, 'dB', px0 - 12, py0 - 10, { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    // 20 dB hedef çizgisi
    D.line(ctx, px0, mapY(20), px1, mapY(20), { color: D.withAlpha(GREEN, 0.45), lw: 1.3, dash: [5, 6] });
    D.text(ctx, 'hedef 20 dB', px1, mapY(20) - 8, { size: 10.3, family: 'mono', color: D.withAlpha(GREEN, 0.8), align: 'right' });

    // Eğri
    const N = 160;
    ctx.save(); ctx.beginPath(); ctx.moveTo(mapX(fMin), py1);
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const ff = fMin * Math.pow(fMax / fMin, i / N);
      const v = evalFilter(state, ff).il;
      pts.push([mapX(ff), mapY(v), v, ff]);
      ctx.lineTo(mapX(ff), mapY(v));
    }
    ctx.lineTo(mapX(fMax), py1); ctx.closePath();
    const fg = ctx.createLinearGradient(0, py0, 0, py1);
    fg.addColorStop(0, D.withAlpha(ACC2, 0.24)); fg.addColorStop(1, D.withAlpha(ACC2, 0.02));
    ctx.fillStyle = fg; ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.strokeStyle = ACC2; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = ACC2; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();

    // Çalışma noktası
    const mx = mapX(f), my = mapY(il);
    D.line(ctx, mx, py1, mx, my, { color: 'rgba(255,255,255,0.28)', lw: 1.2, dash: [4, 5] });
    D.line(ctx, px0, my, mx, my, { color: 'rgba(255,255,255,0.28)', lw: 1.2, dash: [4, 5] });
    const pulse = 1 + 0.18 * Math.sin(t * 3.2);
    D.glowDot(ctx, mx, my, 6.4 * pulse, '#fff', 22, 1);
    const tipW = 158, tipLeft = mx > px1 - tipW - 12;
    const tipX = tipLeft ? mx - tipW - 10 : mx + 10, tipY = D.clamp(my - 42, py0 + 6, py1 - 38);
    D.panel(ctx, tipX, tipY, tipW, 30, { fill: 'rgba(8,13,24,0.94)', stroke: 'rgba(255,255,255,0.16)', r: 8 });
    D.text(ctx, `${fmtFreq(f)} → ${fmtIL(il)}`, tipX + tipW / 2, tipY + 15.5, { size: 10.6, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center', baseline: 'middle' });

    // Alt özet
    D.line(ctx, R.x + 22, R.y + 404, R.x + R.w - 22, R.y + 404, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'Ekleme kaybı', R.x + 24, R.y + 432, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.6)' });
    D.text(ctx, fmtIL(il), R.x + 24, R.y + 464, { size: 30, family: 'display', weight: 600, color: il >= 20 ? GREEN : AMBER, ls: -0.6 });
    D.text(ctx, `1 mV → ${remUv >= 1 ? `${fmtNum(remUv, 1)} µV` : `${fmtNum(remUv * 1000, 0)} nV`}`, R.x + R.w - 24, R.y + 440, { size: 13, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right' });
    D.text(ctx, { bead: 'ferrit boncuk', cmchoke: 'ortak mod şok bobini', lc: 'LC alçak geçiren', pi: 'Pi alçak geçiren' }[state.ftype], R.x + R.w - 24, R.y + 464, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
