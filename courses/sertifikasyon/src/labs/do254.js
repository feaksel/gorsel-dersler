// Lab 05 — DO-254 Akışı & Araç Nitelendirme: sınıflandırma, yaşam döngüsü adımları, araç kararı
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSeg, ctlToggle, readoutHtml, labTip, bindSeg, bindToggle, setRO,
} from './common.js';

const { clamp, lerp, withAlpha, TAU, mod } = D;
const ACC = '#d6c7a1', ACC2 = '#f6b64e', GOOD = '#6ee7a8', BAD = '#ff7a6b', BLUE = '#7fb8ff', VIO = '#b8a5ff';

const DALS = {
  A: { label: 'Level A', fail: 'Felaket', stages: 7, indep: true, depth: 'Tam DO-254 + bağımsız doğrulama + ileri kapsama/analiz', tql: 1, color: BAD },
  B: { label: 'Level B', fail: 'Tehlikeli', stages: 7, indep: true, depth: 'Tam DO-254 + bağımsız doğrulama + derin kapsama', tql: 2, color: ACC2 },
  C: { label: 'Level C', fail: 'Büyük', stages: 6, indep: false, depth: 'Tasarım + doğrulama hedefleri (azaltılmış kapsam)', tql: 3, color: BLUE },
  D: { label: 'Level D', fail: 'Küçük', stages: 5, indep: false, depth: 'Temel gereksinim ve doğrulama kanıtı', tql: 4, color: GOOD },
  E: { label: 'Level E', fail: 'Güvenlik etkisi yok', stages: 0, indep: false, depth: 'DO-254 hedefi yok (güvenlik etkisi beklenmez)', tql: 0, color: VIO },
};

const HW = {
  fpga: { l: 'FPGA', cls: 'complex', clsLabel: 'KARMAŞIK DONANIM', note: 'Özel mikro kodlanmış bileşen: tam tasarım güvencesi yaşam döngüsü.' },
  asic: { l: 'ASIC', cls: 'complex', clsLabel: 'KARMAŞIK DONANIM', note: 'Özel ASIC: sentez, yerleştirme, zamanlama ve üretim testi kanıtı.' },
  board: { l: 'Devre kartı', cls: 'complex', clsLabel: 'CBA · KARMAŞIK SÜREÇ', note: 'Devre kartı montajı: bileşen, arayüz ve kart seviyesi doğrulama.' },
  simple: { l: 'Basit mantık', cls: 'simple', clsLabel: 'BASİT DONANIM', note: 'Kapsamlı belirlenimci test ve analizle doğrulanabilir; gerekçe belgelenir.' },
};

const TOOLS = [
  { v: 'synth', l: 'Sentez / P&R', kind: 'design' },
  { v: 'sim', l: 'Simülasyon', kind: 'verify' },
  { v: 'timing', l: 'Zamanlama analizi', kind: 'verify' },
];

const STAGES = ['Planlama (PHAC)', 'Gereksinim', 'Kavramsal tasarım', 'Ayrıntılı tasarım', 'Gerçekleştirme', 'Üretime geçiş', 'Doğrulama'];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="DO-254 akışı ve araç nitelendirme diyagramı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('s-dal', 'Tasarım güvencesi seviyesi', Object.entries(DALS).map(([v, d]) => ({ v, l: d.label.replace('Level ', '') })), 'B')}
      ${ctlSeg('s-hw', 'Donanım kalemi', Object.entries(HW).map(([v, h]) => ({ v, l: h.l })), 'fpga')}
      ${ctlSeg('s-tool', 'Araç', TOOLS.map((t) => ({ v: t.v, l: t.l })), 'synth')}
      ${ctlToggle('t-ver', 'Çıktı bağımsız doğrulandı', false, 'Simülasyon, eşdeğerlik veya hedef test ile')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-dal', l: 'Seviye' }, { id: 'ro-cls', l: 'Kalem sınıfı' }, { id: 'ro-flow', l: 'Yaşam döngüsü adımı' },
        { id: 'ro-depth', l: 'Doğrulama derinliği' }, { id: 'ro-tool', l: 'Araç kararı' }, { id: 'ro-tql', l: 'TQL (kılavuz)' },
        { id: 'ro-ev', l: 'Kanıt paketi' }, { id: 'ro-indep', l: 'Bağımsız doğrulama' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { dal: 'B', hw: 'fpga', tool: 'synth', ver: false };
  bindSeg(root, 's-dal', state, 'dal');
  bindSeg(root, 's-hw', state, 'hw');
  bindSeg(root, 's-tool', state, 'tool');
  bindToggle(root, 't-ver', state, 'ver');

  function decision() {
    const d = DALS[state.dal], h = HW[state.hw], tool = TOOLS.find((x) => x.v === state.tool);
    const simple = h.cls === 'simple';
    let toolText, tqlText, toolOk, toolWarn = false;
    if (state.dal === 'E') {
      toolText = 'Kapsam dışı (Seviye E)'; tqlText = '—'; toolOk = true;
    } else if (state.ver) {
      toolText = tool.kind === 'design'
        ? 'Nitelendirme gerekmez — çıktı bağımsız doğrulandı'
        : 'Değerlendirme tamam — çıktı bağımsız doğrulandı';
      tqlText = 'Gerekmez'; toolOk = true;
    } else if (tool.kind === 'design') {
      const req = ['A', 'B', 'C'].includes(state.dal);
      toolText = req ? 'Araç nitelendirmesi gerekir (Seviye A/B/C)' : 'Nitelendirme gerekmez (Seviye D)';
      tqlText = req ? `TQL-${d.tql}` : 'Gerekmez'; toolOk = !req; toolWarn = req;
    } else {
      const req = ['A', 'B'].includes(state.dal);
      toolText = req ? 'Doğrulama aracı değerlendirmesi gerekir (A/B)' : 'Hafif değerlendirme yeterli (C/D)';
      tqlText = req ? 'TQL-5 (benzeri)' : 'Gerekmez'; toolOk = !req; toolWarn = req;
    }
    if (simple) {
      toolText = state.dal === 'E' ? 'Kapsam dışı' : state.ver ? 'Basit donanım: çıktı doğrulandı' : (tool.kind === 'design' ? 'Basit donanımda sentez çıktısı testle doğrulanmalı' : 'Doğrulama aracı değerlendirmesi');
      tqlText = state.dal === 'E' ? '—' : 'Duruma bağlı';
    }
    const stages = simple ? (state.dal === 'E' ? 0 : 4) : d.stages;
    const ev = simple ? 'PHAC + HVP + HCI + HAS (basit gerekçesi)' : 'PHAC · HVP · Top-level çizim · HCI · HAS';
    return { d, h, tool, simple, toolText, tqlText, toolOk, toolWarn, stages, ev };
  }

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const X = decision();
    const col = X.d.color;

    ro('ro-dal', `${X.d.label} · ${X.d.fail}`);
    ro('ro-cls', X.simple ? 'Basit donanım' : 'Karmaşık donanım');
    ro('ro-flow', X.stages === 0 ? 'Kapsam dışı' : `${X.stages} / 7 adım`);
    ro('ro-depth', X.d.depth);
    ro('ro-tool', X.toolText);
    ro('ro-tql', X.tqlText);
    ro('ro-ev', X.ev);
    ro('ro-indep', X.d.indep ? 'Gerekli (A/B)' : 'Gerekmez');

    // ---------- Sol panel ----------
    const P = { x: 26, y: 20, w: 748, h: 480 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'DONANIM KALEMİ VE YAŞAM DÖNGÜSÜ', P.x + 18, P.y + 28, { size: 11.3, family: 'mono', weight: 600, color: ACC2, ls: 1.25 });
    D.tag(ctx, P.x + P.w - 18, P.y + 26, X.h.clsLabel, {
      color: X.simple ? GOOD : ACC2, bg: X.simple ? 'rgba(110,231,168,0.11)' : 'rgba(246,182,78,0.11)',
      border: X.simple ? 'rgba(110,231,168,0.34)' : 'rgba(246,182,78,0.34)', size: 10.2, align: 'right', weight: 700, upper: true, ls: 0.6,
    });

    // Çip / FPGA görseli
    const chipX = 72, chipY = 70, chipW = 232, chipH = 196;
    ctx.save();
    D.glowOn(ctx, withAlpha(ACC2, 0.3), 22);
    D.roundRect(ctx, chipX, chipY, chipW, chipH, 16); ctx.fillStyle = 'rgba(9,16,28,0.96)'; ctx.fill();
    ctx.strokeStyle = withAlpha(ACC2, 0.6); ctx.lineWidth = 2; ctx.stroke();
    D.glowOff(ctx);
    // pinler
    for (let i = 0; i < 9; i++) {
      const px = chipX + 18 + i * 24;
      D.line(ctx, px, chipY - 9, px, chipY, { color: withAlpha(ACC2, 0.55), lw: 2 });
      D.line(ctx, px, chipY + chipH, px, chipY + chipH + 9, { color: withAlpha(ACC2, 0.55), lw: 2 });
    }
    for (let i = 0; i < 7; i++) {
      const py = chipY + 18 + i * 26;
      D.line(ctx, chipX - 9, py, chipX, py, { color: withAlpha(ACC2, 0.55), lw: 2 });
      D.line(ctx, chipX + chipW, py, chipX + chipW + 9, py, { color: withAlpha(ACC2, 0.55), lw: 2 });
    }
    // iç bloklar (karmaşıklık görseli)
    const blocks = X.simple
      ? [{ x: chipX + 46, y: chipY + 56, w: 140, h: 84, l: 'SEH · sabit mantık' }]
      : [
        { x: chipX + 24, y: chipY + 26, w: 88, h: 54, l: 'CPU I/F' }, { x: chipX + 124, y: chipY + 26, w: 84, h: 54, l: 'Filtre' },
        { x: chipX + 24, y: chipY + 92, w: 76, h: 58, l: 'FIFO' }, { x: chipX + 112, y: chipY + 92, w: 96, h: 58, l: 'State mach.' },
        { x: chipX + 24, y: chipY + 162, w: 184, h: 22, l: 'IO / zamanlama' },
      ];
    blocks.forEach((b, i) => {
      D.panel(ctx, b.x, b.y, b.w, b.h, { fill: withAlpha(BLUE, 0.09), stroke: withAlpha(BLUE, 0.32), r: 7 });
      D.text(ctx, b.l, b.x + b.w / 2, b.y + b.h / 2 + 3, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.88)', align: 'center' });
    });
    // akan sinyal noktaları
    if (!X.simple) {
      const path = (s) => [chipX + 24 + s * 184, chipY + 53 + Math.sin(s * Math.PI) * 39];
      D.packetsAlong(ctx, path, t, { count: 3, speed: 0.34, size: 3, color: ACC2 });
      const path2 = (s) => [chipX + 24 + s * 184, chipY + 173];
      D.packetsAlong(ctx, path2, t, { count: 2, speed: 0.42, offset: 0.4, size: 3, color: BLUE });
    } else {
      D.packetsAlong(ctx, (s) => [chipX + 46 + s * 140, chipY + 98], t, { count: 2, speed: 0.3, size: 3, color: GOOD });
    }

    // Sağ üst bilgi: kalem türü ve not
    const ix = 332;
    D.text(ctx, 'KALEM', ix, 84, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.55)', ls: 1 });
    D.text(ctx, X.h.l, ix, 116, { size: 30, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, X.simple ? 'Basit donanım (SEH)' : 'Karmaşık donanım (AEH)', ix, 138, { size: 11.8, family: 'mono', weight: 600, color: X.simple ? GOOD : ACC2 });
    D.paragraph(ctx, X.h.note, ix, 164, 400, { size: 11.8, color: 'rgba(220,232,248,0.72)', lh: 1.42, maxLines: 2 });

    // Seviye çubuğu (A-B-C-D-E)
    const lvY = 228;
    ['A', 'B', 'C', 'D', 'E'].forEach((k, i) => {
      const x = ix + i * 62;
      const on = k === state.dal;
      const c = DALS[k].color;
      D.panel(ctx, x, lvY, 52, 38, { fill: on ? withAlpha(c, 0.18) : 'rgba(255,255,255,0.03)', stroke: on ? withAlpha(c, 0.75) : 'rgba(255,255,255,0.1)', r: 9, lw: on ? 2 : 1.1 });
      D.text(ctx, k, x + 26, lvY + 26, { size: 19, family: 'display', weight: 600, color: on ? '#fff' : 'rgba(214,228,247,0.42)', align: 'center' });
    });

    // Yaşam döngüsü adımları
    const sy = 300;
    D.text(ctx, 'YAŞAM DÖNGÜSÜ ADIMLARI', 48, sy, { size: 10.2, family: 'mono', weight: 600, color: ACC2, ls: 1.1 });
    const activeStages = X.stages;
    const cols = 4, cw = 168, ch = 42, gx = 48, gy = sy + 16, gapX = 10, gapY = 12;
    STAGES.forEach((s, i) => {
      const cx = gx + (i % cols) * (cw + gapX);
      const cy = gy + Math.floor(i / cols) * (ch + gapY);
      const on = i < activeStages;
      D.panel(ctx, cx, cy, cw, ch, { fill: on ? withAlpha(col, 0.09) : 'rgba(255,255,255,0.025)', stroke: on ? withAlpha(col, 0.42) : 'rgba(255,255,255,0.08)', r: 9 });
      D.circle(ctx, cx + 17, cy + ch / 2, 8.5, { fill: on ? withAlpha(col, 0.9) : 'rgba(255,255,255,0.07)', stroke: withAlpha(on ? col : 'rgba(255,255,255,0.25)', 0.8) });
      D.text(ctx, String(i + 1), cx + 17, cy + ch / 2 + 3.5, { size: 9.8, family: 'mono', weight: 700, color: on ? '#08101a' : 'rgba(214,228,247,0.4)', align: 'center' });
      D.text(ctx, s, cx + 32, cy + ch / 2 + 4, { size: 11.2, family: 'body', weight: on ? 600 : 500, color: on ? '#f1f7fe' : 'rgba(214,228,247,0.44)' });
    });
    // son adım (8.) için bilgi etiketi: CM/PA/sert irtibatı her zaman
    const noteX = gx + 3 * (cw + gapX), noteY = gy + 1 * (ch + gapY);
    D.panel(ctx, noteX, noteY, cw, ch, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.08)', r: 9 });
    D.text(ctx, 'CM · PA · Sert. irtibatı', noteX + 12, noteY + 25, { size: 10.6, family: 'mono', color: 'rgba(214,228,247,0.6)' });
    D.text(ctx, X.simple ? 'Basit gerekçe: kapsamlı test + analiz' : 'Her seviyede destekleyici süreçler', 48, 462, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });

    // ---------- Sağ panel: araç kararı ----------
    const R = { x: 794, y: 20, w: 460, h: 480 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'ARAÇ DEĞERLENDİRME KARARI', R.x + 20, R.y + 28, { size: 11.3, family: 'mono', weight: 600, color: ACC2, ls: 1.15 });
    D.text(ctx, X.tool.l, R.x + 20, R.y + 64, { size: 25, family: 'display', weight: 600, color: '#f5f9fe' });
    D.tag(ctx, R.x + R.w - 20, R.y + 56, X.tool.kind === 'design' ? 'TASARIM ARACI' : 'DOĞRULAMA ARACI', {
      color: X.tool.kind === 'design' ? ACC2 : BLUE, bg: X.tool.kind === 'design' ? 'rgba(246,182,78,0.1)' : 'rgba(127,184,255,0.1)',
      border: X.tool.kind === 'design' ? 'rgba(246,182,78,0.3)' : 'rgba(127,184,255,0.3)', size: 9.4, align: 'right', weight: 700, upper: true, ls: 0.4,
    });

    // karar akışı: Çıktı bağımsız doğrulandı mı? → Evet/Hayır
    const fy = R.y + 88;
    const steps = [
      ['1. Çıktı bağımsız doğrulandı mı?', state.ver ? 'EVET' : 'HAYIR', state.ver ? GOOD : 'rgba(214,228,247,0.65)'],
      ['2. Araç türü', X.tool.kind === 'design' ? 'Tasarım (üretim çıktısı)' : 'Doğrulama', 'rgba(214,228,247,0.72)'],
      ['3. Seviye', `${X.d.label} · ${X.d.fail}`, col],
    ];
    steps.forEach(([k, v, c], i) => {
      const y = fy + i * 45;
      D.panel(ctx, R.x + 18, y, R.w - 36, 36, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.08)', r: 9 });
      D.text(ctx, k, R.x + 30, y + 23, { size: 11.2, family: 'body', color: 'rgba(214,228,247,0.64)' });
      D.text(ctx, v, R.x + R.w - 30, y + 23, { size: 11.2, family: 'mono', weight: 600, color: c, align: 'right' });
    });
    // karar sonucu
    const dy = fy + 146;
    const dcol = X.toolOk ? GOOD : BAD;
    const pulse = X.toolOk ? 1 : 0.82 + 0.18 * Math.sin(t * 4.5);
    D.panel(ctx, R.x + 18, dy, R.w - 36, 92, {
      fill: withAlpha(dcol, 0.09 * pulse), stroke: withAlpha(dcol, 0.48), r: 13, lw: 1.8,
    });
    D.text(ctx, X.toolOk ? '✓ KARAR' : '⚠ KARAR', R.x + 32, dy + 24, { size: 10.4, family: 'mono', weight: 700, color: dcol, ls: 0.9 });
    D.paragraph(ctx, X.toolText, R.x + 32, dy + 46, R.w - 66, { size: 14.2, family: 'display', weight: 600, color: '#f4f9fe', lh: 1.3, maxLines: 2 });
    D.text(ctx, `TQL (kılavuz): ${X.tqlText}`, R.x + 32, dy + 80, { size: 10.8, family: 'mono', color: withAlpha(dcol, 0.9) });

    // Kanıt paketi
    const ey = R.y + 336;
    D.text(ctx, 'SERTİFİKASYON KANIT PAKETİ', R.x + 20, ey, { size: 10.2, family: 'mono', weight: 600, color: ACC2, ls: 0.9 });
    D.paragraph(ctx, X.ev, R.x + 20, ey + 24, R.w - 40, { size: 11.6, family: 'mono', color: 'rgba(226,238,252,0.82)', lh: 1.5, maxLines: 2 });
    D.text(ctx, 'DO-254A / ED-80A geliştiriliyor — yayımlanmış güncel sürüm DO-254 (2000).', R.x + 20, R.y + 452, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.52)', maxWidth: R.w - 40 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
