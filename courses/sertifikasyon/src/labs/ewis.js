// Lab 06 — EWIS Kontrol Listesi: 40 maddelik ağırlıklı denetim, kategori skorları ve risk değerlendirmesi
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSeg, readoutHtml, labTip, bindSeg, setRO, fmtNum,
} from './common.js';

const { clamp, lerp, withAlpha, TAU, mod } = D;
const ACC = '#d6c7a1', ACC2 = '#f6b64e', GOOD = '#6ee7a8', BAD = '#ff7a6b', BLUE = '#7fb8ff', VIO = '#b8a5ff';

const CATS = [
  { v: 'sep', l: 'Fiziksel ayrım', short: 'Ayrım', col: BLUE },
  { v: 'id', l: 'Tanımlama', short: 'Tanımlama', col: ACC2 },
  { v: 'con', l: 'Bağlantı & koruma', short: 'Bağlantı', col: VIO },
  { v: 'mnt', l: 'Bakım & denetim', short: 'Bakım', col: GOOD },
];

const ITEMS = [
  // Ayrım (10)
  ['Ayrım', 3, 'Yedekli kanal A/B farklı güzergâhlarda yürütülmüş'],
  ['Ayrım', 3, 'Yakıt hatlarından fiziksel ayrım veya koruma sağlanmış'],
  ['Ayrım', 3, 'Hidrolik hatlardan ayrım ve sıvı sızıntı koruması var'],
  ['Ayrım', 3, 'Sıcak yüzeylerden (egzoz, bleed) mesafe veya koruma var'],
  ['Ayrım', 2, 'Hareketli yüzey kablolarında gerilim giderme uygulanmış'],
  ['Ayrım', 2, 'Tekerlek patlaması bölgesinde kablo koruması var'],
  ['Ayrım', 2, 'Kablo demetleri keskin kenarlara karşı koruma manşonlu'],
  ['Ayrım', 2, 'Güç ve düşük seviye sinyal demetleri ayrılmış'],
  ['Ayrım', 1, 'Anten kabloları RF kaynaklarından ayrı yürütülmüş'],
  ['Ayrım', 1, 'Yedekli kanallar farklı konnektör tipleriyle bağlanmış'],
  // Tanımlama (10)
  ['Tanımlama', 3, 'Her kablo kalıcı numara/etiket taşıyor'],
  ['Tanımlama', 3, 'Konnektörler kalıcı kod ve pin numarasıyla tanımlı'],
  ['Tanımlama', 2, 'Etiketler okunabilir, ısı ve neme dayanıklı'],
  ['Tanımlama', 2, 'Kablo renk kodları standart ve kayıtlı'],
  ['Tanımlama', 2, 'Ek (splice) noktaları kayıtlı ve erişilebilir'],
  ['Tanımlama', 1, 'Koruma kılıfları tanımlı ve sökülebilir'],
  ['Tanımlama', 1, 'Demetler sistem gruplarına göre ayrı işaretli'],
  ['Tanımlama', 2, 'Bakım dokümanlarındaki tanımlama şeması güncel'],
  ['Tanımlama', 2, 'Değişikliklerde etiket ve şema güncellenmiş'],
  ['Tanımlama', 1, 'Dış etiketler UV ve neme dayanımlı'],
  // Bağlantı & koruma (10)
  ['Bağlantı', 3, 'Konnektörler doğru torkta ve kilitli'],
  ['Bağlantı', 3, 'Konnektör arka koruması ve sızdırmazlık doğru'],
  ['Bağlantı', 3, 'Topraklama/bağlama direnci ölçülmüş ve kayıtlı'],
  ['Bağlantı', 3, 'Yıldırım ve statik boşalma yolları sürekli'],
  ['Bağlantı', 2, 'Kablo bükülme yarıçapı sınırlarına uyulmuş'],
  ['Bağlantı', 2, 'Kelepçe aralıkları titreşim bölgesine uygun'],
  ['Bağlantı', 3, 'Devre koruma cihazları kablo kapasitesiyle koordine'],
  ['Bağlantı', 2, 'Ekler doğru krimp ve sızdırmazlıkla yapılmış'],
  ['Bağlantı', 1, 'Boş konnektör pinlerinde tapa/koruma var'],
  ['Bağlantı', 1, 'Demetler gerilim altında değil, hareket payı var'],
  // Bakım & denetim (10)
  ['Bakım', 3, 'EWIS denetim programı ICA dokümanında tanımlı'],
  ['Bakım', 3, 'Görsel denetimler periyodik ve kayıtlı'],
  ['Bakım', 3, 'Kritik bölgelerde (tekerlek, motor, yakıt) özel denetim var'],
  ['Bakım', 2, 'Yalıtım direnci ve süreklilik testleri planlı'],
  ['Bakım', 2, 'Sıvı birikimi ve drenaj delikleri kontrol ediliyor'],
  ['Bakım', 2, 'Korozyon ve aşınma bulguları raporlanıyor'],
  ['Bakım', 2, 'Onarımlar onaylı şema ve kablo tipleriyle yapılıyor'],
  ['Bakım', 2, 'Bakım personeli EWIS eğitimi almış'],
  ['Bakım', 1, 'Servis bülteni/değişiklik sonrası kayıt güncelleniyor'],
  ['Bakım', 1, 'Açık problem raporları izlenip kapatılıyor'],
];
const CAT_KEYS = ['sep', 'id', 'con', 'mnt'];
const ITEMS_BY_CAT = CAT_KEYS.map((k) => ITEMS.map((it, i) => ({ it, i })).filter(({ i }) => i >= CAT_KEYS.indexOf(k) * 10 && i < (CAT_KEYS.indexOf(k) + 1) * 10));
const DEFAULT_CHECKED = [0, 1, 2, 4, 5, 10, 11, 12, 14, 18, 20, 21, 22, 24, 25, 27, 30, 31, 32, 34, 35, 37];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="EWIS denetim kontrol listesi diyagramı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('s-cat', 'Denetim kategorisi', CATS.map((c) => ({ v: c.v, l: c.l })), 'sep')}
      <div class="ctl"><div class="toggle-row"><div><div class="ctl-label">Toplu işlem</div><div style="font-size:11px;color:rgba(204,220,242,.48);margin-top:2px">Seçili kategoriyi uygun işaretle</div></div><button type="button" class="btn ghost small" id="ewis-all" title="Seçili kategorideki tüm maddeleri uygun işaretle">Tümünü ✓ yap</button></div></div>
    </div>
    <div class="lab-evidence ewis-grid" id="ewis-grid" aria-label="EWIS denetim maddeleri"></div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-score', l: 'Ağırlıklı uyum' }, { id: 'ro-simple', l: 'Basit sayım' }, { id: 'ro-crit', l: 'Açık kritik madde' },
        { id: 'ro-cat', l: 'Kategori skoru' }, { id: 'ro-risk', l: 'Risk seviyesi' }, { id: 'ro-open', l: 'Açık madde' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { cat: 'sep', checks: ITEMS.map((_, i) => DEFAULT_CHECKED.includes(i)) };
  bindSeg(root, 's-cat', state, 'cat');

  const grid = root.querySelector('#ewis-grid');
  function renderGrid() {
    const ci = CAT_KEYS.indexOf(state.cat);
    grid.innerHTML = ITEMS_BY_CAT[ci].map(({ it, i }) => {
      const on = state.checks[i];
      const crit = it[1] === 3;
      return `<button type="button" class="ev-item ${on ? 'on' : ''} ${crit && !on ? 'crit-open' : ''}" data-ev="${i}" role="checkbox" aria-checked="${on}" aria-label="${it[2]}">
        <span class="ev-box">${on ? '✓' : ''}</span><span class="ev-txt">${it[2]}</span><span class="ev-w ${crit ? 'crit' : ''}">K${it[1]}</span>
      </button>`;
    }).join('');
  }
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.ev-item');
    if (!btn) return;
    const i = Number(btn.dataset.ev);
    state.checks[i] = !state.checks[i];
    renderGrid();
  });
  const allBtn = root.querySelector('#ewis-all');
  allBtn.addEventListener('click', () => {
    const ci = CAT_KEYS.indexOf(state.cat);
    for (let i = ci * 10; i < ci * 10 + 10; i++) state.checks[i] = true;
    renderGrid();
  });
  renderGrid();

  function stats() {
    let wTotal = 0, wOk = 0, okCount = 0, critOpen = 0, open = 0;
    const cats = CATS.map((c, ci) => {
      let tw = 0, ok = 0, cw = 0;
      for (let i = ci * 10; i < ci * 10 + 10; i++) {
        const w = ITEMS[i][1];
        tw += w; wTotal += w;
        if (state.checks[i]) { ok += w; wOk += w; okCount++; cw++; } else { open++; if (w === 3) critOpen++; }
      }
      return { tw, ok, pct: tw ? (ok / tw) * 100 : 0, okW: ok, cnt: cw };
    });
    const pct = wTotal ? (wOk / wTotal) * 100 : 0;
    const risk = critOpen > 0 ? (critOpen >= 3 ? 'YÜKSEK' : 'ORTA') : pct >= 92 ? 'DÜŞÜK' : 'ORTA';
    return { wTotal, wOk, pct, simplePct: (okCount / 40) * 100, okCount, open, critOpen, cats, risk };
  }

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const S = stats();
    const ci = CAT_KEYS.indexOf(state.cat);
    const activeCat = CATS[ci];
    ro('ro-score', `${fmtNum(S.pct, 1)}%`);
    ro('ro-simple', `${S.okCount} / 40 · ${fmtNum(S.simplePct, 1)}%`);
    ro('ro-crit', `${S.critOpen} açık`);
    ro('ro-cat', `${activeCat.short} ${fmtNum(S.cats[ci].pct, 0)}%`);
    ro('ro-risk', S.risk === 'YÜKSEK' ? '⚠ Yüksek' : S.risk === 'ORTA' ? 'Orta' : '✓ Düşük');
    ro('ro-open', `${S.open} madde`);

    // ---------- Sol panel: kablo demeti denetim hattı ----------
    const P = { x: 26, y: 20, w: 792, h: 480 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'EWIS DENETİM HATTI · 40 MADDE', P.x + 18, P.y + 28, { size: 11.3, family: 'mono', weight: 600, color: ACC2, ls: 1.25 });
    D.tag(ctx, P.x + P.w - 18, P.y + 26, 'EĞİTİM AMAÇLI DENETİM', { color: 'rgba(226,235,248,0.72)', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.12)', size: 10, align: 'right', upper: true, ls: 0.45 });

    // 4 kategori hattı; her biri 10 düğüm
    const laneX0 = 148, laneX1 = 752, laneY0 = 92, laneStep = 88;
    CATS.forEach((c, k) => {
      const y = laneY0 + k * laneStep;
      const active = k === ci;
      const catStats = S.cats[k];
      // hat gövdesi
      D.panel(ctx, 44, y - 30, 752, 60, {
        fill: active ? withAlpha(c.col, 0.075) : 'rgba(255,255,255,0.022)',
        stroke: active ? withAlpha(c.col, 0.5) : 'rgba(255,255,255,0.07)', r: 12, lw: active ? 1.8 : 1,
      });
      D.text(ctx, c.l, 60, y - 8, { size: 12.6, family: 'display', weight: 600, color: active ? '#fff' : 'rgba(226,238,252,0.78)' });
      D.text(ctx, `${catStats.cnt}/10 · %${fmtNum(catStats.pct, 0)}`, 60, y + 14, { size: 10.2, family: 'mono', weight: 600, color: c.col });
      // kablo demeti
      D.line(ctx, laneX0 - 20, y + 4, laneX1 + 16, y + 4, { color: withAlpha(c.col, active ? 0.5 : 0.25), lw: 3 });
      // akan sinyal
      const path = (s) => [lerp(laneX0 - 20, laneX1 + 16, s), y + 4];
      D.packetsAlong(ctx, path, t, { count: 3, speed: active ? 0.34 : 0.18, size: 2.8, color: c.col, alpha: active ? 0.95 : 0.5, offset: k * 0.17 });
      // 10 düğüm
      for (let j = 0; j < 10; j++) {
        const idx = k * 10 + j;
        const x = laneX0 + j * ((laneX1 - laneX0) / 9);
        const on = state.checks[idx];
        const crit = ITEMS[idx][1] === 3;
        const pulse = crit && !on ? 0.55 + 0.45 * Math.sin(t * 4 + j) : 1;
        const col = on ? GOOD : crit ? BAD : 'rgba(255,160,120,0.85)';
        if (!on) {
          D.circle(ctx, x, y + 4, 13 + 3 * pulse, { fill: withAlpha(BAD, crit ? 0.12 : 0.05), stroke: withAlpha(col, 0.3 * pulse) });
        }
        D.circle(ctx, x, y + 4, 8.5, { fill: on ? withAlpha(GOOD, 0.9) : 'rgba(18,8,10,0.9)', stroke: col, lw: 2 });
        if (on) D.text(ctx, '✓', x, y + 8, { size: 10, family: 'body', weight: 700, color: '#06110b', align: 'center' });
        else if (crit) D.text(ctx, '!', x, y + 8.5, { size: 11, family: 'body', weight: 700, color: BAD, align: 'center' });
        D.text(ctx, String(idx + 1), x, y + 28, { size: 8.8, family: 'mono', color: on ? 'rgba(110,231,168,0.65)' : 'rgba(214,228,247,0.42)', align: 'center' });
      }
    });

    // alt gösterge: seçili kategori maddeleri özeti
    const by = 446;
    D.panel(ctx, 44, by, 752, 40, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.075)', r: 10 });
    D.text(ctx, `SEÇİLİ KATEGORİ: ${activeCat.l.toLocaleUpperCase('tr-TR')}`, 58, by + 25, { size: 10.4, family: 'mono', weight: 700, color: activeCat.col, ls: 0.6 });
    D.text(ctx, `${S.cats[ci].okW}/${S.cats[ci].tw} ağırlık puanı · aşağıdaki listeden maddeleri işaretleyin`, 330, by + 25, { size: 11, family: 'body', color: 'rgba(216,230,248,0.68)' });

    // ---------- Sağ panel: skor ve risk ----------
    const R = { x: 834, y: 20, w: 420, h: 480 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'DENETİM SKORU', R.x + 20, R.y + 28, { size: 11.2, family: 'mono', weight: 600, color: ACC2, ls: 1.15 });
    // halka
    const cx = R.x + 104, cy = R.y + 118, rr = 66;
    D.circle(ctx, cx, cy, rr, { stroke: 'rgba(255,255,255,0.08)', lw: 12 });
    const scoreCol = S.critOpen > 2 ? BAD : S.pct >= 90 ? GOOD : ACC2;
    ctx.save();
    ctx.strokeStyle = scoreCol; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, rr, -Math.PI / 2, -Math.PI / 2 + clamp(S.pct / 100, 0, 1) * TAU * 0.999); ctx.stroke();
    ctx.restore();
    D.text(ctx, `%${fmtNum(S.pct, 1)}`, cx, cy + 4, { size: 27, family: 'display', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });
    D.text(ctx, 'ağırlıklı uyum', cx, cy + 26, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.56)', align: 'center' });

    // risk kutusu
    const riskCol = S.risk === 'YÜKSEK' ? BAD : S.risk === 'ORTA' ? ACC2 : GOOD;
    D.panel(ctx, R.x + 196, R.y + 62, 204, 112, { fill: withAlpha(riskCol, 0.08), stroke: withAlpha(riskCol, 0.36), r: 12 });
    D.text(ctx, 'RİSK SEVİYESİ', R.x + 212, R.y + 86, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.58)', ls: 0.8 });
    D.text(ctx, S.risk, R.x + 212, R.y + 122, { size: 27, family: 'display', weight: 700, color: riskCol });
    D.text(ctx, S.critOpen > 0 ? `${S.critOpen} kritik madde açık` : 'Kritik madde açığı yok', R.x + 212, R.y + 146, { size: 11, family: 'mono', weight: 600, color: riskCol });
    D.text(ctx, `Basit sayım: ${S.okCount}/40 (%${fmtNum(S.simplePct, 1)})`, R.x + 212, R.y + 164, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.55)' });

    // kategori barları
    const barY = R.y + 192;
    D.text(ctx, 'KATEGORİ UYUMU (ağırlıklı)', R.x + 20, barY, { size: 10, family: 'mono', weight: 600, color: ACC2, ls: 0.8 });
    CATS.forEach((c, k) => {
      const y = barY + 24 + k * 34;
      const st = S.cats[k];
      const active = k === ci;
      D.text(ctx, c.l, R.x + 20, y + 10, { size: 11.2, family: 'body', weight: active ? 700 : 500, color: active ? '#fff' : 'rgba(218,232,248,0.72)' });
      D.text(ctx, `${fmtNum(st.pct, 0)}%`, R.x + R.w - 20, y + 10, { size: 11.2, family: 'mono', weight: 600, color: c.col, align: 'right' });
      D.roundRect(ctx, R.x + 20, y + 16, R.w - 40, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
      D.roundRect(ctx, R.x + 20, y + 16, Math.max(4, ((R.w - 40) * st.pct) / 100), 8, 4); ctx.fillStyle = withAlpha(c.col, active ? 0.95 : 0.65); ctx.fill();
    });

    // açık kritik maddeler (en fazla 2 satır; kalanı sayı olarak)
    const oy = R.y + 374;
    D.text(ctx, 'AÇIK KRİTİK MADDELER (K3)', R.x + 20, oy, { size: 9.8, family: 'mono', weight: 600, color: BAD, ls: 0.8 });
    const openCrit = ITEMS.map((it, i) => ({ it, i })).filter(({ it, i }) => it[1] === 3 && !state.checks[i]);
    if (!openCrit.length) {
      D.text(ctx, '✓ Tüm kritik maddeler uygun — denetim kapanışına hazır.', R.x + 20, oy + 24, { size: 11, family: 'body', color: withAlpha(GOOD, 0.9) });
    } else {
      openCrit.slice(0, 2).forEach(({ it, i }, k) => {
        D.circle(ctx, R.x + 25, oy + 18 + k * 18, 2.8, { fill: BAD });
        D.text(ctx, `#${i + 1} · ${it[2]}`, R.x + 36, oy + 22 + k * 18, { size: 9.8, family: 'body', color: 'rgba(255,216,210,0.86)', maxWidth: R.w - 66 });
      });
      if (openCrit.length > 2) D.text(ctx, `+${openCrit.length - 2} kritik madde daha`, R.x + 36, oy + 56, { size: 9.4, family: 'mono', weight: 600, color: withAlpha(BAD, 0.85) });
    }
    if (S.risk === 'YÜKSEK') {
      D.panel(ctx, R.x + 20, R.y + 442, R.w - 40, 32, { fill: withAlpha(BAD, 0.09), stroke: withAlpha(BAD, 0.34), r: 9 });
      D.text(ctx, 'Uçuşa uygunluk kararı: kritik açıklar kapatılmalı', R.x + 32, R.y + 462, { size: 10.2, family: 'mono', weight: 600, color: BAD, maxWidth: R.w - 64 });
    }
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
