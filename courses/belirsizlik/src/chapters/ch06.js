// Bölüm 06 — Sensör Hataları — Radar, AESA Tarama Kaybı ve Ortam (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, drawEllipse, metricCard } from './helpers.js';

// SAHNE 1 — Radar Hata Kaynakları: Termal, Glint, Çoklu Yol, Atmosfer
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Radar Hata Kaynakları: 4 Fiziksel Bileşen', 'Uzakta termal gürültü, yakında hedef parıltısı (glint), alçakta çoklu yol ve atmosferik kırılma devreye girer.');

  const cards = [
    { n: '01 · TERMAL GÜRÜLTÜ', sub: 'σ ∝ 1 / √SNR ∝ R²', desc: 'Uzak menzilde sinyal zayıfladıkça (1/R⁴) baskınlaşır; her ölçümde bağımsız beyaz gürültüdür.', col: b, kind: 'thermal' },
    { n: '02 · HEDEF PARILTISI (GLINT)', sub: 'σ_çapraz ≈ 0,25·L (sabit m)', desc: 'Kanat ve gövde yansımalarının faz girişimi görünür merkezi kaydırır; kısa menzilde açısal hataya hakimdir.', col: a, kind: 'glint' },
    { n: '03 · ÇOKLU YOL (MULTIPATH)', sub: 'Doğrudan + ayna yansıması', desc: 'Deniz veya düz zemin yansıması aynı hüzmeye girerek özellikle yükseliş açısını şiddetle sarsar.', col: C.rose, kind: 'multi' },
    { n: '04 · ATMOSFER & RADOM', sub: 'Troposferik kırılma Δn(h)', desc: 'Hava yoğunluğu gradyanı radyo ışınını aşağı büker; radom faz bozulması kalibrasyon tabanı oluşturur.', col: C.violet, kind: 'atmo' },
  ];

  cards.forEach((cd, i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const x = 80 + colIdx * 736, y = 182 + rowIdx * 288, w = 704, h = 264;
    D.panel(ctx, x, y, w, h, { fill: C.card, stroke: withAlpha(cd.col, 0.35), r: 20 });
    D.tag(ctx, x + 24, y + 32, cd.n, { color: '#07101a', bg: cd.col, size: 11, weight: 700 });
    D.text(ctx, cd.sub, x + w - 24, y + 36, { size: 12, family: 'mono', color: cd.col, align: 'right', weight: 600 });

    // Mini canlı fizik şeması (sol)
    const vx = x + 24, vy = y + 66, vw = 250, vh = 172;
    D.panel(ctx, vx, vy, vw, vh, { fill: 'rgba(4,9,18,0.85)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    if (cd.kind === 'thermal') {
      D.plot(ctx, (uu) => Math.sin(TAU * 11 * uu + (reduced ? 0 : t * 7)) * 0.35 + Math.sin(TAU * 29 * uu - (reduced ? 0 : t * 13)) * 0.28 + Math.exp(-(((uu - 0.5) * 9) ** 2)) * -0.9, {
        x: vx + 12, y: vy + 122, w: vw - 24, amp: 80, color: cd.col, lw: 2, samples: 120,
      });
    } else if (cd.kind === 'glint') {
      // Hedef silueti + rastgele sıçrayan yansıma merkezi
      D.line(ctx, vx + 45, vy + 88, vx + 205, vy + 88, { color: 'rgba(255,255,255,0.45)', lw: 5 });
      D.line(ctx, vx + 125, vy + 46, vx + 125, vy + 130, { color: 'rgba(255,255,255,0.45)', lw: 4 });
      const gx = vx + 125 + (reduced ? 28 : Math.sin(t * 4.3) * 58 + Math.cos(t * 7.1) * 18);
      const gy = vy + 88 + (reduced ? -18 : Math.cos(t * 3.7) * 28);
      D.glowDot(ctx, gx, gy, 7, cd.col, 18, 1);
      D.text(ctx, 'Görünür merkez', gx, gy - 16, { size: 10, family: 'mono', color: cd.col, align: 'center' });
    } else if (cd.kind === 'multi') {
      const seaY = vy + 136;
      D.line(ctx, vx + 12, seaY, vx + vw - 12, seaY, { color: withAlpha(b, 0.55), lw: 2 });
      D.line(ctx, vx + 28, vy + 108, vx + 216, vy + 52, { color: C.mint, lw: 2.2 });
      D.line(ctx, vx + 28, vy + 108, vx + 126, seaY, { color: cd.col, lw: 1.8, dash: [4, 4] });
      D.line(ctx, vx + 126, seaY, vx + 216, vy + 52, { color: cd.col, lw: 1.8, dash: [4, 4] });
      const pulse = reduced ? 0.5 : mod(t * 0.7, 1);
      D.glowDot(ctx, lerp(vx + 28, vx + 216, pulse), lerp(vy + 108, vy + 52, pulse), 4, C.mint, 10, 1);
    } else {
      D.curveArrow(ctx, [[vx + 22, vy + 126], [vx + 125, vy + 58], [vx + 224, vy + 84]], { color: cd.col, lw: 2.6, head: 8 });
      D.line(ctx, vx + 22, vy + 126, vx + 224, vy + 46, { color: 'rgba(255,255,255,0.25)', lw: 1.4, dash: [4, 4] });
      D.text(ctx, 'Eğrilen ışın', vx + 130, vy + 114, { size: 10.5, family: 'mono', color: cd.col, align: 'center' });
    }

    D.paragraph(ctx, cd.desc, x + 296, y + 86, w - 320, { size: 15.5, color: C.soft, lh: 1.52, maxLines: 5 });
  });
}

// SAHNE 2 — AESA Tarama Kaybı ve Kosinüs Yasası (Gerçek Fotoğraf: Faz Dizili Radar)
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('AESA Tarama Kaybı ve Kosinüs Yasası', 'Tarama açısı θ büyüdükçe etkin anten açıklığı cos(θ) ile daralır; 60°’de hüzme 2×, açısal σ ise 4×’e kadar büyür!');

  D.photoCard(ctx, 'img/history/phased-array.webp', 80, 182, 340, 290, {
    accent: a, t, alignY: 0.45, badge: 'FAZ DİZİLİ RADAR', caption: 'Elektronik taramalı dizi · PD',
  });
  metricCard(ctx, 80, 496, 340, 114, '0° BORESİGHT', 'cos(0°) = 1,00', 'En dar hüzme · en yüksek SNR', C.mint, 1);
  metricCard(ctx, 80, 628, 340, 114, '60° KENAR TARAMA', 'cos(60°) = 0,50', 'Hüzme 2× · termal σ ≈ 4,6×!', C.rose, 1);

  // Sağ: Canlı elektronik hüzme tarayan AESA anteni + genişleyen hüzme konisi
  D.panel(ctx, 448, 182, 1072, 560, { fill: C.card, stroke: withAlpha(a, 0.32), r: 22 });
  const thetaDeg = reduced ? 52 : Math.abs(Math.sin(t * 0.65)) * 64;
  const thetaRad = (thetaDeg * Math.PI) / 180;
  const cosT = Math.cos(thetaRad);
  const bwMult = 1 / Math.max(0.25, cosT);
  const sigMult = Math.pow(1 / Math.max(0.25, cosT), 2.2);

  D.text(ctx, `CANLI AESA TARAMA: θ = ${thetaDeg.toFixed(1)}°  ·  cos(θ) = ${cosT.toFixed(2)}  ·  HÜZME = ${bwMult.toFixed(2)}×  ·  TERMAL σ = ${sigMult.toFixed(2)}×`, 480, 222, { size: 12.2, family: 'mono', weight: 700, color: thetaDeg > 45 ? C.rose : a });

  // AESA düzlem anteni (dikey çubuk, sol tarafta)
  const ax = 550, ay = 542, antH = 170;
  D.roundRect(ctx, ax - 14, ay - antH / 2, 22, antH, 6); ctx.fillStyle = '#0f2038'; ctx.fill();
  ctx.strokeStyle = b; ctx.lineWidth = 2.4; ctx.stroke();
  for (let i = -4; i <= 4; i++) D.circle(ctx, ax - 3, ay + i * 18, 3.0, { fill: b });
  // Normal eksen
  D.line(ctx, ax + 10, ay, ax + 375, ay, { color: 'rgba(255,255,255,0.2)', lw: 1.4, dash: [5, 5] });
  D.text(ctx, '0° Boresight', ax + 382, ay + 4, { size: 11.5, family: 'mono', color: C.dim });

  // Elektronik olarak yönlendirilmiş ve 1/cos(θ) genişlemiş hüzme
  const beamLen = 318;
  const halfAngle = 0.065 * bwMult;
  const ang = -thetaRad;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(ax + 10, ay);
  ctx.arc(ax + 10, ay, beamLen, ang - halfAngle, ang + halfAngle);
  ctx.closePath();
  const bg = ctx.createRadialGradient(ax + 10, ay, 10, ax + 10, ay, beamLen);
  const bCol = thetaDeg > 48 ? C.rose : thetaDeg > 30 ? a : C.mint;
  bg.addColorStop(0, withAlpha(bCol, 0.42)); bg.addColorStop(1, withAlpha(bCol, 0.06));
  ctx.fillStyle = bg; ctx.fill();
  ctx.strokeStyle = bCol; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();

  // Etkin açıklık göstergesi (D·cosθ)
  D.text(ctx, `Etkin açıklık: D · cos(${thetaDeg.toFixed(0)}°) = %${(cosT * 100).toFixed(0)}`, 480, 692, { size: 14, family: 'mono', weight: 700, color: b });

  // Sağ köşe: θ vs σ_θ çarpanı grafiği
  const gx = 1090, gy = 278, gw = 390, gh = 350;
  D.axes(ctx, gx, gy, gw, gh, {
    xLabel: '', yLabel: 'σ ÇARPANI', gridX: 3, gridY: 4,
    xTicks: [{ p: 0, l: '0°' }, { p: 0.44, l: '30°' }, { p: 0.88, l: '60°' }],
    yTicks: [{ p: 0.2, l: '1×' }, { p: 0.5, l: '3×' }, { p: 0.85, l: '5×' }],
  });
  D.text(ctx, 'TARAMA AÇISI θ (°)', gx + gw / 2, gy + gh + 48, { size: 12.5, family: 'mono', color: 'rgba(220,230,245,0.62)', align: 'center' });
  const xs = [], ys = [];
  for (let i = 0; i <= 65; i++) {
    const d = i;
    xs.push(d); ys.push(Math.min(6, Math.pow(1 / Math.cos((d * Math.PI) / 180), 2.2)));
  }
  const lc = D.lineChart(ctx, gx, gy, gw, gh, xs, ys, { xMin: 0, xMax: 68, yMin: 0, yMax: 6, color: a, lw: 3, glow: 10 });
  D.glowDot(ctx, lc.px(thetaDeg), lc.py(Math.min(6, sigMult)), 6.5, bCol, 18, 1);
}

// SAHNE 3 — Kargaşa ve Alçak İrtifada Yükseliş Hatası (Gerçek Fotoğraf: Doppler Radom)
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Kargaşa ve Alçak İrtifa Yükseliş Hatası', 'Deniz yüzeyindeki ayna yansıması monopulse yükseliş kanalını bozar; belirsizlik elipsi dikeyde uzar.');

  D.photoCard(ctx, 'img/history/radome.webp', 80, 182, 310, 560, {
    accent: b, t, alignY: 0.35, badge: 'DOPPLER RADOM', caption: 'NEXRAD radar kubbesi · CC BY-SA 4.0',
  });

  // Sağ-üst: Deniz yüzeyi çoklu yol geometrisi
  D.panel(ctx, 418, 182, 1102, 360, { fill: C.card, stroke: withAlpha(C.rose, 0.32), r: 22 });
  D.text(ctx, 'ALÇAK İRTİFA ÇOKLU YOL GİRİŞİMİ (HEDEF + DENİZ AYNA GÖRÜNTÜSÜ)', 450, 220, { size: 12.2, family: 'mono', weight: 600, color: C.rose });

  const seaY = 445;
  // Dalgalı deniz yüzeyi
  D.plot(ctx, (uu) => Math.sin(TAU * 14 * uu - (reduced ? 0 : t * 3.5)) * 0.5 + Math.sin(TAU * 23 * uu + (reduced ? 0 : t * 2.1)) * 0.35, {
    x: 448, y: seaY, w: 1040, amp: 8, color: b, lw: 2.2, samples: 180,
  });
  D.text(ctx, 'DENİZ YÜZEYİ & KARGAŞA (SEA CLUTTER)', 970, seaY + 34, { size: 11.5, family: 'mono', color: b, align: 'center' });

  const radX = 500, radY = 390;
  const tgtX = 1280, tgtY = 320;
  const imgY = seaY + (seaY - tgtY) * 0.45;
  // Doğrudan yol ve yansıyan yol
  D.line(ctx, radX, radY, tgtX, tgtY, { color: C.mint, lw: 2.6 });
  D.line(ctx, radX, radY, 920, seaY, { color: C.rose, lw: 2, dash: [6, 5] });
  D.line(ctx, 920, seaY, tgtX, tgtY, { color: C.rose, lw: 2, dash: [6, 5] });
  D.glowDot(ctx, radX, radY, 7, b, 16, 1);
  D.glowDot(ctx, tgtX, tgtY, 6, C.mint, 14, 1);
  D.text(ctx, 'GERÇEK HEDEF', tgtX, tgtY - 22, { size: 11.5, family: 'mono', weight: 700, color: C.mint, align: 'center' });

  // Salınan görünür yükseliş açısı + dikey uzamış elips
  const osc = reduced ? 32 : Math.sin(t * 2.7) * 52 + Math.cos(t * 4.3) * 18;
  drawEllipse(ctx, tgtX, tgtY, 26, 76, 0, { stroke: C.rose, fill: withAlpha(C.rose, 0.14), lw: 2.4 });
  D.glowDot(ctx, tgtX, clamp(tgtY + osc, 250, 425), 6, C.amber, 16, 1);
  D.text(ctx, 'GÖRÜNÜR YÜKSELİŞ', tgtX + 38, clamp(tgtY + osc, 255, 420), { size: 11, family: 'mono', weight: 700, color: C.amber });
  D.circle(ctx, tgtX, imgY, 5, { fill: withAlpha(C.rose, 0.45), stroke: C.rose, lw: 1.4 });
  D.text(ctx, 'Ayna hayaleti', tgtX + 14, imgY + 4, { size: 10.5, family: 'mono', color: C.rose });

  // Alt 3 kart
  metricCard(ctx, 418, 566, 350, 176, 'YANCA HATASI (σ_az)', '≈ 1,5 mrad', 'Yatay düzlemde görece kararlı kalır', C.mint, 1);
  metricCard(ctx, 794, 566, 350, 176, 'YÜKSELİŞ HATASI (σ_el)', '3× – 5× BÜYÜR!', 'Ayna yansıması aynı hüzmeye düşer', C.rose, 1);
  metricCard(ctx, 1170, 566, 350, 176, 'ÇÖZÜM YÖNTEMLERİ', 'Frekans Çevikliği', 'Çoklu bant + yüksek bakış açısı', b, 1);
}

// SAHNE 4 — 4/3 Radyo Ufku ve Ölçüm Kesintisinde Şişen Elips
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('4/3 Radyo Ufku ve Ölçüm Kesintisi', 'Hedef ufkun altına inip ölçüm kesildiğinde iz filtresi serbest öngörüye geçer ve elips hızla şişer.');

  D.panel(ctx, 80, 182, 1440, 386, { fill: C.card, stroke: withAlpha(b, 0.28), r: 22 });
  D.text(ctx, '4/3 ETKİN DÜNYA YARIÇAPI:  d_ufuk ≈ 4,12 · (√h₁ + √h₂) km', 114, 222, { size: 12.5, family: 'mono', weight: 600, color: b });

  // Küresel Dünya yayı
  const ex = 760, ey = 1480, eR = 1010;
  ctx.save();
  ctx.beginPath(); ctx.arc(ex, ey, eR, -Math.PI * 0.67, -Math.PI * 0.33);
  ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();

  // Radar kulesi (sol yayda)
  const radX = 240, radY = 474;
  D.line(ctx, radX, 534, radX, radY, { color: b, lw: 4 });
  D.glowDot(ctx, radX, radY, 6, b, 16, 1);
  D.text(ctx, 'Radar (h₁ = 25 m)', radX, 554, { size: 11.5, family: 'mono', color: b, align: 'center' });

  // Ufuk teğet ışını
  const horX = 830, horY = 472;
  D.line(ctx, radX, radY, 1380, 470, { color: a, lw: 2.2, dash: [6, 5] });
  D.glowDot(ctx, horX, horY, 5, a, 14, 1);
  D.text(ctx, 'UFUK TEĞETİ (≈ 20,6 km)', horX, horY - 18, { size: 12, family: 'mono', weight: 700, color: a, align: 'center' });

  // Gölge bölge (ufuk altı) + şişen elipsler
  const coastT = reduced ? 0.72 : mod(t * 0.22, 1);
  const hx = lerp(520, 1360, coastT);
  const hy = hx < horX ? 430 : 430 + ((hx - horX) / 530) * 95;
  const lost = hx > horX;
  const coastSec = lost ? ((hx - horX) / 530) * 12 : 0;
  const radEll = lost ? 20 + coastSec * 6.5 : 18;
  drawEllipse(ctx, hx, hy, radEll, radEll * 0.68, 0, {
    stroke: lost ? C.rose : C.mint, fill: withAlpha(lost ? C.rose : C.mint, 0.16), lw: 2.6, glow: 12,
  });
  D.glowDot(ctx, hx, hy, 5, C.white, 12, 1);
  D.tag(ctx, hx, hy - radEll * 0.68 - 22, lost ? `ÖLÇÜM KESİK (+${coastSec.toFixed(1)} s) · ELİPS ŞİŞİYOR!` : 'GÖRÜŞ İÇİNDE · İZ KİLİTLİ', {
    color: '#07101a', bg: lost ? C.rose : C.mint, size: 11, weight: 700, align: 'center',
  });

  // Alt kartlar
  metricCard(ctx, 80, 594, 456, 148, '4/3 ATMOSFER MODELİ', 'R_eff = 8 495 km', 'Troposfer kırılması radyo ufkunu %15 uzatır', b, 1);
  metricCard(ctx, 572, 594, 456, 148, 'SERBEST ÖNGÖRÜ (COAST)', 'σ²(t) = σ₀² + (σ_v·t)²', 'Manevra varsa + (½σ_a·t²)² ile patlar!', C.rose, 1);
  metricCard(ctx, 1064, 594, 456, 148, 'MÜHENDİSLİK ÖNLEMİ', 'Çoklu Sensör / Röle', 'Yüksek platform veya INS köprüsü gerekir', C.mint, 1);
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
