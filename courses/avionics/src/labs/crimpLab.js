// Lab 03 — Krimp Laboratuvarı: Kusur Dedektifi + Çekme Testi
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH } from './common.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const A = '#f6b64e', B = '#5ad7e8';

const SPECIMENS = [
  { name: 'Numune A', verdict: 'KABUL', title: 'Doğru krimp · 4 simetrik oyuk', note: 'Teller sıkı paketlenmiş, oyuklar simetrik, çan ağzı hafif, yalıtım yuvanın hemen gerisinde. Hiçbir tel dışarıda değil.', indents: 4, good: true },
  { name: 'Numune B', verdict: 'RET', title: 'Tel dışarıda (fray)', note: 'İki tel krimp yuvasının dışında kalmış. İletken kesiti eksilmiş; kısa devre ve kopma riski var.', indents: 4, defect: 'fray' },
  { name: 'Numune C', verdict: 'RET', title: 'Aşırı krimp', note: 'Kontak cidarı aşırı ezilmiş; bakır teller incelmiş/çentiklenmiş. Kopma dayanımı düşer.', indents: 4, defect: 'over' },
  { name: 'Numune D', verdict: 'RET', title: 'Yetersiz krimp', note: 'Tel demeti gevşek, teller arasında boşluklar var. Yüksek direnç, ısınma ve zamanla açılma görülür.', indents: 4, defect: 'under' },
  { name: 'Numune E', verdict: 'RET', title: 'Yalıtım yuvaya girmiş', note: 'Yalıtım krimp yuvasının içine sokulmuş; iletkenin yeterli kısmı krimplenmemiş.', indents: 4, defect: 'insulation' },
  { name: 'Numune F', verdict: 'KABUL', title: 'Doğru krimp · 8 simetrik oyuk', note: 'Sekiz oyuk simetrik, teller sıkı paketlenmiş, yalıtım boşluğu ve çan ağzı doğru. 8 oyuklu alet (ör. M22520/1-01) ile uyumlu.', indents: 8, good: true },
];

function drawCrimpInspect(ctx, idx, clock, answered, dec) {
  const sp = SPECIMENS[idx];
  D.text(ctx, `KUSUR DEDEKTİFİ · ${sp.name.toUpperCase()}`, 44, 46, { size: 13, family: 'mono', weight: 700, color: B, ls: 1.2 });
  D.text(ctx, 'Büyütme altında incele: kabul mü, ret mi?', 1236, 46, { size: 12, color: 'rgba(206,224,246,0.6)', align: 'right' });
  // SOL: kesit
  D.roundRect(ctx, 40, 72, 656, 408, 18); ctx.fillStyle = 'rgba(8,14,26,0.72)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.4; ctx.stroke();
  const cx = 330, cy = 250, R1 = 142, R2 = 108, Rc = 94;
  const over = sp.defect === 'over', under = sp.defect === 'under', ins = sp.defect === 'insulation';
  // barrel outer
  const bg = ctx.createRadialGradient(cx - 44, cy - 48, 8, cx, cy, R1 + 8);
  bg.addColorStop(0, '#f4d58d'); bg.addColorStop(0.5, '#c99b42'); bg.addColorStop(1, '#7a5a1e');
  if (over) { ctx.save(); ctx.translate(cx, cy); ctx.scale(0.9, 1.04); ctx.translate(-cx, -cy); }
  D.circle(ctx, cx, cy, R1, { fill: bg, stroke: '#ffe7ad', lw: 2.4 });
  D.circle(ctx, cx, cy, R2, { fill: '#0c1320', stroke: 'rgba(255,231,173,0.4)', lw: 1.4 });
  // copper bundle
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, Rc, 0, D.TAU); ctx.clip();
  D.circle(ctx, cx, cy, Rc, { fill: '#2a1b0e' });
  // strand pattern
  const strands = [[0, 0, 15]];
  const innerR = under ? 44 : 28;
  const outerR = under ? 74 : 66;
  for (let ring = 0; ring < 2; ring++) {
    const n = ring === 0 ? 6 : 12, rr = ring === 0 ? innerR : outerR, pr = ring === 0 ? 12 : 10;
    for (let i = 0; i < n; i++) { const ang = (i / n) * D.TAU + ring * 0.25; strands.push([Math.cos(ang) * rr, Math.sin(ang) * rr, pr]); }
  }
  strands.forEach(([dx, dy, r], i) => {
    const x = cx + dx + (under ? Math.sin(i * 2.4) * 3 : 0), y = cy + dy + (under ? Math.cos(i * 1.7) * 3 : 0);
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
    g.addColorStop(0, '#fff0d4'); g.addColorStop(0.55, '#e8ac6b'); g.addColorStop(1, '#965a28');
    D.circle(ctx, x, y, over ? r * 0.86 : r, { fill: g, stroke: 'rgba(255,225,182,0.7)', lw: 1.1 });
    if (over && i % 3 === 0) D.line(ctx, x - r * 0.5, y, x + r * 0.5, y + 2, { color: 'rgba(251,113,133,0.8)', lw: 1.8 });
  });
  // yalıtım yuvaya girmiş
  if (ins) {
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, Rc, 0, D.TAU); ctx.clip();
    D.roundRect(ctx, cx - Rc, cy - 58, 62, 116, 14); ctx.fillStyle = '#1e3a5f'; ctx.fill(); ctx.strokeStyle = '#5ad7e8'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  if (over) ctx.restore();
  // indents
  const n = sp.indents;
  for (let k = 0; k < n; k++) {
    const ang = (k / n) * D.TAU;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
    const depth = over ? 27 : under ? 8 : 16;
    const wid = over ? 30 : under ? 24 : 26;
    D.roundRect(ctx, R2 - 6, -wid / 2, depth, wid, 8); ctx.fillStyle = 'rgba(13,20,33,0.94)'; ctx.fill(); ctx.strokeStyle = over ? '#fb7185' : under ? '#fbbf24' : A; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.restore();
  }
  // dışarıda tel (fray)
  if (sp.defect === 'fray') {
    [[R1 + 22, -42], [R1 + 38, -18], [R1 + 14, 44]].forEach(([dx, dy], i) => {
      D.circle(ctx, cx + dx, cy + dy, 11, { fill: i === 1 ? '#e8ac6b' : '#b87436', stroke: '#ffe2bb', lw: 1.6 });
      D.line(ctx, cx + R2 + 12 + i * 8, cy + dy - 8, cx + dx - 6, cy + dy, { color: '#e0a15e', lw: 4 });
    });
    D.tag(ctx, cx + 170, cy - 86, 'TEL DIŞARIDA', { color: '#fff1f2', bg: 'rgba(251,113,133,0.55)', border: 'rgba(251,113,133,0.8)', size: 9.5, align: 'center' });
  }
  if (under) D.tag(ctx, cx, cy + R1 + 24, 'BOŞLUKLAR / GEVŞEK DEMET', { color: '#fef3c7', bg: 'rgba(251,191,36,0.3)', border: 'rgba(251,191,36,0.65)', size: 9.5, align: 'center' });
  if (over) D.tag(ctx, cx, cy + R1 + 28, 'AŞIRI EZİLME · ÇATLAK', { color: '#fff1f2', bg: 'rgba(251,113,133,0.5)', border: 'rgba(251,113,133,0.8)', size: 9.5, align: 'center' });
  if (ins) D.tag(ctx, cx - 68, cy - 86, 'YALITIM YUVADA', { color: '#e0f7ff', bg: 'rgba(56,189,248,0.4)', border: 'rgba(56,189,248,0.8)', size: 9.5, align: 'center' });
  D.text(ctx, 'kontak gövdesi', 56, 92, { size: 9.6, family: 'mono', color: 'rgba(206,224,246,0.55)' });
  // boyuna görünüm (mini)
  const y = 448;
  D.text(ctx, 'BOYUNA GÖRÜNÜM', 56, 420, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.55)', ls: 0.6 });
  K.cableSeg(ctx, 112, y, 306, y, { color: '#1e2c44', core: '#e0a15e', w: 26, strands: 7 });
  K.cableSeg(ctx, 306, y, 350, y, { color: '#1e2c44', core: '#e0a15e', w: 18, strands: 7, insulation: false });
  K.contact(ctx, 350, y, { len: 150, h: 28, color: '#dfb866' });
  if (ins) { D.roundRect(ctx, 346, y - 12, 26, 24, 5); ctx.fillStyle = '#1e3a5f'; ctx.fill(); ctx.strokeStyle = B; ctx.lineWidth = 1.4; ctx.stroke(); D.text(ctx, 'yalıtım içeride', 430, y - 24, { size: 9.4, family: 'mono', weight: 600, color: '#7dd3fc' }); }
  else D.text(ctx, 'yalıtım boşluğu + bellmouth', 470, y + 38, { size: 9.4, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });

  // SAĞ: inceleme kriterleri + sonuç
  D.roundRect(ctx, 716, 72, 524, 408, 18); ctx.fillStyle = 'rgba(8,14,26,0.78)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, 'İNCELEME KRİTERLERİ', 742, 106, { size: 11, family: 'mono', weight: 700, color: A, ls: 1 });
  const checks = [
    ['Kontak gövdesi', 'Simetrik oyuklar · çatlak veya aşırı ezilme yok'],
    ['İletken demet', 'Sıkı paketlenmiş · tel dışarıda değil, kesilmemiş'],
    ['Yalıtım', 'Krimp yuvasının hemen gerisinde · içeri girmemiş'],
    ['Bellmouth', 'Yuvanın girişinde hafif çan ağzı'],
    ['Kontak yuvası', 'Tam oturmuş · tırnak kilitlemiş'],
  ];
  checks.forEach(([ti, tx], i) => {
    D.text(ctx, ti, 742, 140 + i * 34, { size: 11.6, weight: 650, color: '#eef5ff' });
    D.text(ctx, tx, 742, 156 + i * 34, { size: 10.1, color: 'rgba(206,224,246,0.58)' });
  });
  D.line(ctx, 742, 322, 1214, 322, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  if (answered) {
    const ok = sp.verdict === 'KABUL';
    D.tag(ctx, 742, 352, ok ? '✓ KABUL EDİLEBİLİR' : '✕ RET', { color: ok ? '#07130d' : '#fff1f2', bg: ok ? '#6ee7a8' : '#fb7185', size: 11.5, weight: 700 });
    D.tag(ctx, 980, 352, dec === sp.verdict ? 'KARARIN DOĞRU' : `KARARIN YANLIŞ · doğru: ${sp.verdict}`, { color: dec === sp.verdict ? '#a7f3d0' : '#fecdd3', bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.16)', size: 10 });
    D.text(ctx, sp.title, 742, 390, { size: 17, family: 'display', weight: 600, color: '#f6f9fe' });
    D.paragraph(ctx, sp.note, 742, 416, 472, { size: 12.3, color: 'rgba(220,233,249,0.84)', lh: 1.5, maxLines: 3 });
  } else {
    D.text(ctx, 'Kararınızı bekliyor…', 742, 356, { size: 15, family: 'display', weight: 600, color: 'rgba(226,238,252,0.55)' });
    D.paragraph(ctx, 'Önce kesite ve boyuna görünüme dikkatle bakın; ardından KABUL veya RET seçin.', 742, 382, 468, { size: 12, color: 'rgba(206,224,246,0.5)', lh: 1.5, maxLines: 2 });
  }
}

function drawPullTest(ctx, state) {
  D.text(ctx, 'ÇEKME TESTİ · NASA-STD-8739.4 TABLO 12-1', 44, 46, { size: 13, family: 'mono', weight: 700, color: B, ls: 1.2 });
  D.text(ctx, 'Yıkıcı test: üretim örnekleri üzerinde uygulanır', 1236, 46, { size: 12, color: 'rgba(206,224,246,0.6)', align: 'right' });
  const AWGMIN = { 22: 57, 20: 92, 18: 142, 16: 183, 14: 290, 12: 459 };
  const minF = AWGMIN[state.awg], f = state.force;
  const pass = f >= minF;
  // SOL: düzenek
  D.roundRect(ctx, 40, 72, 548, 408, 18); ctx.fillStyle = 'rgba(8,14,26,0.72)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.roundRect(ctx, 190, 106, 200, 42, 12); ctx.fillStyle = '#243248'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'SABİT TUTUCU', 290, 132, { size: 10.5, family: 'mono', weight: 700, color: '#dbe8fa', align: 'center' });
  D.line(ctx, 290, 148, 290, 176, { color: '#8ea3c2', lw: 4 });
  ctx.save(); ctx.translate(290, 210); ctx.rotate(Math.PI / 2); K.contact(ctx, -56, 0, { len: 112, h: 24, color: '#dfb866' }); ctx.restore();
  K.wire(ctx, [[290, 264], [290, 342 + Math.min(26, f / 20)]], { color: '#e0a15e', w: 7 });
  const gripY = 342 + Math.min(26, f / 20);
  D.roundRect(ctx, 190, gripY, 200, 42, 12); ctx.fillStyle = '#243248'; ctx.fill(); ctx.strokeStyle = D.withAlpha(A, 0.6); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'HAREKETLİ TUTUCU', 290, gripY + 26, { size: 10.5, family: 'mono', weight: 700, color: '#fff3dc', align: 'center' });
  D.arrow(ctx, 290, gripY + 52, 290, gripY + 84, { color: A, lw: 4, head: 11 });
  D.text(ctx, `F = ${f} N`, 314, gripY + 76, { size: 13, family: 'mono', weight: 700, color: A });
  // gösterge paneli
  D.roundRect(ctx, 404, 104, 164, 150, 16); ctx.fillStyle = 'rgba(3,8,15,0.92)'; ctx.fill(); ctx.strokeStyle = D.withAlpha(B, 0.35); ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, 'UYGULANAN', 422, 130, { size: 9.2, family: 'mono', weight: 600, color: B, ls: 0.8 });
  D.text(ctx, `${f} N`, 486, 176, { size: 30, family: 'display', weight: 600, color: pass ? '#a7f3d0' : '#f8fbff', align: 'center' });
  D.text(ctx, `${state.awg} AWG · min ${minF} N`, 486, 204, { size: 10.2, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  D.tag(ctx, 486, 232, pass ? 'SINIR AŞILDI ✓' : 'SINIRIN ALTINDA', { color: pass ? '#07130d' : '#fff3dc', bg: pass ? '#6ee7a8' : 'rgba(255,255,255,0.08)', border: pass ? null : 'rgba(255,255,255,0.18)', size: 9.6, align: 'center', weight: 700 });
  D.text(ctx, 'Kopma iletkenden veya krimp dışından olmalı; kontaktan sıyrılma (pull-out) kabul edilmez.', 72, 438, { size: 11, color: 'rgba(212,227,247,0.65)', maxWidth: 490 });
  D.text(ctx, 'Başlık hızı: 25,4 ± 6,3 mm/dak', 72, 460, { size: 10.2, family: 'mono', color: 'rgba(206,224,246,0.45)' });

  // SAĞ: bar grafiği + büyük bar
  D.roundRect(ctx, 608, 72, 632, 408, 18); ctx.fillStyle = 'rgba(8,14,26,0.78)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, 'AWG’YE GÖRE MİNİMUM ÇEKME KUVVETİ', 634, 106, { size: 11, family: 'mono', weight: 700, color: A, ls: 1 });
  const data = [['22 AWG', 57], ['20 AWG', 92], ['18 AWG', 142], ['16 AWG', 183], ['14 AWG', 290], ['12 AWG', 459]];
  const bx = 740, bwMax = 380, ry = 134, rh = 28, gap = 10;
  data.forEach(([lab, val], i) => {
    const y = ry + i * (rh + gap), active = state.awg === Number(lab.split(' ')[0]), c = active ? A : (i >= 4 ? '#fb923c' : i >= 2 ? '#facc15' : B);
    D.text(ctx, lab, 634, y + 20, { size: 12, family: 'mono', weight: 700, color: active ? A : 'rgba(222,234,249,0.72)' });
    D.roundRect(ctx, bx, y + 2, bwMax, rh - 4, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, bx, y + 2, bwMax * (val / 500), rh - 4, 8); ctx.fillStyle = D.withAlpha(c, active ? 0.92 : 0.36); ctx.fill();
    D.text(ctx, `${val} N`, bx + bwMax * (val / 500) - 10, y + 20, { size: 12, family: 'mono', weight: 700, color: active ? '#07101b' : '#f0f6ff', align: 'right' });
  });
  D.text(ctx, 'Tabloda olmayan eşleşmelerde minimum, iletkenin kopma dayanımının en az %60’ıdır.', 634, 386, { size: 10.5, color: 'rgba(208,224,246,0.62)' });
  // büyük bar
  D.text(ctx, `UYGULANAN KUVVET  /  MİNİMUM (${minF} N)`, 634, 420, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.58)', ls: 0.6 });
  D.roundRect(ctx, 634, 432, 560, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  D.roundRect(ctx, 634, 432, 560 * clamp(f / 500, 0, 1), 16, 8); ctx.fillStyle = pass ? '#6ee7a8' : A; ctx.fill();
  const tx = 634 + 560 * (minF / 500);
  D.line(ctx, tx, 426, tx, 454, { color: '#fb7185', lw: 2.2 });
  D.text(ctx, `min ${minF} N`, tx + 6, 458, { size: 9.4, family: 'mono', weight: 700, color: '#fda4af' });
}

export function render(root, meta) {
  root.innerHTML = `${labHeader(meta)}<div id="crimp-body"></div>`;
  const state = { mode: 'inspect', specimen: 0, answers: {}, awg: 20, force: 60 };
  let raf = 0, alive = true, clock = 0, paint = null, ctx = null, canvas = null;
  const body = root.querySelector('#crimp-body');

  function loop() {
    if (!alive) return;
    clock += 0.016;
    if (paint) paint(clock);
    raf = requestAnimationFrame(loop);
  }

  function build() {
    cancelAnimationFrame(raf);
    if (state.mode === 'inspect') {
      const sp = SPECIMENS[state.specimen];
      body.innerHTML = `
        <div class="lab-controls" style="margin-top:12px">
          ${ctlSeg('seg-mode', 'Mod', [{ v: 'inspect', l: 'Kusur Dedektifi' }, { v: 'pull', l: 'Çekme Testi' }], 'inspect')}
          ${ctlSeg('seg-spec', 'Numune', SPECIMENS.map((s, i) => ({ v: i, l: `${String.fromCharCode(65 + i)}` })), state.specimen, { wide: true })}
        </div>
        <div class="lab-stage"><canvas id="lab-canvas" aria-label="Krimp kesiti inceleme"></canvas></div>
        <div class="diag-actions">
          <button type="button" class="diag-btn accept" data-dec="KABUL" ${state.answers[state.specimen] ? 'disabled' : ''}>✓ KABUL</button>
          <button type="button" class="diag-btn reject" data-dec="RET" ${state.answers[state.specimen] ? 'disabled' : ''}>✕ RET</button>
          <span class="diag-progress">${Object.keys(state.answers).length} / ${SPECIMENS.length} numune değerlendirildi</span>
          ${state.answers[state.specimen] ? `<button type="button" class="btn ghost small" id="crimp-undo">Bu numuneyi sıfırla</button>` : ''}
        </div>
        ${labTip(meta)}`;
      ({ ctx, canvas } = setupCanvas(root));
      paint = (ck) => {
        ctx.setTransform(1.5, 0, 0, 1.5, 0, 0); ctx.clearRect(0, 0, LW, LH); labBg(ctx, A, B);
        drawCrimpInspect(ctx, state.specimen, ck, !!state.answers[state.specimen], state.answers[state.specimen]);
      };
      bindSeg(root, 'seg-mode', state, 'mode', () => { cancelAnimationFrame(raf); build(); });
      const wrap = root.querySelector('#seg-spec');
      wrap.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-v]'); if (!b) return;
        // bindSeg will also update state; rebuild the view so decision buttons/feedback refresh
        cancelAnimationFrame(raf);
        setTimeout(() => build(), 0);
      });
      root.querySelectorAll('.diag-btn').forEach((b) => b.addEventListener('click', () => {
        if (state.answers[state.specimen]) return;
        state.answers[state.specimen] = b.dataset.dec;
        cancelAnimationFrame(raf); build();
      }));
      const undo = root.querySelector('#crimp-undo');
      if (undo) undo.addEventListener('click', () => { delete state.answers[state.specimen]; cancelAnimationFrame(raf); build(); });
      raf = requestAnimationFrame(loop);
    } else {
      body.innerHTML = `
        <div class="lab-controls" style="margin-top:12px">
          ${ctlSeg('seg-mode', 'Mod', [{ v: 'inspect', l: 'Kusur Dedektifi' }, { v: 'pull', l: 'Çekme Testi' }], 'pull')}
          ${ctlSeg('seg-awg', 'AWG (iletken)', [22, 20, 18, 16, 14, 12].map((v) => ({ v, l: `${v} AWG` })), state.awg, { wide: true })}
          ${ctlSlider('r-force', 'Uygulanan çekme kuvveti F', 0, 500, 1, state.force, (v) => `${v} N`)}
        </div>
        <div class="lab-stage"><canvas id="lab-canvas" aria-label="Çekme testi düzeneği ve kuvvet grafiği"></canvas></div>
        <div class="lab-readouts">${readoutHtml([{ id: 'ro-min', l: 'Minimum çekme (NASA Tablo 12-1)' }, { id: 'ro-force', l: 'Uygulanan kuvvet' }, { id: 'ro-margin', l: 'Marj' }, { id: 'ro-res', l: 'SONUÇ', big: true }])}</div>
        ${labTip(meta)}`;
      ({ ctx, canvas } = setupCanvas(root));
      paint = () => {
        ctx.setTransform(1.5, 0, 0, 1.5, 0, 0); ctx.clearRect(0, 0, LW, LH); labBg(ctx, A, B);
        drawPullTest(ctx, state);
        const mins = { 22: 57, 20: 92, 18: 142, 16: 183, 14: 290, 12: 459 };
        const minF = mins[state.awg], pass = state.force >= minF;
        setRO(root, 'ro-min', `${minF} N`);
        setRO(root, 'ro-force', `${state.force} N`);
        setRO(root, 'ro-margin', `${state.force - minF >= 0 ? '+' : ''}${state.force - minF} N`);
        setRO(root, 'ro-res', pass ? 'SINIR AŞILDI ✓' : 'YETERSİZ ✕');
        const el = root.querySelector('[data-ro="ro-res"]'); if (el) el.style.color = pass ? '#6ee7a8' : '#fb7185';
      };
      bindSeg(root, 'seg-mode', state, 'mode', () => { cancelAnimationFrame(raf); build(); });
      bindSeg(root, 'seg-awg', state, 'awg', paint, Number);
      bindRange(root, 'r-force', state, 'force', (v) => `${v} N`, paint);
      paint();
      raf = requestAnimationFrame(loop);
    }
  }
  build();
  return { destroy() { alive = false; cancelAnimationFrame(raf); } };
}
