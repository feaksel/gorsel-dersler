// Lab 05 — DO-160G / MIL-STD-461G Profil Seçici (eğitim amaçlı özet)
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSeg, readoutHtml, labTip, bindSeg, setRO } from './common.js';

const ACC = '#ff6b6b', ACC2 = '#ffb347', CYAN = '#38bdf8', GREEN = '#6ee7a8', AMBER = '#fbbf24';

// MIL-STD-461G Tablo V (platform matrisi): A = uygulanır, L = sınırlı, S = tedarik şartnamesinde belirtilir, — = uygulanmaz
const MIL_TESTS = ['CE101', 'CE102', 'CE106', 'CS101', 'CS103', 'CS104', 'CS105', 'CS109', 'CS114', 'CS115', 'CS116', 'CS117', 'CS118', 'RE101', 'RE102', 'RE103', 'RS101', 'RS103', 'RS105'];
const MIL_ROWS = {
  'ticari': null,
  'askeri-ucak': { l: 'Askeri uçak (Hava Kuvvetleri)', v: ['—', 'A', 'L', 'A', 'S', 'S', 'S', '—', 'A', 'A', 'A', 'L', 'A', '—', 'A', 'L', '—', 'A', '—'] },
  'gemi': { l: 'Yüzey gemisi', v: ['A', 'A', 'L', 'A', 'S', 'L', 'S', 'L', 'A', 'S', 'A', 'L', 'S', 'A', 'A', 'L', 'L', 'A', 'L'] },
  'kara': { l: 'Kara aracı (Kara Kuvvetleri)', v: ['—', 'A', 'L', 'A', 'S', 'S', 'S', '—', 'A', 'A', 'A', 'S', 'A', '—', 'A', 'L', 'L', 'A', '—'] },
  'uzay': { l: 'Uzay aracı / fırlatma aracı', v: ['—', 'A', 'L', 'A', 'S', 'S', 'S', '—', 'A', 'A', 'A', 'L', '—', '—', 'A', 'L', '—', 'A', '—'] },
};
const MIL_DESC = {
  CE101: 'İletim emisyonu, güç hatları (30 Hz–10 kHz)',
  CE102: 'İletim emisyonu, güç hatları (10 kHz–10 MHz)',
  CE106: 'İletim emisyonu, anten portu (10 kHz–40 GHz)',
  CS101: 'İletim bağışıklığı, güç hatları (30 Hz–150 kHz)',
  CS103: 'Anten portu intermodülasyon',
  CS104: 'Anten portu istenmeyen sinyal reddi',
  CS105: 'Anten portu çapraz modülasyon',
  CS109: 'Gövde akımı bağışıklığı (60 Hz–100 kHz)',
  CS114: 'Toplu kablo enjeksiyonu (10 kHz–200 MHz)',
  CS115: 'Toplu kablo darbe uyarması',
  CS116: 'Sönümlü sinüzoidal geçiciler (10 kHz–100 MHz)',
  CS117: 'Yıldırım kaynaklı geçiciler',
  CS118: 'Personel kaynaklı ESD',
  RE101: 'Işıma emisyonu, manyetik alan (30 Hz–100 kHz)',
  RE102: 'Işıma emisyonu, elektrik alan (10 kHz–18 GHz)',
  RE103: 'Işıma emisyonu, anten harmonikleri',
  RS101: 'Işıma bağışıklığı, manyetik alan (30 Hz–100 kHz)',
  RS103: 'Işıma bağışıklığı, elektrik alan (10 kHz–40 GHz)',
  RS105: 'Işıma bağışıklığı, geçici EM alan',
};

// DO-160G ilgili bölümler (eğitim amaçlı özet)
const DO_SECS = [
  { n: '15', t: 'Manyetik etki' },
  { n: '16', t: 'Güç girişi' },
  { n: '17', t: 'Gerilim darbesi' },
  { n: '18', t: 'Ses frek. iletim bağışıklığı' },
  { n: '19', t: 'Endüklenen sinyal bağışıklığı' },
  { n: '20', t: 'RF bağışıklığı (ışıma + iletim)' },
  { n: '21', t: 'RF emisyonu (ışıma + iletim)' },
  { n: '22', t: 'Yıldırım endüklenen geçiciler' },
  { n: '25', t: 'Elektrostatik deşarj (15 kV hava)' },
];
const LOCS = [
  { v: 'dis', l: 'Dış gövde / anten görüşü', cat: 'H', note: 'Alıcı antenin doğrudan görüşünde; en sıkı emisyon profili adayı.' },
  { v: 'kabin', l: 'Kokpit / kabin', cat: 'M', note: 'Pencere gibi elektromanyetik açıklıklar önemli, anten doğrudan görüşte değil.' },
  { v: 'bay', l: 'Elektronik bölme', cat: 'L', note: 'Antenlerden ve açıklıklardan uzak; tipik aviyonik bölme.' },
  { v: 'anten', l: 'HF/VHF/GPS anteni yanı', cat: 'P/Q', note: 'Antene çok yakın; P ve Q kategorileri özel koruma ister.' },
];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="DO-160G ve MIL-STD-461G profil seçici"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('s-plat', 'Platform / kurulum', [{ v: 'ticari', l: 'Ticari uçak' }, { v: 'askeri-ucak', l: 'Askeri uçak' }, { v: 'gemi', l: 'Yüzey gemisi' }, { v: 'kara', l: 'Kara aracı' }, { v: 'uzay', l: 'Uzay aracı' }], 'ticari')}
      ${ctlSeg('s-loc', 'Ekipman konumu (hava aracı)', LOCS.map((l) => ({ v: l.v, l: l.l })), 'kabin')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-do21', l: 'DO-160G Böl. 21 kategori', big: true },
        { id: 'ro-mil', l: 'MIL-STD-461G zorunlu (A)' },
        { id: 'ro-mils', l: 'Şartnameye bağlı (S)' },
        { id: 'ro-mill', l: 'Sınırlı (L)' },
        { id: 'ro-focus', l: 'Önerilen odak' },
        { id: 'ro-note', l: 'Not' },
      ])}
    </div>
    <div class="lab-tip"><strong>Eğitim amaçlı özet.</strong> Bu karttaki bölüm/kategori ve test listeleri DO-160G (2010) ve MIL-STD-461G (2015) açık kaynak özetlerine dayanır. Resmî test planı; uygulanacak sürüm, platform, kurulum ve tedarik şartnamesine göre yetkili kuruluşlarca belirlenir. “Geçer” iddiası içermez.</div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { plat: 'ticari', loc: 'kabin' };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  bindSeg(root, 's-plat', state, 'plat', () => {}, (v) => v, (v) => ({ 'ticari': 'Ticari uçak', 'askeri-ucak': 'Askeri uçak', 'gemi': 'Yüzey gemisi', 'kara': 'Kara aracı', 'uzay': 'Uzay aracı' }[v] || ''));
  bindSeg(root, 's-loc', state, 'loc', () => {}, (v) => v, (v) => (LOCS.find((l) => l.v === v) || {}).l || '');

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const isAirPlat = state.plat === 'ticari' || state.plat === 'askeri-ucak';
    const loc = LOCS.find((l) => l.v === state.loc) || LOCS[1];
    const row = MIL_ROWS[state.plat];
    const milVals = row ? row.v : null;
    const countA = milVals ? milVals.filter((x) => x === 'A').length : 0;
    const countS = milVals ? milVals.filter((x) => x === 'S').length : 0;
    const countL = milVals ? milVals.filter((x) => x === 'L').length : 0;

    ro('ro-do21', isAirPlat ? `Kategori ${loc.cat}` : '— (hava aracı değil)');
    ro('ro-mil', row ? `${countA} / ${milVals.length}` : 'Uygulanmaz');
    ro('ro-mils', row ? `${countS}` : '—');
    ro('ro-mill', row ? `${countL}` : '—');
    ro('ro-focus', isAirPlat ? `Böl. 21 ${loc.cat} · Böl. 20 · Böl. 22 · Böl. 25` : (row ? 'MIL-STD-461G matrisi + sektörel standart' : 'DO-160G Böl. 20/21'));
    ro('ro-note', state.plat === 'ticari' ? 'Sivil havacılık: DO-160G + FAA/EASA; MIL-STD uygulanmaz.' : (isAirPlat ? 'Askeri hava aracı: tedarik şartnamesi + DO-160G birlikte.' : 'Askeri platform: MIL-STD-461G matrisi belirleyicidir.'));

    // ================= SOL: PLATFORM GÖRSELİ =================
    const L = { x: 24, y: 18, w: 470, h: 484 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'PLATFORM & KONUM — ELEKTROMANYETİK ORTAM', L.x + 22, L.y + 27, { size: 10.6, family: 'mono', weight: 600, color: ACC, ls: 1.0 });

    const cx = L.x + 200, cy = L.y + 196;
    // Radar/anten yayları (animasyonlu)
    const arcs = (ax, ay, col) => {
      for (let k = 0; k < 3; k++) {
        const ph = D.mod(t * 0.5 + k / 3, 1);
        const rr = 20 + ph * 96;
        ctx.save(); ctx.globalAlpha = (1 - ph) * 0.55; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.shadowColor = col; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(ax, ay, rr, -0.65, 0.65); ctx.stroke(); ctx.restore();
      }
    };

    if (isAirPlat) {
      // Uçak silueti
      ctx.save(); ctx.translate(cx, cy);
      const body = 'M-155 0 C-140 -16 -70 -26 20 -24 L78 -22 L118 -64 L142 -62 L122 -18 L150 -12 L158 0 L150 12 L122 18 L142 62 L118 64 L78 22 L20 24 C-70 26 -140 16 -155 0 Z';
      const g = ctx.createLinearGradient(-150, -60, 150, 60); g.addColorStop(0, 'rgba(190,205,230,0.22)'); g.addColorStop(1, 'rgba(120,140,180,0.1)');
      ctx.fillStyle = g; ctx.fill(new Path2D(body)); ctx.strokeStyle = D.withAlpha(ACC2, 0.8); ctx.lineWidth = 2.2; ctx.stroke(new Path2D(body));
      ctx.restore();
      // Antenler
      const antX = cx + 92, antY = cy - 18;
      D.line(ctx, antX, antY, antX, antY - 30, { color: ACC, lw: 2.6 });
      D.glowDot(ctx, antX, antY - 30, 4, ACC, 14, 0.9);
      arcs(antX, antY - 30, ACC);
      // Konum noktaları
      const zones = [
        { v: 'dis', x: cx + 132, y: cy, l: 'H' },
        { v: 'kabin', x: cx - 60, y: cy - 12, l: 'M' },
        { v: 'bay', x: cx - 126, y: cy + 6, l: 'L' },
        { v: 'anten', x: cx + 76, y: cy - 36, l: 'P/Q' },
      ];
      zones.forEach((z) => {
        const on = state.loc === z.v;
        if (on) D.circle(ctx, z.x, z.y, 15, { fill: D.withAlpha(ACC, 0.2), stroke: ACC, lw: 2 });
        D.tag(ctx, z.x, z.y, z.l, { color: on ? '#fff' : 'rgba(224,234,248,0.75)', bg: on ? D.withAlpha(ACC, 0.85) : 'rgba(8,13,24,0.85)', border: on ? ACC : 'rgba(255,255,255,0.15)', size: 10, align: 'center', weight: 700 });
      });
      D.text(ctx, loc.note, L.x + 24, L.y + 322, { size: 11.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.72)' });
    } else if (state.plat === 'gemi') {
      // Gemi silueti + dalga çizgileri
      const w = 250;
      D.polygon(ctx, [[cx - w / 2, cy + 16], [cx + w / 2, cy + 16], [cx + w / 2 - 34, cy + 58], [cx - w / 2 + 26, cy + 58]], { fill: 'rgba(160,180,215,0.16)', stroke: D.withAlpha(ACC2, 0.8), lw: 2.2 });
      D.polygon(ctx, [[cx - 50, cy - 16], [cx + 60, cy - 16], [cx + 70, cy + 16], [cx - 60, cy + 16]], { fill: 'rgba(160,180,215,0.18)', stroke: D.withAlpha(ACC2, 0.8), lw: 2 });
      D.line(ctx, cx - 10, cy - 16, cx - 10, cy - 78, { color: D.withAlpha(ACC2, 0.8), lw: 2.4 });
      D.line(ctx, cx + 22, cy - 16, cx + 22, cy - 60, { color: D.withAlpha(ACC2, 0.8), lw: 2.2 });
      D.glowDot(ctx, cx - 10, cy - 78, 4, ACC, 14, 0.9);
      arcs(cx - 10, cy - 78, ACC);
      for (let i = 0; i < 2; i++) {
        D.plot(ctx, (s) => Math.sin(s * D.TAU * 2 + t * 1.6 + i) * 0.5, { x: cx - w / 2 - 10, y: cy + 84 + i * 14, w: w + 20, amp: 6, color: D.withAlpha(CYAN, 0.4), lw: 1.8, samples: 100 });
      }
      D.text(ctx, 'Yüzey gemisi: gövde akımı (CS109), iletim ve ışıma testleri öne çıkar.', L.x + 24, L.y + 322, { size: 11.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.72)' });
    } else if (state.plat === 'kara') {
      // Kara aracı silueti
      D.roundRect(ctx, cx - 108, cy - 34, 216, 62, 10); ctx.fillStyle = 'rgba(160,180,215,0.16)'; ctx.fill(); ctx.strokeStyle = D.withAlpha(ACC2, 0.8); ctx.lineWidth = 2.2; ctx.stroke();
      D.roundRect(ctx, cx - 64, cy - 68, 110, 36, 8); ctx.fillStyle = 'rgba(160,180,215,0.16)'; ctx.fill(); ctx.stroke();
      D.circle(ctx, cx - 64, cy + 32, 17, { fill: 'rgba(10,14,24,0.9)', stroke: D.withAlpha(ACC2, 0.8), lw: 2 });
      D.circle(ctx, cx + 64, cy + 32, 17, { fill: 'rgba(10,14,24,0.9)', stroke: D.withAlpha(ACC2, 0.8), lw: 2 });
      D.line(ctx, cx + 92, cy - 34, cx + 92, cy - 92, { color: ACC, lw: 2.6 });
      D.glowDot(ctx, cx + 92, cy - 92, 4, ACC, 14, 0.9); arcs(cx + 92, cy - 92, ACC);
      D.text(ctx, 'Kara aracı: geniş EMI ortamı; MIL-STD-461G matrisi ve sektörel standartlar birlikte değerlendirilir.', L.x + 24, L.y + 322, { size: 11.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.72)' });
    } else {
      // Uzay aracı + güneş panelleri
      D.roundRect(ctx, cx - 32, cy - 40, 64, 80, 8); ctx.fillStyle = 'rgba(160,180,215,0.16)'; ctx.fill(); ctx.strokeStyle = D.withAlpha(ACC2, 0.8); ctx.lineWidth = 2.2; ctx.stroke();
      [-1, 1].forEach((sgn) => {
        D.line(ctx, cx + sgn * 32, cy, cx + sgn * 74, cy, { color: D.withAlpha(ACC2, 0.7), lw: 2 });
        ctx.save(); ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.strokeStyle = D.withAlpha(CYAN, 0.7); ctx.lineWidth = 1.6;
        ctx.fillRect(cx + (sgn > 0 ? 74 : -148), cy - 26, 74, 52); ctx.strokeRect(cx + (sgn > 0 ? 74 : -148), cy - 26, 74, 52);
        ctx.restore();
        for (let i = 1; i < 3; i++) D.line(ctx, cx + (sgn > 0 ? 74 : -148) + i * 24.7, cy - 26, cx + (sgn > 0 ? 74 : -148) + i * 24.7, cy + 26, { color: D.withAlpha(CYAN, 0.25), lw: 1 });
      });
      D.line(ctx, cx, cy - 40, cx, cy - 74, { color: ACC, lw: 2.4 }); D.glowDot(ctx, cx, cy - 74, 4, ACC, 14, 0.9); arcs(cx, cy - 74, ACC);
      D.text(ctx, 'Uzay aracı: fırlatma ve yörünge ortamı; MIL-STD-461G’de uzay platformu satırı esas alınır.', L.x + 24, L.y + 322, { size: 11.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.72)' });
    }

    // Alt: DO-160G seçili özet kartı (sol)
    D.panel(ctx, L.x + 22, L.y + 350, L.w - 44, 114, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, 'DO-160G ODAK — HAVA ARACI', L.x + 38, L.y + 374, { size: 9.8, family: 'mono', weight: 600, color: ACC2, ls: 1.1 });
    if (isAirPlat) {
      D.text(ctx, `Böl. 21 emisyon kategorisi: ${loc.cat}`, L.x + 38, L.y + 400, { size: 15.5, family: 'display', weight: 600, color: '#f5f8fd' });
      D.text(ctx, 'Böl. 20 RF bağışıklığı · Böl. 22 yıldırım (A–M, seviye 1–5) · Böl. 25 ESD (15 kV hava)', L.x + 38, L.y + 424, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.72)', maxWidth: L.w - 76 });
      D.text(ctx, 'Böl. 16 güç girişi · Böl. 17 gerilim darbesi · Böl. 18/19 iletim & endüksiyon bağışıklığı', L.x + 38, L.y + 444, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.55)', maxWidth: L.w - 76 });
    } else {
      D.text(ctx, 'Hava aracı değil: DO-160G uygulanmaz', L.x + 38, L.y + 402, { size: 15.5, family: 'display', weight: 600, color: '#f5f8fd' });
      D.text(ctx, 'Askeri kara/gemi/uzay platformları için MIL-STD-461G ve ilgili sektörel standartlar kullanılır.', L.x + 38, L.y + 428, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.72)', maxWidth: L.w - 76, maxLines: 2 });
    }

    // ================= SAĞ: TEST KARTLARI =================
    const R = { x: 510, y: 18, w: 746, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });

    // Üst: DO-160G bölümleri
    D.text(ctx, 'DO-160G — İLGİLİ BÖLÜMLER (ÖZET)', R.x + 22, R.y + 27, { size: 10.8, family: 'mono', weight: 600, color: ACC2, ls: 1.2 });
    const activeSecs = isAirPlat ? new Set(['15', '16', '17', '18', '19', '20', '21', '22', '25']) : new Set();
    DO_SECS.forEach((s, i) => {
      const col = i % 3, rowI = Math.floor(i / 3);
      const bx = R.x + 22 + col * 238, by = R.y + 44 + rowI * 38;
      const on = activeSecs.has(s.n);
      const hot = on && (s.n === '21' || s.n === '20' || s.n === '22' || s.n === '25');
      D.panel(ctx, bx, by, 230, 32, { fill: on ? D.withAlpha(hot ? ACC : ACC2, hot ? 0.14 : 0.07) : 'rgba(255,255,255,0.02)', stroke: on ? D.withAlpha(hot ? ACC : ACC2, hot ? 0.5 : 0.25) : 'rgba(255,255,255,0.06)', r: 9 });
      D.text(ctx, `Böl. ${s.n}`, bx + 10, by + 21, { size: 11.2, family: 'mono', weight: 700, color: on ? (hot ? ACC : ACC2) : 'rgba(200,216,240,0.35)' });
      D.text(ctx, s.t, bx + 62, by + 21, { size: 10.2, family: 'body', weight: 500, color: on ? 'rgba(236,244,253,0.9)' : 'rgba(200,216,240,0.3)', maxWidth: 160 });
    });

    // Orta: MIL-STD-461G matrisi
    D.line(ctx, R.x + 22, R.y + 172, R.x + R.w - 22, R.y + 172, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'MIL-STD-461G — TEST MATRİSİ (TABLO V ÖZETİ)', R.x + 22, R.y + 196, { size: 10.8, family: 'mono', weight: 600, color: ACC, ls: 1.2 });
    if (row) {
      D.text(ctx, row.l, R.x + R.w - 22, R.y + 196, { size: 11, family: 'mono', weight: 600, color: 'rgba(236,244,253,0.8)', align: 'right' });
      const cols = 7, cw = (R.w - 44 - (cols - 1) * 6) / cols, chH = 38;
      MIL_TESTS.forEach((code, i) => {
        const col = i % cols, rowI = Math.floor(i / cols);
        const bx = R.x + 22 + col * (cw + 6), by = R.y + 210 + rowI * (chH + 6) + (i >= 14 ? 8 : 0);
        const v = milVals[i];
        const colmap = { A: GREEN, L: AMBER, S: CYAN, '—': 'rgba(180,196,220,0.35)' };
        const c = colmap[v] || 'rgba(180,196,220,0.35)';
        D.panel(ctx, bx, by, cw, chH, { fill: v === 'A' ? D.withAlpha(GREEN, 0.11) : v === 'L' ? D.withAlpha(AMBER, 0.08) : v === 'S' ? D.withAlpha(CYAN, 0.08) : 'rgba(255,255,255,0.018)', stroke: D.withAlpha(c, v === '—' ? 0.16 : 0.42), r: 8 });
        D.text(ctx, code, bx + 8, by + 16, { size: 11.2, family: 'mono', weight: 700, color: v === '—' ? 'rgba(200,216,240,0.4)' : c });
        D.text(ctx, v, bx + cw - 8, by + 16, { size: 10.6, family: 'mono', weight: 700, color: c, align: 'right' });
        const short = { A: 'uygulanır', L: 'sınırlı', S: 'şartname', '—': 'yok' }[v];
        D.text(ctx, short, bx + 8, by + 30, { size: 9.2, family: 'mono', color: 'rgba(210,224,244,0.5)' });
      });
      // Lejant + sayım
      const ly = R.y + 434;
      D.text(ctx, `A: ${countA} zorunlu  ·  S: ${countS} şartnameye bağlı  ·  L: ${countL} sınırlı`, R.x + 22, ly, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(236,244,253,0.82)' });
      const hotTests = row.v.map((v, i) => (v === 'A' ? MIL_TESTS[i] : null)).filter(Boolean).slice(0, 8).join(' · ');
      D.text(ctx, `Zorunlu örnekler: ${hotTests}`, R.x + 22, ly + 18, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    } else {
      D.panel(ctx, R.x + 22, R.y + 212, R.w - 44, 132, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
      D.text(ctx, 'Ticari havacılıkta MIL-STD-461G uygulanmaz', R.x + 42, R.y + 250, { size: 17, family: 'display', weight: 600, color: '#f5f8fd' });
      D.paragraph(ctx, 'Sivil hava aracı ekipmanı RTCA DO-160G (Avrupa’da EUROCAE ED-14G) ve FAA/EASA uygunluk gereklerine göre test edilir. MIL-STD-461G askeri platformların tedarik şartnamelerinde istenir.', R.x + 42, R.y + 278, R.w - 100, { size: 12.4, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.55, maxLines: 3 });
      // Bilgi kutuları
      const info = [
        ['Böl. 21', 'RF emisyonu; kategori konuma göre L/M/H/P/Q'],
        ['Böl. 20', 'RF bağışıklığı; ışıma + iletim, kategori harfleri'],
        ['Böl. 22', 'Yıldırım: pin + kablo demeti, dalga setleri A–M, seviye 1–5'],
        ['Böl. 25', 'ESD: 15 kV hava deşarjı (Kategori A)'],
      ];
      info.forEach(([a, b], i) => {
        const bx = R.x + 22 + (i % 2) * 352, by = R.y + 362 + Math.floor(i / 2) * 48;
        D.panel(ctx, bx, by, 344, 40, { fill: D.withAlpha(ACC2, 0.06), stroke: D.withAlpha(ACC2, 0.22), r: 9 });
        D.text(ctx, a, bx + 12, by + 25, { size: 11.2, family: 'mono', weight: 700, color: ACC2 });
        D.text(ctx, b, bx + 68, by + 25, { size: 10.2, family: 'body', weight: 500, color: 'rgba(236,244,253,0.86)', maxWidth: 266 });
      });
    }
    // alt bilgi çizgisi (askeri platformda MIL test açıklaması)
    if (row) {
      D.text(ctx, 'A = uygulanır · L = sınırlı (ilgili paragrafa bak) · S = tedarik şartnamesinde belirtilir', R.x + 22, R.y + 474, { size: 9.4, family: 'mono', color: 'rgba(196,214,239,0.48)' });
    } else {
      D.text(ctx, 'Kaynak özetleri: RTCA DO-160G (2010), EUROCAE ED-14G; eğitim amaçlıdır.', R.x + 22, R.y + 474, { size: 9.6, family: 'mono', color: 'rgba(196,214,239,0.48)' });
    }
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
