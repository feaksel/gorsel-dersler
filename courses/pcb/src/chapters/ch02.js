// Bölüm 02 — Katman Yığını ve Malzemeler (5 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — FR-4: Cam, Reçine ve Dielektrik
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('FR-4: Cam, Reçine ve Dielektrik', 'Cam elyafı dokuması epoksi reçineyle doyar: mekanik dayanım, yalıtım ve dielektrik davranış tek kompozitten doğar.');
  const c = clock;

  // Sol: FR-4 mikro yapı
  D.panel(ctx, 60, 200, 700, 480, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.roundRect(ctx, 82, 222, 656, 436, 12); ctx.fillStyle = '#2a1f10'; ctx.fill();
  ctx.save(); D.roundRect(ctx, 82, 222, 656, 436, 12); ctx.clip();
  // epoksi matris dokusu
  const eg = ctx.createLinearGradient(82, 222, 738, 658);
  eg.addColorStop(0, 'rgba(118,78,28,0.65)'); eg.addColorStop(0.5, 'rgba(70,46,18,0.65)'); eg.addColorStop(1, 'rgba(46,30,12,0.7)');
  ctx.fillStyle = eg; ctx.fillRect(82, 222, 656, 436);
  // cam elyafı dokuması: yatay ve dikey demetler (nokta kümeleri)
  const drawTow = (horizontal, pos, col) => {
    ctx.save();
    for (let k = 0; k < (horizontal ? 42 : 26); k++) {
      const x = horizontal ? 94 + k * 15.4 : pos + Math.sin(k * 0.6) * 2;
      const y = horizontal ? pos + Math.sin(k * 0.5) * 2 : 234 + k * 16.4;
      D.glowDot(ctx, x, y, 3.4, col, 8, 0.5);
      D.circle(ctx, x, y, 4.6, { fill: withAlpha(col, 0.22), stroke: withAlpha('#fff7dd', 0.25), lw: 0.8 });
    }
    ctx.restore();
  };
  for (let i = 0; i < 4; i++) drawTow(true, 286 + i * 106, '#e8d9a8');
  for (let i = 0; i < 3; i++) drawTow(false, 206 + i * 220, '#f0e2b8');
  // dielektrik kutuplanma: + / − çiftleri (alan yönünde salınır)
  const field = Math.sin(c * 1.6);
  for (let i = 0; i < 22; i++) {
    const px = 120 + (i % 6) * 108 + (i > 11 ? 34 : 0);
    const py = 262 + Math.floor(i / 6) * 92 + Math.sin(i * 1.7) * 12;
    const ang = -0.2 + 0.35 * field * (0.7 + 0.3 * Math.sin(i));
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
    D.circle(ctx, -7, 0, 6, { fill: 'rgba(90,215,232,0.28)', stroke: 'rgba(90,215,232,0.7)', lw: 1.3 });
    D.circle(ctx, 7, 0, 6, { fill: 'rgba(251,113,133,0.25)', stroke: 'rgba(251,113,133,0.7)', lw: 1.3 });
    D.text(ctx, '+', -7, 3.6, { size: 9, family: 'mono', weight: 700, color: '#d9fbff', align: 'center' });
    D.text(ctx, '−', 7, 3.6, { size: 9, family: 'mono', weight: 700, color: '#ffe1e6', align: 'center' });
    ctx.restore();
  }
  // E alanı oku
  const ex = mod(c * 0.35, 1) * 520 + 130;
  D.line(ctx, ex, 246, ex, 636, { color: withAlpha(b, 0.35), lw: 1.4, dash: [5, 6] });
  ctx.restore();
  D.tag(ctx, 98, 248, 'CAM ELYAFI DOKUMA', { color: '#1c1406', bg: '#f0e2b8', size: 10, weight: 700, padX: 8, padY: 4, upper: true, ls: 0.6 });
  D.tag(ctx, 98, 632, 'EPOKSİ REÇİNE MATRİSİ', { color: '#fff1dc', bg: 'rgba(60,36,12,0.9)', border: 'rgba(240,226,184,0.4)', size: 10, weight: 700, padX: 8, padY: 4, upper: true, ls: 0.6 });
  D.text(ctx, 'E alanı', 706, 252, { size: 11, family: 'mono', weight: 600, color: b, align: 'right' });
  D.text(ctx, 'Tg ≈ 130–180 °C', 706, 642, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'right' });

  // Orta: özellik kartları
  const props = [
    { k: 'Dk (εr)', v: '4,3', s: 'empedansı ve hızı belirler', col: a, frac: 0.66 },
    { k: 'Df (tan δ)', v: '≈ 0,02', s: 'dielektrik kaybı · 5 GHz’de ~0,48 dB/inç', col: b, frac: 0.4 },
    { k: 'Tg', v: '130–180 °C', s: 'yüksek Tg → lamine ve lehimde kararlılık', col: '#fbbf24', frac: 0.72 },
  ];
  props.forEach((pr, i) => {
    const ap = ep(u, 0.06 + i * 0.08, 0.24 + i * 0.08);
    const y = 200 + i * 128;
    D.panel(ctx, 786, y, 330, 112, { fill: D.mix('#08101c', pr.col, 0.07), stroke: withAlpha(pr.col, 0.34), r: 16, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, pr.k, 806, y + 30, { size: 11.5, family: 'mono', weight: 600, color: pr.col, ls: 1.2, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, pr.v, 806, y + 66, { size: 27, family: 'display', weight: 600, color: '#f6f9fd', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, pr.s, 806, y + 92, { size: 11, family: 'body', color: 'rgba(212,226,246,0.64)', alpha: 0.35 + 0.65 * ap, maxWidth: 292 });
    const bw = 290 * pr.frac * (0.75 + 0.25 * Math.sin(c * 1.2 + i));
    D.roundRect(ctx, 806, y + 100, 290, 3.5, 2); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, 806, y + 100, Math.max(8, bw), 3.5, 2); ctx.fillStyle = withAlpha(pr.col, 0.85); ctx.fill();
  });
  D.paragraph(ctx, 'FR-4 tek bir reçete değil, bir malzeme sınıfıdır; üreticiye göre Dk ve Df değişir. Bu yüzden empedans için üreticinin stackup verisi kullanılır.', 786, 606, 330, { size: 12, color: 'rgba(214,228,246,0.68)', lh: 1.5, maxLines: 3 });

  // Sağ: gerçek fotoğraf
  D.photoCard(ctx, 'img/history/pcb-cross-section.webp', 1150, 200, 390, 300, {
    t: c, accent: b, badge: 'GERÇEK KART', caption: 'Mikroskopla PCB kesit incelemesi · G. P., CC BY 4.0', alignY: 0.5, r: 18,
  });
  D.panel(ctx, 1150, 516, 390, 164, { fill: 'rgba(8,14,25,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'NEDEN ÖNEMLİ?', 1170, 544, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.paragraph(ctx, 'Kesit; katman hizasını, bakır kalınlığını ve delik kalitesini gösterir. Aynı mikroskop, FR-4 içindeki cam dokuma ve reçine dağılımını da denetler.', 1170, 568, 350, { size: 12.5, color: 'rgba(220,233,248,0.8)', lh: 1.55, maxLines: 4 });
}

// ===========================================================================
// SAHNE 2 — Prepreg ve Core: Sandviçin İnşası
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Prepreg ve Core: Sandviçin İnşası', 'Yarı kürlenmiş prepreg pres altında akar, çekirdeği ve folyoları yapıştırır; ısıyla tam kürlenen tek levha doğar.');
  const c = clock;

  // Sol: pres kesiti
  D.panel(ctx, 60, 200, 940, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  const press = ep(u, 0.05, 0.35);
  const squeeze = 1 - 0.18 * Math.sin(Math.PI * clamp((u - 0.25) / 0.4, 0, 1));
  const gap = 62 * squeeze + 8 * Math.sin(c * 1.5) * 0.3;
  const cx = 120, cw = 660;
  // üst/alt pres plakaları
  const topY = 276 + (gap - 40) * 0.4, botY = 616 - (gap - 40) * 0.4;
  ctx.save();
  const pg = ctx.createLinearGradient(0, topY - 34, 0, topY); pg.addColorStop(0, '#3a4a5f'); pg.addColorStop(1, '#1a2636');
  D.roundRect(ctx, cx - 26, topY - 34, cw + 52, 34, 6); ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.2; ctx.stroke();
  const pg2 = ctx.createLinearGradient(0, botY, 0, botY + 34); pg2.addColorStop(0, '#1a2636'); pg2.addColorStop(1, '#3a4a5f');
  D.roundRect(ctx, cx - 26, botY, cw + 52, 34, 6); ctx.fillStyle = pg2; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  D.text(ctx, 'ÜST PRES PLAKASI', cx + cw + 52, topY - 11, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.6)', ls: 0.8 });
  D.text(ctx, 'ALT PRES PLAKASI', cx + cw + 52, botY + 23, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.6)', ls: 0.8 });
  // ısı okları
  for (let i = 0; i < 6; i++) {
    const hx = cx + 60 + i * 108;
    P.flowArrow(ctx, hx, topY - 62, hx, topY - 40, c, { color: '#fb923c', alpha: 0.65, lw: 2, count: 1, dash: [4, 4], head: 6 });
    P.flowArrow(ctx, hx, botY + 62, hx, botY + 40, c, { color: '#fb923c', alpha: 0.65, lw: 2, count: 1, dash: [4, 4], head: 6 });
  }
  // katmanlar (yukarıdan aşağı)
  const mid = (topY + botY) / 2;
  const stack = [
    { name: 'L1 · Bakır folyo', h: 14, col: '#f6b64e', kind: 'foil' },
    { name: 'Prepreg (B-stage)', h: 34, col: '#2f8f4e', kind: 'prepreg' },
    { name: 'Core (C-stage) + L2/L3 bakır', h: 74, col: '#b8935a', kind: 'core' },
    { name: 'Prepreg (B-stage)', h: 34, col: '#2f8f4e', kind: 'prepreg' },
    { name: 'L4 · Bakır folyo', h: 14, col: '#f6b64e', kind: 'foil' },
  ];
  const totalH = stack.reduce((s, k) => s + k.h, 0);
  let sy = mid - totalH / 2 + (1 - squeeze) * 0;
  stack.forEach((L, i) => {
    const ap = ep(u, 0.02 + i * 0.05, 0.2 + i * 0.05);
    const yy = sy + (1 - squeeze) * (i - 2) * 12;
    ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * ap;
    D.roundRect(ctx, cx, yy, cw, L.h, 4); ctx.fillStyle = L.col; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1; ctx.stroke();
    const clip = () => { D.roundRect(ctx, cx, yy, cw, L.h, 4); ctx.clip(); };
    if (L.kind === 'prepreg') {
      // akan reçine çizgileri
      ctx.save(); clip();
      ctx.strokeStyle = 'rgba(190,255,190,0.45)'; ctx.lineWidth = 1.4;
      for (let k = 0; k < 6; k++) {
        const off = mod(c * 26 + k * 60, cw + 60);
        ctx.beginPath(); ctx.moveTo(cx + off - 30, yy + 5); ctx.bezierCurveTo(cx + off, yy + 12, cx + off - 20, yy + L.h - 8, cx + off + 14, yy + L.h - 4); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(190,255,190,0.22)';
      for (let k = 0; k < 26; k++) D.circle(ctx, cx + 12 + k * 25, yy + 8 + (k % 3) * 8, 1.6, { fill: 'rgba(210,255,210,0.4)' });
      ctx.restore();
    } else if (L.kind === 'core') {
      ctx.save(); clip();
      ctx.strokeStyle = 'rgba(255,240,205,0.25)'; ctx.lineWidth = 1;
      for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(cx + 4, yy + (L.h * k) / 5); ctx.lineTo(cx + cw - 4, yy + (L.h * k) / 5); ctx.stroke(); }
      // iç bakır yüzeyler
      ctx.fillStyle = '#f6b64e'; ctx.fillRect(cx, yy, cw, 5); ctx.fillRect(cx, yy + L.h - 5, cw, 5);
      ctx.restore();
    } else if (L.kind === 'foil') {
      ctx.save(); clip(); ctx.fillStyle = 'rgba(255,240,205,0.3)';
      for (let k = 0; k < 40; k++) ctx.fillRect(cx + k * 17 + (mod(c * 18, 17)), yy + 2, 6, L.h - 4);
      ctx.restore();
    }
    ctx.restore();
    // sağ etiket
    D.text(ctx, L.name, cx + cw + 20, yy + L.h / 2 + 4, { size: 12, family: 'mono', weight: 600, color: L.kind === 'prepreg' ? a : L.kind === 'foil' ? '#f6b64e' : '#e3c48f', alpha: 0.3 + 0.7 * ap });
    sy += L.h + (L.kind === 'prepreg' ? 0 : 0);
  });
  // sıcaklık/basınç göstergeleri (üst sol)
  D.tag(ctx, 92, 236, '180 °C', { color: '#1c0d04', bg: '#fb923c', size: 11.5, weight: 700, padX: 10, padY: 5 });
  D.tag(ctx, 176, 236, '2 MPa', { color: '#07120a', bg: a, size: 11.5, weight: 700, padX: 10, padY: 5 });
  D.tag(ctx, 252, 236, '60–90 dk', { color: '#e8f2ff', bg: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.18)', size: 11.5, weight: 700, padX: 10, padY: 5 });
  // alt açıklama
  D.text(ctx, 'Prepreg ısıyla akar (B-stage → C-stage), boşlukları doldurur ve bakıra mekanik tutunma sağlar.', 100, 676, { size: 12.5, body: 500, family: 'body', color: 'rgba(220,232,247,0.76)' });

  // Sağ: süreç adımları
  D.panel(ctx, 1026, 200, 514, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'LAMİNASYON DÖNGÜSÜ', 1050, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const steps = [
    ['01', 'Dizme (book)', 'Folyo + prepreg + core istenen sırayla üst üste konur.'],
    ['02', 'Pres', 'Isı ve basınç altında prepreg akar, katmanlar yapışır.'],
    ['03', 'Kürleme', 'Reçine çapraz bağlanır; C-stage sert laminat oluşur.'],
    ['04', 'Soğutma & ölçüm', 'Levha soğutulur; kalınlık, çarpıklık ve delik test edilir.'],
  ];
  steps.forEach(([no, ttl, desc], i) => {
    const ap = ep(u, 0.1 + i * 0.08, 0.28 + i * 0.08);
    const y = 266 + i * 88;
    D.panel(ctx, 1050, y, 466, 72, { fill: 'rgba(255,255,255,0.032)', stroke: withAlpha(a, 0.2), r: 12, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, no, 1068, y + 34, { size: 17, family: 'display', weight: 600, color: a, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, ttl, 1108, y + 30, { size: 14, family: 'body', weight: 700, color: '#f5f9fe', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, desc, 1108, y + 52, { size: 11.6, family: 'body', color: 'rgba(214,228,246,0.66)', alpha: 0.35 + 0.65 * ap, maxWidth: 392 });
  });
  D.panel(ctx, 1050, 622, 466, 48, { fill: 'rgba(90,215,232,0.08)', stroke: 'rgba(90,215,232,0.28)', r: 11 });
  D.text(ctx, 'Prepreg kalınlığı = üst iz ile referans düzlemi arası mesafe', 1070, 651, { size: 12, family: 'mono', weight: 600, color: b });
}

// ===========================================================================
// SAHNE 3 — İki, Dört, Altı Katman: Ne Kazanırız?
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('İki, Dört, Altı Katman: Ne Kazanırız?', 'Her ek katman maliyet ve üretim adımı ekler; karşılığında kesintisiz referans düzlemi ve yönlendirme alanı kazandırır.');
  const c = clock;

  const cards = [
    {
      title: '2 KATMAN', sub: 'En ucuz · en sade üretim', col: '#94a3b8', w50: '2,80 mm',
      layers: [
        { n: 'L1', role: 'SİNYAL', col: '#a3e635' }, { n: 'L2', role: 'SİNYAL + GND', col: '#a3e635' },
      ],
      pros: ['Tek seferde lamine', 'Hızlı prototip', 'Düşük maliyet'],
      cons: ['50 Ω iz çok geniş (1,6 mm üzerinde)', 'Dönüş yolu yolları kesintili', 'Yüksek EMI'],
    },
    {
      title: '4 KATMAN', sub: 'Sinyal – GND – PWR – Sinyal', col: a, w50: '0,33 mm', best: true,
      layers: [
        { n: 'L1', role: 'SİNYAL', col: '#a3e635' }, { n: 'L2', role: 'GND', col: '#5ad7e8' },
        { n: 'L3', role: '3V3 / PWR', col: '#fbbf24' }, { n: 'L4', role: 'SİNYAL', col: '#a3e635' },
      ],
      pros: ['Kesintisiz GND referansı', '0,2 mm prepreg ile ince 50 Ω iz', 'Düşük EMI · yaygın ve ucuz'],
      cons: ['İki lamine adımı', 'İç güç düzlemi split olabilir'],
    },
    {
      title: '6 KATMAN', sub: 'SIG – GND – SIG – PWR – SIG – GND', col: b, w50: '0,20 mm (stripline)',
      layers: [
        { n: 'L1', role: 'SİNYAL (MS)', col: '#a3e635' }, { n: 'L2', role: 'GND', col: '#5ad7e8' },
        { n: 'L3', role: 'SİNYAL (SL)', col: '#a78bfa' }, { n: 'L4', role: 'PWR', col: '#fbbf24' },
        { n: 'L5', role: 'SİNYAL (SL)', col: '#a78bfa' }, { n: 'L6', role: 'GND', col: '#5ad7e8' },
      ],
      pros: ['İki iç stripline katmanı', 'Üç kesintisiz referans düzlemi', 'Yüksek yoğunluk · BGA fanout'],
      cons: ['Daha yüksek maliyet', 'Daha karmaşık pres ve delik'],
    },
  ];
  cards.forEach((cd, i) => {
    const x = 60 + i * 503, y = 200, w = 470, h = 486;
    const ap = ep(u, 0.03 + i * 0.08, 0.25 + i * 0.08);
    const active = 0.5 + 0.5 * Math.sin(c * 1.1 - i * 0.8);
    D.panel(ctx, x, y, w, h, { fill: D.mix('#08101c', cd.col, cd.best ? 0.08 : 0.03), stroke: withAlpha(cd.col, cd.best ? 0.52 : 0.26), r: 20, alpha: 0.35 + 0.65 * ap });
    if (cd.best) {
      D.roundRect(ctx, x + w - 128, y - 12, 116, 24, 12); ctx.fillStyle = a; ctx.fill();
      D.text(ctx, 'ÖNERİLEN', x + w - 70, y + 4, { size: 10.5, family: 'mono', weight: 700, color: '#07120a', align: 'center', ls: 0.8 });
    }
    D.text(ctx, cd.title, x + 24, y + 42, { size: 25, family: 'display', weight: 600, color: '#f5f9fe', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, cd.sub, x + 24, y + 64, { size: 11.5, family: 'mono', color: withAlpha(cd.col, 0.85), alpha: 0.35 + 0.65 * ap, maxWidth: 420 });
    // izometrik mini yığın
    const n = cd.layers.length;
    const baseY = y + 290;
    let maps = [];
    cd.layers.forEach((L, k) => {
      const yy = baseY - k * (n === 2 ? 66 : n === 4 ? 38 : 28);
      const mp = P.isoSlab(ctx, x + 150, yy, 170, 70, 9, { face: L.col === '#5ad7e8' ? '#0d3a49' : L.col === '#fbbf24' ? '#4a370c' : L.col === '#a78bfa' ? '#2c2452' : '#12301b', edge: '#0a1310', stroke: withAlpha(L.col, 0.72), lw: 1.3, alpha: 0.35 + 0.65 * ep(u, 0.08 + i * 0.08 + k * 0.03, 0.26 + i * 0.08 + k * 0.03) });
      maps.push({ mp, L });
    });
    // etiketler sağda
    cd.layers.forEach((L, k) => {
      const idx = n - 1 - k;
      const ly = baseY - (n - 1 - k) * (n === 2 ? 66 : n === 4 ? 38 : 28) - 26 + 30;
      D.circle(ctx, x + 372, ly, 4.5, { fill: L.col, alpha: 0.35 + 0.65 * ap });
      D.text(ctx, `${L.n}  ${L.role}`, x + 384, ly + 4, { size: 10.5, family: 'mono', weight: 600, color: L.col === '#5ad7e8' ? '#8fe6f2' : L.col === '#fbbf24' ? '#f8cf6e' : L.col === '#a78bfa' ? '#c4b5fd' : '#c8f27e', alpha: 0.35 + 0.65 * ap });
    });
    // akan sinyal
    if (maps.length) {
      const top = maps[maps.length - 1].mp;
      const p0 = top(0.1, 0.5), p1 = top(0.9, 0.5);
      const [ax, ay] = p0, [bx2, by2] = p1;
      if (n > 2) {
        const s = mod(c * 0.32 + i * 0.21, 1);
        D.glowDot(ctx, lerp(ax, bx2, s), lerp(ay, by2, s), 3.2, '#e9ffc0', 10, 0.9);
      }
    }
    // 50 Ω genişlik rozeti
    D.panel(ctx, x + 24, y + 320, 198, 52, { fill: 'rgba(5,10,18,0.72)', stroke: withAlpha(cd.col, 0.3), r: 10 });
    D.text(ctx, '50 Ω iz genişliği', x + 38, y + 340, { size: 10, family: 'mono', color: 'rgba(206,224,244,0.56)' });
    D.text(ctx, cd.w50, x + 38, y + 360, { size: 15, family: 'mono', weight: 700, color: cd.col });
    // artı / eksi listeleri
    cd.pros.forEach((p, k) => {
      const yy = y + 398 + k * 22;
      D.text(ctx, '＋', x + 24, yy, { size: 11.5, family: 'mono', weight: 700, color: '#4ade80' });
      D.text(ctx, p, x + 42, yy, { size: 12, family: 'body', weight: 500, color: 'rgba(222,234,248,0.82)', maxWidth: 404 });
    });
    cd.cons.forEach((p, k) => {
      const yy = y + 398 + (cd.pros.length + k) * 22;
      D.text(ctx, '−', x + 24, yy, { size: 12, family: 'mono', weight: 700, color: '#fb7185' });
      D.text(ctx, p, x + 42, yy, { size: 12, family: 'body', weight: 500, color: 'rgba(214,228,246,0.62)', maxWidth: 404 });
    });
  });
  D.text(ctx, '2 katmanda 50 Ω için 2,8 mm iz gerekirken 4 katmanda 0,33 mm yeter: referans düzlemi yakınlaşınca kapasitans artar, empedans düşer.', 800, 720, { size: 12.5, family: 'mono', color: 'rgba(212,228,246,0.64)', align: 'center' });
}

// ===========================================================================
// SAHNE 4 — Dk ve Df: Hız ve Kayıp
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Dk ve Df: Hız ve Kayıp', 'Dk sinyalin hızını ve empedansını, Df ise frekanstaki kaybını belirler; ikisi de frekansla değişir.');
  const c = clock;

  // Sol üst: Dk-frekans grafiği
  D.panel(ctx, 60, 200, 720, 240, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.text(ctx, 'Dk (εr) — FR-4 vs düşük kayıplı laminat', 84, 232, { size: 12, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const gx = 110, gy = 258, gw = 620, gh = 130;
  D.axes(ctx, gx, gy, gw, gh, { xLabel: 'f (GHz)', yLabel: 'Dk', gridX: 4, gridY: 2, xTicks: [{ p: 0, l: '0,1' }, { p: 0.25, l: '1' }, { p: 0.53, l: '5' }, { p: 0.77, l: '10' }, { p: 1, l: '20' }], yTicks: [{ p: 0.08, l: '2,2' }, { p: 0.35, l: '3,4' }, { p: 0.62, l: '4,4' }], labelColor: 'rgba(214,228,246,0.55)' });
  const fLog = (p) => 0.1 * Math.pow(200, p); // 0.1..20 GHz
  const fPos = (f) => Math.log(f / 0.1) / Math.log(200);
  // Dk eğrileri
  const fr4Dk = (f) => 4.45 - 0.28 * (Math.log10(f) + 1) / 3.3 + 0.05 * Math.sin(f * 0.6);
  const lowDk = (f) => 3.35 - 0.09 * (Math.log10(f) + 1) / 3.3;
  const plotCurve = (fn, col, yMax = 5.0) => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 10;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const p = i / 120; const f = fLog(p); const val = fn(f);
      const px = gx + p * gw, py = gy + gh - (val / yMax) * gh;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke(); ctx.restore();
  };
  plotCurve(fr4Dk, '#f6b64e'); plotCurve(lowDk, a);
  const sw = mod(c * 0.035 + 0.25, 1) * 0.86 + 0.07;
  const swf = fLog(sw);
  D.line(ctx, gx + sw * gw, gy, gx + sw * gw, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 5] });
  D.glowDot(ctx, gx + sw * gw, gy + gh - (fr4Dk(swf) / 5) * gh, 4.2, '#f6b64e', 12, 1);
  D.glowDot(ctx, gx + sw * gw, gy + gh - (lowDk(swf) / 5) * gh, 4.2, a, 12, 1);
  D.text(ctx, 'FR-4 · Dk ≈ 4,3–4,5', gx + 10, gy + 18, { size: 11, family: 'mono', weight: 600, color: '#f6b64e' });
  D.text(ctx, 'düşük kayıplı · Dk ≈ 3,3', gx + 210, gy + 18, { size: 11, family: 'mono', weight: 600, color: a });

  // Sol alt: Df ve zayıflama
  D.panel(ctx, 60, 454, 720, 236, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.text(ctx, 'Df (tan δ) ve dielektrik zayıflaması', 84, 486, { size: 12, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const rows = [
    { n: 'FR-4', dk: 4.3, df: 0.02, col: '#f6b64e', alphaNow: 0.48, alpha10: 0.96 },
    { n: 'Orta kayıplı', dk: 4.0, df: 0.008, col: '#5ad7e8', alphaNow: 0.20, alpha10: 0.39 },
    { n: 'Düşük kayıplı', dk: 3.5, df: 0.003, col: a, alphaNow: 0.07, alpha10: 0.15 },
  ];
  rows.forEach((r, i) => {
    const y = 514 + i * 54;
    const ap = ep(u, 0.08 + i * 0.08, 0.26 + i * 0.08);
    D.text(ctx, r.n, 86, y + 16, { size: 12.5, family: 'mono', weight: 600, color: r.col, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, `Df ${String(r.df).replace('.', ',')}`, 214, y + 16, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.65)', alpha: 0.3 + 0.7 * ap });
    // çubuk: 5 GHz dB/inç
    const bw = (r.alphaNow / 0.5) * 300;
    D.roundRect(ctx, 330, y + 3, 300, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    ctx.save(); ctx.shadowColor = r.col; ctx.shadowBlur = 10;
    D.roundRect(ctx, 330, y + 3, Math.max(6, bw * (0.7 + 0.3 * ap)), 16, 8); ctx.fillStyle = withAlpha(r.col, 0.85); ctx.fill(); ctx.restore();
    D.text(ctx, `${String(r.alphaNow).replace('.', ',')} dB/inç @ 5 GHz`, 648, y + 16, { size: 11.5, family: 'mono', weight: 600, color: '#f4f8fd', alpha: 0.3 + 0.7 * ap });
  });
  D.text(ctx, 'α_d = π f √εr · tan δ / c   (Np/m; ×8,686 → dB/m)', 84, 682, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.82)' });

  // Sağ: formüller ve etki kartları
  D.panel(ctx, 804, 200, 736, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'DİELEKTRİĞİN İKİ SONUCU', 828, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const forms = [
    { f: 'v = c / √εr', l: 'Yayılma hızı', d: 'FR-4 (εr 4,3): 1,45×10⁸ m/s ≈ 6,9 ps/mm', col: b },
    { f: 't_pd = √εeff / c', l: 'Mikroşerit gecikmesi', d: 'εeff ≈ 3,22 → √εeff ≈ 1,795 → 5,99 ps/mm', col: a },
    { f: 'Z₀ ∝ 1 / √εr', l: 'Empedans', d: 'Dk artarsa aynı geometride empedans düşer', col: '#fbbf24' },
  ];
  forms.forEach((fm, i) => {
    const ap = ep(u, 0.06 + i * 0.08, 0.24 + i * 0.08);
    const y = 256 + i * 108;
    D.panel(ctx, 828, y, 688, 94, { fill: D.mix('#08101c', fm.col, 0.06), stroke: withAlpha(fm.col, 0.3), r: 14, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, fm.f, 848, y + 36, { size: 22, family: 'mono', weight: 600, color: fm.col, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, fm.l, 1250, y + 34, { size: 12.5, family: 'body', weight: 700, color: '#f4f8fd', align: 'right', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, fm.d, 848, y + 68, { size: 12.5, family: 'mono', color: 'rgba(218,232,248,0.72)', alpha: 0.35 + 0.65 * ap });
  });
  // alt: frekansla Df artışı mini grafiği
  D.panel(ctx, 828, 588, 688, 86, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'Frekans ↑ → Df ↑ → kayıp ↑', 848, 616, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.paragraph(ctx, 'FR-4 dielektrik kaybı: 5 GHz’de ≈ 0,48 dB/inç; 10 GHz’de ≈ 0,96 dB/inç; 20 GHz’de ≈ 1,92 dB/inç. Bu yüzden mmWave ve 112G SerDes kartlarında düşük Df’li laminat kullanılır.', 848, 636, 400, { size: 10.8, family: 'body', color: 'rgba(214,228,246,0.68)', lh: 1.38, maxLines: 3 });
  // çubuklar (sağ)
  [['5', 0.48, '#f6b64e', 0], ['10', 0.96, '#fb923c', 1], ['20', 1.92, '#fb7185', 2]].forEach(([lb, v, col, i]) => {
    const x = 1310 + i * 68;
    const h = 8 + (v / 2) * 30;
    D.roundRect(ctx, x, 656 - h, 36, h, 4); ctx.fillStyle = withAlpha(col, 0.85); ctx.fill();
    D.text(ctx, `${lb} GHz`, x + 18, 672, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
  });
}

// ===========================================================================
// SAHNE 5 — Kalınlık Bütçesi ve Tolerans
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Kalınlık Bütçesi ve Tolerans', 'Stackup bir muhasebe defteridir: bakır, prepreg, core ve maske toplandığında 1,60 mm ± %10 hedefe oturmalıdır.');
  const c = clock;

  // Sol: stackup tablosu
  D.panel(ctx, 60, 200, 720, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, '4 KATMANLI STACKUP · 1,60 mm HEDEF', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const cols = [84, 190, 350, 470, 590, 760];
  ['Katman', 'Malzeme', 'Tür', 'Kalınlık', 'Dk'].forEach((h, i) => D.text(ctx, h, cols[i], 272, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.52)', ls: 0.7 }));
  D.line(ctx, 84, 282, 760, 282, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const stack = [
    ['L1', 'Bakır folyo (1 oz)', 'İletken', '0,035 mm', '—', '#f6b64e'],
    ['L1–L2', 'Prepreg FR-4', 'Dielektrik', '0,200 mm', '4,3', '#2f8f4e'],
    ['L2–L3', 'Core FR-4', 'Dielektrik', '1,020 mm', '4,3', '#b8935a'],
    ['L3–L4', 'Prepreg FR-4', 'Dielektrik', '0,200 mm', '4,3', '#2f8f4e'],
    ['L4', 'Bakır folyo (1 oz)', 'İletken', '0,035 mm', '—', '#f6b64e'],
    ['Üst + alt', 'Lehim maskesi', 'Kaplama', '2 × 0,020 mm', '≈ 3,5', '#a3e635'],
  ];
  stack.forEach((row, i) => {
    const y = 316 + i * 40;
    const ap = ep(u, 0.06 + i * 0.05, 0.24 + i * 0.05);
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * ap;
    D.roundRect(ctx, 76, y - 20, 692, 32, 7); ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.012)'; ctx.fill();
    D.roundRect(ctx, 84, y - 14, 5, 20, 2.5); ctx.fillStyle = row[5]; ctx.fill();
    D.text(ctx, row[0], cols[0] + 14, y, { size: 12, family: 'mono', weight: 600, color: row[5] === '#b8935a' ? '#e3c48f' : row[5] });
    D.text(ctx, row[1], cols[1], y, { size: 12.2, family: 'body', weight: 500, color: '#e8f1fb' });
    D.text(ctx, row[2], cols[2], y, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.64)' });
    D.text(ctx, row[3], cols[3], y, { size: 12, family: 'mono', weight: 600, color: '#f5f9fe' });
    D.text(ctx, row[4], cols[4], y, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.8)' });
    ctx.restore();
  });
  // toplam satırı
  D.line(ctx, 84, 566, 760, 566, { color: 'rgba(255,255,255,0.18)', lw: 1.4 });
  D.text(ctx, 'TOPLAM', 84, 598, { size: 12, family: 'mono', weight: 700, color: a, ls: 1 });
  D.text(ctx, '0,14 + 0,40 + 1,02 + 0,04 = 1,60 mm', 190, 598, { size: 13, family: 'mono', weight: 500, color: 'rgba(236,244,254,0.88)' });
  D.text(ctx, 'Hedef 1,60 mm · tolerans ± %10 → 1,44 – 1,76 mm', 84, 630, { size: 12, family: 'body', color: 'rgba(214,228,246,0.62)' });

  // Orta: yığılmış kalınlık çubuğu (animasyonlu)
  D.panel(ctx, 804, 200, 380, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'KALINLIK BÜTÇESİ', 828, 236, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.3 });
  const bx = 880, bw = 86, bBot = 590, scale = 190 / 1.6;
  const segs = [
    { h: 0.035, col: '#f6b64e', l: 'L1 0,035' }, { h: 0.2, col: '#2f8f4e', l: 'PP 0,20' },
    { h: 1.02, col: '#b8935a', l: 'Core 1,02' }, { h: 0.2, col: '#2f8f4e', l: 'PP 0,20' },
    { h: 0.035, col: '#f6b64e', l: 'L4 0,035' }, { h: 0.04, col: '#3f6b4a', l: 'Maske 0,04' },
  ];
  let yy = bBot;
  const grow = 0.45 + 0.55 * ep(u, 0.05, 0.45);
  segs.forEach((s, i) => {
    const h = s.h * scale * grow;
    D.roundRect(ctx, bx, yy - h, bw, Math.max(2, h), 2); ctx.fillStyle = s.col; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1; ctx.stroke();
    // etiket
    const midY = yy - h / 2;
    if (h > 14) D.text(ctx, s.l, bx + bw + 12, midY + 4, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(s.col === '#b8935a' ? '#e3c48f' : s.col, 0.9) });
    else D.text(ctx, s.l, bx + bw + 12, yy - 2, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.5)' });
    yy -= h;
  });
  // hedef çizgisi
  const targetY = bBot - 1.6 * scale;
  D.line(ctx, bx - 22, targetY, bx + bw + 130, targetY, { color: withAlpha(b, 0.6), lw: 1.2, dash: [5, 5] });
  D.text(ctx, '1,60 mm', bx - 26, targetY - 6, { size: 11, family: 'mono', weight: 600, color: b, align: 'right' });
  P.dimBar(ctx, bx - 14, bx - 14, bBot, '', { color: 'transparent' });
  // tolerans bandı
  const tolTop = bBot - 1.76 * scale, tolBot = bBot - 1.44 * scale;
  D.line(ctx, 828, tolTop, 860, tolTop, { color: 'rgba(214,228,246,0.4)', lw: 1.2 });
  D.line(ctx, 828, tolBot, 860, tolBot, { color: 'rgba(214,228,246,0.4)', lw: 1.2 });
  D.text(ctx, '1,76', 826, tolTop + 4, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
  D.text(ctx, '1,44', 826, tolBot + 4, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
  D.text(ctx, '± %10 bant', 880, 636, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.68)', align: 'center' });

  // Sağ: fotoğraf
  D.photoCard(ctx, 'img/history/fab-plating.webp', 1204, 200, 336, 214, {
    t: c, accent: '#f6b64e', badge: 'ÜRETİM HATTI', caption: 'Bakır elektrokaplama makinesi · Swoolverton, CC BY-SA 3.0', r: 16, alignY: 0.45,
  });
  D.panel(ctx, 1204, 430, 336, 176, { fill: 'rgba(8,14,25,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'TOLERANS NOTU', 1222, 458, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.paragraph(ctx, 'Pres sırasında reçine akışı dielektrik kalınlığı ±%5–10 kaydırabilir. Kontrollü empedans isteniyorsa kuplonla TDR ölçümü ve üretici stackup onayı şarttır.', 1222, 480, 300, { size: 11.8, color: 'rgba(218,232,248,0.78)', lh: 1.5, maxLines: 5 });
  // kalınlık animasyonlu çubuk
  const fill = 0.5 + 0.5 * Math.sin(c * 1.3);
  D.roundRect(ctx, 1222, 578, 300, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, 1222, 578, 300 * (0.4 + 0.6 * fill), 6, 3); ctx.fillStyle = withAlpha(b, 0.8); ctx.fill();
  D.text(ctx, '1,60 mm ± %10', 1222, 600, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
