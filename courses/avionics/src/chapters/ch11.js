// Bölüm 11 — Üretim, Test ve Uçuşa Hazırlık (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Atölye: ESD, FOD, Takım Kontrolü', 'İyi harness iyi atölyede doğar: ESD korumalı tezgâh, kontrollü kesim ve FOD kontrolü, kalibre aletler, takım sayımı ve eksiksiz izlenebilirlik.');
  // tezgâh (üst)
  D.panel(ctx, 78, 204, 1444, 302, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'ESD KORUMALI MONTAJ TEZGÂHI (ÜSTTEN)', 102, 234, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  D.roundRect(ctx, 104, 252, 1392, 230, 14); ctx.fillStyle = '#0c2a2b'; ctx.fill(); ctx.strokeStyle = 'rgba(52,211,153,0.4)'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.save(); ctx.strokeStyle = 'rgba(110,231,168,0.08)'; ctx.lineWidth = 1;
  for (let x = 124; x < 1496; x += 40) { ctx.beginPath(); ctx.moveTo(x, 254); ctx.lineTo(x, 480); ctx.stroke(); }
  for (let y = 272; y < 480; y += 40) { ctx.beginPath(); ctx.moveTo(106, y); ctx.lineTo(1494, y); ctx.stroke(); } ctx.restore();
  // ESD bilek askısı
  D.circle(ctx, 162, 332, 34, { stroke: withAlpha('#34d399', 0.8), lw: 6 });
  D.circle(ctx, 162, 332, 18, { fill: 'rgba(52,211,153,0.16)' });
  const cord = []; for (let i = 0; i < 12; i++) cord.push([162 + i * 11, 376 + Math.sin(i * 1.1) * 9]);
  K.wire(ctx, cord, { color: '#34d399', w: 3 });
  D.circle(ctx, 300, 382, 12, { fill: '#0b1424', stroke: '#34d399', lw: 2.2 });
  D.text(ctx, 'ESD bilek askısı + topraklı kablo', 162, 410, { size: 10.2, family: 'mono', weight: 600, color: '#a7f3d0' });
  D.text(ctx, 'ESD MAT', 122, 278, { size: 9.5, family: 'mono', weight: 700, color: 'rgba(110,231,168,0.75)', ls: 1 });
  // iş parçası (harness) ortada
  K.wire(ctx, [[470, 340], [640, 360], [820, 344], [996, 368]], { color: '#5ad7e8', w: 5 });
  K.wire(ctx, [[470, 358], [640, 378], [820, 362], [996, 386]], { color: '#f6b64e', w: 5 });
  K.wire(ctx, [[470, 376], [640, 396], [820, 380], [996, 404]], { color: '#f472b6', w: 5 });
  [470, 996].forEach((x) => { D.roundRect(ctx, x - 22, 332, 44, 84, 8); ctx.fillStyle = '#1b2639'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 2; ctx.stroke(); });
  K.pulseDot(ctx, [[470, 340], [640, 360], [820, 344], [996, 368]], mod(t * 0.3, 1), b, { r: 4, glow: 12 });
  D.text(ctx, 'MONTAJ HALİNDEKİ HARNESS · S/N 001', 730, 456, { size: 10, family: 'mono', weight: 600, color: 'rgba(220,236,252,0.7)', align: 'center' });
  // alet şeridi (üst sağ)
  const tools = ['KRİMP', 'POZİSYONER', 'MASTAR', 'KESİCİ', 'SIYIRICI', 'TORK'];
  tools.forEach((tl, i) => {
    const x = 1060 + (i % 3) * 128, y = 274 + Math.floor(i / 3) * 88;
    D.roundRect(ctx, x, y, 110, 68, 10); ctx.fillStyle = 'rgba(10,18,32,0.8)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
    D.text(ctx, tl, x + 55, y + 26, { size: 9, family: 'mono', weight: 700, color: 'rgba(222,236,252,0.74)', align: 'center' });
    D.text(ctx, '✓', x + 55, y + 48, { size: 14, weight: 800, color: '#6ee7a8', align: 'center' });
  });
  D.text(ctx, 'TAKIM PANOSU · 6 / 6', 1238, 256, { size: 9.4, family: 'mono', weight: 700, color: '#a7f3d0', align: 'center', ls: 0.8 });
  // FOD tepsisi (alt sağ)
  D.roundRect(ctx, 1080, 406, 360, 58, 10); ctx.fillStyle = 'rgba(251,113,133,0.08)'; ctx.fill(); ctx.strokeStyle = 'rgba(251,113,133,0.4)'; ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'FOD / ARTIK TEPSİSİ', 1100, 440, { size: 9.5, family: 'mono', weight: 700, color: '#fecdd3', ls: 0.6 });
  for (let i = 0; i < 9; i++) { const x = 1270 + (i * 17) % 140, y = 424 + (i * 11) % 26; D.line(ctx, x, y, x + 10, y + (i % 2 ? 4 : -4), { color: ['#e0a15e', '#5ad7e8', '#dfe9fa'][i % 3], lw: 2 }); }
  // kalibrasyon etiketi
  D.roundRect(ctx, 322, 410, 122, 46, 8); ctx.fillStyle = '#f3f7fd'; ctx.fill();
  D.text(ctx, 'KALİBRE', 383, 430, { size: 10, family: 'mono', weight: 800, color: '#0a1220', align: 'center' });
  D.text(ctx, '2026-12', 383, 446, { size: 9, family: 'mono', weight: 600, color: '#334155', align: 'center' });

  // ALT: 4 kart
  const cards = [
    ['ESD', 'Statik boşalmaya karşı bilek askısı, topraklı yüzey, ESD ambalaj; hassas elektronik ve yalıtım korunur.', '#34d399'],
    ['FOD', 'Kesilen tel ucu, yalıtım kırıntısı, etiket artığı konnektöre kaçmasın: kontrollü kesim + sayım + temizlik.', '#fb7185'],
    ['TAKIM KONTROLÜ', 'Krimp aleti, pozisyoner, mastar, tork anahtarı kalibre; iş sonunda alet sayımı yapılır.', a],
    ['İZLENEBİLİRLİK', 'Malzeme lotu, alet/ayar, operatör ve test sonuçları kayıt altına alınır.', b],
  ];
  cards.forEach(([ti, tx, c], i) => {
    const x = 78 + i * 364, y = 526, w = 348;
    const ap = ep(u, 0.1 + i * 0.08, 0.24 + i * 0.08);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, x, y, w, 196, { r: 18, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(c, 0.28) });
    D.circle(ctx, x + 38, y + 42, 18, { fill: withAlpha(c, 0.16), stroke: c, lw: 1.8 });
    D.text(ctx, '✓', x + 38, y + 48, { size: 15, weight: 800, color: c, align: 'center' });
    D.text(ctx, ti, x + 68, y + 48, { size: 17, family: 'display', weight: 600, color: '#f5f9fe' });
    D.paragraph(ctx, tx, x + 22, y + 90, w - 44, { size: 12.6, color: 'rgba(218,232,249,0.82)', lh: 1.58, maxLines: 5 });
    ctx.restore();
  });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Test Piramidi', 'Her test farklı bir hata sınıfını yakalar: görsel işçilikten sürekliliğe, izolasyon direncinden dielektrik dayanıma, ekran bağlantısından TDR ve çevresel niteliğe.');
  const tiers = [
    ['01', 'GÖRSEL & İŞLEM İÇİ', 'krimp kesiti · tel telleri · etiket · tork', '#6ee7a8'],
    ['02', 'SÜREKLİLİK / PİM HARİTASI', 'açık devre · yanlış pim · kısa devre', b],
    ['03', 'İZOLASYON DİRENCİ (IR)', 'yalıtım hasarı · nem · kirlilik · kaçak', '#38bdf8'],
    ['04', 'DİELEKTRİK DAYANIM (DWV)', 'yalıtımın yüksek gerilime dayanımı', '#c084fc'],
    ['05', 'EKRAN / BOND + TDR', 'ekran sonlandırma · empedans süreksizliği', a],
    ['06', 'ÇEVRESEL NİTELİK / ESS', 'titreşim · ısı · nem · EMC · sızdırmazlık', '#fb7185'],
  ];
  // piramit (sol/orta)
  D.panel(ctx, 78, 204, 900, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'TEST PİRAMİDİ · HER KATMAN FARKLI HATA YAKALAR', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const cx = 528, topY = 262, h = 62, gap = 8;
  tiers.forEach(([n, ti, su, c], i) => {
    const w = 320 + i * 96;
    const x = cx - w / 2, y = topY + i * (h + gap);
    const ap = ep(u, 0.04 + i * 0.09, 0.2 + i * 0.09);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, x, y, w, h, { r: 12, fill: D.mix('#0a1220', c, 0.09 + 0.05 * i), stroke: withAlpha(c, 0.45), lw: 1.6 });
    D.circle(ctx, x + 30, y + h / 2, 14, { fill: withAlpha(c, 0.16), stroke: c, lw: 1.6 });
    D.text(ctx, n, x + 30, y + h / 2 + 4, { size: 10, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, ti, x + 56, y + 27, { size: 14, family: 'display', weight: 600, color: '#f5f9fe', ls: 0.3 });
    D.text(ctx, su, x + 56, y + 46, { size: 10.4, family: 'mono', color: 'rgba(212,228,247,0.68)' });
    ctx.restore();
  });
  // dikey ok (aşağı doğru artan kapsam)
  D.arrow(ctx, 126, 300, 126, 664, { color: withAlpha(a, 0.5), lw: 2.2, head: 8, double: true });
  D.text(ctx, 'hata', 110, 470, { size: 9.4, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'center' });
  D.text(ctx, 'kapsamı', 110, 486, { size: 9.4, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'center' });

  // SAĞ: açıklama paneli
  D.panel(ctx, 998, 204, 524, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'TEST SEÇİMİNDE ALTIN KURALLAR', 1022, 236, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1 });
  const tips = [
    ['Süreklilik ≠ izolasyon', 'Süreklilik istenen yolu; IR/izolasyon direnci istenmeyen kaçağı arar.'],
    ['DWV = yıkıcı olabilir', 'Yüksek gerilim, hassas devreye bağlı ekipmana zarar verir; test planına göre izole edilir.'],
    ['Ekran sürekliliği yetmez', 'Düşük DC direnç yanıltıcıdır; 360° bağlantı ve gerekirse transfer empedansı/IL-RL ölçülür.'],
    ['TDR arızayı konumlandırır', 'Yansımanın zamanı → kablo üzerindeki mesafe.'],
    ['Sınırlar spesifikasyonda', 'Örn. IR testi 100–500 V DC ve MΩ sınırı; DWV gerilimi ürün çiziminde tanımlanır.'],
  ];
  tips.forEach(([ti, tx], i) => {
    const y = 274 + i * 86;
    const ap = ep(u, 0.12 + i * 0.08, 0.26 + i * 0.08);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.circle(ctx, 1034, y + 4, 11, { fill: withAlpha(a, 0.14), stroke: a, lw: 1.6 });
    D.text(ctx, String(i + 1), 1034, y + 8, { size: 10, family: 'mono', weight: 700, color: a, align: 'center' });
    D.text(ctx, ti, 1056, y, { size: 12.6, weight: 650, color: '#f1f7ff' });
    D.paragraph(ctx, tx, 1056, y + 19, 442, { size: 11.2, color: 'rgba(208,224,246,0.68)', lh: 1.45, maxLines: 2 });
    ctx.restore();
  });
  D.tag(ctx, 1022, 686, 'Test planı = sıra + yöntem + gerilim + süre + kabul sınırı + kayıt', { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10 });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ölçüm ve Arıza Avı', 'Arıza teşhisi belirtiden kök nedene inen bir süreçtir. TDR yansımanın yerini söyler; doğru ölçüm yöntemi ve fiziksel muayene kök nedeni ortaya çıkarır.');
  // süreç şeridi
  const flow = ['BELİRTİ', 'ÖLÇ', 'YARIM BÖL', 'KÖK NEDEN', 'ONAYLI ONARIM', 'TEKRAR TEST'];
  flow.forEach((f, i) => {
    const x = 78 + i * 242, w = 222;
    const ap = ep(u, 0.02 + i * 0.07, 0.14 + i * 0.07);
    const c = i < 4 ? b : '#6ee7a8';
    D.panel(ctx, x, 206, w, 46, { r: 12, fill: 'rgba(8,14,26,0.82)', stroke: withAlpha(c, 0.3), alpha: 0.35 + 0.65 * ap });
    D.text(ctx, `${i + 1} · ${f}`, x + w / 2, 235, { size: 11.5, family: 'mono', weight: 700, color: c, align: 'center', alpha: 0.4 + 0.6 * ap });
    if (i < flow.length - 1) D.arrow(ctx, x + w + 3, 229, x + w + 18, 229, { color: 'rgba(255,255,255,0.35)', lw: 1.8, head: 6, alpha: ap });
  });

  // SOL: TDR ekranı + Kelvin
  D.panel(ctx, 78, 268, 760, 444, { r: 22, fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'TDR · YANSIMADAN KONUM BULMA', 102, 300, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1 });
  const gx = 108, gy = 326, gw = 700, gh = 200;
  D.panel(ctx, gx, gy, gw, gh, { r: 12, fill: 'rgba(3,8,15,0.9)', stroke: 'rgba(255,255,255,0.08)' });
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let i = 1; i < 10; i++) { const x = gx + (gw * i) / 10; ctx.beginPath(); ctx.moveTo(x, gy + 4); ctx.lineTo(x, gy + gh - 4); ctx.stroke(); }
  for (let i = 1; i < 4; i++) { const y = gy + (gh * i) / 4; ctx.beginPath(); ctx.moveTo(gx + 4, y); ctx.lineTo(gx + gw - 4, y); ctx.stroke(); } ctx.restore();
  const baseY = gy + 160;
  D.line(ctx, gx + 10, baseY, gx + gw - 10, baseY, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  // TDR trace: incident pulse near start + reflection peak at 0.62
  D.plot(ctx, (uu) => -Math.exp(-Math.pow((uu - 0.06) * 30, 2)) * 0.62 - Math.exp(-Math.pow((uu - 0.62) * 26, 2)) * 0.44, { x: gx + 12, y: baseY, w: gw - 24, amp: 1, color: b, lw: 2.8, samples: 300, glow: 10 });
  D.tag(ctx, gx + 62, gy + 34, 'gelen darbe', { color: b, bg: 'rgba(6,12,22,0.9)', border: withAlpha(b, 0.32), size: 9.6, align: 'center' });
  const px = gx + 12 + (gw - 24) * 0.62;
  D.line(ctx, px, gy + 62, px, baseY, { color: withAlpha(a, 0.65), lw: 1.4, dash: [4, 5] });
  D.tag(ctx, px + 12, gy + 76, 'yansıma: arıza / empedans değişimi', { color: a, bg: 'rgba(6,12,22,0.92)', border: withAlpha(a, 0.34), size: 9.8 });
  K.dimension(ctx, gx + 12, px, gy + 190, 'Δt → mesafe ≈ v_p · Δt / 2', { color: a, size: 9.8, above: false });
  // Kelvin açıklaması
  D.text(ctx, 'KELVİN (4 TELLİ) DÜŞÜK DİRENÇ ÖLÇÜMÜ', 102, 566, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.9 });
  D.panel(ctx, 104, 582, 706, 100, { r: 14, fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)' });
  D.roundRect(ctx, 350, 604, 190, 56, 10); ctx.fillStyle = '#2a1b0e'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'BAĞLANTI R', 445, 628, { size: 11, family: 'mono', weight: 700, color: '#fff3dc', align: 'center' });
  D.text(ctx, 'R = V / I', 445, 648, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  // akım ve gerilim çiftleri
  [['I+', 132, 616, a], ['V+', 132, 648, b], ['V−', 574, 616, b], ['I−', 574, 648, a]].forEach(([l, x, y, c]) => {
    D.circle(ctx, x, y, 6, { fill: c });
    D.line(ctx, x, y, x < 350 ? 348 : 542, y, { color: c, lw: 2.4 });
    D.text(ctx, l, x + (x < 350 ? 12 : -12), y + 4, { size: 9.4, family: 'mono', weight: 700, color: c, align: x < 350 ? 'left' : 'right' });
  });
  D.text(ctx, 'akım ve gerilim ayrı çiftlerden taşınır → test ucu direnci ölçüme karışmaz.', 124, 676, { size: 10.2, color: 'rgba(208,224,246,0.6)' });

  // SAĞ: 4 arıza kartı
  const faults = [
    ['KESİNTİLİ TEMAS', 'Titreşimde ortaya çıkar; statikte temiz görünebilir. Kontak yuvada gevşek veya tırnak ezik olabilir.', 'Hassas direnç + hareket testi + kontak muayenesi', '#fbbf24'],
    ['YÜKSEK TEMAS DİRENCİ', 'Kötü krimp, oksitlenmiş kontak veya hasarlı ek; ısınma ve gerilim düşümü yapar.', 'Kelvin ölçümü + krimp/ek incelemesi', '#fb923c'],
    ['KISA DEVRE', 'Yalıtım delinmesi, sıkışmış tel veya talaş; hatlar arası veya gövdeye kaçak.', 'İzolasyon testi + görsel muayene + yarım bölme', '#fb7185'],
    ['EKRAN KOPUK', 'Pigtail/klemp sonlandırma zayıf ya da örgü kesilmiş; EMC ve sinyal kalitesi bozulur.', '360° bağlantı ve düşük direnç / TDR kontrolü', '#c084fc'],
  ];
  faults.forEach(([ti, tx, tst, c], i) => {
    const y = 268 + i * 112;
    const ap = ep(u, 0.1 + i * 0.09, 0.24 + i * 0.09);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, 860, y, 662, 102, { r: 18, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(c, 0.28) });
    D.circle(ctx, 894, y + 36, 17, { fill: withAlpha(c, 0.16), stroke: c, lw: 1.8 });
    D.text(ctx, '!', 894, y + 42, { size: 15, weight: 800, color: c, align: 'center' });
    D.text(ctx, ti, 922, y + 32, { size: 15, family: 'display', weight: 600, color: '#f5f9fe' });
    D.paragraph(ctx, tx, 922, y + 52, 578, { size: 11.3, color: 'rgba(216,230,248,0.76)', lh: 1.45, maxLines: 2 });
    D.text(ctx, 'İLK TEST:  ' + tst, 922, y + 88, { size: 9.6, family: 'mono', weight: 600, color: c });
    ctx.restore();
  });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Uçuşa Hazırlık Kapısı', 'Uçuşa hazırlık tek imza değildir: tasarım, malzeme, montaj, test ve konfigürasyon kanıtlarının eksiksiz kapanmasıdır. Uçuşa uygun olmayan parça açıkça ayrılır.');
  // üst: kapılar
  D.panel(ctx, 78, 204, 1444, 268, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'BEŞ KAPI · GEÇİŞ SIRASI', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const gates = ['TASARIM', 'MALZEME', 'MONTAJ', 'TEST', 'UÇUŞ'];
  const gx0 = 156, gw = 246;
  const pass = clamp((t * 0.12) % 1.0 + u * 0.28, 0, 1);
  gates.forEach((g, i) => {
    const x = gx0 + i * gw;
    const open = ep(u, 0.04 + i * 0.12, 0.2 + i * 0.12);
    // kapı direkleri
    D.line(ctx, x, 274, x, 430, { color: withAlpha(i % 2 ? a : b, 0.35 + 0.4 * open), lw: 4 });
    D.circle(ctx, x, 274, 13, { fill: '#08111e', stroke: i % 2 ? a : b, lw: 2 });
    D.text(ctx, String(i + 1), x, 279, { size: 11, family: 'mono', weight: 700, color: i % 2 ? a : b, align: 'center' });
    D.text(ctx, g, x + 18, 280, { size: 11, family: 'mono', weight: 700, color: 'rgba(226,238,252,0.82)', ls: 0.6 });
    if (open > 0.8) {
      D.tag(ctx, x + 18, 316, '✓ GEÇTİ', { color: '#07130d', bg: '#6ee7a8', size: 9.4, weight: 700, alpha: 0.9 });
    }
  });
  // ürünün yolculuğu
  const prodX = 180 + pass * 1160;
  K.chip(ctx, prodX, 368, 160, 58, 'HARNESS', 'S/N 001', { color: a, active: 1 });
  K.pulseDot(ctx, [[120, 430], [1480, 430]], mod(t * 0.3, 1), b, { r: 4, glow: 12, alpha: 0.6 });
  // final rozet
  D.circle(ctx, 1420, 370, 54, { fill: withAlpha('#6ee7a8', 0.12), stroke: '#6ee7a8', lw: 2.6, alpha: 0.4 + 0.6 * ep(u, 0.58, 0.72) });
  D.text(ctx, 'UÇUŞA', 1420, 364, { size: 13, family: 'display', weight: 700, color: '#d1fae5', align: 'center', alpha: 0.4 + 0.6 * ep(u, 0.58, 0.72) });
  D.text(ctx, 'HAZIR', 1420, 384, { size: 13, family: 'display', weight: 700, color: '#d1fae5', align: 'center', alpha: 0.4 + 0.6 * ep(u, 0.58, 0.72) });

  // ALT SOL: dokümanlar
  D.panel(ctx, 78, 492, 712, 220, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KANIT DOSYASI', 102, 522, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1 });
  const docs = [
    ['AS9102C · FAI / FAIR', 'ilk makale muayenesi (yeni parça / değişiklik)'],
    ['ÜRETİM KABUL TESTİ (ATP)', 'süreklilik · IR · DWV (gerekliyse) · sinyal'],
    ['MALZEME İZLENEBİLİRLİĞİ', 'lot · sertifika · sapma kayıtları'],
    ['AS-BUILT + CoC', 'onaylı revizyon + uygunluk sertifikası'],
  ];
  docs.forEach(([ti, su], i) => {
    const x = 104 + i * 168, y = 546;
    const ap = ep(u, 0.1 + i * 0.08, 0.24 + i * 0.08);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.roundRect(ctx, x, y, 156, 124, 10); ctx.fillStyle = 'rgba(243,247,253,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.4; ctx.stroke();
    for (let k = 0; k < 4; k++) D.line(ctx, x + 16, y + 28 + k * 16, x + 136 - (k % 2) * 26, y + 28 + k * 16, { color: 'rgba(15,23,42,0.22)', lw: 2 });
    D.tag(ctx, x + 8, y + 14, ti, { color: '#0a1220', bg: withAlpha(a, 0.5), size: 7.6, padX: 5, padY: 3 });
    D.circle(ctx, x + 128, y + 104, 11, { stroke: '#16a34a', lw: 2.2 });
    D.text(ctx, '✓', x + 128, y + 109, { size: 10, weight: 800, color: '#16a34a', align: 'center' });
    ctx.restore();
    D.paragraph(ctx, su, x, 688, 152, { size: 9.4, color: 'rgba(208,224,246,0.6)', lh: 1.35, maxLines: 2, alpha: ap });
  });

  // ALT SAĞ: kabul / red tag
  D.panel(ctx, 808, 492, 714, 220, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'AYRIM: UÇUŞA UYGUN ↔ KARANTİNA', 832, 522, { size: 10.8, family: 'mono', weight: 600, color: '#fb7185', ls: 1 });
  D.panel(ctx, 832, 542, 320, 142, { r: 16, fill: 'rgba(110,231,168,0.07)', stroke: 'rgba(110,231,168,0.34)' });
  D.tag(ctx, 852, 570, 'UÇUŞA UYGUN', { color: '#07130d', bg: '#6ee7a8', size: 10.5, weight: 700 });
  ['CoC imzalı', 'Test raporları tam', 'As-built güncel', 'Koruyucu kapaklar takılı'].forEach((s, i) => D.text(ctx, '✓  ' + s, 852, 602 + i * 21, { size: 11, color: '#d9fbe7' }));
  D.panel(ctx, 1170, 542, 328, 142, { r: 16, fill: 'rgba(251,113,133,0.07)', stroke: 'rgba(251,113,133,0.38)' });
  D.tag(ctx, 1190, 570, 'RED TAG · KARANTİNA', { color: '#fff1f2', bg: 'rgba(251,113,133,0.55)', border: 'rgba(251,113,133,0.6)', size: 10.5, weight: 700 });
  ['Uçuş donanımı değil', 'Sapma açık / onaysız', 'Hasar veya şüpheli', 'Ayrı alanda, açık işaretli'].forEach((s, i) => D.text(ctx, '✕  ' + s, 1190, 602 + i * 21, { size: 11, color: '#ffe4e6' }));
  D.tag(ctx, 832, 704, 'Açık sapma kalmadan, tüm kanıtlar tamamlanmadan uçuşa hazırlık onayı verilmez.', { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.2 });
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
