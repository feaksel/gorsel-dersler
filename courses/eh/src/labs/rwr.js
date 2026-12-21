// Lab 06 — RWR Tehdit Triyajı: tamamen kurgusal eğitim yayıcıları, PDW ve öncelik sıralaması
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

// Tamamen KURGUSAL eğitim kütüphanesi — gerçek bir sistem/tehdit parametresi değildir.
const LIBRARY = [
  { id: 'TRN-01', name: 'Eğitim A · Uzak arama', rf: 3.10, pw: 2.50, pri: 1100, scan: 'Dairesel', mode: 'search', aoa: 312, power: -58, phase: 0.4, period: 4.2 },
  { id: 'TRN-02', name: 'Eğitim B · Takip radarı', rf: 8.60, pw: 0.90, pri: 420, scan: 'Sektör', mode: 'track', aoa: 74, power: -44, phase: 1.7, period: 2.6 },
  { id: 'TRN-03', name: 'Eğitim C · Kilitlenme', rf: 9.90, pw: 0.50, pri: 180, scan: 'Sabit', mode: 'lock', aoa: 34, power: -34, phase: 0, period: 1 },
  { id: 'TRN-04', name: 'Eğitim D · Yüzey araması', rf: 5.40, pw: 1.80, pri: 780, scan: 'Dairesel', mode: 'search', aoa: 232, power: -52, phase: 2.9, period: 4.8 },
  { id: 'TRN-05', name: 'Eğitim E · Darbe Doppler', rf: 10.20, pw: 1.00, pri: 260, scan: 'Sektör', mode: 'track', aoa: 331, power: -41, phase: 0.9, period: 2.1 },
];
const MODE_TR = { search: 'Arama', track: 'Takip', lock: 'Kilitlenme' };
const MODE_BASE = { lock: 80, track: 50, search: 22 };
const MODE_WEIGHT = { lock: 1.0, track: 0.25, search: 0 };
const POLICIES = {
  lock: { name: 'Kilitlenme önce', wMode: 1.0, wProx: 0.18 },
  prox: { name: 'Yakınlık önce', wMode: 0.25, wProx: 1.0 },
  balanced: { name: 'Dengeli', wMode: 0.62, wProx: 0.62 },
};

function instPower(em, t) {
  let gain = 0;
  if (em.scan === 'Dairesel') {
    const c = Math.cos((Math.PI * 2 * (t / em.period + em.phase)) % (Math.PI * 2));
    gain = -16 + 16 * Math.pow(Math.max(0, c), 3);
  } else if (em.scan === 'Sektör') {
    const c = Math.cos((Math.PI * 2 * (t / em.period + em.phase)) % (Math.PI * 2));
    gain = -8 + 8 * Math.pow(Math.max(0, c), 1.6);
  } else {
    gain = 0.8 * Math.sin(t * 2.3 + em.phase);
  }
  const ripple = 1.1 * Math.sin(t * 7.1 + em.aoa * 0.1) + 0.6 * Math.sin(t * 13.3 + em.rf);
  return em.power + gain + ripple;
}

function priorityScore(em, powerDbm, policyKey) {
  const p = POLICIES[policyKey];
  const proxNorm = D.clamp((powerDbm + 70) / 40, 0, 1);
  const score = p.wMode * (MODE_BASE[em.mode] + (em.scan === 'Sabit' ? 12 : 0)) + p.wProx * proxNorm * 55;
  return D.clamp(score, 0, 100);
}
function priorityLabel(score) {
  if (score >= 82) return { l: 'KRİTİK', c: '#ff5d73' };
  if (score >= 58) return { l: 'YÜKSEK', c: '#ffb347' };
  if (score >= 34) return { l: 'ORTA', c: '#ffd166' };
  return { l: 'DÜŞÜK', c: '#6ee7a8' };
}
function actionFor(em, score) {
  if (em.mode === 'lock') return { short: 'Manevra / karşı önlem', long: 'Kilitlenme: kapsama dışına çıkma ve kavramsal karşı önlem değerlendirmesi' };
  if (em.mode === 'track' || score >= 58) return { short: 'Kaçınma planı hazırla', long: 'Takip: kaçınma rotası hazırla, ESM kaydını sürdür' };
  return { short: 'İzle ve kaydet', long: 'Arama: izlemeye devam et, pasif PDW kaydını arşivle' };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="RWR tehdit triyajı laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-thresh', 'Algılama eşiği', -70, -25, 1, -55, (v) => `${fmtNum(v, 0)} dBm`)}
      ${ctlSeg('seg-policy', 'Öncelik politikası', [{ v: 'lock', l: 'Kilitlenme önce' }, { v: 'prox', l: 'Yakınlık önce' }, { v: 'balanced', l: 'Dengeli' }], 'lock', { wide: true })}
      ${ctlToggle('t-lockonly', 'Yalnızca takip / kilitlenme', false, 'Arama yayıcılarını listeden gizle')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-count', l: 'Algılanan yayıcı' }, { id: 'ro-top', l: 'En yüksek öncelik', big: true },
        { id: 'ro-aoa', l: 'Yön (AOA)' }, { id: 'ro-score', l: 'Öncelik puanı' },
        { id: 'ro-action', l: 'İlk kavramsal aksiyon', big: true }, { id: 'ro-policy', l: 'Politika' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare, canvas } = setupCanvas(root);
  const state = { thresh: -55, policy: 'lock', lockOnly: false, selected: 'TRN-03', rows: [], hoverRow: -1 };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  bindRange(root, 'r-thresh', state, 'thresh', (v) => `${fmtNum(v, 0)} dBm`);
  bindSeg(root, 'seg-policy', state, 'policy');
  bindToggle(root, 't-lockonly', state, 'lockOnly');

  const toCanvas = (ev) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((ev.clientX - r.left) / r.width) * 1280, y: ((ev.clientY - r.top) / r.height) * 520 };
  };
  canvas.addEventListener('pointerdown', (ev) => {
    const q = toCanvas(ev);
    for (const row of state.rows) {
      if (q.x >= row.x && q.x <= row.x + row.w && q.y >= row.y && q.y <= row.y + row.h) {
        state.selected = row.id;
        return;
      }
    }
    // kadran üzerinde yayıcıya tıklama
    for (const s of state._scopeHit || []) {
      if (Math.hypot(q.x - s.x, q.y - s.y) < 18) { state.selected = s.id; return; }
    }
  });
  canvas.addEventListener('pointermove', (ev) => {
    const q = toCanvas(ev);
    const hit = state.rows.findIndex((r) => q.x >= r.x && q.x <= r.x + r.w && q.y >= r.y && q.y <= r.y + r.h);
    state.hoverRow = hit;
    const onScope = (state._scopeHit || []).some((s) => Math.hypot(q.x - s.x, q.y - s.y) < 18);
    canvas.style.cursor = (hit >= 0 || onScope) ? 'pointer' : 'default';
  });

  function draw(t) {
    prepare();
    labBg(ctx, '#ff5d73', '#ffb347');
    const accent = '#ff5d73', accent2 = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff', red = '#ff7a8a';
    const enriched = LIBRARY.map((em) => {
      const pwr = instPower(em, t);
      const detected = pwr >= state.thresh;
      const score = priorityScore(em, pwr, state.policy);
      const visible = detected && (!state.lockOnly || em.mode !== 'search');
      return { ...em, pwr, detected, visible, score, prio: priorityLabel(score), act: actionFor(em, score) };
    });
    const visibleList = enriched.filter((e) => e.visible).sort((a, b) => b.score - a.score || b.pwr - a.pwr);
    if (!visibleList.find((e) => e.id === state.selected)) state.selected = visibleList[0]?.id || null;
    const sel = enriched.find((e) => e.id === state.selected) || enriched[0];
    const top = visibleList[0] || null;
    ro('ro-count', `${visibleList.length} / ${LIBRARY.length}`);
    ro('ro-top', top ? `${top.id} · ${MODE_TR[top.mode]}` : '—');
    ro('ro-aoa', top ? `${fmtNum(top.aoa, 0)}°` : '—');
    ro('ro-score', top ? `${fmtNum(top.score, 0)} / 100` : '—');
    ro('ro-action', top ? top.act.short : '—');
    ro('ro-policy', POLICIES[state.policy].name);

    // ============ SOL: RWR KADRANI ============
    const Sx = 18, Sy = 14, Sw = 520, Sh = 492;
    D.panel(ctx, Sx, Sy, Sw, Sh, { fill: 'rgba(5,10,20,0.68)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'RWR GÖSTERGESİ · YÖN VE ÖNCELİK', Sx + 18, Sy + 24, { size: 10.6, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    const cx = Sx + Sw / 2, cy = Sy + 236, R = 168;
    // arka ışıma
    const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, R * 1.25);
    halo.addColorStop(0, D.withAlpha(accent, 0.13)); halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo; ctx.fillRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);
    D.circle(ctx, cx, cy, R, { fill: 'rgba(7,12,22,0.86)', stroke: D.withAlpha(accent2, 0.4), lw: 1.6 });
    [0.33, 0.66].forEach((k) => D.circle(ctx, cx, cy, R * k, { stroke: 'rgba(255,255,255,0.08)', lw: 1, dash: [3, 5] }));
    // açı işaretleri
    for (let a = 0; a < 360; a += 15) {
      const rad = (a * Math.PI) / 180;
      const r1 = R * 0.93, r2 = R * (a % 45 === 0 ? 1.0 : 0.965);
      D.line(ctx, cx + Math.sin(rad) * r1, cy - Math.cos(rad) * r1, cx + Math.sin(rad) * r2, cy - Math.cos(rad) * r2,
        { color: D.withAlpha(accent2, a % 45 === 0 ? 0.55 : 0.25), lw: a % 45 === 0 ? 1.5 : 1 });
    }
    ['000', '090', '180', '270'].forEach((lb, i) => {
      const a = (i * 90 * Math.PI) / 180;
      D.text(ctx, lb, cx + Math.sin(a) * (R + 18), cy - Math.cos(a) * (R + 18), { size: 10, family: 'mono', weight: 600, color: D.withAlpha(accent2, 0.72), align: 'center', baseline: 'middle' });
    });
    D.line(ctx, cx - R, cy, cx + R, cy, { color: 'rgba(255,255,255,0.07)', lw: 1 });
    D.line(ctx, cx, cy - R, cx, cy + R, { color: 'rgba(255,255,255,0.07)', lw: 1 });
    // tarama hüzmesi
    const swAng = D.mod(t * 0.55, 1) * Math.PI * 2;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, swAng - Math.PI / 2 - 0.42, swAng - Math.PI / 2); ctx.closePath();
    ctx.fillStyle = D.withAlpha(cyan, 0.055); ctx.fill();
    ctx.restore();
    // yayıcılar
    state._scopeHit = [];
    enriched.forEach((em) => {
      if (!em.detected) return;
      const rad = (em.aoa * Math.PI) / 180;
      const rr = R * (0.46 + 0.34 * D.clamp((em.pwr - (-70)) / 40, 0, 1));
      const ex = cx + Math.sin(rad) * rr, ey = cy - Math.cos(rad) * rr;
      const isSel = em.id === state.selected;
      const col = em.prio.c;
      const pulse = 0.55 + 0.45 * Math.abs(Math.sin(t * (2.6 + (em.aoa % 7) * 0.2) + em.aoa));
      // yön çizgisi
      D.line(ctx, cx + Math.sin(rad) * 24, cy - Math.cos(rad) * 24, cx + Math.sin(rad) * rr, cy - Math.cos(rad) * rr,
        { color: D.withAlpha(col, isSel ? 0.85 : 0.38), lw: isSel ? 2 : 1.3 });
      // yayıcı sembolü
      const rrSym = em.mode === 'lock' ? 10 : em.mode === 'track' ? 8 : 6.5;
      if (em.mode === 'lock') {
        D.polygon(ctx, [[ex, ey - rrSym], [ex + rrSym, ey], [ex, ey + rrSym], [ex - rrSym, ey]], { fill: D.withAlpha(col, 0.25), stroke: col, lw: 2 });
      } else if (em.mode === 'track') {
        D.polygon(ctx, [[ex, ey - rrSym], [ex + rrSym, ey + rrSym * 0.8], [ex - rrSym, ey + rrSym * 0.8]], { fill: D.withAlpha(col, 0.25), stroke: col, lw: 2 });
      } else {
        D.circle(ctx, ex, ey, rrSym, { fill: D.withAlpha(col, 0.24), stroke: col, lw: 1.8 });
      }
      D.glowDot(ctx, ex, ey, 2.2, col, 10, pulse * 0.9);
      if (isSel) D.circle(ctx, ex, ey, rrSym + 8 + 2 * Math.sin(t * 4), { stroke: D.withAlpha(col, 0.6), lw: 1.4, dash: [3, 3] });
      D.text(ctx, em.id.replace('TRN-', 'E'), ex, ey - rrSym - 10, { size: 8.8, family: 'mono', weight: 600, color: col, align: 'center' });
      if (state.lockOnly && em.mode === 'search') return;
      state._scopeHit.push({ id: em.id, x: ex, y: ey });
    });
    // merkez uçak simgesi
    D.circle(ctx, cx, cy, 15, { fill: 'rgba(9,15,27,0.95)', stroke: D.withAlpha(cyan, 0.55), lw: 1.4 });
    D.polygon(ctx, [[cx, cy - 11], [cx + 8, cy + 8], [cx, cy + 3], [cx - 8, cy + 8]], { fill: D.withAlpha(cyan, 0.3), stroke: cyan, lw: 1.6 });
    // darbe şeridi (canlı)
    const stripY = Sy + Sh - 56, stripX = Sx + 24, stripW = Sw - 48;
    D.text(ctx, 'DARBE AKIŞI (PDW)', stripX, stripY - 8, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.8 });
    D.line(ctx, stripX, stripY + 18, stripX + stripW, stripY + 18, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    enriched.forEach((em, idx) => {
      if (!em.detected) return;
      const n = 14, span = 120;
      for (let k = 0; k < n; k++) {
        const ph = D.mod((t * 1000) / em.pri + k / n, 1);
        const px = stripX + D.mod(ph + idx * 0.13, 1) * stripW;
        const ph2 = D.mod(px * 0.07 + t * 0.7, 1);
        const hh = 3 + 10 * (em.mode === 'lock' ? 1 : em.mode === 'track' ? 0.7 : 0.45) * (0.5 + 0.5 * Math.sin(t * 12 + k));
        D.line(ctx, px, stripY + 18, px, stripY + 18 - hh, { color: D.withAlpha(em.prio.c, 0.65), lw: 1.6 });
        void ph2;
      }
    });
    // kapsam uyarısı
    D.roundRect(ctx, Sx + 20, Sy + Sh - 30, Sw - 40, 22, 8); ctx.fillStyle = 'rgba(255,179,71,0.09)'; ctx.fill();
    ctx.strokeStyle = D.withAlpha(accent2, 0.28); ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, 'KURGUSAL EĞİTİM KÜTÜPHANESİ · GERÇEK TEHDİT VERİSİ DEĞİLDİR', Sx + Sw / 2, Sy + Sh - 15, { size: 8.4, family: 'mono', weight: 600, color: D.withAlpha(accent2, 0.85), align: 'center', ls: 0.4 });

    // ============ SAĞ ÜST: LİSTE ============
    const Lx = 556, Ly = 14, Lw = 706, Lh = 252;
    D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'TEHDİT LİSTESİ · ÖNCELİK SIRASI (satıra tıklayın)', Lx + 18, Ly + 24, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 0.95 });
    const cols = [
      { l: 'S', x: Lx + 18, w: 26 }, { l: 'YAYICI', x: Lx + 50, w: 152 }, { l: 'TÜR', x: Lx + 210, w: 88 },
      { l: 'AOA', x: Lx + 302, w: 52 }, { l: 'GÜÇ', x: Lx + 362, w: 68 }, { l: 'PUAN', x: Lx + 438, w: 52 }, { l: 'ÖNCELİK', x: Lx + 502, w: 84 },
    ];
    cols.forEach((c) => D.text(ctx, c.l, c.x, Ly + 50, { size: 8.4, family: 'mono', weight: 600, color: 'rgba(204,220,242,0.5)', ls: 0.6 }));
    D.line(ctx, Lx + 16, Ly + 58, Lx + Lw - 16, Ly + 58, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    state.rows = [];
    if (!visibleList.length) {
      D.text(ctx, 'Eşik üstünde algılanan yayıcı yok — algılama eşiğini düşürün.', Lx + Lw / 2, Ly + 132, { size: 12, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center' });
    } else {
      visibleList.forEach((em, i) => {
        const ry = Ly + 66 + i * 35;
        const isSel = em.id === state.selected;
        const isHover = state.hoverRow === i;
        D.roundRect(ctx, Lx + 12, ry, Lw - 24, 30, 8);
        ctx.fillStyle = isSel ? D.withAlpha(em.prio.c, 0.14) : isHover ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.02)'; ctx.fill();
        if (isSel) { ctx.strokeStyle = D.withAlpha(em.prio.c, 0.5); ctx.lineWidth = 1.2; ctx.stroke(); }
        D.text(ctx, `${i + 1}`, Lx + 24, ry + 19, { size: 10, family: 'mono', weight: 600, color: em.prio.c });
        D.text(ctx, `${em.id} · ${em.name.split('·')[1].trim()}`, Lx + 50, ry + 19, { size: 10.2, family: 'mono', weight: 500, color: '#eaf3ff' });
        D.text(ctx, MODE_TR[em.mode], Lx + 210, ry + 19, { size: 9.8, family: 'mono', color: em.mode === 'lock' ? red : em.mode === 'track' ? accent2 : 'rgba(214,228,247,0.7)' });
        D.text(ctx, `${fmtNum(em.aoa, 0)}°`, Lx + 302, ry + 19, { size: 9.8, family: 'mono', color: '#eaf3ff' });
        D.text(ctx, `${fmtNum(em.pwr, 0)} dBm`, Lx + 362, ry + 19, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.78)' });
        D.text(ctx, `${fmtNum(em.score, 0)}`, Lx + 438, ry + 19, { size: 10, family: 'mono', weight: 600, color: em.prio.c });
        D.tag(ctx, Lx + 502, ry + 15, em.prio.l, { color: '#0a0f18', bg: em.prio.c, size: 8.4, weight: 700, padX: 7, padY: 3.5 });
        state.rows.push({ id: em.id, x: Lx + 12, y: ry, w: Lw - 24, h: 30 });
      });
    }

    // ============ SAĞ ALT: PDW DETAY ============
    const Dx = 556, Dy = 278, Dw = 706, Dh = 228;
    D.panel(ctx, Dx, Dy, Dw, Dh, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'SEÇİLİ YAYICI · DARBE TANIMLAYICI KELİME (PDW)', Dx + 18, Dy + 24, { size: 10.2, family: 'mono', weight: 600, color: accent, ls: 0.95 });
    if (sel) {
      D.text(ctx, `${sel.id} · ${sel.name}`, Dx + 18, Dy + 50, { size: 15.5, family: 'display', weight: 600, color: '#f5f9fe' });
      D.tag(ctx, Dx + Dw - 18, Dy + 44, sel.prio.l, { color: '#0a0f18', bg: sel.prio.c, size: 9.6, weight: 700, align: 'right' });
      const fields = [
        ['RF', `${fmtNum(sel.rf, 2)} GHz`], ['PW', `${fmtNum(sel.pw, 2)} µs`], ['PRI', `${fmtNum(sel.pri, 0)} µs`],
        ['PRI → PRF', `${fmtNum(1e6 / sel.pri, 0)} Hz`], ['AOA', `${fmtNum(sel.aoa, 0)}°`], ['Güç', `${fmtNum(sel.pwr, 1)} dBm`],
        ['Tarama', sel.scan], ['Sınıf', MODE_TR[sel.mode]],
      ];
      fields.forEach(([k, v], i) => {
        const col = i % 4, row = Math.floor(i / 4);
        const fx = Dx + 18 + col * 96, fy = Dy + 82 + row * 38;
        D.text(ctx, k, fx, fy, { size: 8.4, family: 'mono', color: 'rgba(204,220,242,0.48)', ls: 0.5 });
        D.text(ctx, v, fx, fy + 16, { size: 10.8, family: 'mono', weight: 600, color: '#eef5fe' });
      });
      // ayırıcı
      D.line(ctx, Dx + 398, Dy + 70, Dx + 398, Dy + 158, { color: 'rgba(255,255,255,0.08)', lw: 1 });
      // öncelik puanı
      D.text(ctx, 'ÖNCELİK PUANI', Dx + 418, Dy + 82, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.6 });
      D.text(ctx, `${fmtNum(sel.score, 0)}`, Dx + 418, Dy + 122, { size: 32, family: 'display', weight: 600, color: sel.prio.c, ls: -0.8 });
      D.text(ctx, '/ 100', Dx + 484, Dy + 122, { size: 11, family: 'mono', color: 'rgba(214,228,247,0.55)' });
      // puan barı
      const scoreBarX = Dx + 418, scoreBarW = Dw - 438;
      D.roundRect(ctx, scoreBarX, Dy + 134, scoreBarW, 7, 3.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
      D.roundRect(ctx, scoreBarX, Dy + 134, Math.max(2, scoreBarW * sel.score / 100), 7, 3.5); ctx.fillStyle = sel.prio.c; ctx.fill();
      // aksiyon kutusu
      D.roundRect(ctx, Dx + 18, Dy + 170, Dw - 36, 42, 10);
      ctx.fillStyle = D.withAlpha(sel.prio.c, 0.10); ctx.fill();
      ctx.strokeStyle = D.withAlpha(sel.prio.c, 0.32); ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, `İlk kavramsal aksiyon: ${sel.act.long}`, Dx + 30, Dy + 195, { size: 10.4, family: 'mono', weight: 500, color: '#eef5fe', maxWidth: Dw - 60 });
      void green; void violet;
    } else {
      D.text(ctx, 'Seçilecek algılanan yayıcı yok.', Dx + 18, Dy + 68, { size: 12, family: 'mono', color: 'rgba(214,228,247,0.6)' });
    }
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
