// Lab 01 — DAL Seviyesi Belirleyici: arıza etkisi + olasılık sınıfı → DAL, hedefler, kanıt düzeyi
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSeg, readoutHtml, labTip, bindSeg, setRO, setSegLabel,
  fmtSciUni, fmtNum,
} from './common.js';

const { clamp, lerp, withAlpha, TAU, mod, rand } = D;
const ACC = '#d6c7a1', ACC2 = '#f6b64e', GOOD = '#6ee7a8', BAD = '#ff7a6b', BLUE = '#7fb8ff', VIO = '#b8a5ff';

const SEVERITY = [
  { v: 'cat', l: 'Felaket', tr: 'Felaket', en: 'Catastrophic', dal: 'A', target: 1e-9, obj: 71, indep: 30, cov: 'Deyim + Karar + MC/DC', sw: 'DO-178C Seviye A', hw: 'DO-254 Level A', desc: 'Ölümler, uçağın kaybı' },
  { v: 'haz', l: 'Tehlikeli', tr: 'Tehlikeli', en: 'Hazardous', dal: 'B', target: 1e-7, obj: 69, indep: 18, cov: 'Deyim + Karar', sw: 'DO-178C Seviye B', hw: 'DO-254 Level B', desc: 'Güvenlik marjında büyük kayıp' },
  { v: 'maj', l: 'Büyük', tr: 'Büyük', en: 'Major', dal: 'C', target: 1e-5, obj: 62, indep: 5, cov: 'Deyim', sw: 'DO-178C Seviye C', hw: 'DO-254 Level C', desc: 'Belirgin iş yükü / marj azalması' },
  { v: 'min', l: 'Küçük', tr: 'Küçük', en: 'Minor', dal: 'D', target: 1e-3, obj: 26, indep: 2, cov: 'Yapısal kapsama yok', sw: 'DO-178C Seviye D', hw: 'DO-254 Level D', desc: 'Hafif rahatsızlık / iş yükü' },
  { v: 'non', l: 'Etkisiz', tr: 'Etkisiz', en: 'No Safety Effect', dal: 'E', target: null, obj: 0, indep: 0, cov: 'Hedef yok', sw: 'DO-178C Seviye E', hw: 'DO-254 Level E', desc: 'Güvenlik etkisi yok' },
];

const ARCH = [
  { v: 'single', l: 'Tek kanal', p: 1e-5, lambda: 1e-5, channels: 1, ccf: 0, note: 'Tek kanal · λ = 1×10⁻⁵ /sa' },
  { v: 'dual', l: 'İki bağımsız', p: 1e-10, lambda: 1e-5, channels: 2, ccf: 0, note: 'İki bağımsız kanal · (10⁻⁵)² = 10⁻¹⁰ /sa' },
  { v: 'ccf', l: 'Ortak nedenli', p: 5e-8, lambda: 1e-5, channels: 2, ccf: 5e-8, note: 'İki kanal + ortak neden · 10⁻¹⁰ + 5×10⁻⁸ ≈ 5×10⁻⁸ /sa' },
  { v: 'triple', l: 'Üç bağımsız', p: 1e-15, lambda: 1e-5, channels: 3, ccf: 0, note: 'Üç bağımsız kanal · (10⁻⁵)³ = 10⁻¹⁵ /sa' },
];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="DAL seviyesi belirleyici diyagramı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('s-sev', 'Arıza etkisi (FHA)', SEVERITY.map((s) => ({ v: s.v, l: s.l })), 'haz')}
      ${ctlSeg('s-arch', 'Olasılık sınıfı / mimari', ARCH.map((a) => ({ v: a.v, l: a.l })), 'single')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-dal', l: 'DAL (FDAL / IDAL)' }, { id: 'ro-target', l: 'Hedef olasılık' }, { id: 'ro-arch', l: 'Mimari olasılık' },
        { id: 'ro-status', l: 'Hedef durumu' }, { id: 'ro-obj', l: 'DO-178C hedefi' }, { id: 'ro-indep', l: 'Bağımsız hedef' },
        { id: 'ro-cov', l: 'Yapısal kapsama' }, { id: 'ro-tql', l: 'TQL (kod üretici)' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { sev: 'haz', arch: 'single' };
  const severity = () => SEVERITY.find((s) => s.v === state.sev);
  const arch = () => ARCH.find((a) => a.v === state.arch);
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  bindSeg(root, 's-sev', state, 'sev');
  bindSeg(root, 's-arch', state, 'arch');

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const S = severity(), A = arch();
    const meets = S.target == null ? true : A.p <= S.target;
    const tqlMap = { A: 1, B: 2, C: 3, D: 4, E: '—' };

    ro('ro-dal', `${S.dal} · ${S.sw.replace('DO-178C Seviye ', 'Sv. ')}`);
    ro('ro-target', S.target ? `≤ ${fmtSciUni(S.target)} /sa` : 'Hedef yok');
    ro('ro-arch', `≈ ${fmtSciUni(A.p)} /sa`);
    ro('ro-status', S.target == null ? 'Güvenlik etkisi yok' : meets ? (A.ccf > 0 ? '⚠ Sınırda · CCA şart' : '✓ Hedef karşılanıyor') : '✗ Hedef aşılıyor');
    ro('ro-obj', S.obj === 0 ? '0 (Seviye E)' : `${S.obj} hedef`);
    ro('ro-indep', S.indep === 0 ? '0' : `${S.indep} bağımsız`);
    ro('ro-cov', S.cov);
    ro('ro-tql', S.dal === 'E' ? 'Gerekmez' : `TQL-${tqlMap[S.dal]}`);

    // ---------- Sol panel: FHA → DAL ----------
    const P = { x: 26, y: 20, w: 758, h: 480 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'FHA → DAL HARİTASI', P.x + 18, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: ACC2, ls: 1.4 });
    D.tag(ctx, P.x + P.w - 18, P.y + 26, 'EĞİTİM AMAÇLI ÖN DEĞERLENDİRME', { color: 'rgba(226,235,248,0.72)', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.12)', size: 10.2, align: 'right', upper: true, ls: 0.5 });

    // 5 etki satırı
    const rowX = 44, rowW = 342, rowH = 48, gap = 8, rowY0 = 74;
    SEVERITY.forEach((s, i) => {
      const y = rowY0 + i * (rowH + gap);
      const sel = s.v === state.sev;
      const col = sel ? (s.dal === 'A' ? BAD : s.dal === 'B' ? ACC2 : s.dal === 'C' ? BLUE : s.dal === 'D' ? GOOD : VIO) : 'rgba(255,255,255,0.35)';
      D.panel(ctx, rowX, y, rowW, rowH, {
        fill: sel ? withAlpha(col, 0.15) : 'rgba(255,255,255,0.028)',
        stroke: sel ? withAlpha(col, 0.72) : 'rgba(255,255,255,0.08)', r: 12, lw: sel ? 2 : 1.2,
      });
      D.circle(ctx, rowX + 22, y + rowH / 2, 7, { fill: sel ? col : 'rgba(255,255,255,0.12)', stroke: sel ? col : 'rgba(255,255,255,0.2)' });
      D.text(ctx, s.tr, rowX + 40, y + 21, { size: 15.5, family: 'display', weight: 600, color: sel ? '#fff' : 'rgba(225,235,248,0.78)' });
      D.text(ctx, s.en, rowX + 40, y + 38, { size: 10.5, family: 'mono', color: sel ? withAlpha(col, 0.92) : 'rgba(206,222,244,0.5)' });
      D.tag(ctx, rowX + rowW - 12, y + rowH / 2, `DAL ${s.dal}`, {
        color: sel ? '#08101a' : withAlpha(col, 0.9), bg: sel ? col : 'rgba(255,255,255,0.06)',
        border: sel ? null : 'rgba(255,255,255,0.12)', size: 12.5, align: 'right', weight: 700,
      });
    });

    // Seçili satırdan DAL rozetine animasyonlu bağlantı
    const selIdx = SEVERITY.findIndex((s) => s.v === state.sev);
    const selY = rowY0 + selIdx * (rowH + gap) + rowH / 2;
    const badgeX = 540, badgeY = 186, badgeR = 58;
    const selCol = { A: BAD, B: ACC2, C: BLUE, D: GOOD, E: VIO }[S.dal];
    D.curveArrow(ctx, [[rowX + rowW, selY], [rowX + rowW + 46, selY], [badgeX - badgeR - 8, badgeY]], { color: withAlpha(selCol, 0.7), lw: 2.2, head: 9 });
    // Rozet
    const pulse = 1 + 0.03 * Math.sin(t * 2.4);
    D.glowOn(ctx, withAlpha(selCol, 0.55), 26);
    D.circle(ctx, badgeX, badgeY, badgeR * pulse, { fill: 'rgba(7,12,22,0.95)', stroke: selCol, lw: 3.2 });
    D.glowOff(ctx);
    // dönen yay
    ctx.save();
    ctx.strokeStyle = withAlpha(selCol, 0.55); ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(badgeX, badgeY, badgeR + 9, t * 0.9, t * 0.9 + Math.PI * 1.25); ctx.stroke();
    ctx.restore();
    D.text(ctx, S.dal, badgeX, badgeY + 2, { size: 62, family: 'display', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    D.text(ctx, 'FDAL / IDAL', badgeX, badgeY + badgeR + 20, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(selCol, 0.9), align: 'center', ls: 0.8 });

    // Sağ bilgi bloğu (rozetin yanında)
    const infoX = 622;
    D.text(ctx, S.target ? 'HEDEF' : 'DURUM', infoX, 112, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.55)', ls: 1.2 });
    D.text(ctx, S.target ? `≤ ${fmtSciUni(S.target)}` : 'Güvenlik etkisi yok', infoX, 140, { size: S.target ? 22 : 17, family: 'display', weight: 600, color: '#f4f8fd', maxWidth: 146 });
    D.text(ctx, 'uçuş saati başına', infoX, 160, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.55)' });
    D.text(ctx, `Yazılım: ${S.dal === 'E' ? 'Seviye E' : 'Seviye ' + S.dal}`, infoX, 194, { size: 11.6, family: 'mono', weight: 600, color: selCol });
    D.text(ctx, `Donanım: ${S.dal === 'E' ? 'Level E' : 'Level ' + S.dal}`, infoX, 212, { size: 11.6, family: 'mono', weight: 600, color: selCol });
    D.text(ctx, S.desc, infoX, 236, { size: 11.4, family: 'body', color: 'rgba(220,232,248,0.68)', maxWidth: 146 });

    // Log ölçekli hedef / mimari karşılaştırma çubuğu
    const barX = 444, barY = 292, barW = 316, barH = 56;
    D.panel(ctx, barX, barY, barW, barH, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
    D.text(ctx, 'OLASILIK ÖLÇEĞİ (log)', barX + 12, barY + 16, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.55)', ls: 0.8 });
    const lo = -15, hi = -3;
    const xOf = (p) => barX + 14 + clamp((Math.log10(p) - lo) / (hi - lo), 0, 1) * (barW - 28);
    const axisY = barY + 36;
    D.line(ctx, barX + 14, axisY, barX + barW - 14, axisY, { color: 'rgba(255,255,255,0.18)', lw: 1.4 });
    [-15, -12, -9, -6, -3].forEach((e) => {
      const x = xOf(10 ** e);
      D.line(ctx, x, axisY - 4, x, axisY + 4, { color: 'rgba(255,255,255,0.22)', lw: 1 });
      D.text(ctx, `10${e < 0 ? '⁻' : ''}${String(Math.abs(e)).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('')}`, x, axisY + 17, { size: 8.6, family: 'mono', color: 'rgba(208,224,246,0.42)', align: 'center' });
    });
    if (S.target) {
      const tx = xOf(S.target);
      D.line(ctx, tx, axisY - 14, tx, axisY + 8, { color: ACC2, lw: 2 });
      D.circle(ctx, tx, axisY - 14, 3.6, { fill: ACC2 });
      D.text(ctx, 'hedef', tx, axisY - 22, { size: 9.4, family: 'mono', weight: 600, color: ACC2, align: 'center' });
    }
    const ax = xOf(A.p);
    const pulseA = 0.65 + 0.35 * Math.sin(t * 3.1);
    D.glowDot(ctx, ax, axisY, 4.2, meets ? GOOD : BAD, 14, pulseA);
    D.text(ctx, 'mimari', ax, axisY - 22 + (S.target && Math.abs(ax - xOf(S.target)) < 48 ? 22 : 0), { size: 9.4, family: 'mono', weight: 600, color: meets ? GOOD : BAD, align: 'center' });

    // Mimari şeması (alt bölge)
    const ay = 376, ah = 112;
    D.panel(ctx, 44, ay, 716, ah, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
    D.text(ctx, 'MİMARİ · OLASILIK HESABI', 58, ay + 19, { size: 10, family: 'mono', weight: 600, color: BLUE, ls: 1.1 });
    const nCh = A.channels;
    const boxW = nCh === 3 ? 152 : 196, boxH = 46, startX = 60, by = ay + 32;
    const gateX = startX + nCh * (boxW + 16) + 22, gateY = by + 23;
    for (let i = 0; i < nCh; i++) {
      const bx = startX + i * (boxW + 16);
      D.panel(ctx, bx, by, boxW, boxH, { fill: withAlpha(BLUE, 0.08), stroke: withAlpha(BLUE, 0.32), r: 9 });
      D.text(ctx, `Kanal ${String.fromCharCode(65 + i)}`, bx + 12, by + 19, { size: 12.5, family: 'display', weight: 600, color: '#f0f6ff' });
      D.text(ctx, `λ = ${fmtSciUni(A.lambda)} /sa`, bx + 12, by + 36, { size: 10.4, family: 'mono', color: 'rgba(206,224,248,0.65)' });
      // kapıya akan animasyonlu sinyal
      const path = (s) => [lerp(bx + boxW, gateX - 20, s), lerp(by + boxH / 2, gateY, s)];
      D.line(ctx, bx + boxW, by + boxH / 2, gateX - 20, gateY, { color: withAlpha(BLUE, 0.25), lw: 1.5 });
      D.packetsAlong(ctx, path, t, { count: 2, speed: 0.42, offset: i * 0.27, size: 3, color: BLUE, alpha: 0.85 });
    }
    D.circle(ctx, gateX, gateY, 20, { fill: 'rgba(7,12,22,0.95)', stroke: withAlpha(ACC2, 0.75), lw: 2 });
    D.text(ctx, nCh === 1 ? 'λ' : 'VE', gateX, gateY + 4, { size: 12.5, family: 'mono', weight: 700, color: ACC2, align: 'center' });
    if (A.ccf > 0) {
      D.panel(ctx, startX, ay + 84, 250, 22, { fill: withAlpha(BAD, 0.1), stroke: withAlpha(BAD, 0.34), r: 6 });
      D.text(ctx, `Ortak neden (β): λ ≈ ${fmtSciUni(A.ccf)} /sa`, startX + 10, ay + 99, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(BAD, 0.95) });
      D.line(ctx, startX + 250, ay + 95, gateX - 14, gateY + 12, { color: withAlpha(BAD, 0.5), lw: 1.6, dash: [4, 4] });
    }
    const outX = gateX + 46;
    D.arrow(ctx, gateX + 22, gateY, outX - 8, gateY, { color: withAlpha(meets ? GOOD : BAD, 0.75), lw: 2, head: 8 });
    D.text(ctx, 'ÜST OLAY', outX, gateY - 14, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.55)', ls: 0.8 });
    D.text(ctx, `≈ ${fmtSciUni(A.p)} /sa`, outX, gateY + 10, { size: 15.5, family: 'display', weight: 600, color: meets ? GOOD : BAD });
    D.text(ctx, A.ccf > 0 ? 'Ortak neden baskın → bağımsızlık kanıtı şart' : nCh === 1 ? 'Tek kanal: yedeklilik yok' : 'Bağımsız kanallar → çarpım', outX, gateY + 28, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });

    // ---------- Sağ panel: seviye gereksinimleri ----------
    const R = { x: 806, y: 20, w: 448, h: 480 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'SEVİYE GEREKSİNİMLERİ', R.x + 20, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: ACC2, ls: 1.3 });
    D.text(ctx, `DAL ${S.dal} · ${S.tr}`, R.x + 20, R.y + 62, { size: 27, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, S.en, R.x + 20, R.y + 82, { size: 11.4, family: 'mono', color: 'rgba(208,224,246,0.56)' });

    const rows = [
      ['DO-178C hedefi', S.obj === 0 ? '0 hedef (Seviye E)' : `${S.obj} hedef`],
      ['Bağımsız doğrulama', S.indep === 0 ? 'Yok' : `${S.indep} hedef bağımsız`],
      ['Yapısal kapsama', S.cov],
      ['Yazılım standardı', S.sw],
      ['Donanım standardı', S.hw],
      ['Kod üretici aracı (Kriter 1)', S.dal === 'E' ? 'Nitelendirme gerekmez' : `TQL-${tqlMap[S.dal]}`],
    ];
    rows.forEach(([k, v], i) => {
      const y = R.y + 112 + i * 40;
      if (i % 2 === 0) D.roundRect(ctx, R.x + 14, y - 18, R.w - 28, 34, 8), (ctx.fillStyle = 'rgba(255,255,255,0.026)', ctx.fill());
      D.text(ctx, k, R.x + 24, y + 3, { size: 11.3, family: 'body', color: 'rgba(208,224,246,0.62)' });
      D.text(ctx, v, R.x + R.w - 24, y + 3, { size: 12, family: 'mono', weight: 600, color: '#f2f7fd', align: 'right' });
    });

    // Kanıt kutusu
    const evY = R.y + 356;
    D.panel(ctx, R.x + 16, evY, R.w - 32, 104, {
      fill: meets ? 'rgba(110,231,168,0.07)' : 'rgba(255,122,107,0.08)',
      stroke: meets ? 'rgba(110,231,168,0.3)' : 'rgba(255,122,107,0.36)', r: 12,
    });
    D.text(ctx, S.target == null ? 'KANIT DÜZEYİ' : meets ? '✓ HEDEF KARŞILANIYOR' : '✗ HEDEF KARŞILANMIYOR', R.x + 30, evY + 24, { size: 11, family: 'mono', weight: 700, color: meets ? GOOD : BAD, ls: 0.8 });
    const note = S.target == null
      ? 'Güvenlik etkisi yok: DO-178C hedefi yok. Yine de yazılımın uçuştan çıkmayı engellememesi beklenir.'
      : meets
        ? (A.ccf > 0
          ? 'Sayısal hedef sınırda: payın neredeyse tamamı ortak nedenden gelir. CCA, fiziksel ayrım ve bağımsızlık kanıtı şarttır.'
          : (S.dal === 'A' ? '71 hedef + 30 bağımsız doğrulama + MC/DC. Kanıtın en yoğun olduğu seviye.' : `${S.obj} hedefin ${S.indep} tanesi bağımsız doğrulanır. Mimari bağımsızlık CCA ile kanıtlanmalı.`))
        : A.ccf > 0
          ? 'Ortak neden yedekliliği bozuyor. Fiziksel/teknik ayrım veya daha yüksek DAL güvencesi gerekir.'
          : 'Mevcut mimari hedefi karşılamıyor. Yedeklilik, ayrım veya tasarım değişikliği gerekir.';
    D.paragraph(ctx, note, R.x + 30, evY + 46, R.w - 62, { size: 11.6, color: 'rgba(222,234,248,0.78)', lh: 1.42, maxLines: 3 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
