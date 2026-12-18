// Bölüm 09 — Havacılıkta EWIS ve Emniyet (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('EWIS Nedir?', 'EWIS yalnızca kablolar değildir: konnektörler, klemensler, ekranlar, kelepçeler, etiketler, ekler ve koruma elemanları yasal olarak uçuşun güvenlik sisteminin parçasıdır.');
  D.panel(ctx, 78, 204, 1444, 302, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'EWIS KAPSAMI · 14 CFR 25.1701', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  K.aircraftTop(ctx, 800, 370, 142, { color: b, fill: withAlpha(b, 0.035), alpha: 0.5 + 0.3 * ep(u, 0.02, 0.2), lw: 2, rot: -0.06 });
  // sol ve sağ EWIS bileşenleri
  const left = [['KABLOLAR', '#5ad7e8'], ['KONNEKTÖRLER', '#f6b64e'], ['KLEMENS / EK', '#c084fc'], ['EKRANLAR', '#dfe9fa'], ['TOPRAKLAMA', '#6ee7a8']];
  const right = [['KELEPÇELER', '#f6b64e'], ['KABLO BAĞLARI', '#f472b6'], ['ETİKETLER', '#5ad7e8'], ['KILIF / KORUMA', '#dfe9fa'], ['SIZDIRMAZLIK', '#6ee7a8']];
  const drawChip = (it, side, i) => {
    const x = side === 'L' ? 102 : 1302, y = 268 + i * 44, w = 196;
    const c = it[1];
    const ap = ep(u, 0.04 + i * 0.05, 0.18 + i * 0.05);
    D.panel(ctx, x, y, w, 36, { r: 10, fill: 'rgba(8,14,26,0.86)', stroke: withAlpha(c, 0.3), lw: 1.3, alpha: 0.35 + 0.65 * ap });
    D.circle(ctx, x + 18, y + 18, 4.5, { fill: c, alpha: 0.4 + 0.6 * ap });
    D.text(ctx, it[0], x + 32, y + 23, { size: 10.5, family: 'mono', weight: 600, color: '#eaf2fd', alpha: 0.4 + 0.6 * ap });
    const target = side === 'L' ? [560, 372 + (i - 2) * 16] : [1040, 372 + (i - 2) * 16];
    ctx.save(); ctx.globalAlpha = ap * 0.35; D.line(ctx, side === 'L' ? x + w : x, y + 18, target[0], target[1], { color: c, lw: 1.2, dash: [3, 5] }); D.circle(ctx, target[0], target[1], 3, { fill: c }); ctx.restore();
  };
  left.forEach((it, i) => drawChip(it, 'L', i));
  right.forEach((it, i) => drawChip(it, 'R', i));
  K.pulseDot(ctx, [[300, 372], [560, 360], [800, 370], [1040, 360], [1300, 372]], mod(t * 0.25, 1), a, { r: 5, glow: 15 });

  // ALT SOL: kapsam / kapsam dışı
  D.panel(ctx, 78, 522, 712, 202, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KAPSAM DIŞI (ÖZET)', 102, 552, { size: 10.8, family: 'mono', weight: 600, color: '#fb7185', ls: 1 });
  ['Tip tasarımına dahil olmayan taşınabilir cihazlar', 'Uygun çevresel nitelik ve onaya sahip ekipmanların iç kablajı ve dış konnektörleri', 'Fiber optikler'].forEach((s, i) => {
    D.text(ctx, '—  ' + s, 102, 584 + i * 28, { size: 11.8, color: 'rgba(255,214,220,0.85)', maxWidth: 660 });
  });
  D.text(ctx, 'EWIS, uçak tip tasarımının ayrılmaz bir parçasıdır.', 102, 690, { size: 11.5, family: 'mono', weight: 600, color: a });

  // ALT SAĞ: temel gereksinimler
  D.panel(ctx, 806, 522, 716, 202, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, '25.1703 · TEMEL GEREKSİNİMLER', 830, 552, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1 });
  const reqs = ['Amaca uygun tip ve tasarım', 'Mekanik zorlanmayı en aza indiren kurulum', 'Ark izi riskini dikkate alan tel seçimi', 'Yakıt, hidrolik, oksijen ve sudan güvenli ayrım', 'Bağımsız güç kaynakları arasında yeterli ayrım', 'Nem birikme bölgelerinde koruma'];
  reqs.forEach((r, i) => {
    const x = 830 + (i % 2) * 344, y = 586 + Math.floor(i / 2) * 32;
    D.circle(ctx, x + 8, y - 4, 9, { fill: 'rgba(90,215,232,0.16)', stroke: b, lw: 1.5 });
    D.text(ctx, '✓', x + 8, y, { size: 9.5, weight: 800, color: b, align: 'center' });
    D.text(ctx, r, x + 26, y, { size: 11.4, color: 'rgba(222,235,250,0.84)' });
  });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kapton Dersi ve Ark İzi', 'Poliimid yalıtım hafif ve sıcaklığa dayanıklıydı; ama nem ve hasarla birleşince ark izi geliştirebiliyordu. TWA 800 ve Swissair 111, kablajın güvenliğin merkezi olduğunu gösterdi.');
  // SOL: ark izi mekanizması
  D.panel(ctx, 78, 204, 760, 508, { r: 22, fill: 'rgba(22,10,14,0.6)', stroke: 'rgba(251,113,133,0.26)' });
  D.text(ctx, 'ISLAK ARK İZİ (WET ARC TRACKING) · MEKANİZMA', 102, 236, { size: 11, family: 'mono', weight: 700, color: '#fb7185', ls: 1.1 });
  // iki paralel tel kesiti (yatay çubuklar)
  const y1 = 344, y2 = 424;
  K.cableSeg(ctx, 112, y1, 790, y1, { color: '#25324a', core: '#e0a15e', w: 30, strands: 5 });
  K.cableSeg(ctx, 112, y2, 790, y2, { color: '#25324a', core: '#e0a15e', w: 30, strands: 5 });
  // hasarlı bölge (karbon yol)
  D.roundRect(ctx, 352, 332, 150, 44, 10); ctx.fillStyle = 'rgba(60,40,20,0.55)'; ctx.fill();
  ctx.save(); ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(406, 358); ctx.lineTo(396, 382); ctx.lineTo(414, 390); ctx.lineTo(402, 422); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(446, 360); ctx.lineTo(436, 388); ctx.lineTo(454, 398); ctx.lineTo(442, 436); ctx.stroke(); ctx.restore();
  // karbonlaşma bulutu
  ctx.save(); ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t * 5);
  D.circle(ctx, 424, 386, 22, { fill: 'rgba(20,16,14,0.9)', stroke: 'rgba(251,113,133,0.5)', lw: 1.4 }); ctx.restore();
  // kıvılcımlar
  for (let i = 0; i < 8; i++) {
    if (E.reduced) break;
    const ph = (t * 1.7 + i * 0.37) % 1, ang = i * 1.9 + t;
    D.glowDot(ctx, 424 + Math.cos(ang) * (16 + ph * 44), 386 + Math.sin(ang) * (22 + ph * 30), 2.6, i % 2 ? '#fde047' : '#fb7185', 14, (1 - ph) * 0.9);
  }
  // nem damlaları
  for (let i = 0; i < 5; i++) { const ph = (t * 0.5 + i / 5) % 1; D.circle(ctx, 360 + i * 22, 306 + ph * 22, 5, { fill: withAlpha('#38bdf8', 0.65 * (1 - ph * 0.5)) }); }
  D.text(ctx, 'nem + çatlak', 392, 294, { size: 10.2, family: 'mono', weight: 600, color: b, align: 'center' });
  // adım etiketleri
  const steps = [
    ['1', 'Nem ve mekanik hasar', 'Poliimid yalıtımda çatlak oluşur', 128, 498, '#38bdf8'],
    ['2', 'Karbonlaşma', 'Küçük kıvılcım yalıtımı karbonlaştırır', 128, 548, '#fbbf24'],
    ['3', 'İletken karbon yolu', 'Ark düşük enerjiyle ilerler; devre kesici algılamayabilir', 128, 598, '#fb7185'],
    ['4', 'Yangın riski', 'Ark çevre kablolara ve yanıcı malzemelere sıçrar', 128, 648, '#f97316'],
  ];
  steps.forEach(([n, ti, su, x, y, c], i) => {
    const ap = ep(u, 0.08 + i * 0.1, 0.22 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.circle(ctx, x + 12, y - 4, 13, { fill: withAlpha(c, 0.16), stroke: c, lw: 1.8 });
    D.text(ctx, n, x + 12, y + 1, { size: 11.5, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, ti, x + 36, y, { size: 13, weight: 600, color: '#f2f7ff' });
    D.text(ctx, su, x + 240, y, { size: 11.3, color: 'rgba(214,228,247,0.62)' });
    ctx.restore();
  });

  // SAĞ: vakalar
  const cases = [
    { y: 204, yr: '1996', n: 'TWA Flight 800', c: '#fb923c', lines: ['Boeing 747 · merkez kanat yakıt tankı buhar patlaması', 'NTSB: patlamanın kaynağı tank buharı; kısa devre kaynaklı ark olası ateşleme kaynağı olarak değerlendirildi.', 'Sonuç: yakıt tankı güvenliği, kablo ayrımı, ark koruması ve yaşlanan kablaj muayenesi güçlendirildi.'] },
    { y: 422, yr: '1998', n: 'Swissair Flight 111', c: '#fb7185', lines: ['MD-11 · Atlantik üzerinde yangın sonucu düşüş', 'TSB Canada: kokpit üstü bölgede eğlence sistemi kablosunda ark izi; yangın başlangıcıyla ilişkili.', 'Sonuç: onaysız değişiklik, yanıcı yalıtım, sertifikasyon ve bakım süreçleri sorgulandı; kurallar sıkılaştı.'] },
  ];
  cases.forEach((cs, i) => {
    const ap = ep(u, 0.16 + i * 0.16, 0.32 + i * 0.16);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, 860, cs.y, 662, 202, { r: 20, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cs.c, 0.32) });
    D.text(ctx, cs.yr, 884, cs.y + 44, { size: 31, family: 'display', weight: 600, color: cs.c });
    D.text(ctx, cs.n, 980, cs.y + 42, { size: 19, family: 'display', weight: 600, color: '#f5f9fe' });
    cs.lines.forEach((ln, k) => D.paragraph(ctx, '•  ' + ln, 884, cs.y + 82 + k * 40, 610, { size: 11.8, color: 'rgba(220,233,249,0.82)', lh: 1.45, maxLines: 2 }));
    ctx.restore();
  });
  // ALT SAĞ: önlemler
  D.panel(ctx, 860, 640, 662, 72, { r: 16, fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(110,231,168,0.28)' });
  D.text(ctx, 'KORUMA', 882, 668, { size: 9.8, family: 'mono', weight: 700, color: '#6ee7a8', ls: 0.9 });
  const prev = ['kaplamalı yalıtım', 'güzergâh + ayrım', 'ark algılama', 'zonal muayene', 'sertifikasyon + kayıt'];
  let px = 882;
  prev.forEach((p) => { const w = D.measureTag(ctx, p, { size: 9.8, padX: 9 }) + 2; D.tag(ctx, px, 690, p, { color: '#dcfce7', bg: 'rgba(110,231,168,0.1)', border: 'rgba(110,231,168,0.3)', size: 9.8, padX: 9, padY: 5 }); px += w + 6; });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Standartlar Zinciri', 'Havacılık kablajı tek bir standartla değil, düzenlemeden bileşen spesifikasyonuna uzanan birbirine kenetlenmiş bir zincirle yönetilir.');
  D.text(ctx, 'DÜZENLEME → SİSTEM → NİTELİK → İŞÇİLİK → KALİTE → BİLEŞEN', 800, 224, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(208,226,246,0.55)', align: 'center', ls: 1.2 });
  const layers = [
    { name: 'DÜZENLEME / HAVA ELVERİŞLİLİĞİ', ex: '14 CFR / CS-25 (EWIS) · FAR 25.853', c: '#fb7185', d: 'Uçak seviyesinde zorunlu güvenlik gereksinimleri' },
    { name: 'SİSTEM VE KURULUM', ex: 'SAE AS50881H · AIR6808A', c: a, d: 'Hava aracı kablajı seçimi, yönlendirme, koruma, kurulum' },
    { name: 'ÇEVRESEL NİTELİK', ex: 'RTCA DO-160G / EUROCAE ED-14G', c: b, d: 'Sıcaklık, titreşim, yükseklik, EMC, yıldırım, alev testleri' },
    { name: 'EMC / E3', ex: 'MIL-STD-461G · MIL-STD-464C', c: '#c084fc', d: 'Ekipman ve sistem elektromanyetik uyumluluk / etki gereksinimleri' },
    { name: 'İŞÇİLİK', ex: 'IPC/WHMA-A-620F (Sınıf 1–3) · NASA-STD-8739.4A · ECSS-Q-ST-70-26C', c: '#6ee7a8', d: 'Krimp, lehim, ekran, harness kabul kriterleri ve süreç kontrolü' },
    { name: 'KALİTE & BİLEŞEN / ARAYÜZ', ex: 'AS9100 · AS9102C · MIL-DTL-38999 · MIL-STD-1553B · MIL-STD-1760', c: '#f472b6', d: 'Kalite sistemi, FAI, konnektör, veri yolu ve arayüz standartları' },
  ];
  layers.forEach((ly, i) => {
    const w = 600 + i * 118, x = 800 - w / 2, y = 242 + i * 78, h = 64;
    const ap = ep(u, 0.04 + i * 0.12, 0.18 + i * 0.12);
    const active = clamp(1 - Math.abs((u - 0.05) / 0.9 * layers.length - i), 0, 1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, x, y, w, h, { r: 14, fill: D.mix('#08101d', ly.c, 0.05 + 0.10 * active), stroke: withAlpha(ly.c, 0.3 + 0.5 * active), lw: 1.5 + active * 0.8 });
    D.circle(ctx, x + 28, y + h / 2, 6, { fill: ly.c });
    D.text(ctx, ly.name, x + 46, y + 28, { size: 14.5, family: 'display', weight: 600, color: '#f5f9fe', ls: 0.3 });
    D.text(ctx, ly.ex, x + 46, y + 48, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(ly.c, 0.85) });
    D.text(ctx, ly.d, x + w - 22, y + 38, { size: 10.5, color: 'rgba(214,230,248,0.68)', align: 'right' });
    ctx.restore();
  });
  D.tag(ctx, 800, 734, 'Standartlar birbirinin yerine geçmez; sözleşme/çizim hangi revizyonu çağırıyorsa o uygulanır.', { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.8, align: 'center', alpha: ep(u, 0.7, 0.84) });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Muayene, Onarım ve Konfigürasyon', 'Zonal muayene sorunu erken yakalar; onarım yalnızca onaylı veriyle yapılır; her değişiklik konfigürasyon kaydına işlenir. Kayıt dışı onarım hava elverişliliğini yok eder.');

  // SOL: zonal muayene
  D.panel(ctx, 78, 204, 450, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'ZONAL MUAYENE', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  D.text(ctx, 'Bölge bölge planlı inceleme', 102, 258, { size: 11, color: 'rgba(208,224,246,0.6)' });
  // basit gövde bölge şeması
  ctx.save();
  D.roundRect(ctx, 128, 296, 350, 122, 26); ctx.fillStyle = 'rgba(18,30,50,0.85)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 2; ctx.stroke();
  D.line(ctx, 222, 296, 222, 418, { color: 'rgba(255,255,255,0.14)', lw: 1.2, dash: [4, 4] });
  D.line(ctx, 330, 296, 330, 418, { color: 'rgba(255,255,255,0.14)', lw: 1.2, dash: [4, 4] });
  D.roundRect(ctx, 160, 384, 120, 26, 8); ctx.fillStyle = 'rgba(90,215,232,0.14)'; ctx.fill();
  D.text(ctx, 'KOKPİT ÜSTÜ', 220, 401, { size: 9.4, family: 'mono', weight: 600, color: b, align: 'center' });
  D.text(ctx, 'GÖVDE / KANAT KÖKÜ', 420, 401, { size: 9.2, family: 'mono', weight: 600, color: a, align: 'right' });
  // arıza işaretleri
  [['gevşek kenet', 188, 344, '#fbbf24'], ['aşınma', 282, 368, '#fb7185'], ['sıvı sızıntısı', 372, 338, '#38bdf8']].forEach(([l, x, y, c], i) => {
    D.circle(ctx, x, y, 8 + 2 * Math.sin(t * 3 + i), { fill: withAlpha(c, 0.25), stroke: c, lw: 1.8 });
    D.text(ctx, l, x, y - 16, { size: 9, family: 'mono', weight: 600, color: c, align: 'center' });
  });
  ctx.restore();
  // checklist
  const checks = ['Kelepçe gevşekliği / hasar', 'Aşınma, sürtünme, çatlak', 'Sıvı sızıntısı ve damlama', 'Aşırı bükülme / ısı hasarı', 'Etiket okunabilirliği', 'Yabancı cisim (FOD)'];
  checks.forEach((c, i) => {
    const y = 452 + i * 32;
    D.circle(ctx, 112, y - 4, 8, { fill: 'rgba(90,215,232,0.12)', stroke: b, lw: 1.4 });
    D.text(ctx, '✓', 112, y, { size: 9, weight: 800, color: b, align: 'center' });
    D.text(ctx, c, 130, y, { size: 12.2, color: 'rgba(222,235,250,0.84)' });
  });
  D.tag(ctx, 102, 672, 'Arıza erken yakalanır; onarım kararı veriye dayanır', { color: 'rgba(224,238,252,0.8)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 9.8 });

  // ORTA: onarım akışı
  D.panel(ctx, 552, 204, 474, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'ONARIM KARARI · ONAYLI VERİ', 576, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const steps = [
    ['01', 'HASAR TESPİTİ', 'Zonal muayene / test / rapor', b],
    ['02', 'ONAYLI VERİ', 'SRM / ESPM / üretici talimatı', a],
    ['03', 'ONAYLI PARÇA', 'Aynı tip, boy, empedans, sertifika', '#c084fc'],
    ['04', 'UYGULAMA', 'Yetkin personel, doğru alet', '#6ee7a8'],
    ['05', 'TEST + KAYIT', 'Tekrar test, as-built güncelleme', '#f472b6'],
  ];
  steps.forEach(([n, ti, su, c], i) => {
    const y = 270 + i * 68;
    const ap = ep(u, 0.08 + i * 0.09, 0.22 + i * 0.09);
    if (i < steps.length - 1) D.line(ctx, 602, y + 46, 602, y + 66, { color: 'rgba(255,255,255,0.2)', lw: 2, alpha: ap });
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, 576, y, 426, 56, { r: 13, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.26) });
    D.circle(ctx, 602, y + 28, 14, { fill: withAlpha(c, 0.16), stroke: c, lw: 1.6 });
    D.text(ctx, n, 602, y + 32, { size: 9.5, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, ti, 628, y + 25, { size: 12.5, family: 'display', weight: 600, color: '#f4f8fd', ls: 0.3 });
    D.text(ctx, su, 628, y + 43, { size: 10.6, color: 'rgba(210,225,246,0.62)' });
    ctx.restore();
  });
  // yasak kutusu
  D.panel(ctx, 576, 626, 426, 64, { r: 13, fill: 'rgba(251,113,133,0.08)', stroke: 'rgba(251,113,133,0.38)' });
  D.circle(ctx, 606, 658, 13, { fill: 'rgba(251,113,133,0.2)', stroke: '#fb7185', lw: 1.8 });
  D.text(ctx, '✕', 606, 663, { size: 13, weight: 800, color: '#fb7185', align: 'center' });
  D.text(ctx, 'KAYIT DIŞI ONARIM / TAHMİNİ TAMİR', 632, 652, { size: 12, family: 'display', weight: 700, color: '#fecdd3', ls: 0.3 });
  D.text(ctx, 'Hava elverişliliğini ve izlenebilirliği geçersiz kılar.', 632, 672, { size: 10.8, color: 'rgba(255,214,220,0.75)' });

  // SAĞ: konfigürasyon
  D.panel(ctx, 1046, 204, 476, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KONFİGÜRASYON YÖNETİMİ', 1070, 236, { size: 11, family: 'mono', weight: 600, color: '#f472b6', ls: 1.1 });
  // Rev A -> ECN -> Rev B
  K.chip(ctx, 1074, 282, 144, 86, 'REV A', 'onaylı çizim', { color: b, active: 0.6 });
  K.chip(ctx, 1300, 282, 144, 86, 'REV B', 'yeni konfigürasyon', { color: '#f472b6', active: 0.9 });
  D.arrow(ctx, 1224, 324, 1294, 324, { color: a, lw: 3, head: 10 });
  D.tag(ctx, 1259, 300, 'ECN', { color: '#07101b', bg: a, size: 10.5, weight: 700, align: 'center' });
  // zincir
  const chain = [
    ['Mühendislik değişikliği', 'gerekçe + onay'],
    ['Çizim / kablo listesi güncelle', 'yeni revizyon yayımlanır'],
    ['Üretim / bakım uygular', 'eski revizyon geçersiz'],
    ['As-built güncellenir', 'hangi uçakta hangi revizyon?'],
    ['Gerekirse FAI tekrarlanır', 'AS9102 kısmi / tam'],
  ];
  chain.forEach(([ti, su], i) => {
    const y = 414 + i * 52;
    const ap = ep(u, 0.26 + i * 0.08, 0.4 + i * 0.08);
    if (i < chain.length - 1) D.line(ctx, 1088, y + 14, 1088, y + 46, { color: 'rgba(255,255,255,0.16)', lw: 2, alpha: ap });
    D.circle(ctx, 1088, y, 9, { fill: withAlpha('#f472b6', 0.2), stroke: '#f472b6', lw: 1.6, alpha: ap });
    D.text(ctx, ti, 1110, y + 4, { size: 12.6, weight: 600, color: '#eef5ff', alpha: ap });
    D.text(ctx, su, 1110, y + 21, { size: 10.5, color: 'rgba(210,226,246,0.56)', alpha: ap });
  });
  D.tag(ctx, 1070, 680, 'Kayıt = kanıt. Kayıt yoksa uygunluk da yoktur.', { color: 'rgba(255,228,240,0.86)', bg: 'rgba(244,114,182,0.08)', border: 'rgba(244,114,182,0.28)', size: 10.5 });
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
