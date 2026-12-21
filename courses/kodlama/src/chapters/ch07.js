// Bölüm 07 — LDPC Kodları (5 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, drawMatrix, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';
import { H_REG, H_SYS, G_SYS, VAR_ADJ, CHECK_ADJ, ldpcEncode, ldpcDecodeBP, awgnLlrFromBits, makeRng } from '../labs/cores/ldpc.js';

const { appear } = D;
const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#34d399';

function findCycle6() {
  for (let v1 = 0; v1 < 20; v1++) {
    for (const c1 of VAR_ADJ[v1]) {
      for (const v2 of CHECK_ADJ[c1]) {
        if (v2 === v1) continue;
        for (const c2 of VAR_ADJ[v2]) {
          if (c2 === c1) continue;
          for (const v3 of CHECK_ADJ[c2]) {
            if (v3 === v1 || v3 === v2) continue;
            for (const c3 of VAR_ADJ[v3]) {
              if (c3 !== c2 && c3 !== c1 && VAR_ADJ[v1].includes(c3)) return { vars: [v1, v2, v3], checks: [c1, c2, c3] };
            }
          }
        }
      }
    }
  }
  return { vars: [0, 0, 0], checks: [0, 0, 0] };
}
const CYCLE = findCycle6();

let ldpcDemo = null;
function getDemo() {
  if (ldpcDemo) return ldpcDemo;
  const msg = [1, 1, 0, 0, 1, 0, 1, 0];
  const cw = ldpcEncode(msg);
  const R = 8 / 20, gamma = Math.pow(10, 3.5 / 10);
  const sigma = Math.sqrt(1 / (2 * R * gamma));
  const rng = makeRng(4242);
  const llr = awgnLlrFromBits(cw, sigma, rng);
  const dec = ldpcDecodeBP(llr, { maxIter: 24, mode: 'sum-product' });
  ldpcDemo = { msg, cw, llr, dec };
  return ldpcDemo;
}

// ---------- Sahne 1: Gallager'ın Fikri ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Gallager’ın Otuz Yıl Bekleyen Fikri', '1960: Gallager seyrek H matrisi ve yinelemeli mesaj geçişini yazdı. Bilgisayarlar güçlenince 1996’da LDPC yeniden doğdu.');
  const L = { x: 52, y: 170, w: 900, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'FİKRİN YOLCULUĞU — 1960’TAN 2001’E', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  // arka planda seyrek matris
  const gx0 = L.x + 30, gy0 = L.y + 54;
  const scan = Math.floor((t * 30) % 20);
  for (let r = 0; r < 12; r++) for (let c = 0; c < 20; c++) {
    const v = H_SYS[r][c];
    const x = gx0 + c * 19, y = gy0 + r * 14;
    D.circle(ctx, x, y, v ? 2.4 : 0.7, { fill: v ? withAlpha((r + c) % 3 === 0 ? a : b, 0.35) : 'rgba(255,255,255,0.06)' });
  }
  // zaman çizgisi
  const ty = L.y + 268, tx0 = L.x + 74, tx1 = L.x + L.w - 54;
  D.line(ctx, tx0, ty, tx1, ty, { color: 'rgba(255,255,255,0.16)', lw: 3 });
  // "karanlık dönem" tonu
  D.roundRect(ctx, tx0 + (tx1 - tx0) * 0.32, ty - 8, (tx1 - tx0) * 0.42, 16, 8); ctx.fillStyle = withAlpha(RO, 0.16); ctx.fill();
  text(ctx, '≈ 30 yıl sessizlik: hesap gücü yok', tx0 + (tx1 - tx0) * 0.53, ty + 46, { size: 11, family: 'mono', color: withAlpha(RO, 0.9), align: 'center' });
  const nodes = [
    { p: 0.06, yr: '1960', t1: 'MIT doktora tezi', t2: 'Gallager: LDPC kodları, seyrek H, mesaj geçişi', c: a },
    { p: 0.5, yr: '1996', t1: 'MacKay & Neal', t2: 'Turbo kodların sırrı LDPC’de saklı', c: b },
    { p: 0.72, yr: '1996', t1: 'Sipser & Spielman', t2: 'Genişleme grafikleriyle analiz', c: VI },
    { p: 0.94, yr: '2001', t1: 'Düzensiz LDPC', t2: 'Richardson, Shokrollahi, Urbanke', c: AM },
  ];
  const cur = mod(t * 0.07, 1);
  nodes.forEach((nd) => {
    const x = tx0 + nd.p * (tx1 - tx0);
    const on = Math.abs(cur - nd.p) < 0.07;
    D.circle(ctx, x, ty, on ? 15 : 11, { fill: on ? withAlpha(nd.c, 0.4) : 'rgba(8,15,27,0.96)', stroke: withAlpha(nd.c, 0.85), lw: 2 });
    D.circle(ctx, x, ty, 4.5, { fill: nd.c });
    text(ctx, nd.yr, x, ty - 34, { size: 22, family: 'display', weight: 600, color: on ? '#fff' : nd.c, align: 'center' });
    text(ctx, nd.t1, x, ty + 62, { size: 12, family: 'display', weight: 600, color: '#f4f9fe', align: 'center' });
    D.paragraph(ctx, nd.t2, x - 82, ty + 80, 164, { size: 10.2, family: 'body', color: 'rgba(214,228,246,0.64)', align: 'center', lh: 1.34, maxLines: 2 });
  });
  flowDots(ctx, (s) => [tx0 + s * (tx1 - tx0), ty], t, { count: 4, speed: 0.1, color: AM, r: 2.4 });
  // alt bilgi
  D.roundRect(ctx, L.x + 34, L.y + 446, L.w - 68, 104, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'NEDEN SEYREK?  H matrisi neredeyse tamamen sıfır: her sütun 3, her satır 5 bir (düzenli (3,5) tasarım).', L.x + 52, L.y + 476, { size: 12.6, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'Az sayıda kenar → inanç yayılımı yinelemesi hızlı ve yerel; uzun döngüler → bilgi birkaç turda tüm kod boyunca yayılır.', L.x + 52, L.y + 502, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.68)' });
  text(ctx, 'Gallager ayrıca sum-product çözücüsünü de tanımladı: 1960’ta kâğıt üstünde kalan fikir, 1996’da Shannon sınırına en yakın kod oldu.', L.x + 52, L.y + 528, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ: foto + alıntı
  const R = { x: 976, y: 170, w: 572, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/gallager.webp', R.x + 22, R.y + 22, R.w - 44, 250, {
    accent: a, t, badge: 'ARŞİV · GALLAGER', caption: 'Robert G. Gallager (Foto: Wikimedia Commons · CC BY)',
  });
  text(ctx, 'ROBERT G. GALLAGER', R.x + 24, R.y + 300, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.paragraph(ctx, 'MIT’de doktora öğrencisiyken (1960) ve yayımladığı “Low-Density Parity-Check Codes” (1962) çalışmasıyla kodlamayı olasılıksal grafik modellerle buluşturdu. Aynı yıl Shannon’la aynı üniversitede öğrenciydi; otuz yıl sonra fikri bilişim çağının temel kodu oldu.', R.x + 24, R.y + 322, R.w - 48, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.5, maxLines: 5 });
  D.roundRect(ctx, R.x + 24, R.y + 438, R.w - 48, 112, 14); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'KİLİT DENKLEM', R.x + 40, R.y + 462, { size: 10, family: 'mono', weight: 600, color: b, ls: 1 });
  text(ctx, 'H · cᵀ = 0   ve   c = m·G', R.x + 40, R.y + 490, { size: 16, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'seyrek H → seyrek çizge → yerel mesaj güncellemesi', R.x + 40, R.y + 518, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.68)' });
}

// ---------- Sahne 2: H Matrisi ve Tanner Çizgesi ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('H Matrisi ve Tanner Çizgesi', '20 değişken düğümü, 12 denetim düğümü, 60 kenar. Her sütun 3, her satır 5 bir; dörtgen yok, en kısa döngü 6.');
  const L = { x: 52, y: 170, w: 530, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SEYREK H MATRİSİ (12×20)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'dv = 3 · dc = 5 · 60 bir', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  const cs = 15, cg = 3.2;
  const mX = L.x + 52, mY = L.y + 62;
  const hlCol = Math.floor((t * 2.4) % 20);
  for (let r = 0; r < 12; r++) for (let c = 0; c < 20; c++) {
    const v = H_SYS[r][c];
    const x = mX + c * (cs + cg), y = mY + r * (cs + cg);
    if (v) {
      D.roundRect(ctx, x, y, cs, cs, 3);
      ctx.fillStyle = withAlpha(c === hlCol ? AM : (c < 8 ? MINT : CY), c === hlCol ? 0.95 : 0.72); ctx.fill();
    } else {
      D.roundRect(ctx, x, y, cs, cs, 3); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
    }
  }
  text(ctx, '8 bilgi sütunu (yeşil) + 12 parite sütunu (mavi)', mX, mY + 12 * (cs + cg) + 16, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  // sonuç kartları
  const facts = [
    ['n = 20', 'değişken'], ['m = 12', 'denetim'], ['k = 8', 'bilgi'], ['R = 0,4', 'tasarım 1 − 3/5'],
  ];
  facts.forEach(([v, l], i) => {
    const x = L.x + 26 + i * 121, y = L.y + 404;
    D.roundRect(ctx, x, y, 112, 68, 11); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, v, x + 12, y + 30, { size: 18, family: 'display', weight: 600, color: a });
    text(ctx, l, x + 12, y + 52, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  });
  D.roundRect(ctx, L.x + 24, L.y + 486, L.w - 48, 66, 12); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.22); ctx.lineWidth = 1; ctx.stroke();
  D.paragraph(ctx, 'Matristeki her 1 → çizgede bir kenar. Kenar yoksa denklem o biti denetlemez. d_min = 4, girth = 6 (dörtgen yok).', L.x + 40, L.y + 508, L.w - 80, { size: 11.6, family: 'body', weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.42, maxLines: 3 });

  // Sağ: Tanner çizgesi
  const R = { x: 602, y: 170, w: 946, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'TANNER ÇİZGESİ — 20 DEĞİŞKEN, 12 DENETİM, 60 KENAR', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  text(ctx, 'vurgulanan: 6 döngü (girth = 6, dörtgen yok)', R.x + R.w - 24, R.y + 32, { size: 11, family: 'mono', color: AM, align: 'right' });
  const vp = Array.from({ length: 20 }, (_, v) => ({ x: R.x + 56 + (v % 10) * 90 + (v >= 10 ? 26 : 0), y: R.y + 88 + Math.floor(v / 10) * 78 }));
  const cp = Array.from({ length: 12 }, (_, c) => ({ x: R.x + 76 + c * 70, y: R.y + 404 }));
  // kenarlar
  const cycVar = new Set(CYCLE.vars), cycChk = new Set(CYCLE.checks);
  for (let c = 0; c < 12; c++) for (let k = 0; k < CHECK_ADJ[c].length; k++) {
    const v = CHECK_ADJ[c][k];
    const isCyc = cycVar.has(v) && cycChk.has(c) && ((CYCLE.vars[0] === v && (CYCLE.checks[0] === c || CYCLE.checks[2] === c)) || (CYCLE.vars[1] === v && (CYCLE.checks[0] === c || CYCLE.checks[1] === c)) || (CYCLE.vars[2] === v && (CYCLE.checks[1] === c || CYCLE.checks[2] === c)));
    ctx.save();
    ctx.strokeStyle = isCyc ? withAlpha(AM, 0.85) : withAlpha(b, 0.14);
    ctx.lineWidth = isCyc ? 2.4 : 1;
    if (isCyc) { ctx.shadowColor = AM; ctx.shadowBlur = 8; }
    const pv = vp[v], pc = cp[c];
    ctx.beginPath(); ctx.moveTo(pv.x, pv.y + 15); ctx.quadraticCurveTo((pv.x + pc.x) / 2, (pv.y + pc.y) / 2 - 10, pc.x, pc.y - 14); ctx.stroke(); ctx.restore();
    // canlı mesaj noktaları (tüm kenarlarda yavaş)
    const s = mod(t * 0.16 + (c * 7 + v * 3) * 0.019, 1);
    const m = 1 - s;
    const mx = (pv.x + pc.x) / 2, my = (pv.y + pc.y) / 2 - 10;
    const qx = m * m * pv.x + 2 * m * s * mx + s * s * pc.x, qy = m * m * (pv.y + 15) + 2 * m * s * my + s * s * (pc.y - 14);
    D.circle(ctx, qx, qy, isCyc ? 2.6 : 1.7, { fill: withAlpha(isCyc ? AM : b, isCyc ? 0.95 : 0.4) });
  }
  // düğümler
  for (let v = 0; v < 20; v++) {
    const p = vp[v];
    const on = cycVar.has(v);
    D.circle(ctx, p.x, p.y, 15, { fill: on ? withAlpha(MINT, 0.35) : 'rgba(8,15,27,0.95)', stroke: withAlpha(v < 8 ? MINT : CY, 0.85), lw: on ? 2.2 : 1.5 });
    text(ctx, `v${v}`, p.x, p.y + 4, { size: 9.6, family: 'mono', weight: 600, color: '#f4f9fe', align: 'center' });
  }
  for (let c = 0; c < 12; c++) {
    const p = cp[c];
    const on = cycChk.has(c);
    D.circle(ctx, p.x, p.y, 14, { fill: on ? withAlpha(AM, 0.35) : 'rgba(8,15,27,0.95)', stroke: withAlpha(AM, 0.8), lw: on ? 2.2 : 1.4 });
    text(ctx, `c${c}`, p.x, p.y + 4, { size: 9.4, family: 'mono', weight: 600, color: '#f4f9fe', align: 'center' });
  }
  text(ctx, 'değişken düğümler: kod biti (ilk 8 bilgi)', R.x + 44, R.y + 462, { size: 11, family: 'mono', color: withAlpha(MINT, 0.85) });
  text(ctx, 'denetim düğümleri: parite denklemi', R.x + 44, R.y + 486, { size: 11, family: 'mono', color: withAlpha(AM, 0.9) });
  const cycTxt = `6 döngü: v${CYCLE.vars[0]}–c${CYCLE.checks[0]}–v${CYCLE.vars[1]}–c${CYCLE.checks[1]}–v${CYCLE.vars[2]}–c${CYCLE.checks[2]}–v${CYCLE.vars[0]}`;
  D.roundRect(ctx, R.x + 380, R.y + 462, R.w - 404, 76, 12); ctx.fillStyle = withAlpha(AM, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.26); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, cycTxt, R.x + 396, R.y + 488, { size: 11.6, family: 'mono', weight: 600, color: '#f4f9fe', maxWidth: R.w - 436 });
  text(ctx, 'Dörtgen (4 döngü) olsaydı mesajlar kendi içine geri dönerdi; döngü uzunluğu arttıkça inanç yayılımı daha temiz çalışır.', R.x + 396, R.y + 514, { size: 10.8, family: 'body', color: 'rgba(214,228,246,0.66)', maxWidth: R.w - 436 });
}

// ---------- Sahne 3: İnanç Yayılımı (Sum-Product) ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('İnanç Yayılımı (Sum-Product)', 'Değişken düğüm LLR’leri toplar; denetim düğümü tanh çarpımı ve 2·atanh ile geri yollar. Birkaç turda sendrom sıfırlanır.');
  const demo = getDemo();
  const hist = demo.dec.history;
  const itNow = Math.min(hist.length - 1, Math.floor((t * 0.7) % Math.max(4, hist.length)));
  const snap = hist[itNow];
  const L = { x: 52, y: 170, w: 760, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'DENETİM DÜĞÜMÜ — TANH KURALI (ÜÇ KOMŞULU ÖRNEK)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'L_c→v = 2·atanh( Π tanh(L_v′→c / 2) )', L.x + 24, L.y + 66, { size: 15.4, family: 'mono', weight: 600, color: '#f4f4fd' });
  // mini çizge: merkez denetim c, üç değişken
  const cx = L.x + 380, cy = L.y + 238;
  const vars = [
    { x: L.x + 120, y: L.y + 152, l: 'L₁ = +2,4', v: 2.4, c: a },
    { x: L.x + 120, y: L.y + 318, l: 'L₂ = −1,6', v: -1.6, c: RO },
    { x: L.x + 640, y: L.y + 238, l: 'L₃ = +3,1', v: 3.1, c: b },
  ];
  // değişken → denetim mesajları
  vars.forEach((vr, i) => {
    D.line(ctx, vr.x, vr.y, cx, cy, { color: withAlpha(vr.c, 0.4), lw: 2 });
    D.glowDot(ctx, cx + (vr.x - cx) * (0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2 + i))), cy + (vr.y - cy) * (0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2 + i))), 4, vr.c, 10, 0.9);
    D.circle(ctx, vr.x, vr.y, 26, { fill: withAlpha(vr.c, 0.13), stroke: withAlpha(vr.c, 0.75), lw: 1.8 });
    text(ctx, vr.l, vr.x, vr.y + 48, { size: 11.6, family: 'mono', weight: 600, color: vr.c, align: 'center' });
  });
  // denetim düğümü
  const synNow = snap.syndrome.reduce((s, v) => s + v, 0);
  D.circle(ctx, cx, cy, 38, { fill: snap.ok ? withAlpha(a, 0.25) : withAlpha(AM, 0.2), stroke: withAlpha(snap.ok ? a : AM, 0.85), lw: 2.4 });
  text(ctx, 'c', cx, cy + 2, { size: 25, family: 'display', weight: 600, color: '#f4f9fe', align: 'center' });
  text(ctx, snap.ok ? 'sendrom 0 ✓' : `denklem ${snap.syndrome[0] === 0 ? 'sağlanıyor' : 'ihlal'}`, cx, cy + 62, { size: 11.2, family: 'mono', weight: 600, color: snap.ok ? a : AM, align: 'center' });
  // sayısal örnek hesap (v₂→c ve v₃→c üzerinden v₁'e giden mesaj)
  const t2 = Math.tanh(-1.6 / 2), t3 = Math.tanh(3.1 / 2), prod = t2 * t3, out = 2 * Math.atanh(prod);
  D.roundRect(ctx, L.x + 36, L.y + 392, L.w - 72, 88, 13); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, `v₂ ve v₃’ten gelenler: tanh(−1,6/2) = ${t2.toFixed(3).replace('.', ',')} · tanh(3,1/2) = ${t3.toFixed(3).replace('.', ',')}`, L.x + 52, L.y + 418, { size: 11.4, family: 'mono', color: 'rgba(222,234,248,0.8)' });
  text(ctx, `çarpım = ${prod.toFixed(3).replace('.', ',')} → 2·atanh = ${out.toFixed(3).replace('.', ',')}  (v₁’e geri giden mesaj)`, L.x + 52, L.y + 444, { size: 12.2, family: 'mono', weight: 600, color: a });
  text(ctx, `Küçültmeli toplam (min-sum) yaklaşımı: işaret çarpımı × en küçük |L| — donanımda çok daha ucuz.`, L.x + 52, L.y + 468, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.64)' });
  // Değişken güncelleme formülü
  D.roundRect(ctx, L.x + 36, L.y + 492, L.w - 72, 62, 13); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'DEĞİŞKEN DÜĞÜM:  L_v→c = L_kanal + Σ_{c′ ≠ c} L_c′→v', L.x + 52, L.y + 522, { size: 13.4, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'Her tur iki yönlü güncelleme (flooding); katmanlı zamanlama yakınsamayı hızlandırır.', L.x + 52, L.y + 542, { size: 11, family: 'body', color: 'rgba(214,228,246,0.62)' });

  // Sağ: gerçek BP örneği
  const R = { x: 836, y: 170, w: 712, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'GERÇEK (20,8) LDPC — TUR TUR YAKINSAMA', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  text(ctx, `görüntülenen tur: ${itNow} / ${hist.length - 1} · sendrom ağırlığı ${synNow}/12`, R.x + R.w - 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: snap.ok ? a : AM, align: 'right' });
  // Sendrom ağırlığı eğrisi
  const gx0 = R.x + 60, gx1 = R.x + R.w - 34, gy0 = R.y + 76, gy1 = R.y + 214;
  const maxIt = Math.max(1, hist.length - 1);
  const px = (i) => gx0 + (i / maxIt) * (gx1 - gx0);
  const py = (w) => gy1 - (w / 12) * (gy1 - gy0);
  for (let k = 0; k <= 3; k++) {
    D.line(ctx, gx0, py(k * 4), gx1, py(k * 4), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, String(k * 4), gx0 - 10, py(k * 4) + 4, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
  }
  const histPts = hist.map((h, i) => [i, h.syndrome.reduce((s, v) => s + v, 0)]);
  ctx.save(); ctx.beginPath();
  histPts.forEach(([i, w], k) => { const X = px(i), Y = py(w); if (k === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); });
  ctx.strokeStyle = AM; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  histPts.forEach(([i, w]) => D.circle(ctx, px(i), py(w), 3.4, { fill: i === itNow ? '#fff' : '#08101d', stroke: AM, lw: 1.6 }));
  D.line(ctx, px(itNow), gy0 - 4, px(itNow), gy1 + 4, { color: withAlpha('#fff', 0.35), lw: 1.2, dash: [3, 4] });
  text(ctx, 'ihlal edilen denklem sayısı', gx0, gy0 - 10, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  // LLR çubukları
  const by0 = R.y + 258, bmid = by0 + 74;
  text(ctx, 'SONSAL LLR (20 BİT) — yeşil 0’ı, kırmızı 1’i destekler', R.x + 24, by0 - 8, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.9 });
  D.line(ctx, R.x + 26, bmid, R.x + R.w - 26, bmid, { color: 'rgba(255,255,255,0.16)', lw: 1 });
  const bw = (R.w - 60) / 20;
  for (let v = 0; v < 20; v++) {
    const cxp = R.x + 30 + (v + 0.5) * bw;
    const val = clamp(snap.totalLlr[v] / 14, -1, 1);
    const col = snap.totalLlr[v] >= 0 ? a : RO;
    if (val >= 0) { D.roundRect(ctx, cxp - bw * 0.32, bmid - val * 58, bw * 0.64, Math.max(2, val * 58), 3); ctx.fillStyle = withAlpha(col, 0.9); ctx.fill(); }
    else { D.roundRect(ctx, cxp - bw * 0.32, bmid, bw * 0.64, Math.max(2, -val * 58), 3); ctx.fillStyle = withAlpha(col, 0.9); ctx.fill(); }
    text(ctx, String(snap.hard[v]), cxp, bmid + 82, { size: 9.6, family: 'mono', weight: 700, color: v < 8 ? AM : 'rgba(214,228,246,0.6)', align: 'center' });
    text(ctx, String(v), cxp, bmid + 96, { size: 7.6, family: 'mono', color: 'rgba(214,228,246,0.4)', align: 'center' });
  }
  // sonuç
  D.roundRect(ctx, R.x + 24, R.y + 452, R.w - 48, 100, 14); ctx.fillStyle = withAlpha(demo.dec.ok ? a : RO, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(demo.dec.ok ? a : RO, 0.3); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, demo.dec.ok ? 'Yakınsadı ✓  sendrom sıfır — mesaj kurtarıldı' : 'Yakınsamadı — daha fazla yineleme/SNR gerek', R.x + 42, R.y + 482, { size: 14.2, family: 'display', weight: 600, color: demo.dec.ok ? a : RO });
  text(ctx, `gönderilen 11001010 → ${demo.dec.hard.slice(0, 8).join('')} · ${demo.dec.iterations} yineleme · R = 0,4 · ${{ 'sum-product': 'sum-product' }[ 'sum-product' ]}`, R.x + 42, R.y + 508, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.72)' });
  text(ctx, 'Bu dersin labında aynı çekirdek çalışır: gürültüyü/SNR’ı değiştirip yinelemeleri izleyin.', R.x + 42, R.y + 532, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.6)' });
}

// ---------- Sahne 4: Derece Dağılımı ve Kapasiteye Yolculuk ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Derece Dağılımı ve Kapasiteye Yolculuk', 'Düzenli kodlar iyiydi; düzensiz tasarımlar (2001) eşiği ~1,1 dB’den ~0,3 dB’e indirdi. EXIT grafiği yinelemenin nasıl yakınsadığını gösterir.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  const L = { x: 52, y: 170, w: 840, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'EXIT GRAFİĞİ — İKİ ÇÖZÜCÜNÜN BİLGİ EĞRİLERİ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // kare grafik
  const gx0 = L.x + 86, gx1 = L.x + L.w - 56, gy0 = L.y + 72, gy1 = L.y + 454;
  const px = (v) => gx0 + v * (gx1 - gx0), py = (v) => gy1 - v * (gy1 - gy0);
  for (let k = 0; k <= 5; k++) {
    D.line(ctx, gx0, gy0 + (k / 5) * (gy1 - gy0), gx1, gy0 + (k / 5) * (gy1 - gy0), { color: 'rgba(255,255,255,0.055)', lw: 1 });
    D.line(ctx, gx0 + (k / 5) * (gx1 - gx0), gy0, gx0 + (k / 5) * (gx1 - gx0), gy1, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, (k / 5).toFixed(1).replace('.', ','), gx0 - 12, py(k / 5) + 4, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
    text(ctx, (k / 5).toFixed(1).replace('.', ','), px(k / 5), gy1 + 20, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' });
  }
  D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 }); D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  // VND (değişken) eğrisi: I_E = J(sqrt(...)) şekli; CND (denetim) eğrisi tersi
  const fV = (ia) => { const x = clamp(ia, 0, 1); return Math.pow(1 - Math.pow(1 - x, 1.1), 0.85); };
  const fC = (ie) => { // ters eğri: verilen I_E için I_A ~ 1 - (1-ie)^2.8 şeklinde sağa yatık
    return clamp(1 - Math.pow(1 - clamp(ie, 0, 1), 2.6), 0, 1);
  };
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const x = i / 80; const X = px(x), Y = py(fC(x)); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.strokeStyle = ro; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = ro; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const y = i / 80; const X = px(fV(y)), Y = py(y); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.strokeStyle = a; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  // merdiven yineleme yolu
  const stepsN = 6;
  const prog = clamp((t * 0.16) % 1.25, 0, 1); // 0..1 ilerleme
  let mx = 0.05, my = 0.02;
  const pathPts = [[mx, my]];
  for (let k = 0; k < stepsN; k++) {
    const nx = fV(my); pathPts.push([nx, my]);
    const ny = fC(nx); pathPts.push([nx, ny]);
    mx = nx; my = ny;
  }
  ctx.save(); ctx.strokeStyle = withAlpha(am, 0.9); ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
  ctx.beginPath(); pathPts.forEach((p, k) => { const X = px(p[0]), Y = py(p[1]); if (k === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }); ctx.stroke(); ctx.restore();
  pathPts.forEach((p, k) => { if (k % 2 === 0) D.circle(ctx, px(p[0]), py(p[1]), 3.6, { fill: withAlpha(a, 0.85) }); else D.circle(ctx, px(p[0]), py(p[1]), 3.6, { fill: withAlpha(ro, 0.85) }); });
  // yürüyen nokta
  const segF = prog * (pathPts.length - 1), si = Math.min(pathPts.length - 2, Math.floor(segF)), sf = segF - si;
  const wx = pathPts[si][0] + (pathPts[si + 1][0] - pathPts[si][0]) * sf, wy = pathPts[si][1] + (pathPts[si + 1][1] - pathPts[si][1]) * sf;
  D.glowDot(ctx, px(wx), py(wy), 6.2, '#fff', 16, 1);
  text(ctx, 'VND: I_E = f(I_A) — yeşil', px(0.04), py(0.93), { size: 11, family: 'mono', weight: 600, color: a });
  text(ctx, 'CND: I_E = g(I_A) — kırmızı', px(0.58), py(0.14), { size: 11, family: 'mono', weight: 600, color: ro });
  text(ctx, 'I_A (önsel bilgi) →', gx1, gy1 + 44, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  text(ctx, 'I_E (dışsal bilgi)', gx0 - 62, gy0 - 12, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  text(ctx, `yineleme ${Math.min(stepsN, Math.floor(prog * stepsN) + 1)} / ${stepsN} — eğriler arasında yol daralıyor`, L.x + L.w - 36, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: AM, align: 'right' });
  D.paragraph(ctx, 'İki eğri birbirine değmeden aralarında koridor kalıyorsa yörünge sonunda (1,1)’e ulaşır: hata olasılığı sıfıra düşer. Eğriler değiyorsa yineleme takılır; tasarımın iyi olduğu nokta tam bu temas eşiğidir.', L.x + 26, L.y + 492, L.w - 52, { size: 11.8, family: 'body', weight: 500, color: 'rgba(216,229,245,0.7)', lh: 1.46, maxLines: 3 });

  // Sağ: derece dağılımı + eşik karşılaştırması
  const R = { x: 916, y: 170, w: 632, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'DÜZENSİZ DERECE DAĞILIMI VE EŞİKLER', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: vi, ls: 1.15 });
  // derece dağılımı çubukları (λ^v değişken, ρ^c denetim) temsili
  const bars = [
    ['λ₂', 0.25, a], ['λ₃', 0.35, a], ['λ₆', 0.4, a],
    ['ρ₅', 0.2, b], ['ρ₆', 0.8, b],
  ];
  text(ctx, 'ÖRNEK DÜZENSİZ DAĞILIM (λ değişken, ρ denetim)', R.x + 24, R.y + 62, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  const gx = R.x + 40, gy = R.y + 78, gw = R.w - 80, gh = 128;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  bars.forEach(([lb, v, c], i) => {
    const bw = gw / bars.length;
    const bx = gx + i * bw + bw * 0.18, bh = v * gh;
    const pul = 0.5 + 0.5 * Math.sin(t * 1.6 + i);
    D.roundRect(ctx, bx, gy + gh - bh, bw * 0.64, bh, 6); ctx.fillStyle = withAlpha(c, 0.4 + 0.3 * pul); ctx.fill();
    text(ctx, lb, bx + bw * 0.32, gy + gh + 20, { size: 11, family: 'mono', weight: 600, color: c, align: 'center' });
    text(ctx, v.toFixed(2).replace('.', ','), bx + bw * 0.32, gy + gh - bh - 8, { size: 10.2, family: 'mono', color: 'rgba(222,234,248,0.76)', align: 'center' });
  });
  // eşik karşılaştırma
  const ty = R.y + 262;
  text(ctx, 'YARIM ORANDA EŞİK (BPSK/AWGN) — YAKLAŞIK', R.x + 24, ty, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const th = [
    ['BPSK kapasite sınırı', 0.19, vi, '≈ 0,19 dB'],
    ['Optimize düzensiz LDPC', 0.3, a, '≈ 0,25–0,3 dB'],
    ['Düzenli (3,6) LDPC', 1.11, RO, '≈ 1,1 dB'],
  ];
  const tx0 = R.x + 40, tw = R.w - 170, tScale = 1.25;
  th.forEach(([lb, v, c, lab], i) => {
    const y = ty + 26 + i * 48;
    text(ctx, lb, tx0, y + 4, { size: 11.4, fontFamily: 'body', family: 'body', color: 'rgba(222,234,248,0.8)' });
    D.roundRect(ctx, tx0, y + 16, tw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, tx0, y + 16, (v / tScale) * tw, 12, 6); ctx.fillStyle = withAlpha(c, 0.88); ctx.fill();
    text(ctx, lab, R.x + R.w - 34, y + 30, { size: 11, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  // hata tabanı notu
  D.roundRect(ctx, R.x + 24, R.y + 436, R.w - 48, 114, 14); ctx.fillStyle = withAlpha(ro, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(ro, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'HATA TABANI VE TUZAK KÜMELERİ', R.x + 40, R.y + 462, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(ro, 0.9), ls: 1.05 });
  D.paragraph(ctx, 'Çok düşük hata oranlarında kısa döngüler ve tuzak kümeleri (trapping sets) çözücüyü yakalayabilir. Tasarımda girth büyütmek, post-processing veya dış kod kullanmak bu tabanı düşürür.', R.x + 40, R.y + 484, R.w - 80, { size: 11.6, family: 'body', weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.46, maxLines: 4 });
}

// ---------- Sahne 5: LDPC Nerede Çalışıyor? ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('LDPC Nerede Çalışıyor?', '5G NR veri kanallarının BG1/BG2 çizgeleri, DVB-S2, Wi-Fi 6/7, 10GBASE-T ve SSD denetleyicileri: seyrek H her yerde.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  // Sol: 5G NR QC-LDPC lifting görseli
  const L = { x: 52, y: 170, w: 900, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '5G NR QC-LDPC — TABAN MATRİSİ YÜKSELTME (LIFTING)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.15 });
  text(ctx, 'H = taban matris ⊗ Z×Z döngüsel kaydırma birimleri', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  // küçük taban matrisi 4x8 (temsili)
  const base = [
    [0, -1, 3, -1, 1, -1, -1, 2],
    [-1, 2, -1, 0, -1, 3, 1, -1],
    [1, -1, 0, -1, 2, -1, 3, 0],
    [-1, 3, -1, 1, -1, 0, -1, 1],
  ];
  const Z = 4, shifts = [0, 1, 2, 3];
  const cs = 11, cg = 2;
  const gx0 = L.x + 38, gy0 = L.y + 62;
  // lifted matrix 16×32
  const shiftNow = Math.floor((t * 1.2) % 4);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
    const sh = base[r][c];
    for (let zr = 0; zr < Z; zr++) for (let zc = 0; zc < Z; zc++) {
      let on = false;
      if (sh >= 0) { const col = (zc - zr - sh + Z * 2) % Z; on = col === (shiftNow % Z) && zr === 0; }
      // çizim: her birim matrisi küçük 4×4 blok; dolu yerler S (shift) ile
      const bx = gx0 + c * (Z * (cs + cg) + 8) + zc * (cs + cg);
      const by = gy0 + r * (Z * (cs + cg) + 8) + zr * (cs + cg);
      if (sh >= 0) {
        const isOne = ((zc - zr - sh) % Z + Z) % Z === 0;
        if (isOne) { D.roundRect(ctx, bx, by, cs, cs, 2.5); ctx.fillStyle = withAlpha(sh === shiftNow ? am : a, sh === shiftNow ? 0.95 : 0.55); ctx.fill(); }
        else { D.roundRect(ctx, bx, by, cs, cs, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fill(); }
      } else { D.roundRect(ctx, bx, by, cs, cs, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.018)'; ctx.fill(); }
    }
  }
  const lgx = gx0 + 8 * (Z * (cs + cg) + 8) + 14;
  text(ctx, 'TABAN', lgx, gy0 + 16, { size: 9.4, family: 'mono', weight: 600, color: b });
  base.forEach((row, r) => row.forEach((v, c) => {
    const x = lgx + c * 23, y = gy0 + 26 + r * 23;
    D.roundRect(ctx, x, y, 20, 20, 4); ctx.fillStyle = v >= 0 ? withAlpha(v === shiftNow ? am : a, 0.35) : 'rgba(255,255,255,0.04)'; ctx.fill();
    if (v >= 0) text(ctx, String(v), x + 10, y + 14, { size: 10, family: 'mono', weight: 600, color: '#f4f9fe', align: 'center' });
  }));
  text(ctx, 'her sayı = kaydırma miktarı', lgx, gy0 + 132, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  // alt: gerçek 5G NR parametreleri
  const stats = [
    ['BG1', '46 satır × 68 sütun', 'k_b = 22 · N = 66Z (2Z delinir)', a],
    ['BG2', '42 satır × 52 sütun', 'k_b = 6–10 · N = 50Z', b],
    ['Z', '2 → 384', '8 yükseltme kümesi', vi],
    ['K_cb', '8448 / 3840 bit', 'BG1 / BG2 maks. kod bloğu', am],
  ];
  stats.forEach(([k, v, sub, c], i) => {
    const x = L.x + 26 + (i % 2) * 430, y = L.y + 356 + Math.floor(i / 2) * 92, w = 412, h = 78;
    D.roundRect(ctx, x, y, w, h, 13); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.25); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 16, y + 34, { size: 20, family: 'display', weight: 600, color: c });
    text(ctx, v, x + 106, y + 28, { size: 13, family: 'mono', weight: 600, color: '#f4f9fe' });
    text(ctx, sub, x + 106, y + 52, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.64)' });
  });
  text(ctx, 'Taban grafik seçimi (TS 38.212): A ≤ 292 ya da (A ≤ 3824 ve R ≤ 0,67) ya da R ≤ 0,25 → BG2; aksi hâlde BG1.', L.x + 26, L.y + 540, { size: 11, family: 'mono', color: withAlpha(a, 0.82) });
  // sağ: uydu fotoğrafı + uygulamalar
  const R = { x: 976, y: 170, w: 572, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/dish.webp', R.x + 22, R.y + 22, R.w - 44, 190, {
    accent: a, t, badge: 'ARŞİV · DVB-S2', caption: 'Uydu çanakları (Foto: Wikimedia Commons)',
  });
  text(ctx, 'LDPC’NİN GÖRÜNMEZ İŞÇİLERİ', R.x + 24, R.y + 238, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const apps = [
    ['DVB-S2', 'n = 64 800 / 16 200 · LDPC + dış BCH (2003)', b],
    ['Wi-Fi 6/7', 'n = 648, 1296, 1944 · 802.11ax/be', a],
    ['5G NR veri', 'PDSCH/PUSCH · BG1/BG2 · HARQ IR', am],
    ['10GBASE-T', 'IEEE 802.3an · LDPC (2048,1723)', vi],
    ['SSD / flash', 'yumuşak LDPC · düşük derece düzeltme', RO],
  ];
  apps.forEach(([name, desc, c], i) => {
    const y = R.y + 260 + i * 54;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 44, 10); ctx.fillStyle = withAlpha(c, 0.055); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, name, R.x + 38, y + 27, { size: 12.4, family: 'display', weight: 600, color: c });
    text(ctx, desc, R.x + 158, y + 27, { size: 10.8, family: 'mono', color: 'rgba(222,234,248,0.78)' });
  });
  text(ctx, '10GBASE-T LDPC bloğu: 1723 bilgi biti + 325 parite = 2048 bit.', R.x + 24, R.y + 546, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  flowDots(ctx, (s) => [L.x + 40 + s * (L.w - 80), L.y + 516], t, { count: 4, speed: 0.15, color: am, r: 2.2, alpha: 0.5 });
}

export function renderCh07(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
